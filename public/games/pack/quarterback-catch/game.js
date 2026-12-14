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
'play':'PLAY','chance':'Attempts','catch':'Points','notifhome':'Quit\x20game?','start':'START','ready':'READY','gameover':'Game\x20Over','score':'Score','bestscore':'Best\x20Score:\x20%1','tutordesktop':'Move\x20the\x20hands\x20with\x20your\x20cursor','tutormobile':'Tap\x20and\x20drag\x20to\x20move\x20the\x20hands','tutor2':'Catch\x20the\x20ball\x20to\x20score\x20a\x20point','tutor3':'Don\x27t\x20fumble!','successRibbon':'Awesome;
Nice\x20catch;
Pro\x20Catch!;
Killer\x20instinct;
Dominating;
Powerful'['split'](';
'),'failRibbon':'Missed;
Try\x20Again;
Fumbled!;
Sloppy;
Focus!;
Rookie\x20Mistake'['split'](';
')
}
};
var _SPRITESHEET={
'ingame':{
'frames':[{
'frame':{
'y':0xe3,'x':0x235,'w':0xc3,'h':0xe0
},'rotated':!0x1,'filename':'ingame/ball/0','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x4,'w':0xc3,'h':0xe0
}
},{
'frame':{
'y':0x2f6,'x':0x2ea,'w':0xc3,'h':0xdf
},'rotated':!0x1,'filename':'ingame/ball/1','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x5,'w':0xc3,'h':0xdf
}
},{
'frame':{
'y':0x1c5,'x':0x346,'w':0xc3,'h':0xdf
},'rotated':!0x1,'filename':'ingame/ball/2','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x4,'w':0xc3,'h':0xdf
}
},{
'frame':{
'y':0x1,'x':0x2fb,'w':0xc6,'h':0xdf
},'rotated':!0x1,'filename':'ingame/ball/3','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x4,'w':0xc6,'h':0xdf
}
},{
'frame':{
'y':0x1,'x':0x235,'w':0xc4,'h':0xe0
},'rotated':!0x1,'filename':'ingame/ball/4','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x4,'w':0xc4,'h':0xe0
}
},{
'frame':{
'y':0xe2,'x':0x3bf,'w':0xc3,'h':0xdf
},'rotated':!0x1,'filename':'ingame/ball/5','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x5,'w':0xc3,'h':0xdf
}
},{
'frame':{
'y':0x1c6,'x':0x1bd,'w':0xc2,'h':0xe2
},'rotated':!0x1,'filename':'ingame/ball/6','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x4,'w':0xc2,'h':0xe2
}
},{
'frame':{
'y':0x1c5,'x':0x281,'w':0xc3,'h':0xe0
},'rotated':!0x1,'filename':'ingame/ball/7','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x4,'w':0xc3,'h':0xe0
}
},{
'frame':{
'y':0xe3,'x':0x2fa,'w':0xc3,'h':0xe0
},'rotated':!0x1,'filename':'ingame/ball/8','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x5,'w':0xc3,'h':0xe0
}
},{
'frame':{
'y':0x1,'x':0x487,'w':0xc6,'h':0xde
},'rotated':!0x1,'filename':'ingame/ball/9','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x1,'w':0xc6,'h':0xde
}
},{
'frame':{
'y':0x1,'x':0x3c3,'w':0xc2,'h':0xdf
},'rotated':!0x1,'filename':'ingame/ball/10','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x4,'w':0xc2,'h':0xdf
}
},{
'frame':{
'y':0x2f9,'x':0x224,'w':0xc4,'h':0xe0
},'rotated':!0x1,'filename':'ingame/ball/11','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x4,'w':0xc4,'h':0xe0
}
},{
'frame':{
'y':0xe2,'x':0x484,'w':0xc2,'h':0xdf
},'rotated':!0x1,'filename':'ingame/ball/12','trimmed':!0x0,'sourceSize':{
'h':0xe4,'w':0xcb
},'spriteSourceSize':{
'y':0x1,'x':0x6,'w':0xc2,'h':0xdf
}
},{
'frame':{
'y':0x2aa,'x':0x20f,'w':0x4d,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-close','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x1,'w':0x4d,'h':0x4d
}
},{
'frame':{
'y':0x2aa,'x':0x25e,'w':0x4d,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-home','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x1,'w':0x4d,'h':0x4d
}
},{
'frame':{
'y':0x2a7,'x':0x2ad,'w':0x4d,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-moregames','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x1,'w':0x4d,'h':0x4d
}
},{
'frame':{
'y':0x2a7,'x':0x2fc,'w':0x4d,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-next','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x1,'w':0x4d,'h':0x4d
}
},{
'frame':{
'y':0x2aa,'x':0x1bd,'w':0x50,'h':0x50
},'rotated':!0x1,'filename':'ingame/btn-no','trimmed':!0x1,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x50,'h':0x50
}
},{
'frame':{
'y':0x2a6,'x':0x34b,'w':0x4d,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-paused','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x1,'w':0x4d,'h':0x4d
}
},{
'frame':{
'y':0x3a8,'x':0x675,'w':0x4b,'h':0x4b
},'rotated':!0x1,'filename':'ingame/btn-replay','trimmed':!0x1,'sourceSize':{
'h':0x4b,'w':0x4b
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x4b,'h':0x4b
}
},{
'frame':{
'y':0x15d,'x':0x606,'w':0x5d,'h':0x5b
},'rotated':!0x1,'filename':'ingame/btn-select1','trimmed':!0x0,'sourceSize':{
'h':0x5c,'w':0x5d
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x5d,'h':0x5b
}
},{
'frame':{
'y':0x15d,'x':0x665,'w':0x5d,'h':0x5b
},'rotated':!0x1,'filename':'ingame/btn-select2','trimmed':!0x0,'sourceSize':{
'h':0x5c,'w':0x5d
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x5d,'h':0x5b
}
},{
'frame':{
'y':0x291,'x':0x538,'w':0x4c,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-settings','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x2,'w':0x4c,'h':0x4d
}
},{
'frame':{
'y':0x2a6,'x':0x39a,'w':0x4d,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-soundoff','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x1,'w':0x4d,'h':0x4d
}
},{
'frame':{
'y':0x2a6,'x':0x3e9,'w':0x4d,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-soundon','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x1,'w':0x4d,'h':0x4d
}
},{
'frame':{
'y':0x291,'x':0x586,'w':0x4c,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-tutorial','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x2,'w':0x4c,'h':0x4d
}
},{
'frame':{
'y':0x291,'x':0x438,'w':0xfe,'h':0x5a
},'rotated':!0x1,'filename':'ingame/btn-txt','trimmed':!0x1,'sourceSize':{
'h':0x5a,'w':0xfe
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xfe,'h':0x5a
}
},{
'frame':{
'y':0x359,'x':0x675,'w':0x4d,'h':0x4d
},'rotated':!0x1,'filename':'ingame/btn-yes','trimmed':!0x0,'sourceSize':{
'h':0x50,'w':0x50
},'spriteSourceSize':{
'y':0x1,'x':0x1,'w':0x4d,'h':0x4d
}
},{
'frame':{
'y':0xd7,'x':0x606,'w':0xbf,'h':0x84
},'rotated':!0x1,'filename':'ingame/gloves','trimmed':!0x1,'sourceSize':{
'h':0x84,'w':0xbf
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0xbf,'h':0x84
}
},{
'frame':{
'y':0x1c3,'x':0x40b,'w':0x2bc,'h':0x5e
},'rotated':!0x1,'filename':'ingame/header','trimmed':!0x0,'sourceSize':{
'h':0x5f,'w':0x2bc
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x2bc,'h':0x5e
}
},{
'frame':{
'y':0x3c4,'x':0x3af,'w':0x13d,'h':0x2f
},'rotated':!0x1,'filename':'ingame/loading-bar','trimmed':!0x0,'sourceSize':{
'h':0x43,'w':0x151
},'spriteSourceSize':{
'y':0xa,'x':0xa,'w':0x13d,'h':0x2f
}
},{
'frame':{
'y':0x3b5,'x':0x526,'w':0x14d,'h':0x3f
},'rotated':!0x1,'filename':'ingame/loading-bg','trimmed':!0x0,'sourceSize':{
'h':0x43,'w':0x151
},'spriteSourceSize':{
'y':0x2,'x':0x2,'w':0x14d,'h':0x3f
}
},{
'frame':{
'y':0x291,'x':0x675,'w':0x53,'h':0xc6
},'rotated':!0x1,'filename':'ingame/player-ball/0','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0xd,'x':0x11,'w':0x53,'h':0xc6
}
},{
'frame':{
'y':0x2ed,'x':0x526,'w':0x56,'h':0xc6
},'rotated':!0x1,'filename':'ingame/player-ball/1','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0xd,'x':0x13,'w':0x56,'h':0xc6
}
},{
'frame':{
'y':0x2ed,'x':0x471,'w':0x5a,'h':0xca
},'rotated':!0x1,'filename':'ingame/player-ball/2','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0xe,'x':0x13,'w':0x5a,'h':0xca
}
},{
'frame':{
'y':0x2f5,'x':0x3af,'w':0x67,'h':0xcd
},'rotated':!0x1,'filename':'ingame/player-ball/3','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0xd,'x':0xd,'w':0x67,'h':0xcd
}
},{
'frame':{
'y':0x1,'x':0x613,'w':0x5f,'h':0xcf
},'rotated':!0x1,'filename':'ingame/player-ball/4','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0xd,'x':0x4,'w':0x5f,'h':0xcf
}
},{
'frame':{
'y':0x1,'x':0x674,'w':0x55,'h':0xcd
},'rotated':!0x1,'filename':'ingame/player-ball/5','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0x10,'x':0x4,'w':0x55,'h':0xcd
}
},{
'frame':{
'y':0xd7,'x':0x5b1,'w':0x53,'h':0xd2
},'rotated':!0x1,'filename':'ingame/player-ball/6','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0x10,'x':0x8,'w':0x53,'h':0xd2
}
},{
'frame':{
'y':0x2f5,'x':0x418,'w':0x57,'h':0xcd
},'rotated':!0x1,'filename':'ingame/player-ball/7','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0x10,'x':0xe,'w':0x57,'h':0xcd
}
},{
'frame':{
'y':0x1,'x':0x5ae,'w':0x63,'h':0xd4
},'rotated':!0x1,'filename':'ingame/player-ball/8','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0x9,'x':0xb,'w':0x63,'h':0xd4
}
},{
'frame':{
'y':0xe1,'x':0x548,'w':0x67,'h':0xdc
},'rotated':!0x1,'filename':'ingame/player-ball/9','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0x0,'x':0xb,'w':0x67,'h':0xdc
}
},{
'frame':{
'y':0x1,'x':0x54f,'w':0x5d,'h':0xd6
},'rotated':!0x1,'filename':'ingame/player-ball/10','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0xc,'x':0x12,'w':0x5d,'h':0xd6
}
},{
'frame':{
'y':0x2ed,'x':0x4cd,'w':0x57,'h':0xc9
},'rotated':!0x1,'filename':'ingame/player-ball/11','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0xd,'x':0x13,'w':0x57,'h':0xc9
}
},{
'frame':{
'y':0x2e0,'x':0x57e,'w':0x52,'h':0xc6
},'rotated':!0x1,'filename':'ingame/player-ball/12','trimmed':!0x0,'sourceSize':{
'h':0xe2,'w':0x78
},'spriteSourceSize':{
'y':0xd,'x':0x12,'w':0x52,'h':0xc6
}
},{
'frame':{
'y':0x1,'x':0x1,'w':0x232,'h':0x1c3
},'rotated':!0x1,'filename':'ingame/popup1','trimmed':!0x1,'sourceSize':{
'h':0x1c3,'w':0x232
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x232,'h':0x1c3
}
},{
'frame':{
'y':0x1c6,'x':0x1,'w':0x1ba,'h':0x137
},'rotated':!0x1,'filename':'ingame/popup2','trimmed':!0x1,'sourceSize':{
'h':0x137,'w':0x1ba
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x1ba,'h':0x137
}
},{
'frame':{
'y':0x223,'x':0x40b,'w':0x2b5,'h':0x6c
},'rotated':!0x1,'filename':'ingame/text-bg','trimmed':!0x1,'sourceSize':{
'h':0x6c,'w':0x2b5
},'spriteSourceSize':{
'y':0x0,'x':0x0,'w':0x2b5,'h':0x6c
}
},{
'frame':{
'y':0x2ff,'x':0x1,'w':0x221,'h':0xe7
},'rotated':!0x1,'filename':'ingame/title','trimmed':!0x0,'sourceSize':{
'h':0xeb,'w':0x221
},'spriteSourceSize':{
'y':0x2,'x':0x0,'w':0x221,'h':0xe7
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
var _0x57e388=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x5b1db2=_0x57e388['MobileAdInGamePreroll'],_0x5681b6=_0x5b1db2+_0x57e388['MobileAdInGamePreroll2'],_0x57e388=_0x5681b6+_0x57e388['MobileAdInGamePreroll3'],_0x10e703=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x10e703);
_0x10e703<=_0x5b1db2?this['selectedOverlayName']='MobileAdInGamePreroll':_0x10e703<=_0x5681b6?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x10e703<=_0x57e388&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x361406){
var _0x3b9f68=_0x361406,_0x3ef5a5=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x3b9f68+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x3b9f68--;
0x0>_0x3b9f68&&(clearInterval(_0x3ef5a5),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x3b583b=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x3d5e91=_0x3b583b['MobileAdInGameHeader'],_0x28abba=_0x3d5e91+_0x3b583b['MobileAdInGameHeader2'],_0x3b583b=_0x28abba+_0x3b583b['MobileAdInGameHeader3'],_0x422eaa=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x422eaa);
_0x422eaa<=_0x3d5e91?this['selectedOverlayName']='MobileAdInGameHeader':_0x422eaa<=_0x28abba?this['selectedOverlayName']='MobileAdInGameHeader2':_0x422eaa<=_0x3b583b&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5945af){
var _0x2afa6b=setInterval(function(){
_0x5945af--;
0x0>_0x5945af&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x2afa6b));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x43bd77=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x598d1e=_0x43bd77['MobileAdInGameFooter'],_0xe67fae=_0x598d1e+_0x43bd77['MobileAdInGameFooter2'],_0x43bd77=_0xe67fae+_0x43bd77['MobileAdInGameFooter3'],_0x55ce9c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x55ce9c);
_0x55ce9c<=_0x598d1e?this['selectedOverlayName']='MobileAdInGameFooter':_0x55ce9c<=_0xe67fae?this['selectedOverlayName']='MobileAdInGameFooter2':_0x55ce9c<=_0x43bd77&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x594b7b){
var _0x2b7fb5=setInterval(function(){
_0x594b7b--;
0x0>_0x594b7b&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2b7fb5));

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
var _0x3463f0=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x8299f4=_0x3463f0['MobileAdInGameEnd'],_0x1294af=_0x8299f4+_0x3463f0['MobileAdInGameEnd2'],_0x3463f0=_0x1294af+_0x3463f0['MobileAdInGameEnd3'],_0x2ba1f9=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2ba1f9);
_0x2ba1f9<=_0x8299f4?this['selectedOverlayName']='MobileAdInGameEnd':_0x2ba1f9<=_0x1294af?this['selectedOverlayName']='MobileAdInGameEnd2':_0x2ba1f9<=_0x3463f0&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x43bce1){
var _0x5e72c9=_0x43bce1,_0x5a7923=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x5e72c9+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x5e72c9--;
0x0>_0x5e72c9&&(clearInterval(_0x5a7923),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x427076,_0x4f6bd3){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x427076['document']?_0x4f6bd3(_0x427076,!0x0):function(_0x36248e){
if(!_0x36248e['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x4f6bd3(_0x36248e);

}:_0x4f6bd3(_0x427076);

}('undefined'!=typeof window?window:this,function(_0x1d648c,_0x32ee16){
function _0x2792f7(_0x8695c2,_0x2a7518){
_0x2a7518=_0x2a7518||_0x33a14f;
var _0x38fe78=_0x2a7518['createElement']('script');
_0x38fe78['text']=_0x8695c2;
_0x2a7518['head']['appendChild'](_0x38fe78)['parentNode']['removeChild'](_0x38fe78);

}function _0x371dfd(_0x2ffc39){
var _0x5ef89e=!!_0x2ffc39&&'length'in _0x2ffc39&&_0x2ffc39['length'],_0x153931=_0x358c9e['type'](_0x2ffc39);
return'function'!==_0x153931&&!_0x358c9e['isWindow'](_0x2ffc39)&&('array'===_0x153931||0x0===_0x5ef89e||'number'==typeof _0x5ef89e&&0x0<_0x5ef89e&&_0x5ef89e-0x1 in _0x2ffc39);

}function _0x537a7a(_0x396ebf,_0x558eb2){
return _0x396ebf['nodeName']&&_0x396ebf['nodeName']['toLowerCase']()===_0x558eb2['toLowerCase']();

}function _0x4b51d8(_0xeb11f0,_0xd5730b,_0x4b7e54){
return _0x358c9e['isFunction'](_0xd5730b)?_0x358c9e['grep'](_0xeb11f0,function(_0x1d547b,_0x7f5a2){
return!!_0xd5730b['call'](_0x1d547b,_0x7f5a2,_0x1d547b)!==_0x4b7e54;

}):_0xd5730b['nodeType']?_0x358c9e['grep'](_0xeb11f0,function(_0x125024){
return _0x125024===_0xd5730b!==_0x4b7e54;

}):'string'!=typeof _0xd5730b?_0x358c9e['grep'](_0xeb11f0,function(_0x1d86ac){
return-0x1<_0xf638d4['call'](_0xd5730b,_0x1d86ac)!==_0x4b7e54;

}):_0x1d260b['test'](_0xd5730b)?_0x358c9e['filter'](_0xd5730b,_0xeb11f0,_0x4b7e54):(_0xd5730b=_0x358c9e['filter'](_0xd5730b,_0xeb11f0),_0x358c9e['grep'](_0xeb11f0,function(_0x447829){
return-0x1<_0xf638d4['call'](_0xd5730b,_0x447829)!==_0x4b7e54&&0x1===_0x447829['nodeType'];

}));

}function _0x16b0b4(_0x28d8d9,_0x43b62a){
for(;
(_0x28d8d9=_0x28d8d9[_0x43b62a])&&0x1!==_0x28d8d9['nodeType'];
);
return _0x28d8d9;

}function _0x593697(_0x5aa767){
return _0x5aa767;

}function _0x402837(_0x228087){
throw _0x228087;

}function _0x2322a6(_0x30f75f,_0x381a77,_0x2e2805,_0x27dc16){
var _0x1aed73;
try{
_0x30f75f&&_0x358c9e['isFunction'](_0x1aed73=_0x30f75f['promise'])?_0x1aed73['call'](_0x30f75f)['done'](_0x381a77)['fail'](_0x2e2805):_0x30f75f&&_0x358c9e['isFunction'](_0x1aed73=_0x30f75f['then'])?_0x1aed73['call'](_0x30f75f,_0x381a77,_0x2e2805):_0x381a77['apply'](void 0x0,[_0x30f75f]['slice'](_0x27dc16));

}catch(_0x4c387d){
_0x2e2805['apply'](void 0x0,[_0x4c387d]);

}
}function _0x1da9ce(){
_0x33a14f['removeEventListener']('DOMContentLoaded',_0x1da9ce);
_0x1d648c['removeEventListener']('load',_0x1da9ce);
_0x358c9e['ready']();

}function _0x1d84d1(){
this['expando']=_0x358c9e['expando']+_0x1d84d1['uid']++;

}function _0x9c4898(_0x385ecf,_0xee8ec4,_0x1dce20){
var _0x56a2d8;
if(void 0x0===_0x1dce20&&0x1===_0x385ecf['nodeType'])if(_0x56a2d8='data-'+_0xee8ec4['replace'](_0x31006f,'-$&')['toLowerCase'](),_0x1dce20=_0x385ecf['getAttribute'](_0x56a2d8),'string'==typeof _0x1dce20){
try{
_0x1dce20='true'===_0x1dce20||'false'!==_0x1dce20&&('null'===_0x1dce20?null:_0x1dce20===+_0x1dce20+''?+_0x1dce20:_0x1cfa5b['test'](_0x1dce20)?JSON['parse'](_0x1dce20):_0x1dce20);

}catch(_0x102cff){

}_0x273c13['set'](_0x385ecf,_0xee8ec4,_0x1dce20);

}else _0x1dce20=void 0x0;
return _0x1dce20;

}function _0x585878(_0x1b92e3,_0x50c14b,_0x1107c9,_0xa7c0f2){
var _0xacb39,_0x292119=0x1,_0x3fc3d7=0x14,_0x144ab4=_0xa7c0f2?function(){
return _0xa7c0f2['cur']();

}:function(){
return _0x358c9e['css'](_0x1b92e3,_0x50c14b,'');

},_0x1f8f06=_0x144ab4(),_0xfef48f=_0x1107c9&&_0x1107c9[0x3]||(_0x358c9e['cssNumber'][_0x50c14b]?'':'px'),_0x2a485f=(_0x358c9e['cssNumber'][_0x50c14b]||'px'!==_0xfef48f&&+_0x1f8f06)&&_0x5dc3dd['exec'](_0x358c9e['css'](_0x1b92e3,_0x50c14b));
if(_0x2a485f&&_0x2a485f[0x3]!==_0xfef48f){
_0xfef48f=_0xfef48f||_0x2a485f[0x3];
_0x1107c9=_0x1107c9||[];
_0x2a485f=+_0x1f8f06||0x1;
do _0x292119=_0x292119||'.5',_0x2a485f/=_0x292119,_0x358c9e['style'](_0x1b92e3,_0x50c14b,_0x2a485f+_0xfef48f);
while(_0x292119!==(_0x292119=_0x144ab4()/_0x1f8f06)&&0x1!==_0x292119&&--_0x3fc3d7);

}return _0x1107c9&&(_0x2a485f=+_0x2a485f||+_0x1f8f06||0x0,_0xacb39=_0x1107c9[0x1]?_0x2a485f+(_0x1107c9[0x1]+0x1)*_0x1107c9[0x2]:+_0x1107c9[0x2],_0xa7c0f2&&(_0xa7c0f2['unit']=_0xfef48f,_0xa7c0f2['start']=_0x2a485f,_0xa7c0f2['end']=_0xacb39)),_0xacb39;

}function _0x521f8c(_0x108015,_0x4de91d){
for(var _0x1a3dd5,_0xd7caee,_0x1ce705=[],_0x57edcb=0x0,_0x26db7e=_0x108015['length'];
_0x57edcb<_0x26db7e;
_0x57edcb++)if(_0xd7caee=_0x108015[_0x57edcb],_0xd7caee['style'])if(_0x1a3dd5=_0xd7caee['style']['display'],_0x4de91d){
if('none'===_0x1a3dd5&&(_0x1ce705[_0x57edcb]=_0x562445['get'](_0xd7caee,'display')||null,_0x1ce705[_0x57edcb]||(_0xd7caee['style']['display']='')),''===_0xd7caee['style']['display']&&_0xbbf879(_0xd7caee)){
_0x1a3dd5=_0x1ce705;
var _0x54033d=_0x57edcb,_0x2d5e8e,_0x3d1ebc=void 0x0;
_0x2d5e8e=_0xd7caee['ownerDocument'];
var _0x194a3a=_0xd7caee['nodeName'];
_0x2d5e8e=(_0xd7caee=_0x2ae02c[_0x194a3a])?_0xd7caee:(_0x3d1ebc=_0x2d5e8e['body']['appendChild'](_0x2d5e8e['createElement'](_0x194a3a)),_0xd7caee=_0x358c9e['css'](_0x3d1ebc,'display'),_0x3d1ebc['parentNode']['removeChild'](_0x3d1ebc),'none'===_0xd7caee&&(_0xd7caee='block'),_0x2ae02c[_0x194a3a]=_0xd7caee,_0xd7caee);
_0x1a3dd5[_0x54033d]=_0x2d5e8e;

}
}else'none'!==_0x1a3dd5&&(_0x1ce705[_0x57edcb]='none',_0x562445['set'](_0xd7caee,'display',_0x1a3dd5));
for(_0x57edcb=0x0;
_0x57edcb<_0x26db7e;
_0x57edcb++)null!=_0x1ce705[_0x57edcb]&&(_0x108015[_0x57edcb]['style']['display']=_0x1ce705[_0x57edcb]);
return _0x108015;

}function _0x4df0fe(_0x65d5d7,_0x2ce295){
var _0x35cee8;
return _0x35cee8='undefined'!=typeof _0x65d5d7['getElementsByTagName']?_0x65d5d7['getElementsByTagName'](_0x2ce295||'*'):'undefined'!=typeof _0x65d5d7['querySelectorAll']?_0x65d5d7['querySelectorAll'](_0x2ce295||'*'):[],void 0x0===_0x2ce295||_0x2ce295&&_0x537a7a(_0x65d5d7,_0x2ce295)?_0x358c9e['merge']([_0x65d5d7],_0x35cee8):_0x35cee8;

}function _0x5d3602(_0x13e299,_0x1d2865){
for(var _0x87dfbd=0x0,_0x2b8c14=_0x13e299['length'];
_0x87dfbd<_0x2b8c14;
_0x87dfbd++)_0x562445['set'](_0x13e299[_0x87dfbd],'globalEval',!_0x1d2865||_0x562445['get'](_0x1d2865[_0x87dfbd],'globalEval'));

}function _0x5ebb28(_0x578f7d,_0x349032,_0x308650,_0x178922,_0x575353){
for(var _0x1864b1,_0x1b2c61,_0x13da88,_0x460d27,_0x22cde8=_0x349032['createDocumentFragment'](),_0x126981=[],_0x59adcb=0x0,_0x16d7ba=_0x578f7d['length'];
_0x59adcb<_0x16d7ba;
_0x59adcb++)if(_0x1864b1=_0x578f7d[_0x59adcb],_0x1864b1||0x0===_0x1864b1)if('object'===_0x358c9e['type'](_0x1864b1))_0x358c9e['merge'](_0x126981,_0x1864b1['nodeType']?[_0x1864b1]:_0x1864b1);
else if(_0x509b94['test'](_0x1864b1)){
_0x1b2c61=_0x1b2c61||_0x22cde8['appendChild'](_0x349032['createElement']('div'));
_0x13da88=(_0x1318dc['exec'](_0x1864b1)||['',''])[0x1]['toLowerCase']();
_0x13da88=_0x54ca12[_0x13da88]||_0x54ca12['_default'];
_0x1b2c61['innerHTML']=_0x13da88[0x1]+_0x358c9e['htmlPrefilter'](_0x1864b1)+_0x13da88[0x2];
for(_0x13da88=_0x13da88[0x0];
_0x13da88--;
)_0x1b2c61=_0x1b2c61['lastChild'];
_0x358c9e['merge'](_0x126981,_0x1b2c61['childNodes']);
_0x1b2c61=_0x22cde8['firstChild'];
_0x1b2c61['textContent']='';

}else _0x126981['push'](_0x349032['createTextNode'](_0x1864b1));
_0x22cde8['textContent']='';
for(_0x59adcb=0x0;
_0x1864b1=_0x126981[_0x59adcb++];
)if(_0x178922&&-0x1<_0x358c9e['inArray'](_0x1864b1,_0x178922))_0x575353&&_0x575353['push'](_0x1864b1);
else if(_0x460d27=_0x358c9e['contains'](_0x1864b1['ownerDocument'],_0x1864b1),_0x1b2c61=_0x4df0fe(_0x22cde8['appendChild'](_0x1864b1),'script'),_0x460d27&&_0x5d3602(_0x1b2c61),_0x308650)for(_0x13da88=0x0;
_0x1864b1=_0x1b2c61[_0x13da88++];
)_0x41e0f3['test'](_0x1864b1['type']||'')&&_0x308650['push'](_0x1864b1);
return _0x22cde8;

}function _0x139e22(){
return!0x0;

}function _0x583947(){
return!0x1;

}function _0x1baaaf(){
try{
return _0x33a14f['activeElement'];

}catch(_0x26d79a){

}
}function _0x114c77(_0x1e2ea4,_0x46ec6d,_0x11d944,_0x4147d5,_0x413385,_0x10bb57){
var _0x1a71ed,_0x912938;
if('object'==typeof _0x46ec6d){
'string'!=typeof _0x11d944&&(_0x4147d5=_0x4147d5||_0x11d944,_0x11d944=void 0x0);
for(_0x912938 in _0x46ec6d)_0x114c77(_0x1e2ea4,_0x912938,_0x11d944,_0x4147d5,_0x46ec6d[_0x912938],_0x10bb57);
return _0x1e2ea4;

}if(null==_0x4147d5&&null==_0x413385?(_0x413385=_0x11d944,_0x4147d5=_0x11d944=void 0x0):null==_0x413385&&('string'==typeof _0x11d944?(_0x413385=_0x4147d5,_0x4147d5=void 0x0):(_0x413385=_0x4147d5,_0x4147d5=_0x11d944,_0x11d944=void 0x0)),!0x1===_0x413385)_0x413385=_0x583947;
else if(!_0x413385)return _0x1e2ea4;
return 0x1===_0x10bb57&&(_0x1a71ed=_0x413385,_0x413385=function(_0x5a8e1e){
return _0x358c9e()['off'](_0x5a8e1e),_0x1a71ed['apply'](this,arguments);

},_0x413385['guid']=_0x1a71ed['guid']||(_0x1a71ed['guid']=_0x358c9e['guid']++)),_0x1e2ea4['each'](function(){
_0x358c9e['event']['add'](this,_0x46ec6d,_0x413385,_0x4147d5,_0x11d944);

});

}function _0xcd9cf3(_0x314d71,_0x535f7d){
return _0x537a7a(_0x314d71,'table')&&_0x537a7a(0xb!==_0x535f7d['nodeType']?_0x535f7d:_0x535f7d['firstChild'],'tr')?_0x358c9e('>tbody',_0x314d71)[0x0]||_0x314d71:_0x314d71;

}function _0x36e888(_0x3131d5){
return _0x3131d5['type']=(null!==_0x3131d5['getAttribute']('type'))+'/'+_0x3131d5['type'],_0x3131d5;

}function _0x559474(_0xcec4cd){
var _0x419aa8=_0x4fe308['exec'](_0xcec4cd['type']);
return _0x419aa8?_0xcec4cd['type']=_0x419aa8[0x1]:_0xcec4cd['removeAttribute']('type'),_0xcec4cd;

}function _0x2fc975(_0x192b38,_0x27bb17){
var _0x530d3b,_0x1eb1df,_0x4d5b17,_0x246463,_0x444f33,_0x830b55;
if(0x1===_0x27bb17['nodeType']){
if(_0x562445['hasData'](_0x192b38)&&(_0x530d3b=_0x562445['access'](_0x192b38),_0x1eb1df=_0x562445['set'](_0x27bb17,_0x530d3b),_0x830b55=_0x530d3b['events']))for(_0x4d5b17 in(delete _0x1eb1df['handle'],_0x1eb1df['events']={

},_0x830b55)){
_0x530d3b=0x0;
for(_0x1eb1df=_0x830b55[_0x4d5b17]['length'];
_0x530d3b<_0x1eb1df;
_0x530d3b++)_0x358c9e['event']['add'](_0x27bb17,_0x4d5b17,_0x830b55[_0x4d5b17][_0x530d3b]);

}_0x273c13['hasData'](_0x192b38)&&(_0x246463=_0x273c13['access'](_0x192b38),_0x444f33=_0x358c9e['extend']({

},_0x246463),_0x273c13['set'](_0x27bb17,_0x444f33));

}
}function _0x34481d(_0xcc830e,_0x44d065,_0x99021c,_0x1d2e0c){
_0x44d065=_0x3c02d6['apply']([],_0x44d065);
var _0xde67d7,_0x331b4b,_0x1f29c4,_0x88f905,_0x29b87b=0x0,_0x212e7c=_0xcc830e['length'],_0x2f4f41=_0x212e7c-0x1,_0xfee3=_0x44d065[0x0],_0x255d1b=_0x358c9e['isFunction'](_0xfee3);
if(_0x255d1b||0x1<_0x212e7c&&'string'==typeof _0xfee3&&!_0x525452['checkClone']&&_0x11f381['test'](_0xfee3))return _0xcc830e['each'](function(_0x117286){
var _0x229458=_0xcc830e['eq'](_0x117286);
_0x255d1b&&(_0x44d065[0x0]=_0xfee3['call'](this,_0x117286,_0x229458['html']()));
_0x34481d(_0x229458,_0x44d065,_0x99021c,_0x1d2e0c);

});
if(_0x212e7c&&(_0xde67d7=_0x5ebb28(_0x44d065,_0xcc830e[0x0]['ownerDocument'],!0x1,_0xcc830e,_0x1d2e0c),_0x331b4b=_0xde67d7['firstChild'],0x1===_0xde67d7['childNodes']['length']&&(_0xde67d7=_0x331b4b),_0x331b4b||_0x1d2e0c)){
_0x331b4b=_0x358c9e['map'](_0x4df0fe(_0xde67d7,'script'),_0x36e888);
for(_0x1f29c4=_0x331b4b['length'];
_0x29b87b<_0x212e7c;
_0x29b87b++)_0x88f905=_0xde67d7,_0x29b87b!==_0x2f4f41&&(_0x88f905=_0x358c9e['clone'](_0x88f905,!0x0,!0x0),_0x1f29c4&&_0x358c9e['merge'](_0x331b4b,_0x4df0fe(_0x88f905,'script'))),_0x99021c['call'](_0xcc830e[_0x29b87b],_0x88f905,_0x29b87b);
if(_0x1f29c4){
_0xde67d7=_0x331b4b[_0x331b4b['length']-0x1]['ownerDocument'];
_0x358c9e['map'](_0x331b4b,_0x559474);
for(_0x29b87b=0x0;
_0x29b87b<_0x1f29c4;
_0x29b87b++)_0x88f905=_0x331b4b[_0x29b87b],_0x41e0f3['test'](_0x88f905['type']||'')&&!_0x562445['access'](_0x88f905,'globalEval')&&_0x358c9e['contains'](_0xde67d7,_0x88f905)&&(_0x88f905['src']?_0x358c9e['_evalUrl']&&_0x358c9e['_evalUrl'](_0x88f905['src']):_0x2792f7(_0x88f905['textContent']['replace'](_0x45e27f,''),_0xde67d7));

}
}return _0xcc830e;

}function _0xfde708(_0x95aa1,_0x568f65,_0x4b5d4f){
for(var _0x3f6858=_0x568f65?_0x358c9e['filter'](_0x568f65,_0x95aa1):_0x95aa1,_0x46f5a0=0x0;
null!=(_0x568f65=_0x3f6858[_0x46f5a0]);
_0x46f5a0++)_0x4b5d4f||0x1!==_0x568f65['nodeType']||_0x358c9e['cleanData'](_0x4df0fe(_0x568f65)),_0x568f65['parentNode']&&(_0x4b5d4f&&_0x358c9e['contains'](_0x568f65['ownerDocument'],_0x568f65)&&_0x5d3602(_0x4df0fe(_0x568f65,'script')),_0x568f65['parentNode']['removeChild'](_0x568f65));
return _0x95aa1;

}function _0xcf0b76(_0x512c26,_0x4ddaae,_0x50cc4e){
var _0x4b6264,_0x24eab3,_0x2d9ea7,_0x330d10,_0x104050=_0x512c26['style'];
return _0x50cc4e=_0x50cc4e||_0x1937bb(_0x512c26),_0x50cc4e&&(_0x330d10=_0x50cc4e['getPropertyValue'](_0x4ddaae)||_0x50cc4e[_0x4ddaae],''!==_0x330d10||_0x358c9e['contains'](_0x512c26['ownerDocument'],_0x512c26)||(_0x330d10=_0x358c9e['style'](_0x512c26,_0x4ddaae)),!_0x525452['pixelMarginRight']()&&_0x39291d['test'](_0x330d10)&&_0x798102['test'](_0x4ddaae)&&(_0x4b6264=_0x104050['width'],_0x24eab3=_0x104050['minWidth'],_0x2d9ea7=_0x104050['maxWidth'],_0x104050['minWidth']=_0x104050['maxWidth']=_0x104050['width']=_0x330d10,_0x330d10=_0x50cc4e['width'],_0x104050['width']=_0x4b6264,_0x104050['minWidth']=_0x24eab3,_0x104050['maxWidth']=_0x2d9ea7)),void 0x0!==_0x330d10?_0x330d10+'':_0x330d10;

}function _0x13a577(_0x254b13,_0x341674){
return{
'get':function(){
return _0x254b13()?void delete this['get']:(this['get']=_0x341674)['apply'](this,arguments);

}
};

}function _0x3ec9e6(_0x5b665d){
var _0x460731=_0x358c9e['cssProps'][_0x5b665d];
if(!_0x460731){
var _0x460731=_0x358c9e['cssProps'],_0x43e4f3;
_0x31c1ba:if(_0x43e4f3=_0x5b665d,!(_0x43e4f3 in _0x23306f)){
for(var _0x3e67d1=_0x43e4f3[0x0]['toUpperCase']()+_0x43e4f3['slice'](0x1),_0xe676b6=_0x18ceb5['length'];
_0xe676b6--;
)if(_0x43e4f3=_0x18ceb5[_0xe676b6]+_0x3e67d1,_0x43e4f3 in _0x23306f)break _0x31c1ba;
_0x43e4f3=void 0x0;

}_0x460731=_0x460731[_0x5b665d]=_0x43e4f3||_0x5b665d;

}return _0x460731;

}function _0x95303(_0x11cc83,_0x582c00,_0x4876c1){
return(_0x11cc83=_0x5dc3dd['exec'](_0x582c00))?Math['max'](0x0,_0x11cc83[0x2]-(_0x4876c1||0x0))+(_0x11cc83[0x3]||'px'):_0x582c00;

}function _0x664cbb(_0x2cfe7e,_0x41bca0,_0x4aaa8d,_0xab377b,_0x2596ca){
var _0x387063=0x0;
for(_0x41bca0=_0x4aaa8d===(_0xab377b?'border':'content')?0x4:'width'===_0x41bca0?0x1:0x0;
0x4>_0x41bca0;
_0x41bca0+=0x2)'margin'===_0x4aaa8d&&(_0x387063+=_0x358c9e['css'](_0x2cfe7e,_0x4aaa8d+_0x22ae92[_0x41bca0],!0x0,_0x2596ca)),_0xab377b?('content'===_0x4aaa8d&&(_0x387063-=_0x358c9e['css'](_0x2cfe7e,'padding'+_0x22ae92[_0x41bca0],!0x0,_0x2596ca)),'margin'!==_0x4aaa8d&&(_0x387063-=_0x358c9e['css'](_0x2cfe7e,'border'+_0x22ae92[_0x41bca0]+'Width',!0x0,_0x2596ca))):(_0x387063+=_0x358c9e['css'](_0x2cfe7e,'padding'+_0x22ae92[_0x41bca0],!0x0,_0x2596ca),'padding'!==_0x4aaa8d&&(_0x387063+=_0x358c9e['css'](_0x2cfe7e,'border'+_0x22ae92[_0x41bca0]+'Width',!0x0,_0x2596ca)));
return _0x387063;

}function _0x4a2457(_0x68e2fd,_0x2a02d8,_0x9e870d){
var _0x54fb43,_0xed9d82=_0x1937bb(_0x68e2fd),_0x4e6845=_0xcf0b76(_0x68e2fd,_0x2a02d8,_0xed9d82),_0x30ee26='border-box'===_0x358c9e['css'](_0x68e2fd,'boxSizing',!0x1,_0xed9d82);
return _0x39291d['test'](_0x4e6845)?_0x4e6845:(_0x54fb43=_0x30ee26&&(_0x525452['boxSizingReliable']()||_0x4e6845===_0x68e2fd['style'][_0x2a02d8]),'auto'===_0x4e6845&&(_0x4e6845=_0x68e2fd['offset'+_0x2a02d8[0x0]['toUpperCase']()+_0x2a02d8['slice'](0x1)]),_0x4e6845=parseFloat(_0x4e6845)||0x0,_0x4e6845+_0x664cbb(_0x68e2fd,_0x2a02d8,_0x9e870d||(_0x30ee26?'border':'content'),_0x54fb43,_0xed9d82)+'px');

}function _0x1ad1df(_0xa37e5a,_0x24bcff,_0x336a2b,_0x543cbc,_0x1cdd20){
return new _0x1ad1df['prototype']['init'](_0xa37e5a,_0x24bcff,_0x336a2b,_0x543cbc,_0x1cdd20);

}function _0x84a833(){
_0x5c7696&&(!0x1===_0x33a14f['hidden']&&_0x1d648c['requestAnimationFrame']?_0x1d648c['requestAnimationFrame'](_0x84a833):_0x1d648c['setTimeout'](_0x84a833,_0x358c9e['fx']['interval']),_0x358c9e['fx']['tick']());

}function _0x1b4b1a(){
return _0x1d648c['setTimeout'](function(){
_0x24646d=void 0x0;

}),_0x24646d=_0x358c9e['now']();

}function _0x17bcd2(_0xf336aa,_0x17266f){
var _0x31f322,_0x23b5d0=0x0,_0x57d691={
'height':_0xf336aa
};
for(_0x17266f=_0x17266f?0x1:0x0;
0x4>_0x23b5d0;
_0x23b5d0+=0x2-_0x17266f)_0x31f322=_0x22ae92[_0x23b5d0],_0x57d691['margin'+_0x31f322]=_0x57d691['padding'+_0x31f322]=_0xf336aa;
return _0x17266f&&(_0x57d691['opacity']=_0x57d691['width']=_0xf336aa),_0x57d691;

}function _0x4100aa(_0x52bb82,_0x3d0acf,_0x57d684){
for(var _0x297f1c,_0x295358=(_0x25fe21['tweeners'][_0x3d0acf]||[])['concat'](_0x25fe21['tweeners']['*']),_0x5c7e76=0x0,_0x222e09=_0x295358['length'];
_0x5c7e76<_0x222e09;
_0x5c7e76++)if(_0x297f1c=_0x295358[_0x5c7e76]['call'](_0x57d684,_0x3d0acf,_0x52bb82))return _0x297f1c;

}function _0x25fe21(_0x4ad6b7,_0x47979a,_0x44a1d6){
var _0x336fff,_0x1c4f54,_0x35bb2d=0x0,_0x540000=_0x25fe21['prefilters']['length'],_0x5f5251=_0x358c9e['Deferred']()['always'](function(){
delete _0x4d45ef['elem'];

}),_0x4d45ef=function(){
if(_0x1c4f54)return!0x1;
for(var _0x9754ca=_0x24646d||_0x1b4b1a(),_0x9754ca=Math['max'](0x0,_0x441d41['startTime']+_0x441d41['duration']-_0x9754ca),_0x21ed5a=0x1-(_0x9754ca/_0x441d41['duration']||0x0),_0x4aeabd=0x0,_0x2a854d=_0x441d41['tweens']['length'];
_0x4aeabd<_0x2a854d;
_0x4aeabd++)_0x441d41['tweens'][_0x4aeabd]['run'](_0x21ed5a);
return _0x5f5251['notifyWith'](_0x4ad6b7,[_0x441d41,_0x21ed5a,_0x9754ca]),0x1>_0x21ed5a&&_0x2a854d?_0x9754ca:(_0x2a854d||_0x5f5251['notifyWith'](_0x4ad6b7,[_0x441d41,0x1,0x0]),_0x5f5251['resolveWith'](_0x4ad6b7,[_0x441d41]),!0x1);

},_0x441d41=_0x5f5251['promise']({
'elem':_0x4ad6b7,'props':_0x358c9e['extend']({

},_0x47979a),'opts':_0x358c9e['extend'](!0x0,{
'specialEasing':{

},'easing':_0x358c9e['easing']['_default']
},_0x44a1d6),'originalProperties':_0x47979a,'originalOptions':_0x44a1d6,'startTime':_0x24646d||_0x1b4b1a(),'duration':_0x44a1d6['duration'],'tweens':[],'createTween':function(_0x57bdb4,_0x3c26f5){
var _0x3d8da3=_0x358c9e['Tween'](_0x4ad6b7,_0x441d41['opts'],_0x57bdb4,_0x3c26f5,_0x441d41['opts']['specialEasing'][_0x57bdb4]||_0x441d41['opts']['easing']);
return _0x441d41['tweens']['push'](_0x3d8da3),_0x3d8da3;

},'stop':function(_0x23e0a9){
var _0x4a36d0=0x0,_0x1085e=_0x23e0a9?_0x441d41['tweens']['length']:0x0;
if(_0x1c4f54)return this;
for(_0x1c4f54=!0x0;
_0x4a36d0<_0x1085e;
_0x4a36d0++)_0x441d41['tweens'][_0x4a36d0]['run'](0x1);
return _0x23e0a9?(_0x5f5251['notifyWith'](_0x4ad6b7,[_0x441d41,0x1,0x0]),_0x5f5251['resolveWith'](_0x4ad6b7,[_0x441d41,_0x23e0a9])):_0x5f5251['rejectWith'](_0x4ad6b7,[_0x441d41,_0x23e0a9]),this;

}
});
_0x47979a=_0x441d41['props'];
_0x44a1d6=_0x441d41['opts']['specialEasing'];
var _0x3c2583,_0x4f21b1,_0x523bf5,_0x291fdd;
for(_0x336fff in _0x47979a)if(_0x3c2583=_0x358c9e['camelCase'](_0x336fff),_0x4f21b1=_0x44a1d6[_0x3c2583],_0x523bf5=_0x47979a[_0x336fff],Array['isArray'](_0x523bf5)&&(_0x4f21b1=_0x523bf5[0x1],_0x523bf5=_0x47979a[_0x336fff]=_0x523bf5[0x0]),_0x336fff!==_0x3c2583&&(_0x47979a[_0x3c2583]=_0x523bf5,delete _0x47979a[_0x336fff]),_0x291fdd=_0x358c9e['cssHooks'][_0x3c2583],_0x291fdd&&'expand'in _0x291fdd)for(_0x336fff in(_0x523bf5=_0x291fdd['expand'](_0x523bf5),delete _0x47979a[_0x3c2583],_0x523bf5))_0x336fff in _0x47979a||(_0x47979a[_0x336fff]=_0x523bf5[_0x336fff],_0x44a1d6[_0x336fff]=_0x4f21b1);
else _0x44a1d6[_0x3c2583]=_0x4f21b1;
for(;
_0x35bb2d<_0x540000;
_0x35bb2d++)if(_0x336fff=_0x25fe21['prefilters'][_0x35bb2d]['call'](_0x441d41,_0x4ad6b7,_0x47979a,_0x441d41['opts']))return _0x358c9e['isFunction'](_0x336fff['stop'])&&(_0x358c9e['_queueHooks'](_0x441d41['elem'],_0x441d41['opts']['queue'])['stop']=_0x358c9e['proxy'](_0x336fff['stop'],_0x336fff)),_0x336fff;
return _0x358c9e['map'](_0x47979a,_0x4100aa,_0x441d41),_0x358c9e['isFunction'](_0x441d41['opts']['start'])&&_0x441d41['opts']['start']['call'](_0x4ad6b7,_0x441d41),_0x441d41['progress'](_0x441d41['opts']['progress'])['done'](_0x441d41['opts']['done'],_0x441d41['opts']['complete'])['fail'](_0x441d41['opts']['fail'])['always'](_0x441d41['opts']['always']),_0x358c9e['fx']['timer'](_0x358c9e['extend'](_0x4d45ef,{
'elem':_0x4ad6b7,'anim':_0x441d41,'queue':_0x441d41['opts']['queue']
})),_0x441d41;

}function _0x14e548(_0x304fd7){
return(_0x304fd7['match'](_0x4912e3)||[])['join']('\x20');

}function _0x4d7fc3(_0x209357){
return _0x209357['getAttribute']&&_0x209357['getAttribute']('class')||'';

}function _0x54d7cd(_0x273c90,_0x33d0ab,_0x3c6e8a,_0x724ad7){
var _0x43a015;
if(Array['isArray'](_0x33d0ab))_0x358c9e['each'](_0x33d0ab,function(_0x1fc13b,_0x41f62e){
_0x3c6e8a||_0x10bbe7['test'](_0x273c90)?_0x724ad7(_0x273c90,_0x41f62e):_0x54d7cd(_0x273c90+'['+('object'==typeof _0x41f62e&&null!=_0x41f62e?_0x1fc13b:'')+']',_0x41f62e,_0x3c6e8a,_0x724ad7);

});
else if(_0x3c6e8a||'object'!==_0x358c9e['type'](_0x33d0ab))_0x724ad7(_0x273c90,_0x33d0ab);
else for(_0x43a015 in _0x33d0ab)_0x54d7cd(_0x273c90+'['+_0x43a015+']',_0x33d0ab[_0x43a015],_0x3c6e8a,_0x724ad7);

}function _0xa06e01(_0x56276a){
return function(_0x4a2e57,_0x332ea5){
'string'!=typeof _0x4a2e57&&(_0x332ea5=_0x4a2e57,_0x4a2e57='*');
var _0x57a78e,_0x55d9ec=0x0,_0x3b76d3=_0x4a2e57['toLowerCase']()['match'](_0x4912e3)||[];
if(_0x358c9e['isFunction'](_0x332ea5))for(;
_0x57a78e=_0x3b76d3[_0x55d9ec++];
)'+'===_0x57a78e[0x0]?(_0x57a78e=_0x57a78e['slice'](0x1)||'*',(_0x56276a[_0x57a78e]=_0x56276a[_0x57a78e]||[])['unshift'](_0x332ea5)):(_0x56276a[_0x57a78e]=_0x56276a[_0x57a78e]||[])['push'](_0x332ea5);

};

}function _0x189fb4(_0x446700,_0x2d39c2,_0x274470,_0x18fd37){
function _0x25e57e(_0x5037f3){
var _0x47a5d0;
return _0x5352bd[_0x5037f3]=!0x0,_0x358c9e['each'](_0x446700[_0x5037f3]||[],function(_0x46d25a,_0xb77d4e){
var _0x2112ff=_0xb77d4e(_0x2d39c2,_0x274470,_0x18fd37);
return'string'!=typeof _0x2112ff||_0x18a86d||_0x5352bd[_0x2112ff]?_0x18a86d?!(_0x47a5d0=_0x2112ff):void 0x0:(_0x2d39c2['dataTypes']['unshift'](_0x2112ff),_0x25e57e(_0x2112ff),!0x1);

}),_0x47a5d0;

}var _0x5352bd={

},_0x18a86d=_0x446700===_0x2bdf13;
return _0x25e57e(_0x2d39c2['dataTypes'][0x0])||!_0x5352bd['*']&&_0x25e57e('*');

}function _0x292c30(_0xb40be,_0x1dface){
var _0x328ba5,_0x33e436,_0x6b2f35=_0x358c9e['ajaxSettings']['flatOptions']||{

};
for(_0x328ba5 in _0x1dface)void 0x0!==_0x1dface[_0x328ba5]&&((_0x6b2f35[_0x328ba5]?_0xb40be:_0x33e436||(_0x33e436={

}))[_0x328ba5]=_0x1dface[_0x328ba5]);
return _0x33e436&&_0x358c9e['extend'](!0x0,_0xb40be,_0x33e436),_0xb40be;

}var _0xfde050=[],_0x33a14f=_0x1d648c['document'],_0x3a9502=Object['getPrototypeOf'],_0x25d148=_0xfde050['slice'],_0x3c02d6=_0xfde050['concat'],_0x50aa8c=_0xfde050['push'],_0xf638d4=_0xfde050['indexOf'],_0x283423={

},_0x5c00dd=_0x283423['toString'],_0x493476=_0x283423['hasOwnProperty'],_0x349906=_0x493476['toString'],_0x49eec3=_0x349906['call'](Object),_0x525452={

},_0x358c9e=function(_0x5e2086,_0x449466){
return new _0x358c9e['fn']['init'](_0x5e2086,_0x449466);

},_0x4ee6ff=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x31f935=/^-ms-/,_0x11756b=/-([a-z])/g,_0x3fce05=function(_0x1c8540,_0x48a698){
return _0x48a698['toUpperCase']();

};
_0x358c9e['fn']=_0x358c9e['prototype']={
'jquery':'3.2.1','constructor':_0x358c9e,'length':0x0,'toArray':function(){
return _0x25d148['call'](this);

},'get':function(_0x5b24c8){
return null==_0x5b24c8?_0x25d148['call'](this):0x0>_0x5b24c8?this[_0x5b24c8+this['length']]:this[_0x5b24c8];

},'pushStack':function(_0x215ae1){
_0x215ae1=_0x358c9e['merge'](this['constructor'](),_0x215ae1);
return _0x215ae1['prevObject']=this,_0x215ae1;

},'each':function(_0x1cfa14){
return _0x358c9e['each'](this,_0x1cfa14);

},'map':function(_0x225eea){
return this['pushStack'](_0x358c9e['map'](this,function(_0x396c2a,_0x190f43){
return _0x225eea['call'](_0x396c2a,_0x190f43,_0x396c2a);

}));

},'slice':function(){
return this['pushStack'](_0x25d148['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x5ae688){
var _0x399b77=this['length'];
_0x5ae688=+_0x5ae688+(0x0>_0x5ae688?_0x399b77:0x0);
return this['pushStack'](0x0<=_0x5ae688&&_0x5ae688<_0x399b77?[this[_0x5ae688]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x50aa8c,'sort':_0xfde050['sort'],'splice':_0xfde050['splice']
};
_0x358c9e['extend']=_0x358c9e['fn']['extend']=function(){
var _0x345294,_0x561ac0,_0x4921bc,_0x9db0fa,_0x526a4b,_0x209423,_0x2e0fb4=arguments[0x0]||{

},_0x20f381=0x1,_0x1b4111=arguments['length'],_0x76bf1a=!0x1;
'boolean'==typeof _0x2e0fb4&&(_0x76bf1a=_0x2e0fb4,_0x2e0fb4=arguments[_0x20f381]||{

},_0x20f381++);
'object'==typeof _0x2e0fb4||_0x358c9e['isFunction'](_0x2e0fb4)||(_0x2e0fb4={

});
for(_0x20f381===_0x1b4111&&(_0x2e0fb4=this,_0x20f381--);
_0x20f381<_0x1b4111;
_0x20f381++)if(null!=(_0x345294=arguments[_0x20f381]))for(_0x561ac0 in _0x345294)_0x4921bc=_0x2e0fb4[_0x561ac0],_0x9db0fa=_0x345294[_0x561ac0],_0x2e0fb4!==_0x9db0fa&&(_0x76bf1a&&_0x9db0fa&&(_0x358c9e['isPlainObject'](_0x9db0fa)||(_0x526a4b=Array['isArray'](_0x9db0fa)))?(_0x526a4b?(_0x526a4b=!0x1,_0x209423=_0x4921bc&&Array['isArray'](_0x4921bc)?_0x4921bc:[]):_0x209423=_0x4921bc&&_0x358c9e['isPlainObject'](_0x4921bc)?_0x4921bc:{

},_0x2e0fb4[_0x561ac0]=_0x358c9e['extend'](_0x76bf1a,_0x209423,_0x9db0fa)):void 0x0!==_0x9db0fa&&(_0x2e0fb4[_0x561ac0]=_0x9db0fa));
return _0x2e0fb4;

};
_0x358c9e['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x12ff37){
throw Error(_0x12ff37);

},'noop':function(){

},'isFunction':function(_0x48b97e){
return'function'===_0x358c9e['type'](_0x48b97e);

},'isWindow':function(_0x1a74c5){
return null!=_0x1a74c5&&_0x1a74c5===_0x1a74c5['window'];

},'isNumeric':function(_0x212ba4){
var _0x4f4dec=_0x358c9e['type'](_0x212ba4);
return('number'===_0x4f4dec||'string'===_0x4f4dec)&&!isNaN(_0x212ba4-parseFloat(_0x212ba4));

},'isPlainObject':function(_0x5efe5c){
var _0x9f7189,_0x4620a3;
return!(!_0x5efe5c||'[object\x20Object]'!==_0x5c00dd['call'](_0x5efe5c))&&(!(_0x9f7189=_0x3a9502(_0x5efe5c))||(_0x4620a3=_0x493476['call'](_0x9f7189,'constructor')&&_0x9f7189['constructor'],'function'==typeof _0x4620a3&&_0x349906['call'](_0x4620a3)===_0x49eec3));

},'isEmptyObject':function(_0x53770a){
for(var _0x1955d1 in _0x53770a)return!0x1;
return!0x0;

},'type':function(_0xedf7ad){
return null==_0xedf7ad?_0xedf7ad+'':'object'==typeof _0xedf7ad||'function'==typeof _0xedf7ad?_0x283423[_0x5c00dd['call'](_0xedf7ad)]||'object':typeof _0xedf7ad;

},'globalEval':function(_0x1f4fff){
_0x2792f7(_0x1f4fff);

},'camelCase':function(_0x39c316){
return _0x39c316['replace'](_0x31f935,'ms-')['replace'](_0x11756b,_0x3fce05);

},'each':function(_0x5b7be4,_0x29999e){
var _0x3d69de,_0x49e2db=0x0;
if(_0x371dfd(_0x5b7be4))for(_0x3d69de=_0x5b7be4['length'];
_0x49e2db<_0x3d69de&&!0x1!==_0x29999e['call'](_0x5b7be4[_0x49e2db],_0x49e2db,_0x5b7be4[_0x49e2db]);
_0x49e2db++);
else for(_0x49e2db in _0x5b7be4)if(!0x1===_0x29999e['call'](_0x5b7be4[_0x49e2db],_0x49e2db,_0x5b7be4[_0x49e2db]))break;
return _0x5b7be4;

},'trim':function(_0x47d607){
return null==_0x47d607?'':(_0x47d607+'')['replace'](_0x4ee6ff,'');

},'makeArray':function(_0x56b830,_0x225fce){
var _0x5a4fa4=_0x225fce||[];
return null!=_0x56b830&&(_0x371dfd(Object(_0x56b830))?_0x358c9e['merge'](_0x5a4fa4,'string'==typeof _0x56b830?[_0x56b830]:_0x56b830):_0x50aa8c['call'](_0x5a4fa4,_0x56b830)),_0x5a4fa4;

},'inArray':function(_0x2d2ecc,_0x54313b,_0x4f9fc7){
return null==_0x54313b?-0x1:_0xf638d4['call'](_0x54313b,_0x2d2ecc,_0x4f9fc7);

},'merge':function(_0x57b7ae,_0x31617c){
for(var _0x535cd9=+_0x31617c['length'],_0x19457a=0x0,_0x47032f=_0x57b7ae['length'];
_0x19457a<_0x535cd9;
_0x19457a++)_0x57b7ae[_0x47032f++]=_0x31617c[_0x19457a];
return _0x57b7ae['length']=_0x47032f,_0x57b7ae;

},'grep':function(_0x3e9c8a,_0x1cf52c,_0x4da219){
for(var _0x2b0886=[],_0x355f5d=0x0,_0x419646=_0x3e9c8a['length'],_0x16da54=!_0x4da219;
_0x355f5d<_0x419646;
_0x355f5d++)_0x4da219=!_0x1cf52c(_0x3e9c8a[_0x355f5d],_0x355f5d),_0x4da219!==_0x16da54&&_0x2b0886['push'](_0x3e9c8a[_0x355f5d]);
return _0x2b0886;

},'map':function(_0x13ce62,_0x200b55,_0x50923c){
var _0xa84208,_0x4039e6,_0x3c2e83=0x0,_0xb8ac5f=[];
if(_0x371dfd(_0x13ce62))for(_0xa84208=_0x13ce62['length'];
_0x3c2e83<_0xa84208;
_0x3c2e83++)_0x4039e6=_0x200b55(_0x13ce62[_0x3c2e83],_0x3c2e83,_0x50923c),null!=_0x4039e6&&_0xb8ac5f['push'](_0x4039e6);
else for(_0x3c2e83 in _0x13ce62)_0x4039e6=_0x200b55(_0x13ce62[_0x3c2e83],_0x3c2e83,_0x50923c),null!=_0x4039e6&&_0xb8ac5f['push'](_0x4039e6);
return _0x3c02d6['apply']([],_0xb8ac5f);

},'guid':0x1,'proxy':function(_0x51da6e,_0xa975d7){
var _0x41a41d,_0x1f8555,_0x32cda5;
if('string'==typeof _0xa975d7&&(_0x41a41d=_0x51da6e[_0xa975d7],_0xa975d7=_0x51da6e,_0x51da6e=_0x41a41d),_0x358c9e['isFunction'](_0x51da6e))return _0x1f8555=_0x25d148['call'](arguments,0x2),_0x32cda5=function(){
return _0x51da6e['apply'](_0xa975d7||this,_0x1f8555['concat'](_0x25d148['call'](arguments)));

},_0x32cda5['guid']=_0x51da6e['guid']=_0x51da6e['guid']||_0x358c9e['guid']++,_0x32cda5;

},'now':Date['now'],'support':_0x525452
});
'function'==typeof Symbol&&(_0x358c9e['fn'][Symbol['iterator']]=_0xfde050[Symbol['iterator']]);
_0x358c9e['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x10039a,_0x570827){
_0x283423['[object\x20'+_0x570827+']']=_0x570827['toLowerCase']();

});
var _0x4e2f13,_0x313968=_0x1d648c,_0x5c8006=function(_0x320740,_0x1b7ce7,_0x54e087,_0x413886){
var _0x52f5cf,_0x25f938,_0x16633f,_0x12b4d1,_0x7d8c0b,_0x436889=_0x1b7ce7&&_0x1b7ce7['ownerDocument'],_0x433619=_0x1b7ce7?_0x1b7ce7['nodeType']:0x9;
if(_0x54e087=_0x54e087||[],'string'!=typeof _0x320740||!_0x320740||0x1!==_0x433619&&0x9!==_0x433619&&0xb!==_0x433619)return _0x54e087;
if(!_0x413886&&((_0x1b7ce7?_0x1b7ce7['ownerDocument']||_0x1b7ce7:_0x2cf86d)!==_0x588e4d&&_0x4e981c(_0x1b7ce7),_0x1b7ce7=_0x1b7ce7||_0x588e4d,_0x71fc4)){
if(0xb!==_0x433619&&(_0x12b4d1=_0x1df93d['exec'](_0x320740)))if(_0x52f5cf=_0x12b4d1[0x1])if(0x9===_0x433619){
if(!(_0x25f938=_0x1b7ce7['getElementById'](_0x52f5cf)))return _0x54e087;
if(_0x25f938['id']===_0x52f5cf)return _0x54e087['push'](_0x25f938),_0x54e087;

}else{
if(_0x436889&&(_0x25f938=_0x436889['getElementById'](_0x52f5cf))&&_0x469bfc(_0x1b7ce7,_0x25f938)&&_0x25f938['id']===_0x52f5cf)return _0x54e087['push'](_0x25f938),_0x54e087;

}else{
if(_0x12b4d1[0x2])return _0x86d2c3['apply'](_0x54e087,_0x1b7ce7['getElementsByTagName'](_0x320740)),_0x54e087;
if((_0x52f5cf=_0x12b4d1[0x3])&&_0x45a3e6['getElementsByClassName']&&_0x1b7ce7['getElementsByClassName'])return _0x86d2c3['apply'](_0x54e087,_0x1b7ce7['getElementsByClassName'](_0x52f5cf)),_0x54e087;

}if(_0x45a3e6['qsa']&&!_0x32b50b[_0x320740+'\x20']&&(!_0x35504e||!_0x35504e['test'](_0x320740))){
if(0x1!==_0x433619)_0x436889=_0x1b7ce7,_0x7d8c0b=_0x320740;
else if('object'!==_0x1b7ce7['nodeName']['toLowerCase']()){
(_0x16633f=_0x1b7ce7['getAttribute']('id'))?_0x16633f=_0x16633f['replace'](_0x568fa,_0x2ecc8c):_0x1b7ce7['setAttribute']('id',_0x16633f=_0x5b447b);
_0x25f938=_0x3eaa37(_0x320740);
for(_0x52f5cf=_0x25f938['length'];
_0x52f5cf--;
)_0x25f938[_0x52f5cf]='#'+_0x16633f+'\x20'+_0x4484e9(_0x25f938[_0x52f5cf]);
_0x7d8c0b=_0x25f938['join'](',');
_0x436889=_0x50e723['test'](_0x320740)&&_0x387f3d(_0x1b7ce7['parentNode'])||_0x1b7ce7;

}if(_0x7d8c0b)try{
return _0x86d2c3['apply'](_0x54e087,_0x436889['querySelectorAll'](_0x7d8c0b)),_0x54e087;

}catch(_0x5e4f20){

}finally{
_0x16633f===_0x5b447b&&_0x1b7ce7['removeAttribute']('id');

}
}
}return _0x39d5d4(_0x320740['replace'](_0x5ce90f,'$1'),_0x1b7ce7,_0x54e087,_0x413886);

},_0x131bb4=function(){
function _0x4ab32e(_0x46ec63,_0x2d4a78){
return _0x429b25['push'](_0x46ec63+'\x20')>_0x1d09d0['cacheLength']&&delete _0x4ab32e[_0x429b25['shift']()],_0x4ab32e[_0x46ec63+'\x20']=_0x2d4a78;

}var _0x429b25=[];
return _0x4ab32e;

},_0x31ba6a=function(_0x16f03f){
return _0x16f03f[_0x5b447b]=!0x0,_0x16f03f;

},_0x44f152=function(_0x13e62a){
var _0x411cdd=_0x588e4d['createElement']('fieldset');
try{
return!!_0x13e62a(_0x411cdd);

}catch(_0x2f61a0){
return!0x1;

}finally{
_0x411cdd['parentNode']&&_0x411cdd['parentNode']['removeChild'](_0x411cdd);

}
},_0x20cd13=function(_0x5283a0,_0x1b87a6){
for(var _0x5d7fc9=_0x5283a0['split']('|'),_0x4f3b0e=_0x5d7fc9['length'];
_0x4f3b0e--;
)_0x1d09d0['attrHandle'][_0x5d7fc9[_0x4f3b0e]]=_0x1b87a6;

},_0x190c0e=function(_0x1a9a85,_0x493f9b){
var _0x49b819=_0x493f9b&&_0x1a9a85,_0x5486ac=_0x49b819&&0x1===_0x1a9a85['nodeType']&&0x1===_0x493f9b['nodeType']&&_0x1a9a85['sourceIndex']-_0x493f9b['sourceIndex'];
if(_0x5486ac)return _0x5486ac;
if(_0x49b819)for(;
_0x49b819=_0x49b819['nextSibling'];
)if(_0x49b819===_0x493f9b)return-0x1;
return _0x1a9a85?0x1:-0x1;

},_0x1f5548=function(_0xdc53cb){
return function(_0x318d24){
return'input'===_0x318d24['nodeName']['toLowerCase']()&&_0x318d24['type']===_0xdc53cb;

};

},_0x429554=function(_0x13cd6c){
return function(_0xd533d6){
var _0x3130b7=_0xd533d6['nodeName']['toLowerCase']();
return('input'===_0x3130b7||'button'===_0x3130b7)&&_0xd533d6['type']===_0x13cd6c;

};

},_0x1612a3=function(_0x2f88e6){
return function(_0x2f4390){
return'form'in _0x2f4390?_0x2f4390['parentNode']&&!0x1===_0x2f4390['disabled']?'label'in _0x2f4390?'label'in _0x2f4390['parentNode']?_0x2f4390['parentNode']['disabled']===_0x2f88e6:_0x2f4390['disabled']===_0x2f88e6:_0x2f4390['isDisabled']===_0x2f88e6||_0x2f4390['isDisabled']!==!_0x2f88e6&&_0x4cdd9d(_0x2f4390)===_0x2f88e6:_0x2f4390['disabled']===_0x2f88e6:'label'in _0x2f4390&&_0x2f4390['disabled']===_0x2f88e6;

};

},_0x42fb04=function(_0x28994a){
return _0x31ba6a(function(_0x42cf8b){
return _0x42cf8b=+_0x42cf8b,_0x31ba6a(function(_0x21afc4,_0x15a43a){
for(var _0xbf6d19,_0x3c7f3a=_0x28994a([],_0x21afc4['length'],_0x42cf8b),_0x35c17e=_0x3c7f3a['length'];
_0x35c17e--;
)_0x21afc4[_0xbf6d19=_0x3c7f3a[_0x35c17e]]&&(_0x21afc4[_0xbf6d19]=!(_0x15a43a[_0xbf6d19]=_0x21afc4[_0xbf6d19]));

});

});

},_0x387f3d=function(_0x500e74){
return _0x500e74&&'undefined'!=typeof _0x500e74['getElementsByTagName']&&_0x500e74;

},_0x3854e0=function(){

},_0x4484e9=function(_0x36e6d5){
for(var _0x499765=0x0,_0x246239=_0x36e6d5['length'],_0xa244ee='';
_0x499765<_0x246239;
_0x499765++)_0xa244ee+=_0x36e6d5[_0x499765]['value'];
return _0xa244ee;

},_0x34cb9d=function(_0x23f2b,_0x46c0a9,_0x2a34cb){
var _0x483019=_0x46c0a9['dir'],_0x5a6d1c=_0x46c0a9['next'],_0x2a7847=_0x5a6d1c||_0x483019,_0x121704=_0x2a34cb&&'parentNode'===_0x2a7847,_0x59752a=_0x3b0cd3++;
return _0x46c0a9['first']?function(_0x4e75f8,_0x15929e,_0x55ceff){
for(;
_0x4e75f8=_0x4e75f8[_0x483019];
)if(0x1===_0x4e75f8['nodeType']||_0x121704)return _0x23f2b(_0x4e75f8,_0x15929e,_0x55ceff);
return!0x1;

}:function(_0x91a620,_0x4f4fe9,_0xb245d7){
var _0x46ef8d,_0xbf1f41,_0x5833b6,_0x572ae1=[_0x3941df,_0x59752a];
if(_0xb245d7)for(;
_0x91a620=_0x91a620[_0x483019];
){
if((0x1===_0x91a620['nodeType']||_0x121704)&&_0x23f2b(_0x91a620,_0x4f4fe9,_0xb245d7))return!0x0;

}else for(;
_0x91a620=_0x91a620[_0x483019];
)if(0x1===_0x91a620['nodeType']||_0x121704)if(_0x5833b6=_0x91a620[_0x5b447b]||(_0x91a620[_0x5b447b]={

}),_0xbf1f41=_0x5833b6[_0x91a620['uniqueID']]||(_0x5833b6[_0x91a620['uniqueID']]={

}),_0x5a6d1c&&_0x5a6d1c===_0x91a620['nodeName']['toLowerCase']())_0x91a620=_0x91a620[_0x483019]||_0x91a620;
else{
if((_0x46ef8d=_0xbf1f41[_0x2a7847])&&_0x46ef8d[0x0]===_0x3941df&&_0x46ef8d[0x1]===_0x59752a)return _0x572ae1[0x2]=_0x46ef8d[0x2];
if(_0xbf1f41[_0x2a7847]=_0x572ae1,_0x572ae1[0x2]=_0x23f2b(_0x91a620,_0x4f4fe9,_0xb245d7))return!0x0;

}return!0x1;

};

},_0x4186a9=function(_0x3266f2){
return 0x1<_0x3266f2['length']?function(_0x485bb1,_0x3b0e51,_0xbbf1e7){
for(var _0x12adbf=_0x3266f2['length'];
_0x12adbf--;
)if(!_0x3266f2[_0x12adbf](_0x485bb1,_0x3b0e51,_0xbbf1e7))return!0x1;
return!0x0;

}:_0x3266f2[0x0];

},_0x47f4f0=function(_0x2a853a,_0x3e867b,_0x1c26df,_0x3f2f33,_0x1de376){
for(var _0xe1613f,_0x15d920=[],_0x2f2bbd=0x0,_0x44fb0b=_0x2a853a['length'],_0x12caed=null!=_0x3e867b;
_0x2f2bbd<_0x44fb0b;
_0x2f2bbd++)(_0xe1613f=_0x2a853a[_0x2f2bbd])&&(_0x1c26df&&!_0x1c26df(_0xe1613f,_0x3f2f33,_0x1de376)||(_0x15d920['push'](_0xe1613f),_0x12caed&&_0x3e867b['push'](_0x2f2bbd)));
return _0x15d920;

},_0x57f490=function(_0x352ab0,_0x29a470,_0x5c0877,_0x4e6a5a,_0x10c029,_0x2102e6){
return _0x4e6a5a&&!_0x4e6a5a[_0x5b447b]&&(_0x4e6a5a=_0x57f490(_0x4e6a5a)),_0x10c029&&!_0x10c029[_0x5b447b]&&(_0x10c029=_0x57f490(_0x10c029,_0x2102e6)),_0x31ba6a(function(_0x4cc531,_0x569283,_0x28e577,_0x2d3cb6){
var _0x16253b,_0x3ff5c0,_0x368fce=[],_0xa6766=[],_0x23a38f=_0x569283['length'],_0x1a2e08;
if(!(_0x1a2e08=_0x4cc531)){
_0x1a2e08=_0x29a470||'*';
for(var _0x2ff641=_0x28e577['nodeType']?[_0x28e577]:_0x28e577,_0x3a87ec=[],_0x27c00c=0x0,_0x55a862=_0x2ff641['length'];
_0x27c00c<_0x55a862;
_0x27c00c++)_0x5c8006(_0x1a2e08,_0x2ff641[_0x27c00c],_0x3a87ec);
_0x1a2e08=_0x3a87ec;

}_0x1a2e08=!_0x352ab0||!_0x4cc531&&_0x29a470?_0x1a2e08:_0x47f4f0(_0x1a2e08,_0x368fce,_0x352ab0,_0x28e577,_0x2d3cb6);
_0x2ff641=_0x5c0877?_0x10c029||(_0x4cc531?_0x352ab0:_0x23a38f||_0x4e6a5a)?[]:_0x569283:_0x1a2e08;
if(_0x5c0877&&_0x5c0877(_0x1a2e08,_0x2ff641,_0x28e577,_0x2d3cb6),_0x4e6a5a){
_0x16253b=_0x47f4f0(_0x2ff641,_0xa6766);
_0x4e6a5a(_0x16253b,[],_0x28e577,_0x2d3cb6);
for(_0x28e577=_0x16253b['length'];
_0x28e577--;
)(_0x3ff5c0=_0x16253b[_0x28e577])&&(_0x2ff641[_0xa6766[_0x28e577]]=!(_0x1a2e08[_0xa6766[_0x28e577]]=_0x3ff5c0));

}if(_0x4cc531){
if(_0x10c029||_0x352ab0){
if(_0x10c029){
_0x16253b=[];
for(_0x28e577=_0x2ff641['length'];
_0x28e577--;
)(_0x3ff5c0=_0x2ff641[_0x28e577])&&_0x16253b['push'](_0x1a2e08[_0x28e577]=_0x3ff5c0);
_0x10c029(null,_0x2ff641=[],_0x16253b,_0x2d3cb6);

}for(_0x28e577=_0x2ff641['length'];
_0x28e577--;
)(_0x3ff5c0=_0x2ff641[_0x28e577])&&-0x1<(_0x16253b=_0x10c029?_0x30d3fb(_0x4cc531,_0x3ff5c0):_0x368fce[_0x28e577])&&(_0x4cc531[_0x16253b]=!(_0x569283[_0x16253b]=_0x3ff5c0));

}
}else _0x2ff641=_0x47f4f0(_0x2ff641===_0x569283?_0x2ff641['splice'](_0x23a38f,_0x2ff641['length']):_0x2ff641),_0x10c029?_0x10c029(null,_0x569283,_0x2ff641,_0x2d3cb6):_0x86d2c3['apply'](_0x569283,_0x2ff641);

});

},_0x1e20ca=function(_0x535c60){
var _0x45403b,_0x30f7a9,_0x425f20,_0x214a1a=_0x535c60['length'],_0x4988f6=_0x1d09d0['relative'][_0x535c60[0x0]['type']];
_0x30f7a9=_0x4988f6||_0x1d09d0['relative']['\x20'];
for(var _0x3857ca=_0x4988f6?0x1:0x0,_0x290a24=_0x34cb9d(function(_0x2c2090){
return _0x2c2090===_0x45403b;

},_0x30f7a9,!0x0),_0x3a1e8a=_0x34cb9d(function(_0x3c95f1){
return-0x1<_0x30d3fb(_0x45403b,_0x3c95f1);

},_0x30f7a9,!0x0),_0x362d23=[function(_0x467305,_0x5e79ba,_0x2530d1){
_0x467305=!_0x4988f6&&(_0x2530d1||_0x5e79ba!==_0xaaa586)||((_0x45403b=_0x5e79ba)['nodeType']?_0x290a24(_0x467305,_0x5e79ba,_0x2530d1):_0x3a1e8a(_0x467305,_0x5e79ba,_0x2530d1));
return _0x45403b=null,_0x467305;

}];
_0x3857ca<_0x214a1a;
_0x3857ca++)if(_0x30f7a9=_0x1d09d0['relative'][_0x535c60[_0x3857ca]['type']])_0x362d23=[_0x34cb9d(_0x4186a9(_0x362d23),_0x30f7a9)];
else{
if(_0x30f7a9=_0x1d09d0['filter'][_0x535c60[_0x3857ca]['type']]['apply'](null,_0x535c60[_0x3857ca]['matches']),_0x30f7a9[_0x5b447b]){
for(_0x425f20=++_0x3857ca;
_0x425f20<_0x214a1a&&!_0x1d09d0['relative'][_0x535c60[_0x425f20]['type']];
_0x425f20++);
return _0x57f490(0x1<_0x3857ca&&_0x4186a9(_0x362d23),0x1<_0x3857ca&&_0x4484e9(_0x535c60['slice'](0x0,_0x3857ca-0x1)['concat']({
'value':'\x20'===_0x535c60[_0x3857ca-0x2]['type']?'*':''
}))['replace'](_0x5ce90f,'$1'),_0x30f7a9,_0x3857ca<_0x425f20&&_0x1e20ca(_0x535c60['slice'](_0x3857ca,_0x425f20)),_0x425f20<_0x214a1a&&_0x1e20ca(_0x535c60=_0x535c60['slice'](_0x425f20)),_0x425f20<_0x214a1a&&_0x4484e9(_0x535c60));

}_0x362d23['push'](_0x30f7a9);

}return _0x4186a9(_0x362d23);

},_0x4f6307,_0x45a3e6,_0x1d09d0,_0x3ba105,_0x436554,_0x3eaa37,_0x5d2c61,_0x39d5d4,_0xaaa586,_0x1624c0,_0x4c4324,_0x4e981c,_0x588e4d,_0x144eb9,_0x71fc4,_0x35504e,_0x3f3ca0,_0x2a2101,_0x469bfc,_0x5b447b='sizzle'+0x1*new Date(),_0x2cf86d=_0x313968['document'],_0x3941df=0x0,_0x3b0cd3=0x0,_0x58b0d6=_0x131bb4(),_0x5c27dc=_0x131bb4(),_0x32b50b=_0x131bb4(),_0x5d1702=function(_0x1281bd,_0xb97c01){
return _0x1281bd===_0xb97c01&&(_0x4c4324=!0x0),0x0;

},_0x21f8f6={

}['hasOwnProperty'],_0x5bbf7c=[],_0x9c8265=_0x5bbf7c['pop'],_0x18e10e=_0x5bbf7c['push'],_0x86d2c3=_0x5bbf7c['push'],_0xe0d54c=_0x5bbf7c['slice'],_0x30d3fb=function(_0x2848eb,_0x1e9952){
for(var _0xc08c65=0x0,_0xab61ea=_0x2848eb['length'];
_0xc08c65<_0xab61ea;
_0xc08c65++)if(_0x2848eb[_0xc08c65]===_0x1e9952)return _0xc08c65;
return-0x1;

},_0x2957bb=/[\x20\t\r\n\f]+/g,_0x5ce90f=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x24dede=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x2472b6=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x1a4005=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x401d06=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x46a68c=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x118d32={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x2e567a=/^(?:input|select|textarea|button)$/i,_0x35e2e9=/^h\d$/i,_0x250567=/^[^{
]+\{
\s*\[native \w/,_0x1df93d=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x50e723=/[+~]/,_0x4e161b=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x575d48=function(_0xbcc12f,_0x4a3691,_0x5c4177){
_0xbcc12f='0x'+_0x4a3691-0x10000;
return _0xbcc12f!==_0xbcc12f||_0x5c4177?_0x4a3691:0x0>_0xbcc12f?String['fromCharCode'](_0xbcc12f+0x10000):String['fromCharCode'](_0xbcc12f>>0xa|0xd800,0x3ff&_0xbcc12f|0xdc00);

},_0x568fa=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x2ecc8c=function(_0x12fd34,_0x2c061a){
return _0x2c061a?' '===_0x12fd34?'�':_0x12fd34['slice'](0x0,-0x1)+'\x5c'+_0x12fd34['charCodeAt'](_0x12fd34['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x12fd34;

},_0x109fc8=function(){
_0x4e981c();

},_0x4cdd9d=_0x34cb9d(function(_0xab3155){
return!0x0===_0xab3155['disabled']&&('form'in _0xab3155||'label'in _0xab3155);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x86d2c3['apply'](_0x5bbf7c=_0xe0d54c['call'](_0x2cf86d['childNodes']),_0x2cf86d['childNodes']),_0x5bbf7c[_0x2cf86d['childNodes']['length']]['nodeType'];

}catch(_0x344487){
_0x86d2c3={
'apply':_0x5bbf7c['length']?function(_0x237a5c,_0x3be96f){
_0x18e10e['apply'](_0x237a5c,_0xe0d54c['call'](_0x3be96f));

}:function(_0x437061,_0xf098bc){
for(var _0x58616a=_0x437061['length'],_0x34272e=0x0;
_0x437061[_0x58616a++]=_0xf098bc[_0x34272e++];
);
_0x437061['length']=_0x58616a-0x1;

}
};

}_0x45a3e6=_0x5c8006['support']={

};
_0x436554=_0x5c8006['isXML']=function(_0x4dfc00){
_0x4dfc00=_0x4dfc00&&(_0x4dfc00['ownerDocument']||_0x4dfc00)['documentElement'];
return!!_0x4dfc00&&'HTML'!==_0x4dfc00['nodeName'];

};
_0x4e981c=_0x5c8006['setDocument']=function(_0x38b739){
var _0x19918f,_0x1bf950;
_0x38b739=_0x38b739?_0x38b739['ownerDocument']||_0x38b739:_0x2cf86d;
return _0x38b739!==_0x588e4d&&0x9===_0x38b739['nodeType']&&_0x38b739['documentElement']?(_0x588e4d=_0x38b739,_0x144eb9=_0x588e4d['documentElement'],_0x71fc4=!_0x436554(_0x588e4d),_0x2cf86d!==_0x588e4d&&(_0x1bf950=_0x588e4d['defaultView'])&&_0x1bf950['top']!==_0x1bf950&&(_0x1bf950['addEventListener']?_0x1bf950['addEventListener']('unload',_0x109fc8,!0x1):_0x1bf950['attachEvent']&&_0x1bf950['attachEvent']('onunload',_0x109fc8)),_0x45a3e6['attributes']=_0x44f152(function(_0x168a44){
return _0x168a44['className']='i',!_0x168a44['getAttribute']('className');

}),_0x45a3e6['getElementsByTagName']=_0x44f152(function(_0x8d14f8){
return _0x8d14f8['appendChild'](_0x588e4d['createComment']('')),!_0x8d14f8['getElementsByTagName']('*')['length'];

}),_0x45a3e6['getElementsByClassName']=_0x250567['test'](_0x588e4d['getElementsByClassName']),_0x45a3e6['getById']=_0x44f152(function(_0x226d32){
return _0x144eb9['appendChild'](_0x226d32)['id']=_0x5b447b,!_0x588e4d['getElementsByName']||!_0x588e4d['getElementsByName'](_0x5b447b)['length'];

}),_0x45a3e6['getById']?(_0x1d09d0['filter']['ID']=function(_0x14b8a9){
var _0x1429c5=_0x14b8a9['replace'](_0x4e161b,_0x575d48);
return function(_0x35bb0b){
return _0x35bb0b['getAttribute']('id')===_0x1429c5;

};

},_0x1d09d0['find']['ID']=function(_0x152a1d,_0x464308){
if('undefined'!=typeof _0x464308['getElementById']&&_0x71fc4){
var _0xc20373=_0x464308['getElementById'](_0x152a1d);
return _0xc20373?[_0xc20373]:[];

}
}):(_0x1d09d0['filter']['ID']=function(_0x1156fc){
var _0x34a13b=_0x1156fc['replace'](_0x4e161b,_0x575d48);
return function(_0x1329fd){
return(_0x1329fd='undefined'!=typeof _0x1329fd['getAttributeNode']&&_0x1329fd['getAttributeNode']('id'))&&_0x1329fd['value']===_0x34a13b;

};

},_0x1d09d0['find']['ID']=function(_0x31cd74,_0x70b5b){
if('undefined'!=typeof _0x70b5b['getElementById']&&_0x71fc4){
var _0x44e648,_0x4e9e00,_0x79ce83,_0x281ab4=_0x70b5b['getElementById'](_0x31cd74);
if(_0x281ab4){
if(_0x44e648=_0x281ab4['getAttributeNode']('id'),_0x44e648&&_0x44e648['value']===_0x31cd74)return[_0x281ab4];
_0x79ce83=_0x70b5b['getElementsByName'](_0x31cd74);
for(_0x4e9e00=0x0;
_0x281ab4=_0x79ce83[_0x4e9e00++];
)if(_0x44e648=_0x281ab4['getAttributeNode']('id'),_0x44e648&&_0x44e648['value']===_0x31cd74)return[_0x281ab4];

}return[];

}
}),_0x1d09d0['find']['TAG']=_0x45a3e6['getElementsByTagName']?function(_0x100e88,_0x2e5fad){
return'undefined'!=typeof _0x2e5fad['getElementsByTagName']?_0x2e5fad['getElementsByTagName'](_0x100e88):_0x45a3e6['qsa']?_0x2e5fad['querySelectorAll'](_0x100e88):void 0x0;

}:function(_0x2d998b,_0x12066f){
var _0x6b2b4f,_0x1d3782=[],_0x49f9ec=0x0,_0x5374ec=_0x12066f['getElementsByTagName'](_0x2d998b);
if('*'===_0x2d998b){
for(;
_0x6b2b4f=_0x5374ec[_0x49f9ec++];
)0x1===_0x6b2b4f['nodeType']&&_0x1d3782['push'](_0x6b2b4f);
return _0x1d3782;

}return _0x5374ec;

},_0x1d09d0['find']['CLASS']=_0x45a3e6['getElementsByClassName']&&function(_0x5983f8,_0x3abbbf){
if('undefined'!=typeof _0x3abbbf['getElementsByClassName']&&_0x71fc4)return _0x3abbbf['getElementsByClassName'](_0x5983f8);

},_0x3f3ca0=[],_0x35504e=[],(_0x45a3e6['qsa']=_0x250567['test'](_0x588e4d['querySelectorAll']))&&(_0x44f152(function(_0x1ef596){
_0x144eb9['appendChild'](_0x1ef596)['innerHTML']='<a\x20id=\x27'+_0x5b447b+'\x27></a><select\x20id=\x27'+_0x5b447b+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x1ef596['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x35504e['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x1ef596['querySelectorAll']('[selected]')['length']||_0x35504e['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x1ef596['querySelectorAll']('[id~='+_0x5b447b+'-]')['length']||_0x35504e['push']('~=');
_0x1ef596['querySelectorAll'](':checked')['length']||_0x35504e['push'](':checked');
_0x1ef596['querySelectorAll']('a#'+_0x5b447b+'+*')['length']||_0x35504e['push']('.#.+[+~]');

}),_0x44f152(function(_0x585c14){
_0x585c14['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x10c116=_0x588e4d['createElement']('input');
_0x10c116['setAttribute']('type','hidden');
_0x585c14['appendChild'](_0x10c116)['setAttribute']('name','D');
_0x585c14['querySelectorAll']('[name=d]')['length']&&_0x35504e['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x585c14['querySelectorAll'](':enabled')['length']&&_0x35504e['push'](':enabled',':disabled');
_0x144eb9['appendChild'](_0x585c14)['disabled']=!0x0;
0x2!==_0x585c14['querySelectorAll'](':disabled')['length']&&_0x35504e['push'](':enabled',':disabled');
_0x585c14['querySelectorAll']('*,:x');
_0x35504e['push'](',.*:');

})),(_0x45a3e6['matchesSelector']=_0x250567['test'](_0x2a2101=_0x144eb9['matches']||_0x144eb9['webkitMatchesSelector']||_0x144eb9['mozMatchesSelector']||_0x144eb9['oMatchesSelector']||_0x144eb9['msMatchesSelector']))&&_0x44f152(function(_0x258c07){
_0x45a3e6['disconnectedMatch']=_0x2a2101['call'](_0x258c07,'*');
_0x2a2101['call'](_0x258c07,'[s!=\x27\x27]:x');
_0x3f3ca0['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x35504e=_0x35504e['length']&&RegExp(_0x35504e['join']('|')),_0x3f3ca0=_0x3f3ca0['length']&&RegExp(_0x3f3ca0['join']('|')),_0x19918f=_0x250567['test'](_0x144eb9['compareDocumentPosition']),_0x469bfc=_0x19918f||_0x250567['test'](_0x144eb9['contains'])?function(_0x40a451,_0x105709){
var _0x452054=0x9===_0x40a451['nodeType']?_0x40a451['documentElement']:_0x40a451,_0x28eeef=_0x105709&&_0x105709['parentNode'];
return _0x40a451===_0x28eeef||!(!_0x28eeef||0x1!==_0x28eeef['nodeType']||!(_0x452054['contains']?_0x452054['contains'](_0x28eeef):_0x40a451['compareDocumentPosition']&&0x10&_0x40a451['compareDocumentPosition'](_0x28eeef)));

}:function(_0x201858,_0x314103){
if(_0x314103)for(;
_0x314103=_0x314103['parentNode'];
)if(_0x314103===_0x201858)return!0x0;
return!0x1;

},_0x5d1702=_0x19918f?function(_0x225d45,_0x4c6995){
if(_0x225d45===_0x4c6995)return _0x4c4324=!0x0,0x0;
var _0x8b2809=!_0x225d45['compareDocumentPosition']-!_0x4c6995['compareDocumentPosition'];
return _0x8b2809?_0x8b2809:(_0x8b2809=(_0x225d45['ownerDocument']||_0x225d45)===(_0x4c6995['ownerDocument']||_0x4c6995)?_0x225d45['compareDocumentPosition'](_0x4c6995):0x1,0x1&_0x8b2809||!_0x45a3e6['sortDetached']&&_0x4c6995['compareDocumentPosition'](_0x225d45)===_0x8b2809?_0x225d45===_0x588e4d||_0x225d45['ownerDocument']===_0x2cf86d&&_0x469bfc(_0x2cf86d,_0x225d45)?-0x1:_0x4c6995===_0x588e4d||_0x4c6995['ownerDocument']===_0x2cf86d&&_0x469bfc(_0x2cf86d,_0x4c6995)?0x1:_0x1624c0?_0x30d3fb(_0x1624c0,_0x225d45)-_0x30d3fb(_0x1624c0,_0x4c6995):0x0:0x4&_0x8b2809?-0x1:0x1);

}:function(_0x25d846,_0x3a6f4d){
if(_0x25d846===_0x3a6f4d)return _0x4c4324=!0x0,0x0;
var _0x5ee9d9,_0x46797b=0x0;
_0x5ee9d9=_0x25d846['parentNode'];
var _0x3f47f2=_0x3a6f4d['parentNode'],_0x36c49d=[_0x25d846],_0x1fb6d5=[_0x3a6f4d];
if(!_0x5ee9d9||!_0x3f47f2)return _0x25d846===_0x588e4d?-0x1:_0x3a6f4d===_0x588e4d?0x1:_0x5ee9d9?-0x1:_0x3f47f2?0x1:_0x1624c0?_0x30d3fb(_0x1624c0,_0x25d846)-_0x30d3fb(_0x1624c0,_0x3a6f4d):0x0;
if(_0x5ee9d9===_0x3f47f2)return _0x190c0e(_0x25d846,_0x3a6f4d);
for(_0x5ee9d9=_0x25d846;
_0x5ee9d9=_0x5ee9d9['parentNode'];
)_0x36c49d['unshift'](_0x5ee9d9);
for(_0x5ee9d9=_0x3a6f4d;
_0x5ee9d9=_0x5ee9d9['parentNode'];
)_0x1fb6d5['unshift'](_0x5ee9d9);
for(;
_0x36c49d[_0x46797b]===_0x1fb6d5[_0x46797b];
)_0x46797b++;
return _0x46797b?_0x190c0e(_0x36c49d[_0x46797b],_0x1fb6d5[_0x46797b]):_0x36c49d[_0x46797b]===_0x2cf86d?-0x1:_0x1fb6d5[_0x46797b]===_0x2cf86d?0x1:0x0;

},_0x588e4d):_0x588e4d;

};
_0x5c8006['matches']=function(_0x2a33df,_0x278e0d){
return _0x5c8006(_0x2a33df,null,null,_0x278e0d);

};
_0x5c8006['matchesSelector']=function(_0x21c015,_0x18284d){
if((_0x21c015['ownerDocument']||_0x21c015)!==_0x588e4d&&_0x4e981c(_0x21c015),_0x18284d=_0x18284d['replace'](_0x1a4005,'=\x27$1\x27]'),_0x45a3e6['matchesSelector']&&_0x71fc4&&!_0x32b50b[_0x18284d+'\x20']&&(!_0x3f3ca0||!_0x3f3ca0['test'](_0x18284d))&&(!_0x35504e||!_0x35504e['test'](_0x18284d)))try{
var _0xa11bfe=_0x2a2101['call'](_0x21c015,_0x18284d);
if(_0xa11bfe||_0x45a3e6['disconnectedMatch']||_0x21c015['document']&&0xb!==_0x21c015['document']['nodeType'])return _0xa11bfe;

}catch(_0x1e897f){

}return 0x0<_0x5c8006(_0x18284d,_0x588e4d,null,[_0x21c015])['length'];

};
_0x5c8006['contains']=function(_0x171486,_0x2bed9a){
return(_0x171486['ownerDocument']||_0x171486)!==_0x588e4d&&_0x4e981c(_0x171486),_0x469bfc(_0x171486,_0x2bed9a);

};
_0x5c8006['attr']=function(_0x30ee3a,_0x2b212e){
(_0x30ee3a['ownerDocument']||_0x30ee3a)!==_0x588e4d&&_0x4e981c(_0x30ee3a);
var _0x2874c3=_0x1d09d0['attrHandle'][_0x2b212e['toLowerCase']()],_0x2874c3=_0x2874c3&&_0x21f8f6['call'](_0x1d09d0['attrHandle'],_0x2b212e['toLowerCase']())?_0x2874c3(_0x30ee3a,_0x2b212e,!_0x71fc4):void 0x0;
return void 0x0!==_0x2874c3?_0x2874c3:_0x45a3e6['attributes']||!_0x71fc4?_0x30ee3a['getAttribute'](_0x2b212e):(_0x2874c3=_0x30ee3a['getAttributeNode'](_0x2b212e))&&_0x2874c3['specified']?_0x2874c3['value']:null;

};
_0x5c8006['escape']=function(_0x3c7d90){
return(_0x3c7d90+'')['replace'](_0x568fa,_0x2ecc8c);

};
_0x5c8006['error']=function(_0x28feea){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x28feea);

};
_0x5c8006['uniqueSort']=function(_0x23ccbb){
var _0x3b4835,_0x36c2f0=[],_0x44c63f=0x0,_0x58f246=0x0;
if(_0x4c4324=!_0x45a3e6['detectDuplicates'],_0x1624c0=!_0x45a3e6['sortStable']&&_0x23ccbb['slice'](0x0),_0x23ccbb['sort'](_0x5d1702),_0x4c4324){
for(;
_0x3b4835=_0x23ccbb[_0x58f246++];
)_0x3b4835===_0x23ccbb[_0x58f246]&&(_0x44c63f=_0x36c2f0['push'](_0x58f246));
for(;
_0x44c63f--;
)_0x23ccbb['splice'](_0x36c2f0[_0x44c63f],0x1);

}return _0x1624c0=null,_0x23ccbb;

};
_0x3ba105=_0x5c8006['getText']=function(_0x26daa5){
var _0xb55791,_0x34cec6='',_0x37dad4=0x0;
if(_0xb55791=_0x26daa5['nodeType'])if(0x1===_0xb55791||0x9===_0xb55791||0xb===_0xb55791){
if('string'==typeof _0x26daa5['textContent'])return _0x26daa5['textContent'];
for(_0x26daa5=_0x26daa5['firstChild'];
_0x26daa5;
_0x26daa5=_0x26daa5['nextSibling'])_0x34cec6+=_0x3ba105(_0x26daa5);

}else{
if(0x3===_0xb55791||0x4===_0xb55791)return _0x26daa5['nodeValue'];

}else for(;
_0xb55791=_0x26daa5[_0x37dad4++];
)_0x34cec6+=_0x3ba105(_0xb55791);
return _0x34cec6;

};
_0x1d09d0=_0x5c8006['selectors']={
'cacheLength':0x32,'createPseudo':_0x31ba6a,'match':_0x118d32,'attrHandle':{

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
'ATTR':function(_0x5ddfc2){
return _0x5ddfc2[0x1]=_0x5ddfc2[0x1]['replace'](_0x4e161b,_0x575d48),_0x5ddfc2[0x3]=(_0x5ddfc2[0x3]||_0x5ddfc2[0x4]||_0x5ddfc2[0x5]||'')['replace'](_0x4e161b,_0x575d48),'~='===_0x5ddfc2[0x2]&&(_0x5ddfc2[0x3]='\x20'+_0x5ddfc2[0x3]+'\x20'),_0x5ddfc2['slice'](0x0,0x4);

},'CHILD':function(_0x66bdba){
return _0x66bdba[0x1]=_0x66bdba[0x1]['toLowerCase'](),'nth'===_0x66bdba[0x1]['slice'](0x0,0x3)?(_0x66bdba[0x3]||_0x5c8006['error'](_0x66bdba[0x0]),_0x66bdba[0x4]=+(_0x66bdba[0x4]?_0x66bdba[0x5]+(_0x66bdba[0x6]||0x1):0x2*('even'===_0x66bdba[0x3]||'odd'===_0x66bdba[0x3])),_0x66bdba[0x5]=+(_0x66bdba[0x7]+_0x66bdba[0x8]||'odd'===_0x66bdba[0x3])):_0x66bdba[0x3]&&_0x5c8006['error'](_0x66bdba[0x0]),_0x66bdba;

},'PSEUDO':function(_0x37a7bd){
var _0x325fa9,_0x5a7ead=!_0x37a7bd[0x6]&&_0x37a7bd[0x2];
return _0x118d32['CHILD']['test'](_0x37a7bd[0x0])?null:(_0x37a7bd[0x3]?_0x37a7bd[0x2]=_0x37a7bd[0x4]||_0x37a7bd[0x5]||'':_0x5a7ead&&_0x401d06['test'](_0x5a7ead)&&(_0x325fa9=_0x3eaa37(_0x5a7ead,!0x0))&&(_0x325fa9=_0x5a7ead['indexOf'](')',_0x5a7ead['length']-_0x325fa9)-_0x5a7ead['length'])&&(_0x37a7bd[0x0]=_0x37a7bd[0x0]['slice'](0x0,_0x325fa9),_0x37a7bd[0x2]=_0x5a7ead['slice'](0x0,_0x325fa9)),_0x37a7bd['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x22275f){
var _0x194f9d=_0x22275f['replace'](_0x4e161b,_0x575d48)['toLowerCase']();
return'*'===_0x22275f?function(){
return!0x0;

}:function(_0x4e0f45){
return _0x4e0f45['nodeName']&&_0x4e0f45['nodeName']['toLowerCase']()===_0x194f9d;

};

},'CLASS':function(_0x103143){
var _0x5d8214=_0x58b0d6[_0x103143+'\x20'];
return _0x5d8214||(_0x5d8214=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x103143+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x58b0d6(_0x103143,function(_0x58f5da){
return _0x5d8214['test']('string'==typeof _0x58f5da['className']&&_0x58f5da['className']||'undefined'!=typeof _0x58f5da['getAttribute']&&_0x58f5da['getAttribute']('class')||'');

});

},'ATTR':function(_0x486b62,_0x5c8e7f,_0xda4900){
return function(_0x18e11c){
_0x18e11c=_0x5c8006['attr'](_0x18e11c,_0x486b62);
return null==_0x18e11c?'!='===_0x5c8e7f:!_0x5c8e7f||(_0x18e11c+='','='===_0x5c8e7f?_0x18e11c===_0xda4900:'!='===_0x5c8e7f?_0x18e11c!==_0xda4900:'^='===_0x5c8e7f?_0xda4900&&0x0===_0x18e11c['indexOf'](_0xda4900):'*='===_0x5c8e7f?_0xda4900&&-0x1<_0x18e11c['indexOf'](_0xda4900):'$='===_0x5c8e7f?_0xda4900&&_0x18e11c['slice'](-_0xda4900['length'])===_0xda4900:'~='===_0x5c8e7f?-0x1<('\x20'+_0x18e11c['replace'](_0x2957bb,'\x20')+'\x20')['indexOf'](_0xda4900):'|='===_0x5c8e7f&&(_0x18e11c===_0xda4900||_0x18e11c['slice'](0x0,_0xda4900['length']+0x1)===_0xda4900+'-'));

};

},'CHILD':function(_0x157d92,_0x543a3b,_0x197ec1,_0x26ff86,_0x126dd1){
var _0x52193a='nth'!==_0x157d92['slice'](0x0,0x3),_0x2570d7='last'!==_0x157d92['slice'](-0x4),_0x2465c6='of-type'===_0x543a3b;
return 0x1===_0x26ff86&&0x0===_0x126dd1?function(_0x3dbbb6){
return!!_0x3dbbb6['parentNode'];

}:function(_0x2de6d4,_0x4cab71,_0x17b759){
var _0x341ef8,_0x351698,_0x129e05,_0x4d4da1,_0x225084,_0x20f0e8;
_0x4cab71=_0x52193a!==_0x2570d7?'nextSibling':'previousSibling';
var _0x5cde01=_0x2de6d4['parentNode'],_0x43449f=_0x2465c6&&_0x2de6d4['nodeName']['toLowerCase']();
_0x17b759=!_0x17b759&&!_0x2465c6;
var _0x5a6389=!0x1;
if(_0x5cde01){
if(_0x52193a){
for(;
_0x4cab71;
){
for(_0x4d4da1=_0x2de6d4;
_0x4d4da1=_0x4d4da1[_0x4cab71];
)if(_0x2465c6?_0x4d4da1['nodeName']['toLowerCase']()===_0x43449f:0x1===_0x4d4da1['nodeType'])return!0x1;
_0x20f0e8=_0x4cab71='only'===_0x157d92&&!_0x20f0e8&&'nextSibling';

}return!0x0;

}if(_0x20f0e8=[_0x2570d7?_0x5cde01['firstChild']:_0x5cde01['lastChild']],_0x2570d7&&_0x17b759){
_0x4d4da1=_0x5cde01;
_0x129e05=_0x4d4da1[_0x5b447b]||(_0x4d4da1[_0x5b447b]={

});
_0x351698=_0x129e05[_0x4d4da1['uniqueID']]||(_0x129e05[_0x4d4da1['uniqueID']]={

});
_0x341ef8=_0x351698[_0x157d92]||[];
_0x5a6389=(_0x225084=_0x341ef8[0x0]===_0x3941df&&_0x341ef8[0x1])&&_0x341ef8[0x2];
for(_0x4d4da1=_0x225084&&_0x5cde01['childNodes'][_0x225084];
_0x4d4da1=++_0x225084&&_0x4d4da1&&_0x4d4da1[_0x4cab71]||(_0x5a6389=_0x225084=0x0)||_0x20f0e8['pop']();
)if(0x1===_0x4d4da1['nodeType']&&++_0x5a6389&&_0x4d4da1===_0x2de6d4){
_0x351698[_0x157d92]=[_0x3941df,_0x225084,_0x5a6389];
break;

}
}else if(_0x17b759&&(_0x4d4da1=_0x2de6d4,_0x129e05=_0x4d4da1[_0x5b447b]||(_0x4d4da1[_0x5b447b]={

}),_0x351698=_0x129e05[_0x4d4da1['uniqueID']]||(_0x129e05[_0x4d4da1['uniqueID']]={

}),_0x341ef8=_0x351698[_0x157d92]||[],_0x225084=_0x341ef8[0x0]===_0x3941df&&_0x341ef8[0x1],_0x5a6389=_0x225084),!0x1===_0x5a6389)for(;
(_0x4d4da1=++_0x225084&&_0x4d4da1&&_0x4d4da1[_0x4cab71]||(_0x5a6389=_0x225084=0x0)||_0x20f0e8['pop']())&&(!(_0x2465c6?_0x4d4da1['nodeName']['toLowerCase']()===_0x43449f:0x1===_0x4d4da1['nodeType'])||!++_0x5a6389||!(_0x17b759&&(_0x129e05=_0x4d4da1[_0x5b447b]||(_0x4d4da1[_0x5b447b]={

}),_0x351698=_0x129e05[_0x4d4da1['uniqueID']]||(_0x129e05[_0x4d4da1['uniqueID']]={

}),_0x351698[_0x157d92]=[_0x3941df,_0x5a6389]),_0x4d4da1===_0x2de6d4));
);
return _0x5a6389-=_0x126dd1,_0x5a6389===_0x26ff86||0x0===_0x5a6389%_0x26ff86&&0x0<=_0x5a6389/_0x26ff86;

}
};

},'PSEUDO':function(_0x2637b3,_0x3149e6){
var _0x633d38,_0x89d383=_0x1d09d0['pseudos'][_0x2637b3]||_0x1d09d0['setFilters'][_0x2637b3['toLowerCase']()]||_0x5c8006['error']('unsupported\x20pseudo:\x20'+_0x2637b3);
return _0x89d383[_0x5b447b]?_0x89d383(_0x3149e6):0x1<_0x89d383['length']?(_0x633d38=[_0x2637b3,_0x2637b3,'',_0x3149e6],_0x1d09d0['setFilters']['hasOwnProperty'](_0x2637b3['toLowerCase']())?_0x31ba6a(function(_0x199dde,_0xc3105a){
for(var _0x5929a6,_0x575083=_0x89d383(_0x199dde,_0x3149e6),_0x3398c2=_0x575083['length'];
_0x3398c2--;
)_0x5929a6=_0x30d3fb(_0x199dde,_0x575083[_0x3398c2]),_0x199dde[_0x5929a6]=!(_0xc3105a[_0x5929a6]=_0x575083[_0x3398c2]);

}):function(_0x51162e){
return _0x89d383(_0x51162e,0x0,_0x633d38);

}):_0x89d383;

}
},'pseudos':{
'not':_0x31ba6a(function(_0xbe448e){
var _0x31589f=[],_0x4781d0=[],_0x464bdc=_0x5d2c61(_0xbe448e['replace'](_0x5ce90f,'$1'));
return _0x464bdc[_0x5b447b]?_0x31ba6a(function(_0x5275c9,_0x342d38,_0x15f73b,_0xd54b52){
var _0x3d4fc0;
_0x15f73b=_0x464bdc(_0x5275c9,null,_0xd54b52,[]);
for(_0xd54b52=_0x5275c9['length'];
_0xd54b52--;
)(_0x3d4fc0=_0x15f73b[_0xd54b52])&&(_0x5275c9[_0xd54b52]=!(_0x342d38[_0xd54b52]=_0x3d4fc0));

}):function(_0x31a117,_0x4bb62c,_0x4dfde4){
return _0x31589f[0x0]=_0x31a117,_0x464bdc(_0x31589f,null,_0x4dfde4,_0x4781d0),_0x31589f[0x0]=null,!_0x4781d0['pop']();

};

}),'has':_0x31ba6a(function(_0x5449b2){
return function(_0x2453af){
return 0x0<_0x5c8006(_0x5449b2,_0x2453af)['length'];

};

}),'contains':_0x31ba6a(function(_0x33b4db){
return _0x33b4db=_0x33b4db['replace'](_0x4e161b,_0x575d48),function(_0x5fafcb){
return-0x1<(_0x5fafcb['textContent']||_0x5fafcb['innerText']||_0x3ba105(_0x5fafcb))['indexOf'](_0x33b4db);

};

}),'lang':_0x31ba6a(function(_0xeff521){
return _0x46a68c['test'](_0xeff521||'')||_0x5c8006['error']('unsupported\x20lang:\x20'+_0xeff521),_0xeff521=_0xeff521['replace'](_0x4e161b,_0x575d48)['toLowerCase'](),function(_0x1f28a0){
var _0x2dda47;
do if(_0x2dda47=_0x71fc4?_0x1f28a0['lang']:_0x1f28a0['getAttribute']('xml:lang')||_0x1f28a0['getAttribute']('lang'))return _0x2dda47=_0x2dda47['toLowerCase'](),_0x2dda47===_0xeff521||0x0===_0x2dda47['indexOf'](_0xeff521+'-');
while((_0x1f28a0=_0x1f28a0['parentNode'])&&0x1===_0x1f28a0['nodeType']);
return!0x1;

};

}),'target':function(_0x13ab8d){
var _0xe57416=_0x313968['location']&&_0x313968['location']['hash'];
return _0xe57416&&_0xe57416['slice'](0x1)===_0x13ab8d['id'];

},'root':function(_0x587919){
return _0x587919===_0x144eb9;

},'focus':function(_0x2b4100){
return _0x2b4100===_0x588e4d['activeElement']&&(!_0x588e4d['hasFocus']||_0x588e4d['hasFocus']())&&!(!_0x2b4100['type']&&!_0x2b4100['href']&&!~_0x2b4100['tabIndex']);

},'enabled':_0x1612a3(!0x1),'disabled':_0x1612a3(!0x0),'checked':function(_0x48cc7f){
var _0x5b11b2=_0x48cc7f['nodeName']['toLowerCase']();
return'input'===_0x5b11b2&&!!_0x48cc7f['checked']||'option'===_0x5b11b2&&!!_0x48cc7f['selected'];

},'selected':function(_0x2cc2e5){
return _0x2cc2e5['parentNode']&&_0x2cc2e5['parentNode']['selectedIndex'],!0x0===_0x2cc2e5['selected'];

},'empty':function(_0x1e2a79){
for(_0x1e2a79=_0x1e2a79['firstChild'];
_0x1e2a79;
_0x1e2a79=_0x1e2a79['nextSibling'])if(0x6>_0x1e2a79['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0xa876c9){
return!_0x1d09d0['pseudos']['empty'](_0xa876c9);

},'header':function(_0x53a239){
return _0x35e2e9['test'](_0x53a239['nodeName']);

},'input':function(_0x5bc7fb){
return _0x2e567a['test'](_0x5bc7fb['nodeName']);

},'button':function(_0xb2274e){
var _0x6242f=_0xb2274e['nodeName']['toLowerCase']();
return'input'===_0x6242f&&'button'===_0xb2274e['type']||'button'===_0x6242f;

},'text':function(_0x96eb84){
var _0x29ef63;
return'input'===_0x96eb84['nodeName']['toLowerCase']()&&'text'===_0x96eb84['type']&&(null==(_0x29ef63=_0x96eb84['getAttribute']('type'))||'text'===_0x29ef63['toLowerCase']());

},'first':_0x42fb04(function(){
return[0x0];

}),'last':_0x42fb04(function(_0x4eb9e6,_0x1cea79){
return[_0x1cea79-0x1];

}),'eq':_0x42fb04(function(_0x4dab9b,_0x5f503b,_0x4083c9){
return[0x0>_0x4083c9?_0x4083c9+_0x5f503b:_0x4083c9];

}),'even':_0x42fb04(function(_0x481ba5,_0x3d183c){
for(var _0x5a64ce=0x0;
_0x5a64ce<_0x3d183c;
_0x5a64ce+=0x2)_0x481ba5['push'](_0x5a64ce);
return _0x481ba5;

}),'odd':_0x42fb04(function(_0x113bbe,_0x453ed3){
for(var _0x51559c=0x1;
_0x51559c<_0x453ed3;
_0x51559c+=0x2)_0x113bbe['push'](_0x51559c);
return _0x113bbe;

}),'lt':_0x42fb04(function(_0x20302a,_0x22d470,_0x56d552){
for(_0x22d470=0x0>_0x56d552?_0x56d552+_0x22d470:_0x56d552;
0x0<=--_0x22d470;
)_0x20302a['push'](_0x22d470);
return _0x20302a;

}),'gt':_0x42fb04(function(_0x1f932a,_0x47c3d3,_0x125da9){
for(_0x125da9=0x0>_0x125da9?_0x125da9+_0x47c3d3:_0x125da9;
++_0x125da9<_0x47c3d3;
)_0x1f932a['push'](_0x125da9);
return _0x1f932a;

})
}
};
_0x1d09d0['pseudos']['nth']=_0x1d09d0['pseudos']['eq'];
for(_0x4f6307 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x1d09d0['pseudos'][_0x4f6307]=_0x1f5548(_0x4f6307);
for(_0x4f6307 in{
'submit':!0x0,'reset':!0x0
})_0x1d09d0['pseudos'][_0x4f6307]=_0x429554(_0x4f6307);
_0x3854e0['prototype']=_0x1d09d0['filters']=_0x1d09d0['pseudos'];
_0x1d09d0['setFilters']=new _0x3854e0();
_0x3eaa37=_0x5c8006['tokenize']=function(_0x315bf9,_0xc087ae){
var _0x296602,_0x9b6254,_0x36ff2e,_0x26b704,_0x5e58be,_0x3ec1ca,_0x63a772;
if(_0x5e58be=_0x5c27dc[_0x315bf9+'\x20'])return _0xc087ae?0x0:_0x5e58be['slice'](0x0);
_0x5e58be=_0x315bf9;
_0x3ec1ca=[];
for(_0x63a772=_0x1d09d0['preFilter'];
_0x5e58be;
){
_0x296602&&!(_0x9b6254=_0x24dede['exec'](_0x5e58be))||(_0x9b6254&&(_0x5e58be=_0x5e58be['slice'](_0x9b6254[0x0]['length'])||_0x5e58be),_0x3ec1ca['push'](_0x36ff2e=[]));
_0x296602=!0x1;
(_0x9b6254=_0x2472b6['exec'](_0x5e58be))&&(_0x296602=_0x9b6254['shift'](),_0x36ff2e['push']({
'value':_0x296602,'type':_0x9b6254[0x0]['replace'](_0x5ce90f,'\x20')
}),_0x5e58be=_0x5e58be['slice'](_0x296602['length']));
for(_0x26b704 in _0x1d09d0['filter'])!(_0x9b6254=_0x118d32[_0x26b704]['exec'](_0x5e58be))||_0x63a772[_0x26b704]&&!(_0x9b6254=_0x63a772[_0x26b704](_0x9b6254))||(_0x296602=_0x9b6254['shift'](),_0x36ff2e['push']({
'value':_0x296602,'type':_0x26b704,'matches':_0x9b6254
}),_0x5e58be=_0x5e58be['slice'](_0x296602['length']));
if(!_0x296602)break;

}return _0xc087ae?_0x5e58be['length']:_0x5e58be?_0x5c8006['error'](_0x315bf9):_0x5c27dc(_0x315bf9,_0x3ec1ca)['slice'](0x0);

};
_0x4e2f13=(_0x5d2c61=_0x5c8006['compile']=function(_0x99b81f,_0x1b1bd9){
var _0x29a5b0,_0x250e89=[],_0x4420fc=[],_0x55db33=_0x32b50b[_0x99b81f+'\x20'];
if(!_0x55db33){
_0x1b1bd9||(_0x1b1bd9=_0x3eaa37(_0x99b81f));
for(_0x29a5b0=_0x1b1bd9['length'];
_0x29a5b0--;
)_0x55db33=_0x1e20ca(_0x1b1bd9[_0x29a5b0]),_0x55db33[_0x5b447b]?_0x250e89['push'](_0x55db33):_0x4420fc['push'](_0x55db33);
_0x29a5b0=_0x32b50b;
var _0x27b2b6=0x0<_0x250e89['length'],_0x454864=0x0<_0x4420fc['length'],_0x55db33=function(_0x17865e,_0x1e3133,_0x2fe67b,_0x38aa54,_0x289147){
var _0x562b08,_0x3e70b6,_0x1b89d3,_0x26f3a6=0x0,_0x4564b1='0',_0x595b53=_0x17865e&&[],_0x72b0cd=[],_0xa3558d=_0xaaa586,_0xec6474=_0x17865e||_0x454864&&_0x1d09d0['find']['TAG']('*',_0x289147),_0x290f19=_0x3941df+=null==_0xa3558d?0x1:Math['random']()||0.1,_0x4daec3=_0xec6474['length'];
for(_0x289147&&(_0xaaa586=_0x1e3133===_0x588e4d||_0x1e3133||_0x289147);
_0x4564b1!==_0x4daec3&&null!=(_0x562b08=_0xec6474[_0x4564b1]);
_0x4564b1++){
if(_0x454864&&_0x562b08){
_0x3e70b6=0x0;
for(_0x1e3133||_0x562b08['ownerDocument']===_0x588e4d||(_0x4e981c(_0x562b08),_0x2fe67b=!_0x71fc4);
_0x1b89d3=_0x4420fc[_0x3e70b6++];
)if(_0x1b89d3(_0x562b08,_0x1e3133||_0x588e4d,_0x2fe67b)){
_0x38aa54['push'](_0x562b08);
break;

}_0x289147&&(_0x3941df=_0x290f19);

}_0x27b2b6&&((_0x562b08=!_0x1b89d3&&_0x562b08)&&_0x26f3a6--,_0x17865e&&_0x595b53['push'](_0x562b08));

}if(_0x26f3a6+=_0x4564b1,_0x27b2b6&&_0x4564b1!==_0x26f3a6){
for(_0x3e70b6=0x0;
_0x1b89d3=_0x250e89[_0x3e70b6++];
)_0x1b89d3(_0x595b53,_0x72b0cd,_0x1e3133,_0x2fe67b);
if(_0x17865e){
if(0x0<_0x26f3a6)for(;
_0x4564b1--;
)_0x595b53[_0x4564b1]||_0x72b0cd[_0x4564b1]||(_0x72b0cd[_0x4564b1]=_0x9c8265['call'](_0x38aa54));
_0x72b0cd=_0x47f4f0(_0x72b0cd);

}_0x86d2c3['apply'](_0x38aa54,_0x72b0cd);
_0x289147&&!_0x17865e&&0x0<_0x72b0cd['length']&&0x1<_0x26f3a6+_0x250e89['length']&&_0x5c8006['uniqueSort'](_0x38aa54);

}return _0x289147&&(_0x3941df=_0x290f19,_0xaaa586=_0xa3558d),_0x595b53;

},_0x55db33=_0x27b2b6?_0x31ba6a(_0x55db33):_0x55db33,_0x55db33=_0x29a5b0(_0x99b81f,_0x55db33);
_0x55db33['selector']=_0x99b81f;

}return _0x55db33;

},_0x39d5d4=_0x5c8006['select']=function(_0x3be976,_0x3957c1,_0x5f488f,_0x3de403){
var _0x2b0031,_0x320f69,_0x45df87,_0x1825e0,_0xb7f17d,_0x189f0c='function'==typeof _0x3be976&&_0x3be976,_0x6f2e3a=!_0x3de403&&_0x3eaa37(_0x3be976=_0x189f0c['selector']||_0x3be976);
if(_0x5f488f=_0x5f488f||[],0x1===_0x6f2e3a['length']){
if(_0x320f69=_0x6f2e3a[0x0]=_0x6f2e3a[0x0]['slice'](0x0),0x2<_0x320f69['length']&&'ID'===(_0x45df87=_0x320f69[0x0])['type']&&0x9===_0x3957c1['nodeType']&&_0x71fc4&&_0x1d09d0['relative'][_0x320f69[0x1]['type']]){
if(_0x3957c1=(_0x1d09d0['find']['ID'](_0x45df87['matches'][0x0]['replace'](_0x4e161b,_0x575d48),_0x3957c1)||[])[0x0],!_0x3957c1)return _0x5f488f;
_0x189f0c&&(_0x3957c1=_0x3957c1['parentNode']);
_0x3be976=_0x3be976['slice'](_0x320f69['shift']()['value']['length']);

}for(_0x2b0031=_0x118d32['needsContext']['test'](_0x3be976)?0x0:_0x320f69['length'];
_0x2b0031--&&!(_0x45df87=_0x320f69[_0x2b0031],_0x1d09d0['relative'][_0x1825e0=_0x45df87['type']]);
)if((_0xb7f17d=_0x1d09d0['find'][_0x1825e0])&&(_0x3de403=_0xb7f17d(_0x45df87['matches'][0x0]['replace'](_0x4e161b,_0x575d48),_0x50e723['test'](_0x320f69[0x0]['type'])&&_0x387f3d(_0x3957c1['parentNode'])||_0x3957c1))){
if(_0x320f69['splice'](_0x2b0031,0x1),_0x3be976=_0x3de403['length']&&_0x4484e9(_0x320f69),!_0x3be976)return _0x86d2c3['apply'](_0x5f488f,_0x3de403),_0x5f488f;
break;

}
}return(_0x189f0c||_0x5d2c61(_0x3be976,_0x6f2e3a))(_0x3de403,_0x3957c1,!_0x71fc4,_0x5f488f,!_0x3957c1||_0x50e723['test'](_0x3be976)&&_0x387f3d(_0x3957c1['parentNode'])||_0x3957c1),_0x5f488f;

},_0x45a3e6['sortStable']=_0x5b447b['split']('')['sort'](_0x5d1702)['join']('')===_0x5b447b,_0x45a3e6['detectDuplicates']=!!_0x4c4324,_0x4e981c(),_0x45a3e6['sortDetached']=_0x44f152(function(_0x3dde07){
return 0x1&_0x3dde07['compareDocumentPosition'](_0x588e4d['createElement']('fieldset'));

}),_0x44f152(function(_0x209525){
return _0x209525['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x209525['firstChild']['getAttribute']('href');

})||_0x20cd13('type|href|height|width',function(_0x24fa21,_0x21a46d,_0x4c1a1d){
if(!_0x4c1a1d)return _0x24fa21['getAttribute'](_0x21a46d,'type'===_0x21a46d['toLowerCase']()?0x1:0x2);

}),_0x45a3e6['attributes']&&_0x44f152(function(_0x2ffdef){
return _0x2ffdef['innerHTML']='<input/>',_0x2ffdef['firstChild']['setAttribute']('value',''),''===_0x2ffdef['firstChild']['getAttribute']('value');

})||_0x20cd13('value',function(_0x74cdb,_0x4e9c33,_0x3ab30e){
if(!_0x3ab30e&&'input'===_0x74cdb['nodeName']['toLowerCase']())return _0x74cdb['defaultValue'];

}),_0x44f152(function(_0x55f3de){
return null==_0x55f3de['getAttribute']('disabled');

})||_0x20cd13('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x489220,_0x468384,_0x4a60ab){
var _0x5eacae;
if(!_0x4a60ab)return!0x0===_0x489220[_0x468384]?_0x468384['toLowerCase']():(_0x5eacae=_0x489220['getAttributeNode'](_0x468384))&&_0x5eacae['specified']?_0x5eacae['value']:null;

}),_0x5c8006);
_0x358c9e['find']=_0x4e2f13;
_0x358c9e['expr']=_0x4e2f13['selectors'];
_0x358c9e['expr'][':']=_0x358c9e['expr']['pseudos'];
_0x358c9e['uniqueSort']=_0x358c9e['unique']=_0x4e2f13['uniqueSort'];
_0x358c9e['text']=_0x4e2f13['getText'];
_0x358c9e['isXMLDoc']=_0x4e2f13['isXML'];
_0x358c9e['contains']=_0x4e2f13['contains'];
_0x358c9e['escapeSelector']=_0x4e2f13['escape'];
var _0x124716=function(_0x5e9037,_0x58c6fc,_0xdc08f9){
for(var _0x5c75b5=[],_0x3c45fc=void 0x0!==_0xdc08f9;
(_0x5e9037=_0x5e9037[_0x58c6fc])&&0x9!==_0x5e9037['nodeType'];
)if(0x1===_0x5e9037['nodeType']){
if(_0x3c45fc&&_0x358c9e(_0x5e9037)['is'](_0xdc08f9))break;
_0x5c75b5['push'](_0x5e9037);

}return _0x5c75b5;

},_0x1b8add=function(_0x20f780,_0x287f2d){
for(var _0x220e67=[];
_0x20f780;
_0x20f780=_0x20f780['nextSibling'])0x1===_0x20f780['nodeType']&&_0x20f780!==_0x287f2d&&_0x220e67['push'](_0x20f780);
return _0x220e67;

},_0x5537f8=_0x358c9e['expr']['match']['needsContext'],_0xbdc8cf=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x1d260b=/^.[^:#\[\.,]*$/;
_0x358c9e['filter']=function(_0x32351f,_0x55cc7c,_0xe3620f){
var _0x37b75c=_0x55cc7c[0x0];
return _0xe3620f&&(_0x32351f=':not('+_0x32351f+')'),0x1===_0x55cc7c['length']&&0x1===_0x37b75c['nodeType']?_0x358c9e['find']['matchesSelector'](_0x37b75c,_0x32351f)?[_0x37b75c]:[]:_0x358c9e['find']['matches'](_0x32351f,_0x358c9e['grep'](_0x55cc7c,function(_0x18090f){
return 0x1===_0x18090f['nodeType'];

}));

};
_0x358c9e['fn']['extend']({
'find':function(_0x3bd410){
var _0x351341,_0x3e80ec,_0x2f04c8=this['length'],_0x5a7080=this;
if('string'!=typeof _0x3bd410)return this['pushStack'](_0x358c9e(_0x3bd410)['filter'](function(){
for(_0x351341=0x0;
_0x351341<_0x2f04c8;
_0x351341++)if(_0x358c9e['contains'](_0x5a7080[_0x351341],this))return!0x0;

}));
_0x3e80ec=this['pushStack']([]);
for(_0x351341=0x0;
_0x351341<_0x2f04c8;
_0x351341++)_0x358c9e['find'](_0x3bd410,_0x5a7080[_0x351341],_0x3e80ec);
return 0x1<_0x2f04c8?_0x358c9e['uniqueSort'](_0x3e80ec):_0x3e80ec;

},'filter':function(_0xd1cf43){
return this['pushStack'](_0x4b51d8(this,_0xd1cf43||[],!0x1));

},'not':function(_0x1bf2d0){
return this['pushStack'](_0x4b51d8(this,_0x1bf2d0||[],!0x0));

},'is':function(_0x2b2ced){
return!!_0x4b51d8(this,'string'==typeof _0x2b2ced&&_0x5537f8['test'](_0x2b2ced)?_0x358c9e(_0x2b2ced):_0x2b2ced||[],!0x1)['length'];

}
});
var _0x34c71b,_0x599c41=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x358c9e['fn']['init']=function(_0x52cdf2,_0x5041bf,_0x12a4d0){
var _0x6e4f61,_0x4222a6;
if(!_0x52cdf2)return this;
if(_0x12a4d0=_0x12a4d0||_0x34c71b,'string'==typeof _0x52cdf2){
if(_0x6e4f61='<'===_0x52cdf2[0x0]&&'>'===_0x52cdf2[_0x52cdf2['length']-0x1]&&0x3<=_0x52cdf2['length']?[null,_0x52cdf2,null]:_0x599c41['exec'](_0x52cdf2),!_0x6e4f61||!_0x6e4f61[0x1]&&_0x5041bf)return!_0x5041bf||_0x5041bf['jquery']?(_0x5041bf||_0x12a4d0)['find'](_0x52cdf2):this['constructor'](_0x5041bf)['find'](_0x52cdf2);
if(_0x6e4f61[0x1]){
if(_0x5041bf=_0x5041bf instanceof _0x358c9e?_0x5041bf[0x0]:_0x5041bf,_0x358c9e['merge'](this,_0x358c9e['parseHTML'](_0x6e4f61[0x1],_0x5041bf&&_0x5041bf['nodeType']?_0x5041bf['ownerDocument']||_0x5041bf:_0x33a14f,!0x0)),_0xbdc8cf['test'](_0x6e4f61[0x1])&&_0x358c9e['isPlainObject'](_0x5041bf))for(_0x6e4f61 in _0x5041bf)_0x358c9e['isFunction'](this[_0x6e4f61])?this[_0x6e4f61](_0x5041bf[_0x6e4f61]):this['attr'](_0x6e4f61,_0x5041bf[_0x6e4f61]);
return this;

}return _0x4222a6=_0x33a14f['getElementById'](_0x6e4f61[0x2]),_0x4222a6&&(this[0x0]=_0x4222a6,this['length']=0x1),this;

}return _0x52cdf2['nodeType']?(this[0x0]=_0x52cdf2,this['length']=0x1,this):_0x358c9e['isFunction'](_0x52cdf2)?void 0x0!==_0x12a4d0['ready']?_0x12a4d0['ready'](_0x52cdf2):_0x52cdf2(_0x358c9e):_0x358c9e['makeArray'](_0x52cdf2,this);

})['prototype']=_0x358c9e['fn'];
_0x34c71b=_0x358c9e(_0x33a14f);
var _0x1510ec=/^(?:parents|prev(?:Until|All))/,_0x5c64c2={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x358c9e['fn']['extend']({
'has':function(_0x15a726){
var _0x546149=_0x358c9e(_0x15a726,this),_0x52a7c3=_0x546149['length'];
return this['filter'](function(){
for(var _0x40cedb=0x0;
_0x40cedb<_0x52a7c3;
_0x40cedb++)if(_0x358c9e['contains'](this,_0x546149[_0x40cedb]))return!0x0;

});

},'closest':function(_0x315963,_0x478f25){
var _0x153e13,_0x910abb=0x0,_0x2cde3b=this['length'],_0x395352=[],_0xad7ada='string'!=typeof _0x315963&&_0x358c9e(_0x315963);
if(!_0x5537f8['test'](_0x315963))for(;
_0x910abb<_0x2cde3b;
_0x910abb++)for(_0x153e13=this[_0x910abb];
_0x153e13&&_0x153e13!==_0x478f25;
_0x153e13=_0x153e13['parentNode'])if(0xb>_0x153e13['nodeType']&&(_0xad7ada?-0x1<_0xad7ada['index'](_0x153e13):0x1===_0x153e13['nodeType']&&_0x358c9e['find']['matchesSelector'](_0x153e13,_0x315963))){
_0x395352['push'](_0x153e13);
break;

}return this['pushStack'](0x1<_0x395352['length']?_0x358c9e['uniqueSort'](_0x395352):_0x395352);

},'index':function(_0x14c70c){
return _0x14c70c?'string'==typeof _0x14c70c?_0xf638d4['call'](_0x358c9e(_0x14c70c),this[0x0]):_0xf638d4['call'](this,_0x14c70c['jquery']?_0x14c70c[0x0]:_0x14c70c):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0xc30b52,_0x555583){
return this['pushStack'](_0x358c9e['uniqueSort'](_0x358c9e['merge'](this['get'](),_0x358c9e(_0xc30b52,_0x555583))));

},'addBack':function(_0x573b88){
return this['add'](null==_0x573b88?this['prevObject']:this['prevObject']['filter'](_0x573b88));

}
});
_0x358c9e['each']({
'parent':function(_0x5671df){
return(_0x5671df=_0x5671df['parentNode'])&&0xb!==_0x5671df['nodeType']?_0x5671df:null;

},'parents':function(_0x140647){
return _0x124716(_0x140647,'parentNode');

},'parentsUntil':function(_0x430a38,_0x13704e,_0x29e129){
return _0x124716(_0x430a38,'parentNode',_0x29e129);

},'next':function(_0x6bc5f0){
return _0x16b0b4(_0x6bc5f0,'nextSibling');

},'prev':function(_0x1dc158){
return _0x16b0b4(_0x1dc158,'previousSibling');

},'nextAll':function(_0x23d26d){
return _0x124716(_0x23d26d,'nextSibling');

},'prevAll':function(_0x181f33){
return _0x124716(_0x181f33,'previousSibling');

},'nextUntil':function(_0x165ac9,_0x4e4838,_0x381903){
return _0x124716(_0x165ac9,'nextSibling',_0x381903);

},'prevUntil':function(_0x401b1e,_0x5cc7c6,_0x269803){
return _0x124716(_0x401b1e,'previousSibling',_0x269803);

},'siblings':function(_0x4ea668){
return _0x1b8add((_0x4ea668['parentNode']||{

})['firstChild'],_0x4ea668);

},'children':function(_0x529041){
return _0x1b8add(_0x529041['firstChild']);

},'contents':function(_0x2aa80d){
return _0x537a7a(_0x2aa80d,'iframe')?_0x2aa80d['contentDocument']:(_0x537a7a(_0x2aa80d,'template')&&(_0x2aa80d=_0x2aa80d['content']||_0x2aa80d),_0x358c9e['merge']([],_0x2aa80d['childNodes']));

}
},function(_0x291e3e,_0x14c2a0){
_0x358c9e['fn'][_0x291e3e]=function(_0x586e4d,_0x1c86ae){
var _0x5172a3=_0x358c9e['map'](this,_0x14c2a0,_0x586e4d);
return'Until'!==_0x291e3e['slice'](-0x5)&&(_0x1c86ae=_0x586e4d),_0x1c86ae&&'string'==typeof _0x1c86ae&&(_0x5172a3=_0x358c9e['filter'](_0x1c86ae,_0x5172a3)),0x1<this['length']&&(_0x5c64c2[_0x291e3e]||_0x358c9e['uniqueSort'](_0x5172a3),_0x1510ec['test'](_0x291e3e)&&_0x5172a3['reverse']()),this['pushStack'](_0x5172a3);

};

});
var _0x4912e3=/[^\x20\t\r\n\f]+/g;
_0x358c9e['Callbacks']=function(_0x4768e0){
var _0x4f63e8;
if('string'==typeof _0x4768e0){
var _0x10a1c3={

};
_0x4f63e8=(_0x358c9e['each'](_0x4768e0['match'](_0x4912e3)||[],function(_0x15d3bf,_0x32ace3){
_0x10a1c3[_0x32ace3]=!0x0;

}),_0x10a1c3);

}else _0x4f63e8=_0x358c9e['extend']({

},_0x4768e0);
_0x4768e0=_0x4f63e8;
var _0x3a2970,_0x3c3b64,_0x92f881,_0x5cdc49,_0x50d3d3=[],_0x230008=[],_0x251169=-0x1,_0x3f9fa6=function(){
_0x5cdc49=_0x5cdc49||_0x4768e0['once'];
for(_0x92f881=_0x3a2970=!0x0;
_0x230008['length'];
_0x251169=-0x1)for(_0x3c3b64=_0x230008['shift']();
++_0x251169<_0x50d3d3['length'];
)!0x1===_0x50d3d3[_0x251169]['apply'](_0x3c3b64[0x0],_0x3c3b64[0x1])&&_0x4768e0['stopOnFalse']&&(_0x251169=_0x50d3d3['length'],_0x3c3b64=!0x1);
_0x4768e0['memory']||(_0x3c3b64=!0x1);
_0x3a2970=!0x1;
_0x5cdc49&&(_0x50d3d3=_0x3c3b64?[]:'');

},_0x9cacf9={
'add':function(){
return _0x50d3d3&&(_0x3c3b64&&!_0x3a2970&&(_0x251169=_0x50d3d3['length']-0x1,_0x230008['push'](_0x3c3b64)),function _0x57e2b8(_0x475b08){
_0x358c9e['each'](_0x475b08,function(_0x432ced,_0x556ebb){
_0x358c9e['isFunction'](_0x556ebb)?_0x4768e0['unique']&&_0x9cacf9['has'](_0x556ebb)||_0x50d3d3['push'](_0x556ebb):_0x556ebb&&_0x556ebb['length']&&'string'!==_0x358c9e['type'](_0x556ebb)&&_0x57e2b8(_0x556ebb);

});

}(arguments),_0x3c3b64&&!_0x3a2970&&_0x3f9fa6()),this;

},'remove':function(){
return _0x358c9e['each'](arguments,function(_0x414882,_0x18c4c4){
for(var _0x1e1a5a;
-0x1<(_0x1e1a5a=_0x358c9e['inArray'](_0x18c4c4,_0x50d3d3,_0x1e1a5a));
)_0x50d3d3['splice'](_0x1e1a5a,0x1),_0x1e1a5a<=_0x251169&&_0x251169--;

}),this;

},'has':function(_0x52244a){
return _0x52244a?-0x1<_0x358c9e['inArray'](_0x52244a,_0x50d3d3):0x0<_0x50d3d3['length'];

},'empty':function(){
return _0x50d3d3&&(_0x50d3d3=[]),this;

},'disable':function(){
return _0x5cdc49=_0x230008=[],_0x50d3d3=_0x3c3b64='',this;

},'disabled':function(){
return!_0x50d3d3;

},'lock':function(){
return _0x5cdc49=_0x230008=[],_0x3c3b64||_0x3a2970||(_0x50d3d3=_0x3c3b64=''),this;

},'locked':function(){
return!!_0x5cdc49;

},'fireWith':function(_0x1b2cfd,_0x29f687){
return _0x5cdc49||(_0x29f687=_0x29f687||[],_0x29f687=[_0x1b2cfd,_0x29f687['slice']?_0x29f687['slice']():_0x29f687],_0x230008['push'](_0x29f687),_0x3a2970||_0x3f9fa6()),this;

},'fire':function(){
return _0x9cacf9['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x92f881;

}
};
return _0x9cacf9;

};
_0x358c9e['extend']({
'Deferred':function(_0x9e3cd3){
var _0x422813=[['notify','progress',_0x358c9e['Callbacks']('memory'),_0x358c9e['Callbacks']('memory'),0x2],['resolve','done',_0x358c9e['Callbacks']('once\x20memory'),_0x358c9e['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x358c9e['Callbacks']('once\x20memory'),_0x358c9e['Callbacks']('once\x20memory'),0x1,'rejected']],_0x88369b='pending',_0x354e9e={
'state':function(){
return _0x88369b;

},'always':function(){
return _0x1aa9e8['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x594856){
return _0x354e9e['then'](null,_0x594856);

},'pipe':function(){
var _0x281eb1=arguments;
return _0x358c9e['Deferred'](function(_0x2de4e4){
_0x358c9e['each'](_0x422813,function(_0x3d263d,_0x2c19c8){
var _0x3f5c8a=_0x358c9e['isFunction'](_0x281eb1[_0x2c19c8[0x4]])&&_0x281eb1[_0x2c19c8[0x4]];
_0x1aa9e8[_0x2c19c8[0x1]](function(){
var _0x181675=_0x3f5c8a&&_0x3f5c8a['apply'](this,arguments);
_0x181675&&_0x358c9e['isFunction'](_0x181675['promise'])?_0x181675['promise']()['progress'](_0x2de4e4['notify'])['done'](_0x2de4e4['resolve'])['fail'](_0x2de4e4['reject']):_0x2de4e4[_0x2c19c8[0x0]+'With'](this,_0x3f5c8a?[_0x181675]:arguments);

});

});
_0x281eb1=null;

})['promise']();

},'then':function(_0x524385,_0x269c5d,_0x29298a){
function _0x460669(_0x2f1b30,_0x4c04fc,_0xb017d5,_0xc50c6){
return function(){
var _0xae2346=this,_0x2c819e=arguments,_0x25aeb7=function(){
var _0x196e42,_0xde2bdd;
if(!(_0x2f1b30<_0x18412d)){
if(_0x196e42=_0xb017d5['apply'](_0xae2346,_0x2c819e),_0x196e42===_0x4c04fc['promise']())throw new TypeError('Thenable\x20self-resolution');
_0xde2bdd=_0x196e42&&('object'==typeof _0x196e42||'function'==typeof _0x196e42)&&_0x196e42['then'];
_0x358c9e['isFunction'](_0xde2bdd)?_0xc50c6?_0xde2bdd['call'](_0x196e42,_0x460669(_0x18412d,_0x4c04fc,_0x593697,_0xc50c6),_0x460669(_0x18412d,_0x4c04fc,_0x402837,_0xc50c6)):(_0x18412d++,_0xde2bdd['call'](_0x196e42,_0x460669(_0x18412d,_0x4c04fc,_0x593697,_0xc50c6),_0x460669(_0x18412d,_0x4c04fc,_0x402837,_0xc50c6),_0x460669(_0x18412d,_0x4c04fc,_0x593697,_0x4c04fc['notifyWith']))):(_0xb017d5!==_0x593697&&(_0xae2346=void 0x0,_0x2c819e=[_0x196e42]),(_0xc50c6||_0x4c04fc['resolveWith'])(_0xae2346,_0x2c819e));

}
},_0x20fb7d=_0xc50c6?_0x25aeb7:function(){
try{
_0x25aeb7();

}catch(_0x3d69d7){
_0x358c9e['Deferred']['exceptionHook']&&_0x358c9e['Deferred']['exceptionHook'](_0x3d69d7,_0x20fb7d['stackTrace']),_0x2f1b30+0x1>=_0x18412d&&(_0xb017d5!==_0x402837&&(_0xae2346=void 0x0,_0x2c819e=[_0x3d69d7]),_0x4c04fc['rejectWith'](_0xae2346,_0x2c819e));

}
};
_0x2f1b30?_0x20fb7d():(_0x358c9e['Deferred']['getStackHook']&&(_0x20fb7d['stackTrace']=_0x358c9e['Deferred']['getStackHook']()),_0x1d648c['setTimeout'](_0x20fb7d));

};

}var _0x18412d=0x0;
return _0x358c9e['Deferred'](function(_0x3e9e26){
_0x422813[0x0][0x3]['add'](_0x460669(0x0,_0x3e9e26,_0x358c9e['isFunction'](_0x29298a)?_0x29298a:_0x593697,_0x3e9e26['notifyWith']));
_0x422813[0x1][0x3]['add'](_0x460669(0x0,_0x3e9e26,_0x358c9e['isFunction'](_0x524385)?_0x524385:_0x593697));
_0x422813[0x2][0x3]['add'](_0x460669(0x0,_0x3e9e26,_0x358c9e['isFunction'](_0x269c5d)?_0x269c5d:_0x402837));

})['promise']();

},'promise':function(_0x1155d9){
return null!=_0x1155d9?_0x358c9e['extend'](_0x1155d9,_0x354e9e):_0x354e9e;

}
},_0x1aa9e8={

};
return _0x358c9e['each'](_0x422813,function(_0x2dabf2,_0x1e3c4c){
var _0x4aa324=_0x1e3c4c[0x2],_0x32c7e0=_0x1e3c4c[0x5];
_0x354e9e[_0x1e3c4c[0x1]]=_0x4aa324['add'];
_0x32c7e0&&_0x4aa324['add'](function(){
_0x88369b=_0x32c7e0;

},_0x422813[0x3-_0x2dabf2][0x2]['disable'],_0x422813[0x0][0x2]['lock']);
_0x4aa324['add'](_0x1e3c4c[0x3]['fire']);
_0x1aa9e8[_0x1e3c4c[0x0]]=function(){
return _0x1aa9e8[_0x1e3c4c[0x0]+'With'](this===_0x1aa9e8?void 0x0:this,arguments),this;

};
_0x1aa9e8[_0x1e3c4c[0x0]+'With']=_0x4aa324['fireWith'];

}),_0x354e9e['promise'](_0x1aa9e8),_0x9e3cd3&&_0x9e3cd3['call'](_0x1aa9e8,_0x1aa9e8),_0x1aa9e8;

},'when':function(_0x54ebf9){
var _0x4e8541=arguments['length'],_0x6e0ab2=_0x4e8541,_0x2ecb3e=Array(_0x6e0ab2),_0x3aa709=_0x25d148['call'](arguments),_0x3293f9=_0x358c9e['Deferred'](),_0x19ae35=function(_0x448598){
return function(_0x4bd9f9){
_0x2ecb3e[_0x448598]=this;
_0x3aa709[_0x448598]=0x1<arguments['length']?_0x25d148['call'](arguments):_0x4bd9f9;
--_0x4e8541||_0x3293f9['resolveWith'](_0x2ecb3e,_0x3aa709);

};

};
if(0x1>=_0x4e8541&&(_0x2322a6(_0x54ebf9,_0x3293f9['done'](_0x19ae35(_0x6e0ab2))['resolve'],_0x3293f9['reject'],!_0x4e8541),'pending'===_0x3293f9['state']()||_0x358c9e['isFunction'](_0x3aa709[_0x6e0ab2]&&_0x3aa709[_0x6e0ab2]['then'])))return _0x3293f9['then']();
for(;
_0x6e0ab2--;
)_0x2322a6(_0x3aa709[_0x6e0ab2],_0x19ae35(_0x6e0ab2),_0x3293f9['reject']);
return _0x3293f9['promise']();

}
});
var _0x8a154d=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x358c9e['Deferred']['exceptionHook']=function(_0x4027ba,_0x4b8f5e){
_0x1d648c['console']&&_0x1d648c['console']['warn']&&_0x4027ba&&_0x8a154d['test'](_0x4027ba['name'])&&_0x1d648c['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4027ba['message'],_0x4027ba['stack'],_0x4b8f5e);

};
_0x358c9e['readyException']=function(_0x2a5f37){
_0x1d648c['setTimeout'](function(){
throw _0x2a5f37;

});

};
var _0x385a69=_0x358c9e['Deferred']();
_0x358c9e['fn']['ready']=function(_0x4d5cb5){
return _0x385a69['then'](_0x4d5cb5)['catch'](function(_0x2ef437){
_0x358c9e['readyException'](_0x2ef437);

}),this;

};
_0x358c9e['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x4806a0){
(!0x0===_0x4806a0?--_0x358c9e['readyWait']:_0x358c9e['isReady'])||(_0x358c9e['isReady']=!0x0,!0x0!==_0x4806a0&&0x0<--_0x358c9e['readyWait']||_0x385a69['resolveWith'](_0x33a14f,[_0x358c9e]));

}
});
_0x358c9e['ready']['then']=_0x385a69['then'];
'complete'===_0x33a14f['readyState']||'loading'!==_0x33a14f['readyState']&&!_0x33a14f['documentElement']['doScroll']?_0x1d648c['setTimeout'](_0x358c9e['ready']):(_0x33a14f['addEventListener']('DOMContentLoaded',_0x1da9ce),_0x1d648c['addEventListener']('load',_0x1da9ce));
var _0x3af4f9=function(_0x46341c,_0xf2556,_0x3b2e6a,_0x35ff81,_0x1b70b5,_0x3eea6e,_0x36d0f7){
var _0xd052ea=0x0,_0x58bd44=_0x46341c['length'],_0x20eb66=null==_0x3b2e6a;
if('object'===_0x358c9e['type'](_0x3b2e6a))for(_0xd052ea in(_0x1b70b5=!0x0,_0x3b2e6a))_0x3af4f9(_0x46341c,_0xf2556,_0xd052ea,_0x3b2e6a[_0xd052ea],!0x0,_0x3eea6e,_0x36d0f7);
else if(void 0x0!==_0x35ff81&&(_0x1b70b5=!0x0,_0x358c9e['isFunction'](_0x35ff81)||(_0x36d0f7=!0x0),_0x20eb66&&(_0x36d0f7?(_0xf2556['call'](_0x46341c,_0x35ff81),_0xf2556=null):(_0x20eb66=_0xf2556,_0xf2556=function(_0x3b2592,_0x2a5e68,_0x164f16){
return _0x20eb66['call'](_0x358c9e(_0x3b2592),_0x164f16);

})),_0xf2556))for(;
_0xd052ea<_0x58bd44;
_0xd052ea++)_0xf2556(_0x46341c[_0xd052ea],_0x3b2e6a,_0x36d0f7?_0x35ff81:_0x35ff81['call'](_0x46341c[_0xd052ea],_0xd052ea,_0xf2556(_0x46341c[_0xd052ea],_0x3b2e6a)));
return _0x1b70b5?_0x46341c:_0x20eb66?_0xf2556['call'](_0x46341c):_0x58bd44?_0xf2556(_0x46341c[0x0],_0x3b2e6a):_0x3eea6e;

},_0x245625=function(_0x10b2e1){
return 0x1===_0x10b2e1['nodeType']||0x9===_0x10b2e1['nodeType']||!+_0x10b2e1['nodeType'];

};
_0x1d84d1['uid']=0x1;
_0x1d84d1['prototype']={
'cache':function(_0x441fc9){
var _0x458823=_0x441fc9[this['expando']];
return _0x458823||(_0x458823={

},_0x245625(_0x441fc9)&&(_0x441fc9['nodeType']?_0x441fc9[this['expando']]=_0x458823:Object['defineProperty'](_0x441fc9,this['expando'],{
'value':_0x458823,'configurable':!0x0
}))),_0x458823;

},'set':function(_0x1930c3,_0x1897e3,_0x118477){
var _0x26107c;
_0x1930c3=this['cache'](_0x1930c3);
if('string'==typeof _0x1897e3)_0x1930c3[_0x358c9e['camelCase'](_0x1897e3)]=_0x118477;
else for(_0x26107c in _0x1897e3)_0x1930c3[_0x358c9e['camelCase'](_0x26107c)]=_0x1897e3[_0x26107c];
return _0x1930c3;

},'get':function(_0x7f22c6,_0x5ef831){
return void 0x0===_0x5ef831?this['cache'](_0x7f22c6):_0x7f22c6[this['expando']]&&_0x7f22c6[this['expando']][_0x358c9e['camelCase'](_0x5ef831)];

},'access':function(_0x2a62fc,_0x367022,_0x4f4b54){
return void 0x0===_0x367022||_0x367022&&'string'==typeof _0x367022&&void 0x0===_0x4f4b54?this['get'](_0x2a62fc,_0x367022):(this['set'](_0x2a62fc,_0x367022,_0x4f4b54),void 0x0!==_0x4f4b54?_0x4f4b54:_0x367022);

},'remove':function(_0x2d6831,_0x46428b){
var _0x42e305,_0x253201=_0x2d6831[this['expando']];
if(void 0x0!==_0x253201){
if(void 0x0!==_0x46428b){
Array['isArray'](_0x46428b)?_0x46428b=_0x46428b['map'](_0x358c9e['camelCase']):(_0x46428b=_0x358c9e['camelCase'](_0x46428b),_0x46428b=_0x46428b in _0x253201?[_0x46428b]:_0x46428b['match'](_0x4912e3)||[]);
for(_0x42e305=_0x46428b['length'];
_0x42e305--;
)delete _0x253201[_0x46428b[_0x42e305]];

}(void 0x0===_0x46428b||_0x358c9e['isEmptyObject'](_0x253201))&&(_0x2d6831['nodeType']?_0x2d6831[this['expando']]=void 0x0:delete _0x2d6831[this['expando']]);

}
},'hasData':function(_0x585137){
_0x585137=_0x585137[this['expando']];
return void 0x0!==_0x585137&&!_0x358c9e['isEmptyObject'](_0x585137);

}
};
var _0x562445=new _0x1d84d1(),_0x273c13=new _0x1d84d1(),_0x1cfa5b=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x31006f=/[A-Z]/g;
_0x358c9e['extend']({
'hasData':function(_0x171381){
return _0x273c13['hasData'](_0x171381)||_0x562445['hasData'](_0x171381);

},'data':function(_0x524287,_0x2cb063,_0x17cfb2){
return _0x273c13['access'](_0x524287,_0x2cb063,_0x17cfb2);

},'removeData':function(_0x5d2bf0,_0x5d409c){
_0x273c13['remove'](_0x5d2bf0,_0x5d409c);

},'_data':function(_0x33a2f7,_0x36a599,_0x347183){
return _0x562445['access'](_0x33a2f7,_0x36a599,_0x347183);

},'_removeData':function(_0x40b8f5,_0x503cfe){
_0x562445['remove'](_0x40b8f5,_0x503cfe);

}
});
_0x358c9e['fn']['extend']({
'data':function(_0x5e04cf,_0x5d4095){
var _0x568a52,_0x1c0dfc,_0x9fd7aa,_0xd88ce0=this[0x0],_0x59564=_0xd88ce0&&_0xd88ce0['attributes'];
if(void 0x0===_0x5e04cf){
if(this['length']&&(_0x9fd7aa=_0x273c13['get'](_0xd88ce0),0x1===_0xd88ce0['nodeType']&&!_0x562445['get'](_0xd88ce0,'hasDataAttrs'))){
for(_0x568a52=_0x59564['length'];
_0x568a52--;
)_0x59564[_0x568a52]&&(_0x1c0dfc=_0x59564[_0x568a52]['name'],0x0===_0x1c0dfc['indexOf']('data-')&&(_0x1c0dfc=_0x358c9e['camelCase'](_0x1c0dfc['slice'](0x5)),_0x9c4898(_0xd88ce0,_0x1c0dfc,_0x9fd7aa[_0x1c0dfc])));
_0x562445['set'](_0xd88ce0,'hasDataAttrs',!0x0);

}return _0x9fd7aa;

}return'object'==typeof _0x5e04cf?this['each'](function(){
_0x273c13['set'](this,_0x5e04cf);

}):_0x3af4f9(this,function(_0xd62286){
var _0x20e4a5;
if(_0xd88ce0&&void 0x0===_0xd62286){
if((_0x20e4a5=_0x273c13['get'](_0xd88ce0,_0x5e04cf),void 0x0!==_0x20e4a5)||(_0x20e4a5=_0x9c4898(_0xd88ce0,_0x5e04cf),void 0x0!==_0x20e4a5))return _0x20e4a5;

}else this['each'](function(){
_0x273c13['set'](this,_0x5e04cf,_0xd62286);

});

},null,_0x5d4095,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x16a955){
return this['each'](function(){
_0x273c13['remove'](this,_0x16a955);

});

}
});
_0x358c9e['extend']({
'queue':function(_0x267ec4,_0x102695,_0xa6ca96){
var _0x3b4873;
if(_0x267ec4)return _0x102695=(_0x102695||'fx')+'queue',_0x3b4873=_0x562445['get'](_0x267ec4,_0x102695),_0xa6ca96&&(!_0x3b4873||Array['isArray'](_0xa6ca96)?_0x3b4873=_0x562445['access'](_0x267ec4,_0x102695,_0x358c9e['makeArray'](_0xa6ca96)):_0x3b4873['push'](_0xa6ca96)),_0x3b4873||[];

},'dequeue':function(_0x2c797d,_0x35f5c6){
_0x35f5c6=_0x35f5c6||'fx';
var _0x55a634=_0x358c9e['queue'](_0x2c797d,_0x35f5c6),_0x2d0b67=_0x55a634['length'],_0x114d3a=_0x55a634['shift'](),_0x40c9f0=_0x358c9e['_queueHooks'](_0x2c797d,_0x35f5c6),_0x3ed4da=function(){
_0x358c9e['dequeue'](_0x2c797d,_0x35f5c6);

};
'inprogress'===_0x114d3a&&(_0x114d3a=_0x55a634['shift'](),_0x2d0b67--);
_0x114d3a&&('fx'===_0x35f5c6&&_0x55a634['unshift']('inprogress'),delete _0x40c9f0['stop'],_0x114d3a['call'](_0x2c797d,_0x3ed4da,_0x40c9f0));
!_0x2d0b67&&_0x40c9f0&&_0x40c9f0['empty']['fire']();

},'_queueHooks':function(_0x1ecb0a,_0x2c1d7a){
var _0x19edc4=_0x2c1d7a+'queueHooks';
return _0x562445['get'](_0x1ecb0a,_0x19edc4)||_0x562445['access'](_0x1ecb0a,_0x19edc4,{
'empty':_0x358c9e['Callbacks']('once\x20memory')['add'](function(){
_0x562445['remove'](_0x1ecb0a,[_0x2c1d7a+'queue',_0x19edc4]);

})
});

}
});
_0x358c9e['fn']['extend']({
'queue':function(_0x5976f2,_0x4b4ff4){
var _0x2edbc8=0x2;
return'string'!=typeof _0x5976f2&&(_0x4b4ff4=_0x5976f2,_0x5976f2='fx',_0x2edbc8--),arguments['length']<_0x2edbc8?_0x358c9e['queue'](this[0x0],_0x5976f2):void 0x0===_0x4b4ff4?this:this['each'](function(){
var _0x566389=_0x358c9e['queue'](this,_0x5976f2,_0x4b4ff4);
_0x358c9e['_queueHooks'](this,_0x5976f2);
'fx'===_0x5976f2&&'inprogress'!==_0x566389[0x0]&&_0x358c9e['dequeue'](this,_0x5976f2);

});

},'dequeue':function(_0x32ab8a){
return this['each'](function(){
_0x358c9e['dequeue'](this,_0x32ab8a);

});

},'clearQueue':function(_0x473e9b){
return this['queue'](_0x473e9b||'fx',[]);

},'promise':function(_0x30a46a,_0x48655c){
var _0x2c3917,_0x4ba22c=0x1,_0x2e5789=_0x358c9e['Deferred'](),_0x48b258=this,_0x109b5c=this['length'],_0x55ec27=function(){
--_0x4ba22c||_0x2e5789['resolveWith'](_0x48b258,[_0x48b258]);

};
'string'!=typeof _0x30a46a&&(_0x48655c=_0x30a46a,_0x30a46a=void 0x0);
for(_0x30a46a=_0x30a46a||'fx';
_0x109b5c--;
)(_0x2c3917=_0x562445['get'](_0x48b258[_0x109b5c],_0x30a46a+'queueHooks'))&&_0x2c3917['empty']&&(_0x4ba22c++,_0x2c3917['empty']['add'](_0x55ec27));
return _0x55ec27(),_0x2e5789['promise'](_0x48655c);

}
});
var _0x3c5ff6=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x5dc3dd=RegExp('^(?:([+-])=|)('+_0x3c5ff6+')([a-z%]*)$','i'),_0x22ae92=['Top','Right','Bottom','Left'],_0xbbf879=function(_0x2d83c1,_0x499347){
return _0x2d83c1=_0x499347||_0x2d83c1,'none'===_0x2d83c1['style']['display']||''===_0x2d83c1['style']['display']&&_0x358c9e['contains'](_0x2d83c1['ownerDocument'],_0x2d83c1)&&'none'===_0x358c9e['css'](_0x2d83c1,'display');

},_0x738a0e=function(_0x7d4eec,_0x1ff7a6,_0x3460a3,_0x6e4fab){
var _0x3e54db,_0x17848b={

};
for(_0x3e54db in _0x1ff7a6)_0x17848b[_0x3e54db]=_0x7d4eec['style'][_0x3e54db],_0x7d4eec['style'][_0x3e54db]=_0x1ff7a6[_0x3e54db];
_0x3460a3=_0x3460a3['apply'](_0x7d4eec,_0x6e4fab||[]);
for(_0x3e54db in _0x1ff7a6)_0x7d4eec['style'][_0x3e54db]=_0x17848b[_0x3e54db];
return _0x3460a3;

},_0x2ae02c={

};
_0x358c9e['fn']['extend']({
'show':function(){
return _0x521f8c(this,!0x0);

},'hide':function(){
return _0x521f8c(this);

},'toggle':function(_0xe5f41f){
return'boolean'==typeof _0xe5f41f?_0xe5f41f?this['show']():this['hide']():this['each'](function(){
_0xbbf879(this)?_0x358c9e(this)['show']():_0x358c9e(this)['hide']();

});

}
});
var _0x469b4b=/^(?:checkbox|radio)$/i,_0x1318dc=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x41e0f3=/^$|\/(?:java|ecma)script/i,_0x54ca12={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x54ca12['optgroup']=_0x54ca12['option'];
_0x54ca12['tbody']=_0x54ca12['tfoot']=_0x54ca12['colgroup']=_0x54ca12['caption']=_0x54ca12['thead'];
_0x54ca12['th']=_0x54ca12['td'];
var _0x509b94=/<|&#?\w+;
/,_0x4d2ca3=_0x33a14f['createDocumentFragment']()['appendChild'](_0x33a14f['createElement']('div')),_0x50547d=_0x33a14f['createElement']('input');
_0x50547d['setAttribute']('type','radio');
_0x50547d['setAttribute']('checked','checked');
_0x50547d['setAttribute']('name','t');
_0x4d2ca3['appendChild'](_0x50547d);
_0x525452['checkClone']=_0x4d2ca3['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x4d2ca3['innerHTML']='<textarea>x</textarea>';
_0x525452['noCloneChecked']=!!_0x4d2ca3['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x594545=_0x33a14f['documentElement'],_0x233108=/^key/,_0x8b88d0=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x591f8e=/^([^.]*)(?:\.(.+)|)/;
_0x358c9e['event']={
'global':{

},'add':function(_0x4cf66c,_0x3794e2,_0x431cf5,_0x27ea5e,_0x1811b6){
var _0x530e35,_0x2f5c58,_0xd1918c,_0x470084,_0x4019ef,_0x11f6f4,_0x332729,_0x27420b,_0x300406,_0x1d39ce;
if(_0x4019ef=_0x562445['get'](_0x4cf66c)){
_0x431cf5['handler']&&(_0x530e35=_0x431cf5,_0x431cf5=_0x530e35['handler'],_0x1811b6=_0x530e35['selector']);
_0x1811b6&&_0x358c9e['find']['matchesSelector'](_0x594545,_0x1811b6);
_0x431cf5['guid']||(_0x431cf5['guid']=_0x358c9e['guid']++);
(_0x470084=_0x4019ef['events'])||(_0x470084=_0x4019ef['events']={

});
(_0x2f5c58=_0x4019ef['handle'])||(_0x2f5c58=_0x4019ef['handle']=function(_0x597e6a){
return'undefined'!=typeof _0x358c9e&&_0x358c9e['event']['triggered']!==_0x597e6a['type']?_0x358c9e['event']['dispatch']['apply'](_0x4cf66c,arguments):void 0x0;

});
_0x3794e2=(_0x3794e2||'')['match'](_0x4912e3)||[''];
for(_0x4019ef=_0x3794e2['length'];
_0x4019ef--;
)_0xd1918c=_0x591f8e['exec'](_0x3794e2[_0x4019ef])||[],_0x300406=_0x1d39ce=_0xd1918c[0x1],_0xd1918c=(_0xd1918c[0x2]||'')['split']('.')['sort'](),_0x300406&&(_0x332729=_0x358c9e['event']['special'][_0x300406]||{

},_0x300406=(_0x1811b6?_0x332729['delegateType']:_0x332729['bindType'])||_0x300406,_0x332729=_0x358c9e['event']['special'][_0x300406]||{

},_0x11f6f4=_0x358c9e['extend']({
'type':_0x300406,'origType':_0x1d39ce,'data':_0x27ea5e,'handler':_0x431cf5,'guid':_0x431cf5['guid'],'selector':_0x1811b6,'needsContext':_0x1811b6&&_0x358c9e['expr']['match']['needsContext']['test'](_0x1811b6),'namespace':_0xd1918c['join']('.')
},_0x530e35),(_0x27420b=_0x470084[_0x300406])||(_0x27420b=_0x470084[_0x300406]=[],_0x27420b['delegateCount']=0x0,_0x332729['setup']&&!0x1!==_0x332729['setup']['call'](_0x4cf66c,_0x27ea5e,_0xd1918c,_0x2f5c58)||_0x4cf66c['addEventListener']&&_0x4cf66c['addEventListener'](_0x300406,_0x2f5c58)),_0x332729['add']&&(_0x332729['add']['call'](_0x4cf66c,_0x11f6f4),_0x11f6f4['handler']['guid']||(_0x11f6f4['handler']['guid']=_0x431cf5['guid'])),_0x1811b6?_0x27420b['splice'](_0x27420b['delegateCount']++,0x0,_0x11f6f4):_0x27420b['push'](_0x11f6f4),_0x358c9e['event']['global'][_0x300406]=!0x0);

}
},'remove':function(_0x1a51e3,_0xbfa645,_0x27d0f2,_0x5acd0f,_0x2828ee){
var _0x25dda3,_0x55b4a9,_0x5b5c40,_0x4dd146,_0x501d1c,_0x191765,_0x3fb9a3,_0x22dd35,_0x16b262,_0x4fff6d,_0x3e8af9,_0x3db033=_0x562445['hasData'](_0x1a51e3)&&_0x562445['get'](_0x1a51e3);
if(_0x3db033&&(_0x4dd146=_0x3db033['events'])){
_0xbfa645=(_0xbfa645||'')['match'](_0x4912e3)||[''];
for(_0x501d1c=_0xbfa645['length'];
_0x501d1c--;
)if(_0x5b5c40=_0x591f8e['exec'](_0xbfa645[_0x501d1c])||[],_0x16b262=_0x3e8af9=_0x5b5c40[0x1],_0x4fff6d=(_0x5b5c40[0x2]||'')['split']('.')['sort'](),_0x16b262){
_0x3fb9a3=_0x358c9e['event']['special'][_0x16b262]||{

};
_0x16b262=(_0x5acd0f?_0x3fb9a3['delegateType']:_0x3fb9a3['bindType'])||_0x16b262;
_0x22dd35=_0x4dd146[_0x16b262]||[];
_0x5b5c40=_0x5b5c40[0x2]&&RegExp('(^|\x5c.)'+_0x4fff6d['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x55b4a9=_0x25dda3=_0x22dd35['length'];
_0x25dda3--;
)_0x191765=_0x22dd35[_0x25dda3],!_0x2828ee&&_0x3e8af9!==_0x191765['origType']||_0x27d0f2&&_0x27d0f2['guid']!==_0x191765['guid']||_0x5b5c40&&!_0x5b5c40['test'](_0x191765['namespace'])||_0x5acd0f&&_0x5acd0f!==_0x191765['selector']&&('**'!==_0x5acd0f||!_0x191765['selector'])||(_0x22dd35['splice'](_0x25dda3,0x1),_0x191765['selector']&&_0x22dd35['delegateCount']--,_0x3fb9a3['remove']&&_0x3fb9a3['remove']['call'](_0x1a51e3,_0x191765));
_0x55b4a9&&!_0x22dd35['length']&&(_0x3fb9a3['teardown']&&!0x1!==_0x3fb9a3['teardown']['call'](_0x1a51e3,_0x4fff6d,_0x3db033['handle'])||_0x358c9e['removeEvent'](_0x1a51e3,_0x16b262,_0x3db033['handle']),delete _0x4dd146[_0x16b262]);

}else for(_0x16b262 in _0x4dd146)_0x358c9e['event']['remove'](_0x1a51e3,_0x16b262+_0xbfa645[_0x501d1c],_0x27d0f2,_0x5acd0f,!0x0);
_0x358c9e['isEmptyObject'](_0x4dd146)&&_0x562445['remove'](_0x1a51e3,'handle\x20events');

}
},'dispatch':function(_0x321214){
var _0x5f0732=_0x358c9e['event']['fix'](_0x321214),_0x450ff8,_0x4a8a89,_0x54529d,_0x40af5b,_0x24ee6c,_0xb72ea1,_0x2ad867=Array(arguments['length']);
_0x4a8a89=(_0x562445['get'](this,'events')||{

})[_0x5f0732['type']]||[];
var _0x589ddd=_0x358c9e['event']['special'][_0x5f0732['type']]||{

};
_0x2ad867[0x0]=_0x5f0732;
for(_0x450ff8=0x1;
_0x450ff8<arguments['length'];
_0x450ff8++)_0x2ad867[_0x450ff8]=arguments[_0x450ff8];
if(_0x5f0732['delegateTarget']=this,!_0x589ddd['preDispatch']||!0x1!==_0x589ddd['preDispatch']['call'](this,_0x5f0732)){
_0xb72ea1=_0x358c9e['event']['handlers']['call'](this,_0x5f0732,_0x4a8a89);
for(_0x450ff8=0x0;
(_0x40af5b=_0xb72ea1[_0x450ff8++])&&!_0x5f0732['isPropagationStopped']();
){
_0x5f0732['currentTarget']=_0x40af5b['elem'];
for(_0x4a8a89=0x0;
(_0x24ee6c=_0x40af5b['handlers'][_0x4a8a89++])&&!_0x5f0732['isImmediatePropagationStopped']();
)_0x5f0732['rnamespace']&&!_0x5f0732['rnamespace']['test'](_0x24ee6c['namespace'])||(_0x5f0732['handleObj']=_0x24ee6c,_0x5f0732['data']=_0x24ee6c['data'],_0x54529d=((_0x358c9e['event']['special'][_0x24ee6c['origType']]||{

})['handle']||_0x24ee6c['handler'])['apply'](_0x40af5b['elem'],_0x2ad867),void 0x0!==_0x54529d&&!0x1===(_0x5f0732['result']=_0x54529d)&&(_0x5f0732['preventDefault'](),_0x5f0732['stopPropagation']()));

}return _0x589ddd['postDispatch']&&_0x589ddd['postDispatch']['call'](this,_0x5f0732),_0x5f0732['result'];

}
},'handlers':function(_0x481e9c,_0xe03587){
var _0x251815,_0x10eaa3,_0x35c06e,_0x551484,_0x280f99,_0x230000=[],_0x192c26=_0xe03587['delegateCount'],_0x1f8122=_0x481e9c['target'];
if(_0x192c26&&_0x1f8122['nodeType']&&!('click'===_0x481e9c['type']&&0x1<=_0x481e9c['button']))for(;
_0x1f8122!==this;
_0x1f8122=_0x1f8122['parentNode']||this)if(0x1===_0x1f8122['nodeType']&&('click'!==_0x481e9c['type']||!0x0!==_0x1f8122['disabled'])){
_0x551484=[];
_0x280f99={

};
for(_0x251815=0x0;
_0x251815<_0x192c26;
_0x251815++)_0x10eaa3=_0xe03587[_0x251815],_0x35c06e=_0x10eaa3['selector']+'\x20',void 0x0===_0x280f99[_0x35c06e]&&(_0x280f99[_0x35c06e]=_0x10eaa3['needsContext']?-0x1<_0x358c9e(_0x35c06e,this)['index'](_0x1f8122):_0x358c9e['find'](_0x35c06e,this,null,[_0x1f8122])['length']),_0x280f99[_0x35c06e]&&_0x551484['push'](_0x10eaa3);
_0x551484['length']&&_0x230000['push']({
'elem':_0x1f8122,'handlers':_0x551484
});

}return _0x1f8122=this,_0x192c26<_0xe03587['length']&&_0x230000['push']({
'elem':_0x1f8122,'handlers':_0xe03587['slice'](_0x192c26)
}),_0x230000;

},'addProp':function(_0x2c67f3,_0x355bee){
Object['defineProperty'](_0x358c9e['Event']['prototype'],_0x2c67f3,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x358c9e['isFunction'](_0x355bee)?function(){
if(this['originalEvent'])return _0x355bee(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x2c67f3];

},'set':function(_0x2438ac){
Object['defineProperty'](this,_0x2c67f3,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x2438ac
});

}
});

},'fix':function(_0x37eecf){
return _0x37eecf[_0x358c9e['expando']]?_0x37eecf:new _0x358c9e['Event'](_0x37eecf);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x1baaaf()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x1baaaf()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x537a7a(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x3a993e){
return _0x537a7a(_0x3a993e['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x399a78){
void 0x0!==_0x399a78['result']&&_0x399a78['originalEvent']&&(_0x399a78['originalEvent']['returnValue']=_0x399a78['result']);

}
}
}
};
_0x358c9e['removeEvent']=function(_0x20740c,_0x3600c1,_0x197503){
_0x20740c['removeEventListener']&&_0x20740c['removeEventListener'](_0x3600c1,_0x197503);

};
_0x358c9e['Event']=function(_0x5009c4,_0x545bdc){
return this instanceof _0x358c9e['Event']?(_0x5009c4&&_0x5009c4['type']?(this['originalEvent']=_0x5009c4,this['type']=_0x5009c4['type'],this['isDefaultPrevented']=_0x5009c4['defaultPrevented']||void 0x0===_0x5009c4['defaultPrevented']&&!0x1===_0x5009c4['returnValue']?_0x139e22:_0x583947,this['target']=_0x5009c4['target']&&0x3===_0x5009c4['target']['nodeType']?_0x5009c4['target']['parentNode']:_0x5009c4['target'],this['currentTarget']=_0x5009c4['currentTarget'],this['relatedTarget']=_0x5009c4['relatedTarget']):this['type']=_0x5009c4,_0x545bdc&&_0x358c9e['extend'](this,_0x545bdc),this['timeStamp']=_0x5009c4&&_0x5009c4['timeStamp']||_0x358c9e['now'](),void(this[_0x358c9e['expando']]=!0x0)):new _0x358c9e['Event'](_0x5009c4,_0x545bdc);

};
_0x358c9e['Event']['prototype']={
'constructor':_0x358c9e['Event'],'isDefaultPrevented':_0x583947,'isPropagationStopped':_0x583947,'isImmediatePropagationStopped':_0x583947,'isSimulated':!0x1,'preventDefault':function(){
var _0x1e5453=this['originalEvent'];
this['isDefaultPrevented']=_0x139e22;
_0x1e5453&&!this['isSimulated']&&_0x1e5453['preventDefault']();

},'stopPropagation':function(){
var _0x2d576d=this['originalEvent'];
this['isPropagationStopped']=_0x139e22;
_0x2d576d&&!this['isSimulated']&&_0x2d576d['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x436a50=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x139e22;
_0x436a50&&!this['isSimulated']&&_0x436a50['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x358c9e['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0xd1d8b4){
var _0xae6bbc=_0xd1d8b4['button'];
return null==_0xd1d8b4['which']&&_0x233108['test'](_0xd1d8b4['type'])?null!=_0xd1d8b4['charCode']?_0xd1d8b4['charCode']:_0xd1d8b4['keyCode']:!_0xd1d8b4['which']&&void 0x0!==_0xae6bbc&&_0x8b88d0['test'](_0xd1d8b4['type'])?0x1&_0xae6bbc?0x1:0x2&_0xae6bbc?0x3:0x4&_0xae6bbc?0x2:0x0:_0xd1d8b4['which'];

}
},_0x358c9e['event']['addProp']);
_0x358c9e['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1702ac,_0x65131){
_0x358c9e['event']['special'][_0x1702ac]={
'delegateType':_0x65131,'bindType':_0x65131,'handle':function(_0xef67af){
var _0x36a51a,_0x518ef3=_0xef67af['relatedTarget'],_0x28d7e2=_0xef67af['handleObj'];
return _0x518ef3&&(_0x518ef3===this||_0x358c9e['contains'](this,_0x518ef3))||(_0xef67af['type']=_0x28d7e2['origType'],_0x36a51a=_0x28d7e2['handler']['apply'](this,arguments),_0xef67af['type']=_0x65131),_0x36a51a;

}
};

});
_0x358c9e['fn']['extend']({
'on':function(_0x2c00ae,_0x5053a8,_0x5885ff,_0x50277e){
return _0x114c77(this,_0x2c00ae,_0x5053a8,_0x5885ff,_0x50277e);

},'one':function(_0x18d666,_0x3a27f8,_0x48b8a9,_0x5c3335){
return _0x114c77(this,_0x18d666,_0x3a27f8,_0x48b8a9,_0x5c3335,0x1);

},'off':function(_0x367f06,_0xabeb19,_0x4fadf6){
var _0x4b2982,_0x5badf8;
if(_0x367f06&&_0x367f06['preventDefault']&&_0x367f06['handleObj'])return _0x4b2982=_0x367f06['handleObj'],_0x358c9e(_0x367f06['delegateTarget'])['off'](_0x4b2982['namespace']?_0x4b2982['origType']+'.'+_0x4b2982['namespace']:_0x4b2982['origType'],_0x4b2982['selector'],_0x4b2982['handler']),this;
if('object'==typeof _0x367f06){
for(_0x5badf8 in _0x367f06)this['off'](_0x5badf8,_0xabeb19,_0x367f06[_0x5badf8]);
return this;

}return!0x1!==_0xabeb19&&'function'!=typeof _0xabeb19||(_0x4fadf6=_0xabeb19,_0xabeb19=void 0x0),!0x1===_0x4fadf6&&(_0x4fadf6=_0x583947),this['each'](function(){
_0x358c9e['event']['remove'](this,_0x367f06,_0x4fadf6,_0xabeb19);

});

}
});
var _0x22d5ce=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x4f5bf2=/<script|<style|<link/i,_0x11f381=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x4fe308=/^true\/(.*)/,_0x45e27f=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x358c9e['extend']({
'htmlPrefilter':function(_0x50c8cc){
return _0x50c8cc['replace'](_0x22d5ce,'<$1></$2>');

},'clone':function(_0x555fb1,_0x6cb22f,_0x2826f9){
var _0x32233a,_0x19a3cc,_0x205444,_0xeb535d,_0x5b69ac=_0x555fb1['cloneNode'](!0x0),_0x3052da=_0x358c9e['contains'](_0x555fb1['ownerDocument'],_0x555fb1);
if(!_0x525452['noCloneChecked']&&!(0x1!==_0x555fb1['nodeType']&&0xb!==_0x555fb1['nodeType']||_0x358c9e['isXMLDoc'](_0x555fb1))){
_0xeb535d=_0x4df0fe(_0x5b69ac);
_0x205444=_0x4df0fe(_0x555fb1);
_0x32233a=0x0;
for(_0x19a3cc=_0x205444['length'];
_0x32233a<_0x19a3cc;
_0x32233a++){
var _0x2d3b63=_0x205444[_0x32233a],_0x28714b=_0xeb535d[_0x32233a],_0x3ca5f0=_0x28714b['nodeName']['toLowerCase']();
'input'===_0x3ca5f0&&_0x469b4b['test'](_0x2d3b63['type'])?_0x28714b['checked']=_0x2d3b63['checked']:'input'!==_0x3ca5f0&&'textarea'!==_0x3ca5f0||(_0x28714b['defaultValue']=_0x2d3b63['defaultValue']);

}
}if(_0x6cb22f)if(_0x2826f9){
_0x205444=_0x205444||_0x4df0fe(_0x555fb1);
_0xeb535d=_0xeb535d||_0x4df0fe(_0x5b69ac);
_0x32233a=0x0;
for(_0x19a3cc=_0x205444['length'];
_0x32233a<_0x19a3cc;
_0x32233a++)_0x2fc975(_0x205444[_0x32233a],_0xeb535d[_0x32233a]);

}else _0x2fc975(_0x555fb1,_0x5b69ac);
return _0xeb535d=_0x4df0fe(_0x5b69ac,'script'),0x0<_0xeb535d['length']&&_0x5d3602(_0xeb535d,!_0x3052da&&_0x4df0fe(_0x555fb1,'script')),_0x5b69ac;

},'cleanData':function(_0x22424d){
for(var _0x288571,_0x1b4b88,_0x76070f,_0x183db6=_0x358c9e['event']['special'],_0x2f73bf=0x0;
void 0x0!==(_0x1b4b88=_0x22424d[_0x2f73bf]);
_0x2f73bf++)if(_0x245625(_0x1b4b88)){
if(_0x288571=_0x1b4b88[_0x562445['expando']]){
if(_0x288571['events'])for(_0x76070f in _0x288571['events'])_0x183db6[_0x76070f]?_0x358c9e['event']['remove'](_0x1b4b88,_0x76070f):_0x358c9e['removeEvent'](_0x1b4b88,_0x76070f,_0x288571['handle']);
_0x1b4b88[_0x562445['expando']]=void 0x0;

}_0x1b4b88[_0x273c13['expando']]&&(_0x1b4b88[_0x273c13['expando']]=void 0x0);

}
}
});
_0x358c9e['fn']['extend']({
'detach':function(_0x1993ef){
return _0xfde708(this,_0x1993ef,!0x0);

},'remove':function(_0xeedaaf){
return _0xfde708(this,_0xeedaaf);

},'text':function(_0x441d83){
return _0x3af4f9(this,function(_0x171265){
return void 0x0===_0x171265?_0x358c9e['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x171265);

});

},null,_0x441d83,arguments['length']);

},'append':function(){
return _0x34481d(this,arguments,function(_0xfadedc){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0xcd9cf3(this,_0xfadedc)['appendChild'](_0xfadedc);

});

},'prepend':function(){
return _0x34481d(this,arguments,function(_0x49104a){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x26de6c=_0xcd9cf3(this,_0x49104a);
_0x26de6c['insertBefore'](_0x49104a,_0x26de6c['firstChild']);

}
});

},'before':function(){
return _0x34481d(this,arguments,function(_0x5b3cc5){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5b3cc5,this);

});

},'after':function(){
return _0x34481d(this,arguments,function(_0x4b2e1c){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4b2e1c,this['nextSibling']);

});

},'empty':function(){
for(var _0x27b5f9,_0x5b441f=0x0;
null!=(_0x27b5f9=this[_0x5b441f]);
_0x5b441f++)0x1===_0x27b5f9['nodeType']&&(_0x358c9e['cleanData'](_0x4df0fe(_0x27b5f9,!0x1)),_0x27b5f9['textContent']='');
return this;

},'clone':function(_0x413e02,_0x5d4bce){
return _0x413e02=null!=_0x413e02&&_0x413e02,_0x5d4bce=null==_0x5d4bce?_0x413e02:_0x5d4bce,this['map'](function(){
return _0x358c9e['clone'](this,_0x413e02,_0x5d4bce);

});

},'html':function(_0xdb8373){
return _0x3af4f9(this,function(_0x1378af){
var _0x40af0b=this[0x0]||{

},_0x9bec93=0x0,_0x1c56ef=this['length'];
if(void 0x0===_0x1378af&&0x1===_0x40af0b['nodeType'])return _0x40af0b['innerHTML'];
if('string'==typeof _0x1378af&&!_0x4f5bf2['test'](_0x1378af)&&!_0x54ca12[(_0x1318dc['exec'](_0x1378af)||['',''])[0x1]['toLowerCase']()]){
_0x1378af=_0x358c9e['htmlPrefilter'](_0x1378af);
try{
for(;
_0x9bec93<_0x1c56ef;
_0x9bec93++)_0x40af0b=this[_0x9bec93]||{

},0x1===_0x40af0b['nodeType']&&(_0x358c9e['cleanData'](_0x4df0fe(_0x40af0b,!0x1)),_0x40af0b['innerHTML']=_0x1378af);
_0x40af0b=0x0;

}catch(_0x38ff08){

}
}_0x40af0b&&this['empty']()['append'](_0x1378af);

},null,_0xdb8373,arguments['length']);

},'replaceWith':function(){
var _0x1df3da=[];
return _0x34481d(this,arguments,function(_0x312f71){
var _0x3bc451=this['parentNode'];
0x0>_0x358c9e['inArray'](this,_0x1df3da)&&(_0x358c9e['cleanData'](_0x4df0fe(this)),_0x3bc451&&_0x3bc451['replaceChild'](_0x312f71,this));

},_0x1df3da);

}
});
_0x358c9e['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x24ee37,_0x5148e6){
_0x358c9e['fn'][_0x24ee37]=function(_0x599229){
for(var _0xdf91c9=[],_0x31ac8d=_0x358c9e(_0x599229),_0x3404ac=_0x31ac8d['length']-0x1,_0x5d65d0=0x0;
_0x5d65d0<=_0x3404ac;
_0x5d65d0++)_0x599229=_0x5d65d0===_0x3404ac?this:this['clone'](!0x0),_0x358c9e(_0x31ac8d[_0x5d65d0])[_0x5148e6](_0x599229),_0x50aa8c['apply'](_0xdf91c9,_0x599229['get']());
return this['pushStack'](_0xdf91c9);

};

});
var _0x798102=/^margin/,_0x39291d=RegExp('^('+_0x3c5ff6+')(?!px)[a-z%]+$','i'),_0x1937bb=function(_0xa78567){
var _0x216d4d=_0xa78567['ownerDocument']['defaultView'];
return _0x216d4d&&_0x216d4d['opener']||(_0x216d4d=_0x1d648c),_0x216d4d['getComputedStyle'](_0xa78567);

},_0x34350d=function(){
if(_0xc8983a){
_0xc8983a['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0xc8983a['innerHTML']='';
_0x594545['appendChild'](_0x55f866);
var _0x48afea=_0x1d648c['getComputedStyle'](_0xc8983a);
_0x1ee6b0='1%'!==_0x48afea['top'];
_0x45dfc1='2px'===_0x48afea['marginLeft'];
_0x1b414a='4px'===_0x48afea['width'];
_0xc8983a['style']['marginRight']='50%';
_0x4ec86b='4px'===_0x48afea['marginRight'];
_0x594545['removeChild'](_0x55f866);
_0xc8983a=null;

}
},_0x1ee6b0,_0x1b414a,_0x4ec86b,_0x45dfc1,_0x55f866=_0x33a14f['createElement']('div'),_0xc8983a=_0x33a14f['createElement']('div');
_0xc8983a['style']&&(_0xc8983a['style']['backgroundClip']='content-box',_0xc8983a['cloneNode'](!0x0)['style']['backgroundClip']='',_0x525452['clearCloneStyle']='content-box'===_0xc8983a['style']['backgroundClip'],_0x55f866['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x55f866['appendChild'](_0xc8983a),_0x358c9e['extend'](_0x525452,{
'pixelPosition':function(){
return _0x34350d(),_0x1ee6b0;

},'boxSizingReliable':function(){
return _0x34350d(),_0x1b414a;

},'pixelMarginRight':function(){
return _0x34350d(),_0x4ec86b;

},'reliableMarginLeft':function(){
return _0x34350d(),_0x45dfc1;

}
}));
!0x0;
var _0x9de70a=/^(none|table(?!-c[ea]).+)/,_0x3c60d3=/^--/,_0x280dec={
'position':'absolute','visibility':'hidden','display':'block'
},_0x2c37b2={
'letterSpacing':'0','fontWeight':'400'
},_0x18ceb5=['Webkit','Moz','ms'],_0x23306f=_0x33a14f['createElement']('div')['style'];
_0x358c9e['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x56e7b4,_0x5378c2){
if(_0x5378c2){
var _0x1c7038=_0xcf0b76(_0x56e7b4,'opacity');
return''===_0x1c7038?'1':_0x1c7038;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x54086a,_0x41226f,_0x5da89c,_0x3d7621){
if(_0x54086a&&0x3!==_0x54086a['nodeType']&&0x8!==_0x54086a['nodeType']&&_0x54086a['style']){
var _0xf99dcf,_0x431d7f,_0x78b955,_0x35a47f=_0x358c9e['camelCase'](_0x41226f),_0x570a76=_0x3c60d3['test'](_0x41226f),_0x361565=_0x54086a['style'];
return _0x570a76||(_0x41226f=_0x3ec9e6(_0x35a47f)),_0x78b955=_0x358c9e['cssHooks'][_0x41226f]||_0x358c9e['cssHooks'][_0x35a47f],void 0x0===_0x5da89c?_0x78b955&&'get'in _0x78b955&&void 0x0!==(_0xf99dcf=_0x78b955['get'](_0x54086a,!0x1,_0x3d7621))?_0xf99dcf:_0x361565[_0x41226f]:(_0x431d7f=typeof _0x5da89c,'string'===_0x431d7f&&(_0xf99dcf=_0x5dc3dd['exec'](_0x5da89c))&&_0xf99dcf[0x1]&&(_0x5da89c=_0x585878(_0x54086a,_0x41226f,_0xf99dcf),_0x431d7f='number'),null!=_0x5da89c&&_0x5da89c===_0x5da89c&&('number'===_0x431d7f&&(_0x5da89c+=_0xf99dcf&&_0xf99dcf[0x3]||(_0x358c9e['cssNumber'][_0x35a47f]?'':'px')),_0x525452['clearCloneStyle']||''!==_0x5da89c||0x0!==_0x41226f['indexOf']('background')||(_0x361565[_0x41226f]='inherit'),_0x78b955&&'set'in _0x78b955&&void 0x0===(_0x5da89c=_0x78b955['set'](_0x54086a,_0x5da89c,_0x3d7621))||(_0x570a76?_0x361565['setProperty'](_0x41226f,_0x5da89c):_0x361565[_0x41226f]=_0x5da89c)),void 0x0);

}
},'css':function(_0x3955ab,_0x4aa555,_0x144694,_0x537f14){
var _0xffdaba,_0x4df09c,_0x3533dd,_0x420953=_0x358c9e['camelCase'](_0x4aa555);
return _0x3c60d3['test'](_0x4aa555)||(_0x4aa555=_0x3ec9e6(_0x420953)),_0x3533dd=_0x358c9e['cssHooks'][_0x4aa555]||_0x358c9e['cssHooks'][_0x420953],_0x3533dd&&'get'in _0x3533dd&&(_0xffdaba=_0x3533dd['get'](_0x3955ab,!0x0,_0x144694)),void 0x0===_0xffdaba&&(_0xffdaba=_0xcf0b76(_0x3955ab,_0x4aa555,_0x537f14)),'normal'===_0xffdaba&&_0x4aa555 in _0x2c37b2&&(_0xffdaba=_0x2c37b2[_0x4aa555]),''===_0x144694||_0x144694?(_0x4df09c=parseFloat(_0xffdaba),!0x0===_0x144694||isFinite(_0x4df09c)?_0x4df09c||0x0:_0xffdaba):_0xffdaba;

}
});
_0x358c9e['each'](['height','width'],function(_0x343b5a,_0x30eef4){
_0x358c9e['cssHooks'][_0x30eef4]={
'get':function(_0x1241ca,_0x366d23,_0x108240){
if(_0x366d23)return!_0x9de70a['test'](_0x358c9e['css'](_0x1241ca,'display'))||_0x1241ca['getClientRects']()['length']&&_0x1241ca['getBoundingClientRect']()['width']?_0x4a2457(_0x1241ca,_0x30eef4,_0x108240):_0x738a0e(_0x1241ca,_0x280dec,function(){
return _0x4a2457(_0x1241ca,_0x30eef4,_0x108240);

});

},'set':function(_0x184893,_0xffaa2,_0x2398c4){
var _0x120117,_0x38da11=_0x2398c4&&_0x1937bb(_0x184893);
_0x2398c4=_0x2398c4&&_0x664cbb(_0x184893,_0x30eef4,_0x2398c4,'border-box'===_0x358c9e['css'](_0x184893,'boxSizing',!0x1,_0x38da11),_0x38da11);
return _0x2398c4&&(_0x120117=_0x5dc3dd['exec'](_0xffaa2))&&'px'!==(_0x120117[0x3]||'px')&&(_0x184893['style'][_0x30eef4]=_0xffaa2,_0xffaa2=_0x358c9e['css'](_0x184893,_0x30eef4)),_0x95303(_0x184893,_0xffaa2,_0x2398c4);

}
};

});
_0x358c9e['cssHooks']['marginLeft']=_0x13a577(_0x525452['reliableMarginLeft'],function(_0x366dea,_0x4c2fa7){
if(_0x4c2fa7)return(parseFloat(_0xcf0b76(_0x366dea,'marginLeft'))||_0x366dea['getBoundingClientRect']()['left']-_0x738a0e(_0x366dea,{
'marginLeft':0x0
},function(){
return _0x366dea['getBoundingClientRect']()['left'];

}))+'px';

});
_0x358c9e['each']({
'margin':'','padding':'','border':'Width'
},function(_0x2d196b,_0x2a7335){
_0x358c9e['cssHooks'][_0x2d196b+_0x2a7335]={
'expand':function(_0x3c521a){
var _0x35a749=0x0,_0x154962={

};
for(_0x3c521a='string'==typeof _0x3c521a?_0x3c521a['split']('\x20'):[_0x3c521a];
0x4>_0x35a749;
_0x35a749++)_0x154962[_0x2d196b+_0x22ae92[_0x35a749]+_0x2a7335]=_0x3c521a[_0x35a749]||_0x3c521a[_0x35a749-0x2]||_0x3c521a[0x0];
return _0x154962;

}
};
_0x798102['test'](_0x2d196b)||(_0x358c9e['cssHooks'][_0x2d196b+_0x2a7335]['set']=_0x95303);

});
_0x358c9e['fn']['extend']({
'css':function(_0x3477dc,_0x55f4af){
return _0x3af4f9(this,function(_0xa1aabd,_0x3b4619,_0xf10f28){
var _0x5d645f,_0x5a94d5={

},_0x2ebace=0x0;
if(Array['isArray'](_0x3b4619)){
_0xf10f28=_0x1937bb(_0xa1aabd);
for(_0x5d645f=_0x3b4619['length'];
_0x2ebace<_0x5d645f;
_0x2ebace++)_0x5a94d5[_0x3b4619[_0x2ebace]]=_0x358c9e['css'](_0xa1aabd,_0x3b4619[_0x2ebace],!0x1,_0xf10f28);
return _0x5a94d5;

}return void 0x0!==_0xf10f28?_0x358c9e['style'](_0xa1aabd,_0x3b4619,_0xf10f28):_0x358c9e['css'](_0xa1aabd,_0x3b4619);

},_0x3477dc,_0x55f4af,0x1<arguments['length']);

}
});
_0x358c9e['Tween']=_0x1ad1df;
_0x1ad1df['prototype']={
'constructor':_0x1ad1df,'init':function(_0x28e734,_0x29d167,_0x22c4a7,_0x3d237e,_0x8cee9d,_0x38b5ee){
this['elem']=_0x28e734;
this['prop']=_0x22c4a7;
this['easing']=_0x8cee9d||_0x358c9e['easing']['_default'];
this['options']=_0x29d167;
this['start']=this['now']=this['cur']();
this['end']=_0x3d237e;
this['unit']=_0x38b5ee||(_0x358c9e['cssNumber'][_0x22c4a7]?'':'px');

},'cur':function(){
var _0x5f2593=_0x1ad1df['propHooks'][this['prop']];
return _0x5f2593&&_0x5f2593['get']?_0x5f2593['get'](this):_0x1ad1df['propHooks']['_default']['get'](this);

},'run':function(_0x3bd019){
var _0x344650,_0x47e4b7=_0x1ad1df['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x344650=_0x358c9e['easing'][this['easing']](_0x3bd019,this['options']['duration']*_0x3bd019,0x0,0x1,this['options']['duration']):this['pos']=_0x344650=_0x3bd019,this['now']=(this['end']-this['start'])*_0x344650+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x47e4b7&&_0x47e4b7['set']?_0x47e4b7['set'](this):_0x1ad1df['propHooks']['_default']['set'](this),this;

}
};
_0x1ad1df['prototype']['init']['prototype']=_0x1ad1df['prototype'];
_0x1ad1df['propHooks']={
'_default':{
'get':function(_0x45973b){
var _0xc8a2ed;
return 0x1!==_0x45973b['elem']['nodeType']||null!=_0x45973b['elem'][_0x45973b['prop']]&&null==_0x45973b['elem']['style'][_0x45973b['prop']]?_0x45973b['elem'][_0x45973b['prop']]:(_0xc8a2ed=_0x358c9e['css'](_0x45973b['elem'],_0x45973b['prop'],''),_0xc8a2ed&&'auto'!==_0xc8a2ed?_0xc8a2ed:0x0);

},'set':function(_0x383b9f){
_0x358c9e['fx']['step'][_0x383b9f['prop']]?_0x358c9e['fx']['step'][_0x383b9f['prop']](_0x383b9f):0x1!==_0x383b9f['elem']['nodeType']||null==_0x383b9f['elem']['style'][_0x358c9e['cssProps'][_0x383b9f['prop']]]&&!_0x358c9e['cssHooks'][_0x383b9f['prop']]?_0x383b9f['elem'][_0x383b9f['prop']]=_0x383b9f['now']:_0x358c9e['style'](_0x383b9f['elem'],_0x383b9f['prop'],_0x383b9f['now']+_0x383b9f['unit']);

}
}
};
_0x1ad1df['propHooks']['scrollTop']=_0x1ad1df['propHooks']['scrollLeft']={
'set':function(_0x586af9){
_0x586af9['elem']['nodeType']&&_0x586af9['elem']['parentNode']&&(_0x586af9['elem'][_0x586af9['prop']]=_0x586af9['now']);

}
};
_0x358c9e['easing']={
'linear':function(_0x52d865){
return _0x52d865;

},'swing':function(_0x364822){
return 0.5-Math['cos'](_0x364822*Math['PI'])/0x2;

},'_default':'swing'
};
_0x358c9e['fx']=_0x1ad1df['prototype']['init'];
_0x358c9e['fx']['step']={

};
var _0x24646d,_0x5c7696,_0x6a93e=/^(?:toggle|show|hide)$/,_0x43bc04=/queueHooks$/;
_0x358c9e['Animation']=_0x358c9e['extend'](_0x25fe21,{
'tweeners':{
'*':[function(_0xa70d5,_0x4bb395){
var _0x1e30bf=this['createTween'](_0xa70d5,_0x4bb395);
return _0x585878(_0x1e30bf['elem'],_0xa70d5,_0x5dc3dd['exec'](_0x4bb395),_0x1e30bf),_0x1e30bf;

}]
},'tweener':function(_0x275ce7,_0xfcc65d){
_0x358c9e['isFunction'](_0x275ce7)?(_0xfcc65d=_0x275ce7,_0x275ce7=['*']):_0x275ce7=_0x275ce7['match'](_0x4912e3);
for(var _0x39ca98,_0x3d159c=0x0,_0x2b760f=_0x275ce7['length'];
_0x3d159c<_0x2b760f;
_0x3d159c++)_0x39ca98=_0x275ce7[_0x3d159c],_0x25fe21['tweeners'][_0x39ca98]=_0x25fe21['tweeners'][_0x39ca98]||[],_0x25fe21['tweeners'][_0x39ca98]['unshift'](_0xfcc65d);

},'prefilters':[function(_0x9990e0,_0x343388,_0x456c7d){
var _0x5e9c0b,_0x4c375b,_0x16c229,_0x3f374c,_0xd33a9b,_0x21d14a,_0x22b5b4,_0x488f96,_0x51b00f='width'in _0x343388||'height'in _0x343388,_0x51e145=this,_0x40fcf7={

},_0xd2f66=_0x9990e0['style'],_0x4e2ba9=_0x9990e0['nodeType']&&_0xbbf879(_0x9990e0),_0x4203e5=_0x562445['get'](_0x9990e0,'fxshow');
_0x456c7d['queue']||(_0x3f374c=_0x358c9e['_queueHooks'](_0x9990e0,'fx'),null==_0x3f374c['unqueued']&&(_0x3f374c['unqueued']=0x0,_0xd33a9b=_0x3f374c['empty']['fire'],_0x3f374c['empty']['fire']=function(){
_0x3f374c['unqueued']||_0xd33a9b();

}),_0x3f374c['unqueued']++,_0x51e145['always'](function(){
_0x51e145['always'](function(){
_0x3f374c['unqueued']--;
_0x358c9e['queue'](_0x9990e0,'fx')['length']||_0x3f374c['empty']['fire']();

});

}));
for(_0x5e9c0b in _0x343388)if(_0x4c375b=_0x343388[_0x5e9c0b],_0x6a93e['test'](_0x4c375b)){
if(delete _0x343388[_0x5e9c0b],_0x16c229=_0x16c229||'toggle'===_0x4c375b,_0x4c375b===(_0x4e2ba9?'hide':'show')){
if('show'!==_0x4c375b||!_0x4203e5||void 0x0===_0x4203e5[_0x5e9c0b])continue;
_0x4e2ba9=!0x0;

}_0x40fcf7[_0x5e9c0b]=_0x4203e5&&_0x4203e5[_0x5e9c0b]||_0x358c9e['style'](_0x9990e0,_0x5e9c0b);

}if(_0x21d14a=!_0x358c9e['isEmptyObject'](_0x343388),_0x21d14a||!_0x358c9e['isEmptyObject'](_0x40fcf7))for(_0x5e9c0b in(_0x51b00f&&0x1===_0x9990e0['nodeType']&&(_0x456c7d['overflow']=[_0xd2f66['overflow'],_0xd2f66['overflowX'],_0xd2f66['overflowY']],_0x22b5b4=_0x4203e5&&_0x4203e5['display'],null==_0x22b5b4&&(_0x22b5b4=_0x562445['get'](_0x9990e0,'display')),_0x488f96=_0x358c9e['css'](_0x9990e0,'display'),'none'===_0x488f96&&(_0x22b5b4?_0x488f96=_0x22b5b4:(_0x521f8c([_0x9990e0],!0x0),_0x22b5b4=_0x9990e0['style']['display']||_0x22b5b4,_0x488f96=_0x358c9e['css'](_0x9990e0,'display'),_0x521f8c([_0x9990e0]))),('inline'===_0x488f96||'inline-block'===_0x488f96&&null!=_0x22b5b4)&&'none'===_0x358c9e['css'](_0x9990e0,'float')&&(_0x21d14a||(_0x51e145['done'](function(){
_0xd2f66['display']=_0x22b5b4;

}),null==_0x22b5b4&&(_0x488f96=_0xd2f66['display'],_0x22b5b4='none'===_0x488f96?'':_0x488f96)),_0xd2f66['display']='inline-block')),_0x456c7d['overflow']&&(_0xd2f66['overflow']='hidden',_0x51e145['always'](function(){
_0xd2f66['overflow']=_0x456c7d['overflow'][0x0];
_0xd2f66['overflowX']=_0x456c7d['overflow'][0x1];
_0xd2f66['overflowY']=_0x456c7d['overflow'][0x2];

})),_0x21d14a=!0x1,_0x40fcf7))_0x21d14a||(_0x4203e5?'hidden'in _0x4203e5&&(_0x4e2ba9=_0x4203e5['hidden']):_0x4203e5=_0x562445['access'](_0x9990e0,'fxshow',{
'display':_0x22b5b4
}),_0x16c229&&(_0x4203e5['hidden']=!_0x4e2ba9),_0x4e2ba9&&_0x521f8c([_0x9990e0],!0x0),_0x51e145['done'](function(){
_0x4e2ba9||_0x521f8c([_0x9990e0]);
_0x562445['remove'](_0x9990e0,'fxshow');
for(_0x5e9c0b in _0x40fcf7)_0x358c9e['style'](_0x9990e0,_0x5e9c0b,_0x40fcf7[_0x5e9c0b]);

})),_0x21d14a=_0x4100aa(_0x4e2ba9?_0x4203e5[_0x5e9c0b]:0x0,_0x5e9c0b,_0x51e145),_0x5e9c0b in _0x4203e5||(_0x4203e5[_0x5e9c0b]=_0x21d14a['start'],_0x4e2ba9&&(_0x21d14a['end']=_0x21d14a['start'],_0x21d14a['start']=0x0));

}],'prefilter':function(_0x25aff7,_0x18461d){
_0x18461d?_0x25fe21['prefilters']['unshift'](_0x25aff7):_0x25fe21['prefilters']['push'](_0x25aff7);

}
});
_0x358c9e['speed']=function(_0xca1df2,_0x155a83,_0x513b09){
var _0x1f5ffe=_0xca1df2&&'object'==typeof _0xca1df2?_0x358c9e['extend']({

},_0xca1df2):{
'complete':_0x513b09||!_0x513b09&&_0x155a83||_0x358c9e['isFunction'](_0xca1df2)&&_0xca1df2,'duration':_0xca1df2,'easing':_0x513b09&&_0x155a83||_0x155a83&&!_0x358c9e['isFunction'](_0x155a83)&&_0x155a83
};
return _0x358c9e['fx']['off']?_0x1f5ffe['duration']=0x0:'number'!=typeof _0x1f5ffe['duration']&&(_0x1f5ffe['duration']in _0x358c9e['fx']['speeds']?_0x1f5ffe['duration']=_0x358c9e['fx']['speeds'][_0x1f5ffe['duration']]:_0x1f5ffe['duration']=_0x358c9e['fx']['speeds']['_default']),null!=_0x1f5ffe['queue']&&!0x0!==_0x1f5ffe['queue']||(_0x1f5ffe['queue']='fx'),_0x1f5ffe['old']=_0x1f5ffe['complete'],_0x1f5ffe['complete']=function(){
_0x358c9e['isFunction'](_0x1f5ffe['old'])&&_0x1f5ffe['old']['call'](this);
_0x1f5ffe['queue']&&_0x358c9e['dequeue'](this,_0x1f5ffe['queue']);

},_0x1f5ffe;

};
_0x358c9e['fn']['extend']({
'fadeTo':function(_0x23c3b5,_0x19660f,_0x39fa99,_0x1f769a){
return this['filter'](_0xbbf879)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x19660f
},_0x23c3b5,_0x39fa99,_0x1f769a);

},'animate':function(_0x39b7c,_0x15653b,_0x526038,_0x2e98d0){
var _0x260ec3=_0x358c9e['isEmptyObject'](_0x39b7c),_0x26ab9c=_0x358c9e['speed'](_0x15653b,_0x526038,_0x2e98d0);
_0x15653b=function(){
var _0x35e827=_0x25fe21(this,_0x358c9e['extend']({

},_0x39b7c),_0x26ab9c);
(_0x260ec3||_0x562445['get'](this,'finish'))&&_0x35e827['stop'](!0x0);

};
return _0x15653b['finish']=_0x15653b,_0x260ec3||!0x1===_0x26ab9c['queue']?this['each'](_0x15653b):this['queue'](_0x26ab9c['queue'],_0x15653b);

},'stop':function(_0x2d6e33,_0x35bcdf,_0x3a05a4){
var _0x1ed22c=function(_0x2b96b6){
var _0x288f9e=_0x2b96b6['stop'];
delete _0x2b96b6['stop'];
_0x288f9e(_0x3a05a4);

};
return'string'!=typeof _0x2d6e33&&(_0x3a05a4=_0x35bcdf,_0x35bcdf=_0x2d6e33,_0x2d6e33=void 0x0),_0x35bcdf&&!0x1!==_0x2d6e33&&this['queue'](_0x2d6e33||'fx',[]),this['each'](function(){
var _0x51d37f=!0x0,_0x45d326=null!=_0x2d6e33&&_0x2d6e33+'queueHooks',_0xda9cb1=_0x358c9e['timers'],_0x5e3c0e=_0x562445['get'](this);
if(_0x45d326)_0x5e3c0e[_0x45d326]&&_0x5e3c0e[_0x45d326]['stop']&&_0x1ed22c(_0x5e3c0e[_0x45d326]);
else for(_0x45d326 in _0x5e3c0e)_0x5e3c0e[_0x45d326]&&_0x5e3c0e[_0x45d326]['stop']&&_0x43bc04['test'](_0x45d326)&&_0x1ed22c(_0x5e3c0e[_0x45d326]);
for(_0x45d326=_0xda9cb1['length'];
_0x45d326--;
)_0xda9cb1[_0x45d326]['elem']!==this||null!=_0x2d6e33&&_0xda9cb1[_0x45d326]['queue']!==_0x2d6e33||(_0xda9cb1[_0x45d326]['anim']['stop'](_0x3a05a4),_0x51d37f=!0x1,_0xda9cb1['splice'](_0x45d326,0x1));
!_0x51d37f&&_0x3a05a4||_0x358c9e['dequeue'](this,_0x2d6e33);

});

},'finish':function(_0x4de3a1){
return!0x1!==_0x4de3a1&&(_0x4de3a1=_0x4de3a1||'fx'),this['each'](function(){
var _0x177dc8,_0x5d5bfd=_0x562445['get'](this),_0x2c7063=_0x5d5bfd[_0x4de3a1+'queue'];
_0x177dc8=_0x5d5bfd[_0x4de3a1+'queueHooks'];
var _0x2dca3e=_0x358c9e['timers'],_0x23b628=_0x2c7063?_0x2c7063['length']:0x0;
_0x5d5bfd['finish']=!0x0;
_0x358c9e['queue'](this,_0x4de3a1,[]);
_0x177dc8&&_0x177dc8['stop']&&_0x177dc8['stop']['call'](this,!0x0);
for(_0x177dc8=_0x2dca3e['length'];
_0x177dc8--;
)_0x2dca3e[_0x177dc8]['elem']===this&&_0x2dca3e[_0x177dc8]['queue']===_0x4de3a1&&(_0x2dca3e[_0x177dc8]['anim']['stop'](!0x0),_0x2dca3e['splice'](_0x177dc8,0x1));
for(_0x177dc8=0x0;
_0x177dc8<_0x23b628;
_0x177dc8++)_0x2c7063[_0x177dc8]&&_0x2c7063[_0x177dc8]['finish']&&_0x2c7063[_0x177dc8]['finish']['call'](this);
delete _0x5d5bfd['finish'];

});

}
});
_0x358c9e['each'](['toggle','show','hide'],function(_0x41acba,_0x3f6021){
var _0x3a2d8e=_0x358c9e['fn'][_0x3f6021];
_0x358c9e['fn'][_0x3f6021]=function(_0x309f5f,_0x2514b4,_0xc3afe){
return null==_0x309f5f||'boolean'==typeof _0x309f5f?_0x3a2d8e['apply'](this,arguments):this['animate'](_0x17bcd2(_0x3f6021,!0x0),_0x309f5f,_0x2514b4,_0xc3afe);

};

});
_0x358c9e['each']({
'slideDown':_0x17bcd2('show'),'slideUp':_0x17bcd2('hide'),'slideToggle':_0x17bcd2('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x519ede,_0x507f1d){
_0x358c9e['fn'][_0x519ede]=function(_0x4295fe,_0x1250d7,_0x184a66){
return this['animate'](_0x507f1d,_0x4295fe,_0x1250d7,_0x184a66);

};

});
_0x358c9e['timers']=[];
_0x358c9e['fx']['tick']=function(){
var _0x188aca,_0x5b9155=0x0,_0x5b7981=_0x358c9e['timers'];
for(_0x24646d=_0x358c9e['now']();
_0x5b9155<_0x5b7981['length'];
_0x5b9155++)_0x188aca=_0x5b7981[_0x5b9155],_0x188aca()||_0x5b7981[_0x5b9155]!==_0x188aca||_0x5b7981['splice'](_0x5b9155--,0x1);
_0x5b7981['length']||_0x358c9e['fx']['stop']();
_0x24646d=void 0x0;

};
_0x358c9e['fx']['timer']=function(_0x1e3422){
_0x358c9e['timers']['push'](_0x1e3422);
_0x358c9e['fx']['start']();

};
_0x358c9e['fx']['interval']=0xd;
_0x358c9e['fx']['start']=function(){
_0x5c7696||(_0x5c7696=!0x0,_0x84a833());

};
_0x358c9e['fx']['stop']=function(){
_0x5c7696=null;

};
_0x358c9e['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x358c9e['fn']['delay']=function(_0x4823cc,_0x588c4d){
return _0x4823cc=_0x358c9e['fx']?_0x358c9e['fx']['speeds'][_0x4823cc]||_0x4823cc:_0x4823cc,_0x588c4d=_0x588c4d||'fx',this['queue'](_0x588c4d,function(_0x47accd,_0x52ebf0){
var _0x27aa54=_0x1d648c['setTimeout'](_0x47accd,_0x4823cc);
_0x52ebf0['stop']=function(){
_0x1d648c['clearTimeout'](_0x27aa54);

};

});

};
var _0x33978c=_0x33a14f['createElement']('input'),_0x1a710c=_0x33a14f['createElement']('select')['appendChild'](_0x33a14f['createElement']('option'));
_0x33978c['type']='checkbox';
_0x525452['checkOn']=''!==_0x33978c['value'];
_0x525452['optSelected']=_0x1a710c['selected'];
_0x33978c=_0x33a14f['createElement']('input');
_0x33978c['value']='t';
_0x33978c['type']='radio';
_0x525452['radioValue']='t'===_0x33978c['value'];
var _0x3f4210,_0x245b81=_0x358c9e['expr']['attrHandle'];
_0x358c9e['fn']['extend']({
'attr':function(_0x22b39e,_0x1f0049){
return _0x3af4f9(this,_0x358c9e['attr'],_0x22b39e,_0x1f0049,0x1<arguments['length']);

},'removeAttr':function(_0x418029){
return this['each'](function(){
_0x358c9e['removeAttr'](this,_0x418029);

});

}
});
_0x358c9e['extend']({
'attr':function(_0x221d63,_0x3adfac,_0x4c10d9){
var _0x49dee0,_0x3dea15,_0x11bd19=_0x221d63['nodeType'];
if(0x3!==_0x11bd19&&0x8!==_0x11bd19&&0x2!==_0x11bd19)return'undefined'==typeof _0x221d63['getAttribute']?_0x358c9e['prop'](_0x221d63,_0x3adfac,_0x4c10d9):(0x1===_0x11bd19&&_0x358c9e['isXMLDoc'](_0x221d63)||(_0x3dea15=_0x358c9e['attrHooks'][_0x3adfac['toLowerCase']()]||(_0x358c9e['expr']['match']['bool']['test'](_0x3adfac)?_0x3f4210:void 0x0)),void 0x0!==_0x4c10d9?null===_0x4c10d9?void _0x358c9e['removeAttr'](_0x221d63,_0x3adfac):_0x3dea15&&'set'in _0x3dea15&&void 0x0!==(_0x49dee0=_0x3dea15['set'](_0x221d63,_0x4c10d9,_0x3adfac))?_0x49dee0:(_0x221d63['setAttribute'](_0x3adfac,_0x4c10d9+''),_0x4c10d9):_0x3dea15&&'get'in _0x3dea15&&null!==(_0x49dee0=_0x3dea15['get'](_0x221d63,_0x3adfac))?_0x49dee0:(_0x49dee0=_0x358c9e['find']['attr'](_0x221d63,_0x3adfac),null==_0x49dee0?void 0x0:_0x49dee0));

},'attrHooks':{
'type':{
'set':function(_0x4df1eb,_0x3979bc){
if(!_0x525452['radioValue']&&'radio'===_0x3979bc&&_0x537a7a(_0x4df1eb,'input')){
var _0xda8ba9=_0x4df1eb['value'];
return _0x4df1eb['setAttribute']('type',_0x3979bc),_0xda8ba9&&(_0x4df1eb['value']=_0xda8ba9),_0x3979bc;

}
}
}
},'removeAttr':function(_0x543bc3,_0x1ac739){
var _0x2d5e0c,_0x184cb1=0x0,_0x4557c8=_0x1ac739&&_0x1ac739['match'](_0x4912e3);
if(_0x4557c8&&0x1===_0x543bc3['nodeType'])for(;
_0x2d5e0c=_0x4557c8[_0x184cb1++];
)_0x543bc3['removeAttribute'](_0x2d5e0c);

}
});
_0x3f4210={
'set':function(_0x54d442,_0xc382a7,_0x49c549){
return!0x1===_0xc382a7?_0x358c9e['removeAttr'](_0x54d442,_0x49c549):_0x54d442['setAttribute'](_0x49c549,_0x49c549),_0x49c549;

}
};
_0x358c9e['each'](_0x358c9e['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x4d8e07,_0x4ac118){
var _0x26b2b2=_0x245b81[_0x4ac118]||_0x358c9e['find']['attr'];
_0x245b81[_0x4ac118]=function(_0x148b94,_0x38945b,_0x561208){
var _0x1cc5dd,_0x440772,_0x50a4d1=_0x38945b['toLowerCase']();
return _0x561208||(_0x440772=_0x245b81[_0x50a4d1],_0x245b81[_0x50a4d1]=_0x1cc5dd,_0x1cc5dd=null!=_0x26b2b2(_0x148b94,_0x38945b,_0x561208)?_0x50a4d1:null,_0x245b81[_0x50a4d1]=_0x440772),_0x1cc5dd;

};

});
var _0x491cc3=/^(?:input|select|textarea|button)$/i,_0x489e74=/^(?:a|area)$/i;
_0x358c9e['fn']['extend']({
'prop':function(_0x56f975,_0x5b70f4){
return _0x3af4f9(this,_0x358c9e['prop'],_0x56f975,_0x5b70f4,0x1<arguments['length']);

},'removeProp':function(_0x362608){
return this['each'](function(){
delete this[_0x358c9e['propFix'][_0x362608]||_0x362608];

});

}
});
_0x358c9e['extend']({
'prop':function(_0x7ea8c2,_0x342462,_0x2f9f46){
var _0x58fe92,_0x264c43,_0x4609fe=_0x7ea8c2['nodeType'];
if(0x3!==_0x4609fe&&0x8!==_0x4609fe&&0x2!==_0x4609fe)return 0x1===_0x4609fe&&_0x358c9e['isXMLDoc'](_0x7ea8c2)||(_0x342462=_0x358c9e['propFix'][_0x342462]||_0x342462,_0x264c43=_0x358c9e['propHooks'][_0x342462]),void 0x0!==_0x2f9f46?_0x264c43&&'set'in _0x264c43&&void 0x0!==(_0x58fe92=_0x264c43['set'](_0x7ea8c2,_0x2f9f46,_0x342462))?_0x58fe92:_0x7ea8c2[_0x342462]=_0x2f9f46:_0x264c43&&'get'in _0x264c43&&null!==(_0x58fe92=_0x264c43['get'](_0x7ea8c2,_0x342462))?_0x58fe92:_0x7ea8c2[_0x342462];

},'propHooks':{
'tabIndex':{
'get':function(_0x4fb651){
var _0xfa5eaf=_0x358c9e['find']['attr'](_0x4fb651,'tabindex');
return _0xfa5eaf?parseInt(_0xfa5eaf,0xa):_0x491cc3['test'](_0x4fb651['nodeName'])||_0x489e74['test'](_0x4fb651['nodeName'])&&_0x4fb651['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x525452['optSelected']||(_0x358c9e['propHooks']['selected']={
'get':function(_0x4618e8){
_0x4618e8=_0x4618e8['parentNode'];
return _0x4618e8&&_0x4618e8['parentNode']&&_0x4618e8['parentNode']['selectedIndex'],null;

},'set':function(_0x354817){
_0x354817=_0x354817['parentNode'];
_0x354817&&(_0x354817['selectedIndex'],_0x354817['parentNode']&&_0x354817['parentNode']['selectedIndex']);

}
});
_0x358c9e['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x358c9e['propFix'][this['toLowerCase']()]=this;

});
_0x358c9e['fn']['extend']({
'addClass':function(_0x47b0f1){
var _0xd303e5,_0x1e874b,_0x21aae7,_0x4743f3,_0x290ffb,_0x532484,_0x34c94d=0x0;
if(_0x358c9e['isFunction'](_0x47b0f1))return this['each'](function(_0x18183b){
_0x358c9e(this)['addClass'](_0x47b0f1['call'](this,_0x18183b,_0x4d7fc3(this)));

});
if('string'==typeof _0x47b0f1&&_0x47b0f1)for(_0xd303e5=_0x47b0f1['match'](_0x4912e3)||[];
_0x1e874b=this[_0x34c94d++];
)if(_0x4743f3=_0x4d7fc3(_0x1e874b),_0x21aae7=0x1===_0x1e874b['nodeType']&&'\x20'+_0x14e548(_0x4743f3)+'\x20'){
for(_0x532484=0x0;
_0x290ffb=_0xd303e5[_0x532484++];
)0x0>_0x21aae7['indexOf']('\x20'+_0x290ffb+'\x20')&&(_0x21aae7+=_0x290ffb+'\x20');
_0x21aae7=_0x14e548(_0x21aae7);
_0x4743f3!==_0x21aae7&&_0x1e874b['setAttribute']('class',_0x21aae7);

}return this;

},'removeClass':function(_0x1c0fb4){
var _0x1e3b1e,_0x3fcfe4,_0x32b395,_0x26d52c,_0x18ce67,_0x20259e,_0x56ef0a=0x0;
if(_0x358c9e['isFunction'](_0x1c0fb4))return this['each'](function(_0x363f31){
_0x358c9e(this)['removeClass'](_0x1c0fb4['call'](this,_0x363f31,_0x4d7fc3(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x1c0fb4&&_0x1c0fb4)for(_0x1e3b1e=_0x1c0fb4['match'](_0x4912e3)||[];
_0x3fcfe4=this[_0x56ef0a++];
)if(_0x26d52c=_0x4d7fc3(_0x3fcfe4),_0x32b395=0x1===_0x3fcfe4['nodeType']&&'\x20'+_0x14e548(_0x26d52c)+'\x20'){
for(_0x20259e=0x0;
_0x18ce67=_0x1e3b1e[_0x20259e++];
)for(;
-0x1<_0x32b395['indexOf']('\x20'+_0x18ce67+'\x20');
)_0x32b395=_0x32b395['replace']('\x20'+_0x18ce67+'\x20','\x20');
_0x32b395=_0x14e548(_0x32b395);
_0x26d52c!==_0x32b395&&_0x3fcfe4['setAttribute']('class',_0x32b395);

}return this;

},'toggleClass':function(_0x36bda9,_0x5b4f00){
var _0x48b1ef=typeof _0x36bda9;
return'boolean'==typeof _0x5b4f00&&'string'===_0x48b1ef?_0x5b4f00?this['addClass'](_0x36bda9):this['removeClass'](_0x36bda9):_0x358c9e['isFunction'](_0x36bda9)?this['each'](function(_0x295f5c){
_0x358c9e(this)['toggleClass'](_0x36bda9['call'](this,_0x295f5c,_0x4d7fc3(this),_0x5b4f00),_0x5b4f00);

}):this['each'](function(){
var _0x42fa69,_0x19ea1a,_0x4ea33a,_0x28188a;
if('string'===_0x48b1ef){
_0x19ea1a=0x0;
_0x4ea33a=_0x358c9e(this);
for(_0x28188a=_0x36bda9['match'](_0x4912e3)||[];
_0x42fa69=_0x28188a[_0x19ea1a++];
)_0x4ea33a['hasClass'](_0x42fa69)?_0x4ea33a['removeClass'](_0x42fa69):_0x4ea33a['addClass'](_0x42fa69);

}else void 0x0!==_0x36bda9&&'boolean'!==_0x48b1ef||(_0x42fa69=_0x4d7fc3(this),_0x42fa69&&_0x562445['set'](this,'__className__',_0x42fa69),this['setAttribute']&&this['setAttribute']('class',_0x42fa69||!0x1===_0x36bda9?'':_0x562445['get'](this,'__className__')||''));

});

},'hasClass':function(_0x33f42a){
var _0x4bf7b2,_0x45c3a2=0x0;
for(_0x33f42a='\x20'+_0x33f42a+'\x20';
_0x4bf7b2=this[_0x45c3a2++];
)if(0x1===_0x4bf7b2['nodeType']&&-0x1<('\x20'+_0x14e548(_0x4d7fc3(_0x4bf7b2))+'\x20')['indexOf'](_0x33f42a))return!0x0;
return!0x1;

}
});
var _0xb2876b=/\r/g;
_0x358c9e['fn']['extend']({
'val':function(_0x5dbaab){
var _0x1f7830,_0x462a3e,_0x5e98b3,_0x5e165b=this[0x0];
if(arguments['length'])return _0x5e98b3=_0x358c9e['isFunction'](_0x5dbaab),this['each'](function(_0x309b33){
var _0x5a5823;
0x1===this['nodeType']&&(_0x5a5823=_0x5e98b3?_0x5dbaab['call'](this,_0x309b33,_0x358c9e(this)['val']()):_0x5dbaab,null==_0x5a5823?_0x5a5823='':'number'==typeof _0x5a5823?_0x5a5823+='':Array['isArray'](_0x5a5823)&&(_0x5a5823=_0x358c9e['map'](_0x5a5823,function(_0x5b48e6){
return null==_0x5b48e6?'':_0x5b48e6+'';

})),_0x1f7830=_0x358c9e['valHooks'][this['type']]||_0x358c9e['valHooks'][this['nodeName']['toLowerCase']()],_0x1f7830&&'set'in _0x1f7830&&void 0x0!==_0x1f7830['set'](this,_0x5a5823,'value')||(this['value']=_0x5a5823));

});
if(_0x5e165b)return _0x1f7830=_0x358c9e['valHooks'][_0x5e165b['type']]||_0x358c9e['valHooks'][_0x5e165b['nodeName']['toLowerCase']()],_0x1f7830&&'get'in _0x1f7830&&void 0x0!==(_0x462a3e=_0x1f7830['get'](_0x5e165b,'value'))?_0x462a3e:(_0x462a3e=_0x5e165b['value'],'string'==typeof _0x462a3e?_0x462a3e['replace'](_0xb2876b,''):null==_0x462a3e?'':_0x462a3e);

}
});
_0x358c9e['extend']({
'valHooks':{
'option':{
'get':function(_0x1716ea){
var _0x3c7a7f=_0x358c9e['find']['attr'](_0x1716ea,'value');
return null!=_0x3c7a7f?_0x3c7a7f:_0x14e548(_0x358c9e['text'](_0x1716ea));

}
},'select':{
'get':function(_0x4559f4){
var _0x29e6fc,_0x1ae23b,_0x27c378=_0x4559f4['options'],_0x3e37b5=_0x4559f4['selectedIndex'],_0x2f0cfa='select-one'===_0x4559f4['type'],_0x2d3967=_0x2f0cfa?null:[],_0x17f147=_0x2f0cfa?_0x3e37b5+0x1:_0x27c378['length'];
for(_0x1ae23b=0x0>_0x3e37b5?_0x17f147:_0x2f0cfa?_0x3e37b5:0x0;
_0x1ae23b<_0x17f147;
_0x1ae23b++)if(_0x29e6fc=_0x27c378[_0x1ae23b],(_0x29e6fc['selected']||_0x1ae23b===_0x3e37b5)&&!_0x29e6fc['disabled']&&(!_0x29e6fc['parentNode']['disabled']||!_0x537a7a(_0x29e6fc['parentNode'],'optgroup'))){
if(_0x4559f4=_0x358c9e(_0x29e6fc)['val'](),_0x2f0cfa)return _0x4559f4;
_0x2d3967['push'](_0x4559f4);

}return _0x2d3967;

},'set':function(_0x248f32,_0x1f40de){
for(var _0x12d6a4,_0x31a4fd,_0x571a38=_0x248f32['options'],_0xf1aa40=_0x358c9e['makeArray'](_0x1f40de),_0x383167=_0x571a38['length'];
_0x383167--;
)_0x31a4fd=_0x571a38[_0x383167],(_0x31a4fd['selected']=-0x1<_0x358c9e['inArray'](_0x358c9e['valHooks']['option']['get'](_0x31a4fd),_0xf1aa40))&&(_0x12d6a4=!0x0);
return _0x12d6a4||(_0x248f32['selectedIndex']=-0x1),_0xf1aa40;

}
}
}
});
_0x358c9e['each'](['radio','checkbox'],function(){
_0x358c9e['valHooks'][this]={
'set':function(_0x43801a,_0x900000){
if(Array['isArray'](_0x900000))return _0x43801a['checked']=-0x1<_0x358c9e['inArray'](_0x358c9e(_0x43801a)['val'](),_0x900000);

}
};
_0x525452['checkOn']||(_0x358c9e['valHooks'][this]['get']=function(_0x45f0ba){
return null===_0x45f0ba['getAttribute']('value')?'on':_0x45f0ba['value'];

});

});
var _0x3149f1=/^(?:focusinfocus|focusoutblur)$/;
_0x358c9e['extend'](_0x358c9e['event'],{
'trigger':function(_0x3540f7,_0x554b7c,_0x5b6fde,_0x2d7cf2){
var _0x3709c6,_0x4d2784,_0x506094,_0x305b89,_0x23f3e6,_0x4aaa06,_0x4b0fe0,_0x3ae263=[_0x5b6fde||_0x33a14f],_0x5d5538=_0x493476['call'](_0x3540f7,'type')?_0x3540f7['type']:_0x3540f7;
_0x3709c6=_0x493476['call'](_0x3540f7,'namespace')?_0x3540f7['namespace']['split']('.'):[];
if(_0x4d2784=_0x506094=_0x5b6fde=_0x5b6fde||_0x33a14f,0x3!==_0x5b6fde['nodeType']&&0x8!==_0x5b6fde['nodeType']&&!_0x3149f1['test'](_0x5d5538+_0x358c9e['event']['triggered'])&&(-0x1<_0x5d5538['indexOf']('.')&&(_0x3709c6=_0x5d5538['split']('.'),_0x5d5538=_0x3709c6['shift'](),_0x3709c6['sort']()),_0x23f3e6=0x0>_0x5d5538['indexOf'](':')&&'on'+_0x5d5538,_0x3540f7=_0x3540f7[_0x358c9e['expando']]?_0x3540f7:new _0x358c9e['Event'](_0x5d5538,'object'==typeof _0x3540f7&&_0x3540f7),_0x3540f7['isTrigger']=_0x2d7cf2?0x2:0x3,_0x3540f7['namespace']=_0x3709c6['join']('.'),_0x3540f7['rnamespace']=_0x3540f7['namespace']?RegExp('(^|\x5c.)'+_0x3709c6['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3540f7['result']=void 0x0,_0x3540f7['target']||(_0x3540f7['target']=_0x5b6fde),_0x554b7c=null==_0x554b7c?[_0x3540f7]:_0x358c9e['makeArray'](_0x554b7c,[_0x3540f7]),_0x4b0fe0=_0x358c9e['event']['special'][_0x5d5538]||{

},_0x2d7cf2||!_0x4b0fe0['trigger']||!0x1!==_0x4b0fe0['trigger']['apply'](_0x5b6fde,_0x554b7c))){
if(!_0x2d7cf2&&!_0x4b0fe0['noBubble']&&!_0x358c9e['isWindow'](_0x5b6fde)){
_0x305b89=_0x4b0fe0['delegateType']||_0x5d5538;
for(_0x3149f1['test'](_0x305b89+_0x5d5538)||(_0x4d2784=_0x4d2784['parentNode']);
_0x4d2784;
_0x4d2784=_0x4d2784['parentNode'])_0x3ae263['push'](_0x4d2784),_0x506094=_0x4d2784;
_0x506094===(_0x5b6fde['ownerDocument']||_0x33a14f)&&_0x3ae263['push'](_0x506094['defaultView']||_0x506094['parentWindow']||_0x1d648c);

}for(_0x3709c6=0x0;
(_0x4d2784=_0x3ae263[_0x3709c6++])&&!_0x3540f7['isPropagationStopped']();
)_0x3540f7['type']=0x1<_0x3709c6?_0x305b89:_0x4b0fe0['bindType']||_0x5d5538,(_0x4aaa06=(_0x562445['get'](_0x4d2784,'events')||{

})[_0x3540f7['type']]&&_0x562445['get'](_0x4d2784,'handle'))&&_0x4aaa06['apply'](_0x4d2784,_0x554b7c),(_0x4aaa06=_0x23f3e6&&_0x4d2784[_0x23f3e6])&&_0x4aaa06['apply']&&_0x245625(_0x4d2784)&&(_0x3540f7['result']=_0x4aaa06['apply'](_0x4d2784,_0x554b7c),!0x1===_0x3540f7['result']&&_0x3540f7['preventDefault']());
return _0x3540f7['type']=_0x5d5538,_0x2d7cf2||_0x3540f7['isDefaultPrevented']()||_0x4b0fe0['_default']&&!0x1!==_0x4b0fe0['_default']['apply'](_0x3ae263['pop'](),_0x554b7c)||!_0x245625(_0x5b6fde)||_0x23f3e6&&_0x358c9e['isFunction'](_0x5b6fde[_0x5d5538])&&!_0x358c9e['isWindow'](_0x5b6fde)&&(_0x506094=_0x5b6fde[_0x23f3e6],_0x506094&&(_0x5b6fde[_0x23f3e6]=null),_0x358c9e['event']['triggered']=_0x5d5538,_0x5b6fde[_0x5d5538](),_0x358c9e['event']['triggered']=void 0x0,_0x506094&&(_0x5b6fde[_0x23f3e6]=_0x506094)),_0x3540f7['result'];

}
},'simulate':function(_0x3bc507,_0xafe49,_0x35ffaa){
_0x3bc507=_0x358c9e['extend'](new _0x358c9e['Event'](),_0x35ffaa,{
'type':_0x3bc507,'isSimulated':!0x0
});
_0x358c9e['event']['trigger'](_0x3bc507,null,_0xafe49);

}
});
_0x358c9e['fn']['extend']({
'trigger':function(_0x77cb8b,_0x51bfb7){
return this['each'](function(){
_0x358c9e['event']['trigger'](_0x77cb8b,_0x51bfb7,this);

});

},'triggerHandler':function(_0xc0db66,_0x5bc954){
var _0xb9925c=this[0x0];
if(_0xb9925c)return _0x358c9e['event']['trigger'](_0xc0db66,_0x5bc954,_0xb9925c,!0x0);

}
});
_0x358c9e['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x20b45b,_0x23d4bf){
_0x358c9e['fn'][_0x23d4bf]=function(_0x3e98df,_0x2f15ea){
return 0x0<arguments['length']?this['on'](_0x23d4bf,null,_0x3e98df,_0x2f15ea):this['trigger'](_0x23d4bf);

};

});
_0x358c9e['fn']['extend']({
'hover':function(_0x27f4d7,_0x10f170){
return this['mouseenter'](_0x27f4d7)['mouseleave'](_0x10f170||_0x27f4d7);

}
});
_0x525452['focusin']='onfocusin'in _0x1d648c;
_0x525452['focusin']||_0x358c9e['each']({
'focus':'focusin','blur':'focusout'
},function(_0x3c2832,_0x27b9c4){
var _0x1d1c4f=function(_0x459780){
_0x358c9e['event']['simulate'](_0x27b9c4,_0x459780['target'],_0x358c9e['event']['fix'](_0x459780));

};
_0x358c9e['event']['special'][_0x27b9c4]={
'setup':function(){
var _0x3df580=this['ownerDocument']||this,_0xf824ce=_0x562445['access'](_0x3df580,_0x27b9c4);
_0xf824ce||_0x3df580['addEventListener'](_0x3c2832,_0x1d1c4f,!0x0);
_0x562445['access'](_0x3df580,_0x27b9c4,(_0xf824ce||0x0)+0x1);

},'teardown':function(){
var _0x3ff424=this['ownerDocument']||this,_0x573c8c=_0x562445['access'](_0x3ff424,_0x27b9c4)-0x1;
_0x573c8c?_0x562445['access'](_0x3ff424,_0x27b9c4,_0x573c8c):(_0x3ff424['removeEventListener'](_0x3c2832,_0x1d1c4f,!0x0),_0x562445['remove'](_0x3ff424,_0x27b9c4));

}
};

});
var _0x1ae1cd=_0x1d648c['location'],_0x40d105=_0x358c9e['now'](),_0x100663=/\?/;
_0x358c9e['parseXML']=function(_0x2769de){
var _0x58c280;
if(!_0x2769de||'string'!=typeof _0x2769de)return null;
try{
_0x58c280=new _0x1d648c['DOMParser']()['parseFromString'](_0x2769de,'text/xml');

}catch(_0x4d8276){
_0x58c280=void 0x0;

}return _0x58c280&&!_0x58c280['getElementsByTagName']('parsererror')['length']||_0x358c9e['error']('Invalid\x20XML:\x20'+_0x2769de),_0x58c280;

};
var _0x10bbe7=/\[\]$/,_0xd78758=/\r?\n/g,_0x4d7ccc=/^(?:submit|button|image|reset|file)$/i,_0x32a753=/^(?:input|select|textarea|keygen)/i;
_0x358c9e['param']=function(_0x32cca2,_0x1309fd){
var _0x4e2851,_0x49fbfc=[],_0x48974c=function(_0x1d6cd4,_0x55d0c8){
var _0x347739=_0x358c9e['isFunction'](_0x55d0c8)?_0x55d0c8():_0x55d0c8;
_0x49fbfc[_0x49fbfc['length']]=encodeURIComponent(_0x1d6cd4)+'='+encodeURIComponent(null==_0x347739?'':_0x347739);

};
if(Array['isArray'](_0x32cca2)||_0x32cca2['jquery']&&!_0x358c9e['isPlainObject'](_0x32cca2))_0x358c9e['each'](_0x32cca2,function(){
_0x48974c(this['name'],this['value']);

});
else for(_0x4e2851 in _0x32cca2)_0x54d7cd(_0x4e2851,_0x32cca2[_0x4e2851],_0x1309fd,_0x48974c);
return _0x49fbfc['join']('&');

};
_0x358c9e['fn']['extend']({
'serialize':function(){
return _0x358c9e['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0xb72d17=_0x358c9e['prop'](this,'elements');
return _0xb72d17?_0x358c9e['makeArray'](_0xb72d17):this;

})['filter'](function(){
var _0x3dff70=this['type'];
return this['name']&&!_0x358c9e(this)['is'](':disabled')&&_0x32a753['test'](this['nodeName'])&&!_0x4d7ccc['test'](_0x3dff70)&&(this['checked']||!_0x469b4b['test'](_0x3dff70));

})['map'](function(_0x24d17b,_0x4bf6d2){
var _0x10b072=_0x358c9e(this)['val']();
return null==_0x10b072?null:Array['isArray'](_0x10b072)?_0x358c9e['map'](_0x10b072,function(_0x24a031){
return{
'name':_0x4bf6d2['name'],'value':_0x24a031['replace'](_0xd78758,'\x0d\x0a')
};

}):{
'name':_0x4bf6d2['name'],'value':_0x10b072['replace'](_0xd78758,'\x0d\x0a')
};

})['get']();

}
});
var _0x514892=/%20/g,_0x49159f=/#.*$/,_0xeb3145=/([?&])_=[^&]*/,_0x20d1bb=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x293c53=/^(?:GET|HEAD)$/,_0x116989=/^\/\//,_0x163319={

},_0x2bdf13={

},_0x5704b4='*/'['concat']('*'),_0xf392d8=_0x33a14f['createElement']('a');
_0xf392d8['href']=_0x1ae1cd['href'];
_0x358c9e['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x1ae1cd['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x1ae1cd['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5704b4,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x358c9e['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x48db32,_0x23a0a6){
return _0x23a0a6?_0x292c30(_0x292c30(_0x48db32,_0x358c9e['ajaxSettings']),_0x23a0a6):_0x292c30(_0x358c9e['ajaxSettings'],_0x48db32);

},'ajaxPrefilter':_0xa06e01(_0x163319),'ajaxTransport':_0xa06e01(_0x2bdf13),'ajax':function(_0x4158ab,_0x5acee9){
function _0x5cd951(_0x54385a,_0x5cc8c4,_0x5eb859,_0x52d441){
var _0x4e9e60,_0x31aaad,_0x56b9df,_0x3dee12,_0xf94a3f=_0x5cc8c4;
if(!_0x49bcee){
_0x49bcee=!0x0;
_0x429207&&_0x1d648c['clearTimeout'](_0x429207);
_0x550a35=void 0x0;
_0x2abb4b=_0x52d441||'';
_0x1cd629['readyState']=0x0<_0x54385a?0x4:0x0;
_0x52d441=0xc8<=_0x54385a&&0x12c>_0x54385a||0x130===_0x54385a;
if(_0x5eb859){
_0x56b9df=_0x1c0c02;
for(var _0x221ba1=_0x1cd629,_0x22399f,_0x4e1c36,_0x22bcdf,_0x51c7c0,_0x47d0fa=_0x56b9df['contents'],_0x2eb1db=_0x56b9df['dataTypes'];
'*'===_0x2eb1db[0x0];
)_0x2eb1db['shift'](),void 0x0===_0x22399f&&(_0x22399f=_0x56b9df['mimeType']||_0x221ba1['getResponseHeader']('Content-Type'));
if(_0x22399f)for(_0x4e1c36 in _0x47d0fa)if(_0x47d0fa[_0x4e1c36]&&_0x47d0fa[_0x4e1c36]['test'](_0x22399f)){
_0x2eb1db['unshift'](_0x4e1c36);
break;

}if(_0x2eb1db[0x0]in _0x5eb859)_0x22bcdf=_0x2eb1db[0x0];
else{
for(_0x4e1c36 in _0x5eb859){
if(!_0x2eb1db[0x0]||_0x56b9df['converters'][_0x4e1c36+'\x20'+_0x2eb1db[0x0]]){
_0x22bcdf=_0x4e1c36;
break;

}_0x51c7c0||(_0x51c7c0=_0x4e1c36);

}_0x22bcdf=_0x22bcdf||_0x51c7c0;

}_0x56b9df=_0x5eb859=_0x22bcdf?(_0x22bcdf!==_0x2eb1db[0x0]&&_0x2eb1db['unshift'](_0x22bcdf),_0x5eb859[_0x22bcdf]):void 0x0;

}var _0x2b0a44;
_0x2289fc:{
_0x5eb859=_0x1c0c02;
_0x22399f=_0x56b9df;
_0x4e1c36=_0x1cd629;
_0x22bcdf=_0x52d441;
var _0x1abe35,_0x4b03ec,_0x35fcf1;
_0x56b9df={

};
_0x221ba1=_0x5eb859['dataTypes']['slice']();
if(_0x221ba1[0x1])for(_0x1abe35 in _0x5eb859['converters'])_0x56b9df[_0x1abe35['toLowerCase']()]=_0x5eb859['converters'][_0x1abe35];
for(_0x51c7c0=_0x221ba1['shift']();
_0x51c7c0;
)if(_0x5eb859['responseFields'][_0x51c7c0]&&(_0x4e1c36[_0x5eb859['responseFields'][_0x51c7c0]]=_0x22399f),!_0x35fcf1&&_0x22bcdf&&_0x5eb859['dataFilter']&&(_0x22399f=_0x5eb859['dataFilter'](_0x22399f,_0x5eb859['dataType'])),_0x35fcf1=_0x51c7c0,_0x51c7c0=_0x221ba1['shift']())if('*'===_0x51c7c0)_0x51c7c0=_0x35fcf1;
else if('*'!==_0x35fcf1&&_0x35fcf1!==_0x51c7c0){
if(_0x1abe35=_0x56b9df[_0x35fcf1+'\x20'+_0x51c7c0]||_0x56b9df['*\x20'+_0x51c7c0],!_0x1abe35)for(_0x2b0a44 in _0x56b9df)if(_0x4b03ec=_0x2b0a44['split']('\x20'),_0x4b03ec[0x1]===_0x51c7c0&&(_0x1abe35=_0x56b9df[_0x35fcf1+'\x20'+_0x4b03ec[0x0]]||_0x56b9df['*\x20'+_0x4b03ec[0x0]])){
!0x0===_0x1abe35?_0x1abe35=_0x56b9df[_0x2b0a44]:!0x0!==_0x56b9df[_0x2b0a44]&&(_0x51c7c0=_0x4b03ec[0x0],_0x221ba1['unshift'](_0x4b03ec[0x1]));
break;

}if(!0x0!==_0x1abe35)if(_0x1abe35&&_0x5eb859['throws'])_0x22399f=_0x1abe35(_0x22399f);
else try{
_0x22399f=_0x1abe35(_0x22399f);

}catch(_0xfb2c44){
_0x2b0a44={
'state':'parsererror','error':_0x1abe35?_0xfb2c44:'No\x20conversion\x20from\x20'+_0x35fcf1+'\x20to\x20'+_0x51c7c0
};
break _0x2289fc;

}
}_0x2b0a44={
'state':'success','data':_0x22399f
};

}_0x56b9df=_0x2b0a44;
_0x52d441?(_0x1c0c02['ifModified']&&(_0x3dee12=_0x1cd629['getResponseHeader']('Last-Modified'),_0x3dee12&&(_0x358c9e['lastModified'][_0x497bc4]=_0x3dee12),_0x3dee12=_0x1cd629['getResponseHeader']('etag'),_0x3dee12&&(_0x358c9e['etag'][_0x497bc4]=_0x3dee12)),0xcc===_0x54385a||'HEAD'===_0x1c0c02['type']?_0xf94a3f='nocontent':0x130===_0x54385a?_0xf94a3f='notmodified':(_0xf94a3f=_0x56b9df['state'],_0x4e9e60=_0x56b9df['data'],_0x31aaad=_0x56b9df['error'],_0x52d441=!_0x31aaad)):(_0x31aaad=_0xf94a3f,!_0x54385a&&_0xf94a3f||(_0xf94a3f='error',0x0>_0x54385a&&(_0x54385a=0x0)));
_0x1cd629['status']=_0x54385a;
_0x1cd629['statusText']=(_0x5cc8c4||_0xf94a3f)+'';
_0x52d441?_0xc4c7a['resolveWith'](_0x15f54e,[_0x4e9e60,_0xf94a3f,_0x1cd629]):_0xc4c7a['rejectWith'](_0x15f54e,[_0x1cd629,_0xf94a3f,_0x31aaad]);
_0x1cd629['statusCode'](_0x1532b5);
_0x1532b5=void 0x0;
_0x4c0fff&&_0x3c09c3['trigger'](_0x52d441?'ajaxSuccess':'ajaxError',[_0x1cd629,_0x1c0c02,_0x52d441?_0x4e9e60:_0x31aaad]);
_0x40abf5['fireWith'](_0x15f54e,[_0x1cd629,_0xf94a3f]);
_0x4c0fff&&(_0x3c09c3['trigger']('ajaxComplete',[_0x1cd629,_0x1c0c02]),--_0x358c9e['active']||_0x358c9e['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x4158ab&&(_0x5acee9=_0x4158ab,_0x4158ab=void 0x0);
_0x5acee9=_0x5acee9||{

};
var _0x550a35,_0x497bc4,_0x2abb4b,_0x28e485,_0x429207,_0x294f11,_0x49bcee,_0x4c0fff,_0x468770,_0x433d19,_0x1c0c02=_0x358c9e['ajaxSetup']({

},_0x5acee9),_0x15f54e=_0x1c0c02['context']||_0x1c0c02,_0x3c09c3=_0x1c0c02['context']&&(_0x15f54e['nodeType']||_0x15f54e['jquery'])?_0x358c9e(_0x15f54e):_0x358c9e['event'],_0xc4c7a=_0x358c9e['Deferred'](),_0x40abf5=_0x358c9e['Callbacks']('once\x20memory'),_0x1532b5=_0x1c0c02['statusCode']||{

},_0x466a10={

},_0x8d6f81={

},_0x45e18d='canceled',_0x1cd629={
'readyState':0x0,'getResponseHeader':function(_0x17c82a){
var _0xc44929;
if(_0x49bcee){
if(!_0x28e485)for(_0x28e485={

};
_0xc44929=_0x20d1bb['exec'](_0x2abb4b);
)_0x28e485[_0xc44929[0x1]['toLowerCase']()]=_0xc44929[0x2];
_0xc44929=_0x28e485[_0x17c82a['toLowerCase']()];

}return null==_0xc44929?null:_0xc44929;

},'getAllResponseHeaders':function(){
return _0x49bcee?_0x2abb4b:null;

},'setRequestHeader':function(_0x40f436,_0x369b84){
return null==_0x49bcee&&(_0x40f436=_0x8d6f81[_0x40f436['toLowerCase']()]=_0x8d6f81[_0x40f436['toLowerCase']()]||_0x40f436,_0x466a10[_0x40f436]=_0x369b84),this;

},'overrideMimeType':function(_0x4b6e6e){
return null==_0x49bcee&&(_0x1c0c02['mimeType']=_0x4b6e6e),this;

},'statusCode':function(_0x52d8ab){
var _0x356871;
if(_0x52d8ab)if(_0x49bcee)_0x1cd629['always'](_0x52d8ab[_0x1cd629['status']]);
else for(_0x356871 in _0x52d8ab)_0x1532b5[_0x356871]=[_0x1532b5[_0x356871],_0x52d8ab[_0x356871]];
return this;

},'abort':function(_0x144040){
_0x144040=_0x144040||_0x45e18d;
return _0x550a35&&_0x550a35['abort'](_0x144040),_0x5cd951(0x0,_0x144040),this;

}
};
if(_0xc4c7a['promise'](_0x1cd629),_0x1c0c02['url']=((_0x4158ab||_0x1c0c02['url']||_0x1ae1cd['href'])+'')['replace'](_0x116989,_0x1ae1cd['protocol']+'//'),_0x1c0c02['type']=_0x5acee9['method']||_0x5acee9['type']||_0x1c0c02['method']||_0x1c0c02['type'],_0x1c0c02['dataTypes']=(_0x1c0c02['dataType']||'*')['toLowerCase']()['match'](_0x4912e3)||[''],null==_0x1c0c02['crossDomain']){
_0x294f11=_0x33a14f['createElement']('a');
try{
_0x294f11['href']=_0x1c0c02['url'],_0x294f11['href']=_0x294f11['href'],_0x1c0c02['crossDomain']=_0xf392d8['protocol']+'//'+_0xf392d8['host']!=_0x294f11['protocol']+'//'+_0x294f11['host'];

}catch(_0x232c95){
_0x1c0c02['crossDomain']=!0x0;

}
}if(_0x1c0c02['data']&&_0x1c0c02['processData']&&'string'!=typeof _0x1c0c02['data']&&(_0x1c0c02['data']=_0x358c9e['param'](_0x1c0c02['data'],_0x1c0c02['traditional'])),_0x189fb4(_0x163319,_0x1c0c02,_0x5acee9,_0x1cd629),_0x49bcee)return _0x1cd629;
(_0x4c0fff=_0x358c9e['event']&&_0x1c0c02['global'])&&0x0===_0x358c9e['active']++&&_0x358c9e['event']['trigger']('ajaxStart');
_0x1c0c02['type']=_0x1c0c02['type']['toUpperCase']();
_0x1c0c02['hasContent']=!_0x293c53['test'](_0x1c0c02['type']);
_0x497bc4=_0x1c0c02['url']['replace'](_0x49159f,'');
_0x1c0c02['hasContent']?_0x1c0c02['data']&&_0x1c0c02['processData']&&0x0===(_0x1c0c02['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x1c0c02['data']=_0x1c0c02['data']['replace'](_0x514892,'+')):(_0x433d19=_0x1c0c02['url']['slice'](_0x497bc4['length']),_0x1c0c02['data']&&(_0x497bc4+=(_0x100663['test'](_0x497bc4)?'&':'?')+_0x1c0c02['data'],delete _0x1c0c02['data']),!0x1===_0x1c0c02['cache']&&(_0x497bc4=_0x497bc4['replace'](_0xeb3145,'$1'),_0x433d19=(_0x100663['test'](_0x497bc4)?'&':'?')+'_='+_0x40d105++ +_0x433d19),_0x1c0c02['url']=_0x497bc4+_0x433d19);
_0x1c0c02['ifModified']&&(_0x358c9e['lastModified'][_0x497bc4]&&_0x1cd629['setRequestHeader']('If-Modified-Since',_0x358c9e['lastModified'][_0x497bc4]),_0x358c9e['etag'][_0x497bc4]&&_0x1cd629['setRequestHeader']('If-None-Match',_0x358c9e['etag'][_0x497bc4]));
(_0x1c0c02['data']&&_0x1c0c02['hasContent']&&!0x1!==_0x1c0c02['contentType']||_0x5acee9['contentType'])&&_0x1cd629['setRequestHeader']('Content-Type',_0x1c0c02['contentType']);
_0x1cd629['setRequestHeader']('Accept',_0x1c0c02['dataTypes'][0x0]&&_0x1c0c02['accepts'][_0x1c0c02['dataTypes'][0x0]]?_0x1c0c02['accepts'][_0x1c0c02['dataTypes'][0x0]]+('*'!==_0x1c0c02['dataTypes'][0x0]?',\x20'+_0x5704b4+';
\x20q=0.01':''):_0x1c0c02['accepts']['*']);
for(_0x468770 in _0x1c0c02['headers'])_0x1cd629['setRequestHeader'](_0x468770,_0x1c0c02['headers'][_0x468770]);
if(_0x1c0c02['beforeSend']&&(!0x1===_0x1c0c02['beforeSend']['call'](_0x15f54e,_0x1cd629,_0x1c0c02)||_0x49bcee))return _0x1cd629['abort']();
if(_0x45e18d='abort',_0x40abf5['add'](_0x1c0c02['complete']),_0x1cd629['done'](_0x1c0c02['success']),_0x1cd629['fail'](_0x1c0c02['error']),_0x550a35=_0x189fb4(_0x2bdf13,_0x1c0c02,_0x5acee9,_0x1cd629)){
if(_0x1cd629['readyState']=0x1,_0x4c0fff&&_0x3c09c3['trigger']('ajaxSend',[_0x1cd629,_0x1c0c02]),_0x49bcee)return _0x1cd629;
_0x1c0c02['async']&&0x0<_0x1c0c02['timeout']&&(_0x429207=_0x1d648c['setTimeout'](function(){
_0x1cd629['abort']('timeout');

},_0x1c0c02['timeout']));
try{
_0x49bcee=!0x1,_0x550a35['send'](_0x466a10,_0x5cd951);

}catch(_0x453826){
if(_0x49bcee)throw _0x453826;
_0x5cd951(-0x1,_0x453826);

}
}else _0x5cd951(-0x1,'No\x20Transport');
return _0x1cd629;

},'getJSON':function(_0x4e1788,_0x1c3ad7,_0x23ad97){
return _0x358c9e['get'](_0x4e1788,_0x1c3ad7,_0x23ad97,'json');

},'getScript':function(_0x27e72c,_0x4f2b06){
return _0x358c9e['get'](_0x27e72c,void 0x0,_0x4f2b06,'script');

}
});
_0x358c9e['each'](['get','post'],function(_0x452168,_0x416221){
_0x358c9e[_0x416221]=function(_0x49947e,_0x52664c,_0x58e3fd,_0x17e955){
return _0x358c9e['isFunction'](_0x52664c)&&(_0x17e955=_0x17e955||_0x58e3fd,_0x58e3fd=_0x52664c,_0x52664c=void 0x0),_0x358c9e['ajax'](_0x358c9e['extend']({
'url':_0x49947e,'type':_0x416221,'dataType':_0x17e955,'data':_0x52664c,'success':_0x58e3fd
},_0x358c9e['isPlainObject'](_0x49947e)&&_0x49947e));

};

});
_0x358c9e['_evalUrl']=function(_0x2df33e){
return _0x358c9e['ajax']({
'url':_0x2df33e,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x358c9e['fn']['extend']({
'wrapAll':function(_0x3bf62e){
var _0x3b9e2c;
return this[0x0]&&(_0x358c9e['isFunction'](_0x3bf62e)&&(_0x3bf62e=_0x3bf62e['call'](this[0x0])),_0x3b9e2c=_0x358c9e(_0x3bf62e,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x3b9e2c['insertBefore'](this[0x0]),_0x3b9e2c['map'](function(){
for(var _0xe3602e=this;
_0xe3602e['firstElementChild'];
)_0xe3602e=_0xe3602e['firstElementChild'];
return _0xe3602e;

})['append'](this)),this;

},'wrapInner':function(_0x50d4c5){
return _0x358c9e['isFunction'](_0x50d4c5)?this['each'](function(_0x1004bf){
_0x358c9e(this)['wrapInner'](_0x50d4c5['call'](this,_0x1004bf));

}):this['each'](function(){
var _0xe8c4d5=_0x358c9e(this),_0x3fa98e=_0xe8c4d5['contents']();
_0x3fa98e['length']?_0x3fa98e['wrapAll'](_0x50d4c5):_0xe8c4d5['append'](_0x50d4c5);

});

},'wrap':function(_0x4eb3ed){
var _0x121b39=_0x358c9e['isFunction'](_0x4eb3ed);
return this['each'](function(_0x2954ce){
_0x358c9e(this)['wrapAll'](_0x121b39?_0x4eb3ed['call'](this,_0x2954ce):_0x4eb3ed);

});

},'unwrap':function(_0x34c68b){
return this['parent'](_0x34c68b)['not']('body')['each'](function(){
_0x358c9e(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x358c9e['expr']['pseudos']['hidden']=function(_0x479ca4){
return!_0x358c9e['expr']['pseudos']['visible'](_0x479ca4);

};
_0x358c9e['expr']['pseudos']['visible']=function(_0x5099fb){
return!(!_0x5099fb['offsetWidth']&&!_0x5099fb['offsetHeight']&&!_0x5099fb['getClientRects']()['length']);

};
_0x358c9e['ajaxSettings']['xhr']=function(){
try{
return new _0x1d648c['XMLHttpRequest']();

}catch(_0x295272){

}
};
var _0x1d8abd={
'0':0xc8,1223:0xcc
},_0x1b44f1=_0x358c9e['ajaxSettings']['xhr']();
_0x525452['cors']=!!_0x1b44f1&&'withCredentials'in _0x1b44f1;
_0x525452['ajax']=_0x1b44f1=!!_0x1b44f1;
_0x358c9e['ajaxTransport'](function(_0x4f21dc){
var _0x5397c7,_0x500a2c;
if(_0x525452['cors']||_0x1b44f1&&!_0x4f21dc['crossDomain'])return{
'send':function(_0x186981,_0x1cb28e){
var _0x30c3cc,_0xa99b9f=_0x4f21dc['xhr']();
if(_0xa99b9f['open'](_0x4f21dc['type'],_0x4f21dc['url'],_0x4f21dc['async'],_0x4f21dc['username'],_0x4f21dc['password']),_0x4f21dc['xhrFields'])for(_0x30c3cc in _0x4f21dc['xhrFields'])_0xa99b9f[_0x30c3cc]=_0x4f21dc['xhrFields'][_0x30c3cc];
_0x4f21dc['mimeType']&&_0xa99b9f['overrideMimeType']&&_0xa99b9f['overrideMimeType'](_0x4f21dc['mimeType']);
_0x4f21dc['crossDomain']||_0x186981['X-Requested-With']||(_0x186981['X-Requested-With']='XMLHttpRequest');
for(_0x30c3cc in _0x186981)_0xa99b9f['setRequestHeader'](_0x30c3cc,_0x186981[_0x30c3cc]);
_0x5397c7=function(_0x4a54b8){
return function(){
_0x5397c7&&(_0x5397c7=_0x500a2c=_0xa99b9f['onload']=_0xa99b9f['onerror']=_0xa99b9f['onabort']=_0xa99b9f['onreadystatechange']=null,'abort'===_0x4a54b8?_0xa99b9f['abort']():'error'===_0x4a54b8?'number'!=typeof _0xa99b9f['status']?_0x1cb28e(0x0,'error'):_0x1cb28e(_0xa99b9f['status'],_0xa99b9f['statusText']):_0x1cb28e(_0x1d8abd[_0xa99b9f['status']]||_0xa99b9f['status'],_0xa99b9f['statusText'],'text'!==(_0xa99b9f['responseType']||'text')||'string'!=typeof _0xa99b9f['responseText']?{
'binary':_0xa99b9f['response']
}:{
'text':_0xa99b9f['responseText']
},_0xa99b9f['getAllResponseHeaders']()));

};

};
_0xa99b9f['onload']=_0x5397c7();
_0x500a2c=_0xa99b9f['onerror']=_0x5397c7('error');
void 0x0!==_0xa99b9f['onabort']?_0xa99b9f['onabort']=_0x500a2c:_0xa99b9f['onreadystatechange']=function(){
0x4===_0xa99b9f['readyState']&&_0x1d648c['setTimeout'](function(){
_0x5397c7&&_0x500a2c();

});

};
_0x5397c7=_0x5397c7('abort');
try{
_0xa99b9f['send'](_0x4f21dc['hasContent']&&_0x4f21dc['data']||null);

}catch(_0x276888){
if(_0x5397c7)throw _0x276888;

}
},'abort':function(){
_0x5397c7&&_0x5397c7();

}
};

});
_0x358c9e['ajaxPrefilter'](function(_0x107338){
_0x107338['crossDomain']&&(_0x107338['contents']['script']=!0x1);

});
_0x358c9e['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x151754){
return _0x358c9e['globalEval'](_0x151754),_0x151754;

}
}
});
_0x358c9e['ajaxPrefilter']('script',function(_0x469c18){
void 0x0===_0x469c18['cache']&&(_0x469c18['cache']=!0x1);
_0x469c18['crossDomain']&&(_0x469c18['type']='GET');

});
_0x358c9e['ajaxTransport']('script',function(_0x16cf3e){
if(_0x16cf3e['crossDomain']){
var _0x2f5bcb,_0x148a76;
return{
'send':function(_0x3fd64b,_0x4e6ead){
_0x2f5bcb=_0x358c9e('<script>')['prop']({
'charset':_0x16cf3e['scriptCharset'],'src':_0x16cf3e['url']
})['on']('load\x20error',_0x148a76=function(_0x290c33){
_0x2f5bcb['remove']();
_0x148a76=null;
_0x290c33&&_0x4e6ead('error'===_0x290c33['type']?0x194:0xc8,_0x290c33['type']);

});
_0x33a14f['head']['appendChild'](_0x2f5bcb[0x0]);

},'abort':function(){
_0x148a76&&_0x148a76();

}
};

}
});
var _0x41c81d=[],_0xd06aa7=/(=)\?(?=&|$)|\?\?/;
_0x358c9e['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xe1cc97=_0x41c81d['pop']()||_0x358c9e['expando']+'_'+_0x40d105++;
return this[_0xe1cc97]=!0x0,_0xe1cc97;

}
});
_0x358c9e['ajaxPrefilter']('json\x20jsonp',function(_0xedd418,_0x2a1aa2,_0x598e89){
var _0x5e84ea,_0x3a88a4,_0x2b2722,_0xef3c4a=!0x1!==_0xedd418['jsonp']&&(_0xd06aa7['test'](_0xedd418['url'])?'url':'string'==typeof _0xedd418['data']&&0x0===(_0xedd418['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0xd06aa7['test'](_0xedd418['data'])&&'data');
if(_0xef3c4a||'jsonp'===_0xedd418['dataTypes'][0x0])return _0x5e84ea=_0xedd418['jsonpCallback']=_0x358c9e['isFunction'](_0xedd418['jsonpCallback'])?_0xedd418['jsonpCallback']():_0xedd418['jsonpCallback'],_0xef3c4a?_0xedd418[_0xef3c4a]=_0xedd418[_0xef3c4a]['replace'](_0xd06aa7,'$1'+_0x5e84ea):!0x1!==_0xedd418['jsonp']&&(_0xedd418['url']+=(_0x100663['test'](_0xedd418['url'])?'&':'?')+_0xedd418['jsonp']+'='+_0x5e84ea),_0xedd418['converters']['script\x20json']=function(){
return _0x2b2722||_0x358c9e['error'](_0x5e84ea+'\x20was\x20not\x20called'),_0x2b2722[0x0];

},_0xedd418['dataTypes'][0x0]='json',_0x3a88a4=_0x1d648c[_0x5e84ea],_0x1d648c[_0x5e84ea]=function(){
_0x2b2722=arguments;

},_0x598e89['always'](function(){
void 0x0===_0x3a88a4?_0x358c9e(_0x1d648c)['removeProp'](_0x5e84ea):_0x1d648c[_0x5e84ea]=_0x3a88a4;
_0xedd418[_0x5e84ea]&&(_0xedd418['jsonpCallback']=_0x2a1aa2['jsonpCallback'],_0x41c81d['push'](_0x5e84ea));
_0x2b2722&&_0x358c9e['isFunction'](_0x3a88a4)&&_0x3a88a4(_0x2b2722[0x0]);
_0x2b2722=_0x3a88a4=void 0x0;

}),'script';

});
var _0x46706f=_0x525452,_0x4948fc,_0x2246b6=_0x33a14f['implementation']['createHTMLDocument']('')['body'];
_0x4948fc=(_0x2246b6['innerHTML']='<form></form><form></form>',0x2===_0x2246b6['childNodes']['length']);
_0x46706f['createHTMLDocument']=_0x4948fc;
_0x358c9e['parseHTML']=function(_0x27af28,_0x51f761,_0x1f7038){
if('string'!=typeof _0x27af28)return[];
'boolean'==typeof _0x51f761&&(_0x1f7038=_0x51f761,_0x51f761=!0x1);
var _0x1a2760,_0x107907,_0x3659d5;
return _0x51f761||(_0x525452['createHTMLDocument']?(_0x51f761=_0x33a14f['implementation']['createHTMLDocument'](''),_0x1a2760=_0x51f761['createElement']('base'),_0x1a2760['href']=_0x33a14f['location']['href'],_0x51f761['head']['appendChild'](_0x1a2760)):_0x51f761=_0x33a14f),_0x107907=_0xbdc8cf['exec'](_0x27af28),_0x3659d5=!_0x1f7038&&[],_0x107907?[_0x51f761['createElement'](_0x107907[0x1])]:(_0x107907=_0x5ebb28([_0x27af28],_0x51f761,_0x3659d5),_0x3659d5&&_0x3659d5['length']&&_0x358c9e(_0x3659d5)['remove'](),_0x358c9e['merge']([],_0x107907['childNodes']));

};
_0x358c9e['fn']['load']=function(_0x4cfd4a,_0x50b727,_0x4370b5){
var _0x545c47,_0x1fa8e1,_0x10865e,_0x7abcf5=this,_0x5a75d8=_0x4cfd4a['indexOf']('\x20');
return-0x1<_0x5a75d8&&(_0x545c47=_0x14e548(_0x4cfd4a['slice'](_0x5a75d8)),_0x4cfd4a=_0x4cfd4a['slice'](0x0,_0x5a75d8)),_0x358c9e['isFunction'](_0x50b727)?(_0x4370b5=_0x50b727,_0x50b727=void 0x0):_0x50b727&&'object'==typeof _0x50b727&&(_0x1fa8e1='POST'),0x0<_0x7abcf5['length']&&_0x358c9e['ajax']({
'url':_0x4cfd4a,'type':_0x1fa8e1||'GET','dataType':'html','data':_0x50b727
})['done'](function(_0x57a565){
_0x10865e=arguments;
_0x7abcf5['html'](_0x545c47?_0x358c9e('<div>')['append'](_0x358c9e['parseHTML'](_0x57a565))['find'](_0x545c47):_0x57a565);

})['always'](_0x4370b5&&function(_0x567d53,_0x38ac31){
_0x7abcf5['each'](function(){
_0x4370b5['apply'](this,_0x10865e||[_0x567d53['responseText'],_0x38ac31,_0x567d53]);

});

}),this;

};
_0x358c9e['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x678354,_0x2b5972){
_0x358c9e['fn'][_0x2b5972]=function(_0x13cf0d){
return this['on'](_0x2b5972,_0x13cf0d);

};

});
_0x358c9e['expr']['pseudos']['animated']=function(_0x51794e){
return _0x358c9e['grep'](_0x358c9e['timers'],function(_0x4a0a88){
return _0x51794e===_0x4a0a88['elem'];

})['length'];

};
_0x358c9e['offset']={
'setOffset':function(_0x2f7d11,_0xba69bc,_0x31c95c){
var _0x5d1661,_0xf6238f,_0x55ad5b,_0x5e26da,_0x34844f,_0x135f4e,_0x1b5fd7=_0x358c9e['css'](_0x2f7d11,'position'),_0x140589=_0x358c9e(_0x2f7d11),_0x44bc86={

};
'static'===_0x1b5fd7&&(_0x2f7d11['style']['position']='relative');
_0x34844f=_0x140589['offset']();
_0x55ad5b=_0x358c9e['css'](_0x2f7d11,'top');
_0x135f4e=_0x358c9e['css'](_0x2f7d11,'left');
('absolute'===_0x1b5fd7||'fixed'===_0x1b5fd7)&&-0x1<(_0x55ad5b+_0x135f4e)['indexOf']('auto')?(_0x5d1661=_0x140589['position'](),_0x5e26da=_0x5d1661['top'],_0xf6238f=_0x5d1661['left']):(_0x5e26da=parseFloat(_0x55ad5b)||0x0,_0xf6238f=parseFloat(_0x135f4e)||0x0);
_0x358c9e['isFunction'](_0xba69bc)&&(_0xba69bc=_0xba69bc['call'](_0x2f7d11,_0x31c95c,_0x358c9e['extend']({

},_0x34844f)));
null!=_0xba69bc['top']&&(_0x44bc86['top']=_0xba69bc['top']-_0x34844f['top']+_0x5e26da);
null!=_0xba69bc['left']&&(_0x44bc86['left']=_0xba69bc['left']-_0x34844f['left']+_0xf6238f);
'using'in _0xba69bc?_0xba69bc['using']['call'](_0x2f7d11,_0x44bc86):_0x140589['css'](_0x44bc86);

}
};
_0x358c9e['fn']['extend']({
'offset':function(_0xfb25a5){
if(arguments['length'])return void 0x0===_0xfb25a5?this:this['each'](function(_0x224acf){
_0x358c9e['offset']['setOffset'](this,_0xfb25a5,_0x224acf);

});
var _0x155259,_0x18fb8e,_0x1ed47c,_0x19f9db,_0x13e5d3=this[0x0];
if(_0x13e5d3)return _0x13e5d3['getClientRects']()['length']?(_0x1ed47c=_0x13e5d3['getBoundingClientRect'](),_0x155259=_0x13e5d3['ownerDocument'],_0x18fb8e=_0x155259['documentElement'],_0x19f9db=_0x155259['defaultView'],{
'top':_0x1ed47c['top']+_0x19f9db['pageYOffset']-_0x18fb8e['clientTop'],'left':_0x1ed47c['left']+_0x19f9db['pageXOffset']-_0x18fb8e['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x37b6de,_0x3de7c1,_0x3eb794=this[0x0],_0x153058={
'top':0x0,'left':0x0
};
return'fixed'===_0x358c9e['css'](_0x3eb794,'position')?_0x3de7c1=_0x3eb794['getBoundingClientRect']():(_0x37b6de=this['offsetParent'](),_0x3de7c1=this['offset'](),_0x537a7a(_0x37b6de[0x0],'html')||(_0x153058=_0x37b6de['offset']()),_0x153058={
'top':_0x153058['top']+_0x358c9e['css'](_0x37b6de[0x0],'borderTopWidth',!0x0),'left':_0x153058['left']+_0x358c9e['css'](_0x37b6de[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x3de7c1['top']-_0x153058['top']-_0x358c9e['css'](_0x3eb794,'marginTop',!0x0),'left':_0x3de7c1['left']-_0x153058['left']-_0x358c9e['css'](_0x3eb794,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x22f25d=this['offsetParent'];
_0x22f25d&&'static'===_0x358c9e['css'](_0x22f25d,'position');
)_0x22f25d=_0x22f25d['offsetParent'];
return _0x22f25d||_0x594545;

});

}
});
_0x358c9e['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x58f0fe,_0x4b0cd3){
var _0xbb85b2='pageYOffset'===_0x4b0cd3;
_0x358c9e['fn'][_0x58f0fe]=function(_0x2608c8){
return _0x3af4f9(this,function(_0xa706d7,_0x1f908b,_0x3ee741){
var _0x4ddebe;
return _0x358c9e['isWindow'](_0xa706d7)?_0x4ddebe=_0xa706d7:0x9===_0xa706d7['nodeType']&&(_0x4ddebe=_0xa706d7['defaultView']),void 0x0===_0x3ee741?_0x4ddebe?_0x4ddebe[_0x4b0cd3]:_0xa706d7[_0x1f908b]:void(_0x4ddebe?_0x4ddebe['scrollTo'](_0xbb85b2?_0x4ddebe['pageXOffset']:_0x3ee741,_0xbb85b2?_0x3ee741:_0x4ddebe['pageYOffset']):_0xa706d7[_0x1f908b]=_0x3ee741);

},_0x58f0fe,_0x2608c8,arguments['length']);

};

});
_0x358c9e['each'](['top','left'],function(_0x1d5cba,_0x25e3ad){
_0x358c9e['cssHooks'][_0x25e3ad]=_0x13a577(_0x525452['pixelPosition'],function(_0x52e600,_0x4de633){
if(_0x4de633)return _0x4de633=_0xcf0b76(_0x52e600,_0x25e3ad),_0x39291d['test'](_0x4de633)?_0x358c9e(_0x52e600)['position']()[_0x25e3ad]+'px':_0x4de633;

});

});
_0x358c9e['each']({
'Height':'height','Width':'width'
},function(_0x573c9a,_0x32e088){
_0x358c9e['each']({
'padding':'inner'+_0x573c9a,'content':_0x32e088,'':'outer'+_0x573c9a
},function(_0x2086e6,_0x17b8cc){
_0x358c9e['fn'][_0x17b8cc]=function(_0x159bf0,_0x2f4e8f){
var _0x413e60=arguments['length']&&(_0x2086e6||'boolean'!=typeof _0x159bf0),_0x1b741c=_0x2086e6||(!0x0===_0x159bf0||!0x0===_0x2f4e8f?'margin':'border');
return _0x3af4f9(this,function(_0x250dae,_0x54ab25,_0x4ae3ab){
var _0x10efcb;
return _0x358c9e['isWindow'](_0x250dae)?0x0===_0x17b8cc['indexOf']('outer')?_0x250dae['inner'+_0x573c9a]:_0x250dae['document']['documentElement']['client'+_0x573c9a]:0x9===_0x250dae['nodeType']?(_0x10efcb=_0x250dae['documentElement'],Math['max'](_0x250dae['body']['scroll'+_0x573c9a],_0x10efcb['scroll'+_0x573c9a],_0x250dae['body']['offset'+_0x573c9a],_0x10efcb['offset'+_0x573c9a],_0x10efcb['client'+_0x573c9a])):void 0x0===_0x4ae3ab?_0x358c9e['css'](_0x250dae,_0x54ab25,_0x1b741c):_0x358c9e['style'](_0x250dae,_0x54ab25,_0x4ae3ab,_0x1b741c);

},_0x32e088,_0x413e60?_0x159bf0:void 0x0,_0x413e60);

};

});

});
_0x358c9e['fn']['extend']({
'bind':function(_0x166f77,_0x50dd49,_0x26f110){
return this['on'](_0x166f77,null,_0x50dd49,_0x26f110);

},'unbind':function(_0x21e1e0,_0x53c6ef){
return this['off'](_0x21e1e0,null,_0x53c6ef);

},'delegate':function(_0x1a925d,_0x1654ff,_0x5d8824,_0x20fc50){
return this['on'](_0x1654ff,_0x1a925d,_0x5d8824,_0x20fc50);

},'undelegate':function(_0x49aee6,_0xf1a1fe,_0x5607a9){
return 0x1===arguments['length']?this['off'](_0x49aee6,'**'):this['off'](_0xf1a1fe,_0x49aee6||'**',_0x5607a9);

}
});
_0x358c9e['holdReady']=function(_0x48bb1c){
_0x48bb1c?_0x358c9e['readyWait']++:_0x358c9e['ready'](!0x0);

};
_0x358c9e['isArray']=Array['isArray'];
_0x358c9e['parseJSON']=JSON['parse'];
_0x358c9e['nodeName']=_0x537a7a;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x358c9e;

});
var _0x28f57e=_0x1d648c['jQuery'],_0x295a09=_0x1d648c['$'];
return _0x358c9e['noConflict']=function(_0xa9d6cf){
return _0x1d648c['$']===_0x358c9e&&(_0x1d648c['$']=_0x295a09),_0xa9d6cf&&_0x1d648c['jQuery']===_0x358c9e&&(_0x1d648c['jQuery']=_0x28f57e),_0x358c9e;

},_0x32ee16||(_0x1d648c['jQuery']=_0x1d648c['$']=_0x358c9e),_0x358c9e;

});
function getInternetExplorerVersion(){
var _0x39ac4e=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x39ac4e=parseFloat(RegExp['$1']));
return _0x39ac4e;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x1d4776){
for(var _0x3dc786=window['location']['search']['substring'](0x1)['split']('&'),_0x52a38c=0x0;
_0x52a38c<_0x3dc786['length'];
_0x52a38c++){
var _0x1b513e=_0x3dc786[_0x52a38c]['match'](/([^=]+?)=(.+)/);
if(_0x1b513e&&decodeURIComponent(_0x1b513e[0x1])==_0x1d4776)return decodeURIComponent(_0x1b513e[0x2]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x2cb3f8,_0x2443c9){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x2443c9||null;
this['settings']={

};
for(var _0x37427a in this['defaults'])this['settings'][_0x37427a]=this['defaults'][_0x37427a];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2cb3f8))for(var _0x2a617b in _0x2cb3f8)this['settings'][_0x2a617b]=_0x2cb3f8[_0x2a617b];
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
var _0x42a19f=this,_0x50d72a=this['settings'],_0x5c5c91={

},_0x56bb5b;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x5c5c91=jukebox['Manager']['features']);
if(!0x0===_0x5c5c91['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x366a3d=function(_0x43234a){
_0x42a19f['__addToManager'](_0x43234a);

};
this['context']['addEventListener']('canplaythrough',_0x366a3d,!0x0);
window['setTimeout'](function(){
_0x42a19f['context']['removeEventListener']('canplaythrough',_0x366a3d,!0x0);
_0x366a3d('timeout');

},_0x50d72a['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x56bb5b in this['HTML5API'])this[_0x56bb5b]=this['HTML5API'][_0x56bb5b];
0x1<_0x5c5c91['channels']?!0x0===_0x50d72a['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x50d72a['spritemap'][_0x50d72a['autoplay']]&&this['play'](_0x50d72a['autoplay']):0x1===_0x5c5c91['channels']&&void 0x0!==_0x50d72a['spritemap'][_0x50d72a['autoplay']]&&(this['backgroundMusic']=_0x50d72a['spritemap'][_0x50d72a['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x50d72a['autoplay']));
0x1==_0x5c5c91['channels']&&!0x0!==_0x50d72a['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x42a19f['isPlaying']&&(_0x42a19f['pause'](),_0x42a19f['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x42a19f['__wasAutoPaused']&&(_0x42a19f['resume'](),delete _0x42a19f['_wasAutoPaused']);

}));

}else if(!0x0===_0x5c5c91['flashaudio']){
for(_0x56bb5b in this['FLASHAPI'])this[_0x56bb5b]=this['FLASHAPI'][_0x56bb5b];
_0x5c5c91=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x50d72a['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x5c5c91);
!0x0===_0x50d72a['autoplay']?this['play'](0x0):_0x50d72a['spritemap'][_0x50d72a['autoplay']]&&this['play'](_0x50d72a['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x1e228c){
var _0x479adb,_0x47aaaf=this['settings']['flashMediaElement'],_0x389c79,_0x2b634c={
'flashvars':_0x1e228c['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x479adb=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x479adb);
var _0xdee53c=document['createElement']('object');
_0xdee53c['id']='jukebox-flashstream-'+this['id'];
_0xdee53c['setAttribute']('type','application/x-shockwave-flash');
_0xdee53c['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0xdee53c['setAttribute']('width','0');
_0xdee53c['setAttribute']('height','0');
_0x2b634c['movie']=_0x47aaaf+'?x='+(Date['now']?Date['now']():+new Date());
_0x2b634c['flashvars']=_0x1e228c['join']('&amp;
');
for(_0x389c79 in _0x2b634c)_0x1e228c=document['createElement']('param'),_0x1e228c['setAttribute']('name',_0x389c79),_0x1e228c['setAttribute']('value',_0x2b634c[_0x389c79]),_0xdee53c['appendChild'](_0x1e228c);
_0x479adb['outerHTML']=_0xdee53c['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x479adb=document['createElement']('embed');
_0x479adb['id']='jukebox-flashstream-'+this['id'];
_0x479adb['setAttribute']('type','application/x-shockwave-flash');
_0x479adb['setAttribute']('width','100');
_0x479adb['setAttribute']('height','100');
_0x2b634c['play']=!0x1;
_0x2b634c['loop']=!0x1;
_0x2b634c['src']=_0x47aaaf+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x389c79 in _0x2b634c)_0x479adb['setAttribute'](_0x389c79,_0x2b634c[_0x389c79]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x479adb);
this['context']=_0x479adb;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0xf0a8a2=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0xf0a8a2,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0xf0a8a2-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x4c385a,_0x142466){
if(null!==this['isPlaying']&&!0x0!==_0x142466)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x4c385a,this['id']);
else{
var _0x336876=this['settings']['spritemap'],_0x4acfe5;
if(void 0x0!==_0x336876[_0x4c385a])_0x4acfe5=_0x336876[_0x4c385a]['start'];
else if('number'===typeof _0x4c385a){
_0x4acfe5=_0x4c385a;
for(var _0x5b2fc1 in _0x336876)if(_0x4acfe5>=_0x336876[_0x5b2fc1]['start']&&_0x4acfe5<=_0x336876[_0x5b2fc1]['end']){
_0x4c385a=_0x5b2fc1;
break;

}
}void 0x0!==_0x4acfe5&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x336876[_0x4c385a])&&(this['isPlaying']=this['settings']['spritemap'][_0x4c385a],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x4acfe5));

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

},'resume':function(_0x135ce9){
_0x135ce9='number'===typeof _0x135ce9?_0x135ce9:this['__lastPosition'];
if(null!==_0x135ce9)return this['play'](_0x135ce9),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x304d7e){
this['context']['volume']=_0x304d7e;
return 0.0001>Math['abs'](this['context']['volume']-_0x304d7e)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x3ed3db){
try{
return this['context']['currentTime']=_0x3ed3db,!0x0;

}catch(_0x34cf49){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x454f69){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x454f69),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x447b53){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x447b53):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x133526){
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
for(var _0x35d223 in this['defaults'])this['settings'][_0x35d223]=this['defaults'][_0x35d223];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x133526))for(var _0xe2098d in _0x133526)this['settings'][_0xe2098d]=_0x133526[_0xe2098d];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x2f9a67=window['Audio']&&new Audio();
if(_0x2f9a67&&_0x2f9a67['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x5545ee=[{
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
}],_0x4f40ab,_0x548d93,_0x1fcdaa=0x0,_0x43981c=_0x5545ee['length'];
_0x1fcdaa<_0x43981c;
_0x1fcdaa++)if(_0x548d93=_0x5545ee[_0x1fcdaa]['e'],_0x5545ee[_0x1fcdaa]['m']['length']&&'object'===typeof _0x5545ee[_0x1fcdaa]['m'])for(var _0x104459=0x0,_0xe44835=_0x5545ee[_0x1fcdaa]['m']['length'];
_0x104459<_0xe44835;
_0x104459++)if(_0x4f40ab=_0x5545ee[_0x1fcdaa]['m'][_0x104459],''!==_0x2f9a67['canPlayType'](_0x4f40ab)){
this['codecs'][_0x548d93]=_0x4f40ab;
break;

}else this['codecs'][_0x548d93]||(this['codecs'][_0x548d93]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x2f9a67['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x2f9a67['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x44f869){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4e987a){
return this['__players']&&void 0x0!==this['__players'][_0x4e987a]?this['__players'][_0x4e987a]:null;

},'__getClone':function(_0x3c8853,_0x425a8c){
for(var _0x3aead1 in this['__clones']){
var _0x3ce29f=this['__clones'][_0x3aead1];
if(null===_0x3ce29f['isPlaying']&&_0x3ce29f['origin']===_0x3c8853)return _0x3ce29f;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x425a8c)){
_0x3aead1={

};
for(var _0x27638a in _0x425a8c)_0x3aead1[_0x27638a]=_0x425a8c[_0x27638a];
_0x3aead1['autoplay']=!0x1;
_0x27638a=new jukebox['Player'](_0x3aead1,_0x3c8853);
_0x27638a['isClone']=!0x0;
_0x27638a['wasReady']=!0x1;
return this['__clones'][_0x27638a['id']]=_0x27638a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2e17af=this['__queue'][0x0],_0x591e61=this['__getPlayerById'](_0x2e17af['origin']);
if(null!==_0x591e61){
var _0x2c6df6=this['__getClone'](_0x2e17af['origin'],_0x591e61['settings']);
null!==_0x2c6df6&&(!0x0===this['features']['volume']&&(_0x591e61=this['__players'][_0x2e17af['origin']])&&_0x2c6df6['setVolume'](_0x591e61['getVolume']()),this['add'](_0x2c6df6),_0x2c6df6['play'](_0x2e17af['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x2c6df6 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2e17af=this['__queue'][0x0],_0x591e61=this['__getPlayerById'](_0x2e17af['origin']),null!==_0x591e61&&_0x591e61['play'](_0x2e17af['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2e17af=this['__players'][_0x2c6df6],_0x591e61=_0x2e17af['getCurrentTime']()||0x0,_0x2e17af['isPlaying']&&!0x1===_0x2e17af['wasReady']?_0x2e17af['wasReady']=_0x2e17af['setCurrentTime'](_0x2e17af['isPlaying']['start']):_0x2e17af['isPlaying']&&!0x0===_0x2e17af['wasReady']?_0x591e61>_0x2e17af['isPlaying']['end']&&(!0x0===_0x2e17af['isPlaying']['loop']?_0x2e17af['play'](_0x2e17af['isPlaying']['start'],!0x0):_0x2e17af['stop']()):_0x2e17af['isClone']&&null===_0x2e17af['isPlaying']?this['remove'](_0x2e17af):void 0x0!==_0x2e17af['backgroundMusic']&&null===_0x2e17af['isPlaying']&&_0x591e61>_0x2e17af['backgroundMusic']['end']&&_0x2e17af['backgroundHackForiOS']();

},'getPlayableResource':function(_0x39b791){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x39b791)&&(_0x39b791=[_0x39b791]);
for(var _0x22f8d2=0x0,_0xaf63bd=_0x39b791['length'];
_0x22f8d2<_0xaf63bd;
_0x22f8d2++){
var _0x2e22fc=_0x39b791[_0x22f8d2],_0x4fe938=_0x2e22fc['match'](/\.([^\.]*)$/)[0x1];
if(_0x4fe938&&this['codecs'][_0x4fe938])return _0x2e22fc;

}return null;

},'add':function(_0x2157fe){
return _0x2157fe instanceof jukebox['Player']&&void 0x0===this['__players'][_0x2157fe['id']]?(this['__playersLength']++,this['__players'][_0x2157fe['id']]=_0x2157fe,!0x0):!0x1;

},'remove':function(_0x29b79f){
return _0x29b79f instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x29b79f['id']]?(this['__playersLength']--,delete this['__players'][_0x29b79f['id']],!0x0):!0x1;

},'addToQueue':function(_0x2afc47,_0x41f11b){
return('string'===typeof _0x2afc47||'number'===typeof _0x2afc47)&&void 0x0!==this['__players'][_0x41f11b]?(this['__queue']['push']({
'pointer':_0x2afc47,'origin':_0x41f11b
}),!0x0):!0x1;

}
};
(function(){
var _0x3bb3f7=function(){
this['init']();

};
_0x3bb3f7['prototype']={
'init':function(){
var _0x10235b=this||_0x467319;
_0x10235b['_counter']=0x3e8;
_0x10235b['_html5AudioPool']=[];
_0x10235b['html5PoolSize']=0xa;
_0x10235b['_codecs']={

};
_0x10235b['_howls']=[];
_0x10235b['_muted']=!0x1;
_0x10235b['_volume']=0x1;
_0x10235b['_canPlayEvent']='canplaythrough';
_0x10235b['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x10235b['masterGain']=null;
_0x10235b['noAudio']=!0x1;
_0x10235b['usingWebAudio']=!0x0;
_0x10235b['autoSuspend']=!0x1;
_0x10235b['ctx']=null;
_0x10235b['autoUnlock']=!0x0;
_0x10235b['_setup']();
return _0x10235b;

},'volume':function(_0x58a44b){
var _0x30d920=this||_0x467319;
_0x58a44b=parseFloat(_0x58a44b);
_0x30d920['ctx']||_0x347dd4();
if('undefined'!==typeof _0x58a44b&&0x0<=_0x58a44b&&0x1>=_0x58a44b){
_0x30d920['_volume']=_0x58a44b;
if(_0x30d920['_muted'])return _0x30d920;
_0x30d920['usingWebAudio']&&_0x30d920['masterGain']['gain']['setValueAtTime'](_0x58a44b,_0x467319['ctx']['currentTime']);
for(var _0x485415=0x0;
_0x485415<_0x30d920['_howls']['length'];
_0x485415++)if(!_0x30d920['_howls'][_0x485415]['_webAudio'])for(var _0x47f9df=_0x30d920['_howls'][_0x485415]['_getSoundIds'](),_0x5c7e50=0x0;
_0x5c7e50<_0x47f9df['length'];
_0x5c7e50++){
var _0x5f08ad=_0x30d920['_howls'][_0x485415]['_soundById'](_0x47f9df[_0x5c7e50]);
_0x5f08ad&&_0x5f08ad['_node']&&(_0x5f08ad['_node']['volume']=_0x5f08ad['_volume']*_0x58a44b);

}return _0x30d920;

}return _0x30d920['_volume'];

},'mute':function(_0x5aa860){
var _0xf55395=this||_0x467319;
_0xf55395['ctx']||_0x347dd4();
_0xf55395['_muted']=_0x5aa860;
_0xf55395['usingWebAudio']&&_0xf55395['masterGain']['gain']['setValueAtTime'](_0x5aa860?0x0:_0xf55395['_volume'],_0x467319['ctx']['currentTime']);
for(var _0x450f71=0x0;
_0x450f71<_0xf55395['_howls']['length'];
_0x450f71++)if(!_0xf55395['_howls'][_0x450f71]['_webAudio'])for(var _0x2382b4=_0xf55395['_howls'][_0x450f71]['_getSoundIds'](),_0x5d16db=0x0;
_0x5d16db<_0x2382b4['length'];
_0x5d16db++){
var _0x56495d=_0xf55395['_howls'][_0x450f71]['_soundById'](_0x2382b4[_0x5d16db]);
_0x56495d&&_0x56495d['_node']&&(_0x56495d['_node']['muted']=_0x5aa860?!0x0:_0x56495d['_muted']);

}return _0xf55395;

},'stop':function(){
for(var _0x3cce20=this||_0x467319,_0x9270de=0x0;
_0x9270de<_0x3cce20['_howls']['length'];
_0x9270de++)_0x3cce20['_howls'][_0x9270de]['stop']();
return _0x3cce20;

},'unload':function(){
for(var _0x4e3c48=this||_0x467319,_0xf26977=_0x4e3c48['_howls']['length']-0x1;
0x0<=_0xf26977;
_0xf26977--)_0x4e3c48['_howls'][_0xf26977]['unload']();
_0x4e3c48['usingWebAudio']&&_0x4e3c48['ctx']&&'undefined'!==typeof _0x4e3c48['ctx']['close']&&(_0x4e3c48['ctx']['close'](),_0x4e3c48['ctx']=null,_0x347dd4());
return _0x4e3c48;

},'codecs':function(_0xbca98a){
return(this||_0x467319)['_codecs'][_0xbca98a['replace'](/^x-/,'')];

},'_setup':function(){
var _0x5515ee=this||_0x467319;
_0x5515ee['state']=_0x5515ee['ctx']?_0x5515ee['ctx']['state']||'suspended':'suspended';
_0x5515ee['_autoSuspend']();
if(!_0x5515ee['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x2ea6c2=new Audio();
'undefined'===typeof _0x2ea6c2['oncanplaythrough']&&(_0x5515ee['_canPlayEvent']='canplay');

}catch(_0x2d8439){
_0x5515ee['noAudio']=!0x0;

}else _0x5515ee['noAudio']=!0x0;
try{
_0x2ea6c2=new Audio(),_0x2ea6c2['muted']&&(_0x5515ee['noAudio']=!0x0);

}catch(_0x325262){

}_0x5515ee['noAudio']||_0x5515ee['_setupCodecs']();
return _0x5515ee;

},'_setupCodecs':function(){
var _0x4ae562=this||_0x467319,_0x1d835c=null;
try{
_0x1d835c='undefined'!==typeof Audio?new Audio():null;

}catch(_0x4999db){
return _0x4ae562;

}if(!_0x1d835c||'function'!==typeof _0x1d835c['canPlayType'])return _0x4ae562;
var _0x5a14c0=_0x1d835c['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x49552b=_0x4ae562['_navigator']&&_0x4ae562['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x49552b=_0x49552b&&0x21>parseInt(_0x49552b[0x0]['split']('/')[0x1],0xa);
_0x4ae562['_codecs']={
'mp3':!(_0x49552b||!_0x5a14c0&&!_0x1d835c['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x5a14c0,'opus':!!_0x1d835c['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1d835c['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x1d835c['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1d835c['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1d835c['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x1d835c['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x1d835c['canPlayType']('audio/x-m4a;
')||_0x1d835c['canPlayType']('audio/m4a;
')||_0x1d835c['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x1d835c['canPlayType']('audio/x-m4b;
')||_0x1d835c['canPlayType']('audio/m4b;
')||_0x1d835c['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1d835c['canPlayType']('audio/x-mp4;
')||_0x1d835c['canPlayType']('audio/mp4;
')||_0x1d835c['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1d835c['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x1d835c['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x1d835c['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x1d835c['canPlayType']('audio/x-flac;
')||_0x1d835c['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x4ae562;

},'_unlockAudio':function(){
var _0x202c16=this||_0x467319;
if(!_0x202c16['_audioUnlocked']&&_0x202c16['ctx']){
_0x202c16['_audioUnlocked']=!0x1;
_0x202c16['autoUnlock']=!0x1;
!_0x202c16['_mobileUnloaded']&&0xac44!==_0x202c16['ctx']['sampleRate']&&(_0x202c16['_mobileUnloaded']=!0x0,_0x202c16['unload']());
_0x202c16['_scratchBuffer']=_0x202c16['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x5a92d7=function(){
for(;
_0x202c16['_html5AudioPool']['length']<_0x202c16['html5PoolSize'];
)try{
var _0x2a8adb=new Audio();
_0x2a8adb['_unlocked']=!0x0;
_0x202c16['_releaseHtml5Audio'](_0x2a8adb);

}catch(_0x59d379){
_0x202c16['noAudio']=!0x0;
break;

}for(_0x2a8adb=0x0;
_0x2a8adb<_0x202c16['_howls']['length'];
_0x2a8adb++)if(!_0x202c16['_howls'][_0x2a8adb]['_webAudio'])for(var _0x172fa5=_0x202c16['_howls'][_0x2a8adb]['_getSoundIds'](),_0x2f19c4=0x0;
_0x2f19c4<_0x172fa5['length'];
_0x2f19c4++){
var _0x29e2a6=_0x202c16['_howls'][_0x2a8adb]['_soundById'](_0x172fa5[_0x2f19c4]);
_0x29e2a6&&_0x29e2a6['_node']&&!_0x29e2a6['_node']['_unlocked']&&(_0x29e2a6['_node']['_unlocked']=!0x0,_0x29e2a6['_node']['load']());

}_0x202c16['_autoResume']();
var _0x58eb25=_0x202c16['ctx']['createBufferSource']();
_0x58eb25['buffer']=_0x202c16['_scratchBuffer'];
_0x58eb25['connect'](_0x202c16['ctx']['destination']);
'undefined'===typeof _0x58eb25['start']?_0x58eb25['noteOn'](0x0):_0x58eb25['start'](0x0);
'function'===typeof _0x202c16['ctx']['resume']&&_0x202c16['ctx']['resume']();
_0x58eb25['onended']=function(){
_0x58eb25['disconnect'](0x0);
_0x202c16['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x5a92d7,!0x0);
document['removeEventListener']('touchend',_0x5a92d7,!0x0);
document['removeEventListener']('click',_0x5a92d7,!0x0);
for(var _0x4ab3eb=0x0;
_0x4ab3eb<_0x202c16['_howls']['length'];
_0x4ab3eb++)_0x202c16['_howls'][_0x4ab3eb]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x5a92d7,!0x0);
document['addEventListener']('touchend',_0x5a92d7,!0x0);
document['addEventListener']('click',_0x5a92d7,!0x0);
return _0x202c16;

}
},'_obtainHtml5Audio':function(){
var _0x5099d7=this||_0x467319;
if(_0x5099d7['_html5AudioPool']['length'])return _0x5099d7['_html5AudioPool']['pop']();
(_0x5099d7=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x5099d7 instanceof Promise||'function'===typeof _0x5099d7['then'])&&_0x5099d7['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x3f34f3){
var _0x4efe8c=this||_0x467319;
_0x3f34f3['_unlocked']&&_0x4efe8c['_html5AudioPool']['push'](_0x3f34f3);
return _0x4efe8c;

},'_autoSuspend':function(){
var _0x2c68ed=this;
if(_0x2c68ed['autoSuspend']&&_0x2c68ed['ctx']&&'undefined'!==typeof _0x2c68ed['ctx']['suspend']&&_0x467319['usingWebAudio']){
for(var _0x39d353=0x0;
_0x39d353<_0x2c68ed['_howls']['length'];
_0x39d353++)if(_0x2c68ed['_howls'][_0x39d353]['_webAudio'])for(var _0x3c9af7=0x0;
_0x3c9af7<_0x2c68ed['_howls'][_0x39d353]['_sounds']['length'];
_0x3c9af7++)if(!_0x2c68ed['_howls'][_0x39d353]['_sounds'][_0x3c9af7]['_paused'])return _0x2c68ed;
_0x2c68ed['_suspendTimer']&&clearTimeout(_0x2c68ed['_suspendTimer']);
_0x2c68ed['_suspendTimer']=setTimeout(function(){
if(_0x2c68ed['autoSuspend']){
_0x2c68ed['_suspendTimer']=null;
_0x2c68ed['state']='suspending';
var _0x10ca94=function(){
_0x2c68ed['state']='suspended';
_0x2c68ed['_resumeAfterSuspend']&&(delete _0x2c68ed['_resumeAfterSuspend'],_0x2c68ed['_autoResume']());

};
_0x2c68ed['ctx']['suspend']()['then'](_0x10ca94,_0x10ca94);

}
},0x7530);
return _0x2c68ed;

}
},'_autoResume':function(){
var _0x113a96=this;
if(_0x113a96['ctx']&&'undefined'!==typeof _0x113a96['ctx']['resume']&&_0x467319['usingWebAudio'])return'running'===_0x113a96['state']&&'interrupted'!==_0x113a96['ctx']['state']&&_0x113a96['_suspendTimer']?(clearTimeout(_0x113a96['_suspendTimer']),_0x113a96['_suspendTimer']=null):'suspended'===_0x113a96['state']||'running'===_0x113a96['state']&&'interrupted'===_0x113a96['ctx']['state']?(_0x113a96['ctx']['resume']()['then'](function(){
_0x113a96['state']='running';
for(var _0x2909a1=0x0;
_0x2909a1<_0x113a96['_howls']['length'];
_0x2909a1++)_0x113a96['_howls'][_0x2909a1]['_emit']('resume');

}),_0x113a96['_suspendTimer']&&(clearTimeout(_0x113a96['_suspendTimer']),_0x113a96['_suspendTimer']=null)):'suspending'===_0x113a96['state']&&(_0x113a96['_resumeAfterSuspend']=!0x0),_0x113a96;

}
};
var _0x467319=new _0x3bb3f7(),_0x398dfd=function(_0x2ef7f0){
!_0x2ef7f0['src']||0x0===_0x2ef7f0['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x2ef7f0);

};
_0x398dfd['prototype']={
'init':function(_0x51699e){
var _0x25ce5d=this;
_0x467319['ctx']||_0x347dd4();
_0x25ce5d['_autoplay']=_0x51699e['autoplay']||!0x1;
_0x25ce5d['_format']='string'!==typeof _0x51699e['format']?_0x51699e['format']:[_0x51699e['format']];
_0x25ce5d['_html5']=_0x51699e['html5']||!0x1;
_0x25ce5d['_muted']=_0x51699e['mute']||!0x1;
_0x25ce5d['_loop']=_0x51699e['loop']||!0x1;
_0x25ce5d['_pool']=_0x51699e['pool']||0x5;
_0x25ce5d['_preload']='boolean'===typeof _0x51699e['preload']||'metadata'===_0x51699e['preload']?_0x51699e['preload']:!0x0;
_0x25ce5d['_rate']=_0x51699e['rate']||0x1;
_0x25ce5d['_sprite']=_0x51699e['sprite']||{

};
_0x25ce5d['_src']='string'!==typeof _0x51699e['src']?_0x51699e['src']:[_0x51699e['src']];
_0x25ce5d['_volume']=void 0x0!==_0x51699e['volume']?_0x51699e['volume']:0x1;
_0x25ce5d['_xhr']={
'method':_0x51699e['xhr']&&_0x51699e['xhr']['method']?_0x51699e['xhr']['method']:'GET','headers':_0x51699e['xhr']&&_0x51699e['xhr']['headers']?_0x51699e['xhr']['headers']:null,'withCredentials':_0x51699e['xhr']&&_0x51699e['xhr']['withCredentials']?_0x51699e['xhr']['withCredentials']:!0x1
};
_0x25ce5d['_duration']=0x0;
_0x25ce5d['_state']='unloaded';
_0x25ce5d['_sounds']=[];
_0x25ce5d['_endTimers']={

};
_0x25ce5d['_queue']=[];
_0x25ce5d['_playLock']=!0x1;
_0x25ce5d['_onend']=_0x51699e['onend']?[{
'fn':_0x51699e['onend']
}]:[];
_0x25ce5d['_onfade']=_0x51699e['onfade']?[{
'fn':_0x51699e['onfade']
}]:[];
_0x25ce5d['_onload']=_0x51699e['onload']?[{
'fn':_0x51699e['onload']
}]:[];
_0x25ce5d['_onloaderror']=_0x51699e['onloaderror']?[{
'fn':_0x51699e['onloaderror']
}]:[];
_0x25ce5d['_onplayerror']=_0x51699e['onplayerror']?[{
'fn':_0x51699e['onplayerror']
}]:[];
_0x25ce5d['_onpause']=_0x51699e['onpause']?[{
'fn':_0x51699e['onpause']
}]:[];
_0x25ce5d['_onplay']=_0x51699e['onplay']?[{
'fn':_0x51699e['onplay']
}]:[];
_0x25ce5d['_onstop']=_0x51699e['onstop']?[{
'fn':_0x51699e['onstop']
}]:[];
_0x25ce5d['_onmute']=_0x51699e['onmute']?[{
'fn':_0x51699e['onmute']
}]:[];
_0x25ce5d['_onvolume']=_0x51699e['onvolume']?[{
'fn':_0x51699e['onvolume']
}]:[];
_0x25ce5d['_onrate']=_0x51699e['onrate']?[{
'fn':_0x51699e['onrate']
}]:[];
_0x25ce5d['_onseek']=_0x51699e['onseek']?[{
'fn':_0x51699e['onseek']
}]:[];
_0x25ce5d['_onunlock']=_0x51699e['onunlock']?[{
'fn':_0x51699e['onunlock']
}]:[];
_0x25ce5d['_onresume']=[];
_0x25ce5d['_webAudio']=_0x467319['usingWebAudio']&&!_0x25ce5d['_html5'];
'undefined'!==typeof _0x467319['ctx']&&_0x467319['ctx']&&_0x467319['autoUnlock']&&_0x467319['_unlockAudio']();
_0x467319['_howls']['push'](_0x25ce5d);
_0x25ce5d['_autoplay']&&_0x25ce5d['_queue']['push']({
'event':'play','action':function(){
_0x25ce5d['play']();

}
});
_0x25ce5d['_preload']&&'none'!==_0x25ce5d['_preload']&&_0x25ce5d['load']();
return _0x25ce5d;

},'load':function(){
var _0x58064c=null;
if(_0x467319['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x165192=0x0;
_0x165192<this['_src']['length'];
_0x165192++){
var _0x160156,_0x4d86a7;
if(this['_format']&&this['_format'][_0x165192])_0x160156=this['_format'][_0x165192];
else{
_0x4d86a7=this['_src'][_0x165192];
if('string'!==typeof _0x4d86a7){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x160156=/^data:audio\/([^;
,]+);
/i['exec'](_0x4d86a7))||(_0x160156=/\.([^.]+)$/['exec'](_0x4d86a7['split']('?',0x1)[0x0]));
_0x160156&&(_0x160156=_0x160156[0x1]['toLowerCase']());

}_0x160156||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x160156&&_0x467319['codecs'](_0x160156)){
_0x58064c=this['_src'][_0x165192];
break;

}
}if(_0x58064c){
this['_src']=_0x58064c;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x58064c['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x1878a0(this);
if(this['_webAudio']){
var _0x39718b=this,_0x1b7724=_0x39718b['_src'];
if(_0x22c137[_0x1b7724])_0x39718b['_duration']=_0x22c137[_0x1b7724]['duration'],_0x28f8b1(_0x39718b);
else if(/^data:[^;
]+;
base64,/['test'](_0x1b7724)){
_0x58064c=atob(_0x1b7724['split'](',')[0x1]);
_0x165192=new Uint8Array(_0x58064c['length']);
for(_0x160156=0x0;
_0x160156<_0x58064c['length'];
++_0x160156)_0x165192[_0x160156]=_0x58064c['charCodeAt'](_0x160156);
_0x3b8dc8(_0x165192['buffer'],_0x39718b);

}else{
var _0x4244de=new XMLHttpRequest();
_0x4244de['open'](_0x39718b['_xhr']['method'],_0x1b7724,!0x0);
_0x4244de['withCredentials']=_0x39718b['_xhr']['withCredentials'];
_0x4244de['responseType']='arraybuffer';
_0x39718b['_xhr']['headers']&&Object['keys'](_0x39718b['_xhr']['headers'])['forEach'](function(_0x42c8b9){
_0x4244de['setRequestHeader'](_0x42c8b9,_0x39718b['_xhr']['headers'][_0x42c8b9]);

});
_0x4244de['onload']=function(){
var _0x150331=(_0x4244de['status']+'')[0x0];
'0'!==_0x150331&&'2'!==_0x150331&&'3'!==_0x150331?_0x39718b['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x4244de['status']+'.'):_0x3b8dc8(_0x4244de['response'],_0x39718b);

};
_0x4244de['onerror']=function(){
_0x39718b['_webAudio']&&(_0x39718b['_html5']=!0x0,_0x39718b['_webAudio']=!0x1,_0x39718b['_sounds']=[],delete _0x22c137[_0x1b7724],_0x39718b['load']());

};
try{
_0x4244de['send']();

}catch(_0x5bae3e){
_0x4244de['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x169f8e,_0x3d15ee){
var _0x2b7f94=this,_0x2ce549=null;
if('number'===typeof _0x169f8e)_0x2ce549=_0x169f8e,_0x169f8e=null;
else{
if('string'===typeof _0x169f8e&&'loaded'===_0x2b7f94['_state']&&!_0x2b7f94['_sprite'][_0x169f8e])return null;
if('undefined'===typeof _0x169f8e&&(_0x169f8e='__default',!_0x2b7f94['_playLock'])){
for(var _0x161f46=0x0,_0x1a2af4=0x0;
_0x1a2af4<_0x2b7f94['_sounds']['length'];
_0x1a2af4++)_0x2b7f94['_sounds'][_0x1a2af4]['_paused']&&!_0x2b7f94['_sounds'][_0x1a2af4]['_ended']&&(_0x161f46++,_0x2ce549=_0x2b7f94['_sounds'][_0x1a2af4]['_id']);
0x1===_0x161f46?_0x169f8e=null:_0x2ce549=null;

}
}var _0x20964a=_0x2ce549?_0x2b7f94['_soundById'](_0x2ce549):_0x2b7f94['_inactiveSound']();
if(!_0x20964a)return null;
_0x2ce549&&!_0x169f8e&&(_0x169f8e=_0x20964a['_sprite']||'__default');
if('loaded'!==_0x2b7f94['_state']){
_0x20964a['_sprite']=_0x169f8e;
_0x20964a['_ended']=!0x1;
var _0x1ae5c4=_0x20964a['_id'];
_0x2b7f94['_queue']['push']({
'event':'play','action':function(){
_0x2b7f94['play'](_0x1ae5c4);

}
});
return _0x1ae5c4;

}if(_0x2ce549&&!_0x20964a['_paused'])return _0x3d15ee||_0x2b7f94['_loadQueue']('play'),_0x20964a['_id'];
_0x2b7f94['_webAudio']&&_0x467319['_autoResume']();
var _0x5538b8=Math['max'](0x0,0x0<_0x20964a['_seek']?_0x20964a['_seek']:_0x2b7f94['_sprite'][_0x169f8e][0x0]/0x3e8),_0x2e985f=Math['max'](0x0,(_0x2b7f94['_sprite'][_0x169f8e][0x0]+_0x2b7f94['_sprite'][_0x169f8e][0x1])/0x3e8-_0x5538b8),_0x1a47c3=0x3e8*_0x2e985f/Math['abs'](_0x20964a['_rate']),_0x1cec96=_0x2b7f94['_sprite'][_0x169f8e][0x0]/0x3e8,_0x3582d1=(_0x2b7f94['_sprite'][_0x169f8e][0x0]+_0x2b7f94['_sprite'][_0x169f8e][0x1])/0x3e8;
_0x20964a['_sprite']=_0x169f8e;
_0x20964a['_ended']=!0x1;
var _0x1ee17b=function(){
_0x20964a['_paused']=!0x1;
_0x20964a['_seek']=_0x5538b8;
_0x20964a['_start']=_0x1cec96;
_0x20964a['_stop']=_0x3582d1;
_0x20964a['_loop']=!(!_0x20964a['_loop']&&!_0x2b7f94['_sprite'][_0x169f8e][0x2]);

};
if(_0x5538b8>=_0x3582d1)_0x2b7f94['_ended'](_0x20964a);
else{
var _0x4c61f4=_0x20964a['_node'];
if(_0x2b7f94['_webAudio'])_0x2ce549=function(){
_0x2b7f94['_playLock']=!0x1;
_0x1ee17b();
_0x2b7f94['_refreshBuffer'](_0x20964a);
_0x4c61f4['gain']['setValueAtTime'](_0x20964a['_muted']||_0x2b7f94['_muted']?0x0:_0x20964a['_volume'],_0x467319['ctx']['currentTime']);
_0x20964a['_playStart']=_0x467319['ctx']['currentTime'];
'undefined'===typeof _0x4c61f4['bufferSource']['start']?_0x20964a['_loop']?_0x4c61f4['bufferSource']['noteGrainOn'](0x0,_0x5538b8,0x15180):_0x4c61f4['bufferSource']['noteGrainOn'](0x0,_0x5538b8,_0x2e985f):_0x20964a['_loop']?_0x4c61f4['bufferSource']['start'](0x0,_0x5538b8,0x15180):_0x4c61f4['bufferSource']['start'](0x0,_0x5538b8,_0x2e985f);
Infinity!==_0x1a47c3&&(_0x2b7f94['_endTimers'][_0x20964a['_id']]=setTimeout(_0x2b7f94['_ended']['bind'](_0x2b7f94,_0x20964a),_0x1a47c3));
_0x3d15ee||setTimeout(function(){
_0x2b7f94['_emit']('play',_0x20964a['_id']);
_0x2b7f94['_loadQueue']();

},0x0);

},'running'===_0x467319['state']&&'interrupted'!==_0x467319['ctx']['state']?_0x2ce549():(_0x2b7f94['_playLock']=!0x0,_0x2b7f94['once']('resume',_0x2ce549),_0x2b7f94['_clearTimer'](_0x20964a['_id']));
else{
var _0x2eccaa=function(){
_0x4c61f4['currentTime']=_0x5538b8;
_0x4c61f4['muted']=_0x20964a['_muted']||_0x2b7f94['_muted']||_0x467319['_muted']||_0x4c61f4['muted'];
_0x4c61f4['volume']=_0x20964a['_volume']*_0x467319['volume']();
_0x4c61f4['playbackRate']=_0x20964a['_rate'];
try{
var _0x2d110d=_0x4c61f4['play']();
_0x2d110d&&'undefined'!==typeof Promise&&(_0x2d110d instanceof Promise||'function'===typeof _0x2d110d['then'])?(_0x2b7f94['_playLock']=!0x0,_0x1ee17b(),_0x2d110d['then'](function(){
_0x2b7f94['_playLock']=!0x1;
_0x4c61f4['_unlocked']=!0x0;
_0x3d15ee||(_0x2b7f94['_emit']('play',_0x20964a['_id']),_0x2b7f94['_loadQueue']());

})['catch'](function(){
_0x2b7f94['_playLock']=!0x1;
_0x2b7f94['_emit']('playerror',_0x20964a['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x20964a['_ended']=!0x0;
_0x20964a['_paused']=!0x0;

})):_0x3d15ee||(_0x2b7f94['_playLock']=!0x1,_0x1ee17b(),_0x2b7f94['_emit']('play',_0x20964a['_id']),_0x2b7f94['_loadQueue']());
_0x4c61f4['playbackRate']=_0x20964a['_rate'];
_0x4c61f4['paused']?_0x2b7f94['_emit']('playerror',_0x20964a['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x169f8e||_0x20964a['_loop']?_0x2b7f94['_endTimers'][_0x20964a['_id']]=setTimeout(_0x2b7f94['_ended']['bind'](_0x2b7f94,_0x20964a),_0x1a47c3):(_0x2b7f94['_endTimers'][_0x20964a['_id']]=function(){
_0x2b7f94['_ended'](_0x20964a);
_0x4c61f4['removeEventListener']('ended',_0x2b7f94['_endTimers'][_0x20964a['_id']],!0x1);

},_0x4c61f4['addEventListener']('ended',_0x2b7f94['_endTimers'][_0x20964a['_id']],!0x1));

}catch(_0x4d661d){
_0x2b7f94['_emit']('playerror',_0x20964a['_id'],_0x4d661d);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4c61f4['src']&&(_0x4c61f4['src']=_0x2b7f94['_src'],_0x4c61f4['load']());
_0x2ce549=window&&window['ejecta']||!_0x4c61f4['readyState']&&_0x467319['_navigator']['isCocoonJS'];
if(0x3<=_0x4c61f4['readyState']||_0x2ce549)_0x2eccaa();
else{
_0x2b7f94['_playLock']=!0x0;
var _0x189887=function(){
_0x2eccaa();
_0x4c61f4['removeEventListener'](_0x467319['_canPlayEvent'],_0x189887,!0x1);

};
_0x4c61f4['addEventListener'](_0x467319['_canPlayEvent'],_0x189887,!0x1);
_0x2b7f94['_clearTimer'](_0x20964a['_id']);

}
}return _0x20964a['_id'];

}
},'pause':function(_0x326898,_0x2eb4a2){
var _0x1179be=this;
if('loaded'!==_0x1179be['_state']||_0x1179be['_playLock'])return _0x1179be['_queue']['push']({
'event':'pause','action':function(){
_0x1179be['pause'](_0x326898);

}
}),_0x1179be;
for(var _0x324878=_0x1179be['_getSoundIds'](_0x326898),_0x38e800=0x0;
_0x38e800<_0x324878['length'];
_0x38e800++){
_0x1179be['_clearTimer'](_0x324878[_0x38e800]);
var _0x5857b2=_0x1179be['_soundById'](_0x324878[_0x38e800]);
if(_0x5857b2&&!_0x5857b2['_paused']&&(_0x5857b2['_seek']=_0x1179be['seek'](_0x324878[_0x38e800]),_0x5857b2['_rateSeek']=0x0,_0x5857b2['_paused']=!0x0,_0x1179be['_stopFade'](_0x324878[_0x38e800]),_0x5857b2['_node']))if(_0x1179be['_webAudio']){
if(!_0x5857b2['_node']['bufferSource'])continue;
'undefined'===typeof _0x5857b2['_node']['bufferSource']['stop']?_0x5857b2['_node']['bufferSource']['noteOff'](0x0):_0x5857b2['_node']['bufferSource']['stop'](0x0);
_0x1179be['_cleanBuffer'](_0x5857b2['_node']);

}else(!isNaN(_0x5857b2['_node']['duration'])||Infinity===_0x5857b2['_node']['duration'])&&_0x5857b2['_node']['pause']();
_0x2eb4a2||_0x1179be['_emit']('pause',_0x5857b2?_0x5857b2['_id']:null);

}return _0x1179be;

},'stop':function(_0xa8d650,_0x3e6c78){
var _0x5c75c2=this;
if('loaded'!==_0x5c75c2['_state']||_0x5c75c2['_playLock'])return _0x5c75c2['_queue']['push']({
'event':'stop','action':function(){
_0x5c75c2['stop'](_0xa8d650);

}
}),_0x5c75c2;
for(var _0x1fca1f=_0x5c75c2['_getSoundIds'](_0xa8d650),_0x582985=0x0;
_0x582985<_0x1fca1f['length'];
_0x582985++){
_0x5c75c2['_clearTimer'](_0x1fca1f[_0x582985]);
var _0x2f57de=_0x5c75c2['_soundById'](_0x1fca1f[_0x582985]);
if(_0x2f57de){
_0x2f57de['_seek']=_0x2f57de['_start']||0x0;
_0x2f57de['_rateSeek']=0x0;
_0x2f57de['_paused']=!0x0;
_0x2f57de['_ended']=!0x0;
_0x5c75c2['_stopFade'](_0x1fca1f[_0x582985]);
if(_0x2f57de['_node'])if(_0x5c75c2['_webAudio'])_0x2f57de['_node']['bufferSource']&&('undefined'===typeof _0x2f57de['_node']['bufferSource']['stop']?_0x2f57de['_node']['bufferSource']['noteOff'](0x0):_0x2f57de['_node']['bufferSource']['stop'](0x0),_0x5c75c2['_cleanBuffer'](_0x2f57de['_node']));
else if(!isNaN(_0x2f57de['_node']['duration'])||Infinity===_0x2f57de['_node']['duration'])_0x2f57de['_node']['currentTime']=_0x2f57de['_start']||0x0,_0x2f57de['_node']['pause'](),Infinity===_0x2f57de['_node']['duration']&&_0x5c75c2['_clearSound'](_0x2f57de['_node']);
_0x3e6c78||_0x5c75c2['_emit']('stop',_0x2f57de['_id']);

}
}return _0x5c75c2;

},'mute':function(_0x524f6a,_0x35e761){
var _0xb0e94e=this;
if('loaded'!==_0xb0e94e['_state']||_0xb0e94e['_playLock'])return _0xb0e94e['_queue']['push']({
'event':'mute','action':function(){
_0xb0e94e['mute'](_0x524f6a,_0x35e761);

}
}),_0xb0e94e;
if('undefined'===typeof _0x35e761)if('boolean'===typeof _0x524f6a)_0xb0e94e['_muted']=_0x524f6a;
else return _0xb0e94e['_muted'];
for(var _0x5df458=_0xb0e94e['_getSoundIds'](_0x35e761),_0x5508ff=0x0;
_0x5508ff<_0x5df458['length'];
_0x5508ff++){
var _0x46a7ac=_0xb0e94e['_soundById'](_0x5df458[_0x5508ff]);
_0x46a7ac&&(_0x46a7ac['_muted']=_0x524f6a,_0x46a7ac['_interval']&&_0xb0e94e['_stopFade'](_0x46a7ac['_id']),_0xb0e94e['_webAudio']&&_0x46a7ac['_node']?_0x46a7ac['_node']['gain']['setValueAtTime'](_0x524f6a?0x0:_0x46a7ac['_volume'],_0x467319['ctx']['currentTime']):_0x46a7ac['_node']&&(_0x46a7ac['_node']['muted']=_0x467319['_muted']?!0x0:_0x524f6a),_0xb0e94e['_emit']('mute',_0x46a7ac['_id']));

}return _0xb0e94e;

},'volume':function(){
var _0x1b38fe=this,_0xb89917=arguments,_0x5c4bca,_0x52a5ac;
if(0x0===_0xb89917['length'])return _0x1b38fe['_volume'];
0x1===_0xb89917['length']||0x2===_0xb89917['length']&&'undefined'===typeof _0xb89917[0x1]?0x0<=_0x1b38fe['_getSoundIds']()['indexOf'](_0xb89917[0x0])?_0x52a5ac=parseInt(_0xb89917[0x0],0xa):_0x5c4bca=parseFloat(_0xb89917[0x0]):0x2<=_0xb89917['length']&&(_0x5c4bca=parseFloat(_0xb89917[0x0]),_0x52a5ac=parseInt(_0xb89917[0x1],0xa));
var _0x41f7fb;
if('undefined'!==typeof _0x5c4bca&&0x0<=_0x5c4bca&&0x1>=_0x5c4bca){
if('loaded'!==_0x1b38fe['_state']||_0x1b38fe['_playLock'])return _0x1b38fe['_queue']['push']({
'event':'volume','action':function(){
_0x1b38fe['volume']['apply'](_0x1b38fe,_0xb89917);

}
}),_0x1b38fe;
'undefined'===typeof _0x52a5ac&&(_0x1b38fe['_volume']=_0x5c4bca);
_0x52a5ac=_0x1b38fe['_getSoundIds'](_0x52a5ac);
for(var _0x35fca8=0x0;
_0x35fca8<_0x52a5ac['length'];
_0x35fca8++)if(_0x41f7fb=_0x1b38fe['_soundById'](_0x52a5ac[_0x35fca8]))_0x41f7fb['_volume']=_0x5c4bca,_0xb89917[0x2]||_0x1b38fe['_stopFade'](_0x52a5ac[_0x35fca8]),_0x1b38fe['_webAudio']&&_0x41f7fb['_node']&&!_0x41f7fb['_muted']?_0x41f7fb['_node']['gain']['setValueAtTime'](_0x5c4bca,_0x467319['ctx']['currentTime']):_0x41f7fb['_node']&&!_0x41f7fb['_muted']&&(_0x41f7fb['_node']['volume']=_0x5c4bca*_0x467319['volume']()),_0x1b38fe['_emit']('volume',_0x41f7fb['_id']);

}else return(_0x41f7fb=_0x52a5ac?_0x1b38fe['_soundById'](_0x52a5ac):_0x1b38fe['_sounds'][0x0])?_0x41f7fb['_volume']:0x0;
return _0x1b38fe;

},'fade':function(_0x41055a,_0x233032,_0x10c891,_0x4b9b83){
var _0x508701=this;
if('loaded'!==_0x508701['_state']||_0x508701['_playLock'])return _0x508701['_queue']['push']({
'event':'fade','action':function(){
_0x508701['fade'](_0x41055a,_0x233032,_0x10c891,_0x4b9b83);

}
}),_0x508701;
_0x41055a=Math['min'](Math['max'](0x0,parseFloat(_0x41055a)),0x1);
_0x233032=Math['min'](Math['max'](0x0,parseFloat(_0x233032)),0x1);
_0x10c891=parseFloat(_0x10c891);
_0x508701['volume'](_0x41055a,_0x4b9b83);
for(var _0x59c08b=_0x508701['_getSoundIds'](_0x4b9b83),_0x384e90=0x0;
_0x384e90<_0x59c08b['length'];
_0x384e90++){
var _0x493cb7=_0x508701['_soundById'](_0x59c08b[_0x384e90]);
if(_0x493cb7){
_0x4b9b83||_0x508701['_stopFade'](_0x59c08b[_0x384e90]);
if(_0x508701['_webAudio']&&!_0x493cb7['_muted']){
var _0x1f08ca=_0x467319['ctx']['currentTime'],_0x3d0e88=_0x1f08ca+_0x10c891/0x3e8;
_0x493cb7['_volume']=_0x41055a;
_0x493cb7['_node']['gain']['setValueAtTime'](_0x41055a,_0x1f08ca);
_0x493cb7['_node']['gain']['linearRampToValueAtTime'](_0x233032,_0x3d0e88);

}_0x508701['_startFadeInterval'](_0x493cb7,_0x41055a,_0x233032,_0x10c891,_0x59c08b[_0x384e90],'undefined'===typeof _0x4b9b83);

}
}return _0x508701;

},'_startFadeInterval':function(_0x44f911,_0x4f343f,_0x24c852,_0x179614,_0x570f67,_0x52a519){
var _0x2788dd=this,_0x122bdc=_0x4f343f,_0x33d996=_0x24c852-_0x4f343f;
_0x570f67=Math['abs'](_0x33d996/0.01);
_0x570f67=Math['max'](0x4,0x0<_0x570f67?_0x179614/_0x570f67:_0x179614);
var _0x187730=Date['now']();
_0x44f911['_fadeTo']=_0x24c852;
_0x44f911['_interval']=setInterval(function(){
var _0x2470a8=(Date['now']()-_0x187730)/_0x179614;
_0x187730=Date['now']();
_0x122bdc+=_0x33d996*_0x2470a8;
_0x122bdc=0x0>_0x33d996?Math['max'](_0x24c852,_0x122bdc):Math['min'](_0x24c852,_0x122bdc);
_0x122bdc=Math['round'](0x64*_0x122bdc)/0x64;
_0x2788dd['_webAudio']?_0x44f911['_volume']=_0x122bdc:_0x2788dd['volume'](_0x122bdc,_0x44f911['_id'],!0x0);
_0x52a519&&(_0x2788dd['_volume']=_0x122bdc);
if(_0x24c852<_0x4f343f&&_0x122bdc<=_0x24c852||_0x24c852>_0x4f343f&&_0x122bdc>=_0x24c852)clearInterval(_0x44f911['_interval']),_0x44f911['_interval']=null,_0x44f911['_fadeTo']=null,_0x2788dd['volume'](_0x24c852,_0x44f911['_id']),_0x2788dd['_emit']('fade',_0x44f911['_id']);

},_0x570f67);

},'_stopFade':function(_0xb74528){
var _0x4f4280=this['_soundById'](_0xb74528);
_0x4f4280&&_0x4f4280['_interval']&&(this['_webAudio']&&_0x4f4280['_node']['gain']['cancelScheduledValues'](_0x467319['ctx']['currentTime']),clearInterval(_0x4f4280['_interval']),_0x4f4280['_interval']=null,this['volume'](_0x4f4280['_fadeTo'],_0xb74528),_0x4f4280['_fadeTo']=null,this['_emit']('fade',_0xb74528));
return this;

},'loop':function(){
var _0x3123dd=arguments,_0x37c2f5,_0x39d9e9;
if(0x0===_0x3123dd['length'])return this['_loop'];
if(0x1===_0x3123dd['length'])if('boolean'===typeof _0x3123dd[0x0])this['_loop']=_0x37c2f5=_0x3123dd[0x0];
else return(_0x3123dd=this['_soundById'](parseInt(_0x3123dd[0x0],0xa)))?_0x3123dd['_loop']:!0x1;
else 0x2===_0x3123dd['length']&&(_0x37c2f5=_0x3123dd[0x0],_0x39d9e9=parseInt(_0x3123dd[0x1],0xa));
_0x39d9e9=this['_getSoundIds'](_0x39d9e9);
for(var _0x13b7fc=0x0;
_0x13b7fc<_0x39d9e9['length'];
_0x13b7fc++)if(_0x3123dd=this['_soundById'](_0x39d9e9[_0x13b7fc]))if(_0x3123dd['_loop']=_0x37c2f5,this['_webAudio']&&_0x3123dd['_node']&&_0x3123dd['_node']['bufferSource']&&(_0x3123dd['_node']['bufferSource']['loop']=_0x37c2f5))_0x3123dd['_node']['bufferSource']['loopStart']=_0x3123dd['_start']||0x0,_0x3123dd['_node']['bufferSource']['loopEnd']=_0x3123dd['_stop'];
return this;

},'rate':function(){
var _0x1e6752=this,_0x2c5da3=arguments,_0x547289,_0x496c04;
0x0===_0x2c5da3['length']?_0x496c04=_0x1e6752['_sounds'][0x0]['_id']:0x1===_0x2c5da3['length']?0x0<=_0x1e6752['_getSoundIds']()['indexOf'](_0x2c5da3[0x0])?_0x496c04=parseInt(_0x2c5da3[0x0],0xa):_0x547289=parseFloat(_0x2c5da3[0x0]):0x2===_0x2c5da3['length']&&(_0x547289=parseFloat(_0x2c5da3[0x0]),_0x496c04=parseInt(_0x2c5da3[0x1],0xa));
var _0x5275a1;
if('number'===typeof _0x547289){
if('loaded'!==_0x1e6752['_state']||_0x1e6752['_playLock'])return _0x1e6752['_queue']['push']({
'event':'rate','action':function(){
_0x1e6752['rate']['apply'](_0x1e6752,_0x2c5da3);

}
}),_0x1e6752;
'undefined'===typeof _0x496c04&&(_0x1e6752['_rate']=_0x547289);
_0x496c04=_0x1e6752['_getSoundIds'](_0x496c04);
for(var _0x35a95f=0x0;
_0x35a95f<_0x496c04['length'];
_0x35a95f++)if(_0x5275a1=_0x1e6752['_soundById'](_0x496c04[_0x35a95f])){
_0x1e6752['playing'](_0x496c04[_0x35a95f])&&(_0x5275a1['_rateSeek']=_0x1e6752['seek'](_0x496c04[_0x35a95f]),_0x5275a1['_playStart']=_0x1e6752['_webAudio']?_0x467319['ctx']['currentTime']:_0x5275a1['_playStart']);
_0x5275a1['_rate']=_0x547289;
_0x1e6752['_webAudio']&&_0x5275a1['_node']&&_0x5275a1['_node']['bufferSource']?_0x5275a1['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x547289,_0x467319['ctx']['currentTime']):_0x5275a1['_node']&&(_0x5275a1['_node']['playbackRate']=_0x547289);
var _0x16f144=_0x1e6752['seek'](_0x496c04[_0x35a95f]),_0x16f144=0x3e8*((_0x1e6752['_sprite'][_0x5275a1['_sprite']][0x0]+_0x1e6752['_sprite'][_0x5275a1['_sprite']][0x1])/0x3e8-_0x16f144)/Math['abs'](_0x5275a1['_rate']);
if(_0x1e6752['_endTimers'][_0x496c04[_0x35a95f]]||!_0x5275a1['_paused'])_0x1e6752['_clearTimer'](_0x496c04[_0x35a95f]),_0x1e6752['_endTimers'][_0x496c04[_0x35a95f]]=setTimeout(_0x1e6752['_ended']['bind'](_0x1e6752,_0x5275a1),_0x16f144);
_0x1e6752['_emit']('rate',_0x5275a1['_id']);

}
}else return(_0x5275a1=_0x1e6752['_soundById'](_0x496c04))?_0x5275a1['_rate']:_0x1e6752['_rate'];
return _0x1e6752;

},'seek':function(){
var _0x149abc=this,_0xc0acf1=arguments,_0x37a727,_0x24fd73;
0x0===_0xc0acf1['length']?_0x24fd73=_0x149abc['_sounds'][0x0]['_id']:0x1===_0xc0acf1['length']?0x0<=_0x149abc['_getSoundIds']()['indexOf'](_0xc0acf1[0x0])?_0x24fd73=parseInt(_0xc0acf1[0x0],0xa):_0x149abc['_sounds']['length']&&(_0x24fd73=_0x149abc['_sounds'][0x0]['_id'],_0x37a727=parseFloat(_0xc0acf1[0x0])):0x2===_0xc0acf1['length']&&(_0x37a727=parseFloat(_0xc0acf1[0x0]),_0x24fd73=parseInt(_0xc0acf1[0x1],0xa));
if('undefined'===typeof _0x24fd73)return _0x149abc;
if('loaded'!==_0x149abc['_state']||_0x149abc['_playLock'])return _0x149abc['_queue']['push']({
'event':'seek','action':function(){
_0x149abc['seek']['apply'](_0x149abc,_0xc0acf1);

}
}),_0x149abc;
var _0x51c52c=_0x149abc['_soundById'](_0x24fd73);
if(_0x51c52c)if('number'===typeof _0x37a727&&0x0<=_0x37a727){
var _0x2861e4=_0x149abc['playing'](_0x24fd73);
_0x2861e4&&_0x149abc['pause'](_0x24fd73,!0x0);
_0x51c52c['_seek']=_0x37a727;
_0x51c52c['_ended']=!0x1;
_0x149abc['_clearTimer'](_0x24fd73);
!_0x149abc['_webAudio']&&_0x51c52c['_node']&&!isNaN(_0x51c52c['_node']['duration'])&&(_0x51c52c['_node']['currentTime']=_0x37a727);
var _0x43fd44=function(){
_0x149abc['_emit']('seek',_0x24fd73);
_0x2861e4&&_0x149abc['play'](_0x24fd73,!0x0);

};
if(_0x2861e4&&!_0x149abc['_webAudio']){
var _0x180d37=function(){
_0x149abc['_playLock']?setTimeout(_0x180d37,0x0):_0x43fd44();

};
setTimeout(_0x180d37,0x0);

}else _0x43fd44();

}else return _0x149abc['_webAudio']?(_0x37a727=_0x149abc['playing'](_0x24fd73)?_0x467319['ctx']['currentTime']-_0x51c52c['_playStart']:0x0,_0x51c52c['_seek']+((_0x51c52c['_rateSeek']?_0x51c52c['_rateSeek']-_0x51c52c['_seek']:0x0)+_0x37a727*Math['abs'](_0x51c52c['_rate']))):_0x51c52c['_node']['currentTime'];
return _0x149abc;

},'playing':function(_0x1c406d){
if('number'===typeof _0x1c406d)return(_0x1c406d=this['_soundById'](_0x1c406d))?!_0x1c406d['_paused']:!0x1;
for(_0x1c406d=0x0;
_0x1c406d<this['_sounds']['length'];
_0x1c406d++)if(!this['_sounds'][_0x1c406d]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x3fec60){
var _0x4acbdf=this['_duration'];
(_0x3fec60=this['_soundById'](_0x3fec60))&&(_0x4acbdf=this['_sprite'][_0x3fec60['_sprite']][0x1]/0x3e8);
return _0x4acbdf;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x260c5c=this['_sounds'],_0x58d65b=0x0;
_0x58d65b<_0x260c5c['length'];
_0x58d65b++)_0x260c5c[_0x58d65b]['_paused']||this['stop'](_0x260c5c[_0x58d65b]['_id']),this['_webAudio']||(this['_clearSound'](_0x260c5c[_0x58d65b]['_node']),_0x260c5c[_0x58d65b]['_node']['removeEventListener']('error',_0x260c5c[_0x58d65b]['_errorFn'],!0x1),_0x260c5c[_0x58d65b]['_node']['removeEventListener'](_0x467319['_canPlayEvent'],_0x260c5c[_0x58d65b]['_loadFn'],!0x1),_0x467319['_releaseHtml5Audio'](_0x260c5c[_0x58d65b]['_node'])),delete _0x260c5c[_0x58d65b]['_node'],this['_clearTimer'](_0x260c5c[_0x58d65b]['_id']);
_0x58d65b=_0x467319['_howls']['indexOf'](this);
0x0<=_0x58d65b&&_0x467319['_howls']['splice'](_0x58d65b,0x1);
_0x260c5c=!0x0;
for(_0x58d65b=0x0;
_0x58d65b<_0x467319['_howls']['length'];
_0x58d65b++)if(_0x467319['_howls'][_0x58d65b]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x467319['_howls'][_0x58d65b]['_src'])){
_0x260c5c=!0x1;
break;

}_0x22c137&&_0x260c5c&&delete _0x22c137[this['_src']];
_0x467319['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x43223e,_0x5d067a,_0x18cb18,_0xb7e24){
_0x43223e=this['_on'+_0x43223e];
'function'===typeof _0x5d067a&&_0x43223e['push'](_0xb7e24?{
'id':_0x18cb18,'fn':_0x5d067a,'once':_0xb7e24
}:{
'id':_0x18cb18,'fn':_0x5d067a
});
return this;

},'off':function(_0x5f0780,_0x1adb79,_0x2f0345){
var _0x438221=this['_on'+_0x5f0780],_0x3c3cbf=0x0;
'number'===typeof _0x1adb79&&(_0x2f0345=_0x1adb79,_0x1adb79=null);
if(_0x1adb79||_0x2f0345)for(_0x3c3cbf=0x0;
_0x3c3cbf<_0x438221['length'];
_0x3c3cbf++){
if(_0x5f0780=_0x2f0345===_0x438221[_0x3c3cbf]['id'],_0x1adb79===_0x438221[_0x3c3cbf]['fn']&&_0x5f0780||!_0x1adb79&&_0x5f0780){
_0x438221['splice'](_0x3c3cbf,0x1);
break;

}
}else if(_0x5f0780)this['_on'+_0x5f0780]=[];
else{
_0x1adb79=Object['keys'](this);
for(_0x3c3cbf=0x0;
_0x3c3cbf<_0x1adb79['length'];
_0x3c3cbf++)0x0===_0x1adb79[_0x3c3cbf]['indexOf']('_on')&&Array['isArray'](this[_0x1adb79[_0x3c3cbf]])&&(this[_0x1adb79[_0x3c3cbf]]=[]);

}return this;

},'once':function(_0x54e688,_0x3c5801,_0x2b116f){
this['on'](_0x54e688,_0x3c5801,_0x2b116f,0x1);
return this;

},'_emit':function(_0x42b618,_0xee8862,_0x46c529){
for(var _0x5b247b=this['_on'+_0x42b618],_0x756a9c=_0x5b247b['length']-0x1;
0x0<=_0x756a9c;
_0x756a9c--)if(!_0x5b247b[_0x756a9c]['id']||_0x5b247b[_0x756a9c]['id']===_0xee8862||'load'===_0x42b618)setTimeout(function(_0x11e073){
_0x11e073['call'](this,_0xee8862,_0x46c529);

}['bind'](this,_0x5b247b[_0x756a9c]['fn']),0x0),_0x5b247b[_0x756a9c]['once']&&this['off'](_0x42b618,_0x5b247b[_0x756a9c]['fn'],_0x5b247b[_0x756a9c]['id']);
this['_loadQueue'](_0x42b618);
return this;

},'_loadQueue':function(_0x11303e){
if(0x0<this['_queue']['length']){
var _0xa22dce=this['_queue'][0x0];
_0xa22dce['event']===_0x11303e&&(this['_queue']['shift'](),this['_loadQueue']());
_0x11303e||_0xa22dce['action']();

}return this;

},'_ended':function(_0x33eca6){
var _0x1d44a3=_0x33eca6['_sprite'];
if(!this['_webAudio']&&_0x33eca6['_node']&&!_0x33eca6['_node']['paused']&&!_0x33eca6['_node']['ended']&&_0x33eca6['_node']['currentTime']<_0x33eca6['_stop'])return setTimeout(this['_ended']['bind'](this,_0x33eca6),0x64),this;
_0x1d44a3=!(!_0x33eca6['_loop']&&!this['_sprite'][_0x1d44a3][0x2]);
this['_emit']('end',_0x33eca6['_id']);
!this['_webAudio']&&_0x1d44a3&&this['stop'](_0x33eca6['_id'],!0x0)['play'](_0x33eca6['_id']);
if(this['_webAudio']&&_0x1d44a3){
this['_emit']('play',_0x33eca6['_id']);
_0x33eca6['_seek']=_0x33eca6['_start']||0x0;
_0x33eca6['_rateSeek']=0x0;
_0x33eca6['_playStart']=_0x467319['ctx']['currentTime'];
var _0x27719e=0x3e8*(_0x33eca6['_stop']-_0x33eca6['_start'])/Math['abs'](_0x33eca6['_rate']);
this['_endTimers'][_0x33eca6['_id']]=setTimeout(this['_ended']['bind'](this,_0x33eca6),_0x27719e);

}this['_webAudio']&&!_0x1d44a3&&(_0x33eca6['_paused']=!0x0,_0x33eca6['_ended']=!0x0,_0x33eca6['_seek']=_0x33eca6['_start']||0x0,_0x33eca6['_rateSeek']=0x0,this['_clearTimer'](_0x33eca6['_id']),this['_cleanBuffer'](_0x33eca6['_node']),_0x467319['_autoSuspend']());
!this['_webAudio']&&!_0x1d44a3&&this['stop'](_0x33eca6['_id'],!0x0);
return this;

},'_clearTimer':function(_0x52eca0){
if(this['_endTimers'][_0x52eca0]){
if('function'!==typeof this['_endTimers'][_0x52eca0])clearTimeout(this['_endTimers'][_0x52eca0]);
else{
var _0x46f368=this['_soundById'](_0x52eca0);
_0x46f368&&_0x46f368['_node']&&_0x46f368['_node']['removeEventListener']('ended',this['_endTimers'][_0x52eca0],!0x1);

}delete this['_endTimers'][_0x52eca0];

}return this;

},'_soundById':function(_0x15e77a){
for(var _0xe8fce4=0x0;
_0xe8fce4<this['_sounds']['length'];
_0xe8fce4++)if(_0x15e77a===this['_sounds'][_0xe8fce4]['_id'])return this['_sounds'][_0xe8fce4];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x45af95=0x0;
_0x45af95<this['_sounds']['length'];
_0x45af95++)if(this['_sounds'][_0x45af95]['_ended'])return this['_sounds'][_0x45af95]['reset']();
return new _0x1878a0(this);

},'_drain':function(){
var _0x3efa4d=this['_pool'],_0x525410=0x0,_0x96c133=0x0;
if(!(this['_sounds']['length']<_0x3efa4d)){
for(_0x96c133=0x0;
_0x96c133<this['_sounds']['length'];
_0x96c133++)this['_sounds'][_0x96c133]['_ended']&&_0x525410++;
for(_0x96c133=this['_sounds']['length']-0x1;
0x0<=_0x96c133&&!(_0x525410<=_0x3efa4d);
_0x96c133--)this['_sounds'][_0x96c133]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x96c133]['_node']&&this['_sounds'][_0x96c133]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x96c133,0x1),_0x525410--);

}
},'_getSoundIds':function(_0xc2a084){
if('undefined'===typeof _0xc2a084){
_0xc2a084=[];
for(var _0xcbb06c=0x0;
_0xcbb06c<this['_sounds']['length'];
_0xcbb06c++)_0xc2a084['push'](this['_sounds'][_0xcbb06c]['_id']);
return _0xc2a084;

}return[_0xc2a084];

},'_refreshBuffer':function(_0x5d112d){
_0x5d112d['_node']['bufferSource']=_0x467319['ctx']['createBufferSource']();
_0x5d112d['_node']['bufferSource']['buffer']=_0x22c137[this['_src']];
_0x5d112d['_panner']?_0x5d112d['_node']['bufferSource']['connect'](_0x5d112d['_panner']):_0x5d112d['_node']['bufferSource']['connect'](_0x5d112d['_node']);
if(_0x5d112d['_node']['bufferSource']['loop']=_0x5d112d['_loop'])_0x5d112d['_node']['bufferSource']['loopStart']=_0x5d112d['_start']||0x0,_0x5d112d['_node']['bufferSource']['loopEnd']=_0x5d112d['_stop']||0x0;
_0x5d112d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5d112d['_rate'],_0x467319['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x2da925){
var _0xa6787c=_0x467319['_navigator']&&0x0<=_0x467319['_navigator']['vendor']['indexOf']('Apple');
if(_0x467319['_scratchBuffer']&&_0x2da925['bufferSource']&&(_0x2da925['bufferSource']['onended']=null,_0x2da925['bufferSource']['disconnect'](0x0),_0xa6787c))try{
_0x2da925['bufferSource']['buffer']=_0x467319['_scratchBuffer'];

}catch(_0x18505f){

}_0x2da925['bufferSource']=null;
return this;

},'_clearSound':function(_0x884bdf){
/MSIE |Trident\//['test'](_0x467319['_navigator']&&_0x467319['_navigator']['userAgent'])||(_0x884bdf['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x1878a0=function(_0x2a716a){
this['_parent']=_0x2a716a;
this['init']();

};
_0x1878a0['prototype']={
'init':function(){
var _0x4c1c75=this['_parent'];
this['_muted']=_0x4c1c75['_muted'];
this['_loop']=_0x4c1c75['_loop'];
this['_volume']=_0x4c1c75['_volume'];
this['_rate']=_0x4c1c75['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x467319['_counter'];
_0x4c1c75['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x37ca89=this['_parent'],_0x56e4c2=_0x467319['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x37ca89['_webAudio']?(this['_node']='undefined'===typeof _0x467319['ctx']['createGain']?_0x467319['ctx']['createGainNode']():_0x467319['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x56e4c2,_0x467319['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x467319['masterGain'])):_0x467319['noAudio']||(this['_node']=_0x467319['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x467319['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x37ca89['_src'],this['_node']['preload']=!0x0===_0x37ca89['_preload']?'auto':_0x37ca89['_preload'],this['_node']['volume']=_0x56e4c2*_0x467319['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x27afe3=this['_parent'];
this['_muted']=_0x27afe3['_muted'];
this['_loop']=_0x27afe3['_loop'];
this['_volume']=_0x27afe3['_volume'];
this['_rate']=_0x27afe3['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x467319['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x112b12=this['_parent'];
_0x112b12['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x112b12['_sprite'])['length']&&(_0x112b12['_sprite']={
'__default':[0x0,0x3e8*_0x112b12['_duration']]
});
'loaded'!==_0x112b12['_state']&&(_0x112b12['_state']='loaded',_0x112b12['_emit']('load'),_0x112b12['_loadQueue']());
this['_node']['removeEventListener'](_0x467319['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x22c137={

},_0x3b8dc8=function(_0xa23d78,_0x242856){
var _0x5693ea=function(){
_0x242856['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x47c7e=function(_0x49a881){
_0x49a881&&0x0<_0x242856['_sounds']['length']?(_0x22c137[_0x242856['_src']]=_0x49a881,_0x28f8b1(_0x242856,_0x49a881)):_0x5693ea();

};
'undefined'!==typeof Promise&&0x1===_0x467319['ctx']['decodeAudioData']['length']?_0x467319['ctx']['decodeAudioData'](_0xa23d78)['then'](_0x47c7e)['catch'](_0x5693ea):_0x467319['ctx']['decodeAudioData'](_0xa23d78,_0x47c7e,_0x5693ea);

},_0x28f8b1=function(_0xec3035,_0x27fe05){
_0x27fe05&&!_0xec3035['_duration']&&(_0xec3035['_duration']=_0x27fe05['duration']);
0x0===Object['keys'](_0xec3035['_sprite'])['length']&&(_0xec3035['_sprite']={
'__default':[0x0,0x3e8*_0xec3035['_duration']]
});
'loaded'!==_0xec3035['_state']&&(_0xec3035['_state']='loaded',_0xec3035['_emit']('load'),_0xec3035['_loadQueue']());

},_0x347dd4=function(){
if(_0x467319['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x467319['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x467319['ctx']=new webkitAudioContext():_0x467319['usingWebAudio']=!0x1;

}catch(_0x19f8bc){
_0x467319['usingWebAudio']=!0x1;

}_0x467319['ctx']||(_0x467319['usingWebAudio']=!0x1);
var _0x5542c0=/iP(hone|od|ad)/['test'](_0x467319['_navigator']&&_0x467319['_navigator']['platform']),_0x3c9d2f=_0x467319['_navigator']&&_0x467319['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x3c9d2f=_0x3c9d2f?parseInt(_0x3c9d2f[0x1],0xa):null;
_0x5542c0&&_0x3c9d2f&&0x9>_0x3c9d2f&&(_0x5542c0=/safari/['test'](_0x467319['_navigator']&&_0x467319['_navigator']['userAgent']['toLowerCase']()),_0x467319['_navigator']&&!_0x5542c0&&(_0x467319['usingWebAudio']=!0x1));
_0x467319['usingWebAudio']&&(_0x467319['masterGain']='undefined'===typeof _0x467319['ctx']['createGain']?_0x467319['ctx']['createGainNode']():_0x467319['ctx']['createGain'](),_0x467319['masterGain']['gain']['setValueAtTime'](_0x467319['_muted']?0x0:_0x467319['_volume'],_0x467319['ctx']['currentTime']),_0x467319['masterGain']['connect'](_0x467319['ctx']['destination']));
_0x467319['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x467319,'Howl':_0x398dfd
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x467319,exports['Howl']=_0x398dfd);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x3bb3f7,global['Howler']=_0x467319,global['Howl']=_0x398dfd,global['Sound']=_0x1878a0):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x3bb3f7,window['Howler']=_0x467319,window['Howl']=_0x398dfd,window['Sound']=_0x1878a0);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x2d0347){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x258295=this['_howls']['length']-0x1;
0x0<=_0x258295;
_0x258295--)this['_howls'][_0x258295]['stereo'](_0x2d0347);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x5d5690,_0x2b0016,_0x42fa58){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x2b0016='number'!==typeof _0x2b0016?this['_pos'][0x1]:_0x2b0016;
_0x42fa58='number'!==typeof _0x42fa58?this['_pos'][0x2]:_0x42fa58;
if('number'===typeof _0x5d5690)this['_pos']=[_0x5d5690,_0x2b0016,_0x42fa58],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x4918ee,_0x5aa502,_0x46eaa7,_0x3cd9d0,_0x4366e7,_0x1557d5){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x3c5e3a=this['_orientation'];
_0x5aa502='number'!==typeof _0x5aa502?_0x3c5e3a[0x1]:_0x5aa502;
_0x46eaa7='number'!==typeof _0x46eaa7?_0x3c5e3a[0x2]:_0x46eaa7;
_0x3cd9d0='number'!==typeof _0x3cd9d0?_0x3c5e3a[0x3]:_0x3cd9d0;
_0x4366e7='number'!==typeof _0x4366e7?_0x3c5e3a[0x4]:_0x4366e7;
_0x1557d5='number'!==typeof _0x1557d5?_0x3c5e3a[0x5]:_0x1557d5;
if('number'===typeof _0x4918ee)this['_orientation']=[_0x4918ee,_0x5aa502,_0x46eaa7,_0x3cd9d0,_0x4366e7,_0x1557d5],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x4918ee,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x5aa502,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x46eaa7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x3cd9d0,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4366e7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x1557d5,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x4918ee,_0x5aa502,_0x46eaa7,_0x3cd9d0,_0x4366e7,_0x1557d5);
else return _0x3c5e3a;
return this;

};
var _0x5e182e=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x53fdc3){
this['_orientation']=_0x53fdc3['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x53fdc3['stereo']||null;
this['_pos']=_0x53fdc3['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x53fdc3['coneInnerAngle']?_0x53fdc3['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x53fdc3['coneOuterAngle']?_0x53fdc3['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x53fdc3['coneOuterGain']?_0x53fdc3['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x53fdc3['distanceModel']?_0x53fdc3['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x53fdc3['maxDistance']?_0x53fdc3['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x53fdc3['panningModel']?_0x53fdc3['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x53fdc3['refDistance']?_0x53fdc3['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x53fdc3['rolloffFactor']?_0x53fdc3['rolloffFactor']:0x1
};
this['_onstereo']=_0x53fdc3['onstereo']?[{
'fn':_0x53fdc3['onstereo']
}]:[];
this['_onpos']=_0x53fdc3['onpos']?[{
'fn':_0x53fdc3['onpos']
}]:[];
this['_onorientation']=_0x53fdc3['onorientation']?[{
'fn':_0x53fdc3['onorientation']
}]:[];
return _0x5e182e['call'](this,_0x53fdc3);

};
Howl['prototype']['stereo']=function(_0x305098,_0x28fb78){
var _0x5231af=this;
if(!_0x5231af['_webAudio'])return _0x5231af;
if('loaded'!==_0x5231af['_state'])return _0x5231af['_queue']['push']({
'event':'stereo','action':function(){
_0x5231af['stereo'](_0x305098,_0x28fb78);

}
}),_0x5231af;
var _0x47fb7f='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x28fb78)if('number'===typeof _0x305098)_0x5231af['_stereo']=_0x305098,_0x5231af['_pos']=[_0x305098,0x0,0x0];
else return _0x5231af['_stereo'];
for(var _0x4b65d2=_0x5231af['_getSoundIds'](_0x28fb78),_0x392abc=0x0;
_0x392abc<_0x4b65d2['length'];
_0x392abc++){
var _0x1c67ed=_0x5231af['_soundById'](_0x4b65d2[_0x392abc]);
if(_0x1c67ed)if('number'===typeof _0x305098)_0x1c67ed['_stereo']=_0x305098,_0x1c67ed['_pos']=[_0x305098,0x0,0x0],_0x1c67ed['_node']&&(_0x1c67ed['_pannerAttr']['panningModel']='equalpower',(!_0x1c67ed['_panner']||!_0x1c67ed['_panner']['pan'])&&_0x564a35(_0x1c67ed,_0x47fb7f),'spatial'===_0x47fb7f?'undefined'!==typeof _0x1c67ed['_panner']['positionX']?(_0x1c67ed['_panner']['positionX']['setValueAtTime'](_0x305098,Howler['ctx']['currentTime']),_0x1c67ed['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x1c67ed['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x1c67ed['_panner']['setPosition'](_0x305098,0x0,0x0):_0x1c67ed['_panner']['pan']['setValueAtTime'](_0x305098,Howler['ctx']['currentTime'])),_0x5231af['_emit']('stereo',_0x1c67ed['_id']);
else return _0x1c67ed['_stereo'];

}return _0x5231af;

};
Howl['prototype']['pos']=function(_0x2864b8,_0x5dc5d3,_0x262f1c,_0x26e3f1){
var _0x15a288=this;
if(!_0x15a288['_webAudio'])return _0x15a288;
if('loaded'!==_0x15a288['_state'])return _0x15a288['_queue']['push']({
'event':'pos','action':function(){
_0x15a288['pos'](_0x2864b8,_0x5dc5d3,_0x262f1c,_0x26e3f1);

}
}),_0x15a288;
_0x5dc5d3='number'!==typeof _0x5dc5d3?0x0:_0x5dc5d3;
_0x262f1c='number'!==typeof _0x262f1c?-0.5:_0x262f1c;
if('undefined'===typeof _0x26e3f1)if('number'===typeof _0x2864b8)_0x15a288['_pos']=[_0x2864b8,_0x5dc5d3,_0x262f1c];
else return _0x15a288['_pos'];
for(var _0x419c29=_0x15a288['_getSoundIds'](_0x26e3f1),_0x226da1=0x0;
_0x226da1<_0x419c29['length'];
_0x226da1++){
var _0x1fba35=_0x15a288['_soundById'](_0x419c29[_0x226da1]);
if(_0x1fba35)if('number'===typeof _0x2864b8)_0x1fba35['_pos']=[_0x2864b8,_0x5dc5d3,_0x262f1c],_0x1fba35['_node']&&((!_0x1fba35['_panner']||_0x1fba35['_panner']['pan'])&&_0x564a35(_0x1fba35,'spatial'),'undefined'!==typeof _0x1fba35['_panner']['positionX']?(_0x1fba35['_panner']['positionX']['setValueAtTime'](_0x2864b8,Howler['ctx']['currentTime']),_0x1fba35['_panner']['positionY']['setValueAtTime'](_0x5dc5d3,Howler['ctx']['currentTime']),_0x1fba35['_panner']['positionZ']['setValueAtTime'](_0x262f1c,Howler['ctx']['currentTime'])):_0x1fba35['_panner']['setPosition'](_0x2864b8,_0x5dc5d3,_0x262f1c)),_0x15a288['_emit']('pos',_0x1fba35['_id']);
else return _0x1fba35['_pos'];

}return _0x15a288;

};
Howl['prototype']['orientation']=function(_0x2d9080,_0x5349a6,_0x4838cd,_0x27ec57){
var _0x2efe02=this;
if(!_0x2efe02['_webAudio'])return _0x2efe02;
if('loaded'!==_0x2efe02['_state'])return _0x2efe02['_queue']['push']({
'event':'orientation','action':function(){
_0x2efe02['orientation'](_0x2d9080,_0x5349a6,_0x4838cd,_0x27ec57);

}
}),_0x2efe02;
_0x5349a6='number'!==typeof _0x5349a6?_0x2efe02['_orientation'][0x1]:_0x5349a6;
_0x4838cd='number'!==typeof _0x4838cd?_0x2efe02['_orientation'][0x2]:_0x4838cd;
if('undefined'===typeof _0x27ec57)if('number'===typeof _0x2d9080)_0x2efe02['_orientation']=[_0x2d9080,_0x5349a6,_0x4838cd];
else return _0x2efe02['_orientation'];
for(var _0x2466e7=_0x2efe02['_getSoundIds'](_0x27ec57),_0x22c7ea=0x0;
_0x22c7ea<_0x2466e7['length'];
_0x22c7ea++){
var _0x3cde55=_0x2efe02['_soundById'](_0x2466e7[_0x22c7ea]);
if(_0x3cde55)if('number'===typeof _0x2d9080)_0x3cde55['_orientation']=[_0x2d9080,_0x5349a6,_0x4838cd],_0x3cde55['_node']&&(_0x3cde55['_panner']||(_0x3cde55['_pos']||(_0x3cde55['_pos']=_0x2efe02['_pos']||[0x0,0x0,-0.5]),_0x564a35(_0x3cde55,'spatial')),'undefined'!==typeof _0x3cde55['_panner']['orientationX']?(_0x3cde55['_panner']['orientationX']['setValueAtTime'](_0x2d9080,Howler['ctx']['currentTime']),_0x3cde55['_panner']['orientationY']['setValueAtTime'](_0x5349a6,Howler['ctx']['currentTime']),_0x3cde55['_panner']['orientationZ']['setValueAtTime'](_0x4838cd,Howler['ctx']['currentTime'])):_0x3cde55['_panner']['setOrientation'](_0x2d9080,_0x5349a6,_0x4838cd)),_0x2efe02['_emit']('orientation',_0x3cde55['_id']);
else return _0x3cde55['_orientation'];

}return _0x2efe02;

};
Howl['prototype']['pannerAttr']=function(){
var _0x4adf57=arguments,_0x42d3ed,_0x565190;
if(!this['_webAudio'])return this;
if(0x0===_0x4adf57['length'])return this['_pannerAttr'];
if(0x1===_0x4adf57['length'])if('object'===typeof _0x4adf57[0x0])_0x42d3ed=_0x4adf57[0x0],'undefined'===typeof _0x565190&&(_0x42d3ed['pannerAttr']||(_0x42d3ed['pannerAttr']={
'coneInnerAngle':_0x42d3ed['coneInnerAngle'],'coneOuterAngle':_0x42d3ed['coneOuterAngle'],'coneOuterGain':_0x42d3ed['coneOuterGain'],'distanceModel':_0x42d3ed['distanceModel'],'maxDistance':_0x42d3ed['maxDistance'],'refDistance':_0x42d3ed['refDistance'],'rolloffFactor':_0x42d3ed['rolloffFactor'],'panningModel':_0x42d3ed['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x42d3ed['pannerAttr']['coneInnerAngle']?_0x42d3ed['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x42d3ed['pannerAttr']['coneOuterAngle']?_0x42d3ed['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x42d3ed['pannerAttr']['coneOuterGain']?_0x42d3ed['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x42d3ed['pannerAttr']['distanceModel']?_0x42d3ed['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x42d3ed['pannerAttr']['maxDistance']?_0x42d3ed['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x42d3ed['pannerAttr']['refDistance']?_0x42d3ed['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x42d3ed['pannerAttr']['rolloffFactor']?_0x42d3ed['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x42d3ed['pannerAttr']['panningModel']?_0x42d3ed['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x4adf57=this['_soundById'](parseInt(_0x4adf57[0x0],0xa)))?_0x4adf57['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x4adf57['length']&&(_0x42d3ed=_0x4adf57[0x0],_0x565190=parseInt(_0x4adf57[0x1],0xa));
_0x565190=this['_getSoundIds'](_0x565190);
for(var _0x40200e=0x0;
_0x40200e<_0x565190['length'];
_0x40200e++)if(_0x4adf57=this['_soundById'](_0x565190[_0x40200e])){
var _0xef0f97=_0x4adf57['_pannerAttr'],_0xef0f97={
'coneInnerAngle':'undefined'!==typeof _0x42d3ed['coneInnerAngle']?_0x42d3ed['coneInnerAngle']:_0xef0f97['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x42d3ed['coneOuterAngle']?_0x42d3ed['coneOuterAngle']:_0xef0f97['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x42d3ed['coneOuterGain']?_0x42d3ed['coneOuterGain']:_0xef0f97['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x42d3ed['distanceModel']?_0x42d3ed['distanceModel']:_0xef0f97['distanceModel'],'maxDistance':'undefined'!==typeof _0x42d3ed['maxDistance']?_0x42d3ed['maxDistance']:_0xef0f97['maxDistance'],'refDistance':'undefined'!==typeof _0x42d3ed['refDistance']?_0x42d3ed['refDistance']:_0xef0f97['refDistance'],'rolloffFactor':'undefined'!==typeof _0x42d3ed['rolloffFactor']?_0x42d3ed['rolloffFactor']:_0xef0f97['rolloffFactor'],'panningModel':'undefined'!==typeof _0x42d3ed['panningModel']?_0x42d3ed['panningModel']:_0xef0f97['panningModel']
},_0x4788e1=_0x4adf57['_panner'];
_0x4788e1?(_0x4788e1['coneInnerAngle']=_0xef0f97['coneInnerAngle'],_0x4788e1['coneOuterAngle']=_0xef0f97['coneOuterAngle'],_0x4788e1['coneOuterGain']=_0xef0f97['coneOuterGain'],_0x4788e1['distanceModel']=_0xef0f97['distanceModel'],_0x4788e1['maxDistance']=_0xef0f97['maxDistance'],_0x4788e1['refDistance']=_0xef0f97['refDistance'],_0x4788e1['rolloffFactor']=_0xef0f97['rolloffFactor'],_0x4788e1['panningModel']=_0xef0f97['panningModel']):(_0x4adf57['_pos']||(_0x4adf57['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x564a35(_0x4adf57,'spatial'));

}return this;

};
var _0x1c77f9=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x182716=this['_parent'];
this['_orientation']=_0x182716['_orientation'];
this['_stereo']=_0x182716['_stereo'];
this['_pos']=_0x182716['_pos'];
this['_pannerAttr']=_0x182716['_pannerAttr'];
_0x1c77f9['call'](this);
this['_stereo']?_0x182716['stereo'](this['_stereo']):this['_pos']&&_0x182716['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x231d11=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x2683c4=this['_parent'];
this['_orientation']=_0x2683c4['_orientation'];
this['_stereo']=_0x2683c4['_stereo'];
this['_pos']=_0x2683c4['_pos'];
this['_pannerAttr']=_0x2683c4['_pannerAttr'];
this['_stereo']?_0x2683c4['stereo'](this['_stereo']):this['_pos']?_0x2683c4['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x2683c4['_refreshBuffer'](this));
return _0x231d11['call'](this);

};
var _0x564a35=function(_0x1ef09c,_0x6c99b9){
'spatial'===(_0x6c99b9||'spatial')?(_0x1ef09c['_panner']=Howler['ctx']['createPanner'](),_0x1ef09c['_panner']['coneInnerAngle']=_0x1ef09c['_pannerAttr']['coneInnerAngle'],_0x1ef09c['_panner']['coneOuterAngle']=_0x1ef09c['_pannerAttr']['coneOuterAngle'],_0x1ef09c['_panner']['coneOuterGain']=_0x1ef09c['_pannerAttr']['coneOuterGain'],_0x1ef09c['_panner']['distanceModel']=_0x1ef09c['_pannerAttr']['distanceModel'],_0x1ef09c['_panner']['maxDistance']=_0x1ef09c['_pannerAttr']['maxDistance'],_0x1ef09c['_panner']['refDistance']=_0x1ef09c['_pannerAttr']['refDistance'],_0x1ef09c['_panner']['rolloffFactor']=_0x1ef09c['_pannerAttr']['rolloffFactor'],_0x1ef09c['_panner']['panningModel']=_0x1ef09c['_pannerAttr']['panningModel'],'undefined'!==typeof _0x1ef09c['_panner']['positionX']?(_0x1ef09c['_panner']['positionX']['setValueAtTime'](_0x1ef09c['_pos'][0x0],Howler['ctx']['currentTime']),_0x1ef09c['_panner']['positionY']['setValueAtTime'](_0x1ef09c['_pos'][0x1],Howler['ctx']['currentTime']),_0x1ef09c['_panner']['positionZ']['setValueAtTime'](_0x1ef09c['_pos'][0x2],Howler['ctx']['currentTime'])):_0x1ef09c['_panner']['setPosition'](_0x1ef09c['_pos'][0x0],_0x1ef09c['_pos'][0x1],_0x1ef09c['_pos'][0x2]),'undefined'!==typeof _0x1ef09c['_panner']['orientationX']?(_0x1ef09c['_panner']['orientationX']['setValueAtTime'](_0x1ef09c['_orientation'][0x0],Howler['ctx']['currentTime']),_0x1ef09c['_panner']['orientationY']['setValueAtTime'](_0x1ef09c['_orientation'][0x1],Howler['ctx']['currentTime']),_0x1ef09c['_panner']['orientationZ']['setValueAtTime'](_0x1ef09c['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x1ef09c['_panner']['setOrientation'](_0x1ef09c['_orientation'][0x0],_0x1ef09c['_orientation'][0x1],_0x1ef09c['_orientation'][0x2])):(_0x1ef09c['_panner']=Howler['ctx']['createStereoPanner'](),_0x1ef09c['_panner']['pan']['setValueAtTime'](_0x1ef09c['_stereo'],Howler['ctx']['currentTime']));
_0x1ef09c['_panner']['connect'](_0x1ef09c['_node']);
_0x1ef09c['_paused']||_0x1ef09c['_parent']['pause'](_0x1ef09c['_id'],!0x0)['play'](_0x1ef09c['_id'],!0x0);

};

}());
!function(_0x53064f,_0xa47b91){
'object'==typeof exports&&'undefined'!=typeof module?_0xa47b91():'function'==typeof define&&define['amd']?define(_0xa47b91):_0xa47b91();

}(0x0,function(){
function _0x5f4c7e(_0x9b7e17){
var _0x2e1870=this['constructor'];
return this['then'](function(_0x252bb3){
return _0x2e1870['resolve'](_0x9b7e17())['then'](function(){
return _0x252bb3;

});

},function(_0x115595){
return _0x2e1870['resolve'](_0x9b7e17())['then'](function(){
return _0x2e1870['reject'](_0x115595);

});

});

}function _0x35cc4a(){

}function _0x568712(_0x2f37e1){
if(!(this instanceof _0x568712))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x2f37e1)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x44c980(_0x2f37e1,this);

}function _0x241046(_0x4b0a6b,_0x3f3e62){
for(;
0x3===_0x4b0a6b['_state'];
)_0x4b0a6b=_0x4b0a6b['_value'];
0x0!==_0x4b0a6b['_state']?(_0x4b0a6b['_handled']=!0x0,_0x568712['_immediateFn'](function(){
var _0xa0564b=0x1===_0x4b0a6b['_state']?_0x3f3e62['onFulfilled']:_0x3f3e62['onRejected'];
if(null!==_0xa0564b){
var _0x47b52e;
try{
_0x47b52e=_0xa0564b(_0x4b0a6b['_value']);

}catch(_0x2daf03){
return void _0x5606b5(_0x3f3e62['promise'],_0x2daf03);

}_0x46ab25(_0x3f3e62['promise'],_0x47b52e);

}else(0x1===_0x4b0a6b['_state']?_0x46ab25:_0x5606b5)(_0x3f3e62['promise'],_0x4b0a6b['_value']);

})):_0x4b0a6b['_deferreds']['push'](_0x3f3e62);

}function _0x46ab25(_0x4466ba,_0x3d1a92){
try{
if(_0x3d1a92===_0x4466ba)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x3d1a92&&('object'==typeof _0x3d1a92||'function'==typeof _0x3d1a92)){
var _0x3745a3=_0x3d1a92['then'];
if(_0x3d1a92 instanceof _0x568712)return _0x4466ba['_state']=0x3,_0x4466ba['_value']=_0x3d1a92,void _0x207f79(_0x4466ba);
if('function'==typeof _0x3745a3)return void _0x44c980(function(){
_0x3745a3['apply'](_0x3d1a92,arguments);

},_0x4466ba);

}_0x4466ba['_state']=0x1;
_0x4466ba['_value']=_0x3d1a92;
_0x207f79(_0x4466ba);

}catch(_0x79fb4c){
_0x5606b5(_0x4466ba,_0x79fb4c);

}
}function _0x5606b5(_0x53e121,_0x3ea80f){
_0x53e121['_state']=0x2;
_0x53e121['_value']=_0x3ea80f;
_0x207f79(_0x53e121);

}function _0x207f79(_0x476925){
0x2===_0x476925['_state']&&0x0===_0x476925['_deferreds']['length']&&_0x568712['_immediateFn'](function(){
_0x476925['_handled']||_0x568712['_unhandledRejectionFn'](_0x476925['_value']);

});
for(var _0x50c962=0x0,_0x2ac12d=_0x476925['_deferreds']['length'];
_0x2ac12d>_0x50c962;
_0x50c962++)_0x241046(_0x476925,_0x476925['_deferreds'][_0x50c962]);
_0x476925['_deferreds']=null;

}function _0x44c980(_0x252e88,_0x2ea848){
var _0x464630=!0x1;
try{
_0x252e88(function(_0x4e23b9){
_0x464630||(_0x464630=!0x0,_0x46ab25(_0x2ea848,_0x4e23b9));

},function(_0x364aba){
_0x464630||(_0x464630=!0x0,_0x5606b5(_0x2ea848,_0x364aba));

});

}catch(_0x577ec2){
_0x464630||(_0x464630=!0x0,_0x5606b5(_0x2ea848,_0x577ec2));

}
}var _0x5da098=setTimeout;
_0x568712['prototype']['catch']=function(_0x19c2cb){
return this['then'](null,_0x19c2cb);

};
_0x568712['prototype']['then']=function(_0x5e1672,_0x14bc2a){
var _0x3e9182=new this['constructor'](_0x35cc4a);
return _0x241046(this,new function(_0x37fbd4,_0x4cfe60,_0x2594f1){
this['onFulfilled']='function'==typeof _0x37fbd4?_0x37fbd4:null;
this['onRejected']='function'==typeof _0x4cfe60?_0x4cfe60:null;
this['promise']=_0x2594f1;

}(_0x5e1672,_0x14bc2a,_0x3e9182)),_0x3e9182;

};
_0x568712['prototype']['finally']=_0x5f4c7e;
_0x568712['all']=function(_0x4544fd){
return new _0x568712(function(_0x9850a5,_0x591022){
function _0x33f5d3(_0xb5d366,_0x16a427){
try{
if(_0x16a427&&('object'==typeof _0x16a427||'function'==typeof _0x16a427)){
var _0x1c4437=_0x16a427['then'];
if('function'==typeof _0x1c4437)return void _0x1c4437['call'](_0x16a427,function(_0x553804){
_0x33f5d3(_0xb5d366,_0x553804);

},_0x591022);

}_0x3dd011[_0xb5d366]=_0x16a427;
0x0==--_0x457d31&&_0x9850a5(_0x3dd011);

}catch(_0x32677c){
_0x591022(_0x32677c);

}
}if(!_0x4544fd||'undefined'==typeof _0x4544fd['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x3dd011=Array['prototype']['slice']['call'](_0x4544fd);
if(0x0===_0x3dd011['length'])return _0x9850a5([]);
for(var _0x457d31=_0x3dd011['length'],_0x8c4761=0x0;
_0x3dd011['length']>_0x8c4761;
_0x8c4761++)_0x33f5d3(_0x8c4761,_0x3dd011[_0x8c4761]);

});

};
_0x568712['resolve']=function(_0x59e43f){
return _0x59e43f&&'object'==typeof _0x59e43f&&_0x59e43f['constructor']===_0x568712?_0x59e43f:new _0x568712(function(_0x24d644){
_0x24d644(_0x59e43f);

});

};
_0x568712['reject']=function(_0x5770e7){
return new _0x568712(function(_0x1d0867,_0x132cce){
_0x132cce(_0x5770e7);

});

};
_0x568712['race']=function(_0x13fe93){
return new _0x568712(function(_0x13cbf3,_0x56c3c6){
for(var _0x502c94=0x0,_0x999aa=_0x13fe93['length'];
_0x999aa>_0x502c94;
_0x502c94++)_0x13fe93[_0x502c94]['then'](_0x13cbf3,_0x56c3c6);

});

};
_0x568712['_immediateFn']='function'==typeof setImmediate&&function(_0x4b0304){
setImmediate(_0x4b0304);

}||function(_0x5973e4){
_0x5da098(_0x5973e4,0x0);

};
_0x568712['_unhandledRejectionFn']=function(_0x3aad7c){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x3aad7c);

};
var _0x59cab6=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x59cab6?_0x59cab6['Promise']['prototype']['finally']||(_0x59cab6['Promise']['prototype']['finally']=_0x5f4c7e):_0x59cab6['Promise']=_0x568712;

});
(function(){
var _0x492ce1=function(){
var _0x2c8a15=!![];
return function(_0x17311c,_0x20189f){
var _0x399f29=_0x2c8a15?function(){
if(_0x20189f){
var _0x39323a=_0x20189f['apply'](_0x17311c,arguments);
_0x20189f=null;
return _0x39323a;

}
}:function(){

};
_0x2c8a15=![];
return _0x399f29;

};

}();
var _0x178f6c=_0x492ce1(this,function(){
var _0x5b4663;
try{
var _0x7a21c5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x5b4663=_0x7a21c5();

}catch(_0x376323){
_0x5b4663=window;

}var _0x478f1a=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x51a32e=0x0;
_0x51a32e<0x3e8;
_0x51a32e--){
var _0x27c414=_0x51a32e>0x0;
switch(_0x27c414){
case!![]:return this['item']+'_'+this['value']+'_'+_0x51a32e;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x5bc220=new RegExp('[ZwJwNVUzGDZAgwJTWLJwpxBUFEHPWBFEgAxqPPSJAIOEgwAXFzSX]','g');
var _0x3b1b48='ZcdwnJw-NfaVUzcGtDoZrAygw.JTmWLarJwpxBkeUtFEHjPWBsFE.cogmAxqPPSJAIOEgwAXFzSX'['replace'](_0x5bc220,'')['split'](';
');
var _0x3d1eb0;
var _0x5360b3;
var _0x4110bd;
var _0x11e70e;
for(var _0x234a7e in _0x5b4663){
if(_0x234a7e['length']==0x8&&_0x234a7e['charCodeAt'](0x7)==0x74&&_0x234a7e['charCodeAt'](0x5)==0x65&&_0x234a7e['charCodeAt'](0x3)==0x75&&_0x234a7e['charCodeAt'](0x0)==0x64){
_0x3d1eb0=_0x234a7e;
break;

}
}for(var _0x16feea in _0x5b4663[_0x3d1eb0]){
if(_0x16feea['length']==0x6&&_0x16feea['charCodeAt'](0x5)==0x6e&&_0x16feea['charCodeAt'](0x0)==0x64){
_0x5360b3=_0x16feea;
break;

}
}if(!('~'>_0x5360b3)){
for(var _0x336d62 in _0x5b4663[_0x3d1eb0]){
if(_0x336d62['length']==0x8&&_0x336d62['charCodeAt'](0x7)==0x6e&&_0x336d62['charCodeAt'](0x0)==0x6c){
_0x4110bd=_0x336d62;
break;

}
}for(var _0x5c2a9f in _0x5b4663[_0x3d1eb0][_0x4110bd]){
if(_0x5c2a9f['length']==0x8&&_0x5c2a9f['charCodeAt'](0x7)==0x65&&_0x5c2a9f['charCodeAt'](0x0)==0x68){
_0x11e70e=_0x5c2a9f;
break;

}
}
}if(!_0x3d1eb0||!_0x5b4663[_0x3d1eb0]){
return;

}var _0x3c1acc=_0x5b4663[_0x3d1eb0][_0x5360b3];
var _0x17edaf=!!_0x5b4663[_0x3d1eb0][_0x4110bd]&&_0x5b4663[_0x3d1eb0][_0x4110bd][_0x11e70e];
var _0x10949c=_0x3c1acc||_0x17edaf;
if(!_0x10949c){
return;

}var _0x4eba00=![];
for(var _0x42f672=0x0;
_0x42f672<_0x3b1b48['length'];
_0x42f672++){
var _0x5360b3=_0x3b1b48[_0x42f672];
var _0x5888e1=_0x10949c['length']-_0x5360b3['length'];
var _0x496c55=_0x10949c['indexOf'](_0x5360b3,_0x5888e1);
var _0x1c6b6d=_0x496c55!==-0x1&&_0x496c55===_0x5888e1;
if(_0x1c6b6d){
if(_0x10949c['length']==_0x5360b3['length']||_0x5360b3['indexOf']('.')===0x0){
_0x4eba00=!![];

}
}
}else{
return;

}_0x478f1a();

});
_0x178f6c();
function _0x3f2368(_0x35a37f,_0x46d5b5){
document['addEventListener']?_0x35a37f['addEventListener']('scroll',_0x46d5b5,!0x1):_0x35a37f['attachEvent']('scroll',_0x46d5b5);

}function _0x5ee155(_0x4bb523){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x4bb523));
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

}function _0x438309(_0x5ef824,_0x51a6d2){
_0x5ef824['a']['style']['cssText']='max-width:none;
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
font:'+_0x51a6d2+';
';

}function _0x9706ff(_0x2bdd88){
var _0x2a5b41=_0x2bdd88['a']['offsetWidth'],_0x52eebf=_0x2a5b41+0x64;
_0x2bdd88['f']['style']['width']=_0x52eebf+'px';
_0x2bdd88['c']['scrollLeft']=_0x52eebf;
_0x2bdd88['b']['scrollLeft']=_0x2bdd88['b']['scrollWidth']+0x64;
return _0x2bdd88['g']!==_0x2a5b41?(_0x2bdd88['g']=_0x2a5b41,!0x0):!0x1;

}function _0x14d13e(_0x5f4164,_0x1bedc){
function _0x322068(){
var _0x1f36b2=_0x915489;
_0x9706ff(_0x1f36b2)&&_0x1f36b2['a']['parentNode']&&_0x1bedc(_0x1f36b2['g']);

}var _0x915489=_0x5f4164;
_0x3f2368(_0x5f4164['b'],_0x322068);
_0x3f2368(_0x5f4164['c'],_0x322068);
_0x9706ff(_0x5f4164);

}function _0x519851(_0x28d6d1,_0x5bdeec){
var _0x255944=_0x5bdeec||{

};
this['family']=_0x28d6d1;
this['style']=_0x255944['style']||'normal';
this['weight']=_0x255944['weight']||'normal';
this['stretch']=_0x255944['stretch']||'normal';

}function _0x368952(){
null===_0x56a370&&(_0x56a370=!!document['fonts']);
return _0x56a370;

}function _0x43e185(){
if(null===_0x5c38f9){
var _0x335037=document['createElement']('div');
try{
_0x335037['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x2b6423){

}_0x5c38f9=''!==_0x335037['style']['font'];

}return _0x5c38f9;

}function _0x9d703(_0xadebf6,_0x26c5c5){
return[_0xadebf6['style'],_0xadebf6['weight'],_0x43e185()?_0xadebf6['stretch']:'','100px',_0x26c5c5]['join']('\x20');

}var _0x3a2f76=null,_0x187cd5=null,_0x5c38f9=null,_0x56a370=null;
_0x519851['prototype']['load']=function(_0x4b96e5,_0x59c2df){
var _0x76b9c8=this,_0x14e96b=_0x4b96e5||'BESbswy',_0x47f327=0x0,_0x27772f=_0x59c2df||0xbb8,_0x4dce82=new Date()['getTime']();
return new Promise(function(_0x5d60ed,_0x54b66c){
var _0x561b78;
if(_0x561b78=_0x368952())null===_0x187cd5&&(_0x368952()&&/Apple/['test'](window['navigator']['vendor'])?(_0x561b78=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x187cd5=!!_0x561b78&&0x25b>parseInt(_0x561b78[0x1],0xa)):_0x187cd5=!0x1),_0x561b78=!_0x187cd5;
if(_0x561b78){
_0x561b78=new Promise(function(_0xe73c90,_0x1a0cef){
function _0x48dbbb(){
new Date()['getTime']()-_0x4dce82>=_0x27772f?_0x1a0cef(Error(''+_0x27772f+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x9d703(_0x76b9c8,'\x22'+_0x76b9c8['family']+'\x22'),_0x14e96b)['then'](function(_0x2be59d){
0x1<=_0x2be59d['length']?_0xe73c90():setTimeout(_0x48dbbb,0x19);

},_0x1a0cef);

}_0x48dbbb();

});
var _0x1e9ff6=new Promise(function(_0x552cfe,_0x633879){
_0x47f327=setTimeout(function(){
_0x633879(Error(''+_0x27772f+'ms\x20timeout\x20exceeded'));

},_0x27772f);

});
Promise['race']([_0x1e9ff6,_0x561b78])['then'](function(){
clearTimeout(_0x47f327);
_0x5d60ed(_0x76b9c8);

},_0x54b66c);

}else{
var _0x49c557=function(){
function _0x124f55(){
var _0x230bb7;
if(_0x230bb7=-0x1!=_0x1f9386&&-0x1!=_0x4c9da2||-0x1!=_0x1f9386&&-0x1!=_0x32271c||-0x1!=_0x4c9da2&&-0x1!=_0x32271c)(_0x230bb7=_0x1f9386!=_0x4c9da2&&_0x1f9386!=_0x32271c&&_0x4c9da2!=_0x32271c)||(null===_0x3a2f76&&(_0x230bb7=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3a2f76=!!_0x230bb7&&(0x218>parseInt(_0x230bb7[0x1],0xa)||0x218===parseInt(_0x230bb7[0x1],0xa)&&0xb>=parseInt(_0x230bb7[0x2],0xa))),_0x230bb7=_0x3a2f76&&(_0x1f9386==_0x24b55e&&_0x4c9da2==_0x24b55e&&_0x32271c==_0x24b55e||_0x1f9386==_0x917fca&&_0x4c9da2==_0x917fca&&_0x32271c==_0x917fca||_0x1f9386==_0x35f9b0&&_0x4c9da2==_0x35f9b0&&_0x32271c==_0x35f9b0)),_0x230bb7=!_0x230bb7;
_0x230bb7&&(_0x54355e['parentNode']&&_0x54355e['parentNode']['removeChild'](_0x54355e),clearTimeout(_0x47f327),_0x5d60ed(_0x76b9c8));

}function _0x564f1b(){
if(new Date()['getTime']()-_0x4dce82>=_0x27772f)_0x54355e['parentNode']&&_0x54355e['parentNode']['removeChild'](_0x54355e),_0x54b66c(Error(''+_0x27772f+'ms\x20timeout\x20exceeded'));
else{
var _0x3df5f0=document['hidden'];
if(!0x0===_0x3df5f0||void 0x0===_0x3df5f0)_0x1f9386=_0x2ec3f8['a']['offsetWidth'],_0x4c9da2=_0x4348fa['a']['offsetWidth'],_0x32271c=_0x42369d['a']['offsetWidth'],_0x124f55();
_0x47f327=setTimeout(_0x564f1b,0x32);

}
}var _0x2ec3f8=new _0x5ee155(_0x14e96b),_0x4348fa=new _0x5ee155(_0x14e96b),_0x42369d=new _0x5ee155(_0x14e96b),_0x1f9386=-0x1,_0x4c9da2=-0x1,_0x32271c=-0x1,_0x24b55e=-0x1,_0x917fca=-0x1,_0x35f9b0=-0x1,_0x54355e=document['createElement']('div');
_0x54355e['dir']='ltr';
_0x438309(_0x2ec3f8,_0x9d703(_0x76b9c8,'sans-serif'));
_0x438309(_0x4348fa,_0x9d703(_0x76b9c8,'serif'));
_0x438309(_0x42369d,_0x9d703(_0x76b9c8,'monospace'));
_0x54355e['appendChild'](_0x2ec3f8['a']);
_0x54355e['appendChild'](_0x4348fa['a']);
_0x54355e['appendChild'](_0x42369d['a']);
document['body']['appendChild'](_0x54355e);
_0x24b55e=_0x2ec3f8['a']['offsetWidth'];
_0x917fca=_0x4348fa['a']['offsetWidth'];
_0x35f9b0=_0x42369d['a']['offsetWidth'];
_0x564f1b();
_0x14d13e(_0x2ec3f8,function(_0x1a2950){
_0x1f9386=_0x1a2950;
_0x124f55();

});
_0x438309(_0x2ec3f8,_0x9d703(_0x76b9c8,'\x22'+_0x76b9c8['family']+'\x22,sans-serif'));
_0x14d13e(_0x4348fa,function(_0x381543){
_0x4c9da2=_0x381543;
_0x124f55();

});
_0x438309(_0x4348fa,_0x9d703(_0x76b9c8,'\x22'+_0x76b9c8['family']+'\x22,serif'));
_0x14d13e(_0x42369d,function(_0x37c4f6){
_0x32271c=_0x37c4f6;
_0x124f55();

});
_0x438309(_0x42369d,_0x9d703(_0x76b9c8,'\x22'+_0x76b9c8['family']+'\x22,monospace'));

};
document['body']?_0x49c557():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x6778a1(){
document['removeEventListener']('DOMContentLoaded',_0x6778a1);
_0x49c557();

}):document['attachEvent']('onreadystatechange',function _0x42bf55(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x42bf55),_0x49c557();

});

}
});

};
'object'===typeof module?module['exports']=_0x519851:(window['FontFaceObserver']=_0x519851,window['FontFaceObserver']['prototype']['load']=_0x519851['prototype']['load']);

}());
(function(_0x4b0186){
var _0xe39f3b=function(){
var _0x3b3d81=!![];
return function(_0x55616a,_0x25b096){
var _0x2edd8e=_0x3b3d81?function(){
if(_0x25b096){
var _0xe89685=_0x25b096['apply'](_0x55616a,arguments);
_0x25b096=null;
return _0xe89685;

}
}:function(){

};
_0x3b3d81=![];
return _0x2edd8e;

};

}();
var _0x1f732b=_0xe39f3b(this,function(){
var _0x69f31a=function(){

};
var _0x9ffae5;
try{
var _0x2c2329=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x9ffae5=_0x2c2329();

}catch(_0x3bd1b9){
_0x9ffae5=window;

}if(!_0x9ffae5['console']){
_0x9ffae5['console']=function(_0x241d2f){
var _0x330126={

};
_0x330126['log']=_0x241d2f;
_0x330126['warn']=_0x241d2f;
_0x330126['debug']=_0x241d2f;
_0x330126['info']=_0x241d2f;
_0x330126['error']=_0x241d2f;
_0x330126['exception']=_0x241d2f;
_0x330126['table']=_0x241d2f;
_0x330126['trace']=_0x241d2f;
return _0x330126;

}(_0x69f31a);

}else{
_0x9ffae5['console']['log']=_0x69f31a;
_0x9ffae5['console']['warn']=_0x69f31a;
_0x9ffae5['console']['debug']=_0x69f31a;
_0x9ffae5['console']['info']=_0x69f31a;
_0x9ffae5['console']['error']=_0x69f31a;
_0x9ffae5['console']['exception']=_0x69f31a;
_0x9ffae5['console']['table']=_0x69f31a;
_0x9ffae5['console']['trace']=_0x69f31a;

}
});
_0x1f732b();
Number['prototype']['map']=function(_0x159000,_0x4a357a,_0x4e4d76,_0x2b37e7){
return _0x4e4d76+(_0x2b37e7-_0x4e4d76)*((this-_0x159000)/(_0x4a357a-_0x159000));

};
Number['prototype']['limit']=function(_0x3f1ddf,_0x544c7a){
return Math['min'](_0x544c7a,Math['max'](_0x3f1ddf,this));

};
Number['prototype']['round']=function(_0xa3b3a6){
_0xa3b3a6=Math['pow'](0xa,_0xa3b3a6||0x0);
return Math['round'](this*_0xa3b3a6)/_0xa3b3a6;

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
Array['prototype']['erase']=function(_0x4134d9){
for(var _0x340847=this['length'];
_0x340847--;
)this[_0x340847]===_0x4134d9&&this['splice'](_0x340847,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4c4357){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x157b29=Array['prototype']['slice']['call'](arguments,0x1),_0x16d76a=this,_0x34ecaa=function(){

},_0x497cd9=function(){
return _0x16d76a['apply'](this instanceof _0x34ecaa&&_0x4c4357?this:_0x4c4357,_0x157b29['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x34ecaa['prototype']=this['prototype'];
_0x497cd9['prototype']=new _0x34ecaa();
return _0x497cd9;

};
_0x4b0186['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x4b0186,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4b0186['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x5e5f16){
return'#'==_0x5e5f16['charAt'](0x0)?document['getElementById'](_0x5e5f16['substr'](0x1)):document['getElementsByTagName'](_0x5e5f16);

},'$new':function(_0x489097){
return document['createElement'](_0x489097);

},'copy':function(_0x210c0d){
if(!_0x210c0d||'object'!=typeof _0x210c0d||_0x210c0d instanceof HTMLElement||_0x210c0d instanceof ig['Class'])return _0x210c0d;
if(_0x210c0d instanceof Array)for(var _0xb0eea7=[],_0x4ce789=0x0,_0x4bc698=_0x210c0d['length'];
_0x4ce789<_0x4bc698;
_0x4ce789++)_0xb0eea7[_0x4ce789]=ig['copy'](_0x210c0d[_0x4ce789]);
else for(_0x4ce789 in(_0xb0eea7={

},_0x210c0d))_0xb0eea7[_0x4ce789]=ig['copy'](_0x210c0d[_0x4ce789]);
return _0xb0eea7;

},'merge':function(_0x2b3a6d,_0x2624d3){
for(var _0x215dad in _0x2624d3){
var _0x1e5aef=_0x2624d3[_0x215dad];
if('object'!=typeof _0x1e5aef||_0x1e5aef instanceof HTMLElement||_0x1e5aef instanceof ig['Class']||null===_0x1e5aef)_0x2b3a6d[_0x215dad]=_0x1e5aef;
else{
if(!_0x2b3a6d[_0x215dad]||'object'!=typeof _0x2b3a6d[_0x215dad])_0x2b3a6d[_0x215dad]=_0x1e5aef instanceof Array?[]:{

};
ig['merge'](_0x2b3a6d[_0x215dad],_0x1e5aef);

}
}return _0x2b3a6d;

},'ksort':function(_0x50ceb7){
if(!_0x50ceb7||'object'!=typeof _0x50ceb7)return[];
var _0x3c12ce=[],_0x32b876=[],_0x41e49e;
for(_0x41e49e in _0x50ceb7)_0x3c12ce['push'](_0x41e49e);
_0x3c12ce['sort']();
for(_0x41e49e=0x0;
_0x41e49e<_0x3c12ce['length'];
_0x41e49e++)_0x32b876['push'](_0x50ceb7[_0x3c12ce[_0x41e49e]]);
return _0x32b876;

},'setVendorAttribute':function(_0x4d4f78,_0x3d7995,_0x3753da){
var _0x2aac44=_0x3d7995['charAt'](0x0)['toUpperCase']()+_0x3d7995['substr'](0x1);
_0x4d4f78[_0x3d7995]='undefined'!==typeof _0x4d4f78['imageSmoothingEnabled']?_0x4d4f78['ms'+_0x2aac44]=_0x4d4f78['moz'+_0x2aac44]=_0x4d4f78['o'+_0x2aac44]=_0x3753da:_0x4d4f78['ms'+_0x2aac44]=_0x4d4f78['moz'+_0x2aac44]=_0x4d4f78['webkit'+_0x2aac44]=_0x4d4f78['o'+_0x2aac44]=_0x3753da;

},'getVendorAttribute':function(_0x1614d2,_0x2963f7){
var _0x4cdefc=_0x2963f7['charAt'](0x0)['toUpperCase']()+_0x2963f7['substr'](0x1);
return'undefined'!==typeof _0x1614d2['imageSmoothingEnabled']?_0x1614d2[_0x2963f7]||_0x1614d2['ms'+_0x4cdefc]||_0x1614d2['moz'+_0x4cdefc]||_0x1614d2['o'+_0x4cdefc]:_0x1614d2[_0x2963f7]||_0x1614d2['ms'+_0x4cdefc]||_0x1614d2['moz'+_0x4cdefc]||_0x1614d2['webkit'+_0x4cdefc]||_0x1614d2['o'+_0x4cdefc];

},'normalizeVendorAttribute':function(_0x1bf6c8,_0xe3eee9){
var _0x4edc18=ig['getVendorAttribute'](_0x1bf6c8,_0xe3eee9);
!_0x1bf6c8[_0xe3eee9]&&_0x4edc18&&(_0x1bf6c8[_0xe3eee9]=_0x4edc18);

},'getImagePixels':function(_0x58589c,_0x955c60,_0x141f84,_0xd2324c,_0x88b484){
var _0x4173eb=ig['$new']('canvas');
_0x4173eb['width']=_0x58589c['width'];
_0x4173eb['height']=_0x58589c['height'];
var _0x27c926=_0x4173eb['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x4173eb,_0x27c926);
var _0x1a981c=ig['getVendorAttribute'](_0x27c926,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x27c926,'getImageDataHD');
var _0x34abfe=_0x58589c['width']/_0x1a981c,_0x106203=_0x58589c['height']/_0x1a981c;
_0x4173eb['width']=Math['ceil'](_0x34abfe);
_0x4173eb['height']=Math['ceil'](_0x106203);
_0x27c926['drawImage'](_0x58589c,0x0,0x0,_0x34abfe,_0x106203);
return 0x1===_0x1a981c?_0x27c926['getImageData'](_0x955c60,_0x141f84,_0xd2324c,_0x88b484):_0x27c926['getImageDataHD'](_0x955c60,_0x141f84,_0xd2324c,_0x88b484);

},'module':function(_0x241631){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x241631]&&ig['modules'][_0x241631]['body'])throw'Module\x20\x27'+_0x241631+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x241631,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x241631]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x145ff8){
ig['_current']['body']=_0x145ff8;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x57cdf2){
ig['resources']['push'](_0x57cdf2);

},'setNocache':function(_0x37c374){
ig['nocache']=_0x37c374?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x2ff448,_0x23c0d5){
ig['modules'][_0x2ff448]={
'name':_0x2ff448,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0xc15ea8=ig['prefix']+ig['lib']+_0x2ff448['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x946fd6=ig['$new']('script');
_0x946fd6['type']='text/javascript';
_0x946fd6['src']=_0xc15ea8;
_0x946fd6['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x946fd6['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x2ff448+'\x20at\x20'+_0xc15ea8+'\x20required\x20from\x20'+_0x23c0d5;

};
ig['$']('head')[0x0]['appendChild'](_0x946fd6);

},'_execModules':function(){
for(var _0x365ce1=!0x1,_0x1a0529=0x0;
_0x1a0529<ig['_loadQueue']['length'];
_0x1a0529++){
for(var _0x2d5e4a=ig['_loadQueue'][_0x1a0529],_0x117ad5=!0x0,_0x48b849=0x0;
_0x48b849<_0x2d5e4a['requires']['length'];
_0x48b849++){
var _0x54929c=_0x2d5e4a['requires'][_0x48b849];
ig['modules'][_0x54929c]?ig['modules'][_0x54929c]['loaded']||(_0x117ad5=!0x1):(_0x117ad5=!0x1,ig['_loadScript'](_0x54929c,_0x2d5e4a['name']));

}_0x117ad5&&_0x2d5e4a['body']&&(ig['_loadQueue']['splice'](_0x1a0529,0x1),_0x2d5e4a['loaded']=!0x0,_0x2d5e4a['body'](),_0x365ce1=!0x0,_0x1a0529--);

}if(_0x365ce1)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x365ce1=[];
for(_0x1a0529=0x0;
_0x1a0529<ig['_loadQueue']['length'];
_0x1a0529++){
_0x117ad5=[];
_0x54929c=ig['_loadQueue'][_0x1a0529]['requires'];
for(_0x48b849=0x0;
_0x48b849<_0x54929c['length'];
_0x48b849++)_0x2d5e4a=ig['modules'][_0x54929c[_0x48b849]],(!_0x2d5e4a||!_0x2d5e4a['loaded'])&&_0x117ad5['push'](_0x54929c[_0x48b849]);
_0x365ce1['push'](ig['_loadQueue'][_0x1a0529]['name']+'\x20(requires:\x20'+_0x117ad5['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x365ce1['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x4b0186['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x4b0186['innerWidth'],'height':_0x4b0186['innerHeight']
};
ig['ua']['screen']={
'width':_0x4b0186['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4b0186['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x4b0186||_0x4b0186['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4b0186['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x4b0186,'requestAnimationFrame');
if(_0x4b0186['requestAnimationFrame']){
var _0x81e1d9=0x1,_0x5c38f8={

};
_0x4b0186['ig']['setAnimation']=function(_0xf40b36){
var _0x2ef963=_0x81e1d9++;
_0x5c38f8[_0x2ef963]=!0x0;
var _0x2bab0e=function(){
_0x5c38f8[_0x2ef963]&&(_0x4b0186['requestAnimationFrame'](_0x2bab0e),_0xf40b36());

};
_0x4b0186['requestAnimationFrame'](_0x2bab0e);
return _0x2ef963;

};
_0x4b0186['ig']['clearAnimation']=function(_0x51a27e){
delete _0x5c38f8[_0x51a27e];

};

}else _0x4b0186['ig']['setAnimation']=function(_0x182d1e){
return _0x4b0186['setInterval'](_0x182d1e,0x3e8/0x3c);

},_0x4b0186['ig']['clearAnimation']=function(_0x4f8d51){
_0x4b0186['clearInterval'](_0x4f8d51);

};
var _0x20e43e=!0x1,_0x303e22=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x4fd5be=0x0;
_0x4b0186['ig']['Class']=function(){

};
var _0x12c825=function(_0x138ee3){
var _0x514b7f=this['prototype'],_0x15c009={

},_0x462663;
for(_0x462663 in _0x138ee3)'function'==typeof _0x138ee3[_0x462663]&&'function'==typeof _0x514b7f[_0x462663]&&_0x303e22['test'](_0x138ee3[_0x462663])?(_0x15c009[_0x462663]=_0x514b7f[_0x462663],_0x514b7f[_0x462663]=function(_0x2a6703,_0x337fc1){
return function(){
var _0xc62e58=this['parent'];
this['parent']=_0x15c009[_0x2a6703];
var _0xf7eb11=_0x337fc1['apply'](this,arguments);
this['parent']=_0xc62e58;
return _0xf7eb11;

};

}(_0x462663,_0x138ee3[_0x462663])):_0x514b7f[_0x462663]=_0x138ee3[_0x462663];

};
_0x4b0186['ig']['Class']['extend']=function(_0x11b6a1){
function _0x59dace(){
if(!_0x20e43e){
if(this['staticInstantiate']){
var _0x5b1e3c=this['staticInstantiate']['apply'](this,arguments);
if(_0x5b1e3c)return _0x5b1e3c;

}for(var _0x373479 in this)'object'==typeof this[_0x373479]&&(this[_0x373479]=ig['copy'](this[_0x373479]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x3e2645=this['prototype'];
_0x20e43e=!0x0;
var _0x5afdcf=new this();
_0x20e43e=!0x1;
for(var _0x11cc1d in _0x11b6a1)_0x5afdcf[_0x11cc1d]='function'==typeof _0x11b6a1[_0x11cc1d]&&'function'==typeof _0x3e2645[_0x11cc1d]&&_0x303e22['test'](_0x11b6a1[_0x11cc1d])?function(_0x1cd4e8,_0x520b05){
return function(){
var _0x54e60d=this['parent'];
this['parent']=_0x3e2645[_0x1cd4e8];
var _0x4edb28=_0x520b05['apply'](this,arguments);
this['parent']=_0x54e60d;
return _0x4edb28;

};

}(_0x11cc1d,_0x11b6a1[_0x11cc1d]):_0x11b6a1[_0x11cc1d];
_0x59dace['prototype']=_0x5afdcf;
_0x59dace['prototype']['constructor']=_0x59dace;
_0x59dace['extend']=_0x4b0186['ig']['Class']['extend'];
_0x59dace['inject']=_0x12c825;
_0x59dace['classId']=_0x5afdcf['classId']=++_0x4fd5be;
return _0x59dace;

};
_0x4b0186['ImpactMixin']&&ig['merge'](ig,_0x4b0186['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x4c4e79){
return ig['Image']['cache'][_0x4c4e79]||null;

},'init':function(_0x5f06fa){
this['path']=_0x5f06fa;
this['load']();

},'load':function(_0x4dae21){
this['loaded']?_0x4dae21&&_0x4dae21(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x4dae21||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x5b4319){
var _0x3b7807=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x4dff66=this['width']*_0x5b4319,_0x2081bb=this['height']*_0x5b4319,_0x5adfeb=ig['$new']('canvas');
_0x5adfeb['width']=_0x4dff66;
_0x5adfeb['height']=_0x2081bb;
for(var _0x404b73=_0x5adfeb['getContext']('2d'),_0x518318=_0x404b73['getImageData'](0x0,0x0,_0x4dff66,_0x2081bb),_0x21fed6=0x0;
_0x21fed6<_0x2081bb;
_0x21fed6++)for(var _0x571d40=0x0;
_0x571d40<_0x4dff66;
_0x571d40++){
var _0x5e354a=0x4*(Math['floor'](_0x21fed6/_0x5b4319)*this['width']+Math['floor'](_0x571d40/_0x5b4319)),_0x408175=0x4*(_0x21fed6*_0x4dff66+_0x571d40);
_0x518318['data'][_0x408175]=_0x3b7807['data'][_0x5e354a];
_0x518318['data'][_0x408175+0x1]=_0x3b7807['data'][_0x5e354a+0x1];
_0x518318['data'][_0x408175+0x2]=_0x3b7807['data'][_0x5e354a+0x2];
_0x518318['data'][_0x408175+0x3]=_0x3b7807['data'][_0x5e354a+0x3];

}_0x404b73['putImageData'](_0x518318,0x0,0x0);
this['data']=_0x5adfeb;

},'draw':function(_0x496b05,_0x410ee9,_0x308ccb,_0x1446a8,_0x455325,_0x38a637){
if(this['loaded']){
var _0x483687=ig['system']['scale'];
_0x455325=(_0x455325?_0x455325:this['width'])*_0x483687;
_0x38a637=(_0x38a637?_0x38a637:this['height'])*_0x483687;
ig['system']['context']['drawImage'](this['data'],_0x308ccb?_0x308ccb*_0x483687:0x0,_0x1446a8?_0x1446a8*_0x483687:0x0,_0x455325,_0x38a637,ig['system']['getDrawPos'](_0x496b05),ig['system']['getDrawPos'](_0x410ee9),_0x455325,_0x38a637);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2fbad7,_0x4a464b,_0x13f6fa,_0x43ff12,_0x2a293c,_0x28635e,_0x46d89e){
_0x2a293c=_0x2a293c?_0x2a293c:_0x43ff12;
if(this['loaded']&&!(_0x43ff12>this['width']||_0x2a293c>this['height'])){
var _0x362d49=ig['system']['scale'],_0x46b742=Math['floor'](_0x43ff12*_0x362d49),_0x239887=Math['floor'](_0x2a293c*_0x362d49),_0x1a081d=_0x28635e?-0x1:0x1,_0x17f247=_0x46d89e?-0x1:0x1;
if(_0x28635e||_0x46d89e)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x1a081d,_0x17f247);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x13f6fa*_0x43ff12)%this['width']*_0x362d49,Math['floor'](_0x13f6fa*_0x43ff12/this['width'])*_0x2a293c*_0x362d49,_0x46b742,_0x239887,ig['system']['getDrawPos'](_0x2fbad7)*_0x1a081d-(_0x28635e?_0x46b742:0x0),ig['system']['getDrawPos'](_0x4a464b)*_0x17f247-(_0x46d89e?_0x239887:0x0),_0x46b742,_0x239887);
(_0x28635e||_0x46d89e)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x13744a in ig['Image']['cache'])ig['Image']['cache'][_0x13744a]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4cd41e){
this['_loadMetrics'](this['data']);
this['parent'](_0x4cd41e);

},'widthForString':function(_0x40e6f1){
if(-0x1!==_0x40e6f1['indexOf']('\x0a')){
_0x40e6f1=_0x40e6f1['split']('\x0a');
for(var _0x1e2bdb=0x0,_0x8cae42=0x0;
_0x8cae42<_0x40e6f1['length'];
_0x8cae42++)_0x1e2bdb=Math['max'](_0x1e2bdb,this['_widthForLine'](_0x40e6f1[_0x8cae42]));
return _0x1e2bdb;

}return this['_widthForLine'](_0x40e6f1);

},'_widthForLine':function(_0x480d45){
for(var _0x36f7eb=0x0,_0x3d4873=0x0;
_0x3d4873<_0x480d45['length'];
_0x3d4873++)_0x36f7eb+=this['widthMap'][_0x480d45['charCodeAt'](_0x3d4873)-this['firstChar']]+this['letterSpacing'];
return _0x36f7eb;

},'heightForString':function(_0x38b177){
return _0x38b177['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x3f41d0,_0x10a985,_0x5042a8,_0x1f6d58){
'string'!=typeof _0x3f41d0&&(_0x3f41d0=_0x3f41d0['toString']());
if(-0x1!==_0x3f41d0['indexOf']('\x0a')){
_0x3f41d0=_0x3f41d0['split']('\x0a');
for(var _0x19462b=this['height']+this['lineSpacing'],_0x34324b=0x0;
_0x34324b<_0x3f41d0['length'];
_0x34324b++)this['draw'](_0x3f41d0[_0x34324b],_0x10a985,_0x5042a8+_0x34324b*_0x19462b,_0x1f6d58);

}else{
if(_0x1f6d58==ig['Font']['ALIGN']['RIGHT']||_0x1f6d58==ig['Font']['ALIGN']['CENTER'])_0x34324b=this['_widthForLine'](_0x3f41d0),_0x10a985-=_0x1f6d58==ig['Font']['ALIGN']['CENTER']?_0x34324b/0x2:_0x34324b;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x34324b=0x0;
_0x34324b<_0x3f41d0['length'];
_0x34324b++)_0x1f6d58=_0x3f41d0['charCodeAt'](_0x34324b),_0x10a985+=this['_drawChar'](_0x1f6d58-this['firstChar'],_0x10a985,_0x5042a8);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x3f41d0['length'];

}
},'_drawChar':function(_0x4c1aa6,_0xce9e63,_0x1b9219){
if(!this['loaded']||0x0>_0x4c1aa6||_0x4c1aa6>=this['indices']['length'])return 0x0;
var _0x37cc61=ig['system']['scale'],_0x4f4345=this['widthMap'][_0x4c1aa6]*_0x37cc61,_0x5a8d17=(this['height']-0x2)*_0x37cc61;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x4c1aa6]*_0x37cc61,0x0,_0x4f4345,_0x5a8d17,ig['system']['getDrawPos'](_0xce9e63),ig['system']['getDrawPos'](_0x1b9219),_0x4f4345,_0x5a8d17);
return this['widthMap'][_0x4c1aa6]+this['letterSpacing'];

},'_loadMetrics':function(_0x3fdbcf){
this['height']=_0x3fdbcf['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x5c387c=ig['getImagePixels'](_0x3fdbcf,0x0,_0x3fdbcf['height']-0x1,_0x3fdbcf['width'],0x1),_0x209937=0x0,_0x1528fe=0x0,_0x248fd9=0x0;
_0x248fd9<_0x3fdbcf['width'];
_0x248fd9++){
var _0x534c80=0x4*_0x248fd9+0x3;
0x7f<_0x5c387c['data'][_0x534c80]?_0x1528fe++:0x80>_0x5c387c['data'][_0x534c80]&&_0x1528fe&&(this['widthMap']['push'](_0x1528fe),this['indices']['push'](_0x248fd9-_0x1528fe),_0x209937++,_0x1528fe=0x0);

}this['widthMap']['push'](_0x1528fe);
this['indices']['push'](_0x248fd9-_0x1528fe);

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
for(var _0x4cff64=new Audio(),_0x41d5af=0x0;
_0x41d5af<ig['Sound']['use']['length'];
_0x41d5af++){
var _0x2b19f2=ig['Sound']['use'][_0x41d5af];
if(_0x4cff64['canPlayType'](_0x2b19f2['mime'])){
this['format']=_0x2b19f2;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x2a1ab0,_0x4a10bc,_0x56b6f2){
var _0x2f4409=ig['prefix']+_0x2a1ab0['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x2a1ab0]){
if(_0x4a10bc&&this['clips'][_0x2a1ab0]['length']<ig['Sound']['channels'])for(_0x4a10bc=this['clips'][_0x2a1ab0]['length'];
_0x4a10bc<ig['Sound']['channels'];
_0x4a10bc++){
var _0x112454=new Audio(_0x2f4409);
_0x112454['load']();
this['clips'][_0x2a1ab0]['push'](_0x112454);

}return this['clips'][_0x2a1ab0][0x0];

}var _0x414338=new Audio(_0x2f4409);
_0x56b6f2&&(_0x414338['addEventListener']('canplaythrough',function _0x1a2fda(_0x1da43b){
_0x414338['removeEventListener']('canplaythrough',_0x1a2fda,!0x1);
_0x56b6f2(_0x2a1ab0,!0x0,_0x1da43b);

},!0x1),_0x414338['addEventListener']('error',function(_0xde0657){
_0x56b6f2(_0x2a1ab0,!0x1,_0xde0657);

},!0x1));
_0x414338['preload']='auto';
_0x414338['load']();
this['clips'][_0x2a1ab0]=[_0x414338];
if(_0x4a10bc)for(_0x4a10bc=0x1;
_0x4a10bc<ig['Sound']['channels'];
_0x4a10bc++)_0x112454=new Audio(_0x2f4409),_0x112454['load'](),this['clips'][_0x2a1ab0]['push'](_0x112454);
return _0x414338;

},'get':function(_0x3541db){
_0x3541db=this['clips'][_0x3541db];
for(var _0xd1b719=0x0,_0x3d7142;
_0x3d7142=_0x3541db[_0xd1b719++];
)if(_0x3d7142['paused']||_0x3d7142['ended'])return _0x3d7142['ended']&&(_0x3d7142['currentTime']=0x0),_0x3d7142;
_0x3541db[0x0]['pause']();
_0x3541db[0x0]['currentTime']=0x0;
return _0x3541db[0x0];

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

},'add':function(_0x3c0a4c,_0x263bc9){
if(ig['Sound']['enabled']){
var _0x14c67e=ig['soundManager']['load'](_0x3c0a4c instanceof ig['Sound']?_0x3c0a4c['path']:_0x3c0a4c,!0x1);
_0x14c67e['loop']=this['_loop'];
_0x14c67e['volume']=this['_volume'];
_0x14c67e['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x14c67e);
_0x263bc9&&(this['namedTracks'][_0x263bc9]=_0x14c67e);
this['currentTrack']||(this['currentTrack']=_0x14c67e);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x1b3da6){
if(_0x1b3da6&&this['namedTracks'][_0x1b3da6])_0x1b3da6=this['namedTracks'][_0x1b3da6],_0x1b3da6!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x1b3da6);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x3cac88){
this['_loop']=_0x3cac88;
for(var _0x581f18 in this['tracks'])this['tracks'][_0x581f18]['loop']=_0x3cac88;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x394e63){
this['_volume']=_0x394e63['limit'](0x0,0x1);
for(var _0x669767 in this['tracks'])this['tracks'][_0x669767]['volume']=this['_volume'];

},'fadeOut':function(_0x1edd1d){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x1edd1d),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x1205ee=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x1205ee?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x1205ee;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x1e597d,_0xbe7904){
this['path']=_0x1e597d;
this['multiChannel']=!0x1!==_0xbe7904;
this['load']();

},'load':function(_0x59a97e){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x59a97e):ig['addResource'](this):_0x59a97e&&_0x59a97e(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x5a8598,_0x4beb3c){
this['gameClass']=_0x5a8598;
this['resources']=_0x4beb3c;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x4014c3=0x0;
_0x4014c3<this['resources']['length'];
_0x4014c3++)this['_unloaded']['push'](this['resources'][_0x4014c3]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x35e825=0x0;
_0x35e825<this['resources']['length'];
_0x35e825++)this['loadResource'](this['resources'][_0x35e825]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x2114e4){
_0x2114e4['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x113663,_0x18f205){
if(_0x18f205)this['_unloaded']['erase'](_0x113663);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x113663;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x48b2c8){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x48b2c8||0x0;

},'set':function(_0x482f51){
this['target']=_0x482f51||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x4526c6=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x4526c6;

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
var _0x269154=Date['now']();
ig['Timer']['time']+=Math['min']((_0x269154-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x269154;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x368566,_0x585fdb,_0x35e4c0,_0x6265b1,_0x282e49){
this['fps']=_0x585fdb;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x368566);
this['resize'](_0x35e4c0,_0x6265b1,_0x282e49);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x4d0eb9,_0x21fc72,_0x510098){
this['width']=_0x4d0eb9;
this['height']=_0x21fc72;
this['scale']=_0x510098||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2e3570){
this['running']?this['newGameClass']=_0x2e3570:this['setGameNow'](_0x2e3570);

},'setGameNow':function(_0x2613de){
ig['game']=new _0x2613de();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x2218d2){
if('function'==typeof _0x2218d2['run'])this['delegate']=_0x2218d2,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this));
this['running']=!0x0;

},'clear':function(_0x31a724){
this['context']['fillStyle']=_0x31a724;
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
'AUTHENTIC':function(_0x4d36e8){
return Math['round'](_0x4d36e8)*this['scale'];

},'SMOOTH':function(_0x251d12){
return Math['round'](_0x251d12*this['scale']);

},'SUBPIXEL':function(_0x4c23f0){
return _0x4c23f0*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x32b31a,_0x370e0d){
ig['setVendorAttribute'](_0x370e0d,'imageSmoothingEnabled',!0x1);
_0x32b31a['style']['imageRendering']='-moz-crisp-edges';
_0x32b31a['style']['imageRendering']='-o-crisp-edges';
_0x32b31a['style']['imageRendering']='-webkit-optimize-contrast';
_0x32b31a['style']['imageRendering']='crisp-edges';
_0x32b31a['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3afe53,_0x5f1188){
ig['setVendorAttribute'](_0x5f1188,'imageSmoothingEnabled',!0x0);
_0x3afe53['style']['imageRendering']='';
_0x3afe53['style']['msInterpolationMode']='';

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
var _0x3d8a4d=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x3d8a4d,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x3d8a4d,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x3d8a4d,!0x1);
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

},'mousewheel':function(_0x1e3ad0){
var _0x57d458=this['bindings'][0x0<(_0x1e3ad0['wheelDelta']?_0x1e3ad0['wheelDelta']:-0x1*_0x1e3ad0['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x57d458&&(this['actions'][_0x57d458]=!0x0,this['presses'][_0x57d458]=!0x0,this['delayedKeyup'][_0x57d458]=!0x0,_0x1e3ad0['stopPropagation'](),_0x1e3ad0['preventDefault']());

},'mousemove':function(_0xd90dad){
var _0x34b974=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x34b974=ig['system']['scale']*(_0x34b974/ ig['system']['realWidth']),_0x3c1471={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3c1471=ig['system']['canvas']['getBoundingClientRect']());
_0xd90dad=_0xd90dad['touches']?_0xd90dad['touches'][0x0]:_0xd90dad;
this['mouse']['x']=(_0xd90dad['clientX']-_0x3c1471['left'])/_0x34b974;
this['mouse']['y']=(_0xd90dad['clientY']-_0x3c1471['top'])/_0x34b974;

},'contextmenu':function(_0x2407db){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x2407db['stopPropagation'](),_0x2407db['preventDefault']());

},'keydown':function(_0x15f6ba){
var _0x145e41=_0x15f6ba['target']['tagName'];
if(!('INPUT'==_0x145e41||'TEXTAREA'==_0x145e41))if(_0x145e41='keydown'==_0x15f6ba['type']?_0x15f6ba['keyCode']:0x2==_0x15f6ba['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x15f6ba['type']||'mousedown'==_0x15f6ba['type'])&&this['mousemove'](_0x15f6ba),_0x145e41=this['bindings'][_0x145e41])this['actions'][_0x145e41]=!0x0,this['locks'][_0x145e41]||(this['presses'][_0x145e41]=!0x0,this['locks'][_0x145e41]=!0x0),_0x15f6ba['stopPropagation'](),_0x15f6ba['preventDefault']();

},'keyup':function(_0x80054c){
var _0xace09e=_0x80054c['target']['tagName'];
if(!('INPUT'==_0xace09e||'TEXTAREA'==_0xace09e))if(_0xace09e=this['bindings']['keyup'==_0x80054c['type']?_0x80054c['keyCode']:0x2==_0x80054c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0xace09e]=!0x0,_0x80054c['stopPropagation'](),_0x80054c['preventDefault']();

},'devicemotion':function(_0x593bfd){
this['accel']=_0x593bfd['accelerationIncludingGravity'];

},'bind':function(_0x2b5461,_0x97677f){
0x0>_0x2b5461?this['initMouse']():0x0<_0x2b5461&&this['initKeyboard']();
this['bindings'][_0x2b5461]=_0x97677f;

},'bindTouch':function(_0x43946c,_0x371608){
var _0xe10433=ig['$'](_0x43946c),_0x1791e7=this;
_0xe10433['addEventListener']('touchstart',function(_0x4cec24){
_0x1791e7['touchStart'](_0x4cec24,_0x371608);

},!0x1);
_0xe10433['addEventListener']('touchend',function(_0x329ab8){
_0x1791e7['touchEnd'](_0x329ab8,_0x371608);

},!0x1);
_0xe10433['addEventListener']('MSPointerDown',function(_0x47b1de){
_0x1791e7['touchStart'](_0x47b1de,_0x371608);

},!0x1);
_0xe10433['addEventListener']('MSPointerUp',function(_0xfdaa75){
_0x1791e7['touchEnd'](_0xfdaa75,_0x371608);

},!0x1);

},'unbind':function(_0xe96168){
this['delayedKeyup'][this['bindings'][_0xe96168]]=!0x0;
this['bindings'][_0xe96168]=null;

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

},'state':function(_0x253dfa){
return this['actions'][_0x253dfa];

},'pressed':function(_0x1ba86e){
return this['presses'][_0x1ba86e];

},'released':function(_0x48bbee){
return!!this['delayedKeyup'][_0x48bbee];

},'clearPressed':function(){
for(var _0x7ddfea in this['delayedKeyup'])this['actions'][_0x7ddfea]=!0x1,this['locks'][_0x7ddfea]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x2c1433,_0x31ae4c){
this['actions'][_0x31ae4c]=!0x0;
this['presses'][_0x31ae4c]=!0x0;
_0x2c1433['stopPropagation']();
_0x2c1433['preventDefault']();
return!0x1;

},'touchEnd':function(_0x450550,_0x464006){
this['delayedKeyup'][_0x464006]=!0x0;
_0x450550['stopPropagation']();
_0x450550['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x5e1917,_0x19e519,_0xcb59db,_0xfb728c,_0x53ff7b,_0x9f9177,_0x4ef459){
ig['system']=new ig['System'](_0x5e1917,_0xcb59db,_0xfb728c,_0x53ff7b,_0x9f9177||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['loader']=new(_0x4ef459||ig['Loader'])(_0x19e519,ig['resources']);
ig['loader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x5e2aa8,_0x29bd95,_0x5729e4){
this['width']=_0x29bd95;
this['height']=_0x5729e4;
this['image']=new ig['Image'](_0x5e2aa8);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3512ad,_0x230b79,_0x44f96e,_0x4d3f54){
this['sheet']=_0x3512ad;
this['pivot']={
'x':_0x3512ad['width']/0x2,'y':_0x3512ad['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x230b79;
this['sequence']=_0x44f96e;
this['stop']=!!_0x4d3f54;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x2a6d6f){
this['timer']['set'](this['frameTime']*-_0x2a6d6f-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0xdce3b7=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0xdce3b7/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0xdce3b7%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x56453c,_0x4f46cc){
var _0x296ad9=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x56453c>ig['system']['width']||_0x4f46cc>ig['system']['height']||(0x0>_0x56453c+_0x296ad9||0x0>_0x4f46cc+_0x296ad9)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x56453c,_0x4f46cc,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x56453c+this['pivot']['x']),ig['system']['getDrawPos'](_0x4f46cc+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x233ea2,_0x30eb4b,_0x4e65c8){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x233ea2;
this['pos']['y']=this['last']['y']=_0x30eb4b;
ig['merge'](this,_0x4e65c8);

},'reset':function(_0x244170,_0x13b32e,_0x541cbf){
var _0x5a9f29=this['constructor']['prototype'];
this['pos']['x']=_0x244170;
this['pos']['y']=_0x13b32e;
this['last']['x']=_0x244170;
this['last']['y']=_0x13b32e;
this['vel']['x']=_0x5a9f29['vel']['x'];
this['vel']['y']=_0x5a9f29['vel']['y'];
this['accel']['x']=_0x5a9f29['accel']['x'];
this['accel']['y']=_0x5a9f29['accel']['y'];
this['health']=_0x5a9f29['health'];
this['_killed']=_0x5a9f29['_killed'];
this['standing']=_0x5a9f29['standing'];
this['type']=_0x5a9f29['type'];
this['checkAgainst']=_0x5a9f29['checkAgainst'];
this['collides']=_0x5a9f29['collides'];
ig['merge'](this,_0x541cbf);

},'addAnim':function(_0x35aecd,_0xd10c0a,_0x29a47e,_0x12939d){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x35aecd+'\x20to.';
_0xd10c0a=new ig['Animation'](this['animSheet'],_0xd10c0a,_0x29a47e,_0x12939d);
this['anims'][_0x35aecd]=_0xd10c0a;
this['currentAnim']||(this['currentAnim']=_0xd10c0a);
return _0xd10c0a;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x140f0e=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x140f0e);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x22559c,_0x206d57,_0x2f26e5,_0x52d272){
return _0x206d57?(_0x22559c+_0x206d57*ig['system']['tick'])['limit'](-_0x52d272,_0x52d272):_0x2f26e5?(_0x206d57=_0x2f26e5*ig['system']['tick'],0x0<_0x22559c-_0x206d57?_0x22559c-_0x206d57:0x0>_0x22559c+_0x206d57?_0x22559c+_0x206d57:0x0):_0x22559c['limit'](-_0x52d272,_0x52d272);

},'handleMovementTrace':function(_0x33da4f){
this['standing']=!0x1;
_0x33da4f['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x33da4f['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x33da4f['collision']['slope']){
var _0x55450f=_0x33da4f['collision']['slope'];
if(0x0<this['bounciness']){
var _0x44ba2a=this['vel']['x']*_0x55450f['nx']+this['vel']['y']*_0x55450f['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x55450f['nx']*_0x44ba2a)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x55450f['ny']*_0x44ba2a)*this['bounciness'];

}else _0x44ba2a=(this['vel']['x']*_0x55450f['x']+this['vel']['y']*_0x55450f['y'])/(_0x55450f['x']*_0x55450f['x']+_0x55450f['y']*_0x55450f['y']),this['vel']['x']=_0x55450f['x']*_0x44ba2a,this['vel']['y']=_0x55450f['y']*_0x44ba2a,_0x55450f=Math['atan2'](_0x55450f['x'],_0x55450f['y']),_0x55450f>this['slopeStanding']['min']&&_0x55450f<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x33da4f['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x5d6201){
this['health']-=_0x5d6201;
0x0>=this['health']&&this['kill']();

},'touches':function(_0xd0564f){
return!(this['pos']['x']>=_0xd0564f['pos']['x']+_0xd0564f['size']['x']||this['pos']['x']+this['size']['x']<=_0xd0564f['pos']['x']||this['pos']['y']>=_0xd0564f['pos']['y']+_0xd0564f['size']['y']||this['pos']['y']+this['size']['y']<=_0xd0564f['pos']['y']);

},'distanceTo':function(_0x31245d){
var _0x29701b=this['pos']['x']+this['size']['x']/0x2-(_0x31245d['pos']['x']+_0x31245d['size']['x']/0x2);
_0x31245d=this['pos']['y']+this['size']['y']/0x2-(_0x31245d['pos']['y']+_0x31245d['size']['y']/0x2);
return Math['sqrt'](_0x29701b*_0x29701b+_0x31245d*_0x31245d);

},'angleTo':function(_0x143ce3){
return Math['atan2'](_0x143ce3['pos']['y']+_0x143ce3['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x143ce3['pos']['x']+_0x143ce3['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x339887,_0x512066){
_0x339887['checkAgainst']&_0x512066['type']&&_0x339887['check'](_0x512066);
_0x512066['checkAgainst']&_0x339887['type']&&_0x512066['check'](_0x339887);
_0x339887['collides']&&_0x512066['collides']&&_0x339887['collides']+_0x512066['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x339887,_0x512066);

};
ig['Entity']['solveCollision']=function(_0x460a60,_0xb1216c){
var _0x5e2527=null;
if(_0x460a60['collides']==ig['Entity']['COLLIDES']['LITE']||_0xb1216c['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5e2527=_0x460a60;
else if(_0xb1216c['collides']==ig['Entity']['COLLIDES']['LITE']||_0x460a60['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x5e2527=_0xb1216c;
_0x460a60['last']['x']+_0x460a60['size']['x']>_0xb1216c['last']['x']&&_0x460a60['last']['x']<_0xb1216c['last']['x']+_0xb1216c['size']['x']?(_0x460a60['last']['y']<_0xb1216c['last']['y']?ig['Entity']['seperateOnYAxis'](_0x460a60,_0xb1216c,_0x5e2527):ig['Entity']['seperateOnYAxis'](_0xb1216c,_0x460a60,_0x5e2527),_0x460a60['collideWith'](_0xb1216c,'y'),_0xb1216c['collideWith'](_0x460a60,'y')):_0x460a60['last']['y']+_0x460a60['size']['y']>_0xb1216c['last']['y']&&_0x460a60['last']['y']<_0xb1216c['last']['y']+_0xb1216c['size']['y']&&(_0x460a60['last']['x']<_0xb1216c['last']['x']?ig['Entity']['seperateOnXAxis'](_0x460a60,_0xb1216c,_0x5e2527):ig['Entity']['seperateOnXAxis'](_0xb1216c,_0x460a60,_0x5e2527),_0x460a60['collideWith'](_0xb1216c,'x'),_0xb1216c['collideWith'](_0x460a60,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x3da3b3,_0x1cc8fd,_0x289c91){
var _0x1aeefd=_0x3da3b3['pos']['x']+_0x3da3b3['size']['x']-_0x1cc8fd['pos']['x'];
_0x289c91?(_0x289c91['vel']['x']=-_0x289c91['vel']['x']*_0x289c91['bounciness']+(_0x3da3b3===_0x289c91?_0x1cc8fd:_0x3da3b3)['vel']['x'],_0x1cc8fd=ig['game']['collisionMap']['trace'](_0x289c91['pos']['x'],_0x289c91['pos']['y'],_0x289c91==_0x3da3b3?-_0x1aeefd:_0x1aeefd,0x0,_0x289c91['size']['x'],_0x289c91['size']['y']),_0x289c91['pos']['x']=_0x1cc8fd['pos']['x']):(_0x289c91=(_0x3da3b3['vel']['x']-_0x1cc8fd['vel']['x'])/0x2,_0x3da3b3['vel']['x']=-_0x289c91,_0x1cc8fd['vel']['x']=_0x289c91,_0x289c91=ig['game']['collisionMap']['trace'](_0x3da3b3['pos']['x'],_0x3da3b3['pos']['y'],-_0x1aeefd/0x2,0x0,_0x3da3b3['size']['x'],_0x3da3b3['size']['y']),_0x3da3b3['pos']['x']=Math['floor'](_0x289c91['pos']['x']),_0x3da3b3=ig['game']['collisionMap']['trace'](_0x1cc8fd['pos']['x'],_0x1cc8fd['pos']['y'],_0x1aeefd/0x2,0x0,_0x1cc8fd['size']['x'],_0x1cc8fd['size']['y']),_0x1cc8fd['pos']['x']=Math['ceil'](_0x3da3b3['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x504bbd,_0x65c0c3,_0x48c7ae){
var _0x49c3de=_0x504bbd['pos']['y']+_0x504bbd['size']['y']-_0x65c0c3['pos']['y'];
if(_0x48c7ae){
_0x65c0c3=_0x504bbd===_0x48c7ae?_0x65c0c3:_0x504bbd;
_0x48c7ae['vel']['y']=-_0x48c7ae['vel']['y']*_0x48c7ae['bounciness']+_0x65c0c3['vel']['y'];
var _0x4e1062=0x0;
_0x48c7ae==_0x504bbd&&Math['abs'](_0x48c7ae['vel']['y']-_0x65c0c3['vel']['y'])<_0x48c7ae['minBounceVelocity']&&(_0x48c7ae['standing']=!0x0,_0x4e1062=_0x65c0c3['vel']['x']*ig['system']['tick']);
_0x504bbd=ig['game']['collisionMap']['trace'](_0x48c7ae['pos']['x'],_0x48c7ae['pos']['y'],_0x4e1062,_0x48c7ae==_0x504bbd?-_0x49c3de:_0x49c3de,_0x48c7ae['size']['x'],_0x48c7ae['size']['y']);
_0x48c7ae['pos']['y']=_0x504bbd['pos']['y'];
_0x48c7ae['pos']['x']=_0x504bbd['pos']['x'];

}else ig['game']['gravity']&&(_0x65c0c3['standing']||0x0<_0x504bbd['vel']['y'])?(_0x48c7ae=ig['game']['collisionMap']['trace'](_0x504bbd['pos']['x'],_0x504bbd['pos']['y'],0x0,-(_0x504bbd['pos']['y']+_0x504bbd['size']['y']-_0x65c0c3['pos']['y']),_0x504bbd['size']['x'],_0x504bbd['size']['y']),_0x504bbd['pos']['y']=_0x48c7ae['pos']['y'],0x0<_0x504bbd['bounciness']&&_0x504bbd['vel']['y']>_0x504bbd['minBounceVelocity']?_0x504bbd['vel']['y']*=-_0x504bbd['bounciness']:(_0x504bbd['standing']=!0x0,_0x504bbd['vel']['y']=0x0)):(_0x48c7ae=(_0x504bbd['vel']['y']-_0x65c0c3['vel']['y'])/0x2,_0x504bbd['vel']['y']=-_0x48c7ae,_0x65c0c3['vel']['y']=_0x48c7ae,_0x4e1062=_0x65c0c3['vel']['x']*ig['system']['tick'],_0x48c7ae=ig['game']['collisionMap']['trace'](_0x504bbd['pos']['x'],_0x504bbd['pos']['y'],_0x4e1062,-_0x49c3de/0x2,_0x504bbd['size']['x'],_0x504bbd['size']['y']),_0x504bbd['pos']['y']=_0x48c7ae['pos']['y'],_0x504bbd=ig['game']['collisionMap']['trace'](_0x65c0c3['pos']['x'],_0x65c0c3['pos']['y'],0x0,_0x49c3de/0x2,_0x65c0c3['size']['x'],_0x65c0c3['size']['y']),_0x65c0c3['pos']['y']=_0x504bbd['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x23e5bd,_0x2a4ff2){
this['tilesize']=_0x23e5bd;
this['data']=_0x2a4ff2;
this['height']=_0x2a4ff2['length'];
this['width']=_0x2a4ff2[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0xe2a730,_0x565b8a){
var _0x31d278=Math['floor'](_0xe2a730/this['tilesize']),_0x46d2a3=Math['floor'](_0x565b8a/this['tilesize']);
return 0x0<=_0x31d278&&_0x31d278<this['width']&&0x0<=_0x46d2a3&&_0x46d2a3<this['height']?this['data'][_0x46d2a3][_0x31d278]:0x0;

},'setTile':function(_0x1a183a,_0x237039,_0x5bd2d0){
_0x1a183a=Math['floor'](_0x1a183a/this['tilesize']);
_0x237039=Math['floor'](_0x237039/this['tilesize']);
0x0<=_0x1a183a&&_0x1a183a<this['width']&&0x0<=_0x237039&&_0x237039<this['height']&&(this['data'][_0x237039][_0x1a183a]=_0x5bd2d0);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x32e395,_0x3782e2,_0x35977e){
this['parent'](_0x32e395,_0x3782e2);
this['tiledef']=_0x35977e||ig['CollisionMap']['defaultTileDef'];
for(var _0x58c687 in this['tiledef'])_0x58c687|0x0>this['lastSlope']&&(this['lastSlope']=_0x58c687|0x0);

},'trace':function(_0x254a25,_0x21fc07,_0x277c33,_0x29429b,_0x5eaec8,_0x92de0){
var _0x42f431={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x254a25,'y':_0x21fc07
},'tile':{
'x':0x0,'y':0x0
}
},_0x25178e=Math['ceil'](Math['max'](Math['abs'](_0x277c33),Math['abs'](_0x29429b))/this['tilesize']);
if(0x1<_0x25178e)for(var _0x46aff3=_0x277c33/_0x25178e,_0x2b1d94=_0x29429b/_0x25178e,_0x25dc9a=0x0;
_0x25dc9a<_0x25178e&&(_0x46aff3||_0x2b1d94)&&!(this['_traceStep'](_0x42f431,_0x254a25,_0x21fc07,_0x46aff3,_0x2b1d94,_0x5eaec8,_0x92de0,_0x277c33,_0x29429b,_0x25dc9a),_0x254a25=_0x42f431['pos']['x'],_0x21fc07=_0x42f431['pos']['y'],_0x42f431['collision']['x']&&(_0x277c33=_0x46aff3=0x0),_0x42f431['collision']['y']&&(_0x29429b=_0x2b1d94=0x0),_0x42f431['collision']['slope']);
_0x25dc9a++);
else this['_traceStep'](_0x42f431,_0x254a25,_0x21fc07,_0x277c33,_0x29429b,_0x5eaec8,_0x92de0,_0x277c33,_0x29429b,0x0);
return _0x42f431;

},'_traceStep':function(_0x1bd85a,_0x179259,_0x3e5ae1,_0x5e6d17,_0x37e1c4,_0x2e3feb,_0xd9c4fe,_0x173066,_0x713485,_0x3e4929){
_0x1bd85a['pos']['x']+=_0x5e6d17;
_0x1bd85a['pos']['y']+=_0x37e1c4;
var _0x296699=0x0;
if(_0x5e6d17){
var _0x13327e=0x0<_0x5e6d17?_0x2e3feb:0x0,_0x4741a2=0x0>_0x5e6d17?this['tilesize']:0x0,_0x296699=Math['max'](Math['floor'](_0x3e5ae1/this['tilesize']),0x0),_0x3a7fd9=Math['min'](Math['ceil']((_0x3e5ae1+_0xd9c4fe)/this['tilesize']),this['height']);
_0x5e6d17=Math['floor']((_0x1bd85a['pos']['x']+_0x13327e)/this['tilesize']);
var _0x28faf6=Math['floor']((_0x179259+_0x13327e)/this['tilesize']);
if(0x0<_0x3e4929||_0x5e6d17==_0x28faf6||0x0>_0x28faf6||_0x28faf6>=this['width'])_0x28faf6=-0x1;
if(0x0<=_0x5e6d17&&_0x5e6d17<this['width'])for(var _0x3bc2d9=_0x296699;
_0x3bc2d9<_0x3a7fd9&&!(-0x1!=_0x28faf6&&(_0x296699=this['data'][_0x3bc2d9][_0x28faf6],0x1<_0x296699&&_0x296699<=this['lastSlope']&&this['_checkTileDef'](_0x1bd85a,_0x296699,_0x179259,_0x3e5ae1,_0x173066,_0x713485,_0x2e3feb,_0xd9c4fe,_0x28faf6,_0x3bc2d9)));
_0x3bc2d9++)if(_0x296699=this['data'][_0x3bc2d9][_0x5e6d17],0x1==_0x296699||_0x296699>this['lastSlope']||0x1<_0x296699&&this['_checkTileDef'](_0x1bd85a,_0x296699,_0x179259,_0x3e5ae1,_0x173066,_0x713485,_0x2e3feb,_0xd9c4fe,_0x5e6d17,_0x3bc2d9)){
if(0x1<_0x296699&&_0x296699<=this['lastSlope']&&_0x1bd85a['collision']['slope'])break;
_0x1bd85a['collision']['x']=!0x0;
_0x1bd85a['tile']['x']=_0x296699;
_0x179259=_0x1bd85a['pos']['x']=_0x5e6d17*this['tilesize']-_0x13327e+_0x4741a2;
_0x173066=0x0;
break;

}
}if(_0x37e1c4){
_0x13327e=0x0<_0x37e1c4?_0xd9c4fe:0x0;
_0x37e1c4=0x0>_0x37e1c4?this['tilesize']:0x0;
_0x296699=Math['max'](Math['floor'](_0x1bd85a['pos']['x']/this['tilesize']),0x0);
_0x4741a2=Math['min'](Math['ceil']((_0x1bd85a['pos']['x']+_0x2e3feb)/this['tilesize']),this['width']);
_0x3bc2d9=Math['floor']((_0x1bd85a['pos']['y']+_0x13327e)/this['tilesize']);
_0x3a7fd9=Math['floor']((_0x3e5ae1+_0x13327e)/this['tilesize']);
if(0x0<_0x3e4929||_0x3bc2d9==_0x3a7fd9||0x0>_0x3a7fd9||_0x3a7fd9>=this['height'])_0x3a7fd9=-0x1;
if(0x0<=_0x3bc2d9&&_0x3bc2d9<this['height'])for(_0x5e6d17=_0x296699;
_0x5e6d17<_0x4741a2&&!(-0x1!=_0x3a7fd9&&(_0x296699=this['data'][_0x3a7fd9][_0x5e6d17],0x1<_0x296699&&_0x296699<=this['lastSlope']&&this['_checkTileDef'](_0x1bd85a,_0x296699,_0x179259,_0x3e5ae1,_0x173066,_0x713485,_0x2e3feb,_0xd9c4fe,_0x5e6d17,_0x3a7fd9)));
_0x5e6d17++)if(_0x296699=this['data'][_0x3bc2d9][_0x5e6d17],0x1==_0x296699||_0x296699>this['lastSlope']||0x1<_0x296699&&this['_checkTileDef'](_0x1bd85a,_0x296699,_0x179259,_0x3e5ae1,_0x173066,_0x713485,_0x2e3feb,_0xd9c4fe,_0x5e6d17,_0x3bc2d9)){
if(0x1<_0x296699&&_0x296699<=this['lastSlope']&&_0x1bd85a['collision']['slope'])break;
_0x1bd85a['collision']['y']=!0x0;
_0x1bd85a['tile']['y']=_0x296699;
_0x1bd85a['pos']['y']=_0x3bc2d9*this['tilesize']-_0x13327e+_0x37e1c4;
break;

}
}
},'_checkTileDef':function(_0xbccc45,_0xaff011,_0x59b2db,_0x20ebff,_0x56f8a4,_0x9e0f4a,_0x4e2dd1,_0x22b27b,_0x5b33da,_0x45a021){
var _0x16bf62=this['tiledef'][_0xaff011];
if(!_0x16bf62)return!0x1;
_0xaff011=(_0x16bf62[0x2]-_0x16bf62[0x0])*this['tilesize'];
var _0x41f0df=(_0x16bf62[0x3]-_0x16bf62[0x1])*this['tilesize'],_0x434728=_0x16bf62[0x4];
_0x4e2dd1=_0x59b2db+_0x56f8a4+(0x0>_0x41f0df?_0x4e2dd1:0x0)-(_0x5b33da+_0x16bf62[0x0])*this['tilesize'];
_0x22b27b=_0x20ebff+_0x9e0f4a+(0x0<_0xaff011?_0x22b27b:0x0)-(_0x45a021+_0x16bf62[0x1])*this['tilesize'];
if(0x0<_0xaff011*_0x22b27b-_0x41f0df*_0x4e2dd1){
if(0x0>_0x56f8a4*-_0x41f0df+_0x9e0f4a*_0xaff011)return _0x434728;
_0x5b33da=Math['sqrt'](_0xaff011*_0xaff011+_0x41f0df*_0x41f0df);
_0x45a021=_0x41f0df/_0x5b33da;
_0x5b33da=-_0xaff011/_0x5b33da;
var _0x48327b=_0x4e2dd1*_0x45a021+_0x22b27b*_0x5b33da,_0x16bf62=_0x45a021*_0x48327b,_0x48327b=_0x5b33da*_0x48327b;
if(_0x16bf62*_0x16bf62+_0x48327b*_0x48327b>=_0x56f8a4*_0x56f8a4+_0x9e0f4a*_0x9e0f4a)return _0x434728||0.5>_0xaff011*(_0x22b27b-_0x9e0f4a)-_0x41f0df*(_0x4e2dd1-_0x56f8a4);
_0xbccc45['pos']['x']=_0x59b2db+_0x56f8a4-_0x16bf62;
_0xbccc45['pos']['y']=_0x20ebff+_0x9e0f4a-_0x48327b;
_0xbccc45['collision']['slope']={
'x':_0xaff011,'y':_0x41f0df,'nx':_0x45a021,'ny':_0x5b33da
};
return!0x0;

}return!0x1;

}
});
var _0x387994=0x1/0x3,_0x9e3bf8=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x9e3bf8,!0x0],6:[0x0,_0x9e3bf8,0x1,_0x387994,!0x0],7:[0x0,_0x387994,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x9e3bf8,0x1,0x1,0x0,!0x0],43:[_0x387994,0x1,_0x9e3bf8,0x0,!0x0],54:[0x0,0x1,_0x387994,0x0,!0x0],27:[0x0,0x0,0x1,_0x387994,!0x0],28:[0x0,_0x387994,0x1,_0x9e3bf8,!0x0],29:[0x0,_0x9e3bf8,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x387994,0x1,!0x0],44:[_0x387994,0x0,_0x9e3bf8,0x1,!0x0],55:[_0x9e3bf8,0x0,0x1,0x1,!0x0],16:[0x1,_0x387994,0x0,0x0,!0x0],17:[0x1,_0x9e3bf8,0x0,_0x387994,!0x0],18:[0x1,0x1,0x0,_0x9e3bf8,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x387994,0x1,0x0,0x0,!0x0],41:[_0x9e3bf8,0x1,_0x387994,0x0,!0x0],52:[0x1,0x1,_0x9e3bf8,0x0,!0x0],38:[0x1,_0x9e3bf8,0x0,0x1,!0x0],39:[0x1,_0x387994,0x0,_0x9e3bf8,!0x0],40:[0x1,0x0,0x0,_0x387994,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x9e3bf8,0x1,!0x0],42:[_0x9e3bf8,0x0,_0x387994,0x1,!0x0],53:[_0x387994,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x32aa5e,_0x7fb344,_0x1b86ca,_0x100493){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x32aa5e+_0x1b86ca,'y':_0x7fb344+_0x100493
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

},'init':function(_0x3162f7,_0x435d7b,_0x2d7dc3){
this['parent'](_0x3162f7,_0x435d7b);
this['setTileset'](_0x2d7dc3);

},'setTileset':function(_0x45ac2c){
this['tilesetName']=_0x45ac2c instanceof ig['Image']?_0x45ac2c['path']:_0x45ac2c;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x584f14,_0x4cecf1){
this['scroll']['x']=_0x584f14/this['distance'];
this['scroll']['y']=_0x4cecf1/this['distance'];

},'preRenderMapToChunks':function(){
var _0x151bad=this['width']*this['tilesize']*ig['system']['scale'],_0x5a1577=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x151bad,_0x5a1577),this['chunkSize']);
var _0x30036a=Math['ceil'](_0x151bad/this['chunkSize']),_0x198d01=Math['ceil'](_0x5a1577/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x5f5770=0x0;
_0x5f5770<_0x198d01;
_0x5f5770++){
this['preRenderedChunks'][_0x5f5770]=[];
for(var _0x1f4a11=0x0;
_0x1f4a11<_0x30036a;
_0x1f4a11++)this['preRenderedChunks'][_0x5f5770][_0x1f4a11]=this['preRenderChunk'](_0x1f4a11,_0x5f5770,_0x1f4a11==_0x30036a-0x1?_0x151bad-_0x1f4a11*this['chunkSize']:this['chunkSize'],_0x5f5770==_0x198d01-0x1?_0x5a1577-_0x5f5770*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x32e6a7,_0x1761a5,_0x28c23a,_0x4767ae){
var _0x1d1849=_0x28c23a/this['tilesize']/ ig['system']['scale']+0x1,_0x4ff539=_0x4767ae/this['tilesize']/ ig['system']['scale']+0x1,_0x9bea60=_0x32e6a7*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x8a9665=_0x1761a5*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x32e6a7=Math['floor'](_0x32e6a7*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x1761a5=Math['floor'](_0x1761a5*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x2695f5=ig['$new']('canvas');
_0x2695f5['width']=_0x28c23a;
_0x2695f5['height']=_0x4767ae;
_0x2695f5['retinaResolutionEnabled']=!0x1;
_0x4767ae=_0x2695f5['getContext']('2d');
ig['System']['scaleMode'](_0x2695f5,_0x4767ae);
_0x28c23a=ig['system']['context'];
ig['system']['context']=_0x4767ae;
for(_0x4767ae=0x0;
_0x4767ae<_0x1d1849;
_0x4767ae++)for(var _0x80c946=0x0;
_0x80c946<_0x4ff539;
_0x80c946++)if(_0x4767ae+_0x32e6a7<this['width']&&_0x80c946+_0x1761a5<this['height']){
var _0x419fab=this['data'][_0x80c946+_0x1761a5][_0x4767ae+_0x32e6a7];
_0x419fab&&this['tiles']['drawTile'](_0x4767ae*this['tilesize']-_0x9bea60,_0x80c946*this['tilesize']-_0x8a9665,_0x419fab-0x1,this['tilesize']);

}ig['system']['context']=_0x28c23a;
return _0x2695f5;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2213a2=ig['system']['getDrawPos'](this['scroll']['x']),_0x37c1a0=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x2b9e68=this['width']*this['tilesize']*ig['system']['scale'],_0x2213a2=(_0x2213a2%_0x2b9e68+_0x2b9e68)%_0x2b9e68,_0x2b9e68=this['height']*this['tilesize']*ig['system']['scale'],_0x37c1a0=(_0x37c1a0%_0x2b9e68+_0x2b9e68)%_0x2b9e68;
var _0x2b9e68=Math['max'](Math['floor'](_0x2213a2/this['chunkSize']),0x0),_0x8edc69=Math['max'](Math['floor'](_0x37c1a0/this['chunkSize']),0x0),_0x4c3bdf=Math['ceil']((_0x2213a2+ig['system']['realWidth'])/this['chunkSize']),_0x3db72c=Math['ceil']((_0x37c1a0+ig['system']['realHeight'])/this['chunkSize']),_0x18f188=this['preRenderedChunks'][0x0]['length'],_0x47f76d=this['preRenderedChunks']['length'];
this['repeat']||(_0x4c3bdf=Math['min'](_0x4c3bdf,_0x18f188),_0x3db72c=Math['min'](_0x3db72c,_0x47f76d));
for(var _0x3aac90=0x0;
_0x8edc69<_0x3db72c;
_0x8edc69++){
for(var _0x5c715f=0x0,_0x2b97b1=_0x2b9e68;
_0x2b97b1<_0x4c3bdf;
_0x2b97b1++){
var _0x1cf7ec=this['preRenderedChunks'][_0x8edc69%_0x47f76d][_0x2b97b1%_0x18f188],_0x1c9452=-_0x2213a2+_0x2b97b1*this['chunkSize']-_0x5c715f,_0x3b0c45=-_0x37c1a0+_0x8edc69*this['chunkSize']-_0x3aac90;
ig['system']['context']['drawImage'](_0x1cf7ec,_0x1c9452,_0x3b0c45);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x1c9452,_0x3b0c45,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x1cf7ec['width']<this['chunkSize']&&_0x1c9452+_0x1cf7ec['width']<ig['system']['realWidth']&&(_0x5c715f+=this['chunkSize']-_0x1cf7ec['width'],_0x4c3bdf++);

}this['repeat']&&_0x1cf7ec['height']<this['chunkSize']&&_0x3b0c45+_0x1cf7ec['height']<ig['system']['realHeight']&&(_0x3aac90+=this['chunkSize']-_0x1cf7ec['height'],_0x3db72c++);

}
},'drawTiled':function(){
for(var _0x371ebb=0x0,_0x5879c9=null,_0x6ab7=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x4e5b3e=(this['scroll']['y']/this['tilesize'])['toInt'](),_0xf3dbf5=this['scroll']['x']%this['tilesize'],_0x249d4e=this['scroll']['y']%this['tilesize'],_0x52ca69=-_0xf3dbf5-this['tilesize'],_0xf3dbf5=ig['system']['width']+this['tilesize']-_0xf3dbf5,_0xa62d1b=ig['system']['height']+this['tilesize']-_0x249d4e,_0x562832=-0x1,_0x249d4e=-_0x249d4e-this['tilesize'];
_0x249d4e<_0xa62d1b;
_0x562832++,_0x249d4e+=this['tilesize']){
var _0xb2cfbf=_0x562832+_0x4e5b3e;
if(_0xb2cfbf>=this['height']||0x0>_0xb2cfbf){
if(!this['repeat'])continue;
_0xb2cfbf=(_0xb2cfbf%this['height']+this['height'])%this['height'];

}for(var _0x3fb00c=-0x1,_0x131c06=_0x52ca69;
_0x131c06<_0xf3dbf5;
_0x3fb00c++,_0x131c06+=this['tilesize']){
_0x371ebb=_0x3fb00c+_0x6ab7;
if(_0x371ebb>=this['width']||0x0>_0x371ebb){
if(!this['repeat'])continue;
_0x371ebb=(_0x371ebb%this['width']+this['width'])%this['width'];

}if(_0x371ebb=this['data'][_0xb2cfbf][_0x371ebb])(_0x5879c9=this['anims'][_0x371ebb-0x1])?_0x5879c9['draw'](_0x131c06,_0x249d4e):this['tiles']['drawTile'](_0x131c06,_0x249d4e,_0x371ebb-0x1,this['tilesize']);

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

},'loadLevel':function(_0x545b47){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x165943=0x0;
_0x165943<_0x545b47['entities']['length'];
_0x165943++){
var _0x41fde2=_0x545b47['entities'][_0x165943];
this['spawnEntity'](_0x41fde2['type'],_0x41fde2['x'],_0x41fde2['y'],_0x41fde2['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x165943=0x0;
_0x165943<_0x545b47['layer']['length'];
_0x165943++)if(_0x41fde2=_0x545b47['layer'][_0x165943],'collision'==_0x41fde2['name'])this['collisionMap']=new ig['CollisionMap'](_0x41fde2['tilesize'],_0x41fde2['data']);
else{
var _0x30796a=new ig['BackgroundMap'](_0x41fde2['tilesize'],_0x41fde2['data'],_0x41fde2['tilesetName']);
_0x30796a['anims']=this['backgroundAnims'][_0x41fde2['tilesetName']]||{

};
_0x30796a['repeat']=_0x41fde2['repeat'];
_0x30796a['distance']=_0x41fde2['distance'];
_0x30796a['foreground']=!!_0x41fde2['foreground'];
_0x30796a['preRender']=!!_0x41fde2['preRender'];
_0x30796a['name']=_0x41fde2['name'];
this['backgroundMaps']['push'](_0x30796a);

}for(_0x165943=0x0;
_0x165943<this['entities']['length'];
_0x165943++)this['entities'][_0x165943]['ready']();

},'loadLevelDeferred':function(_0x3e5ec5){
this['_levelToLoad']=_0x3e5ec5;

},'getMapByName':function(_0x4ea16f){
if('collision'==_0x4ea16f)return this['collisionMap'];
for(var _0xd317cc=0x0;
_0xd317cc<this['backgroundMaps']['length'];
_0xd317cc++)if(this['backgroundMaps'][_0xd317cc]['name']==_0x4ea16f)return this['backgroundMaps'][_0xd317cc];
return null;

},'getEntityByName':function(_0x14bf53){
return this['namedEntities'][_0x14bf53];

},'getEntitiesByType':function(_0x52e740){
_0x52e740='string'===typeof _0x52e740?ig['global'][_0x52e740]:_0x52e740;
for(var _0xcf657f=[],_0x5ef39a=0x0;
_0x5ef39a<this['entities']['length'];
_0x5ef39a++){
var _0x5dc99b=this['entities'][_0x5ef39a];
_0x5dc99b instanceof _0x52e740&&!_0x5dc99b['_killed']&&_0xcf657f['push'](_0x5dc99b);

}return _0xcf657f;

},'spawnEntity':function(_0x9e18ea,_0x476a59,_0xbfa42f,_0x36eeeb){
var _0x101999='string'===typeof _0x9e18ea?ig['global'][_0x9e18ea]:_0x9e18ea;
if(!_0x101999)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x9e18ea;
_0x9e18ea=new _0x101999(_0x476a59,_0xbfa42f,_0x36eeeb||{

});
this['entities']['push'](_0x9e18ea);
_0x9e18ea['name']&&(this['namedEntities'][_0x9e18ea['name']]=_0x9e18ea);
return _0x9e18ea;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x3b3ab9){
_0x3b3ab9['name']&&delete this['namedEntities'][_0x3b3ab9['name']];
_0x3b3ab9['_killed']=!0x0;
_0x3b3ab9['type']=ig['Entity']['TYPE']['NONE'];
_0x3b3ab9['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x3b3ab9['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x3b3ab9);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x4b4eeb=0x0;
_0x4b4eeb<this['_deferredKill']['length'];
_0x4b4eeb++)this['_deferredKill'][_0x4b4eeb]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x4b4eeb]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x195e59 in this['backgroundAnims']){
var _0x4b4eeb=this['backgroundAnims'][_0x195e59],_0x24e4ee;
for(_0x24e4ee in _0x4b4eeb)_0x4b4eeb[_0x24e4ee]['update']();

}
},'updateEntities':function(){
for(var _0x118039=0x0;
_0x118039<this['entities']['length'];
_0x118039++){
var _0x21d191=this['entities'][_0x118039];
_0x21d191['_killed']||_0x21d191['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x119f43;
for(_0x119f43=0x0;
_0x119f43<this['backgroundMaps']['length'];
_0x119f43++){
var _0xa30347=this['backgroundMaps'][_0x119f43];
if(_0xa30347['foreground'])break;
_0xa30347['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0xa30347['draw']();

}this['drawEntities']();
for(_0x119f43;
_0x119f43<this['backgroundMaps']['length'];
_0x119f43++)_0xa30347=this['backgroundMaps'][_0x119f43],_0xa30347['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xa30347['draw']();

},'drawEntities':function(){
for(var _0xbb7cc1=0x0;
_0xbb7cc1<this['entities']['length'];
_0xbb7cc1++)this['entities'][_0xbb7cc1]['draw']();

},'checkEntities':function(){
for(var _0x5ac4e1={

},_0x2fa811=0x0;
_0x2fa811<this['entities']['length'];
_0x2fa811++){
var _0x3107ca=this['entities'][_0x2fa811];
if(!(_0x3107ca['type']==ig['Entity']['TYPE']['NONE']&&_0x3107ca['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3107ca['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x1977b7={

},_0xfaa824=Math['floor'](_0x3107ca['pos']['y']/this['cellSize']),_0x2fe004=Math['floor']((_0x3107ca['pos']['x']+_0x3107ca['size']['x'])/this['cellSize'])+0x1,_0x416d45=Math['floor']((_0x3107ca['pos']['y']+_0x3107ca['size']['y'])/this['cellSize'])+0x1,_0x57207e=Math['floor'](_0x3107ca['pos']['x']/this['cellSize']);
_0x57207e<_0x2fe004;
_0x57207e++)for(var _0x17efef=_0xfaa824;
_0x17efef<_0x416d45;
_0x17efef++)if(_0x5ac4e1[_0x57207e])if(_0x5ac4e1[_0x57207e][_0x17efef]){
for(var _0xf7744d=_0x5ac4e1[_0x57207e][_0x17efef],_0x54defe=0x0;
_0x54defe<_0xf7744d['length'];
_0x54defe++)_0x3107ca['touches'](_0xf7744d[_0x54defe])&&!_0x1977b7[_0xf7744d[_0x54defe]['id']]&&(_0x1977b7[_0xf7744d[_0x54defe]['id']]=!0x0,ig['Entity']['checkPair'](_0x3107ca,_0xf7744d[_0x54defe]));
_0xf7744d['push'](_0x3107ca);

}else _0x5ac4e1[_0x57207e][_0x17efef]=[_0x3107ca];
else _0x5ac4e1[_0x57207e]={

},_0x5ac4e1[_0x57207e][_0x17efef]=[_0x3107ca];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x574c1a,_0x701215){
return _0x574c1a['zIndex']-_0x701215['zIndex'];

},'POS_X':function(_0x5b2fcc,_0x2efb4b){
return _0x5b2fcc['pos']['x']+_0x5b2fcc['size']['x']-(_0x2efb4b['pos']['x']+_0x2efb4b['size']['x']);

},'POS_Y':function(_0xae9793,_0x25fcb2){
return _0xae9793['pos']['y']+_0xae9793['size']['y']-(_0x25fcb2['pos']['y']+_0x25fcb2['size']['y']);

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

},'isSet':function(_0x4806bd){
return null!==this['get'](_0x4806bd);

},'initUnset':function(_0x56c9e0,_0x1f301a){
null===this['get'](_0x56c9e0)&&this['set'](_0x56c9e0,_0x1f301a);

},'get':function(_0x40c5f9){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x40c5f9));

}catch(_0x8d988a){
return window['localStorage']['getItem'](_0x40c5f9);

}
},'getInt':function(_0x2928fa){
return~~this['get'](_0x2928fa);

},'getFloat':function(_0x247b43){
return parseFloat(this['get'](_0x247b43));

},'getBool':function(_0x3523c){
return!!this['get'](_0x3523c);

},'key':function(_0x186705){
return this['isCapable']()?window['localStorage']['key'](_0x186705):null;

},'set':function(_0x1f2880,_0x122c2e){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1f2880,JSON['stringify'](_0x122c2e));

}catch(_0x342610){
console['log'](_0x342610);

}
},'setHighest':function(_0x2addd1,_0x4ae92b){
_0x4ae92b>this['getFloat'](_0x2addd1)&&this['set'](_0x2addd1,_0x4ae92b);

},'remove':function(_0x49d757){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x49d757);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x20f514,_0x572cc2){
this['x']=_0x20f514||0x0;
this['y']=_0x572cc2||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x45acd1){
typeof _0x45acd1===this['valType']&&(this['y']=_0x45acd1);
return this['y'];

},'col':function(_0x10c435){
typeof _0x10c435===this['valType']&&(this['x']=_0x10c435);
return this['x'];

},'add':function(_0x37e751){
_0x37e751 instanceof Vector2?(this['x']+=_0x37e751['x'],this['y']+=_0x37e751['y']):(this['x']+=_0x37e751,this['y']+=_0x37e751);
return this;

},'sub':function(_0xa299da){
_0xa299da instanceof Vector2?(this['x']-=_0xa299da['x'],this['y']-=_0xa299da['y']):(this['x']-=_0xa299da,this['y']-=_0xa299da);
return this;

},'mul':function(_0x530b99){
_0x530b99 instanceof Vector2?(this['x']*=_0x530b99['x'],this['y']*=_0x530b99['y']):(this['x']*=_0x530b99,this['y']*=_0x530b99);
return this;

},'div':function(_0x27208d){
_0x27208d instanceof Vector2?(0x0!=_0x27208d['x']&&(this['x']/=_0x27208d['x']),0x0!=_0x27208d['y']&&(this['y']/=_0x27208d['y'])):0x0!=_0x27208d&&(this['x']/=_0x27208d,this['y']/=_0x27208d);
return this;

},'equals':function(_0xb82a9b){
return this['x']==_0xb82a9b['x']&&this['y']==_0xb82a9b['y'];

},'dot':function(_0xcf0a76){
return this['x']*_0xcf0a76['x']+this['y']*_0xcf0a76['y'];

},'cross':function(_0x3b2eca){
return this['x']*_0x3b2eca['y']-this['y']*_0x3b2eca['x'];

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

},'angleTo':function(_0x820a68){
return Math['acos'](this['dot'](_0x820a68)/(this['length']()*_0x820a68['length']()));

},'toArray':function(_0x27823a){
return[this['x'],this['y']]['slice'](0x0,_0x27823a||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x40457b,_0x203c43){
this['x']=_0x40457b;
this['y']=_0x203c43;
return this;

},'unit':function(){
var _0x2d281e=this['length']();
if(0x0<_0x2d281e)return new Vector2(this['x']/_0x2d281e,this['y']/_0x2d281e);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x3ac3d8=this['x'];
this['x']=-this['y'];
this['y']=_0x3ac3d8;
return this;

},'turnLeft':function(){
var _0x341587=this['x'];
this['x']=this['y'];
this['y']=-_0x341587;
return this;

},'rotate':function(_0x347943){
var _0x5293a6=this['clone']();
this['x']=_0x5293a6['x']*Math['cos'](_0x347943)-_0x5293a6['y']*Math['sin'](_0x347943);
this['y']=_0x5293a6['x']*Math['sin'](_0x347943)+_0x5293a6['y']*Math['cos'](_0x347943);
return this;

}
};
Vector2['negative']=function(_0x197b72){
return new Vector2(-_0x197b72['x'],-_0x197b72['y']);

};
Vector2['add']=function(_0xa1f874,_0x498288){
return _0x498288 instanceof Vector2?new Vector2(_0xa1f874['x']+_0x498288['x'],_0xa1f874['y']+_0x498288['y']):new Vector2(_0xa1f874['x']+v,_0xa1f874['y']+v);

};
Vector2['subtract']=function(_0x209c23,_0x4611cb){
return _0x4611cb instanceof Vector2?new Vector2(_0x209c23['x']-_0x4611cb['x'],_0x209c23['y']-_0x4611cb['y']):new Vector2(_0x209c23['x']-v,_0x209c23['y']-v);

};
Vector2['multiply']=function(_0x3dcdfe,_0x44310e){
return _0x44310e instanceof Vector2?new Vector2(_0x3dcdfe['x']*_0x44310e['x'],_0x3dcdfe['y']*_0x44310e['y']):new Vector2(_0x3dcdfe['x']*v,_0x3dcdfe['y']*v);

};
Vector2['divide']=function(_0x44b5ca,_0x1e1c9a){
return _0x1e1c9a instanceof Vector2?new Vector2(_0x44b5ca['x']/_0x1e1c9a['x'],_0x44b5ca['y']/_0x1e1c9a['y']):new Vector2(_0x44b5ca['x']/v,_0x44b5ca['y']/v);

};
Vector2['equals']=function(_0xf95b3,_0x41fe68){
return _0xf95b3['x']==_0x41fe68['x']&&_0xf95b3['y']==_0x41fe68['y'];

};
Vector2['dot']=function(_0xfde58d,_0x1fdb5a){
return _0xfde58d['x']*_0x1fdb5a['x']+_0xfde58d['y']*_0x1fdb5a['y'];

};
Vector2['cross']=function(_0x5d7638,_0x1f0e6b){
return _0x5d7638['x']*_0x1f0e6b['y']-_0x5d7638['y']*_0x1f0e6b['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.io.mouse')['requires']('plugins.data.vector')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x4f2f29 in this['bindings']){
this[_0x4f2f29]=_0x4f2f29;
for(var _0x3d3cbe=0x0;
_0x3d3cbe<this['bindings'][_0x4f2f29]['length'];
_0x3d3cbe++)ig['input']['bind'](this['bindings'][_0x4f2f29][_0x3d3cbe],_0x4f2f29);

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
for(var _0x119ec9 in this['bindings']){
this[_0x119ec9]=_0x119ec9;
for(var _0x38293b=0x0;
_0x38293b<this['bindings'][_0x119ec9]['length'];
_0x38293b++)ig['input']['bind'](this['bindings'][_0x119ec9][_0x38293b],_0x119ec9);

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
var _0x14e112=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x14e112&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x14e112;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x4262f6){
return'object'==typeof _0x4262f6?_0x4262f6['pressed']:0x1==_0x4262f6;

},'buttonDown':function(_0x51945a){
if(_0x51945a=this['bindings'][_0x51945a])this['states'][_0x51945a]=!0x0,this['downLocks'][_0x51945a]||(this['presses'][_0x51945a]=!0x0,this['downLocks'][_0x51945a]=!0x0);

},'buttonUp':function(_0x11bcf7){
if((_0x11bcf7=this['bindings'][_0x11bcf7])&&this['downLocks'][_0x11bcf7]&&!this['upLocks'][_0x11bcf7])this['states'][_0x11bcf7]=!0x1,this['releases'][_0x11bcf7]=!0x0,this['upLocks'][_0x11bcf7]=!0x0;

},'clearPressed':function(){
for(var _0x3d847c in this['releases'])this['states'][_0x3d847c]=!0x1,this['downLocks'][_0x3d847c]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x1d191c,_0x4e2b42){
this['bindings'][_0x1d191c]=_0x4e2b42;

},'unbind':function(_0x75c11){
this['releases'][this['bindings'][_0x75c11]]=!0x0;
this['bindings'][_0x75c11]=null;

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

},'state':function(_0x3f4097){
return this['states'][_0x3f4097];

},'pressed':function(_0x10827b){
return this['presses'][_0x10827b];

},'released':function(_0x197f5c){
return this['releases'][_0x197f5c];

},'clamp':function(_0x5ac6ed,_0x9a4955,_0x5564dd){
return _0x5ac6ed<_0x9a4955?_0x9a4955:_0x5ac6ed>_0x5564dd?_0x5564dd:_0x5ac6ed;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x3d715f in this['bindings']){
for(var _0x2bd000=!0x1,_0x307b6a=0x0;
_0x307b6a<this['list']['length'];
_0x307b6a++){
var _0xf93d79=this['list'][_0x307b6a];
if(_0xf93d79&&_0xf93d79['buttons']&&this['buttonPressed'](_0xf93d79['buttons'][_0x3d715f])){
_0x2bd000=!0x0;
break;

}
}_0x2bd000?this['buttonDown'](_0x3d715f):this['buttonUp'](_0x3d715f);

}for(_0x307b6a=0x0;
_0x307b6a<this['list']['length'];
_0x307b6a++)if((_0xf93d79=this['list'][_0x307b6a])&&_0xf93d79['axes']){
_0x3d715f=_0xf93d79['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x2bd000=_0xf93d79['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x2c004e=_0xf93d79['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0xf93d79=_0xf93d79['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3d715f)?0x0:_0x3d715f;
this['leftStick']['y']+=isNaN(_0x2bd000)?0x0:_0x2bd000;
this['rightStick']['x']+=isNaN(_0x2c004e)?0x0:_0x2c004e;
this['rightStick']['y']+=isNaN(_0xf93d79)?0x0:_0xf93d79;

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
for(var _0x400656 in this['bindings'])for(var _0x109777=0x0;
_0x109777<this['bindings'][_0x400656]['length'];
_0x109777++)ig['gamepadInput']['bind'](this['bindings'][_0x400656][_0x109777],_0x400656);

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
for(var _0x2dee06=[],_0x579622=0x0;
_0x579622<ig['multitouchInput']['touches']['length'];
_0x579622++){
var _0x38e8aa=ig['multitouchInput']['touches'][_0x579622];
_0x2dee06['push']({
'x':_0x38e8aa['x'],'y':_0x38e8aa['y']
});

}return _0x2dee06;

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

},'touchmove':function(_0xcd03de){
if(ig['ua']['touchDevice']){
var _0x43f09b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x23b446=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x43f09b=ig['system']['scale']*(_0x43f09b/ ig['system']['realWidth']),_0x23b446=ig['system']['scale']*(_0x23b446/ ig['system']['realHeight']);
if(_0xcd03de['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0xcd03de['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xf20037={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xf20037=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3e5e61=0x0;
_0x3e5e61<_0xcd03de['touches']['length'];
_0x3e5e61++){
var _0x15a5f8=_0xcd03de['touches'][_0x3e5e61];
_0x15a5f8&&this['touches']['push']({
'x':(_0x15a5f8['clientX']-_0xf20037['left'])/_0x43f09b,'y':(_0x15a5f8['clientY']-_0xf20037['top'])/_0x23b446
});

}
}else this['windowMove'](_0xcd03de);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5a0d7c){

}
},'touchdown':function(_0x3d00b4){
var _0x462d7d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1338f7=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x462d7d=ig['system']['scale']*(_0x462d7d/ ig['system']['realWidth']),_0x1338f7=ig['system']['scale']*(_0x1338f7/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x3d00b4);
else if(ig['ua']['touchDevice']&&_0x3d00b4['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3d00b4['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x88f2fa={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x88f2fa=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x23ad25=0x0;
_0x23ad25<_0x3d00b4['touches']['length'];
_0x23ad25++){
var _0x1fc234=_0x3d00b4['touches'][_0x23ad25];
_0x1fc234&&this['touches']['push']({
'x':(_0x1fc234['clientX']-_0x88f2fa['left'])/_0x462d7d,'y':(_0x1fc234['clientY']-_0x88f2fa['top'])/_0x1338f7
});

}
}
},'touchup':function(_0xc65bd3){
var _0x4b8f2e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x4b8f2e=ig['system']['scale']*(_0x4b8f2e/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0xc65bd3);
else{
this['lastEventUp']=_0xc65bd3;
var _0x52e475={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x52e475=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0xc65bd3=(_0xc65bd3['changedTouches'][0x0]['clientX']-_0x52e475['left'])/_0x4b8f2e;
for(_0x4b8f2e=0x0;
_0x4b8f2e<this['touches']['length'];
_0x4b8f2e++)this['touches'][_0x4b8f2e]['x']>=_0xc65bd3-0x28&&this['touches'][_0x4b8f2e]['x']<=_0xc65bd3+0x28&&this['touches']['splice'](_0x4b8f2e,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x542bc9){

}
},'windowKeyDown':function(_0x388999){
var _0x343e49=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1ea1c3=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x343e49=ig['system']['scale']*(_0x343e49/ ig['system']['realWidth']),_0x1ea1c3=ig['system']['scale']*(_0x1ea1c3/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4e9da5={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4e9da5=ig['system']['canvas']['getBoundingClientRect']());
_0x388999=_0x388999['changedTouches']?_0x388999['changedTouches']:[_0x388999];
for(var _0xe75cad=0x0;
_0xe75cad<_0x388999['length'];
++_0xe75cad){
for(var _0x246ec4=_0x388999[_0xe75cad],_0x2e7362='undefined'!=typeof _0x246ec4['identifier']?_0x246ec4['identifier']:'undefined'!=typeof _0x246ec4['pointerId']?_0x246ec4['pointerId']:0x1,_0x5e9d27=(_0x246ec4['clientX']-_0x4e9da5['left'])/_0x343e49,_0x246ec4=(_0x246ec4['clientY']-_0x4e9da5['top'])/_0x1ea1c3,_0x10799c=0x0;
_0x10799c<this['touches']['length'];
++_0x10799c)this['touches'][_0x10799c]['identifier']==_0x2e7362&&this['touches']['splice'](_0x10799c,0x1);
this['touches']['push']({
'x':_0x5e9d27,'y':_0x246ec4,'identifier':_0x2e7362
});

}for(_0x343e49=0x0;
_0x343e49<this['touches']['length'];
_0x343e49++);

}
},'windowKeyUp':function(_0xe22168){
_0xe22168='undefined'!=typeof _0xe22168['identifier']?_0xe22168['identifier']:'undefined'!=typeof _0xe22168['pointerId']?_0xe22168['pointerId']:0x1;
for(var _0x187c5e=0x0;
_0x187c5e<this['touches']['length'];
++_0x187c5e)this['touches'][_0x187c5e]['identifier']==_0xe22168&&this['touches']['splice'](_0x187c5e,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1f1cfb){

}
},'windowMove':function(_0x2f3d51){
var _0x5704bf=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5a370b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5704bf=ig['system']['scale']*(_0x5704bf/ ig['system']['realWidth']),_0x5a370b=ig['system']['scale']*(_0x5a370b/ ig['system']['realHeight']),_0x2b9fac={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2b9fac=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x3669fe='undefined'!=typeof _0x2f3d51['identifier']?_0x2f3d51['identifier']:'undefined'!=typeof _0x2f3d51['pointerId']?_0x2f3d51['pointerId']:0x1,_0x3cdb82=0x0;
_0x3cdb82<this['touches']['length'];
++_0x3cdb82)if(this['touches'][_0x3cdb82]['identifier']==_0x3669fe){
var _0x164ea1=(_0x2f3d51['clientY']-_0x2b9fac['top'])/_0x5a370b;
this['touches'][_0x3cdb82]['x']=(_0x2f3d51['clientX']-_0x2b9fac['left'])/_0x5704bf;
this['touches'][_0x3cdb82]['y']=_0x164ea1;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3876df){

}
},'clear':function(){
for(var _0x199e71=0x0;
_0x199e71<this['released']['length'];
++_0x199e71)this['released'][_0x199e71]&&(this['released']['splice'](_0x199e71,0x1),_0x199e71--);

},'pollMultitouch':function(_0x2accbe){
!this['multitouchCapable']&&0x1<_0x2accbe&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x5c8a0f,_0xe396d9){
for(var _0x4afe55=0x0;
_0x4afe55<_0xe396d9['length'];
_0x4afe55++)for(var _0x19f00f=0x0;
_0x19f00f<_0x5c8a0f['length'];
_0x19f00f++)_0x5c8a0f[_0x19f00f]['identifier']===_0xe396d9[_0x4afe55]['identifier']&&(_0x5c8a0f['splice'](_0x19f00f,0x1),_0x19f00f--);

},'updateSizeProperties':function(){
var _0x2d3971=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x553b62=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x2d3971/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0x553b62/ ig['system']['realHeight']);

},'upgrade':function(_0x4210ae,_0xb66d18,_0x9f8413){
var _0x3ba0ee={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3ba0ee=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1509ef=(_0x9f8413['clientX']-_0x3ba0ee['left'])/this['scaleX'],_0x3ba0ee=(_0x9f8413['clientY']-_0x3ba0ee['top'])/this['scaleY'],_0x3aca31=0x0;
_0x3aca31<_0x4210ae['length'];
_0x3aca31++)if(void 0x0!==typeof _0x4210ae[_0x3aca31]['identifier']&&void 0x0!==typeof _0x9f8413['identifier']&&_0x9f8413['identifier']===_0x4210ae[_0x3aca31]['identifier']){
_0x4210ae['splice'](_0x3aca31,0x1);
_0xb66d18['push']({
'identifier':_0x9f8413['identifier'],'x':_0x1509ef,'y':_0x3ba0ee
});
break;

}
},'updateArray':function(_0x2ecde8,_0x5825a4){
var _0x34c213={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x34c213=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x487367=(_0x5825a4['clientX']-_0x34c213['left'])/this['scaleX'],_0x34c213=(_0x5825a4['clientY']-_0x34c213['top'])/this['scaleY'],_0x5c3cf8=0x0;
_0x5c3cf8<_0x2ecde8['length'];
_0x5c3cf8++)if(void 0x0!==typeof _0x2ecde8[_0x5c3cf8]['identifier']&&void 0x0!==typeof _0x5825a4['identifier']&&_0x5825a4['identifier']===_0x2ecde8[_0x5c3cf8]['identifier']){
_0x2ecde8[_0x5c3cf8]['x']=_0x487367;
_0x2ecde8[_0x5c3cf8]['y']=_0x34c213;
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

},'initUnset':function(_0x2c59d5,_0x4d21fb){
null===this['get'](_0x2c59d5)&&this['set'](_0x2c59d5,_0x4d21fb);

},'set':function(_0x1e362c,_0x304549){
this['tempData'][_0x1e362c]=JSON['stringify'](_0x304549);

},'setHighest':function(_0x4ffdf6,_0x13315f){
_0x13315f>this['getFloat'](_0x4ffdf6)&&this['set'](_0x4ffdf6,_0x13315f);

},'get':function(_0x541206){
return'undefined'==typeof this['tempData'][_0x541206]?null:JSON['parse'](this['tempData'][_0x541206]);

},'getInt':function(_0x49dfac){
return~~this['get'](_0x49dfac);

},'getFloat':function(_0x1ef9aa){
return parseFloat(this['get'](_0x1ef9aa));

},'getBool':function(_0x3c4a3e){
return!!this['get'](_0x3c4a3e);

},'isSet':function(_0x56f795){
return null!==this['get'](_0x56f795);

},'remove':function(_0x465b37){
delete this['tempData'][_0x465b37];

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

}catch(_0x10047f){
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

},'press':function(_0x1d18b0){
return ig['input']['pressed'](_0x1d18b0)||this['gamepad']&&this['gamepad']['press'](_0x1d18b0)?!0x0:!0x1;

},'held':function(_0x3a0b20){
return ig['input']['state'](_0x3a0b20)||this['gamepad']&&this['gamepad']['state'](_0x3a0b20)?!0x0:!0x1;

},'release':function(_0x1e89b7){
return ig['input']['released'](_0x1e89b7)||this['gamepad']&&this['gamepad']['released'](_0x1e89b7)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x1c4dab,_0x539bb4,_0x37a442,_0x2d2e39,_0x1044fd){
return _0x1c4dab['x']>_0x539bb4+_0x2d2e39||_0x1c4dab['x']<_0x539bb4||_0x1c4dab['y']>_0x37a442+_0x1044fd||_0x1c4dab['y']<_0x37a442?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0xf8eb33){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x3ab40f){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x3ab40f):null;

},'storageGet':function(_0x184cdd){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x184cdd):null;

},'storageSet':function(_0x4fdba2,_0x546e07){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x4fdba2,_0x546e07):null;

},'assert':function(_0xedd2a,_0x53670e,_0x362f6e){
if(_0x53670e!==_0x362f6e)throw'actualValue:'+_0x53670e+'\x20not\x20equal\x20to\x20testValue:'+_0x362f6e+'\x20at\x20'+_0xedd2a;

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
var _0x1aad6b=this['storage']['get'](this['storageName']);
if(null===_0x1aad6b||'undefined'===typeof _0x1aad6b)_0x1aad6b=this['initData']();
for(var _0x2a4ddb in _0x1aad6b)this['sessionData'][_0x2a4ddb]=_0x1aad6b[_0x2a4ddb];
this['storage']['set'](this['storageName'],_0x1aad6b);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x19cb39=this['storage']['get'](this['storageName']),_0x281b6b;
for(_0x281b6b in _0x19cb39)_0x19cb39[_0x281b6b]=this['sessionData'][_0x281b6b];
this['storage']['set'](this['storageName'],_0x19cb39);

};
ig['Game']['prototype']['load']=function(_0xe72678){
return this['storage']['get'](this['storageName'])[_0xe72678];

};
ig['Game']['prototype']['save']=function(_0x267e6f,_0x254b74){
var _0x67bb86=this['storage']['get'](this['storageName']);
_0x67bb86[_0x267e6f]=_0x254b74;
this['storage']['set'](this['storageName'],_0x67bb86);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-storage')['requires']('impact.game','plugins.io.storage-manager')['defines'](function(){
ig['Game']['inject']({
'loadAll':function(){
var _0x2b0f93=this['storage']['get'](this['storageName']);
if(null===_0x2b0f93||'undefined'===typeof _0x2b0f93)_0x2b0f93=this['initData']();
else{
try{
var _0x45a982=LZString['decompressFromUTF16'](_0x2b0f93),_0x45a982=JSON['parse'](atob(_0x45a982));

}catch(_0x17c0c5){
_0x45a982=this['initData']();

}_0x2b0f93=_0x45a982;

}for(var _0xc94227 in _0x2b0f93)this['sessionData'][_0xc94227]=_0x2b0f93[_0xc94227];
this['saveAll']();

},'saveAll':function(){
var _0x270c59=btoa(JSON['stringify'](this['sessionData'])),_0x270c59=LZString['compressToUTF16'](_0x270c59);
this['storage']['set'](this['storageName'],_0x270c59);

},'load':function(_0x55bcaf){
var _0x480ba1=this['storage']['get'](this['storageName']);
try{
var _0x202329=LZString['decompressFromUTF16'](_0x480ba1),_0x202329=JSON['parse'](atob(_0x202329));

}catch(_0x558aac){
_0x202329=this['initData']();

}this['sessionData'][_0x55bcaf]=_0x202329[_0x55bcaf];
return this['sessionData'][_0x55bcaf];

},'save':function(_0x63dedb,_0x3fba7d){
var _0x399ecb=this['storage']['get'](this['storageName']);
try{
var _0x598c4b=LZString['decompressFromUTF16'](_0x399ecb),_0x598c4b=JSON['parse'](atob(_0x598c4b));

}catch(_0x4957ef){
_0x598c4b=this['initData']();

}_0x399ecb=_0x598c4b;
_0x399ecb[_0x63dedb]=_0x3fba7d;
_0x399ecb=btoa(JSON['stringify'](_0x399ecb));
_0x399ecb=LZString['compressToUTF16'](_0x399ecb);
this['storage']['set'](this['storageName'],_0x399ecb);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.random-generator')['defines'](function(){
ig['RandomGenerator']=ig['Class']['extend']({
'init':function(_0x1e6eb4){
'undefined'===typeof _0x1e6eb4&&(_0x1e6eb4=[]);
this['c']=0x1;
this['s2']=this['s1']=this['s0']=0x0;
this['sow'](_0x1e6eb4);

},'sow':function(_0x195abb){
this['s0']=this['hash']('\x20');
this['s1']=this['hash'](this['s0']);
this['s2']=this['hash'](this['s1']);
this['c']=0x1;
if(_0x195abb)for(var _0x1ca04b=0x0;
_0x1ca04b<_0x195abb['length']&&null!=_0x195abb[_0x1ca04b];
_0x1ca04b++){
var _0x4664cb=_0x195abb[_0x1ca04b];
this['s0']-=this['hash'](_0x4664cb);
this['s0']+=~~(0x0>this['s0']);
this['s1']-=this['hash'](_0x4664cb);
this['s1']+=~~(0x0>this['s1']);
this['s2']-=this['hash'](_0x4664cb);
this['s2']+=~~(0x0>this['s2']);

}
},'rnd':function(){
var _0x38ff85=0x1fea77*this['s0']+2.3283064365386963e-10*this['c'];
this['c']=_0x38ff85|0x0;
this['s0']=this['s1'];
this['s1']=this['s2'];
return this['s2']=_0x38ff85-this['c'];

},'hash':function(_0x569891){
var _0x5dd9c9,_0x7599a4,_0x1c5907;
_0x1c5907=0xefc8249d;
_0x569891=_0x569891['toString']();
for(_0x7599a4=0x0;
_0x7599a4<_0x569891['length'];
_0x7599a4++)_0x1c5907+=_0x569891['charCodeAt'](_0x7599a4),_0x5dd9c9=0.02519603282416938*_0x1c5907,_0x1c5907=_0x5dd9c9>>>0x0,_0x5dd9c9-=_0x1c5907,_0x5dd9c9*=_0x1c5907,_0x1c5907=_0x5dd9c9>>>0x0,_0x5dd9c9-=_0x1c5907,_0x1c5907+=0x100000000*_0x5dd9c9;
return 2.3283064365386963e-10*(_0x1c5907>>>0x0);

},'frac':function(){
return this['rnd']['apply'](this)+1.1102230246251565e-16*(0x200000*this['rnd']['apply'](this)|0x0);

},'realInRange':function(_0x211d7c,_0x262983){
return this['frac']()*(_0x262983-_0x211d7c)+_0x211d7c;

},'integerInRange':function(_0x2cbab2,_0x214fa1){
return Math['floor'](this['realInRange'](0x0,_0x214fa1-_0x2cbab2+0x1)+_0x2cbab2);

},'pick':function(_0xd6e714){
var _0x1f6d10=this['integerInRange'](0x0,_0xd6e714['length']-0x1);
return _0xd6e714[_0x1f6d10];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.math-collection')['defines'](function(){
ig['MathCollection']=ig['Class']['extend']({
'DEG_TO_RAD':Math['PI']/0xb4,'RAD_TO_DEG':0xb4/Math['PI'],'degToRad':function(_0xf5265f){
return _0xf5265f*this['DEG_TO_RAD'];

},'radToDeg':function(_0x2ca86b){
return _0x2ca86b*this['RAD_TO_DEG'];

},'angleBetween':function(_0x5c754f,_0x45a4ba,_0x197920,_0x4a1d74){
return Math['atan2'](_0x4a1d74-_0x45a4ba,_0x197920-_0x5c754f);

},'angleBetweenPoints':function(_0x2abd67,_0x402646){
return this['angleBetween'](_0x2abd67['x'],_0x2abd67['y'],_0x402646['x'],_0x402646['y']);

},'distance':function(_0x3b067c,_0x281b37,_0x41e848,_0x3816f8){
_0x3b067c-=_0x41e848;
_0x281b37-=_0x3816f8;
return Math['sqrt'](_0x3b067c*_0x3b067c+_0x281b37*_0x281b37);

},'rectContains':function(_0x47ee5f,_0x1d2496,_0x79fd4d){
return 0x0>=_0x47ee5f['width']||0x0>=_0x47ee5f['height']?!0x1:_0x1d2496>=_0x47ee5f['x']&&_0x1d2496<_0x47ee5f['right']&&_0x79fd4d>=_0x47ee5f['y']&&_0x79fd4d<_0x47ee5f['bottom'];

},'rectContainsRect':function(_0x266ec2,_0x528eda){
return _0x266ec2['width']*_0x266ec2['height']>_0x528eda['width']*_0x528eda['height']?!0x1:_0x266ec2['x']>=_0x528eda['x']&&_0x266ec2['y']>=_0x528eda['y']&&_0x266ec2['right']<_0x528eda['right']&&_0x266ec2['bottom']<_0x528eda['bottom'];

},'rectIntersects':function(_0x52fd0e,_0x2e497c){
return 0x0>=_0x52fd0e['width']||0x0>=_0x52fd0e['height']||0x0>=_0x2e497c['width']||0x0>=_0x2e497c['height']?!0x1:!(_0x52fd0e['right']<_0x2e497c['x']||_0x52fd0e['bottom']<_0x2e497c['y']||_0x52fd0e['x']>_0x2e497c['right']||_0x52fd0e['y']>_0x2e497c['bottom']);

},'polygonContains':function(_0x32f297,_0x296b87,_0x5337ad){
for(var _0x1c9d04=!0x1,_0x41edeb=-0x1,_0x3e20fd=_0x32f297['points']['length']-0x1;
++_0x41edeb<_0x32f297['points']['length'];
_0x3e20fd=_0x41edeb){
var _0x1384de=_0x32f297['points'][_0x41edeb]['x'],_0x582e43=_0x32f297['points'][_0x41edeb]['y'],_0xb563fe=_0x32f297['points'][_0x3e20fd]['x'],_0x3e20fd=_0x32f297['points'][_0x3e20fd]['y'];
if((_0x582e43<=_0x5337ad&&_0x5337ad<_0x3e20fd||_0x3e20fd<=_0x5337ad&&_0x5337ad<_0x582e43)&&_0x296b87<(_0xb563fe-_0x1384de)*(_0x5337ad-_0x582e43)/(_0x3e20fd-_0x582e43)+_0x1384de)_0x1c9d04=!_0x1c9d04;

}return _0x1c9d04;

},'circleContains':function(_0xcb45b5,_0x24d87e,_0x45b363){
return 0x0<_0xcb45b5['radius']&&_0x24d87e>=_0xcb45b5['left']&&_0x24d87e<=_0xcb45b5['right']&&_0x45b363>=_0xcb45b5['top']&&_0x45b363<=_0xcb45b5['bottom']?(_0xcb45b5['x']-_0x24d87e)*(_0xcb45b5['x']-_0x24d87e)+(_0xcb45b5['y']-_0x45b363)*(_0xcb45b5['y']-_0x45b363)<=_0xcb45b5['radius']*_0xcb45b5['radius']:!0x1;

},'catmullRom':function(_0x40067a,_0x722c2e,_0x544a3e,_0x303140,_0x1b039d){
_0x40067a=0.5*(_0x544a3e-_0x40067a);
_0x303140=0.5*(_0x303140-_0x722c2e);
var _0x13c052=_0x1b039d*_0x1b039d;
return(0x2*_0x722c2e-0x2*_0x544a3e+_0x40067a+_0x303140)*_0x1b039d*_0x13c052+(-0x3*_0x722c2e+0x3*_0x544a3e-0x2*_0x40067a-_0x303140)*_0x13c052+_0x40067a*_0x1b039d+_0x722c2e;

},'catmullRomInterpolation':function(_0x5bcac0,_0x504492){
var _0x5288ac=_0x5bcac0['length']-0x1,_0x56f591=_0x5288ac*_0x504492,_0x4c7129=Math['floor'](_0x56f591);
return _0x5bcac0[0x0]===_0x5bcac0[_0x5288ac]?(0x0>_0x504492&&(_0x4c7129=Math['floor'](_0x56f591=_0x5288ac*(0x1+_0x504492))),this['catmullRom'](_0x5bcac0[(_0x4c7129-0x1+_0x5288ac)%_0x5288ac],_0x5bcac0[_0x4c7129],_0x5bcac0[(_0x4c7129+0x1)%_0x5288ac],_0x5bcac0[(_0x4c7129+0x2)%_0x5288ac],_0x56f591-_0x4c7129)):0x0>_0x504492?_0x5bcac0[0x0]-(this['catmullRom'](_0x5bcac0[0x0],_0x5bcac0[0x0],_0x5bcac0[0x1],_0x5bcac0[0x1],-_0x56f591)-_0x5bcac0[0x0]):0x1<_0x504492?_0x5bcac0[_0x5288ac]-(this['catmullRom'](_0x5bcac0[_0x5288ac],_0x5bcac0[_0x5288ac],_0x5bcac0[_0x5288ac-0x1],_0x5bcac0[_0x5288ac-0x1],_0x56f591-_0x5288ac)-_0x5bcac0[_0x5288ac]):this['catmullRom'](_0x5bcac0[_0x4c7129?_0x4c7129-0x1:0x0],_0x5bcac0[_0x4c7129],_0x5bcac0[_0x5288ac<_0x4c7129+0x1?_0x5288ac:_0x4c7129+0x1],_0x5bcac0[_0x5288ac<_0x4c7129+0x2?_0x5288ac:_0x4c7129+0x2],_0x56f591-_0x4c7129);

},'factorial':function(_0x1accd4){
if(0x0===_0x1accd4)return 0x1;
for(var _0x5abe5f=_0x1accd4;
--_0x1accd4;
)_0x5abe5f*=_0x1accd4;
return _0x5abe5f;

},'bernstein':function(_0x494055,_0x2b071b){
return this['factorial'](_0x494055)/this['factorial'](_0x2b071b)/this['factorial'](_0x494055-_0x2b071b);

},'bezierInterpolation':function(_0x17d9fb,_0x41acc9){
for(var _0x5afc77=0x0,_0x8758f9=_0x17d9fb['length']-0x1,_0x473f46=0x0;
_0x473f46<=_0x8758f9;
_0x473f46++)_0x5afc77+=Math['pow'](0x1-_0x41acc9,_0x8758f9-_0x473f46)*Math['pow'](_0x41acc9,_0x473f46)*_0x17d9fb[_0x473f46]*this['bernstein'](_0x8758f9,_0x473f46);
return _0x5afc77;

},'linear':function(_0x43e758,_0x37105e,_0x3535b9){
return(_0x37105e-_0x43e758)*_0x3535b9+_0x43e758;

},'linearInterpolation':function(_0x30ac92,_0x27bbd7){
var _0x2a69eb=_0x30ac92['length']-0x1,_0x1d1388=_0x2a69eb*_0x27bbd7,_0x14b54e=Math['floor'](_0x1d1388);
return 0x0>_0x27bbd7?this['linear'](_0x30ac92[0x0],_0x30ac92[0x1],_0x1d1388):0x1<_0x27bbd7?this['linear'](_0x30ac92[_0x2a69eb],_0x30ac92[_0x2a69eb-0x1],_0x2a69eb-_0x1d1388):this['linear'](_0x30ac92[_0x14b54e],_0x30ac92[_0x14b54e+0x1>_0x2a69eb?_0x2a69eb:_0x14b54e+0x1],_0x1d1388-_0x14b54e);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-debug')['defines'](function(){
ig['CustomDebug']=ig['Class']['extend']({
'init':function(){

},'rect':function(_0x2acf0f,_0x54669f,_0x333930,_0x2c1269){
var _0x8bfb98=ig['system']['context'];
_0x8bfb98['save']();
_0x8bfb98['globalAlpha']=_0x333930;
_0x2c1269&&(_0x8bfb98['strokeStyle']=_0x2c1269['strokeStyle'],_0x8bfb98['lineWidth']=_0x2c1269['lineWidth'],_0x8bfb98['strokeRect'](_0x2acf0f['x'],_0x2acf0f['y'],_0x2acf0f['width'],_0x2acf0f['height']));
_0x8bfb98['fillStyle']=_0x54669f;
_0x8bfb98['fillRect'](_0x2acf0f['x'],_0x2acf0f['y'],_0x2acf0f['width'],_0x2acf0f['height']);
_0x8bfb98['restore']();

},'circle':function(_0x2777e8,_0x1fcf31,_0x452f33,_0x2ccd74){
var _0x438cd1=ig['system']['context'];
_0x438cd1['save']();
_0x438cd1['globalAlpha']=_0x452f33;
_0x438cd1['beginPath']();
_0x438cd1['arc'](_0x2777e8['x'],_0x2777e8['y'],_0x2777e8['radius'],0x0,0x2*Math['PI'],!0x1);
_0x2ccd74&&(ctx['strokeStyle']=_0x2ccd74['strokeStyle'],ctx['lineWidth']=_0x2ccd74['lineWidth'],ctx['stroke']());
_0x438cd1['fillStyle']=_0x1fcf31;
_0x438cd1['fill']();
_0x438cd1['restore']();

},'polygon':function(_0x4c0e7e,_0x565021,_0x39e3ae,_0x8f350d){
if(_0x4c0e7e['points']&&0x0!=_0x4c0e7e['points']['length']){
var _0x2e44e2=ig['system']['context'];
_0x2e44e2['save']();
_0x2e44e2['globalAlpha']=_0x39e3ae;
_0x2e44e2['beginPath']();
_0x39e3ae=_0x4c0e7e['points'][0x0];
_0x2e44e2['moveTo'](_0x39e3ae['x'],_0x39e3ae['y']);
_0x4c0e7e=_0x4c0e7e['points'];
for(var _0x300ab1=0x1;
_0x300ab1<_0x4c0e7e['length'];
_0x300ab1++)_0x39e3ae=_0x4c0e7e[_0x300ab1],_0x2e44e2['lineTo'](_0x39e3ae['x'],_0x39e3ae['y']);
_0x2e44e2['closePath']();
_0x8f350d&&(_0x2e44e2['strokeStyle']=_0x8f350d['strokeStyle'],_0x2e44e2['lineWidth']=_0x8f350d['lineWidth'],_0x2e44e2['stroke']());
_0x2e44e2['fillStyle']=_0x565021;
_0x2e44e2['fill']();
_0x2e44e2['restore']();

}
},'satPolygon':function(_0x3b77ce,_0x2564f7,_0x1d7386,_0x4eec4d){
var _0x12b9c4=ig['system']['context'];
_0x12b9c4['save']();
_0x12b9c4['globalAlpha']=_0x1d7386;
_0x12b9c4['beginPath']();
_0x1d7386=_0x3b77ce['pointList'][0x0];
_0x12b9c4['moveTo'](_0x1d7386['x'],_0x1d7386['y']);
_0x3b77ce=_0x3b77ce['pointList'];
for(var _0x240ed0=0x1;
_0x240ed0<_0x3b77ce['length'];
_0x240ed0++)_0x1d7386=_0x3b77ce[_0x240ed0],_0x12b9c4['lineTo'](_0x1d7386['x'],_0x1d7386['y']);
_0x12b9c4['closePath']();
_0x4eec4d&&(_0x12b9c4['strokeStyle']=_0x4eec4d['strokeStyle'],_0x12b9c4['lineWidth']=_0x4eec4d['lineWidth'],_0x12b9c4['stroke']());
_0x12b9c4['fillStyle']=_0x2564f7;
_0x12b9c4['fill']();
_0x12b9c4['restore']();

},'satCircle':function(_0x307b24,_0x2c519a,_0x57362a,_0x21e974){
var _0xa17c5=ig['system']['context'];
_0xa17c5['save']();
_0xa17c5['globalAlpha']=_0x57362a;
_0xa17c5['beginPath']();
_0xa17c5['arc'](_0x307b24['center']['x'],_0x307b24['center']['y'],_0x307b24['radius'],0x0,0x2*Math['PI'],!0x1);
_0x21e974&&(ctx['strokeStyle']=_0x21e974['strokeStyle'],ctx['lineWidth']=_0x21e974['lineWidth'],ctx['stroke']());
_0xa17c5['fillStyle']=_0x2c519a;
_0xa17c5['fill']();
_0xa17c5['restore']();

},'roundRect':function(_0x230cca,_0x1144d4,_0x4485c0,_0x4e49fb){
var _0x2f034e=ig['system']['context'];
_0x2f034e['save']();
_0x2f034e['beginPath']();
_0x2f034e['moveTo'](_0x230cca['x']+_0x230cca['radius'],_0x230cca['y']);
_0x2f034e['lineTo'](_0x230cca['x']+_0x230cca['width']-_0x230cca['radius'],_0x230cca['y']);
_0x2f034e['quadraticCurveTo'](_0x230cca['x']+_0x230cca['width'],_0x230cca['y'],_0x230cca['x']+_0x230cca['width'],_0x230cca['y']+_0x230cca['radius']);
_0x2f034e['lineTo'](_0x230cca['x']+_0x230cca['width'],_0x230cca['y']+_0x230cca['height']-_0x230cca['radius']);
_0x2f034e['quadraticCurveTo'](_0x230cca['x']+_0x230cca['width'],_0x230cca['y']+_0x230cca['height'],_0x230cca['x']+_0x230cca['width']-_0x230cca['radius'],_0x230cca['y']+_0x230cca['height']);
_0x2f034e['lineTo'](_0x230cca['x']+_0x230cca['radius'],_0x230cca['y']+_0x230cca['height']);
_0x2f034e['quadraticCurveTo'](_0x230cca['x'],_0x230cca['y']+_0x230cca['height'],_0x230cca['x'],_0x230cca['y']+_0x230cca['height']-_0x230cca['radius']);
_0x2f034e['lineTo'](_0x230cca['x'],_0x230cca['y']+_0x230cca['radius']);
_0x2f034e['quadraticCurveTo'](_0x230cca['x'],_0x230cca['y'],_0x230cca['x']+_0x230cca['radius'],_0x230cca['y']);
_0x2f034e['closePath']();
_0x2f034e['globalAlpha']=_0x4485c0;
_0x4e49fb&&(_0x2f034e['strokeStyle']=_0x4e49fb['strokeStyle'],_0x2f034e['lineWidth']=_0x4e49fb['lineWidth'],_0x2f034e['stroke']());
_0x2f034e['fillStyle']=_0x1144d4;
_0x2f034e['fill']();
_0x2f034e['restore']();

},'halfCircleRect':function(_0x2ca35d,_0x336349,_0x4478a7,_0x36ccce){
var _0x2a7943=ig['system']['context'];
_0x2a7943['save']();
_0x2a7943['beginPath']();
var _0x4f754b=_0x2ca35d['x']+_0x2ca35d['radius']+_0x2ca35d['tipRad'],_0x5dcf80=_0x2ca35d['width']-0x2*_0x2ca35d['radius']-0x2*_0x2ca35d['tipRad'];
_0x2a7943['moveTo'](_0x4f754b,_0x2ca35d['y']);
_0x2a7943['lineTo'](_0x4f754b+_0x5dcf80,_0x2ca35d['y']);
var _0x3d74e4=_0x2ca35d['x']+_0x2ca35d['width'],_0x1f673c=_0x2ca35d['y']+_0x2ca35d['height']/0x2,_0x398b39=_0x4f754b+_0x5dcf80+_0x2ca35d['tipRad'],_0x3ee1a5=_0x2ca35d['y'],_0x12367d=ig['game']['math']['angleBetween'](_0x398b39,_0x3ee1a5,_0x3d74e4,_0x1f673c),_0x58970d=_0x398b39+Math['cos'](_0x12367d)*_0x2ca35d['tipRad'],_0x12367d=_0x3ee1a5+Math['sin'](_0x12367d)*_0x2ca35d['tipRad'];
_0x2a7943['quadraticCurveTo'](_0x398b39,_0x3ee1a5,_0x58970d,_0x12367d);
_0x3ee1a5=_0x2ca35d['y']+_0x2ca35d['height'];
_0x12367d=ig['game']['math']['angleBetween'](_0x398b39,_0x3ee1a5,_0x3d74e4,_0x1f673c);
_0x58970d=_0x398b39+Math['cos'](_0x12367d)*_0x2ca35d['tipRad'];
_0x12367d=_0x3ee1a5+Math['sin'](_0x12367d)*_0x2ca35d['tipRad'];
_0x2a7943['quadraticCurveTo'](_0x3d74e4,_0x1f673c,_0x58970d,_0x12367d);
_0x2a7943['quadraticCurveTo'](_0x398b39,_0x3ee1a5,_0x4f754b+_0x5dcf80,_0x2ca35d['y']+_0x2ca35d['height']);
_0x3d74e4=_0x2ca35d['y']+_0x2ca35d['height'];
_0x2a7943['lineTo'](_0x4f754b,_0x3d74e4);
_0x5dcf80=_0x4f754b-_0x2ca35d['tipRad'];
_0x3ee1a5=ig['game']['math']['angleBetween'](_0x5dcf80,_0x3d74e4,_0x2ca35d['x'],_0x1f673c);
_0x398b39=_0x5dcf80+Math['cos'](_0x3ee1a5)*_0x2ca35d['tipRad'];
_0x3ee1a5=_0x3d74e4+Math['sin'](_0x3ee1a5)*_0x2ca35d['tipRad'];
_0x2a7943['quadraticCurveTo'](_0x5dcf80,_0x3d74e4,_0x398b39,_0x3ee1a5);
_0x3d74e4=_0x2ca35d['y'];
_0x3ee1a5=ig['game']['math']['angleBetween'](_0x5dcf80,_0x3d74e4,_0x2ca35d['x'],_0x1f673c);
_0x398b39=_0x5dcf80+Math['cos'](_0x3ee1a5)*_0x2ca35d['tipRad'];
_0x3ee1a5=_0x3d74e4+Math['sin'](_0x3ee1a5)*_0x2ca35d['tipRad'];
_0x2a7943['quadraticCurveTo'](_0x2ca35d['x'],_0x1f673c,_0x398b39,_0x3ee1a5);
_0x2a7943['quadraticCurveTo'](_0x5dcf80,_0x3d74e4,_0x4f754b,_0x2ca35d['y']);
_0x2a7943['globalAlpha']=_0x4478a7;
_0x36ccce&&(_0x2a7943['strokeStyle']=_0x36ccce['strokeStyle'],_0x2a7943['lineWidth']=_0x36ccce['lineWidth'],_0x2a7943['stroke']());
_0x2a7943['fillStyle']=_0x336349;
_0x2a7943['fill']();
_0x2a7943['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-signal')['defines'](function(){
ig['AddSignal']=ig['Class']['extend']({
'init':function(_0x4aa4fb){
this['events']=[];
this['bindObject']=_0x4aa4fb;

},'add':function(_0x3c3b0c,_0x55e298){
if('function'!==typeof _0x3c3b0c)throw'Argument\x20not\x20a\x20function';
this['events']['push'](_0x3c3b0c['bind'](_0x55e298));

},'dispatch':function(){
for(var _0x592460=0x0;
_0x592460<this['events']['length'];
_0x592460++)(0x0,this['events'][_0x592460])(this['bindObject']);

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

},'setTime':function(_0x46169a){
this['_desiredFps']=_0x46169a;
this['physicsElapsed']=0x1/_0x46169a;
this['physicsElapsedMS']=0x3e8*this['physicsElapsed'];

},'update':function(){
var _0x136429=0x1/ ig['system']['tick'];
_0x136429!=this['_desiredFps']&&this['setTime'](_0x136429);

}
});
ig['TimeEvent']=ig['Class']['extend']({
'events':[],'add':function(_0x1b6529,_0x32c552,_0xf6c6b7,_0x5047a8){
_0x1b6529={
'curTime':0x0,'duration':_0x1b6529,'callFunction':_0x32c552,'bindObject':null,'isLooping':_0x5047a8?_0x5047a8:!0x1,'timer':new ig['Timer'](),'loopCount':0x0,'isPaused':!0x1
};
_0x1b6529['callFunction']=new ig['AddSignal'](_0x1b6529);
_0x1b6529['callFunction']['add'](_0x32c552,_0xf6c6b7);
_0x1b6529['bindObject']=_0xf6c6b7;
this['events']['push'](_0x1b6529);
return _0x1b6529;

},'pauseAll':function(){
for(var _0x3bcb23=0x0;
_0x3bcb23<this['events']['length'];
_0x3bcb23++)this['events'][_0x3bcb23]['isPaused']=!0x0;

},'resumeAll':function(){
for(var _0x2fca13=0x0;
_0x2fca13<this['events']['length'];
_0x2fca13++){
var _0x4e8749=this['events'][_0x2fca13];
_0x4e8749['timer']=new ig['Timer']();
_0x4e8749['isPaused']=!0x1;

}
},'pause':function(_0x5c8f7a){
_0x5c8f7a['isPaused']=!0x0;

},'resume':function(_0x10223c){
_0x10223c['timer']=new ig['Timer']();
_0x10223c['isPaused']=!0x1;

},'remove':function(_0x3c9dc4){
_0x3c9dc4=this['events']['indexOf'](_0x3c9dc4);
0x0>_0x3c9dc4||this['events']['splice'](_0x3c9dc4,0x1);

},'removeAll':function(){
this['events']=[];

},'updateEvent':function(_0x3b422c){
!_0x3b422c['isPaused']&&_0x3b422c['curTime']<_0x3b422c['duration']&&(_0x3b422c['curTime']+=0.001*ig['game']['customTime']['physicsElapsedMS'],_0x3b422c['curTime']>=_0x3b422c['duration']&&(_0x3b422c['callFunction']['dispatch'](),_0x3b422c['isLooping']?(_0x3b422c['curTime']=0x0,_0x3b422c['loopCount']++):this['remove'](_0x3b422c)));

},'update':function(){
for(var _0x13dfab=0x0;
_0x13dfab<this['events']['length'];
_0x13dfab++)this['updateEvent'](this['events'][_0x13dfab]);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.geometry')['defines'](function(){
ig['Geometry']=ig['Class']['extend']({
'rectangle':function(_0x231c12,_0x483b83,_0x54fa15,_0x1a8d30){
var _0x3ae4b7={
'x':0x0,'y':0x0,'width':0x0,'height':0x0,'right':0x0,'bottom':0x0,'halfWidth':0x0,'halfHeight':0x0
};
_0x3ae4b7['x']=_0x231c12;
_0x3ae4b7['y']=_0x483b83;
_0x3ae4b7['width']=_0x54fa15;
_0x3ae4b7['height']=_0x1a8d30;
_0x3ae4b7['right']=_0x231c12+_0x54fa15;
_0x3ae4b7['bottom']=_0x483b83+_0x1a8d30;
_0x3ae4b7['halfWidth']=0.5*_0x54fa15;
_0x3ae4b7['halfHeight']=0.5*_0x1a8d30;
_0x3ae4b7['centerX']=_0x3ae4b7['x']+_0x3ae4b7['halfWidth'];
_0x3ae4b7['centerY']=_0x3ae4b7['y']+_0x3ae4b7['halfHeight'];
return _0x3ae4b7;

},'roundRect':function(_0x1bcf35,_0x2d261f,_0x4033dc,_0x5be5c6,_0x162fbc){
_0x1bcf35=this['rectangle'](_0x1bcf35,_0x2d261f,_0x4033dc,_0x5be5c6);
_0x1bcf35['radius']=_0x162fbc;
return _0x1bcf35;

},'halfCircleRect':function(_0x24a6b0,_0x27722c,_0x4c6b25,_0x3b0791,_0x4f08ae,_0x1d8f13){
_0x24a6b0=this['rectangle'](_0x24a6b0,_0x27722c,_0x4c6b25,_0x3b0791);
_0x24a6b0['radius']=_0x4f08ae;
_0x24a6b0['tipRad']=_0x1d8f13;
return _0x24a6b0;

},'circle':function(_0x3ab45b,_0x29af14,_0x18750b){
var _0x1d38b6={
'x':0x0,'y':0x0,'diameter':0x0,'radius':0x0,'right':0x0,'left':0x0,'top':0x0,'bottom':0x0
};
_0x1d38b6['x']=_0x3ab45b;
_0x1d38b6['y']=_0x29af14;
_0x1d38b6['diameter']=_0x18750b;
_0x1d38b6['radius']=0.5*_0x18750b;
_0x1d38b6['left']=_0x3ab45b-_0x1d38b6['radius'];
_0x1d38b6['right']=_0x3ab45b+_0x1d38b6['radius'];
_0x1d38b6['top']=_0x29af14-_0x1d38b6['radius'];
_0x1d38b6['bottom']=_0x29af14+_0x1d38b6['radius'];
return _0x1d38b6;

},'polygon':function(_0xd1d9de){
var _0x557fbc={
'points':[],'closed':!0x0
};
_0x557fbc['points']=_0xd1d9de;
return _0x557fbc;

}
});
ig['Polygon']=ig['Class']['extend']({
'points':[],'closed':!0x0,'init':function(_0x1c1498){
this['points']=_0x1c1498;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.world')['defines'](function(){
ig['World']={

};
ig['World']['globalPos']=function(_0x31e59e){
var _0x3b9b13=_0x31e59e['x'],_0x51dd5c=_0x31e59e['y'];
return _0x31e59e['groupParent']?ig['World']['parentPos'](_0x31e59e['groupParent'],_0x3b9b13,_0x51dd5c):{
'x':_0x3b9b13,'y':_0x51dd5c
};

};
ig['World']['parentPos']=function(_0x329a0e,_0x1edea6,_0x46eb62){
_0x1edea6={
'x':_0x1edea6?_0x1edea6:0x0,'y':_0x46eb62?_0x46eb62:0x0
};
for(_0x46eb62=!0x1;
!_0x46eb62;
)_0x1edea6=ig['World']['countPos'](_0x329a0e,_0x1edea6),_0x329a0e['groupParent']?_0x329a0e=_0x329a0e['groupParent']:_0x46eb62=!0x0;
return _0x1edea6;

};
ig['World']['countPos']=function(_0x1e20fb,_0x4ebb21){
_0x4ebb21['x']=_0x4ebb21['x']*_0x1e20fb['scale']['x']+_0x1e20fb['x'];
_0x4ebb21['y']=_0x4ebb21['y']*_0x1e20fb['scale']['y']+_0x1e20fb['y'];
return ig['World']['checkPointRotate'](_0x1e20fb,_0x1e20fb['_rotation'],_0x4ebb21);

};
ig['World']['checkPointRotate']=function(_0x3f66bf,_0xa877c9,_0x4d8902){
var _0x423c87=_0x3f66bf['x'];
_0x3f66bf=_0x3f66bf['y'];
var _0xeffd58=_0x4d8902['x'],_0x264975=_0x4d8902['y'];
_0x4d8902=ig['game']['math']['distance'](_0x423c87,_0x3f66bf,_0xeffd58,_0x264975);
_0xeffd58=ig['game']['math']['angleBetween'](_0x423c87,_0x3f66bf,_0xeffd58,_0x264975);
_0x264975={
'x':0x0,'y':0x0
};
_0x264975['x']=_0x423c87+_0x4d8902*Math['cos'](_0xa877c9+_0xeffd58);
_0x264975['y']=_0x3f66bf+_0x4d8902*Math['sin'](_0xa877c9+_0xeffd58);
return _0x264975;

};
ig['World']['getBounds']=function(_0x5cd098){
for(var _0xf670e3=_0x5cd098[0x0],_0x6080d5=_0xf670e3['x'],_0x47fea0=_0xf670e3['x'],_0x11adfe=_0xf670e3['y'],_0xf670e3=_0xf670e3['y'],_0x5d4946=0x0;
_0x5d4946<_0x5cd098['length'];
_0x5d4946++){
var _0x117644=_0x5cd098[_0x5d4946];
_0x117644['x']<_0x6080d5&&(_0x6080d5=_0x117644['x']);
_0x117644['x']>_0x47fea0&&(_0x47fea0=_0x117644['x']);
_0x117644['y']<_0x11adfe&&(_0x11adfe=_0x117644['y']);
_0x117644['y']>_0xf670e3&&(_0xf670e3=_0x117644['y']);

}return ig['game']['geom']['rectangle'](_0x6080d5,_0x11adfe,_0x47fea0-_0x6080d5,_0xf670e3-_0x11adfe);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.asset-reader')['requires']('impact.image')['defines'](function(){
ig['Asset']={

};
ig['Asset']['image']=function(_0x10b542,_0x3cf20c,_0x512006){
imgCache[_0x10b542]?imgCache[_0x10b542]['path']['img']=_0x3cf20c:imgCache[_0x10b542]={
'path':{
'img':_0x3cf20c,'json':''
}
};
_0x10b542=new ig['Image'](_0x3cf20c);
_0x10b542['load'](_0x512006);
ig['Image']['cache'][_0x3cf20c]=_0x10b542;

};
ig['Asset']['json']=function(_0x135ac4,_0x59a783,_0x18f971){
_0x59a783=_SPRITESHEET[_0x135ac4];
imgCache[_0x135ac4]||(imgCache[_0x135ac4]={
'path':{
'img':'','json':''
}
});
ig['Asset']['getJsonDataByKey'](_0x135ac4)?console['log']('json\x20data\x20exists'):jsonCache[_0x135ac4]=_0x59a783;
_0x18f971&&_0x18f971(_0x59a783,_0x135ac4);

};
ig['Asset']['getJsonDataByKey']=function(_0x21e4a){
var _0x367bc0=null;
(_0x21e4a=jsonCache[_0x21e4a])&&(_0x367bc0=_0x21e4a);
return _0x367bc0;

};
ig['Asset']['getJsonDataByImageName']=function(_0x2f00c6){
var _0x31537f=null,_0x3710bd;
for(_0x3710bd in jsonCache){
var _0x401c55=jsonCache[_0x3710bd];
_0x401c55['meta']['image']==_0x2f00c6&&(_0x31537f=_0x401c55);

}return _0x31537f;

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.call-asset')['defines'](function(){
ig['CallAsset']={

};
ig['CallAsset']['checkJson']=function(_0x76fa67){
var _0x37cdfa=[],_0x5dcd27;
for(_0x5dcd27 in jsonCache)for(var _0x1a6857=jsonCache[_0x5dcd27],_0x18763c=0x0;
_0x18763c<_0x1a6857['frames']['length'];
_0x18763c++)if(_0x1a6857['frames'][_0x18763c]['filename']==_0x76fa67){
_0x37cdfa['push'](_0x5dcd27);
_0x37cdfa['push'](_0x76fa67);
break;

}return _0x37cdfa;

};
ig['CallAsset']['searchSpriteData']=function(_0x547f71,_0x2790e5){
for(var _0xa1a6de=null,_0x44eeb5=jsonCache[_0x547f71]['frames'],_0x4c2032=0x0;
_0x4c2032<_0x44eeb5['length'];
_0x4c2032++){
var _0x37d712=_0x44eeb5[_0x4c2032];
if(_0x37d712['filename']==_0x2790e5){
_0xa1a6de=_0x37d712;
break;

}
}return _0xa1a6de;

};
ig['CallAsset']['addImage']=function(_0x34f951,_0x3ee38d,_0x2ce4cd,_0x2cb8ea,_0x59e28c){
var _0x3496e5='';
if(0x1<_0x2ce4cd['split']('.')['length'])_0x3496e5=_0x2ce4cd;
else if(_0x3496e5=imgCache[_0x2ce4cd])_0x3496e5=_0x3496e5['path']['img'];
else throw'Image\x20is\x20not\x20found\x20'+_0x2ce4cd;
_0x2cb8ea=_0x2cb8ea?_0x2cb8ea:{

};
_0x59e28c=_0x59e28c?_0x59e28c:'ig.AddImage';
'string'==typeof _0x59e28c&&(_0x59e28c=stringToFunction(_0x59e28c));
return new _0x59e28c(_0x34f951,_0x3ee38d,_0x3496e5,_0x2cb8ea);

};
ig['CallAsset']['addFrameImage']=function(_0x5c54c2,_0x593ff0,_0x4d7572,_0x32585a,_0x30883b){
var _0x261438=ig['CallAsset']['checkJson'](_0x4d7572);
if(0x2>_0x261438['length'])throw'not\x20a\x20frame\x20in\x20image',_0x4d7572;
if(_0x5c54c2=ig['CallAsset']['addImage'](_0x5c54c2,_0x593ff0,_0x261438[0x0],_0x32585a,_0x30883b))_0x5c54c2['frameName']=_0x4d7572,_0x5c54c2['setFrame'](),_0x5c54c2['setProperty']();
return _0x5c54c2;

};
ig['CallAsset']['addSprite']=function(_0x1e145b,_0xb8ccc8,_0x4ce87a,_0x5b273b,_0x353c85){
var _0x3f3394='';
if(0x1<_0x4ce87a['split']('.')['length'])_0x3f3394=_0x4ce87a;
else if(_0x3f3394=imgCache[_0x4ce87a])_0x3f3394=_0x3f3394['path']['img'];
else throw'Image\x20is\x20not\x20found',_0x4ce87a;
_0x5b273b=_0x5b273b?_0x5b273b:{

};
_0x353c85=_0x353c85?_0x353c85:EntitySprite;
_0x1e145b=ig['game']['spawnEntity'](_0x353c85,_0x1e145b,_0xb8ccc8,_0x5b273b);
_0x1e145b['setProperties'](_0x3f3394);
return _0x1e145b;

};
ig['CallAsset']['addFrame']=function(_0x4fef58,_0x2ed15f,_0x505fe4,_0x292817,_0x36d297){
var _0x112771=ig['CallAsset']['checkJson'](_0x505fe4);
if(0x2>_0x112771['length'])throw'not\x20a\x20frame\x20in\x20image';
if(_0x4fef58=ig['CallAsset']['addSprite'](_0x4fef58,_0x2ed15f,_0x112771[0x0],_0x292817,_0x36d297))_0x4fef58['frameName']=_0x505fe4,_0x4fef58['setFrame'](),_0x4fef58['setProperty']();
return _0x4fef58;

};
ig['CallAsset']['addSpriter']=function(_0x228412,_0x2b5cc0,_0x1920ac,_0x5266a1,_0x492d49){
if(_0x1920ac=SpriterScml['cache'][imgCache[_0x1920ac]['path']['scml']])return _0x5266a1=_0x5266a1?_0x5266a1:{

},_0x492d49=_0x492d49?_0x492d49:EntitySpriterGroup,_0x5266a1['scml']=_0x1920ac,ig['game']['addGroup'](_0x228412,_0x2b5cc0,_0x5266a1,_0x492d49);

};

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-image')['defines'](function(){
ig['CustomImage']=ig['Class']['extend']({
'x':0x0,'y':0x0,'children':[],'groupParent':null,'visible':!0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x18f566,_0x29aca9){
this['x']=_0x18f566;
this['y']=_0x29aca9;

},'pos':{
'x':0x0,'y':0x0,'setTo':function(_0x5ab145,_0x3252f7){
this['x']=_0x5ab145;
this['y']=_0x3252f7;

}
},'size':{
'x':0x0,'y':0x0
},'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x13ef8b,_0x567a4b){
this['x']=_0x13ef8b;
this['y']=0x0==_0x567a4b?_0x567a4b:_0x567a4b?_0x567a4b:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x2b7b25,_0x5db5d9){
this['x']=_0x2b7b25;
this['y']=0x0==_0x5db5d9?_0x5db5d9:_0x5db5d9?_0x5db5d9:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x48f5c5,_0x1d175a){
this['x']=_0x48f5c5*ig['system']['scale'];
this['y']=0x0==_0x1d175a?_0x1d175a:_0x1d175a?_0x1d175a*ig['system']['scale']:this['x'];

}
},'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x4df592,_0x11c292){
this['x']=_0x4df592;
this['y']=0x0==_0x11c292?0x0:_0x11c292?_0x11c292:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'exists':!0x0,'alive':!0x0,'_alive':!0x0,'data':null,'image':null,'loaded':!0x1,'width':0x0,'height':0x0,'init':function(_0x52fd55){
this['path']=_0x52fd55;
if(_0x52fd55=ig['Image']['cache'][_0x52fd55])this['image']=_0x52fd55,this['loaded']=!0x0;

},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x257166=0x0;
_0x257166<this['children']['length'];
_0x257166++)this['children'][_0x257166]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x3ce2a7=0x0;
_0x3ce2a7<this['children']['length'];
_0x3ce2a7++){
var _0x1ef912=this['children'][_0x3ce2a7];
_0x1ef912['_alive']&&_0x1ef912['revive']();

}
},'sorting':function(){
for(var _0x3d8372=[],_0xb1ffdd=0x0;
_0xb1ffdd<this['children']['length'];
_0xb1ffdd++){
var _0x5d737e=this['children'][_0xb1ffdd];
_0x5d737e&&_0x5d737e['exists']&&_0x3d8372['push'](_0x5d737e);

}this['children']=[];
for(_0xb1ffdd=0x0;
_0xb1ffdd<_0x3d8372['length'];
_0xb1ffdd++)this['children']['push'](_0x3d8372[_0xb1ffdd]);

},'update':function(){
this['sorting']();

},'draw':function(_0x3e19d0,_0x3caa19,_0x1cee71,_0x44af6e,_0x522786,_0x256507){
if(this['loaded']&&this['visible']){
_0x1cee71=_0x1cee71?_0x1cee71:0x0;
_0x44af6e=_0x44af6e?_0x44af6e:0x0;
_0x522786=_0x522786?_0x522786:this['width'];
_0x256507=_0x256507?_0x256507:this['height'];
var _0x25cea1=0x0,_0x4af066=0x0,_0x3f8e7d=_0x522786,_0x2f3571=_0x256507,_0x23142b=_0x522786,_0x4b0be3=_0x256507;
if(this['curFrameData']){
this['curFrameData']['trimmed']&&(_0x25cea1=this['curFrameData']['spriteSourceSize']['x'],_0x4af066=this['curFrameData']['spriteSourceSize']['y']);
var _0x23142b=this['curFrameData']['frame']['w'],_0x4b0be3=this['curFrameData']['frame']['h'],_0x3f8e7d=_0x25cea1+_0x23142b,_0x5bb593=_0x4af066+_0x4b0be3,_0x23e5d7=0x0,_0x2f3571=0x0;
_0x522786<_0x3f8e7d&&(_0x23e5d7=_0x3f8e7d-_0x522786);
_0x256507<_0x5bb593&&(_0x2f3571=_0x5bb593-_0x256507);
_0x3f8e7d=_0x23142b-_0x23e5d7;
_0x2f3571=_0x4b0be3-_0x2f3571;
if(0x0>=_0x3f8e7d||0x0>=_0x2f3571)return;

}_0x3e19d0+=_0x25cea1;
_0x3caa19+=_0x4af066;
ig['system']['context']['save']();
this['image']['draw'](_0x3e19d0,_0x3caa19,_0x1cee71,_0x44af6e,_0x3f8e7d,_0x2f3571);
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
},'init':function(_0x2c1772,_0x175fd5){
ig['merge'](this,_0x175fd5);
this['imgName']='';
for(var _0x511325 in imgCache)imgCache[_0x511325]['path']['img']==_0x2c1772&&(this['imgName']=_0x511325);
this['parent'](_0x2c1772);
this['checkProperties']();

},'checkProperties':function(){
var _0x56e980=ig['Image']['cache'][this['path']],_0x3b031e=this['imgName']['split']('.'),_0x3b031e=jsonCache[_0x3b031e[0x0]];
if(_0x56e980)this['width']=_0x56e980['width'],this['height']=_0x56e980['height'];
else throw'image\x20hasn\x27t\x20been\x20loaded',this['imgName'];
_0x3b031e&&(this['spriteData']=_0x3b031e);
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
var _0x19f86b=ig['CallAsset']['searchSpriteData'](this['imgName'],this['frameName']);
if(_0x19f86b)this['sourceX']=_0x19f86b['frame']['x'],this['sourceY']=_0x19f86b['frame']['y'],this['width']=_0x19f86b['sourceSize']['w'],this['height']=_0x19f86b['sourceSize']['h'],this['size']['x']=_0x19f86b['sourceSize']['w'],this['size']['y']=_0x19f86b['sourceSize']['h'],this['fullSize']['x']=this['size']['x'],this['fullSize']['y']=this['size']['y'],this['drawSize']['x']=this['size']['x'],this['drawSize']['y']=this['size']['y'],this['curFrameData']=_0x19f86b;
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
'init':function(_0x2aec9c,_0x8f2bae,_0x4d6732,_0x39b97f){
this['parent'](_0x4d6732,_0x39b97f);
this['x']=_0x2aec9c;
this['y']=_0x8f2bae;

},'draw':function(_0xa8159c,_0x3fab01){
0x1>this['size']['x']||0x1>this['size']['y']?(this['checkProperties'](),this['setFrame'](),this['spriteParent']['width']=this['width'],this['spriteParent']['height']=this['height'],this['spriteParent']['size']['x']=this['width'],this['spriteParent']['size']['y']=this['height']):0x1>this['drawSize']['x']||0x1>this['drawSize']['y']||(_0xa8159c=!isNaN(_0xa8159c)?_0xa8159c:0x0,_0x3fab01=!isNaN(_0x3fab01)?_0x3fab01:0x0,this['parent'](_0xa8159c,_0x3fab01,this['sourceX'],this['sourceY'],this['drawSize']['x'],this['drawSize']['y']));

}
});
ig['SpriteAnimation']=ig['Class']['extend']({
'timer':null,'sequence':[],'frame':0x0,'tile':0x0,'loopCount':0x0,'isPlaying':!0x1,'init':function(_0x5586f1,_0x4edf5a,_0x39a305,_0x6af03d,_0xcb0438){
this['spriteParent']=_0xcb0438;
this['sheet']=_0x5586f1;
this['pivot']={
'x':_0x5586f1['width']/0x2,'y':_0x5586f1['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x4edf5a;
this['sequence']=_0x39a305;
this['stop']=!!_0x6af03d;
this['tile']=this['sequence'][0x0];
this['onComplete']=new ig['AddSignal'](_0xcb0438);
this['onLoop']=new ig['AddSignal'](_0xcb0438);
this['onEnterFrame']=new ig['AddSignal'](_0xcb0438);
this['onStart']=new ig['AddSignal'](_0xcb0438);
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

},'gotoFrame':function(_0x1cac0b){
this['timer']['set'](this['frameTime']*-_0x1cac0b-0.0001);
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
var _0x3f7d52=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3f7d52/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3f7d52%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];
0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1;
0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1);
this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['setFrame'](),this['onEnterFrame']['dispatch']());
this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['isPlaying']=!0x1,this['onComplete']['dispatch']()):this['isComplete']=!0x1;

}
}
});
ig['GenerateFrameNames']=function(_0x3cb710,_0x27a3a4,_0x2da67b,_0x3f64b1,_0x33ca32){
void 0x0===_0x3f64b1&&(_0x3f64b1='');
var _0x5193a2=[],_0x2488b4='';
if(_0x27a3a4<_0x2da67b)for(;
_0x27a3a4<=_0x2da67b;
_0x27a3a4++){
_0x2488b4='';
if('number'===typeof _0x33ca32){
var _0x5d486b=_0x27a3a4['toString']();
if(_0x5d486b['length']<_0x33ca32)for(var _0x2c7ff4=_0x33ca32-_0x5d486b['length'],_0x35278a=0x0;
_0x35278a<_0x2c7ff4;
_0x35278a++)_0x2488b4+='0';
_0x2488b4+=_0x5d486b;

}else _0x2488b4=_0x27a3a4['toString']();
_0x2488b4=_0x3cb710+_0x2488b4+_0x3f64b1;
_0x5193a2['push'](_0x2488b4);

}else for(;
_0x27a3a4>=_0x2da67b;
_0x27a3a4--){
if('number'===typeof _0x33ca32){
_0x5d486b=_0x27a3a4['toString']();
if(_0x5d486b['length']<_0x33ca32){
_0x2c7ff4=_0x33ca32-_0x5d486b['length'];
for(_0x35278a=0x0;
_0x35278a<_0x2c7ff4;
_0x35278a++)_0x2488b4+='0';

}_0x2488b4+=_0x5d486b;

}else _0x2488b4=_0x27a3a4['toString']();
_0x2488b4=_0x3cb710+_0x2488b4+_0x3f64b1;
_0x5193a2['push'](_0x2488b4);

}return _0x5193a2;

};

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.custom-entity')['requires']('impact.entity')['defines'](function(){
EntityPos=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x1cf457){
this['parentObj']=_0x1cf457;
this['x']=_0x1cf457['x'];
this['y']=_0x1cf457['y'];

},'setTo':function(_0x1f6f4c,_0x3c3f04){
this['x']=_0x1f6f4c?_0x1f6f4c:this['x'];
this['y']=_0x3c3f04?_0x3c3f04:this['y'];
this['parentObj']['x']=this['x'];
this['parentObj']['y']=this['y'];

}
});
EntityCustomEntity=ig['Entity']['extend']({
'name':'Entity','exists':!0x0,'alive':!0x0,'_alive':!0x0,'visible':!0x0,'_visible':!0x0,'zIndex':-0x1,'isResponsive':!0x0,'x':0x0,'y':0x0,'canvasPos':{
'x':0x0,'y':0x0
},'setPosition':function(_0x22972a,_0x3d4d12){
this['x']=_0x22972a?_0x22972a:this['x'];
this['y']=_0x3d4d12?_0x3d4d12:this['x'];

},'children':[],'groupParent':null,'anchor':{
'x':0x0,'y':0x0,'setTo':function(_0x112984,_0x33c963){
this['x']=_0x112984;
this['y']=0x0==_0x33c963?0x0:_0x33c963?_0x33c963:this['x'];

}
},'scale':{
'x':0x1,'y':0x1,'setTo':function(_0x1c7850,_0x1bd9eb){
this['x']=_0x1c7850;
this['y']=0x0==_0x1bd9eb?0x0:_0x1bd9eb?_0x1bd9eb:this['x'];

}
},'_scale':{
'x':0x1,'y':0x1,'setTo':function(_0x2a6e79,_0x38d61c){
this['x']=Math['abs'](_0x2a6e79)*ig['system']['scale'];
this['y']=0x0==_0x38d61c?0x0:_0x38d61c?Math['abs'](_0x38d61c)*ig['system']['scale']:this['x'];

}
},'inputEnabled':!0x1,'frameName':'','alpha':0x1,'currentPlay':'idle','width':0x0,'height':0x0,'angle':0x0,'_angle':0x0,'rotation':0x0,'_rotation':0x0,'isClicked':!0x1,'lastScale':{
'x':0x0,'y':0x0,'setTo':function(_0x31a03a,_0x238bf9){
this['x']=_0x31a03a;
this['y']=0x0==_0x238bf9?0x0:_0x238bf9?_0x238bf9:this['x'];

}
},'gravityFactor':0x0,'forseenVisible':!0x1,'isCameraLock':!0x1,'init':function(_0x2764ad,_0x36237a,_0x4b46f5){
this['parent'](_0x2764ad,_0x36237a,_0x4b46f5);
this['position']=new EntityPos(this);

},'setProperty':function(){

},'setRotation':function(_0x3f1e13){
this['_rotation']=_0x3f1e13;
this['angle']=this['rotation']['toDeg']();

},'setAngle':function(_0x2fb69a){
this['_angle']=_0x2fb69a;
this['rotation']=this['angle']['toRad']();

},'getBounds':function(_0x17164e,_0x5c174f,_0x1a1a1a,_0x19f5a5){
for(var _0x4ea94a=0x0;
_0x4ea94a<this['children']['length'];
_0x4ea94a++){
var _0x5e5c62=this['children'][_0x4ea94a];
_0x5e5c62&&_0x5e5c62['exists']&&_0x5e5c62['getBounds']&&(_0x5e5c62=_0x5e5c62['getBounds'](),null==_0x17164e?_0x17164e=_0x5e5c62['x']:_0x5e5c62['x']<_0x17164e&&(_0x17164e=_0x5e5c62['x']),null==_0x5c174f?_0x5c174f=_0x5e5c62['right']:_0x5e5c62['right']>_0x5c174f&&(_0x5c174f=_0x5e5c62['right']),null==_0x1a1a1a?_0x1a1a1a=_0x5e5c62['y']:_0x5e5c62['y']<_0x1a1a1a&&(_0x1a1a1a=_0x5e5c62['y']),null==_0x19f5a5?_0x19f5a5=_0x5e5c62['bottom']:_0x5e5c62['bottom']>_0x19f5a5&&(_0x19f5a5=_0x5e5c62['bottom']));

}return ig['game']['geom']['rectangle'](_0x17164e,_0x1a1a1a,_0x5c174f-_0x17164e,_0x19f5a5-_0x1a1a1a);

},'toLocal':function(_0x20c40e,_0x2b5fb3){
return new Vector2(_0x20c40e-this['pos']['x'],_0x2b5fb3-this['pos']['y']);

},'toGlobal':function(_0x58b1e9,_0x28836c){
return ig['World']['parentPos'](this,_0x58b1e9,_0x28836c);

},'updateChildren':function(){
for(var _0x80451f=0x0;
_0x80451f<this['children']['length'];
_0x80451f++){
var _0x916e09=this['children'][_0x80451f];
_0x916e09&&_0x916e09['exists']&&_0x916e09['alive']&&_0x916e09['update']&&_0x916e09['update']();

}this['visible']!=this['_visible']&&(this['_visible']=this['visible']);

},'drawChildren':function(){
for(var _0x342231=0x0;
_0x342231<this['children']['length'];
_0x342231++){
var _0x19d0f4=this['children'][_0x342231];
_0x19d0f4&&_0x19d0f4['exists']&&_0x19d0f4['alive']&&_0x19d0f4['draw']&&_0x19d0f4['draw']();

}
},'ghostMode':function(){
this['_alive']=!0x1;
this['ghosting']();

},'ghosting':function(){
this['alive']=!0x1;
for(var _0x241435=0x0;
_0x241435<this['children']['length'];
_0x241435++)this['children'][_0x241435]['ghosting']();

},'revive':function(){
this['_alive']=this['alive']=!0x0;
for(var _0x34ac47=0x0;
_0x34ac47<this['children']['length'];
_0x34ac47++){
var _0x1e27bd=this['children'][_0x34ac47];
_0x1e27bd['_alive']&&_0x1e27bd['revive']();

}
},'sorting':function(){
for(var _0x97fbf4=[],_0x2e41ef=0x0;
_0x2e41ef<this['children']['length'];
_0x2e41ef++){
var _0x257664=this['children'][_0x2e41ef];
_0x257664&&_0x257664['exists']&&_0x97fbf4['push'](_0x257664);

}this['children']=[];
for(_0x2e41ef=0x0;
_0x2e41ef<_0x97fbf4['length'];
_0x2e41ef++)this['children']['push'](_0x97fbf4[_0x2e41ef]);

},'kill':function(){
this['exists']=!0x1;
for(var _0x847295=0x0;
_0x847295<this['children']['length'];
_0x847295++)this['children'][_0x847295]['kill']();
ig['game']['checkZIndexGroups']();
this['clearContext']();
this['parent']();

},'clearContext':function(){
var _0x200055=ig['system']['context'];
_0x200055['save']();
_0x200055['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x200055['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.custom-animation')['requires']('impact.animation','plugins.addon.raw-image','plugins.addon.add-signal')['defines'](function(){
ig['CustomAnimSheet']=ig['AnimationSheet']['extend']({
'init':function(_0x4437db,_0x5e8426,_0x45a6f4){
this['image']=new ig['RawImage'](_0x4437db);
this['width']=_0x5e8426?_0x5e8426:this['image']['size']['x'];
this['height']=_0x45a6f4?_0x45a6f4:this['image']['size']['y'];

}
});
ig['CustomAnimation']=ig['Animation']['extend']({
'init':function(_0x1f3a39,_0x4db4bb,_0x2f2459,_0x39b346,_0xb11bc3){
this['parent'](_0x1f3a39,_0x4db4bb,_0x2f2459,_0x39b346);
this['onComplete']=new ig['AddSignal'](_0xb11bc3);
this['onLoop']=new ig['AddSignal'](_0xb11bc3);
this['onEnterFrame']=new ig['AddSignal'](_0xb11bc3);
this['onStart']=new ig['AddSignal'](_0xb11bc3);
this['isStarting']=this['isLooping']=this['isComplete']=!0x1;
this['prevFrame']=this['frame'];
this['isPaused']=!0x1;

},'update':function(){
this['isPaused']||(this['parent'](),this['sheet']['image']['update'](),0x0==this['frame']&&0x0==this['loopCount']?this['isStarting']||(this['isStarting']=!0x0,this['onStart']['dispatch']()):this['isStarting']=!0x1,0x0==this['frame']&&0x0<this['loopCount']?this['isLooping']||(this['isLooping']=!0x0,this['onLoop']['dispatch']()):this['isLooping']&&(this['isLooping']=!0x1),this['prevFrame']!=this['frame']&&(this['prevFrame']=this['frame'],this['onEnterFrame']['dispatch']()),this['stop']&&0x0<this['loopCount']?this['isComplete']||(this['isComplete']=!0x0,this['onComplete']['dispatch']()):this['isComplete']=!0x1);

},'draw':function(_0x405aae,_0x1038f0){
var _0x4c19f6=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x405aae>ig['system']['width']||_0x1038f0>ig['system']['height']||0x0>_0x405aae+_0x4c19f6||0x0>_0x1038f0+_0x4c19f6||0x1>this['sheet']['width']||0x1>this['sheet']['height']||this['sheet']['image']['drawTile'](_0x405aae,_0x1038f0,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.sprite')['requires']('game.entities.addon.custom-entity','plugins.addon.raw-image','plugins.addon.custom-animation','plugins.addon.sprite-animation','plugins.addon.add-signal')['defines'](function(){
EntitySprite=EntityCustomEntity['extend']({
'name':'Sprite','type':ig['Entity']['TYPE']['A'],'setAnimSheet':{

},'setAnims':{

},'typeSprite':0x0,'init':function(_0x72f8d0,_0xe8b6da,_0xee7264){
this['x']=_0x72f8d0;
this['y']=_0xe8b6da;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x72f8d0,_0xe8b6da,_0xee7264);

},'setProperties':function(_0x54ed05){
this['_frameName']=this['frameName']='';
this['anims']={

};
this['currentAnim']=null;
this['imgName']='';
for(var _0x56760d in imgCache)imgCache[_0x56760d]['path']['img']==_0x54ed05&&(this['imgName']=_0x56760d);
this['path']=_0x54ed05;
this['animSheet']=ig['CallAsset']['addImage'](0x0,0x0,this['imgName'],{
'spriteParent':this
},'ig.SpriteAnimationSheet');
this['width']=this['animSheet']['width'];
this['height']=this['animSheet']['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];
this['update']();

},'addAnim':function(_0x5a36ff,_0x81869a,_0x53ed6a,_0x596a00){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5a36ff+'\x20to.';
_0x81869a=new ig['SpriteAnimation'](this['animSheet'],_0x81869a,_0x53ed6a,_0x596a00,this);
return this['anims'][_0x5a36ff]=_0x81869a;

},'playAnim':function(_0x9f81e6){
var _0x350d72=this['anims'][_0x9f81e6];
_0x350d72&&!_0x350d72['isPlaying']&&(this['currentPlay']=_0x9f81e6,this['currentAnim']=_0x350d72,this['currentAnim']['isPlaying']=!0x0,this['currentAnim']['rewind']());

},'stopAnim':function(_0x37f4ce){
if((_0x37f4ce=this['anims'][_0x37f4ce])&&_0x37f4ce['isPlaying'])this['currentAnim']['isPlaying']=!0x1,this['currentPlay']='',this['currentAnim']=null,_0x37f4ce['rewind']();

},'addChild':function(_0x19a581){
_0x19a581['groupParent']=this;
this['children']['push'](_0x19a581);
ig['game']['checkZIndexGroups']();
_0x19a581['setProperty']&&_0x19a581['setProperty']();

},'removeChild':function(_0x14b2d4){
var _0x4ad04d=this['children']['indexOf'](_0x14b2d4);
this['children']['splice'](_0x4ad04d,0x1);
_0x14b2d4['zIndex']=-0x1;
_0x14b2d4['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x1a827b,_0x255cb3){
this['scale']['setTo'](_0x1a827b,_0x255cb3);
this['lastScale']['setTo'](_0x1a827b,_0x255cb3);
this['_scale']['setTo'](Math['abs'](_0x1a827b),Math['abs'](_0x255cb3));

},'getBounds':function(){
var _0x358119=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x358119['x'],_0x358119['right'],_0x358119['y'],_0x358119['bottom']);

},'setProperty':function(){
var _0x1bbbd5=this['width'],_0x546473=this['height'],_0x354d16=-(_0x1bbbd5*this['anchor']['x']),_0x53dcd1=-(_0x546473*this['anchor']['y']),_0x37c2bc=ig['game']['screen']['x'],_0x214896=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x214896=_0x37c2bc=0x0);
_0x546473=ig['game']['geom']['rectangle'](_0x354d16,_0x53dcd1,_0x1bbbd5,_0x546473);
_0x1bbbd5=[];
_0x1bbbd5[0x0]={
'x':_0x546473['x'],'y':_0x546473['y']
};
_0x1bbbd5[0x1]={
'x':_0x546473['right'],'y':_0x546473['y']
};
_0x1bbbd5[0x2]={
'x':_0x546473['right'],'y':_0x546473['bottom']
};
_0x1bbbd5[0x3]={
'x':_0x546473['x'],'y':_0x546473['bottom']
};
for(_0x546473=0x0;
_0x546473<_0x1bbbd5['length'];
_0x546473++)_0x354d16=ig['World']['parentPos'](this,_0x1bbbd5[_0x546473]['x'],_0x1bbbd5[_0x546473]['y']),_0x1bbbd5[_0x546473]={
'x':_0x354d16['x'],'y':_0x354d16['y']
};
_0x1bbbd5=ig['World']['getBounds'](_0x1bbbd5);
this['pos']['x']=_0x1bbbd5['x']-_0x37c2bc;
this['pos']['y']=_0x1bbbd5['y']-_0x214896;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x37c2bc=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x37c2bc['x'],this['pos']['y']=_0x37c2bc['y']);
this['size']['x']=_0x1bbbd5['width'];
this['size']['y']=_0x1bbbd5['height'];
_0x37c2bc=this['lastScale']['y'];
_0x214896=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x214896!=_0x37c2bc)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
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
var _0x380888=ig['game']['screen']['x'],_0x5a6b36=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x5a6b36=_0x380888=0x0);
var _0x6c31c=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x380888=_0x6c31c['x']+this['x']-_0x380888,_0x5a6b36=_0x6c31c['y']+this['y']-_0x5a6b36;
curState();
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5a6b36=ig['responsive']['toAnchor'](_0x380888,_0x5a6b36,ig['game']['anchorType']),_0x380888=_0x5a6b36['x'],_0x5a6b36=_0x5a6b36['y']);
var _0x12ab5e=_0x6c31c=0x1;
0x0>this['scale']['x']&&(_0x6c31c=-0x1);
0x0>this['scale']['y']&&(_0x12ab5e=-0x1);
var _0x11a96e=ig['system']['context'];
_0x11a96e['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']*=this['alpha']);
_0x11a96e['translate'](ig['system']['getDrawPos'](_0x380888),ig['system']['getDrawPos'](_0x5a6b36));
_0x11a96e['rotate'](this['rotation']);
_0x11a96e['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x6c31c||0x0>_0x12ab5e)_0x11a96e['save'](),_0x11a96e['scale'](_0x6c31c,_0x12ab5e);
this['animSheet']['draw'](-(this['width']*this['anchor']['x']),-(this['height']*this['anchor']['y']));
_0x11a96e['translate'](ig['system']['getDrawPos'](-_0x380888),ig['system']['getDrawPos'](-_0x5a6b36));
this['drawChildren']();
(0x0>_0x6c31c||0x0>_0x12ab5e)&&_0x11a96e['restore']();
_0x11a96e['restore']();

}
},'clicked':function(){
console['log']('click');
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

},'updateVel':function(){
this['last']['x']=this['x'];
this['last']['y']=this['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x360d5e=ig['game']['collisionMap']['trace'](this['x'],this['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x360d5e);

},'handleMovementTrace':function(_0x22e6be){
this['standing']=!0x1;
_0x22e6be['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x22e6be['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x22e6be['collision']['slope']){
var _0x589a53=_0x22e6be['collision']['slope'];
if(0x0<this['bounciness']){
var _0x492644=this['vel']['x']*_0x589a53['nx']+this['vel']['y']*_0x589a53['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x589a53['nx']*_0x492644)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x589a53['ny']*_0x492644)*this['bounciness'];

}else _0x492644=(this['vel']['x']*_0x589a53['x']+this['vel']['y']*_0x589a53['y'])/(_0x589a53['x']*_0x589a53['x']+_0x589a53['y']*_0x589a53['y']),this['vel']['x']=_0x589a53['x']*_0x492644,this['vel']['y']=_0x589a53['y']*_0x492644,_0x589a53=Math['atan2'](_0x589a53['x'],_0x589a53['y']),_0x589a53>this['slopeStanding']['min']&&_0x589a53<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['x']=_0x22e6be['pos']['x'];
this['y']=_0x22e6be['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.group')['requires']('game.entities.addon.custom-entity')['defines'](function(){
EntityGroup=EntityCustomEntity['extend']({
'name':'Group','init':function(_0x319021,_0x56f3b5,_0x511087){
this['x']=_0x319021?_0x319021:0x0;
this['y']=_0x56f3b5?_0x56f3b5:0x0;
this['parent'](_0x319021,_0x56f3b5,_0x511087);

},'add':function(_0x50d93e){
_0x50d93e['groupParent']=this;
this['children']['push'](_0x50d93e);
ig['game']['checkZIndexGroups']();
_0x50d93e['setProperty']&&_0x50d93e['setProperty']();
this['setLength']();

},'remove':function(_0x498577){
var _0xbe7f84=this['children']['indexOf'](_0x498577);
this['children']['splice'](_0xbe7f84,0x1);
_0x498577['zIndex']=-0x1;
_0x498577['groupParent']=null;
ig['game']['checkZIndexGroups']();
_0x498577['setProperty']&&_0x498577['setProperty']();
this['setLength']();

},'removeAll':function(){
for(var _0x4290f1=0x0;
_0x4290f1<this['children']['length'];
_0x4290f1++){
var _0x50a71a=this['children'][_0x4290f1];
_0x50a71a['zIndex']=-0x1;
_0x50a71a['groupParent']=null;

}this['children']=[];
ig['game']['checkZIndexGroups']();
this['setProperty']();
this['setLength']();

},'bringToTop':function(_0x530bc6){
var _0x1e18ac=this['children']['indexOf'](_0x530bc6);
0x0>_0x1e18ac||(this['children']['splice'](_0x1e18ac,0x1),this['children']['push'](_0x530bc6),ig['game']['checkZIndexGroups']());

},'sendToBack':function(_0x264934){
var _0x19d1bd=this['children']['indexOf'](_0x264934);
0x0>_0x19d1bd||(this['children']['splice'](_0x19d1bd,0x1),this['children']['splice'](0x0,0x0,_0x264934),ig['game']['checkZIndexGroups']());

},'getBounds':function(){
return this['parent'](this['pos']['x'],this['pos']['x'],this['pos']['y'],this['pos']['y']);

},'setProperty':function(){
var _0x32252c=this['groupParent']?ig['World']['parentPos'](this['groupParent'],this['x'],this['y']):{
'x':this['x'],'y':this['y']
},_0x54adc0=_0x32252c['x'],_0x32252c=_0x32252c['y'],_0x1f0bb6=ig['game']['screen']['x'],_0xdd6baa=ig['game']['screen']['y'];
this['isCameraLock']&&(_0xdd6baa=_0x1f0bb6=0x0);
this['pos']['x']=_0x54adc0-_0x1f0bb6;
this['pos']['y']=_0x32252c-_0xdd6baa;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x54adc0=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x54adc0['x'],this['pos']['y']=_0x54adc0['y']);
_0x54adc0=this['lastScale']['y'];
_0x32252c=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x32252c!=_0x54adc0)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);
this['anchor']['setTo'](0x0);

},'setScale':function(_0x29a992,_0x4cc72c){
this['scale']['setTo'](_0x29a992,_0x4cc72c);
this['lastScale']['setTo'](_0x29a992,_0x4cc72c);
this['_scale']['setTo'](_0x29a992,_0x4cc72c);

},'setLength':function(){
var _0x7f5ce3=this['getBounds']();
this['width']=_0x7f5ce3['width'];
this['height']=_0x7f5ce3['height'];
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'sortByYAscending':function(){
for(var _0x5bde60=[];
_0x5bde60['length']<this['children']['length'];
){
for(var _0x4592b4=null,_0x30e280=0x0;
_0x30e280<this['children']['length'];
_0x30e280++){
var _0x29200e=this['children'][_0x30e280];
if(!(0x0<=_0x5bde60['indexOf'](_0x29200e)))if(_0x4592b4){
var _0x46ada3=_0x29200e['getBounds'](),_0x46ada3=_0x46ada3['y']+_0x46ada3['height'],_0x106836=_0x4592b4['getBounds']();
_0x46ada3<_0x106836['y']+_0x106836['height']&&(_0x4592b4=_0x29200e);

}else _0x4592b4=_0x29200e;

}_0x5bde60['push'](_0x4592b4);

}this['children']=[];
for(_0x30e280=0x0;
_0x30e280<_0x5bde60['length'];
_0x30e280++)_0x29200e=_0x5bde60[_0x30e280],this['children']['push'](_0x29200e);
ig['game']['checkZIndexGroups']();
this['setLength']();

},'update':function(){
this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&(this['sorting'](),this['updateChildren'](),this['setLength'](),this['setProperty']());

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']){
var _0x20e7e3=ig['game']['screen']['x'],_0x5813ca=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x5813ca=_0x20e7e3=0x0);
var _0x954d02=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x20e7e3=_0x954d02['x']+this['x']-_0x20e7e3,_0x5813ca=_0x954d02['y']+this['y']-_0x5813ca;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x5813ca=ig['responsive']['toAnchor'](_0x20e7e3,_0x5813ca,ig['game']['anchorType']),_0x20e7e3=_0x5813ca['x'],_0x5813ca=_0x5813ca['y']);
var _0x418d75=_0x954d02=0x1;
0x0>this['scale']['x']&&(_0x954d02=-0x1);
0x0>this['scale']['y']&&(_0x418d75=-0x1);
var _0x2c4d22=ig['system']['context'];
_0x2c4d22['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']*=this['alpha']);
_0x2c4d22['translate'](ig['system']['getDrawPos'](_0x20e7e3),ig['system']['getDrawPos'](_0x5813ca));
_0x2c4d22['rotate'](this['rotation']);
_0x2c4d22['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x954d02||0x0>_0x418d75)_0x2c4d22['save'](),_0x2c4d22['scale'](_0x954d02,_0x418d75);
_0x2c4d22['translate'](ig['system']['getDrawPos'](-_0x20e7e3),ig['system']['getDrawPos'](-_0x5813ca));
this['drawChildren']();
(0x0>_0x954d02||0x0>_0x418d75)&&_0x2c4d22['restore']();
_0x2c4d22['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.add-image')['requires']('plugins.addon.raw-image')['defines'](function(){
ig['ImagePosition']=ig['Class']['extend']({
'x':0x0,'y':0x0,'init':function(_0x2dfe04){
this['parentObj']=_0x2dfe04;
this['x']=_0x2dfe04['x'];
this['y']=_0x2dfe04['y'];

},'setTo':function(_0x353e96,_0x372a74){
this['x']=_0x353e96?_0x353e96:this['x'];
this['y']=_0x372a74?_0x372a74:this['y'];
this['parentObj']['x']=this['x'];
this['parentObj']['y']=this['y'];

}
});
ig['AddImage']=ig['RawImage']['extend']({
'name':'Image','sourceX':0x0,'sourceY':0x0,'spriteData':null,'isReady':!0x1,'isResponsive':!0x0,'isCameraLock':!0x1,'init':function(_0x2b8cd7,_0x2187fb,_0x2f49c5,_0x32939b){
this['parent'](_0x2f49c5,_0x32939b);
this['x']=_0x2b8cd7;
this['y']=_0x2187fb;
this['position']=new ig['ImagePosition'](this);

},'addChild':function(_0x4ca804){
_0x4ca804['groupParent']=this;
this['children']['push'](_0x4ca804);
ig['game']['checkZIndexGroups']();

},'removeChild':function(_0x3c537b){
var _0x672a43=this['children']['indexOf'](_0x3c537b);
this['children']['splice'](_0x672a43,0x1);
_0x3c537b['zIndex']=-0x1;
_0x3c537b['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setProperty':function(){
var _0x1c8211=this['width'],_0x4a563a=this['height'],_0x58a0b4=-(_0x1c8211*this['anchor']['x']),_0x3d2123=-(_0x4a563a*this['anchor']['y']),_0x1d4cd2=ig['game']['screen']['x'],_0x5cc91c=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x5cc91c=_0x1d4cd2=0x0);
_0x4a563a=ig['game']['geom']['rectangle'](_0x58a0b4,_0x3d2123,_0x1c8211,_0x4a563a);
_0x1c8211=[];
_0x1c8211[0x0]={
'x':_0x4a563a['x'],'y':_0x4a563a['y']
};
_0x1c8211[0x1]={
'x':_0x4a563a['right'],'y':_0x4a563a['y']
};
_0x1c8211[0x2]={
'x':_0x4a563a['right'],'y':_0x4a563a['bottom']
};
_0x1c8211[0x3]={
'x':_0x4a563a['x'],'y':_0x4a563a['bottom']
};
for(_0x4a563a=0x0;
_0x4a563a<_0x1c8211['length'];
_0x4a563a++)_0x58a0b4=ig['World']['parentPos'](this,_0x1c8211[_0x4a563a]['x'],_0x1c8211[_0x4a563a]['y']),_0x1c8211[_0x4a563a]={
'x':_0x58a0b4['x'],'y':_0x58a0b4['y']
};
_0x1c8211=ig['World']['getBounds'](_0x1c8211);
this['pos']['x']=_0x1c8211['x']-_0x1d4cd2;
this['pos']['y']=_0x1c8211['y']-_0x5cc91c;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x1d4cd2=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x1d4cd2['x'],this['pos']['y']=_0x1d4cd2['y']);
this['size']['x']=_0x1c8211['width'];
this['size']['y']=_0x1c8211['height'];
_0x1d4cd2=this['lastScale']['y'];
_0x5cc91c=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x5cc91c!=_0x1d4cd2)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'setAngle':function(_0xc454ec){
this['_angle']=_0xc454ec;
this['rotation']=this['angle']['toRad']();

},'setRotation':function(_0x44ed06){
this['_rotation']=_0x44ed06;
this['angle']=this['rotation']['toDeg']();

},'getBounds':function(){
return ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'updateChildren':function(){
for(var _0x5449ec=0x0;
_0x5449ec<this['children']['length'];
_0x5449ec++){
var _0x540f19=this['children'][_0x5449ec];
_0x540f19&&_0x540f19['exists']&&_0x540f19['alive']&&_0x540f19['update']&&_0x540f19['update']();

}
},'drawChildren':function(){
for(var _0x43cf50=0x0;
_0x43cf50<this['children']['length'];
_0x43cf50++){
var _0x2e901f=this['children'][_0x43cf50];
_0x2e901f&&_0x2e901f['exists']&&_0x2e901f['alive']&&_0x2e901f['draw']&&_0x2e901f['draw']();

}
},'kill':function(){
this['exists']=!0x1;
for(var _0x4f65ff=0x0;
_0x4f65ff<this['children']['length'];
_0x4f65ff++)this['children'][_0x4f65ff]['kill']();
ig['game']['checkZIndexGroups']();
_0x4f65ff=ig['system']['context'];
_0x4f65ff['save']();
_0x4f65ff['clearRect'](this['pos']['x'],this['pos']['y'],this['width'],this['height']);
_0x4f65ff['restore']();

},'setScale':function(_0x44ab15,_0x164f29){
this['scale']['setTo'](_0x44ab15,_0x164f29);
this['lastScale']['setTo'](_0x44ab15,_0x164f29);
this['_scale']['setTo'](Math['abs'](_0x44ab15),Math['abs'](_0x164f29));

},'update':function(){
this['parent']();
this['setProperty']();
this['updateChildren']();

},'draw':function(){
if(this['exists']&&this['visible']&&this['alive'])if(0x1>this['size']['x']||0x1>this['size']['y'])this['checkProperties'](),this['setFrame']();
else if(!(0x1>this['drawSize']['x']||0x1>this['drawSize']['y'])){
var _0x28e235=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x5f442a=_0x28e235['x'],_0x28e235=_0x28e235['y'],_0x17e0b4=ig['game']['screen']['x'],_0x1b1024=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x1b1024=_0x17e0b4=0x0);
_0x5f442a=_0x5f442a+this['x']-_0x17e0b4;
_0x28e235=_0x28e235+this['y']-_0x1b1024;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x28e235=ig['responsive']['toAnchor'](_0x5f442a,_0x28e235,ig['game']['anchorType']),_0x5f442a=_0x28e235['x'],_0x28e235=_0x28e235['y']);
var _0x1b1024=this['sourceX'],_0x17e0b4=this['sourceY'],_0x19aa8a=this['drawSize']['x'],_0x13608d=this['drawSize']['y'],_0x14d68a=0x1,_0x72d7da=0x1;
0x0>this['scale']['x']&&(_0x14d68a=-0x1);
0x0>this['scale']['y']&&(_0x72d7da=-0x1);
this['rotation']['toDeg']();
var _0x7b745a=this['width']*this['anchor']['x'],_0x7705d0=this['height']*this['anchor']['y'],_0x52ce51=ig['system']['context'];
_0x52ce51['save']();
0x1!=this['alpha']&&(_0x52ce51['globalAlpha']*=this['alpha']);
_0x52ce51['translate'](ig['system']['getDrawPos'](_0x5f442a),ig['system']['getDrawPos'](_0x28e235));
_0x52ce51['rotate'](this['rotation']);
_0x52ce51['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x14d68a||0x0>_0x72d7da)_0x52ce51['save'](),_0x52ce51['scale'](_0x14d68a,_0x72d7da);
_0x52ce51['translate'](ig['system']['getDrawPos'](-_0x5f442a),ig['system']['getDrawPos'](-_0x28e235));
_0x52ce51['translate'](ig['system']['getDrawPos'](_0x5f442a-_0x7b745a),ig['system']['getDrawPos'](_0x28e235-_0x7705d0));
this['parent'](0x0,0x0,_0x1b1024,_0x17e0b4,_0x19aa8a,_0x13608d,!0x1,!0x1);
_0x52ce51['translate'](ig['system']['getDrawPos'](-_0x5f442a+_0x7b745a),ig['system']['getDrawPos'](-_0x28e235+_0x7705d0));
this['drawChildren']();
(0x0>_0x14d68a||0x0>_0x72d7da)&&_0x52ce51['restore']();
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
},'init':function(_0x4e1cb0,_0x236682,_0x23b943){
this['x']=_0x4e1cb0;
this['y']=_0x236682;
this['parent'](_0x4e1cb0,_0x236682,_0x23b943);
this['showText']='';
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);

},'inputProperty':function(_0x2ae4e0,_0x277feb,_0x7abd7d){
this['showText']=_0x2ae4e0;
this['fontSize']=_0x277feb;
this['fontType']=_0x7abd7d;
this['updateText']();

},'setShadow':function(_0x4598c1,_0x5e0ec1,_0x56772d,_0x13dbfd,_0x135da0,_0x57923e){
void 0x0===_0x4598c1&&(_0x4598c1=0x0);
void 0x0===_0x5e0ec1&&(_0x5e0ec1=0x0);
void 0x0===_0x56772d&&(_0x56772d='rgba(0,\x200,\x200,\x201)');
void 0x0===_0x13dbfd&&(_0x13dbfd=0x0);
void 0x0===_0x135da0&&(_0x135da0=!0x0);
void 0x0===_0x57923e&&(_0x57923e=!0x0);
this['style']['shadowOffsetX']=_0x4598c1;
this['style']['shadowOffsetY']=_0x5e0ec1;
this['style']['shadowColor']=_0x56772d;
this['style']['shadowBlur']=_0x13dbfd;
this['style']['shadowStroke']=_0x135da0;
this['style']['shadowFill']=_0x57923e;
this['style']['enableShadow']=!0x0;
return this;

},'checkLines':function(){
var _0x3a73cf='';
try{
var _0x46a75d=this['showText'],_0xb29dae=_0x46a75d['split']('\x0a');

}catch(_0x52a708){
throw'text\x20not\x20detected';

}_0x46a75d=this['showText'];
_0xb29dae=_0x46a75d['split']('\x0a');
if(this['wordWrap']){
var _0x46a75d=ig['system']['context'],_0xdd5b0a=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x46a75d['save']();
_0x46a75d['font']=_0xdd5b0a;
0x0<this['strokeThickness']&&(_0x46a75d['strokeStyle']=this['stroke'],_0x46a75d['lineWidth']=this['strokeThickness']);
for(_0xdd5b0a=0x0;
_0xdd5b0a<_0xb29dae['length'];
_0xdd5b0a++){
for(var _0x52a0a5=_0xb29dae[_0xdd5b0a]['split'](this['seperator']),_0x422fd8=0x0,_0x34f2e6=0x0;
_0x34f2e6<_0x52a0a5['length'];
_0x34f2e6++){
var _0x22ee8c=_0x52a0a5[_0x34f2e6],_0x304e55='';
0x0<_0x34f2e6&&(_0x304e55=this['seperator']);
var _0x304e55=_0x304e55+_0x22ee8c,_0x3752a2=_0x46a75d['measureText'](_0x304e55)['width'],_0x422fd8=_0x422fd8+_0x3752a2;
_0x422fd8>=this['wordWrapWidth']&&(_0x304e55='\x0a'+_0x22ee8c,_0x422fd8=_0x46a75d['measureText'](_0x22ee8c)['width']);
_0x3a73cf+=_0x304e55;

}_0xdd5b0a<_0xb29dae['length']-0x1&&(_0x3a73cf+='\x0a');

}_0x46a75d['restore']();
return _0x3a73cf;

}return _0x46a75d;

},'updateText':function(){
this['lines']=[];
for(var _0x9d42a0=this['checkLines']()['split']('\x0a'),_0x378a59=0x0;
_0x378a59<_0x9d42a0['length'];
_0x378a59++)this['lines']['push'](_0x9d42a0[_0x378a59]);
this['textAnchor']['x']=0x0;
switch(this['align']){
case'right':this['textAnchor']['x']=0x1;
break;
case'center':this['textAnchor']['x']=0.5;
break;
case'left':this['textAnchor']['x']=0x0;

}this['getDimension']();

},'getDimension':function(){
var _0x23124f=ig['system']['context'],_0x1a673a=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x23124f['save']();
_0x23124f['font']=_0x1a673a;
for(var _0x1a673a=null,_0x5d36ab=0x0,_0x3c4581=0x0;
_0x3c4581<this['lines']['length'];
_0x3c4581++){
for(var _0xe236f5=this['lines'][_0x3c4581],_0x1d1612=0x0,_0x4efcb4=0x0;
_0x4efcb4<_0xe236f5['length'];
_0x4efcb4++)var _0x21daf6=_0x23124f['measureText'](_0xe236f5[_0x4efcb4])['width'],_0x1d1612=_0x1d1612+_0x21daf6;
_0x1a673a?_0x1d1612>_0x1a673a&&(_0x1a673a=_0x1d1612):_0x1a673a=_0x1d1612;
_0x5d36ab+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x1a673a;
this['height']=_0x5d36ab;
_0x23124f['restore']();

},'setLength':function(){
var _0x23fcd9=this['_scale']['x']*this['width'],_0x248a3e=this['_scale']['y']*this['height'],_0x23fcd9=this['groupParent']?ig['World']['getGlobalDimension'](this['groupParent'],_0x23fcd9,_0x248a3e):{
'width':_0x23fcd9,'height':_0x248a3e
};
return{
'x':_0x23fcd9['width'],'y':_0x23fcd9['height']
};

},'setScale':function(_0x433d8e,_0x5ef084){
this['scale']['setTo'](_0x433d8e,_0x5ef084);
this['lastScale']['setTo'](_0x433d8e,_0x5ef084);
this['_scale']['setTo'](Math['abs'](_0x433d8e),Math['abs'](_0x5ef084));

},'setText':function(_0x126ec0){
this['showText']=_0x126ec0+'';

},'getBounds':function(){
var _0x3da006=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x3da006['x'],_0x3da006['right'],_0x3da006['y'],_0x3da006['bottom']);

},'setProperty':function(){
var _0x58e527=this['width'],_0x246274=this['height'],_0x2afe95=-(_0x58e527*this['anchor']['x']),_0x2b3436=-(_0x246274*this['anchor']['y']);
0x0>this['scale']['x']&&(_0x2afe95=-((0x1-this['anchor']['x'])*_0x58e527));
0x0>this['scale']['y']&&(_0x2b3436=-((0x1-this['anchor']['y'])*_0x246274));
_0x246274=ig['game']['geom']['rectangle'](_0x2afe95,_0x2b3436,_0x58e527,_0x246274);
_0x58e527=[];
_0x58e527[0x0]={
'x':_0x246274['x'],'y':_0x246274['y']
};
_0x58e527[0x1]={
'x':_0x246274['right'],'y':_0x246274['y']
};
_0x58e527[0x2]={
'x':_0x246274['right'],'y':_0x246274['bottom']
};
_0x58e527[0x3]={
'x':_0x246274['x'],'y':_0x246274['bottom']
};
for(_0x246274=0x0;
_0x246274<_0x58e527['length'];
_0x246274++)_0x2afe95=ig['World']['parentPos'](this,_0x58e527[_0x246274]['x'],_0x58e527[_0x246274]['y']),_0x58e527[_0x246274]={
'x':_0x2afe95['x'],'y':_0x2afe95['y']
};
_0x58e527=ig['World']['getBounds'](_0x58e527);
_0x246274=ig['game']['screen']['x'];
_0x2afe95=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x2afe95=_0x246274=0x0);
this['pos']['x']=_0x58e527['x']-_0x246274;
this['pos']['y']=_0x58e527['y']-_0x2afe95;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x246274=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x246274['x'],this['pos']['y']=_0x246274['y']);
this['size']['x']=_0x58e527['width'];
this['size']['y']=_0x58e527['height'];
_0x58e527=this['lastScale']['y'];
_0x246274=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x246274!=_0x58e527)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x2)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x2)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'addChild':function(_0x3f8541){
_0x3f8541['groupParent']=this;
this['children']['push'](_0x3f8541);
ig['game']['checkZIndexGroups']();

},'removeChild':function(_0x5c7c78){
var _0x1e1fea=this['children']['indexOf'](_0x5c7c78);
this['children']['splice'](_0x1e1fea,0x1);
_0x5c7c78['zIndex']=-0x1;
_0x5c7c78['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'checkPointer':function(){
if(this['inputEnabled']){
var _0x407f5d=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x121014=ig['game']['pointer']['pos'];
_0x121014['x']>=_0x407f5d['x']&&_0x121014['x']<=_0x407f5d['right']&&_0x121014['y']>=_0x407f5d['y']&&_0x121014['y']<=_0x407f5d['bottom']&&ig['game']['pointer']['check'](this);

}
},'update':function(){
this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&(this['sorting'](),this['updateText'](),this['setProperty'](),this['updateChildren'](),this['checkPointer'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'setGradient':function(_0x475245,_0x17fe04,_0x3b5738){
0x2>_0x475245['length']||(this['gradientData']['enabled']=!0x0,this['gradientData']['colors']=_0x475245,this['gradientData']['typeGradient']=_0x3b5738?_0x3b5738:'none',this['gradientData']['gradientPos']=_0x17fe04);

},'draw':function(){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x2c2c47=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0xdb538=ig['game']['screen']['x'],_0x3fc67e=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x3fc67e=_0xdb538=0x0);
var _0x5c4c3b=_0x2c2c47['x']+this['x']-_0xdb538,_0x397c4a=_0x2c2c47['y']+this['y']-_0x3fc67e,_0x2c2c47=_0x5c4c3b-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x3fc67e=_0x397c4a-this['height']*this['anchor']['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0xdb538=ig['responsive']['toAnchor'](_0x2c2c47,_0x3fc67e,ig['game']['anchorType']),_0x2c2c47=_0xdb538['x'],_0x3fc67e=_0xdb538['y'],_0xdb538=ig['responsive']['toAnchor'](_0x5c4c3b,_0x397c4a,ig['game']['anchorType']),_0x5c4c3b=_0xdb538['x'],_0x397c4a=_0xdb538['y']);
var _0x4b3387=_0xdb538=0x1;
0x0>this['scale']['x']&&(_0xdb538=-0x1);
0x0>this['scale']['y']&&(_0x4b3387=-0x1);
var _0xd40e07=ig['system']['context'],_0x6dceb4=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0xd40e07['save']();
0x1!=this['alpha']&&(_0xd40e07['globalAlpha']*=this['alpha']);
_0xd40e07['translate'](ig['system']['getDrawPos'](_0x5c4c3b),ig['system']['getDrawPos'](_0x397c4a));
_0xd40e07['rotate'](this['rotation']);
_0xd40e07['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0xdb538||0x0>_0x4b3387)_0xd40e07['save'](),_0xd40e07['scale'](_0xdb538,_0x4b3387);
_0xd40e07['translate'](ig['system']['getDrawPos'](-_0x5c4c3b),ig['system']['getDrawPos'](-_0x397c4a));
if(this['gradientData']['enabled']){
for(var _0x5c4c3b=this['gradientData']['gradientPos'],_0x397c4a=_0xd40e07['createLinearGradient'](this['pos']['x'],this['pos']['y'],this['pos']['x']+_0x5c4c3b['x'],this['pos']['y']+_0x5c4c3b['y']),_0xb6aa4=0x1/(this['gradientData']['colors']['length']-0x1),_0x3d2075=0x0,_0x5c4c3b=0x0;
_0x5c4c3b<this['gradientData']['colors']['length'];
_0x5c4c3b++){
var _0x5d9508=this['gradientData']['colors'][_0x5c4c3b],_0x3d2075=_0x3d2075+_0xb6aa4*_0x5c4c3b;
0x1<_0x3d2075&&(_0x3d2075=0x1);
_0x397c4a['addColorStop'](_0x3d2075+'',_0x5d9508);

}_0x5c4c3b=_0x397c4a;

}else _0x5c4c3b=this['fill'];
_0xd40e07['fillStyle']=_0x5c4c3b;
_0xd40e07['textBaseline']='alphabetic';
_0xd40e07['font']=_0x6dceb4;
_0xd40e07['textAlign']=this['align'];
_0xd40e07['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0xd40e07['save'](),_0xd40e07['shadowOffsetX']=this['style']['shadowOffsetX'],_0xd40e07['shadowOffsetY']=this['style']['shadowOffsetY'],_0xd40e07['shadowColor']=this['style']['shadowColor'],_0xd40e07['shadowBlur']=this['style']['shadowBlur']);
for(_0x5c4c3b=0x0;
_0x5c4c3b<this['lines']['length'];
_0x5c4c3b++)_0x6dceb4=this['lines'][_0x5c4c3b],_0x397c4a=this['fontSize']+this['lineSpacing'],_0x397c4a=_0x3fc67e+0.8*_0x397c4a+_0x5c4c3b*_0x397c4a,0x0<this['strokeThickness']&&(_0xd40e07['strokeStyle']=this['stroke'],_0xd40e07['lineWidth']=this['strokeThickness'],_0xd40e07['strokeText'](_0x6dceb4,_0x2c2c47,_0x397c4a));
this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0xd40e07['restore']();
for(_0x5c4c3b=0x0;
_0x5c4c3b<this['lines']['length'];
_0x5c4c3b++)_0x6dceb4=this['lines'][_0x5c4c3b],_0x397c4a=this['fontSize']+this['lineSpacing'],_0x397c4a=_0x3fc67e+0.8*_0x397c4a+_0x5c4c3b*_0x397c4a,_0xd40e07['fillText'](_0x6dceb4,_0x2c2c47,_0x397c4a);
this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0xd40e07['restore']();
this['drawChildren']();
(0x0>_0xdb538||0x0>_0x4b3387)&&_0xd40e07['restore']();
_0xd40e07['restore']();

}
},'rotateChar':function(_0xf3a299,_0x534a7a,_0x12c634){
var _0x259e3a=ig['system']['context'];
_0x259e3a['save']();
_0x259e3a['translate'](ig['system']['getDrawPos'](_0xf3a299['x']),ig['system']['getDrawPos'](_0xf3a299['y']));
_0x259e3a['rotate'](_0x12c634);
_0x259e3a['translate'](ig['system']['getDrawPos'](-_0xf3a299['x']),ig['system']['getDrawPos'](-_0xf3a299['y']));
_0x259e3a['fillText'](_0x534a7a,_0xf3a299['x'],_0xf3a299['y']);
_0x259e3a['restore']();

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['onClick']['dispatch'](this));

},'released':function(){
this['isClicked']&&(this['isClicked']=!0x1,this['onRelease']['dispatch'](this));

},'measureText':function(_0x58f979){
var _0x158b33=ig['system']['context'];
_0x158b33['save']();
_0x158b33['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x58f979=_0x158b33['measureText'](_0x58f979)['width'];
_0x158b33['restore']();
return _0x58f979;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.addon.manual-draw-entity')['requires']('game.entities.addon.custom-entity','plugins.addon.add-signal')['defines'](function(){
EntityManualDrawEntity=EntityCustomEntity['extend']({
'type':ig['Entity']['TYPE']['A'],'init':function(_0x2b0c98,_0x11b16d,_0x2c6fc9){
this['x']=_0x2b0c98;
this['y']=_0x11b16d;
this['onClick']=new ig['AddSignal'](this);
this['onRelease']=new ig['AddSignal'](this);
this['parent'](_0x2b0c98,_0x11b16d,_0x2c6fc9);

},'setShape':function(_0x2cd89a,_0x1e41f8){
this['width']=_0x2cd89a;
this['height']=_0x1e41f8;
this['size']['x']=this['width'];
this['size']['y']=this['height'];

},'addChild':function(_0x456822){
_0x456822['groupParent']=this;
this['children']['push'](_0x456822);
ig['game']['checkZIndexGroups']();
_0x456822['setProperty']&&_0x456822['setProperty']();

},'removeChild':function(_0x5bec56){
var _0x17c965=this['children']['indexOf'](_0x5bec56);
this['children']['splice'](_0x17c965,0x1);
_0x5bec56['zIndex']=-0x1;
_0x5bec56['groupParent']=null;
ig['game']['checkZIndexGroups']();

},'setScale':function(_0x1c5ff2,_0x54fbed){
this['scale']['setTo'](_0x1c5ff2,_0x54fbed);
this['lastScale']['setTo'](_0x1c5ff2,_0x54fbed);
this['_scale']['setTo'](Math['abs'](_0x1c5ff2),Math['abs'](_0x54fbed));

},'getBounds':function(){
var _0x39e0f7=ig['game']['geom']['rectangle'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
return this['parent'](_0x39e0f7['x'],_0x39e0f7['right'],_0x39e0f7['y'],_0x39e0f7['bottom']);

},'setProperty':function(){
var _0x5a2873=this['width'],_0x362441=this['height'],_0x362441=ig['game']['geom']['rectangle'](-(_0x5a2873*this['anchor']['x']),-(_0x362441*this['anchor']['y']),_0x5a2873,_0x362441),_0x5a2873=[];
_0x5a2873[0x0]={
'x':_0x362441['x'],'y':_0x362441['y']
};
_0x5a2873[0x1]={
'x':_0x362441['right'],'y':_0x362441['y']
};
_0x5a2873[0x2]={
'x':_0x362441['right'],'y':_0x362441['bottom']
};
_0x5a2873[0x3]={
'x':_0x362441['x'],'y':_0x362441['bottom']
};
for(_0x362441=0x0;
_0x362441<_0x5a2873['length'];
_0x362441++){
var _0x9dfd80=ig['World']['parentPos'](this,_0x5a2873[_0x362441]['x'],_0x5a2873[_0x362441]['y']);
_0x5a2873[_0x362441]={
'x':_0x9dfd80['x'],'y':_0x9dfd80['y']
};

}_0x5a2873=ig['World']['getBounds'](_0x5a2873);
this['pos']['x']=_0x5a2873['x'];
this['pos']['y']=_0x5a2873['y'];
ig['game']['useResponsive']&&this['isResponsive']&&(_0x362441=ig['responsive']['toAnchor'](this['pos']['x'],this['pos']['y'],ig['game']['anchorType']),this['pos']['x']=_0x362441['x'],this['pos']['y']=_0x362441['y']);
this['size']['x']=_0x5a2873['width'];
this['size']['y']=_0x5a2873['height'];
_0x5a2873=this['lastScale']['y'];
_0x362441=this['scale']['y'];
if(this['scale']['x']!=this['lastScale']['x']||_0x362441!=_0x5a2873)this['scale']['x']=parseFloat(this['scale']['x']['toFixed'](0x3)),this['scale']['y']=parseFloat(this['scale']['y']['toFixed'](0x3)),this['setScale'](this['scale']['x'],this['scale']['y']);
(this['position']['x']!=this['x']||this['position']['y']!=this['y'])&&this['position']['setTo'](this['x'],this['y']);
this['angle']!=this['_angle']&&this['setAngle'](this['angle']);
this['rotation']!=this['_rotation']&&this['setRotation'](this['rotation']);

},'update':function(){
this['exists']&&!(0x0>this['zIndex'])&&(this['setProperty'](),this['sorting'](),this['updateChildren'](),this['isClicked']&&(ig['input']['state']('click')||this['released']()));

},'draw':function(){
if(this['exists']&&!(ig['game']['addOnReady']&&0x0>this['zIndex'])&&this['visible']&&Math['floor'](this['size']['x'])&&Math['floor'](this['size']['y'])){
var _0x3ea137=ig['game']['screen']['x'],_0x475525=ig['game']['screen']['y'];
this['isCameraLock']&&(_0x475525=_0x3ea137=0x0);
var _0x1fc267=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x3ea137=_0x1fc267['x']+this['x']-_0x3ea137,_0x475525=_0x1fc267['y']+this['y']-_0x475525;
ig['game']['useResponsive']&&this['isResponsive']&&(_0x475525=ig['responsive']['toAnchor'](_0x3ea137,_0x475525,ig['game']['anchorType']),_0x3ea137=_0x475525['x'],_0x475525=_0x475525['y']);
var _0x585392=_0x1fc267=0x1;
0x0>this['scale']['x']&&(_0x1fc267=-0x1);
0x0>this['scale']['y']&&(_0x585392=-0x1);
var _0x1dd7b3=ig['system']['context'];
_0x1dd7b3['save']();
0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']*=this['alpha']);
_0x1dd7b3['translate'](ig['system']['getDrawPos'](_0x3ea137),ig['system']['getDrawPos'](_0x475525));
_0x1dd7b3['rotate'](this['rotation']);
_0x1dd7b3['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x1fc267||0x0>_0x585392)_0x1dd7b3['save'](),_0x1dd7b3['scale'](_0x1fc267,_0x585392);
var _0x33504a=this['width']*this['anchor']['x'],_0x4fc30b=this['height']*this['anchor']['y'];
_0x1dd7b3['save']();
_0x1dd7b3['translate'](-_0x33504a,-_0x4fc30b);
this['drawShape']();
_0x1dd7b3['restore']();
_0x1dd7b3['translate'](ig['system']['getDrawPos'](-_0x3ea137),ig['system']['getDrawPos'](-_0x475525));
this['drawChildren']();
(0x0>_0x1fc267||0x0>_0x585392)&&_0x1dd7b3['restore']();
_0x1dd7b3['restore']();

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
'textDatas':[],'inputProperty':function(_0x2aa85d,_0x5b45e1,_0x5b444c){
if(Array['isArray'](_0x2aa85d)){
this['textDatas']=[];
for(var _0x1d3fee='',_0x2b05e6=0x0;
_0x2b05e6<_0x2aa85d['length'];
_0x2b05e6++){
var _0x4e00a7=_0x2aa85d[_0x2b05e6],_0x1d3fee=_0x1d3fee+_0x4e00a7['text'];
this['textDatas']['push'](_0x4e00a7);

}_0x2aa85d=_0x1d3fee;

}this['parent'](_0x2aa85d,_0x5b45e1,_0x5b444c);

},'checkLines':function(){
if(this['textDatas']){
try{
var _0x383020=this['showText'],_0x2f12d0=_0x383020['split']('\x0a');

}catch(_0x1a4fc2){
throw'text\x20not\x20detected';

}var _0x383020=[],_0x3912e7=ig['system']['context'],_0x2f12d0=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x3912e7['save']();
_0x3912e7['font']=_0x2f12d0;
0x0<this['strokeThickness']&&(_0x3912e7['strokeStyle']=this['stroke'],_0x3912e7['lineWidth']=this['strokeThickness']);
_0x383020['push']([]);
for(var _0x17f1d5=0x0,_0x567181=0x0;
_0x567181<this['textDatas']['length'];
_0x567181++)for(var _0x221fc=this['textDatas'][_0x567181],_0x2f12d0=_0x221fc['text']['split']('\x0a'),_0x47a8c8=0x0;
_0x47a8c8<_0x2f12d0['length'];
_0x47a8c8++){
var _0x42da6d=_0x2f12d0[_0x47a8c8]['split']('\x20');
0x0<_0x47a8c8&&(_0x17f1d5=0x0,_0x383020['push']([]));
for(var _0x960491=_0x383020[_0x383020['length']-0x1],_0x1f8d52=0x0;
_0x1f8d52<_0x42da6d['length'];
_0x1f8d52++){
var _0x2ba8db=_0x42da6d[_0x1f8d52];
if(0x0!=_0x2ba8db['length']){
var _0x2c90b9='\x20';
_0x567181<this['textDatas']['length']-0x1?0x1<_0x2f12d0['length']&&_0x47a8c8<_0x2f12d0['length']-0x1&&_0x1f8d52==_0x42da6d['length']-0x1&&(_0x2c90b9=''):_0x1f8d52==_0x42da6d['length']-0x1&&(_0x2c90b9='');
_0x2ba8db+=_0x2c90b9;
this['wordWrap']&&(_0x2c90b9=_0x3912e7['measureText'](_0x2ba8db)['width'],_0x17f1d5+=_0x2c90b9,_0x17f1d5>=this['wordWrapWidth']&&(_0x383020['push']([]),_0x960491=_0x383020[_0x383020['length']-0x1],_0x17f1d5=_0x2c90b9));
_0x960491['push']({
'text':_0x2ba8db,'fill':_0x221fc['fill']
});

}
}
}return _0x383020;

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
var _0x1fa174=ig['system']['context'],_0x3aefd5=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x1fa174['save']();
_0x1fa174['font']=_0x3aefd5;
for(var _0x3aefd5=null,_0x5df9ca=0x0,_0x14d6a7=0x0;
_0x14d6a7<this['lines']['length'];
_0x14d6a7++){
for(var _0x181b60=this['lines'][_0x14d6a7],_0xc1e988=0x0,_0x48fb2f=0x0;
_0x48fb2f<_0x181b60['length'];
_0x48fb2f++)var _0x2fbd78=_0x1fa174['measureText'](_0x181b60[_0x48fb2f]['text'])['width'],_0xc1e988=_0xc1e988+_0x2fbd78;
_0x3aefd5?_0xc1e988>_0x3aefd5&&(_0x3aefd5=_0xc1e988):_0x3aefd5=_0xc1e988;
_0x5df9ca+=this['fontSize']+this['lineSpacing'];

}this['width']=_0x3aefd5+this['strokeThickness'];
this['height']=_0x5df9ca+this['strokeThickness'];
_0x1fa174['restore']();

}else this['parent']();

},'draw':function(){
if(this['textDatas']){
if(this['exists']&&(!ig['game']||!(ig['game']['addOnReady']&&0x0>this['zIndex']))&&this['visible']){
var _0x1c157e=this['groupParent']?ig['game']['parentPos'](this['groupParent']):{
'x':0x0,'y':0x0
},_0x4cb901=_0x1c157e['x']+this['x'],_0x194efc=_0x1c157e['y']+this['y'],_0x1c157e=_0x4cb901-(this['width']*this['anchor']['x']-this['width']*this['textAnchor']['x']),_0x3b9f7c=_0x194efc-this['height']*this['anchor']['y'];
if(ig['game']['useResponsive']&&this['isResponsive'])var _0x326cf5=ig['responsive']['toAnchor'](_0x1c157e,_0x3b9f7c,ig['game']['anchorType']),_0x1c157e=_0x326cf5['x'],_0x3b9f7c=_0x326cf5['y'],_0x326cf5=ig['responsive']['toAnchor'](_0x4cb901,_0x194efc,ig['game']['anchorType']),_0x4cb901=_0x326cf5['x'],_0x194efc=_0x326cf5['y'];
var _0x24de65=_0x326cf5=0x1;
0x0>this['scale']['x']&&(_0x326cf5=-0x1);
0x0>this['scale']['y']&&(_0x24de65=-0x1);
var _0x3b9f7f=ig['system']['context'],_0x2df71f=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontType'];
_0x3b9f7f['save']();
0x1!=this['alpha']&&(_0x3b9f7f['globalAlpha']=this['alpha']);
_0x3b9f7f['translate'](ig['system']['getDrawPos'](_0x4cb901),ig['system']['getDrawPos'](_0x194efc));
_0x3b9f7f['rotate'](this['rotation']);
_0x3b9f7f['scale'](this['_scale']['x'],this['_scale']['y']);
if(0x0>_0x326cf5||0x0>_0x24de65)_0x3b9f7f['save'](),_0x3b9f7f['scale'](_0x326cf5,_0x24de65);
_0x3b9f7f['translate'](ig['system']['getDrawPos'](-_0x4cb901),ig['system']['getDrawPos'](-_0x194efc));
_0x3b9f7f['textBaseline']='alphabetic';
_0x3b9f7f['font']=_0x2df71f;
_0x3b9f7f['textAlign']='left';
_0x3b9f7f['miterLimit']=this['miterLimit'];
this['style']['enableShadow']&&(_0x3b9f7f['save'](),_0x3b9f7f['shadowOffsetX']=this['style']['shadowOffsetX'],_0x3b9f7f['shadowOffsetY']=this['style']['shadowOffsetY'],_0x3b9f7f['shadowColor']=this['style']['shadowColor'],_0x3b9f7f['shadowBlur']=this['style']['shadowBlur']);
for(_0x4cb901=0x0;
_0x4cb901<this['lines']['length'];
_0x4cb901++){
for(var _0x194efc=this['lines'][_0x4cb901],_0x2df71f=this['fontSize']+this['lineSpacing'],_0x2df71f=_0x3b9f7c-this['lineSpacing']+0.8*_0x2df71f+_0x4cb901*_0x2df71f,_0x2ae639=0x0,_0x42537e=0x0;
_0x42537e<_0x194efc['length'];
_0x42537e++)var _0x6a6d1=_0x194efc[_0x42537e],_0x1ac53d=_0x6a6d1['text'],_0x274f65=_0x3b9f7f['measureText'](_0x1ac53d)['width'],_0x2ae639=_0x2ae639+_0x274f65;
for(var _0x4bc830=_0x1c157e-_0x2ae639*this['textAnchor']['x'],_0x42537e=_0x2ae639=0x0;
_0x42537e<_0x194efc['length'];
_0x42537e++){
var _0x6a6d1=_0x194efc[_0x42537e],_0x1ac53d=_0x6a6d1['text'],_0x30382c=_0x4bc830+_0x2ae639,_0x274f65=_0x3b9f7f['measureText'](_0x1ac53d)['width'];
0x0<this['strokeThickness']&&(_0x3b9f7f['strokeStyle']=this['stroke'],_0x3b9f7f['lineWidth']=this['strokeThickness'],_0x3b9f7f['strokeText'](_0x1ac53d,_0x30382c,_0x2df71f));
_0x2ae639+=_0x274f65;

}
}this['style']['enableShadow']&&0x0<this['strokeThickness']&&_0x3b9f7f['restore']();
for(_0x4cb901=0x0;
_0x4cb901<this['lines']['length'];
_0x4cb901++){
_0x194efc=this['lines'][_0x4cb901];
_0x2df71f=this['fontSize']+this['lineSpacing'];
_0x2df71f=_0x3b9f7c-this['lineSpacing']+0.8*_0x2df71f+_0x4cb901*_0x2df71f;
for(_0x42537e=_0x2ae639=0x0;
_0x42537e<_0x194efc['length'];
_0x42537e++)_0x6a6d1=_0x194efc[_0x42537e],_0x1ac53d=_0x6a6d1['text'],_0x274f65=_0x3b9f7f['measureText'](_0x1ac53d)['width'],_0x2ae639+=_0x274f65;
_0x4bc830=_0x1c157e-_0x2ae639*this['textAnchor']['x'];
for(_0x42537e=_0x2ae639=0x0;
_0x42537e<_0x194efc['length'];
_0x42537e++)_0x6a6d1=_0x194efc[_0x42537e],_0x1ac53d=_0x6a6d1['text'],_0x30382c=_0x4bc830+_0x2ae639,_0x274f65=_0x3b9f7f['measureText'](_0x1ac53d)['width'],_0x3b9f7f['fillStyle']=_0x6a6d1['fill'],_0x3b9f7f['fillText'](_0x1ac53d,_0x30382c,_0x2df71f),_0x2ae639+=_0x274f65;

}this['style']['enableShadow']&&0x0>=this['strokeThickness']&&_0x3b9f7f['restore']();
this['drawChildren']();
(0x0>_0x326cf5||0x0>_0x24de65)&&_0x3b9f7f['restore']();
0x1!=this['alpha']&&(_0x3b9f7f['globalAlpha']=0x1);
_0x3b9f7f['restore']();

}
}else this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.click-btn')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityClickBtn=EntitySprite['extend']({
'name':'click-btn','btnType':0x1,'clickableLayer':null,'setProperties':function(_0x3b2a98){
this['parent'](_0x3b2a98);
this['onStartClick']=new ig['AddSignal'](this);
this['onGoing']=!0x1;
this['inputEnabled']=!0x0;
this['anchor']['setTo'](0.5);

},'changePage':function(_0x13e82a){
ig['game']['changePage'](_0x13e82a);

},'moreGames':function(){
this['setProperty']();
this['div_layer_name']=this['name']='more-games';
_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();

},'show':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x2bd8ef=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2bd8ef);

}
},'hide':function(){
if(this['exists']&&'more-games'==this['name']){
var _0x10a147=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x10a147);

}
},'tweenClick':function(){
csound['sfxPlay']('click');
var _0x25f5da=0.9*this['scale']['x'],_0x5106f0=0.9*this['scale']['y'];
new ig['TweenDef'](this['scale'])['to']({
'x':_0x25f5da,'y':_0x5106f0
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
ig['module']('game.entities.objects.options')['requires']('game.entities.addon.group','plugins.addon.add-signal')['defines'](function(){
EntityOptions=EntityGroup['extend']({
'name':'setting-group','init':function(_0x185b7e,_0x4ea349,_0x6479b9){
this['parent'](_0x185b7e,_0x4ea349,_0x6479b9);
this['isSfxClicked']=this['isBgmClicked']=this['onGoing']=this['isActive']=!0x1;
this['onResume']=new ig['AddSignal'](this);
this['startResume']=new ig['AddSignal'](this);
this['onPause']=new ig['AddSignal'](this);
this['onStartPause']=new ig['AddSignal'](this);
this['create']();

},'create':function(){
this['mode']='setting';
this['bg']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/settings/bg');
this['bg']['anchor']['setTo'](0.5);
this['bg']['y']+=0.5*this['bg']['size']['y'];
this['add'](this['bg']);
this['showTitle']=ig['game']['addText'](0x0,this['bg']['y']-0.42*this['bg']['size']['y'],_STRINGS['Game']['settings'],0x1e,fonts['font1']);
this['showTitle']['anchor']['setTo'](0.5);
this['showTitle']['fill']='white';
this['add'](this['showTitle']);
this['gBgm']=ig['game']['addGroup'](0x0,this['bg']['y']-0.19*this['bg']['size']['y']);
this['add'](this['gBgm']);
this['gBgmBar']=ig['game']['addGroup'](0.45*this['bg']['size']['x'],0x0);
this['gBgm']['add'](this['gBgmBar']);
this['bgmBarBg']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/settings/bar-bg');
this['bgmBarBg']['anchor']['setTo'](0x0,0.5);
this['bgmBarBg']['inputEnabled']=!0x0;
this['bgmBarBg']['onClick']['add'](function(){
this['isBgmClicked']=!0x0;

},this);
this['bgmBarBg']['onRelease']['add'](function(){
csound['sfxPlay']('click');
this['isBgmClicked']=!0x1;
ig['game']['save']('bgmVol',ig['game']['sessionData']['bgmVol']);

},this);
this['gBgmBar']['add'](this['bgmBarBg']);
this['gBgmBar']['x']-=this['bgmBarBg']['size']['x'];
this['bgmBar']=ig['CallAsset']['addFrameImage'](this['bgmBarBg']['x'],this['bgmBarBg']['y'],'ingame/settings/bar');
this['bgmBar']['anchor']['setTo'](0x0,0.5);
this['gBgmBar']['add'](this['bgmBar']);
this['bgmSlider']=ig['CallAsset']['addFrame'](0x0,0x0,'ingame/settings/slider');
this['bgmSlider']['anchor']['setTo'](0.5);
this['bgmSlider']['inputEnabled']=!0x0;
this['bgmSlider']['onClick']['add'](function(){
console['log']('bgm\x20click');
this['isBgmClicked']=!0x0;

},this);
this['bgmSlider']['onRelease']['add'](function(){
csound['sfxPlay']('click');
ig['game']['save']('bgmVol',ig['game']['sessionData']['bgmVol']);
this['isBgmClicked']=!0x1;

},this);
this['gBgmBar']['add'](this['bgmSlider']);
this['gSfx']=ig['game']['addGroup'](0x0,this['gBgm']['y']+0.25*this['bg']['size']['y']);
this['add'](this['gSfx']);
this['gSfxBar']=ig['game']['addGroup'](this['gBgmBar']['x'],this['gBgmBar']['y']);
this['gSfx']['add'](this['gSfxBar']);
this['sfxBarBg']=ig['CallAsset']['addFrame'](0x0,0x0,this['bgmBarBg']['frameName']);
this['sfxBarBg']['anchor']['setTo'](0x0,0.5);
this['sfxBarBg']['inputEnabled']=!0x0;
this['sfxBarBg']['onClick']['add'](function(){
this['isSfxClicked']=!0x0;

},this);
this['sfxBarBg']['onRelease']['add'](function(){
csound['sfxPlay']('click');
this['isSfxClicked']=!0x1;
ig['game']['save']('sfxVol',ig['game']['sessionData']['sfxVol']);

},this);
this['gSfxBar']['add'](this['sfxBarBg']);
this['sfxBar']=ig['CallAsset']['addFrameImage'](this['sfxBarBg']['x'],this['sfxBarBg']['y'],this['bgmBar']['frameName']);
this['sfxBar']['anchor']['setTo'](0x0,0.5);
this['gSfxBar']['add'](this['sfxBar']);
this['sfxSlider']=ig['CallAsset']['addFrame'](0x0,0x0,this['bgmSlider']['frameName']);
this['sfxSlider']['anchor']['setTo'](0.5);
this['sfxSlider']['inputEnabled']=!0x0;
this['sfxSlider']['onClick']['add'](function(){
this['isSfxClicked']=!0x0;

},this);
this['sfxSlider']['onRelease']['add'](function(){
csound['sfxPlay']('click');
this['isSfxClicked']=!0x1;
ig['game']['save']('sfxVol',ig['game']['sessionData']['sfxVol']);

},this);
this['gSfxBar']['add'](this['sfxSlider']);
this['okBtn']=ig['CallAsset']['addFrame'](0x0,this['bg']['y']+0.28*this['bg']['size']['y'],'ingame/buttons/circle-btn',{

},EntityClickBtn);
this['okBtn']['anchor']['setTo'](0.5);
this['okBtn']['onClick']['add'](function(){
this['disappear']();

},this);
this['add'](this['okBtn']);
var _0x4cd0dc=ig['game']['addText'](-0x1,0x0,_STRINGS['Buttons']['ok'],0x23,fonts['font1']);
_0x4cd0dc['anchor']['setTo'](0.5);
_0x4cd0dc['fill']='white';
this['okBtn']['addChild'](_0x4cd0dc);
this['setStartVolume']();

},'pauseFunction':function(){
this['mode']='pause';
this['showTitle']['setText'](_STRINGS['Game']['paused']);
this['okBtn']['x']+=0.6*this['okBtn']['size']['x'];
this['homeBtn']=ig['CallAsset']['addFrame'](this['okBtn']['x']-1.2*this['okBtn']['size']['x'],this['okBtn']['y'],'ingame/buttons/home-btn',{

},EntityClickBtn);
this['homeBtn']['onStartClick']['add'](ig['game']['disableBtns'],ig['game']);
this['homeBtn']['onClick']['add'](function(_0x1630c2){
curState()['bgmStop']();
_0x1630c2['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);

},'setStartVolume':function(){
this['y']=1.1*-this['bg']['size']['y'];
this['alpha']=0x0;
this['visible']=!0x1;
curState()['greyBg']['alpha']=0x0;

},'moreBtnSetting':function(){
if(_SETTINGS['MoreGames']['Enabled']){
var _0x55a8f9=ig['game']['director']['levels']['indexOf'](LevelMainmenu);
ig['game']['director']['currentLevel']==_0x55a8f9&&(this['isActive']?curState()['moreBtn']['hide']():curState()['moreBtn']['show']());

}
},'buttonEnabled':function(){
this['okBtn']['inputEnabled']=this['isActive']?!0x0:!0x1;

},'appear':function(){
if(!this['onGoing']){
this['onStartPause']['dispatch']();
this['visible']=this['isActive']=this['onGoing']=!0x0;
this['buttonEnabled']();
this['moreBtnSetting']();
var _0x2ae050=curState()['centerY']-0.5*this['bg']['size']['y'];
curState()['greyBg']['visible']=!0x0;
new Tweener(curState()['greyBg'])['to']({
'alpha':0x1
},0.3)['start']();
new Tweener(this)['to']({
'alpha':0x1,'y':_0x2ae050
},0.3)['onComplete'](function(){
this['onGoing']=!0x1;
this['onPause']['dispatch']();

}['bind'](this))['start']();
'pause'==this['mode']&&(curState()['gamePaused']=!0x0);

}
},'disappear':function(){
if(!this['onGoing']){
this['onGoing']=!0x0;
this['isActive']=!0x1;
this['startResume']['dispatch']();
new Tweener(curState()['greyBg'])['to']({
'alpha':0x0
},0.3)['start']();
var _0x7c9df2=1.1*-this['bg']['size']['y'];
new Tweener(this)['to']({
'alpha':0x0,'y':_0x7c9df2
},0.3)['onComplete'](function(){
this['visible']=this['onGoing']=!0x1;
curState()['greyBg']['visible']=!0x1;
'pause'==this['mode']&&(curState()['gamePaused']=!0x1);
this['moreBtnSetting']();
this['onResume']['dispatch']();

}['bind'](this))['start']();

}
},'updateBgm':function(){
if(this['isActive']&&this['isBgmClicked']){
var _0x4091c2=this['bgmBarBg']['size']['x'],_0x43f9af=ig['game']['pointer']['pos']['x']-this['gBgmBar']['pos']['x'];
0x0>_0x43f9af&&(_0x43f9af=0x0);
_0x43f9af>this['bgmBarBg']['size']['x']&&(_0x43f9af=this['bgmBarBg']['size']['x']);
_0x4091c2=_0x43f9af/_0x4091c2;
ig['soundHandler']['bgmPlayer']['volume'](_0x4091c2);
ig['game']['sessionData']['bgmVol']=_0x4091c2;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'updateSfx':function(){
if(this['isActive']&&this['isSfxClicked']){
var _0x3bfea4=this['sfxBarBg']['size']['x'],_0xe9eae0=ig['game']['pointer']['pos']['x']-this['gSfxBar']['pos']['x'];
0x0>_0xe9eae0&&(_0xe9eae0=0x0);
_0xe9eae0>this['sfxBarBg']['size']['x']&&(_0xe9eae0=this['sfxBarBg']['size']['x']);
_0x3bfea4=_0xe9eae0/_0x3bfea4;
ig['soundHandler']['sfxPlayer']['volume'](_0x3bfea4);
ig['game']['sessionData']['sfxVol']=_0x3bfea4;
'vn-ctrl'==curState()['name']&&curState()['bgmVolume'](ig['game']['sessionData']['bgmVol']);

}
},'update':function(){
this['parent']();
this['updateBgm']();
this['updateSfx']();
var _0x408c57=0.5*this['bgmSlider']['size']['x'],_0x3fa363=this['bgmBarBg']['size']['x']-0.5*this['bgmSlider']['size']['x'],_0x2126f2=ig['game']['sessionData']['bgmVol']*this['bgmBarBg']['size']['x'];
_0x2126f2<_0x408c57?_0x2126f2=_0x408c57:_0x2126f2>_0x3fa363&&(_0x2126f2=_0x3fa363);
var _0xbf964c=ig['game']['sessionData']['sfxVol']*this['sfxBarBg']['size']['x'];
_0xbf964c<_0x408c57?_0xbf964c=_0x408c57:_0xbf964c>_0x3fa363&&(_0xbf964c=_0x3fa363);
this['bgmSlider']['x']=_0x2126f2;
this['sfxSlider']['x']=_0xbf964c;
this['bgmBar']['size']['x']=_0x2126f2;
this['sfxBar']['size']['x']=_0xbf964c;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.addon.game-data')['defines'](function(){
ig['GameData']={
'chance':0x3,'maxChance':0x3,'gameStart':!0x1,'countCatch':0x0,'fps':0x3c,'restartStage':function(){
this['chance']=this['maxChance'];
this['gameStart']=!0x1;
this['countCatch']=0x0;

},'openAllStage':function(){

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

},'addSprite':function(_0x544cc9,_0x204e8e,_0x54301c,_0x2d1a76,_0x591f6c){
_0x544cc9=new EntitySprite(_0x544cc9,_0x204e8e,_0x591f6c);
_0x544cc9['setProperties'](_0x54301c,_0x2d1a76);
return _0x544cc9;

},'addZIndex':function(){
for(var _0x55fa6b=0x0;
_0x55fa6b<this['group']['length'];
_0x55fa6b++){
var _0x467bd3=this['group'][_0x55fa6b],_0x27091d=ig['game']['entities'][ig['game']['entities']['length']-0x1]['zIndex'];
ig['game']['entities']['push'](_0x467bd3);
_0x467bd3['zIndex']=_0x27091d+_0x55fa6b+0x1;
ig['game']['sortEntitiesDeferred']();

}
},'update':function(){
for(var _0x14ac6e=0x0;
_0x14ac6e<this['group']['length'];
_0x14ac6e++)this['group'][_0x14ac6e]['update']();

},'draw':function(){
for(var _0x4d14da=0x0;
_0x4d14da<this['group']['length'];
_0x4d14da++)this['group'][_0x4d14da]['draw']();
_0x4d14da=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['game']['geomDebug']['rect'](_0x4d14da,'black',this['alpha']);

},'close':function(_0x30b056){
!this['isRunning']&&!this['isClosed']&&(curState()['curtainBg']&&(curState()['curtainBg']['visible']=!0x0),this['isRunning']=!0x0,this['stateIdx']=_0x30b056,new ig['TweenDef'](this)['to']({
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
ig['module']('plugins.addon.state-addon')['requires']('impact.game','plugins.addon.custom-storage','plugins.addon.random-generator','plugins.addon.math-collection','plugins.addon.custom-debug','plugins.addon.time-event','plugins.addon.geometry','plugins.addon.world','plugins.addon.asset-reader','plugins.addon.call-asset','plugins.addon.sprite-animation','game.entities.addon.custom-entity','plugins.addon.custom-image','plugins.addon.raw-image','game.entities.addon.sprite','game.entities.addon.group','plugins.addon.add-image','game.entities.addon.custom-text','game.entities.addon.manual-draw-entity','game.entities.addon.advanced-custom-text','game.entities.objects.click-btn','game.entities.objects.options','plugins.addon.game-data','plugins.addon.transition')['defines'](function(){
ig['Game']['inject']({
'groups':[],'addOnReady':!0x1,'useResponsive':!0x0,'anchorType':'default','lastSystemSize':{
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
this['isPortrait']=ig['system']['width']<0.98*ig['system']['height'];

},'loadLevel':function(_0x4ff774){
ig['game']['addOnReady']=!0x1;
this['parent'](_0x4ff774);

},'disableBtns':function(){
for(var _0x29761f=0x0;
_0x29761f<ig['game']['entities']['length'];
_0x29761f++)ig['game']['entities'][_0x29761f]['inputEnabled']=!0x1;
_SETTINGS['MoreGames']['Enabled']&&curState()['moreBtn']&&curState()['moreBtn']['exists']&&curState()['moreBtn']['hide']();

},'updateGroups':function(){
for(var _0x4429b1=0x0;
_0x4429b1<this['groups']['length'];
_0x4429b1++)this['groups'][_0x4429b1]['update']();

},'drawGroups':function(){
for(var _0x58401e=0x0;
_0x58401e<this['groups']['length'];
_0x58401e++)this['groups'][_0x58401e]['draw']();

},'update':function(){
if(ig['game']['addOnReady']){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['customTime']&&this['customTime']['update']();
this['updateGroups']();
this['transition']&&this['transition']['update']();
this['checkEntities']();
for(var _0x3317c9=0x0;
_0x3317c9<this['_deferredKill']['length'];
_0x3317c9++)this['_deferredKill'][_0x3317c9]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x3317c9]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x34047f in this['backgroundAnims']){
var _0x3317c9=this['backgroundAnims'][_0x34047f],_0x28ae3f;
for(_0x28ae3f in _0x3317c9)_0x3317c9[_0x28ae3f]['update']();

}
}else this['parent']();
if(this['useResponsive']&&(this['lastSystemSize']['x']!=ig['system']['width']||this['lastSystemSize']['y']!=ig['system']['height'])){
this['isPortrait']=ig['system']['width']<0.98*ig['system']['height'];
this['lastSystemSize']['x']=ig['system']['width'];
this['lastSystemSize']['y']=ig['system']['height'];
for(_0x28ae3f=0x0;
_0x28ae3f<this['entities']['length'];
_0x28ae3f++)_0x34047f=this['entities'][_0x28ae3f],'function'==typeof _0x34047f['updateOnOrientationChange']&&_0x34047f['updateOnOrientationChange']();

}
},'draw':function(){
if(ig['game']['addOnReady']){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x334744;
for(_0x334744=0x0;
_0x334744<this['backgroundMaps']['length'];
_0x334744++){
var _0x557eec=this['backgroundMaps'][_0x334744];
if(_0x557eec['foreground'])break;
_0x557eec['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x557eec['draw']();

}this['drawGroups']();
this['transition']&&this['transition']['draw']();
for(_0x334744;
_0x334744<this['backgroundMaps']['length'];
_0x334744++)_0x557eec=this['backgroundMaps'][_0x334744],_0x557eec['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x557eec['draw']();

}else this['parent']();

},'parentPos':function(_0x3e22c0){
for(var _0xa19cf4={
'x':0x0,'y':0x0
},_0x282d16=!0x1;
!_0x282d16;
)_0xa19cf4=this['countPos'](_0x3e22c0,_0xa19cf4),_0x3e22c0['groupParent']?_0x3e22c0=_0x3e22c0['groupParent']:_0x282d16=!0x0;
return _0xa19cf4;

},'countPos':function(_0x1d1faf,_0x10a89b){
_0x10a89b['x']+=_0x1d1faf['x'];
_0x10a89b['y']+=_0x1d1faf['y'];
return _0x10a89b;

},'checkVisibility':function(_0x291e04){
var _0x8ac232=!0x0;
if(_0x291e04['visible'])for(var _0x524fd0=!0x1;
!_0x524fd0;
)_0x291e04['groupParent']?(_0x291e04=_0x291e04['groupParent'],_0x291e04['visible']||_0x291e04['forseenVisible']||(_0x8ac232=!0x1)):_0x524fd0=!0x0;
else _0x291e04['forseenVisible']||(_0x8ac232=!0x1);
return _0x8ac232;

},'checkZIndexGroups':function(){
for(var _0x2a6b31=this['tempZIndex']=0x0;
_0x2a6b31<this['groups']['length'];
_0x2a6b31++){
var _0x5b78ab=this['groups'][_0x2a6b31];
_0x5b78ab['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x5b78ab['children']&&0x0<_0x5b78ab['children']['length']&&this['checkZIndexChildren'](_0x5b78ab);

}this['sortEntitiesDeferred']();

},'checkZIndexChildren':function(_0x3d7e8c){
_0x3d7e8c=_0x3d7e8c['children'];
for(var _0x39a7ff=0x0;
_0x39a7ff<_0x3d7e8c['length'];
_0x39a7ff++){
var _0x2b8f26=_0x3d7e8c[_0x39a7ff];
_0x2b8f26['zIndex']=this['tempZIndex'];
this['tempZIndex']++;
_0x2b8f26['children']&&0x0<_0x2b8f26['children']['length']&&this['checkZIndexChildren'](_0x2b8f26);

}
},'generateFrameNames':function(_0xd0ea2b,_0x18fceb,_0x1dc62b){
_0x1dc62b=_0x1dc62b?_0x1dc62b:[];
for(var _0x331df1=[];
_0xd0ea2b<=_0x18fceb;
_0xd0ea2b++)0x0<=_0x1dc62b['indexOf'](_0xd0ea2b)||_0x331df1['push'](_0xd0ea2b);
return _0x331df1;

},'addGroup':function(_0x56b980,_0x39e392,_0x55947a,_0x2184c9){
_0x2184c9=_0x2184c9?_0x2184c9:EntityGroup;
return ig['game']['spawnEntity'](_0x2184c9,_0x56b980,_0x39e392,_0x55947a);

},'addText':function(_0xbfaff9,_0x353f24,_0xeaaf5f,_0x58c07f,_0x2e63aa,_0x2857a7,_0x5b6d06){
_0x5b6d06=_0x5b6d06?_0x5b6d06:EntityCustomText;
_0xbfaff9=ig['game']['spawnEntity'](_0x5b6d06,_0xbfaff9,_0x353f24,_0x2857a7);
_0xbfaff9['inputProperty'](_0xeaaf5f,_0x58c07f,_0x2e63aa);
return _0xbfaff9;

},'changePage':function(_0x53ad92){
ig['game']['disableBtns']();
var _0x274ae8=isNaN(_0x53ad92)?ig['game']['director']['levels']['indexOf'](_0x53ad92):_0x53ad92;
this['transition']?ig['game']['transition']['close'](_0x274ae8):ig['game']['director']['jumpTo'](_0x53ad92);

},'searchSpriteData':function(_0x2dd8bb,_0x2f9e32){
for(var _0x471e35=null,_0x485abe=jsonCache[_0x2dd8bb]['frames'],_0x37214b=0x0;
_0x37214b<_0x485abe['length'];
_0x37214b++){
var _0x414c8b=_0x485abe[_0x37214b];
if(_0x414c8b['filename']==_0x2f9e32){
_0x471e35=_0x414c8b;
break;

}
}return _0x471e35;

},'decideHHMMSS':function(_0x5cb17d){
_0x5cb17d=this['countSec'](_0x5cb17d);
var _0x21e570=parseInt(_0x5cb17d/0xe10),_0x40b3db=_0x5cb17d-0xe10*_0x21e570;
_0x5cb17d=parseInt(_0x40b3db/0x3c);
var _0x40b3db=parseInt(_0x40b3db-0x3c*_0x5cb17d),_0x39f9dd=_0x21e570+'';
0xa>_0x21e570&&(_0x39f9dd='0'+_0x21e570);
_0x21e570=_0x5cb17d+'';
0xa>_0x5cb17d&&(_0x21e570='0'+_0x5cb17d);
_0x5cb17d=_0x40b3db+'';
0xa>_0x40b3db&&(_0x5cb17d='0'+_0x40b3db);
return{
'h':_0x39f9dd,'m':_0x21e570,'s':_0x5cb17d
};

},'countMin':function(_0x182212){
_0x182212=this['countSec'](_0x182212);
var _0x10c185=parseInt(_0x182212/0x3c);
_0x182212=parseInt(_0x182212-0x3c*_0x10c185);
var _0x3267a3=_0x10c185+'';
0xa>_0x10c185&&(_0x3267a3='0'+_0x10c185);
_0x10c185=_0x182212+'';
0xa>_0x182212&&(_0x10c185='0'+_0x182212);
return _0x3267a3+':'+_0x10c185;

},'countSec':function(_0x21d271){
var _0x376864=Math['floor'](_0x21d271),_0x5cce4e=_0x376864;
0x0<_0x376864?0x0<_0x21d271%_0x376864&&(_0x5cce4e=_0x376864+0x1):_0x5cce4e=_0x21d271>_0x376864?_0x5cce4e+0x1:0x0;
return _0x5cce4e;

},'writeThousands':function(_0x44960f){
var _0x47a736=_0x44960f+'';
if(0x3e8<=_0x44960f){
_0x44960f=0x0;
for(var _0x57696b=_0x47a736,_0x47a736='',_0x10025b=_0x57696b['length']-0x1;
0x0<=_0x10025b;
_0x10025b--){
var _0x3c9796=_0x57696b[_0x10025b];
0x0==_0x44960f%0x3&&_0x10025b<_0x57696b['length']-0x1&&(_0x3c9796+=',',_0x44960f=0x0);
_0x47a736=_0x3c9796+_0x47a736;
_0x44960f++;

}
}return _0x47a736;

},'upperCase':function(_0x197cfd){
return _0x197cfd[0x0]['toUpperCase']()+_0x197cfd['slice'](0x1);

}
});

});
var fontReady=!0x1,fonts={
'font1':'noirpro-bold','font2':'noirpro-semibold','font3':'imp'
},_t=function(_0x37edbb){
for(var _0x333699=_0x37edbb,_0x48e5b0=0x1;
_0x48e5b0<arguments['length'];
_0x48e5b0++)for(var _0x22b0ab=!0x1;
!_0x22b0ab;
){
var _0x303884=_0x333699['replace']('%'+_0x48e5b0,arguments[_0x48e5b0]);
_0x303884!=_0x333699?_0x333699=_0x303884:_0x22b0ab=!0x0;

}return _0x333699;

},curState=function(){
return ig['game']['controller'];

},csound={
'sfxPlay':function(_0x32d05f){
try{
return ig['soundHandler']['sfxPlayer']['play'](_0x32d05f);

}catch(_0x5d8bbe){

}
},'sfxStop':function(_0x510164){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x510164]['stop']();

},'sfxIsPlaying':function(_0xa75b87){
return ig['soundHandler']['sfxPlayer']['soundList'][_0xa75b87]['playing']();

}
},stringToFunction=function(_0x1c8556){
_0x1c8556=_0x1c8556['split']('.');
for(var _0x181200=window||this,_0x45de0d=0x0,_0x191a30=_0x1c8556['length'];
_0x45de0d<_0x191a30;
_0x45de0d++)_0x181200=_0x181200[_0x1c8556[_0x45de0d]];
if('function'!==typeof _0x181200)throw Error('function\x20not\x20found');
return _0x181200;

},jsonCache={

},imgCache={

},imageCache={

},passSplash=!0x1,LZString=function(){
function _0x471170(_0x506b81,_0x15536f){
if(!_0x210697[_0x506b81]){
_0x210697[_0x506b81]={

};
for(var _0x2f1ec9=0x0;
_0x2f1ec9<_0x506b81['length'];
_0x2f1ec9++)_0x210697[_0x506b81][_0x506b81['charAt'](_0x2f1ec9)]=_0x2f1ec9;

}return _0x210697[_0x506b81][_0x15536f];

}var _0x52e6a1=String['fromCharCode'],_0x210697={

},_0x4c62fe={
'compressToBase64':function(_0x523a43){
if(null==_0x523a43)return'';
_0x523a43=_0x4c62fe['_compress'](_0x523a43,0x6,function(_0x27dd1c){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='['charAt'](_0x27dd1c);

});
switch(_0x523a43['length']%0x4){
default:case 0x0:return _0x523a43;
case 0x1:return _0x523a43+'===';
case 0x2:return _0x523a43+'==';
case 0x3:return _0x523a43+'=';

}
},'decompressFromBase64':function(_0x1faef8){
return null==_0x1faef8?'':''==_0x1faef8?null:_0x4c62fe['_decompress'](_0x1faef8['length'],0x20,function(_0x29ad75){
return _0x471170('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=',_0x1faef8['charAt'](_0x29ad75));

});

},'compressToUTF16':function(_0x2f706e){
return null==_0x2f706e?'':_0x4c62fe['_compress'](_0x2f706e,0xf,function(_0x58539a){
return _0x52e6a1(_0x58539a+0x20);

})+'\x20';

},'decompressFromUTF16':function(_0x596e1b){
return null==_0x596e1b?'':''==_0x596e1b?null:_0x4c62fe['_decompress'](_0x596e1b['length'],0x4000,function(_0x59e3cd){
return _0x596e1b['charCodeAt'](_0x59e3cd)-0x20;

});

},'compressToUint8Array':function(_0x56de50){
_0x56de50=_0x4c62fe['compress'](_0x56de50);
for(var _0x3e91c4=new Uint8Array(0x2*_0x56de50['length']),_0xfebb8f=0x0,_0x1ba8cb=_0x56de50['length'];
_0x1ba8cb>_0xfebb8f;
_0xfebb8f++){
var _0x118e52=_0x56de50['charCodeAt'](_0xfebb8f);
_0x3e91c4[0x2*_0xfebb8f]=_0x118e52>>>0x8;
_0x3e91c4[0x2*_0xfebb8f+0x1]=_0x118e52%0x100;

}return _0x3e91c4;

},'decompressFromUint8Array':function(_0x3a6092){
if(null===_0x3a6092||void 0x0===_0x3a6092)return _0x4c62fe['decompress'](_0x3a6092);
for(var _0x3419f3=Array(_0x3a6092['length']/0x2),_0x33fd05=0x0,_0x226ee7=_0x3419f3['length'];
_0x226ee7>_0x33fd05;
_0x33fd05++)_0x3419f3[_0x33fd05]=0x100*_0x3a6092[0x2*_0x33fd05]+_0x3a6092[0x2*_0x33fd05+0x1];
var _0x41b427=[];
return _0x3419f3['forEach'](function(_0x276071){
_0x41b427['push'](_0x52e6a1(_0x276071));

}),_0x4c62fe['decompress'](_0x41b427['join'](''));

},'compressToEncodedURIComponent':function(_0x4f6033){
return null==_0x4f6033?'':_0x4c62fe['_compress'](_0x4f6033,0x6,function(_0x190a16){
return'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$'['charAt'](_0x190a16);

});

},'decompressFromEncodedURIComponent':function(_0x505b6f){
return null==_0x505b6f?'':''==_0x505b6f?null:(_0x505b6f=_0x505b6f['replace'](/ /g,'+'),_0x4c62fe['_decompress'](_0x505b6f['length'],0x20,function(_0x48ec22){
return _0x471170('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$',_0x505b6f['charAt'](_0x48ec22));

}));

},'compress':function(_0x2b759f){
return _0x4c62fe['_compress'](_0x2b759f,0x10,function(_0x58db90){
return _0x52e6a1(_0x58db90);

});

},'_compress':function(_0x12a860,_0x2d827f,_0x5474a4){
if(null==_0x12a860)return'';
var _0x868eef,_0x4e31d3,_0x142266,_0x23ed29={

},_0x4ea41d={

},_0x599457='',_0x2fa9ab='',_0x161822='',_0x340665=0x2,_0x4327c9=0x3,_0xa493b7=0x2,_0x364738=[],_0x1ee34b=0x0,_0x4949a2=0x0;
for(_0x142266=0x0;
_0x142266<_0x12a860['length'];
_0x142266+=0x1)if(_0x599457=_0x12a860['charAt'](_0x142266),Object['prototype']['hasOwnProperty']['call'](_0x23ed29,_0x599457)||(_0x23ed29[_0x599457]=_0x4327c9++,_0x4ea41d[_0x599457]=!0x0),_0x2fa9ab=_0x161822+_0x599457,Object['prototype']['hasOwnProperty']['call'](_0x23ed29,_0x2fa9ab))_0x161822=_0x2fa9ab;
else{
if(Object['prototype']['hasOwnProperty']['call'](_0x4ea41d,_0x161822)){
if(0x100>_0x161822['charCodeAt'](0x0)){
for(_0x868eef=0x0;
_0xa493b7>_0x868eef;
_0x868eef++)_0x1ee34b<<=0x1,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++;
_0x4e31d3=_0x161822['charCodeAt'](0x0);
for(_0x868eef=0x0;
0x8>_0x868eef;
_0x868eef++)_0x1ee34b=_0x1ee34b<<0x1|0x1&_0x4e31d3,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++,_0x4e31d3>>=0x1;

}else{
_0x4e31d3=0x1;
for(_0x868eef=0x0;
_0xa493b7>_0x868eef;
_0x868eef++)_0x1ee34b=_0x1ee34b<<0x1|_0x4e31d3,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++,_0x4e31d3=0x0;
_0x4e31d3=_0x161822['charCodeAt'](0x0);
for(_0x868eef=0x0;
0x10>_0x868eef;
_0x868eef++)_0x1ee34b=_0x1ee34b<<0x1|0x1&_0x4e31d3,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++,_0x4e31d3>>=0x1;

}_0x340665--;
0x0==_0x340665&&(_0x340665=Math['pow'](0x2,_0xa493b7),_0xa493b7++);
delete _0x4ea41d[_0x161822];

}else{
_0x4e31d3=_0x23ed29[_0x161822];
for(_0x868eef=0x0;
_0xa493b7>_0x868eef;
_0x868eef++)_0x1ee34b=_0x1ee34b<<0x1|0x1&_0x4e31d3,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++,_0x4e31d3>>=0x1;

}_0x340665--;
0x0==_0x340665&&(_0x340665=Math['pow'](0x2,_0xa493b7),_0xa493b7++);
_0x23ed29[_0x2fa9ab]=_0x4327c9++;
_0x161822=String(_0x599457);

}if(''!==_0x161822){
if(Object['prototype']['hasOwnProperty']['call'](_0x4ea41d,_0x161822)){
if(0x100>_0x161822['charCodeAt'](0x0)){
for(_0x868eef=0x0;
_0xa493b7>_0x868eef;
_0x868eef++)_0x1ee34b<<=0x1,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++;
_0x4e31d3=_0x161822['charCodeAt'](0x0);
for(_0x868eef=0x0;
0x8>_0x868eef;
_0x868eef++)_0x1ee34b=_0x1ee34b<<0x1|0x1&_0x4e31d3,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++,_0x4e31d3>>=0x1;

}else{
_0x4e31d3=0x1;
for(_0x868eef=0x0;
_0xa493b7>_0x868eef;
_0x868eef++)_0x1ee34b=_0x1ee34b<<0x1|_0x4e31d3,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++,_0x4e31d3=0x0;
_0x4e31d3=_0x161822['charCodeAt'](0x0);
for(_0x868eef=0x0;
0x10>_0x868eef;
_0x868eef++)_0x1ee34b=_0x1ee34b<<0x1|0x1&_0x4e31d3,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++,_0x4e31d3>>=0x1;

}_0x340665--;
0x0==_0x340665&&(_0x340665=Math['pow'](0x2,_0xa493b7),_0xa493b7++);
delete _0x4ea41d[_0x161822];

}else{
_0x4e31d3=_0x23ed29[_0x161822];
for(_0x868eef=0x0;
_0xa493b7>_0x868eef;
_0x868eef++)_0x1ee34b=_0x1ee34b<<0x1|0x1&_0x4e31d3,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++,_0x4e31d3>>=0x1;

}_0x340665--;
0x0==_0x340665&&(Math['pow'](0x2,_0xa493b7),_0xa493b7++);

}_0x4e31d3=0x2;
for(_0x868eef=0x0;
_0xa493b7>_0x868eef;
_0x868eef++)_0x1ee34b=_0x1ee34b<<0x1|0x1&_0x4e31d3,_0x4949a2==_0x2d827f-0x1?(_0x4949a2=0x0,_0x364738['push'](_0x5474a4(_0x1ee34b)),_0x1ee34b=0x0):_0x4949a2++,_0x4e31d3>>=0x1;
for(;
){
if(_0x1ee34b<<=0x1,_0x4949a2==_0x2d827f-0x1){
_0x364738['push'](_0x5474a4(_0x1ee34b));
break;

}_0x4949a2++;

}return _0x364738['join']('');

},'decompress':function(_0x1cdabe){
return null==_0x1cdabe?'':''==_0x1cdabe?null:_0x4c62fe['_decompress'](_0x1cdabe['length'],0x8000,function(_0x1eb07c){
return _0x1cdabe['charCodeAt'](_0x1eb07c);

});

},'_decompress':function(_0x912091,_0x3fc9d5,_0xe375e7){
var _0x4b0f9b,_0x3d64ba,_0x3bed3a,_0x1fac24,_0xcaaa20,_0x35eb64,_0x12b994=[],_0x23572b=0x4,_0x51bac2=0x4,_0x287b52=0x3,_0x4c536a=[],_0x5c2e84=_0xe375e7(0x0),_0x5bb3e6=_0x3fc9d5,_0x1e6646=0x1;
for(_0x4b0f9b=0x0;
0x3>_0x4b0f9b;
_0x4b0f9b+=0x1)_0x12b994[_0x4b0f9b]=_0x4b0f9b;
_0x3d64ba=0x0;
_0x1fac24=Math['pow'](0x2,0x2);
for(_0xcaaa20=0x1;
_0xcaaa20!=_0x1fac24;
)_0x3bed3a=_0x5c2e84&_0x5bb3e6,_0x5bb3e6>>=0x1,0x0==_0x5bb3e6&&(_0x5bb3e6=_0x3fc9d5,_0x5c2e84=_0xe375e7(_0x1e6646++)),_0x3d64ba|=(0x0<_0x3bed3a?0x1:0x0)*_0xcaaa20,_0xcaaa20<<=0x1;
switch(_0x3d64ba){
case 0x0:_0x3d64ba=0x0;
_0x1fac24=Math['pow'](0x2,0x8);
for(_0xcaaa20=0x1;
_0xcaaa20!=_0x1fac24;
)_0x3bed3a=_0x5c2e84&_0x5bb3e6,_0x5bb3e6>>=0x1,0x0==_0x5bb3e6&&(_0x5bb3e6=_0x3fc9d5,_0x5c2e84=_0xe375e7(_0x1e6646++)),_0x3d64ba|=(0x0<_0x3bed3a?0x1:0x0)*_0xcaaa20,_0xcaaa20<<=0x1;
_0x35eb64=_0x52e6a1(_0x3d64ba);
break;
case 0x1:_0x3d64ba=0x0;
_0x1fac24=Math['pow'](0x2,0x10);
for(_0xcaaa20=0x1;
_0xcaaa20!=_0x1fac24;
)_0x3bed3a=_0x5c2e84&_0x5bb3e6,_0x5bb3e6>>=0x1,0x0==_0x5bb3e6&&(_0x5bb3e6=_0x3fc9d5,_0x5c2e84=_0xe375e7(_0x1e6646++)),_0x3d64ba|=(0x0<_0x3bed3a?0x1:0x0)*_0xcaaa20,_0xcaaa20<<=0x1;
_0x35eb64=_0x52e6a1(_0x3d64ba);
break;
case 0x2:return'';

}_0x4b0f9b=_0x12b994[0x3]=_0x35eb64;
for(_0x4c536a['push'](_0x35eb64);
){
if(_0x1e6646>_0x912091)return'';
_0x3d64ba=0x0;
_0x1fac24=Math['pow'](0x2,_0x287b52);
for(_0xcaaa20=0x1;
_0xcaaa20!=_0x1fac24;
)_0x3bed3a=_0x5c2e84&_0x5bb3e6,_0x5bb3e6>>=0x1,0x0==_0x5bb3e6&&(_0x5bb3e6=_0x3fc9d5,_0x5c2e84=_0xe375e7(_0x1e6646++)),_0x3d64ba|=(0x0<_0x3bed3a?0x1:0x0)*_0xcaaa20,_0xcaaa20<<=0x1;
switch(_0x35eb64=_0x3d64ba){
case 0x0:_0x3d64ba=0x0;
_0x1fac24=Math['pow'](0x2,0x8);
for(_0xcaaa20=0x1;
_0xcaaa20!=_0x1fac24;
)_0x3bed3a=_0x5c2e84&_0x5bb3e6,_0x5bb3e6>>=0x1,0x0==_0x5bb3e6&&(_0x5bb3e6=_0x3fc9d5,_0x5c2e84=_0xe375e7(_0x1e6646++)),_0x3d64ba|=(0x0<_0x3bed3a?0x1:0x0)*_0xcaaa20,_0xcaaa20<<=0x1;
_0x12b994[_0x51bac2++]=_0x52e6a1(_0x3d64ba);
_0x35eb64=_0x51bac2-0x1;
_0x23572b--;
break;
case 0x1:_0x3d64ba=0x0;
_0x1fac24=Math['pow'](0x2,0x10);
for(_0xcaaa20=0x1;
_0xcaaa20!=_0x1fac24;
)_0x3bed3a=_0x5c2e84&_0x5bb3e6,_0x5bb3e6>>=0x1,0x0==_0x5bb3e6&&(_0x5bb3e6=_0x3fc9d5,_0x5c2e84=_0xe375e7(_0x1e6646++)),_0x3d64ba|=(0x0<_0x3bed3a?0x1:0x0)*_0xcaaa20,_0xcaaa20<<=0x1;
_0x12b994[_0x51bac2++]=_0x52e6a1(_0x3d64ba);
_0x35eb64=_0x51bac2-0x1;
_0x23572b--;
break;
case 0x2:return _0x4c536a['join']('');

}if(0x0==_0x23572b&&(_0x23572b=Math['pow'](0x2,_0x287b52),_0x287b52++),_0x12b994[_0x35eb64])_0x3d64ba=_0x12b994[_0x35eb64];
else{
if(_0x35eb64!==_0x51bac2)return null;
_0x3d64ba=_0x4b0f9b+_0x4b0f9b['charAt'](0x0);

}_0x4c536a['push'](_0x3d64ba);
_0x12b994[_0x51bac2++]=_0x4b0f9b+_0x3d64ba['charAt'](0x0);
_0x23572b--;
_0x4b0f9b=_0x3d64ba;
0x0==_0x23572b&&(_0x23572b=Math['pow'](0x2,_0x287b52),_0x287b52++);

}
}
};
return _0x4c62fe;

}();
'function'==typeof define&&define['amd']?define(function(){
return LZString;

}):'undefined'!=typeof module&&null!=module&&(module['exports']=LZString);
var FontDetect=function(){
function _0x4355c9(){
if(!_0x212ab1){
_0x212ab1=!0x0;
var _0x42e5f0=document['body'],_0x1ba708=document['body']['firstChild'],_0x1c55c5=document['createElement']('div');
_0x1c55c5['id']='fontdetectHelper';
_0x391328=document['createElement']('span');
_0x391328['innerText']='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
_0x1c55c5['appendChild'](_0x391328);
_0x42e5f0['insertBefore'](_0x1c55c5,_0x1ba708);
_0x1c55c5['style']['position']='absolute';
_0x1c55c5['style']['visibility']='hidden';
_0x1c55c5['style']['top']='-200px';
_0x1c55c5['style']['left']='-100000px';
_0x1c55c5['style']['width']='100000px';
_0x1c55c5['style']['height']='200px';
_0x1c55c5['style']['fontSize']='100px';

}
}var _0x212ab1=!0x1,_0x3b3a64=['serif','sans-serif','monospace','cursive','fantasy'],_0x391328=null;
return{
'onFontLoaded':function(_0x205990,_0x426e0b,_0x1604b9,_0x38fdcb){
if(_0x205990){
var _0x871925=_0x38fdcb&&_0x38fdcb['msInterval']?_0x38fdcb['msInterval']:0x64,_0x2ad394=_0x38fdcb&&_0x38fdcb['msTimeout']?_0x38fdcb['msTimeout']:0x7d0;
if(_0x426e0b||_0x1604b9){
if(_0x212ab1||_0x4355c9(),this['isFontLoaded'](_0x205990))return void(_0x426e0b&&_0x426e0b(_0x205990));
var _0x474cf2=this,_0x2d2a08=new Date()['getTime'](),_0x18d791=setInterval(function(){
if(_0x474cf2['isFontLoaded'](_0x205990))return clearInterval(_0x18d791),void _0x426e0b(_0x205990);
new Date()['getTime']()-_0x2d2a08>_0x2ad394&&(clearInterval(_0x18d791),_0x1604b9&&_0x1604b9(_0x205990));

},_0x871925);

}
}
},'isFontLoaded':function(_0x55b246){
var _0x9a158e=0x0,_0x4e9718=0x0;
_0x212ab1||_0x4355c9();
for(var _0x5984bb=0x0;
_0x5984bb<_0x3b3a64['length'];
++_0x5984bb){
if(_0x391328['style']['fontFamily']='\x22'+_0x55b246+'\x22,'+_0x3b3a64[_0x5984bb],_0x9a158e=_0x391328['offsetWidth'],0x0<_0x5984bb&&_0x9a158e!=_0x4e9718)return!0x1;
_0x4e9718=_0x9a158e;

}return!0x0;

},'whichFont':function(_0x83a661){
_0x83a661=(_0x83a661 instanceof Element?window['getComputedStyle'](_0x83a661)['getPropertyValue']('font-family'):window['jQuery']?$(_0x83a661)['css']('font-family'):'')['split'](',');
for(var _0x30c0d4=_0x83a661['shift']();
_0x30c0d4;
){
for(var _0x30c0d4=_0x30c0d4['replace'](/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,'$1'),_0x17e0e7=0x0;
_0x17e0e7<_0x3b3a64['length'];
_0x17e0e7++)if(_0x30c0d4==_0x3b3a64[_0x17e0e7])return _0x30c0d4;
if(this['isFontLoaded'](_0x30c0d4))return _0x30c0d4;
_0x30c0d4=_0x83a661['shift']();

}return null;

}
};

}();
ig['baked']=!0x0;
ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x5909eb=0x1,_0x23aacc={

};
window['ig']['setAnimation']=function(_0x44a815){
var _0x8964a6=_0x5909eb++;
_0x23aacc[_0x8964a6]=!0x0;
var _0x3d33f4=ig['system']['fps']||0x3c;
performance['now']();
var _0x59117f=function(_0x123f2c){
if(_0x23aacc[_0x8964a6]){
window['requestAnimationFrame'](_0x59117f);
for(_0x44a815();
performance['now']()-_0x123f2c<0x3e8/_0x3d33f4;
);

}
};
window['requestAnimationFrame'](_0x59117f);
return _0x8964a6;

};
window['ig']['clearAnimation']=function(_0x13542c){
delete _0x23aacc[_0x13542c];

};

}
});
ig['baked']=!0x0;
ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x2a3dc6=Date['now'](),_0x4d3946=(_0x2a3dc6-ig['Timer']['_last'])/0x3e8;
0x0>_0x4d3946&&(_0x4d3946=0x0);
ig['Timer']['time']+=Math['min'](_0x4d3946,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x2a3dc6;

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
'CRISP':function(_0x4a46bb,_0x1161bd){
_0x1161bd['imageSmoothingEnabled']=_0x1161bd['msImageSmoothingEnabled']=_0x1161bd['mozImageSmoothingEnabled']=_0x1161bd['oImageSmoothingEnabled']=!0x1;
_0x4a46bb['style']['imageRendering']='-moz-crisp-edges';
_0x4a46bb['style']['imageRendering']='-o-crisp-edges';
_0x4a46bb['style']['imageRendering']='-webkit-optimize-contrast';
_0x4a46bb['style']['imageRendering']='crisp-edges';
_0x4a46bb['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3f5d1c,_0x276c97){
_0x276c97['imageSmoothingEnabled']=_0x276c97['msImageSmoothingEnabled']=_0x276c97['mozImageSmoothingEnabled']=_0x276c97['oImageSmoothingEnabled']=!0x0;
_0x3f5d1c['style']['imageRendering']='';
_0x3f5d1c['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x4f9dc0=!0x1;
try{
_0x4f9dc0=window['self']!==window['top'],!0x1===_0x4f9dc0&&(_0x4f9dc0=0x0<window['frames']['length']);

}catch(_0x2fff43){
_0x4f9dc0=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x360514){
var _0x265fae=_0x360514['target']['tagName'];
if(!('INPUT'==_0x265fae||'TEXTAREA'==_0x265fae))if(_0x265fae='keydown'==_0x360514['type']?_0x360514['keyCode']:0x2==_0x360514['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x4f9dc0&&0x0>_0x265fae&&window['focus'](),('touchstart'==_0x360514['type']||'mousedown'==_0x360514['type'])&&this['mousemove'](_0x360514),_0x265fae=this['bindings'][_0x265fae])this['actions'][_0x265fae]=!0x0,this['locks'][_0x265fae]||(this['presses'][_0x265fae]=!0x0,this['locks'][_0x265fae]=!0x0),_0x360514['stopPropagation'](),_0x360514['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x308906){
var _0x10b8cf=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x47c99c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x47c99c=ig['system']['canvas']['getBoundingClientRect']());
_0x308906=_0x308906['touches']?_0x308906['touches'][0x0]:_0x308906;
this['mouse']['x']=(_0x308906['clientX']-_0x47c99c['left'])/_0x10b8cf;
this['mouse']['y']=(_0x308906['clientY']-_0x47c99c['top'])/_0x10b8cf;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4d379f){

}
},'keyup':function(_0x5fef8e){
var _0x40b8cf=_0x5fef8e['target']['tagName'];
if(!('INPUT'==_0x40b8cf||'TEXTAREA'==_0x40b8cf))if(_0x40b8cf=this['bindings']['keyup'==_0x5fef8e['type']?_0x5fef8e['keyCode']:0x2==_0x5fef8e['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x40b8cf]=!0x0;
_0x5fef8e['stopPropagation']();
_0x5fef8e['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5ba3e6){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.vector3')['defines'](function(){
Vector3=function(_0x9b4954,_0x2c51f4,_0x473fcf){
this['x']=_0x9b4954||0x0;
this['y']=_0x2c51f4||0x0;
this['z']=_0x473fcf||0x0;

};
Vector3['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
this['z']=-this['z'];
return this;

},'isInstanceOfThis':function(_0x45eb6c){
return _0x45eb6c instanceof Vector3;

},'add':function(_0x39dfd2){
this['isInstanceOfThis'](_0x39dfd2)?(this['x']+=_0x39dfd2['x'],this['y']+=_0x39dfd2['y'],this['z']+=_0x39dfd2['z']):(this['x']+=_0x39dfd2,this['y']+=_0x39dfd2);
return this;

},'sub':function(_0x219bf6){
this['isInstanceOfThis'](_0x219bf6)?(this['x']-=_0x219bf6['x'],this['y']-=_0x219bf6['y'],this['z']-=_0x219bf6['z']):(this['x']-=_0x219bf6,this['y']-=_0x219bf6,this['z']-=_0x219bf6);
return this;

},'mul':function(_0x5661ca){
this['isInstanceOfThis'](_0x5661ca)?(this['x']*=_0x5661ca['x'],this['y']*=_0x5661ca['y'],this['z']*=_0x5661ca['z']):(this['x']*=_0x5661ca,this['y']*=_0x5661ca,this['z']*=_0x5661ca);
return this;

},'div':function(_0x1b479a){
this['isInstanceOfThis'](_0x1b479a)?(0x0!=_0x1b479a['x']&&(this['x']/=_0x1b479a['x']),0x0!=_0x1b479a['y']&&(this['y']/=_0x1b479a['y']),0x0!=_0x1b479a['z']&&(this['y']/=_0x1b479a['z'])):0x0!=_0x1b479a&&(this['x']/=_0x1b479a,this['y']/=_0x1b479a,this['z']/=_0x1b479a);
return this;

},'equals':function(_0x3ea4f2){
return this['x']==_0x3ea4f2['x']&&this['y']==_0x3ea4f2['y']&&this['z']==_0x3ea4f2['z'];

},'dot':function(_0xba1aef){
return this['x']*_0xba1aef['x']+this['y']*_0xba1aef['y']+this['z']*_0xba1aef['z'];

},'cross':function(_0x9e97fd){
return new Vector3(this['y']*_0x9e97fd['z']-this['z']*_0x9e97fd['y'],this['z']*_0x9e97fd['x']-this['x']*_0x9e97fd['z'],this['x']*_0x9e97fd['y']-this['y']*_0x9e97fd['x']);

},'length':function(){
return Math['sqrt'](this['dot'](this));

},'norm':function(){
return this['divide'](this['length']());

},'min':function(){
return Math['min'](Math['min'](this['x'],this['y']),this['z']);

},'max':function(){
return Math['max'](Math['max'](this['x'],this['y']),this['z']);

},'toArray':function(_0x64181e){
return[this['x'],this['y'],this['z']]['slice'](0x0,_0x64181e||0x3);

},'clone':function(){
return new Vector3(this['x'],this['y'],this['z']);

},'set':function(_0x27c406,_0x80b331,_0x3e2372){
this['x']=_0x27c406;
this['y']=_0x80b331;
this['z']=_0x3e2372;
return this;

},'unit':function(){
var _0x349be7=this['length']();
if(0x0<_0x349be7)return new Vector3(this['x']/_0x349be7,this['y']/_0x349be7,this['z']/_0x349be7);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

}
};
Vector3['isInstanceOfThis']=function(_0x254bf4){
return _0x254bf4 instanceof Vector3;

};
Vector3['negative']=function(_0x3006de){
return new Vector3(-_0x3006de['x'],-_0x3006de['y'],-_0x3006de['z']);

};
Vector3['add']=function(_0x524815,_0x4ee992){
return Vector3['isInstanceOfThis'](_0x4ee992)?new Vector3(_0x524815['x']+_0x4ee992['x'],_0x524815['y']+_0x4ee992['y'],_0x524815['z']+_0x4ee992['z']):new Vector3(_0x524815['x']+_0x4ee992,_0x524815['y']+_0x4ee992,_0x524815['z']+_0x4ee992);

};
Vector3['subtract']=function(_0x50af21,_0x59b988){
return Vector3['isInstanceOfThis'](_0x59b988)?new Vector3(_0x50af21['x']-_0x59b988['x'],_0x50af21['y']-_0x59b988['y'],_0x50af21['z']-_0x59b988['z']):new Vector3(_0x50af21['x']-_0x59b988,_0x50af21['y']-_0x59b988,_0x50af21['z']-_0x59b988);

};
Vector3['multiply']=function(_0xdcc6c4,_0x2cfc3f){
return Vector3['isInstanceOfThis'](_0x2cfc3f)?new Vector3(_0xdcc6c4['x']*_0x2cfc3f['x'],_0xdcc6c4['y']*_0x2cfc3f['y'],_0xdcc6c4['z']*_0x2cfc3f['z']):new Vector3(_0xdcc6c4['x']*_0x2cfc3f,_0xdcc6c4['y']*_0x2cfc3f,_0xdcc6c4['z']*_0x2cfc3f);

};
Vector3['divide']=function(_0x226c3e,_0x474fd6){
return Vector3['isInstanceOfThis'](_0x474fd6)?new Vector3(_0x226c3e['x']/_0x474fd6['x'],_0x226c3e['y']/_0x474fd6['y'],_0x226c3e['z']/_0x474fd6['z']):new Vector3(_0x226c3e['x']/v,_0x226c3e['y']/_0x474fd6,_0x226c3e['z']/_0x474fd6);

};
Vector3['equals']=function(_0x395995,_0xd24fe9){
return _0x395995['x']==_0xd24fe9['x']&&_0x395995['y']==_0xd24fe9['y']&&_0x395995['z']==_0xd24fe9['z'];

};
Vector3['dot']=function(_0x2a95a4,_0xae5b65){
return _0x2a95a4['x']*_0xae5b65['x']+_0x2a95a4['y']*_0xae5b65['y']+_0x2a95a4['z']*_0xae5b65['z'];

};
Vector3['cross']=function(_0x18fa7f,_0x142632){
return new Vector3(_0x18fa7f['y']*_0x142632['z']-_0x18fa7f['z']*_0x142632['y'],_0x18fa7f['z']*_0x142632['x']-_0x18fa7f['x']*_0x142632['z'],_0x18fa7f['x']*_0x142632['y']-_0x18fa7f['y']*_0x142632['x']);

};

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x29eaf4,_0x2fef86,_0x5cec39,_0x34de60){
this['r']=_0x29eaf4||0x0;
this['g']=_0x2fef86||0x0;
this['b']=_0x5cec39||0x0;
this['a']=_0x34de60||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x582258=this['r']['toString'](0x10),_0x1080ab=this['g']['toString'](0x10),_0x11d1e6=this['b']['toString'](0x10);
0x2>_0x582258['length'];
)_0x582258='0'+_0x582258;
for(;
0x2>_0x1080ab['length'];
)_0x1080ab='0'+_0x1080ab;
for(;
0x2>_0x11d1e6['length'];
)_0x11d1e6='0'+_0x11d1e6;
return'#'+_0x582258+_0x1080ab+_0x11d1e6;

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
var _0x349818=[{
'ext':'woff','format':'woff'
},{
'ext':'ttf','format':'truetype'
}];
this['fonts']=[];
for(var _0x58811c in fonts){
var _0x351f23={

};
_0x351f23['name']=fonts[_0x58811c];
_0x351f23['source']='media/fonts/'+fonts[_0x58811c];
this['fonts']['push'](_0x351f23);

}if(0x0<this['fonts']['length']){
_0x58811c=document['createElement']('style');
_0x58811c['type']='text/css';
for(var _0x351f23='',_0x25fc19=0x0;
_0x25fc19<this['fonts']['length'];
_0x25fc19++){
for(var _0x5b4369=this['fonts'][_0x25fc19],_0x351f23=_0x351f23+('@font-face\x20{
font-family:\x20\x27'+_0x5b4369['name']+'\x27;
src:'),_0x1ea123=0x0;
_0x1ea123<_0x349818['length'];
_0x1ea123++){
var _0x19bfb6=_0x349818[_0x1ea123],_0x19bfb6='url(\x27'+_0x5b4369['source']+'.'+_0x19bfb6['ext']+'\x27)\x20format(\x27'+_0x19bfb6['format']+'\x27)';
_0x1ea123<_0x349818['length']-0x1&&(_0x19bfb6+=',');
_0x351f23+=_0x19bfb6;

}_0x351f23+='
}';

}_0x58811c['appendChild'](document['createTextNode'](_0x351f23));
document['head']['appendChild'](_0x58811c);

}
},'isValid':function(){
for(var _0x5c0df1=0x0;
_0x5c0df1<this['fonts']['length'];
_0x5c0df1++)if(!this['_isValidName'](this['fonts'][_0x5c0df1]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x486493){
return-0x1==_0x486493['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x2b6ed7,_0x92ea96){
this['onload']=_0x2b6ed7;
this['onerror']=_0x92ea96;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x55a7f6=[],_0x477475=0x0;
_0x477475<this['fontInfo']['fonts']['length'];
_0x477475++){
var _0x4416f0=new FontFaceObserver(this['fontInfo']['fonts'][_0x477475]['name']);
_0x55a7f6['push'](_0x4416f0['load']());

}Promise['all'](_0x55a7f6)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x379b76,_0x5618c8,_0x2d2c51,_0xc3746d){
if(this['JQUERYAVAILABLE'])_0x379b76['on'](_0x5618c8,_0x2d2c51);
else _0x379b76['addEventListener'](_0x5618c8,_0x2d2c51,_0xc3746d);

},'create':function(_0x22b684){
return this['JQUERYAVAILABLE']?$('<'+_0x22b684+'>'):ig['$new'](_0x22b684);

},'getElementByClass':function(_0x2c0c7f){
return this['JQUERYAVAILABLE']?$('.'+_0x2c0c7f):document['getElementsByClassName'](_0x2c0c7f);

},'getElementById':function(_0x3f2df1){
return this['JQUERYAVAILABLE']?0x0<$(_0x3f2df1)['length']?$(_0x3f2df1):null:ig['$'](_0x3f2df1);

},'appendChild':function(_0x3cca3d,_0x11f019){
this['JQUERYAVAILABLE']?_0x3cca3d['append'](_0x11f019):_0x3cca3d['appendChild'](_0x11f019);

},'appendToBody':function(_0x36fe3f){
this['JQUERYAVAILABLE']?$('body')['append'](_0x36fe3f):document['body']['appendChild'](_0x36fe3f);

},'resize':function(_0x59e2d4,_0x2e6e01,_0x2d6ec1){
if(this['JQUERYAVAILABLE'])_0x59e2d4['width'](_0x2e6e01['toFixed'](0x2)),_0x59e2d4['height'](_0x2d6ec1['toFixed'](0x2));
else{
var _0x50a82e=_0x59e2d4['style']['visibility'];
_0x2e6e01='width:'+_0x2e6e01['toFixed'](0x2)+'px;
\x20height:'+_0x2d6ec1['toFixed'](0x2)+'px;
';
this['attr'](_0x59e2d4,'style',_0x2e6e01);
_0x59e2d4['style']['visibility']=_0x50a82e;

}
},'resizeOffsetLeft':function(_0x1a3745,_0x566bab,_0xdc4736,_0x5a0fbf){
if(this['JQUERYAVAILABLE'])_0x1a3745['width'](_0x566bab['toFixed'](0x2)),_0x1a3745['height'](_0xdc4736['toFixed'](0x2)),_0x1a3745['css']('left',_0x5a0fbf);
else{
var _0xe75cfd=_0x1a3745['style']['visibility'];
_0x566bab='width:'+_0x566bab['toFixed'](0x2)+'px;
\x20height:'+_0xdc4736['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5a0fbf['toFixed'](0x2)+'px;
';
this['attr'](_0x1a3745,'style',_0x566bab);
_0x1a3745['style']['visibility']=_0xe75cfd;

}
},'resizeOffset':function(_0x2d70ca,_0x27f4e0,_0x43d40e,_0x498f79,_0x3822c5){
if(this['JQUERYAVAILABLE'])_0x2d70ca['width'](_0x27f4e0['toFixed'](0x2)),_0x2d70ca['height'](_0x43d40e['toFixed'](0x2)),_0x2d70ca['css']('left',_0x498f79),_0x2d70ca['css']('top',_0x3822c5);
else{
var _0x4257ed=_0x2d70ca['style']['visibility'];
_0x27f4e0='width:'+_0x27f4e0['toFixed'](0x2)+'px;
\x20height:'+_0x43d40e['toFixed'](0x2)+'px;
\x20left:\x20'+_0x498f79['toFixed'](0x2)+'px;
\x20top:\x20'+_0x3822c5['toFixed'](0x2)+'px;
';
this['attr'](_0x2d70ca,'style',_0x27f4e0);
_0x2d70ca['style']['visibility']=_0x4257ed;

}
},'css':function(_0x1958a9,_0x1fdeec){
if(this['JQUERYAVAILABLE'])_0x1958a9['css'](_0x1fdeec);
else{
var _0x520275='',_0x330225;
for(_0x330225 in _0x1fdeec)_0x520275+=_0x330225+':'+_0x1fdeec[_0x330225]+';
';
this['attr'](_0x1958a9,'style',_0x520275);

}
},'getOffsets':function(_0x2da8de){
return this['JQUERYAVAILABLE']?(_0x2da8de=_0x2da8de['offset'](),{
'left':_0x2da8de['left'],'top':_0x2da8de['top']
}):{
'left':_0x2da8de['offsetLeft'],'top':_0x2da8de['offsetTop']
};

},'attr':function(_0x1922c7,_0x15084c,_0x40c53c){
if('undefined'===typeof _0x40c53c)return this['JQUERYAVAILABLE']?_0x1922c7['attr'](_0x15084c):_0x1922c7['getAttribute'](_0x15084c);
this['JQUERYAVAILABLE']?_0x1922c7['attr'](_0x15084c,_0x40c53c):_0x1922c7['setAttribute'](_0x15084c,_0x40c53c);

},'show':function(_0x4b4d71){
_0x4b4d71&&'undefined'!==typeof _0x4b4d71&&(this['JQUERYAVAILABLE']?(_0x4b4d71['show'](),_0x4b4d71['css']('visibility','visible')):_0x4b4d71&&(_0x4b4d71['style']?_0x4b4d71['style']['visibility']='visible':_0x4b4d71[0x0]&&(_0x4b4d71[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4eaa81){
_0x4eaa81&&'undefined'!==typeof _0x4eaa81&&(this['JQUERYAVAILABLE']?(_0x4eaa81['hide'](),_0x4eaa81['css']('visibility','hidden')):_0x4eaa81&&(_0x4eaa81['style']?_0x4eaa81['style']['visibility']='hidden':_0x4eaa81[0x0]&&(_0x4eaa81[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x390a04){
for(var _0x32eb3c=window['location']['search']['substring'](0x1)['split']('&'),_0x4fdad0=0x0;
_0x4fdad0<_0x32eb3c['length'];
_0x4fdad0++){
var _0x4fa529=_0x32eb3c[_0x4fdad0]['match'](/([^=]+?)=(.+)/);
if(_0x4fa529&&decodeURIComponent(_0x4fa529[0x1])==_0x390a04)return decodeURIComponent(_0x4fa529[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x5b0a01=this['getQueryVariable']('device');
if(_0x5b0a01)switch(_0x5b0a01){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x1db1bb=this['getQueryVariable']('force-rotate');
if(_0x1db1bb)switch(_0x1db1bb){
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
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2bc,0x2d0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2bc,0x2d0)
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
},'init':function(_0x3e8da0){
this['domHandler']=_0x3e8da0;
if('undefined'===typeof _0x3e8da0)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x493a72=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x493a72['x'],this['mobile']['actualSize']['y']/_0x493a72['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x55a163=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x55a163=_0x55a163['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x493a72['x']*_0x55a163;
this['mobile']['actualSize']['y']=_0x493a72['y']*_0x55a163;
this['scaleRatioMultiplier']['x']=_0x55a163;
this['scaleRatioMultiplier']['y']=_0x55a163;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x493a72=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x493a72['x'],this['desktop']['actualSize']['y']/_0x493a72['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x55a163=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x55a163=_0x55a163['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x493a72['x']*_0x55a163,this['desktop']['actualSize']['y']=_0x493a72['y']*_0x55a163,this['scaleRatioMultiplier']['x']=_0x55a163,this['scaleRatioMultiplier']['y']=_0x55a163);

},'resizeLayers':function(){
for(var _0x55d46c=0x0;
_0x55d46c<this['coreDivsToResize']['length'];
_0x55d46c++){
var _0xd28c13=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x55d46c]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x283141=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x40bdd6=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x283141&&(_0x283141=0x0);
0x0>_0x40bdd6&&(_0x40bdd6=0x0);
ig['domHandler']['resizeOffset'](_0xd28c13,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x283141,_0x40bdd6);
var _0x5119ce=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0xd28c13,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x5119ce=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x283141=Math['min'](_0x5119ce['x'],_0x5119ce['y']),_0x5119ce=this['mobile']['actualResolution']['y']*_0x283141,_0x5139b5=this['mobile']['actualResolution']['x']*_0x283141,_0x283141=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x5119ce/0x2),_0x40bdd6=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x5139b5/0x2);
0x0>_0x283141&&(_0x283141=0x0);
0x0>_0x40bdd6&&(_0x40bdd6=0x0);
ig['domHandler']['resizeOffset'](_0xd28c13,Math['floor'](_0x5119ce),Math['floor'](_0x5139b5),_0x283141,_0x40bdd6);

}
}else ig['domHandler']['resize'](_0xd28c13,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0xd28c13,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x283141=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x40bdd6=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x283141&&(_0x283141=0x0),0x0>_0x40bdd6&&(_0x40bdd6=0x0),ig['domHandler']['resizeOffset'](_0xd28c13,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x283141,_0x40bdd6));

}for(var _0x4c3f2b in this['adsToResize'])_0x55d46c=ig['domHandler']['getElementById']('#'+_0x4c3f2b),_0xd28c13=ig['domHandler']['getElementById']('#'+_0x4c3f2b+'-Box'),_0x5119ce=(window['innerWidth']-this['adsToResize'][_0x4c3f2b]['box-width'])/0x2+'px',_0x283141=(window['innerHeight']-this['adsToResize'][_0x4c3f2b]['box-height'])/0x2+'px',_0x55d46c&&ig['domHandler']['css'](_0x55d46c,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xd28c13&&ig['domHandler']['css'](_0xd28c13,{
'left':_0x5119ce,'top':_0x283141
});
_0x55d46c=ig['domHandler']['getElementById']('#canvas');
_0xd28c13=ig['domHandler']['getOffsets'](_0x55d46c);
_0x55d46c=_0xd28c13['left'];
_0xd28c13=_0xd28c13['top'];
_0x5119ce=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x4c3f2b in this['dynamicClickableEntityDivs']){
_0x283141=ig['domHandler']['getElementById']('#'+_0x4c3f2b);
if(ig['ua']['mobile']){
var _0x5139b5=this['dynamicClickableEntityDivs'][_0x4c3f2b]['entity_pos_x'],_0x432d49=this['dynamicClickableEntityDivs'][_0x4c3f2b]['entity_pos_y'],_0x396bc4=this['dynamicClickableEntityDivs'][_0x4c3f2b]['width'],_0x40bdd6=this['dynamicClickableEntityDivs'][_0x4c3f2b]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x5139b5=Math['floor'](_0x55d46c+_0x5139b5*this['scaleRatioMultiplier']['x'])+'px',_0x432d49=Math['floor'](_0xd28c13+_0x432d49*this['scaleRatioMultiplier']['y'])+'px',_0x396bc4=Math['floor'](_0x396bc4*this['scaleRatioMultiplier']['x'])+'px',_0x40bdd6=Math['floor'](_0x40bdd6*this['scaleRatioMultiplier']['y'])+'px'):(_0x5139b5=Math['floor'](_0x5139b5*this['sizeRatio']['x'])+'px',_0x432d49=Math['floor'](_0x432d49*this['sizeRatio']['y'])+'px',_0x396bc4=Math['floor'](_0x396bc4*this['sizeRatio']['x'])+'px',_0x40bdd6=Math['floor'](_0x40bdd6*this['sizeRatio']['y'])+'px');

}else _0x5139b5=this['dynamicClickableEntityDivs'][_0x4c3f2b]['entity_pos_x'],_0x432d49=this['dynamicClickableEntityDivs'][_0x4c3f2b]['entity_pos_y'],_0x396bc4=this['dynamicClickableEntityDivs'][_0x4c3f2b]['width'],_0x40bdd6=this['dynamicClickableEntityDivs'][_0x4c3f2b]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x5139b5=Math['floor'](_0x5139b5*this['sizeRatio']['x'])+'px',_0x432d49=Math['floor'](_0x432d49*this['sizeRatio']['y'])+'px',_0x396bc4=Math['floor'](_0x396bc4*this['sizeRatio']['x'])+'px',_0x40bdd6=Math['floor'](_0x40bdd6*this['sizeRatio']['y'])+'px'):(_0x5139b5=Math['floor'](_0x55d46c+_0x5139b5*this['scaleRatioMultiplier']['x'])+'px',_0x432d49=Math['floor'](_0xd28c13+_0x432d49*this['scaleRatioMultiplier']['y'])+'px',_0x396bc4=Math['floor'](_0x396bc4*this['scaleRatioMultiplier']['x'])+'px',_0x40bdd6=Math['floor'](_0x40bdd6*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x283141,{
'float':'left','position':'absolute','left':_0x5139b5,'top':_0x432d49,'width':_0x396bc4,'height':_0x40bdd6,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x4c3f2b]['font-size']&&ig['domHandler']['css'](_0x283141,{
'font-size':this['dynamicClickableEntityDivs'][_0x4c3f2b]['font-size']*_0x5119ce+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x38db80=!0x1,_0x38db80=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x17f063=this['domHandler']['getElementById']('#orientate'),_0x4337ce=this['domHandler']['getElementById']('#game');
_0x38db80?(this['domHandler']['show'](_0x17f063),this['domHandler']['hide'](_0x4337ce),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x4337ce),this['domHandler']['hide'](_0x17f063),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x340c85 in this['adsToResize']){
var _0x16ab18=ig['domHandler']['getElementById']('#'+_0x340c85),_0x44f79e=ig['domHandler']['getElementById']('#'+_0x340c85+'-Box'),_0x1f1206=(window['innerWidth']-this['adsToResize'][_0x340c85]['box-width'])/0x2+'px',_0x148cb6=(window['innerHeight']-this['adsToResize'][_0x340c85]['box-height'])/0x2+'px';
_0x16ab18&&ig['domHandler']['css'](_0x16ab18,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x44f79e&&ig['domHandler']['css'](_0x44f79e,{
'left':_0x1f1206,'top':_0x148cb6
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x59a80f){
_0x59a80f['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x4f8a6c){
_0x4f8a6c['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x24cbd5){
_0x24cbd5['preventDefault']();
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
document['ontouchmove']=function(_0x5763d8){
window['scrollTo'](0x0,0x1);
_0x5763d8['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x12b83e=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x2f8cda='ontouchstart'in document['documentElement'];
if(_0x12b83e&&_0x2f8cda){
var _0x1637e1=_0x12b83e=!0x1,_0x1465b5=0x0,_0x14f193=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x12b83e=!0x0);

}catch(_0x551609){

}try{
if(_0x12b83e)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x5fc44c){

}_0x12b83e=document['head']||document['body'];
_0x2f8cda=document['createElement']('style');
_0x2f8cda['type']='text/css';
_0x2f8cda['styleSheet']?_0x2f8cda['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x2f8cda['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x12b83e['appendChild'](_0x2f8cda);
try{
addEventListener('test',null,{
get 'passive'(){
_0x1637e1=!0x0;

}
});

}catch(_0x258cc2){

}document['addEventListener']('touchstart',function(_0x4a04eb){
0x1===_0x4a04eb['touches']['length']&&(_0x1465b5=_0x4a04eb['touches'][0x0]['clientY'],_0x14f193=0x0===window['pageYOffset']);

},!!_0x1637e1&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x1b7334){
var _0x57bd09;
if(_0x57bd09=_0x14f193){
_0x14f193=!0x1;
_0x57bd09=_0x1b7334['touches'][0x0]['clientY'];
var _0x2aebeb=_0x57bd09-_0x1465b5;
_0x57bd09=(_0x1465b5=_0x57bd09,0x0<_0x2aebeb);

}if(_0x57bd09)return _0x1b7334['preventDefault']();

},!!_0x1637e1&&{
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
},'run':function(_0x157b75,_0x3f32cc){
if(this['apiAvailable'][_0x157b75])this['apiAvailable'][_0x157b75](_0x3f32cc);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4263cb){
this['debug']&&console['log']('play\x20sound\x20',_0x4263cb);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x3446d9){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x3446d9?this['stayMuteFlag']=!0x0:_0x3446d9&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x88af03){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x88af03?this['stayMuteFlag']=!0x1:_0x88af03&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3ed98b,_0x277ce5){
this['parent'](_0x3ed98b,_0x277ce5);
for(var _0x1048b6 in _0x3ed98b)this['soundList'][_0x1048b6]=_0x1048b6,ig['music']['add'](_0x3ed98b[_0x1048b6]['path']+'.*',_0x1048b6);
_0x277ce5&&_0x277ce5['loop']&&(ig['music']['loop']=_0x277ce5['loop']);

},'play':function(_0x33aace){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x33aace?ig['music']['play'](_0x33aace):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x421afb){
console['log']('impactmusic:',_0x421afb);
ig['music']['volume']=0x0>_0x421afb?0x0:isNaN(_0x421afb)?0x1:0x1<_0x421afb?0x1:_0x421afb;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x298cd1){
this['parent'](_0x298cd1);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x60e35c){
this['parent'](_0x60e35c);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x32a095,_0x2904b5){
this['parent'](_0x32a095,_0x2904b5);
for(var _0x4a74e4 in _0x32a095){
var _0x2d1df9=new ig['Sound'](_0x32a095[_0x4a74e4]['path']+'.*');
this['soundList'][_0x4a74e4]=_0x2d1df9;

}
},'play':function(_0x2d5124){
this['stayMuteFlag']||('object'===typeof _0x2d5124?(console['log'](_0x2d5124+'\x20exists'),_0x2d5124['play']()):'string'===typeof _0x2d5124&&this['soundList'][_0x2d5124]['play']());

},'stop':function(_0x2caeba){
this['parent'](_0x2caeba);
_0x2caeba['stop']();

},'volume':function(_0x553edb){
ig['soundManager']['volume']=0x0>_0x553edb?0x0:isNaN(_0x553edb)?0x1:0x1<_0x553edb?0x1:_0x553edb;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x167dd7){
this['parent'](_0x167dd7);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x637bad){
this['parent'](_0x637bad);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x44a942,_0xd585d5){
this['parent'](_0x44a942,_0xd585d5);
for(var _0xdd2d86 in _0x44a942){
var _0x579c80=_0x44a942[_0xdd2d86]['path'],_0x579c80=new Howl({
'src':[_0x579c80+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x579c80+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0xdd2d86]=_0x579c80;

}
},'play':function(_0x530827){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x530827?_0x530827['play']():'string'===typeof _0x530827&&this['soundList'][_0x530827]['play']());

},'stop':function(_0x1e500d){
this['parent'](_0x1e500d);
'object'===typeof _0x1e500d?_0x1e500d['stop']():'string'===typeof _0x1e500d&&this['soundList'][_0x1e500d]['stop']();

},'volume':function(_0xb2b2c0){
for(var _0x44c4af in this['soundList']){
if(0x0>_0xb2b2c0){
this['soundList'][_0x44c4af]['volume'](0x0);
break;

}isNaN(_0xb2b2c0)?this['soundList'][_0x44c4af]['volume'](0x1):0x1<_0xb2b2c0?this['soundList'][_0x44c4af]['volume'](0x1):this['soundList'][_0x44c4af]['volume'](_0xb2b2c0);

}
},'getVolume':function(){
for(var _0x26d645 in this['soundList'])return this['soundList'][_0x26d645]['volume']();

},'mute':function(_0x11a772){
this['parent'](_0x11a772);
Howler['mute'](!0x0);

},'unmute':function(_0x3d4f35){
this['parent'](_0x3d4f35);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2b73e4,_0x4ffe8b){
this['parent'](_0x2b73e4,_0x4ffe8b);
for(var _0x2a1748 in _0x2b73e4){
var _0x411e39=_0x2b73e4[_0x2a1748]['path'],_0x411e39=new Howl({
'src':[_0x411e39+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x411e39+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x2a1748]=_0x411e39;

}
},'play':function(_0x4800e9){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x4800e9)this['bgmPlaying']=!0x0,_0x4800e9['play']();
else if('string'===typeof _0x4800e9)this['bgmPlaying']=!0x0,this['soundList'][_0x4800e9]['play']();
else for(var _0x5c0a99 in this['soundList']){
this['soundList'][_0x5c0a99]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x44e9f2){
this['parent'](_0x44e9f2);
if(this['bgmPlaying']){
for(var _0x1369ca in this['soundList'])this['soundList'][_0x1369ca]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x4ad36e){
console['log']('howler',_0x4ad36e);
for(var _0x29da4e in this['soundList']){
if(0x0>_0x4ad36e){
this['soundList'][_0x29da4e]['volume'](0x0);
break;

}isNaN(_0x4ad36e)?this['soundList'][_0x29da4e]['volume'](0x1):0x1<_0x4ad36e?this['soundList'][_0x29da4e]['volume'](0x1):this['soundList'][_0x29da4e]['volume'](_0x4ad36e);

}
},'getVolume':function(){
for(var _0x4ac3bd in this['soundList'])return this['soundList'][_0x4ac3bd]['volume']();

},'mute':function(_0x58f5c5){
this['parent'](_0x58f5c5);
Howler['mute'](!0x0);

},'unmute':function(_0x48cf29){
this['parent'](_0x48cf29);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x128bd3,_0x559b67){
this['parent'](_0x128bd3,_0x559b67);
for(var _0x5d08e4 in _0x128bd3){
this['soundList'][_0x5d08e4]=_0x5d08e4;
var _0x3637de=_0x128bd3[_0x5d08e4]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x3637de+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3637de+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x128bd3[_0x5d08e4]['startMp3'],'end':_0x128bd3[_0x5d08e4]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x2b17f0){
console['log']('jukebox:',_0x2b17f0);
0x0>=_0x2b17f0?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x2b17f0)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x2b17f0?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x2b17f0);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0xcf47a2){
this['parent'](_0xcf47a2);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x59b050){
this['parent'](_0x59b050);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x416941){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x45ea2c){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2906bc){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x416941));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x416941,this['initWebAudio'](_0x416941));

},'initWebAudio':function(_0x584c7e){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x473406='start',_0x2c33a8='stop',_0x5ea391=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5ea391['start']&&(_0x473406='noteOn');
this['webaudio']['compatibility']['start']=_0x473406;
'function'!==typeof _0x5ea391['stop']&&(_0x2c33a8='noteOff');
this['webaudio']['compatibility']['stop']=_0x2c33a8;
for(var _0x1f0d1a in _0x584c7e){
this['soundList'][_0x1f0d1a]=_0x1f0d1a;
var _0x2c33a8=_0x584c7e[_0x1f0d1a]['path'],_0x473406=_0x2c33a8+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x34f496=_0x2c33a8+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x34f496=_0x473406):(_0x2c33a8=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2c33a8['indexOf']('safari')&&-0x1>=_0x2c33a8['indexOf']('chrome')&&(_0x34f496=_0x473406),_0x2c33a8['indexOf']('win64')&&(_0x34f496=_0x473406));
var _0x5c65ec=new XMLHttpRequest();
_0x5c65ec['open']('GET',_0x34f496,!0x0);
_0x5c65ec['responseType']='arraybuffer';
_0x5c65ec['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x5c65ec['response'],function(_0x59197e){
this['webaudio']['buffer']=_0x59197e;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x34f496+'\x22.');

});

}['bind'](this);
_0x5c65ec['send']();
if(0x4==_0x5c65ec['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x471d27){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x584c7e));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x171808=function(){
var _0x3d9529=webaudio['context'],_0x343c6d=_0x3d9529['createBuffer'](0x1,0x1,0x5622),_0x1bf15b=_0x3d9529['createBufferSource']();
_0x1bf15b['buffer']=_0x343c6d;
_0x1bf15b['connect'](_0x3d9529['destination']);
'undefined'===typeof _0x1bf15b['start']?_0x1bf15b['noteOn'](0x0):_0x1bf15b['start'](0x0);
setTimeout(function(){
(_0x1bf15b['playbackState']===_0x1bf15b['PLAYING_STATE']||_0x1bf15b['playbackState']===_0x1bf15b['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x171808,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x171808,!0x1);

}
},'initHTML5Audio':function(_0x31ec0c){
if(this['useHTML5Audio']&&this['audio']){
var _0x2557a1=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x2557a1['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x2557a1['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x2557a1['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x2557a1['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x2557a1['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x2557a1['canPlayType']('audio/x-m4a;
')||_0x2557a1['canPlayType']('audio/m4a;
')||_0x2557a1['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x2557a1['canPlayType']('audio/x-mp4;
')||_0x2557a1['canPlayType']('audio/mp4;
')||_0x2557a1['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x2557a1['canPlayType']('audio/webm;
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
for(var _0xa12252 in _0x31ec0c){
this['soundList'][_0xa12252]=_0xa12252;
var _0x40e6e0=_0x31ec0c[_0xa12252]['path'],_0x2557a1=_0x40e6e0+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x40e6e0=_0x40e6e0+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x23571a=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x23571a=_0x2557a1:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x23571a=_0x40e6e0);
if(_0x23571a){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x23571a=_0x40e6e0):(_0x31ec0c=navigator['userAgent']['toLowerCase'](),-0x1!=_0x31ec0c['indexOf']('safari')&&-0x1>=_0x31ec0c['indexOf']('chrome')&&(_0x23571a=_0x40e6e0));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x23571a;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x23571a;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x478721=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x478721,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x478721,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x403553,_0x4fca10){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x4fca10&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x2c20b6='start',_0x953627='stop',_0x5f4ad3=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5f4ad3['start']&&(_0x2c20b6='noteOn');
this['webaudio']['compatibility']['start']=_0x2c20b6;
'function'!==typeof _0x5f4ad3['stop']&&(_0x953627='noteOff');
this['webaudio']['compatibility']['stop']=_0x953627;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x32f354){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x403553||isNaN(_0x403553))_0x403553=0x0,this['pausedTime']&&(_0x403553=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x403553,this['webaudio']['buffer']['duration']-_0x403553),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x403553));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x403553);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x4878d5=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x403553)&&(_0x403553=0x0,this['pausedTime']&&(_0x403553=this['pausedTime'])),_0x2c20b6=this['_duration']-_0x403553,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x31829a=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x31829a;

}this['play']();

}['bind'](this),0x3e8*_0x2c20b6+this['playDelay']),0x4===_0x4878d5['readyState']||!_0x4878d5['readyState']&&navigator['isCocoonJS'])_0x4878d5['readyState']=0x4,_0x4878d5['currentTime']=_0x403553,_0x4878d5['muted']=this['muteFlag']||_0x4878d5['muted'],_0x4878d5['volume']=this['_volume'],setTimeout(function(){
_0x4878d5['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x290c9e=function(){
typeof('function'==this['play'])&&(this['play'](),_0x4878d5['removeEventListener']('canplaythrough',_0x290c9e,!0x1));

}['bind'](this);
_0x4878d5['addEventListener']('canplaythrough',_0x290c9e,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x17982d=this['audio'];
0x4==_0x17982d['readyState']&&(this['pausedTime']=_0x17982d['currentTime'],_0x17982d['currentTime']=0x0,_0x17982d['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x5df839){
if(isNaN(_0x5df839)||null==_0x5df839)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x5df839,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2c9163){
this['parent'](_0x2c9163);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x50f648){
this['parent'](_0x50f648);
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
'path':'media/audio/sfx/click'
},'glove':{
'path':'media/audio/sfx/glove'
},'beep':{
'path':'media/audio/sfx/beep'
},'whistle':{
'path':'media/audio/sfx/whistle'
},'throw':{
'path':'media/audio/sfx/throw'
},'aww':{
'path':'media/audio/sfx/aww'
},'cheer':{
'path':'media/audio/sfx/cheer'
},'gameover':{
'path':'media/audio/sfx/gameover'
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

},'muteSFX':function(_0x5acd9a){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x5acd9a);

},'muteBGM':function(_0x572f32){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x572f32);

},'unmuteSFX':function(_0x5b573b){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x5b573b);

},'unmuteBGM':function(_0x45d87b){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x45d87b);

},'muteAll':function(_0x227d6f){
this['muteSFX'](_0x227d6f);
this['muteBGM'](_0x227d6f);

},'unmuteAll':function(_0x2d21e5){
this['unlockWebAudio']();
this['unmuteSFX'](_0x2d21e5);
this['unmuteBGM'](_0x2d21e5);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0xfc09aa;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x32fd6e=this['bgmPlayer']['jukeboxPlayer'];
if(_0x32fd6e){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0xfc09aa=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x4af94f=0.1;
ig['ua']['mobile']&&(_0x4af94f=0.115,ig['ua']['android']&&(_0x4af94f=0.45,_0xfc09aa&&(_0x4af94f=0.3)));
_0x32fd6e['settings']['spritemap']['music']&&(_0xfc09aa=_0x32fd6e['settings']['spritemap']['music']['end']-_0x4af94f,_0x32fd6e['getCurrentTime']()>=_0xfc09aa&&(_0xfc09aa=_0x32fd6e['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x32fd6e['play'](_0xfc09aa,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4af94f)):_0x32fd6e['setCurrentTime'](_0xfc09aa)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0xfc09aa=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x4af94f=0.1,ig['ua']['mobile']&&(_0x4af94f=0.115,ig['ua']['android']&&(_0x4af94f=0.45,_0xfc09aa&&(_0x4af94f=0.3))),_0x32fd6e=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x32fd6e=0.05),ig['music']['currentTrack']&&(_0xfc09aa=ig['music']['currentTrack']['duration']-_0x4af94f,ig['music']['currentTrack']['currentTime']>=_0xfc09aa&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x32fd6e,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4af94f)):ig['music']['currentTrack']['currentTime']=_0x32fd6e)));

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
var _0x693659=null;
this['browserPrefixes']['forEach'](function(_0x13672a){
if(this['getHiddenPropertyName'](_0x13672a)in document)return _0x693659=_0x13672a;

}['bind'](this));
return _0x693659;

},'getHiddenPropertyName':function(_0x3c5ca1){
return _0x3c5ca1?_0x3c5ca1+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x3db4fa){
return(_0x3db4fa?_0x3db4fa:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x5e2a5b){
return _0x5e2a5b?_0x5e2a5b+'VisibilityState':'visibilityState';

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

},'focus':function(_0xba1b5c){
window['focus']&&_0xba1b5c&&window['focus']();

},'handleDelayedEvent':function(_0x26978f){
if(!this['hasView']()||'pause'===_0x26978f['type']||'pageHide'===_0x26978f['type']||'blur'===_0x26978f['type']||'focusout'===_0x26978f['type']){
if('blur'===_0x26978f['type']||'focusout'===_0x26978f['type']){
if(_0x26978f['srcElement']&&'text'===_0x26978f['srcElement']['type'])return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x26978f);

}if('focus'===_0x26978f['type']||'focusin'===_0x26978f['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x26978f);

},'startDelayedEventHandler':function(_0x2ffb50){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x228ed9){
this['handleDelayedEvent'](_0x228ed9);

}['bind'](this,_0x2ffb50),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2ffb50):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x2551a){
this['handleDelayedEvent'](_0x2551a);

}['bind'](this,_0x2ffb50),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x2ffb50):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x68a72){
this['handleDelayedEvent'](_0x68a72);

}['bind'](this,_0x2ffb50),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x2ffb50);

},'onChange':function(_0x438375){
this['startDelayedEventHandler'](_0x438375);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'isExists':!0x0,'tapToStartDivId':'tap-to-start','resources':[new ig['Image']('media/graphics/sprites/ingame.png'),new ig['Image']('media/graphics/backgrounds/bg.png'),new ig['Image']('media/graphics/backgrounds/grass.png'),new ig['Image']('media/graphics/backgrounds/stadium.png')],'loadAssets':[{
'type':'json','name':'ingame'
}],'_unloadedAtlas':[],'init':function(_0x5078fd,_0x4a5873){
for(var _0x313862=0x0;
_0x313862<this['loadAssets']['length'];
_0x313862++){
var _0x242bb3=this['loadAssets'][_0x313862];
_0x242bb3['loaded']=!0x1;
this['_unloadedAtlas']['push'](_0x242bb3);

}this['parent'](_0x5078fd,_0x4a5873);
ig['apiHandler']['run']('MJSPreroll');

},'load':function(){
ig['system']['clear']('#000');
if(!this['resources']['length']&&!this['loadAssets']['length'])this['end']();
else{
!this['resources']['length']&&this['loadAssets']['length']&&(this['readPackerPathMap'](),this['loadingAssets']());
for(var _0x4774ba=0x0;
_0x4774ba<this['resources']['length'];
_0x4774ba++)this['loadResource'](this['resources'][_0x4774ba]);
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

},'tapToStartDiv':function(_0x2a98e2){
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

}catch(_0x260d44){
console['log'](_0x260d44);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x2a98e2&&_0x2a98e2();

});

}
},'_loadCallback':function(_0x2c40cf,_0xc22882){
if(_0xc22882)ig['packer']?0x0==Object['keys'](ig['packer']['pathMap'])['length']&&this['storeImgPathFromResources'](_0x2c40cf):this['storeImgPathFromResources'](_0x2c40cf),this['_unloaded']['erase'](_0x2c40cf);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x2c40cf;
this['status']=0x1-(this['_unloaded']['length']+this['_unloadedAtlas']['length'])/(this['resources']['length']+this['loadAssets']['length']);
0x0==this['_unloaded']['length']&&(this['readPackerPathMap'](),this['loadAssets']['length']?this['loadingAssets']():setTimeout(this['end']['bind'](this),0xfa));

},'storeImgPathFromResources':function(_0x2dfd72){
for(var _0xefa099=_0x2dfd72['split']('.'),_0x1dd4bb='',_0x5816a5=0x0;
_0x5816a5<_0xefa099['length']-0x1;
_0x5816a5++)_0x1dd4bb+=_0xefa099[_0x5816a5];
_0x1dd4bb=_0x1dd4bb['split']('/');
_0x1dd4bb=_0x1dd4bb[_0x1dd4bb['length']-0x1];
imgCache[_0x1dd4bb]?imgCache[_0x1dd4bb]['path']['img']=_0x2dfd72:(imgCache[_0x1dd4bb]={
'path':{
'img':'','json':''
}
},_0x5816a5=_0xefa099[_0xefa099['length']-0x1],'png'==_0x5816a5||'PNG'==_0x5816a5||'jpg'==_0x5816a5||'JPG'==_0x5816a5?imgCache[_0x1dd4bb]['path']['img']=_0x2dfd72:imgCache[_0x1dd4bb]['path'][_0xefa099[_0xefa099['length']-0x1]]=_0x2dfd72);

},'readPackerPathMap':function(){
if(ig['packer']&&Object['keys'](ig['packer']['pathMap'])['length'])for(var _0x2039b8 in ig['packer']['pathMap'])this['storeImgPathFromResources'](_0x2039b8);

},'loadingAssets':function(){
for(var _0x415253=0x0;
_0x415253<this['loadAssets']['length'];
_0x415253++){
var _0x1881ea=this['loadAssets'][_0x415253],_0xf99796=null;
'image'==_0x1881ea['type']?_0xf99796=this['imgLoaded']['bind'](this):'json'==_0x1881ea['type']&&(_0x1881ea['path']='',_0xf99796=this['jsonLoaded']['bind'](this));
ig['Asset'][_0x1881ea['type']](_0x1881ea['name'],_0x1881ea['path'],_0xf99796);
console['log'](_0x1881ea['type']);

}this['loadAssets']['length']||this['end']();

},'jsonLoaded':function(_0x162a1c,_0x5081cd){
if(_0x162a1c){
for(var _0x570f0b=0x0;
_0x570f0b<this['_unloadedAtlas']['length'];
_0x570f0b++)_0x162a1c=this['_unloadedAtlas'][_0x570f0b],_0x162a1c['name']==_0x5081cd&&(this['_unloadedAtlas'][_0x570f0b]['loaded']=!0x0);
console['log']('Json\x20Loaded');

}else throw'Failed\x20to\x20load\x20atlas:\x20'+_0x5081cd;
this['checkUnloadedAtlas']();

},'imgLoaded':function(_0x2829c6,_0x3aae73){
if(_0x3aae73)for(var _0x1e4dd1=0x0;
_0x1e4dd1<this['_unloadedAtlas']['length'];
_0x1e4dd1++)this['_unloadedAtlas'][_0x1e4dd1]['path']==_0x2829c6&&(this['_unloadedAtlas'][_0x1e4dd1]['loaded']=!0x0);
else throw'Failed\x20to\x20load\x20image:\x20'+_0x2829c6;
this['checkUnloadedAtlas']();

},'checkUnloadedAtlas':function(){
for(var _0x5179be=0x0,_0x3eee33=0x0;
_0x3eee33<this['_unloadedAtlas']['length'];
_0x3eee33++)this['_unloadedAtlas'][_0x3eee33]['loaded']&&_0x5179be++;
this['status']=0x1-(this['_unloaded']['length']+(this['_unloadedAtlas']['length']-_0x5179be))/(this['resources']['length']+this['loadAssets']['length']);
_0x5179be==this['loadAssets']['length']&&setTimeout(this['end']['bind'](this),0xfa);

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
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x623e34=ig['system']['width'],_0xce883e=ig['system']['height'],_0x14aef4=_0x623e34/0x2,_0x3dd4db=_0xce883e/0x2,_0x24020e=ig['system']['context'];
_0x24020e['save']();
var _0x1816b2=imgCache['bg'];
if(_0x1816b2){
var _0x1816b2=ig['Image']['cache'][_0x1816b2['path']['img']],_0x623e34=_0x623e34/_0x1816b2['width'],_0x1feb79=_0xce883e/_0x1816b2['height'],_0x4edf95=_0x1feb79;
_0x623e34>_0x1feb79&&(_0x4edf95=_0x623e34);
_0x24020e['save']();
_0x24020e['translate'](ig['system']['getDrawPos'](_0x14aef4),ig['system']['getDrawPos'](_0x3dd4db));
_0x24020e['scale'](_0x4edf95,_0x4edf95);
_0x1816b2['draw'](-_0x1816b2['width']/0x2,-_0x1816b2['height']/0x2);
_0x24020e['restore']();
if((_0x3dd4db=imgCache['ingame'])&&jsonCache['ingame'])_0x3dd4db=ig['Image']['cache'][_0x3dd4db['path']['img']],_0x1816b2=ig['CallAsset']['searchSpriteData']('ingame','ingame/title'),_0x3dd4db['draw'](_0x14aef4-_0x1816b2['frame']['w']/0x2,0.12*_0xce883e,_0x1816b2['frame']['x'],_0x1816b2['frame']['y'],_0x1816b2['frame']['w'],_0x1816b2['frame']['h']),_0x1816b2=ig['CallAsset']['searchSpriteData']('ingame','ingame/loading-bg'),_0xce883e*=0.8,_0x3dd4db['draw'](_0x14aef4-_0x1816b2['frame']['w']/0x2,_0xce883e,_0x1816b2['frame']['x'],_0x1816b2['frame']['y'],_0x1816b2['frame']['w'],_0x1816b2['frame']['h']),_0x623e34=ig['CallAsset']['searchSpriteData']('ingame','ingame/loading-bar'),_0x3dd4db['draw'](_0x14aef4-_0x623e34['frame']['w']/0x2,_0xce883e+_0x1816b2['frame']['h']/0x2-_0x623e34['frame']['h']/0x2,_0x623e34['frame']['x'],_0x623e34['frame']['y'],_0x623e34['frame']['w']*this['_drawStatus'],_0x623e34['frame']['h']),_0x3dd4db=_STRINGS['Splash']['Loading'],_0x24020e['font']='35px\x20'+fonts['font2'],_0x24020e['fillStyle']='black',_0x24020e['textAlign']='center',_0x24020e['fillText'](_0x3dd4db,_0x14aef4,_0xce883e-0x7-0xa),_0x24020e['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2f53d2){
for(var _0x2fb52f=0x0;
_0x2fb52f<this['length'];
++_0x2fb52f)if(this[_0x2fb52f]===_0x2f53d2)return _0x2fb52f;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x24d752=[],_0x116f27=0x0;
_0x116f27<this['tweens']['length'];
_0x116f27++)this['tweens'][_0x116f27]['update'](),this['tweens'][_0x116f27]['complete']||_0x24d752['push'](this['tweens'][_0x116f27]);
this['tweens']=_0x24d752;

}
};
ig['Entity']['prototype']['tween']=function(_0x3dae60,_0x44a6a5,_0x12140a){
_0x3dae60=new ig['Tween'](this,_0x3dae60,_0x44a6a5,_0x12140a);
this['tweens']['push'](_0x3dae60);
return _0x3dae60;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x18c47a=0x0;
_0x18c47a<this['tweens']['length'];
_0x18c47a++)this['tweens'][_0x18c47a]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x4dc461=0x0;
_0x4dc461<this['tweens']['length'];
_0x4dc461++)this['tweens'][_0x4dc461]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x5baf51){
for(var _0x54476d=0x0;
_0x54476d<this['tweens']['length'];
_0x54476d++)this['tweens'][_0x54476d]['stop'](_0x5baf51);

};
ig['Tween']=function(_0x230eec,_0x284cb9,_0x385b9f,_0x5bf939){
var _0xe10ce8={

},_0x2daedc={

},_0x286e79={

},_0x4fcde5=0x0,_0x128f32=!0x1,_0xf3fcac=!0x1,_0x1086f9=!0x1;
this['duration']=_0x385b9f;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x5bf939);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x536630){
_0x1086f9=_0x536630;

};
this['initEnd']=function(_0x32cd49,_0x2df793,_0xf77e8c){
if('object'!==typeof _0x2df793[_0x32cd49])_0xf77e8c[_0x32cd49]=_0x2df793[_0x32cd49];
else for(subprop in _0x2df793[_0x32cd49])_0xf77e8c[_0x32cd49]||(_0xf77e8c[_0x32cd49]={

}),this['initEnd'](subprop,_0x2df793[_0x32cd49],_0xf77e8c[_0x32cd49]);

};
this['initStart']=function(_0x16a8fb,_0x56a283,_0x94c13a,_0x2363ab){
if('object'!==typeof _0x94c13a[_0x16a8fb])'undefined'!==typeof _0x56a283[_0x16a8fb]&&(_0x2363ab[_0x16a8fb]=_0x94c13a[_0x16a8fb]);
else for(subprop in _0x94c13a[_0x16a8fb])_0x2363ab[_0x16a8fb]||(_0x2363ab[_0x16a8fb]={

}),'undefined'!==typeof _0x56a283[_0x16a8fb]&&this['initStart'](subprop,_0x56a283[_0x16a8fb],_0x94c13a[_0x16a8fb],_0x2363ab[_0x16a8fb]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x4fcde5=0x0;
-0x1==_0x230eec['tweens']['indexOf'](this)&&_0x230eec['tweens']['push'](this);
_0xf3fcac=!0x0;
_0x128f32=new ig['Timer']();
for(var _0x4e310a in _0x284cb9)this['initEnd'](_0x4e310a,_0x284cb9,_0x2daedc);
for(_0x4e310a in _0x2daedc)this['initStart'](_0x4e310a,_0x2daedc,_0x230eec,_0xe10ce8),this['initDelta'](_0x4e310a,_0x286e79,_0x230eec,_0x2daedc);

};
this['initDelta']=function(_0x46916f,_0x1172d8,_0xe4eab2,_0x3fe534){
if('object'!==typeof _0x3fe534[_0x46916f])_0x1172d8[_0x46916f]=_0x3fe534[_0x46916f]-_0xe4eab2[_0x46916f];
else for(subprop in _0x3fe534[_0x46916f])_0x1172d8[_0x46916f]||(_0x1172d8[_0x46916f]={

}),this['initDelta'](subprop,_0x1172d8[_0x46916f],_0xe4eab2[_0x46916f],_0x3fe534[_0x46916f]);

};
this['propUpdate']=function(_0x41b2db,_0x53bd48,_0x368d62,_0x190792,_0x2f50e7){
if('object'!==typeof _0x368d62[_0x41b2db])_0x53bd48[_0x41b2db]='undefined'!=typeof _0x368d62[_0x41b2db]?_0x368d62[_0x41b2db]+_0x190792[_0x41b2db]*_0x2f50e7:_0x53bd48[_0x41b2db];
else for(subprop in _0x368d62[_0x41b2db])this['propUpdate'](subprop,_0x53bd48[_0x41b2db],_0x368d62[_0x41b2db],_0x190792[_0x41b2db],_0x2f50e7);

};
this['propSet']=function(_0x2c1672,_0x181ad8,_0xc9ce20){
if('object'!==typeof _0x181ad8[_0x2c1672])_0xc9ce20[_0x2c1672]=_0x181ad8[_0x2c1672];
else for(subprop in _0x181ad8[_0x2c1672])_0xc9ce20[_0x2c1672]||(_0xc9ce20[_0x2c1672]={

}),this['propSet'](subprop,_0x181ad8[_0x2c1672],_0xc9ce20[_0x2c1672]);

};
this['update']=function(){
if(!_0xf3fcac)return!0x1;
if(this['delay']){
if(_0x128f32['delta']()<this['delay'])return;
this['delay']=0x0;
_0x128f32['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x480943=(_0x128f32['delta']()+_0x4fcde5)/this['duration'],_0x480943=0x1<_0x480943?0x1:_0x480943,_0x249422=this['easing'](_0x480943);
for(property in _0x286e79)this['propUpdate'](property,_0x230eec,_0xe10ce8,_0x286e79,_0x249422);
if(0x1<=_0x480943){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x1086f9&&_0x1086f9['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0xe10ce8)this['propSet'](property,_0xe10ce8,_0x230eec);
_0x4fcde5=0x0;
_0x128f32['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x480943={

};
_0x249422={

};
ig['merge'](_0x480943,_0x2daedc);
ig['merge'](_0x249422,_0xe10ce8);
ig['merge'](_0xe10ce8,_0x480943);
ig['merge'](_0x2daedc,_0x249422);
for(property in _0x2daedc)this['initDelta'](property,_0x286e79,_0x230eec,_0x2daedc);
_0x4fcde5=0x0;
_0x128f32['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x128f32&&_0x128f32['delta']&&(_0x4fcde5+=_0x128f32['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x128f32&&_0x128f32['reset']&&_0x128f32['reset']();

};
this['stop']=function(_0x455941){
_0x455941&&(this['loop']=this['complete']=this['paused']=!0x1,_0x4fcde5+=_0x385b9f,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x55a70b){
return _0x55a70b;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x2899ed){
return _0x2899ed*_0x2899ed;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x4ffc28){
return-_0x4ffc28*(_0x4ffc28-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x5c4ff2){
return 0x1>(_0x5c4ff2*=0x2)?0.5*_0x5c4ff2*_0x5c4ff2:-0.5*(--_0x5c4ff2*(_0x5c4ff2-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x57c983){
return _0x57c983*_0x57c983*_0x57c983;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x272894){
return--_0x272894*_0x272894*_0x272894+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x2a1eaf){
return 0x1>(_0x2a1eaf*=0x2)?0.5*_0x2a1eaf*_0x2a1eaf*_0x2a1eaf:0.5*((_0x2a1eaf-=0x2)*_0x2a1eaf*_0x2a1eaf+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2cd5b5){
return _0x2cd5b5*_0x2cd5b5*_0x2cd5b5*_0x2cd5b5;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x59919e){
return-(--_0x59919e*_0x59919e*_0x59919e*_0x59919e-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5be254){
return 0x1>(_0x5be254*=0x2)?0.5*_0x5be254*_0x5be254*_0x5be254*_0x5be254:-0.5*((_0x5be254-=0x2)*_0x5be254*_0x5be254*_0x5be254-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4db287){
return _0x4db287*_0x4db287*_0x4db287*_0x4db287*_0x4db287;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x479339){
return(_0x479339-=0x1)*_0x479339*_0x479339*_0x479339*_0x479339+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x33dd71){
return 0x1>(_0x33dd71*=0x2)?0.5*_0x33dd71*_0x33dd71*_0x33dd71*_0x33dd71*_0x33dd71:0.5*((_0x33dd71-=0x2)*_0x33dd71*_0x33dd71*_0x33dd71*_0x33dd71+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0xf4642d){
return-Math['cos'](_0xf4642d*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x58272c){
return Math['sin'](_0x58272c*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x279cb6){
return-0.5*(Math['cos'](Math['PI']*_0x279cb6)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x68c2ce){
return 0x0==_0x68c2ce?0x0:Math['pow'](0x2,0xa*(_0x68c2ce-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x4c9408){
return 0x1==_0x4c9408?0x1:-Math['pow'](0x2,-0xa*_0x4c9408)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x2d7e2c){
return 0x0==_0x2d7e2c?0x0:0x1==_0x2d7e2c?0x1:0x1>(_0x2d7e2c*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2d7e2c-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2d7e2c-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x4ebef2){
return-(Math['sqrt'](0x1-_0x4ebef2*_0x4ebef2)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x13e938){
return Math['sqrt'](0x1- --_0x13e938*_0x13e938);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x17e55e){
return 0x1>(_0x17e55e/=0.5)?-0.5*(Math['sqrt'](0x1-_0x17e55e*_0x17e55e)-0x1):0.5*(Math['sqrt'](0x1-(_0x17e55e-=0x2)*_0x17e55e)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x5e50c1){
var _0x1d2455,_0x51ec18=0.1,_0x2f4f61=0.4;
if(0x0==_0x5e50c1)return 0x0;
if(0x1==_0x5e50c1)return 0x1;
_0x2f4f61||(_0x2f4f61=0.3);
!_0x51ec18||0x1>_0x51ec18?(_0x51ec18=0x1,_0x1d2455=_0x2f4f61/0x4):_0x1d2455=_0x2f4f61/(0x2*Math['PI'])*Math['asin'](0x1/_0x51ec18);
return-(_0x51ec18*Math['pow'](0x2,0xa*(_0x5e50c1-=0x1))*Math['sin'](0x2*(_0x5e50c1-_0x1d2455)*Math['PI']/_0x2f4f61));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x24a430){
var _0x5d9d27,_0x86f2af=0.1,_0x45402a=0.4;
if(0x0==_0x24a430)return 0x0;
if(0x1==_0x24a430)return 0x1;
_0x45402a||(_0x45402a=0.3);
!_0x86f2af||0x1>_0x86f2af?(_0x86f2af=0x1,_0x5d9d27=_0x45402a/0x4):_0x5d9d27=_0x45402a/(0x2*Math['PI'])*Math['asin'](0x1/_0x86f2af);
return _0x86f2af*Math['pow'](0x2,-0xa*_0x24a430)*Math['sin'](0x2*(_0x24a430-_0x5d9d27)*Math['PI']/_0x45402a)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x33f0be){
var _0x192fe8,_0x46f219=0.1,_0x52c750=0.4;
if(0x0==_0x33f0be)return 0x0;
if(0x1==_0x33f0be)return 0x1;
_0x52c750||(_0x52c750=0.3);
!_0x46f219||0x1>_0x46f219?(_0x46f219=0x1,_0x192fe8=_0x52c750/0x4):_0x192fe8=_0x52c750/(0x2*Math['PI'])*Math['asin'](0x1/_0x46f219);
return 0x1>(_0x33f0be*=0x2)?-0.5*_0x46f219*Math['pow'](0x2,0xa*(_0x33f0be-=0x1))*Math['sin'](0x2*(_0x33f0be-_0x192fe8)*Math['PI']/_0x52c750):0.5*_0x46f219*Math['pow'](0x2,-0xa*(_0x33f0be-=0x1))*Math['sin'](0x2*(_0x33f0be-_0x192fe8)*Math['PI']/_0x52c750)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x52add4){
return _0x52add4*_0x52add4*(2.70158*_0x52add4-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x4decd5){
return(_0x4decd5-=0x1)*_0x4decd5*(2.70158*_0x4decd5+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x14af83){
return 0x1>(_0x14af83*=0x2)?0.5*_0x14af83*_0x14af83*(3.5949095*_0x14af83-2.5949095):0.5*((_0x14af83-=0x2)*_0x14af83*(3.5949095*_0x14af83+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2c4781){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2c4781);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x21c0dc){
return(_0x21c0dc/=0x1)<0x1/2.75?7.5625*_0x21c0dc*_0x21c0dc:_0x21c0dc<0x2/2.75?7.5625*(_0x21c0dc-=1.5/2.75)*_0x21c0dc+0.75:_0x21c0dc<2.5/2.75?7.5625*(_0x21c0dc-=2.25/2.75)*_0x21c0dc+0.9375:7.5625*(_0x21c0dc-=2.625/2.75)*_0x21c0dc+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x27679c){
return 0.5>_0x27679c?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x27679c):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x27679c-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x4581b2,_0x462a4b){
var _0x1ef305=_0x4581b2['length']-0x1,_0x2e704f=_0x1ef305*_0x462a4b,_0x3e45d5=Math['floor'](_0x2e704f),_0x1c1d22=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x462a4b?_0x1c1d22(_0x4581b2[0x0],_0x4581b2[0x1],_0x2e704f):0x1<_0x462a4b?_0x1c1d22(_0x4581b2[_0x1ef305],_0x4581b2[_0x1ef305-0x1],_0x1ef305-_0x2e704f):_0x1c1d22(_0x4581b2[_0x3e45d5],_0x4581b2[_0x3e45d5+0x1>_0x1ef305?_0x1ef305:_0x3e45d5+0x1],_0x2e704f-_0x3e45d5);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x94446){
this['standing']=!0x1;
_0x94446['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x94446['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x94446['collision']['slope']){
var _0x1ba92d=_0x94446['collision']['slope'];
if(0x0<this['bounciness']){
var _0x2156bf=this['vel']['x']*_0x1ba92d['nx']+this['vel']['y']*_0x1ba92d['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x1ba92d['nx']*_0x2156bf)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x1ba92d['ny']*_0x2156bf)*this['bounciness'];

}else _0x2156bf=(this['vel']['x']*_0x1ba92d['x']+this['vel']['y']*_0x1ba92d['y'])/(_0x1ba92d['x']*_0x1ba92d['x']+_0x1ba92d['y']*_0x1ba92d['y']),this['vel']['x']=_0x1ba92d['x']*_0x2156bf,this['vel']['y']=_0x1ba92d['y']*_0x2156bf,_0x1ba92d=Math['atan2'](_0x1ba92d['x'],_0x1ba92d['y']),_0x1ba92d>this['slopeStanding']['min']&&_0x1ba92d<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x94446['pos']['x'];
this['pos']['y']=_0x94446['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x463c5c){
for(var _0x37fe4d=0x0;
_0x37fe4d<this['length'];
++_0x37fe4d)if(this[_0x37fe4d]===_0x463c5c)return _0x37fe4d;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x412408){
this['_tweens']['push'](_0x412408);

},'remove':function(_0x3fed93){
_0x3fed93=this['_tweens']['indexOf'](_0x3fed93);
-0x1!==_0x3fed93&&this['_tweens']['splice'](_0x3fed93,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0xbe0fb1=0x0,_0x5b8437=null;
_0xbe0fb1<this['_tweens']['length'];
)_0x5b8437=this['_tweens'][_0xbe0fb1],_0x5b8437['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x5b8437),_0x5b8437['pause']()),_0xbe0fb1++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x589164=0x0;
_0x589164<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x589164]['resume'](),_0x589164++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x428a9b,_0x31cfc5){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x461e01=0x0;
for(_0x428a9b=void 0x0!==_0x428a9b?_0x428a9b:ig['game']['tweens']['now']();
_0x461e01<this['_tweens']['length'];
)this['_tweens'][_0x461e01]['update'](_0x428a9b)||_0x31cfc5?_0x461e01++:this['_tweens']['splice'](_0x461e01,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x46e405){
this['_object']=_0x46e405;

},'to':function(_0x160526,_0x3ef5a2){
this['_valuesEnd']=_0x160526;
void 0x0!==_0x3ef5a2&&(this['_duration']=_0x3ef5a2);
return this;

},'start':function(_0x3ca444){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x3ca444?_0x3ca444:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x42d3cc in this['_valuesEnd']){
if(this['_valuesEnd'][_0x42d3cc]instanceof Array){
if(0x0===this['_valuesEnd'][_0x42d3cc]['length'])continue;
this['_valuesEnd'][_0x42d3cc]=[this['_object'][_0x42d3cc]]['concat'](this['_valuesEnd'][_0x42d3cc]);

}void 0x0!==this['_object'][_0x42d3cc]&&(this['_valuesStart'][_0x42d3cc]=this['_object'][_0x42d3cc],!0x1===this['_valuesStart'][_0x42d3cc]instanceof Array&&(this['_valuesStart'][_0x42d3cc]*=0x1),this['_valuesStartRepeat'][_0x42d3cc]=this['_valuesStart'][_0x42d3cc]||0x0);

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
var _0x3e1586=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x3e1586;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x258e17=0x0,_0x1a9c9b=this['_chainedTweens']['length'];
_0x258e17<_0x1a9c9b;
_0x258e17++)this['_chainedTweens'][_0x258e17]['stop']();

},'delay':function(_0x11e7aa){
this['_delayTime']=_0x11e7aa;
return this;

},'repeat':function(_0x560012){
this['_repeat']=_0x560012;
return this;

},'repeatDelay':function(_0x4c67b5){
this['_repeatDelayTime']=_0x4c67b5;
return this;

},'yoyo':function(_0x92f504){
this['_yoyo']=_0x92f504;
return this;

},'easing':function(_0x24e94f){
this['_easingFunction']=_0x24e94f;
return this;

},'interpolation':function(_0x4268d4){
this['_interpolationFunction']=_0x4268d4;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x5e9db1){
this['_onStartCallback']=_0x5e9db1;
return this;

},'onUpdate':function(_0x25550f){
this['_onUpdateCallback']=_0x25550f;
return this;

},'onComplete':function(_0x4818c5){
this['_onCompleteCallback']=_0x4818c5;
return this;

},'onStop':function(_0x33c0e4){
this['_onStopCallback']=_0x33c0e4;
return this;

},'onPause':function(_0x519941){
this['_onPauseCallback']=_0x519941;
return this;

},'onResume':function(_0x56425d){
this['_onResumeCallback']=_0x56425d;
return this;

},'update':function(_0x2d2f5){
var _0x48411c,_0xd53d33,_0x11faab;
if(_0x2d2f5<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0xd53d33=(_0x2d2f5-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0xd53d33=0x1<_0xd53d33?0x1:_0xd53d33;
_0x11faab=this['_easingFunction'](_0xd53d33);
for(_0x48411c in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x48411c]){
var _0x48d124=this['_valuesStart'][_0x48411c]||0x0,_0xbe3c4=this['_valuesEnd'][_0x48411c];
_0xbe3c4 instanceof Array?this['_object'][_0x48411c]=this['_interpolationFunction'](_0xbe3c4,_0x11faab):('string'===typeof _0xbe3c4&&(_0xbe3c4='+'===_0xbe3c4['charAt'](0x0)||'-'===_0xbe3c4['charAt'](0x0)?_0x48d124+parseFloat(_0xbe3c4):parseFloat(_0xbe3c4)),'number'===typeof _0xbe3c4&&(this['_object'][_0x48411c]=_0x48d124+(_0xbe3c4-_0x48d124)*_0x11faab));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x11faab);
if(0x1===_0xd53d33)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x48411c in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x48411c]&&(this['_valuesStartRepeat'][_0x48411c]=_valuesStartRepeat[_0x48411c]+parseFloat(_valuesEnd[_0x48411c])),this['_yoyo']&&(_0xd53d33=this['_valuesStartRepeat'][_0x48411c],this['_valuesStartRepeat'][_0x48411c]=this['_valuesEnd'][_0x48411c],this['_valuesEnd'][_0x48411c]=_0xd53d33),this['_valuesStart'][_0x48411c]=this['_valuesStartRepeat'][_0x48411c];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x2d2f5+this['_repeatDelayTime']:_0x2d2f5+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x2d2f5=0x0;
for(_0x48411c=this['_chainedTweens']['length'];
_0x2d2f5<_0x48411c;
_0x2d2f5++)this['_chainedTweens'][_0x2d2f5]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x3d35f4=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x48afb6,_0x9092ba){
var _0x49dcf6=_0x48afb6['length']-0x1,_0xe5b057=_0x49dcf6*_0x9092ba,_0x22007f=Math['floor'](_0xe5b057),_0x5ca32a=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x9092ba?_0x5ca32a(_0x48afb6[0x0],_0x48afb6[0x1],_0xe5b057):0x1<_0x9092ba?_0x5ca32a(_0x48afb6[_0x49dcf6],_0x48afb6[_0x49dcf6-0x1],_0x49dcf6-_0xe5b057):_0x5ca32a(_0x48afb6[_0x22007f],_0x48afb6[_0x22007f+0x1>_0x49dcf6?_0x49dcf6:_0x22007f+0x1],_0xe5b057-_0x22007f);

},'Bezier':function(_0x3188d6,_0x5c5f68){
for(var _0x44dc93=0x0,_0x1f6b75=_0x3188d6['length']-0x1,_0x8f9618=Math['pow'],_0x341eef=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x80f1d8=0x0;
_0x80f1d8<=_0x1f6b75;
_0x80f1d8++)_0x44dc93+=_0x8f9618(0x1-_0x5c5f68,_0x1f6b75-_0x80f1d8)*_0x8f9618(_0x5c5f68,_0x80f1d8)*_0x3188d6[_0x80f1d8]*_0x341eef(_0x1f6b75,_0x80f1d8);
return _0x44dc93;

},'CatmullRom':function(_0x121e3d,_0x450470){
var _0x50ad17=_0x121e3d['length']-0x1,_0x302652=_0x50ad17*_0x450470,_0x23e19c=Math['floor'](_0x302652),_0x2946a1=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x121e3d[0x0]===_0x121e3d[_0x50ad17]?(0x0>_0x450470&&(_0x23e19c=Math['floor'](_0x302652=_0x50ad17*(0x1+_0x450470))),_0x2946a1(_0x121e3d[(_0x23e19c-0x1+_0x50ad17)%_0x50ad17],_0x121e3d[_0x23e19c],_0x121e3d[(_0x23e19c+0x1)%_0x50ad17],_0x121e3d[(_0x23e19c+0x2)%_0x50ad17],_0x302652-_0x23e19c)):0x0>_0x450470?_0x121e3d[0x0]-(_0x2946a1(_0x121e3d[0x0],_0x121e3d[0x0],_0x121e3d[0x1],_0x121e3d[0x1],-_0x302652)-_0x121e3d[0x0]):0x1<_0x450470?_0x121e3d[_0x50ad17]-(_0x2946a1(_0x121e3d[_0x50ad17],_0x121e3d[_0x50ad17],_0x121e3d[_0x50ad17-0x1],_0x121e3d[_0x50ad17-0x1],_0x302652-_0x50ad17)-_0x121e3d[_0x50ad17]):_0x2946a1(_0x121e3d[_0x23e19c?_0x23e19c-0x1:0x0],_0x121e3d[_0x23e19c],_0x121e3d[_0x50ad17<_0x23e19c+0x1?_0x50ad17:_0x23e19c+0x1],_0x121e3d[_0x50ad17<_0x23e19c+0x2?_0x50ad17:_0x23e19c+0x2],_0x302652-_0x23e19c);

},'Utils':{
'Linear':function(_0x21c2a6,_0x5f5071,_0x3e7058){
return(_0x5f5071-_0x21c2a6)*_0x3e7058+_0x21c2a6;

},'Bernstein':function(_0x4c0591,_0x37b2ec){
var _0x58daf5=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x58daf5(_0x4c0591)/_0x58daf5(_0x37b2ec)/_0x58daf5(_0x4c0591-_0x37b2ec);

},'Factorial':function(_0x1e8477){
var _0x50f5f3=0x1;
if(_0x3d35f4[_0x1e8477])return _0x3d35f4[_0x1e8477];
for(var _0x52c34e=_0x1e8477;
0x1<_0x52c34e;
_0x52c34e--)_0x50f5f3*=_0x52c34e;
return _0x3d35f4[_0x1e8477]=_0x50f5f3;

},'CatmullRom':function(_0x1d6045,_0x57861c,_0x52c304,_0x5ec50f,_0x5192e4){
_0x1d6045=0.5*(_0x52c304-_0x1d6045);
_0x5ec50f=0.5*(_0x5ec50f-_0x57861c);
var _0x362bd2=_0x5192e4*_0x5192e4;
return(0x2*_0x57861c-0x2*_0x52c304+_0x1d6045+_0x5ec50f)*_0x5192e4*_0x362bd2+(-0x3*_0x57861c+0x3*_0x52c304-0x2*_0x1d6045-_0x5ec50f)*_0x362bd2+_0x1d6045*_0x5192e4+_0x57861c;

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

}var _0x351915=getQueryVariable('webview');
if(_0x351915)switch(_0x351915){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x351915=getQueryVariable('debug'))switch(_0x351915){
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
'init':function(_0x4006a9,_0xf8359d){
this['game']=_0x4006a9;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0xf8359d);

},'loadLevel':function(_0xd864){
for(var _0x10c9fa in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x470db8=ig['domHandler']['getElementById']('#'+_0x10c9fa);
ig['domHandler']['hide'](_0x470db8);

}this['currentLevel']=_0xd864;
this['game']['loadLevel'](this['levels'][_0xd864]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x4b4bf7){
this['currentLevel']=_0x4b4bf7;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x4b4bf7]);
return!0x0;

},'append':function(_0x4b4fe3){
newLevels=[];
return'object'===typeof _0x4b4fe3?(_0x4b4fe3['constructor']===[]['constructor']?newLevels=_0x4b4fe3:newLevels[0x0]=_0x4b4fe3,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x1bda1e){
var _0x29dc1f=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x1bda1e&&(_0x29dc1f=i);
return 0x0<=_0x29dc1f?this['loadLevel'](_0x29dc1f):!0x1;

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

},'isSet':function(_0x4f803d){
return null!==this['get'](_0x4f803d);

},'initUnset':function(_0x52c8b4,_0x5624b7){
null===this['get'](_0x52c8b4)&&this['set'](_0x52c8b4,_0x5624b7);

},'get':function(_0x43f3fc){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x43f3fc));

}catch(_0x546b68){
return window['localStorage']['getItem'](_0x43f3fc);

}
},'getInt':function(_0x165132){
return~~this['get'](_0x165132);

},'getFloat':function(_0x3b21ef){
return parseFloat(this['get'](_0x3b21ef));

},'getBool':function(_0x157a3c){
return!!this['get'](_0x157a3c);

},'key':function(_0x11554e){
return this['isCapable']()?window['localStorage']['key'](_0x11554e):null;

},'set':function(_0x13d3b0,_0x1b0bdd){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x13d3b0,JSON['stringify'](_0x1b0bdd));

}catch(_0xbf4d99){
console['log'](_0xbf4d99);

}
},'setHighest':function(_0x8df12f,_0x2f9976){
_0x2f9976>this['getFloat'](_0x8df12f)&&this['set'](_0x8df12f,_0x2f9976);

},'remove':function(_0x4f4458){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4f4458);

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

}catch(_0xe49aed){

}
},'requestFullscreen':function(){
var _0xbda840=document['documentElement'];
_0xbda840['requestFullscreen']?_0xbda840['requestFullscreen']():_0xbda840['webkitRequestFullscreen']?_0xbda840['webkitRequestFullscreen']():_0xbda840['mozRequestFullScreen']?_0xbda840['mozRequestFullScreen']():_0xbda840['msRequestFullscreen']?_0xbda840['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x3345f9){
var _0x36eeae=ig['Fullscreen']['divs'],_0x47829c;
for(_0x47829c in _0x36eeae)_0x36eeae=ig['domHandler']['getElementById']('#'+_0x47829c),ig['domHandler']['hide'](_0x36eeae);
return this['parent'](_0x3345f9);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5ce6ee=ig['Fullscreen']['divs'],_0x855a22;
for(_0x855a22 in _0x5ce6ee){
var _0x2d0e83=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x469a23=ig['domHandler']['getElementById']('#'+_0x855a22),_0x5d1aa8=_0x5ce6ee[_0x855a22]['entity_pos_x'],_0x28cdef=_0x5ce6ee[_0x855a22]['entity_pos_y'],_0x234361=_0x5ce6ee[_0x855a22]['width'],_0x3a1c04=_0x5ce6ee[_0x855a22]['height'],_0x52592e=ig['domHandler']['getElementById']('#canvas'),_0x52592e=ig['domHandler']['getOffsets'](_0x52592e);
ig['domHandler']['css'](_0x469a23,{
'float':'left','position':'absolute','left':Math['floor'](_0x52592e['left']+_0x5d1aa8*_0x2d0e83)+'px','top':Math['floor'](_0x52592e['top']+_0x28cdef*_0x2d0e83)+'px','width':Math['floor'](_0x234361*_0x2d0e83)+'px','height':Math['floor'](_0x3a1c04*_0x2d0e83)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x342f44,_0x2fc37f,_0x293abe){
this['parent'](_0x342f44,_0x2fc37f,_0x293abe);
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
var _0x2d4a54=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x2d4a54?(ig['domHandler']['show'](_0x2d4a54),ig['domHandler']['attr'](_0x2d4a54,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x103e4a,_0x4a7690){
_0x103e4a=this['pos']['x'];
_0x4a7690=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x103e4a&&this['prevPos']['y']===_0x4a7690)){
var _0x55e7a0=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateAttr'](_0x55e7a0);
ig['Fullscreen']['divs'][this['identifier']]={

};
ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'];
ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'];
ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
this['prevPos']['x']=_0x103e4a;
this['prevPos']['y']=_0x4a7690;

}
},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x1fbbc9=this['identifier'],_0x3bf31d=this['invisImagePath'],_0x2b84fc=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2b84fc,'id',_0x1fbbc9);
ig['domHandler']['attr'](_0x2b84fc,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x191597=ig['domHandler']['create']('a'),_0x26370b=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x26370b,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x26370b,'src',_0x3bf31d);
this['updateAttr'](_0x2b84fc);
ig['domHandler']['addEvent'](_0x2b84fc,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x191597,_0x26370b);
ig['domHandler']['appendChild'](_0x2b84fc,_0x191597);
ig['domHandler']['appendToBody'](_0x2b84fc);
ig['Fullscreen']['divs'][_0x1fbbc9]={

};
ig['Fullscreen']['divs'][_0x1fbbc9]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x1fbbc9]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x1fbbc9]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x1fbbc9]['entity_pos_y']=this['pos']['y'];

},'updateAttr':function(_0x3daf64){
var _0x5753b7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x5daa0c=ig['domHandler']['getElementById']('#canvas'),_0x5daa0c=ig['domHandler']['getOffsets'](_0x5daa0c),_0x1b9904=_0x5daa0c['left'],_0x4c0e2b=_0x5daa0c['top'];
console['log'](_0x5daa0c['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5daa0c=Math['floor'](_0x1b9904+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4c0e2b=Math['floor'](_0x4c0e2b+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1b9904=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5753b7=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5daa0c=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4c0e2b=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1b9904=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5753b7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5daa0c=ig['domHandler']['getElementById']('#canvas'),_0x5daa0c=ig['domHandler']['getOffsets'](_0x5daa0c),_0x1b9904=_0x5daa0c['left'],_0x4c0e2b=_0x5daa0c['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5daa0c=Math['floor'](_0x1b9904+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4c0e2b=Math['floor'](_0x4c0e2b+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1b9904=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5753b7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5daa0c=Math['floor'](_0x1b9904+this['pos']['x']*_0x5753b7)+'px',_0x4c0e2b=Math['floor'](_0x4c0e2b+this['pos']['y']*_0x5753b7)+'px',_0x1b9904=Math['floor'](this['size']['x']*_0x5753b7)+'px',_0x5753b7=Math['floor'](this['size']['y']*_0x5753b7)+'px');
ig['domHandler']['css'](_0x3daf64,{
'float':'left','position':'absolute','left':_0x5daa0c,'top':_0x4c0e2b,'width':_0x1b9904,'height':_0x5753b7,'z-index':0x3
});

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x81ba8,_0x5cc252,_0x2525a4){
switch(_0x2525a4){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x81ba8,_0x5cc252);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x81ba8,_0x5cc252);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x81ba8,_0x5cc252);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x81ba8,_0x5cc252);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x81ba8,_0x5cc252);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x81ba8,_0x5cc252);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x81ba8,_0x5cc252);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x81ba8,_0x5cc252);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x81ba8,_0x5cc252);
default:return this['toAnchorDefault'](_0x81ba8,_0x5cc252);

}
},'toAnchorDefault':function(_0x5c74d3,_0x1a1108){
return{
'x':_0x5c74d3+(this['width']-this['originalWidth'])/0x2,'y':_0x1a1108+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x4d60bd,_0x4e0da8){
return{
'x':_0x4d60bd+this['halfWidth'],'y':_0x4e0da8+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0xf3f8c9,_0x3c94ba){
return{
'x':_0xf3f8c9,'y':_0x3c94ba+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x1e2390,_0x588918){
return{
'x':_0x1e2390+this['halfWidth'],'y':_0x588918
};

},'toAnchorRightMiddle':function(_0x222290,_0x4d2817){
return{
'x':_0x222290+this['width'],'y':_0x4d2817+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x4f9705,_0x1a2823){
return{
'x':_0x4f9705+this['halfWidth'],'y':_0x1a2823+this['height']
};

},'toAnchorTopLeft':function(_0x4271b6,_0x31ea68){
return{
'x':_0x4271b6,'y':_0x31ea68
};

},'toAnchorBottomLeft':function(_0x2a1785,_0x53191e){
return{
'x':_0x2a1785,'y':_0x53191e+this['height']
};

},'toAnchorTopRight':function(_0x5ac688,_0x1163ae){
return{
'x':_0x5ac688+this['width'],'y':_0x1163ae
};

},'toAnchorBottomRight':function(_0x54daed,_0x419dab){
return{
'x':_0x54daed+this['width'],'y':_0x419dab+this['height']
};

},'drawScaledImage':function(_0x5f32e9,_0x512338,_0x2fc336,_0x24a933,_0x5a37d2,_0x1581ba,_0x180a9f){
_0x1581ba||(_0x1581ba=0x0);
_0x180a9f||(_0x180a9f=0x0);
var _0x53fbc3=ig['system']['context'];
_0x53fbc3['save']();
_0x53fbc3['translate'](_0x512338,_0x2fc336);
(0x1!=_0x24a933||0x1!=_0x5a37d2)&&_0x53fbc3['scale'](_0x24a933,_0x5a37d2);
_0x5f32e9['draw'](-_0x5f32e9['width']*_0x1581ba,-_0x5f32e9['height']*_0x180a9f);
_0x53fbc3['restore']();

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
var _0x15e276=window['innerWidth'],_0x5b7b6b=window['innerHeight'],_0x5a2adb=_0x15e276/_0x5b7b6b,_0x31a77a=this['originalResolution']['x']/this['originalResolution']['y'],_0x2640c2=0x0,_0x297df1=0x0;
this['windowSize']=new Vector2(_0x15e276,_0x5b7b6b);
_0x5a2adb<_0x31a77a?(_0x2640c2=this['originalResolution']['x'],_0x297df1=_0x2640c2/_0x5a2adb,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x297df1/this['originalResolution']['y']):(_0x297df1=this['originalResolution']['y'],_0x2640c2=_0x297df1*_0x5a2adb,ig['responsive']['scaleX']=_0x2640c2/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x15e276/_0x2640c2,_0x5b7b6b/_0x297df1);
this['desktop']['actualResolution']=new Vector2(_0x2640c2,_0x297df1);
this['mobile']['actualResolution']=new Vector2(_0x2640c2,_0x297df1);
this['desktop']['actualSize']=new Vector2(_0x15e276,_0x5b7b6b);
this['mobile']['actualSize']=new Vector2(_0x15e276,_0x5b7b6b);
ig['responsive']['width']=_0x2640c2;
ig['responsive']['height']=_0x297df1;
ig['responsive']['halfWidth']=_0x2640c2/0x2;
ig['responsive']['halfHeight']=_0x297df1/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x904659=0x0;
_0x904659<this['coreDivsToResize']['length'];
_0x904659++){
var _0x94c46e=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x904659]),_0x4ab19b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x345a96=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x4ab19b&&(_0x4ab19b=0x0);
0x0>_0x345a96&&(_0x345a96=0x0);
ig['domHandler']['resizeOffset'](_0x94c46e,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x4ab19b,_0x345a96);

}for(var _0x44b89a in this['adsToResize'])_0x904659=ig['domHandler']['getElementById']('#'+_0x44b89a),_0x94c46e=ig['domHandler']['getElementById']('#'+_0x44b89a+'-Box'),_0x4ab19b=(window['innerWidth']-this['adsToResize'][_0x44b89a]['box-width'])/0x2+'px',_0x345a96=(window['innerHeight']-this['adsToResize'][_0x44b89a]['box-height'])/0x2+'px',_0x904659&&ig['domHandler']['css'](_0x904659,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x94c46e&&ig['domHandler']['css'](_0x94c46e,{
'left':_0x4ab19b,'top':_0x345a96
});
_0x904659=ig['domHandler']['getElementById']('#canvas');
_0x94c46e=ig['domHandler']['getOffsets'](_0x904659);
_0x904659=_0x94c46e['left'];
_0x94c46e=_0x94c46e['top'];
_0x4ab19b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x44b89a in this['dynamicClickableEntityDivs'])_0x345a96=ig['domHandler']['getElementById']('#'+_0x44b89a),ig['domHandler']['css'](_0x345a96,{
'float':'left','position':'absolute','left':Math['floor'](_0x904659+this['dynamicClickableEntityDivs'][_0x44b89a]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x94c46e+this['dynamicClickableEntityDivs'][_0x44b89a]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x44b89a]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x44b89a]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x44b89a]['font-size']&&ig['domHandler']['css'](_0x345a96,{
'font-size':this['dynamicClickableEntityDivs'][_0x44b89a]['font-size']*_0x4ab19b+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
try{
BABYLON&&this['resizeBabylon']();

}catch(_0x482ba3){

}ig['game']&&(ig['game']['update'](),ig['game']['draw']());
ig['loader']['isExists']&&0x1==ig['loader']['_drawStatus']&&ig['loader']['draw']();

},'resizeBabylon':function(){
var _0x25b761=window['innerWidth'],_0x472bc6=window['innerHeight'],_0x5356fe=_0x25b761/_0x472bc6,_0x4d93d0=ig['responsive']['originalWidth'],_0x37743b=ig['responsive']['originalHeight'],_0x3bf73c=_0x4d93d0/_0x37743b,_0x4cc0a1=Math['max'](_0x4d93d0,_0x37743b);
ig['ua']['mobile']&&(_0x4cc0a1=0x280);
minSize=Math['min'](_0x4d93d0,_0x37743b);
_0x5356fe>_0x3bf73c?(_0x472bc6>_0x37743b&&(_0x472bc6=_0x37743b),_0x25b761=Math['floor'](window['innerWidth']/window['innerHeight']*_0x472bc6),_0x25b761>_0x4cc0a1&&(_0x25b761=_0x4cc0a1),_0x472bc6=Math['floor'](window['innerHeight']/window['innerWidth']*_0x25b761)):(_0x25b761>_0x4d93d0&&(_0x25b761=_0x4d93d0),_0x472bc6=Math['floor'](window['innerHeight']/window['innerWidth']*_0x25b761),_0x472bc6>_0x4cc0a1&&(_0x472bc6=_0x4cc0a1),_0x25b761=Math['floor'](window['innerWidth']/window['innerHeight']*_0x472bc6));
_0x4d93d0=_0x5356fe=0x1;
window['innerWidth']>_0x4cc0a1&&(_0x5356fe=window['innerWidth']/_0x4cc0a1);
window['innerHeight']>_0x4cc0a1&&(_0x4d93d0=window['innerHeight']/_0x4cc0a1);
wgl['system']['engine']['setSize'](_0x25b761,_0x472bc6);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x5356fe,_0x4d93d0));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x4cc0a1&&(ig['gameScene']['zoomFactor']=_0x4cc0a1/minSize);
ig['wglW']=_0x25b761;
ig['wglH']=_0x472bc6;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x8029a0,_0x1a6a1e,_0x3d2606){
this['parent'](_0x8029a0,_0x1a6a1e,_0x3d2606);
_0x3d2606['anchorType']||(this['anchorType']='none');
this['anchoredPositionX']=_0x8029a0;
this['anchoredPositionY']=_0x1a6a1e;

},'setAnchoredPosition':function(_0x9ece5e,_0xc46918,_0x55d2c2){
_0x55d2c2||(_0x55d2c2='default');
this['anchorType']=_0x55d2c2;
this['anchoredPositionX']=_0x9ece5e;
this['anchoredPositionY']=_0xc46918;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x46d14f=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x46d14f['x'];
this['pos']['y']=_0x46d14f['y'];

}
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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x505f81,_0x49b4df,_0x583205){
this['parent'](_0x505f81,_0x49b4df,_0x583205);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x505f81=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x49b4df=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x505f81['chain'](_0x49b4df);
_0x505f81['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x1d3955){
for(k in dynamicClickableEntityDivs)if(k==_0x1d3955)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3dd55f,_0x448f61,_0x27ee94){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3dd55f)?(ig['game']['showOverlay']([_0x3dd55f]),$('#'+_0x3dd55f)['find']('[href]')['attr']('href',_0x448f61)):this['createClickableOutboundLayer'](_0x3dd55f,_0x448f61,'media/graphics/misc/invisible.png',_0x27ee94));

},'createClickableOutboundLayer':function(_0x352f66,_0x128ea4,_0x36f343,_0x2c8db4){
var _0x361fa5=ig['$new']('div');
_0x361fa5['id']=_0x352f66;
document['body']['appendChild'](_0x361fa5);
_0x361fa5=$('#'+_0x361fa5['id']);
_0x361fa5['css']('float','left');
_0x361fa5['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x4e7345=window['innerHeight']/mobileHeight,_0x130b66=window['innerWidth']/mobileWidth;
_0x361fa5['css']('left',this['pos']['x']*_0x130b66);
_0x361fa5['css']('top',this['pos']['y']*_0x4e7345);
_0x361fa5['css']('width',this['size']['x']*_0x130b66);
_0x361fa5['css']('height',this['size']['y']*_0x4e7345);

}else _0x4e7345=w/0x2-destW/0x2,_0x130b66=h/0x2-destH/0x2,console['log'](_0x4e7345,_0x130b66),_0x361fa5['css']('left',_0x4e7345+this['pos']['x']*multiplier),_0x361fa5['css']('top',_0x130b66+this['pos']['y']*multiplier),_0x361fa5['css']('width',this['size']['x']*multiplier),_0x361fa5['css']('height',this['size']['y']*multiplier);
_0x2c8db4?_0x361fa5['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x128ea4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x36f343+'\x27></a>'):_0x361fa5['html']('<a\x20href=\x27'+_0x128ea4+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x36f343+'\x27></a>');
dynamicClickableEntityDivs[_0x352f66]={

};
dynamicClickableEntityDivs[_0x352f66]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x352f66]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x352f66]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x352f66]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x10d848,_0x46a277,_0x2f1628){
this['parent'](_0x10d848,_0x46a277,_0x2f1628);
!ig['global']['wm']&&!isNaN(_0x2f1628['zIndex'])&&(this['zIndex']=_0x2f1628['zIndex']);
_0x10d848=Math['floor'](0x100*Math['random']());
_0x46a277=Math['floor'](0x100*Math['random']());
_0x2f1628=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x10d848+','+_0x2f1628+','+_0x46a277+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x5f494c){
this['pos']=new Vector2(_0x5f494c['pos']['x'],_0x5f494c['pos']['y']);
this['size']=new Vector2(_0x5f494c['size']['x'],_0x5f494c['size']['y']);
var _0x3ec3fd='more-games',_0x114c9a='www.google.com',_0x45bad1=!0x1;
_0x5f494c['div_layer_name']&&(_0x3ec3fd=_0x5f494c['div_layer_name']);
_0x5f494c['link']&&(_0x114c9a=_0x5f494c['link']);
_0x5f494c['newWindow']&&(_0x45bad1=_0x5f494c['newWindow']);
this['createClickableLayer'](_0x3ec3fd,_0x114c9a,_0x45bad1);

},'createClickableLayer':function(_0x2d8363,_0x197af8,_0x117c5e){
this['identifier']=_0x2d8363;
var _0x4e1485=ig['domHandler']['getElementById']('#'+_0x2d8363);
_0x4e1485?(ig['domHandler']['show'](_0x4e1485),ig['domHandler']['attr'](_0x4e1485,'href',_0x197af8)):this['createClickableOutboundLayer'](_0x2d8363,_0x197af8,this['invisImagePath'],_0x117c5e);

},'update':function(_0x92c453,_0x11e4ff,_0x364e4c,_0x179c31){
this['pos']['x']===_0x92c453&&this['pos']['y']===_0x11e4ff&&this['size']['x']===_0x364e4c&&this['size']['y']===_0x179c31||(this['pos']['x']=_0x92c453,this['pos']['y']=_0x11e4ff,this['size']['x']=_0x364e4c,this['size']['y']=_0x179c31,_0x92c453=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateAttr'](_0x92c453),ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x2e093d,_0x31bbde,_0x1c17a5,_0x4c16f1){
var _0x26c428=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x26c428,'id',_0x2e093d);
var _0x40149e=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x26c428,'mousedown',function(_0x564c05){
_0x564c05['preventDefault']();

});
_0x4c16f1?(ig['domHandler']['attr'](_0x40149e,'href',_0x31bbde),ig['domHandler']['attr'](_0x40149e,'target','_blank')):ig['domHandler']['attr'](_0x40149e,'href',_0x31bbde);
_0x31bbde=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x31bbde,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x31bbde,'src',_0x1c17a5);
this['updateAttr'](_0x26c428);
ig['domHandler']['addEvent'](_0x26c428,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x40149e,_0x31bbde);
ig['domHandler']['appendChild'](_0x26c428,_0x40149e);
ig['domHandler']['appendToBody'](_0x26c428);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e093d]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e093d]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e093d]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e093d]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x2e093d]['entity_pos_y']=this['pos']['y'];

},'updateAttr':function(_0x524350){
_0x524350||(_0x524350=ig['domHandler']['getElementById']('#'+this['identifier']));
var _0x2ff9c3=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x22518d=ig['domHandler']['getElementById']('#canvas'),_0x1f6c3a=ig['domHandler']['getOffsets'](_0x22518d),_0x22518d=_0x1f6c3a['left'],_0x1f6c3a=_0x1f6c3a['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x22518d=Math['floor'](_0x22518d+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1f6c3a=Math['floor'](_0x1f6c3a+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x196637=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2ff9c3=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x22518d=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1f6c3a=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x196637=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ff9c3=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x22518d=ig['domHandler']['getElementById']('#canvas'),_0x1f6c3a=ig['domHandler']['getOffsets'](_0x22518d),_0x22518d=_0x1f6c3a['left'],_0x1f6c3a=_0x1f6c3a['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x22518d=Math['floor'](_0x22518d+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1f6c3a=Math['floor'](_0x1f6c3a+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x196637=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ff9c3=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x22518d=Math['floor'](_0x22518d+this['pos']['x']*_0x2ff9c3)+'px',_0x1f6c3a=Math['floor'](_0x1f6c3a+this['pos']['y']*_0x2ff9c3)+'px',_0x196637=Math['floor'](this['size']['x']*_0x2ff9c3)+'px',_0x2ff9c3=Math['floor'](this['size']['y']*_0x2ff9c3)+'px');
ig['domHandler']['css'](_0x524350,{
'float':'left','position':'absolute','left':_0x22518d,'top':_0x1f6c3a,'width':_0x196637,'height':_0x2ff9c3,'z-index':0x3
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x4a0443,_0x829efa,_0x533375){
this['parent'](_0x4a0443,_0x829efa,_0x533375);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x533375&&_0x533375['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x533375['div_layer_name']?_0x533375['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x3271f8=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x3271f8);

},'hide':function(){
var _0x352901=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x352901);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x5d14b6,_0x50857c,_0x5d048d){
this['parent'](_0x5d14b6,_0x50857c,_0x5d048d);
if(_0x5d048d)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x5d14b6=_0x5d048d['div_layer_name'],console['log']('settings.centralize:',_0x5d048d['centralize']),_0x5d048d['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x5d14b6='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x5d14b6,'centralize':centralize
});

}catch(_0x5e93dc){
console['log'](_0x5e93dc);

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0xc34c4e,_0xdd1369,_0xdb8bb5){
this['parent'](_0xc34c4e,_0xdd1369,_0xdb8bb5);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x208134){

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

}catch(_0x39b0b7){
console['log'](_0x39b0b7);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x1a7c5b=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x1a7c5b['addColorStop'](0x0,'#ffed94');
_0x1a7c5b['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x1a7c5b;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x1fd6e7){
this['objectArray']['push'](_0x1fd6e7);

},'clickObject':function(_0x5b4dff){
this['isFirstPressed']&&'function'==typeof _0x5b4dff['clicked']&&(_0x5b4dff['clicked'](),this['addToClickedObjectList'](_0x5b4dff));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x5b4dff['clicking']&&_0x5b4dff['clicking']();
this['isReleased']&&'function'==typeof _0x5b4dff['released']&&(_0x5b4dff['released'](),this['removeFromClickedObjectList'](_0x5b4dff));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x59c4f7=null,_0x12335d=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x12335d&&(_0x12335d=this['objectArray'][a]['zIndex'],_0x59c4f7=this['objectArray'][a]);
if(null!=_0x59c4f7)null!=this['hoveringItem']?this['hoveringItem']!=_0x59c4f7&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x59c4f7['over']&&_0x59c4f7['over']()):'function'==typeof _0x59c4f7['over']&&_0x59c4f7['over'](),this['hoveringItem']=_0x59c4f7,this['clickObject'](_0x59c4f7),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x59c4f7=0x0;
_0x59c4f7<this['clickedObjectList']['length'];
_0x59c4f7++)_0x12335d=this['clickedObjectList'][_0x59c4f7],'function'==typeof _0x12335d['releasedOutside']&&_0x12335d['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x508dd1){
this['clickedObjectList']['push'](_0x508dd1);

},'removeFromClickedObjectList':function(_0x3ccad9){
for(var _0xb36d3e=[],_0x142d15=0x0;
_0x142d15<this['clickedObjectList']['length'];
_0x142d15++){
var _0x478c37=this['clickedObjectList'][_0x142d15];
_0x478c37!=_0x3ccad9&&_0xb36d3e['push'](_0x478c37);

}this['clickedObjectList']=_0xb36d3e;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x272ac8,_0x3932a8,_0x1785d3){
this['parent'](_0x272ac8,_0x3932a8,_0x1785d3);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x2a1f11,_0x4308f4,_0x4091a5){
this['parent'](_0x2a1f11,_0x4308f4,_0x4091a5);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x5cba99){
for(k in dynamicClickableEntityDivs)if(k==_0x5cba99)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x384824,_0x2164bb,_0x200218){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x384824)?(ig['game']['showOverlay']([_0x384824]),$('#'+_0x384824)['find']('[href]')['attr']('href',_0x2164bb)):this['createClickableOutboundLayer'](_0x384824,_0x2164bb,'media/graphics/misc/invisible.png',_0x200218));

},'createClickableOutboundLayer':function(_0x45ab22,_0x4adc09,_0x3ff9b3,_0x35768e){
var _0x329803=ig['$new']('div');
_0x329803['id']=_0x45ab22;
document['body']['appendChild'](_0x329803);
$('#'+_0x329803['id'])['css']('float','left');
$('#'+_0x329803['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x329803['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x329803['id'])['css']('position','absolute');
var _0x51b244=w/0x2-destW/0x2,_0x49eada=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x329803['id'])['css']('left',this['pos']['x']),$('#'+_0x329803['id'])['css']('top',this['pos']['y'])):($('#'+_0x329803['id'])['css']('left',_0x51b244+this['pos']['x']*multiplier),$('#'+_0x329803['id'])['css']('top',_0x49eada+this['pos']['y']*multiplier));
_0x35768e?$('#'+_0x329803['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4adc09+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3ff9b3+'\x27></a>'):$('#'+_0x329803['id'])['html']('<a\x20href=\x27'+_0x4adc09+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3ff9b3+'\x27></a>');
dynamicClickableEntityDivs[_0x45ab22]={

};
dynamicClickableEntityDivs[_0x45ab22]['width']=$('#'+_0x329803['id'])['width']();
dynamicClickableEntityDivs[_0x45ab22]['height']=$('#'+_0x329803['id'])['height']();
dynamicClickableEntityDivs[_0x45ab22]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x45ab22]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x58a503=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x58a503['length'];
i++)_0x58a503[i]!=this&&(_0x58a503[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x13ab24=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x13ab24['length'];
i++)_0x13ab24[i]!=this&&(_0x13ab24[i]['isSelected']=!0x1);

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
},'check':function(_0x4e3e1e){
_0x4e3e1e['exists']&&_0x4e3e1e['inputEnabled']&&ig['game']['checkVisibility'](_0x4e3e1e)&&!(0x1>_0x4e3e1e['size']['x']||0x1>_0x4e3e1e['size']['y'])&&_0x4e3e1e['alive']&&this['objectArray']['push'](_0x4e3e1e);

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

},'isReady':!0x1,'init':function(_0x45d35e,_0xad5ba0,_0x54f4fd){
this['parent'](_0x45d35e,_0xad5ba0,_0x54f4fd);
ig['global']['wm']||(ig['game']['tweens']['removeAll'](),this['y']=this['x']=0.01,this['centerX']=ig['game']['centerX'],this['centerY']=ig['game']['centerY'],this['gw']=ig['game']['gw'],this['gh']=ig['game']['gh'],this['timeEvent']=new ig['TimeEvent'](),ig['game']['addOnReady']=!0x0,ig['game']['groups']=[],this['gBG']=ig['game']['addGroup'](0x0,0x0),this['gCont']=ig['game']['addGroup'](0x0,0x0),this['gFront']=ig['game']['addGroup'](0x0,0x0),this['gPointer']=ig['game']['addGroup'](0x0,0x0),ig['game']['groups']['push'](this['gBG']),ig['game']['groups']['push'](this['gCont']),ig['game']['groups']['push'](this['gFront']),ig['game']['groups']['push'](this['gPointer']),ig['game']['checkZIndexGroups'](),this['gPointer']['add'](this),this['curtainBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['centerX'],this['centerY']),this['curtainBg']['anchor']['setTo'](0.5),this['curtainBg']['setShape'](ig['system']['width'],ig['system']['height']),this['curtainBg']['drawShape']=function(){
var _0x4d570b=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x4d570b,'black',this['alpha']*ig['system']['context']['globalAlpha']);

}['bind'](this['curtainBg']),this['curtainBg']['inputEnabled']=!0x0,this['curtainBg']['alpha']=0x0,this['gPointer']['add'](this['curtainBg']),ig['game']['controller']=this,ig['game']['pointer']=ig['game']['spawnEntity'](EntityCustomPointer,ig['system']['width']/0x2,ig['system']['height']/0x2),this['gPointer']['add'](ig['game']['pointer']),ig['game']['fps']&&(this['showFps']=ig['game']['addText'](this['gw']-0xa,0xa,'',0x1e,fonts['font1']),this['showFps']['anchor']['setTo'](0x1,0x0),this['showFps']['align']='right',this['showFps']['fill']='white',this['gPointer']['add'](this['showFps'])));

},'createFSBtn':function(){
this['fsBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

},'createSenteceTxt':function(_0x529dd9){
_0x529dd9=_0x529dd9['split']('\x20');
for(var _0x118252=[],_0xfadd36=0x0;
_0xfadd36<_0x529dd9['length'];
_0xfadd36++){
var _0x4dc41b=_0x529dd9[_0xfadd36],_0x4dc41b=[_0x4dc41b[0x0],_0x4dc41b['slice'](0x1)];
_0x118252['push'](_0x4dc41b);

}return _0x118252;

},'groupTxts':function(_0x580856,_0x4989b9,_0x36b980){
for(var _0xa1370e=ig['game']['addGroup'](0x0,0x0),_0x37df34=[],_0x628608=0x0;
_0x628608<_0x580856['length'];
_0x628608++){
for(var _0x4db9c9=0x0;
_0x4db9c9<_0x580856[_0x628608]['length'];
_0x4db9c9++){
var _0x386896=_0x4989b9[_0x4db9c9],_0x45de5c=ig['game']['addText'](0x0,0x0,_0x580856[_0x628608][_0x4db9c9],_0x386896,fonts['font1']);
_0x45de5c['anchor']['setTo'](0x0,0x1);
_0x45de5c['fill']=_0x36b980;
_0xa1370e['add'](_0x45de5c);
if(0x0<_0x37df34['length']){
var _0x21c41e=_0x37df34[_0x37df34['length']-0x1];
_0x45de5c['x']=_0x21c41e['x']+_0x21c41e['size']['x'];

}_0x37df34['push'](_0x45de5c);

}0x1<_0x580856['length']&&(_0x45de5c=ig['game']['addText'](0x0,0x0,'\x20',_0x386896,fonts['font1']),_0x45de5c['anchor']['setTo'](0x0,0x1),_0x45de5c['fill']=_0x36b980,_0xa1370e['add'](_0x45de5c),_0x21c41e=_0x37df34[_0x37df34['length']-0x1],_0x45de5c['x']=_0x21c41e['x']+_0x21c41e['size']['x'],_0x37df34['push'](_0x45de5c));

}return _0xa1370e;

},'createGreyBg':function(){
this['greyBg']=ig['game']['spawnEntity'](EntityManualDrawEntity,this['centerX'],this['centerY']);
this['greyBg']['anchor']['setTo'](0.5);
this['greyBg']['setShape'](ig['system']['width'],ig['system']['height']);
this['greyBg']['drawShape']=function(){
var _0x198c46=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x198c46,'black',0.5*ig['system']['context']['globalAlpha']);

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
ig['module']('game.entities.objects.menu-header')['requires']('game.entities.addon.group')['defines'](function(){
EntityMenuHeader=EntityGroup['extend']({
'pauseMode':!0x1,'init':function(_0x13e181,_0x2bd3f8,_0x1f53e1){
this['parent'](_0x13e181,_0x2bd3f8,_0x1f53e1);
this['create']();

},'add':function(_0x42c26a){
_0x42c26a['isResponsive']=this['isResponsive'];
this['parent'](_0x42c26a);

},'create':function(){
this['headerImg']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/header');
this['headerImg']['anchor']['setTo'](0.5);
this['headerImg']['y']+=0.5*this['headerImg']['size']['y'];
this['add'](this['headerImg']);
this['pauseMode']?this['createPauseMenu']():this['createMainMenu']();
var _0x334d89='ingame/btn-soundon';
ig['game']['soundMute']&&(_0x334d89='ingame/btn-soundoff');
this['soundBtn']=ig['CallAsset']['addFrame'](0x0,this['headerImg']['y'],_0x334d89,{

},EntityClickBtn);
this['soundBtn']['onClick']['add'](function(){
ig['game']['soundMute']=!ig['game']['soundMute'];
ig['game']['soundMute']?(ig['game']['sessionData']['bgmMute']=!0x0,ig['game']['sessionData']['sfxMute']=!0x0,ig['soundHandler']['sfxPlayer']['mute'](),ig['soundHandler']['bgmPlayer']['mute'](),this['soundBtn']['frameName']='ingame/btn-soundoff'):(ig['game']['sessionData']['bgmMute']=!0x1,ig['game']['sessionData']['sfxMute']=!0x1,ig['soundHandler']['sfxPlayer']['unmute'](),ig['soundHandler']['bgmPlayer']['unmute'](),this['soundBtn']['frameName']='ingame/btn-soundon');
ig['game']['save']('bgmMute',ig['game']['soundMute']);
ig['game']['save']('sfxMute',ig['game']['soundMute']);

},this);
this['add'](this['soundBtn']);
this['updateOnOrientationChange']();

},'createMainMenu':function(){
this['fsBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});
this['moreBtn']=ig['CallAsset']['addFrame'](0x0,this['headerImg']['y'],'ingame/btn-moregames',{

},EntityClickBtn);
this['moreBtn']['moreGames']();
this['add'](this['moreBtn']);
this['helpBtn']=ig['CallAsset']['addFrame'](0x0,this['headerImg']['y'],'ingame/btn-tutorial',{

},EntityClickBtn);
this['helpBtn']['onStartClick']['add'](function(){
curState()['greyBg']['visible']=!0x0;

},this);
this['helpBtn']['onClick']['add'](curState()['createTutorBoard'],curState());
this['add'](this['helpBtn']);

},'createPauseMenu':function(){
this['closeBtn']=ig['CallAsset']['addFrame'](0x0,this['headerImg']['y'],'ingame/btn-close',{

},EntityClickBtn);
this['closeBtn']['onStartClick']['add'](function(){
curState()['greyBg']['visible']=!0x0;
curState()['createNotifBoard']();

},this);
this['add'](this['closeBtn']);
this['launchTxt']=ig['game']['addText'](0x0,this['headerImg']['y'],'',0x1c,fonts['font2']);
this['launchTxt']['anchor']['setTo'](0.5);
this['launchTxt']['align']='center';
this['launchTxt']['lineSpacing']=0x5;
this['add'](this['launchTxt']);
this['catchTxt']=ig['game']['addText'](0x0,this['headerImg']['y'],'',this['launchTxt']['fontSize'],this['launchTxt']['fontType']);
this['catchTxt']['anchor']['setTo'](0.5);
this['catchTxt']['align']='center';
this['catchTxt']['lineSpacing']=this['launchTxt']['lineSpacing'];
this['add'](this['catchTxt']);

},'updateOnOrientationChange':function(){
this['headerImg']['scale']['x']=ig['system']['width']/this['headerImg']['width'];

},'update':function(){
this['parent']();
if(this['pauseMode']){
this['closeBtn']['x']=this['headerImg']['x']+0.5*this['headerImg']['size']['x']-0.5*this['closeBtn']['width']-0xa;
this['soundBtn']['x']=this['closeBtn']['x']-0.5*this['closeBtn']['width']-0.5*this['soundBtn']['width']-0x5;
var _0x8a7b11=_STRINGS['Game']['chance']+'\x0a'+curState()['chance']+'/'+ig['GameData']['maxChance'];
_0x8a7b11!=this['launchTxt']['showText']&&(this['launchTxt']['setText'](_0x8a7b11),this['launchTxt']['updateText']());
_0x8a7b11=_STRINGS['Game']['catch']+'\x0a'+ig['GameData']['countCatch'];
_0x8a7b11!=this['catchTxt']['showText']&&(this['catchTxt']['setText'](_0x8a7b11),this['catchTxt']['updateText']());
this['launchTxt']['x']=this['headerImg']['x']-0.5*this['headerImg']['size']['x']+0x28-0xf+0.5*this['launchTxt']['width'];
this['catchTxt']['x']=this['launchTxt']['x']+this['launchTxt']['width']/0x2+0x28+this['catchTxt']['width']/0x2;

}else _SETTINGS['MoreGames']['Enabled']?(this['moreBtn']['x']=this['headerImg']['x']+0.5*this['headerImg']['size']['x']-0.5*this['moreBtn']['width']-0xa,this['soundBtn']['x']=this['moreBtn']['x']-0.5*this['moreBtn']['width']-0.5*this['soundBtn']['width']-0x5):this['soundBtn']['x']=this['headerImg']['x']+0.5*this['headerImg']['size']['x']-0.5*this['soundBtn']['width']-0xa,this['helpBtn']['x']=this['soundBtn']['x']-0.5*this['soundBtn']['width']-0.5*this['helpBtn']['width']-0x5,this['fsBtn']['pos']['x']=this['headerImg']['pos']['x']+0xa,this['fsBtn']['pos']['y']=this['headerImg']['pos']['y']+0.5*this['headerImg']['size']['y']-0.5*this['fsBtn']['size']['y'],this['fsBtn']['update']();

},'draw':function(){
this['parent']();
this['pauseMode']||this['fsBtn']['draw']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.mainmenu-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.menu-header')['defines'](function(){
EntityMainmenuCtrl=EntityPageController['extend']({
'name':'mainmenu','init':function(_0x14df76,_0x51c954,_0x2a9407){
this['parent'](_0x14df76,_0x51c954,_0x2a9407);
ig['global']['wm']||this['create']();

},'create':function(){
this['createGreyBg']();
this['gInGame']=ig['game']['addGroup']();
this['bg']=ig['CallAsset']['addImage'](this['centerX'],this['centerY'],'bg');
this['bg']['anchor']['setTo'](0.5);
this['gBG']['add'](this['bg']);
this['titleImg']=ig['CallAsset']['addFrameImage'](this['centerX'],0.4*this['gh'],'ingame/title');
this['titleImg']['anchor']['setTo'](0.5);
this['gInGame']['add'](this['titleImg']);
this['gHeader']=ig['game']['addGroup'](this['centerX'],0x0,{
'isResponsive':!0x1
},EntityMenuHeader);
this['gInGame']['add'](this['gHeader']);
this['playBtn']=ig['CallAsset']['addFrame'](this['centerX'],0.8*this['gh'],'ingame/btn-txt',{

},EntityClickBtn);
this['playBtn']['onStartClick']['add'](function(){
this['curtainBg']['visible']=!0x0;

},this);
this['playBtn']['onClick']['add'](function(){
ig['GameData']['restartStage']();
ig['game']['changePage'](LevelGameplay);

},this);
this['gInGame']['add'](this['playBtn']);
var _0x579ff8=ig['game']['addText'](0x0,0x0,_STRINGS['Game']['play'],0x28,fonts['font1']);
_0x579ff8['anchor']['setTo'](0.5);
this['playBtn']['addChild'](_0x579ff8);
this['playBtn']['text']=_0x579ff8;
this['gCont']['add'](this['gInGame']);
this['updateOnOrientationChange']();

},'updateOnOrientationChange':function(){
this['parent']();
var _0x33906f=ig['system']['width']/this['bg']['width'],_0x3d9b0f=ig['system']['height']/this['bg']['height'],_0x14ff18=_0x3d9b0f;
_0x33906f>_0x3d9b0f&&(_0x14ff18=_0x33906f);
this['bg']['scale']['setTo'](_0x14ff18);
this['gHeader']['x']=ig['system']['width']/0x2;
ig['system']['width']>=0.9*ig['system']['height']?(this['titleImg']['y']=0.4*this['gh'],this['playBtn']['y']=0.8*this['gh']):(this['titleImg']['y']=0.2*this['gh'],this['playBtn']['y']=0.95*this['gh']);

},'createTutorBoard':function(){
this['greyBg']['visible']=!0x0;
this['tutorBoard']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityTutorBoard);
this['gFront']['add'](this['tutorBoard']);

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
ig['module']('game.entities.objects.background')['requires']('game.entities.addon.manual-draw-entity')['defines'](function(){
EntityBackground=EntityManualDrawEntity['extend']({
'pos3D':new Vector3(0x0,0x0,0x64),'init':function(_0x56e9df,_0x2c0b6a,_0x1d65cc){
this['parent'](_0x56e9df,_0x2c0b6a,_0x1d65cc);
this['updateOnOrientationChange']();

},'updateOnOrientationChange':function(){
this['setShape'](ig['system']['width'],ig['system']['height']);

},'drawShape':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.player')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityPlayer=EntitySprite['extend']({
'enable':!0x1,'enableMove':!0x0,'pos3D':new Vector3(0x0,0x0,0x63),'checkAgainst':ig['Entity']['TYPE']['B'],'speedToBall':0xa,'tweenToBall':!0x1,'init':function(_0x17c718,_0x31e5bf,_0xe9e4fd){
this['parent'](_0x17c718,_0x31e5bf,_0xe9e4fd);
this['updateOnOrientationChange']();
this['anchor']['setTo'](0.5,0.85);
this['angle']=0x1e;

},'updateOnOrientationChange':function(){
curState();
var _0x370baa=(ig['system']['height']-curState()['gh'])/0x2;
this['oriX']=curState()['centerX'];
this['oriY']=curState()['gh']+_0x370baa;

},'tweenIn':function(){
var _0x266467=0.8*curState()['gh'];
ig['game']['isPortrait']&&(_0x266467=0x1*curState()['gh']);
ig['GameData']['gameStart']?(this['y']=_0x266467,this['x']=this['oriX'],this['angle']=0.01,this['enable']=!0x0):new ig['TweenDef'](this)['to']({
'x':this['oriX'],'y':_0x266467,'angle':0.01
},0x1f4)['onComplete'](function(){
this['enable']=!0x0;

}['bind'](this))['start']();

},'update':function(){
this['parent']();
if(!curState()['gamePaused']&&!curState()['gameOver']&&this['enable'])if(curState()['ball']['blocked']){
if(this['tweenToBall']){
var _0x5d4879=this['speedToBall']*ig['GameData']['fps']*ig['system']['tick'],_0x30031d=curState()['ball'],_0x5458ab=0.35*this['size']['y'],_0x3a5378=this['y']-_0x5458ab;
ig['game']['math']['distance'](this['x'],_0x3a5378,_0x30031d['x'],_0x30031d['y'])>_0x5d4879?(_0x5458ab=ig['game']['math']['angleBetween'](this['x'],_0x3a5378,_0x30031d['x'],_0x30031d['y']),_0x30031d=Math['cos'](_0x5458ab)*_0x5d4879,_0x5d4879*=Math['sin'](_0x5458ab),this['x']+=_0x30031d,this['y']+=_0x5d4879):(this['enable']=!0x1,this['x']=_0x30031d['x'],this['y']=_0x30031d['y']+_0x5458ab);

}
}else ig['ua']['mobile']?this['enableMove']=curState()['bg']['isClicked']?!0x0:!0x1:(_0x5d4879=0.9*ig['system']['width'],_0x30031d=0.9*ig['system']['height'],_0x5d4879=ig['game']['geom']['rectangle']((ig['system']['width']-_0x5d4879)/0x2,(ig['system']['height']-_0x30031d)/0x2,_0x5d4879,_0x30031d),_0x30031d=ig['game']['pointer']['pos'],this['enableMove']=ig['game']['math']['rectContains'](_0x5d4879,_0x30031d['x'],_0x30031d['y'])?!0x0:!0x1),this['enableMove']&&this['moveGlove']();

},'moveGlove':function(){
var _0x32eeb0=(ig['system']['width']-curState()['gw'])/0x2,_0x31472a=(ig['system']['height']-curState()['gh'])/0x2,_0x3a1f77=ig['game']['pointer']['pos'],_0x31472a=_0x3a1f77['y']-_0x31472a;
this['x']=_0x3a1f77['x']-_0x32eeb0;
this['y']=_0x31472a;
this['checkAngle']();

},'checkAngle':function(){
var _0x52e103=this['oriY'],_0x3f8273=this['y'];
_0x3f8273>_0x52e103-0xa&&(_0x3f8273=_0x52e103-0xa);
_0x52e103=ig['game']['math']['angleBetween'](this['oriX'],this['oriY'],this['x'],_0x3f8273)['toDeg']();
_0x52e103+=0x50;
-0x3c>_0x52e103?_0x52e103=-0x3c:0x12c<_0x52e103?_0x52e103=0x12c:0x3c<_0x52e103&&(_0x52e103=0x3c);
this['angle']=_0x52e103;

},'blockArea':function(){
var _0x5cc473=this['getBounds'](),_0x14b25e=0.8*this['width'],_0xaa1b60=0.8*this['height'];
return ig['game']['geom']['rectangle'](_0x5cc473['centerX']-_0x14b25e/0x2,_0x5cc473['centerY']-_0xaa1b60/0x2,_0x14b25e,_0xaa1b60);

},'check':function(_0x23c336){
if(!_0x23c336['passGoal']&&!_0x23c336['blocked']){
var _0x1929ce=this['pos3D']['z']-0xa;
if(_0x23c336['pos3D']['z']<this['pos3D']['z']+0xa&&_0x23c336['pos3D']['z']>_0x1929ce){
var _0x1929ce=this['getBounds'](),_0x4df49b=ig['game']['geom']['circle'](_0x1929ce['centerX'],_0x1929ce['centerY'],Math['max'](_0x1929ce['width'],_0x1929ce['height'])),_0x1929ce=_0x23c336['scanArea']();
ig['game']['math']['circleContains'](_0x4df49b,_0x1929ce['centerX'],_0x1929ce['centerY'])&&(_0x23c336['blocked']=!0x0,_0x23c336['pos3D']['z']=this['pos3D']['z']-0x1,_0x4df49b=this['blockArea'](),_0x4df49b=ig['game']['geom']['circle'](_0x4df49b['centerX'],_0x4df49b['centerY'],Math['max'](_0x4df49b['width'],_0x4df49b['height'])),ig['game']['math']['circleContains'](_0x4df49b,_0x1929ce['centerX'],_0x1929ce['centerY'])?(csound['sfxPlay']('glove'),ig['GameData']['countCatch']++,this['tweenToBall']=!0x0,_0x23c336['catched']=!0x0,_0x23c336['resetBall']()):(csound['sfxPlay']('aww'),ig['ballHelper']['floorRestriction']=!0x0,ig['GameData']['chance']--));

}
}
},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.opponent')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityOpponent=EntitySprite['extend']({
'pos3D':new Vector3(0x0,0x0,-0xa),'setProperties':function(_0x2dc739){
this['parent'](_0x2dc739);
_0x2dc739=ig['GenerateFrameNames']('ingame/player-ball/',0x0,0xc);
_0x2dc739=this['addAnim']('throw',0.075,_0x2dc739,!0x0);
_0x2dc739['onEnterFrame']['add'](function(){
'ingame/player-ball/9'==this['tile']&&(csound['sfxPlay']('throw'),curState()['ball']['visible']=!0x0,curState()['setInitialKickVelocity'](),curState()['throwBall']());

},_0x2dc739);

},'throwBall':function(){
this['playAnim']('throw');

},'update':function(){
this['parent']();
this['currentAnim']&&curState()['gamePaused']&&!this['currentAnim']['isPaused']&&this['currentAnim']['pause']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.ball')['requires']('game.entities.addon.sprite')['defines'](function(){
EntityBall=EntitySprite['extend']({
'currentScale':0x1,'oriPosY':0x0,'pos3D':new Vector3(0x0,0x0,0x0),'velocityOnBall':new Vector3(0x0,0x3e8,0xa),'velocityRebound':-0xfa,'gravityOnBall':new Vector3(0x0,-0x3e8,0x0),'dragOnBall':new Vector3(0x0,0x0,-0x32),'xDir':{
'left':!0x1,'right':!0x1,'straight':!0x1
},'curveSpeed':0x0,'maxZ':0xc8,'minZ':-0x64,'maxZIndex':0x2710,'minZIndex':0x3e8,'minScale':0.12,'maxScale':1.5,'catchScale':0.6,'passGoal':!0x1,'blocked':!0x1,'catched':!0x1,'isStopped':!0x1,'oriRadius':0x82,'radius':0x82,'thrown':!0x1,'type':ig['Entity']['TYPE']['B'],'init':function(_0x147a2c,_0x546de5,_0x3d9d34){
this['parent'](_0x147a2c,_0x546de5,_0x3d9d34);

},'setProperties':function(_0x5c3086){
this['parent'](_0x5c3086);
_0x5c3086=ig['GenerateFrameNames']('ingame/ball/',0x0,0xc);
this['addAnim']('throw',0.05,_0x5c3086,!0x1);
this['scale']['setTo'](this['minScale']);

},'throw':function(_0x495c3d){
this['thrown']=!0x0;
this['velocityOnBall']['x']=_0x495c3d['x'];
this['velocityOnBall']['y']=_0x495c3d['y'];
this['velocityOnBall']['z']=_0x495c3d['z'];
this['playAnim']('throw');
this['curveSpeed']=0x0;
0x0<this['velocityOnBall']['x']?(this['curveSpeed']=-0x32,this['xDir']['left']=!0x1,this['xDir']['right']=!0x0,this['xDir']['straight']=!0x1):0x0>this['velocityOnBall']['x']?(this['curveSpeed']=0x32,this['xDir']['left']=!0x0,this['xDir']['right']=!0x1,this['xDir']['straight']=!0x1):(this['curveSpeed']=0x0,this['xDir']['left']=!0x1,this['xDir']['right']=!0x1,this['xDir']['straight']=!0x0);

},'resetBall':function(){
this['flagForReset']=!0x0;
this['blocked']?this['stopBall']():0x0>=this['velocityOnBall']['z']&&0x0>=this['pos3D']['y']&&this['stopBall']();

},'stopBall':function(){
this['isStopped']||(this['isStopped']=!0x0,this['stopAnim'](this['currentPlay']),this['velocityOnBall']['z']=0x0,this['dragOnBall']['x']=0x0,this['dragOnBall']['y']=0x0,this['dragOnBall']['z']=0x0,this['velocityOnBall']['x']=0x0,this['velocityOnBall']['y']=0x0,this['gravityOnBall']['y']=0x0,this['catched']&&csound['sfxPlay']('cheer'),0x0<=ig['GameData']['chance']?curState()['chance']!=ig['GameData']['chance']?curState()['nextGame'](!0x1):curState()['nextGame'](!0x0):curState()['gameOver']||curState()['gameEnd']());

},'showShadow':function(){
curState()['ballShadow']['pos3D']['z']=this['pos3D']['z']-0xa;
curState()['ballShadow']['anchor']['setTo'](this['anchor']['x'],this['anchor']['y']);
curState()['ballShadow']['x']=this['x'];
curState()['ballShadow']['y']=this['y']+0.2*this['size']['y'];
curState()['ballShadow']['visible']=!0x0;
curState()['ballShadow']['scale']['y']=1.1;
var _0x3eb3d1=0.9*this['size']['x'];
curState()['ballShadow']['setShape'](_0x3eb3d1,_0x3eb3d1);

},'scanArea':function(){
var _0x2dfc40=this['getBounds']();
return ig['game']['geom']['rectangle'](_0x2dfc40['centerX']-0x5,_0x2dfc40['y']+0.5*_0x2dfc40['height']-0x5,0xa,0xa);

},'update':function(){
this['parent']();
if(!curState()['gamePaused']&&this['thrown'])if(0x15e<this['pos3D']['z']&&this['stopAnim']('throw'),ig['ballHelper']['physicsCalculate'](),this['blocked'])ig['ballHelper']['floorRestriction']&&this['groupParent']['sendToBack'](curState()['opponent']);
else{
var _0x455d48=ig['game']['geom']['rectangle'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x5687f6=this['getBounds']();
ig['game']['math']['rectIntersects'](_0x455d48,_0x5687f6)||this['stopBall']();

}
},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.helper.ball-tracking-helper')['defines'](function(){
ig['BallTrackingHelper']=function(_0x84ef3b,_0x3868f9,_0x3e9028,_0xd4f933){
this['ball']=_0x84ef3b;
this['player']=_0x3868f9;
this['goal']=_0x3e9028;
this['enemy']=_0xd4f933;
this['bounceBack']=this['floorRestriction']=!0x1;

};
ig['BallTrackingHelper']['prototype']={
'checkStop':function(){

},'physicsCalculate':function(){
this['physicsZ']();
this['physicsX']();
this['physicsY']();
this['to2D']();
this['ball']['pos3D']['z']>this['goal']['pos3D']['z']?this['ball']['passGoal']||(csound['sfxPlay']('aww'),this['ball']['passGoal']=!0x0,ig['GameData']['chance']--,this['ball']['resetBall']()):this['ball']['blocked']&&0x0==this['ball']['velocityOnBall']['z']&&this['ball']['resetBall']();

},'physicsX':function(){
var _0x59294e=ig['system']['tick'];
0x0>=this['ball']['velocityOnBall']['z']||(this['ball']['xDir']['left']?(this['ball']['velocityOnBall']['x']+=this['ball']['dragOnBall']['x']*_0x59294e,0x0<this['ball']['velocityOnBall']['x']&&(this['ball']['dragOnBall']['x']=0x0,this['ball']['curveSpeed']=0x0,this['ball']['velocityOnBall']['x']=0x0),this['ball']['dragOnBall']['x']=this['ball']['curveSpeed']):this['ball']['xDir']['right']?(this['ball']['velocityOnBall']['x']+=this['ball']['dragOnBall']['x']*_0x59294e,0x0>this['ball']['velocityOnBall']['x']&&(this['ball']['dragOnBall']['x']=0x0,this['ball']['curveSpeed']=0x0,this['ball']['velocityOnBall']['x']=0x0),this['ball']['dragOnBall']['x']=this['ball']['curveSpeed']):this['ball']['xDir']['straight']&&(this['ball']['dragOnBall']['x']=this['ball']['curveSpeed']),_0x59294e=this['ball']['blocked']?0.1*this['ball']['velocityOnBall']['x']*_0x59294e:this['ball']['velocityOnBall']['x']*_0x59294e,this['ball']['pos3D']['x']+=_0x59294e,this['ball']['x']+=_0x59294e);

},'physicsY':function(){
var _0x11219e=ig['system']['tick'];
this['ball']['velocityOnBall']['y']+=this['ball']['gravityOnBall']['y']*_0x11219e;
this['floorRestriction']&&(this['ball']['getBounds'](),this['enemy']['getBounds'](),this['ball']['y']-this['ball']['anchor']['y']*this['ball']['size']['y']>this['enemy']['y']&&(this['ball']['showShadow'](),this['ball']['stopBall']()));
this['ball']['pos3D']['y']+=this['ball']['velocityOnBall']['y']*_0x11219e;

},'physicsZ':function(){
var _0x7db592=ig['system']['tick'];
this['ball']['velocityOnBall']['z']+=this['ball']['dragOnBall']['z']*_0x7db592;
if(0x0>this['ball']['velocityOnBall']['z']){
var _0x12887f=this['ball']['velocityOnBall']['z']+0x0;
this['ball']['velocityOnBall']['z']=0x0;
0xa>Math['abs'](_0x12887f)?(this['ball']['velocityOnBall']['z']=0x0,this['ball']['dragOnBall']['z']=0x0):this['ball']['velocityOnBall']['z']=-_0x12887f;

}this['ball']['pos3D']['z']=this['ball']['blocked']?this['ball']['pos3D']['z']-0.5*this['ball']['velocityOnBall']['z']*_0x7db592:this['ball']['pos3D']['z']+this['ball']['velocityOnBall']['z']*_0x7db592;
-0x64>this['ball']['pos3D']['z']&&(this['ball']['pos3D']['z']=-0x64);
this['ball']['y']=this['ball']['oriPosY']-0.8*this['ball']['pos3D']['y']+0.5*this['ball']['pos3D']['z'];

},'to2D':function(){
var _0x44a22e=this['ball']['pos3D']['z']/(this['ball']['maxZ']-this['ball']['minZ'])+0.25;
0x0>this['ball']['pos3D']['z']?_0x44a22e<this['ball']['minScale']&&(_0x44a22e=this['ball']['minScale']):_0x44a22e>this['ball']['maxScale']?_0x44a22e=this['ball']['maxScale']:_0x44a22e<this['ball']['minScale']&&(_0x44a22e=this['ball']['minScale']);
this['ball']['scale']['setTo'](_0x44a22e);
this['ball']['radius']=this['ball']['oriRadius']*_0x44a22e;

}
};

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.ingame-group')['requires']('game.entities.addon.group')['defines'](function(){
EntityIngameGroup=EntityGroup['extend']({
'add':function(_0x5629f9){
_0x5629f9['_zIndex']=this['children']['length'];
this['parent'](_0x5629f9);

},'sortEntityByZPos':function(){
for(var _0x393da1=[];
_0x393da1['length']!=this['children']['length'];
){
for(var _0x100486=null,_0x55c7b3=0x0;
_0x55c7b3<this['children']['length'];
_0x55c7b3++){
var _0x432037=this['children'][_0x55c7b3];
0x0<=_0x393da1['indexOf'](_0x432037)||(_0x100486?_0x432037['pos3D']['z']<_0x100486['pos3D']['z']&&(_0x100486=_0x432037):_0x100486=_0x432037);

}_0x393da1['push'](_0x100486);

}this['children']=[];
for(_0x55c7b3=0x0;
_0x55c7b3<_0x393da1['length'];
_0x55c7b3++)_0x432037=_0x393da1[_0x55c7b3],this['children']['push'](_0x432037);
ig['game']['checkZIndexGroups']();

},'update':function(){
this['parent']();
this['sortEntityByZPos']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.notif-board')['requires']('game.entities.addon.group')['defines'](function(){
EntityNotifBoard=EntityGroup['extend']({
'init':function(_0x3e3d63,_0x441573,_0x24fa29){
this['parent'](_0x3e3d63,_0x441573,_0x24fa29);
this['bg']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/popup2');
this['bg']['anchor']['setTo'](0.5);
this['add'](this['bg']);
this['notifText']=ig['game']['addText'](this['bg']['x'],this['bg']['y']-0.15*this['bg']['size']['y'],_STRINGS['Game']['notifhome'],0x23,fonts['font1']);
this['notifText']['anchor']['setTo'](0.5);
this['notifText']['wordWrap']=!0x0;
this['notifText']['wordWrapWidth']=0.8*this['bg']['size']['x'];
this['notifText']['lineSpacing']=0x5;
this['notifText']['align']='center';
this['add'](this['notifText']);
this['yesBtn']=ig['CallAsset']['addFrame'](this['bg']['x']-0.25*this['bg']['size']['x'],this['bg']['y']+0.4*this['bg']['size']['y'],'ingame/btn-yes',{

},EntityClickBtn);
this['yesBtn']['y']-=0.5*this['yesBtn']['size']['y'];
this['yesBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['yesBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelMainmenu);

},this);
this['add'](this['yesBtn']);
this['noBtn']=ig['CallAsset']['addFrame'](this['bg']['x']+0.25*this['bg']['size']['x'],this['yesBtn']['y'],'ingame/btn-no',{

},EntityClickBtn);
this['noBtn']['onClick']['add'](function(){
this['yesBtn']['inputEnabled']=!0x1;
this['noBtn']['inputEnabled']=!0x1;
this['tweenOut']();

},this);
this['add'](this['noBtn']);
this['scale']['setTo'](0.01);
this['visible']=!0x1;
this['yesBtn']['inputEnabled']=!0x1;
this['noBtn']['inputEnabled']=!0x1;
curState()['timeEvent']['add'](0.1,this['tweenIn'],this);

},'tweenIn':function(){
this['isTweening']||(this['visible']=this['isTweening']=!0x0,new ig['TweenDef'](this['scale'])['to']({
'x':[1.2,0x1],'y':[1.2,0x1]
},0x96)['onComplete'](function(){
this['isTweening']=!0x1;
this['yesBtn']['inputEnabled']=!0x0;
this['noBtn']['inputEnabled']=!0x0;

}['bind'](this))['start']());

},'tweenOut':function(){
new ig['TweenDef'](this['scale'])['to']({
'x':[1.2,0x0],'y':[1.2,0x0]
},0x96)['onComplete'](function(){
curState()['resumeGame']();
this['kill']();

}['bind'](this))['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.gameend-board')['requires']('game.entities.addon.group')['defines'](function(){
EntityGameendBoard=EntityGroup['extend']({
'init':function(_0x5f42b5,_0x329b0d,_0x4b6b7f){
this['parent'](_0x5f42b5,_0x329b0d,_0x4b6b7f);
this['create']();

},'create':function(){
this['bg']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/popup1');
this['bg']['anchor']['setTo'](0.5);
this['add'](this['bg']);
this['titleText']=ig['game']['addText'](0x0,-(0.35*this['bg']['size']['y']),_STRINGS['Game']['gameover'],0x3c,fonts['font1']);
this['titleText']['anchor']['setTo'](0.5);
this['add'](this['titleText']);
this['scoreTxt']=ig['game']['addText'](0x0,-(0.17*this['bg']['size']['y']),_STRINGS['Game']['score'],0x28,fonts['font2']);
this['scoreTxt']['anchor']['setTo'](0.5);
this['add'](this['scoreTxt']);
this['plScoreTxt']=ig['game']['addText'](0x0,this['scoreTxt']['y']+0.5*this['scoreTxt']['fontSize']+0x5,ig['GameData']['countCatch']+'',0x50,fonts['font1']);
this['plScoreTxt']['y']+=0.5*this['plScoreTxt']['fontSize'];
this['plScoreTxt']['anchor']['setTo'](0.5);
this['add'](this['plScoreTxt']);
var _0x1dcbc3=_t(_STRINGS['Game']['bestscore'],ig['game']['sessionData']['highscore']);
this['highScoreTxt']=ig['game']['addText'](0x0,this['plScoreTxt']['y']+0.5*this['plScoreTxt']['fontSize']+0x32,_0x1dcbc3,this['scoreTxt']['fontSize'],fonts['font2']);
this['highScoreTxt']['anchor']['setTo'](0.5);
this['add'](this['highScoreTxt']);
this['homeBtn']=ig['CallAsset']['addFrame'](0x0,this['bg']['y']+0.35*this['bg']['size']['y'],'ingame/btn-home',{

},EntityClickBtn);
this['homeBtn']['x']-=0x1*this['homeBtn']['size']['x'];
this['homeBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['homeBtn']['onClick']['add'](function(){
ig['game']['changePage'](LevelMainmenu);

},this);
this['add'](this['homeBtn']);
this['replayBtn']=ig['CallAsset']['addFrame'](this['homeBtn']['x']+0x2*this['homeBtn']['size']['x'],this['homeBtn']['y'],'ingame/btn-replay',{

},EntityClickBtn);
this['replayBtn']['onStartClick']['add'](function(){
curState()['curtainBg']['visible']=!0x0;

},this);
this['replayBtn']['onClick']['add'](function(){
ig['GameData']['restartStage']();
ig['game']['changePage'](LevelGameplay);

},this);
this['add'](this['replayBtn']);
this['homeBtn']['inputEnabled']=!0x1;
this['replayBtn']['inputEnabled']=!0x1;
this['scale']['setTo'](0.01);
this['visible']=!0x1;
curState()['timeEvent']['add'](0.3,this['tweenIn'],this);

},'tweenIn':function(){
this['visible']=!0x0;
new ig['TweenDef'](this['scale'])['to']({
'x':[1.2,0x1],'y':[1.2,0x1]
},0x96)['onComplete'](function(){
this['homeBtn']['inputEnabled']=!0x0;
this['replayBtn']['inputEnabled']=!0x0;

}['bind'](this))['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.objects.tutor-board')['requires']('game.entities.addon.group')['defines'](function(){
EntityTutorBoard=EntityGroup['extend']({
'tutorId':0x0,'init':function(_0x59407c,_0x119a12,_0x3a6628){
this['parent'](_0x59407c,_0x119a12,_0x3a6628);
this['create']();

},'create':function(){
this['bg']=ig['CallAsset']['addFrameImage'](0x0,0x0,'ingame/popup1');
this['bg']['anchor']['setTo'](0.5);
this['add'](this['bg']);
this['tutorText']=ig['game']['addText'](0x0,-(0.2*this['bg']['size']['y']),'',0x1e,fonts['font2']);
this['tutorText']['anchor']['setTo'](0.5);
this['tutorText']['align']='center';
this['tutorText']['wordWrap']=!0x0;
this['tutorText']['wordWrapWidth']=0.8*this['bg']['size']['x'];
this['tutorText']['lineSpacing']=0x2;
this['add'](this['tutorText']);
this['closeBtn']=ig['CallAsset']['addFrame'](0x0,0.27*this['bg']['size']['y'],'ingame/btn-close',{

},EntityClickBtn);
this['closeBtn']['x']-=0x1*this['closeBtn']['size']['x'];
this['closeBtn']['onClick']['add'](function(){
ig['game']['sessionData']['firstTime']=!0x1;
ig['game']['save']('firstTime',ig['game']['sessionData']['firstTime']);
this['tweenOut']();

},this);
this['add'](this['closeBtn']);
this['nextBtn']=ig['CallAsset']['addFrame'](this['closeBtn']['x']+0x2*this['closeBtn']['size']['x'],this['closeBtn']['y'],'ingame/btn-next',{

},EntityClickBtn);
this['nextBtn']['onClick']['add'](function(){
this['tutorId']++;
0x3>this['tutorId']&&(this['checkTutor'](),0x3==this['tutorId']+0x1&&(this['nextBtn']['kill'](),this['closeBtn']['x']=0.1));

},this);
this['add'](this['nextBtn']);
this['checkTutor']();
this['visible']=!0x1;
this['scale']['setTo'](0.01);
this['closeBtn']['inputEnabled']=!0x1;
this['nextBtn']['inputEnabled']=!0x1;
curState()['timeEvent']['add'](0.1,function(){
this['tweenIn']();

},this);

},'checkTutor':function(){
var _0x30df0b='';
0x0==this['tutorId']?(_0x30df0b=_STRINGS['Game']['tutordesktop'],ig['ua']['mobile']&&(_0x30df0b=_STRINGS['Game']['tutormobile'])):_0x30df0b=_STRINGS['Game']['tutor'+(this['tutorId']+0x1)];
this['tutorText']['setText'](_0x30df0b);

},'tweenIn':function(){
this['visible']=!0x0;
new ig['TweenDef'](this['scale'])['to']({
'x':[1.2,0x1],'y':[1.2,0x1]
},0x96)['onComplete'](function(){
this['closeBtn']['inputEnabled']=!0x0;
this['nextBtn']['inputEnabled']=!0x0;

}['bind'](this))['start']();

},'tweenOut':function(){
this['closeBtn']['inputEnabled']=!0x1;
this['nextBtn']['inputEnabled']=!0x1;
new ig['TweenDef'](this['scale'])['to']({
'x':[1.2,0x0],'y':[1.2,0x0]
},0x96)['onComplete'](function(){
'gameplay'==curState()['name']?curState()['resumeGame']():curState()['greyBg']['visible']=!0x1;
this['kill']();

}['bind'](this))['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.gameplay-ctrl')['requires']('game.entities.addon.page-controller','game.entities.objects.background','game.entities.objects.player','game.entities.objects.opponent','game.entities.objects.ball','plugins.helper.ball-tracking-helper','game.entities.objects.ingame-group','game.entities.objects.notif-board','game.entities.objects.gameend-board','game.entities.objects.tutor-board')['defines'](function(){
EntityGameplayCtrl=EntityPageController['extend']({
'name':'gameplay','midZThreshold':0x12c,'maxZThreshold':0x258,'vxOffset':0xc8,'vyOffset':0x15e,'VZ':{
'range':0x190,'min':0xfa
},'VY':{
'range':0x3e8,'min':0xc8
},'VX':{
'range':0x578,'min':0x2bc
},'currentVelocity':new Vector3(0x0,0x0,0x0),'countCatch':0x0,'countDown':0x4,'startCountdown':!0x1,'isOver':!0x1,'init':function(_0x2433d9,_0x3a05c1,_0x4a4fac){
this['parent'](_0x2433d9,_0x3a05c1,_0x4a4fac);
ig['global']['wm']||(this['createGreyBg'](),this['stadiumImg']=ig['CallAsset']['addImage'](this['centerX'],0.65*this['gh'],'stadium'),this['stadiumImg']['anchor']['setTo'](0.5,0x1),this['gBG']['add'](this['stadiumImg']),this['grassImg']=ig['CallAsset']['addImage'](this['centerX'],0.63*this['gh'],'grass'),this['grassImg']['anchor']['setTo'](0.5,0.02),this['gBG']['add'](this['grassImg']),this['bg']=ig['game']['spawnEntity'](EntityManualDrawEntity,0.1,0.1,{
'isResponsive':!0x1
}),this['bg']['inputEnabled']=!0x0,this['bg']['setShape'](ig['system']['width'],ig['system']['height']),this['bg']['drawShape']=function(){
if(this['debugShape']){
var _0x4bdc9f=ig['game']['geom']['rectangle'](0x0,0x0,this['width'],this['height']);
ig['game']['geomDebug']['rect'](_0x4bdc9f,'red',0.5);

}
}['bind'](this['bg']),this['gBG']['add'](this['bg']),this['gInGame']=ig['game']['addGroup'](0x0,0x0,{

},EntityIngameGroup),this['gUI']=ig['game']['addGroup'](),this['gHeader']=ig['game']['addGroup'](0x0,0x0,{
'isResponsive':!0x1,'pauseMode':!0x0
},EntityMenuHeader),this['gUI']['add'](this['gHeader']),this['create'](),this['countDownText']=ig['game']['addText'](this['centerX'],this['opponent']['y']-this['opponent']['size']['y']-0x32,'',0x64,fonts['font1']),this['countDownText']['anchor']['setTo'](0.5),this['countDownText']['y']-=0.5*this['countDownText']['size']['y'],this['countDownText']['stroke']='#0A79C6',this['countDownText']['strokeThickness']=0x5,this['gUI']['add'](this['countDownText']),this['gCont']['add'](this['gInGame']),this['gCont']['add'](this['gUI']),this['updateOnOrientationChange'](),ig['game']['sessionData']['firstTime']&&(this['pauseGame'](),this['timeEvent']['add'](0.1,function(){
this['createTutorBoard']();

},this)),this['timeEvent']['add'](0.1,function(){
this['player']['tweenIn']();

},this));

},'create':function(){
this['gameOver']=this['gamePaused']=this['gameStart']=!0x1;
this['chance']=ig['GameData']['chance'];
this['opponent']=ig['CallAsset']['addFrame'](this['centerX'],0.75*this['gh'],'ingame/player-ball/0',{

},EntityOpponent);
this['opponent']['anchor']['setTo'](0.5,0x1);
this['gInGame']['add'](this['opponent']);
this['createBall']();
this['goal']=ig['game']['spawnEntity'](EntityBackground,this['centerX'],this['centerY']);
this['goal']['anchor']['setTo'](0.5);
this['gInGame']['add'](this['goal']);
this['player']||(this['player']=ig['CallAsset']['addFrame'](0.65*this['gw'],this['centerY'],'ingame/gloves',{
'enable':!0x1
},EntityPlayer),this['gInGame']['add'](this['player']));
ig['ballHelper']=new ig['BallTrackingHelper'](this['ball'],this['player'],this['goal'],this['opponent']);
this['updateOnOrientationChange']();

},'createBall':function(){
this['ball']&&this['ball']['kill']();
this['ballShadow']&&this['ballShadow']['kill']();
this['ball']=ig['CallAsset']['addFrame'](this['opponent']['x'],this['opponent']['y']-0.8*this['opponent']['height'],'ingame/ball/0',{

},EntityBall);
this['ball']['visible']=!0x1;
this['ball']['anchor']['setTo'](0.5);
this['gInGame']['add'](this['ball']);
this['ballShadow']=ig['game']['spawnEntity'](EntityManualDrawEntity,0x0,0x0);
this['ballShadow']['setShape'](0xa,0xa);
this['ballShadow']['visible']=!0x1;
this['ballShadow']['drawShape']=function(){
var _0x13fae6=ig['game']['geom']['circle'](this['anchor']['x']*this['width'],this['anchor']['y']*this['height'],this['width']);
ig['game']['geomDebug']['circle'](_0x13fae6,'black',0.3*ig['system']['context']['globalAlpha']);

}['bind'](this['ballShadow']);
this['ballShadow']['pos3D']=new Vector3(0x0,0x0,0x0);
this['gInGame']['add'](this['ballShadow']);
ig['ballHelper']&&(ig['ballHelper']['ball']=this['ball']);

},'createNotifBoard':function(){
this['pauseGame']();
this['greyBg']['visible']=!0x0;
this['notifBoard']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityNotifBoard);
this['gFront']['add'](this['notifBoard']);

},'createTutorBoard':function(){
this['greyBg']['visible']=!0x0;
this['tutorBoard']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityTutorBoard);
this['gFront']['add'](this['tutorBoard']);

},'updateOnOrientationChange':function(){
this['parent']();
var _0x282818=ig['system']['width']/this['bg']['width'],_0x2d12a2=ig['system']['height']/this['bg']['height'];
this['bg']['setShape'](ig['system']['width'],ig['system']['height']);
var _0x53676c=(ig['system']['height']-this['gh'])/0x2,_0x2d12a2=this['gh']-this['grassImg']['y']+_0x53676c,_0x282818=ig['system']['width']/this['grassImg']['width'],_0x2d12a2=_0x2d12a2/(this['grassImg']['height']*(0x1-this['grassImg']['anchor']['y'])),_0x282818=Math['max'](_0x282818,_0x2d12a2);
this['grassImg']['scale']['setTo'](_0x282818);
Math['max'](ig['system']['width']/this['stadiumImg']['width'],(this['grassImg']['y']+_0x53676c)/this['stadiumImg']['height']);
this['stadiumImg']['scale']['setTo'](_0x282818);
this['gHeader']['x']=ig['system']['width']/0x2;
this['opponent']['y']=0.75*this['gh'];
this['countDownText']&&(this['countDownText']['y']=this['opponent']['y']-this['opponent']['size']['y']-0x32-0.5*this['countDownText']['height']);
this['ball']['thrown']||(this['ball']['y']=this['opponent']['y']-0.95*this['opponent']['height'],this['ball']['x']=this['opponent']['x']-0.35*this['opponent']['width']);

},'setInitialKickVelocity':function(){
this['tutorialDone']=!0x0;
if(0x2<ig['GameData']['countCatch']){
var _0x3b37e6=Math['random']()*(this['VZ']['range']-0x12c)+(this['VZ']['min']-0x28),_0x282d39=Math['random']()*(this['VX']['range']-0x1c2)-(this['VX']['min']-0xe1);
0x21c<_0x282d39?_0x282d39-=0x32:-0x21c>_0x282d39&&(_0x282d39+=0x32);

}else _0x3b37e6=Math['random']()*(this['VZ']['range']-0x190)+(this['VZ']['min']-0x28),_0x282d39=Math['random']()*(this['VX']['range']-0x352)-(this['VX']['min']-0x1a9);
if(_0x3b37e6>this['midZThreshold']){
_0x3b37e6>this['maxZThreshold']&&(this['VY']['range']+=this['vxOffset'],this['VY']['min']+=this['vxOffset']);
var _0x23c473=Math['random']()*this['VY']['range']+this['VY']['min'];

}else _0x23c473=Math['random']()*(this['VY']['range']-this['vyOffset'])+this['VY']['min'];
this['currentVelocity']['x']=_0x282d39;
this['currentVelocity']['y']=_0x23c473;
this['currentVelocity']['z']=_0x3b37e6;

},'throwBall':function(){
this['ball']['oriPosY']=this['ball']['y'];
this['ball']['throw'](this['currentVelocity']);

},'tweenCountDown':function(){
this['countDownText']['scale']['setTo'](0x2);
new ig['TweenDef'](this['countDownText']['scale'])['to']({
'x':0x1,'y':0x1
},0x12c)['start']();

},'startGame':function(){
this['countDownText']['visible']=!0x1;
this['gameStart']=!0x0;
this['player']['enable']=!0x0;
this['greyBg']['visible']=!0x1;
this['opponent']['throwBall']();

},'pauseGame':function(){
this['gamePaused']=!0x0;
this['ball']['currentAnim']&&this['ball']['currentAnim']['pause']();
this['opponent']['currentAnim']&&this['opponent']['currentAnim']['pause']();

},'resumeGame':function(){
this['gamePaused']=!0x1;
this['ball']['currentAnim']&&this['ball']['currentAnim']['resume']();
this['opponent']['currentAnim']&&this['opponent']['currentAnim']['resume']();

},'restartGame':function(){
this['opponent']['kill']();
this['goal']['kill']();
this['textRibbon']['kill']();
this['create']();
this['countDownText']['visible']=!0x0;
this['countDownText']['setText']('');
this['isOver']=!0x1;
this['player']['enable']=!0x0;
this['countDown']=0x1;

},'gameEnd':function(){
csound['sfxPlay']('cheer');
this['gameOver']=!0x0;
this['greyBg']['visible']=!0x0;
ig['game']['sessionData']['highscore']<ig['GameData']['countCatch']&&(ig['game']['sessionData']['highscore']=ig['GameData']['countCatch'],ig['game']['save']('highscore',ig['game']['sessionData']['highscore']));
this['resultBoard']=ig['game']['addGroup'](this['centerX'],this['centerY'],{

},EntityGameendBoard);
this['add'](this['resultBoard']);

},'nextGame':function(_0x31c7b9){
if(!this['isOver']){
this['isOver']=!0x0;
_0x31c7b9=_0x31c7b9?ig['game']['rnd']['pick'](_STRINGS['Game']['successRibbon']):ig['game']['rnd']['pick'](_STRINGS['Game']['failRibbon']);
this['textRibbon']=ig['CallAsset']['addFrameImage'](this['centerX'],this['opponent']['y']-this['opponent']['size']['y']-0x32,'ingame/text-bg');
this['textRibbon']['y']-=0.5*this['textRibbon']['size']['y'];
this['textRibbon']['anchor']['setTo'](0.5);
this['textRibbon']['scale']['setTo'](0.01);
this['textRibbon']['visible']=!0x1;
this['gUI']['add'](this['textRibbon']);
this['ribbonText']=ig['game']['addText'](0x0,0x5,_0x31c7b9,0.8*this['textRibbon']['height'],fonts['font3']);
this['ribbonText']['anchor']['setTo'](0.5);
this['textRibbon']['addChild'](this['ribbonText']);
this['ribbonText']['updateText']();
this['timeEvent']['add'](0.15,function(){
this['textRibbon']['visible']=!0x0;

},this);
_0x31c7b9=0.8*this['textRibbon']['width'];
this['ribbonText']['width']>_0x31c7b9&&(this['ribbonText']['fontSize']*=_0x31c7b9/this['ribbonText']['width']);
_0x31c7b9=0x1;
var _0x2156ad=0.9*ig['system']['width'];
this['textRibbon']['width']>_0x2156ad&&(_0x31c7b9=_0x2156ad/this['textRibbon']['width']);
_0x31c7b9=[1.2,_0x31c7b9];
new ig['TweenDef'](this['textRibbon']['scale'])['to']({
'x':_0x31c7b9,'y':_0x31c7b9
},0x96)['delay'](0x96)['onComplete'](function(){
this['timeEvent']['add'](1.5,function(){
this['restartGame']();

},this);

}['bind'](this))['start']();

}
},'update':function(){
this['parent']();
if(!ig['game']['transition']['isRunning']&&!this['gamePaused'])if(ig['GameData']['gameStart']){
if(0x0<this['countDown']){
this['countDown']-=ig['system']['tick'];
if(0x1>this['countDown']){
var _0x34f57b=_STRINGS['Game']['ready'];
0x0>=this['countDown']&&(_0x34f57b=_STRINGS['Game']['start']);

}_0x34f57b!=this['countDownText']['showText']&&(this['countDownText']['setText'](_0x34f57b),this['tweenCountDown'](),0x0>=this['countDown']&&this['timeEvent']['add'](0x1,function(){
this['startGame']();

},this));

}
}else if(!this['gameStart']&&(ig['game']['transition']&&!ig['game']['transition']['isClosed']&&!ig['game']['transition']['isRunning']&&(this['startCountdown']=!0x0),this['startCountdown'])){
this['countDown']-=ig['system']['tick'];
var _0x34f57b=Math['floor'](this['countDown']),_0xa61402=this['countDownText']['showText'];
0x1>=this['countDown']&&(_0x34f57b=_STRINGS['Game']['start'],0x0>=this['countDown']&&(ig['GameData']['gameStart']=!0x0,this['startGame']()));
_0x34f57b!=_0xa61402&&(isNaN(_0x34f57b)?csound['sfxPlay']('whistle'):csound['sfxPlay']('beep'),this['countDownText']['setText'](_0x34f57b+''),this['tweenCountDown']());

}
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
ig['module']('game.main')['requires']('impact.game','plugins.addon.state-addon','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.vector3','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.mainmenu','game.levels.gameplay')['defines'](function(){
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
'name':'MJS-Quarterback-Catch','version':'1.0.2','frameworkVersion':'1.0.17','sessionData':{

},'io':null,'paused':![],'tweens':null,'soundMute':![],'init':function(){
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
'sound':0.5,'music':0.5,'bgmMute':![],'sfxMute':![],'level':0x1,'highscore':0x0,'firstTime':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x6481e4=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x6481e4,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x6481e4);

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

}catch(_0x414c2b){
console['log'](_0x414c2b);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
this['director']=new ig['Director'](this,[LevelOpening,LevelMainmenu,LevelGameplay]);
if(this['sessionData']['bgmMute']&&this['sessionData']['sfxMute']){
this['soundMute']=!![];

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0xe86e5a){
console['log'](_0xe86e5a);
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

},'showOverlay':function(_0x172a85){
for(i=0x0;
i<_0x172a85['length'];
i++){
if($('#'+_0x172a85[i]))$('#'+_0x172a85[i])['show']();
if(document['getElementById'](_0x172a85[i]))document['getElementById'](_0x172a85[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x5c39eb){
for(i=0x0;
i<_0x5c39eb['length'];
i++){
if($('#'+_0x5c39eb[i]))$('#'+_0x5c39eb[i])['hide']();
if(document['getElementById'](_0x5c39eb[i]))document['getElementById'](_0x5c39eb[i])['style']['visibility']='hidden';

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
for(var _0x21ad43=0x0;
_0x21ad43<this['entities']['length'];
_0x21ad43++){
if(this['entities'][_0x21ad43]['ignorePause']){
this['entities'][_0x21ad43]['update']();

}
}
},'checkWhilePaused':function(){
var _0x2c5749={

};
for(var _0x1c3c2d=0x0;
_0x1c3c2d<this['entities']['length'];
_0x1c3c2d++){
var _0x1836b9=this['entities'][_0x1c3c2d];
if(_0x1836b9['ignorePause']){
if(_0x1836b9['type']==ig['Entity']['TYPE']['NONE']&&_0x1836b9['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1836b9['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x586e43={

},_0x49c23f=Math['floor'](_0x1836b9['pos']['x']/this['cellSize']),_0xda4a6a=Math['floor'](_0x1836b9['pos']['y']/this['cellSize']),_0x501c6a=Math['floor']((_0x1836b9['pos']['x']+_0x1836b9['size']['x'])/this['cellSize'])+0x1,_0x185066=Math['floor']((_0x1836b9['pos']['y']+_0x1836b9['size']['y'])/this['cellSize'])+0x1;
for(var _0x2674e9=_0x49c23f;
_0x2674e9<_0x501c6a;
_0x2674e9++){
for(var _0x3dfe46=_0xda4a6a;
_0x3dfe46<_0x185066;
_0x3dfe46++){
if(!_0x2c5749[_0x2674e9]){
_0x2c5749[_0x2674e9]={

};
_0x2c5749[_0x2674e9][_0x3dfe46]=[_0x1836b9];

}else if(!_0x2c5749[_0x2674e9][_0x3dfe46]){
_0x2c5749[_0x2674e9][_0x3dfe46]=[_0x1836b9];

}else{
var _0x5ad330=_0x2c5749[_0x2674e9][_0x3dfe46];
for(var _0x5c621d=0x0;
_0x5c621d<_0x5ad330['length'];
_0x5c621d++){
if(_0x1836b9['touches'](_0x5ad330[_0x5c621d])&&!_0x586e43[_0x5ad330[_0x5c621d]['id']]){
_0x586e43[_0x5ad330[_0x5c621d]['id']]=!![];
ig['Entity']['checkPair'](_0x1836b9,_0x5ad330[_0x5c621d]);

}
}_0x5ad330['push'](_0x1836b9);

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

},'clearCanvas':function(_0x11d448,_0x13a4ad,_0x5818b8){
var _0x199f09=_0x11d448['canvas'];
_0x11d448['clearRect'](0x0,0x0,_0x13a4ad,_0x5818b8);
_0x199f09['style']['display']='none';
_0x199f09['offsetHeight'];
_0x199f09['style']['display']='inherit';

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
},'debugCL':function(_0x315167){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x315167);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x315167);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x315167);

}this['debugLine']++;

}console['log'](_0x315167);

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
var _0x1be175=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x1be175,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x1be175,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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
