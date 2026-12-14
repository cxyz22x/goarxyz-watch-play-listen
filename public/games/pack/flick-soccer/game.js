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
'Loading':'KICKING\x20OFF...','LogoLine1':'Some\x20text\x20here','LogoLine2':'','LogoLine3':'none','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'paused':'PAUSED','settings':'SETTINGS','on':'ON','off':'OFF','gameover':'GAME\x20OVER','score':'SCORE','best':'BEST','goal':['Goal!!!','Score!!!','Yeah!!!'],'block':['Blocked!','Awwww!','Denied!'],'miss':['Missed!','Wide!'],'misskick':'TOO\x20LONG','tutorTitle':'HOW\x20TO\x20PLAY','tutorM':'Flick\x20to\x20kick\x20the\x20ball','tutorD':'Flick\x20to\x20kick\x20the\x20ball','start':'START'
}
};
var _SPRITESHEET={
'ingame':{
'frames':[{
'frame':{
'y':0x1e4,'x':0x74,'w':0x4c,'h':0x53
},'rotated':!0x1,'filename':'ingame/ball-0','trimmed':!0x1,'sourceSize':{
'h':0x53,'w':0x4c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x4c,'h':0x53
}
},{
'frame':{
'y':0x239,'x':0x74,'w':0x4c,'h':0x53
},'rotated':!0x1,'filename':'ingame/ball-1','trimmed':!0x1,'sourceSize':{
'h':0x53,'w':0x4c
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x4c,'h':0x53
}
},{
'frame':{
'y':0xf3,'x':0x168,'w':0x7b,'h':0x93
},'rotated':!0x1,'filename':'ingame/big-goalkeeper1','trimmed':!0x1,'sourceSize':{
'h':0x93,'w':0x7b
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7b,'h':0x93
}
},{
'frame':{
'y':0xf4,'x':0x1,'w':0x7b,'h':0x93
},'rotated':!0x1,'filename':'ingame/big-goalkeeper2','trimmed':!0x1,'sourceSize':{
'h':0x93,'w':0x7b
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x7b,'h':0x93
}
},{
'frame':{
'y':0x189,'x':0x1,'w':0x71,'h':0x71
},'rotated':!0x1,'filename':'ingame/emojis/bad-1','trimmed':!0x1,'sourceSize':{
'h':0x71,'w':0x71
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x71,'h':0x71
}
},{
'frame':{
'y':0x186,'x':0xce,'w':0x71,'h':0x71
},'rotated':!0x1,'filename':'ingame/emojis/bad-2','trimmed':!0x1,'sourceSize':{
'h':0x71,'w':0x71
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x71,'h':0x71
}
},{
'frame':{
'y':0x1fc,'x':0x1,'w':0x71,'h':0x71
},'rotated':!0x1,'filename':'ingame/emojis/bad-3','trimmed':!0x1,'sourceSize':{
'h':0x71,'w':0x71
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x71,'h':0x71
}
},{
'frame':{
'y':0x26f,'x':0x1,'w':0x71,'h':0x71
},'rotated':!0x1,'filename':'ingame/emojis/good-1','trimmed':!0x1,'sourceSize':{
'h':0x71,'w':0x71
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x71,'h':0x71
}
},{
'frame':{
'y':0x188,'x':0x141,'w':0x71,'h':0x71
},'rotated':!0x1,'filename':'ingame/emojis/good-2','trimmed':!0x1,'sourceSize':{
'h':0x71,'w':0x71
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x71,'h':0x71
}
},{
'frame':{
'y':0x1f9,'x':0xc2,'w':0x71,'h':0x71
},'rotated':!0x1,'filename':'ingame/emojis/good-3','trimmed':!0x1,'sourceSize':{
'h':0x71,'w':0x71
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x71,'h':0x71
}
},{
'frame':{
'y':0x28e,'x':0x74,'w':0x6b,'h':0x56
},'rotated':!0x1,'filename':'ingame/hand-0','trimmed':!0x1,'sourceSize':{
'h':0x56,'w':0x6b
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x6b,'h':0x56
}
},{
'frame':{
'y':0x26c,'x':0xe1,'w':0x6b,'h':0x56
},'rotated':!0x1,'filename':'ingame/hand-1','trimmed':!0x1,'sourceSize':{
'h':0x56,'w':0x6b
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x6b,'h':0x56
}
},{
'frame':{
'y':0x295,'x':0x18f,'w':0x3f,'h':0x3f
},'rotated':!0x1,'filename':'ingame/heart-off','trimmed':!0x1,'sourceSize':{
'h':0x3f,'w':0x3f
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3f,'h':0x3f
}
},{
'frame':{
'y':0x248,'x':0x19b,'w':0x3f,'h':0x3f
},'rotated':!0x1,'filename':'ingame/heart','trimmed':!0x1,'sourceSize':{
'h':0x3f,'w':0x3f
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3f,'h':0x3f
}
},{
'frame':{
'y':0x13c,'x':0xce,'w':0x73,'h':0x48
},'rotated':!0x1,'filename':'ingame/scoreboard','trimmed':!0x1,'sourceSize':{
'h':0x48,'w':0x73
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x73,'h':0x48
}
},{
'frame':{
'y':0x1,'x':0x185,'w':0x64,'h':0x77
},'rotated':!0x1,'filename':'ingame/small-goalkeeper1','trimmed':!0x1,'sourceSize':{
'h':0x77,'w':0x64
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x64,'h':0x77
}
},{
'frame':{
'y':0x7a,'x':0x185,'w':0x64,'h':0x77
},'rotated':!0x1,'filename':'ingame/small-goalkeeper2','trimmed':!0x1,'sourceSize':{
'h':0x77,'w':0x64
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x64,'h':0x77
}
},{
'frame':{
'y':0x1,'x':0x1,'w':0x182,'h':0xa9
},'rotated':!0x1,'filename':'ingame/soccer-goal','trimmed':!0x1,'sourceSize':{
'h':0xa9,'w':0x182
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x182,'h':0xa9
}
},{
'frame':{
'y':0x1b5,'x':0x1b4,'w':0x34,'h':0x3c
},'rotated':!0x1,'filename':'ingame/ui/bgmicon','trimmed':!0x1,'sourceSize':{
'h':0x3c,'w':0x34
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x34,'h':0x3c
}
},{
'frame':{
'y':0xf4,'x':0x7e,'w':0x4e,'h':0x4e
},'rotated':!0x1,'filename':'ingame/ui/homebtn','trimmed':!0x1,'sourceSize':{
'h':0x4e,'w':0x4e
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x4e,'h':0x4e
}
},{
'frame':{
'y':0x1fb,'x':0x135,'w':0x4b,'h':0x4b
},'rotated':!0x1,'filename':'ingame/ui/more-btn','trimmed':!0x1,'sourceSize':{
'h':0x4b,'w':0x4b
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x4b,'h':0x4b
}
},{
'frame':{
'y':0x295,'x':0x14e,'w':0x3f,'h':0x41
},'rotated':!0x1,'filename':'ingame/ui/pausebtn','trimmed':!0x1,'sourceSize':{
'h':0x41,'w':0x3f
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x3f,'h':0x41
}
},{
'frame':{
'y':0xac,'x':0xd8,'w':0x8e,'h':0x8e
},'rotated':!0x1,'filename':'ingame/ui/playbtn','trimmed':!0x1,'sourceSize':{
'h':0x8e,'w':0x8e
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x8e,'h':0x8e
}
},{
'frame':{
'y':0x144,'x':0x7e,'w':0x4e,'h':0x4e
},'rotated':!0x1,'filename':'ingame/ui/replaybtn','trimmed':!0x1,'sourceSize':{
'h':0x4e,'w':0x4e
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x4e,'h':0x4e
}
},{
'frame':{
'y':0x194,'x':0x74,'w':0x4e,'h':0x4e
},'rotated':!0x1,'filename':'ingame/ui/resumebtn','trimmed':!0x1,'sourceSize':{
'h':0x4e,'w':0x4e
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x4e,'h':0x4e
}
},{
'frame':{
'y':0x1fb,'x':0x182,'w':0x4b,'h':0x4b
},'rotated':!0x1,'filename':'ingame/ui/settingbtn','trimmed':!0x1,'sourceSize':{
'h':0x4b,'w':0x4b
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x4b,'h':0x4b
}
},{
'frame':{
'y':0x188,'x':0x1b4,'w':0x37,'h':0x2b
},'rotated':!0x1,'filename':'ingame/ui/sfxicon','trimmed':!0x1,'sourceSize':{
'h':0x2b,'w':0x37
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x37,'h':0x2b
}
},{
'frame':{
'y':0xac,'x':0x1,'w':0xd5,'h':0x46
},'rotated':!0x1,'filename':'ingame/ui/togglebtn','trimmed':!0x1,'sourceSize':{
'h':0x46,'w':0xd5
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xd5,'h':0x46
}
},{
'frame':{
'y':0x248,'x':0x14e,'w':0x4b,'h':0x4b
},'rotated':!0x1,'filename':'ingame/ui/tutorial-btn','trimmed':!0x1,'sourceSize':{
'h':0x4b,'w':0x4b
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x4b,'h':0x4b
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
var _0x4e78b2=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x4b2686=_0x4e78b2['MobileAdInGamePreroll'],_0x3d5884=_0x4b2686+_0x4e78b2['MobileAdInGamePreroll2'],_0x4e78b2=_0x3d5884+_0x4e78b2['MobileAdInGamePreroll3'],_0xf812a7=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xf812a7);
_0xf812a7<=_0x4b2686?this['selectedOverlayName']='MobileAdInGamePreroll':_0xf812a7<=_0x3d5884?this['selectedOverlayName']='MobileAdInGamePreroll2':_0xf812a7<=_0x4e78b2&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x4b346d){
var _0x738066=_0x4b346d,_0x3ceab2=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x738066+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x738066--;
0x0>_0x738066&&(clearInterval(_0x3ceab2),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x10b497=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x1db0c7=_0x10b497['MobileAdInGameHeader'],_0xbef7cd=_0x1db0c7+_0x10b497['MobileAdInGameHeader2'],_0x10b497=_0xbef7cd+_0x10b497['MobileAdInGameHeader3'],_0x1af69c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1af69c);
_0x1af69c<=_0x1db0c7?this['selectedOverlayName']='MobileAdInGameHeader':_0x1af69c<=_0xbef7cd?this['selectedOverlayName']='MobileAdInGameHeader2':_0x1af69c<=_0x10b497&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2781c6){
var _0x1e64a0=setInterval(function(){
_0x2781c6--;
0x0>_0x2781c6&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x1e64a0));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x161723=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0xef2794=_0x161723['MobileAdInGameFooter'],_0x3d02f2=_0xef2794+_0x161723['MobileAdInGameFooter2'],_0x161723=_0x3d02f2+_0x161723['MobileAdInGameFooter3'],_0x369932=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x369932);
_0x369932<=_0xef2794?this['selectedOverlayName']='MobileAdInGameFooter':_0x369932<=_0x3d02f2?this['selectedOverlayName']='MobileAdInGameFooter2':_0x369932<=_0x161723&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xb2cd44){
var _0x25f9ae=setInterval(function(){
_0xb2cd44--;
0x0>_0xb2cd44&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x25f9ae));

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
var _0x1e64ec=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x12db8a=_0x1e64ec['MobileAdInGameEnd'],_0x5b58e5=_0x12db8a+_0x1e64ec['MobileAdInGameEnd2'],_0x1e64ec=_0x5b58e5+_0x1e64ec['MobileAdInGameEnd3'],_0x37349a=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x37349a);
_0x37349a<=_0x12db8a?this['selectedOverlayName']='MobileAdInGameEnd':_0x37349a<=_0x5b58e5?this['selectedOverlayName']='MobileAdInGameEnd2':_0x37349a<=_0x1e64ec&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x316c44){
var _0x5da91c=_0x316c44,_0x4c7c9a=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x5da91c+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x5da91c--;
0x0>_0x5da91c&&(clearInterval(_0x4c7c9a),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0xa8ce9e,_0x484c0e){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0xa8ce9e['document']?_0x484c0e(_0xa8ce9e,!0x0):function(_0x398958){
if(!_0x398958['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x484c0e(_0x398958);

}:_0x484c0e(_0xa8ce9e);

}('undefined'!=typeof window?window:this,function(_0x4adbcc,_0x2aef21){
function _0x37af92(_0xc17cc1,_0x5834ab){
_0x5834ab=_0x5834ab||_0x1efc0a;
var _0x37b38b=_0x5834ab['createElement']('script');
_0x37b38b['text']=_0xc17cc1;
_0x5834ab['head']['appendChild'](_0x37b38b)['parentNode']['removeChild'](_0x37b38b);

}function _0x3e6f67(_0x409de6){
var _0x5077fd=!!_0x409de6&&'length'in _0x409de6&&_0x409de6['length'],_0x57d944=_0x51635f['type'](_0x409de6);
return'function'!==_0x57d944&&!_0x51635f['isWindow'](_0x409de6)&&('array'===_0x57d944||0x0===_0x5077fd||'number'==typeof _0x5077fd&&0x0<_0x5077fd&&_0x5077fd-0x1 in _0x409de6);

}function _0x11d8e8(_0x1312d5,_0x33c4af){
return _0x1312d5['nodeName']&&_0x1312d5['nodeName']['toLowerCase']()===_0x33c4af['toLowerCase']();

}function _0x2e1374(_0x58d3b6,_0x1d4233,_0x54190d){
return _0x51635f['isFunction'](_0x1d4233)?_0x51635f['grep'](_0x58d3b6,function(_0x55f3a7,_0x19bfe0){
return!!_0x1d4233['call'](_0x55f3a7,_0x19bfe0,_0x55f3a7)!==_0x54190d;

}):_0x1d4233['nodeType']?_0x51635f['grep'](_0x58d3b6,function(_0x20cfb7){
return _0x20cfb7===_0x1d4233!==_0x54190d;

}):'string'!=typeof _0x1d4233?_0x51635f['grep'](_0x58d3b6,function(_0x588f42){
return-0x1<_0x440008['call'](_0x1d4233,_0x588f42)!==_0x54190d;

}):_0x1cefdf['test'](_0x1d4233)?_0x51635f['filter'](_0x1d4233,_0x58d3b6,_0x54190d):(_0x1d4233=_0x51635f['filter'](_0x1d4233,_0x58d3b6),_0x51635f['grep'](_0x58d3b6,function(_0x354753){
return-0x1<_0x440008['call'](_0x1d4233,_0x354753)!==_0x54190d&&0x1===_0x354753['nodeType'];

}));

}function _0x13cca4(_0x18e4ce,_0x153c08){
for(;
(_0x18e4ce=_0x18e4ce[_0x153c08])&&0x1!==_0x18e4ce['nodeType'];
);
return _0x18e4ce;

}function _0xb8b35b(_0x1f843a){
return _0x1f843a;

}function _0x171916(_0x1c0e23){
throw _0x1c0e23;

}function _0x76a94e(_0x954c88,_0x39623d,_0x36600b,_0x1eaa92){
var _0x14b582;
try{
_0x954c88&&_0x51635f['isFunction'](_0x14b582=_0x954c88['promise'])?_0x14b582['call'](_0x954c88)['done'](_0x39623d)['fail'](_0x36600b):_0x954c88&&_0x51635f['isFunction'](_0x14b582=_0x954c88['then'])?_0x14b582['call'](_0x954c88,_0x39623d,_0x36600b):_0x39623d['apply'](void 0x0,[_0x954c88]['slice'](_0x1eaa92));

}catch(_0x201e5a){
_0x36600b['apply'](void 0x0,[_0x201e5a]);

}
}function _0x567f32(){
_0x1efc0a['removeEventListener']('DOMContentLoaded',_0x567f32);
_0x4adbcc['removeEventListener']('load',_0x567f32);
_0x51635f['ready']();

}function _0x53c72d(){
this['expando']=_0x51635f['expando']+_0x53c72d['uid']++;

}function _0x151202(_0xbbd97d,_0x4ee002,_0x5de4bd){
var _0x16f1a1;
if(void 0x0===_0x5de4bd&&0x1===_0xbbd97d['nodeType'])if(_0x16f1a1='data-'+_0x4ee002['replace'](_0x22fae0,'-$&')['toLowerCase'](),_0x5de4bd=_0xbbd97d['getAttribute'](_0x16f1a1),'string'==typeof _0x5de4bd){
try{
_0x5de4bd='true'===_0x5de4bd||'false'!==_0x5de4bd&&('null'===_0x5de4bd?null:_0x5de4bd===+_0x5de4bd+''?+_0x5de4bd:_0x3c4233['test'](_0x5de4bd)?JSON['parse'](_0x5de4bd):_0x5de4bd);

}catch(_0x1c4632){

}_0x3b3c8c['set'](_0xbbd97d,_0x4ee002,_0x5de4bd);

}else _0x5de4bd=void 0x0;
return _0x5de4bd;

}function _0x4f0c47(_0x3a9a30,_0x3ec1ed,_0x46b63e,_0x4b7490){
var _0x25478d,_0x3f73ab=0x1,_0x59a324=0x14,_0x3c473c=_0x4b7490?function(){
return _0x4b7490['cur']();

}:function(){
return _0x51635f['css'](_0x3a9a30,_0x3ec1ed,'');

},_0x501caa=_0x3c473c(),_0x184590=_0x46b63e&&_0x46b63e[0x3]||(_0x51635f['cssNumber'][_0x3ec1ed]?'':'px'),_0x12c1af=(_0x51635f['cssNumber'][_0x3ec1ed]||'px'!==_0x184590&&+_0x501caa)&&_0x4eb1f7['exec'](_0x51635f['css'](_0x3a9a30,_0x3ec1ed));
if(_0x12c1af&&_0x12c1af[0x3]!==_0x184590){
_0x184590=_0x184590||_0x12c1af[0x3];
_0x46b63e=_0x46b63e||[];
_0x12c1af=+_0x501caa||0x1;
do _0x3f73ab=_0x3f73ab||'.5',_0x12c1af/=_0x3f73ab,_0x51635f['style'](_0x3a9a30,_0x3ec1ed,_0x12c1af+_0x184590);
while(_0x3f73ab!==(_0x3f73ab=_0x3c473c()/_0x501caa)&&0x1!==_0x3f73ab&&--_0x59a324);

}return _0x46b63e&&(_0x12c1af=+_0x12c1af||+_0x501caa||0x0,_0x25478d=_0x46b63e[0x1]?_0x12c1af+(_0x46b63e[0x1]+0x1)*_0x46b63e[0x2]:+_0x46b63e[0x2],_0x4b7490&&(_0x4b7490['unit']=_0x184590,_0x4b7490['start']=_0x12c1af,_0x4b7490['end']=_0x25478d)),_0x25478d;

}function _0x1eb6d9(_0x106810,_0x4b727a){
for(var _0x1b740a,_0x2b54e9,_0x536ce9=[],_0x2db906=0x0,_0x52ff29=_0x106810['length'];
_0x2db906<_0x52ff29;
_0x2db906++)if(_0x2b54e9=_0x106810[_0x2db906],_0x2b54e9['style'])if(_0x1b740a=_0x2b54e9['style']['display'],_0x4b727a){
if('none'===_0x1b740a&&(_0x536ce9[_0x2db906]=_0x1cc8d0['get'](_0x2b54e9,'display')||null,_0x536ce9[_0x2db906]||(_0x2b54e9['style']['display']='')),''===_0x2b54e9['style']['display']&&_0x3f3021(_0x2b54e9)){
_0x1b740a=_0x536ce9;
var _0x198bff=_0x2db906,_0x52fd8f,_0x43eb9c=void 0x0;
_0x52fd8f=_0x2b54e9['ownerDocument'];
var _0x9e20d4=_0x2b54e9['nodeName'];
_0x52fd8f=(_0x2b54e9=_0x5dd1e3[_0x9e20d4])?_0x2b54e9:(_0x43eb9c=_0x52fd8f['body']['appendChild'](_0x52fd8f['createElement'](_0x9e20d4)),_0x2b54e9=_0x51635f['css'](_0x43eb9c,'display'),_0x43eb9c['parentNode']['removeChild'](_0x43eb9c),'none'===_0x2b54e9&&(_0x2b54e9='block'),_0x5dd1e3[_0x9e20d4]=_0x2b54e9,_0x2b54e9);
_0x1b740a[_0x198bff]=_0x52fd8f;

}
}else'none'!==_0x1b740a&&(_0x536ce9[_0x2db906]='none',_0x1cc8d0['set'](_0x2b54e9,'display',_0x1b740a));
for(_0x2db906=0x0;
_0x2db906<_0x52ff29;
_0x2db906++)null!=_0x536ce9[_0x2db906]&&(_0x106810[_0x2db906]['style']['display']=_0x536ce9[_0x2db906]);
return _0x106810;

}function _0x102a25(_0x1f3a92,_0x41c11f){
var _0x9c83ad;
return _0x9c83ad='undefined'!=typeof _0x1f3a92['getElementsByTagName']?_0x1f3a92['getElementsByTagName'](_0x41c11f||'*'):'undefined'!=typeof _0x1f3a92['querySelectorAll']?_0x1f3a92['querySelectorAll'](_0x41c11f||'*'):[],void 0x0===_0x41c11f||_0x41c11f&&_0x11d8e8(_0x1f3a92,_0x41c11f)?_0x51635f['merge']([_0x1f3a92],_0x9c83ad):_0x9c83ad;

}function _0x188bbd(_0x19e864,_0x4992f6){
for(var _0x4074a4=0x0,_0x47098a=_0x19e864['length'];
_0x4074a4<_0x47098a;
_0x4074a4++)_0x1cc8d0['set'](_0x19e864[_0x4074a4],'globalEval',!_0x4992f6||_0x1cc8d0['get'](_0x4992f6[_0x4074a4],'globalEval'));

}function _0x1e4ad5(_0x161da8,_0x456899,_0x5a020b,_0x1f0dd7,_0xd4119e){
for(var _0xda4360,_0x51f0a9,_0x3dab35,_0x2b9381,_0xcfff35=_0x456899['createDocumentFragment'](),_0x4f5fe2=[],_0x8472d8=0x0,_0x4130eb=_0x161da8['length'];
_0x8472d8<_0x4130eb;
_0x8472d8++)if(_0xda4360=_0x161da8[_0x8472d8],_0xda4360||0x0===_0xda4360)if('object'===_0x51635f['type'](_0xda4360))_0x51635f['merge'](_0x4f5fe2,_0xda4360['nodeType']?[_0xda4360]:_0xda4360);
else if(_0x15367b['test'](_0xda4360)){
_0x51f0a9=_0x51f0a9||_0xcfff35['appendChild'](_0x456899['createElement']('div'));
_0x3dab35=(_0xd2bcf6['exec'](_0xda4360)||['',''])[0x1]['toLowerCase']();
_0x3dab35=_0x4f4bac[_0x3dab35]||_0x4f4bac['_default'];
_0x51f0a9['innerHTML']=_0x3dab35[0x1]+_0x51635f['htmlPrefilter'](_0xda4360)+_0x3dab35[0x2];
for(_0x3dab35=_0x3dab35[0x0];
_0x3dab35--;
)_0x51f0a9=_0x51f0a9['lastChild'];
_0x51635f['merge'](_0x4f5fe2,_0x51f0a9['childNodes']);
_0x51f0a9=_0xcfff35['firstChild'];
_0x51f0a9['textContent']='';

}else _0x4f5fe2['push'](_0x456899['createTextNode'](_0xda4360));
_0xcfff35['textContent']='';
for(_0x8472d8=0x0;
_0xda4360=_0x4f5fe2[_0x8472d8++];
)if(_0x1f0dd7&&-0x1<_0x51635f['inArray'](_0xda4360,_0x1f0dd7))_0xd4119e&&_0xd4119e['push'](_0xda4360);
else if(_0x2b9381=_0x51635f['contains'](_0xda4360['ownerDocument'],_0xda4360),_0x51f0a9=_0x102a25(_0xcfff35['appendChild'](_0xda4360),'script'),_0x2b9381&&_0x188bbd(_0x51f0a9),_0x5a020b)for(_0x3dab35=0x0;
_0xda4360=_0x51f0a9[_0x3dab35++];
)_0x1a0edd['test'](_0xda4360['type']||'')&&_0x5a020b['push'](_0xda4360);
return _0xcfff35;

}function _0x52c89f(){
return!0x0;

}function _0x20afb5(){
return!0x1;

}function _0x1240b0(){
try{
return _0x1efc0a['activeElement'];

}catch(_0x5c7f20){

}
}function _0x24f9d2(_0x2e892c,_0x12f770,_0x190785,_0x234b2b,_0x1b29c5,_0x143ab2){
var _0x5ab0ef,_0x41de44;
if('object'==typeof _0x12f770){
'string'!=typeof _0x190785&&(_0x234b2b=_0x234b2b||_0x190785,_0x190785=void 0x0);
for(_0x41de44 in _0x12f770)_0x24f9d2(_0x2e892c,_0x41de44,_0x190785,_0x234b2b,_0x12f770[_0x41de44],_0x143ab2);
return _0x2e892c;

}if(null==_0x234b2b&&null==_0x1b29c5?(_0x1b29c5=_0x190785,_0x234b2b=_0x190785=void 0x0):null==_0x1b29c5&&('string'==typeof _0x190785?(_0x1b29c5=_0x234b2b,_0x234b2b=void 0x0):(_0x1b29c5=_0x234b2b,_0x234b2b=_0x190785,_0x190785=void 0x0)),!0x1===_0x1b29c5)_0x1b29c5=_0x20afb5;
else if(!_0x1b29c5)return _0x2e892c;
return 0x1===_0x143ab2&&(_0x5ab0ef=_0x1b29c5,_0x1b29c5=function(_0x1b8004){
return _0x51635f()['off'](_0x1b8004),_0x5ab0ef['apply'](this,arguments);

},_0x1b29c5['guid']=_0x5ab0ef['guid']||(_0x5ab0ef['guid']=_0x51635f['guid']++)),_0x2e892c['each'](function(){
_0x51635f['event']['add'](this,_0x12f770,_0x1b29c5,_0x234b2b,_0x190785);

});

}function _0x4620ed(_0x569745,_0x268926){
return _0x11d8e8(_0x569745,'table')&&_0x11d8e8(0xb!==_0x268926['nodeType']?_0x268926:_0x268926['firstChild'],'tr')?_0x51635f('>tbody',_0x569745)[0x0]||_0x569745:_0x569745;

}function _0x3eb7df(_0x4b97f2){
return _0x4b97f2['type']=(null!==_0x4b97f2['getAttribute']('type'))+'/'+_0x4b97f2['type'],_0x4b97f2;

}function _0x290afc(_0x25080b){
var _0x2f10b2=_0x5d5b31['exec'](_0x25080b['type']);
return _0x2f10b2?_0x25080b['type']=_0x2f10b2[0x1]:_0x25080b['removeAttribute']('type'),_0x25080b;

}function _0x2f0a03(_0x315386,_0x1c9d59){
var _0x42a797,_0x22c77f,_0x38bc84,_0x50a0c9,_0x194d6f,_0x3dbbc0;
if(0x1===_0x1c9d59['nodeType']){
if(_0x1cc8d0['hasData'](_0x315386)&&(_0x42a797=_0x1cc8d0['access'](_0x315386),_0x22c77f=_0x1cc8d0['set'](_0x1c9d59,_0x42a797),_0x3dbbc0=_0x42a797['events']))for(_0x38bc84 in(delete _0x22c77f['handle'],_0x22c77f['events']={

},_0x3dbbc0)){
_0x42a797=0x0;
for(_0x22c77f=_0x3dbbc0[_0x38bc84]['length'];
_0x42a797<_0x22c77f;
_0x42a797++)_0x51635f['event']['add'](_0x1c9d59,_0x38bc84,_0x3dbbc0[_0x38bc84][_0x42a797]);

}_0x3b3c8c['hasData'](_0x315386)&&(_0x50a0c9=_0x3b3c8c['access'](_0x315386),_0x194d6f=_0x51635f['extend']({

},_0x50a0c9),_0x3b3c8c['set'](_0x1c9d59,_0x194d6f));

}
}function _0xf7659(_0x145a95,_0x31b6bf,_0x4ee631,_0xc62455){
_0x31b6bf=_0x3e9281['apply']([],_0x31b6bf);
var _0x3e8f2e,_0x5ece39,_0x37c41a,_0x148664,_0x5e85d0=0x0,_0x62b225=_0x145a95['length'],_0x1bead1=_0x62b225-0x1,_0x490cab=_0x31b6bf[0x0],_0x2c6c15=_0x51635f['isFunction'](_0x490cab);
if(_0x2c6c15||0x1<_0x62b225&&'string'==typeof _0x490cab&&!_0x544208['checkClone']&&_0x457ccc['test'](_0x490cab))return _0x145a95['each'](function(_0x42e0b8){
var _0x2be491=_0x145a95['eq'](_0x42e0b8);
_0x2c6c15&&(_0x31b6bf[0x0]=_0x490cab['call'](this,_0x42e0b8,_0x2be491['html']()));
_0xf7659(_0x2be491,_0x31b6bf,_0x4ee631,_0xc62455);

});
if(_0x62b225&&(_0x3e8f2e=_0x1e4ad5(_0x31b6bf,_0x145a95[0x0]['ownerDocument'],!0x1,_0x145a95,_0xc62455),_0x5ece39=_0x3e8f2e['firstChild'],0x1===_0x3e8f2e['childNodes']['length']&&(_0x3e8f2e=_0x5ece39),_0x5ece39||_0xc62455)){
_0x5ece39=_0x51635f['map'](_0x102a25(_0x3e8f2e,'script'),_0x3eb7df);
for(_0x37c41a=_0x5ece39['length'];
_0x5e85d0<_0x62b225;
_0x5e85d0++)_0x148664=_0x3e8f2e,_0x5e85d0!==_0x1bead1&&(_0x148664=_0x51635f['clone'](_0x148664,!0x0,!0x0),_0x37c41a&&_0x51635f['merge'](_0x5ece39,_0x102a25(_0x148664,'script'))),_0x4ee631['call'](_0x145a95[_0x5e85d0],_0x148664,_0x5e85d0);
if(_0x37c41a){
_0x3e8f2e=_0x5ece39[_0x5ece39['length']-0x1]['ownerDocument'];
_0x51635f['map'](_0x5ece39,_0x290afc);
for(_0x5e85d0=0x0;
_0x5e85d0<_0x37c41a;
_0x5e85d0++)_0x148664=_0x5ece39[_0x5e85d0],_0x1a0edd['test'](_0x148664['type']||'')&&!_0x1cc8d0['access'](_0x148664,'globalEval')&&_0x51635f['contains'](_0x3e8f2e,_0x148664)&&(_0x148664['src']?_0x51635f['_evalUrl']&&_0x51635f['_evalUrl'](_0x148664['src']):_0x37af92(_0x148664['textContent']['replace'](_0x27058c,''),_0x3e8f2e));

}
}return _0x145a95;

}function _0x52971c(_0x43d889,_0x42862e,_0x1492c8){
for(var _0x4d7636=_0x42862e?_0x51635f['filter'](_0x42862e,_0x43d889):_0x43d889,_0x395856=0x0;
null!=(_0x42862e=_0x4d7636[_0x395856]);
_0x395856++)_0x1492c8||0x1!==_0x42862e['nodeType']||_0x51635f['cleanData'](_0x102a25(_0x42862e)),_0x42862e['parentNode']&&(_0x1492c8&&_0x51635f['contains'](_0x42862e['ownerDocument'],_0x42862e)&&_0x188bbd(_0x102a25(_0x42862e,'script')),_0x42862e['parentNode']['removeChild'](_0x42862e));
return _0x43d889;

}function _0x3fa1d3(_0x270f06,_0x174a68,_0x252192){
var _0x1548b4,_0x389c7c,_0x32d431,_0x1e8fa0,_0x4259ee=_0x270f06['style'];
return _0x252192=_0x252192||_0x4c9a24(_0x270f06),_0x252192&&(_0x1e8fa0=_0x252192['getPropertyValue'](_0x174a68)||_0x252192[_0x174a68],''!==_0x1e8fa0||_0x51635f['contains'](_0x270f06['ownerDocument'],_0x270f06)||(_0x1e8fa0=_0x51635f['style'](_0x270f06,_0x174a68)),!_0x544208['pixelMarginRight']()&&_0x5665b7['test'](_0x1e8fa0)&&_0x58e95c['test'](_0x174a68)&&(_0x1548b4=_0x4259ee['width'],_0x389c7c=_0x4259ee['minWidth'],_0x32d431=_0x4259ee['maxWidth'],_0x4259ee['minWidth']=_0x4259ee['maxWidth']=_0x4259ee['width']=_0x1e8fa0,_0x1e8fa0=_0x252192['width'],_0x4259ee['width']=_0x1548b4,_0x4259ee['minWidth']=_0x389c7c,_0x4259ee['maxWidth']=_0x32d431)),void 0x0!==_0x1e8fa0?_0x1e8fa0+'':_0x1e8fa0;

}function _0x145ec8(_0xa739a0,_0x500e11){
return{
'get':function(){
return _0xa739a0()?void delete this['get']:(this['get']=_0x500e11)['apply'](this,arguments);

}
};

}function _0x3ee0ec(_0x59bd7b){
var _0x220c7d=_0x51635f['cssProps'][_0x59bd7b];
if(!_0x220c7d){
var _0x220c7d=_0x51635f['cssProps'],_0x304c23;
_0x4c0446:if(_0x304c23=_0x59bd7b,!(_0x304c23 in _0x408132)){
for(var _0x3d6842=_0x304c23[0x0]['toUpperCase']()+_0x304c23['slice'](0x1),_0x49c519=_0x29b7a0['length'];
_0x49c519--;
)if(_0x304c23=_0x29b7a0[_0x49c519]+_0x3d6842,_0x304c23 in _0x408132)break _0x4c0446;
_0x304c23=void 0x0;

}_0x220c7d=_0x220c7d[_0x59bd7b]=_0x304c23||_0x59bd7b;

}return _0x220c7d;

}function _0x2811ac(_0x4aed5c,_0x4dbe4e,_0x1a085e){
return(_0x4aed5c=_0x4eb1f7['exec'](_0x4dbe4e))?Math['max'](0x0,_0x4aed5c[0x2]-(_0x1a085e||0x0))+(_0x4aed5c[0x3]||'px'):_0x4dbe4e;

}function _0x1f7de6(_0x3ce3aa,_0x244809,_0x26da25,_0x452571,_0x1ad94f){
var _0xce89d5=0x0;
for(_0x244809=_0x26da25===(_0x452571?'border':'content')?0x4:'width'===_0x244809?0x1:0x0;
0x4>_0x244809;
_0x244809+=0x2)'margin'===_0x26da25&&(_0xce89d5+=_0x51635f['css'](_0x3ce3aa,_0x26da25+_0x3ddfed[_0x244809],!0x0,_0x1ad94f)),_0x452571?('content'===_0x26da25&&(_0xce89d5-=_0x51635f['css'](_0x3ce3aa,'padding'+_0x3ddfed[_0x244809],!0x0,_0x1ad94f)),'margin'!==_0x26da25&&(_0xce89d5-=_0x51635f['css'](_0x3ce3aa,'border'+_0x3ddfed[_0x244809]+'Width',!0x0,_0x1ad94f))):(_0xce89d5+=_0x51635f['css'](_0x3ce3aa,'padding'+_0x3ddfed[_0x244809],!0x0,_0x1ad94f),'padding'!==_0x26da25&&(_0xce89d5+=_0x51635f['css'](_0x3ce3aa,'border'+_0x3ddfed[_0x244809]+'Width',!0x0,_0x1ad94f)));
return _0xce89d5;

}function _0x23728e(_0x575452,_0x3873de,_0x287b73){
var _0x28061f,_0x216107=_0x4c9a24(_0x575452),_0x16b3d7=_0x3fa1d3(_0x575452,_0x3873de,_0x216107),_0x3f3e72='border-box'===_0x51635f['css'](_0x575452,'boxSizing',!0x1,_0x216107);
return _0x5665b7['test'](_0x16b3d7)?_0x16b3d7:(_0x28061f=_0x3f3e72&&(_0x544208['boxSizingReliable']()||_0x16b3d7===_0x575452['style'][_0x3873de]),'auto'===_0x16b3d7&&(_0x16b3d7=_0x575452['offset'+_0x3873de[0x0]['toUpperCase']()+_0x3873de['slice'](0x1)]),_0x16b3d7=parseFloat(_0x16b3d7)||0x0,_0x16b3d7+_0x1f7de6(_0x575452,_0x3873de,_0x287b73||(_0x3f3e72?'border':'content'),_0x28061f,_0x216107)+'px');

}function _0x19bde3(_0xa7bb59,_0x4822cd,_0x423c03,_0x57b836,_0x28657b){
return new _0x19bde3['prototype']['init'](_0xa7bb59,_0x4822cd,_0x423c03,_0x57b836,_0x28657b);

}function _0x3be591(){
_0x56b261&&(!0x1===_0x1efc0a['hidden']&&_0x4adbcc['requestAnimationFrame']?_0x4adbcc['requestAnimationFrame'](_0x3be591):_0x4adbcc['setTimeout'](_0x3be591,_0x51635f['fx']['interval']),_0x51635f['fx']['tick']());

}function _0x3bb85c(){
return _0x4adbcc['setTimeout'](function(){
_0x2171aa=void 0x0;

}),_0x2171aa=_0x51635f['now']();

}function _0x3d4a22(_0x1e910d,_0x275552){
var _0x48d867,_0x300bf6=0x0,_0x234393={
'height':_0x1e910d
};
for(_0x275552=_0x275552?0x1:0x0;
0x4>_0x300bf6;
_0x300bf6+=0x2-_0x275552)_0x48d867=_0x3ddfed[_0x300bf6],_0x234393['margin'+_0x48d867]=_0x234393['padding'+_0x48d867]=_0x1e910d;
return _0x275552&&(_0x234393['opacity']=_0x234393['width']=_0x1e910d),_0x234393;

}function _0x241214(_0x129c8b,_0x494673,_0x5a6855){
for(var _0x29b092,_0x294153=(_0x34b132['tweeners'][_0x494673]||[])['concat'](_0x34b132['tweeners']['*']),_0x1405de=0x0,_0x42fec1=_0x294153['length'];
_0x1405de<_0x42fec1;
_0x1405de++)if(_0x29b092=_0x294153[_0x1405de]['call'](_0x5a6855,_0x494673,_0x129c8b))return _0x29b092;

}function _0x34b132(_0x406f05,_0x3130b7,_0x4d7354){
var _0x16a73d,_0x114261,_0x1e1fd8=0x0,_0x5eadfe=_0x34b132['prefilters']['length'],_0x15b12e=_0x51635f['Deferred']()['always'](function(){
delete _0x2af43a['elem'];

}),_0x2af43a=function(){
if(_0x114261)return!0x1;
for(var _0x45514d=_0x2171aa||_0x3bb85c(),_0x45514d=Math['max'](0x0,_0x31f238['startTime']+_0x31f238['duration']-_0x45514d),_0x3650c4=0x1-(_0x45514d/_0x31f238['duration']||0x0),_0xf7842=0x0,_0x5c72bd=_0x31f238['tweens']['length'];
_0xf7842<_0x5c72bd;
_0xf7842++)_0x31f238['tweens'][_0xf7842]['run'](_0x3650c4);
return _0x15b12e['notifyWith'](_0x406f05,[_0x31f238,_0x3650c4,_0x45514d]),0x1>_0x3650c4&&_0x5c72bd?_0x45514d:(_0x5c72bd||_0x15b12e['notifyWith'](_0x406f05,[_0x31f238,0x1,0x0]),_0x15b12e['resolveWith'](_0x406f05,[_0x31f238]),!0x1);

},_0x31f238=_0x15b12e['promise']({
'elem':_0x406f05,'props':_0x51635f['extend']({

},_0x3130b7),'opts':_0x51635f['extend'](!0x0,{
'specialEasing':{

},'easing':_0x51635f['easing']['_default']
},_0x4d7354),'originalProperties':_0x3130b7,'originalOptions':_0x4d7354,'startTime':_0x2171aa||_0x3bb85c(),'duration':_0x4d7354['duration'],'tweens':[],'createTween':function(_0x43760f,_0x2efffb){
var _0xc28a58=_0x51635f['Tween'](_0x406f05,_0x31f238['opts'],_0x43760f,_0x2efffb,_0x31f238['opts']['specialEasing'][_0x43760f]||_0x31f238['opts']['easing']);
return _0x31f238['tweens']['push'](_0xc28a58),_0xc28a58;

},'stop':function(_0x44c222){
var _0x46b575=0x0,_0x3203e1=_0x44c222?_0x31f238['tweens']['length']:0x0;
if(_0x114261)return this;
for(_0x114261=!0x0;
_0x46b575<_0x3203e1;
_0x46b575++)_0x31f238['tweens'][_0x46b575]['run'](0x1);
return _0x44c222?(_0x15b12e['notifyWith'](_0x406f05,[_0x31f238,0x1,0x0]),_0x15b12e['resolveWith'](_0x406f05,[_0x31f238,_0x44c222])):_0x15b12e['rejectWith'](_0x406f05,[_0x31f238,_0x44c222]),this;

}
});
_0x3130b7=_0x31f238['props'];
_0x4d7354=_0x31f238['opts']['specialEasing'];
var _0x373f90,_0xe5c08c,_0x2b69f0,_0x3f5082;
for(_0x16a73d in _0x3130b7)if(_0x373f90=_0x51635f['camelCase'](_0x16a73d),_0xe5c08c=_0x4d7354[_0x373f90],_0x2b69f0=_0x3130b7[_0x16a73d],Array['isArray'](_0x2b69f0)&&(_0xe5c08c=_0x2b69f0[0x1],_0x2b69f0=_0x3130b7[_0x16a73d]=_0x2b69f0[0x0]),_0x16a73d!==_0x373f90&&(_0x3130b7[_0x373f90]=_0x2b69f0,delete _0x3130b7[_0x16a73d]),_0x3f5082=_0x51635f['cssHooks'][_0x373f90],_0x3f5082&&'expand'in _0x3f5082)for(_0x16a73d in(_0x2b69f0=_0x3f5082['expand'](_0x2b69f0),delete _0x3130b7[_0x373f90],_0x2b69f0))_0x16a73d in _0x3130b7||(_0x3130b7[_0x16a73d]=_0x2b69f0[_0x16a73d],_0x4d7354[_0x16a73d]=_0xe5c08c);
else _0x4d7354[_0x373f90]=_0xe5c08c;
for(;
_0x1e1fd8<_0x5eadfe;
_0x1e1fd8++)if(_0x16a73d=_0x34b132['prefilters'][_0x1e1fd8]['call'](_0x31f238,_0x406f05,_0x3130b7,_0x31f238['opts']))return _0x51635f['isFunction'](_0x16a73d['stop'])&&(_0x51635f['_queueHooks'](_0x31f238['elem'],_0x31f238['opts']['queue'])['stop']=_0x51635f['proxy'](_0x16a73d['stop'],_0x16a73d)),_0x16a73d;
return _0x51635f['map'](_0x3130b7,_0x241214,_0x31f238),_0x51635f['isFunction'](_0x31f238['opts']['start'])&&_0x31f238['opts']['start']['call'](_0x406f05,_0x31f238),_0x31f238['progress'](_0x31f238['opts']['progress'])['done'](_0x31f238['opts']['done'],_0x31f238['opts']['complete'])['fail'](_0x31f238['opts']['fail'])['always'](_0x31f238['opts']['always']),_0x51635f['fx']['timer'](_0x51635f['extend'](_0x2af43a,{
'elem':_0x406f05,'anim':_0x31f238,'queue':_0x31f238['opts']['queue']
})),_0x31f238;

}function _0x3aa8ca(_0x281801){
return(_0x281801['match'](_0x38e92d)||[])['join']('\x20');

}function _0x5e8316(_0x537c37){
return _0x537c37['getAttribute']&&_0x537c37['getAttribute']('class')||'';

}function _0x502981(_0x3c5fc8,_0x124a31,_0x2e3d21,_0x4f96bc){
var _0x178187;
if(Array['isArray'](_0x124a31))_0x51635f['each'](_0x124a31,function(_0xeb326c,_0x49b78b){
_0x2e3d21||_0x47982a['test'](_0x3c5fc8)?_0x4f96bc(_0x3c5fc8,_0x49b78b):_0x502981(_0x3c5fc8+'['+('object'==typeof _0x49b78b&&null!=_0x49b78b?_0xeb326c:'')+']',_0x49b78b,_0x2e3d21,_0x4f96bc);

});
else if(_0x2e3d21||'object'!==_0x51635f['type'](_0x124a31))_0x4f96bc(_0x3c5fc8,_0x124a31);
else for(_0x178187 in _0x124a31)_0x502981(_0x3c5fc8+'['+_0x178187+']',_0x124a31[_0x178187],_0x2e3d21,_0x4f96bc);

}function _0x3cc398(_0x29076e){
return function(_0x1317f8,_0x5e24a5){
'string'!=typeof _0x1317f8&&(_0x5e24a5=_0x1317f8,_0x1317f8='*');
var _0x10b062,_0x439ab4=0x0,_0x59023f=_0x1317f8['toLowerCase']()['match'](_0x38e92d)||[];
if(_0x51635f['isFunction'](_0x5e24a5))for(;
_0x10b062=_0x59023f[_0x439ab4++];
)'+'===_0x10b062[0x0]?(_0x10b062=_0x10b062['slice'](0x1)||'*',(_0x29076e[_0x10b062]=_0x29076e[_0x10b062]||[])['unshift'](_0x5e24a5)):(_0x29076e[_0x10b062]=_0x29076e[_0x10b062]||[])['push'](_0x5e24a5);

};

}function _0x4a09e0(_0x4450da,_0x3af8bc,_0x14f14e,_0xd2911d){
function _0x141bba(_0x1b8b44){
var _0x94233f;
return _0x1bc8a5[_0x1b8b44]=!0x0,_0x51635f['each'](_0x4450da[_0x1b8b44]||[],function(_0x4fedc9,_0x32b126){
var _0x6b056d=_0x32b126(_0x3af8bc,_0x14f14e,_0xd2911d);
return'string'!=typeof _0x6b056d||_0x467bd3||_0x1bc8a5[_0x6b056d]?_0x467bd3?!(_0x94233f=_0x6b056d):void 0x0:(_0x3af8bc['dataTypes']['unshift'](_0x6b056d),_0x141bba(_0x6b056d),!0x1);

}),_0x94233f;

}var _0x1bc8a5={

},_0x467bd3=_0x4450da===_0xa9db44;
return _0x141bba(_0x3af8bc['dataTypes'][0x0])||!_0x1bc8a5['*']&&_0x141bba('*');

}function _0x57c681(_0x317023,_0x1467b9){
var _0x384334,_0x3cabdf,_0x28c78d=_0x51635f['ajaxSettings']['flatOptions']||{

};
for(_0x384334 in _0x1467b9)void 0x0!==_0x1467b9[_0x384334]&&((_0x28c78d[_0x384334]?_0x317023:_0x3cabdf||(_0x3cabdf={

}))[_0x384334]=_0x1467b9[_0x384334]);
return _0x3cabdf&&_0x51635f['extend'](!0x0,_0x317023,_0x3cabdf),_0x317023;

}var _0x395f3e=[],_0x1efc0a=_0x4adbcc['document'],_0x1b36b2=Object['getPrototypeOf'],_0x235db8=_0x395f3e['slice'],_0x3e9281=_0x395f3e['concat'],_0x1f220d=_0x395f3e['push'],_0x440008=_0x395f3e['indexOf'],_0x54a7b5={

},_0x3a5f90=_0x54a7b5['toString'],_0x15ac1f=_0x54a7b5['hasOwnProperty'],_0x4e24c0=_0x15ac1f['toString'],_0x21d359=_0x4e24c0['call'](Object),_0x544208={

},_0x51635f=function(_0xdaf618,_0x8e8572){
return new _0x51635f['fn']['init'](_0xdaf618,_0x8e8572);

},_0x3f412f=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2cec90=/^-ms-/,_0x225968=/-([a-z])/g,_0xa76f1c=function(_0x48746a,_0x3ee048){
return _0x3ee048['toUpperCase']();

};
_0x51635f['fn']=_0x51635f['prototype']={
'jquery':'3.2.1','constructor':_0x51635f,'length':0x0,'toArray':function(){
return _0x235db8['call'](this);

},'get':function(_0x3bfef2){
return null==_0x3bfef2?_0x235db8['call'](this):0x0>_0x3bfef2?this[_0x3bfef2+this['length']]:this[_0x3bfef2];

},'pushStack':function(_0x14f1e5){
_0x14f1e5=_0x51635f['merge'](this['constructor'](),_0x14f1e5);
return _0x14f1e5['prevObject']=this,_0x14f1e5;

},'each':function(_0x259429){
return _0x51635f['each'](this,_0x259429);

},'map':function(_0x21fc98){
return this['pushStack'](_0x51635f['map'](this,function(_0xaddd9f,_0x56d5c6){
return _0x21fc98['call'](_0xaddd9f,_0x56d5c6,_0xaddd9f);

}));

},'slice':function(){
return this['pushStack'](_0x235db8['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x95a568){
var _0x33a0bd=this['length'];
_0x95a568=+_0x95a568+(0x0>_0x95a568?_0x33a0bd:0x0);
return this['pushStack'](0x0<=_0x95a568&&_0x95a568<_0x33a0bd?[this[_0x95a568]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x1f220d,'sort':_0x395f3e['sort'],'splice':_0x395f3e['splice']
};
_0x51635f['extend']=_0x51635f['fn']['extend']=function(){
var _0x5a8261,_0x17649c,_0x4f38c9,_0x4009b7,_0x207dc1,_0x104f94,_0x458b31=arguments[0x0]||{

},_0xd79b7a=0x1,_0xba3033=arguments['length'],_0x264ad1=!0x1;
'boolean'==typeof _0x458b31&&(_0x264ad1=_0x458b31,_0x458b31=arguments[_0xd79b7a]||{

},_0xd79b7a++);
'object'==typeof _0x458b31||_0x51635f['isFunction'](_0x458b31)||(_0x458b31={

});
for(_0xd79b7a===_0xba3033&&(_0x458b31=this,_0xd79b7a--);
_0xd79b7a<_0xba3033;
_0xd79b7a++)if(null!=(_0x5a8261=arguments[_0xd79b7a]))for(_0x17649c in _0x5a8261)_0x4f38c9=_0x458b31[_0x17649c],_0x4009b7=_0x5a8261[_0x17649c],_0x458b31!==_0x4009b7&&(_0x264ad1&&_0x4009b7&&(_0x51635f['isPlainObject'](_0x4009b7)||(_0x207dc1=Array['isArray'](_0x4009b7)))?(_0x207dc1?(_0x207dc1=!0x1,_0x104f94=_0x4f38c9&&Array['isArray'](_0x4f38c9)?_0x4f38c9:[]):_0x104f94=_0x4f38c9&&_0x51635f['isPlainObject'](_0x4f38c9)?_0x4f38c9:{

},_0x458b31[_0x17649c]=_0x51635f['extend'](_0x264ad1,_0x104f94,_0x4009b7)):void 0x0!==_0x4009b7&&(_0x458b31[_0x17649c]=_0x4009b7));
return _0x458b31;

};
_0x51635f['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x2204aa){
throw Error(_0x2204aa);

},'noop':function(){

},'isFunction':function(_0x4a3d44){
return'function'===_0x51635f['type'](_0x4a3d44);

},'isWindow':function(_0x1f990f){
return null!=_0x1f990f&&_0x1f990f===_0x1f990f['window'];

},'isNumeric':function(_0x39c404){
var _0x1d45c9=_0x51635f['type'](_0x39c404);
return('number'===_0x1d45c9||'string'===_0x1d45c9)&&!isNaN(_0x39c404-parseFloat(_0x39c404));

},'isPlainObject':function(_0x40487a){
var _0x1961a3,_0x1eb8de;
return!(!_0x40487a||'[object\x20Object]'!==_0x3a5f90['call'](_0x40487a))&&(!(_0x1961a3=_0x1b36b2(_0x40487a))||(_0x1eb8de=_0x15ac1f['call'](_0x1961a3,'constructor')&&_0x1961a3['constructor'],'function'==typeof _0x1eb8de&&_0x4e24c0['call'](_0x1eb8de)===_0x21d359));

},'isEmptyObject':function(_0x29084f){
for(var _0x1e3a7f in _0x29084f)return!0x1;
return!0x0;

},'type':function(_0x2171de){
return null==_0x2171de?_0x2171de+'':'object'==typeof _0x2171de||'function'==typeof _0x2171de?_0x54a7b5[_0x3a5f90['call'](_0x2171de)]||'object':typeof _0x2171de;

},'globalEval':function(_0x9acdeb){
_0x37af92(_0x9acdeb);

},'camelCase':function(_0x203594){
return _0x203594['replace'](_0x2cec90,'ms-')['replace'](_0x225968,_0xa76f1c);

},'each':function(_0x15b615,_0x468449){
var _0x40aeb3,_0x4b6297=0x0;
if(_0x3e6f67(_0x15b615))for(_0x40aeb3=_0x15b615['length'];
_0x4b6297<_0x40aeb3&&!0x1!==_0x468449['call'](_0x15b615[_0x4b6297],_0x4b6297,_0x15b615[_0x4b6297]);
_0x4b6297++);
else for(_0x4b6297 in _0x15b615)if(!0x1===_0x468449['call'](_0x15b615[_0x4b6297],_0x4b6297,_0x15b615[_0x4b6297]))break;
return _0x15b615;

},'trim':function(_0x30568e){
return null==_0x30568e?'':(_0x30568e+'')['replace'](_0x3f412f,'');

},'makeArray':function(_0x4f9058,_0x36792f){
var _0x218873=_0x36792f||[];
return null!=_0x4f9058&&(_0x3e6f67(Object(_0x4f9058))?_0x51635f['merge'](_0x218873,'string'==typeof _0x4f9058?[_0x4f9058]:_0x4f9058):_0x1f220d['call'](_0x218873,_0x4f9058)),_0x218873;

},'inArray':function(_0x53661b,_0x1871b8,_0x447764){
return null==_0x1871b8?-0x1:_0x440008['call'](_0x1871b8,_0x53661b,_0x447764);

},'merge':function(_0xb0f545,_0x58bcb2){
for(var _0x507283=+_0x58bcb2['length'],_0x3c7dd0=0x0,_0xcfb1a7=_0xb0f545['length'];
_0x3c7dd0<_0x507283;
_0x3c7dd0++)_0xb0f545[_0xcfb1a7++]=_0x58bcb2[_0x3c7dd0];
return _0xb0f545['length']=_0xcfb1a7,_0xb0f545;

},'grep':function(_0x35432f,_0x2bdb64,_0x3230d7){
for(var _0x44dc95=[],_0x176726=0x0,_0x2b5eb3=_0x35432f['length'],_0xfb4c08=!_0x3230d7;
_0x176726<_0x2b5eb3;
_0x176726++)_0x3230d7=!_0x2bdb64(_0x35432f[_0x176726],_0x176726),_0x3230d7!==_0xfb4c08&&_0x44dc95['push'](_0x35432f[_0x176726]);
return _0x44dc95;

},'map':function(_0x5549f8,_0x8c1376,_0x2aadee){
var _0x53ecf8,_0x2cbf53,_0x8f8b46=0x0,_0x2c7a46=[];
if(_0x3e6f67(_0x5549f8))for(_0x53ecf8=_0x5549f8['length'];
_0x8f8b46<_0x53ecf8;
_0x8f8b46++)_0x2cbf53=_0x8c1376(_0x5549f8[_0x8f8b46],_0x8f8b46,_0x2aadee),null!=_0x2cbf53&&_0x2c7a46['push'](_0x2cbf53);
else for(_0x8f8b46 in _0x5549f8)_0x2cbf53=_0x8c1376(_0x5549f8[_0x8f8b46],_0x8f8b46,_0x2aadee),null!=_0x2cbf53&&_0x2c7a46['push'](_0x2cbf53);
return _0x3e9281['apply']([],_0x2c7a46);

},'guid':0x1,'proxy':function(_0x146e25,_0x697bd){
var _0xc58b96,_0x49a4b3,_0xaa1ef1;
if('string'==typeof _0x697bd&&(_0xc58b96=_0x146e25[_0x697bd],_0x697bd=_0x146e25,_0x146e25=_0xc58b96),_0x51635f['isFunction'](_0x146e25))return _0x49a4b3=_0x235db8['call'](arguments,0x2),_0xaa1ef1=function(){
return _0x146e25['apply'](_0x697bd||this,_0x49a4b3['concat'](_0x235db8['call'](arguments)));

},_0xaa1ef1['guid']=_0x146e25['guid']=_0x146e25['guid']||_0x51635f['guid']++,_0xaa1ef1;

},'now':Date['now'],'support':_0x544208
});
'function'==typeof Symbol&&(_0x51635f['fn'][Symbol['iterator']]=_0x395f3e[Symbol['iterator']]);
_0x51635f['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x57fda8,_0x27618c){
_0x54a7b5['[object\x20'+_0x27618c+']']=_0x27618c['toLowerCase']();

});
var _0x708740,_0x4ade6d=_0x4adbcc,_0x9e6ed3=function(_0x36cb5f,_0x25c728,_0x471516,_0x3cce14){
var _0x5eca14,_0x5251da,_0x5e9ed8,_0xe910b6,_0x1db850,_0x380fc6=_0x25c728&&_0x25c728['ownerDocument'],_0x19062c=_0x25c728?_0x25c728['nodeType']:0x9;
if(_0x471516=_0x471516||[],'string'!=typeof _0x36cb5f||!_0x36cb5f||0x1!==_0x19062c&&0x9!==_0x19062c&&0xb!==_0x19062c)return _0x471516;
if(!_0x3cce14&&((_0x25c728?_0x25c728['ownerDocument']||_0x25c728:_0x4ac84d)!==_0x2260eb&&_0x358a25(_0x25c728),_0x25c728=_0x25c728||_0x2260eb,_0x458e7b)){
if(0xb!==_0x19062c&&(_0xe910b6=_0x6f5069['exec'](_0x36cb5f)))if(_0x5eca14=_0xe910b6[0x1])if(0x9===_0x19062c){
if(!(_0x5251da=_0x25c728['getElementById'](_0x5eca14)))return _0x471516;
if(_0x5251da['id']===_0x5eca14)return _0x471516['push'](_0x5251da),_0x471516;

}else{
if(_0x380fc6&&(_0x5251da=_0x380fc6['getElementById'](_0x5eca14))&&_0x5b1eb8(_0x25c728,_0x5251da)&&_0x5251da['id']===_0x5eca14)return _0x471516['push'](_0x5251da),_0x471516;

}else{
if(_0xe910b6[0x2])return _0x5b516d['apply'](_0x471516,_0x25c728['getElementsByTagName'](_0x36cb5f)),_0x471516;
if((_0x5eca14=_0xe910b6[0x3])&&_0x3525d4['getElementsByClassName']&&_0x25c728['getElementsByClassName'])return _0x5b516d['apply'](_0x471516,_0x25c728['getElementsByClassName'](_0x5eca14)),_0x471516;

}if(_0x3525d4['qsa']&&!_0x3336c6[_0x36cb5f+'\x20']&&(!_0x50d885||!_0x50d885['test'](_0x36cb5f))){
if(0x1!==_0x19062c)_0x380fc6=_0x25c728,_0x1db850=_0x36cb5f;
else if('object'!==_0x25c728['nodeName']['toLowerCase']()){
(_0x5e9ed8=_0x25c728['getAttribute']('id'))?_0x5e9ed8=_0x5e9ed8['replace'](_0xb49b4b,_0x2e967c):_0x25c728['setAttribute']('id',_0x5e9ed8=_0x112c86);
_0x5251da=_0x5a297a(_0x36cb5f);
for(_0x5eca14=_0x5251da['length'];
_0x5eca14--;
)_0x5251da[_0x5eca14]='#'+_0x5e9ed8+'\x20'+_0x4fbc24(_0x5251da[_0x5eca14]);
_0x1db850=_0x5251da['join'](',');
_0x380fc6=_0x4b832d['test'](_0x36cb5f)&&_0x55fab7(_0x25c728['parentNode'])||_0x25c728;

}if(_0x1db850)try{
return _0x5b516d['apply'](_0x471516,_0x380fc6['querySelectorAll'](_0x1db850)),_0x471516;

}catch(_0x3f7733){

}finally{
_0x5e9ed8===_0x112c86&&_0x25c728['removeAttribute']('id');

}
}
}return _0x149b55(_0x36cb5f['replace'](_0x254d18,'$1'),_0x25c728,_0x471516,_0x3cce14);

},_0x3db292=function(){
function _0x1f9819(_0xa6ef4f,_0xc9e908){
return _0x465dcf['push'](_0xa6ef4f+'\x20')>_0x59522e['cacheLength']&&delete _0x1f9819[_0x465dcf['shift']()],_0x1f9819[_0xa6ef4f+'\x20']=_0xc9e908;

}var _0x465dcf=[];
return _0x1f9819;

},_0x3cf4b5=function(_0x46d7ef){
return _0x46d7ef[_0x112c86]=!0x0,_0x46d7ef;

},_0x4ad19d=function(_0x5d425e){
var _0x7dbe77=_0x2260eb['createElement']('fieldset');
try{
return!!_0x5d425e(_0x7dbe77);

}catch(_0x1c4f2e){
return!0x1;

}finally{
_0x7dbe77['parentNode']&&_0x7dbe77['parentNode']['removeChild'](_0x7dbe77);

}
},_0x35e57b=function(_0x58a68e,_0x4c77a8){
for(var _0x29f7c1=_0x58a68e['split']('|'),_0x438b57=_0x29f7c1['length'];
_0x438b57--;
)_0x59522e['attrHandle'][_0x29f7c1[_0x438b57]]=_0x4c77a8;

},_0x1eb3ca=function(_0x49b86b,_0x518acd){
var _0x55c9d2=_0x518acd&&_0x49b86b,_0x4d34d8=_0x55c9d2&&0x1===_0x49b86b['nodeType']&&0x1===_0x518acd['nodeType']&&_0x49b86b['sourceIndex']-_0x518acd['sourceIndex'];
if(_0x4d34d8)return _0x4d34d8;
if(_0x55c9d2)for(;
_0x55c9d2=_0x55c9d2['nextSibling'];
)if(_0x55c9d2===_0x518acd)return-0x1;
return _0x49b86b?0x1:-0x1;

},_0x6e772d=function(_0x22e6f4){
return function(_0x28d888){
return'input'===_0x28d888['nodeName']['toLowerCase']()&&_0x28d888['type']===_0x22e6f4;

};

},_0x18adf2=function(_0x173530){
return function(_0xe80186){
var _0x18f841=_0xe80186['nodeName']['toLowerCase']();
return('input'===_0x18f841||'button'===_0x18f841)&&_0xe80186['type']===_0x173530;

};

},_0x21a424=function(_0x1e9cca){
return function(_0x48bfb3){
return'form'in _0x48bfb3?_0x48bfb3['parentNode']&&!0x1===_0x48bfb3['disabled']?'label'in _0x48bfb3?'label'in _0x48bfb3['parentNode']?_0x48bfb3['parentNode']['disabled']===_0x1e9cca:_0x48bfb3['disabled']===_0x1e9cca:_0x48bfb3['isDisabled']===_0x1e9cca||_0x48bfb3['isDisabled']!==!_0x1e9cca&&_0x5869d3(_0x48bfb3)===_0x1e9cca:_0x48bfb3['disabled']===_0x1e9cca:'label'in _0x48bfb3&&_0x48bfb3['disabled']===_0x1e9cca;

};

},_0x3930b2=function(_0x2558a7){
return _0x3cf4b5(function(_0x129eb6){
return _0x129eb6=+_0x129eb6,_0x3cf4b5(function(_0x325883,_0x31776a){
for(var _0x1b2d4e,_0x265c4e=_0x2558a7([],_0x325883['length'],_0x129eb6),_0x436055=_0x265c4e['length'];
_0x436055--;
)_0x325883[_0x1b2d4e=_0x265c4e[_0x436055]]&&(_0x325883[_0x1b2d4e]=!(_0x31776a[_0x1b2d4e]=_0x325883[_0x1b2d4e]));

});

});

},_0x55fab7=function(_0xd94898){
return _0xd94898&&'undefined'!=typeof _0xd94898['getElementsByTagName']&&_0xd94898;

},_0x131ae2=function(){

},_0x4fbc24=function(_0x3c2108){
for(var _0x28ffa8=0x0,_0x9ad744=_0x3c2108['length'],_0x55a4e0='';
_0x28ffa8<_0x9ad744;
_0x28ffa8++)_0x55a4e0+=_0x3c2108[_0x28ffa8]['value'];
return _0x55a4e0;

},_0x377c19=function(_0x2c690a,_0x9901f1,_0x439413){
var _0x43cfb4=_0x9901f1['dir'],_0x93f828=_0x9901f1['next'],_0xf2dca5=_0x93f828||_0x43cfb4,_0x2fd4bf=_0x439413&&'parentNode'===_0xf2dca5,_0x3b2e91=_0xaffbce++;
return _0x9901f1['first']?function(_0x54bc0a,_0x59b3ed,_0x50bf39){
for(;
_0x54bc0a=_0x54bc0a[_0x43cfb4];
)if(0x1===_0x54bc0a['nodeType']||_0x2fd4bf)return _0x2c690a(_0x54bc0a,_0x59b3ed,_0x50bf39);
return!0x1;

}:function(_0x227b39,_0x3451b5,_0x2377d7){
var _0x34e988,_0x4b5627,_0x3574bb,_0x5a3577=[_0x5fa848,_0x3b2e91];
if(_0x2377d7)for(;
_0x227b39=_0x227b39[_0x43cfb4];
){
if((0x1===_0x227b39['nodeType']||_0x2fd4bf)&&_0x2c690a(_0x227b39,_0x3451b5,_0x2377d7))return!0x0;

}else for(;
_0x227b39=_0x227b39[_0x43cfb4];
)if(0x1===_0x227b39['nodeType']||_0x2fd4bf)if(_0x3574bb=_0x227b39[_0x112c86]||(_0x227b39[_0x112c86]={

}),_0x4b5627=_0x3574bb[_0x227b39['uniqueID']]||(_0x3574bb[_0x227b39['uniqueID']]={

}),_0x93f828&&_0x93f828===_0x227b39['nodeName']['toLowerCase']())_0x227b39=_0x227b39[_0x43cfb4]||_0x227b39;
else{
if((_0x34e988=_0x4b5627[_0xf2dca5])&&_0x34e988[0x0]===_0x5fa848&&_0x34e988[0x1]===_0x3b2e91)return _0x5a3577[0x2]=_0x34e988[0x2];
if(_0x4b5627[_0xf2dca5]=_0x5a3577,_0x5a3577[0x2]=_0x2c690a(_0x227b39,_0x3451b5,_0x2377d7))return!0x0;

}return!0x1;

};

},_0x452a6a=function(_0x9a6153){
return 0x1<_0x9a6153['length']?function(_0x5c9efd,_0x44a2a7,_0x31ee02){
for(var _0x1f5cdb=_0x9a6153['length'];
_0x1f5cdb--;
)if(!_0x9a6153[_0x1f5cdb](_0x5c9efd,_0x44a2a7,_0x31ee02))return!0x1;
return!0x0;

}:_0x9a6153[0x0];

},_0x274da5=function(_0x66ec31,_0x52ead6,_0x3005ac,_0x4b0f4c,_0x3f1279){
for(var _0x13acf5,_0x3767a9=[],_0x376e7c=0x0,_0x4f1476=_0x66ec31['length'],_0x28eec3=null!=_0x52ead6;
_0x376e7c<_0x4f1476;
_0x376e7c++)(_0x13acf5=_0x66ec31[_0x376e7c])&&(_0x3005ac&&!_0x3005ac(_0x13acf5,_0x4b0f4c,_0x3f1279)||(_0x3767a9['push'](_0x13acf5),_0x28eec3&&_0x52ead6['push'](_0x376e7c)));
return _0x3767a9;

},_0x1cb532=function(_0x36a075,_0x5eedde,_0x4406a1,_0x50ab84,_0xe8e92c,_0x1927bf){
return _0x50ab84&&!_0x50ab84[_0x112c86]&&(_0x50ab84=_0x1cb532(_0x50ab84)),_0xe8e92c&&!_0xe8e92c[_0x112c86]&&(_0xe8e92c=_0x1cb532(_0xe8e92c,_0x1927bf)),_0x3cf4b5(function(_0x4bbb85,_0x282eac,_0x39a58e,_0x5afb86){
var _0x3352b3,_0x1974b8,_0x36646e=[],_0x2050dc=[],_0x5aae54=_0x282eac['length'],_0x46696c;
if(!(_0x46696c=_0x4bbb85)){
_0x46696c=_0x5eedde||'*';
for(var _0x8058b4=_0x39a58e['nodeType']?[_0x39a58e]:_0x39a58e,_0x69142=[],_0x52f555=0x0,_0x2841e1=_0x8058b4['length'];
_0x52f555<_0x2841e1;
_0x52f555++)_0x9e6ed3(_0x46696c,_0x8058b4[_0x52f555],_0x69142);
_0x46696c=_0x69142;

}_0x46696c=!_0x36a075||!_0x4bbb85&&_0x5eedde?_0x46696c:_0x274da5(_0x46696c,_0x36646e,_0x36a075,_0x39a58e,_0x5afb86);
_0x8058b4=_0x4406a1?_0xe8e92c||(_0x4bbb85?_0x36a075:_0x5aae54||_0x50ab84)?[]:_0x282eac:_0x46696c;
if(_0x4406a1&&_0x4406a1(_0x46696c,_0x8058b4,_0x39a58e,_0x5afb86),_0x50ab84){
_0x3352b3=_0x274da5(_0x8058b4,_0x2050dc);
_0x50ab84(_0x3352b3,[],_0x39a58e,_0x5afb86);
for(_0x39a58e=_0x3352b3['length'];
_0x39a58e--;
)(_0x1974b8=_0x3352b3[_0x39a58e])&&(_0x8058b4[_0x2050dc[_0x39a58e]]=!(_0x46696c[_0x2050dc[_0x39a58e]]=_0x1974b8));

}if(_0x4bbb85){
if(_0xe8e92c||_0x36a075){
if(_0xe8e92c){
_0x3352b3=[];
for(_0x39a58e=_0x8058b4['length'];
_0x39a58e--;
)(_0x1974b8=_0x8058b4[_0x39a58e])&&_0x3352b3['push'](_0x46696c[_0x39a58e]=_0x1974b8);
_0xe8e92c(null,_0x8058b4=[],_0x3352b3,_0x5afb86);

}for(_0x39a58e=_0x8058b4['length'];
_0x39a58e--;
)(_0x1974b8=_0x8058b4[_0x39a58e])&&-0x1<(_0x3352b3=_0xe8e92c?_0x22c5a6(_0x4bbb85,_0x1974b8):_0x36646e[_0x39a58e])&&(_0x4bbb85[_0x3352b3]=!(_0x282eac[_0x3352b3]=_0x1974b8));

}
}else _0x8058b4=_0x274da5(_0x8058b4===_0x282eac?_0x8058b4['splice'](_0x5aae54,_0x8058b4['length']):_0x8058b4),_0xe8e92c?_0xe8e92c(null,_0x282eac,_0x8058b4,_0x5afb86):_0x5b516d['apply'](_0x282eac,_0x8058b4);

});

},_0x4ba762=function(_0x809f70){
var _0x1de9ef,_0x5f1337,_0x384786,_0x5a6d7a=_0x809f70['length'],_0xa9b07c=_0x59522e['relative'][_0x809f70[0x0]['type']];
_0x5f1337=_0xa9b07c||_0x59522e['relative']['\x20'];
for(var _0x5254a5=_0xa9b07c?0x1:0x0,_0x289d42=_0x377c19(function(_0x5106ec){
return _0x5106ec===_0x1de9ef;

},_0x5f1337,!0x0),_0x2bf154=_0x377c19(function(_0x504b76){
return-0x1<_0x22c5a6(_0x1de9ef,_0x504b76);

},_0x5f1337,!0x0),_0x43fe19=[function(_0x33f612,_0x1020f4,_0x2b36dc){
_0x33f612=!_0xa9b07c&&(_0x2b36dc||_0x1020f4!==_0x97a056)||((_0x1de9ef=_0x1020f4)['nodeType']?_0x289d42(_0x33f612,_0x1020f4,_0x2b36dc):_0x2bf154(_0x33f612,_0x1020f4,_0x2b36dc));
return _0x1de9ef=null,_0x33f612;

}];
_0x5254a5<_0x5a6d7a;
_0x5254a5++)if(_0x5f1337=_0x59522e['relative'][_0x809f70[_0x5254a5]['type']])_0x43fe19=[_0x377c19(_0x452a6a(_0x43fe19),_0x5f1337)];
else{
if(_0x5f1337=_0x59522e['filter'][_0x809f70[_0x5254a5]['type']]['apply'](null,_0x809f70[_0x5254a5]['matches']),_0x5f1337[_0x112c86]){
for(_0x384786=++_0x5254a5;
_0x384786<_0x5a6d7a&&!_0x59522e['relative'][_0x809f70[_0x384786]['type']];
_0x384786++);
return _0x1cb532(0x1<_0x5254a5&&_0x452a6a(_0x43fe19),0x1<_0x5254a5&&_0x4fbc24(_0x809f70['slice'](0x0,_0x5254a5-0x1)['concat']({
'value':'\x20'===_0x809f70[_0x5254a5-0x2]['type']?'*':''
}))['replace'](_0x254d18,'$1'),_0x5f1337,_0x5254a5<_0x384786&&_0x4ba762(_0x809f70['slice'](_0x5254a5,_0x384786)),_0x384786<_0x5a6d7a&&_0x4ba762(_0x809f70=_0x809f70['slice'](_0x384786)),_0x384786<_0x5a6d7a&&_0x4fbc24(_0x809f70));

}_0x43fe19['push'](_0x5f1337);

}return _0x452a6a(_0x43fe19);

},_0x22d4dd,_0x3525d4,_0x59522e,_0x409f62,_0x1ee295,_0x5a297a,_0x47a928,_0x149b55,_0x97a056,_0x56e16e,_0x51ad29,_0x358a25,_0x2260eb,_0x27e610,_0x458e7b,_0x50d885,_0x56f485,_0x3acc11,_0x5b1eb8,_0x112c86='sizzle'+0x1*new Date(),_0x4ac84d=_0x4ade6d['document'],_0x5fa848=0x0,_0xaffbce=0x0,_0x268000=_0x3db292(),_0x38a57c=_0x3db292(),_0x3336c6=_0x3db292(),_0x2fb6c9=function(_0x4a2163,_0x1696c8){
return _0x4a2163===_0x1696c8&&(_0x51ad29=!0x0),0x0;

},_0x34653f={

}['hasOwnProperty'],_0x54d835=[],_0x3cfac2=_0x54d835['pop'],_0x1f510b=_0x54d835['push'],_0x5b516d=_0x54d835['push'],_0x42a14b=_0x54d835['slice'],_0x22c5a6=function(_0x557c6d,_0xbb99cf){
for(var _0x5919c2=0x0,_0x519730=_0x557c6d['length'];
_0x5919c2<_0x519730;
_0x5919c2++)if(_0x557c6d[_0x5919c2]===_0xbb99cf)return _0x5919c2;
return-0x1;

},_0x429429=/[\x20\t\r\n\f]+/g,_0x254d18=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x1ed426=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x9f804d=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x378c28=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x919034=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x5b33f6=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x514b00={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x22cbdb=/^(?:input|select|textarea|button)$/i,_0x175482=/^h\d$/i,_0x26ec37=/^[^{
]+\{
\s*\[native \w/,_0x6f5069=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x4b832d=/[+~]/,_0xc096c0=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x3ecf56=function(_0x55d96d,_0x2eaa00,_0x4470a7){
_0x55d96d='0x'+_0x2eaa00-0x10000;
return _0x55d96d!==_0x55d96d||_0x4470a7?_0x2eaa00:0x0>_0x55d96d?String['fromCharCode'](_0x55d96d+0x10000):String['fromCharCode'](_0x55d96d>>0xa|0xd800,0x3ff&_0x55d96d|0xdc00);

},_0xb49b4b=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x2e967c=function(_0x1e3a99,_0x1a9158){
return _0x1a9158?' '===_0x1e3a99?'�':_0x1e3a99['slice'](0x0,-0x1)+'\x5c'+_0x1e3a99['charCodeAt'](_0x1e3a99['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x1e3a99;

},_0x539f6e=function(){
_0x358a25();

},_0x5869d3=_0x377c19(function(_0x4a02c9){
return!0x0===_0x4a02c9['disabled']&&('form'in _0x4a02c9||'label'in _0x4a02c9);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x5b516d['apply'](_0x54d835=_0x42a14b['call'](_0x4ac84d['childNodes']),_0x4ac84d['childNodes']),_0x54d835[_0x4ac84d['childNodes']['length']]['nodeType'];

}catch(_0x2fd1c6){
_0x5b516d={
'apply':_0x54d835['length']?function(_0x4b676b,_0x406b36){
_0x1f510b['apply'](_0x4b676b,_0x42a14b['call'](_0x406b36));

}:function(_0x160a74,_0x13f75d){
for(var _0x4b65c3=_0x160a74['length'],_0x26f942=0x0;
_0x160a74[_0x4b65c3++]=_0x13f75d[_0x26f942++];
);
_0x160a74['length']=_0x4b65c3-0x1;

}
};

}_0x3525d4=_0x9e6ed3['support']={

};
_0x1ee295=_0x9e6ed3['isXML']=function(_0x22d608){
_0x22d608=_0x22d608&&(_0x22d608['ownerDocument']||_0x22d608)['documentElement'];
return!!_0x22d608&&'HTML'!==_0x22d608['nodeName'];

};
_0x358a25=_0x9e6ed3['setDocument']=function(_0x59c580){
var _0x447180,_0x4f375a;
_0x59c580=_0x59c580?_0x59c580['ownerDocument']||_0x59c580:_0x4ac84d;
return _0x59c580!==_0x2260eb&&0x9===_0x59c580['nodeType']&&_0x59c580['documentElement']?(_0x2260eb=_0x59c580,_0x27e610=_0x2260eb['documentElement'],_0x458e7b=!_0x1ee295(_0x2260eb),_0x4ac84d!==_0x2260eb&&(_0x4f375a=_0x2260eb['defaultView'])&&_0x4f375a['top']!==_0x4f375a&&(_0x4f375a['addEventListener']?_0x4f375a['addEventListener']('unload',_0x539f6e,!0x1):_0x4f375a['attachEvent']&&_0x4f375a['attachEvent']('onunload',_0x539f6e)),_0x3525d4['attributes']=_0x4ad19d(function(_0x1cfe63){
return _0x1cfe63['className']='i',!_0x1cfe63['getAttribute']('className');

}),_0x3525d4['getElementsByTagName']=_0x4ad19d(function(_0x367d49){
return _0x367d49['appendChild'](_0x2260eb['createComment']('')),!_0x367d49['getElementsByTagName']('*')['length'];

}),_0x3525d4['getElementsByClassName']=_0x26ec37['test'](_0x2260eb['getElementsByClassName']),_0x3525d4['getById']=_0x4ad19d(function(_0x170b4d){
return _0x27e610['appendChild'](_0x170b4d)['id']=_0x112c86,!_0x2260eb['getElementsByName']||!_0x2260eb['getElementsByName'](_0x112c86)['length'];

}),_0x3525d4['getById']?(_0x59522e['filter']['ID']=function(_0x8df554){
var _0x17b883=_0x8df554['replace'](_0xc096c0,_0x3ecf56);
return function(_0x1fa1d3){
return _0x1fa1d3['getAttribute']('id')===_0x17b883;

};

},_0x59522e['find']['ID']=function(_0x335d4d,_0x558bd8){
if('undefined'!=typeof _0x558bd8['getElementById']&&_0x458e7b){
var _0xa45a92=_0x558bd8['getElementById'](_0x335d4d);
return _0xa45a92?[_0xa45a92]:[];

}
}):(_0x59522e['filter']['ID']=function(_0x129514){
var _0x1c4a57=_0x129514['replace'](_0xc096c0,_0x3ecf56);
return function(_0x10915a){
return(_0x10915a='undefined'!=typeof _0x10915a['getAttributeNode']&&_0x10915a['getAttributeNode']('id'))&&_0x10915a['value']===_0x1c4a57;

};

},_0x59522e['find']['ID']=function(_0x17b068,_0x1f01e1){
if('undefined'!=typeof _0x1f01e1['getElementById']&&_0x458e7b){
var _0x2b204a,_0x32231d,_0x36c4c3,_0x3f01aa=_0x1f01e1['getElementById'](_0x17b068);
if(_0x3f01aa){
if(_0x2b204a=_0x3f01aa['getAttributeNode']('id'),_0x2b204a&&_0x2b204a['value']===_0x17b068)return[_0x3f01aa];
_0x36c4c3=_0x1f01e1['getElementsByName'](_0x17b068);
for(_0x32231d=0x0;
_0x3f01aa=_0x36c4c3[_0x32231d++];
)if(_0x2b204a=_0x3f01aa['getAttributeNode']('id'),_0x2b204a&&_0x2b204a['value']===_0x17b068)return[_0x3f01aa];

}return[];

}
}),_0x59522e['find']['TAG']=_0x3525d4['getElementsByTagName']?function(_0x30c2f6,_0x10bbde){
return'undefined'!=typeof _0x10bbde['getElementsByTagName']?_0x10bbde['getElementsByTagName'](_0x30c2f6):_0x3525d4['qsa']?_0x10bbde['querySelectorAll'](_0x30c2f6):void 0x0;

}:function(_0x4a1c25,_0x5915c3){
var _0x1b7c1f,_0x46410f=[],_0xe974cc=0x0,_0x444f58=_0x5915c3['getElementsByTagName'](_0x4a1c25);
if('*'===_0x4a1c25){
for(;
_0x1b7c1f=_0x444f58[_0xe974cc++];
)0x1===_0x1b7c1f['nodeType']&&_0x46410f['push'](_0x1b7c1f);
return _0x46410f;

}return _0x444f58;

},_0x59522e['find']['CLASS']=_0x3525d4['getElementsByClassName']&&function(_0x44eeeb,_0x1a4d99){
if('undefined'!=typeof _0x1a4d99['getElementsByClassName']&&_0x458e7b)return _0x1a4d99['getElementsByClassName'](_0x44eeeb);

},_0x56f485=[],_0x50d885=[],(_0x3525d4['qsa']=_0x26ec37['test'](_0x2260eb['querySelectorAll']))&&(_0x4ad19d(function(_0x7fc1e5){
_0x27e610['appendChild'](_0x7fc1e5)['innerHTML']='<a\x20id=\x27'+_0x112c86+'\x27></a><select\x20id=\x27'+_0x112c86+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x7fc1e5['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x50d885['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x7fc1e5['querySelectorAll']('[selected]')['length']||_0x50d885['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x7fc1e5['querySelectorAll']('[id~='+_0x112c86+'-]')['length']||_0x50d885['push']('~=');
_0x7fc1e5['querySelectorAll'](':checked')['length']||_0x50d885['push'](':checked');
_0x7fc1e5['querySelectorAll']('a#'+_0x112c86+'+*')['length']||_0x50d885['push']('.#.+[+~]');

}),_0x4ad19d(function(_0x3988fb){
_0x3988fb['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x23620d=_0x2260eb['createElement']('input');
_0x23620d['setAttribute']('type','hidden');
_0x3988fb['appendChild'](_0x23620d)['setAttribute']('name','D');
_0x3988fb['querySelectorAll']('[name=d]')['length']&&_0x50d885['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x3988fb['querySelectorAll'](':enabled')['length']&&_0x50d885['push'](':enabled',':disabled');
_0x27e610['appendChild'](_0x3988fb)['disabled']=!0x0;
0x2!==_0x3988fb['querySelectorAll'](':disabled')['length']&&_0x50d885['push'](':enabled',':disabled');
_0x3988fb['querySelectorAll']('*,:x');
_0x50d885['push'](',.*:');

})),(_0x3525d4['matchesSelector']=_0x26ec37['test'](_0x3acc11=_0x27e610['matches']||_0x27e610['webkitMatchesSelector']||_0x27e610['mozMatchesSelector']||_0x27e610['oMatchesSelector']||_0x27e610['msMatchesSelector']))&&_0x4ad19d(function(_0x46ff5d){
_0x3525d4['disconnectedMatch']=_0x3acc11['call'](_0x46ff5d,'*');
_0x3acc11['call'](_0x46ff5d,'[s!=\x27\x27]:x');
_0x56f485['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x50d885=_0x50d885['length']&&RegExp(_0x50d885['join']('|')),_0x56f485=_0x56f485['length']&&RegExp(_0x56f485['join']('|')),_0x447180=_0x26ec37['test'](_0x27e610['compareDocumentPosition']),_0x5b1eb8=_0x447180||_0x26ec37['test'](_0x27e610['contains'])?function(_0x291dd0,_0xd20b03){
var _0x598b7c=0x9===_0x291dd0['nodeType']?_0x291dd0['documentElement']:_0x291dd0,_0x19585e=_0xd20b03&&_0xd20b03['parentNode'];
return _0x291dd0===_0x19585e||!(!_0x19585e||0x1!==_0x19585e['nodeType']||!(_0x598b7c['contains']?_0x598b7c['contains'](_0x19585e):_0x291dd0['compareDocumentPosition']&&0x10&_0x291dd0['compareDocumentPosition'](_0x19585e)));

}:function(_0x1b0e4d,_0x554c77){
if(_0x554c77)for(;
_0x554c77=_0x554c77['parentNode'];
)if(_0x554c77===_0x1b0e4d)return!0x0;
return!0x1;

},_0x2fb6c9=_0x447180?function(_0x48b22a,_0x30bb9a){
if(_0x48b22a===_0x30bb9a)return _0x51ad29=!0x0,0x0;
var _0x206c19=!_0x48b22a['compareDocumentPosition']-!_0x30bb9a['compareDocumentPosition'];
return _0x206c19?_0x206c19:(_0x206c19=(_0x48b22a['ownerDocument']||_0x48b22a)===(_0x30bb9a['ownerDocument']||_0x30bb9a)?_0x48b22a['compareDocumentPosition'](_0x30bb9a):0x1,0x1&_0x206c19||!_0x3525d4['sortDetached']&&_0x30bb9a['compareDocumentPosition'](_0x48b22a)===_0x206c19?_0x48b22a===_0x2260eb||_0x48b22a['ownerDocument']===_0x4ac84d&&_0x5b1eb8(_0x4ac84d,_0x48b22a)?-0x1:_0x30bb9a===_0x2260eb||_0x30bb9a['ownerDocument']===_0x4ac84d&&_0x5b1eb8(_0x4ac84d,_0x30bb9a)?0x1:_0x56e16e?_0x22c5a6(_0x56e16e,_0x48b22a)-_0x22c5a6(_0x56e16e,_0x30bb9a):0x0:0x4&_0x206c19?-0x1:0x1);

}:function(_0x27b4e8,_0x10698e){
if(_0x27b4e8===_0x10698e)return _0x51ad29=!0x0,0x0;
var _0x20491a,_0x1278b2=0x0;
_0x20491a=_0x27b4e8['parentNode'];
var _0x3e619e=_0x10698e['parentNode'],_0x1c7462=[_0x27b4e8],_0x1b8ffc=[_0x10698e];
if(!_0x20491a||!_0x3e619e)return _0x27b4e8===_0x2260eb?-0x1:_0x10698e===_0x2260eb?0x1:_0x20491a?-0x1:_0x3e619e?0x1:_0x56e16e?_0x22c5a6(_0x56e16e,_0x27b4e8)-_0x22c5a6(_0x56e16e,_0x10698e):0x0;
if(_0x20491a===_0x3e619e)return _0x1eb3ca(_0x27b4e8,_0x10698e);
for(_0x20491a=_0x27b4e8;
_0x20491a=_0x20491a['parentNode'];
)_0x1c7462['unshift'](_0x20491a);
for(_0x20491a=_0x10698e;
_0x20491a=_0x20491a['parentNode'];
)_0x1b8ffc['unshift'](_0x20491a);
for(;
_0x1c7462[_0x1278b2]===_0x1b8ffc[_0x1278b2];
)_0x1278b2++;
return _0x1278b2?_0x1eb3ca(_0x1c7462[_0x1278b2],_0x1b8ffc[_0x1278b2]):_0x1c7462[_0x1278b2]===_0x4ac84d?-0x1:_0x1b8ffc[_0x1278b2]===_0x4ac84d?0x1:0x0;

},_0x2260eb):_0x2260eb;

};
_0x9e6ed3['matches']=function(_0x9cf1a8,_0x2a60dd){
return _0x9e6ed3(_0x9cf1a8,null,null,_0x2a60dd);

};
_0x9e6ed3['matchesSelector']=function(_0x1e51f1,_0x1481e9){
if((_0x1e51f1['ownerDocument']||_0x1e51f1)!==_0x2260eb&&_0x358a25(_0x1e51f1),_0x1481e9=_0x1481e9['replace'](_0x378c28,'=\x27$1\x27]'),_0x3525d4['matchesSelector']&&_0x458e7b&&!_0x3336c6[_0x1481e9+'\x20']&&(!_0x56f485||!_0x56f485['test'](_0x1481e9))&&(!_0x50d885||!_0x50d885['test'](_0x1481e9)))try{
var _0x357cba=_0x3acc11['call'](_0x1e51f1,_0x1481e9);
if(_0x357cba||_0x3525d4['disconnectedMatch']||_0x1e51f1['document']&&0xb!==_0x1e51f1['document']['nodeType'])return _0x357cba;

}catch(_0x500036){

}return 0x0<_0x9e6ed3(_0x1481e9,_0x2260eb,null,[_0x1e51f1])['length'];

};
_0x9e6ed3['contains']=function(_0x3b271d,_0x2aaff3){
return(_0x3b271d['ownerDocument']||_0x3b271d)!==_0x2260eb&&_0x358a25(_0x3b271d),_0x5b1eb8(_0x3b271d,_0x2aaff3);

};
_0x9e6ed3['attr']=function(_0x47d700,_0x56ec35){
(_0x47d700['ownerDocument']||_0x47d700)!==_0x2260eb&&_0x358a25(_0x47d700);
var _0x572a40=_0x59522e['attrHandle'][_0x56ec35['toLowerCase']()],_0x572a40=_0x572a40&&_0x34653f['call'](_0x59522e['attrHandle'],_0x56ec35['toLowerCase']())?_0x572a40(_0x47d700,_0x56ec35,!_0x458e7b):void 0x0;
return void 0x0!==_0x572a40?_0x572a40:_0x3525d4['attributes']||!_0x458e7b?_0x47d700['getAttribute'](_0x56ec35):(_0x572a40=_0x47d700['getAttributeNode'](_0x56ec35))&&_0x572a40['specified']?_0x572a40['value']:null;

};
_0x9e6ed3['escape']=function(_0x19e74e){
return(_0x19e74e+'')['replace'](_0xb49b4b,_0x2e967c);

};
_0x9e6ed3['error']=function(_0x291a68){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x291a68);

};
_0x9e6ed3['uniqueSort']=function(_0x277264){
var _0x2542ba,_0x3633a5=[],_0x59f35d=0x0,_0x49d66e=0x0;
if(_0x51ad29=!_0x3525d4['detectDuplicates'],_0x56e16e=!_0x3525d4['sortStable']&&_0x277264['slice'](0x0),_0x277264['sort'](_0x2fb6c9),_0x51ad29){
for(;
_0x2542ba=_0x277264[_0x49d66e++];
)_0x2542ba===_0x277264[_0x49d66e]&&(_0x59f35d=_0x3633a5['push'](_0x49d66e));
for(;
_0x59f35d--;
)_0x277264['splice'](_0x3633a5[_0x59f35d],0x1);

}return _0x56e16e=null,_0x277264;

};
_0x409f62=_0x9e6ed3['getText']=function(_0x29c1a2){
var _0xc3fdb5,_0x21c326='',_0x610904=0x0;
if(_0xc3fdb5=_0x29c1a2['nodeType'])if(0x1===_0xc3fdb5||0x9===_0xc3fdb5||0xb===_0xc3fdb5){
if('string'==typeof _0x29c1a2['textContent'])return _0x29c1a2['textContent'];
for(_0x29c1a2=_0x29c1a2['firstChild'];
_0x29c1a2;
_0x29c1a2=_0x29c1a2['nextSibling'])_0x21c326+=_0x409f62(_0x29c1a2);

}else{
if(0x3===_0xc3fdb5||0x4===_0xc3fdb5)return _0x29c1a2['nodeValue'];

}else for(;
_0xc3fdb5=_0x29c1a2[_0x610904++];
)_0x21c326+=_0x409f62(_0xc3fdb5);
return _0x21c326;

};
_0x59522e=_0x9e6ed3['selectors']={
'cacheLength':0x32,'createPseudo':_0x3cf4b5,'match':_0x514b00,'attrHandle':{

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
'ATTR':function(_0x44aeb1){
return _0x44aeb1[0x1]=_0x44aeb1[0x1]['replace'](_0xc096c0,_0x3ecf56),_0x44aeb1[0x3]=(_0x44aeb1[0x3]||_0x44aeb1[0x4]||_0x44aeb1[0x5]||'')['replace'](_0xc096c0,_0x3ecf56),'~='===_0x44aeb1[0x2]&&(_0x44aeb1[0x3]='\x20'+_0x44aeb1[0x3]+'\x20'),_0x44aeb1['slice'](0x0,0x4);

},'CHILD':function(_0x35f5f2){
return _0x35f5f2[0x1]=_0x35f5f2[0x1]['toLowerCase'](),'nth'===_0x35f5f2[0x1]['slice'](0x0,0x3)?(_0x35f5f2[0x3]||_0x9e6ed3['error'](_0x35f5f2[0x0]),_0x35f5f2[0x4]=+(_0x35f5f2[0x4]?_0x35f5f2[0x5]+(_0x35f5f2[0x6]||0x1):0x2*('even'===_0x35f5f2[0x3]||'odd'===_0x35f5f2[0x3])),_0x35f5f2[0x5]=+(_0x35f5f2[0x7]+_0x35f5f2[0x8]||'odd'===_0x35f5f2[0x3])):_0x35f5f2[0x3]&&_0x9e6ed3['error'](_0x35f5f2[0x0]),_0x35f5f2;

},'PSEUDO':function(_0xb5308){
var _0x1f6727,_0x2908f7=!_0xb5308[0x6]&&_0xb5308[0x2];
return _0x514b00['CHILD']['test'](_0xb5308[0x0])?null:(_0xb5308[0x3]?_0xb5308[0x2]=_0xb5308[0x4]||_0xb5308[0x5]||'':_0x2908f7&&_0x919034['test'](_0x2908f7)&&(_0x1f6727=_0x5a297a(_0x2908f7,!0x0))&&(_0x1f6727=_0x2908f7['indexOf'](')',_0x2908f7['length']-_0x1f6727)-_0x2908f7['length'])&&(_0xb5308[0x0]=_0xb5308[0x0]['slice'](0x0,_0x1f6727),_0xb5308[0x2]=_0x2908f7['slice'](0x0,_0x1f6727)),_0xb5308['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x453829){
var _0x3d9310=_0x453829['replace'](_0xc096c0,_0x3ecf56)['toLowerCase']();
return'*'===_0x453829?function(){
return!0x0;

}:function(_0x57df04){
return _0x57df04['nodeName']&&_0x57df04['nodeName']['toLowerCase']()===_0x3d9310;

};

},'CLASS':function(_0x5352b6){
var _0x4a5764=_0x268000[_0x5352b6+'\x20'];
return _0x4a5764||(_0x4a5764=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x5352b6+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x268000(_0x5352b6,function(_0x342c2f){
return _0x4a5764['test']('string'==typeof _0x342c2f['className']&&_0x342c2f['className']||'undefined'!=typeof _0x342c2f['getAttribute']&&_0x342c2f['getAttribute']('class')||'');

});

},'ATTR':function(_0x35fc83,_0xdc9b47,_0x2d118d){
return function(_0x368611){
_0x368611=_0x9e6ed3['attr'](_0x368611,_0x35fc83);
return null==_0x368611?'!='===_0xdc9b47:!_0xdc9b47||(_0x368611+='','='===_0xdc9b47?_0x368611===_0x2d118d:'!='===_0xdc9b47?_0x368611!==_0x2d118d:'^='===_0xdc9b47?_0x2d118d&&0x0===_0x368611['indexOf'](_0x2d118d):'*='===_0xdc9b47?_0x2d118d&&-0x1<_0x368611['indexOf'](_0x2d118d):'$='===_0xdc9b47?_0x2d118d&&_0x368611['slice'](-_0x2d118d['length'])===_0x2d118d:'~='===_0xdc9b47?-0x1<('\x20'+_0x368611['replace'](_0x429429,'\x20')+'\x20')['indexOf'](_0x2d118d):'|='===_0xdc9b47&&(_0x368611===_0x2d118d||_0x368611['slice'](0x0,_0x2d118d['length']+0x1)===_0x2d118d+'-'));

};

},'CHILD':function(_0x498bba,_0x2eadfa,_0x2ca2a8,_0x450653,_0x2aaefc){
var _0x2b0182='nth'!==_0x498bba['slice'](0x0,0x3),_0x131967='last'!==_0x498bba['slice'](-0x4),_0x5a1cf0='of-type'===_0x2eadfa;
return 0x1===_0x450653&&0x0===_0x2aaefc?function(_0x347771){
return!!_0x347771['parentNode'];

}:function(_0x3c0ab5,_0x334789,_0x4807c6){
var _0x244649,_0x5293bc,_0x323d3c,_0x189b26,_0x292a0a,_0x1b4d3c;
_0x334789=_0x2b0182!==_0x131967?'nextSibling':'previousSibling';
var _0x2e1eb7=_0x3c0ab5['parentNode'],_0xfa48a7=_0x5a1cf0&&_0x3c0ab5['nodeName']['toLowerCase']();
_0x4807c6=!_0x4807c6&&!_0x5a1cf0;
var _0x201feb=!0x1;
if(_0x2e1eb7){
if(_0x2b0182){
for(;
_0x334789;
){
for(_0x189b26=_0x3c0ab5;
_0x189b26=_0x189b26[_0x334789];
)if(_0x5a1cf0?_0x189b26['nodeName']['toLowerCase']()===_0xfa48a7:0x1===_0x189b26['nodeType'])return!0x1;
_0x1b4d3c=_0x334789='only'===_0x498bba&&!_0x1b4d3c&&'nextSibling';

}return!0x0;

}if(_0x1b4d3c=[_0x131967?_0x2e1eb7['firstChild']:_0x2e1eb7['lastChild']],_0x131967&&_0x4807c6){
_0x189b26=_0x2e1eb7;
_0x323d3c=_0x189b26[_0x112c86]||(_0x189b26[_0x112c86]={

});
_0x5293bc=_0x323d3c[_0x189b26['uniqueID']]||(_0x323d3c[_0x189b26['uniqueID']]={

});
_0x244649=_0x5293bc[_0x498bba]||[];
_0x201feb=(_0x292a0a=_0x244649[0x0]===_0x5fa848&&_0x244649[0x1])&&_0x244649[0x2];
for(_0x189b26=_0x292a0a&&_0x2e1eb7['childNodes'][_0x292a0a];
_0x189b26=++_0x292a0a&&_0x189b26&&_0x189b26[_0x334789]||(_0x201feb=_0x292a0a=0x0)||_0x1b4d3c['pop']();
)if(0x1===_0x189b26['nodeType']&&++_0x201feb&&_0x189b26===_0x3c0ab5){
_0x5293bc[_0x498bba]=[_0x5fa848,_0x292a0a,_0x201feb];
break;

}
}else if(_0x4807c6&&(_0x189b26=_0x3c0ab5,_0x323d3c=_0x189b26[_0x112c86]||(_0x189b26[_0x112c86]={

}),_0x5293bc=_0x323d3c[_0x189b26['uniqueID']]||(_0x323d3c[_0x189b26['uniqueID']]={

}),_0x244649=_0x5293bc[_0x498bba]||[],_0x292a0a=_0x244649[0x0]===_0x5fa848&&_0x244649[0x1],_0x201feb=_0x292a0a),!0x1===_0x201feb)for(;
(_0x189b26=++_0x292a0a&&_0x189b26&&_0x189b26[_0x334789]||(_0x201feb=_0x292a0a=0x0)||_0x1b4d3c['pop']())&&(!(_0x5a1cf0?_0x189b26['nodeName']['toLowerCase']()===_0xfa48a7:0x1===_0x189b26['nodeType'])||!++_0x201feb||!(_0x4807c6&&(_0x323d3c=_0x189b26[_0x112c86]||(_0x189b26[_0x112c86]={

}),_0x5293bc=_0x323d3c[_0x189b26['uniqueID']]||(_0x323d3c[_0x189b26['uniqueID']]={

}),_0x5293bc[_0x498bba]=[_0x5fa848,_0x201feb]),_0x189b26===_0x3c0ab5));
);
return _0x201feb-=_0x2aaefc,_0x201feb===_0x450653||0x0===_0x201feb%_0x450653&&0x0<=_0x201feb/_0x450653;

}
};

},'PSEUDO':function(_0x16f88f,_0x3a8db8){
var _0x5adfa1,_0x49486e=_0x59522e['pseudos'][_0x16f88f]||_0x59522e['setFilters'][_0x16f88f['toLowerCase']()]||_0x9e6ed3['error']('unsupported\x20pseudo:\x20'+_0x16f88f);
return _0x49486e[_0x112c86]?_0x49486e(_0x3a8db8):0x1<_0x49486e['length']?(_0x5adfa1=[_0x16f88f,_0x16f88f,'',_0x3a8db8],_0x59522e['setFilters']['hasOwnProperty'](_0x16f88f['toLowerCase']())?_0x3cf4b5(function(_0x17b3e4,_0x4d1db7){
for(var _0x123390,_0x459c9a=_0x49486e(_0x17b3e4,_0x3a8db8),_0x735fdc=_0x459c9a['length'];
_0x735fdc--;
)_0x123390=_0x22c5a6(_0x17b3e4,_0x459c9a[_0x735fdc]),_0x17b3e4[_0x123390]=!(_0x4d1db7[_0x123390]=_0x459c9a[_0x735fdc]);

}):function(_0x3ffdcb){
return _0x49486e(_0x3ffdcb,0x0,_0x5adfa1);

}):_0x49486e;

}
},'pseudos':{
'not':_0x3cf4b5(function(_0x45f9e3){
var _0x2da681=[],_0x1cfd07=[],_0x3fc544=_0x47a928(_0x45f9e3['replace'](_0x254d18,'$1'));
return _0x3fc544[_0x112c86]?_0x3cf4b5(function(_0x53f68b,_0x43c328,_0x3e4376,_0x767cd4){
var _0x259e1e;
_0x3e4376=_0x3fc544(_0x53f68b,null,_0x767cd4,[]);
for(_0x767cd4=_0x53f68b['length'];
_0x767cd4--;
)(_0x259e1e=_0x3e4376[_0x767cd4])&&(_0x53f68b[_0x767cd4]=!(_0x43c328[_0x767cd4]=_0x259e1e));

}):function(_0x54bec5,_0x10ffc1,_0x5bb0dd){
return _0x2da681[0x0]=_0x54bec5,_0x3fc544(_0x2da681,null,_0x5bb0dd,_0x1cfd07),_0x2da681[0x0]=null,!_0x1cfd07['pop']();

};

}),'has':_0x3cf4b5(function(_0x46f062){
return function(_0x20cfb8){
return 0x0<_0x9e6ed3(_0x46f062,_0x20cfb8)['length'];

};

}),'contains':_0x3cf4b5(function(_0x2adb11){
return _0x2adb11=_0x2adb11['replace'](_0xc096c0,_0x3ecf56),function(_0x1ece4b){
return-0x1<(_0x1ece4b['textContent']||_0x1ece4b['innerText']||_0x409f62(_0x1ece4b))['indexOf'](_0x2adb11);

};

}),'lang':_0x3cf4b5(function(_0x44839d){
return _0x5b33f6['test'](_0x44839d||'')||_0x9e6ed3['error']('unsupported\x20lang:\x20'+_0x44839d),_0x44839d=_0x44839d['replace'](_0xc096c0,_0x3ecf56)['toLowerCase'](),function(_0x4d471a){
var _0x12ab65;
do if(_0x12ab65=_0x458e7b?_0x4d471a['lang']:_0x4d471a['getAttribute']('xml:lang')||_0x4d471a['getAttribute']('lang'))return _0x12ab65=_0x12ab65['toLowerCase'](),_0x12ab65===_0x44839d||0x0===_0x12ab65['indexOf'](_0x44839d+'-');
while((_0x4d471a=_0x4d471a['parentNode'])&&0x1===_0x4d471a['nodeType']);
return!0x1;

};

}),'target':function(_0x385e86){
var _0x4889b2=_0x4ade6d['location']&&_0x4ade6d['location']['hash'];
return _0x4889b2&&_0x4889b2['slice'](0x1)===_0x385e86['id'];

},'root':function(_0x36d217){
return _0x36d217===_0x27e610;

},'focus':function(_0x57c434){
return _0x57c434===_0x2260eb['activeElement']&&(!_0x2260eb['hasFocus']||_0x2260eb['hasFocus']())&&!(!_0x57c434['type']&&!_0x57c434['href']&&!~_0x57c434['tabIndex']);

},'enabled':_0x21a424(!0x1),'disabled':_0x21a424(!0x0),'checked':function(_0x2a5b8e){
var _0x585716=_0x2a5b8e['nodeName']['toLowerCase']();
return'input'===_0x585716&&!!_0x2a5b8e['checked']||'option'===_0x585716&&!!_0x2a5b8e['selected'];

},'selected':function(_0x1a6294){
return _0x1a6294['parentNode']&&_0x1a6294['parentNode']['selectedIndex'],!0x0===_0x1a6294['selected'];

},'empty':function(_0x53818b){
for(_0x53818b=_0x53818b['firstChild'];
_0x53818b;
_0x53818b=_0x53818b['nextSibling'])if(0x6>_0x53818b['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x386458){
return!_0x59522e['pseudos']['empty'](_0x386458);

},'header':function(_0x105c08){
return _0x175482['test'](_0x105c08['nodeName']);

},'input':function(_0x4ca90f){
return _0x22cbdb['test'](_0x4ca90f['nodeName']);

},'button':function(_0x2a8e32){
var _0x1d42a8=_0x2a8e32['nodeName']['toLowerCase']();
return'input'===_0x1d42a8&&'button'===_0x2a8e32['type']||'button'===_0x1d42a8;

},'text':function(_0xf318cf){
var _0x455834;
return'input'===_0xf318cf['nodeName']['toLowerCase']()&&'text'===_0xf318cf['type']&&(null==(_0x455834=_0xf318cf['getAttribute']('type'))||'text'===_0x455834['toLowerCase']());

},'first':_0x3930b2(function(){
return[0x0];

}),'last':_0x3930b2(function(_0x10f5a7,_0x40dad5){
return[_0x40dad5-0x1];

}),'eq':_0x3930b2(function(_0x3dc22b,_0x469bad,_0x5c5b49){
return[0x0>_0x5c5b49?_0x5c5b49+_0x469bad:_0x5c5b49];

}),'even':_0x3930b2(function(_0x1a6b61,_0x247e6c){
for(var _0x4c9fe2=0x0;
_0x4c9fe2<_0x247e6c;
_0x4c9fe2+=0x2)_0x1a6b61['push'](_0x4c9fe2);
return _0x1a6b61;

}),'odd':_0x3930b2(function(_0x3c4013,_0x5f44f2){
for(var _0x59335b=0x1;
_0x59335b<_0x5f44f2;
_0x59335b+=0x2)_0x3c4013['push'](_0x59335b);
return _0x3c4013;

}),'lt':_0x3930b2(function(_0x4738d7,_0x2c0412,_0x330881){
for(_0x2c0412=0x0>_0x330881?_0x330881+_0x2c0412:_0x330881;
0x0<=--_0x2c0412;
)_0x4738d7['push'](_0x2c0412);
return _0x4738d7;

}),'gt':_0x3930b2(function(_0x31f41c,_0x43f9fa,_0x25b4e4){
for(_0x25b4e4=0x0>_0x25b4e4?_0x25b4e4+_0x43f9fa:_0x25b4e4;
++_0x25b4e4<_0x43f9fa;
)_0x31f41c['push'](_0x25b4e4);
return _0x31f41c;

})
}
};
_0x59522e['pseudos']['nth']=_0x59522e['pseudos']['eq'];
for(_0x22d4dd in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x59522e['pseudos'][_0x22d4dd]=_0x6e772d(_0x22d4dd);
for(_0x22d4dd in{
'submit':!0x0,'reset':!0x0
})_0x59522e['pseudos'][_0x22d4dd]=_0x18adf2(_0x22d4dd);
_0x131ae2['prototype']=_0x59522e['filters']=_0x59522e['pseudos'];
_0x59522e['setFilters']=new _0x131ae2();
_0x5a297a=_0x9e6ed3['tokenize']=function(_0x3b2ca2,_0xa7070b){
var _0x1aec19,_0x1da7fb,_0x69cb36,_0x247218,_0x68dd40,_0x2a8812,_0x4a3e2f;
if(_0x68dd40=_0x38a57c[_0x3b2ca2+'\x20'])return _0xa7070b?0x0:_0x68dd40['slice'](0x0);
_0x68dd40=_0x3b2ca2;
_0x2a8812=[];
for(_0x4a3e2f=_0x59522e['preFilter'];
_0x68dd40;
){
_0x1aec19&&!(_0x1da7fb=_0x1ed426['exec'](_0x68dd40))||(_0x1da7fb&&(_0x68dd40=_0x68dd40['slice'](_0x1da7fb[0x0]['length'])||_0x68dd40),_0x2a8812['push'](_0x69cb36=[]));
_0x1aec19=!0x1;
(_0x1da7fb=_0x9f804d['exec'](_0x68dd40))&&(_0x1aec19=_0x1da7fb['shift'](),_0x69cb36['push']({
'value':_0x1aec19,'type':_0x1da7fb[0x0]['replace'](_0x254d18,'\x20')
}),_0x68dd40=_0x68dd40['slice'](_0x1aec19['length']));
for(_0x247218 in _0x59522e['filter'])!(_0x1da7fb=_0x514b00[_0x247218]['exec'](_0x68dd40))||_0x4a3e2f[_0x247218]&&!(_0x1da7fb=_0x4a3e2f[_0x247218](_0x1da7fb))||(_0x1aec19=_0x1da7fb['shift'](),_0x69cb36['push']({
'value':_0x1aec19,'type':_0x247218,'matches':_0x1da7fb
}),_0x68dd40=_0x68dd40['slice'](_0x1aec19['length']));
if(!_0x1aec19)break;

}return _0xa7070b?_0x68dd40['length']:_0x68dd40?_0x9e6ed3['error'](_0x3b2ca2):_0x38a57c(_0x3b2ca2,_0x2a8812)['slice'](0x0);

};
_0x708740=(_0x47a928=_0x9e6ed3['compile']=function(_0x2cb481,_0x4492d6){
var _0x2e961b,_0x230797=[],_0x3da9b1=[],_0xfc2500=_0x3336c6[_0x2cb481+'\x20'];
if(!_0xfc2500){
_0x4492d6||(_0x4492d6=_0x5a297a(_0x2cb481));
for(_0x2e961b=_0x4492d6['length'];
_0x2e961b--;
)_0xfc2500=_0x4ba762(_0x4492d6[_0x2e961b]),_0xfc2500[_0x112c86]?_0x230797['push'](_0xfc2500):_0x3da9b1['push'](_0xfc2500);
_0x2e961b=_0x3336c6;
var _0x3700e9=0x0<_0x230797['length'],_0x4ed80e=0x0<_0x3da9b1['length'],_0xfc2500=function(_0x3d6f24,_0x282a10,_0x546f91,_0x380960,_0x18d65c){
var _0x53262c,_0x10a0b3,_0x8936cd,_0x3b1e8c=0x0,_0x8f7735='0',_0x101503=_0x3d6f24&&[],_0x2afbba=[],_0x2c5dee=_0x97a056,_0x4e4fe4=_0x3d6f24||_0x4ed80e&&_0x59522e['find']['TAG']('*',_0x18d65c),_0x3c8e26=_0x5fa848+=null==_0x2c5dee?0x1:Math['random']()||0.1,_0x4fa283=_0x4e4fe4['length'];
for(_0x18d65c&&(_0x97a056=_0x282a10===_0x2260eb||_0x282a10||_0x18d65c);
_0x8f7735!==_0x4fa283&&null!=(_0x53262c=_0x4e4fe4[_0x8f7735]);
_0x8f7735++){
if(_0x4ed80e&&_0x53262c){
_0x10a0b3=0x0;
for(_0x282a10||_0x53262c['ownerDocument']===_0x2260eb||(_0x358a25(_0x53262c),_0x546f91=!_0x458e7b);
_0x8936cd=_0x3da9b1[_0x10a0b3++];
)if(_0x8936cd(_0x53262c,_0x282a10||_0x2260eb,_0x546f91)){
_0x380960['push'](_0x53262c);
break;

}_0x18d65c&&(_0x5fa848=_0x3c8e26);

}_0x3700e9&&((_0x53262c=!_0x8936cd&&_0x53262c)&&_0x3b1e8c--,_0x3d6f24&&_0x101503['push'](_0x53262c));

}if(_0x3b1e8c+=_0x8f7735,_0x3700e9&&_0x8f7735!==_0x3b1e8c){
for(_0x10a0b3=0x0;
_0x8936cd=_0x230797[_0x10a0b3++];
)_0x8936cd(_0x101503,_0x2afbba,_0x282a10,_0x546f91);
if(_0x3d6f24){
if(0x0<_0x3b1e8c)for(;
_0x8f7735--;
)_0x101503[_0x8f7735]||_0x2afbba[_0x8f7735]||(_0x2afbba[_0x8f7735]=_0x3cfac2['call'](_0x380960));
_0x2afbba=_0x274da5(_0x2afbba);

}_0x5b516d['apply'](_0x380960,_0x2afbba);
_0x18d65c&&!_0x3d6f24&&0x0<_0x2afbba['length']&&0x1<_0x3b1e8c+_0x230797['length']&&_0x9e6ed3['uniqueSort'](_0x380960);

}return _0x18d65c&&(_0x5fa848=_0x3c8e26,_0x97a056=_0x2c5dee),_0x101503;

},_0xfc2500=_0x3700e9?_0x3cf4b5(_0xfc2500):_0xfc2500,_0xfc2500=_0x2e961b(_0x2cb481,_0xfc2500);
_0xfc2500['selector']=_0x2cb481;

}return _0xfc2500;

},_0x149b55=_0x9e6ed3['select']=function(_0x44f3af,_0x4f23eb,_0x5378d2,_0xb40a61){
var _0x4447ea,_0xe48924,_0x597195,_0x325094,_0x266a2a,_0x156b53='function'==typeof _0x44f3af&&_0x44f3af,_0x385ee1=!_0xb40a61&&_0x5a297a(_0x44f3af=_0x156b53['selector']||_0x44f3af);
if(_0x5378d2=_0x5378d2||[],0x1===_0x385ee1['length']){
if(_0xe48924=_0x385ee1[0x0]=_0x385ee1[0x0]['slice'](0x0),0x2<_0xe48924['length']&&'ID'===(_0x597195=_0xe48924[0x0])['type']&&0x9===_0x4f23eb['nodeType']&&_0x458e7b&&_0x59522e['relative'][_0xe48924[0x1]['type']]){
if(_0x4f23eb=(_0x59522e['find']['ID'](_0x597195['matches'][0x0]['replace'](_0xc096c0,_0x3ecf56),_0x4f23eb)||[])[0x0],!_0x4f23eb)return _0x5378d2;
_0x156b53&&(_0x4f23eb=_0x4f23eb['parentNode']);
_0x44f3af=_0x44f3af['slice'](_0xe48924['shift']()['value']['length']);

}for(_0x4447ea=_0x514b00['needsContext']['test'](_0x44f3af)?0x0:_0xe48924['length'];
_0x4447ea--&&!(_0x597195=_0xe48924[_0x4447ea],_0x59522e['relative'][_0x325094=_0x597195['type']]);
)if((_0x266a2a=_0x59522e['find'][_0x325094])&&(_0xb40a61=_0x266a2a(_0x597195['matches'][0x0]['replace'](_0xc096c0,_0x3ecf56),_0x4b832d['test'](_0xe48924[0x0]['type'])&&_0x55fab7(_0x4f23eb['parentNode'])||_0x4f23eb))){
if(_0xe48924['splice'](_0x4447ea,0x1),_0x44f3af=_0xb40a61['length']&&_0x4fbc24(_0xe48924),!_0x44f3af)return _0x5b516d['apply'](_0x5378d2,_0xb40a61),_0x5378d2;
break;

}
}return(_0x156b53||_0x47a928(_0x44f3af,_0x385ee1))(_0xb40a61,_0x4f23eb,!_0x458e7b,_0x5378d2,!_0x4f23eb||_0x4b832d['test'](_0x44f3af)&&_0x55fab7(_0x4f23eb['parentNode'])||_0x4f23eb),_0x5378d2;

},_0x3525d4['sortStable']=_0x112c86['split']('')['sort'](_0x2fb6c9)['join']('')===_0x112c86,_0x3525d4['detectDuplicates']=!!_0x51ad29,_0x358a25(),_0x3525d4['sortDetached']=_0x4ad19d(function(_0x54632c){
return 0x1&_0x54632c['compareDocumentPosition'](_0x2260eb['createElement']('fieldset'));

}),_0x4ad19d(function(_0x423600){
return _0x423600['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x423600['firstChild']['getAttribute']('href');

})||_0x35e57b('type|href|height|width',function(_0x4876be,_0x21a351,_0x1e2ed4){
if(!_0x1e2ed4)return _0x4876be['getAttribute'](_0x21a351,'type'===_0x21a351['toLowerCase']()?0x1:0x2);

}),_0x3525d4['attributes']&&_0x4ad19d(function(_0x1f472f){
return _0x1f472f['innerHTML']='<input/>',_0x1f472f['firstChild']['setAttribute']('value',''),''===_0x1f472f['firstChild']['getAttribute']('value');

})||_0x35e57b('value',function(_0x424263,_0x580ae5,_0x3a4043){
if(!_0x3a4043&&'input'===_0x424263['nodeName']['toLowerCase']())return _0x424263['defaultValue'];

}),_0x4ad19d(function(_0x108059){
return null==_0x108059['getAttribute']('disabled');

})||_0x35e57b('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x561a25,_0x2cd116,_0x55ad69){
var _0x30ea86;
if(!_0x55ad69)return!0x0===_0x561a25[_0x2cd116]?_0x2cd116['toLowerCase']():(_0x30ea86=_0x561a25['getAttributeNode'](_0x2cd116))&&_0x30ea86['specified']?_0x30ea86['value']:null;

}),_0x9e6ed3);
_0x51635f['find']=_0x708740;
_0x51635f['expr']=_0x708740['selectors'];
_0x51635f['expr'][':']=_0x51635f['expr']['pseudos'];
_0x51635f['uniqueSort']=_0x51635f['unique']=_0x708740['uniqueSort'];
_0x51635f['text']=_0x708740['getText'];
_0x51635f['isXMLDoc']=_0x708740['isXML'];
_0x51635f['contains']=_0x708740['contains'];
_0x51635f['escapeSelector']=_0x708740['escape'];
var _0x25310d=function(_0x18c372,_0x471411,_0x5a1c6f){
for(var _0x5d9710=[],_0x191b2c=void 0x0!==_0x5a1c6f;
(_0x18c372=_0x18c372[_0x471411])&&0x9!==_0x18c372['nodeType'];
)if(0x1===_0x18c372['nodeType']){
if(_0x191b2c&&_0x51635f(_0x18c372)['is'](_0x5a1c6f))break;
_0x5d9710['push'](_0x18c372);

}return _0x5d9710;

},_0x4c17a7=function(_0x511bd4,_0x3c1812){
for(var _0x483c8a=[];
_0x511bd4;
_0x511bd4=_0x511bd4['nextSibling'])0x1===_0x511bd4['nodeType']&&_0x511bd4!==_0x3c1812&&_0x483c8a['push'](_0x511bd4);
return _0x483c8a;

},_0x2d9b29=_0x51635f['expr']['match']['needsContext'],_0x583795=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x1cefdf=/^.[^:#\[\.,]*$/;
_0x51635f['filter']=function(_0x13cf84,_0x18c625,_0x3e47b1){
var _0x4e3cce=_0x18c625[0x0];
return _0x3e47b1&&(_0x13cf84=':not('+_0x13cf84+')'),0x1===_0x18c625['length']&&0x1===_0x4e3cce['nodeType']?_0x51635f['find']['matchesSelector'](_0x4e3cce,_0x13cf84)?[_0x4e3cce]:[]:_0x51635f['find']['matches'](_0x13cf84,_0x51635f['grep'](_0x18c625,function(_0x13a78e){
return 0x1===_0x13a78e['nodeType'];

}));

};
_0x51635f['fn']['extend']({
'find':function(_0x1e6b68){
var _0x247dc2,_0x3ee55f,_0x1cda84=this['length'],_0x1b2dc1=this;
if('string'!=typeof _0x1e6b68)return this['pushStack'](_0x51635f(_0x1e6b68)['filter'](function(){
for(_0x247dc2=0x0;
_0x247dc2<_0x1cda84;
_0x247dc2++)if(_0x51635f['contains'](_0x1b2dc1[_0x247dc2],this))return!0x0;

}));
_0x3ee55f=this['pushStack']([]);
for(_0x247dc2=0x0;
_0x247dc2<_0x1cda84;
_0x247dc2++)_0x51635f['find'](_0x1e6b68,_0x1b2dc1[_0x247dc2],_0x3ee55f);
return 0x1<_0x1cda84?_0x51635f['uniqueSort'](_0x3ee55f):_0x3ee55f;

},'filter':function(_0x2bf949){
return this['pushStack'](_0x2e1374(this,_0x2bf949||[],!0x1));

},'not':function(_0x51c713){
return this['pushStack'](_0x2e1374(this,_0x51c713||[],!0x0));

},'is':function(_0x261352){
return!!_0x2e1374(this,'string'==typeof _0x261352&&_0x2d9b29['test'](_0x261352)?_0x51635f(_0x261352):_0x261352||[],!0x1)['length'];

}
});
var _0x2ea1e1,_0x4a3688=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x51635f['fn']['init']=function(_0xef03d7,_0x83453b,_0x3d1503){
var _0x41e936,_0x960f05;
if(!_0xef03d7)return this;
if(_0x3d1503=_0x3d1503||_0x2ea1e1,'string'==typeof _0xef03d7){
if(_0x41e936='<'===_0xef03d7[0x0]&&'>'===_0xef03d7[_0xef03d7['length']-0x1]&&0x3<=_0xef03d7['length']?[null,_0xef03d7,null]:_0x4a3688['exec'](_0xef03d7),!_0x41e936||!_0x41e936[0x1]&&_0x83453b)return!_0x83453b||_0x83453b['jquery']?(_0x83453b||_0x3d1503)['find'](_0xef03d7):this['constructor'](_0x83453b)['find'](_0xef03d7);
if(_0x41e936[0x1]){
if(_0x83453b=_0x83453b instanceof _0x51635f?_0x83453b[0x0]:_0x83453b,_0x51635f['merge'](this,_0x51635f['parseHTML'](_0x41e936[0x1],_0x83453b&&_0x83453b['nodeType']?_0x83453b['ownerDocument']||_0x83453b:_0x1efc0a,!0x0)),_0x583795['test'](_0x41e936[0x1])&&_0x51635f['isPlainObject'](_0x83453b))for(_0x41e936 in _0x83453b)_0x51635f['isFunction'](this[_0x41e936])?this[_0x41e936](_0x83453b[_0x41e936]):this['attr'](_0x41e936,_0x83453b[_0x41e936]);
return this;

}return _0x960f05=_0x1efc0a['getElementById'](_0x41e936[0x2]),_0x960f05&&(this[0x0]=_0x960f05,this['length']=0x1),this;

}return _0xef03d7['nodeType']?(this[0x0]=_0xef03d7,this['length']=0x1,this):_0x51635f['isFunction'](_0xef03d7)?void 0x0!==_0x3d1503['ready']?_0x3d1503['ready'](_0xef03d7):_0xef03d7(_0x51635f):_0x51635f['makeArray'](_0xef03d7,this);

})['prototype']=_0x51635f['fn'];
_0x2ea1e1=_0x51635f(_0x1efc0a);
var _0xecd50a=/^(?:parents|prev(?:Until|All))/,_0xc00a3f={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x51635f['fn']['extend']({
'has':function(_0x11cdcd){
var _0x1ea9b2=_0x51635f(_0x11cdcd,this),_0xd2666=_0x1ea9b2['length'];
return this['filter'](function(){
for(var _0x4e2da5=0x0;
_0x4e2da5<_0xd2666;
_0x4e2da5++)if(_0x51635f['contains'](this,_0x1ea9b2[_0x4e2da5]))return!0x0;

});

},'closest':function(_0x5764fa,_0x43b819){
var _0x1b1caa,_0x2102b3=0x0,_0x2f3c97=this['length'],_0x319bad=[],_0x435f75='string'!=typeof _0x5764fa&&_0x51635f(_0x5764fa);
if(!_0x2d9b29['test'](_0x5764fa))for(;
_0x2102b3<_0x2f3c97;
_0x2102b3++)for(_0x1b1caa=this[_0x2102b3];
_0x1b1caa&&_0x1b1caa!==_0x43b819;
_0x1b1caa=_0x1b1caa['parentNode'])if(0xb>_0x1b1caa['nodeType']&&(_0x435f75?-0x1<_0x435f75['index'](_0x1b1caa):0x1===_0x1b1caa['nodeType']&&_0x51635f['find']['matchesSelector'](_0x1b1caa,_0x5764fa))){
_0x319bad['push'](_0x1b1caa);
break;

}return this['pushStack'](0x1<_0x319bad['length']?_0x51635f['uniqueSort'](_0x319bad):_0x319bad);

},'index':function(_0x9b700){
return _0x9b700?'string'==typeof _0x9b700?_0x440008['call'](_0x51635f(_0x9b700),this[0x0]):_0x440008['call'](this,_0x9b700['jquery']?_0x9b700[0x0]:_0x9b700):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x4d09e1,_0x23c849){
return this['pushStack'](_0x51635f['uniqueSort'](_0x51635f['merge'](this['get'](),_0x51635f(_0x4d09e1,_0x23c849))));

},'addBack':function(_0x44d6de){
return this['add'](null==_0x44d6de?this['prevObject']:this['prevObject']['filter'](_0x44d6de));

}
});
_0x51635f['each']({
'parent':function(_0x21690c){
return(_0x21690c=_0x21690c['parentNode'])&&0xb!==_0x21690c['nodeType']?_0x21690c:null;

},'parents':function(_0xbe3b68){
return _0x25310d(_0xbe3b68,'parentNode');

},'parentsUntil':function(_0x5d17fc,_0x8a3982,_0x3db98d){
return _0x25310d(_0x5d17fc,'parentNode',_0x3db98d);

},'next':function(_0x14ddf3){
return _0x13cca4(_0x14ddf3,'nextSibling');

},'prev':function(_0x2d35de){
return _0x13cca4(_0x2d35de,'previousSibling');

},'nextAll':function(_0x159b8b){
return _0x25310d(_0x159b8b,'nextSibling');

},'prevAll':function(_0x19fea1){
return _0x25310d(_0x19fea1,'previousSibling');

},'nextUntil':function(_0x374149,_0x2641ac,_0x1ec3cc){
return _0x25310d(_0x374149,'nextSibling',_0x1ec3cc);

},'prevUntil':function(_0x1e784c,_0x226f5d,_0x85a897){
return _0x25310d(_0x1e784c,'previousSibling',_0x85a897);

},'siblings':function(_0x4d4521){
return _0x4c17a7((_0x4d4521['parentNode']||{

})['firstChild'],_0x4d4521);

},'children':function(_0x456f69){
return _0x4c17a7(_0x456f69['firstChild']);

},'contents':function(_0x5898cf){
return _0x11d8e8(_0x5898cf,'iframe')?_0x5898cf['contentDocument']:(_0x11d8e8(_0x5898cf,'template')&&(_0x5898cf=_0x5898cf['content']||_0x5898cf),_0x51635f['merge']([],_0x5898cf['childNodes']));

}
},function(_0x21d45f,_0x23819d){
_0x51635f['fn'][_0x21d45f]=function(_0x574d67,_0x535a65){
var _0x9e541=_0x51635f['map'](this,_0x23819d,_0x574d67);
return'Until'!==_0x21d45f['slice'](-0x5)&&(_0x535a65=_0x574d67),_0x535a65&&'string'==typeof _0x535a65&&(_0x9e541=_0x51635f['filter'](_0x535a65,_0x9e541)),0x1<this['length']&&(_0xc00a3f[_0x21d45f]||_0x51635f['uniqueSort'](_0x9e541),_0xecd50a['test'](_0x21d45f)&&_0x9e541['reverse']()),this['pushStack'](_0x9e541);

};

});
var _0x38e92d=/[^\x20\t\r\n\f]+/g;
_0x51635f['Callbacks']=function(_0x3b34a2){
var _0x572ed2;
if('string'==typeof _0x3b34a2){
var _0x22c515={

};
_0x572ed2=(_0x51635f['each'](_0x3b34a2['match'](_0x38e92d)||[],function(_0x408bc7,_0x3289fe){
_0x22c515[_0x3289fe]=!0x0;

}),_0x22c515);

}else _0x572ed2=_0x51635f['extend']({

},_0x3b34a2);
_0x3b34a2=_0x572ed2;
var _0x42e8eb,_0x3bc66b,_0x54e6fb,_0xaf27bb,_0x4eece7=[],_0x1a3db1=[],_0x542b37=-0x1,_0x746a7a=function(){
_0xaf27bb=_0xaf27bb||_0x3b34a2['once'];
for(_0x54e6fb=_0x42e8eb=!0x0;
_0x1a3db1['length'];
_0x542b37=-0x1)for(_0x3bc66b=_0x1a3db1['shift']();
++_0x542b37<_0x4eece7['length'];
)!0x1===_0x4eece7[_0x542b37]['apply'](_0x3bc66b[0x0],_0x3bc66b[0x1])&&_0x3b34a2['stopOnFalse']&&(_0x542b37=_0x4eece7['length'],_0x3bc66b=!0x1);
_0x3b34a2['memory']||(_0x3bc66b=!0x1);
_0x42e8eb=!0x1;
_0xaf27bb&&(_0x4eece7=_0x3bc66b?[]:'');

},_0x3615cc={
'add':function(){
return _0x4eece7&&(_0x3bc66b&&!_0x42e8eb&&(_0x542b37=_0x4eece7['length']-0x1,_0x1a3db1['push'](_0x3bc66b)),function _0x1754d0(_0x5a53ca){
_0x51635f['each'](_0x5a53ca,function(_0x484cb6,_0x11ae9e){
_0x51635f['isFunction'](_0x11ae9e)?_0x3b34a2['unique']&&_0x3615cc['has'](_0x11ae9e)||_0x4eece7['push'](_0x11ae9e):_0x11ae9e&&_0x11ae9e['length']&&'string'!==_0x51635f['type'](_0x11ae9e)&&_0x1754d0(_0x11ae9e);

});

}(arguments),_0x3bc66b&&!_0x42e8eb&&_0x746a7a()),this;

},'remove':function(){
return _0x51635f['each'](arguments,function(_0x5a983e,_0x132183){
for(var _0xf0f806;
-0x1<(_0xf0f806=_0x51635f['inArray'](_0x132183,_0x4eece7,_0xf0f806));
)_0x4eece7['splice'](_0xf0f806,0x1),_0xf0f806<=_0x542b37&&_0x542b37--;

}),this;

},'has':function(_0x2c93e8){
return _0x2c93e8?-0x1<_0x51635f['inArray'](_0x2c93e8,_0x4eece7):0x0<_0x4eece7['length'];

},'empty':function(){
return _0x4eece7&&(_0x4eece7=[]),this;

},'disable':function(){
return _0xaf27bb=_0x1a3db1=[],_0x4eece7=_0x3bc66b='',this;

},'disabled':function(){
return!_0x4eece7;

},'lock':function(){
return _0xaf27bb=_0x1a3db1=[],_0x3bc66b||_0x42e8eb||(_0x4eece7=_0x3bc66b=''),this;

},'locked':function(){
return!!_0xaf27bb;

},'fireWith':function(_0x19ce73,_0xcf0e41){
return _0xaf27bb||(_0xcf0e41=_0xcf0e41||[],_0xcf0e41=[_0x19ce73,_0xcf0e41['slice']?_0xcf0e41['slice']():_0xcf0e41],_0x1a3db1['push'](_0xcf0e41),_0x42e8eb||_0x746a7a()),this;

},'fire':function(){
return _0x3615cc['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x54e6fb;

}
};
return _0x3615cc;

};
_0x51635f['extend']({
'Deferred':function(_0x31c24d){
var _0x6f961c=[['notify','progress',_0x51635f['Callbacks']('memory'),_0x51635f['Callbacks']('memory'),0x2],['resolve','done',_0x51635f['Callbacks']('once\x20memory'),_0x51635f['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x51635f['Callbacks']('once\x20memory'),_0x51635f['Callbacks']('once\x20memory'),0x1,'rejected']],_0x46bf8d='pending',_0x197584={
'state':function(){
return _0x46bf8d;

},'always':function(){
return _0x3643f0['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x283f4b){
return _0x197584['then'](null,_0x283f4b);

},'pipe':function(){
var _0x19cd9b=arguments;
return _0x51635f['Deferred'](function(_0x1d07b8){
_0x51635f['each'](_0x6f961c,function(_0x484dd3,_0x27f666){
var _0x209760=_0x51635f['isFunction'](_0x19cd9b[_0x27f666[0x4]])&&_0x19cd9b[_0x27f666[0x4]];
_0x3643f0[_0x27f666[0x1]](function(){
var _0x676740=_0x209760&&_0x209760['apply'](this,arguments);
_0x676740&&_0x51635f['isFunction'](_0x676740['promise'])?_0x676740['promise']()['progress'](_0x1d07b8['notify'])['done'](_0x1d07b8['resolve'])['fail'](_0x1d07b8['reject']):_0x1d07b8[_0x27f666[0x0]+'With'](this,_0x209760?[_0x676740]:arguments);

});

});
_0x19cd9b=null;

})['promise']();

},'then':function(_0x1cdbe1,_0x125a38,_0x3177f1){
function _0x4aa1f3(_0x4cf47f,_0xf8f979,_0x32fc95,_0x6a6b79){
return function(){
var _0x3b2252=this,_0x291545=arguments,_0x214413=function(){
var _0x561bed,_0x48a45e;
if(!(_0x4cf47f<_0x2aef4c)){
if(_0x561bed=_0x32fc95['apply'](_0x3b2252,_0x291545),_0x561bed===_0xf8f979['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x48a45e=_0x561bed&&('object'==typeof _0x561bed||'function'==typeof _0x561bed)&&_0x561bed['then'];
_0x51635f['isFunction'](_0x48a45e)?_0x6a6b79?_0x48a45e['call'](_0x561bed,_0x4aa1f3(_0x2aef4c,_0xf8f979,_0xb8b35b,_0x6a6b79),_0x4aa1f3(_0x2aef4c,_0xf8f979,_0x171916,_0x6a6b79)):(_0x2aef4c++,_0x48a45e['call'](_0x561bed,_0x4aa1f3(_0x2aef4c,_0xf8f979,_0xb8b35b,_0x6a6b79),_0x4aa1f3(_0x2aef4c,_0xf8f979,_0x171916,_0x6a6b79),_0x4aa1f3(_0x2aef4c,_0xf8f979,_0xb8b35b,_0xf8f979['notifyWith']))):(_0x32fc95!==_0xb8b35b&&(_0x3b2252=void 0x0,_0x291545=[_0x561bed]),(_0x6a6b79||_0xf8f979['resolveWith'])(_0x3b2252,_0x291545));

}
},_0x2a28b1=_0x6a6b79?_0x214413:function(){
try{
_0x214413();

}catch(_0x3fcb08){
_0x51635f['Deferred']['exceptionHook']&&_0x51635f['Deferred']['exceptionHook'](_0x3fcb08,_0x2a28b1['stackTrace']),_0x4cf47f+0x1>=_0x2aef4c&&(_0x32fc95!==_0x171916&&(_0x3b2252=void 0x0,_0x291545=[_0x3fcb08]),_0xf8f979['rejectWith'](_0x3b2252,_0x291545));

}
};
_0x4cf47f?_0x2a28b1():(_0x51635f['Deferred']['getStackHook']&&(_0x2a28b1['stackTrace']=_0x51635f['Deferred']['getStackHook']()),_0x4adbcc['setTimeout'](_0x2a28b1));

};

}var _0x2aef4c=0x0;
return _0x51635f['Deferred'](function(_0x188efd){
_0x6f961c[0x0][0x3]['add'](_0x4aa1f3(0x0,_0x188efd,_0x51635f['isFunction'](_0x3177f1)?_0x3177f1:_0xb8b35b,_0x188efd['notifyWith']));
_0x6f961c[0x1][0x3]['add'](_0x4aa1f3(0x0,_0x188efd,_0x51635f['isFunction'](_0x1cdbe1)?_0x1cdbe1:_0xb8b35b));
_0x6f961c[0x2][0x3]['add'](_0x4aa1f3(0x0,_0x188efd,_0x51635f['isFunction'](_0x125a38)?_0x125a38:_0x171916));

})['promise']();

},'promise':function(_0x45524e){
return null!=_0x45524e?_0x51635f['extend'](_0x45524e,_0x197584):_0x197584;

}
},_0x3643f0={

};
return _0x51635f['each'](_0x6f961c,function(_0x4f5b32,_0x11f7ff){
var _0x23f111=_0x11f7ff[0x2],_0x59c16c=_0x11f7ff[0x5];
_0x197584[_0x11f7ff[0x1]]=_0x23f111['add'];
_0x59c16c&&_0x23f111['add'](function(){
_0x46bf8d=_0x59c16c;

},_0x6f961c[0x3-_0x4f5b32][0x2]['disable'],_0x6f961c[0x0][0x2]['lock']);
_0x23f111['add'](_0x11f7ff[0x3]['fire']);
_0x3643f0[_0x11f7ff[0x0]]=function(){
return _0x3643f0[_0x11f7ff[0x0]+'With'](this===_0x3643f0?void 0x0:this,arguments),this;

};
_0x3643f0[_0x11f7ff[0x0]+'With']=_0x23f111['fireWith'];

}),_0x197584['promise'](_0x3643f0),_0x31c24d&&_0x31c24d['call'](_0x3643f0,_0x3643f0),_0x3643f0;

},'when':function(_0x3e65e9){
var _0x32bd7e=arguments['length'],_0x332bc9=_0x32bd7e,_0x53a906=Array(_0x332bc9),_0x39c35d=_0x235db8['call'](arguments),_0x101f03=_0x51635f['Deferred'](),_0x4fa14e=function(_0x4b9333){
return function(_0x3cd6e0){
_0x53a906[_0x4b9333]=this;
_0x39c35d[_0x4b9333]=0x1<arguments['length']?_0x235db8['call'](arguments):_0x3cd6e0;
--_0x32bd7e||_0x101f03['resolveWith'](_0x53a906,_0x39c35d);

};

};
if(0x1>=_0x32bd7e&&(_0x76a94e(_0x3e65e9,_0x101f03['done'](_0x4fa14e(_0x332bc9))['resolve'],_0x101f03['reject'],!_0x32bd7e),'pending'===_0x101f03['state']()||_0x51635f['isFunction'](_0x39c35d[_0x332bc9]&&_0x39c35d[_0x332bc9]['then'])))return _0x101f03['then']();
for(;
_0x332bc9--;
)_0x76a94e(_0x39c35d[_0x332bc9],_0x4fa14e(_0x332bc9),_0x101f03['reject']);
return _0x101f03['promise']();

}
});
var _0x3a61c6=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x51635f['Deferred']['exceptionHook']=function(_0x26974f,_0x27721e){
_0x4adbcc['console']&&_0x4adbcc['console']['warn']&&_0x26974f&&_0x3a61c6['test'](_0x26974f['name'])&&_0x4adbcc['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x26974f['message'],_0x26974f['stack'],_0x27721e);

};
_0x51635f['readyException']=function(_0x46e4b6){
_0x4adbcc['setTimeout'](function(){
throw _0x46e4b6;

});

};
var _0x448b4a=_0x51635f['Deferred']();
_0x51635f['fn']['ready']=function(_0x3582c9){
return _0x448b4a['then'](_0x3582c9)['catch'](function(_0x4b225d){
_0x51635f['readyException'](_0x4b225d);

}),this;

};
_0x51635f['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x427d45){
(!0x0===_0x427d45?--_0x51635f['readyWait']:_0x51635f['isReady'])||(_0x51635f['isReady']=!0x0,!0x0!==_0x427d45&&0x0<--_0x51635f['readyWait']||_0x448b4a['resolveWith'](_0x1efc0a,[_0x51635f]));

}
});
_0x51635f['ready']['then']=_0x448b4a['then'];
'complete'===_0x1efc0a['readyState']||'loading'!==_0x1efc0a['readyState']&&!_0x1efc0a['documentElement']['doScroll']?_0x4adbcc['setTimeout'](_0x51635f['ready']):(_0x1efc0a['addEventListener']('DOMContentLoaded',_0x567f32),_0x4adbcc['addEventListener']('load',_0x567f32));
var _0x4b5071=function(_0x485285,_0x14f087,_0x610445,_0x2447d6,_0x503a3d,_0x563adf,_0xb2ae01){
var _0x331da9=0x0,_0x9ed375=_0x485285['length'],_0x173413=null==_0x610445;
if('object'===_0x51635f['type'](_0x610445))for(_0x331da9 in(_0x503a3d=!0x0,_0x610445))_0x4b5071(_0x485285,_0x14f087,_0x331da9,_0x610445[_0x331da9],!0x0,_0x563adf,_0xb2ae01);
else if(void 0x0!==_0x2447d6&&(_0x503a3d=!0x0,_0x51635f['isFunction'](_0x2447d6)||(_0xb2ae01=!0x0),_0x173413&&(_0xb2ae01?(_0x14f087['call'](_0x485285,_0x2447d6),_0x14f087=null):(_0x173413=_0x14f087,_0x14f087=function(_0xd141ec,_0x52235a,_0x177cb2){
return _0x173413['call'](_0x51635f(_0xd141ec),_0x177cb2);

})),_0x14f087))for(;
_0x331da9<_0x9ed375;
_0x331da9++)_0x14f087(_0x485285[_0x331da9],_0x610445,_0xb2ae01?_0x2447d6:_0x2447d6['call'](_0x485285[_0x331da9],_0x331da9,_0x14f087(_0x485285[_0x331da9],_0x610445)));
return _0x503a3d?_0x485285:_0x173413?_0x14f087['call'](_0x485285):_0x9ed375?_0x14f087(_0x485285[0x0],_0x610445):_0x563adf;

},_0x213a5a=function(_0x337a71){
return 0x1===_0x337a71['nodeType']||0x9===_0x337a71['nodeType']||!+_0x337a71['nodeType'];

};
_0x53c72d['uid']=0x1;
_0x53c72d['prototype']={
'cache':function(_0x1bd06d){
var _0x2fbdbd=_0x1bd06d[this['expando']];
return _0x2fbdbd||(_0x2fbdbd={

},_0x213a5a(_0x1bd06d)&&(_0x1bd06d['nodeType']?_0x1bd06d[this['expando']]=_0x2fbdbd:Object['defineProperty'](_0x1bd06d,this['expando'],{
'value':_0x2fbdbd,'configurable':!0x0
}))),_0x2fbdbd;

},'set':function(_0x449e65,_0x557e7b,_0x46489c){
var _0x33ebcb;
_0x449e65=this['cache'](_0x449e65);
if('string'==typeof _0x557e7b)_0x449e65[_0x51635f['camelCase'](_0x557e7b)]=_0x46489c;
else for(_0x33ebcb in _0x557e7b)_0x449e65[_0x51635f['camelCase'](_0x33ebcb)]=_0x557e7b[_0x33ebcb];
return _0x449e65;

},'get':function(_0xd9556a,_0x34fed1){
return void 0x0===_0x34fed1?this['cache'](_0xd9556a):_0xd9556a[this['expando']]&&_0xd9556a[this['expando']][_0x51635f['camelCase'](_0x34fed1)];

},'access':function(_0x9e8947,_0xe01334,_0x5a1bea){
return void 0x0===_0xe01334||_0xe01334&&'string'==typeof _0xe01334&&void 0x0===_0x5a1bea?this['get'](_0x9e8947,_0xe01334):(this['set'](_0x9e8947,_0xe01334,_0x5a1bea),void 0x0!==_0x5a1bea?_0x5a1bea:_0xe01334);

},'remove':function(_0x4ffd08,_0x401e5d){
var _0x3ff3d9,_0x1e3cc4=_0x4ffd08[this['expando']];
if(void 0x0!==_0x1e3cc4){
if(void 0x0!==_0x401e5d){
Array['isArray'](_0x401e5d)?_0x401e5d=_0x401e5d['map'](_0x51635f['camelCase']):(_0x401e5d=_0x51635f['camelCase'](_0x401e5d),_0x401e5d=_0x401e5d in _0x1e3cc4?[_0x401e5d]:_0x401e5d['match'](_0x38e92d)||[]);
for(_0x3ff3d9=_0x401e5d['length'];
_0x3ff3d9--;
)delete _0x1e3cc4[_0x401e5d[_0x3ff3d9]];

}(void 0x0===_0x401e5d||_0x51635f['isEmptyObject'](_0x1e3cc4))&&(_0x4ffd08['nodeType']?_0x4ffd08[this['expando']]=void 0x0:delete _0x4ffd08[this['expando']]);

}
},'hasData':function(_0x3d570b){
_0x3d570b=_0x3d570b[this['expando']];
return void 0x0!==_0x3d570b&&!_0x51635f['isEmptyObject'](_0x3d570b);

}
};
var _0x1cc8d0=new _0x53c72d(),_0x3b3c8c=new _0x53c72d(),_0x3c4233=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x22fae0=/[A-Z]/g;
_0x51635f['extend']({
'hasData':function(_0x7efbf1){
return _0x3b3c8c['hasData'](_0x7efbf1)||_0x1cc8d0['hasData'](_0x7efbf1);

},'data':function(_0x4d3921,_0x55a3f5,_0x584b3f){
return _0x3b3c8c['access'](_0x4d3921,_0x55a3f5,_0x584b3f);

},'removeData':function(_0x3864c4,_0x587b6c){
_0x3b3c8c['remove'](_0x3864c4,_0x587b6c);

},'_data':function(_0x3b71c6,_0x26bcc1,_0x3998e3){
return _0x1cc8d0['access'](_0x3b71c6,_0x26bcc1,_0x3998e3);

},'_removeData':function(_0x10295a,_0x35dd38){
_0x1cc8d0['remove'](_0x10295a,_0x35dd38);

}
});
_0x51635f['fn']['extend']({
'data':function(_0x12b427,_0x3dde7f){
var _0x208e70,_0x191d16,_0x3aa56d,_0x46eeb0=this[0x0],_0x26c609=_0x46eeb0&&_0x46eeb0['attributes'];
if(void 0x0===_0x12b427){
if(this['length']&&(_0x3aa56d=_0x3b3c8c['get'](_0x46eeb0),0x1===_0x46eeb0['nodeType']&&!_0x1cc8d0['get'](_0x46eeb0,'hasDataAttrs'))){
for(_0x208e70=_0x26c609['length'];
_0x208e70--;
)_0x26c609[_0x208e70]&&(_0x191d16=_0x26c609[_0x208e70]['name'],0x0===_0x191d16['indexOf']('data-')&&(_0x191d16=_0x51635f['camelCase'](_0x191d16['slice'](0x5)),_0x151202(_0x46eeb0,_0x191d16,_0x3aa56d[_0x191d16])));
_0x1cc8d0['set'](_0x46eeb0,'hasDataAttrs',!0x0);

}return _0x3aa56d;

}return'object'==typeof _0x12b427?this['each'](function(){
_0x3b3c8c['set'](this,_0x12b427);

}):_0x4b5071(this,function(_0x46cf42){
var _0x3c0fbd;
if(_0x46eeb0&&void 0x0===_0x46cf42){
if((_0x3c0fbd=_0x3b3c8c['get'](_0x46eeb0,_0x12b427),void 0x0!==_0x3c0fbd)||(_0x3c0fbd=_0x151202(_0x46eeb0,_0x12b427),void 0x0!==_0x3c0fbd))return _0x3c0fbd;

}else this['each'](function(){
_0x3b3c8c['set'](this,_0x12b427,_0x46cf42);

});

},null,_0x3dde7f,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x218559){
return this['each'](function(){
_0x3b3c8c['remove'](this,_0x218559);

});

}
});
_0x51635f['extend']({
'queue':function(_0xebcc61,_0x3cbf40,_0x5d137b){
var _0x1f89dd;
if(_0xebcc61)return _0x3cbf40=(_0x3cbf40||'fx')+'queue',_0x1f89dd=_0x1cc8d0['get'](_0xebcc61,_0x3cbf40),_0x5d137b&&(!_0x1f89dd||Array['isArray'](_0x5d137b)?_0x1f89dd=_0x1cc8d0['access'](_0xebcc61,_0x3cbf40,_0x51635f['makeArray'](_0x5d137b)):_0x1f89dd['push'](_0x5d137b)),_0x1f89dd||[];

},'dequeue':function(_0x4c6f29,_0x3aad7a){
_0x3aad7a=_0x3aad7a||'fx';
var _0x596b46=_0x51635f['queue'](_0x4c6f29,_0x3aad7a),_0x2389a7=_0x596b46['length'],_0x577d28=_0x596b46['shift'](),_0x21c8e3=_0x51635f['_queueHooks'](_0x4c6f29,_0x3aad7a),_0x2ad908=function(){
_0x51635f['dequeue'](_0x4c6f29,_0x3aad7a);

};
'inprogress'===_0x577d28&&(_0x577d28=_0x596b46['shift'](),_0x2389a7--);
_0x577d28&&('fx'===_0x3aad7a&&_0x596b46['unshift']('inprogress'),delete _0x21c8e3['stop'],_0x577d28['call'](_0x4c6f29,_0x2ad908,_0x21c8e3));
!_0x2389a7&&_0x21c8e3&&_0x21c8e3['empty']['fire']();

},'_queueHooks':function(_0x379a56,_0x5438fa){
var _0x3515cf=_0x5438fa+'queueHooks';
return _0x1cc8d0['get'](_0x379a56,_0x3515cf)||_0x1cc8d0['access'](_0x379a56,_0x3515cf,{
'empty':_0x51635f['Callbacks']('once\x20memory')['add'](function(){
_0x1cc8d0['remove'](_0x379a56,[_0x5438fa+'queue',_0x3515cf]);

})
});

}
});
_0x51635f['fn']['extend']({
'queue':function(_0x14911b,_0x5a279a){
var _0x4e7949=0x2;
return'string'!=typeof _0x14911b&&(_0x5a279a=_0x14911b,_0x14911b='fx',_0x4e7949--),arguments['length']<_0x4e7949?_0x51635f['queue'](this[0x0],_0x14911b):void 0x0===_0x5a279a?this:this['each'](function(){
var _0x111aa9=_0x51635f['queue'](this,_0x14911b,_0x5a279a);
_0x51635f['_queueHooks'](this,_0x14911b);
'fx'===_0x14911b&&'inprogress'!==_0x111aa9[0x0]&&_0x51635f['dequeue'](this,_0x14911b);

});

},'dequeue':function(_0x5aa3f0){
return this['each'](function(){
_0x51635f['dequeue'](this,_0x5aa3f0);

});

},'clearQueue':function(_0x2170b6){
return this['queue'](_0x2170b6||'fx',[]);

},'promise':function(_0x3e378f,_0x2c3a0d){
var _0x350e31,_0xaed822=0x1,_0x229ac0=_0x51635f['Deferred'](),_0x49d06f=this,_0x246dcf=this['length'],_0x39efe4=function(){
--_0xaed822||_0x229ac0['resolveWith'](_0x49d06f,[_0x49d06f]);

};
'string'!=typeof _0x3e378f&&(_0x2c3a0d=_0x3e378f,_0x3e378f=void 0x0);
for(_0x3e378f=_0x3e378f||'fx';
_0x246dcf--;
)(_0x350e31=_0x1cc8d0['get'](_0x49d06f[_0x246dcf],_0x3e378f+'queueHooks'))&&_0x350e31['empty']&&(_0xaed822++,_0x350e31['empty']['add'](_0x39efe4));
return _0x39efe4(),_0x229ac0['promise'](_0x2c3a0d);

}
});
var _0x20515a=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x4eb1f7=RegExp('^(?:([+-])=|)('+_0x20515a+')([a-z%]*)$','i'),_0x3ddfed=['Top','Right','Bottom','Left'],_0x3f3021=function(_0x3519d9,_0x23a2cc){
return _0x3519d9=_0x23a2cc||_0x3519d9,'none'===_0x3519d9['style']['display']||''===_0x3519d9['style']['display']&&_0x51635f['contains'](_0x3519d9['ownerDocument'],_0x3519d9)&&'none'===_0x51635f['css'](_0x3519d9,'display');

},_0xbfa8d9=function(_0x1f8ed5,_0x446342,_0x4a655b,_0xe04a40){
var _0x15bb3c,_0x3ca254={

};
for(_0x15bb3c in _0x446342)_0x3ca254[_0x15bb3c]=_0x1f8ed5['style'][_0x15bb3c],_0x1f8ed5['style'][_0x15bb3c]=_0x446342[_0x15bb3c];
_0x4a655b=_0x4a655b['apply'](_0x1f8ed5,_0xe04a40||[]);
for(_0x15bb3c in _0x446342)_0x1f8ed5['style'][_0x15bb3c]=_0x3ca254[_0x15bb3c];
return _0x4a655b;

},_0x5dd1e3={

};
_0x51635f['fn']['extend']({
'show':function(){
return _0x1eb6d9(this,!0x0);

},'hide':function(){
return _0x1eb6d9(this);

},'toggle':function(_0x84fefa){
return'boolean'==typeof _0x84fefa?_0x84fefa?this['show']():this['hide']():this['each'](function(){
_0x3f3021(this)?_0x51635f(this)['show']():_0x51635f(this)['hide']();

});

}
});
var _0x484ed4=/^(?:checkbox|radio)$/i,_0xd2bcf6=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x1a0edd=/^$|\/(?:java|ecma)script/i,_0x4f4bac={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x4f4bac['optgroup']=_0x4f4bac['option'];
_0x4f4bac['tbody']=_0x4f4bac['tfoot']=_0x4f4bac['colgroup']=_0x4f4bac['caption']=_0x4f4bac['thead'];
_0x4f4bac['th']=_0x4f4bac['td'];
var _0x15367b=/<|&#?\w+;
/,_0x42490c=_0x1efc0a['createDocumentFragment']()['appendChild'](_0x1efc0a['createElement']('div')),_0x50bac4=_0x1efc0a['createElement']('input');
_0x50bac4['setAttribute']('type','radio');
_0x50bac4['setAttribute']('checked','checked');
_0x50bac4['setAttribute']('name','t');
_0x42490c['appendChild'](_0x50bac4);
_0x544208['checkClone']=_0x42490c['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x42490c['innerHTML']='<textarea>x</textarea>';
_0x544208['noCloneChecked']=!!_0x42490c['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x183f06=_0x1efc0a['documentElement'],_0x4f70cd=/^key/,_0x2b94ce=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x2e0cef=/^([^.]*)(?:\.(.+)|)/;
_0x51635f['event']={
'global':{

},'add':function(_0x18bb83,_0xf94036,_0x362e09,_0x1ee09c,_0xdc5a53){
var _0x2ff8c6,_0x4a90d1,_0x24092e,_0x4c2e24,_0x3fca41,_0x2e6363,_0x1b3723,_0x4a3263,_0x44da8f,_0x1a7912;
if(_0x3fca41=_0x1cc8d0['get'](_0x18bb83)){
_0x362e09['handler']&&(_0x2ff8c6=_0x362e09,_0x362e09=_0x2ff8c6['handler'],_0xdc5a53=_0x2ff8c6['selector']);
_0xdc5a53&&_0x51635f['find']['matchesSelector'](_0x183f06,_0xdc5a53);
_0x362e09['guid']||(_0x362e09['guid']=_0x51635f['guid']++);
(_0x4c2e24=_0x3fca41['events'])||(_0x4c2e24=_0x3fca41['events']={

});
(_0x4a90d1=_0x3fca41['handle'])||(_0x4a90d1=_0x3fca41['handle']=function(_0x5ab3a3){
return'undefined'!=typeof _0x51635f&&_0x51635f['event']['triggered']!==_0x5ab3a3['type']?_0x51635f['event']['dispatch']['apply'](_0x18bb83,arguments):void 0x0;

});
_0xf94036=(_0xf94036||'')['match'](_0x38e92d)||[''];
for(_0x3fca41=_0xf94036['length'];
_0x3fca41--;
)_0x24092e=_0x2e0cef['exec'](_0xf94036[_0x3fca41])||[],_0x44da8f=_0x1a7912=_0x24092e[0x1],_0x24092e=(_0x24092e[0x2]||'')['split']('.')['sort'](),_0x44da8f&&(_0x1b3723=_0x51635f['event']['special'][_0x44da8f]||{

},_0x44da8f=(_0xdc5a53?_0x1b3723['delegateType']:_0x1b3723['bindType'])||_0x44da8f,_0x1b3723=_0x51635f['event']['special'][_0x44da8f]||{

},_0x2e6363=_0x51635f['extend']({
'type':_0x44da8f,'origType':_0x1a7912,'data':_0x1ee09c,'handler':_0x362e09,'guid':_0x362e09['guid'],'selector':_0xdc5a53,'needsContext':_0xdc5a53&&_0x51635f['expr']['match']['needsContext']['test'](_0xdc5a53),'namespace':_0x24092e['join']('.')
},_0x2ff8c6),(_0x4a3263=_0x4c2e24[_0x44da8f])||(_0x4a3263=_0x4c2e24[_0x44da8f]=[],_0x4a3263['delegateCount']=0x0,_0x1b3723['setup']&&!0x1!==_0x1b3723['setup']['call'](_0x18bb83,_0x1ee09c,_0x24092e,_0x4a90d1)||_0x18bb83['addEventListener']&&_0x18bb83['addEventListener'](_0x44da8f,_0x4a90d1)),_0x1b3723['add']&&(_0x1b3723['add']['call'](_0x18bb83,_0x2e6363),_0x2e6363['handler']['guid']||(_0x2e6363['handler']['guid']=_0x362e09['guid'])),_0xdc5a53?_0x4a3263['splice'](_0x4a3263['delegateCount']++,0x0,_0x2e6363):_0x4a3263['push'](_0x2e6363),_0x51635f['event']['global'][_0x44da8f]=!0x0);

}
},'remove':function(_0x3b7357,_0x30c53e,_0x3436a4,_0x43cfcd,_0x4906e1){
var _0x1ad639,_0x515c2c,_0x50b007,_0x2c1d4f,_0x44f66a,_0x55a90c,_0x123f75,_0x117cc1,_0x5d612e,_0x3a332d,_0x4fbb46,_0x4e5eee=_0x1cc8d0['hasData'](_0x3b7357)&&_0x1cc8d0['get'](_0x3b7357);
if(_0x4e5eee&&(_0x2c1d4f=_0x4e5eee['events'])){
_0x30c53e=(_0x30c53e||'')['match'](_0x38e92d)||[''];
for(_0x44f66a=_0x30c53e['length'];
_0x44f66a--;
)if(_0x50b007=_0x2e0cef['exec'](_0x30c53e[_0x44f66a])||[],_0x5d612e=_0x4fbb46=_0x50b007[0x1],_0x3a332d=(_0x50b007[0x2]||'')['split']('.')['sort'](),_0x5d612e){
_0x123f75=_0x51635f['event']['special'][_0x5d612e]||{

};
_0x5d612e=(_0x43cfcd?_0x123f75['delegateType']:_0x123f75['bindType'])||_0x5d612e;
_0x117cc1=_0x2c1d4f[_0x5d612e]||[];
_0x50b007=_0x50b007[0x2]&&RegExp('(^|\x5c.)'+_0x3a332d['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x515c2c=_0x1ad639=_0x117cc1['length'];
_0x1ad639--;
)_0x55a90c=_0x117cc1[_0x1ad639],!_0x4906e1&&_0x4fbb46!==_0x55a90c['origType']||_0x3436a4&&_0x3436a4['guid']!==_0x55a90c['guid']||_0x50b007&&!_0x50b007['test'](_0x55a90c['namespace'])||_0x43cfcd&&_0x43cfcd!==_0x55a90c['selector']&&('**'!==_0x43cfcd||!_0x55a90c['selector'])||(_0x117cc1['splice'](_0x1ad639,0x1),_0x55a90c['selector']&&_0x117cc1['delegateCount']--,_0x123f75['remove']&&_0x123f75['remove']['call'](_0x3b7357,_0x55a90c));
_0x515c2c&&!_0x117cc1['length']&&(_0x123f75['teardown']&&!0x1!==_0x123f75['teardown']['call'](_0x3b7357,_0x3a332d,_0x4e5eee['handle'])||_0x51635f['removeEvent'](_0x3b7357,_0x5d612e,_0x4e5eee['handle']),delete _0x2c1d4f[_0x5d612e]);

}else for(_0x5d612e in _0x2c1d4f)_0x51635f['event']['remove'](_0x3b7357,_0x5d612e+_0x30c53e[_0x44f66a],_0x3436a4,_0x43cfcd,!0x0);
_0x51635f['isEmptyObject'](_0x2c1d4f)&&_0x1cc8d0['remove'](_0x3b7357,'handle\x20events');

}
},'dispatch':function(_0x4af839){
var _0x4b910e=_0x51635f['event']['fix'](_0x4af839),_0x1b1cb1,_0x594c66,_0x4dca38,_0x2dfe2f,_0x4828a4,_0xaed964,_0x2154e6=Array(arguments['length']);
_0x594c66=(_0x1cc8d0['get'](this,'events')||{

})[_0x4b910e['type']]||[];
var _0x270e8f=_0x51635f['event']['special'][_0x4b910e['type']]||{

};
_0x2154e6[0x0]=_0x4b910e;
for(_0x1b1cb1=0x1;
_0x1b1cb1<arguments['length'];
_0x1b1cb1++)_0x2154e6[_0x1b1cb1]=arguments[_0x1b1cb1];
if(_0x4b910e['delegateTarget']=this,!_0x270e8f['preDispatch']||!0x1!==_0x270e8f['preDispatch']['call'](this,_0x4b910e)){
_0xaed964=_0x51635f['event']['handlers']['call'](this,_0x4b910e,_0x594c66);
for(_0x1b1cb1=0x0;
(_0x2dfe2f=_0xaed964[_0x1b1cb1++])&&!_0x4b910e['isPropagationStopped']();
){
_0x4b910e['currentTarget']=_0x2dfe2f['elem'];
for(_0x594c66=0x0;
(_0x4828a4=_0x2dfe2f['handlers'][_0x594c66++])&&!_0x4b910e['isImmediatePropagationStopped']();
)_0x4b910e['rnamespace']&&!_0x4b910e['rnamespace']['test'](_0x4828a4['namespace'])||(_0x4b910e['handleObj']=_0x4828a4,_0x4b910e['data']=_0x4828a4['data'],_0x4dca38=((_0x51635f['event']['special'][_0x4828a4['origType']]||{

})['handle']||_0x4828a4['handler'])['apply'](_0x2dfe2f['elem'],_0x2154e6),void 0x0!==_0x4dca38&&!0x1===(_0x4b910e['result']=_0x4dca38)&&(_0x4b910e['preventDefault'](),_0x4b910e['stopPropagation']()));

}return _0x270e8f['postDispatch']&&_0x270e8f['postDispatch']['call'](this,_0x4b910e),_0x4b910e['result'];

}
},'handlers':function(_0x15d680,_0x36aadd){
var _0x21f69c,_0x2647d3,_0x4d0630,_0xa79fee,_0x42c4a4,_0x2cbec9=[],_0x3f6ab4=_0x36aadd['delegateCount'],_0x399e11=_0x15d680['target'];
if(_0x3f6ab4&&_0x399e11['nodeType']&&!('click'===_0x15d680['type']&&0x1<=_0x15d680['button']))for(;
_0x399e11!==this;
_0x399e11=_0x399e11['parentNode']||this)if(0x1===_0x399e11['nodeType']&&('click'!==_0x15d680['type']||!0x0!==_0x399e11['disabled'])){
_0xa79fee=[];
_0x42c4a4={

};
for(_0x21f69c=0x0;
_0x21f69c<_0x3f6ab4;
_0x21f69c++)_0x2647d3=_0x36aadd[_0x21f69c],_0x4d0630=_0x2647d3['selector']+'\x20',void 0x0===_0x42c4a4[_0x4d0630]&&(_0x42c4a4[_0x4d0630]=_0x2647d3['needsContext']?-0x1<_0x51635f(_0x4d0630,this)['index'](_0x399e11):_0x51635f['find'](_0x4d0630,this,null,[_0x399e11])['length']),_0x42c4a4[_0x4d0630]&&_0xa79fee['push'](_0x2647d3);
_0xa79fee['length']&&_0x2cbec9['push']({
'elem':_0x399e11,'handlers':_0xa79fee
});

}return _0x399e11=this,_0x3f6ab4<_0x36aadd['length']&&_0x2cbec9['push']({
'elem':_0x399e11,'handlers':_0x36aadd['slice'](_0x3f6ab4)
}),_0x2cbec9;

},'addProp':function(_0x2cbb06,_0x1bf259){
Object['defineProperty'](_0x51635f['Event']['prototype'],_0x2cbb06,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x51635f['isFunction'](_0x1bf259)?function(){
if(this['originalEvent'])return _0x1bf259(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x2cbb06];

},'set':function(_0x53bf8c){
Object['defineProperty'](this,_0x2cbb06,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x53bf8c
});

}
});

},'fix':function(_0x2459dc){
return _0x2459dc[_0x51635f['expando']]?_0x2459dc:new _0x51635f['Event'](_0x2459dc);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x1240b0()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x1240b0()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x11d8e8(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x23aa45){
return _0x11d8e8(_0x23aa45['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x51aad5){
void 0x0!==_0x51aad5['result']&&_0x51aad5['originalEvent']&&(_0x51aad5['originalEvent']['returnValue']=_0x51aad5['result']);

}
}
}
};
_0x51635f['removeEvent']=function(_0x5cc47a,_0x493384,_0x4ead91){
_0x5cc47a['removeEventListener']&&_0x5cc47a['removeEventListener'](_0x493384,_0x4ead91);

};
_0x51635f['Event']=function(_0x59d693,_0xb5edef){
return this instanceof _0x51635f['Event']?(_0x59d693&&_0x59d693['type']?(this['originalEvent']=_0x59d693,this['type']=_0x59d693['type'],this['isDefaultPrevented']=_0x59d693['defaultPrevented']||void 0x0===_0x59d693['defaultPrevented']&&!0x1===_0x59d693['returnValue']?_0x52c89f:_0x20afb5,this['target']=_0x59d693['target']&&0x3===_0x59d693['target']['nodeType']?_0x59d693['target']['parentNode']:_0x59d693['target'],this['currentTarget']=_0x59d693['currentTarget'],this['relatedTarget']=_0x59d693['relatedTarget']):this['type']=_0x59d693,_0xb5edef&&_0x51635f['extend'](this,_0xb5edef),this['timeStamp']=_0x59d693&&_0x59d693['timeStamp']||_0x51635f['now'](),void(this[_0x51635f['expando']]=!0x0)):new _0x51635f['Event'](_0x59d693,_0xb5edef);

};
_0x51635f['Event']['prototype']={
'constructor':_0x51635f['Event'],'isDefaultPrevented':_0x20afb5,'isPropagationStopped':_0x20afb5,'isImmediatePropagationStopped':_0x20afb5,'isSimulated':!0x1,'preventDefault':function(){
var _0x453def=this['originalEvent'];
this['isDefaultPrevented']=_0x52c89f;
_0x453def&&!this['isSimulated']&&_0x453def['preventDefault']();

},'stopPropagation':function(){
var _0x2ed35f=this['originalEvent'];
this['isPropagationStopped']=_0x52c89f;
_0x2ed35f&&!this['isSimulated']&&_0x2ed35f['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0xe0059b=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x52c89f;
_0xe0059b&&!this['isSimulated']&&_0xe0059b['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x51635f['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x3d3bf6){
var _0x566720=_0x3d3bf6['button'];
return null==_0x3d3bf6['which']&&_0x4f70cd['test'](_0x3d3bf6['type'])?null!=_0x3d3bf6['charCode']?_0x3d3bf6['charCode']:_0x3d3bf6['keyCode']:!_0x3d3bf6['which']&&void 0x0!==_0x566720&&_0x2b94ce['test'](_0x3d3bf6['type'])?0x1&_0x566720?0x1:0x2&_0x566720?0x3:0x4&_0x566720?0x2:0x0:_0x3d3bf6['which'];

}
},_0x51635f['event']['addProp']);
_0x51635f['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x33c739,_0xf510c6){
_0x51635f['event']['special'][_0x33c739]={
'delegateType':_0xf510c6,'bindType':_0xf510c6,'handle':function(_0x2a4c10){
var _0x11e7f8,_0x3b99c6=_0x2a4c10['relatedTarget'],_0x23b059=_0x2a4c10['handleObj'];
return _0x3b99c6&&(_0x3b99c6===this||_0x51635f['contains'](this,_0x3b99c6))||(_0x2a4c10['type']=_0x23b059['origType'],_0x11e7f8=_0x23b059['handler']['apply'](this,arguments),_0x2a4c10['type']=_0xf510c6),_0x11e7f8;

}
};

});
_0x51635f['fn']['extend']({
'on':function(_0x81d3a5,_0x5e38b3,_0xb2b2f8,_0x3f5d17){
return _0x24f9d2(this,_0x81d3a5,_0x5e38b3,_0xb2b2f8,_0x3f5d17);

},'one':function(_0x40e1a1,_0x1338b9,_0x3a88a3,_0x16c304){
return _0x24f9d2(this,_0x40e1a1,_0x1338b9,_0x3a88a3,_0x16c304,0x1);

},'off':function(_0x4368d0,_0x4de0b3,_0x3784fa){
var _0x2f8101,_0x4ca061;
if(_0x4368d0&&_0x4368d0['preventDefault']&&_0x4368d0['handleObj'])return _0x2f8101=_0x4368d0['handleObj'],_0x51635f(_0x4368d0['delegateTarget'])['off'](_0x2f8101['namespace']?_0x2f8101['origType']+'.'+_0x2f8101['namespace']:_0x2f8101['origType'],_0x2f8101['selector'],_0x2f8101['handler']),this;
if('object'==typeof _0x4368d0){
for(_0x4ca061 in _0x4368d0)this['off'](_0x4ca061,_0x4de0b3,_0x4368d0[_0x4ca061]);
return this;

}return!0x1!==_0x4de0b3&&'function'!=typeof _0x4de0b3||(_0x3784fa=_0x4de0b3,_0x4de0b3=void 0x0),!0x1===_0x3784fa&&(_0x3784fa=_0x20afb5),this['each'](function(){
_0x51635f['event']['remove'](this,_0x4368d0,_0x3784fa,_0x4de0b3);

});

}
});
var _0x3d29e7=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x1562b4=/<script|<style|<link/i,_0x457ccc=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x5d5b31=/^true\/(.*)/,_0x27058c=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x51635f['extend']({
'htmlPrefilter':function(_0x5e06ee){
return _0x5e06ee['replace'](_0x3d29e7,'<$1></$2>');

},'clone':function(_0x41f1d6,_0x11c4cf,_0x4d6ce8){
var _0x35daea,_0x450087,_0x317584,_0x2bc702,_0x3e17aa=_0x41f1d6['cloneNode'](!0x0),_0x158043=_0x51635f['contains'](_0x41f1d6['ownerDocument'],_0x41f1d6);
if(!_0x544208['noCloneChecked']&&!(0x1!==_0x41f1d6['nodeType']&&0xb!==_0x41f1d6['nodeType']||_0x51635f['isXMLDoc'](_0x41f1d6))){
_0x2bc702=_0x102a25(_0x3e17aa);
_0x317584=_0x102a25(_0x41f1d6);
_0x35daea=0x0;
for(_0x450087=_0x317584['length'];
_0x35daea<_0x450087;
_0x35daea++){
var _0x3c88ef=_0x317584[_0x35daea],_0x2f4738=_0x2bc702[_0x35daea],_0x5a5806=_0x2f4738['nodeName']['toLowerCase']();
'input'===_0x5a5806&&_0x484ed4['test'](_0x3c88ef['type'])?_0x2f4738['checked']=_0x3c88ef['checked']:'input'!==_0x5a5806&&'textarea'!==_0x5a5806||(_0x2f4738['defaultValue']=_0x3c88ef['defaultValue']);

}
}if(_0x11c4cf)if(_0x4d6ce8){
_0x317584=_0x317584||_0x102a25(_0x41f1d6);
_0x2bc702=_0x2bc702||_0x102a25(_0x3e17aa);
_0x35daea=0x0;
for(_0x450087=_0x317584['length'];
_0x35daea<_0x450087;
_0x35daea++)_0x2f0a03(_0x317584[_0x35daea],_0x2bc702[_0x35daea]);

}else _0x2f0a03(_0x41f1d6,_0x3e17aa);
return _0x2bc702=_0x102a25(_0x3e17aa,'script'),0x0<_0x2bc702['length']&&_0x188bbd(_0x2bc702,!_0x158043&&_0x102a25(_0x41f1d6,'script')),_0x3e17aa;

},'cleanData':function(_0x3098bb){
for(var _0x57d5ee,_0x4326d8,_0x544a8e,_0x517990=_0x51635f['event']['special'],_0x548cb3=0x0;
void 0x0!==(_0x4326d8=_0x3098bb[_0x548cb3]);
_0x548cb3++)if(_0x213a5a(_0x4326d8)){
if(_0x57d5ee=_0x4326d8[_0x1cc8d0['expando']]){
if(_0x57d5ee['events'])for(_0x544a8e in _0x57d5ee['events'])_0x517990[_0x544a8e]?_0x51635f['event']['remove'](_0x4326d8,_0x544a8e):_0x51635f['removeEvent'](_0x4326d8,_0x544a8e,_0x57d5ee['handle']);
_0x4326d8[_0x1cc8d0['expando']]=void 0x0;

}_0x4326d8[_0x3b3c8c['expando']]&&(_0x4326d8[_0x3b3c8c['expando']]=void 0x0);

}
}
});
_0x51635f['fn']['extend']({
'detach':function(_0x17aef2){
return _0x52971c(this,_0x17aef2,!0x0);

},'remove':function(_0xad3e40){
return _0x52971c(this,_0xad3e40);

},'text':function(_0x5df55b){
return _0x4b5071(this,function(_0x1c5406){
return void 0x0===_0x1c5406?_0x51635f['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x1c5406);

});

},null,_0x5df55b,arguments['length']);

},'append':function(){
return _0xf7659(this,arguments,function(_0x29e9cf){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x4620ed(this,_0x29e9cf)['appendChild'](_0x29e9cf);

});

},'prepend':function(){
return _0xf7659(this,arguments,function(_0x3ecb20){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x3110df=_0x4620ed(this,_0x3ecb20);
_0x3110df['insertBefore'](_0x3ecb20,_0x3110df['firstChild']);

}
});

},'before':function(){
return _0xf7659(this,arguments,function(_0x540f64){
this['parentNode']&&this['parentNode']['insertBefore'](_0x540f64,this);

});

},'after':function(){
return _0xf7659(this,arguments,function(_0x43bb8d){
this['parentNode']&&this['parentNode']['insertBefore'](_0x43bb8d,this['nextSibling']);

});

},'empty':function(){
for(var _0x681d04,_0x29cffe=0x0;
null!=(_0x681d04=this[_0x29cffe]);
_0x29cffe++)0x1===_0x681d04['nodeType']&&(_0x51635f['cleanData'](_0x102a25(_0x681d04,!0x1)),_0x681d04['textContent']='');
return this;

},'clone':function(_0x536a78,_0x550625){
return _0x536a78=null!=_0x536a78&&_0x536a78,_0x550625=null==_0x550625?_0x536a78:_0x550625,this['map'](function(){
return _0x51635f['clone'](this,_0x536a78,_0x550625);

});

},'html':function(_0x3662b2){
return _0x4b5071(this,function(_0x1fdcc2){
var _0x2548d6=this[0x0]||{

},_0x6a92b1=0x0,_0x244346=this['length'];
if(void 0x0===_0x1fdcc2&&0x1===_0x2548d6['nodeType'])return _0x2548d6['innerHTML'];
if('string'==typeof _0x1fdcc2&&!_0x1562b4['test'](_0x1fdcc2)&&!_0x4f4bac[(_0xd2bcf6['exec'](_0x1fdcc2)||['',''])[0x1]['toLowerCase']()]){
_0x1fdcc2=_0x51635f['htmlPrefilter'](_0x1fdcc2);
try{
for(;
_0x6a92b1<_0x244346;
_0x6a92b1++)_0x2548d6=this[_0x6a92b1]||{

},0x1===_0x2548d6['nodeType']&&(_0x51635f['cleanData'](_0x102a25(_0x2548d6,!0x1)),_0x2548d6['innerHTML']=_0x1fdcc2);
_0x2548d6=0x0;

}catch(_0x130f41){

}
}_0x2548d6&&this['empty']()['append'](_0x1fdcc2);

},null,_0x3662b2,arguments['length']);

},'replaceWith':function(){
var _0x3512e5=[];
return _0xf7659(this,arguments,function(_0x4697aa){
var _0x34ae1a=this['parentNode'];
0x0>_0x51635f['inArray'](this,_0x3512e5)&&(_0x51635f['cleanData'](_0x102a25(this)),_0x34ae1a&&_0x34ae1a['replaceChild'](_0x4697aa,this));

},_0x3512e5);

}
});
_0x51635f['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x26fc3c,_0x2e4f5e){
_0x51635f['fn'][_0x26fc3c]=function(_0x41dd76){
for(var _0x5aef0c=[],_0xdba897=_0x51635f(_0x41dd76),_0x127797=_0xdba897['length']-0x1,_0x42e41f=0x0;
_0x42e41f<=_0x127797;
_0x42e41f++)_0x41dd76=_0x42e41f===_0x127797?this:this['clone'](!0x0),_0x51635f(_0xdba897[_0x42e41f])[_0x2e4f5e](_0x41dd76),_0x1f220d['apply'](_0x5aef0c,_0x41dd76['get']());
return this['pushStack'](_0x5aef0c);

};

});
var _0x58e95c=/^margin/,_0x5665b7=RegExp('^('+_0x20515a+')(?!px)[a-z%]+$','i'),_0x4c9a24=function(_0x354a25){
var _0x26878b=_0x354a25['ownerDocument']['defaultView'];
return _0x26878b&&_0x26878b['opener']||(_0x26878b=_0x4adbcc),_0x26878b['getComputedStyle'](_0x354a25);

},_0x59bb58=function(){
if(_0x31e2b8){
_0x31e2b8['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x31e2b8['innerHTML']='';
_0x183f06['appendChild'](_0x472850);
var _0x4f5d5e=_0x4adbcc['getComputedStyle'](_0x31e2b8);
_0x4cf846='1%'!==_0x4f5d5e['top'];
_0x711b58='2px'===_0x4f5d5e['marginLeft'];
_0x46a8b0='4px'===_0x4f5d5e['width'];
_0x31e2b8['style']['marginRight']='50%';
_0x1d0a23='4px'===_0x4f5d5e['marginRight'];
_0x183f06['removeChild'](_0x472850);
_0x31e2b8=null;

}
},_0x4cf846,_0x46a8b0,_0x1d0a23,_0x711b58,_0x472850=_0x1efc0a['createElement']('div'),_0x31e2b8=_0x1efc0a['createElement']('div');
_0x31e2b8['style']&&(_0x31e2b8['style']['backgroundClip']='content-box',_0x31e2b8['cloneNode'](!0x0)['style']['backgroundClip']='',_0x544208['clearCloneStyle']='content-box'===_0x31e2b8['style']['backgroundClip'],_0x472850['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x472850['appendChild'](_0x31e2b8),_0x51635f['extend'](_0x544208,{
'pixelPosition':function(){
return _0x59bb58(),_0x4cf846;

},'boxSizingReliable':function(){
return _0x59bb58(),_0x46a8b0;

},'pixelMarginRight':function(){
return _0x59bb58(),_0x1d0a23;

},'reliableMarginLeft':function(){
return _0x59bb58(),_0x711b58;

}
}));
!0x0;
var _0x1591fd=/^(none|table(?!-c[ea]).+)/,_0x3954fe=/^--/,_0x1b3b0b={
'position':'absolute','visibility':'hidden','display':'block'
},_0x3200f5={
'letterSpacing':'0','fontWeight':'400'
},_0x29b7a0=['Webkit','Moz','ms'],_0x408132=_0x1efc0a['createElement']('div')['style'];
_0x51635f['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x359b6a,_0xdcf36){
if(_0xdcf36){
var _0x5ab1cf=_0x3fa1d3(_0x359b6a,'opacity');
return''===_0x5ab1cf?'1':_0x5ab1cf;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x370429,_0x1a2ed0,_0x2e235a,_0x13bf3d){
if(_0x370429&&0x3!==_0x370429['nodeType']&&0x8!==_0x370429['nodeType']&&_0x370429['style']){
var _0x5cea3c,_0xaa743f,_0x22582b,_0x47eea0=_0x51635f['camelCase'](_0x1a2ed0),_0x262de6=_0x3954fe['test'](_0x1a2ed0),_0x224cd5=_0x370429['style'];
return _0x262de6||(_0x1a2ed0=_0x3ee0ec(_0x47eea0)),_0x22582b=_0x51635f['cssHooks'][_0x1a2ed0]||_0x51635f['cssHooks'][_0x47eea0],void 0x0===_0x2e235a?_0x22582b&&'get'in _0x22582b&&void 0x0!==(_0x5cea3c=_0x22582b['get'](_0x370429,!0x1,_0x13bf3d))?_0x5cea3c:_0x224cd5[_0x1a2ed0]:(_0xaa743f=typeof _0x2e235a,'string'===_0xaa743f&&(_0x5cea3c=_0x4eb1f7['exec'](_0x2e235a))&&_0x5cea3c[0x1]&&(_0x2e235a=_0x4f0c47(_0x370429,_0x1a2ed0,_0x5cea3c),_0xaa743f='number'),null!=_0x2e235a&&_0x2e235a===_0x2e235a&&('number'===_0xaa743f&&(_0x2e235a+=_0x5cea3c&&_0x5cea3c[0x3]||(_0x51635f['cssNumber'][_0x47eea0]?'':'px')),_0x544208['clearCloneStyle']||''!==_0x2e235a||0x0!==_0x1a2ed0['indexOf']('background')||(_0x224cd5[_0x1a2ed0]='inherit'),_0x22582b&&'set'in _0x22582b&&void 0x0===(_0x2e235a=_0x22582b['set'](_0x370429,_0x2e235a,_0x13bf3d))||(_0x262de6?_0x224cd5['setProperty'](_0x1a2ed0,_0x2e235a):_0x224cd5[_0x1a2ed0]=_0x2e235a)),void 0x0);

}
},'css':function(_0x1d3788,_0x2e4bdb,_0x366156,_0x4b0ae7){
var _0x556f08,_0x1c36ea,_0x1ec5bf,_0x2c3ca8=_0x51635f['camelCase'](_0x2e4bdb);
return _0x3954fe['test'](_0x2e4bdb)||(_0x2e4bdb=_0x3ee0ec(_0x2c3ca8)),_0x1ec5bf=_0x51635f['cssHooks'][_0x2e4bdb]||_0x51635f['cssHooks'][_0x2c3ca8],_0x1ec5bf&&'get'in _0x1ec5bf&&(_0x556f08=_0x1ec5bf['get'](_0x1d3788,!0x0,_0x366156)),void 0x0===_0x556f08&&(_0x556f08=_0x3fa1d3(_0x1d3788,_0x2e4bdb,_0x4b0ae7)),'normal'===_0x556f08&&_0x2e4bdb in _0x3200f5&&(_0x556f08=_0x3200f5[_0x2e4bdb]),''===_0x366156||_0x366156?(_0x1c36ea=parseFloat(_0x556f08),!0x0===_0x366156||isFinite(_0x1c36ea)?_0x1c36ea||0x0:_0x556f08):_0x556f08;

}
});
_0x51635f['each'](['height','width'],function(_0x488ee7,_0x5b42e0){
_0x51635f['cssHooks'][_0x5b42e0]={
'get':function(_0x2cd2d7,_0x1046fd,_0x3f7954){
if(_0x1046fd)return!_0x1591fd['test'](_0x51635f['css'](_0x2cd2d7,'display'))||_0x2cd2d7['getClientRects']()['length']&&_0x2cd2d7['getBoundingClientRect']()['width']?_0x23728e(_0x2cd2d7,_0x5b42e0,_0x3f7954):_0xbfa8d9(_0x2cd2d7,_0x1b3b0b,function(){
return _0x23728e(_0x2cd2d7,_0x5b42e0,_0x3f7954);

});

},'set':function(_0x152203,_0x1fe507,_0x2579d6){
var _0x36abd3,_0x5115d1=_0x2579d6&&_0x4c9a24(_0x152203);
_0x2579d6=_0x2579d6&&_0x1f7de6(_0x152203,_0x5b42e0,_0x2579d6,'border-box'===_0x51635f['css'](_0x152203,'boxSizing',!0x1,_0x5115d1),_0x5115d1);
return _0x2579d6&&(_0x36abd3=_0x4eb1f7['exec'](_0x1fe507))&&'px'!==(_0x36abd3[0x3]||'px')&&(_0x152203['style'][_0x5b42e0]=_0x1fe507,_0x1fe507=_0x51635f['css'](_0x152203,_0x5b42e0)),_0x2811ac(_0x152203,_0x1fe507,_0x2579d6);

}
};

});
_0x51635f['cssHooks']['marginLeft']=_0x145ec8(_0x544208['reliableMarginLeft'],function(_0x33e4cd,_0x474cec){
if(_0x474cec)return(parseFloat(_0x3fa1d3(_0x33e4cd,'marginLeft'))||_0x33e4cd['getBoundingClientRect']()['left']-_0xbfa8d9(_0x33e4cd,{
'marginLeft':0x0
},function(){
return _0x33e4cd['getBoundingClientRect']()['left'];

}))+'px';

});
_0x51635f['each']({
'margin':'','padding':'','border':'Width'
},function(_0x247500,_0x56a8a1){
_0x51635f['cssHooks'][_0x247500+_0x56a8a1]={
'expand':function(_0x3569d9){
var _0x4d651e=0x0,_0x1b8fed={

};
for(_0x3569d9='string'==typeof _0x3569d9?_0x3569d9['split']('\x20'):[_0x3569d9];
0x4>_0x4d651e;
_0x4d651e++)_0x1b8fed[_0x247500+_0x3ddfed[_0x4d651e]+_0x56a8a1]=_0x3569d9[_0x4d651e]||_0x3569d9[_0x4d651e-0x2]||_0x3569d9[0x0];
return _0x1b8fed;

}
};
_0x58e95c['test'](_0x247500)||(_0x51635f['cssHooks'][_0x247500+_0x56a8a1]['set']=_0x2811ac);

});
_0x51635f['fn']['extend']({
'css':function(_0x5423ab,_0x411440){
return _0x4b5071(this,function(_0x108ca0,_0xd31f,_0x3340e6){
var _0x3410b5,_0x13c00e={

},_0x544eae=0x0;
if(Array['isArray'](_0xd31f)){
_0x3340e6=_0x4c9a24(_0x108ca0);
for(_0x3410b5=_0xd31f['length'];
_0x544eae<_0x3410b5;
_0x544eae++)_0x13c00e[_0xd31f[_0x544eae]]=_0x51635f['css'](_0x108ca0,_0xd31f[_0x544eae],!0x1,_0x3340e6);
return _0x13c00e;

}return void 0x0!==_0x3340e6?_0x51635f['style'](_0x108ca0,_0xd31f,_0x3340e6):_0x51635f['css'](_0x108ca0,_0xd31f);

},_0x5423ab,_0x411440,0x1<arguments['length']);

}
});
_0x51635f['Tween']=_0x19bde3;
_0x19bde3['prototype']={
'constructor':_0x19bde3,'init':function(_0x48b241,_0x4bf173,_0xa44f35,_0x584db7,_0x803e0d,_0x52605e){
this['elem']=_0x48b241;
this['prop']=_0xa44f35;
this['easing']=_0x803e0d||_0x51635f['easing']['_default'];
this['options']=_0x4bf173;
this['start']=this['now']=this['cur']();
this['end']=_0x584db7;
this['unit']=_0x52605e||(_0x51635f['cssNumber'][_0xa44f35]?'':'px');

},'cur':function(){
var _0x51d286=_0x19bde3['propHooks'][this['prop']];
return _0x51d286&&_0x51d286['get']?_0x51d286['get'](this):_0x19bde3['propHooks']['_default']['get'](this);

},'run':function(_0x36f64a){
var _0x32d15e,_0x46ad02=_0x19bde3['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x32d15e=_0x51635f['easing'][this['easing']](_0x36f64a,this['options']['duration']*_0x36f64a,0x0,0x1,this['options']['duration']):this['pos']=_0x32d15e=_0x36f64a,this['now']=(this['end']-this['start'])*_0x32d15e+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x46ad02&&_0x46ad02['set']?_0x46ad02['set'](this):_0x19bde3['propHooks']['_default']['set'](this),this;

}
};
_0x19bde3['prototype']['init']['prototype']=_0x19bde3['prototype'];
_0x19bde3['propHooks']={
'_default':{
'get':function(_0x5eb5f2){
var _0x5d1b9b;
return 0x1!==_0x5eb5f2['elem']['nodeType']||null!=_0x5eb5f2['elem'][_0x5eb5f2['prop']]&&null==_0x5eb5f2['elem']['style'][_0x5eb5f2['prop']]?_0x5eb5f2['elem'][_0x5eb5f2['prop']]:(_0x5d1b9b=_0x51635f['css'](_0x5eb5f2['elem'],_0x5eb5f2['prop'],''),_0x5d1b9b&&'auto'!==_0x5d1b9b?_0x5d1b9b:0x0);

},'set':function(_0x2c5e56){
_0x51635f['fx']['step'][_0x2c5e56['prop']]?_0x51635f['fx']['step'][_0x2c5e56['prop']](_0x2c5e56):0x1!==_0x2c5e56['elem']['nodeType']||null==_0x2c5e56['elem']['style'][_0x51635f['cssProps'][_0x2c5e56['prop']]]&&!_0x51635f['cssHooks'][_0x2c5e56['prop']]?_0x2c5e56['elem'][_0x2c5e56['prop']]=_0x2c5e56['now']:_0x51635f['style'](_0x2c5e56['elem'],_0x2c5e56['prop'],_0x2c5e56['now']+_0x2c5e56['unit']);

}
}
};
_0x19bde3['propHooks']['scrollTop']=_0x19bde3['propHooks']['scrollLeft']={
'set':function(_0x5ddde0){
_0x5ddde0['elem']['nodeType']&&_0x5ddde0['elem']['parentNode']&&(_0x5ddde0['elem'][_0x5ddde0['prop']]=_0x5ddde0['now']);

}
};
_0x51635f['easing']={
'linear':function(_0x1afbbf){
return _0x1afbbf;

},'swing':function(_0x202a7c){
return 0.5-Math['cos'](_0x202a7c*Math['PI'])/0x2;

},'_default':'swing'
};
_0x51635f['fx']=_0x19bde3['prototype']['init'];
_0x51635f['fx']['step']={

};
var _0x2171aa,_0x56b261,_0x106f53=/^(?:toggle|show|hide)$/,_0x3a5143=/queueHooks$/;
_0x51635f['Animation']=_0x51635f['extend'](_0x34b132,{
'tweeners':{
'*':[function(_0x360fe5,_0x2fdd9b){
var _0x57ee48=this['createTween'](_0x360fe5,_0x2fdd9b);
return _0x4f0c47(_0x57ee48['elem'],_0x360fe5,_0x4eb1f7['exec'](_0x2fdd9b),_0x57ee48),_0x57ee48;

}]
},'tweener':function(_0x41ce0a,_0x203d11){
_0x51635f['isFunction'](_0x41ce0a)?(_0x203d11=_0x41ce0a,_0x41ce0a=['*']):_0x41ce0a=_0x41ce0a['match'](_0x38e92d);
for(var _0x39b623,_0x104e83=0x0,_0x51e757=_0x41ce0a['length'];
_0x104e83<_0x51e757;
_0x104e83++)_0x39b623=_0x41ce0a[_0x104e83],_0x34b132['tweeners'][_0x39b623]=_0x34b132['tweeners'][_0x39b623]||[],_0x34b132['tweeners'][_0x39b623]['unshift'](_0x203d11);

},'prefilters':[function(_0x27bdee,_0x3cd8a3,_0xd73537){
var _0x2ddf30,_0x18f845,_0x449413,_0x2dbba6,_0x231dd1,_0x51e93e,_0x3c0f4c,_0xcf9fa0,_0x283d7c='width'in _0x3cd8a3||'height'in _0x3cd8a3,_0x1e3218=this,_0x38afa4={

},_0x5e5465=_0x27bdee['style'],_0x379d5d=_0x27bdee['nodeType']&&_0x3f3021(_0x27bdee),_0x33bb2b=_0x1cc8d0['get'](_0x27bdee,'fxshow');
_0xd73537['queue']||(_0x2dbba6=_0x51635f['_queueHooks'](_0x27bdee,'fx'),null==_0x2dbba6['unqueued']&&(_0x2dbba6['unqueued']=0x0,_0x231dd1=_0x2dbba6['empty']['fire'],_0x2dbba6['empty']['fire']=function(){
_0x2dbba6['unqueued']||_0x231dd1();

}),_0x2dbba6['unqueued']++,_0x1e3218['always'](function(){
_0x1e3218['always'](function(){
_0x2dbba6['unqueued']--;
_0x51635f['queue'](_0x27bdee,'fx')['length']||_0x2dbba6['empty']['fire']();

});

}));
for(_0x2ddf30 in _0x3cd8a3)if(_0x18f845=_0x3cd8a3[_0x2ddf30],_0x106f53['test'](_0x18f845)){
if(delete _0x3cd8a3[_0x2ddf30],_0x449413=_0x449413||'toggle'===_0x18f845,_0x18f845===(_0x379d5d?'hide':'show')){
if('show'!==_0x18f845||!_0x33bb2b||void 0x0===_0x33bb2b[_0x2ddf30])continue;
_0x379d5d=!0x0;

}_0x38afa4[_0x2ddf30]=_0x33bb2b&&_0x33bb2b[_0x2ddf30]||_0x51635f['style'](_0x27bdee,_0x2ddf30);

}if(_0x51e93e=!_0x51635f['isEmptyObject'](_0x3cd8a3),_0x51e93e||!_0x51635f['isEmptyObject'](_0x38afa4))for(_0x2ddf30 in(_0x283d7c&&0x1===_0x27bdee['nodeType']&&(_0xd73537['overflow']=[_0x5e5465['overflow'],_0x5e5465['overflowX'],_0x5e5465['overflowY']],_0x3c0f4c=_0x33bb2b&&_0x33bb2b['display'],null==_0x3c0f4c&&(_0x3c0f4c=_0x1cc8d0['get'](_0x27bdee,'display')),_0xcf9fa0=_0x51635f['css'](_0x27bdee,'display'),'none'===_0xcf9fa0&&(_0x3c0f4c?_0xcf9fa0=_0x3c0f4c:(_0x1eb6d9([_0x27bdee],!0x0),_0x3c0f4c=_0x27bdee['style']['display']||_0x3c0f4c,_0xcf9fa0=_0x51635f['css'](_0x27bdee,'display'),_0x1eb6d9([_0x27bdee]))),('inline'===_0xcf9fa0||'inline-block'===_0xcf9fa0&&null!=_0x3c0f4c)&&'none'===_0x51635f['css'](_0x27bdee,'float')&&(_0x51e93e||(_0x1e3218['done'](function(){
_0x5e5465['display']=_0x3c0f4c;

}),null==_0x3c0f4c&&(_0xcf9fa0=_0x5e5465['display'],_0x3c0f4c='none'===_0xcf9fa0?'':_0xcf9fa0)),_0x5e5465['display']='inline-block')),_0xd73537['overflow']&&(_0x5e5465['overflow']='hidden',_0x1e3218['always'](function(){
_0x5e5465['overflow']=_0xd73537['overflow'][0x0];
_0x5e5465['overflowX']=_0xd73537['overflow'][0x1];
_0x5e5465['overflowY']=_0xd73537['overflow'][0x2];

})),_0x51e93e=!0x1,_0x38afa4))_0x51e93e||(_0x33bb2b?'hidden'in _0x33bb2b&&(_0x379d5d=_0x33bb2b['hidden']):_0x33bb2b=_0x1cc8d0['access'](_0x27bdee,'fxshow',{
'display':_0x3c0f4c
}),_0x449413&&(_0x33bb2b['hidden']=!_0x379d5d),_0x379d5d&&_0x1eb6d9([_0x27bdee],!0x0),_0x1e3218['done'](function(){
_0x379d5d||_0x1eb6d9([_0x27bdee]);
_0x1cc8d0['remove'](_0x27bdee,'fxshow');
for(_0x2ddf30 in _0x38afa4)_0x51635f['style'](_0x27bdee,_0x2ddf30,_0x38afa4[_0x2ddf30]);

})),_0x51e93e=_0x241214(_0x379d5d?_0x33bb2b[_0x2ddf30]:0x0,_0x2ddf30,_0x1e3218),_0x2ddf30 in _0x33bb2b||(_0x33bb2b[_0x2ddf30]=_0x51e93e['start'],_0x379d5d&&(_0x51e93e['end']=_0x51e93e['start'],_0x51e93e['start']=0x0));

}],'prefilter':function(_0x47621d,_0x4c3258){
_0x4c3258?_0x34b132['prefilters']['unshift'](_0x47621d):_0x34b132['prefilters']['push'](_0x47621d);

}
});
_0x51635f['speed']=function(_0x5a0b4a,_0x1338ea,_0x455710){
var _0x3f44b7=_0x5a0b4a&&'object'==typeof _0x5a0b4a?_0x51635f['extend']({

},_0x5a0b4a):{
'complete':_0x455710||!_0x455710&&_0x1338ea||_0x51635f['isFunction'](_0x5a0b4a)&&_0x5a0b4a,'duration':_0x5a0b4a,'easing':_0x455710&&_0x1338ea||_0x1338ea&&!_0x51635f['isFunction'](_0x1338ea)&&_0x1338ea
};
return _0x51635f['fx']['off']?_0x3f44b7['duration']=0x0:'number'!=typeof _0x3f44b7['duration']&&(_0x3f44b7['duration']in _0x51635f['fx']['speeds']?_0x3f44b7['duration']=_0x51635f['fx']['speeds'][_0x3f44b7['duration']]:_0x3f44b7['duration']=_0x51635f['fx']['speeds']['_default']),null!=_0x3f44b7['queue']&&!0x0!==_0x3f44b7['queue']||(_0x3f44b7['queue']='fx'),_0x3f44b7['old']=_0x3f44b7['complete'],_0x3f44b7['complete']=function(){
_0x51635f['isFunction'](_0x3f44b7['old'])&&_0x3f44b7['old']['call'](this);
_0x3f44b7['queue']&&_0x51635f['dequeue'](this,_0x3f44b7['queue']);

},_0x3f44b7;

};
_0x51635f['fn']['extend']({
'fadeTo':function(_0x2f8340,_0x5363a9,_0x4e56c9,_0xe9cc1d){
return this['filter'](_0x3f3021)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x5363a9
},_0x2f8340,_0x4e56c9,_0xe9cc1d);

},'animate':function(_0x3fa845,_0x33b489,_0x239280,_0x4bb75e){
var _0x4a53ff=_0x51635f['isEmptyObject'](_0x3fa845),_0x30d6be=_0x51635f['speed'](_0x33b489,_0x239280,_0x4bb75e);
_0x33b489=function(){
var _0x15436d=_0x34b132(this,_0x51635f['extend']({

},_0x3fa845),_0x30d6be);
(_0x4a53ff||_0x1cc8d0['get'](this,'finish'))&&_0x15436d['stop'](!0x0);

};
return _0x33b489['finish']=_0x33b489,_0x4a53ff||!0x1===_0x30d6be['queue']?this['each'](_0x33b489):this['queue'](_0x30d6be['queue'],_0x33b489);

},'stop':function(_0x4db2ca,_0x516203,_0x54bd8d){
var _0x4f3a77=function(_0x2416f0){
var _0xed7780=_0x2416f0['stop'];
delete _0x2416f0['stop'];
_0xed7780(_0x54bd8d);

};
return'string'!=typeof _0x4db2ca&&(_0x54bd8d=_0x516203,_0x516203=_0x4db2ca,_0x4db2ca=void 0x0),_0x516203&&!0x1!==_0x4db2ca&&this['queue'](_0x4db2ca||'fx',[]),this['each'](function(){
var _0x4840b5=!0x0,_0x2cea80=null!=_0x4db2ca&&_0x4db2ca+'queueHooks',_0x3262b6=_0x51635f['timers'],_0x2eae6b=_0x1cc8d0['get'](this);
if(_0x2cea80)_0x2eae6b[_0x2cea80]&&_0x2eae6b[_0x2cea80]['stop']&&_0x4f3a77(_0x2eae6b[_0x2cea80]);
else for(_0x2cea80 in _0x2eae6b)_0x2eae6b[_0x2cea80]&&_0x2eae6b[_0x2cea80]['stop']&&_0x3a5143['test'](_0x2cea80)&&_0x4f3a77(_0x2eae6b[_0x2cea80]);
for(_0x2cea80=_0x3262b6['length'];
_0x2cea80--;
)_0x3262b6[_0x2cea80]['elem']!==this||null!=_0x4db2ca&&_0x3262b6[_0x2cea80]['queue']!==_0x4db2ca||(_0x3262b6[_0x2cea80]['anim']['stop'](_0x54bd8d),_0x4840b5=!0x1,_0x3262b6['splice'](_0x2cea80,0x1));
!_0x4840b5&&_0x54bd8d||_0x51635f['dequeue'](this,_0x4db2ca);

});

},'finish':function(_0x99e6c8){
return!0x1!==_0x99e6c8&&(_0x99e6c8=_0x99e6c8||'fx'),this['each'](function(){
var _0x134f03,_0x5c3a04=_0x1cc8d0['get'](this),_0x3f68cb=_0x5c3a04[_0x99e6c8+'queue'];
_0x134f03=_0x5c3a04[_0x99e6c8+'queueHooks'];
var _0x23a77f=_0x51635f['timers'],_0x20226d=_0x3f68cb?_0x3f68cb['length']:0x0;
_0x5c3a04['finish']=!0x0;
_0x51635f['queue'](this,_0x99e6c8,[]);
_0x134f03&&_0x134f03['stop']&&_0x134f03['stop']['call'](this,!0x0);
for(_0x134f03=_0x23a77f['length'];
_0x134f03--;
)_0x23a77f[_0x134f03]['elem']===this&&_0x23a77f[_0x134f03]['queue']===_0x99e6c8&&(_0x23a77f[_0x134f03]['anim']['stop'](!0x0),_0x23a77f['splice'](_0x134f03,0x1));
for(_0x134f03=0x0;
_0x134f03<_0x20226d;
_0x134f03++)_0x3f68cb[_0x134f03]&&_0x3f68cb[_0x134f03]['finish']&&_0x3f68cb[_0x134f03]['finish']['call'](this);
delete _0x5c3a04['finish'];

});

}
});
_0x51635f['each'](['toggle','show','hide'],function(_0x5bac81,_0x464111){
var _0x3fa1a8=_0x51635f['fn'][_0x464111];
_0x51635f['fn'][_0x464111]=function(_0x2b93db,_0xb65cb5,_0x5a9eb3){
return null==_0x2b93db||'boolean'==typeof _0x2b93db?_0x3fa1a8['apply'](this,arguments):this['animate'](_0x3d4a22(_0x464111,!0x0),_0x2b93db,_0xb65cb5,_0x5a9eb3);

};

});
_0x51635f['each']({
'slideDown':_0x3d4a22('show'),'slideUp':_0x3d4a22('hide'),'slideToggle':_0x3d4a22('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x52fbb5,_0x4855a8){
_0x51635f['fn'][_0x52fbb5]=function(_0x20b65a,_0x49dc98,_0x39bb0b){
return this['animate'](_0x4855a8,_0x20b65a,_0x49dc98,_0x39bb0b);

};

});
_0x51635f['timers']=[];
_0x51635f['fx']['tick']=function(){
var _0x24793f,_0xff9ce0=0x0,_0x305b0e=_0x51635f['timers'];
for(_0x2171aa=_0x51635f['now']();
_0xff9ce0<_0x305b0e['length'];
_0xff9ce0++)_0x24793f=_0x305b0e[_0xff9ce0],_0x24793f()||_0x305b0e[_0xff9ce0]!==_0x24793f||_0x305b0e['splice'](_0xff9ce0--,0x1);
_0x305b0e['length']||_0x51635f['fx']['stop']();
_0x2171aa=void 0x0;

};
_0x51635f['fx']['timer']=function(_0x5e3e94){
_0x51635f['timers']['push'](_0x5e3e94);
_0x51635f['fx']['start']();

};
_0x51635f['fx']['interval']=0xd;
_0x51635f['fx']['start']=function(){
_0x56b261||(_0x56b261=!0x0,_0x3be591());

};
_0x51635f['fx']['stop']=function(){
_0x56b261=null;

};
_0x51635f['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x51635f['fn']['delay']=function(_0x160a4d,_0x166f72){
return _0x160a4d=_0x51635f['fx']?_0x51635f['fx']['speeds'][_0x160a4d]||_0x160a4d:_0x160a4d,_0x166f72=_0x166f72||'fx',this['queue'](_0x166f72,function(_0xca5725,_0x23691c){
var _0x24f37b=_0x4adbcc['setTimeout'](_0xca5725,_0x160a4d);
_0x23691c['stop']=function(){
_0x4adbcc['clearTimeout'](_0x24f37b);

};

});

};
var _0x369304=_0x1efc0a['createElement']('input'),_0x496d40=_0x1efc0a['createElement']('select')['appendChild'](_0x1efc0a['createElement']('option'));
_0x369304['type']='checkbox';
_0x544208['checkOn']=''!==_0x369304['value'];
_0x544208['optSelected']=_0x496d40['selected'];
_0x369304=_0x1efc0a['createElement']('input');
_0x369304['value']='t';
_0x369304['type']='radio';
_0x544208['radioValue']='t'===_0x369304['value'];
var _0x3b14da,_0x35df69=_0x51635f['expr']['attrHandle'];
_0x51635f['fn']['extend']({
'attr':function(_0x4cb909,_0x1e2d0b){
return _0x4b5071(this,_0x51635f['attr'],_0x4cb909,_0x1e2d0b,0x1<arguments['length']);

},'removeAttr':function(_0x6b5fa){
return this['each'](function(){
_0x51635f['removeAttr'](this,_0x6b5fa);

});

}
});
_0x51635f['extend']({
'attr':function(_0x411529,_0x5ce0c7,_0x419e40){
var _0x573cf1,_0x296f4f,_0x3b89fa=_0x411529['nodeType'];
if(0x3!==_0x3b89fa&&0x8!==_0x3b89fa&&0x2!==_0x3b89fa)return'undefined'==typeof _0x411529['getAttribute']?_0x51635f['prop'](_0x411529,_0x5ce0c7,_0x419e40):(0x1===_0x3b89fa&&_0x51635f['isXMLDoc'](_0x411529)||(_0x296f4f=_0x51635f['attrHooks'][_0x5ce0c7['toLowerCase']()]||(_0x51635f['expr']['match']['bool']['test'](_0x5ce0c7)?_0x3b14da:void 0x0)),void 0x0!==_0x419e40?null===_0x419e40?void _0x51635f['removeAttr'](_0x411529,_0x5ce0c7):_0x296f4f&&'set'in _0x296f4f&&void 0x0!==(_0x573cf1=_0x296f4f['set'](_0x411529,_0x419e40,_0x5ce0c7))?_0x573cf1:(_0x411529['setAttribute'](_0x5ce0c7,_0x419e40+''),_0x419e40):_0x296f4f&&'get'in _0x296f4f&&null!==(_0x573cf1=_0x296f4f['get'](_0x411529,_0x5ce0c7))?_0x573cf1:(_0x573cf1=_0x51635f['find']['attr'](_0x411529,_0x5ce0c7),null==_0x573cf1?void 0x0:_0x573cf1));

},'attrHooks':{
'type':{
'set':function(_0x381e02,_0x56b9ff){
if(!_0x544208['radioValue']&&'radio'===_0x56b9ff&&_0x11d8e8(_0x381e02,'input')){
var _0x3d25ac=_0x381e02['value'];
return _0x381e02['setAttribute']('type',_0x56b9ff),_0x3d25ac&&(_0x381e02['value']=_0x3d25ac),_0x56b9ff;

}
}
}
},'removeAttr':function(_0x40a9c0,_0x17656e){
var _0x18b320,_0x209d46=0x0,_0x373eb7=_0x17656e&&_0x17656e['match'](_0x38e92d);
if(_0x373eb7&&0x1===_0x40a9c0['nodeType'])for(;
_0x18b320=_0x373eb7[_0x209d46++];
)_0x40a9c0['removeAttribute'](_0x18b320);

}
});
_0x3b14da={
'set':function(_0x260063,_0x3727f0,_0x3e3092){
return!0x1===_0x3727f0?_0x51635f['removeAttr'](_0x260063,_0x3e3092):_0x260063['setAttribute'](_0x3e3092,_0x3e3092),_0x3e3092;

}
};
_0x51635f['each'](_0x51635f['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x3ec2d9,_0x17892c){
var _0x56acf1=_0x35df69[_0x17892c]||_0x51635f['find']['attr'];
_0x35df69[_0x17892c]=function(_0x5b6998,_0x3454bd,_0x4ecbe6){
var _0xe378a1,_0x4fda34,_0x356f85=_0x3454bd['toLowerCase']();
return _0x4ecbe6||(_0x4fda34=_0x35df69[_0x356f85],_0x35df69[_0x356f85]=_0xe378a1,_0xe378a1=null!=_0x56acf1(_0x5b6998,_0x3454bd,_0x4ecbe6)?_0x356f85:null,_0x35df69[_0x356f85]=_0x4fda34),_0xe378a1;

};

});
var _0x227378=/^(?:input|select|textarea|button)$/i,_0x5314a6=/^(?:a|area)$/i;
_0x51635f['fn']['extend']({
'prop':function(_0x1071c1,_0x542b3f){
return _0x4b5071(this,_0x51635f['prop'],_0x1071c1,_0x542b3f,0x1<arguments['length']);

},'removeProp':function(_0x5152be){
return this['each'](function(){
delete this[_0x51635f['propFix'][_0x5152be]||_0x5152be];

});

}
});
_0x51635f['extend']({
'prop':function(_0x2380b1,_0x4943c3,_0x2f2dff){
var _0x52cb54,_0x50b496,_0x124cea=_0x2380b1['nodeType'];
if(0x3!==_0x124cea&&0x8!==_0x124cea&&0x2!==_0x124cea)return 0x1===_0x124cea&&_0x51635f['isXMLDoc'](_0x2380b1)||(_0x4943c3=_0x51635f['propFix'][_0x4943c3]||_0x4943c3,_0x50b496=_0x51635f['propHooks'][_0x4943c3]),void 0x0!==_0x2f2dff?_0x50b496&&'set'in _0x50b496&&void 0x0!==(_0x52cb54=_0x50b496['set'](_0x2380b1,_0x2f2dff,_0x4943c3))?_0x52cb54:_0x2380b1[_0x4943c3]=_0x2f2dff:_0x50b496&&'get'in _0x50b496&&null!==(_0x52cb54=_0x50b496['get'](_0x2380b1,_0x4943c3))?_0x52cb54:_0x2380b1[_0x4943c3];

},'propHooks':{
'tabIndex':{
'get':function(_0x56f2d9){
var _0x13d2b3=_0x51635f['find']['attr'](_0x56f2d9,'tabindex');
return _0x13d2b3?parseInt(_0x13d2b3,0xa):_0x227378['test'](_0x56f2d9['nodeName'])||_0x5314a6['test'](_0x56f2d9['nodeName'])&&_0x56f2d9['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x544208['optSelected']||(_0x51635f['propHooks']['selected']={
'get':function(_0x13989b){
_0x13989b=_0x13989b['parentNode'];
return _0x13989b&&_0x13989b['parentNode']&&_0x13989b['parentNode']['selectedIndex'],null;

},'set':function(_0x19a17c){
_0x19a17c=_0x19a17c['parentNode'];
_0x19a17c&&(_0x19a17c['selectedIndex'],_0x19a17c['parentNode']&&_0x19a17c['parentNode']['selectedIndex']);

}
});
_0x51635f['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x51635f['propFix'][this['toLowerCase']()]=this;

});
_0x51635f['fn']['extend']({
'addClass':function(_0x2079a0){
var _0x4f4eaa,_0x35df60,_0x52c232,_0x1e95f7,_0x3d9254,_0xce0dd,_0x31a3f9=0x0;
if(_0x51635f['isFunction'](_0x2079a0))return this['each'](function(_0x27508f){
_0x51635f(this)['addClass'](_0x2079a0['call'](this,_0x27508f,_0x5e8316(this)));

});
if('string'==typeof _0x2079a0&&_0x2079a0)for(_0x4f4eaa=_0x2079a0['match'](_0x38e92d)||[];
_0x35df60=this[_0x31a3f9++];
)if(_0x1e95f7=_0x5e8316(_0x35df60),_0x52c232=0x1===_0x35df60['nodeType']&&'\x20'+_0x3aa8ca(_0x1e95f7)+'\x20'){
for(_0xce0dd=0x0;
_0x3d9254=_0x4f4eaa[_0xce0dd++];
)0x0>_0x52c232['indexOf']('\x20'+_0x3d9254+'\x20')&&(_0x52c232+=_0x3d9254+'\x20');
_0x52c232=_0x3aa8ca(_0x52c232);
_0x1e95f7!==_0x52c232&&_0x35df60['setAttribute']('class',_0x52c232);

}return this;

},'removeClass':function(_0x2ea4ea){
var _0x294ca8,_0x11e08e,_0x37addf,_0x3cd22a,_0x31fbf6,_0x41db25,_0x2801a3=0x0;
if(_0x51635f['isFunction'](_0x2ea4ea))return this['each'](function(_0x59fa18){
_0x51635f(this)['removeClass'](_0x2ea4ea['call'](this,_0x59fa18,_0x5e8316(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2ea4ea&&_0x2ea4ea)for(_0x294ca8=_0x2ea4ea['match'](_0x38e92d)||[];
_0x11e08e=this[_0x2801a3++];
)if(_0x3cd22a=_0x5e8316(_0x11e08e),_0x37addf=0x1===_0x11e08e['nodeType']&&'\x20'+_0x3aa8ca(_0x3cd22a)+'\x20'){
for(_0x41db25=0x0;
_0x31fbf6=_0x294ca8[_0x41db25++];
)for(;
-0x1<_0x37addf['indexOf']('\x20'+_0x31fbf6+'\x20');
)_0x37addf=_0x37addf['replace']('\x20'+_0x31fbf6+'\x20','\x20');
_0x37addf=_0x3aa8ca(_0x37addf);
_0x3cd22a!==_0x37addf&&_0x11e08e['setAttribute']('class',_0x37addf);

}return this;

},'toggleClass':function(_0x5983fc,_0x5f2c5d){
var _0x5220ab=typeof _0x5983fc;
return'boolean'==typeof _0x5f2c5d&&'string'===_0x5220ab?_0x5f2c5d?this['addClass'](_0x5983fc):this['removeClass'](_0x5983fc):_0x51635f['isFunction'](_0x5983fc)?this['each'](function(_0x4a2a7f){
_0x51635f(this)['toggleClass'](_0x5983fc['call'](this,_0x4a2a7f,_0x5e8316(this),_0x5f2c5d),_0x5f2c5d);

}):this['each'](function(){
var _0x58ae18,_0x5d9579,_0xadbb85,_0x3d3a82;
if('string'===_0x5220ab){
_0x5d9579=0x0;
_0xadbb85=_0x51635f(this);
for(_0x3d3a82=_0x5983fc['match'](_0x38e92d)||[];
_0x58ae18=_0x3d3a82[_0x5d9579++];
)_0xadbb85['hasClass'](_0x58ae18)?_0xadbb85['removeClass'](_0x58ae18):_0xadbb85['addClass'](_0x58ae18);

}else void 0x0!==_0x5983fc&&'boolean'!==_0x5220ab||(_0x58ae18=_0x5e8316(this),_0x58ae18&&_0x1cc8d0['set'](this,'__className__',_0x58ae18),this['setAttribute']&&this['setAttribute']('class',_0x58ae18||!0x1===_0x5983fc?'':_0x1cc8d0['get'](this,'__className__')||''));

});

},'hasClass':function(_0x3ae7cc){
var _0x57b527,_0x5d246a=0x0;
for(_0x3ae7cc='\x20'+_0x3ae7cc+'\x20';
_0x57b527=this[_0x5d246a++];
)if(0x1===_0x57b527['nodeType']&&-0x1<('\x20'+_0x3aa8ca(_0x5e8316(_0x57b527))+'\x20')['indexOf'](_0x3ae7cc))return!0x0;
return!0x1;

}
});
var _0x320b4c=/\r/g;
_0x51635f['fn']['extend']({
'val':function(_0x1d4dc3){
var _0x2dc321,_0x3c426f,_0x59843c,_0x28e4f8=this[0x0];
if(arguments['length'])return _0x59843c=_0x51635f['isFunction'](_0x1d4dc3),this['each'](function(_0x52250b){
var _0x2c2b20;
0x1===this['nodeType']&&(_0x2c2b20=_0x59843c?_0x1d4dc3['call'](this,_0x52250b,_0x51635f(this)['val']()):_0x1d4dc3,null==_0x2c2b20?_0x2c2b20='':'number'==typeof _0x2c2b20?_0x2c2b20+='':Array['isArray'](_0x2c2b20)&&(_0x2c2b20=_0x51635f['map'](_0x2c2b20,function(_0x5bdea0){
return null==_0x5bdea0?'':_0x5bdea0+'';

})),_0x2dc321=_0x51635f['valHooks'][this['type']]||_0x51635f['valHooks'][this['nodeName']['toLowerCase']()],_0x2dc321&&'set'in _0x2dc321&&void 0x0!==_0x2dc321['set'](this,_0x2c2b20,'value')||(this['value']=_0x2c2b20));

});
if(_0x28e4f8)return _0x2dc321=_0x51635f['valHooks'][_0x28e4f8['type']]||_0x51635f['valHooks'][_0x28e4f8['nodeName']['toLowerCase']()],_0x2dc321&&'get'in _0x2dc321&&void 0x0!==(_0x3c426f=_0x2dc321['get'](_0x28e4f8,'value'))?_0x3c426f:(_0x3c426f=_0x28e4f8['value'],'string'==typeof _0x3c426f?_0x3c426f['replace'](_0x320b4c,''):null==_0x3c426f?'':_0x3c426f);

}
});
_0x51635f['extend']({
'valHooks':{
'option':{
'get':function(_0x3eb281){
var _0xae97e8=_0x51635f['find']['attr'](_0x3eb281,'value');
return null!=_0xae97e8?_0xae97e8:_0x3aa8ca(_0x51635f['text'](_0x3eb281));

}
},'select':{
'get':function(_0x4796bc){
var _0x5a7089,_0x2ff76f,_0x5c6c56=_0x4796bc['options'],_0xb36b04=_0x4796bc['selectedIndex'],_0x409f32='select-one'===_0x4796bc['type'],_0x5eff23=_0x409f32?null:[],_0x3a2e7a=_0x409f32?_0xb36b04+0x1:_0x5c6c56['length'];
for(_0x2ff76f=0x0>_0xb36b04?_0x3a2e7a:_0x409f32?_0xb36b04:0x0;
_0x2ff76f<_0x3a2e7a;
_0x2ff76f++)if(_0x5a7089=_0x5c6c56[_0x2ff76f],(_0x5a7089['selected']||_0x2ff76f===_0xb36b04)&&!_0x5a7089['disabled']&&(!_0x5a7089['parentNode']['disabled']||!_0x11d8e8(_0x5a7089['parentNode'],'optgroup'))){
if(_0x4796bc=_0x51635f(_0x5a7089)['val'](),_0x409f32)return _0x4796bc;
_0x5eff23['push'](_0x4796bc);

}return _0x5eff23;

},'set':function(_0x5e2ea1,_0x2b411f){
for(var _0x204534,_0x4ca32c,_0x57885b=_0x5e2ea1['options'],_0x3f8c32=_0x51635f['makeArray'](_0x2b411f),_0x5bf4b0=_0x57885b['length'];
_0x5bf4b0--;
)_0x4ca32c=_0x57885b[_0x5bf4b0],(_0x4ca32c['selected']=-0x1<_0x51635f['inArray'](_0x51635f['valHooks']['option']['get'](_0x4ca32c),_0x3f8c32))&&(_0x204534=!0x0);
return _0x204534||(_0x5e2ea1['selectedIndex']=-0x1),_0x3f8c32;

}
}
}
});
_0x51635f['each'](['radio','checkbox'],function(){
_0x51635f['valHooks'][this]={
'set':function(_0x4b96ff,_0x4590a5){
if(Array['isArray'](_0x4590a5))return _0x4b96ff['checked']=-0x1<_0x51635f['inArray'](_0x51635f(_0x4b96ff)['val'](),_0x4590a5);

}
};
_0x544208['checkOn']||(_0x51635f['valHooks'][this]['get']=function(_0x3714cf){
return null===_0x3714cf['getAttribute']('value')?'on':_0x3714cf['value'];

});

});
var _0x124127=/^(?:focusinfocus|focusoutblur)$/;
_0x51635f['extend'](_0x51635f['event'],{
'trigger':function(_0x5a3dda,_0x275af1,_0x3016e7,_0x273c22){
var _0x3d958c,_0x128fb6,_0x65ea22,_0x45d160,_0x3bf5c0,_0xa1802b,_0x14251d,_0x51fa2d=[_0x3016e7||_0x1efc0a],_0x3ccfc9=_0x15ac1f['call'](_0x5a3dda,'type')?_0x5a3dda['type']:_0x5a3dda;
_0x3d958c=_0x15ac1f['call'](_0x5a3dda,'namespace')?_0x5a3dda['namespace']['split']('.'):[];
if(_0x128fb6=_0x65ea22=_0x3016e7=_0x3016e7||_0x1efc0a,0x3!==_0x3016e7['nodeType']&&0x8!==_0x3016e7['nodeType']&&!_0x124127['test'](_0x3ccfc9+_0x51635f['event']['triggered'])&&(-0x1<_0x3ccfc9['indexOf']('.')&&(_0x3d958c=_0x3ccfc9['split']('.'),_0x3ccfc9=_0x3d958c['shift'](),_0x3d958c['sort']()),_0x3bf5c0=0x0>_0x3ccfc9['indexOf'](':')&&'on'+_0x3ccfc9,_0x5a3dda=_0x5a3dda[_0x51635f['expando']]?_0x5a3dda:new _0x51635f['Event'](_0x3ccfc9,'object'==typeof _0x5a3dda&&_0x5a3dda),_0x5a3dda['isTrigger']=_0x273c22?0x2:0x3,_0x5a3dda['namespace']=_0x3d958c['join']('.'),_0x5a3dda['rnamespace']=_0x5a3dda['namespace']?RegExp('(^|\x5c.)'+_0x3d958c['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x5a3dda['result']=void 0x0,_0x5a3dda['target']||(_0x5a3dda['target']=_0x3016e7),_0x275af1=null==_0x275af1?[_0x5a3dda]:_0x51635f['makeArray'](_0x275af1,[_0x5a3dda]),_0x14251d=_0x51635f['event']['special'][_0x3ccfc9]||{

},_0x273c22||!_0x14251d['trigger']||!0x1!==_0x14251d['trigger']['apply'](_0x3016e7,_0x275af1))){
if(!_0x273c22&&!_0x14251d['noBubble']&&!_0x51635f['isWindow'](_0x3016e7)){
_0x45d160=_0x14251d['delegateType']||_0x3ccfc9;
for(_0x124127['test'](_0x45d160+_0x3ccfc9)||(_0x128fb6=_0x128fb6['parentNode']);
_0x128fb6;
_0x128fb6=_0x128fb6['parentNode'])_0x51fa2d['push'](_0x128fb6),_0x65ea22=_0x128fb6;
_0x65ea22===(_0x3016e7['ownerDocument']||_0x1efc0a)&&_0x51fa2d['push'](_0x65ea22['defaultView']||_0x65ea22['parentWindow']||_0x4adbcc);

}for(_0x3d958c=0x0;
(_0x128fb6=_0x51fa2d[_0x3d958c++])&&!_0x5a3dda['isPropagationStopped']();
)_0x5a3dda['type']=0x1<_0x3d958c?_0x45d160:_0x14251d['bindType']||_0x3ccfc9,(_0xa1802b=(_0x1cc8d0['get'](_0x128fb6,'events')||{

})[_0x5a3dda['type']]&&_0x1cc8d0['get'](_0x128fb6,'handle'))&&_0xa1802b['apply'](_0x128fb6,_0x275af1),(_0xa1802b=_0x3bf5c0&&_0x128fb6[_0x3bf5c0])&&_0xa1802b['apply']&&_0x213a5a(_0x128fb6)&&(_0x5a3dda['result']=_0xa1802b['apply'](_0x128fb6,_0x275af1),!0x1===_0x5a3dda['result']&&_0x5a3dda['preventDefault']());
return _0x5a3dda['type']=_0x3ccfc9,_0x273c22||_0x5a3dda['isDefaultPrevented']()||_0x14251d['_default']&&!0x1!==_0x14251d['_default']['apply'](_0x51fa2d['pop'](),_0x275af1)||!_0x213a5a(_0x3016e7)||_0x3bf5c0&&_0x51635f['isFunction'](_0x3016e7[_0x3ccfc9])&&!_0x51635f['isWindow'](_0x3016e7)&&(_0x65ea22=_0x3016e7[_0x3bf5c0],_0x65ea22&&(_0x3016e7[_0x3bf5c0]=null),_0x51635f['event']['triggered']=_0x3ccfc9,_0x3016e7[_0x3ccfc9](),_0x51635f['event']['triggered']=void 0x0,_0x65ea22&&(_0x3016e7[_0x3bf5c0]=_0x65ea22)),_0x5a3dda['result'];

}
},'simulate':function(_0x30cad4,_0x4d76f1,_0x2d216c){
_0x30cad4=_0x51635f['extend'](new _0x51635f['Event'](),_0x2d216c,{
'type':_0x30cad4,'isSimulated':!0x0
});
_0x51635f['event']['trigger'](_0x30cad4,null,_0x4d76f1);

}
});
_0x51635f['fn']['extend']({
'trigger':function(_0x5f1b35,_0x4842eb){
return this['each'](function(){
_0x51635f['event']['trigger'](_0x5f1b35,_0x4842eb,this);

});

},'triggerHandler':function(_0x14b2e2,_0x187347){
var _0x56d9cd=this[0x0];
if(_0x56d9cd)return _0x51635f['event']['trigger'](_0x14b2e2,_0x187347,_0x56d9cd,!0x0);

}
});
_0x51635f['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x2809e3,_0x57d550){
_0x51635f['fn'][_0x57d550]=function(_0xf53349,_0x3594a9){
return 0x0<arguments['length']?this['on'](_0x57d550,null,_0xf53349,_0x3594a9):this['trigger'](_0x57d550);

};

});
_0x51635f['fn']['extend']({
'hover':function(_0x43fdb0,_0x3fde3f){
return this['mouseenter'](_0x43fdb0)['mouseleave'](_0x3fde3f||_0x43fdb0);

}
});
_0x544208['focusin']='onfocusin'in _0x4adbcc;
_0x544208['focusin']||_0x51635f['each']({
'focus':'focusin','blur':'focusout'
},function(_0x1d914a,_0x303254){
var _0x54507b=function(_0xc6a728){
_0x51635f['event']['simulate'](_0x303254,_0xc6a728['target'],_0x51635f['event']['fix'](_0xc6a728));

};
_0x51635f['event']['special'][_0x303254]={
'setup':function(){
var _0xac118c=this['ownerDocument']||this,_0x123b61=_0x1cc8d0['access'](_0xac118c,_0x303254);
_0x123b61||_0xac118c['addEventListener'](_0x1d914a,_0x54507b,!0x0);
_0x1cc8d0['access'](_0xac118c,_0x303254,(_0x123b61||0x0)+0x1);

},'teardown':function(){
var _0x276e4d=this['ownerDocument']||this,_0x1dade3=_0x1cc8d0['access'](_0x276e4d,_0x303254)-0x1;
_0x1dade3?_0x1cc8d0['access'](_0x276e4d,_0x303254,_0x1dade3):(_0x276e4d['removeEventListener'](_0x1d914a,_0x54507b,!0x0),_0x1cc8d0['remove'](_0x276e4d,_0x303254));

}
};

});
var _0x314ff2=_0x4adbcc['location'],_0x7ab995=_0x51635f['now'](),_0x5ed9df=/\?/;
_0x51635f['parseXML']=function(_0x260796){
var _0x2db5ee;
if(!_0x260796||'string'!=typeof _0x260796)return null;
try{
_0x2db5ee=new _0x4adbcc['DOMParser']()['parseFromString'](_0x260796,'text/xml');

}catch(_0x364976){
_0x2db5ee=void 0x0;

}return _0x2db5ee&&!_0x2db5ee['getElementsByTagName']('parsererror')['length']||_0x51635f['error']('Invalid\x20XML:\x20'+_0x260796),_0x2db5ee;

};
var _0x47982a=/\[\]$/,_0x2c13dc=/\r?\n/g,_0xabb789=/^(?:submit|button|image|reset|file)$/i,_0x281d94=/^(?:input|select|textarea|keygen)/i;
_0x51635f['param']=function(_0x32a29c,_0x3e6427){
var _0x1cc562,_0x3ea8d3=[],_0x124e21=function(_0x16fb2f,_0x2abdec){
var _0x198bf5=_0x51635f['isFunction'](_0x2abdec)?_0x2abdec():_0x2abdec;
_0x3ea8d3[_0x3ea8d3['length']]=encodeURIComponent(_0x16fb2f)+'='+encodeURIComponent(null==_0x198bf5?'':_0x198bf5);

};
if(Array['isArray'](_0x32a29c)||_0x32a29c['jquery']&&!_0x51635f['isPlainObject'](_0x32a29c))_0x51635f['each'](_0x32a29c,function(){
_0x124e21(this['name'],this['value']);

});
else for(_0x1cc562 in _0x32a29c)_0x502981(_0x1cc562,_0x32a29c[_0x1cc562],_0x3e6427,_0x124e21);
return _0x3ea8d3['join']('&');

};
_0x51635f['fn']['extend']({
'serialize':function(){
return _0x51635f['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0xef2972=_0x51635f['prop'](this,'elements');
return _0xef2972?_0x51635f['makeArray'](_0xef2972):this;

})['filter'](function(){
var _0x384ed9=this['type'];
return this['name']&&!_0x51635f(this)['is'](':disabled')&&_0x281d94['test'](this['nodeName'])&&!_0xabb789['test'](_0x384ed9)&&(this['checked']||!_0x484ed4['test'](_0x384ed9));

})['map'](function(_0x5e0040,_0x5c194a){
var _0x410a30=_0x51635f(this)['val']();
return null==_0x410a30?null:Array['isArray'](_0x410a30)?_0x51635f['map'](_0x410a30,function(_0x1ba0a6){
return{
'name':_0x5c194a['name'],'value':_0x1ba0a6['replace'](_0x2c13dc,'\x0d\x0a')
};

}):{
'name':_0x5c194a['name'],'value':_0x410a30['replace'](_0x2c13dc,'\x0d\x0a')
};

})['get']();

}
});
var _0x9ca142=/%20/g,_0x36cf91=/#.*$/,_0x21eb24=/([?&])_=[^&]*/,_0x444907=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x12d5fb=/^(?:GET|HEAD)$/,_0x5d87aa=/^\/\//,_0x32ad13={

},_0xa9db44={

},_0x4b1576='*/'['concat']('*'),_0x106ecf=_0x1efc0a['createElement']('a');
_0x106ecf['href']=_0x314ff2['href'];
_0x51635f['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x314ff2['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x314ff2['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x4b1576,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x51635f['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x2609c1,_0x36fd9b){
return _0x36fd9b?_0x57c681(_0x57c681(_0x2609c1,_0x51635f['ajaxSettings']),_0x36fd9b):_0x57c681(_0x51635f['ajaxSettings'],_0x2609c1);

},'ajaxPrefilter':_0x3cc398(_0x32ad13),'ajaxTransport':_0x3cc398(_0xa9db44),'ajax':function(_0x61feca,_0x29e86f){
function _0xc9670c(_0x39619a,_0x5ba1b0,_0x62270c,_0x16e3c3){
var _0x32e634,_0x2894e2,_0x57e2d2,_0xcfa92c,_0x49eb50=_0x5ba1b0;
if(!_0x4eaf6d){
_0x4eaf6d=!0x0;
_0x196f95&&_0x4adbcc['clearTimeout'](_0x196f95);
_0x1db8ef=void 0x0;
_0x467a49=_0x16e3c3||'';
_0x3e1b82['readyState']=0x0<_0x39619a?0x4:0x0;
_0x16e3c3=0xc8<=_0x39619a&&0x12c>_0x39619a||0x130===_0x39619a;
if(_0x62270c){
_0x57e2d2=_0x27ccbf;
for(var _0x330d55=_0x3e1b82,_0x537fe8,_0x2a59fc,_0x218921,_0x3a9d32,_0x2c8778=_0x57e2d2['contents'],_0xda43e0=_0x57e2d2['dataTypes'];
'*'===_0xda43e0[0x0];
)_0xda43e0['shift'](),void 0x0===_0x537fe8&&(_0x537fe8=_0x57e2d2['mimeType']||_0x330d55['getResponseHeader']('Content-Type'));
if(_0x537fe8)for(_0x2a59fc in _0x2c8778)if(_0x2c8778[_0x2a59fc]&&_0x2c8778[_0x2a59fc]['test'](_0x537fe8)){
_0xda43e0['unshift'](_0x2a59fc);
break;

}if(_0xda43e0[0x0]in _0x62270c)_0x218921=_0xda43e0[0x0];
else{
for(_0x2a59fc in _0x62270c){
if(!_0xda43e0[0x0]||_0x57e2d2['converters'][_0x2a59fc+'\x20'+_0xda43e0[0x0]]){
_0x218921=_0x2a59fc;
break;

}_0x3a9d32||(_0x3a9d32=_0x2a59fc);

}_0x218921=_0x218921||_0x3a9d32;

}_0x57e2d2=_0x62270c=_0x218921?(_0x218921!==_0xda43e0[0x0]&&_0xda43e0['unshift'](_0x218921),_0x62270c[_0x218921]):void 0x0;

}var _0x39eeaa;
_0x579659:{
_0x62270c=_0x27ccbf;
_0x537fe8=_0x57e2d2;
_0x2a59fc=_0x3e1b82;
_0x218921=_0x16e3c3;
var _0x12dc4a,_0x5f4fd6,_0x1a3888;
_0x57e2d2={

};
_0x330d55=_0x62270c['dataTypes']['slice']();
if(_0x330d55[0x1])for(_0x12dc4a in _0x62270c['converters'])_0x57e2d2[_0x12dc4a['toLowerCase']()]=_0x62270c['converters'][_0x12dc4a];
for(_0x3a9d32=_0x330d55['shift']();
_0x3a9d32;
)if(_0x62270c['responseFields'][_0x3a9d32]&&(_0x2a59fc[_0x62270c['responseFields'][_0x3a9d32]]=_0x537fe8),!_0x1a3888&&_0x218921&&_0x62270c['dataFilter']&&(_0x537fe8=_0x62270c['dataFilter'](_0x537fe8,_0x62270c['dataType'])),_0x1a3888=_0x3a9d32,_0x3a9d32=_0x330d55['shift']())if('*'===_0x3a9d32)_0x3a9d32=_0x1a3888;
else if('*'!==_0x1a3888&&_0x1a3888!==_0x3a9d32){
if(_0x12dc4a=_0x57e2d2[_0x1a3888+'\x20'+_0x3a9d32]||_0x57e2d2['*\x20'+_0x3a9d32],!_0x12dc4a)for(_0x39eeaa in _0x57e2d2)if(_0x5f4fd6=_0x39eeaa['split']('\x20'),_0x5f4fd6[0x1]===_0x3a9d32&&(_0x12dc4a=_0x57e2d2[_0x1a3888+'\x20'+_0x5f4fd6[0x0]]||_0x57e2d2['*\x20'+_0x5f4fd6[0x0]])){
!0x0===_0x12dc4a?_0x12dc4a=_0x57e2d2[_0x39eeaa]:!0x0!==_0x57e2d2[_0x39eeaa]&&(_0x3a9d32=_0x5f4fd6[0x0],_0x330d55['unshift'](_0x5f4fd6[0x1]));
break;

}if(!0x0!==_0x12dc4a)if(_0x12dc4a&&_0x62270c['throws'])_0x537fe8=_0x12dc4a(_0x537fe8);
else try{
_0x537fe8=_0x12dc4a(_0x537fe8);

}catch(_0x114dbe){
_0x39eeaa={
'state':'parsererror','error':_0x12dc4a?_0x114dbe:'No\x20conversion\x20from\x20'+_0x1a3888+'\x20to\x20'+_0x3a9d32
};
break _0x579659;

}
}_0x39eeaa={
'state':'success','data':_0x537fe8
};

}_0x57e2d2=_0x39eeaa;
_0x16e3c3?(_0x27ccbf['ifModified']&&(_0xcfa92c=_0x3e1b82['getResponseHeader']('Last-Modified'),_0xcfa92c&&(_0x51635f['lastModified'][_0x3fa901]=_0xcfa92c),_0xcfa92c=_0x3e1b82['getResponseHeader']('etag'),_0xcfa92c&&(_0x51635f['etag'][_0x3fa901]=_0xcfa92c)),0xcc===_0x39619a||'HEAD'===_0x27ccbf['type']?_0x49eb50='nocontent':0x130===_0x39619a?_0x49eb50='notmodified':(_0x49eb50=_0x57e2d2['state'],_0x32e634=_0x57e2d2['data'],_0x2894e2=_0x57e2d2['error'],_0x16e3c3=!_0x2894e2)):(_0x2894e2=_0x49eb50,!_0x39619a&&_0x49eb50||(_0x49eb50='error',0x0>_0x39619a&&(_0x39619a=0x0)));
_0x3e1b82['status']=_0x39619a;
_0x3e1b82['statusText']=(_0x5ba1b0||_0x49eb50)+'';
_0x16e3c3?_0x75d84e['resolveWith'](_0x47af9b,[_0x32e634,_0x49eb50,_0x3e1b82]):_0x75d84e['rejectWith'](_0x47af9b,[_0x3e1b82,_0x49eb50,_0x2894e2]);
_0x3e1b82['statusCode'](_0x112b35);
_0x112b35=void 0x0;
_0x499764&&_0x4f5c72['trigger'](_0x16e3c3?'ajaxSuccess':'ajaxError',[_0x3e1b82,_0x27ccbf,_0x16e3c3?_0x32e634:_0x2894e2]);
_0x1c4180['fireWith'](_0x47af9b,[_0x3e1b82,_0x49eb50]);
_0x499764&&(_0x4f5c72['trigger']('ajaxComplete',[_0x3e1b82,_0x27ccbf]),--_0x51635f['active']||_0x51635f['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x61feca&&(_0x29e86f=_0x61feca,_0x61feca=void 0x0);
_0x29e86f=_0x29e86f||{

};
var _0x1db8ef,_0x3fa901,_0x467a49,_0x234b2e,_0x196f95,_0x35bf16,_0x4eaf6d,_0x499764,_0x18543c,_0x3a2f11,_0x27ccbf=_0x51635f['ajaxSetup']({

},_0x29e86f),_0x47af9b=_0x27ccbf['context']||_0x27ccbf,_0x4f5c72=_0x27ccbf['context']&&(_0x47af9b['nodeType']||_0x47af9b['jquery'])?_0x51635f(_0x47af9b):_0x51635f['event'],_0x75d84e=_0x51635f['Deferred'](),_0x1c4180=_0x51635f['Callbacks']('once\x20memory'),_0x112b35=_0x27ccbf['statusCode']||{

},_0x5cd8a8={

},_0x2b418d={

},_0x2ec2b3='canceled',_0x3e1b82={
'readyState':0x0,'getResponseHeader':function(_0x6d0c97){
var _0x22874e;
if(_0x4eaf6d){
if(!_0x234b2e)for(_0x234b2e={

};
_0x22874e=_0x444907['exec'](_0x467a49);
)_0x234b2e[_0x22874e[0x1]['toLowerCase']()]=_0x22874e[0x2];
_0x22874e=_0x234b2e[_0x6d0c97['toLowerCase']()];

}return null==_0x22874e?null:_0x22874e;

},'getAllResponseHeaders':function(){
return _0x4eaf6d?_0x467a49:null;

},'setRequestHeader':function(_0x124281,_0x1f1b4f){
return null==_0x4eaf6d&&(_0x124281=_0x2b418d[_0x124281['toLowerCase']()]=_0x2b418d[_0x124281['toLowerCase']()]||_0x124281,_0x5cd8a8[_0x124281]=_0x1f1b4f),this;

},'overrideMimeType':function(_0x372d88){
return null==_0x4eaf6d&&(_0x27ccbf['mimeType']=_0x372d88),this;

},'statusCode':function(_0xac7feb){
var _0x1aa84c;
if(_0xac7feb)if(_0x4eaf6d)_0x3e1b82['always'](_0xac7feb[_0x3e1b82['status']]);
else for(_0x1aa84c in _0xac7feb)_0x112b35[_0x1aa84c]=[_0x112b35[_0x1aa84c],_0xac7feb[_0x1aa84c]];
return this;

},'abort':function(_0x3e2bdb){
_0x3e2bdb=_0x3e2bdb||_0x2ec2b3;
return _0x1db8ef&&_0x1db8ef['abort'](_0x3e2bdb),_0xc9670c(0x0,_0x3e2bdb),this;

}
};
if(_0x75d84e['promise'](_0x3e1b82),_0x27ccbf['url']=((_0x61feca||_0x27ccbf['url']||_0x314ff2['href'])+'')['replace'](_0x5d87aa,_0x314ff2['protocol']+'//'),_0x27ccbf['type']=_0x29e86f['method']||_0x29e86f['type']||_0x27ccbf['method']||_0x27ccbf['type'],_0x27ccbf['dataTypes']=(_0x27ccbf['dataType']||'*')['toLowerCase']()['match'](_0x38e92d)||[''],null==_0x27ccbf['crossDomain']){
_0x35bf16=_0x1efc0a['createElement']('a');
try{
_0x35bf16['href']=_0x27ccbf['url'],_0x35bf16['href']=_0x35bf16['href'],_0x27ccbf['crossDomain']=_0x106ecf['protocol']+'//'+_0x106ecf['host']!=_0x35bf16['protocol']+'//'+_0x35bf16['host'];

}catch(_0x37dd50){
_0x27ccbf['crossDomain']=!0x0;

}
}if(_0x27ccbf['data']&&_0x27ccbf['processData']&&'string'!=typeof _0x27ccbf['data']&&(_0x27ccbf['data']=_0x51635f['param'](_0x27ccbf['data'],_0x27ccbf['traditional'])),_0x4a09e0(_0x32ad13,_0x27ccbf,_0x29e86f,_0x3e1b82),_0x4eaf6d)return _0x3e1b82;
(_0x499764=_0x51635f['event']&&_0x27ccbf['global'])&&0x0===_0x51635f['active']++&&_0x51635f['event']['trigger']('ajaxStart');
_0x27ccbf['type']=_0x27ccbf['type']['toUpperCase']();
_0x27ccbf['hasContent']=!_0x12d5fb['test'](_0x27ccbf['type']);
_0x3fa901=_0x27ccbf['url']['replace'](_0x36cf91,'');
_0x27ccbf['hasContent']?_0x27ccbf['data']&&_0x27ccbf['processData']&&0x0===(_0x27ccbf['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x27ccbf['data']=_0x27ccbf['data']['replace'](_0x9ca142,'+')):(_0x3a2f11=_0x27ccbf['url']['slice'](_0x3fa901['length']),_0x27ccbf['data']&&(_0x3fa901+=(_0x5ed9df['test'](_0x3fa901)?'&':'?')+_0x27ccbf['data'],delete _0x27ccbf['data']),!0x1===_0x27ccbf['cache']&&(_0x3fa901=_0x3fa901['replace'](_0x21eb24,'$1'),_0x3a2f11=(_0x5ed9df['test'](_0x3fa901)?'&':'?')+'_='+_0x7ab995++ +_0x3a2f11),_0x27ccbf['url']=_0x3fa901+_0x3a2f11);
_0x27ccbf['ifModified']&&(_0x51635f['lastModified'][_0x3fa901]&&_0x3e1b82['setRequestHeader']('If-Modified-Since',_0x51635f['lastModified'][_0x3fa901]),_0x51635f['etag'][_0x3fa901]&&_0x3e1b82['setRequestHeader']('If-None-Match',_0x51635f['etag'][_0x3fa901]));
(_0x27ccbf['data']&&_0x27ccbf['hasContent']&&!0x1!==_0x27ccbf['contentType']||_0x29e86f['contentType'])&&_0x3e1b82['setRequestHeader']('Content-Type',_0x27ccbf['contentType']);
_0x3e1b82['setRequestHeader']('Accept',_0x27ccbf['dataTypes'][0x0]&&_0x27ccbf['accepts'][_0x27ccbf['dataTypes'][0x0]]?_0x27ccbf['accepts'][_0x27ccbf['dataTypes'][0x0]]+('*'!==_0x27ccbf['dataTypes'][0x0]?',\x20'+_0x4b1576+';
\x20q=0.01':''):_0x27ccbf['accepts']['*']);
for(_0x18543c in _0x27ccbf['headers'])_0x3e1b82['setRequestHeader'](_0x18543c,_0x27ccbf['headers'][_0x18543c]);
if(_0x27ccbf['beforeSend']&&(!0x1===_0x27ccbf['beforeSend']['call'](_0x47af9b,_0x3e1b82,_0x27ccbf)||_0x4eaf6d))return _0x3e1b82['abort']();
if(_0x2ec2b3='abort',_0x1c4180['add'](_0x27ccbf['complete']),_0x3e1b82['done'](_0x27ccbf['success']),_0x3e1b82['fail'](_0x27ccbf['error']),_0x1db8ef=_0x4a09e0(_0xa9db44,_0x27ccbf,_0x29e86f,_0x3e1b82)){
if(_0x3e1b82['readyState']=0x1,_0x499764&&_0x4f5c72['trigger']('ajaxSend',[_0x3e1b82,_0x27ccbf]),_0x4eaf6d)return _0x3e1b82;
_0x27ccbf['async']&&0x0<_0x27ccbf['timeout']&&(_0x196f95=_0x4adbcc['setTimeout'](function(){
_0x3e1b82['abort']('timeout');

},_0x27ccbf['timeout']));
try{
_0x4eaf6d=!0x1,_0x1db8ef['send'](_0x5cd8a8,_0xc9670c);

}catch(_0x24bddc){
if(_0x4eaf6d)throw _0x24bddc;
_0xc9670c(-0x1,_0x24bddc);

}
}else _0xc9670c(-0x1,'No\x20Transport');
return _0x3e1b82;

},'getJSON':function(_0x1dd721,_0x53cbc8,_0x33dc4f){
return _0x51635f['get'](_0x1dd721,_0x53cbc8,_0x33dc4f,'json');

},'getScript':function(_0x420f4,_0x5a4179){
return _0x51635f['get'](_0x420f4,void 0x0,_0x5a4179,'script');

}
});
_0x51635f['each'](['get','post'],function(_0x46989d,_0x5558b0){
_0x51635f[_0x5558b0]=function(_0x390d92,_0x58f58b,_0x3c9a2d,_0x31fb9e){
return _0x51635f['isFunction'](_0x58f58b)&&(_0x31fb9e=_0x31fb9e||_0x3c9a2d,_0x3c9a2d=_0x58f58b,_0x58f58b=void 0x0),_0x51635f['ajax'](_0x51635f['extend']({
'url':_0x390d92,'type':_0x5558b0,'dataType':_0x31fb9e,'data':_0x58f58b,'success':_0x3c9a2d
},_0x51635f['isPlainObject'](_0x390d92)&&_0x390d92));

};

});
_0x51635f['_evalUrl']=function(_0x940b31){
return _0x51635f['ajax']({
'url':_0x940b31,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x51635f['fn']['extend']({
'wrapAll':function(_0x2dd81d){
var _0x2ffc13;
return this[0x0]&&(_0x51635f['isFunction'](_0x2dd81d)&&(_0x2dd81d=_0x2dd81d['call'](this[0x0])),_0x2ffc13=_0x51635f(_0x2dd81d,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x2ffc13['insertBefore'](this[0x0]),_0x2ffc13['map'](function(){
for(var _0x4ed772=this;
_0x4ed772['firstElementChild'];
)_0x4ed772=_0x4ed772['firstElementChild'];
return _0x4ed772;

})['append'](this)),this;

},'wrapInner':function(_0x59851f){
return _0x51635f['isFunction'](_0x59851f)?this['each'](function(_0x21958c){
_0x51635f(this)['wrapInner'](_0x59851f['call'](this,_0x21958c));

}):this['each'](function(){
var _0x3c5ab7=_0x51635f(this),_0x273d54=_0x3c5ab7['contents']();
_0x273d54['length']?_0x273d54['wrapAll'](_0x59851f):_0x3c5ab7['append'](_0x59851f);

});

},'wrap':function(_0x5a25e2){
var _0x42c290=_0x51635f['isFunction'](_0x5a25e2);
return this['each'](function(_0x1572fe){
_0x51635f(this)['wrapAll'](_0x42c290?_0x5a25e2['call'](this,_0x1572fe):_0x5a25e2);

});

},'unwrap':function(_0x5c8fc1){
return this['parent'](_0x5c8fc1)['not']('body')['each'](function(){
_0x51635f(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x51635f['expr']['pseudos']['hidden']=function(_0x159876){
return!_0x51635f['expr']['pseudos']['visible'](_0x159876);

};
_0x51635f['expr']['pseudos']['visible']=function(_0x15c189){
return!(!_0x15c189['offsetWidth']&&!_0x15c189['offsetHeight']&&!_0x15c189['getClientRects']()['length']);

};
_0x51635f['ajaxSettings']['xhr']=function(){
try{
return new _0x4adbcc['XMLHttpRequest']();

}catch(_0x19ae4e){

}
};
var _0x4234f6={
'0':0xc8,1223:0xcc
},_0x12e94c=_0x51635f['ajaxSettings']['xhr']();
_0x544208['cors']=!!_0x12e94c&&'withCredentials'in _0x12e94c;
_0x544208['ajax']=_0x12e94c=!!_0x12e94c;
_0x51635f['ajaxTransport'](function(_0x49a7f1){
var _0x58f314,_0x53a993;
if(_0x544208['cors']||_0x12e94c&&!_0x49a7f1['crossDomain'])return{
'send':function(_0x384d6d,_0xc581e6){
var _0x1eb24e,_0x4ad1ac=_0x49a7f1['xhr']();
if(_0x4ad1ac['open'](_0x49a7f1['type'],_0x49a7f1['url'],_0x49a7f1['async'],_0x49a7f1['username'],_0x49a7f1['password']),_0x49a7f1['xhrFields'])for(_0x1eb24e in _0x49a7f1['xhrFields'])_0x4ad1ac[_0x1eb24e]=_0x49a7f1['xhrFields'][_0x1eb24e];
_0x49a7f1['mimeType']&&_0x4ad1ac['overrideMimeType']&&_0x4ad1ac['overrideMimeType'](_0x49a7f1['mimeType']);
_0x49a7f1['crossDomain']||_0x384d6d['X-Requested-With']||(_0x384d6d['X-Requested-With']='XMLHttpRequest');
for(_0x1eb24e in _0x384d6d)_0x4ad1ac['setRequestHeader'](_0x1eb24e,_0x384d6d[_0x1eb24e]);
_0x58f314=function(_0x29f3da){
return function(){
_0x58f314&&(_0x58f314=_0x53a993=_0x4ad1ac['onload']=_0x4ad1ac['onerror']=_0x4ad1ac['onabort']=_0x4ad1ac['onreadystatechange']=null,'abort'===_0x29f3da?_0x4ad1ac['abort']():'error'===_0x29f3da?'number'!=typeof _0x4ad1ac['status']?_0xc581e6(0x0,'error'):_0xc581e6(_0x4ad1ac['status'],_0x4ad1ac['statusText']):_0xc581e6(_0x4234f6[_0x4ad1ac['status']]||_0x4ad1ac['status'],_0x4ad1ac['statusText'],'text'!==(_0x4ad1ac['responseType']||'text')||'string'!=typeof _0x4ad1ac['responseText']?{
'binary':_0x4ad1ac['response']
}:{
'text':_0x4ad1ac['responseText']
},_0x4ad1ac['getAllResponseHeaders']()));

};

};
_0x4ad1ac['onload']=_0x58f314();
_0x53a993=_0x4ad1ac['onerror']=_0x58f314('error');
void 0x0!==_0x4ad1ac['onabort']?_0x4ad1ac['onabort']=_0x53a993:_0x4ad1ac['onreadystatechange']=function(){
0x4===_0x4ad1ac['readyState']&&_0x4adbcc['setTimeout'](function(){
_0x58f314&&_0x53a993();

});

};
_0x58f314=_0x58f314('abort');
try{
_0x4ad1ac['send'](_0x49a7f1['hasContent']&&_0x49a7f1['data']||null);

}catch(_0x163a21){
if(_0x58f314)throw _0x163a21;

}
},'abort':function(){
_0x58f314&&_0x58f314();

}
};

});
_0x51635f['ajaxPrefilter'](function(_0x5c6419){
_0x5c6419['crossDomain']&&(_0x5c6419['contents']['script']=!0x1);

});
_0x51635f['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x410dd5){
return _0x51635f['globalEval'](_0x410dd5),_0x410dd5;

}
}
});
_0x51635f['ajaxPrefilter']('script',function(_0xfe7438){
void 0x0===_0xfe7438['cache']&&(_0xfe7438['cache']=!0x1);
_0xfe7438['crossDomain']&&(_0xfe7438['type']='GET');

});
_0x51635f['ajaxTransport']('script',function(_0x54cf85){
if(_0x54cf85['crossDomain']){
var _0x4d1528,_0xcbe206;
return{
'send':function(_0x3a39fc,_0x3454c1){
_0x4d1528=_0x51635f('<script>')['prop']({
'charset':_0x54cf85['scriptCharset'],'src':_0x54cf85['url']
})['on']('load\x20error',_0xcbe206=function(_0x20fb01){
_0x4d1528['remove']();
_0xcbe206=null;
_0x20fb01&&_0x3454c1('error'===_0x20fb01['type']?0x194:0xc8,_0x20fb01['type']);

});
_0x1efc0a['head']['appendChild'](_0x4d1528[0x0]);

},'abort':function(){
_0xcbe206&&_0xcbe206();

}
};

}
});
var _0x58232f=[],_0x25f9e1=/(=)\?(?=&|$)|\?\?/;
_0x51635f['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x1d768a=_0x58232f['pop']()||_0x51635f['expando']+'_'+_0x7ab995++;
return this[_0x1d768a]=!0x0,_0x1d768a;

}
});
_0x51635f['ajaxPrefilter']('json\x20jsonp',function(_0x598573,_0x331f03,_0x2e0e38){
var _0x5a3081,_0x140fc9,_0x16ab7d,_0xdc539b=!0x1!==_0x598573['jsonp']&&(_0x25f9e1['test'](_0x598573['url'])?'url':'string'==typeof _0x598573['data']&&0x0===(_0x598573['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x25f9e1['test'](_0x598573['data'])&&'data');
if(_0xdc539b||'jsonp'===_0x598573['dataTypes'][0x0])return _0x5a3081=_0x598573['jsonpCallback']=_0x51635f['isFunction'](_0x598573['jsonpCallback'])?_0x598573['jsonpCallback']():_0x598573['jsonpCallback'],_0xdc539b?_0x598573[_0xdc539b]=_0x598573[_0xdc539b]['replace'](_0x25f9e1,'$1'+_0x5a3081):!0x1!==_0x598573['jsonp']&&(_0x598573['url']+=(_0x5ed9df['test'](_0x598573['url'])?'&':'?')+_0x598573['jsonp']+'='+_0x5a3081),_0x598573['converters']['script\x20json']=function(){
return _0x16ab7d||_0x51635f['error'](_0x5a3081+'\x20was\x20not\x20called'),_0x16ab7d[0x0];

},_0x598573['dataTypes'][0x0]='json',_0x140fc9=_0x4adbcc[_0x5a3081],_0x4adbcc[_0x5a3081]=function(){
_0x16ab7d=arguments;

},_0x2e0e38['always'](function(){
void 0x0===_0x140fc9?_0x51635f(_0x4adbcc)['removeProp'](_0x5a3081):_0x4adbcc[_0x5a3081]=_0x140fc9;
_0x598573[_0x5a3081]&&(_0x598573['jsonpCallback']=_0x331f03['jsonpCallback'],_0x58232f['push'](_0x5a3081));
_0x16ab7d&&_0x51635f['isFunction'](_0x140fc9)&&_0x140fc9(_0x16ab7d[0x0]);
_0x16ab7d=_0x140fc9=void 0x0;

}),'script';

});
var _0x51cbb2=_0x544208,_0x4af748,_0x297d34=_0x1efc0a['implementation']['createHTMLDocument']('')['body'];
_0x4af748=(_0x297d34['innerHTML']='<form></form><form></form>',0x2===_0x297d34['childNodes']['length']);
_0x51cbb2['createHTMLDocument']=_0x4af748;
_0x51635f['parseHTML']=function(_0x57f6a1,_0x2a4ce2,_0x39b2e3){
if('string'!=typeof _0x57f6a1)return[];
'boolean'==typeof _0x2a4ce2&&(_0x39b2e3=_0x2a4ce2,_0x2a4ce2=!0x1);
var _0x58a2ce,_0x4761d2,_0x16fed4;
return _0x2a4ce2||(_0x544208['createHTMLDocument']?(_0x2a4ce2=_0x1efc0a['implementation']['createHTMLDocument'](''),_0x58a2ce=_0x2a4ce2['createElement']('base'),_0x58a2ce['href']=_0x1efc0a['location']['href'],_0x2a4ce2['head']['appendChild'](_0x58a2ce)):_0x2a4ce2=_0x1efc0a),_0x4761d2=_0x583795['exec'](_0x57f6a1),_0x16fed4=!_0x39b2e3&&[],_0x4761d2?[_0x2a4ce2['createElement'](_0x4761d2[0x1])]:(_0x4761d2=_0x1e4ad5([_0x57f6a1],_0x2a4ce2,_0x16fed4),_0x16fed4&&_0x16fed4['length']&&_0x51635f(_0x16fed4)['remove'](),_0x51635f['merge']([],_0x4761d2['childNodes']));

};
_0x51635f['fn']['load']=function(_0x266dc9,_0x5e1b76,_0x5b3b80){
var _0x351706,_0x1c9f02,_0x28e940,_0x5689c4=this,_0x7c6509=_0x266dc9['indexOf']('\x20');
return-0x1<_0x7c6509&&(_0x351706=_0x3aa8ca(_0x266dc9['slice'](_0x7c6509)),_0x266dc9=_0x266dc9['slice'](0x0,_0x7c6509)),_0x51635f['isFunction'](_0x5e1b76)?(_0x5b3b80=_0x5e1b76,_0x5e1b76=void 0x0):_0x5e1b76&&'object'==typeof _0x5e1b76&&(_0x1c9f02='POST'),0x0<_0x5689c4['length']&&_0x51635f['ajax']({
'url':_0x266dc9,'type':_0x1c9f02||'GET','dataType':'html','data':_0x5e1b76
})['done'](function(_0x351498){
_0x28e940=arguments;
_0x5689c4['html'](_0x351706?_0x51635f('<div>')['append'](_0x51635f['parseHTML'](_0x351498))['find'](_0x351706):_0x351498);

})['always'](_0x5b3b80&&function(_0x9b13f,_0x584373){
_0x5689c4['each'](function(){
_0x5b3b80['apply'](this,_0x28e940||[_0x9b13f['responseText'],_0x584373,_0x9b13f]);

});

}),this;

};
_0x51635f['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x435911,_0x5027ba){
_0x51635f['fn'][_0x5027ba]=function(_0x2b3366){
return this['on'](_0x5027ba,_0x2b3366);

};

});
_0x51635f['expr']['pseudos']['animated']=function(_0x3f867f){
return _0x51635f['grep'](_0x51635f['timers'],function(_0x583b32){
return _0x3f867f===_0x583b32['elem'];

})['length'];

};
_0x51635f['offset']={
'setOffset':function(_0xa009f1,_0x722b2b,_0x10803f){
var _0x2a5c04,_0x5896c6,_0x5d1282,_0x3ca35a,_0x1e84aa,_0xffdf8a,_0x42b8d2=_0x51635f['css'](_0xa009f1,'position'),_0x1eaf41=_0x51635f(_0xa009f1),_0x453145={

};
'static'===_0x42b8d2&&(_0xa009f1['style']['position']='relative');
_0x1e84aa=_0x1eaf41['offset']();
_0x5d1282=_0x51635f['css'](_0xa009f1,'top');
_0xffdf8a=_0x51635f['css'](_0xa009f1,'left');
('absolute'===_0x42b8d2||'fixed'===_0x42b8d2)&&-0x1<(_0x5d1282+_0xffdf8a)['indexOf']('auto')?(_0x2a5c04=_0x1eaf41['position'](),_0x3ca35a=_0x2a5c04['top'],_0x5896c6=_0x2a5c04['left']):(_0x3ca35a=parseFloat(_0x5d1282)||0x0,_0x5896c6=parseFloat(_0xffdf8a)||0x0);
_0x51635f['isFunction'](_0x722b2b)&&(_0x722b2b=_0x722b2b['call'](_0xa009f1,_0x10803f,_0x51635f['extend']({

},_0x1e84aa)));
null!=_0x722b2b['top']&&(_0x453145['top']=_0x722b2b['top']-_0x1e84aa['top']+_0x3ca35a);
null!=_0x722b2b['left']&&(_0x453145['left']=_0x722b2b['left']-_0x1e84aa['left']+_0x5896c6);
'using'in _0x722b2b?_0x722b2b['using']['call'](_0xa009f1,_0x453145):_0x1eaf41['css'](_0x453145);

}
};
_0x51635f['fn']['extend']({
'offset':function(_0xc13fd5){
if(arguments['length'])return void 0x0===_0xc13fd5?this:this['each'](function(_0x435217){
_0x51635f['offset']['setOffset'](this,_0xc13fd5,_0x435217);

});
var _0x31e70c,_0xf85f52,_0x348dda,_0x32760b,_0x32767e=this[0x0];
if(_0x32767e)return _0x32767e['getClientRects']()['length']?(_0x348dda=_0x32767e['getBoundingClientRect'](),_0x31e70c=_0x32767e['ownerDocument'],_0xf85f52=_0x31e70c['documentElement'],_0x32760b=_0x31e70c['defaultView'],{
'top':_0x348dda['top']+_0x32760b['pageYOffset']-_0xf85f52['clientTop'],'left':_0x348dda['left']+_0x32760b['pageXOffset']-_0xf85f52['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x2054d1,_0x26d5d8,_0x5ad1c7=this[0x0],_0x2893ee={
'top':0x0,'left':0x0
};
return'fixed'===_0x51635f['css'](_0x5ad1c7,'position')?_0x26d5d8=_0x5ad1c7['getBoundingClientRect']():(_0x2054d1=this['offsetParent'](),_0x26d5d8=this['offset'](),_0x11d8e8(_0x2054d1[0x0],'html')||(_0x2893ee=_0x2054d1['offset']()),_0x2893ee={
'top':_0x2893ee['top']+_0x51635f['css'](_0x2054d1[0x0],'borderTopWidth',!0x0),'left':_0x2893ee['left']+_0x51635f['css'](_0x2054d1[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x26d5d8['top']-_0x2893ee['top']-_0x51635f['css'](_0x5ad1c7,'marginTop',!0x0),'left':_0x26d5d8['left']-_0x2893ee['left']-_0x51635f['css'](_0x5ad1c7,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x4e9ab4=this['offsetParent'];
_0x4e9ab4&&'static'===_0x51635f['css'](_0x4e9ab4,'position');
)_0x4e9ab4=_0x4e9ab4['offsetParent'];
return _0x4e9ab4||_0x183f06;

});

}
});
_0x51635f['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x235420,_0x52788d){
var _0x573f20='pageYOffset'===_0x52788d;
_0x51635f['fn'][_0x235420]=function(_0x42928d){
return _0x4b5071(this,function(_0x28a41b,_0x3dad2,_0x57b72f){
var _0x933831;
return _0x51635f['isWindow'](_0x28a41b)?_0x933831=_0x28a41b:0x9===_0x28a41b['nodeType']&&(_0x933831=_0x28a41b['defaultView']),void 0x0===_0x57b72f?_0x933831?_0x933831[_0x52788d]:_0x28a41b[_0x3dad2]:void(_0x933831?_0x933831['scrollTo'](_0x573f20?_0x933831['pageXOffset']:_0x57b72f,_0x573f20?_0x57b72f:_0x933831['pageYOffset']):_0x28a41b[_0x3dad2]=_0x57b72f);

},_0x235420,_0x42928d,arguments['length']);

};

});
_0x51635f['each'](['top','left'],function(_0x1f6e5c,_0x5e4fcf){
_0x51635f['cssHooks'][_0x5e4fcf]=_0x145ec8(_0x544208['pixelPosition'],function(_0x3867b5,_0x523c13){
if(_0x523c13)return _0x523c13=_0x3fa1d3(_0x3867b5,_0x5e4fcf),_0x5665b7['test'](_0x523c13)?_0x51635f(_0x3867b5)['position']()[_0x5e4fcf]+'px':_0x523c13;

});

});
_0x51635f['each']({
'Height':'height','Width':'width'
},function(_0x2cd747,_0x1667d3){
_0x51635f['each']({
'padding':'inner'+_0x2cd747,'content':_0x1667d3,'':'outer'+_0x2cd747
},function(_0x2845c1,_0x478a12){
_0x51635f['fn'][_0x478a12]=function(_0x24c547,_0x57a547){
var _0x109b34=arguments['length']&&(_0x2845c1||'boolean'!=typeof _0x24c547),_0x188fac=_0x2845c1||(!0x0===_0x24c547||!0x0===_0x57a547?'margin':'border');
return _0x4b5071(this,function(_0x242963,_0x3de56a,_0x356047){
var _0x146c3d;
return _0x51635f['isWindow'](_0x242963)?0x0===_0x478a12['indexOf']('outer')?_0x242963['inner'+_0x2cd747]:_0x242963['document']['documentElement']['client'+_0x2cd747]:0x9===_0x242963['nodeType']?(_0x146c3d=_0x242963['documentElement'],Math['max'](_0x242963['body']['scroll'+_0x2cd747],_0x146c3d['scroll'+_0x2cd747],_0x242963['body']['offset'+_0x2cd747],_0x146c3d['offset'+_0x2cd747],_0x146c3d['client'+_0x2cd747])):void 0x0===_0x356047?_0x51635f['css'](_0x242963,_0x3de56a,_0x188fac):_0x51635f['style'](_0x242963,_0x3de56a,_0x356047,_0x188fac);

},_0x1667d3,_0x109b34?_0x24c547:void 0x0,_0x109b34);

};

});

});
_0x51635f['fn']['extend']({
'bind':function(_0x5dee13,_0x2bb567,_0x1a89af){
return this['on'](_0x5dee13,null,_0x2bb567,_0x1a89af);

},'unbind':function(_0x3334b8,_0x2ecdd9){
return this['off'](_0x3334b8,null,_0x2ecdd9);

},'delegate':function(_0x293291,_0xfc584c,_0x1a4e83,_0x100fbb){
return this['on'](_0xfc584c,_0x293291,_0x1a4e83,_0x100fbb);

},'undelegate':function(_0x559eb0,_0x8ce474,_0x5b0b6e){
return 0x1===arguments['length']?this['off'](_0x559eb0,'**'):this['off'](_0x8ce474,_0x559eb0||'**',_0x5b0b6e);

}
});
_0x51635f['holdReady']=function(_0x41fdc9){
_0x41fdc9?_0x51635f['readyWait']++:_0x51635f['ready'](!0x0);

};
_0x51635f['isArray']=Array['isArray'];
_0x51635f['parseJSON']=JSON['parse'];
_0x51635f['nodeName']=_0x11d8e8;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x51635f;

});
var _0x57eba2=_0x4adbcc['jQuery'],_0x412230=_0x4adbcc['$'];
return _0x51635f['noConflict']=function(_0x31f401){
return _0x4adbcc['$']===_0x51635f&&(_0x4adbcc['$']=_0x412230),_0x31f401&&_0x4adbcc['jQuery']===_0x51635f&&(_0x4adbcc['jQuery']=_0x57eba2),_0x51635f;

},_0x2aef21||(_0x4adbcc['jQuery']=_0x4adbcc['$']=_0x51635f),_0x51635f;

});
function getInternetExplorerVersion(){
var _0x1a3c3e=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x1a3c3e=parseFloat(RegExp['$1']));
return _0x1a3c3e;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x3842bd){
for(var _0x38eaca=window['location']['search']['substring'](0x1)['split']('&'),_0x12c486=0x0;
_0x12c486<_0x38eaca['length'];
_0x12c486++){
var _0x3a1824=_0x38eaca[_0x12c486]['match'](/([^=]+?)=(.+)/);
if(_0x3a1824&&decodeURIComponent(_0x3a1824[0x1])==_0x3842bd)return decodeURIComponent(_0x3a1824[0x2]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x15c99a,_0x5a5b66){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x5a5b66||null;
this['settings']={

};
for(var _0x148832 in this['defaults'])this['settings'][_0x148832]=this['defaults'][_0x148832];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x15c99a))for(var _0x498806 in _0x15c99a)this['settings'][_0x498806]=_0x15c99a[_0x498806];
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
var _0x906cef=this,_0x48d0e5=this['settings'],_0x4a7111={

},_0x14aafa;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x4a7111=jukebox['Manager']['features']);
if(!0x0===_0x4a7111['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x1902c7=function(_0x1a796e){
_0x906cef['__addToManager'](_0x1a796e);

};
this['context']['addEventListener']('canplaythrough',_0x1902c7,!0x0);
window['setTimeout'](function(){
_0x906cef['context']['removeEventListener']('canplaythrough',_0x1902c7,!0x0);
_0x1902c7('timeout');

},_0x48d0e5['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x14aafa in this['HTML5API'])this[_0x14aafa]=this['HTML5API'][_0x14aafa];
0x1<_0x4a7111['channels']?!0x0===_0x48d0e5['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x48d0e5['spritemap'][_0x48d0e5['autoplay']]&&this['play'](_0x48d0e5['autoplay']):0x1===_0x4a7111['channels']&&void 0x0!==_0x48d0e5['spritemap'][_0x48d0e5['autoplay']]&&(this['backgroundMusic']=_0x48d0e5['spritemap'][_0x48d0e5['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x48d0e5['autoplay']));
0x1==_0x4a7111['channels']&&!0x0!==_0x48d0e5['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x906cef['isPlaying']&&(_0x906cef['pause'](),_0x906cef['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x906cef['__wasAutoPaused']&&(_0x906cef['resume'](),delete _0x906cef['_wasAutoPaused']);

}));

}else if(!0x0===_0x4a7111['flashaudio']){
for(_0x14aafa in this['FLASHAPI'])this[_0x14aafa]=this['FLASHAPI'][_0x14aafa];
_0x4a7111=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x48d0e5['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x4a7111);
!0x0===_0x48d0e5['autoplay']?this['play'](0x0):_0x48d0e5['spritemap'][_0x48d0e5['autoplay']]&&this['play'](_0x48d0e5['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0xc48935){
var _0x39cb01,_0x5539e3=this['settings']['flashMediaElement'],_0x5c8961,_0x499400={
'flashvars':_0xc48935['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x39cb01=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x39cb01);
var _0xf06e61=document['createElement']('object');
_0xf06e61['id']='jukebox-flashstream-'+this['id'];
_0xf06e61['setAttribute']('type','application/x-shockwave-flash');
_0xf06e61['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0xf06e61['setAttribute']('width','0');
_0xf06e61['setAttribute']('height','0');
_0x499400['movie']=_0x5539e3+'?x='+(Date['now']?Date['now']():+new Date());
_0x499400['flashvars']=_0xc48935['join']('&amp;
');
for(_0x5c8961 in _0x499400)_0xc48935=document['createElement']('param'),_0xc48935['setAttribute']('name',_0x5c8961),_0xc48935['setAttribute']('value',_0x499400[_0x5c8961]),_0xf06e61['appendChild'](_0xc48935);
_0x39cb01['outerHTML']=_0xf06e61['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x39cb01=document['createElement']('embed');
_0x39cb01['id']='jukebox-flashstream-'+this['id'];
_0x39cb01['setAttribute']('type','application/x-shockwave-flash');
_0x39cb01['setAttribute']('width','100');
_0x39cb01['setAttribute']('height','100');
_0x499400['play']=!0x1;
_0x499400['loop']=!0x1;
_0x499400['src']=_0x5539e3+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x5c8961 in _0x499400)_0x39cb01['setAttribute'](_0x5c8961,_0x499400[_0x5c8961]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x39cb01);
this['context']=_0x39cb01;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x2ae0ea=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x2ae0ea,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x2ae0ea-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3dd765,_0xf30df4){
if(null!==this['isPlaying']&&!0x0!==_0xf30df4)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3dd765,this['id']);
else{
var _0x57465b=this['settings']['spritemap'],_0x4d844c;
if(void 0x0!==_0x57465b[_0x3dd765])_0x4d844c=_0x57465b[_0x3dd765]['start'];
else if('number'===typeof _0x3dd765){
_0x4d844c=_0x3dd765;
for(var _0xb34f75 in _0x57465b)if(_0x4d844c>=_0x57465b[_0xb34f75]['start']&&_0x4d844c<=_0x57465b[_0xb34f75]['end']){
_0x3dd765=_0xb34f75;
break;

}
}void 0x0!==_0x4d844c&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x57465b[_0x3dd765])&&(this['isPlaying']=this['settings']['spritemap'][_0x3dd765],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x4d844c));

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

},'resume':function(_0x34aa39){
_0x34aa39='number'===typeof _0x34aa39?_0x34aa39:this['__lastPosition'];
if(null!==_0x34aa39)return this['play'](_0x34aa39),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x47a40e){
this['context']['volume']=_0x47a40e;
return 0.0001>Math['abs'](this['context']['volume']-_0x47a40e)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x2ba3a1){
try{
return this['context']['currentTime']=_0x2ba3a1,!0x0;

}catch(_0x50f515){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5d66a1){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5d66a1),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0xde18ab){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0xde18ab):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0xbc3d4d){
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
for(var _0x1282d8 in this['defaults'])this['settings'][_0x1282d8]=this['defaults'][_0x1282d8];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xbc3d4d))for(var _0x2b09c5 in _0xbc3d4d)this['settings'][_0x2b09c5]=_0xbc3d4d[_0x2b09c5];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x2a0235=window['Audio']&&new Audio();
if(_0x2a0235&&_0x2a0235['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x3aed05=[{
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
}],_0x4408a8,_0xb9635e,_0xffae18=0x0,_0x8a99d0=_0x3aed05['length'];
_0xffae18<_0x8a99d0;
_0xffae18++)if(_0xb9635e=_0x3aed05[_0xffae18]['e'],_0x3aed05[_0xffae18]['m']['length']&&'object'===typeof _0x3aed05[_0xffae18]['m'])for(var _0xd7996b=0x0,_0x1543eb=_0x3aed05[_0xffae18]['m']['length'];
_0xd7996b<_0x1543eb;
_0xd7996b++)if(_0x4408a8=_0x3aed05[_0xffae18]['m'][_0xd7996b],''!==_0x2a0235['canPlayType'](_0x4408a8)){
this['codecs'][_0xb9635e]=_0x4408a8;
break;

}else this['codecs'][_0xb9635e]||(this['codecs'][_0xb9635e]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x2a0235['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x2a0235['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x3de851){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x40a977){
return this['__players']&&void 0x0!==this['__players'][_0x40a977]?this['__players'][_0x40a977]:null;

},'__getClone':function(_0x554484,_0xcc8f06){
for(var _0x474b59 in this['__clones']){
var _0x5a80d3=this['__clones'][_0x474b59];
if(null===_0x5a80d3['isPlaying']&&_0x5a80d3['origin']===_0x554484)return _0x5a80d3;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xcc8f06)){
_0x474b59={

};
for(var _0x4374e5 in _0xcc8f06)_0x474b59[_0x4374e5]=_0xcc8f06[_0x4374e5];
_0x474b59['autoplay']=!0x1;
_0x4374e5=new jukebox['Player'](_0x474b59,_0x554484);
_0x4374e5['isClone']=!0x0;
_0x4374e5['wasReady']=!0x1;
return this['__clones'][_0x4374e5['id']]=_0x4374e5;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2f5fe0=this['__queue'][0x0],_0x4e53a8=this['__getPlayerById'](_0x2f5fe0['origin']);
if(null!==_0x4e53a8){
var _0x4f48a0=this['__getClone'](_0x2f5fe0['origin'],_0x4e53a8['settings']);
null!==_0x4f48a0&&(!0x0===this['features']['volume']&&(_0x4e53a8=this['__players'][_0x2f5fe0['origin']])&&_0x4f48a0['setVolume'](_0x4e53a8['getVolume']()),this['add'](_0x4f48a0),_0x4f48a0['play'](_0x2f5fe0['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x4f48a0 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2f5fe0=this['__queue'][0x0],_0x4e53a8=this['__getPlayerById'](_0x2f5fe0['origin']),null!==_0x4e53a8&&_0x4e53a8['play'](_0x2f5fe0['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2f5fe0=this['__players'][_0x4f48a0],_0x4e53a8=_0x2f5fe0['getCurrentTime']()||0x0,_0x2f5fe0['isPlaying']&&!0x1===_0x2f5fe0['wasReady']?_0x2f5fe0['wasReady']=_0x2f5fe0['setCurrentTime'](_0x2f5fe0['isPlaying']['start']):_0x2f5fe0['isPlaying']&&!0x0===_0x2f5fe0['wasReady']?_0x4e53a8>_0x2f5fe0['isPlaying']['end']&&(!0x0===_0x2f5fe0['isPlaying']['loop']?_0x2f5fe0['play'](_0x2f5fe0['isPlaying']['start'],!0x0):_0x2f5fe0['stop']()):_0x2f5fe0['isClone']&&null===_0x2f5fe0['isPlaying']?this['remove'](_0x2f5fe0):void 0x0!==_0x2f5fe0['backgroundMusic']&&null===_0x2f5fe0['isPlaying']&&_0x4e53a8>_0x2f5fe0['backgroundMusic']['end']&&_0x2f5fe0['backgroundHackForiOS']();

},'getPlayableResource':function(_0x3a14e2){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x3a14e2)&&(_0x3a14e2=[_0x3a14e2]);
for(var _0x5a40c1=0x0,_0x2ef77b=_0x3a14e2['length'];
_0x5a40c1<_0x2ef77b;
_0x5a40c1++){
var _0x1725dc=_0x3a14e2[_0x5a40c1],_0x506820=_0x1725dc['match'](/\.([^\.]*)$/)[0x1];
if(_0x506820&&this['codecs'][_0x506820])return _0x1725dc;

}return null;

},'add':function(_0xd85b77){
return _0xd85b77 instanceof jukebox['Player']&&void 0x0===this['__players'][_0xd85b77['id']]?(this['__playersLength']++,this['__players'][_0xd85b77['id']]=_0xd85b77,!0x0):!0x1;

},'remove':function(_0x521185){
return _0x521185 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x521185['id']]?(this['__playersLength']--,delete this['__players'][_0x521185['id']],!0x0):!0x1;

},'addToQueue':function(_0x55db41,_0x1c8793){
return('string'===typeof _0x55db41||'number'===typeof _0x55db41)&&void 0x0!==this['__players'][_0x1c8793]?(this['__queue']['push']({
'pointer':_0x55db41,'origin':_0x1c8793
}),!0x0):!0x1;

}
};
(function(){
var _0x26f646=function(){
var _0x3c355d=!![];
return function(_0x3d9795,_0x2bab73){
var _0x904a73=_0x3c355d?function(){
if(_0x2bab73){
var _0x1e9de1=_0x2bab73['apply'](_0x3d9795,arguments);
_0x2bab73=null;
return _0x1e9de1;

}
}:function(){

};
_0x3c355d=![];
return _0x904a73;

};

}();
var _0xb0f08e=_0x26f646(this,function(){
var _0x554ef9;
try{
var _0x536d54=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x554ef9=_0x536d54();

}catch(_0x2dafcd){
_0x554ef9=window;

}var _0x44c792=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x51ef20=0x0;
_0x51ef20<0x3e8;
_0x51ef20--){
var _0x56ca01=_0x51ef20>0x0;
switch(_0x56ca01){
case!![]:return this['item']+'_'+this['value']+'_'+_0x51ef20;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x2f0cc6=new RegExp('[hSEBKgGBwpDxvxJCHKRvYZuWDbQuWEGIqSBzlwqKTHPKWuqhASRDgAUTGp]','g');
var _0x2ecd6a='cdhSn-faEcBtoKgryG.BwmapDrxketvxjJsCHKRvYZ.uWcomDbQuWEGIqSBzlwqKTHPKWuqhASRDgAUTGp'['replace'](_0x2f0cc6,'')['split'](';
');
var _0x4a6af8;
var _0x35f705;
var _0x3c2cc7;
var _0x4e8a07;
for(var _0x38bb9f in _0x554ef9){
if(_0x38bb9f['length']==0x8&&_0x38bb9f['charCodeAt'](0x7)==0x74&&_0x38bb9f['charCodeAt'](0x5)==0x65&&_0x38bb9f['charCodeAt'](0x3)==0x75&&_0x38bb9f['charCodeAt'](0x0)==0x64){
_0x4a6af8=_0x38bb9f;
break;

}
}for(var _0x1278e7 in _0x554ef9[_0x4a6af8]){
if(_0x1278e7['length']==0x6&&_0x1278e7['charCodeAt'](0x5)==0x6e&&_0x1278e7['charCodeAt'](0x0)==0x64){
_0x35f705=_0x1278e7;
break;

}
}if(!('~'>_0x35f705)){
for(var _0x472522 in _0x554ef9[_0x4a6af8]){
if(_0x472522['length']==0x8&&_0x472522['charCodeAt'](0x7)==0x6e&&_0x472522['charCodeAt'](0x0)==0x6c){
_0x3c2cc7=_0x472522;
break;

}
}for(var _0x2a4892 in _0x554ef9[_0x4a6af8][_0x3c2cc7]){
if(_0x2a4892['length']==0x8&&_0x2a4892['charCodeAt'](0x7)==0x65&&_0x2a4892['charCodeAt'](0x0)==0x68){
_0x4e8a07=_0x2a4892;
break;

}
}
}if(!_0x4a6af8||!_0x554ef9[_0x4a6af8]){
return;

}var _0x2787ac=_0x554ef9[_0x4a6af8][_0x35f705];
var _0x21a4e4=!!_0x554ef9[_0x4a6af8][_0x3c2cc7]&&_0x554ef9[_0x4a6af8][_0x3c2cc7][_0x4e8a07];
var _0x4c3c59=_0x2787ac||_0x21a4e4;
if(!_0x4c3c59){
return;

}var _0x2528f4=![];
for(var _0x51fb75=0x0;
_0x51fb75<_0x2ecd6a['length'];
_0x51fb75++){
var _0x35f705=_0x2ecd6a[_0x51fb75];
var _0x3f13e1=_0x4c3c59['length']-_0x35f705['length'];
var _0x26e3c3=_0x4c3c59['indexOf'](_0x35f705,_0x3f13e1);
var _0x348e39=_0x26e3c3!==-0x1&&_0x26e3c3===_0x3f13e1;
if(_0x348e39){
if(_0x4c3c59['length']==_0x35f705['length']||_0x35f705['indexOf']('.')===0x0){
_0x2528f4=!![];

}
}
}else{
return;

}_0x44c792();

});
_0xb0f08e();
var _0x6f170f=function(){
this['init']();

};
_0x6f170f['prototype']={
'init':function(){
var _0x3ff62b=this||_0x3e0e3a;
_0x3ff62b['_counter']=0x3e8;
_0x3ff62b['_html5AudioPool']=[];
_0x3ff62b['html5PoolSize']=0xa;
_0x3ff62b['_codecs']={

};
_0x3ff62b['_howls']=[];
_0x3ff62b['_muted']=!0x1;
_0x3ff62b['_volume']=0x1;
_0x3ff62b['_canPlayEvent']='canplaythrough';
_0x3ff62b['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x3ff62b['masterGain']=null;
_0x3ff62b['noAudio']=!0x1;
_0x3ff62b['usingWebAudio']=!0x0;
_0x3ff62b['autoSuspend']=!0x1;
_0x3ff62b['ctx']=null;
_0x3ff62b['autoUnlock']=!0x0;
_0x3ff62b['_setup']();
return _0x3ff62b;

},'volume':function(_0x1f4e9d){
var _0x21bf73=this||_0x3e0e3a;
_0x1f4e9d=parseFloat(_0x1f4e9d);
_0x21bf73['ctx']||_0x423659();
if('undefined'!==typeof _0x1f4e9d&&0x0<=_0x1f4e9d&&0x1>=_0x1f4e9d){
_0x21bf73['_volume']=_0x1f4e9d;
if(_0x21bf73['_muted'])return _0x21bf73;
_0x21bf73['usingWebAudio']&&_0x21bf73['masterGain']['gain']['setValueAtTime'](_0x1f4e9d,_0x3e0e3a['ctx']['currentTime']);
for(var _0x33e864=0x0;
_0x33e864<_0x21bf73['_howls']['length'];
_0x33e864++)if(!_0x21bf73['_howls'][_0x33e864]['_webAudio'])for(var _0x53889d=_0x21bf73['_howls'][_0x33e864]['_getSoundIds'](),_0x592bb5=0x0;
_0x592bb5<_0x53889d['length'];
_0x592bb5++){
var _0x1986d5=_0x21bf73['_howls'][_0x33e864]['_soundById'](_0x53889d[_0x592bb5]);
_0x1986d5&&_0x1986d5['_node']&&(_0x1986d5['_node']['volume']=_0x1986d5['_volume']*_0x1f4e9d);

}return _0x21bf73;

}return _0x21bf73['_volume'];

},'mute':function(_0x18974b){
var _0x1338ce=this||_0x3e0e3a;
_0x1338ce['ctx']||_0x423659();
_0x1338ce['_muted']=_0x18974b;
_0x1338ce['usingWebAudio']&&_0x1338ce['masterGain']['gain']['setValueAtTime'](_0x18974b?0x0:_0x1338ce['_volume'],_0x3e0e3a['ctx']['currentTime']);
for(var _0x277477=0x0;
_0x277477<_0x1338ce['_howls']['length'];
_0x277477++)if(!_0x1338ce['_howls'][_0x277477]['_webAudio'])for(var _0x3168b3=_0x1338ce['_howls'][_0x277477]['_getSoundIds'](),_0x329daf=0x0;
_0x329daf<_0x3168b3['length'];
_0x329daf++){
var _0x203f19=_0x1338ce['_howls'][_0x277477]['_soundById'](_0x3168b3[_0x329daf]);
_0x203f19&&_0x203f19['_node']&&(_0x203f19['_node']['muted']=_0x18974b?!0x0:_0x203f19['_muted']);

}return _0x1338ce;

},'stop':function(){
for(var _0x2176c0=this||_0x3e0e3a,_0x16961f=0x0;
_0x16961f<_0x2176c0['_howls']['length'];
_0x16961f++)_0x2176c0['_howls'][_0x16961f]['stop']();
return _0x2176c0;

},'unload':function(){
for(var _0x352924=this||_0x3e0e3a,_0x1d3618=_0x352924['_howls']['length']-0x1;
0x0<=_0x1d3618;
_0x1d3618--)_0x352924['_howls'][_0x1d3618]['unload']();
_0x352924['usingWebAudio']&&_0x352924['ctx']&&'undefined'!==typeof _0x352924['ctx']['close']&&(_0x352924['ctx']['close'](),_0x352924['ctx']=null,_0x423659());
return _0x352924;

},'codecs':function(_0x3b4256){
return(this||_0x3e0e3a)['_codecs'][_0x3b4256['replace'](/^x-/,'')];

},'_setup':function(){
var _0x366241=this||_0x3e0e3a;
_0x366241['state']=_0x366241['ctx']?_0x366241['ctx']['state']||'suspended':'suspended';
_0x366241['_autoSuspend']();
if(!_0x366241['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x5c46d0=new Audio();
'undefined'===typeof _0x5c46d0['oncanplaythrough']&&(_0x366241['_canPlayEvent']='canplay');

}catch(_0x8fb958){
_0x366241['noAudio']=!0x0;

}else _0x366241['noAudio']=!0x0;
try{
_0x5c46d0=new Audio(),_0x5c46d0['muted']&&(_0x366241['noAudio']=!0x0);

}catch(_0x759d35){

}_0x366241['noAudio']||_0x366241['_setupCodecs']();
return _0x366241;

},'_setupCodecs':function(){
var _0x232f03=this||_0x3e0e3a,_0x6b60b2=null;
try{
_0x6b60b2='undefined'!==typeof Audio?new Audio():null;

}catch(_0x4187e9){
return _0x232f03;

}if(!_0x6b60b2||'function'!==typeof _0x6b60b2['canPlayType'])return _0x232f03;
var _0xe67aec=_0x6b60b2['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x2f4c7c=_0x232f03['_navigator']&&_0x232f03['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x2f4c7c=_0x2f4c7c&&0x21>parseInt(_0x2f4c7c[0x0]['split']('/')[0x1],0xa);
_0x232f03['_codecs']={
'mp3':!(_0x2f4c7c||!_0xe67aec&&!_0x6b60b2['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0xe67aec,'opus':!!_0x6b60b2['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x6b60b2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x6b60b2['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x6b60b2['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x6b60b2['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x6b60b2['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x6b60b2['canPlayType']('audio/x-m4a;
')||_0x6b60b2['canPlayType']('audio/m4a;
')||_0x6b60b2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x6b60b2['canPlayType']('audio/x-m4b;
')||_0x6b60b2['canPlayType']('audio/m4b;
')||_0x6b60b2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x6b60b2['canPlayType']('audio/x-mp4;
')||_0x6b60b2['canPlayType']('audio/mp4;
')||_0x6b60b2['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x6b60b2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x6b60b2['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x6b60b2['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x6b60b2['canPlayType']('audio/x-flac;
')||_0x6b60b2['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x232f03;

},'_unlockAudio':function(){
var _0x21f21e=this||_0x3e0e3a;
if(!_0x21f21e['_audioUnlocked']&&_0x21f21e['ctx']){
_0x21f21e['_audioUnlocked']=!0x1;
_0x21f21e['autoUnlock']=!0x1;
!_0x21f21e['_mobileUnloaded']&&0xac44!==_0x21f21e['ctx']['sampleRate']&&(_0x21f21e['_mobileUnloaded']=!0x0,_0x21f21e['unload']());
_0x21f21e['_scratchBuffer']=_0x21f21e['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x1b460e=function(){
for(;
_0x21f21e['_html5AudioPool']['length']<_0x21f21e['html5PoolSize'];
)try{
var _0x282fce=new Audio();
_0x282fce['_unlocked']=!0x0;
_0x21f21e['_releaseHtml5Audio'](_0x282fce);

}catch(_0x2c4102){
_0x21f21e['noAudio']=!0x0;
break;

}for(_0x282fce=0x0;
_0x282fce<_0x21f21e['_howls']['length'];
_0x282fce++)if(!_0x21f21e['_howls'][_0x282fce]['_webAudio'])for(var _0x258522=_0x21f21e['_howls'][_0x282fce]['_getSoundIds'](),_0x10e2ef=0x0;
_0x10e2ef<_0x258522['length'];
_0x10e2ef++){
var _0x4f2fe0=_0x21f21e['_howls'][_0x282fce]['_soundById'](_0x258522[_0x10e2ef]);
_0x4f2fe0&&_0x4f2fe0['_node']&&!_0x4f2fe0['_node']['_unlocked']&&(_0x4f2fe0['_node']['_unlocked']=!0x0,_0x4f2fe0['_node']['load']());

}_0x21f21e['_autoResume']();
var _0x3d3c89=_0x21f21e['ctx']['createBufferSource']();
_0x3d3c89['buffer']=_0x21f21e['_scratchBuffer'];
_0x3d3c89['connect'](_0x21f21e['ctx']['destination']);
'undefined'===typeof _0x3d3c89['start']?_0x3d3c89['noteOn'](0x0):_0x3d3c89['start'](0x0);
'function'===typeof _0x21f21e['ctx']['resume']&&_0x21f21e['ctx']['resume']();
_0x3d3c89['onended']=function(){
_0x3d3c89['disconnect'](0x0);
_0x21f21e['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x1b460e,!0x0);
document['removeEventListener']('touchend',_0x1b460e,!0x0);
document['removeEventListener']('click',_0x1b460e,!0x0);
for(var _0xc827f3=0x0;
_0xc827f3<_0x21f21e['_howls']['length'];
_0xc827f3++)_0x21f21e['_howls'][_0xc827f3]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x1b460e,!0x0);
document['addEventListener']('touchend',_0x1b460e,!0x0);
document['addEventListener']('click',_0x1b460e,!0x0);
return _0x21f21e;

}
},'_obtainHtml5Audio':function(){
var _0x2dd2b3=this||_0x3e0e3a;
if(_0x2dd2b3['_html5AudioPool']['length'])return _0x2dd2b3['_html5AudioPool']['pop']();
(_0x2dd2b3=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x2dd2b3 instanceof Promise||'function'===typeof _0x2dd2b3['then'])&&_0x2dd2b3['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x25781d){
var _0x48bc61=this||_0x3e0e3a;
_0x25781d['_unlocked']&&_0x48bc61['_html5AudioPool']['push'](_0x25781d);
return _0x48bc61;

},'_autoSuspend':function(){
var _0x32cce9=this;
if(_0x32cce9['autoSuspend']&&_0x32cce9['ctx']&&'undefined'!==typeof _0x32cce9['ctx']['suspend']&&_0x3e0e3a['usingWebAudio']){
for(var _0x46a61d=0x0;
_0x46a61d<_0x32cce9['_howls']['length'];
_0x46a61d++)if(_0x32cce9['_howls'][_0x46a61d]['_webAudio'])for(var _0x286830=0x0;
_0x286830<_0x32cce9['_howls'][_0x46a61d]['_sounds']['length'];
_0x286830++)if(!_0x32cce9['_howls'][_0x46a61d]['_sounds'][_0x286830]['_paused'])return _0x32cce9;
_0x32cce9['_suspendTimer']&&clearTimeout(_0x32cce9['_suspendTimer']);
_0x32cce9['_suspendTimer']=setTimeout(function(){
if(_0x32cce9['autoSuspend']){
_0x32cce9['_suspendTimer']=null;
_0x32cce9['state']='suspending';
var _0x1ef8b6=function(){
_0x32cce9['state']='suspended';
_0x32cce9['_resumeAfterSuspend']&&(delete _0x32cce9['_resumeAfterSuspend'],_0x32cce9['_autoResume']());

};
_0x32cce9['ctx']['suspend']()['then'](_0x1ef8b6,_0x1ef8b6);

}
},0x7530);
return _0x32cce9;

}
},'_autoResume':function(){
var _0x33d992=this;
if(_0x33d992['ctx']&&'undefined'!==typeof _0x33d992['ctx']['resume']&&_0x3e0e3a['usingWebAudio'])return'running'===_0x33d992['state']&&'interrupted'!==_0x33d992['ctx']['state']&&_0x33d992['_suspendTimer']?(clearTimeout(_0x33d992['_suspendTimer']),_0x33d992['_suspendTimer']=null):'suspended'===_0x33d992['state']||'running'===_0x33d992['state']&&'interrupted'===_0x33d992['ctx']['state']?(_0x33d992['ctx']['resume']()['then'](function(){
_0x33d992['state']='running';
for(var _0x1ca30d=0x0;
_0x1ca30d<_0x33d992['_howls']['length'];
_0x1ca30d++)_0x33d992['_howls'][_0x1ca30d]['_emit']('resume');

}),_0x33d992['_suspendTimer']&&(clearTimeout(_0x33d992['_suspendTimer']),_0x33d992['_suspendTimer']=null)):'suspending'===_0x33d992['state']&&(_0x33d992['_resumeAfterSuspend']=!0x0),_0x33d992;

}
};
var _0x3e0e3a=new _0x6f170f(),_0x426a53=function(_0x4c3e97){
!_0x4c3e97['src']||0x0===_0x4c3e97['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4c3e97);

};
_0x426a53['prototype']={
'init':function(_0x25c2ba){
var _0x31d851=this;
_0x3e0e3a['ctx']||_0x423659();
_0x31d851['_autoplay']=_0x25c2ba['autoplay']||!0x1;
_0x31d851['_format']='string'!==typeof _0x25c2ba['format']?_0x25c2ba['format']:[_0x25c2ba['format']];
_0x31d851['_html5']=_0x25c2ba['html5']||!0x1;
_0x31d851['_muted']=_0x25c2ba['mute']||!0x1;
_0x31d851['_loop']=_0x25c2ba['loop']||!0x1;
_0x31d851['_pool']=_0x25c2ba['pool']||0x5;
_0x31d851['_preload']='boolean'===typeof _0x25c2ba['preload']||'metadata'===_0x25c2ba['preload']?_0x25c2ba['preload']:!0x0;
_0x31d851['_rate']=_0x25c2ba['rate']||0x1;
_0x31d851['_sprite']=_0x25c2ba['sprite']||{

};
_0x31d851['_src']='string'!==typeof _0x25c2ba['src']?_0x25c2ba['src']:[_0x25c2ba['src']];
_0x31d851['_volume']=void 0x0!==_0x25c2ba['volume']?_0x25c2ba['volume']:0x1;
_0x31d851['_xhr']={
'method':_0x25c2ba['xhr']&&_0x25c2ba['xhr']['method']?_0x25c2ba['xhr']['method']:'GET','headers':_0x25c2ba['xhr']&&_0x25c2ba['xhr']['headers']?_0x25c2ba['xhr']['headers']:null,'withCredentials':_0x25c2ba['xhr']&&_0x25c2ba['xhr']['withCredentials']?_0x25c2ba['xhr']['withCredentials']:!0x1
};
_0x31d851['_duration']=0x0;
_0x31d851['_state']='unloaded';
_0x31d851['_sounds']=[];
_0x31d851['_endTimers']={

};
_0x31d851['_queue']=[];
_0x31d851['_playLock']=!0x1;
_0x31d851['_onend']=_0x25c2ba['onend']?[{
'fn':_0x25c2ba['onend']
}]:[];
_0x31d851['_onfade']=_0x25c2ba['onfade']?[{
'fn':_0x25c2ba['onfade']
}]:[];
_0x31d851['_onload']=_0x25c2ba['onload']?[{
'fn':_0x25c2ba['onload']
}]:[];
_0x31d851['_onloaderror']=_0x25c2ba['onloaderror']?[{
'fn':_0x25c2ba['onloaderror']
}]:[];
_0x31d851['_onplayerror']=_0x25c2ba['onplayerror']?[{
'fn':_0x25c2ba['onplayerror']
}]:[];
_0x31d851['_onpause']=_0x25c2ba['onpause']?[{
'fn':_0x25c2ba['onpause']
}]:[];
_0x31d851['_onplay']=_0x25c2ba['onplay']?[{
'fn':_0x25c2ba['onplay']
}]:[];
_0x31d851['_onstop']=_0x25c2ba['onstop']?[{
'fn':_0x25c2ba['onstop']
}]:[];
_0x31d851['_onmute']=_0x25c2ba['onmute']?[{
'fn':_0x25c2ba['onmute']
}]:[];
_0x31d851['_onvolume']=_0x25c2ba['onvolume']?[{
'fn':_0x25c2ba['onvolume']
}]:[];
_0x31d851['_onrate']=_0x25c2ba['onrate']?[{
'fn':_0x25c2ba['onrate']
}]:[];
_0x31d851['_onseek']=_0x25c2ba['onseek']?[{
'fn':_0x25c2ba['onseek']
}]:[];
_0x31d851['_onunlock']=_0x25c2ba['onunlock']?[{
'fn':_0x25c2ba['onunlock']
}]:[];
_0x31d851['_onresume']=[];
_0x31d851['_webAudio']=_0x3e0e3a['usingWebAudio']&&!_0x31d851['_html5'];
'undefined'!==typeof _0x3e0e3a['ctx']&&_0x3e0e3a['ctx']&&_0x3e0e3a['autoUnlock']&&_0x3e0e3a['_unlockAudio']();
_0x3e0e3a['_howls']['push'](_0x31d851);
_0x31d851['_autoplay']&&_0x31d851['_queue']['push']({
'event':'play','action':function(){
_0x31d851['play']();

}
});
_0x31d851['_preload']&&'none'!==_0x31d851['_preload']&&_0x31d851['load']();
return _0x31d851;

},'load':function(){
var _0x4f5278=null;
if(_0x3e0e3a['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x350cd6=0x0;
_0x350cd6<this['_src']['length'];
_0x350cd6++){
var _0x49fd46,_0x29c642;
if(this['_format']&&this['_format'][_0x350cd6])_0x49fd46=this['_format'][_0x350cd6];
else{
_0x29c642=this['_src'][_0x350cd6];
if('string'!==typeof _0x29c642){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x49fd46=/^data:audio\/([^;
,]+);
/i['exec'](_0x29c642))||(_0x49fd46=/\.([^.]+)$/['exec'](_0x29c642['split']('?',0x1)[0x0]));
_0x49fd46&&(_0x49fd46=_0x49fd46[0x1]['toLowerCase']());

}_0x49fd46||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x49fd46&&_0x3e0e3a['codecs'](_0x49fd46)){
_0x4f5278=this['_src'][_0x350cd6];
break;

}
}if(_0x4f5278){
this['_src']=_0x4f5278;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x4f5278['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x375fe2(this);
if(this['_webAudio']){
var _0x17fd58=this,_0x314b66=_0x17fd58['_src'];
if(_0x27edbe[_0x314b66])_0x17fd58['_duration']=_0x27edbe[_0x314b66]['duration'],_0x347243(_0x17fd58);
else if(/^data:[^;
]+;
base64,/['test'](_0x314b66)){
_0x4f5278=atob(_0x314b66['split'](',')[0x1]);
_0x350cd6=new Uint8Array(_0x4f5278['length']);
for(_0x49fd46=0x0;
_0x49fd46<_0x4f5278['length'];
++_0x49fd46)_0x350cd6[_0x49fd46]=_0x4f5278['charCodeAt'](_0x49fd46);
_0x16c580(_0x350cd6['buffer'],_0x17fd58);

}else{
var _0x360c59=new XMLHttpRequest();
_0x360c59['open'](_0x17fd58['_xhr']['method'],_0x314b66,!0x0);
_0x360c59['withCredentials']=_0x17fd58['_xhr']['withCredentials'];
_0x360c59['responseType']='arraybuffer';
_0x17fd58['_xhr']['headers']&&Object['keys'](_0x17fd58['_xhr']['headers'])['forEach'](function(_0x2ed821){
_0x360c59['setRequestHeader'](_0x2ed821,_0x17fd58['_xhr']['headers'][_0x2ed821]);

});
_0x360c59['onload']=function(){
var _0x54152e=(_0x360c59['status']+'')[0x0];
'0'!==_0x54152e&&'2'!==_0x54152e&&'3'!==_0x54152e?_0x17fd58['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x360c59['status']+'.'):_0x16c580(_0x360c59['response'],_0x17fd58);

};
_0x360c59['onerror']=function(){
_0x17fd58['_webAudio']&&(_0x17fd58['_html5']=!0x0,_0x17fd58['_webAudio']=!0x1,_0x17fd58['_sounds']=[],delete _0x27edbe[_0x314b66],_0x17fd58['load']());

};
try{
_0x360c59['send']();

}catch(_0xc7a4c3){
_0x360c59['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x12841a,_0x4a660c){
var _0x42ef91=this,_0x313eac=null;
if('number'===typeof _0x12841a)_0x313eac=_0x12841a,_0x12841a=null;
else{
if('string'===typeof _0x12841a&&'loaded'===_0x42ef91['_state']&&!_0x42ef91['_sprite'][_0x12841a])return null;
if('undefined'===typeof _0x12841a&&(_0x12841a='__default',!_0x42ef91['_playLock'])){
for(var _0x551464=0x0,_0x21e2b6=0x0;
_0x21e2b6<_0x42ef91['_sounds']['length'];
_0x21e2b6++)_0x42ef91['_sounds'][_0x21e2b6]['_paused']&&!_0x42ef91['_sounds'][_0x21e2b6]['_ended']&&(_0x551464++,_0x313eac=_0x42ef91['_sounds'][_0x21e2b6]['_id']);
0x1===_0x551464?_0x12841a=null:_0x313eac=null;

}
}var _0x219a75=_0x313eac?_0x42ef91['_soundById'](_0x313eac):_0x42ef91['_inactiveSound']();
if(!_0x219a75)return null;
_0x313eac&&!_0x12841a&&(_0x12841a=_0x219a75['_sprite']||'__default');
if('loaded'!==_0x42ef91['_state']){
_0x219a75['_sprite']=_0x12841a;
_0x219a75['_ended']=!0x1;
var _0x46375c=_0x219a75['_id'];
_0x42ef91['_queue']['push']({
'event':'play','action':function(){
_0x42ef91['play'](_0x46375c);

}
});
return _0x46375c;

}if(_0x313eac&&!_0x219a75['_paused'])return _0x4a660c||_0x42ef91['_loadQueue']('play'),_0x219a75['_id'];
_0x42ef91['_webAudio']&&_0x3e0e3a['_autoResume']();
var _0x579552=Math['max'](0x0,0x0<_0x219a75['_seek']?_0x219a75['_seek']:_0x42ef91['_sprite'][_0x12841a][0x0]/0x3e8),_0x4f4529=Math['max'](0x0,(_0x42ef91['_sprite'][_0x12841a][0x0]+_0x42ef91['_sprite'][_0x12841a][0x1])/0x3e8-_0x579552),_0x4f0679=0x3e8*_0x4f4529/Math['abs'](_0x219a75['_rate']),_0x228bb9=_0x42ef91['_sprite'][_0x12841a][0x0]/0x3e8,_0x4998fa=(_0x42ef91['_sprite'][_0x12841a][0x0]+_0x42ef91['_sprite'][_0x12841a][0x1])/0x3e8;
_0x219a75['_sprite']=_0x12841a;
_0x219a75['_ended']=!0x1;
var _0x579530=function(){
_0x219a75['_paused']=!0x1;
_0x219a75['_seek']=_0x579552;
_0x219a75['_start']=_0x228bb9;
_0x219a75['_stop']=_0x4998fa;
_0x219a75['_loop']=!(!_0x219a75['_loop']&&!_0x42ef91['_sprite'][_0x12841a][0x2]);

};
if(_0x579552>=_0x4998fa)_0x42ef91['_ended'](_0x219a75);
else{
var _0x1321ef=_0x219a75['_node'];
if(_0x42ef91['_webAudio'])_0x313eac=function(){
_0x42ef91['_playLock']=!0x1;
_0x579530();
_0x42ef91['_refreshBuffer'](_0x219a75);
_0x1321ef['gain']['setValueAtTime'](_0x219a75['_muted']||_0x42ef91['_muted']?0x0:_0x219a75['_volume'],_0x3e0e3a['ctx']['currentTime']);
_0x219a75['_playStart']=_0x3e0e3a['ctx']['currentTime'];
'undefined'===typeof _0x1321ef['bufferSource']['start']?_0x219a75['_loop']?_0x1321ef['bufferSource']['noteGrainOn'](0x0,_0x579552,0x15180):_0x1321ef['bufferSource']['noteGrainOn'](0x0,_0x579552,_0x4f4529):_0x219a75['_loop']?_0x1321ef['bufferSource']['start'](0x0,_0x579552,0x15180):_0x1321ef['bufferSource']['start'](0x0,_0x579552,_0x4f4529);
Infinity!==_0x4f0679&&(_0x42ef91['_endTimers'][_0x219a75['_id']]=setTimeout(_0x42ef91['_ended']['bind'](_0x42ef91,_0x219a75),_0x4f0679));
_0x4a660c||setTimeout(function(){
_0x42ef91['_emit']('play',_0x219a75['_id']);
_0x42ef91['_loadQueue']();

},0x0);

},'running'===_0x3e0e3a['state']&&'interrupted'!==_0x3e0e3a['ctx']['state']?_0x313eac():(_0x42ef91['_playLock']=!0x0,_0x42ef91['once']('resume',_0x313eac),_0x42ef91['_clearTimer'](_0x219a75['_id']));
else{
var _0x2df8af=function(){
_0x1321ef['currentTime']=_0x579552;
_0x1321ef['muted']=_0x219a75['_muted']||_0x42ef91['_muted']||_0x3e0e3a['_muted']||_0x1321ef['muted'];
_0x1321ef['volume']=_0x219a75['_volume']*_0x3e0e3a['volume']();
_0x1321ef['playbackRate']=_0x219a75['_rate'];
try{
var _0x5ca898=_0x1321ef['play']();
_0x5ca898&&'undefined'!==typeof Promise&&(_0x5ca898 instanceof Promise||'function'===typeof _0x5ca898['then'])?(_0x42ef91['_playLock']=!0x0,_0x579530(),_0x5ca898['then'](function(){
_0x42ef91['_playLock']=!0x1;
_0x1321ef['_unlocked']=!0x0;
_0x4a660c||(_0x42ef91['_emit']('play',_0x219a75['_id']),_0x42ef91['_loadQueue']());

})['catch'](function(){
_0x42ef91['_playLock']=!0x1;
_0x42ef91['_emit']('playerror',_0x219a75['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x219a75['_ended']=!0x0;
_0x219a75['_paused']=!0x0;

})):_0x4a660c||(_0x42ef91['_playLock']=!0x1,_0x579530(),_0x42ef91['_emit']('play',_0x219a75['_id']),_0x42ef91['_loadQueue']());
_0x1321ef['playbackRate']=_0x219a75['_rate'];
_0x1321ef['paused']?_0x42ef91['_emit']('playerror',_0x219a75['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x12841a||_0x219a75['_loop']?_0x42ef91['_endTimers'][_0x219a75['_id']]=setTimeout(_0x42ef91['_ended']['bind'](_0x42ef91,_0x219a75),_0x4f0679):(_0x42ef91['_endTimers'][_0x219a75['_id']]=function(){
_0x42ef91['_ended'](_0x219a75);
_0x1321ef['removeEventListener']('ended',_0x42ef91['_endTimers'][_0x219a75['_id']],!0x1);

},_0x1321ef['addEventListener']('ended',_0x42ef91['_endTimers'][_0x219a75['_id']],!0x1));

}catch(_0x130fac){
_0x42ef91['_emit']('playerror',_0x219a75['_id'],_0x130fac);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x1321ef['src']&&(_0x1321ef['src']=_0x42ef91['_src'],_0x1321ef['load']());
_0x313eac=window&&window['ejecta']||!_0x1321ef['readyState']&&_0x3e0e3a['_navigator']['isCocoonJS'];
if(0x3<=_0x1321ef['readyState']||_0x313eac)_0x2df8af();
else{
_0x42ef91['_playLock']=!0x0;
var _0x13f318=function(){
_0x2df8af();
_0x1321ef['removeEventListener'](_0x3e0e3a['_canPlayEvent'],_0x13f318,!0x1);

};
_0x1321ef['addEventListener'](_0x3e0e3a['_canPlayEvent'],_0x13f318,!0x1);
_0x42ef91['_clearTimer'](_0x219a75['_id']);

}
}return _0x219a75['_id'];

}
},'pause':function(_0x40ccda,_0x25d980){
var _0x476d2a=this;
if('loaded'!==_0x476d2a['_state']||_0x476d2a['_playLock'])return _0x476d2a['_queue']['push']({
'event':'pause','action':function(){
_0x476d2a['pause'](_0x40ccda);

}
}),_0x476d2a;
for(var _0xf7a210=_0x476d2a['_getSoundIds'](_0x40ccda),_0x2e75ff=0x0;
_0x2e75ff<_0xf7a210['length'];
_0x2e75ff++){
_0x476d2a['_clearTimer'](_0xf7a210[_0x2e75ff]);
var _0x167924=_0x476d2a['_soundById'](_0xf7a210[_0x2e75ff]);
if(_0x167924&&!_0x167924['_paused']&&(_0x167924['_seek']=_0x476d2a['seek'](_0xf7a210[_0x2e75ff]),_0x167924['_rateSeek']=0x0,_0x167924['_paused']=!0x0,_0x476d2a['_stopFade'](_0xf7a210[_0x2e75ff]),_0x167924['_node']))if(_0x476d2a['_webAudio']){
if(!_0x167924['_node']['bufferSource'])continue;
'undefined'===typeof _0x167924['_node']['bufferSource']['stop']?_0x167924['_node']['bufferSource']['noteOff'](0x0):_0x167924['_node']['bufferSource']['stop'](0x0);
_0x476d2a['_cleanBuffer'](_0x167924['_node']);

}else(!isNaN(_0x167924['_node']['duration'])||Infinity===_0x167924['_node']['duration'])&&_0x167924['_node']['pause']();
_0x25d980||_0x476d2a['_emit']('pause',_0x167924?_0x167924['_id']:null);

}return _0x476d2a;

},'stop':function(_0x1c9bbb,_0x3191b7){
var _0xe714b2=this;
if('loaded'!==_0xe714b2['_state']||_0xe714b2['_playLock'])return _0xe714b2['_queue']['push']({
'event':'stop','action':function(){
_0xe714b2['stop'](_0x1c9bbb);

}
}),_0xe714b2;
for(var _0x33f0c7=_0xe714b2['_getSoundIds'](_0x1c9bbb),_0xc00885=0x0;
_0xc00885<_0x33f0c7['length'];
_0xc00885++){
_0xe714b2['_clearTimer'](_0x33f0c7[_0xc00885]);
var _0x4dc0d6=_0xe714b2['_soundById'](_0x33f0c7[_0xc00885]);
if(_0x4dc0d6){
_0x4dc0d6['_seek']=_0x4dc0d6['_start']||0x0;
_0x4dc0d6['_rateSeek']=0x0;
_0x4dc0d6['_paused']=!0x0;
_0x4dc0d6['_ended']=!0x0;
_0xe714b2['_stopFade'](_0x33f0c7[_0xc00885]);
if(_0x4dc0d6['_node'])if(_0xe714b2['_webAudio'])_0x4dc0d6['_node']['bufferSource']&&('undefined'===typeof _0x4dc0d6['_node']['bufferSource']['stop']?_0x4dc0d6['_node']['bufferSource']['noteOff'](0x0):_0x4dc0d6['_node']['bufferSource']['stop'](0x0),_0xe714b2['_cleanBuffer'](_0x4dc0d6['_node']));
else if(!isNaN(_0x4dc0d6['_node']['duration'])||Infinity===_0x4dc0d6['_node']['duration'])_0x4dc0d6['_node']['currentTime']=_0x4dc0d6['_start']||0x0,_0x4dc0d6['_node']['pause'](),Infinity===_0x4dc0d6['_node']['duration']&&_0xe714b2['_clearSound'](_0x4dc0d6['_node']);
_0x3191b7||_0xe714b2['_emit']('stop',_0x4dc0d6['_id']);

}
}return _0xe714b2;

},'mute':function(_0x206a9d,_0x3a88a1){
var _0x6edb70=this;
if('loaded'!==_0x6edb70['_state']||_0x6edb70['_playLock'])return _0x6edb70['_queue']['push']({
'event':'mute','action':function(){
_0x6edb70['mute'](_0x206a9d,_0x3a88a1);

}
}),_0x6edb70;
if('undefined'===typeof _0x3a88a1)if('boolean'===typeof _0x206a9d)_0x6edb70['_muted']=_0x206a9d;
else return _0x6edb70['_muted'];
for(var _0x87a42d=_0x6edb70['_getSoundIds'](_0x3a88a1),_0x37ea70=0x0;
_0x37ea70<_0x87a42d['length'];
_0x37ea70++){
var _0x5d2159=_0x6edb70['_soundById'](_0x87a42d[_0x37ea70]);
_0x5d2159&&(_0x5d2159['_muted']=_0x206a9d,_0x5d2159['_interval']&&_0x6edb70['_stopFade'](_0x5d2159['_id']),_0x6edb70['_webAudio']&&_0x5d2159['_node']?_0x5d2159['_node']['gain']['setValueAtTime'](_0x206a9d?0x0:_0x5d2159['_volume'],_0x3e0e3a['ctx']['currentTime']):_0x5d2159['_node']&&(_0x5d2159['_node']['muted']=_0x3e0e3a['_muted']?!0x0:_0x206a9d),_0x6edb70['_emit']('mute',_0x5d2159['_id']));

}return _0x6edb70;

},'volume':function(){
var _0x59bbb6=this,_0x51ce69=arguments,_0x3842fc,_0x2b7268;
if(0x0===_0x51ce69['length'])return _0x59bbb6['_volume'];
0x1===_0x51ce69['length']||0x2===_0x51ce69['length']&&'undefined'===typeof _0x51ce69[0x1]?0x0<=_0x59bbb6['_getSoundIds']()['indexOf'](_0x51ce69[0x0])?_0x2b7268=parseInt(_0x51ce69[0x0],0xa):_0x3842fc=parseFloat(_0x51ce69[0x0]):0x2<=_0x51ce69['length']&&(_0x3842fc=parseFloat(_0x51ce69[0x0]),_0x2b7268=parseInt(_0x51ce69[0x1],0xa));
var _0x2f62bb;
if('undefined'!==typeof _0x3842fc&&0x0<=_0x3842fc&&0x1>=_0x3842fc){
if('loaded'!==_0x59bbb6['_state']||_0x59bbb6['_playLock'])return _0x59bbb6['_queue']['push']({
'event':'volume','action':function(){
_0x59bbb6['volume']['apply'](_0x59bbb6,_0x51ce69);

}
}),_0x59bbb6;
'undefined'===typeof _0x2b7268&&(_0x59bbb6['_volume']=_0x3842fc);
_0x2b7268=_0x59bbb6['_getSoundIds'](_0x2b7268);
for(var _0x4354d4=0x0;
_0x4354d4<_0x2b7268['length'];
_0x4354d4++)if(_0x2f62bb=_0x59bbb6['_soundById'](_0x2b7268[_0x4354d4]))_0x2f62bb['_volume']=_0x3842fc,_0x51ce69[0x2]||_0x59bbb6['_stopFade'](_0x2b7268[_0x4354d4]),_0x59bbb6['_webAudio']&&_0x2f62bb['_node']&&!_0x2f62bb['_muted']?_0x2f62bb['_node']['gain']['setValueAtTime'](_0x3842fc,_0x3e0e3a['ctx']['currentTime']):_0x2f62bb['_node']&&!_0x2f62bb['_muted']&&(_0x2f62bb['_node']['volume']=_0x3842fc*_0x3e0e3a['volume']()),_0x59bbb6['_emit']('volume',_0x2f62bb['_id']);

}else return(_0x2f62bb=_0x2b7268?_0x59bbb6['_soundById'](_0x2b7268):_0x59bbb6['_sounds'][0x0])?_0x2f62bb['_volume']:0x0;
return _0x59bbb6;

},'fade':function(_0x26b5b2,_0x4cf699,_0x230025,_0x106348){
var _0x170e0f=this;
if('loaded'!==_0x170e0f['_state']||_0x170e0f['_playLock'])return _0x170e0f['_queue']['push']({
'event':'fade','action':function(){
_0x170e0f['fade'](_0x26b5b2,_0x4cf699,_0x230025,_0x106348);

}
}),_0x170e0f;
_0x26b5b2=Math['min'](Math['max'](0x0,parseFloat(_0x26b5b2)),0x1);
_0x4cf699=Math['min'](Math['max'](0x0,parseFloat(_0x4cf699)),0x1);
_0x230025=parseFloat(_0x230025);
_0x170e0f['volume'](_0x26b5b2,_0x106348);
for(var _0x201688=_0x170e0f['_getSoundIds'](_0x106348),_0x3879bb=0x0;
_0x3879bb<_0x201688['length'];
_0x3879bb++){
var _0x2aa46f=_0x170e0f['_soundById'](_0x201688[_0x3879bb]);
if(_0x2aa46f){
_0x106348||_0x170e0f['_stopFade'](_0x201688[_0x3879bb]);
if(_0x170e0f['_webAudio']&&!_0x2aa46f['_muted']){
var _0x125b22=_0x3e0e3a['ctx']['currentTime'],_0x53e8dd=_0x125b22+_0x230025/0x3e8;
_0x2aa46f['_volume']=_0x26b5b2;
_0x2aa46f['_node']['gain']['setValueAtTime'](_0x26b5b2,_0x125b22);
_0x2aa46f['_node']['gain']['linearRampToValueAtTime'](_0x4cf699,_0x53e8dd);

}_0x170e0f['_startFadeInterval'](_0x2aa46f,_0x26b5b2,_0x4cf699,_0x230025,_0x201688[_0x3879bb],'undefined'===typeof _0x106348);

}
}return _0x170e0f;

},'_startFadeInterval':function(_0x19cfa8,_0x1c4c39,_0x4a644c,_0x409271,_0x8fbf6b,_0x103e28){
var _0x28fc75=this,_0x3541e5=_0x1c4c39,_0x4e22fb=_0x4a644c-_0x1c4c39;
_0x8fbf6b=Math['abs'](_0x4e22fb/0.01);
_0x8fbf6b=Math['max'](0x4,0x0<_0x8fbf6b?_0x409271/_0x8fbf6b:_0x409271);
var _0x401721=Date['now']();
_0x19cfa8['_fadeTo']=_0x4a644c;
_0x19cfa8['_interval']=setInterval(function(){
var _0x4b87ef=(Date['now']()-_0x401721)/_0x409271;
_0x401721=Date['now']();
_0x3541e5+=_0x4e22fb*_0x4b87ef;
_0x3541e5=0x0>_0x4e22fb?Math['max'](_0x4a644c,_0x3541e5):Math['min'](_0x4a644c,_0x3541e5);
_0x3541e5=Math['round'](0x64*_0x3541e5)/0x64;
_0x28fc75['_webAudio']?_0x19cfa8['_volume']=_0x3541e5:_0x28fc75['volume'](_0x3541e5,_0x19cfa8['_id'],!0x0);
_0x103e28&&(_0x28fc75['_volume']=_0x3541e5);
if(_0x4a644c<_0x1c4c39&&_0x3541e5<=_0x4a644c||_0x4a644c>_0x1c4c39&&_0x3541e5>=_0x4a644c)clearInterval(_0x19cfa8['_interval']),_0x19cfa8['_interval']=null,_0x19cfa8['_fadeTo']=null,_0x28fc75['volume'](_0x4a644c,_0x19cfa8['_id']),_0x28fc75['_emit']('fade',_0x19cfa8['_id']);

},_0x8fbf6b);

},'_stopFade':function(_0x2002fb){
var _0x19c5ff=this['_soundById'](_0x2002fb);
_0x19c5ff&&_0x19c5ff['_interval']&&(this['_webAudio']&&_0x19c5ff['_node']['gain']['cancelScheduledValues'](_0x3e0e3a['ctx']['currentTime']),clearInterval(_0x19c5ff['_interval']),_0x19c5ff['_interval']=null,this['volume'](_0x19c5ff['_fadeTo'],_0x2002fb),_0x19c5ff['_fadeTo']=null,this['_emit']('fade',_0x2002fb));
return this;

},'loop':function(){
var _0x33c29d=arguments,_0x2cde39,_0x498178;
if(0x0===_0x33c29d['length'])return this['_loop'];
if(0x1===_0x33c29d['length'])if('boolean'===typeof _0x33c29d[0x0])this['_loop']=_0x2cde39=_0x33c29d[0x0];
else return(_0x33c29d=this['_soundById'](parseInt(_0x33c29d[0x0],0xa)))?_0x33c29d['_loop']:!0x1;
else 0x2===_0x33c29d['length']&&(_0x2cde39=_0x33c29d[0x0],_0x498178=parseInt(_0x33c29d[0x1],0xa));
_0x498178=this['_getSoundIds'](_0x498178);
for(var _0x36317=0x0;
_0x36317<_0x498178['length'];
_0x36317++)if(_0x33c29d=this['_soundById'](_0x498178[_0x36317]))if(_0x33c29d['_loop']=_0x2cde39,this['_webAudio']&&_0x33c29d['_node']&&_0x33c29d['_node']['bufferSource']&&(_0x33c29d['_node']['bufferSource']['loop']=_0x2cde39))_0x33c29d['_node']['bufferSource']['loopStart']=_0x33c29d['_start']||0x0,_0x33c29d['_node']['bufferSource']['loopEnd']=_0x33c29d['_stop'];
return this;

},'rate':function(){
var _0x48c603=this,_0x5d6013=arguments,_0x5b7d8c,_0x216fb3;
0x0===_0x5d6013['length']?_0x216fb3=_0x48c603['_sounds'][0x0]['_id']:0x1===_0x5d6013['length']?0x0<=_0x48c603['_getSoundIds']()['indexOf'](_0x5d6013[0x0])?_0x216fb3=parseInt(_0x5d6013[0x0],0xa):_0x5b7d8c=parseFloat(_0x5d6013[0x0]):0x2===_0x5d6013['length']&&(_0x5b7d8c=parseFloat(_0x5d6013[0x0]),_0x216fb3=parseInt(_0x5d6013[0x1],0xa));
var _0x371b47;
if('number'===typeof _0x5b7d8c){
if('loaded'!==_0x48c603['_state']||_0x48c603['_playLock'])return _0x48c603['_queue']['push']({
'event':'rate','action':function(){
_0x48c603['rate']['apply'](_0x48c603,_0x5d6013);

}
}),_0x48c603;
'undefined'===typeof _0x216fb3&&(_0x48c603['_rate']=_0x5b7d8c);
_0x216fb3=_0x48c603['_getSoundIds'](_0x216fb3);
for(var _0x2fe664=0x0;
_0x2fe664<_0x216fb3['length'];
_0x2fe664++)if(_0x371b47=_0x48c603['_soundById'](_0x216fb3[_0x2fe664])){
_0x48c603['playing'](_0x216fb3[_0x2fe664])&&(_0x371b47['_rateSeek']=_0x48c603['seek'](_0x216fb3[_0x2fe664]),_0x371b47['_playStart']=_0x48c603['_webAudio']?_0x3e0e3a['ctx']['currentTime']:_0x371b47['_playStart']);
_0x371b47['_rate']=_0x5b7d8c;
_0x48c603['_webAudio']&&_0x371b47['_node']&&_0x371b47['_node']['bufferSource']?_0x371b47['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5b7d8c,_0x3e0e3a['ctx']['currentTime']):_0x371b47['_node']&&(_0x371b47['_node']['playbackRate']=_0x5b7d8c);
var _0x5032d4=_0x48c603['seek'](_0x216fb3[_0x2fe664]),_0x5032d4=0x3e8*((_0x48c603['_sprite'][_0x371b47['_sprite']][0x0]+_0x48c603['_sprite'][_0x371b47['_sprite']][0x1])/0x3e8-_0x5032d4)/Math['abs'](_0x371b47['_rate']);
if(_0x48c603['_endTimers'][_0x216fb3[_0x2fe664]]||!_0x371b47['_paused'])_0x48c603['_clearTimer'](_0x216fb3[_0x2fe664]),_0x48c603['_endTimers'][_0x216fb3[_0x2fe664]]=setTimeout(_0x48c603['_ended']['bind'](_0x48c603,_0x371b47),_0x5032d4);
_0x48c603['_emit']('rate',_0x371b47['_id']);

}
}else return(_0x371b47=_0x48c603['_soundById'](_0x216fb3))?_0x371b47['_rate']:_0x48c603['_rate'];
return _0x48c603;

},'seek':function(){
var _0x2dbb40=this,_0x210e67=arguments,_0x5cc3b9,_0x5d3afc;
0x0===_0x210e67['length']?_0x5d3afc=_0x2dbb40['_sounds'][0x0]['_id']:0x1===_0x210e67['length']?0x0<=_0x2dbb40['_getSoundIds']()['indexOf'](_0x210e67[0x0])?_0x5d3afc=parseInt(_0x210e67[0x0],0xa):_0x2dbb40['_sounds']['length']&&(_0x5d3afc=_0x2dbb40['_sounds'][0x0]['_id'],_0x5cc3b9=parseFloat(_0x210e67[0x0])):0x2===_0x210e67['length']&&(_0x5cc3b9=parseFloat(_0x210e67[0x0]),_0x5d3afc=parseInt(_0x210e67[0x1],0xa));
if('undefined'===typeof _0x5d3afc)return _0x2dbb40;
if('loaded'!==_0x2dbb40['_state']||_0x2dbb40['_playLock'])return _0x2dbb40['_queue']['push']({
'event':'seek','action':function(){
_0x2dbb40['seek']['apply'](_0x2dbb40,_0x210e67);

}
}),_0x2dbb40;
var _0x2ac7fb=_0x2dbb40['_soundById'](_0x5d3afc);
if(_0x2ac7fb)if('number'===typeof _0x5cc3b9&&0x0<=_0x5cc3b9){
var _0x257723=_0x2dbb40['playing'](_0x5d3afc);
_0x257723&&_0x2dbb40['pause'](_0x5d3afc,!0x0);
_0x2ac7fb['_seek']=_0x5cc3b9;
_0x2ac7fb['_ended']=!0x1;
_0x2dbb40['_clearTimer'](_0x5d3afc);
!_0x2dbb40['_webAudio']&&_0x2ac7fb['_node']&&!isNaN(_0x2ac7fb['_node']['duration'])&&(_0x2ac7fb['_node']['currentTime']=_0x5cc3b9);
var _0x2f3544=function(){
_0x2dbb40['_emit']('seek',_0x5d3afc);
_0x257723&&_0x2dbb40['play'](_0x5d3afc,!0x0);

};
if(_0x257723&&!_0x2dbb40['_webAudio']){
var _0x20f4a4=function(){
_0x2dbb40['_playLock']?setTimeout(_0x20f4a4,0x0):_0x2f3544();

};
setTimeout(_0x20f4a4,0x0);

}else _0x2f3544();

}else return _0x2dbb40['_webAudio']?(_0x5cc3b9=_0x2dbb40['playing'](_0x5d3afc)?_0x3e0e3a['ctx']['currentTime']-_0x2ac7fb['_playStart']:0x0,_0x2ac7fb['_seek']+((_0x2ac7fb['_rateSeek']?_0x2ac7fb['_rateSeek']-_0x2ac7fb['_seek']:0x0)+_0x5cc3b9*Math['abs'](_0x2ac7fb['_rate']))):_0x2ac7fb['_node']['currentTime'];
return _0x2dbb40;

},'playing':function(_0x352c2f){
if('number'===typeof _0x352c2f)return(_0x352c2f=this['_soundById'](_0x352c2f))?!_0x352c2f['_paused']:!0x1;
for(_0x352c2f=0x0;
_0x352c2f<this['_sounds']['length'];
_0x352c2f++)if(!this['_sounds'][_0x352c2f]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x3b9ce7){
var _0x4f4a25=this['_duration'];
(_0x3b9ce7=this['_soundById'](_0x3b9ce7))&&(_0x4f4a25=this['_sprite'][_0x3b9ce7['_sprite']][0x1]/0x3e8);
return _0x4f4a25;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x3a370a=this['_sounds'],_0xf82123=0x0;
_0xf82123<_0x3a370a['length'];
_0xf82123++)_0x3a370a[_0xf82123]['_paused']||this['stop'](_0x3a370a[_0xf82123]['_id']),this['_webAudio']||(this['_clearSound'](_0x3a370a[_0xf82123]['_node']),_0x3a370a[_0xf82123]['_node']['removeEventListener']('error',_0x3a370a[_0xf82123]['_errorFn'],!0x1),_0x3a370a[_0xf82123]['_node']['removeEventListener'](_0x3e0e3a['_canPlayEvent'],_0x3a370a[_0xf82123]['_loadFn'],!0x1),_0x3e0e3a['_releaseHtml5Audio'](_0x3a370a[_0xf82123]['_node'])),delete _0x3a370a[_0xf82123]['_node'],this['_clearTimer'](_0x3a370a[_0xf82123]['_id']);
_0xf82123=_0x3e0e3a['_howls']['indexOf'](this);
0x0<=_0xf82123&&_0x3e0e3a['_howls']['splice'](_0xf82123,0x1);
_0x3a370a=!0x0;
for(_0xf82123=0x0;
_0xf82123<_0x3e0e3a['_howls']['length'];
_0xf82123++)if(_0x3e0e3a['_howls'][_0xf82123]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3e0e3a['_howls'][_0xf82123]['_src'])){
_0x3a370a=!0x1;
break;

}_0x27edbe&&_0x3a370a&&delete _0x27edbe[this['_src']];
_0x3e0e3a['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x298b8c,_0x12aa84,_0x209a3c,_0x479200){
_0x298b8c=this['_on'+_0x298b8c];
'function'===typeof _0x12aa84&&_0x298b8c['push'](_0x479200?{
'id':_0x209a3c,'fn':_0x12aa84,'once':_0x479200
}:{
'id':_0x209a3c,'fn':_0x12aa84
});
return this;

},'off':function(_0x59159c,_0x194d64,_0x159f3c){
var _0x1a2182=this['_on'+_0x59159c],_0x1b4746=0x0;
'number'===typeof _0x194d64&&(_0x159f3c=_0x194d64,_0x194d64=null);
if(_0x194d64||_0x159f3c)for(_0x1b4746=0x0;
_0x1b4746<_0x1a2182['length'];
_0x1b4746++){
if(_0x59159c=_0x159f3c===_0x1a2182[_0x1b4746]['id'],_0x194d64===_0x1a2182[_0x1b4746]['fn']&&_0x59159c||!_0x194d64&&_0x59159c){
_0x1a2182['splice'](_0x1b4746,0x1);
break;

}
}else if(_0x59159c)this['_on'+_0x59159c]=[];
else{
_0x194d64=Object['keys'](this);
for(_0x1b4746=0x0;
_0x1b4746<_0x194d64['length'];
_0x1b4746++)0x0===_0x194d64[_0x1b4746]['indexOf']('_on')&&Array['isArray'](this[_0x194d64[_0x1b4746]])&&(this[_0x194d64[_0x1b4746]]=[]);

}return this;

},'once':function(_0x228490,_0x57ebc4,_0x4c11fd){
this['on'](_0x228490,_0x57ebc4,_0x4c11fd,0x1);
return this;

},'_emit':function(_0x4568de,_0x1ba95a,_0x4e7168){
for(var _0x18df0c=this['_on'+_0x4568de],_0x3940b4=_0x18df0c['length']-0x1;
0x0<=_0x3940b4;
_0x3940b4--)if(!_0x18df0c[_0x3940b4]['id']||_0x18df0c[_0x3940b4]['id']===_0x1ba95a||'load'===_0x4568de)setTimeout(function(_0x3c9074){
_0x3c9074['call'](this,_0x1ba95a,_0x4e7168);

}['bind'](this,_0x18df0c[_0x3940b4]['fn']),0x0),_0x18df0c[_0x3940b4]['once']&&this['off'](_0x4568de,_0x18df0c[_0x3940b4]['fn'],_0x18df0c[_0x3940b4]['id']);
this['_loadQueue'](_0x4568de);
return this;

},'_loadQueue':function(_0x145fd2){
if(0x0<this['_queue']['length']){
var _0x515f13=this['_queue'][0x0];
_0x515f13['event']===_0x145fd2&&(this['_queue']['shift'](),this['_loadQueue']());
_0x145fd2||_0x515f13['action']();

}return this;

},'_ended':function(_0x4decf5){
var _0x21d51a=_0x4decf5['_sprite'];
if(!this['_webAudio']&&_0x4decf5['_node']&&!_0x4decf5['_node']['paused']&&!_0x4decf5['_node']['ended']&&_0x4decf5['_node']['currentTime']<_0x4decf5['_stop'])return setTimeout(this['_ended']['bind'](this,_0x4decf5),0x64),this;
_0x21d51a=!(!_0x4decf5['_loop']&&!this['_sprite'][_0x21d51a][0x2]);
this['_emit']('end',_0x4decf5['_id']);
!this['_webAudio']&&_0x21d51a&&this['stop'](_0x4decf5['_id'],!0x0)['play'](_0x4decf5['_id']);
if(this['_webAudio']&&_0x21d51a){
this['_emit']('play',_0x4decf5['_id']);
_0x4decf5['_seek']=_0x4decf5['_start']||0x0;
_0x4decf5['_rateSeek']=0x0;
_0x4decf5['_playStart']=_0x3e0e3a['ctx']['currentTime'];
var _0x4d19a8=0x3e8*(_0x4decf5['_stop']-_0x4decf5['_start'])/Math['abs'](_0x4decf5['_rate']);
this['_endTimers'][_0x4decf5['_id']]=setTimeout(this['_ended']['bind'](this,_0x4decf5),_0x4d19a8);

}this['_webAudio']&&!_0x21d51a&&(_0x4decf5['_paused']=!0x0,_0x4decf5['_ended']=!0x0,_0x4decf5['_seek']=_0x4decf5['_start']||0x0,_0x4decf5['_rateSeek']=0x0,this['_clearTimer'](_0x4decf5['_id']),this['_cleanBuffer'](_0x4decf5['_node']),_0x3e0e3a['_autoSuspend']());
!this['_webAudio']&&!_0x21d51a&&this['stop'](_0x4decf5['_id'],!0x0);
return this;

},'_clearTimer':function(_0x572590){
if(this['_endTimers'][_0x572590]){
if('function'!==typeof this['_endTimers'][_0x572590])clearTimeout(this['_endTimers'][_0x572590]);
else{
var _0x15e44d=this['_soundById'](_0x572590);
_0x15e44d&&_0x15e44d['_node']&&_0x15e44d['_node']['removeEventListener']('ended',this['_endTimers'][_0x572590],!0x1);

}delete this['_endTimers'][_0x572590];

}return this;

},'_soundById':function(_0x230847){
for(var _0x1e72b9=0x0;
_0x1e72b9<this['_sounds']['length'];
_0x1e72b9++)if(_0x230847===this['_sounds'][_0x1e72b9]['_id'])return this['_sounds'][_0x1e72b9];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x5a244d=0x0;
_0x5a244d<this['_sounds']['length'];
_0x5a244d++)if(this['_sounds'][_0x5a244d]['_ended'])return this['_sounds'][_0x5a244d]['reset']();
return new _0x375fe2(this);

},'_drain':function(){
var _0x157d6f=this['_pool'],_0xc66595=0x0,_0xc5199f=0x0;
if(!(this['_sounds']['length']<_0x157d6f)){
for(_0xc5199f=0x0;
_0xc5199f<this['_sounds']['length'];
_0xc5199f++)this['_sounds'][_0xc5199f]['_ended']&&_0xc66595++;
for(_0xc5199f=this['_sounds']['length']-0x1;
0x0<=_0xc5199f&&!(_0xc66595<=_0x157d6f);
_0xc5199f--)this['_sounds'][_0xc5199f]['_ended']&&(this['_webAudio']&&this['_sounds'][_0xc5199f]['_node']&&this['_sounds'][_0xc5199f]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0xc5199f,0x1),_0xc66595--);

}
},'_getSoundIds':function(_0x3b8a0a){
if('undefined'===typeof _0x3b8a0a){
_0x3b8a0a=[];
for(var _0x429eb3=0x0;
_0x429eb3<this['_sounds']['length'];
_0x429eb3++)_0x3b8a0a['push'](this['_sounds'][_0x429eb3]['_id']);
return _0x3b8a0a;

}return[_0x3b8a0a];

},'_refreshBuffer':function(_0x34ca07){
_0x34ca07['_node']['bufferSource']=_0x3e0e3a['ctx']['createBufferSource']();
_0x34ca07['_node']['bufferSource']['buffer']=_0x27edbe[this['_src']];
_0x34ca07['_panner']?_0x34ca07['_node']['bufferSource']['connect'](_0x34ca07['_panner']):_0x34ca07['_node']['bufferSource']['connect'](_0x34ca07['_node']);
if(_0x34ca07['_node']['bufferSource']['loop']=_0x34ca07['_loop'])_0x34ca07['_node']['bufferSource']['loopStart']=_0x34ca07['_start']||0x0,_0x34ca07['_node']['bufferSource']['loopEnd']=_0x34ca07['_stop']||0x0;
_0x34ca07['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x34ca07['_rate'],_0x3e0e3a['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x2cbc91){
var _0x2064df=_0x3e0e3a['_navigator']&&0x0<=_0x3e0e3a['_navigator']['vendor']['indexOf']('Apple');
if(_0x3e0e3a['_scratchBuffer']&&_0x2cbc91['bufferSource']&&(_0x2cbc91['bufferSource']['onended']=null,_0x2cbc91['bufferSource']['disconnect'](0x0),_0x2064df))try{
_0x2cbc91['bufferSource']['buffer']=_0x3e0e3a['_scratchBuffer'];

}catch(_0x25b2b2){

}_0x2cbc91['bufferSource']=null;
return this;

},'_clearSound':function(_0x244079){
/MSIE |Trident\//['test'](_0x3e0e3a['_navigator']&&_0x3e0e3a['_navigator']['userAgent'])||(_0x244079['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x375fe2=function(_0x2d8cfe){
this['_parent']=_0x2d8cfe;
this['init']();

};
_0x375fe2['prototype']={
'init':function(){
var _0x4b8ece=this['_parent'];
this['_muted']=_0x4b8ece['_muted'];
this['_loop']=_0x4b8ece['_loop'];
this['_volume']=_0x4b8ece['_volume'];
this['_rate']=_0x4b8ece['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3e0e3a['_counter'];
_0x4b8ece['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x505819=this['_parent'],_0x35c952=_0x3e0e3a['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x505819['_webAudio']?(this['_node']='undefined'===typeof _0x3e0e3a['ctx']['createGain']?_0x3e0e3a['ctx']['createGainNode']():_0x3e0e3a['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x35c952,_0x3e0e3a['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3e0e3a['masterGain'])):_0x3e0e3a['noAudio']||(this['_node']=_0x3e0e3a['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3e0e3a['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x505819['_src'],this['_node']['preload']=!0x0===_0x505819['_preload']?'auto':_0x505819['_preload'],this['_node']['volume']=_0x35c952*_0x3e0e3a['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x296be9=this['_parent'];
this['_muted']=_0x296be9['_muted'];
this['_loop']=_0x296be9['_loop'];
this['_volume']=_0x296be9['_volume'];
this['_rate']=_0x296be9['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3e0e3a['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x2f01f1=this['_parent'];
_0x2f01f1['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x2f01f1['_sprite'])['length']&&(_0x2f01f1['_sprite']={
'__default':[0x0,0x3e8*_0x2f01f1['_duration']]
});
'loaded'!==_0x2f01f1['_state']&&(_0x2f01f1['_state']='loaded',_0x2f01f1['_emit']('load'),_0x2f01f1['_loadQueue']());
this['_node']['removeEventListener'](_0x3e0e3a['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x27edbe={

},_0x16c580=function(_0x2902fc,_0x7a2ac0){
var _0x129487=function(){
_0x7a2ac0['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x315231=function(_0x1777a4){
_0x1777a4&&0x0<_0x7a2ac0['_sounds']['length']?(_0x27edbe[_0x7a2ac0['_src']]=_0x1777a4,_0x347243(_0x7a2ac0,_0x1777a4)):_0x129487();

};
'undefined'!==typeof Promise&&0x1===_0x3e0e3a['ctx']['decodeAudioData']['length']?_0x3e0e3a['ctx']['decodeAudioData'](_0x2902fc)['then'](_0x315231)['catch'](_0x129487):_0x3e0e3a['ctx']['decodeAudioData'](_0x2902fc,_0x315231,_0x129487);

},_0x347243=function(_0x51b56f,_0x4316a5){
_0x4316a5&&!_0x51b56f['_duration']&&(_0x51b56f['_duration']=_0x4316a5['duration']);
0x0===Object['keys'](_0x51b56f['_sprite'])['length']&&(_0x51b56f['_sprite']={
'__default':[0x0,0x3e8*_0x51b56f['_duration']]
});
'loaded'!==_0x51b56f['_state']&&(_0x51b56f['_state']='loaded',_0x51b56f['_emit']('load'),_0x51b56f['_loadQueue']());

},_0x423659=function(){
if(_0x3e0e3a['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3e0e3a['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3e0e3a['ctx']=new webkitAudioContext():_0x3e0e3a['usingWebAudio']=!0x1;

}catch(_0x3f77f3){
_0x3e0e3a['usingWebAudio']=!0x1;

}_0x3e0e3a['ctx']||(_0x3e0e3a['usingWebAudio']=!0x1);
var _0x2198a3=/iP(hone|od|ad)/['test'](_0x3e0e3a['_navigator']&&_0x3e0e3a['_navigator']['platform']),_0x3e2461=_0x3e0e3a['_navigator']&&_0x3e0e3a['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x3e2461=_0x3e2461?parseInt(_0x3e2461[0x1],0xa):null;
_0x2198a3&&_0x3e2461&&0x9>_0x3e2461&&(_0x2198a3=/safari/['test'](_0x3e0e3a['_navigator']&&_0x3e0e3a['_navigator']['userAgent']['toLowerCase']()),_0x3e0e3a['_navigator']&&!_0x2198a3&&(_0x3e0e3a['usingWebAudio']=!0x1));
_0x3e0e3a['usingWebAudio']&&(_0x3e0e3a['masterGain']='undefined'===typeof _0x3e0e3a['ctx']['createGain']?_0x3e0e3a['ctx']['createGainNode']():_0x3e0e3a['ctx']['createGain'](),_0x3e0e3a['masterGain']['gain']['setValueAtTime'](_0x3e0e3a['_muted']?0x0:_0x3e0e3a['_volume'],_0x3e0e3a['ctx']['currentTime']),_0x3e0e3a['masterGain']['connect'](_0x3e0e3a['ctx']['destination']));
_0x3e0e3a['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3e0e3a,'Howl':_0x426a53
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3e0e3a,exports['Howl']=_0x426a53);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x6f170f,global['Howler']=_0x3e0e3a,global['Howl']=_0x426a53,global['Sound']=_0x375fe2):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x6f170f,window['Howler']=_0x3e0e3a,window['Howl']=_0x426a53,window['Sound']=_0x375fe2);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x4846ae){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x37aeae=this['_howls']['length']-0x1;
0x0<=_0x37aeae;
_0x37aeae--)this['_howls'][_0x37aeae]['stereo'](_0x4846ae);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x4ccb38,_0x2c9944,_0x267c16){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x2c9944='number'!==typeof _0x2c9944?this['_pos'][0x1]:_0x2c9944;
_0x267c16='number'!==typeof _0x267c16?this['_pos'][0x2]:_0x267c16;
if('number'===typeof _0x4ccb38)this['_pos']=[_0x4ccb38,_0x2c9944,_0x267c16],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x2972fe,_0x1bf389,_0xe6a02,_0x511e30,_0x2aa4d4,_0x2ab598){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x2f36d3=this['_orientation'];
_0x1bf389='number'!==typeof _0x1bf389?_0x2f36d3[0x1]:_0x1bf389;
_0xe6a02='number'!==typeof _0xe6a02?_0x2f36d3[0x2]:_0xe6a02;
_0x511e30='number'!==typeof _0x511e30?_0x2f36d3[0x3]:_0x511e30;
_0x2aa4d4='number'!==typeof _0x2aa4d4?_0x2f36d3[0x4]:_0x2aa4d4;
_0x2ab598='number'!==typeof _0x2ab598?_0x2f36d3[0x5]:_0x2ab598;
if('number'===typeof _0x2972fe)this['_orientation']=[_0x2972fe,_0x1bf389,_0xe6a02,_0x511e30,_0x2aa4d4,_0x2ab598],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x2972fe,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x1bf389,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0xe6a02,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x511e30,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x2aa4d4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2ab598,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x2972fe,_0x1bf389,_0xe6a02,_0x511e30,_0x2aa4d4,_0x2ab598);
else return _0x2f36d3;
return this;

};
var _0x3c768d=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x652a5e){
this['_orientation']=_0x652a5e['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x652a5e['stereo']||null;
this['_pos']=_0x652a5e['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x652a5e['coneInnerAngle']?_0x652a5e['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x652a5e['coneOuterAngle']?_0x652a5e['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x652a5e['coneOuterGain']?_0x652a5e['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x652a5e['distanceModel']?_0x652a5e['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x652a5e['maxDistance']?_0x652a5e['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x652a5e['panningModel']?_0x652a5e['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x652a5e['refDistance']?_0x652a5e['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x652a5e['rolloffFactor']?_0x652a5e['rolloffFactor']:0x1
};
this['_onstereo']=_0x652a5e['onstereo']?[{
'fn':_0x652a5e['onstereo']
}]:[];
this['_onpos']=_0x652a5e['onpos']?[{
'fn':_0x652a5e['onpos']
}]:[];
this['_onorientation']=_0x652a5e['onorientation']?[{
'fn':_0x652a5e['onorientation']
}]:[];
return _0x3c768d['call'](this,_0x652a5e);

};
Howl['prototype']['stereo']=function(_0x3fc9be,_0x495433){
var _0x1622ce=this;
if(!_0x1622ce['_webAudio'])return _0x1622ce;
if('loaded'!==_0x1622ce['_state'])return _0x1622ce['_queue']['push']({
'event':'stereo','action':function(){
_0x1622ce['stereo'](_0x3fc9be,_0x495433);

}
}),_0x1622ce;
var _0x32ef29='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x495433)if('number'===typeof _0x3fc9be)_0x1622ce['_stereo']=_0x3fc9be,_0x1622ce['_pos']=[_0x3fc9be,0x0,0x0];
else return _0x1622ce['_stereo'];
for(var _0x276628=_0x1622ce['_getSoundIds'](_0x495433),_0x392ce4=0x0;
_0x392ce4<_0x276628['length'];
_0x392ce4++){
var _0x7e4040=_0x1622ce['_soundById'](_0x276628[_0x392ce4]);
if(_0x7e4040)if('number'===typeof _0x3fc9be)_0x7e4040['_stereo']=_0x3fc9be,_0x7e4040['_pos']=[_0x3fc9be,0x0,0x0],_0x7e4040['_node']&&(_0x7e4040['_pannerAttr']['panningModel']='equalpower',(!_0x7e4040['_panner']||!_0x7e4040['_panner']['pan'])&&_0x559449(_0x7e4040,_0x32ef29),'spatial'===_0x32ef29?'undefined'!==typeof _0x7e4040['_panner']['positionX']?(_0x7e4040['_panner']['positionX']['setValueAtTime'](_0x3fc9be,Howler['ctx']['currentTime']),_0x7e4040['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x7e4040['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x7e4040['_panner']['setPosition'](_0x3fc9be,0x0,0x0):_0x7e4040['_panner']['pan']['setValueAtTime'](_0x3fc9be,Howler['ctx']['currentTime'])),_0x1622ce['_emit']('stereo',_0x7e4040['_id']);
else return _0x7e4040['_stereo'];

}return _0x1622ce;

};
Howl['prototype']['pos']=function(_0x2b72a8,_0x2dac3d,_0x45b547,_0x4f4d20){
var _0x58140c=this;
if(!_0x58140c['_webAudio'])return _0x58140c;
if('loaded'!==_0x58140c['_state'])return _0x58140c['_queue']['push']({
'event':'pos','action':function(){
_0x58140c['pos'](_0x2b72a8,_0x2dac3d,_0x45b547,_0x4f4d20);

}
}),_0x58140c;
_0x2dac3d='number'!==typeof _0x2dac3d?0x0:_0x2dac3d;
_0x45b547='number'!==typeof _0x45b547?-0.5:_0x45b547;
if('undefined'===typeof _0x4f4d20)if('number'===typeof _0x2b72a8)_0x58140c['_pos']=[_0x2b72a8,_0x2dac3d,_0x45b547];
else return _0x58140c['_pos'];
for(var _0x120e60=_0x58140c['_getSoundIds'](_0x4f4d20),_0x258bc9=0x0;
_0x258bc9<_0x120e60['length'];
_0x258bc9++){
var _0x1c9814=_0x58140c['_soundById'](_0x120e60[_0x258bc9]);
if(_0x1c9814)if('number'===typeof _0x2b72a8)_0x1c9814['_pos']=[_0x2b72a8,_0x2dac3d,_0x45b547],_0x1c9814['_node']&&((!_0x1c9814['_panner']||_0x1c9814['_panner']['pan'])&&_0x559449(_0x1c9814,'spatial'),'undefined'!==typeof _0x1c9814['_panner']['positionX']?(_0x1c9814['_panner']['positionX']['setValueAtTime'](_0x2b72a8,Howler['ctx']['currentTime']),_0x1c9814['_panner']['positionY']['setValueAtTime'](_0x2dac3d,Howler['ctx']['currentTime']),_0x1c9814['_panner']['positionZ']['setValueAtTime'](_0x45b547,Howler['ctx']['currentTime'])):_0x1c9814['_panner']['setPosition'](_0x2b72a8,_0x2dac3d,_0x45b547)),_0x58140c['_emit']('pos',_0x1c9814['_id']);
else return _0x1c9814['_pos'];

}return _0x58140c;

};
Howl['prototype']['orientation']=function(_0x52e92b,_0x27cb7f,_0x1da138,_0x5ec92a){
var _0x501adb=this;
if(!_0x501adb['_webAudio'])return _0x501adb;
if('loaded'!==_0x501adb['_state'])return _0x501adb['_queue']['push']({
'event':'orientation','action':function(){
_0x501adb['orientation'](_0x52e92b,_0x27cb7f,_0x1da138,_0x5ec92a);

}
}),_0x501adb;
_0x27cb7f='number'!==typeof _0x27cb7f?_0x501adb['_orientation'][0x1]:_0x27cb7f;
_0x1da138='number'!==typeof _0x1da138?_0x501adb['_orientation'][0x2]:_0x1da138;
if('undefined'===typeof _0x5ec92a)if('number'===typeof _0x52e92b)_0x501adb['_orientation']=[_0x52e92b,_0x27cb7f,_0x1da138];
else return _0x501adb['_orientation'];
for(var _0x338bac=_0x501adb['_getSoundIds'](_0x5ec92a),_0x2c8d6d=0x0;
_0x2c8d6d<_0x338bac['length'];
_0x2c8d6d++){
var _0x264953=_0x501adb['_soundById'](_0x338bac[_0x2c8d6d]);
if(_0x264953)if('number'===typeof _0x52e92b)_0x264953['_orientation']=[_0x52e92b,_0x27cb7f,_0x1da138],_0x264953['_node']&&(_0x264953['_panner']||(_0x264953['_pos']||(_0x264953['_pos']=_0x501adb['_pos']||[0x0,0x0,-0.5]),_0x559449(_0x264953,'spatial')),'undefined'!==typeof _0x264953['_panner']['orientationX']?(_0x264953['_panner']['orientationX']['setValueAtTime'](_0x52e92b,Howler['ctx']['currentTime']),_0x264953['_panner']['orientationY']['setValueAtTime'](_0x27cb7f,Howler['ctx']['currentTime']),_0x264953['_panner']['orientationZ']['setValueAtTime'](_0x1da138,Howler['ctx']['currentTime'])):_0x264953['_panner']['setOrientation'](_0x52e92b,_0x27cb7f,_0x1da138)),_0x501adb['_emit']('orientation',_0x264953['_id']);
else return _0x264953['_orientation'];

}return _0x501adb;

};
Howl['prototype']['pannerAttr']=function(){
var _0x1b4347=arguments,_0xfe8302,_0x387d95;
if(!this['_webAudio'])return this;
if(0x0===_0x1b4347['length'])return this['_pannerAttr'];
if(0x1===_0x1b4347['length'])if('object'===typeof _0x1b4347[0x0])_0xfe8302=_0x1b4347[0x0],'undefined'===typeof _0x387d95&&(_0xfe8302['pannerAttr']||(_0xfe8302['pannerAttr']={
'coneInnerAngle':_0xfe8302['coneInnerAngle'],'coneOuterAngle':_0xfe8302['coneOuterAngle'],'coneOuterGain':_0xfe8302['coneOuterGain'],'distanceModel':_0xfe8302['distanceModel'],'maxDistance':_0xfe8302['maxDistance'],'refDistance':_0xfe8302['refDistance'],'rolloffFactor':_0xfe8302['rolloffFactor'],'panningModel':_0xfe8302['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xfe8302['pannerAttr']['coneInnerAngle']?_0xfe8302['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xfe8302['pannerAttr']['coneOuterAngle']?_0xfe8302['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xfe8302['pannerAttr']['coneOuterGain']?_0xfe8302['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0xfe8302['pannerAttr']['distanceModel']?_0xfe8302['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0xfe8302['pannerAttr']['maxDistance']?_0xfe8302['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0xfe8302['pannerAttr']['refDistance']?_0xfe8302['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0xfe8302['pannerAttr']['rolloffFactor']?_0xfe8302['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0xfe8302['pannerAttr']['panningModel']?_0xfe8302['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x1b4347=this['_soundById'](parseInt(_0x1b4347[0x0],0xa)))?_0x1b4347['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x1b4347['length']&&(_0xfe8302=_0x1b4347[0x0],_0x387d95=parseInt(_0x1b4347[0x1],0xa));
_0x387d95=this['_getSoundIds'](_0x387d95);
for(var _0x35bf04=0x0;
_0x35bf04<_0x387d95['length'];
_0x35bf04++)if(_0x1b4347=this['_soundById'](_0x387d95[_0x35bf04])){
var _0x915254=_0x1b4347['_pannerAttr'],_0x915254={
'coneInnerAngle':'undefined'!==typeof _0xfe8302['coneInnerAngle']?_0xfe8302['coneInnerAngle']:_0x915254['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xfe8302['coneOuterAngle']?_0xfe8302['coneOuterAngle']:_0x915254['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xfe8302['coneOuterGain']?_0xfe8302['coneOuterGain']:_0x915254['coneOuterGain'],'distanceModel':'undefined'!==typeof _0xfe8302['distanceModel']?_0xfe8302['distanceModel']:_0x915254['distanceModel'],'maxDistance':'undefined'!==typeof _0xfe8302['maxDistance']?_0xfe8302['maxDistance']:_0x915254['maxDistance'],'refDistance':'undefined'!==typeof _0xfe8302['refDistance']?_0xfe8302['refDistance']:_0x915254['refDistance'],'rolloffFactor':'undefined'!==typeof _0xfe8302['rolloffFactor']?_0xfe8302['rolloffFactor']:_0x915254['rolloffFactor'],'panningModel':'undefined'!==typeof _0xfe8302['panningModel']?_0xfe8302['panningModel']:_0x915254['panningModel']
},_0x2adb48=_0x1b4347['_panner'];
_0x2adb48?(_0x2adb48['coneInnerAngle']=_0x915254['coneInnerAngle'],_0x2adb48['coneOuterAngle']=_0x915254['coneOuterAngle'],_0x2adb48['coneOuterGain']=_0x915254['coneOuterGain'],_0x2adb48['distanceModel']=_0x915254['distanceModel'],_0x2adb48['maxDistance']=_0x915254['maxDistance'],_0x2adb48['refDistance']=_0x915254['refDistance'],_0x2adb48['rolloffFactor']=_0x915254['rolloffFactor'],_0x2adb48['panningModel']=_0x915254['panningModel']):(_0x1b4347['_pos']||(_0x1b4347['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x559449(_0x1b4347,'spatial'));

}return this;

};
var _0x3db997=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x45d30f=this['_parent'];
this['_orientation']=_0x45d30f['_orientation'];
this['_stereo']=_0x45d30f['_stereo'];
this['_pos']=_0x45d30f['_pos'];
this['_pannerAttr']=_0x45d30f['_pannerAttr'];
_0x3db997['call'](this);
this['_stereo']?_0x45d30f['stereo'](this['_stereo']):this['_pos']&&_0x45d30f['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x53b283=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x554f1c=this['_parent'];
this['_orientation']=_0x554f1c['_orientation'];
this['_stereo']=_0x554f1c['_stereo'];
this['_pos']=_0x554f1c['_pos'];
this['_pannerAttr']=_0x554f1c['_pannerAttr'];
this['_stereo']?_0x554f1c['stereo'](this['_stereo']):this['_pos']?_0x554f1c['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x554f1c['_refreshBuffer'](this));
return _0x53b283['call'](this);

};
var _0x559449=function(_0x5e1852,_0x13eeff){
'spatial'===(_0x13eeff||'spatial')?(_0x5e1852['_panner']=Howler['ctx']['createPanner'](),_0x5e1852['_panner']['coneInnerAngle']=_0x5e1852['_pannerAttr']['coneInnerAngle'],_0x5e1852['_panner']['coneOuterAngle']=_0x5e1852['_pannerAttr']['coneOuterAngle'],_0x5e1852['_panner']['coneOuterGain']=_0x5e1852['_pannerAttr']['coneOuterGain'],_0x5e1852['_panner']['distanceModel']=_0x5e1852['_pannerAttr']['distanceModel'],_0x5e1852['_panner']['maxDistance']=_0x5e1852['_pannerAttr']['maxDistance'],_0x5e1852['_panner']['refDistance']=_0x5e1852['_pannerAttr']['refDistance'],_0x5e1852['_panner']['rolloffFactor']=_0x5e1852['_pannerAttr']['rolloffFactor'],_0x5e1852['_panner']['panningModel']=_0x5e1852['_pannerAttr']['panningModel'],'undefined'!==typeof _0x5e1852['_panner']['positionX']?(_0x5e1852['_panner']['positionX']['setValueAtTime'](_0x5e1852['_pos'][0x0],Howler['ctx']['currentTime']),_0x5e1852['_panner']['positionY']['setValueAtTime'](_0x5e1852['_pos'][0x1],Howler['ctx']['currentTime']),_0x5e1852['_panner']['positionZ']['setValueAtTime'](_0x5e1852['_pos'][0x2],Howler['ctx']['currentTime'])):_0x5e1852['_panner']['setPosition'](_0x5e1852['_pos'][0x0],_0x5e1852['_pos'][0x1],_0x5e1852['_pos'][0x2]),'undefined'!==typeof _0x5e1852['_panner']['orientationX']?(_0x5e1852['_panner']['orientationX']['setValueAtTime'](_0x5e1852['_orientation'][0x0],Howler['ctx']['currentTime']),_0x5e1852['_panner']['orientationY']['setValueAtTime'](_0x5e1852['_orientation'][0x1],Howler['ctx']['currentTime']),_0x5e1852['_panner']['orientationZ']['setValueAtTime'](_0x5e1852['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x5e1852['_panner']['setOrientation'](_0x5e1852['_orientation'][0x0],_0x5e1852['_orientation'][0x1],_0x5e1852['_orientation'][0x2])):(_0x5e1852['_panner']=Howler['ctx']['createStereoPanner'](),_0x5e1852['_panner']['pan']['setValueAtTime'](_0x5e1852['_stereo'],Howler['ctx']['currentTime']));
_0x5e1852['_panner']['connect'](_0x5e1852['_node']);
_0x5e1852['_paused']||_0x5e1852['_parent']['pause'](_0x5e1852['_id'],!0x0)['play'](_0x5e1852['_id'],!0x0);

};

}());
!function(_0x46c99d,_0x548670){
'object'==typeof exports&&'undefined'!=typeof module?_0x548670():'function'==typeof define&&define['amd']?define(_0x548670):_0x548670();

}(0x0,function(){
function _0x33c84e(_0x18fbf3){
var _0x6d5337=this['constructor'];
return this['then'](function(_0x1879a1){
return _0x6d5337['resolve'](_0x18fbf3())['then'](function(){
return _0x1879a1;

});

},function(_0x4061e6){
return _0x6d5337['resolve'](_0x18fbf3())['then'](function(){
return _0x6d5337['reject'](_0x4061e6);

});

});

}function _0x3f599c(){

}function _0x3fc0f4(_0x28c2e2){
if(!(this instanceof _0x3fc0f4))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x28c2e2)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x37869b(_0x28c2e2,this);

}function _0xb7e23c(_0x2c93da,_0x260340){
for(;
0x3===_0x2c93da['_state'];
)_0x2c93da=_0x2c93da['_value'];
0x0!==_0x2c93da['_state']?(_0x2c93da['_handled']=!0x0,_0x3fc0f4['_immediateFn'](function(){
var _0x17632a=0x1===_0x2c93da['_state']?_0x260340['onFulfilled']:_0x260340['onRejected'];
if(null!==_0x17632a){
var _0x1a8b3b;
try{
_0x1a8b3b=_0x17632a(_0x2c93da['_value']);

}catch(_0xb85b62){
return void _0xadc119(_0x260340['promise'],_0xb85b62);

}_0x3664a7(_0x260340['promise'],_0x1a8b3b);

}else(0x1===_0x2c93da['_state']?_0x3664a7:_0xadc119)(_0x260340['promise'],_0x2c93da['_value']);

})):_0x2c93da['_deferreds']['push'](_0x260340);

}function _0x3664a7(_0x5f038b,_0x224664){
try{
if(_0x224664===_0x5f038b)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x224664&&('object'==typeof _0x224664||'function'==typeof _0x224664)){
var _0x23cae5=_0x224664['then'];
if(_0x224664 instanceof _0x3fc0f4)return _0x5f038b['_state']=0x3,_0x5f038b['_value']=_0x224664,void _0x4200ca(_0x5f038b);
if('function'==typeof _0x23cae5)return void _0x37869b(function(){
_0x23cae5['apply'](_0x224664,arguments);

},_0x5f038b);

}_0x5f038b['_state']=0x1;
_0x5f038b['_value']=_0x224664;
_0x4200ca(_0x5f038b);

}catch(_0x477611){
_0xadc119(_0x5f038b,_0x477611);

}
}function _0xadc119(_0x3b474a,_0x4d5a3c){
_0x3b474a['_state']=0x2;
_0x3b474a['_value']=_0x4d5a3c;
_0x4200ca(_0x3b474a);

}function _0x4200ca(_0x33ae43){
0x2===_0x33ae43['_state']&&0x0===_0x33ae43['_deferreds']['length']&&_0x3fc0f4['_immediateFn'](function(){
_0x33ae43['_handled']||_0x3fc0f4['_unhandledRejectionFn'](_0x33ae43['_value']);

});
for(var _0xbb9b2e=0x0,_0x2e4957=_0x33ae43['_deferreds']['length'];
_0x2e4957>_0xbb9b2e;
_0xbb9b2e++)_0xb7e23c(_0x33ae43,_0x33ae43['_deferreds'][_0xbb9b2e]);
_0x33ae43['_deferreds']=null;

}function _0x37869b(_0x1568d4,_0x1c68cc){
var _0x413034=!0x1;
try{
_0x1568d4(function(_0x4e782a){
_0x413034||(_0x413034=!0x0,_0x3664a7(_0x1c68cc,_0x4e782a));

},function(_0x383244){
_0x413034||(_0x413034=!0x0,_0xadc119(_0x1c68cc,_0x383244));

});

}catch(_0x15e611){
_0x413034||(_0x413034=!0x0,_0xadc119(_0x1c68cc,_0x15e611));

}
}var _0xba8434=setTimeout;
_0x3fc0f4['prototype']['catch']=function(_0x465651){
return this['then'](null,_0x465651);

};
_0x3fc0f4['prototype']['then']=function(_0x4ce6a3,_0x4c2e67){
var _0xbd4456=new this['constructor'](_0x3f599c);
return _0xb7e23c(this,new function(_0x170097,_0x8e9c33,_0x355403){
this['onFulfilled']='function'==typeof _0x170097?_0x170097:null;
this['onRejected']='function'==typeof _0x8e9c33?_0x8e9c33:null;
this['promise']=_0x355403;

}(_0x4ce6a3,_0x4c2e67,_0xbd4456)),_0xbd4456;

};
_0x3fc0f4['prototype']['finally']=_0x33c84e;
_0x3fc0f4['all']=function(_0x59bfc1){
return new _0x3fc0f4(function(_0x10ce52,_0x2decfb){
function _0x1e5454(_0x511109,_0x4a860e){
try{
if(_0x4a860e&&('object'==typeof _0x4a860e||'function'==typeof _0x4a860e)){
var _0x248722=_0x4a860e['then'];
if('function'==typeof _0x248722)return void _0x248722['call'](_0x4a860e,function(_0x3e4065){
_0x1e5454(_0x511109,_0x3e4065);

},_0x2decfb);

}_0x134a05[_0x511109]=_0x4a860e;
0x0==--_0x38b765&&_0x10ce52(_0x134a05);

}catch(_0x52bbf9){
_0x2decfb(_0x52bbf9);

}
}if(!_0x59bfc1||'undefined'==typeof _0x59bfc1['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x134a05=Array['prototype']['slice']['call'](_0x59bfc1);
if(0x0===_0x134a05['length'])return _0x10ce52([]);
for(var _0x38b765=_0x134a05['length'],_0x234195=0x0;
_0x134a05['length']>_0x234195;
_0x234195++)_0x1e5454(_0x234195,_0x134a05[_0x234195]);

});

};
_0x3fc0f4['resolve']=function(_0x4771ac){
return _0x4771ac&&'object'==typeof _0x4771ac&&_0x4771ac['constructor']===_0x3fc0f4?_0x4771ac:new _0x3fc0f4(function(_0x5ec4a1){
_0x5ec4a1(_0x4771ac);

});

};
_0x3fc0f4['reject']=function(_0x5980c6){
return new _0x3fc0f4(function(_0x139a82,_0x2abe7a){
_0x2abe7a(_0x5980c6);

});

};
_0x3fc0f4['race']=function(_0x2a983c){
return new _0x3fc0f4(function(_0x529a75,_0x439596){
for(var _0x5df78e=0x0,_0x344205=_0x2a983c['length'];
_0x344205>_0x5df78e;
_0x5df78e++)_0x2a983c[_0x5df78e]['then'](_0x529a75,_0x439596);

});

};
_0x3fc0f4['_immediateFn']='function'==typeof setImmediate&&function(_0x147e50){
setImmediate(_0x147e50);

}||function(_0x1a9f51){
_0xba8434(_0x1a9f51,0x0);

};
_0x3fc0f4['_unhandledRejectionFn']=function(_0x4a1488){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x4a1488);

};
var _0x3153b2=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x3153b2?_0x3153b2['Promise']['prototype']['finally']||(_0x3153b2['Promise']['prototype']['finally']=_0x33c84e):_0x3153b2['Promise']=_0x3fc0f4;

});
(function(){
function _0x3de92c(_0x20325c,_0x52bc0c){
document['addEventListener']?_0x20325c['addEventListener']('scroll',_0x52bc0c,!0x1):_0x20325c['attachEvent']('scroll',_0x52bc0c);

}function _0x404b9e(_0x27ff8e){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x27ff8e));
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

}function _0x40a1d1(_0x28321b,_0x3489c8){
_0x28321b['a']['style']['cssText']='max-width:none;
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
font:'+_0x3489c8+';
';

}function _0x4913d1(_0x3705ec){
var _0x3427d1=_0x3705ec['a']['offsetWidth'],_0x19b6ad=_0x3427d1+0x64;
_0x3705ec['f']['style']['width']=_0x19b6ad+'px';
_0x3705ec['c']['scrollLeft']=_0x19b6ad;
_0x3705ec['b']['scrollLeft']=_0x3705ec['b']['scrollWidth']+0x64;
return _0x3705ec['g']!==_0x3427d1?(_0x3705ec['g']=_0x3427d1,!0x0):!0x1;

}function _0x1f4ed4(_0x1f98fe,_0x40fa0c){
function _0x205291(){
var _0x5c2c6c=_0x3fc8f8;
_0x4913d1(_0x5c2c6c)&&_0x5c2c6c['a']['parentNode']&&_0x40fa0c(_0x5c2c6c['g']);

}var _0x3fc8f8=_0x1f98fe;
_0x3de92c(_0x1f98fe['b'],_0x205291);
_0x3de92c(_0x1f98fe['c'],_0x205291);
_0x4913d1(_0x1f98fe);

}function _0x1e6b88(_0x31db49,_0x478090){
var _0x4cbb77=_0x478090||{

};
this['family']=_0x31db49;
this['style']=_0x4cbb77['style']||'normal';
this['weight']=_0x4cbb77['weight']||'normal';
this['stretch']=_0x4cbb77['stretch']||'normal';

}function _0x5d9152(){
null===_0x17f9bb&&(_0x17f9bb=!!document['fonts']);
return _0x17f9bb;

}function _0x4d9337(){
if(null===_0x1f25e6){
var _0xe56c5e=document['createElement']('div');
try{
_0xe56c5e['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x350f46){

}_0x1f25e6=''!==_0xe56c5e['style']['font'];

}return _0x1f25e6;

}function _0x3d79c0(_0x138648,_0x1ebf61){
return[_0x138648['style'],_0x138648['weight'],_0x4d9337()?_0x138648['stretch']:'','100px',_0x1ebf61]['join']('\x20');

}var _0x2a5281=null,_0x4fc5b7=null,_0x1f25e6=null,_0x17f9bb=null;
_0x1e6b88['prototype']['load']=function(_0xadde20,_0x315ef6){
var _0x287db6=this,_0x48ccdf=_0xadde20||'BESbswy',_0x129e7c=0x0,_0x5e074b=_0x315ef6||0xbb8,_0x8c741f=new Date()['getTime']();
return new Promise(function(_0x260e07,_0x4b790a){
var _0x4cb4df;
if(_0x4cb4df=_0x5d9152())null===_0x4fc5b7&&(_0x5d9152()&&/Apple/['test'](window['navigator']['vendor'])?(_0x4cb4df=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4fc5b7=!!_0x4cb4df&&0x25b>parseInt(_0x4cb4df[0x1],0xa)):_0x4fc5b7=!0x1),_0x4cb4df=!_0x4fc5b7;
if(_0x4cb4df){
_0x4cb4df=new Promise(function(_0x2abfe9,_0x351bff){
function _0x205927(){
new Date()['getTime']()-_0x8c741f>=_0x5e074b?_0x351bff(Error(''+_0x5e074b+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x3d79c0(_0x287db6,'\x22'+_0x287db6['family']+'\x22'),_0x48ccdf)['then'](function(_0x24aa17){
0x1<=_0x24aa17['length']?_0x2abfe9():setTimeout(_0x205927,0x19);

},_0x351bff);

}_0x205927();

});
var _0x24da34=new Promise(function(_0x270ec0,_0x4731a7){
_0x129e7c=setTimeout(function(){
_0x4731a7(Error(''+_0x5e074b+'ms\x20timeout\x20exceeded'));

},_0x5e074b);

});
Promise['race']([_0x24da34,_0x4cb4df])['then'](function(){
clearTimeout(_0x129e7c);
_0x260e07(_0x287db6);

},_0x4b790a);

}else{
var _0x4b1848=function(){
function _0x5548b3(){
var _0xada30d;
if(_0xada30d=-0x1!=_0x21cf45&&-0x1!=_0x52a38b||-0x1!=_0x21cf45&&-0x1!=_0x1f3e6a||-0x1!=_0x52a38b&&-0x1!=_0x1f3e6a)(_0xada30d=_0x21cf45!=_0x52a38b&&_0x21cf45!=_0x1f3e6a&&_0x52a38b!=_0x1f3e6a)||(null===_0x2a5281&&(_0xada30d=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2a5281=!!_0xada30d&&(0x218>parseInt(_0xada30d[0x1],0xa)||0x218===parseInt(_0xada30d[0x1],0xa)&&0xb>=parseInt(_0xada30d[0x2],0xa))),_0xada30d=_0x2a5281&&(_0x21cf45==_0x3918a0&&_0x52a38b==_0x3918a0&&_0x1f3e6a==_0x3918a0||_0x21cf45==_0x432d78&&_0x52a38b==_0x432d78&&_0x1f3e6a==_0x432d78||_0x21cf45==_0x7f6b1a&&_0x52a38b==_0x7f6b1a&&_0x1f3e6a==_0x7f6b1a)),_0xada30d=!_0xada30d;
_0xada30d&&(_0x35725a['parentNode']&&_0x35725a['parentNode']['removeChild'](_0x35725a),clearTimeout(_0x129e7c),_0x260e07(_0x287db6));

}function _0x39838b(){
if(new Date()['getTime']()-_0x8c741f>=_0x5e074b)_0x35725a['parentNode']&&_0x35725a['parentNode']['removeChild'](_0x35725a),_0x4b790a(Error(''+_0x5e074b+'ms\x20timeout\x20exceeded'));
else{
var _0x2145d6=document['hidden'];
if(!0x0===_0x2145d6||void 0x0===_0x2145d6)_0x21cf45=_0x33187b['a']['offsetWidth'],_0x52a38b=_0x1efef1['a']['offsetWidth'],_0x1f3e6a=_0x3c8bb4['a']['offsetWidth'],_0x5548b3();
_0x129e7c=setTimeout(_0x39838b,0x32);

}
}var _0x33187b=new _0x404b9e(_0x48ccdf),_0x1efef1=new _0x404b9e(_0x48ccdf),_0x3c8bb4=new _0x404b9e(_0x48ccdf),_0x21cf45=-0x1,_0x52a38b=-0x1,_0x1f3e6a=-0x1,_0x3918a0=-0x1,_0x432d78=-0x1,_0x7f6b1a=-0x1,_0x35725a=document['createElement']('div');
_0x35725a['dir']='ltr';
_0x40a1d1(_0x33187b,_0x3d79c0(_0x287db6,'sans-serif'));
_0x40a1d1(_0x1efef1,_0x3d79c0(_0x287db6,'serif'));
_0x40a1d1(_0x3c8bb4,_0x3d79c0(_0x287db6,'monospace'));
_0x35725a['appendChild'](_0x33187b['a']);
_0x35725a['appendChild'](_0x1efef1['a']);
_0x35725a['appendChild'](_0x3c8bb4['a']);
document['body']['appendChild'](_0x35725a);
_0x3918a0=_0x33187b['a']['offsetWidth'];
_0x432d78=_0x1efef1['a']['offsetWidth'];
_0x7f6b1a=_0x3c8bb4['a']['offsetWidth'];
_0x39838b();
_0x1f4ed4(_0x33187b,function(_0x45394f){
_0x21cf45=_0x45394f;
_0x5548b3();

});
_0x40a1d1(_0x33187b,_0x3d79c0(_0x287db6,'\x22'+_0x287db6['family']+'\x22,sans-serif'));
_0x1f4ed4(_0x1efef1,function(_0x646e4a){
_0x52a38b=_0x646e4a;
_0x5548b3();

});
_0x40a1d1(_0x1efef1,_0x3d79c0(_0x287db6,'\x22'+_0x287db6['family']+'\x22,serif'));
_0x1f4ed4(_0x3c8bb4,function(_0x4ee828){
_0x1f3e6a=_0x4ee828;
_0x5548b3();

});
_0x40a1d1(_0x3c8bb4,_0x3d79c0(_0x287db6,'\x22'+_0x287db6['family']+'\x22,monospace'));

};
document['body']?_0x4b1848():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x1de190(){
document['removeEventListener']('DOMContentLoaded',_0x1de190);
_0x4b1848();

}):document['attachEvent']('onreadystatechange',function _0x3ea07d(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x3ea07d),_0x4b1848();

});

}
});

};
'object'===typeof module?module['exports']=_0x1e6b88:(window['FontFaceObserver']=_0x1e6b88,window['FontFaceObserver']['prototype']['load']=_0x1e6b88['prototype']['load']);

}());
(function(_0x54b8b3){
var _0x1be396=function(){
var _0x5b465a=!![];
return function(_0x17159c,_0xa22afe){
var _0x2a0732=_0x5b465a?function(){
if(_0xa22afe){
var _0x5dac1a=_0xa22afe['apply'](_0x17159c,arguments);
_0xa22afe=null;
return _0x5dac1a;

}
}:function(){

};
_0x5b465a=![];
return _0x2a0732;

};

}();
var _0x558610=_0x1be396(this,function(){
var _0x2b586b=function(){

};
var _0x215270=function(){
var _0x4d93d5;
try{
_0x4d93d5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3ca9d6){
_0x4d93d5=window;

}return _0x4d93d5;

};
var _0x5d6e30=_0x215270();
if(!_0x5d6e30['console']){
_0x5d6e30['console']=function(_0x4b872e){
var _0x5a1486={

};
_0x5a1486['log']=_0x4b872e;
_0x5a1486['warn']=_0x4b872e;
_0x5a1486['debug']=_0x4b872e;
_0x5a1486['info']=_0x4b872e;
_0x5a1486['error']=_0x4b872e;
_0x5a1486['exception']=_0x4b872e;
_0x5a1486['table']=_0x4b872e;
_0x5a1486['trace']=_0x4b872e;
return _0x5a1486;

}(_0x2b586b);

}else{
_0x5d6e30['console']['log']=_0x2b586b;
_0x5d6e30['console']['warn']=_0x2b586b;
_0x5d6e30['console']['debug']=_0x2b586b;
_0x5d6e30['console']['info']=_0x2b586b;
_0x5d6e30['console']['error']=_0x2b586b;
_0x5d6e30['console']['exception']=_0x2b586b;
_0x5d6e30['console']['table']=_0x2b586b;
_0x5d6e30['console']['trace']=_0x2b586b;

}
});
_0x558610();
Number['prototype']['map']=function(_0x3d0701,_0x3987fb,_0x225503,_0x44814a){
return _0x225503+(_0x44814a-_0x225503)*((this-_0x3d0701)/(_0x3987fb-_0x3d0701));

};
Number['prototype']['limit']=function(_0x6a11fd,_0x22a532){
return Math['min'](_0x22a532,Math['max'](_0x6a11fd,this));

};
Number['prototype']['round']=function(_0x2a348e){
_0x2a348e=Math['pow'](0xa,_0x2a348e||0x0);
return Math['round'](this*_0x2a348e)/_0x2a348e;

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
Array['prototype']['erase']=function(_0x2474f6){
for(var _0x6386c1=this['length'];
_0x6386c1--;
)this[_0x6386c1]===_0x2474f6&&this['splice'](_0x6386c1,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x23a130){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x5a7832=Array['prototype']['slice']['call'](arguments,0x1),_0x13983b=this,_0xcaeedd=function(){

},_0xda2f8e=function(){
return _0x13983b['apply'](this instanceof _0xcaeedd&&_0x23a130?this:_0x23a130,_0x5a7832['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0xcaeedd['prototype']=this['prototype'];
_0xda2f8e['prototype']=new _0xcaeedd();
return _0xda2f8e;

};
_0x54b8b3['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x54b8b3,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x54b8b3['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x5688bd){
return'#'==_0x5688bd['charAt'](0x0)?document['getElementById'](_0x5688bd['substr'](0x1)):document['getElementsByTagName'](_0x5688bd);

},'$new':function(_0x3e80dc){
return document['createElement'](_0x3e80dc);

},'copy':function(_0x4ec050){
if(!_0x4ec050||'object'!=typeof _0x4ec050||_0x4ec050 instanceof HTMLElement||_0x4ec050 instanceof ig['Class'])return _0x4ec050;
if(_0x4ec050 instanceof Array)for(var _0x3e2571=[],_0x51c340=0x0,_0x3dcb63=_0x4ec050['length'];
_0x51c340<_0x3dcb63;
_0x51c340++)_0x3e2571[_0x51c340]=ig['copy'](_0x4ec050[_0x51c340]);
else for(_0x51c340 in(_0x3e2571={

},_0x4ec050))_0x3e2571[_0x51c340]=ig['copy'](_0x4ec050[_0x51c340]);
return _0x3e2571;

},'merge':function(_0x4cec10,_0x16b9e5){
for(var _0x5b7591 in _0x16b9e5){
var _0x3d0869=_0x16b9e5[_0x5b7591];
if('object'!=typeof _0x3d0869||_0x3d0869 instanceof HTMLElement||_0x3d0869 instanceof ig['Class']||null===_0x3d0869)_0x4cec10[_0x5b7591]=_0x3d0869;
else{
if(!_0x4cec10[_0x5b7591]||'object'!=typeof _0x4cec10[_0x5b7591])_0x4cec10[_0x5b7591]=_0x3d0869 instanceof Array?[]:{

};
ig['merge'](_0x4cec10[_0x5b7591],_0x3d0869);

}
}return _0x4cec10;

},'ksort':function(_0x98e16a){
if(!_0x98e16a||'object'!=typeof _0x98e16a)return[];
var _0x1fed1f=[],_0x5776a4=[],_0x548901;
for(_0x548901 in _0x98e16a)_0x1fed1f['push'](_0x548901);
_0x1fed1f['sort']();
for(_0x548901=0x0;
_0x548901<_0x1fed1f['length'];
_0x548901++)_0x5776a4['push'](_0x98e16a[_0x1fed1f[_0x548901]]);
return _0x5776a4;

},'setVendorAttribute':function(_0x7ad204,_0x455e5b,_0xf7bc2c){
var _0x39c426=_0x455e5b['charAt'](0x0)['toUpperCase']()+_0x455e5b['substr'](0x1);
_0x7ad204[_0x455e5b]='undefined'!==typeof _0x7ad204['imageSmoothingEnabled']?_0x7ad204['ms'+_0x39c426]=_0x7ad204['moz'+_0x39c426]=_0x7ad204['o'+_0x39c426]=_0xf7bc2c:_0x7ad204['ms'+_0x39c426]=_0x7ad204['moz'+_0x39c426]=_0x7ad204['webkit'+_0x39c426]=_0x7ad204['o'+_0x39c426]=_0xf7bc2c;

},'getVendorAttribute':function(_0x45c0b9,_0x2068c4){
var _0x2c10fa=_0x2068c4['charAt'](0x0)['toUpperCase']()+_0x2068c4['substr'](0x1);
return'undefined'!==typeof _0x45c0b9['imageSmoothingEnabled']?_0x45c0b9[_0x2068c4]||_0x45c0b9['ms'+_0x2c10fa]||_0x45c0b9['moz'+_0x2c10fa]||_0x45c0b9['o'+_0x2c10fa]:_0x45c0b9[_0x2068c4]||_0x45c0b9['ms'+_0x2c10fa]||_0x45c0b9['moz'+_0x2c10fa]||_0x45c0b9['webkit'+_0x2c10fa]||_0x45c0b9['o'+_0x2c10fa];

},'normalizeVendorAttribute':function(_0x553ae3,_0x3b5a6b){
var _0x32affa=ig['getVendorAttribute'](_0x553ae3,_0x3b5a6b);
!_0x553ae3[_0x3b5a6b]&&_0x32affa&&(_0x553ae3[_0x3b5a6b]=_0x32affa);

},'getImagePixels':function(_0x46c9f8,_0x53c0cf,_0x5cbe6e,_0x550ab6,_0x1d1737){
var _0x4aff49=ig['$new']('canvas');
_0x4aff49['width']=_0x46c9f8['width'];
_0x4aff49['height']=_0x46c9f8['height'];
var _0xff527c=_0x4aff49['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x4aff49,_0xff527c);
var _0x418809=ig['getVendorAttribute'](_0xff527c,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0xff527c,'getImageDataHD');
var _0x59bd66=_0x46c9f8['width']/_0x418809,_0x6d151d=_0x46c9f8['height']/_0x418809;
_0x4aff49['width']=Math['ceil'](_0x59bd66);
_0x4aff49['height']=Math['ceil'](_0x6d151d);
_0xff527c['drawImage'](_0x46c9f8,0x0,0x0,_0x59bd66,_0x6d151d);
return 0x1===_0x418809?_0xff527c['getImageData'](_0x53c0cf,_0x5cbe6e,_0x550ab6,_0x1d1737):_0xff527c['getImageDataHD'](_0x53c0cf,_0x5cbe6e,_0x550ab6,_0x1d1737);

},'module':function(_0xe32349){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0xe32349]&&ig['modules'][_0xe32349]['body'])throw'Module\x20\x27'+_0xe32349+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0xe32349,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0xe32349]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x11bfb4){
ig['_current']['body']=_0x11bfb4;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0xc47c0d){
ig['resources']['push'](_0xc47c0d);

},'setNocache':function(_0x2665af){
ig['nocache']=_0x2665af?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x59f35f,_0x356db7){
ig['modules'][_0x59f35f]={
'name':_0x59f35f,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x35af76=ig['prefix']+ig['lib']+_0x59f35f['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x59c9a1=ig['$new']('script');
_0x59c9a1['type']='text/javascript';
_0x59c9a1['src']=_0x35af76;
_0x59c9a1['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x59c9a1['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x59f35f+'\x20at\x20'+_0x35af76+'\x20required\x20from\x20'+_0x356db7;

};
ig['$']('head')[0x0]['appendChild'](_0x59c9a1);

},'_execModules':function(){
for(var _0x3f1fdb=!0x1,_0x3082fa=0x0;
_0x3082fa<ig['_loadQueue']['length'];
_0x3082fa++){
for(var _0xf91687=ig['_loadQueue'][_0x3082fa],_0x1b739c=!0x0,_0x353032=0x0;
_0x353032<_0xf91687['requires']['length'];
_0x353032++){
var _0x5ed87b=_0xf91687['requires'][_0x353032];
ig['modules'][_0x5ed87b]?ig['modules'][_0x5ed87b]['loaded']||(_0x1b739c=!0x1):(_0x1b739c=!0x1,ig['_loadScript'](_0x5ed87b,_0xf91687['name']));

}_0x1b739c&&_0xf91687['body']&&(ig['_loadQueue']['splice'](_0x3082fa,0x1),_0xf91687['loaded']=!0x0,_0xf91687['body'](),_0x3f1fdb=!0x0,_0x3082fa--);

}if(_0x3f1fdb)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x3f1fdb=[];
for(_0x3082fa=0x0;
_0x3082fa<ig['_loadQueue']['length'];
_0x3082fa++){
_0x1b739c=[];
_0x5ed87b=ig['_loadQueue'][_0x3082fa]['requires'];
for(_0x353032=0x0;
_0x353032<_0x5ed87b['length'];
_0x353032++)_0xf91687=ig['modules'][_0x5ed87b[_0x353032]],(!_0xf91687||!_0xf91687['loaded'])&&_0x1b739c['push'](_0x5ed87b[_0x353032]);
_0x3f1fdb['push'](ig['_loadQueue'][_0x3082fa]['name']+'\x20(requires:\x20'+_0x1b739c['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x3f1fdb['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x54b8b3['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x54b8b3['innerWidth'],'height':_0x54b8b3['innerHeight']
};
ig['ua']['screen']={
'width':_0x54b8b3['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x54b8b3['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x54b8b3||_0x54b8b3['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x54b8b3['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x54b8b3,'requestAnimationFrame');
if(_0x54b8b3['requestAnimationFrame']){
var _0x16bcc9=0x1,_0x52ca26={

};
_0x54b8b3['ig']['setAnimation']=function(_0x4c37b7){
var _0x362d41=_0x16bcc9++;
_0x52ca26[_0x362d41]=!0x0;
var _0x488f55=function(){
_0x52ca26[_0x362d41]&&(_0x54b8b3['requestAnimationFrame'](_0x488f55),_0x4c37b7());

};
_0x54b8b3['requestAnimationFrame'](_0x488f55);
return _0x362d41;

};
_0x54b8b3['ig']['clearAnimation']=function(_0x530a9c){
delete _0x52ca26[_0x530a9c];

};

}else _0x54b8b3['ig']['setAnimation']=function(_0x32b6c4){
return _0x54b8b3['setInterval'](_0x32b6c4,0x3e8/0x3c);

},_0x54b8b3['ig']['clearAnimation']=function(_0x4072d9){
_0x54b8b3['clearInterval'](_0x4072d9);

};
var _0x395d1f=!0x1,_0x3c8d19=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x3ff144=0x0;
_0x54b8b3['ig']['Class']=function(){

};
var _0x1b337c=function(_0x35a915){
var _0x27514c=this['prototype'],_0x4ba76d={

},_0x5d9363;
for(_0x5d9363 in _0x35a915)'function'==typeof _0x35a915[_0x5d9363]&&'function'==typeof _0x27514c[_0x5d9363]&&_0x3c8d19['test'](_0x35a915[_0x5d9363])?(_0x4ba76d[_0x5d9363]=_0x27514c[_0x5d9363],_0x27514c[_0x5d9363]=function(_0x346806,_0x52fa15){
return function(){
var _0x184b14=this['parent'];
this['parent']=_0x4ba76d[_0x346806];
var _0x54b72a=_0x52fa15['apply'](this,arguments);
this['parent']=_0x184b14;
return _0x54b72a;

};

}(_0x5d9363,_0x35a915[_0x5d9363])):_0x27514c[_0x5d9363]=_0x35a915[_0x5d9363];

};
_0x54b8b3['ig']['Class']['extend']=function(_0x506390){
function _0x34600a(){
if(!_0x395d1f){
if(this['staticInstantiate']){
var _0xfe2d23=this['staticInstantiate']['apply'](this,arguments);
if(_0xfe2d23)return _0xfe2d23;

}for(var _0x132061 in this)'object'==typeof this[_0x132061]&&(this[_0x132061]=ig['copy'](this[_0x132061]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x31d972=this['prototype'];
_0x395d1f=!0x0;
var _0x563357=new this();
_0x395d1f=!0x1;
for(var _0x3085c3 in _0x506390)_0x563357[_0x3085c3]='function'==typeof _0x506390[_0x3085c3]&&'function'==typeof _0x31d972[_0x3085c3]&&_0x3c8d19['test'](_0x506390[_0x3085c3])?function(_0x2b7c5c,_0x13829a){
return function(){
var _0x2a5811=this['parent'];
this['parent']=_0x31d972[_0x2b7c5c];
var _0x95200e=_0x13829a['apply'](this,arguments);
this['parent']=_0x2a5811;
return _0x95200e;

};

}(_0x3085c3,_0x506390[_0x3085c3]):_0x506390[_0x3085c3];
_0x34600a['prototype']=_0x563357;
_0x34600a['prototype']['constructor']=_0x34600a;
_0x34600a['extend']=_0x54b8b3['ig']['Class']['extend'];
_0x34600a['inject']=_0x1b337c;
_0x34600a['classId']=_0x563357['classId']=++_0x3ff144;
return _0x34600a;

};
_0x54b8b3['ImpactMixin']&&ig['merge'](ig,_0x54b8b3['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x56ddbd){
return ig['Image']['cache'][_0x56ddbd]||null;

},'init':function(_0x252cc8){
this['path']=_0x252cc8;
this['load']();

},'load':function(_0x12764f){
this['loaded']?_0x12764f&&_0x12764f(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x12764f||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x4487ee){
var _0x1efcba=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x325320=this['width']*_0x4487ee,_0xcc3c8=this['height']*_0x4487ee,_0x41d593=ig['$new']('canvas');
_0x41d593['width']=_0x325320;
_0x41d593['height']=_0xcc3c8;
for(var _0x1c7cf8=_0x41d593['getContext']('2d'),_0x4d14ec=_0x1c7cf8['getImageData'](0x0,0x0,_0x325320,_0xcc3c8),_0x2c7d1d=0x0;
_0x2c7d1d<_0xcc3c8;
_0x2c7d1d++)for(var _0xcf1d3c=0x0;
_0xcf1d3c<_0x325320;
_0xcf1d3c++){
var _0x3b7e0d=0x4*(Math['floor'](_0x2c7d1d/_0x4487ee)*this['width']+Math['floor'](_0xcf1d3c/_0x4487ee)),_0x5d0fe5=0x4*(_0x2c7d1d*_0x325320+_0xcf1d3c);
_0x4d14ec['data'][_0x5d0fe5]=_0x1efcba['data'][_0x3b7e0d];
_0x4d14ec['data'][_0x5d0fe5+0x1]=_0x1efcba['data'][_0x3b7e0d+0x1];
_0x4d14ec['data'][_0x5d0fe5+0x2]=_0x1efcba['data'][_0x3b7e0d+0x2];
_0x4d14ec['data'][_0x5d0fe5+0x3]=_0x1efcba['data'][_0x3b7e0d+0x3];

}_0x1c7cf8['putImageData'](_0x4d14ec,0x0,0x0);
this['data']=_0x41d593;

},'draw':function(_0x83be9c,_0x407c52,_0x130268,_0x4b98c9,_0x2df48f,_0x157920){
if(this['loaded']){
var _0x119cfa=ig['system']['scale'];
_0x2df48f=(_0x2df48f?_0x2df48f:this['width'])*_0x119cfa;
_0x157920=(_0x157920?_0x157920:this['height'])*_0x119cfa;
ig['system']['context']['drawImage'](this['data'],_0x130268?_0x130268*_0x119cfa:0x0,_0x4b98c9?_0x4b98c9*_0x119cfa:0x0,_0x2df48f,_0x157920,ig['system']['getDrawPos'](_0x83be9c),ig['system']['getDrawPos'](_0x407c52),_0x2df48f,_0x157920);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x4a699f,_0x4f1577,_0x138dc9,_0x184cae,_0x3a31d8,_0x1aff8c,_0x15b317){
_0x3a31d8=_0x3a31d8?_0x3a31d8:_0x184cae;
if(this['loaded']&&!(_0x184cae>this['width']||_0x3a31d8>this['height'])){
var _0x4c61c4=ig['system']['scale'],_0xc72451=Math['floor'](_0x184cae*_0x4c61c4),_0xcd8822=Math['floor'](_0x3a31d8*_0x4c61c4),_0x216490=_0x1aff8c?-0x1:0x1,_0x8f25c3=_0x15b317?-0x1:0x1;
if(_0x1aff8c||_0x15b317)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x216490,_0x8f25c3);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x138dc9*_0x184cae)%this['width']*_0x4c61c4,Math['floor'](_0x138dc9*_0x184cae/this['width'])*_0x3a31d8*_0x4c61c4,_0xc72451,_0xcd8822,ig['system']['getDrawPos'](_0x4a699f)*_0x216490-(_0x1aff8c?_0xc72451:0x0),ig['system']['getDrawPos'](_0x4f1577)*_0x8f25c3-(_0x15b317?_0xcd8822:0x0),_0xc72451,_0xcd8822);
(_0x1aff8c||_0x15b317)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x3b5b29 in ig['Image']['cache'])ig['Image']['cache'][_0x3b5b29]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3adc41){
this['_loadMetrics'](this['data']);
this['parent'](_0x3adc41);

},'widthForString':function(_0xd29faa){
if(-0x1!==_0xd29faa['indexOf']('\x0a')){
_0xd29faa=_0xd29faa['split']('\x0a');
for(var _0xa42952=0x0,_0xa7576e=0x0;
_0xa7576e<_0xd29faa['length'];
_0xa7576e++)_0xa42952=Math['max'](_0xa42952,this['_widthForLine'](_0xd29faa[_0xa7576e]));
return _0xa42952;

}return this['_widthForLine'](_0xd29faa);

},'_widthForLine':function(_0x313ef3){
for(var _0x6505de=0x0,_0x111b60=0x0;
_0x111b60<_0x313ef3['length'];
_0x111b60++)_0x6505de+=this['widthMap'][_0x313ef3['charCodeAt'](_0x111b60)-this['firstChar']]+this['letterSpacing'];
return _0x6505de;

},'heightForString':function(_0x5bb986){
return _0x5bb986['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x3a321f,_0x2811b9,_0x3ae338,_0x144697){
'string'!=typeof _0x3a321f&&(_0x3a321f=_0x3a321f['toString']());
if(-0x1!==_0x3a321f['indexOf']('\x0a')){
_0x3a321f=_0x3a321f['split']('\x0a');
for(var _0xbb59a9=this['height']+this['lineSpacing'],_0xd70b5a=0x0;
_0xd70b5a<_0x3a321f['length'];
_0xd70b5a++)this['draw'](_0x3a321f[_0xd70b5a],_0x2811b9,_0x3ae338+_0xd70b5a*_0xbb59a9,_0x144697);

}else{
if(_0x144697==ig['Font']['ALIGN']['RIGHT']||_0x144697==ig['Font']['ALIGN']['CENTER'])_0xd70b5a=this['_widthForLine'](_0x3a321f),_0x2811b9-=_0x144697==ig['Font']['ALIGN']['CENTER']?_0xd70b5a/0x2:_0xd70b5a;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0xd70b5a=0x0;
_0xd70b5a<_0x3a321f['length'];
_0xd70b5a++)_0x144697=_0x3a321f['charCodeAt'](_0xd70b5a),_0x2811b9+=this['_drawChar'](_0x144697-this['firstChar'],_0x2811b9,_0x3ae338);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x3a321f['length'];

}
},'_drawChar':function(_0x49296b,_0x190028,_0x1b15fa){
if(!this['loaded']||0x0>_0x49296b||_0x49296b>=this['indices']['length'])return 0x0;
var _0x2f6eb1=ig['system']['scale'],_0x262c49=this['widthMap'][_0x49296b]*_0x2f6eb1,_0x587a8a=(this['height']-0x2)*_0x2f6eb1;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x49296b]*_0x2f6eb1,0x0,_0x262c49,_0x587a8a,ig['system']['getDrawPos'](_0x190028),ig['system']['getDrawPos'](_0x1b15fa),_0x262c49,_0x587a8a);
return this['widthMap'][_0x49296b]+this['letterSpacing'];

},'_loadMetrics':function(_0x41e3b4){
this['height']=_0x41e3b4['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x4712f4=ig['getImagePixels'](_0x41e3b4,0x0,_0x41e3b4['height']-0x1,_0x41e3b4['width'],0x1),_0x20b32e=0x0,_0x20f574=0x0,_0x5060af=0x0;
_0x5060af<_0x41e3b4['width'];
_0x5060af++){
var _0x3b33ac=0x4*_0x5060af+0x3;
0x7f<_0x4712f4['data'][_0x3b33ac]?_0x20f574++:0x80>_0x4712f4['data'][_0x3b33ac]&&_0x20f574&&(this['widthMap']['push'](_0x20f574),this['indices']['push'](_0x5060af-_0x20f574),_0x20b32e++,_0x20f574=0x0);

}this['widthMap']['push'](_0x20f574);
this['indices']['push'](_0x5060af-_0x20f574);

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
for(var _0x995acb=new Audio(),_0x1a2d64=0x0;
_0x1a2d64<ig['Sound']['use']['length'];
_0x1a2d64++){
var _0x469ba6=ig['Sound']['use'][_0x1a2d64];
if(_0x995acb['canPlayType'](_0x469ba6['mime'])){
this['format']=_0x469ba6;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x4e826f,_0x472f0c,_0xd31bd1){
var _0x512d5d=ig['prefix']+_0x4e826f['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x4e826f]){
if(_0x472f0c&&this['clips'][_0x4e826f]['length']<ig['Sound']['channels'])for(_0x472f0c=this['clips'][_0x4e826f]['length'];
_0x472f0c<ig['Sound']['channels'];
_0x472f0c++){
var _0x51ad09=new Audio(_0x512d5d);
_0x51ad09['load']();
this['clips'][_0x4e826f]['push'](_0x51ad09);

}return this['clips'][_0x4e826f][0x0];

}var _0x39abc9=new Audio(_0x512d5d);
_0xd31bd1&&(_0x39abc9['addEventListener']('canplaythrough',function _0x24ae61(_0x53747c){
_0x39abc9['removeEventListener']('canplaythrough',_0x24ae61,!0x1);
_0xd31bd1(_0x4e826f,!0x0,_0x53747c);

},!0x1),_0x39abc9['addEventListener']('error',function(_0x3ef107){
_0xd31bd1(_0x4e826f,!0x1,_0x3ef107);

},!0x1));
_0x39abc9['preload']='auto';
_0x39abc9['load']();
this['clips'][_0x4e826f]=[_0x39abc9];
if(_0x472f0c)for(_0x472f0c=0x1;
_0x472f0c<ig['Sound']['channels'];
_0x472f0c++)_0x51ad09=new Audio(_0x512d5d),_0x51ad09['load'](),this['clips'][_0x4e826f]['push'](_0x51ad09);
return _0x39abc9;

},'get':function(_0xf59b31){
_0xf59b31=this['clips'][_0xf59b31];
for(var _0x270a25=0x0,_0x220612;
_0x220612=_0xf59b31[_0x270a25++];
)if(_0x220612['paused']||_0x220612['ended'])return _0x220612['ended']&&(_0x220612['currentTime']=0x0),_0x220612;
_0xf59b31[0x0]['pause']();
_0xf59b31[0x0]['currentTime']=0x0;
return _0xf59b31[0x0];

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

},'add':function(_0x302f09,_0x54d45b){
if(ig['Sound']['enabled']){
var _0x44ac8d=ig['soundManager']['load'](_0x302f09 instanceof ig['Sound']?_0x302f09['path']:_0x302f09,!0x1);
_0x44ac8d['loop']=this['_loop'];
_0x44ac8d['volume']=this['_volume'];
_0x44ac8d['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x44ac8d);
_0x54d45b&&(this['namedTracks'][_0x54d45b]=_0x44ac8d);
this['currentTrack']||(this['currentTrack']=_0x44ac8d);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x190a97){
if(_0x190a97&&this['namedTracks'][_0x190a97])_0x190a97=this['namedTracks'][_0x190a97],_0x190a97!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x190a97);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x536eff){
this['_loop']=_0x536eff;
for(var _0x2b7342 in this['tracks'])this['tracks'][_0x2b7342]['loop']=_0x536eff;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x6deea2){
this['_volume']=_0x6deea2['limit'](0x0,0x1);
for(var _0x2fba21 in this['tracks'])this['tracks'][_0x2fba21]['volume']=this['_volume'];

},'fadeOut':function(_0x57ee36){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x57ee36),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x1b1281=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x1b1281?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x1b1281;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x259c54,_0x1941bc){
this['path']=_0x259c54;
this['multiChannel']=!0x1!==_0x1941bc;
this['load']();

},'load':function(_0x17896b){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x17896b):ig['addResource'](this):_0x17896b&&_0x17896b(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x224d6a,_0x34db81){
this['gameClass']=_0x224d6a;
this['resources']=_0x34db81;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x2f0cdb=0x0;
_0x2f0cdb<this['resources']['length'];
_0x2f0cdb++)this['_unloaded']['push'](this['resources'][_0x2f0cdb]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x15fd47=0x0;
_0x15fd47<this['resources']['length'];
_0x15fd47++)this['loadResource'](this['resources'][_0x15fd47]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x26ff11){
_0x26ff11['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x2dd126,_0x2fd94e){
if(_0x2fd94e)this['_unloaded']['erase'](_0x2dd126);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x2dd126;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0xa4c7fa){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0xa4c7fa||0x0;

},'set':function(_0x32509f){
this['target']=_0x32509f||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x2ecc18=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x2ecc18;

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
var _0x4044ec=Date['now']();
ig['Timer']['time']+=Math['min']((_0x4044ec-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x4044ec;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x10a495,_0x3c7a1b,_0x4d562b,_0x31c73c,_0x9511c1){
this['fps']=_0x3c7a1b;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x10a495);
this['resize'](_0x4d562b,_0x31c73c,_0x9511c1);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x3188ee,_0x28192d,_0x4253a0){
this['width']=_0x3188ee;
this['height']=_0x28192d;
this['scale']=_0x4253a0||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x523e9c){
this['running']?this['newGameClass']=_0x523e9c:this['setGameNow'](_0x523e9c);

},'setGameNow':function(_0xce23db){
ig['game']=new _0xce23db();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5d3924){
if('function'==typeof _0x5d3924['run'])this['delegate']=_0x5d3924,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this));
this['running']=!0x0;

},'clear':function(_0x2147fc){
this['context']['fillStyle']=_0x2147fc;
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
'AUTHENTIC':function(_0x9d887d){
return Math['round'](_0x9d887d)*this['scale'];

},'SMOOTH':function(_0x1de076){
return Math['round'](_0x1de076*this['scale']);

},'SUBPIXEL':function(_0x2ae5a2){
return _0x2ae5a2*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x2dd1c5,_0x2bbcd9){
ig['setVendorAttribute'](_0x2bbcd9,'imageSmoothingEnabled',!0x1);
_0x2dd1c5['style']['imageRendering']='-moz-crisp-edges';
_0x2dd1c5['style']['imageRendering']='-o-crisp-edges';
_0x2dd1c5['style']['imageRendering']='-webkit-optimize-contrast';
_0x2dd1c5['style']['imageRendering']='crisp-edges';
_0x2dd1c5['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x16a427,_0x5b2136){
ig['setVendorAttribute'](_0x5b2136,'imageSmoothingEnabled',!0x0);
_0x16a427['style']['imageRendering']='';
_0x16a427['style']['msInterpolationMode']='';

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
var _0x5ca8bf=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x5ca8bf,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x5ca8bf,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x5ca8bf,!0x1);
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

},'mousewheel':function(_0x213eef){
var _0x6c501a=this['bindings'][0x0<(_0x213eef['wheelDelta']?_0x213eef['wheelDelta']:-0x1*_0x213eef['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x6c501a&&(this['actions'][_0x6c501a]=!0x0,this['presses'][_0x6c501a]=!0x0,this['delayedKeyup'][_0x6c501a]=!0x0,_0x213eef['stopPropagation'](),_0x213eef['preventDefault']());

},'mousemove':function(_0xad2b9e){
var _0x2e169a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2e169a=ig['system']['scale']*(_0x2e169a/ ig['system']['realWidth']),_0x5264e7={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5264e7=ig['system']['canvas']['getBoundingClientRect']());
_0xad2b9e=_0xad2b9e['touches']?_0xad2b9e['touches'][0x0]:_0xad2b9e;
this['mouse']['x']=(_0xad2b9e['clientX']-_0x5264e7['left'])/_0x2e169a;
this['mouse']['y']=(_0xad2b9e['clientY']-_0x5264e7['top'])/_0x2e169a;

},'contextmenu':function(_0x31d166){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x31d166['stopPropagation'](),_0x31d166['preventDefault']());

},'keydown':function(_0x24dd19){
var _0x27f419=_0x24dd19['target']['tagName'];
if(!('INPUT'==_0x27f419||'TEXTAREA'==_0x27f419))if(_0x27f419='keydown'==_0x24dd19['type']?_0x24dd19['keyCode']:0x2==_0x24dd19['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x24dd19['type']||'mousedown'==_0x24dd19['type'])&&this['mousemove'](_0x24dd19),_0x27f419=this['bindings'][_0x27f419])this['actions'][_0x27f419]=!0x0,this['locks'][_0x27f419]||(this['presses'][_0x27f419]=!0x0,this['locks'][_0x27f419]=!0x0),_0x24dd19['stopPropagation'](),_0x24dd19['preventDefault']();

},'keyup':function(_0x3e3401){
var _0x466d31=_0x3e3401['target']['tagName'];
if(!('INPUT'==_0x466d31||'TEXTAREA'==_0x466d31))if(_0x466d31=this['bindings']['keyup'==_0x3e3401['type']?_0x3e3401['keyCode']:0x2==_0x3e3401['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x466d31]=!0x0,_0x3e3401['stopPropagation'](),_0x3e3401['preventDefault']();

},'devicemotion':function(_0x3839ee){
this['accel']=_0x3839ee['accelerationIncludingGravity'];

},'bind':function(_0x2bc0ee,_0x35c493){
0x0>_0x2bc0ee?this['initMouse']():0x0<_0x2bc0ee&&this['initKeyboard']();
this['bindings'][_0x2bc0ee]=_0x35c493;

},'bindTouch':function(_0x501ee4,_0x3a9103){
var _0x5257f8=ig['$'](_0x501ee4),_0x18f87b=this;
_0x5257f8['addEventListener']('touchstart',function(_0x31e223){
_0x18f87b['touchStart'](_0x31e223,_0x3a9103);

},!0x1);
_0x5257f8['addEventListener']('touchend',function(_0x48135a){
_0x18f87b['touchEnd'](_0x48135a,_0x3a9103);

},!0x1);
_0x5257f8['addEventListener']('MSPointerDown',function(_0x1d781a){
_0x18f87b['touchStart'](_0x1d781a,_0x3a9103);

},!0x1);
_0x5257f8['addEventListener']('MSPointerUp',function(_0x279f00){
_0x18f87b['touchEnd'](_0x279f00,_0x3a9103);

},!0x1);

},'unbind':function(_0x46ef90){
this['delayedKeyup'][this['bindings'][_0x46ef90]]=!0x0;
this['bindings'][_0x46ef90]=null;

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

},'state':function(_0x4aa870){
return this['actions'][_0x4aa870];

},'pressed':function(_0x14f2e6){
return this['presses'][_0x14f2e6];

},'released':function(_0x3d94f6){
return!!this['delayedKeyup'][_0x3d94f6];

},'clearPressed':function(){
for(var _0x1461b6 in this['delayedKeyup'])this['actions'][_0x1461b6]=!0x1,this['locks'][_0x1461b6]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x29fb48,_0x198571){
this['actions'][_0x198571]=!0x0;
this['presses'][_0x198571]=!0x0;
_0x29fb48['stopPropagation']();
_0x29fb48['preventDefault']();
return!0x1;

},'touchEnd':function(_0x581086,_0x4fae32){
this['delayedKeyup'][_0x4fae32]=!0x0;
_0x581086['stopPropagation']();
_0x581086['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x38c52a,_0x142782,_0x10e8a8,_0x2500ae,_0x9cf2b3,_0x298613,_0x12f208){
ig['system']=new ig['System'](_0x38c52a,_0x10e8a8,_0x2500ae,_0x9cf2b3,_0x298613||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x12f208||ig['Loader'])(_0x142782,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x345091,_0x21df82,_0x1a2878){
this['width']=_0x21df82;
this['height']=_0x1a2878;
this['image']=new ig['Image'](_0x345091);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x39a598,_0x400e39,_0x574279,_0x205c1d){
this['sheet']=_0x39a598;
this['pivot']={
'x':_0x39a598['width']/0x2,'y':_0x39a598['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x400e39;
this['sequence']=_0x574279;
this['stop']=!!_0x205c1d;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x4898d2){
this['timer']['set'](this['frameTime']*-_0x4898d2-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x2be28a=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x2be28a/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x2be28a%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x522e97,_0x527789){
var _0x447f29=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x522e97>ig['system']['width']||_0x527789>ig['system']['height']||(0x0>_0x522e97+_0x447f29||0x0>_0x527789+_0x447f29)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x522e97,_0x527789,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x522e97+this['pivot']['x']),ig['system']['getDrawPos'](_0x527789+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x1ab824,_0x108acf,_0x12aa63){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x1ab824;
this['pos']['y']=this['last']['y']=_0x108acf;
ig['merge'](this,_0x12aa63);

},'reset':function(_0x525eac,_0x6b7096,_0x18be57){
var _0x229883=this['constructor']['prototype'];
this['pos']['x']=_0x525eac;
this['pos']['y']=_0x6b7096;
this['last']['x']=_0x525eac;
this['last']['y']=_0x6b7096;
this['vel']['x']=_0x229883['vel']['x'];
this['vel']['y']=_0x229883['vel']['y'];
this['accel']['x']=_0x229883['accel']['x'];
this['accel']['y']=_0x229883['accel']['y'];
this['health']=_0x229883['health'];
this['_killed']=_0x229883['_killed'];
this['standing']=_0x229883['standing'];
this['type']=_0x229883['type'];
this['checkAgainst']=_0x229883['checkAgainst'];
this['collides']=_0x229883['collides'];
ig['merge'](this,_0x18be57);

},'addAnim':function(_0x3e3437,_0x4c8027,_0x389a75,_0x2dce9b){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x3e3437+'\x20to.';
_0x4c8027=new ig['Animation'](this['animSheet'],_0x4c8027,_0x389a75,_0x2dce9b);
this['anims'][_0x3e3437]=_0x4c8027;
this['currentAnim']||(this['currentAnim']=_0x4c8027);
return _0x4c8027;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x48ed6=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x48ed6);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x14b176,_0x19159e,_0x2c19a3,_0x23290d){
return _0x19159e?(_0x14b176+_0x19159e*ig['system']['tick'])['limit'](-_0x23290d,_0x23290d):_0x2c19a3?(_0x19159e=_0x2c19a3*ig['system']['tick'],0x0<_0x14b176-_0x19159e?_0x14b176-_0x19159e:0x0>_0x14b176+_0x19159e?_0x14b176+_0x19159e:0x0):_0x14b176['limit'](-_0x23290d,_0x23290d);

},'handleMovementTrace':function(_0x3e1984){
this['standing']=!0x1;
_0x3e1984['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x3e1984['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3e1984['collision']['slope']){
var _0x304096=_0x3e1984['collision']['slope'];
if(0x0<this['bounciness']){
var _0x20d461=this['vel']['x']*_0x304096['nx']+this['vel']['y']*_0x304096['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x304096['nx']*_0x20d461)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x304096['ny']*_0x20d461)*this['bounciness'];

}else _0x20d461=(this['vel']['x']*_0x304096['x']+this['vel']['y']*_0x304096['y'])/(_0x304096['x']*_0x304096['x']+_0x304096['y']*_0x304096['y']),this['vel']['x']=_0x304096['x']*_0x20d461,this['vel']['y']=_0x304096['y']*_0x20d461,_0x304096=Math['atan2'](_0x304096['x'],_0x304096['y']),_0x304096>this['slopeStanding']['min']&&_0x304096<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x3e1984['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x2d906b){
this['health']-=_0x2d906b;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x413f71){
return!(this['pos']['x']>=_0x413f71['pos']['x']+_0x413f71['size']['x']||this['pos']['x']+this['size']['x']<=_0x413f71['pos']['x']||this['pos']['y']>=_0x413f71['pos']['y']+_0x413f71['size']['y']||this['pos']['y']+this['size']['y']<=_0x413f71['pos']['y']);

},'distanceTo':function(_0x57ccdf){
var _0x48b81a=this['pos']['x']+this['size']['x']/0x2-(_0x57ccdf['pos']['x']+_0x57ccdf['size']['x']/0x2);
_0x57ccdf=this['pos']['y']+this['size']['y']/0x2-(_0x57ccdf['pos']['y']+_0x57ccdf['size']['y']/0x2);
return Math['sqrt'](_0x48b81a*_0x48b81a+_0x57ccdf*_0x57ccdf);

},'angleTo':function(_0x3c1dde){
return Math['atan2'](_0x3c1dde['pos']['y']+_0x3c1dde['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3c1dde['pos']['x']+_0x3c1dde['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x35a7d9,_0x58760e){
_0x35a7d9['checkAgainst']&_0x58760e['type']&&_0x35a7d9['check'](_0x58760e);
_0x58760e['checkAgainst']&_0x35a7d9['type']&&_0x58760e['check'](_0x35a7d9);
_0x35a7d9['collides']&&_0x58760e['collides']&&_0x35a7d9['collides']+_0x58760e['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x35a7d9,_0x58760e);

};
ig['Entity']['solveCollision']=function(_0x1fd5f8,_0xd77ae4){
var _0x3435d4=null;
if(_0x1fd5f8['collides']==ig['Entity']['COLLIDES']['LITE']||_0xd77ae4['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3435d4=_0x1fd5f8;
else if(_0xd77ae4['collides']==ig['Entity']['COLLIDES']['LITE']||_0x1fd5f8['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3435d4=_0xd77ae4;
_0x1fd5f8['last']['x']+_0x1fd5f8['size']['x']>_0xd77ae4['last']['x']&&_0x1fd5f8['last']['x']<_0xd77ae4['last']['x']+_0xd77ae4['size']['x']?(_0x1fd5f8['last']['y']<_0xd77ae4['last']['y']?ig['Entity']['seperateOnYAxis'](_0x1fd5f8,_0xd77ae4,_0x3435d4):ig['Entity']['seperateOnYAxis'](_0xd77ae4,_0x1fd5f8,_0x3435d4),_0x1fd5f8['collideWith'](_0xd77ae4,'y'),_0xd77ae4['collideWith'](_0x1fd5f8,'y')):_0x1fd5f8['last']['y']+_0x1fd5f8['size']['y']>_0xd77ae4['last']['y']&&_0x1fd5f8['last']['y']<_0xd77ae4['last']['y']+_0xd77ae4['size']['y']&&(_0x1fd5f8['last']['x']<_0xd77ae4['last']['x']?ig['Entity']['seperateOnXAxis'](_0x1fd5f8,_0xd77ae4,_0x3435d4):ig['Entity']['seperateOnXAxis'](_0xd77ae4,_0x1fd5f8,_0x3435d4),_0x1fd5f8['collideWith'](_0xd77ae4,'x'),_0xd77ae4['collideWith'](_0x1fd5f8,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x3323e0,_0xc7b67b,_0x612d28){
var _0x375ee3=_0x3323e0['pos']['x']+_0x3323e0['size']['x']-_0xc7b67b['pos']['x'];
_0x612d28?(_0x612d28['vel']['x']=-_0x612d28['vel']['x']*_0x612d28['bounciness']+(_0x3323e0===_0x612d28?_0xc7b67b:_0x3323e0)['vel']['x'],_0xc7b67b=ig['game']['collisionMap']['trace'](_0x612d28['pos']['x'],_0x612d28['pos']['y'],_0x612d28==_0x3323e0?-_0x375ee3:_0x375ee3,0x0,_0x612d28['size']['x'],_0x612d28['size']['y']),_0x612d28['pos']['x']=_0xc7b67b['pos']['x']):(_0x612d28=(_0x3323e0['vel']['x']-_0xc7b67b['vel']['x'])/0x2,_0x3323e0['vel']['x']=-_0x612d28,_0xc7b67b['vel']['x']=_0x612d28,_0x612d28=ig['game']['collisionMap']['trace'](_0x3323e0['pos']['x'],_0x3323e0['pos']['y'],-_0x375ee3/0x2,0x0,_0x3323e0['size']['x'],_0x3323e0['size']['y']),_0x3323e0['pos']['x']=Math['floor'](_0x612d28['pos']['x']),_0x3323e0=ig['game']['collisionMap']['trace'](_0xc7b67b['pos']['x'],_0xc7b67b['pos']['y'],_0x375ee3/0x2,0x0,_0xc7b67b['size']['x'],_0xc7b67b['size']['y']),_0xc7b67b['pos']['x']=Math['ceil'](_0x3323e0['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x1264a6,_0x158fdf,_0xda2cfa){
var _0x3ab94d=_0x1264a6['pos']['y']+_0x1264a6['size']['y']-_0x158fdf['pos']['y'];
if(_0xda2cfa){
_0x158fdf=_0x1264a6===_0xda2cfa?_0x158fdf:_0x1264a6;
_0xda2cfa['vel']['y']=-_0xda2cfa['vel']['y']*_0xda2cfa['bounciness']+_0x158fdf['vel']['y'];
var _0x3ed0f8=0x0;
_0xda2cfa==_0x1264a6&&Math['abs'](_0xda2cfa['vel']['y']-_0x158fdf['vel']['y'])<_0xda2cfa['minBounceVelocity']&&(_0xda2cfa['standing']=!0x0,_0x3ed0f8=_0x158fdf['vel']['x']*ig['system']['tick']);
_0x1264a6=ig['game']['collisionMap']['trace'](_0xda2cfa['pos']['x'],_0xda2cfa['pos']['y'],_0x3ed0f8,_0xda2cfa==_0x1264a6?-_0x3ab94d:_0x3ab94d,_0xda2cfa['size']['x'],_0xda2cfa['size']['y']);
_0xda2cfa['pos']['y']=_0x1264a6['pos']['y'];
_0xda2cfa['pos']['x']=_0x1264a6['pos']['x'];

}else ig['game']['gravity']&&(_0x158fdf['standing']||0x0<_0x1264a6['vel']['y'])?(_0xda2cfa=ig['game']['collisionMap']['trace'](_0x1264a6['pos']['x'],_0x1264a6['pos']['y'],0x0,-(_0x1264a6['pos']['y']+_0x1264a6['size']['y']-_0x158fdf['pos']['y']),_0x1264a6['size']['x'],_0x1264a6['size']['y']),_0x1264a6['pos']['y']=_0xda2cfa['pos']['y'],0x0<_0x1264a6['bounciness']&&_0x1264a6['vel']['y']>_0x1264a6['minBounceVelocity']?_0x1264a6['vel']['y']*=-_0x1264a6['bounciness']:(_0x1264a6['standing']=!0x0,_0x1264a6['vel']['y']=0x0)):(_0xda2cfa=(_0x1264a6['vel']['y']-_0x158fdf['vel']['y'])/0x2,_0x1264a6['vel']['y']=-_0xda2cfa,_0x158fdf['vel']['y']=_0xda2cfa,_0x3ed0f8=_0x158fdf['vel']['x']*ig['system']['tick'],_0xda2cfa=ig['game']['collisionMap']['trace'](_0x1264a6['pos']['x'],_0x1264a6['pos']['y'],_0x3ed0f8,-_0x3ab94d/0x2,_0x1264a6['size']['x'],_0x1264a6['size']['y']),_0x1264a6['pos']['y']=_0xda2cfa['pos']['y'],_0x1264a6=ig['game']['collisionMap']['trace'](_0x158fdf['pos']['x'],_0x158fdf['pos']['y'],0x0,_0x3ab94d/0x2,_0x158fdf['size']['x'],_0x158fdf['size']['y']),_0x158fdf['pos']['y']=_0x1264a6['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x311899,_0x43e95f){
this['tilesize']=_0x311899;
this['data']=_0x43e95f;
this['height']=_0x43e95f['length'];
this['width']=_0x43e95f[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0xe09fc3,_0x3205ce){
var _0x142973=Math['floor'](_0xe09fc3/this['tilesize']),_0x5611de=Math['floor'](_0x3205ce/this['tilesize']);
return 0x0<=_0x142973&&_0x142973<this['width']&&0x0<=_0x5611de&&_0x5611de<this['height']?this['data'][_0x5611de][_0x142973]:0x0;

},'setTile':function(_0x21fdfe,_0x1d73e5,_0x513c22){
_0x21fdfe=Math['floor'](_0x21fdfe/this['tilesize']);
_0x1d73e5=Math['floor'](_0x1d73e5/this['tilesize']);
0x0<=_0x21fdfe&&_0x21fdfe<this['width']&&0x0<=_0x1d73e5&&_0x1d73e5<this['height']&&(this['data'][_0x1d73e5][_0x21fdfe]=_0x513c22);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x199ec8,_0x17f003,_0x2696d4){
this['parent'](_0x199ec8,_0x17f003);
this['tiledef']=_0x2696d4||ig['CollisionMap']['defaultTileDef'];
for(var _0x58faeb in this['tiledef'])_0x58faeb|0x0>this['lastSlope']&&(this['lastSlope']=_0x58faeb|0x0);

},'trace':function(_0x3a4742,_0x562798,_0x52e8e5,_0x1a9c6d,_0x1847bc,_0x3981f4){
var _0x5cd800={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3a4742,'y':_0x562798
},'tile':{
'x':0x0,'y':0x0
}
},_0x1dd574=Math['ceil'](Math['max'](Math['abs'](_0x52e8e5),Math['abs'](_0x1a9c6d))/this['tilesize']);
if(0x1<_0x1dd574)for(var _0x5a3eb4=_0x52e8e5/_0x1dd574,_0x2a9b8f=_0x1a9c6d/_0x1dd574,_0x150ec8=0x0;
_0x150ec8<_0x1dd574&&(_0x5a3eb4||_0x2a9b8f)&&!(this['_traceStep'](_0x5cd800,_0x3a4742,_0x562798,_0x5a3eb4,_0x2a9b8f,_0x1847bc,_0x3981f4,_0x52e8e5,_0x1a9c6d,_0x150ec8),_0x3a4742=_0x5cd800['pos']['x'],_0x562798=_0x5cd800['pos']['y'],_0x5cd800['collision']['x']&&(_0x52e8e5=_0x5a3eb4=0x0),_0x5cd800['collision']['y']&&(_0x1a9c6d=_0x2a9b8f=0x0),_0x5cd800['collision']['slope']);
_0x150ec8++);
else this['_traceStep'](_0x5cd800,_0x3a4742,_0x562798,_0x52e8e5,_0x1a9c6d,_0x1847bc,_0x3981f4,_0x52e8e5,_0x1a9c6d,0x0);
return _0x5cd800;

},'_traceStep':function(_0x2c8c0a,_0x30ca86,_0x12082b,_0x553b4e,_0x3f51de,_0x14c98c,_0x2e1ee2,_0x10e527,_0x547e32,_0x485b6b){
_0x2c8c0a['pos']['x']+=_0x553b4e;
_0x2c8c0a['pos']['y']+=_0x3f51de;
var _0x1ff3bd=0x0;
if(_0x553b4e){
var _0x22d465=0x0<_0x553b4e?_0x14c98c:0x0,_0x399085=0x0>_0x553b4e?this['tilesize']:0x0,_0x1ff3bd=Math['max'](Math['floor'](_0x12082b/this['tilesize']),0x0),_0x1aec69=Math['min'](Math['ceil']((_0x12082b+_0x2e1ee2)/this['tilesize']),this['height']);
_0x553b4e=Math['floor']((_0x2c8c0a['pos']['x']+_0x22d465)/this['tilesize']);
var _0x9333d0=Math['floor']((_0x30ca86+_0x22d465)/this['tilesize']);
if(0x0<_0x485b6b||_0x553b4e==_0x9333d0||0x0>_0x9333d0||_0x9333d0>=this['width'])_0x9333d0=-0x1;
if(0x0<=_0x553b4e&&_0x553b4e<this['width'])for(var _0x33582b=_0x1ff3bd;
_0x33582b<_0x1aec69&&!(-0x1!=_0x9333d0&&(_0x1ff3bd=this['data'][_0x33582b][_0x9333d0],0x1<_0x1ff3bd&&_0x1ff3bd<=this['lastSlope']&&this['_checkTileDef'](_0x2c8c0a,_0x1ff3bd,_0x30ca86,_0x12082b,_0x10e527,_0x547e32,_0x14c98c,_0x2e1ee2,_0x9333d0,_0x33582b)));
_0x33582b++)if(_0x1ff3bd=this['data'][_0x33582b][_0x553b4e],0x1==_0x1ff3bd||_0x1ff3bd>this['lastSlope']||0x1<_0x1ff3bd&&this['_checkTileDef'](_0x2c8c0a,_0x1ff3bd,_0x30ca86,_0x12082b,_0x10e527,_0x547e32,_0x14c98c,_0x2e1ee2,_0x553b4e,_0x33582b)){
if(0x1<_0x1ff3bd&&_0x1ff3bd<=this['lastSlope']&&_0x2c8c0a['collision']['slope'])break;
_0x2c8c0a['collision']['x']=!0x0;
_0x2c8c0a['tile']['x']=_0x1ff3bd;
_0x30ca86=_0x2c8c0a['pos']['x']=_0x553b4e*this['tilesize']-_0x22d465+_0x399085;
_0x10e527=0x0;
break;

}
}if(_0x3f51de){
_0x22d465=0x0<_0x3f51de?_0x2e1ee2:0x0;
_0x3f51de=0x0>_0x3f51de?this['tilesize']:0x0;
_0x1ff3bd=Math['max'](Math['floor'](_0x2c8c0a['pos']['x']/this['tilesize']),0x0);
_0x399085=Math['min'](Math['ceil']((_0x2c8c0a['pos']['x']+_0x14c98c)/this['tilesize']),this['width']);
_0x33582b=Math['floor']((_0x2c8c0a['pos']['y']+_0x22d465)/this['tilesize']);
_0x1aec69=Math['floor']((_0x12082b+_0x22d465)/this['tilesize']);
if(0x0<_0x485b6b||_0x33582b==_0x1aec69||0x0>_0x1aec69||_0x1aec69>=this['height'])_0x1aec69=-0x1;
if(0x0<=_0x33582b&&_0x33582b<this['height'])for(_0x553b4e=_0x1ff3bd;
_0x553b4e<_0x399085&&!(-0x1!=_0x1aec69&&(_0x1ff3bd=this['data'][_0x1aec69][_0x553b4e],0x1<_0x1ff3bd&&_0x1ff3bd<=this['lastSlope']&&this['_checkTileDef'](_0x2c8c0a,_0x1ff3bd,_0x30ca86,_0x12082b,_0x10e527,_0x547e32,_0x14c98c,_0x2e1ee2,_0x553b4e,_0x1aec69)));
_0x553b4e++)if(_0x1ff3bd=this['data'][_0x33582b][_0x553b4e],0x1==_0x1ff3bd||_0x1ff3bd>this['lastSlope']||0x1<_0x1ff3bd&&this['_checkTileDef'](_0x2c8c0a,_0x1ff3bd,_0x30ca86,_0x12082b,_0x10e527,_0x547e32,_0x14c98c,_0x2e1ee2,_0x553b4e,_0x33582b)){
if(0x1<_0x1ff3bd&&_0x1ff3bd<=this['lastSlope']&&_0x2c8c0a['collision']['slope'])break;
_0x2c8c0a['collision']['y']=!0x0;
_0x2c8c0a['tile']['y']=_0x1ff3bd;
_0x2c8c0a['pos']['y']=_0x33582b*this['tilesize']-_0x22d465+_0x3f51de;
break;

}
}
},'_checkTileDef':function(_0x2f2bd4,_0x5013de,_0x470722,_0x695f0,_0x4b14c5,_0x155b26,_0x28d95b,_0x797607,_0x159b41,_0x5f2ad6){
var _0x166b1f=this['tiledef'][_0x5013de];
if(!_0x166b1f)return!0x1;
_0x5013de=(_0x166b1f[0x2]-_0x166b1f[0x0])*this['tilesize'];
var _0x2e9d8b=(_0x166b1f[0x3]-_0x166b1f[0x1])*this['tilesize'],_0x4ec065=_0x166b1f[0x4];
_0x28d95b=_0x470722+_0x4b14c5+(0x0>_0x2e9d8b?_0x28d95b:0x0)-(_0x159b41+_0x166b1f[0x0])*this['tilesize'];
_0x797607=_0x695f0+_0x155b26+(0x0<_0x5013de?_0x797607:0x0)-(_0x5f2ad6+_0x166b1f[0x1])*this['tilesize'];
if(0x0<_0x5013de*_0x797607-_0x2e9d8b*_0x28d95b){
if(0x0>_0x4b14c5*-_0x2e9d8b+_0x155b26*_0x5013de)return _0x4ec065;
_0x159b41=Math['sqrt'](_0x5013de*_0x5013de+_0x2e9d8b*_0x2e9d8b);
_0x5f2ad6=_0x2e9d8b/_0x159b41;
_0x159b41=-_0x5013de/_0x159b41;
var _0x46319f=_0x28d95b*_0x5f2ad6+_0x797607*_0x159b41,_0x166b1f=_0x5f2ad6*_0x46319f,_0x46319f=_0x159b41*_0x46319f;
if(_0x166b1f*_0x166b1f+_0x46319f*_0x46319f>=_0x4b14c5*_0x4b14c5+_0x155b26*_0x155b26)return _0x4ec065||0.5>_0x5013de*(_0x797607-_0x155b26)-_0x2e9d8b*(_0x28d95b-_0x4b14c5);
_0x2f2bd4['pos']['x']=_0x470722+_0x4b14c5-_0x166b1f;
_0x2f2bd4['pos']['y']=_0x695f0+_0x155b26-_0x46319f;
_0x2f2bd4['collision']['slope']={
'x':_0x5013de,'y':_0x2e9d8b,'nx':_0x5f2ad6,'ny':_0x159b41
};
return!0x0;

}return!0x1;

}
});
var _0x18d4ad=0x1/0x3,_0x1e92a2=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x1e92a2,!0x0],6:[0x0,_0x1e92a2,0x1,_0x18d4ad,!0x0],7:[0x0,_0x18d4ad,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x1e92a2,0x1,0x1,0x0,!0x0],43:[_0x18d4ad,0x1,_0x1e92a2,0x0,!0x0],54:[0x0,0x1,_0x18d4ad,0x0,!0x0],27:[0x0,0x0,0x1,_0x18d4ad,!0x0],28:[0x0,_0x18d4ad,0x1,_0x1e92a2,!0x0],29:[0x0,_0x1e92a2,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x18d4ad,0x1,!0x0],44:[_0x18d4ad,0x0,_0x1e92a2,0x1,!0x0],55:[_0x1e92a2,0x0,0x1,0x1,!0x0],16:[0x1,_0x18d4ad,0x0,0x0,!0x0],17:[0x1,_0x1e92a2,0x0,_0x18d4ad,!0x0],18:[0x1,0x1,0x0,_0x1e92a2,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x18d4ad,0x1,0x0,0x0,!0x0],41:[_0x1e92a2,0x1,_0x18d4ad,0x0,!0x0],52:[0x1,0x1,_0x1e92a2,0x0,!0x0],38:[0x1,_0x1e92a2,0x0,0x1,!0x0],39:[0x1,_0x18d4ad,0x0,_0x1e92a2,!0x0],40:[0x1,0x0,0x0,_0x18d4ad,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x1e92a2,0x1,!0x0],42:[_0x1e92a2,0x0,_0x18d4ad,0x1,!0x0],53:[_0x18d4ad,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x27b5fe,_0x3c2783,_0xf6c86d,_0x30c8e1){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x27b5fe+_0xf6c86d,'y':_0x3c2783+_0x30c8e1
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

},'init':function(_0x368e93,_0x5754ea,_0x4e141a){
this['parent'](_0x368e93,_0x5754ea);
this['setTileset'](_0x4e141a);

},'setTileset':function(_0x5673c2){
this['tilesetName']=_0x5673c2 instanceof ig['Image']?_0x5673c2['path']:_0x5673c2;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x196965,_0x210a4d){
this['scroll']['x']=_0x196965/this['distance'];
this['scroll']['y']=_0x210a4d/this['distance'];

},'preRenderMapToChunks':function(){
var _0x3bf318=this['width']*this['tilesize']*ig['system']['scale'],_0x47f6f0=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x3bf318,_0x47f6f0),this['chunkSize']);
var _0x543974=Math['ceil'](_0x3bf318/this['chunkSize']),_0x410d8a=Math['ceil'](_0x47f6f0/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x520a86=0x0;
_0x520a86<_0x410d8a;
_0x520a86++){
this['preRenderedChunks'][_0x520a86]=[];
for(var _0x4c80c4=0x0;
_0x4c80c4<_0x543974;
_0x4c80c4++)this['preRenderedChunks'][_0x520a86][_0x4c80c4]=this['preRenderChunk'](_0x4c80c4,_0x520a86,_0x4c80c4==_0x543974-0x1?_0x3bf318-_0x4c80c4*this['chunkSize']:this['chunkSize'],_0x520a86==_0x410d8a-0x1?_0x47f6f0-_0x520a86*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x4d4dd3,_0x2ff75a,_0x3508b6,_0x51357f){
var _0x5033ab=_0x3508b6/this['tilesize']/ ig['system']['scale']+0x1,_0x7e3186=_0x51357f/this['tilesize']/ ig['system']['scale']+0x1,_0x299011=_0x4d4dd3*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x4176a7=_0x2ff75a*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x4d4dd3=Math['floor'](_0x4d4dd3*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x2ff75a=Math['floor'](_0x2ff75a*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x1ccfad=ig['$new']('canvas');
_0x1ccfad['width']=_0x3508b6;
_0x1ccfad['height']=_0x51357f;
_0x1ccfad['retinaResolutionEnabled']=!0x1;
_0x51357f=_0x1ccfad['getContext']('2d');
ig['System']['scaleMode'](_0x1ccfad,_0x51357f);
_0x3508b6=ig['system']['context'];
ig['system']['context']=_0x51357f;
for(_0x51357f=0x0;
_0x51357f<_0x5033ab;
_0x51357f++)for(var _0x506eda=0x0;
_0x506eda<_0x7e3186;
_0x506eda++)if(_0x51357f+_0x4d4dd3<this['width']&&_0x506eda+_0x2ff75a<this['height']){
var _0x333dc3=this['data'][_0x506eda+_0x2ff75a][_0x51357f+_0x4d4dd3];
_0x333dc3&&this['tiles']['drawTile'](_0x51357f*this['tilesize']-_0x299011,_0x506eda*this['tilesize']-_0x4176a7,_0x333dc3-0x1,this['tilesize']);

}ig['system']['context']=_0x3508b6;
return _0x1ccfad;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x52170c=ig['system']['getDrawPos'](this['scroll']['x']),_0x372719=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0xefcbc2=this['width']*this['tilesize']*ig['system']['scale'],_0x52170c=(_0x52170c%_0xefcbc2+_0xefcbc2)%_0xefcbc2,_0xefcbc2=this['height']*this['tilesize']*ig['system']['scale'],_0x372719=(_0x372719%_0xefcbc2+_0xefcbc2)%_0xefcbc2;
var _0xefcbc2=Math['max'](Math['floor'](_0x52170c/this['chunkSize']),0x0),_0x4712b7=Math['max'](Math['floor'](_0x372719/this['chunkSize']),0x0),_0x446c46=Math['ceil']((_0x52170c+ig['system']['realWidth'])/this['chunkSize']),_0x42b07a=Math['ceil']((_0x372719+ig['system']['realHeight'])/this['chunkSize']),_0x525247=this['preRenderedChunks'][0x0]['length'],_0x2dd431=this['preRenderedChunks']['length'];
this['repeat']||(_0x446c46=Math['min'](_0x446c46,_0x525247),_0x42b07a=Math['min'](_0x42b07a,_0x2dd431));
for(var _0xcf134a=0x0;
_0x4712b7<_0x42b07a;
_0x4712b7++){
for(var _0x285357=0x0,_0x3d7d2d=_0xefcbc2;
_0x3d7d2d<_0x446c46;
_0x3d7d2d++){
var _0x280777=this['preRenderedChunks'][_0x4712b7%_0x2dd431][_0x3d7d2d%_0x525247],_0x2d0aaf=-_0x52170c+_0x3d7d2d*this['chunkSize']-_0x285357,_0x120db3=-_0x372719+_0x4712b7*this['chunkSize']-_0xcf134a;
ig['system']['context']['drawImage'](_0x280777,_0x2d0aaf,_0x120db3);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x2d0aaf,_0x120db3,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x280777['width']<this['chunkSize']&&_0x2d0aaf+_0x280777['width']<ig['system']['realWidth']&&(_0x285357+=this['chunkSize']-_0x280777['width'],_0x446c46++);

}this['repeat']&&_0x280777['height']<this['chunkSize']&&_0x120db3+_0x280777['height']<ig['system']['realHeight']&&(_0xcf134a+=this['chunkSize']-_0x280777['height'],_0x42b07a++);

}
},'drawTiled':function(){
for(var _0x2a40fa=0x0,_0x2dba5f=null,_0x54583c=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x1124a5=(this['scroll']['y']/this['tilesize'])['toInt'](),_0xa64b15=this['scroll']['x']%this['tilesize'],_0x4cb2fa=this['scroll']['y']%this['tilesize'],_0x21b6f1=-_0xa64b15-this['tilesize'],_0xa64b15=ig['system']['width']+this['tilesize']-_0xa64b15,_0x56b195=ig['system']['height']+this['tilesize']-_0x4cb2fa,_0x3b5857=-0x1,_0x4cb2fa=-_0x4cb2fa-this['tilesize'];
_0x4cb2fa<_0x56b195;
_0x3b5857++,_0x4cb2fa+=this['tilesize']){
var _0x2f02c3=_0x3b5857+_0x1124a5;
if(_0x2f02c3>=this['height']||0x0>_0x2f02c3){
if(!this['repeat'])continue;
_0x2f02c3=(_0x2f02c3%this['height']+this['height'])%this['height'];

}for(var _0xe8c90e=-0x1,_0x1d0dd3=_0x21b6f1;
_0x1d0dd3<_0xa64b15;
_0xe8c90e++,_0x1d0dd3+=this['tilesize']){
_0x2a40fa=_0xe8c90e+_0x54583c;
if(_0x2a40fa>=this['width']||0x0>_0x2a40fa){
if(!this['repeat'])continue;
_0x2a40fa=(_0x2a40fa%this['width']+this['width'])%this['width'];

}if(_0x2a40fa=this['data'][_0x2f02c3][_0x2a40fa])(_0x2dba5f=this['anims'][_0x2a40fa-0x1])?_0x2dba5f['draw'](_0x1d0dd3,_0x4cb2fa):this['tiles']['drawTile'](_0x1d0dd3,_0x4cb2fa,_0x2a40fa-0x1,this['tilesize']);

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

},'loadLevel':function(_0x4067b6){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0xc3a6dd=0x0;
_0xc3a6dd<_0x4067b6['entities']['length'];
_0xc3a6dd++){
var _0x53a395=_0x4067b6['entities'][_0xc3a6dd];
this['spawnEntity'](_0x53a395['type'],_0x53a395['x'],_0x53a395['y'],_0x53a395['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0xc3a6dd=0x0;
_0xc3a6dd<_0x4067b6['layer']['length'];
_0xc3a6dd++)if(_0x53a395=_0x4067b6['layer'][_0xc3a6dd],'collision'==_0x53a395['name'])this['collisionMap']=new ig['CollisionMap'](_0x53a395['tilesize'],_0x53a395['data']);
else{
var _0x101f46=new ig['BackgroundMap'](_0x53a395['tilesize'],_0x53a395['data'],_0x53a395['tilesetName']);
_0x101f46['anims']=this['backgroundAnims'][_0x53a395['tilesetName']]||{

};
_0x101f46['repeat']=_0x53a395['repeat'];
_0x101f46['distance']=_0x53a395['distance'];
_0x101f46['foreground']=!!_0x53a395['foreground'];
_0x101f46['preRender']=!!_0x53a395['preRender'];
_0x101f46['name']=_0x53a395['name'];
this['backgroundMaps']['push'](_0x101f46);

}for(_0xc3a6dd=0x0;
_0xc3a6dd<this['entities']['length'];
_0xc3a6dd++)this['entities'][_0xc3a6dd]['ready']();

},'loadLevelDeferred':function(_0x5dfe23){
this['_levelToLoad']=_0x5dfe23;

},'getMapByName':function(_0x4f372c){
if('collision'==_0x4f372c)return this['collisionMap'];
for(var _0x40b62a=0x0;
_0x40b62a<this['backgroundMaps']['length'];
_0x40b62a++)if(this['backgroundMaps'][_0x40b62a]['name']==_0x4f372c)return this['backgroundMaps'][_0x40b62a];
return null;

},'getEntityByName':function(_0x3ae32f){
return this['namedEntities'][_0x3ae32f];

},'getEntitiesByType':function(_0x32bb08){
_0x32bb08='string'===typeof _0x32bb08?ig['global'][_0x32bb08]:_0x32bb08;
for(var _0x3ff32d=[],_0x340a37=0x0;
_0x340a37<this['entities']['length'];
_0x340a37++){
var _0x434e80=this['entities'][_0x340a37];
_0x434e80 instanceof _0x32bb08&&!_0x434e80['_killed']&&_0x3ff32d['push'](_0x434e80);

}return _0x3ff32d;

},'spawnEntity':function(_0x72a53,_0x2b9081,_0x3a7364,_0x5a934c){
var _0x3ec9eb='string'===typeof _0x72a53?ig['global'][_0x72a53]:_0x72a53;
if(!_0x3ec9eb)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x72a53;
_0x72a53=new _0x3ec9eb(_0x2b9081,_0x3a7364,_0x5a934c||{

});
this['entities']['push'](_0x72a53);
_0x72a53['name']&&(this['namedEntities'][_0x72a53['name']]=_0x72a53);
return _0x72a53;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x3cc03d){
_0x3cc03d['name']&&delete this['namedEntities'][_0x3cc03d['name']];
_0x3cc03d['_killed']=!0x0;
_0x3cc03d['type']=ig['Entity']['TYPE']['NONE'];
_0x3cc03d['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x3cc03d['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x3cc03d);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0xc2c92f=0x0;
_0xc2c92f<this['_deferredKill']['length'];
_0xc2c92f++)this['_deferredKill'][_0xc2c92f]['erase'](),this['entities']['erase'](this['_deferredKill'][_0xc2c92f]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x1d5aee in this['backgroundAnims']){
var _0xc2c92f=this['backgroundAnims'][_0x1d5aee],_0x30782b;
for(_0x30782b in _0xc2c92f)_0xc2c92f[_0x30782b]['update']();

}
},'updateEntities':function(){
for(var _0x1e1358=0x0;
_0x1e1358<this['entities']['length'];
_0x1e1358++){
var _0x2b8987=this['entities'][_0x1e1358];
_0x2b8987['_killed']||_0x2b8987['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x18eeaf;
for(_0x18eeaf=0x0;
_0x18eeaf<this['backgroundMaps']['length'];
_0x18eeaf++){
var _0x796297=this['backgroundMaps'][_0x18eeaf];
if(_0x796297['foreground'])break;
_0x796297['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x796297['draw']();

}this['drawEntities']();
for(_0x18eeaf;
_0x18eeaf<this['backgroundMaps']['length'];
_0x18eeaf++)_0x796297=this['backgroundMaps'][_0x18eeaf],_0x796297['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x796297['draw']();

},'drawEntities':function(){
for(var _0x36139e=0x0;
_0x36139e<this['entities']['length'];
_0x36139e++)this['entities'][_0x36139e]['draw']();

},'checkEntities':function(){
for(var _0x1f6c48={

},_0x4bd7ee=0x0;
_0x4bd7ee<this['entities']['length'];
_0x4bd7ee++){
var _0x137eb1=this['entities'][_0x4bd7ee];
if(!(_0x137eb1['type']==ig['Entity']['TYPE']['NONE']&&_0x137eb1['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x137eb1['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x30614a={

},_0xd9de82=Math['floor'](_0x137eb1['pos']['y']/this['cellSize']),_0x51c165=Math['floor']((_0x137eb1['pos']['x']+_0x137eb1['size']['x'])/this['cellSize'])+0x1,_0x2b5120=Math['floor']((_0x137eb1['pos']['y']+_0x137eb1['size']['y'])/this['cellSize'])+0x1,_0x58d9a0=Math['floor'](_0x137eb1['pos']['x']/this['cellSize']);
_0x58d9a0<_0x51c165;
_0x58d9a0++)for(var _0x815503=_0xd9de82;
_0x815503<_0x2b5120;
_0x815503++)if(_0x1f6c48[_0x58d9a0])if(_0x1f6c48[_0x58d9a0][_0x815503]){
for(var _0x4752ad=_0x1f6c48[_0x58d9a0][_0x815503],_0x49ae76=0x0;
_0x49ae76<_0x4752ad['length'];
_0x49ae76++)_0x137eb1['touches'](_0x4752ad[_0x49ae76])&&!_0x30614a[_0x4752ad[_0x49ae76]['id']]&&(_0x30614a[_0x4752ad[_0x49ae76]['id']]=!0x0,ig['Entity']['checkPair'](_0x137eb1,_0x4752ad[_0x49ae76]));
_0x4752ad['push'](_0x137eb1);

}else _0x1f6c48[_0x58d9a0][_0x815503]=[_0x137eb1];
else _0x1f6c48[_0x58d9a0]={

},_0x1f6c48[_0x58d9a0][_0x815503]=[_0x137eb1];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x471e04,_0x22ad55){
return _0x471e04['zIndex']-_0x22ad55['zIndex'];

},'POS_X':function(_0x2c9c48,_0x431824){
return _0x2c9c48['pos']['x']+_0x2c9c48['size']['x']-(_0x431824['pos']['x']+_0x431824['size']['x']);

},'POS_Y':function(_0x6baf5b,_0x35ef2f){
return _0x6baf5b['pos']['y']+_0x6baf5b['size']['y']-(_0x35ef2f['pos']['y']+_0x35ef2f['size']['y']);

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
'CRISP':function(_0x2333b2,_0x2f466f){
_0x2f466f['imageSmoothingEnabled']=_0x2f466f['msImageSmoothingEnabled']=_0x2f466f['mozImageSmoothingEnabled']=_0x2f466f['oImageSmoothingEnabled']=!0x1;
_0x2333b2['style']['imageRendering']='-moz-crisp-edges';
_0x2333b2['style']['imageRendering']='-o-crisp-edges';
_0x2333b2['style']['imageRendering']='-webkit-optimize-contrast';
_0x2333b2['style']['imageRendering']='crisp-edges';
_0x2333b2['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x12bf5e,_0xd30e56){
_0xd30e56['imageSmoothingEnabled']=_0xd30e56['msImageSmoothingEnabled']=_0xd30e56['mozImageSmoothingEnabled']=_0xd30e56['oImageSmoothingEnabled']=!0x0;
_0x12bf5e['style']['imageRendering']='';
_0x12bf5e['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x26d5e7=!0x1;
try{
_0x26d5e7=window['self']!==window['top'],!0x1===_0x26d5e7&&(_0x26d5e7=0x0<window['frames']['length']);

}catch(_0x1d47b7){
_0x26d5e7=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x4e12b8){
var _0x4baa41=_0x4e12b8['target']['tagName'];
if(!('INPUT'==_0x4baa41||'TEXTAREA'==_0x4baa41))if(_0x4baa41='keydown'==_0x4e12b8['type']?_0x4e12b8['keyCode']:0x2==_0x4e12b8['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x26d5e7&&0x0>_0x4baa41&&window['focus'](),('touchstart'==_0x4e12b8['type']||'mousedown'==_0x4e12b8['type'])&&this['mousemove'](_0x4e12b8),_0x4baa41=this['bindings'][_0x4baa41])this['actions'][_0x4baa41]=!0x0,this['locks'][_0x4baa41]||(this['presses'][_0x4baa41]=!0x0,this['locks'][_0x4baa41]=!0x0),_0x4e12b8['stopPropagation'](),_0x4e12b8['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x127008){
var _0x473f90=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0xdbc1a3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xdbc1a3=ig['system']['canvas']['getBoundingClientRect']());
_0x127008=_0x127008['touches']?_0x127008['touches'][0x0]:_0x127008;
this['mouse']['x']=(_0x127008['clientX']-_0xdbc1a3['left'])/_0x473f90;
this['mouse']['y']=(_0x127008['clientY']-_0xdbc1a3['top'])/_0x473f90;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x26fa41){

}
},'keyup':function(_0x2e02cd){
var _0x1b2967=_0x2e02cd['target']['tagName'];
if(!('INPUT'==_0x1b2967||'TEXTAREA'==_0x1b2967))if(_0x1b2967=this['bindings']['keyup'==_0x2e02cd['type']?_0x2e02cd['keyCode']:0x2==_0x2e02cd['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x1b2967]=!0x0;
_0x2e02cd['stopPropagation']();
_0x2e02cd['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x527082){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
var _0x2dd371=[{
'ext':'woff','format':'woff'
},{
'ext':'ttf','format':'truetype'
}];
this['fonts']=[];
for(var _0x2e2f8a in fonts){
var _0x2c8858={

};
_0x2c8858['name']=fonts[_0x2e2f8a];
_0x2c8858['source']='media/fonts/'+fonts[_0x2e2f8a];
this['fonts']['push'](_0x2c8858);

}if(0x0<this['fonts']['length']){
_0x2e2f8a=document['createElement']('style');
_0x2e2f8a['type']='text/css';
for(var _0x2c8858='',_0x15910b=0x0;
_0x15910b<this['fonts']['length'];
_0x15910b++){
for(var _0x4f8eec=this['fonts'][_0x15910b],_0x2c8858=_0x2c8858+('@font-face\x20{
font-family:\x20\x27'+_0x4f8eec['name']+'\x27;
src:'),_0x3e0e4e=0x0;
_0x3e0e4e<_0x2dd371['length'];
_0x3e0e4e++){
var _0x3ad922=_0x2dd371[_0x3e0e4e],_0x3ad922='url(\x27'+_0x4f8eec['source']+'.'+_0x3ad922['ext']+'\x27)\x20format(\x27'+_0x3ad922['format']+'\x27)';
_0x3e0e4e<_0x2dd371['length']-0x1&&(_0x3ad922+=',');
_0x2c8858+=_0x3ad922;

}_0x2c8858+='
}';

}_0x2e2f8a['appendChild'](document['createTextNode'](_0x2c8858));
document['head']['appendChild'](_0x2e2f8a);

}
},'isValid':function(){
for(var _0xbd283b=0x0;
_0xbd283b<this['fonts']['length'];
_0xbd283b++)if(!this['_isValidName'](this['fonts'][_0xbd283b]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2bdf82){
return-0x1==_0x2bdf82['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0xc4579e,_0x443dad){
this['onload']=_0xc4579e;
this['onerror']=_0x443dad;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x1cf854=[],_0x16f1ad=0x0;
_0x16f1ad<this['fontInfo']['fonts']['length'];
_0x16f1ad++){
var _0x51c580=new FontFaceObserver(this['fontInfo']['fonts'][_0x16f1ad]['name']);
_0x1cf854['push'](_0x51c580['load']());

}Promise['all'](_0x1cf854)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x7d4f7d,_0x2cc4be,_0x31048b,_0x3fab92){
if(this['JQUERYAVAILABLE'])_0x7d4f7d['on'](_0x2cc4be,_0x31048b);
else _0x7d4f7d['addEventListener'](_0x2cc4be,_0x31048b,_0x3fab92);

},'create':function(_0x5a28e8){
return this['JQUERYAVAILABLE']?$('<'+_0x5a28e8+'>'):ig['$new'](_0x5a28e8);

},'getElementByClass':function(_0x3fddf9){
return this['JQUERYAVAILABLE']?$('.'+_0x3fddf9):document['getElementsByClassName'](_0x3fddf9);

},'getElementById':function(_0x48990e){
return this['JQUERYAVAILABLE']?0x0<$(_0x48990e)['length']?$(_0x48990e):null:ig['$'](_0x48990e);

},'appendChild':function(_0x1443e4,_0x2a7dec){
this['JQUERYAVAILABLE']?_0x1443e4['append'](_0x2a7dec):_0x1443e4['appendChild'](_0x2a7dec);

},'appendToBody':function(_0x32a8aa){
this['JQUERYAVAILABLE']?$('body')['append'](_0x32a8aa):document['body']['appendChild'](_0x32a8aa);

},'resize':function(_0xfb16f0,_0x513771,_0x12018e){
if(this['JQUERYAVAILABLE'])_0xfb16f0['width'](_0x513771['toFixed'](0x2)),_0xfb16f0['height'](_0x12018e['toFixed'](0x2));
else{
var _0x63a21f=_0xfb16f0['style']['visibility'];
_0x513771='width:'+_0x513771['toFixed'](0x2)+'px;
\x20height:'+_0x12018e['toFixed'](0x2)+'px;
';
this['attr'](_0xfb16f0,'style',_0x513771);
_0xfb16f0['style']['visibility']=_0x63a21f;

}
},'resizeOffsetLeft':function(_0x42c370,_0x4498b7,_0x2ba750,_0x877338){
if(this['JQUERYAVAILABLE'])_0x42c370['width'](_0x4498b7['toFixed'](0x2)),_0x42c370['height'](_0x2ba750['toFixed'](0x2)),_0x42c370['css']('left',_0x877338);
else{
var _0x315e96=_0x42c370['style']['visibility'];
_0x4498b7='width:'+_0x4498b7['toFixed'](0x2)+'px;
\x20height:'+_0x2ba750['toFixed'](0x2)+'px;
\x20left:\x20'+_0x877338['toFixed'](0x2)+'px;
';
this['attr'](_0x42c370,'style',_0x4498b7);
_0x42c370['style']['visibility']=_0x315e96;

}
},'resizeOffset':function(_0x4e6074,_0x4bc2eb,_0x28154d,_0x23a1b3,_0x1d4a6b){
if(this['JQUERYAVAILABLE'])_0x4e6074['width'](_0x4bc2eb['toFixed'](0x2)),_0x4e6074['height'](_0x28154d['toFixed'](0x2)),_0x4e6074['css']('left',_0x23a1b3),_0x4e6074['css']('top',_0x1d4a6b);
else{
var _0x415747=_0x4e6074['style']['visibility'];
_0x4bc2eb='width:'+_0x4bc2eb['toFixed'](0x2)+'px;
\x20height:'+_0x28154d['toFixed'](0x2)+'px;
\x20left:\x20'+_0x23a1b3['toFixed'](0x2)+'px;
\x20top:\x20'+_0x1d4a6b['toFixed'](0x2)+'px;
';
this['attr'](_0x4e6074,'style',_0x4bc2eb);
_0x4e6074['style']['visibility']=_0x415747;

}
},'css':function(_0x25647b,_0x51f819){
if(this['JQUERYAVAILABLE'])_0x25647b['css'](_0x51f819);
else{
var _0x1ab23f='',_0x24ec40;
for(_0x24ec40 in _0x51f819)_0x1ab23f+=_0x24ec40+':'+_0x51f819[_0x24ec40]+';
';
this['attr'](_0x25647b,'style',_0x1ab23f);

}
},'getOffsets':function(_0xdd597e){
return this['JQUERYAVAILABLE']?(_0xdd597e=_0xdd597e['offset'](),{
'left':_0xdd597e['left'],'top':_0xdd597e['top']
}):{
'left':_0xdd597e['offsetLeft'],'top':_0xdd597e['offsetTop']
};

},'attr':function(_0x3ba022,_0x2c887b,_0x1fc75b){
if('undefined'===typeof _0x1fc75b)return this['JQUERYAVAILABLE']?_0x3ba022['attr'](_0x2c887b):_0x3ba022['getAttribute'](_0x2c887b);
this['JQUERYAVAILABLE']?_0x3ba022['attr'](_0x2c887b,_0x1fc75b):_0x3ba022['setAttribute'](_0x2c887b,_0x1fc75b);

},'show':function(_0x2ebaca){
_0x2ebaca&&'undefined'!==typeof _0x2ebaca&&(this['JQUERYAVAILABLE']?(_0x2ebaca['show'](),_0x2ebaca['css']('visibility','visible')):_0x2ebaca&&(_0x2ebaca['style']?_0x2ebaca['style']['visibility']='visible':_0x2ebaca[0x0]&&(_0x2ebaca[0x0]['style']['visibility']='visible')));

},'hide':function(_0x3c5f1c){
_0x3c5f1c&&'undefined'!==typeof _0x3c5f1c&&(this['JQUERYAVAILABLE']?(_0x3c5f1c['hide'](),_0x3c5f1c['css']('visibility','hidden')):_0x3c5f1c&&(_0x3c5f1c['style']?_0x3c5f1c['style']['visibility']='hidden':_0x3c5f1c[0x0]&&(_0x3c5f1c[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x12a91a){
for(var _0x1fce64=window['location']['search']['substring'](0x1)['split']('&'),_0x519db0=0x0;
_0x519db0<_0x1fce64['length'];
_0x519db0++){
var _0x193980=_0x1fce64[_0x519db0]['match'](/([^=]+?)=(.+)/);
if(_0x193980&&decodeURIComponent(_0x193980[0x1])==_0x12a91a)return decodeURIComponent(_0x193980[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x40c628=this['getQueryVariable']('device');
if(_0x40c628)switch(_0x40c628){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x27b95e=this['getQueryVariable']('force-rotate');
if(_0x27b95e)switch(_0x27b95e){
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
Vector2=function(_0x382bf2,_0x4b870e){
this['x']=_0x382bf2||0x0;
this['y']=_0x4b870e||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x1fd945){
typeof _0x1fd945===this['valType']&&(this['y']=_0x1fd945);
return this['y'];

},'col':function(_0x11d91d){
typeof _0x11d91d===this['valType']&&(this['x']=_0x11d91d);
return this['x'];

},'add':function(_0x2e4b90){
_0x2e4b90 instanceof Vector2?(this['x']+=_0x2e4b90['x'],this['y']+=_0x2e4b90['y']):(this['x']+=_0x2e4b90,this['y']+=_0x2e4b90);
return this;

},'sub':function(_0x578e82){
_0x578e82 instanceof Vector2?(this['x']-=_0x578e82['x'],this['y']-=_0x578e82['y']):(this['x']-=_0x578e82,this['y']-=_0x578e82);
return this;

},'mul':function(_0x4a7253){
_0x4a7253 instanceof Vector2?(this['x']*=_0x4a7253['x'],this['y']*=_0x4a7253['y']):(this['x']*=_0x4a7253,this['y']*=_0x4a7253);
return this;

},'div':function(_0x3e098e){
_0x3e098e instanceof Vector2?(0x0!=_0x3e098e['x']&&(this['x']/=_0x3e098e['x']),0x0!=_0x3e098e['y']&&(this['y']/=_0x3e098e['y'])):0x0!=_0x3e098e&&(this['x']/=_0x3e098e,this['y']/=_0x3e098e);
return this;

},'equals':function(_0x2457b2){
return this['x']==_0x2457b2['x']&&this['y']==_0x2457b2['y'];

},'dot':function(_0x430e7f){
return this['x']*_0x430e7f['x']+this['y']*_0x430e7f['y'];

},'cross':function(_0x27f3fc){
return this['x']*_0x27f3fc['y']-this['y']*_0x27f3fc['x'];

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

},'angleTo':function(_0xf7c738){
return Math['acos'](this['dot'](_0xf7c738)/(this['length']()*_0xf7c738['length']()));

},'toArray':function(_0x1e74a2){
return[this['x'],this['y']]['slice'](0x0,_0x1e74a2||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x478fe9,_0x1c75c3){
this['x']=_0x478fe9;
this['y']=_0x1c75c3;
return this;

},'unit':function(){
var _0x5d7b32=this['length']();
if(0x0<_0x5d7b32)return new Vector2(this['x']/_0x5d7b32,this['y']/_0x5d7b32);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x19d6f7=this['x'];
this['x']=-this['y'];
this['y']=_0x19d6f7;
return this;

},'turnLeft':function(){
var _0x13b236=this['x'];
this['x']=this['y'];
this['y']=-_0x13b236;
return this;

},'rotate':function(_0x1f976d){
var _0x58681d=this['clone']();
this['x']=_0x58681d['x']*Math['cos'](_0x1f976d)-_0x58681d['y']*Math['sin'](_0x1f976d);
this['y']=_0x58681d['x']*Math['sin'](_0x1f976d)+_0x58681d['y']*Math['cos'](_0x1f976d);
return this;

}
};
Vector2['negative']=function(_0x47dacd){
return new Vector2(-_0x47dacd['x'],-_0x47dacd['y']);

};
Vector2['add']=function(_0x5c81fd,_0x1e8e89){
return _0x1e8e89 instanceof Vector2?new Vector2(_0x5c81fd['x']+_0x1e8e89['x'],_0x5c81fd['y']+_0x1e8e89['y']):new Vector2(_0x5c81fd['x']+v,_0x5c81fd['y']+v);

};
Vector2['subtract']=function(_0xe224fa,_0x59768e){
return _0x59768e instanceof Vector2?new Vector2(_0xe224fa['x']-_0x59768e['x'],_0xe224fa['y']-_0x59768e['y']):new Vector2(_0xe224fa['x']-v,_0xe224fa['y']-v);

};
Vector2['multiply']=function(_0x1cdd46,_0x5d48c3){
return _0x5d48c3 instanceof Vector2?new Vector2(_0x1cdd46['x']*_0x5d48c3['x'],_0x1cdd46['y']*_0x5d48c3['y']):new Vector2(_0x1cdd46['x']*v,_0x1cdd46['y']*v);

};
Vector2['divide']=function(_0x4b9fe1,_0x5592de){
return _0x5592de instanceof Vector2?new Vector2(_0x4b9fe1['x']/_0x5592de['x'],_0x4b9fe1['y']/_0x5592de['y']):new Vector2(_0x4b9fe1['x']/v,_0x4b9fe1['y']/v);

};
Vector2['equals']=function(_0x534d1c,_0x37a952){
return _0x534d1c['x']==_0x37a952['x']&&_0x534d1c['y']==_0x37a952['y'];

};
Vector2['dot']=function(_0x55b232,_0x4c8f52){
return _0x55b232['x']*_0x4c8f52['x']+_0x55b232['y']*_0x4c8f52['y'];

};
Vector2['cross']=function(_0x371695,_0x3b768f){
return _0x371695['x']*_0x3b768f['y']-_0x371695['y']*_0x3b768f['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x21c,0x280)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x21c,0x280)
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
},'init':function(_0x13ca52){
this['domHandler']=_0x13ca52;
if('undefined'===typeof _0x13ca52)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x5a2c54=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x5a2c54['x'],this['mobile']['actualSize']['y']/_0x5a2c54['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0xe4da78=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0xe4da78=_0xe4da78['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x5a2c54['x']*_0xe4da78;
this['mobile']['actualSize']['y']=_0x5a2c54['y']*_0xe4da78;
this['scaleRatioMultiplier']['x']=_0xe4da78;
this['scaleRatioMultiplier']['y']=_0xe4da78;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x5a2c54=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x5a2c54['x'],this['desktop']['actualSize']['y']/_0x5a2c54['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0xe4da78=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0xe4da78=_0xe4da78['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x5a2c54['x']*_0xe4da78,this['desktop']['actualSize']['y']=_0x5a2c54['y']*_0xe4da78,this['scaleRatioMultiplier']['x']=_0xe4da78,this['scaleRatioMultiplier']['y']=_0xe4da78);

},'resizeLayers':function(){
for(var _0x3c7e36=0x0;
_0x3c7e36<this['coreDivsToResize']['length'];
_0x3c7e36++){
var _0x2e6f5a=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x3c7e36]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0xf5f725=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x5a110f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0xf5f725&&(_0xf5f725=0x0);
0x0>_0x5a110f&&(_0x5a110f=0x0);
ig['domHandler']['resizeOffset'](_0x2e6f5a,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0xf5f725,_0x5a110f);
var _0x583254=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x2e6f5a,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x583254=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0xf5f725=Math['min'](_0x583254['x'],_0x583254['y']),_0x583254=this['mobile']['actualResolution']['y']*_0xf5f725,_0x98709d=this['mobile']['actualResolution']['x']*_0xf5f725,_0xf5f725=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x583254/0x2),_0x5a110f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x98709d/0x2);
0x0>_0xf5f725&&(_0xf5f725=0x0);
0x0>_0x5a110f&&(_0x5a110f=0x0);
ig['domHandler']['resizeOffset'](_0x2e6f5a,Math['floor'](_0x583254),Math['floor'](_0x98709d),_0xf5f725,_0x5a110f);

}
}else ig['domHandler']['resize'](_0x2e6f5a,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x2e6f5a,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0xf5f725=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x5a110f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0xf5f725&&(_0xf5f725=0x0),0x0>_0x5a110f&&(_0x5a110f=0x0),ig['domHandler']['resizeOffset'](_0x2e6f5a,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0xf5f725,_0x5a110f));

}for(var _0x16abf8 in this['adsToResize'])_0x3c7e36=ig['domHandler']['getElementById']('#'+_0x16abf8),_0x2e6f5a=ig['domHandler']['getElementById']('#'+_0x16abf8+'-Box'),_0x583254=(window['innerWidth']-this['adsToResize'][_0x16abf8]['box-width'])/0x2+'px',_0xf5f725=(window['innerHeight']-this['adsToResize'][_0x16abf8]['box-height'])/0x2+'px',_0x3c7e36&&ig['domHandler']['css'](_0x3c7e36,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2e6f5a&&ig['domHandler']['css'](_0x2e6f5a,{
'left':_0x583254,'top':_0xf5f725
});
_0x3c7e36=ig['domHandler']['getElementById']('#canvas');
_0x2e6f5a=ig['domHandler']['getOffsets'](_0x3c7e36);
_0x3c7e36=_0x2e6f5a['left'];
_0x2e6f5a=_0x2e6f5a['top'];
_0x583254=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x16abf8 in this['dynamicClickableEntityDivs']){
_0xf5f725=ig['domHandler']['getElementById']('#'+_0x16abf8);
if(ig['ua']['mobile']){
var _0x98709d=this['dynamicClickableEntityDivs'][_0x16abf8]['entity_pos_x'],_0x202bc4=this['dynamicClickableEntityDivs'][_0x16abf8]['entity_pos_y'],_0x845188=this['dynamicClickableEntityDivs'][_0x16abf8]['width'],_0x5a110f=this['dynamicClickableEntityDivs'][_0x16abf8]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x98709d=Math['floor'](_0x3c7e36+_0x98709d*this['scaleRatioMultiplier']['x'])+'px',_0x202bc4=Math['floor'](_0x2e6f5a+_0x202bc4*this['scaleRatioMultiplier']['y'])+'px',_0x845188=Math['floor'](_0x845188*this['scaleRatioMultiplier']['x'])+'px',_0x5a110f=Math['floor'](_0x5a110f*this['scaleRatioMultiplier']['y'])+'px'):(_0x98709d=Math['floor'](_0x98709d*this['sizeRatio']['x'])+'px',_0x202bc4=Math['floor'](_0x202bc4*this['sizeRatio']['y'])+'px',_0x845188=Math['floor'](_0x845188*this['sizeRatio']['x'])+'px',_0x5a110f=Math['floor'](_0x5a110f*this['sizeRatio']['y'])+'px');

}else _0x98709d=this['dynamicClickableEntityDivs'][_0x16abf8]['entity_pos_x'],_0x202bc4=this['dynamicClickableEntityDivs'][_0x16abf8]['entity_pos_y'],_0x845188=this['dynamicClickableEntityDivs'][_0x16abf8]['width'],_0x5a110f=this['dynamicClickableEntityDivs'][_0x16abf8]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x98709d=Math['floor'](_0x98709d*this['sizeRatio']['x'])+'px',_0x202bc4=Math['floor'](_0x202bc4*this['sizeRatio']['y'])+'px',_0x845188=Math['floor'](_0x845188*this['sizeRatio']['x'])+'px',_0x5a110f=Math['floor'](_0x5a110f*this['sizeRatio']['y'])+'px'):(_0x98709d=Math['floor'](_0x3c7e36+_0x98709d*this['scaleRatioMultiplier']['x'])+'px',_0x202bc4=Math['floor'](_0x2e6f5a+_0x202bc4*this['scaleRatioMultiplier']['y'])+'px',_0x845188=Math['floor'](_0x845188*this['scaleRatioMultiplier']['x'])+'px',_0x5a110f=Math['floor'](_0x5a110f*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0xf5f725,{
'float':'left','position':'absolute','left':_0x98709d,'top':_0x202bc4,'width':_0x845188,'height':_0x5a110f,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x16abf8]['font-size']&&ig['domHandler']['css'](_0xf5f725,{
'font-size':this['dynamicClickableEntityDivs'][_0x16abf8]['font-size']*_0x583254+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x233529=!0x1,_0x233529=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x1dd6e7=this['domHandler']['getElementById']('#orientate'),_0x1d5c4c=this['domHandler']['getElementById']('#game');
_0x233529?(this['domHandler']['show'](_0x1dd6e7),this['domHandler']['hide'](_0x1d5c4c),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x1d5c4c),this['domHandler']['hide'](_0x1dd6e7),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0xdbeb7d in this['adsToResize']){
var _0x156267=ig['domHandler']['getElementById']('#'+_0xdbeb7d),_0x4eff3c=ig['domHandler']['getElementById']('#'+_0xdbeb7d+'-Box'),_0x416271=(window['innerWidth']-this['adsToResize'][_0xdbeb7d]['box-width'])/0x2+'px',_0x490b96=(window['innerHeight']-this['adsToResize'][_0xdbeb7d]['box-height'])/0x2+'px';
_0x156267&&ig['domHandler']['css'](_0x156267,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x4eff3c&&ig['domHandler']['css'](_0x4eff3c,{
'left':_0x416271,'top':_0x490b96
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x57f75a){
_0x57f75a['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x4fc3ea){
_0x4fc3ea['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x19b4c7){
_0x19b4c7['preventDefault']();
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
document['ontouchmove']=function(_0x480727){
window['scrollTo'](0x0,0x1);
_0x480727['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0xba50c0=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x39cbc3='ontouchstart'in document['documentElement'];
if(_0xba50c0&&_0x39cbc3){
var _0xf261bb=_0xba50c0=!0x1,_0x1bc4d7=0x0,_0xba0254=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0xba50c0=!0x0);

}catch(_0x441c86){

}try{
if(_0xba50c0)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x3e78cc){

}_0xba50c0=document['head']||document['body'];
_0x39cbc3=document['createElement']('style');
_0x39cbc3['type']='text/css';
_0x39cbc3['styleSheet']?_0x39cbc3['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x39cbc3['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0xba50c0['appendChild'](_0x39cbc3);
try{
addEventListener('test',null,{
get 'passive'(){
_0xf261bb=!0x0;

}
});

}catch(_0x36e681){

}document['addEventListener']('touchstart',function(_0x16266d){
0x1===_0x16266d['touches']['length']&&(_0x1bc4d7=_0x16266d['touches'][0x0]['clientY'],_0xba0254=0x0===window['pageYOffset']);

},!!_0xf261bb&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x5902fe){
var _0x1c2de9;
if(_0x1c2de9=_0xba0254){
_0xba0254=!0x1;
_0x1c2de9=_0x5902fe['touches'][0x0]['clientY'];
var _0x45aadd=_0x1c2de9-_0x1bc4d7;
_0x1c2de9=(_0x1bc4d7=_0x1c2de9,0x0<_0x45aadd);

}if(_0x1c2de9)return _0x5902fe['preventDefault']();

},!!_0xf261bb&&{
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
},'run':function(_0x1ac86d,_0x360f15){
if(this['apiAvailable'][_0x1ac86d])this['apiAvailable'][_0x1ac86d](_0x360f15);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x5d0001){
this['debug']&&console['log']('play\x20sound\x20',_0x5d0001);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x11e1d9){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x11e1d9?this['stayMuteFlag']=!0x0:_0x11e1d9&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x3e58dd){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x3e58dd?this['stayMuteFlag']=!0x1:_0x3e58dd&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5b926e,_0x1df1f3){
this['parent'](_0x5b926e,_0x1df1f3);
for(var _0x43c78d in _0x5b926e)this['soundList'][_0x43c78d]=_0x43c78d,ig['music']['add'](_0x5b926e[_0x43c78d]['path']+'.*',_0x43c78d);
_0x1df1f3&&_0x1df1f3['loop']&&(ig['music']['loop']=_0x1df1f3['loop']);

},'play':function(_0x537c7b){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x537c7b?ig['music']['play'](_0x537c7b):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x2baffe){
console['log']('impactmusic:',_0x2baffe);
ig['music']['volume']=0x0>_0x2baffe?0x0:isNaN(_0x2baffe)?0x1:0x1<_0x2baffe?0x1:_0x2baffe;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x2593f8){
this['parent'](_0x2593f8);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x26f28f){
this['parent'](_0x26f28f);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x466865,_0x343bf9){
this['parent'](_0x466865,_0x343bf9);
for(var _0x42fb0d in _0x466865){
var _0x259db0=new ig['Sound'](_0x466865[_0x42fb0d]['path']+'.*');
this['soundList'][_0x42fb0d]=_0x259db0;

}
},'play':function(_0xc875da){
this['stayMuteFlag']||('object'===typeof _0xc875da?(console['log'](_0xc875da+'\x20exists'),_0xc875da['play']()):'string'===typeof _0xc875da&&this['soundList'][_0xc875da]['play']());

},'stop':function(_0x5ac030){
this['parent'](_0x5ac030);
_0x5ac030['stop']();

},'volume':function(_0x2ac54f){
ig['soundManager']['volume']=0x0>_0x2ac54f?0x0:isNaN(_0x2ac54f)?0x1:0x1<_0x2ac54f?0x1:_0x2ac54f;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x268661){
this['parent'](_0x268661);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x2fefa0){
this['parent'](_0x2fefa0);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x2e4c61,_0x44fcfd){
this['parent'](_0x2e4c61,_0x44fcfd);
for(var _0x3fcc93 in _0x2e4c61){
var _0x18b611=_0x2e4c61[_0x3fcc93]['path'],_0x18b611=new Howl({
'src':[_0x18b611+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x18b611+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x3fcc93]=_0x18b611;

}
},'play':function(_0x5c6ffc){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x5c6ffc?_0x5c6ffc['play']():'string'===typeof _0x5c6ffc&&this['soundList'][_0x5c6ffc]['play']());

},'stop':function(_0x50594b){
this['parent'](_0x50594b);
'object'===typeof _0x50594b?_0x50594b['stop']():'string'===typeof _0x50594b&&this['soundList'][_0x50594b]['stop']();

},'volume':function(_0x152e0a){
for(var _0x13d2d1 in this['soundList']){
if(0x0>_0x152e0a){
this['soundList'][_0x13d2d1]['volume'](0x0);
break;

}isNaN(_0x152e0a)?this['soundList'][_0x13d2d1]['volume'](0x1):0x1<_0x152e0a?this['soundList'][_0x13d2d1]['volume'](0x1):this['soundList'][_0x13d2d1]['volume'](_0x152e0a);

}
},'getVolume':function(){
for(var _0x492511 in this['soundList'])return this['soundList'][_0x492511]['volume']();

},'mute':function(_0x27c17b){
this['parent'](_0x27c17b);
Howler['mute'](!0x0);

},'unmute':function(_0x2d350e){
this['parent'](_0x2d350e);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x576988,_0x41b9f8){
this['parent'](_0x576988,_0x41b9f8);
for(var _0x24d268 in _0x576988){
var _0x1cfbb8=_0x576988[_0x24d268]['path'],_0x1cfbb8=new Howl({
'src':[_0x1cfbb8+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1cfbb8+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x24d268]=_0x1cfbb8;

}
},'play':function(_0x53429d){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x53429d)this['bgmPlaying']=!0x0,_0x53429d['play']();
else if('string'===typeof _0x53429d)this['bgmPlaying']=!0x0,this['soundList'][_0x53429d]['play']();
else for(var _0x1e546b in this['soundList']){
this['soundList'][_0x1e546b]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x2d1b81){
this['parent'](_0x2d1b81);
if(this['bgmPlaying']){
for(var _0x553426 in this['soundList'])this['soundList'][_0x553426]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1b5054){
console['log']('howler',_0x1b5054);
for(var _0x16cd74 in this['soundList']){
if(0x0>_0x1b5054){
this['soundList'][_0x16cd74]['volume'](0x0);
break;

}isNaN(_0x1b5054)?this['soundList'][_0x16cd74]['volume'](0x1):0x1<_0x1b5054?this['soundList'][_0x16cd74]['volume'](0x1):this['soundList'][_0x16cd74]['volume'](_0x1b5054);

}
},'getVolume':function(){
for(var _0xdc99bd in this['soundList'])return this['soundList'][_0xdc99bd]['volume']();

},'mute':function(_0x3ffbcd){
this['parent'](_0x3ffbcd);
Howler['mute'](!0x0);

},'unmute':function(_0x1f4482){
this['parent'](_0x1f4482);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1db685,_0x42dfe7){
this['parent'](_0x1db685,_0x42dfe7);
for(var _0x297c91 in _0x1db685){
this['soundList'][_0x297c91]=_0x297c91;
var _0x11d530=_0x1db685[_0x297c91]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x11d530+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x11d530+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1db685[_0x297c91]['startMp3'],'end':_0x1db685[_0x297c91]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x5164a7){
console['log']('jukebox:',_0x5164a7);
0x0>=_0x5164a7?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x5164a7)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x5164a7?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x5164a7);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x5a82fa){
this['parent'](_0x5a82fa);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1b91cb){
this['parent'](_0x1b91cb);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x4cf7e6){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3d9bb2){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x1542cc){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4cf7e6));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x4cf7e6,this['initWebAudio'](_0x4cf7e6));

},'initWebAudio':function(_0x490919){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x264b1f='start',_0x41c215='stop',_0x1c398d=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x1c398d['start']&&(_0x264b1f='noteOn');
this['webaudio']['compatibility']['start']=_0x264b1f;
'function'!==typeof _0x1c398d['stop']&&(_0x41c215='noteOff');
this['webaudio']['compatibility']['stop']=_0x41c215;
for(var _0x25a452 in _0x490919){
this['soundList'][_0x25a452]=_0x25a452;
var _0x41c215=_0x490919[_0x25a452]['path'],_0x264b1f=_0x41c215+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x44cbb9=_0x41c215+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x44cbb9=_0x264b1f):(_0x41c215=navigator['userAgent']['toLowerCase'](),-0x1!=_0x41c215['indexOf']('safari')&&-0x1>=_0x41c215['indexOf']('chrome')&&(_0x44cbb9=_0x264b1f),_0x41c215['indexOf']('win64')&&(_0x44cbb9=_0x264b1f));
var _0x52047d=new XMLHttpRequest();
_0x52047d['open']('GET',_0x44cbb9,!0x0);
_0x52047d['responseType']='arraybuffer';
_0x52047d['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x52047d['response'],function(_0x3c6f56){
this['webaudio']['buffer']=_0x3c6f56;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x44cbb9+'\x22.');

});

}['bind'](this);
_0x52047d['send']();
if(0x4==_0x52047d['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x438a3c){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x490919));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x50c78b=function(){
var _0x504318=webaudio['context'],_0x51e6f3=_0x504318['createBuffer'](0x1,0x1,0x5622),_0x43ab3b=_0x504318['createBufferSource']();
_0x43ab3b['buffer']=_0x51e6f3;
_0x43ab3b['connect'](_0x504318['destination']);
'undefined'===typeof _0x43ab3b['start']?_0x43ab3b['noteOn'](0x0):_0x43ab3b['start'](0x0);
setTimeout(function(){
(_0x43ab3b['playbackState']===_0x43ab3b['PLAYING_STATE']||_0x43ab3b['playbackState']===_0x43ab3b['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x50c78b,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x50c78b,!0x1);

}
},'initHTML5Audio':function(_0x1ad315){
if(this['useHTML5Audio']&&this['audio']){
var _0x67ad82=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x67ad82['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x67ad82['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x67ad82['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x67ad82['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x67ad82['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x67ad82['canPlayType']('audio/x-m4a;
')||_0x67ad82['canPlayType']('audio/m4a;
')||_0x67ad82['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x67ad82['canPlayType']('audio/x-mp4;
')||_0x67ad82['canPlayType']('audio/mp4;
')||_0x67ad82['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x67ad82['canPlayType']('audio/webm;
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
for(var _0x3c9d18 in _0x1ad315){
this['soundList'][_0x3c9d18]=_0x3c9d18;
var _0x3a46a1=_0x1ad315[_0x3c9d18]['path'],_0x67ad82=_0x3a46a1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3a46a1=_0x3a46a1+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xa5bbd8=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0xa5bbd8=_0x67ad82:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0xa5bbd8=_0x3a46a1);
if(_0xa5bbd8){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xa5bbd8=_0x3a46a1):(_0x1ad315=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1ad315['indexOf']('safari')&&-0x1>=_0x1ad315['indexOf']('chrome')&&(_0xa5bbd8=_0x3a46a1));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0xa5bbd8;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0xa5bbd8;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x39d892=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x39d892,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x39d892,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x521c6d,_0xbeff75){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0xbeff75&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x14582d='start',_0x2e24e4='stop',_0x41f367=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x41f367['start']&&(_0x14582d='noteOn');
this['webaudio']['compatibility']['start']=_0x14582d;
'function'!==typeof _0x41f367['stop']&&(_0x2e24e4='noteOff');
this['webaudio']['compatibility']['stop']=_0x2e24e4;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x153792){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x521c6d||isNaN(_0x521c6d))_0x521c6d=0x0,this['pausedTime']&&(_0x521c6d=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x521c6d,this['webaudio']['buffer']['duration']-_0x521c6d),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x521c6d));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x521c6d);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x1306fe=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x521c6d)&&(_0x521c6d=0x0,this['pausedTime']&&(_0x521c6d=this['pausedTime'])),_0x14582d=this['_duration']-_0x521c6d,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x2c411a=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x2c411a;

}this['play']();

}['bind'](this),0x3e8*_0x14582d+this['playDelay']),0x4===_0x1306fe['readyState']||!_0x1306fe['readyState']&&navigator['isCocoonJS'])_0x1306fe['readyState']=0x4,_0x1306fe['currentTime']=_0x521c6d,_0x1306fe['muted']=this['muteFlag']||_0x1306fe['muted'],_0x1306fe['volume']=this['_volume'],setTimeout(function(){
_0x1306fe['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x2efe75=function(){
typeof('function'==this['play'])&&(this['play'](),_0x1306fe['removeEventListener']('canplaythrough',_0x2efe75,!0x1));

}['bind'](this);
_0x1306fe['addEventListener']('canplaythrough',_0x2efe75,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x30db5c=this['audio'];
0x4==_0x30db5c['readyState']&&(this['pausedTime']=_0x30db5c['currentTime'],_0x30db5c['currentTime']=0x0,_0x30db5c['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x2904e7){
if(isNaN(_0x2904e7)||null==_0x2904e7)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x2904e7,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x1cc338){
this['parent'](_0x1cc338);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x4474f2){
this['parent'](_0x4474f2);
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
},'aww':{
'path':'media/audio/sfx/aww'
},'block':{
'path':'media/audio/sfx/block'
},'click':{
'path':'media/audio/sfx/button'
},'cheer':{
'path':'media/audio/sfx/cheer'
},'countdown':{
'path':'media/audio/sfx/countdown'
},'emoji':{
'path':'media/audio/sfx/emoji'
},'goal':{
'path':'media/audio/sfx/goal'
},'kick':{
'path':'media/audio/sfx/kick'
},'whistle':{
'path':'media/audio/sfx/whistle'
},'levelup':{
'path':'media/audio/sfx/levelup'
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

},'muteSFX':function(_0x380aef){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x380aef);

},'muteBGM':function(_0x34b0ce){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x34b0ce);

},'unmuteSFX':function(_0x260472){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x260472);

},'unmuteBGM':function(_0x52e48c){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x52e48c);

},'muteAll':function(_0x5ace6e){
this['muteSFX'](_0x5ace6e);
this['muteBGM'](_0x5ace6e);

},'unmuteAll':function(_0x4dae77){
this['unlockWebAudio']();
this['unmuteSFX'](_0x4dae77);
this['unmuteBGM'](_0x4dae77);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x177e09;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x352269=this['bgmPlayer']['jukeboxPlayer'];
if(_0x352269){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x177e09=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x1f35b6=0.1;
ig['ua']['mobile']&&(_0x1f35b6=0.115,ig['ua']['android']&&(_0x1f35b6=0.45,_0x177e09&&(_0x1f35b6=0.3)));
_0x352269['settings']['spritemap']['music']&&(_0x177e09=_0x352269['settings']['spritemap']['music']['end']-_0x1f35b6,_0x352269['getCurrentTime']()>=_0x177e09&&(_0x177e09=_0x352269['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x352269['play'](_0x177e09,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1f35b6)):_0x352269['setCurrentTime'](_0x177e09)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x177e09=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x1f35b6=0.1,ig['ua']['mobile']&&(_0x1f35b6=0.115,ig['ua']['android']&&(_0x1f35b6=0.45,_0x177e09&&(_0x1f35b6=0.3))),_0x352269=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x352269=0.05),ig['music']['currentTrack']&&(_0x177e09=ig['music']['currentTrack']['duration']-_0x1f35b6,ig['music']['currentTrack']['currentTime']>=_0x177e09&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x352269,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1f35b6)):ig['music']['currentTrack']['currentTime']=_0x352269)));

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
var _0x4100dd=null;
this['browserPrefixes']['forEach'](function(_0x503eb1){
if(this['getHiddenPropertyName'](_0x503eb1)in document)return _0x4100dd=_0x503eb1;

}['bind'](this));
return _0x4100dd;

},'getHiddenPropertyName':function(_0x47ee3c){
return _0x47ee3c?_0x47ee3c+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x442aea){
return(_0x442aea?_0x442aea:'')+'visibilitychange';

},'getVisibilityStateName':function(_0xfd4ea2){
return _0xfd4ea2?_0xfd4ea2+'VisibilityState':'visibilityState';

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

},'focus':function(_0x22ab30){
window['focus']&&_0x22ab30&&window['focus']();

},'handleDelayedEvent':function(_0x30f974){
if(!this['hasView']()||'pause'===_0x30f974['type']||'pageHide'===_0x30f974['type']||'blur'===_0x30f974['type']||'focusout'===_0x30f974['type']){
if('blur'===_0x30f974['type']||'focusout'===_0x30f974['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x30f974);

}if('focus'===_0x30f974['type']||'focusin'===_0x30f974['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x30f974);

},'startDelayedEventHandler':function(_0x4e3e00){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x23d4dc){
this['handleDelayedEvent'](_0x23d4dc);

}['bind'](this,_0x4e3e00),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4e3e00):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x3ffab4){
this['handleDelayedEvent'](_0x3ffab4);

}['bind'](this,_0x4e3e00),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x4e3e00):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x53d5f0){
this['handleDelayedEvent'](_0x53d5f0);

}['bind'](this,_0x4e3e00),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x4e3e00);

},'onChange':function(_0x1e2169){
this['startDelayedEventHandler'](_0x1e2169);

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

},'isSet':function(_0x42c352){
return null!==this['get'](_0x42c352);

},'initUnset':function(_0x32cce7,_0x4c1379){
null===this['get'](_0x32cce7)&&this['set'](_0x32cce7,_0x4c1379);

},'get':function(_0xc58ec){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0xc58ec));

}catch(_0x1b6cc){
return window['localStorage']['getItem'](_0xc58ec);

}
},'getInt':function(_0x1e8c78){
return~~this['get'](_0x1e8c78);

},'getFloat':function(_0x4b6df1){
return parseFloat(this['get'](_0x4b6df1));

},'getBool':function(_0x49436f){
return!!this['get'](_0x49436f);

},'key':function(_0x30f510){
return this['isCapable']()?window['localStorage']['key'](_0x30f510):null;

},'set':function(_0x816345,_0x2ee7c0){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x816345,JSON['stringify'](_0x2ee7c0));

}catch(_0x21f0d5){
console['log'](_0x21f0d5);

}
},'setHighest':function(_0x21d576,_0x479926){
_0x479926>this['getFloat'](_0x21d576)&&this['set'](_0x21d576,_0x479926);

},'remove':function(_0x4ad4c2){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4ad4c2);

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
for(var _0x4e7296 in this['bindings']){
this[_0x4e7296]=_0x4e7296;
for(var _0x552213=0x0;
_0x552213<this['bindings'][_0x4e7296]['length'];
_0x552213++)ig['input']['bind'](this['bindings'][_0x4e7296][_0x552213],_0x4e7296);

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
for(var _0x1c4cce in this['bindings']){
this[_0x1c4cce]=_0x1c4cce;
for(var _0xac57d9=0x0;
_0xac57d9<this['bindings'][_0x1c4cce]['length'];
_0xac57d9++)ig['input']['bind'](this['bindings'][_0x1c4cce][_0xac57d9],_0x1c4cce);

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
var _0x561344=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x561344&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x561344;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x3431b4){
return'object'==typeof _0x3431b4?_0x3431b4['pressed']:0x1==_0x3431b4;

},'buttonDown':function(_0x4fcd2b){
if(_0x4fcd2b=this['bindings'][_0x4fcd2b])this['states'][_0x4fcd2b]=!0x0,this['downLocks'][_0x4fcd2b]||(this['presses'][_0x4fcd2b]=!0x0,this['downLocks'][_0x4fcd2b]=!0x0);

},'buttonUp':function(_0x3888bb){
if((_0x3888bb=this['bindings'][_0x3888bb])&&this['downLocks'][_0x3888bb]&&!this['upLocks'][_0x3888bb])this['states'][_0x3888bb]=!0x1,this['releases'][_0x3888bb]=!0x0,this['upLocks'][_0x3888bb]=!0x0;

},'clearPressed':function(){
for(var _0x514cfe in this['releases'])this['states'][_0x514cfe]=!0x1,this['downLocks'][_0x514cfe]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x1c546d,_0x1b800a){
this['bindings'][_0x1c546d]=_0x1b800a;

},'unbind':function(_0x241f24){
this['releases'][this['bindings'][_0x241f24]]=!0x0;
this['bindings'][_0x241f24]=null;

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

},'state':function(_0x4484f6){
return this['states'][_0x4484f6];

},'pressed':function(_0x2d1db7){
return this['presses'][_0x2d1db7];

},'released':function(_0x145fdd){
return this['releases'][_0x145fdd];

},'clamp':function(_0x27391c,_0x424dda,_0x17a2d4){
return _0x27391c<_0x424dda?_0x424dda:_0x27391c>_0x17a2d4?_0x17a2d4:_0x27391c;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x1f0122 in this['bindings']){
for(var _0x237329=!0x1,_0x3fa4b3=0x0;
_0x3fa4b3<this['list']['length'];
_0x3fa4b3++){
var _0x2b6eb4=this['list'][_0x3fa4b3];
if(_0x2b6eb4&&_0x2b6eb4['buttons']&&this['buttonPressed'](_0x2b6eb4['buttons'][_0x1f0122])){
_0x237329=!0x0;
break;

}
}_0x237329?this['buttonDown'](_0x1f0122):this['buttonUp'](_0x1f0122);

}for(_0x3fa4b3=0x0;
_0x3fa4b3<this['list']['length'];
_0x3fa4b3++)if((_0x2b6eb4=this['list'][_0x3fa4b3])&&_0x2b6eb4['axes']){
_0x1f0122=_0x2b6eb4['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x237329=_0x2b6eb4['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4de52d=_0x2b6eb4['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x2b6eb4=_0x2b6eb4['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1f0122)?0x0:_0x1f0122;
this['leftStick']['y']+=isNaN(_0x237329)?0x0:_0x237329;
this['rightStick']['x']+=isNaN(_0x4de52d)?0x0:_0x4de52d;
this['rightStick']['y']+=isNaN(_0x2b6eb4)?0x0:_0x2b6eb4;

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
for(var _0x5083ed in this['bindings'])for(var _0x52b341=0x0;
_0x52b341<this['bindings'][_0x5083ed]['length'];
_0x52b341++)ig['gamepadInput']['bind'](this['bindings'][_0x5083ed][_0x52b341],_0x5083ed);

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
for(var _0x1b172c=[],_0x5b241b=0x0;
_0x5b241b<ig['multitouchInput']['touches']['length'];
_0x5b241b++){
var _0x22127b=ig['multitouchInput']['touches'][_0x5b241b];
_0x1b172c['push']({
'x':_0x22127b['x'],'y':_0x22127b['y']
});

}return _0x1b172c;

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

},'touchmove':function(_0x30338d){
if(ig['ua']['touchDevice']){
var _0x5ac6f6=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3387b9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5ac6f6=ig['system']['scale']*(_0x5ac6f6/ ig['system']['realWidth']),_0x3387b9=ig['system']['scale']*(_0x3387b9/ ig['system']['realHeight']);
if(_0x30338d['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x30338d['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4e0e11={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4e0e11=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1d7bbd=0x0;
_0x1d7bbd<_0x30338d['touches']['length'];
_0x1d7bbd++){
var _0x398f42=_0x30338d['touches'][_0x1d7bbd];
_0x398f42&&this['touches']['push']({
'x':(_0x398f42['clientX']-_0x4e0e11['left'])/_0x5ac6f6,'y':(_0x398f42['clientY']-_0x4e0e11['top'])/_0x3387b9
});

}
}else this['windowMove'](_0x30338d);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x51954a){

}
},'touchdown':function(_0x2a05ce){
var _0x1c0003=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x32ce6d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1c0003=ig['system']['scale']*(_0x1c0003/ ig['system']['realWidth']),_0x32ce6d=ig['system']['scale']*(_0x32ce6d/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x2a05ce);
else if(ig['ua']['touchDevice']&&_0x2a05ce['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2a05ce['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5917aa={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5917aa=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x54b801=0x0;
_0x54b801<_0x2a05ce['touches']['length'];
_0x54b801++){
var _0x1036ee=_0x2a05ce['touches'][_0x54b801];
_0x1036ee&&this['touches']['push']({
'x':(_0x1036ee['clientX']-_0x5917aa['left'])/_0x1c0003,'y':(_0x1036ee['clientY']-_0x5917aa['top'])/_0x32ce6d
});

}
}
},'touchup':function(_0x7625f){
var _0x184b31=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x184b31=ig['system']['scale']*(_0x184b31/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x7625f);
else{
this['lastEventUp']=_0x7625f;
var _0x5c94fb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5c94fb=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x7625f=(_0x7625f['changedTouches'][0x0]['clientX']-_0x5c94fb['left'])/_0x184b31;
for(_0x184b31=0x0;
_0x184b31<this['touches']['length'];
_0x184b31++)this['touches'][_0x184b31]['x']>=_0x7625f-0x28&&this['touches'][_0x184b31]['x']<=_0x7625f+0x28&&this['touches']['splice'](_0x184b31,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5ce517){

}
},'windowKeyDown':function(_0x1f50e3){
var _0x216de2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x32aa2f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x216de2=ig['system']['scale']*(_0x216de2/ ig['system']['realWidth']),_0x32aa2f=ig['system']['scale']*(_0x32aa2f/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x379149={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x379149=ig['system']['canvas']['getBoundingClientRect']());
_0x1f50e3=_0x1f50e3['changedTouches']?_0x1f50e3['changedTouches']:[_0x1f50e3];
for(var _0x88c4ed=0x0;
_0x88c4ed<_0x1f50e3['length'];
++_0x88c4ed){
for(var _0x32e02d=_0x1f50e3[_0x88c4ed],_0x32f6c9='undefined'!=typeof _0x32e02d['identifier']?_0x32e02d['identifier']:'undefined'!=typeof _0x32e02d['pointerId']?_0x32e02d['pointerId']:0x1,_0x25ef21=(_0x32e02d['clientX']-_0x379149['left'])/_0x216de2,_0x32e02d=(_0x32e02d['clientY']-_0x379149['top'])/_0x32aa2f,_0xd50089=0x0;
_0xd50089<this['touches']['length'];
++_0xd50089)this['touches'][_0xd50089]['identifier']==_0x32f6c9&&this['touches']['splice'](_0xd50089,0x1);
this['touches']['push']({
'x':_0x25ef21,'y':_0x32e02d,'identifier':_0x32f6c9
});

}for(_0x216de2=0x0;
_0x216de2<this['touches']['length'];
_0x216de2++);

}
},'windowKeyUp':function(_0x30538c){
_0x30538c='undefined'!=typeof _0x30538c['identifier']?_0x30538c['identifier']:'undefined'!=typeof _0x30538c['pointerId']?_0x30538c['pointerId']:0x1;
for(var _0x508dac=0x0;
_0x508dac<this['touches']['length'];
++_0x508dac)this['touches'][_0x508dac]['identifier']==_0x30538c&&this['touches']['splice'](_0x508dac,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x11feb7){

}
},'windowMove':function(_0x494bbb){
var _0x102cb1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x43a532=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x102cb1=ig['system']['scale']*(_0x102cb1/ ig['system']['realWidth']),_0x43a532=ig['system']['scale']*(_0x43a532/ ig['system']['realHeight']),_0x4e80e6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4e80e6=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x446163='undefined'!=typeof _0x494bbb['identifier']?_0x494bbb['identifier']:'undefined'!=typeof _0x494bbb['pointerId']?_0x494bbb['pointerId']:0x1,_0x195e0d=0x0;
_0x195e0d<this['touches']['length'];
++_0x195e0d)if(this['touches'][_0x195e0d]['identifier']==_0x446163){
var _0x53b409=(_0x494bbb['clientY']-_0x4e80e6['top'])/_0x43a532;
this['touches'][_0x195e0d]['x']=(_0x494bbb['clientX']-_0x4e80e6['left'])/_0x102cb1;
this['touches'][_0x195e0d]['y']=_0x53b409;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x28120c){

}
},'clear':function(){
for(var _0xbd2793=0x0;
_0xbd2793<this['released']['length'];
++_0xbd2793)this['released'][_0xbd2793]&&(this['released']['splice'](_0xbd2793,0x1),_0xbd2793--);

},'pollMultitouch':function(_0x4a5146){
!this['multitouchCapable']&&0x1<_0x4a5146&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x4f1841,_0x4df14f){
for(var _0x174900=0x0;
_0x174900<_0x4df14f['length'];
_0x174900++)for(var _0x4da1f4=0x0;
_0x4da1f4<_0x4f1841['length'];
_0x4da1f4++)_0x4f1841[_0x4da1f4]['identifier']===_0x4df14f[_0x174900]['identifier']&&(_0x4f1841['splice'](_0x4da1f4,0x1),_0x4da1f4--);

},'updateSizeProperties':function(){
var _0x2f8110=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5099e3=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x2f8110/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0x5099e3/ ig['system']['realHeight']);

},'upgrade':function(_0xa4082f,_0x8c06fc,_0x30c6e7){
var _0x1ec5f8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1ec5f8=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1cfdf3=(_0x30c6e7['clientX']-_0x1ec5f8['left'])/this['scaleX'],_0x1ec5f8=(_0x30c6e7['clientY']-_0x1ec5f8['top'])/this['scaleY'],_0x1a7a43=0x0;
_0x1a7a43<_0xa4082f['length'];
_0x1a7a43++)if(void 0x0!==typeof _0xa4082f[_0x1a7a43]['identifier']&&void 0x0!==typeof _0x30c6e7['identifier']&&_0x30c6e7['identifier']===_0xa4082f[_0x1a7a43]['identifier']){
_0xa4082f['splice'](_0x1a7a43,0x1);
_0x8c06fc['push']({
'identifier':_0x30c6e7['identifier'],'x':_0x1cfdf3,'y':_0x1ec5f8
});
break;

}
},'updateArray':function(_0x17b9b8,_0x5aa51b){
var _0x22852d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x22852d=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3a6206=(_0x5aa51b['clientX']-_0x22852d['left'])/this['scaleX'],_0x22852d=(_0x5aa51b['clientY']-_0x22852d['top'])/this['scaleY'],_0x7d098e=0x0;
_0x7d098e<_0x17b9b8['length'];
_0x7d098e++)if(void 0x0!==typeof _0x17b9b8[_0x7d098e]['identifier']&&void 0x0!==typeof _0x5aa51b['identifier']&&_0x5aa51b['identifier']===_0x17b9b8[_0x7d098e]['identifier']){
_0x17b9b8[_0x7d098e]['x']=_0x3a6206;
_0x17b9b8[_0x7d098e]['y']=_0x22852d;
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

},'initUnset':function(_0x1f2b42,_0x232f8a){
null===this['get'](_0x1f2b42)&&this['set'](_0x1f2b42,_0x232f8a);

},'set':function(_0x33dcaf,_0x107517){
this['tempData'][_0x33dcaf]=JSON['stringify'](_0x107517);

},'setHighest':function(_0x12697b,_0x4c25f3){
_0x4c25f3>this['getFloat'](_0x12697b)&&this['set'](_0x12697b,_0x4c25f3);

},'get':function(_0x2f3f96){
return'undefined'==typeof this['tempData'][_0x2f3f96]?null:JSON['parse'](this['tempData'][_0x2f3f96]);

},'getInt':function(_0x2ec989){
return~~this['get'](_0x2ec989);

},'getFloat':function(_0x36d957){
return parseFloat(this['get'](_0x36d957));

},'getBool':function(_0x34ed74){
return!!this['get'](_0x34ed74);

},'isSet':function(_0x2d5663){
return null!==this['get'](_0x2d5663);

},'remove':function(_0x38ceba){
delete this['tempData'][_0x38ceba];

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

}catch(_0x2d7da7){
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

},'press':function(_0xf5883){
return ig['input']['pressed'](_0xf5883)||this['gamepad']&&this['gamepad']['press'](_0xf5883)?!0x0:!0x1;

},'held':function(_0x3d918c){
return ig['input']['state'](_0x3d918c)||this['gamepad']&&this['gamepad']['state'](_0x3d918c)?!0x0:!0x1;

},'release':function(_0x50aab5){
return ig['input']['released'](_0x50aab5)||this['gamepad']&&this['gamepad']['released'](_0x50aab5)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x238426,_0x2cd193,_0x39db60,_0x536827,_0x2f3167){
return _0x238426['x']>_0x2cd193+_0x536827||_0x238426['x']<_0x2cd193||_0x238426['y']>_0x39db60+_0x2f3167||_0x238426['y']<_0x39db60?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x536994){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x36603f){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x36603f):null;

},'storageGet':function(_0x56d877){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x56d877):null;

},'storageSet':function(_0x126d9f,_0x4c5b4c){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x126d9f,_0x4c5b4c):null;

},'assert':function(_0x37f479,_0x5a6fe8,_0x34090d){
if(_0x5a6fe8!==_0x34090d)throw'actualValue:'+_0x5a6fe8+'\x20not\x20equal\x20to\x20testValue:'+_0x34090d+'\x20at\x20'+_0x37f479;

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
var _0x356b04=this['storage']['get'](this['storageName']);
if(null===_0x356b04||'undefined'===typeof _0x356b04)_0x356b04=this['initData']();
for(var _0x4804e7 in _0x356b04)this['sessionData'][_0x4804e7]=_0x356b04[_0x4804e7];
this['storage']['set'](this['storageName'],_0x356b04);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x4e61a9=this['storage']['get'](this['storageName']),_0x54248c;
for(_0x54248c in _0x4e61a9)_0x4e61a9[_0x54248c]=this['sessionData'][_0x54248c];
this['storage']['set'](this['storageName'],_0x4e61a9);

};
ig['Game']['prototype']['load']=function(_0x1291a3){
return this['storage']['get'](this['storageName'])[_0x1291a3];

};
ig['Game']['prototype']['save']=function(_0x56a7df,_0x5c4876){
var _0x29a9ef=this['storage']['get'](this['storageName']);
_0x29a9ef[_0x56a7df]=_0x5c4876;
this['storage']['set'](this['storageName'],_0x29a9ef);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','resources':[new ig['Image']('media/graphics/sprites/ingame.png'),new ig['Image']('media/graphics/backgrounds/grey-bg.png'),new ig['Image']('media/graphics/backgrounds/bg.png'),new ig['Image']('media/graphics/backgrounds/blur-bg.png'),new ig['Image']('media/graphics/backgrounds/bg-menu.png')],'bg':null,'logo':null,'loadBg':new ig['Image']('media/graphics/splash/load-bar.png'),'loadBar':new ig['Image']('media/graphics/splash/load-fill.png'),'loadAssets':[{
'type':'image','name':'logo-en','path':'media/graphics/sprites/logo.png'
},{
'type':'json','name':'ingame'
}],'_unloadedAtlas':[],'init':function(_0x5a7472,_0xce88fa){
for(var _0x2f719a=0x0;
_0x2f719a<this['loadAssets']['length'];
_0x2f719a++){
var _0x24fc4e=this['loadAssets'][_0x2f719a];
_0x24fc4e['loaded']=!0x1;
this['_unloadedAtlas']['push'](_0x24fc4e);

}this['parent'](_0x5a7472,_0xce88fa);
ig['apiHandler']['run']('MJSPreroll');

},'load':function(){
ig['system']['clear']('#000');
if(!this['resources']['length']){
if(!this['loadAssets']['length']){
this['end']();
return;

}this['loadingAssets']();

}for(var _0x13eb61=0x0;
_0x13eb61<this['resources']['length'];
_0x13eb61++)this['loadResource'](this['resources'][_0x13eb61]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x522c1d){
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
\x20font-family:\x20'+fonts['font1']+';
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x274006){
console['log'](_0x274006);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x522c1d&&_0x522c1d();

});

}
},'_loadCallback':function(_0x2c74df,_0x24efe4){
if(_0x24efe4){
for(var _0x53aa7c=_0x2c74df['split']('.'),_0x3b1559='',_0x4bcf7f=0x0;
_0x4bcf7f<_0x53aa7c['length']-0x1;
_0x4bcf7f++)_0x3b1559+=_0x53aa7c[_0x4bcf7f];
_0x3b1559=_0x3b1559['split']('/');
_0x3b1559=_0x3b1559[_0x3b1559['length']-0x1];
imgCache[_0x3b1559]?imgCache[_0x3b1559]['path']['img']=_0x2c74df:(imgCache[_0x3b1559]={
'path':{
'img':'','json':''
}
},_0x4bcf7f=_0x53aa7c[_0x53aa7c['length']-0x1],'png'==_0x4bcf7f||'PNG'==_0x4bcf7f||'jpg'==_0x4bcf7f||'JPG'==_0x4bcf7f?imgCache[_0x3b1559]['path']['img']=_0x2c74df:imgCache[_0x3b1559]['path'][_0x53aa7c[_0x53aa7c['length']-0x1]]=_0x2c74df);
this['_unloaded']['erase'](_0x2c74df);

}else throw'Failed\x20to\x20load\x20resource:\x20'+_0x2c74df;
this['status']=0x1-(this['_unloaded']['length']+this['_unloadedAtlas']['length'])/(this['resources']['length']+this['loadAssets']['length']);
0x0==this['_unloaded']['length']&&this['loadingAssets']();

},'loadingAssets':function(){
for(var _0xcc4da2=0x0;
_0xcc4da2<this['loadAssets']['length'];
_0xcc4da2++){
var _0x950da5=this['loadAssets'][_0xcc4da2],_0x203ccb=null;
'image'==_0x950da5['type']?_0x203ccb=this['imgLoaded']['bind'](this):'json'==_0x950da5['type']&&(_0x950da5['path']='',_0x203ccb=this['jsonLoaded']['bind'](this));
console['log'](_0x950da5['type']);
ig['Asset'][_0x950da5['type']](_0x950da5['name'],_0x950da5['path'],_0x203ccb);

}this['loadAssets']['length']||this['end']();

},'jsonLoaded':function(_0x37cd3f,_0x342ef2){
if(_0x37cd3f){
for(var _0x593646=0x0;
_0x593646<this['_unloadedAtlas']['length'];
_0x593646++)_0x37cd3f=this['_unloadedAtlas'][_0x593646],_0x37cd3f['name']==_0x342ef2&&(this['_unloadedAtlas'][_0x593646]['loaded']=!0x0);
console['log']('Json\x20Loaded');

}else throw'Failed\x20to\x20load\x20atlas:\x20'+_0x342ef2;
this['checkUnloadedAtlas']();

},'imgLoaded':function(_0x555457,_0x1f528b){
if(_0x1f528b)for(var _0x2dd231=0x0;
_0x2dd231<this['_unloadedAtlas']['length'];
_0x2dd231++)this['_unloadedAtlas'][_0x2dd231]['path']==_0x555457&&(this['_unloadedAtlas'][_0x2dd231]['loaded']=!0x0);
else throw'Failed\x20to\x20load\x20image:\x20'+_0x555457;
imageCache[_0x555457]||(imageCache[_0x555457]=ig['Image']['cache'][_0x555457]);
this['checkUnloadedAtlas']();

},'checkUnloadedAtlas':function(){
for(var _0x22bdde=0x0,_0x6cc6b5=0x0;
_0x6cc6b5<this['_unloadedAtlas']['length'];
_0x6cc6b5++)this['_unloadedAtlas'][_0x6cc6b5]['loaded']&&_0x22bdde++;
this['status']=0x1-(this['_unloaded']['length']+(this['_unloadedAtlas']['length']-_0x22bdde))/(this['resources']['length']+this['loadAssets']['length']);
_0x22bdde==this['loadAssets']['length']&&setTimeout(this['end']['bind'](this),0xfa);

},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'];
this['animWidth']=this['customAnim']['width'];
this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step']();
this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0xc394d8=ig['system']['context'];
_0xc394d8['save']();
var _0x1ecbe5=ig['system']['height']>ig['system']['width'],_0x4c3af5=(ig['system']['height']-ig['responsive']['originalHeight'])/0x2,_0x37419e=ig['system']['width']/0x2,_0x3a6e80=ig['system']['height']/0x2;
if(this['bg']){
_0xc394d8['save']();
var _0x307a64=0x1;
this['bg']['width']<ig['system']['width']&&(_0x307a64=ig['system']['width']/this['bg']['width']);
_0xc394d8['translate'](ig['system']['getDrawPos'](_0x37419e),ig['system']['getDrawPos'](_0x3a6e80));
_0xc394d8['scale'](_0x307a64,_0x307a64);
this['bg']['draw'](-this['bg']['width']/0x2,-this['bg']['height']/0x2);
_0xc394d8['restore']();

}else imgCache['blur-bg']&&(this['bg']=ig['Image']['cache'][imgCache['blur-bg']['path']['img']]);
_0x3a6e80-=this['loadBg']['height']/0x2;
this['logo']?this['logo']&&0x0<this['logo']['height']&&(_0x4c3af5=0x14+_0x4c3af5+this['logo']['height']/0x2,_0xc394d8['save'](),_0xc394d8['translate'](ig['system']['getDrawPos'](_0x37419e),ig['system']['getDrawPos'](_0x4c3af5)),_0x3a6e80=0x1,_0x1ecbe5||(_0x3a6e80=0.8,_0xc394d8['scale'](_0x3a6e80,_0x3a6e80)),this['logo']['draw'](-(this['logo']['width']/0x2),-(this['logo']['height']/0x2)),_0xc394d8['restore'](),_0x3a6e80=_0x4c3af5+0.5*this['logo']['height']*_0x3a6e80+0x1e):imgCache['logo-en']&&(this['logo']=ig['Image']['cache'][imgCache['logo-en']['path']['img']]);
_0x1ecbe5=_0x37419e-this['loadBg']['width']/0x2;
this['loadBg']['draw'](_0x1ecbe5,_0x3a6e80);
_0x1ecbe5+=0x5;
_0x37419e=_0x3a6e80+0x5;
this['loadBar']['draw'](_0x1ecbe5,_0x37419e,0x0,0x0,this['loadBar']['width']*this['_drawStatus'],this['loadBar']['height']);
_0x4c3af5=_STRINGS['Splash']['Loading'];
_0xc394d8['fillStyle']='#542eaf';
_0x3a6e80=0.8*this['loadBar']['height'];
_0xc394d8['font']=_0x3a6e80+'px\x20'+fonts['font1'];
_0xc394d8['textAlign']='center';
_0xc394d8['fillText'](_0x4c3af5,_0x1ecbe5+this['loadBar']['width']/0x2,_0x37419e+this['loadBar']['height']/0x2+0.8*_0x3a6e80-0.5*_0x3a6e80+0x3);
_0xc394d8['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x24b7b8){
for(var _0x30d2f3=0x0;
_0x30d2f3<this['length'];
++_0x30d2f3)if(this[_0x30d2f3]===_0x24b7b8)return _0x30d2f3;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3c5249=[],_0x45767e=0x0;
_0x45767e<this['tweens']['length'];
_0x45767e++)this['tweens'][_0x45767e]['update'](),this['tweens'][_0x45767e]['complete']||_0x3c5249['push'](this['tweens'][_0x45767e]);
this['tweens']=_0x3c5249;

}
};
ig['Entity']['prototype']['tween']=function(_0x31e274,_0x1cfb35,_0x3e9059){
_0x31e274=new ig['Tween'](this,_0x31e274,_0x1cfb35,_0x3e9059);
this['tweens']['push'](_0x31e274);
return _0x31e274;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x4e8cf2=0x0;
_0x4e8cf2<this['tweens']['length'];
_0x4e8cf2++)this['tweens'][_0x4e8cf2]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x383bfe=0x0;
_0x383bfe<this['tweens']['length'];
_0x383bfe++)this['tweens'][_0x383bfe]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x58f1ab){
for(var _0x23f0fb=0x0;
_0x23f0fb<this['tweens']['length'];
_0x23f0fb++)this['tweens'][_0x23f0fb]['stop'](_0x58f1ab);

};
ig['Tween']=function(_0x157fca,_0x3b64e8,_0x3b71a2,_0x2e2916){
var _0x53db6a={

},_0x522cc0={

},_0x17cd8c={

},_0x8f3352=0x0,_0x21bbea=!0x1,_0x1b0e75=!0x1,_0x48cb8e=!0x1;
this['duration']=_0x3b71a2;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x2e2916);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x45811f){
_0x48cb8e=_0x45811f;

};
this['initEnd']=function(_0x18977c,_0xad812,_0x3f2f46){
if('object'!==typeof _0xad812[_0x18977c])_0x3f2f46[_0x18977c]=_0xad812[_0x18977c];
else for(subprop in _0xad812[_0x18977c])_0x3f2f46[_0x18977c]||(_0x3f2f46[_0x18977c]={

}),this['initEnd'](subprop,_0xad812[_0x18977c],_0x3f2f46[_0x18977c]);

};
this['initStart']=function(_0x363aa8,_0x46637f,_0x4e0ce2,_0x209b5e){
if('object'!==typeof _0x4e0ce2[_0x363aa8])'undefined'!==typeof _0x46637f[_0x363aa8]&&(_0x209b5e[_0x363aa8]=_0x4e0ce2[_0x363aa8]);
else for(subprop in _0x4e0ce2[_0x363aa8])_0x209b5e[_0x363aa8]||(_0x209b5e[_0x363aa8]={

}),'undefined'!==typeof _0x46637f[_0x363aa8]&&this['initStart'](subprop,_0x46637f[_0x363aa8],_0x4e0ce2[_0x363aa8],_0x209b5e[_0x363aa8]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x8f3352=0x0;
-0x1==_0x157fca['tweens']['indexOf'](this)&&_0x157fca['tweens']['push'](this);
_0x1b0e75=!0x0;
_0x21bbea=new ig['Timer']();
for(var _0x1b534a in _0x3b64e8)this['initEnd'](_0x1b534a,_0x3b64e8,_0x522cc0);
for(_0x1b534a in _0x522cc0)this['initStart'](_0x1b534a,_0x522cc0,_0x157fca,_0x53db6a),this['initDelta'](_0x1b534a,_0x17cd8c,_0x157fca,_0x522cc0);

};
this['initDelta']=function(_0x33189f,_0x42e7b9,_0x1d6035,_0xc17c83){
if('object'!==typeof _0xc17c83[_0x33189f])_0x42e7b9[_0x33189f]=_0xc17c83[_0x33189f]-_0x1d6035[_0x33189f];
else for(subprop in _0xc17c83[_0x33189f])_0x42e7b9[_0x33189f]||(_0x42e7b9[_0x33189f]={

}),this['initDelta'](subprop,_0x42e7b9[_0x33189f],_0x1d6035[_0x33189f],_0xc17c83[_0x33189f]);

};
this['propUpdate']=function(_0x4b898d,_0x4c2489,_0x331daf,_0x1bccf7,_0x441a49){
if('object'!==typeof _0x331daf[_0x4b898d])_0x4c2489[_0x4b898d]='undefined'!=typeof _0x331daf[_0x4b898d]?_0x331daf[_0x4b898d]+_0x1bccf7[_0x4b898d]*_0x441a49:_0x4c2489[_0x4b898d];
else for(subprop in _0x331daf[_0x4b898d])this['propUpdate'](subprop,_0x4c2489[_0x4b898d],_0x331daf[_0x4b898d],_0x1bccf7[_0x4b898d],_0x441a49);

};
this['propSet']=function(_0x28947b,_0x5ade70,_0x3995ba){
if('object'!==typeof _0x5ade70[_0x28947b])_0x3995ba[_0x28947b]=_0x5ade70[_0x28947b];
else for(subprop in _0x5ade70[_0x28947b])_0x3995ba[_0x28947b]||(_0x3995ba[_0x28947b]={

}),this['propSet'](subprop,_0x5ade70[_0x28947b],_0x3995ba[_0x28947b]);

};
this['update']=function(){
if(!_0x1b0e75)return!0x1;
if(this['delay']){
if(_0x21bbea['delta']()<this['delay'])return;
this['delay']=0x0;
_0x21bbea['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x3242e2=(_0x21bbea['delta']()+_0x8f3352)/this['duration'],_0x3242e2=0x1<_0x3242e2?0x1:_0x3242e2,_0x2dce31=this['easing'](_0x3242e2);
for(property in _0x17cd8c)this['propUpdate'](property,_0x157fca,_0x53db6a,_0x17cd8c,_0x2dce31);
if(0x1<=_0x3242e2){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x48cb8e&&_0x48cb8e['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x53db6a)this['propSet'](property,_0x53db6a,_0x157fca);
_0x8f3352=0x0;
_0x21bbea['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x3242e2={

};
_0x2dce31={

};
ig['merge'](_0x3242e2,_0x522cc0);
ig['merge'](_0x2dce31,_0x53db6a);
ig['merge'](_0x53db6a,_0x3242e2);
ig['merge'](_0x522cc0,_0x2dce31);
for(property in _0x522cc0)this['initDelta'](property,_0x17cd8c,_0x157fca,_0x522cc0);
_0x8f3352=0x0;
_0x21bbea['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x21bbea&&_0x21bbea['delta']&&(_0x8f3352+=_0x21bbea['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x21bbea&&_0x21bbea['reset']&&_0x21bbea['reset']();

};
this['stop']=function(_0x1b24c9){
_0x1b24c9&&(this['loop']=this['complete']=this['paused']=!0x1,_0x8f3352+=_0x3b71a2,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x5ce19e){
return _0x5ce19e;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x56da1f){
return _0x56da1f*_0x56da1f;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x13e642){
return-_0x13e642*(_0x13e642-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x27b315){
return 0x1>(_0x27b315*=0x2)?0.5*_0x27b315*_0x27b315:-0.5*(--_0x27b315*(_0x27b315-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x27cc9a){
return _0x27cc9a*_0x27cc9a*_0x27cc9a;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x36ef7d){
return--_0x36ef7d*_0x36ef7d*_0x36ef7d+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0xabb557){
return 0x1>(_0xabb557*=0x2)?0.5*_0xabb557*_0xabb557*_0xabb557:0.5*((_0xabb557-=0x2)*_0xabb557*_0xabb557+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x31188d){
return _0x31188d*_0x31188d*_0x31188d*_0x31188d;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0xf06d36){
return-(--_0xf06d36*_0xf06d36*_0xf06d36*_0xf06d36-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3712f2){
return 0x1>(_0x3712f2*=0x2)?0.5*_0x3712f2*_0x3712f2*_0x3712f2*_0x3712f2:-0.5*((_0x3712f2-=0x2)*_0x3712f2*_0x3712f2*_0x3712f2-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x535ee2){
return _0x535ee2*_0x535ee2*_0x535ee2*_0x535ee2*_0x535ee2;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x4ec08e){
return(_0x4ec08e-=0x1)*_0x4ec08e*_0x4ec08e*_0x4ec08e*_0x4ec08e+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x477af5){
return 0x1>(_0x477af5*=0x2)?0.5*_0x477af5*_0x477af5*_0x477af5*_0x477af5*_0x477af5:0.5*((_0x477af5-=0x2)*_0x477af5*_0x477af5*_0x477af5*_0x477af5+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x207c58){
return-Math['cos'](_0x207c58*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x56afd9){
return Math['sin'](_0x56afd9*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x1f51d8){
return-0.5*(Math['cos'](Math['PI']*_0x1f51d8)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x40837b){
return 0x0==_0x40837b?0x0:Math['pow'](0x2,0xa*(_0x40837b-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x4a238f){
return 0x1==_0x4a238f?0x1:-Math['pow'](0x2,-0xa*_0x4a238f)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x426d3a){
return 0x0==_0x426d3a?0x0:0x1==_0x426d3a?0x1:0x1>(_0x426d3a*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x426d3a-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x426d3a-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x271161){
return-(Math['sqrt'](0x1-_0x271161*_0x271161)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x7bd314){
return Math['sqrt'](0x1- --_0x7bd314*_0x7bd314);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x4c3ae5){
return 0x1>(_0x4c3ae5/=0.5)?-0.5*(Math['sqrt'](0x1-_0x4c3ae5*_0x4c3ae5)-0x1):0.5*(Math['sqrt'](0x1-(_0x4c3ae5-=0x2)*_0x4c3ae5)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x5c2224){
var _0x37594d,_0x2c6e86=0.1,_0x49c9cd=0.4;
if(0x0==_0x5c2224)return 0x0;
if(0x1==_0x5c2224)return 0x1;
_0x49c9cd||(_0x49c9cd=0.3);
!_0x2c6e86||0x1>_0x2c6e86?(_0x2c6e86=0x1,_0x37594d=_0x49c9cd/0x4):_0x37594d=_0x49c9cd/(0x2*Math['PI'])*Math['asin'](0x1/_0x2c6e86);
return-(_0x2c6e86*Math['pow'](0x2,0xa*(_0x5c2224-=0x1))*Math['sin'](0x2*(_0x5c2224-_0x37594d)*Math['PI']/_0x49c9cd));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x8e676b){
var _0x59ad3b,_0x53ec73=0.1,_0x4422e0=0.4;
if(0x0==_0x8e676b)return 0x0;
if(0x1==_0x8e676b)return 0x1;
_0x4422e0||(_0x4422e0=0.3);
!_0x53ec73||0x1>_0x53ec73?(_0x53ec73=0x1,_0x59ad3b=_0x4422e0/0x4):_0x59ad3b=_0x4422e0/(0x2*Math['PI'])*Math['asin'](0x1/_0x53ec73);
return _0x53ec73*Math['pow'](0x2,-0xa*_0x8e676b)*Math['sin'](0x2*(_0x8e676b-_0x59ad3b)*Math['PI']/_0x4422e0)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x2344a2){
var _0x33219a,_0x5e4ca5=0.1,_0xcbc35=0.4;
if(0x0==_0x2344a2)return 0x0;
if(0x1==_0x2344a2)return 0x1;
_0xcbc35||(_0xcbc35=0.3);
!_0x5e4ca5||0x1>_0x5e4ca5?(_0x5e4ca5=0x1,_0x33219a=_0xcbc35/0x4):_0x33219a=_0xcbc35/(0x2*Math['PI'])*Math['asin'](0x1/_0x5e4ca5);
return 0x1>(_0x2344a2*=0x2)?-0.5*_0x5e4ca5*Math['pow'](0x2,0xa*(_0x2344a2-=0x1))*Math['sin'](0x2*(_0x2344a2-_0x33219a)*Math['PI']/_0xcbc35):0.5*_0x5e4ca5*Math['pow'](0x2,-0xa*(_0x2344a2-=0x1))*Math['sin'](0x2*(_0x2344a2-_0x33219a)*Math['PI']/_0xcbc35)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0xb5a02){
return _0xb5a02*_0xb5a02*(2.70158*_0xb5a02-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x21dff0){
return(_0x21dff0-=0x1)*_0x21dff0*(2.70158*_0x21dff0+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x5b93f8){
return 0x1>(_0x5b93f8*=0x2)?0.5*_0x5b93f8*_0x5b93f8*(3.5949095*_0x5b93f8-2.5949095):0.5*((_0x5b93f8-=0x2)*_0x5b93f8*(3.5949095*_0x5b93f8+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x4f8b2d){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x4f8b2d);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x21e479){
return(_0x21e479/=0x1)<0x1/2.75?7.5625*_0x21e479*_0x21e479:_0x21e479<0x2/2.75?7.5625*(_0x21e479-=1.5/2.75)*_0x21e479+0.75:_0x21e479<2.5/2.75?7.5625*(_0x21e479-=2.25/2.75)*_0x21e479+0.9375:7.5625*(_0x21e479-=2.625/2.75)*_0x21e479+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0xca7146){
return 0.5>_0xca7146?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0xca7146):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0xca7146-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x380c6f,_0x6a3940){
var _0x1b15d3=_0x380c6f['length']-0x1,_0x4ce47f=_0x1b15d3*_0x6a3940,_0x4b7793=Math['floor'](_0x4ce47f),_0x59f806=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x6a3940?_0x59f806(_0x380c6f[0x0],_0x380c6f[0x1],_0x4ce47f):0x1<_0x6a3940?_0x59f806(_0x380c6f[_0x1b15d3],_0x380c6f[_0x1b15d3-0x1],_0x1b15d3-_0x4ce47f):_0x59f806(_0x380c6f[_0x4b7793],_0x380c6f[_0x4b7793+0x1>_0x1b15d3?_0x1b15d3:_0x4b7793+0x1],_0x4ce47f-_0x4b7793);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x3f6e76){
this['standing']=!0x1;
_0x3f6e76['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x3f6e76['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3f6e76['collision']['slope']){
var _0x5b3787=_0x3f6e76['collision']['slope'];
if(0x0<this['bounciness']){
var _0xd5af2a=this['vel']['x']*_0x5b3787['nx']+this['vel']['y']*_0x5b3787['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5b3787['nx']*_0xd5af2a)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x5b3787['ny']*_0xd5af2a)*this['bounciness'];

}else _0xd5af2a=(this['vel']['x']*_0x5b3787['x']+this['vel']['y']*_0x5b3787['y'])/(_0x5b3787['x']*_0x5b3787['x']+_0x5b3787['y']*_0x5b3787['y']),this['vel']['x']=_0x5b3787['x']*_0xd5af2a,this['vel']['y']=_0x5b3787['y']*_0xd5af2a,_0x5b3787=Math['atan2'](_0x5b3787['x'],_0x5b3787['y']),_0x5b3787>this['slopeStanding']['min']&&_0x5b3787<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x3f6e76['pos']['x'];
this['pos']['y']=_0x3f6e76['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xf2ecad){
for(var _0x986a1e=0x0;
_0x986a1e<this['length'];
++_0x986a1e)if(this[_0x986a1e]===_0xf2ecad)return _0x986a1e;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5d0e8d){
this['_tweens']['push'](_0x5d0e8d);

},'remove':function(_0x3dab99){
_0x3dab99=this['_tweens']['indexOf'](_0x3dab99);
-0x1!==_0x3dab99&&this['_tweens']['splice'](_0x3dab99,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x2ccd84=0x0,_0x5e9c14=null;
_0x2ccd84<this['_tweens']['length'];
)_0x5e9c14=this['_tweens'][_0x2ccd84],_0x5e9c14['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x5e9c14),_0x5e9c14['pause']()),_0x2ccd84++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x57ec95=0x0;
_0x57ec95<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x57ec95]['resume'](),_0x57ec95++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x32ecb7,_0xa868e3){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x292d3=0x0;
for(_0x32ecb7=void 0x0!==_0x32ecb7?_0x32ecb7:ig['game']['tweens']['now']();
_0x292d3<this['_tweens']['length'];
)this['_tweens'][_0x292d3]['update'](_0x32ecb7)||_0xa868e3?_0x292d3++:this['_tweens']['splice'](_0x292d3,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x1ed86e){
this['_object']=_0x1ed86e;

},'to':function(_0x18cfd7,_0x3b7353){
this['_valuesEnd']=_0x18cfd7;
void 0x0!==_0x3b7353&&(this['_duration']=_0x3b7353);
return this;

},'start':function(_0x3b17ab){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x3b17ab?_0x3b17ab:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x5067d0 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x5067d0]instanceof Array){
if(0x0===this['_valuesEnd'][_0x5067d0]['length'])continue;
this['_valuesEnd'][_0x5067d0]=[this['_object'][_0x5067d0]]['concat'](this['_valuesEnd'][_0x5067d0]);

}void 0x0!==this['_object'][_0x5067d0]&&(this['_valuesStart'][_0x5067d0]=this['_object'][_0x5067d0],!0x1===this['_valuesStart'][_0x5067d0]instanceof Array&&(this['_valuesStart'][_0x5067d0]*=0x1),this['_valuesStartRepeat'][_0x5067d0]=this['_valuesStart'][_0x5067d0]||0x0);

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
var _0x236d73=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x236d73;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x2fcaa2=0x0,_0x2f37de=this['_chainedTweens']['length'];
_0x2fcaa2<_0x2f37de;
_0x2fcaa2++)this['_chainedTweens'][_0x2fcaa2]['stop']();

},'delay':function(_0x3b134b){
this['_delayTime']=_0x3b134b;
return this;

},'repeat':function(_0x18ca41){
this['_repeat']=_0x18ca41;
return this;

},'repeatDelay':function(_0x3f3880){
this['_repeatDelayTime']=_0x3f3880;
return this;

},'yoyo':function(_0x21db64){
this['_yoyo']=_0x21db64;
return this;

},'easing':function(_0x50f7a8){
this['_easingFunction']=_0x50f7a8;
return this;

},'interpolation':function(_0x8cfe79){
this['_interpolationFunction']=_0x8cfe79;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x2baf3e){
this['_onStartCallback']=_0x2baf3e;
return this;

},'onUpdate':function(_0x1072db){
this['_onUpdateCallback']=_0x1072db;
return this;

},'onComplete':function(_0x3a9e07){
this['_onCompleteCallback']=_0x3a9e07;
return this;

},'onStop':function(_0x5e6e9a){
this['_onStopCallback']=_0x5e6e9a;
return this;

},'onPause':function(_0x3c42a4){
this['_onPauseCallback']=_0x3c42a4;
return this;

},'onResume':function(_0x5ef4e1){
this['_onResumeCallback']=_0x5ef4e1;
return this;

},'update':function(_0x2bac3c){
var _0x5170d6,_0x240f7e,_0x22639e;
if(_0x2bac3c<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x240f7e=(_0x2bac3c-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x240f7e=0x1<_0x240f7e?0x1:_0x240f7e;
_0x22639e=this['_easingFunction'](_0x240f7e);
for(_0x5170d6 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x5170d6]){
var _0x51f1d9=this['_valuesStart'][_0x5170d6]||0x0,_0x12157e=this['_valuesEnd'][_0x5170d6];
_0x12157e instanceof Array?this['_object'][_0x5170d6]=this['_interpolationFunction'](_0x12157e,_0x22639e):('string'===typeof _0x12157e&&(_0x12157e='+'===_0x12157e['charAt'](0x0)||'-'===_0x12157e['charAt'](0x0)?_0x51f1d9+parseFloat(_0x12157e):parseFloat(_0x12157e)),'number'===typeof _0x12157e&&(this['_object'][_0x5170d6]=_0x51f1d9+(_0x12157e-_0x51f1d9)*_0x22639e));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x22639e);
if(0x1===_0x240f7e)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x5170d6 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x5170d6]&&(this['_valuesStartRepeat'][_0x5170d6]=_valuesStartRepeat[_0x5170d6]+parseFloat(_valuesEnd[_0x5170d6])),this['_yoyo']&&(_0x240f7e=this['_valuesStartRepeat'][_0x5170d6],this['_valuesStartRepeat'][_0x5170d6]=this['_valuesEnd'][_0x5170d6],this['_valuesEnd'][_0x5170d6]=_0x240f7e),this['_valuesStart'][_0x5170d6]=this['_valuesStartRepeat'][_0x5170d6];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x2bac3c+this['_repeatDelayTime']:_0x2bac3c+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x2bac3c=0x0;
for(_0x5170d6=this['_chainedTweens']['length'];
_0x2bac3c<_0x5170d6;
_0x2bac3c++)this['_chainedTweens'][_0x2bac3c]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x3d95d9=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x5e79df,_0x51078b){
var _0x575904=_0x5e79df['length']-0x1,_0x398e5b=_0x575904*_0x51078b,_0x2eb9ec=Math['floor'](_0x398e5b),_0x554804=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x51078b?_0x554804(_0x5e79df[0x0],_0x5e79df[0x1],_0x398e5b):0x1<_0x51078b?_0x554804(_0x5e79df[_0x575904],_0x5e79df[_0x575904-0x1],_0x575904-_0x398e5b):_0x554804(_0x5e79df[_0x2eb9ec],_0x5e79df[_0x2eb9ec+0x1>_0x575904?_0x575904:_0x2eb9ec+0x1],_0x398e5b-_0x2eb9ec);

},'Bezier':function(_0xa4df8b,_0x57f410){
for(var _0x4316e2=0x0,_0x37a643=_0xa4df8b['length']-0x1,_0x2cd659=Math['pow'],_0x2cc406=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3cd61f=0x0;
_0x3cd61f<=_0x37a643;
_0x3cd61f++)_0x4316e2+=_0x2cd659(0x1-_0x57f410,_0x37a643-_0x3cd61f)*_0x2cd659(_0x57f410,_0x3cd61f)*_0xa4df8b[_0x3cd61f]*_0x2cc406(_0x37a643,_0x3cd61f);
return _0x4316e2;

},'CatmullRom':function(_0x3c0318,_0x2f2278){
var _0x247826=_0x3c0318['length']-0x1,_0x3d29e0=_0x247826*_0x2f2278,_0x5ed1c9=Math['floor'](_0x3d29e0),_0x4a9132=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x3c0318[0x0]===_0x3c0318[_0x247826]?(0x0>_0x2f2278&&(_0x5ed1c9=Math['floor'](_0x3d29e0=_0x247826*(0x1+_0x2f2278))),_0x4a9132(_0x3c0318[(_0x5ed1c9-0x1+_0x247826)%_0x247826],_0x3c0318[_0x5ed1c9],_0x3c0318[(_0x5ed1c9+0x1)%_0x247826],_0x3c0318[(_0x5ed1c9+0x2)%_0x247826],_0x3d29e0-_0x5ed1c9)):0x0>_0x2f2278?_0x3c0318[0x0]-(_0x4a9132(_0x3c0318[0x0],_0x3c0318[0x0],_0x3c0318[0x1],_0x3c0318[0x1],-_0x3d29e0)-_0x3c0318[0x0]):0x1<_0x2f2278?_0x3c0318[_0x247826]-(_0x4a9132(_0x3c0318[_0x247826],_0x3c0318[_0x247826],_0x3c0318[_0x247826-0x1],_0x3c0318[_0x247826-0x1],_0x3d29e0-_0x247826)-_0x3c0318[_0x247826]):_0x4a9132(_0x3c0318[_0x5ed1c9?_0x5ed1c9-0x1:0x0],_0x3c0318[_0x5ed1c9],_0x3c0318[_0x247826<_0x5ed1c9+0x1?_0x247826:_0x5ed1c9+0x1],_0x3c0318[_0x247826<_0x5ed1c9+0x2?_0x247826:_0x5ed1c9+0x2],_0x3d29e0-_0x5ed1c9);

},'Utils':{
'Linear':function(_0x1dc40e,_0x5ae0ac,_0x59dfa4){
return(_0x5ae0ac-_0x1dc40e)*_0x59dfa4+_0x1dc40e;

},'Bernstein':function(_0x4f4ef6,_0x287da4){
var _0x481937=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x481937(_0x4f4ef6)/_0x481937(_0x287da4)/_0x481937(_0x4f4ef6-_0x287da4);

},'Factorial':function(_0x32f48d){
var _0x55d90b=0x1;
if(_0x3d95d9[_0x32f48d])return _0x3d95d9[_0x32f48d];
for(var _0x181dd1=_0x32f48d;
0x1<_0x181dd1;
_0x181dd1--)_0x55d90b*=_0x181dd1;
return _0x3d95d9[_0x32f48d]=_0x55d90b;

},'CatmullRom':function(_0x373286,_0x547cfd,_0x4825ef,_0xab86b0,_0x2b63d1){
_0x373286=0.5*(_0x4825ef-_0x373286);
_0xab86b0=0.5*(_0xab86b0-_0x547cfd);
var _0x7cefcb=_0x2b63d1*_0x2b63d1;
return(0x2*_0x547cfd-0x2*_0x4825ef+_0x373286+_0xab86b0)*_0x2b63d1*_0x7cefcb+(-0x3*_0x547cfd+0x3*_0x4825ef-0x2*_0x373286-_0xab86b0)*_0x7cefcb+_0x373286*_0x2b63d1+_0x547cfd;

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

}var _0x1dd1b0=getQueryVariable('webview');
if(_0x1dd1b0)switch(_0x1dd1b0){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x1dd1b0=getQueryVariable('debug'))switch(_0x1dd1b0){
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
'init':function(_0x53757c,_0x587004){
this['game']=_0x53757c;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x587004);

},'loadLevel':function(_0xe78d88){
for(var _0x3363a5 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x8fe0ca=ig['domHandler']['getElementById']('#'+_0x3363a5);
ig['domHandler']['hide'](_0x8fe0ca);

}this['currentLevel']=_0xe78d88;
this['game']['loadLevel'](this['levels'][_0xe78d88]);
return!0x0;

},'loadLevelWithoutEntities':function(_0xd147e2){
this['currentLevel']=_0xd147e2;
this['game']['loadLevelWithoutEntities'](this['levels'][_0xd147e2]);
return!0x0;

},'append':function(_0x2d422d){
newLevels=[];
return'object'===typeof _0x2d422d?(_0x2d422d['constructor']===[]['constructor']?newLevels=_0x2d422d:newLevels[0x0]=_0x2d422d,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x1dae4a){
var _0x343e78=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x1dae4a&&(_0x343e78=i);
return 0x0<=_0x343e78?this['loadLevel'](_0x343e78):!0x1;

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

},'isSet':function(_0x154744){
return null!==this['get'](_0x154744);

},'initUnset':function(_0x9a119,_0x2c07b5){
null===this['get'](_0x9a119)&&this['set'](_0x9a119,_0x2c07b5);

},'get':function(_0x58e3da){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x58e3da));

}catch(_0x238803){
return window['localStorage']['getItem'](_0x58e3da);

}
},'getInt':function(_0x1c8068){
return~~this['get'](_0x1c8068);

},'getFloat':function(_0x4a2ab3){
return parseFloat(this['get'](_0x4a2ab3));

},'getBool':function(_0x49a592){
return!!this['get'](_0x49a592);

},'key':function(_0xb53678){
return this['isCapable']()?window['localStorage']['key'](_0xb53678):null;

},'set':function(_0x37f1f1,_0xc1984c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x37f1f1,JSON['stringify'](_0xc1984c));

}catch(_0x32fec1){
console['log'](_0x32fec1);

}
},'setHighest':function(_0x4477e4,_0x2534da){
_0x2534da>this['getFloat'](_0x4477e4)&&this['set'](_0x4477e4,_0x2534da);

},'remove':function(_0x2c5d65){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2c5d65);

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

}catch(_0x513268){

}
},'requestFullscreen':function(){
var _0x2c956d=document['documentElement'];
_0x2c956d['requestFullscreen']?_0x2c956d['requestFullscreen']():_0x2c956d['webkitRequestFullscreen']?_0x2c956d['webkitRequestFullscreen']():_0x2c956d['mozRequestFullScreen']?_0x2c956d['mozRequestFullScreen']():_0x2c956d['msRequestFullscreen']?_0x2c956d['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x419ff7){
var _0x24b14d=ig['Fullscreen']['divs'],_0x506536;
for(_0x506536 in _0x24b14d)_0x24b14d=ig['domHandler']['getElementById']('#'+_0x506536),ig['domHandler']['hide'](_0x24b14d);
return this['parent'](_0x419ff7);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x186251=ig['Fullscreen']['divs'],_0x4a0692;
for(_0x4a0692 in _0x186251){
var _0x4fb298=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x1e4824=ig['domHandler']['getElementById']('#'+_0x4a0692),_0x5e774f=_0x186251[_0x4a0692]['entity_pos_x'],_0x40209b=_0x186251[_0x4a0692]['entity_pos_y'],_0x519d34=_0x186251[_0x4a0692]['width'],_0x221fbe=_0x186251[_0x4a0692]['height'],_0x27bf3f=ig['domHandler']['getElementById']('#canvas'),_0x27bf3f=ig['domHandler']['getOffsets'](_0x27bf3f);
ig['domHandler']['css'](_0x1e4824,{
'float':'left','position':'absolute','left':Math['floor'](_0x27bf3f['left']+_0x5e774f*_0x4fb298)+'px','top':Math['floor'](_0x27bf3f['top']+_0x40209b*_0x4fb298)+'px','width':Math['floor'](_0x519d34*_0x4fb298)+'px','height':Math['floor'](_0x221fbe*_0x4fb298)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x30acaa,_0x5d4ca7,_0x32c547){
this['parent'](_0x30acaa,_0x5d4ca7,_0x32c547);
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
var _0x513caa=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x513caa?(ig['domHandler']['show'](_0x513caa),ig['domHandler']['attr'](_0x513caa,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x430432,_0x52a6d1){
_0x430432=this['pos']['x'];
_0x52a6d1=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x430432&&this['prevPos']['y']===_0x52a6d1)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x430432,this['prevPos']['y']=_0x52a6d1);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x5ab6ff=this['identifier'],_0x1eabae=this['invisImagePath'],_0x33d534=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x33d534,'id',_0x5ab6ff);
ig['domHandler']['attr'](_0x33d534,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x43c799=ig['domHandler']['create']('a'),_0x1f2280=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x1f2280,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x1f2280,'src',_0x1eabae);
_0x1eabae=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x364821=ig['domHandler']['getElementById']('#canvas'),_0x364821=ig['domHandler']['getOffsets'](_0x364821),_0x5957a5=_0x364821['left'],_0x2c84e8=_0x364821['top'];
console['log'](_0x364821['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x364821=Math['floor'](_0x5957a5+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2c84e8=Math['floor'](_0x2c84e8+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5957a5=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1eabae=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x364821=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2c84e8=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5957a5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1eabae=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x364821=ig['domHandler']['getElementById']('#canvas'),_0x364821=ig['domHandler']['getOffsets'](_0x364821),_0x5957a5=_0x364821['left'],_0x2c84e8=_0x364821['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x364821=Math['floor'](_0x5957a5+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2c84e8=Math['floor'](_0x2c84e8+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5957a5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1eabae=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x364821=Math['floor'](_0x5957a5+this['pos']['x']*_0x1eabae)+'px',_0x2c84e8=Math['floor'](_0x2c84e8+this['pos']['y']*_0x1eabae)+'px',_0x5957a5=Math['floor'](this['size']['x']*_0x1eabae)+'px',_0x1eabae=Math['floor'](this['size']['y']*_0x1eabae)+'px');
ig['domHandler']['css'](_0x33d534,{
'float':'left','position':'absolute','left':_0x364821,'top':_0x2c84e8,'width':_0x5957a5,'height':_0x1eabae,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x33d534,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x43c799,_0x1f2280);
ig['domHandler']['appendChild'](_0x33d534,_0x43c799);
ig['domHandler']['appendToBody'](_0x33d534);
ig['Fullscreen']['divs'][_0x5ab6ff]={

};
ig['Fullscreen']['divs'][_0x5ab6ff]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x5ab6ff]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x5ab6ff]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x5ab6ff]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-storage')['requires']('impact.game','plugins.io.storage-manager')['defines'](function(){
ig['Game']['inject']({
'loadAll':function(){
var _0x1d86f3=this['storage']['get'](this['storageName']);
if(null===_0x1d86f3||'undefined'===typeof _0x1d86f3)_0x1d86f3=this['initData']();
else{
try{
var _0x3176ec=LZString['decompressFromUTF16'](_0x1d86f3),_0x3176ec=JSON['parse'](atob(_0x3176ec));

}catch(_0x5ed3d3){
_0x3176ec=this['initData']();

}_0x1d86f3=_0x3176ec;

}for(var _0x2a8e84 in _0x1d86f3)this['sessionData'][_0x2a8e84]=_0x1d86f3[_0x2a8e84];
this['saveAll']();

},'saveAll':function(){
var _0x4c1257=btoa(JSON['stringify'](this['sessionData'])),_0x4c1257=LZString['compressToUTF16'](_0x4c1257);
this['storage']['set'](this['storageName'],_0x4c1257);

},'load':function(_0x302419){
var _0x3a3980=this['storage']['get'](this['storageName']);
try{
var _0x31de4a=LZString['decompressFromUTF16'](_0x3a3980),_0x31de4a=JSON['parse'](atob(_0x31de4a));

}catch(_0x2dd379){
_0x31de4a=this['initData']();

}this['sessionData'][_0x302419]=_0x31de4a[_0x302419];

},'save':function(_0x245d77,_0x300c96){
var _0x5768ff=this['storage']['get'](this['storageName']);
try{
var _0x3f6a89=LZString['decompressFromUTF16'](_0x5768ff),_0x3f6a89=JSON['parse'](atob(_0x3f6a89));

}catch(_0x569adf){
_0x3f6a89=this['initData']();

}_0x5768ff=_0x3f6a89;
_0x5768ff[_0x245d77]=_0x300c96;
_0x5768ff=btoa(JSON['stringify'](_0x5768ff));
_0x5768ff=LZString['compressToUTF16'](_0x5768ff);
this['storage']['set'](this['storageName'],_0x5768ff);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.random-generator')['defines'](function(){
ig['RandomGenerator']=ig['Class']['extend']({
'init':function(_0x26df49){
'undefined'===typeof _0x26df49&&(_0x26df49=[]);
this['c']=0x1;
this['s2']=this['s1']=this['s0']=0x0;
this['sow'](_0x26df49);

},'sow':function(_0x4127f6){
this['s0']=this['hash']('\x20');
this['s1']=this['hash'](this['s0']);
this['s2']=this['hash'](this['s1']);
this['c']=0x1;
if(_0x4127f6)for(var _0x14cbd4=0x0;
_0x14cbd4<_0x4127f6['length']&&null!=_0x4127f6[_0x14cbd4];
_0x14cbd4++){
var _0x42784f=_0x4127f6[_0x14cbd4];
this['s0']-=this['hash'](_0x42784f);
this['s0']+=~~(0x0>this['s0']);
this['s1']-=this['hash'](_0x42784f);
this['s1']+=~~(0x0>this['s1']);
this['s2']-=this['hash'](_0x42784f);
this['s2']+=~~(0x0>this['s2']);

}
},'rnd':function(){
var _0x16726b=0x1fea77*this['s0']+2.3283064365386963e-10*this['c'];
this['c']=_0x16726b|0x0;
this['s0']=this['s1'];
this['s1']=this['s2'];
return this['s2']=_0x16726b-this['c'];

},'hash':function(_0x4b23f9){
var _0x52d697,_0x3b0772,_0x4e12e9;
_0x4e12e9=0xefc8249d;
_0x4b23f9=_0x4b23f9['toString']();
for(_0x3b0772=0x0;
_0x3b0772<_0x4b23f9['length'];
_0x3b0772++)_0x4e12e9+=_0x4b23f9['charCodeAt'](_0x3b0772),_0x52d697=0.02519603282416938*_0x4e12e9,_0x4e12e9=_0x52d697>>>0x0,_0x52d697-=_0x4e12e9,_0x52d697*=_0x4e12e9,_0x4e12e9=_0x52d697>>>0x0,_0x52d697-=_0x4e12e9,_0x4e12e9+=0x100000000*_0x52d697;
return 2.3283064365386963e-10*(_0x4e12e9>>>0x0);

},'frac':function(){
return this['rnd']['apply'](this)+1.1102230246251565e-16*(0x200000*this['rnd']['apply'](this)|0x0);

},'realInRange':function(_0x13b834,_0xcbf75d){
return this['frac']()*(_0xcbf75d-_0x13b834)+_0x13b834;

},'integerInRange':function(_0x1222a3,_0x11d604){
return Math['floor'](this['realInRange'](0x0,_0x11d604-_0x1222a3+0x1)+_0x1222a3);

},'pick':function(_0x584614){
var _0x3f454b=this['integerInRange'](0x0,_0x584614['length']-0x1);
return _0x584614[_0x3f454b];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.math-collection')['defines'](function(){
Number['prototype']['reverse']=function(_0x486230,_0x23b853){
return this['map'](_0x486230,_0x23b853,_0x23b853,_0x486230);

};
ig['MathCollection']=ig['Class']['extend']({
'DEG_TO_RAD':Math['PI']/0xb4,'RAD_TO_DEG':0xb4/Math['PI'],'degToRad':function(_0x254cdd){
return _0x254cdd*this['DEG_TO_RAD'];

},'radToDeg':function(_0xaf1031){
return _0xaf1031*this['RAD_TO_DEG'];

},'angleBetween':function(_0x2760c3,_0x2d8203,_0x56c507,_0x31d072){
return Math['atan2'](_0x31d072-_0x2d8203,_0x56c507-_0x2760c3);

},'angleBetweenPoints':function(_0xdcc3bf,_0x1299f1){
return this['angleBetween'](_0xdcc3bf['x'],_0xdcc3bf['y'],_0x1299f1['x'],_0x1299f1['y']);

},'distance':function(_0x384d43,_0x47008b,_0xfd8a86,_0x1e1f0a){
_0x384d43-=_0xfd8a86;
_0x47008b-=_0x1e1f0a;
return Math['sqrt'](_0x384d43*_0x384d43+_0x47008b*_0x47008b);

},'rectContains':function(_0x1daeee,_0x23f17a,_0x3b6169){
return 0x0>=_0x1daeee['width']||0x0>=_0x1daeee['height']?!0x1:_0x23f17a>=_0x1daeee['x']&&_0x23f17a<_0x1daeee['right']&&_0x3b6169>=_0x1daeee['y']&&_0x3b6169<_0x1daeee['bottom'];

},'rectIntersects':function(_0x2e6b18,_0x43a0b1){
return 0x0>=_0x2e6b18['width']||0x0>=_0x2e6b18['height']||0x0>=_0x43a0b1['width']||0x0>=_0x43a0b1['height']?!0x1:!(_0x2e6b18['right']<_0x43a0b1['x']||_0x2e6b18['bottom']<_0x43a0b1['y']||_0x2e6b18['x']>_0x43a0b1['right']||_0x2e6b18['y']>_0x43a0b1['bottom']);

},'rectVolume':function(_0x5d8920){
return _0x5d8920['width']*_0x5d8920['height'];

},'rectContainsRect':function(_0x569585,_0x201deb){
var _0x1a3ded=this['rectVolume'](_0x569585),_0x3785e3=this['rectVolume'](_0x201deb);
return _0x1a3ded>_0x3785e3?!0x1:_0x569585['x']>=_0x201deb['x']&&_0x569585['y']>=_0x201deb['y']&&_0x569585['right']<_0x201deb['right']&&_0x569585['bottom']<_0x201deb['bottom'];

},'polygonContains':function(_0xb3682,_0x107ce2,_0x3bd36f){
for(var _0x429230=!0x1,_0x43678a=-0x1,_0x1c6615=_0xb3682['points']['length']-0x1;
++_0x43678a<_0xb3682['points']['length'];
_0x1c6615=_0x43678a){
var _0x1e23ed=_0xb3682['points'][_0x43678a]['x'],_0x4d4e82=_0xb3682['points'][_0x43678a]['y'],_0x39e189=_0xb3682['points'][_0x1c6615]['x'],_0x1c6615=_0xb3682['points'][_0x1c6615]['y'];
if((_0x4d4e82<=_0x3bd36f&&_0x3bd36f<_0x1c6615||_0x1c6615<=_0x3bd36f&&_0x3bd36f<_0x4d4e82)&&_0x107ce2<(_0x39e189-_0x1e23ed)*(_0x3bd36f-_0x4d4e82)/(_0x1c6615-_0x4d4e82)+_0x1e23ed)_0x429230=!_0x429230;

}return _0x429230;

},'circleContains':function(_0x24773d,_0x58d28d,_0x206cf8){
return 0x0<_0x24773d['radius']&&_0x58d28d>=_0x24773d['left']&&_0x58d28d<=_0x24773d['right']&&_0x206cf8>=_0x24773d['top']&&_0x206cf8<=_0x24773d['bottom']?(_0x24773d['x']-_0x58d28d)*(_0x24773d['x']-_0x58d28d)+(_0x24773d['y']-_0x206cf8)*(_0x24773d['y']-_0x206cf8)<=_0x24773d['radius']*_0x24773d['radius']:!0x1;

},'catmullRom':function(_0x3a7dcb,_0x104ffe,_0x1456de,_0x22da37,_0x4b01c3){
_0x3a7dcb=0.5*(_0x1456de-_0x3a7dcb);
_0x22da37=0.5*(_0x22da37-_0x104ffe);
var _0x2c606a=_0x4b01c3*_0x4b01c3;
return(0x2*_0x104ffe-0x2*_0x1456de+_0x3a7dcb+_0x22da37)*_0x4b01c3*_0x2c606a+(-0x3*_0x104ffe+0x3*_0x1456de-0x2*_0x3a7dcb-_0x22da37)*_0x2c606a+_0x3a7dcb*_0x4b01c3+_0x104ffe;

},'catmullRomInterpolation':function(_0x49b22c,_0x22e5f1){
var _0x2d5904=_0x49b22c['length']-0x1,_0x492d21=_0x2d5904*_0x22e5f1,_0x172bed=Math['floor'](_0x492d21);
return _0x49b22c[0x0]===_0x49b22c[_0x2d5904]?(0x0>_0x22e5f1&&(_0x172bed=Math['floor'](_0x492d21=_0x2d5904*(0x1+_0x22e5f1))),this['catmullRom'](_0x49b22c[(_0x172bed-0x1+_0x2d5904)%_0x2d5904],_0x49b22c[_0x172bed],_0x49b22c[(_0x172bed+0x1)%_0x2d5904],_0x49b22c[(_0x172bed+0x2)%_0x2d5904],_0x492d21-_0x172bed)):0x0>_0x22e5f1?_0x49b22c[0x0]-(this['catmullRom'](_0x49b22c[0x0],_0x49b22c[0x0],_0x49b22c[0x1],_0x49b22c[0x1],-_0x492d21)-_0x49b22c[0x0]):0x1<_0x22e5f1?_0x49b22c[_0x2d5904]-(this['catmullRom'](_0x49b22c[_0x2d5904],_0x49b22c[_0x2d5904],_0x49b22c[_0x2d5904-0x1],_0x49b22c[_0x2d5904-0x1],_0x492d21-_0x2d5904)-_0x49b22c[_0x2d5904]):this['catmullRom'](_0x49b22c[_0x172bed?_0x172bed-0x1:0x0],_0x49b22c[_0x172bed],_0x49b22c[_0x2d5904<_0x172bed+0x1?_0x2d5904:_0x172bed+0x1],_0x49b22c[_0x2d5904<_0x172bed+0x2?_0x2d5904:_0x172bed+0x2],_0x492d21-_0x172bed);

},'factorial':function(_0x46f084){
if(0x0===_0x46f084)return 0x1;
for(var _0x3f3e92=_0x46f084;
--_0x46f084;
)_0x3f3e92*=_0x46f084;
return _0x3f3e92;

},'bernstein':function(_0x453f28,_0x484536){
return this['factorial'](_0x453f28)/this['factorial'](_0x484536)/this['factorial'](_0x453f28-_0x484536);

},'bezierInterpolation':function(_0x407074,_0x355ce7){
for(var _0x44ed65=0x0,_0x5b7842=_0x407074['length']-0x1,_0x286a85=0x0;
_0x286a85<=_0x5b7842;
_0x286a85++)_0x44ed65+=Math['pow'](0x1-_0x355ce7,_0x5b7842-_0x286a85)*Math['pow'](_0x355ce7,_0x286a85)*_0x407074[_0x286a85]*this['bernstein'](_0x5b7842,_0x286a85);
return _0x44ed65;

},'linear':function(_0x11f4ab,_0x363f2c,_0x5d10c2){
return(_0x363f2c-_0x11f4ab)*_0x5d10c2+_0x11f4ab;

},'linearInterpolation':function(_0x3ff28f,_0x32cbf8){
var _0x5f41db=_0x3ff28f['length']-0x1,_0x17b90a=_0x5f41db*_0x32cbf8,_0x7efb16=Math['floor'](_0x17b90a);
return 0x0>_0x32cbf8?this['linear'](_0x3ff28f[0x0],_0x3ff28f[0x1],_0x17b90a):0x1<_0x32cbf8?this['linear'](_0x3ff28f[_0x5f41db],_0x3ff28f[_0x5f41db-0x1],_0x5f41db-_0x17b90a):this['linear'](_0x3ff28f[_0x7efb16],_0x3ff28f[_0x7efb16+0x1>_0x5f41db?_0x5f41db:_0x7efb16+0x1],_0x17b90a-_0x7efb16);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-debug')['defines'](function(){
ig['CustomDebug']=ig['Class']['extend']({
'init':function(){

},'rect':function(_0x4db69c,_0x1e214a,_0x11638b,_0x28adde){
var _0x5368ae=ig['system']['context'];
_0x5368ae['save']();
_0x5368ae['globalAlpha']=_0x11638b;
_0x28adde&&(_0x5368ae['strokeStyle']=_0x28adde['fill'],_0x5368ae['lineWidth']=_0x28adde['lineWidth'],_0x5368ae['strokeRect'](_0x4db69c['x'],_0x4db69c['y'],_0x4db69c['width'],_0x4db69c['height']));
_0x5368ae['fillStyle']=_0x1e214a;
_0x5368ae['fillRect'](_0x4db69c['x'],_0x4db69c['y'],_0x4db69c['width'],_0x4db69c['height']);
_0x5368ae['restore']();

},'circle':function(_0x55309f,_0x38cc91,_0x20fca9,_0x1e01ec){
var _0x1a3ee3=ig['system']['context'];
_0x1a3ee3['save']();
_0x1a3ee3['globalAlpha']=_0x20fca9;
_0x1a3ee3['beginPath']();
_0x1a3ee3['arc'](_0x55309f['x'],_0x55309f['y'],_0x55309f['radius'],0x0,0x2*Math['PI'],!0x1);
_0x1e01ec&&(ctx['strokeStyle']=_0x1e01ec['fill'],ctx['lineWidth']=_0x1e01ec['lineWidth'],ctx['stroke']());
_0x1a3ee3['fillStyle']=_0x38cc91;
_0x1a3ee3['fill']();
_0x1a3ee3['restore']();

},'polygon':function(_0x45f31e,_0x254178,_0x279fdc,_0x3e54aa){
if(_0x45f31e['points']&&0x0!=_0x45f31e['points']['length']){
var _0x59d06d=ig['system']['context'];
_0x59d06d['save']();
_0x59d06d['globalAlpha']=_0x279fdc;
_0x59d06d['beginPath']();
_0x279fdc=_0x45f31e['points'][0x0];
_0x59d06d['moveTo'](_0x279fdc['x'],_0x279fdc['y']);
_0x45f31e=_0x45f31e['points'];
for(var _0x180c58=0x1;
_0x180c58<_0x45f31e['length'];
_0x180c58++)_0x279fdc=_0x45f31e[_0x180c58],_0x59d06d['lineTo'](_0x279fdc['x'],_0x279fdc['y']);
_0x59d06d['closePath']();
_0x3e54aa&&(_0x59d06d['strokeStyle']=_0x3e54aa['fill'],_0x59d06d['lineWidth']=_0x3e54aa['lineWidth'],_0x59d06d['stroke']());
_0x59d06d['fillStyle']=_0x254178;
_0x59d06d['fill']();
_0x59d06d['restore']();

}
},'satPolygon':function(_0x4be63e,_0x2d2c8f,_0x2caabe,_0x2a2def){
var _0x3ed073=ig['system']['context'];
_0x3ed073['save']();
_0x3ed073['globalAlpha']=_0x2caabe;
_0x3ed073['beginPath']();
_0x2caabe=_0x4be63e['pointList'][0x0];
_0x3ed073['moveTo'](_0x2caabe['x'],_0x2caabe['y']);
_0x4be63e=_0x4be63e['pointList'];
for(var _0x3b6311=0x1;
_0x3b6311<_0x4be63e['length'];
_0x3b6311++)_0x2caabe=_0x4be63e[_0x3b6311],_0x3ed073['lineTo'](_0x2caabe['x'],_0x2caabe['y']);
_0x3ed073['closePath']();
_0x2a2def&&(_0x3ed073['strokeStyle']=_0x2a2def['fill'],_0x3ed073['lineWidth']=_0x2a2def['lineWidth'],_0x3ed073['stroke']());
_0x3ed073['fillStyle']=_0x2d2c8f;
_0x3ed073['fill']();
_0x3ed073['restore']();

},'satCircle':function(_0x54c665,_0x266207,_0x3344ed,_0x13819d){
var _0x501dfe=ig['system']['context'];
_0x501dfe['save']();
_0x501dfe['globalAlpha']=_0x3344ed;
_0x501dfe['beginPath']();
_0x501dfe['arc'](_0x54c665['center']['x'],_0x54c665['center']['y'],_0x54c665['radius'],0x0,0x2*Math['PI'],!0x1);
_0x13819d&&(ctx['strokeStyle']=_0x13819d['fill'],ctx['lineWidth']=_0x13819d['lineWidth'],ctx['stroke']());
_0x501dfe['fillStyle']=_0x266207;
_0x501dfe['fill']();
_0x501dfe['restore']();

},'roundRect':function(_0xddccda,_0x36cc6e,_0x192d73,_0x27837b){
var _0x85b804=ig['system']['context'];
_0x85b804['save']();
_0x85b804['beginPath']();
_0x85b804['moveTo'](_0xddccda['x']+_0xddccda['radius'],_0xddccda['y']);
_0x85b804['lineTo'](_0xddccda['x']+_0xddccda['width']-_0xddccda['radius'],_0xddccda['y']);
_0x85b804['quadraticCurveTo'](_0xddccda['x']+_0xddccda['width'],_0xddccda['y'],_0xddccda['x']+_0xddccda['width'],_0xddccda['y']+_0xddccda['radius']);
_0x85b804['lineTo'](_0xddccda['x']+_0xddccda['width'],_0xddccda['y']+_0xddccda['height']-_0xddccda['radius']);
_0x85b804['quadraticCurveTo'](_0xddccda['x']+_0xddccda['width'],_0xddccda['y']+_0xddccda['height'],_0xddccda['x']+_0xddccda['width']-_0xddccda['radius'],_0xddccda['y']+_0xddccda['height']);
_0x85b804['lineTo'](_0xddccda['x']+_0xddccda['radius'],_0xddccda['y']+_0xddccda['height']);
_0x85b804['quadraticCurveTo'](_0xddccda['x'],_0xddccda['y']+_0xddccda['height'],_0xddccda['x'],_0xddccda['y']+_0xddccda['height']-_0xddccda['radius']);
_0x85b804['lineTo'](_0xddccda['x'],_0xddccda['y']+_0xddccda['radius']);
_0x85b804['quadraticCurveTo'](_0xddccda['x'],_0xddccda['y'],_0xddccda['x']+_0xddccda['radius'],_0xddccda['y']);
_0x85b804['closePath']();
_0x85b804['globalAlpha']=_0x192d73;
_0x27837b&&(_0x85b804['strokeStyle']=_0x27837b['fill'],_0x85b804['lineWidth']=_0x27837b['lineWidth'],_0x85b804['stroke']());
_0x85b804['fillStyle']=_0x36cc6e;
_0x85b804['fill']();
_0x85b804['restore']();

},'halfCircleRect':function(_0x2ba6df,_0x246e58,_0x8062da,_0x307ea9){
var _0x4c64fe=ig['system']['context'];
_0x4c64fe['save']();
_0x4c64fe['beginPath']();
var _0x3f01a9=_0x2ba6df['x']+_0x2ba6df['radius']+_0x2ba6df['tipRad'],_0x338843=_0x2ba6df['width']-0x2*_0x2ba6df['radius']-0x2*_0x2ba6df['tipRad'];
_0x4c64fe['moveTo'](_0x3f01a9,_0x2ba6df['y']);
_0x4c64fe['lineTo'](_0x3f01a9+_0x338843,_0x2ba6df['y']);
var _0x28903c=_0x2ba6df['x']+_0x2ba6df['width'],_0x240fc3=_0x2ba6df['y']+_0x2ba6df['height']/0x2,_0x21cc9f=_0x3f01a9+_0x338843+_0x2ba6df['tipRad'],_0x2e1397=_0x2ba6df['y'],_0xd45c0c=ig['game']['math']['angleBetween'](_0x21cc9f,_0x2e1397,_0x28903c,_0x240fc3),_0x57a9bb=_0x21cc9f+Math['cos'](_0xd45c0c)*_0x2ba6df['tipRad'],_0xd45c0c=_0x2e1397+Math['sin'](_0xd45c0c)*_0x2ba6df['tipRad'];
_0x4c64fe['quadraticCurveTo'](_0x21cc9f,_0x2e1397,_0x57a9bb,_0xd45c0c);
_0x2e1397=_0x2ba6df['y']+_0x2ba6df['height'];
_0xd45c0c=ig['game']['math']['angleBetween'](_0x21cc9f,_0x2e1397,_0x28903c,_0x240fc3);
_0x57a9bb=_0x21cc9f+Math['cos'](_0xd45c0c)*_0x2ba6df['tipRad'];
_0xd45c0c=_0x2e1397+Math['sin'](_0xd45c0c)*_0x2ba6df['tipRad'];
_0x4c64fe['quadraticCurveTo'](_0x28903c,_0x240fc3,_0x57a9bb,_0xd45c0c);
_0x4c64fe['quadraticCurveTo'](_0x21cc9f,_0x2e1397,_0x3f01a9+_0x338843,_0x2ba6df['y']+_0x2ba6df['height']);
_0x28903c=_0x2ba6df['y']+_0x2ba6df['height'];
_0x4c64fe['lineTo'](_0x3f01a9,_0x28903c);
_0x338843=_0x3f01a9-_0x2ba6df['tipRad'];
_0x2e1397=ig['game']['math']['angleBetween'](_0x338843,_0x28903c,_0x2ba6df['x'],_0x240fc3);
_0x21cc9f=_0x338843+Math['cos'](_0x2e1397)*_0x2ba6df['tipRad'];
_0x2e1397=_0x28903c+Math['sin'](_0x2e1397)*_0x2ba6df['tipRad'];
_0x4c64fe['quadraticCurveTo'](_0x338843,_0x28903c,_0x21cc9f,_0x2e1397);
_0x28903c=_0x2ba6df['y'];
_0x2e1397=ig['game']['math']['angleBetween'](_0x338843,_0x28903c,_0x2ba6df['x'],_0x240fc3);
_0x21cc9f=_0x338843+Math['cos'](_0x2e1397)*_0x2ba6df['tipRad'];
_0x2e1397=_0x28903c+Math['sin'](_0x2e1397)*_0x2ba6df['tipRad'];
_0x4c64fe['quadraticCurveTo'](_0x2ba6df['x'],_0x240fc3,_0x21cc9f,_0x2e1397);
_0x4c64fe['quadraticCurveTo'](_0x338843,_0x28903c,_0x3f01a9,_0x2ba6df['y']);
_0x4c64fe['globalAlpha']=_0x8062da;
_0x307ea9&&(_0x4c64fe['strokeStyle']=_0x307ea9['fill'],_0x4c64fe['lineWidth']=_0x307ea9['lineWidth'],_0x4c64fe['stroke']());
_0x4c64fe['fillStyle']=_0x246e58;
_0x4c64fe['fill']();
_0x4c64fe['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-signal')['defines'](function(){
ig['AddSignal']=ig['Class']['extend']({
'init':function(_0x42e623){
this['events']=[];
this['bindObject']=_0x42e623;

},'add':function(_0x538a0e,_0x443b5e){
if('function'!==typeof _0x538a0e)throw'Argument\x20not\x20a\x20function';
this['events']['push'](_0x538a0e['bind'](_0x443b5e));

},'dispatch':function(){
for(var _0x9312d=0x0;
_0x9312d<this['events']['length'];
_0x9312d++)(0x0,this['events'][_0x9312d])(this['bindObject']);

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

},'setTime':function(_0x301fb5){
this['_desiredFps']=_0x301fb5;
this['physicsElapsed']=0x1/_0x301fb5;
this['physicsElapsedMS']=0x3e8*this['physicsElapsed'];

},'update':function(){
var _0xe2707e=0x1/ ig['system']['tick'];
_0xe2707e!=this['_desiredFps']&&this['setTime'](_0xe2707e);

}
});
ig['TimeEvent']=ig['Class']['extend']({
'events':[],'add':function(_0x480793,_0x49d9ee,_0x22fc58,_0x27c5cb){
_0x480793={
'curTime':0x0,'duration':_0x480793,'callFunction':_0x49d9ee,'bindObject':null,'isLooping':_0x27c5cb?_0x27c5cb:!0x1,'timer':new ig['Timer'](),'loopCount':0x0,'isPaused':!0x1
};
_0x480793['callFunction']=new ig['AddSignal'](_0x480793);
_0x480793['callFunction']['add'](_0x49d9ee,_0x22fc58);
_0x480793['bindObject']=_0x22fc58;
this['events']['push'](_0x480793);
return _0x480793;

},'pauseAll':function(){
for(var _0x332cbe=0x0;
_0x332cbe<this['events']['length'];
_0x332cbe++)this['events'][_0x332cbe]['isPaused']=!0x0;

},'resumeAll':function(){
for(var _0x1b7737=0x0;
_0x1b7737<this['events']['length'];
_0x1b7737++){
var _0x51475a=this['events'][_0x1b7737];
_0x51475a['timer']=new ig['Timer']();
_0x51475a['isPaused']=!0x1;

}
},'pause':function(_0x4fc410){
_0x4fc410['isPaused']=!0x0;

},'resume':function(_0x5a5e65){
_0x5a5e65['timer']=new ig['Timer']();
_0x5a5e65['isPaused']=!0x1;

},'remove':function(_0x55554b){
_0x55554b=this['events']['indexOf'](_0x55554b);
0x0>_0x55554b||this['events']['splice'](_0x55554b,0x1);

},'removeAll':function(){
this['events']=[];

},'updateEvent':function(_0x4dd921){
!_0x4dd921['isPaused']&&_0x4dd921['curTime']<_0x4dd921['duration']&&(_0x4dd921['curTime']+=0.001*ig['game']['customTime']['physicsElapsedMS'],_0x4dd921['curTime']>=_0x4dd921['duration']&&(_0x4dd921['callFunction']['dispatch'](),_0x4dd921['isLooping']?(_0x4dd921['curTime']=0x0,_0x4dd921['loopCount']++):this['remove'](_0x4dd921)));

},'update':function(){
for(var _0x3cc606=0x0;
_0x3cc606<this['events']['length'];
_0x3cc606++)this['updateEvent'](this['events'][_0x3cc606]);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.geometry')['defines'](function(){
ig['Geometry']=ig['Class']['extend']({
'rectangle':function(_0x5e33ee,_0x2d0293,_0x5a4255,_0x6adc5d){
var _0x52d97d={
'x':0x0,'y':0x0,'width':0x0,'height':0x0,'right':0x0,'bottom':0x0,'halfWidth':0x0,'halfHeight':0x0
};
_0x52d97d['x']=_0x5e33ee;
_0x52d97d['y']=_0x2d0293;
_0x52d97d['width']=_0x5a4255;
_0x52d97d['height']=_0x6adc5d;
_0x52d97d['right']=_0x5e33ee+_0x5a4255;
_0x52d97d['bottom']=_0x2d0293+_0x6adc5d;
_0x52d97d['halfWidth']=0.5*_0x5a4255;
_0x52d97d['halfHeight']=0.5*_0x6adc5d;
_0x52d97d['centerX']=_0x52d97d['x']+_0x52d97d['halfWidth'];
_0x52d97d['centerY']=_0x52d97d['y']+_0x52d97d['halfHeight'];
return _0x52d97d;

},'roundRect':function(_0x189b85,_0x1a892c,_0x9e47c8,_0x5d8fa5,_0x1820dd){
_0x189b85=this['rectangle'](_0x189b85,_0x1a892c,_0x9e47c8,_0x5d8fa5);
_0x189b85['radius']=_0x1820dd;
return _0x189b85;

},'halfCircleRect':function(_0x1873e2,_0x4b9498,_0x1f4574,_0x11ca78,_0x1b1444,_0x3f6167){
_0x1873e2=this['rectangle'](_0x1873e2,_0x4b9498,_0x1f4574,_0x11ca78);
_0x1873e2['radius']=_0x1b1444;
_0x1873e2['tipRad']=_0x3f6167;
return _0x1873e2;

},'circle':function(_0x4a1ffc,_0xcb2158,_0x2ebf2f){
var _0x36021b={
'x':0x0,'y':0x0,'diameter':0x0,'radius':0x0,'right':0x0,'left':0x0,'top':0x0,'bottom':0x0
};
_0x36021b['x']=_0x4a1ffc;
_0x36021b['y']=_0xcb2158;
_0x36021b['diameter']=_0x2ebf2f;
_0x36021b['radius']=0.5*_0x2ebf2f;
_0x36021b['left']=_0x4a1ffc-_0x36021b['radius'];
_0x36021b['right']=_0x4a1ffc+_0x36021b['radius'];
_0x36021b['top']=_0xcb2158-_0x36021b['radius'];
_0x36021b['bottom']=_0xcb2158+_0x36021b['radius'];
return _0x36021b;

},'polygon':function(_0x5e6944){
var _0x5ef500={
'points':[],'closed':!0x0
};
_0x5ef500['points']=_0x5e6944;
return _0x5ef500;

}
});
ig['Polygon']=ig['Class']['extend']({
'points':[],'closed':!0x0,'init':function(_0x1ed150){
this['points']=_0x1ed150;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.world')['defines'](function(){
ig['World']={

};
ig['World']['globalPos']=function(_0x54c7ef){
var _0x5558f2=_0x54c7ef['x'],_0x582a82=_0x54c7ef['y'];
return _0x54c7ef['groupParent']?ig['World']['parentPos'](_0x54c7ef['groupParent'],_0x5558f2,_0x582a82):{
'x':_0x5558f2,'y':_0x582a82
};

};
ig['World']['parentPos']=function(_0x310541,_0x2c8561,_0x2b4e5c){
_0x2c8561={
'x':_0x2c8561?_0x2c8561:0x0,'y':_0x2b4e5c?_0x2b4e5c:0x0
};
for(_0x2b4e5c=!0x1;
!_0x2b4e5c;
)_0x2c8561=ig['World']['countPos'](_0x310541,_0x2c8561),_0x310541['groupParent']?_0x310541=_0x310541['groupParent']:_0x2b4e5c=!0x0;
return _0x2c8561;

};
ig['World']['countPos']=function(_0x154a78,_0xeac528){
_0xeac528['x']=_0xeac528['x']*_0x154a78['scale']['x']+_0x154a78['x'];
_0xeac528['y']=_0xeac528['y']*_0x154a78['scale']['y']+_0x154a78['y'];
return ig['World']['checkPointRotate'](_0x154a78,_0x154a78['_rotation'],_0xeac528);

};
ig['World']['checkPointRotate']=function(_0x14277f,_0x518609,_0x9805fb){
var _0x16ae98=_0x14277f['x'];
_0x14277f=_0x14277f['y'];
var _0x28cacd=_0x9805fb['x'],_0x13f32c=_0x9805fb['y'];
_0x9805fb=ig['game']['math']['distance'](_0x16ae98,_0x14277f,_0x28cacd,_0x13f32c);
_0x28cacd=ig['game']['math']['angleBetween'](_0x16ae98,_0x14277f,_0x28cacd,_0x13f32c);
_0x13f32c={
'x':0x0,'y':0x0
};
_0x13f32c['x']=_0x16ae98+_0x9805fb*Math['cos'](_0x518609+_0x28cacd);
_0x13f32c['y']=_0x14277f+_0x9805fb*Math['sin'](_0x518609+_0x28cacd);
return _0x13f32c;

};
ig['World']['getBounds']=function(_0x36d930){
for(var _0x557052=_0x36d930[0x0],_0x36de0e=_0x557052['x'],_0x50706c=_0x557052['x'],_0x3cd70d=_0x557052['y'],_0x557052=_0x557052['y'],_0x39d4a5=0x0;
_0x39d4a5<_0x36d930['length'];
_0x39d4a5++){
var _0x1459de=_0x36d930[_0x39d4a5];
_0x1459de['x']<_0x36de0e&&(_0x36de0e=_0x1459de['x']);
_0x1459de['x']>_0x50706c&&(_0x50706c=_0x1459de['x']);
_0x1459de['y']<_0x3cd70d&&(_0x3cd70d=_0x1459de['y']);
_0x1459de['y']>_0x557052&&(_0x557052=_0x1459de['y']);

}return ig['game']['geom']['rectangle'](_0x36de0e,_0x3cd70d,_0x50706c-_0x36de0e,_0x557052-_0x3cd70d);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.asset-reader')['requires']('impact.image')['defines'](function(){
ig['Asset']={

};
ig['Asset']['image']=function(_0x298059,_0x233980,_0x1ec2b7){
imgCache[_0x298059]?imgCache[_0x298059]['path']['img']=_0x233980:imgCache[_0x298059]={
'path':{
'img':_0x233980,'json':''
}
};
new ig['Image'](_0x233980)['load'](_0x1ec2b7);

};
ig['Asset']['json']=function(_0x429f1b,_0x3993fe,_0x331e21){
_0x3993fe=_SPRITESHEET[_0x429f1b];
imgCache[_0x429f1b]||(imgCache[_0x429f1b]={
'path':{
'img':'','json':''
}
});
ig['Asset']['getJsonDataByKey'](_0x429f1b)?console['log']('json\x20data\x20exists'):jsonCache[_0x429f1b]=_0x3993fe;
_0x331e21&&_0x331e21(_0x3993fe,_0x429f1b);

};
ig['Asset']['getJsonDataByKey']=function(_0x291cba){
var _0x244391=null;
(_0x291cba=jsonCache[_0x291cba])&&(_0x244391=_0x291cba);
return _0x244391;

};
ig['Asset']['getJsonDataByImageName']=function(_0x3a475a){
var _0x12930c=null,_0x1a1364;
for(_0x1a1364 in jsonCache){
var _0x11e504=jsonCache[_0x1a1364];
_0x11e504['meta']['image']==_0x3a475a&&(_0x12930c=_0x11e504);

}return _0x12930c;

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.call-asset')['defines'](function(){
ig['CallAsset']={

};
ig['CallAsset']['checkJson']=function(_0x51805a){
var _0x22712d=[],_0x469e15;
for(_0x469e15 in jsonCache)for(var _0x323029=jsonCache[_0x469e15],_0xfe77b4=0x0;
_0xfe77b4<_0x323029['frames']['length'];
_0xfe77b4++)if(_0x323029['frames'][_0xfe77b4]['filename']==_0x51805a){
_0x22712d['push'](_0x469e15);
_0x22712d['push'](_0x51805a);
break;

}return _0x22712d;

};
ig['CallAsset']['addImage']=function(_0x1a92e1,_0x217e43,_0x567ab3,_0x554273,_0x4c8931){
var _0x3d33a2='';
if(0x1<_0x567ab3['split']('.')['length'])_0x3d33a2=_0x567ab3;
else if(_0x3d33a2=imgCache[_0x567ab3])_0x3d33a2=_0x3d33a2['path']['img'];
else throw'Image\x20is\x20not\x20found\x20'+_0x567ab3;
_0x554273=_0x554273?_0x554273:{

};
_0x4c8931=_0x4c8931?_0x4c8931:'ig.AddImage';
'string'==typeof _0x4c8931&&(_0x4c8931=stringToFunction(_0x4c8931));
return new _0x4c8931(_0x1a92e1,_0x217e43,_0x3d33a2,_0x554273);

};
ig['CallAsset']['addFrameImage']=function(_0x427ebc,_0x45c9b9,_0x12920f,_0x39e3fe,_0x3f8baa){
var _0x81874=ig['CallAsset']['checkJson'](_0x12920f);
if(0x2>_0x81874['length'])throw'not\x20a\x20frame\x20in\x20image',_0x12920f;
if(_0x427ebc=ig['CallAsset']['addImage'](_0x427ebc,_0x45c9b9,_0x81874[0x0],_0x39e3fe,_0x3f8baa))_0x427ebc['frameName']=_0x12920f,_0x427ebc['setFrame'](),_0x427ebc['setProperty']();
return _0x427ebc;

};
ig['CallAsset']['addSprite']=function(_0x457f31,_0x38e3ff,_0x43b8f3,_0x4ebad0,_0x1f4121){
var _0x51732c='';
if(0x1<_0x43b8f3['split']('.')['length'])_0x51732c=_0x43b8f3;
else if(_0x51732c=imgCache[_0x43b8f3])_0x51732c=_0x51732c['path']['img'];
else throw'Image\x20is\x20not\x20found',_0x43b8f3;
_0x4ebad0=_0x4ebad0?_0x4ebad0:{

};
_0x1f4121=_0x1f4121?_0x1f4121:EntitySprite;
_0x457f31=ig['game']['spawnEntity'](_0x1f4121,_0x457f31,_0x38e3ff,_0x4ebad0);
_0x457f31['setProperties'](_0x51732c);
return _0x457f31;

};
ig['CallAsset']['addFrame']=function(_0x5a0c96,_0x175164,_0x2aea92,_0x11f530,_0x53feed){
var _0x41666f=ig['CallAsset']['checkJson'](_0x2aea92);
if(0x2>_0x41666f['length'])throw'not\x20a\x20frame\x20in\x20image';
if(_0x5a0c96=ig['CallAsset']['addSprite'](_0x5a0c96,_0x175164,_0x41666f[0x0],_0x11f530,_0x53feed))_0x5a0c96['frameName']=_0x2aea92,_0x5a0c96['setFrame'](),_0x5a0c96['setProperty']();
return _0x5a0c96;

};
ig['CallAsset']['addSpriter']=function(_0x58396a,_0x3ce6e7,_0x995530,_0x1fe4d7,_0x55893d){
if(_0x995530=SpriterScml['cache'][imgCache[_0x995530]['path']['scml']])return _0x1fe4d7=_0x1fe4d7?_0x1fe4d7:{

},_0x55893d=_0x55893d?_0x55893d:EntitySpriterGroup,_0x1fe4d7['scml']=_0x995530,ig['game']['addGroup'](_0x58396a,_0x3ce6e7,_0x1fe4d7,_0x55893d);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-image')['defines'](function(){
ig['CustomImage']=ig['Class']['extend']({
'x':0x0,'y':0x0,'children':[],'groupParent':null,'visible':!0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x224214,_0xb9656c){
this['x']=_0x224214;
this['y']=_0xb9656c;

},'pos':{
'x':0x0,'y':0x0,'setTo':function(_0x4381a2,_0x3452d1){
this['x']=_0x4381a2;
this['y']=_0x3452d1;

}
},'size':{
'x':0x0,'y':0x0
},'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x304d75,_0x985b03){
this['x']=_0x304d75;
this['y']=0x0==_0x985b03?_0x985b03:_0x985b03?_0x985b03:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x20dd82,_0x6b0aee){
this['x']=_0x20dd82;
this['y']=0x0==_0x6b0aee?_0x6b0aee:_0x6b0aee?_0x6b0aee:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x1a3830,_0x4f0c9b){
this['x']=_0x1a3830*ig['system']['scale'];
this['y']=0x0==_0x4f0c9b?_0x4f0c9b:_0x4f0c9b?_0x4f0c9b*ig['system']['scale']:this['x'];

}
},'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x408e6e,_0x10b0f8){
this['x']=_0x408e6e;
this['y']=0x0==_0x10b0f8?0x0:_0x10b0f8?_0x10b0f8:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'exists':!0x0,'alive':!0x0,'_alive':!0x0,'data':null,'image':null,'loaded':!0x1,'width':0x0,'height':0x0,'init':function(_0x3fd540){
this['path']=_0x3fd540;
if(_0x3fd540=ig['Image']['cache'][_0x3fd540])this['image']=_0x3fd540,this['data']=this['image']['data'],this['loaded']=!0x0;

},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x58cad1=0x0;
_0x58cad1<this['children']['length'];
_0x58cad1++)this['children'][_0x58cad1]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x558136=0x0;
_0x558136<this['children']['length'];
_0x558136++){
var _0x4de08e=this['children'][_0x558136];
_0x4de08e['_alive']&&_0x4de08e['revive']();

}
},'sorting':function(){
for(var _0x3c2527=[],_0x110a0b=0x0;
_0x110a0b<this['children']['length'];
_0x110a0b++){
var _0x38d6c0=this['children'][_0x110a0b];
_0x38d6c0&&_0x38d6c0['exists']&&_0x3c2527['push'](_0x38d6c0);

}this['children']=[];
for(_0x110a0b=0x0;
_0x110a0b<_0x3c2527['length'];
_0x110a0b++)this['children']['push'](_0x3c2527[_0x110a0b]);

},'update':function(){
this['sorting']();

},'draw':function(_0x4ae46f,_0xac363c,_0x5260b6,_0x406956,_0x165e34,_0xcb0b9a){
if(this['loaded']&&this['visible']){
_0x5260b6=_0x5260b6?_0x5260b6:0x0;
_0x406956=_0x406956?_0x406956:0x0;
_0x165e34=_0x165e34?_0x165e34:this['width'];
_0xcb0b9a=_0xcb0b9a?_0xcb0b9a:this['height'];
var _0x19b66f=0x0,_0x5bb118=0x0,_0x3c29a4=_0x165e34,_0x3ae230=_0xcb0b9a,_0x1ee1bb=_0x165e34,_0x779806=_0xcb0b9a;
if(this['curFrameData']){
this['curFrameData']['trimmed']&&(_0x19b66f=this['curFrameData']['spriteSourceSize']['x'],_0x5bb118=this['curFrameData']['spriteSourceSize']['y']);
var _0x1ee1bb=this['curFrameData']['frame']['w'],_0x779806=this['curFrameData']['frame']['h'],_0x3c29a4=_0x19b66f+_0x1ee1bb,_0x361f70=_0x5bb118+_0x779806,_0x4fa39b=0x0,_0x3ae230=0x0;
_0x165e34<_0x3c29a4&&(_0x4fa39b=_0x3c29a4-_0x165e34);
_0xcb0b9a<_0x361f70&&(_0x3ae230=_0x361f70-_0xcb0b9a);
_0x3c29a4=_0x1ee1bb-_0x4fa39b;
_0x3ae230=_0x779806-_0x3ae230;
if(0x0>=_0x3c29a4||0x0>=_0x3ae230)return;

}_0x4ae46f+=_0x19b66f;
_0xac363c+=_0x5bb118;
ig['system']['context']['save']();
ig['system']['context']['drawImage'](this['data'],_0x5260b6,_0x406956,_0x3c29a4,_0x3ae230,ig['system']['getDrawPos'](_0x4ae46f),ig['system']['getDrawPos'](_0xac363c),_0x3c29a4,_0x3ae230);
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
},'init':function(_0x2bcbbb,_0x331299){
ig['merge'](this,_0x331299);
this['imgName']='';
for(var _0x2df350 in imgCache)imgCache[_0x2df350]['path']['img']==_0x2bcbbb&&(this['imgName']=_0x2df350);
this['parent'](_0x2bcbbb);
this['checkProperties']();

},'checkProperties':function(){
var _0x45f067=ig['Image']['cache'][this['path']],_0xaa99c3=this['imgName']['split']('.'),_0xaa99c3=jsonCache[_0xaa99c3[0x0]];
if(_0x45f067)this['width']=_0x45f067['width'],this['height']=_0x45f067['height'];
else throw'image\x20hasn\x27t\x20been\x20loaded',this['imgName'];
_0xaa99c3&&(this['spriteData']=_0xaa99c3);
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['fullSize']['x']=this['size']['x'];
this['fullSize']['y']=this['size']['y'];
this['drawSize']['x']=this['width'];
this['drawSize']['y']=this['height'];

},'setFrame':function(){
if(this['spriteData']){
if(0x0==this['frameName']['length'])this['curFrameData']=null,this['sourceY']=this['sourceX']=0x0,this['width']=this['data']['width'],this['height']=this['data']['height'],this['size']['x']=this['width'],this['size']['y']=this['height'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'];
else{
for(var _0xdaabc8=null,_0x57ec3d=0x0;
_0x57ec3d<this['spriteData']['frames']['length'];
_0x57ec3d++){
var _0x5a0a7a=this['spriteData']['frames'][_0x57ec3d];
if(_0x5a0a7a['filename']==this['frameName']){
_0xdaabc8=_0x5a0a7a;
break;

}
}if(_0xdaabc8)this['sourceX']=_0xdaabc8['frame']['x'],this['sourceY']=_0xdaabc8['frame']['y'],this['width']=_0xdaabc8['sourceSize']['w'],this['height']=_0xdaabc8['sourceSize']['h'],this['size']['x']=_0xdaabc8['sourceSize']['w'],this['size']['y']=_0xdaabc8['sourceSize']['h'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'],this['curFrameData']=_0xdaabc8;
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
'init':function(_0x1405a0,_0x3ae495,_0x1dec35,_0x578ac2){
this['parent'](_0x1dec35,_0x578ac2);
this['x']=_0x1405a0;
this['y']=_0x3ae495;

},'draw':function(){
0x1>this['size']['x']||0x1>this['size']['y']?(this['checkProperties'](),this['setFrame'](),this['spriteParent']['width']=this['width'],this['spriteParent']['height']=this['height'],this['spriteParent']['size']['x']=this['width'],this['spriteParent']['size']['y']=this['height']):0x1>this['drawSize']['x']||0x1>this['drawSize']['y']||this['parent'](this['x'],this['y'],this['sourceX'],this['sourceY'],this['drawSize']['x'],this['drawSize']['y']);

}
});
ig['SpriteAnimation']=ig['Class']['extend']({
'timer':null,'sequence':[],'frame':0x0,'tile':0x0,'loopCount':0x0,'isPlaying':!0x1,'init':function(_0x1e0a4f,_0x1943d1,_0x521fdb,_0x3d7a82,_0x30352){
this['spriteParent']=_0x30352;
this['sheet']=_0x1e0a4f;
this['pivot']={
'x':_0x1e0a4f['width']/0x2,'y':_0x1e0a4f['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x1943d1;
this['sequence']=_0x521fdb;
this['stop']=!!_0x3d7a82;
this['tile']=this['sequence'][0x0];
this['setFrame']();
this['onComplete']=new ig['AddSignal'](_0x30352);
this['onLoop']=new ig['AddSignal'](_0x30352);
this['onEnterFrame']=new ig['AddSignal'](_0x30352);
this['onStart']=new ig['AddSignal'](_0x30352);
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

},'gotoFrame':function(_0x475cbf){
this['timer']['set'](this['frameTime']*-_0x475cbf-0.0001);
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
var _0x357afc=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x357afc/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x357afc%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];
0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1;
0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1);
this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['setFrame'](),this['onEnterFrame']['dispatch']());
this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1;

}
}
});
ig['GenerateFrameNames']=function(_0x35d36e,_0x4b6016,_0x451b84,_0x1ff61a,_0x41c064){
void 0x0===_0x1ff61a&&(_0x1ff61a='');
var _0x26bcb2=[],_0x48b91e='';
if(_0x4b6016<_0x451b84)for(;
_0x4b6016<=_0x451b84;
_0x4b6016++){
_0x48b91e='';
if('number'===typeof _0x41c064){
var _0xc68dea=_0x4b6016['toString']();
if(_0xc68dea['length']<_0x41c064)for(var _0x255cc2=_0x41c064-_0xc68dea['length'],_0x277056=0x0;
_0x277056<_0x255cc2;
_0x277056++)_0x48b91e+='0';
_0x48b91e+=_0xc68dea;

}else _0x48b91e=_0x4b6016['toString']();
_0x48b91e=_0x35d36e+_0x48b91e+_0x1ff61a;
_0x26bcb2['push'](_0x48b91e);

}else for(;
_0x4b6016>=_0x451b84;
_0x4b6016--){
if('number'===typeof _0x41c064){
_0xc68dea=_0x4b6016['toString']();
if(_0xc68dea['length']<_0x41c064){
_0x255cc2=_0x41c064-_0xc68dea['length'];
for(_0x277056=0x0;
_0x277056<_0x255cc2;
_0x277056++)_0x48b91e+='0';

}_0x48b91e+=_0xc68dea;

}else _0x48b91e=_0x4b6016['toString']();
_0x48b91e=_0x35d36e+_0x48b91e+_0x1ff61a;
_0x26bcb2['push'](_0x48b91e);

}return _0x26bcb2;

};

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-entity')['requires']('impact.entity')['defines'](function(){
EntityPos=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x4d3c07){
this['parentObj']=_0x4d3c07;
this['x']=_0x4d3c07['x'];
this['y']=_0x4d3c07['y'];

},'setTo':function(_0x334d6c,_0x5e3183){
this['x']=_0x334d6c?_0x334d6c:this['x'];
this['y']=_0x5e3183?_0x5e3183:this['y'];
this['parentObj']['x']=this['x'];
this['parentObj']['y']=this['y'];

}
});
EntityCustomEntity=ig['Entity']['extend']({
'name':'Entity','exists':!0x0,'alive':!0x0,'_alive':!0x0,'visible':!0x0,'_visible':!0x0,'zIndex':-0x1,'isResponsive':!0x0,'x':0x0,'y':0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x28b9a0,_0x5ca946){
this['x']=_0x28b9a0?_0x28b9a0:this['x'];
this['y']=_0x5ca946?_0x5ca946:this['x'];

},'children':[],'groupParent':null,'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x4d9347,_0x20c895){
this['x']=_0x4d9347;
this['y']=0x0==_0x20c895?0x0:_0x20c895?_0x20c895:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x4154d0,_0x2be69a){
this['x']=_0x4154d0;
this['y']=0x0==_0x2be69a?0x0:_0x2be69a?_0x2be69a:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x1b198f,_0x2679a7){
this['x']=Math['abs'](_0x1b198f)*ig['system']['scale'];
this['y']=0x0==_0x2679a7?0x0:_0x2679a7?Math['abs'](_0x2679a7)*ig['system']['scale']:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','width':0x0,'height':0x0,'angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'isClicked':!0x1,'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x3b26e4,_0xdfd6e5){
this['x']=_0x3b26e4;
this['y']=0x0==_0xdfd6e5?0x0:_0xdfd6e5?_0xdfd6e5:this['x'];

}
},'gravityFactor':0x0,'forseenVisible':!0x1,'init':function(_0x40a8de,_0x2847f5,_0x5296e1){
this['parent'](_0x40a8de,_0x2847f5,_0x5296e1);
this['position']=new EntityPos(this);

},'setProperty':function(){

},'setRotation':function(_0x28bd8c){
this['_rotation']=_0x28bd8c;
this['angle']=this['rotation']['toDeg']();

},'setAngle':function(_0x51543a){
this['_angle']=_0x51543a;
this['rotation']=this['angle']['toRad']();

},'getBounds':function(_0x4b2958,_0x40079d,_0x1c44aa,_0x51aeb1){
for(var _0x276f74=0x0;
_0x276f74<this['children']['length'];
_0x276f74++){
var _0x58d254=this['children'][_0x276f74];
_0x58d254&&_0x58d254['exists']&&_0x58d254['getBounds']&&(_0x58d254=_0x58d254['getBounds'](),null==_0x4b2958?_0x4b2958=_0x58d254['x']:_0x58d254['x']<_0x4b2958&&(_0x4b2958=_0x58d254['x']),null==_0x40079d?_0x40079d=_0x58d254['right']:_0x58d254['right']>_0x40079d&&(_0x40079d=_0x58d254['right']),null==_0x1c44aa?_0x1c44aa=_0x58d254['y']:_0x58d254['y']<_0x1c44aa&&(_0x1c44aa=_0x58d254['y']),null==_0x51aeb1?_0x51aeb1=_0x58d254['bottom']:_0x58d254['bottom']>_0x51aeb1&&(_0x51aeb1=_0x58d254['bottom']));

}return ig['game']['geom']['rectangle'](_0x4b2958,_0x1c44aa,_0x40079d-_0x4b2958,_0x51aeb1-_0x1c44aa);

},'toLocal':function(_0x48ede6,_0x196e3d){
return new Vector2(_0x48ede6-this['pos']['x'],_0x196e3d-this['pos']['y']);

},'toGlobal':function(_0x56fabb,_0x1bbf29){
return ig['World']['parentPos'](this,_0x56fabb,_0x1bbf29);

},'updateChildren':function(){
for(var _0x45fbf0=0x0;
_0x45fbf0<this['children']['length'];
_0x45fbf0++){
var _0xc7c7f6=this['children'][_0x45fbf0];
_0xc7c7f6&&_0xc7c7f6['exists']&&_0xc7c7f6['alive']&&_0xc7c7f6['update']&&_0xc7c7f6['update']();

}this['visible']!=this['_visible']&&(this['_visible']=this['visible']);

},'drawChildren':function(){
for(var _0x2f8ff4=0x0;
_0x2f8ff4<this['children']['length'];
_0x2f8ff4++){
var _0xef3020=this['children'][_0x2f8ff4];
_0xef3020&&_0xef3020['exists']&&_0xef3020['alive']&&_0xef3020['draw']&&_0xef3020['draw']();

}
},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x1daacc=0x0;
_0x1daacc<this['children']['length'];
_0x1daacc++)this['children'][_0x1daacc]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x5a20cd=0x0;
_0x5a20cd<this['children']['length'];
_0x5a20cd++){
var _0xeb095c=this['children'][_0x5a20cd];
_0xeb095c['_alive']&&_0xeb095c['revive']();

}
},'sorting':function(){
for(var _0x5a38da=[],_0x552141=0x0;
_0x552141<this['children']['length'];
_0x552141++){
var _0x22bcea=this['children'][_0x552141];
_0x22bcea&&_0x22bcea['exists']&&_0x5a38da['push'](_0x22bcea);

}this['children']=[];
for(_0x552141=0x0;
_0x552141<_0x5a38da['length'];
_0x552141++)this['children']['push'](_0x5a38da[_0x552141]);

},'kill':function(){
this['exists']=!0x1;
for(var _0x3e1d70=0x0;
_0x3e1d70<this['children']['length'];
_0x3e1d70++)this['children'][_0x3e1d70]['kill']();
ig['game']['checkZIndexGroups']();
this['clearContext']();
this['parent']();

},'clearContext':function(){
var _0x46b11b=ig['system']['context'];
_0x46b11b['save']();
_0x46b11b['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x46b11b['restore']();

},'update':function(){
0x0>this['zIndex']||this['sorting']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-animation')['requires']('impact.animation','plugins.addon.raw-image','plugins.addon.add-signal')['defines'](function(){
ig['CustomAnimSheet']=ig['AnimationSheet']['extend']({
'init':function(_0xb33ed2,_0x31fd95,_0x499691){
this['image']=new ig['RawImage'](_0xb33ed2);
this['width']=_0x31fd95?_0x31fd95:this['image']['size']['x'];
this['height']=_0x499691?_0x499691:this['image']['size']['y'];

}
});
ig['CustomAnimation']=ig['Animation']['extend']({
'init':function(_0x285080,_0x301ad4,_0xd5eab1,_0x166151,_0x20a42d){
this['parent'](_0x285080,_0x301ad4,_0xd5eab1,_0x166151);
this['onComplete']=new ig['AddSignal'](_0x20a42d);
this['onLoop']=new ig['AddSignal'](_0x20a42d);
this['onEnterFrame']=new ig['AddSignal'](_0x20a42d);
this['onStart']=new ig['AddSignal'](_0x20a42d);
this['isStarting']=this['isLooping']=this['isComplete']=!0x1;
this['prevFrame']=this['frame'];
this['isPaused']=!0x1;

},'update':function(){
this['isPaused']||(this['parent'](),this['sheet']['image']['update'](),0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1,0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1),this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['onEnterFrame']['dispatch']()),this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1);

},'draw':function(_0x4f8850,_0x2084c3){
var _0x3ba954=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x4f8850>ig['system']['width']||_0x2084c3>ig['system']['height']||0x0>_0x4f8850+_0x3ba954||0x0>_0x2084c3+_0x3ba954||0x1>this['sheet']['width']||0x1>this['sheet']['height']||this['sheet']['image']['drawTile'](_0x4f8850,_0x2084c3,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.sprite')['requires']('game.entities.addon.custom-entity','plugins.addon.raw-image','plugins.addon.custom-animation','plugins.addon.sprite-animation','plugins.addon.add-signal')['defines'](function(){
EntitySprite=EntityCustomEntity['extend']({
'name':'Sprite','type':ig['Entity']['TYPE']['A'],'setAnimSheet':{

},'setAnims':{

},'typeSprite':0x0,'init':function(_0x1f2df2,_0x5b5533,_0x39f818){
this['x']=_0x1f2df2;
this['y']=_0x5b5533;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x1f2df2,_0x5b5533,_0x39f818);

},'setProperties':function(_0x30634b){
this['_frameName']=this['frameName']='';
this['anims']={

};
this['currentAnim']=null;
this['imgName']='';
for(var _0x5acd64 in imgCache)imgCache[_0x5acd64]['path']['img']==_0x30634b&&(this['imgName']=_0x5acd64);
this['path']=_0x30634b;
this['animSheet']=ig['CallAsset']['addImage'](0x0,0x0,this['imgName'],{
'spriteParent':this
},'ig.SpriteAnimationSheet');
this['width']=this['animSheet']['width'];
this['height']=this['animSheet']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'addAnim':function(_0x3ec55e,_0x4abc14,_0x2f7ffb,_0x881827){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x3ec55e+'\x20to.';
_0x4abc14=new ig['SpriteAnimation'](this['animSheet'],_0x4abc14,_0x2f7ffb,_0x881827,this);
return this['anims'][_0x3ec55e]=_0x4abc14;

},'playAnim':function(_0x52a4f5){
var _0x4da9e6=this['anims'][_0x52a4f5];
_0x4da9e6&&!_0x4da9e6['isPlaying']&&(this['currentPlay']=_0x52a4f5,this['currentAnim']=_0x4da9e6,this['currentAnim']['isPlaying']=!0x0,this['currentAnim']['rewind']());

},'stopAnim':function(_0x2c769c){
if((_0x2c769c=this['anims'][_0x2c769c])&&_0x2c769c['isPlaying'])this['currentAnim']['isPlaying']=!0x1,this['currentPlay']='',this['currentAnim']=null,_0x2c769c['rewind']();

},'addChild':function(_0x4e9b23){
_0x4e9b23['groupParent']=this;
this['children']['push'](_0x4e9b23);
ig['game']['checkZIndexGroups']();
_0x4e9b23['setProperty']&&_0x4e9b23['setProperty']();

},'removeChild':function(_0x1ccbaf){
var _0x4472ee=this['children']['indexOf'](_0x1ccbaf);
this['children']['splice'](_0x4472ee,0x1);
_0x1ccbaf['zIndex']=-0x1;
_0x1ccbaf['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x5831cf,_0x34c722){
this['scale']['setTo'](_0x5831cf,_0x34c722);
this['lastScale']['setTo'](_0x5831cf,_0x34c722);
this['_scale']['setTo'](Math['abs'](_0x5831cf),Math['abs'](_0x34c722));

},'getBounds':function(){
var _0x22e7dc=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x22e7dc['x'],_0x22e7dc['right'],_0x22e7dc['y'],_0x22e7dc['bottom']);

},'setProperty':function(){
var _0x55fee1=this['width'],_0x3fcf1e=this['height'],_0x3fcf1e=ig['game']['geom']['rectangle'](-(_0x55fee1*this['anchor']['x']),-(_0x3fcf1e*this['anchor']['y']),_0x55fee1,_0x3fcf1e),_0x55fee1=[];
_0x55fee1[0x0]={
'x':_0x3fcf1e['x'],'y':_0x3fcf1e['y']
};
_0x55fee1[0x1]={
'x':_0x3fcf1e['right'],'y':_0x3fcf1e['y']
};
_0x55fee1[0x2]={
'x':_0x3fcf1e['right'],'y':_0x3fcf1e['bottom']
};
_0x55fee1[0x3]={
'x':_0x3fcf1e['x'],'y':_0x3fcf1e['bottom']
};
for(_0x3fcf1e=0x0;
_0x3fcf1e<_0x55fee1['length'];
_0x3fcf1e++){
var _0x302d67=ig['World']['parentPos'](this,_0x55fee1[_0x3fcf1e]['x'],_0x55fee1[_0x3fcf1e]['y']);
_0x55fee1[_0x3fcf1e]={
'x':_0x302d67['x'],'y':_0x302d67['y']
};

}_0x55fee1=ig['World']['getBounds'](_0x55fee1);
this['pos']['x']=_0x55fee1['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x55fee1['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x3fcf1e=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x3fcf1e['x'],this['pos']['y']=_0x3fcf1e['y']);
this['size']['x']=_0x55fee1['width'];
this['size']['y']=_0x55fee1['height'];
_0x55fee1=this['lastScale']['y'];
_0x3fcf1e=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x3fcf1e!=_0x55fee1)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['_frameName']!=this['frameName']&&this['setFrame'](),this['updateVel'](),this['setProperty'](),this['parent'](),this['currentAnim']&&this['currentAnim']['update'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'updateVel':function(){
this['last']['x']=this['x'];
this['last']['y']=this['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x374d1c=ig['game']['collisionMap']['trace'](this['x'],this['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x374d1c);

},'handleMovementTrace':function(_0x175dc3){
this['standing']=!0x1;
_0x175dc3['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x175dc3['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x175dc3['collision']['slope']){
var _0xb78fe5=_0x175dc3['collision']['slope'];
if(0x0<this['bounciness']){
var _0x27c7f5=this['vel']['x']*_0xb78fe5['nx']+this['vel']['y']*_0xb78fe5['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xb78fe5['nx']*_0x27c7f5)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0xb78fe5['ny']*_0x27c7f5)*this['bounciness'];

}else _0x27c7f5=(this['vel']['x']*_0xb78fe5['x']+this['vel']['y']*_0xb78fe5['y'])/(_0xb78fe5['x']*_0xb78fe5['x']+_0xb78fe5['y']*_0xb78fe5['y']),this['vel']['x']=_0xb78fe5['x']*_0x27c7f5,this['vel']['y']=_0xb78fe5['y']*_0x27c7f5,_0xb78fe5=Math['atan2'](_0xb78fe5['x'],_0xb78fe5['y']),_0xb78fe5>this['slopeStanding']['min']&&_0xb78fe5<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['x']=_0x175dc3['pos']['x'];
this['y']=_0x175dc3['pos']['y'];

},'setFrame':function(){
this['animSheet']['frameName']=this['frameName'];
this['animSheet']['setFrame']();
this['animSheet']['frameName']==this['frameName']&&(this['_frameName']=this['frameName'],this['width']=this['animSheet']['width'],this['height']=this['animSheet']['height']);

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0xdb0984=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x1eab5c=_0xdb0984['x']+this['x']-ig['game']['screen']['x'],_0xdb0984=_0xdb0984['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0xdb0984=ig['responsive']['toAnchor'](_0x1eab5c,_0xdb0984,ig['game']['anchorType']),_0x1eab5c=_0xdb0984['x'],_0xdb0984=_0xdb0984['y']);
var _0x4203fd=0x1,_0x298e72=0x1;
0x0>this['scale']['x']&&(_0x4203fd=-0x1);
0x0>this['scale']['y']&&(_0x298e72=-0x1);
var _0x1032f5=ig['system']['context'];
_0x1032f5['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x1032f5['translate'](ig['system']['getDrawPos'](_0x1eab5c),ig['system']['getDrawPos'](_0xdb0984));
_0x1032f5['rotate'](this['rotation']);
_0x1032f5['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x4203fd||0x0>_0x298e72)_0x1032f5['save'](),_0x1032f5['scale'](_0x4203fd,_0x298e72);
_0x1032f5['translate'](ig['system']['getDrawPos'](-_0x1eab5c),ig['system']['getDrawPos'](-_0xdb0984));
this['drawImage']();
this['drawChildren']();
(0x0>_0x4203fd||0x0>_0x298e72)&&_0x1032f5['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x1032f5['restore']();

}
},'drawImage':function(){
var _0x150126=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x10a621=_0x150126['y'],_0x45229d=this['height'];
targetX=this['x']+_0x150126['x']-this['width']*this['anchor']['x']-ig['game']['screen']['x'];
targetY=this['y']+_0x10a621-_0x45229d*this['anchor']['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x150126=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0x150126['x'],targetY=_0x150126['y']);
this['drawPos']=new Vector2(targetX,targetY);
_0x150126=ig['system']['context'];
_0x150126['save']();
_0x150126['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['animSheet']['draw']();
_0x150126['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0x150126['restore']();

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.group')['requires']('game.entities.addon.custom-entity')['defines'](function(){
EntityGroup=EntityCustomEntity['extend']({
'name':'Group','init':function(_0xaf54f1,_0x53cc5a,_0xf63ed5){
this['x']=_0xaf54f1?_0xaf54f1:0x0;
this['y']=_0x53cc5a?_0x53cc5a:0x0;
this['parent'](_0xaf54f1,_0x53cc5a,_0xf63ed5);

},'add':function(_0x198475){
_0x198475['groupParent']=this;
this['children']['push'](_0x198475);
ig['game']['checkZIndexGroups']();
_0x198475['setProperty']&&_0x198475['setProperty']();
this['setLength']();

},'remove':function(_0x2affea){
var _0xb7ad25=this['children']['indexOf'](_0x2affea);
this['children']['splice'](_0xb7ad25,0x1);
_0x2affea['zIndex']=-0x1;
_0x2affea['groupParent']=null;
ig['game']['checkZIndexGroups']();
_0x2affea['setProperty']&&_0x2affea['setProperty']();
this['setLength']();

},'removeAll':function(){
for(var _0x162830=0x0;
_0x162830<this['children']['length'];
_0x162830++){
var _0x4b61de=this['children'][_0x162830];
_0x4b61de['zIndex']=-0x1;
_0x4b61de['groupParent']=null;

}this['children']=[];
ig['game']['checkZIndexGroups']();
this['setProperty']();
this['setLength']();

},'bringToTop':function(_0x135e1a){
var _0x21fe00=this['children']['indexOf'](_0x135e1a);
this['children']['splice'](_0x21fe00,0x1);
this['children']['push'](_0x135e1a);
ig['game']['checkZIndexGroups']();

},'sendToBack':function(_0x489447){
var _0x210b28=this['children']['indexOf'](_0x489447);
this['children']['splice'](_0x210b28,0x1);
this['children']['splice'](0x0,0x0,_0x489447);
ig['game']['checkZIndexGroups']();

},'getBounds':function(){
return this['parent'](this['pos']['x'],this['pos']['x'],this['pos']['y'],this['pos']['y']);

},'setProperty':function(){
var _0x5651b9=this['groupParent']?ig['World']['parentPos'](this['groupParent'],this['x'],this['y']):{
'x':this['x'],'y':this['y']
},_0x3c29b3=_0x5651b9['y'];
this['pos']['x']=_0x5651b9['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x3c29b3-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5651b9=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x5651b9['x'],this['pos']['y']=_0x5651b9['y']);
_0x5651b9=this['lastScale']['y'];
_0x3c29b3=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x3c29b3!=_0x5651b9)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);
this['anchor']['setTo'](0x0);

},'setScale':function(_0x482c9d,_0x332aba){
this['scale']['setTo'](_0x482c9d,_0x332aba);
this['lastScale']['setTo'](_0x482c9d,_0x332aba);
this['_scale']['setTo'](_0x482c9d,_0x332aba);

},'setLength':function(){
var _0x2601d1=this['getBounds']();
this['width']=_0x2601d1['width'];
this['height']=_0x2601d1['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'sortByYAscending':function(){
for(var _0x290f5c=[];
_0x290f5c['length']<this['children']['length'];
){
for(var _0xf65067=null,_0x2da0b9=0x0;
_0x2da0b9<this['children']['length'];
_0x2da0b9++){
var _0x25dba2=this['children'][_0x2da0b9];
if(!(0x0<=_0x290f5c['indexOf'](_0x25dba2)))if(_0xf65067){
var _0x5e0ee0=_0x25dba2['getBounds'](),_0x5e0ee0=_0x5e0ee0['y']+_0x5e0ee0['height'],_0x2d4068=_0xf65067['getBounds']();
_0x5e0ee0<_0x2d4068['y']+_0x2d4068['height']&&(_0xf65067=_0x25dba2);

}else _0xf65067=_0x25dba2;

}_0x290f5c['push'](_0xf65067);

}this['children']=[];
for(_0x2da0b9=0x0;
_0x2da0b9<_0x290f5c['length'];
_0x2da0b9++)_0x25dba2=_0x290f5c[_0x2da0b9],this['children']['push'](_0x25dba2);
ig['game']['checkZIndexGroups']();
this['setLength']();

},'update':function(){
this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&(this['sorting'](),this['updateChildren'](),this['setLength'](),this['setProperty']());

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0x5da88d=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x5294a1=_0x5da88d['x']+this['x']-ig['game']['screen']['x'],_0x5da88d=_0x5da88d['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5da88d=ig['responsive']['toAnchor'](_0x5294a1,_0x5da88d,ig['game']['anchorType']),_0x5294a1=_0x5da88d['x'],_0x5da88d=_0x5da88d['y']);
var _0x3187db=0x1,_0x223fcf=0x1;
0x0>this['scale']['x']&&(_0x3187db=-0x1);
0x0>this['scale']['y']&&(_0x223fcf=-0x1);
var _0x402915=ig['system']['context'];
_0x402915['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x402915['translate'](ig['system']['getDrawPos'](_0x5294a1),ig['system']['getDrawPos'](_0x5da88d));
_0x402915['rotate'](this['rotation']);
_0x402915['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x3187db||0x0>_0x223fcf)_0x402915['save'](),_0x402915['scale'](_0x3187db,_0x223fcf);
_0x402915['translate'](ig['system']['getDrawPos'](-_0x5294a1),ig['system']['getDrawPos'](-_0x5da88d));
this['drawChildren']();
(0x0>_0x3187db||0x0>_0x223fcf)&&_0x402915['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
_0x402915['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-image')['requires']('plugins.addon.raw-image')['defines'](function(){
ig['AddImage']=ig['RawImage']['extend']({
'name':'Image','sourceX':0x0,'sourceY':0x0,'spriteData':null,'isReady':!0x1,'isResponsive':!0x0,'init':function(_0x541a09,_0xe01997,_0x4e0c14,_0x55768e){
this['parent'](_0x4e0c14,_0x55768e);
this['x']=_0x541a09;
this['y']=_0xe01997;
this['oriData']=this['data'];

},'addChild':function(_0x3907e3){
_0x3907e3['groupParent']=this;
this['children']['push'](_0x3907e3);
ig['game']['checkZIndexGroups']();

},'removeChild':function(_0x1973a1){
var _0x3b2f58=this['children']['indexOf'](_0x1973a1);
this['children']['splice'](_0x3b2f58,0x1);
_0x1973a1['zIndex']=-0x1;
_0x1973a1['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setProperty':function(){
var _0x4d62f1=this['setLength'](),_0x3d6cec=_0x4d62f1['x'],_0x4d62f1=_0x4d62f1['y'],_0x27d495=-(_0x3d6cec*this['anchor']['x']),_0x242fb3=-(_0x4d62f1*this['anchor']['y']);
this['groupParent']&&ig['World']['parentPos'](this['groupParent'],this['x'],this['y']);
_0x4d62f1=ig['game']['geom']['rectangle'](_0x27d495,_0x242fb3,_0x3d6cec,_0x4d62f1);
_0x3d6cec=[];
_0x3d6cec[0x0]={
'x':_0x4d62f1['x'],'y':_0x4d62f1['y']
};
_0x3d6cec[0x1]={
'x':_0x4d62f1['right'],'y':_0x4d62f1['y']
};
_0x3d6cec[0x2]={
'x':_0x4d62f1['right'],'y':_0x4d62f1['bottom']
};
_0x3d6cec[0x3]={
'x':_0x4d62f1['x'],'y':_0x4d62f1['bottom']
};
for(_0x4d62f1=0x0;
_0x4d62f1<_0x3d6cec['length'];
_0x4d62f1++)_0x27d495=ig['World']['parentPos'](this,_0x3d6cec[_0x4d62f1]['x'],_0x3d6cec[_0x4d62f1]['y']),_0x3d6cec[_0x4d62f1]={
'x':_0x27d495['x'],'y':_0x27d495['y']
};
_0x3d6cec=ig['World']['getBounds'](_0x3d6cec);
this['pos']['x']=_0x3d6cec['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x3d6cec['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x4d62f1=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x4d62f1['x'],this['pos']['y']=_0x4d62f1['y']);
this['size']['x']=_0x3d6cec['width'];
this['size']['y']=_0x3d6cec['height'];
_0x3d6cec=this['lastScale']['y'];
_0x4d62f1=this['scale']['y'];
(this['scale']['x']!=this['lastScale']['x']||_0x4d62f1!=_0x3d6cec)&&this['setScale'](this['scale']['x'],this['scale']['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'setLength':function(){
var _0x46e6e4={
'x':this['size']['x'],'y':this['size']['y']
};
this['curFrameData']?(_0x46e6e4['x']=this['curFrameData']['frame']['w'],_0x46e6e4['y']=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x46e6e4['x']=this['width'],_0x46e6e4['y']=this['height']);
return _0x46e6e4;

},'setAngle':function(_0x145986){
this['_angle']=_0x145986;
this['rotation']=this['angle']['toRad']();

},'setRotation':function(_0x23fef9){
this['_rotation']=_0x23fef9;
this['angle']=this['rotation']['toDeg']();

},'getBounds':function(){
return ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'updateChildren':function(){
for(var _0x153b16=0x0;
_0x153b16<this['children']['length'];
_0x153b16++){
var _0x38875d=this['children'][_0x153b16];
_0x38875d&&_0x38875d['exists']&&_0x38875d['alive']&&_0x38875d['update']&&_0x38875d['update']();

}
},'drawChildren':function(){
for(var _0x3f6674=0x0;
_0x3f6674<this['children']['length'];
_0x3f6674++){
var _0x5da5a4=this['children'][_0x3f6674];
_0x5da5a4&&_0x5da5a4['exists']&&_0x5da5a4['alive']&&_0x5da5a4['draw']&&_0x5da5a4['draw']();

}
},'kill':function(){
this['exists']=!0x1;
for(var _0x4dbe24=0x0;
_0x4dbe24<this['children']['length'];
_0x4dbe24++)this['children'][_0x4dbe24]['kill']();
ig['game']['checkZIndexGroups']();
_0x4dbe24=ig['system']['context'];
_0x4dbe24['save']();
_0x4dbe24['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x4dbe24['restore']();

},'setScale':function(_0x3eddd4,_0x19cfda){
this['scale']['setTo'](_0x3eddd4,_0x19cfda);
this['lastScale']['setTo'](_0x3eddd4,_0x19cfda);
this['_scale']['setTo'](Math['abs'](_0x3eddd4),Math['abs'](_0x19cfda));

},'update':function(){
this['parent']();
this['setProperty']();
this['updateChildren']();

},'draw':function(){
if(this['exists']&&this['visible'])if(0x1>this['size']['x']||0x1>this['size']['y'])this['checkProperties'](),this['setFrame']();
else if(!(0x1>this['drawSize']['x']||0x1>this['drawSize']['y'])){
var _0x21f113=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x4a5370=_0x21f113['x']+this['x']-ig['game']['screen']['x'],_0x21f113=_0x21f113['y']+this['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x21f113=ig['responsive']['toAnchor'](_0x4a5370,_0x21f113,ig['game']['anchorType']),_0x4a5370=_0x21f113['x'],_0x21f113=_0x21f113['y']);
var _0x159fab=this['sourceX'],_0x2ffe4d=this['sourceY'],_0x326414=this['drawSize']['x'],_0x4bf91d=this['drawSize']['y'],_0x396040=0x1,_0x369756=0x1;
0x0>this['scale']['x']&&(_0x396040=-0x1);
0x0>this['scale']['y']&&(_0x369756=-0x1);
this['rotation']['toDeg']();
var _0x37ff9a=this['size']['x'],_0x45df03=this['size']['y'];
this['curFrameData']?(_0x37ff9a=this['curFrameData']['frame']['w'],_0x45df03=this['curFrameData']['frame']['h']):0x0>=this['frameName']['length']&&(_0x37ff9a=this['width'],_0x45df03=this['height']);
var _0x37ff9a=_0x37ff9a*this['anchor']['x'],_0x45df03=_0x45df03*this['anchor']['y'],_0x146fc2=ig['system']['context'];
_0x146fc2['save']();
0x1!=this['alpha']&&(_0x146fc2['globalAlpha']=this['alpha']);
_0x146fc2['translate'](ig['system']['getDrawPos'](_0x4a5370),ig['system']['getDrawPos'](_0x21f113));
_0x146fc2['rotate'](this['rotation']);
_0x146fc2['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x396040||0x0>_0x369756)_0x146fc2['save'](),_0x146fc2['scale'](_0x396040,_0x369756);
_0x146fc2['translate'](ig['system']['getDrawPos'](-_0x4a5370),ig['system']['getDrawPos'](-_0x21f113));
_0x146fc2['translate'](ig['system']['getDrawPos'](_0x4a5370-_0x37ff9a),ig['system']['getDrawPos'](_0x21f113-_0x45df03));
this['parent'](0x0,0x0,_0x159fab,_0x2ffe4d,_0x326414,_0x4bf91d,!0x1,!0x1);
_0x146fc2['translate'](ig['system']['getDrawPos'](-_0x4a5370+_0x37ff9a),ig['system']['getDrawPos'](-_0x21f113+_0x45df03));
this['drawChildren']();
(0x0>_0x396040||0x0>_0x369756)&&_0x146fc2['restore']();
0x1!=this['alpha']&&(_0x146fc2['globalAlpha']=0x1);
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
},'exists':!0x0,'showText':'','align':'left','style':{
'enableShadow':!0x1,'shadowOffsetX':0x0,'shadowOffsetY':0x0,'shadowColor':'black','shadowBlur':0x0,'shadowStroke':!0x1,'shadowFill':!0x1
},'textReady':!0x1,'gradientData':{
'enabled':!0x1,'colors':[],'typeGradient':'none','gradientPos':{
'x':0x0,'y':0x0
},'gradient':null
},'init':function(_0x11b21a,_0x5963b4,_0x39e0cc){
this['x']=_0x11b21a;
this['y']=_0x5963b4;
this['parent'](_0x11b21a,_0x5963b4,_0x39e0cc);
this['showText']='';
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);

},'inputProperty':function(_0x1aee99,_0x4c41bb,_0x573238){
this['showText']=_0x1aee99;
this['fontSize']=_0x4c41bb;
this['fontType']=_0x573238;
this['updateText']();

},'setShadow':function(_0x562fbc,_0x4acccc,_0x3037ed,_0x2a60e2,_0x487591,_0x1ecd0b){
void 0x0===_0x562fbc&&(_0x562fbc=0x0);
void 0x0===_0x4acccc&&(_0x4acccc=0x0);
void 0x0===_0x3037ed&&(_0x3037ed='rgba(0,\x200,\x200,\x201)');
void 0x0===_0x2a60e2&&(_0x2a60e2=0x0);
void 0x0===_0x487591&&(_0x487591=!0x0);
void 0x0===_0x1ecd0b&&(_0x1ecd0b=!0x0);
this['style']['shadowOffsetX']=_0x562fbc;
this['style']['shadowOffsetY']=_0x4acccc;
this['style']['shadowColor']=_0x3037ed;
this['style']['shadowBlur']=_0x2a60e2;
this['style']['shadowStroke']=_0x487591;
this['style']['shadowFill']=_0x1ecd0b;
this['style']['enableShadow']=!0x0;
return this;

},'checkLines':function(){
var _0x566a4a='';
try{
var _0x32ce54=this['showText'],_0x54bbee=_0x32ce54['split']('\x0a');

}catch(_0x23c546){
throw'text\x20not\x20detected';

}_0x32ce54=this['showText'];
_0x54bbee=_0x32ce54['split']('\x0a');
if(this['wordWrap']){
var _0x32ce54=ig['system']['context'],_0x7222e2=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x32ce54['save']();
_0x32ce54['font']=_0x7222e2;
0x0<this['strokeThickness']&&(_0x32ce54['strokeStyle']=this['stroke'],_0x32ce54['lineWidth']=this['strokeThickness']);
for(_0x7222e2=0x0;
_0x7222e2<_0x54bbee['length'];
_0x7222e2++){
for(var _0x4aae30=_0x54bbee[_0x7222e2]['split']('\x20'),_0x45349a=0x0,_0x31be1d=0x0;
_0x31be1d<_0x4aae30['length'];
_0x31be1d++){
var _0x2f686b=_0x4aae30[_0x31be1d],_0x51ad94='\x20';
_0x31be1d==_0x4aae30['length']-0x1&&(_0x51ad94='');
_0x2f686b+=_0x51ad94;
_0x51ad94=_0x32ce54['measureText'](_0x2f686b)['width'];
_0x45349a+=_0x51ad94;
_0x45349a>=this['wordWrapWidth']&&(_0x2f686b='\x0a'+_0x2f686b,_0x45349a=_0x51ad94);
_0x566a4a+=_0x2f686b;

}_0x7222e2<_0x54bbee['length']-0x1&&(_0x566a4a+='\x0a');

}_0x32ce54['restore']();
return _0x566a4a;

}return _0x32ce54;

},'updateText':function(){
this['lines']=[];
for(var _0x210963=this['checkLines']()['split']('\x0a'),_0x3fda9a=0x0;
_0x3fda9a<_0x210963['length'];
_0x3fda9a++)this['lines']['push'](_0x210963[_0x3fda9a]);
this['textAnchor']['x']=0x0;
switch(this['align']){
case'right':this['textAnchor']['x']=0x1;
break;
case'center':this['textAnchor']['x']=0.5;
break;
case'left':this['textAnchor']['x']=0x0;

}this['getDimension']();

},'getDimension':function(){
var _0x25fe38=ig['system']['context'],_0x56ce3a=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x25fe38['save']();
_0x25fe38['font']=_0x56ce3a;
for(var _0x56ce3a=null,_0x3d6a65=0x0,_0x82a6e9=0x0;
_0x82a6e9<this['lines']['length'];
_0x82a6e9++){
for(var _0x53f126=this['lines'][_0x82a6e9],_0x5979f2=0x0,_0x43bc12=0x0;
_0x43bc12<_0x53f126['length'];
_0x43bc12++)var _0x4a5806=_0x25fe38['measureText'](_0x53f126[_0x43bc12])['width'],_0x5979f2=_0x5979f2+_0x4a5806;
_0x56ce3a?_0x5979f2>_0x56ce3a&&(_0x56ce3a=_0x5979f2):_0x56ce3a=_0x5979f2;
_0x3d6a65+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x56ce3a;
this['height']=_0x3d6a65;
_0x25fe38['restore']();

},'setLength':function(){
var _0x55599a=this['_scale']['x']*this['width'],_0x249d5a=this['_scale']['y']*this['height'],_0x55599a=this['groupParent']?ig['World']['getGlobalDimension'](this['groupParent'],_0x55599a,_0x249d5a):{
'width':_0x55599a,'height':_0x249d5a
};
return{
'x':_0x55599a['width'],'y':_0x55599a['height']
};

},'setScale':function(_0xa1f3a3,_0x4926c6){
this['scale']['setTo'](_0xa1f3a3,_0x4926c6);
this['lastScale']['setTo'](_0xa1f3a3,_0x4926c6);
this['_scale']['setTo'](Math['abs'](_0xa1f3a3),Math['abs'](_0x4926c6));

},'setText':function(_0x1bbbfa){
this['showText']=_0x1bbbfa+'';

},'getBounds':function(){
var _0x13c0c7=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x13c0c7['x'],_0x13c0c7['right'],_0x13c0c7['y'],_0x13c0c7['bottom']);

},'setProperty':function(){
var _0x23487c=this['width'],_0x319f32=this['height'],_0x5b1841=-(_0x23487c*this['anchor']['x']),_0x34563a=-(_0x319f32*this['anchor']['y']);
0x0>this['scale']['x']&&(_0x5b1841=-((0x1-this['anchor']['x'])*_0x23487c));
0x0>this['scale']['y']&&(_0x34563a=-((0x1-this['anchor']['y'])*_0x319f32));
_0x319f32=ig['game']['geom']['rectangle'](_0x5b1841,_0x34563a,_0x23487c,_0x319f32);
_0x23487c=[];
_0x23487c[0x0]={
'x':_0x319f32['x'],'y':_0x319f32['y']
};
_0x23487c[0x1]={
'x':_0x319f32['right'],'y':_0x319f32['y']
};
_0x23487c[0x2]={
'x':_0x319f32['right'],'y':_0x319f32['bottom']
};
_0x23487c[0x3]={
'x':_0x319f32['x'],'y':_0x319f32['bottom']
};
for(_0x319f32=0x0;
_0x319f32<_0x23487c['length'];
_0x319f32++)_0x5b1841=ig['World']['parentPos'](this,_0x23487c[_0x319f32]['x'],_0x23487c[_0x319f32]['y']),_0x23487c[_0x319f32]={
'x':_0x5b1841['x'],'y':_0x5b1841['y']
};
_0x23487c=ig['World']['getBounds'](_0x23487c);
this['pos']['x']=_0x23487c['x']-ig['game']['screen']['x'];
this['pos']['y']=_0x23487c['y']-ig['game']['screen']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x319f32=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x319f32['x'],this['pos']['y']=_0x319f32['y']);
this['size']['x']=_0x23487c['width'];
this['size']['y']=_0x23487c['height'];
_0x23487c=this['lastScale']['y'];
_0x319f32=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x319f32!=_0x23487c)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'addChild':function(_0x25b6a6){
_0x25b6a6['groupParent']=this;
this['children']['push'](_0x25b6a6);
ig['game']['checkZIndexGroups']();

},'removeChild':function(_0x35ef26){
var _0x7ac919=this['children']['indexOf'](_0x35ef26);
this['children']['splice'](_0x7ac919,0x1);
_0x35ef26['zIndex']=-0x1;
_0x35ef26['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'checkPointer':function(){
if(this['inputEnabled']){
var _0x235f52=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x5391f5=ig['game']['pointer']['pos'];
_0x5391f5['x']>=_0x235f52['x']&&_0x5391f5['x']<=_0x235f52['right']&&_0x5391f5['y']>=_0x235f52['y']&&_0x5391f5['y']<=_0x235f52['bottom']&&ig['game']['pointer']['check'](this);

}
},'update':function(){
this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&(this['sorting'](),this['updateText'](),this['setProperty'](),this['updateChildren'](),this['checkPointer'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'setGradient':function(_0x5199d6,_0x50b168,_0x271003){
0x2>_0x5199d6['length']||(this['gradientData']['enabled']=!0x0,this['gradientData']['colors']=_0x5199d6,this['gradientData']['typeGradient']=_0x271003?_0x271003:'none',this['gradientData']['gradientPos']=_0x50b168);

},'draw':function(){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x1a39a5=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0xf962bf=_0x1a39a5['x']+this['x']-ig['game']['screen']['x'],_0x3618c0=_0x1a39a5['y']+this['y']-ig['game']['screen']['y'],_0x1a39a5=_0xf962bf-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x26d14e=_0x3618c0-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x1d552d=ig['responsive']['toAnchor'](_0x1a39a5,_0x26d14e,ig['game']['anchorType']),_0x1a39a5=_0x1d552d['x'],_0x26d14e=_0x1d552d['y'],_0x1d552d=ig['responsive']['toAnchor'](_0xf962bf,_0x3618c0,ig['game']['anchorType']),_0xf962bf=_0x1d552d['x'],_0x3618c0=_0x1d552d['y'];
var _0x14114b=_0x1d552d=0x1;
0x0>this['scale']['x']&&(_0x1d552d=-0x1);
0x0>this['scale']['y']&&(_0x14114b=-0x1);
var _0x163948=ig['system']['context'],_0x3a353b=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x163948['save']();
0x1!=this['alpha']&&(_0x163948['globalAlpha']=this['alpha']);
_0x163948['translate'](ig['system']['getDrawPos'](_0xf962bf),ig['system']['getDrawPos'](_0x3618c0));
_0x163948['rotate'](this['rotation']);
_0x163948['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x1d552d||0x0>_0x14114b)_0x163948['save'](),_0x163948['scale'](_0x1d552d,_0x14114b);
_0x163948['translate'](ig['system']['getDrawPos'](-_0xf962bf),ig['system']['getDrawPos'](-_0x3618c0));
if(this['gradientData']['enabled']){
for(var _0xf962bf=this['gradientData']['gradientPos'],_0x3618c0=_0x163948['createLinearGradient'](this['pos']['x'],this['pos']['y'],this['pos']['x']+_0xf962bf['x'],this['pos']['y']+_0xf962bf['y']),_0x323ace=0x1/(this['gradientData']['colors']['length']-0x1),_0x47d615=0x0,_0xf962bf=0x0;
_0xf962bf<this['gradientData']['colors']['length'];
_0xf962bf++){
var _0x317c77=this['gradientData']['colors'][_0xf962bf],_0x47d615=_0x47d615+_0x323ace*_0xf962bf;
0x1<_0x47d615&&(_0x47d615=0x1);
_0x3618c0['addColorStop'](_0x47d615+'',_0x317c77);

}_0xf962bf=_0x3618c0;

}else _0xf962bf=this['fill'];
_0x163948['fillStyle']=_0xf962bf;
_0x163948['textBaseline']='alphabetic';
_0x163948['font']=_0x3a353b;
_0x163948['textAlign']=this['align'];
_0x163948['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x163948['save'](),_0x163948['shadowOffsetX']=this['style']['shadowOffsetX'],_0x163948['shadowOffsetY']=this['style']['shadowOffsetY'],_0x163948['shadowColor']=this['style']['shadowColor'],_0x163948['shadowBlur']=this['style']['shadowBlur']);
for(_0xf962bf=0x0;
_0xf962bf<this['lines']['length'];
_0xf962bf++)_0x3a353b=this['lines'][_0xf962bf],_0x3618c0=this['fontSize']+this['lineSpacing'],_0x3618c0=_0x26d14e+0.8*_0x3618c0+_0xf962bf*_0x3618c0,0x0<this['strokeThickness']&&(_0x163948['strokeStyle']=this['stroke'],_0x163948['lineWidth']=this['strokeThickness'],_0x163948['strokeText'](_0x3a353b,_0x1a39a5,_0x3618c0));
this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x163948['restore']();
for(_0xf962bf=0x0;
_0xf962bf<this['lines']['length'];
_0xf962bf++)_0x3a353b=this['lines'][_0xf962bf],_0x3618c0=this['fontSize']+this['lineSpacing'],_0x3618c0=_0x26d14e+0.8*_0x3618c0+_0xf962bf*_0x3618c0,_0x163948['fillText'](_0x3a353b,_0x1a39a5,_0x3618c0);
this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x163948['restore']();
this['drawChildren']();
(0x0>_0x1d552d||0x0>_0x14114b)&&_0x163948['restore']();
0x1!=this['alpha']&&(_0x163948['globalAlpha']=0x1);
_0x163948['restore']();

}
},'rotateChar':function(_0x47371c,_0x5eb5c1,_0x4bcb69){
var _0x31469d=ig['system']['context'];
_0x31469d['save']();
_0x31469d['translate'](ig['system']['getDrawPos'](_0x47371c['x']),ig['system']['getDrawPos'](_0x47371c['y']));
_0x31469d['rotate'](_0x4bcb69);
_0x31469d['translate'](ig['system']['getDrawPos'](-_0x47371c['x']),ig['system']['getDrawPos'](-_0x47371c['y']));
_0x31469d['fillText'](_0x5eb5c1,_0x47371c['x'],_0x47371c['y']);
_0x31469d['restore']();

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

},'measureText':function(_0x2c4ee1){
var _0x4262c7=ig['system']['context'];
_0x4262c7['save']();
_0x4262c7['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x2c4ee1=_0x4262c7['measureText'](_0x2c4ee1)['width'];
_0x4262c7['restore']();
return _0x2c4ee1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.manual-draw-entity')['requires']('game.entities.addon.custom-entity','plugins.addon.add-signal')['defines'](function(){
EntityManualDrawEntity=EntityCustomEntity['extend']({
'type':ig['Entity']['TYPE']['A'],'size':{
'x':0xa,'y':0xa
},'init':function(_0x4efc39,_0x348a6f,_0xa67454){
this['x']=_0x4efc39;
this['y']=_0x348a6f;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x4efc39,_0x348a6f,_0xa67454);

},'setShape':function(_0x5305a9,_0x225a8e){
this['width']=_0x5305a9;
this['height']=_0x225a8e;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'addChild':function(_0x345417){
_0x345417['groupParent']=this;
this['children']['push'](_0x345417);
ig['game']['checkZIndexGroups']();
_0x345417['setProperty']&&_0x345417['setProperty']();

},'removeChild':function(_0x14ce91){
var _0x4cb3b7=this['children']['indexOf'](_0x14ce91);
this['children']['splice'](_0x4cb3b7,0x1);
_0x14ce91['zIndex']=-0x1;
_0x14ce91['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x5ab33b,_0x17fce3){
this['scale']['setTo'](_0x5ab33b,_0x17fce3);
this['lastScale']['setTo'](_0x5ab33b,_0x17fce3);
this['_scale']['setTo'](Math['abs'](_0x5ab33b),Math['abs'](_0x17fce3));

},'getBounds':function(){
var _0x344716=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x344716['x'],_0x344716['right'],_0x344716['y'],_0x344716['bottom']);

},'setProperty':function(){
var _0x1f7735=this['width'],_0x42fd2d=this['height'],_0x42fd2d=ig['game']['geom']['rectangle'](-(_0x1f7735*this['anchor']['x']),-(_0x42fd2d*this['anchor']['y']),_0x1f7735,_0x42fd2d),_0x1f7735=[];
_0x1f7735[0x0]={
'x':_0x42fd2d['x'],'y':_0x42fd2d['y']
};
_0x1f7735[0x1]={
'x':_0x42fd2d['right'],'y':_0x42fd2d['y']
};
_0x1f7735[0x2]={
'x':_0x42fd2d['right'],'y':_0x42fd2d['bottom']
};
_0x1f7735[0x3]={
'x':_0x42fd2d['x'],'y':_0x42fd2d['bottom']
};
for(_0x42fd2d=0x0;
_0x42fd2d<_0x1f7735['length'];
_0x42fd2d++){
var _0x3db514=ig['World']['parentPos'](this,_0x1f7735[_0x42fd2d]['x'],_0x1f7735[_0x42fd2d]['y']);
_0x1f7735[_0x42fd2d]={
'x':_0x3db514['x'],'y':_0x3db514['y']
};

}_0x1f7735=ig['World']['getBounds'](_0x1f7735);
this['pos']['x']=_0x1f7735['x'];
this['pos']['y']=_0x1f7735['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x42fd2d=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x42fd2d['x'],this['pos']['y']=_0x42fd2d['y']);
this['size']['x']=_0x1f7735['width'];
this['size']['y']=_0x1f7735['height'];
_0x1f7735=this['lastScale']['y'];
_0x42fd2d=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x42fd2d!=_0x1f7735)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['setProperty'](),this['parent'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']&&Math['floor'](this['size']['x'])&&Math['floor'](this['size']['y'])){
var _0x493400=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x245a0d=_0x493400['x']+this['x'],_0x493400=_0x493400['y']+this['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x493400=ig['responsive']['toAnchor'](_0x245a0d,_0x493400,ig['game']['anchorType']),_0x245a0d=_0x493400['x'],_0x493400=_0x493400['y']);
var _0x415dcc=0x1,_0x55b786=0x1;
0x0>this['scale']['x']&&(_0x415dcc=-0x1);
0x0>this['scale']['y']&&(_0x55b786=-0x1);
var _0x483e10=ig['system']['context'];
_0x483e10['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x483e10['translate'](ig['system']['getDrawPos'](_0x245a0d),ig['system']['getDrawPos'](_0x493400));
_0x483e10['rotate'](this['rotation']);
_0x483e10['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x415dcc||0x0>_0x55b786)_0x483e10['save'](),_0x483e10['scale'](_0x415dcc,_0x55b786);
_0x483e10['translate'](ig['system']['getDrawPos'](-_0x245a0d),ig['system']['getDrawPos'](-_0x493400));
this['drawImage']();
this['drawChildren']();
(0x0>_0x415dcc||0x0>_0x55b786)&&_0x483e10['restore']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
_0x483e10['restore']();

}
},'drawImage':function(){
var _0x3973d0=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x551273=_0x3973d0['y'],_0x558ccc=this['height'];
targetX=this['x']+_0x3973d0['x']-this['width']*this['anchor']['x'];
targetY=this['y']+_0x551273-_0x558ccc*this['anchor']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x3973d0=ig['responsive']['toAnchor'](targetX,targetY,ig['game']['anchorType']),targetX=_0x3973d0['x'],targetY=_0x3973d0['y']);
_0x3973d0=ig['system']['context'];
_0x3973d0['save']();
_0x3973d0['translate'](ig['system']['getDrawPos'](targetX),ig['system']['getDrawPos'](targetY));
this['drawShape']();
_0x3973d0['translate'](ig['system']['getDrawPos'](-targetX),ig['system']['getDrawPos'](-targetY));
_0x3973d0['restore']();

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
'textDatas':[],'inputProperty':function(_0x1b3b98,_0x4fc3bb,_0x21554f){
if(Array['isArray'](_0x1b3b98)){
this['textDatas']=[];
for(var _0x413bd0='',_0x48d23c=0x0;
_0x48d23c<_0x1b3b98['length'];
_0x48d23c++){
var _0x580368=_0x1b3b98[_0x48d23c],_0x413bd0=_0x413bd0+_0x580368['text'];
this['textDatas']['push'](_0x580368);

}_0x1b3b98=_0x413bd0;

}this['parent'](_0x1b3b98,_0x4fc3bb,_0x21554f);

},'checkLines':function(){
if(this['textDatas']){
try{
var _0x5bb5fd=this['showText'],_0x4673b7=_0x5bb5fd['split']('\x0a');

}catch(_0x394100){
throw'text\x20not\x20detected';

}var _0x5bb5fd=[],_0x1aa99b=ig['system']['context'],_0x4673b7=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x1aa99b['save']();
_0x1aa99b['font']=_0x4673b7;
0x0<this['strokeThickness']&&(_0x1aa99b['strokeStyle']=this['stroke'],_0x1aa99b['lineWidth']=this['strokeThickness']);
_0x5bb5fd['push']([]);
for(var _0x38e8db=0x0,_0x4bcff3=0x0;
_0x4bcff3<this['textDatas']['length'];
_0x4bcff3++)for(var _0xdfe70=this['textDatas'][_0x4bcff3],_0x4673b7=_0xdfe70['text']['split']('\x0a'),_0x4ac41b=0x0;
_0x4ac41b<_0x4673b7['length'];
_0x4ac41b++){
var _0x16f42d=_0x4673b7[_0x4ac41b]['split']('\x20');
0x0<_0x4ac41b&&(_0x38e8db=0x0,_0x5bb5fd['push']([]));
for(var _0x48a4a7=_0x5bb5fd[_0x5bb5fd['length']-0x1],_0x5719b1=0x0;
_0x5719b1<_0x16f42d['length'];
_0x5719b1++){
var _0x3ef4df=_0x16f42d[_0x5719b1];
if(0x0!=_0x3ef4df['length']){
var _0x4d4059='\x20';
_0x4bcff3<this['textDatas']['length']-0x1?0x1<_0x4673b7['length']&&_0x4ac41b<_0x4673b7['length']-0x1&&_0x5719b1==_0x16f42d['length']-0x1&&(_0x4d4059=''):_0x5719b1==_0x16f42d['length']-0x1&&(_0x4d4059='');
_0x3ef4df+=_0x4d4059;
this['wordWrap']&&(_0x4d4059=_0x1aa99b['measureText'](_0x3ef4df)['width'],_0x38e8db+=_0x4d4059,_0x38e8db>=this['wordWrapWidth']&&(_0x5bb5fd['push']([]),_0x48a4a7=_0x5bb5fd[_0x5bb5fd['length']-0x1],_0x38e8db=_0x4d4059));
_0x48a4a7['push']({
'text':_0x3ef4df,'fill':_0xdfe70['fill']
});

}
}
}return _0x5bb5fd;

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
var _0x2842d4=ig['system']['context'],_0x43f615=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x2842d4['save']();
_0x2842d4['font']=_0x43f615;
for(var _0x43f615=null,_0x3297a8=0x0,_0x4ad04c=0x0;
_0x4ad04c<this['lines']['length'];
_0x4ad04c++){
for(var _0x36f555=this['lines'][_0x4ad04c],_0x52b558=0x0,_0x487e8b=0x0;
_0x487e8b<_0x36f555['length'];
_0x487e8b++)var _0x2bf54e=_0x2842d4['measureText'](_0x36f555[_0x487e8b]['text'])['width'],_0x52b558=_0x52b558+_0x2bf54e;
_0x43f615?_0x52b558>_0x43f615&&(_0x43f615=_0x52b558):_0x43f615=_0x52b558;
_0x3297a8+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x43f615+this['strokeThickness'];
this['height']=_0x3297a8+this['strokeThickness'];
_0x2842d4['restore']();

}else this['parent']();

},'draw':function(){
if(this['textDatas']){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x3bf197=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x22efec=_0x3bf197['x']+this['x'],_0x1c6314=_0x3bf197['y']+this['y'],_0x3bf197=_0x22efec-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x51ca1e=_0x1c6314-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0xbffabc=ig['responsive']['toAnchor'](_0x3bf197,_0x51ca1e,ig['game']['anchorType']),_0x3bf197=_0xbffabc['x'],_0x51ca1e=_0xbffabc['y'],_0xbffabc=ig['responsive']['toAnchor'](_0x22efec,_0x1c6314,ig['game']['anchorType']),_0x22efec=_0xbffabc['x'],_0x1c6314=_0xbffabc['y'];
var _0x2d30b3=_0xbffabc=0x1;
0x0>this['scale']['x']&&(_0xbffabc=-0x1);
0x0>this['scale']['y']&&(_0x2d30b3=-0x1);
var _0x4665ac=ig['system']['context'],_0x5f4b53=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x4665ac['save']();
0x1!=this['alpha']&&(_0x4665ac['globalAlpha']=this['alpha']);
_0x4665ac['translate'](ig['system']['getDrawPos'](_0x22efec),ig['system']['getDrawPos'](_0x1c6314));
_0x4665ac['rotate'](this['rotation']);
_0x4665ac['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0xbffabc||0x0>_0x2d30b3)_0x4665ac['save'](),_0x4665ac['scale'](_0xbffabc,_0x2d30b3);
_0x4665ac['translate'](ig['system']['getDrawPos'](-_0x22efec),ig['system']['getDrawPos'](-_0x1c6314));
_0x4665ac['textBaseline']='alphabetic';
_0x4665ac['font']=_0x5f4b53;
_0x4665ac['textAlign']='left';
_0x4665ac['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x4665ac['save'](),_0x4665ac['shadowOffsetX']=this['style']['shadowOffsetX'],_0x4665ac['shadowOffsetY']=this['style']['shadowOffsetY'],_0x4665ac['shadowColor']=this['style']['shadowColor'],_0x4665ac['shadowBlur']=this['style']['shadowBlur']);
for(_0x22efec=0x0;
_0x22efec<this['lines']['length'];
_0x22efec++){
for(var _0x1c6314=this['lines'][_0x22efec],_0x5f4b53=this['fontSize']+this['lineSpacing'],_0x5f4b53=_0x51ca1e-this['lineSpacing']+0.8*_0x5f4b53+_0x22efec*_0x5f4b53,_0x2d5a6a=0x0,_0x6b9da=0x0;
_0x6b9da<_0x1c6314['length'];
_0x6b9da++)var _0x1a828c=_0x1c6314[_0x6b9da],_0x4163a0=_0x1a828c['text'],_0x4dc964=_0x4665ac['measureText'](_0x4163a0)['width'],_0x2d5a6a=_0x2d5a6a+_0x4dc964;
for(var _0x41ec96=_0x3bf197-_0x2d5a6a*this['textAnchor']['x'],_0x6b9da=_0x2d5a6a=0x0;
_0x6b9da<_0x1c6314['length'];
_0x6b9da++){
var _0x1a828c=_0x1c6314[_0x6b9da],_0x4163a0=_0x1a828c['text'],_0x538b8e=_0x41ec96+_0x2d5a6a,_0x4dc964=_0x4665ac['measureText'](_0x4163a0)['width'];
0x0<this['strokeThickness']&&(_0x4665ac['strokeStyle']=this['stroke'],_0x4665ac['lineWidth']=this['strokeThickness'],_0x4665ac['strokeText'](_0x4163a0,_0x538b8e,_0x5f4b53));
_0x2d5a6a+=_0x4dc964;

}
}this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x4665ac['restore']();
for(_0x22efec=0x0;
_0x22efec<this['lines']['length'];
_0x22efec++){
_0x1c6314=this['lines'][_0x22efec];
_0x5f4b53=this['fontSize']+this['lineSpacing'];
_0x5f4b53=_0x51ca1e-this['lineSpacing']+0.8*_0x5f4b53+_0x22efec*_0x5f4b53;
for(_0x6b9da=_0x2d5a6a=0x0;
_0x6b9da<_0x1c6314['length'];
_0x6b9da++)_0x1a828c=_0x1c6314[_0x6b9da],_0x4163a0=_0x1a828c['text'],_0x4dc964=_0x4665ac['measureText'](_0x4163a0)['width'],_0x2d5a6a+=_0x4dc964;
_0x41ec96=_0x3bf197-_0x2d5a6a*this['textAnchor']['x'];
for(_0x6b9da=_0x2d5a6a=0x0;
_0x6b9da<_0x1c6314['length'];
_0x6b9da++)_0x1a828c=_0x1c6314[_0x6b9da],_0x4163a0=_0x1a828c['text'],_0x538b8e=_0x41ec96+_0x2d5a6a,_0x4dc964=_0x4665ac['measureText'](_0x4163a0)['width'],_0x4665ac['fillStyle']=_0x1a828c['fill'],_0x4665ac['fillText'](_0x4163a0,_0x538b8e,_0x5f4b53),_0x2d5a6a+=_0x4dc964;

}this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x4665ac['restore']();
this['drawChildren']();
(0x0>_0xbffabc||0x0>_0x2d30b3)&&_0x4665ac['restore']();
0x1!=this['alpha']&&(_0x4665ac['globalAlpha']=0x1);
_0x4665ac['restore']();

}
}else this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.click-btn')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityClickBtn=EntitySprite['extend']({
'name':'click-btn','btnType':0x1,'clickableLayer':null,'setProperties':function(_0x5dafe6){
this['parent'](_0x5dafe6);
this['onStartClick']=new ig['AddSignal'](this);
this['onGoing']=!0x1;
this['inputEnabled']=!0x0;
this['anchor']['setTo'](0.5);

},'changePage':function(_0x49a197){
ig['game']['changePage'](_0x49a197);

},'moreGames':function(){
this['setProperty']();
this['div_layer_name']=this['name']='more-games';
_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();

},'show':function(){
if(this['exists']&&'more-games'==this['name']){
var _0xc54cb2=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0xc54cb2);

}
},'hide':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x4b2b1b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x4b2b1b);

}
},'tweenClick':function(){
csound['sfxPlay']('click');
var _0x1638af=0.9*this['scale']['x'],_0x470488=0.9*this['scale']['y'];
new Tweener(this['scale'])['to']({
'x':_0x1638af,'y':_0x470488
},0.065)['easing'](ig['Tweener']['Easing']['Bounce']['EaseInOut'])['repeat'](0x1)['yoyo'](!0x0)['onComplete'](function(){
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
ig['module']('plugins.addon.game-data')['defines'](function(){
ig['GameData']={
'storyId':0x0,'sceneNo':0x2,'defName':'Harlow','defLastName':'Eeves','totalChapters':0x5,'openAllStage':function(){

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.transition')['defines'](function(){
ig['Transition']=ig['Class']['extend']({
'name':'Transition','isClosed':!0x1,'isRunning':!0x1,'tweenTime':0.3,'init':function(){

},'create':function(){
this['alpha']=0x1;
this['group']=[];
this['isClosed']=!0x0;

},'addSprite':function(_0x5f312c,_0x29b107,_0x2db1c1,_0xc7d2e5,_0x5b38dc){
_0x5f312c=new EntitySprite(_0x5f312c,_0x29b107,_0x5b38dc);
_0x5f312c['setProperties'](_0x2db1c1,_0xc7d2e5);
return _0x5f312c;

},'addZIndex':function(){
for(var _0x2491ce=0x0;
_0x2491ce<this['group']['length'];
_0x2491ce++){
var _0x3c735b=this['group'][_0x2491ce],_0x467020=ig['game']['entities'][ig['game']['entities']['length']-0x1]['zIndex'];
ig['game']['entities']['push'](_0x3c735b);
_0x3c735b['zIndex']=_0x467020+_0x2491ce+0x1;
ig['game']['sortEntitiesDeferred']();

}
},'update':function(){
for(var _0x245faf=0x0;
_0x245faf<this['group']['length'];
_0x245faf++)this['group'][_0x245faf]['update']();

},'draw':function(){
for(var _0x3ac2b5=0x0;
_0x3ac2b5<this['group']['length'];
_0x3ac2b5++)this['group'][_0x3ac2b5]['draw']();
_0x3ac2b5=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x3ac2b5,'black',this['alpha']);

},'close':function(_0xbdaa0b){
!this['isRunning']&&!this['isClosed']&&(curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x0),this['isRunning']=!0x0,this['stateIdx']=_0xbdaa0b,new Tweener(this)['to']({
'alpha':0x1
},this['tweenTime'])['onComplete'](function(){
this['isRunning']=!0x1;
this['isClosed']=!0x0;
ig['game']['director']['loadLevel'](this['stateIdx']);

}['bind'](this))['start']());

},'open':function(){
!this['isRunning']&&this['isClosed']&&(this['isRunning']=!0x0,new Tweener(this)['to']({
'alpha':0x0
},this['tweenTime'])['onComplete'](function(){
this['isClosed']=this['isRunning']=!0x1;
curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x1);

}['bind'](this))['start']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.state-addon')['requires']('impact.game','plugins.addon.custom-storage','plugins.addon.random-generator','plugins.addon.math-collection','plugins.addon.custom-debug','plugins.addon.time-event','plugins.addon.geometry','plugins.addon.world','plugins.addon.asset-reader','plugins.addon.call-asset','plugins.addon.sprite-animation','game.entities.addon.custom-entity','plugins.addon.custom-image','plugins.addon.raw-image','game.entities.addon.sprite','game.entities.addon.group','plugins.addon.add-image','game.entities.addon.custom-text','game.entities.addon.manual-draw-entity','game.entities.addon.advanced-custom-text','game.entities.objects.click-btn','plugins.addon.game-data','plugins.addon.transition')['defines'](function(){
ig['Game']['inject']({
'groups':[],'addOnReady':!0x1,'useResponsive':!0x0,'anchorType':'default','isPortrait':!0x1,'lastSystemSize':{
'x':0x0,'y':0x0
},'prepareGame':function(){
this['addOnReady']=!0x1;
this['gw']=ig['system']['width'];
this['gh']=ig['system']['height'];
this['useResponsive']&&(this['gw']=ig['responsive']['originalWidth'],this['gh']=ig['responsive']['originalHeight']);
this['centerX']=this['gw']/0x2;
this['centerY']=this['gh']/0x2;
this['rnd']=new ig['RandomGenerator']([(Date['now']()*Math['random']())['toString']()]);
this['math']=new ig['MathCollection']();
this['customTime']=new ig['CustomTime']();
this['transition']=new ig['Transition']();
this['transition']['create']();
this['geomDebug']=new ig['CustomDebug']();
this['geom']=new ig['Geometry']();
this['isPortrait']=ig['system']['width']<ig['system']['height'];
this['lastSystemSize']['x']=ig['system']['width'];
this['lastSystemSize']['y']=ig['system']['height'];

},'loadLevel':function(_0x4ecd1a){
ig['game']['addOnReady']=!0x1;
this['parent'](_0x4ecd1a);

},'disableBtns':function(){
for(var _0x5ac515=0x0;
_0x5ac515<ig['game']['entities']['length'];
_0x5ac515++)ig['game']['entities'][_0x5ac515]['inputEnabled']=!0x1;
_SETTINGS['MoreGames']['Enabled']&&curState()['moreBtn']&&curState()['moreBtn']['exists']&&curState()['moreBtn']['hide']();

},'updateGroups':function(){
for(var _0x41d4d6=0x0;
_0x41d4d6<this['groups']['length'];
_0x41d4d6++)this['groups'][_0x41d4d6]['update']();

},'drawGroups':function(){
for(var _0x2682c0=0x0;
_0x2682c0<this['groups']['length'];
_0x2682c0++)this['groups'][_0x2682c0]['draw']();

},'update':function(){
if(ig['game']['addOnReady']){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['customTime']&&this['customTime']['update']();
this['updateGroups']();
this['transition']&&this['transition']['update']();
this['checkEntities']();
for(var _0x47e920=0x0;
_0x47e920<this['_deferredKill']['length'];
_0x47e920++)this['_deferredKill'][_0x47e920]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x47e920]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x440b26 in this['backgroundAnims']){
var _0x47e920=this['backgroundAnims'][_0x440b26],_0x120fa1;
for(_0x120fa1 in _0x47e920)_0x47e920[_0x120fa1]['update']();

}
}else this['parent']();
if(this['useResponsive']&&(this['lastSystemSize']['x']!=ig['system']['width']||this['lastSystemSize']['y']!=ig['system']['height'])){
this['isPortrait']=ig['system']['width']<ig['system']['height'];
this['lastSystemSize']['x']=ig['system']['width'];
this['lastSystemSize']['y']=ig['system']['height'];
for(_0x120fa1=0x0;
_0x120fa1<this['entities']['length'];
_0x120fa1++)_0x440b26=this['entities'][_0x120fa1],'function'==typeof _0x440b26['changeOnOrientationChange']&&_0x440b26['changeOnOrientationChange']();

}
},'draw':function(){
if(ig['game']['addOnReady']){
ig['system']['context']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x2d4768;
for(_0x2d4768=0x0;
_0x2d4768<this['backgroundMaps']['length'];
_0x2d4768++){
var _0xb3d1dc=this['backgroundMaps'][_0x2d4768];
if(_0xb3d1dc['foreground'])break;
_0xb3d1dc['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0xb3d1dc['draw']();

}this['drawGroups']();
this['transition']&&this['transition']['draw']();
for(_0x2d4768;
_0x2d4768<this['backgroundMaps']['length'];
_0x2d4768++)_0xb3d1dc=this['backgroundMaps'][_0x2d4768],_0xb3d1dc['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xb3d1dc['draw']();

}else this['parent']();

},'parentPos':function(_0xfc01f){
for(var _0x57473a={
'x':0x0,'y':0x0
},_0x2a771b=!0x1;
!_0x2a771b;
)_0x57473a=this['countPos'](_0xfc01f,_0x57473a),_0xfc01f['groupParent']?_0xfc01f=_0xfc01f['groupParent']:_0x2a771b=!0x0;
return _0x57473a;

},'countPos':function(_0x4f69cf,_0x49585d){
_0x49585d['x']+=_0x4f69cf['x'];
_0x49585d['y']+=_0x4f69cf['y'];
return _0x49585d;

},'checkVisibility':function(_0x1e9fa0){
var _0x2bb828=!0x0;
if(_0x1e9fa0['visible'])for(var _0x15a6fa=!0x1;
!_0x15a6fa;
)_0x1e9fa0['groupParent']?(_0x1e9fa0=_0x1e9fa0['groupParent'],_0x1e9fa0['visible']||_0x1e9fa0['forseenVisible']||(_0x2bb828=!0x1)):_0x15a6fa=!0x0;
else _0x1e9fa0['forseenVisible']||(_0x2bb828=!0x1);
return _0x2bb828;

},'checkZIndexGroups':function(){
for(var _0xcc8638=this['tempZIndex']=0x0;
_0xcc8638<this['groups']['length'];
_0xcc8638++){
var _0x31c4f8=this['groups'][_0xcc8638];
_0x31c4f8['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x31c4f8['children']&&0x0<_0x31c4f8['children']['length']&&this['checkZIndexChildren'](_0x31c4f8);

}this['sortEntitiesDeferred']();

},'checkZIndexChildren':function(_0x178f41){
_0x178f41=_0x178f41['children'];
for(var _0x5c5f3c=0x0;
_0x5c5f3c<_0x178f41['length'];
_0x5c5f3c++){
var _0x730083=_0x178f41[_0x5c5f3c];
_0x730083['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x730083['children']&&0x0<_0x730083['children']['length']&&this['checkZIndexChildren'](_0x730083);

}
},'generateFrameNames':function(_0x4ca831,_0x1b6347,_0x38c207){
_0x38c207=_0x38c207?_0x38c207:[];
for(var _0x3c0a9f=[];
_0x4ca831<=_0x1b6347;
_0x4ca831++)0x0<=_0x38c207['indexOf'](_0x4ca831)||_0x3c0a9f['push'](_0x4ca831);
return _0x3c0a9f;

},'addGroup':function(_0x374606,_0x3e6c51,_0x5f4a0b,_0x5e4899){
_0x5e4899=_0x5e4899?_0x5e4899:EntityGroup;
return ig['game']['spawnEntity'](_0x5e4899,_0x374606,_0x3e6c51,_0x5f4a0b);

},'addText':function(_0x2d1ce4,_0x1b1afb,_0xde17f7,_0x4a6a4d,_0x548dd4,_0x105064,_0xbdd8d4){
_0xbdd8d4=_0xbdd8d4?_0xbdd8d4:EntityCustomText;
_0x2d1ce4=ig['game']['spawnEntity'](_0xbdd8d4,_0x2d1ce4,_0x1b1afb,_0x105064);
_0x2d1ce4['inputProperty'](_0xde17f7,_0x4a6a4d,_0x548dd4);
return _0x2d1ce4;

},'changePage':function(_0x5e235b){
ig['game']['disableBtns']();
var _0x14978b=isNaN(_0x5e235b)?ig['game']['director']['levels']['indexOf'](_0x5e235b):_0x5e235b;
this['transition']?ig['game']['transition']['close'](_0x14978b):ig['game']['director']['jumpTo'](_0x5e235b);

},'decideHHMMSS':function(_0x1e2b0b){
_0x1e2b0b=this['countSec'](_0x1e2b0b);
var _0x225ca0=parseInt(_0x1e2b0b/0xe10),_0x2a0cbe=_0x1e2b0b-0xe10*_0x225ca0;
_0x1e2b0b=parseInt(_0x2a0cbe/0x3c);
var _0x2a0cbe=parseInt(_0x2a0cbe-0x3c*_0x1e2b0b),_0x2e0106=_0x225ca0+'';
0xa>_0x225ca0&&(_0x2e0106='0'+_0x225ca0);
_0x225ca0=_0x1e2b0b+'';
0xa>_0x1e2b0b&&(_0x225ca0='0'+_0x1e2b0b);
_0x1e2b0b=_0x2a0cbe+'';
0xa>_0x2a0cbe&&(_0x1e2b0b='0'+_0x2a0cbe);
return{
'h':_0x2e0106,'m':_0x225ca0,'s':_0x1e2b0b
};

},'countMin':function(_0x479e02){
_0x479e02=this['countSec'](_0x479e02);
var _0xa4be6f=parseInt(_0x479e02/0x3c);
_0x479e02=parseInt(_0x479e02-0x3c*_0xa4be6f);
var _0x3e100e=_0xa4be6f+'';
0xa>_0xa4be6f&&(_0x3e100e='0'+_0xa4be6f);
_0xa4be6f=_0x479e02+'';
0xa>_0x479e02&&(_0xa4be6f='0'+_0x479e02);
return _0x3e100e+':'+_0xa4be6f;

},'countSec':function(_0x5260dd){
var _0x4aebf7=Math['floor'](_0x5260dd),_0x4499d9=_0x4aebf7;
0x0<_0x4aebf7?0x0<_0x5260dd%_0x4aebf7&&(_0x4499d9=_0x4aebf7+0x1):_0x4499d9=_0x5260dd>_0x4aebf7?_0x4499d9+0x1:0x0;
return _0x4499d9;

},'writeThousands':function(_0x47597c){
var _0x302326=_0x47597c+'';
if(0x3e8<=_0x47597c){
_0x47597c=0x0;
for(var _0x357145=_0x302326,_0x302326='',_0x4e4eaa=_0x357145['length']-0x1;
0x0<=_0x4e4eaa;
_0x4e4eaa--){
var _0x523dd4=_0x357145[_0x4e4eaa];
0x0==_0x47597c%0x3&&_0x4e4eaa<_0x357145['length']-0x1&&(_0x523dd4+=',',_0x47597c=0x0);
_0x302326=_0x523dd4+_0x302326;
_0x47597c++;

}
}return _0x302326;

},'upperCase':function(_0x4fdc45){
return _0x4fdc45[0x0]['toUpperCase']()+_0x4fdc45['slice'](0x1);

}
});

});
var fontReady=!0x1,fonts={
'font1':'soccer','font2':'ds-digit'
},_t=function(_0x460f79){
for(var _0x4c32c4=_0x460f79,_0x1f962c=0x1;
_0x1f962c<arguments['length'];
_0x1f962c++)for(var _0x4ced59=!0x1;
!_0x4ced59;
){
var _0xbd40d5=_0x4c32c4['replace']('%'+_0x1f962c,arguments[_0x1f962c]);
_0xbd40d5!=_0x4c32c4?_0x4c32c4=_0xbd40d5:_0x4ced59=!0x0;

}return _0x4c32c4;

},curState=function(){
return ig['game']['controller'];

},csound={
'sfxPlay':function(_0x55d998){
try{
return ig['soundHandler']['sfxPlayer']['play'](_0x55d998);

}catch(_0x459671){

}
},'sfxStop':function(_0x22567e){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x22567e]['stop']();

},'sfxIsPlaying':function(_0xec9a23){
return ig['soundHandler']['sfxPlayer']['soundList'][_0xec9a23]['playing']();

},'sfxVol':function(_0x949fdd,_0x25d495){
ig['soundHandler']['sfxPlayer']['soundList'][_0x949fdd]['volume'](_0x25d495);

}
},stringToFunction=function(_0x1878ca){
_0x1878ca=_0x1878ca['split']('.');
for(var _0x27f6cf=window||this,_0x4e73eb=0x0,_0x137fc5=_0x1878ca['length'];
_0x4e73eb<_0x137fc5;
_0x4e73eb++)_0x27f6cf=_0x27f6cf[_0x1878ca[_0x4e73eb]];
if('function'!==typeof _0x27f6cf)throw Error('function\x20not\x20found');
return _0x27f6cf;

},jsonCache={

},imgCache={

},imageCache={

},passSplash=!0x1,LZString=function(){
function _0x5c3b06(_0x24e91a,_0x25c540){
if(!_0x334309[_0x24e91a]){
_0x334309[_0x24e91a]={

};
for(var _0x2a2154=0x0;
_0x2a2154<_0x24e91a['length'];
_0x2a2154++)_0x334309[_0x24e91a][_0x24e91a['charAt'](_0x2a2154)]=_0x2a2154;

}return _0x334309[_0x24e91a][_0x25c540];

}var _0x23ebeb=String['fromCharCode'],_0x334309={

},_0x394410={
'compressToBase64':function(_0x53e292){
if(null==_0x53e292)return'';
_0x53e292=_0x394410['_compress'](_0x53e292,0x6,function(_0xe0675){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='['charAt'](_0xe0675);

});
switch(_0x53e292['length']%0x4){
default:case 0x0:return _0x53e292;
case 0x1:return _0x53e292+'===';
case 0x2:return _0x53e292+'==';
case 0x3:return _0x53e292+'=';

}
},'decompressFromBase64':function(_0x30be7b){
return null==_0x30be7b?'':''==_0x30be7b?null:_0x394410['_decompress'](_0x30be7b['length'],0x20,function(_0x33e691){
return _0x5c3b06('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=',_0x30be7b['charAt'](_0x33e691));

});

},'compressToUTF16':function(_0xdec981){
return null==_0xdec981?'':_0x394410['_compress'](_0xdec981,0xf,function(_0x25159b){
return _0x23ebeb(_0x25159b+0x20);

})+'\x20';

},'decompressFromUTF16':function(_0x53e945){
return null==_0x53e945?'':''==_0x53e945?null:_0x394410['_decompress'](_0x53e945['length'],0x4000,function(_0x2fab81){
return _0x53e945['charCodeAt'](_0x2fab81)-0x20;

});

},'compressToUint8Array':function(_0x1f691d){
_0x1f691d=_0x394410['compress'](_0x1f691d);
for(var _0x2de7ff=new Uint8Array(0x2*_0x1f691d['length']),_0x5e73f4=0x0,_0x5425f7=_0x1f691d['length'];
_0x5425f7>_0x5e73f4;
_0x5e73f4++){
var _0x53d3c6=_0x1f691d['charCodeAt'](_0x5e73f4);
_0x2de7ff[0x2*_0x5e73f4]=_0x53d3c6>>>0x8;
_0x2de7ff[0x2*_0x5e73f4+0x1]=_0x53d3c6%0x100;

}return _0x2de7ff;

},'decompressFromUint8Array':function(_0x376952){
if(null===_0x376952||void 0x0===_0x376952)return _0x394410['decompress'](_0x376952);
for(var _0x880d85=Array(_0x376952['length']/0x2),_0x4f8516=0x0,_0x2e4795=_0x880d85['length'];
_0x2e4795>_0x4f8516;
_0x4f8516++)_0x880d85[_0x4f8516]=0x100*_0x376952[0x2*_0x4f8516]+_0x376952[0x2*_0x4f8516+0x1];
var _0x4d82d5=[];
return _0x880d85['forEach'](function(_0x5afdf9){
_0x4d82d5['push'](_0x23ebeb(_0x5afdf9));

}),_0x394410['decompress'](_0x4d82d5['join'](''));

},'compressToEncodedURIComponent':function(_0x5d499d){
return null==_0x5d499d?'':_0x394410['_compress'](_0x5d499d,0x6,function(_0x2aaa9d){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$'['charAt'](_0x2aaa9d);

});

},'decompressFromEncodedURIComponent':function(_0x41ac86){
return null==_0x41ac86?'':''==_0x41ac86?null:(_0x41ac86=_0x41ac86['replace'](/ /g,'+'),_0x394410['_decompress'](_0x41ac86['length'],0x20,function(_0x2e2bea){
return _0x5c3b06('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$',_0x41ac86['charAt'](_0x2e2bea));

}));

},'compress':function(_0x130b5e){
return _0x394410['_compress'](_0x130b5e,0x10,function(_0x1dd09c){
return _0x23ebeb(_0x1dd09c);

});

},'_compress':function(_0x1daabb,_0x1847ef,_0x3429d6){
if(null==_0x1daabb)return'';
var _0x2c1697,_0x519139,_0x4e961a,_0xde08a9={

},_0x2c9525={

},_0x2075af='',_0x20236f='',_0x1552e0='',_0x5d8074=0x2,_0x1bb816=0x3,_0x317af0=0x2,_0x5bdf28=[],_0xfae0ec=0x0,_0x1b8954=0x0;
for(_0x4e961a=0x0;
_0x4e961a<_0x1daabb['length'];
_0x4e961a+=0x1)if(_0x2075af=_0x1daabb['charAt'](_0x4e961a),Object['prototype']['hasOwnProperty']['call'](_0xde08a9,_0x2075af)||(_0xde08a9[_0x2075af]=_0x1bb816++,_0x2c9525[_0x2075af]=!0x0),_0x20236f=_0x1552e0+_0x2075af,Object['prototype']['hasOwnProperty']['call'](_0xde08a9,_0x20236f))_0x1552e0=_0x20236f;
else{
if(Object['prototype']['hasOwnProperty']['call'](_0x2c9525,_0x1552e0)){
if(0x100>_0x1552e0['charCodeAt'](0x0)){
for(_0x2c1697=0x0;
_0x317af0>_0x2c1697;
_0x2c1697++)_0xfae0ec<<=0x1,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++;
_0x519139=_0x1552e0['charCodeAt'](0x0);
for(_0x2c1697=0x0;
0x8>_0x2c1697;
_0x2c1697++)_0xfae0ec=_0xfae0ec<<0x1|0x1&_0x519139,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++,_0x519139>>=0x1;

}else{
_0x519139=0x1;
for(_0x2c1697=0x0;
_0x317af0>_0x2c1697;
_0x2c1697++)_0xfae0ec=_0xfae0ec<<0x1|_0x519139,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++,_0x519139=0x0;
_0x519139=_0x1552e0['charCodeAt'](0x0);
for(_0x2c1697=0x0;
0x10>_0x2c1697;
_0x2c1697++)_0xfae0ec=_0xfae0ec<<0x1|0x1&_0x519139,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++,_0x519139>>=0x1;

}_0x5d8074--;
0x0==_0x5d8074&&(_0x5d8074=Math['pow'](0x2,_0x317af0),_0x317af0++);
delete _0x2c9525[_0x1552e0];

}else{
_0x519139=_0xde08a9[_0x1552e0];
for(_0x2c1697=0x0;
_0x317af0>_0x2c1697;
_0x2c1697++)_0xfae0ec=_0xfae0ec<<0x1|0x1&_0x519139,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++,_0x519139>>=0x1;

}_0x5d8074--;
0x0==_0x5d8074&&(_0x5d8074=Math['pow'](0x2,_0x317af0),_0x317af0++);
_0xde08a9[_0x20236f]=_0x1bb816++;
_0x1552e0=String(_0x2075af);

}if(''!==_0x1552e0){
if(Object['prototype']['hasOwnProperty']['call'](_0x2c9525,_0x1552e0)){
if(0x100>_0x1552e0['charCodeAt'](0x0)){
for(_0x2c1697=0x0;
_0x317af0>_0x2c1697;
_0x2c1697++)_0xfae0ec<<=0x1,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++;
_0x519139=_0x1552e0['charCodeAt'](0x0);
for(_0x2c1697=0x0;
0x8>_0x2c1697;
_0x2c1697++)_0xfae0ec=_0xfae0ec<<0x1|0x1&_0x519139,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++,_0x519139>>=0x1;

}else{
_0x519139=0x1;
for(_0x2c1697=0x0;
_0x317af0>_0x2c1697;
_0x2c1697++)_0xfae0ec=_0xfae0ec<<0x1|_0x519139,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++,_0x519139=0x0;
_0x519139=_0x1552e0['charCodeAt'](0x0);
for(_0x2c1697=0x0;
0x10>_0x2c1697;
_0x2c1697++)_0xfae0ec=_0xfae0ec<<0x1|0x1&_0x519139,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++,_0x519139>>=0x1;

}_0x5d8074--;
0x0==_0x5d8074&&(_0x5d8074=Math['pow'](0x2,_0x317af0),_0x317af0++);
delete _0x2c9525[_0x1552e0];

}else{
_0x519139=_0xde08a9[_0x1552e0];
for(_0x2c1697=0x0;
_0x317af0>_0x2c1697;
_0x2c1697++)_0xfae0ec=_0xfae0ec<<0x1|0x1&_0x519139,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++,_0x519139>>=0x1;

}_0x5d8074--;
0x0==_0x5d8074&&(Math['pow'](0x2,_0x317af0),_0x317af0++);

}_0x519139=0x2;
for(_0x2c1697=0x0;
_0x317af0>_0x2c1697;
_0x2c1697++)_0xfae0ec=_0xfae0ec<<0x1|0x1&_0x519139,_0x1b8954==_0x1847ef-0x1?(_0x1b8954=0x0,_0x5bdf28['push'](_0x3429d6(_0xfae0ec)),_0xfae0ec=0x0):_0x1b8954++,_0x519139>>=0x1;
for(;
){
if(_0xfae0ec<<=0x1,_0x1b8954==_0x1847ef-0x1){
_0x5bdf28['push'](_0x3429d6(_0xfae0ec));
break;

}_0x1b8954++;

}return _0x5bdf28['join']('');

},'decompress':function(_0x2e3bcd){
return null==_0x2e3bcd?'':''==_0x2e3bcd?null:_0x394410['_decompress'](_0x2e3bcd['length'],0x8000,function(_0x1e5cff){
return _0x2e3bcd['charCodeAt'](_0x1e5cff);

});

},'_decompress':function(_0x838d2e,_0x2bb2b3,_0x5a9326){
var _0x5202fa,_0x248bdf,_0x3ba8c9,_0x40dc7c,_0x4cea44,_0x31f004,_0x119bba=[],_0x572683=0x4,_0x95032=0x4,_0x3623df=0x3,_0x4b1f11=[],_0x58d453=_0x5a9326(0x0),_0x3dcbbd=_0x2bb2b3,_0x4ef324=0x1;
for(_0x5202fa=0x0;
0x3>_0x5202fa;
_0x5202fa+=0x1)_0x119bba[_0x5202fa]=_0x5202fa;
_0x248bdf=0x0;
_0x40dc7c=Math['pow'](0x2,0x2);
for(_0x4cea44=0x1;
_0x4cea44!=_0x40dc7c;
)_0x3ba8c9=_0x58d453&_0x3dcbbd,_0x3dcbbd>>=0x1,0x0==_0x3dcbbd&&(_0x3dcbbd=_0x2bb2b3,_0x58d453=_0x5a9326(_0x4ef324++)),_0x248bdf|=(0x0<_0x3ba8c9?0x1:0x0)*_0x4cea44,_0x4cea44<<=0x1;
switch(_0x248bdf){
case 0x0:_0x248bdf=0x0;
_0x40dc7c=Math['pow'](0x2,0x8);
for(_0x4cea44=0x1;
_0x4cea44!=_0x40dc7c;
)_0x3ba8c9=_0x58d453&_0x3dcbbd,_0x3dcbbd>>=0x1,0x0==_0x3dcbbd&&(_0x3dcbbd=_0x2bb2b3,_0x58d453=_0x5a9326(_0x4ef324++)),_0x248bdf|=(0x0<_0x3ba8c9?0x1:0x0)*_0x4cea44,_0x4cea44<<=0x1;
_0x31f004=_0x23ebeb(_0x248bdf);
break;
case 0x1:_0x248bdf=0x0;
_0x40dc7c=Math['pow'](0x2,0x10);
for(_0x4cea44=0x1;
_0x4cea44!=_0x40dc7c;
)_0x3ba8c9=_0x58d453&_0x3dcbbd,_0x3dcbbd>>=0x1,0x0==_0x3dcbbd&&(_0x3dcbbd=_0x2bb2b3,_0x58d453=_0x5a9326(_0x4ef324++)),_0x248bdf|=(0x0<_0x3ba8c9?0x1:0x0)*_0x4cea44,_0x4cea44<<=0x1;
_0x31f004=_0x23ebeb(_0x248bdf);
break;
case 0x2:return'';

}_0x5202fa=_0x119bba[0x3]=_0x31f004;
for(_0x4b1f11['push'](_0x31f004);
){
if(_0x4ef324>_0x838d2e)return'';
_0x248bdf=0x0;
_0x40dc7c=Math['pow'](0x2,_0x3623df);
for(_0x4cea44=0x1;
_0x4cea44!=_0x40dc7c;
)_0x3ba8c9=_0x58d453&_0x3dcbbd,_0x3dcbbd>>=0x1,0x0==_0x3dcbbd&&(_0x3dcbbd=_0x2bb2b3,_0x58d453=_0x5a9326(_0x4ef324++)),_0x248bdf|=(0x0<_0x3ba8c9?0x1:0x0)*_0x4cea44,_0x4cea44<<=0x1;
switch(_0x31f004=_0x248bdf){
case 0x0:_0x248bdf=0x0;
_0x40dc7c=Math['pow'](0x2,0x8);
for(_0x4cea44=0x1;
_0x4cea44!=_0x40dc7c;
)_0x3ba8c9=_0x58d453&_0x3dcbbd,_0x3dcbbd>>=0x1,0x0==_0x3dcbbd&&(_0x3dcbbd=_0x2bb2b3,_0x58d453=_0x5a9326(_0x4ef324++)),_0x248bdf|=(0x0<_0x3ba8c9?0x1:0x0)*_0x4cea44,_0x4cea44<<=0x1;
_0x119bba[_0x95032++]=_0x23ebeb(_0x248bdf);
_0x31f004=_0x95032-0x1;
_0x572683--;
break;
case 0x1:_0x248bdf=0x0;
_0x40dc7c=Math['pow'](0x2,0x10);
for(_0x4cea44=0x1;
_0x4cea44!=_0x40dc7c;
)_0x3ba8c9=_0x58d453&_0x3dcbbd,_0x3dcbbd>>=0x1,0x0==_0x3dcbbd&&(_0x3dcbbd=_0x2bb2b3,_0x58d453=_0x5a9326(_0x4ef324++)),_0x248bdf|=(0x0<_0x3ba8c9?0x1:0x0)*_0x4cea44,_0x4cea44<<=0x1;
_0x119bba[_0x95032++]=_0x23ebeb(_0x248bdf);
_0x31f004=_0x95032-0x1;
_0x572683--;
break;
case 0x2:return _0x4b1f11['join']('');

}if(0x0==_0x572683&&(_0x572683=Math['pow'](0x2,_0x3623df),_0x3623df++),_0x119bba[_0x31f004])_0x248bdf=_0x119bba[_0x31f004];
else{
if(_0x31f004!==_0x95032)return null;
_0x248bdf=_0x5202fa+_0x5202fa['charAt'](0x0);

}_0x4b1f11['push'](_0x248bdf);
_0x119bba[_0x95032++]=_0x5202fa+_0x248bdf['charAt'](0x0);
_0x572683--;
_0x5202fa=_0x248bdf;
0x0==_0x572683&&(_0x572683=Math['pow'](0x2,_0x3623df),_0x3623df++);

}
}
};
return _0x394410;

}();
'function'==typeof define&&define['amd']?define(function(){
return LZString;

}):'undefined'!=typeof module&&null!=module&&(module['exports']=LZString);
var FontDetect=function(){
function _0x9ceaa8(){
if(!_0x105ad3){
_0x105ad3=!0x0;
var _0x137994=document['body'],_0x4f98d7=document['body']['firstChild'],_0x39841a=document['createElement']('div');
_0x39841a['id']='fontdetectHelper';
_0x5b65e9=document['createElement']('span');
_0x5b65e9['innerText']='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
_0x39841a['appendChild'](_0x5b65e9);
_0x137994['insertBefore'](_0x39841a,_0x4f98d7);
_0x39841a['style']['position']='absolute';
_0x39841a['style']['visibility']='hidden';
_0x39841a['style']['top']='-200px';
_0x39841a['style']['left']='-100000px';
_0x39841a['style']['width']='100000px';
_0x39841a['style']['height']='200px';
_0x39841a['style']['fontSize']='100px';

}
}var _0x105ad3=!0x1,_0x159352=['serif','sans-serif','monospace','cursive','fantasy'],_0x5b65e9=null;
return{
'onFontLoaded':function(_0x1b05f3,_0x2cd7f2,_0x33ca18,_0x5b6684){
if(_0x1b05f3){
var _0x1b6657=_0x5b6684&&_0x5b6684['msInterval']?_0x5b6684['msInterval']:0x64,_0x1d47b5=_0x5b6684&&_0x5b6684['msTimeout']?_0x5b6684['msTimeout']:0x7d0;
if(_0x2cd7f2||_0x33ca18){
if(_0x105ad3||_0x9ceaa8(),this['isFontLoaded'](_0x1b05f3))return void(_0x2cd7f2&&_0x2cd7f2(_0x1b05f3));
var _0x2d4920=this,_0xfa8c15=new Date()['getTime'](),_0x197941=setInterval(function(){
if(_0x2d4920['isFontLoaded'](_0x1b05f3))return clearInterval(_0x197941),void _0x2cd7f2(_0x1b05f3);
new Date()['getTime']()-_0xfa8c15>_0x1d47b5&&(clearInterval(_0x197941),_0x33ca18&&_0x33ca18(_0x1b05f3));

},_0x1b6657);

}
}
},'isFontLoaded':function(_0xa66f2e){
var _0x332bb1=0x0,_0x5a05e4=0x0;
_0x105ad3||_0x9ceaa8();
for(var _0xb69c12=0x0;
_0xb69c12<_0x159352['length'];
++_0xb69c12){
if(_0x5b65e9['style']['fontFamily']='\x22'+_0xa66f2e+'\x22,'+_0x159352[_0xb69c12],_0x332bb1=_0x5b65e9['offsetWidth'],0x0<_0xb69c12&&_0x332bb1!=_0x5a05e4)return!0x1;
_0x5a05e4=_0x332bb1;

}return!0x0;

},'whichFont':function(_0x5f2d3b){
_0x5f2d3b=(_0x5f2d3b instanceof Element?window['getComputedStyle'](_0x5f2d3b)['getPropertyValue']('font-family'):window['jQuery']?$(_0x5f2d3b)['css']('font-family'):'')['split'](',');
for(var _0x54018b=_0x5f2d3b['shift']();
_0x54018b;
){
for(var _0x54018b=_0x54018b['replace'](/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,'$1'),_0x129956=0x0;
_0x129956<_0x159352['length'];
_0x129956++)if(_0x54018b==_0x159352[_0x129956])return _0x54018b;
if(this['isFontLoaded'](_0x54018b))return _0x54018b;
_0x54018b=_0x5f2d3b['shift']();

}return null;

}
};

}();
ig['baked']=!0x0;
ig['module']('plugins.tweener')['requires']('impact.game','plugins.addon.state-addon')['defines'](function(){
ig['Game']['inject']({
'update':function(){
this['parent']();
for(var _0x41ec9b=0x0;
_0x41ec9b<ig['Tweener']['tweens']['length'];
_0x41ec9b++){
var _0x1d1ec9=ig['Tweener']['tweens'][_0x41ec9b];
_0x1d1ec9['_running']&&_0x1d1ec9['update']();

}
}
});
ig['Tweener']={
'tweens':[],'addTween':function(_0x5e7210){
this['tweens']['push'](_0x5e7210);

},'clearTweens':function(){
this['tweens']=[];

},'removeTween':function(_0x572100){
_0x572100=this['tweens']['indexOf'](_0x572100);
this['tweens']['splice'](_0x572100,0x1);

},'pause':function(){
for(var _0x231a2d=0x0;
_0x231a2d<this['tweens']['length'];
_0x231a2d++)this['tweens'][_0x231a2d]['pause']();

},'resume':function(){
for(var _0x337854=0x0;
_0x337854<this['tweens']['length'];
_0x337854++)this['tweens'][_0x337854]['resume']();

},'Easing':{
'Linear':{
'EaseNone':function(_0x4b11db){
return _0x4b11db;

}
},'Quadratic':{
'EaseIn':function(_0xefe576){
return _0xefe576*_0xefe576;

},'EaseOut':function(_0x14acdf){
return-_0x14acdf*(_0x14acdf-0x2);

},'EaseInOut':function(_0x56ecbe){
return 0x1>(_0x56ecbe*=0x2)?0.5*_0x56ecbe*_0x56ecbe:-0.5*(--_0x56ecbe*(_0x56ecbe-0x2)-0x1);

}
},'Cubic':{
'EaseIn':function(_0x2ed138){
return _0x2ed138*_0x2ed138*_0x2ed138;

},'EaseOut':function(_0x264e77){
return--_0x264e77*_0x264e77*_0x264e77+0x1;

},'EaseInOut':function(_0x41218c){
return 0x1>(_0x41218c*=0x2)?0.5*_0x41218c*_0x41218c*_0x41218c:0.5*((_0x41218c-=0x2)*_0x41218c*_0x41218c+0x2);

}
},'Quartic':{
'EaseIn':function(_0x3a255d){
return _0x3a255d*_0x3a255d*_0x3a255d*_0x3a255d;

},'EaseOut':function(_0x122003){
return-(--_0x122003*_0x122003*_0x122003*_0x122003-0x1);

},'EaseInOut':function(_0x3a09e0){
return 0x1>(_0x3a09e0*=0x2)?0.5*_0x3a09e0*_0x3a09e0*_0x3a09e0*_0x3a09e0:-0.5*((_0x3a09e0-=0x2)*_0x3a09e0*_0x3a09e0*_0x3a09e0-0x2);

}
},'Quintic':{
'EaseIn':function(_0x2dbbb3){
return _0x2dbbb3*_0x2dbbb3*_0x2dbbb3*_0x2dbbb3*_0x2dbbb3;

},'EaseOut':function(_0x46accb){
return(_0x46accb-=0x1)*_0x46accb*_0x46accb*_0x46accb*_0x46accb+0x1;

},'EaseInOut':function(_0x2e7a19){
return 0x1>(_0x2e7a19*=0x2)?0.5*_0x2e7a19*_0x2e7a19*_0x2e7a19*_0x2e7a19*_0x2e7a19:0.5*((_0x2e7a19-=0x2)*_0x2e7a19*_0x2e7a19*_0x2e7a19*_0x2e7a19+0x2);

}
},'Sinusoidal':{
'EaseIn':function(_0x5288c3){
return-Math['cos'](_0x5288c3*Math['PI']/0x2)+0x1;

},'EaseOut':function(_0xf5858f){
return Math['sin'](_0xf5858f*Math['PI']/0x2);

},'EaseInOut':function(_0x3297a6){
return-0.5*(Math['cos'](Math['PI']*_0x3297a6)-0x1);

}
},'Exponential':{
'EaseIn':function(_0x409ac8){
return 0x0==_0x409ac8?0x0:Math['pow'](0x2,0xa*(_0x409ac8-0x1));

},'EaseOut':function(_0x1f48c5){
return 0x1==_0x1f48c5?0x1:-Math['pow'](0x2,-0xa*_0x1f48c5)+0x1;

},'EaseInOut':function(_0x418563){
return 0x0==_0x418563?0x0:0x1==_0x418563?0x1:0x1>(_0x418563*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x418563-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x418563-0x1))+0x2);

}
},'Circular':{
'EaseIn':function(_0x5e1c7f){
return-(Math['sqrt'](0x1-_0x5e1c7f*_0x5e1c7f)-0x1);

},'EaseOut':function(_0xc1f24){
return Math['sqrt'](0x1- --_0xc1f24*_0xc1f24);

},'EaseInOut':function(_0x47a6a5){
return 0x1>(_0x47a6a5/=0.5)?-0.5*(Math['sqrt'](0x1-_0x47a6a5*_0x47a6a5)-0x1):0.5*(Math['sqrt'](0x1-(_0x47a6a5-=0x2)*_0x47a6a5)+0x1);

}
},'Elastic':{
'EaseIn':function(_0x527805){
var _0x507fba,_0x16b458=0.1,_0x17df10=0.4;
if(0x0==_0x527805)return 0x0;
if(0x1==_0x527805)return 0x1;
_0x17df10||(_0x17df10=0.3);
!_0x16b458||0x1>_0x16b458?(_0x16b458=0x1,_0x507fba=_0x17df10/0x4):_0x507fba=_0x17df10/(0x2*Math['PI'])*Math['asin'](0x1/_0x16b458);
return-(_0x16b458*Math['pow'](0x2,0xa*(_0x527805-=0x1))*Math['sin'](0x2*(_0x527805-_0x507fba)*Math['PI']/_0x17df10));

},'EaseOut':function(_0x2f9a70){
var _0x4f3614,_0x37d329=0.1,_0x4f616d=0.4;
if(0x0==_0x2f9a70)return 0x0;
if(0x1==_0x2f9a70)return 0x1;
_0x4f616d||(_0x4f616d=0.3);
!_0x37d329||0x1>_0x37d329?(_0x37d329=0x1,_0x4f3614=_0x4f616d/0x4):_0x4f3614=_0x4f616d/(0x2*Math['PI'])*Math['asin'](0x1/_0x37d329);
return _0x37d329*Math['pow'](0x2,-0xa*_0x2f9a70)*Math['sin'](0x2*(_0x2f9a70-_0x4f3614)*Math['PI']/_0x4f616d)+0x1;

},'EaseInOut':function(_0x4adbc6){
var _0xbbe225,_0xb68014=0.1,_0x306398=0.4;
if(0x0==_0x4adbc6)return 0x0;
if(0x1==_0x4adbc6)return 0x1;
_0x306398||(_0x306398=0.3);
!_0xb68014||0x1>_0xb68014?(_0xb68014=0x1,_0xbbe225=_0x306398/0x4):_0xbbe225=_0x306398/(0x2*Math['PI'])*Math['asin'](0x1/_0xb68014);
return 0x1>(_0x4adbc6*=0x2)?-0.5*_0xb68014*Math['pow'](0x2,0xa*(_0x4adbc6-=0x1))*Math['sin'](0x2*(_0x4adbc6-_0xbbe225)*Math['PI']/_0x306398):0.5*_0xb68014*Math['pow'](0x2,-0xa*(_0x4adbc6-=0x1))*Math['sin'](0x2*(_0x4adbc6-_0xbbe225)*Math['PI']/_0x306398)+0x1;

}
},'Back':{
'EaseIn':function(_0x2ecad5){
return _0x2ecad5*_0x2ecad5*(2.70158*_0x2ecad5-1.70158);

},'EaseOut':function(_0xac92b1){
return(_0xac92b1-=0x1)*_0xac92b1*(2.70158*_0xac92b1+1.70158)+0x1;

},'EaseInOut':function(_0x43d9b3){
return 0x1>(_0x43d9b3*=0x2)?0.5*_0x43d9b3*_0x43d9b3*(3.5949095*_0x43d9b3-2.5949095):0.5*((_0x43d9b3-=0x2)*_0x43d9b3*(3.5949095*_0x43d9b3+2.5949095)+0x2);

}
},'Bounce':{
'EaseIn':function(_0x1d15ed){
return 0x1-ig['Tweener']['Easing']['Bounce']['EaseOut'](0x1-_0x1d15ed);

},'EaseOut':function(_0x50a4f0){
return(_0x50a4f0/=0x1)<0x1/2.75?7.5625*_0x50a4f0*_0x50a4f0:_0x50a4f0<0x2/2.75?7.5625*(_0x50a4f0-=1.5/2.75)*_0x50a4f0+0.75:_0x50a4f0<2.5/2.75?7.5625*(_0x50a4f0-=2.25/2.75)*_0x50a4f0+0.9375:7.5625*(_0x50a4f0-=2.625/2.75)*_0x50a4f0+0.984375;

},'EaseInOut':function(_0x10bb11){
return 0.5>_0x10bb11?0.5*ig['Tweener']['Easing']['Bounce']['EaseIn'](0x2*_0x10bb11):0.5*ig['Tweener']['Easing']['Bounce']['EaseOut'](0x2*_0x10bb11-0x1)+0.5;

}
}
},'Loop':{
'Revert':0x1,'Reverse':0x2
}
};
Tweener=ig['Class']['extend']({
'_running':!0x1,'_obj':{

},'_objStart':{

},'_objEnd':{

},'_objDelta':{

},'_props':{

},'_started':!0x1,'_paused':!0x1,'_loopIndex':!0x1,'_elapsed':!0x1,'_timer':!0x1,'_value':0x0,'_startCallbackCalled':!0x1,'_settings':{
'duration':!0x1,'easing':ig['Tweener']['Easing']['Linear']['EaseNone'],'delay':!0x1,'onStart':!0x1,'onComplete':!0x1,'onUpdate':!0x1,'onPause':!0x1,'onResume':!0x1,'loop':ig['Tweener']['Loop']['Revert'],'loopCount':0x0,'chains':[]
},'init':function(_0x2e10b6,_0x1d5ec9,_0xe10040){
this['_obj']=_0x2e10b6;
_0x1d5ec9&&ig['merge'](this['_props'],_0x1d5ec9);
_0xe10040&&ig['merge'](this['_settings'],_0xe10040);

},'start':function(){
ig['Tweener']['addTween'](this);
this['_loopIndex']=this['_settings']['loopCount'];
this['_started']=this['_running']=!0x0;
this['_elapsed']=0x0;
this['_timer']=new ig['Timer']();
this['_value']=0x0;
for(var _0x568f2a in this['_props'])this['_initEnd'](_0x568f2a,this['_props'],this['_objEnd']);
for(var _0x3885f4 in this['_objEnd'])this['_initStart'](_0x3885f4,this['_objEnd'],this['_obj'],this['_objStart']),this['_initDelta'](_0x3885f4,this['_objDelta'],this['_obj'],this['_objEnd']);
this['_settings']['onStart']&&(this['_startCallbackCalled']=!0x0);
return this;

},'_isEmptyArray':function(_0x35c116){
return!(void 0x0!==typeof _0x35c116&&0x0<_0x35c116['length']);

},'_initEnd':function(_0x18fc82,_0xa52a2,_0x35a0f3){
if('object'!==typeof _0xa52a2[_0x18fc82])_0x35a0f3[_0x18fc82]=_0xa52a2[_0x18fc82];
else for(subprop in _0xa52a2[_0x18fc82])_0x35a0f3[_0x18fc82]||(_0x35a0f3[_0x18fc82]={

}),this['_initEnd'](subprop,_0xa52a2[_0x18fc82],_0x35a0f3[_0x18fc82]);

},'_initStart':function(_0x358307,_0x5f3dfd,_0x101c46,_0x351e73){
if('object'!==typeof _0x101c46[_0x358307])'undefined'!==typeof _0x5f3dfd[_0x358307]&&(_0x351e73[_0x358307]=_0x101c46[_0x358307]);
else for(var _0x307f75 in _0x101c46[_0x358307])_0x351e73[_0x358307]||(_0x351e73[_0x358307]={

}),'undefined'!==typeof _0x5f3dfd[_0x358307]&&this['_initStart'](_0x307f75,_0x5f3dfd[_0x358307],_0x101c46[_0x358307],_0x351e73[_0x358307]);

},'_initDelta':function(_0x29b0c9,_0x33b0bc,_0xe26a42,_0x865397){
if('object'!==typeof _0x865397[_0x29b0c9])_0x33b0bc[_0x29b0c9]=_0x865397[_0x29b0c9]-_0xe26a42[_0x29b0c9];
else for(var _0x20e171 in _0x865397[_0x29b0c9])_0x33b0bc[_0x29b0c9]||(_0x33b0bc[_0x29b0c9]={

}),this['_initDelta'](_0x20e171,_0x33b0bc[_0x29b0c9],_0xe26a42[_0x29b0c9],_0x865397[_0x29b0c9]);

},'_propSet':function(_0x23b0be,_0x392e21,_0x2fec88){
if('object'!==typeof _0x392e21[_0x23b0be])_0x2fec88[_0x23b0be]=_0x392e21[_0x23b0be];
else for(var _0x5958a0 in _0x392e21[_0x23b0be])_0x2fec88[_0x23b0be]||(_0x2fec88[_0x23b0be]={

}),this['_propSet'](_0x5958a0,_0x392e21[_0x23b0be],_0x2fec88[_0x23b0be]);

},'_propUpdate':function(_0xe748b5,_0x1e3f82,_0x46f672,_0x3741a4,_0x1efa60){
if('object'!==typeof _0x46f672[_0xe748b5])_0x1e3f82[_0xe748b5]='undefined'!=typeof _0x46f672[_0xe748b5]?_0x46f672[_0xe748b5]+_0x3741a4[_0xe748b5]*_0x1efa60:_0x1e3f82[_0xe748b5];
else for(var _0x12342c in _0x46f672[_0xe748b5])this['_propUpdate'](_0x12342c,_0x1e3f82[_0xe748b5],_0x46f672[_0xe748b5],_0x3741a4[_0xe748b5],_0x1efa60);

},'update':function(){
if(this['_obj']['hasOwnProperty']('exists')&&!this['_obj']['exists'])ig['Tweener']['removeTween'](this);
else{
if(!this['_running'])return!0x1;
if(this['_settings']['delay']){
if(this['_timer']&&this['_timer']['delta']()<this['_settings']['delay'])return;
this['_settings']['delay']=0x0;
this['_timer']['reset']();

}this['_startCallbackCalled']&&(this['_settings']['onStart'](this['_obj'],this['_value']),this['_startCallbackCalled']=!0x1);
var _0x4797a0=(this['_timer']['delta']()+this['_elapsed'])/this['_settings']['duration'],_0x4797a0=0x1<_0x4797a0?0x1:_0x4797a0,_0x37bbdf=this['_settings']['easing'](_0x4797a0);
this['_value']=_0x37bbdf;
for(var _0x137ad4 in this['_objDelta'])this['_propUpdate'](_0x137ad4,this['_obj'],this['_objStart'],this['_objDelta'],_0x37bbdf);
if(this['_settings']['onUpdate'])this['_settings']['onUpdate'](this['_obj'],this['_value']);
if(0x1<=_0x4797a0)if(0x0===this['_loopIndex']||!this['_settings']['loop']){
this['_running']=this['_started']=!0x1;
this['value']=0x0;
if(this['_settings']['onComplete'])this['_settings']['onComplete'](this['_obj'],this['_value']);
if(!this['_isEmptyArray'](this['_settings']['chains']))for(var _0x10e8ae=0x0;
_0x10e8ae<this['_settings']['chains']['length'];
_0x10e8ae++)this['_settings']['chains'][_0x10e8ae]['start']();
ig['Tweener']['removeTween'](this);

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Revert']){
for(var _0x4dacac in this['_objStart'])this['_propSet'](_0x4dacac,this['_objStart'],this['_obj']);
this['_elapsed']=0x0;
this['_timer']['reset']();
-0x1!=this['_loopIndex']&&this['_loopIndex']--;

}else if(this['_settings']['loop']===ig['Tweener']['Loop']['Reverse']){
_0x4797a0={

};
_0x37bbdf={

};
ig['merge'](_0x4797a0,this['_objEnd']);
ig['merge'](_0x37bbdf,this['_objStart']);
ig['merge'](this['_objStart'],_0x4797a0);
ig['merge'](this['_objEnd'],_0x37bbdf);
for(_0x10e8ae in this['_objEnd'])this['_initDelta'](_0x10e8ae,this['_objDelta'],this['_obj'],this['_objEnd']);
this['_elapsed']=0x0;
this['_timer']['reset']();
-0x1!=this['_loopIndex']&&this['_loopIndex']--;

}
}
},'pause':function(){
if(this['_running']&&(this['_running']=!0x1,this['_timer']&&this['_timer']['delta']&&(this['_elapsed']+=this['_timer']['delta']()),this['_settings']['onPause']))this['_settings']['onPause'](this['_obj'],this['_value']);
return this;

},'resume':function(){
if(this['_started']&&!this['_running']&&(this['_running']=!0x0,this['_timer']&&this['_timer']['delta']&&this['_timer']['reset'](),this['_settings']['onResume']))this['_settings']['onResume'](this['_obj'],this['_value']);
return this;

},'stop':function(_0xc61185){
_0xc61185?(this['_loopIndex']=0x0,this['_elapsed']+=this['_settings']['duration'],this['_running']=!0x0,this['update']()):(this['_running']=this['_started']=!0x1,this['value']=0x0,ig['Tweener']['removeTween'](this));
return this;

},'to':function(_0x22fa1c,_0x340a2a){
ig['merge'](this['_props'],_0x22fa1c);
if(null!==_0x340a2a||void 0x0!==_0x340a2a)this['_settings']['duration']=_0x340a2a;
return this;

},'delay':function(_0x770e13){
this['_settings']['delay']=_0x770e13;
return this;

},'speed':function(_0x772aee){
this['_settings']['duration']=_0x772aee;
return this;

},'easing':function(_0x2e281a){
this['_settings']['easing']=_0x2e281a;
return this;

},'yoyo':function(_0x28b237){
this['_settings']['loop']=_0x28b237?ig['Tweener']['Loop']['Reverse']:ig['Tweener']['Loop']['Revert'];
return this;

},'repeat':function(_0x138283){
this['_settings']['loopCount']=_0x138283?_0x138283:0x0;
this['_loopIndex']=this['_settings']['loopCount'];
return this;

},'onStart':function(_0x2a701c){
this['_settings']['onStart']=_0x2a701c;
return this;

},'onUpdate':function(_0x1998ab){
this['_settings']['onUpdate']=_0x1998ab;
return this;

},'onPause':function(_0x1ad063){
this['_settings']['onPause']=_0x1ad063;
return this;

},'onResume':function(_0x1af29c){
this['_settings']['onResume']=_0x1af29c;
return this;

},'onComplete':function(_0x3b2735){
this['_settings']['onComplete']=_0x3b2735;
return this;

},'addChain':function(_0x1befbe){
0x1>this['_settings']['chains']['filter'](function(_0x40cdfc){
return _0x1befbe===_0x40cdfc;

})['length']&&this['_settings']['chains']['push'](_0x1befbe);
return this;

},'removeChain':function(_0x458c21){
_0x458c21=this['_settings']['chains']['indexOf'](_0x458c21);
0x0<=_0x458c21&&this['_settings']['chains']['splice'](_0x458c21,0x1);
return this;

},'setChain':function(_0x52e4ed){
for(var _0x3c98ef=0x0;
_0x3c98ef<_0x52e4ed['length'];
_0x3c98ef++)this['addChain'](_0x52e4ed[_0x3c98ef]);
return this;

},'clearChain':function(){
this['_settings']['chains']=[];
return this;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x4e7a29,_0x4d3449,_0x2547c7){
switch(_0x2547c7){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x4e7a29,_0x4d3449);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x4e7a29,_0x4d3449);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x4e7a29,_0x4d3449);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x4e7a29,_0x4d3449);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x4e7a29,_0x4d3449);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x4e7a29,_0x4d3449);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x4e7a29,_0x4d3449);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x4e7a29,_0x4d3449);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x4e7a29,_0x4d3449);
default:return this['toAnchorDefault'](_0x4e7a29,_0x4d3449);

}
},'toAnchorDefault':function(_0x4f9113,_0x5397ed){
return{
'x':_0x4f9113+(this['width']-this['originalWidth'])/0x2,'y':_0x5397ed+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x237dd0,_0x38ab94){
return{
'x':_0x237dd0+this['halfWidth'],'y':_0x38ab94+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x57ee38,_0x1f094c){
return{
'x':_0x57ee38,'y':_0x1f094c+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x3851b3,_0x20afc4){
return{
'x':_0x3851b3+this['halfWidth'],'y':_0x20afc4
};

},'toAnchorRightMiddle':function(_0x5db23f,_0x3a0986){
return{
'x':_0x5db23f+this['width'],'y':_0x3a0986+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x291b04,_0x19b921){
return{
'x':_0x291b04+this['halfWidth'],'y':_0x19b921+this['height']
};

},'toAnchorTopLeft':function(_0x2b4576,_0xa8bba4){
return{
'x':_0x2b4576,'y':_0xa8bba4
};

},'toAnchorBottomLeft':function(_0x3728ac,_0x546422){
return{
'x':_0x3728ac,'y':_0x546422+this['height']
};

},'toAnchorTopRight':function(_0x48b74b,_0x25d278){
return{
'x':_0x48b74b+this['width'],'y':_0x25d278
};

},'toAnchorBottomRight':function(_0x940a9f,_0x340aa0){
return{
'x':_0x940a9f+this['width'],'y':_0x340aa0+this['height']
};

},'drawScaledImage':function(_0x429b6a,_0x1d1439,_0x40fbe7,_0x43ae26,_0x4bf4cc,_0x5cabc1,_0x3a1f95){
_0x5cabc1||(_0x5cabc1=0x0);
_0x3a1f95||(_0x3a1f95=0x0);
var _0x36353a=ig['system']['context'];
_0x36353a['save']();
_0x36353a['translate'](_0x1d1439,_0x40fbe7);
(0x1!=_0x43ae26||0x1!=_0x4bf4cc)&&_0x36353a['scale'](_0x43ae26,_0x4bf4cc);
_0x429b6a['draw'](-_0x429b6a['width']*_0x5cabc1,-_0x429b6a['height']*_0x3a1f95);
_0x36353a['restore']();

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
var _0x174960=window['innerWidth'],_0x1e6288=window['innerHeight'],_0x3d4808=_0x174960/_0x1e6288,_0x332768=this['originalResolution']['x']/this['originalResolution']['y'],_0xb4c7c9=0x0,_0x51f328=0x0;
this['windowSize']=new Vector2(_0x174960,_0x1e6288);
_0x3d4808<_0x332768?(_0xb4c7c9=this['originalResolution']['x'],_0x51f328=_0xb4c7c9/_0x3d4808,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x51f328/this['originalResolution']['y']):(_0x51f328=this['originalResolution']['y'],_0xb4c7c9=_0x51f328*_0x3d4808,ig['responsive']['scaleX']=_0xb4c7c9/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x174960/_0xb4c7c9,_0x1e6288/_0x51f328);
this['desktop']['actualResolution']=new Vector2(_0xb4c7c9,_0x51f328);
this['mobile']['actualResolution']=new Vector2(_0xb4c7c9,_0x51f328);
this['desktop']['actualSize']=new Vector2(_0x174960,_0x1e6288);
this['mobile']['actualSize']=new Vector2(_0x174960,_0x1e6288);
ig['responsive']['width']=_0xb4c7c9;
ig['responsive']['height']=_0x51f328;
ig['responsive']['halfWidth']=_0xb4c7c9/0x2;
ig['responsive']['halfHeight']=_0x51f328/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x27aae2=0x0;
_0x27aae2<this['coreDivsToResize']['length'];
_0x27aae2++){
var _0x307b91=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x27aae2]),_0x5abbc=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x47837c=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x5abbc&&(_0x5abbc=0x0);
0x0>_0x47837c&&(_0x47837c=0x0);
ig['domHandler']['resizeOffset'](_0x307b91,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5abbc,_0x47837c);

}for(var _0x2e4ce0 in this['adsToResize'])_0x27aae2=ig['domHandler']['getElementById']('#'+_0x2e4ce0),_0x307b91=ig['domHandler']['getElementById']('#'+_0x2e4ce0+'-Box'),_0x5abbc=(window['innerWidth']-this['adsToResize'][_0x2e4ce0]['box-width'])/0x2+'px',_0x47837c=(window['innerHeight']-this['adsToResize'][_0x2e4ce0]['box-height'])/0x2+'px',_0x27aae2&&ig['domHandler']['css'](_0x27aae2,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x307b91&&ig['domHandler']['css'](_0x307b91,{
'left':_0x5abbc,'top':_0x47837c
});
_0x27aae2=ig['domHandler']['getElementById']('#canvas');
_0x307b91=ig['domHandler']['getOffsets'](_0x27aae2);
_0x27aae2=_0x307b91['left'];
_0x307b91=_0x307b91['top'];
_0x5abbc=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2e4ce0 in this['dynamicClickableEntityDivs'])_0x47837c=ig['domHandler']['getElementById']('#'+_0x2e4ce0),ig['domHandler']['css'](_0x47837c,{
'float':'left','position':'absolute','left':Math['floor'](_0x27aae2+this['dynamicClickableEntityDivs'][_0x2e4ce0]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x307b91+this['dynamicClickableEntityDivs'][_0x2e4ce0]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x2e4ce0]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x2e4ce0]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2e4ce0]['font-size']&&ig['domHandler']['css'](_0x47837c,{
'font-size':this['dynamicClickableEntityDivs'][_0x2e4ce0]['font-size']*_0x5abbc+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x5837c1=window['innerWidth'],_0x41f0d4=window['innerHeight'],_0x58d644=_0x5837c1/_0x41f0d4,_0x3347aa=ig['responsive']['originalWidth'],_0x41e4c4=ig['responsive']['originalHeight'],_0x31734e=_0x3347aa/_0x41e4c4,_0x35462e=Math['max'](_0x3347aa,_0x41e4c4);
ig['ua']['mobile']&&(_0x35462e=0x280);
minSize=Math['min'](_0x3347aa,_0x41e4c4);
_0x58d644>_0x31734e?(_0x41f0d4>_0x41e4c4&&(_0x41f0d4=_0x41e4c4),_0x5837c1=Math['floor'](window['innerWidth']/window['innerHeight']*_0x41f0d4),_0x5837c1>_0x35462e&&(_0x5837c1=_0x35462e),_0x41f0d4=Math['floor'](window['innerHeight']/window['innerWidth']*_0x5837c1)):(_0x5837c1>_0x3347aa&&(_0x5837c1=_0x3347aa),_0x41f0d4=Math['floor'](window['innerHeight']/window['innerWidth']*_0x5837c1),_0x41f0d4>_0x35462e&&(_0x41f0d4=_0x35462e),_0x5837c1=Math['floor'](window['innerWidth']/window['innerHeight']*_0x41f0d4));
_0x3347aa=_0x58d644=0x1;
window['innerWidth']>_0x35462e&&(_0x58d644=window['innerWidth']/_0x35462e);
window['innerHeight']>_0x35462e&&(_0x3347aa=window['innerHeight']/_0x35462e);
wgl['system']['engine']['setSize'](_0x5837c1,_0x41f0d4);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x58d644,_0x3347aa));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x35462e&&(ig['gameScene']['zoomFactor']=_0x35462e/minSize);
ig['wglW']=_0x5837c1;
ig['wglH']=_0x41f0d4;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x1cc30e,_0x11b61b,_0xcbc893,_0x4ecf80){
this['r']=_0x1cc30e||0x0;
this['g']=_0x11b61b||0x0;
this['b']=_0xcbc893||0x0;
this['a']=_0x4ecf80||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x4d010b=this['r']['toString'](0x10),_0x489044=this['g']['toString'](0x10),_0xd020c=this['b']['toString'](0x10);
0x2>_0x4d010b['length'];
)_0x4d010b='0'+_0x4d010b;
for(;
0x2>_0x489044['length'];
)_0x489044='0'+_0x489044;
for(;
0x2>_0xd020c['length'];
)_0xd020c='0'+_0xd020c;
return'#'+_0x4d010b+_0x489044+_0xd020c;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x3cef08,_0x3fa9a5,_0x4cb69f){
this['parent'](_0x3cef08,_0x3fa9a5,_0x4cb69f);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x3cef08=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x3fa9a5=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x3cef08['chain'](_0x3fa9a5);
_0x3cef08['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0xbcd5bf){
for(k in dynamicClickableEntityDivs)if(k==_0xbcd5bf)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x18a72e,_0x5d34b6,_0x1382d5){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x18a72e)?(ig['game']['showOverlay']([_0x18a72e]),$('#'+_0x18a72e)['find']('[href]')['attr']('href',_0x5d34b6)):this['createClickableOutboundLayer'](_0x18a72e,_0x5d34b6,'media/graphics/misc/invisible.png',_0x1382d5));

},'createClickableOutboundLayer':function(_0x24f081,_0x1e5008,_0x351d4e,_0x4664e0){
var _0x49ace2=ig['$new']('div');
_0x49ace2['id']=_0x24f081;
document['body']['appendChild'](_0x49ace2);
_0x49ace2=$('#'+_0x49ace2['id']);
_0x49ace2['css']('float','left');
_0x49ace2['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x410dfd=window['innerHeight']/mobileHeight,_0x459753=window['innerWidth']/mobileWidth;
_0x49ace2['css']('left',this['pos']['x']*_0x459753);
_0x49ace2['css']('top',this['pos']['y']*_0x410dfd);
_0x49ace2['css']('width',this['size']['x']*_0x459753);
_0x49ace2['css']('height',this['size']['y']*_0x410dfd);

}else _0x410dfd=w/0x2-destW/0x2,_0x459753=h/0x2-destH/0x2,console['log'](_0x410dfd,_0x459753),_0x49ace2['css']('left',_0x410dfd+this['pos']['x']*multiplier),_0x49ace2['css']('top',_0x459753+this['pos']['y']*multiplier),_0x49ace2['css']('width',this['size']['x']*multiplier),_0x49ace2['css']('height',this['size']['y']*multiplier);
_0x4664e0?_0x49ace2['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1e5008+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x351d4e+'\x27></a>'):_0x49ace2['html']('<a\x20href=\x27'+_0x1e5008+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x351d4e+'\x27></a>');
dynamicClickableEntityDivs[_0x24f081]={

};
dynamicClickableEntityDivs[_0x24f081]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x24f081]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x24f081]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x24f081]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x367eac,_0x4303dc,_0x10ec5c){
this['parent'](_0x367eac,_0x4303dc,_0x10ec5c);
!ig['global']['wm']&&!isNaN(_0x10ec5c['zIndex'])&&(this['zIndex']=_0x10ec5c['zIndex']);
_0x367eac=Math['floor'](0x100*Math['random']());
_0x4303dc=Math['floor'](0x100*Math['random']());
_0x10ec5c=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x367eac+','+_0x10ec5c+','+_0x4303dc+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x49a61b){
this['pos']=new Vector2(_0x49a61b['pos']['x'],_0x49a61b['pos']['y']);
this['size']=new Vector2(_0x49a61b['size']['x'],_0x49a61b['size']['y']);
var _0x3b365d='more-games',_0x582017='www.google.com',_0x543cd6=!0x1;
_0x49a61b['div_layer_name']&&(_0x3b365d=_0x49a61b['div_layer_name']);
_0x49a61b['link']&&(_0x582017=_0x49a61b['link']);
_0x49a61b['newWindow']&&(_0x543cd6=_0x49a61b['newWindow']);
this['createClickableLayer'](_0x3b365d,_0x582017,_0x543cd6);

},'createClickableLayer':function(_0x1dbf9a,_0x5d211d,_0x570eb5){
this['identifier']=_0x1dbf9a;
var _0x1b2fea=ig['domHandler']['getElementById']('#'+_0x1dbf9a);
_0x1b2fea?(ig['domHandler']['show'](_0x1b2fea),ig['domHandler']['attr'](_0x1b2fea,'href',_0x5d211d)):this['createClickableOutboundLayer'](_0x1dbf9a,_0x5d211d,this['invisImagePath'],_0x570eb5);

},'update':function(_0x161440,_0x34cea8,_0x465d66,_0x5266b9){
this['pos']['x']===_0x161440&&this['pos']['y']===_0x34cea8&&this['size']['x']===_0x465d66&&this['size']['y']===_0x5266b9||(this['pos']['x']=_0x161440,this['pos']['y']=_0x34cea8,this['size']['x']=_0x465d66,this['size']['y']=_0x5266b9,this['updateAttr'](),ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x112118,_0x3f2aa5,_0xd21bb7,_0x5690ca){
var _0x168afa=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x168afa,'id',_0x112118);
var _0x170945=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x168afa,'mousedown',function(_0x553e43){
_0x553e43['preventDefault']();

});
_0x5690ca?(ig['domHandler']['attr'](_0x170945,'href',_0x3f2aa5),ig['domHandler']['attr'](_0x170945,'target','_blank')):ig['domHandler']['attr'](_0x170945,'href',_0x3f2aa5);
_0x3f2aa5=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3f2aa5,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x3f2aa5,'src',_0xd21bb7);
ig['domHandler']['addEvent'](_0x168afa,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x170945,_0x3f2aa5);
ig['domHandler']['appendChild'](_0x168afa,_0x170945);
ig['domHandler']['appendToBody'](_0x168afa);
this['updateAttr']();
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x112118]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x112118]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x112118]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x112118]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x112118]['entity_pos_y']=this['pos']['y'];

},'updateAttr':function(){
var _0x4097f2=ig['domHandler']['getElementById']('#'+this['identifier']),_0x1aced8=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x15d27d=ig['domHandler']['getElementById']('#canvas'),_0x2581b7=ig['domHandler']['getOffsets'](_0x15d27d),_0x15d27d=_0x2581b7['left'],_0x2581b7=_0x2581b7['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x15d27d=Math['floor'](_0x15d27d+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2581b7=Math['floor'](_0x2581b7+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x278a10=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1aced8=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x15d27d=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2581b7=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x278a10=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1aced8=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x15d27d=ig['domHandler']['getElementById']('#canvas'),_0x2581b7=ig['domHandler']['getOffsets'](_0x15d27d),_0x15d27d=_0x2581b7['left'],_0x2581b7=_0x2581b7['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x15d27d=Math['floor'](_0x15d27d+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2581b7=Math['floor'](_0x2581b7+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x278a10=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1aced8=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x15d27d=Math['floor'](_0x15d27d+this['pos']['x']*_0x1aced8)+'px',_0x2581b7=Math['floor'](_0x2581b7+this['pos']['y']*_0x1aced8)+'px',_0x278a10=Math['floor'](this['size']['x']*_0x1aced8)+'px',_0x1aced8=Math['floor'](this['size']['y']*_0x1aced8)+'px');
ig['domHandler']['css'](_0x4097f2,{
'float':'left','position':'absolute','left':_0x15d27d,'top':_0x2581b7,'width':_0x278a10,'height':_0x1aced8,'z-index':0x3
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x19a651,_0x597b6a,_0x2e97bb){
this['parent'](_0x19a651,_0x597b6a,_0x2e97bb);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x2e97bb&&_0x2e97bb['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x2e97bb['div_layer_name']?_0x2e97bb['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x44c0f2=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x44c0f2);

},'hide':function(){
var _0x453b86=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x453b86);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x390060,_0x514835,_0x5495df){
this['parent'](_0x390060,_0x514835,_0x5495df);
if(_0x5495df)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x390060=_0x5495df['div_layer_name'],console['log']('settings.centralize:',_0x5495df['centralize']),_0x5495df['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x390060='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x390060,'centralize':centralize
});

}catch(_0x858626){
console['log'](_0x858626);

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
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x351319,_0xbbea41,_0x6045e4){
this['parent'](_0x351319,_0xbbea41,_0x6045e4);
ig['global']['wm']||(this['div_layer_name']=_0x6045e4['div_layer_name']?_0x6045e4['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x4030e4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4030e4&&ig['domHandler']['show'](_0x4030e4);

},'hide':function(){
var _0x5a1b53=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5a1b53&&ig['domHandler']['hide'](_0x5a1b53);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x24244d,_0x491c34,_0x1c6bdf){
this['parent'](_0x24244d,_0x491c34,_0x1c6bdf);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x4b64eb){
console['log'](_0x4b64eb);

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
var _0x2bb719=ig['system']['context'];
_0x2bb719['save']();
var _0x42450c=ig['system']['width']/0x2,_0x43a14d=ig['system']['height']/0x2;
_0x2bb719['translate'](_0x42450c,_0x43a14d);
_0x2bb719['rotate'](this['move']*Math['PI']/0xb4);
_0x2bb719['beginPath']();
_0x2bb719['moveTo'](0x0,0x0);
for(var _0x176a78=0x0,_0x10ee98=0x1;
0x30>=_0x10ee98;
_0x10ee98+=0x1)_0x2bb719['lineTo'](0x0+0x320*Math['cos'](0x2*_0x10ee98*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x10ee98*Math['PI']/0x30)),_0x176a78++,0x2==_0x176a78&&(_0x176a78=0x0,_0x2bb719['lineTo'](0x0,0x0));
_0x2bb719['translate'](-_0x42450c,-_0x43a14d);
_0x42450c=_0x2bb719['createRadialGradient'](_0x42450c,_0x43a14d,0x64,_0x42450c,_0x43a14d,0xfa);
_0x42450c['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x42450c['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x2bb719['fillStyle']=_0x42450c;
_0x2bb719['fill']();
_0x2bb719['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x1b7d40,_0x5d16c9,_0x5500bd){
this['parent'](_0x1b7d40,_0x5d16c9,_0x5500bd);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x275376){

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

}catch(_0x56b338){
console['log'](_0x56b338);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x556d91=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x556d91['addColorStop'](0x0,'#ffed94');
_0x556d91['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x556d91;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x1a1903){
this['objectArray']['push'](_0x1a1903);

},'clickObject':function(_0x5c815a){
this['isFirstPressed']&&'function'==typeof _0x5c815a['clicked']&&(_0x5c815a['clicked'](),this['addToClickedObjectList'](_0x5c815a));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x5c815a['clicking']&&_0x5c815a['clicking']();
this['isReleased']&&'function'==typeof _0x5c815a['released']&&(_0x5c815a['released'](),this['removeFromClickedObjectList'](_0x5c815a));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x2b58fb=null,_0x23b49b=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x23b49b&&(_0x23b49b=this['objectArray'][a]['zIndex'],_0x2b58fb=this['objectArray'][a]);
if(null!=_0x2b58fb)null!=this['hoveringItem']?this['hoveringItem']!=_0x2b58fb&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x2b58fb['over']&&_0x2b58fb['over']()):'function'==typeof _0x2b58fb['over']&&_0x2b58fb['over'](),this['hoveringItem']=_0x2b58fb,this['clickObject'](_0x2b58fb),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x2b58fb=0x0;
_0x2b58fb<this['clickedObjectList']['length'];
_0x2b58fb++)_0x23b49b=this['clickedObjectList'][_0x2b58fb],'function'==typeof _0x23b49b['releasedOutside']&&_0x23b49b['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x50bc13){
this['clickedObjectList']['push'](_0x50bc13);

},'removeFromClickedObjectList':function(_0x2dd900){
for(var _0x5c674f=[],_0x33891c=0x0;
_0x33891c<this['clickedObjectList']['length'];
_0x33891c++){
var _0x42e16b=this['clickedObjectList'][_0x33891c];
_0x42e16b!=_0x2dd900&&_0x5c674f['push'](_0x42e16b);

}this['clickedObjectList']=_0x5c674f;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x23bb78,_0x2dbdd3,_0x382a92){
this['parent'](_0x23bb78,_0x2dbdd3,_0x382a92);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x4369ac,_0x1595e7,_0x327bfd){
this['parent'](_0x4369ac,_0x1595e7,_0x327bfd);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x2a56e2){
for(k in dynamicClickableEntityDivs)if(k==_0x2a56e2)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x19b030,_0x142a58,_0x46cfc4){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x19b030)?(ig['game']['showOverlay']([_0x19b030]),$('#'+_0x19b030)['find']('[href]')['attr']('href',_0x142a58)):this['createClickableOutboundLayer'](_0x19b030,_0x142a58,'media/graphics/misc/invisible.png',_0x46cfc4));

},'createClickableOutboundLayer':function(_0x529bdd,_0x1d90ba,_0x4e77c3,_0x423538){
var _0x387f08=ig['$new']('div');
_0x387f08['id']=_0x529bdd;
document['body']['appendChild'](_0x387f08);
$('#'+_0x387f08['id'])['css']('float','left');
$('#'+_0x387f08['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x387f08['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x387f08['id'])['css']('position','absolute');
var _0x3c9555=w/0x2-destW/0x2,_0x42816b=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x387f08['id'])['css']('left',this['pos']['x']),$('#'+_0x387f08['id'])['css']('top',this['pos']['y'])):($('#'+_0x387f08['id'])['css']('left',_0x3c9555+this['pos']['x']*multiplier),$('#'+_0x387f08['id'])['css']('top',_0x42816b+this['pos']['y']*multiplier));
_0x423538?$('#'+_0x387f08['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1d90ba+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4e77c3+'\x27></a>'):$('#'+_0x387f08['id'])['html']('<a\x20href=\x27'+_0x1d90ba+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4e77c3+'\x27></a>');
dynamicClickableEntityDivs[_0x529bdd]={

};
dynamicClickableEntityDivs[_0x529bdd]['width']=$('#'+_0x387f08['id'])['width']();
dynamicClickableEntityDivs[_0x529bdd]['height']=$('#'+_0x387f08['id'])['height']();
dynamicClickableEntityDivs[_0x529bdd]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x529bdd]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x1e9191=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x1e9191['length'];
i++)_0x1e9191[i]!=this&&(_0x1e9191[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x38d8e5=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x38d8e5['length'];
i++)_0x38d8e5[i]!=this&&(_0x38d8e5[i]['isSelected']=!0x1);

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
},'check':function(_0x369fc5){
_0x369fc5['exists']&&_0x369fc5['inputEnabled']&&ig['game']['checkVisibility'](_0x369fc5)&&!(0x1>_0x369fc5['size']['x']||0x1>_0x369fc5['size']['y'])&&_0x369fc5['alive']&&this['objectArray']['push'](_0x369fc5);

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

},'isReady':!0x1,'init':function(_0x4b991c,_0x66ce98,_0x5df1c9){
this['parent'](_0x4b991c,_0x66ce98,_0x5df1c9);
ig['global']['wm']||(ig['Tweener']['clearTweens'](),ig['game']['tweens']['removeAll'](),this['centerX']=ig['game']['centerX'],this['centerY']=ig['game']['centerY'],this['gw']=ig['game']['gw'],this['gh']=ig['game']['gh'],this['timeEvent']=new ig['TimeEvent'](),ig['game']['addOnReady']=!0x0,ig['game']['groups']=[],this['gBG']=ig['game']['addGroup'](0x0,0x0),this['gCont']=ig['game']['addGroup'](0x0,0x0),this['gFront']=ig['game']['addGroup'](0x0,0x0),this['gPointer']=ig['game']['addGroup'](0x0,0x0),ig['game']['groups']['push'](this['gBG']),ig['game']['groups']['push'](this['gCont']),ig['game']['groups']['push'](this['gFront']),ig['game']['groups']['push'](this['gPointer']),ig['game']['checkZIndexGroups'](),this['gPointer']['add'](this),this['curtainBg']=ig['CallAsset']['addSprite'](this['centerX'],this['centerY'],'grey-bg'),this['curtainBg']['anchor']['setTo'](0.5),this['curtainBg']['inputEnabled']=!0x0,this['curtainBg']['alpha']=0x0,this['gPointer']['add'](this['curtainBg']),ig['game']['controller']=this,ig['game']['pointer']=ig['game']['spawnEntity'](EntityCustomPointer,ig['system']['width']/0x2,ig['system']['height']/0x2),this['gPointer']['add'](ig['game']['pointer']),ig['game']['fps']&&(this['showFps']=ig['game']['addText'](this['gw']-0xa,0xa,'',0x1e,fonts['font1']),this['showFps']['anchor']['setTo'](0x1,0x0),this['showFps']['align']='right',this['showFps']['fill']='white',this['gPointer']['add'](this['showFps'])));

},'createFSBtn':function(){
this['fsBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

},'createSenteceTxt':function(_0x269585){
_0x269585=_0x269585['split']('\x20');
for(var _0x526c72=[],_0x1bffd1=0x0;
_0x1bffd1<_0x269585['length'];
_0x1bffd1++){
var _0x1288c9=_0x269585[_0x1bffd1],_0x1288c9=[_0x1288c9[0x0],_0x1288c9['slice'](0x1)];
_0x526c72['push'](_0x1288c9);

}return _0x526c72;

},'groupTxts':function(_0x44f651,_0x9db8fe,_0x50cca0){
for(var _0x17d149=ig['game']['addGroup'](0x0,0x0),_0x4afe81=[],_0x21263b=0x0;
_0x21263b<_0x44f651['length'];
_0x21263b++){
for(var _0x4cb24=0x0;
_0x4cb24<_0x44f651[_0x21263b]['length'];
_0x4cb24++){
var _0x5ab735=_0x9db8fe[_0x4cb24],_0x5ed7d9=ig['game']['addText'](0x0,0x0,_0x44f651[_0x21263b][_0x4cb24],_0x5ab735,fonts['font1']);
_0x5ed7d9['anchor']['setTo'](0x0,0x1);
_0x5ed7d9['fill']=_0x50cca0;
_0x17d149['add'](_0x5ed7d9);
if(0x0<_0x4afe81['length']){
var _0x547f50=_0x4afe81[_0x4afe81['length']-0x1];
_0x5ed7d9['x']=_0x547f50['x']+_0x547f50['size']['x'];

}_0x4afe81['push'](_0x5ed7d9);

}0x1<_0x44f651['length']&&(_0x5ed7d9=ig['game']['addText'](0x0,0x0,'\x20',_0x5ab735,fonts['font1']),_0x5ed7d9['anchor']['setTo'](0x0,0x1),_0x5ed7d9['fill']=_0x50cca0,_0x17d149['add'](_0x5ed7d9),_0x547f50=_0x4afe81[_0x4afe81['length']-0x1],_0x5ed7d9['x']=_0x547f50['x']+_0x547f50['size']['x'],_0x4afe81['push'](_0x5ed7d9));

}return _0x17d149;

},'createGreyBg':function(){
this['greyBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'white'
});
this['greyBg']['inputEnabled']=!0x0;
this['greyBg']['isResponsive']=!0x1;
this['greyBg']['visible']=!0x1;
this['greyBg']['alpha']=0x0;
this['greyBg']['drawShape']=function(){
this['width']=ig['system']['width'];
this['height']=ig['system']['height'];
var _0xa8a8bf=ig['system']['context'];
_0xa8a8bf['save']();
var _0x155210=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x155210,this['fillColor'],0.5*_0xa8a8bf['globalAlpha']);
_0xa8a8bf['restore']();

}['bind'](this['greyBg']);
this['greyBg']['drawShape']();
this['gFront']['add'](this['greyBg']);

},'update':function(){
this['parent']();
ig['game']['fps']&&this['showFps']['setText'](ig['game']['fps']+'\x20FPS');
this['timeEvent']['update']();
this['isReady']||(this['isReady']=!0x0,this['curtainBg']&&(this['curtainBg']['visible']=!0x1),ig['game']['transition']&&ig['game']['transition']['open']());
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
ig['module']('game.entities.objects.tutorial-box')['requires']('game.entities.addon.group')['defines'](function(){
EntityTutorialBox=EntityGroup['extend']({
'init':function(_0x2f703e,_0x27593e,_0xbb975){
this['parent'](_0x2f703e,_0x27593e,_0xbb975);
this['create']();

},'create':function(){
this['isActive']=this['onGoing']=!0x1;
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'#2649db'
});
this['bg']['anchor']['setTo'](0.5,0x0);
this['bg']['setShape']=function(){
ig['game']['isPortrait']?(this['width']=0x1c7,this['height']=0x28c):(this['width']=0x22e,this['height']=0x1e6);
this['radius']=0xf;

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x4d1f20=ig['system']['context'],_0x3d3892=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x3d3892,this['fillColor'],_0x4d1f20['globalAlpha']);

}['bind'](this['bg']);
this['bg']['setShape']();
this['add'](this['bg']);
this['titleText']=ig['game']['spawnEntity'](EntityGradationText,0x0,0x14,{
'gradationColors':['#f38431','#fbbd40'],'strokeColors':['white','black'],'strokeWidths':[0xa,0x5],'letterSpacing':0x4,'titleText':_STRINGS['Game']['tutorTitle'],'fontType':fonts['font1'],'fontSize':0x46
});
this['titleText']['anchor']['setTo'](0.5,0x0);
this['add'](this['titleText']);
var _0x3f058a=_STRINGS['Game']['tutorD'];
ig['ua']['mobile']&&(_0x3f058a=_STRINGS['Game']['tutorM']);
this['tutorText']=ig['game']['addText'](0x0,0x0,_0x3f058a,0x2f,fonts['font1']);
this['tutorText']['anchor']['setTo'](0.5);
this['tutorText']['wordWrap']=!0x0;
this['tutorText']['strokeThickness']=0x3;
this['tutorText']['align']='center';
this['tutorText']['lineSpacing']=0x5;
this['add'](this['tutorText']);
this['homeBtn']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/ui/homebtn',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](function(){
this['homeBtn']['inputEnabled']=!0x1;

},this);
this['homeBtn']['onClick']['add'](this['disappear'],this);
this['add'](this['homeBtn']);
this['changeOnOrientationChange']();
this['visible']=!0x1;

},'changeOnOrientationChange':function(){
this['bg']['setShape']();
this['tutorText']['y']=0.5*this['bg']['height'];
this['tutorText']['wordWrapWidth']=0.8*this['bg']['width'];
this['homeBtn']['y']=this['bg']['height']-this['titleText']['y']-0.5*this['homeBtn']['size']['y'];
this['y']=this['isActive']?curState()['centerY']-0.5*this['bg']['height']:-this['bg']['height']-0xa-(ig['system']['height']-ig['responsive']['originalHeight'])/0x2;

},'moreBtnSetting':function(){
if(_SETTINGS['MoreGames']['Enabled']){
var _0xb68b=ig['game']['director']['levels']['indexOf'](LevelMainmenu);
ig['game']['director']['currentLevel']==_0xb68b&&(this['isActive']?curState()['moreBtn']['hide']():curState()['moreBtn']['show']());

}
},'appear':function(){
if(!this['onGoing']){
this['visible']=this['isActive']=this['onGoing']=!0x0;
this['moreBtnSetting']();
this['homeBtn']['inputEnabled']=!0x1;
var _0x52493f=curState()['centerY']-0.5*this['bg']['height'];
curState()['greyBg']['visible']=!0x0;
new Tweener(curState()['greyBg'])['to']({
'alpha':0x1
},0.3)['start']();
new Tweener(this)['to']({
'alpha':0x1,'y':_0x52493f
},0.3)['onComplete'](function(){
this['onGoing']=!0x1;
this['homeBtn']['inputEnabled']=!0x0;
this['changeOnOrientationChange']();

}['bind'](this))['start']();

}
},'disappear':function(){
if(!this['onGoing']){
this['onGoing']=!0x0;
this['isActive']=!0x1;
new Tweener(curState()['greyBg'])['to']({
'alpha':0x0
},0.3)['start']();
var _0x4c1563=1.1*-this['bg']['size']['y'];
new Tweener(this)['to']({
'alpha':0x0,'y':_0x4c1563
},0.3)['onComplete'](function(){
this['visible']=this['onGoing']=!0x1;
curState()['greyBg']['visible']=!0x1;
this['moreBtnSetting']();
this['changeOnOrientationChange']();

}['bind'](this))['start']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.mainmenu-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.tutorial-box')['defines'](function(){
EntityMainmenuCtrl=EntityPageController['extend']({
'init':function(_0x1acb3a,_0x16be12,_0xaf36bc){
this['parent'](_0x1acb3a,_0x16be12,_0xaf36bc);
ig['global']['wm']||this['create']();

},'create':function(){
this['pageReady']=!0x1;
this['bg']=ig['CallAsset']['addImage'](0x0,0x0,'bg-menu');
this['bg']['anchor']['setTo'](0.5);
this['bg']['isResponsive']=!0x1;
this['gBG']['add'](this['bg']);
this['logo']=ig['CallAsset']['addImage'](this['centerX'],0.2*this['gh'],'logo-en');
this['logo']['anchor']['setTo'](0.5);
this['gCont']['add'](this['logo']);
this['playBtn']=ig['CallAsset']['addFrame'](this['centerX'],0x0,'ingame/ui/playbtn',{

},EntityClickBtn);
this['playBtn']['onStartClick']['add'](function(){
this['curtainBg']['visible']=!0x0;

},this);
this['playBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelGameplay);

},this);
this['gCont']['add'](this['playBtn']);
_SETTINGS['MoreGames']['Enabled']&&(this['moreBtn']=ig['CallAsset']['addFrame'](this['playBtn']['x']-0.5*this['playBtn']['size']['x']-0x32,0x0,'ingame/ui/more-btn',{

},EntityClickBtn),this['moreBtn']['moreGames'](),this['moreBtn']['x']-=0.5*this['moreBtn']['size']['x'],this['gCont']['add'](this['moreBtn']));
this['createGreyBg']();
this['gSetting']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityOptions);
this['gFront']['add'](this['gSetting']);
this['settingBtn']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/ui/settingbtn',{

},EntityClickBtn);
this['settingBtn']['isResponsive']=!0x1;
this['settingBtn']['onStartClick']['add'](function(){
this['greyBg']['visible']=!0x0;

},this);
this['settingBtn']['onClick']['add'](this['gSetting']['appear'],this['gSetting']);
this['gCont']['add'](this['settingBtn']);
this['gTutor']=ig['game']['spawnEntity'](EntityTutorialBox,this['centerX'],this['centerY']);
this['gFront']['add'](this['gTutor']);
this['tutorBtn']=ig['CallAsset']['addFrame'](this['playBtn']['x']+0.5*this['playBtn']['size']['x']+0x32,0x0,'ingame/ui/tutorial-btn',{

},EntityClickBtn);
this['tutorBtn']['x']+=0.5*this['tutorBtn']['size']['x'];
this['tutorBtn']['onStartClick']['add'](function(){
this['greyBg']['visible']=!0x0;

},this);
this['tutorBtn']['onClick']['add'](this['gTutor']['appear'],this['gTutor']);
this['gCont']['add'](this['tutorBtn']);
this['createFSBtn']();
this['changeOnOrientationChange']();
this['preparePage']();

},'changeOnOrientationChange':function(){
ig['game']['isPortrait']?(this['logo']['y']=0.25*this['gh'],this['logo']['scale']['setTo'](0x1),this['playBtn']['y']=0x46,this['tutorBtn']['y']=0x0,this['logo']['setProperty'](),0x0>=this['logo']['getBounds']()['y']&&(this['logo']['y']=0.38*this['gh'],this['logo']['scale']['setTo'](0.9),this['playBtn']['y']=0x14,this['tutorBtn']['y']=-(0.5*this['tutorBtn']['size']['y']))):(this['logo']['y']=0.38*this['gh'],this['logo']['scale']['setTo'](0.9),this['playBtn']['y']=0x14,this['tutorBtn']['y']=-(0.5*this['tutorBtn']['size']['y']));
this['playBtn']['y']+=this['logo']['y']+0.5*this['logo']['height']*this['logo']['scale']['y']+this['playBtn']['height']/0x2;
this['tutorBtn']['y']+=this['playBtn']['y']+0.5*this['playBtn']['size']['y'];
this['bg']['x']=ig['system']['width']/0x2;
this['bg']['y']=ig['system']['height']/0x2;
this['bg']['width']<ig['system']['width']&&this['bg']['scale']['setTo'](ig['system']['width']/this['bg']['width']);
_SETTINGS['MoreGames']['Enabled']?(this['settingBtn']['isResponsive']=!0x1,this['settingBtn']['x']=ig['system']['width']-this['fsBtn']['pos']['x']-0.5*this['settingBtn']['size']['x'],this['settingBtn']['y']=this['fsBtn']['pos']['y']+0.5*this['settingBtn']['size']['y'],this['moreBtn']['y']=this['tutorBtn']['y']):(this['settingBtn']['isResponsive']=!0x0,this['settingBtn']['x']=this['playBtn']['x']-0.5*this['playBtn']['size']['x']-0.5*this['settingBtn']['size']['x']-(this['tutorBtn']['x']-0.5*this['tutorBtn']['size']['x']-(this['playBtn']['x']+0.5*this['playBtn']['size']['x'])),this['settingBtn']['y']=this['tutorBtn']['y']);

},'preparePage':function(){
var _0x33950a=(ig['system']['height']-this['gh'])/0x2;
this['oriPosLogo']={
'x':this['logo']['x'],'y':this['logo']['y']
};
this['oriPlay']={
'x':this['playBtn']['x'],'y':this['playBtn']['y']
};
this['buttons']=[this['tutorBtn']];
this['oriBtnPos']=[];
this['oriBtnPos']['push']({
'x':this['tutorBtn']['x'],'y':this['tutorBtn']['y']
});
this['logo']['y']=-_0x33950a-0.5*this['logo']['height']-0xa;
this['playBtn']['y']=this['gh']+_0x33950a+0.5*this['playBtn']['size']['y']+0xa;
this['tutorBtn']['y']=this['playBtn']['y'];
_SETTINGS['MoreGames']['Enabled']?(this['buttons']['push'](this['moreBtn']),this['oriBtnPos']['push']({
'x':this['moreBtn']['x'],'y':this['moreBtn']['y']
}),this['oriBtnPos']['push']({
'x':this['settingBtn']['x'],'y':this['settingBtn']['y']
}),this['settingBtn']['y']=0.5*-this['settingBtn']['size']['y'],this['moreBtn']['y']=this['playBtn']['y']):(this['oriBtnPos']['push']({
'x':this['settingBtn']['x'],'y':this['settingBtn']['y']
}),this['settingBtn']['y']=this['playBtn']['y']);
this['buttons']['push'](this['settingBtn']);

},'startPage':function(){
var _0x1efc9f=ig['Tween']['Easing']['Quadratic']['EaseOut'];
new ig['TweenDef'](this['logo'])['to']({
'y':[this['oriPosLogo']['y']+0x14,this['oriPosLogo']['y']]
},0x1f4)['easing'](_0x1efc9f)['start']();
new ig['TweenDef'](this['playBtn'])['to']({
'y':[this['oriPlay']['y']-0x14,this['oriPlay']['y']]
},0x1f4)['easing'](_0x1efc9f)['start']();
for(var _0x37acfb=0x0;
_0x37acfb<this['buttons']['length'];
_0x37acfb++){
var _0x71994c=this['oriBtnPos'][_0x37acfb];
new ig['TweenDef'](this['buttons'][_0x37acfb])['to']({
'y':[_0x71994c['y']-0x14,_0x71994c['y']]
},0x1f4)['easing'](_0x1efc9f)['delay'](0x64)['start']();

}
},'update':function(){
this['parent']();
!ig['game']['transition']['isRunning']&&!ig['game']['transition']['isClosed']&&!this['pageReady']&&(this['pageReady']=!0x0,this['startPage']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.mainmenu')['requires']('impact.image','game.entities.controllers.mainmenu-ctrl')['defines'](function(){
LevelMainmenu={
'entities':[{
'type':'EntityMainmenuCtrl','x':0x398,'y':0xb8
}],'layer':[]
};
LevelMainmenuResources=[];

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.ball')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityBall=EntitySprite['extend']({
'maxVel':{
'x':0x2710,'y':0x2710
},'gravityFactor':0x0,'tweenScale':0x1,'isDead':!0x1,'doMove':!0x1,'isKicked':!0x1,'goalEntity':null,'keeperEntity':null,'isGoal':!0x1,'isIn':!0x1,'isPlayer':!0x0,'checkOnce':!0x1,'ballSpeed':0x7d0,'zPosMultiplier':0x1,'dx':0x0,'dy':0x0,'friction':0.8,'gravity':0.7,'bounce':0x0,'landPosOffsetY':0x0,'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'touchGoal':!0x1,'init':function(_0x5b6ee8,_0x139fdc,_0x2066e4){
this['parent'](_0x5b6ee8,_0x139fdc,_0x2066e4);
this['vel']['z']=this['z']=0x0;
this['zScale']=this['z']['map'](0x0,0x1,0x1,0.1)['limit'](0.1,0x1);
this['anchor']['setTo'](0.5);

},'move':function(_0x1883dc,_0x24739e,_0x1dc395){
this['isKicked']||(this['isKicked']=!0x0,csound['sfxPlay']('kick'),this['frameName']='ingame/ball-0',this['direction']=_0x1dc395,this['targetPosX']=this['x']+_0x1883dc,0x3c>=_0x24739e?(_0x24739e=this['goalEntity']['y']-this['goalEntity']['size']['y']+0x5a,targetScale=0.5,tweenSpeed=0.2,this['zPosMultiplier']=2.5):0x3c<_0x24739e&&0x6e>_0x24739e?(_0x24739e=this['goalEntity']['y']-this['goalEntity']['size']['y']+0x32,targetScale=0.5,tweenSpeed=0.2,this['zPosMultiplier']=2.2):(_0x24739e=this['goalEntity']['y']-this['goalEntity']['size']['y']-0x19,this['overGoal']=!0x0,targetScale=0.3,tweenSpeed=0.35,this['ballSpeed']=0x9c4,this['landPosOffsetY']=0x14,this['zPosMultiplier']=2.9),this['targetPosY']=_0x24739e,this['targetPosX']>this['x']&&0x1e<Math['abs'](_0x1883dc)?this['dx']=0x2:this['targetPosX']<=this['x']&&0x1e<Math['abs'](_0x1883dc)?this['dx']=-0x2:this['targetPosX']>this['x']&&0x1e>=Math['abs'](_0x1883dc)?this['dx']=0.5:this['targetPosX']<=this['x']&&0x1e>=Math['abs'](_0x1883dc)&&(this['dx']=-0.5),this['doMove']=!0x0);

},'moveTowardsCoord':function(_0x4feb4e,_0x5abff9){
this['z']+=ig['system']['tick']*this['zPosMultiplier'];
this['zScale']=this['z']['reverse'](0x0,0x1)['limit'](0.1,0x1);
var _0x575f57=_0x4feb4e-this['x']+0.5*this['size']['x'],_0x3f02b0=_0x5abff9-this['y']+0.5*this['size']['y'];
this['vel']['x']=(0x1<_0x575f57?0x1:-0x1)*this['ballSpeed']*(Math['abs'](_0x575f57)/(Math['abs'](_0x575f57)+Math['abs'](_0x3f02b0)));
this['vel']['y']=(0x1<_0x3f02b0?0x1:-0x1)*this['ballSpeed']*(Math['abs'](_0x3f02b0)/(Math['abs'](_0x575f57)+Math['abs'](_0x3f02b0)));
0x0<=_0x3f02b0&&!this['checkOnce']&&(this['checkOnce']=!0x0,this['vel']['x']=0x0,this['vel']['y']=0x0,this['doMove']=!0x1,this['enableGravity']=!0x0,curState()['gInGame']['sendToBack'](this),_0x575f57=['up','dowm'],this['checkGoal']()?this['checkKeeper']()?(curState()['gInGame']['bringToTop'](this),this['isGoal']=!0x1,this['keeperEntity']['ballBlocked'](),curState()['floatingWord']('block'),curState()['curLife']--,curState()['floatingEmoji'](!0x1,ig['game']['rnd']['pick'](_0x575f57)),csound['sfxPlay']('block'),csound['sfxPlay']('aww')):(curState()['gInGame']['sendToBack'](this['goalEntity']),curState()['score']++,this['isIn']=this['isGoal']=!0x0,this['goalEntity']['goalIn'](),curState()['floatingWord']('goal'),curState()['floatingEmoji'](!0x0,ig['game']['rnd']['pick'](_0x575f57)),csound['sfxPlay']('goal'),csound['sfxPlay']('cheer')):(curState()['curLife']--,curState()['floatingWord']('miss'),curState()['floatingEmoji'](!0x1,ig['game']['rnd']['pick'](_0x575f57)),csound['sfxPlay']('aww')),curState()['gInGame']['sendToBack'](curState()['keeperShadow']));

},'applyGravity':function(){
!this['changeOnceY']&&this['y']+0.5*this['size']['y']>=this['goalEntity']['y']-this['landPosOffsetY']?(this['dy']=-this['dy'],this['dy']*=this['friction'],this['bounce']++,this['dx']*=this['friction'],this['changeOnceY']=!0x0):(this['dy']+=this['gravity'],this['changeOnceY']=!0x1);
if(this['isGoal']&&(this['x']+0.5*this['size']['x']>=this['goalEntity']['x']+0.5*this['goalEntity']['size']['x']-0xa||this['x']-0.5*this['size']['x']<=this['goalEntity']['x']-0.5*this['goalEntity']['size']['x']+0xa))this['dx']=-this['dx']*this['friction'],this['isGoal']=!0x1;
this['vel']['x']=0.08*this['dx']*this['ballSpeed'];
this['vel']['y']=0.08*this['dy']*this['ballSpeed'];
if(this['pos']['x']>=ig['system']['width']+0xa||0xa>=this['pos']['x'])this['isDead']=!0x0;
0x4<this['bounce']&&(this['enableGravity']=null,this['isDead']=!0x0);

},'checkGoal':function(){
var _0x32c559=this['getBounds'](),_0x1bf43c=this['goalEntity']['getBounds']();
return ig['game']['math']['rectContainsRect'](_0x32c559,_0x1bf43c);

},'checkKeeper':function(){
var _0x52f778=this['getBounds'](),_0xc1d8c1=this['keeperEntity']['getBounds']();
return ig['game']['math']['rectIntersects'](_0x52f778,_0xc1d8c1);

},'respawnBall':function(){
this['kill']();
0x0>=curState()['curLife']&&curState()['endGame']();
curState()['respawnBall']();

},'update':function(){
this['parent']();
this['setScale'](this['zScale'],this['zScale']);
this['isDead']&&!curState()['gameOver']&&this['respawnBall']();
this['doMove']&&!curState()['gameOver']&&this['moveTowardsCoord'](this['targetPosX'],this['targetPosY']);
this['enableGravity']&&!curState()['gameOver']&&this['applyGravity']();

},'lerp':function(_0x530039,_0x584d69,_0x5587d8){
return(0x1-_0x5587d8)*_0x530039+_0x5587d8*_0x584d69;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.goal')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityGoal=EntitySprite['extend']({
'isTweening':!0x1,'init':function(_0x4c2572,_0x3a5c4d,_0x228454){
this['parent'](_0x4c2572,_0x3a5c4d,_0x228454);

},'goalIn':function(){
this['isTweening']||(this['isTweening']=!0x0,new ig['TweenDef'](this['scale'])['to']({
'x':0.9,'y':0.9
},0x64)['onComplete'](function(){
this['isTweening']=!0x1;

}['bind'](this))['yoyo'](!0x0)['repeat'](0x1)['start']());

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.keeper')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityKeeper=EntitySprite['extend']({
'isBlocking':!0x1,'movementDirection':null,'direction':{
'LEFT':0x1,'RIGHT':0x2
},'speed':0xfa,'checkFlag':!0x1,'flagTimer':null,'startMovement':!0x1,'tweenStarted':!0x1,'maxVel':{
'x':0x7d0,'y':0x3e8
},'initOnce':!0x1,'changeSize':!0x1,'changeSizeTimer':0x0,'prevVel':0x0,'currentSize':'small','init':function(_0x49f30,_0x363a19,_0x51bd20){
this['parent'](_0x49f30,_0x363a19,_0x51bd20);
this['oriScale']=0x1;
this['scale']['setTo'](this['oriScale']);
this['startMovement']&&this['startMoving']();

},'startMoving':function(){
var _0x172af2=0x2*Math['round'](Math['random']())-0x1;
this['vel']['x']=this['speed']*_0x172af2;
this['movementDirection']=0x1==_0x172af2?this['direction']['RIGHT']:this['direction']['LEFT'];
this['initOnce']=!0x0;
this['randomSizeTimer']();
this['randomTime']();

},'randomSizeTimer':function(){
this['changeSizeTimer']=ig['game']['rnd']['realInRange'](0xa,0xf);

},'handleMovement':function(){
this['checkFlag']&&this['x']-0.5*this['size']['x']>this['goalEntity']['x']-0x19&&this['x']-0.5*this['size']['x']<=this['goalEntity']['x']+0x19&&(this['checkFlag']=!0x1,0x0!=curState()['score']%0xa&&(curState()['increaseSpeedOnce']=!0x1));
if(!this['checkFlag']&&this['checkPosition']()&&!this['keeperGrownDelay']){
switch(this['movementDirection']){
case this['direction']['RIGHT']:this['vel']['x']=-this['speed'];
this['movementDirection']=this['direction']['LEFT'];
break;
case this['direction']['LEFT']:this['vel']['x']=this['speed'],this['movementDirection']=this['direction']['RIGHT'];

}this['checkFlag']=!0x0;
this['flagTimer']?this['flagTimer']['reset']():this['flagTimer']=new ig['Timer'](0x2);

}if(this['movementTimer']&&0x0<this['movementTimer']['delta']()){
this['checkFlag']=!0x1;
var _0x400cff=0x2*Math['round'](Math['random']())-0x1;
this['movementDirection']=0x1==_0x400cff?this['direction']['RIGHT']:this['direction']['LEFT'];
this['vel']['x']=this['speed']*_0x400cff;
this['randomTime']();

}this['startSpeedChangeTimer']&&0x0<this['startSpeedChangeTimer']['delta']()&&0x0!=curState()['score']%0xa&&(curState()['increaseSpeedOnce']=!0x1,this['startSpeedChangeTimer']=null);
0x0<curState()['score']&&0x0==curState()['score']%0xa&&!curState()['increaseSpeedOnce']&&(curState()['increaseSpeedOnce']=!0x0,this['speed']+=0xc8);

},'checkPosition':function(){
var _0x32948e=this['getBounds'](),_0x59e088=this['goalEntity']['getBounds']();
return!ig['game']['math']['rectContainsRect'](_0x32948e,_0x59e088);

},'randomTime':function(){
var _0x146c38=(0.35*Math['random']()+0.65)['toFixed'](0x1);
this['movementTimer']?this['movementTimer']['set'](parseFloat(_0x146c38)):this['movementTimer']=new ig['Timer'](parseFloat(_0x146c38));

},'updateSize':function(){
var _0xa4070a='big';
if('big'==this['currentSize'])_0xa4070a='small';
else{
csound['sfxPlay']('levelup');
curState()['emojiTimer']=curState()['maxEmojiTimer']-ig['system']['tick'];
curState()['countEmoji']=0x0;
var _0x4e5534=ig['game']['rnd']['pick'](['bad-1','good-1','good-2']);
curState()['emojiFrameName']=_0x4e5534;
curState()['emojiStartSide']=ig['game']['rnd']['pick'](['up','down']);

}_0x4e5534=ig['game']['rnd']['integerInRange'](0x1,0x2);
this['frameName']='small'==_0xa4070a?'ingame/small-goalkeeper'+_0x4e5534:'ingame/big-goalkeeper'+_0x4e5534;
this['currentSize']=_0xa4070a;
this['setFrame']();
curState()['keeperShadow']['width']=0.8*this['width'];

},'update':function(){
this['parent']();
if(curState()['gameOver']||curState()['gamePaused'])this['prevVel']=this['vel']['x'],this['vel']['x']=0x0;
this['keeperGrownDelay']&&0x0<this['keeperGrownDelay']['delta']()&&(this['keeperGrownDelay']=null);
if(this['startMovement']&&!this['initOnce']&&!curState()['gameOver']&&!curState()['gamePaused']){
var _0x3da419=0x2*Math['round'](Math['random']())-0x1;
this['movementDirection']=0x1==_0x3da419?this['direction']['RIGHT']:this['direction']['LEFT'];
this['vel']['x']=this['speed']*_0x3da419;
this['initOnce']=!0x0;
this['randomSizeTimer']();
this['randomTime']();

}this['flagTimer']&&0x0<this['flagTimer']['delta']()&&(this['checkFlag']=!0x1,this['flagTimer']=null);
this['goalEntity']&&!curState()['gameOver']&&(!curState()['gamePaused']&&curState()['gameStart'])&&(this['handleMovement'](),0x0<this['changeSizeTimer']&&(this['changeSizeTimer']-=ig['system']['tick'],0x0>=this['changeSizeTimer']&&(this['updateSize'](),this['randomSizeTimer']())));

},'ballBlocked':function(){
if(!this['isBlocking']){
this['isBlocking']=!0x0;
var _0x2c9b0a=0.9*this['oriScale'];
new ig['TweenDef'](this['scale'])['to']({
'x':_0x2c9b0a,'y':_0x2c9b0a
},0x64)['onComplete'](function(){
this['isBlocking']=!0x1;

}['bind'](this))['yoyo'](!0x0)['repeat'](0x1)['start']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.options')['requires']('game.entities.addon.group','plugins.addon.add-signal')['defines'](function(){
EntityOptions=EntityGroup['extend']({
'name':'setting-group','mode':'setting','screenPortrait':!0x1,'init':function(_0x982f1d,_0x53929a,_0x514ca1){
this['parent'](_0x982f1d,_0x53929a,_0x514ca1);
this['onGoing']=this['isActive']=!0x1;
this['onResume']=new ig['AddSignal'](this);
this['onStartResume']=new ig['AddSignal'](this);
this['onPause']=new ig['AddSignal'](this);
this['onStartPause']=new ig['AddSignal'](this);
this['create']();

},'create':function(){
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'#2649db'
});
this['bg']['anchor']['setTo'](0.5,0x0);
this['bg']['setShape']=function(){
ig['game']['isPortrait']?(this['width']=0x1c7,this['height']=0x28c):(this['width']=0x22e,this['height']=0x1e6);
this['radius']=0xf;

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x14724d=ig['system']['context'],_0x51ae66=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x51ae66,this['fillColor'],_0x14724d['globalAlpha']);

}['bind'](this['bg']);
this['bg']['setShape']();
this['add'](this['bg']);
this['titleText']=ig['game']['spawnEntity'](EntityGradationText,0x0,0x14,{
'gradationColors':['#f38431','#fbbd40'],'strokeColors':['white','black'],'strokeWidths':[0xa,0x5],'letterSpacing':0x4,'titleText':_STRINGS['Game']['settings'],'fontType':fonts['font1'],'fontSize':0x46
});
this['titleText']['anchor']['setTo'](0.5,0x0);
this['add'](this['titleText']);
this['gBGM']=ig['game']['addGroup'](0x0,0.5*this['bg']['height']);
this['add'](this['gBGM']);
this['bgmIcon']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/ui/bgmicon');
this['bgmIcon']['anchor']['setTo'](0x0,0.5);
this['gBGM']['add'](this['bgmIcon']);
this['bgmToggle']=ig['CallAsset']['addFrame'](this['bgmIcon']['x']+this['bgmIcon']['width']+0x14,this['bgmIcon']['y'],'ingame/ui/togglebtn',{

},EntityClickBtn);
this['bgmToggle']['x']+=0.5*this['bgmToggle']['size']['x'];
this['bgmToggle']['onClick']['add'](function(){
ig['game']['sessionData']['bgmMute']=!ig['game']['sessionData']['bgmMute'];
var _0x181339=_STRINGS['Game']['on'];
ig['game']['sessionData']['bgmMute']?(ig['soundHandler']['bgmPlayer']['mute'](),_0x181339=_STRINGS['Game']['off']):ig['soundHandler']['bgmPlayer']['unmute']();
this['btnText']['setText'](_0x181339);
ig['game']['save']('bgmMute',ig['game']['sessionData']['bgmMute']);

},this['bgmToggle']);
this['gBGM']['add'](this['bgmToggle']);
var _0x567fbd=_STRINGS['Game']['on'];
ig['game']['sessionData']['bgmMute']&&(_0x567fbd=_STRINGS['Game']['off']);
_0x567fbd=ig['game']['addText'](0x0,0x0,_0x567fbd,0.5*this['bgmToggle']['height'],fonts['font1']);
_0x567fbd['anchor']['setTo'](0.5);
_0x567fbd['fill']='#ee4036';
this['bgmToggle']['addChild'](_0x567fbd);
this['bgmToggle']['btnText']=_0x567fbd;
this['gBGM']['x']-=0.5*(this['bgmToggle']['x']+0.5*this['bgmToggle']['size']['x']);
this['gBGM']['y']-=0.5*this['bgmToggle']['size']['y']+0xa;
this['gSFX']=ig['game']['addGroup'](this['gBGM']['x'],this['gBGM']['y']+this['bgmToggle']['size']['y']+0x14);
this['add'](this['gSFX']);
this['sfxIcon']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/ui/sfxicon');
this['sfxIcon']['anchor']['setTo'](0x0,0.5);
this['gSFX']['add'](this['sfxIcon']);
this['sfxToggle']=ig['CallAsset']['addFrame'](this['bgmToggle']['x'],this['sfxIcon']['y'],'ingame/ui/togglebtn',{

},EntityClickBtn);
this['sfxToggle']['onClick']['add'](function(){
ig['game']['sessionData']['sfxMute']=!ig['game']['sessionData']['sfxMute'];
var _0x3528bd=_STRINGS['Game']['on'];
ig['game']['sessionData']['sfxMute']?(ig['soundHandler']['sfxPlayer']['mute'](),_0x3528bd=_STRINGS['Game']['off']):ig['soundHandler']['sfxPlayer']['unmute']();
this['btnText']['setText'](_0x3528bd);
ig['game']['save']('sfxMute',ig['game']['sessionData']['sfxMute']);

},this['sfxToggle']);
this['gSFX']['add'](this['sfxToggle']);
_0x567fbd=_STRINGS['Game']['on'];
ig['game']['sessionData']['sfxMute']&&(_0x567fbd=_STRINGS['Game']['off']);
_0x567fbd=ig['game']['addText'](0x0,0x0,_0x567fbd,this['bgmToggle']['btnText']['fontSize'],fonts['font1'],{
'fill':this['bgmToggle']['btnText']['fill']
});
_0x567fbd['anchor']['setTo'](0.5);
this['sfxToggle']['addChild'](_0x567fbd);
this['sfxToggle']['btnText']=_0x567fbd;
this['gButtons']=ig['game']['addGroup']();
this['add'](this['gButtons']);
this['resumeBtn']=ig['CallAsset']['addFrame'](0.1,this['bg']['height']-this['titleText']['y'],'ingame/ui/resumebtn',{

},EntityClickBtn);
this['resumeBtn']['y']-=0.5*this['resumeBtn']['size']['y'];
this['resumeBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['resumeBtn']['onClick']['add'](this['disappear'],this);
this['add'](this['resumeBtn']);
this['onResume']['add'](function(){
curState()['curtainBg']['visible']=!0x1;

},this);
this['visible']=!0x1;
this['changeOnOrientationChange']();

},'pauseMode':function(){
this['mode']='pause';
this['titleText']['titleText']=_STRINGS['Game']['paused'];
this['homeBtn']=ig['CallAsset']['addFrame'](this['resumeBtn']['x']-1.2*this['resumeBtn']['size']['x'],this['resumeBtn']['y'],'ingame/ui/homebtn',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['homeBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);
this['replayBtn']=ig['CallAsset']['addFrame'](this['resumeBtn']['x']+1.2*this['resumeBtn']['size']['x'],this['resumeBtn']['y'],'ingame/ui/replaybtn',{

},EntityClickBtn);
this['replayBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['replayBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelGameplay);

},this);
this['add'](this['replayBtn']);
this['changeOnOrientationChange']();

},'changeOnOrientationChange':function(){
this['screenPortrait']=ig['system']['width']<ig['system']['height'];
this['bg']['setShape']();
this['titleText']['y']=ig['game']['isPortrait']?0x28:0x14;
this['gBGM']['y']=0.5*this['bg']['height']-0.5*this['bgmToggle']['size']['y']-0xa;
this['gSFX']['y']=this['gBGM']['y']+this['bgmToggle']['size']['y']+0x14;
this['resumeBtn']['y']=this['bg']['height']-this['titleText']['y']-0.5*this['resumeBtn']['size']['y'];
'pause'==this['mode']&&(this['homeBtn']['y']=this['resumeBtn']['y'],this['replayBtn']['y']=this['resumeBtn']['y']);
this['y']=this['isActive']?curState()['centerY']-0.5*this['bg']['height']:-this['bg']['height']-0xa-(ig['system']['height']-ig['responsive']['originalHeight'])/0x2;

},'setStartVolume':function(){
this['y']=1.1*-this['bg']['size']['y'];
this['alpha']=0x0;
this['visible']=!0x1;
curState()['greyBg']['alpha']=0x0;

},'moreBtnSetting':function(){
if(_SETTINGS['MoreGames']['Enabled']){
var _0x172d84=ig['game']['director']['levels']['indexOf'](LevelMainmenu);
ig['game']['director']['currentLevel']==_0x172d84&&(this['isActive']?curState()['moreBtn']['hide']():curState()['moreBtn']['show']());

}
},'buttonEnabled':function(){
this['isActive']?(this['resumeBtn']['inputEnabled']=!0x0,'pause'==this['mode']&&(this['homeBtn']['inputEnabled']=!0x0,this['replayBtn']['inputEnabled']=!0x0)):(this['resumeBtn']['inputEnabled']=!0x1,'pause'==this['mode']&&(this['homeBtn']['inputEnabled']=!0x1,this['replayBtn']['inputEnabled']=!0x1));

},'appear':function(){
if(!this['onGoing']){
this['onStartPause']['dispatch']();
this['visible']=this['isActive']=this['onGoing']=!0x0;
this['buttonEnabled']();
this['moreBtnSetting']();
var _0x8c5bf7=curState()['centerY']-0.5*this['bg']['height'];
curState()['greyBg']['visible']=!0x0;
new Tweener(curState()['greyBg'])['to']({
'alpha':0x1
},0.3)['start']();
new Tweener(this)['to']({
'alpha':0x1,'y':_0x8c5bf7
},0.3)['onComplete'](function(){
this['onGoing']=!0x1;
this['onPause']['dispatch']();
this['changeOnOrientationChange']();

}['bind'](this))['start']();
if('pause'==this['mode']){
curState()['gamePaused']=!0x0;
for(_0x8c5bf7=0x0;
_0x8c5bf7<curState()['emojiTweens']['length'];
_0x8c5bf7++){
var _0x32deae=curState()['emojiTweens'][_0x8c5bf7];
_0x32deae['_isPlaying']&&!_0x32deae['_pauseTime']&&_0x32deae['pause']();

}
}
}
},'disappear':function(){
if(!this['onGoing']){
this['onGoing']=!0x0;
this['isActive']=!0x1;
this['buttonEnabled']();
this['onStartResume']['dispatch']();
new Tweener(curState()['greyBg'])['to']({
'alpha':0x0
},0.3)['start']();
var _0x3cb6c8=1.1*-this['bg']['size']['y'];
new Tweener(this)['to']({
'alpha':0x0,'y':_0x3cb6c8
},0.3)['onComplete'](function(){
this['visible']=this['onGoing']=!0x1;
curState()['greyBg']['visible']=!0x1;
if('pause'==this['mode']){
curState()['gamePaused']=!0x1;
for(var _0x38607e=0x0;
_0x38607e<curState()['emojiTweens']['length'];
_0x38607e++){
var _0x2c7d91=curState()['emojiTweens'][_0x38607e];
_0x2c7d91['_pauseTime']&&_0x2c7d91['resume']();

}curState()['handTween']&&curState()['handTween']['_pauseTime']&&curState()['handTween']['resume']();

}this['moreBtnSetting']();
this['onResume']['dispatch']();
this['changeOnOrientationChange']();

}['bind'](this))['start']();

}
},'update':function(){
this['parent']();
this['isActive']&&curState()['handTween']&&curState()['handTween']['_isPlaying']&&curState()['handTween']['pause']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.result')['requires']('game.entities.addon.group')['defines'](function(){
EntityResult=EntityGroup['extend']({
'isCompleted':!0x1,'init':function(_0xa879fc,_0x2e9001,_0x91d406){
this['parent'](_0xa879fc,_0x2e9001,_0x91d406);
this['create']();

},'create':function(){
this['isIn']=!0x1;
this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0,{
'fillColor':'#2649db'
});
this['bg']['setShape']=function(_0x211beb,_0x597056){
this['width']=_0x211beb;
this['height']=_0x597056;
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['radius']=0xf;

}['bind'](this['bg']);
this['bg']['drawShape']=function(){
var _0x452c35=ig['game']['geom']['roundRect'](0x0,0x0,this['width'],this['height'],this['radius']);
ig['game']['geomDebug']['roundRect'](_0x452c35,this['fillColor'],ig['system']['context']['globalAlpha']);

}['bind'](this['bg']);
this['bg']['anchor']['setTo'](0.5,0x0);
this['add'](this['bg']);
this['titleText']=ig['game']['spawnEntity'](EntityGradationText,0x0,0x14,{
'gradationColors':['#fbbd40','#f38431'],'strokeColors':['white','black'],'strokeWidths':[0xa,0x5],'letterSpacing':0x4,'titleText':_STRINGS['Game']['gameover'],'fontType':fonts['font1'],'fontSize':0x46
});
this['titleText']['anchor']['setTo'](0.5,0x0);
this['add'](this['titleText']);
this['gScore']=ig['game']['addGroup']();
this['add'](this['gScore']);
this['scoreTxt']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['score'],0x28,fonts['font1']);
this['scoreTxt']['anchor']['setTo'](0.5,0x0);
this['gScore']['add'](this['scoreTxt']);
this['scoreBox']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,this['scoreTxt']['y']+this['scoreTxt']['fontSize']+0xa,{
'fillColor':'#1a2889'
});
this['scoreBox']['anchor']['setTo'](0.5,0x0);
this['scoreBox']['setShape']=function(_0x57cb0b,_0x1d0453){
this['width']=_0x57cb0b;
this['height']=_0x1d0453;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

}['bind'](this['scoreBox']);
this['scoreBox']['drawShape']=function(){
var _0x1b6588=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x1b6588,this['fillColor'],this['alpha']);

}['bind'](this['scoreBox']);
this['gScore']['add'](this['scoreBox']);
this['scoreBox']['setShape'](0xbf,0x5f);
this['showScore']=ig['game']['addText'](0x0,this['scoreBox']['height']/0x2,curState()['score']+'',0x46,fonts['font2']);
this['showScore']['anchor']['setTo'](0.5);
this['showScore']['fill']='#f9a529';
this['scoreBox']['addChild'](this['showScore']);
this['gBest']=ig['game']['addGroup']();
this['add'](this['gBest']);
this['bestTxt']=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['best'],this['scoreTxt']['fontSize'],fonts['font1']);
this['bestTxt']['anchor']['setTo'](0.5,0x0);
this['gBest']['add'](this['bestTxt']);
this['bestBox']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,this['scoreBox']['y'],{
'fillColor':this['scoreBox']['fillColor']
});
this['bestBox']['anchor']['setTo'](0.5,0x0);
this['bestBox']['setShape']=function(_0x18b98a,_0x182bac){
this['width']=_0x18b98a;
this['height']=_0x182bac;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

}['bind'](this['bestBox']);
this['bestBox']['drawShape']=function(){
var _0x3772fe=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x3772fe,this['fillColor'],this['alpha']);

}['bind'](this['bestBox']);
this['gBest']['add'](this['bestBox']);
this['bestBox']['setShape'](this['scoreBox']['width'],this['scoreBox']['height']);
curState()['score']>ig['game']['sessionData']['highscore']&&(ig['game']['sessionData']['highscore']=curState()['score'],ig['game']['save']('highscore',ig['game']['sessionData']['highscore']));
this['showBest']=ig['game']['addText'](0x0,this['scoreBox']['height']/0x2,ig['game']['sessionData']['highscore']+'',this['showScore']['fontSize'],fonts['font2']);
this['showBest']['anchor']['setTo'](0.5);
this['showBest']['fill']='#f9a529';
this['bestBox']['addChild'](this['showBest']);
this['homeBtn']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/ui/homebtn',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['homeBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);
this['replayBtn']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/ui/replaybtn',{

},EntityClickBtn);
this['replayBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['replayBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelGameplay);

},this);
this['add'](this['replayBtn']);
this['changeOnOrientationChange']();
this['prepare']();
this['tweenIn']();

},'changeOnOrientationChange':function(){
this['titleText']['y']=0x28;
var _0x4a4087=this['scoreBox']['y']+this['scoreBox']['height'];
ig['game']['isPortrait']?(this['bg']['setShape'](0x1c7,0x28c),this['gScore']['x']=0.1,this['gScore']['y']=this['bg']['height']/0x2-_0x4a4087-0xa,this['gBest']['x']=0.1,this['gBest']['y']=this['gScore']['y']+_0x4a4087+0xa,this['homeBtn']['x']=-(0.7*this['homeBtn']['size']['x']),this['homeBtn']['y']=this['bg']['height']-0.5*this['homeBtn']['size']['y']-this['titleText']['y'],this['replayBtn']['x']=this['homeBtn']['x']+1.4*this['homeBtn']['size']['x']):(this['bg']['setShape'](0x22e,0x1e6),this['gScore']['x']=-(0.22*this['bg']['width']),this['gScore']['y']=this['bg']['height']/0x2-_0x4a4087/0x2,this['gBest']['x']=-this['gScore']['x'],this['gBest']['y']=this['gScore']['y'],this['homeBtn']['x']=this['gScore']['x'],this['homeBtn']['y']=this['bg']['height']-0.5*this['homeBtn']['size']['y']-this['titleText']['y'],this['replayBtn']['x']=this['gBest']['x']);
this['replayBtn']['y']=this['homeBtn']['y'];
this['y']=curState()['centerY']-this['bg']['height']/0x2;

},'prepare':function(){
this['update']();
this['alpha']=0x0;
this['y']=1.2*-this['bg']['size']['y'];

},'tweenIn':function(){
if(!this['isIn']){
this['isIn']=!0x0;
curState()['greyBg']['alpha']=0x1;
curState()['greyBg']['visible']=!0x0;
curState()['curtainBg']['visible']=!0x0;
new Tweener(curState()['greyBg'])['to']({
'alpha':0x1
},0.3)['onComplete'](function(){
curState()['curtainBg']['visible']=!0x1;
this['changeOnOrientationChange']();

}['bind'](this))['start']();
var _0x4f425d=curState()['centerY']-this['bg']['height']/0x2;
new Tweener(this)['to']({
'alpha':0x1,'y':_0x4f425d
},0.3)['start']();

}
},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.gradation-text')['requires']('game.entities.addon.manual-draw-entity')['defines'](function(){
EntityGradationText=EntityManualDrawEntity['extend']({
'titleText':'','gradationColors':[],'strokeColors':[],'strokeWidths':[],'fontSize':0x14,'letterSpacing':0x4,'fontType':'','init':function(_0x14fdc4,_0x5622c3,_0x30135a){
this['parent'](_0x14fdc4,_0x5622c3,_0x30135a);
this['drawShape']();

},'drawShape':function(){
var _0x1ed257=ig['system']['context'];
_0x1ed257['save']();
var _0x126aa4=this['titleText'],_0x2f8162=this['letterSpacing'],_0x106c19=this['fontSize'];
_0x1ed257['font']=_0x106c19+'px\x20'+this['fontType'];
_0x1ed257['miterLimit']=0x2;
this['width']=_0x1ed257['measureText'](_0x126aa4)['width']+(_0x126aa4['length']-0x1)*_0x2f8162;
this['height']=this['fontSize'];
var _0x10ca39=_0x1ed257['createLinearGradient'](0x0,0x0,0x0,0.7*_0x106c19);
_0x10ca39['addColorStop'](0x0,this['gradationColors'][0x0]);
_0x10ca39['addColorStop'](0x1,this['gradationColors'][0x1]);
_0x1ed257['fillStyle']=_0x10ca39;
for(var _0x106c19=0.8*_0x106c19,_0x446ba1=_0x10ca39=0x0;
_0x446ba1<_0x126aa4['length'];
_0x446ba1++){
var _0x13b633=_0x126aa4[_0x446ba1],_0x1a6370=_0x1ed257['measureText'](_0x13b633)['width'];
_0x1ed257['strokeStyle']=this['strokeColors'][0x0];
_0x1ed257['lineWidth']=this['strokeWidths'][0x0];
_0x1ed257['strokeText'](_0x13b633,_0x10ca39,_0x106c19);
_0x10ca39+=_0x1a6370+_0x2f8162;

}for(_0x446ba1=_0x10ca39=0x0;
_0x446ba1<_0x126aa4['length'];
_0x446ba1++)_0x13b633=_0x126aa4[_0x446ba1],_0x1a6370=_0x1ed257['measureText'](_0x13b633)['width'],_0x1ed257['strokeStyle']=this['strokeColors'][0x1],_0x1ed257['lineWidth']=this['strokeWidths'][0x1],_0x1ed257['strokeText'](_0x13b633,_0x10ca39,_0x106c19),_0x10ca39+=_0x1a6370+_0x2f8162;
for(_0x446ba1=_0x10ca39=0x0;
_0x446ba1<_0x126aa4['length'];
_0x446ba1++)_0x13b633=_0x126aa4[_0x446ba1],_0x1a6370=_0x1ed257['measureText'](_0x13b633)['width'],_0x1ed257['fillText'](_0x13b633,_0x10ca39,_0x106c19),_0x10ca39+=_0x1a6370+_0x2f8162;
_0x1ed257['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.gameplay-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.ball','game.entities.objects.goal','game.entities.objects.keeper','game.entities.objects.options','game.entities.objects.result','game.entities.objects.gradation-text')['defines'](function(){
EntityGameplayCtrl=EntityPageController['extend']({
'enableActions':!0x0,'increaseSpeedOnce':!0x1,'init':function(_0x38b061,_0x34edee,_0x5d683a){
this['parent'](_0x38b061,_0x34edee,_0x5d683a);
ig['global']['wm']||this['create']();

},'create':function(){
this['gameOver']=this['gamePaused']=this['gameStart']=!0x1;
this['countDown']=0x3;
this['pageReady']=!0x1;
this['emojiTimer']=this['curTime']=this['score']=0x0;
this['maxEmojiTimer']=0.3;
this['countEmoji']=0x0;
this['emojiStartSide']=this['emojiFrameName']='';
this['curKickTimer']=this['maxKickTimer']=0xa;
this['wordFinishedOnComplete']=null;
this['emojiTweens']=[];
this['currCursor']=new Vector2(0x0,0x0);
this['releaseCursor']=new Vector2(0x0,0x0);
this['minValidSwipe']=0xa;
this['minSwipeDist']=0x64;
ig['ua']['mobile']||(this['minSwipeDist']=0x46);
this['hasMove']=!0x1;
this['curLife']=this['fullLife']=0x3;
this['bgClicked']=!0x1;
this['bg']=ig['CallAsset']['addSprite'](0x0,0x0,'bg');
this['bg']['anchor']['setTo'](0.5);
this['bg']['inputEnabled']=!0x0;
this['bg']['isResponsive']=!0x1;
this['bg']['onClick']['add'](this['bgClick'],this);
this['bg']['onRelease']['add'](this['bgReleased'],this);
this['gBG']['add'](this['bg']);
this['gInGame']=ig['game']['addGroup']();
this['gUI']=ig['game']['addGroup']();
this['goal']=ig['CallAsset']['addFrame'](this['centerX'],0.5*this['gh'],'ingame/soccer-goal',{

},EntityGoal);
this['goal']['anchor']['setTo'](0.5,0x1);
this['keeper']=ig['CallAsset']['addFrame'](this['goal']['x'],this['goal']['y']-0x1,'ingame/small-goalkeeper1',{
'goalEntity':this['goal']
},EntityKeeper);
this['keeper']['anchor']['setTo'](0.5,0x1);
this['keeperShadow']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['keeper']['x'],this['keeper']['y']);
this['keeperShadow']['anchor']['setTo'](0.5);
this['keeperShadow']['setShape'](0.8*this['keeper']['size']['x'],0x1e);
this['keeperShadow']['drawShape']=function(){
var _0x3dbe07=ig['system']['context'];
_0x3dbe07['save']();
_0x3dbe07['beginPath']();
_0x3dbe07['ellipse'](this['width']/0x2,this['height']/0x2,this['width']/0x2,this['height']/0x2,0x0,0x0,0x2*Math['PI']);
_0x3dbe07['globalAlpha']=0.4*this['alpha'];
_0x3dbe07['fill']();
_0x3dbe07['restore']();

}['bind'](this['keeperShadow']);
this['gInGame']['add'](this['keeperShadow']);
this['gInGame']['add'](this['goal']);
this['gInGame']['add'](this['keeper']);
this['gHearts']=ig['game']['addGroup'](0x14,0xa);
this['gHearts']['isResponsive']=!0x1;
this['gUI']['add'](this['gHearts']);
this['hearts']=[];
for(var _0x15d65c=0x0;
_0x15d65c<this['fullLife'];
_0x15d65c++){
var _0x42618b=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/heart');
_0x42618b['isResponsive']=!0x1;
this['gHearts']['add'](_0x42618b);
_0x42618b['x']=1.1*_0x42618b['size']['x']*_0x15d65c;
this['hearts']['push'](_0x42618b);

}this['scoreBg']=ig['CallAsset']['addFrameImage'](0x0,0xa,'ingame/scoreboard');
this['scoreBg']['isResponsive']=!0x1;
this['scoreBg']['anchor']['setTo'](0.5);
this['scoreBg']['y']+=0.5*this['scoreBg']['size']['y'];
this['gUI']['add'](this['scoreBg']);
this['showScore']=ig['game']['addText'](0x0,0x0,this['score']+'',0x46,fonts['font2'],{
'fill':'#faa62a'
});
this['showScore']['anchor']['setTo'](0.5);
this['showScore']['isResponsive']=!0x1;
this['scoreBg']['addChild'](this['showScore']);
this['pauseBtn']=ig['CallAsset']['addFrame'](0x0,0xa,'ingame/ui/pausebtn',{

},EntityClickBtn);
this['pauseBtn']['y']+=0.5*this['pauseBtn']['size']['y'];
this['pauseBtn']['isResponsive']=!0x1;
this['pauseBtn']['onStartClick']['add'](function(){
this['greyBg']['visible']=!0x0;

},this);
this['pauseBtn']['onClick']['add'](function(){
this['gPause']['appear']();

},this);
this['gUI']['add'](this['pauseBtn']);
this['pauseBtn']['inputEnabled']=!0x1;
this['gAlert']=ig['game']['addGroup']();
this['gAlert']['isResponsive']=!0x1;
this['gAlert']['visible']=!0x1;
this['gUI']['add'](this['gAlert']);
this['showKickTimer']=ig['game']['addText'](0x0,0x0,'0',0x64,fonts['font1']);
this['showKickTimer']['anchor']['setTo'](0.5,0x0);
this['showKickTimer']['isResponsive']=this['gAlert']['isResponsive'];
this['showKickTimer']['fill']='#2842f3';
this['showKickTimer']['stroke']='white';
this['showKickTimer']['strokeThickness']=0x3;
this['gAlert']['add'](this['showKickTimer']);
this['gAlert']['size']['y']=this['showKickTimer']['y']+this['showKickTimer']['fontSize'];
this['cdText']=ig['game']['addText'](this['centerX'],this['centerY'],'',0xc8,fonts['font1']);
this['cdText']['anchor']['setTo'](0.5);
this['cdText']['fill']='#2842f3';
this['cdText']['stroke']='white';
this['cdText']['strokeThickness']=0x5;
this['gUI']['add'](this['cdText']);
this['createGreyBg']();
this['gPause']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityOptions);
this['gPause']['pauseMode']();
this['gFront']['add'](this['gPause']);
this['respawnBall']();
this['gCont']['add'](this['gInGame']);
this['gCont']['add'](this['gUI']);
this['changeOnOrientationChange']();

},'countDownTimer':function(){
var _0x3b4b15=this['countDown']+'';
0x0==this['countDown']?(_0x3b4b15=_STRINGS['Game']['start'],this['cdText']['fontSize']-=0x1e,csound['sfxPlay']('whistle')):0x0<this['countDown']&&csound['sfxPlay']('countdown');
this['cdText']['setText'](_0x3b4b15);
this['cdText']['scale']['setTo'](1.7);
new ig['TweenDef'](this['cdText']['scale'])['to']({
'x':0x1,'y':0x1
},0xfa)['onComplete'](function(){
this['timeEvent']['add'](0.35,function(){
this['countDown']--;
0x0>this['countDown']?(this['cdText']['kill'](),this['startGame']()):this['countDownTimer']();

},this);

}['bind'](this))['start']();

},'bgClick':function(){
this['enableActions']&&this['gameStart']&&!this['gameOver']&&!this['gamePaused']&&!this['bgClicked']&&(this['bgClicked']=!0x0,this['currCursor']['x']=ig['game']['pointer']['pos']['x'],this['currCursor']['y']=ig['game']['pointer']['pos']['y']);

},'bgReleased':function(){
if(this['enableActions']&&this['gameStart']&&!this['gameOver']&&!this['gamePaused']&&this['bgClicked']&&!this['ball']['isKicked']&&this['bg']['inputEnabled']){
this['bgClicked']=!0x1;
this['releaseCursor']['x']=ig['game']['pointer']['pos']['x'];
this['releaseCursor']['y']=ig['game']['pointer']['pos']['y'];
if(!this['hasMove']){
var _0x3853cd=this['releaseCursor']['x']-this['currCursor']['x'],_0x867e69=Math['abs'](this['currCursor']['y']-this['releaseCursor']['y']),_0x4df49b='',_0x4df49b=this['currCursor']['x']<this['releaseCursor']['x']?'right':'left';
ig['game']['math']['distance'](this['currCursor']['x'],this['currCursor']['y'],this['releaseCursor']['x'],this['releaseCursor']['y'])>=this['minSwipeDist']&&(this['currCursor']['y']<this['releaseCursor']['y']?this['hasMove']=!0x0:(this['currCursor']['x']<this['releaseCursor']['x']&&(_0x3853cd+=0.5*this['ball']['size']['x']),this['ball']['move'](_0x3853cd,_0x867e69,_0x4df49b),this['hasMove']=!0x0,this['tutorHand']['exists']&&this['tutorHand']['kill']()));

}this['hasMove']=!0x1;

}
},'respawnBall':function(){
this['gameOver']||(this['ball']=ig['CallAsset']['addFrame'](this['centerX'],0.8*this['gh'],'ingame/ball-1',{
'goalEntity':this['goal'],'keeperEntity':this['keeper']
},EntityBall),this['gInGame']['add'](this['ball']));

},'startGame':function(){
this['gameStart']=!0x0;
this['pauseBtn']['inputEnabled']=!0x0;
this['keeper']['startMovement']=!0x0;
this['keeper']['startMoving']();
this['tutorHand']=ig['CallAsset']['addFrameImage'](this['ball']['x']-0xa,this['ball']['y']-0xa,'ingame/hand-1');
this['gUI']['add'](this['tutorHand']);
this['handTween']=null;
this['tweenHand']();

},'tweenHand':function(){
if(this['tutorHand']['exists']){
this['tutorHand']['y']=this['ball']['y']-0xa;
var _0x9e4ecf=this['tutorHand']['y']-0xb4;
this['handTween']=new ig['TweenDef'](this['tutorHand'])['to']({
'y':_0x9e4ecf
},0x320)['onComplete'](function(){
this['handTween']=null;
this['timeEvent']['add'](0.3,this['tweenHand'],this);

}['bind'](this))['start']();

}
},'endGame':function(){
csound['sfxPlay']('whistle');
this['gameOver']=!0x0;
this['bg']['inputEnabled']=!0x1;
this['timeEvent']['add'](0.5,function(){
this['gResult']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityResult);
this['gFront']['add'](this['gResult']);

},this);

},'floatingWord':function(_0x4fbc85,_0x4cf0e5){
var _0x453876='',_0x15ae85=['#849efe','#2842f3'],_0x2ac062=['#654d4c','black'];
'goal'==_0x4fbc85?(_0x453876=ig['game']['rnd']['pick'](_STRINGS['Game']['goal']),_0x15ae85=['#f58a2a','#fedf7f'],_0x2ac062=['#654d4c','black']):'miss'==_0x4fbc85?_0x453876=ig['game']['rnd']['pick'](_STRINGS['Game']['miss']):'block'==_0x4fbc85?_0x453876=ig['game']['rnd']['pick'](_STRINGS['Game']['block']):'timeout'==_0x4fbc85&&(_0x453876=_STRINGS['Game']['misskick']);
this['wordFinishedOnComplete']=_0x4cf0e5;
_0x453876=ig['game']['spawnEntity'](EntityGradationText,this['centerX'],this['centerY'],{
'gradationColors':_0x15ae85,'strokeColors':_0x2ac062,'strokeWidths':[0xa,0x5],'letterSpacing':0x4,'titleText':_0x453876,'fontType':fonts['font1'],'fontSize':0x46
});
_0x453876['anchor']['setTo'](0.5);
_0x453876['scale']['setTo'](0x0);
this['gUI']['add'](_0x453876);
_0x15ae85=new ig['TweenDef'](_0x453876)['to']({
'alpha':0x0
},0x12c)['delay'](0x1f4)['onComplete'](function(){
curState()['wordFinishedOnComplete']&&curState()['wordFinishedOnComplete']();
curState()['wordFinishedOnComplete']=null;
this['kill']();

}['bind'](_0x453876));
_0x15ae85=new ig['TweenDef'](_0x453876['scale'])['to']({
'x':0x1,'y':0x1
},0x96)['chain'](_0x15ae85);
new ig['TweenDef'](_0x453876['scale'])['to']({
'x':1.2,'y':1.2
},0x96)['chain'](_0x15ae85)['start']();

},'floatingEmoji':function(_0x472f6b,_0x1f23ac,_0x1be705){
var _0x54da77=ig['game']['rnd']['realInRange'](0.6*ig['system']['height'],0.8*ig['system']['height']);
void 0x0==_0x1be705?(_0x1be705='good-',_0x472f6b||(_0x1be705='bad-'),_0x1be705+=+ig['game']['rnd']['integerInRange'](0x1,0x3)):_0x54da77=0.6*ig['system']['height'];
_0x472f6b=ig['CallAsset']['addFrameImage'](0x0,_0x54da77,'ingame/emojis/'+_0x1be705);
_0x472f6b['anchor']['setTo'](0.5);
_0x472f6b['isResponsive']=!0x1;
_0x472f6b['x']-=0.5*_0x472f6b['size']['x'];
this['gUI']['add'](_0x472f6b);
_0x1be705=(ig['system']['width']+0.6*_0x472f6b['size']['x'])/0x4;
var _0x3e948c=0x14;
'up'==_0x1f23ac&&(_0x3e948c*=-0x1);
_0x1f23ac=[];
for(var _0x54da77=[],_0x1712ee=0x0;
0x4>_0x1712ee;
_0x1712ee++){
var _0x21e352=0x0==_0x1712ee%0x2?_0x472f6b['y']+_0x3e948c:_0x472f6b['y']-_0x3e948c;
_0x1f23ac['push'](_0x472f6b['x']+_0x1be705+_0x1712ee*_0x1be705);
_0x54da77['push'](_0x21e352);

}_0x1be705=0x9c4;
ig['game']['isPortrait']&&(_0x1be705=0x5dc);
_0x54da77=new ig['TweenDef'](_0x472f6b)['to']({
'x':_0x1f23ac,'y':_0x54da77
},_0x1be705)['interpolation'](ig['Tween']['Interpolation']['CatmullRom'])['onComplete'](function(){
this['kill']();

}['bind'](_0x472f6b))['start']();
this['emojiTweens']['push'](_0x54da77);

},'changeOnOrientationChange':function(){
this['bg']['x']=ig['system']['width']/0x2;
this['bg']['y']=ig['system']['height']/0x2;
this['bg']['width']<ig['system']['width']&&this['bg']['scale']['setTo'](ig['system']['width']/this['bg']['width']);
this['pauseBtn']['x']=ig['system']['width']-this['gHearts']['x']-0.5*this['pauseBtn']['width'];
if(ig['game']['isPortrait']){
var _0x2f29d9=this['hearts'][this['hearts']['length']-0x1],_0x2f29d9=_0x2f29d9['x']+_0x2f29d9['width']*(0x1-_0x2f29d9['anchor']['x']);
this['scoreBg']['x']=this['gHearts']['x']+_0x2f29d9+0.5*(this['pauseBtn']['x']-0.5*this['pauseBtn']['width']-(this['gHearts']['x']+_0x2f29d9));
this['gAlert']['y']=ig['system']['height']-this['gHearts']['y']-this['gAlert']['size']['y'];

}else this['scoreBg']['x']=ig['system']['width']/0x2,this['gAlert']['y']=this['ball']['pos']['y']-this['gAlert']['size']['y']-0x5;
this['gAlert']['x']=ig['system']['width']/0x2;

},'update':function(){
this['parent']();
!ig['game']['transition']['isRunning']&&!ig['game']['transition']['isClosed']&&!this['pageReady']&&(this['pageReady']=!0x0,this['countDownTimer']());
if(this['gameStart']&&!this['gameOver']&&!this['gamePaused'])if(this['curTime']+=ig['system']['tick'],0xa<this['curTime']&&'big'==this['keeper']['currentSize']&&(this['emojiTimer']<this['maxEmojiTimer']&&0x3>this['countEmoji'])&&(this['emojiTimer']+=ig['system']['tick'],this['emojiTimer']>=this['maxEmojiTimer']&&(this['floatingEmoji']('neutral',this['emojiStartSide'],this['emojiFrameName']),this['emojiTimer']=0x0,this['countEmoji']++)),this['ball']['isKicked'])this['gAlert']['visible']=!0x1,this['curKickTimer']=this['maxKickTimer'];
else if(0x0<this['curKickTimer']){
this['curKickTimer']-=ig['system']['tick'];
0x5>this['curKickTimer']&&!this['gAlert']['visible']&&(this['gAlert']['visible']=!0x0);
if(this['gAlert']['visible']){
var _0x12635c=parseInt(this['curKickTimer'])+0x1;
_0x12635c!=this['showKickTimer']['showText']&&csound['sfxPlay']('countdown');
this['showKickTimer']['setText'](_0x12635c);

}0x0>=this['curKickTimer']&&(csound['sfxPlay']('aww'),this['ball']['visible']=!0x1,this['bg']['inputEnabled']=!0x1,this['tutorHand']['exists']&&this['tutorHand']['kill'](),this['showKickTimer']['setText']('0'),this['floatingWord']('timeout',function(){
this['bg']['inputEnabled']=!0x0;
!this['gameOver']&&!this['ball']['isKicked']&&(this['curKickTimer']=this['maxKickTimer'],this['ball']['visible']=!0x0);

}['bind'](this)),this['timeEvent']['add'](0.5,function(){
this['gAlert']['visible']=!0x1;

},this),this['curLife']--,0x0>=this['curLife']&&this['timeEvent']['add'](0.6,this['endGame'],this));

}this['keeperShadow']['x']=this['keeper']['x'];
this['showScore']['setText'](this['score']);
for(_0x12635c=0x0;
_0x12635c<this['hearts']['length'];
_0x12635c++)this['hearts'][_0x12635c]['frameName']=_0x12635c<this['curLife']?'ingame/heart':'ingame/heart-off';

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.gameplay')['requires']('impact.image','game.entities.controllers.gameplay-ctrl')['defines'](function(){
LevelGameplay={
'entities':[{
'type':'EntityGameplayCtrl','x':0x398,'y':0xb8
}],'layer':[]
};
LevelGameplayResources=[];

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.addon.state-addon','plugins.tweener','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.mainmenu','game.levels.gameplay')['defines'](function(){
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
'name':'MJS-FlickSoccer','version':'1.0.3','frameworkVersion':'1.0.14','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['prepareGame']();
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0.8,'music':0.5,'level':0x1,'highscore':0x0,'bgmMute':![],'sfxMute':![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x541f9a=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x541f9a,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x541f9a);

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

}catch(_0x22ef5c){
console['log'](_0x22ef5c);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
this['director']=new ig['Director'](this,[LevelOpening,LevelMainmenu,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x2336fe){
console['log'](_0x2336fe);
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

},'showOverlay':function(_0x4d0e8c){
for(i=0x0;
i<_0x4d0e8c['length'];
i++){
if($('#'+_0x4d0e8c[i]))$('#'+_0x4d0e8c[i])['show']();
if(document['getElementById'](_0x4d0e8c[i]))document['getElementById'](_0x4d0e8c[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x15b30c){
for(i=0x0;
i<_0x15b30c['length'];
i++){
if($('#'+_0x15b30c[i]))$('#'+_0x15b30c[i])['hide']();
if(document['getElementById'](_0x15b30c[i]))document['getElementById'](_0x15b30c[i])['style']['visibility']='hidden';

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
for(var _0x4b6533=0x0;
_0x4b6533<this['entities']['length'];
_0x4b6533++){
if(this['entities'][_0x4b6533]['ignorePause']){
this['entities'][_0x4b6533]['update']();

}
}
},'checkWhilePaused':function(){
var _0x4b730b={

};
for(var _0xfa39d1=0x0;
_0xfa39d1<this['entities']['length'];
_0xfa39d1++){
var _0x2c84b6=this['entities'][_0xfa39d1];
if(_0x2c84b6['ignorePause']){
if(_0x2c84b6['type']==ig['Entity']['TYPE']['NONE']&&_0x2c84b6['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x2c84b6['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x407840={

},_0x24efbb=Math['floor'](_0x2c84b6['pos']['x']/this['cellSize']),_0x37cf59=Math['floor'](_0x2c84b6['pos']['y']/this['cellSize']),_0x437cbf=Math['floor']((_0x2c84b6['pos']['x']+_0x2c84b6['size']['x'])/this['cellSize'])+0x1,_0x3a845c=Math['floor']((_0x2c84b6['pos']['y']+_0x2c84b6['size']['y'])/this['cellSize'])+0x1;
for(var _0x194666=_0x24efbb;
_0x194666<_0x437cbf;
_0x194666++){
for(var _0x4a49a5=_0x37cf59;
_0x4a49a5<_0x3a845c;
_0x4a49a5++){
if(!_0x4b730b[_0x194666]){
_0x4b730b[_0x194666]={

};
_0x4b730b[_0x194666][_0x4a49a5]=[_0x2c84b6];

}else if(!_0x4b730b[_0x194666][_0x4a49a5]){
_0x4b730b[_0x194666][_0x4a49a5]=[_0x2c84b6];

}else{
var _0x2337c3=_0x4b730b[_0x194666][_0x4a49a5];
for(var _0x536b87=0x0;
_0x536b87<_0x2337c3['length'];
_0x536b87++){
if(_0x2c84b6['touches'](_0x2337c3[_0x536b87])&&!_0x407840[_0x2337c3[_0x536b87]['id']]){
_0x407840[_0x2337c3[_0x536b87]['id']]=!![];
ig['Entity']['checkPair'](_0x2c84b6,_0x2337c3[_0x536b87]);

}
}_0x2337c3['push'](_0x2c84b6);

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

},'clearCanvas':function(_0x4eb755,_0x2a0ea3,_0x5d906d){
var _0x5dd584=_0x4eb755['canvas'];
_0x4eb755['clearRect'](0x0,0x0,_0x2a0ea3,_0x5d906d);
_0x5dd584['style']['display']='none';
_0x5dd584['offsetHeight'];
_0x5dd584['style']['display']='inherit';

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
},'debugCL':function(_0x281d28){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x281d28);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x281d28);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x281d28);

}this['debugLine']++;

}console['log'](_0x281d28);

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
var _0x589718=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x589718,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x589718,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

