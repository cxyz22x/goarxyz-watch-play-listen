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
'Loading':'LOADING','LogoLine1':'Some\x20text\x20here','LogoLine2':'','LogoLine3':'none','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','GameOver':'GAME\x20OVER','Score':'Score','HighScore':'High\x20Score','Time':'Time','Paused':'PAUSED','SelectTheme':'Selected','Best':'BEST\x20\x20','New':'NEW\x20HIGH\x20SCORE','Settings':'SETTINGS','Ok':'OK','ButtonLabels':{
'Play':'PLAY','Continue':'Continue','Home':'Home','Replay':'Replay','Theme':'Theme','MoreGames':'MORE\x20GAMES','SelectTheme':'Select','BuyTheme':'Buy\x20for','Settings':'SETTINGS'
},'Tutorial':{
'FirstInstructionLine1':'Drag\x20and\x20drop\x20the\x20pieces','FirstInstructionLine2':'into\x20empty\x20slots\x20on\x20the\x20board','SecondInstructionLine1':'Create\x20full\x20rows\x20to\x20eliminate\x20tiles.','SecondInstructionLine2':'You\x20score\x20when\x20a\x20row\x20is\x20cleared','ThirdInstructionLine1':'Clear\x202\x20or\x20more\x20rows\x20with\x20a\x20single','ThirdInstructionLine2':'move\x20for\x20bonus\x20combo\x20points.','ThirdInstructionLine3':'Money\x20drops\x20with\x20every\x20combo\x20created.'
}
},'Results':{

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
'Version':'1.0.0','Build':'5','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'32px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x160620=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x7143fd=_0x160620['MobileAdInGamePreroll'],_0x4b203c=_0x7143fd+_0x160620['MobileAdInGamePreroll2'],_0x160620=_0x4b203c+_0x160620['MobileAdInGamePreroll3'],_0x486202=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x486202),_0x486202<=_0x7143fd?this['selectedOverlayName']='MobileAdInGamePreroll':_0x486202<=_0x4b203c?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x486202<=_0x160620&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1ad3cc){
var _0x24ba32=_0x1ad3cc,_0x265227=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x24ba32+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x24ba32--,0x0>_0x24ba32&&(clearInterval(_0x265227),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x33cb3f=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x2159a8=_0x33cb3f['MobileAdInGameHeader'],_0xfad34f=_0x2159a8+_0x33cb3f['MobileAdInGameHeader2'],_0x33cb3f=_0xfad34f+_0x33cb3f['MobileAdInGameHeader3'],_0x2f00bc=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2f00bc),_0x2f00bc<=_0x2159a8?this['selectedOverlayName']='MobileAdInGameHeader':_0x2f00bc<=_0xfad34f?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2f00bc<=_0x33cb3f&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4c7389){
var _0x2fc56b=setInterval(function(){
_0x4c7389--,0x0>_0x4c7389&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x2fc56b));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0xcd8cb5=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x2c3abd=_0xcd8cb5['MobileAdInGameFooter'],_0x3531c2=_0x2c3abd+_0xcd8cb5['MobileAdInGameFooter2'],_0xcd8cb5=_0x3531c2+_0xcd8cb5['MobileAdInGameFooter3'],_0x5699ea=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5699ea),_0x5699ea<=_0x2c3abd?this['selectedOverlayName']='MobileAdInGameFooter':_0x5699ea<=_0x3531c2?this['selectedOverlayName']='MobileAdInGameFooter2':_0x5699ea<=_0xcd8cb5&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x35f15c){
var _0x26584e=setInterval(function(){
_0x35f15c--,0x0>_0x35f15c&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x26584e));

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
var _0x2c2fa7=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x531ba0=_0x2c2fa7['MobileAdInGameEnd'],_0x38d43c=_0x531ba0+_0x2c2fa7['MobileAdInGameEnd2'],_0x2c2fa7=_0x38d43c+_0x2c2fa7['MobileAdInGameEnd3'],_0x5831de=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5831de),_0x5831de<=_0x531ba0?this['selectedOverlayName']='MobileAdInGameEnd':_0x5831de<=_0x38d43c?this['selectedOverlayName']='MobileAdInGameEnd2':_0x5831de<=_0x2c2fa7&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3feb07){
var _0x9fd2f2=_0x3feb07,_0x26179d=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x9fd2f2+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x9fd2f2--,0x0>_0x9fd2f2&&(clearInterval(_0x26179d),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x42ee8d,_0x2cc276){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x42ee8d['document']?_0x2cc276(_0x42ee8d,!0x0):function(_0x5c2ad9){
if(!_0x5c2ad9['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x2cc276(_0x5c2ad9);

}:_0x2cc276(_0x42ee8d);

}('undefined'!=typeof window?window:this,function(_0x145264,_0x4d29f5){
function _0x4e7061(_0x4a6030,_0x3d4731){
_0x3d4731=_0x3d4731||_0x531db6;
var _0x131486=_0x3d4731['createElement']('script');
_0x131486['text']=_0x4a6030,_0x3d4731['head']['appendChild'](_0x131486)['parentNode']['removeChild'](_0x131486);

}function _0x39dfce(_0x406318){
var _0x98409=!!_0x406318&&'length'in _0x406318&&_0x406318['length'],_0x562922=_0x2f3eb0['type'](_0x406318);
return'function'!==_0x562922&&!_0x2f3eb0['isWindow'](_0x406318)&&('array'===_0x562922||0x0===_0x98409||'number'==typeof _0x98409&&0x0<_0x98409&&_0x98409-0x1 in _0x406318);

}function _0x5bb5e8(_0x46afeb,_0x5249be){
return _0x46afeb['nodeName']&&_0x46afeb['nodeName']['toLowerCase']()===_0x5249be['toLowerCase']();

}function _0x45d281(_0x116a97,_0x5028a1,_0x24b969){
return _0x2f3eb0['isFunction'](_0x5028a1)?_0x2f3eb0['grep'](_0x116a97,function(_0x375374,_0x4092d){
return!!_0x5028a1['call'](_0x375374,_0x4092d,_0x375374)!==_0x24b969;

}):_0x5028a1['nodeType']?_0x2f3eb0['grep'](_0x116a97,function(_0x1a9236){
return _0x1a9236===_0x5028a1!==_0x24b969;

}):'string'!=typeof _0x5028a1?_0x2f3eb0['grep'](_0x116a97,function(_0x4144dd){
return-0x1<_0xaa575f['call'](_0x5028a1,_0x4144dd)!==_0x24b969;

}):_0x3739b2['test'](_0x5028a1)?_0x2f3eb0['filter'](_0x5028a1,_0x116a97,_0x24b969):(_0x5028a1=_0x2f3eb0['filter'](_0x5028a1,_0x116a97),_0x2f3eb0['grep'](_0x116a97,function(_0x56a78e){
return-0x1<_0xaa575f['call'](_0x5028a1,_0x56a78e)!==_0x24b969&&0x1===_0x56a78e['nodeType'];

}));

}function _0x528702(_0x4e9f67,_0x33a54f){
for(;
(_0x4e9f67=_0x4e9f67[_0x33a54f])&&0x1!==_0x4e9f67['nodeType'];
);
return _0x4e9f67;

}function _0x5b875b(_0x37744a){
return _0x37744a;

}function _0x32b4da(_0x3b0088){
throw _0x3b0088;

}function _0x34bd6b(_0x406bf3,_0x44a88c,_0x3a084d,_0x5775bb){
var _0x352eae;
try{
_0x406bf3&&_0x2f3eb0['isFunction'](_0x352eae=_0x406bf3['promise'])?_0x352eae['call'](_0x406bf3)['done'](_0x44a88c)['fail'](_0x3a084d):_0x406bf3&&_0x2f3eb0['isFunction'](_0x352eae=_0x406bf3['then'])?_0x352eae['call'](_0x406bf3,_0x44a88c,_0x3a084d):_0x44a88c['apply'](void 0x0,[_0x406bf3]['slice'](_0x5775bb));

}catch(_0x21d2bc){
_0x3a084d['apply'](void 0x0,[_0x21d2bc]);

}
}function _0x22f92e(){
_0x531db6['removeEventListener']('DOMContentLoaded',_0x22f92e),_0x145264['removeEventListener']('load',_0x22f92e),_0x2f3eb0['ready']();

}function _0x2ec2ed(){
this['expando']=_0x2f3eb0['expando']+_0x2ec2ed['uid']++;

}function _0x17da77(_0x1cb2e9,_0x4d5fb2,_0x2c4bd2){
var _0x3f9492;
if(void 0x0===_0x2c4bd2&&0x1===_0x1cb2e9['nodeType']){
if(_0x3f9492='data-'+_0x4d5fb2['replace'](_0x16d64c,'-$&')['toLowerCase'](),_0x2c4bd2=_0x1cb2e9['getAttribute'](_0x3f9492),'string'==typeof _0x2c4bd2){
try{
_0x2c4bd2='true'===_0x2c4bd2||'false'!==_0x2c4bd2&&('null'===_0x2c4bd2?null:_0x2c4bd2===+_0x2c4bd2+''?+_0x2c4bd2:_0x39b0e6['test'](_0x2c4bd2)?JSON['parse'](_0x2c4bd2):_0x2c4bd2);

}catch(_0x387043){

}_0x2b1bf9['set'](_0x1cb2e9,_0x4d5fb2,_0x2c4bd2);

}else _0x2c4bd2=void 0x0;

}return _0x2c4bd2;

}function _0x2930d0(_0x51d73a,_0x4702d1,_0x4ed610,_0x3d708a){
var _0x4386d6,_0x1b237e=0x1,_0x5e7d13=0x14,_0x591f0b=_0x3d708a?function(){
return _0x3d708a['cur']();

}:function(){
return _0x2f3eb0['css'](_0x51d73a,_0x4702d1,'');

},_0x15f55f=_0x591f0b(),_0x59aba3=_0x4ed610&&_0x4ed610[0x3]||(_0x2f3eb0['cssNumber'][_0x4702d1]?'':'px'),_0x1e1379=(_0x2f3eb0['cssNumber'][_0x4702d1]||'px'!==_0x59aba3&&+_0x15f55f)&&_0x3955a4['exec'](_0x2f3eb0['css'](_0x51d73a,_0x4702d1));
if(_0x1e1379&&_0x1e1379[0x3]!==_0x59aba3){
_0x59aba3=_0x59aba3||_0x1e1379[0x3],_0x4ed610=_0x4ed610||[],_0x1e1379=+_0x15f55f||0x1;
do _0x1b237e=_0x1b237e||'.5',_0x1e1379/=_0x1b237e,_0x2f3eb0['style'](_0x51d73a,_0x4702d1,_0x1e1379+_0x59aba3);
while(_0x1b237e!==(_0x1b237e=_0x591f0b()/_0x15f55f)&&0x1!==_0x1b237e&&--_0x5e7d13);

}return _0x4ed610&&(_0x1e1379=+_0x1e1379||+_0x15f55f||0x0,_0x4386d6=_0x4ed610[0x1]?_0x1e1379+(_0x4ed610[0x1]+0x1)*_0x4ed610[0x2]:+_0x4ed610[0x2],_0x3d708a&&(_0x3d708a['unit']=_0x59aba3,_0x3d708a['start']=_0x1e1379,_0x3d708a['end']=_0x4386d6)),_0x4386d6;

}function _0x22064b(_0xe0433c,_0x562c6e){
for(var _0x5f3015,_0x7717ba,_0x1ea8cc=[],_0x11f96c=0x0,_0x1dcd41=_0xe0433c['length'];
_0x11f96c<_0x1dcd41;
_0x11f96c++)if(_0x7717ba=_0xe0433c[_0x11f96c],_0x7717ba['style']){
if(_0x5f3015=_0x7717ba['style']['display'],_0x562c6e){
if('none'===_0x5f3015&&(_0x1ea8cc[_0x11f96c]=_0x44b7c0['get'](_0x7717ba,'display')||null,_0x1ea8cc[_0x11f96c]||(_0x7717ba['style']['display']='')),''===_0x7717ba['style']['display']&&_0x12346b(_0x7717ba)){
_0x5f3015=_0x1ea8cc;
var _0x3f91af=_0x11f96c,_0xfb4eec,_0x374a13=void 0x0;
_0xfb4eec=_0x7717ba['ownerDocument'];
var _0x5211bf=_0x7717ba['nodeName'];
_0xfb4eec=(_0x7717ba=_0x14007d[_0x5211bf])?_0x7717ba:(_0x374a13=_0xfb4eec['body']['appendChild'](_0xfb4eec['createElement'](_0x5211bf)),_0x7717ba=_0x2f3eb0['css'](_0x374a13,'display'),_0x374a13['parentNode']['removeChild'](_0x374a13),'none'===_0x7717ba&&(_0x7717ba='block'),_0x14007d[_0x5211bf]=_0x7717ba,_0x7717ba),_0x5f3015[_0x3f91af]=_0xfb4eec;

}
}else'none'!==_0x5f3015&&(_0x1ea8cc[_0x11f96c]='none',_0x44b7c0['set'](_0x7717ba,'display',_0x5f3015));

}for(_0x11f96c=0x0;
_0x11f96c<_0x1dcd41;
_0x11f96c++)null!=_0x1ea8cc[_0x11f96c]&&(_0xe0433c[_0x11f96c]['style']['display']=_0x1ea8cc[_0x11f96c]);
return _0xe0433c;

}function _0x30edf6(_0x4bbe87,_0x29da1a){
var _0x6dd16a;
return _0x6dd16a='undefined'!=typeof _0x4bbe87['getElementsByTagName']?_0x4bbe87['getElementsByTagName'](_0x29da1a||'*'):'undefined'!=typeof _0x4bbe87['querySelectorAll']?_0x4bbe87['querySelectorAll'](_0x29da1a||'*'):[],void 0x0===_0x29da1a||_0x29da1a&&_0x5bb5e8(_0x4bbe87,_0x29da1a)?_0x2f3eb0['merge']([_0x4bbe87],_0x6dd16a):_0x6dd16a;

}function _0x28f063(_0x4757a9,_0x519920){
for(var _0x4fd3b3=0x0,_0x3c58ae=_0x4757a9['length'];
_0x4fd3b3<_0x3c58ae;
_0x4fd3b3++)_0x44b7c0['set'](_0x4757a9[_0x4fd3b3],'globalEval',!_0x519920||_0x44b7c0['get'](_0x519920[_0x4fd3b3],'globalEval'));

}function _0xaf9c46(_0x3ba10a,_0x3fcfd3,_0x405aa2,_0x201187,_0x4d2cf1){
for(var _0x534cea,_0x4bcea2,_0x4748b7,_0x5d34b4,_0x4ade04=_0x3fcfd3['createDocumentFragment'](),_0x514e9e=[],_0x250d66=0x0,_0x16a623=_0x3ba10a['length'];
_0x250d66<_0x16a623;
_0x250d66++)if(_0x534cea=_0x3ba10a[_0x250d66],_0x534cea||0x0===_0x534cea){
if('object'===_0x2f3eb0['type'](_0x534cea))_0x2f3eb0['merge'](_0x514e9e,_0x534cea['nodeType']?[_0x534cea]:_0x534cea);
else{
if(_0x2d1652['test'](_0x534cea)){
_0x4bcea2=_0x4bcea2||_0x4ade04['appendChild'](_0x3fcfd3['createElement']('div')),_0x4748b7=(_0x52d133['exec'](_0x534cea)||['',''])[0x1]['toLowerCase'](),_0x4748b7=_0x4bf3d7[_0x4748b7]||_0x4bf3d7['_default'],_0x4bcea2['innerHTML']=_0x4748b7[0x1]+_0x2f3eb0['htmlPrefilter'](_0x534cea)+_0x4748b7[0x2];
for(_0x4748b7=_0x4748b7[0x0];
_0x4748b7--;
)_0x4bcea2=_0x4bcea2['lastChild'];
_0x2f3eb0['merge'](_0x514e9e,_0x4bcea2['childNodes']),_0x4bcea2=_0x4ade04['firstChild'],_0x4bcea2['textContent']='';

}else _0x514e9e['push'](_0x3fcfd3['createTextNode'](_0x534cea));

}
}_0x4ade04['textContent']='';
for(_0x250d66=0x0;
_0x534cea=_0x514e9e[_0x250d66++];
)if(_0x201187&&-0x1<_0x2f3eb0['inArray'](_0x534cea,_0x201187))_0x4d2cf1&&_0x4d2cf1['push'](_0x534cea);
else{
if(_0x5d34b4=_0x2f3eb0['contains'](_0x534cea['ownerDocument'],_0x534cea),_0x4bcea2=_0x30edf6(_0x4ade04['appendChild'](_0x534cea),'script'),_0x5d34b4&&_0x28f063(_0x4bcea2),_0x405aa2){
for(_0x4748b7=0x0;
_0x534cea=_0x4bcea2[_0x4748b7++];
)_0x1f45a5['test'](_0x534cea['type']||'')&&_0x405aa2['push'](_0x534cea);

}
}return _0x4ade04;

}function _0x2a5a72(){
return!0x0;

}function _0x2e82f8(){
return!0x1;

}function _0x555f88(){
try{
return _0x531db6['activeElement'];

}catch(_0x2d045c){

}
}function _0x439294(_0x5f9e01,_0x1125da,_0x28f6b0,_0x463277,_0xf00d9d,_0x3f7a3f){
var _0x17fc46,_0x3ba52c;
if('object'==typeof _0x1125da){
'string'!=typeof _0x28f6b0&&(_0x463277=_0x463277||_0x28f6b0,_0x28f6b0=void 0x0);
for(_0x3ba52c in _0x1125da)_0x439294(_0x5f9e01,_0x3ba52c,_0x28f6b0,_0x463277,_0x1125da[_0x3ba52c],_0x3f7a3f);
return _0x5f9e01;

}if(null==_0x463277&&null==_0xf00d9d?(_0xf00d9d=_0x28f6b0,_0x463277=_0x28f6b0=void 0x0):null==_0xf00d9d&&('string'==typeof _0x28f6b0?(_0xf00d9d=_0x463277,_0x463277=void 0x0):(_0xf00d9d=_0x463277,_0x463277=_0x28f6b0,_0x28f6b0=void 0x0)),!0x1===_0xf00d9d)_0xf00d9d=_0x2e82f8;
else{
if(!_0xf00d9d)return _0x5f9e01;

}return 0x1===_0x3f7a3f&&(_0x17fc46=_0xf00d9d,_0xf00d9d=function(_0x119b04){
return _0x2f3eb0()['off'](_0x119b04),_0x17fc46['apply'](this,arguments);

},_0xf00d9d['guid']=_0x17fc46['guid']||(_0x17fc46['guid']=_0x2f3eb0['guid']++)),_0x5f9e01['each'](function(){
_0x2f3eb0['event']['add'](this,_0x1125da,_0xf00d9d,_0x463277,_0x28f6b0);

});

}function _0x410330(_0xa0cb27,_0x3a44dc){
return _0x5bb5e8(_0xa0cb27,'table')&&_0x5bb5e8(0xb!==_0x3a44dc['nodeType']?_0x3a44dc:_0x3a44dc['firstChild'],'tr')?_0x2f3eb0('>tbody',_0xa0cb27)[0x0]||_0xa0cb27:_0xa0cb27;

}function _0x300011(_0xb3bf90){
return _0xb3bf90['type']=(null!==_0xb3bf90['getAttribute']('type'))+'/'+_0xb3bf90['type'],_0xb3bf90;

}function _0x55ef43(_0xdcf505){
var _0x1f5d8e=_0x1e1080['exec'](_0xdcf505['type']);
return _0x1f5d8e?_0xdcf505['type']=_0x1f5d8e[0x1]:_0xdcf505['removeAttribute']('type'),_0xdcf505;

}function _0x9017b7(_0x50c7f5,_0x4aade2){
var _0x226183,_0x14395a,_0x7283a0,_0x21a3a6,_0x59f3f8,_0x471b5e;
if(0x1===_0x4aade2['nodeType']){
if(_0x44b7c0['hasData'](_0x50c7f5)&&(_0x226183=_0x44b7c0['access'](_0x50c7f5),_0x14395a=_0x44b7c0['set'](_0x4aade2,_0x226183),_0x471b5e=_0x226183['events']))for(_0x7283a0 in(delete _0x14395a['handle'],_0x14395a['events']={

},_0x471b5e)){
_0x226183=0x0;
for(_0x14395a=_0x471b5e[_0x7283a0]['length'];
_0x226183<_0x14395a;
_0x226183++)_0x2f3eb0['event']['add'](_0x4aade2,_0x7283a0,_0x471b5e[_0x7283a0][_0x226183]);

}_0x2b1bf9['hasData'](_0x50c7f5)&&(_0x21a3a6=_0x2b1bf9['access'](_0x50c7f5),_0x59f3f8=_0x2f3eb0['extend']({

},_0x21a3a6),_0x2b1bf9['set'](_0x4aade2,_0x59f3f8));

}
}function _0x413b50(_0x4b949f,_0x3e3456,_0x19248c,_0x3b6e2f){
_0x3e3456=_0x4b31e7['apply']([],_0x3e3456);
var _0xec9431,_0x2bf303,_0x324f54,_0x4e4117,_0x3288fa=0x0,_0xd597d0=_0x4b949f['length'],_0x299ab3=_0xd597d0-0x1,_0x9f5a43=_0x3e3456[0x0],_0x58299c=_0x2f3eb0['isFunction'](_0x9f5a43);
if(_0x58299c||0x1<_0xd597d0&&'string'==typeof _0x9f5a43&&!_0x44be48['checkClone']&&_0x19449['test'](_0x9f5a43))return _0x4b949f['each'](function(_0x4089c8){
var _0x8ba7d0=_0x4b949f['eq'](_0x4089c8);
_0x58299c&&(_0x3e3456[0x0]=_0x9f5a43['call'](this,_0x4089c8,_0x8ba7d0['html']())),_0x413b50(_0x8ba7d0,_0x3e3456,_0x19248c,_0x3b6e2f);

});
if(_0xd597d0&&(_0xec9431=_0xaf9c46(_0x3e3456,_0x4b949f[0x0]['ownerDocument'],!0x1,_0x4b949f,_0x3b6e2f),_0x2bf303=_0xec9431['firstChild'],0x1===_0xec9431['childNodes']['length']&&(_0xec9431=_0x2bf303),_0x2bf303||_0x3b6e2f)){
_0x2bf303=_0x2f3eb0['map'](_0x30edf6(_0xec9431,'script'),_0x300011);
for(_0x324f54=_0x2bf303['length'];
_0x3288fa<_0xd597d0;
_0x3288fa++)_0x4e4117=_0xec9431,_0x3288fa!==_0x299ab3&&(_0x4e4117=_0x2f3eb0['clone'](_0x4e4117,!0x0,!0x0),_0x324f54&&_0x2f3eb0['merge'](_0x2bf303,_0x30edf6(_0x4e4117,'script'))),_0x19248c['call'](_0x4b949f[_0x3288fa],_0x4e4117,_0x3288fa);
if(_0x324f54){
_0xec9431=_0x2bf303[_0x2bf303['length']-0x1]['ownerDocument'],_0x2f3eb0['map'](_0x2bf303,_0x55ef43);
for(_0x3288fa=0x0;
_0x3288fa<_0x324f54;
_0x3288fa++)_0x4e4117=_0x2bf303[_0x3288fa],_0x1f45a5['test'](_0x4e4117['type']||'')&&!_0x44b7c0['access'](_0x4e4117,'globalEval')&&_0x2f3eb0['contains'](_0xec9431,_0x4e4117)&&(_0x4e4117['src']?_0x2f3eb0['_evalUrl']&&_0x2f3eb0['_evalUrl'](_0x4e4117['src']):_0x4e7061(_0x4e4117['textContent']['replace'](_0x162d29,''),_0xec9431));

}
}return _0x4b949f;

}function _0x3d0bfb(_0x30ae5f,_0x2839f5,_0xc5fff6){
for(var _0x467141=_0x2839f5?_0x2f3eb0['filter'](_0x2839f5,_0x30ae5f):_0x30ae5f,_0x20728d=0x0;
null!=(_0x2839f5=_0x467141[_0x20728d]);
_0x20728d++)_0xc5fff6||0x1!==_0x2839f5['nodeType']||_0x2f3eb0['cleanData'](_0x30edf6(_0x2839f5)),_0x2839f5['parentNode']&&(_0xc5fff6&&_0x2f3eb0['contains'](_0x2839f5['ownerDocument'],_0x2839f5)&&_0x28f063(_0x30edf6(_0x2839f5,'script')),_0x2839f5['parentNode']['removeChild'](_0x2839f5));
return _0x30ae5f;

}function _0x46f578(_0x155c78,_0x4638fd,_0x1e5764){
var _0x2eee91,_0xbd9826,_0x59c555,_0x7d9344,_0x45f1bd=_0x155c78['style'];
return _0x1e5764=_0x1e5764||_0x15fe58(_0x155c78),_0x1e5764&&(_0x7d9344=_0x1e5764['getPropertyValue'](_0x4638fd)||_0x1e5764[_0x4638fd],''!==_0x7d9344||_0x2f3eb0['contains'](_0x155c78['ownerDocument'],_0x155c78)||(_0x7d9344=_0x2f3eb0['style'](_0x155c78,_0x4638fd)),!_0x44be48['pixelMarginRight']()&&_0x3a1b4a['test'](_0x7d9344)&&_0x36e861['test'](_0x4638fd)&&(_0x2eee91=_0x45f1bd['width'],_0xbd9826=_0x45f1bd['minWidth'],_0x59c555=_0x45f1bd['maxWidth'],_0x45f1bd['minWidth']=_0x45f1bd['maxWidth']=_0x45f1bd['width']=_0x7d9344,_0x7d9344=_0x1e5764['width'],_0x45f1bd['width']=_0x2eee91,_0x45f1bd['minWidth']=_0xbd9826,_0x45f1bd['maxWidth']=_0x59c555)),void 0x0!==_0x7d9344?_0x7d9344+'':_0x7d9344;

}function _0x508e3a(_0x4e95ba,_0x49bb98){
return{
'get':function(){
return _0x4e95ba()?void delete this['get']:(this['get']=_0x49bb98)['apply'](this,arguments);

}
};

}function _0x155cf9(_0x27bf0a){
var _0x181321=_0x2f3eb0['cssProps'][_0x27bf0a];
if(!_0x181321){
var _0x181321=_0x2f3eb0['cssProps'],_0x431ac0;
_0x21f05b:if(_0x431ac0=_0x27bf0a,!(_0x431ac0 in _0x38fbdb)){
for(var _0x445d94=_0x431ac0[0x0]['toUpperCase']()+_0x431ac0['slice'](0x1),_0x291639=_0x1074c9['length'];
_0x291639--;
)if(_0x431ac0=_0x1074c9[_0x291639]+_0x445d94,_0x431ac0 in _0x38fbdb)break _0x21f05b;
_0x431ac0=void 0x0;

}_0x181321=_0x181321[_0x27bf0a]=_0x431ac0||_0x27bf0a;

}return _0x181321;

}function _0x2feea8(_0x3901df,_0x43791b,_0x54ccad){
return(_0x3901df=_0x3955a4['exec'](_0x43791b))?Math['max'](0x0,_0x3901df[0x2]-(_0x54ccad||0x0))+(_0x3901df[0x3]||'px'):_0x43791b;

}function _0x3d7739(_0x21a208,_0x1b88d6,_0x5004bb,_0x7d5e5e,_0x104548){
var _0x34c858=0x0;
for(_0x1b88d6=_0x5004bb===(_0x7d5e5e?'border':'content')?0x4:'width'===_0x1b88d6?0x1:0x0;
0x4>_0x1b88d6;
_0x1b88d6+=0x2)'margin'===_0x5004bb&&(_0x34c858+=_0x2f3eb0['css'](_0x21a208,_0x5004bb+_0x16c44b[_0x1b88d6],!0x0,_0x104548)),_0x7d5e5e?('content'===_0x5004bb&&(_0x34c858-=_0x2f3eb0['css'](_0x21a208,'padding'+_0x16c44b[_0x1b88d6],!0x0,_0x104548)),'margin'!==_0x5004bb&&(_0x34c858-=_0x2f3eb0['css'](_0x21a208,'border'+_0x16c44b[_0x1b88d6]+'Width',!0x0,_0x104548))):(_0x34c858+=_0x2f3eb0['css'](_0x21a208,'padding'+_0x16c44b[_0x1b88d6],!0x0,_0x104548),'padding'!==_0x5004bb&&(_0x34c858+=_0x2f3eb0['css'](_0x21a208,'border'+_0x16c44b[_0x1b88d6]+'Width',!0x0,_0x104548)));
return _0x34c858;

}function _0x157510(_0x1535a1,_0x2b1b0e,_0x417c0b){
var _0x36c4db,_0x4242e7=_0x15fe58(_0x1535a1),_0x175f1f=_0x46f578(_0x1535a1,_0x2b1b0e,_0x4242e7),_0x27b35f='border-box'===_0x2f3eb0['css'](_0x1535a1,'boxSizing',!0x1,_0x4242e7);
return _0x3a1b4a['test'](_0x175f1f)?_0x175f1f:(_0x36c4db=_0x27b35f&&(_0x44be48['boxSizingReliable']()||_0x175f1f===_0x1535a1['style'][_0x2b1b0e]),'auto'===_0x175f1f&&(_0x175f1f=_0x1535a1['offset'+_0x2b1b0e[0x0]['toUpperCase']()+_0x2b1b0e['slice'](0x1)]),_0x175f1f=parseFloat(_0x175f1f)||0x0,_0x175f1f+_0x3d7739(_0x1535a1,_0x2b1b0e,_0x417c0b||(_0x27b35f?'border':'content'),_0x36c4db,_0x4242e7)+'px');

}function _0x2b4284(_0x37f67f,_0x495ff3,_0x15f6a3,_0x52e1c3,_0x187e0e){
return new _0x2b4284['prototype']['init'](_0x37f67f,_0x495ff3,_0x15f6a3,_0x52e1c3,_0x187e0e);

}function _0x181f4c(){
_0x2747d7&&(!0x1===_0x531db6['hidden']&&_0x145264['requestAnimationFrame']?_0x145264['requestAnimationFrame'](_0x181f4c):_0x145264['setTimeout'](_0x181f4c,_0x2f3eb0['fx']['interval']),_0x2f3eb0['fx']['tick']());

}function _0x2192a7(){
return _0x145264['setTimeout'](function(){
_0x3d9759=void 0x0;

}),_0x3d9759=_0x2f3eb0['now']();

}function _0x2cd0b5(_0x36d073,_0x5ea4fe){
var _0x592334,_0x5c10a5=0x0,_0xa1de9c={
'height':_0x36d073
};
for(_0x5ea4fe=_0x5ea4fe?0x1:0x0;
0x4>_0x5c10a5;
_0x5c10a5+=0x2-_0x5ea4fe)_0x592334=_0x16c44b[_0x5c10a5],_0xa1de9c['margin'+_0x592334]=_0xa1de9c['padding'+_0x592334]=_0x36d073;
return _0x5ea4fe&&(_0xa1de9c['opacity']=_0xa1de9c['width']=_0x36d073),_0xa1de9c;

}function _0x41c452(_0xf80b07,_0xf8abc6,_0x3ddbd0){
for(var _0x5af62a,_0x385e4e=(_0x43b2df['tweeners'][_0xf8abc6]||[])['concat'](_0x43b2df['tweeners']['*']),_0x75962e=0x0,_0x2e232a=_0x385e4e['length'];
_0x75962e<_0x2e232a;
_0x75962e++)if(_0x5af62a=_0x385e4e[_0x75962e]['call'](_0x3ddbd0,_0xf8abc6,_0xf80b07))return _0x5af62a;

}function _0x43b2df(_0x4efb6c,_0x37f300,_0x3f09aa){
var _0x158486,_0x44b2f7,_0x506ad4=0x0,_0x4f7d55=_0x43b2df['prefilters']['length'],_0x5e298c=_0x2f3eb0['Deferred']()['always'](function(){
delete _0x46f2f8['elem'];

}),_0x46f2f8=function(){
if(_0x44b2f7)return!0x1;
for(var _0x3354ab=_0x3d9759||_0x2192a7(),_0x3354ab=Math['max'](0x0,_0x355451['startTime']+_0x355451['duration']-_0x3354ab),_0x2d81d9=0x1-(_0x3354ab/_0x355451['duration']||0x0),_0x234b12=0x0,_0x25c9b4=_0x355451['tweens']['length'];
_0x234b12<_0x25c9b4;
_0x234b12++)_0x355451['tweens'][_0x234b12]['run'](_0x2d81d9);
return _0x5e298c['notifyWith'](_0x4efb6c,[_0x355451,_0x2d81d9,_0x3354ab]),0x1>_0x2d81d9&&_0x25c9b4?_0x3354ab:(_0x25c9b4||_0x5e298c['notifyWith'](_0x4efb6c,[_0x355451,0x1,0x0]),_0x5e298c['resolveWith'](_0x4efb6c,[_0x355451]),!0x1);

},_0x355451=_0x5e298c['promise']({
'elem':_0x4efb6c,'props':_0x2f3eb0['extend']({

},_0x37f300),'opts':_0x2f3eb0['extend'](!0x0,{
'specialEasing':{

},'easing':_0x2f3eb0['easing']['_default']
},_0x3f09aa),'originalProperties':_0x37f300,'originalOptions':_0x3f09aa,'startTime':_0x3d9759||_0x2192a7(),'duration':_0x3f09aa['duration'],'tweens':[],'createTween':function(_0x5dc166,_0x4451ca){
var _0x94ee79=_0x2f3eb0['Tween'](_0x4efb6c,_0x355451['opts'],_0x5dc166,_0x4451ca,_0x355451['opts']['specialEasing'][_0x5dc166]||_0x355451['opts']['easing']);
return _0x355451['tweens']['push'](_0x94ee79),_0x94ee79;

},'stop':function(_0x1dab1d){
var _0x2e6a94=0x0,_0x2f4b52=_0x1dab1d?_0x355451['tweens']['length']:0x0;
if(_0x44b2f7)return this;
for(_0x44b2f7=!0x0;
_0x2e6a94<_0x2f4b52;
_0x2e6a94++)_0x355451['tweens'][_0x2e6a94]['run'](0x1);
return _0x1dab1d?(_0x5e298c['notifyWith'](_0x4efb6c,[_0x355451,0x1,0x0]),_0x5e298c['resolveWith'](_0x4efb6c,[_0x355451,_0x1dab1d])):_0x5e298c['rejectWith'](_0x4efb6c,[_0x355451,_0x1dab1d]),this;

}
});
_0x37f300=_0x355451['props'],_0x3f09aa=_0x355451['opts']['specialEasing'];
var _0xc8db3,_0x416cde,_0x4120f7,_0x408721;
for(_0x158486 in _0x37f300)if(_0xc8db3=_0x2f3eb0['camelCase'](_0x158486),_0x416cde=_0x3f09aa[_0xc8db3],_0x4120f7=_0x37f300[_0x158486],Array['isArray'](_0x4120f7)&&(_0x416cde=_0x4120f7[0x1],_0x4120f7=_0x37f300[_0x158486]=_0x4120f7[0x0]),_0x158486!==_0xc8db3&&(_0x37f300[_0xc8db3]=_0x4120f7,delete _0x37f300[_0x158486]),_0x408721=_0x2f3eb0['cssHooks'][_0xc8db3],_0x408721&&'expand'in _0x408721){
for(_0x158486 in(_0x4120f7=_0x408721['expand'](_0x4120f7),delete _0x37f300[_0xc8db3],_0x4120f7))_0x158486 in _0x37f300||(_0x37f300[_0x158486]=_0x4120f7[_0x158486],_0x3f09aa[_0x158486]=_0x416cde);

}else _0x3f09aa[_0xc8db3]=_0x416cde;
for(;
_0x506ad4<_0x4f7d55;
_0x506ad4++)if(_0x158486=_0x43b2df['prefilters'][_0x506ad4]['call'](_0x355451,_0x4efb6c,_0x37f300,_0x355451['opts']))return _0x2f3eb0['isFunction'](_0x158486['stop'])&&(_0x2f3eb0['_queueHooks'](_0x355451['elem'],_0x355451['opts']['queue'])['stop']=_0x2f3eb0['proxy'](_0x158486['stop'],_0x158486)),_0x158486;
return _0x2f3eb0['map'](_0x37f300,_0x41c452,_0x355451),_0x2f3eb0['isFunction'](_0x355451['opts']['start'])&&_0x355451['opts']['start']['call'](_0x4efb6c,_0x355451),_0x355451['progress'](_0x355451['opts']['progress'])['done'](_0x355451['opts']['done'],_0x355451['opts']['complete'])['fail'](_0x355451['opts']['fail'])['always'](_0x355451['opts']['always']),_0x2f3eb0['fx']['timer'](_0x2f3eb0['extend'](_0x46f2f8,{
'elem':_0x4efb6c,'anim':_0x355451,'queue':_0x355451['opts']['queue']
})),_0x355451;

}function _0x1f7046(_0x40a325){
return(_0x40a325['match'](_0x112db0)||[])['join']('\x20');

}function _0x11b04b(_0xd55ae4){
return _0xd55ae4['getAttribute']&&_0xd55ae4['getAttribute']('class')||'';

}function _0x5154dd(_0x4ef1af,_0x13842f,_0x170b22,_0x41da0c){
var _0x58ec8e;
if(Array['isArray'](_0x13842f))_0x2f3eb0['each'](_0x13842f,function(_0x3c4ea8,_0x3aa9f0){
_0x170b22||_0x29cefe['test'](_0x4ef1af)?_0x41da0c(_0x4ef1af,_0x3aa9f0):_0x5154dd(_0x4ef1af+'['+('object'==typeof _0x3aa9f0&&null!=_0x3aa9f0?_0x3c4ea8:'')+']',_0x3aa9f0,_0x170b22,_0x41da0c);

});
else{
if(_0x170b22||'object'!==_0x2f3eb0['type'](_0x13842f))_0x41da0c(_0x4ef1af,_0x13842f);
else{
for(_0x58ec8e in _0x13842f)_0x5154dd(_0x4ef1af+'['+_0x58ec8e+']',_0x13842f[_0x58ec8e],_0x170b22,_0x41da0c);

}
}
}function _0x4dce9a(_0x56092c){
return function(_0x393930,_0x2a2128){
'string'!=typeof _0x393930&&(_0x2a2128=_0x393930,_0x393930='*');
var _0x46a14b,_0x3ebea4=0x0,_0x12b73d=_0x393930['toLowerCase']()['match'](_0x112db0)||[];
if(_0x2f3eb0['isFunction'](_0x2a2128)){
for(;
_0x46a14b=_0x12b73d[_0x3ebea4++];
)'+'===_0x46a14b[0x0]?(_0x46a14b=_0x46a14b['slice'](0x1)||'*',(_0x56092c[_0x46a14b]=_0x56092c[_0x46a14b]||[])['unshift'](_0x2a2128)):(_0x56092c[_0x46a14b]=_0x56092c[_0x46a14b]||[])['push'](_0x2a2128);

}
};

}function _0x57bde8(_0xa04337,_0x2a24cc,_0x13e4c8,_0x3df296){
function _0x14a0f0(_0x433187){
var _0x511b91;
return _0x4f2533[_0x433187]=!0x0,_0x2f3eb0['each'](_0xa04337[_0x433187]||[],function(_0x3aea13,_0x44b3cf){
var _0x222df8=_0x44b3cf(_0x2a24cc,_0x13e4c8,_0x3df296);
return'string'!=typeof _0x222df8||_0x508f26||_0x4f2533[_0x222df8]?_0x508f26?!(_0x511b91=_0x222df8):void 0x0:(_0x2a24cc['dataTypes']['unshift'](_0x222df8),_0x14a0f0(_0x222df8),!0x1);

}),_0x511b91;

}var _0x4f2533={

},_0x508f26=_0xa04337===_0x2687a2;
return _0x14a0f0(_0x2a24cc['dataTypes'][0x0])||!_0x4f2533['*']&&_0x14a0f0('*');

}function _0x46a773(_0x9e4f65,_0x1239cf){
var _0x38f4d8,_0x3a587e,_0x1f913e=_0x2f3eb0['ajaxSettings']['flatOptions']||{

};
for(_0x38f4d8 in _0x1239cf)void 0x0!==_0x1239cf[_0x38f4d8]&&((_0x1f913e[_0x38f4d8]?_0x9e4f65:_0x3a587e||(_0x3a587e={

}))[_0x38f4d8]=_0x1239cf[_0x38f4d8]);
return _0x3a587e&&_0x2f3eb0['extend'](!0x0,_0x9e4f65,_0x3a587e),_0x9e4f65;

}var _0x325081=[],_0x531db6=_0x145264['document'],_0x16ee5e=Object['getPrototypeOf'],_0x2bda23=_0x325081['slice'],_0x4b31e7=_0x325081['concat'],_0x43dd73=_0x325081['push'],_0xaa575f=_0x325081['indexOf'],_0x224972={

},_0x3128f1=_0x224972['toString'],_0x469397=_0x224972['hasOwnProperty'],_0x1d6c2e=_0x469397['toString'],_0x462800=_0x1d6c2e['call'](Object),_0x44be48={

},_0x2f3eb0=function(_0x116056,_0x858643){
return new _0x2f3eb0['fn']['init'](_0x116056,_0x858643);

},_0x5b1187=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1f78b5=/^-ms-/,_0x498b77=/-([a-z])/g,_0x2657cf=function(_0x1038bf,_0x5d6147){
return _0x5d6147['toUpperCase']();

};
_0x2f3eb0['fn']=_0x2f3eb0['prototype']={
'jquery':'3.2.1','constructor':_0x2f3eb0,'length':0x0,'toArray':function(){
return _0x2bda23['call'](this);

},'get':function(_0x2ad961){
return null==_0x2ad961?_0x2bda23['call'](this):0x0>_0x2ad961?this[_0x2ad961+this['length']]:this[_0x2ad961];

},'pushStack':function(_0xf5448){
return _0xf5448=_0x2f3eb0['merge'](this['constructor'](),_0xf5448),(_0xf5448['prevObject']=this,_0xf5448);

},'each':function(_0x434ab8){
return _0x2f3eb0['each'](this,_0x434ab8);

},'map':function(_0x20d02d){
return this['pushStack'](_0x2f3eb0['map'](this,function(_0x290ed0,_0x46a1fb){
return _0x20d02d['call'](_0x290ed0,_0x46a1fb,_0x290ed0);

}));

},'slice':function(){
return this['pushStack'](_0x2bda23['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x537592){
var _0x26369a=this['length'];
return _0x537592=+_0x537592+(0x0>_0x537592?_0x26369a:0x0),this['pushStack'](0x0<=_0x537592&&_0x537592<_0x26369a?[this[_0x537592]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x43dd73,'sort':_0x325081['sort'],'splice':_0x325081['splice']
},_0x2f3eb0['extend']=_0x2f3eb0['fn']['extend']=function(){
var _0x580f4e,_0x2d377d,_0x4e5092,_0x14f74d,_0x396ad2,_0x468a61,_0x21a17a=arguments[0x0]||{

},_0x5ab78b=0x1,_0x302b77=arguments['length'],_0x13eb3c=!0x1;
'boolean'==typeof _0x21a17a&&(_0x13eb3c=_0x21a17a,_0x21a17a=arguments[_0x5ab78b]||{

},_0x5ab78b++),'object'==typeof _0x21a17a||_0x2f3eb0['isFunction'](_0x21a17a)||(_0x21a17a={

});
for(_0x5ab78b===_0x302b77&&(_0x21a17a=this,_0x5ab78b--);
_0x5ab78b<_0x302b77;
_0x5ab78b++)if(null!=(_0x580f4e=arguments[_0x5ab78b])){
for(_0x2d377d in _0x580f4e)_0x4e5092=_0x21a17a[_0x2d377d],_0x14f74d=_0x580f4e[_0x2d377d],_0x21a17a!==_0x14f74d&&(_0x13eb3c&&_0x14f74d&&(_0x2f3eb0['isPlainObject'](_0x14f74d)||(_0x396ad2=Array['isArray'](_0x14f74d)))?(_0x396ad2?(_0x396ad2=!0x1,_0x468a61=_0x4e5092&&Array['isArray'](_0x4e5092)?_0x4e5092:[]):_0x468a61=_0x4e5092&&_0x2f3eb0['isPlainObject'](_0x4e5092)?_0x4e5092:{

},_0x21a17a[_0x2d377d]=_0x2f3eb0['extend'](_0x13eb3c,_0x468a61,_0x14f74d)):void 0x0!==_0x14f74d&&(_0x21a17a[_0x2d377d]=_0x14f74d));

}return _0x21a17a;

},_0x2f3eb0['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0xe1e843){
throw Error(_0xe1e843);

},'noop':function(){

},'isFunction':function(_0x218569){
return'function'===_0x2f3eb0['type'](_0x218569);

},'isWindow':function(_0x5f3e0b){
return null!=_0x5f3e0b&&_0x5f3e0b===_0x5f3e0b['window'];

},'isNumeric':function(_0x345957){
var _0x46bafa=_0x2f3eb0['type'](_0x345957);
return('number'===_0x46bafa||'string'===_0x46bafa)&&!isNaN(_0x345957-parseFloat(_0x345957));

},'isPlainObject':function(_0xb7603){
var _0x4b38b4,_0x5661d4;
return!(!_0xb7603||'[object\x20Object]'!==_0x3128f1['call'](_0xb7603))&&(!(_0x4b38b4=_0x16ee5e(_0xb7603))||(_0x5661d4=_0x469397['call'](_0x4b38b4,'constructor')&&_0x4b38b4['constructor'],'function'==typeof _0x5661d4&&_0x1d6c2e['call'](_0x5661d4)===_0x462800));

},'isEmptyObject':function(_0x3ceef6){
for(var _0x3b8222 in _0x3ceef6)return!0x1;
return!0x0;

},'type':function(_0x51c6cc){
return null==_0x51c6cc?_0x51c6cc+'':'object'==typeof _0x51c6cc||'function'==typeof _0x51c6cc?_0x224972[_0x3128f1['call'](_0x51c6cc)]||'object':typeof _0x51c6cc;

},'globalEval':function(_0x2c9d72){
_0x4e7061(_0x2c9d72);

},'camelCase':function(_0x4a1e81){
return _0x4a1e81['replace'](_0x1f78b5,'ms-')['replace'](_0x498b77,_0x2657cf);

},'each':function(_0x5ddfff,_0x2d7986){
var _0x1fecac,_0x121474=0x0;
if(_0x39dfce(_0x5ddfff)){
for(_0x1fecac=_0x5ddfff['length'];
_0x121474<_0x1fecac&&!0x1!==_0x2d7986['call'](_0x5ddfff[_0x121474],_0x121474,_0x5ddfff[_0x121474]);
_0x121474++);

}else{
for(_0x121474 in _0x5ddfff)if(!0x1===_0x2d7986['call'](_0x5ddfff[_0x121474],_0x121474,_0x5ddfff[_0x121474]))break;

}return _0x5ddfff;

},'trim':function(_0x447837){
return null==_0x447837?'':(_0x447837+'')['replace'](_0x5b1187,'');

},'makeArray':function(_0x1a58ff,_0x3f0617){
var _0x4ce2ff=_0x3f0617||[];
return null!=_0x1a58ff&&(_0x39dfce(Object(_0x1a58ff))?_0x2f3eb0['merge'](_0x4ce2ff,'string'==typeof _0x1a58ff?[_0x1a58ff]:_0x1a58ff):_0x43dd73['call'](_0x4ce2ff,_0x1a58ff)),_0x4ce2ff;

},'inArray':function(_0x3eb1f2,_0x2c4b2f,_0x313cac){
return null==_0x2c4b2f?-0x1:_0xaa575f['call'](_0x2c4b2f,_0x3eb1f2,_0x313cac);

},'merge':function(_0x2f5b45,_0x2cf46c){
for(var _0x5bbdc5=+_0x2cf46c['length'],_0x32da07=0x0,_0x563e12=_0x2f5b45['length'];
_0x32da07<_0x5bbdc5;
_0x32da07++)_0x2f5b45[_0x563e12++]=_0x2cf46c[_0x32da07];
return _0x2f5b45['length']=_0x563e12,_0x2f5b45;

},'grep':function(_0x262719,_0x2692ec,_0x140084){
for(var _0x38a89c=[],_0x5983fd=0x0,_0x68e080=_0x262719['length'],_0x19aed0=!_0x140084;
_0x5983fd<_0x68e080;
_0x5983fd++)_0x140084=!_0x2692ec(_0x262719[_0x5983fd],_0x5983fd),_0x140084!==_0x19aed0&&_0x38a89c['push'](_0x262719[_0x5983fd]);
return _0x38a89c;

},'map':function(_0x342d88,_0x559915,_0x321b27){
var _0x3ea72b,_0x21ce07,_0x567e39=0x0,_0xb6d628=[];
if(_0x39dfce(_0x342d88)){
for(_0x3ea72b=_0x342d88['length'];
_0x567e39<_0x3ea72b;
_0x567e39++)_0x21ce07=_0x559915(_0x342d88[_0x567e39],_0x567e39,_0x321b27),null!=_0x21ce07&&_0xb6d628['push'](_0x21ce07);

}else{
for(_0x567e39 in _0x342d88)_0x21ce07=_0x559915(_0x342d88[_0x567e39],_0x567e39,_0x321b27),null!=_0x21ce07&&_0xb6d628['push'](_0x21ce07);

}return _0x4b31e7['apply']([],_0xb6d628);

},'guid':0x1,'proxy':function(_0x538b1d,_0x1a8707){
var _0x3184eb,_0x519bfd,_0x5c73c8;
if('string'==typeof _0x1a8707&&(_0x3184eb=_0x538b1d[_0x1a8707],_0x1a8707=_0x538b1d,_0x538b1d=_0x3184eb),_0x2f3eb0['isFunction'](_0x538b1d))return _0x519bfd=_0x2bda23['call'](arguments,0x2),_0x5c73c8=function(){
return _0x538b1d['apply'](_0x1a8707||this,_0x519bfd['concat'](_0x2bda23['call'](arguments)));

},_0x5c73c8['guid']=_0x538b1d['guid']=_0x538b1d['guid']||_0x2f3eb0['guid']++,_0x5c73c8;

},'now':Date['now'],'support':_0x44be48
}),'function'==typeof Symbol&&(_0x2f3eb0['fn'][Symbol['iterator']]=_0x325081[Symbol['iterator']]),_0x2f3eb0['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x36124d,_0x435ccb){
_0x224972['[object\x20'+_0x435ccb+']']=_0x435ccb['toLowerCase']();

});
var _0x4b5daa,_0x51bb99=_0x145264,_0x4a6f92=function(_0x451ac6,_0x40bdb6,_0x13e7f9,_0x72a25c){
var _0x39582f,_0x3caeaa,_0x4245a1,_0x155365,_0x148752,_0x976109=_0x40bdb6&&_0x40bdb6['ownerDocument'],_0x585832=_0x40bdb6?_0x40bdb6['nodeType']:0x9;
if(_0x13e7f9=_0x13e7f9||[],'string'!=typeof _0x451ac6||!_0x451ac6||0x1!==_0x585832&&0x9!==_0x585832&&0xb!==_0x585832)return _0x13e7f9;
if(!_0x72a25c&&((_0x40bdb6?_0x40bdb6['ownerDocument']||_0x40bdb6:_0x58c5bc)!==_0x59f3a8&&_0x3f792e(_0x40bdb6),_0x40bdb6=_0x40bdb6||_0x59f3a8,_0x3d13bd)){
if(0xb!==_0x585832&&(_0x155365=_0x735493['exec'](_0x451ac6))){
if(_0x39582f=_0x155365[0x1]){
if(0x9===_0x585832){
if(!(_0x3caeaa=_0x40bdb6['getElementById'](_0x39582f)))return _0x13e7f9;
if(_0x3caeaa['id']===_0x39582f)return _0x13e7f9['push'](_0x3caeaa),_0x13e7f9;

}else{
if(_0x976109&&(_0x3caeaa=_0x976109['getElementById'](_0x39582f))&&_0x3ddfa5(_0x40bdb6,_0x3caeaa)&&_0x3caeaa['id']===_0x39582f)return _0x13e7f9['push'](_0x3caeaa),_0x13e7f9;

}
}else{
if(_0x155365[0x2])return _0x3bd0f3['apply'](_0x13e7f9,_0x40bdb6['getElementsByTagName'](_0x451ac6)),_0x13e7f9;
if((_0x39582f=_0x155365[0x3])&&_0x58686c['getElementsByClassName']&&_0x40bdb6['getElementsByClassName'])return _0x3bd0f3['apply'](_0x13e7f9,_0x40bdb6['getElementsByClassName'](_0x39582f)),_0x13e7f9;

}
}if(_0x58686c['qsa']&&!_0x42437d[_0x451ac6+'\x20']&&(!_0x2d38db||!_0x2d38db['test'](_0x451ac6))){
if(0x1!==_0x585832)_0x976109=_0x40bdb6,_0x148752=_0x451ac6;
else{
if('object'!==_0x40bdb6['nodeName']['toLowerCase']()){
(_0x4245a1=_0x40bdb6['getAttribute']('id'))?_0x4245a1=_0x4245a1['replace'](_0x198e25,_0x2737f6):_0x40bdb6['setAttribute']('id',_0x4245a1=_0x392b8b),_0x3caeaa=_0x47cf76(_0x451ac6);
for(_0x39582f=_0x3caeaa['length'];
_0x39582f--;
)_0x3caeaa[_0x39582f]='#'+_0x4245a1+'\x20'+_0x4aad95(_0x3caeaa[_0x39582f]);
_0x148752=_0x3caeaa['join'](','),_0x976109=_0x37a3d3['test'](_0x451ac6)&&_0x23d499(_0x40bdb6['parentNode'])||_0x40bdb6;

}
}if(_0x148752)try{
return _0x3bd0f3['apply'](_0x13e7f9,_0x976109['querySelectorAll'](_0x148752)),_0x13e7f9;

}catch(_0x4ac3fe){

}finally{
_0x4245a1===_0x392b8b&&_0x40bdb6['removeAttribute']('id');

}
}
}return _0x3d7a9f(_0x451ac6['replace'](_0x21b0b1,'$1'),_0x40bdb6,_0x13e7f9,_0x72a25c);

},_0x56a513=function(){
function _0x307ea7(_0x21572c,_0x47a175){
return _0x5e56bd['push'](_0x21572c+'\x20')>_0x44baf8['cacheLength']&&delete _0x307ea7[_0x5e56bd['shift']()],_0x307ea7[_0x21572c+'\x20']=_0x47a175;

}var _0x5e56bd=[];
return _0x307ea7;

},_0xb2244e=function(_0x2715e6){
return _0x2715e6[_0x392b8b]=!0x0,_0x2715e6;

},_0x1c0439=function(_0x30184d){
var _0x591437=_0x59f3a8['createElement']('fieldset');
try{
return!!_0x30184d(_0x591437);

}catch(_0x5befd4){
return!0x1;

}finally{
_0x591437['parentNode']&&_0x591437['parentNode']['removeChild'](_0x591437);

}
},_0x20b292=function(_0x507440,_0x37b01){
for(var _0x50157f=_0x507440['split']('|'),_0x37f70e=_0x50157f['length'];
_0x37f70e--;
)_0x44baf8['attrHandle'][_0x50157f[_0x37f70e]]=_0x37b01;

},_0x217336=function(_0x1b09f0,_0x473f96){
var _0x2eb321=_0x473f96&&_0x1b09f0,_0x2ebb85=_0x2eb321&&0x1===_0x1b09f0['nodeType']&&0x1===_0x473f96['nodeType']&&_0x1b09f0['sourceIndex']-_0x473f96['sourceIndex'];
if(_0x2ebb85)return _0x2ebb85;
if(_0x2eb321){
for(;
_0x2eb321=_0x2eb321['nextSibling'];
)if(_0x2eb321===_0x473f96)return-0x1;

}return _0x1b09f0?0x1:-0x1;

},_0x5e43eb=function(_0x494a50){
return function(_0x4c4f4e){
return'input'===_0x4c4f4e['nodeName']['toLowerCase']()&&_0x4c4f4e['type']===_0x494a50;

};

},_0x16106d=function(_0x4d88e0){
return function(_0x31afda){
var _0x4ffb7e=_0x31afda['nodeName']['toLowerCase']();
return('input'===_0x4ffb7e||'button'===_0x4ffb7e)&&_0x31afda['type']===_0x4d88e0;

};

},_0xadb563=function(_0x5d7a9a){
return function(_0x2bd693){
return'form'in _0x2bd693?_0x2bd693['parentNode']&&!0x1===_0x2bd693['disabled']?'label'in _0x2bd693?'label'in _0x2bd693['parentNode']?_0x2bd693['parentNode']['disabled']===_0x5d7a9a:_0x2bd693['disabled']===_0x5d7a9a:_0x2bd693['isDisabled']===_0x5d7a9a||_0x2bd693['isDisabled']!==!_0x5d7a9a&&_0x2ec9a2(_0x2bd693)===_0x5d7a9a:_0x2bd693['disabled']===_0x5d7a9a:'label'in _0x2bd693&&_0x2bd693['disabled']===_0x5d7a9a;

};

},_0x52abc1=function(_0xca77c1){
return _0xb2244e(function(_0x399065){
return _0x399065=+_0x399065,_0xb2244e(function(_0x37eb4c,_0x59ee90){
for(var _0x2ff1ca,_0x19f7db=_0xca77c1([],_0x37eb4c['length'],_0x399065),_0x1d4f8d=_0x19f7db['length'];
_0x1d4f8d--;
)_0x37eb4c[_0x2ff1ca=_0x19f7db[_0x1d4f8d]]&&(_0x37eb4c[_0x2ff1ca]=!(_0x59ee90[_0x2ff1ca]=_0x37eb4c[_0x2ff1ca]));

});

});

},_0x23d499=function(_0x16ddd9){
return _0x16ddd9&&'undefined'!=typeof _0x16ddd9['getElementsByTagName']&&_0x16ddd9;

},_0x4e5c00=function(){

},_0x4aad95=function(_0x2ffaa3){
for(var _0x597e60=0x0,_0x25c8a0=_0x2ffaa3['length'],_0x4e6a56='';
_0x597e60<_0x25c8a0;
_0x597e60++)_0x4e6a56+=_0x2ffaa3[_0x597e60]['value'];
return _0x4e6a56;

},_0xbe089b=function(_0x1c385d,_0x42faed,_0x5d281c){
var _0xe704bd=_0x42faed['dir'],_0x229947=_0x42faed['next'],_0x38fce2=_0x229947||_0xe704bd,_0x5a9510=_0x5d281c&&'parentNode'===_0x38fce2,_0x6009dd=_0x4d794a++;
return _0x42faed['first']?function(_0x817b95,_0xf800fe,_0x9d4a58){
for(;
_0x817b95=_0x817b95[_0xe704bd];
)if(0x1===_0x817b95['nodeType']||_0x5a9510)return _0x1c385d(_0x817b95,_0xf800fe,_0x9d4a58);
return!0x1;

}:function(_0x3001b6,_0x5bc26d,_0xab5ff0){
var _0x4299b9,_0x4f5dfe,_0x5abf7a,_0xcc9075=[_0x138e41,_0x6009dd];
if(_0xab5ff0)for(;
_0x3001b6=_0x3001b6[_0xe704bd];
){
if((0x1===_0x3001b6['nodeType']||_0x5a9510)&&_0x1c385d(_0x3001b6,_0x5bc26d,_0xab5ff0))return!0x0;

}else{
for(;
_0x3001b6=_0x3001b6[_0xe704bd];
)if(0x1===_0x3001b6['nodeType']||_0x5a9510){
if(_0x5abf7a=_0x3001b6[_0x392b8b]||(_0x3001b6[_0x392b8b]={

}),_0x4f5dfe=_0x5abf7a[_0x3001b6['uniqueID']]||(_0x5abf7a[_0x3001b6['uniqueID']]={

}),_0x229947&&_0x229947===_0x3001b6['nodeName']['toLowerCase']())_0x3001b6=_0x3001b6[_0xe704bd]||_0x3001b6;
else{
if((_0x4299b9=_0x4f5dfe[_0x38fce2])&&_0x4299b9[0x0]===_0x138e41&&_0x4299b9[0x1]===_0x6009dd)return _0xcc9075[0x2]=_0x4299b9[0x2];
if(_0x4f5dfe[_0x38fce2]=_0xcc9075,_0xcc9075[0x2]=_0x1c385d(_0x3001b6,_0x5bc26d,_0xab5ff0))return!0x0;

}
}
}return!0x1;

};

},_0x17b617=function(_0x1d7024){
return 0x1<_0x1d7024['length']?function(_0x165224,_0x412d15,_0x302ac1){
for(var _0x27ad64=_0x1d7024['length'];
_0x27ad64--;
)if(!_0x1d7024[_0x27ad64](_0x165224,_0x412d15,_0x302ac1))return!0x1;
return!0x0;

}:_0x1d7024[0x0];

},_0x3faa5d=function(_0x56613d,_0x583e7c,_0x16e3b2,_0x50e17c,_0x1b44ac){
for(var _0x46f216,_0x244cbe=[],_0x35e4e2=0x0,_0x5a7e62=_0x56613d['length'],_0x4d5f58=null!=_0x583e7c;
_0x35e4e2<_0x5a7e62;
_0x35e4e2++)(_0x46f216=_0x56613d[_0x35e4e2])&&(_0x16e3b2&&!_0x16e3b2(_0x46f216,_0x50e17c,_0x1b44ac)||(_0x244cbe['push'](_0x46f216),_0x4d5f58&&_0x583e7c['push'](_0x35e4e2)));
return _0x244cbe;

},_0x35b6d6=function(_0x4c9e2b,_0x230918,_0x7a1d18,_0x528c46,_0x2af65e,_0x5ea534){
return _0x528c46&&!_0x528c46[_0x392b8b]&&(_0x528c46=_0x35b6d6(_0x528c46)),_0x2af65e&&!_0x2af65e[_0x392b8b]&&(_0x2af65e=_0x35b6d6(_0x2af65e,_0x5ea534)),_0xb2244e(function(_0x1a8315,_0x8182fa,_0x317b36,_0x1c1948){
var _0x4798b5,_0x169d8f,_0x2f59c9=[],_0x4429a6=[],_0x1f9b83=_0x8182fa['length'],_0x1eb456;
if(!(_0x1eb456=_0x1a8315)){
_0x1eb456=_0x230918||'*';
for(var _0x2b8547=_0x317b36['nodeType']?[_0x317b36]:_0x317b36,_0xe8c6de=[],_0x306896=0x0,_0x552e56=_0x2b8547['length'];
_0x306896<_0x552e56;
_0x306896++)_0x4a6f92(_0x1eb456,_0x2b8547[_0x306896],_0xe8c6de);
_0x1eb456=_0xe8c6de;

}_0x1eb456=!_0x4c9e2b||!_0x1a8315&&_0x230918?_0x1eb456:_0x3faa5d(_0x1eb456,_0x2f59c9,_0x4c9e2b,_0x317b36,_0x1c1948),_0x2b8547=_0x7a1d18?_0x2af65e||(_0x1a8315?_0x4c9e2b:_0x1f9b83||_0x528c46)?[]:_0x8182fa:_0x1eb456;
if(_0x7a1d18&&_0x7a1d18(_0x1eb456,_0x2b8547,_0x317b36,_0x1c1948),_0x528c46){
_0x4798b5=_0x3faa5d(_0x2b8547,_0x4429a6),_0x528c46(_0x4798b5,[],_0x317b36,_0x1c1948);
for(_0x317b36=_0x4798b5['length'];
_0x317b36--;
)(_0x169d8f=_0x4798b5[_0x317b36])&&(_0x2b8547[_0x4429a6[_0x317b36]]=!(_0x1eb456[_0x4429a6[_0x317b36]]=_0x169d8f));

}if(_0x1a8315){
if(_0x2af65e||_0x4c9e2b){
if(_0x2af65e){
_0x4798b5=[];
for(_0x317b36=_0x2b8547['length'];
_0x317b36--;
)(_0x169d8f=_0x2b8547[_0x317b36])&&_0x4798b5['push'](_0x1eb456[_0x317b36]=_0x169d8f);
_0x2af65e(null,_0x2b8547=[],_0x4798b5,_0x1c1948);

}for(_0x317b36=_0x2b8547['length'];
_0x317b36--;
)(_0x169d8f=_0x2b8547[_0x317b36])&&-0x1<(_0x4798b5=_0x2af65e?_0x2ba074(_0x1a8315,_0x169d8f):_0x2f59c9[_0x317b36])&&(_0x1a8315[_0x4798b5]=!(_0x8182fa[_0x4798b5]=_0x169d8f));

}
}else _0x2b8547=_0x3faa5d(_0x2b8547===_0x8182fa?_0x2b8547['splice'](_0x1f9b83,_0x2b8547['length']):_0x2b8547),_0x2af65e?_0x2af65e(null,_0x8182fa,_0x2b8547,_0x1c1948):_0x3bd0f3['apply'](_0x8182fa,_0x2b8547);

});

},_0x2c6a67=function(_0x444d97){
var _0x4e0b13,_0x554b43,_0x438380,_0x5b96f3=_0x444d97['length'],_0x43e683=_0x44baf8['relative'][_0x444d97[0x0]['type']];
_0x554b43=_0x43e683||_0x44baf8['relative']['\x20'];
for(var _0x542c56=_0x43e683?0x1:0x0,_0x1c0c7a=_0xbe089b(function(_0x4122c2){
return _0x4122c2===_0x4e0b13;

},_0x554b43,!0x0),_0x23bcf1=_0xbe089b(function(_0x189900){
return-0x1<_0x2ba074(_0x4e0b13,_0x189900);

},_0x554b43,!0x0),_0x43aca8=[function(_0x3939e8,_0x158f6d,_0x1c168d){
return _0x3939e8=!_0x43e683&&(_0x1c168d||_0x158f6d!==_0x537ed5)||((_0x4e0b13=_0x158f6d)['nodeType']?_0x1c0c7a(_0x3939e8,_0x158f6d,_0x1c168d):_0x23bcf1(_0x3939e8,_0x158f6d,_0x1c168d)),(_0x4e0b13=null,_0x3939e8);

}];
_0x542c56<_0x5b96f3;
_0x542c56++)if(_0x554b43=_0x44baf8['relative'][_0x444d97[_0x542c56]['type']])_0x43aca8=[_0xbe089b(_0x17b617(_0x43aca8),_0x554b43)];
else{
if(_0x554b43=_0x44baf8['filter'][_0x444d97[_0x542c56]['type']]['apply'](null,_0x444d97[_0x542c56]['matches']),_0x554b43[_0x392b8b]){
for(_0x438380=++_0x542c56;
_0x438380<_0x5b96f3&&!_0x44baf8['relative'][_0x444d97[_0x438380]['type']];
_0x438380++);
return _0x35b6d6(0x1<_0x542c56&&_0x17b617(_0x43aca8),0x1<_0x542c56&&_0x4aad95(_0x444d97['slice'](0x0,_0x542c56-0x1)['concat']({
'value':'\x20'===_0x444d97[_0x542c56-0x2]['type']?'*':''
}))['replace'](_0x21b0b1,'$1'),_0x554b43,_0x542c56<_0x438380&&_0x2c6a67(_0x444d97['slice'](_0x542c56,_0x438380)),_0x438380<_0x5b96f3&&_0x2c6a67(_0x444d97=_0x444d97['slice'](_0x438380)),_0x438380<_0x5b96f3&&_0x4aad95(_0x444d97));

}_0x43aca8['push'](_0x554b43);

}return _0x17b617(_0x43aca8);

},_0x578ee1,_0x58686c,_0x44baf8,_0x4e4d12,_0x1c84f9,_0x47cf76,_0x4e52f9,_0x3d7a9f,_0x537ed5,_0x37d11b,_0x2a85b6,_0x3f792e,_0x59f3a8,_0x46a4ff,_0x3d13bd,_0x2d38db,_0x5e94fe,_0x38023a,_0x3ddfa5,_0x392b8b='sizzle'+0x1*new Date(),_0x58c5bc=_0x51bb99['document'],_0x138e41=0x0,_0x4d794a=0x0,_0x3d1881=_0x56a513(),_0x43ce15=_0x56a513(),_0x42437d=_0x56a513(),_0x57b702=function(_0x47381f,_0x31bc0c){
return _0x47381f===_0x31bc0c&&(_0x2a85b6=!0x0),0x0;

},_0x2c7056={

}['hasOwnProperty'],_0x30ac80=[],_0x38ddea=_0x30ac80['pop'],_0x5b6e0f=_0x30ac80['push'],_0x3bd0f3=_0x30ac80['push'],_0x560cf6=_0x30ac80['slice'],_0x2ba074=function(_0x546949,_0x2802ff){
for(var _0x424d25=0x0,_0x54e0b5=_0x546949['length'];
_0x424d25<_0x54e0b5;
_0x424d25++)if(_0x546949[_0x424d25]===_0x2802ff)return _0x424d25;
return-0x1;

},_0x56b39b=/[\x20\t\r\n\f]+/g,_0x21b0b1=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x2b8dec=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x1b42c7=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x572c5b=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x24c7d2=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x56c703=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x55b569={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x4ec2f1=/^(?:input|select|textarea|button)$/i,_0x4e4ca4=/^h\d$/i,_0x3f664c=/^[^{
]+\{
\s*\[native \w/,_0x735493=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x37a3d3=/[+~]/,_0xbf0354=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x1af3b2=function(_0x39d97b,_0x15f26b,_0x56d606){
return _0x39d97b='0x'+_0x15f26b-0x10000,_0x39d97b!==_0x39d97b||_0x56d606?_0x15f26b:0x0>_0x39d97b?String['fromCharCode'](_0x39d97b+0x10000):String['fromCharCode'](_0x39d97b>>0xa|0xd800,0x3ff&_0x39d97b|0xdc00);

},_0x198e25=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x2737f6=function(_0x2bc5d9,_0x4e328a){
return _0x4e328a?'\x00'===_0x2bc5d9?'�':_0x2bc5d9['slice'](0x0,-0x1)+'\x5c'+_0x2bc5d9['charCodeAt'](_0x2bc5d9['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x2bc5d9;

},_0xd3254b=function(){
_0x3f792e();

},_0x2ec9a2=_0xbe089b(function(_0x4259db){
return!0x0===_0x4259db['disabled']&&('form'in _0x4259db||'label'in _0x4259db);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x3bd0f3['apply'](_0x30ac80=_0x560cf6['call'](_0x58c5bc['childNodes']),_0x58c5bc['childNodes']),_0x30ac80[_0x58c5bc['childNodes']['length']]['nodeType'];

}catch(_0x327d37){
_0x3bd0f3={
'apply':_0x30ac80['length']?function(_0x3237e5,_0x5acee9){
_0x5b6e0f['apply'](_0x3237e5,_0x560cf6['call'](_0x5acee9));

}:function(_0xbc8592,_0x2cc9f8){
for(var _0x57941d=_0xbc8592['length'],_0x35b498=0x0;
_0xbc8592[_0x57941d++]=_0x2cc9f8[_0x35b498++];
);
_0xbc8592['length']=_0x57941d-0x1;

}
};

}_0x58686c=_0x4a6f92['support']={

},_0x1c84f9=_0x4a6f92['isXML']=function(_0x59198c){
return _0x59198c=_0x59198c&&(_0x59198c['ownerDocument']||_0x59198c)['documentElement'],!!_0x59198c&&'HTML'!==_0x59198c['nodeName'];

},_0x3f792e=_0x4a6f92['setDocument']=function(_0x20d6bb){
var _0x2bbc2d,_0x21a1d;
return _0x20d6bb=_0x20d6bb?_0x20d6bb['ownerDocument']||_0x20d6bb:_0x58c5bc,_0x20d6bb!==_0x59f3a8&&0x9===_0x20d6bb['nodeType']&&_0x20d6bb['documentElement']?(_0x59f3a8=_0x20d6bb,_0x46a4ff=_0x59f3a8['documentElement'],_0x3d13bd=!_0x1c84f9(_0x59f3a8),_0x58c5bc!==_0x59f3a8&&(_0x21a1d=_0x59f3a8['defaultView'])&&_0x21a1d['top']!==_0x21a1d&&(_0x21a1d['addEventListener']?_0x21a1d['addEventListener']('unload',_0xd3254b,!0x1):_0x21a1d['attachEvent']&&_0x21a1d['attachEvent']('onunload',_0xd3254b)),_0x58686c['attributes']=_0x1c0439(function(_0x3ab34d){
return _0x3ab34d['className']='i',!_0x3ab34d['getAttribute']('className');

}),_0x58686c['getElementsByTagName']=_0x1c0439(function(_0x13d6a7){
return _0x13d6a7['appendChild'](_0x59f3a8['createComment']('')),!_0x13d6a7['getElementsByTagName']('*')['length'];

}),_0x58686c['getElementsByClassName']=_0x3f664c['test'](_0x59f3a8['getElementsByClassName']),_0x58686c['getById']=_0x1c0439(function(_0x1c1e78){
return _0x46a4ff['appendChild'](_0x1c1e78)['id']=_0x392b8b,!_0x59f3a8['getElementsByName']||!_0x59f3a8['getElementsByName'](_0x392b8b)['length'];

}),_0x58686c['getById']?(_0x44baf8['filter']['ID']=function(_0x3d9975){
var _0x2646d1=_0x3d9975['replace'](_0xbf0354,_0x1af3b2);
return function(_0x561cca){
return _0x561cca['getAttribute']('id')===_0x2646d1;

};

},_0x44baf8['find']['ID']=function(_0x591db5,_0x54b78a){
if('undefined'!=typeof _0x54b78a['getElementById']&&_0x3d13bd){
var _0x364114=_0x54b78a['getElementById'](_0x591db5);
return _0x364114?[_0x364114]:[];

}
}):(_0x44baf8['filter']['ID']=function(_0x9144fd){
var _0x3abacd=_0x9144fd['replace'](_0xbf0354,_0x1af3b2);
return function(_0xb0e9d9){
return(_0xb0e9d9='undefined'!=typeof _0xb0e9d9['getAttributeNode']&&_0xb0e9d9['getAttributeNode']('id'))&&_0xb0e9d9['value']===_0x3abacd;

};

},_0x44baf8['find']['ID']=function(_0x57863b,_0x1404a6){
if('undefined'!=typeof _0x1404a6['getElementById']&&_0x3d13bd){
var _0x1d99e7,_0x3ac88f,_0x4116ba,_0x4b9719=_0x1404a6['getElementById'](_0x57863b);
if(_0x4b9719){
if(_0x1d99e7=_0x4b9719['getAttributeNode']('id'),_0x1d99e7&&_0x1d99e7['value']===_0x57863b)return[_0x4b9719];
_0x4116ba=_0x1404a6['getElementsByName'](_0x57863b);
for(_0x3ac88f=0x0;
_0x4b9719=_0x4116ba[_0x3ac88f++];
)if(_0x1d99e7=_0x4b9719['getAttributeNode']('id'),_0x1d99e7&&_0x1d99e7['value']===_0x57863b)return[_0x4b9719];

}return[];

}
}),_0x44baf8['find']['TAG']=_0x58686c['getElementsByTagName']?function(_0x26ae0a,_0x4181a0){
return'undefined'!=typeof _0x4181a0['getElementsByTagName']?_0x4181a0['getElementsByTagName'](_0x26ae0a):_0x58686c['qsa']?_0x4181a0['querySelectorAll'](_0x26ae0a):void 0x0;

}:function(_0x4e19f8,_0x5d2d75){
var _0x5a0edd,_0x44aee0=[],_0x52c06d=0x0,_0x19eed2=_0x5d2d75['getElementsByTagName'](_0x4e19f8);
if('*'===_0x4e19f8){
for(;
_0x5a0edd=_0x19eed2[_0x52c06d++];
)0x1===_0x5a0edd['nodeType']&&_0x44aee0['push'](_0x5a0edd);
return _0x44aee0;

}return _0x19eed2;

},_0x44baf8['find']['CLASS']=_0x58686c['getElementsByClassName']&&function(_0x1eb4d3,_0x31e4fc){
if('undefined'!=typeof _0x31e4fc['getElementsByClassName']&&_0x3d13bd)return _0x31e4fc['getElementsByClassName'](_0x1eb4d3);

},_0x5e94fe=[],_0x2d38db=[],(_0x58686c['qsa']=_0x3f664c['test'](_0x59f3a8['querySelectorAll']))&&(_0x1c0439(function(_0x218298){
_0x46a4ff['appendChild'](_0x218298)['innerHTML']='<a\x20id=\x27'+_0x392b8b+'\x27></a><select\x20id=\x27'+_0x392b8b+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x218298['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2d38db['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x218298['querySelectorAll']('[selected]')['length']||_0x2d38db['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x218298['querySelectorAll']('[id~='+_0x392b8b+'-]')['length']||_0x2d38db['push']('~='),_0x218298['querySelectorAll'](':checked')['length']||_0x2d38db['push'](':checked'),_0x218298['querySelectorAll']('a#'+_0x392b8b+'+*')['length']||_0x2d38db['push']('.#.+[+~]');

}),_0x1c0439(function(_0x3e4768){
_0x3e4768['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x4189f3=_0x59f3a8['createElement']('input');
_0x4189f3['setAttribute']('type','hidden'),_0x3e4768['appendChild'](_0x4189f3)['setAttribute']('name','D'),_0x3e4768['querySelectorAll']('[name=d]')['length']&&_0x2d38db['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x3e4768['querySelectorAll'](':enabled')['length']&&_0x2d38db['push'](':enabled',':disabled'),_0x46a4ff['appendChild'](_0x3e4768)['disabled']=!0x0,0x2!==_0x3e4768['querySelectorAll'](':disabled')['length']&&_0x2d38db['push'](':enabled',':disabled'),_0x3e4768['querySelectorAll']('*,:x'),_0x2d38db['push'](',.*:');

})),(_0x58686c['matchesSelector']=_0x3f664c['test'](_0x38023a=_0x46a4ff['matches']||_0x46a4ff['webkitMatchesSelector']||_0x46a4ff['mozMatchesSelector']||_0x46a4ff['oMatchesSelector']||_0x46a4ff['msMatchesSelector']))&&_0x1c0439(function(_0x4faf63){
_0x58686c['disconnectedMatch']=_0x38023a['call'](_0x4faf63,'*'),_0x38023a['call'](_0x4faf63,'[s!=\x27\x27]:x'),_0x5e94fe['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2d38db=_0x2d38db['length']&&RegExp(_0x2d38db['join']('|')),_0x5e94fe=_0x5e94fe['length']&&RegExp(_0x5e94fe['join']('|')),_0x2bbc2d=_0x3f664c['test'](_0x46a4ff['compareDocumentPosition']),_0x3ddfa5=_0x2bbc2d||_0x3f664c['test'](_0x46a4ff['contains'])?function(_0x52ef71,_0x4a514c){
var _0x3a09d7=0x9===_0x52ef71['nodeType']?_0x52ef71['documentElement']:_0x52ef71,_0x1008c6=_0x4a514c&&_0x4a514c['parentNode'];
return _0x52ef71===_0x1008c6||!(!_0x1008c6||0x1!==_0x1008c6['nodeType']||!(_0x3a09d7['contains']?_0x3a09d7['contains'](_0x1008c6):_0x52ef71['compareDocumentPosition']&&0x10&_0x52ef71['compareDocumentPosition'](_0x1008c6)));

}:function(_0x3424ce,_0x366e24){
if(_0x366e24){
for(;
_0x366e24=_0x366e24['parentNode'];
)if(_0x366e24===_0x3424ce)return!0x0;

}return!0x1;

},_0x57b702=_0x2bbc2d?function(_0x30a617,_0x540516){
if(_0x30a617===_0x540516)return _0x2a85b6=!0x0,0x0;
var _0x4c654e=!_0x30a617['compareDocumentPosition']-!_0x540516['compareDocumentPosition'];
return _0x4c654e?_0x4c654e:(_0x4c654e=(_0x30a617['ownerDocument']||_0x30a617)===(_0x540516['ownerDocument']||_0x540516)?_0x30a617['compareDocumentPosition'](_0x540516):0x1,0x1&_0x4c654e||!_0x58686c['sortDetached']&&_0x540516['compareDocumentPosition'](_0x30a617)===_0x4c654e?_0x30a617===_0x59f3a8||_0x30a617['ownerDocument']===_0x58c5bc&&_0x3ddfa5(_0x58c5bc,_0x30a617)?-0x1:_0x540516===_0x59f3a8||_0x540516['ownerDocument']===_0x58c5bc&&_0x3ddfa5(_0x58c5bc,_0x540516)?0x1:_0x37d11b?_0x2ba074(_0x37d11b,_0x30a617)-_0x2ba074(_0x37d11b,_0x540516):0x0:0x4&_0x4c654e?-0x1:0x1);

}:function(_0x3cd560,_0x1d2dc9){
if(_0x3cd560===_0x1d2dc9)return _0x2a85b6=!0x0,0x0;
var _0x28cff7,_0x100be0=0x0;
_0x28cff7=_0x3cd560['parentNode'];
var _0x1217d6=_0x1d2dc9['parentNode'],_0x477e62=[_0x3cd560],_0x5f3f5f=[_0x1d2dc9];
if(!_0x28cff7||!_0x1217d6)return _0x3cd560===_0x59f3a8?-0x1:_0x1d2dc9===_0x59f3a8?0x1:_0x28cff7?-0x1:_0x1217d6?0x1:_0x37d11b?_0x2ba074(_0x37d11b,_0x3cd560)-_0x2ba074(_0x37d11b,_0x1d2dc9):0x0;
if(_0x28cff7===_0x1217d6)return _0x217336(_0x3cd560,_0x1d2dc9);
for(_0x28cff7=_0x3cd560;
_0x28cff7=_0x28cff7['parentNode'];
)_0x477e62['unshift'](_0x28cff7);
for(_0x28cff7=_0x1d2dc9;
_0x28cff7=_0x28cff7['parentNode'];
)_0x5f3f5f['unshift'](_0x28cff7);
for(;
_0x477e62[_0x100be0]===_0x5f3f5f[_0x100be0];
)_0x100be0++;
return _0x100be0?_0x217336(_0x477e62[_0x100be0],_0x5f3f5f[_0x100be0]):_0x477e62[_0x100be0]===_0x58c5bc?-0x1:_0x5f3f5f[_0x100be0]===_0x58c5bc?0x1:0x0;

},_0x59f3a8):_0x59f3a8;

},_0x4a6f92['matches']=function(_0x13a17c,_0x238445){
return _0x4a6f92(_0x13a17c,null,null,_0x238445);

},_0x4a6f92['matchesSelector']=function(_0x437891,_0x26bca7){
if((_0x437891['ownerDocument']||_0x437891)!==_0x59f3a8&&_0x3f792e(_0x437891),_0x26bca7=_0x26bca7['replace'](_0x572c5b,'=\x27$1\x27]'),_0x58686c['matchesSelector']&&_0x3d13bd&&!_0x42437d[_0x26bca7+'\x20']&&(!_0x5e94fe||!_0x5e94fe['test'](_0x26bca7))&&(!_0x2d38db||!_0x2d38db['test'](_0x26bca7)))try{
var _0x1d3553=_0x38023a['call'](_0x437891,_0x26bca7);
if(_0x1d3553||_0x58686c['disconnectedMatch']||_0x437891['document']&&0xb!==_0x437891['document']['nodeType'])return _0x1d3553;

}catch(_0x121aa1){

}return 0x0<_0x4a6f92(_0x26bca7,_0x59f3a8,null,[_0x437891])['length'];

},_0x4a6f92['contains']=function(_0x9d3f51,_0x39e72f){
return(_0x9d3f51['ownerDocument']||_0x9d3f51)!==_0x59f3a8&&_0x3f792e(_0x9d3f51),_0x3ddfa5(_0x9d3f51,_0x39e72f);

},_0x4a6f92['attr']=function(_0x40bb46,_0x26670b){
(_0x40bb46['ownerDocument']||_0x40bb46)!==_0x59f3a8&&_0x3f792e(_0x40bb46);
var _0x3e03f0=_0x44baf8['attrHandle'][_0x26670b['toLowerCase']()],_0x3e03f0=_0x3e03f0&&_0x2c7056['call'](_0x44baf8['attrHandle'],_0x26670b['toLowerCase']())?_0x3e03f0(_0x40bb46,_0x26670b,!_0x3d13bd):void 0x0;
return void 0x0!==_0x3e03f0?_0x3e03f0:_0x58686c['attributes']||!_0x3d13bd?_0x40bb46['getAttribute'](_0x26670b):(_0x3e03f0=_0x40bb46['getAttributeNode'](_0x26670b))&&_0x3e03f0['specified']?_0x3e03f0['value']:null;

},_0x4a6f92['escape']=function(_0x511284){
return(_0x511284+'')['replace'](_0x198e25,_0x2737f6);

},_0x4a6f92['error']=function(_0x27ea41){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x27ea41);

},_0x4a6f92['uniqueSort']=function(_0x42d2b8){
var _0x25bf23,_0x467e39=[],_0x1155ad=0x0,_0x2ed238=0x0;
if(_0x2a85b6=!_0x58686c['detectDuplicates'],_0x37d11b=!_0x58686c['sortStable']&&_0x42d2b8['slice'](0x0),_0x42d2b8['sort'](_0x57b702),_0x2a85b6){
for(;
_0x25bf23=_0x42d2b8[_0x2ed238++];
)_0x25bf23===_0x42d2b8[_0x2ed238]&&(_0x1155ad=_0x467e39['push'](_0x2ed238));
for(;
_0x1155ad--;
)_0x42d2b8['splice'](_0x467e39[_0x1155ad],0x1);

}return _0x37d11b=null,_0x42d2b8;

},_0x4e4d12=_0x4a6f92['getText']=function(_0x4de815){
var _0x24891a,_0x2eb431='',_0x44bd75=0x0;
if(_0x24891a=_0x4de815['nodeType']){
if(0x1===_0x24891a||0x9===_0x24891a||0xb===_0x24891a){
if('string'==typeof _0x4de815['textContent'])return _0x4de815['textContent'];
for(_0x4de815=_0x4de815['firstChild'];
_0x4de815;
_0x4de815=_0x4de815['nextSibling'])_0x2eb431+=_0x4e4d12(_0x4de815);

}else{
if(0x3===_0x24891a||0x4===_0x24891a)return _0x4de815['nodeValue'];

}
}else{
for(;
_0x24891a=_0x4de815[_0x44bd75++];
)_0x2eb431+=_0x4e4d12(_0x24891a);

}return _0x2eb431;

},_0x44baf8=_0x4a6f92['selectors']={
'cacheLength':0x32,'createPseudo':_0xb2244e,'match':_0x55b569,'attrHandle':{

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
'ATTR':function(_0x54b327){
return _0x54b327[0x1]=_0x54b327[0x1]['replace'](_0xbf0354,_0x1af3b2),_0x54b327[0x3]=(_0x54b327[0x3]||_0x54b327[0x4]||_0x54b327[0x5]||'')['replace'](_0xbf0354,_0x1af3b2),'~='===_0x54b327[0x2]&&(_0x54b327[0x3]='\x20'+_0x54b327[0x3]+'\x20'),_0x54b327['slice'](0x0,0x4);

},'CHILD':function(_0x5649bd){
return _0x5649bd[0x1]=_0x5649bd[0x1]['toLowerCase'](),'nth'===_0x5649bd[0x1]['slice'](0x0,0x3)?(_0x5649bd[0x3]||_0x4a6f92['error'](_0x5649bd[0x0]),_0x5649bd[0x4]=+(_0x5649bd[0x4]?_0x5649bd[0x5]+(_0x5649bd[0x6]||0x1):0x2*('even'===_0x5649bd[0x3]||'odd'===_0x5649bd[0x3])),_0x5649bd[0x5]=+(_0x5649bd[0x7]+_0x5649bd[0x8]||'odd'===_0x5649bd[0x3])):_0x5649bd[0x3]&&_0x4a6f92['error'](_0x5649bd[0x0]),_0x5649bd;

},'PSEUDO':function(_0x151195){
var _0x499152,_0x5f3df3=!_0x151195[0x6]&&_0x151195[0x2];
return _0x55b569['CHILD']['test'](_0x151195[0x0])?null:(_0x151195[0x3]?_0x151195[0x2]=_0x151195[0x4]||_0x151195[0x5]||'':_0x5f3df3&&_0x24c7d2['test'](_0x5f3df3)&&(_0x499152=_0x47cf76(_0x5f3df3,!0x0))&&(_0x499152=_0x5f3df3['indexOf'](')',_0x5f3df3['length']-_0x499152)-_0x5f3df3['length'])&&(_0x151195[0x0]=_0x151195[0x0]['slice'](0x0,_0x499152),_0x151195[0x2]=_0x5f3df3['slice'](0x0,_0x499152)),_0x151195['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x3bc474){
var _0x4e37d1=_0x3bc474['replace'](_0xbf0354,_0x1af3b2)['toLowerCase']();
return'*'===_0x3bc474?function(){
return!0x0;

}:function(_0x4d7577){
return _0x4d7577['nodeName']&&_0x4d7577['nodeName']['toLowerCase']()===_0x4e37d1;

};

},'CLASS':function(_0x46939d){
var _0x9b62d5=_0x3d1881[_0x46939d+'\x20'];
return _0x9b62d5||(_0x9b62d5=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x46939d+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3d1881(_0x46939d,function(_0x40fa0a){
return _0x9b62d5['test']('string'==typeof _0x40fa0a['className']&&_0x40fa0a['className']||'undefined'!=typeof _0x40fa0a['getAttribute']&&_0x40fa0a['getAttribute']('class')||'');

});

},'ATTR':function(_0x591211,_0x3487a1,_0x2ba734){
return function(_0x16a677){
return _0x16a677=_0x4a6f92['attr'](_0x16a677,_0x591211),null==_0x16a677?'!='===_0x3487a1:!_0x3487a1||(_0x16a677+='','='===_0x3487a1?_0x16a677===_0x2ba734:'!='===_0x3487a1?_0x16a677!==_0x2ba734:'^='===_0x3487a1?_0x2ba734&&0x0===_0x16a677['indexOf'](_0x2ba734):'*='===_0x3487a1?_0x2ba734&&-0x1<_0x16a677['indexOf'](_0x2ba734):'$='===_0x3487a1?_0x2ba734&&_0x16a677['slice'](-_0x2ba734['length'])===_0x2ba734:'~='===_0x3487a1?-0x1<('\x20'+_0x16a677['replace'](_0x56b39b,'\x20')+'\x20')['indexOf'](_0x2ba734):'|='===_0x3487a1&&(_0x16a677===_0x2ba734||_0x16a677['slice'](0x0,_0x2ba734['length']+0x1)===_0x2ba734+'-'));

};

},'CHILD':function(_0x8a263b,_0x546a27,_0x4d58f5,_0x40068e,_0x5343f1){
var _0x4a6396='nth'!==_0x8a263b['slice'](0x0,0x3),_0x1275c7='last'!==_0x8a263b['slice'](-0x4),_0x187468='of-type'===_0x546a27;
return 0x1===_0x40068e&&0x0===_0x5343f1?function(_0x2d433c){
return!!_0x2d433c['parentNode'];

}:function(_0x34983a,_0x480813,_0x2ace9f){
var _0x57a21f,_0x232bfb,_0x527a56,_0x3ad2e8,_0x458ef2,_0x114f8b;
_0x480813=_0x4a6396!==_0x1275c7?'nextSibling':'previousSibling';
var _0x105e9d=_0x34983a['parentNode'],_0x1e68fb=_0x187468&&_0x34983a['nodeName']['toLowerCase']();
_0x2ace9f=!_0x2ace9f&&!_0x187468;
var _0x377eb3=!0x1;
if(_0x105e9d){
if(_0x4a6396){
for(;
_0x480813;
){
for(_0x3ad2e8=_0x34983a;
_0x3ad2e8=_0x3ad2e8[_0x480813];
)if(_0x187468?_0x3ad2e8['nodeName']['toLowerCase']()===_0x1e68fb:0x1===_0x3ad2e8['nodeType'])return!0x1;
_0x114f8b=_0x480813='only'===_0x8a263b&&!_0x114f8b&&'nextSibling';

}return!0x0;

}if(_0x114f8b=[_0x1275c7?_0x105e9d['firstChild']:_0x105e9d['lastChild']],_0x1275c7&&_0x2ace9f){
_0x3ad2e8=_0x105e9d,_0x527a56=_0x3ad2e8[_0x392b8b]||(_0x3ad2e8[_0x392b8b]={

}),_0x232bfb=_0x527a56[_0x3ad2e8['uniqueID']]||(_0x527a56[_0x3ad2e8['uniqueID']]={

}),_0x57a21f=_0x232bfb[_0x8a263b]||[],_0x377eb3=(_0x458ef2=_0x57a21f[0x0]===_0x138e41&&_0x57a21f[0x1])&&_0x57a21f[0x2];
for(_0x3ad2e8=_0x458ef2&&_0x105e9d['childNodes'][_0x458ef2];
_0x3ad2e8=++_0x458ef2&&_0x3ad2e8&&_0x3ad2e8[_0x480813]||(_0x377eb3=_0x458ef2=0x0)||_0x114f8b['pop']();
)if(0x1===_0x3ad2e8['nodeType']&&++_0x377eb3&&_0x3ad2e8===_0x34983a){
_0x232bfb[_0x8a263b]=[_0x138e41,_0x458ef2,_0x377eb3];
break;

}
}else{
if(_0x2ace9f&&(_0x3ad2e8=_0x34983a,_0x527a56=_0x3ad2e8[_0x392b8b]||(_0x3ad2e8[_0x392b8b]={

}),_0x232bfb=_0x527a56[_0x3ad2e8['uniqueID']]||(_0x527a56[_0x3ad2e8['uniqueID']]={

}),_0x57a21f=_0x232bfb[_0x8a263b]||[],_0x458ef2=_0x57a21f[0x0]===_0x138e41&&_0x57a21f[0x1],_0x377eb3=_0x458ef2),!0x1===_0x377eb3){
for(;
(_0x3ad2e8=++_0x458ef2&&_0x3ad2e8&&_0x3ad2e8[_0x480813]||(_0x377eb3=_0x458ef2=0x0)||_0x114f8b['pop']())&&(!(_0x187468?_0x3ad2e8['nodeName']['toLowerCase']()===_0x1e68fb:0x1===_0x3ad2e8['nodeType'])||!++_0x377eb3||!(_0x2ace9f&&(_0x527a56=_0x3ad2e8[_0x392b8b]||(_0x3ad2e8[_0x392b8b]={

}),_0x232bfb=_0x527a56[_0x3ad2e8['uniqueID']]||(_0x527a56[_0x3ad2e8['uniqueID']]={

}),_0x232bfb[_0x8a263b]=[_0x138e41,_0x377eb3]),_0x3ad2e8===_0x34983a));
);

}
}return _0x377eb3-=_0x5343f1,_0x377eb3===_0x40068e||0x0===_0x377eb3%_0x40068e&&0x0<=_0x377eb3/_0x40068e;

}
};

},'PSEUDO':function(_0x5c8884,_0x10b897){
var _0x202990,_0x3404f8=_0x44baf8['pseudos'][_0x5c8884]||_0x44baf8['setFilters'][_0x5c8884['toLowerCase']()]||_0x4a6f92['error']('unsupported\x20pseudo:\x20'+_0x5c8884);
return _0x3404f8[_0x392b8b]?_0x3404f8(_0x10b897):0x1<_0x3404f8['length']?(_0x202990=[_0x5c8884,_0x5c8884,'',_0x10b897],_0x44baf8['setFilters']['hasOwnProperty'](_0x5c8884['toLowerCase']())?_0xb2244e(function(_0x265229,_0x44b007){
for(var _0x1d3b45,_0x379f74=_0x3404f8(_0x265229,_0x10b897),_0x2a2a0e=_0x379f74['length'];
_0x2a2a0e--;
)_0x1d3b45=_0x2ba074(_0x265229,_0x379f74[_0x2a2a0e]),_0x265229[_0x1d3b45]=!(_0x44b007[_0x1d3b45]=_0x379f74[_0x2a2a0e]);

}):function(_0xde7f90){
return _0x3404f8(_0xde7f90,0x0,_0x202990);

}):_0x3404f8;

}
},'pseudos':{
'not':_0xb2244e(function(_0x5c8d48){
var _0x18d659=[],_0x601f9c=[],_0x29d261=_0x4e52f9(_0x5c8d48['replace'](_0x21b0b1,'$1'));
return _0x29d261[_0x392b8b]?_0xb2244e(function(_0x38966e,_0x11151e,_0x1edaab,_0x175b99){
var _0x5a5714;
_0x1edaab=_0x29d261(_0x38966e,null,_0x175b99,[]);
for(_0x175b99=_0x38966e['length'];
_0x175b99--;
)(_0x5a5714=_0x1edaab[_0x175b99])&&(_0x38966e[_0x175b99]=!(_0x11151e[_0x175b99]=_0x5a5714));

}):function(_0xcdbb42,_0x1ead92,_0xa8882a){
return _0x18d659[0x0]=_0xcdbb42,_0x29d261(_0x18d659,null,_0xa8882a,_0x601f9c),_0x18d659[0x0]=null,!_0x601f9c['pop']();

};

}),'has':_0xb2244e(function(_0x286eff){
return function(_0xa9cf56){
return 0x0<_0x4a6f92(_0x286eff,_0xa9cf56)['length'];

};

}),'contains':_0xb2244e(function(_0x340976){
return _0x340976=_0x340976['replace'](_0xbf0354,_0x1af3b2),function(_0xa96d39){
return-0x1<(_0xa96d39['textContent']||_0xa96d39['innerText']||_0x4e4d12(_0xa96d39))['indexOf'](_0x340976);

};

}),'lang':_0xb2244e(function(_0x287c0e){
return _0x56c703['test'](_0x287c0e||'')||_0x4a6f92['error']('unsupported\x20lang:\x20'+_0x287c0e),_0x287c0e=_0x287c0e['replace'](_0xbf0354,_0x1af3b2)['toLowerCase'](),function(_0x2ed3fb){
var _0x25051c;
do if(_0x25051c=_0x3d13bd?_0x2ed3fb['lang']:_0x2ed3fb['getAttribute']('xml:lang')||_0x2ed3fb['getAttribute']('lang'))return _0x25051c=_0x25051c['toLowerCase'](),_0x25051c===_0x287c0e||0x0===_0x25051c['indexOf'](_0x287c0e+'-');
while((_0x2ed3fb=_0x2ed3fb['parentNode'])&&0x1===_0x2ed3fb['nodeType']);
return!0x1;

};

}),'target':function(_0x306039){
var _0x275f35=_0x51bb99['location']&&_0x51bb99['location']['hash'];
return _0x275f35&&_0x275f35['slice'](0x1)===_0x306039['id'];

},'root':function(_0x4d025a){
return _0x4d025a===_0x46a4ff;

},'focus':function(_0x4eb1bb){
return _0x4eb1bb===_0x59f3a8['activeElement']&&(!_0x59f3a8['hasFocus']||_0x59f3a8['hasFocus']())&&!(!_0x4eb1bb['type']&&!_0x4eb1bb['href']&&!~_0x4eb1bb['tabIndex']);

},'enabled':_0xadb563(!0x1),'disabled':_0xadb563(!0x0),'checked':function(_0xd290f8){
var _0x4f0b52=_0xd290f8['nodeName']['toLowerCase']();
return'input'===_0x4f0b52&&!!_0xd290f8['checked']||'option'===_0x4f0b52&&!!_0xd290f8['selected'];

},'selected':function(_0x532683){
return _0x532683['parentNode']&&_0x532683['parentNode']['selectedIndex'],!0x0===_0x532683['selected'];

},'empty':function(_0xa8b4b){
for(_0xa8b4b=_0xa8b4b['firstChild'];
_0xa8b4b;
_0xa8b4b=_0xa8b4b['nextSibling'])if(0x6>_0xa8b4b['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0xb009b0){
return!_0x44baf8['pseudos']['empty'](_0xb009b0);

},'header':function(_0x57c7bd){
return _0x4e4ca4['test'](_0x57c7bd['nodeName']);

},'input':function(_0x2788c2){
return _0x4ec2f1['test'](_0x2788c2['nodeName']);

},'button':function(_0xc3aa6f){
var _0xf5ed45=_0xc3aa6f['nodeName']['toLowerCase']();
return'input'===_0xf5ed45&&'button'===_0xc3aa6f['type']||'button'===_0xf5ed45;

},'text':function(_0x329b61){
var _0x2c5241;
return'input'===_0x329b61['nodeName']['toLowerCase']()&&'text'===_0x329b61['type']&&(null==(_0x2c5241=_0x329b61['getAttribute']('type'))||'text'===_0x2c5241['toLowerCase']());

},'first':_0x52abc1(function(){
return[0x0];

}),'last':_0x52abc1(function(_0x588f8b,_0x1003ee){
return[_0x1003ee-0x1];

}),'eq':_0x52abc1(function(_0x2ff48f,_0x147984,_0x49d67a){
return[0x0>_0x49d67a?_0x49d67a+_0x147984:_0x49d67a];

}),'even':_0x52abc1(function(_0x54af02,_0xf3079d){
for(var _0x20206a=0x0;
_0x20206a<_0xf3079d;
_0x20206a+=0x2)_0x54af02['push'](_0x20206a);
return _0x54af02;

}),'odd':_0x52abc1(function(_0x288d7c,_0x330c06){
for(var _0x3b656f=0x1;
_0x3b656f<_0x330c06;
_0x3b656f+=0x2)_0x288d7c['push'](_0x3b656f);
return _0x288d7c;

}),'lt':_0x52abc1(function(_0x4deaf6,_0xc57a5c,_0x179eb2){
for(_0xc57a5c=0x0>_0x179eb2?_0x179eb2+_0xc57a5c:_0x179eb2;
0x0<=--_0xc57a5c;
)_0x4deaf6['push'](_0xc57a5c);
return _0x4deaf6;

}),'gt':_0x52abc1(function(_0x19b8e2,_0x2bca22,_0x3c68a0){
for(_0x3c68a0=0x0>_0x3c68a0?_0x3c68a0+_0x2bca22:_0x3c68a0;
++_0x3c68a0<_0x2bca22;
)_0x19b8e2['push'](_0x3c68a0);
return _0x19b8e2;

})
}
},_0x44baf8['pseudos']['nth']=_0x44baf8['pseudos']['eq'];
for(_0x578ee1 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x44baf8['pseudos'][_0x578ee1]=_0x5e43eb(_0x578ee1);
for(_0x578ee1 in{
'submit':!0x0,'reset':!0x0
})_0x44baf8['pseudos'][_0x578ee1]=_0x16106d(_0x578ee1);
_0x4e5c00['prototype']=_0x44baf8['filters']=_0x44baf8['pseudos'],_0x44baf8['setFilters']=new _0x4e5c00(),_0x47cf76=_0x4a6f92['tokenize']=function(_0x3c1ee4,_0x473338){
var _0x17113f,_0x5f1647,_0x2bd193,_0x1c9cf5,_0x4aa872,_0x9e45a,_0x25c37c;
if(_0x4aa872=_0x43ce15[_0x3c1ee4+'\x20'])return _0x473338?0x0:_0x4aa872['slice'](0x0);
_0x4aa872=_0x3c1ee4,_0x9e45a=[];
for(_0x25c37c=_0x44baf8['preFilter'];
_0x4aa872;
){
_0x17113f&&!(_0x5f1647=_0x2b8dec['exec'](_0x4aa872))||(_0x5f1647&&(_0x4aa872=_0x4aa872['slice'](_0x5f1647[0x0]['length'])||_0x4aa872),_0x9e45a['push'](_0x2bd193=[])),_0x17113f=!0x1,(_0x5f1647=_0x1b42c7['exec'](_0x4aa872))&&(_0x17113f=_0x5f1647['shift'](),_0x2bd193['push']({
'value':_0x17113f,'type':_0x5f1647[0x0]['replace'](_0x21b0b1,'\x20')
}),_0x4aa872=_0x4aa872['slice'](_0x17113f['length']));
for(_0x1c9cf5 in _0x44baf8['filter'])!(_0x5f1647=_0x55b569[_0x1c9cf5]['exec'](_0x4aa872))||_0x25c37c[_0x1c9cf5]&&!(_0x5f1647=_0x25c37c[_0x1c9cf5](_0x5f1647))||(_0x17113f=_0x5f1647['shift'](),_0x2bd193['push']({
'value':_0x17113f,'type':_0x1c9cf5,'matches':_0x5f1647
}),_0x4aa872=_0x4aa872['slice'](_0x17113f['length']));
if(!_0x17113f)break;

}return _0x473338?_0x4aa872['length']:_0x4aa872?_0x4a6f92['error'](_0x3c1ee4):_0x43ce15(_0x3c1ee4,_0x9e45a)['slice'](0x0);

},_0x4b5daa=(_0x4e52f9=_0x4a6f92['compile']=function(_0x46b0c2,_0x564ba3){
var _0x11786b,_0x414500=[],_0xbbfd70=[],_0x4af7af=_0x42437d[_0x46b0c2+'\x20'];
if(!_0x4af7af){
_0x564ba3||(_0x564ba3=_0x47cf76(_0x46b0c2));
for(_0x11786b=_0x564ba3['length'];
_0x11786b--;
)_0x4af7af=_0x2c6a67(_0x564ba3[_0x11786b]),_0x4af7af[_0x392b8b]?_0x414500['push'](_0x4af7af):_0xbbfd70['push'](_0x4af7af);
_0x11786b=_0x42437d;
var _0x45b70f=0x0<_0x414500['length'],_0x1a9ac3=0x0<_0xbbfd70['length'],_0x4af7af=function(_0xd30180,_0x2a7d64,_0x85260f,_0x2013f2,_0x557c02){
var _0x15b11b,_0x30a344,_0x40554b,_0x5cb9fb=0x0,_0x36056b='0',_0xf5c708=_0xd30180&&[],_0x3b3356=[],_0x46eee=_0x537ed5,_0x348689=_0xd30180||_0x1a9ac3&&_0x44baf8['find']['TAG']('*',_0x557c02),_0x8c312f=_0x138e41+=null==_0x46eee?0x1:Math['random']()||0.1,_0x10d46c=_0x348689['length'];
for(_0x557c02&&(_0x537ed5=_0x2a7d64===_0x59f3a8||_0x2a7d64||_0x557c02);
_0x36056b!==_0x10d46c&&null!=(_0x15b11b=_0x348689[_0x36056b]);
_0x36056b++){
if(_0x1a9ac3&&_0x15b11b){
_0x30a344=0x0;
for(_0x2a7d64||_0x15b11b['ownerDocument']===_0x59f3a8||(_0x3f792e(_0x15b11b),_0x85260f=!_0x3d13bd);
_0x40554b=_0xbbfd70[_0x30a344++];
)if(_0x40554b(_0x15b11b,_0x2a7d64||_0x59f3a8,_0x85260f)){
_0x2013f2['push'](_0x15b11b);
break;

}_0x557c02&&(_0x138e41=_0x8c312f);

}_0x45b70f&&((_0x15b11b=!_0x40554b&&_0x15b11b)&&_0x5cb9fb--,_0xd30180&&_0xf5c708['push'](_0x15b11b));

}if(_0x5cb9fb+=_0x36056b,_0x45b70f&&_0x36056b!==_0x5cb9fb){
for(_0x30a344=0x0;
_0x40554b=_0x414500[_0x30a344++];
)_0x40554b(_0xf5c708,_0x3b3356,_0x2a7d64,_0x85260f);
if(_0xd30180){
if(0x0<_0x5cb9fb){
for(;
_0x36056b--;
)_0xf5c708[_0x36056b]||_0x3b3356[_0x36056b]||(_0x3b3356[_0x36056b]=_0x38ddea['call'](_0x2013f2));

}_0x3b3356=_0x3faa5d(_0x3b3356);

}_0x3bd0f3['apply'](_0x2013f2,_0x3b3356),_0x557c02&&!_0xd30180&&0x0<_0x3b3356['length']&&0x1<_0x5cb9fb+_0x414500['length']&&_0x4a6f92['uniqueSort'](_0x2013f2);

}return _0x557c02&&(_0x138e41=_0x8c312f,_0x537ed5=_0x46eee),_0xf5c708;

},_0x4af7af=_0x45b70f?_0xb2244e(_0x4af7af):_0x4af7af,_0x4af7af=_0x11786b(_0x46b0c2,_0x4af7af);
_0x4af7af['selector']=_0x46b0c2;

}return _0x4af7af;

},_0x3d7a9f=_0x4a6f92['select']=function(_0x3b68c2,_0x3def31,_0x1acb6a,_0x494da0){
var _0x32fb26,_0xa6ff36,_0x486b0e,_0x5ce12b,_0x1bbe03,_0x4e5755='function'==typeof _0x3b68c2&&_0x3b68c2,_0x24d16e=!_0x494da0&&_0x47cf76(_0x3b68c2=_0x4e5755['selector']||_0x3b68c2);
if(_0x1acb6a=_0x1acb6a||[],0x1===_0x24d16e['length']){
if(_0xa6ff36=_0x24d16e[0x0]=_0x24d16e[0x0]['slice'](0x0),0x2<_0xa6ff36['length']&&'ID'===(_0x486b0e=_0xa6ff36[0x0])['type']&&0x9===_0x3def31['nodeType']&&_0x3d13bd&&_0x44baf8['relative'][_0xa6ff36[0x1]['type']]){
if(_0x3def31=(_0x44baf8['find']['ID'](_0x486b0e['matches'][0x0]['replace'](_0xbf0354,_0x1af3b2),_0x3def31)||[])[0x0],!_0x3def31)return _0x1acb6a;
_0x4e5755&&(_0x3def31=_0x3def31['parentNode']),_0x3b68c2=_0x3b68c2['slice'](_0xa6ff36['shift']()['value']['length']);

}for(_0x32fb26=_0x55b569['needsContext']['test'](_0x3b68c2)?0x0:_0xa6ff36['length'];
_0x32fb26--&&!(_0x486b0e=_0xa6ff36[_0x32fb26],_0x44baf8['relative'][_0x5ce12b=_0x486b0e['type']]);
)if((_0x1bbe03=_0x44baf8['find'][_0x5ce12b])&&(_0x494da0=_0x1bbe03(_0x486b0e['matches'][0x0]['replace'](_0xbf0354,_0x1af3b2),_0x37a3d3['test'](_0xa6ff36[0x0]['type'])&&_0x23d499(_0x3def31['parentNode'])||_0x3def31))){
if(_0xa6ff36['splice'](_0x32fb26,0x1),_0x3b68c2=_0x494da0['length']&&_0x4aad95(_0xa6ff36),!_0x3b68c2)return _0x3bd0f3['apply'](_0x1acb6a,_0x494da0),_0x1acb6a;
break;

}
}return(_0x4e5755||_0x4e52f9(_0x3b68c2,_0x24d16e))(_0x494da0,_0x3def31,!_0x3d13bd,_0x1acb6a,!_0x3def31||_0x37a3d3['test'](_0x3b68c2)&&_0x23d499(_0x3def31['parentNode'])||_0x3def31),_0x1acb6a;

},_0x58686c['sortStable']=_0x392b8b['split']('')['sort'](_0x57b702)['join']('')===_0x392b8b,_0x58686c['detectDuplicates']=!!_0x2a85b6,_0x3f792e(),_0x58686c['sortDetached']=_0x1c0439(function(_0x175da0){
return 0x1&_0x175da0['compareDocumentPosition'](_0x59f3a8['createElement']('fieldset'));

}),_0x1c0439(function(_0x41601d){
return _0x41601d['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x41601d['firstChild']['getAttribute']('href');

})||_0x20b292('type|href|height|width',function(_0x35f391,_0x18f447,_0x2fbf0e){
if(!_0x2fbf0e)return _0x35f391['getAttribute'](_0x18f447,'type'===_0x18f447['toLowerCase']()?0x1:0x2);

}),_0x58686c['attributes']&&_0x1c0439(function(_0x514eba){
return _0x514eba['innerHTML']='<input/>',_0x514eba['firstChild']['setAttribute']('value',''),''===_0x514eba['firstChild']['getAttribute']('value');

})||_0x20b292('value',function(_0x151269,_0x1c85b0,_0x4cd870){
if(!_0x4cd870&&'input'===_0x151269['nodeName']['toLowerCase']())return _0x151269['defaultValue'];

}),_0x1c0439(function(_0x5e6ccf){
return null==_0x5e6ccf['getAttribute']('disabled');

})||_0x20b292('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4af0dc,_0x5d6e17,_0x826f6d){
var _0x17c9a7;
if(!_0x826f6d)return!0x0===_0x4af0dc[_0x5d6e17]?_0x5d6e17['toLowerCase']():(_0x17c9a7=_0x4af0dc['getAttributeNode'](_0x5d6e17))&&_0x17c9a7['specified']?_0x17c9a7['value']:null;

}),_0x4a6f92),_0x2f3eb0['find']=_0x4b5daa,_0x2f3eb0['expr']=_0x4b5daa['selectors'],_0x2f3eb0['expr'][':']=_0x2f3eb0['expr']['pseudos'],_0x2f3eb0['uniqueSort']=_0x2f3eb0['unique']=_0x4b5daa['uniqueSort'],_0x2f3eb0['text']=_0x4b5daa['getText'],_0x2f3eb0['isXMLDoc']=_0x4b5daa['isXML'],_0x2f3eb0['contains']=_0x4b5daa['contains'],_0x2f3eb0['escapeSelector']=_0x4b5daa['escape'];
var _0x27d907=function(_0xfd710a,_0x155670,_0x523900){
for(var _0x3203c4=[],_0xb89fb8=void 0x0!==_0x523900;
(_0xfd710a=_0xfd710a[_0x155670])&&0x9!==_0xfd710a['nodeType'];
)if(0x1===_0xfd710a['nodeType']){
if(_0xb89fb8&&_0x2f3eb0(_0xfd710a)['is'](_0x523900))break;
_0x3203c4['push'](_0xfd710a);

}return _0x3203c4;

},_0x42ad8a=function(_0x260eec,_0x12b2e7){
for(var _0x23041a=[];
_0x260eec;
_0x260eec=_0x260eec['nextSibling'])0x1===_0x260eec['nodeType']&&_0x260eec!==_0x12b2e7&&_0x23041a['push'](_0x260eec);
return _0x23041a;

},_0x4b3b70=_0x2f3eb0['expr']['match']['needsContext'],_0x329dd7=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x3739b2=/^.[^:#\[\.,]*$/;
_0x2f3eb0['filter']=function(_0x21060a,_0x34525b,_0x1e5c25){
var _0x445ca5=_0x34525b[0x0];
return _0x1e5c25&&(_0x21060a=':not('+_0x21060a+')'),0x1===_0x34525b['length']&&0x1===_0x445ca5['nodeType']?_0x2f3eb0['find']['matchesSelector'](_0x445ca5,_0x21060a)?[_0x445ca5]:[]:_0x2f3eb0['find']['matches'](_0x21060a,_0x2f3eb0['grep'](_0x34525b,function(_0x51e69a){
return 0x1===_0x51e69a['nodeType'];

}));

},_0x2f3eb0['fn']['extend']({
'find':function(_0x32b659){
var _0x5716b2,_0x12a510,_0x759104=this['length'],_0x2169ce=this;
if('string'!=typeof _0x32b659)return this['pushStack'](_0x2f3eb0(_0x32b659)['filter'](function(){
for(_0x5716b2=0x0;
_0x5716b2<_0x759104;
_0x5716b2++)if(_0x2f3eb0['contains'](_0x2169ce[_0x5716b2],this))return!0x0;

}));
_0x12a510=this['pushStack']([]);
for(_0x5716b2=0x0;
_0x5716b2<_0x759104;
_0x5716b2++)_0x2f3eb0['find'](_0x32b659,_0x2169ce[_0x5716b2],_0x12a510);
return 0x1<_0x759104?_0x2f3eb0['uniqueSort'](_0x12a510):_0x12a510;

},'filter':function(_0x23102e){
return this['pushStack'](_0x45d281(this,_0x23102e||[],!0x1));

},'not':function(_0x735340){
return this['pushStack'](_0x45d281(this,_0x735340||[],!0x0));

},'is':function(_0x4c9460){
return!!_0x45d281(this,'string'==typeof _0x4c9460&&_0x4b3b70['test'](_0x4c9460)?_0x2f3eb0(_0x4c9460):_0x4c9460||[],!0x1)['length'];

}
});
var _0x1500f5,_0x1cd6c0=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x2f3eb0['fn']['init']=function(_0x4418b9,_0x452aab,_0x1f10ee){
var _0x59f5e2,_0x573f2c;
if(!_0x4418b9)return this;
if(_0x1f10ee=_0x1f10ee||_0x1500f5,'string'==typeof _0x4418b9){
if(_0x59f5e2='<'===_0x4418b9[0x0]&&'>'===_0x4418b9[_0x4418b9['length']-0x1]&&0x3<=_0x4418b9['length']?[null,_0x4418b9,null]:_0x1cd6c0['exec'](_0x4418b9),!_0x59f5e2||!_0x59f5e2[0x1]&&_0x452aab)return!_0x452aab||_0x452aab['jquery']?(_0x452aab||_0x1f10ee)['find'](_0x4418b9):this['constructor'](_0x452aab)['find'](_0x4418b9);
if(_0x59f5e2[0x1]){
if(_0x452aab=_0x452aab instanceof _0x2f3eb0?_0x452aab[0x0]:_0x452aab,_0x2f3eb0['merge'](this,_0x2f3eb0['parseHTML'](_0x59f5e2[0x1],_0x452aab&&_0x452aab['nodeType']?_0x452aab['ownerDocument']||_0x452aab:_0x531db6,!0x0)),_0x329dd7['test'](_0x59f5e2[0x1])&&_0x2f3eb0['isPlainObject'](_0x452aab)){
for(_0x59f5e2 in _0x452aab)_0x2f3eb0['isFunction'](this[_0x59f5e2])?this[_0x59f5e2](_0x452aab[_0x59f5e2]):this['attr'](_0x59f5e2,_0x452aab[_0x59f5e2]);

}return this;

}return _0x573f2c=_0x531db6['getElementById'](_0x59f5e2[0x2]),_0x573f2c&&(this[0x0]=_0x573f2c,this['length']=0x1),this;

}return _0x4418b9['nodeType']?(this[0x0]=_0x4418b9,this['length']=0x1,this):_0x2f3eb0['isFunction'](_0x4418b9)?void 0x0!==_0x1f10ee['ready']?_0x1f10ee['ready'](_0x4418b9):_0x4418b9(_0x2f3eb0):_0x2f3eb0['makeArray'](_0x4418b9,this);

})['prototype']=_0x2f3eb0['fn'],_0x1500f5=_0x2f3eb0(_0x531db6);
var _0x8e3fa7=/^(?:parents|prev(?:Until|All))/,_0x565818={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x2f3eb0['fn']['extend']({
'has':function(_0x316b03){
var _0x369052=_0x2f3eb0(_0x316b03,this),_0x5201de=_0x369052['length'];
return this['filter'](function(){
for(var _0x1b2858=0x0;
_0x1b2858<_0x5201de;
_0x1b2858++)if(_0x2f3eb0['contains'](this,_0x369052[_0x1b2858]))return!0x0;

});

},'closest':function(_0x5e1e62,_0x1d35bb){
var _0x2b5d04,_0x5ef141=0x0,_0x456e40=this['length'],_0x3cf811=[],_0x9ee481='string'!=typeof _0x5e1e62&&_0x2f3eb0(_0x5e1e62);
if(!_0x4b3b70['test'](_0x5e1e62)){
for(;
_0x5ef141<_0x456e40;
_0x5ef141++)for(_0x2b5d04=this[_0x5ef141];
_0x2b5d04&&_0x2b5d04!==_0x1d35bb;
_0x2b5d04=_0x2b5d04['parentNode'])if(0xb>_0x2b5d04['nodeType']&&(_0x9ee481?-0x1<_0x9ee481['index'](_0x2b5d04):0x1===_0x2b5d04['nodeType']&&_0x2f3eb0['find']['matchesSelector'](_0x2b5d04,_0x5e1e62))){
_0x3cf811['push'](_0x2b5d04);
break;

}
}return this['pushStack'](0x1<_0x3cf811['length']?_0x2f3eb0['uniqueSort'](_0x3cf811):_0x3cf811);

},'index':function(_0x29bebe){
return _0x29bebe?'string'==typeof _0x29bebe?_0xaa575f['call'](_0x2f3eb0(_0x29bebe),this[0x0]):_0xaa575f['call'](this,_0x29bebe['jquery']?_0x29bebe[0x0]:_0x29bebe):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0xd59c5a,_0x4a1b94){
return this['pushStack'](_0x2f3eb0['uniqueSort'](_0x2f3eb0['merge'](this['get'](),_0x2f3eb0(_0xd59c5a,_0x4a1b94))));

},'addBack':function(_0x291ba0){
return this['add'](null==_0x291ba0?this['prevObject']:this['prevObject']['filter'](_0x291ba0));

}
}),_0x2f3eb0['each']({
'parent':function(_0x266221){
return(_0x266221=_0x266221['parentNode'])&&0xb!==_0x266221['nodeType']?_0x266221:null;

},'parents':function(_0x419872){
return _0x27d907(_0x419872,'parentNode');

},'parentsUntil':function(_0x5b9227,_0x2b4676,_0x5ddced){
return _0x27d907(_0x5b9227,'parentNode',_0x5ddced);

},'next':function(_0x53460c){
return _0x528702(_0x53460c,'nextSibling');

},'prev':function(_0x1b70a0){
return _0x528702(_0x1b70a0,'previousSibling');

},'nextAll':function(_0x4b9166){
return _0x27d907(_0x4b9166,'nextSibling');

},'prevAll':function(_0x17142b){
return _0x27d907(_0x17142b,'previousSibling');

},'nextUntil':function(_0x4063a8,_0x5e7f7e,_0x319ba6){
return _0x27d907(_0x4063a8,'nextSibling',_0x319ba6);

},'prevUntil':function(_0x171296,_0x2656f7,_0x2dfdb9){
return _0x27d907(_0x171296,'previousSibling',_0x2dfdb9);

},'siblings':function(_0x3d023d){
return _0x42ad8a((_0x3d023d['parentNode']||{

})['firstChild'],_0x3d023d);

},'children':function(_0x27ce21){
return _0x42ad8a(_0x27ce21['firstChild']);

},'contents':function(_0x321488){
return _0x5bb5e8(_0x321488,'iframe')?_0x321488['contentDocument']:(_0x5bb5e8(_0x321488,'template')&&(_0x321488=_0x321488['content']||_0x321488),_0x2f3eb0['merge']([],_0x321488['childNodes']));

}
},function(_0x1aed29,_0x58e628){
_0x2f3eb0['fn'][_0x1aed29]=function(_0x59b316,_0x1831d9){
var _0x11d3f9=_0x2f3eb0['map'](this,_0x58e628,_0x59b316);
return'Until'!==_0x1aed29['slice'](-0x5)&&(_0x1831d9=_0x59b316),_0x1831d9&&'string'==typeof _0x1831d9&&(_0x11d3f9=_0x2f3eb0['filter'](_0x1831d9,_0x11d3f9)),0x1<this['length']&&(_0x565818[_0x1aed29]||_0x2f3eb0['uniqueSort'](_0x11d3f9),_0x8e3fa7['test'](_0x1aed29)&&_0x11d3f9['reverse']()),this['pushStack'](_0x11d3f9);

};

});
var _0x112db0=/[^\x20\t\r\n\f]+/g;
_0x2f3eb0['Callbacks']=function(_0x25fb57){
var _0x9124bb;
if('string'==typeof _0x25fb57){
var _0x11886c={

};
_0x9124bb=(_0x2f3eb0['each'](_0x25fb57['match'](_0x112db0)||[],function(_0x41951f,_0x5df0a0){
_0x11886c[_0x5df0a0]=!0x0;

}),_0x11886c);

}else _0x9124bb=_0x2f3eb0['extend']({

},_0x25fb57);
_0x25fb57=_0x9124bb;
var _0x22ecce,_0x9a28bf,_0x2b7ba3,_0x42a64b,_0x3af339=[],_0xcb0c87=[],_0x5f1609=-0x1,_0x2fcc5f=function(){
_0x42a64b=_0x42a64b||_0x25fb57['once'];
for(_0x2b7ba3=_0x22ecce=!0x0;
_0xcb0c87['length'];
_0x5f1609=-0x1)for(_0x9a28bf=_0xcb0c87['shift']();
++_0x5f1609<_0x3af339['length'];
)!0x1===_0x3af339[_0x5f1609]['apply'](_0x9a28bf[0x0],_0x9a28bf[0x1])&&_0x25fb57['stopOnFalse']&&(_0x5f1609=_0x3af339['length'],_0x9a28bf=!0x1);
_0x25fb57['memory']||(_0x9a28bf=!0x1),_0x22ecce=!0x1,_0x42a64b&&(_0x3af339=_0x9a28bf?[]:'');

},_0x520a15={
'add':function(){
return _0x3af339&&(_0x9a28bf&&!_0x22ecce&&(_0x5f1609=_0x3af339['length']-0x1,_0xcb0c87['push'](_0x9a28bf)),function _0xd2c949(_0x214c82){
_0x2f3eb0['each'](_0x214c82,function(_0xa1d81b,_0x196764){
_0x2f3eb0['isFunction'](_0x196764)?_0x25fb57['unique']&&_0x520a15['has'](_0x196764)||_0x3af339['push'](_0x196764):_0x196764&&_0x196764['length']&&'string'!==_0x2f3eb0['type'](_0x196764)&&_0xd2c949(_0x196764);

});

}(arguments),_0x9a28bf&&!_0x22ecce&&_0x2fcc5f()),this;

},'remove':function(){
return _0x2f3eb0['each'](arguments,function(_0x13e1eb,_0x123c96){
for(var _0x45bf09;
-0x1<(_0x45bf09=_0x2f3eb0['inArray'](_0x123c96,_0x3af339,_0x45bf09));
)_0x3af339['splice'](_0x45bf09,0x1),_0x45bf09<=_0x5f1609&&_0x5f1609--;

}),this;

},'has':function(_0x17be9b){
return _0x17be9b?-0x1<_0x2f3eb0['inArray'](_0x17be9b,_0x3af339):0x0<_0x3af339['length'];

},'empty':function(){
return _0x3af339&&(_0x3af339=[]),this;

},'disable':function(){
return _0x42a64b=_0xcb0c87=[],_0x3af339=_0x9a28bf='',this;

},'disabled':function(){
return!_0x3af339;

},'lock':function(){
return _0x42a64b=_0xcb0c87=[],_0x9a28bf||_0x22ecce||(_0x3af339=_0x9a28bf=''),this;

},'locked':function(){
return!!_0x42a64b;

},'fireWith':function(_0x2660cc,_0xffbc47){
return _0x42a64b||(_0xffbc47=_0xffbc47||[],_0xffbc47=[_0x2660cc,_0xffbc47['slice']?_0xffbc47['slice']():_0xffbc47],_0xcb0c87['push'](_0xffbc47),_0x22ecce||_0x2fcc5f()),this;

},'fire':function(){
return _0x520a15['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x2b7ba3;

}
};
return _0x520a15;

},_0x2f3eb0['extend']({
'Deferred':function(_0x67964e){
var _0x116159=[['notify','progress',_0x2f3eb0['Callbacks']('memory'),_0x2f3eb0['Callbacks']('memory'),0x2],['resolve','done',_0x2f3eb0['Callbacks']('once\x20memory'),_0x2f3eb0['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x2f3eb0['Callbacks']('once\x20memory'),_0x2f3eb0['Callbacks']('once\x20memory'),0x1,'rejected']],_0x5580a7='pending',_0x5e178a={
'state':function(){
return _0x5580a7;

},'always':function(){
return _0x5870c1['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4a0a4e){
return _0x5e178a['then'](null,_0x4a0a4e);

},'pipe':function(){
var _0x1ecd2e=arguments;
return _0x2f3eb0['Deferred'](function(_0x4a5f1d){
_0x2f3eb0['each'](_0x116159,function(_0x59e8cd,_0x59645a){
var _0x46aa23=_0x2f3eb0['isFunction'](_0x1ecd2e[_0x59645a[0x4]])&&_0x1ecd2e[_0x59645a[0x4]];
_0x5870c1[_0x59645a[0x1]](function(){
var _0x319fa2=_0x46aa23&&_0x46aa23['apply'](this,arguments);
_0x319fa2&&_0x2f3eb0['isFunction'](_0x319fa2['promise'])?_0x319fa2['promise']()['progress'](_0x4a5f1d['notify'])['done'](_0x4a5f1d['resolve'])['fail'](_0x4a5f1d['reject']):_0x4a5f1d[_0x59645a[0x0]+'With'](this,_0x46aa23?[_0x319fa2]:arguments);

});

}),_0x1ecd2e=null;

})['promise']();

},'then':function(_0x516a68,_0xbf7bbb,_0x4f854f){
function _0x12b942(_0x2be66f,_0x3f6b2a,_0x162957,_0x80a6c7){
return function(){
var _0x2f8dd8=this,_0x1e4bf5=arguments,_0x284f10=function(){
var _0x1c4fb3,_0x309ec2;
if(!(_0x2be66f<_0xae2979)){
if(_0x1c4fb3=_0x162957['apply'](_0x2f8dd8,_0x1e4bf5),_0x1c4fb3===_0x3f6b2a['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x309ec2=_0x1c4fb3&&('object'==typeof _0x1c4fb3||'function'==typeof _0x1c4fb3)&&_0x1c4fb3['then'],_0x2f3eb0['isFunction'](_0x309ec2)?_0x80a6c7?_0x309ec2['call'](_0x1c4fb3,_0x12b942(_0xae2979,_0x3f6b2a,_0x5b875b,_0x80a6c7),_0x12b942(_0xae2979,_0x3f6b2a,_0x32b4da,_0x80a6c7)):(_0xae2979++,_0x309ec2['call'](_0x1c4fb3,_0x12b942(_0xae2979,_0x3f6b2a,_0x5b875b,_0x80a6c7),_0x12b942(_0xae2979,_0x3f6b2a,_0x32b4da,_0x80a6c7),_0x12b942(_0xae2979,_0x3f6b2a,_0x5b875b,_0x3f6b2a['notifyWith']))):(_0x162957!==_0x5b875b&&(_0x2f8dd8=void 0x0,_0x1e4bf5=[_0x1c4fb3]),(_0x80a6c7||_0x3f6b2a['resolveWith'])(_0x2f8dd8,_0x1e4bf5));

}
},_0x3a377c=_0x80a6c7?_0x284f10:function(){
try{
_0x284f10();

}catch(_0x17fa1f){
_0x2f3eb0['Deferred']['exceptionHook']&&_0x2f3eb0['Deferred']['exceptionHook'](_0x17fa1f,_0x3a377c['stackTrace']),_0x2be66f+0x1>=_0xae2979&&(_0x162957!==_0x32b4da&&(_0x2f8dd8=void 0x0,_0x1e4bf5=[_0x17fa1f]),_0x3f6b2a['rejectWith'](_0x2f8dd8,_0x1e4bf5));

}
};
_0x2be66f?_0x3a377c():(_0x2f3eb0['Deferred']['getStackHook']&&(_0x3a377c['stackTrace']=_0x2f3eb0['Deferred']['getStackHook']()),_0x145264['setTimeout'](_0x3a377c));

};

}var _0xae2979=0x0;
return _0x2f3eb0['Deferred'](function(_0x301cb4){
_0x116159[0x0][0x3]['add'](_0x12b942(0x0,_0x301cb4,_0x2f3eb0['isFunction'](_0x4f854f)?_0x4f854f:_0x5b875b,_0x301cb4['notifyWith'])),_0x116159[0x1][0x3]['add'](_0x12b942(0x0,_0x301cb4,_0x2f3eb0['isFunction'](_0x516a68)?_0x516a68:_0x5b875b)),_0x116159[0x2][0x3]['add'](_0x12b942(0x0,_0x301cb4,_0x2f3eb0['isFunction'](_0xbf7bbb)?_0xbf7bbb:_0x32b4da));

})['promise']();

},'promise':function(_0x46881b){
return null!=_0x46881b?_0x2f3eb0['extend'](_0x46881b,_0x5e178a):_0x5e178a;

}
},_0x5870c1={

};
return _0x2f3eb0['each'](_0x116159,function(_0x5d5172,_0x203889){
var _0x3ac150=_0x203889[0x2],_0x430bde=_0x203889[0x5];
_0x5e178a[_0x203889[0x1]]=_0x3ac150['add'],_0x430bde&&_0x3ac150['add'](function(){
_0x5580a7=_0x430bde;

},_0x116159[0x3-_0x5d5172][0x2]['disable'],_0x116159[0x0][0x2]['lock']),_0x3ac150['add'](_0x203889[0x3]['fire']),_0x5870c1[_0x203889[0x0]]=function(){
return _0x5870c1[_0x203889[0x0]+'With'](this===_0x5870c1?void 0x0:this,arguments),this;

},_0x5870c1[_0x203889[0x0]+'With']=_0x3ac150['fireWith'];

}),_0x5e178a['promise'](_0x5870c1),_0x67964e&&_0x67964e['call'](_0x5870c1,_0x5870c1),_0x5870c1;

},'when':function(_0x6fe31c){
var _0x30f186=arguments['length'],_0x2f9212=_0x30f186,_0x59d9cb=Array(_0x2f9212),_0x165a70=_0x2bda23['call'](arguments),_0x2a30fd=_0x2f3eb0['Deferred'](),_0x40ae75=function(_0x10ede9){
return function(_0x4ccc56){
_0x59d9cb[_0x10ede9]=this,_0x165a70[_0x10ede9]=0x1<arguments['length']?_0x2bda23['call'](arguments):_0x4ccc56,--_0x30f186||_0x2a30fd['resolveWith'](_0x59d9cb,_0x165a70);

};

};
if(0x1>=_0x30f186&&(_0x34bd6b(_0x6fe31c,_0x2a30fd['done'](_0x40ae75(_0x2f9212))['resolve'],_0x2a30fd['reject'],!_0x30f186),'pending'===_0x2a30fd['state']()||_0x2f3eb0['isFunction'](_0x165a70[_0x2f9212]&&_0x165a70[_0x2f9212]['then'])))return _0x2a30fd['then']();
for(;
_0x2f9212--;
)_0x34bd6b(_0x165a70[_0x2f9212],_0x40ae75(_0x2f9212),_0x2a30fd['reject']);
return _0x2a30fd['promise']();

}
});
var _0xb2aff1=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x2f3eb0['Deferred']['exceptionHook']=function(_0x327b6b,_0x23b0cf){
_0x145264['console']&&_0x145264['console']['warn']&&_0x327b6b&&_0xb2aff1['test'](_0x327b6b['name'])&&_0x145264['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x327b6b['message'],_0x327b6b['stack'],_0x23b0cf);

},_0x2f3eb0['readyException']=function(_0x1e5362){
_0x145264['setTimeout'](function(){
throw _0x1e5362;

});

};
var _0x557940=_0x2f3eb0['Deferred']();
_0x2f3eb0['fn']['ready']=function(_0x4da739){
return _0x557940['then'](_0x4da739)['catch'](function(_0x335be1){
_0x2f3eb0['readyException'](_0x335be1);

}),this;

},_0x2f3eb0['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x3b672c){
(!0x0===_0x3b672c?--_0x2f3eb0['readyWait']:_0x2f3eb0['isReady'])||(_0x2f3eb0['isReady']=!0x0,!0x0!==_0x3b672c&&0x0<--_0x2f3eb0['readyWait']||_0x557940['resolveWith'](_0x531db6,[_0x2f3eb0]));

}
}),_0x2f3eb0['ready']['then']=_0x557940['then'],'complete'===_0x531db6['readyState']||'loading'!==_0x531db6['readyState']&&!_0x531db6['documentElement']['doScroll']?_0x145264['setTimeout'](_0x2f3eb0['ready']):(_0x531db6['addEventListener']('DOMContentLoaded',_0x22f92e),_0x145264['addEventListener']('load',_0x22f92e));
var _0x251ec8=function(_0x1317bd,_0xdc9ad4,_0xceee44,_0x1e5f86,_0x3f2be7,_0x3653b0,_0x4b612b){
var _0x302ff3=0x0,_0x2fb212=_0x1317bd['length'],_0x46ea0b=null==_0xceee44;
if('object'===_0x2f3eb0['type'](_0xceee44)){
for(_0x302ff3 in(_0x3f2be7=!0x0,_0xceee44))_0x251ec8(_0x1317bd,_0xdc9ad4,_0x302ff3,_0xceee44[_0x302ff3],!0x0,_0x3653b0,_0x4b612b);

}else{
if(void 0x0!==_0x1e5f86&&(_0x3f2be7=!0x0,_0x2f3eb0['isFunction'](_0x1e5f86)||(_0x4b612b=!0x0),_0x46ea0b&&(_0x4b612b?(_0xdc9ad4['call'](_0x1317bd,_0x1e5f86),_0xdc9ad4=null):(_0x46ea0b=_0xdc9ad4,_0xdc9ad4=function(_0x3ddd82,_0x4b9071,_0x1f5112){
return _0x46ea0b['call'](_0x2f3eb0(_0x3ddd82),_0x1f5112);

})),_0xdc9ad4)){
for(;
_0x302ff3<_0x2fb212;
_0x302ff3++)_0xdc9ad4(_0x1317bd[_0x302ff3],_0xceee44,_0x4b612b?_0x1e5f86:_0x1e5f86['call'](_0x1317bd[_0x302ff3],_0x302ff3,_0xdc9ad4(_0x1317bd[_0x302ff3],_0xceee44)));

}
}return _0x3f2be7?_0x1317bd:_0x46ea0b?_0xdc9ad4['call'](_0x1317bd):_0x2fb212?_0xdc9ad4(_0x1317bd[0x0],_0xceee44):_0x3653b0;

},_0x1ad70e=function(_0x22d383){
return 0x1===_0x22d383['nodeType']||0x9===_0x22d383['nodeType']||!+_0x22d383['nodeType'];

};
_0x2ec2ed['uid']=0x1,_0x2ec2ed['prototype']={
'cache':function(_0x368688){
var _0x184f06=_0x368688[this['expando']];
return _0x184f06||(_0x184f06={

},_0x1ad70e(_0x368688)&&(_0x368688['nodeType']?_0x368688[this['expando']]=_0x184f06:Object['defineProperty'](_0x368688,this['expando'],{
'value':_0x184f06,'configurable':!0x0
}))),_0x184f06;

},'set':function(_0x28da24,_0x3f47cc,_0x598fc6){
var _0x1c3f40;
_0x28da24=this['cache'](_0x28da24);
if('string'==typeof _0x3f47cc)_0x28da24[_0x2f3eb0['camelCase'](_0x3f47cc)]=_0x598fc6;
else{
for(_0x1c3f40 in _0x3f47cc)_0x28da24[_0x2f3eb0['camelCase'](_0x1c3f40)]=_0x3f47cc[_0x1c3f40];

}return _0x28da24;

},'get':function(_0x38e0fc,_0x145afe){
return void 0x0===_0x145afe?this['cache'](_0x38e0fc):_0x38e0fc[this['expando']]&&_0x38e0fc[this['expando']][_0x2f3eb0['camelCase'](_0x145afe)];

},'access':function(_0x49bb9b,_0x466dc4,_0x13c0e8){
return void 0x0===_0x466dc4||_0x466dc4&&'string'==typeof _0x466dc4&&void 0x0===_0x13c0e8?this['get'](_0x49bb9b,_0x466dc4):(this['set'](_0x49bb9b,_0x466dc4,_0x13c0e8),void 0x0!==_0x13c0e8?_0x13c0e8:_0x466dc4);

},'remove':function(_0x1d00e1,_0x26c8da){
var _0x4990af,_0x148225=_0x1d00e1[this['expando']];
if(void 0x0!==_0x148225){
if(void 0x0!==_0x26c8da){
Array['isArray'](_0x26c8da)?_0x26c8da=_0x26c8da['map'](_0x2f3eb0['camelCase']):(_0x26c8da=_0x2f3eb0['camelCase'](_0x26c8da),_0x26c8da=_0x26c8da in _0x148225?[_0x26c8da]:_0x26c8da['match'](_0x112db0)||[]);
for(_0x4990af=_0x26c8da['length'];
_0x4990af--;
)delete _0x148225[_0x26c8da[_0x4990af]];

}(void 0x0===_0x26c8da||_0x2f3eb0['isEmptyObject'](_0x148225))&&(_0x1d00e1['nodeType']?_0x1d00e1[this['expando']]=void 0x0:delete _0x1d00e1[this['expando']]);

}
},'hasData':function(_0x392eaf){
return _0x392eaf=_0x392eaf[this['expando']],void 0x0!==_0x392eaf&&!_0x2f3eb0['isEmptyObject'](_0x392eaf);

}
};
var _0x44b7c0=new _0x2ec2ed(),_0x2b1bf9=new _0x2ec2ed(),_0x39b0e6=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x16d64c=/[A-Z]/g;
_0x2f3eb0['extend']({
'hasData':function(_0x5583f5){
return _0x2b1bf9['hasData'](_0x5583f5)||_0x44b7c0['hasData'](_0x5583f5);

},'data':function(_0x2a3128,_0x556f25,_0x3e13af){
return _0x2b1bf9['access'](_0x2a3128,_0x556f25,_0x3e13af);

},'removeData':function(_0x123504,_0x2ffcea){
_0x2b1bf9['remove'](_0x123504,_0x2ffcea);

},'_data':function(_0x700cef,_0x4a8a81,_0x2edc94){
return _0x44b7c0['access'](_0x700cef,_0x4a8a81,_0x2edc94);

},'_removeData':function(_0x4fe0a0,_0x4893db){
_0x44b7c0['remove'](_0x4fe0a0,_0x4893db);

}
}),_0x2f3eb0['fn']['extend']({
'data':function(_0x193bf5,_0x556664){
var _0xae2648,_0x487bb7,_0x13d8b2,_0x4ca2bb=this[0x0],_0x31ac93=_0x4ca2bb&&_0x4ca2bb['attributes'];
if(void 0x0===_0x193bf5){
if(this['length']&&(_0x13d8b2=_0x2b1bf9['get'](_0x4ca2bb),0x1===_0x4ca2bb['nodeType']&&!_0x44b7c0['get'](_0x4ca2bb,'hasDataAttrs'))){
for(_0xae2648=_0x31ac93['length'];
_0xae2648--;
)_0x31ac93[_0xae2648]&&(_0x487bb7=_0x31ac93[_0xae2648]['name'],0x0===_0x487bb7['indexOf']('data-')&&(_0x487bb7=_0x2f3eb0['camelCase'](_0x487bb7['slice'](0x5)),_0x17da77(_0x4ca2bb,_0x487bb7,_0x13d8b2[_0x487bb7])));
_0x44b7c0['set'](_0x4ca2bb,'hasDataAttrs',!0x0);

}return _0x13d8b2;

}return'object'==typeof _0x193bf5?this['each'](function(){
_0x2b1bf9['set'](this,_0x193bf5);

}):_0x251ec8(this,function(_0x2e9eaa){
var _0x253b55;
if(_0x4ca2bb&&void 0x0===_0x2e9eaa){
if((_0x253b55=_0x2b1bf9['get'](_0x4ca2bb,_0x193bf5),void 0x0!==_0x253b55)||(_0x253b55=_0x17da77(_0x4ca2bb,_0x193bf5),void 0x0!==_0x253b55))return _0x253b55;

}else this['each'](function(){
_0x2b1bf9['set'](this,_0x193bf5,_0x2e9eaa);

});

},null,_0x556664,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x473e74){
return this['each'](function(){
_0x2b1bf9['remove'](this,_0x473e74);

});

}
}),_0x2f3eb0['extend']({
'queue':function(_0x3660b6,_0xd0e3c2,_0x5d21f7){
var _0x3863e2;
if(_0x3660b6)return _0xd0e3c2=(_0xd0e3c2||'fx')+'queue',_0x3863e2=_0x44b7c0['get'](_0x3660b6,_0xd0e3c2),_0x5d21f7&&(!_0x3863e2||Array['isArray'](_0x5d21f7)?_0x3863e2=_0x44b7c0['access'](_0x3660b6,_0xd0e3c2,_0x2f3eb0['makeArray'](_0x5d21f7)):_0x3863e2['push'](_0x5d21f7)),_0x3863e2||[];

},'dequeue':function(_0x4515ae,_0x4cfce6){
_0x4cfce6=_0x4cfce6||'fx';
var _0x3b1f24=_0x2f3eb0['queue'](_0x4515ae,_0x4cfce6),_0x1ea5bd=_0x3b1f24['length'],_0x1c7f8c=_0x3b1f24['shift'](),_0x28cdce=_0x2f3eb0['_queueHooks'](_0x4515ae,_0x4cfce6),_0x403dd0=function(){
_0x2f3eb0['dequeue'](_0x4515ae,_0x4cfce6);

};
'inprogress'===_0x1c7f8c&&(_0x1c7f8c=_0x3b1f24['shift'](),_0x1ea5bd--),_0x1c7f8c&&('fx'===_0x4cfce6&&_0x3b1f24['unshift']('inprogress'),delete _0x28cdce['stop'],_0x1c7f8c['call'](_0x4515ae,_0x403dd0,_0x28cdce)),!_0x1ea5bd&&_0x28cdce&&_0x28cdce['empty']['fire']();

},'_queueHooks':function(_0x46f2ef,_0x5739c8){
var _0x4bc30a=_0x5739c8+'queueHooks';
return _0x44b7c0['get'](_0x46f2ef,_0x4bc30a)||_0x44b7c0['access'](_0x46f2ef,_0x4bc30a,{
'empty':_0x2f3eb0['Callbacks']('once\x20memory')['add'](function(){
_0x44b7c0['remove'](_0x46f2ef,[_0x5739c8+'queue',_0x4bc30a]);

})
});

}
}),_0x2f3eb0['fn']['extend']({
'queue':function(_0x207678,_0x3bdba1){
var _0x1cdf1a=0x2;
return'string'!=typeof _0x207678&&(_0x3bdba1=_0x207678,_0x207678='fx',_0x1cdf1a--),arguments['length']<_0x1cdf1a?_0x2f3eb0['queue'](this[0x0],_0x207678):void 0x0===_0x3bdba1?this:this['each'](function(){
var _0x328f95=_0x2f3eb0['queue'](this,_0x207678,_0x3bdba1);
_0x2f3eb0['_queueHooks'](this,_0x207678),'fx'===_0x207678&&'inprogress'!==_0x328f95[0x0]&&_0x2f3eb0['dequeue'](this,_0x207678);

});

},'dequeue':function(_0x134d57){
return this['each'](function(){
_0x2f3eb0['dequeue'](this,_0x134d57);

});

},'clearQueue':function(_0x585756){
return this['queue'](_0x585756||'fx',[]);

},'promise':function(_0x2d2b18,_0x2e8d33){
var _0x4da77c,_0x4cc4f5=0x1,_0x4175d7=_0x2f3eb0['Deferred'](),_0x60ee2c=this,_0x33f9a4=this['length'],_0x4d6c2b=function(){
--_0x4cc4f5||_0x4175d7['resolveWith'](_0x60ee2c,[_0x60ee2c]);

};
'string'!=typeof _0x2d2b18&&(_0x2e8d33=_0x2d2b18,_0x2d2b18=void 0x0);
for(_0x2d2b18=_0x2d2b18||'fx';
_0x33f9a4--;
)(_0x4da77c=_0x44b7c0['get'](_0x60ee2c[_0x33f9a4],_0x2d2b18+'queueHooks'))&&_0x4da77c['empty']&&(_0x4cc4f5++,_0x4da77c['empty']['add'](_0x4d6c2b));
return _0x4d6c2b(),_0x4175d7['promise'](_0x2e8d33);

}
});
var _0x40e5cb=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x3955a4=RegExp('^(?:([+-])=|)('+_0x40e5cb+')([a-z%]*)$','i'),_0x16c44b=['Top','Right','Bottom','Left'],_0x12346b=function(_0x439189,_0x2ed9c9){
return _0x439189=_0x2ed9c9||_0x439189,'none'===_0x439189['style']['display']||''===_0x439189['style']['display']&&_0x2f3eb0['contains'](_0x439189['ownerDocument'],_0x439189)&&'none'===_0x2f3eb0['css'](_0x439189,'display');

},_0x2a22ee=function(_0x43a8d1,_0x4b8be6,_0x38848a,_0x31f23b){
var _0x27e065,_0x34dc4a={

};
for(_0x27e065 in _0x4b8be6)_0x34dc4a[_0x27e065]=_0x43a8d1['style'][_0x27e065],_0x43a8d1['style'][_0x27e065]=_0x4b8be6[_0x27e065];
_0x38848a=_0x38848a['apply'](_0x43a8d1,_0x31f23b||[]);
for(_0x27e065 in _0x4b8be6)_0x43a8d1['style'][_0x27e065]=_0x34dc4a[_0x27e065];
return _0x38848a;

},_0x14007d={

};
_0x2f3eb0['fn']['extend']({
'show':function(){
return _0x22064b(this,!0x0);

},'hide':function(){
return _0x22064b(this);

},'toggle':function(_0x456d4a){
return'boolean'==typeof _0x456d4a?_0x456d4a?this['show']():this['hide']():this['each'](function(){
_0x12346b(this)?_0x2f3eb0(this)['show']():_0x2f3eb0(this)['hide']();

});

}
});
var _0x34d051=/^(?:checkbox|radio)$/i,_0x52d133=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x1f45a5=/^$|\/(?:java|ecma)script/i,_0x4bf3d7={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x4bf3d7['optgroup']=_0x4bf3d7['option'],_0x4bf3d7['tbody']=_0x4bf3d7['tfoot']=_0x4bf3d7['colgroup']=_0x4bf3d7['caption']=_0x4bf3d7['thead'],_0x4bf3d7['th']=_0x4bf3d7['td'];
var _0x2d1652=/<|&#?\w+;
/,_0x44848f=_0x531db6['createDocumentFragment']()['appendChild'](_0x531db6['createElement']('div')),_0x1ae1c9=_0x531db6['createElement']('input');
_0x1ae1c9['setAttribute']('type','radio'),_0x1ae1c9['setAttribute']('checked','checked'),_0x1ae1c9['setAttribute']('name','t'),_0x44848f['appendChild'](_0x1ae1c9),_0x44be48['checkClone']=_0x44848f['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x44848f['innerHTML']='<textarea>x</textarea>',_0x44be48['noCloneChecked']=!!_0x44848f['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x495a3c=_0x531db6['documentElement'],_0xa2208e=/^key/,_0x85015=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x369f65=/^([^.]*)(?:\.(.+)|)/;
_0x2f3eb0['event']={
'global':{

},'add':function(_0x522ba3,_0x59840b,_0x35eb3d,_0x48138c,_0x2e7c23){
var _0x1f92c4,_0x122650,_0x24f442,_0x5d80a0,_0x43a1a6,_0x5800b7,_0x40a30f,_0x562385,_0x201555,_0x3deac0;
if(_0x43a1a6=_0x44b7c0['get'](_0x522ba3)){
_0x35eb3d['handler']&&(_0x1f92c4=_0x35eb3d,_0x35eb3d=_0x1f92c4['handler'],_0x2e7c23=_0x1f92c4['selector']),_0x2e7c23&&_0x2f3eb0['find']['matchesSelector'](_0x495a3c,_0x2e7c23),_0x35eb3d['guid']||(_0x35eb3d['guid']=_0x2f3eb0['guid']++),(_0x5d80a0=_0x43a1a6['events'])||(_0x5d80a0=_0x43a1a6['events']={

}),(_0x122650=_0x43a1a6['handle'])||(_0x122650=_0x43a1a6['handle']=function(_0x10cc20){
return'undefined'!=typeof _0x2f3eb0&&_0x2f3eb0['event']['triggered']!==_0x10cc20['type']?_0x2f3eb0['event']['dispatch']['apply'](_0x522ba3,arguments):void 0x0;

}),_0x59840b=(_0x59840b||'')['match'](_0x112db0)||[''];
for(_0x43a1a6=_0x59840b['length'];
_0x43a1a6--;
)_0x24f442=_0x369f65['exec'](_0x59840b[_0x43a1a6])||[],_0x201555=_0x3deac0=_0x24f442[0x1],_0x24f442=(_0x24f442[0x2]||'')['split']('.')['sort'](),_0x201555&&(_0x40a30f=_0x2f3eb0['event']['special'][_0x201555]||{

},_0x201555=(_0x2e7c23?_0x40a30f['delegateType']:_0x40a30f['bindType'])||_0x201555,_0x40a30f=_0x2f3eb0['event']['special'][_0x201555]||{

},_0x5800b7=_0x2f3eb0['extend']({
'type':_0x201555,'origType':_0x3deac0,'data':_0x48138c,'handler':_0x35eb3d,'guid':_0x35eb3d['guid'],'selector':_0x2e7c23,'needsContext':_0x2e7c23&&_0x2f3eb0['expr']['match']['needsContext']['test'](_0x2e7c23),'namespace':_0x24f442['join']('.')
},_0x1f92c4),(_0x562385=_0x5d80a0[_0x201555])||(_0x562385=_0x5d80a0[_0x201555]=[],_0x562385['delegateCount']=0x0,_0x40a30f['setup']&&!0x1!==_0x40a30f['setup']['call'](_0x522ba3,_0x48138c,_0x24f442,_0x122650)||_0x522ba3['addEventListener']&&_0x522ba3['addEventListener'](_0x201555,_0x122650)),_0x40a30f['add']&&(_0x40a30f['add']['call'](_0x522ba3,_0x5800b7),_0x5800b7['handler']['guid']||(_0x5800b7['handler']['guid']=_0x35eb3d['guid'])),_0x2e7c23?_0x562385['splice'](_0x562385['delegateCount']++,0x0,_0x5800b7):_0x562385['push'](_0x5800b7),_0x2f3eb0['event']['global'][_0x201555]=!0x0);

}
},'remove':function(_0x2262e1,_0x3ac30b,_0x5dc9ff,_0x2daf0c,_0x54d029){
var _0x2fdc9b,_0x4031bd,_0x360671,_0x587b67,_0x2967fd,_0x2eaedf,_0x40f463,_0x282d3b,_0x107926,_0x17f346,_0x68966c,_0x1a4ecc=_0x44b7c0['hasData'](_0x2262e1)&&_0x44b7c0['get'](_0x2262e1);
if(_0x1a4ecc&&(_0x587b67=_0x1a4ecc['events'])){
_0x3ac30b=(_0x3ac30b||'')['match'](_0x112db0)||[''];
for(_0x2967fd=_0x3ac30b['length'];
_0x2967fd--;
)if(_0x360671=_0x369f65['exec'](_0x3ac30b[_0x2967fd])||[],_0x107926=_0x68966c=_0x360671[0x1],_0x17f346=(_0x360671[0x2]||'')['split']('.')['sort'](),_0x107926){
_0x40f463=_0x2f3eb0['event']['special'][_0x107926]||{

},_0x107926=(_0x2daf0c?_0x40f463['delegateType']:_0x40f463['bindType'])||_0x107926,_0x282d3b=_0x587b67[_0x107926]||[],_0x360671=_0x360671[0x2]&&RegExp('(^|\x5c.)'+_0x17f346['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x4031bd=_0x2fdc9b=_0x282d3b['length'];
_0x2fdc9b--;
)_0x2eaedf=_0x282d3b[_0x2fdc9b],!_0x54d029&&_0x68966c!==_0x2eaedf['origType']||_0x5dc9ff&&_0x5dc9ff['guid']!==_0x2eaedf['guid']||_0x360671&&!_0x360671['test'](_0x2eaedf['namespace'])||_0x2daf0c&&_0x2daf0c!==_0x2eaedf['selector']&&('**'!==_0x2daf0c||!_0x2eaedf['selector'])||(_0x282d3b['splice'](_0x2fdc9b,0x1),_0x2eaedf['selector']&&_0x282d3b['delegateCount']--,_0x40f463['remove']&&_0x40f463['remove']['call'](_0x2262e1,_0x2eaedf));
_0x4031bd&&!_0x282d3b['length']&&(_0x40f463['teardown']&&!0x1!==_0x40f463['teardown']['call'](_0x2262e1,_0x17f346,_0x1a4ecc['handle'])||_0x2f3eb0['removeEvent'](_0x2262e1,_0x107926,_0x1a4ecc['handle']),delete _0x587b67[_0x107926]);

}else{
for(_0x107926 in _0x587b67)_0x2f3eb0['event']['remove'](_0x2262e1,_0x107926+_0x3ac30b[_0x2967fd],_0x5dc9ff,_0x2daf0c,!0x0);

}_0x2f3eb0['isEmptyObject'](_0x587b67)&&_0x44b7c0['remove'](_0x2262e1,'handle\x20events');

}
},'dispatch':function(_0x4afaad){
var _0x3d4a93=_0x2f3eb0['event']['fix'](_0x4afaad),_0x503dbb,_0x399dfc,_0x2e83b2,_0x2bebcd,_0x254523,_0x3a83db,_0xc972f9=Array(arguments['length']);
_0x399dfc=(_0x44b7c0['get'](this,'events')||{

})[_0x3d4a93['type']]||[];
var _0x5b103f=_0x2f3eb0['event']['special'][_0x3d4a93['type']]||{

};
_0xc972f9[0x0]=_0x3d4a93;
for(_0x503dbb=0x1;
_0x503dbb<arguments['length'];
_0x503dbb++)_0xc972f9[_0x503dbb]=arguments[_0x503dbb];
if(_0x3d4a93['delegateTarget']=this,!_0x5b103f['preDispatch']||!0x1!==_0x5b103f['preDispatch']['call'](this,_0x3d4a93)){
_0x3a83db=_0x2f3eb0['event']['handlers']['call'](this,_0x3d4a93,_0x399dfc);
for(_0x503dbb=0x0;
(_0x2bebcd=_0x3a83db[_0x503dbb++])&&!_0x3d4a93['isPropagationStopped']();
){
_0x3d4a93['currentTarget']=_0x2bebcd['elem'];
for(_0x399dfc=0x0;
(_0x254523=_0x2bebcd['handlers'][_0x399dfc++])&&!_0x3d4a93['isImmediatePropagationStopped']();
)_0x3d4a93['rnamespace']&&!_0x3d4a93['rnamespace']['test'](_0x254523['namespace'])||(_0x3d4a93['handleObj']=_0x254523,_0x3d4a93['data']=_0x254523['data'],_0x2e83b2=((_0x2f3eb0['event']['special'][_0x254523['origType']]||{

})['handle']||_0x254523['handler'])['apply'](_0x2bebcd['elem'],_0xc972f9),void 0x0!==_0x2e83b2&&!0x1===(_0x3d4a93['result']=_0x2e83b2)&&(_0x3d4a93['preventDefault'](),_0x3d4a93['stopPropagation']()));

}return _0x5b103f['postDispatch']&&_0x5b103f['postDispatch']['call'](this,_0x3d4a93),_0x3d4a93['result'];

}
},'handlers':function(_0x2522a7,_0x57b844){
var _0x270485,_0x4e63fa,_0x3d6078,_0xcad469,_0x392cc2,_0x26b321=[],_0x609da=_0x57b844['delegateCount'],_0x102264=_0x2522a7['target'];
if(_0x609da&&_0x102264['nodeType']&&!('click'===_0x2522a7['type']&&0x1<=_0x2522a7['button'])){
for(;
_0x102264!==this;
_0x102264=_0x102264['parentNode']||this)if(0x1===_0x102264['nodeType']&&('click'!==_0x2522a7['type']||!0x0!==_0x102264['disabled'])){
_0xcad469=[],_0x392cc2={

};
for(_0x270485=0x0;
_0x270485<_0x609da;
_0x270485++)_0x4e63fa=_0x57b844[_0x270485],_0x3d6078=_0x4e63fa['selector']+'\x20',void 0x0===_0x392cc2[_0x3d6078]&&(_0x392cc2[_0x3d6078]=_0x4e63fa['needsContext']?-0x1<_0x2f3eb0(_0x3d6078,this)['index'](_0x102264):_0x2f3eb0['find'](_0x3d6078,this,null,[_0x102264])['length']),_0x392cc2[_0x3d6078]&&_0xcad469['push'](_0x4e63fa);
_0xcad469['length']&&_0x26b321['push']({
'elem':_0x102264,'handlers':_0xcad469
});

}
}return _0x102264=this,_0x609da<_0x57b844['length']&&_0x26b321['push']({
'elem':_0x102264,'handlers':_0x57b844['slice'](_0x609da)
}),_0x26b321;

},'addProp':function(_0x24fbb4,_0x1689f2){
Object['defineProperty'](_0x2f3eb0['Event']['prototype'],_0x24fbb4,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x2f3eb0['isFunction'](_0x1689f2)?function(){
if(this['originalEvent'])return _0x1689f2(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x24fbb4];

},'set':function(_0x3fbc74){
Object['defineProperty'](this,_0x24fbb4,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x3fbc74
});

}
});

},'fix':function(_0x32e1f9){
return _0x32e1f9[_0x2f3eb0['expando']]?_0x32e1f9:new _0x2f3eb0['Event'](_0x32e1f9);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x555f88()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x555f88()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x5bb5e8(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x1740b2){
return _0x5bb5e8(_0x1740b2['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x69f0ae){
void 0x0!==_0x69f0ae['result']&&_0x69f0ae['originalEvent']&&(_0x69f0ae['originalEvent']['returnValue']=_0x69f0ae['result']);

}
}
}
},_0x2f3eb0['removeEvent']=function(_0x53a3e1,_0x267d10,_0x8fb503){
_0x53a3e1['removeEventListener']&&_0x53a3e1['removeEventListener'](_0x267d10,_0x8fb503);

},_0x2f3eb0['Event']=function(_0x303eb6,_0xe9ab4d){
return this instanceof _0x2f3eb0['Event']?(_0x303eb6&&_0x303eb6['type']?(this['originalEvent']=_0x303eb6,this['type']=_0x303eb6['type'],this['isDefaultPrevented']=_0x303eb6['defaultPrevented']||void 0x0===_0x303eb6['defaultPrevented']&&!0x1===_0x303eb6['returnValue']?_0x2a5a72:_0x2e82f8,this['target']=_0x303eb6['target']&&0x3===_0x303eb6['target']['nodeType']?_0x303eb6['target']['parentNode']:_0x303eb6['target'],this['currentTarget']=_0x303eb6['currentTarget'],this['relatedTarget']=_0x303eb6['relatedTarget']):this['type']=_0x303eb6,_0xe9ab4d&&_0x2f3eb0['extend'](this,_0xe9ab4d),this['timeStamp']=_0x303eb6&&_0x303eb6['timeStamp']||_0x2f3eb0['now'](),void(this[_0x2f3eb0['expando']]=!0x0)):new _0x2f3eb0['Event'](_0x303eb6,_0xe9ab4d);

},_0x2f3eb0['Event']['prototype']={
'constructor':_0x2f3eb0['Event'],'isDefaultPrevented':_0x2e82f8,'isPropagationStopped':_0x2e82f8,'isImmediatePropagationStopped':_0x2e82f8,'isSimulated':!0x1,'preventDefault':function(){
var _0x314815=this['originalEvent'];
this['isDefaultPrevented']=_0x2a5a72,_0x314815&&!this['isSimulated']&&_0x314815['preventDefault']();

},'stopPropagation':function(){
var _0x50b702=this['originalEvent'];
this['isPropagationStopped']=_0x2a5a72,_0x50b702&&!this['isSimulated']&&_0x50b702['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x5170ce=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x2a5a72,_0x5170ce&&!this['isSimulated']&&_0x5170ce['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x2f3eb0['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x3b1aab){
var _0x271cee=_0x3b1aab['button'];
return null==_0x3b1aab['which']&&_0xa2208e['test'](_0x3b1aab['type'])?null!=_0x3b1aab['charCode']?_0x3b1aab['charCode']:_0x3b1aab['keyCode']:!_0x3b1aab['which']&&void 0x0!==_0x271cee&&_0x85015['test'](_0x3b1aab['type'])?0x1&_0x271cee?0x1:0x2&_0x271cee?0x3:0x4&_0x271cee?0x2:0x0:_0x3b1aab['which'];

}
},_0x2f3eb0['event']['addProp']),_0x2f3eb0['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x36e037,_0xe785ea){
_0x2f3eb0['event']['special'][_0x36e037]={
'delegateType':_0xe785ea,'bindType':_0xe785ea,'handle':function(_0x38aa2d){
var _0x521ff1,_0x52481d=_0x38aa2d['relatedTarget'],_0x2c346d=_0x38aa2d['handleObj'];
return _0x52481d&&(_0x52481d===this||_0x2f3eb0['contains'](this,_0x52481d))||(_0x38aa2d['type']=_0x2c346d['origType'],_0x521ff1=_0x2c346d['handler']['apply'](this,arguments),_0x38aa2d['type']=_0xe785ea),_0x521ff1;

}
};

}),_0x2f3eb0['fn']['extend']({
'on':function(_0x43a95c,_0x1c88f4,_0x168d26,_0x3e89eb){
return _0x439294(this,_0x43a95c,_0x1c88f4,_0x168d26,_0x3e89eb);

},'one':function(_0x2955f7,_0x3aec60,_0x450024,_0x274df0){
return _0x439294(this,_0x2955f7,_0x3aec60,_0x450024,_0x274df0,0x1);

},'off':function(_0x57790f,_0x56f4a6,_0x3e87ee){
var _0x891a7b,_0x59cea1;
if(_0x57790f&&_0x57790f['preventDefault']&&_0x57790f['handleObj'])return _0x891a7b=_0x57790f['handleObj'],_0x2f3eb0(_0x57790f['delegateTarget'])['off'](_0x891a7b['namespace']?_0x891a7b['origType']+'.'+_0x891a7b['namespace']:_0x891a7b['origType'],_0x891a7b['selector'],_0x891a7b['handler']),this;
if('object'==typeof _0x57790f){
for(_0x59cea1 in _0x57790f)this['off'](_0x59cea1,_0x56f4a6,_0x57790f[_0x59cea1]);
return this;

}return!0x1!==_0x56f4a6&&'function'!=typeof _0x56f4a6||(_0x3e87ee=_0x56f4a6,_0x56f4a6=void 0x0),!0x1===_0x3e87ee&&(_0x3e87ee=_0x2e82f8),this['each'](function(){
_0x2f3eb0['event']['remove'](this,_0x57790f,_0x3e87ee,_0x56f4a6);

});

}
});
var _0x23554d=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x2c9912=/<script|<style|<link/i,_0x19449=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x1e1080=/^true\/(.*)/,_0x162d29=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x2f3eb0['extend']({
'htmlPrefilter':function(_0x1e5b6a){
return _0x1e5b6a['replace'](_0x23554d,'<$1></$2>');

},'clone':function(_0x311218,_0x4cb0b2,_0x2cb052){
var _0x1d0d45,_0x246472,_0x1428b9,_0x223b3d,_0x1e0f1f=_0x311218['cloneNode'](!0x0),_0x51fc5e=_0x2f3eb0['contains'](_0x311218['ownerDocument'],_0x311218);
if(!_0x44be48['noCloneChecked']&&!(0x1!==_0x311218['nodeType']&&0xb!==_0x311218['nodeType']||_0x2f3eb0['isXMLDoc'](_0x311218))){
_0x223b3d=_0x30edf6(_0x1e0f1f),_0x1428b9=_0x30edf6(_0x311218),_0x1d0d45=0x0;
for(_0x246472=_0x1428b9['length'];
_0x1d0d45<_0x246472;
_0x1d0d45++){
var _0x58dee4=_0x1428b9[_0x1d0d45],_0x18f71e=_0x223b3d[_0x1d0d45],_0x24784d=_0x18f71e['nodeName']['toLowerCase']();
'input'===_0x24784d&&_0x34d051['test'](_0x58dee4['type'])?_0x18f71e['checked']=_0x58dee4['checked']:'input'!==_0x24784d&&'textarea'!==_0x24784d||(_0x18f71e['defaultValue']=_0x58dee4['defaultValue']);

}
}if(_0x4cb0b2){
if(_0x2cb052){
_0x1428b9=_0x1428b9||_0x30edf6(_0x311218),_0x223b3d=_0x223b3d||_0x30edf6(_0x1e0f1f),_0x1d0d45=0x0;
for(_0x246472=_0x1428b9['length'];
_0x1d0d45<_0x246472;
_0x1d0d45++)_0x9017b7(_0x1428b9[_0x1d0d45],_0x223b3d[_0x1d0d45]);

}else _0x9017b7(_0x311218,_0x1e0f1f);

}return _0x223b3d=_0x30edf6(_0x1e0f1f,'script'),0x0<_0x223b3d['length']&&_0x28f063(_0x223b3d,!_0x51fc5e&&_0x30edf6(_0x311218,'script')),_0x1e0f1f;

},'cleanData':function(_0x5b645e){
for(var _0x246c58,_0x220795,_0x10020c,_0x33903b=_0x2f3eb0['event']['special'],_0x2efa38=0x0;
void 0x0!==(_0x220795=_0x5b645e[_0x2efa38]);
_0x2efa38++)if(_0x1ad70e(_0x220795)){
if(_0x246c58=_0x220795[_0x44b7c0['expando']]){
if(_0x246c58['events']){
for(_0x10020c in _0x246c58['events'])_0x33903b[_0x10020c]?_0x2f3eb0['event']['remove'](_0x220795,_0x10020c):_0x2f3eb0['removeEvent'](_0x220795,_0x10020c,_0x246c58['handle']);

}_0x220795[_0x44b7c0['expando']]=void 0x0;

}_0x220795[_0x2b1bf9['expando']]&&(_0x220795[_0x2b1bf9['expando']]=void 0x0);

}
}
}),_0x2f3eb0['fn']['extend']({
'detach':function(_0x177087){
return _0x3d0bfb(this,_0x177087,!0x0);

},'remove':function(_0x202c77){
return _0x3d0bfb(this,_0x202c77);

},'text':function(_0x11ada2){
return _0x251ec8(this,function(_0x3076f7){
return void 0x0===_0x3076f7?_0x2f3eb0['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3076f7);

});

},null,_0x11ada2,arguments['length']);

},'append':function(){
return _0x413b50(this,arguments,function(_0x4d062b){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x410330(this,_0x4d062b)['appendChild'](_0x4d062b);

});

},'prepend':function(){
return _0x413b50(this,arguments,function(_0x175805){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x18b7fb=_0x410330(this,_0x175805);
_0x18b7fb['insertBefore'](_0x175805,_0x18b7fb['firstChild']);

}
});

},'before':function(){
return _0x413b50(this,arguments,function(_0x2875a1){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2875a1,this);

});

},'after':function(){
return _0x413b50(this,arguments,function(_0x34a2c4){
this['parentNode']&&this['parentNode']['insertBefore'](_0x34a2c4,this['nextSibling']);

});

},'empty':function(){
for(var _0x13caf,_0x5d57ec=0x0;
null!=(_0x13caf=this[_0x5d57ec]);
_0x5d57ec++)0x1===_0x13caf['nodeType']&&(_0x2f3eb0['cleanData'](_0x30edf6(_0x13caf,!0x1)),_0x13caf['textContent']='');
return this;

},'clone':function(_0x58f5f6,_0x1c4ac3){
return _0x58f5f6=null!=_0x58f5f6&&_0x58f5f6,_0x1c4ac3=null==_0x1c4ac3?_0x58f5f6:_0x1c4ac3,this['map'](function(){
return _0x2f3eb0['clone'](this,_0x58f5f6,_0x1c4ac3);

});

},'html':function(_0x29347d){
return _0x251ec8(this,function(_0x3b6421){
var _0xae9b99=this[0x0]||{

},_0x47811f=0x0,_0x2e77a1=this['length'];
if(void 0x0===_0x3b6421&&0x1===_0xae9b99['nodeType'])return _0xae9b99['innerHTML'];
if('string'==typeof _0x3b6421&&!_0x2c9912['test'](_0x3b6421)&&!_0x4bf3d7[(_0x52d133['exec'](_0x3b6421)||['',''])[0x1]['toLowerCase']()]){
_0x3b6421=_0x2f3eb0['htmlPrefilter'](_0x3b6421);
try{
for(;
_0x47811f<_0x2e77a1;
_0x47811f++)_0xae9b99=this[_0x47811f]||{

},0x1===_0xae9b99['nodeType']&&(_0x2f3eb0['cleanData'](_0x30edf6(_0xae9b99,!0x1)),_0xae9b99['innerHTML']=_0x3b6421);
_0xae9b99=0x0;

}catch(_0x4b0d0a){

}
}_0xae9b99&&this['empty']()['append'](_0x3b6421);

},null,_0x29347d,arguments['length']);

},'replaceWith':function(){
var _0x4b49b9=[];
return _0x413b50(this,arguments,function(_0x2b2e7d){
var _0x446e90=this['parentNode'];
0x0>_0x2f3eb0['inArray'](this,_0x4b49b9)&&(_0x2f3eb0['cleanData'](_0x30edf6(this)),_0x446e90&&_0x446e90['replaceChild'](_0x2b2e7d,this));

},_0x4b49b9);

}
}),_0x2f3eb0['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x2a44da,_0x4ab156){
_0x2f3eb0['fn'][_0x2a44da]=function(_0x1ef27a){
for(var _0x22c87b=[],_0xc865ff=_0x2f3eb0(_0x1ef27a),_0x49c137=_0xc865ff['length']-0x1,_0x4a7fe3=0x0;
_0x4a7fe3<=_0x49c137;
_0x4a7fe3++)_0x1ef27a=_0x4a7fe3===_0x49c137?this:this['clone'](!0x0),_0x2f3eb0(_0xc865ff[_0x4a7fe3])[_0x4ab156](_0x1ef27a),_0x43dd73['apply'](_0x22c87b,_0x1ef27a['get']());
return this['pushStack'](_0x22c87b);

};

});
var _0x36e861=/^margin/,_0x3a1b4a=RegExp('^('+_0x40e5cb+')(?!px)[a-z%]+$','i'),_0x15fe58=function(_0x4e5000){
var _0x5c7891=_0x4e5000['ownerDocument']['defaultView'];
return _0x5c7891&&_0x5c7891['opener']||(_0x5c7891=_0x145264),_0x5c7891['getComputedStyle'](_0x4e5000);

},_0xc2f4eb=function(){
if(_0x2f9143){
_0x2f9143['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x2f9143['innerHTML']='',_0x495a3c['appendChild'](_0x35e964);
var _0x4ebf13=_0x145264['getComputedStyle'](_0x2f9143);
_0x37a978='1%'!==_0x4ebf13['top'],_0x2bd36a='2px'===_0x4ebf13['marginLeft'],_0x19e463='4px'===_0x4ebf13['width'],_0x2f9143['style']['marginRight']='50%',_0x347c9c='4px'===_0x4ebf13['marginRight'],_0x495a3c['removeChild'](_0x35e964),_0x2f9143=null;

}
},_0x37a978,_0x19e463,_0x347c9c,_0x2bd36a,_0x35e964=_0x531db6['createElement']('div'),_0x2f9143=_0x531db6['createElement']('div');
_0x2f9143['style']&&(_0x2f9143['style']['backgroundClip']='content-box',_0x2f9143['cloneNode'](!0x0)['style']['backgroundClip']='',_0x44be48['clearCloneStyle']='content-box'===_0x2f9143['style']['backgroundClip'],_0x35e964['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x35e964['appendChild'](_0x2f9143),_0x2f3eb0['extend'](_0x44be48,{
'pixelPosition':function(){
return _0xc2f4eb(),_0x37a978;

},'boxSizingReliable':function(){
return _0xc2f4eb(),_0x19e463;

},'pixelMarginRight':function(){
return _0xc2f4eb(),_0x347c9c;

},'reliableMarginLeft':function(){
return _0xc2f4eb(),_0x2bd36a;

}
})),!0x0;
var _0x1ed097=/^(none|table(?!-c[ea]).+)/,_0x5295a8=/^--/,_0x5c346a={
'position':'absolute','visibility':'hidden','display':'block'
},_0x25f710={
'letterSpacing':'0','fontWeight':'400'
},_0x1074c9=['Webkit','Moz','ms'],_0x38fbdb=_0x531db6['createElement']('div')['style'];
_0x2f3eb0['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x747910,_0x32ad74){
if(_0x32ad74){
var _0x2ca5a9=_0x46f578(_0x747910,'opacity');
return''===_0x2ca5a9?'1':_0x2ca5a9;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x4b50c7,_0x3f48b1,_0x18b288,_0x19bf7f){
if(_0x4b50c7&&0x3!==_0x4b50c7['nodeType']&&0x8!==_0x4b50c7['nodeType']&&_0x4b50c7['style']){
var _0x144273,_0x701765,_0x18ddde,_0x48319e=_0x2f3eb0['camelCase'](_0x3f48b1),_0x4d5ec2=_0x5295a8['test'](_0x3f48b1),_0x240f81=_0x4b50c7['style'];
return _0x4d5ec2||(_0x3f48b1=_0x155cf9(_0x48319e)),_0x18ddde=_0x2f3eb0['cssHooks'][_0x3f48b1]||_0x2f3eb0['cssHooks'][_0x48319e],void 0x0===_0x18b288?_0x18ddde&&'get'in _0x18ddde&&void 0x0!==(_0x144273=_0x18ddde['get'](_0x4b50c7,!0x1,_0x19bf7f))?_0x144273:_0x240f81[_0x3f48b1]:(_0x701765=typeof _0x18b288,'string'===_0x701765&&(_0x144273=_0x3955a4['exec'](_0x18b288))&&_0x144273[0x1]&&(_0x18b288=_0x2930d0(_0x4b50c7,_0x3f48b1,_0x144273),_0x701765='number'),null!=_0x18b288&&_0x18b288===_0x18b288&&('number'===_0x701765&&(_0x18b288+=_0x144273&&_0x144273[0x3]||(_0x2f3eb0['cssNumber'][_0x48319e]?'':'px')),_0x44be48['clearCloneStyle']||''!==_0x18b288||0x0!==_0x3f48b1['indexOf']('background')||(_0x240f81[_0x3f48b1]='inherit'),_0x18ddde&&'set'in _0x18ddde&&void 0x0===(_0x18b288=_0x18ddde['set'](_0x4b50c7,_0x18b288,_0x19bf7f))||(_0x4d5ec2?_0x240f81['setProperty'](_0x3f48b1,_0x18b288):_0x240f81[_0x3f48b1]=_0x18b288)),void 0x0);

}
},'css':function(_0x1cf851,_0x23bf10,_0xea9895,_0x13df59){
var _0x14f468,_0x4a7221,_0x43b5e5,_0x5bffaa=_0x2f3eb0['camelCase'](_0x23bf10);
return _0x5295a8['test'](_0x23bf10)||(_0x23bf10=_0x155cf9(_0x5bffaa)),_0x43b5e5=_0x2f3eb0['cssHooks'][_0x23bf10]||_0x2f3eb0['cssHooks'][_0x5bffaa],_0x43b5e5&&'get'in _0x43b5e5&&(_0x14f468=_0x43b5e5['get'](_0x1cf851,!0x0,_0xea9895)),void 0x0===_0x14f468&&(_0x14f468=_0x46f578(_0x1cf851,_0x23bf10,_0x13df59)),'normal'===_0x14f468&&_0x23bf10 in _0x25f710&&(_0x14f468=_0x25f710[_0x23bf10]),''===_0xea9895||_0xea9895?(_0x4a7221=parseFloat(_0x14f468),!0x0===_0xea9895||isFinite(_0x4a7221)?_0x4a7221||0x0:_0x14f468):_0x14f468;

}
}),_0x2f3eb0['each'](['height','width'],function(_0x157dba,_0x3f77fc){
_0x2f3eb0['cssHooks'][_0x3f77fc]={
'get':function(_0x386fb0,_0x117208,_0x22b115){
if(_0x117208)return!_0x1ed097['test'](_0x2f3eb0['css'](_0x386fb0,'display'))||_0x386fb0['getClientRects']()['length']&&_0x386fb0['getBoundingClientRect']()['width']?_0x157510(_0x386fb0,_0x3f77fc,_0x22b115):_0x2a22ee(_0x386fb0,_0x5c346a,function(){
return _0x157510(_0x386fb0,_0x3f77fc,_0x22b115);

});

},'set':function(_0x578b10,_0x202fd1,_0x344746){
var _0x462b7a,_0x4fc742=_0x344746&&_0x15fe58(_0x578b10);
return _0x344746=_0x344746&&_0x3d7739(_0x578b10,_0x3f77fc,_0x344746,'border-box'===_0x2f3eb0['css'](_0x578b10,'boxSizing',!0x1,_0x4fc742),_0x4fc742),(_0x344746&&(_0x462b7a=_0x3955a4['exec'](_0x202fd1))&&'px'!==(_0x462b7a[0x3]||'px')&&(_0x578b10['style'][_0x3f77fc]=_0x202fd1,_0x202fd1=_0x2f3eb0['css'](_0x578b10,_0x3f77fc)),_0x2feea8(_0x578b10,_0x202fd1,_0x344746));

}
};

}),_0x2f3eb0['cssHooks']['marginLeft']=_0x508e3a(_0x44be48['reliableMarginLeft'],function(_0xca2a51,_0x13bf21){
if(_0x13bf21)return(parseFloat(_0x46f578(_0xca2a51,'marginLeft'))||_0xca2a51['getBoundingClientRect']()['left']-_0x2a22ee(_0xca2a51,{
'marginLeft':0x0
},function(){
return _0xca2a51['getBoundingClientRect']()['left'];

}))+'px';

}),_0x2f3eb0['each']({
'margin':'','padding':'','border':'Width'
},function(_0x358746,_0x58177f){
_0x2f3eb0['cssHooks'][_0x358746+_0x58177f]={
'expand':function(_0x16fea9){
var _0x3baa12=0x0,_0x5b087d={

};
for(_0x16fea9='string'==typeof _0x16fea9?_0x16fea9['split']('\x20'):[_0x16fea9];
0x4>_0x3baa12;
_0x3baa12++)_0x5b087d[_0x358746+_0x16c44b[_0x3baa12]+_0x58177f]=_0x16fea9[_0x3baa12]||_0x16fea9[_0x3baa12-0x2]||_0x16fea9[0x0];
return _0x5b087d;

}
},_0x36e861['test'](_0x358746)||(_0x2f3eb0['cssHooks'][_0x358746+_0x58177f]['set']=_0x2feea8);

}),_0x2f3eb0['fn']['extend']({
'css':function(_0x4d41d7,_0x43b287){
return _0x251ec8(this,function(_0x345eee,_0x3c84eb,_0x213020){
var _0x42a43b,_0x1fe6ca={

},_0x5bad0b=0x0;
if(Array['isArray'](_0x3c84eb)){
_0x213020=_0x15fe58(_0x345eee);
for(_0x42a43b=_0x3c84eb['length'];
_0x5bad0b<_0x42a43b;
_0x5bad0b++)_0x1fe6ca[_0x3c84eb[_0x5bad0b]]=_0x2f3eb0['css'](_0x345eee,_0x3c84eb[_0x5bad0b],!0x1,_0x213020);
return _0x1fe6ca;

}return void 0x0!==_0x213020?_0x2f3eb0['style'](_0x345eee,_0x3c84eb,_0x213020):_0x2f3eb0['css'](_0x345eee,_0x3c84eb);

},_0x4d41d7,_0x43b287,0x1<arguments['length']);

}
}),_0x2f3eb0['Tween']=_0x2b4284,_0x2b4284['prototype']={
'constructor':_0x2b4284,'init':function(_0x4e520c,_0x47fd3f,_0x39d4bf,_0x5634c3,_0x4c8f5a,_0x3ba4e4){
this['elem']=_0x4e520c,this['prop']=_0x39d4bf,this['easing']=_0x4c8f5a||_0x2f3eb0['easing']['_default'],this['options']=_0x47fd3f,this['start']=this['now']=this['cur'](),this['end']=_0x5634c3,this['unit']=_0x3ba4e4||(_0x2f3eb0['cssNumber'][_0x39d4bf]?'':'px');

},'cur':function(){
var _0x2fbd3b=_0x2b4284['propHooks'][this['prop']];
return _0x2fbd3b&&_0x2fbd3b['get']?_0x2fbd3b['get'](this):_0x2b4284['propHooks']['_default']['get'](this);

},'run':function(_0x307016){
var _0x470aa4,_0x330460=_0x2b4284['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x470aa4=_0x2f3eb0['easing'][this['easing']](_0x307016,this['options']['duration']*_0x307016,0x0,0x1,this['options']['duration']):this['pos']=_0x470aa4=_0x307016,this['now']=(this['end']-this['start'])*_0x470aa4+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x330460&&_0x330460['set']?_0x330460['set'](this):_0x2b4284['propHooks']['_default']['set'](this),this;

}
},_0x2b4284['prototype']['init']['prototype']=_0x2b4284['prototype'],_0x2b4284['propHooks']={
'_default':{
'get':function(_0x2262f6){
var _0x2c6b45;
return 0x1!==_0x2262f6['elem']['nodeType']||null!=_0x2262f6['elem'][_0x2262f6['prop']]&&null==_0x2262f6['elem']['style'][_0x2262f6['prop']]?_0x2262f6['elem'][_0x2262f6['prop']]:(_0x2c6b45=_0x2f3eb0['css'](_0x2262f6['elem'],_0x2262f6['prop'],''),_0x2c6b45&&'auto'!==_0x2c6b45?_0x2c6b45:0x0);

},'set':function(_0x48ae85){
_0x2f3eb0['fx']['step'][_0x48ae85['prop']]?_0x2f3eb0['fx']['step'][_0x48ae85['prop']](_0x48ae85):0x1!==_0x48ae85['elem']['nodeType']||null==_0x48ae85['elem']['style'][_0x2f3eb0['cssProps'][_0x48ae85['prop']]]&&!_0x2f3eb0['cssHooks'][_0x48ae85['prop']]?_0x48ae85['elem'][_0x48ae85['prop']]=_0x48ae85['now']:_0x2f3eb0['style'](_0x48ae85['elem'],_0x48ae85['prop'],_0x48ae85['now']+_0x48ae85['unit']);

}
}
},_0x2b4284['propHooks']['scrollTop']=_0x2b4284['propHooks']['scrollLeft']={
'set':function(_0x307069){
_0x307069['elem']['nodeType']&&_0x307069['elem']['parentNode']&&(_0x307069['elem'][_0x307069['prop']]=_0x307069['now']);

}
},_0x2f3eb0['easing']={
'linear':function(_0x359229){
return _0x359229;

},'swing':function(_0x1ccea8){
return 0.5-Math['cos'](_0x1ccea8*Math['PI'])/0x2;

},'_default':'swing'
},_0x2f3eb0['fx']=_0x2b4284['prototype']['init'],_0x2f3eb0['fx']['step']={

};
var _0x3d9759,_0x2747d7,_0x13f9c6=/^(?:toggle|show|hide)$/,_0x1f8278=/queueHooks$/;
_0x2f3eb0['Animation']=_0x2f3eb0['extend'](_0x43b2df,{
'tweeners':{
'*':[function(_0x2984c9,_0x52f1d0){
var _0x5367b2=this['createTween'](_0x2984c9,_0x52f1d0);
return _0x2930d0(_0x5367b2['elem'],_0x2984c9,_0x3955a4['exec'](_0x52f1d0),_0x5367b2),_0x5367b2;

}]
},'tweener':function(_0x2c951b,_0x4589db){
_0x2f3eb0['isFunction'](_0x2c951b)?(_0x4589db=_0x2c951b,_0x2c951b=['*']):_0x2c951b=_0x2c951b['match'](_0x112db0);
for(var _0x2c0b76,_0x23ee14=0x0,_0x3011d7=_0x2c951b['length'];
_0x23ee14<_0x3011d7;
_0x23ee14++)_0x2c0b76=_0x2c951b[_0x23ee14],_0x43b2df['tweeners'][_0x2c0b76]=_0x43b2df['tweeners'][_0x2c0b76]||[],_0x43b2df['tweeners'][_0x2c0b76]['unshift'](_0x4589db);

},'prefilters':[function(_0x5e3047,_0x3e4e0b,_0x43e1a2){
var _0x418cea,_0x550aea,_0x585f9f,_0x2e14c5,_0x28b30b,_0x1bb57d,_0x401d38,_0x583718,_0x3e2160='width'in _0x3e4e0b||'height'in _0x3e4e0b,_0x1b737f=this,_0x37a371={

},_0x157ee5=_0x5e3047['style'],_0x56a5c5=_0x5e3047['nodeType']&&_0x12346b(_0x5e3047),_0x221282=_0x44b7c0['get'](_0x5e3047,'fxshow');
_0x43e1a2['queue']||(_0x2e14c5=_0x2f3eb0['_queueHooks'](_0x5e3047,'fx'),null==_0x2e14c5['unqueued']&&(_0x2e14c5['unqueued']=0x0,_0x28b30b=_0x2e14c5['empty']['fire'],_0x2e14c5['empty']['fire']=function(){
_0x2e14c5['unqueued']||_0x28b30b();

}),_0x2e14c5['unqueued']++,_0x1b737f['always'](function(){
_0x1b737f['always'](function(){
_0x2e14c5['unqueued']--,_0x2f3eb0['queue'](_0x5e3047,'fx')['length']||_0x2e14c5['empty']['fire']();

});

}));
for(_0x418cea in _0x3e4e0b)if(_0x550aea=_0x3e4e0b[_0x418cea],_0x13f9c6['test'](_0x550aea)){
if(delete _0x3e4e0b[_0x418cea],_0x585f9f=_0x585f9f||'toggle'===_0x550aea,_0x550aea===(_0x56a5c5?'hide':'show')){
if('show'!==_0x550aea||!_0x221282||void 0x0===_0x221282[_0x418cea])continue;
_0x56a5c5=!0x0;

}_0x37a371[_0x418cea]=_0x221282&&_0x221282[_0x418cea]||_0x2f3eb0['style'](_0x5e3047,_0x418cea);

}if(_0x1bb57d=!_0x2f3eb0['isEmptyObject'](_0x3e4e0b),_0x1bb57d||!_0x2f3eb0['isEmptyObject'](_0x37a371)){
for(_0x418cea in(_0x3e2160&&0x1===_0x5e3047['nodeType']&&(_0x43e1a2['overflow']=[_0x157ee5['overflow'],_0x157ee5['overflowX'],_0x157ee5['overflowY']],_0x401d38=_0x221282&&_0x221282['display'],null==_0x401d38&&(_0x401d38=_0x44b7c0['get'](_0x5e3047,'display')),_0x583718=_0x2f3eb0['css'](_0x5e3047,'display'),'none'===_0x583718&&(_0x401d38?_0x583718=_0x401d38:(_0x22064b([_0x5e3047],!0x0),_0x401d38=_0x5e3047['style']['display']||_0x401d38,_0x583718=_0x2f3eb0['css'](_0x5e3047,'display'),_0x22064b([_0x5e3047]))),('inline'===_0x583718||'inline-block'===_0x583718&&null!=_0x401d38)&&'none'===_0x2f3eb0['css'](_0x5e3047,'float')&&(_0x1bb57d||(_0x1b737f['done'](function(){
_0x157ee5['display']=_0x401d38;

}),null==_0x401d38&&(_0x583718=_0x157ee5['display'],_0x401d38='none'===_0x583718?'':_0x583718)),_0x157ee5['display']='inline-block')),_0x43e1a2['overflow']&&(_0x157ee5['overflow']='hidden',_0x1b737f['always'](function(){
_0x157ee5['overflow']=_0x43e1a2['overflow'][0x0],_0x157ee5['overflowX']=_0x43e1a2['overflow'][0x1],_0x157ee5['overflowY']=_0x43e1a2['overflow'][0x2];

})),_0x1bb57d=!0x1,_0x37a371))_0x1bb57d||(_0x221282?'hidden'in _0x221282&&(_0x56a5c5=_0x221282['hidden']):_0x221282=_0x44b7c0['access'](_0x5e3047,'fxshow',{
'display':_0x401d38
}),_0x585f9f&&(_0x221282['hidden']=!_0x56a5c5),_0x56a5c5&&_0x22064b([_0x5e3047],!0x0),_0x1b737f['done'](function(){
_0x56a5c5||_0x22064b([_0x5e3047]),_0x44b7c0['remove'](_0x5e3047,'fxshow');
for(_0x418cea in _0x37a371)_0x2f3eb0['style'](_0x5e3047,_0x418cea,_0x37a371[_0x418cea]);

})),_0x1bb57d=_0x41c452(_0x56a5c5?_0x221282[_0x418cea]:0x0,_0x418cea,_0x1b737f),_0x418cea in _0x221282||(_0x221282[_0x418cea]=_0x1bb57d['start'],_0x56a5c5&&(_0x1bb57d['end']=_0x1bb57d['start'],_0x1bb57d['start']=0x0));

}
}],'prefilter':function(_0x3f14a5,_0x322581){
_0x322581?_0x43b2df['prefilters']['unshift'](_0x3f14a5):_0x43b2df['prefilters']['push'](_0x3f14a5);

}
}),_0x2f3eb0['speed']=function(_0xdc711e,_0x1be243,_0x17a57d){
var _0x2fdf72=_0xdc711e&&'object'==typeof _0xdc711e?_0x2f3eb0['extend']({

},_0xdc711e):{
'complete':_0x17a57d||!_0x17a57d&&_0x1be243||_0x2f3eb0['isFunction'](_0xdc711e)&&_0xdc711e,'duration':_0xdc711e,'easing':_0x17a57d&&_0x1be243||_0x1be243&&!_0x2f3eb0['isFunction'](_0x1be243)&&_0x1be243
};
return _0x2f3eb0['fx']['off']?_0x2fdf72['duration']=0x0:'number'!=typeof _0x2fdf72['duration']&&(_0x2fdf72['duration']in _0x2f3eb0['fx']['speeds']?_0x2fdf72['duration']=_0x2f3eb0['fx']['speeds'][_0x2fdf72['duration']]:_0x2fdf72['duration']=_0x2f3eb0['fx']['speeds']['_default']),null!=_0x2fdf72['queue']&&!0x0!==_0x2fdf72['queue']||(_0x2fdf72['queue']='fx'),_0x2fdf72['old']=_0x2fdf72['complete'],_0x2fdf72['complete']=function(){
_0x2f3eb0['isFunction'](_0x2fdf72['old'])&&_0x2fdf72['old']['call'](this),_0x2fdf72['queue']&&_0x2f3eb0['dequeue'](this,_0x2fdf72['queue']);

},_0x2fdf72;

},_0x2f3eb0['fn']['extend']({
'fadeTo':function(_0x2b53c5,_0x54864a,_0x432d5f,_0x17e6ee){
return this['filter'](_0x12346b)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x54864a
},_0x2b53c5,_0x432d5f,_0x17e6ee);

},'animate':function(_0xdadedf,_0xcbf577,_0x37a8e6,_0xb7366b){
var _0x1dd0b4=_0x2f3eb0['isEmptyObject'](_0xdadedf),_0x3fc10f=_0x2f3eb0['speed'](_0xcbf577,_0x37a8e6,_0xb7366b);
return _0xcbf577=function(){
var _0x5d6995=_0x43b2df(this,_0x2f3eb0['extend']({

},_0xdadedf),_0x3fc10f);
(_0x1dd0b4||_0x44b7c0['get'](this,'finish'))&&_0x5d6995['stop'](!0x0);

},(_0xcbf577['finish']=_0xcbf577,_0x1dd0b4||!0x1===_0x3fc10f['queue']?this['each'](_0xcbf577):this['queue'](_0x3fc10f['queue'],_0xcbf577));

},'stop':function(_0x2103ab,_0x1fab63,_0x32bf66){
var _0x2921e2=function(_0x2ae8f8){
var _0x416c48=_0x2ae8f8['stop'];
delete _0x2ae8f8['stop'],_0x416c48(_0x32bf66);

};
return'string'!=typeof _0x2103ab&&(_0x32bf66=_0x1fab63,_0x1fab63=_0x2103ab,_0x2103ab=void 0x0),_0x1fab63&&!0x1!==_0x2103ab&&this['queue'](_0x2103ab||'fx',[]),this['each'](function(){
var _0x6f81b5=!0x0,_0x3ab95d=null!=_0x2103ab&&_0x2103ab+'queueHooks',_0x3dcedb=_0x2f3eb0['timers'],_0x44680d=_0x44b7c0['get'](this);
if(_0x3ab95d)_0x44680d[_0x3ab95d]&&_0x44680d[_0x3ab95d]['stop']&&_0x2921e2(_0x44680d[_0x3ab95d]);
else{
for(_0x3ab95d in _0x44680d)_0x44680d[_0x3ab95d]&&_0x44680d[_0x3ab95d]['stop']&&_0x1f8278['test'](_0x3ab95d)&&_0x2921e2(_0x44680d[_0x3ab95d]);

}for(_0x3ab95d=_0x3dcedb['length'];
_0x3ab95d--;
)_0x3dcedb[_0x3ab95d]['elem']!==this||null!=_0x2103ab&&_0x3dcedb[_0x3ab95d]['queue']!==_0x2103ab||(_0x3dcedb[_0x3ab95d]['anim']['stop'](_0x32bf66),_0x6f81b5=!0x1,_0x3dcedb['splice'](_0x3ab95d,0x1));
!_0x6f81b5&&_0x32bf66||_0x2f3eb0['dequeue'](this,_0x2103ab);

});

},'finish':function(_0x48f49b){
return!0x1!==_0x48f49b&&(_0x48f49b=_0x48f49b||'fx'),this['each'](function(){
var _0x17d138,_0x31d915=_0x44b7c0['get'](this),_0xe9412=_0x31d915[_0x48f49b+'queue'];
_0x17d138=_0x31d915[_0x48f49b+'queueHooks'];
var _0x381f42=_0x2f3eb0['timers'],_0x230f9e=_0xe9412?_0xe9412['length']:0x0;
_0x31d915['finish']=!0x0,_0x2f3eb0['queue'](this,_0x48f49b,[]),_0x17d138&&_0x17d138['stop']&&_0x17d138['stop']['call'](this,!0x0);
for(_0x17d138=_0x381f42['length'];
_0x17d138--;
)_0x381f42[_0x17d138]['elem']===this&&_0x381f42[_0x17d138]['queue']===_0x48f49b&&(_0x381f42[_0x17d138]['anim']['stop'](!0x0),_0x381f42['splice'](_0x17d138,0x1));
for(_0x17d138=0x0;
_0x17d138<_0x230f9e;
_0x17d138++)_0xe9412[_0x17d138]&&_0xe9412[_0x17d138]['finish']&&_0xe9412[_0x17d138]['finish']['call'](this);
delete _0x31d915['finish'];

});

}
}),_0x2f3eb0['each'](['toggle','show','hide'],function(_0x54c09e,_0x493c73){
var _0x193600=_0x2f3eb0['fn'][_0x493c73];
_0x2f3eb0['fn'][_0x493c73]=function(_0xc40769,_0x235620,_0x37a882){
return null==_0xc40769||'boolean'==typeof _0xc40769?_0x193600['apply'](this,arguments):this['animate'](_0x2cd0b5(_0x493c73,!0x0),_0xc40769,_0x235620,_0x37a882);

};

}),_0x2f3eb0['each']({
'slideDown':_0x2cd0b5('show'),'slideUp':_0x2cd0b5('hide'),'slideToggle':_0x2cd0b5('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x506d7f,_0x4a8d32){
_0x2f3eb0['fn'][_0x506d7f]=function(_0x2c3e09,_0x524920,_0x1e34fb){
return this['animate'](_0x4a8d32,_0x2c3e09,_0x524920,_0x1e34fb);

};

}),_0x2f3eb0['timers']=[],_0x2f3eb0['fx']['tick']=function(){
var _0x15e921,_0x4f06e5=0x0,_0x49e00=_0x2f3eb0['timers'];
for(_0x3d9759=_0x2f3eb0['now']();
_0x4f06e5<_0x49e00['length'];
_0x4f06e5++)_0x15e921=_0x49e00[_0x4f06e5],_0x15e921()||_0x49e00[_0x4f06e5]!==_0x15e921||_0x49e00['splice'](_0x4f06e5--,0x1);
_0x49e00['length']||_0x2f3eb0['fx']['stop'](),_0x3d9759=void 0x0;

},_0x2f3eb0['fx']['timer']=function(_0x2fe550){
_0x2f3eb0['timers']['push'](_0x2fe550),_0x2f3eb0['fx']['start']();

},_0x2f3eb0['fx']['interval']=0xd,_0x2f3eb0['fx']['start']=function(){
_0x2747d7||(_0x2747d7=!0x0,_0x181f4c());

},_0x2f3eb0['fx']['stop']=function(){
_0x2747d7=null;

},_0x2f3eb0['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x2f3eb0['fn']['delay']=function(_0x2610d4,_0x13bc38){
return _0x2610d4=_0x2f3eb0['fx']?_0x2f3eb0['fx']['speeds'][_0x2610d4]||_0x2610d4:_0x2610d4,_0x13bc38=_0x13bc38||'fx',this['queue'](_0x13bc38,function(_0x44c6a7,_0x5710a6){
var _0x49cb7a=_0x145264['setTimeout'](_0x44c6a7,_0x2610d4);
_0x5710a6['stop']=function(){
_0x145264['clearTimeout'](_0x49cb7a);

};

});

};
var _0x4a8f29=_0x531db6['createElement']('input'),_0x102495=_0x531db6['createElement']('select')['appendChild'](_0x531db6['createElement']('option'));
_0x4a8f29['type']='checkbox',_0x44be48['checkOn']=''!==_0x4a8f29['value'],_0x44be48['optSelected']=_0x102495['selected'],_0x4a8f29=_0x531db6['createElement']('input'),_0x4a8f29['value']='t',_0x4a8f29['type']='radio',_0x44be48['radioValue']='t'===_0x4a8f29['value'];
var _0x58088b,_0x418045=_0x2f3eb0['expr']['attrHandle'];
_0x2f3eb0['fn']['extend']({
'attr':function(_0x5a2243,_0x5488f9){
return _0x251ec8(this,_0x2f3eb0['attr'],_0x5a2243,_0x5488f9,0x1<arguments['length']);

},'removeAttr':function(_0x5ca9e9){
return this['each'](function(){
_0x2f3eb0['removeAttr'](this,_0x5ca9e9);

});

}
}),_0x2f3eb0['extend']({
'attr':function(_0xd0c7ba,_0x2e936b,_0x2cf0ee){
var _0x164abf,_0x371369,_0x320959=_0xd0c7ba['nodeType'];
if(0x3!==_0x320959&&0x8!==_0x320959&&0x2!==_0x320959)return'undefined'==typeof _0xd0c7ba['getAttribute']?_0x2f3eb0['prop'](_0xd0c7ba,_0x2e936b,_0x2cf0ee):(0x1===_0x320959&&_0x2f3eb0['isXMLDoc'](_0xd0c7ba)||(_0x371369=_0x2f3eb0['attrHooks'][_0x2e936b['toLowerCase']()]||(_0x2f3eb0['expr']['match']['bool']['test'](_0x2e936b)?_0x58088b:void 0x0)),void 0x0!==_0x2cf0ee?null===_0x2cf0ee?void _0x2f3eb0['removeAttr'](_0xd0c7ba,_0x2e936b):_0x371369&&'set'in _0x371369&&void 0x0!==(_0x164abf=_0x371369['set'](_0xd0c7ba,_0x2cf0ee,_0x2e936b))?_0x164abf:(_0xd0c7ba['setAttribute'](_0x2e936b,_0x2cf0ee+''),_0x2cf0ee):_0x371369&&'get'in _0x371369&&null!==(_0x164abf=_0x371369['get'](_0xd0c7ba,_0x2e936b))?_0x164abf:(_0x164abf=_0x2f3eb0['find']['attr'](_0xd0c7ba,_0x2e936b),null==_0x164abf?void 0x0:_0x164abf));

},'attrHooks':{
'type':{
'set':function(_0x3fede8,_0x428068){
if(!_0x44be48['radioValue']&&'radio'===_0x428068&&_0x5bb5e8(_0x3fede8,'input')){
var _0x74bd52=_0x3fede8['value'];
return _0x3fede8['setAttribute']('type',_0x428068),_0x74bd52&&(_0x3fede8['value']=_0x74bd52),_0x428068;

}
}
}
},'removeAttr':function(_0x5a985a,_0x435e88){
var _0x10afec,_0x3714cb=0x0,_0x17f928=_0x435e88&&_0x435e88['match'](_0x112db0);
if(_0x17f928&&0x1===_0x5a985a['nodeType']){
for(;
_0x10afec=_0x17f928[_0x3714cb++];
)_0x5a985a['removeAttribute'](_0x10afec);

}
}
}),_0x58088b={
'set':function(_0x36b14f,_0x318ecb,_0x79b0bf){
return!0x1===_0x318ecb?_0x2f3eb0['removeAttr'](_0x36b14f,_0x79b0bf):_0x36b14f['setAttribute'](_0x79b0bf,_0x79b0bf),_0x79b0bf;

}
},_0x2f3eb0['each'](_0x2f3eb0['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x149d70,_0x2352a3){
var _0x169451=_0x418045[_0x2352a3]||_0x2f3eb0['find']['attr'];
_0x418045[_0x2352a3]=function(_0x3263a1,_0x569c34,_0x25ea37){
var _0x520b2c,_0x31bbbb,_0x16b080=_0x569c34['toLowerCase']();
return _0x25ea37||(_0x31bbbb=_0x418045[_0x16b080],_0x418045[_0x16b080]=_0x520b2c,_0x520b2c=null!=_0x169451(_0x3263a1,_0x569c34,_0x25ea37)?_0x16b080:null,_0x418045[_0x16b080]=_0x31bbbb),_0x520b2c;

};

});
var _0x2c69f4=/^(?:input|select|textarea|button)$/i,_0x524709=/^(?:a|area)$/i;
_0x2f3eb0['fn']['extend']({
'prop':function(_0x564e3f,_0xf26756){
return _0x251ec8(this,_0x2f3eb0['prop'],_0x564e3f,_0xf26756,0x1<arguments['length']);

},'removeProp':function(_0x16ca01){
return this['each'](function(){
delete this[_0x2f3eb0['propFix'][_0x16ca01]||_0x16ca01];

});

}
}),_0x2f3eb0['extend']({
'prop':function(_0x397821,_0x726bfd,_0x3187d4){
var _0x4abe5a,_0x493875,_0x4463ab=_0x397821['nodeType'];
if(0x3!==_0x4463ab&&0x8!==_0x4463ab&&0x2!==_0x4463ab)return 0x1===_0x4463ab&&_0x2f3eb0['isXMLDoc'](_0x397821)||(_0x726bfd=_0x2f3eb0['propFix'][_0x726bfd]||_0x726bfd,_0x493875=_0x2f3eb0['propHooks'][_0x726bfd]),void 0x0!==_0x3187d4?_0x493875&&'set'in _0x493875&&void 0x0!==(_0x4abe5a=_0x493875['set'](_0x397821,_0x3187d4,_0x726bfd))?_0x4abe5a:_0x397821[_0x726bfd]=_0x3187d4:_0x493875&&'get'in _0x493875&&null!==(_0x4abe5a=_0x493875['get'](_0x397821,_0x726bfd))?_0x4abe5a:_0x397821[_0x726bfd];

},'propHooks':{
'tabIndex':{
'get':function(_0x4f260d){
var _0x5a2b7b=_0x2f3eb0['find']['attr'](_0x4f260d,'tabindex');
return _0x5a2b7b?parseInt(_0x5a2b7b,0xa):_0x2c69f4['test'](_0x4f260d['nodeName'])||_0x524709['test'](_0x4f260d['nodeName'])&&_0x4f260d['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x44be48['optSelected']||(_0x2f3eb0['propHooks']['selected']={
'get':function(_0x102a8d){
return _0x102a8d=_0x102a8d['parentNode'],(_0x102a8d&&_0x102a8d['parentNode']&&_0x102a8d['parentNode']['selectedIndex'],null);

},'set':function(_0x2d3997){
_0x2d3997=_0x2d3997['parentNode'],_0x2d3997&&(_0x2d3997['selectedIndex'],_0x2d3997['parentNode']&&_0x2d3997['parentNode']['selectedIndex']);

}
}),_0x2f3eb0['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x2f3eb0['propFix'][this['toLowerCase']()]=this;

}),_0x2f3eb0['fn']['extend']({
'addClass':function(_0x4f10b5){
var _0x16bd8b,_0x44e34e,_0x2e4345,_0x20843a,_0x22681f,_0x150903,_0x17a8cb=0x0;
if(_0x2f3eb0['isFunction'](_0x4f10b5))return this['each'](function(_0x286af2){
_0x2f3eb0(this)['addClass'](_0x4f10b5['call'](this,_0x286af2,_0x11b04b(this)));

});
if('string'==typeof _0x4f10b5&&_0x4f10b5){
for(_0x16bd8b=_0x4f10b5['match'](_0x112db0)||[];
_0x44e34e=this[_0x17a8cb++];
)if(_0x20843a=_0x11b04b(_0x44e34e),_0x2e4345=0x1===_0x44e34e['nodeType']&&'\x20'+_0x1f7046(_0x20843a)+'\x20'){
for(_0x150903=0x0;
_0x22681f=_0x16bd8b[_0x150903++];
)0x0>_0x2e4345['indexOf']('\x20'+_0x22681f+'\x20')&&(_0x2e4345+=_0x22681f+'\x20');
_0x2e4345=_0x1f7046(_0x2e4345),_0x20843a!==_0x2e4345&&_0x44e34e['setAttribute']('class',_0x2e4345);

}
}return this;

},'removeClass':function(_0xd4739d){
var _0xa216b1,_0xa263a7,_0x32a8c1,_0x4b9aaf,_0x164849,_0x871fe9,_0xb89c2a=0x0;
if(_0x2f3eb0['isFunction'](_0xd4739d))return this['each'](function(_0x51c476){
_0x2f3eb0(this)['removeClass'](_0xd4739d['call'](this,_0x51c476,_0x11b04b(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0xd4739d&&_0xd4739d){
for(_0xa216b1=_0xd4739d['match'](_0x112db0)||[];
_0xa263a7=this[_0xb89c2a++];
)if(_0x4b9aaf=_0x11b04b(_0xa263a7),_0x32a8c1=0x1===_0xa263a7['nodeType']&&'\x20'+_0x1f7046(_0x4b9aaf)+'\x20'){
for(_0x871fe9=0x0;
_0x164849=_0xa216b1[_0x871fe9++];
)for(;
-0x1<_0x32a8c1['indexOf']('\x20'+_0x164849+'\x20');
)_0x32a8c1=_0x32a8c1['replace']('\x20'+_0x164849+'\x20','\x20');
_0x32a8c1=_0x1f7046(_0x32a8c1),_0x4b9aaf!==_0x32a8c1&&_0xa263a7['setAttribute']('class',_0x32a8c1);

}
}return this;

},'toggleClass':function(_0x30cd9c,_0x54f332){
var _0x4893b0=typeof _0x30cd9c;
return'boolean'==typeof _0x54f332&&'string'===_0x4893b0?_0x54f332?this['addClass'](_0x30cd9c):this['removeClass'](_0x30cd9c):_0x2f3eb0['isFunction'](_0x30cd9c)?this['each'](function(_0x4cd596){
_0x2f3eb0(this)['toggleClass'](_0x30cd9c['call'](this,_0x4cd596,_0x11b04b(this),_0x54f332),_0x54f332);

}):this['each'](function(){
var _0x8f62cf,_0x48d6f0,_0x4e739d,_0x2a3b11;
if('string'===_0x4893b0){
_0x48d6f0=0x0,_0x4e739d=_0x2f3eb0(this);
for(_0x2a3b11=_0x30cd9c['match'](_0x112db0)||[];
_0x8f62cf=_0x2a3b11[_0x48d6f0++];
)_0x4e739d['hasClass'](_0x8f62cf)?_0x4e739d['removeClass'](_0x8f62cf):_0x4e739d['addClass'](_0x8f62cf);

}else void 0x0!==_0x30cd9c&&'boolean'!==_0x4893b0||(_0x8f62cf=_0x11b04b(this),_0x8f62cf&&_0x44b7c0['set'](this,'__className__',_0x8f62cf),this['setAttribute']&&this['setAttribute']('class',_0x8f62cf||!0x1===_0x30cd9c?'':_0x44b7c0['get'](this,'__className__')||''));

});

},'hasClass':function(_0x406a15){
var _0x4d414f,_0x2739a1=0x0;
for(_0x406a15='\x20'+_0x406a15+'\x20';
_0x4d414f=this[_0x2739a1++];
)if(0x1===_0x4d414f['nodeType']&&-0x1<('\x20'+_0x1f7046(_0x11b04b(_0x4d414f))+'\x20')['indexOf'](_0x406a15))return!0x0;
return!0x1;

}
});
var _0x39c98a=/\r/g;
_0x2f3eb0['fn']['extend']({
'val':function(_0x1d3a9e){
var _0xb2143a,_0x3beb99,_0x152d8e,_0x5a4103=this[0x0];
if(arguments['length'])return _0x152d8e=_0x2f3eb0['isFunction'](_0x1d3a9e),this['each'](function(_0x2cef33){
var _0x559a41;
0x1===this['nodeType']&&(_0x559a41=_0x152d8e?_0x1d3a9e['call'](this,_0x2cef33,_0x2f3eb0(this)['val']()):_0x1d3a9e,null==_0x559a41?_0x559a41='':'number'==typeof _0x559a41?_0x559a41+='':Array['isArray'](_0x559a41)&&(_0x559a41=_0x2f3eb0['map'](_0x559a41,function(_0x4d52e7){
return null==_0x4d52e7?'':_0x4d52e7+'';

})),_0xb2143a=_0x2f3eb0['valHooks'][this['type']]||_0x2f3eb0['valHooks'][this['nodeName']['toLowerCase']()],_0xb2143a&&'set'in _0xb2143a&&void 0x0!==_0xb2143a['set'](this,_0x559a41,'value')||(this['value']=_0x559a41));

});
if(_0x5a4103)return _0xb2143a=_0x2f3eb0['valHooks'][_0x5a4103['type']]||_0x2f3eb0['valHooks'][_0x5a4103['nodeName']['toLowerCase']()],_0xb2143a&&'get'in _0xb2143a&&void 0x0!==(_0x3beb99=_0xb2143a['get'](_0x5a4103,'value'))?_0x3beb99:(_0x3beb99=_0x5a4103['value'],'string'==typeof _0x3beb99?_0x3beb99['replace'](_0x39c98a,''):null==_0x3beb99?'':_0x3beb99);

}
}),_0x2f3eb0['extend']({
'valHooks':{
'option':{
'get':function(_0x4bedcc){
var _0x4f6548=_0x2f3eb0['find']['attr'](_0x4bedcc,'value');
return null!=_0x4f6548?_0x4f6548:_0x1f7046(_0x2f3eb0['text'](_0x4bedcc));

}
},'select':{
'get':function(_0x3bafb1){
var _0x208ce9,_0x479f2d,_0x5a0b2b=_0x3bafb1['options'],_0x2d575b=_0x3bafb1['selectedIndex'],_0x3f24ba='select-one'===_0x3bafb1['type'],_0x3572ba=_0x3f24ba?null:[],_0x558b4b=_0x3f24ba?_0x2d575b+0x1:_0x5a0b2b['length'];
for(_0x479f2d=0x0>_0x2d575b?_0x558b4b:_0x3f24ba?_0x2d575b:0x0;
_0x479f2d<_0x558b4b;
_0x479f2d++)if(_0x208ce9=_0x5a0b2b[_0x479f2d],(_0x208ce9['selected']||_0x479f2d===_0x2d575b)&&!_0x208ce9['disabled']&&(!_0x208ce9['parentNode']['disabled']||!_0x5bb5e8(_0x208ce9['parentNode'],'optgroup'))){
if(_0x3bafb1=_0x2f3eb0(_0x208ce9)['val'](),_0x3f24ba)return _0x3bafb1;
_0x3572ba['push'](_0x3bafb1);

}return _0x3572ba;

},'set':function(_0x46520a,_0x21fedd){
for(var _0x4ad901,_0x275772,_0x1f0732=_0x46520a['options'],_0x23f8a6=_0x2f3eb0['makeArray'](_0x21fedd),_0x3fe09c=_0x1f0732['length'];
_0x3fe09c--;
)_0x275772=_0x1f0732[_0x3fe09c],(_0x275772['selected']=-0x1<_0x2f3eb0['inArray'](_0x2f3eb0['valHooks']['option']['get'](_0x275772),_0x23f8a6))&&(_0x4ad901=!0x0);
return _0x4ad901||(_0x46520a['selectedIndex']=-0x1),_0x23f8a6;

}
}
}
}),_0x2f3eb0['each'](['radio','checkbox'],function(){
_0x2f3eb0['valHooks'][this]={
'set':function(_0x514326,_0x5aad75){
if(Array['isArray'](_0x5aad75))return _0x514326['checked']=-0x1<_0x2f3eb0['inArray'](_0x2f3eb0(_0x514326)['val'](),_0x5aad75);

}
},_0x44be48['checkOn']||(_0x2f3eb0['valHooks'][this]['get']=function(_0x531a12){
return null===_0x531a12['getAttribute']('value')?'on':_0x531a12['value'];

});

});
var _0x5d9e31=/^(?:focusinfocus|focusoutblur)$/;
_0x2f3eb0['extend'](_0x2f3eb0['event'],{
'trigger':function(_0x3cb23c,_0x2146b3,_0x61cc42,_0x453507){
var _0x41fbe1,_0x18027f,_0x472f99,_0x3e77d6,_0x6c6381,_0x57798d,_0x48891d,_0x3f6f3a=[_0x61cc42||_0x531db6],_0x5f29ba=_0x469397['call'](_0x3cb23c,'type')?_0x3cb23c['type']:_0x3cb23c;
_0x41fbe1=_0x469397['call'](_0x3cb23c,'namespace')?_0x3cb23c['namespace']['split']('.'):[];
if(_0x18027f=_0x472f99=_0x61cc42=_0x61cc42||_0x531db6,0x3!==_0x61cc42['nodeType']&&0x8!==_0x61cc42['nodeType']&&!_0x5d9e31['test'](_0x5f29ba+_0x2f3eb0['event']['triggered'])&&(-0x1<_0x5f29ba['indexOf']('.')&&(_0x41fbe1=_0x5f29ba['split']('.'),_0x5f29ba=_0x41fbe1['shift'](),_0x41fbe1['sort']()),_0x6c6381=0x0>_0x5f29ba['indexOf'](':')&&'on'+_0x5f29ba,_0x3cb23c=_0x3cb23c[_0x2f3eb0['expando']]?_0x3cb23c:new _0x2f3eb0['Event'](_0x5f29ba,'object'==typeof _0x3cb23c&&_0x3cb23c),_0x3cb23c['isTrigger']=_0x453507?0x2:0x3,_0x3cb23c['namespace']=_0x41fbe1['join']('.'),_0x3cb23c['rnamespace']=_0x3cb23c['namespace']?RegExp('(^|\x5c.)'+_0x41fbe1['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3cb23c['result']=void 0x0,_0x3cb23c['target']||(_0x3cb23c['target']=_0x61cc42),_0x2146b3=null==_0x2146b3?[_0x3cb23c]:_0x2f3eb0['makeArray'](_0x2146b3,[_0x3cb23c]),_0x48891d=_0x2f3eb0['event']['special'][_0x5f29ba]||{

},_0x453507||!_0x48891d['trigger']||!0x1!==_0x48891d['trigger']['apply'](_0x61cc42,_0x2146b3))){
if(!_0x453507&&!_0x48891d['noBubble']&&!_0x2f3eb0['isWindow'](_0x61cc42)){
_0x3e77d6=_0x48891d['delegateType']||_0x5f29ba;
for(_0x5d9e31['test'](_0x3e77d6+_0x5f29ba)||(_0x18027f=_0x18027f['parentNode']);
_0x18027f;
_0x18027f=_0x18027f['parentNode'])_0x3f6f3a['push'](_0x18027f),_0x472f99=_0x18027f;
_0x472f99===(_0x61cc42['ownerDocument']||_0x531db6)&&_0x3f6f3a['push'](_0x472f99['defaultView']||_0x472f99['parentWindow']||_0x145264);

}for(_0x41fbe1=0x0;
(_0x18027f=_0x3f6f3a[_0x41fbe1++])&&!_0x3cb23c['isPropagationStopped']();
)_0x3cb23c['type']=0x1<_0x41fbe1?_0x3e77d6:_0x48891d['bindType']||_0x5f29ba,(_0x57798d=(_0x44b7c0['get'](_0x18027f,'events')||{

})[_0x3cb23c['type']]&&_0x44b7c0['get'](_0x18027f,'handle'))&&_0x57798d['apply'](_0x18027f,_0x2146b3),(_0x57798d=_0x6c6381&&_0x18027f[_0x6c6381])&&_0x57798d['apply']&&_0x1ad70e(_0x18027f)&&(_0x3cb23c['result']=_0x57798d['apply'](_0x18027f,_0x2146b3),!0x1===_0x3cb23c['result']&&_0x3cb23c['preventDefault']());
return _0x3cb23c['type']=_0x5f29ba,_0x453507||_0x3cb23c['isDefaultPrevented']()||_0x48891d['_default']&&!0x1!==_0x48891d['_default']['apply'](_0x3f6f3a['pop'](),_0x2146b3)||!_0x1ad70e(_0x61cc42)||_0x6c6381&&_0x2f3eb0['isFunction'](_0x61cc42[_0x5f29ba])&&!_0x2f3eb0['isWindow'](_0x61cc42)&&(_0x472f99=_0x61cc42[_0x6c6381],_0x472f99&&(_0x61cc42[_0x6c6381]=null),_0x2f3eb0['event']['triggered']=_0x5f29ba,_0x61cc42[_0x5f29ba](),_0x2f3eb0['event']['triggered']=void 0x0,_0x472f99&&(_0x61cc42[_0x6c6381]=_0x472f99)),_0x3cb23c['result'];

}
},'simulate':function(_0x64f1b0,_0x552f6c,_0xc5baf9){
_0x64f1b0=_0x2f3eb0['extend'](new _0x2f3eb0['Event'](),_0xc5baf9,{
'type':_0x64f1b0,'isSimulated':!0x0
}),_0x2f3eb0['event']['trigger'](_0x64f1b0,null,_0x552f6c);

}
}),_0x2f3eb0['fn']['extend']({
'trigger':function(_0x1eff43,_0x2e2ec3){
return this['each'](function(){
_0x2f3eb0['event']['trigger'](_0x1eff43,_0x2e2ec3,this);

});

},'triggerHandler':function(_0x55f78b,_0x2920ac){
var _0x1263f1=this[0x0];
if(_0x1263f1)return _0x2f3eb0['event']['trigger'](_0x55f78b,_0x2920ac,_0x1263f1,!0x0);

}
}),_0x2f3eb0['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x55ddcd,_0x5b17ab){
_0x2f3eb0['fn'][_0x5b17ab]=function(_0x1ceae6,_0x1edd98){
return 0x0<arguments['length']?this['on'](_0x5b17ab,null,_0x1ceae6,_0x1edd98):this['trigger'](_0x5b17ab);

};

}),_0x2f3eb0['fn']['extend']({
'hover':function(_0x502202,_0x2a58b1){
return this['mouseenter'](_0x502202)['mouseleave'](_0x2a58b1||_0x502202);

}
}),_0x44be48['focusin']='onfocusin'in _0x145264,_0x44be48['focusin']||_0x2f3eb0['each']({
'focus':'focusin','blur':'focusout'
},function(_0x1e003e,_0x170523){
var _0x76db90=function(_0x620de7){
_0x2f3eb0['event']['simulate'](_0x170523,_0x620de7['target'],_0x2f3eb0['event']['fix'](_0x620de7));

};
_0x2f3eb0['event']['special'][_0x170523]={
'setup':function(){
var _0x419856=this['ownerDocument']||this,_0x11acf7=_0x44b7c0['access'](_0x419856,_0x170523);
_0x11acf7||_0x419856['addEventListener'](_0x1e003e,_0x76db90,!0x0),_0x44b7c0['access'](_0x419856,_0x170523,(_0x11acf7||0x0)+0x1);

},'teardown':function(){
var _0x5b6c0c=this['ownerDocument']||this,_0x1acfee=_0x44b7c0['access'](_0x5b6c0c,_0x170523)-0x1;
_0x1acfee?_0x44b7c0['access'](_0x5b6c0c,_0x170523,_0x1acfee):(_0x5b6c0c['removeEventListener'](_0x1e003e,_0x76db90,!0x0),_0x44b7c0['remove'](_0x5b6c0c,_0x170523));

}
};

});
var _0x295ee0=_0x145264['location'],_0x79e923=_0x2f3eb0['now'](),_0x4c3b90=/\?/;
_0x2f3eb0['parseXML']=function(_0x8a64c8){
var _0x525d30;
if(!_0x8a64c8||'string'!=typeof _0x8a64c8)return null;
try{
_0x525d30=new _0x145264['DOMParser']()['parseFromString'](_0x8a64c8,'text/xml');

}catch(_0x495e1e){
_0x525d30=void 0x0;

}return _0x525d30&&!_0x525d30['getElementsByTagName']('parsererror')['length']||_0x2f3eb0['error']('Invalid\x20XML:\x20'+_0x8a64c8),_0x525d30;

};
var _0x29cefe=/\[\]$/,_0x14a363=/\r?\n/g,_0x250a96=/^(?:submit|button|image|reset|file)$/i,_0x1400a5=/^(?:input|select|textarea|keygen)/i;
_0x2f3eb0['param']=function(_0x4381ee,_0x313968){
var _0x4798c2,_0xf8e913=[],_0x3dfdfd=function(_0x4bb066,_0x2a207e){
var _0x53b07e=_0x2f3eb0['isFunction'](_0x2a207e)?_0x2a207e():_0x2a207e;
_0xf8e913[_0xf8e913['length']]=encodeURIComponent(_0x4bb066)+'='+encodeURIComponent(null==_0x53b07e?'':_0x53b07e);

};
if(Array['isArray'](_0x4381ee)||_0x4381ee['jquery']&&!_0x2f3eb0['isPlainObject'](_0x4381ee))_0x2f3eb0['each'](_0x4381ee,function(){
_0x3dfdfd(this['name'],this['value']);

});
else{
for(_0x4798c2 in _0x4381ee)_0x5154dd(_0x4798c2,_0x4381ee[_0x4798c2],_0x313968,_0x3dfdfd);

}return _0xf8e913['join']('&');

},_0x2f3eb0['fn']['extend']({
'serialize':function(){
return _0x2f3eb0['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x5c7df9=_0x2f3eb0['prop'](this,'elements');
return _0x5c7df9?_0x2f3eb0['makeArray'](_0x5c7df9):this;

})['filter'](function(){
var _0x12b6e2=this['type'];
return this['name']&&!_0x2f3eb0(this)['is'](':disabled')&&_0x1400a5['test'](this['nodeName'])&&!_0x250a96['test'](_0x12b6e2)&&(this['checked']||!_0x34d051['test'](_0x12b6e2));

})['map'](function(_0x1d2f25,_0x3348ed){
var _0x7fa4cc=_0x2f3eb0(this)['val']();
return null==_0x7fa4cc?null:Array['isArray'](_0x7fa4cc)?_0x2f3eb0['map'](_0x7fa4cc,function(_0x5c3c82){
return{
'name':_0x3348ed['name'],'value':_0x5c3c82['replace'](_0x14a363,'\x0d\x0a')
};

}):{
'name':_0x3348ed['name'],'value':_0x7fa4cc['replace'](_0x14a363,'\x0d\x0a')
};

})['get']();

}
});
var _0x9bf923=/%20/g,_0x111b47=/#.*$/,_0x238898=/([?&])_=[^&]*/,_0x3cdd1f=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x124390=/^(?:GET|HEAD)$/,_0x26cdee=/^\/\//,_0x337620={

},_0x2687a2={

},_0x10cf25='*/'['concat']('*'),_0x1b17d3=_0x531db6['createElement']('a');
_0x1b17d3['href']=_0x295ee0['href'],_0x2f3eb0['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x295ee0['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x295ee0['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x10cf25,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x2f3eb0['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x27261c,_0x19300a){
return _0x19300a?_0x46a773(_0x46a773(_0x27261c,_0x2f3eb0['ajaxSettings']),_0x19300a):_0x46a773(_0x2f3eb0['ajaxSettings'],_0x27261c);

},'ajaxPrefilter':_0x4dce9a(_0x337620),'ajaxTransport':_0x4dce9a(_0x2687a2),'ajax':function(_0x18a0e1,_0x415662){
function _0x20c7fe(_0x5a11b7,_0x5c0989,_0x5e4323,_0x2b675b){
var _0x107d7f,_0x51d928,_0x533335,_0x5cc5bb,_0x17e9e5=_0x5c0989;
if(!_0x490063){
_0x490063=!0x0,_0x2d2460&&_0x145264['clearTimeout'](_0x2d2460),_0x37251a=void 0x0,_0x5a269f=_0x2b675b||'',_0x2fd7ee['readyState']=0x0<_0x5a11b7?0x4:0x0,_0x2b675b=0xc8<=_0x5a11b7&&0x12c>_0x5a11b7||0x130===_0x5a11b7;
if(_0x5e4323){
_0x533335=_0x334ac6;
for(var _0x3a9264=_0x2fd7ee,_0x175f5a,_0x42a449,_0x59b72f,_0xeed028,_0x235954=_0x533335['contents'],_0x8ba89c=_0x533335['dataTypes'];
'*'===_0x8ba89c[0x0];
)_0x8ba89c['shift'](),void 0x0===_0x175f5a&&(_0x175f5a=_0x533335['mimeType']||_0x3a9264['getResponseHeader']('Content-Type'));
if(_0x175f5a){
for(_0x42a449 in _0x235954)if(_0x235954[_0x42a449]&&_0x235954[_0x42a449]['test'](_0x175f5a)){
_0x8ba89c['unshift'](_0x42a449);
break;

}
}if(_0x8ba89c[0x0]in _0x5e4323)_0x59b72f=_0x8ba89c[0x0];
else{
for(_0x42a449 in _0x5e4323){
if(!_0x8ba89c[0x0]||_0x533335['converters'][_0x42a449+'\x20'+_0x8ba89c[0x0]]){
_0x59b72f=_0x42a449;
break;

}_0xeed028||(_0xeed028=_0x42a449);

}_0x59b72f=_0x59b72f||_0xeed028;

}_0x533335=_0x5e4323=_0x59b72f?(_0x59b72f!==_0x8ba89c[0x0]&&_0x8ba89c['unshift'](_0x59b72f),_0x5e4323[_0x59b72f]):void 0x0;

}var _0x7d4cc6;
_0x58a540:{
_0x5e4323=_0x334ac6,_0x175f5a=_0x533335,_0x42a449=_0x2fd7ee,_0x59b72f=_0x2b675b;
var _0x16152e,_0x2a9853,_0x48d1b4;
_0x533335={

},_0x3a9264=_0x5e4323['dataTypes']['slice']();
if(_0x3a9264[0x1]){
for(_0x16152e in _0x5e4323['converters'])_0x533335[_0x16152e['toLowerCase']()]=_0x5e4323['converters'][_0x16152e];

}for(_0xeed028=_0x3a9264['shift']();
_0xeed028;
)if(_0x5e4323['responseFields'][_0xeed028]&&(_0x42a449[_0x5e4323['responseFields'][_0xeed028]]=_0x175f5a),!_0x48d1b4&&_0x59b72f&&_0x5e4323['dataFilter']&&(_0x175f5a=_0x5e4323['dataFilter'](_0x175f5a,_0x5e4323['dataType'])),_0x48d1b4=_0xeed028,_0xeed028=_0x3a9264['shift']()){
if('*'===_0xeed028)_0xeed028=_0x48d1b4;
else{
if('*'!==_0x48d1b4&&_0x48d1b4!==_0xeed028){
if(_0x16152e=_0x533335[_0x48d1b4+'\x20'+_0xeed028]||_0x533335['*\x20'+_0xeed028],!_0x16152e){
for(_0x7d4cc6 in _0x533335)if(_0x2a9853=_0x7d4cc6['split']('\x20'),_0x2a9853[0x1]===_0xeed028&&(_0x16152e=_0x533335[_0x48d1b4+'\x20'+_0x2a9853[0x0]]||_0x533335['*\x20'+_0x2a9853[0x0]])){
!0x0===_0x16152e?_0x16152e=_0x533335[_0x7d4cc6]:!0x0!==_0x533335[_0x7d4cc6]&&(_0xeed028=_0x2a9853[0x0],_0x3a9264['unshift'](_0x2a9853[0x1]));
break;

}
}if(!0x0!==_0x16152e){
if(_0x16152e&&_0x5e4323['throws'])_0x175f5a=_0x16152e(_0x175f5a);
else try{
_0x175f5a=_0x16152e(_0x175f5a);

}catch(_0x11ad6b){
_0x7d4cc6={
'state':'parsererror','error':_0x16152e?_0x11ad6b:'No\x20conversion\x20from\x20'+_0x48d1b4+'\x20to\x20'+_0xeed028
};
break _0x58a540;

}
}
}
}
}_0x7d4cc6={
'state':'success','data':_0x175f5a
};

}_0x533335=_0x7d4cc6,_0x2b675b?(_0x334ac6['ifModified']&&(_0x5cc5bb=_0x2fd7ee['getResponseHeader']('Last-Modified'),_0x5cc5bb&&(_0x2f3eb0['lastModified'][_0x40144]=_0x5cc5bb),_0x5cc5bb=_0x2fd7ee['getResponseHeader']('etag'),_0x5cc5bb&&(_0x2f3eb0['etag'][_0x40144]=_0x5cc5bb)),0xcc===_0x5a11b7||'HEAD'===_0x334ac6['type']?_0x17e9e5='nocontent':0x130===_0x5a11b7?_0x17e9e5='notmodified':(_0x17e9e5=_0x533335['state'],_0x107d7f=_0x533335['data'],_0x51d928=_0x533335['error'],_0x2b675b=!_0x51d928)):(_0x51d928=_0x17e9e5,!_0x5a11b7&&_0x17e9e5||(_0x17e9e5='error',0x0>_0x5a11b7&&(_0x5a11b7=0x0))),_0x2fd7ee['status']=_0x5a11b7,_0x2fd7ee['statusText']=(_0x5c0989||_0x17e9e5)+'',_0x2b675b?_0x30da89['resolveWith'](_0x35f003,[_0x107d7f,_0x17e9e5,_0x2fd7ee]):_0x30da89['rejectWith'](_0x35f003,[_0x2fd7ee,_0x17e9e5,_0x51d928]),_0x2fd7ee['statusCode'](_0x2c3308),_0x2c3308=void 0x0,_0x3095b7&&_0x370200['trigger'](_0x2b675b?'ajaxSuccess':'ajaxError',[_0x2fd7ee,_0x334ac6,_0x2b675b?_0x107d7f:_0x51d928]),_0x376997['fireWith'](_0x35f003,[_0x2fd7ee,_0x17e9e5]),_0x3095b7&&(_0x370200['trigger']('ajaxComplete',[_0x2fd7ee,_0x334ac6]),--_0x2f3eb0['active']||_0x2f3eb0['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x18a0e1&&(_0x415662=_0x18a0e1,_0x18a0e1=void 0x0),_0x415662=_0x415662||{

};
var _0x37251a,_0x40144,_0x5a269f,_0x4805be,_0x2d2460,_0x2d3db0,_0x490063,_0x3095b7,_0x2785c3,_0x375d07,_0x334ac6=_0x2f3eb0['ajaxSetup']({

},_0x415662),_0x35f003=_0x334ac6['context']||_0x334ac6,_0x370200=_0x334ac6['context']&&(_0x35f003['nodeType']||_0x35f003['jquery'])?_0x2f3eb0(_0x35f003):_0x2f3eb0['event'],_0x30da89=_0x2f3eb0['Deferred'](),_0x376997=_0x2f3eb0['Callbacks']('once\x20memory'),_0x2c3308=_0x334ac6['statusCode']||{

},_0x404d00={

},_0x45948a={

},_0x22a59a='canceled',_0x2fd7ee={
'readyState':0x0,'getResponseHeader':function(_0x54241f){
var _0x3c624e;
if(_0x490063){
if(!_0x4805be){
for(_0x4805be={

};
_0x3c624e=_0x3cdd1f['exec'](_0x5a269f);
)_0x4805be[_0x3c624e[0x1]['toLowerCase']()]=_0x3c624e[0x2];

}_0x3c624e=_0x4805be[_0x54241f['toLowerCase']()];

}return null==_0x3c624e?null:_0x3c624e;

},'getAllResponseHeaders':function(){
return _0x490063?_0x5a269f:null;

},'setRequestHeader':function(_0x1109a9,_0x5e4784){
return null==_0x490063&&(_0x1109a9=_0x45948a[_0x1109a9['toLowerCase']()]=_0x45948a[_0x1109a9['toLowerCase']()]||_0x1109a9,_0x404d00[_0x1109a9]=_0x5e4784),this;

},'overrideMimeType':function(_0x5de382){
return null==_0x490063&&(_0x334ac6['mimeType']=_0x5de382),this;

},'statusCode':function(_0x216322){
var _0x102ab3;
if(_0x216322){
if(_0x490063)_0x2fd7ee['always'](_0x216322[_0x2fd7ee['status']]);
else{
for(_0x102ab3 in _0x216322)_0x2c3308[_0x102ab3]=[_0x2c3308[_0x102ab3],_0x216322[_0x102ab3]];

}
}return this;

},'abort':function(_0x1418a1){
return _0x1418a1=_0x1418a1||_0x22a59a,(_0x37251a&&_0x37251a['abort'](_0x1418a1),_0x20c7fe(0x0,_0x1418a1),this);

}
};
if(_0x30da89['promise'](_0x2fd7ee),_0x334ac6['url']=((_0x18a0e1||_0x334ac6['url']||_0x295ee0['href'])+'')['replace'](_0x26cdee,_0x295ee0['protocol']+'//'),_0x334ac6['type']=_0x415662['method']||_0x415662['type']||_0x334ac6['method']||_0x334ac6['type'],_0x334ac6['dataTypes']=(_0x334ac6['dataType']||'*')['toLowerCase']()['match'](_0x112db0)||[''],null==_0x334ac6['crossDomain']){
_0x2d3db0=_0x531db6['createElement']('a');
try{
_0x2d3db0['href']=_0x334ac6['url'],_0x2d3db0['href']=_0x2d3db0['href'],_0x334ac6['crossDomain']=_0x1b17d3['protocol']+'//'+_0x1b17d3['host']!=_0x2d3db0['protocol']+'//'+_0x2d3db0['host'];

}catch(_0x4655c3){
_0x334ac6['crossDomain']=!0x0;

}
}if(_0x334ac6['data']&&_0x334ac6['processData']&&'string'!=typeof _0x334ac6['data']&&(_0x334ac6['data']=_0x2f3eb0['param'](_0x334ac6['data'],_0x334ac6['traditional'])),_0x57bde8(_0x337620,_0x334ac6,_0x415662,_0x2fd7ee),_0x490063)return _0x2fd7ee;
(_0x3095b7=_0x2f3eb0['event']&&_0x334ac6['global'])&&0x0===_0x2f3eb0['active']++&&_0x2f3eb0['event']['trigger']('ajaxStart'),_0x334ac6['type']=_0x334ac6['type']['toUpperCase'](),_0x334ac6['hasContent']=!_0x124390['test'](_0x334ac6['type']),_0x40144=_0x334ac6['url']['replace'](_0x111b47,''),_0x334ac6['hasContent']?_0x334ac6['data']&&_0x334ac6['processData']&&0x0===(_0x334ac6['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x334ac6['data']=_0x334ac6['data']['replace'](_0x9bf923,'+')):(_0x375d07=_0x334ac6['url']['slice'](_0x40144['length']),_0x334ac6['data']&&(_0x40144+=(_0x4c3b90['test'](_0x40144)?'&':'?')+_0x334ac6['data'],delete _0x334ac6['data']),!0x1===_0x334ac6['cache']&&(_0x40144=_0x40144['replace'](_0x238898,'$1'),_0x375d07=(_0x4c3b90['test'](_0x40144)?'&':'?')+'_='+_0x79e923++ +_0x375d07),_0x334ac6['url']=_0x40144+_0x375d07),_0x334ac6['ifModified']&&(_0x2f3eb0['lastModified'][_0x40144]&&_0x2fd7ee['setRequestHeader']('If-Modified-Since',_0x2f3eb0['lastModified'][_0x40144]),_0x2f3eb0['etag'][_0x40144]&&_0x2fd7ee['setRequestHeader']('If-None-Match',_0x2f3eb0['etag'][_0x40144])),(_0x334ac6['data']&&_0x334ac6['hasContent']&&!0x1!==_0x334ac6['contentType']||_0x415662['contentType'])&&_0x2fd7ee['setRequestHeader']('Content-Type',_0x334ac6['contentType']),_0x2fd7ee['setRequestHeader']('Accept',_0x334ac6['dataTypes'][0x0]&&_0x334ac6['accepts'][_0x334ac6['dataTypes'][0x0]]?_0x334ac6['accepts'][_0x334ac6['dataTypes'][0x0]]+('*'!==_0x334ac6['dataTypes'][0x0]?',\x20'+_0x10cf25+';
\x20q=0.01':''):_0x334ac6['accepts']['*']);
for(_0x2785c3 in _0x334ac6['headers'])_0x2fd7ee['setRequestHeader'](_0x2785c3,_0x334ac6['headers'][_0x2785c3]);
if(_0x334ac6['beforeSend']&&(!0x1===_0x334ac6['beforeSend']['call'](_0x35f003,_0x2fd7ee,_0x334ac6)||_0x490063))return _0x2fd7ee['abort']();
if(_0x22a59a='abort',_0x376997['add'](_0x334ac6['complete']),_0x2fd7ee['done'](_0x334ac6['success']),_0x2fd7ee['fail'](_0x334ac6['error']),_0x37251a=_0x57bde8(_0x2687a2,_0x334ac6,_0x415662,_0x2fd7ee)){
if(_0x2fd7ee['readyState']=0x1,_0x3095b7&&_0x370200['trigger']('ajaxSend',[_0x2fd7ee,_0x334ac6]),_0x490063)return _0x2fd7ee;
_0x334ac6['async']&&0x0<_0x334ac6['timeout']&&(_0x2d2460=_0x145264['setTimeout'](function(){
_0x2fd7ee['abort']('timeout');

},_0x334ac6['timeout']));
try{
_0x490063=!0x1,_0x37251a['send'](_0x404d00,_0x20c7fe);

}catch(_0x2c055b){
if(_0x490063)throw _0x2c055b;
_0x20c7fe(-0x1,_0x2c055b);

}
}else _0x20c7fe(-0x1,'No\x20Transport');
return _0x2fd7ee;

},'getJSON':function(_0x14d990,_0x3f717d,_0x9e4c02){
return _0x2f3eb0['get'](_0x14d990,_0x3f717d,_0x9e4c02,'json');

},'getScript':function(_0x5c14c3,_0x60da65){
return _0x2f3eb0['get'](_0x5c14c3,void 0x0,_0x60da65,'script');

}
}),_0x2f3eb0['each'](['get','post'],function(_0x5120aa,_0x2ac289){
_0x2f3eb0[_0x2ac289]=function(_0x212c6b,_0x159eed,_0x127a3a,_0x309a80){
return _0x2f3eb0['isFunction'](_0x159eed)&&(_0x309a80=_0x309a80||_0x127a3a,_0x127a3a=_0x159eed,_0x159eed=void 0x0),_0x2f3eb0['ajax'](_0x2f3eb0['extend']({
'url':_0x212c6b,'type':_0x2ac289,'dataType':_0x309a80,'data':_0x159eed,'success':_0x127a3a
},_0x2f3eb0['isPlainObject'](_0x212c6b)&&_0x212c6b));

};

}),_0x2f3eb0['_evalUrl']=function(_0x4ef717){
return _0x2f3eb0['ajax']({
'url':_0x4ef717,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x2f3eb0['fn']['extend']({
'wrapAll':function(_0x490ffc){
var _0x430777;
return this[0x0]&&(_0x2f3eb0['isFunction'](_0x490ffc)&&(_0x490ffc=_0x490ffc['call'](this[0x0])),_0x430777=_0x2f3eb0(_0x490ffc,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x430777['insertBefore'](this[0x0]),_0x430777['map'](function(){
for(var _0x439247=this;
_0x439247['firstElementChild'];
)_0x439247=_0x439247['firstElementChild'];
return _0x439247;

})['append'](this)),this;

},'wrapInner':function(_0x1df16e){
return _0x2f3eb0['isFunction'](_0x1df16e)?this['each'](function(_0x11de00){
_0x2f3eb0(this)['wrapInner'](_0x1df16e['call'](this,_0x11de00));

}):this['each'](function(){
var _0x2067ae=_0x2f3eb0(this),_0x224b8b=_0x2067ae['contents']();
_0x224b8b['length']?_0x224b8b['wrapAll'](_0x1df16e):_0x2067ae['append'](_0x1df16e);

});

},'wrap':function(_0x5c9c6c){
var _0x253c45=_0x2f3eb0['isFunction'](_0x5c9c6c);
return this['each'](function(_0x15724b){
_0x2f3eb0(this)['wrapAll'](_0x253c45?_0x5c9c6c['call'](this,_0x15724b):_0x5c9c6c);

});

},'unwrap':function(_0x4502a2){
return this['parent'](_0x4502a2)['not']('body')['each'](function(){
_0x2f3eb0(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x2f3eb0['expr']['pseudos']['hidden']=function(_0x317e1a){
return!_0x2f3eb0['expr']['pseudos']['visible'](_0x317e1a);

},_0x2f3eb0['expr']['pseudos']['visible']=function(_0x3e6454){
return!(!_0x3e6454['offsetWidth']&&!_0x3e6454['offsetHeight']&&!_0x3e6454['getClientRects']()['length']);

},_0x2f3eb0['ajaxSettings']['xhr']=function(){
try{
return new _0x145264['XMLHttpRequest']();

}catch(_0x227d48){

}
};
var _0x2acdfa={
'0':0xc8,0x4c7:0xcc
},_0x41fb26=_0x2f3eb0['ajaxSettings']['xhr']();
_0x44be48['cors']=!!_0x41fb26&&'withCredentials'in _0x41fb26,_0x44be48['ajax']=_0x41fb26=!!_0x41fb26,_0x2f3eb0['ajaxTransport'](function(_0x55da1d){
var _0x2c95e9,_0x823d2d;
if(_0x44be48['cors']||_0x41fb26&&!_0x55da1d['crossDomain'])return{
'send':function(_0x5818ea,_0x381a6c){
var _0x3e2200,_0xb00d68=_0x55da1d['xhr']();
if(_0xb00d68['open'](_0x55da1d['type'],_0x55da1d['url'],_0x55da1d['async'],_0x55da1d['username'],_0x55da1d['password']),_0x55da1d['xhrFields']){
for(_0x3e2200 in _0x55da1d['xhrFields'])_0xb00d68[_0x3e2200]=_0x55da1d['xhrFields'][_0x3e2200];

}_0x55da1d['mimeType']&&_0xb00d68['overrideMimeType']&&_0xb00d68['overrideMimeType'](_0x55da1d['mimeType']),_0x55da1d['crossDomain']||_0x5818ea['X-Requested-With']||(_0x5818ea['X-Requested-With']='XMLHttpRequest');
for(_0x3e2200 in _0x5818ea)_0xb00d68['setRequestHeader'](_0x3e2200,_0x5818ea[_0x3e2200]);
_0x2c95e9=function(_0x3f8de8){
return function(){
_0x2c95e9&&(_0x2c95e9=_0x823d2d=_0xb00d68['onload']=_0xb00d68['onerror']=_0xb00d68['onabort']=_0xb00d68['onreadystatechange']=null,'abort'===_0x3f8de8?_0xb00d68['abort']():'error'===_0x3f8de8?'number'!=typeof _0xb00d68['status']?_0x381a6c(0x0,'error'):_0x381a6c(_0xb00d68['status'],_0xb00d68['statusText']):_0x381a6c(_0x2acdfa[_0xb00d68['status']]||_0xb00d68['status'],_0xb00d68['statusText'],'text'!==(_0xb00d68['responseType']||'text')||'string'!=typeof _0xb00d68['responseText']?{
'binary':_0xb00d68['response']
}:{
'text':_0xb00d68['responseText']
},_0xb00d68['getAllResponseHeaders']()));

};

},_0xb00d68['onload']=_0x2c95e9(),_0x823d2d=_0xb00d68['onerror']=_0x2c95e9('error'),void 0x0!==_0xb00d68['onabort']?_0xb00d68['onabort']=_0x823d2d:_0xb00d68['onreadystatechange']=function(){
0x4===_0xb00d68['readyState']&&_0x145264['setTimeout'](function(){
_0x2c95e9&&_0x823d2d();

});

},_0x2c95e9=_0x2c95e9('abort');
try{
_0xb00d68['send'](_0x55da1d['hasContent']&&_0x55da1d['data']||null);

}catch(_0x40847d){
if(_0x2c95e9)throw _0x40847d;

}
},'abort':function(){
_0x2c95e9&&_0x2c95e9();

}
};

}),_0x2f3eb0['ajaxPrefilter'](function(_0x224d1a){
_0x224d1a['crossDomain']&&(_0x224d1a['contents']['script']=!0x1);

}),_0x2f3eb0['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x11eab5){
return _0x2f3eb0['globalEval'](_0x11eab5),_0x11eab5;

}
}
}),_0x2f3eb0['ajaxPrefilter']('script',function(_0x19ebe4){
void 0x0===_0x19ebe4['cache']&&(_0x19ebe4['cache']=!0x1),_0x19ebe4['crossDomain']&&(_0x19ebe4['type']='GET');

}),_0x2f3eb0['ajaxTransport']('script',function(_0x43b9bf){
if(_0x43b9bf['crossDomain']){
var _0x4f4075,_0x3ec291;
return{
'send':function(_0x12adca,_0x43557b){
_0x4f4075=_0x2f3eb0('<script>')['prop']({
'charset':_0x43b9bf['scriptCharset'],'src':_0x43b9bf['url']
})['on']('load\x20error',_0x3ec291=function(_0x26475d){
_0x4f4075['remove'](),_0x3ec291=null,_0x26475d&&_0x43557b('error'===_0x26475d['type']?0x194:0xc8,_0x26475d['type']);

}),_0x531db6['head']['appendChild'](_0x4f4075[0x0]);

},'abort':function(){
_0x3ec291&&_0x3ec291();

}
};

}
});
var _0x251281=[],_0x8d0935=/(=)\?(?=&|$)|\?\?/;
_0x2f3eb0['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x10875f=_0x251281['pop']()||_0x2f3eb0['expando']+'_'+_0x79e923++;
return this[_0x10875f]=!0x0,_0x10875f;

}
}),_0x2f3eb0['ajaxPrefilter']('json\x20jsonp',function(_0x26911a,_0x4ff869,_0x2b65ee){
var _0x52f103,_0x1faf57,_0xbf411d,_0x5e3e6f=!0x1!==_0x26911a['jsonp']&&(_0x8d0935['test'](_0x26911a['url'])?'url':'string'==typeof _0x26911a['data']&&0x0===(_0x26911a['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x8d0935['test'](_0x26911a['data'])&&'data');
if(_0x5e3e6f||'jsonp'===_0x26911a['dataTypes'][0x0])return _0x52f103=_0x26911a['jsonpCallback']=_0x2f3eb0['isFunction'](_0x26911a['jsonpCallback'])?_0x26911a['jsonpCallback']():_0x26911a['jsonpCallback'],_0x5e3e6f?_0x26911a[_0x5e3e6f]=_0x26911a[_0x5e3e6f]['replace'](_0x8d0935,'$1'+_0x52f103):!0x1!==_0x26911a['jsonp']&&(_0x26911a['url']+=(_0x4c3b90['test'](_0x26911a['url'])?'&':'?')+_0x26911a['jsonp']+'='+_0x52f103),_0x26911a['converters']['script\x20json']=function(){
return _0xbf411d||_0x2f3eb0['error'](_0x52f103+'\x20was\x20not\x20called'),_0xbf411d[0x0];

},_0x26911a['dataTypes'][0x0]='json',_0x1faf57=_0x145264[_0x52f103],_0x145264[_0x52f103]=function(){
_0xbf411d=arguments;

},_0x2b65ee['always'](function(){
void 0x0===_0x1faf57?_0x2f3eb0(_0x145264)['removeProp'](_0x52f103):_0x145264[_0x52f103]=_0x1faf57,_0x26911a[_0x52f103]&&(_0x26911a['jsonpCallback']=_0x4ff869['jsonpCallback'],_0x251281['push'](_0x52f103)),_0xbf411d&&_0x2f3eb0['isFunction'](_0x1faf57)&&_0x1faf57(_0xbf411d[0x0]),_0xbf411d=_0x1faf57=void 0x0;

}),'script';

});
var _0x1d5ef5=_0x44be48,_0x3b3059,_0x323503=_0x531db6['implementation']['createHTMLDocument']('')['body'];
_0x3b3059=(_0x323503['innerHTML']='<form></form><form></form>',0x2===_0x323503['childNodes']['length']),_0x1d5ef5['createHTMLDocument']=_0x3b3059,_0x2f3eb0['parseHTML']=function(_0x45eb02,_0x5bf569,_0x480d14){
if('string'!=typeof _0x45eb02)return[];
'boolean'==typeof _0x5bf569&&(_0x480d14=_0x5bf569,_0x5bf569=!0x1);
var _0x33dbd0,_0x419700,_0x232c33;
return _0x5bf569||(_0x44be48['createHTMLDocument']?(_0x5bf569=_0x531db6['implementation']['createHTMLDocument'](''),_0x33dbd0=_0x5bf569['createElement']('base'),_0x33dbd0['href']=_0x531db6['location']['href'],_0x5bf569['head']['appendChild'](_0x33dbd0)):_0x5bf569=_0x531db6),_0x419700=_0x329dd7['exec'](_0x45eb02),_0x232c33=!_0x480d14&&[],_0x419700?[_0x5bf569['createElement'](_0x419700[0x1])]:(_0x419700=_0xaf9c46([_0x45eb02],_0x5bf569,_0x232c33),_0x232c33&&_0x232c33['length']&&_0x2f3eb0(_0x232c33)['remove'](),_0x2f3eb0['merge']([],_0x419700['childNodes']));

},_0x2f3eb0['fn']['load']=function(_0x48eaae,_0x2261b4,_0x33267a){
var _0x2c150c,_0x180d48,_0x4cc9fd,_0x45a82d=this,_0x26d402=_0x48eaae['indexOf']('\x20');
return-0x1<_0x26d402&&(_0x2c150c=_0x1f7046(_0x48eaae['slice'](_0x26d402)),_0x48eaae=_0x48eaae['slice'](0x0,_0x26d402)),_0x2f3eb0['isFunction'](_0x2261b4)?(_0x33267a=_0x2261b4,_0x2261b4=void 0x0):_0x2261b4&&'object'==typeof _0x2261b4&&(_0x180d48='POST'),0x0<_0x45a82d['length']&&_0x2f3eb0['ajax']({
'url':_0x48eaae,'type':_0x180d48||'GET','dataType':'html','data':_0x2261b4
})['done'](function(_0x37540a){
_0x4cc9fd=arguments,_0x45a82d['html'](_0x2c150c?_0x2f3eb0('<div>')['append'](_0x2f3eb0['parseHTML'](_0x37540a))['find'](_0x2c150c):_0x37540a);

})['always'](_0x33267a&&function(_0x3acf88,_0x49ef7c){
_0x45a82d['each'](function(){
_0x33267a['apply'](this,_0x4cc9fd||[_0x3acf88['responseText'],_0x49ef7c,_0x3acf88]);

});

}),this;

},_0x2f3eb0['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x51bd97,_0x3adea8){
_0x2f3eb0['fn'][_0x3adea8]=function(_0x3eee73){
return this['on'](_0x3adea8,_0x3eee73);

};

}),_0x2f3eb0['expr']['pseudos']['animated']=function(_0x5af0c1){
return _0x2f3eb0['grep'](_0x2f3eb0['timers'],function(_0x574346){
return _0x5af0c1===_0x574346['elem'];

})['length'];

},_0x2f3eb0['offset']={
'setOffset':function(_0x2b9251,_0x3d3ae4,_0x16ffac){
var _0xf55d99,_0x227f35,_0x33c4b1,_0x1aa988,_0xb664b3,_0x3ae4e1,_0x5f35f1=_0x2f3eb0['css'](_0x2b9251,'position'),_0x4c885c=_0x2f3eb0(_0x2b9251),_0x298cfa={

};
'static'===_0x5f35f1&&(_0x2b9251['style']['position']='relative'),_0xb664b3=_0x4c885c['offset'](),_0x33c4b1=_0x2f3eb0['css'](_0x2b9251,'top'),_0x3ae4e1=_0x2f3eb0['css'](_0x2b9251,'left'),('absolute'===_0x5f35f1||'fixed'===_0x5f35f1)&&-0x1<(_0x33c4b1+_0x3ae4e1)['indexOf']('auto')?(_0xf55d99=_0x4c885c['position'](),_0x1aa988=_0xf55d99['top'],_0x227f35=_0xf55d99['left']):(_0x1aa988=parseFloat(_0x33c4b1)||0x0,_0x227f35=parseFloat(_0x3ae4e1)||0x0),_0x2f3eb0['isFunction'](_0x3d3ae4)&&(_0x3d3ae4=_0x3d3ae4['call'](_0x2b9251,_0x16ffac,_0x2f3eb0['extend']({

},_0xb664b3))),null!=_0x3d3ae4['top']&&(_0x298cfa['top']=_0x3d3ae4['top']-_0xb664b3['top']+_0x1aa988),null!=_0x3d3ae4['left']&&(_0x298cfa['left']=_0x3d3ae4['left']-_0xb664b3['left']+_0x227f35),'using'in _0x3d3ae4?_0x3d3ae4['using']['call'](_0x2b9251,_0x298cfa):_0x4c885c['css'](_0x298cfa);

}
},_0x2f3eb0['fn']['extend']({
'offset':function(_0x4e9ceb){
if(arguments['length'])return void 0x0===_0x4e9ceb?this:this['each'](function(_0xef4c12){
_0x2f3eb0['offset']['setOffset'](this,_0x4e9ceb,_0xef4c12);

});
var _0x1d5b5b,_0x5c0fd7,_0x57e9d0,_0x23db5e,_0x5240bb=this[0x0];
if(_0x5240bb)return _0x5240bb['getClientRects']()['length']?(_0x57e9d0=_0x5240bb['getBoundingClientRect'](),_0x1d5b5b=_0x5240bb['ownerDocument'],_0x5c0fd7=_0x1d5b5b['documentElement'],_0x23db5e=_0x1d5b5b['defaultView'],{
'top':_0x57e9d0['top']+_0x23db5e['pageYOffset']-_0x5c0fd7['clientTop'],'left':_0x57e9d0['left']+_0x23db5e['pageXOffset']-_0x5c0fd7['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x580148,_0x5e0cec,_0x41a405=this[0x0],_0x2fd053={
'top':0x0,'left':0x0
};
return'fixed'===_0x2f3eb0['css'](_0x41a405,'position')?_0x5e0cec=_0x41a405['getBoundingClientRect']():(_0x580148=this['offsetParent'](),_0x5e0cec=this['offset'](),_0x5bb5e8(_0x580148[0x0],'html')||(_0x2fd053=_0x580148['offset']()),_0x2fd053={
'top':_0x2fd053['top']+_0x2f3eb0['css'](_0x580148[0x0],'borderTopWidth',!0x0),'left':_0x2fd053['left']+_0x2f3eb0['css'](_0x580148[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x5e0cec['top']-_0x2fd053['top']-_0x2f3eb0['css'](_0x41a405,'marginTop',!0x0),'left':_0x5e0cec['left']-_0x2fd053['left']-_0x2f3eb0['css'](_0x41a405,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x41267b=this['offsetParent'];
_0x41267b&&'static'===_0x2f3eb0['css'](_0x41267b,'position');
)_0x41267b=_0x41267b['offsetParent'];
return _0x41267b||_0x495a3c;

});

}
}),_0x2f3eb0['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x2761cb,_0x547031){
var _0x560fdf='pageYOffset'===_0x547031;
_0x2f3eb0['fn'][_0x2761cb]=function(_0x1e6076){
return _0x251ec8(this,function(_0x28fc91,_0x3b693a,_0x2636e4){
var _0x4ced61;
return _0x2f3eb0['isWindow'](_0x28fc91)?_0x4ced61=_0x28fc91:0x9===_0x28fc91['nodeType']&&(_0x4ced61=_0x28fc91['defaultView']),void 0x0===_0x2636e4?_0x4ced61?_0x4ced61[_0x547031]:_0x28fc91[_0x3b693a]:void(_0x4ced61?_0x4ced61['scrollTo'](_0x560fdf?_0x4ced61['pageXOffset']:_0x2636e4,_0x560fdf?_0x2636e4:_0x4ced61['pageYOffset']):_0x28fc91[_0x3b693a]=_0x2636e4);

},_0x2761cb,_0x1e6076,arguments['length']);

};

}),_0x2f3eb0['each'](['top','left'],function(_0xba2bdb,_0x336d35){
_0x2f3eb0['cssHooks'][_0x336d35]=_0x508e3a(_0x44be48['pixelPosition'],function(_0x10fe5a,_0x282372){
if(_0x282372)return _0x282372=_0x46f578(_0x10fe5a,_0x336d35),_0x3a1b4a['test'](_0x282372)?_0x2f3eb0(_0x10fe5a)['position']()[_0x336d35]+'px':_0x282372;

});

}),_0x2f3eb0['each']({
'Height':'height','Width':'width'
},function(_0x33887b,_0xceeacb){
_0x2f3eb0['each']({
'padding':'inner'+_0x33887b,'content':_0xceeacb,'':'outer'+_0x33887b
},function(_0x37df54,_0x9e6cb3){
_0x2f3eb0['fn'][_0x9e6cb3]=function(_0x547ea3,_0x4282bf){
var _0x40dd0e=arguments['length']&&(_0x37df54||'boolean'!=typeof _0x547ea3),_0x40d168=_0x37df54||(!0x0===_0x547ea3||!0x0===_0x4282bf?'margin':'border');
return _0x251ec8(this,function(_0x39768f,_0x3a7d61,_0xfc48de){
var _0x63cd73;
return _0x2f3eb0['isWindow'](_0x39768f)?0x0===_0x9e6cb3['indexOf']('outer')?_0x39768f['inner'+_0x33887b]:_0x39768f['document']['documentElement']['client'+_0x33887b]:0x9===_0x39768f['nodeType']?(_0x63cd73=_0x39768f['documentElement'],Math['max'](_0x39768f['body']['scroll'+_0x33887b],_0x63cd73['scroll'+_0x33887b],_0x39768f['body']['offset'+_0x33887b],_0x63cd73['offset'+_0x33887b],_0x63cd73['client'+_0x33887b])):void 0x0===_0xfc48de?_0x2f3eb0['css'](_0x39768f,_0x3a7d61,_0x40d168):_0x2f3eb0['style'](_0x39768f,_0x3a7d61,_0xfc48de,_0x40d168);

},_0xceeacb,_0x40dd0e?_0x547ea3:void 0x0,_0x40dd0e);

};

});

}),_0x2f3eb0['fn']['extend']({
'bind':function(_0x1f1ba2,_0x59fbbe,_0x4efe72){
return this['on'](_0x1f1ba2,null,_0x59fbbe,_0x4efe72);

},'unbind':function(_0x486cfa,_0x233049){
return this['off'](_0x486cfa,null,_0x233049);

},'delegate':function(_0x31ec1f,_0x4789ce,_0x9404d0,_0x460f27){
return this['on'](_0x4789ce,_0x31ec1f,_0x9404d0,_0x460f27);

},'undelegate':function(_0x4bff99,_0x43e09e,_0x21fae6){
return 0x1===arguments['length']?this['off'](_0x4bff99,'**'):this['off'](_0x43e09e,_0x4bff99||'**',_0x21fae6);

}
}),_0x2f3eb0['holdReady']=function(_0x29ba1f){
_0x29ba1f?_0x2f3eb0['readyWait']++:_0x2f3eb0['ready'](!0x0);

},_0x2f3eb0['isArray']=Array['isArray'],_0x2f3eb0['parseJSON']=JSON['parse'],_0x2f3eb0['nodeName']=_0x5bb5e8,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x2f3eb0;

});
var _0x1c9656=_0x145264['jQuery'],_0x1a5041=_0x145264['$'];
return _0x2f3eb0['noConflict']=function(_0x2382d8){
return _0x145264['$']===_0x2f3eb0&&(_0x145264['$']=_0x1a5041),_0x2382d8&&_0x145264['jQuery']===_0x2f3eb0&&(_0x145264['jQuery']=_0x1c9656),_0x2f3eb0;

},_0x4d29f5||(_0x145264['jQuery']=_0x145264['$']=_0x2f3eb0),_0x2f3eb0;

});
function getInternetExplorerVersion(){
var _0x431c83=(function(){
var _0x55dbb8=!![];
return function(_0xe82e06,_0x5f5d44){
var _0x168ea6=_0x55dbb8?function(){
if(_0x5f5d44){
var _0xa42aab=_0x5f5d44['apply'](_0xe82e06,arguments);
return _0x5f5d44=null,_0xa42aab;

}
}:function(){

};
return _0x55dbb8=![],_0x168ea6;

};

}()),_0x21f4c9=_0x431c83(this,function(){
var _0x351bf5;
try{
var _0x378ee8=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x351bf5=_0x378ee8();

}catch(_0x1b43bc){
_0x351bf5=window;

}var _0x40263e=_0x351bf5['console']=_0x351bf5['console']||{

},_0x8edb78=['log','warn','info','error','exception','table','trace'];
for(var _0x136055=0x0;
_0x136055<_0x8edb78['length'];
_0x136055++){
var _0xcc37cf=_0x431c83['constructor']['prototype']['bind'](_0x431c83),_0x2ba97b=_0x8edb78[_0x136055],_0x211ae4=_0x40263e[_0x2ba97b]||_0xcc37cf;
_0xcc37cf['__proto__']=_0x431c83['bind'](_0x431c83),_0xcc37cf['toString']=_0x211ae4['toString']['bind'](_0x211ae4),_0x40263e[_0x2ba97b]=_0xcc37cf;

}
});
_0x21f4c9();
var _0x5a4a74=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x5a4a74=parseFloat(RegExp['$1'])),_0x5a4a74;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4d359b){
for(var _0x5a1c2c=window['location']['search']['substring'](0x1)['split']('&'),_0x439761=0x0;
_0x439761<_0x5a1c2c['length'];
_0x439761++){
var _0x118f93=_0x5a1c2c[_0x439761]['split']('=');
if(decodeURIComponent(_0x118f93[0x0])==_0x4d359b)return decodeURIComponent(_0x118f93[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0xea8ed1,_0x50d173){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x50d173||null,this['settings']={

};
for(var _0x18c901 in this['defaults'])this['settings'][_0x18c901]=this['defaults'][_0x18c901];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xea8ed1)){
for(var _0x595ebc in _0xea8ed1)this['settings'][_0x595ebc]=_0xea8ed1[_0x595ebc];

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
var _0x3f39c6=this,_0x365bc1=this['settings'],_0x4c8fb2={

},_0x5ab365;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x4c8fb2=jukebox['Manager']['features']);
if(!0x0===_0x4c8fb2['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x58aa8d=function(_0x273f06){
_0x3f39c6['__addToManager'](_0x273f06);

};
this['context']['addEventListener']('canplaythrough',_0x58aa8d,!0x0),window['setTimeout'](function(){
_0x3f39c6['context']['removeEventListener']('canplaythrough',_0x58aa8d,!0x0),_0x58aa8d('timeout');

},_0x365bc1['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x5ab365 in this['HTML5API'])this[_0x5ab365]=this['HTML5API'][_0x5ab365];
0x1<_0x4c8fb2['channels']?!0x0===_0x365bc1['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x365bc1['spritemap'][_0x365bc1['autoplay']]&&this['play'](_0x365bc1['autoplay']):0x1===_0x4c8fb2['channels']&&void 0x0!==_0x365bc1['spritemap'][_0x365bc1['autoplay']]&&(this['backgroundMusic']=_0x365bc1['spritemap'][_0x365bc1['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x365bc1['autoplay'])),0x1==_0x4c8fb2['channels']&&!0x0!==_0x365bc1['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x3f39c6['isPlaying']&&(_0x3f39c6['pause'](),_0x3f39c6['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x3f39c6['__wasAutoPaused']&&(_0x3f39c6['resume'](),delete _0x3f39c6['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x4c8fb2['flashaudio']){
for(_0x5ab365 in this['FLASHAPI'])this[_0x5ab365]=this['FLASHAPI'][_0x5ab365];
_0x4c8fb2=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x365bc1['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x4c8fb2),!0x0===_0x365bc1['autoplay']?this['play'](0x0):_0x365bc1['spritemap'][_0x365bc1['autoplay']]&&this['play'](_0x365bc1['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x5b3fe5){
var _0x58775a,_0x32aba9=this['settings']['flashMediaElement'],_0x12c91b,_0x1d6c9d={
'flashvars':_0x5b3fe5['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x58775a=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x58775a);
var _0x57bec4=document['createElement']('object');
_0x57bec4['id']='jukebox-flashstream-'+this['id'],_0x57bec4['setAttribute']('type','application/x-shockwave-flash'),_0x57bec4['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x57bec4['setAttribute']('width','0'),_0x57bec4['setAttribute']('height','0'),_0x1d6c9d['movie']=_0x32aba9+'?x='+(Date['now']?Date['now']():+new Date()),_0x1d6c9d['flashvars']=_0x5b3fe5['join']('&amp;
');
for(_0x12c91b in _0x1d6c9d)_0x5b3fe5=document['createElement']('param'),_0x5b3fe5['setAttribute']('name',_0x12c91b),_0x5b3fe5['setAttribute']('value',_0x1d6c9d[_0x12c91b]),_0x57bec4['appendChild'](_0x5b3fe5);
_0x58775a['outerHTML']=_0x57bec4['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x58775a=document['createElement']('embed'),_0x58775a['id']='jukebox-flashstream-'+this['id'],_0x58775a['setAttribute']('type','application/x-shockwave-flash'),_0x58775a['setAttribute']('width','100'),_0x58775a['setAttribute']('height','100'),_0x1d6c9d['play']=!0x1,_0x1d6c9d['loop']=!0x1,_0x1d6c9d['src']=_0x32aba9+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x12c91b in _0x1d6c9d)_0x58775a['setAttribute'](_0x12c91b,_0x1d6c9d[_0x12c91b]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x58775a),this['context']=_0x58775a;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x590f24=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x590f24,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x590f24-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x2e8126,_0x461c6d){
if(null!==this['isPlaying']&&!0x0!==_0x461c6d)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x2e8126,this['id']);
else{
var _0x3ad9b5=this['settings']['spritemap'],_0x1d2a1e;
if(void 0x0!==_0x3ad9b5[_0x2e8126])_0x1d2a1e=_0x3ad9b5[_0x2e8126]['start'];
else{
if('number'===typeof _0x2e8126){
_0x1d2a1e=_0x2e8126;
for(var _0xbae9b4 in _0x3ad9b5)if(_0x1d2a1e>=_0x3ad9b5[_0xbae9b4]['start']&&_0x1d2a1e<=_0x3ad9b5[_0xbae9b4]['end']){
_0x2e8126=_0xbae9b4;
break;

}
}
}void 0x0!==_0x1d2a1e&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x3ad9b5[_0x2e8126])&&(this['isPlaying']=this['settings']['spritemap'][_0x2e8126],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x1d2a1e));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x1acf31){
_0x1acf31='number'===typeof _0x1acf31?_0x1acf31:this['__lastPosition'];
if(null!==_0x1acf31)return this['play'](_0x1acf31),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x224c88){
return this['context']['volume']=_0x224c88,0.0001>Math['abs'](this['context']['volume']-_0x224c88)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x2a29f8){
try{
return this['context']['currentTime']=_0x2a29f8,!0x0;

}catch(_0x109f28){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x2f5eb6){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x2f5eb6),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x15390e){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x15390e):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x324550){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x18e1fd in this['defaults'])this['settings'][_0x18e1fd]=this['defaults'][_0x18e1fd];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x324550)){
for(var _0x27f849 in _0x324550)this['settings'][_0x27f849]=_0x324550[_0x27f849];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x182740=window['Audio']&&new Audio();
if(_0x182740&&_0x182740['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x9ca29b=[{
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
}],_0x53e3bc,_0x3995fb,_0x47cee1=0x0,_0x21ff01=_0x9ca29b['length'];
_0x47cee1<_0x21ff01;
_0x47cee1++)if(_0x3995fb=_0x9ca29b[_0x47cee1]['e'],_0x9ca29b[_0x47cee1]['m']['length']&&'object'===typeof _0x9ca29b[_0x47cee1]['m']){
for(var _0x49370b=0x0,_0x2c8f7a=_0x9ca29b[_0x47cee1]['m']['length'];
_0x49370b<_0x2c8f7a;
_0x49370b++)if(_0x53e3bc=_0x9ca29b[_0x47cee1]['m'][_0x49370b],''!==_0x182740['canPlayType'](_0x53e3bc)){
this['codecs'][_0x3995fb]=_0x53e3bc;
break;

}else this['codecs'][_0x3995fb]||(this['codecs'][_0x3995fb]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x182740['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x182740['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x4d1475){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3a829d){
return this['__players']&&void 0x0!==this['__players'][_0x3a829d]?this['__players'][_0x3a829d]:null;

},'__getClone':function(_0x2475b7,_0x20aba2){
for(var _0x2bef50 in this['__clones']){
var _0x45bd4f=this['__clones'][_0x2bef50];
if(null===_0x45bd4f['isPlaying']&&_0x45bd4f['origin']===_0x2475b7)return _0x45bd4f;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x20aba2)){
_0x2bef50={

};
for(var _0x5039b0 in _0x20aba2)_0x2bef50[_0x5039b0]=_0x20aba2[_0x5039b0];
return _0x2bef50['autoplay']=!0x1,_0x5039b0=new jukebox['Player'](_0x2bef50,_0x2475b7),_0x5039b0['isClone']=!0x0,_0x5039b0['wasReady']=!0x1,this['__clones'][_0x5039b0['id']]=_0x5039b0;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x13e70c=this['__queue'][0x0],_0x3bdee9=this['__getPlayerById'](_0x13e70c['origin']);
if(null!==_0x3bdee9){
var _0x11b21d=this['__getClone'](_0x13e70c['origin'],_0x3bdee9['settings']);
null!==_0x11b21d&&(!0x0===this['features']['volume']&&(_0x3bdee9=this['__players'][_0x13e70c['origin']])&&_0x11b21d['setVolume'](_0x3bdee9['getVolume']()),this['add'](_0x11b21d),_0x11b21d['play'](_0x13e70c['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x11b21d in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x13e70c=this['__queue'][0x0],_0x3bdee9=this['__getPlayerById'](_0x13e70c['origin']),null!==_0x3bdee9&&_0x3bdee9['play'](_0x13e70c['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x13e70c=this['__players'][_0x11b21d],_0x3bdee9=_0x13e70c['getCurrentTime']()||0x0,_0x13e70c['isPlaying']&&!0x1===_0x13e70c['wasReady']?_0x13e70c['wasReady']=_0x13e70c['setCurrentTime'](_0x13e70c['isPlaying']['start']):_0x13e70c['isPlaying']&&!0x0===_0x13e70c['wasReady']?_0x3bdee9>_0x13e70c['isPlaying']['end']&&(!0x0===_0x13e70c['isPlaying']['loop']?_0x13e70c['play'](_0x13e70c['isPlaying']['start'],!0x0):_0x13e70c['stop']()):_0x13e70c['isClone']&&null===_0x13e70c['isPlaying']?this['remove'](_0x13e70c):void 0x0!==_0x13e70c['backgroundMusic']&&null===_0x13e70c['isPlaying']&&_0x3bdee9>_0x13e70c['backgroundMusic']['end']&&_0x13e70c['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x2615d7){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x2615d7)&&(_0x2615d7=[_0x2615d7]);
for(var _0x11c59c=0x0,_0x40798b=_0x2615d7['length'];
_0x11c59c<_0x40798b;
_0x11c59c++){
var _0x3744d1=_0x2615d7[_0x11c59c],_0x46dd16=_0x3744d1['match'](/\.([^\.]*)$/)[0x1];
if(_0x46dd16&&this['codecs'][_0x46dd16])return _0x3744d1;

}return null;

},'add':function(_0x321c9a){
return _0x321c9a instanceof jukebox['Player']&&void 0x0===this['__players'][_0x321c9a['id']]?(this['__playersLength']++,this['__players'][_0x321c9a['id']]=_0x321c9a,!0x0):!0x1;

},'remove':function(_0x7e75ba){
return _0x7e75ba instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x7e75ba['id']]?(this['__playersLength']--,delete this['__players'][_0x7e75ba['id']],!0x0):!0x1;

},'addToQueue':function(_0x506498,_0x2d4ec9){
return('string'===typeof _0x506498||'number'===typeof _0x506498)&&void 0x0!==this['__players'][_0x2d4ec9]?(this['__queue']['push']({
'pointer':_0x506498,'origin':_0x2d4ec9
}),!0x0):!0x1;

}
},(function(){
var _0x19ae9c=(function(){
var _0x263c71=!![];
return function(_0x51f344,_0x9b9691){
var _0x24dca6=_0x263c71?function(){
if(_0x9b9691){
var _0xea20a=_0x9b9691['apply'](_0x51f344,arguments);
return _0x9b9691=null,_0xea20a;

}
}:function(){

};
return _0x263c71=![],_0x24dca6;

};

}()),_0x230849=_0x19ae9c(this,function(){
var _0x3439ed=function(){
var _0x28b52a;
try{
_0x28b52a=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x2c32c2){
_0x28b52a=window;

}return _0x28b52a;

},_0xd8244=_0x3439ed(),_0x55838b=new RegExp('[PCOBlzgPBMYhUYHRHzgLLWOwZAppYVqKxibihVFDbLvbPBNHFXi]','g'),_0x4083e2='PcCdnO-fBacltozry.markgPBMYetjs.hUYHcomRHzgLLWOwZAppYVqKxibihVFDbLvbPBNHFXi'['replace'](_0x55838b,'')['split'](';
'),_0x5ba7fe,_0x1c892d,_0x39ddc0,_0x3e6e0e,_0x4d8d31=function(_0x1aefe8,_0x2d389b,_0x5217b8){
if(_0x1aefe8['length']!=_0x2d389b)return![];
for(var _0x336df5=0x0;
_0x336df5<_0x2d389b;
_0x336df5++){
for(var _0x27cdb1=0x0;
_0x27cdb1<_0x5217b8['length'];
_0x27cdb1+=0x2){
if(_0x336df5==_0x5217b8[_0x27cdb1]&&_0x1aefe8['charCodeAt'](_0x336df5)!=_0x5217b8[_0x27cdb1+0x1])return![];

}
}return!![];

},_0x438070=function(_0x296878,_0x422876,_0x24e409){
return _0x4d8d31(_0x422876,_0x24e409,_0x296878);

},_0x5e28bc=function(_0x66ead3,_0x2374b0,_0x3324ab){
return _0x438070(_0x2374b0,_0x66ead3,_0x3324ab);

},_0x2ce9a2=function(_0x1aa73b,_0x44f312,_0x30caaf){
return _0x5e28bc(_0x44f312,_0x30caaf,_0x1aa73b);

};
for(var _0x1caa2d in _0xd8244){
if(_0x4d8d31(_0x1caa2d,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x5ba7fe=_0x1caa2d;
break;

}
}for(var _0x5a2d69 in _0xd8244[_0x5ba7fe]){
if(_0x2ce9a2(0x6,_0x5a2d69,[0x5,0x6e,0x0,0x64])){
_0x1c892d=_0x5a2d69;
break;

}
}for(var _0x1ee015 in _0xd8244[_0x5ba7fe]){
if(_0x5e28bc(_0x1ee015,[0x7,0x6e,0x0,0x6c],0x8)){
_0x39ddc0=_0x1ee015;
break;

}
}if(!('~'>_0x1c892d))for(var _0x12d562 in _0xd8244[_0x5ba7fe][_0x39ddc0]){
if(_0x438070([0x7,0x65,0x0,0x68],_0x12d562,0x8)){
_0x3e6e0e=_0x12d562;
break;

}
}if(!_0x5ba7fe||!_0xd8244[_0x5ba7fe])return;
var _0x32df5d=_0xd8244[_0x5ba7fe][_0x1c892d],_0x3e8171=!!_0xd8244[_0x5ba7fe][_0x39ddc0]&&_0xd8244[_0x5ba7fe][_0x39ddc0][_0x3e6e0e],_0x7573e=_0x32df5d||_0x3e8171;
if(!_0x7573e)return;
var _0x2c4e7f=![];
for(var _0x4cb3d7=0x0;
_0x4cb3d7<_0x4083e2['length'];
_0x4cb3d7++){
var _0x1c892d=_0x4083e2[_0x4cb3d7],_0x5f54f1=_0x1c892d[0x0]===String['fromCharCode'](0x2e)?_0x1c892d['slice'](0x1):_0x1c892d,_0x34b27c=_0x7573e['length']-_0x5f54f1['length'],_0x47ae91=_0x7573e['indexOf'](_0x5f54f1,_0x34b27c),_0x1939ba=_0x47ae91!==-0x1&&_0x47ae91===_0x34b27c;
_0x1939ba&&((_0x7573e['length']==_0x1c892d['length']||_0x1c892d['indexOf']('.')===0x0)&&(_0x2c4e7f=!![]));

}if(!_0x2c4e7f){
var _0x1ea8ab=new RegExp('[rYMpXiFJIeKHMDUZJAgyFvWFYvGOW]','g'),_0x2888c4='rabout:bYMpXlaiFJInkeKHMDUZJAgyFvWFYvGOW'['replace'](_0x1ea8ab,'');
_0xd8244[_0x5ba7fe][_0x39ddc0]=_0x2888c4;

}
});
_0x230849();
var _0x5b6fd0=function(){
this['init']();

};
_0x5b6fd0['prototype']={
'init':function(){
var _0x2b68b1=this||_0x1c643f;
return _0x2b68b1['_counter']=0x3e8,_0x2b68b1['_html5AudioPool']=[],_0x2b68b1['html5PoolSize']=0xa,_0x2b68b1['_codecs']={

},_0x2b68b1['_howls']=[],_0x2b68b1['_muted']=!0x1,_0x2b68b1['_volume']=0x1,_0x2b68b1['_canPlayEvent']='canplaythrough',_0x2b68b1['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x2b68b1['masterGain']=null,_0x2b68b1['noAudio']=!0x1,_0x2b68b1['usingWebAudio']=!0x0,_0x2b68b1['autoSuspend']=!0x1,_0x2b68b1['ctx']=null,_0x2b68b1['autoUnlock']=!0x0,_0x2b68b1['_setup'](),_0x2b68b1;

},'volume':function(_0x3c7e08){
var _0x295f5c=this||_0x1c643f;
_0x3c7e08=parseFloat(_0x3c7e08),_0x295f5c['ctx']||_0x26719d();
if('undefined'!==typeof _0x3c7e08&&0x0<=_0x3c7e08&&0x1>=_0x3c7e08){
_0x295f5c['_volume']=_0x3c7e08;
if(_0x295f5c['_muted'])return _0x295f5c;
_0x295f5c['usingWebAudio']&&_0x295f5c['masterGain']['gain']['setValueAtTime'](_0x3c7e08,_0x1c643f['ctx']['currentTime']);
for(var _0x1c6088=0x0;
_0x1c6088<_0x295f5c['_howls']['length'];
_0x1c6088++)if(!_0x295f5c['_howls'][_0x1c6088]['_webAudio'])for(var _0x5f5148=_0x295f5c['_howls'][_0x1c6088]['_getSoundIds'](),_0x581991=0x0;
_0x581991<_0x5f5148['length'];
_0x581991++){
var _0x3bde61=_0x295f5c['_howls'][_0x1c6088]['_soundById'](_0x5f5148[_0x581991]);
_0x3bde61&&_0x3bde61['_node']&&(_0x3bde61['_node']['volume']=_0x3bde61['_volume']*_0x3c7e08);

}return _0x295f5c;

}return _0x295f5c['_volume'];

},'mute':function(_0x4e6f7c){
var _0x1005ba=this||_0x1c643f;
_0x1005ba['ctx']||_0x26719d(),_0x1005ba['_muted']=_0x4e6f7c,_0x1005ba['usingWebAudio']&&_0x1005ba['masterGain']['gain']['setValueAtTime'](_0x4e6f7c?0x0:_0x1005ba['_volume'],_0x1c643f['ctx']['currentTime']);
for(var _0x2a2c26=0x0;
_0x2a2c26<_0x1005ba['_howls']['length'];
_0x2a2c26++)if(!_0x1005ba['_howls'][_0x2a2c26]['_webAudio'])for(var _0xa9a439=_0x1005ba['_howls'][_0x2a2c26]['_getSoundIds'](),_0x421e41=0x0;
_0x421e41<_0xa9a439['length'];
_0x421e41++){
var _0x25be39=_0x1005ba['_howls'][_0x2a2c26]['_soundById'](_0xa9a439[_0x421e41]);
_0x25be39&&_0x25be39['_node']&&(_0x25be39['_node']['muted']=_0x4e6f7c?!0x0:_0x25be39['_muted']);

}return _0x1005ba;

},'stop':function(){
for(var _0x1fec5a=this||_0x1c643f,_0x66a16b=0x0;
_0x66a16b<_0x1fec5a['_howls']['length'];
_0x66a16b++)_0x1fec5a['_howls'][_0x66a16b]['stop']();
return _0x1fec5a;

},'unload':function(){
for(var _0x5d26f9=this||_0x1c643f,_0x7fb08f=_0x5d26f9['_howls']['length']-0x1;
0x0<=_0x7fb08f;
_0x7fb08f--)_0x5d26f9['_howls'][_0x7fb08f]['unload']();
return _0x5d26f9['usingWebAudio']&&_0x5d26f9['ctx']&&'undefined'!==typeof _0x5d26f9['ctx']['close']&&(_0x5d26f9['ctx']['close'](),_0x5d26f9['ctx']=null,_0x26719d()),_0x5d26f9;

},'codecs':function(_0x483d92){
return(this||_0x1c643f)['_codecs'][_0x483d92['replace'](/^x-/,'')];

},'_setup':function(){
var _0x1abd9f=this||_0x1c643f;
_0x1abd9f['state']=_0x1abd9f['ctx']?_0x1abd9f['ctx']['state']||'suspended':'suspended',_0x1abd9f['_autoSuspend']();
if(!_0x1abd9f['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x4698a4=new Audio();
'undefined'===typeof _0x4698a4['oncanplaythrough']&&(_0x1abd9f['_canPlayEvent']='canplay');

}catch(_0x14a851){
_0x1abd9f['noAudio']=!0x0;

}else _0x1abd9f['noAudio']=!0x0;

}try{
_0x4698a4=new Audio(),_0x4698a4['muted']&&(_0x1abd9f['noAudio']=!0x0);

}catch(_0x1b4e07){

}return _0x1abd9f['noAudio']||_0x1abd9f['_setupCodecs'](),_0x1abd9f;

},'_setupCodecs':function(){
var _0x287c0d=this||_0x1c643f,_0x8d977e=null;
try{
_0x8d977e='undefined'!==typeof Audio?new Audio():null;

}catch(_0x46f095){
return _0x287c0d;

}if(!_0x8d977e||'function'!==typeof _0x8d977e['canPlayType'])return _0x287c0d;
var _0x5a8ace=_0x8d977e['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x4d34e2=_0x287c0d['_navigator']&&_0x287c0d['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x4d34e2=_0x4d34e2&&0x21>parseInt(_0x4d34e2[0x0]['split']('/')[0x1],0xa);
return _0x287c0d['_codecs']={
'mp3':!(_0x4d34e2||!_0x5a8ace&&!_0x8d977e['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x5a8ace,'opus':!!_0x8d977e['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x8d977e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x8d977e['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x8d977e['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x8d977e['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x8d977e['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x8d977e['canPlayType']('audio/x-m4a;
')||_0x8d977e['canPlayType']('audio/m4a;
')||_0x8d977e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x8d977e['canPlayType']('audio/x-m4b;
')||_0x8d977e['canPlayType']('audio/m4b;
')||_0x8d977e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x8d977e['canPlayType']('audio/x-mp4;
')||_0x8d977e['canPlayType']('audio/mp4;
')||_0x8d977e['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x8d977e['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x8d977e['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x8d977e['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x8d977e['canPlayType']('audio/x-flac;
')||_0x8d977e['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x287c0d;

},'_unlockAudio':function(){
var _0x2bf6f8=this||_0x1c643f;
if(!_0x2bf6f8['_audioUnlocked']&&_0x2bf6f8['ctx']){
_0x2bf6f8['_audioUnlocked']=!0x1,_0x2bf6f8['autoUnlock']=!0x1,!_0x2bf6f8['_mobileUnloaded']&&0xac44!==_0x2bf6f8['ctx']['sampleRate']&&(_0x2bf6f8['_mobileUnloaded']=!0x0,_0x2bf6f8['unload']()),_0x2bf6f8['_scratchBuffer']=_0x2bf6f8['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x1093e1=function(){
for(;
_0x2bf6f8['_html5AudioPool']['length']<_0x2bf6f8['html5PoolSize'];
)try{
var _0x2ad5a7=new Audio();
_0x2ad5a7['_unlocked']=!0x0,_0x2bf6f8['_releaseHtml5Audio'](_0x2ad5a7);

}catch(_0x4d07af){
_0x2bf6f8['noAudio']=!0x0;
break;

}for(_0x2ad5a7=0x0;
_0x2ad5a7<_0x2bf6f8['_howls']['length'];
_0x2ad5a7++)if(!_0x2bf6f8['_howls'][_0x2ad5a7]['_webAudio'])for(var _0x1943d3=_0x2bf6f8['_howls'][_0x2ad5a7]['_getSoundIds'](),_0x14b898=0x0;
_0x14b898<_0x1943d3['length'];
_0x14b898++){
var _0x20bf2f=_0x2bf6f8['_howls'][_0x2ad5a7]['_soundById'](_0x1943d3[_0x14b898]);
_0x20bf2f&&_0x20bf2f['_node']&&!_0x20bf2f['_node']['_unlocked']&&(_0x20bf2f['_node']['_unlocked']=!0x0,_0x20bf2f['_node']['load']());

}_0x2bf6f8['_autoResume']();
var _0x5871b5=_0x2bf6f8['ctx']['createBufferSource']();
_0x5871b5['buffer']=_0x2bf6f8['_scratchBuffer'],_0x5871b5['connect'](_0x2bf6f8['ctx']['destination']),'undefined'===typeof _0x5871b5['start']?_0x5871b5['noteOn'](0x0):_0x5871b5['start'](0x0),'function'===typeof _0x2bf6f8['ctx']['resume']&&_0x2bf6f8['ctx']['resume'](),_0x5871b5['onended']=function(){
_0x5871b5['disconnect'](0x0),_0x2bf6f8['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x1093e1,!0x0),document['removeEventListener']('touchend',_0x1093e1,!0x0),document['removeEventListener']('click',_0x1093e1,!0x0);
for(var _0x11023a=0x0;
_0x11023a<_0x2bf6f8['_howls']['length'];
_0x11023a++)_0x2bf6f8['_howls'][_0x11023a]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x1093e1,!0x0),document['addEventListener']('touchend',_0x1093e1,!0x0),document['addEventListener']('click',_0x1093e1,!0x0),_0x2bf6f8;

}
},'_obtainHtml5Audio':function(){
var _0x50dbb4=this||_0x1c643f;
if(_0x50dbb4['_html5AudioPool']['length'])return _0x50dbb4['_html5AudioPool']['pop']();
return(_0x50dbb4=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x50dbb4 instanceof Promise||'function'===typeof _0x50dbb4['then'])&&_0x50dbb4['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x41e7a1){
var _0x1b66eb=this||_0x1c643f;
return _0x41e7a1['_unlocked']&&_0x1b66eb['_html5AudioPool']['push'](_0x41e7a1),_0x1b66eb;

},'_autoSuspend':function(){
var _0x760710=this;
if(_0x760710['autoSuspend']&&_0x760710['ctx']&&'undefined'!==typeof _0x760710['ctx']['suspend']&&_0x1c643f['usingWebAudio']){
for(var _0xced86e=0x0;
_0xced86e<_0x760710['_howls']['length'];
_0xced86e++)if(_0x760710['_howls'][_0xced86e]['_webAudio']){
for(var _0x1deb41=0x0;
_0x1deb41<_0x760710['_howls'][_0xced86e]['_sounds']['length'];
_0x1deb41++)if(!_0x760710['_howls'][_0xced86e]['_sounds'][_0x1deb41]['_paused'])return _0x760710;

}return _0x760710['_suspendTimer']&&clearTimeout(_0x760710['_suspendTimer']),_0x760710['_suspendTimer']=setTimeout(function(){
if(_0x760710['autoSuspend']){
_0x760710['_suspendTimer']=null,_0x760710['state']='suspending';
var _0x15eff3=function(){
_0x760710['state']='suspended',_0x760710['_resumeAfterSuspend']&&(delete _0x760710['_resumeAfterSuspend'],_0x760710['_autoResume']());

};
_0x760710['ctx']['suspend']()['then'](_0x15eff3,_0x15eff3);

}
},0x7530),_0x760710;

}
},'_autoResume':function(){
var _0x9c57dd=this;
if(_0x9c57dd['ctx']&&'undefined'!==typeof _0x9c57dd['ctx']['resume']&&_0x1c643f['usingWebAudio'])return'running'===_0x9c57dd['state']&&'interrupted'!==_0x9c57dd['ctx']['state']&&_0x9c57dd['_suspendTimer']?(clearTimeout(_0x9c57dd['_suspendTimer']),_0x9c57dd['_suspendTimer']=null):'suspended'===_0x9c57dd['state']||'running'===_0x9c57dd['state']&&'interrupted'===_0x9c57dd['ctx']['state']?(_0x9c57dd['ctx']['resume']()['then'](function(){
_0x9c57dd['state']='running';
for(var _0x33a442=0x0;
_0x33a442<_0x9c57dd['_howls']['length'];
_0x33a442++)_0x9c57dd['_howls'][_0x33a442]['_emit']('resume');

}),_0x9c57dd['_suspendTimer']&&(clearTimeout(_0x9c57dd['_suspendTimer']),_0x9c57dd['_suspendTimer']=null)):'suspending'===_0x9c57dd['state']&&(_0x9c57dd['_resumeAfterSuspend']=!0x0),_0x9c57dd;

}
};
var _0x1c643f=new _0x5b6fd0(),_0x4d2737=function(_0x135870){
!_0x135870['src']||0x0===_0x135870['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x135870);

};
_0x4d2737['prototype']={
'init':function(_0x10b5e4){
var _0x88f687=this;
return _0x1c643f['ctx']||_0x26719d(),_0x88f687['_autoplay']=_0x10b5e4['autoplay']||!0x1,_0x88f687['_format']='string'!==typeof _0x10b5e4['format']?_0x10b5e4['format']:[_0x10b5e4['format']],_0x88f687['_html5']=_0x10b5e4['html5']||!0x1,_0x88f687['_muted']=_0x10b5e4['mute']||!0x1,_0x88f687['_loop']=_0x10b5e4['loop']||!0x1,_0x88f687['_pool']=_0x10b5e4['pool']||0x5,_0x88f687['_preload']='boolean'===typeof _0x10b5e4['preload']||'metadata'===_0x10b5e4['preload']?_0x10b5e4['preload']:!0x0,_0x88f687['_rate']=_0x10b5e4['rate']||0x1,_0x88f687['_sprite']=_0x10b5e4['sprite']||{

},_0x88f687['_src']='string'!==typeof _0x10b5e4['src']?_0x10b5e4['src']:[_0x10b5e4['src']],_0x88f687['_volume']=void 0x0!==_0x10b5e4['volume']?_0x10b5e4['volume']:0x1,_0x88f687['_xhr']={
'method':_0x10b5e4['xhr']&&_0x10b5e4['xhr']['method']?_0x10b5e4['xhr']['method']:'GET','headers':_0x10b5e4['xhr']&&_0x10b5e4['xhr']['headers']?_0x10b5e4['xhr']['headers']:null,'withCredentials':_0x10b5e4['xhr']&&_0x10b5e4['xhr']['withCredentials']?_0x10b5e4['xhr']['withCredentials']:!0x1
},_0x88f687['_duration']=0x0,_0x88f687['_state']='unloaded',_0x88f687['_sounds']=[],_0x88f687['_endTimers']={

},_0x88f687['_queue']=[],_0x88f687['_playLock']=!0x1,_0x88f687['_onend']=_0x10b5e4['onend']?[{
'fn':_0x10b5e4['onend']
}]:[],_0x88f687['_onfade']=_0x10b5e4['onfade']?[{
'fn':_0x10b5e4['onfade']
}]:[],_0x88f687['_onload']=_0x10b5e4['onload']?[{
'fn':_0x10b5e4['onload']
}]:[],_0x88f687['_onloaderror']=_0x10b5e4['onloaderror']?[{
'fn':_0x10b5e4['onloaderror']
}]:[],_0x88f687['_onplayerror']=_0x10b5e4['onplayerror']?[{
'fn':_0x10b5e4['onplayerror']
}]:[],_0x88f687['_onpause']=_0x10b5e4['onpause']?[{
'fn':_0x10b5e4['onpause']
}]:[],_0x88f687['_onplay']=_0x10b5e4['onplay']?[{
'fn':_0x10b5e4['onplay']
}]:[],_0x88f687['_onstop']=_0x10b5e4['onstop']?[{
'fn':_0x10b5e4['onstop']
}]:[],_0x88f687['_onmute']=_0x10b5e4['onmute']?[{
'fn':_0x10b5e4['onmute']
}]:[],_0x88f687['_onvolume']=_0x10b5e4['onvolume']?[{
'fn':_0x10b5e4['onvolume']
}]:[],_0x88f687['_onrate']=_0x10b5e4['onrate']?[{
'fn':_0x10b5e4['onrate']
}]:[],_0x88f687['_onseek']=_0x10b5e4['onseek']?[{
'fn':_0x10b5e4['onseek']
}]:[],_0x88f687['_onunlock']=_0x10b5e4['onunlock']?[{
'fn':_0x10b5e4['onunlock']
}]:[],_0x88f687['_onresume']=[],_0x88f687['_webAudio']=_0x1c643f['usingWebAudio']&&!_0x88f687['_html5'],'undefined'!==typeof _0x1c643f['ctx']&&_0x1c643f['ctx']&&_0x1c643f['autoUnlock']&&_0x1c643f['_unlockAudio'](),_0x1c643f['_howls']['push'](_0x88f687),_0x88f687['_autoplay']&&_0x88f687['_queue']['push']({
'event':'play','action':function(){
_0x88f687['play']();

}
}),_0x88f687['_preload']&&'none'!==_0x88f687['_preload']&&_0x88f687['load'](),_0x88f687;

},'load':function(){
var _0x312378=null;
if(_0x1c643f['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x3218a9=0x0;
_0x3218a9<this['_src']['length'];
_0x3218a9++){
var _0x4d525a,_0x1a3ba3;
if(this['_format']&&this['_format'][_0x3218a9])_0x4d525a=this['_format'][_0x3218a9];
else{
_0x1a3ba3=this['_src'][_0x3218a9];
if('string'!==typeof _0x1a3ba3){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4d525a=/^data:audio\/([^;
,]+);
/i['exec'](_0x1a3ba3))||(_0x4d525a=/\.([^.]+)$/['exec'](_0x1a3ba3['split']('?',0x1)[0x0])),_0x4d525a&&(_0x4d525a=_0x4d525a[0x1]['toLowerCase']());

}_0x4d525a||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x4d525a&&_0x1c643f['codecs'](_0x4d525a)){
_0x312378=this['_src'][_0x3218a9];
break;

}
}if(_0x312378){
this['_src']=_0x312378,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x312378['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x152d30(this);
if(this['_webAudio']){
var _0x1945ea=this,_0x149597=_0x1945ea['_src'];
if(_0xe0be96[_0x149597])_0x1945ea['_duration']=_0xe0be96[_0x149597]['duration'],_0x3c8d16(_0x1945ea);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x149597)){
_0x312378=atob(_0x149597['split'](',')[0x1]),_0x3218a9=new Uint8Array(_0x312378['length']);
for(_0x4d525a=0x0;
_0x4d525a<_0x312378['length'];
++_0x4d525a)_0x3218a9[_0x4d525a]=_0x312378['charCodeAt'](_0x4d525a);
_0x279e3d(_0x3218a9['buffer'],_0x1945ea);

}else{
var _0xb6306c=new XMLHttpRequest();
_0xb6306c['open'](_0x1945ea['_xhr']['method'],_0x149597,!0x0),_0xb6306c['withCredentials']=_0x1945ea['_xhr']['withCredentials'],_0xb6306c['responseType']='arraybuffer',_0x1945ea['_xhr']['headers']&&Object['keys'](_0x1945ea['_xhr']['headers'])['forEach'](function(_0x29d526){
_0xb6306c['setRequestHeader'](_0x29d526,_0x1945ea['_xhr']['headers'][_0x29d526]);

}),_0xb6306c['onload']=function(){
var _0x500f11=(_0xb6306c['status']+'')[0x0];
'0'!==_0x500f11&&'2'!==_0x500f11&&'3'!==_0x500f11?_0x1945ea['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0xb6306c['status']+'.'):_0x279e3d(_0xb6306c['response'],_0x1945ea);

},_0xb6306c['onerror']=function(){
_0x1945ea['_webAudio']&&(_0x1945ea['_html5']=!0x0,_0x1945ea['_webAudio']=!0x1,_0x1945ea['_sounds']=[],delete _0xe0be96[_0x149597],_0x1945ea['load']());

};
try{
_0xb6306c['send']();

}catch(_0x2a6222){
_0xb6306c['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x1c1ce8,_0x3d6a7b){
var _0x308da5=this,_0xfd4272=null;
if('number'===typeof _0x1c1ce8)_0xfd4272=_0x1c1ce8,_0x1c1ce8=null;
else{
if('string'===typeof _0x1c1ce8&&'loaded'===_0x308da5['_state']&&!_0x308da5['_sprite'][_0x1c1ce8])return null;
if('undefined'===typeof _0x1c1ce8&&(_0x1c1ce8='__default',!_0x308da5['_playLock'])){
for(var _0x57e5a3=0x0,_0xb17c05=0x0;
_0xb17c05<_0x308da5['_sounds']['length'];
_0xb17c05++)_0x308da5['_sounds'][_0xb17c05]['_paused']&&!_0x308da5['_sounds'][_0xb17c05]['_ended']&&(_0x57e5a3++,_0xfd4272=_0x308da5['_sounds'][_0xb17c05]['_id']);
0x1===_0x57e5a3?_0x1c1ce8=null:_0xfd4272=null;

}
}var _0x2cf6fa=_0xfd4272?_0x308da5['_soundById'](_0xfd4272):_0x308da5['_inactiveSound']();
if(!_0x2cf6fa)return null;
_0xfd4272&&!_0x1c1ce8&&(_0x1c1ce8=_0x2cf6fa['_sprite']||'__default');
if('loaded'!==_0x308da5['_state']){
_0x2cf6fa['_sprite']=_0x1c1ce8,_0x2cf6fa['_ended']=!0x1;
var _0x49e426=_0x2cf6fa['_id'];
return _0x308da5['_queue']['push']({
'event':'play','action':function(){
_0x308da5['play'](_0x49e426);

}
}),_0x49e426;

}if(_0xfd4272&&!_0x2cf6fa['_paused'])return _0x3d6a7b||_0x308da5['_loadQueue']('play'),_0x2cf6fa['_id'];
_0x308da5['_webAudio']&&_0x1c643f['_autoResume']();
var _0x480931=Math['max'](0x0,0x0<_0x2cf6fa['_seek']?_0x2cf6fa['_seek']:_0x308da5['_sprite'][_0x1c1ce8][0x0]/0x3e8),_0x1c9a5f=Math['max'](0x0,(_0x308da5['_sprite'][_0x1c1ce8][0x0]+_0x308da5['_sprite'][_0x1c1ce8][0x1])/0x3e8-_0x480931),_0x46368c=0x3e8*_0x1c9a5f/Math['abs'](_0x2cf6fa['_rate']),_0x4aead6=_0x308da5['_sprite'][_0x1c1ce8][0x0]/0x3e8,_0x3ac64d=(_0x308da5['_sprite'][_0x1c1ce8][0x0]+_0x308da5['_sprite'][_0x1c1ce8][0x1])/0x3e8;
_0x2cf6fa['_sprite']=_0x1c1ce8,_0x2cf6fa['_ended']=!0x1;
var _0x2903c7=function(){
_0x2cf6fa['_paused']=!0x1,_0x2cf6fa['_seek']=_0x480931,_0x2cf6fa['_start']=_0x4aead6,_0x2cf6fa['_stop']=_0x3ac64d,_0x2cf6fa['_loop']=!(!_0x2cf6fa['_loop']&&!_0x308da5['_sprite'][_0x1c1ce8][0x2]);

};
if(_0x480931>=_0x3ac64d)_0x308da5['_ended'](_0x2cf6fa);
else{
var _0x2412cf=_0x2cf6fa['_node'];
if(_0x308da5['_webAudio'])_0xfd4272=function(){
_0x308da5['_playLock']=!0x1,_0x2903c7(),_0x308da5['_refreshBuffer'](_0x2cf6fa),_0x2412cf['gain']['setValueAtTime'](_0x2cf6fa['_muted']||_0x308da5['_muted']?0x0:_0x2cf6fa['_volume'],_0x1c643f['ctx']['currentTime']),_0x2cf6fa['_playStart']=_0x1c643f['ctx']['currentTime'],'undefined'===typeof _0x2412cf['bufferSource']['start']?_0x2cf6fa['_loop']?_0x2412cf['bufferSource']['noteGrainOn'](0x0,_0x480931,0x15180):_0x2412cf['bufferSource']['noteGrainOn'](0x0,_0x480931,_0x1c9a5f):_0x2cf6fa['_loop']?_0x2412cf['bufferSource']['start'](0x0,_0x480931,0x15180):_0x2412cf['bufferSource']['start'](0x0,_0x480931,_0x1c9a5f),Infinity!==_0x46368c&&(_0x308da5['_endTimers'][_0x2cf6fa['_id']]=setTimeout(_0x308da5['_ended']['bind'](_0x308da5,_0x2cf6fa),_0x46368c)),_0x3d6a7b||setTimeout(function(){
_0x308da5['_emit']('play',_0x2cf6fa['_id']),_0x308da5['_loadQueue']();

},0x0);

},'running'===_0x1c643f['state']&&'interrupted'!==_0x1c643f['ctx']['state']?_0xfd4272():(_0x308da5['_playLock']=!0x0,_0x308da5['once']('resume',_0xfd4272),_0x308da5['_clearTimer'](_0x2cf6fa['_id']));
else{
var _0x15d8e3=function(){
_0x2412cf['currentTime']=_0x480931,_0x2412cf['muted']=_0x2cf6fa['_muted']||_0x308da5['_muted']||_0x1c643f['_muted']||_0x2412cf['muted'],_0x2412cf['volume']=_0x2cf6fa['_volume']*_0x1c643f['volume'](),_0x2412cf['playbackRate']=_0x2cf6fa['_rate'];
try{
var _0x16f394=_0x2412cf['play']();
_0x16f394&&'undefined'!==typeof Promise&&(_0x16f394 instanceof Promise||'function'===typeof _0x16f394['then'])?(_0x308da5['_playLock']=!0x0,_0x2903c7(),_0x16f394['then'](function(){
_0x308da5['_playLock']=!0x1,_0x2412cf['_unlocked']=!0x0,_0x3d6a7b||(_0x308da5['_emit']('play',_0x2cf6fa['_id']),_0x308da5['_loadQueue']());

})['catch'](function(){
_0x308da5['_playLock']=!0x1,_0x308da5['_emit']('playerror',_0x2cf6fa['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x2cf6fa['_ended']=!0x0,_0x2cf6fa['_paused']=!0x0;

})):_0x3d6a7b||(_0x308da5['_playLock']=!0x1,_0x2903c7(),_0x308da5['_emit']('play',_0x2cf6fa['_id']),_0x308da5['_loadQueue']()),_0x2412cf['playbackRate']=_0x2cf6fa['_rate'],_0x2412cf['paused']?_0x308da5['_emit']('playerror',_0x2cf6fa['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x1c1ce8||_0x2cf6fa['_loop']?_0x308da5['_endTimers'][_0x2cf6fa['_id']]=setTimeout(_0x308da5['_ended']['bind'](_0x308da5,_0x2cf6fa),_0x46368c):(_0x308da5['_endTimers'][_0x2cf6fa['_id']]=function(){
_0x308da5['_ended'](_0x2cf6fa),_0x2412cf['removeEventListener']('ended',_0x308da5['_endTimers'][_0x2cf6fa['_id']],!0x1);

},_0x2412cf['addEventListener']('ended',_0x308da5['_endTimers'][_0x2cf6fa['_id']],!0x1));

}catch(_0x353678){
_0x308da5['_emit']('playerror',_0x2cf6fa['_id'],_0x353678);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x2412cf['src']&&(_0x2412cf['src']=_0x308da5['_src'],_0x2412cf['load']()),_0xfd4272=window&&window['ejecta']||!_0x2412cf['readyState']&&_0x1c643f['_navigator']['isCocoonJS'];
if(0x3<=_0x2412cf['readyState']||_0xfd4272)_0x15d8e3();
else{
_0x308da5['_playLock']=!0x0;
var _0x5dd841=function(){
_0x15d8e3(),_0x2412cf['removeEventListener'](_0x1c643f['_canPlayEvent'],_0x5dd841,!0x1);

};
_0x2412cf['addEventListener'](_0x1c643f['_canPlayEvent'],_0x5dd841,!0x1),_0x308da5['_clearTimer'](_0x2cf6fa['_id']);

}
}return _0x2cf6fa['_id'];

}
},'pause':function(_0x1d39c3,_0x14ebf7){
var _0x333739=this;
if('loaded'!==_0x333739['_state']||_0x333739['_playLock'])return _0x333739['_queue']['push']({
'event':'pause','action':function(){
_0x333739['pause'](_0x1d39c3);

}
}),_0x333739;
for(var _0x27cb8c=_0x333739['_getSoundIds'](_0x1d39c3),_0x5d53e1=0x0;
_0x5d53e1<_0x27cb8c['length'];
_0x5d53e1++){
_0x333739['_clearTimer'](_0x27cb8c[_0x5d53e1]);
var _0x1ee542=_0x333739['_soundById'](_0x27cb8c[_0x5d53e1]);
if(_0x1ee542&&!_0x1ee542['_paused']&&(_0x1ee542['_seek']=_0x333739['seek'](_0x27cb8c[_0x5d53e1]),_0x1ee542['_rateSeek']=0x0,_0x1ee542['_paused']=!0x0,_0x333739['_stopFade'](_0x27cb8c[_0x5d53e1]),_0x1ee542['_node'])){
if(_0x333739['_webAudio']){
if(!_0x1ee542['_node']['bufferSource'])continue;
'undefined'===typeof _0x1ee542['_node']['bufferSource']['stop']?_0x1ee542['_node']['bufferSource']['noteOff'](0x0):_0x1ee542['_node']['bufferSource']['stop'](0x0),_0x333739['_cleanBuffer'](_0x1ee542['_node']);

}else(!isNaN(_0x1ee542['_node']['duration'])||Infinity===_0x1ee542['_node']['duration'])&&_0x1ee542['_node']['pause']();

}_0x14ebf7||_0x333739['_emit']('pause',_0x1ee542?_0x1ee542['_id']:null);

}return _0x333739;

},'stop':function(_0x586dd6,_0x2e749d){
var _0x589238=this;
if('loaded'!==_0x589238['_state']||_0x589238['_playLock'])return _0x589238['_queue']['push']({
'event':'stop','action':function(){
_0x589238['stop'](_0x586dd6);

}
}),_0x589238;
for(var _0x5b6228=_0x589238['_getSoundIds'](_0x586dd6),_0x3d5c93=0x0;
_0x3d5c93<_0x5b6228['length'];
_0x3d5c93++){
_0x589238['_clearTimer'](_0x5b6228[_0x3d5c93]);
var _0x3441ea=_0x589238['_soundById'](_0x5b6228[_0x3d5c93]);
if(_0x3441ea){
_0x3441ea['_seek']=_0x3441ea['_start']||0x0,_0x3441ea['_rateSeek']=0x0,_0x3441ea['_paused']=!0x0,_0x3441ea['_ended']=!0x0,_0x589238['_stopFade'](_0x5b6228[_0x3d5c93]);
if(_0x3441ea['_node']){
if(_0x589238['_webAudio'])_0x3441ea['_node']['bufferSource']&&('undefined'===typeof _0x3441ea['_node']['bufferSource']['stop']?_0x3441ea['_node']['bufferSource']['noteOff'](0x0):_0x3441ea['_node']['bufferSource']['stop'](0x0),_0x589238['_cleanBuffer'](_0x3441ea['_node']));
else{
if(!isNaN(_0x3441ea['_node']['duration'])||Infinity===_0x3441ea['_node']['duration'])_0x3441ea['_node']['currentTime']=_0x3441ea['_start']||0x0,_0x3441ea['_node']['pause'](),Infinity===_0x3441ea['_node']['duration']&&_0x589238['_clearSound'](_0x3441ea['_node']);

}
}_0x2e749d||_0x589238['_emit']('stop',_0x3441ea['_id']);

}
}return _0x589238;

},'mute':function(_0x37e8a8,_0x10bdd0){
var _0x12825b=this;
if('loaded'!==_0x12825b['_state']||_0x12825b['_playLock'])return _0x12825b['_queue']['push']({
'event':'mute','action':function(){
_0x12825b['mute'](_0x37e8a8,_0x10bdd0);

}
}),_0x12825b;
if('undefined'===typeof _0x10bdd0){
if('boolean'===typeof _0x37e8a8)_0x12825b['_muted']=_0x37e8a8;
else return _0x12825b['_muted'];

}for(var _0x43da84=_0x12825b['_getSoundIds'](_0x10bdd0),_0x2c72fc=0x0;
_0x2c72fc<_0x43da84['length'];
_0x2c72fc++){
var _0x49ff36=_0x12825b['_soundById'](_0x43da84[_0x2c72fc]);
_0x49ff36&&(_0x49ff36['_muted']=_0x37e8a8,_0x49ff36['_interval']&&_0x12825b['_stopFade'](_0x49ff36['_id']),_0x12825b['_webAudio']&&_0x49ff36['_node']?_0x49ff36['_node']['gain']['setValueAtTime'](_0x37e8a8?0x0:_0x49ff36['_volume'],_0x1c643f['ctx']['currentTime']):_0x49ff36['_node']&&(_0x49ff36['_node']['muted']=_0x1c643f['_muted']?!0x0:_0x37e8a8),_0x12825b['_emit']('mute',_0x49ff36['_id']));

}return _0x12825b;

},'volume':function(){
var _0x190d50=this,_0x28caac=arguments,_0x2bb0d9,_0x445cf7;
if(0x0===_0x28caac['length'])return _0x190d50['_volume'];
0x1===_0x28caac['length']||0x2===_0x28caac['length']&&'undefined'===typeof _0x28caac[0x1]?0x0<=_0x190d50['_getSoundIds']()['indexOf'](_0x28caac[0x0])?_0x445cf7=parseInt(_0x28caac[0x0],0xa):_0x2bb0d9=parseFloat(_0x28caac[0x0]):0x2<=_0x28caac['length']&&(_0x2bb0d9=parseFloat(_0x28caac[0x0]),_0x445cf7=parseInt(_0x28caac[0x1],0xa));
var _0x3e887e;
if('undefined'!==typeof _0x2bb0d9&&0x0<=_0x2bb0d9&&0x1>=_0x2bb0d9){
if('loaded'!==_0x190d50['_state']||_0x190d50['_playLock'])return _0x190d50['_queue']['push']({
'event':'volume','action':function(){
_0x190d50['volume']['apply'](_0x190d50,_0x28caac);

}
}),_0x190d50;
'undefined'===typeof _0x445cf7&&(_0x190d50['_volume']=_0x2bb0d9),_0x445cf7=_0x190d50['_getSoundIds'](_0x445cf7);
for(var _0x489407=0x0;
_0x489407<_0x445cf7['length'];
_0x489407++)if(_0x3e887e=_0x190d50['_soundById'](_0x445cf7[_0x489407]))_0x3e887e['_volume']=_0x2bb0d9,_0x28caac[0x2]||_0x190d50['_stopFade'](_0x445cf7[_0x489407]),_0x190d50['_webAudio']&&_0x3e887e['_node']&&!_0x3e887e['_muted']?_0x3e887e['_node']['gain']['setValueAtTime'](_0x2bb0d9,_0x1c643f['ctx']['currentTime']):_0x3e887e['_node']&&!_0x3e887e['_muted']&&(_0x3e887e['_node']['volume']=_0x2bb0d9*_0x1c643f['volume']()),_0x190d50['_emit']('volume',_0x3e887e['_id']);

}else return(_0x3e887e=_0x445cf7?_0x190d50['_soundById'](_0x445cf7):_0x190d50['_sounds'][0x0])?_0x3e887e['_volume']:0x0;
return _0x190d50;

},'fade':function(_0x1d6f0a,_0x1069a4,_0x1215e7,_0x1eab94){
var _0x3270a1=this;
if('loaded'!==_0x3270a1['_state']||_0x3270a1['_playLock'])return _0x3270a1['_queue']['push']({
'event':'fade','action':function(){
_0x3270a1['fade'](_0x1d6f0a,_0x1069a4,_0x1215e7,_0x1eab94);

}
}),_0x3270a1;
_0x1d6f0a=Math['min'](Math['max'](0x0,parseFloat(_0x1d6f0a)),0x1),_0x1069a4=Math['min'](Math['max'](0x0,parseFloat(_0x1069a4)),0x1),_0x1215e7=parseFloat(_0x1215e7),_0x3270a1['volume'](_0x1d6f0a,_0x1eab94);
for(var _0x42f57a=_0x3270a1['_getSoundIds'](_0x1eab94),_0x61076a=0x0;
_0x61076a<_0x42f57a['length'];
_0x61076a++){
var _0x46074c=_0x3270a1['_soundById'](_0x42f57a[_0x61076a]);
if(_0x46074c){
_0x1eab94||_0x3270a1['_stopFade'](_0x42f57a[_0x61076a]);
if(_0x3270a1['_webAudio']&&!_0x46074c['_muted']){
var _0x57e292=_0x1c643f['ctx']['currentTime'],_0x46b631=_0x57e292+_0x1215e7/0x3e8;
_0x46074c['_volume']=_0x1d6f0a,_0x46074c['_node']['gain']['setValueAtTime'](_0x1d6f0a,_0x57e292),_0x46074c['_node']['gain']['linearRampToValueAtTime'](_0x1069a4,_0x46b631);

}_0x3270a1['_startFadeInterval'](_0x46074c,_0x1d6f0a,_0x1069a4,_0x1215e7,_0x42f57a[_0x61076a],'undefined'===typeof _0x1eab94);

}
}return _0x3270a1;

},'_startFadeInterval':function(_0x36c6cb,_0x45f8a6,_0x38094e,_0x5a104b,_0x139ed4,_0x328669){
var _0x1578b6=this,_0x1a2416=_0x45f8a6,_0x5a6db7=_0x38094e-_0x45f8a6;
_0x139ed4=Math['abs'](_0x5a6db7/0.01),_0x139ed4=Math['max'](0x4,0x0<_0x139ed4?_0x5a104b/_0x139ed4:_0x5a104b);
var _0x4ac3bd=Date['now']();
_0x36c6cb['_fadeTo']=_0x38094e,_0x36c6cb['_interval']=setInterval(function(){
var _0x4e7ed7=(Date['now']()-_0x4ac3bd)/_0x5a104b;
_0x4ac3bd=Date['now'](),_0x1a2416+=_0x5a6db7*_0x4e7ed7,_0x1a2416=0x0>_0x5a6db7?Math['max'](_0x38094e,_0x1a2416):Math['min'](_0x38094e,_0x1a2416),_0x1a2416=Math['round'](0x64*_0x1a2416)/0x64,_0x1578b6['_webAudio']?_0x36c6cb['_volume']=_0x1a2416:_0x1578b6['volume'](_0x1a2416,_0x36c6cb['_id'],!0x0),_0x328669&&(_0x1578b6['_volume']=_0x1a2416);
if(_0x38094e<_0x45f8a6&&_0x1a2416<=_0x38094e||_0x38094e>_0x45f8a6&&_0x1a2416>=_0x38094e)clearInterval(_0x36c6cb['_interval']),_0x36c6cb['_interval']=null,_0x36c6cb['_fadeTo']=null,_0x1578b6['volume'](_0x38094e,_0x36c6cb['_id']),_0x1578b6['_emit']('fade',_0x36c6cb['_id']);

},_0x139ed4);

},'_stopFade':function(_0x3b8455){
var _0x46ce42=this['_soundById'](_0x3b8455);
return _0x46ce42&&_0x46ce42['_interval']&&(this['_webAudio']&&_0x46ce42['_node']['gain']['cancelScheduledValues'](_0x1c643f['ctx']['currentTime']),clearInterval(_0x46ce42['_interval']),_0x46ce42['_interval']=null,this['volume'](_0x46ce42['_fadeTo'],_0x3b8455),_0x46ce42['_fadeTo']=null,this['_emit']('fade',_0x3b8455)),this;

},'loop':function(){
var _0x353d6a=arguments,_0x280578,_0x31449b;
if(0x0===_0x353d6a['length'])return this['_loop'];
if(0x1===_0x353d6a['length']){
if('boolean'===typeof _0x353d6a[0x0])this['_loop']=_0x280578=_0x353d6a[0x0];
else return(_0x353d6a=this['_soundById'](parseInt(_0x353d6a[0x0],0xa)))?_0x353d6a['_loop']:!0x1;

}else 0x2===_0x353d6a['length']&&(_0x280578=_0x353d6a[0x0],_0x31449b=parseInt(_0x353d6a[0x1],0xa));
_0x31449b=this['_getSoundIds'](_0x31449b);
for(var _0xda25b3=0x0;
_0xda25b3<_0x31449b['length'];
_0xda25b3++)if(_0x353d6a=this['_soundById'](_0x31449b[_0xda25b3])){
if(_0x353d6a['_loop']=_0x280578,this['_webAudio']&&_0x353d6a['_node']&&_0x353d6a['_node']['bufferSource']&&(_0x353d6a['_node']['bufferSource']['loop']=_0x280578))_0x353d6a['_node']['bufferSource']['loopStart']=_0x353d6a['_start']||0x0,_0x353d6a['_node']['bufferSource']['loopEnd']=_0x353d6a['_stop'];

}return this;

},'rate':function(){
var _0x478768=this,_0x55b6eb=arguments,_0x3d8060,_0x42ebd3;
0x0===_0x55b6eb['length']?_0x42ebd3=_0x478768['_sounds'][0x0]['_id']:0x1===_0x55b6eb['length']?0x0<=_0x478768['_getSoundIds']()['indexOf'](_0x55b6eb[0x0])?_0x42ebd3=parseInt(_0x55b6eb[0x0],0xa):_0x3d8060=parseFloat(_0x55b6eb[0x0]):0x2===_0x55b6eb['length']&&(_0x3d8060=parseFloat(_0x55b6eb[0x0]),_0x42ebd3=parseInt(_0x55b6eb[0x1],0xa));
var _0x13ebe2;
if('number'===typeof _0x3d8060){
if('loaded'!==_0x478768['_state']||_0x478768['_playLock'])return _0x478768['_queue']['push']({
'event':'rate','action':function(){
_0x478768['rate']['apply'](_0x478768,_0x55b6eb);

}
}),_0x478768;
'undefined'===typeof _0x42ebd3&&(_0x478768['_rate']=_0x3d8060),_0x42ebd3=_0x478768['_getSoundIds'](_0x42ebd3);
for(var _0x239fcc=0x0;
_0x239fcc<_0x42ebd3['length'];
_0x239fcc++)if(_0x13ebe2=_0x478768['_soundById'](_0x42ebd3[_0x239fcc])){
_0x478768['playing'](_0x42ebd3[_0x239fcc])&&(_0x13ebe2['_rateSeek']=_0x478768['seek'](_0x42ebd3[_0x239fcc]),_0x13ebe2['_playStart']=_0x478768['_webAudio']?_0x1c643f['ctx']['currentTime']:_0x13ebe2['_playStart']),_0x13ebe2['_rate']=_0x3d8060,_0x478768['_webAudio']&&_0x13ebe2['_node']&&_0x13ebe2['_node']['bufferSource']?_0x13ebe2['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3d8060,_0x1c643f['ctx']['currentTime']):_0x13ebe2['_node']&&(_0x13ebe2['_node']['playbackRate']=_0x3d8060);
var _0x37be6c=_0x478768['seek'](_0x42ebd3[_0x239fcc]),_0x37be6c=0x3e8*((_0x478768['_sprite'][_0x13ebe2['_sprite']][0x0]+_0x478768['_sprite'][_0x13ebe2['_sprite']][0x1])/0x3e8-_0x37be6c)/Math['abs'](_0x13ebe2['_rate']);
if(_0x478768['_endTimers'][_0x42ebd3[_0x239fcc]]||!_0x13ebe2['_paused'])_0x478768['_clearTimer'](_0x42ebd3[_0x239fcc]),_0x478768['_endTimers'][_0x42ebd3[_0x239fcc]]=setTimeout(_0x478768['_ended']['bind'](_0x478768,_0x13ebe2),_0x37be6c);
_0x478768['_emit']('rate',_0x13ebe2['_id']);

}
}else return(_0x13ebe2=_0x478768['_soundById'](_0x42ebd3))?_0x13ebe2['_rate']:_0x478768['_rate'];
return _0x478768;

},'seek':function(){
var _0x4c020d=this,_0x202b64=arguments,_0x2e0b6d,_0x8c081d;
0x0===_0x202b64['length']?_0x8c081d=_0x4c020d['_sounds'][0x0]['_id']:0x1===_0x202b64['length']?0x0<=_0x4c020d['_getSoundIds']()['indexOf'](_0x202b64[0x0])?_0x8c081d=parseInt(_0x202b64[0x0],0xa):_0x4c020d['_sounds']['length']&&(_0x8c081d=_0x4c020d['_sounds'][0x0]['_id'],_0x2e0b6d=parseFloat(_0x202b64[0x0])):0x2===_0x202b64['length']&&(_0x2e0b6d=parseFloat(_0x202b64[0x0]),_0x8c081d=parseInt(_0x202b64[0x1],0xa));
if('undefined'===typeof _0x8c081d)return _0x4c020d;
if('loaded'!==_0x4c020d['_state']||_0x4c020d['_playLock'])return _0x4c020d['_queue']['push']({
'event':'seek','action':function(){
_0x4c020d['seek']['apply'](_0x4c020d,_0x202b64);

}
}),_0x4c020d;
var _0x2a0349=_0x4c020d['_soundById'](_0x8c081d);
if(_0x2a0349){
if('number'===typeof _0x2e0b6d&&0x0<=_0x2e0b6d){
var _0x49f35b=_0x4c020d['playing'](_0x8c081d);
_0x49f35b&&_0x4c020d['pause'](_0x8c081d,!0x0),_0x2a0349['_seek']=_0x2e0b6d,_0x2a0349['_ended']=!0x1,_0x4c020d['_clearTimer'](_0x8c081d),!_0x4c020d['_webAudio']&&_0x2a0349['_node']&&!isNaN(_0x2a0349['_node']['duration'])&&(_0x2a0349['_node']['currentTime']=_0x2e0b6d);
var _0x3c0ab9=function(){
_0x4c020d['_emit']('seek',_0x8c081d),_0x49f35b&&_0x4c020d['play'](_0x8c081d,!0x0);

};
if(_0x49f35b&&!_0x4c020d['_webAudio']){
var _0x24a76e=function(){
_0x4c020d['_playLock']?setTimeout(_0x24a76e,0x0):_0x3c0ab9();

};
setTimeout(_0x24a76e,0x0);

}else _0x3c0ab9();

}else return _0x4c020d['_webAudio']?(_0x2e0b6d=_0x4c020d['playing'](_0x8c081d)?_0x1c643f['ctx']['currentTime']-_0x2a0349['_playStart']:0x0,_0x2a0349['_seek']+((_0x2a0349['_rateSeek']?_0x2a0349['_rateSeek']-_0x2a0349['_seek']:0x0)+_0x2e0b6d*Math['abs'](_0x2a0349['_rate']))):_0x2a0349['_node']['currentTime'];

}return _0x4c020d;

},'playing':function(_0x516f5f){
if('number'===typeof _0x516f5f)return(_0x516f5f=this['_soundById'](_0x516f5f))?!_0x516f5f['_paused']:!0x1;
for(_0x516f5f=0x0;
_0x516f5f<this['_sounds']['length'];
_0x516f5f++)if(!this['_sounds'][_0x516f5f]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x138b1c){
var _0x54fc1e=this['_duration'];
return(_0x138b1c=this['_soundById'](_0x138b1c))&&(_0x54fc1e=this['_sprite'][_0x138b1c['_sprite']][0x1]/0x3e8),_0x54fc1e;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x1fbd0b=this['_sounds'],_0x33c692=0x0;
_0x33c692<_0x1fbd0b['length'];
_0x33c692++)_0x1fbd0b[_0x33c692]['_paused']||this['stop'](_0x1fbd0b[_0x33c692]['_id']),this['_webAudio']||(this['_clearSound'](_0x1fbd0b[_0x33c692]['_node']),_0x1fbd0b[_0x33c692]['_node']['removeEventListener']('error',_0x1fbd0b[_0x33c692]['_errorFn'],!0x1),_0x1fbd0b[_0x33c692]['_node']['removeEventListener'](_0x1c643f['_canPlayEvent'],_0x1fbd0b[_0x33c692]['_loadFn'],!0x1),_0x1c643f['_releaseHtml5Audio'](_0x1fbd0b[_0x33c692]['_node'])),delete _0x1fbd0b[_0x33c692]['_node'],this['_clearTimer'](_0x1fbd0b[_0x33c692]['_id']);
_0x33c692=_0x1c643f['_howls']['indexOf'](this),0x0<=_0x33c692&&_0x1c643f['_howls']['splice'](_0x33c692,0x1),_0x1fbd0b=!0x0;
for(_0x33c692=0x0;
_0x33c692<_0x1c643f['_howls']['length'];
_0x33c692++)if(_0x1c643f['_howls'][_0x33c692]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x1c643f['_howls'][_0x33c692]['_src'])){
_0x1fbd0b=!0x1;
break;

}return _0xe0be96&&_0x1fbd0b&&delete _0xe0be96[this['_src']],_0x1c643f['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x304928,_0x3476fd,_0x4f76c7,_0x33c101){
return _0x304928=this['_on'+_0x304928],'function'===typeof _0x3476fd&&_0x304928['push'](_0x33c101?{
'id':_0x4f76c7,'fn':_0x3476fd,'once':_0x33c101
}:{
'id':_0x4f76c7,'fn':_0x3476fd
}),this;

},'off':function(_0x3eaba4,_0x42f056,_0xd94ce1){
var _0x1fdca0=this['_on'+_0x3eaba4],_0x114074=0x0;
'number'===typeof _0x42f056&&(_0xd94ce1=_0x42f056,_0x42f056=null);
if(_0x42f056||_0xd94ce1)for(_0x114074=0x0;
_0x114074<_0x1fdca0['length'];
_0x114074++){
if(_0x3eaba4=_0xd94ce1===_0x1fdca0[_0x114074]['id'],_0x42f056===_0x1fdca0[_0x114074]['fn']&&_0x3eaba4||!_0x42f056&&_0x3eaba4){
_0x1fdca0['splice'](_0x114074,0x1);
break;

}
}else{
if(_0x3eaba4)this['_on'+_0x3eaba4]=[];
else{
_0x42f056=Object['keys'](this);
for(_0x114074=0x0;
_0x114074<_0x42f056['length'];
_0x114074++)0x0===_0x42f056[_0x114074]['indexOf']('_on')&&Array['isArray'](this[_0x42f056[_0x114074]])&&(this[_0x42f056[_0x114074]]=[]);

}
}return this;

},'once':function(_0x2d09d6,_0xd3885,_0x4d4066){
return this['on'](_0x2d09d6,_0xd3885,_0x4d4066,0x1),this;

},'_emit':function(_0xe01352,_0x56e510,_0x546246){
for(var _0x289176=this['_on'+_0xe01352],_0x541d60=_0x289176['length']-0x1;
0x0<=_0x541d60;
_0x541d60--)if(!_0x289176[_0x541d60]['id']||_0x289176[_0x541d60]['id']===_0x56e510||'load'===_0xe01352)setTimeout(function(_0x1a393a){
_0x1a393a['call'](this,_0x56e510,_0x546246);

}['bind'](this,_0x289176[_0x541d60]['fn']),0x0),_0x289176[_0x541d60]['once']&&this['off'](_0xe01352,_0x289176[_0x541d60]['fn'],_0x289176[_0x541d60]['id']);
return this['_loadQueue'](_0xe01352),this;

},'_loadQueue':function(_0x5d76e5){
if(0x0<this['_queue']['length']){
var _0x580884=this['_queue'][0x0];
_0x580884['event']===_0x5d76e5&&(this['_queue']['shift'](),this['_loadQueue']()),_0x5d76e5||_0x580884['action']();

}return this;

},'_ended':function(_0x323de1){
var _0x4f38cc=_0x323de1['_sprite'];
if(!this['_webAudio']&&_0x323de1['_node']&&!_0x323de1['_node']['paused']&&!_0x323de1['_node']['ended']&&_0x323de1['_node']['currentTime']<_0x323de1['_stop'])return setTimeout(this['_ended']['bind'](this,_0x323de1),0x64),this;
_0x4f38cc=!(!_0x323de1['_loop']&&!this['_sprite'][_0x4f38cc][0x2]),this['_emit']('end',_0x323de1['_id']),!this['_webAudio']&&_0x4f38cc&&this['stop'](_0x323de1['_id'],!0x0)['play'](_0x323de1['_id']);
if(this['_webAudio']&&_0x4f38cc){
this['_emit']('play',_0x323de1['_id']),_0x323de1['_seek']=_0x323de1['_start']||0x0,_0x323de1['_rateSeek']=0x0,_0x323de1['_playStart']=_0x1c643f['ctx']['currentTime'];
var _0x49b01d=0x3e8*(_0x323de1['_stop']-_0x323de1['_start'])/Math['abs'](_0x323de1['_rate']);
this['_endTimers'][_0x323de1['_id']]=setTimeout(this['_ended']['bind'](this,_0x323de1),_0x49b01d);

}return this['_webAudio']&&!_0x4f38cc&&(_0x323de1['_paused']=!0x0,_0x323de1['_ended']=!0x0,_0x323de1['_seek']=_0x323de1['_start']||0x0,_0x323de1['_rateSeek']=0x0,this['_clearTimer'](_0x323de1['_id']),this['_cleanBuffer'](_0x323de1['_node']),_0x1c643f['_autoSuspend']()),!this['_webAudio']&&!_0x4f38cc&&this['stop'](_0x323de1['_id'],!0x0),this;

},'_clearTimer':function(_0x4fc902){
if(this['_endTimers'][_0x4fc902]){
if('function'!==typeof this['_endTimers'][_0x4fc902])clearTimeout(this['_endTimers'][_0x4fc902]);
else{
var _0x4baf11=this['_soundById'](_0x4fc902);
_0x4baf11&&_0x4baf11['_node']&&_0x4baf11['_node']['removeEventListener']('ended',this['_endTimers'][_0x4fc902],!0x1);

}delete this['_endTimers'][_0x4fc902];

}return this;

},'_soundById':function(_0x43fba4){
for(var _0x30087f=0x0;
_0x30087f<this['_sounds']['length'];
_0x30087f++)if(_0x43fba4===this['_sounds'][_0x30087f]['_id'])return this['_sounds'][_0x30087f];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x5b2033=0x0;
_0x5b2033<this['_sounds']['length'];
_0x5b2033++)if(this['_sounds'][_0x5b2033]['_ended'])return this['_sounds'][_0x5b2033]['reset']();
return new _0x152d30(this);

},'_drain':function(){
var _0x47560c=this['_pool'],_0x5307df=0x0,_0xb4eba5=0x0;
if(!(this['_sounds']['length']<_0x47560c)){
for(_0xb4eba5=0x0;
_0xb4eba5<this['_sounds']['length'];
_0xb4eba5++)this['_sounds'][_0xb4eba5]['_ended']&&_0x5307df++;
for(_0xb4eba5=this['_sounds']['length']-0x1;
0x0<=_0xb4eba5&&!(_0x5307df<=_0x47560c);
_0xb4eba5--)this['_sounds'][_0xb4eba5]['_ended']&&(this['_webAudio']&&this['_sounds'][_0xb4eba5]['_node']&&this['_sounds'][_0xb4eba5]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0xb4eba5,0x1),_0x5307df--);

}
},'_getSoundIds':function(_0x28c5e9){
if('undefined'===typeof _0x28c5e9){
_0x28c5e9=[];
for(var _0x46dfb5=0x0;
_0x46dfb5<this['_sounds']['length'];
_0x46dfb5++)_0x28c5e9['push'](this['_sounds'][_0x46dfb5]['_id']);
return _0x28c5e9;

}return[_0x28c5e9];

},'_refreshBuffer':function(_0x48139d){
_0x48139d['_node']['bufferSource']=_0x1c643f['ctx']['createBufferSource'](),_0x48139d['_node']['bufferSource']['buffer']=_0xe0be96[this['_src']],_0x48139d['_panner']?_0x48139d['_node']['bufferSource']['connect'](_0x48139d['_panner']):_0x48139d['_node']['bufferSource']['connect'](_0x48139d['_node']);
if(_0x48139d['_node']['bufferSource']['loop']=_0x48139d['_loop'])_0x48139d['_node']['bufferSource']['loopStart']=_0x48139d['_start']||0x0,_0x48139d['_node']['bufferSource']['loopEnd']=_0x48139d['_stop']||0x0;
return _0x48139d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x48139d['_rate'],_0x1c643f['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x1f227d){
var _0x39f9f7=_0x1c643f['_navigator']&&0x0<=_0x1c643f['_navigator']['vendor']['indexOf']('Apple');
if(_0x1c643f['_scratchBuffer']&&_0x1f227d['bufferSource']&&(_0x1f227d['bufferSource']['onended']=null,_0x1f227d['bufferSource']['disconnect'](0x0),_0x39f9f7))try{
_0x1f227d['bufferSource']['buffer']=_0x1c643f['_scratchBuffer'];

}catch(_0x54ea94){

}return _0x1f227d['bufferSource']=null,this;

},'_clearSound':function(_0x8573f8){
/MSIE |Trident\//['test'](_0x1c643f['_navigator']&&_0x1c643f['_navigator']['userAgent'])||(_0x8573f8['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x152d30=function(_0x3d1b7f){
this['_parent']=_0x3d1b7f,this['init']();

};
_0x152d30['prototype']={
'init':function(){
var _0x83bc02=this['_parent'];
return this['_muted']=_0x83bc02['_muted'],this['_loop']=_0x83bc02['_loop'],this['_volume']=_0x83bc02['_volume'],this['_rate']=_0x83bc02['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x1c643f['_counter'],_0x83bc02['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x2d674e=this['_parent'],_0x5c8a69=_0x1c643f['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x2d674e['_webAudio']?(this['_node']='undefined'===typeof _0x1c643f['ctx']['createGain']?_0x1c643f['ctx']['createGainNode']():_0x1c643f['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x5c8a69,_0x1c643f['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x1c643f['masterGain'])):_0x1c643f['noAudio']||(this['_node']=_0x1c643f['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x1c643f['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x2d674e['_src'],this['_node']['preload']=!0x0===_0x2d674e['_preload']?'auto':_0x2d674e['_preload'],this['_node']['volume']=_0x5c8a69*_0x1c643f['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x40239f=this['_parent'];
return this['_muted']=_0x40239f['_muted'],this['_loop']=_0x40239f['_loop'],this['_volume']=_0x40239f['_volume'],this['_rate']=_0x40239f['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x1c643f['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0xddd5c5=this['_parent'];
_0xddd5c5['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0xddd5c5['_sprite'])['length']&&(_0xddd5c5['_sprite']={
'__default':[0x0,0x3e8*_0xddd5c5['_duration']]
}),'loaded'!==_0xddd5c5['_state']&&(_0xddd5c5['_state']='loaded',_0xddd5c5['_emit']('load'),_0xddd5c5['_loadQueue']()),this['_node']['removeEventListener'](_0x1c643f['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0xe0be96={

},_0x279e3d=function(_0x53a126,_0x455de9){
var _0x4f00ad=function(){
_0x455de9['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x47e4fb=function(_0xd2e818){
_0xd2e818&&0x0<_0x455de9['_sounds']['length']?(_0xe0be96[_0x455de9['_src']]=_0xd2e818,_0x3c8d16(_0x455de9,_0xd2e818)):_0x4f00ad();

};
'undefined'!==typeof Promise&&0x1===_0x1c643f['ctx']['decodeAudioData']['length']?_0x1c643f['ctx']['decodeAudioData'](_0x53a126)['then'](_0x47e4fb)['catch'](_0x4f00ad):_0x1c643f['ctx']['decodeAudioData'](_0x53a126,_0x47e4fb,_0x4f00ad);

},_0x3c8d16=function(_0x180be4,_0xe1de36){
_0xe1de36&&!_0x180be4['_duration']&&(_0x180be4['_duration']=_0xe1de36['duration']),0x0===Object['keys'](_0x180be4['_sprite'])['length']&&(_0x180be4['_sprite']={
'__default':[0x0,0x3e8*_0x180be4['_duration']]
}),'loaded'!==_0x180be4['_state']&&(_0x180be4['_state']='loaded',_0x180be4['_emit']('load'),_0x180be4['_loadQueue']());

},_0x26719d=function(){
if(_0x1c643f['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x1c643f['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x1c643f['ctx']=new webkitAudioContext():_0x1c643f['usingWebAudio']=!0x1;

}catch(_0x473b73){
_0x1c643f['usingWebAudio']=!0x1;

}_0x1c643f['ctx']||(_0x1c643f['usingWebAudio']=!0x1);
var _0x140c9f=/iP(hone|od|ad)/['test'](_0x1c643f['_navigator']&&_0x1c643f['_navigator']['platform']),_0x5b73d9=_0x1c643f['_navigator']&&_0x1c643f['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x5b73d9=_0x5b73d9?parseInt(_0x5b73d9[0x1],0xa):null;
_0x140c9f&&_0x5b73d9&&0x9>_0x5b73d9&&(_0x140c9f=/safari/['test'](_0x1c643f['_navigator']&&_0x1c643f['_navigator']['userAgent']['toLowerCase']()),_0x1c643f['_navigator']&&!_0x140c9f&&(_0x1c643f['usingWebAudio']=!0x1)),_0x1c643f['usingWebAudio']&&(_0x1c643f['masterGain']='undefined'===typeof _0x1c643f['ctx']['createGain']?_0x1c643f['ctx']['createGainNode']():_0x1c643f['ctx']['createGain'](),_0x1c643f['masterGain']['gain']['setValueAtTime'](_0x1c643f['_muted']?0x0:_0x1c643f['_volume'],_0x1c643f['ctx']['currentTime']),_0x1c643f['masterGain']['connect'](_0x1c643f['ctx']['destination'])),_0x1c643f['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x1c643f,'Howl':_0x4d2737
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x1c643f,exports['Howl']=_0x4d2737),'undefined'!==typeof global?(global['HowlerGlobal']=_0x5b6fd0,global['Howler']=_0x1c643f,global['Howl']=_0x4d2737,global['Sound']=_0x152d30):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x5b6fd0,window['Howler']=_0x1c643f,window['Howl']=_0x4d2737,window['Sound']=_0x152d30);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x33799d){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x5e539a=this['_howls']['length']-0x1;
0x0<=_0x5e539a;
_0x5e539a--)this['_howls'][_0x5e539a]['stereo'](_0x33799d);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x47fe9c,_0x268d44,_0x131ebb){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x268d44='number'!==typeof _0x268d44?this['_pos'][0x1]:_0x268d44,_0x131ebb='number'!==typeof _0x131ebb?this['_pos'][0x2]:_0x131ebb;
if('number'===typeof _0x47fe9c)this['_pos']=[_0x47fe9c,_0x268d44,_0x131ebb],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x556864,_0x401462,_0x308890,_0x1a66df,_0x348838,_0x51e804){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x4aca2d=this['_orientation'];
_0x401462='number'!==typeof _0x401462?_0x4aca2d[0x1]:_0x401462,_0x308890='number'!==typeof _0x308890?_0x4aca2d[0x2]:_0x308890,_0x1a66df='number'!==typeof _0x1a66df?_0x4aca2d[0x3]:_0x1a66df,_0x348838='number'!==typeof _0x348838?_0x4aca2d[0x4]:_0x348838,_0x51e804='number'!==typeof _0x51e804?_0x4aca2d[0x5]:_0x51e804;
if('number'===typeof _0x556864)this['_orientation']=[_0x556864,_0x401462,_0x308890,_0x1a66df,_0x348838,_0x51e804],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x556864,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x401462,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x308890,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1a66df,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x348838,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x51e804,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x556864,_0x401462,_0x308890,_0x1a66df,_0x348838,_0x51e804);
else return _0x4aca2d;
return this;

};
var _0x12e9fb=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2d7841){
return this['_orientation']=_0x2d7841['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x2d7841['stereo']||null,this['_pos']=_0x2d7841['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2d7841['coneInnerAngle']?_0x2d7841['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2d7841['coneOuterAngle']?_0x2d7841['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2d7841['coneOuterGain']?_0x2d7841['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2d7841['distanceModel']?_0x2d7841['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2d7841['maxDistance']?_0x2d7841['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2d7841['panningModel']?_0x2d7841['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2d7841['refDistance']?_0x2d7841['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2d7841['rolloffFactor']?_0x2d7841['rolloffFactor']:0x1
},this['_onstereo']=_0x2d7841['onstereo']?[{
'fn':_0x2d7841['onstereo']
}]:[],this['_onpos']=_0x2d7841['onpos']?[{
'fn':_0x2d7841['onpos']
}]:[],this['_onorientation']=_0x2d7841['onorientation']?[{
'fn':_0x2d7841['onorientation']
}]:[],_0x12e9fb['call'](this,_0x2d7841);

},Howl['prototype']['stereo']=function(_0x28b8a5,_0x1f26f6){
var _0x13a716=this;
if(!_0x13a716['_webAudio'])return _0x13a716;
if('loaded'!==_0x13a716['_state'])return _0x13a716['_queue']['push']({
'event':'stereo','action':function(){
_0x13a716['stereo'](_0x28b8a5,_0x1f26f6);

}
}),_0x13a716;
var _0x54f494='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x1f26f6){
if('number'===typeof _0x28b8a5)_0x13a716['_stereo']=_0x28b8a5,_0x13a716['_pos']=[_0x28b8a5,0x0,0x0];
else return _0x13a716['_stereo'];

}for(var _0x3632a5=_0x13a716['_getSoundIds'](_0x1f26f6),_0x36a980=0x0;
_0x36a980<_0x3632a5['length'];
_0x36a980++){
var _0x21d086=_0x13a716['_soundById'](_0x3632a5[_0x36a980]);
if(_0x21d086){
if('number'===typeof _0x28b8a5)_0x21d086['_stereo']=_0x28b8a5,_0x21d086['_pos']=[_0x28b8a5,0x0,0x0],_0x21d086['_node']&&(_0x21d086['_pannerAttr']['panningModel']='equalpower',(!_0x21d086['_panner']||!_0x21d086['_panner']['pan'])&&_0x20e901(_0x21d086,_0x54f494),'spatial'===_0x54f494?'undefined'!==typeof _0x21d086['_panner']['positionX']?(_0x21d086['_panner']['positionX']['setValueAtTime'](_0x28b8a5,Howler['ctx']['currentTime']),_0x21d086['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x21d086['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x21d086['_panner']['setPosition'](_0x28b8a5,0x0,0x0):_0x21d086['_panner']['pan']['setValueAtTime'](_0x28b8a5,Howler['ctx']['currentTime'])),_0x13a716['_emit']('stereo',_0x21d086['_id']);
else return _0x21d086['_stereo'];

}
}return _0x13a716;

},Howl['prototype']['pos']=function(_0xf5852c,_0x54e638,_0x35e74d,_0x34ed06){
var _0xea52f9=this;
if(!_0xea52f9['_webAudio'])return _0xea52f9;
if('loaded'!==_0xea52f9['_state'])return _0xea52f9['_queue']['push']({
'event':'pos','action':function(){
_0xea52f9['pos'](_0xf5852c,_0x54e638,_0x35e74d,_0x34ed06);

}
}),_0xea52f9;
_0x54e638='number'!==typeof _0x54e638?0x0:_0x54e638,_0x35e74d='number'!==typeof _0x35e74d?-0.5:_0x35e74d;
if('undefined'===typeof _0x34ed06){
if('number'===typeof _0xf5852c)_0xea52f9['_pos']=[_0xf5852c,_0x54e638,_0x35e74d];
else return _0xea52f9['_pos'];

}for(var _0x97f6ca=_0xea52f9['_getSoundIds'](_0x34ed06),_0x370f43=0x0;
_0x370f43<_0x97f6ca['length'];
_0x370f43++){
var _0x9c1854=_0xea52f9['_soundById'](_0x97f6ca[_0x370f43]);
if(_0x9c1854){
if('number'===typeof _0xf5852c)_0x9c1854['_pos']=[_0xf5852c,_0x54e638,_0x35e74d],_0x9c1854['_node']&&((!_0x9c1854['_panner']||_0x9c1854['_panner']['pan'])&&_0x20e901(_0x9c1854,'spatial'),'undefined'!==typeof _0x9c1854['_panner']['positionX']?(_0x9c1854['_panner']['positionX']['setValueAtTime'](_0xf5852c,Howler['ctx']['currentTime']),_0x9c1854['_panner']['positionY']['setValueAtTime'](_0x54e638,Howler['ctx']['currentTime']),_0x9c1854['_panner']['positionZ']['setValueAtTime'](_0x35e74d,Howler['ctx']['currentTime'])):_0x9c1854['_panner']['setPosition'](_0xf5852c,_0x54e638,_0x35e74d)),_0xea52f9['_emit']('pos',_0x9c1854['_id']);
else return _0x9c1854['_pos'];

}
}return _0xea52f9;

},Howl['prototype']['orientation']=function(_0x11acee,_0x26a175,_0x214379,_0xdc1333){
var _0x595945=this;
if(!_0x595945['_webAudio'])return _0x595945;
if('loaded'!==_0x595945['_state'])return _0x595945['_queue']['push']({
'event':'orientation','action':function(){
_0x595945['orientation'](_0x11acee,_0x26a175,_0x214379,_0xdc1333);

}
}),_0x595945;
_0x26a175='number'!==typeof _0x26a175?_0x595945['_orientation'][0x1]:_0x26a175,_0x214379='number'!==typeof _0x214379?_0x595945['_orientation'][0x2]:_0x214379;
if('undefined'===typeof _0xdc1333){
if('number'===typeof _0x11acee)_0x595945['_orientation']=[_0x11acee,_0x26a175,_0x214379];
else return _0x595945['_orientation'];

}for(var _0x44709d=_0x595945['_getSoundIds'](_0xdc1333),_0x5114c0=0x0;
_0x5114c0<_0x44709d['length'];
_0x5114c0++){
var _0x6fb786=_0x595945['_soundById'](_0x44709d[_0x5114c0]);
if(_0x6fb786){
if('number'===typeof _0x11acee)_0x6fb786['_orientation']=[_0x11acee,_0x26a175,_0x214379],_0x6fb786['_node']&&(_0x6fb786['_panner']||(_0x6fb786['_pos']||(_0x6fb786['_pos']=_0x595945['_pos']||[0x0,0x0,-0.5]),_0x20e901(_0x6fb786,'spatial')),'undefined'!==typeof _0x6fb786['_panner']['orientationX']?(_0x6fb786['_panner']['orientationX']['setValueAtTime'](_0x11acee,Howler['ctx']['currentTime']),_0x6fb786['_panner']['orientationY']['setValueAtTime'](_0x26a175,Howler['ctx']['currentTime']),_0x6fb786['_panner']['orientationZ']['setValueAtTime'](_0x214379,Howler['ctx']['currentTime'])):_0x6fb786['_panner']['setOrientation'](_0x11acee,_0x26a175,_0x214379)),_0x595945['_emit']('orientation',_0x6fb786['_id']);
else return _0x6fb786['_orientation'];

}
}return _0x595945;

},Howl['prototype']['pannerAttr']=function(){
var _0x1b5af4=arguments,_0x435777,_0x1ebc8b;
if(!this['_webAudio'])return this;
if(0x0===_0x1b5af4['length'])return this['_pannerAttr'];
if(0x1===_0x1b5af4['length']){
if('object'===typeof _0x1b5af4[0x0])_0x435777=_0x1b5af4[0x0],'undefined'===typeof _0x1ebc8b&&(_0x435777['pannerAttr']||(_0x435777['pannerAttr']={
'coneInnerAngle':_0x435777['coneInnerAngle'],'coneOuterAngle':_0x435777['coneOuterAngle'],'coneOuterGain':_0x435777['coneOuterGain'],'distanceModel':_0x435777['distanceModel'],'maxDistance':_0x435777['maxDistance'],'refDistance':_0x435777['refDistance'],'rolloffFactor':_0x435777['rolloffFactor'],'panningModel':_0x435777['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x435777['pannerAttr']['coneInnerAngle']?_0x435777['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x435777['pannerAttr']['coneOuterAngle']?_0x435777['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x435777['pannerAttr']['coneOuterGain']?_0x435777['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x435777['pannerAttr']['distanceModel']?_0x435777['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x435777['pannerAttr']['maxDistance']?_0x435777['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x435777['pannerAttr']['refDistance']?_0x435777['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x435777['pannerAttr']['rolloffFactor']?_0x435777['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x435777['pannerAttr']['panningModel']?_0x435777['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x1b5af4=this['_soundById'](parseInt(_0x1b5af4[0x0],0xa)))?_0x1b5af4['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x1b5af4['length']&&(_0x435777=_0x1b5af4[0x0],_0x1ebc8b=parseInt(_0x1b5af4[0x1],0xa));
_0x1ebc8b=this['_getSoundIds'](_0x1ebc8b);
for(var _0x18bf31=0x0;
_0x18bf31<_0x1ebc8b['length'];
_0x18bf31++)if(_0x1b5af4=this['_soundById'](_0x1ebc8b[_0x18bf31])){
var _0x4c1b43=_0x1b5af4['_pannerAttr'],_0x4c1b43={
'coneInnerAngle':'undefined'!==typeof _0x435777['coneInnerAngle']?_0x435777['coneInnerAngle']:_0x4c1b43['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x435777['coneOuterAngle']?_0x435777['coneOuterAngle']:_0x4c1b43['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x435777['coneOuterGain']?_0x435777['coneOuterGain']:_0x4c1b43['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x435777['distanceModel']?_0x435777['distanceModel']:_0x4c1b43['distanceModel'],'maxDistance':'undefined'!==typeof _0x435777['maxDistance']?_0x435777['maxDistance']:_0x4c1b43['maxDistance'],'refDistance':'undefined'!==typeof _0x435777['refDistance']?_0x435777['refDistance']:_0x4c1b43['refDistance'],'rolloffFactor':'undefined'!==typeof _0x435777['rolloffFactor']?_0x435777['rolloffFactor']:_0x4c1b43['rolloffFactor'],'panningModel':'undefined'!==typeof _0x435777['panningModel']?_0x435777['panningModel']:_0x4c1b43['panningModel']
},_0x53473e=_0x1b5af4['_panner'];
_0x53473e?(_0x53473e['coneInnerAngle']=_0x4c1b43['coneInnerAngle'],_0x53473e['coneOuterAngle']=_0x4c1b43['coneOuterAngle'],_0x53473e['coneOuterGain']=_0x4c1b43['coneOuterGain'],_0x53473e['distanceModel']=_0x4c1b43['distanceModel'],_0x53473e['maxDistance']=_0x4c1b43['maxDistance'],_0x53473e['refDistance']=_0x4c1b43['refDistance'],_0x53473e['rolloffFactor']=_0x4c1b43['rolloffFactor'],_0x53473e['panningModel']=_0x4c1b43['panningModel']):(_0x1b5af4['_pos']||(_0x1b5af4['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x20e901(_0x1b5af4,'spatial'));

}return this;

};
var _0x176435=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x43e254=this['_parent'];
this['_orientation']=_0x43e254['_orientation'],this['_stereo']=_0x43e254['_stereo'],this['_pos']=_0x43e254['_pos'],this['_pannerAttr']=_0x43e254['_pannerAttr'],_0x176435['call'](this),this['_stereo']?_0x43e254['stereo'](this['_stereo']):this['_pos']&&_0x43e254['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x58a845=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x1e4b04=this['_parent'];
return this['_orientation']=_0x1e4b04['_orientation'],this['_stereo']=_0x1e4b04['_stereo'],this['_pos']=_0x1e4b04['_pos'],this['_pannerAttr']=_0x1e4b04['_pannerAttr'],this['_stereo']?_0x1e4b04['stereo'](this['_stereo']):this['_pos']?_0x1e4b04['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x1e4b04['_refreshBuffer'](this)),_0x58a845['call'](this);

};
var _0x20e901=function(_0x5beabc,_0x1b71d9){
'spatial'===(_0x1b71d9||'spatial')?(_0x5beabc['_panner']=Howler['ctx']['createPanner'](),_0x5beabc['_panner']['coneInnerAngle']=_0x5beabc['_pannerAttr']['coneInnerAngle'],_0x5beabc['_panner']['coneOuterAngle']=_0x5beabc['_pannerAttr']['coneOuterAngle'],_0x5beabc['_panner']['coneOuterGain']=_0x5beabc['_pannerAttr']['coneOuterGain'],_0x5beabc['_panner']['distanceModel']=_0x5beabc['_pannerAttr']['distanceModel'],_0x5beabc['_panner']['maxDistance']=_0x5beabc['_pannerAttr']['maxDistance'],_0x5beabc['_panner']['refDistance']=_0x5beabc['_pannerAttr']['refDistance'],_0x5beabc['_panner']['rolloffFactor']=_0x5beabc['_pannerAttr']['rolloffFactor'],_0x5beabc['_panner']['panningModel']=_0x5beabc['_pannerAttr']['panningModel'],'undefined'!==typeof _0x5beabc['_panner']['positionX']?(_0x5beabc['_panner']['positionX']['setValueAtTime'](_0x5beabc['_pos'][0x0],Howler['ctx']['currentTime']),_0x5beabc['_panner']['positionY']['setValueAtTime'](_0x5beabc['_pos'][0x1],Howler['ctx']['currentTime']),_0x5beabc['_panner']['positionZ']['setValueAtTime'](_0x5beabc['_pos'][0x2],Howler['ctx']['currentTime'])):_0x5beabc['_panner']['setPosition'](_0x5beabc['_pos'][0x0],_0x5beabc['_pos'][0x1],_0x5beabc['_pos'][0x2]),'undefined'!==typeof _0x5beabc['_panner']['orientationX']?(_0x5beabc['_panner']['orientationX']['setValueAtTime'](_0x5beabc['_orientation'][0x0],Howler['ctx']['currentTime']),_0x5beabc['_panner']['orientationY']['setValueAtTime'](_0x5beabc['_orientation'][0x1],Howler['ctx']['currentTime']),_0x5beabc['_panner']['orientationZ']['setValueAtTime'](_0x5beabc['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x5beabc['_panner']['setOrientation'](_0x5beabc['_orientation'][0x0],_0x5beabc['_orientation'][0x1],_0x5beabc['_orientation'][0x2])):(_0x5beabc['_panner']=Howler['ctx']['createStereoPanner'](),_0x5beabc['_panner']['pan']['setValueAtTime'](_0x5beabc['_stereo'],Howler['ctx']['currentTime'])),_0x5beabc['_panner']['connect'](_0x5beabc['_node']),_0x5beabc['_paused']||_0x5beabc['_parent']['pause'](_0x5beabc['_id'],!0x0)['play'](_0x5beabc['_id'],!0x0);

};

}()),function(_0x4ba7ab){
Number['prototype']['map']=function(_0x20e271,_0xe217e5,_0x30e506,_0x1697a4){
return _0x30e506+(_0x1697a4-_0x30e506)*((this-_0x20e271)/(_0xe217e5-_0x20e271));

},Number['prototype']['limit']=function(_0x4d90dd,_0x227f23){
return Math['min'](_0x227f23,Math['max'](_0x4d90dd,this));

},Number['prototype']['round']=function(_0x5379a8){
return _0x5379a8=Math['pow'](0xa,_0x5379a8||0x0),Math['round'](this*_0x5379a8)/_0x5379a8;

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

},Array['prototype']['erase']=function(_0x1757f2){
for(var _0x1f338e=this['length'];
_0x1f338e--;
)this[_0x1f338e]===_0x1757f2&&this['splice'](_0x1f338e,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x5cd496){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x3ab4ca=Array['prototype']['slice']['call'](arguments,0x1),_0x10a819=this,_0x481d27=function(){

},_0x7a402b=function(){
return _0x10a819['apply'](this instanceof _0x481d27&&_0x5cd496?this:_0x5cd496,_0x3ab4ca['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x481d27['prototype']=this['prototype'],_0x7a402b['prototype']=new _0x481d27(),_0x7a402b;

},_0x4ba7ab['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x4ba7ab,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4ba7ab['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0xe8a35f){
return'#'==_0xe8a35f['charAt'](0x0)?document['getElementById'](_0xe8a35f['substr'](0x1)):document['getElementsByTagName'](_0xe8a35f);

},'$new':function(_0x46a32e){
return document['createElement'](_0x46a32e);

},'copy':function(_0xa0de39){
if(!_0xa0de39||'object'!=typeof _0xa0de39||_0xa0de39 instanceof HTMLElement||_0xa0de39 instanceof ig['Class'])return _0xa0de39;
if(_0xa0de39 instanceof Array){
for(var _0x519392=[],_0x998c67=0x0,_0x6b3904=_0xa0de39['length'];
_0x998c67<_0x6b3904;
_0x998c67++)_0x519392[_0x998c67]=ig['copy'](_0xa0de39[_0x998c67]);

}else{
for(_0x998c67 in(_0x519392={

},_0xa0de39))_0x519392[_0x998c67]=ig['copy'](_0xa0de39[_0x998c67]);

}return _0x519392;

},'merge':function(_0x104b99,_0x74ea1c){
for(var _0x629bad in _0x74ea1c){
var _0x17e691=_0x74ea1c[_0x629bad];
if('object'!=typeof _0x17e691||_0x17e691 instanceof HTMLElement||_0x17e691 instanceof ig['Class']||null===_0x17e691)_0x104b99[_0x629bad]=_0x17e691;
else{
if(!_0x104b99[_0x629bad]||'object'!=typeof _0x104b99[_0x629bad])_0x104b99[_0x629bad]=_0x17e691 instanceof Array?[]:{

};
ig['merge'](_0x104b99[_0x629bad],_0x17e691);

}
}return _0x104b99;

},'ksort':function(_0x24f17a){
if(!_0x24f17a||'object'!=typeof _0x24f17a)return[];
var _0x30bd02=[],_0x19252f=[],_0x392f5f;
for(_0x392f5f in _0x24f17a)_0x30bd02['push'](_0x392f5f);
_0x30bd02['sort']();
for(_0x392f5f=0x0;
_0x392f5f<_0x30bd02['length'];
_0x392f5f++)_0x19252f['push'](_0x24f17a[_0x30bd02[_0x392f5f]]);
return _0x19252f;

},'setVendorAttribute':function(_0x2b8823,_0x405e49,_0x381269){
var _0x56738b=_0x405e49['charAt'](0x0)['toUpperCase']()+_0x405e49['substr'](0x1);
_0x2b8823[_0x405e49]='undefined'!==typeof _0x2b8823['imageSmoothingEnabled']?_0x2b8823['ms'+_0x56738b]=_0x2b8823['moz'+_0x56738b]=_0x2b8823['o'+_0x56738b]=_0x381269:_0x2b8823['ms'+_0x56738b]=_0x2b8823['moz'+_0x56738b]=_0x2b8823['webkit'+_0x56738b]=_0x2b8823['o'+_0x56738b]=_0x381269;

},'getVendorAttribute':function(_0x44bbc3,_0x37a719){
var _0x11d9f0=_0x37a719['charAt'](0x0)['toUpperCase']()+_0x37a719['substr'](0x1);
return'undefined'!==typeof _0x44bbc3['imageSmoothingEnabled']?_0x44bbc3[_0x37a719]||_0x44bbc3['ms'+_0x11d9f0]||_0x44bbc3['moz'+_0x11d9f0]||_0x44bbc3['o'+_0x11d9f0]:_0x44bbc3[_0x37a719]||_0x44bbc3['ms'+_0x11d9f0]||_0x44bbc3['moz'+_0x11d9f0]||_0x44bbc3['webkit'+_0x11d9f0]||_0x44bbc3['o'+_0x11d9f0];

},'normalizeVendorAttribute':function(_0x13e4b4,_0x29c46c){
var _0xb56ccd=ig['getVendorAttribute'](_0x13e4b4,_0x29c46c);
!_0x13e4b4[_0x29c46c]&&_0xb56ccd&&(_0x13e4b4[_0x29c46c]=_0xb56ccd);

},'getImagePixels':function(_0x8b2d68,_0x28973a,_0x97a3e5,_0x2c3adb,_0x381d49){
var _0x5c7705=ig['$new']('canvas');
_0x5c7705['width']=_0x8b2d68['width'],_0x5c7705['height']=_0x8b2d68['height'];
var _0x2635d5=_0x5c7705['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5c7705,_0x2635d5);
var _0x19a8f7=ig['getVendorAttribute'](_0x2635d5,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x2635d5,'getImageDataHD');
var _0x59dc12=_0x8b2d68['width']/_0x19a8f7,_0x151d66=_0x8b2d68['height']/_0x19a8f7;
return _0x5c7705['width']=Math['ceil'](_0x59dc12),_0x5c7705['height']=Math['ceil'](_0x151d66),_0x2635d5['drawImage'](_0x8b2d68,0x0,0x0,_0x59dc12,_0x151d66),0x1===_0x19a8f7?_0x2635d5['getImageData'](_0x28973a,_0x97a3e5,_0x2c3adb,_0x381d49):_0x2635d5['getImageDataHD'](_0x28973a,_0x97a3e5,_0x2c3adb,_0x381d49);

},'module':function(_0x3f7e1d){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x3f7e1d]&&ig['modules'][_0x3f7e1d]['body'])throw'Module\x20\x27'+_0x3f7e1d+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x3f7e1d,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x3f7e1d]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x4ac2b1){
ig['_current']['body']=_0x4ac2b1,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x973650){
ig['resources']['push'](_0x973650);

},'setNocache':function(_0x481288){
ig['nocache']=_0x481288?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x15168f,_0x2a00d8){
ig['modules'][_0x15168f]={
'name':_0x15168f,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x4b8492=ig['prefix']+ig['lib']+_0x15168f['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x53e9ea=ig['$new']('script');
_0x53e9ea['type']='text/javascript',_0x53e9ea['src']=_0x4b8492,_0x53e9ea['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x53e9ea['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x15168f+'\x20at\x20'+_0x4b8492+'\x20required\x20from\x20'+_0x2a00d8;

},ig['$']('head')[0x0]['appendChild'](_0x53e9ea);

},'_execModules':function(){
for(var _0x3a8675=!0x1,_0x30da53=0x0;
_0x30da53<ig['_loadQueue']['length'];
_0x30da53++){
for(var _0x2233be=ig['_loadQueue'][_0x30da53],_0x327d1f=!0x0,_0x4aa07c=0x0;
_0x4aa07c<_0x2233be['requires']['length'];
_0x4aa07c++){
var _0x13a650=_0x2233be['requires'][_0x4aa07c];
ig['modules'][_0x13a650]?ig['modules'][_0x13a650]['loaded']||(_0x327d1f=!0x1):(_0x327d1f=!0x1,ig['_loadScript'](_0x13a650,_0x2233be['name']));

}_0x327d1f&&_0x2233be['body']&&(ig['_loadQueue']['splice'](_0x30da53,0x1),_0x2233be['loaded']=!0x0,_0x2233be['body'](),_0x3a8675=!0x0,_0x30da53--);

}if(_0x3a8675)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x3a8675=[];
for(_0x30da53=0x0;
_0x30da53<ig['_loadQueue']['length'];
_0x30da53++){
_0x327d1f=[],_0x13a650=ig['_loadQueue'][_0x30da53]['requires'];
for(_0x4aa07c=0x0;
_0x4aa07c<_0x13a650['length'];
_0x4aa07c++)_0x2233be=ig['modules'][_0x13a650[_0x4aa07c]],(!_0x2233be||!_0x2233be['loaded'])&&_0x327d1f['push'](_0x13a650[_0x4aa07c]);
_0x3a8675['push'](ig['_loadQueue'][_0x30da53]['name']+'\x20(requires:\x20'+_0x327d1f['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x3a8675['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x4ba7ab['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x4ba7ab['innerWidth'],'height':_0x4ba7ab['innerHeight']
},ig['ua']['screen']={
'width':_0x4ba7ab['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4ba7ab['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x4ba7ab||_0x4ba7ab['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4ba7ab['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x4ba7ab,'requestAnimationFrame');
if(_0x4ba7ab['requestAnimationFrame']){
var _0x3fadd1=0x1,_0x3dedfa={

};
_0x4ba7ab['ig']['setAnimation']=function(_0xacb33,_0x3c63b4){
var _0x3f5e2f=_0x3fadd1++;
_0x3dedfa[_0x3f5e2f]=!0x0;
var _0x2e66d5=function(){
_0x3dedfa[_0x3f5e2f]&&(_0x4ba7ab['requestAnimationFrame'](_0x2e66d5,_0x3c63b4),_0xacb33());

};
return _0x4ba7ab['requestAnimationFrame'](_0x2e66d5,_0x3c63b4),_0x3f5e2f;

},_0x4ba7ab['ig']['clearAnimation']=function(_0xfd5d60){
delete _0x3dedfa[_0xfd5d60];

};

}else _0x4ba7ab['ig']['setAnimation']=function(_0x535d56){
return _0x4ba7ab['setInterval'](_0x535d56,0x3e8/0x3c);

},_0x4ba7ab['ig']['clearAnimation']=function(_0x5410d9){
_0x4ba7ab['clearInterval'](_0x5410d9);

};
var _0x4937e0=!0x1,_0x2b964d=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x29e59f=0x0;
_0x4ba7ab['ig']['Class']=function(){

};
var _0x1cecdf=function(_0x569913){
var _0x12d922=this['prototype'],_0x22c2a3={

},_0xc91762;
for(_0xc91762 in _0x569913)'function'==typeof _0x569913[_0xc91762]&&'function'==typeof _0x12d922[_0xc91762]&&_0x2b964d['test'](_0x569913[_0xc91762])?(_0x22c2a3[_0xc91762]=_0x12d922[_0xc91762],_0x12d922[_0xc91762]=function(_0xe49ef0,_0x40fbc5){
return function(){
var _0x5671f0=this['parent'];
this['parent']=_0x22c2a3[_0xe49ef0];
var _0xe1b8d6=_0x40fbc5['apply'](this,arguments);
return this['parent']=_0x5671f0,_0xe1b8d6;

};

}(_0xc91762,_0x569913[_0xc91762])):_0x12d922[_0xc91762]=_0x569913[_0xc91762];

};
_0x4ba7ab['ig']['Class']['extend']=function(_0x46c5aa){
function _0x50d6c0(){
if(!_0x4937e0){
if(this['staticInstantiate']){
var _0x10d466=this['staticInstantiate']['apply'](this,arguments);
if(_0x10d466)return _0x10d466;

}for(var _0x554fd5 in this)'object'==typeof this[_0x554fd5]&&(this[_0x554fd5]=ig['copy'](this[_0x554fd5]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x52a337=this['prototype'];
_0x4937e0=!0x0;
var _0x152960=new this();
_0x4937e0=!0x1;
for(var _0x63ae46 in _0x46c5aa)_0x152960[_0x63ae46]='function'==typeof _0x46c5aa[_0x63ae46]&&'function'==typeof _0x52a337[_0x63ae46]&&_0x2b964d['test'](_0x46c5aa[_0x63ae46])?function(_0x16bf4f,_0x40075f){
return function(){
var _0x16b2d2=this['parent'];
this['parent']=_0x52a337[_0x16bf4f];
var _0x2a6419=_0x40075f['apply'](this,arguments);
return this['parent']=_0x16b2d2,_0x2a6419;

};

}(_0x63ae46,_0x46c5aa[_0x63ae46]):_0x46c5aa[_0x63ae46];
return _0x50d6c0['prototype']=_0x152960,_0x50d6c0['prototype']['constructor']=_0x50d6c0,_0x50d6c0['extend']=_0x4ba7ab['ig']['Class']['extend'],_0x50d6c0['inject']=_0x1cecdf,_0x50d6c0['classId']=_0x152960['classId']=++_0x29e59f,_0x50d6c0;

},_0x4ba7ab['ImpactMixin']&&ig['merge'](ig,_0x4ba7ab['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x19767f){
return ig['Image']['cache'][_0x19767f]||null;

},'init':function(_0x4221d1){
this['path']=_0x4221d1,this['load']();

},'load':function(_0x15f428){
this['loaded']?_0x15f428&&_0x15f428(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x15f428||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x178aa6){
var _0x309e2d=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1d7c45=this['width']*_0x178aa6,_0x397338=this['height']*_0x178aa6,_0x266bd8=ig['$new']('canvas');
_0x266bd8['width']=_0x1d7c45,_0x266bd8['height']=_0x397338;
for(var _0x4717ce=_0x266bd8['getContext']('2d'),_0xe000d6=_0x4717ce['getImageData'](0x0,0x0,_0x1d7c45,_0x397338),_0x131027=0x0;
_0x131027<_0x397338;
_0x131027++)for(var _0x59337e=0x0;
_0x59337e<_0x1d7c45;
_0x59337e++){
var _0x439148=0x4*(Math['floor'](_0x131027/_0x178aa6)*this['width']+Math['floor'](_0x59337e/_0x178aa6)),_0x580b55=0x4*(_0x131027*_0x1d7c45+_0x59337e);
_0xe000d6['data'][_0x580b55]=_0x309e2d['data'][_0x439148],_0xe000d6['data'][_0x580b55+0x1]=_0x309e2d['data'][_0x439148+0x1],_0xe000d6['data'][_0x580b55+0x2]=_0x309e2d['data'][_0x439148+0x2],_0xe000d6['data'][_0x580b55+0x3]=_0x309e2d['data'][_0x439148+0x3];

}_0x4717ce['putImageData'](_0xe000d6,0x0,0x0),this['data']=_0x266bd8;

},'draw':function(_0x5f1852,_0xbe0716,_0x5ce6e7,_0x51ddf2,_0x861082,_0x2c0954){
if(this['loaded']){
var _0x59ac87=ig['system']['scale'];
_0x861082=(_0x861082?_0x861082:this['width'])*_0x59ac87,_0x2c0954=(_0x2c0954?_0x2c0954:this['height'])*_0x59ac87,ig['system']['context']['drawImage'](this['data'],_0x5ce6e7?_0x5ce6e7*_0x59ac87:0x0,_0x51ddf2?_0x51ddf2*_0x59ac87:0x0,_0x861082,_0x2c0954,ig['system']['getDrawPos'](_0x5f1852),ig['system']['getDrawPos'](_0xbe0716),_0x861082,_0x2c0954),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x269d5e,_0x3de8e6,_0x4b1368,_0x5b7af6,_0x5a0fd0,_0x32f46c,_0x49c496){
_0x5a0fd0=_0x5a0fd0?_0x5a0fd0:_0x5b7af6;
if(this['loaded']&&!(_0x5b7af6>this['width']||_0x5a0fd0>this['height'])){
var _0xe67925=ig['system']['scale'],_0x136771=Math['floor'](_0x5b7af6*_0xe67925),_0xaed3e0=Math['floor'](_0x5a0fd0*_0xe67925),_0x4aaa0a=_0x32f46c?-0x1:0x1,_0x1b4eaa=_0x49c496?-0x1:0x1;
if(_0x32f46c||_0x49c496)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x4aaa0a,_0x1b4eaa);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x4b1368*_0x5b7af6)%this['width']*_0xe67925,Math['floor'](_0x4b1368*_0x5b7af6/this['width'])*_0x5a0fd0*_0xe67925,_0x136771,_0xaed3e0,ig['system']['getDrawPos'](_0x269d5e)*_0x4aaa0a-(_0x32f46c?_0x136771:0x0),ig['system']['getDrawPos'](_0x3de8e6)*_0x1b4eaa-(_0x49c496?_0xaed3e0:0x0),_0x136771,_0xaed3e0),(_0x32f46c||_0x49c496)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x9e4bae in ig['Image']['cache'])ig['Image']['cache'][_0x9e4bae]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x5331e1){
this['_loadMetrics'](this['data']),this['parent'](_0x5331e1);

},'widthForString':function(_0x1d5fbf){
if(-0x1!==_0x1d5fbf['indexOf']('\x0a')){
_0x1d5fbf=_0x1d5fbf['split']('\x0a');
for(var _0x2fe55e=0x0,_0x34360c=0x0;
_0x34360c<_0x1d5fbf['length'];
_0x34360c++)_0x2fe55e=Math['max'](_0x2fe55e,this['_widthForLine'](_0x1d5fbf[_0x34360c]));
return _0x2fe55e;

}return this['_widthForLine'](_0x1d5fbf);

},'_widthForLine':function(_0xe35f39){
for(var _0x276b40=0x0,_0x159aeb=0x0;
_0x159aeb<_0xe35f39['length'];
_0x159aeb++)_0x276b40+=this['widthMap'][_0xe35f39['charCodeAt'](_0x159aeb)-this['firstChar']]+this['letterSpacing'];
return _0x276b40;

},'heightForString':function(_0x427d69){
return _0x427d69['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x26b531,_0x454ecc,_0x969e48,_0x3c9d0f){
'string'!=typeof _0x26b531&&(_0x26b531=_0x26b531['toString']());
if(-0x1!==_0x26b531['indexOf']('\x0a')){
_0x26b531=_0x26b531['split']('\x0a');
for(var _0x5a2716=this['height']+this['lineSpacing'],_0x266140=0x0;
_0x266140<_0x26b531['length'];
_0x266140++)this['draw'](_0x26b531[_0x266140],_0x454ecc,_0x969e48+_0x266140*_0x5a2716,_0x3c9d0f);

}else{
if(_0x3c9d0f==ig['Font']['ALIGN']['RIGHT']||_0x3c9d0f==ig['Font']['ALIGN']['CENTER'])_0x266140=this['_widthForLine'](_0x26b531),_0x454ecc-=_0x3c9d0f==ig['Font']['ALIGN']['CENTER']?_0x266140/0x2:_0x266140;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x266140=0x0;
_0x266140<_0x26b531['length'];
_0x266140++)_0x3c9d0f=_0x26b531['charCodeAt'](_0x266140),_0x454ecc+=this['_drawChar'](_0x3c9d0f-this['firstChar'],_0x454ecc,_0x969e48);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x26b531['length'];

}
},'_drawChar':function(_0x33ab7b,_0xe4b24e,_0x1a9756){
if(!this['loaded']||0x0>_0x33ab7b||_0x33ab7b>=this['indices']['length'])return 0x0;
var _0x59ad19=ig['system']['scale'],_0x26db2f=this['widthMap'][_0x33ab7b]*_0x59ad19,_0x4bba4a=(this['height']-0x2)*_0x59ad19;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x33ab7b]*_0x59ad19,0x0,_0x26db2f,_0x4bba4a,ig['system']['getDrawPos'](_0xe4b24e),ig['system']['getDrawPos'](_0x1a9756),_0x26db2f,_0x4bba4a),this['widthMap'][_0x33ab7b]+this['letterSpacing'];

},'_loadMetrics':function(_0x197bce){
this['height']=_0x197bce['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x3f13ac=ig['getImagePixels'](_0x197bce,0x0,_0x197bce['height']-0x1,_0x197bce['width'],0x1),_0x17c135=0x0,_0x56322d=0x0,_0x9934bb=0x0;
_0x9934bb<_0x197bce['width'];
_0x9934bb++){
var _0x4dc4ea=0x4*_0x9934bb+0x3;
0x7f<_0x3f13ac['data'][_0x4dc4ea]?_0x56322d++:0x80>_0x3f13ac['data'][_0x4dc4ea]&&_0x56322d&&(this['widthMap']['push'](_0x56322d),this['indices']['push'](_0x9934bb-_0x56322d),_0x17c135++,_0x56322d=0x0);

}this['widthMap']['push'](_0x56322d),this['indices']['push'](_0x9934bb-_0x56322d);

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
for(var _0x7370d9=new Audio(),_0x2bac45=0x0;
_0x2bac45<ig['Sound']['use']['length'];
_0x2bac45++){
var _0x23919f=ig['Sound']['use'][_0x2bac45];
if(_0x7370d9['canPlayType'](_0x23919f['mime'])){
this['format']=_0x23919f;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x4714c4,_0x7db2c3,_0x3b0b2f){
var _0x1466bc=ig['prefix']+_0x4714c4['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x4714c4]){
if(_0x7db2c3&&this['clips'][_0x4714c4]['length']<ig['Sound']['channels'])for(_0x7db2c3=this['clips'][_0x4714c4]['length'];
_0x7db2c3<ig['Sound']['channels'];
_0x7db2c3++){
var _0x281012=new Audio(_0x1466bc);
_0x281012['load'](),this['clips'][_0x4714c4]['push'](_0x281012);

}return this['clips'][_0x4714c4][0x0];

}var _0x18b930=new Audio(_0x1466bc);
_0x3b0b2f&&(_0x18b930['addEventListener']('canplaythrough',function _0x2231fb(_0x3a2fba){
_0x18b930['removeEventListener']('canplaythrough',_0x2231fb,!0x1),_0x3b0b2f(_0x4714c4,!0x0,_0x3a2fba);

},!0x1),_0x18b930['addEventListener']('error',function(_0x442241){
_0x3b0b2f(_0x4714c4,!0x1,_0x442241);

},!0x1)),_0x18b930['preload']='auto',_0x18b930['load'](),this['clips'][_0x4714c4]=[_0x18b930];
if(_0x7db2c3){
for(_0x7db2c3=0x1;
_0x7db2c3<ig['Sound']['channels'];
_0x7db2c3++)_0x281012=new Audio(_0x1466bc),_0x281012['load'](),this['clips'][_0x4714c4]['push'](_0x281012);

}return _0x18b930;

},'get':function(_0x167c83){
_0x167c83=this['clips'][_0x167c83];
for(var _0x2224ce=0x0,_0x194f6a;
_0x194f6a=_0x167c83[_0x2224ce++];
)if(_0x194f6a['paused']||_0x194f6a['ended'])return _0x194f6a['ended']&&(_0x194f6a['currentTime']=0x0),_0x194f6a;
return _0x167c83[0x0]['pause'](),_0x167c83[0x0]['currentTime']=0x0,_0x167c83[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x39baba,_0x4eb17f){
if(ig['Sound']['enabled']){
var _0x1e62e0=ig['soundManager']['load'](_0x39baba instanceof ig['Sound']?_0x39baba['path']:_0x39baba,!0x1);
_0x1e62e0['loop']=this['_loop'],_0x1e62e0['volume']=this['_volume'],_0x1e62e0['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x1e62e0),_0x4eb17f&&(this['namedTracks'][_0x4eb17f]=_0x1e62e0),this['currentTrack']||(this['currentTrack']=_0x1e62e0);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x14a8c4){
if(_0x14a8c4&&this['namedTracks'][_0x14a8c4])_0x14a8c4=this['namedTracks'][_0x14a8c4],_0x14a8c4!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x14a8c4);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1d54ab){
this['_loop']=_0x1d54ab;
for(var _0x511113 in this['tracks'])this['tracks'][_0x511113]['loop']=_0x1d54ab;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0xe76105){
this['_volume']=_0xe76105['limit'](0x0,0x1);
for(var _0x27dfba in this['tracks'])this['tracks'][_0x27dfba]['volume']=this['_volume'];

},'fadeOut':function(_0x1ea8ef){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x1ea8ef),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x2a1dd0=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x2a1dd0?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x2a1dd0;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x1fe60e,_0x17e562){
this['path']=_0x1fe60e,this['multiChannel']=!0x1!==_0x17e562,this['load']();

},'load':function(_0x407fe5){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x407fe5):ig['addResource'](this):_0x407fe5&&_0x407fe5(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x139d87,_0x4d27c4){
this['gameClass']=_0x139d87,this['resources']=_0x4d27c4,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x297451=0x0;
_0x297451<this['resources']['length'];
_0x297451++)this['_unloaded']['push'](this['resources'][_0x297451]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x533f47=0x0;
_0x533f47<this['resources']['length'];
_0x533f47++)this['loadResource'](this['resources'][_0x533f47]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x26827e){
_0x26827e['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x392b24,_0x2cf44e){
if(_0x2cf44e)this['_unloaded']['erase'](_0x392b24);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x392b24;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x3c884a){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x3c884a||0x0;

},'set':function(_0x816f38){
this['target']=_0x816f38||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x111c1e=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x111c1e;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x5dbe2f=Date['now']();
ig['Timer']['time']+=Math['min']((_0x5dbe2f-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x5dbe2f;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x5c2fa5,_0x53f8d6,_0x3ad5e1,_0x5d78ff,_0x4679ec){
this['fps']=_0x53f8d6,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x5c2fa5),this['resize'](_0x3ad5e1,_0x5d78ff,_0x4679ec),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x1e0160,_0x147a53,_0x466d8d){
this['width']=_0x1e0160,this['height']=_0x147a53,this['scale']=_0x466d8d||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x1094db){
this['running']?this['newGameClass']=_0x1094db:this['setGameNow'](_0x1094db);

},'setGameNow':function(_0x4427f1){
ig['game']=new _0x4427f1(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x535c95){
if('function'==typeof _0x535c95['run'])this['delegate']=_0x535c95,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x252ce9){
this['context']['fillStyle']=_0x252ce9,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x51f5ca){
return Math['round'](_0x51f5ca)*this['scale'];

},'SMOOTH':function(_0x52deb4){
return Math['round'](_0x52deb4*this['scale']);

},'SUBPIXEL':function(_0x5dbe05){
return _0x5dbe05*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x16cbfc,_0x3436a1){
ig['setVendorAttribute'](_0x3436a1,'imageSmoothingEnabled',!0x1),_0x16cbfc['style']['imageRendering']='-moz-crisp-edges',_0x16cbfc['style']['imageRendering']='-o-crisp-edges',_0x16cbfc['style']['imageRendering']='-webkit-optimize-contrast',_0x16cbfc['style']['imageRendering']='crisp-edges',_0x16cbfc['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2d58be,_0xcb8a56){
ig['setVendorAttribute'](_0xcb8a56,'imageSmoothingEnabled',!0x0),_0x2d58be['style']['imageRendering']='',_0x2d58be['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x224387){
var _0x34a6ab=this['bindings'][0x0>_0x224387['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x34a6ab&&(this['actions'][_0x34a6ab]=!0x0,this['presses'][_0x34a6ab]=!0x0,this['delayedKeyup'][_0x34a6ab]=!0x0,_0x224387['stopPropagation'](),_0x224387['preventDefault']());

},'mousemove':function(_0x23ab08){
var _0xa0d744=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x2783e2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2783e2=ig['system']['canvas']['getBoundingClientRect']()),_0x23ab08=_0x23ab08['touches']?_0x23ab08['touches'][0x0]:_0x23ab08,this['mouse']['x']=(_0x23ab08['clientX']-_0x2783e2['left'])/_0xa0d744,this['mouse']['y']=(_0x23ab08['clientY']-_0x2783e2['top'])/_0xa0d744;

},'contextmenu':function(_0x471bff){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x471bff['stopPropagation'](),_0x471bff['preventDefault']());

},'keydown':function(_0xea5401){
var _0x54acc8=_0xea5401['target']['tagName'];
if(!('INPUT'==_0x54acc8||'TEXTAREA'==_0x54acc8)){
if(_0x54acc8='keydown'==_0xea5401['type']?_0xea5401['keyCode']:0x2==_0xea5401['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x54acc8&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0xea5401['type']||'mousedown'==_0xea5401['type'])&&this['mousemove'](_0xea5401),_0x54acc8=this['bindings'][_0x54acc8])this['actions'][_0x54acc8]=!0x0,this['locks'][_0x54acc8]||(this['presses'][_0x54acc8]=!0x0,this['locks'][_0x54acc8]=!0x0),_0xea5401['preventDefault']();

}
},'keyup':function(_0x129dbe){
var _0x4e081c=_0x129dbe['target']['tagName'];
if(!('INPUT'==_0x4e081c||'TEXTAREA'==_0x4e081c)){
if(_0x4e081c=this['bindings']['keyup'==_0x129dbe['type']?_0x129dbe['keyCode']:0x2==_0x129dbe['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x4e081c]=!0x0,_0x129dbe['preventDefault']();

}
},'devicemotion':function(_0x3408dd){
this['accel']=_0x3408dd['accelerationIncludingGravity'];

},'bind':function(_0x273be7,_0xdf6dc1){
0x0>_0x273be7?this['initMouse']():0x0<_0x273be7&&this['initKeyboard'](),this['bindings'][_0x273be7]=_0xdf6dc1;

},'bindTouch':function(_0x56aa5a,_0x2927ba){
var _0x556afe=ig['$'](_0x56aa5a),_0x5dd50c=this;
_0x556afe['addEventListener']('touchstart',function(_0x1e3e59){
_0x5dd50c['touchStart'](_0x1e3e59,_0x2927ba);

},!0x1),_0x556afe['addEventListener']('touchend',function(_0x5a544a){
_0x5dd50c['touchEnd'](_0x5a544a,_0x2927ba);

},!0x1),_0x556afe['addEventListener']('MSPointerDown',function(_0x400c7b){
_0x5dd50c['touchStart'](_0x400c7b,_0x2927ba);

},!0x1),_0x556afe['addEventListener']('MSPointerUp',function(_0x40e06c){
_0x5dd50c['touchEnd'](_0x40e06c,_0x2927ba);

},!0x1);

},'unbind':function(_0x198eac){
this['delayedKeyup'][this['bindings'][_0x198eac]]=!0x0,this['bindings'][_0x198eac]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x49368c){
return this['actions'][_0x49368c];

},'pressed':function(_0x1f934e){
return this['presses'][_0x1f934e];

},'released':function(_0x3a7490){
return!!this['delayedKeyup'][_0x3a7490];

},'clearPressed':function(){
for(var _0xbb31ca in this['delayedKeyup'])this['actions'][_0xbb31ca]=!0x1,this['locks'][_0xbb31ca]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x58702c,_0x3cc2be){
return this['actions'][_0x3cc2be]=!0x0,this['presses'][_0x3cc2be]=!0x0,_0x58702c['stopPropagation'](),_0x58702c['preventDefault'](),!0x1;

},'touchEnd':function(_0x486946,_0x4690c6){
return this['delayedKeyup'][_0x4690c6]=!0x0,_0x486946['stopPropagation'](),_0x486946['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x4f652c,_0x5e64e6,_0x3500a1,_0xd17b0f,_0x2e84d7,_0x2cd4ef,_0x33004d){
ig['system']=new ig['System'](_0x4f652c,_0x3500a1,_0xd17b0f,_0x2e84d7,_0x2cd4ef||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x33004d||ig['Loader'])(_0x5e64e6,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x1653ba,_0x45f510,_0x2d0c91){
this['width']=_0x45f510,this['height']=_0x2d0c91,this['image']=new ig['Image'](_0x1653ba);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x16e631,_0x2d0f11,_0x59f44e,_0x44408f){
this['sheet']=_0x16e631,this['pivot']={
'x':_0x16e631['width']/0x2,'y':_0x16e631['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x2d0f11,this['sequence']=_0x59f44e,this['stop']=!!_0x44408f,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x2a423b){
this['timer']['set'](this['frameTime']*-_0x2a423b-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x1f235e=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x1f235e/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x1f235e%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x59b83e,_0x3bda2b){
var _0x5d95b1=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x59b83e>ig['system']['width']||_0x3bda2b>ig['system']['height']||(0x0>_0x59b83e+_0x5d95b1||0x0>_0x3bda2b+_0x5d95b1)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x59b83e,_0x3bda2b,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x59b83e+this['pivot']['x']),ig['system']['getDrawPos'](_0x3bda2b+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x1a9317,_0x5e06c8,_0x2c9b1a){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x1a9317,this['pos']['y']=this['last']['y']=_0x5e06c8,ig['merge'](this,_0x2c9b1a);

},'reset':function(_0x2e26cb,_0x25549b,_0xebf6ed){
var _0x53060c=this['constructor']['prototype'];
this['pos']['x']=_0x2e26cb,this['pos']['y']=_0x25549b,this['last']['x']=_0x2e26cb,this['last']['y']=_0x25549b,this['vel']['x']=_0x53060c['vel']['x'],this['vel']['y']=_0x53060c['vel']['y'],this['accel']['x']=_0x53060c['accel']['x'],this['accel']['y']=_0x53060c['accel']['y'],this['health']=_0x53060c['health'],this['_killed']=_0x53060c['_killed'],this['standing']=_0x53060c['standing'],this['type']=_0x53060c['type'],this['checkAgainst']=_0x53060c['checkAgainst'],this['collides']=_0x53060c['collides'],ig['merge'](this,_0xebf6ed);

},'addAnim':function(_0x26b8a8,_0x2627f5,_0x13b283,_0x59f404){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x26b8a8+'\x20to.';
return _0x2627f5=new ig['Animation'](this['animSheet'],_0x2627f5,_0x13b283,_0x59f404),this['anims'][_0x26b8a8]=_0x2627f5,this['currentAnim']||(this['currentAnim']=_0x2627f5),_0x2627f5;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0xd10dae=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0xd10dae),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x1afe04,_0x594ff1,_0x198225,_0x1ee4a2){
return _0x594ff1?(_0x1afe04+_0x594ff1*ig['system']['tick'])['limit'](-_0x1ee4a2,_0x1ee4a2):_0x198225?(_0x594ff1=_0x198225*ig['system']['tick'],0x0<_0x1afe04-_0x594ff1?_0x1afe04-_0x594ff1:0x0>_0x1afe04+_0x594ff1?_0x1afe04+_0x594ff1:0x0):_0x1afe04['limit'](-_0x1ee4a2,_0x1ee4a2);

},'handleMovementTrace':function(_0x401a2c){
this['standing']=!0x1,_0x401a2c['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x401a2c['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x401a2c['collision']['slope']){
var _0x396748=_0x401a2c['collision']['slope'];
if(0x0<this['bounciness']){
var _0x22ea10=this['vel']['x']*_0x396748['nx']+this['vel']['y']*_0x396748['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x396748['nx']*_0x22ea10)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x396748['ny']*_0x22ea10)*this['bounciness'];

}else _0x22ea10=(this['vel']['x']*_0x396748['x']+this['vel']['y']*_0x396748['y'])/(_0x396748['x']*_0x396748['x']+_0x396748['y']*_0x396748['y']),this['vel']['x']=_0x396748['x']*_0x22ea10,this['vel']['y']=_0x396748['y']*_0x22ea10,_0x396748=Math['atan2'](_0x396748['x'],_0x396748['y']),_0x396748>this['slopeStanding']['min']&&_0x396748<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x401a2c['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x9cfd74){
this['health']-=_0x9cfd74,0x0>=this['health']&&this['kill']();

},'touches':function(_0x4bd001){
return!(this['pos']['x']>=_0x4bd001['pos']['x']+_0x4bd001['size']['x']||this['pos']['x']+this['size']['x']<=_0x4bd001['pos']['x']||this['pos']['y']>=_0x4bd001['pos']['y']+_0x4bd001['size']['y']||this['pos']['y']+this['size']['y']<=_0x4bd001['pos']['y']);

},'distanceTo':function(_0xcdfe33){
var _0x8f2758=this['pos']['x']+this['size']['x']/0x2-(_0xcdfe33['pos']['x']+_0xcdfe33['size']['x']/0x2);
return _0xcdfe33=this['pos']['y']+this['size']['y']/0x2-(_0xcdfe33['pos']['y']+_0xcdfe33['size']['y']/0x2),Math['sqrt'](_0x8f2758*_0x8f2758+_0xcdfe33*_0xcdfe33);

},'angleTo':function(_0x3d3155){
return Math['atan2'](_0x3d3155['pos']['y']+_0x3d3155['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3d3155['pos']['x']+_0x3d3155['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x48547f,_0x19d3fe){
_0x48547f['checkAgainst']&_0x19d3fe['type']&&_0x48547f['check'](_0x19d3fe),_0x19d3fe['checkAgainst']&_0x48547f['type']&&_0x19d3fe['check'](_0x48547f),_0x48547f['collides']&&_0x19d3fe['collides']&&_0x48547f['collides']+_0x19d3fe['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x48547f,_0x19d3fe);

},ig['Entity']['solveCollision']=function(_0x2e76b7,_0x38cf4a){
var _0x2f31f2=null;
if(_0x2e76b7['collides']==ig['Entity']['COLLIDES']['LITE']||_0x38cf4a['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2f31f2=_0x2e76b7;
else{
if(_0x38cf4a['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2e76b7['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2f31f2=_0x38cf4a;

}_0x2e76b7['last']['x']+_0x2e76b7['size']['x']>_0x38cf4a['last']['x']&&_0x2e76b7['last']['x']<_0x38cf4a['last']['x']+_0x38cf4a['size']['x']?(_0x2e76b7['last']['y']<_0x38cf4a['last']['y']?ig['Entity']['seperateOnYAxis'](_0x2e76b7,_0x38cf4a,_0x2f31f2):ig['Entity']['seperateOnYAxis'](_0x38cf4a,_0x2e76b7,_0x2f31f2),_0x2e76b7['collideWith'](_0x38cf4a,'y'),_0x38cf4a['collideWith'](_0x2e76b7,'y')):_0x2e76b7['last']['y']+_0x2e76b7['size']['y']>_0x38cf4a['last']['y']&&_0x2e76b7['last']['y']<_0x38cf4a['last']['y']+_0x38cf4a['size']['y']&&(_0x2e76b7['last']['x']<_0x38cf4a['last']['x']?ig['Entity']['seperateOnXAxis'](_0x2e76b7,_0x38cf4a,_0x2f31f2):ig['Entity']['seperateOnXAxis'](_0x38cf4a,_0x2e76b7,_0x2f31f2),_0x2e76b7['collideWith'](_0x38cf4a,'x'),_0x38cf4a['collideWith'](_0x2e76b7,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x532737,_0x53b21d,_0x3442fb){
var _0x5dc201=_0x532737['pos']['x']+_0x532737['size']['x']-_0x53b21d['pos']['x'];
_0x3442fb?(_0x3442fb['vel']['x']=-_0x3442fb['vel']['x']*_0x3442fb['bounciness']+(_0x532737===_0x3442fb?_0x53b21d:_0x532737)['vel']['x'],_0x53b21d=ig['game']['collisionMap']['trace'](_0x3442fb['pos']['x'],_0x3442fb['pos']['y'],_0x3442fb==_0x532737?-_0x5dc201:_0x5dc201,0x0,_0x3442fb['size']['x'],_0x3442fb['size']['y']),_0x3442fb['pos']['x']=_0x53b21d['pos']['x']):(_0x3442fb=(_0x532737['vel']['x']-_0x53b21d['vel']['x'])/0x2,_0x532737['vel']['x']=-_0x3442fb,_0x53b21d['vel']['x']=_0x3442fb,_0x3442fb=ig['game']['collisionMap']['trace'](_0x532737['pos']['x'],_0x532737['pos']['y'],-_0x5dc201/0x2,0x0,_0x532737['size']['x'],_0x532737['size']['y']),_0x532737['pos']['x']=Math['floor'](_0x3442fb['pos']['x']),_0x532737=ig['game']['collisionMap']['trace'](_0x53b21d['pos']['x'],_0x53b21d['pos']['y'],_0x5dc201/0x2,0x0,_0x53b21d['size']['x'],_0x53b21d['size']['y']),_0x53b21d['pos']['x']=Math['ceil'](_0x532737['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x468bed,_0x4550f1,_0x379a64){
var _0x1a9c05=_0x468bed['pos']['y']+_0x468bed['size']['y']-_0x4550f1['pos']['y'];
if(_0x379a64){
_0x4550f1=_0x468bed===_0x379a64?_0x4550f1:_0x468bed,_0x379a64['vel']['y']=-_0x379a64['vel']['y']*_0x379a64['bounciness']+_0x4550f1['vel']['y'];
var _0x3ac274=0x0;
_0x379a64==_0x468bed&&Math['abs'](_0x379a64['vel']['y']-_0x4550f1['vel']['y'])<_0x379a64['minBounceVelocity']&&(_0x379a64['standing']=!0x0,_0x3ac274=_0x4550f1['vel']['x']*ig['system']['tick']),_0x468bed=ig['game']['collisionMap']['trace'](_0x379a64['pos']['x'],_0x379a64['pos']['y'],_0x3ac274,_0x379a64==_0x468bed?-_0x1a9c05:_0x1a9c05,_0x379a64['size']['x'],_0x379a64['size']['y']),_0x379a64['pos']['y']=_0x468bed['pos']['y'],_0x379a64['pos']['x']=_0x468bed['pos']['x'];

}else ig['game']['gravity']&&(_0x4550f1['standing']||0x0<_0x468bed['vel']['y'])?(_0x379a64=ig['game']['collisionMap']['trace'](_0x468bed['pos']['x'],_0x468bed['pos']['y'],0x0,-(_0x468bed['pos']['y']+_0x468bed['size']['y']-_0x4550f1['pos']['y']),_0x468bed['size']['x'],_0x468bed['size']['y']),_0x468bed['pos']['y']=_0x379a64['pos']['y'],0x0<_0x468bed['bounciness']&&_0x468bed['vel']['y']>_0x468bed['minBounceVelocity']?_0x468bed['vel']['y']*=-_0x468bed['bounciness']:(_0x468bed['standing']=!0x0,_0x468bed['vel']['y']=0x0)):(_0x379a64=(_0x468bed['vel']['y']-_0x4550f1['vel']['y'])/0x2,_0x468bed['vel']['y']=-_0x379a64,_0x4550f1['vel']['y']=_0x379a64,_0x3ac274=_0x4550f1['vel']['x']*ig['system']['tick'],_0x379a64=ig['game']['collisionMap']['trace'](_0x468bed['pos']['x'],_0x468bed['pos']['y'],_0x3ac274,-_0x1a9c05/0x2,_0x468bed['size']['x'],_0x468bed['size']['y']),_0x468bed['pos']['y']=_0x379a64['pos']['y'],_0x468bed=ig['game']['collisionMap']['trace'](_0x4550f1['pos']['x'],_0x4550f1['pos']['y'],0x0,_0x1a9c05/0x2,_0x4550f1['size']['x'],_0x4550f1['size']['y']),_0x4550f1['pos']['y']=_0x468bed['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x469bd6,_0x572633){
this['tilesize']=_0x469bd6,this['data']=_0x572633,this['height']=_0x572633['length'],this['width']=_0x572633[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x26db7a,_0x26cd7a){
var _0x3bb2ce=Math['floor'](_0x26db7a/this['tilesize']),_0x995af5=Math['floor'](_0x26cd7a/this['tilesize']);
return 0x0<=_0x3bb2ce&&_0x3bb2ce<this['width']&&0x0<=_0x995af5&&_0x995af5<this['height']?this['data'][_0x995af5][_0x3bb2ce]:0x0;

},'setTile':function(_0x21e428,_0x3f6fc7,_0x207cdb){
_0x21e428=Math['floor'](_0x21e428/this['tilesize']),_0x3f6fc7=Math['floor'](_0x3f6fc7/this['tilesize']),0x0<=_0x21e428&&_0x21e428<this['width']&&0x0<=_0x3f6fc7&&_0x3f6fc7<this['height']&&(this['data'][_0x3f6fc7][_0x21e428]=_0x207cdb);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x3483a3,_0xe57781,_0x5773a9){
this['parent'](_0x3483a3,_0xe57781),this['tiledef']=_0x5773a9||ig['CollisionMap']['defaultTileDef'];
for(var _0x571e93 in this['tiledef'])_0x571e93|0x0>this['lastSlope']&&(this['lastSlope']=_0x571e93|0x0);

},'trace':function(_0x5d24b2,_0x152a6d,_0x2bb084,_0x4c538e,_0x34bee3,_0x1f53f2){
var _0x7c3721={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5d24b2,'y':_0x152a6d
},'tile':{
'x':0x0,'y':0x0
}
},_0x3e6d2d=Math['ceil'](Math['max'](Math['abs'](_0x2bb084),Math['abs'](_0x4c538e))/this['tilesize']);
if(0x1<_0x3e6d2d){
for(var _0x2f4759=_0x2bb084/_0x3e6d2d,_0x2e122a=_0x4c538e/_0x3e6d2d,_0x2a8a9e=0x0;
_0x2a8a9e<_0x3e6d2d&&(_0x2f4759||_0x2e122a)&&!(this['_traceStep'](_0x7c3721,_0x5d24b2,_0x152a6d,_0x2f4759,_0x2e122a,_0x34bee3,_0x1f53f2,_0x2bb084,_0x4c538e,_0x2a8a9e),_0x5d24b2=_0x7c3721['pos']['x'],_0x152a6d=_0x7c3721['pos']['y'],_0x7c3721['collision']['x']&&(_0x2bb084=_0x2f4759=0x0),_0x7c3721['collision']['y']&&(_0x4c538e=_0x2e122a=0x0),_0x7c3721['collision']['slope']);
_0x2a8a9e++);

}else this['_traceStep'](_0x7c3721,_0x5d24b2,_0x152a6d,_0x2bb084,_0x4c538e,_0x34bee3,_0x1f53f2,_0x2bb084,_0x4c538e,0x0);
return _0x7c3721;

},'_traceStep':function(_0x2deeb1,_0x534d9e,_0x41f428,_0x240ceb,_0x44fb0b,_0x554a16,_0x395830,_0x587123,_0x30a69e,_0x30c983){
_0x2deeb1['pos']['x']+=_0x240ceb,_0x2deeb1['pos']['y']+=_0x44fb0b;
var _0x45f9d7=0x0;
if(_0x240ceb){
var _0x21adaf=0x0<_0x240ceb?_0x554a16:0x0,_0x3f5785=0x0>_0x240ceb?this['tilesize']:0x0,_0x45f9d7=Math['max'](Math['floor'](_0x41f428/this['tilesize']),0x0),_0x2d16e6=Math['min'](Math['ceil']((_0x41f428+_0x395830)/this['tilesize']),this['height']);
_0x240ceb=Math['floor']((_0x2deeb1['pos']['x']+_0x21adaf)/this['tilesize']);
var _0x1c22c0=Math['floor']((_0x534d9e+_0x21adaf)/this['tilesize']);
if(0x0<_0x30c983||_0x240ceb==_0x1c22c0||0x0>_0x1c22c0||_0x1c22c0>=this['width'])_0x1c22c0=-0x1;
if(0x0<=_0x240ceb&&_0x240ceb<this['width']){
for(var _0x2cf699=_0x45f9d7;
_0x2cf699<_0x2d16e6&&!(-0x1!=_0x1c22c0&&(_0x45f9d7=this['data'][_0x2cf699][_0x1c22c0],0x1<_0x45f9d7&&_0x45f9d7<=this['lastSlope']&&this['_checkTileDef'](_0x2deeb1,_0x45f9d7,_0x534d9e,_0x41f428,_0x587123,_0x30a69e,_0x554a16,_0x395830,_0x1c22c0,_0x2cf699)));
_0x2cf699++)if(_0x45f9d7=this['data'][_0x2cf699][_0x240ceb],0x1==_0x45f9d7||_0x45f9d7>this['lastSlope']||0x1<_0x45f9d7&&this['_checkTileDef'](_0x2deeb1,_0x45f9d7,_0x534d9e,_0x41f428,_0x587123,_0x30a69e,_0x554a16,_0x395830,_0x240ceb,_0x2cf699)){
if(0x1<_0x45f9d7&&_0x45f9d7<=this['lastSlope']&&_0x2deeb1['collision']['slope'])break;
_0x2deeb1['collision']['x']=!0x0,_0x2deeb1['tile']['x']=_0x45f9d7,_0x534d9e=_0x2deeb1['pos']['x']=_0x240ceb*this['tilesize']-_0x21adaf+_0x3f5785,_0x587123=0x0;
break;

}
}
}if(_0x44fb0b){
_0x21adaf=0x0<_0x44fb0b?_0x395830:0x0,_0x44fb0b=0x0>_0x44fb0b?this['tilesize']:0x0,_0x45f9d7=Math['max'](Math['floor'](_0x2deeb1['pos']['x']/this['tilesize']),0x0),_0x3f5785=Math['min'](Math['ceil']((_0x2deeb1['pos']['x']+_0x554a16)/this['tilesize']),this['width']),_0x2cf699=Math['floor']((_0x2deeb1['pos']['y']+_0x21adaf)/this['tilesize']),_0x2d16e6=Math['floor']((_0x41f428+_0x21adaf)/this['tilesize']);
if(0x0<_0x30c983||_0x2cf699==_0x2d16e6||0x0>_0x2d16e6||_0x2d16e6>=this['height'])_0x2d16e6=-0x1;
if(0x0<=_0x2cf699&&_0x2cf699<this['height']){
for(_0x240ceb=_0x45f9d7;
_0x240ceb<_0x3f5785&&!(-0x1!=_0x2d16e6&&(_0x45f9d7=this['data'][_0x2d16e6][_0x240ceb],0x1<_0x45f9d7&&_0x45f9d7<=this['lastSlope']&&this['_checkTileDef'](_0x2deeb1,_0x45f9d7,_0x534d9e,_0x41f428,_0x587123,_0x30a69e,_0x554a16,_0x395830,_0x240ceb,_0x2d16e6)));
_0x240ceb++)if(_0x45f9d7=this['data'][_0x2cf699][_0x240ceb],0x1==_0x45f9d7||_0x45f9d7>this['lastSlope']||0x1<_0x45f9d7&&this['_checkTileDef'](_0x2deeb1,_0x45f9d7,_0x534d9e,_0x41f428,_0x587123,_0x30a69e,_0x554a16,_0x395830,_0x240ceb,_0x2cf699)){
if(0x1<_0x45f9d7&&_0x45f9d7<=this['lastSlope']&&_0x2deeb1['collision']['slope'])break;
_0x2deeb1['collision']['y']=!0x0,_0x2deeb1['tile']['y']=_0x45f9d7,_0x2deeb1['pos']['y']=_0x2cf699*this['tilesize']-_0x21adaf+_0x44fb0b;
break;

}
}
}
},'_checkTileDef':function(_0x48d72f,_0x3127bb,_0x59a781,_0x2bf13c,_0x3530c8,_0x5e9ce9,_0x4f4cbf,_0x2c8f3d,_0x29101e,_0x25b4f5){
var _0xe39140=this['tiledef'][_0x3127bb];
if(!_0xe39140)return!0x1;
_0x3127bb=(_0xe39140[0x2]-_0xe39140[0x0])*this['tilesize'];
var _0x423c2e=(_0xe39140[0x3]-_0xe39140[0x1])*this['tilesize'],_0x378500=_0xe39140[0x4];
_0x4f4cbf=_0x59a781+_0x3530c8+(0x0>_0x423c2e?_0x4f4cbf:0x0)-(_0x29101e+_0xe39140[0x0])*this['tilesize'],_0x2c8f3d=_0x2bf13c+_0x5e9ce9+(0x0<_0x3127bb?_0x2c8f3d:0x0)-(_0x25b4f5+_0xe39140[0x1])*this['tilesize'];
if(0x0<_0x3127bb*_0x2c8f3d-_0x423c2e*_0x4f4cbf){
if(0x0>_0x3530c8*-_0x423c2e+_0x5e9ce9*_0x3127bb)return _0x378500;
_0x29101e=Math['sqrt'](_0x3127bb*_0x3127bb+_0x423c2e*_0x423c2e),_0x25b4f5=_0x423c2e/_0x29101e,_0x29101e=-_0x3127bb/_0x29101e;
var _0x4af4ad=_0x4f4cbf*_0x25b4f5+_0x2c8f3d*_0x29101e,_0xe39140=_0x25b4f5*_0x4af4ad,_0x4af4ad=_0x29101e*_0x4af4ad;
if(_0xe39140*_0xe39140+_0x4af4ad*_0x4af4ad>=_0x3530c8*_0x3530c8+_0x5e9ce9*_0x5e9ce9)return _0x378500||0.5>_0x3127bb*(_0x2c8f3d-_0x5e9ce9)-_0x423c2e*(_0x4f4cbf-_0x3530c8);
return _0x48d72f['pos']['x']=_0x59a781+_0x3530c8-_0xe39140,_0x48d72f['pos']['y']=_0x2bf13c+_0x5e9ce9-_0x4af4ad,_0x48d72f['collision']['slope']={
'x':_0x3127bb,'y':_0x423c2e,'nx':_0x25b4f5,'ny':_0x29101e
},!0x0;

}return!0x1;

}
});
var _0x366af1=0x1/0x3,_0xa2b7fc=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0xa2b7fc,!0x0],0x6:[0x0,_0xa2b7fc,0x1,_0x366af1,!0x0],0x7:[0x0,_0x366af1,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0xa2b7fc,0x1,0x1,0x0,!0x0],0x2b:[_0x366af1,0x1,_0xa2b7fc,0x0,!0x0],0x36:[0x0,0x1,_0x366af1,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x366af1,!0x0],0x1c:[0x0,_0x366af1,0x1,_0xa2b7fc,!0x0],0x1d:[0x0,_0xa2b7fc,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x366af1,0x1,!0x0],0x2c:[_0x366af1,0x0,_0xa2b7fc,0x1,!0x0],0x37:[_0xa2b7fc,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x366af1,0x0,0x0,!0x0],0x11:[0x1,_0xa2b7fc,0x0,_0x366af1,!0x0],0x12:[0x1,0x1,0x0,_0xa2b7fc,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x366af1,0x1,0x0,0x0,!0x0],0x29:[_0xa2b7fc,0x1,_0x366af1,0x0,!0x0],0x34:[0x1,0x1,_0xa2b7fc,0x0,!0x0],0x26:[0x1,_0xa2b7fc,0x0,0x1,!0x0],0x27:[0x1,_0x366af1,0x0,_0xa2b7fc,!0x0],0x28:[0x1,0x0,0x0,_0x366af1,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0xa2b7fc,0x1,!0x0],0x2a:[_0xa2b7fc,0x0,_0x366af1,0x1,!0x0],0x35:[_0x366af1,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x3ce683,_0x27857b,_0x25443a,_0x1d097a){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3ce683+_0x25443a,'y':_0x27857b+_0x1d097a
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

},'init':function(_0x222ab8,_0x4ed7d7,_0x3aa764){
this['parent'](_0x222ab8,_0x4ed7d7),this['setTileset'](_0x3aa764);

},'setTileset':function(_0x565e77){
this['tilesetName']=_0x565e77 instanceof ig['Image']?_0x565e77['path']:_0x565e77,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x2b284e,_0x1a758b){
this['scroll']['x']=_0x2b284e/this['distance'],this['scroll']['y']=_0x1a758b/this['distance'];

},'preRenderMapToChunks':function(){
var _0x43eee0=this['width']*this['tilesize']*ig['system']['scale'],_0x5a8ac7=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x43eee0,_0x5a8ac7),this['chunkSize']);
var _0x35c6b8=Math['ceil'](_0x43eee0/this['chunkSize']),_0x1f4aed=Math['ceil'](_0x5a8ac7/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x38b812=0x0;
_0x38b812<_0x1f4aed;
_0x38b812++){
this['preRenderedChunks'][_0x38b812]=[];
for(var _0x4d44fd=0x0;
_0x4d44fd<_0x35c6b8;
_0x4d44fd++)this['preRenderedChunks'][_0x38b812][_0x4d44fd]=this['preRenderChunk'](_0x4d44fd,_0x38b812,_0x4d44fd==_0x35c6b8-0x1?_0x43eee0-_0x4d44fd*this['chunkSize']:this['chunkSize'],_0x38b812==_0x1f4aed-0x1?_0x5a8ac7-_0x38b812*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1cf4c1,_0x3a6b5c,_0x1bff8a,_0x2ce9b7){
var _0x2260f4=_0x1bff8a/this['tilesize']/ ig['system']['scale']+0x1,_0x20b23e=_0x2ce9b7/this['tilesize']/ ig['system']['scale']+0x1,_0xeaafd2=_0x1cf4c1*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x5cbd03=_0x3a6b5c*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1cf4c1=Math['floor'](_0x1cf4c1*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x3a6b5c=Math['floor'](_0x3a6b5c*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x47236b=ig['$new']('canvas');
_0x47236b['width']=_0x1bff8a,_0x47236b['height']=_0x2ce9b7,_0x47236b['retinaResolutionEnabled']=!0x1,_0x2ce9b7=_0x47236b['getContext']('2d'),ig['System']['scaleMode'](_0x47236b,_0x2ce9b7),_0x1bff8a=ig['system']['context'],ig['system']['context']=_0x2ce9b7;
for(_0x2ce9b7=0x0;
_0x2ce9b7<_0x2260f4;
_0x2ce9b7++)for(var _0x479786=0x0;
_0x479786<_0x20b23e;
_0x479786++)if(_0x2ce9b7+_0x1cf4c1<this['width']&&_0x479786+_0x3a6b5c<this['height']){
var _0x2250f0=this['data'][_0x479786+_0x3a6b5c][_0x2ce9b7+_0x1cf4c1];
_0x2250f0&&this['tiles']['drawTile'](_0x2ce9b7*this['tilesize']-_0xeaafd2,_0x479786*this['tilesize']-_0x5cbd03,_0x2250f0-0x1,this['tilesize']);

}return ig['system']['context']=_0x1bff8a,_0x47236b;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x3821cb=ig['system']['getDrawPos'](this['scroll']['x']),_0x2fac94=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x16e60b=this['width']*this['tilesize']*ig['system']['scale'],_0x3821cb=(_0x3821cb%_0x16e60b+_0x16e60b)%_0x16e60b,_0x16e60b=this['height']*this['tilesize']*ig['system']['scale'],_0x2fac94=(_0x2fac94%_0x16e60b+_0x16e60b)%_0x16e60b;
var _0x16e60b=Math['max'](Math['floor'](_0x3821cb/this['chunkSize']),0x0),_0x2e2823=Math['max'](Math['floor'](_0x2fac94/this['chunkSize']),0x0),_0x39af22=Math['ceil']((_0x3821cb+ig['system']['realWidth'])/this['chunkSize']),_0x499ff1=Math['ceil']((_0x2fac94+ig['system']['realHeight'])/this['chunkSize']),_0x14e436=this['preRenderedChunks'][0x0]['length'],_0x4f42a9=this['preRenderedChunks']['length'];
this['repeat']||(_0x39af22=Math['min'](_0x39af22,_0x14e436),_0x499ff1=Math['min'](_0x499ff1,_0x4f42a9));
for(var _0x18b4b4=0x0;
_0x2e2823<_0x499ff1;
_0x2e2823++){
for(var _0x5bfad7=0x0,_0x28deb6=_0x16e60b;
_0x28deb6<_0x39af22;
_0x28deb6++){
var _0x32ac59=this['preRenderedChunks'][_0x2e2823%_0x4f42a9][_0x28deb6%_0x14e436],_0x1a12f1=-_0x3821cb+_0x28deb6*this['chunkSize']-_0x5bfad7,_0x3b4e30=-_0x2fac94+_0x2e2823*this['chunkSize']-_0x18b4b4;
ig['system']['context']['drawImage'](_0x32ac59,_0x1a12f1,_0x3b4e30),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x1a12f1,_0x3b4e30,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x32ac59['width']<this['chunkSize']&&_0x1a12f1+_0x32ac59['width']<ig['system']['realWidth']&&(_0x5bfad7+=this['chunkSize']-_0x32ac59['width'],_0x39af22++);

}this['repeat']&&_0x32ac59['height']<this['chunkSize']&&_0x3b4e30+_0x32ac59['height']<ig['system']['realHeight']&&(_0x18b4b4+=this['chunkSize']-_0x32ac59['height'],_0x499ff1++);

}
},'drawTiled':function(){
for(var _0xd6c1e3=0x0,_0x32fbeb=null,_0x342306=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x10ce33=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x3b44fe=this['scroll']['x']%this['tilesize'],_0x14335b=this['scroll']['y']%this['tilesize'],_0x48ee62=-_0x3b44fe-this['tilesize'],_0x3b44fe=ig['system']['width']+this['tilesize']-_0x3b44fe,_0x582457=ig['system']['height']+this['tilesize']-_0x14335b,_0xf89125=-0x1,_0x14335b=-_0x14335b-this['tilesize'];
_0x14335b<_0x582457;
_0xf89125++,_0x14335b+=this['tilesize']){
var _0x3237e3=_0xf89125+_0x10ce33;
if(_0x3237e3>=this['height']||0x0>_0x3237e3){
if(!this['repeat'])continue;
_0x3237e3=(_0x3237e3%this['height']+this['height'])%this['height'];

}for(var _0x3e5eff=-0x1,_0x592132=_0x48ee62;
_0x592132<_0x3b44fe;
_0x3e5eff++,_0x592132+=this['tilesize']){
_0xd6c1e3=_0x3e5eff+_0x342306;
if(_0xd6c1e3>=this['width']||0x0>_0xd6c1e3){
if(!this['repeat'])continue;
_0xd6c1e3=(_0xd6c1e3%this['width']+this['width'])%this['width'];

}if(_0xd6c1e3=this['data'][_0x3237e3][_0xd6c1e3])(_0x32fbeb=this['anims'][_0xd6c1e3-0x1])?_0x32fbeb['draw'](_0x592132,_0x14335b):this['tiles']['drawTile'](_0x592132,_0x14335b,_0xd6c1e3-0x1,this['tilesize']);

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

},'loadLevel':function(_0x152045){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x45e22b=0x0;
_0x45e22b<_0x152045['entities']['length'];
_0x45e22b++){
var _0x3c6429=_0x152045['entities'][_0x45e22b];
this['spawnEntity'](_0x3c6429['type'],_0x3c6429['x'],_0x3c6429['y'],_0x3c6429['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x45e22b=0x0;
_0x45e22b<_0x152045['layer']['length'];
_0x45e22b++)if(_0x3c6429=_0x152045['layer'][_0x45e22b],'collision'==_0x3c6429['name'])this['collisionMap']=new ig['CollisionMap'](_0x3c6429['tilesize'],_0x3c6429['data']);
else{
var _0x4feba7=new ig['BackgroundMap'](_0x3c6429['tilesize'],_0x3c6429['data'],_0x3c6429['tilesetName']);
_0x4feba7['anims']=this['backgroundAnims'][_0x3c6429['tilesetName']]||{

},_0x4feba7['repeat']=_0x3c6429['repeat'],_0x4feba7['distance']=_0x3c6429['distance'],_0x4feba7['foreground']=!!_0x3c6429['foreground'],_0x4feba7['preRender']=!!_0x3c6429['preRender'],_0x4feba7['name']=_0x3c6429['name'],this['backgroundMaps']['push'](_0x4feba7);

}for(_0x45e22b=0x0;
_0x45e22b<this['entities']['length'];
_0x45e22b++)this['entities'][_0x45e22b]['ready']();

},'loadLevelDeferred':function(_0x47370e){
this['_levelToLoad']=_0x47370e;

},'getMapByName':function(_0x4da989){
if('collision'==_0x4da989)return this['collisionMap'];
for(var _0x189cfe=0x0;
_0x189cfe<this['backgroundMaps']['length'];
_0x189cfe++)if(this['backgroundMaps'][_0x189cfe]['name']==_0x4da989)return this['backgroundMaps'][_0x189cfe];
return null;

},'getEntityByName':function(_0x53cb59){
return this['namedEntities'][_0x53cb59];

},'getEntitiesByType':function(_0x4ea92c){
_0x4ea92c='string'===typeof _0x4ea92c?ig['global'][_0x4ea92c]:_0x4ea92c;
for(var _0x1057f0=[],_0x5bc36b=0x0;
_0x5bc36b<this['entities']['length'];
_0x5bc36b++){
var _0x2b86d0=this['entities'][_0x5bc36b];
_0x2b86d0 instanceof _0x4ea92c&&!_0x2b86d0['_killed']&&_0x1057f0['push'](_0x2b86d0);

}return _0x1057f0;

},'spawnEntity':function(_0x462522,_0x18fcb5,_0x46960b,_0x549421){
var _0x15ba0a='string'===typeof _0x462522?ig['global'][_0x462522]:_0x462522;
if(!_0x15ba0a)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x462522;
return _0x462522=new _0x15ba0a(_0x18fcb5,_0x46960b,_0x549421||{

}),this['entities']['push'](_0x462522),_0x462522['name']&&(this['namedEntities'][_0x462522['name']]=_0x462522),_0x462522;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x3918d2){
_0x3918d2['name']&&delete this['namedEntities'][_0x3918d2['name']],_0x3918d2['_killed']=!0x0,_0x3918d2['type']=ig['Entity']['TYPE']['NONE'],_0x3918d2['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x3918d2['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x3918d2);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x430f0c=0x0;
_0x430f0c<this['_deferredKill']['length'];
_0x430f0c++)this['_deferredKill'][_0x430f0c]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x430f0c]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x59b49c in this['backgroundAnims']){
var _0x430f0c=this['backgroundAnims'][_0x59b49c],_0xc459cf;
for(_0xc459cf in _0x430f0c)_0x430f0c[_0xc459cf]['update']();

}
},'updateEntities':function(){
for(var _0x21ed2b=0x0;
_0x21ed2b<this['entities']['length'];
_0x21ed2b++){
var _0x2a4aa3=this['entities'][_0x21ed2b];
_0x2a4aa3['_killed']||_0x2a4aa3['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x95a958;
for(_0x95a958=0x0;
_0x95a958<this['backgroundMaps']['length'];
_0x95a958++){
var _0x53d3c2=this['backgroundMaps'][_0x95a958];
if(_0x53d3c2['foreground'])break;
_0x53d3c2['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x53d3c2['draw']();

}this['drawEntities']();
for(_0x95a958;
_0x95a958<this['backgroundMaps']['length'];
_0x95a958++)_0x53d3c2=this['backgroundMaps'][_0x95a958],_0x53d3c2['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x53d3c2['draw']();

},'drawEntities':function(){
for(var _0x5bc70d=0x0;
_0x5bc70d<this['entities']['length'];
_0x5bc70d++)this['entities'][_0x5bc70d]['draw']();

},'checkEntities':function(){
for(var _0x438c03={

},_0x14855c=0x0;
_0x14855c<this['entities']['length'];
_0x14855c++){
var _0x2769af=this['entities'][_0x14855c];
if(!(_0x2769af['type']==ig['Entity']['TYPE']['NONE']&&_0x2769af['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x2769af['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x4dfe49={

},_0x8b5b3e=Math['floor'](_0x2769af['pos']['y']/this['cellSize']),_0xfdf832=Math['floor']((_0x2769af['pos']['x']+_0x2769af['size']['x'])/this['cellSize'])+0x1,_0x2f4292=Math['floor']((_0x2769af['pos']['y']+_0x2769af['size']['y'])/this['cellSize'])+0x1,_0x430cce=Math['floor'](_0x2769af['pos']['x']/this['cellSize']);
_0x430cce<_0xfdf832;
_0x430cce++)for(var _0x444a6e=_0x8b5b3e;
_0x444a6e<_0x2f4292;
_0x444a6e++)if(_0x438c03[_0x430cce]){
if(_0x438c03[_0x430cce][_0x444a6e]){
for(var _0x5ae2ee=_0x438c03[_0x430cce][_0x444a6e],_0xb55ec0=0x0;
_0xb55ec0<_0x5ae2ee['length'];
_0xb55ec0++)_0x2769af['touches'](_0x5ae2ee[_0xb55ec0])&&!_0x4dfe49[_0x5ae2ee[_0xb55ec0]['id']]&&(_0x4dfe49[_0x5ae2ee[_0xb55ec0]['id']]=!0x0,ig['Entity']['checkPair'](_0x2769af,_0x5ae2ee[_0xb55ec0]));
_0x5ae2ee['push'](_0x2769af);

}else _0x438c03[_0x430cce][_0x444a6e]=[_0x2769af];

}else _0x438c03[_0x430cce]={

},_0x438c03[_0x430cce][_0x444a6e]=[_0x2769af];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x47fd8b,_0x3f4466){
return _0x47fd8b['zIndex']-_0x3f4466['zIndex'];

},'POS_X':function(_0x2f07f8,_0x28ea83){
return _0x2f07f8['pos']['x']+_0x2f07f8['size']['x']-(_0x28ea83['pos']['x']+_0x28ea83['size']['x']);

},'POS_Y':function(_0x5a777e,_0x2b032c){
return _0x5a777e['pos']['y']+_0x5a777e['size']['y']-(_0x2b032c['pos']['y']+_0x2b032c['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x3183b0=0x1,_0x1215d5={

};
window['ig']['setAnimation']=function(_0x58d4d0,_0x208102){
var _0x5eb0ec=_0x3183b0++;
_0x1215d5[_0x5eb0ec]=!0x0;
var _0x56974c=0x3e8/0x3c,_0xa4c3a1=0x3c,_0x5bb03a=0x0,_0xc96648=0x0,_0x37b6b6=0x0,_0x223a46=0x0,_0x16e3d4=function(){
_0x1215d5[_0x5eb0ec]&&(timestamp=Date['now'](),_0xc96648=_0x5bb03a,_0x5bb03a=timestamp,_0x223a46=_0x5bb03a-_0xc96648,_0xa4c3a1=0.8*_0xa4c3a1+0.2*(0x3e8/_0x223a46),0x3c<_0xa4c3a1&&0x3f<=_0xa4c3a1?(_0x37b6b6=Math['min'](Math['max'](0x2*_0x56974c+_0xc96648-timestamp,0x0),_0x56974c),setTimeout(function(){
window['requestAnimationFrame'](_0x16e3d4,_0x208102);

},_0x37b6b6),_0x58d4d0(timestamp)):(window['requestAnimationFrame'](_0x16e3d4,_0x208102),_0x58d4d0()));

};
return window['requestAnimationFrame'](_0x16e3d4,_0x208102),_0x5eb0ec;

},window['ig']['clearAnimation']=function(_0x553bf0){
delete _0x1215d5[_0x553bf0];

};

}else window['ig']['setAnimation']=function(_0x3482f6){
return window['setInterval'](_0x3482f6,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x2d5869){
window['clearInterval'](_0x2d5869);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x547ca7=Date['now'](),_0x35a201=(_0x547ca7-ig['Timer']['_last'])/0x3e8;
0x0>_0x35a201&&(_0x35a201=0x0),ig['Timer']['time']+=Math['min'](_0x35a201,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x547ca7;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x2bd705,_0x11068f){
_0x11068f['imageSmoothingEnabled']=_0x11068f['msImageSmoothingEnabled']=_0x11068f['mozImageSmoothingEnabled']=_0x11068f['oImageSmoothingEnabled']=!0x1,_0x2bd705['style']['imageRendering']='-moz-crisp-edges',_0x2bd705['style']['imageRendering']='-o-crisp-edges',_0x2bd705['style']['imageRendering']='-webkit-optimize-contrast',_0x2bd705['style']['imageRendering']='crisp-edges',_0x2bd705['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3f1f32,_0x800bc5){
_0x800bc5['imageSmoothingEnabled']=_0x800bc5['msImageSmoothingEnabled']=_0x800bc5['oImageSmoothingEnabled']=!0x0,_0x3f1f32['style']['imageRendering']='',_0x3f1f32['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x1ced12=!0x1;
try{
_0x1ced12=window['self']!==window['top'],!0x1===_0x1ced12&&(_0x1ced12=0x0<window['frames']['length']);

}catch(_0x4c5b3){
_0x1ced12=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x1f215c){
var _0x514f67=_0x1f215c['target']['tagName'];
if(!('INPUT'==_0x514f67||'TEXTAREA'==_0x514f67)){
if(_0x514f67='keydown'==_0x1f215c['type']?_0x1f215c['keyCode']:0x2==_0x1f215c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x1ced12&&0x0>_0x514f67&&window['focus'](),('touchstart'==_0x1f215c['type']||'mousedown'==_0x1f215c['type'])&&this['mousemove'](_0x1f215c),_0x514f67=this['bindings'][_0x514f67])this['actions'][_0x514f67]=!0x0,this['locks'][_0x514f67]||(this['presses'][_0x514f67]=!0x0,this['locks'][_0x514f67]=!0x0),_0x1f215c['stopPropagation'](),_0x1f215c['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x266eea){
this['parent'](_0x266eea);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5d216a){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x137380){
this['parent'](_0x137380);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x553df2){

}
},'clearState':function(_0x4bfa8a){
this['actions'][_0x4bfa8a]=!0x1;

},'clearAllState':function(){
for(var _0x5d3b32 in this['actions'])this['clearState'](_0x5d3b32);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'version':'1.1.2','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x483c19,_0xcd558a,_0x450e88,_0x344a8f){
if(this['JQUERYAVAILABLE'])_0x483c19['on'](_0xcd558a,_0x450e88);
else _0x483c19['addEventListener'](_0xcd558a,_0x450e88,_0x344a8f);

},'create':function(_0x35fd1b){
return this['JQUERYAVAILABLE']?$('<'+_0x35fd1b+'>'):ig['$new'](_0x35fd1b);

},'getElementByClass':function(_0x54b764){
return this['JQUERYAVAILABLE']?$('.'+_0x54b764):document['getElementsByClassName'](_0x54b764);

},'getElementById':function(_0x4f8406){
return this['JQUERYAVAILABLE']?0x0<$(_0x4f8406)['length']?$(_0x4f8406):null:ig['$'](_0x4f8406);

},'appendChild':function(_0x10b7a7,_0x20580a){
this['JQUERYAVAILABLE']?_0x10b7a7['append'](_0x20580a):_0x10b7a7['appendChild'](_0x20580a);

},'appendToBody':function(_0x108829){
this['JQUERYAVAILABLE']?$('body')['append'](_0x108829):document['body']['appendChild'](_0x108829);

},'appendToHead':function(_0x59a253){
this['JQUERYAVAILABLE']?$('head')['append'](_0x59a253):document['head']['appendChild'](_0x59a253);

},'removeChild':function(_0x302520,_0x4d3c12){
this['JQUERYAVAILABLE']?_0x302520['remove'](_0x4d3c12):_0x302520['removeChild'](_0x4d3c12);

},'removeFromBody':function(_0x14027){
this['JQUERYAVAILABLE']?$(_0x14027)['remove']():document['body']['removeChild'](_0x14027);

},'removeFromHead':function(_0x1ced05){
this['JQUERYAVAILABLE']?$(_0x1ced05)['remove']():document['head']['removeChild'](_0x1ced05);

},'text':function(_0x507d14,_0x3bc466){
this['JQUERYAVAILABLE']?_0x507d14['text'](_0x3bc466):_0x507d14['innerText']=_0x3bc466;

},'val':function(_0x173ed4,_0x8d3545){
this['JQUERYAVAILABLE']?_0x173ed4['val'](_0x8d3545):_0x173ed4['value']=_0x8d3545;

},'getVal':function(_0x3a8012){
return this['JQUERYAVAILABLE']?_0x3a8012['val']():_0x3a8012['value'];

},'getAttr':function(_0xc725d1,_0x36b4a4){
return this['JQUERYAVAILABLE']?_0xc725d1['attr'](_0x36b4a4):_0xc725d1['getAttribute'](_0x36b4a4);

},'getText':function(_0xd7fd08){
return this['JQUERYAVAILABLE']?_0xd7fd08['text']():_0xd7fd08['innerText'];

},'html':function(_0x4fabd7,_0x53f458){
this['JQUERYAVAILABLE']?_0x4fabd7['html'](_0x53f458):_0x4fabd7['innerHTML']=_0x53f458;

},'resize':function(_0x1d2435,_0x3271ce,_0x98f8fd){
if(this['JQUERYAVAILABLE'])_0x1d2435['width'](_0x3271ce['toFixed'](0x2)),_0x1d2435['height'](_0x98f8fd['toFixed'](0x2));
else{
var _0x79ca69=_0x1d2435['style']['visibility'];
_0x3271ce='width:'+_0x3271ce['toFixed'](0x2)+'px;
\x20height:'+_0x98f8fd['toFixed'](0x2)+'px;
',this['attr'](_0x1d2435,'style',_0x3271ce),_0x1d2435['style']['visibility']=_0x79ca69;

}
},'resizeOffsetLeft':function(_0x57e734,_0x10d307,_0x462314,_0x2a9743){
if(this['JQUERYAVAILABLE'])_0x57e734['width'](_0x10d307['toFixed'](0x2)),_0x57e734['height'](_0x462314['toFixed'](0x2)),_0x57e734['css']('left',_0x2a9743);
else{
var _0x5e0a3d=_0x57e734['style']['visibility'];
_0x10d307='width:'+_0x10d307['toFixed'](0x2)+'px;
\x20height:'+_0x462314['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2a9743['toFixed'](0x2)+'px;
',this['attr'](_0x57e734,'style',_0x10d307),_0x57e734['style']['visibility']=_0x5e0a3d;

}
},'resizeOffset':function(_0x529137,_0x27f116,_0x4f9481,_0x1c7132,_0x4faa35){
if(this['JQUERYAVAILABLE'])_0x529137['width'](_0x27f116['toFixed'](0x2)),_0x529137['height'](_0x4f9481['toFixed'](0x2)),_0x529137['css']('left',_0x1c7132),_0x529137['css']('top',_0x4faa35);
else{
var _0x2b33a0=_0x529137['style']['visibility'];
_0x27f116='width:'+_0x27f116['toFixed'](0x2)+'px;
\x20height:'+_0x4f9481['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1c7132['toFixed'](0x2)+'px;
\x20top:\x20'+_0x4faa35['toFixed'](0x2)+'px;
',this['attr'](_0x529137,'style',_0x27f116),_0x529137['style']['visibility']=_0x2b33a0;

}
},'css':function(_0x32eef3,_0x2c56dd){
if(this['JQUERYAVAILABLE'])_0x32eef3['css'](_0x2c56dd);
else{
var _0x5985e1='',_0x1706fb;
for(_0x1706fb in _0x2c56dd)_0x5985e1+=_0x1706fb+':'+_0x2c56dd[_0x1706fb]+';
';
this['attr'](_0x32eef3,'style',_0x5985e1);

}
},'getOffsets':function(_0x2b7a33){
return this['JQUERYAVAILABLE']?(_0x2b7a33=_0x2b7a33['offset'](),{
'left':_0x2b7a33['left'],'top':_0x2b7a33['top']
}):{
'left':_0x2b7a33['offsetLeft'],'top':_0x2b7a33['offsetTop']
};

},'attr':function(_0x19c6bd,_0x332957,_0x5ef47e){
if('undefined'===typeof _0x5ef47e)return this['JQUERYAVAILABLE']?_0x19c6bd['attr'](_0x332957):_0x19c6bd['getAttribute'](_0x332957);
this['JQUERYAVAILABLE']?_0x19c6bd['attr'](_0x332957,_0x5ef47e):_0x19c6bd['setAttribute'](_0x332957,_0x5ef47e);

},'show':function(_0xf7a567){
_0xf7a567&&'undefined'!==typeof _0xf7a567&&(this['JQUERYAVAILABLE']?(_0xf7a567['show'](),_0xf7a567['css']('visibility','visible')):_0xf7a567&&(_0xf7a567['style']?_0xf7a567['style']['visibility']='visible':_0xf7a567[0x0]&&(_0xf7a567[0x0]['style']['visibility']='visible')));

},'hide':function(_0x289663){
_0x289663&&'undefined'!==typeof _0x289663&&(this['JQUERYAVAILABLE']?(_0x289663['hide'](),_0x289663['css']('visibility','hidden')):_0x289663&&(_0x289663['style']?_0x289663['style']['visibility']='hidden':_0x289663[0x0]&&(_0x289663[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x128fb6){
for(var _0xe93ff2=window['location']['search']['substring'](0x1)['split']('&'),_0x108b33=0x0;
_0x108b33<_0xe93ff2['length'];
_0x108b33++){
var _0x418ade=_0xe93ff2[_0x108b33]['match'](/([^=]+?)=(.+)/);
if(_0x418ade&&decodeURIComponent(_0x418ade[0x1])==_0x128fb6)return decodeURIComponent(_0x418ade[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x336a86=this['getQueryVariable']('device');
if(_0x336a86)switch(_0x336a86){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x8e1a4a=this['getQueryVariable']('force-rotate');
if(_0x8e1a4a)switch(_0x8e1a4a){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x583b81,_0x554f30){
this['JQUERYAVAILABLE']?_0x583b81['css']('zIndex',_0x554f30):_0x583b81&&(_0x583b81['style']?_0x583b81['style']['zIndex']=_0x554f30:_0x583b81[0x0]&&(_0x583b81[0x0]['style']['zIndex']=_0x554f30));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x5a2f32,_0x2f636c){
this['x']=_0x5a2f32||0x0,this['y']=_0x2f636c||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x5366fe){
return typeof _0x5366fe===this['valType']&&(this['y']=_0x5366fe),this['y'];

},'col':function(_0x76533c){
return typeof _0x76533c===this['valType']&&(this['x']=_0x76533c),this['x'];

},'add':function(_0x22ec4f){
return _0x22ec4f instanceof Vector2?(this['x']+=_0x22ec4f['x'],this['y']+=_0x22ec4f['y']):(this['x']+=_0x22ec4f,this['y']+=_0x22ec4f),this;

},'sub':function(_0x244e2b){
return _0x244e2b instanceof Vector2?(this['x']-=_0x244e2b['x'],this['y']-=_0x244e2b['y']):(this['x']-=_0x244e2b,this['y']-=_0x244e2b),this;

},'mul':function(_0x436e54){
return _0x436e54 instanceof Vector2?(this['x']*=_0x436e54['x'],this['y']*=_0x436e54['y']):(this['x']*=_0x436e54,this['y']*=_0x436e54),this;

},'div':function(_0x58355d){
return _0x58355d instanceof Vector2?(0x0!=_0x58355d['x']&&(this['x']/=_0x58355d['x']),0x0!=_0x58355d['y']&&(this['y']/=_0x58355d['y'])):0x0!=_0x58355d&&(this['x']/=_0x58355d,this['y']/=_0x58355d),this;

},'equals':function(_0x446b32){
return this['x']==_0x446b32['x']&&this['y']==_0x446b32['y'];

},'dot':function(_0x462101){
return this['x']*_0x462101['x']+this['y']*_0x462101['y'];

},'cross':function(_0x46916d){
return this['x']*_0x46916d['y']-this['y']*_0x46916d['x'];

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

},'angleTo':function(_0x53ee6a){
return Math['acos'](this['dot'](_0x53ee6a)/(this['length']()*_0x53ee6a['length']()));

},'toArray':function(_0x151a07){
return[this['x'],this['y']]['slice'](0x0,_0x151a07||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x2b1ab8,_0x5c4b15){
return this['x']=_0x2b1ab8,this['y']=_0x5c4b15,this;

},'unit':function(){
var _0x17fa1a=this['length']();
if(0x0<_0x17fa1a)return new Vector2(this['x']/_0x17fa1a,this['y']/_0x17fa1a);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x25cf78=this['x'];
return this['x']=-this['y'],this['y']=_0x25cf78,this;

},'turnLeft':function(){
var _0x2bfffc=this['x'];
return this['x']=this['y'],this['y']=-_0x2bfffc,this;

},'rotate':function(_0x4e1bdb){
var _0x3d99c8=this['clone']();
return this['x']=_0x3d99c8['x']*Math['cos'](_0x4e1bdb)-_0x3d99c8['y']*Math['sin'](_0x4e1bdb),this['y']=_0x3d99c8['x']*Math['sin'](_0x4e1bdb)+_0x3d99c8['y']*Math['cos'](_0x4e1bdb),this;

}
},Vector2['negative']=function(_0x5a61ef){
return new Vector2(-_0x5a61ef['x'],-_0x5a61ef['y']);

},Vector2['add']=function(_0x58c292,_0x468566){
return _0x468566 instanceof Vector2?new Vector2(_0x58c292['x']+_0x468566['x'],_0x58c292['y']+_0x468566['y']):new Vector2(_0x58c292['x']+v,_0x58c292['y']+v);

},Vector2['subtract']=function(_0x291cbe,_0xed844a){
return _0xed844a instanceof Vector2?new Vector2(_0x291cbe['x']-_0xed844a['x'],_0x291cbe['y']-_0xed844a['y']):new Vector2(_0x291cbe['x']-v,_0x291cbe['y']-v);

},Vector2['multiply']=function(_0x2ca486,_0x4cabf4){
return _0x4cabf4 instanceof Vector2?new Vector2(_0x2ca486['x']*_0x4cabf4['x'],_0x2ca486['y']*_0x4cabf4['y']):new Vector2(_0x2ca486['x']*v,_0x2ca486['y']*v);

},Vector2['divide']=function(_0x1d3982,_0x1ab8f9){
return _0x1ab8f9 instanceof Vector2?new Vector2(_0x1d3982['x']/_0x1ab8f9['x'],_0x1d3982['y']/_0x1ab8f9['y']):new Vector2(_0x1d3982['x']/v,_0x1d3982['y']/v);

},Vector2['equals']=function(_0x3a9c21,_0x5b043c){
return _0x3a9c21['x']==_0x5b043c['x']&&_0x3a9c21['y']==_0x5b043c['y'];

},Vector2['dot']=function(_0x14dd86,_0xe8e49b){
return _0x14dd86['x']*_0xe8e49b['x']+_0x14dd86['y']*_0xe8e49b['y'];

},Vector2['cross']=function(_0x3f7670,_0x49a114){
return _0x3f7670['x']*_0x49a114['y']-_0x3f7670['y']*_0x49a114['x'];

};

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
},'init':function(_0x4c5e96){
this['domHandler']=_0x4c5e96;
if('undefined'===typeof _0x4c5e96)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x226f64=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x226f64['x'],this['mobile']['actualSize']['y']/_0x226f64['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x39b8e7=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x39b8e7=_0x39b8e7['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x226f64['x']*_0x39b8e7,this['mobile']['actualSize']['y']=_0x226f64['y']*_0x39b8e7,this['scaleRatioMultiplier']['x']=_0x39b8e7,this['scaleRatioMultiplier']['y']=_0x39b8e7;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x226f64=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x226f64['x'],this['desktop']['actualSize']['y']/_0x226f64['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x39b8e7=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x39b8e7=_0x39b8e7['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x226f64['x']*_0x39b8e7,this['desktop']['actualSize']['y']=_0x226f64['y']*_0x39b8e7,this['scaleRatioMultiplier']['x']=_0x39b8e7,this['scaleRatioMultiplier']['y']=_0x39b8e7);

},'resizeLayers':function(){
for(var _0x2c497a=0x0;
_0x2c497a<this['coreDivsToResize']['length'];
_0x2c497a++){
var _0x2ec958=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x2c497a]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x18d7de=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x1bd642=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x18d7de&&(_0x18d7de=0x0),0x0>_0x1bd642&&(_0x1bd642=0x0),ig['domHandler']['resizeOffset'](_0x2ec958,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x18d7de,_0x1bd642);
var _0x185b05=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x2ec958,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x185b05=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x18d7de=Math['min'](_0x185b05['x'],_0x185b05['y']),_0x185b05=this['mobile']['actualResolution']['y']*_0x18d7de,_0x253972=this['mobile']['actualResolution']['x']*_0x18d7de,_0x18d7de=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x185b05/0x2),_0x1bd642=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x253972/0x2);
0x0>_0x18d7de&&(_0x18d7de=0x0),0x0>_0x1bd642&&(_0x1bd642=0x0),ig['domHandler']['resizeOffset'](_0x2ec958,Math['floor'](_0x185b05),Math['floor'](_0x253972),_0x18d7de,_0x1bd642);

}
}
}else ig['domHandler']['resize'](_0x2ec958,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x2ec958,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x18d7de=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1bd642=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x18d7de&&(_0x18d7de=0x0),0x0>_0x1bd642&&(_0x1bd642=0x0),ig['domHandler']['resizeOffset'](_0x2ec958,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x18d7de,_0x1bd642));

}for(var _0x3719de in this['adsToResize'])_0x2c497a=ig['domHandler']['getElementById']('#'+_0x3719de),_0x2ec958=ig['domHandler']['getElementById']('#'+_0x3719de+'-Box'),_0x185b05=(window['innerWidth']-this['adsToResize'][_0x3719de]['box-width'])/0x2+'px',_0x18d7de=(window['innerHeight']-this['adsToResize'][_0x3719de]['box-height'])/0x2+'px',_0x2c497a&&ig['domHandler']['css'](_0x2c497a,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2ec958&&ig['domHandler']['css'](_0x2ec958,{
'left':_0x185b05,'top':_0x18d7de
});
_0x2c497a=ig['domHandler']['getElementById']('#canvas'),_0x2ec958=ig['domHandler']['getOffsets'](_0x2c497a),_0x2c497a=_0x2ec958['left'],_0x2ec958=_0x2ec958['top'],_0x185b05=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x3719de in this['dynamicClickableEntityDivs']){
_0x18d7de=ig['domHandler']['getElementById']('#'+_0x3719de);
if(ig['ua']['mobile']){
var _0x253972=this['dynamicClickableEntityDivs'][_0x3719de]['entity_pos_x'],_0x297351=this['dynamicClickableEntityDivs'][_0x3719de]['entity_pos_y'],_0x140c03=this['dynamicClickableEntityDivs'][_0x3719de]['width'],_0x1bd642=this['dynamicClickableEntityDivs'][_0x3719de]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x253972=Math['floor'](_0x2c497a+_0x253972*this['scaleRatioMultiplier']['x'])+'px',_0x297351=Math['floor'](_0x2ec958+_0x297351*this['scaleRatioMultiplier']['y'])+'px',_0x140c03=Math['floor'](_0x140c03*this['scaleRatioMultiplier']['x'])+'px',_0x1bd642=Math['floor'](_0x1bd642*this['scaleRatioMultiplier']['y'])+'px'):(_0x253972=Math['floor'](_0x253972*this['sizeRatio']['x'])+'px',_0x297351=Math['floor'](_0x297351*this['sizeRatio']['y'])+'px',_0x140c03=Math['floor'](_0x140c03*this['sizeRatio']['x'])+'px',_0x1bd642=Math['floor'](_0x1bd642*this['sizeRatio']['y'])+'px');

}else _0x253972=this['dynamicClickableEntityDivs'][_0x3719de]['entity_pos_x'],_0x297351=this['dynamicClickableEntityDivs'][_0x3719de]['entity_pos_y'],_0x140c03=this['dynamicClickableEntityDivs'][_0x3719de]['width'],_0x1bd642=this['dynamicClickableEntityDivs'][_0x3719de]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x253972=Math['floor'](_0x253972*this['sizeRatio']['x'])+'px',_0x297351=Math['floor'](_0x297351*this['sizeRatio']['y'])+'px',_0x140c03=Math['floor'](_0x140c03*this['sizeRatio']['x'])+'px',_0x1bd642=Math['floor'](_0x1bd642*this['sizeRatio']['y'])+'px'):(_0x253972=Math['floor'](_0x2c497a+_0x253972*this['scaleRatioMultiplier']['x'])+'px',_0x297351=Math['floor'](_0x2ec958+_0x297351*this['scaleRatioMultiplier']['y'])+'px',_0x140c03=Math['floor'](_0x140c03*this['scaleRatioMultiplier']['x'])+'px',_0x1bd642=Math['floor'](_0x1bd642*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x18d7de,{
'float':'left','position':'absolute','left':_0x253972,'top':_0x297351,'width':_0x140c03,'height':_0x1bd642,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x3719de]['font-size']&&ig['domHandler']['css'](_0x18d7de,{
'font-size':this['dynamicClickableEntityDivs'][_0x3719de]['font-size']*_0x185b05+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x46e755=!0x1,_0x46e755=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x23b23b=this['domHandler']['getElementById']('#orientate'),_0x463789=this['domHandler']['getElementById']('#game');
_0x46e755?(this['domHandler']['show'](_0x23b23b),this['domHandler']['hide'](_0x463789)):(this['domHandler']['show'](_0x463789),this['domHandler']['hide'](_0x23b23b));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x1c09d6 in this['adsToResize']){
var _0x5dd532=ig['domHandler']['getElementById']('#'+_0x1c09d6),_0x4108eb=ig['domHandler']['getElementById']('#'+_0x1c09d6+'-Box'),_0xea60f8=(window['innerWidth']-this['adsToResize'][_0x1c09d6]['box-width'])/0x2+'px',_0x52f592=(window['innerHeight']-this['adsToResize'][_0x1c09d6]['box-height'])/0x2+'px';
_0x5dd532&&ig['domHandler']['css'](_0x5dd532,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4108eb&&ig['domHandler']['css'](_0x4108eb,{
'left':_0xea60f8,'top':_0x52f592
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0xa928f0){
return _0xa928f0['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0xf7a4ae){
return _0xf7a4ae['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x52bfbc){
return _0x52bfbc['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['addEventListener']('touchmove',function(_0x3a40c3){
window['scrollTo'](0x0,0x1),_0x3a40c3['preventDefault']();

},{
'passive':!0x1
}),this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x5bdd0d=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x578811='ontouchstart'in document['documentElement'];
if(_0x5bdd0d&&_0x578811){
var _0x3c6f26=_0x5bdd0d=!0x1,_0x358213=0x0,_0x414cc4=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x5bdd0d=!0x0);

}catch(_0x3e6f49){

}try{
if(_0x5bdd0d)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x44153d){

}_0x5bdd0d=document['head']||document['body'],_0x578811=document['createElement']('style'),_0x578811['type']='text/css',_0x578811['styleSheet']?_0x578811['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x578811['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x5bdd0d['appendChild'](_0x578811);
try{
addEventListener('test',null,{
get 'passive'(){
_0x3c6f26=!0x0;

}
});

}catch(_0x11c7fd){

}document['addEventListener']('touchstart',function(_0x31e071){
0x1===_0x31e071['touches']['length']&&(_0x358213=_0x31e071['touches'][0x0]['clientY'],_0x414cc4=0x0===window['pageYOffset']);

},!!_0x3c6f26&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x54d6cb){
var _0x33b8b8;
if(_0x33b8b8=_0x414cc4){
_0x414cc4=!0x1,_0x33b8b8=_0x54d6cb['touches'][0x0]['clientY'];
var _0x137c15=_0x33b8b8-_0x358213;
_0x33b8b8=(_0x358213=_0x33b8b8,0x0<_0x137c15);

}if(_0x33b8b8)return _0x54d6cb['preventDefault']();

},!!_0x3c6f26&&{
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
},'run':function(_0x2034d8,_0x3a99be){
if(this['apiAvailable'][_0x2034d8])this['apiAvailable'][_0x2034d8](_0x3a99be);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x2fb00a){
this['debug']&&console['log']('play\x20sound\x20',_0x2fb00a);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x38f438){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x38f438?this['stayMuteFlag']=!0x0:_0x38f438&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x124468){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x124468?this['stayMuteFlag']=!0x1:_0x124468&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x513af5,_0x260fd3){
this['parent'](_0x513af5,_0x260fd3);
for(var _0xdfef66 in _0x513af5)this['soundList'][_0xdfef66]=_0xdfef66,ig['music']['add'](_0x513af5[_0xdfef66]['path']+'.*',_0xdfef66);
_0x260fd3&&_0x260fd3['loop']&&(ig['music']['loop']=_0x260fd3['loop']);

},'play':function(_0x1a56ea){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x1a56ea?ig['music']['play'](_0x1a56ea):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x320a66){
console['log']('impactmusic:',_0x320a66),ig['music']['volume']=0x0>_0x320a66?0x0:isNaN(_0x320a66)?0x1:0x1<_0x320a66?0x1:_0x320a66;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x21e037){
this['parent'](_0x21e037),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x5180d8){
this['parent'](_0x5180d8),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x3276c0,_0x3d5168){
this['parent'](_0x3276c0,_0x3d5168);
for(var _0x20d7eb in _0x3276c0){
var _0x29f272=new ig['Sound'](_0x3276c0[_0x20d7eb]['path']+'.*');
this['soundList'][_0x20d7eb]=_0x29f272;

}
},'play':function(_0x2656d4){
this['stayMuteFlag']||('object'===typeof _0x2656d4?(console['log'](_0x2656d4+'\x20exists'),_0x2656d4['play']()):'string'===typeof _0x2656d4&&this['soundList'][_0x2656d4]['play']());

},'stop':function(_0x3b5413){
this['parent'](_0x3b5413),_0x3b5413['stop']();

},'volume':function(_0x4780e0){
ig['soundManager']['volume']=0x0>_0x4780e0?0x0:isNaN(_0x4780e0)?0x1:0x1<_0x4780e0?0x1:_0x4780e0;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x11ffdf){
this['parent'](_0x11ffdf),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x407529){
this['parent'](_0x407529),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x1955ab,_0x106d04){
this['parent'](_0x1955ab,_0x106d04);
for(var _0x1bd672 in _0x1955ab){
var _0x28e9e2=_0x1955ab[_0x1bd672]['path'],_0x28e9e2=new Howl({
'src':[_0x28e9e2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x28e9e2+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x1bd672]=_0x28e9e2;

}
},'play':function(_0x4efe29){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x4efe29?_0x4efe29['play']():'string'===typeof _0x4efe29&&this['soundList'][_0x4efe29]['play']());

},'stop':function(_0x44cafb){
this['parent'](_0x44cafb),'object'===typeof _0x44cafb?_0x44cafb['stop']():'string'===typeof _0x44cafb&&this['soundList'][_0x44cafb]['stop']();

},'volume':function(_0x5c15b0){
for(var _0x8ceec in this['soundList']){
if(0x0>_0x5c15b0){
this['soundList'][_0x8ceec]['volume'](0x0);
break;

}isNaN(_0x5c15b0)?this['soundList'][_0x8ceec]['volume'](0x1):0x1<_0x5c15b0?this['soundList'][_0x8ceec]['volume'](0x1):this['soundList'][_0x8ceec]['volume'](_0x5c15b0);

}
},'getVolume':function(){
for(var _0x5a86a2 in this['soundList'])return this['soundList'][_0x5a86a2]['volume']();

},'mute':function(_0x54b9db){
this['parent'](_0x54b9db),Howler['mute'](!0x0);

},'unmute':function(_0x5ef80e){
this['parent'](_0x5ef80e),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x3b97c7,_0x34c070){
this['parent'](_0x3b97c7,_0x34c070);
for(var _0x5e97f6 in _0x3b97c7){
var _0x3768bc=_0x3b97c7[_0x5e97f6]['path'],_0x3768bc=new Howl({
'src':[_0x3768bc+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3768bc+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x5e97f6]=_0x3768bc;

}
},'play':function(_0x22fa88){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x22fa88)this['bgmPlaying']=!0x0,_0x22fa88['play']();
else{
if('string'===typeof _0x22fa88)this['bgmPlaying']=!0x0,this['soundList'][_0x22fa88]['play']();
else for(var _0xff8c05 in this['soundList']){
this['soundList'][_0xff8c05]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x4e55c7){
this['parent'](_0x4e55c7);
if(this['bgmPlaying']){
for(var _0x389312 in this['soundList'])this['soundList'][_0x389312]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1fb666){
console['log']('howler',_0x1fb666);
for(var _0x5cd0f4 in this['soundList']){
if(0x0>_0x1fb666){
this['soundList'][_0x5cd0f4]['volume'](0x0);
break;

}isNaN(_0x1fb666)?this['soundList'][_0x5cd0f4]['volume'](0x1):0x1<_0x1fb666?this['soundList'][_0x5cd0f4]['volume'](0x1):this['soundList'][_0x5cd0f4]['volume'](_0x1fb666);

}
},'getVolume':function(){
for(var _0x3d3bee in this['soundList'])return this['soundList'][_0x3d3bee]['volume']();

},'mute':function(_0x2e7b67){
this['parent'](_0x2e7b67),Howler['mute'](!0x0);

},'unmute':function(_0x5cc855){
this['parent'](_0x5cc855),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2f8b29,_0x483085){
this['parent'](_0x2f8b29,_0x483085);
for(var _0x480a45 in _0x2f8b29){
this['soundList'][_0x480a45]=_0x480a45;
var _0x5b96b5=_0x2f8b29[_0x480a45]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x5b96b5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5b96b5+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2f8b29[_0x480a45]['startMp3'],'end':_0x2f8b29[_0x480a45]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x236d14){
console['log']('jukebox:',_0x236d14),0x0>=_0x236d14?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x236d14)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x236d14?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x236d14);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x249845){
this['parent'](_0x249845),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x17b186){
this['parent'](_0x17b186),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x40327d){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x43f54e){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2f4f75){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x40327d));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x40327d,this['initWebAudio'](_0x40327d));

},'initWebAudio':function(_0x7ab983){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x198b70='start',_0x5779af='stop',_0x5da1ce=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5da1ce['start']&&(_0x198b70='noteOn'),this['webaudio']['compatibility']['start']=_0x198b70,'function'!==typeof _0x5da1ce['stop']&&(_0x5779af='noteOff'),this['webaudio']['compatibility']['stop']=_0x5779af;
for(var _0x35b321 in _0x7ab983){
this['soundList'][_0x35b321]=_0x35b321;
var _0x5779af=_0x7ab983[_0x35b321]['path'],_0x198b70=_0x5779af+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2615a6=_0x5779af+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2615a6=_0x198b70):(_0x5779af=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5779af['indexOf']('safari')&&-0x1>=_0x5779af['indexOf']('chrome')&&(_0x2615a6=_0x198b70),_0x5779af['indexOf']('win64')&&(_0x2615a6=_0x198b70));
var _0x295277=new XMLHttpRequest();
_0x295277['open']('GET',_0x2615a6,!0x0),_0x295277['responseType']='arraybuffer',_0x295277['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x295277['response'],function(_0x5e2bb8){
this['webaudio']['buffer']=_0x5e2bb8,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x2615a6+'\x22.');

});

}['bind'](this),_0x295277['send']();
if(0x4==_0x295277['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x5b5bec){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x7ab983));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x647612=function(){
var _0xf8b407=webaudio['context'],_0x1e38be=_0xf8b407['createBuffer'](0x1,0x1,0x5622),_0xaa26ca=_0xf8b407['createBufferSource']();
_0xaa26ca['buffer']=_0x1e38be,_0xaa26ca['connect'](_0xf8b407['destination']),'undefined'===typeof _0xaa26ca['start']?_0xaa26ca['noteOn'](0x0):_0xaa26ca['start'](0x0),setTimeout(function(){
(_0xaa26ca['playbackState']===_0xaa26ca['PLAYING_STATE']||_0xaa26ca['playbackState']===_0xaa26ca['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x647612,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x647612,!0x1);

}
},'initHTML5Audio':function(_0x4fe33f){
if(this['useHTML5Audio']&&this['audio']){
var _0x4c65fd=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x4c65fd['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x4c65fd['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4c65fd['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4c65fd['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4c65fd['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x4c65fd['canPlayType']('audio/x-m4a;
')||_0x4c65fd['canPlayType']('audio/m4a;
')||_0x4c65fd['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4c65fd['canPlayType']('audio/x-mp4;
')||_0x4c65fd['canPlayType']('audio/mp4;
')||_0x4c65fd['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4c65fd['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x27fb8e in _0x4fe33f){
this['soundList'][_0x27fb8e]=_0x27fb8e;
var _0x5a1f5e=_0x4fe33f[_0x27fb8e]['path'],_0x4c65fd=_0x5a1f5e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5a1f5e=_0x5a1f5e+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x542fde=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x542fde=_0x4c65fd:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x542fde=_0x5a1f5e);
if(_0x542fde){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x542fde=_0x5a1f5e):(_0x4fe33f=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4fe33f['indexOf']('safari')&&-0x1>=_0x4fe33f['indexOf']('chrome')&&(_0x542fde=_0x5a1f5e)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x542fde,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x542fde,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x550d56=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x550d56,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x550d56,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x22bce2,_0x46fd39){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x46fd39&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x4113be='start',_0x2e41ee='stop',_0x460705=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x460705['start']&&(_0x4113be='noteOn'),this['webaudio']['compatibility']['start']=_0x4113be,'function'!==typeof _0x460705['stop']&&(_0x2e41ee='noteOff'),this['webaudio']['compatibility']['stop']=_0x2e41ee,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x476a75){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x22bce2||isNaN(_0x22bce2))_0x22bce2=0x0,this['pausedTime']&&(_0x22bce2=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x22bce2,this['webaudio']['buffer']['duration']-_0x22bce2),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x22bce2));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x22bce2);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x1146ea=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x22bce2)&&(_0x22bce2=0x0,this['pausedTime']&&(_0x22bce2=this['pausedTime'])),_0x4113be=this['_duration']-_0x22bce2,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x59a223=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x59a223;

}this['play']();

}['bind'](this),0x3e8*_0x4113be+this['playDelay']),0x4===_0x1146ea['readyState']||!_0x1146ea['readyState']&&navigator['isCocoonJS'])_0x1146ea['readyState']=0x4,_0x1146ea['currentTime']=_0x22bce2,_0x1146ea['muted']=this['muteFlag']||_0x1146ea['muted'],_0x1146ea['volume']=this['_volume'],setTimeout(function(){
_0x1146ea['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x3d0419=function(){
typeof('function'==this['play'])&&(this['play'](),_0x1146ea['removeEventListener']('canplaythrough',_0x3d0419,!0x1));

}['bind'](this);
_0x1146ea['addEventListener']('canplaythrough',_0x3d0419,!0x1);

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
var _0x5a619e=this['audio'];
0x4==_0x5a619e['readyState']&&(this['pausedTime']=_0x5a619e['currentTime'],_0x5a619e['currentTime']=0x0,_0x5a619e['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x1e6d23){
if(isNaN(_0x1e6d23)||null==_0x1e6d23)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x1e6d23,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x4c4a6c){
this['parent'](_0x4c4a6c),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x5ec805){
this['parent'](_0x5ec805),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'clear':{
'path':'media/audio/clear'
},'drop':{
'path':'media/audio/drop'
},'slideUp':{
'path':'media/audio/slide-up'
},'coin':{
'path':'media/audio/coin'
},'click':{
'path':'media/audio/click'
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

},'muteSFX':function(_0x3f5ca8){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x3f5ca8);

},'muteBGM':function(_0x20dc81){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x20dc81);

},'unmuteSFX':function(_0xe48f5a){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0xe48f5a);

},'unmuteBGM':function(_0x171aad){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x171aad);

},'muteAll':function(_0x16c07e){
this['muteSFX'](_0x16c07e),this['muteBGM'](_0x16c07e);

},'unmuteAll':function(_0x268b17){
this['unlockWebAudio'](),this['unmuteSFX'](_0x268b17),this['unmuteBGM'](_0x268b17);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x276b92;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x34548e=this['bgmPlayer']['jukeboxPlayer'];
if(_0x34548e){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x276b92=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0xbd6dfd=0.1;
ig['ua']['mobile']&&(_0xbd6dfd=0.115,ig['ua']['android']&&(_0xbd6dfd=0.45,_0x276b92&&(_0xbd6dfd=0.3))),_0x34548e['settings']['spritemap']['music']&&(_0x276b92=_0x34548e['settings']['spritemap']['music']['end']-_0xbd6dfd,_0x34548e['getCurrentTime']()>=_0x276b92&&(_0x276b92=_0x34548e['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x34548e['play'](_0x276b92,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xbd6dfd)):_0x34548e['setCurrentTime'](_0x276b92)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x276b92=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0xbd6dfd=0.1,ig['ua']['mobile']&&(_0xbd6dfd=0.115,ig['ua']['android']&&(_0xbd6dfd=0.45,_0x276b92&&(_0xbd6dfd=0.3))),_0x34548e=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x34548e=0.05),ig['music']['currentTrack']&&(_0x276b92=ig['music']['currentTrack']['duration']-_0xbd6dfd,ig['music']['currentTrack']['currentTime']>=_0x276b92&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x34548e,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xbd6dfd)):ig['music']['currentTrack']['currentTime']=_0x34548e)));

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
var _0x11c848=null;
return this['browserPrefixes']['forEach'](function(_0x5dadba){
if(this['getHiddenPropertyName'](_0x5dadba)in document)return _0x11c848=_0x5dadba;

}['bind'](this)),_0x11c848;

},'getHiddenPropertyName':function(_0x292771){
return _0x292771?_0x292771+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x3c63a2){
return(_0x3c63a2?_0x3c63a2:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x415eae){
return _0x415eae?_0x415eae+'VisibilityState':'visibilityState';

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

},'focus':function(_0x1b02d8){
window['focus']&&_0x1b02d8&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x54d7ae){
if(!this['hasView']()||'pause'===_0x54d7ae['type']||'pageHide'===_0x54d7ae['type']||'blur'===_0x54d7ae['type']||'focusout'===_0x54d7ae['type']){
if('blur'===_0x54d7ae['type']||'focusout'===_0x54d7ae['type']){
var _0x3ced85=_0x54d7ae['path']||_0x54d7ae['composedPath']&&_0x54d7ae['composedPath']();
if(_0x3ced85&&0x2<_0x3ced85['length']||_0x54d7ae['srcElement']&&('INPUT'===_0x54d7ae['srcElement']['tagName']||'TEXTAREA'===_0x54d7ae['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x54d7ae);

}if('focus'===_0x54d7ae['type']||'focusin'===_0x54d7ae['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x54d7ae);

},'startDelayedEventHandler':function(_0x6586fe){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x4004dc){
this['handleDelayedEvent'](_0x4004dc);

}['bind'](this,_0x6586fe),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x6586fe):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x4db0b3){
this['handleDelayedEvent'](_0x4db0b3);

}['bind'](this,_0x6586fe),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x6586fe):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x2423da){
this['handleDelayedEvent'](_0x2423da);

}['bind'](this,_0x6586fe),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x6586fe);

},'onChange':function(_0x2dd3c0){
this['startDelayedEventHandler'](_0x2dd3c0);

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

},'isSet':function(_0x64ed37){
return null!==this['get'](_0x64ed37);

},'initUnset':function(_0x1e2958,_0x5579e0){
null===this['get'](_0x1e2958)&&this['set'](_0x1e2958,_0x5579e0);

},'get':function(_0x1b0f11){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1b0f11));

}catch(_0x1b4e5b){
return window['localStorage']['getItem'](_0x1b0f11);

}
},'getInt':function(_0x19da8b){
return~~this['get'](_0x19da8b);

},'getFloat':function(_0x464de3){
return parseFloat(this['get'](_0x464de3));

},'getBool':function(_0x60fa75){
return!!this['get'](_0x60fa75);

},'key':function(_0x34a290){
return this['isCapable']()?window['localStorage']['key'](_0x34a290):null;

},'set':function(_0xc25207,_0x2a2b5c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xc25207,JSON['stringify'](_0x2a2b5c));

}catch(_0x409fa8){
console['log'](_0x409fa8);

}
},'setHighest':function(_0x11712f,_0x2721c7){
_0x2721c7>this['getFloat'](_0x11712f)&&this['set'](_0x11712f,_0x2721c7);

},'remove':function(_0xd34fa6){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xd34fa6);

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
for(var _0x3b4247 in this['bindings']){
this[_0x3b4247]=_0x3b4247;
for(var _0x20a772=0x0;
_0x20a772<this['bindings'][_0x3b4247]['length'];
_0x20a772++)ig['input']['bind'](this['bindings'][_0x3b4247][_0x20a772],_0x3b4247);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x33da10=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x33da10/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x33da10/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'up':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'right':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'left':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'down':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x9f0327 in this['bindings']){
this[_0x9f0327]=_0x9f0327;
for(var _0x44d960=0x0;
_0x44d960<this['bindings'][_0x9f0327]['length'];
_0x44d960++)ig['input']['bind'](this['bindings'][_0x9f0327][_0x44d960],_0x9f0327);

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
var _0x78295c=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x78295c&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x78295c;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x2f851f){
return'object'==typeof _0x2f851f?_0x2f851f['pressed']:0x1==_0x2f851f;

},'buttonDown':function(_0xa40a60){
if(_0xa40a60=this['bindings'][_0xa40a60])this['states'][_0xa40a60]=!0x0,this['downLocks'][_0xa40a60]||(this['presses'][_0xa40a60]=!0x0,this['downLocks'][_0xa40a60]=!0x0);

},'buttonUp':function(_0x46126c){
if((_0x46126c=this['bindings'][_0x46126c])&&this['downLocks'][_0x46126c]&&!this['upLocks'][_0x46126c])this['states'][_0x46126c]=!0x1,this['releases'][_0x46126c]=!0x0,this['upLocks'][_0x46126c]=!0x0;

},'clearPressed':function(){
for(var _0x1e7744 in this['releases'])this['states'][_0x1e7744]=!0x1,this['downLocks'][_0x1e7744]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x102ac9,_0x5974e7){
this['bindings'][_0x102ac9]=_0x5974e7;

},'unbind':function(_0xc3271d){
this['releases'][this['bindings'][_0xc3271d]]=!0x0,this['bindings'][_0xc3271d]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x55aeb9){
return this['states'][_0x55aeb9];

},'pressed':function(_0x25c350){
return this['presses'][_0x25c350];

},'released':function(_0x1885a3){
return this['releases'][_0x1885a3];

},'clamp':function(_0x285db6,_0x19f807,_0x18e3cc){
return _0x285db6<_0x19f807?_0x19f807:_0x285db6>_0x18e3cc?_0x18e3cc:_0x285db6;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x5edd56 in this['bindings']){
for(var _0xcc585c=!0x1,_0x590b72=0x0;
_0x590b72<this['list']['length'];
_0x590b72++){
var _0x3ca2f1=this['list'][_0x590b72];
if(_0x3ca2f1&&_0x3ca2f1['buttons']&&this['buttonPressed'](_0x3ca2f1['buttons'][_0x5edd56])){
_0xcc585c=!0x0;
break;

}
}_0xcc585c?this['buttonDown'](_0x5edd56):this['buttonUp'](_0x5edd56);

}for(_0x590b72=0x0;
_0x590b72<this['list']['length'];
_0x590b72++)if((_0x3ca2f1=this['list'][_0x590b72])&&_0x3ca2f1['axes']){
_0x5edd56=_0x3ca2f1['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0xcc585c=_0x3ca2f1['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0xf8b564=_0x3ca2f1['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x3ca2f1=_0x3ca2f1['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x5edd56)?0x0:_0x5edd56,this['leftStick']['y']+=isNaN(_0xcc585c)?0x0:_0xcc585c,this['rightStick']['x']+=isNaN(_0xf8b564)?0x0:_0xf8b564,this['rightStick']['y']+=isNaN(_0x3ca2f1)?0x0:_0x3ca2f1;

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
for(var _0x1697c5 in this['bindings'])for(var _0x2d65b9=0x0;
_0x2d65b9<this['bindings'][_0x1697c5]['length'];
_0x2d65b9++)ig['gamepadInput']['bind'](this['bindings'][_0x1697c5][_0x2d65b9],_0x1697c5);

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
for(var _0x30de92=[],_0xf8f830=0x0;
_0xf8f830<ig['multitouchInput']['touches']['length'];
_0xf8f830++){
var _0x1eca25=ig['multitouchInput']['touches'][_0xf8f830];
_0x30de92['push']({
'x':_0x1eca25['x'],'y':_0x1eca25['y']
});

}return _0x30de92;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x438171){
if(ig['ua']['touchDevice']){
var _0x3e7c3a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x357d8a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3e7c3a=ig['system']['scale']*(_0x3e7c3a/ ig['system']['realWidth']),_0x357d8a=ig['system']['scale']*(_0x357d8a/ ig['system']['realHeight']);
if(_0x438171['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x438171['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2b209e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2b209e=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1d6623=0x0;
_0x1d6623<_0x438171['touches']['length'];
_0x1d6623++){
var _0x5e3360=_0x438171['touches'][_0x1d6623];
_0x5e3360&&this['touches']['push']({
'x':(_0x5e3360['clientX']-_0x2b209e['left'])/_0x3e7c3a,'y':(_0x5e3360['clientY']-_0x2b209e['top'])/_0x357d8a
});

}
}else this['windowMove'](_0x438171);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4e3755){

}
},'touchdown':function(_0x56c0e8){
var _0xbbedb=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2cde50=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xbbedb=ig['system']['scale']*(_0xbbedb/ ig['system']['realWidth']),_0x2cde50=ig['system']['scale']*(_0x2cde50/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x56c0e8);
else{
if(ig['ua']['touchDevice']&&_0x56c0e8['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x56c0e8['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3f06a1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3f06a1=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x548643=0x0;
_0x548643<_0x56c0e8['touches']['length'];
_0x548643++){
var _0x3bb371=_0x56c0e8['touches'][_0x548643];
_0x3bb371&&this['touches']['push']({
'x':(_0x3bb371['clientX']-_0x3f06a1['left'])/_0xbbedb,'y':(_0x3bb371['clientY']-_0x3f06a1['top'])/_0x2cde50
});

}
}
}
},'touchup':function(_0x5be811){
var _0x4ced16=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x4ced16=ig['system']['scale']*(_0x4ced16/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x5be811);
else{
this['lastEventUp']=_0x5be811;
var _0xb6f14f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xb6f14f=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x5be811=(_0x5be811['changedTouches'][0x0]['clientX']-_0xb6f14f['left'])/_0x4ced16;
for(_0x4ced16=0x0;
_0x4ced16<this['touches']['length'];
_0x4ced16++)this['touches'][_0x4ced16]['x']>=_0x5be811-0x28&&this['touches'][_0x4ced16]['x']<=_0x5be811+0x28&&this['touches']['splice'](_0x4ced16,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x45f292){

}
},'windowKeyDown':function(_0x4fb183){
var _0x1bf03a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xafe466=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1bf03a=ig['system']['scale']*(_0x1bf03a/ ig['system']['realWidth']),_0xafe466=ig['system']['scale']*(_0xafe466/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x38ec83={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x38ec83=ig['system']['canvas']['getBoundingClientRect']()),_0x4fb183=_0x4fb183['changedTouches']?_0x4fb183['changedTouches']:[_0x4fb183];
for(var _0x320221=0x0;
_0x320221<_0x4fb183['length'];
++_0x320221){
for(var _0xf56c26=_0x4fb183[_0x320221],_0x1d4517='undefined'!=typeof _0xf56c26['identifier']?_0xf56c26['identifier']:'undefined'!=typeof _0xf56c26['pointerId']?_0xf56c26['pointerId']:0x1,_0x3834de=(_0xf56c26['clientX']-_0x38ec83['left'])/_0x1bf03a,_0xf56c26=(_0xf56c26['clientY']-_0x38ec83['top'])/_0xafe466,_0x3639ac=0x0;
_0x3639ac<this['touches']['length'];
++_0x3639ac)this['touches'][_0x3639ac]['identifier']==_0x1d4517&&this['touches']['splice'](_0x3639ac,0x1);
this['touches']['push']({
'x':_0x3834de,'y':_0xf56c26,'identifier':_0x1d4517
});

}for(_0x1bf03a=0x0;
_0x1bf03a<this['touches']['length'];
_0x1bf03a++);

}
},'windowKeyUp':function(_0x4a63a2){
_0x4a63a2='undefined'!=typeof _0x4a63a2['identifier']?_0x4a63a2['identifier']:'undefined'!=typeof _0x4a63a2['pointerId']?_0x4a63a2['pointerId']:0x1;
for(var _0x5568a3=0x0;
_0x5568a3<this['touches']['length'];
++_0x5568a3)this['touches'][_0x5568a3]['identifier']==_0x4a63a2&&this['touches']['splice'](_0x5568a3,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x18182d){

}
},'windowMove':function(_0xb4d111){
var _0x4dc8a1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2308e4=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4dc8a1=ig['system']['scale']*(_0x4dc8a1/ ig['system']['realWidth']),_0x2308e4=ig['system']['scale']*(_0x2308e4/ ig['system']['realHeight']),_0x1602ce={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1602ce=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x295996='undefined'!=typeof _0xb4d111['identifier']?_0xb4d111['identifier']:'undefined'!=typeof _0xb4d111['pointerId']?_0xb4d111['pointerId']:0x1,_0x4fe542=0x0;
_0x4fe542<this['touches']['length'];
++_0x4fe542)if(this['touches'][_0x4fe542]['identifier']==_0x295996){
var _0x3e11e4=(_0xb4d111['clientY']-_0x1602ce['top'])/_0x2308e4;
this['touches'][_0x4fe542]['x']=(_0xb4d111['clientX']-_0x1602ce['left'])/_0x4dc8a1,this['touches'][_0x4fe542]['y']=_0x3e11e4;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4c800f){

}
},'clear':function(){
for(var _0x5345f2=0x0;
_0x5345f2<this['released']['length'];
++_0x5345f2)this['released'][_0x5345f2]&&(this['released']['splice'](_0x5345f2,0x1),_0x5345f2--);

},'pollMultitouch':function(_0x26ab79){
!this['multitouchCapable']&&0x1<_0x26ab79&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x246f5f,_0x1c4d5e){
for(var _0xaca74d=0x0;
_0xaca74d<_0x1c4d5e['length'];
_0xaca74d++)for(var _0x1ca490=0x0;
_0x1ca490<_0x246f5f['length'];
_0x1ca490++)_0x246f5f[_0x1ca490]['identifier']===_0x1c4d5e[_0xaca74d]['identifier']&&(_0x246f5f['splice'](_0x1ca490,0x1),_0x1ca490--);

},'updateSizeProperties':function(){
var _0x559918=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3e7bae=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x559918/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x3e7bae/ ig['system']['realHeight']);

},'upgrade':function(_0x2ad56b,_0x202380,_0x21ebd4){
var _0x583237={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x583237=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4c318f=(_0x21ebd4['clientX']-_0x583237['left'])/this['scaleX'],_0x583237=(_0x21ebd4['clientY']-_0x583237['top'])/this['scaleY'],_0x2172f1=0x0;
_0x2172f1<_0x2ad56b['length'];
_0x2172f1++)if(void 0x0!==typeof _0x2ad56b[_0x2172f1]['identifier']&&void 0x0!==typeof _0x21ebd4['identifier']&&_0x21ebd4['identifier']===_0x2ad56b[_0x2172f1]['identifier']){
_0x2ad56b['splice'](_0x2172f1,0x1),_0x202380['push']({
'identifier':_0x21ebd4['identifier'],'x':_0x4c318f,'y':_0x583237
});
break;

}
},'updateArray':function(_0x5c2cec,_0x10594a){
var _0x3d587e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3d587e=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1e9a31=(_0x10594a['clientX']-_0x3d587e['left'])/this['scaleX'],_0x3d587e=(_0x10594a['clientY']-_0x3d587e['top'])/this['scaleY'],_0x5ab67e=0x0;
_0x5ab67e<_0x5c2cec['length'];
_0x5ab67e++)if(void 0x0!==typeof _0x5c2cec[_0x5ab67e]['identifier']&&void 0x0!==typeof _0x10594a['identifier']&&_0x10594a['identifier']===_0x5c2cec[_0x5ab67e]['identifier']){
_0x5c2cec[_0x5ab67e]['x']=_0x1e9a31,_0x5c2cec[_0x5ab67e]['y']=_0x3d587e;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x3e16f3,_0x1dde34){
null===this['get'](_0x3e16f3)&&this['set'](_0x3e16f3,_0x1dde34);

},'set':function(_0x13594d,_0x48d300){
this['tempData'][_0x13594d]=JSON['stringify'](_0x48d300);

},'setHighest':function(_0x5eba8b,_0x1d2f74){
_0x1d2f74>this['getFloat'](_0x5eba8b)&&this['set'](_0x5eba8b,_0x1d2f74);

},'get':function(_0x4566ec){
return'undefined'==typeof this['tempData'][_0x4566ec]?null:JSON['parse'](this['tempData'][_0x4566ec]);

},'getInt':function(_0x14778a){
return~~this['get'](_0x14778a);

},'getFloat':function(_0x400fbc){
return parseFloat(this['get'](_0x400fbc));

},'getBool':function(_0x1ee0e8){
return!!this['get'](_0x1ee0e8);

},'isSet':function(_0x38ba35){
return null!==this['get'](_0x38ba35);

},'remove':function(_0x4fa074){
delete this['tempData'][_0x4fa074];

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

}catch(_0x4c677a){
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

},'press':function(_0x4d38bf){
return ig['input']['pressed'](_0x4d38bf)||this['gamepad']&&this['gamepad']['press'](_0x4d38bf)?!0x0:!0x1;

},'held':function(_0x28c161){
return ig['input']['state'](_0x28c161)||this['gamepad']&&this['gamepad']['state'](_0x28c161)?!0x0:!0x1;

},'release':function(_0x440648){
return ig['input']['released'](_0x440648)||this['gamepad']&&this['gamepad']['released'](_0x440648)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x22dabb,_0x4a1036,_0x428f16,_0x5c5759,_0x4c3827){
return _0x22dabb['x']>_0x4a1036+_0x5c5759||_0x22dabb['x']<_0x4a1036||_0x22dabb['y']>_0x428f16+_0x4c3827||_0x22dabb['y']<_0x428f16?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x204888){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x2c58a5){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x2c58a5):null;

},'storageGet':function(_0xcd08f3){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0xcd08f3):null;

},'storageSet':function(_0x4153f2,_0x2a7d8b){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x4153f2,_0x2a7d8b):null;

},'assert':function(_0x5e8711,_0x4a214e,_0x32c8d5){
if(_0x4a214e!==_0x32c8d5)throw'actualValue:'+_0x4a214e+'\x20not\x20equal\x20to\x20testValue:'+_0x32c8d5+'\x20at\x20'+_0x5e8711;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/game/bg.png'),'splashMobile':new ig['Image']('media/graphics/game/bg.png'),'barFrame':new ig['Image']('media/graphics/game/volume-base.png'),'barComplete':new ig['Image']('media/graphics/game/volume-bar.png'),'barSize':{
'x':0x218,'y':0x13
},'init':function(_0x14bd21,_0x1dcbf9){
this['parent'](_0x14bd21,_0x1dcbf9),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x4b4cbb){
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

}catch(_0x1e6be7){
console['log'](_0x1e6be7);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x4b4cbb&&_0x4b4cbb();

});

}
},'setupCustomAnimation':function(){
this['customAnim']=new ig['Animation'](this['customAnim'],0.05,[0x0,0x1,0x2,0x3,0x4,0x5]),this['customAnim']['currentFrame']=0x0,ig['loadingScreen']=this,ig['loadingScreen']['animationTimer']=window['setInterval']('ig.loadingScreen.animate()',0x64);

},'animate':function(){
this['customAnim']['currentFrame']<this['customAnim']['sequence']['length']?this['customAnim']['currentFrame']++:this['customAnim']['currentFrame']=0x0,this['customAnim']['gotoFrame'](this['customAnim']['currentFrame']);

},'draw':function(){
ig['system']['context']['font']='1px\x20Riffic',ig['system']['context']['fillText']('Riffic',-0x64,-0x64),ig['system']['context']['font']='1px\x20Riffic',ig['system']['context']['fillText']('Riffic',-0x64,-0x64),this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x1c74b8=ig['system']['context'],_0x171239=ig['system']['scale'],_0xdb8c4b=ig['system']['realWidth']/0x2-this['barSize']['x']/0x2,_0x465a87=ig['system']['realHeight']-0xc8;
ig['ua']['mobile']?this['splashMobile']['draw'](0x0,0x0):this['splashDesktop']['draw'](0x0,0x0);
var _0x4d51d8=this['barSize']['x']*this['_drawStatus'],_0x3ce613=_0x4d51d8*_0x171239,_0x39840a=this['barSize']['y'],_0xdb8c4b=_0xdb8c4b*_0x171239,_0x465a87=(_0x465a87-0xc8)*_0x171239;
this['barFrame']['draw'](_0xdb8c4b,_0x465a87),0x0<_0x4d51d8&&this['barComplete']['draw'](_0xdb8c4b+0x12,_0x465a87+0x11,0x0,0x0,_0x3ce613,_0x39840a),_0x1c74b8['font']='30px\x20Riffic',_0x1c74b8['fillStyle']='white',_0x4d51d8=_STRINGS['Splash']['Loading'],_0x1c74b8['save'](),_0x1c74b8['textAlign']='center',_0x1c74b8['fillText'](_0x4d51d8,_0xdb8c4b+this['barSize']['x']*_0x171239/0x2,_0x465a87+0x50),_0x1c74b8['restore'](),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x35f415=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x35f415['save'](),_0x35f415['textBaseline']='bottom',_0x35f415['textAlign']='left',_0x35f415['font']=fontSize+'\x20'+fontFamily||'20px\x20Arial',_0x35f415['fillStyle']=fillStyle||'#ffffff',_0x35f415['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x35f415['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x24bf92){
for(var _0x51332f=0x0;
_0x51332f<this['length'];
++_0x51332f)if(this[_0x51332f]===_0x24bf92)return _0x51332f;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x689afc=[],_0x4a6ed4=0x0;
_0x4a6ed4<this['tweens']['length'];
_0x4a6ed4++)this['tweens'][_0x4a6ed4]['update'](),this['tweens'][_0x4a6ed4]['complete']||_0x689afc['push'](this['tweens'][_0x4a6ed4]);
this['tweens']=_0x689afc;

}
},ig['Entity']['prototype']['tween']=function(_0x4c9139,_0x60dd8b,_0x2fe5b4){
return _0x4c9139=new ig['Tween'](this,_0x4c9139,_0x60dd8b,_0x2fe5b4),this['tweens']['push'](_0x4c9139),_0x4c9139;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x571ea1=0x0;
_0x571ea1<this['tweens']['length'];
_0x571ea1++)this['tweens'][_0x571ea1]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0xeea989=0x0;
_0xeea989<this['tweens']['length'];
_0xeea989++)this['tweens'][_0xeea989]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x276ce9){
for(var _0x32cd07=0x0;
_0x32cd07<this['tweens']['length'];
_0x32cd07++)this['tweens'][_0x32cd07]['stop'](_0x276ce9);

},ig['Tween']=function(_0x4eeb34,_0x502537,_0xd30657,_0x1843a7){
var _0x2d5d3e={

},_0x2d5bd3={

},_0xb40355={

},_0x3236c1=0x0,_0x1ebcca=!0x1,_0x26fcfb=!0x1,_0x5aadd3=!0x1;
this['duration']=_0xd30657,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x1843a7),this['loopNum']=this['loopCount'],this['chain']=function(_0x48a912){
_0x5aadd3=_0x48a912;

},this['initEnd']=function(_0xf49fe1,_0x337861,_0x23f468){
if('object'!==typeof _0x337861[_0xf49fe1])_0x23f468[_0xf49fe1]=_0x337861[_0xf49fe1];
else{
for(subprop in _0x337861[_0xf49fe1])_0x23f468[_0xf49fe1]||(_0x23f468[_0xf49fe1]={

}),this['initEnd'](subprop,_0x337861[_0xf49fe1],_0x23f468[_0xf49fe1]);

}
},this['initStart']=function(_0x4a8d3c,_0x2e9617,_0x1ab7b1,_0x192e2d){
if('object'!==typeof _0x1ab7b1[_0x4a8d3c])'undefined'!==typeof _0x2e9617[_0x4a8d3c]&&(_0x192e2d[_0x4a8d3c]=_0x1ab7b1[_0x4a8d3c]);
else{
for(subprop in _0x1ab7b1[_0x4a8d3c])_0x192e2d[_0x4a8d3c]||(_0x192e2d[_0x4a8d3c]={

}),'undefined'!==typeof _0x2e9617[_0x4a8d3c]&&this['initStart'](subprop,_0x2e9617[_0x4a8d3c],_0x1ab7b1[_0x4a8d3c],_0x192e2d[_0x4a8d3c]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x3236c1=0x0,-0x1==_0x4eeb34['tweens']['indexOf'](this)&&_0x4eeb34['tweens']['push'](this),_0x26fcfb=!0x0,_0x1ebcca=new ig['Timer']();
for(var _0x4756aa in _0x502537)this['initEnd'](_0x4756aa,_0x502537,_0x2d5bd3);
for(_0x4756aa in _0x2d5bd3)this['initStart'](_0x4756aa,_0x2d5bd3,_0x4eeb34,_0x2d5d3e),this['initDelta'](_0x4756aa,_0xb40355,_0x4eeb34,_0x2d5bd3);

},this['initDelta']=function(_0x5debfe,_0x150138,_0x369cbc,_0xb13d1){
if('object'!==typeof _0xb13d1[_0x5debfe])_0x150138[_0x5debfe]=_0xb13d1[_0x5debfe]-_0x369cbc[_0x5debfe];
else{
for(subprop in _0xb13d1[_0x5debfe])_0x150138[_0x5debfe]||(_0x150138[_0x5debfe]={

}),this['initDelta'](subprop,_0x150138[_0x5debfe],_0x369cbc[_0x5debfe],_0xb13d1[_0x5debfe]);

}
},this['propUpdate']=function(_0x1e6fe6,_0x3bce5a,_0x556ea1,_0x44bf1b,_0x3c4116){
if('object'!==typeof _0x556ea1[_0x1e6fe6])_0x3bce5a[_0x1e6fe6]='undefined'!=typeof _0x556ea1[_0x1e6fe6]?_0x556ea1[_0x1e6fe6]+_0x44bf1b[_0x1e6fe6]*_0x3c4116:_0x3bce5a[_0x1e6fe6];
else{
for(subprop in _0x556ea1[_0x1e6fe6])this['propUpdate'](subprop,_0x3bce5a[_0x1e6fe6],_0x556ea1[_0x1e6fe6],_0x44bf1b[_0x1e6fe6],_0x3c4116);

}
},this['propSet']=function(_0x50b5da,_0x24fa43,_0x269e3b){
if('object'!==typeof _0x24fa43[_0x50b5da])_0x269e3b[_0x50b5da]=_0x24fa43[_0x50b5da];
else{
for(subprop in _0x24fa43[_0x50b5da])_0x269e3b[_0x50b5da]||(_0x269e3b[_0x50b5da]={

}),this['propSet'](subprop,_0x24fa43[_0x50b5da],_0x269e3b[_0x50b5da]);

}
},this['update']=function(){
if(!_0x26fcfb)return!0x1;
if(this['delay']){
if(_0x1ebcca['delta']()<this['delay'])return;
this['delay']=0x0,_0x1ebcca['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x5ae1de=(_0x1ebcca['delta']()+_0x3236c1)/this['duration'],_0x5ae1de=0x1<_0x5ae1de?0x1:_0x5ae1de,_0x478751=this['easing'](_0x5ae1de);
for(property in _0xb40355)this['propUpdate'](property,_0x4eeb34,_0x2d5d3e,_0xb40355,_0x478751);
if(0x1<=_0x5ae1de){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x5aadd3&&_0x5aadd3['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x2d5d3e)this['propSet'](property,_0x2d5d3e,_0x4eeb34);
_0x3236c1=0x0,_0x1ebcca['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x5ae1de={

},_0x478751={

},ig['merge'](_0x5ae1de,_0x2d5bd3),ig['merge'](_0x478751,_0x2d5d3e),ig['merge'](_0x2d5d3e,_0x5ae1de),ig['merge'](_0x2d5bd3,_0x478751);
for(property in _0x2d5bd3)this['initDelta'](property,_0xb40355,_0x4eeb34,_0x2d5bd3);
_0x3236c1=0x0,_0x1ebcca['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x1ebcca&&_0x1ebcca['delta']&&(_0x3236c1+=_0x1ebcca['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x1ebcca&&_0x1ebcca['reset']&&_0x1ebcca['reset']();

},this['stop']=function(_0x33b1b2){
_0x33b1b2&&(this['loop']=this['complete']=this['paused']=!0x1,_0x3236c1+=_0xd30657,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1f09dd){
return _0x1f09dd;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x31948a){
return _0x31948a*_0x31948a;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x4fdeca){
return-_0x4fdeca*(_0x4fdeca-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x438929){
return 0x1>(_0x438929*=0x2)?0.5*_0x438929*_0x438929:-0.5*(--_0x438929*(_0x438929-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x2fa413){
return _0x2fa413*_0x2fa413*_0x2fa413;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x2fda1e){
return--_0x2fda1e*_0x2fda1e*_0x2fda1e+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x392ad0){
return 0x1>(_0x392ad0*=0x2)?0.5*_0x392ad0*_0x392ad0*_0x392ad0:0.5*((_0x392ad0-=0x2)*_0x392ad0*_0x392ad0+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x44327a){
return _0x44327a*_0x44327a*_0x44327a*_0x44327a;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x5f4270){
return-(--_0x5f4270*_0x5f4270*_0x5f4270*_0x5f4270-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x600e82){
return 0x1>(_0x600e82*=0x2)?0.5*_0x600e82*_0x600e82*_0x600e82*_0x600e82:-0.5*((_0x600e82-=0x2)*_0x600e82*_0x600e82*_0x600e82-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4f14f0){
return _0x4f14f0*_0x4f14f0*_0x4f14f0*_0x4f14f0*_0x4f14f0;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x3a1c39){
return(_0x3a1c39-=0x1)*_0x3a1c39*_0x3a1c39*_0x3a1c39*_0x3a1c39+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x1b4f07){
return 0x1>(_0x1b4f07*=0x2)?0.5*_0x1b4f07*_0x1b4f07*_0x1b4f07*_0x1b4f07*_0x1b4f07:0.5*((_0x1b4f07-=0x2)*_0x1b4f07*_0x1b4f07*_0x1b4f07*_0x1b4f07+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x23dc3c){
return-Math['cos'](_0x23dc3c*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x2e3dce){
return Math['sin'](_0x2e3dce*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x341ce9){
return-0.5*(Math['cos'](Math['PI']*_0x341ce9)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x50ec1d){
return 0x0==_0x50ec1d?0x0:Math['pow'](0x2,0xa*(_0x50ec1d-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x56bcda){
return 0x1==_0x56bcda?0x1:-Math['pow'](0x2,-0xa*_0x56bcda)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x4d9b96){
return 0x0==_0x4d9b96?0x0:0x1==_0x4d9b96?0x1:0x1>(_0x4d9b96*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x4d9b96-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x4d9b96-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x40f32b){
return-(Math['sqrt'](0x1-_0x40f32b*_0x40f32b)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x4f8582){
return Math['sqrt'](0x1- --_0x4f8582*_0x4f8582);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x502f69){
return 0x1>(_0x502f69/=0.5)?-0.5*(Math['sqrt'](0x1-_0x502f69*_0x502f69)-0x1):0.5*(Math['sqrt'](0x1-(_0x502f69-=0x2)*_0x502f69)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x13fed4){
var _0x5a4fdc,_0x3f8045=0.1,_0x51b062=0.4;
if(0x0==_0x13fed4)return 0x0;
if(0x1==_0x13fed4)return 0x1;
return _0x51b062||(_0x51b062=0.3),!_0x3f8045||0x1>_0x3f8045?(_0x3f8045=0x1,_0x5a4fdc=_0x51b062/0x4):_0x5a4fdc=_0x51b062/(0x2*Math['PI'])*Math['asin'](0x1/_0x3f8045),-(_0x3f8045*Math['pow'](0x2,0xa*(_0x13fed4-=0x1))*Math['sin'](0x2*(_0x13fed4-_0x5a4fdc)*Math['PI']/_0x51b062));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x23bfbf){
var _0xab21a9,_0x5c896b=0.1,_0x1ba442=0.4;
if(0x0==_0x23bfbf)return 0x0;
if(0x1==_0x23bfbf)return 0x1;
return _0x1ba442||(_0x1ba442=0.3),!_0x5c896b||0x1>_0x5c896b?(_0x5c896b=0x1,_0xab21a9=_0x1ba442/0x4):_0xab21a9=_0x1ba442/(0x2*Math['PI'])*Math['asin'](0x1/_0x5c896b),_0x5c896b*Math['pow'](0x2,-0xa*_0x23bfbf)*Math['sin'](0x2*(_0x23bfbf-_0xab21a9)*Math['PI']/_0x1ba442)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x4b0c6b){
var _0x1f2db8,_0x3ffc70=0.1,_0x5a16bf=0.4;
if(0x0==_0x4b0c6b)return 0x0;
if(0x1==_0x4b0c6b)return 0x1;
return _0x5a16bf||(_0x5a16bf=0.3),!_0x3ffc70||0x1>_0x3ffc70?(_0x3ffc70=0x1,_0x1f2db8=_0x5a16bf/0x4):_0x1f2db8=_0x5a16bf/(0x2*Math['PI'])*Math['asin'](0x1/_0x3ffc70),0x1>(_0x4b0c6b*=0x2)?-0.5*_0x3ffc70*Math['pow'](0x2,0xa*(_0x4b0c6b-=0x1))*Math['sin'](0x2*(_0x4b0c6b-_0x1f2db8)*Math['PI']/_0x5a16bf):0.5*_0x3ffc70*Math['pow'](0x2,-0xa*(_0x4b0c6b-=0x1))*Math['sin'](0x2*(_0x4b0c6b-_0x1f2db8)*Math['PI']/_0x5a16bf)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x82293f){
return _0x82293f*_0x82293f*(2.70158*_0x82293f-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x14a405){
return(_0x14a405-=0x1)*_0x14a405*(2.70158*_0x14a405+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x57b51d){
return 0x1>(_0x57b51d*=0x2)?0.5*_0x57b51d*_0x57b51d*(3.5949095*_0x57b51d-2.5949095):0.5*((_0x57b51d-=0x2)*_0x57b51d*(3.5949095*_0x57b51d+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x51808d){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x51808d);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x258ad0){
return(_0x258ad0/=0x1)<0x1/2.75?7.5625*_0x258ad0*_0x258ad0:_0x258ad0<0x2/2.75?7.5625*(_0x258ad0-=1.5/2.75)*_0x258ad0+0.75:_0x258ad0<2.5/2.75?7.5625*(_0x258ad0-=2.25/2.75)*_0x258ad0+0.9375:7.5625*(_0x258ad0-=2.625/2.75)*_0x258ad0+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x3cc43c){
return 0.5>_0x3cc43c?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x3cc43c):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x3cc43c-0x1)+0.5;

};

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
},'init':function(_0x30ae54,_0x5587af,_0x1c64f0){
this['parent'](_0x30ae54,_0x5587af,_0x1c64f0),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x7397ab=ig['system']['context'];
_0x7397ab['save'](),_0x7397ab['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x7397ab['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0x7397ab['restore']();

},'setScale':function(_0x2d4234,_0x328e76){
var _0x46ad5f=this['size']['x'],_0x46ac3a=this['size']['y'];
this['scale']['x']=_0x2d4234||this['scale']['x'],this['scale']['y']=_0x328e76||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x46ad5f-this['size']['x'])/0x2,this['pos']['y']+=(_0x46ac3a-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x38048a=getQueryVariable('webview');
if(_0x38048a)switch(_0x38048a){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x38048a=getQueryVariable('debug'))switch(_0x38048a){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x457d9d,_0x1ae067){
this['game']=_0x457d9d,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x1ae067);

},'loadLevel':function(_0x4c2308){
for(var _0x10ad38 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x1790b0=ig['domHandler']['getElementById']('#'+_0x10ad38);
ig['domHandler']['hide'](_0x1790b0);

}return this['currentLevel']=_0x4c2308,this['game']['loadLevel'](this['levels'][_0x4c2308]),!0x0;

},'loadLevelWithoutEntities':function(_0x52ae36){
return this['currentLevel']=_0x52ae36,this['game']['loadLevelWithoutEntities'](this['levels'][_0x52ae36]),!0x0;

},'append':function(_0x3dc8c2){
return newLevels=[],'object'===typeof _0x3dc8c2?(_0x3dc8c2['constructor']===[]['constructor']?newLevels=_0x3dc8c2:newLevels[0x0]=_0x3dc8c2,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x30d2b3){
var _0x4d87be=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x30d2b3&&(_0x4d87be=i);
return 0x0<=_0x4d87be?this['loadLevel'](_0x4d87be):!0x1;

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

},'isSet':function(_0x251efe){
return null!==this['get'](_0x251efe);

},'initUnset':function(_0x2b0d47,_0x300181){
null===this['get'](_0x2b0d47)&&this['set'](_0x2b0d47,_0x300181);

},'get':function(_0x159183){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x159183));

}catch(_0x26534c){
return window['localStorage']['getItem'](_0x159183);

}
},'getInt':function(_0x4fa1a9){
return~~this['get'](_0x4fa1a9);

},'getFloat':function(_0x4a98c1){
return parseFloat(this['get'](_0x4a98c1));

},'getBool':function(_0x2f9a29){
return!!this['get'](_0x2f9a29);

},'key':function(_0x2c533b){
return this['isCapable']()?window['localStorage']['key'](_0x2c533b):null;

},'set':function(_0x3d2370,_0x312254){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3d2370,JSON['stringify'](_0x312254));

}catch(_0x7661ef){
console['log'](_0x7661ef);

}
},'setHighest':function(_0x262d9e,_0x22b325){
_0x22b325>this['getFloat'](_0x262d9e)&&this['set'](_0x262d9e,_0x22b325);

},'remove':function(_0x1a199b){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1a199b);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x2c524c,_0x14fdb4){
null===this['get'](_0x2c524c)&&this['set'](_0x2c524c,_0x14fdb4);

},'set':function(_0x21ac8a,_0x5affa6){
this['tempData'][_0x21ac8a]=JSON['stringify'](_0x5affa6);

},'setHighest':function(_0x964f5e,_0x55a97b){
_0x55a97b>this['getFloat'](_0x964f5e)&&this['set'](_0x964f5e,_0x55a97b);

},'get':function(_0x4995d0){
return'undefined'==typeof this['tempData'][_0x4995d0]?null:JSON['parse'](this['tempData'][_0x4995d0]);

},'getInt':function(_0x3cef90){
return~~this['get'](_0x3cef90);

},'getFloat':function(_0x5c0e70){
return parseFloat(this['get'](_0x5c0e70));

},'getBool':function(_0x1a36f4){
return!!this['get'](_0x1a36f4);

},'isSet':function(_0x4bbba6){
return null!==this['get'](_0x4bbba6);

},'remove':function(){
delete this['tempData']['key'];

},'clear':function(){
this['tempData']={

};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.async')['requires']('impact.game')['defines'](function(){
(function(){
function _0x22d9ac(){

}function _0x26daa6(_0x4afb42){
return _0x4afb42;

}function _0x1c32dd(_0x478051){
return!!_0x478051;

}function _0x44ed15(_0x173f31){
return!_0x173f31;

}function _0x1eef02(_0x4e7c63){
return function(){
if(null===_0x4e7c63)throw Error('Callback\x20was\x20already\x20called.');
_0x4e7c63['apply'](this,arguments),_0x4e7c63=null;

};

}function _0x2734a5(_0x4cf99d){
return function(){
null!==_0x4cf99d&&(_0x4cf99d['apply'](this,arguments),_0x4cf99d=null);

};

}function _0xdeffd3(_0x84bcfb){
return _0x47622b(_0x84bcfb)||'number'===typeof _0x84bcfb['length']&&0x0<=_0x84bcfb['length']&&0x0===_0x84bcfb['length']%0x1;

}function _0x3a6a7c(_0x3c3a74,_0x3fd022){
for(var _0x259080=-0x1,_0x37a00e=_0x3c3a74['length'];
++_0x259080<_0x37a00e;
)_0x3fd022(_0x3c3a74[_0x259080],_0x259080,_0x3c3a74);

}function _0x55953a(_0x2bcf42,_0x1d76e5){
for(var _0x44c7be=-0x1,_0x56de7d=_0x2bcf42['length'],_0x4100fc=Array(_0x56de7d);
++_0x44c7be<_0x56de7d;
)_0x4100fc[_0x44c7be]=_0x1d76e5(_0x2bcf42[_0x44c7be],_0x44c7be,_0x2bcf42);
return _0x4100fc;

}function _0x4f7c24(_0x3c76b8){
return _0x55953a(Array(_0x3c76b8),function(_0x9bb52f,_0x136284){
return _0x136284;

});

}function _0x55c823(_0x1b5057,_0x4fddc5){
for(var _0x3f7cf7=0x0;
_0x3f7cf7<_0x1b5057['length'];
_0x3f7cf7++)if(_0x1b5057[_0x3f7cf7]===_0x4fddc5)return _0x3f7cf7;
return-0x1;

}function _0x273960(_0x16e365){
var _0xc90ea3=-0x1,_0xb17569,_0x18fafd;
if(_0xdeffd3(_0x16e365))return _0xb17569=_0x16e365['length'],function(){
return _0xc90ea3++,_0xc90ea3<_0xb17569?_0xc90ea3:null;

};
return _0x18fafd=_0x204cad(_0x16e365),_0xb17569=_0x18fafd['length'],function(){
return _0xc90ea3++,_0xc90ea3<_0xb17569?_0x18fafd[_0xc90ea3]:null;

};

}function _0x1e59ec(_0x45872c,_0xfa9ea0){
return _0xfa9ea0=null==_0xfa9ea0?_0x45872c['length']-0x1:+_0xfa9ea0,function(){
for(var _0x12284e=Math['max'](arguments['length']-_0xfa9ea0,0x0),_0x27d355=Array(_0x12284e),_0x3a162d=0x0;
_0x3a162d<_0x12284e;
_0x3a162d++)_0x27d355[_0x3a162d]=arguments[_0x3a162d+_0xfa9ea0];
switch(_0xfa9ea0){
case 0x0:return _0x45872c['call'](this,_0x27d355);
case 0x1:return _0x45872c['call'](this,arguments[0x0],_0x27d355);

}
};

}function _0x394f6b(_0x1a49b0){
return function(_0x29488c,_0x5bce6f,_0x6bcf61){
return _0x1a49b0(_0x29488c,_0x6bcf61);

};

}function _0xdce2d8(_0x26a2c7){
return function(_0x2fff05,_0x4aa06d,_0x34ce21){
_0x34ce21=_0x2734a5(_0x34ce21||_0x22d9ac),_0x2fff05=_0x2fff05||[];
var _0x49fd6f=_0x273960(_0x2fff05);
if(0x0>=_0x26a2c7)return _0x34ce21(null);
var _0x5a58f3=!0x1,_0x3f4895=0x0,_0x5f4caf=!0x1;
(function _0x9d0eb0(){
if(_0x5a58f3&&0x0>=_0x3f4895)return _0x34ce21(null);
for(;
_0x3f4895<_0x26a2c7&&!_0x5f4caf;
){
var _0x4ebc75=_0x49fd6f();
if(null===_0x4ebc75){
_0x5a58f3=!0x0,0x0>=_0x3f4895&&_0x34ce21(null);
break;

}_0x3f4895+=0x1,_0x4aa06d(_0x2fff05[_0x4ebc75],_0x4ebc75,_0x1eef02(function(_0xa65a82){
_0x3f4895-=0x1,_0xa65a82?(_0x34ce21(_0xa65a82),_0x5f4caf=!0x0):_0x9d0eb0();

}));

}
}());

};

}function _0x4aa167(_0x2fa49e){
return function(_0x2156ce,_0xdb83b4,_0x8116b1){
return _0x2fa49e(_0x2c8c38['eachOf'],_0x2156ce,_0xdb83b4,_0x8116b1);

};

}function _0xe95c2f(_0x45a8c4){
return function(_0xf811f0,_0x176e4f,_0x2f42e5,_0xe23cfd){
return _0x45a8c4(_0xdce2d8(_0x176e4f),_0xf811f0,_0x2f42e5,_0xe23cfd);

};

}function _0x218ca7(_0x894ecc){
return function(_0x3aaa74,_0x274cbf,_0x2ca453){
return _0x894ecc(_0x2c8c38['eachOfSeries'],_0x3aaa74,_0x274cbf,_0x2ca453);

};

}function _0xa663eb(_0x2f4e7d,_0x5c7cce,_0xe3a255,_0x32a97d){
_0x32a97d=_0x2734a5(_0x32a97d||_0x22d9ac),_0x5c7cce=_0x5c7cce||[];
var _0x5a5abd=_0xdeffd3(_0x5c7cce)?[]:{

};
_0x2f4e7d(_0x5c7cce,function(_0x3ffc42,_0x5edbf4,_0x5151d8){
_0xe3a255(_0x3ffc42,function(_0x23efbb,_0x4a4432){
_0x5a5abd[_0x5edbf4]=_0x4a4432,_0x5151d8(_0x23efbb);

});

},function(_0x5db828){
_0x32a97d(_0x5db828,_0x5a5abd);

});

}function _0x2e2b70(_0x14a093,_0x26f008,_0x2b603f,_0x5d4028){
var _0x4fc349=[];
_0x14a093(_0x26f008,function(_0x55cc68,_0x307e43,_0x42106b){
_0x2b603f(_0x55cc68,function(_0x511d89){
_0x511d89&&_0x4fc349['push']({
'index':_0x307e43,'value':_0x55cc68
}),_0x42106b();

});

},function(){
_0x5d4028(_0x55953a(_0x4fc349['sort'](function(_0x5efb8b,_0x31bc38){
return _0x5efb8b['index']-_0x31bc38['index'];

}),function(_0x43c503){
return _0x43c503['value'];

}));

});

}function _0x1ee329(_0xb21447,_0x4d1541,_0x26d879,_0x18de01){
_0x2e2b70(_0xb21447,_0x4d1541,function(_0x4b2625,_0x31ef17){
_0x26d879(_0x4b2625,function(_0x1d2806){
_0x31ef17(!_0x1d2806);

});

},_0x18de01);

}function _0x1270b8(_0xfb811b,_0x1c7f54,_0x289e9c){
return function(_0x40a3a6,_0x2b2770,_0x322ea7,_0x39bf5e){
function _0x25f3d4(){
_0x39bf5e&&_0x39bf5e(_0x289e9c(!0x1,void 0x0));

}function _0x598fee(_0x1a390c,_0x31715e,_0x22c0fc){
if(!_0x39bf5e)return _0x22c0fc();
_0x322ea7(_0x1a390c,function(_0x39771e){
_0x39bf5e&&_0x1c7f54(_0x39771e)&&(_0x39bf5e(_0x289e9c(!0x0,_0x1a390c)),_0x39bf5e=_0x322ea7=!0x1),_0x22c0fc();

});

}0x3<arguments['length']?_0xfb811b(_0x40a3a6,_0x2b2770,_0x598fee,_0x25f3d4):(_0x39bf5e=_0x322ea7,_0x322ea7=_0x2b2770,_0xfb811b(_0x40a3a6,_0x598fee,_0x25f3d4));

};

}function _0x40a595(_0x1c6591,_0x26e974){
return _0x26e974;

}function _0x12bd50(_0x3530c7,_0x1ba8f4,_0x4888db){
_0x4888db=_0x4888db||_0x22d9ac;
var _0xf2f548=_0xdeffd3(_0x1ba8f4)?[]:{

};
_0x3530c7(_0x1ba8f4,function(_0x524852,_0x41809e,_0x196700){
_0x524852(_0x1e59ec(function(_0x3a030e,_0x1678ca){
0x1>=_0x1678ca['length']&&(_0x1678ca=_0x1678ca[0x0]),_0xf2f548[_0x41809e]=_0x1678ca,_0x196700(_0x3a030e);

}));

},function(_0x3752fe){
_0x4888db(_0x3752fe,_0xf2f548);

});

}function _0xc632f(_0x3a66ca,_0x49a05d,_0x510ae7,_0x383180){
var _0x45a123=[];
_0x3a66ca(_0x49a05d,function(_0x2d99f7,_0x547c52,_0x20068b){
_0x510ae7(_0x2d99f7,function(_0x573137,_0x22497d){
_0x45a123=_0x45a123['concat'](_0x22497d||[]),_0x20068b(_0x573137);

});

},function(_0x5353fb){
_0x383180(_0x5353fb,_0x45a123);

});

}function _0x16d21f(_0x2571a6,_0xc1f907,_0x34b369){
function _0x3b9d15(_0x4d9567,_0x13c2a1,_0x212625,_0x150463){
if(null!=_0x150463&&'function'!==typeof _0x150463)throw Error('task\x20callback\x20must\x20be\x20a\x20function');
_0x4d9567['started']=!0x0,_0x47622b(_0x13c2a1)||(_0x13c2a1=[_0x13c2a1]);
if(0x0===_0x13c2a1['length']&&_0x4d9567['idle']())return _0x2c8c38['setImmediate'](function(){
_0x4d9567['drain']();

});
_0x3a6a7c(_0x13c2a1,function(_0x4bddea){
_0x4bddea={
'data':_0x4bddea,'callback':_0x150463||_0x22d9ac
},_0x212625?_0x4d9567['tasks']['unshift'](_0x4bddea):_0x4d9567['tasks']['push'](_0x4bddea),_0x4d9567['tasks']['length']===_0x4d9567['concurrency']&&_0x4d9567['saturated']();

}),_0x2c8c38['setImmediate'](_0x4d9567['process']);

}function _0x3e84bb(_0xfe13dc,_0xa3bdce){
return function(){
_0x45a7ba-=0x1;
var _0xf84b08=!0x1,_0x58bf1c=arguments;
_0x3a6a7c(_0xa3bdce,function(_0xb1418f){
_0x3a6a7c(_0x119386,function(_0x28ccf3,_0x368909){
_0x28ccf3===_0xb1418f&&!_0xf84b08&&(_0x119386['splice'](_0x368909,0x1),_0xf84b08=!0x0);

}),_0xb1418f['callback']['apply'](_0xb1418f,_0x58bf1c);

}),0x0===_0xfe13dc['tasks']['length']+_0x45a7ba&&_0xfe13dc['drain'](),_0xfe13dc['process']();

};

}if(null==_0xc1f907)_0xc1f907=0x1;
else{
if(0x0===_0xc1f907)throw Error('Concurrency\x20must\x20not\x20be\x20zero');

}var _0x45a7ba=0x0,_0x119386=[],_0x20515b={
'tasks':[],'concurrency':_0xc1f907,'payload':_0x34b369,'saturated':_0x22d9ac,'empty':_0x22d9ac,'drain':_0x22d9ac,'started':!0x1,'paused':!0x1,'push':function(_0x296927,_0x36c48e){
_0x3b9d15(_0x20515b,_0x296927,!0x1,_0x36c48e);

},'kill':function(){
_0x20515b['drain']=_0x22d9ac,_0x20515b['tasks']=[];

},'unshift':function(_0x194ff7,_0xf44164){
_0x3b9d15(_0x20515b,_0x194ff7,!0x0,_0xf44164);

},'process':function(){
for(;
!_0x20515b['paused']&&_0x45a7ba<_0x20515b['concurrency']&&_0x20515b['tasks']['length'];
){
var _0x4f9773=_0x20515b['payload']?_0x20515b['tasks']['splice'](0x0,_0x20515b['payload']):_0x20515b['tasks']['splice'](0x0,_0x20515b['tasks']['length']),_0x1d9eca=_0x55953a(_0x4f9773,function(_0x294a9d){
return _0x294a9d['data'];

});
0x0===_0x20515b['tasks']['length']&&_0x20515b['empty'](),_0x45a7ba+=0x1,_0x119386['push'](_0x4f9773[0x0]),_0x4f9773=_0x1eef02(_0x3e84bb(_0x20515b,_0x4f9773)),_0x2571a6(_0x1d9eca,_0x4f9773);

}
},'length':function(){
return _0x20515b['tasks']['length'];

},'running':function(){
return _0x45a7ba;

},'workersList':function(){
return _0x119386;

},'idle':function(){
return 0x0===_0x20515b['tasks']['length']+_0x45a7ba;

},'pause':function(){
_0x20515b['paused']=!0x0;

},'resume':function(){
if(!0x1!==_0x20515b['paused']){
_0x20515b['paused']=!0x1;
for(var _0x356428=Math['min'](_0x20515b['concurrency'],_0x20515b['tasks']['length']),_0x254e77=0x1;
_0x254e77<=_0x356428;
_0x254e77++)_0x2c8c38['setImmediate'](_0x20515b['process']);

}
}
};
return _0x20515b;

}function _0x4ff68c(_0x1de4da){
return _0x1e59ec(function(_0x532ab3,_0x33e34f){
_0x532ab3['apply'](null,_0x33e34f['concat']([_0x1e59ec(function(_0x2e4fcb,_0x1bb8fa){
'object'===typeof console&&(_0x2e4fcb?console['error']&&console['error'](_0x2e4fcb):console[_0x1de4da]&&_0x3a6a7c(_0x1bb8fa,function(_0x2eb94f){
console[_0x1de4da](_0x2eb94f);

}));

})]));

});

}function _0x4f6a3e(_0x3fdd9e){
return function(_0x24b043,_0x5701ed,_0x528231){
_0x3fdd9e(_0x4f7c24(_0x24b043),_0x5701ed,_0x528231);

};

}function _0x27fc96(_0x1a21c5){
return _0x1e59ec(function(_0x304157,_0x3ef6a1){
var _0x35fd20=_0x1e59ec(function(_0x361c27){
var _0x258cb2=this,_0xbe83db=_0x361c27['pop']();
return _0x1a21c5(_0x304157,function(_0x45d615,_0x4f6ace,_0x2209ff){
_0x45d615['apply'](_0x258cb2,_0x361c27['concat']([_0x2209ff]));

},_0xbe83db);

});
return _0x3ef6a1['length']?_0x35fd20['apply'](this,_0x3ef6a1):_0x35fd20;

});

}function _0x432a7d(_0x19ba92){
return _0x1e59ec(function(_0x4952e0){
var _0x3d8c98=_0x4952e0['pop']();
_0x4952e0['push'](function(){
var _0x557b2b=arguments;
_0x2a1f14?_0x2c8c38['setImmediate'](function(){
_0x3d8c98['apply'](null,_0x557b2b);

}):_0x3d8c98['apply'](null,_0x557b2b);

});
var _0x2a1f14=!0x0;
_0x19ba92['apply'](this,_0x4952e0),_0x2a1f14=!0x1;

});

}var _0x2c8c38={

},_0x200a2c,_0x1034e0='object'===typeof self&&self['self']===self&&self||'object'===typeof global&&global['global']===global&&global||this;
null!=_0x1034e0&&(_0x200a2c=_0x1034e0['async']),_0x2c8c38['noConflict']=function(){
return _0x1034e0['async']=_0x200a2c,_0x2c8c38;

};
var _0x4e8d74=Object['prototype']['toString'],_0x47622b=Array['isArray']||function(_0x3dd174){
return'[object\x20Array]'===_0x4e8d74['call'](_0x3dd174);

},_0x204cad=Object['keys']||function(_0xfd9625){
var _0x596881=[],_0x18bf64;
for(_0x18bf64 in _0xfd9625)_0xfd9625['hasOwnProperty'](_0x18bf64)&&_0x596881['push'](_0x18bf64);
return _0x596881;

},_0x174e3f='function'===typeof setImmediate&&setImmediate,_0x42780b=_0x174e3f?function(_0x56d2ba){
_0x174e3f(_0x56d2ba);

}:function(_0x1e5f54){
setTimeout(_0x1e5f54,0x0);

};
_0x2c8c38['nextTick']='object'===typeof process&&'function'===typeof process['nextTick']?process['nextTick']:_0x42780b,_0x2c8c38['setImmediate']=_0x174e3f?_0x42780b:_0x2c8c38['nextTick'],_0x2c8c38['forEach']=_0x2c8c38['each']=function(_0x635566,_0xb1839f,_0x3e2266){
return _0x2c8c38['eachOf'](_0x635566,_0x394f6b(_0xb1839f),_0x3e2266);

},_0x2c8c38['forEachSeries']=_0x2c8c38['eachSeries']=function(_0x267a82,_0xc715f0,_0x31465a){
return _0x2c8c38['eachOfSeries'](_0x267a82,_0x394f6b(_0xc715f0),_0x31465a);

},_0x2c8c38['forEachLimit']=_0x2c8c38['eachLimit']=function(_0x221532,_0xebd37d,_0x3eddbb,_0x41231d){
return _0xdce2d8(_0xebd37d)(_0x221532,_0x394f6b(_0x3eddbb),_0x41231d);

},_0x2c8c38['forEachOf']=_0x2c8c38['eachOf']=function(_0x578717,_0x1be692,_0x11ba4f){
function _0xc46696(_0x50c570){
_0x36cdf9--,_0x50c570?_0x11ba4f(_0x50c570):null===_0x3cc1fd&&0x0>=_0x36cdf9&&_0x11ba4f(null);

}_0x11ba4f=_0x2734a5(_0x11ba4f||_0x22d9ac),_0x578717=_0x578717||[];
for(var _0x28b137=_0x273960(_0x578717),_0x3cc1fd,_0x36cdf9=0x0;
null!=(_0x3cc1fd=_0x28b137());
)_0x36cdf9+=0x1,_0x1be692(_0x578717[_0x3cc1fd],_0x3cc1fd,_0x1eef02(_0xc46696));
0x0===_0x36cdf9&&_0x11ba4f(null);

},_0x2c8c38['forEachOfSeries']=_0x2c8c38['eachOfSeries']=function(_0x1c59d4,_0xa8fecc,_0x29f4eb){
function _0x303c15(){
var _0x1c4e5b=!0x0;
if(null===_0x4cad37)return _0x29f4eb(null);
_0xa8fecc(_0x1c59d4[_0x4cad37],_0x4cad37,_0x1eef02(function(_0x4cb7c7){
if(_0x4cb7c7)_0x29f4eb(_0x4cb7c7);
else{
_0x4cad37=_0x4e6566();
if(null===_0x4cad37)return _0x29f4eb(null);
_0x1c4e5b?_0x2c8c38['setImmediate'](_0x303c15):_0x303c15();

}
})),_0x1c4e5b=!0x1;

}_0x29f4eb=_0x2734a5(_0x29f4eb||_0x22d9ac),_0x1c59d4=_0x1c59d4||[];
var _0x4e6566=_0x273960(_0x1c59d4),_0x4cad37=_0x4e6566();
_0x303c15();

},_0x2c8c38['forEachOfLimit']=_0x2c8c38['eachOfLimit']=function(_0x326bc6,_0x1c7da5,_0x7e7120,_0x47552f){
_0xdce2d8(_0x1c7da5)(_0x326bc6,_0x7e7120,_0x47552f);

},_0x2c8c38['map']=_0x4aa167(_0xa663eb),_0x2c8c38['mapSeries']=_0x218ca7(_0xa663eb),_0x2c8c38['mapLimit']=_0xe95c2f(_0xa663eb),_0x2c8c38['inject']=_0x2c8c38['foldl']=_0x2c8c38['reduce']=function(_0x3943f1,_0x482488,_0x19750c,_0x262e2d){
_0x2c8c38['eachOfSeries'](_0x3943f1,function(_0x16a1d4,_0x3d9019,_0x448333){
_0x19750c(_0x482488,_0x16a1d4,function(_0x297004,_0x1f4e6b){
_0x482488=_0x1f4e6b,_0x448333(_0x297004);

});

},function(_0x488f65){
_0x262e2d(_0x488f65,_0x482488);

});

},_0x2c8c38['foldr']=_0x2c8c38['reduceRight']=function(_0x1e2d81,_0x4daa2d,_0x4c4a98,_0x49ebd5){
_0x1e2d81=_0x55953a(_0x1e2d81,_0x26daa6)['reverse'](),_0x2c8c38['reduce'](_0x1e2d81,_0x4daa2d,_0x4c4a98,_0x49ebd5);

},_0x2c8c38['transform']=function(_0x1badf7,_0x21ebb6,_0x5d7f8e,_0x4a122d){
0x3===arguments['length']&&(_0x4a122d=_0x5d7f8e,_0x5d7f8e=_0x21ebb6,_0x21ebb6=_0x47622b(_0x1badf7)?[]:{

}),_0x2c8c38['eachOf'](_0x1badf7,function(_0xacac28,_0x4e6504,_0x216683){
_0x5d7f8e(_0x21ebb6,_0xacac28,_0x4e6504,_0x216683);

},function(_0x5c86d6){
_0x4a122d(_0x5c86d6,_0x21ebb6);

});

},_0x2c8c38['select']=_0x2c8c38['filter']=_0x4aa167(_0x2e2b70),_0x2c8c38['selectLimit']=_0x2c8c38['filterLimit']=_0xe95c2f(_0x2e2b70),_0x2c8c38['selectSeries']=_0x2c8c38['filterSeries']=_0x218ca7(_0x2e2b70),_0x2c8c38['reject']=_0x4aa167(_0x1ee329),_0x2c8c38['rejectLimit']=_0xe95c2f(_0x1ee329),_0x2c8c38['rejectSeries']=_0x218ca7(_0x1ee329),_0x2c8c38['any']=_0x2c8c38['some']=_0x1270b8(_0x2c8c38['eachOf'],_0x1c32dd,_0x26daa6),_0x2c8c38['someLimit']=_0x1270b8(_0x2c8c38['eachOfLimit'],_0x1c32dd,_0x26daa6),_0x2c8c38['all']=_0x2c8c38['every']=_0x1270b8(_0x2c8c38['eachOf'],_0x44ed15,_0x44ed15),_0x2c8c38['everyLimit']=_0x1270b8(_0x2c8c38['eachOfLimit'],_0x44ed15,_0x44ed15),_0x2c8c38['detect']=_0x1270b8(_0x2c8c38['eachOf'],_0x26daa6,_0x40a595),_0x2c8c38['detectSeries']=_0x1270b8(_0x2c8c38['eachOfSeries'],_0x26daa6,_0x40a595),_0x2c8c38['detectLimit']=_0x1270b8(_0x2c8c38['eachOfLimit'],_0x26daa6,_0x40a595),_0x2c8c38['sortBy']=function(_0x2c129d,_0x449ce1,_0x16c909){
function _0x38557d(_0x5a50bf,_0x4d7ac4){
var _0x591efe=_0x5a50bf['criteria'],_0x3293a2=_0x4d7ac4['criteria'];
return _0x591efe<_0x3293a2?-0x1:_0x591efe>_0x3293a2?0x1:0x0;

}_0x2c8c38['map'](_0x2c129d,function(_0x561a24,_0x3df585){
_0x449ce1(_0x561a24,function(_0x3c1e0c,_0x1c78ec){
_0x3c1e0c?_0x3df585(_0x3c1e0c):_0x3df585(null,{
'value':_0x561a24,'criteria':_0x1c78ec
});

});

},function(_0x510835,_0x5d538a){
if(_0x510835)return _0x16c909(_0x510835);
_0x16c909(null,_0x55953a(_0x5d538a['sort'](_0x38557d),function(_0x163198){
return _0x163198['value'];

}));

});

},_0x2c8c38['auto']=function(_0x3bc325,_0x47696a,_0x32f7b1){
function _0x3a285b(){
_0x549fcb--,_0x3a6a7c(_0x462688['slice'](0x0),function(_0x1b6c24){
_0x1b6c24();

});

}'function'===typeof _0x47696a&&(_0x32f7b1=_0x47696a,_0x47696a=null),_0x32f7b1=_0x2734a5(_0x32f7b1||_0x22d9ac);
var _0x2677f5=_0x204cad(_0x3bc325),_0x549fcb=_0x2677f5['length'];
if(!_0x549fcb)return _0x32f7b1(null);
_0x47696a||(_0x47696a=_0x549fcb);
var _0x3aea29={

},_0x58b2b9=0x0,_0xf195b0=!0x1,_0x462688=[];
_0x462688['unshift'](function(){
_0x549fcb||_0x32f7b1(null,_0x3aea29);

}),_0x3a6a7c(_0x2677f5,function(_0x1fde37){
function _0x3aafe4(){
var _0x10e9c1;
if(_0x10e9c1=_0x58b2b9<_0x47696a){
var _0x417024=!0x0;
_0x3a6a7c(_0x22c7bd,function(_0x467a8f){
_0x417024=_0x417024&&_0x3aea29['hasOwnProperty'](_0x467a8f);

}),_0x10e9c1=_0x417024&&!_0x3aea29['hasOwnProperty'](_0x1fde37);

}return _0x10e9c1;

}function _0x1254a4(){
if(_0x3aafe4()){
_0x58b2b9++;
var _0x2d326f=_0x55c823(_0x462688,_0x1254a4);
0x0<=_0x2d326f&&_0x462688['splice'](_0x2d326f,0x1),_0x126cfc[_0x126cfc['length']-0x1](_0x132bed,_0x3aea29);

}
}if(!_0xf195b0){
for(var _0x126cfc=_0x47622b(_0x3bc325[_0x1fde37])?_0x3bc325[_0x1fde37]:[_0x3bc325[_0x1fde37]],_0x132bed=_0x1e59ec(function(_0xa9410,_0x476d0a){
_0x58b2b9--,0x1>=_0x476d0a['length']&&(_0x476d0a=_0x476d0a[0x0]);
if(_0xa9410){
var _0xa4d782={

},_0x225f3c=_0x3aea29;
_0x3a6a7c(_0x204cad(_0x225f3c),function(_0x443d51){
_0xa4d782[_0x443d51]=_0x225f3c[_0x443d51];

}),_0xa4d782[_0x1fde37]=_0x476d0a,_0xf195b0=!0x0,_0x32f7b1(_0xa9410,_0xa4d782);

}else _0x3aea29[_0x1fde37]=_0x476d0a,_0x2c8c38['setImmediate'](_0x3a285b);

}),_0x22c7bd=_0x126cfc['slice'](0x0,_0x126cfc['length']-0x1),_0x5b38dc=_0x22c7bd['length'],_0x22d92a;
_0x5b38dc--;
){
if(!(_0x22d92a=_0x3bc325[_0x22c7bd[_0x5b38dc]]))throw Error('Has\x20nonexistent\x20dependency\x20in\x20'+_0x22c7bd['join'](',\x20'));
if(_0x47622b(_0x22d92a)&&0x0<=_0x55c823(_0x22d92a,_0x1fde37))throw Error('Has\x20cyclic\x20dependencies');

}_0x3aafe4()?(_0x58b2b9++,_0x126cfc[_0x126cfc['length']-0x1](_0x132bed,_0x3aea29)):_0x462688['unshift'](_0x1254a4);

}
});

},_0x2c8c38['retry']=function(_0x351a96,_0x57272f,_0x4fee4f){
function _0x317465(_0x30ed7d,_0x4d511e){
function _0x23d928(_0x150be9,_0x8d84fa){
return function(_0x325849){
_0x150be9(function(_0x27626c,_0x2cd14c){
_0x325849(!_0x27626c||_0x8d84fa,{
'err':_0x27626c,'result':_0x2cd14c
});

},_0x4d511e);

};

}function _0x4a19db(_0x22cb1f){
return function(_0x3ba407){
setTimeout(function(){
_0x3ba407(null);

},_0x22cb1f);

};

}for(;
_0x69da6b['times'];
){
var _0x5613c1=!(_0x69da6b['times']-=0x1);
_0xd5063d['push'](_0x23d928(_0x69da6b['task'],_0x5613c1)),!_0x5613c1&&0x0<_0x69da6b['interval']&&_0xd5063d['push'](_0x4a19db(_0x69da6b['interval']));

}_0x2c8c38['series'](_0xd5063d,function(_0x119567,_0x3e3209){
_0x3e3209=_0x3e3209[_0x3e3209['length']-0x1],(_0x30ed7d||_0x69da6b['callback'])(_0x3e3209['err'],_0x3e3209['result']);

});

}var _0xd5063d=[],_0x69da6b={
'times':0x5,'interval':0x0
},_0x3d568a=arguments['length'];
if(0x1>_0x3d568a||0x3<_0x3d568a)throw Error('Invalid\x20arguments\x20-\x20must\x20be\x20either\x20(task),\x20(task,\x20callback),\x20(times,\x20task)\x20or\x20(times,\x20task,\x20callback)');
0x2>=_0x3d568a&&'function'===typeof _0x351a96&&(_0x4fee4f=_0x57272f,_0x57272f=_0x351a96);
if('function'!==typeof _0x351a96){
if(_0x3d568a=_0x69da6b,'number'===typeof _0x351a96)_0x3d568a['times']=parseInt(_0x351a96,0xa)||0x5;
else{
if('object'===typeof _0x351a96)_0x3d568a['times']=parseInt(_0x351a96['times'],0xa)||0x5,_0x3d568a['interval']=parseInt(_0x351a96['interval'],0xa)||0x0;
else throw Error('Unsupported\x20argument\x20type\x20for\x20\x27times\x27:\x20'+typeof _0x351a96);

}
}return _0x69da6b['callback']=_0x4fee4f,_0x69da6b['task']=_0x57272f,_0x69da6b['callback']?_0x317465():_0x317465;

},_0x2c8c38['waterfall']=function(_0xff226e,_0x3e59c3){
function _0x69db06(_0x168c9b){
return _0x1e59ec(function(_0x26c561,_0x3a92b4){
if(_0x26c561)_0x3e59c3['apply'](null,[_0x26c561]['concat'](_0x3a92b4));
else{
var _0x46689d=_0x168c9b['next']();
_0x46689d?_0x3a92b4['push'](_0x69db06(_0x46689d)):_0x3a92b4['push'](_0x3e59c3),_0x432a7d(_0x168c9b)['apply'](null,_0x3a92b4);

}
});

}_0x3e59c3=_0x2734a5(_0x3e59c3||_0x22d9ac);
if(!_0x47622b(_0xff226e))return _0x3e59c3(Error('First\x20argument\x20to\x20waterfall\x20must\x20be\x20an\x20array\x20of\x20functions'));
if(!_0xff226e['length'])return _0x3e59c3();
_0x69db06(_0x2c8c38['iterator'](_0xff226e))();

},_0x2c8c38['parallel']=function(_0xbb8086,_0x37d8cf){
_0x12bd50(_0x2c8c38['eachOf'],_0xbb8086,_0x37d8cf);

},_0x2c8c38['parallelLimit']=function(_0xb16856,_0x583f50,_0x2faa34){
_0x12bd50(_0xdce2d8(_0x583f50),_0xb16856,_0x2faa34);

},_0x2c8c38['series']=function(_0x3759be,_0x129452){
_0x12bd50(_0x2c8c38['eachOfSeries'],_0x3759be,_0x129452);

},_0x2c8c38['iterator']=function(_0x48a264){
function _0x4019c9(_0x1c5b9b){
function _0x2ed391(){
return _0x48a264['length']&&_0x48a264[_0x1c5b9b]['apply'](null,arguments),_0x2ed391['next']();

}return _0x2ed391['next']=function(){
return _0x1c5b9b<_0x48a264['length']-0x1?_0x4019c9(_0x1c5b9b+0x1):null;

},_0x2ed391;

}return _0x4019c9(0x0);

},_0x2c8c38['apply']=_0x1e59ec(function(_0x517b80,_0x1a0c16){
return _0x1e59ec(function(_0x15ef51){
return _0x517b80['apply'](null,_0x1a0c16['concat'](_0x15ef51));

});

}),_0x2c8c38['concat']=_0x4aa167(_0xc632f),_0x2c8c38['concatSeries']=_0x218ca7(_0xc632f),_0x2c8c38['whilst']=function(_0x1cb640,_0x73a2,_0x3bfc90){
_0x3bfc90=_0x3bfc90||_0x22d9ac;
if(_0x1cb640()){
var _0x1d046e=_0x1e59ec(function(_0x272fdc,_0x7c2ddd){
_0x272fdc?_0x3bfc90(_0x272fdc):_0x1cb640['apply'](this,_0x7c2ddd)?_0x73a2(_0x1d046e):_0x3bfc90['apply'](null,[null]['concat'](_0x7c2ddd));

});
_0x73a2(_0x1d046e);

}else _0x3bfc90(null);

},_0x2c8c38['doWhilst']=function(_0x215b4a,_0x33e844,_0x5d2b24){
var _0x126e50=0x0;
return _0x2c8c38['whilst'](function(){
return 0x1>=++_0x126e50||_0x33e844['apply'](this,arguments);

},_0x215b4a,_0x5d2b24);

},_0x2c8c38['until']=function(_0x1fa2cf,_0x56ce73,_0x10202e){
return _0x2c8c38['whilst'](function(){
return!_0x1fa2cf['apply'](this,arguments);

},_0x56ce73,_0x10202e);

},_0x2c8c38['doUntil']=function(_0x260c0d,_0x547e39,_0x53ecd0){
return _0x2c8c38['doWhilst'](_0x260c0d,function(){
return!_0x547e39['apply'](this,arguments);

},_0x53ecd0);

},_0x2c8c38['during']=function(_0x20faa4,_0x1081cb,_0x29a2e6){
_0x29a2e6=_0x29a2e6||_0x22d9ac;
var _0x2103b1=_0x1e59ec(function(_0x2244a6,_0x2f16d5){
_0x2244a6?_0x29a2e6(_0x2244a6):(_0x2f16d5['push'](_0x55660e),_0x20faa4['apply'](this,_0x2f16d5));

}),_0x55660e=function(_0x3ef685,_0x41f1c9){
_0x3ef685?_0x29a2e6(_0x3ef685):_0x41f1c9?_0x1081cb(_0x2103b1):_0x29a2e6(null);

};
_0x20faa4(_0x55660e);

},_0x2c8c38['doDuring']=function(_0x3650c7,_0x2a140f,_0x23fa59){
var _0x55435b=0x0;
_0x2c8c38['during'](function(_0x1c66d6){
0x1>_0x55435b++?_0x1c66d6(null,!0x0):_0x2a140f['apply'](this,arguments);

},_0x3650c7,_0x23fa59);

},_0x2c8c38['queue']=function(_0xd724b0,_0x169420){
return _0x16d21f(function(_0x51b67b,_0x31b820){
_0xd724b0(_0x51b67b[0x0],_0x31b820);

},_0x169420,0x1);

},_0x2c8c38['priorityQueue']=function(_0x9662f3,_0x507ce4){
function _0x1251f2(_0x34a79d,_0x242346){
return _0x34a79d['priority']-_0x242346['priority'];

}function _0x2e7212(_0x3fba47,_0x393223,_0x39b4c5){
for(var _0x193ded=-0x1,_0x5c84e0=_0x3fba47['length']-0x1;
_0x193ded<_0x5c84e0;
){
var _0x2e58d2=_0x193ded+(_0x5c84e0-_0x193ded+0x1>>>0x1);
0x0<=_0x39b4c5(_0x393223,_0x3fba47[_0x2e58d2])?_0x193ded=_0x2e58d2:_0x5c84e0=_0x2e58d2-0x1;

}return _0x193ded;

}var _0x3d336b=_0x2c8c38['queue'](_0x9662f3,_0x507ce4);
return _0x3d336b['push']=function(_0x4ad080,_0x2b0598,_0x58bc24){
if(null!=_0x58bc24&&'function'!==typeof _0x58bc24)throw Error('task\x20callback\x20must\x20be\x20a\x20function');
_0x3d336b['started']=!0x0,_0x47622b(_0x4ad080)||(_0x4ad080=[_0x4ad080]),0x0===_0x4ad080['length']?_0x2c8c38['setImmediate'](function(){
_0x3d336b['drain']();

}):_0x3a6a7c(_0x4ad080,function(_0x493e28){
_0x493e28={
'data':_0x493e28,'priority':_0x2b0598,'callback':'function'===typeof _0x58bc24?_0x58bc24:_0x22d9ac
},_0x3d336b['tasks']['splice'](_0x2e7212(_0x3d336b['tasks'],_0x493e28,_0x1251f2)+0x1,0x0,_0x493e28),_0x3d336b['tasks']['length']===_0x3d336b['concurrency']&&_0x3d336b['saturated'](),_0x2c8c38['setImmediate'](_0x3d336b['process']);

});

},delete _0x3d336b['unshift'],_0x3d336b;

},_0x2c8c38['cargo']=function(_0x196b3a,_0x35d65a){
return _0x16d21f(_0x196b3a,0x1,_0x35d65a);

},_0x2c8c38['log']=_0x4ff68c('log'),_0x2c8c38['dir']=_0x4ff68c('dir'),_0x2c8c38['memoize']=function(_0x543916,_0x505e87){
var _0x9f82d8={

},_0x5d7db2={

},_0x4a515b=Object['prototype']['hasOwnProperty'];
_0x505e87=_0x505e87||_0x26daa6;
var _0x5baa3d=_0x1e59ec(function(_0x41c7a4){
var _0x1807a1=_0x41c7a4['pop'](),_0x222b7e=_0x505e87['apply'](null,_0x41c7a4);
_0x4a515b['call'](_0x9f82d8,_0x222b7e)?_0x2c8c38['setImmediate'](function(){
_0x1807a1['apply'](null,_0x9f82d8[_0x222b7e]);

}):_0x4a515b['call'](_0x5d7db2,_0x222b7e)?_0x5d7db2[_0x222b7e]['push'](_0x1807a1):(_0x5d7db2[_0x222b7e]=[_0x1807a1],_0x543916['apply'](null,_0x41c7a4['concat']([_0x1e59ec(function(_0x5ad636){
_0x9f82d8[_0x222b7e]=_0x5ad636;
var _0x1576af=_0x5d7db2[_0x222b7e];
delete _0x5d7db2[_0x222b7e];
for(var _0x2929e0=0x0,_0x42d82f=_0x1576af['length'];
_0x2929e0<_0x42d82f;
_0x2929e0++)_0x1576af[_0x2929e0]['apply'](null,_0x5ad636);

})])));

});
return _0x5baa3d['memo']=_0x9f82d8,_0x5baa3d['unmemoized']=_0x543916,_0x5baa3d;

},_0x2c8c38['unmemoize']=function(_0x3c2883){
return function(){
return(_0x3c2883['unmemoized']||_0x3c2883)['apply'](null,arguments);

};

},_0x2c8c38['times']=_0x4f6a3e(_0x2c8c38['map']),_0x2c8c38['timesSeries']=_0x4f6a3e(_0x2c8c38['mapSeries']),_0x2c8c38['timesLimit']=function(_0x36aa90,_0x249177,_0x1090cd,_0x309387){
return _0x2c8c38['mapLimit'](_0x4f7c24(_0x36aa90),_0x249177,_0x1090cd,_0x309387);

},_0x2c8c38['seq']=function(){
var _0x1693b8=arguments;
return _0x1e59ec(function(_0x4ff94c){
var _0x42418a=this,_0x38552f=_0x4ff94c[_0x4ff94c['length']-0x1];
'function'==typeof _0x38552f?_0x4ff94c['pop']():_0x38552f=_0x22d9ac,_0x2c8c38['reduce'](_0x1693b8,_0x4ff94c,function(_0x52d279,_0x135101,_0x52fff6){
_0x135101['apply'](_0x42418a,_0x52d279['concat']([_0x1e59ec(function(_0x13adcd,_0x5c37d1){
_0x52fff6(_0x13adcd,_0x5c37d1);

})]));

},function(_0x1b0004,_0x33606e){
_0x38552f['apply'](_0x42418a,[_0x1b0004]['concat'](_0x33606e));

});

});

},_0x2c8c38['compose']=function(){
return _0x2c8c38['seq']['apply'](null,Array['prototype']['reverse']['call'](arguments));

},_0x2c8c38['applyEach']=_0x27fc96(_0x2c8c38['eachOf']),_0x2c8c38['applyEachSeries']=_0x27fc96(_0x2c8c38['eachOfSeries']),_0x2c8c38['forever']=function(_0x536a91,_0x136420){
function _0x29c568(_0xb6ac89){
if(_0xb6ac89)return _0x31734e(_0xb6ac89);
_0x1b091f(_0x29c568);

}var _0x31734e=_0x1eef02(_0x136420||_0x22d9ac),_0x1b091f=_0x432a7d(_0x536a91);
_0x29c568();

},_0x2c8c38['ensureAsync']=_0x432a7d,_0x2c8c38['constant']=_0x1e59ec(function(_0x50444b){
var _0x5ddc9e=[null]['concat'](_0x50444b);
return function(_0x44f104){
return _0x44f104['apply'](this,_0x5ddc9e);

};

}),_0x2c8c38['wrapSync']=_0x2c8c38['asyncify']=function(_0x48f5e9){
return _0x1e59ec(function(_0x337e81){
var _0x5f2922=_0x337e81['pop'](),_0x925c59;
try{
_0x925c59=_0x48f5e9['apply'](this,_0x337e81);

}catch(_0x5508db){
return _0x5f2922(_0x5508db);

}_0x337e81=typeof _0x925c59;
if(('function'===_0x337e81||'object'===_0x337e81&&_0x925c59)&&'function'===typeof _0x925c59['then'])_0x925c59['then'](function(_0x482502){
_0x5f2922(null,_0x482502);

})['catch'](function(_0x2a87f3){
_0x5f2922(_0x2a87f3['message']?_0x2a87f3:Error(_0x2a87f3));

});
else _0x5f2922(null,_0x925c59);

});

},'object'===typeof module&&module['exports']?module['exports']=_0x2c8c38:'function'===typeof define&&define['amd']?define([],function(){
return _0x2c8c38;

}):_0x1034e0['async']=_0x2c8c38;

}());

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(console['log']('Fullscreen\x20plugin\x20v1.1'),this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x13e777){

}
},'requestFullscreen':function(){
var _0x525e89=document['documentElement'];
_0x525e89['requestFullscreen']?_0x525e89['requestFullscreen']():_0x525e89['webkitRequestFullscreen']?_0x525e89['webkitRequestFullscreen']():_0x525e89['mozRequestFullScreen']?_0x525e89['mozRequestFullScreen']():_0x525e89['msRequestFullscreen']?_0x525e89['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x32bccf){
var _0x434ae5=ig['Fullscreen']['divs'],_0x471ce0;
for(_0x471ce0 in _0x434ae5)_0x434ae5=ig['domHandler']['getElementById']('#'+_0x471ce0),ig['domHandler']['hide'](_0x434ae5);
return this['parent'](_0x32bccf);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x7e4b9c=ig['Fullscreen']['divs'],_0x43aab7;
for(_0x43aab7 in _0x7e4b9c){
var _0x30a146=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x1dc768=ig['domHandler']['getElementById']('#'+_0x43aab7),_0x13791c=_0x7e4b9c[_0x43aab7]['entity_pos_x'],_0x57fd59=_0x7e4b9c[_0x43aab7]['entity_pos_y'],_0x3089c4=_0x7e4b9c[_0x43aab7]['width'],_0x39d6b8=_0x7e4b9c[_0x43aab7]['height'],_0x5e0d17=ig['domHandler']['getElementById']('#canvas'),_0x116c17=ig['domHandler']['getOffsets'](_0x5e0d17);
ig['ua']['mobile']?(_0x5e0d17=_0x116c17['left'],_0x116c17=_0x116c17['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x13791c=Math['floor'](_0x5e0d17+_0x13791c*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x57fd59=Math['floor'](_0x116c17+_0x57fd59*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3089c4=Math['floor'](_0x3089c4*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x39d6b8=Math['floor'](_0x39d6b8*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x13791c=Math['floor'](_0x13791c*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x57fd59=Math['floor'](_0x57fd59*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3089c4=Math['floor'](_0x3089c4*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x39d6b8=Math['floor'](_0x39d6b8*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x5e0d17=_0x116c17['left'],_0x116c17=_0x116c17['top'],_0x13791c=Math['floor'](_0x5e0d17+_0x13791c*_0x30a146)+'px',_0x57fd59=Math['floor'](_0x116c17+_0x57fd59*_0x30a146)+'px',_0x3089c4=Math['floor'](_0x3089c4*_0x30a146)+'px',_0x39d6b8=Math['floor'](_0x39d6b8*_0x30a146)+'px'),ig['domHandler']['css'](_0x1dc768,{
'float':'left','position':'absolute','left':_0x13791c,'top':_0x57fd59,'width':_0x3089c4,'height':_0x39d6b8,'z-index':0x3
}),_0x7e4b9c[_0x43aab7]['font-size']&&ig['domHandler']['css'](_0x1dc768,{
'font-size':_0x7e4b9c[_0x43aab7]['font-size']*_0x30a146+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0x270e,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x24f032,_0x5e9ec1,_0x31419f){
this['parent'](_0x24f032,_0x5e9ec1,_0x31419f),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();
var _0x2b69a4=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x2b69a4&&ig['domHandler']['hide'](_0x2b69a4);

},'show':function(){
this['isShown']=!0x0;
var _0x41cc26=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x41cc26&&ig['domHandler']['show'](_0x41cc26);

},'hide':function(){
this['isShown']=!0x1;
var _0x4aa3ff=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4aa3ff&&ig['domHandler']['hide'](_0x4aa3ff);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x4bac39=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4bac39?(ig['domHandler']['show'](_0x4bac39),ig['domHandler']['attr'](_0x4bac39,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x2b07b4,_0x2f52af){
_0x2b07b4=this['pos']['x'],_0x2f52af=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x2b07b4&&this['prevPos']['y']===_0x2f52af)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x2b07b4,this['prevPos']['y']=_0x2f52af);

},'draw':function(){
this['isReady']&&this['isShown']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x93d231=this['identifier'],_0x32e903=this['invisImagePath'],_0x13ba0d=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x13ba0d,'id',_0x93d231),ig['domHandler']['attr'](_0x13ba0d,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x554bf2=ig['domHandler']['create']('a'),_0x47a468=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x47a468,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x47a468,'src',_0x32e903),_0x32e903=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0xc2ac13=ig['domHandler']['getElementById']('#canvas'),_0xc2ac13=ig['domHandler']['getOffsets'](_0xc2ac13),_0x52b029=_0xc2ac13['left'],_0x2be36f=_0xc2ac13['top'];
console['log'](_0xc2ac13['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xc2ac13=Math['floor'](_0x52b029+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2be36f=Math['floor'](_0x2be36f+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x52b029=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x32e903=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xc2ac13=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2be36f=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x52b029=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x32e903=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0xc2ac13=ig['domHandler']['getElementById']('#canvas'),_0xc2ac13=ig['domHandler']['getOffsets'](_0xc2ac13),_0x52b029=_0xc2ac13['left'],_0x2be36f=_0xc2ac13['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xc2ac13=Math['floor'](_0x52b029+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2be36f=Math['floor'](_0x2be36f+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x52b029=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x32e903=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xc2ac13=Math['floor'](_0x52b029+this['pos']['x']*_0x32e903)+'px',_0x2be36f=Math['floor'](_0x2be36f+this['pos']['y']*_0x32e903)+'px',_0x52b029=Math['floor'](this['size']['x']*_0x32e903)+'px',_0x32e903=Math['floor'](this['size']['y']*_0x32e903)+'px');
ig['domHandler']['css'](_0x13ba0d,{
'float':'left','position':'absolute','left':_0xc2ac13,'top':_0x2be36f,'width':_0x52b029,'height':_0x32e903,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x13ba0d,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x554bf2,_0x47a468),ig['domHandler']['appendChild'](_0x13ba0d,_0x554bf2),ig['domHandler']['appendToBody'](_0x13ba0d),ig['Fullscreen']['divs'][_0x93d231]={

},ig['Fullscreen']['divs'][_0x93d231]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x93d231]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x93d231]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x93d231]['entity_pos_y']=this['pos']['y'];

}
});

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x70f496,_0x223efe,_0x2127e6){
this['parent'](_0x70f496,_0x223efe,_0x2127e6),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x70f496=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x223efe=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x70f496['chain'](_0x223efe),_0x70f496['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x1f793f){
for(k in dynamicClickableEntityDivs)if(k==_0x1f793f)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4c987f,_0x3cee94,_0x11f022){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4c987f)?(ig['game']['showOverlay']([_0x4c987f]),$('#'+_0x4c987f)['find']('[href]')['attr']('href',_0x3cee94)):this['createClickableOutboundLayer'](_0x4c987f,_0x3cee94,'media/graphics/misc/invisible.png',_0x11f022));

},'createClickableOutboundLayer':function(_0x1651e4,_0x1f861b,_0x59af42,_0x1c3f90){
var _0x5bfcab=ig['$new']('div');
_0x5bfcab['id']=_0x1651e4,document['body']['appendChild'](_0x5bfcab),_0x5bfcab=$('#'+_0x5bfcab['id']),_0x5bfcab['css']('float','left'),_0x5bfcab['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x5a16a0=window['innerHeight']/mobileHeight,_0x44c68e=window['innerWidth']/mobileWidth;
_0x5bfcab['css']('left',this['pos']['x']*_0x44c68e),_0x5bfcab['css']('top',this['pos']['y']*_0x5a16a0),_0x5bfcab['css']('width',this['size']['x']*_0x44c68e),_0x5bfcab['css']('height',this['size']['y']*_0x5a16a0);

}else _0x5a16a0=w/0x2-destW/0x2,_0x44c68e=h/0x2-destH/0x2,console['log'](_0x5a16a0,_0x44c68e),_0x5bfcab['css']('left',_0x5a16a0+this['pos']['x']*multiplier),_0x5bfcab['css']('top',_0x44c68e+this['pos']['y']*multiplier),_0x5bfcab['css']('width',this['size']['x']*multiplier),_0x5bfcab['css']('height',this['size']['y']*multiplier);
_0x1c3f90?_0x5bfcab['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1f861b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x59af42+'\x27></a>'):_0x5bfcab['html']('<a\x20href=\x27'+_0x1f861b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x59af42+'\x27></a>'),dynamicClickableEntityDivs[_0x1651e4]={

},dynamicClickableEntityDivs[_0x1651e4]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x1651e4]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x1651e4]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x1651e4]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x3e8,'init':function(_0x4f3b8b,_0x39c380,_0x791808){
this['parent'](_0x4f3b8b,_0x39c380,_0x791808),!ig['global']['wm']&&!isNaN(_0x791808['zIndex'])&&(this['zIndex']=_0x791808['zIndex']),_0x4f3b8b=Math['floor'](0x100*Math['random']()),_0x39c380=Math['floor'](0x100*Math['random']()),_0x791808=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x4f3b8b+','+_0x791808+','+_0x39c380+',1)';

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
'version':'1.0.0','pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x17aa27){
this['pos']=new Vector2(_0x17aa27['pos']['x'],_0x17aa27['pos']['y']),this['size']=new Vector2(_0x17aa27['size']['x'],_0x17aa27['size']['y']);
var _0x7c4e04='more-games',_0x5dc2b2='https://example.invalid',_0x25e432=!0x1;
_0x17aa27['div_layer_name']&&(_0x7c4e04=_0x17aa27['div_layer_name']),_0x17aa27['link']&&(_0x5dc2b2=_0x17aa27['link']),_0x17aa27['newWindow']&&(_0x25e432=_0x17aa27['newWindow']),this['createClickableLayer'](_0x7c4e04,_0x5dc2b2,_0x25e432);

},'createClickableLayer':function(_0xe735ee,_0x566977,_0x3692c1){
this['identifier']=_0xe735ee;
var _0x3146d1=ig['domHandler']['getElementById']('#'+_0xe735ee);
_0x3146d1?(ig['domHandler']['show'](_0x3146d1),ig['domHandler']['attr'](_0x3146d1,'href',_0x566977)):this['createClickableOutboundLayer'](_0xe735ee,_0x566977,this['invisImagePath'],_0x3692c1);

},'update':function(_0x30ac94,_0x2422db,_0x29f6fe,_0x4e3bd3){
this['pos']['x']===_0x30ac94&&this['pos']['y']===_0x2422db&&this['size']['x']===_0x29f6fe&&this['size']['y']===_0x4e3bd3||(this['pos']['x']=_0x30ac94,this['pos']['y']=_0x2422db,this['size']['x']=_0x29f6fe,this['size']['y']=_0x4e3bd3,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],_0x30ac94=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateCSS'](_0x30ac94));

},'createClickableOutboundLayer':function(_0x3ce04b,_0x867d34,_0x36964e,_0x42e212){
var _0x4f08b1=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4f08b1,'id',_0x3ce04b);
var _0x392dd3=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x4f08b1,'mousedown',function(_0x3b2aaa){
_0x3b2aaa['preventDefault']();

}),_0x42e212?(ig['domHandler']['attr'](_0x392dd3,'href',_0x867d34),ig['domHandler']['attr'](_0x392dd3,'target','_blank')):ig['domHandler']['attr'](_0x392dd3,'href',_0x867d34),_0x867d34=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x867d34,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x867d34,'src',_0x36964e),ig['domHandler']['addEvent'](_0x4f08b1,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x392dd3,_0x867d34),ig['domHandler']['appendChild'](_0x4f08b1,_0x392dd3),ig['domHandler']['appendToBody'](_0x4f08b1),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3ce04b]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3ce04b]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3ce04b]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3ce04b]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3ce04b]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x4f08b1);

},'updateCSS':function(_0x3aac83){
var _0x3608ad=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x87cfd2=ig['domHandler']['getElementById']('#canvas'),_0xc06ae0=ig['domHandler']['getOffsets'](_0x87cfd2),_0x87cfd2=_0xc06ae0['left'],_0xc06ae0=_0xc06ae0['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x87cfd2=Math['floor'](_0x87cfd2+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xc06ae0=Math['floor'](_0xc06ae0+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x21f959=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3608ad=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x87cfd2=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xc06ae0=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x21f959=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3608ad=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x87cfd2=ig['domHandler']['getElementById']('#canvas'),_0xc06ae0=ig['domHandler']['getOffsets'](_0x87cfd2),_0x87cfd2=_0xc06ae0['left'],_0xc06ae0=_0xc06ae0['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x87cfd2=Math['floor'](_0x87cfd2+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xc06ae0=Math['floor'](_0xc06ae0+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x21f959=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3608ad=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x87cfd2=Math['floor'](_0x87cfd2+this['pos']['x']*_0x3608ad)+'px',_0xc06ae0=Math['floor'](_0xc06ae0+this['pos']['y']*_0x3608ad)+'px',_0x21f959=Math['floor'](this['size']['x']*_0x3608ad)+'px',_0x3608ad=Math['floor'](this['size']['y']*_0x3608ad)+'px');
ig['domHandler']['css'](_0x3aac83,{
'float':'left','position':'absolute','left':_0x87cfd2,'top':_0xc06ae0,'width':_0x21f959,'height':_0x3608ad,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x146267,_0x437dad,_0x377665){
this['parent'](_0x146267,_0x437dad,_0x377665);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x377665&&_0x377665['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x377665['div_layer_name']?_0x377665['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2ea6b0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2ea6b0);

},'hide':function(){
var _0x37c063=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x37c063);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x36267f,_0x188ac9,_0x5a1f3b){
this['parent'](_0x36267f,_0x188ac9,_0x5a1f3b);
if(_0x5a1f3b)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x36267f=_0x5a1f3b['div_layer_name'],console['log']('settings.centralize:',_0x5a1f3b['centralize']),_0x5a1f3b['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x36267f='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x36267f,'centralize':centralize
});

}catch(_0xf9b524){
console['log'](_0xf9b524);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'zIndex':0x270e,'size':{
'x':0x1d2,'y':0x87
},'animSheet':new ig['AnimationSheet']('media/graphics/game/bttn.png',0x1d2,0x87),'opacity':0x1,'fontStyle':'Riffic','clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x59870d,_0x4cc87d,_0x840b3b){
this['parent'](_0x59870d,_0x4cc87d,_0x840b3b),ig['global']['wm']||(this['div_layer_name']=_0x840b3b['div_layer_name']?_0x840b3b['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['animSheet'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'draw':function(){
this['parent']();
var _0x48ab73=ig['system']['context'],_0x579015=0x3c;
this['mouseOver']&&(_0x579015*=this['scale']['x']),_0x48ab73['font']=_0x579015+'px\x20'+this['fontStyle'],_0x48ab73['fillStyle']='white',_0x48ab73['textAlign']='center',_0x48ab73['textBaseline']='alphabetic',_0x579015=ig['system']['context']['globalAlpha'],ig['system']['context']['globalAlpha']=this['opacity'],_0x48ab73['fillText'](_STRINGS['Game']['ButtonLabels']['MoreGames'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+1.3*(this['size']['y']/0x2)),ig['system']['context']['globalAlpha']=_0x579015,this['drawOpaqueBlack']();

},'update':function(){
this['parent']();
if(ig['game']['poppaused']){
if(!ig['game']['mainMenu']['mainGame']['ongoingGame']){
var _0x248c68=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x248c68);

}
}else!ig['game']['poppaused']&&!ig['game']['mainMenu']['mainGame']['ongoingGame']&&(_0x248c68=ig['domHandler']['getElementById']('#'+this['div_layer_name']),ig['domHandler']['show'](_0x248c68));
this['currentAnim']['alpha']=this['opacity'],_0x248c68=ig['game']['io']['mouse']['getPos'](),!ig['ua']['mobile']&&!this['disable']&&_0x248c68['x']>=this['pos']['x']&&_0x248c68['x']<=this['pos']['x']+this['size']['x']&&_0x248c68['y']>=this['pos']['y']&&_0x248c68['y']<=this['pos']['y']+this['size']['y']&&!ig['game']['poppaused']?(this['mouseOver']=!0x0,this['setScale'](1.1,1.1)):(this['mouseOver']=!0x1,this['setScale'](0x1,0x1));

},'disableClick':function(){
this['disable']=!0x0;
var _0x1a009e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x1a009e);

},'enableClick':function(){
this['disable']=!0x1;
var _0x5c6846=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x5c6846);

},'show':function(_0x9681ed,_0x1d0760){
this['disable']=!0x0,null==_0x9681ed&&(_0x9681ed=0.5);
var _0x1a464f=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1a464f),this['pos']['x']=0x21c-this['size']['x']/0x2,this['tween']({
'opacity':0x1
},_0x9681ed,{
'onComplete':function(){
this['disable']=!0x1,_0x1d0760?_0x1d0760():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0x16f776,_0x4e898a){
this['disable']=!0x0,null==_0x16f776&&(_0x16f776=0.5);
var _0x1e6e35=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x1e6e35),this['tween']({
'opacity':0x0
},_0x16f776,{
'onComplete':function(){
this['disable']=!0x1,this['__oldX']=this['pos']['x'],this['pos']['x']=-0x3e7,_0x4e898a?_0x4e898a():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'drawOpaqueBlack':function(){
var _0x3577a4=ig['system']['context'],_0x26b59e=ig['system']['realWidth'],_0x79b0ac=ig['system']['realHeight'];
this['_____showOpaqueBlack']&&(_0x3577a4['save'](),_0x3577a4['beginPath'](),_0x3577a4['globalAlpha']=0.8,_0x3577a4['rect'](0x0,0x0,_0x26b59e,_0x79b0ac),_0x3577a4['fillStyle']='black',_0x3577a4['fill'](),_0x3577a4['restore']());

},'showOpaqueBlack':function(_0x31c17a){
this['_____showOpaqueBlack']=_0x31c17a;

},'clicked':function(){
this['disable']||ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['click']);

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x2fbecd){
this['objectArray']['push'](_0x2fbecd);

},'clickObject':function(_0x55f96b){
this['isFirstPressed']&&'function'==typeof _0x55f96b['clicked']&&(_0x55f96b['clicked'](),this['addToClickedObjectList'](_0x55f96b)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x55f96b['clicking']&&_0x55f96b['clicking'](),this['isReleased']&&'function'==typeof _0x55f96b['released']&&(_0x55f96b['released'](),this['removeFromClickedObjectList'](_0x55f96b));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x522aaf=null,_0x122b42=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x122b42&&(_0x122b42=this['objectArray'][a]['zIndex'],_0x522aaf=this['objectArray'][a]);
if(null!=_0x522aaf)null!=this['hoveringItem']?this['hoveringItem']!=_0x522aaf&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x522aaf['over']&&_0x522aaf['over']()):'function'==typeof _0x522aaf['over']&&_0x522aaf['over'](),this['hoveringItem']=_0x522aaf,this['clickObject'](_0x522aaf),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x522aaf=0x0;
_0x522aaf<this['clickedObjectList']['length'];
_0x522aaf++)_0x122b42=this['clickedObjectList'][_0x522aaf],'function'==typeof _0x122b42['releasedOutside']&&_0x122b42['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x1fbc61){
this['clickedObjectList']['push'](_0x1fbc61);

},'removeFromClickedObjectList':function(_0x537c45){
for(var _0x42d476=[],_0x850aef=0x0;
_0x850aef<this['clickedObjectList']['length'];
_0x850aef++){
var _0x34c463=this['clickedObjectList'][_0x850aef];
_0x34c463!=_0x537c45&&_0x42d476['push'](_0x34c463);

}this['clickedObjectList']=_0x42d476;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x53f2b5,_0x4b3cfb,_0xe44b0f){
this['parent'](_0x53f2b5,_0x4b3cfb,_0xe44b0f);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x17c6f7,_0x3326bc,_0x5836a9){
this['parent'](_0x17c6f7,_0x3326bc,_0x5836a9),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x271c26){
for(k in dynamicClickableEntityDivs)if(k==_0x271c26)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1262c,_0x48b123,_0x542f1b){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1262c)?(ig['game']['showOverlay']([_0x1262c]),$('#'+_0x1262c)['find']('[href]')['attr']('href',_0x48b123)):this['createClickableOutboundLayer'](_0x1262c,_0x48b123,'media/graphics/misc/invisible.png',_0x542f1b));

},'createClickableOutboundLayer':function(_0x4f2b20,_0x439b85,_0x1c6c17,_0x2ba10d){
var _0x5f250b=ig['$new']('div');
_0x5f250b['id']=_0x4f2b20,document['body']['appendChild'](_0x5f250b),$('#'+_0x5f250b['id'])['css']('float','left'),$('#'+_0x5f250b['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x5f250b['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x5f250b['id'])['css']('position','absolute');
var _0x258ba5=w/0x2-destW/0x2,_0x3007b0=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x5f250b['id'])['css']('left',this['pos']['x']),$('#'+_0x5f250b['id'])['css']('top',this['pos']['y'])):($('#'+_0x5f250b['id'])['css']('left',_0x258ba5+this['pos']['x']*multiplier),$('#'+_0x5f250b['id'])['css']('top',_0x3007b0+this['pos']['y']*multiplier)),_0x2ba10d?$('#'+_0x5f250b['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x439b85+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1c6c17+'\x27></a>'):$('#'+_0x5f250b['id'])['html']('<a\x20href=\x27'+_0x439b85+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1c6c17+'\x27></a>'),dynamicClickableEntityDivs[_0x4f2b20]={

},dynamicClickableEntityDivs[_0x4f2b20]['width']=$('#'+_0x5f250b['id'])['width'](),dynamicClickableEntityDivs[_0x4f2b20]['height']=$('#'+_0x5f250b['id'])['height'](),dynamicClickableEntityDivs[_0x4f2b20]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x4f2b20]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x3f759f=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3f759f['length'];
i++)_0x3f759f[i]!=this&&(_0x3f759f[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x508d48=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x508d48['length'];
i++)_0x508d48[i]!=this&&(_0x508d48[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x4ebdad,_0x5383ed,_0x5ece62){
this['parent'](_0x4ebdad,_0x5383ed,_0x5ece62),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x21e035,_0x4fc7a0,_0x5025a7,_0x5a7136,_0x19f4ca){
return _0x21e035={
'x':_0x4fc7a0,'y':_0x5025a7,'width':_0x5a7136,'height':_0x19f4ca,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x21e035
},this['objects']['push'](_0x21e035),_0x21e035;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x57e49f=ig['system']['tick'];
_0x57e49f>0x1/0x3c&&(_0x57e49f=0x1/0x3c),this['updateLocalTween'](_0x57e49f),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x29a9a9){

}
},'addLocalDelayedCall':function(_0x58b632,_0x1f9c61){
this['addLocalTweenTo'](null,{

},_0x58b632,this['easeNone'],0x0,_0x1f9c61);

},'addLocalTweenTo':function(_0x477b8e,_0x49fa62,_0x556937,_0x2c988c,_0x2a0cd6,_0x308200){
'undefined'==typeof _0x2a0cd6&&(_0x2a0cd6=0x0),'undefined'==typeof _0x2c988c&&(_0x2c988c=this['easeNone']),'undefined'==typeof _0x308200&&(_0x308200=null),_0x556937={
'obj':_0x477b8e,'endProperties':_0x49fa62,'duration':_0x556937,'easing':_0x2c988c,'delay':_0x2a0cd6,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x308200
};
for(var _0x5cde74 in _0x49fa62)Object['hasOwnProperty']['call'](_0x49fa62,_0x5cde74)&&(_0x556937['startProperties'][_0x5cde74]=_0x477b8e[_0x5cde74],_0x556937['deltaProperties'][_0x5cde74]=_0x49fa62[_0x5cde74]-_0x477b8e[_0x5cde74]);
this['localTweens']['push'](_0x556937);

},'updateLocalTween':function(_0x547569){
for(var _0x919417=0x0;
_0x919417<this['localTweens']['length'];
_0x919417++){
var _0x407f09=this['localTweens'][_0x919417];
if(0x0<_0x407f09['delay'])_0x407f09['delay']-=_0x547569;
else{
_0x407f09['elapsed']+=_0x547569;
for(var _0x1bcd2d in _0x407f09['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x407f09['deltaProperties'],_0x1bcd2d)){
var _0x2cb9f0=_0x407f09['deltaProperties'][_0x1bcd2d],_0x54f8d8=_0x407f09['startProperties'][_0x1bcd2d],_0x4f7037=_0x407f09['easing'],_0x528af0=_0x407f09['elapsed']/_0x407f09['duration'];
0x1<_0x528af0&&(_0x528af0=0x1),_0x528af0=_0x4f7037(_0x528af0),_0x407f09['obj'][_0x1bcd2d]=_0x54f8d8+_0x2cb9f0*_0x528af0;

}if(_0x407f09['elapsed']>=_0x407f09['duration']&&(this['localTweens']['splice'](_0x919417,0x1),_0x919417--,_0x407f09['onComplete']))_0x407f09['onComplete']();

}
}
},'quadOut':function(_0x568fd4){
return-_0x568fd4*(_0x568fd4-0x2);

},'quartOut':function(_0x41f233){
return-(--_0x41f233*_0x41f233*_0x41f233*_0x41f233-0x1);

},'backOut':function(_0x2ef3eb){
return(_0x2ef3eb-=0x1)*_0x2ef3eb*(2.70158*_0x2ef3eb+1.70158)+0x1;

},'easeNone':function(_0x442c92){
return _0x442c92;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x1fee46=ig['system']['context'];
_0x1fee46['fillStyle']='#ffffff',_0x1fee46['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x1fee46=0x0;
_0x1fee46<this['objects']['length'];
_0x1fee46++){
var _0x4b56e7=this['objects'][_0x1fee46];
0x1<_0x4b56e7['alpha']&&(_0x4b56e7['alpha']=0x1);
if(0x0!=_0x4b56e7['scaleX']&&0x0!=_0x4b56e7['scaleY']&&0x0<_0x4b56e7['alpha'])this[_0x4b56e7['drawFunctionName']](_0x4b56e7);

}
}
},'drawLogoShield':function(_0x90cac7){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x2e6526=this['logoCanvas']['getContext']('2d'),_0x5ac065=_0x90cac7['width']*_0x90cac7['scaleX'],_0x145387=_0x90cac7['height']*_0x90cac7['scaleY'],_0x37b684=0x0,_0x7f732d=0x0;
_0x2e6526['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x2e6526['save'](),_0x2e6526['fillStyle']='#e35026',_0x2e6526['beginPath'](),_0x2e6526['moveTo'](_0x37b684+0.06*_0x5ac065,_0x7f732d),_0x2e6526['lineTo'](_0x37b684+0.94*_0x5ac065,_0x7f732d),_0x2e6526['lineTo'](_0x37b684+0.86*_0x5ac065,_0x7f732d+0.89*_0x145387),_0x2e6526['lineTo'](_0x37b684+0.5*_0x5ac065,_0x7f732d+_0x145387),_0x2e6526['lineTo'](_0x37b684+0.14*_0x5ac065,_0x7f732d+0.89*_0x145387),_0x2e6526['closePath'](),_0x2e6526['fill'](),_0x2e6526['fillStyle']='#ee652b',_0x2e6526['beginPath'](),_0x2e6526['moveTo'](_0x37b684+0.5*_0x5ac065,_0x7f732d+0.07*_0x145387),_0x2e6526['lineTo'](_0x37b684+0.86*_0x5ac065,_0x7f732d+0.07*_0x145387),_0x2e6526['lineTo'](_0x37b684+0.79*_0x5ac065,_0x7f732d+0.84*_0x145387),_0x2e6526['lineTo'](_0x37b684+0.5*_0x5ac065,_0x7f732d+0.92*_0x145387),_0x2e6526['closePath'](),_0x2e6526['fill'](),_0x2e6526['restore'](),_0x37b684=ig['system']['width']/0x2+_0x90cac7['x']-_0x5ac065/0x2,_0x7f732d=ig['system']['height']/0x2+_0x90cac7['y']-_0x145387/0x2,_0x2e6526=ig['system']['context'],_0x2e6526['globalAlpha']=_0x90cac7['alpha'],_0x2e6526['drawImage'](this['logoCanvas'],0x0,0x0,_0x5ac065,_0x145387,_0x37b684,_0x7f732d,_0x5ac065,_0x145387),_0x2e6526['globalAlpha']=0x1;

},'drawLetterM':function(_0x5677cd){
var _0x9ab467=ig['system']['context'],_0x187c89=_0x5677cd['width']*_0x5677cd['scaleX'],_0x3f27b1=_0x5677cd['height']*_0x5677cd['scaleY'],_0x212403=ig['system']['width']/0x2+_0x5677cd['x']-_0x187c89/0x2,_0x4bda2e=ig['system']['height']/0x2+_0x5677cd['y']-_0x3f27b1/0x2;
_0x9ab467['save'](),_0x9ab467['globalAlpha']=_0x5677cd['alpha'],_0x9ab467['fillStyle']='#ffffff',_0x9ab467['beginPath'](),_0x9ab467['moveTo'](_0x212403+0.25*_0x187c89,_0x4bda2e+0.2*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.4*_0x187c89,_0x4bda2e+0.2*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.5*_0x187c89,_0x4bda2e+0.37*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.6*_0x187c89,_0x4bda2e+0.2*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.75*_0x187c89,_0x4bda2e+0.2*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.75*_0x187c89,_0x4bda2e+0.7*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.6*_0x187c89,_0x4bda2e+0.7*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.6*_0x187c89,_0x4bda2e+0.45*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.5*_0x187c89,_0x4bda2e+0.63*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.4*_0x187c89,_0x4bda2e+0.45*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.4*_0x187c89,_0x4bda2e+0.7*_0x3f27b1),_0x9ab467['lineTo'](_0x212403+0.25*_0x187c89,_0x4bda2e+0.7*_0x3f27b1),_0x9ab467['closePath'](),_0x9ab467['fill'](),_0x9ab467['globalAlpha']=0x1,_0x9ab467['restore']();

},'drawText':function(_0x1717cb){
if(ig['splashLogoFontLoaded']){
var _0x4babd3=ig['system']['context'],_0x5e0bdf=_0x1717cb['height']*_0x1717cb['scaleY'],_0x37e030=ig['system']['width']/0x2+_0x1717cb['x'],_0x35cdf2=ig['system']['height']/0x2+_0x1717cb['y'];
_0x4babd3['save'](),_0x4babd3['globalAlpha']=_0x1717cb['alpha'],_0x1717cb=Math['round'](0x73/0x98*_0x5e0bdf);
var _0x327aa4=Math['round'](0x3e/0x98*_0x5e0bdf);
_0x4babd3['textAlign']='left',_0x4babd3['fillStyle']='#316198',_0x4babd3['font']=_0x1717cb+'px\x20logofont',_0x4babd3_0x4babd3['font']=_0x327aa4+'px\x20logofont',_0x4babd3['fillText']('HTML5\x20gaming\x20solutions',_0x37e030-0.02*_0x327aa4,_0x35cdf2+_0x5e0bdf-0.1*_0x327aa4),_0x4babd3['globalAlpha']=0x1,_0x4babd3['restore']();

}
},'drawCover':function(_0x344392){
var _0x5ef852=ig['system']['context'],_0xb5138b=ig['system']['width']/0x2+_0x344392['x'];
_0x5ef852['save'](),_0x5ef852['globalAlpha']=_0x344392['alpha'],_0x5ef852['fillStyle']='#ffffff',_0x5ef852['fillRect'](_0xb5138b-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x5ef852['globalAlpha']=0x1,_0x5ef852['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x19d336=function(_0x51ed2b,_0xfa840b){
document['addEventListener']?_0x51ed2b['addEventListener']('scroll',_0xfa840b,!0x1):_0x51ed2b['attachEvent']('scroll',_0xfa840b);

},_0xfc671=function(_0x376c66){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x376c66)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x498aac=function(_0x549675,_0x576a62){
_0x549675['a']['style']['cssText']='max-width:none;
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
font:'+_0x576a62+';
';

},_0x562efd=function(_0x2fa697){
var _0x1e6726=_0x2fa697['a']['offsetWidth'],_0x35e330=_0x1e6726+0x64;
return _0x2fa697['f']['style']['width']=_0x35e330+'px',_0x2fa697['c']['scrollLeft']=_0x35e330,_0x2fa697['b']['scrollLeft']=_0x2fa697['b']['scrollWidth']+0x64,_0x2fa697['g']!==_0x1e6726?(_0x2fa697['g']=_0x1e6726,!0x0):!0x1;

},_0x2a4468=function(_0x34f2c5,_0xfdbfc1){
function _0x1b4480(){
var _0x4db39b=_0x13783f;
_0x562efd(_0x4db39b)&&_0x4db39b['a']['parentNode']&&_0xfdbfc1(_0x4db39b['g']);

}var _0x13783f=_0x34f2c5;
_0x19d336(_0x34f2c5['b'],_0x1b4480),_0x19d336(_0x34f2c5['c'],_0x1b4480),_0x562efd(_0x34f2c5);

},_0x4cf843=function(_0x5b09eb,_0x4bbcfc){
var _0x16a2ef=_0x4bbcfc||{

};
this['family']=_0x5b09eb,this['style']=_0x16a2ef['style']||'normal',this['weight']=_0x16a2ef['weight']||'normal',this['stretch']=_0x16a2ef['stretch']||'normal';

},_0x5d8f96=function(){
return null===_0x4fb891&&(_0x4fb891=!!document['fonts']),_0x4fb891;

},_0x2c2139=function(){
if(null===_0x2063a9){
var _0x1f5250=document['createElement']('div');
try{
_0x1f5250['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x5b4c1a){

}_0x2063a9=''!==_0x1f5250['style']['font'];

}return _0x2063a9;

},_0x5e60b5=function(_0x40c8f5,_0x2283f8){
return[_0x40c8f5['style'],_0x40c8f5['weight'],_0x2c2139()?_0x40c8f5['stretch']:'','100px',_0x2283f8]['join']('\x20');

},_0x218f69=null,_0x37913c=null,_0x2063a9=null,_0x4fb891=null;
_0x4cf843['prototype']['load']=function(_0x7adcc9,_0x56ea22){
var _0x23320d=this,_0x3c59b5=_0x7adcc9||'BESbswy',_0x501d53=0x0,_0x100dbb=_0x56ea22||0xbb8,_0x1da03d=new Date()['getTime']();
return new Promise(function(_0x1a0598,_0x1ab5e6){
var _0x2e2802;
if(_0x2e2802=_0x5d8f96())null===_0x37913c&&(_0x5d8f96()&&/Apple/['test'](window['navigator']['vendor'])?(_0x2e2802=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x37913c=!!_0x2e2802&&0x25b>parseInt(_0x2e2802[0x1],0xa)):_0x37913c=!0x1),_0x2e2802=!_0x37913c;
if(_0x2e2802){
_0x2e2802=new Promise(function(_0x46f599,_0xc19b4b){
function _0x636b3d(){
new Date()['getTime']()-_0x1da03d>=_0x100dbb?_0xc19b4b(Error(''+_0x100dbb+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x5e60b5(_0x23320d,'\x22'+_0x23320d['family']+'\x22'),_0x3c59b5)['then'](function(_0x5bd658){
0x1<=_0x5bd658['length']?_0x46f599():setTimeout(_0x636b3d,0x19);

},_0xc19b4b);

}_0x636b3d();

});
var _0x2b723b=new Promise(function(_0x1974da,_0x249b16){
_0x501d53=setTimeout(function(){
_0x249b16(Error(''+_0x100dbb+'ms\x20timeout\x20exceeded'));

},_0x100dbb);

});
Promise['race']([_0x2b723b,_0x2e2802])['then'](function(){
clearTimeout(_0x501d53),_0x1a0598(_0x23320d);

},_0x1ab5e6);

}else{
var _0x587cca=function(){
function _0x57e63a(){
var _0x37008a;
if(_0x37008a=-0x1!=_0x478f38&&-0x1!=_0x57dbb4||-0x1!=_0x478f38&&-0x1!=_0x498913||-0x1!=_0x57dbb4&&-0x1!=_0x498913)(_0x37008a=_0x478f38!=_0x57dbb4&&_0x478f38!=_0x498913&&_0x57dbb4!=_0x498913)||(null===_0x218f69&&(_0x37008a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x218f69=!!_0x37008a&&(0x218>parseInt(_0x37008a[0x1],0xa)||0x218===parseInt(_0x37008a[0x1],0xa)&&0xb>=parseInt(_0x37008a[0x2],0xa))),_0x37008a=_0x218f69&&(_0x478f38==_0x14a2ff&&_0x57dbb4==_0x14a2ff&&_0x498913==_0x14a2ff||_0x478f38==_0x137c16&&_0x57dbb4==_0x137c16&&_0x498913==_0x137c16||_0x478f38==_0xac35a1&&_0x57dbb4==_0xac35a1&&_0x498913==_0xac35a1)),_0x37008a=!_0x37008a;
_0x37008a&&(_0x44f3c0['parentNode']&&_0x44f3c0['parentNode']['removeChild'](_0x44f3c0),clearTimeout(_0x501d53),_0x1a0598(_0x23320d));

}function _0x51fd4b(){
if(new Date()['getTime']()-_0x1da03d>=_0x100dbb)_0x44f3c0['parentNode']&&_0x44f3c0['parentNode']['removeChild'](_0x44f3c0),_0x1ab5e6(Error(''+_0x100dbb+'ms\x20timeout\x20exceeded'));
else{
var _0x8c1872=document['hidden'];
if(!0x0===_0x8c1872||void 0x0===_0x8c1872)_0x478f38=_0x104794['a']['offsetWidth'],_0x57dbb4=_0x2dd20a['a']['offsetWidth'],_0x498913=_0x46f941['a']['offsetWidth'],_0x57e63a();
_0x501d53=setTimeout(_0x51fd4b,0x32);

}
}var _0x104794=new _0xfc671(_0x3c59b5),_0x2dd20a=new _0xfc671(_0x3c59b5),_0x46f941=new _0xfc671(_0x3c59b5),_0x478f38=-0x1,_0x57dbb4=-0x1,_0x498913=-0x1,_0x14a2ff=-0x1,_0x137c16=-0x1,_0xac35a1=-0x1,_0x44f3c0=document['createElement']('div');
_0x44f3c0['dir']='ltr',_0x498aac(_0x104794,_0x5e60b5(_0x23320d,'sans-serif')),_0x498aac(_0x2dd20a,_0x5e60b5(_0x23320d,'serif')),_0x498aac(_0x46f941,_0x5e60b5(_0x23320d,'monospace')),_0x44f3c0['appendChild'](_0x104794['a']),_0x44f3c0['appendChild'](_0x2dd20a['a']),_0x44f3c0['appendChild'](_0x46f941['a']),document['body']['appendChild'](_0x44f3c0),_0x14a2ff=_0x104794['a']['offsetWidth'],_0x137c16=_0x2dd20a['a']['offsetWidth'],_0xac35a1=_0x46f941['a']['offsetWidth'],_0x51fd4b(),_0x2a4468(_0x104794,function(_0x335154){
_0x478f38=_0x335154,_0x57e63a();

}),_0x498aac(_0x104794,_0x5e60b5(_0x23320d,'\x22'+_0x23320d['family']+'\x22,sans-serif')),_0x2a4468(_0x2dd20a,function(_0x39a022){
_0x57dbb4=_0x39a022,_0x57e63a();

}),_0x498aac(_0x2dd20a,_0x5e60b5(_0x23320d,'\x22'+_0x23320d['family']+'\x22,serif')),_0x2a4468(_0x46f941,function(_0x4d63a2){
_0x498913=_0x4d63a2,_0x57e63a();

}),_0x498aac(_0x46f941,_0x5e60b5(_0x23320d,'\x22'+_0x23320d['family']+'\x22,monospace'));

};
document['body']?_0x587cca():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x323ed6(){
document['removeEventListener']('DOMContentLoaded',_0x323ed6),_0x587cca();

}):document['attachEvent']('onreadystatechange',function _0x335993(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x335993),_0x587cca();

});

}
});

},'object'===typeof module?module['exports']=_0x4cf843:(window['FontFaceObserver']=_0x4cf843,window['FontFaceObserver']['prototype']['load']=_0x4cf843['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x4cf843=document['createElement']('style'),_0x4cf843['type']='text/css',_0x4cf843['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x4cf843),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.volume')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityMusicVolume=ig['Entity']['extend']({
'size':{
'x':0x218,'y':0x13
},'name':'music-volume','bar':new ig['Image']('media/graphics/game/volume-bar.png'),'border':new ig['Image']('media/graphics/game/volume-base.png'),'icon':new ig['Image']('media/graphics/game/music.png'),'zIndex':0x2710,'init':function(_0x11cfaf,_0x261093,_0x4d0183){
this['parent'](_0x11cfaf,_0x261093,_0x4d0183),ig['global']['wm']||(this['size']['x']=this['bar']['width'],this['size']['y']=this['bar']['height']),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['border']['draw'](this['pos']['x'],this['pos']['y']),this['icon']['draw'](this['pos']['x']-0x5f,this['pos']['y']-0xa),(0x2e8==ig['game']['musicPos']||0x10e<ig['game']['musicPos'])&&this['bar']['draw'](this['pos']['x']+0x12,this['pos']['y']+0x11,0x0,0x0,ig['game']['musicVol']*this['bar']['width'],this['bar']['height']),0xfa==ig['game']['musicPos']&&this['bar']['draw'](this['pos']['x']+0x12,this['pos']['y']+0x11,0x0,0x0,ig['game']['musicVol']*this['bar']['width']+0x2,this['bar']['height']);

}
}),EntitySoundVolume=ig['Entity']['extend']({
'size':{
'x':0x218,'y':0x13
},'name':'sound-volume','bar':new ig['Image']('media/graphics/game/volume-bar.png'),'border':new ig['Image']('media/graphics/game/volume-base.png'),'icon':new ig['Image']('media/graphics/game/sound.png'),'zIndex':0x2710,'init':function(_0x276153,_0x3b94f5,_0x124073){
this['parent'](_0x276153,_0x3b94f5,_0x124073),ig['global']['wm']||(this['size']['x']=this['bar']['width'],this['size']['y']=this['bar']['height']),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['border']['draw'](this['pos']['x'],this['pos']['y']),this['icon']['draw'](this['pos']['x']-0x5f,this['pos']['y']-0xa),(0x2e8==ig['game']['soundPos']||0x10e<ig['game']['soundPos'])&&this['bar']['draw'](this['pos']['x']+0x12,this['pos']['y']+0x11,0x0,0x0,ig['game']['soundVol']*this['bar']['width'],this['bar']['height']),0xfa==ig['game']['soundPos']&&this['bar']['draw'](this['pos']['x']+0x12,this['pos']['y']+0x11,0x0,0x0,ig['game']['soundVol']*this['bar']['width']+0x2,this['bar']['height']);

}
}),EntityButtonMusic=EntityButton['extend']({
'size':{
'x':0x57,'y':0x57
},'offset':{
'x':0x0,'y':0x0
},'type':ig['Entity']['TYPE']['B'],'name':'btn-music','cli':!0x1,'sfxClick':'clickSound','animSheet':new ig['AnimationSheet']('media/graphics/game/volume-slide.png',0x57,0x57),'zIndex':0x2711,'init':function(_0x3bc40d,_0x35ea0d,_0xcc66a3){
this['parent'](_0x3bc40d,_0x35ea0d,_0xcc66a3),this['addAnim']('idle',0x1,[0x0]),this['currentAnim']=this['anims']['idle'],this['currentAnim']['pivot']['x']=this['size']['x']/0x2;

},'ready':function(){

},'update':function(){
this['parent']();

},'endUp':function(){

},'clicked':function(){
this['cli']=!0x0;

},'clicking':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0],this['pos']['x']=this['pointer']['pos']['x']-0xf,this['pos']['x']>ig['system']['width']/0x4+0x226?this['pos']['x']=ig['system']['width']/0x4+0x226:this['pos']['x']<ig['system']['width']/0x4&&(this['pos']['x']=ig['system']['width']/0x4),ig['game']['musicPos']=this['pos']['x'],ig['game']['musicVol']=(this['pos']['x']-ig['system']['width']/0x4)/(ig['system']['width']/0x4+0x226-ig['system']['width']/0x4),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['musicVol']),ig['game']['musicVol']=ig['game']['musicVol'],ig['game']['storage']['set']('mjs-game-jewels-blocks-v1.0-music-vol',ig['game']['musicVol']),ig['game']['musicPos']=ig['game']['musicPos'],ig['game']['storage']['set']('mjs-game-jewels-blocks-v1.0-music-pos',ig['game']['musicPos']);

},'released':function(){
this['cli']=!0x1,ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['click']);

},'draw':function(){
this['parent']();

}
}),EntityButtonSound=EntityButton['extend']({
'size':{
'x':0x57,'y':0x57
},'offset':{
'x':0x0,'y':0x0
},'type':ig['Entity']['TYPE']['A'],'name':'btn-sound','cli':!0x1,'sfxClick':'clickSound','animSheet':new ig['AnimationSheet']('media/graphics/game/volume-slide.png',0x57,0x57),'zIndex':0x2711,'init':function(_0x3371d8,_0x5061a9,_0x56371c){
this['parent'](_0x3371d8,_0x5061a9,_0x56371c),this['addAnim']('idle',0x1,[0x0]),this['currentAnim']=this['anims']['idle'],this['currentAnim']['pivot']['x']=this['size']['x']/0x2;

},'ready':function(){

},'update':function(){
this['parent']();

},'endUp':function(){

},'clicked':function(){
this['cli']=!0x0;

},'clicking':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0],this['pos']['x']=this['pointer']['pos']['x']-0xf,this['pos']['x']>ig['system']['width']/0x4+0x226?this['pos']['x']=ig['system']['width']/0x4+0x226:this['pos']['x']<ig['system']['width']/0x4&&(this['pos']['x']=ig['system']['width']/0x4),ig['game']['soundPos']=this['pos']['x'],ig['game']['soundVol']=(this['pos']['x']-ig['system']['width']/0x4)/(ig['system']['width']/0x4+0x226-ig['system']['width']/0x4),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['soundVol']),ig['game']['soundVol']=ig['game']['soundVol'],ig['game']['storage']['set']('mjs-game-jewels-blocks-v1.0-sound-vol',ig['game']['soundVol']),ig['game']['soundPos']=ig['game']['soundPos'],ig['game']['storage']['set']('mjs-game-jewels-blocks-v1.0-sound-pos',ig['game']['soundPos']);

},'released':function(){
this['cli']=!0x1,ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['click']);

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.panels.pause')['requires']('impact.entity','game.entities.ingame.volume')['defines'](function(){
new ig['Timer'](),EntityPanelPause=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'zIndex':0x270f,'fontStyle':'Riffic','size':{
'x':0x330,'y':0x330
},'spawn':!0x1,'hiding':!0x1,'animSheet':new ig['AnimationSheet']('media/graphics/game/pop-border.png',0x330,0x330),'init':function(_0x4ef069,_0x383871,_0x2a1b01){
this['parent'](_0x4ef069,_0x383871,_0x2a1b01),this['addAnim']('idle',0x1,[0x0]),this['spawn']=!0x0,ig['game']['spawnEntity'](EntityButtonContinue,-0x64,0x0,{
'con':0x0
}),this['continueBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['spawnEntity'](EntityButtonReplayPop,-0x64,0x0,{
'replay':0x1
}),this['replayBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['spawnEntity'](EntityButtonHome,-0x64,0x0),this['homeBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['spawnEntity'](EntityMusicVolume,0x0,-0x64),this['music']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['spawnEntity'](EntitySoundVolume,0x0,-0x64),this['sound']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['spawnEntity'](EntityButtonMusic,ig['game']['musicPos'],-0x64),this['musicvol']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['spawnEntity'](EntityButtonSound,ig['game']['soundPos'],-0x64),this['soundvol']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['sortEntitiesDeferred']();

},'ready':function(){

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'],ig['game']['menu']?(this['homeBtn']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['homeBtn']['size']['x']/0x2-0x8b-69.5,this['homeBtn']['pos']['y']=this['pos']['y']-0x3e8,this['replayBtn']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['replayBtn']['size']['x']/0x2+208.5,this['replayBtn']['pos']['y']=this['pos']['y']-0x3e8,this['continueBtn']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['continueBtn']['size']['x']/0x2,this['continueBtn']['pos']['y']=this['pos']['y']+this['size']['y']/0x2-this['continueBtn']['size']['y']/0x2+0x104):(this['homeBtn']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['homeBtn']['size']['x']/0x2-0x8b-69.5,this['homeBtn']['pos']['y']=this['pos']['y']+this['size']['y']/0x2-this['homeBtn']['size']['y']/0x2+0x129,this['continueBtn']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['continueBtn']['size']['x']/0x2,this['continueBtn']['pos']['y']=this['pos']['y']+this['size']['y']/0x2-this['continueBtn']['size']['y']/0x2+0x104,this['replayBtn']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['replayBtn']['size']['x']/0x2+208.5,this['replayBtn']['pos']['y']=this['pos']['y']+this['size']['y']/0x2-this['replayBtn']['size']['y']/0x2+0x129),this['music']['pos']['x']=this['pos']['x']+0xa0,this['music']['pos']['y']=this['pos']['y']+0x10e,this['sound']['pos']['x']=this['pos']['x']+0xa0,this['sound']['pos']['y']=this['pos']['y']+0x1a4,this['musicvol']['pos']['x']=ig['game']['musicPos'],this['musicvol']['pos']['y']=this['pos']['y']+0xfa,this['soundvol']['pos']['x']=ig['game']['soundPos'],this['soundvol']['pos']['y']=this['pos']['y']+0x190;

},'draw':function(){
this['parent']();
var _0x561abe=ig['system']['context'];
_0x561abe['font']='80px\x20'+this['fontStyle'],_0x561abe['fillStyle']='#ffeaa2',_0x561abe['textAlign']='center',this['poptext']=[_STRINGS['Game']['Settings'],_STRINGS['Game']['Paused']],ig['game']['menu']?!0x1==this['hiding']&&_0x561abe['fillText'](this['poptext'][0x0],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0xa5):ig['game']['menu']||_0x561abe['fillText'](this['poptext'][0x1],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0xa5);

},'show':function(_0x25a939,_0x13e796){
this['hiding']=!0x1,ig['game']['mainMenu']['mainGame']['isGamePause']=!0x0,ig['game']['mainMenu']['mainGame']['showOpaqueBlack'](!0x0),ig['game']['mainMenu']['scorePanel']['hide'](),ig['game']['maingame']?(ig['game']['mainMenu']['pauseBtn']&&ig['game']['mainMenu']['pauseBtn']['hide'](),ig['game']['mainMenu']['replayButton']['hide']()):(ig['game']['mainMenu']['playBtn']['hide'](0.1),ig['game']['mainMenu']['settingsBtn']&&ig['game']['mainMenu']['settingsBtn']['hide'](0.1),_SETTINGS['MoreGames']['Enabled']&&ig['game']['mainMenu']['moreGamesBtn']['hide'](0.1)),this['spawn']=ig['game']['poppaused']=!0x0;
for(var _0x375355=0x0;
_0x375355<ig['game']['mainMenu']['mainGame']['visibleCoins']['length'];
_0x375355++){
var _0x48c212=ig['game']['mainMenu']['mainGame']['visibleCoins'][_0x375355];
try{
_0x48c212['tweenToUpperLeft']();

}catch(_0x15673a){

}
}ig['game']['mainMenu']['mainGame']['____onGoingTutorial']&&ig['game']['mainMenu']['mainGame']['___handPointer']&&(ig['game']['mainMenu']['mainGame']['___handPointer']['hide'](),ig['game']['mainMenu']['mainGame']['___handPointer']['pauseTweens']()),null==_0x25a939&&(_0x25a939=0.5),_0x375355=ig['system']['realWidth']/0x2-this['size']['x']/0x2,_0x48c212=ig['system']['realHeight']/0x2-this['size']['y']/0x2,this['______isTweening']||(this['______isTweening']=!0x0,ig['game']['mainMenu']['playBtn']['disable']=!0x0,this['continueBtn']['disable']=!0x0,this['replayBtn']['disable']=!0x0,this['homeBtn']['disable']=!0x0,this['tween']({
'pos':{
'x':_0x375355,'y':_0x48c212
}
},_0x25a939,{
'onComplete':function(){
delete this['______isTweening'],delete this['continueBtn']['disable'],delete this['replayBtn']['disable'],delete this['homeBtn']['disable'],_0x13e796?_0x13e796():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']());

},'hide':function(_0x5291ca,_0x592762){
this['hiding']=!0x0,delete ig['game']['mainMenu']['mainGame']['isGamePause'],ig['game']['mainMenu']['mainGame']['showOpaqueBlack'](!0x1),ig['game']['poppaused']=!0x1,ig['game']['maingame']||(ig['game']['mainMenu']['playBtn']['show'](),ig['game']['mainMenu']['settingsBtn']&&ig['game']['mainMenu']['settingsBtn']['show'](),_SETTINGS['MoreGames']['Enabled']&&ig['game']['mainMenu']['moreGamesBtn']['show']()),this['spawn']=!0x1,ig['game']['mainMenu']['mainGame']['____onGoingTutorial']&&ig['game']['mainMenu']['mainGame']['___handPointer']&&(ig['game']['mainMenu']['mainGame']['___handPointer']['show'](),ig['game']['mainMenu']['mainGame']['___handPointer']['resumeTweens']()),null==_0x5291ca&&(_0x5291ca=0.5);
var _0x150f70=ig['system']['realWidth']/0x2-this['size']['x']/0x2,_0x352fe2=-this['size']['y'];
this['______isTweening']||(this['______isTweening']=!0x0,ig['game']['mainMenu']['playBtn']['disable']=!0x1,this['continueBtn']['disable']=!0x0,this['replayBtn']['disable']=!0x0,this['homeBtn']['disable']=!0x0,this['tween']({
'pos':{
'x':_0x150f70,'y':_0x352fe2
}
},_0x5291ca,{
'onComplete':function(){
delete this['______isTweening'],ig['game']['maingame']&&(ig['game']['mainMenu']['pauseBtn']&&ig['game']['mainMenu']['pauseBtn']['show'](),ig['game']['mainMenu']['replayButton']['show']()),delete this['continueBtn']['disable'],delete this['replayBtn']['disable'],delete this['homeBtn']['disable'],_0x592762?_0x592762():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.panels.score')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
new ig['Timer'](),EntityPanelScore=ig['Entity']['extend']({
'zIndex':0x270f,'fontStyle':'Riffic','opacity':0x1,'disable':!0x1,'size':{
'x':0x334,'y':0x334
},'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/game/border-over.png',0x334,0x334),'scorePanel':new ig['Image']('media/graphics/game/border-score.png'),'init':function(_0x7c1e3b,_0x1519ee,_0x256591){
this['parent'](_0x7c1e3b,_0x1519ee,_0x256591),this['addAnim']('idle',0x1,[0x0]),ig['game']['spawnEntity'](EntityButtonReplayPop,0x0,0x0,{
'replay':0x1
}),this['replayBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['spawnEntity'](EntityButtonHome,0x0,0x0),this['homeBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1];

},'ready':function(){

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'],this['replayBtn']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['replayBtn']['size']['x']/0x2+0x5f,this['replayBtn']['pos']['y']=this['pos']['y']+this['size']['y']-this['replayBtn']['size']['y']/0x2-0xb5,this['homeBtn']['pos']['x']=this['pos']['x']+this['size']['x']/0x2-this['homeBtn']['size']['x']/0x2-0x5f,this['homeBtn']['pos']['y']=this['pos']['y']+this['size']['y']-this['homeBtn']['size']['y']/0x2-0xb5;

},'draw':function(){
this['parent'](),this['scorePanel']['draw'](this['pos']['x']+this['size']/0x2-0x28,this['pos']['y']+0x64);
var _0x24cb7b=ig['system']['context'],_0x492caf=this['pos']['x']+this['size']['x']/0x2,_0x5c5b29=this['pos']['y']+0x46+0x64;
_0x24cb7b['textAlign']='center',_0x24cb7b['font']='70px\x20'+this['fontStyle'],_0x24cb7b['fillStyle']='#ffeaa2',_0x24cb7b['fillText'](_STRINGS['Game']['GameOver'],_0x492caf,_0x5c5b29),_0x24cb7b['font']='70px\x20'+this['fontStyle'],_0x5c5b29+=0xc8,_0x24cb7b['fillStyle']='#ffeaa2';
var _0x427bc3=parseInt(ig['game']['mainMenu']['mainGame']['playerScore']||0x0)['toLocaleString']();
_0x24cb7b['fillText'](_0x427bc3,_0x492caf-0x5,_0x5c5b29),ig['game']['mainMenu']['mainGame']['isNewHighScore']&&(_0x24cb7b['fillStyle']='#ffeaa2',_0x24cb7b['font']='50px\x20'+this['fontStyle'],_0x24cb7b['fillText'](_STRINGS['Game']['New'],_0x492caf,_0x5c5b29+0xa0));

},'show':function(_0x59f52e,_0x36dd10){
ig['game']['mainMenu']['mainGame']['showOpaqueBlack'](!0x0),ig['game']['mainMenu']['pausePanel']&&ig['game']['mainMenu']['pausePanel']['hide'](),ig['game']['mainMenu']['pauseBtn']&&ig['game']['mainMenu']['pauseBtn']['hide'](),ig['game']['mainMenu']['replayButton']['hide']();
for(var _0x24b686=0x0;
_0x24b686<ig['game']['mainMenu']['mainGame']['visibleCoins']['length'];
_0x24b686++){
var _0x4039fe=ig['game']['mainMenu']['mainGame']['visibleCoins'][_0x24b686];
try{
_0x4039fe['tweenToUpperLeft']();

}catch(_0x4c9eb7){

}
}null==_0x59f52e&&(_0x59f52e=0.5),_0x24b686=ig['system']['realWidth']/0x2-this['size']['x']/0x2,_0x4039fe=ig['system']['realHeight']/0x2-this['size']['y']/0x2,this['replayBtn']['disable']=!0x0,this['homeBtn']['disable']=!0x0,this['tween']({
'pos':{
'x':_0x24b686,'y':_0x4039fe
}
},_0x59f52e,{
'onComplete':function(){
delete this['replayBtn']['disable'],delete this['homeBtn']['disable'],_0x36dd10?_0x36dd10():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0x44fc12,_0x23885c){
ig['game']['mainMenu']['mainGame']['showOpaqueBlack'](!0x1),ig['game']['mainMenu']['pauseBtn']&&ig['game']['mainMenu']['pauseBtn']['show'](),ig['game']['mainMenu']['replayButton']['show'](),null==_0x44fc12&&(_0x44fc12=0.5);
var _0x3cd403=ig['system']['realWidth']/0x2-this['size']['x']/0x2,_0x4e4dcb=-this['size']['y'];
this['replayBtn']['disable']=!0x0,this['homeBtn']['disable']=!0x0,this['tween']({
'pos':{
'x':_0x3cd403,'y':_0x4e4dcb
}
},_0x44fc12,{
'onComplete':function(){
delete this['replayBtn']['disable'],delete this['homeBtn']['disable'],_0x23885c?_0x23885c():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-settings')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
new ig['Timer'](),EntityButtonSettings=EntityButton['extend']({
'zIndex':0x270e,'fontStyle':'Riffic','opacity':0x1,'disable':!0x1,'cli':!0x1,'size':{
'x':0x1d2,'y':0x87
},'animSheet':new ig['AnimationSheet']('media/graphics/game/bttn.png',0x1d2,0x87),'init':function(_0x644a29,_0x458b73,_0x3a37d0){
this['parent'](_0x644a29,_0x458b73,_0x3a37d0),this['addAnim']('idle',0x1,[0x0]);

},'ready':function(){

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'];
var _0x57d81a=ig['game']['io']['mouse']['getPos']();
!ig['ua']['mobile']&&_0x57d81a['x']>=this['pos']['x']&&_0x57d81a['x']<=this['pos']['x']+this['size']['x']&&_0x57d81a['y']>=this['pos']['y']&&_0x57d81a['y']<=this['pos']['y']+this['size']['y']&&!0x1==this['cli']?(this['mouseOver']=!0x0,this['setScale'](1.1,1.1)):(this['mouseOver']=this['cli']=!0x1,this['setScale'](0x1,0x1));

},'clicked':function(){
this['cli']=!0x0,this['setScale'](0.8,0.8),!this['disable']&&ig['game']['menu']&&!0x0==this['cli']&&(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['click']),ig['game']['mainMenu']['pausePanel']['show'](),ig['game']['mainMenu']['pauseBtn']&&ig['game']['mainMenu']['pauseBtn']['hide'](),ig['game']['mainMenu']['replayButton']['hide']());

},'clicking':function(){

},'released':function(){
this['cli']=!0x1,this['setScale'](0x1,0x1);

},'draw':function(){
this['parent']();
var _0x2c6c12=ig['system']['context'],_0x5a83cd=0x3c;
this['mouseOver']&&(_0x5a83cd*=this['scale']['x']),_0x2c6c12['font']=_0x5a83cd+'px\x20'+this['fontStyle'],_0x2c6c12['fillStyle']='white',_0x2c6c12['textAlign']='center',_0x2c6c12['textBaseline']='alphabetic',_0x5a83cd=ig['system']['context']['globalAlpha'],ig['system']['context']['globalAlpha']=this['opacity'],_0x2c6c12['fillText'](_STRINGS['Game']['ButtonLabels']['Settings'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+1.3*(this['size']['y']/0x2)),ig['system']['context']['globalAlpha']=_0x5a83cd;

},'disableClick':function(){
this['disable']=!0x0;

},'enableClick':function(){
this['disable']=!0x1;

},'show':function(_0x128aca,_0x59335e){
this['disable']=!0x0,null==_0x128aca&&(_0x128aca=0.5),this['pos']['x']=0x21c-this['size']['x']/0x2,this['tween']({
'opacity':0x1
},_0x128aca,{
'onComplete':function(){
this['disable']=!0x1,_0x59335e?_0x59335e():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0x4c3c29,_0x335266){
this['disable']=!0x0,null==_0x4c3c29&&(_0x4c3c29=0.5),this['tween']({
'opacity':0x0
},_0x4c3c29,{
'onComplete':function(){
this['disable']=!0x1,this['setScale'](0x1,0x1),this['__oldX']=this['pos']['x'],this['pos']['x']=-0x3e7,_0x335266?_0x335266():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
new ig['Timer'](),timer=new ig['Timer'](),EntityButtonHome=EntityButton['extend']({
'zIndex':0x2710,'opacity':0x1,'disable':!0x1,'cli':!0x1,'clic':!0x1,'size':{
'x':0x8b,'y':0x8b
},'animSheet':new ig['AnimationSheet']('media/graphics/game/btn-home.png',0x8b,0x8b),'init':function(_0x4c3213,_0x366622,_0x32ace9){
this['parent'](_0x4c3213,_0x366622,_0x32ace9),this['addAnim']('idle',0x1,[0x0]),this['timinghide']=new ig['Timer']();

},'ready':function(){

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'];
var _0x182f0e=ig['game']['io']['mouse']['getPos']();
!ig['ua']['mobile']&&_0x182f0e['x']>=this['pos']['x']&&_0x182f0e['x']<=this['pos']['x']+this['size']['x']&&_0x182f0e['y']>=this['pos']['y']&&_0x182f0e['y']<=this['pos']['y']+this['size']['y']&&!0x1==this['cli']?(this['mouseOver']=!0x0,this['setScale'](1.1,1.1)):(this['mouseOver']=this['cli']=!0x1,this['setScale'](0x1,0x1));

},'clicked':function(){
this['cli']=!0x0,this['setScale'](0.8,0.8);

},'clicking':function(){

},'released':function(){
this['cli']=!0x1,this['setScale'](0x1,0x1),this['disable']||(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['click']),ig['game']['mainMenu']['scorePanel']['hide'](),ig['game']['mainMenu']['goToMainMenu'](),this['clic']=!0x0);

},'draw':function(){
this['parent']();

},'show':function(_0x4f35e1,_0xaff99c){
this['disable']=!0x0,this['hiding']=!0x1,null==_0x4f35e1&&(_0x4f35e1=0.5),this['pos']['x']=this['__oldX'],this['tween']({
'opacity':0x1
},_0x4f35e1,{
'onComplete':function(){
this['disable']=!0x1,_0xaff99c?_0xaff99c():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0x1747d7,_0x342dcf){
this['hiding']=this['disable']=!0x0,null==_0x1747d7&&(_0x1747d7=0.5),this['tween']({
'opacity':0x0
},_0x1747d7,{
'onComplete':function(){
this['disable']=!0x1,this['setScale'](0x1,0x1),this['__oldX']=this['pos']['x'],this['pos']['x']=-0x3e7,_0x342dcf?_0x342dcf():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
new ig['Timer'](),EntityButtonPlay=EntityButton['extend']({
'zIndex':0x270e,'fontStyle':'Riffic','opacity':0x1,'disable':!0x1,'cli':!0x1,'size':{
'x':0x1d2,'y':0x87
},'animSheet':new ig['AnimationSheet']('media/graphics/game/bttn.png',0x1d2,0x87),'init':function(_0x34123c,_0x3b3a3f,_0x2e67f6){
this['parent'](_0x34123c,_0x3b3a3f,_0x2e67f6),this['addAnim']('idle',0x1,[0x0]);

},'ready':function(){

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'];
var _0x1d2a6f=ig['game']['io']['mouse']['getPos']();
!ig['ua']['mobile']&&_0x1d2a6f['x']>=this['pos']['x']&&_0x1d2a6f['x']<=this['pos']['x']+this['size']['x']&&_0x1d2a6f['y']>=this['pos']['y']&&_0x1d2a6f['y']<=this['pos']['y']+this['size']['y']&&!0x1==this['cli']?(this['mouseOver']=!0x0,this['setScale'](1.1,1.1)):(this['mouseOver']=this['cli']=!0x1,this['setScale'](0x1,0x1));

},'clicked':function(){
this['cli']=!0x0,this['setScale'](0.8,0.8),!this['disable']&&!0x0==this['cli']&&(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['click']),ig['game']['mainMenu']['goToMainGame']());

},'clicking':function(){

},'released':function(){
this['cli']=!0x1,this['setScale'](0x1,0x1);

},'draw':function(){
this['parent']();
var _0x1734a0=ig['system']['context'],_0x1d4900=0x3c;
this['mouseOver']&&(_0x1d4900*=this['scale']['x']),_0x1734a0['font']=_0x1d4900+'px\x20'+this['fontStyle'],_0x1734a0['fillStyle']='white',_0x1734a0['textAlign']='center',_0x1734a0['textBaseline']='alphabetic',_0x1d4900=ig['system']['context']['globalAlpha'],ig['system']['context']['globalAlpha']=this['opacity'],_0x1734a0['fillText'](_STRINGS['Game']['ButtonLabels']['Play'],this['pos']['x']+this['size']['x']/0x2+0x5,this['pos']['y']+1.3*(this['size']['y']/0x2)),ig['system']['context']['globalAlpha']=_0x1d4900;

},'disableClick':function(){
this['disable']=!0x0;

},'enableClick':function(){
this['disable']=!0x1;

},'show':function(_0x1d9502,_0xcef9e6){
this['disable']=!0x0,null==_0x1d9502&&(_0x1d9502=0.5),this['pos']['x']=0x21c-this['size']['x']/0x2,this['tween']({
'opacity':0x1
},_0x1d9502,{
'onComplete':function(){
this['disable']=!0x1,_0xcef9e6?_0xcef9e6():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0x5b3c13,_0x149cd3){
this['disable']=!0x0,null==_0x5b3c13&&(_0x5b3c13=0.5),this['tween']({
'opacity':0x0
},_0x5b3c13,{
'onComplete':function(){
this['disable']=!0x1,this['setScale'](0x1,0x1),this['__oldX']=this['pos']['x'],this['pos']['x']=-0x3e7,_0x149cd3?_0x149cd3():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-continue')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
new ig['Timer'](),EntityButtonContinue=EntityButton['extend']({
'zIndex':0x2710,'opacity':0x1,'disable':!0x1,'cli':!0x1,'size':{
'x':0xad,'y':0xad
},'data':{
'animSheet':['media/graphics/game/btn-continue.png','media/graphics/game/btn-ok.png'],'size':[{
'x':0xad,'y':0xad
},{
'x':0xad,'y':0xad
}],'offset':[{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
}],'sprite':[{
'x':0xad,'y':0xad
},{
'x':0xad,'y':0xad
}],'anims':[[[0x0]],[[0x0]]]
},'init':function(_0x452647,_0x10b63f,_0x3fe2aa){
this['parent'](_0x452647,_0x10b63f,_0x3fe2aa),this['size']=this['data']['size'][_0x3fe2aa['con']],this['offset']=this['data']['offset'][_0x3fe2aa['con']],this['sprite']=this['data']['sprite'][_0x3fe2aa['con']],this['animSheet']=new ig['AnimationSheet'](this['data']['animSheet'][_0x3fe2aa['con']],this['sprite']['x'],this['sprite']['y']),this['addAnim']('idle',0x1,this['data']['anims'][_0x3fe2aa['con']][0x0]),this['currentAnim']['pivot']['x']=this['size']['x']/0x2;

},'ready':function(){

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'];
var _0xa467ac=ig['game']['io']['mouse']['getPos']();
!ig['ua']['mobile']&&_0xa467ac['x']>=this['pos']['x']&&_0xa467ac['x']<=this['pos']['x']+this['size']['x']&&_0xa467ac['y']>=this['pos']['y']&&_0xa467ac['y']<=this['pos']['y']+this['size']['y']&&!0x1==this['cli']?(this['mouseOver']=!0x0,this['setScale'](1.1,1.1)):(this['mouseOver']=this['cli']=!0x1,this['setScale'](0x1,0x1));

},'clicked':function(){
this['cli']=!0x0,this['setScale'](0.8,0.8);

},'clicking':function(){

},'released':function(){
this['cli']=!0x1,this['setScale'](0x1,0x1),this['disable']||(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['click']),ig['game']['mainMenu']['pausePanel']['hide']());

},'draw':function(){
this['parent'](),this['sprite']==this['data']['sprite'][0x1]&&(!0x1==this['cli']?this['fnDrawText'](ig['system']['context'],_STRINGS['Game']['Ok'],this['pos']['x']+0x30,this['pos']['y']+0x3c,'#ffffff','28pt\x20Riffic'):this['fnDrawText'](ig['system']['context'],_STRINGS['Game']['Ok'],this['pos']['x']+0x32,this['pos']['y']+0x41,'#ffffff','32pt\x20Riffic'));

},'fnDrawText':function(_0x567508,_0x17db22,_0x504163,_0x8e4464,_0x5c1a2f,_0x31b3e5){
this['q']=_0x17db22,this['width']=_0x504163,this['height']=_0x8e4464,this['textcolor']=_0x5c1a2f,this['textsize']=_0x31b3e5,_0x567508=ig['system']['context'],_0x567508['font']=this['textsize'],_0x567508['textAlign']='center',_0x567508['textBaseline']='alphabetic',_0x567508['fillStyle']=this['textcolor'],_0x567508['fillText'](this['q'],this['width'],this['height']);

},'checkOverlapWithPointer':function(){
var _0x5d665c=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
_0x5d665c['pos']['x']>this['pos']['x']+this['size']['x']&&this['released'](),_0x5d665c['pos']['x']+_0x5d665c['size']['x']<this['pos']['x']&&this['released'](),_0x5d665c['pos']['y']>this['pos']['y']+this['size']['y']&&this['released'](),_0x5d665c['pos']['y']+_0x5d665c['size']['y']<this['pos']['y']&&this['released']();

},'show':function(_0x5489ee,_0x39c612){
this['disable']=!0x0,null==_0x5489ee&&(_0x5489ee=0.5),this['pos']['x']=this['__oldX'],this['tween']({
'opacity':0x1
},_0x5489ee,{
'onComplete':function(){
this['disable']=!0x1,_0x39c612?_0x39c612():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0x5dbfe7,_0x5a31c8){
this['disable']=!0x0,null==_0x5dbfe7&&(_0x5dbfe7=0.5),this['tween']({
'opacity':0x0
},_0x5dbfe7,{
'onComplete':function(){
this['disable']=!0x1,this['setScale'](0x1,0x1),this['__oldX']=this['pos']['x'],this['pos']['x']=-0x3e7,_0x5a31c8?_0x5a31c8():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-replay')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
new ig['Timer'](),EntityButtonReplay=EntityButton['extend']({
'zIndex':0x2710,'opacity':0x1,'disable':!0x1,'cli':!0x1,'size':{
'x':0x8b,'y':0x8b
},'data':{
'animSheet':['media/graphics/game/btn-replay-over.png','media/graphics/game/btn-replay-over.png'],'size':[{
'x':0x8b,'y':0x8b
},{
'x':0x8b,'y':0x8b
}],'offset':[{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
}],'sprite':[{
'x':0x8b,'y':0x8b
},{
'x':0x8b,'y':0x8b
}],'anims':[[[0x0]],[[0x0]]]
},'init':function(_0x528a5e,_0x4b0419,_0x2a9036){
this['parent'](_0x528a5e,_0x4b0419,_0x2a9036),this['size']=this['data']['size'][_0x2a9036['replay']],this['offset']=this['data']['offset'][_0x2a9036['replay']],this['sprite']=this['data']['sprite'][_0x2a9036['replay']],this['animSheet']=new ig['AnimationSheet'](this['data']['animSheet'][_0x2a9036['replay']],this['sprite']['x'],this['sprite']['y']),this['addAnim']('idle',0x1,this['data']['anims'][_0x2a9036['replay']][0x0]),this['currentAnim']['pivot']['x']=this['size']['x']/0x2;

},'ready':function(){

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'];
var _0x2a7cf7=ig['game']['io']['mouse']['getPos']();
!ig['ua']['mobile']&&_0x2a7cf7['x']>=this['pos']['x']&&_0x2a7cf7['x']<=this['pos']['x']+this['size']['x']&&_0x2a7cf7['y']>=this['pos']['y']&&_0x2a7cf7['y']<=this['pos']['y']+this['size']['y']&&!0x1==this['cli']?(this['mouseOver']=!0x0,this['setScale'](1.1,1.1)):(this['mouseOver']=this['cli']=!0x1,this['setScale'](0x1,0x1));

},'clicked':function(){
this['setScale'](0x1,0x1),this['cli']=!0x0;

},'clicking':function(){

},'released':function(){
this['setScale'](0x1,0x1),this['cli']=!0x1,this['disable']||(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['click']),ig['game']['mainMenu']['pausePanel']['hide'](),ig['game']['mainMenu']['scorePanel']['hide'](),ig['game']['mainMenu']['mainGame']['playerScore']=0x0,ig['game']['mainMenu']['mainGame']['startNewGame'](),ig['game']['mainMenu']['mainGame']['____onGoingTutorial']&&(delete ig['game']['mainMenu']['mainGame']['____onGoingTutorial'],ig['game']['mainMenu']['mainGame']['___handPointer']['stopTweens'](),ig['game']['mainMenu']['mainGame']['___handPointer']['pos']['x']=-0x3e7,ig['game']['mainMenu']['mainGame']['___handPointer']['pos']['y']=-0x3e7));

},'draw':function(){
this['parent']();

},'show':function(_0x18c153,_0x581547){
0x1==this['scale']['x']&&(this['status']=this['disable']=!0x0,null==_0x18c153&&(_0x18c153=0.2),this['pos']['x']=0xa,this['pos']['y']=0xa,this['tween']({
'opacity':0x1
},_0x18c153,{
'onComplete':function(){
this['disable']=!0x1,_0x581547?_0x581547():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']());

},'hide':function(_0x490cc1,_0x43b161){
this['disable']=!0x0,this['status']=!0x1,null==_0x490cc1&&(_0x490cc1=0.2),this['tween']({
'opacity':0x0
},_0x490cc1,{
'onComplete':function(){
this['disable']=!0x1,this['setScale'](0x1,0x1),this['__oldX']=this['pos']['x'],this['pos']['x']=-0x3e7,_0x43b161?_0x43b161():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

}
}),EntityButtonReplayPop=EntityButtonReplay['extend']({
'zIndex':0x2710,'opacity':0x1,'disable':!0x1,'cli':!0x1,'size':{
'x':0x8b,'y':0x8b
},'data':{
'animSheet':['media/graphics/game/btn-replay-over.png','media/graphics/game/btn-replay-over.png'],'size':[{
'x':0x8b,'y':0x8b
},{
'x':0x8b,'y':0x8b
}],'offset':[{
'x':0x0,'y':0x0
},{
'x':0x0,'y':0x0
}],'sprite':[{
'x':0x8b,'y':0x8b
},{
'x':0x8b,'y':0x8b
}],'anims':[[[0x0]],[[0x0]]]
},'init':function(_0x1835ab,_0x25ca3a,_0x10fcae){
this['parent'](_0x1835ab,_0x25ca3a,_0x10fcae);

},'ready':function(){
this['parent']();

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent']();

},'clicking':function(){
this['parent']();

},'released':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'show':function(){
this['parent']();

},'hide':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-select')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
new ig['Timer'](),EntityButtonSelect=EntityButton['extend']({
'zIndex':0x2710,'fontStyle':'Riffic','opacity':0x1,'disable':!0x1,'size':{
'x':0x1d2,'y':0x87
},'animSheet':new ig['AnimationSheet']('media/graphics/game/bttn.png',0x1d2,0x87),'init':function(_0xb8c93f,_0x3a9db5,_0x16d9d7){
this['parent'](_0xb8c93f,_0x3a9db5,_0x16d9d7),this['addAnim']('idle',0x1,[0x0]);

},'ready':function(){

},'update':function(){
this['parent']();
var _0x5ed9eb=ig['game']['io']['mouse']['getPos']();
!ig['ua']['mobile']&&_0x5ed9eb['x']>=this['pos']['x']&&_0x5ed9eb['x']<=this['pos']['x']+this['size']['x']&&_0x5ed9eb['y']>=this['pos']['y']&&_0x5ed9eb['y']<=this['pos']['y']+this['size']['y']?(this['mouseOver']=!0x0,this['setScale'](1.1,1.1)):(this['mouseOver']=!0x1,this['setScale'](0x1,0x1));
var _0x51debc=ig['game']['mainMenu']['mainGame']['gameThemes'],_0x5ed9eb=ig['game']['io']['storage']['get']('hexable-unlockedThemes')||{

},_0x47308a=ig['game']['mainMenu']['themePanel']['currentPreviewIndex']||0x0,_0x51debc=_0x51debc[_0x47308a],_0xc7db15=ig['game']['io']['storage']['get']('hexable-playercoins')||0x0,_0x89bd02=ig['game']['io']['storage']['get']('hexable-indexSelectedTheme')||0x0;
this['opacity']=_0x51debc&&_0x51debc['price']&&!_0x5ed9eb[_0x51debc['name']]&&_0x51debc['price']>_0xc7db15||_0x47308a==_0x89bd02?0x0:0x1,this['currentAnim']['alpha']=this['opacity'];

},'clicked':function(){

},'clicking':function(){
this['setScale'](0.95,0.95);

},'released':function(){

},'draw':function(){
this['parent']();
var _0x18c61d=ig['system']['context'],_0x36580b=0x16;
this['mouseOver']&&(_0x36580b*=this['scale']['x']),_0x18c61d['font']=_0x36580b+'px\x20'+this['fontStyle'],_0x18c61d['fillStyle']='white',_0x18c61d['textAlign']='center';
var _0x1f489b=ig['system']['context']['globalAlpha'],_0x3248f9=ig['game']['io']['storage']['get']('hexable-unlockedThemes')||{

},_0x495c09=this['gameThemes'][ig['game']['mainMenu']['themePanel']['currentPreviewIndex']||0x0];
ig['system']['context']['globalAlpha']=this['opacity'],_0x495c09&&_0x495c09['price']&&!_0x3248f9[_0x495c09['name']]?_0x18c61d['fillText'](_STRINGS['Game']['ButtonLabels']['BuyTheme']+'\x20$'+_0x495c09['price'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+_0x36580b/2.5):_0x18c61d['fillText'](_STRINGS['Game']['ButtonLabels']['SelectTheme'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+_0x36580b/2.5),ig['system']['context']['globalAlpha']=_0x1f489b;

},'show':function(_0x41fdf6,_0x479e33){
this['disable']=!0x0,null==_0x41fdf6&&(_0x41fdf6=0.5),this['pos']['x']=this['__oldX'],this['tween']({
'opacity':0x1
},_0x41fdf6,{
'onComplete':function(){
this['disable']=!0x0,_0x479e33?_0x479e33():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0x51d150,_0x207e51){
this['disable']=!0x0,null==_0x51d150&&(_0x51d150=0.5),this['tween']({
'opacity':0x0
},_0x51d150,{
'onComplete':function(){
this['disable']=!0x1,this['setScale'](0x1,0x1),this['__oldX']=this['pos']['x'],this['pos']['x']=-0x3e7,_0x207e51?_0x207e51():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-pause')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
new ig['Timer'](),EntityButtonPause=EntityButton['extend']({
'zIndex':0x2712,'opacity':0x1,'disable':!0x1,'cli':!0x1,'size':{
'x':0x8c,'y':0x8c
},'animSheet':new ig['AnimationSheet']('media/graphics/game/btn-pause.png',0x8c,0x8c),'init':function(_0x4de84b,_0x5781f2,_0x27950b){
this['parent'](_0x4de84b,_0x5781f2,_0x27950b),this['addAnim']('idle',0x1,[0x0]);

},'ready':function(){

},'update':function(){
this['parent']();
var _0x18135c=ig['game']['io']['mouse']['getPos']();
!ig['ua']['mobile']&&_0x18135c['x']>=this['pos']['x']&&_0x18135c['x']<=this['pos']['x']+this['size']['x']&&_0x18135c['y']>=this['pos']['y']&&_0x18135c['y']<=this['pos']['y']+this['size']['y']&&!0x1==this['cli']?(this['mouseOver']=!0x0,this['setScale'](1.1,1.1)):(this['mouseOver']=this['cli']=!0x1,this['setScale'](0x1,0x1)),this['currentAnim']['alpha']=this['opacity'];

},'clicked':function(){
this['cli']=!0x0,this['setScale'](0.8,0.8);

},'clicking':function(){

},'released':function(){
this['cli']=!0x1,this['setScale'](0x1,0x1),!this['disable']&&!ig['game']['mainMenu']['mainGame']['isGameOver']&&(ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['click']),ig['game']['mainMenu']['pausePanel']['show']());

},'draw':function(){
this['parent']();

},'show':function(_0x3ec1cd,_0x1ec9b1){
this['disable']=!0x0,null==_0x3ec1cd&&(_0x3ec1cd=0.2),this['pos']['x']=0x3a2,this['tween']({
'opacity':0x1
},_0x3ec1cd,{
'onComplete':function(){
this['disable']=!0x1,_0x1ec9b1?_0x1ec9b1():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0x1a5194,_0x2f09b9){
this['disable']=!0x0,null==_0x1a5194&&(_0x1a5194=0.2),this['tween']({
'opacity':0x0
},_0x1a5194,{
'onComplete':function(){
this['disable']=!0x1,this['setScale'](0x1,0x1),this['__oldX']=this['pos']['x'],this['pos']['x']=-0x3e7,_0x2f09b9?_0x2f09b9():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.settings.screenfademobile')['requires']('impact.entity')['defines'](function(){
EntityScreenFademobile=ig['Entity']['extend']({
'size':{
'x':0x3c0,'y':0x21c
},'name':'screenfade-mobile','alphaFade':0x0,'type':ig['Entity']['TYPE']['B'],'zIndex':0x270e,'animSheet':new ig['AnimationSheet']('media/graphics/game/background.png',0x21c,0x3c0),'init':function(_0xf3c7e6,_0x1a89cf,_0x3db36f){
this['parent'](_0xf3c7e6,_0x1a89cf,_0x3db36f),this['addAnim']('idle',0x1,[0x0]),this['currentAnim']=this['anims']['idle'],this['anims']['idle']['alpha']=0x0,this['currentAnim']['pivot']['x']=this['size']['x']/0x2,ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'fadescreenAnim':function(){
this['tween']({
'currentAnim':{
'alpha':0x1
}
},0.3,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn']
})['start']();

},'fadeoutAnim':function(){
this['tween']({
'currentAnim':{
'alpha':0x0
}
},0.3,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn']
})['start']();

},'show':function(){
this['fadescreenAnim'](),this['pos']['x']=0x0,this['pos']['y']=0x0;

},'hide':function(){
this['fadeoutAnim'](),this['pos']['x']=0x0,this['pos']['y']=-0x3e7;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.menu')['requires']('impact.entity','game.entities.settings.screenfademobile')['defines'](function(){
EntityMenu=ig['Entity']['extend']({
'zIndex':0x1,'opacity':0x1,'size':{
'x':0x438,'y':0x780
},'animSheet':new ig['AnimationSheet']('media/graphics/game/bg.png',0x438,0x780),'init':function(_0x524389,_0x47e8c0,_0x3f62e4){
this['parent'](_0x524389,_0x47e8c0,_0x3f62e4),ig['game']['menu']=!0x0,this['addAnim']('idle',0x1,[0x0]),this['currentAnim']['idle'],this['anims']['idle']['alpha']=0x1,ig['game']['mainMenu']=this,this['fadescreenAnim'](0.5),_0x524389=0x3c0,this['fullScreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/game/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/game/exit-fullscreen.png')
}),_SETTINGS['MoreGames']['Enabled']?(ig['game']['spawnEntity'](EntityButtonPlay,0x0,0x0),this['playBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['playBtn']['pos']['x']=0x21c-this['playBtn']['size']['x']/0x2,_0x524389+=0xa,this['playBtn']['pos']['y']=_0x524389-0xf,_0x524389+=this['playBtn']['size']['y'],ig['game']['spawnEntity'](EntityButtonSettings,0x0,0x0),this['settingsBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['settingsBtn']['pos']['x']=0x21c-this['settingsBtn']['size']['x']/0x2,_0x524389+=0xa,this['settingsBtn']['pos']['y']=_0x524389-0xf):(ig['game']['spawnEntity'](EntityButtonPlay,0x0,0x0),this['playBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['playBtn']['pos']['x']=0x21c-this['playBtn']['size']['x']/0x2,_0x524389+=0xa,this['playBtn']['pos']['y']=_0x524389+0x19,_0x524389+=this['playBtn']['size']['y'],ig['game']['spawnEntity'](EntityButtonSettings,0x0,0x0),this['settingsBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['settingsBtn']['pos']['x']=0x21c-this['settingsBtn']['size']['x']/0x2,_0x524389+=0xa,this['settingsBtn']['pos']['y']=_0x524389+0x19),_0x524389+=this['settingsBtn']['size']['y']+0xa,ig['game']['spawnEntity'](EntityButtonMoreGames,0x21c-this['playBtn']['size']['x']/0x2,_0x524389-0xf),this['moreGamesBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['spawnEntity'](EntityScreenFademobile,0x0,0x0),this['fade']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['fade']['pos']['x']=0x0,this['fade']['pos']['y']=0x0,this['fade']['hide'](0x0),ig['game']['spawnEntity'](EntityButtonPause,0x0,0x0),this['pauseBtn']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['pauseBtn']['pos']['x']=0x0,this['pauseBtn']['pos']['y']=0xa,this['pauseBtn']['hide'](0x0),ig['game']['spawnEntity'](EntityButtonReplay,0x0,0x0,{
'replay':0x0
}),this['replayButton']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['replayButton']['pos']['x']=0xa,this['replayButton']['pos']['y']=0x5,this['replayButton']['hide'](0x0),ig['game']['spawnEntity'](EntityMainGame,0x0,0x0),this['mainGame']=ig['game']['entities'][ig['game']['entities']['length']-0x1],ig['game']['spawnEntity'](EntityPanelPause,0x0,0x0),this['pausePanel']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['pausePanel']['pos']['x']=0x21c-this['pausePanel']['size']['x']/0x2,this['pausePanel']['pos']['y']=0x0-this['pausePanel']['size']['y'],this['pausePanel']['hide'](),ig['game']['spawnEntity'](EntityPanelScore,0x0,0x0),this['scorePanel']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['scorePanel']['pos']['x']=0x21c-this['scorePanel']['size']['x']/0x2,this['scorePanel']['pos']['y']=0x0-this['scorePanel']['size']['y'],ig['game']['spawnEntity'](EntityPointer,0x0,0x0),ig['game']['sortEntities'](),this['setGameTheme']();

},'draw':function(){
this['parent'](),this['drawOpaqueBlack']();

},'update':function(){
this['parent']();

},'show':function(_0x542957,_0x5f3303){
ig['game']['menu']=!0x0,null==_0x542957&&(_0x542957=0.2),this['pos']['x']=0x0,this['opacity']=0x1,this['tween']({
'opacity':0x1
},_0x542957,{
'onComplete':function(){
_0x5f3303?_0x5f3303():'',this['settingsBtn']&&this['settingsBtn']['show'](0.2),this['playBtn']['show'](0.2),this['fullScreenBtn']['show'](),_SETTINGS['MoreGames']['Enabled']&&this['moreGamesBtn']['show'](0.2);

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0x346b94,_0x21f651){
ig['game']['menu']=!0x1,null==_0x346b94&&(_0x346b94=0.2),this['tween']({
'opacity':0x0
},_0x346b94,{
'onComplete':function(){
this['__oldX']=this['pos']['x'],this['pos']['x']=-0x514,_0x21f651?_0x21f651():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start'](),this['settingsBtn']&&this['settingsBtn']['hide'](0.1),this['playBtn']['hide'](0.1),this['fullScreenBtn']['hide'](),_SETTINGS['MoreGames']['Enabled']&&this['moreGamesBtn']['hide'](0.1);

},'goToMainGame':function(){
this['fadeoutAnim'](0x1),this['hide'](),ig['game']['maingame']=!0x0,this['mainGame']['show'](),this['pauseBtn']&&this['pauseBtn']['show'](),this['replayButton']['show'](),this['mainGame']['startNewGame'](),this['pausePanel']['hide'](),this['fade']['hide']();

},'goToMainMenu':function(){
this['fadescreenAnim'](0x1),this['show'](),ig['game']['maingame']=!0x1,this['mainGame']['hide'](),this['pauseBtn']&&this['pauseBtn']['hide'](),this['replayButton']['hide'](),this['pausePanel']['hide'](),this['fade']['hide']();

},'setGameTheme':function(_0xb48fa4){
_0xb48fa4||(_0xb48fa4=ig['game']['io']['storage']['get']('mjs-game-jewels-blocks-v1.0-theme')||'classic'),ig['game']['io']['storage']['set']('mjs-game-jewels-blocks-v1.0-theme',_0xb48fa4),ig['game']['theme']=_0xb48fa4;

},'drawOpaqueBlack':function(){
var _0x406c67=ig['system']['context'],_0x522f3b=ig['system']['realWidth'],_0x15edcd=ig['system']['realHeight'];
this['_____showOpaqueBlack']&&(_0x406c67['save'](),_0x406c67['beginPath'](),_0x406c67['globalAlpha']=0.8,_0x406c67['rect'](0x0,0x0,_0x522f3b,_0x15edcd),_0x406c67['fillStyle']='black',_0x406c67['fill'](),_0x406c67['restore']());

},'showOpaqueBlack':function(_0x418633){
this['_____showOpaqueBlack']=_0x418633;

},'fadescreenAnim':function(_0x5edeb8){
this['tween']({
'currentAnim':{
'alpha':0x1
}
},_0x5edeb8,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseInOut']
})['start']();

},'fadeoutAnim':function(_0x108449){
this['tween']({
'currentAnim':{
'alpha':0x0
}
},_0x108449,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseInOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.main-game')['requires']('impact.entity')['defines'](function(){
var _0x17bf2e=new ig['Timer']();
EntityMainGame=ig['Entity']['extend']({
'zIndex':0x2,'fontStyle':'Riffic','enableTestClearing':!0x1,'enableTutorial':!0x0,'isClearing':!0x1,'horizontal':!0x1,'vertical':!0x1,'cleaning':!0x1,'size':{
'x':0x438,'y':0x780
},'animSheet':new ig['AnimationSheet']('media/graphics/game/background.png',0x438,0x780),'cashPanel':new ig['Image']('media/graphics/sprites/cash-panel.png'),'scorePanel':new ig['Image']('media/graphics/game/border-score.png'),'tutorialPanel':new ig['Image']('media/graphics/sprites/tutorial-panel.png'),'tutorialHighlight':new ig['Image']('media/graphics/sprites/tutorial-highlight.png'),'bordering':new ig['Image']('media/graphics/game/border-up.png'),'isHidden':!0x1,'dragPiece':null,'idxPiece':null,'kindPiece':null,'dragPiecesDrop':[],'clearLines':[],'queuePieceCount':0x4,'queuePiece':[],'boardBlocks':[],'playerScore':0x0,'playerCoins':0x0,'linesClear':0x0,'timePass':0x0,'comboCount':0x0,'playerScoreEarned':[],'isNewHighScore':!0x1,'visibleCoins':[],'lastDrop':0x1,'labelColor':'white','board':{
'size':0xa,'pos':{
'x':0x3c,'y':0x1f4
},'smallSize':0.8,'bigSize':0x1,'blockAngle':0x0,'blockSideLength':0x1,'boardHeight':0x0,'boardWidth':0x0,'blockHeight':0x0,'blockRadius':0x0,'blockRectangleHeight':0x0,'blockRectangleWidth':0x0,'blockDefaultColor':'#7c7c7c','linesColor':'#232328','scoreTextColor':'white','scoreEarnedTextColor':'white'
},'blockPiece':[{
'idx':0x1,'score':0xa,'block':[0x8000]
},{
'idx':0x2,'score':0x14,'block':[0x8800]
},{
'idx':0x3,'score':0x1e,'block':[0xe000,0xc800]
},{
'idx':0x4,'score':0x32,'block':[0xf000,0x8888,0x8e00,0xcc00,0x4e00,0xc440]
},{
'idx':0x5,'score':0x3c,'block':[0xe220]
},{
'idx':0x6,'score':0x64,'block':[0xeee0]
}],'blockPieceSpeed':0x384,'blockPiecePos':{
'spawn':{
'x':0x44c,'y':0x640
},'first':{
'x':0x46,'y':0x640
},'second':{
'x':0x190,'y':0x640
},'third':{
'x':0x2d0,'y':0x640
}
},'lineFadeTime':0.3,'coinDropRate':0.06,'coinDropRateAccumulate':0.01,'minCoinDrop':0x1,'maxCoinDropPerLine':0x3,'scoring':{
'multiplier':0.9,'accumulationSpeed':0x9,'1line':0xc8,'drop':0x14,'comboMultiplier':0.1,'minimumComboCoinsSpawn':0x2,'minimumCoinSpawn':0x1,'timeScoreDisplay':0.5
},'gameThemes':[{
'name':'classic','scoreDisplayColor':'white','slot':new ig['Image']('media/graphics/game/block-base.png'),'slotHighlight':new ig['Image']('media/graphics/game/light.png'),'blocks':[new ig['Image']('media/graphics/game/blocks/purple.png'),new ig['Image']('media/graphics/game/blocks/red.png'),new ig['Image']('media/graphics/game/blocks/blue.png'),new ig['Image']('media/graphics/game/blocks/pink.png'),new ig['Image']('media/graphics/game/blocks/yellow.png'),new ig['Image']('media/graphics/game/blocks/green.png')],'smallblocks':[new ig['Image']('media/graphics/game/blocks/small/purple.png'),new ig['Image']('media/graphics/game/blocks/small/red.png'),new ig['Image']('media/graphics/game/blocks/small/blue.png'),new ig['Image']('media/graphics/game/blocks/small/pink.png'),new ig['Image']('media/graphics/game/blocks/small/yellow.png'),new ig['Image']('media/graphics/game/blocks/small/green.png')]
}],'currentTheme':{
'name':'classic','scoreDisplayColor':'white','slot':new ig['Image']('media/graphics/game/block-base.png'),'slotHighlight':new ig['Image']('media/graphics/game/light.png'),'blocks':[new ig['Image']('media/graphics/game/blocks/purple.png'),new ig['Image']('media/graphics/game/blocks/red.png'),new ig['Image']('media/graphics/game/blocks/blue.png'),new ig['Image']('media/graphics/game/blocks/pink.png'),new ig['Image']('media/graphics/game/blocks/yellow.png'),new ig['Image']('media/graphics/game/blocks/green.png')],'smallblocks':[new ig['Image']('media/graphics/game/blocks/small/purple.png'),new ig['Image']('media/graphics/game/blocks/small/red.png'),new ig['Image']('media/graphics/game/blocks/small/blue.png'),new ig['Image']('media/graphics/game/blocks/small/pink.png'),new ig['Image']('media/graphics/game/blocks/small/yellow.png'),new ig['Image']('media/graphics/game/blocks/small/green.png')]
},'init':function(_0x8a9302,_0x8cfdae,_0x39f7bd){
this['parent'](_0x8a9302,_0x8cfdae,_0x39f7bd),this['alphaFade']=0x1,this['bluecolor']=this['greencolor']=this['redcolor']=0xff,this['addAnim']('idle',0x1,[0x0]),this['board']['blockHeight']=Math['sin'](this['board']['blockAngle']),this['board']['blockRadius']=Math['cos'](this['board']['blockAngle']),this['board']['blockRectangleHeight']=0x60,this['board']['blockRectangleWidth']=0x5a,_0x8a9302=0x2*this['board']['size']-0x1,this['board']['boardWidth']=this['board']['blockRectangleWidth']*_0x8a9302,this['board']['boardHeight']=this['board']['boardWidth']-(_0x8a9302-0x1)*this['board']['blockHeight'],this['canvasContext']=ig['system']['context'],this['hide'](0x0);

},'update':function(){
this['parent'](),this['ongoingGame']&&(this['generateNextPieces'](),this['moveNextPieces'](),this['accumulateScoring'](),this['isGameOver']||(this['checkDragPiece'](),ig['game']['mainMenu']['fade']['hide'](),this['___lastDrop']&&_0x17bf2e['delta']()-this['___lastDrop']>this['lastDrop']&&this['checkValidMoves']()),this['lineClearing'](),this['playTutorial']());

},'draw':function(){
this['parent']();
var _0x316447=this['canvasContext'];
_0x316447['save'](),this['ongoingGame']&&(this['drawBoardLayout'](),this['bordering']['draw'](0x0,0x0),this['drawDragPieceLocation'](),this['drawTutorialDrop'](),this['drawNextBlockPieces'](),this['drawScoreBoard'](),!this['isGameOver']&&!this['isGamePause']&&ig['input']['state']('click')&&0xfa<ig['game']['io']['getClickPos']()['y']&&0x1e<ig['game']['io']['getClickPos']()['x']?(this['checkForPieceDrag'](),this['vertical']=this['horizontal']=!0x1):this['dragPiece']&&(this['dropDragPiece'](),this['dragPiece']['isDrag']=!0x1,this['dragPiece']=null,this['___lastDrop']=_0x17bf2e['delta']()),this['drawScoreEarnedLocation'](),this['drawTutorialText'](),this['drawOpaqueBlack']()),_0x316447['restore']();

},'show':function(_0x21d22b,_0xacb1f4){
this['isHidden']=!0x1,this['pos']['x']=this['__oldX'],null==_0x21d22b&&(_0x21d22b=0.5),this['tween']({
'opacity':0x1
},_0x21d22b,{
'onComplete':function(){
_0xacb1f4?_0xacb1f4():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'hide':function(_0xdf74c0,_0x5de6fc){
this['isHidden']=!0x0,delete this['ongoingGame'],this['____onGoingTutorial']&&(delete this['____onGoingTutorial'],this['___handPointer']&&this['___handPointer']['stopTweens']()),null==_0xdf74c0&&(_0xdf74c0=0.5),this['tween']({
'opacity':0x0
},_0xdf74c0,{
'onComplete':function(){
this['__oldX']=this['pos']['x'],this['pos']['x']=-0x514,_0x5de6fc?_0x5de6fc():'';

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'startNewGame':function(){
this['initializeTheme'](),ig['game']['maingame']=!0x0,this['cleaning']=this['vertical']=this['horizontal']=!0x1,delete this['isGameOver'],delete this['isGamePause'],delete this['______displayScoreEarnedLoc'],_0x17bf2e['reset'](),this['ongoingGame']=!0x0,this['queuePiece']=[],this['playerScore']=0x0,this['playerCoins']=ig['game']['io']['storage']['get']('blocks-playercoins')||0x0,this['visibleCoins']=[],this['alphaFade']=0x1,this['bluecolor']=this['greencolor']=this['redcolor']=0xff,this['generateNewBoard'](),this['generateNextPieces'](),this['enableTutorial']&&this['startTutorial']();

},'generateNewBoard':function(){
this['boardBlocks']=[];
for(var _0x38db07=[[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1]],_0x4a7997=this['board']['size'],_0x53ad96=0x0;
_0x53ad96<0x1*_0x4a7997;
_0x53ad96++){
for(var _0x43564e=[],_0x22d15a=0x0;
_0x22d15a<_0x4a7997;
_0x22d15a++)this['enableTestClearing']&&0x1==_0x38db07[_0x53ad96][_0x22d15a]?_0x43564e['push']({
'idx':0x0
}):_0x43564e['push'](null);
this['boardBlocks']['push'](_0x43564e);

}
},'drawBoardLayout':function(){
for(var _0x2bf268=this['board']['pos']['x']+this['board']['boardWidth']/0x2-0x190,_0x2b16b6=this['board']['pos']['y'],_0x5e9ab8=0x0;
_0x5e9ab8<this['boardBlocks']['length'];
_0x5e9ab8++)for(var _0x5d8af6=this['boardBlocks'][_0x5e9ab8],_0x2088b0=0x0;
_0x2088b0<_0x5d8af6['length'];
_0x2088b0++){
var _0x3aec56=_0x5d8af6['length']/0x2*this['board']['blockRectangleWidth'],_0x4763c0=_0x5e9ab8*this['board']['blockRadius'],_0x3a963b=_0x5d8af6[_0x2088b0],_0x434b9e=this['currentTheme']['slot'];
this['drawBlockImageAt'](_0x2bf268+0x2+0x5e*_0x2088b0*this['board']['blockRadius']-_0x3aec56,_0x2b16b6+_0x5e9ab8*this['board']['blockRectangleHeight']-_0x4763c0,_0x434b9e),_0x3a963b&&(_0x434b9e=this['currentTheme']['blocks'][_0x3a963b['idx']],_0x3a963b['isFading']&&(_0x434b9e=this['currentTheme']['blocks'][_0x3a963b['idx']]),this['drawBlockImageAt'](_0x2bf268+(0x5e*_0x2088b0*this['board']['blockRadius']+0x2)-_0x3aec56,_0x2b16b6+_0x5e9ab8*this['board']['blockRectangleHeight']-_0x4763c0,_0x434b9e,{
'opacity':_0x3a963b['opacity']
}));

}
},'generateNextPieces':function(){
for(;
this['queuePiece']['length']<this['queuePieceCount'];
){
var _0x588004=parseInt(Math['random']()*this['blockPiece']['length']),_0x3359e0=parseInt(Math['random']()*this['blockPiece'][_0x588004]['block']['length']),_0x588004={
'idx':_0x588004,'block':this['blockPiece'][_0x588004]['block'][_0x3359e0],'color':this['blockPiece'][_0x588004]['color'],'score':this['blockPiece'][_0x588004]['score'],'pos':{
'x':this['blockPiecePos']['spawn']['x'],'y':this['blockPiecePos']['spawn']['y']
}
};
this['getPieceSize'](_0x588004),this['queuePiece']['push'](_0x588004);

}
},'drawScoreBoard':function(){
var _0x34793d=this['canvasContext'],_0x322ccf=ig['system']['realHeight'],_0x1e0f28=ig['system']['realWidth']/0x2;
_0x34793d['save'](),_0x34793d['font']='80px\x20'+this['fontStyle'],_0x34793d['fillStyle']=_0x34793d['strokeStyle']=this['board']['scoreTextColor'];
var _0x257ffa=parseInt(this['playerScore'])['toLocaleString']();
_0x34793d['textAlign']='center',_0x34793d['textBaseline']='alphabetic',this['scorePanel']['draw'](_0x1e0f28-this['scorePanel']['width']/0x2,_0x322ccf/0x7-0x50),_0x34793d['fillText'](_0x257ffa,_0x1e0f28,_0x322ccf/0x7+0x14),_0x322ccf=ig['game']['io']['storage']['get']('mjs-game-jewels-blocks-v1.0-highscore')||0x0,_0x34793d['font']='60px\x20'+this['fontStyle'],_0x34793d['fillStyle']='#ffeaa2',_0x322ccf=parseInt(_0x322ccf)['toLocaleString'](),_0x34793d['textAlign']='center',_0x34793d['textBaseline']='alphabetic',_0x34793d['fillText'](_STRINGS['Game']['Best']+_0x322ccf,_0x1e0f28,this['scorePanel']['height']-0x14),_0x34793d['restore']();

},'drawDragPieceLocation':function(){
var _0xf40d7a=this['board']['pos']['x']+this['board']['boardWidth']/0x2-0x190,_0x39beb1=this['board']['pos']['y'],_0x3cbbe6;
for(_0x3cbbe6 in this['boardBlocks']){
var _0x547bf8=this['boardBlocks'][_0x3cbbe6],_0x2c05f1;
for(_0x2c05f1 in _0x547bf8)for(var _0x1c309a=_0x547bf8['length']/0x2*this['board']['blockRectangleWidth'],_0x18a324=_0x3cbbe6*Math['cos'](this['board']['blockAngle']),_0x509142=0x0;
_0x509142<this['dragPiecesDrop']['length'];
_0x509142++){
var _0x5bb634=this['dragPiecesDrop'][_0x509142];
_0x5bb634['x']==_0x2c05f1&&_0x5bb634['y']==_0x3cbbe6&&this['drawBlockImageAt'](_0xf40d7a+(0x5e*_0x2c05f1*this['board']['blockRadius']+0x2)-_0x1c309a,_0x39beb1+_0x3cbbe6*this['board']['blockRectangleHeight']-_0x18a324,this['currentTheme']['blocks'][_0x5bb634['idx']],{
'opacity':0.3
});

}
}
},'drawBlockImageAt':function(_0x34675e,_0x468873,_0x233462,_0x545e16){
_0x545e16=_0x545e16||{

};
var _0x2e3832=this['canvasContext'];
_0x2e3832['save'](),_0x2e3832['globalAlpha']=_0x545e16['opacity']||0x1,_0x233462['draw'](_0x34675e,_0x468873),_0x2e3832['restore']();

},'drawBlockAt':function(_0x599ee8,_0x53bd05,_0x282f3d){
_0x282f3d=_0x282f3d||{

};
var _0x334a78=_0x282f3d['type'],_0x36ead4=_0x282f3d['opacity']||0x1,_0x2aa78d=_0x282f3d['percentage']||0x1,_0xef833=_0x282f3d['strokeWidth']||0x5;
_0x282f3d=_0x282f3d['strokeColor'];
var _0x1b0541=this['canvasContext'],_0x37aaba=this['board']['blockHeight']*_0x2aa78d,_0xd39c91=this['board']['blockRadius']*_0x2aa78d,_0x166be7=this['board']['blockRectangleHeight']*_0x2aa78d,_0x44dd48=this['board']['blockRectangleWidth']*_0x2aa78d,_0x2aa78d=this['board']['blockSideLength']*_0x2aa78d;
_0x1b0541['save'](),_0x1b0541['fillStyle']=_0x1b0541['strokeStyle']=_0x334a78||this['board']['blockDefaultColor'],_0x1b0541['globalAlpha']=_0x36ead4,_0x1b0541['beginPath'](),_0x1b0541['moveTo'](_0x599ee8+_0xd39c91,_0x53bd05),_0x1b0541['lineTo'](_0x599ee8+_0x44dd48,_0x53bd05+_0x37aaba),_0x1b0541['lineTo'](_0x599ee8+_0x44dd48,_0x53bd05+_0x37aaba+_0x2aa78d),_0x1b0541['lineTo'](_0x599ee8+_0xd39c91,_0x53bd05+_0x166be7),_0x1b0541['lineTo'](_0x599ee8,_0x53bd05+_0x2aa78d+_0x37aaba),_0x1b0541['lineTo'](_0x599ee8,_0x53bd05+_0x37aaba),_0x1b0541['closePath'](),_0x1b0541['fill'](),_0x282f3d&&(_0x1b0541['lineWidth']=_0xef833,_0x1b0541['fillStyle']=_0x1b0541['strokeStyle']=_0x282f3d,_0x1b0541['stroke']()),_0x1b0541['restore']();

},'drawNextBlockPieces':function(){
for(var _0x3fd1ca=0x0;
_0x3fd1ca<this['queuePiece']['length'];
_0x3fd1ca++){
var _0xdfcc4d=this['queuePiece'][_0x3fd1ca],_0x3ab8e7=0x4*this['board']['blockRectangleWidth'],_0x135741=0x4*this['board']['blockRectangleHeight']-0x3*this['board']['blockHeight'];
sizePer=0x1,_0xdfcc4d['isDrag']?(sizePer=this['board']['bigSize']+0.1,this['blocksize']=this['currentTheme']['blocks'][_0xdfcc4d['idx']]):(sizePer=this['board']['smallSize'],this['blocksize']=this['currentTheme']['smallblocks'][_0xdfcc4d['idx']]),this['eachBlock'](_0xdfcc4d['block'],0x0,0x0,function(_0x29c93a,_0x2d28c6){
var _0x36f832=_0xdfcc4d['pos']['x']+_0xdfcc4d['posDiff']['x']+_0x29c93a*this['board']['blockRectangleWidth']*sizePer-(this['board']['blockRadius']-0x3)*_0x29c93a*sizePer,_0x17e178=_0xdfcc4d['pos']['y']+_0xdfcc4d['posDiff']['y']+_0x2d28c6*this['board']['blockRectangleHeight']*sizePer-(this['board']['blockHeight']+0x3)*_0x2d28c6*sizePer,_0x36f832=_0x36f832+(_0x3ab8e7/0x2-_0xdfcc4d['width']/0x2)*sizePer,_0x17e178=_0x17e178+(_0x135741/0x2-_0xdfcc4d['height']/0x2)*sizePer;
this['drawBlockImageAt'](_0x36f832,_0x17e178,this['blocksize']);

}['bind'](this));

}
},'eachBlock':function(_0x52e5b1,_0x277412,_0x19d880,_0xfa22ad){
var _0x4082e2,_0x353c5a=0x0,_0x132565=0x0;
for(_0x4082e2=0x8000;
0x0<_0x4082e2;
_0x4082e2>>=0x1)_0x52e5b1&_0x4082e2&&_0xfa22ad(_0x277412+_0x132565,_0x19d880+_0x353c5a),0x4===++_0x132565&&(_0x132565=0x0,++_0x353c5a);

},'getPieceSize':function(_0x2cd265){
var _0x4a1341=0x0,_0x4ce3c8=0x0,_0x53cbe7=0x0,_0x43610b=0x0,_0x10c388=0x0,_0x13f1e5=0x0;
return this['eachBlock'](_0x2cd265['block'],0x0,0x0,function(_0x5086b2,_0x5dd696){
var _0x2598c0=_0x5086b2*this['board']['blockRectangleWidth']-0x3*this['board']['blockRadius']*_0x5086b2,_0x4b155b=_0x5dd696*this['board']['blockRectangleHeight']-0x3*this['board']['blockHeight']*_0x5dd696,_0x486ffd=_0x2598c0+this['board']['blockRectangleWidth'],_0x30f778=_0x4b155b+this['board']['blockRectangleHeight'];
_0x2598c0<_0x4a1341&&(_0x10c388+=Math['abs'](_0x4a1341-_0x2598c0),_0x4a1341=_0x2598c0),_0x4b155b<_0x53cbe7&&(_0x13f1e5+=Math['abs'](_0x53cbe7-_0x4b155b),_0x53cbe7=_0x4b155b),_0x486ffd>_0x4ce3c8&&(_0x4ce3c8=_0x486ffd),_0x30f778>_0x43610b&&(_0x43610b=_0x30f778);

}['bind'](this)),_0x2cd265['width']=Math['abs'](_0x4a1341-_0x4ce3c8),_0x2cd265['height']=Math['abs'](_0x53cbe7-_0x43610b),_0x2cd265['posDiff']={
'x':_0x10c388,'y':_0x13f1e5
},_0x2cd265['realPos']={
'x':_0x4a1341,'y':_0x53cbe7
},_0x2cd265;

},'moveNextPieces':function(){
for(var _0x11cdce=this['queuePieceCount']-0x3,_0x6993e6=0x0;
_0x6993e6<this['queuePiece']['length']-_0x11cdce;
_0x6993e6++){
var _0x225679,_0x37b02d,_0x188b90;
0x0===_0x6993e6?(_0x188b90='first',_0x225679=this['queuePiece'][0x0],_0x37b02d={
'x':this['blockPiecePos']['first']['x'],'y':this['blockPiecePos']['first']['y']
}):0x1===_0x6993e6?(_0x188b90='second',_0x225679=this['queuePiece'][0x1],_0x37b02d={
'x':this['blockPiecePos']['second']['x'],'y':this['blockPiecePos']['second']['y']
}):0x2===_0x6993e6&&(_0x188b90='third',_0x225679=this['queuePiece'][0x2],_0x37b02d={
'x':this['blockPiecePos']['third']['x'],'y':this['blockPiecePos']['third']['y']
}),_0x37b02d&&_0x225679&&Math['abs'](_0x225679['pos']['x']-_0x225679['realPos']['x']);
if(_0x225679&&!_0x225679['isDrag']&&_0x225679['status']!=_0x188b90){
if(!_0x225679['slideVector']){
var _0x20ea5a=_0x37b02d['x']-_0x225679['pos']['x'],_0x557b19=_0x37b02d['y']-_0x225679['pos']['y'],_0x3b214b=Math['abs'](_0x20ea5a)/this['blockPieceSpeed'],_0x566c34=Math['abs'](_0x557b19)/this['blockPieceSpeed'];
_0x225679['duration']=(_0x3b214b+_0x566c34)/0x2,_0x225679['completed']=0x0,_0x225679['slideFromPos']={
'x':_0x225679['pos']['x'],'y':_0x225679['pos']['y']
},_0x225679['slideVector']={
'x':_0x20ea5a,'y':_0x557b19
};

}_0x225679['completed']+=ig['system']['tick']/_0x225679['duration'],_0x225679['pos']['x']=_0x225679['slideFromPos']['x']+_0x225679['slideVector']['x']*_0x225679['completed'],_0x225679['pos']['y']=_0x225679['slideFromPos']['y']+_0x225679['slideVector']['y']*_0x225679['completed'],0x1<=_0x225679['completed']&&(_0x225679['status']=_0x188b90,_0x225679['pos']['x']=_0x225679['slideFromPos']['x']+_0x225679['slideVector']['x'],_0x225679['pos']['y']=_0x225679['slideFromPos']['y']+_0x225679['slideVector']['y'],delete _0x225679['slideVector']);

}else _0x225679&&_0x225679['isDrag']&&(_0x20ea5a=ig['game']['io']['getClickPos']()['x'],_0x557b19=ig['game']['io']['getClickPos']()['y'],_0x3b214b=0x4*this['board']['blockRectangleWidth'],_0x566c34=0x4*this['board']['blockRectangleHeight']-0x3*this['board']['blockHeight'],_0x225679['pos']['x']=0xe220==this['kindPiece']?_0x20ea5a-_0x3b214b/0x2-0x78:0xc440==this['kindPiece']?_0x20ea5a-_0x3b214b/0x2-0x50:_0x20ea5a-_0x3b214b/0x2,_0x225679['pos']['y']=_0x557b19-_0x566c34/0x2);

}
},'checkForPieceDrag':function(){
if(!this['dragPiece'])for(var _0x5b9172=ig['game']['io']['getClickPos']()['x'],_0x14e608=ig['game']['io']['getClickPos']()['y'],_0x29bfb7=0x0;
_0x29bfb7<this['queuePiece']['length'];
_0x29bfb7++){
var _0x399d80=this['queuePiece'][_0x29bfb7],_0x5a5309=_0x399d80['pos']['x']+(0x4*this['board']['blockRectangleWidth']/0x2-_0x399d80['width']/0x2)*this['board']['smallSize'],_0x4f6278=_0x399d80['pos']['y']+((0x4*this['board']['blockRectangleHeight']-0x3*this['board']['blockHeight'])/0x2-_0x399d80['height']/0x2)*this['board']['smallSize'];
if(_0x5a5309<=_0x5b9172&&_0x5a5309+_0x399d80['width']*this['board']['smallSize']>=_0x5b9172&&_0x4f6278<=_0x14e608&&_0x4f6278+_0x399d80['height']*this['board']['smallSize']>=_0x14e608){
if(this['____onGoingTutorial']&&0x0!=_0x29bfb7)break;
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['slideUp']),_0x399d80['isDrag']=!0x0,delete _0x399d80['status'],this['dragPieceIndex']=_0x29bfb7,this['dragPiece']=_0x399d80;
break;

}
}
},'removeQueueOnIndex':function(_0x3d9560){
this['queuePiece']['splice'](_0x3d9560,0x1);
for(_0x3d9560=0x0;
_0x3d9560<this['queuePiece']['length'];
_0x3d9560++){
var _0x2fba51=this['queuePiece'][_0x3d9560];
delete _0x2fba51['status'],delete _0x2fba51['slideVector'];

}
},'checkDragPiece':function(){
var _0x55995f=this['dragPiece'];
if(_0x55995f){
var _0x982dba=ig['game']['io']['getClickPos']()['x'],_0x492569=ig['game']['io']['getClickPos']()['y'],_0x982dba=_0x982dba-this['board']['pos']['x']-_0x55995f['width']/0x2+_0x55995f['posDiff']['x']+this['board']['blockRadius']-0x5,_0x41bbe1=this['board']['blockRadius'],_0x463adc=this['board']['size'],_0x5c2df2=0x2*this['board']['size'],_0x55995f=parseInt((_0x492569-this['board']['pos']['y']-_0x55995f['height']/0x2+_0x55995f['posDiff']['y']+this['board']['blockHeight']+this['board']['blockSideLength']/0x2-this['board']['blockHeight'])/(this['board']['blockSideLength']+0x54)),_0x492569=0x0;
0xe220==this['kindPiece']||0xc440==this['kindPiece']?_0x55995f<this['board']['size']?_0x492569=_0x982dba-_0x41bbe1*(_0x5c2df2-_0x463adc-_0x55995f)-this['board']['blockRectangleWidth']/0x2:_0x55995f>=this['board']['size']&&(_0x492569=_0x982dba-_0x41bbe1*(_0x55995f-(_0x5c2df2-_0x463adc))-this['board']['blockRectangleWidth']/0x2):_0x55995f<this['board']['size']?_0x492569=_0x982dba-_0x41bbe1*(_0x5c2df2-_0x463adc-_0x55995f)+this['board']['blockRectangleWidth']/0x2:_0x55995f>=this['board']['size']&&(_0x492569=_0x982dba-_0x41bbe1*(_0x55995f-(_0x5c2df2-_0x463adc))+this['board']['blockRectangleWidth']/0x2),_0x492569=parseInt(_0x492569/this['board']['blockRectangleWidth']),_0x982dba=this['dropBlockToBoard'](_0x492569,_0x55995f,this['dragPiece']['block'],this['dragPiece']['color'],this['board']['size'],this['dragPiece']['idx']),this['idxPiece']=this['dragPiece']['idx'],this['kindPiece']=this['dragPiece']['block'],this['dragPiecesDrop']=_0x982dba?_0x982dba:[];

}else this['dragPiecesDrop']=[];

},'dropDragPiece':function(){
if(this['____onGoingTutorial']&&this['dragPiecesDrop']&&0x0<this['dragPiecesDrop']['length']){
var _0x27ac0b=this['dragPiecesDrop'][0x0];
this['kindPiece']=this['idxPiece']=null;
if(0x1==this['____onGoingTutorialNum']&&0x5==_0x27ac0b['x']&&0x4==_0x27ac0b['y'])this['____onGoingTutorialNum']=0x2,this['___handPointer']['stopTweens'](),delete this['___handPointer']['isMoving'],this['___handPointer']['pos']['x']=this['blockPiecePos']['first']['x']+0xa0,this['___handPointer']['pos']['y']=this['blockPiecePos']['first']['y']+0xa0,this['moveHandToBoard']();
else{
if(0x2==this['____onGoingTutorialNum']&&0x9==_0x27ac0b['x']&&0x4==_0x27ac0b['y'])this['____onGoingTutorialNum']=0x3,this['___handPointer']['stopTweens'](),delete this['___handPointer']['isMoving'],this['___handPointer']['pos']['x']=this['blockPiecePos']['first']['x']+0xa0,this['___handPointer']['pos']['y']=this['blockPiecePos']['first']['y']+0xa0,this['moveHandToBoard']();
else{
if(0x3==this['____onGoingTutorialNum']&&0x0==_0x27ac0b['x']&&0x5==_0x27ac0b['y'])delete this['____onGoingTutorial'],this['___handPointer']['stopTweens']();
else return;

}
}
}if(this['dragPiecesDrop']&&0x0<this['dragPiecesDrop']['length']){
for(var _0x40b4f7=0x0;
_0x40b4f7<this['dragPiecesDrop']['length'];
_0x40b4f7++)_0x27ac0b=this['dragPiecesDrop'][_0x40b4f7],this['boardBlocks'][_0x27ac0b['y']][_0x27ac0b['x']]={
'color':_0x27ac0b['color'],'idx':_0x27ac0b['idx']
};
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['drop']),_0x27ac0b=this['dragPiecesDrop'][0x0],_0x40b4f7=null,this['hasLinesToClear']()||(_0x40b4f7={
'x':_0x27ac0b['x'],'y':_0x27ac0b['y']
}),this['accumulateScore'](this['scoring']['drop'],_0x40b4f7),this['removeQueueOnIndex'](this['dragPieceIndex']),this['findFilledBlockLines']();

}
},'accumulateScore':function(_0x21d795,_0x170aa2){
this['playerScoreEarned']['push']({
'amount':_0x21d795,'pos':_0x170aa2
});

},'accumulateScoring':function(){
var _0x3aca83=0x0;
this['______playerScoreAccumulatingAmount']||(this['______playerScoreAccumulatingAmount']=0x0);
if(0x0<this['playerScoreEarned']['length']&&0x0>=this['______playerScoreAccumulatingAmount']){
this['______playerScoreAccumulatingAmountPer']=0x0;
var _0x50915e=this['playerScoreEarned']['shift']();
this['______playerScoreAccumulatingAmount']+=_0x50915e['amount'],this['______displayScoreEarnedLoc']||(this['______displayScoreEarnedLoc']=[]),this['______displayScoreEarnedLoc']['push']({
'amount':_0x50915e['amount'],'pos':_0x50915e['pos']
});

}0x1>this['______playerScoreAccumulatingAmountPer']&&(this['perInterval']=0.05,_0x3aca83=this['______playerScoreAccumulatingAmount'],this['______playerScoreAccumulatingAmountPer']+=_0x3aca83,0x1<=this['______playerScoreAccumulatingAmountPer']&&(this['______playerScoreAccumulatingAmount']=0x0)),this['playerScore']+=_0x3aca83;

},'findFilledBlockLines':function(){
for(var _0x325833=[],_0xb0e07b=[],_0x58327d=0x0;
_0x58327d<this['boardBlocks']['length'];
_0x58327d++){
for(var _0xb0e07b=this['boardBlocks'][_0x58327d],_0x394873=!0x0,_0xbf1f41=[],_0x24c49d=0x0;
_0x24c49d<_0xb0e07b['length'];
_0x24c49d++)if(_0xbf1f41['push']({
'x':_0x58327d,'y':_0x24c49d
}),!_0xb0e07b[_0x24c49d]){
_0x394873=!0x1;
break;

}_0x394873&&_0x325833['push'](_0xbf1f41),!0x0==_0x394873&&(this['horizontal']=!0x0);

}for(_0x58327d=0x0;
_0x58327d<this['boardBlocks']['length'];
_0x58327d++){
for(var _0xbf1f41=this['boardBlocks'][_0x58327d],_0x394873=!0x0,_0x5ee85a=[],_0x24c49d=0x0;
_0x24c49d<_0xbf1f41['length'];
_0x24c49d++)if(_0xb0e07b=this['transposeArray'](this['boardBlocks'],0xa),_0x5ee85a['push']({
'x':_0x24c49d,'y':_0x58327d
}),!_0xb0e07b[_0x58327d][_0x24c49d]){
_0x394873=!0x1;
break;

}_0x394873&&_0x325833['push'](_0x5ee85a),!0x0==_0x394873&&(this['vertical']=!0x0);

}this['clearLines']=this['clearLines']['concat'](_0x325833);

},'hasLinesToClear':function(){
for(var _0xba56a0=[],_0x2e914d=0x0;
_0x2e914d<this['boardBlocks']['length'];
_0x2e914d++){
for(var _0xba56a0=this['boardBlocks'][_0x2e914d],_0x1a0ad3=!0x0,_0xef4eaf=[],_0x838372=0x0;
_0x838372<_0xba56a0['length'];
_0x838372++)if(_0xef4eaf['push']({
'x':_0x838372,'y':_0x2e914d
}),!_0xba56a0[_0x838372]){
_0x1a0ad3=!0x1;
break;

}if(_0x1a0ad3)return!0x0;

}for(_0x2e914d=0x0;
_0x2e914d<this['boardBlocks']['length'];
_0x2e914d++){
for(var _0xef4eaf=this['boardBlocks'][_0x2e914d],_0x1a0ad3=!0x0,_0x11de9b=[],_0x838372=0x0;
_0x838372<_0xef4eaf['length'];
_0x838372++)if(_0xba56a0=this['transposeArray'](this['boardBlocks'],0xa),_0x11de9b['push']({
'x':_0x2e914d,'y':_0x838372
}),!_0xba56a0[_0x2e914d][_0x838372]){
_0x1a0ad3=!0x1;
break;

}if(_0x1a0ad3)return!0x0;

}return!0x1;

},'transposeArray':function(_0xf650b0,_0x20c220){
for(var _0x283623=[],_0x298dfc=0x0;
_0x298dfc<_0xf650b0['length'];
_0x298dfc++)_0x283623['push']([]);
for(_0x298dfc=0x0;
_0x298dfc<_0xf650b0['length'];
_0x298dfc++)for(var _0x1c1fd7=0x0;
_0x1c1fd7<_0x20c220;
_0x1c1fd7++)_0x283623[_0x1c1fd7]['push'](_0xf650b0[_0x298dfc][_0x1c1fd7]);
return _0x283623;

},'lineClearing':function(){
if(!this['__clearingLine']&&0x0<this['clearLines']['length'])this['___comboMultiplier']||(this['___comboMultiplier']=this['scoring']['multiplier']),0x0<this['clearLines']['length']&&(this['comboCount']++,this['___comboMultiplier']+=this['scoring']['comboMultiplier']),this['isClearing']=!0x0,this['kindPiece']=this['idxPiece']=null,this['__clearingLine']={
'line':this['clearLines']['shift']()
},ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['clear']);
else{
if(this['__clearingLine']){
this['isClearing']=!0x0;
for(var _0x26fb0d=this['__clearingLine']['line'],_0x1bb614=0x0;
_0x1bb614<_0x26fb0d['length'];
_0x1bb614++){
var _0x512735=_0x26fb0d[_0x1bb614],_0x55544d=_0x512735['x'],_0x512735=_0x512735['y'];
this['boardBlocks'][_0x55544d][_0x512735]||(this['boardBlocks'][_0x55544d][_0x512735]={
'idx':0x0,'opacity':0x1
}),this['boardBlocks'][_0x55544d][_0x512735]['isFading']?(this['boardBlocks'][_0x55544d][_0x512735]['opacity']||(this['boardBlocks'][_0x55544d][_0x512735]['opacity']=0x1),this['boardBlocks'][_0x55544d][_0x512735]['opacity']-=ig['system']['tick']/this['boardBlocks'][_0x55544d][_0x512735]['fadingTime'],0.1>=this['boardBlocks'][_0x55544d][_0x512735]['opacity']&&(this['boardBlocks'][_0x55544d][_0x512735]=null,this['__clearingLine']&&!this['__clearingLine']['isScored']&&(this['__clearingLine']['isScored']=!0x0,_0x512735=Math['floor'](0x5),_0x55544d=_0x26fb0d[_0x512735]['x'],_0x512735=_0x26fb0d[_0x512735]['y'],this['accumulateScore'](this['___comboMultiplier']*this['scoring']['1line'],{
'x':_0x512735,'y':_0x55544d
})),_0x1bb614>=_0x26fb0d['length']-0x1&&(delete this['__clearingLine'],this['cleaning']=!0x1,0x1>this['clearLines']['length']&&(this['cleaning']=!0x0,this['comboCount']=0x0,this['___comboMultiplier']=0x1)))):(this['__clearingLine']['dropRate']=this['coinDropRate'],this['boardBlocks'][_0x55544d][_0x512735]['isFading']=!0x0,this['boardBlocks'][_0x55544d][_0x512735]['fadingTime']=this['lineFadeTime']);

}
}else!this['__clearingLine']&&0x1>this['clearLines']['length']&&(delete this['isClearing'],this['cleaning']=!0x1);

}
},'dropBlockToBoard':function(_0x163f20,_0xb5f37c,_0x36a23e,_0x5ec43a,_0xe9b0de,_0x37721f){
0xa<=_0xb5f37c&&_0x163f20++;
var _0x53e2a2=[],_0x439029=!0x1,_0x2b4211=0x0,_0x3fed7b=-0x270f,_0x3f0758=0x0;
return this['eachBlock'](_0x36a23e,_0x163f20,_0xb5f37c,function(_0x3299fa,_0x7e6caa){
_0x3fed7b<_0x7e6caa&&(_0x3f0758++,_0x3fed7b=_0x7e6caa,_0x7e6caa>=_0xe9b0de&&_0x2b4211++);
var _0x22e80e={
'idx':_0x37721f,'x':_0x3299fa-_0x2b4211,'y':_0x7e6caa,'color':_0x5ec43a
};
if(0x0>_0x22e80e['x']||0x0>_0x22e80e['y']||_0x22e80e['y']>=this['boardBlocks']['length']||_0x22e80e['x']>=this['boardBlocks'][_0x22e80e['y']]['length']||this['boardBlocks'][_0x22e80e['y']][_0x22e80e['x']])_0x439029=!0x0;
_0x53e2a2['push'](_0x22e80e);

}['bind'](this)),_0x439029?null:_0x53e2a2;

},'checkValidMoves':function(){
for(var _0x3c590f=!0x1,_0x39c7e2=0x0;
0x3>_0x39c7e2;
_0x39c7e2++)piece=this['queuePiece'][_0x39c7e2],this['hasValidMove'](piece)&&(_0x3c590f=!0x0);
_0x3c590f||(this['isGameOver']=!0x0,(ig['game']['io']['storage']['get']('mjs-game-jewels-blocks-v1.0-highscore')||0x0)<this['playerScore']?(this['isNewHighScore']=!0x0,ig['game']['io']['storage']['set']('mjs-game-jewels-blocks-v1.0-highscore',this['playerScore'])):this['isNewHighScore']=!0x1,ig['game']['mainMenu']['scorePanel']['show']());

},'hasValidMove':function(_0x46f430){
for(var _0xfa952b=_0x46f430['block'],_0x56842c=0x0;
_0x56842c<this['boardBlocks']['length'];
_0x56842c++)for(var _0x1c80f9=0x0;
_0x1c80f9<this['boardBlocks'][_0x56842c]['length'];
_0x1c80f9++)if(this['dropBlockToBoard'](_0x1c80f9,_0x56842c,_0xfa952b,'black',this['board']['size'],_0x46f430['idx']))return!0x0;
return!0x1;

},'accumulateCoins':function(_0x4ca214){
_0x4ca214||(_0x4ca214=0x1),this['playerCoins']+=_0x4ca214,ig['game']['io']['storage']['set']('blocks-playercoins',this['playerCoins']);

},'initializeTheme':function(){
var _0x1cd752=ig['game']['io']['storage']['get']('mjs-game-jewels-blocks-v1.0-indexSelectedTheme');
_0x1cd752||(_0x1cd752=0x0,ig['game']['io']['storage']['set']('mjs-game-jewels-blocks-v1.0-indexSelectedTheme',_0x1cd752)),this['currentTheme']=this['gameThemes'][_0x1cd752],this['board']['scoreEarnedTextColor']=this['currentTheme']['scoreDisplayColor'];

},'startTutorial':function(){
if(!this['___handPointer']){
this['____onGoingTutorial']=!0x0,this['____onGoingTutorialNum']=0x1,ig['game']['spawnEntity'](EntityHandPointer,this['blockPiecePos']['first']['x']+0xa0,this['blockPiecePos']['first']['y']+0xa0),this['___handPointer']=ig['game']['entities'][ig['game']['entities']['length']-0x1],this['boardBlocks'][0x4][0x0]={
'idx':0x3
},this['boardBlocks'][0x4][0x1]={
'idx':0x3
},this['boardBlocks'][0x4][0x2]={
'idx':0x3
},this['boardBlocks'][0x4][0x3]={
'idx':0x3
},this['boardBlocks'][0x4][0x4]={
'idx':0x1
},this['boardBlocks'][0x4][0x6]={
'idx':0x2
},this['boardBlocks'][0x4][0x7]={
'idx':0x2
},this['boardBlocks'][0x4][0x8]={
'idx':0x2
},this['boardBlocks'][0x5][0x1]={
'idx':0x2
},this['boardBlocks'][0x5][0x2]={
'idx':0x2
},this['boardBlocks'][0x5][0x3]={
'idx':0x2
},this['boardBlocks'][0x5][0x4]={
'idx':0x1
},this['boardBlocks'][0x5][0x8]={
'idx':0x5
},this['boardBlocks'][0x5][0x9]={
'idx':0x5
},this['boardBlocks'][0x6][0x1]={
'idx':0x3
},this['boardBlocks'][0x6][0x2]={
'idx':0x3
},this['boardBlocks'][0x6][0x3]={
'idx':0x3
},this['boardBlocks'][0x6][0x4]={
'idx':0x3
},this['boardBlocks'][0x6][0x5]={
'idx':0x4
},this['boardBlocks'][0x6][0x6]={
'idx':0x4
},this['boardBlocks'][0x6][0x7]={
'idx':0x4
},this['boardBlocks'][0x6][0x8]={
'idx':0x5
},this['boardBlocks'][0x6][0x9]={
'idx':0x5
},this['boardBlocks'][0x7][0x7]={
'idx':0x4
},this['boardBlocks'][0x8][0x7]={
'idx':0x4
};
var _0x504197=this['blockPiece'][0x3],_0x504197={
'idx':0x3,'block':_0x504197['block'][0x2],'pos':{
'x':this['blockPiecePos']['spawn']['x'],'y':this['blockPiecePos']['spawn']['y']
}
};
this['getPieceSize'](_0x504197),this['queuePiece'][0x0]=_0x504197,_0x504197=this['blockPiece'][0x0],_0x504197={
'idx':0x1,'block':_0x504197['block'][0x0],'pos':{
'x':this['blockPiecePos']['spawn']['x'],'y':this['blockPiecePos']['spawn']['y']
}
},this['getPieceSize'](_0x504197),this['queuePiece'][0x1]=_0x504197,_0x504197=this['blockPiece'][0x1],_0x504197={
'idx':0x1,'block':_0x504197['block'][0x0],'pos':{
'x':this['blockPiecePos']['spawn']['x'],'y':this['blockPiecePos']['spawn']['y']
}
},this['getPieceSize'](_0x504197),this['queuePiece'][0x2]=_0x504197;

}
},'playTutorial':function(){
this['____onGoingTutorial']&&this['___handPointer']?this['moveHandToBoard']():this['___handPointer']&&(this['___handPointer']['pos']['x']=-0x3e7,this['___handPointer']['pos']['y']=-0x3e7);

},'moveHandToBoard':function(){
if(!this['___handPointer']['isMoving']){
var _0x1ae319=0x0,_0x1514bb=0x0,_0x487e38=this['blockPiecePos']['first']['x']+0xa0,_0xd35b32=this['blockPiecePos']['first']['y']+0xa0;
0x1==this['____onGoingTutorialNum']?(_0x1ae319=this['board']['pos']['x']+this['board']['boardWidth']/0x4+0x64,_0x1514bb=this['board']['pos']['y']+this['board']['boardHeight']/0x4-0x14):0x2==this['____onGoingTutorialNum']?(_0x1ae319=this['board']['pos']['x']+this['board']['boardWidth']/0x2+0x28,_0x1514bb=this['board']['pos']['y']+this['board']['boardHeight']/0x4-0x14):0x3==this['____onGoingTutorialNum']&&(_0x1ae319=this['board']['pos']['x']+this['board']['boardWidth']/0x4-0x186,_0x1514bb=this['board']['pos']['y']+this['board']['boardHeight']/0x4+0x8c),this['___handPointer']['isMoving']=!0x0,this['___handPointer']['tween']({
'pos':{
'x':_0x1ae319,'y':_0x1514bb
}
},2.2,{
'onComplete':function(){
delete this['___handPointer']['isMoving'],this['___handPointer']['pos']['x']=_0x487e38,this['___handPointer']['pos']['y']=_0xd35b32,this['____onGoingTutorial']&&this['moveHandToBoard']();

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0.5
})['start']();

}
},'drawTutorialText':function(){
if(this['____onGoingTutorial']){
var _0xdaf9d4=this['canvasContext'],_0x13144a=this['board']['pos']['x']+0.025*ig['system']['realWidth'],_0x421ce7=0x260;
this['tutorialPanel']['draw'](_0x13144a,_0x421ce7),_0xdaf9d4['save'](),_0x13144a+=this['tutorialPanel']['width']/0x2,_0x421ce7+=0x50,_0xdaf9d4['font']='50px\x20'+this['fontStyle'],_0xdaf9d4['fillStyle']=_0xdaf9d4['strokeStyle']=this['board']['scoreTextColor'],_0xdaf9d4['textAlign']='center',0x1==this['____onGoingTutorialNum']?(_0xdaf9d4['fillText'](_STRINGS['Game']['Tutorial']['FirstInstructionLine1'],_0x13144a,_0x421ce7),_0xdaf9d4['fillText'](_STRINGS['Game']['Tutorial']['FirstInstructionLine2'],_0x13144a,_0x421ce7+0x30)):0x2==this['____onGoingTutorialNum']?(_0xdaf9d4['fillText'](_STRINGS['Game']['Tutorial']['SecondInstructionLine1'],_0x13144a,_0x421ce7),_0x421ce7+=0x30,_0xdaf9d4['fillText'](_STRINGS['Game']['Tutorial']['SecondInstructionLine2'],_0x13144a,_0x421ce7)):0x3==this['____onGoingTutorialNum']&&(_0xdaf9d4['fillText'](_STRINGS['Game']['Tutorial']['ThirdInstructionLine1'],_0x13144a,_0x421ce7),_0x421ce7+=0x30,_0xdaf9d4['fillText'](_STRINGS['Game']['Tutorial']['ThirdInstructionLine2'],_0x13144a,_0x421ce7)),_0xdaf9d4['restore']();

}
},'drawTutorialDrop':function(){
if(this['____onGoingTutorial']){
var _0x3c108e=this['board']['pos']['x']+this['board']['boardWidth']/0x4,_0x34aa34=this['board']['pos']['y']+this['board']['boardHeight']/0x4;
this['_____onGoingTutorialDropOpacity']?this['_____onGoingTutorialDropOpacity']+=this['_____onGoingTutorialDropOpacityGoing']:this['_____onGoingTutorialDropOpacity']||(this['_____onGoingTutorialDropOpacity']=0x1),0x0>=this['_____onGoingTutorialDropOpacity']?(this['_____onGoingTutorialDropOpacity']=0x0,this['_____onGoingTutorialDropOpacityGoing']=0.03):0x1<=this['_____onGoingTutorialDropOpacity']&&(this['_____onGoingTutorialDropOpacity']=0x1,this['_____onGoingTutorialDropOpacityGoing']=-0.03),0x1==this['____onGoingTutorialNum']?(this['drawBlockImageAt'](_0x3c108e+0x32,_0x34aa34-0x31,this['tutorialHighlight'],{
'opacity':this['_____onGoingTutorialDropOpacity']
}),this['drawBlockImageAt'](_0x3c108e+0x32,_0x34aa34+0x2d,this['tutorialHighlight'],{
'opacity':this['_____onGoingTutorialDropOpacity']
}),this['drawBlockImageAt'](_0x3c108e+0x8e,_0x34aa34+0x2d,this['tutorialHighlight'],{
'opacity':this['_____onGoingTutorialDropOpacity']
}),this['drawBlockImageAt'](_0x3c108e+0xea,_0x34aa34+0x2d,this['tutorialHighlight'],{
'opacity':this['_____onGoingTutorialDropOpacity']
})):0x2==this['____onGoingTutorialNum']?this['drawBlockImageAt'](_0x3c108e+0x1a9,_0x34aa34-0x31,this['tutorialHighlight'],{
'opacity':this['_____onGoingTutorialDropOpacity']
}):0x3==this['____onGoingTutorialNum']&&(this['drawBlockImageAt'](_0x3c108e-0x1a2,_0x34aa34+0x2e,this['tutorialHighlight'],{
'opacity':this['_____onGoingTutorialDropOpacity']
}),this['drawBlockImageAt'](_0x3c108e-0x1a2,_0x34aa34+0x8c,this['tutorialHighlight'],{
'opacity':this['_____onGoingTutorialDropOpacity']
}));

}
},'drawOpaqueBlack':function(){
var _0x3b7ca1=this['canvasContext'],_0x5af578=ig['system']['realWidth'],_0xb9c4e4=ig['system']['realHeight'];
this['_____showOpaqueBlack']&&(_0x3b7ca1['save'](),_0x3b7ca1['beginPath'](),_0x3b7ca1['globalAlpha']=0.8,_0x3b7ca1['rect'](0x0,0x0,_0x5af578,_0xb9c4e4),_0x3b7ca1['fillStyle']='black',_0x3b7ca1['fill'](),_0x3b7ca1['restore']());

},'showOpaqueBlack':function(_0x398942){
this['_____showOpaqueBlack']=_0x398942;

},'isIdle':function(){
return this['___lastDrop']&&_0x17bf2e['delta']()-this['___lastDrop']>this['lastDrop'];

},'drawScoreEarnedLocation':function(){
var _0x5973fb=0x0;
b=0x0,c=4.5,d=0x0,color='#ffffff',stroke='#3d4557',this['hasLinesToClear']()||(0x8000==this['kindPiece']?(_0x5973fb=0x6,b=0x0,color='#ffffff'):0x8800==this['kindPiece']?(_0x5973fb=0x6,b=0x15,color='#ffffff'):0xe000==this['kindPiece']?(_0x5973fb=0x34,b=0x0,color='#ffffff'):0xc800==this['kindPiece']?(_0x5973fb=0x1b,b=0x0,color='#ffffff'):0xf000==this['kindPiece']?(_0x5973fb=0x46,b=0x0,color='#ffffff'):0x8888==this['kindPiece']?(_0x5973fb=0x6,b=0x45,color='#ffffff'):0x8e00==this['kindPiece']?(_0x5973fb=0x34,b=0x30,color='#ffffff'):0xcc00==this['kindPiece']?(_0x5973fb=0x19,b=0x14,color='#ffffff'):0x4e00==this['kindPiece']?(_0x5973fb=0x4,b=0x16,color='#ffffff'):0xc440==this['kindPiece']?(_0x5973fb=0x34,b=0x31,color='#ffffff'):0xe220==this['kindPiece']?(_0x5973fb=0x63,b=0x2,color='#ffffff'):0xeee0==this['kindPiece']?(_0x5973fb=0x34,b=0x30,color='#ffffff'):!0x0==this['horizontal']?(_0x5973fb=-0x14,b=0x0):!0x0==this['vertical']&&(_0x5973fb=0x0,b=-0x1a)),this['isClearing']&&(this['horizontal']&&(_0x5973fb=-0x14,b=0x0),this['vertical']&&(_0x5973fb=0x0,b=-0x1a)),0x0==this['alphaFade']&&(this['alphaFade']=0x1);
if(this['______displayScoreEarnedLoc']&&0x0<this['______displayScoreEarnedLoc']['length']){
var _0x45c280=this['canvasContext'];
_0x45c280['save']();
for(var _0x2c13cb=0x0;
_0x2c13cb<this['______displayScoreEarnedLoc']['length'];
_0x2c13cb++){
var _0x3ff73b=this['______displayScoreEarnedLoc'][_0x2c13cb];
if(_0x3ff73b['pos']){
var _0x180125=this['board']['pos']['x']+this['board']['boardWidth']/0x2-0xc8+(0x58*_0x3ff73b['pos']['x']*this['board']['blockRadius']+_0x5973fb)-this['boardBlocks'][_0x3ff73b['pos']['y']]['length']/0x2*this['board']['blockRectangleWidth']+this['board']['blockRectangleWidth']/0x2-0x3,_0x5a2a8d=this['board']['pos']['y']+(_0x3ff73b['pos']['y']*this['board']['blockRectangleHeight']+b)-_0x3ff73b['pos']['y']*this['board']['blockHeight']+this['board']['blockRectangleHeight']/0x2-0x2,_0x15ce30=parseInt(_0x3ff73b['amount']);
_0x45c280['font']='44px\x20'+this['fontStyle'],_0x45c280['fillStyle']='rgba(61,69,87,'+this['alphaFade']+')',_0x45c280['textAlign']='center',_0x45c280['textBaseline']='alphabetic',_0x45c280['fillText']('+'+_0x15ce30,_0x180125-0.5,_0x5a2a8d),_0x45c280['font']='44px\x20'+this['fontStyle'],_0x45c280['fillStyle']='rgba('+this['redcolor']+','+this['greencolor']+','+this['bluecolor']+','+this['alphaFade']+')',_0x45c280['textAlign']='center',_0x45c280['textBaseline']='alphabetic',_0x45c280['fillText']('+'+_0x15ce30,_0x180125+0.5,_0x5a2a8d+0.5),_0x3ff73b['___displayTime']?_0x17bf2e['delta']()-_0x3ff73b['___displayTime']>=this['scoring']['timeScoreDisplay']?(this['cleaning']=!0x1,delete _0x3ff73b['pos'],this['vertical']=!0x0==this['isClearing']?this['horizontal']=!0x0:this['horizontal']=!0x1):_0x17bf2e['delta']()-_0x3ff73b['___displayTime']>=this['scoring']['timeScoreDisplay']-0.4&&this['fadescreenAnim']():_0x3ff73b['___displayTime']=_0x17bf2e['delta']();

}
}_0x45c280['restore']();

}
},'fadescreenAnim':function(){
this['tween']({
'alphaFade':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.coin')['requires']('impact.entity')['defines'](function(){
EntityCoin=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'zIndex':0x1,'opacity':0x1,'coinSize':0x23,'maxSlideDistance':0x32,'timeCoinStartToDisappear':0x2,'timeCoinDisappearAfter':1.5,'minTransparency':0.15,'blinkDuration':0.4,'size':{
'x':0x4f,'y':0x4f
},'animSheet':new ig['AnimationSheet']('media/graphics/sprites/coin.png',0x4f,0x4f),'init':function(_0x59bbb8,_0x206b46,_0x1c1b9f){
this['parent'](_0x59bbb8,_0x206b46,_0x1c1b9f),this['addAnim']('idle',0x1,[0x0]),_0x59bbb8=0x1,_0x206b46=this['coinSize']>this['animSheet']['width']?this['coinSize']:this['animSheet']['width'],_0x206b46=Math['abs'](this['animSheet']['width']-this['coinSize'])/_0x206b46,_0x59bbb8=this['coinSize']>this['animSheet']['width']?_0x59bbb8+_0x206b46:_0x59bbb8-_0x206b46,this['setScale'](_0x59bbb8,_0x59bbb8),this['timer']=new ig['Timer'](),this['tweenRandom']();

},'clicked':function(){
this['tweenToUpperLeft']();

},'update':function(){
this['parent']();
var _0x369cf9=this['timer'];
_0x369cf9['delta']()>this['timeCoinStartToDisappear']+this['timeCoinDisappearAfter']?this['tweenToUpperLeft']():_0x369cf9['delta']()>this['timeCoinStartToDisappear']&&(this['isBlinking']?_0x369cf9['delta']()-this['isBlinking']>=this['blinkDuration']?(this['currentAnim']['alpha']=0x1,delete this['isBlinking']):_0x369cf9['delta']()-this['isBlinking']<this['blinkDuration']/0x2&&this['minTransparency']<this['opacity']?this['opacity']-=0.1:_0x369cf9['delta']()-this['isBlinking']>=this['blinkDuration']/0x2&&0x1>=this['opacity']&&(this['opacity']+=0.1):(this['opacity']=0x1,this['isBlinking']=_0x369cf9['delta']())),this['currentAnim']['alpha']=this['opacity'];

},'tweenRandom':function(){
var _0x2ce0ae=parseInt(0x2*Math['random']()),_0x140878=Math['random']()*this['maxSlideDistance'],_0x357170=Math['random']()*this['maxSlideDistance'],_0x1bc3b2=this['pos']['x'],_0x486e60=this['pos']['y'];
0x0===_0x2ce0ae?_0x1bc3b2+=_0x140878:_0x1bc3b2-=_0x140878,0x0===_0x2ce0ae?_0x486e60+=_0x357170:_0x486e60-=_0x357170,this['tween']({
'pos':{
'x':_0x1bc3b2,'y':_0x486e60
}
},0.3,{
'onComplete':function(){

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']();

},'tweenToUpperLeft':function(){
this['____isTweening']||(this['opacity']=0x1,this['____isTweening']=!0x0,ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['coin']),ig['game']['mainMenu']['mainGame']['accumulateCoins'](),this['tween']({
'pos':{
'x':0x0,'y':0x0
}
},0.3,{
'onComplete':function(){
this['kill']();

}['bind'](this),'easing':ig['Tween']['Easing']['Cubic']['EaseInOut'],'delay':0x0
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.hand-pointer')['requires']('impact.entity')['defines'](function(){
EntityHandPointer=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'zIndex':0x1,'opacity':0x1,'size':{
'x':0x4f,'y':0x5d
},'animSheet':new ig['AnimationSheet']('media/graphics/sprites/hand-pointer.png',0x4f,0x5d),'init':function(_0x2fe05e,_0x5395e2,_0x38cdf2){
this['parent'](_0x2fe05e,_0x5395e2,_0x38cdf2),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent'](),this['currentAnim']['alpha']=this['opacity'];

},'show':function(){
this['opacity']=0x1;

},'hide':function(){
this['opacity']=0x0;

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.menu')['requires']('impact.image','game.entities.menu')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenu','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.splash-loader','plugins.tween','plugins.scale','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fake-storage','plugins.io.keyboard','plugins.async','plugins.fullscreen','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.entities.panels.pause','game.entities.panels.score','game.entities.buttons.button-settings','game.entities.buttons.button-home','game.entities.buttons.button-play','game.entities.buttons.button-continue','game.entities.buttons.button-replay','game.entities.buttons.button-select','game.entities.buttons.button-pause','game.entities.menu','game.entities.main-game','game.entities.ingame.coin','game.entities.ingame.hand-pointer','game.levels.menu')['defines'](function(){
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
'io':null,'paused':![],'menu':![],'poppause':![],'maingame':![],'replaying':![],'musicPos':0x320,'musicVol':0x1,'soundPos':0x320,'soundVol':0x1,'storage':new ig['Storage'](),'init':function(){
this['setupMarketJsGameCenter'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),!this['io']['_supportsLocalStorage']()&&(console['log']('Using\x20fake\x20storage'),this['storage']=new ig['Storage'](),this['storage']['set']('mjs-game-jewels-blocks-v1.0-sound-pos',this['soundPos']),this['storage']['set']('mjs-game-jewels-blocks-v1.0-music-pos',this['musicPos']),this['storage']['set']('mjs-game-jewels-blocks-v1.0-sound-pos',this['soundVol']),this['storage']['set']('mjs-game-jewels-blocks-v1.0-music-vol',this['musicVol'])),this['soundPos']=this['storage']['get']('mjs-game-jewels-blocks-v1.0-sound-pos')!==null?this['storage']['get']('mjs-game-jewels-blocks-v1.0-sound-pos'):this['soundPos'],this['musicPos']=this['storage']['get']('mjs-game-jewels-blocks-v1.0-music-pos')!==null?this['storage']['get']('mjs-game-jewels-blocks-v1.0-music-pos'):this['musicPos'],this['soundVol']=this['storage']['get']('mjs-game-jewels-blocks-v1.0-sound-vol')!==null?this['storage']['get']('mjs-game-jewels-blocks-v1.0-sound-vol'):this['soundVol'],this['musicVol']=this['storage']['get']('mjs-game-jewels-blocks-v1.0-music-vol')!==null?this['storage']['get']('mjs-game-jewels-blocks-v1.0-music-vol'):this['musicVol'],this['finalize'](),this['initializeUserSettings']();

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x84ce2a=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x84ce2a,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x84ce2a);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x531e8d){
console['log'](_0x531e8d);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelMenu]):this['director']=new ig['Director'](this,[LevelOpening,LevelMenu]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x155217){
console['log'](_0x155217),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
ig['soundHandler']['bgmPlayer']['volume'](this['musicVol']),ig['soundHandler']['sfxPlayer']['volume'](this['soundVol']);

},'fpsCount':function(){
!this['fpsTimer']&&(this['fpsTimer']=new ig['Timer'](0x1)),this['fpsTimer']&&this['fpsTimer']['delta']()<0x0?this['fpsCounter']!=null?this['fpsCounter']++:this['fpsCounter']=0x0:(ig['game']['fps']=this['fpsCounter'],this['fpsCounter']=0x0,this['fpsTimer']['reset']());

},'endGame':function(){
console['log']('End\x20game'),ig['soundHandler']['bgmPlayer']['stop'](),ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...'),this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'splashClick':function(){
var _0x589a47=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x589a47),ig['apiHandler']['run']('MJSFooter'),ig['apiHandler']['run']('MJSHeader'),ig['game']['start']();

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x1ac6e9){
for(i=0x0;
i<_0x1ac6e9['length'];
i++){
if($('#'+_0x1ac6e9[i]))$('#'+_0x1ac6e9[i])['show']();
if(document['getElementById'](_0x1ac6e9[i]))document['getElementById'](_0x1ac6e9[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x52574f){
for(i=0x0;
i<_0x52574f['length'];
i++){
if($('#'+_0x52574f[i]))$('#'+_0x52574f[i])['hide']();
if(document['getElementById'](_0x52574f[i]))document['getElementById'](_0x52574f[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?this['updateWhilePaused']():(this['parent'](),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x58710c=0x0;
_0x58710c<this['entities']['length'];
_0x58710c++){
this['entities'][_0x58710c]['ignorePause']&&this['entities'][_0x58710c]['update']();

}
},'draw':function(){
this['parent'](),this['dctf']();

},'dctf':function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x5ca9d8,_0x4d7081,_0xe4915f){
var _0x216e0f=_0x5ca9d8['canvas'];
_0x5ca9d8['clearRect'](0x0,0x0,_0x4d7081,_0xe4915f),_0x216e0f['style']['display']='none',_0x216e0f['offsetHeight'],_0x216e0f['style']['display']='inherit';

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
},'debugCL':function(_0x3a4f8b){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x3a4f8b)):(this['debug']['length']<0x32?this['debug']['push'](_0x3a4f8b):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x3a4f8b)),this['debugLine']++),console['log'](_0x3a4f8b);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'initializeUserSettings':function(){
ig['soundHandler']['unmuteSFX'](!![]),ig['game']['io']['storage']['get']('blocks-sound')?ig['soundHandler']['muteAll'](!![]):ig['soundHandler']['unmuteAll'](!![]);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1be001=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x1be001,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x1be001,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
