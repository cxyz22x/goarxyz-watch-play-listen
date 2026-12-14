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
'play':'PLAY','question':'Question\x20','moregames':'MORE\x20GAMES'
},'Results':{
'win':'YOU\x20WIN','gameover':'GAME\x20OVER','result':'Result','best':'Best'
}
},_Question={
0x1:{
'question':'These\x20insects\x20were\x20originally\x20called\x20\x22Flutterby\x22','textAnswer':{
0x1:'Butterfly',0x2:'Moths',0x3:'Worms',0x4:'Roaches'
}
},0x2:{
'question':'It\x20is\x20known\x20to\x20be\x20the\x20best-selling\x20nonfiction\x20book.','textAnswer':{
0x1:'The\x20Bible',0x2:'Hannibal\x20Rising',0x3:'Harry\x20Potter',0x4:'Twilight'
}
},0x3:{
'question':'On\x20a\x20keyboard,\x20which\x20vowel\x20is\x20not\x20on\x20the\x20first\x20row\x20of\x20letters?','textAnswer':{
0x1:'A',0x2:'O',0x3:'I',0x4:'U'
}
},0x4:{
'question':'It\x20is\x20the\x20most\x20popular\x20non-alcoholic\x20drink\x20in\x20the\x20world.','textAnswer':{
0x1:'Coffee',0x2:'Juice',0x3:'Tea',0x4:'Water'
}
},0x5:{
'question':'How\x20many\x20stars\x20are\x20on\x20the\x20European\x20Union\x20flag?','textAnswer':{
0x1:'12',0x2:'9',0x3:'11',0x4:'15'
}
},0x6:{
'question':'It\x20is\x20another\x20word\x20for\x20\x22Dictionary\x22.','textAnswer':{
0x1:'Lexicon',0x2:'Book',0x3:'Bibliography',0x4:'Thesaurus'
}
},0x7:{
'question':'Which\x20chess\x20piece\x20can\x20only\x20move\x20diagonally?','textAnswer':{
0x1:'Bishop',0x2:'Rook',0x3:'Queen',0x4:'Horse'
}
},0x8:{
'question':'Shylock\x20is\x20a\x20character\x20from\x20among\x20which\x20of\x20Shakespeare\x27s\x20books?','textAnswer':{
0x1:'The\x20Merchant\x20of\x20Venice',0x2:'King\x20Lear',0x3:'Romeo\x20and\x20Juliet',0x4:'Macbeth'
}
},0x9:{
'question':'What\x20is\x20sushi\x20usually\x20wrapped\x20in?','textAnswer':{
0x1:'Edible\x20seaweed',0x2:'Dried\x20kelp',0x3:'Gelatin',0x4:'Edible\x20paper'
}
},0xa:{
'question':'Which\x20of\x20the\x20following\x20is\x20not\x20an\x20apple\x20variant?','textAnswer':{
0x1:'Plantain',0x2:'May\x20Queen',0x3:'Fuji\x20Apple',0x4:'Red\x20Delicious'
}
},0xb:{
'question':'In\x20Greek\x20mythology,\x20what\x20is\x20the\x20name\x20of\x20the\x20monster\x20with\x20a\x20head\x20full\x20of\x20snakes?','textAnswer':{
0x1:'Medusa',0x2:'Minotaur',0x3:'Cerberus',0x4:'Hydra'
}
},0xc:{
'question':'A\x20group\x20of\x20crows\x20is\x20called\x20a(n)?','textAnswer':{
0x1:'Murder',0x2:'Unkindness',0x3:'Pack',0x4:'Flock'
}
},0xd:{
'question':'A\x20violin\x20is\x20made\x20up\x20of\x20how\x20many\x20pieces\x20of\x20wood?','textAnswer':{
0x1:'70',0x2:'20',0x3:'10',0x4:'36'
}
},0xe:{
'question':'It\x20is\x20a\x20planet\x20considered\x20to\x20be\x20a\x20‘gas\x20giant.’','textAnswer':{
0x1:'Uranus',0x2:'Pluto',0x3:'Earth',0x4:'Mars'
}
},0xf:{
'question':'Botanically,\x20which\x20of\x20the\x20following\x20is\x20not\x20a\x20berry?','textAnswer':{
0x1:'Strawberry',0x2:'Lingonberry',0x3:'Blueberry',0x4:'Banana'
}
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
'Version':'1.0.0','Build':'7','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0xf400b4=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x7b70a=_0xf400b4['MobileAdInGamePreroll'],_0x22f3ed=_0x7b70a+_0xf400b4['MobileAdInGamePreroll2'],_0xf400b4=_0x22f3ed+_0xf400b4['MobileAdInGamePreroll3'],_0x58cbf0=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x58cbf0),_0x58cbf0<=_0x7b70a?this['selectedOverlayName']='MobileAdInGamePreroll':_0x58cbf0<=_0x22f3ed?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x58cbf0<=_0xf400b4&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x25d0d1){
var _0xacfd44=_0x25d0d1,_0x308840=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0xacfd44+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0xacfd44--,0x0>_0xacfd44&&(clearInterval(_0x308840),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x49bb4a=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x31d5d0=_0x49bb4a['MobileAdInGameHeader'],_0x53de0d=_0x31d5d0+_0x49bb4a['MobileAdInGameHeader2'],_0x49bb4a=_0x53de0d+_0x49bb4a['MobileAdInGameHeader3'],_0x24c9d2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x24c9d2),_0x24c9d2<=_0x31d5d0?this['selectedOverlayName']='MobileAdInGameHeader':_0x24c9d2<=_0x53de0d?this['selectedOverlayName']='MobileAdInGameHeader2':_0x24c9d2<=_0x49bb4a&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x250d65){
var _0x4e31f7=setInterval(function(){
_0x250d65--,0x0>_0x250d65&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x4e31f7));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x19b9c7=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x183aba=_0x19b9c7['MobileAdInGameFooter'],_0x32e1ed=_0x183aba+_0x19b9c7['MobileAdInGameFooter2'],_0x19b9c7=_0x32e1ed+_0x19b9c7['MobileAdInGameFooter3'],_0xdec5b8=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xdec5b8),_0xdec5b8<=_0x183aba?this['selectedOverlayName']='MobileAdInGameFooter':_0xdec5b8<=_0x32e1ed?this['selectedOverlayName']='MobileAdInGameFooter2':_0xdec5b8<=_0x19b9c7&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1706d1){
var _0x295529=setInterval(function(){
_0x1706d1--,0x0>_0x1706d1&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x295529));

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
var _0x54b41e=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x189f5c=_0x54b41e['MobileAdInGameEnd'],_0x254694=_0x189f5c+_0x54b41e['MobileAdInGameEnd2'],_0x54b41e=_0x254694+_0x54b41e['MobileAdInGameEnd3'],_0x1fbdb5=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1fbdb5),_0x1fbdb5<=_0x189f5c?this['selectedOverlayName']='MobileAdInGameEnd':_0x1fbdb5<=_0x254694?this['selectedOverlayName']='MobileAdInGameEnd2':_0x1fbdb5<=_0x54b41e&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3360f7){
var _0x4e752a=_0x3360f7,_0x521e91=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4e752a+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x4e752a--,0x0>_0x4e752a&&(clearInterval(_0x521e91),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x12ecaa,_0x7f154b){
var _0x439e1a=(function(){
var _0x11eb65=!![];
return function(_0x47da25,_0x2ebecb){
var _0x26ebc9=_0x11eb65?function(){
if(_0x2ebecb){
var _0x1456c8=_0x2ebecb['apply'](_0x47da25,arguments);
return _0x2ebecb=null,_0x1456c8;

}
}:function(){

};
return _0x11eb65=![],_0x26ebc9;

};

}()),_0x1b029e=_0x439e1a(this,function(){
var _0x4a6753=function(){
var _0x62a80e;
try{
_0x62a80e=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x569462){
_0x62a80e=window;

}return _0x62a80e;

},_0x187764=_0x4a6753(),_0x598ec9=_0x187764['console']=_0x187764['console']||{

},_0x27f9fe=['log','warn','info','error','exception','table','trace'];
for(var _0x3b2244=0x0;
_0x3b2244<_0x27f9fe['length'];
_0x3b2244++){
var _0x36f0ca=_0x439e1a['constructor']['prototype']['bind'](_0x439e1a),_0x53daaa=_0x27f9fe[_0x3b2244],_0x40e412=_0x598ec9[_0x53daaa]||_0x36f0ca;
_0x36f0ca['__proto__']=_0x439e1a['bind'](_0x439e1a),_0x36f0ca['toString']=_0x40e412['toString']['bind'](_0x40e412),_0x598ec9[_0x53daaa]=_0x36f0ca;

}
});
_0x1b029e(),'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x12ecaa['document']?_0x7f154b(_0x12ecaa,!0x0):function(_0x21e4e6){
if(!_0x21e4e6['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x7f154b(_0x21e4e6);

}:_0x7f154b(_0x12ecaa);

}('undefined'!=typeof window?window:this,function(_0x4fe6e1,_0x5b91c0){
function _0x3d41ba(_0xafb3cf,_0x218358){
_0x218358=_0x218358||_0x3e8d0d;
var _0x11e70a=_0x218358['createElement']('script');
_0x11e70a['text']=_0xafb3cf,_0x218358['head']['appendChild'](_0x11e70a)['parentNode']['removeChild'](_0x11e70a);

}function _0x2d615d(_0x5dd4c9){
var _0x2f111d=!!_0x5dd4c9&&'length'in _0x5dd4c9&&_0x5dd4c9['length'],_0x4fe047=_0x34dd7b['type'](_0x5dd4c9);
return'function'!==_0x4fe047&&!_0x34dd7b['isWindow'](_0x5dd4c9)&&('array'===_0x4fe047||0x0===_0x2f111d||'number'==typeof _0x2f111d&&0x0<_0x2f111d&&_0x2f111d-0x1 in _0x5dd4c9);

}function _0x416915(_0x4da774,_0x7c3044){
return _0x4da774['nodeName']&&_0x4da774['nodeName']['toLowerCase']()===_0x7c3044['toLowerCase']();

}function _0x4a20b7(_0x14a1fa,_0x309b38,_0x294d4c){
return _0x34dd7b['isFunction'](_0x309b38)?_0x34dd7b['grep'](_0x14a1fa,function(_0x278548,_0x17026b){
return!!_0x309b38['call'](_0x278548,_0x17026b,_0x278548)!==_0x294d4c;

}):_0x309b38['nodeType']?_0x34dd7b['grep'](_0x14a1fa,function(_0x5a8b42){
return _0x5a8b42===_0x309b38!==_0x294d4c;

}):'string'!=typeof _0x309b38?_0x34dd7b['grep'](_0x14a1fa,function(_0x629c8a){
return-0x1<_0x2e885b['call'](_0x309b38,_0x629c8a)!==_0x294d4c;

}):_0x24e424['test'](_0x309b38)?_0x34dd7b['filter'](_0x309b38,_0x14a1fa,_0x294d4c):(_0x309b38=_0x34dd7b['filter'](_0x309b38,_0x14a1fa),_0x34dd7b['grep'](_0x14a1fa,function(_0x2a69b0){
return-0x1<_0x2e885b['call'](_0x309b38,_0x2a69b0)!==_0x294d4c&&0x1===_0x2a69b0['nodeType'];

}));

}function _0xdbdf5a(_0x37e570,_0x15fae3){
for(;
(_0x37e570=_0x37e570[_0x15fae3])&&0x1!==_0x37e570['nodeType'];
);
return _0x37e570;

}function _0x5c4ebe(_0x41c09e){
return _0x41c09e;

}function _0x5c73af(_0x487fcb){
throw _0x487fcb;

}function _0x5d5e52(_0x298af3,_0x3db6af,_0x164f09,_0x4ab7ce){
var _0x2b0c2f;
try{
_0x298af3&&_0x34dd7b['isFunction'](_0x2b0c2f=_0x298af3['promise'])?_0x2b0c2f['call'](_0x298af3)['done'](_0x3db6af)['fail'](_0x164f09):_0x298af3&&_0x34dd7b['isFunction'](_0x2b0c2f=_0x298af3['then'])?_0x2b0c2f['call'](_0x298af3,_0x3db6af,_0x164f09):_0x3db6af['apply'](void 0x0,[_0x298af3]['slice'](_0x4ab7ce));

}catch(_0x448b5b){
_0x164f09['apply'](void 0x0,[_0x448b5b]);

}
}function _0x4d504b(){
_0x3e8d0d['removeEventListener']('DOMContentLoaded',_0x4d504b),_0x4fe6e1['removeEventListener']('load',_0x4d504b),_0x34dd7b['ready']();

}function _0x45971b(){
this['expando']=_0x34dd7b['expando']+_0x45971b['uid']++;

}function _0x4b0bb9(_0x2c998a,_0x23850a,_0x420892){
var _0x26f20a;
if(void 0x0===_0x420892&&0x1===_0x2c998a['nodeType']){
if(_0x26f20a='data-'+_0x23850a['replace'](_0x14faee,'-$&')['toLowerCase'](),_0x420892=_0x2c998a['getAttribute'](_0x26f20a),'string'==typeof _0x420892){
try{
_0x420892='true'===_0x420892||'false'!==_0x420892&&('null'===_0x420892?null:_0x420892===+_0x420892+''?+_0x420892:_0x26e166['test'](_0x420892)?JSON['parse'](_0x420892):_0x420892);

}catch(_0x3b79ee){

}_0x2af0c9['set'](_0x2c998a,_0x23850a,_0x420892);

}else _0x420892=void 0x0;

}return _0x420892;

}function _0x477e37(_0x411ed6,_0x209b4b,_0x2d913b,_0x16be5c){
var _0xf51a9b,_0x1c682f=0x1,_0x2695ff=0x14,_0x2fabd6=_0x16be5c?function(){
return _0x16be5c['cur']();

}:function(){
return _0x34dd7b['css'](_0x411ed6,_0x209b4b,'');

},_0x2b7d2a=_0x2fabd6(),_0x4a525c=_0x2d913b&&_0x2d913b[0x3]||(_0x34dd7b['cssNumber'][_0x209b4b]?'':'px'),_0xb50904=(_0x34dd7b['cssNumber'][_0x209b4b]||'px'!==_0x4a525c&&+_0x2b7d2a)&&_0x186b0e['exec'](_0x34dd7b['css'](_0x411ed6,_0x209b4b));
if(_0xb50904&&_0xb50904[0x3]!==_0x4a525c){
_0x4a525c=_0x4a525c||_0xb50904[0x3],_0x2d913b=_0x2d913b||[],_0xb50904=+_0x2b7d2a||0x1;
do _0x1c682f=_0x1c682f||'.5',_0xb50904/=_0x1c682f,_0x34dd7b['style'](_0x411ed6,_0x209b4b,_0xb50904+_0x4a525c);
while(_0x1c682f!==(_0x1c682f=_0x2fabd6()/_0x2b7d2a)&&0x1!==_0x1c682f&&--_0x2695ff);

}return _0x2d913b&&(_0xb50904=+_0xb50904||+_0x2b7d2a||0x0,_0xf51a9b=_0x2d913b[0x1]?_0xb50904+(_0x2d913b[0x1]+0x1)*_0x2d913b[0x2]:+_0x2d913b[0x2],_0x16be5c&&(_0x16be5c['unit']=_0x4a525c,_0x16be5c['start']=_0xb50904,_0x16be5c['end']=_0xf51a9b)),_0xf51a9b;

}function _0x54cc05(_0x4910df,_0x16ea73){
for(var _0x26acda,_0x33784f,_0x4b1761=[],_0x396abe=0x0,_0x1a859f=_0x4910df['length'];
_0x396abe<_0x1a859f;
_0x396abe++)if(_0x33784f=_0x4910df[_0x396abe],_0x33784f['style']){
if(_0x26acda=_0x33784f['style']['display'],_0x16ea73){
if('none'===_0x26acda&&(_0x4b1761[_0x396abe]=_0x307394['get'](_0x33784f,'display')||null,_0x4b1761[_0x396abe]||(_0x33784f['style']['display']='')),''===_0x33784f['style']['display']&&_0xb412af(_0x33784f)){
_0x26acda=_0x4b1761;
var _0x5c921b=_0x396abe,_0x228e49,_0x122c3a=void 0x0;
_0x228e49=_0x33784f['ownerDocument'];
var _0x51f368=_0x33784f['nodeName'];
_0x228e49=(_0x33784f=_0x515f91[_0x51f368])?_0x33784f:(_0x122c3a=_0x228e49['body']['appendChild'](_0x228e49['createElement'](_0x51f368)),_0x33784f=_0x34dd7b['css'](_0x122c3a,'display'),_0x122c3a['parentNode']['removeChild'](_0x122c3a),'none'===_0x33784f&&(_0x33784f='block'),_0x515f91[_0x51f368]=_0x33784f,_0x33784f),_0x26acda[_0x5c921b]=_0x228e49;

}
}else'none'!==_0x26acda&&(_0x4b1761[_0x396abe]='none',_0x307394['set'](_0x33784f,'display',_0x26acda));

}for(_0x396abe=0x0;
_0x396abe<_0x1a859f;
_0x396abe++)null!=_0x4b1761[_0x396abe]&&(_0x4910df[_0x396abe]['style']['display']=_0x4b1761[_0x396abe]);
return _0x4910df;

}function _0x578b92(_0x1d5eec,_0x368d33){
var _0x3e6108;
return _0x3e6108='undefined'!=typeof _0x1d5eec['getElementsByTagName']?_0x1d5eec['getElementsByTagName'](_0x368d33||'*'):'undefined'!=typeof _0x1d5eec['querySelectorAll']?_0x1d5eec['querySelectorAll'](_0x368d33||'*'):[],void 0x0===_0x368d33||_0x368d33&&_0x416915(_0x1d5eec,_0x368d33)?_0x34dd7b['merge']([_0x1d5eec],_0x3e6108):_0x3e6108;

}function _0x5bb3bc(_0x160e93,_0x3ffe04){
for(var _0xddd12f=0x0,_0x3024a7=_0x160e93['length'];
_0xddd12f<_0x3024a7;
_0xddd12f++)_0x307394['set'](_0x160e93[_0xddd12f],'globalEval',!_0x3ffe04||_0x307394['get'](_0x3ffe04[_0xddd12f],'globalEval'));

}function _0x3e8485(_0x4fb0f5,_0x4526ff,_0x4b9880,_0x61618,_0x4d7130){
for(var _0x11f75e,_0x1db975,_0x5bd92f,_0xdba21d,_0x3fb23a=_0x4526ff['createDocumentFragment'](),_0x557cb4=[],_0x2a4a52=0x0,_0x4c12eb=_0x4fb0f5['length'];
_0x2a4a52<_0x4c12eb;
_0x2a4a52++)if(_0x11f75e=_0x4fb0f5[_0x2a4a52],_0x11f75e||0x0===_0x11f75e){
if('object'===_0x34dd7b['type'](_0x11f75e))_0x34dd7b['merge'](_0x557cb4,_0x11f75e['nodeType']?[_0x11f75e]:_0x11f75e);
else{
if(_0x152bff['test'](_0x11f75e)){
_0x1db975=_0x1db975||_0x3fb23a['appendChild'](_0x4526ff['createElement']('div')),_0x5bd92f=(_0x184de9['exec'](_0x11f75e)||['',''])[0x1]['toLowerCase'](),_0x5bd92f=_0x596523[_0x5bd92f]||_0x596523['_default'],_0x1db975['innerHTML']=_0x5bd92f[0x1]+_0x34dd7b['htmlPrefilter'](_0x11f75e)+_0x5bd92f[0x2];
for(_0x5bd92f=_0x5bd92f[0x0];
_0x5bd92f--;
)_0x1db975=_0x1db975['lastChild'];
_0x34dd7b['merge'](_0x557cb4,_0x1db975['childNodes']),_0x1db975=_0x3fb23a['firstChild'],_0x1db975['textContent']='';

}else _0x557cb4['push'](_0x4526ff['createTextNode'](_0x11f75e));

}
}_0x3fb23a['textContent']='';
for(_0x2a4a52=0x0;
_0x11f75e=_0x557cb4[_0x2a4a52++];
)if(_0x61618&&-0x1<_0x34dd7b['inArray'](_0x11f75e,_0x61618))_0x4d7130&&_0x4d7130['push'](_0x11f75e);
else{
if(_0xdba21d=_0x34dd7b['contains'](_0x11f75e['ownerDocument'],_0x11f75e),_0x1db975=_0x578b92(_0x3fb23a['appendChild'](_0x11f75e),'script'),_0xdba21d&&_0x5bb3bc(_0x1db975),_0x4b9880){
for(_0x5bd92f=0x0;
_0x11f75e=_0x1db975[_0x5bd92f++];
)_0x30447e['test'](_0x11f75e['type']||'')&&_0x4b9880['push'](_0x11f75e);

}
}return _0x3fb23a;

}function _0xb7f5b7(){
return!0x0;

}function _0x42d08a(){
return!0x1;

}function _0x1fab46(){
try{
return _0x3e8d0d['activeElement'];

}catch(_0x2068ae){

}
}function _0xb72139(_0x3169c7,_0x38434a,_0x5c9c38,_0x4b82be,_0x193af5,_0xd5cc12){
var _0x20b2d6,_0x2a445d;
if('object'==typeof _0x38434a){
'string'!=typeof _0x5c9c38&&(_0x4b82be=_0x4b82be||_0x5c9c38,_0x5c9c38=void 0x0);
for(_0x2a445d in _0x38434a)_0xb72139(_0x3169c7,_0x2a445d,_0x5c9c38,_0x4b82be,_0x38434a[_0x2a445d],_0xd5cc12);
return _0x3169c7;

}if(null==_0x4b82be&&null==_0x193af5?(_0x193af5=_0x5c9c38,_0x4b82be=_0x5c9c38=void 0x0):null==_0x193af5&&('string'==typeof _0x5c9c38?(_0x193af5=_0x4b82be,_0x4b82be=void 0x0):(_0x193af5=_0x4b82be,_0x4b82be=_0x5c9c38,_0x5c9c38=void 0x0)),!0x1===_0x193af5)_0x193af5=_0x42d08a;
else{
if(!_0x193af5)return _0x3169c7;

}return 0x1===_0xd5cc12&&(_0x20b2d6=_0x193af5,_0x193af5=function(_0x331eee){
return _0x34dd7b()['off'](_0x331eee),_0x20b2d6['apply'](this,arguments);

},_0x193af5['guid']=_0x20b2d6['guid']||(_0x20b2d6['guid']=_0x34dd7b['guid']++)),_0x3169c7['each'](function(){
_0x34dd7b['event']['add'](this,_0x38434a,_0x193af5,_0x4b82be,_0x5c9c38);

});

}function _0x3eaf01(_0x27a46b,_0x25cccb){
return _0x416915(_0x27a46b,'table')&&_0x416915(0xb!==_0x25cccb['nodeType']?_0x25cccb:_0x25cccb['firstChild'],'tr')?_0x34dd7b('>tbody',_0x27a46b)[0x0]||_0x27a46b:_0x27a46b;

}function _0x5e85bc(_0x59bcfc){
return _0x59bcfc['type']=(null!==_0x59bcfc['getAttribute']('type'))+'/'+_0x59bcfc['type'],_0x59bcfc;

}function _0x139027(_0x54c2be){
var _0xf7ec92=_0x593d71['exec'](_0x54c2be['type']);
return _0xf7ec92?_0x54c2be['type']=_0xf7ec92[0x1]:_0x54c2be['removeAttribute']('type'),_0x54c2be;

}function _0x3dcf86(_0x3d2493,_0x1ad250){
var _0x28c3e0,_0x1c6f37,_0x2f41ea,_0x5b91ef,_0x58d879,_0x96f971;
if(0x1===_0x1ad250['nodeType']){
if(_0x307394['hasData'](_0x3d2493)&&(_0x28c3e0=_0x307394['access'](_0x3d2493),_0x1c6f37=_0x307394['set'](_0x1ad250,_0x28c3e0),_0x96f971=_0x28c3e0['events']))for(_0x2f41ea in(delete _0x1c6f37['handle'],_0x1c6f37['events']={

},_0x96f971)){
_0x28c3e0=0x0;
for(_0x1c6f37=_0x96f971[_0x2f41ea]['length'];
_0x28c3e0<_0x1c6f37;
_0x28c3e0++)_0x34dd7b['event']['add'](_0x1ad250,_0x2f41ea,_0x96f971[_0x2f41ea][_0x28c3e0]);

}_0x2af0c9['hasData'](_0x3d2493)&&(_0x5b91ef=_0x2af0c9['access'](_0x3d2493),_0x58d879=_0x34dd7b['extend']({

},_0x5b91ef),_0x2af0c9['set'](_0x1ad250,_0x58d879));

}
}function _0x1381a3(_0x29c4d0,_0x59527c,_0x5bd716,_0x4c58c5){
_0x59527c=_0x295f51['apply']([],_0x59527c);
var _0x138211,_0x29bf0e,_0x4c8861,_0x34d1b0,_0x7adeca=0x0,_0x24e829=_0x29c4d0['length'],_0x2f10fe=_0x24e829-0x1,_0x501da2=_0x59527c[0x0],_0x540d6c=_0x34dd7b['isFunction'](_0x501da2);
if(_0x540d6c||0x1<_0x24e829&&'string'==typeof _0x501da2&&!_0x52e202['checkClone']&&_0x45f971['test'](_0x501da2))return _0x29c4d0['each'](function(_0x2afabe){
var _0x1c8454=_0x29c4d0['eq'](_0x2afabe);
_0x540d6c&&(_0x59527c[0x0]=_0x501da2['call'](this,_0x2afabe,_0x1c8454['html']())),_0x1381a3(_0x1c8454,_0x59527c,_0x5bd716,_0x4c58c5);

});
if(_0x24e829&&(_0x138211=_0x3e8485(_0x59527c,_0x29c4d0[0x0]['ownerDocument'],!0x1,_0x29c4d0,_0x4c58c5),_0x29bf0e=_0x138211['firstChild'],0x1===_0x138211['childNodes']['length']&&(_0x138211=_0x29bf0e),_0x29bf0e||_0x4c58c5)){
_0x29bf0e=_0x34dd7b['map'](_0x578b92(_0x138211,'script'),_0x5e85bc);
for(_0x4c8861=_0x29bf0e['length'];
_0x7adeca<_0x24e829;
_0x7adeca++)_0x34d1b0=_0x138211,_0x7adeca!==_0x2f10fe&&(_0x34d1b0=_0x34dd7b['clone'](_0x34d1b0,!0x0,!0x0),_0x4c8861&&_0x34dd7b['merge'](_0x29bf0e,_0x578b92(_0x34d1b0,'script'))),_0x5bd716['call'](_0x29c4d0[_0x7adeca],_0x34d1b0,_0x7adeca);
if(_0x4c8861){
_0x138211=_0x29bf0e[_0x29bf0e['length']-0x1]['ownerDocument'],_0x34dd7b['map'](_0x29bf0e,_0x139027);
for(_0x7adeca=0x0;
_0x7adeca<_0x4c8861;
_0x7adeca++)_0x34d1b0=_0x29bf0e[_0x7adeca],_0x30447e['test'](_0x34d1b0['type']||'')&&!_0x307394['access'](_0x34d1b0,'globalEval')&&_0x34dd7b['contains'](_0x138211,_0x34d1b0)&&(_0x34d1b0['src']?_0x34dd7b['_evalUrl']&&_0x34dd7b['_evalUrl'](_0x34d1b0['src']):_0x3d41ba(_0x34d1b0['textContent']['replace'](_0x18e134,''),_0x138211));

}
}return _0x29c4d0;

}function _0x5487b8(_0x2dd0a8,_0xaf639b,_0x3ae768){
for(var _0x433e00=_0xaf639b?_0x34dd7b['filter'](_0xaf639b,_0x2dd0a8):_0x2dd0a8,_0x508dac=0x0;
null!=(_0xaf639b=_0x433e00[_0x508dac]);
_0x508dac++)_0x3ae768||0x1!==_0xaf639b['nodeType']||_0x34dd7b['cleanData'](_0x578b92(_0xaf639b)),_0xaf639b['parentNode']&&(_0x3ae768&&_0x34dd7b['contains'](_0xaf639b['ownerDocument'],_0xaf639b)&&_0x5bb3bc(_0x578b92(_0xaf639b,'script')),_0xaf639b['parentNode']['removeChild'](_0xaf639b));
return _0x2dd0a8;

}function _0x4095f0(_0x34b916,_0x1716cd,_0x513db3){
var _0x141fda,_0x1abe7f,_0xacc4eb,_0x49077f,_0x40299b=_0x34b916['style'];
return _0x513db3=_0x513db3||_0x4d620f(_0x34b916),_0x513db3&&(_0x49077f=_0x513db3['getPropertyValue'](_0x1716cd)||_0x513db3[_0x1716cd],''!==_0x49077f||_0x34dd7b['contains'](_0x34b916['ownerDocument'],_0x34b916)||(_0x49077f=_0x34dd7b['style'](_0x34b916,_0x1716cd)),!_0x52e202['pixelMarginRight']()&&_0x550183['test'](_0x49077f)&&_0x33ae82['test'](_0x1716cd)&&(_0x141fda=_0x40299b['width'],_0x1abe7f=_0x40299b['minWidth'],_0xacc4eb=_0x40299b['maxWidth'],_0x40299b['minWidth']=_0x40299b['maxWidth']=_0x40299b['width']=_0x49077f,_0x49077f=_0x513db3['width'],_0x40299b['width']=_0x141fda,_0x40299b['minWidth']=_0x1abe7f,_0x40299b['maxWidth']=_0xacc4eb)),void 0x0!==_0x49077f?_0x49077f+'':_0x49077f;

}function _0x42db46(_0x467fd1,_0x58fe5b){
return{
'get':function(){
return _0x467fd1()?void delete this['get']:(this['get']=_0x58fe5b)['apply'](this,arguments);

}
};

}function _0x4ad616(_0x254bf1){
var _0x36a486=_0x34dd7b['cssProps'][_0x254bf1];
if(!_0x36a486){
var _0x36a486=_0x34dd7b['cssProps'],_0x2b0a23;
_0x13e544:if(_0x2b0a23=_0x254bf1,!(_0x2b0a23 in _0x4750cd)){
for(var _0x13bc86=_0x2b0a23[0x0]['toUpperCase']()+_0x2b0a23['slice'](0x1),_0x3ab71f=_0x3325ef['length'];
_0x3ab71f--;
)if(_0x2b0a23=_0x3325ef[_0x3ab71f]+_0x13bc86,_0x2b0a23 in _0x4750cd)break _0x13e544;
_0x2b0a23=void 0x0;

}_0x36a486=_0x36a486[_0x254bf1]=_0x2b0a23||_0x254bf1;

}return _0x36a486;

}function _0x35b3ef(_0x49739a,_0x40350e,_0x1f2e42){
return(_0x49739a=_0x186b0e['exec'](_0x40350e))?Math['max'](0x0,_0x49739a[0x2]-(_0x1f2e42||0x0))+(_0x49739a[0x3]||'px'):_0x40350e;

}function _0x45f2b6(_0x52d338,_0x60f49c,_0x436c84,_0x1bb676,_0x10b637){
var _0x1f4a6b=0x0;
for(_0x60f49c=_0x436c84===(_0x1bb676?'border':'content')?0x4:'width'===_0x60f49c?0x1:0x0;
0x4>_0x60f49c;
_0x60f49c+=0x2)'margin'===_0x436c84&&(_0x1f4a6b+=_0x34dd7b['css'](_0x52d338,_0x436c84+_0x519d48[_0x60f49c],!0x0,_0x10b637)),_0x1bb676?('content'===_0x436c84&&(_0x1f4a6b-=_0x34dd7b['css'](_0x52d338,'padding'+_0x519d48[_0x60f49c],!0x0,_0x10b637)),'margin'!==_0x436c84&&(_0x1f4a6b-=_0x34dd7b['css'](_0x52d338,'border'+_0x519d48[_0x60f49c]+'Width',!0x0,_0x10b637))):(_0x1f4a6b+=_0x34dd7b['css'](_0x52d338,'padding'+_0x519d48[_0x60f49c],!0x0,_0x10b637),'padding'!==_0x436c84&&(_0x1f4a6b+=_0x34dd7b['css'](_0x52d338,'border'+_0x519d48[_0x60f49c]+'Width',!0x0,_0x10b637)));
return _0x1f4a6b;

}function _0x45719c(_0x4e9722,_0x4e160a,_0x4d9878){
var _0x1e7c47,_0x510f07=_0x4d620f(_0x4e9722),_0x54fc28=_0x4095f0(_0x4e9722,_0x4e160a,_0x510f07),_0x24ebf2='border-box'===_0x34dd7b['css'](_0x4e9722,'boxSizing',!0x1,_0x510f07);
return _0x550183['test'](_0x54fc28)?_0x54fc28:(_0x1e7c47=_0x24ebf2&&(_0x52e202['boxSizingReliable']()||_0x54fc28===_0x4e9722['style'][_0x4e160a]),'auto'===_0x54fc28&&(_0x54fc28=_0x4e9722['offset'+_0x4e160a[0x0]['toUpperCase']()+_0x4e160a['slice'](0x1)]),_0x54fc28=parseFloat(_0x54fc28)||0x0,_0x54fc28+_0x45f2b6(_0x4e9722,_0x4e160a,_0x4d9878||(_0x24ebf2?'border':'content'),_0x1e7c47,_0x510f07)+'px');

}function _0x5098b1(_0x4e9122,_0x402f1f,_0x260a7f,_0x242552,_0x58c8ac){
return new _0x5098b1['prototype']['init'](_0x4e9122,_0x402f1f,_0x260a7f,_0x242552,_0x58c8ac);

}function _0x8dda1e(){
_0x3f49eb&&(!0x1===_0x3e8d0d['hidden']&&_0x4fe6e1['requestAnimationFrame']?_0x4fe6e1['requestAnimationFrame'](_0x8dda1e):_0x4fe6e1['setTimeout'](_0x8dda1e,_0x34dd7b['fx']['interval']),_0x34dd7b['fx']['tick']());

}function _0x3d1d15(){
return _0x4fe6e1['setTimeout'](function(){
_0x5c9ce3=void 0x0;

}),_0x5c9ce3=_0x34dd7b['now']();

}function _0x20f484(_0x19841c,_0x56811f){
var _0x479a0b,_0x279d66=0x0,_0x3baaf={
'height':_0x19841c
};
for(_0x56811f=_0x56811f?0x1:0x0;
0x4>_0x279d66;
_0x279d66+=0x2-_0x56811f)_0x479a0b=_0x519d48[_0x279d66],_0x3baaf['margin'+_0x479a0b]=_0x3baaf['padding'+_0x479a0b]=_0x19841c;
return _0x56811f&&(_0x3baaf['opacity']=_0x3baaf['width']=_0x19841c),_0x3baaf;

}function _0x107c5e(_0x2b65e9,_0x18a974,_0x3f386f){
for(var _0x432acf,_0x1ae076=(_0x2f66a0['tweeners'][_0x18a974]||[])['concat'](_0x2f66a0['tweeners']['*']),_0x167b2b=0x0,_0x205222=_0x1ae076['length'];
_0x167b2b<_0x205222;
_0x167b2b++)if(_0x432acf=_0x1ae076[_0x167b2b]['call'](_0x3f386f,_0x18a974,_0x2b65e9))return _0x432acf;

}function _0x2f66a0(_0x24510a,_0x3a433b,_0x11ab99){
var _0x553f83,_0x20146a,_0x41f577=0x0,_0x27d81f=_0x2f66a0['prefilters']['length'],_0x453918=_0x34dd7b['Deferred']()['always'](function(){
delete _0x23737a['elem'];

}),_0x23737a=function(){
if(_0x20146a)return!0x1;
for(var _0x46ba42=_0x5c9ce3||_0x3d1d15(),_0x46ba42=Math['max'](0x0,_0x19ec79['startTime']+_0x19ec79['duration']-_0x46ba42),_0x59001b=0x1-(_0x46ba42/_0x19ec79['duration']||0x0),_0x3be724=0x0,_0x1c1885=_0x19ec79['tweens']['length'];
_0x3be724<_0x1c1885;
_0x3be724++)_0x19ec79['tweens'][_0x3be724]['run'](_0x59001b);
return _0x453918['notifyWith'](_0x24510a,[_0x19ec79,_0x59001b,_0x46ba42]),0x1>_0x59001b&&_0x1c1885?_0x46ba42:(_0x1c1885||_0x453918['notifyWith'](_0x24510a,[_0x19ec79,0x1,0x0]),_0x453918['resolveWith'](_0x24510a,[_0x19ec79]),!0x1);

},_0x19ec79=_0x453918['promise']({
'elem':_0x24510a,'props':_0x34dd7b['extend']({

},_0x3a433b),'opts':_0x34dd7b['extend'](!0x0,{
'specialEasing':{

},'easing':_0x34dd7b['easing']['_default']
},_0x11ab99),'originalProperties':_0x3a433b,'originalOptions':_0x11ab99,'startTime':_0x5c9ce3||_0x3d1d15(),'duration':_0x11ab99['duration'],'tweens':[],'createTween':function(_0xdffa84,_0x48e84b){
var _0x1a5fe0=_0x34dd7b['Tween'](_0x24510a,_0x19ec79['opts'],_0xdffa84,_0x48e84b,_0x19ec79['opts']['specialEasing'][_0xdffa84]||_0x19ec79['opts']['easing']);
return _0x19ec79['tweens']['push'](_0x1a5fe0),_0x1a5fe0;

},'stop':function(_0x2746f3){
var _0x40df05=0x0,_0x2fe8ff=_0x2746f3?_0x19ec79['tweens']['length']:0x0;
if(_0x20146a)return this;
for(_0x20146a=!0x0;
_0x40df05<_0x2fe8ff;
_0x40df05++)_0x19ec79['tweens'][_0x40df05]['run'](0x1);
return _0x2746f3?(_0x453918['notifyWith'](_0x24510a,[_0x19ec79,0x1,0x0]),_0x453918['resolveWith'](_0x24510a,[_0x19ec79,_0x2746f3])):_0x453918['rejectWith'](_0x24510a,[_0x19ec79,_0x2746f3]),this;

}
});
_0x3a433b=_0x19ec79['props'],_0x11ab99=_0x19ec79['opts']['specialEasing'];
var _0x1a8807,_0x17858e,_0x50afdd,_0x4f4ef1;
for(_0x553f83 in _0x3a433b)if(_0x1a8807=_0x34dd7b['camelCase'](_0x553f83),_0x17858e=_0x11ab99[_0x1a8807],_0x50afdd=_0x3a433b[_0x553f83],Array['isArray'](_0x50afdd)&&(_0x17858e=_0x50afdd[0x1],_0x50afdd=_0x3a433b[_0x553f83]=_0x50afdd[0x0]),_0x553f83!==_0x1a8807&&(_0x3a433b[_0x1a8807]=_0x50afdd,delete _0x3a433b[_0x553f83]),_0x4f4ef1=_0x34dd7b['cssHooks'][_0x1a8807],_0x4f4ef1&&'expand'in _0x4f4ef1){
for(_0x553f83 in(_0x50afdd=_0x4f4ef1['expand'](_0x50afdd),delete _0x3a433b[_0x1a8807],_0x50afdd))_0x553f83 in _0x3a433b||(_0x3a433b[_0x553f83]=_0x50afdd[_0x553f83],_0x11ab99[_0x553f83]=_0x17858e);

}else _0x11ab99[_0x1a8807]=_0x17858e;
for(;
_0x41f577<_0x27d81f;
_0x41f577++)if(_0x553f83=_0x2f66a0['prefilters'][_0x41f577]['call'](_0x19ec79,_0x24510a,_0x3a433b,_0x19ec79['opts']))return _0x34dd7b['isFunction'](_0x553f83['stop'])&&(_0x34dd7b['_queueHooks'](_0x19ec79['elem'],_0x19ec79['opts']['queue'])['stop']=_0x34dd7b['proxy'](_0x553f83['stop'],_0x553f83)),_0x553f83;
return _0x34dd7b['map'](_0x3a433b,_0x107c5e,_0x19ec79),_0x34dd7b['isFunction'](_0x19ec79['opts']['start'])&&_0x19ec79['opts']['start']['call'](_0x24510a,_0x19ec79),_0x19ec79['progress'](_0x19ec79['opts']['progress'])['done'](_0x19ec79['opts']['done'],_0x19ec79['opts']['complete'])['fail'](_0x19ec79['opts']['fail'])['always'](_0x19ec79['opts']['always']),_0x34dd7b['fx']['timer'](_0x34dd7b['extend'](_0x23737a,{
'elem':_0x24510a,'anim':_0x19ec79,'queue':_0x19ec79['opts']['queue']
})),_0x19ec79;

}function _0x20a2c3(_0x14ca0f){
return(_0x14ca0f['match'](_0xb06546)||[])['join']('\x20');

}function _0x46ed43(_0x40c798){
return _0x40c798['getAttribute']&&_0x40c798['getAttribute']('class')||'';

}function _0x37245e(_0x249111,_0x270b0f,_0x398e43,_0x423882){
var _0x995654;
if(Array['isArray'](_0x270b0f))_0x34dd7b['each'](_0x270b0f,function(_0x4e62d4,_0x5d95d7){
_0x398e43||_0x5d1057['test'](_0x249111)?_0x423882(_0x249111,_0x5d95d7):_0x37245e(_0x249111+'['+('object'==typeof _0x5d95d7&&null!=_0x5d95d7?_0x4e62d4:'')+']',_0x5d95d7,_0x398e43,_0x423882);

});
else{
if(_0x398e43||'object'!==_0x34dd7b['type'](_0x270b0f))_0x423882(_0x249111,_0x270b0f);
else{
for(_0x995654 in _0x270b0f)_0x37245e(_0x249111+'['+_0x995654+']',_0x270b0f[_0x995654],_0x398e43,_0x423882);

}
}
}function _0x4dd9bd(_0x552b02){
return function(_0x687e5,_0x245cb4){
'string'!=typeof _0x687e5&&(_0x245cb4=_0x687e5,_0x687e5='*');
var _0x2e6365,_0x43e70e=0x0,_0x9c666e=_0x687e5['toLowerCase']()['match'](_0xb06546)||[];
if(_0x34dd7b['isFunction'](_0x245cb4)){
for(;
_0x2e6365=_0x9c666e[_0x43e70e++];
)'+'===_0x2e6365[0x0]?(_0x2e6365=_0x2e6365['slice'](0x1)||'*',(_0x552b02[_0x2e6365]=_0x552b02[_0x2e6365]||[])['unshift'](_0x245cb4)):(_0x552b02[_0x2e6365]=_0x552b02[_0x2e6365]||[])['push'](_0x245cb4);

}
};

}function _0x87c4bf(_0x4baddb,_0x1b356c,_0x55408c,_0x31210c){
function _0xcb0e6(_0x287244){
var _0x4aa751;
return _0x4df8c1[_0x287244]=!0x0,_0x34dd7b['each'](_0x4baddb[_0x287244]||[],function(_0x4fd4ee,_0x2a23d1){
var _0x5af3a2=_0x2a23d1(_0x1b356c,_0x55408c,_0x31210c);
return'string'!=typeof _0x5af3a2||_0x384ec9||_0x4df8c1[_0x5af3a2]?_0x384ec9?!(_0x4aa751=_0x5af3a2):void 0x0:(_0x1b356c['dataTypes']['unshift'](_0x5af3a2),_0xcb0e6(_0x5af3a2),!0x1);

}),_0x4aa751;

}var _0x4df8c1={

},_0x384ec9=_0x4baddb===_0x73b62c;
return _0xcb0e6(_0x1b356c['dataTypes'][0x0])||!_0x4df8c1['*']&&_0xcb0e6('*');

}function _0x43369f(_0x742b79,_0x574573){
var _0x3a929d,_0x4b1035,_0x392046=_0x34dd7b['ajaxSettings']['flatOptions']||{

};
for(_0x3a929d in _0x574573)void 0x0!==_0x574573[_0x3a929d]&&((_0x392046[_0x3a929d]?_0x742b79:_0x4b1035||(_0x4b1035={

}))[_0x3a929d]=_0x574573[_0x3a929d]);
return _0x4b1035&&_0x34dd7b['extend'](!0x0,_0x742b79,_0x4b1035),_0x742b79;

}var _0x3b0125=[],_0x3e8d0d=_0x4fe6e1['document'],_0x2b4ff1=Object['getPrototypeOf'],_0x3a0d60=_0x3b0125['slice'],_0x295f51=_0x3b0125['concat'],_0x413664=_0x3b0125['push'],_0x2e885b=_0x3b0125['indexOf'],_0xa2e4d9={

},_0x43c218=_0xa2e4d9['toString'],_0x47423f=_0xa2e4d9['hasOwnProperty'],_0x45bd30=_0x47423f['toString'],_0x1612d1=_0x45bd30['call'](Object),_0x52e202={

},_0x34dd7b=function(_0x3ec8c1,_0x3ec0c6){
return new _0x34dd7b['fn']['init'](_0x3ec8c1,_0x3ec0c6);

},_0x13a4cd=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x49a36c=/^-ms-/,_0x413e53=/-([a-z])/g,_0x528906=function(_0xc984,_0x56c0e4){
return _0x56c0e4['toUpperCase']();

};
_0x34dd7b['fn']=_0x34dd7b['prototype']={
'jquery':'3.2.1','constructor':_0x34dd7b,'length':0x0,'toArray':function(){
return _0x3a0d60['call'](this);

},'get':function(_0x12a1e8){
return null==_0x12a1e8?_0x3a0d60['call'](this):0x0>_0x12a1e8?this[_0x12a1e8+this['length']]:this[_0x12a1e8];

},'pushStack':function(_0x4a430f){
return _0x4a430f=_0x34dd7b['merge'](this['constructor'](),_0x4a430f),(_0x4a430f['prevObject']=this,_0x4a430f);

},'each':function(_0x83a184){
return _0x34dd7b['each'](this,_0x83a184);

},'map':function(_0x3e004a){
return this['pushStack'](_0x34dd7b['map'](this,function(_0x30f332,_0xfd98c3){
return _0x3e004a['call'](_0x30f332,_0xfd98c3,_0x30f332);

}));

},'slice':function(){
return this['pushStack'](_0x3a0d60['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x3f26fe){
var _0xad4342=this['length'];
return _0x3f26fe=+_0x3f26fe+(0x0>_0x3f26fe?_0xad4342:0x0),this['pushStack'](0x0<=_0x3f26fe&&_0x3f26fe<_0xad4342?[this[_0x3f26fe]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x413664,'sort':_0x3b0125['sort'],'splice':_0x3b0125['splice']
},_0x34dd7b['extend']=_0x34dd7b['fn']['extend']=function(){
var _0x81071,_0x430b5b,_0x3baab3,_0x5a32a0,_0x46b901,_0x370f14,_0x1c90d7=arguments[0x0]||{

},_0x260992=0x1,_0x177315=arguments['length'],_0x47591a=!0x1;
'boolean'==typeof _0x1c90d7&&(_0x47591a=_0x1c90d7,_0x1c90d7=arguments[_0x260992]||{

},_0x260992++),'object'==typeof _0x1c90d7||_0x34dd7b['isFunction'](_0x1c90d7)||(_0x1c90d7={

});
for(_0x260992===_0x177315&&(_0x1c90d7=this,_0x260992--);
_0x260992<_0x177315;
_0x260992++)if(null!=(_0x81071=arguments[_0x260992])){
for(_0x430b5b in _0x81071)_0x3baab3=_0x1c90d7[_0x430b5b],_0x5a32a0=_0x81071[_0x430b5b],_0x1c90d7!==_0x5a32a0&&(_0x47591a&&_0x5a32a0&&(_0x34dd7b['isPlainObject'](_0x5a32a0)||(_0x46b901=Array['isArray'](_0x5a32a0)))?(_0x46b901?(_0x46b901=!0x1,_0x370f14=_0x3baab3&&Array['isArray'](_0x3baab3)?_0x3baab3:[]):_0x370f14=_0x3baab3&&_0x34dd7b['isPlainObject'](_0x3baab3)?_0x3baab3:{

},_0x1c90d7[_0x430b5b]=_0x34dd7b['extend'](_0x47591a,_0x370f14,_0x5a32a0)):void 0x0!==_0x5a32a0&&(_0x1c90d7[_0x430b5b]=_0x5a32a0));

}return _0x1c90d7;

},_0x34dd7b['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x1b08b0){
throw Error(_0x1b08b0);

},'noop':function(){

},'isFunction':function(_0x4a6a35){
return'function'===_0x34dd7b['type'](_0x4a6a35);

},'isWindow':function(_0x55fb8d){
return null!=_0x55fb8d&&_0x55fb8d===_0x55fb8d['window'];

},'isNumeric':function(_0x26b65f){
var _0x14b120=_0x34dd7b['type'](_0x26b65f);
return('number'===_0x14b120||'string'===_0x14b120)&&!isNaN(_0x26b65f-parseFloat(_0x26b65f));

},'isPlainObject':function(_0x2b3687){
var _0x230897,_0x491aa9;
return!(!_0x2b3687||'[object\x20Object]'!==_0x43c218['call'](_0x2b3687))&&(!(_0x230897=_0x2b4ff1(_0x2b3687))||(_0x491aa9=_0x47423f['call'](_0x230897,'constructor')&&_0x230897['constructor'],'function'==typeof _0x491aa9&&_0x45bd30['call'](_0x491aa9)===_0x1612d1));

},'isEmptyObject':function(_0x340fc9){
for(var _0x1f4663 in _0x340fc9)return!0x1;
return!0x0;

},'type':function(_0x24dc75){
return null==_0x24dc75?_0x24dc75+'':'object'==typeof _0x24dc75||'function'==typeof _0x24dc75?_0xa2e4d9[_0x43c218['call'](_0x24dc75)]||'object':typeof _0x24dc75;

},'globalEval':function(_0x29d9c9){
_0x3d41ba(_0x29d9c9);

},'camelCase':function(_0x29b999){
return _0x29b999['replace'](_0x49a36c,'ms-')['replace'](_0x413e53,_0x528906);

},'each':function(_0x50c253,_0x4d5f22){
var _0x335d7c,_0x4c1534=0x0;
if(_0x2d615d(_0x50c253)){
for(_0x335d7c=_0x50c253['length'];
_0x4c1534<_0x335d7c&&!0x1!==_0x4d5f22['call'](_0x50c253[_0x4c1534],_0x4c1534,_0x50c253[_0x4c1534]);
_0x4c1534++);

}else{
for(_0x4c1534 in _0x50c253)if(!0x1===_0x4d5f22['call'](_0x50c253[_0x4c1534],_0x4c1534,_0x50c253[_0x4c1534]))break;

}return _0x50c253;

},'trim':function(_0x3319bc){
return null==_0x3319bc?'':(_0x3319bc+'')['replace'](_0x13a4cd,'');

},'makeArray':function(_0xd31f86,_0x4eabf7){
var _0xf9b86f=_0x4eabf7||[];
return null!=_0xd31f86&&(_0x2d615d(Object(_0xd31f86))?_0x34dd7b['merge'](_0xf9b86f,'string'==typeof _0xd31f86?[_0xd31f86]:_0xd31f86):_0x413664['call'](_0xf9b86f,_0xd31f86)),_0xf9b86f;

},'inArray':function(_0x26139c,_0x4104d5,_0xcf19fa){
return null==_0x4104d5?-0x1:_0x2e885b['call'](_0x4104d5,_0x26139c,_0xcf19fa);

},'merge':function(_0x50602c,_0x2b2210){
for(var _0xeae02c=+_0x2b2210['length'],_0x1837b1=0x0,_0x1fb63f=_0x50602c['length'];
_0x1837b1<_0xeae02c;
_0x1837b1++)_0x50602c[_0x1fb63f++]=_0x2b2210[_0x1837b1];
return _0x50602c['length']=_0x1fb63f,_0x50602c;

},'grep':function(_0x3aec6f,_0x4c1b28,_0x4f0152){
for(var _0x599b70=[],_0x46904e=0x0,_0x3d33a7=_0x3aec6f['length'],_0x338dc6=!_0x4f0152;
_0x46904e<_0x3d33a7;
_0x46904e++)_0x4f0152=!_0x4c1b28(_0x3aec6f[_0x46904e],_0x46904e),_0x4f0152!==_0x338dc6&&_0x599b70['push'](_0x3aec6f[_0x46904e]);
return _0x599b70;

},'map':function(_0x3a3f70,_0x300869,_0x2f2a2e){
var _0x3ce927,_0x4f27f5,_0x2f1084=0x0,_0x356042=[];
if(_0x2d615d(_0x3a3f70)){
for(_0x3ce927=_0x3a3f70['length'];
_0x2f1084<_0x3ce927;
_0x2f1084++)_0x4f27f5=_0x300869(_0x3a3f70[_0x2f1084],_0x2f1084,_0x2f2a2e),null!=_0x4f27f5&&_0x356042['push'](_0x4f27f5);

}else{
for(_0x2f1084 in _0x3a3f70)_0x4f27f5=_0x300869(_0x3a3f70[_0x2f1084],_0x2f1084,_0x2f2a2e),null!=_0x4f27f5&&_0x356042['push'](_0x4f27f5);

}return _0x295f51['apply']([],_0x356042);

},'guid':0x1,'proxy':function(_0xfbf23a,_0x5c68ab){
var _0x5368c1,_0x48aa99,_0x24d37d;
if('string'==typeof _0x5c68ab&&(_0x5368c1=_0xfbf23a[_0x5c68ab],_0x5c68ab=_0xfbf23a,_0xfbf23a=_0x5368c1),_0x34dd7b['isFunction'](_0xfbf23a))return _0x48aa99=_0x3a0d60['call'](arguments,0x2),_0x24d37d=function(){
return _0xfbf23a['apply'](_0x5c68ab||this,_0x48aa99['concat'](_0x3a0d60['call'](arguments)));

},_0x24d37d['guid']=_0xfbf23a['guid']=_0xfbf23a['guid']||_0x34dd7b['guid']++,_0x24d37d;

},'now':Date['now'],'support':_0x52e202
}),'function'==typeof Symbol&&(_0x34dd7b['fn'][Symbol['iterator']]=_0x3b0125[Symbol['iterator']]),_0x34dd7b['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x597ec0,_0x1c95dd){
_0xa2e4d9['[object\x20'+_0x1c95dd+']']=_0x1c95dd['toLowerCase']();

});
var _0x18cfad,_0x2f158c=_0x4fe6e1,_0x1a784d=function(_0x41951e,_0x1c89dc,_0x24eb1f,_0x3e3777){
var _0x50775d,_0x4324a7,_0x95c274,_0x22deba,_0x4d7527,_0x2daa5a=_0x1c89dc&&_0x1c89dc['ownerDocument'],_0x5449de=_0x1c89dc?_0x1c89dc['nodeType']:0x9;
if(_0x24eb1f=_0x24eb1f||[],'string'!=typeof _0x41951e||!_0x41951e||0x1!==_0x5449de&&0x9!==_0x5449de&&0xb!==_0x5449de)return _0x24eb1f;
if(!_0x3e3777&&((_0x1c89dc?_0x1c89dc['ownerDocument']||_0x1c89dc:_0x2e6a3d)!==_0x3eb88e&&_0xef5bb2(_0x1c89dc),_0x1c89dc=_0x1c89dc||_0x3eb88e,_0x234d95)){
if(0xb!==_0x5449de&&(_0x22deba=_0x1b1408['exec'](_0x41951e))){
if(_0x50775d=_0x22deba[0x1]){
if(0x9===_0x5449de){
if(!(_0x4324a7=_0x1c89dc['getElementById'](_0x50775d)))return _0x24eb1f;
if(_0x4324a7['id']===_0x50775d)return _0x24eb1f['push'](_0x4324a7),_0x24eb1f;

}else{
if(_0x2daa5a&&(_0x4324a7=_0x2daa5a['getElementById'](_0x50775d))&&_0xfcc2ed(_0x1c89dc,_0x4324a7)&&_0x4324a7['id']===_0x50775d)return _0x24eb1f['push'](_0x4324a7),_0x24eb1f;

}
}else{
if(_0x22deba[0x2])return _0x5864e9['apply'](_0x24eb1f,_0x1c89dc['getElementsByTagName'](_0x41951e)),_0x24eb1f;
if((_0x50775d=_0x22deba[0x3])&&_0x324c36['getElementsByClassName']&&_0x1c89dc['getElementsByClassName'])return _0x5864e9['apply'](_0x24eb1f,_0x1c89dc['getElementsByClassName'](_0x50775d)),_0x24eb1f;

}
}if(_0x324c36['qsa']&&!_0x3c254d[_0x41951e+'\x20']&&(!_0x41f29e||!_0x41f29e['test'](_0x41951e))){
if(0x1!==_0x5449de)_0x2daa5a=_0x1c89dc,_0x4d7527=_0x41951e;
else{
if('object'!==_0x1c89dc['nodeName']['toLowerCase']()){
(_0x95c274=_0x1c89dc['getAttribute']('id'))?_0x95c274=_0x95c274['replace'](_0x34c7bc,_0x325af9):_0x1c89dc['setAttribute']('id',_0x95c274=_0x215394),_0x4324a7=_0x5d0ce6(_0x41951e);
for(_0x50775d=_0x4324a7['length'];
_0x50775d--;
)_0x4324a7[_0x50775d]='#'+_0x95c274+'\x20'+_0xb95e71(_0x4324a7[_0x50775d]);
_0x4d7527=_0x4324a7['join'](','),_0x2daa5a=_0x1a123f['test'](_0x41951e)&&_0x44fbda(_0x1c89dc['parentNode'])||_0x1c89dc;

}
}if(_0x4d7527)try{
return _0x5864e9['apply'](_0x24eb1f,_0x2daa5a['querySelectorAll'](_0x4d7527)),_0x24eb1f;

}catch(_0x5015f7){

}finally{
_0x95c274===_0x215394&&_0x1c89dc['removeAttribute']('id');

}
}
}return _0x2d5c2b(_0x41951e['replace'](_0x2aed48,'$1'),_0x1c89dc,_0x24eb1f,_0x3e3777);

},_0x210ecc=function(){
function _0x4a1ff6(_0x154100,_0x5ed175){
return _0x46b658['push'](_0x154100+'\x20')>_0x435172['cacheLength']&&delete _0x4a1ff6[_0x46b658['shift']()],_0x4a1ff6[_0x154100+'\x20']=_0x5ed175;

}var _0x46b658=[];
return _0x4a1ff6;

},_0x4a438d=function(_0x4d9e57){
return _0x4d9e57[_0x215394]=!0x0,_0x4d9e57;

},_0x18b418=function(_0x36b5fb){
var _0xee8ad4=_0x3eb88e['createElement']('fieldset');
try{
return!!_0x36b5fb(_0xee8ad4);

}catch(_0x8dac98){
return!0x1;

}finally{
_0xee8ad4['parentNode']&&_0xee8ad4['parentNode']['removeChild'](_0xee8ad4);

}
},_0x40b957=function(_0xd5a1b3,_0x170a86){
for(var _0x2a3c30=_0xd5a1b3['split']('|'),_0x3acf74=_0x2a3c30['length'];
_0x3acf74--;
)_0x435172['attrHandle'][_0x2a3c30[_0x3acf74]]=_0x170a86;

},_0x29be33=function(_0x15187c,_0x449214){
var _0x53436e=_0x449214&&_0x15187c,_0x4c01a8=_0x53436e&&0x1===_0x15187c['nodeType']&&0x1===_0x449214['nodeType']&&_0x15187c['sourceIndex']-_0x449214['sourceIndex'];
if(_0x4c01a8)return _0x4c01a8;
if(_0x53436e){
for(;
_0x53436e=_0x53436e['nextSibling'];
)if(_0x53436e===_0x449214)return-0x1;

}return _0x15187c?0x1:-0x1;

},_0x400c1f=function(_0x3cdf7d){
return function(_0x419ed2){
return'input'===_0x419ed2['nodeName']['toLowerCase']()&&_0x419ed2['type']===_0x3cdf7d;

};

},_0x20b2b0=function(_0x221412){
return function(_0x3f5b86){
var _0x162442=_0x3f5b86['nodeName']['toLowerCase']();
return('input'===_0x162442||'button'===_0x162442)&&_0x3f5b86['type']===_0x221412;

};

},_0x5a6a46=function(_0x145aad){
return function(_0x110620){
return'form'in _0x110620?_0x110620['parentNode']&&!0x1===_0x110620['disabled']?'label'in _0x110620?'label'in _0x110620['parentNode']?_0x110620['parentNode']['disabled']===_0x145aad:_0x110620['disabled']===_0x145aad:_0x110620['isDisabled']===_0x145aad||_0x110620['isDisabled']!==!_0x145aad&&_0x14b0e5(_0x110620)===_0x145aad:_0x110620['disabled']===_0x145aad:'label'in _0x110620&&_0x110620['disabled']===_0x145aad;

};

},_0xd64d1d=function(_0x2cf995){
return _0x4a438d(function(_0x4f25a6){
return _0x4f25a6=+_0x4f25a6,_0x4a438d(function(_0x3321e0,_0x56e40b){
for(var _0x5c712c,_0x22f105=_0x2cf995([],_0x3321e0['length'],_0x4f25a6),_0x492646=_0x22f105['length'];
_0x492646--;
)_0x3321e0[_0x5c712c=_0x22f105[_0x492646]]&&(_0x3321e0[_0x5c712c]=!(_0x56e40b[_0x5c712c]=_0x3321e0[_0x5c712c]));

});

});

},_0x44fbda=function(_0x27f072){
return _0x27f072&&'undefined'!=typeof _0x27f072['getElementsByTagName']&&_0x27f072;

},_0x2f120=function(){

},_0xb95e71=function(_0x2c2bc7){
for(var _0x236d51=0x0,_0x6b0b4a=_0x2c2bc7['length'],_0x18c456='';
_0x236d51<_0x6b0b4a;
_0x236d51++)_0x18c456+=_0x2c2bc7[_0x236d51]['value'];
return _0x18c456;

},_0x4356ee=function(_0xf66f82,_0x4e66bd,_0x3cf175){
var _0x36f5c0=_0x4e66bd['dir'],_0x37bf07=_0x4e66bd['next'],_0x4698a4=_0x37bf07||_0x36f5c0,_0x4b3d22=_0x3cf175&&'parentNode'===_0x4698a4,_0x2c9891=_0x1bf513++;
return _0x4e66bd['first']?function(_0x33c00d,_0x5eca06,_0x472d56){
for(;
_0x33c00d=_0x33c00d[_0x36f5c0];
)if(0x1===_0x33c00d['nodeType']||_0x4b3d22)return _0xf66f82(_0x33c00d,_0x5eca06,_0x472d56);
return!0x1;

}:function(_0x52c2ec,_0x544793,_0x5e7b9c){
var _0x3a02f8,_0x51c018,_0x5ee44f,_0x206c96=[_0x4a6c2a,_0x2c9891];
if(_0x5e7b9c)for(;
_0x52c2ec=_0x52c2ec[_0x36f5c0];
){
if((0x1===_0x52c2ec['nodeType']||_0x4b3d22)&&_0xf66f82(_0x52c2ec,_0x544793,_0x5e7b9c))return!0x0;

}else{
for(;
_0x52c2ec=_0x52c2ec[_0x36f5c0];
)if(0x1===_0x52c2ec['nodeType']||_0x4b3d22){
if(_0x5ee44f=_0x52c2ec[_0x215394]||(_0x52c2ec[_0x215394]={

}),_0x51c018=_0x5ee44f[_0x52c2ec['uniqueID']]||(_0x5ee44f[_0x52c2ec['uniqueID']]={

}),_0x37bf07&&_0x37bf07===_0x52c2ec['nodeName']['toLowerCase']())_0x52c2ec=_0x52c2ec[_0x36f5c0]||_0x52c2ec;
else{
if((_0x3a02f8=_0x51c018[_0x4698a4])&&_0x3a02f8[0x0]===_0x4a6c2a&&_0x3a02f8[0x1]===_0x2c9891)return _0x206c96[0x2]=_0x3a02f8[0x2];
if(_0x51c018[_0x4698a4]=_0x206c96,_0x206c96[0x2]=_0xf66f82(_0x52c2ec,_0x544793,_0x5e7b9c))return!0x0;

}
}
}return!0x1;

};

},_0x26b584=function(_0x429771){
return 0x1<_0x429771['length']?function(_0x4df73a,_0x1ce250,_0x43063e){
for(var _0x3bf8c1=_0x429771['length'];
_0x3bf8c1--;
)if(!_0x429771[_0x3bf8c1](_0x4df73a,_0x1ce250,_0x43063e))return!0x1;
return!0x0;

}:_0x429771[0x0];

},_0x22068a=function(_0x4a7717,_0x522f18,_0x26402d,_0x262260,_0x3c35a2){
for(var _0x542cdc,_0x598f36=[],_0x45daf6=0x0,_0xec98c3=_0x4a7717['length'],_0x10d602=null!=_0x522f18;
_0x45daf6<_0xec98c3;
_0x45daf6++)(_0x542cdc=_0x4a7717[_0x45daf6])&&(_0x26402d&&!_0x26402d(_0x542cdc,_0x262260,_0x3c35a2)||(_0x598f36['push'](_0x542cdc),_0x10d602&&_0x522f18['push'](_0x45daf6)));
return _0x598f36;

},_0x456406=function(_0x48c69b,_0x5935a0,_0x5c4f80,_0x25522f,_0x33a226,_0x3e6f29){
return _0x25522f&&!_0x25522f[_0x215394]&&(_0x25522f=_0x456406(_0x25522f)),_0x33a226&&!_0x33a226[_0x215394]&&(_0x33a226=_0x456406(_0x33a226,_0x3e6f29)),_0x4a438d(function(_0x231172,_0x55107b,_0x5e2aa2,_0x448a44){
var _0x25adad,_0x41f96e,_0x200850=[],_0x28ee3f=[],_0x46536b=_0x55107b['length'],_0x524fb6;
if(!(_0x524fb6=_0x231172)){
_0x524fb6=_0x5935a0||'*';
for(var _0x82f77=_0x5e2aa2['nodeType']?[_0x5e2aa2]:_0x5e2aa2,_0x178e6d=[],_0x134a60=0x0,_0x1b83e0=_0x82f77['length'];
_0x134a60<_0x1b83e0;
_0x134a60++)_0x1a784d(_0x524fb6,_0x82f77[_0x134a60],_0x178e6d);
_0x524fb6=_0x178e6d;

}_0x524fb6=!_0x48c69b||!_0x231172&&_0x5935a0?_0x524fb6:_0x22068a(_0x524fb6,_0x200850,_0x48c69b,_0x5e2aa2,_0x448a44),_0x82f77=_0x5c4f80?_0x33a226||(_0x231172?_0x48c69b:_0x46536b||_0x25522f)?[]:_0x55107b:_0x524fb6;
if(_0x5c4f80&&_0x5c4f80(_0x524fb6,_0x82f77,_0x5e2aa2,_0x448a44),_0x25522f){
_0x25adad=_0x22068a(_0x82f77,_0x28ee3f),_0x25522f(_0x25adad,[],_0x5e2aa2,_0x448a44);
for(_0x5e2aa2=_0x25adad['length'];
_0x5e2aa2--;
)(_0x41f96e=_0x25adad[_0x5e2aa2])&&(_0x82f77[_0x28ee3f[_0x5e2aa2]]=!(_0x524fb6[_0x28ee3f[_0x5e2aa2]]=_0x41f96e));

}if(_0x231172){
if(_0x33a226||_0x48c69b){
if(_0x33a226){
_0x25adad=[];
for(_0x5e2aa2=_0x82f77['length'];
_0x5e2aa2--;
)(_0x41f96e=_0x82f77[_0x5e2aa2])&&_0x25adad['push'](_0x524fb6[_0x5e2aa2]=_0x41f96e);
_0x33a226(null,_0x82f77=[],_0x25adad,_0x448a44);

}for(_0x5e2aa2=_0x82f77['length'];
_0x5e2aa2--;
)(_0x41f96e=_0x82f77[_0x5e2aa2])&&-0x1<(_0x25adad=_0x33a226?_0xca96d6(_0x231172,_0x41f96e):_0x200850[_0x5e2aa2])&&(_0x231172[_0x25adad]=!(_0x55107b[_0x25adad]=_0x41f96e));

}
}else _0x82f77=_0x22068a(_0x82f77===_0x55107b?_0x82f77['splice'](_0x46536b,_0x82f77['length']):_0x82f77),_0x33a226?_0x33a226(null,_0x55107b,_0x82f77,_0x448a44):_0x5864e9['apply'](_0x55107b,_0x82f77);

});

},_0x26d380=function(_0x3901d7){
var _0x53ae44,_0x5ec537,_0x2b2b18,_0x22080c=_0x3901d7['length'],_0x3323d4=_0x435172['relative'][_0x3901d7[0x0]['type']];
_0x5ec537=_0x3323d4||_0x435172['relative']['\x20'];
for(var _0x8df58f=_0x3323d4?0x1:0x0,_0x283487=_0x4356ee(function(_0x33b93c){
return _0x33b93c===_0x53ae44;

},_0x5ec537,!0x0),_0xb49520=_0x4356ee(function(_0x3dc7dc){
return-0x1<_0xca96d6(_0x53ae44,_0x3dc7dc);

},_0x5ec537,!0x0),_0x4231b8=[function(_0x1ba85b,_0x497d2c,_0x548ec4){
return _0x1ba85b=!_0x3323d4&&(_0x548ec4||_0x497d2c!==_0x191662)||((_0x53ae44=_0x497d2c)['nodeType']?_0x283487(_0x1ba85b,_0x497d2c,_0x548ec4):_0xb49520(_0x1ba85b,_0x497d2c,_0x548ec4)),(_0x53ae44=null,_0x1ba85b);

}];
_0x8df58f<_0x22080c;
_0x8df58f++)if(_0x5ec537=_0x435172['relative'][_0x3901d7[_0x8df58f]['type']])_0x4231b8=[_0x4356ee(_0x26b584(_0x4231b8),_0x5ec537)];
else{
if(_0x5ec537=_0x435172['filter'][_0x3901d7[_0x8df58f]['type']]['apply'](null,_0x3901d7[_0x8df58f]['matches']),_0x5ec537[_0x215394]){
for(_0x2b2b18=++_0x8df58f;
_0x2b2b18<_0x22080c&&!_0x435172['relative'][_0x3901d7[_0x2b2b18]['type']];
_0x2b2b18++);
return _0x456406(0x1<_0x8df58f&&_0x26b584(_0x4231b8),0x1<_0x8df58f&&_0xb95e71(_0x3901d7['slice'](0x0,_0x8df58f-0x1)['concat']({
'value':'\x20'===_0x3901d7[_0x8df58f-0x2]['type']?'*':''
}))['replace'](_0x2aed48,'$1'),_0x5ec537,_0x8df58f<_0x2b2b18&&_0x26d380(_0x3901d7['slice'](_0x8df58f,_0x2b2b18)),_0x2b2b18<_0x22080c&&_0x26d380(_0x3901d7=_0x3901d7['slice'](_0x2b2b18)),_0x2b2b18<_0x22080c&&_0xb95e71(_0x3901d7));

}_0x4231b8['push'](_0x5ec537);

}return _0x26b584(_0x4231b8);

},_0x4f509f,_0x324c36,_0x435172,_0x2ab805,_0x418a61,_0x5d0ce6,_0x48eac0,_0x2d5c2b,_0x191662,_0x18dd48,_0x86b906,_0xef5bb2,_0x3eb88e,_0x4e478b,_0x234d95,_0x41f29e,_0x486a0a,_0x40b023,_0xfcc2ed,_0x215394='sizzle'+0x1*new Date(),_0x2e6a3d=_0x2f158c['document'],_0x4a6c2a=0x0,_0x1bf513=0x0,_0x2a62ea=_0x210ecc(),_0x5e706a=_0x210ecc(),_0x3c254d=_0x210ecc(),_0x59686f=function(_0x46939e,_0x57508c){
return _0x46939e===_0x57508c&&(_0x86b906=!0x0),0x0;

},_0x28ede6={

}['hasOwnProperty'],_0x10b3a4=[],_0x245259=_0x10b3a4['pop'],_0x4ef793=_0x10b3a4['push'],_0x5864e9=_0x10b3a4['push'],_0x2ee587=_0x10b3a4['slice'],_0xca96d6=function(_0x1abe64,_0x1552af){
for(var _0x576a1a=0x0,_0x443212=_0x1abe64['length'];
_0x576a1a<_0x443212;
_0x576a1a++)if(_0x1abe64[_0x576a1a]===_0x1552af)return _0x576a1a;
return-0x1;

},_0x5bb886=/[\x20\t\r\n\f]+/g,_0x2aed48=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x1a1cd5=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x169321=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x46c512=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0xcf1d0c=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x39d135=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x516711={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x3399ed=/^(?:input|select|textarea|button)$/i,_0x4ba8a2=/^h\d$/i,_0x21451a=/^[^{
]+\{
\s*\[native \w/,_0x1b1408=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x1a123f=/[+~]/,_0xba1f6d=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x27e667=function(_0x12a6f7,_0x22fdb9,_0x2afc19){
return _0x12a6f7='0x'+_0x22fdb9-0x10000,_0x12a6f7!==_0x12a6f7||_0x2afc19?_0x22fdb9:0x0>_0x12a6f7?String['fromCharCode'](_0x12a6f7+0x10000):String['fromCharCode'](_0x12a6f7>>0xa|0xd800,0x3ff&_0x12a6f7|0xdc00);

},_0x34c7bc=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x325af9=function(_0x26490e,_0x55d116){
return _0x55d116?'\x00'===_0x26490e?'�':_0x26490e['slice'](0x0,-0x1)+'\x5c'+_0x26490e['charCodeAt'](_0x26490e['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x26490e;

},_0x373c00=function(){
_0xef5bb2();

},_0x14b0e5=_0x4356ee(function(_0x4053d5){
return!0x0===_0x4053d5['disabled']&&('form'in _0x4053d5||'label'in _0x4053d5);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x5864e9['apply'](_0x10b3a4=_0x2ee587['call'](_0x2e6a3d['childNodes']),_0x2e6a3d['childNodes']),_0x10b3a4[_0x2e6a3d['childNodes']['length']]['nodeType'];

}catch(_0x5da56f){
_0x5864e9={
'apply':_0x10b3a4['length']?function(_0x355032,_0x1125b4){
_0x4ef793['apply'](_0x355032,_0x2ee587['call'](_0x1125b4));

}:function(_0xfe1fc4,_0x3db249){
for(var _0x427e4d=_0xfe1fc4['length'],_0x130616=0x0;
_0xfe1fc4[_0x427e4d++]=_0x3db249[_0x130616++];
);
_0xfe1fc4['length']=_0x427e4d-0x1;

}
};

}_0x324c36=_0x1a784d['support']={

},_0x418a61=_0x1a784d['isXML']=function(_0x1637af){
return _0x1637af=_0x1637af&&(_0x1637af['ownerDocument']||_0x1637af)['documentElement'],!!_0x1637af&&'HTML'!==_0x1637af['nodeName'];

},_0xef5bb2=_0x1a784d['setDocument']=function(_0x37fbd1){
var _0x12dbbf,_0x10a5aa;
return _0x37fbd1=_0x37fbd1?_0x37fbd1['ownerDocument']||_0x37fbd1:_0x2e6a3d,_0x37fbd1!==_0x3eb88e&&0x9===_0x37fbd1['nodeType']&&_0x37fbd1['documentElement']?(_0x3eb88e=_0x37fbd1,_0x4e478b=_0x3eb88e['documentElement'],_0x234d95=!_0x418a61(_0x3eb88e),_0x2e6a3d!==_0x3eb88e&&(_0x10a5aa=_0x3eb88e['defaultView'])&&_0x10a5aa['top']!==_0x10a5aa&&(_0x10a5aa['addEventListener']?_0x10a5aa['addEventListener']('unload',_0x373c00,!0x1):_0x10a5aa['attachEvent']&&_0x10a5aa['attachEvent']('onunload',_0x373c00)),_0x324c36['attributes']=_0x18b418(function(_0x1e1e49){
return _0x1e1e49['className']='i',!_0x1e1e49['getAttribute']('className');

}),_0x324c36['getElementsByTagName']=_0x18b418(function(_0xdeb704){
return _0xdeb704['appendChild'](_0x3eb88e['createComment']('')),!_0xdeb704['getElementsByTagName']('*')['length'];

}),_0x324c36['getElementsByClassName']=_0x21451a['test'](_0x3eb88e['getElementsByClassName']),_0x324c36['getById']=_0x18b418(function(_0x2e2aae){
return _0x4e478b['appendChild'](_0x2e2aae)['id']=_0x215394,!_0x3eb88e['getElementsByName']||!_0x3eb88e['getElementsByName'](_0x215394)['length'];

}),_0x324c36['getById']?(_0x435172['filter']['ID']=function(_0x4ce5bf){
var _0x47f0ad=_0x4ce5bf['replace'](_0xba1f6d,_0x27e667);
return function(_0x48c2d3){
return _0x48c2d3['getAttribute']('id')===_0x47f0ad;

};

},_0x435172['find']['ID']=function(_0x4679a6,_0x43f428){
if('undefined'!=typeof _0x43f428['getElementById']&&_0x234d95){
var _0x1b05a6=_0x43f428['getElementById'](_0x4679a6);
return _0x1b05a6?[_0x1b05a6]:[];

}
}):(_0x435172['filter']['ID']=function(_0x4cf27f){
var _0x5f4c5d=_0x4cf27f['replace'](_0xba1f6d,_0x27e667);
return function(_0x59374a){
return(_0x59374a='undefined'!=typeof _0x59374a['getAttributeNode']&&_0x59374a['getAttributeNode']('id'))&&_0x59374a['value']===_0x5f4c5d;

};

},_0x435172['find']['ID']=function(_0x5139ae,_0x10244e){
if('undefined'!=typeof _0x10244e['getElementById']&&_0x234d95){
var _0x6438a3,_0x132f6c,_0x5b2b62,_0x56e660=_0x10244e['getElementById'](_0x5139ae);
if(_0x56e660){
if(_0x6438a3=_0x56e660['getAttributeNode']('id'),_0x6438a3&&_0x6438a3['value']===_0x5139ae)return[_0x56e660];
_0x5b2b62=_0x10244e['getElementsByName'](_0x5139ae);
for(_0x132f6c=0x0;
_0x56e660=_0x5b2b62[_0x132f6c++];
)if(_0x6438a3=_0x56e660['getAttributeNode']('id'),_0x6438a3&&_0x6438a3['value']===_0x5139ae)return[_0x56e660];

}return[];

}
}),_0x435172['find']['TAG']=_0x324c36['getElementsByTagName']?function(_0x2867ad,_0x22aeab){
return'undefined'!=typeof _0x22aeab['getElementsByTagName']?_0x22aeab['getElementsByTagName'](_0x2867ad):_0x324c36['qsa']?_0x22aeab['querySelectorAll'](_0x2867ad):void 0x0;

}:function(_0x1d318e,_0x2bef2e){
var _0x12f621,_0x47a9c7=[],_0xf754b4=0x0,_0x437a84=_0x2bef2e['getElementsByTagName'](_0x1d318e);
if('*'===_0x1d318e){
for(;
_0x12f621=_0x437a84[_0xf754b4++];
)0x1===_0x12f621['nodeType']&&_0x47a9c7['push'](_0x12f621);
return _0x47a9c7;

}return _0x437a84;

},_0x435172['find']['CLASS']=_0x324c36['getElementsByClassName']&&function(_0x1c51c4,_0x298251){
if('undefined'!=typeof _0x298251['getElementsByClassName']&&_0x234d95)return _0x298251['getElementsByClassName'](_0x1c51c4);

},_0x486a0a=[],_0x41f29e=[],(_0x324c36['qsa']=_0x21451a['test'](_0x3eb88e['querySelectorAll']))&&(_0x18b418(function(_0x278f8b){
_0x4e478b['appendChild'](_0x278f8b)['innerHTML']='<a\x20id=\x27'+_0x215394+'\x27></a><select\x20id=\x27'+_0x215394+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x278f8b['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x41f29e['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x278f8b['querySelectorAll']('[selected]')['length']||_0x41f29e['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x278f8b['querySelectorAll']('[id~='+_0x215394+'-]')['length']||_0x41f29e['push']('~='),_0x278f8b['querySelectorAll'](':checked')['length']||_0x41f29e['push'](':checked'),_0x278f8b['querySelectorAll']('a#'+_0x215394+'+*')['length']||_0x41f29e['push']('.#.+[+~]');

}),_0x18b418(function(_0x19d1a3){
_0x19d1a3['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x1e46d4=_0x3eb88e['createElement']('input');
_0x1e46d4['setAttribute']('type','hidden'),_0x19d1a3['appendChild'](_0x1e46d4)['setAttribute']('name','D'),_0x19d1a3['querySelectorAll']('[name=d]')['length']&&_0x41f29e['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x19d1a3['querySelectorAll'](':enabled')['length']&&_0x41f29e['push'](':enabled',':disabled'),_0x4e478b['appendChild'](_0x19d1a3)['disabled']=!0x0,0x2!==_0x19d1a3['querySelectorAll'](':disabled')['length']&&_0x41f29e['push'](':enabled',':disabled'),_0x19d1a3['querySelectorAll']('*,:x'),_0x41f29e['push'](',.*:');

})),(_0x324c36['matchesSelector']=_0x21451a['test'](_0x40b023=_0x4e478b['matches']||_0x4e478b['webkitMatchesSelector']||_0x4e478b['mozMatchesSelector']||_0x4e478b['oMatchesSelector']||_0x4e478b['msMatchesSelector']))&&_0x18b418(function(_0x1651bf){
_0x324c36['disconnectedMatch']=_0x40b023['call'](_0x1651bf,'*'),_0x40b023['call'](_0x1651bf,'[s!=\x27\x27]:x'),_0x486a0a['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x41f29e=_0x41f29e['length']&&RegExp(_0x41f29e['join']('|')),_0x486a0a=_0x486a0a['length']&&RegExp(_0x486a0a['join']('|')),_0x12dbbf=_0x21451a['test'](_0x4e478b['compareDocumentPosition']),_0xfcc2ed=_0x12dbbf||_0x21451a['test'](_0x4e478b['contains'])?function(_0x49a538,_0x41d253){
var _0x43550a=0x9===_0x49a538['nodeType']?_0x49a538['documentElement']:_0x49a538,_0x35a157=_0x41d253&&_0x41d253['parentNode'];
return _0x49a538===_0x35a157||!(!_0x35a157||0x1!==_0x35a157['nodeType']||!(_0x43550a['contains']?_0x43550a['contains'](_0x35a157):_0x49a538['compareDocumentPosition']&&0x10&_0x49a538['compareDocumentPosition'](_0x35a157)));

}:function(_0x2fb171,_0x146094){
if(_0x146094){
for(;
_0x146094=_0x146094['parentNode'];
)if(_0x146094===_0x2fb171)return!0x0;

}return!0x1;

},_0x59686f=_0x12dbbf?function(_0x1877d9,_0x5aaece){
if(_0x1877d9===_0x5aaece)return _0x86b906=!0x0,0x0;
var _0x4b6eae=!_0x1877d9['compareDocumentPosition']-!_0x5aaece['compareDocumentPosition'];
return _0x4b6eae?_0x4b6eae:(_0x4b6eae=(_0x1877d9['ownerDocument']||_0x1877d9)===(_0x5aaece['ownerDocument']||_0x5aaece)?_0x1877d9['compareDocumentPosition'](_0x5aaece):0x1,0x1&_0x4b6eae||!_0x324c36['sortDetached']&&_0x5aaece['compareDocumentPosition'](_0x1877d9)===_0x4b6eae?_0x1877d9===_0x3eb88e||_0x1877d9['ownerDocument']===_0x2e6a3d&&_0xfcc2ed(_0x2e6a3d,_0x1877d9)?-0x1:_0x5aaece===_0x3eb88e||_0x5aaece['ownerDocument']===_0x2e6a3d&&_0xfcc2ed(_0x2e6a3d,_0x5aaece)?0x1:_0x18dd48?_0xca96d6(_0x18dd48,_0x1877d9)-_0xca96d6(_0x18dd48,_0x5aaece):0x0:0x4&_0x4b6eae?-0x1:0x1);

}:function(_0x480c40,_0x154c0f){
if(_0x480c40===_0x154c0f)return _0x86b906=!0x0,0x0;
var _0x7192db,_0x4ccacd=0x0;
_0x7192db=_0x480c40['parentNode'];
var _0x2ad74d=_0x154c0f['parentNode'],_0x4412bd=[_0x480c40],_0x4480b0=[_0x154c0f];
if(!_0x7192db||!_0x2ad74d)return _0x480c40===_0x3eb88e?-0x1:_0x154c0f===_0x3eb88e?0x1:_0x7192db?-0x1:_0x2ad74d?0x1:_0x18dd48?_0xca96d6(_0x18dd48,_0x480c40)-_0xca96d6(_0x18dd48,_0x154c0f):0x0;
if(_0x7192db===_0x2ad74d)return _0x29be33(_0x480c40,_0x154c0f);
for(_0x7192db=_0x480c40;
_0x7192db=_0x7192db['parentNode'];
)_0x4412bd['unshift'](_0x7192db);
for(_0x7192db=_0x154c0f;
_0x7192db=_0x7192db['parentNode'];
)_0x4480b0['unshift'](_0x7192db);
for(;
_0x4412bd[_0x4ccacd]===_0x4480b0[_0x4ccacd];
)_0x4ccacd++;
return _0x4ccacd?_0x29be33(_0x4412bd[_0x4ccacd],_0x4480b0[_0x4ccacd]):_0x4412bd[_0x4ccacd]===_0x2e6a3d?-0x1:_0x4480b0[_0x4ccacd]===_0x2e6a3d?0x1:0x0;

},_0x3eb88e):_0x3eb88e;

},_0x1a784d['matches']=function(_0x2e79ae,_0x2d8624){
return _0x1a784d(_0x2e79ae,null,null,_0x2d8624);

},_0x1a784d['matchesSelector']=function(_0x6f648a,_0x44de4d){
if((_0x6f648a['ownerDocument']||_0x6f648a)!==_0x3eb88e&&_0xef5bb2(_0x6f648a),_0x44de4d=_0x44de4d['replace'](_0x46c512,'=\x27$1\x27]'),_0x324c36['matchesSelector']&&_0x234d95&&!_0x3c254d[_0x44de4d+'\x20']&&(!_0x486a0a||!_0x486a0a['test'](_0x44de4d))&&(!_0x41f29e||!_0x41f29e['test'](_0x44de4d)))try{
var _0x3a1d36=_0x40b023['call'](_0x6f648a,_0x44de4d);
if(_0x3a1d36||_0x324c36['disconnectedMatch']||_0x6f648a['document']&&0xb!==_0x6f648a['document']['nodeType'])return _0x3a1d36;

}catch(_0x231272){

}return 0x0<_0x1a784d(_0x44de4d,_0x3eb88e,null,[_0x6f648a])['length'];

},_0x1a784d['contains']=function(_0x2005b6,_0x541f88){
return(_0x2005b6['ownerDocument']||_0x2005b6)!==_0x3eb88e&&_0xef5bb2(_0x2005b6),_0xfcc2ed(_0x2005b6,_0x541f88);

},_0x1a784d['attr']=function(_0x13ecfe,_0x5020d0){
(_0x13ecfe['ownerDocument']||_0x13ecfe)!==_0x3eb88e&&_0xef5bb2(_0x13ecfe);
var _0x464270=_0x435172['attrHandle'][_0x5020d0['toLowerCase']()],_0x464270=_0x464270&&_0x28ede6['call'](_0x435172['attrHandle'],_0x5020d0['toLowerCase']())?_0x464270(_0x13ecfe,_0x5020d0,!_0x234d95):void 0x0;
return void 0x0!==_0x464270?_0x464270:_0x324c36['attributes']||!_0x234d95?_0x13ecfe['getAttribute'](_0x5020d0):(_0x464270=_0x13ecfe['getAttributeNode'](_0x5020d0))&&_0x464270['specified']?_0x464270['value']:null;

},_0x1a784d['escape']=function(_0x26f233){
return(_0x26f233+'')['replace'](_0x34c7bc,_0x325af9);

},_0x1a784d['error']=function(_0x12c2e8){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x12c2e8);

},_0x1a784d['uniqueSort']=function(_0x598bba){
var _0x16e097,_0xd5b0c5=[],_0x4a8f7e=0x0,_0x462395=0x0;
if(_0x86b906=!_0x324c36['detectDuplicates'],_0x18dd48=!_0x324c36['sortStable']&&_0x598bba['slice'](0x0),_0x598bba['sort'](_0x59686f),_0x86b906){
for(;
_0x16e097=_0x598bba[_0x462395++];
)_0x16e097===_0x598bba[_0x462395]&&(_0x4a8f7e=_0xd5b0c5['push'](_0x462395));
for(;
_0x4a8f7e--;
)_0x598bba['splice'](_0xd5b0c5[_0x4a8f7e],0x1);

}return _0x18dd48=null,_0x598bba;

},_0x2ab805=_0x1a784d['getText']=function(_0x446e8b){
var _0x32d7ae,_0xae7e0f='',_0x3127c2=0x0;
if(_0x32d7ae=_0x446e8b['nodeType']){
if(0x1===_0x32d7ae||0x9===_0x32d7ae||0xb===_0x32d7ae){
if('string'==typeof _0x446e8b['textContent'])return _0x446e8b['textContent'];
for(_0x446e8b=_0x446e8b['firstChild'];
_0x446e8b;
_0x446e8b=_0x446e8b['nextSibling'])_0xae7e0f+=_0x2ab805(_0x446e8b);

}else{
if(0x3===_0x32d7ae||0x4===_0x32d7ae)return _0x446e8b['nodeValue'];

}
}else{
for(;
_0x32d7ae=_0x446e8b[_0x3127c2++];
)_0xae7e0f+=_0x2ab805(_0x32d7ae);

}return _0xae7e0f;

},_0x435172=_0x1a784d['selectors']={
'cacheLength':0x32,'createPseudo':_0x4a438d,'match':_0x516711,'attrHandle':{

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
'ATTR':function(_0x544e5e){
return _0x544e5e[0x1]=_0x544e5e[0x1]['replace'](_0xba1f6d,_0x27e667),_0x544e5e[0x3]=(_0x544e5e[0x3]||_0x544e5e[0x4]||_0x544e5e[0x5]||'')['replace'](_0xba1f6d,_0x27e667),'~='===_0x544e5e[0x2]&&(_0x544e5e[0x3]='\x20'+_0x544e5e[0x3]+'\x20'),_0x544e5e['slice'](0x0,0x4);

},'CHILD':function(_0x4a0c7f){
return _0x4a0c7f[0x1]=_0x4a0c7f[0x1]['toLowerCase'](),'nth'===_0x4a0c7f[0x1]['slice'](0x0,0x3)?(_0x4a0c7f[0x3]||_0x1a784d['error'](_0x4a0c7f[0x0]),_0x4a0c7f[0x4]=+(_0x4a0c7f[0x4]?_0x4a0c7f[0x5]+(_0x4a0c7f[0x6]||0x1):0x2*('even'===_0x4a0c7f[0x3]||'odd'===_0x4a0c7f[0x3])),_0x4a0c7f[0x5]=+(_0x4a0c7f[0x7]+_0x4a0c7f[0x8]||'odd'===_0x4a0c7f[0x3])):_0x4a0c7f[0x3]&&_0x1a784d['error'](_0x4a0c7f[0x0]),_0x4a0c7f;

},'PSEUDO':function(_0x30d289){
var _0x12905c,_0x21de86=!_0x30d289[0x6]&&_0x30d289[0x2];
return _0x516711['CHILD']['test'](_0x30d289[0x0])?null:(_0x30d289[0x3]?_0x30d289[0x2]=_0x30d289[0x4]||_0x30d289[0x5]||'':_0x21de86&&_0xcf1d0c['test'](_0x21de86)&&(_0x12905c=_0x5d0ce6(_0x21de86,!0x0))&&(_0x12905c=_0x21de86['indexOf'](')',_0x21de86['length']-_0x12905c)-_0x21de86['length'])&&(_0x30d289[0x0]=_0x30d289[0x0]['slice'](0x0,_0x12905c),_0x30d289[0x2]=_0x21de86['slice'](0x0,_0x12905c)),_0x30d289['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xc15992){
var _0x419e09=_0xc15992['replace'](_0xba1f6d,_0x27e667)['toLowerCase']();
return'*'===_0xc15992?function(){
return!0x0;

}:function(_0x556aa6){
return _0x556aa6['nodeName']&&_0x556aa6['nodeName']['toLowerCase']()===_0x419e09;

};

},'CLASS':function(_0x42d49c){
var _0x313111=_0x2a62ea[_0x42d49c+'\x20'];
return _0x313111||(_0x313111=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x42d49c+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x2a62ea(_0x42d49c,function(_0x3a325c){
return _0x313111['test']('string'==typeof _0x3a325c['className']&&_0x3a325c['className']||'undefined'!=typeof _0x3a325c['getAttribute']&&_0x3a325c['getAttribute']('class')||'');

});

},'ATTR':function(_0x4b45be,_0x144130,_0x3d8480){
return function(_0x3421cd){
return _0x3421cd=_0x1a784d['attr'](_0x3421cd,_0x4b45be),null==_0x3421cd?'!='===_0x144130:!_0x144130||(_0x3421cd+='','='===_0x144130?_0x3421cd===_0x3d8480:'!='===_0x144130?_0x3421cd!==_0x3d8480:'^='===_0x144130?_0x3d8480&&0x0===_0x3421cd['indexOf'](_0x3d8480):'*='===_0x144130?_0x3d8480&&-0x1<_0x3421cd['indexOf'](_0x3d8480):'$='===_0x144130?_0x3d8480&&_0x3421cd['slice'](-_0x3d8480['length'])===_0x3d8480:'~='===_0x144130?-0x1<('\x20'+_0x3421cd['replace'](_0x5bb886,'\x20')+'\x20')['indexOf'](_0x3d8480):'|='===_0x144130&&(_0x3421cd===_0x3d8480||_0x3421cd['slice'](0x0,_0x3d8480['length']+0x1)===_0x3d8480+'-'));

};

},'CHILD':function(_0x466229,_0x5ad9ac,_0x522093,_0x49e063,_0x2e753d){
var _0x27fe2f='nth'!==_0x466229['slice'](0x0,0x3),_0xb1e9e5='last'!==_0x466229['slice'](-0x4),_0x25ca58='of-type'===_0x5ad9ac;
return 0x1===_0x49e063&&0x0===_0x2e753d?function(_0x27e693){
return!!_0x27e693['parentNode'];

}:function(_0x45bd20,_0x1891c3,_0x26282b){
var _0x3bd1f0,_0x3c0fad,_0x4cf2e2,_0x8e7331,_0x525436,_0x82e248;
_0x1891c3=_0x27fe2f!==_0xb1e9e5?'nextSibling':'previousSibling';
var _0x360e9a=_0x45bd20['parentNode'],_0x7fe6ba=_0x25ca58&&_0x45bd20['nodeName']['toLowerCase']();
_0x26282b=!_0x26282b&&!_0x25ca58;
var _0x4d9649=!0x1;
if(_0x360e9a){
if(_0x27fe2f){
for(;
_0x1891c3;
){
for(_0x8e7331=_0x45bd20;
_0x8e7331=_0x8e7331[_0x1891c3];
)if(_0x25ca58?_0x8e7331['nodeName']['toLowerCase']()===_0x7fe6ba:0x1===_0x8e7331['nodeType'])return!0x1;
_0x82e248=_0x1891c3='only'===_0x466229&&!_0x82e248&&'nextSibling';

}return!0x0;

}if(_0x82e248=[_0xb1e9e5?_0x360e9a['firstChild']:_0x360e9a['lastChild']],_0xb1e9e5&&_0x26282b){
_0x8e7331=_0x360e9a,_0x4cf2e2=_0x8e7331[_0x215394]||(_0x8e7331[_0x215394]={

}),_0x3c0fad=_0x4cf2e2[_0x8e7331['uniqueID']]||(_0x4cf2e2[_0x8e7331['uniqueID']]={

}),_0x3bd1f0=_0x3c0fad[_0x466229]||[],_0x4d9649=(_0x525436=_0x3bd1f0[0x0]===_0x4a6c2a&&_0x3bd1f0[0x1])&&_0x3bd1f0[0x2];
for(_0x8e7331=_0x525436&&_0x360e9a['childNodes'][_0x525436];
_0x8e7331=++_0x525436&&_0x8e7331&&_0x8e7331[_0x1891c3]||(_0x4d9649=_0x525436=0x0)||_0x82e248['pop']();
)if(0x1===_0x8e7331['nodeType']&&++_0x4d9649&&_0x8e7331===_0x45bd20){
_0x3c0fad[_0x466229]=[_0x4a6c2a,_0x525436,_0x4d9649];
break;

}
}else{
if(_0x26282b&&(_0x8e7331=_0x45bd20,_0x4cf2e2=_0x8e7331[_0x215394]||(_0x8e7331[_0x215394]={

}),_0x3c0fad=_0x4cf2e2[_0x8e7331['uniqueID']]||(_0x4cf2e2[_0x8e7331['uniqueID']]={

}),_0x3bd1f0=_0x3c0fad[_0x466229]||[],_0x525436=_0x3bd1f0[0x0]===_0x4a6c2a&&_0x3bd1f0[0x1],_0x4d9649=_0x525436),!0x1===_0x4d9649){
for(;
(_0x8e7331=++_0x525436&&_0x8e7331&&_0x8e7331[_0x1891c3]||(_0x4d9649=_0x525436=0x0)||_0x82e248['pop']())&&(!(_0x25ca58?_0x8e7331['nodeName']['toLowerCase']()===_0x7fe6ba:0x1===_0x8e7331['nodeType'])||!++_0x4d9649||!(_0x26282b&&(_0x4cf2e2=_0x8e7331[_0x215394]||(_0x8e7331[_0x215394]={

}),_0x3c0fad=_0x4cf2e2[_0x8e7331['uniqueID']]||(_0x4cf2e2[_0x8e7331['uniqueID']]={

}),_0x3c0fad[_0x466229]=[_0x4a6c2a,_0x4d9649]),_0x8e7331===_0x45bd20));
);

}
}return _0x4d9649-=_0x2e753d,_0x4d9649===_0x49e063||0x0===_0x4d9649%_0x49e063&&0x0<=_0x4d9649/_0x49e063;

}
};

},'PSEUDO':function(_0x2b6f40,_0x118390){
var _0x1ddca3,_0x19dfa6=_0x435172['pseudos'][_0x2b6f40]||_0x435172['setFilters'][_0x2b6f40['toLowerCase']()]||_0x1a784d['error']('unsupported\x20pseudo:\x20'+_0x2b6f40);
return _0x19dfa6[_0x215394]?_0x19dfa6(_0x118390):0x1<_0x19dfa6['length']?(_0x1ddca3=[_0x2b6f40,_0x2b6f40,'',_0x118390],_0x435172['setFilters']['hasOwnProperty'](_0x2b6f40['toLowerCase']())?_0x4a438d(function(_0x36106f,_0x3d682d){
for(var _0x5d084e,_0x5ac2a6=_0x19dfa6(_0x36106f,_0x118390),_0x4d42ee=_0x5ac2a6['length'];
_0x4d42ee--;
)_0x5d084e=_0xca96d6(_0x36106f,_0x5ac2a6[_0x4d42ee]),_0x36106f[_0x5d084e]=!(_0x3d682d[_0x5d084e]=_0x5ac2a6[_0x4d42ee]);

}):function(_0x3a3d20){
return _0x19dfa6(_0x3a3d20,0x0,_0x1ddca3);

}):_0x19dfa6;

}
},'pseudos':{
'not':_0x4a438d(function(_0x66e9e9){
var _0xdbfc15=[],_0x3aab2e=[],_0x1cd970=_0x48eac0(_0x66e9e9['replace'](_0x2aed48,'$1'));
return _0x1cd970[_0x215394]?_0x4a438d(function(_0x1304a2,_0x59e139,_0x1cafc5,_0x219567){
var _0x307808;
_0x1cafc5=_0x1cd970(_0x1304a2,null,_0x219567,[]);
for(_0x219567=_0x1304a2['length'];
_0x219567--;
)(_0x307808=_0x1cafc5[_0x219567])&&(_0x1304a2[_0x219567]=!(_0x59e139[_0x219567]=_0x307808));

}):function(_0x3e664a,_0x16b06b,_0x4a84b1){
return _0xdbfc15[0x0]=_0x3e664a,_0x1cd970(_0xdbfc15,null,_0x4a84b1,_0x3aab2e),_0xdbfc15[0x0]=null,!_0x3aab2e['pop']();

};

}),'has':_0x4a438d(function(_0x38a425){
return function(_0x3475dc){
return 0x0<_0x1a784d(_0x38a425,_0x3475dc)['length'];

};

}),'contains':_0x4a438d(function(_0x116243){
return _0x116243=_0x116243['replace'](_0xba1f6d,_0x27e667),function(_0x1672a9){
return-0x1<(_0x1672a9['textContent']||_0x1672a9['innerText']||_0x2ab805(_0x1672a9))['indexOf'](_0x116243);

};

}),'lang':_0x4a438d(function(_0x4dd4e1){
return _0x39d135['test'](_0x4dd4e1||'')||_0x1a784d['error']('unsupported\x20lang:\x20'+_0x4dd4e1),_0x4dd4e1=_0x4dd4e1['replace'](_0xba1f6d,_0x27e667)['toLowerCase'](),function(_0x59c10c){
var _0x5d9d1a;
do if(_0x5d9d1a=_0x234d95?_0x59c10c['lang']:_0x59c10c['getAttribute']('xml:lang')||_0x59c10c['getAttribute']('lang'))return _0x5d9d1a=_0x5d9d1a['toLowerCase'](),_0x5d9d1a===_0x4dd4e1||0x0===_0x5d9d1a['indexOf'](_0x4dd4e1+'-');
while((_0x59c10c=_0x59c10c['parentNode'])&&0x1===_0x59c10c['nodeType']);
return!0x1;

};

}),'target':function(_0x27005a){
var _0x52bb00=_0x2f158c['location']&&_0x2f158c['location']['hash'];
return _0x52bb00&&_0x52bb00['slice'](0x1)===_0x27005a['id'];

},'root':function(_0x16e4b1){
return _0x16e4b1===_0x4e478b;

},'focus':function(_0x44d435){
return _0x44d435===_0x3eb88e['activeElement']&&(!_0x3eb88e['hasFocus']||_0x3eb88e['hasFocus']())&&!(!_0x44d435['type']&&!_0x44d435['href']&&!~_0x44d435['tabIndex']);

},'enabled':_0x5a6a46(!0x1),'disabled':_0x5a6a46(!0x0),'checked':function(_0x1fce7d){
var _0x4ce9a8=_0x1fce7d['nodeName']['toLowerCase']();
return'input'===_0x4ce9a8&&!!_0x1fce7d['checked']||'option'===_0x4ce9a8&&!!_0x1fce7d['selected'];

},'selected':function(_0x301560){
return _0x301560['parentNode']&&_0x301560['parentNode']['selectedIndex'],!0x0===_0x301560['selected'];

},'empty':function(_0x10fe69){
for(_0x10fe69=_0x10fe69['firstChild'];
_0x10fe69;
_0x10fe69=_0x10fe69['nextSibling'])if(0x6>_0x10fe69['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x19c2bc){
return!_0x435172['pseudos']['empty'](_0x19c2bc);

},'header':function(_0x23fc75){
return _0x4ba8a2['test'](_0x23fc75['nodeName']);

},'input':function(_0x1db90a){
return _0x3399ed['test'](_0x1db90a['nodeName']);

},'button':function(_0xa99fc0){
var _0xb1b8d1=_0xa99fc0['nodeName']['toLowerCase']();
return'input'===_0xb1b8d1&&'button'===_0xa99fc0['type']||'button'===_0xb1b8d1;

},'text':function(_0x4a6211){
var _0x10f903;
return'input'===_0x4a6211['nodeName']['toLowerCase']()&&'text'===_0x4a6211['type']&&(null==(_0x10f903=_0x4a6211['getAttribute']('type'))||'text'===_0x10f903['toLowerCase']());

},'first':_0xd64d1d(function(){
return[0x0];

}),'last':_0xd64d1d(function(_0x51821b,_0x14f5bd){
return[_0x14f5bd-0x1];

}),'eq':_0xd64d1d(function(_0x41fbb5,_0x513986,_0x2d5ea0){
return[0x0>_0x2d5ea0?_0x2d5ea0+_0x513986:_0x2d5ea0];

}),'even':_0xd64d1d(function(_0x20cbcc,_0x4c1f08){
for(var _0x314e49=0x0;
_0x314e49<_0x4c1f08;
_0x314e49+=0x2)_0x20cbcc['push'](_0x314e49);
return _0x20cbcc;

}),'odd':_0xd64d1d(function(_0xa5632a,_0x3ab505){
for(var _0x2540f0=0x1;
_0x2540f0<_0x3ab505;
_0x2540f0+=0x2)_0xa5632a['push'](_0x2540f0);
return _0xa5632a;

}),'lt':_0xd64d1d(function(_0x49ffa7,_0x4e704b,_0x1a6e80){
for(_0x4e704b=0x0>_0x1a6e80?_0x1a6e80+_0x4e704b:_0x1a6e80;
0x0<=--_0x4e704b;
)_0x49ffa7['push'](_0x4e704b);
return _0x49ffa7;

}),'gt':_0xd64d1d(function(_0x1a3e24,_0x35cb11,_0x579e65){
for(_0x579e65=0x0>_0x579e65?_0x579e65+_0x35cb11:_0x579e65;
++_0x579e65<_0x35cb11;
)_0x1a3e24['push'](_0x579e65);
return _0x1a3e24;

})
}
},_0x435172['pseudos']['nth']=_0x435172['pseudos']['eq'];
for(_0x4f509f in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x435172['pseudos'][_0x4f509f]=_0x400c1f(_0x4f509f);
for(_0x4f509f in{
'submit':!0x0,'reset':!0x0
})_0x435172['pseudos'][_0x4f509f]=_0x20b2b0(_0x4f509f);
_0x2f120['prototype']=_0x435172['filters']=_0x435172['pseudos'],_0x435172['setFilters']=new _0x2f120(),_0x5d0ce6=_0x1a784d['tokenize']=function(_0x17f141,_0x4b3846){
var _0x28e4a4,_0x52f434,_0x13174f,_0xc70e44,_0x34e180,_0x111b80,_0x4d15fe;
if(_0x34e180=_0x5e706a[_0x17f141+'\x20'])return _0x4b3846?0x0:_0x34e180['slice'](0x0);
_0x34e180=_0x17f141,_0x111b80=[];
for(_0x4d15fe=_0x435172['preFilter'];
_0x34e180;
){
_0x28e4a4&&!(_0x52f434=_0x1a1cd5['exec'](_0x34e180))||(_0x52f434&&(_0x34e180=_0x34e180['slice'](_0x52f434[0x0]['length'])||_0x34e180),_0x111b80['push'](_0x13174f=[])),_0x28e4a4=!0x1,(_0x52f434=_0x169321['exec'](_0x34e180))&&(_0x28e4a4=_0x52f434['shift'](),_0x13174f['push']({
'value':_0x28e4a4,'type':_0x52f434[0x0]['replace'](_0x2aed48,'\x20')
}),_0x34e180=_0x34e180['slice'](_0x28e4a4['length']));
for(_0xc70e44 in _0x435172['filter'])!(_0x52f434=_0x516711[_0xc70e44]['exec'](_0x34e180))||_0x4d15fe[_0xc70e44]&&!(_0x52f434=_0x4d15fe[_0xc70e44](_0x52f434))||(_0x28e4a4=_0x52f434['shift'](),_0x13174f['push']({
'value':_0x28e4a4,'type':_0xc70e44,'matches':_0x52f434
}),_0x34e180=_0x34e180['slice'](_0x28e4a4['length']));
if(!_0x28e4a4)break;

}return _0x4b3846?_0x34e180['length']:_0x34e180?_0x1a784d['error'](_0x17f141):_0x5e706a(_0x17f141,_0x111b80)['slice'](0x0);

},_0x18cfad=(_0x48eac0=_0x1a784d['compile']=function(_0x2d19d3,_0x567e6c){
var _0x22bb06,_0x5906f7=[],_0x7b76ea=[],_0xaa2b7d=_0x3c254d[_0x2d19d3+'\x20'];
if(!_0xaa2b7d){
_0x567e6c||(_0x567e6c=_0x5d0ce6(_0x2d19d3));
for(_0x22bb06=_0x567e6c['length'];
_0x22bb06--;
)_0xaa2b7d=_0x26d380(_0x567e6c[_0x22bb06]),_0xaa2b7d[_0x215394]?_0x5906f7['push'](_0xaa2b7d):_0x7b76ea['push'](_0xaa2b7d);
_0x22bb06=_0x3c254d;
var _0x25f3e4=0x0<_0x5906f7['length'],_0xd7434=0x0<_0x7b76ea['length'],_0xaa2b7d=function(_0x366c90,_0x250590,_0x452ede,_0x4da8dc,_0x152309){
var _0x42e8e1,_0x48b660,_0x2ecb2e,_0x482574=0x0,_0x25af3f='0',_0x5ecd26=_0x366c90&&[],_0x55bdcc=[],_0x496ab5=_0x191662,_0x3dd060=_0x366c90||_0xd7434&&_0x435172['find']['TAG']('*',_0x152309),_0x340705=_0x4a6c2a+=null==_0x496ab5?0x1:Math['random']()||0.1,_0x207353=_0x3dd060['length'];
for(_0x152309&&(_0x191662=_0x250590===_0x3eb88e||_0x250590||_0x152309);
_0x25af3f!==_0x207353&&null!=(_0x42e8e1=_0x3dd060[_0x25af3f]);
_0x25af3f++){
if(_0xd7434&&_0x42e8e1){
_0x48b660=0x0;
for(_0x250590||_0x42e8e1['ownerDocument']===_0x3eb88e||(_0xef5bb2(_0x42e8e1),_0x452ede=!_0x234d95);
_0x2ecb2e=_0x7b76ea[_0x48b660++];
)if(_0x2ecb2e(_0x42e8e1,_0x250590||_0x3eb88e,_0x452ede)){
_0x4da8dc['push'](_0x42e8e1);
break;

}_0x152309&&(_0x4a6c2a=_0x340705);

}_0x25f3e4&&((_0x42e8e1=!_0x2ecb2e&&_0x42e8e1)&&_0x482574--,_0x366c90&&_0x5ecd26['push'](_0x42e8e1));

}if(_0x482574+=_0x25af3f,_0x25f3e4&&_0x25af3f!==_0x482574){
for(_0x48b660=0x0;
_0x2ecb2e=_0x5906f7[_0x48b660++];
)_0x2ecb2e(_0x5ecd26,_0x55bdcc,_0x250590,_0x452ede);
if(_0x366c90){
if(0x0<_0x482574){
for(;
_0x25af3f--;
)_0x5ecd26[_0x25af3f]||_0x55bdcc[_0x25af3f]||(_0x55bdcc[_0x25af3f]=_0x245259['call'](_0x4da8dc));

}_0x55bdcc=_0x22068a(_0x55bdcc);

}_0x5864e9['apply'](_0x4da8dc,_0x55bdcc),_0x152309&&!_0x366c90&&0x0<_0x55bdcc['length']&&0x1<_0x482574+_0x5906f7['length']&&_0x1a784d['uniqueSort'](_0x4da8dc);

}return _0x152309&&(_0x4a6c2a=_0x340705,_0x191662=_0x496ab5),_0x5ecd26;

},_0xaa2b7d=_0x25f3e4?_0x4a438d(_0xaa2b7d):_0xaa2b7d,_0xaa2b7d=_0x22bb06(_0x2d19d3,_0xaa2b7d);
_0xaa2b7d['selector']=_0x2d19d3;

}return _0xaa2b7d;

},_0x2d5c2b=_0x1a784d['select']=function(_0x40c289,_0xa25eee,_0x298366,_0xf2841d){
var _0x1f328a,_0x5dee18,_0x47cfc9,_0x57e966,_0x5df7ae,_0x1e368a='function'==typeof _0x40c289&&_0x40c289,_0x308fee=!_0xf2841d&&_0x5d0ce6(_0x40c289=_0x1e368a['selector']||_0x40c289);
if(_0x298366=_0x298366||[],0x1===_0x308fee['length']){
if(_0x5dee18=_0x308fee[0x0]=_0x308fee[0x0]['slice'](0x0),0x2<_0x5dee18['length']&&'ID'===(_0x47cfc9=_0x5dee18[0x0])['type']&&0x9===_0xa25eee['nodeType']&&_0x234d95&&_0x435172['relative'][_0x5dee18[0x1]['type']]){
if(_0xa25eee=(_0x435172['find']['ID'](_0x47cfc9['matches'][0x0]['replace'](_0xba1f6d,_0x27e667),_0xa25eee)||[])[0x0],!_0xa25eee)return _0x298366;
_0x1e368a&&(_0xa25eee=_0xa25eee['parentNode']),_0x40c289=_0x40c289['slice'](_0x5dee18['shift']()['value']['length']);

}for(_0x1f328a=_0x516711['needsContext']['test'](_0x40c289)?0x0:_0x5dee18['length'];
_0x1f328a--&&!(_0x47cfc9=_0x5dee18[_0x1f328a],_0x435172['relative'][_0x57e966=_0x47cfc9['type']]);
)if((_0x5df7ae=_0x435172['find'][_0x57e966])&&(_0xf2841d=_0x5df7ae(_0x47cfc9['matches'][0x0]['replace'](_0xba1f6d,_0x27e667),_0x1a123f['test'](_0x5dee18[0x0]['type'])&&_0x44fbda(_0xa25eee['parentNode'])||_0xa25eee))){
if(_0x5dee18['splice'](_0x1f328a,0x1),_0x40c289=_0xf2841d['length']&&_0xb95e71(_0x5dee18),!_0x40c289)return _0x5864e9['apply'](_0x298366,_0xf2841d),_0x298366;
break;

}
}return(_0x1e368a||_0x48eac0(_0x40c289,_0x308fee))(_0xf2841d,_0xa25eee,!_0x234d95,_0x298366,!_0xa25eee||_0x1a123f['test'](_0x40c289)&&_0x44fbda(_0xa25eee['parentNode'])||_0xa25eee),_0x298366;

},_0x324c36['sortStable']=_0x215394['split']('')['sort'](_0x59686f)['join']('')===_0x215394,_0x324c36['detectDuplicates']=!!_0x86b906,_0xef5bb2(),_0x324c36['sortDetached']=_0x18b418(function(_0x22d85f){
return 0x1&_0x22d85f['compareDocumentPosition'](_0x3eb88e['createElement']('fieldset'));

}),_0x18b418(function(_0x32bf56){
return _0x32bf56['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x32bf56['firstChild']['getAttribute']('href');

})||_0x40b957('type|href|height|width',function(_0x444276,_0x2b3b0a,_0x358ee9){
if(!_0x358ee9)return _0x444276['getAttribute'](_0x2b3b0a,'type'===_0x2b3b0a['toLowerCase']()?0x1:0x2);

}),_0x324c36['attributes']&&_0x18b418(function(_0x19aa18){
return _0x19aa18['innerHTML']='<input/>',_0x19aa18['firstChild']['setAttribute']('value',''),''===_0x19aa18['firstChild']['getAttribute']('value');

})||_0x40b957('value',function(_0x1a758d,_0xe00ed8,_0x21378e){
if(!_0x21378e&&'input'===_0x1a758d['nodeName']['toLowerCase']())return _0x1a758d['defaultValue'];

}),_0x18b418(function(_0x223bb){
return null==_0x223bb['getAttribute']('disabled');

})||_0x40b957('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4e5df9,_0x540692,_0x4fab94){
var _0x5196ee;
if(!_0x4fab94)return!0x0===_0x4e5df9[_0x540692]?_0x540692['toLowerCase']():(_0x5196ee=_0x4e5df9['getAttributeNode'](_0x540692))&&_0x5196ee['specified']?_0x5196ee['value']:null;

}),_0x1a784d),_0x34dd7b['find']=_0x18cfad,_0x34dd7b['expr']=_0x18cfad['selectors'],_0x34dd7b['expr'][':']=_0x34dd7b['expr']['pseudos'],_0x34dd7b['uniqueSort']=_0x34dd7b['unique']=_0x18cfad['uniqueSort'],_0x34dd7b['text']=_0x18cfad['getText'],_0x34dd7b['isXMLDoc']=_0x18cfad['isXML'],_0x34dd7b['contains']=_0x18cfad['contains'],_0x34dd7b['escapeSelector']=_0x18cfad['escape'];
var _0x5a1230=function(_0x5d4d07,_0x2ae6d5,_0x3ebc2d){
for(var _0x2b9bad=[],_0x3fd376=void 0x0!==_0x3ebc2d;
(_0x5d4d07=_0x5d4d07[_0x2ae6d5])&&0x9!==_0x5d4d07['nodeType'];
)if(0x1===_0x5d4d07['nodeType']){
if(_0x3fd376&&_0x34dd7b(_0x5d4d07)['is'](_0x3ebc2d))break;
_0x2b9bad['push'](_0x5d4d07);

}return _0x2b9bad;

},_0x43051f=function(_0x18703d,_0x5230bf){
for(var _0x34d469=[];
_0x18703d;
_0x18703d=_0x18703d['nextSibling'])0x1===_0x18703d['nodeType']&&_0x18703d!==_0x5230bf&&_0x34d469['push'](_0x18703d);
return _0x34d469;

},_0x510519=_0x34dd7b['expr']['match']['needsContext'],_0x3b50bc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x24e424=/^.[^:#\[\.,]*$/;
_0x34dd7b['filter']=function(_0x479c60,_0x31a491,_0xe9e638){
var _0x20cd1b=_0x31a491[0x0];
return _0xe9e638&&(_0x479c60=':not('+_0x479c60+')'),0x1===_0x31a491['length']&&0x1===_0x20cd1b['nodeType']?_0x34dd7b['find']['matchesSelector'](_0x20cd1b,_0x479c60)?[_0x20cd1b]:[]:_0x34dd7b['find']['matches'](_0x479c60,_0x34dd7b['grep'](_0x31a491,function(_0x1b654a){
return 0x1===_0x1b654a['nodeType'];

}));

},_0x34dd7b['fn']['extend']({
'find':function(_0x51896c){
var _0x4a771a,_0x5dfe4d,_0x1700b6=this['length'],_0x256619=this;
if('string'!=typeof _0x51896c)return this['pushStack'](_0x34dd7b(_0x51896c)['filter'](function(){
for(_0x4a771a=0x0;
_0x4a771a<_0x1700b6;
_0x4a771a++)if(_0x34dd7b['contains'](_0x256619[_0x4a771a],this))return!0x0;

}));
_0x5dfe4d=this['pushStack']([]);
for(_0x4a771a=0x0;
_0x4a771a<_0x1700b6;
_0x4a771a++)_0x34dd7b['find'](_0x51896c,_0x256619[_0x4a771a],_0x5dfe4d);
return 0x1<_0x1700b6?_0x34dd7b['uniqueSort'](_0x5dfe4d):_0x5dfe4d;

},'filter':function(_0x153909){
return this['pushStack'](_0x4a20b7(this,_0x153909||[],!0x1));

},'not':function(_0x34c598){
return this['pushStack'](_0x4a20b7(this,_0x34c598||[],!0x0));

},'is':function(_0x57d6ce){
return!!_0x4a20b7(this,'string'==typeof _0x57d6ce&&_0x510519['test'](_0x57d6ce)?_0x34dd7b(_0x57d6ce):_0x57d6ce||[],!0x1)['length'];

}
});
var _0x5f0b5c,_0x289744=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x34dd7b['fn']['init']=function(_0x18978d,_0x45091e,_0x2f70c8){
var _0x4b3cb2,_0x50c637;
if(!_0x18978d)return this;
if(_0x2f70c8=_0x2f70c8||_0x5f0b5c,'string'==typeof _0x18978d){
if(_0x4b3cb2='<'===_0x18978d[0x0]&&'>'===_0x18978d[_0x18978d['length']-0x1]&&0x3<=_0x18978d['length']?[null,_0x18978d,null]:_0x289744['exec'](_0x18978d),!_0x4b3cb2||!_0x4b3cb2[0x1]&&_0x45091e)return!_0x45091e||_0x45091e['jquery']?(_0x45091e||_0x2f70c8)['find'](_0x18978d):this['constructor'](_0x45091e)['find'](_0x18978d);
if(_0x4b3cb2[0x1]){
if(_0x45091e=_0x45091e instanceof _0x34dd7b?_0x45091e[0x0]:_0x45091e,_0x34dd7b['merge'](this,_0x34dd7b['parseHTML'](_0x4b3cb2[0x1],_0x45091e&&_0x45091e['nodeType']?_0x45091e['ownerDocument']||_0x45091e:_0x3e8d0d,!0x0)),_0x3b50bc['test'](_0x4b3cb2[0x1])&&_0x34dd7b['isPlainObject'](_0x45091e)){
for(_0x4b3cb2 in _0x45091e)_0x34dd7b['isFunction'](this[_0x4b3cb2])?this[_0x4b3cb2](_0x45091e[_0x4b3cb2]):this['attr'](_0x4b3cb2,_0x45091e[_0x4b3cb2]);

}return this;

}return _0x50c637=_0x3e8d0d['getElementById'](_0x4b3cb2[0x2]),_0x50c637&&(this[0x0]=_0x50c637,this['length']=0x1),this;

}return _0x18978d['nodeType']?(this[0x0]=_0x18978d,this['length']=0x1,this):_0x34dd7b['isFunction'](_0x18978d)?void 0x0!==_0x2f70c8['ready']?_0x2f70c8['ready'](_0x18978d):_0x18978d(_0x34dd7b):_0x34dd7b['makeArray'](_0x18978d,this);

})['prototype']=_0x34dd7b['fn'],_0x5f0b5c=_0x34dd7b(_0x3e8d0d);
var _0x2dc5fa=/^(?:parents|prev(?:Until|All))/,_0x141b20={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x34dd7b['fn']['extend']({
'has':function(_0x4e6af6){
var _0x2ea799=_0x34dd7b(_0x4e6af6,this),_0x14c1c6=_0x2ea799['length'];
return this['filter'](function(){
for(var _0x18c09d=0x0;
_0x18c09d<_0x14c1c6;
_0x18c09d++)if(_0x34dd7b['contains'](this,_0x2ea799[_0x18c09d]))return!0x0;

});

},'closest':function(_0x9758af,_0x530e49){
var _0x3e284b,_0x504b92=0x0,_0x2e2d57=this['length'],_0x283004=[],_0x14b82e='string'!=typeof _0x9758af&&_0x34dd7b(_0x9758af);
if(!_0x510519['test'](_0x9758af)){
for(;
_0x504b92<_0x2e2d57;
_0x504b92++)for(_0x3e284b=this[_0x504b92];
_0x3e284b&&_0x3e284b!==_0x530e49;
_0x3e284b=_0x3e284b['parentNode'])if(0xb>_0x3e284b['nodeType']&&(_0x14b82e?-0x1<_0x14b82e['index'](_0x3e284b):0x1===_0x3e284b['nodeType']&&_0x34dd7b['find']['matchesSelector'](_0x3e284b,_0x9758af))){
_0x283004['push'](_0x3e284b);
break;

}
}return this['pushStack'](0x1<_0x283004['length']?_0x34dd7b['uniqueSort'](_0x283004):_0x283004);

},'index':function(_0x10a64f){
return _0x10a64f?'string'==typeof _0x10a64f?_0x2e885b['call'](_0x34dd7b(_0x10a64f),this[0x0]):_0x2e885b['call'](this,_0x10a64f['jquery']?_0x10a64f[0x0]:_0x10a64f):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x390bc0,_0xf866ec){
return this['pushStack'](_0x34dd7b['uniqueSort'](_0x34dd7b['merge'](this['get'](),_0x34dd7b(_0x390bc0,_0xf866ec))));

},'addBack':function(_0x109a35){
return this['add'](null==_0x109a35?this['prevObject']:this['prevObject']['filter'](_0x109a35));

}
}),_0x34dd7b['each']({
'parent':function(_0x339a46){
return(_0x339a46=_0x339a46['parentNode'])&&0xb!==_0x339a46['nodeType']?_0x339a46:null;

},'parents':function(_0x1025f3){
return _0x5a1230(_0x1025f3,'parentNode');

},'parentsUntil':function(_0xc514bd,_0x2df488,_0xeb460b){
return _0x5a1230(_0xc514bd,'parentNode',_0xeb460b);

},'next':function(_0x3ccfd0){
return _0xdbdf5a(_0x3ccfd0,'nextSibling');

},'prev':function(_0x303752){
return _0xdbdf5a(_0x303752,'previousSibling');

},'nextAll':function(_0x25ab4f){
return _0x5a1230(_0x25ab4f,'nextSibling');

},'prevAll':function(_0x47a2db){
return _0x5a1230(_0x47a2db,'previousSibling');

},'nextUntil':function(_0x21c512,_0x2b82e7,_0x3857e8){
return _0x5a1230(_0x21c512,'nextSibling',_0x3857e8);

},'prevUntil':function(_0x11bd04,_0x50b9d9,_0x2af2b9){
return _0x5a1230(_0x11bd04,'previousSibling',_0x2af2b9);

},'siblings':function(_0x1fdca7){
return _0x43051f((_0x1fdca7['parentNode']||{

})['firstChild'],_0x1fdca7);

},'children':function(_0x30e565){
return _0x43051f(_0x30e565['firstChild']);

},'contents':function(_0x5e6b0a){
return _0x416915(_0x5e6b0a,'iframe')?_0x5e6b0a['contentDocument']:(_0x416915(_0x5e6b0a,'template')&&(_0x5e6b0a=_0x5e6b0a['content']||_0x5e6b0a),_0x34dd7b['merge']([],_0x5e6b0a['childNodes']));

}
},function(_0x3571d2,_0x3e93bb){
_0x34dd7b['fn'][_0x3571d2]=function(_0x749eba,_0x35973a){
var _0xd4e77b=_0x34dd7b['map'](this,_0x3e93bb,_0x749eba);
return'Until'!==_0x3571d2['slice'](-0x5)&&(_0x35973a=_0x749eba),_0x35973a&&'string'==typeof _0x35973a&&(_0xd4e77b=_0x34dd7b['filter'](_0x35973a,_0xd4e77b)),0x1<this['length']&&(_0x141b20[_0x3571d2]||_0x34dd7b['uniqueSort'](_0xd4e77b),_0x2dc5fa['test'](_0x3571d2)&&_0xd4e77b['reverse']()),this['pushStack'](_0xd4e77b);

};

});
var _0xb06546=/[^\x20\t\r\n\f]+/g;
_0x34dd7b['Callbacks']=function(_0x6d115d){
var _0x3bbbfd;
if('string'==typeof _0x6d115d){
var _0x3c4c91={

};
_0x3bbbfd=(_0x34dd7b['each'](_0x6d115d['match'](_0xb06546)||[],function(_0x1fc516,_0x238422){
_0x3c4c91[_0x238422]=!0x0;

}),_0x3c4c91);

}else _0x3bbbfd=_0x34dd7b['extend']({

},_0x6d115d);
_0x6d115d=_0x3bbbfd;
var _0x552f48,_0x5446db,_0x3dffbe,_0x1ffa5c,_0x185541=[],_0x2e3627=[],_0x5f4cab=-0x1,_0xbf765e=function(){
_0x1ffa5c=_0x1ffa5c||_0x6d115d['once'];
for(_0x3dffbe=_0x552f48=!0x0;
_0x2e3627['length'];
_0x5f4cab=-0x1)for(_0x5446db=_0x2e3627['shift']();
++_0x5f4cab<_0x185541['length'];
)!0x1===_0x185541[_0x5f4cab]['apply'](_0x5446db[0x0],_0x5446db[0x1])&&_0x6d115d['stopOnFalse']&&(_0x5f4cab=_0x185541['length'],_0x5446db=!0x1);
_0x6d115d['memory']||(_0x5446db=!0x1),_0x552f48=!0x1,_0x1ffa5c&&(_0x185541=_0x5446db?[]:'');

},_0x4bf715={
'add':function(){
return _0x185541&&(_0x5446db&&!_0x552f48&&(_0x5f4cab=_0x185541['length']-0x1,_0x2e3627['push'](_0x5446db)),function _0x3ed477(_0x4cb3f8){
_0x34dd7b['each'](_0x4cb3f8,function(_0x1b3acb,_0x131e02){
_0x34dd7b['isFunction'](_0x131e02)?_0x6d115d['unique']&&_0x4bf715['has'](_0x131e02)||_0x185541['push'](_0x131e02):_0x131e02&&_0x131e02['length']&&'string'!==_0x34dd7b['type'](_0x131e02)&&_0x3ed477(_0x131e02);

});

}(arguments),_0x5446db&&!_0x552f48&&_0xbf765e()),this;

},'remove':function(){
return _0x34dd7b['each'](arguments,function(_0x44af1d,_0x360d75){
for(var _0x19ac60;
-0x1<(_0x19ac60=_0x34dd7b['inArray'](_0x360d75,_0x185541,_0x19ac60));
)_0x185541['splice'](_0x19ac60,0x1),_0x19ac60<=_0x5f4cab&&_0x5f4cab--;

}),this;

},'has':function(_0x688329){
return _0x688329?-0x1<_0x34dd7b['inArray'](_0x688329,_0x185541):0x0<_0x185541['length'];

},'empty':function(){
return _0x185541&&(_0x185541=[]),this;

},'disable':function(){
return _0x1ffa5c=_0x2e3627=[],_0x185541=_0x5446db='',this;

},'disabled':function(){
return!_0x185541;

},'lock':function(){
return _0x1ffa5c=_0x2e3627=[],_0x5446db||_0x552f48||(_0x185541=_0x5446db=''),this;

},'locked':function(){
return!!_0x1ffa5c;

},'fireWith':function(_0x1fdc2d,_0x1bedf2){
return _0x1ffa5c||(_0x1bedf2=_0x1bedf2||[],_0x1bedf2=[_0x1fdc2d,_0x1bedf2['slice']?_0x1bedf2['slice']():_0x1bedf2],_0x2e3627['push'](_0x1bedf2),_0x552f48||_0xbf765e()),this;

},'fire':function(){
return _0x4bf715['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x3dffbe;

}
};
return _0x4bf715;

},_0x34dd7b['extend']({
'Deferred':function(_0x34dfbb){
var _0x1f9c82=[['notify','progress',_0x34dd7b['Callbacks']('memory'),_0x34dd7b['Callbacks']('memory'),0x2],['resolve','done',_0x34dd7b['Callbacks']('once\x20memory'),_0x34dd7b['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x34dd7b['Callbacks']('once\x20memory'),_0x34dd7b['Callbacks']('once\x20memory'),0x1,'rejected']],_0xc0402f='pending',_0x5f0821={
'state':function(){
return _0xc0402f;

},'always':function(){
return _0x8c0d94['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x592f0d){
return _0x5f0821['then'](null,_0x592f0d);

},'pipe':function(){
var _0x7409a=arguments;
return _0x34dd7b['Deferred'](function(_0x4deb22){
_0x34dd7b['each'](_0x1f9c82,function(_0x51c8ed,_0x1aba6f){
var _0x1a7a18=_0x34dd7b['isFunction'](_0x7409a[_0x1aba6f[0x4]])&&_0x7409a[_0x1aba6f[0x4]];
_0x8c0d94[_0x1aba6f[0x1]](function(){
var _0x5c04bd=_0x1a7a18&&_0x1a7a18['apply'](this,arguments);
_0x5c04bd&&_0x34dd7b['isFunction'](_0x5c04bd['promise'])?_0x5c04bd['promise']()['progress'](_0x4deb22['notify'])['done'](_0x4deb22['resolve'])['fail'](_0x4deb22['reject']):_0x4deb22[_0x1aba6f[0x0]+'With'](this,_0x1a7a18?[_0x5c04bd]:arguments);

});

}),_0x7409a=null;

})['promise']();

},'then':function(_0x428ef2,_0x30bcab,_0x169ad9){
function _0x58c4a0(_0x4b3128,_0x3b4938,_0x1e0747,_0x23a32a){
return function(){
var _0x41a18b=this,_0x498ea0=arguments,_0x3c62d3=function(){
var _0x34ae2d,_0x2c631c;
if(!(_0x4b3128<_0x52ee2e)){
if(_0x34ae2d=_0x1e0747['apply'](_0x41a18b,_0x498ea0),_0x34ae2d===_0x3b4938['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2c631c=_0x34ae2d&&('object'==typeof _0x34ae2d||'function'==typeof _0x34ae2d)&&_0x34ae2d['then'],_0x34dd7b['isFunction'](_0x2c631c)?_0x23a32a?_0x2c631c['call'](_0x34ae2d,_0x58c4a0(_0x52ee2e,_0x3b4938,_0x5c4ebe,_0x23a32a),_0x58c4a0(_0x52ee2e,_0x3b4938,_0x5c73af,_0x23a32a)):(_0x52ee2e++,_0x2c631c['call'](_0x34ae2d,_0x58c4a0(_0x52ee2e,_0x3b4938,_0x5c4ebe,_0x23a32a),_0x58c4a0(_0x52ee2e,_0x3b4938,_0x5c73af,_0x23a32a),_0x58c4a0(_0x52ee2e,_0x3b4938,_0x5c4ebe,_0x3b4938['notifyWith']))):(_0x1e0747!==_0x5c4ebe&&(_0x41a18b=void 0x0,_0x498ea0=[_0x34ae2d]),(_0x23a32a||_0x3b4938['resolveWith'])(_0x41a18b,_0x498ea0));

}
},_0x157fe3=_0x23a32a?_0x3c62d3:function(){
try{
_0x3c62d3();

}catch(_0x24ff5f){
_0x34dd7b['Deferred']['exceptionHook']&&_0x34dd7b['Deferred']['exceptionHook'](_0x24ff5f,_0x157fe3['stackTrace']),_0x4b3128+0x1>=_0x52ee2e&&(_0x1e0747!==_0x5c73af&&(_0x41a18b=void 0x0,_0x498ea0=[_0x24ff5f]),_0x3b4938['rejectWith'](_0x41a18b,_0x498ea0));

}
};
_0x4b3128?_0x157fe3():(_0x34dd7b['Deferred']['getStackHook']&&(_0x157fe3['stackTrace']=_0x34dd7b['Deferred']['getStackHook']()),_0x4fe6e1['setTimeout'](_0x157fe3));

};

}var _0x52ee2e=0x0;
return _0x34dd7b['Deferred'](function(_0x235424){
_0x1f9c82[0x0][0x3]['add'](_0x58c4a0(0x0,_0x235424,_0x34dd7b['isFunction'](_0x169ad9)?_0x169ad9:_0x5c4ebe,_0x235424['notifyWith'])),_0x1f9c82[0x1][0x3]['add'](_0x58c4a0(0x0,_0x235424,_0x34dd7b['isFunction'](_0x428ef2)?_0x428ef2:_0x5c4ebe)),_0x1f9c82[0x2][0x3]['add'](_0x58c4a0(0x0,_0x235424,_0x34dd7b['isFunction'](_0x30bcab)?_0x30bcab:_0x5c73af));

})['promise']();

},'promise':function(_0x5d862a){
return null!=_0x5d862a?_0x34dd7b['extend'](_0x5d862a,_0x5f0821):_0x5f0821;

}
},_0x8c0d94={

};
return _0x34dd7b['each'](_0x1f9c82,function(_0x523578,_0x5315df){
var _0x10fe3a=_0x5315df[0x2],_0x5c9f8a=_0x5315df[0x5];
_0x5f0821[_0x5315df[0x1]]=_0x10fe3a['add'],_0x5c9f8a&&_0x10fe3a['add'](function(){
_0xc0402f=_0x5c9f8a;

},_0x1f9c82[0x3-_0x523578][0x2]['disable'],_0x1f9c82[0x0][0x2]['lock']),_0x10fe3a['add'](_0x5315df[0x3]['fire']),_0x8c0d94[_0x5315df[0x0]]=function(){
return _0x8c0d94[_0x5315df[0x0]+'With'](this===_0x8c0d94?void 0x0:this,arguments),this;

},_0x8c0d94[_0x5315df[0x0]+'With']=_0x10fe3a['fireWith'];

}),_0x5f0821['promise'](_0x8c0d94),_0x34dfbb&&_0x34dfbb['call'](_0x8c0d94,_0x8c0d94),_0x8c0d94;

},'when':function(_0x1a657a){
var _0x9273a0=arguments['length'],_0x4cd184=_0x9273a0,_0x48fbb1=Array(_0x4cd184),_0x354bcf=_0x3a0d60['call'](arguments),_0x122793=_0x34dd7b['Deferred'](),_0x34a471=function(_0x16f01a){
return function(_0x372aeb){
_0x48fbb1[_0x16f01a]=this,_0x354bcf[_0x16f01a]=0x1<arguments['length']?_0x3a0d60['call'](arguments):_0x372aeb,--_0x9273a0||_0x122793['resolveWith'](_0x48fbb1,_0x354bcf);

};

};
if(0x1>=_0x9273a0&&(_0x5d5e52(_0x1a657a,_0x122793['done'](_0x34a471(_0x4cd184))['resolve'],_0x122793['reject'],!_0x9273a0),'pending'===_0x122793['state']()||_0x34dd7b['isFunction'](_0x354bcf[_0x4cd184]&&_0x354bcf[_0x4cd184]['then'])))return _0x122793['then']();
for(;
_0x4cd184--;
)_0x5d5e52(_0x354bcf[_0x4cd184],_0x34a471(_0x4cd184),_0x122793['reject']);
return _0x122793['promise']();

}
});
var _0x4c4410=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x34dd7b['Deferred']['exceptionHook']=function(_0x14787a,_0x395a6c){
_0x4fe6e1['console']&&_0x4fe6e1['console']['warn']&&_0x14787a&&_0x4c4410['test'](_0x14787a['name'])&&_0x4fe6e1['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x14787a['message'],_0x14787a['stack'],_0x395a6c);

},_0x34dd7b['readyException']=function(_0x33b5c8){
_0x4fe6e1['setTimeout'](function(){
throw _0x33b5c8;

});

};
var _0x21dcd6=_0x34dd7b['Deferred']();
_0x34dd7b['fn']['ready']=function(_0x5daa10){
return _0x21dcd6['then'](_0x5daa10)['catch'](function(_0x5ca225){
_0x34dd7b['readyException'](_0x5ca225);

}),this;

},_0x34dd7b['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x24ddb2){
(!0x0===_0x24ddb2?--_0x34dd7b['readyWait']:_0x34dd7b['isReady'])||(_0x34dd7b['isReady']=!0x0,!0x0!==_0x24ddb2&&0x0<--_0x34dd7b['readyWait']||_0x21dcd6['resolveWith'](_0x3e8d0d,[_0x34dd7b]));

}
}),_0x34dd7b['ready']['then']=_0x21dcd6['then'],'complete'===_0x3e8d0d['readyState']||'loading'!==_0x3e8d0d['readyState']&&!_0x3e8d0d['documentElement']['doScroll']?_0x4fe6e1['setTimeout'](_0x34dd7b['ready']):(_0x3e8d0d['addEventListener']('DOMContentLoaded',_0x4d504b),_0x4fe6e1['addEventListener']('load',_0x4d504b));
var _0x36c8ae=function(_0x44e45b,_0x188f54,_0x39251a,_0x437387,_0x19783b,_0x5324c5,_0x3b78cf){
var _0x1f8faf=0x0,_0x10bcc0=_0x44e45b['length'],_0x280990=null==_0x39251a;
if('object'===_0x34dd7b['type'](_0x39251a)){
for(_0x1f8faf in(_0x19783b=!0x0,_0x39251a))_0x36c8ae(_0x44e45b,_0x188f54,_0x1f8faf,_0x39251a[_0x1f8faf],!0x0,_0x5324c5,_0x3b78cf);

}else{
if(void 0x0!==_0x437387&&(_0x19783b=!0x0,_0x34dd7b['isFunction'](_0x437387)||(_0x3b78cf=!0x0),_0x280990&&(_0x3b78cf?(_0x188f54['call'](_0x44e45b,_0x437387),_0x188f54=null):(_0x280990=_0x188f54,_0x188f54=function(_0x150492,_0x51baf2,_0x16d7c5){
return _0x280990['call'](_0x34dd7b(_0x150492),_0x16d7c5);

})),_0x188f54)){
for(;
_0x1f8faf<_0x10bcc0;
_0x1f8faf++)_0x188f54(_0x44e45b[_0x1f8faf],_0x39251a,_0x3b78cf?_0x437387:_0x437387['call'](_0x44e45b[_0x1f8faf],_0x1f8faf,_0x188f54(_0x44e45b[_0x1f8faf],_0x39251a)));

}
}return _0x19783b?_0x44e45b:_0x280990?_0x188f54['call'](_0x44e45b):_0x10bcc0?_0x188f54(_0x44e45b[0x0],_0x39251a):_0x5324c5;

},_0x24a0dc=function(_0x36831b){
return 0x1===_0x36831b['nodeType']||0x9===_0x36831b['nodeType']||!+_0x36831b['nodeType'];

};
_0x45971b['uid']=0x1,_0x45971b['prototype']={
'cache':function(_0x3d9142){
var _0x4286a8=_0x3d9142[this['expando']];
return _0x4286a8||(_0x4286a8={

},_0x24a0dc(_0x3d9142)&&(_0x3d9142['nodeType']?_0x3d9142[this['expando']]=_0x4286a8:Object['defineProperty'](_0x3d9142,this['expando'],{
'value':_0x4286a8,'configurable':!0x0
}))),_0x4286a8;

},'set':function(_0x149bb2,_0x3fab1b,_0x40d131){
var _0x2d4f56;
_0x149bb2=this['cache'](_0x149bb2);
if('string'==typeof _0x3fab1b)_0x149bb2[_0x34dd7b['camelCase'](_0x3fab1b)]=_0x40d131;
else{
for(_0x2d4f56 in _0x3fab1b)_0x149bb2[_0x34dd7b['camelCase'](_0x2d4f56)]=_0x3fab1b[_0x2d4f56];

}return _0x149bb2;

},'get':function(_0x545489,_0x5a7453){
return void 0x0===_0x5a7453?this['cache'](_0x545489):_0x545489[this['expando']]&&_0x545489[this['expando']][_0x34dd7b['camelCase'](_0x5a7453)];

},'access':function(_0x401bc6,_0x1ad634,_0x3e8462){
return void 0x0===_0x1ad634||_0x1ad634&&'string'==typeof _0x1ad634&&void 0x0===_0x3e8462?this['get'](_0x401bc6,_0x1ad634):(this['set'](_0x401bc6,_0x1ad634,_0x3e8462),void 0x0!==_0x3e8462?_0x3e8462:_0x1ad634);

},'remove':function(_0x1ce7bf,_0x29dd35){
var _0x5ba9d8,_0x1a65ab=_0x1ce7bf[this['expando']];
if(void 0x0!==_0x1a65ab){
if(void 0x0!==_0x29dd35){
Array['isArray'](_0x29dd35)?_0x29dd35=_0x29dd35['map'](_0x34dd7b['camelCase']):(_0x29dd35=_0x34dd7b['camelCase'](_0x29dd35),_0x29dd35=_0x29dd35 in _0x1a65ab?[_0x29dd35]:_0x29dd35['match'](_0xb06546)||[]);
for(_0x5ba9d8=_0x29dd35['length'];
_0x5ba9d8--;
)delete _0x1a65ab[_0x29dd35[_0x5ba9d8]];

}(void 0x0===_0x29dd35||_0x34dd7b['isEmptyObject'](_0x1a65ab))&&(_0x1ce7bf['nodeType']?_0x1ce7bf[this['expando']]=void 0x0:delete _0x1ce7bf[this['expando']]);

}
},'hasData':function(_0x5336cb){
return _0x5336cb=_0x5336cb[this['expando']],void 0x0!==_0x5336cb&&!_0x34dd7b['isEmptyObject'](_0x5336cb);

}
};
var _0x307394=new _0x45971b(),_0x2af0c9=new _0x45971b(),_0x26e166=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x14faee=/[A-Z]/g;
_0x34dd7b['extend']({
'hasData':function(_0x4fc384){
return _0x2af0c9['hasData'](_0x4fc384)||_0x307394['hasData'](_0x4fc384);

},'data':function(_0x506448,_0x56751a,_0x15c65d){
return _0x2af0c9['access'](_0x506448,_0x56751a,_0x15c65d);

},'removeData':function(_0x5bb1d2,_0x237f42){
_0x2af0c9['remove'](_0x5bb1d2,_0x237f42);

},'_data':function(_0x7739c9,_0xf4baf0,_0x48e98d){
return _0x307394['access'](_0x7739c9,_0xf4baf0,_0x48e98d);

},'_removeData':function(_0xf3f5bf,_0x5ef64e){
_0x307394['remove'](_0xf3f5bf,_0x5ef64e);

}
}),_0x34dd7b['fn']['extend']({
'data':function(_0x4b685d,_0x3f2228){
var _0x444913,_0x1062b9,_0x36e828,_0x10dd3c=this[0x0],_0x383a3a=_0x10dd3c&&_0x10dd3c['attributes'];
if(void 0x0===_0x4b685d){
if(this['length']&&(_0x36e828=_0x2af0c9['get'](_0x10dd3c),0x1===_0x10dd3c['nodeType']&&!_0x307394['get'](_0x10dd3c,'hasDataAttrs'))){
for(_0x444913=_0x383a3a['length'];
_0x444913--;
)_0x383a3a[_0x444913]&&(_0x1062b9=_0x383a3a[_0x444913]['name'],0x0===_0x1062b9['indexOf']('data-')&&(_0x1062b9=_0x34dd7b['camelCase'](_0x1062b9['slice'](0x5)),_0x4b0bb9(_0x10dd3c,_0x1062b9,_0x36e828[_0x1062b9])));
_0x307394['set'](_0x10dd3c,'hasDataAttrs',!0x0);

}return _0x36e828;

}return'object'==typeof _0x4b685d?this['each'](function(){
_0x2af0c9['set'](this,_0x4b685d);

}):_0x36c8ae(this,function(_0x2250f9){
var _0x4c9214;
if(_0x10dd3c&&void 0x0===_0x2250f9){
if((_0x4c9214=_0x2af0c9['get'](_0x10dd3c,_0x4b685d),void 0x0!==_0x4c9214)||(_0x4c9214=_0x4b0bb9(_0x10dd3c,_0x4b685d),void 0x0!==_0x4c9214))return _0x4c9214;

}else this['each'](function(){
_0x2af0c9['set'](this,_0x4b685d,_0x2250f9);

});

},null,_0x3f2228,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x17b50e){
return this['each'](function(){
_0x2af0c9['remove'](this,_0x17b50e);

});

}
}),_0x34dd7b['extend']({
'queue':function(_0x1fe227,_0x510098,_0x37bfa8){
var _0x1b390f;
if(_0x1fe227)return _0x510098=(_0x510098||'fx')+'queue',_0x1b390f=_0x307394['get'](_0x1fe227,_0x510098),_0x37bfa8&&(!_0x1b390f||Array['isArray'](_0x37bfa8)?_0x1b390f=_0x307394['access'](_0x1fe227,_0x510098,_0x34dd7b['makeArray'](_0x37bfa8)):_0x1b390f['push'](_0x37bfa8)),_0x1b390f||[];

},'dequeue':function(_0x11a3a0,_0x5b0f60){
_0x5b0f60=_0x5b0f60||'fx';
var _0x2b0fb9=_0x34dd7b['queue'](_0x11a3a0,_0x5b0f60),_0x17eed2=_0x2b0fb9['length'],_0x2d3f1b=_0x2b0fb9['shift'](),_0x12933b=_0x34dd7b['_queueHooks'](_0x11a3a0,_0x5b0f60),_0x4e088b=function(){
_0x34dd7b['dequeue'](_0x11a3a0,_0x5b0f60);

};
'inprogress'===_0x2d3f1b&&(_0x2d3f1b=_0x2b0fb9['shift'](),_0x17eed2--),_0x2d3f1b&&('fx'===_0x5b0f60&&_0x2b0fb9['unshift']('inprogress'),delete _0x12933b['stop'],_0x2d3f1b['call'](_0x11a3a0,_0x4e088b,_0x12933b)),!_0x17eed2&&_0x12933b&&_0x12933b['empty']['fire']();

},'_queueHooks':function(_0x2e4964,_0x2f0064){
var _0x4ce78c=_0x2f0064+'queueHooks';
return _0x307394['get'](_0x2e4964,_0x4ce78c)||_0x307394['access'](_0x2e4964,_0x4ce78c,{
'empty':_0x34dd7b['Callbacks']('once\x20memory')['add'](function(){
_0x307394['remove'](_0x2e4964,[_0x2f0064+'queue',_0x4ce78c]);

})
});

}
}),_0x34dd7b['fn']['extend']({
'queue':function(_0xf54736,_0x194d83){
var _0x4107e9=0x2;
return'string'!=typeof _0xf54736&&(_0x194d83=_0xf54736,_0xf54736='fx',_0x4107e9--),arguments['length']<_0x4107e9?_0x34dd7b['queue'](this[0x0],_0xf54736):void 0x0===_0x194d83?this:this['each'](function(){
var _0x544f74=_0x34dd7b['queue'](this,_0xf54736,_0x194d83);
_0x34dd7b['_queueHooks'](this,_0xf54736),'fx'===_0xf54736&&'inprogress'!==_0x544f74[0x0]&&_0x34dd7b['dequeue'](this,_0xf54736);

});

},'dequeue':function(_0x3c790d){
return this['each'](function(){
_0x34dd7b['dequeue'](this,_0x3c790d);

});

},'clearQueue':function(_0x31ab00){
return this['queue'](_0x31ab00||'fx',[]);

},'promise':function(_0x218d6e,_0x26d064){
var _0x362e84,_0x4abfb4=0x1,_0x312e53=_0x34dd7b['Deferred'](),_0x36ba90=this,_0x19b611=this['length'],_0x285f74=function(){
--_0x4abfb4||_0x312e53['resolveWith'](_0x36ba90,[_0x36ba90]);

};
'string'!=typeof _0x218d6e&&(_0x26d064=_0x218d6e,_0x218d6e=void 0x0);
for(_0x218d6e=_0x218d6e||'fx';
_0x19b611--;
)(_0x362e84=_0x307394['get'](_0x36ba90[_0x19b611],_0x218d6e+'queueHooks'))&&_0x362e84['empty']&&(_0x4abfb4++,_0x362e84['empty']['add'](_0x285f74));
return _0x285f74(),_0x312e53['promise'](_0x26d064);

}
});
var _0x1f1a8e=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x186b0e=RegExp('^(?:([+-])=|)('+_0x1f1a8e+')([a-z%]*)$','i'),_0x519d48=['Top','Right','Bottom','Left'],_0xb412af=function(_0x21ca45,_0x2984b8){
return _0x21ca45=_0x2984b8||_0x21ca45,'none'===_0x21ca45['style']['display']||''===_0x21ca45['style']['display']&&_0x34dd7b['contains'](_0x21ca45['ownerDocument'],_0x21ca45)&&'none'===_0x34dd7b['css'](_0x21ca45,'display');

},_0x652231=function(_0x1cd848,_0x5457c3,_0x22c6aa,_0x2d6a84){
var _0x18c806,_0x2b31fb={

};
for(_0x18c806 in _0x5457c3)_0x2b31fb[_0x18c806]=_0x1cd848['style'][_0x18c806],_0x1cd848['style'][_0x18c806]=_0x5457c3[_0x18c806];
_0x22c6aa=_0x22c6aa['apply'](_0x1cd848,_0x2d6a84||[]);
for(_0x18c806 in _0x5457c3)_0x1cd848['style'][_0x18c806]=_0x2b31fb[_0x18c806];
return _0x22c6aa;

},_0x515f91={

};
_0x34dd7b['fn']['extend']({
'show':function(){
return _0x54cc05(this,!0x0);

},'hide':function(){
return _0x54cc05(this);

},'toggle':function(_0x5a7593){
return'boolean'==typeof _0x5a7593?_0x5a7593?this['show']():this['hide']():this['each'](function(){
_0xb412af(this)?_0x34dd7b(this)['show']():_0x34dd7b(this)['hide']();

});

}
});
var _0x523005=/^(?:checkbox|radio)$/i,_0x184de9=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x30447e=/^$|\/(?:java|ecma)script/i,_0x596523={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x596523['optgroup']=_0x596523['option'],_0x596523['tbody']=_0x596523['tfoot']=_0x596523['colgroup']=_0x596523['caption']=_0x596523['thead'],_0x596523['th']=_0x596523['td'];
var _0x152bff=/<|&#?\w+;
/,_0x2f559e=_0x3e8d0d['createDocumentFragment']()['appendChild'](_0x3e8d0d['createElement']('div')),_0xe592d7=_0x3e8d0d['createElement']('input');
_0xe592d7['setAttribute']('type','radio'),_0xe592d7['setAttribute']('checked','checked'),_0xe592d7['setAttribute']('name','t'),_0x2f559e['appendChild'](_0xe592d7),_0x52e202['checkClone']=_0x2f559e['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x2f559e['innerHTML']='<textarea>x</textarea>',_0x52e202['noCloneChecked']=!!_0x2f559e['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x381dce=_0x3e8d0d['documentElement'],_0x1fc1b1=/^key/,_0x254806=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x14cce8=/^([^.]*)(?:\.(.+)|)/;
_0x34dd7b['event']={
'global':{

},'add':function(_0x520607,_0x5d3d49,_0x2eac6d,_0x676370,_0x47f669){
var _0x516900,_0x38b1a5,_0x24ca2c,_0x22907b,_0x1cc65f,_0x454b57,_0x3e8201,_0x4a5e5c,_0x5e4612,_0x6c38e2;
if(_0x1cc65f=_0x307394['get'](_0x520607)){
_0x2eac6d['handler']&&(_0x516900=_0x2eac6d,_0x2eac6d=_0x516900['handler'],_0x47f669=_0x516900['selector']),_0x47f669&&_0x34dd7b['find']['matchesSelector'](_0x381dce,_0x47f669),_0x2eac6d['guid']||(_0x2eac6d['guid']=_0x34dd7b['guid']++),(_0x22907b=_0x1cc65f['events'])||(_0x22907b=_0x1cc65f['events']={

}),(_0x38b1a5=_0x1cc65f['handle'])||(_0x38b1a5=_0x1cc65f['handle']=function(_0x20f990){
return'undefined'!=typeof _0x34dd7b&&_0x34dd7b['event']['triggered']!==_0x20f990['type']?_0x34dd7b['event']['dispatch']['apply'](_0x520607,arguments):void 0x0;

}),_0x5d3d49=(_0x5d3d49||'')['match'](_0xb06546)||[''];
for(_0x1cc65f=_0x5d3d49['length'];
_0x1cc65f--;
)_0x24ca2c=_0x14cce8['exec'](_0x5d3d49[_0x1cc65f])||[],_0x5e4612=_0x6c38e2=_0x24ca2c[0x1],_0x24ca2c=(_0x24ca2c[0x2]||'')['split']('.')['sort'](),_0x5e4612&&(_0x3e8201=_0x34dd7b['event']['special'][_0x5e4612]||{

},_0x5e4612=(_0x47f669?_0x3e8201['delegateType']:_0x3e8201['bindType'])||_0x5e4612,_0x3e8201=_0x34dd7b['event']['special'][_0x5e4612]||{

},_0x454b57=_0x34dd7b['extend']({
'type':_0x5e4612,'origType':_0x6c38e2,'data':_0x676370,'handler':_0x2eac6d,'guid':_0x2eac6d['guid'],'selector':_0x47f669,'needsContext':_0x47f669&&_0x34dd7b['expr']['match']['needsContext']['test'](_0x47f669),'namespace':_0x24ca2c['join']('.')
},_0x516900),(_0x4a5e5c=_0x22907b[_0x5e4612])||(_0x4a5e5c=_0x22907b[_0x5e4612]=[],_0x4a5e5c['delegateCount']=0x0,_0x3e8201['setup']&&!0x1!==_0x3e8201['setup']['call'](_0x520607,_0x676370,_0x24ca2c,_0x38b1a5)||_0x520607['addEventListener']&&_0x520607['addEventListener'](_0x5e4612,_0x38b1a5)),_0x3e8201['add']&&(_0x3e8201['add']['call'](_0x520607,_0x454b57),_0x454b57['handler']['guid']||(_0x454b57['handler']['guid']=_0x2eac6d['guid'])),_0x47f669?_0x4a5e5c['splice'](_0x4a5e5c['delegateCount']++,0x0,_0x454b57):_0x4a5e5c['push'](_0x454b57),_0x34dd7b['event']['global'][_0x5e4612]=!0x0);

}
},'remove':function(_0x4a2ed5,_0x4692e7,_0x2e641a,_0x186b8f,_0x405714){
var _0x38c7d5,_0x3c9eb0,_0x5bfa0f,_0x48270d,_0x2b727f,_0x2cdde5,_0x3dcb30,_0x5c0499,_0x54c565,_0x2fe1b1,_0x45709c,_0x4aa38b=_0x307394['hasData'](_0x4a2ed5)&&_0x307394['get'](_0x4a2ed5);
if(_0x4aa38b&&(_0x48270d=_0x4aa38b['events'])){
_0x4692e7=(_0x4692e7||'')['match'](_0xb06546)||[''];
for(_0x2b727f=_0x4692e7['length'];
_0x2b727f--;
)if(_0x5bfa0f=_0x14cce8['exec'](_0x4692e7[_0x2b727f])||[],_0x54c565=_0x45709c=_0x5bfa0f[0x1],_0x2fe1b1=(_0x5bfa0f[0x2]||'')['split']('.')['sort'](),_0x54c565){
_0x3dcb30=_0x34dd7b['event']['special'][_0x54c565]||{

},_0x54c565=(_0x186b8f?_0x3dcb30['delegateType']:_0x3dcb30['bindType'])||_0x54c565,_0x5c0499=_0x48270d[_0x54c565]||[],_0x5bfa0f=_0x5bfa0f[0x2]&&RegExp('(^|\x5c.)'+_0x2fe1b1['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x3c9eb0=_0x38c7d5=_0x5c0499['length'];
_0x38c7d5--;
)_0x2cdde5=_0x5c0499[_0x38c7d5],!_0x405714&&_0x45709c!==_0x2cdde5['origType']||_0x2e641a&&_0x2e641a['guid']!==_0x2cdde5['guid']||_0x5bfa0f&&!_0x5bfa0f['test'](_0x2cdde5['namespace'])||_0x186b8f&&_0x186b8f!==_0x2cdde5['selector']&&('**'!==_0x186b8f||!_0x2cdde5['selector'])||(_0x5c0499['splice'](_0x38c7d5,0x1),_0x2cdde5['selector']&&_0x5c0499['delegateCount']--,_0x3dcb30['remove']&&_0x3dcb30['remove']['call'](_0x4a2ed5,_0x2cdde5));
_0x3c9eb0&&!_0x5c0499['length']&&(_0x3dcb30['teardown']&&!0x1!==_0x3dcb30['teardown']['call'](_0x4a2ed5,_0x2fe1b1,_0x4aa38b['handle'])||_0x34dd7b['removeEvent'](_0x4a2ed5,_0x54c565,_0x4aa38b['handle']),delete _0x48270d[_0x54c565]);

}else{
for(_0x54c565 in _0x48270d)_0x34dd7b['event']['remove'](_0x4a2ed5,_0x54c565+_0x4692e7[_0x2b727f],_0x2e641a,_0x186b8f,!0x0);

}_0x34dd7b['isEmptyObject'](_0x48270d)&&_0x307394['remove'](_0x4a2ed5,'handle\x20events');

}
},'dispatch':function(_0x181a15){
var _0x25ab57=_0x34dd7b['event']['fix'](_0x181a15),_0x559863,_0x555764,_0x229229,_0x2d5526,_0x4639d9,_0x2aeed7,_0x1a8d54=Array(arguments['length']);
_0x555764=(_0x307394['get'](this,'events')||{

})[_0x25ab57['type']]||[];
var _0x5377a0=_0x34dd7b['event']['special'][_0x25ab57['type']]||{

};
_0x1a8d54[0x0]=_0x25ab57;
for(_0x559863=0x1;
_0x559863<arguments['length'];
_0x559863++)_0x1a8d54[_0x559863]=arguments[_0x559863];
if(_0x25ab57['delegateTarget']=this,!_0x5377a0['preDispatch']||!0x1!==_0x5377a0['preDispatch']['call'](this,_0x25ab57)){
_0x2aeed7=_0x34dd7b['event']['handlers']['call'](this,_0x25ab57,_0x555764);
for(_0x559863=0x0;
(_0x2d5526=_0x2aeed7[_0x559863++])&&!_0x25ab57['isPropagationStopped']();
){
_0x25ab57['currentTarget']=_0x2d5526['elem'];
for(_0x555764=0x0;
(_0x4639d9=_0x2d5526['handlers'][_0x555764++])&&!_0x25ab57['isImmediatePropagationStopped']();
)_0x25ab57['rnamespace']&&!_0x25ab57['rnamespace']['test'](_0x4639d9['namespace'])||(_0x25ab57['handleObj']=_0x4639d9,_0x25ab57['data']=_0x4639d9['data'],_0x229229=((_0x34dd7b['event']['special'][_0x4639d9['origType']]||{

})['handle']||_0x4639d9['handler'])['apply'](_0x2d5526['elem'],_0x1a8d54),void 0x0!==_0x229229&&!0x1===(_0x25ab57['result']=_0x229229)&&(_0x25ab57['preventDefault'](),_0x25ab57['stopPropagation']()));

}return _0x5377a0['postDispatch']&&_0x5377a0['postDispatch']['call'](this,_0x25ab57),_0x25ab57['result'];

}
},'handlers':function(_0x399b13,_0x548742){
var _0x6bec94,_0x9c6615,_0x5b2217,_0x35966d,_0x2f400e,_0x43d309=[],_0x101fa9=_0x548742['delegateCount'],_0x4679fb=_0x399b13['target'];
if(_0x101fa9&&_0x4679fb['nodeType']&&!('click'===_0x399b13['type']&&0x1<=_0x399b13['button'])){
for(;
_0x4679fb!==this;
_0x4679fb=_0x4679fb['parentNode']||this)if(0x1===_0x4679fb['nodeType']&&('click'!==_0x399b13['type']||!0x0!==_0x4679fb['disabled'])){
_0x35966d=[],_0x2f400e={

};
for(_0x6bec94=0x0;
_0x6bec94<_0x101fa9;
_0x6bec94++)_0x9c6615=_0x548742[_0x6bec94],_0x5b2217=_0x9c6615['selector']+'\x20',void 0x0===_0x2f400e[_0x5b2217]&&(_0x2f400e[_0x5b2217]=_0x9c6615['needsContext']?-0x1<_0x34dd7b(_0x5b2217,this)['index'](_0x4679fb):_0x34dd7b['find'](_0x5b2217,this,null,[_0x4679fb])['length']),_0x2f400e[_0x5b2217]&&_0x35966d['push'](_0x9c6615);
_0x35966d['length']&&_0x43d309['push']({
'elem':_0x4679fb,'handlers':_0x35966d
});

}
}return _0x4679fb=this,_0x101fa9<_0x548742['length']&&_0x43d309['push']({
'elem':_0x4679fb,'handlers':_0x548742['slice'](_0x101fa9)
}),_0x43d309;

},'addProp':function(_0x1546e9,_0x14ec4e){
Object['defineProperty'](_0x34dd7b['Event']['prototype'],_0x1546e9,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x34dd7b['isFunction'](_0x14ec4e)?function(){
if(this['originalEvent'])return _0x14ec4e(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x1546e9];

},'set':function(_0x26a957){
Object['defineProperty'](this,_0x1546e9,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x26a957
});

}
});

},'fix':function(_0x45c256){
return _0x45c256[_0x34dd7b['expando']]?_0x45c256:new _0x34dd7b['Event'](_0x45c256);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x1fab46()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x1fab46()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x416915(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x28d182){
return _0x416915(_0x28d182['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x491be6){
void 0x0!==_0x491be6['result']&&_0x491be6['originalEvent']&&(_0x491be6['originalEvent']['returnValue']=_0x491be6['result']);

}
}
}
},_0x34dd7b['removeEvent']=function(_0x3190aa,_0x190d9d,_0x3b48db){
_0x3190aa['removeEventListener']&&_0x3190aa['removeEventListener'](_0x190d9d,_0x3b48db);

},_0x34dd7b['Event']=function(_0x43396d,_0x113e58){
return this instanceof _0x34dd7b['Event']?(_0x43396d&&_0x43396d['type']?(this['originalEvent']=_0x43396d,this['type']=_0x43396d['type'],this['isDefaultPrevented']=_0x43396d['defaultPrevented']||void 0x0===_0x43396d['defaultPrevented']&&!0x1===_0x43396d['returnValue']?_0xb7f5b7:_0x42d08a,this['target']=_0x43396d['target']&&0x3===_0x43396d['target']['nodeType']?_0x43396d['target']['parentNode']:_0x43396d['target'],this['currentTarget']=_0x43396d['currentTarget'],this['relatedTarget']=_0x43396d['relatedTarget']):this['type']=_0x43396d,_0x113e58&&_0x34dd7b['extend'](this,_0x113e58),this['timeStamp']=_0x43396d&&_0x43396d['timeStamp']||_0x34dd7b['now'](),void(this[_0x34dd7b['expando']]=!0x0)):new _0x34dd7b['Event'](_0x43396d,_0x113e58);

},_0x34dd7b['Event']['prototype']={
'constructor':_0x34dd7b['Event'],'isDefaultPrevented':_0x42d08a,'isPropagationStopped':_0x42d08a,'isImmediatePropagationStopped':_0x42d08a,'isSimulated':!0x1,'preventDefault':function(){
var _0x157cf7=this['originalEvent'];
this['isDefaultPrevented']=_0xb7f5b7,_0x157cf7&&!this['isSimulated']&&_0x157cf7['preventDefault']();

},'stopPropagation':function(){
var _0x93593e=this['originalEvent'];
this['isPropagationStopped']=_0xb7f5b7,_0x93593e&&!this['isSimulated']&&_0x93593e['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3ac795=this['originalEvent'];
this['isImmediatePropagationStopped']=_0xb7f5b7,_0x3ac795&&!this['isSimulated']&&_0x3ac795['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x34dd7b['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x2bc9eb){
var _0x22e6db=_0x2bc9eb['button'];
return null==_0x2bc9eb['which']&&_0x1fc1b1['test'](_0x2bc9eb['type'])?null!=_0x2bc9eb['charCode']?_0x2bc9eb['charCode']:_0x2bc9eb['keyCode']:!_0x2bc9eb['which']&&void 0x0!==_0x22e6db&&_0x254806['test'](_0x2bc9eb['type'])?0x1&_0x22e6db?0x1:0x2&_0x22e6db?0x3:0x4&_0x22e6db?0x2:0x0:_0x2bc9eb['which'];

}
},_0x34dd7b['event']['addProp']),_0x34dd7b['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3af721,_0x29fc1d){
_0x34dd7b['event']['special'][_0x3af721]={
'delegateType':_0x29fc1d,'bindType':_0x29fc1d,'handle':function(_0x21fcea){
var _0x110c2b,_0x502de8=_0x21fcea['relatedTarget'],_0x5777b9=_0x21fcea['handleObj'];
return _0x502de8&&(_0x502de8===this||_0x34dd7b['contains'](this,_0x502de8))||(_0x21fcea['type']=_0x5777b9['origType'],_0x110c2b=_0x5777b9['handler']['apply'](this,arguments),_0x21fcea['type']=_0x29fc1d),_0x110c2b;

}
};

}),_0x34dd7b['fn']['extend']({
'on':function(_0x34b51d,_0x59bd47,_0x4fa005,_0x4a69ac){
return _0xb72139(this,_0x34b51d,_0x59bd47,_0x4fa005,_0x4a69ac);

},'one':function(_0x43bcbd,_0x11d143,_0x1da084,_0x345b0f){
return _0xb72139(this,_0x43bcbd,_0x11d143,_0x1da084,_0x345b0f,0x1);

},'off':function(_0x35df55,_0x544dce,_0x1381ab){
var _0x167d8e,_0x11f090;
if(_0x35df55&&_0x35df55['preventDefault']&&_0x35df55['handleObj'])return _0x167d8e=_0x35df55['handleObj'],_0x34dd7b(_0x35df55['delegateTarget'])['off'](_0x167d8e['namespace']?_0x167d8e['origType']+'.'+_0x167d8e['namespace']:_0x167d8e['origType'],_0x167d8e['selector'],_0x167d8e['handler']),this;
if('object'==typeof _0x35df55){
for(_0x11f090 in _0x35df55)this['off'](_0x11f090,_0x544dce,_0x35df55[_0x11f090]);
return this;

}return!0x1!==_0x544dce&&'function'!=typeof _0x544dce||(_0x1381ab=_0x544dce,_0x544dce=void 0x0),!0x1===_0x1381ab&&(_0x1381ab=_0x42d08a),this['each'](function(){
_0x34dd7b['event']['remove'](this,_0x35df55,_0x1381ab,_0x544dce);

});

}
});
var _0x396701=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x4215ae=/<script|<style|<link/i,_0x45f971=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x593d71=/^true\/(.*)/,_0x18e134=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x34dd7b['extend']({
'htmlPrefilter':function(_0x1ba4eb){
return _0x1ba4eb['replace'](_0x396701,'<$1></$2>');

},'clone':function(_0x5f12b3,_0x1c9d30,_0x2a5948){
var _0x2da64b,_0x232f38,_0x3ceb2e,_0x697a43,_0x49c743=_0x5f12b3['cloneNode'](!0x0),_0x2a4d12=_0x34dd7b['contains'](_0x5f12b3['ownerDocument'],_0x5f12b3);
if(!_0x52e202['noCloneChecked']&&!(0x1!==_0x5f12b3['nodeType']&&0xb!==_0x5f12b3['nodeType']||_0x34dd7b['isXMLDoc'](_0x5f12b3))){
_0x697a43=_0x578b92(_0x49c743),_0x3ceb2e=_0x578b92(_0x5f12b3),_0x2da64b=0x0;
for(_0x232f38=_0x3ceb2e['length'];
_0x2da64b<_0x232f38;
_0x2da64b++){
var _0x4b746e=_0x3ceb2e[_0x2da64b],_0x3384af=_0x697a43[_0x2da64b],_0x2bf694=_0x3384af['nodeName']['toLowerCase']();
'input'===_0x2bf694&&_0x523005['test'](_0x4b746e['type'])?_0x3384af['checked']=_0x4b746e['checked']:'input'!==_0x2bf694&&'textarea'!==_0x2bf694||(_0x3384af['defaultValue']=_0x4b746e['defaultValue']);

}
}if(_0x1c9d30){
if(_0x2a5948){
_0x3ceb2e=_0x3ceb2e||_0x578b92(_0x5f12b3),_0x697a43=_0x697a43||_0x578b92(_0x49c743),_0x2da64b=0x0;
for(_0x232f38=_0x3ceb2e['length'];
_0x2da64b<_0x232f38;
_0x2da64b++)_0x3dcf86(_0x3ceb2e[_0x2da64b],_0x697a43[_0x2da64b]);

}else _0x3dcf86(_0x5f12b3,_0x49c743);

}return _0x697a43=_0x578b92(_0x49c743,'script'),0x0<_0x697a43['length']&&_0x5bb3bc(_0x697a43,!_0x2a4d12&&_0x578b92(_0x5f12b3,'script')),_0x49c743;

},'cleanData':function(_0x3a3b42){
for(var _0x4fd830,_0x1c1ad7,_0x54f385,_0x54a84f=_0x34dd7b['event']['special'],_0x125760=0x0;
void 0x0!==(_0x1c1ad7=_0x3a3b42[_0x125760]);
_0x125760++)if(_0x24a0dc(_0x1c1ad7)){
if(_0x4fd830=_0x1c1ad7[_0x307394['expando']]){
if(_0x4fd830['events']){
for(_0x54f385 in _0x4fd830['events'])_0x54a84f[_0x54f385]?_0x34dd7b['event']['remove'](_0x1c1ad7,_0x54f385):_0x34dd7b['removeEvent'](_0x1c1ad7,_0x54f385,_0x4fd830['handle']);

}_0x1c1ad7[_0x307394['expando']]=void 0x0;

}_0x1c1ad7[_0x2af0c9['expando']]&&(_0x1c1ad7[_0x2af0c9['expando']]=void 0x0);

}
}
}),_0x34dd7b['fn']['extend']({
'detach':function(_0x4efbd6){
return _0x5487b8(this,_0x4efbd6,!0x0);

},'remove':function(_0x3632dd){
return _0x5487b8(this,_0x3632dd);

},'text':function(_0x155320){
return _0x36c8ae(this,function(_0x514f33){
return void 0x0===_0x514f33?_0x34dd7b['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x514f33);

});

},null,_0x155320,arguments['length']);

},'append':function(){
return _0x1381a3(this,arguments,function(_0x23555e){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x3eaf01(this,_0x23555e)['appendChild'](_0x23555e);

});

},'prepend':function(){
return _0x1381a3(this,arguments,function(_0x1b5f0d){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x3951ba=_0x3eaf01(this,_0x1b5f0d);
_0x3951ba['insertBefore'](_0x1b5f0d,_0x3951ba['firstChild']);

}
});

},'before':function(){
return _0x1381a3(this,arguments,function(_0x1a65c8){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1a65c8,this);

});

},'after':function(){
return _0x1381a3(this,arguments,function(_0x87014b){
this['parentNode']&&this['parentNode']['insertBefore'](_0x87014b,this['nextSibling']);

});

},'empty':function(){
for(var _0x15dff4,_0x48133d=0x0;
null!=(_0x15dff4=this[_0x48133d]);
_0x48133d++)0x1===_0x15dff4['nodeType']&&(_0x34dd7b['cleanData'](_0x578b92(_0x15dff4,!0x1)),_0x15dff4['textContent']='');
return this;

},'clone':function(_0x15e65f,_0x11d90a){
return _0x15e65f=null!=_0x15e65f&&_0x15e65f,_0x11d90a=null==_0x11d90a?_0x15e65f:_0x11d90a,this['map'](function(){
return _0x34dd7b['clone'](this,_0x15e65f,_0x11d90a);

});

},'html':function(_0x55aaa0){
return _0x36c8ae(this,function(_0x3afaa8){
var _0x55da40=this[0x0]||{

},_0x106d3f=0x0,_0x57b9c6=this['length'];
if(void 0x0===_0x3afaa8&&0x1===_0x55da40['nodeType'])return _0x55da40['innerHTML'];
if('string'==typeof _0x3afaa8&&!_0x4215ae['test'](_0x3afaa8)&&!_0x596523[(_0x184de9['exec'](_0x3afaa8)||['',''])[0x1]['toLowerCase']()]){
_0x3afaa8=_0x34dd7b['htmlPrefilter'](_0x3afaa8);
try{
for(;
_0x106d3f<_0x57b9c6;
_0x106d3f++)_0x55da40=this[_0x106d3f]||{

},0x1===_0x55da40['nodeType']&&(_0x34dd7b['cleanData'](_0x578b92(_0x55da40,!0x1)),_0x55da40['innerHTML']=_0x3afaa8);
_0x55da40=0x0;

}catch(_0x23d5cc){

}
}_0x55da40&&this['empty']()['append'](_0x3afaa8);

},null,_0x55aaa0,arguments['length']);

},'replaceWith':function(){
var _0x4bbbc1=[];
return _0x1381a3(this,arguments,function(_0x363ee5){
var _0x5e6909=this['parentNode'];
0x0>_0x34dd7b['inArray'](this,_0x4bbbc1)&&(_0x34dd7b['cleanData'](_0x578b92(this)),_0x5e6909&&_0x5e6909['replaceChild'](_0x363ee5,this));

},_0x4bbbc1);

}
}),_0x34dd7b['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x3b111b,_0x5edad3){
_0x34dd7b['fn'][_0x3b111b]=function(_0x488d9f){
for(var _0x5d366d=[],_0x24517e=_0x34dd7b(_0x488d9f),_0x306e78=_0x24517e['length']-0x1,_0x563460=0x0;
_0x563460<=_0x306e78;
_0x563460++)_0x488d9f=_0x563460===_0x306e78?this:this['clone'](!0x0),_0x34dd7b(_0x24517e[_0x563460])[_0x5edad3](_0x488d9f),_0x413664['apply'](_0x5d366d,_0x488d9f['get']());
return this['pushStack'](_0x5d366d);

};

});
var _0x33ae82=/^margin/,_0x550183=RegExp('^('+_0x1f1a8e+')(?!px)[a-z%]+$','i'),_0x4d620f=function(_0x5986d1){
var _0x211e8e=_0x5986d1['ownerDocument']['defaultView'];
return _0x211e8e&&_0x211e8e['opener']||(_0x211e8e=_0x4fe6e1),_0x211e8e['getComputedStyle'](_0x5986d1);

},_0x417db0=function(){
if(_0x323e8f){
_0x323e8f['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x323e8f['innerHTML']='',_0x381dce['appendChild'](_0x55d39e);
var _0x589a7a=_0x4fe6e1['getComputedStyle'](_0x323e8f);
_0x1eae0a='1%'!==_0x589a7a['top'],_0x30f858='2px'===_0x589a7a['marginLeft'],_0x8a33e8='4px'===_0x589a7a['width'],_0x323e8f['style']['marginRight']='50%',_0x3e38d4='4px'===_0x589a7a['marginRight'],_0x381dce['removeChild'](_0x55d39e),_0x323e8f=null;

}
},_0x1eae0a,_0x8a33e8,_0x3e38d4,_0x30f858,_0x55d39e=_0x3e8d0d['createElement']('div'),_0x323e8f=_0x3e8d0d['createElement']('div');
_0x323e8f['style']&&(_0x323e8f['style']['backgroundClip']='content-box',_0x323e8f['cloneNode'](!0x0)['style']['backgroundClip']='',_0x52e202['clearCloneStyle']='content-box'===_0x323e8f['style']['backgroundClip'],_0x55d39e['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x55d39e['appendChild'](_0x323e8f),_0x34dd7b['extend'](_0x52e202,{
'pixelPosition':function(){
return _0x417db0(),_0x1eae0a;

},'boxSizingReliable':function(){
return _0x417db0(),_0x8a33e8;

},'pixelMarginRight':function(){
return _0x417db0(),_0x3e38d4;

},'reliableMarginLeft':function(){
return _0x417db0(),_0x30f858;

}
})),!0x0;
var _0x3183e9=/^(none|table(?!-c[ea]).+)/,_0xbe8067=/^--/,_0x343f39={
'position':'absolute','visibility':'hidden','display':'block'
},_0x12b540={
'letterSpacing':'0','fontWeight':'400'
},_0x3325ef=['Webkit','Moz','ms'],_0x4750cd=_0x3e8d0d['createElement']('div')['style'];
_0x34dd7b['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x50f9b3,_0x2d5c07){
if(_0x2d5c07){
var _0x199324=_0x4095f0(_0x50f9b3,'opacity');
return''===_0x199324?'1':_0x199324;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x1798af,_0x1c0810,_0x25aa50,_0x327302){
if(_0x1798af&&0x3!==_0x1798af['nodeType']&&0x8!==_0x1798af['nodeType']&&_0x1798af['style']){
var _0x265fa4,_0x5631fd,_0x574f36,_0x352b1a=_0x34dd7b['camelCase'](_0x1c0810),_0x49742a=_0xbe8067['test'](_0x1c0810),_0x1ef1c2=_0x1798af['style'];
return _0x49742a||(_0x1c0810=_0x4ad616(_0x352b1a)),_0x574f36=_0x34dd7b['cssHooks'][_0x1c0810]||_0x34dd7b['cssHooks'][_0x352b1a],void 0x0===_0x25aa50?_0x574f36&&'get'in _0x574f36&&void 0x0!==(_0x265fa4=_0x574f36['get'](_0x1798af,!0x1,_0x327302))?_0x265fa4:_0x1ef1c2[_0x1c0810]:(_0x5631fd=typeof _0x25aa50,'string'===_0x5631fd&&(_0x265fa4=_0x186b0e['exec'](_0x25aa50))&&_0x265fa4[0x1]&&(_0x25aa50=_0x477e37(_0x1798af,_0x1c0810,_0x265fa4),_0x5631fd='number'),null!=_0x25aa50&&_0x25aa50===_0x25aa50&&('number'===_0x5631fd&&(_0x25aa50+=_0x265fa4&&_0x265fa4[0x3]||(_0x34dd7b['cssNumber'][_0x352b1a]?'':'px')),_0x52e202['clearCloneStyle']||''!==_0x25aa50||0x0!==_0x1c0810['indexOf']('background')||(_0x1ef1c2[_0x1c0810]='inherit'),_0x574f36&&'set'in _0x574f36&&void 0x0===(_0x25aa50=_0x574f36['set'](_0x1798af,_0x25aa50,_0x327302))||(_0x49742a?_0x1ef1c2['setProperty'](_0x1c0810,_0x25aa50):_0x1ef1c2[_0x1c0810]=_0x25aa50)),void 0x0);

}
},'css':function(_0x1e7e6a,_0x4e969a,_0x3dd1c9,_0xf5d55e){
var _0x30333b,_0x46f309,_0x40197a,_0x58c774=_0x34dd7b['camelCase'](_0x4e969a);
return _0xbe8067['test'](_0x4e969a)||(_0x4e969a=_0x4ad616(_0x58c774)),_0x40197a=_0x34dd7b['cssHooks'][_0x4e969a]||_0x34dd7b['cssHooks'][_0x58c774],_0x40197a&&'get'in _0x40197a&&(_0x30333b=_0x40197a['get'](_0x1e7e6a,!0x0,_0x3dd1c9)),void 0x0===_0x30333b&&(_0x30333b=_0x4095f0(_0x1e7e6a,_0x4e969a,_0xf5d55e)),'normal'===_0x30333b&&_0x4e969a in _0x12b540&&(_0x30333b=_0x12b540[_0x4e969a]),''===_0x3dd1c9||_0x3dd1c9?(_0x46f309=parseFloat(_0x30333b),!0x0===_0x3dd1c9||isFinite(_0x46f309)?_0x46f309||0x0:_0x30333b):_0x30333b;

}
}),_0x34dd7b['each'](['height','width'],function(_0x11ec5f,_0x47417e){
_0x34dd7b['cssHooks'][_0x47417e]={
'get':function(_0x2ff624,_0x16fb7b,_0x5d5ea7){
if(_0x16fb7b)return!_0x3183e9['test'](_0x34dd7b['css'](_0x2ff624,'display'))||_0x2ff624['getClientRects']()['length']&&_0x2ff624['getBoundingClientRect']()['width']?_0x45719c(_0x2ff624,_0x47417e,_0x5d5ea7):_0x652231(_0x2ff624,_0x343f39,function(){
return _0x45719c(_0x2ff624,_0x47417e,_0x5d5ea7);

});

},'set':function(_0x25e14f,_0x462273,_0xa2be52){
var _0x13c036,_0x1b01a4=_0xa2be52&&_0x4d620f(_0x25e14f);
return _0xa2be52=_0xa2be52&&_0x45f2b6(_0x25e14f,_0x47417e,_0xa2be52,'border-box'===_0x34dd7b['css'](_0x25e14f,'boxSizing',!0x1,_0x1b01a4),_0x1b01a4),(_0xa2be52&&(_0x13c036=_0x186b0e['exec'](_0x462273))&&'px'!==(_0x13c036[0x3]||'px')&&(_0x25e14f['style'][_0x47417e]=_0x462273,_0x462273=_0x34dd7b['css'](_0x25e14f,_0x47417e)),_0x35b3ef(_0x25e14f,_0x462273,_0xa2be52));

}
};

}),_0x34dd7b['cssHooks']['marginLeft']=_0x42db46(_0x52e202['reliableMarginLeft'],function(_0x392a72,_0x297821){
if(_0x297821)return(parseFloat(_0x4095f0(_0x392a72,'marginLeft'))||_0x392a72['getBoundingClientRect']()['left']-_0x652231(_0x392a72,{
'marginLeft':0x0
},function(){
return _0x392a72['getBoundingClientRect']()['left'];

}))+'px';

}),_0x34dd7b['each']({
'margin':'','padding':'','border':'Width'
},function(_0x464820,_0x52cfaf){
_0x34dd7b['cssHooks'][_0x464820+_0x52cfaf]={
'expand':function(_0x261100){
var _0x27d6ee=0x0,_0x3a0d0a={

};
for(_0x261100='string'==typeof _0x261100?_0x261100['split']('\x20'):[_0x261100];
0x4>_0x27d6ee;
_0x27d6ee++)_0x3a0d0a[_0x464820+_0x519d48[_0x27d6ee]+_0x52cfaf]=_0x261100[_0x27d6ee]||_0x261100[_0x27d6ee-0x2]||_0x261100[0x0];
return _0x3a0d0a;

}
},_0x33ae82['test'](_0x464820)||(_0x34dd7b['cssHooks'][_0x464820+_0x52cfaf]['set']=_0x35b3ef);

}),_0x34dd7b['fn']['extend']({
'css':function(_0x6de439,_0x52b882){
return _0x36c8ae(this,function(_0x34ec84,_0x5dcfd8,_0x572d24){
var _0x33e6d4,_0x4b7972={

},_0x5c6418=0x0;
if(Array['isArray'](_0x5dcfd8)){
_0x572d24=_0x4d620f(_0x34ec84);
for(_0x33e6d4=_0x5dcfd8['length'];
_0x5c6418<_0x33e6d4;
_0x5c6418++)_0x4b7972[_0x5dcfd8[_0x5c6418]]=_0x34dd7b['css'](_0x34ec84,_0x5dcfd8[_0x5c6418],!0x1,_0x572d24);
return _0x4b7972;

}return void 0x0!==_0x572d24?_0x34dd7b['style'](_0x34ec84,_0x5dcfd8,_0x572d24):_0x34dd7b['css'](_0x34ec84,_0x5dcfd8);

},_0x6de439,_0x52b882,0x1<arguments['length']);

}
}),_0x34dd7b['Tween']=_0x5098b1,_0x5098b1['prototype']={
'constructor':_0x5098b1,'init':function(_0x51cd12,_0x1e9f23,_0x1aa71b,_0x219810,_0x1ab159,_0x6527c0){
this['elem']=_0x51cd12,this['prop']=_0x1aa71b,this['easing']=_0x1ab159||_0x34dd7b['easing']['_default'],this['options']=_0x1e9f23,this['start']=this['now']=this['cur'](),this['end']=_0x219810,this['unit']=_0x6527c0||(_0x34dd7b['cssNumber'][_0x1aa71b]?'':'px');

},'cur':function(){
var _0x4e3e78=_0x5098b1['propHooks'][this['prop']];
return _0x4e3e78&&_0x4e3e78['get']?_0x4e3e78['get'](this):_0x5098b1['propHooks']['_default']['get'](this);

},'run':function(_0xedc5aa){
var _0x2ff688,_0x276fef=_0x5098b1['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x2ff688=_0x34dd7b['easing'][this['easing']](_0xedc5aa,this['options']['duration']*_0xedc5aa,0x0,0x1,this['options']['duration']):this['pos']=_0x2ff688=_0xedc5aa,this['now']=(this['end']-this['start'])*_0x2ff688+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x276fef&&_0x276fef['set']?_0x276fef['set'](this):_0x5098b1['propHooks']['_default']['set'](this),this;

}
},_0x5098b1['prototype']['init']['prototype']=_0x5098b1['prototype'],_0x5098b1['propHooks']={
'_default':{
'get':function(_0x331817){
var _0x44c23d;
return 0x1!==_0x331817['elem']['nodeType']||null!=_0x331817['elem'][_0x331817['prop']]&&null==_0x331817['elem']['style'][_0x331817['prop']]?_0x331817['elem'][_0x331817['prop']]:(_0x44c23d=_0x34dd7b['css'](_0x331817['elem'],_0x331817['prop'],''),_0x44c23d&&'auto'!==_0x44c23d?_0x44c23d:0x0);

},'set':function(_0x50e882){
_0x34dd7b['fx']['step'][_0x50e882['prop']]?_0x34dd7b['fx']['step'][_0x50e882['prop']](_0x50e882):0x1!==_0x50e882['elem']['nodeType']||null==_0x50e882['elem']['style'][_0x34dd7b['cssProps'][_0x50e882['prop']]]&&!_0x34dd7b['cssHooks'][_0x50e882['prop']]?_0x50e882['elem'][_0x50e882['prop']]=_0x50e882['now']:_0x34dd7b['style'](_0x50e882['elem'],_0x50e882['prop'],_0x50e882['now']+_0x50e882['unit']);

}
}
},_0x5098b1['propHooks']['scrollTop']=_0x5098b1['propHooks']['scrollLeft']={
'set':function(_0x3da2c9){
_0x3da2c9['elem']['nodeType']&&_0x3da2c9['elem']['parentNode']&&(_0x3da2c9['elem'][_0x3da2c9['prop']]=_0x3da2c9['now']);

}
},_0x34dd7b['easing']={
'linear':function(_0x6957a7){
return _0x6957a7;

},'swing':function(_0x3fe5f0){
return 0.5-Math['cos'](_0x3fe5f0*Math['PI'])/0x2;

},'_default':'swing'
},_0x34dd7b['fx']=_0x5098b1['prototype']['init'],_0x34dd7b['fx']['step']={

};
var _0x5c9ce3,_0x3f49eb,_0x164ac3=/^(?:toggle|show|hide)$/,_0x229d11=/queueHooks$/;
_0x34dd7b['Animation']=_0x34dd7b['extend'](_0x2f66a0,{
'tweeners':{
'*':[function(_0x401fb5,_0x1699ec){
var _0x2bfd2e=this['createTween'](_0x401fb5,_0x1699ec);
return _0x477e37(_0x2bfd2e['elem'],_0x401fb5,_0x186b0e['exec'](_0x1699ec),_0x2bfd2e),_0x2bfd2e;

}]
},'tweener':function(_0x10e5e9,_0x28b749){
_0x34dd7b['isFunction'](_0x10e5e9)?(_0x28b749=_0x10e5e9,_0x10e5e9=['*']):_0x10e5e9=_0x10e5e9['match'](_0xb06546);
for(var _0x88830e,_0x5bb23f=0x0,_0x1d5d89=_0x10e5e9['length'];
_0x5bb23f<_0x1d5d89;
_0x5bb23f++)_0x88830e=_0x10e5e9[_0x5bb23f],_0x2f66a0['tweeners'][_0x88830e]=_0x2f66a0['tweeners'][_0x88830e]||[],_0x2f66a0['tweeners'][_0x88830e]['unshift'](_0x28b749);

},'prefilters':[function(_0x5ca4fe,_0x2fa90a,_0x48d176){
var _0x2fbe2a,_0x27ba9d,_0x588e84,_0x5c9926,_0x23c7b3,_0x43f6c8,_0x337838,_0x2029c5,_0xdbdccd='width'in _0x2fa90a||'height'in _0x2fa90a,_0x182733=this,_0x3feb2e={

},_0x2e49b6=_0x5ca4fe['style'],_0x4b9b28=_0x5ca4fe['nodeType']&&_0xb412af(_0x5ca4fe),_0x58c37e=_0x307394['get'](_0x5ca4fe,'fxshow');
_0x48d176['queue']||(_0x5c9926=_0x34dd7b['_queueHooks'](_0x5ca4fe,'fx'),null==_0x5c9926['unqueued']&&(_0x5c9926['unqueued']=0x0,_0x23c7b3=_0x5c9926['empty']['fire'],_0x5c9926['empty']['fire']=function(){
_0x5c9926['unqueued']||_0x23c7b3();

}),_0x5c9926['unqueued']++,_0x182733['always'](function(){
_0x182733['always'](function(){
_0x5c9926['unqueued']--,_0x34dd7b['queue'](_0x5ca4fe,'fx')['length']||_0x5c9926['empty']['fire']();

});

}));
for(_0x2fbe2a in _0x2fa90a)if(_0x27ba9d=_0x2fa90a[_0x2fbe2a],_0x164ac3['test'](_0x27ba9d)){
if(delete _0x2fa90a[_0x2fbe2a],_0x588e84=_0x588e84||'toggle'===_0x27ba9d,_0x27ba9d===(_0x4b9b28?'hide':'show')){
if('show'!==_0x27ba9d||!_0x58c37e||void 0x0===_0x58c37e[_0x2fbe2a])continue;
_0x4b9b28=!0x0;

}_0x3feb2e[_0x2fbe2a]=_0x58c37e&&_0x58c37e[_0x2fbe2a]||_0x34dd7b['style'](_0x5ca4fe,_0x2fbe2a);

}if(_0x43f6c8=!_0x34dd7b['isEmptyObject'](_0x2fa90a),_0x43f6c8||!_0x34dd7b['isEmptyObject'](_0x3feb2e)){
for(_0x2fbe2a in(_0xdbdccd&&0x1===_0x5ca4fe['nodeType']&&(_0x48d176['overflow']=[_0x2e49b6['overflow'],_0x2e49b6['overflowX'],_0x2e49b6['overflowY']],_0x337838=_0x58c37e&&_0x58c37e['display'],null==_0x337838&&(_0x337838=_0x307394['get'](_0x5ca4fe,'display')),_0x2029c5=_0x34dd7b['css'](_0x5ca4fe,'display'),'none'===_0x2029c5&&(_0x337838?_0x2029c5=_0x337838:(_0x54cc05([_0x5ca4fe],!0x0),_0x337838=_0x5ca4fe['style']['display']||_0x337838,_0x2029c5=_0x34dd7b['css'](_0x5ca4fe,'display'),_0x54cc05([_0x5ca4fe]))),('inline'===_0x2029c5||'inline-block'===_0x2029c5&&null!=_0x337838)&&'none'===_0x34dd7b['css'](_0x5ca4fe,'float')&&(_0x43f6c8||(_0x182733['done'](function(){
_0x2e49b6['display']=_0x337838;

}),null==_0x337838&&(_0x2029c5=_0x2e49b6['display'],_0x337838='none'===_0x2029c5?'':_0x2029c5)),_0x2e49b6['display']='inline-block')),_0x48d176['overflow']&&(_0x2e49b6['overflow']='hidden',_0x182733['always'](function(){
_0x2e49b6['overflow']=_0x48d176['overflow'][0x0],_0x2e49b6['overflowX']=_0x48d176['overflow'][0x1],_0x2e49b6['overflowY']=_0x48d176['overflow'][0x2];

})),_0x43f6c8=!0x1,_0x3feb2e))_0x43f6c8||(_0x58c37e?'hidden'in _0x58c37e&&(_0x4b9b28=_0x58c37e['hidden']):_0x58c37e=_0x307394['access'](_0x5ca4fe,'fxshow',{
'display':_0x337838
}),_0x588e84&&(_0x58c37e['hidden']=!_0x4b9b28),_0x4b9b28&&_0x54cc05([_0x5ca4fe],!0x0),_0x182733['done'](function(){
_0x4b9b28||_0x54cc05([_0x5ca4fe]),_0x307394['remove'](_0x5ca4fe,'fxshow');
for(_0x2fbe2a in _0x3feb2e)_0x34dd7b['style'](_0x5ca4fe,_0x2fbe2a,_0x3feb2e[_0x2fbe2a]);

})),_0x43f6c8=_0x107c5e(_0x4b9b28?_0x58c37e[_0x2fbe2a]:0x0,_0x2fbe2a,_0x182733),_0x2fbe2a in _0x58c37e||(_0x58c37e[_0x2fbe2a]=_0x43f6c8['start'],_0x4b9b28&&(_0x43f6c8['end']=_0x43f6c8['start'],_0x43f6c8['start']=0x0));

}
}],'prefilter':function(_0x4cfaa2,_0x21a154){
_0x21a154?_0x2f66a0['prefilters']['unshift'](_0x4cfaa2):_0x2f66a0['prefilters']['push'](_0x4cfaa2);

}
}),_0x34dd7b['speed']=function(_0xe62bf4,_0x5ca7cc,_0x1b37cb){
var _0x249439=_0xe62bf4&&'object'==typeof _0xe62bf4?_0x34dd7b['extend']({

},_0xe62bf4):{
'complete':_0x1b37cb||!_0x1b37cb&&_0x5ca7cc||_0x34dd7b['isFunction'](_0xe62bf4)&&_0xe62bf4,'duration':_0xe62bf4,'easing':_0x1b37cb&&_0x5ca7cc||_0x5ca7cc&&!_0x34dd7b['isFunction'](_0x5ca7cc)&&_0x5ca7cc
};
return _0x34dd7b['fx']['off']?_0x249439['duration']=0x0:'number'!=typeof _0x249439['duration']&&(_0x249439['duration']in _0x34dd7b['fx']['speeds']?_0x249439['duration']=_0x34dd7b['fx']['speeds'][_0x249439['duration']]:_0x249439['duration']=_0x34dd7b['fx']['speeds']['_default']),null!=_0x249439['queue']&&!0x0!==_0x249439['queue']||(_0x249439['queue']='fx'),_0x249439['old']=_0x249439['complete'],_0x249439['complete']=function(){
_0x34dd7b['isFunction'](_0x249439['old'])&&_0x249439['old']['call'](this),_0x249439['queue']&&_0x34dd7b['dequeue'](this,_0x249439['queue']);

},_0x249439;

},_0x34dd7b['fn']['extend']({
'fadeTo':function(_0x1fea55,_0x27b904,_0x4e7713,_0x586b1e){
return this['filter'](_0xb412af)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x27b904
},_0x1fea55,_0x4e7713,_0x586b1e);

},'animate':function(_0x3a92d9,_0x4f12d0,_0x17589f,_0x14c8c0){
var _0x1fabc6=_0x34dd7b['isEmptyObject'](_0x3a92d9),_0x59a390=_0x34dd7b['speed'](_0x4f12d0,_0x17589f,_0x14c8c0);
return _0x4f12d0=function(){
var _0x4cf190=_0x2f66a0(this,_0x34dd7b['extend']({

},_0x3a92d9),_0x59a390);
(_0x1fabc6||_0x307394['get'](this,'finish'))&&_0x4cf190['stop'](!0x0);

},(_0x4f12d0['finish']=_0x4f12d0,_0x1fabc6||!0x1===_0x59a390['queue']?this['each'](_0x4f12d0):this['queue'](_0x59a390['queue'],_0x4f12d0));

},'stop':function(_0x10dfb9,_0x4444d9,_0x272b16){
var _0x1e1309=function(_0x2dfaa5){
var _0x1d2562=_0x2dfaa5['stop'];
delete _0x2dfaa5['stop'],_0x1d2562(_0x272b16);

};
return'string'!=typeof _0x10dfb9&&(_0x272b16=_0x4444d9,_0x4444d9=_0x10dfb9,_0x10dfb9=void 0x0),_0x4444d9&&!0x1!==_0x10dfb9&&this['queue'](_0x10dfb9||'fx',[]),this['each'](function(){
var _0x2a7911=!0x0,_0x3213ef=null!=_0x10dfb9&&_0x10dfb9+'queueHooks',_0x138611=_0x34dd7b['timers'],_0x4a64e5=_0x307394['get'](this);
if(_0x3213ef)_0x4a64e5[_0x3213ef]&&_0x4a64e5[_0x3213ef]['stop']&&_0x1e1309(_0x4a64e5[_0x3213ef]);
else{
for(_0x3213ef in _0x4a64e5)_0x4a64e5[_0x3213ef]&&_0x4a64e5[_0x3213ef]['stop']&&_0x229d11['test'](_0x3213ef)&&_0x1e1309(_0x4a64e5[_0x3213ef]);

}for(_0x3213ef=_0x138611['length'];
_0x3213ef--;
)_0x138611[_0x3213ef]['elem']!==this||null!=_0x10dfb9&&_0x138611[_0x3213ef]['queue']!==_0x10dfb9||(_0x138611[_0x3213ef]['anim']['stop'](_0x272b16),_0x2a7911=!0x1,_0x138611['splice'](_0x3213ef,0x1));
!_0x2a7911&&_0x272b16||_0x34dd7b['dequeue'](this,_0x10dfb9);

});

},'finish':function(_0x250553){
return!0x1!==_0x250553&&(_0x250553=_0x250553||'fx'),this['each'](function(){
var _0x5551a8,_0x2b965d=_0x307394['get'](this),_0x5ef990=_0x2b965d[_0x250553+'queue'];
_0x5551a8=_0x2b965d[_0x250553+'queueHooks'];
var _0x285f07=_0x34dd7b['timers'],_0x20a1f2=_0x5ef990?_0x5ef990['length']:0x0;
_0x2b965d['finish']=!0x0,_0x34dd7b['queue'](this,_0x250553,[]),_0x5551a8&&_0x5551a8['stop']&&_0x5551a8['stop']['call'](this,!0x0);
for(_0x5551a8=_0x285f07['length'];
_0x5551a8--;
)_0x285f07[_0x5551a8]['elem']===this&&_0x285f07[_0x5551a8]['queue']===_0x250553&&(_0x285f07[_0x5551a8]['anim']['stop'](!0x0),_0x285f07['splice'](_0x5551a8,0x1));
for(_0x5551a8=0x0;
_0x5551a8<_0x20a1f2;
_0x5551a8++)_0x5ef990[_0x5551a8]&&_0x5ef990[_0x5551a8]['finish']&&_0x5ef990[_0x5551a8]['finish']['call'](this);
delete _0x2b965d['finish'];

});

}
}),_0x34dd7b['each'](['toggle','show','hide'],function(_0x1124ce,_0x4e56f4){
var _0x345ba3=_0x34dd7b['fn'][_0x4e56f4];
_0x34dd7b['fn'][_0x4e56f4]=function(_0x14cb27,_0x2fd568,_0x130567){
return null==_0x14cb27||'boolean'==typeof _0x14cb27?_0x345ba3['apply'](this,arguments):this['animate'](_0x20f484(_0x4e56f4,!0x0),_0x14cb27,_0x2fd568,_0x130567);

};

}),_0x34dd7b['each']({
'slideDown':_0x20f484('show'),'slideUp':_0x20f484('hide'),'slideToggle':_0x20f484('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x729039,_0x33c950){
_0x34dd7b['fn'][_0x729039]=function(_0x36564a,_0x38b284,_0x4eb02b){
return this['animate'](_0x33c950,_0x36564a,_0x38b284,_0x4eb02b);

};

}),_0x34dd7b['timers']=[],_0x34dd7b['fx']['tick']=function(){
var _0x164665,_0x469d46=0x0,_0xd8d930=_0x34dd7b['timers'];
for(_0x5c9ce3=_0x34dd7b['now']();
_0x469d46<_0xd8d930['length'];
_0x469d46++)_0x164665=_0xd8d930[_0x469d46],_0x164665()||_0xd8d930[_0x469d46]!==_0x164665||_0xd8d930['splice'](_0x469d46--,0x1);
_0xd8d930['length']||_0x34dd7b['fx']['stop'](),_0x5c9ce3=void 0x0;

},_0x34dd7b['fx']['timer']=function(_0x5953dc){
_0x34dd7b['timers']['push'](_0x5953dc),_0x34dd7b['fx']['start']();

},_0x34dd7b['fx']['interval']=0xd,_0x34dd7b['fx']['start']=function(){
_0x3f49eb||(_0x3f49eb=!0x0,_0x8dda1e());

},_0x34dd7b['fx']['stop']=function(){
_0x3f49eb=null;

},_0x34dd7b['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x34dd7b['fn']['delay']=function(_0x50fd3a,_0x3df5ac){
return _0x50fd3a=_0x34dd7b['fx']?_0x34dd7b['fx']['speeds'][_0x50fd3a]||_0x50fd3a:_0x50fd3a,_0x3df5ac=_0x3df5ac||'fx',this['queue'](_0x3df5ac,function(_0x16c11d,_0x8bd86a){
var _0x4fef71=_0x4fe6e1['setTimeout'](_0x16c11d,_0x50fd3a);
_0x8bd86a['stop']=function(){
_0x4fe6e1['clearTimeout'](_0x4fef71);

};

});

};
var _0x141f23=_0x3e8d0d['createElement']('input'),_0x127b28=_0x3e8d0d['createElement']('select')['appendChild'](_0x3e8d0d['createElement']('option'));
_0x141f23['type']='checkbox',_0x52e202['checkOn']=''!==_0x141f23['value'],_0x52e202['optSelected']=_0x127b28['selected'],_0x141f23=_0x3e8d0d['createElement']('input'),_0x141f23['value']='t',_0x141f23['type']='radio',_0x52e202['radioValue']='t'===_0x141f23['value'];
var _0x5dc75f,_0x1b762c=_0x34dd7b['expr']['attrHandle'];
_0x34dd7b['fn']['extend']({
'attr':function(_0x199842,_0xf931d2){
return _0x36c8ae(this,_0x34dd7b['attr'],_0x199842,_0xf931d2,0x1<arguments['length']);

},'removeAttr':function(_0x6d932c){
return this['each'](function(){
_0x34dd7b['removeAttr'](this,_0x6d932c);

});

}
}),_0x34dd7b['extend']({
'attr':function(_0x405b1f,_0x3d33ab,_0x203bb9){
var _0x1ce339,_0x122547,_0x31b869=_0x405b1f['nodeType'];
if(0x3!==_0x31b869&&0x8!==_0x31b869&&0x2!==_0x31b869)return'undefined'==typeof _0x405b1f['getAttribute']?_0x34dd7b['prop'](_0x405b1f,_0x3d33ab,_0x203bb9):(0x1===_0x31b869&&_0x34dd7b['isXMLDoc'](_0x405b1f)||(_0x122547=_0x34dd7b['attrHooks'][_0x3d33ab['toLowerCase']()]||(_0x34dd7b['expr']['match']['bool']['test'](_0x3d33ab)?_0x5dc75f:void 0x0)),void 0x0!==_0x203bb9?null===_0x203bb9?void _0x34dd7b['removeAttr'](_0x405b1f,_0x3d33ab):_0x122547&&'set'in _0x122547&&void 0x0!==(_0x1ce339=_0x122547['set'](_0x405b1f,_0x203bb9,_0x3d33ab))?_0x1ce339:(_0x405b1f['setAttribute'](_0x3d33ab,_0x203bb9+''),_0x203bb9):_0x122547&&'get'in _0x122547&&null!==(_0x1ce339=_0x122547['get'](_0x405b1f,_0x3d33ab))?_0x1ce339:(_0x1ce339=_0x34dd7b['find']['attr'](_0x405b1f,_0x3d33ab),null==_0x1ce339?void 0x0:_0x1ce339));

},'attrHooks':{
'type':{
'set':function(_0x581fa4,_0xd93f81){
if(!_0x52e202['radioValue']&&'radio'===_0xd93f81&&_0x416915(_0x581fa4,'input')){
var _0x3842f5=_0x581fa4['value'];
return _0x581fa4['setAttribute']('type',_0xd93f81),_0x3842f5&&(_0x581fa4['value']=_0x3842f5),_0xd93f81;

}
}
}
},'removeAttr':function(_0x140d43,_0x735c23){
var _0x12a408,_0x327a8c=0x0,_0x1d2cea=_0x735c23&&_0x735c23['match'](_0xb06546);
if(_0x1d2cea&&0x1===_0x140d43['nodeType']){
for(;
_0x12a408=_0x1d2cea[_0x327a8c++];
)_0x140d43['removeAttribute'](_0x12a408);

}
}
}),_0x5dc75f={
'set':function(_0x1327e0,_0x28313d,_0x1bfa1b){
return!0x1===_0x28313d?_0x34dd7b['removeAttr'](_0x1327e0,_0x1bfa1b):_0x1327e0['setAttribute'](_0x1bfa1b,_0x1bfa1b),_0x1bfa1b;

}
},_0x34dd7b['each'](_0x34dd7b['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x504a50,_0x177b12){
var _0x59fab6=_0x1b762c[_0x177b12]||_0x34dd7b['find']['attr'];
_0x1b762c[_0x177b12]=function(_0x26afee,_0x31f639,_0x1e1fa4){
var _0x1ace2f,_0x2563fc,_0x1792f8=_0x31f639['toLowerCase']();
return _0x1e1fa4||(_0x2563fc=_0x1b762c[_0x1792f8],_0x1b762c[_0x1792f8]=_0x1ace2f,_0x1ace2f=null!=_0x59fab6(_0x26afee,_0x31f639,_0x1e1fa4)?_0x1792f8:null,_0x1b762c[_0x1792f8]=_0x2563fc),_0x1ace2f;

};

});
var _0x530b5d=/^(?:input|select|textarea|button)$/i,_0x3e5280=/^(?:a|area)$/i;
_0x34dd7b['fn']['extend']({
'prop':function(_0x329c74,_0x590a22){
return _0x36c8ae(this,_0x34dd7b['prop'],_0x329c74,_0x590a22,0x1<arguments['length']);

},'removeProp':function(_0x34f440){
return this['each'](function(){
delete this[_0x34dd7b['propFix'][_0x34f440]||_0x34f440];

});

}
}),_0x34dd7b['extend']({
'prop':function(_0x28ecad,_0x1f7a80,_0x11b56a){
var _0x4f1f7,_0x2aa58b,_0x5d64f8=_0x28ecad['nodeType'];
if(0x3!==_0x5d64f8&&0x8!==_0x5d64f8&&0x2!==_0x5d64f8)return 0x1===_0x5d64f8&&_0x34dd7b['isXMLDoc'](_0x28ecad)||(_0x1f7a80=_0x34dd7b['propFix'][_0x1f7a80]||_0x1f7a80,_0x2aa58b=_0x34dd7b['propHooks'][_0x1f7a80]),void 0x0!==_0x11b56a?_0x2aa58b&&'set'in _0x2aa58b&&void 0x0!==(_0x4f1f7=_0x2aa58b['set'](_0x28ecad,_0x11b56a,_0x1f7a80))?_0x4f1f7:_0x28ecad[_0x1f7a80]=_0x11b56a:_0x2aa58b&&'get'in _0x2aa58b&&null!==(_0x4f1f7=_0x2aa58b['get'](_0x28ecad,_0x1f7a80))?_0x4f1f7:_0x28ecad[_0x1f7a80];

},'propHooks':{
'tabIndex':{
'get':function(_0x3e02ab){
var _0x21a036=_0x34dd7b['find']['attr'](_0x3e02ab,'tabindex');
return _0x21a036?parseInt(_0x21a036,0xa):_0x530b5d['test'](_0x3e02ab['nodeName'])||_0x3e5280['test'](_0x3e02ab['nodeName'])&&_0x3e02ab['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x52e202['optSelected']||(_0x34dd7b['propHooks']['selected']={
'get':function(_0x2fe8ee){
return _0x2fe8ee=_0x2fe8ee['parentNode'],(_0x2fe8ee&&_0x2fe8ee['parentNode']&&_0x2fe8ee['parentNode']['selectedIndex'],null);

},'set':function(_0x545eab){
_0x545eab=_0x545eab['parentNode'],_0x545eab&&(_0x545eab['selectedIndex'],_0x545eab['parentNode']&&_0x545eab['parentNode']['selectedIndex']);

}
}),_0x34dd7b['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x34dd7b['propFix'][this['toLowerCase']()]=this;

}),_0x34dd7b['fn']['extend']({
'addClass':function(_0x2d5469){
var _0x2e591a,_0x2ae04c,_0x1094cd,_0x4905cc,_0x1f2677,_0xb92051,_0x3a7e4b=0x0;
if(_0x34dd7b['isFunction'](_0x2d5469))return this['each'](function(_0x36c1dc){
_0x34dd7b(this)['addClass'](_0x2d5469['call'](this,_0x36c1dc,_0x46ed43(this)));

});
if('string'==typeof _0x2d5469&&_0x2d5469){
for(_0x2e591a=_0x2d5469['match'](_0xb06546)||[];
_0x2ae04c=this[_0x3a7e4b++];
)if(_0x4905cc=_0x46ed43(_0x2ae04c),_0x1094cd=0x1===_0x2ae04c['nodeType']&&'\x20'+_0x20a2c3(_0x4905cc)+'\x20'){
for(_0xb92051=0x0;
_0x1f2677=_0x2e591a[_0xb92051++];
)0x0>_0x1094cd['indexOf']('\x20'+_0x1f2677+'\x20')&&(_0x1094cd+=_0x1f2677+'\x20');
_0x1094cd=_0x20a2c3(_0x1094cd),_0x4905cc!==_0x1094cd&&_0x2ae04c['setAttribute']('class',_0x1094cd);

}
}return this;

},'removeClass':function(_0x2b2e4f){
var _0x1bf0af,_0xb15f82,_0x3b33b6,_0x4da7b3,_0x2a9861,_0x32159d,_0x1dea08=0x0;
if(_0x34dd7b['isFunction'](_0x2b2e4f))return this['each'](function(_0x254d37){
_0x34dd7b(this)['removeClass'](_0x2b2e4f['call'](this,_0x254d37,_0x46ed43(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2b2e4f&&_0x2b2e4f){
for(_0x1bf0af=_0x2b2e4f['match'](_0xb06546)||[];
_0xb15f82=this[_0x1dea08++];
)if(_0x4da7b3=_0x46ed43(_0xb15f82),_0x3b33b6=0x1===_0xb15f82['nodeType']&&'\x20'+_0x20a2c3(_0x4da7b3)+'\x20'){
for(_0x32159d=0x0;
_0x2a9861=_0x1bf0af[_0x32159d++];
)for(;
-0x1<_0x3b33b6['indexOf']('\x20'+_0x2a9861+'\x20');
)_0x3b33b6=_0x3b33b6['replace']('\x20'+_0x2a9861+'\x20','\x20');
_0x3b33b6=_0x20a2c3(_0x3b33b6),_0x4da7b3!==_0x3b33b6&&_0xb15f82['setAttribute']('class',_0x3b33b6);

}
}return this;

},'toggleClass':function(_0x53bc82,_0x275c1a){
var _0x2d1b28=typeof _0x53bc82;
return'boolean'==typeof _0x275c1a&&'string'===_0x2d1b28?_0x275c1a?this['addClass'](_0x53bc82):this['removeClass'](_0x53bc82):_0x34dd7b['isFunction'](_0x53bc82)?this['each'](function(_0xe14d5d){
_0x34dd7b(this)['toggleClass'](_0x53bc82['call'](this,_0xe14d5d,_0x46ed43(this),_0x275c1a),_0x275c1a);

}):this['each'](function(){
var _0x469c1e,_0x1f35fb,_0x456b1,_0x944add;
if('string'===_0x2d1b28){
_0x1f35fb=0x0,_0x456b1=_0x34dd7b(this);
for(_0x944add=_0x53bc82['match'](_0xb06546)||[];
_0x469c1e=_0x944add[_0x1f35fb++];
)_0x456b1['hasClass'](_0x469c1e)?_0x456b1['removeClass'](_0x469c1e):_0x456b1['addClass'](_0x469c1e);

}else void 0x0!==_0x53bc82&&'boolean'!==_0x2d1b28||(_0x469c1e=_0x46ed43(this),_0x469c1e&&_0x307394['set'](this,'__className__',_0x469c1e),this['setAttribute']&&this['setAttribute']('class',_0x469c1e||!0x1===_0x53bc82?'':_0x307394['get'](this,'__className__')||''));

});

},'hasClass':function(_0x26c890){
var _0xee3ac6,_0x5b30cd=0x0;
for(_0x26c890='\x20'+_0x26c890+'\x20';
_0xee3ac6=this[_0x5b30cd++];
)if(0x1===_0xee3ac6['nodeType']&&-0x1<('\x20'+_0x20a2c3(_0x46ed43(_0xee3ac6))+'\x20')['indexOf'](_0x26c890))return!0x0;
return!0x1;

}
});
var _0x12565f=/\r/g;
_0x34dd7b['fn']['extend']({
'val':function(_0x4ac722){
var _0x5840ea,_0x1f3673,_0x188316,_0x214bb6=this[0x0];
if(arguments['length'])return _0x188316=_0x34dd7b['isFunction'](_0x4ac722),this['each'](function(_0x14ac0e){
var _0x4190e3;
0x1===this['nodeType']&&(_0x4190e3=_0x188316?_0x4ac722['call'](this,_0x14ac0e,_0x34dd7b(this)['val']()):_0x4ac722,null==_0x4190e3?_0x4190e3='':'number'==typeof _0x4190e3?_0x4190e3+='':Array['isArray'](_0x4190e3)&&(_0x4190e3=_0x34dd7b['map'](_0x4190e3,function(_0x20a1ce){
return null==_0x20a1ce?'':_0x20a1ce+'';

})),_0x5840ea=_0x34dd7b['valHooks'][this['type']]||_0x34dd7b['valHooks'][this['nodeName']['toLowerCase']()],_0x5840ea&&'set'in _0x5840ea&&void 0x0!==_0x5840ea['set'](this,_0x4190e3,'value')||(this['value']=_0x4190e3));

});
if(_0x214bb6)return _0x5840ea=_0x34dd7b['valHooks'][_0x214bb6['type']]||_0x34dd7b['valHooks'][_0x214bb6['nodeName']['toLowerCase']()],_0x5840ea&&'get'in _0x5840ea&&void 0x0!==(_0x1f3673=_0x5840ea['get'](_0x214bb6,'value'))?_0x1f3673:(_0x1f3673=_0x214bb6['value'],'string'==typeof _0x1f3673?_0x1f3673['replace'](_0x12565f,''):null==_0x1f3673?'':_0x1f3673);

}
}),_0x34dd7b['extend']({
'valHooks':{
'option':{
'get':function(_0x4fd5d7){
var _0x1113a2=_0x34dd7b['find']['attr'](_0x4fd5d7,'value');
return null!=_0x1113a2?_0x1113a2:_0x20a2c3(_0x34dd7b['text'](_0x4fd5d7));

}
},'select':{
'get':function(_0x110e23){
var _0x3e0900,_0x35f217,_0x5a235c=_0x110e23['options'],_0xcc20de=_0x110e23['selectedIndex'],_0x1ad385='select-one'===_0x110e23['type'],_0x2723ea=_0x1ad385?null:[],_0x58bef4=_0x1ad385?_0xcc20de+0x1:_0x5a235c['length'];
for(_0x35f217=0x0>_0xcc20de?_0x58bef4:_0x1ad385?_0xcc20de:0x0;
_0x35f217<_0x58bef4;
_0x35f217++)if(_0x3e0900=_0x5a235c[_0x35f217],(_0x3e0900['selected']||_0x35f217===_0xcc20de)&&!_0x3e0900['disabled']&&(!_0x3e0900['parentNode']['disabled']||!_0x416915(_0x3e0900['parentNode'],'optgroup'))){
if(_0x110e23=_0x34dd7b(_0x3e0900)['val'](),_0x1ad385)return _0x110e23;
_0x2723ea['push'](_0x110e23);

}return _0x2723ea;

},'set':function(_0x2cc8a7,_0x8da61e){
for(var _0x260560,_0x57d704,_0x3ab2ea=_0x2cc8a7['options'],_0x202b56=_0x34dd7b['makeArray'](_0x8da61e),_0x4553c1=_0x3ab2ea['length'];
_0x4553c1--;
)_0x57d704=_0x3ab2ea[_0x4553c1],(_0x57d704['selected']=-0x1<_0x34dd7b['inArray'](_0x34dd7b['valHooks']['option']['get'](_0x57d704),_0x202b56))&&(_0x260560=!0x0);
return _0x260560||(_0x2cc8a7['selectedIndex']=-0x1),_0x202b56;

}
}
}
}),_0x34dd7b['each'](['radio','checkbox'],function(){
_0x34dd7b['valHooks'][this]={
'set':function(_0xe2bd40,_0x58187a){
if(Array['isArray'](_0x58187a))return _0xe2bd40['checked']=-0x1<_0x34dd7b['inArray'](_0x34dd7b(_0xe2bd40)['val'](),_0x58187a);

}
},_0x52e202['checkOn']||(_0x34dd7b['valHooks'][this]['get']=function(_0x475632){
return null===_0x475632['getAttribute']('value')?'on':_0x475632['value'];

});

});
var _0x436a1e=/^(?:focusinfocus|focusoutblur)$/;
_0x34dd7b['extend'](_0x34dd7b['event'],{
'trigger':function(_0x17f13a,_0x425079,_0x518680,_0x14e98e){
var _0xb784b,_0x4d99c8,_0x26bda9,_0x261b36,_0x1bfaea,_0x1ed204,_0x30e065,_0x13d7fc=[_0x518680||_0x3e8d0d],_0x187ea3=_0x47423f['call'](_0x17f13a,'type')?_0x17f13a['type']:_0x17f13a;
_0xb784b=_0x47423f['call'](_0x17f13a,'namespace')?_0x17f13a['namespace']['split']('.'):[];
if(_0x4d99c8=_0x26bda9=_0x518680=_0x518680||_0x3e8d0d,0x3!==_0x518680['nodeType']&&0x8!==_0x518680['nodeType']&&!_0x436a1e['test'](_0x187ea3+_0x34dd7b['event']['triggered'])&&(-0x1<_0x187ea3['indexOf']('.')&&(_0xb784b=_0x187ea3['split']('.'),_0x187ea3=_0xb784b['shift'](),_0xb784b['sort']()),_0x1bfaea=0x0>_0x187ea3['indexOf'](':')&&'on'+_0x187ea3,_0x17f13a=_0x17f13a[_0x34dd7b['expando']]?_0x17f13a:new _0x34dd7b['Event'](_0x187ea3,'object'==typeof _0x17f13a&&_0x17f13a),_0x17f13a['isTrigger']=_0x14e98e?0x2:0x3,_0x17f13a['namespace']=_0xb784b['join']('.'),_0x17f13a['rnamespace']=_0x17f13a['namespace']?RegExp('(^|\x5c.)'+_0xb784b['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x17f13a['result']=void 0x0,_0x17f13a['target']||(_0x17f13a['target']=_0x518680),_0x425079=null==_0x425079?[_0x17f13a]:_0x34dd7b['makeArray'](_0x425079,[_0x17f13a]),_0x30e065=_0x34dd7b['event']['special'][_0x187ea3]||{

},_0x14e98e||!_0x30e065['trigger']||!0x1!==_0x30e065['trigger']['apply'](_0x518680,_0x425079))){
if(!_0x14e98e&&!_0x30e065['noBubble']&&!_0x34dd7b['isWindow'](_0x518680)){
_0x261b36=_0x30e065['delegateType']||_0x187ea3;
for(_0x436a1e['test'](_0x261b36+_0x187ea3)||(_0x4d99c8=_0x4d99c8['parentNode']);
_0x4d99c8;
_0x4d99c8=_0x4d99c8['parentNode'])_0x13d7fc['push'](_0x4d99c8),_0x26bda9=_0x4d99c8;
_0x26bda9===(_0x518680['ownerDocument']||_0x3e8d0d)&&_0x13d7fc['push'](_0x26bda9['defaultView']||_0x26bda9['parentWindow']||_0x4fe6e1);

}for(_0xb784b=0x0;
(_0x4d99c8=_0x13d7fc[_0xb784b++])&&!_0x17f13a['isPropagationStopped']();
)_0x17f13a['type']=0x1<_0xb784b?_0x261b36:_0x30e065['bindType']||_0x187ea3,(_0x1ed204=(_0x307394['get'](_0x4d99c8,'events')||{

})[_0x17f13a['type']]&&_0x307394['get'](_0x4d99c8,'handle'))&&_0x1ed204['apply'](_0x4d99c8,_0x425079),(_0x1ed204=_0x1bfaea&&_0x4d99c8[_0x1bfaea])&&_0x1ed204['apply']&&_0x24a0dc(_0x4d99c8)&&(_0x17f13a['result']=_0x1ed204['apply'](_0x4d99c8,_0x425079),!0x1===_0x17f13a['result']&&_0x17f13a['preventDefault']());
return _0x17f13a['type']=_0x187ea3,_0x14e98e||_0x17f13a['isDefaultPrevented']()||_0x30e065['_default']&&!0x1!==_0x30e065['_default']['apply'](_0x13d7fc['pop'](),_0x425079)||!_0x24a0dc(_0x518680)||_0x1bfaea&&_0x34dd7b['isFunction'](_0x518680[_0x187ea3])&&!_0x34dd7b['isWindow'](_0x518680)&&(_0x26bda9=_0x518680[_0x1bfaea],_0x26bda9&&(_0x518680[_0x1bfaea]=null),_0x34dd7b['event']['triggered']=_0x187ea3,_0x518680[_0x187ea3](),_0x34dd7b['event']['triggered']=void 0x0,_0x26bda9&&(_0x518680[_0x1bfaea]=_0x26bda9)),_0x17f13a['result'];

}
},'simulate':function(_0x133cb7,_0x46aa7f,_0x53bd06){
_0x133cb7=_0x34dd7b['extend'](new _0x34dd7b['Event'](),_0x53bd06,{
'type':_0x133cb7,'isSimulated':!0x0
}),_0x34dd7b['event']['trigger'](_0x133cb7,null,_0x46aa7f);

}
}),_0x34dd7b['fn']['extend']({
'trigger':function(_0x1089e5,_0x583c30){
return this['each'](function(){
_0x34dd7b['event']['trigger'](_0x1089e5,_0x583c30,this);

});

},'triggerHandler':function(_0x3d089f,_0x2aa3c0){
var _0x54c252=this[0x0];
if(_0x54c252)return _0x34dd7b['event']['trigger'](_0x3d089f,_0x2aa3c0,_0x54c252,!0x0);

}
}),_0x34dd7b['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x3f75dd,_0x17f95b){
_0x34dd7b['fn'][_0x17f95b]=function(_0x9d297,_0x20bd18){
return 0x0<arguments['length']?this['on'](_0x17f95b,null,_0x9d297,_0x20bd18):this['trigger'](_0x17f95b);

};

}),_0x34dd7b['fn']['extend']({
'hover':function(_0x19e6df,_0x31b69f){
return this['mouseenter'](_0x19e6df)['mouseleave'](_0x31b69f||_0x19e6df);

}
}),_0x52e202['focusin']='onfocusin'in _0x4fe6e1,_0x52e202['focusin']||_0x34dd7b['each']({
'focus':'focusin','blur':'focusout'
},function(_0x240d48,_0x53bba7){
var _0x3e339a=function(_0x4a49e7){
_0x34dd7b['event']['simulate'](_0x53bba7,_0x4a49e7['target'],_0x34dd7b['event']['fix'](_0x4a49e7));

};
_0x34dd7b['event']['special'][_0x53bba7]={
'setup':function(){
var _0x4adc48=this['ownerDocument']||this,_0x420752=_0x307394['access'](_0x4adc48,_0x53bba7);
_0x420752||_0x4adc48['addEventListener'](_0x240d48,_0x3e339a,!0x0),_0x307394['access'](_0x4adc48,_0x53bba7,(_0x420752||0x0)+0x1);

},'teardown':function(){
var _0x651383=this['ownerDocument']||this,_0x2749bf=_0x307394['access'](_0x651383,_0x53bba7)-0x1;
_0x2749bf?_0x307394['access'](_0x651383,_0x53bba7,_0x2749bf):(_0x651383['removeEventListener'](_0x240d48,_0x3e339a,!0x0),_0x307394['remove'](_0x651383,_0x53bba7));

}
};

});
var _0x202077=_0x4fe6e1['location'],_0x19c955=_0x34dd7b['now'](),_0x24960c=/\?/;
_0x34dd7b['parseXML']=function(_0x5d208d){
var _0x123afe;
if(!_0x5d208d||'string'!=typeof _0x5d208d)return null;
try{
_0x123afe=new _0x4fe6e1['DOMParser']()['parseFromString'](_0x5d208d,'text/xml');

}catch(_0x16971b){
_0x123afe=void 0x0;

}return _0x123afe&&!_0x123afe['getElementsByTagName']('parsererror')['length']||_0x34dd7b['error']('Invalid\x20XML:\x20'+_0x5d208d),_0x123afe;

};
var _0x5d1057=/\[\]$/,_0x17b19a=/\r?\n/g,_0x27dd8a=/^(?:submit|button|image|reset|file)$/i,_0x2e49e1=/^(?:input|select|textarea|keygen)/i;
_0x34dd7b['param']=function(_0x302a08,_0x1b847d){
var _0x5b1cf8,_0x22159f=[],_0x24479e=function(_0x55614a,_0xeab830){
var _0x57891d=_0x34dd7b['isFunction'](_0xeab830)?_0xeab830():_0xeab830;
_0x22159f[_0x22159f['length']]=encodeURIComponent(_0x55614a)+'='+encodeURIComponent(null==_0x57891d?'':_0x57891d);

};
if(Array['isArray'](_0x302a08)||_0x302a08['jquery']&&!_0x34dd7b['isPlainObject'](_0x302a08))_0x34dd7b['each'](_0x302a08,function(){
_0x24479e(this['name'],this['value']);

});
else{
for(_0x5b1cf8 in _0x302a08)_0x37245e(_0x5b1cf8,_0x302a08[_0x5b1cf8],_0x1b847d,_0x24479e);

}return _0x22159f['join']('&');

},_0x34dd7b['fn']['extend']({
'serialize':function(){
return _0x34dd7b['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x1bbd5b=_0x34dd7b['prop'](this,'elements');
return _0x1bbd5b?_0x34dd7b['makeArray'](_0x1bbd5b):this;

})['filter'](function(){
var _0x40e4c8=this['type'];
return this['name']&&!_0x34dd7b(this)['is'](':disabled')&&_0x2e49e1['test'](this['nodeName'])&&!_0x27dd8a['test'](_0x40e4c8)&&(this['checked']||!_0x523005['test'](_0x40e4c8));

})['map'](function(_0x28dacf,_0x5e933b){
var _0x222aeb=_0x34dd7b(this)['val']();
return null==_0x222aeb?null:Array['isArray'](_0x222aeb)?_0x34dd7b['map'](_0x222aeb,function(_0x16f526){
return{
'name':_0x5e933b['name'],'value':_0x16f526['replace'](_0x17b19a,'\x0d\x0a')
};

}):{
'name':_0x5e933b['name'],'value':_0x222aeb['replace'](_0x17b19a,'\x0d\x0a')
};

})['get']();

}
});
var _0x325082=/%20/g,_0x3216be=/#.*$/,_0x4b0f66=/([?&])_=[^&]*/,_0x5947be=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4f0333=/^(?:GET|HEAD)$/,_0x597fbe=/^\/\//,_0x5442f2={

},_0x73b62c={

},_0x20439a='*/'['concat']('*'),_0x2e216f=_0x3e8d0d['createElement']('a');
_0x2e216f['href']=_0x202077['href'],_0x34dd7b['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x202077['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x202077['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x20439a,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x34dd7b['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x3518c9,_0x30090c){
return _0x30090c?_0x43369f(_0x43369f(_0x3518c9,_0x34dd7b['ajaxSettings']),_0x30090c):_0x43369f(_0x34dd7b['ajaxSettings'],_0x3518c9);

},'ajaxPrefilter':_0x4dd9bd(_0x5442f2),'ajaxTransport':_0x4dd9bd(_0x73b62c),'ajax':function(_0x585edf,_0x52f7df){
function _0x49c61a(_0x50ffeb,_0x5520b3,_0x336edc,_0x38d358){
var _0x40b881,_0x2eecfa,_0x10493c,_0x5cf153,_0x1b1e36=_0x5520b3;
if(!_0x4f370b){
_0x4f370b=!0x0,_0x5e2f51&&_0x4fe6e1['clearTimeout'](_0x5e2f51),_0x425dde=void 0x0,_0x24b45a=_0x38d358||'',_0x1478b1['readyState']=0x0<_0x50ffeb?0x4:0x0,_0x38d358=0xc8<=_0x50ffeb&&0x12c>_0x50ffeb||0x130===_0x50ffeb;
if(_0x336edc){
_0x10493c=_0x3690a2;
for(var _0x522b38=_0x1478b1,_0xc42621,_0x223d69,_0x366659,_0x50d31c,_0x1c8946=_0x10493c['contents'],_0x244b63=_0x10493c['dataTypes'];
'*'===_0x244b63[0x0];
)_0x244b63['shift'](),void 0x0===_0xc42621&&(_0xc42621=_0x10493c['mimeType']||_0x522b38['getResponseHeader']('Content-Type'));
if(_0xc42621){
for(_0x223d69 in _0x1c8946)if(_0x1c8946[_0x223d69]&&_0x1c8946[_0x223d69]['test'](_0xc42621)){
_0x244b63['unshift'](_0x223d69);
break;

}
}if(_0x244b63[0x0]in _0x336edc)_0x366659=_0x244b63[0x0];
else{
for(_0x223d69 in _0x336edc){
if(!_0x244b63[0x0]||_0x10493c['converters'][_0x223d69+'\x20'+_0x244b63[0x0]]){
_0x366659=_0x223d69;
break;

}_0x50d31c||(_0x50d31c=_0x223d69);

}_0x366659=_0x366659||_0x50d31c;

}_0x10493c=_0x336edc=_0x366659?(_0x366659!==_0x244b63[0x0]&&_0x244b63['unshift'](_0x366659),_0x336edc[_0x366659]):void 0x0;

}var _0x5da93c;
_0x4ca16d:{
_0x336edc=_0x3690a2,_0xc42621=_0x10493c,_0x223d69=_0x1478b1,_0x366659=_0x38d358;
var _0x3158dd,_0x3e2329,_0x40441f;
_0x10493c={

},_0x522b38=_0x336edc['dataTypes']['slice']();
if(_0x522b38[0x1]){
for(_0x3158dd in _0x336edc['converters'])_0x10493c[_0x3158dd['toLowerCase']()]=_0x336edc['converters'][_0x3158dd];

}for(_0x50d31c=_0x522b38['shift']();
_0x50d31c;
)if(_0x336edc['responseFields'][_0x50d31c]&&(_0x223d69[_0x336edc['responseFields'][_0x50d31c]]=_0xc42621),!_0x40441f&&_0x366659&&_0x336edc['dataFilter']&&(_0xc42621=_0x336edc['dataFilter'](_0xc42621,_0x336edc['dataType'])),_0x40441f=_0x50d31c,_0x50d31c=_0x522b38['shift']()){
if('*'===_0x50d31c)_0x50d31c=_0x40441f;
else{
if('*'!==_0x40441f&&_0x40441f!==_0x50d31c){
if(_0x3158dd=_0x10493c[_0x40441f+'\x20'+_0x50d31c]||_0x10493c['*\x20'+_0x50d31c],!_0x3158dd){
for(_0x5da93c in _0x10493c)if(_0x3e2329=_0x5da93c['split']('\x20'),_0x3e2329[0x1]===_0x50d31c&&(_0x3158dd=_0x10493c[_0x40441f+'\x20'+_0x3e2329[0x0]]||_0x10493c['*\x20'+_0x3e2329[0x0]])){
!0x0===_0x3158dd?_0x3158dd=_0x10493c[_0x5da93c]:!0x0!==_0x10493c[_0x5da93c]&&(_0x50d31c=_0x3e2329[0x0],_0x522b38['unshift'](_0x3e2329[0x1]));
break;

}
}if(!0x0!==_0x3158dd){
if(_0x3158dd&&_0x336edc['throws'])_0xc42621=_0x3158dd(_0xc42621);
else try{
_0xc42621=_0x3158dd(_0xc42621);

}catch(_0x36311f){
_0x5da93c={
'state':'parsererror','error':_0x3158dd?_0x36311f:'No\x20conversion\x20from\x20'+_0x40441f+'\x20to\x20'+_0x50d31c
};
break _0x4ca16d;

}
}
}
}
}_0x5da93c={
'state':'success','data':_0xc42621
};

}_0x10493c=_0x5da93c,_0x38d358?(_0x3690a2['ifModified']&&(_0x5cf153=_0x1478b1['getResponseHeader']('Last-Modified'),_0x5cf153&&(_0x34dd7b['lastModified'][_0x5c6e3a]=_0x5cf153),_0x5cf153=_0x1478b1['getResponseHeader']('etag'),_0x5cf153&&(_0x34dd7b['etag'][_0x5c6e3a]=_0x5cf153)),0xcc===_0x50ffeb||'HEAD'===_0x3690a2['type']?_0x1b1e36='nocontent':0x130===_0x50ffeb?_0x1b1e36='notmodified':(_0x1b1e36=_0x10493c['state'],_0x40b881=_0x10493c['data'],_0x2eecfa=_0x10493c['error'],_0x38d358=!_0x2eecfa)):(_0x2eecfa=_0x1b1e36,!_0x50ffeb&&_0x1b1e36||(_0x1b1e36='error',0x0>_0x50ffeb&&(_0x50ffeb=0x0))),_0x1478b1['status']=_0x50ffeb,_0x1478b1['statusText']=(_0x5520b3||_0x1b1e36)+'',_0x38d358?_0x59f9d1['resolveWith'](_0x2f3077,[_0x40b881,_0x1b1e36,_0x1478b1]):_0x59f9d1['rejectWith'](_0x2f3077,[_0x1478b1,_0x1b1e36,_0x2eecfa]),_0x1478b1['statusCode'](_0x720fe),_0x720fe=void 0x0,_0x49e44d&&_0x13fc3f['trigger'](_0x38d358?'ajaxSuccess':'ajaxError',[_0x1478b1,_0x3690a2,_0x38d358?_0x40b881:_0x2eecfa]),_0x19fcdb['fireWith'](_0x2f3077,[_0x1478b1,_0x1b1e36]),_0x49e44d&&(_0x13fc3f['trigger']('ajaxComplete',[_0x1478b1,_0x3690a2]),--_0x34dd7b['active']||_0x34dd7b['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x585edf&&(_0x52f7df=_0x585edf,_0x585edf=void 0x0),_0x52f7df=_0x52f7df||{

};
var _0x425dde,_0x5c6e3a,_0x24b45a,_0x104281,_0x5e2f51,_0x25ab9f,_0x4f370b,_0x49e44d,_0x1d0564,_0x51b4df,_0x3690a2=_0x34dd7b['ajaxSetup']({

},_0x52f7df),_0x2f3077=_0x3690a2['context']||_0x3690a2,_0x13fc3f=_0x3690a2['context']&&(_0x2f3077['nodeType']||_0x2f3077['jquery'])?_0x34dd7b(_0x2f3077):_0x34dd7b['event'],_0x59f9d1=_0x34dd7b['Deferred'](),_0x19fcdb=_0x34dd7b['Callbacks']('once\x20memory'),_0x720fe=_0x3690a2['statusCode']||{

},_0x41407f={

},_0x40e0b7={

},_0x5b5d52='canceled',_0x1478b1={
'readyState':0x0,'getResponseHeader':function(_0x3b9100){
var _0x460ad6;
if(_0x4f370b){
if(!_0x104281){
for(_0x104281={

};
_0x460ad6=_0x5947be['exec'](_0x24b45a);
)_0x104281[_0x460ad6[0x1]['toLowerCase']()]=_0x460ad6[0x2];

}_0x460ad6=_0x104281[_0x3b9100['toLowerCase']()];

}return null==_0x460ad6?null:_0x460ad6;

},'getAllResponseHeaders':function(){
return _0x4f370b?_0x24b45a:null;

},'setRequestHeader':function(_0x39bc6c,_0x2ca7a2){
return null==_0x4f370b&&(_0x39bc6c=_0x40e0b7[_0x39bc6c['toLowerCase']()]=_0x40e0b7[_0x39bc6c['toLowerCase']()]||_0x39bc6c,_0x41407f[_0x39bc6c]=_0x2ca7a2),this;

},'overrideMimeType':function(_0x5cb3d5){
return null==_0x4f370b&&(_0x3690a2['mimeType']=_0x5cb3d5),this;

},'statusCode':function(_0x1afc92){
var _0x16dcf6;
if(_0x1afc92){
if(_0x4f370b)_0x1478b1['always'](_0x1afc92[_0x1478b1['status']]);
else{
for(_0x16dcf6 in _0x1afc92)_0x720fe[_0x16dcf6]=[_0x720fe[_0x16dcf6],_0x1afc92[_0x16dcf6]];

}
}return this;

},'abort':function(_0x515d10){
return _0x515d10=_0x515d10||_0x5b5d52,(_0x425dde&&_0x425dde['abort'](_0x515d10),_0x49c61a(0x0,_0x515d10),this);

}
};
if(_0x59f9d1['promise'](_0x1478b1),_0x3690a2['url']=((_0x585edf||_0x3690a2['url']||_0x202077['href'])+'')['replace'](_0x597fbe,_0x202077['protocol']+'//'),_0x3690a2['type']=_0x52f7df['method']||_0x52f7df['type']||_0x3690a2['method']||_0x3690a2['type'],_0x3690a2['dataTypes']=(_0x3690a2['dataType']||'*')['toLowerCase']()['match'](_0xb06546)||[''],null==_0x3690a2['crossDomain']){
_0x25ab9f=_0x3e8d0d['createElement']('a');
try{
_0x25ab9f['href']=_0x3690a2['url'],_0x25ab9f['href']=_0x25ab9f['href'],_0x3690a2['crossDomain']=_0x2e216f['protocol']+'//'+_0x2e216f['host']!=_0x25ab9f['protocol']+'//'+_0x25ab9f['host'];

}catch(_0xb07ffa){
_0x3690a2['crossDomain']=!0x0;

}
}if(_0x3690a2['data']&&_0x3690a2['processData']&&'string'!=typeof _0x3690a2['data']&&(_0x3690a2['data']=_0x34dd7b['param'](_0x3690a2['data'],_0x3690a2['traditional'])),_0x87c4bf(_0x5442f2,_0x3690a2,_0x52f7df,_0x1478b1),_0x4f370b)return _0x1478b1;
(_0x49e44d=_0x34dd7b['event']&&_0x3690a2['global'])&&0x0===_0x34dd7b['active']++&&_0x34dd7b['event']['trigger']('ajaxStart'),_0x3690a2['type']=_0x3690a2['type']['toUpperCase'](),_0x3690a2['hasContent']=!_0x4f0333['test'](_0x3690a2['type']),_0x5c6e3a=_0x3690a2['url']['replace'](_0x3216be,''),_0x3690a2['hasContent']?_0x3690a2['data']&&_0x3690a2['processData']&&0x0===(_0x3690a2['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x3690a2['data']=_0x3690a2['data']['replace'](_0x325082,'+')):(_0x51b4df=_0x3690a2['url']['slice'](_0x5c6e3a['length']),_0x3690a2['data']&&(_0x5c6e3a+=(_0x24960c['test'](_0x5c6e3a)?'&':'?')+_0x3690a2['data'],delete _0x3690a2['data']),!0x1===_0x3690a2['cache']&&(_0x5c6e3a=_0x5c6e3a['replace'](_0x4b0f66,'$1'),_0x51b4df=(_0x24960c['test'](_0x5c6e3a)?'&':'?')+'_='+_0x19c955++ +_0x51b4df),_0x3690a2['url']=_0x5c6e3a+_0x51b4df),_0x3690a2['ifModified']&&(_0x34dd7b['lastModified'][_0x5c6e3a]&&_0x1478b1['setRequestHeader']('If-Modified-Since',_0x34dd7b['lastModified'][_0x5c6e3a]),_0x34dd7b['etag'][_0x5c6e3a]&&_0x1478b1['setRequestHeader']('If-None-Match',_0x34dd7b['etag'][_0x5c6e3a])),(_0x3690a2['data']&&_0x3690a2['hasContent']&&!0x1!==_0x3690a2['contentType']||_0x52f7df['contentType'])&&_0x1478b1['setRequestHeader']('Content-Type',_0x3690a2['contentType']),_0x1478b1['setRequestHeader']('Accept',_0x3690a2['dataTypes'][0x0]&&_0x3690a2['accepts'][_0x3690a2['dataTypes'][0x0]]?_0x3690a2['accepts'][_0x3690a2['dataTypes'][0x0]]+('*'!==_0x3690a2['dataTypes'][0x0]?',\x20'+_0x20439a+';
\x20q=0.01':''):_0x3690a2['accepts']['*']);
for(_0x1d0564 in _0x3690a2['headers'])_0x1478b1['setRequestHeader'](_0x1d0564,_0x3690a2['headers'][_0x1d0564]);
if(_0x3690a2['beforeSend']&&(!0x1===_0x3690a2['beforeSend']['call'](_0x2f3077,_0x1478b1,_0x3690a2)||_0x4f370b))return _0x1478b1['abort']();
if(_0x5b5d52='abort',_0x19fcdb['add'](_0x3690a2['complete']),_0x1478b1['done'](_0x3690a2['success']),_0x1478b1['fail'](_0x3690a2['error']),_0x425dde=_0x87c4bf(_0x73b62c,_0x3690a2,_0x52f7df,_0x1478b1)){
if(_0x1478b1['readyState']=0x1,_0x49e44d&&_0x13fc3f['trigger']('ajaxSend',[_0x1478b1,_0x3690a2]),_0x4f370b)return _0x1478b1;
_0x3690a2['async']&&0x0<_0x3690a2['timeout']&&(_0x5e2f51=_0x4fe6e1['setTimeout'](function(){
_0x1478b1['abort']('timeout');

},_0x3690a2['timeout']));
try{
_0x4f370b=!0x1,_0x425dde['send'](_0x41407f,_0x49c61a);

}catch(_0x20cd7f){
if(_0x4f370b)throw _0x20cd7f;
_0x49c61a(-0x1,_0x20cd7f);

}
}else _0x49c61a(-0x1,'No\x20Transport');
return _0x1478b1;

},'getJSON':function(_0x2c2745,_0x5f375a,_0x3634e7){
return _0x34dd7b['get'](_0x2c2745,_0x5f375a,_0x3634e7,'json');

},'getScript':function(_0x499be5,_0x15c009){
return _0x34dd7b['get'](_0x499be5,void 0x0,_0x15c009,'script');

}
}),_0x34dd7b['each'](['get','post'],function(_0xd6f439,_0x581964){
_0x34dd7b[_0x581964]=function(_0x187b7d,_0x4d5572,_0x3c046f,_0x33146a){
return _0x34dd7b['isFunction'](_0x4d5572)&&(_0x33146a=_0x33146a||_0x3c046f,_0x3c046f=_0x4d5572,_0x4d5572=void 0x0),_0x34dd7b['ajax'](_0x34dd7b['extend']({
'url':_0x187b7d,'type':_0x581964,'dataType':_0x33146a,'data':_0x4d5572,'success':_0x3c046f
},_0x34dd7b['isPlainObject'](_0x187b7d)&&_0x187b7d));

};

}),_0x34dd7b['_evalUrl']=function(_0x11f143){
return _0x34dd7b['ajax']({
'url':_0x11f143,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x34dd7b['fn']['extend']({
'wrapAll':function(_0x44fcb6){
var _0x493cf9;
return this[0x0]&&(_0x34dd7b['isFunction'](_0x44fcb6)&&(_0x44fcb6=_0x44fcb6['call'](this[0x0])),_0x493cf9=_0x34dd7b(_0x44fcb6,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x493cf9['insertBefore'](this[0x0]),_0x493cf9['map'](function(){
for(var _0x1c88bd=this;
_0x1c88bd['firstElementChild'];
)_0x1c88bd=_0x1c88bd['firstElementChild'];
return _0x1c88bd;

})['append'](this)),this;

},'wrapInner':function(_0x4f450e){
return _0x34dd7b['isFunction'](_0x4f450e)?this['each'](function(_0x89d115){
_0x34dd7b(this)['wrapInner'](_0x4f450e['call'](this,_0x89d115));

}):this['each'](function(){
var _0x1823dc=_0x34dd7b(this),_0x1a4362=_0x1823dc['contents']();
_0x1a4362['length']?_0x1a4362['wrapAll'](_0x4f450e):_0x1823dc['append'](_0x4f450e);

});

},'wrap':function(_0x581d24){
var _0x1e5cbd=_0x34dd7b['isFunction'](_0x581d24);
return this['each'](function(_0x5f1687){
_0x34dd7b(this)['wrapAll'](_0x1e5cbd?_0x581d24['call'](this,_0x5f1687):_0x581d24);

});

},'unwrap':function(_0x428b5e){
return this['parent'](_0x428b5e)['not']('body')['each'](function(){
_0x34dd7b(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x34dd7b['expr']['pseudos']['hidden']=function(_0x244d65){
return!_0x34dd7b['expr']['pseudos']['visible'](_0x244d65);

},_0x34dd7b['expr']['pseudos']['visible']=function(_0x169b7e){
return!(!_0x169b7e['offsetWidth']&&!_0x169b7e['offsetHeight']&&!_0x169b7e['getClientRects']()['length']);

},_0x34dd7b['ajaxSettings']['xhr']=function(){
try{
return new _0x4fe6e1['XMLHttpRequest']();

}catch(_0x4b4b20){

}
};
var _0x1ab3a8={
'0':0xc8,0x4c7:0xcc
},_0x41f185=_0x34dd7b['ajaxSettings']['xhr']();
_0x52e202['cors']=!!_0x41f185&&'withCredentials'in _0x41f185,_0x52e202['ajax']=_0x41f185=!!_0x41f185,_0x34dd7b['ajaxTransport'](function(_0x1026dc){
var _0x412d2d,_0x4add66;
if(_0x52e202['cors']||_0x41f185&&!_0x1026dc['crossDomain'])return{
'send':function(_0x462c88,_0x43f1b8){
var _0x175f79,_0x118697=_0x1026dc['xhr']();
if(_0x118697['open'](_0x1026dc['type'],_0x1026dc['url'],_0x1026dc['async'],_0x1026dc['username'],_0x1026dc['password']),_0x1026dc['xhrFields']){
for(_0x175f79 in _0x1026dc['xhrFields'])_0x118697[_0x175f79]=_0x1026dc['xhrFields'][_0x175f79];

}_0x1026dc['mimeType']&&_0x118697['overrideMimeType']&&_0x118697['overrideMimeType'](_0x1026dc['mimeType']),_0x1026dc['crossDomain']||_0x462c88['X-Requested-With']||(_0x462c88['X-Requested-With']='XMLHttpRequest');
for(_0x175f79 in _0x462c88)_0x118697['setRequestHeader'](_0x175f79,_0x462c88[_0x175f79]);
_0x412d2d=function(_0x45175f){
return function(){
_0x412d2d&&(_0x412d2d=_0x4add66=_0x118697['onload']=_0x118697['onerror']=_0x118697['onabort']=_0x118697['onreadystatechange']=null,'abort'===_0x45175f?_0x118697['abort']():'error'===_0x45175f?'number'!=typeof _0x118697['status']?_0x43f1b8(0x0,'error'):_0x43f1b8(_0x118697['status'],_0x118697['statusText']):_0x43f1b8(_0x1ab3a8[_0x118697['status']]||_0x118697['status'],_0x118697['statusText'],'text'!==(_0x118697['responseType']||'text')||'string'!=typeof _0x118697['responseText']?{
'binary':_0x118697['response']
}:{
'text':_0x118697['responseText']
},_0x118697['getAllResponseHeaders']()));

};

},_0x118697['onload']=_0x412d2d(),_0x4add66=_0x118697['onerror']=_0x412d2d('error'),void 0x0!==_0x118697['onabort']?_0x118697['onabort']=_0x4add66:_0x118697['onreadystatechange']=function(){
0x4===_0x118697['readyState']&&_0x4fe6e1['setTimeout'](function(){
_0x412d2d&&_0x4add66();

});

},_0x412d2d=_0x412d2d('abort');
try{
_0x118697['send'](_0x1026dc['hasContent']&&_0x1026dc['data']||null);

}catch(_0x4c8ed3){
if(_0x412d2d)throw _0x4c8ed3;

}
},'abort':function(){
_0x412d2d&&_0x412d2d();

}
};

}),_0x34dd7b['ajaxPrefilter'](function(_0x42f137){
_0x42f137['crossDomain']&&(_0x42f137['contents']['script']=!0x1);

}),_0x34dd7b['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x52ac83){
return _0x34dd7b['globalEval'](_0x52ac83),_0x52ac83;

}
}
}),_0x34dd7b['ajaxPrefilter']('script',function(_0x397f33){
void 0x0===_0x397f33['cache']&&(_0x397f33['cache']=!0x1),_0x397f33['crossDomain']&&(_0x397f33['type']='GET');

}),_0x34dd7b['ajaxTransport']('script',function(_0x5c7d30){
if(_0x5c7d30['crossDomain']){
var _0xbd1459,_0x37f608;
return{
'send':function(_0x349788,_0x50a2a8){
_0xbd1459=_0x34dd7b('<script>')['prop']({
'charset':_0x5c7d30['scriptCharset'],'src':_0x5c7d30['url']
})['on']('load\x20error',_0x37f608=function(_0x42b4af){
_0xbd1459['remove'](),_0x37f608=null,_0x42b4af&&_0x50a2a8('error'===_0x42b4af['type']?0x194:0xc8,_0x42b4af['type']);

}),_0x3e8d0d['head']['appendChild'](_0xbd1459[0x0]);

},'abort':function(){
_0x37f608&&_0x37f608();

}
};

}
});
var _0x2ab922=[],_0x46021c=/(=)\?(?=&|$)|\?\?/;
_0x34dd7b['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xa63b8c=_0x2ab922['pop']()||_0x34dd7b['expando']+'_'+_0x19c955++;
return this[_0xa63b8c]=!0x0,_0xa63b8c;

}
}),_0x34dd7b['ajaxPrefilter']('json\x20jsonp',function(_0x5a0d72,_0x222bca,_0x43c98e){
var _0x34af43,_0x372847,_0x1bb3a7,_0x1cfa5e=!0x1!==_0x5a0d72['jsonp']&&(_0x46021c['test'](_0x5a0d72['url'])?'url':'string'==typeof _0x5a0d72['data']&&0x0===(_0x5a0d72['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x46021c['test'](_0x5a0d72['data'])&&'data');
if(_0x1cfa5e||'jsonp'===_0x5a0d72['dataTypes'][0x0])return _0x34af43=_0x5a0d72['jsonpCallback']=_0x34dd7b['isFunction'](_0x5a0d72['jsonpCallback'])?_0x5a0d72['jsonpCallback']():_0x5a0d72['jsonpCallback'],_0x1cfa5e?_0x5a0d72[_0x1cfa5e]=_0x5a0d72[_0x1cfa5e]['replace'](_0x46021c,'$1'+_0x34af43):!0x1!==_0x5a0d72['jsonp']&&(_0x5a0d72['url']+=(_0x24960c['test'](_0x5a0d72['url'])?'&':'?')+_0x5a0d72['jsonp']+'='+_0x34af43),_0x5a0d72['converters']['script\x20json']=function(){
return _0x1bb3a7||_0x34dd7b['error'](_0x34af43+'\x20was\x20not\x20called'),_0x1bb3a7[0x0];

},_0x5a0d72['dataTypes'][0x0]='json',_0x372847=_0x4fe6e1[_0x34af43],_0x4fe6e1[_0x34af43]=function(){
_0x1bb3a7=arguments;

},_0x43c98e['always'](function(){
void 0x0===_0x372847?_0x34dd7b(_0x4fe6e1)['removeProp'](_0x34af43):_0x4fe6e1[_0x34af43]=_0x372847,_0x5a0d72[_0x34af43]&&(_0x5a0d72['jsonpCallback']=_0x222bca['jsonpCallback'],_0x2ab922['push'](_0x34af43)),_0x1bb3a7&&_0x34dd7b['isFunction'](_0x372847)&&_0x372847(_0x1bb3a7[0x0]),_0x1bb3a7=_0x372847=void 0x0;

}),'script';

});
var _0x18da7b=_0x52e202,_0x5be240,_0x19886d=_0x3e8d0d['implementation']['createHTMLDocument']('')['body'];
_0x5be240=(_0x19886d['innerHTML']='<form></form><form></form>',0x2===_0x19886d['childNodes']['length']),_0x18da7b['createHTMLDocument']=_0x5be240,_0x34dd7b['parseHTML']=function(_0x572664,_0x35d0bb,_0x247146){
if('string'!=typeof _0x572664)return[];
'boolean'==typeof _0x35d0bb&&(_0x247146=_0x35d0bb,_0x35d0bb=!0x1);
var _0xa43025,_0x2b9ba9,_0x2361d1;
return _0x35d0bb||(_0x52e202['createHTMLDocument']?(_0x35d0bb=_0x3e8d0d['implementation']['createHTMLDocument'](''),_0xa43025=_0x35d0bb['createElement']('base'),_0xa43025['href']=_0x3e8d0d['location']['href'],_0x35d0bb['head']['appendChild'](_0xa43025)):_0x35d0bb=_0x3e8d0d),_0x2b9ba9=_0x3b50bc['exec'](_0x572664),_0x2361d1=!_0x247146&&[],_0x2b9ba9?[_0x35d0bb['createElement'](_0x2b9ba9[0x1])]:(_0x2b9ba9=_0x3e8485([_0x572664],_0x35d0bb,_0x2361d1),_0x2361d1&&_0x2361d1['length']&&_0x34dd7b(_0x2361d1)['remove'](),_0x34dd7b['merge']([],_0x2b9ba9['childNodes']));

},_0x34dd7b['fn']['load']=function(_0xb69559,_0x48dd92,_0x4377cc){
var _0x37f7c5,_0x3cff23,_0x253b52,_0x3fd57f=this,_0x580650=_0xb69559['indexOf']('\x20');
return-0x1<_0x580650&&(_0x37f7c5=_0x20a2c3(_0xb69559['slice'](_0x580650)),_0xb69559=_0xb69559['slice'](0x0,_0x580650)),_0x34dd7b['isFunction'](_0x48dd92)?(_0x4377cc=_0x48dd92,_0x48dd92=void 0x0):_0x48dd92&&'object'==typeof _0x48dd92&&(_0x3cff23='POST'),0x0<_0x3fd57f['length']&&_0x34dd7b['ajax']({
'url':_0xb69559,'type':_0x3cff23||'GET','dataType':'html','data':_0x48dd92
})['done'](function(_0x191b87){
_0x253b52=arguments,_0x3fd57f['html'](_0x37f7c5?_0x34dd7b('<div>')['append'](_0x34dd7b['parseHTML'](_0x191b87))['find'](_0x37f7c5):_0x191b87);

})['always'](_0x4377cc&&function(_0x1da155,_0x5102c5){
_0x3fd57f['each'](function(){
_0x4377cc['apply'](this,_0x253b52||[_0x1da155['responseText'],_0x5102c5,_0x1da155]);

});

}),this;

},_0x34dd7b['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x4ece45,_0x25462e){
_0x34dd7b['fn'][_0x25462e]=function(_0x2ced0c){
return this['on'](_0x25462e,_0x2ced0c);

};

}),_0x34dd7b['expr']['pseudos']['animated']=function(_0x3a6523){
return _0x34dd7b['grep'](_0x34dd7b['timers'],function(_0x9658f6){
return _0x3a6523===_0x9658f6['elem'];

})['length'];

},_0x34dd7b['offset']={
'setOffset':function(_0x2e106b,_0x32120d,_0x9a3c80){
var _0xa3758a,_0x387605,_0x80117f,_0xfa865f,_0xe27aaa,_0x4ae6d4,_0x2d9576=_0x34dd7b['css'](_0x2e106b,'position'),_0x4b5fa5=_0x34dd7b(_0x2e106b),_0xbada0e={

};
'static'===_0x2d9576&&(_0x2e106b['style']['position']='relative'),_0xe27aaa=_0x4b5fa5['offset'](),_0x80117f=_0x34dd7b['css'](_0x2e106b,'top'),_0x4ae6d4=_0x34dd7b['css'](_0x2e106b,'left'),('absolute'===_0x2d9576||'fixed'===_0x2d9576)&&-0x1<(_0x80117f+_0x4ae6d4)['indexOf']('auto')?(_0xa3758a=_0x4b5fa5['position'](),_0xfa865f=_0xa3758a['top'],_0x387605=_0xa3758a['left']):(_0xfa865f=parseFloat(_0x80117f)||0x0,_0x387605=parseFloat(_0x4ae6d4)||0x0),_0x34dd7b['isFunction'](_0x32120d)&&(_0x32120d=_0x32120d['call'](_0x2e106b,_0x9a3c80,_0x34dd7b['extend']({

},_0xe27aaa))),null!=_0x32120d['top']&&(_0xbada0e['top']=_0x32120d['top']-_0xe27aaa['top']+_0xfa865f),null!=_0x32120d['left']&&(_0xbada0e['left']=_0x32120d['left']-_0xe27aaa['left']+_0x387605),'using'in _0x32120d?_0x32120d['using']['call'](_0x2e106b,_0xbada0e):_0x4b5fa5['css'](_0xbada0e);

}
},_0x34dd7b['fn']['extend']({
'offset':function(_0x4a92c9){
if(arguments['length'])return void 0x0===_0x4a92c9?this:this['each'](function(_0x3af232){
_0x34dd7b['offset']['setOffset'](this,_0x4a92c9,_0x3af232);

});
var _0xa4dd0e,_0xf7b06e,_0x5c3e2d,_0x348f86,_0xa3fd74=this[0x0];
if(_0xa3fd74)return _0xa3fd74['getClientRects']()['length']?(_0x5c3e2d=_0xa3fd74['getBoundingClientRect'](),_0xa4dd0e=_0xa3fd74['ownerDocument'],_0xf7b06e=_0xa4dd0e['documentElement'],_0x348f86=_0xa4dd0e['defaultView'],{
'top':_0x5c3e2d['top']+_0x348f86['pageYOffset']-_0xf7b06e['clientTop'],'left':_0x5c3e2d['left']+_0x348f86['pageXOffset']-_0xf7b06e['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x382fdd,_0x2c3f02,_0x212fd1=this[0x0],_0x5ce2e0={
'top':0x0,'left':0x0
};
return'fixed'===_0x34dd7b['css'](_0x212fd1,'position')?_0x2c3f02=_0x212fd1['getBoundingClientRect']():(_0x382fdd=this['offsetParent'](),_0x2c3f02=this['offset'](),_0x416915(_0x382fdd[0x0],'html')||(_0x5ce2e0=_0x382fdd['offset']()),_0x5ce2e0={
'top':_0x5ce2e0['top']+_0x34dd7b['css'](_0x382fdd[0x0],'borderTopWidth',!0x0),'left':_0x5ce2e0['left']+_0x34dd7b['css'](_0x382fdd[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x2c3f02['top']-_0x5ce2e0['top']-_0x34dd7b['css'](_0x212fd1,'marginTop',!0x0),'left':_0x2c3f02['left']-_0x5ce2e0['left']-_0x34dd7b['css'](_0x212fd1,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x18bb65=this['offsetParent'];
_0x18bb65&&'static'===_0x34dd7b['css'](_0x18bb65,'position');
)_0x18bb65=_0x18bb65['offsetParent'];
return _0x18bb65||_0x381dce;

});

}
}),_0x34dd7b['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x52485d,_0x1ca024){
var _0x10c88f='pageYOffset'===_0x1ca024;
_0x34dd7b['fn'][_0x52485d]=function(_0x4d1d16){
return _0x36c8ae(this,function(_0x3a2f4a,_0x36f28e,_0x29945a){
var _0x516649;
return _0x34dd7b['isWindow'](_0x3a2f4a)?_0x516649=_0x3a2f4a:0x9===_0x3a2f4a['nodeType']&&(_0x516649=_0x3a2f4a['defaultView']),void 0x0===_0x29945a?_0x516649?_0x516649[_0x1ca024]:_0x3a2f4a[_0x36f28e]:void(_0x516649?_0x516649['scrollTo'](_0x10c88f?_0x516649['pageXOffset']:_0x29945a,_0x10c88f?_0x29945a:_0x516649['pageYOffset']):_0x3a2f4a[_0x36f28e]=_0x29945a);

},_0x52485d,_0x4d1d16,arguments['length']);

};

}),_0x34dd7b['each'](['top','left'],function(_0x198ac4,_0x485872){
_0x34dd7b['cssHooks'][_0x485872]=_0x42db46(_0x52e202['pixelPosition'],function(_0x532765,_0x4c77e9){
if(_0x4c77e9)return _0x4c77e9=_0x4095f0(_0x532765,_0x485872),_0x550183['test'](_0x4c77e9)?_0x34dd7b(_0x532765)['position']()[_0x485872]+'px':_0x4c77e9;

});

}),_0x34dd7b['each']({
'Height':'height','Width':'width'
},function(_0x372a43,_0x5d5d4a){
_0x34dd7b['each']({
'padding':'inner'+_0x372a43,'content':_0x5d5d4a,'':'outer'+_0x372a43
},function(_0x55a19c,_0x443855){
_0x34dd7b['fn'][_0x443855]=function(_0x12df66,_0xf1009f){
var _0x1f03a2=arguments['length']&&(_0x55a19c||'boolean'!=typeof _0x12df66),_0x5c2c9b=_0x55a19c||(!0x0===_0x12df66||!0x0===_0xf1009f?'margin':'border');
return _0x36c8ae(this,function(_0x48e30f,_0xaa8ca5,_0xb4df9e){
var _0x583d0a;
return _0x34dd7b['isWindow'](_0x48e30f)?0x0===_0x443855['indexOf']('outer')?_0x48e30f['inner'+_0x372a43]:_0x48e30f['document']['documentElement']['client'+_0x372a43]:0x9===_0x48e30f['nodeType']?(_0x583d0a=_0x48e30f['documentElement'],Math['max'](_0x48e30f['body']['scroll'+_0x372a43],_0x583d0a['scroll'+_0x372a43],_0x48e30f['body']['offset'+_0x372a43],_0x583d0a['offset'+_0x372a43],_0x583d0a['client'+_0x372a43])):void 0x0===_0xb4df9e?_0x34dd7b['css'](_0x48e30f,_0xaa8ca5,_0x5c2c9b):_0x34dd7b['style'](_0x48e30f,_0xaa8ca5,_0xb4df9e,_0x5c2c9b);

},_0x5d5d4a,_0x1f03a2?_0x12df66:void 0x0,_0x1f03a2);

};

});

}),_0x34dd7b['fn']['extend']({
'bind':function(_0xd70899,_0x7ce880,_0x56d86e){
return this['on'](_0xd70899,null,_0x7ce880,_0x56d86e);

},'unbind':function(_0x102144,_0x19319f){
return this['off'](_0x102144,null,_0x19319f);

},'delegate':function(_0x4acc70,_0x502261,_0x479e55,_0x2d97ea){
return this['on'](_0x502261,_0x4acc70,_0x479e55,_0x2d97ea);

},'undelegate':function(_0xf9b8f8,_0x4b7a29,_0x9c8cf){
return 0x1===arguments['length']?this['off'](_0xf9b8f8,'**'):this['off'](_0x4b7a29,_0xf9b8f8||'**',_0x9c8cf);

}
}),_0x34dd7b['holdReady']=function(_0x29c3a0){
_0x29c3a0?_0x34dd7b['readyWait']++:_0x34dd7b['ready'](!0x0);

},_0x34dd7b['isArray']=Array['isArray'],_0x34dd7b['parseJSON']=JSON['parse'],_0x34dd7b['nodeName']=_0x416915,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x34dd7b;

});
var _0x347d33=_0x4fe6e1['jQuery'],_0xa22f1a=_0x4fe6e1['$'];
return _0x34dd7b['noConflict']=function(_0x5504a2){
return _0x4fe6e1['$']===_0x34dd7b&&(_0x4fe6e1['$']=_0xa22f1a),_0x5504a2&&_0x4fe6e1['jQuery']===_0x34dd7b&&(_0x4fe6e1['jQuery']=_0x347d33),_0x34dd7b;

},_0x5b91c0||(_0x4fe6e1['jQuery']=_0x4fe6e1['$']=_0x34dd7b),_0x34dd7b;

});
function getInternetExplorerVersion(){
var _0x1d391e=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x1d391e=parseFloat(RegExp['$1'])),_0x1d391e;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4492f8){
for(var _0xae47fe=window['location']['search']['substring'](0x1)['split']('&'),_0x276ab4=0x0;
_0x276ab4<_0xae47fe['length'];
_0x276ab4++){
var _0x571c1b=_0xae47fe[_0x276ab4]['split']('=');
if(decodeURIComponent(_0x571c1b[0x0])==_0x4492f8)return decodeURIComponent(_0x571c1b[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x544610,_0x2cce39){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x2cce39||null,this['settings']={

};
for(var _0x4c457e in this['defaults'])this['settings'][_0x4c457e]=this['defaults'][_0x4c457e];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x544610)){
for(var _0x117098 in _0x544610)this['settings'][_0x117098]=_0x544610[_0x117098];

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
var _0x2aeed0=this,_0x5153e4=this['settings'],_0x47d312={

},_0xbbdf8;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x47d312=jukebox['Manager']['features']);
if(!0x0===_0x47d312['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x466a82=function(_0xa1fc40){
_0x2aeed0['__addToManager'](_0xa1fc40);

};
this['context']['addEventListener']('canplaythrough',_0x466a82,!0x0),window['setTimeout'](function(){
_0x2aeed0['context']['removeEventListener']('canplaythrough',_0x466a82,!0x0),_0x466a82('timeout');

},_0x5153e4['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0xbbdf8 in this['HTML5API'])this[_0xbbdf8]=this['HTML5API'][_0xbbdf8];
0x1<_0x47d312['channels']?!0x0===_0x5153e4['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x5153e4['spritemap'][_0x5153e4['autoplay']]&&this['play'](_0x5153e4['autoplay']):0x1===_0x47d312['channels']&&void 0x0!==_0x5153e4['spritemap'][_0x5153e4['autoplay']]&&(this['backgroundMusic']=_0x5153e4['spritemap'][_0x5153e4['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x5153e4['autoplay'])),0x1==_0x47d312['channels']&&!0x0!==_0x5153e4['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x2aeed0['isPlaying']&&(_0x2aeed0['pause'](),_0x2aeed0['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x2aeed0['__wasAutoPaused']&&(_0x2aeed0['resume'](),delete _0x2aeed0['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x47d312['flashaudio']){
for(_0xbbdf8 in this['FLASHAPI'])this[_0xbbdf8]=this['FLASHAPI'][_0xbbdf8];
_0x47d312=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x5153e4['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x47d312),!0x0===_0x5153e4['autoplay']?this['play'](0x0):_0x5153e4['spritemap'][_0x5153e4['autoplay']]&&this['play'](_0x5153e4['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x2b752e){
var _0x354216,_0x470a9d=this['settings']['flashMediaElement'],_0x261fa7,_0x1fa923={
'flashvars':_0x2b752e['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x354216=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x354216);
var _0x4de8c9=document['createElement']('object');
_0x4de8c9['id']='jukebox-flashstream-'+this['id'],_0x4de8c9['setAttribute']('type','application/x-shockwave-flash'),_0x4de8c9['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x4de8c9['setAttribute']('width','0'),_0x4de8c9['setAttribute']('height','0'),_0x1fa923['movie']=_0x470a9d+'?x='+(Date['now']?Date['now']():+new Date()),_0x1fa923['flashvars']=_0x2b752e['join']('&amp;
');
for(_0x261fa7 in _0x1fa923)_0x2b752e=document['createElement']('param'),_0x2b752e['setAttribute']('name',_0x261fa7),_0x2b752e['setAttribute']('value',_0x1fa923[_0x261fa7]),_0x4de8c9['appendChild'](_0x2b752e);
_0x354216['outerHTML']=_0x4de8c9['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x354216=document['createElement']('embed'),_0x354216['id']='jukebox-flashstream-'+this['id'],_0x354216['setAttribute']('type','application/x-shockwave-flash'),_0x354216['setAttribute']('width','100'),_0x354216['setAttribute']('height','100'),_0x1fa923['play']=!0x1,_0x1fa923['loop']=!0x1,_0x1fa923['src']=_0x470a9d+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x261fa7 in _0x1fa923)_0x354216['setAttribute'](_0x261fa7,_0x1fa923[_0x261fa7]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x354216),this['context']=_0x354216;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x3d412f=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x3d412f,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x3d412f-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x17aade,_0x500ed4){
if(null!==this['isPlaying']&&!0x0!==_0x500ed4)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x17aade,this['id']);
else{
var _0x57d0d4=this['settings']['spritemap'],_0x46a092;
if(void 0x0!==_0x57d0d4[_0x17aade])_0x46a092=_0x57d0d4[_0x17aade]['start'];
else{
if('number'===typeof _0x17aade){
_0x46a092=_0x17aade;
for(var _0x516f85 in _0x57d0d4)if(_0x46a092>=_0x57d0d4[_0x516f85]['start']&&_0x46a092<=_0x57d0d4[_0x516f85]['end']){
_0x17aade=_0x516f85;
break;

}
}
}void 0x0!==_0x46a092&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x57d0d4[_0x17aade])&&(this['isPlaying']=this['settings']['spritemap'][_0x17aade],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x46a092));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x27a146){
_0x27a146='number'===typeof _0x27a146?_0x27a146:this['__lastPosition'];
if(null!==_0x27a146)return this['play'](_0x27a146),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x2124dc){
return this['context']['volume']=_0x2124dc,0.0001>Math['abs'](this['context']['volume']-_0x2124dc)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x39ebce){
try{
return this['context']['currentTime']=_0x39ebce,!0x0;

}catch(_0x412b0f){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x4c8bcc){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x4c8bcc),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x5370d7){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x5370d7):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x2203cf){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x37fbad in this['defaults'])this['settings'][_0x37fbad]=this['defaults'][_0x37fbad];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2203cf)){
for(var _0x521d0d in _0x2203cf)this['settings'][_0x521d0d]=_0x2203cf[_0x521d0d];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x202a46=window['Audio']&&new Audio();
if(_0x202a46&&_0x202a46['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x14d274=[{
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
}],_0x331902,_0x47ca0d,_0x36e77d=0x0,_0x251d9e=_0x14d274['length'];
_0x36e77d<_0x251d9e;
_0x36e77d++)if(_0x47ca0d=_0x14d274[_0x36e77d]['e'],_0x14d274[_0x36e77d]['m']['length']&&'object'===typeof _0x14d274[_0x36e77d]['m']){
for(var _0x130902=0x0,_0x52643c=_0x14d274[_0x36e77d]['m']['length'];
_0x130902<_0x52643c;
_0x130902++)if(_0x331902=_0x14d274[_0x36e77d]['m'][_0x130902],''!==_0x202a46['canPlayType'](_0x331902)){
this['codecs'][_0x47ca0d]=_0x331902;
break;

}else this['codecs'][_0x47ca0d]||(this['codecs'][_0x47ca0d]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x202a46['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x202a46['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x4c94d2){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x42c784){
return this['__players']&&void 0x0!==this['__players'][_0x42c784]?this['__players'][_0x42c784]:null;

},'__getClone':function(_0x270c5c,_0x56ee4a){
for(var _0x52bdc5 in this['__clones']){
var _0xde8ed8=this['__clones'][_0x52bdc5];
if(null===_0xde8ed8['isPlaying']&&_0xde8ed8['origin']===_0x270c5c)return _0xde8ed8;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x56ee4a)){
_0x52bdc5={

};
for(var _0x2ee332 in _0x56ee4a)_0x52bdc5[_0x2ee332]=_0x56ee4a[_0x2ee332];
return _0x52bdc5['autoplay']=!0x1,_0x2ee332=new jukebox['Player'](_0x52bdc5,_0x270c5c),_0x2ee332['isClone']=!0x0,_0x2ee332['wasReady']=!0x1,this['__clones'][_0x2ee332['id']]=_0x2ee332;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x1bd5c0=this['__queue'][0x0],_0x82eedb=this['__getPlayerById'](_0x1bd5c0['origin']);
if(null!==_0x82eedb){
var _0x5c64c7=this['__getClone'](_0x1bd5c0['origin'],_0x82eedb['settings']);
null!==_0x5c64c7&&(!0x0===this['features']['volume']&&(_0x82eedb=this['__players'][_0x1bd5c0['origin']])&&_0x5c64c7['setVolume'](_0x82eedb['getVolume']()),this['add'](_0x5c64c7),_0x5c64c7['play'](_0x1bd5c0['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x5c64c7 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x1bd5c0=this['__queue'][0x0],_0x82eedb=this['__getPlayerById'](_0x1bd5c0['origin']),null!==_0x82eedb&&_0x82eedb['play'](_0x1bd5c0['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x1bd5c0=this['__players'][_0x5c64c7],_0x82eedb=_0x1bd5c0['getCurrentTime']()||0x0,_0x1bd5c0['isPlaying']&&!0x1===_0x1bd5c0['wasReady']?_0x1bd5c0['wasReady']=_0x1bd5c0['setCurrentTime'](_0x1bd5c0['isPlaying']['start']):_0x1bd5c0['isPlaying']&&!0x0===_0x1bd5c0['wasReady']?_0x82eedb>_0x1bd5c0['isPlaying']['end']&&(!0x0===_0x1bd5c0['isPlaying']['loop']?_0x1bd5c0['play'](_0x1bd5c0['isPlaying']['start'],!0x0):_0x1bd5c0['stop']()):_0x1bd5c0['isClone']&&null===_0x1bd5c0['isPlaying']?this['remove'](_0x1bd5c0):void 0x0!==_0x1bd5c0['backgroundMusic']&&null===_0x1bd5c0['isPlaying']&&_0x82eedb>_0x1bd5c0['backgroundMusic']['end']&&_0x1bd5c0['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x50dc45){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x50dc45)&&(_0x50dc45=[_0x50dc45]);
for(var _0x1abbd5=0x0,_0x5cff3c=_0x50dc45['length'];
_0x1abbd5<_0x5cff3c;
_0x1abbd5++){
var _0x2ca241=_0x50dc45[_0x1abbd5],_0x3b5d10=_0x2ca241['match'](/\.([^\.]*)$/)[0x1];
if(_0x3b5d10&&this['codecs'][_0x3b5d10])return _0x2ca241;

}return null;

},'add':function(_0x13c6ff){
return _0x13c6ff instanceof jukebox['Player']&&void 0x0===this['__players'][_0x13c6ff['id']]?(this['__playersLength']++,this['__players'][_0x13c6ff['id']]=_0x13c6ff,!0x0):!0x1;

},'remove':function(_0x516ee0){
return _0x516ee0 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x516ee0['id']]?(this['__playersLength']--,delete this['__players'][_0x516ee0['id']],!0x0):!0x1;

},'addToQueue':function(_0x4defe6,_0x41e1e4){
return('string'===typeof _0x4defe6||'number'===typeof _0x4defe6)&&void 0x0!==this['__players'][_0x41e1e4]?(this['__queue']['push']({
'pointer':_0x4defe6,'origin':_0x41e1e4
}),!0x0):!0x1;

}
},(function(){
var _0x4ed7b1=function(){
this['init']();

};
_0x4ed7b1['prototype']={
'init':function(){
var _0x1c338c=this||_0x203693;
return _0x1c338c['_counter']=0x3e8,_0x1c338c['_html5AudioPool']=[],_0x1c338c['html5PoolSize']=0xa,_0x1c338c['_codecs']={

},_0x1c338c['_howls']=[],_0x1c338c['_muted']=!0x1,_0x1c338c['_volume']=0x1,_0x1c338c['_canPlayEvent']='canplaythrough',_0x1c338c['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x1c338c['masterGain']=null,_0x1c338c['noAudio']=!0x1,_0x1c338c['usingWebAudio']=!0x0,_0x1c338c['autoSuspend']=!0x1,_0x1c338c['ctx']=null,_0x1c338c['autoUnlock']=!0x0,_0x1c338c['_setup'](),_0x1c338c;

},'volume':function(_0x3e78ea){
var _0x1bd006=this||_0x203693;
_0x3e78ea=parseFloat(_0x3e78ea),_0x1bd006['ctx']||_0x1aa677();
if('undefined'!==typeof _0x3e78ea&&0x0<=_0x3e78ea&&0x1>=_0x3e78ea){
_0x1bd006['_volume']=_0x3e78ea;
if(_0x1bd006['_muted'])return _0x1bd006;
_0x1bd006['usingWebAudio']&&_0x1bd006['masterGain']['gain']['setValueAtTime'](_0x3e78ea,_0x203693['ctx']['currentTime']);
for(var _0x3f980b=0x0;
_0x3f980b<_0x1bd006['_howls']['length'];
_0x3f980b++)if(!_0x1bd006['_howls'][_0x3f980b]['_webAudio'])for(var _0x1e4a44=_0x1bd006['_howls'][_0x3f980b]['_getSoundIds'](),_0x56786c=0x0;
_0x56786c<_0x1e4a44['length'];
_0x56786c++){
var _0x4d75b7=_0x1bd006['_howls'][_0x3f980b]['_soundById'](_0x1e4a44[_0x56786c]);
_0x4d75b7&&_0x4d75b7['_node']&&(_0x4d75b7['_node']['volume']=_0x4d75b7['_volume']*_0x3e78ea);

}return _0x1bd006;

}return _0x1bd006['_volume'];

},'mute':function(_0x510eed){
var _0x1b1b76=this||_0x203693;
_0x1b1b76['ctx']||_0x1aa677(),_0x1b1b76['_muted']=_0x510eed,_0x1b1b76['usingWebAudio']&&_0x1b1b76['masterGain']['gain']['setValueAtTime'](_0x510eed?0x0:_0x1b1b76['_volume'],_0x203693['ctx']['currentTime']);
for(var _0x18185f=0x0;
_0x18185f<_0x1b1b76['_howls']['length'];
_0x18185f++)if(!_0x1b1b76['_howls'][_0x18185f]['_webAudio'])for(var _0x1076de=_0x1b1b76['_howls'][_0x18185f]['_getSoundIds'](),_0x19e62e=0x0;
_0x19e62e<_0x1076de['length'];
_0x19e62e++){
var _0x4142d5=_0x1b1b76['_howls'][_0x18185f]['_soundById'](_0x1076de[_0x19e62e]);
_0x4142d5&&_0x4142d5['_node']&&(_0x4142d5['_node']['muted']=_0x510eed?!0x0:_0x4142d5['_muted']);

}return _0x1b1b76;

},'stop':function(){
for(var _0x146f0f=this||_0x203693,_0x2ca0f3=0x0;
_0x2ca0f3<_0x146f0f['_howls']['length'];
_0x2ca0f3++)_0x146f0f['_howls'][_0x2ca0f3]['stop']();
return _0x146f0f;

},'unload':function(){
for(var _0x23132c=this||_0x203693,_0x3b2907=_0x23132c['_howls']['length']-0x1;
0x0<=_0x3b2907;
_0x3b2907--)_0x23132c['_howls'][_0x3b2907]['unload']();
return _0x23132c['usingWebAudio']&&_0x23132c['ctx']&&'undefined'!==typeof _0x23132c['ctx']['close']&&(_0x23132c['ctx']['close'](),_0x23132c['ctx']=null,_0x1aa677()),_0x23132c;

},'codecs':function(_0x2499ee){
return(this||_0x203693)['_codecs'][_0x2499ee['replace'](/^x-/,'')];

},'_setup':function(){
var _0x495134=this||_0x203693;
_0x495134['state']=_0x495134['ctx']?_0x495134['ctx']['state']||'suspended':'suspended',_0x495134['_autoSuspend']();
if(!_0x495134['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x1dddb8=new Audio();
'undefined'===typeof _0x1dddb8['oncanplaythrough']&&(_0x495134['_canPlayEvent']='canplay');

}catch(_0x12a637){
_0x495134['noAudio']=!0x0;

}else _0x495134['noAudio']=!0x0;

}try{
_0x1dddb8=new Audio(),_0x1dddb8['muted']&&(_0x495134['noAudio']=!0x0);

}catch(_0x3741c6){

}return _0x495134['noAudio']||_0x495134['_setupCodecs'](),_0x495134;

},'_setupCodecs':function(){
var _0x525b42=this||_0x203693,_0x200eae=null;
try{
_0x200eae='undefined'!==typeof Audio?new Audio():null;

}catch(_0x1b7f60){
return _0x525b42;

}if(!_0x200eae||'function'!==typeof _0x200eae['canPlayType'])return _0x525b42;
var _0x1b96ad=_0x200eae['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x49ede4=_0x525b42['_navigator']&&_0x525b42['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x49ede4=_0x49ede4&&0x21>parseInt(_0x49ede4[0x0]['split']('/')[0x1],0xa);
return _0x525b42['_codecs']={
'mp3':!(_0x49ede4||!_0x1b96ad&&!_0x200eae['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x1b96ad,'opus':!!_0x200eae['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x200eae['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x200eae['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x200eae['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x200eae['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x200eae['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x200eae['canPlayType']('audio/x-m4a;
')||_0x200eae['canPlayType']('audio/m4a;
')||_0x200eae['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x200eae['canPlayType']('audio/x-m4b;
')||_0x200eae['canPlayType']('audio/m4b;
')||_0x200eae['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x200eae['canPlayType']('audio/x-mp4;
')||_0x200eae['canPlayType']('audio/mp4;
')||_0x200eae['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x200eae['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x200eae['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x200eae['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x200eae['canPlayType']('audio/x-flac;
')||_0x200eae['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x525b42;

},'_unlockAudio':function(){
var _0x5696bd=this||_0x203693;
if(!_0x5696bd['_audioUnlocked']&&_0x5696bd['ctx']){
_0x5696bd['_audioUnlocked']=!0x1,_0x5696bd['autoUnlock']=!0x1,!_0x5696bd['_mobileUnloaded']&&0xac44!==_0x5696bd['ctx']['sampleRate']&&(_0x5696bd['_mobileUnloaded']=!0x0,_0x5696bd['unload']()),_0x5696bd['_scratchBuffer']=_0x5696bd['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x4ca1ad=function(){
for(;
_0x5696bd['_html5AudioPool']['length']<_0x5696bd['html5PoolSize'];
)try{
var _0x29b286=new Audio();
_0x29b286['_unlocked']=!0x0,_0x5696bd['_releaseHtml5Audio'](_0x29b286);

}catch(_0x3f094a){
_0x5696bd['noAudio']=!0x0;
break;

}for(_0x29b286=0x0;
_0x29b286<_0x5696bd['_howls']['length'];
_0x29b286++)if(!_0x5696bd['_howls'][_0x29b286]['_webAudio'])for(var _0x1be09d=_0x5696bd['_howls'][_0x29b286]['_getSoundIds'](),_0x960f86=0x0;
_0x960f86<_0x1be09d['length'];
_0x960f86++){
var _0x37f4f3=_0x5696bd['_howls'][_0x29b286]['_soundById'](_0x1be09d[_0x960f86]);
_0x37f4f3&&_0x37f4f3['_node']&&!_0x37f4f3['_node']['_unlocked']&&(_0x37f4f3['_node']['_unlocked']=!0x0,_0x37f4f3['_node']['load']());

}_0x5696bd['_autoResume']();
var _0x4e47aa=_0x5696bd['ctx']['createBufferSource']();
_0x4e47aa['buffer']=_0x5696bd['_scratchBuffer'],_0x4e47aa['connect'](_0x5696bd['ctx']['destination']),'undefined'===typeof _0x4e47aa['start']?_0x4e47aa['noteOn'](0x0):_0x4e47aa['start'](0x0),'function'===typeof _0x5696bd['ctx']['resume']&&_0x5696bd['ctx']['resume'](),_0x4e47aa['onended']=function(){
_0x4e47aa['disconnect'](0x0),_0x5696bd['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x4ca1ad,!0x0),document['removeEventListener']('touchend',_0x4ca1ad,!0x0),document['removeEventListener']('click',_0x4ca1ad,!0x0);
for(var _0x5e6403=0x0;
_0x5e6403<_0x5696bd['_howls']['length'];
_0x5e6403++)_0x5696bd['_howls'][_0x5e6403]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x4ca1ad,!0x0),document['addEventListener']('touchend',_0x4ca1ad,!0x0),document['addEventListener']('click',_0x4ca1ad,!0x0),_0x5696bd;

}
},'_obtainHtml5Audio':function(){
var _0x3f6f07=this||_0x203693;
if(_0x3f6f07['_html5AudioPool']['length'])return _0x3f6f07['_html5AudioPool']['pop']();
return(_0x3f6f07=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x3f6f07 instanceof Promise||'function'===typeof _0x3f6f07['then'])&&_0x3f6f07['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x5c4222){
var _0x55781b=this||_0x203693;
return _0x5c4222['_unlocked']&&_0x55781b['_html5AudioPool']['push'](_0x5c4222),_0x55781b;

},'_autoSuspend':function(){
var _0x7b40a4=this;
if(_0x7b40a4['autoSuspend']&&_0x7b40a4['ctx']&&'undefined'!==typeof _0x7b40a4['ctx']['suspend']&&_0x203693['usingWebAudio']){
for(var _0x49de1b=0x0;
_0x49de1b<_0x7b40a4['_howls']['length'];
_0x49de1b++)if(_0x7b40a4['_howls'][_0x49de1b]['_webAudio']){
for(var _0x445d22=0x0;
_0x445d22<_0x7b40a4['_howls'][_0x49de1b]['_sounds']['length'];
_0x445d22++)if(!_0x7b40a4['_howls'][_0x49de1b]['_sounds'][_0x445d22]['_paused'])return _0x7b40a4;

}return _0x7b40a4['_suspendTimer']&&clearTimeout(_0x7b40a4['_suspendTimer']),_0x7b40a4['_suspendTimer']=setTimeout(function(){
if(_0x7b40a4['autoSuspend']){
_0x7b40a4['_suspendTimer']=null,_0x7b40a4['state']='suspending';
var _0x8a091d=function(){
_0x7b40a4['state']='suspended',_0x7b40a4['_resumeAfterSuspend']&&(delete _0x7b40a4['_resumeAfterSuspend'],_0x7b40a4['_autoResume']());

};
_0x7b40a4['ctx']['suspend']()['then'](_0x8a091d,_0x8a091d);

}
},0x7530),_0x7b40a4;

}
},'_autoResume':function(){
var _0x2fa655=this;
if(_0x2fa655['ctx']&&'undefined'!==typeof _0x2fa655['ctx']['resume']&&_0x203693['usingWebAudio'])return'running'===_0x2fa655['state']&&'interrupted'!==_0x2fa655['ctx']['state']&&_0x2fa655['_suspendTimer']?(clearTimeout(_0x2fa655['_suspendTimer']),_0x2fa655['_suspendTimer']=null):'suspended'===_0x2fa655['state']||'running'===_0x2fa655['state']&&'interrupted'===_0x2fa655['ctx']['state']?(_0x2fa655['ctx']['resume']()['then'](function(){
_0x2fa655['state']='running';
for(var _0x22e598=0x0;
_0x22e598<_0x2fa655['_howls']['length'];
_0x22e598++)_0x2fa655['_howls'][_0x22e598]['_emit']('resume');

}),_0x2fa655['_suspendTimer']&&(clearTimeout(_0x2fa655['_suspendTimer']),_0x2fa655['_suspendTimer']=null)):'suspending'===_0x2fa655['state']&&(_0x2fa655['_resumeAfterSuspend']=!0x0),_0x2fa655;

}
};
var _0x203693=new _0x4ed7b1(),_0x1aec77=function(_0x4cb4b9){
!_0x4cb4b9['src']||0x0===_0x4cb4b9['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4cb4b9);

};
_0x1aec77['prototype']={
'init':function(_0x568ef3){
var _0x33f6fe=this;
return _0x203693['ctx']||_0x1aa677(),_0x33f6fe['_autoplay']=_0x568ef3['autoplay']||!0x1,_0x33f6fe['_format']='string'!==typeof _0x568ef3['format']?_0x568ef3['format']:[_0x568ef3['format']],_0x33f6fe['_html5']=_0x568ef3['html5']||!0x1,_0x33f6fe['_muted']=_0x568ef3['mute']||!0x1,_0x33f6fe['_loop']=_0x568ef3['loop']||!0x1,_0x33f6fe['_pool']=_0x568ef3['pool']||0x5,_0x33f6fe['_preload']='boolean'===typeof _0x568ef3['preload']||'metadata'===_0x568ef3['preload']?_0x568ef3['preload']:!0x0,_0x33f6fe['_rate']=_0x568ef3['rate']||0x1,_0x33f6fe['_sprite']=_0x568ef3['sprite']||{

},_0x33f6fe['_src']='string'!==typeof _0x568ef3['src']?_0x568ef3['src']:[_0x568ef3['src']],_0x33f6fe['_volume']=void 0x0!==_0x568ef3['volume']?_0x568ef3['volume']:0x1,_0x33f6fe['_xhr']={
'method':_0x568ef3['xhr']&&_0x568ef3['xhr']['method']?_0x568ef3['xhr']['method']:'GET','headers':_0x568ef3['xhr']&&_0x568ef3['xhr']['headers']?_0x568ef3['xhr']['headers']:null,'withCredentials':_0x568ef3['xhr']&&_0x568ef3['xhr']['withCredentials']?_0x568ef3['xhr']['withCredentials']:!0x1
},_0x33f6fe['_duration']=0x0,_0x33f6fe['_state']='unloaded',_0x33f6fe['_sounds']=[],_0x33f6fe['_endTimers']={

},_0x33f6fe['_queue']=[],_0x33f6fe['_playLock']=!0x1,_0x33f6fe['_onend']=_0x568ef3['onend']?[{
'fn':_0x568ef3['onend']
}]:[],_0x33f6fe['_onfade']=_0x568ef3['onfade']?[{
'fn':_0x568ef3['onfade']
}]:[],_0x33f6fe['_onload']=_0x568ef3['onload']?[{
'fn':_0x568ef3['onload']
}]:[],_0x33f6fe['_onloaderror']=_0x568ef3['onloaderror']?[{
'fn':_0x568ef3['onloaderror']
}]:[],_0x33f6fe['_onplayerror']=_0x568ef3['onplayerror']?[{
'fn':_0x568ef3['onplayerror']
}]:[],_0x33f6fe['_onpause']=_0x568ef3['onpause']?[{
'fn':_0x568ef3['onpause']
}]:[],_0x33f6fe['_onplay']=_0x568ef3['onplay']?[{
'fn':_0x568ef3['onplay']
}]:[],_0x33f6fe['_onstop']=_0x568ef3['onstop']?[{
'fn':_0x568ef3['onstop']
}]:[],_0x33f6fe['_onmute']=_0x568ef3['onmute']?[{
'fn':_0x568ef3['onmute']
}]:[],_0x33f6fe['_onvolume']=_0x568ef3['onvolume']?[{
'fn':_0x568ef3['onvolume']
}]:[],_0x33f6fe['_onrate']=_0x568ef3['onrate']?[{
'fn':_0x568ef3['onrate']
}]:[],_0x33f6fe['_onseek']=_0x568ef3['onseek']?[{
'fn':_0x568ef3['onseek']
}]:[],_0x33f6fe['_onunlock']=_0x568ef3['onunlock']?[{
'fn':_0x568ef3['onunlock']
}]:[],_0x33f6fe['_onresume']=[],_0x33f6fe['_webAudio']=_0x203693['usingWebAudio']&&!_0x33f6fe['_html5'],'undefined'!==typeof _0x203693['ctx']&&_0x203693['ctx']&&_0x203693['autoUnlock']&&_0x203693['_unlockAudio'](),_0x203693['_howls']['push'](_0x33f6fe),_0x33f6fe['_autoplay']&&_0x33f6fe['_queue']['push']({
'event':'play','action':function(){
_0x33f6fe['play']();

}
}),_0x33f6fe['_preload']&&'none'!==_0x33f6fe['_preload']&&_0x33f6fe['load'](),_0x33f6fe;

},'load':function(){
var _0x5af77f=null;
if(_0x203693['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x41f6f2=0x0;
_0x41f6f2<this['_src']['length'];
_0x41f6f2++){
var _0x2a3075,_0x19c353;
if(this['_format']&&this['_format'][_0x41f6f2])_0x2a3075=this['_format'][_0x41f6f2];
else{
_0x19c353=this['_src'][_0x41f6f2];
if('string'!==typeof _0x19c353){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x2a3075=/^data:audio\/([^;
,]+);
/i['exec'](_0x19c353))||(_0x2a3075=/\.([^.]+)$/['exec'](_0x19c353['split']('?',0x1)[0x0])),_0x2a3075&&(_0x2a3075=_0x2a3075[0x1]['toLowerCase']());

}_0x2a3075||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x2a3075&&_0x203693['codecs'](_0x2a3075)){
_0x5af77f=this['_src'][_0x41f6f2];
break;

}
}if(_0x5af77f){
this['_src']=_0x5af77f,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x5af77f['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x2292a1(this);
if(this['_webAudio']){
var _0x3f3dc8=this,_0x227f65=_0x3f3dc8['_src'];
if(_0x444e07[_0x227f65])_0x3f3dc8['_duration']=_0x444e07[_0x227f65]['duration'],_0x26af2b(_0x3f3dc8);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x227f65)){
_0x5af77f=atob(_0x227f65['split'](',')[0x1]),_0x41f6f2=new Uint8Array(_0x5af77f['length']);
for(_0x2a3075=0x0;
_0x2a3075<_0x5af77f['length'];
++_0x2a3075)_0x41f6f2[_0x2a3075]=_0x5af77f['charCodeAt'](_0x2a3075);
_0x28a85e(_0x41f6f2['buffer'],_0x3f3dc8);

}else{
var _0x14fc48=new XMLHttpRequest();
_0x14fc48['open'](_0x3f3dc8['_xhr']['method'],_0x227f65,!0x0),_0x14fc48['withCredentials']=_0x3f3dc8['_xhr']['withCredentials'],_0x14fc48['responseType']='arraybuffer',_0x3f3dc8['_xhr']['headers']&&Object['keys'](_0x3f3dc8['_xhr']['headers'])['forEach'](function(_0x325e70){
_0x14fc48['setRequestHeader'](_0x325e70,_0x3f3dc8['_xhr']['headers'][_0x325e70]);

}),_0x14fc48['onload']=function(){
var _0x4fe0d6=(_0x14fc48['status']+'')[0x0];
'0'!==_0x4fe0d6&&'2'!==_0x4fe0d6&&'3'!==_0x4fe0d6?_0x3f3dc8['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x14fc48['status']+'.'):_0x28a85e(_0x14fc48['response'],_0x3f3dc8);

},_0x14fc48['onerror']=function(){
_0x3f3dc8['_webAudio']&&(_0x3f3dc8['_html5']=!0x0,_0x3f3dc8['_webAudio']=!0x1,_0x3f3dc8['_sounds']=[],delete _0x444e07[_0x227f65],_0x3f3dc8['load']());

};
try{
_0x14fc48['send']();

}catch(_0x5cf0e3){
_0x14fc48['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0xfa71d6,_0x421b12){
var _0x5c857d=this,_0x986b7b=null;
if('number'===typeof _0xfa71d6)_0x986b7b=_0xfa71d6,_0xfa71d6=null;
else{
if('string'===typeof _0xfa71d6&&'loaded'===_0x5c857d['_state']&&!_0x5c857d['_sprite'][_0xfa71d6])return null;
if('undefined'===typeof _0xfa71d6&&(_0xfa71d6='__default',!_0x5c857d['_playLock'])){
for(var _0xe6f901=0x0,_0x289906=0x0;
_0x289906<_0x5c857d['_sounds']['length'];
_0x289906++)_0x5c857d['_sounds'][_0x289906]['_paused']&&!_0x5c857d['_sounds'][_0x289906]['_ended']&&(_0xe6f901++,_0x986b7b=_0x5c857d['_sounds'][_0x289906]['_id']);
0x1===_0xe6f901?_0xfa71d6=null:_0x986b7b=null;

}
}var _0x4bc4a0=_0x986b7b?_0x5c857d['_soundById'](_0x986b7b):_0x5c857d['_inactiveSound']();
if(!_0x4bc4a0)return null;
_0x986b7b&&!_0xfa71d6&&(_0xfa71d6=_0x4bc4a0['_sprite']||'__default');
if('loaded'!==_0x5c857d['_state']){
_0x4bc4a0['_sprite']=_0xfa71d6,_0x4bc4a0['_ended']=!0x1;
var _0x415984=_0x4bc4a0['_id'];
return _0x5c857d['_queue']['push']({
'event':'play','action':function(){
_0x5c857d['play'](_0x415984);

}
}),_0x415984;

}if(_0x986b7b&&!_0x4bc4a0['_paused'])return _0x421b12||_0x5c857d['_loadQueue']('play'),_0x4bc4a0['_id'];
_0x5c857d['_webAudio']&&_0x203693['_autoResume']();
var _0xf3d5a6=Math['max'](0x0,0x0<_0x4bc4a0['_seek']?_0x4bc4a0['_seek']:_0x5c857d['_sprite'][_0xfa71d6][0x0]/0x3e8),_0x3cf758=Math['max'](0x0,(_0x5c857d['_sprite'][_0xfa71d6][0x0]+_0x5c857d['_sprite'][_0xfa71d6][0x1])/0x3e8-_0xf3d5a6),_0x3ce03b=0x3e8*_0x3cf758/Math['abs'](_0x4bc4a0['_rate']),_0x295d50=_0x5c857d['_sprite'][_0xfa71d6][0x0]/0x3e8,_0xeac2f6=(_0x5c857d['_sprite'][_0xfa71d6][0x0]+_0x5c857d['_sprite'][_0xfa71d6][0x1])/0x3e8;
_0x4bc4a0['_sprite']=_0xfa71d6,_0x4bc4a0['_ended']=!0x1;
var _0xfe8102=function(){
_0x4bc4a0['_paused']=!0x1,_0x4bc4a0['_seek']=_0xf3d5a6,_0x4bc4a0['_start']=_0x295d50,_0x4bc4a0['_stop']=_0xeac2f6,_0x4bc4a0['_loop']=!(!_0x4bc4a0['_loop']&&!_0x5c857d['_sprite'][_0xfa71d6][0x2]);

};
if(_0xf3d5a6>=_0xeac2f6)_0x5c857d['_ended'](_0x4bc4a0);
else{
var _0xd4f824=_0x4bc4a0['_node'];
if(_0x5c857d['_webAudio'])_0x986b7b=function(){
_0x5c857d['_playLock']=!0x1,_0xfe8102(),_0x5c857d['_refreshBuffer'](_0x4bc4a0),_0xd4f824['gain']['setValueAtTime'](_0x4bc4a0['_muted']||_0x5c857d['_muted']?0x0:_0x4bc4a0['_volume'],_0x203693['ctx']['currentTime']),_0x4bc4a0['_playStart']=_0x203693['ctx']['currentTime'],'undefined'===typeof _0xd4f824['bufferSource']['start']?_0x4bc4a0['_loop']?_0xd4f824['bufferSource']['noteGrainOn'](0x0,_0xf3d5a6,0x15180):_0xd4f824['bufferSource']['noteGrainOn'](0x0,_0xf3d5a6,_0x3cf758):_0x4bc4a0['_loop']?_0xd4f824['bufferSource']['start'](0x0,_0xf3d5a6,0x15180):_0xd4f824['bufferSource']['start'](0x0,_0xf3d5a6,_0x3cf758),Infinity!==_0x3ce03b&&(_0x5c857d['_endTimers'][_0x4bc4a0['_id']]=setTimeout(_0x5c857d['_ended']['bind'](_0x5c857d,_0x4bc4a0),_0x3ce03b)),_0x421b12||setTimeout(function(){
_0x5c857d['_emit']('play',_0x4bc4a0['_id']),_0x5c857d['_loadQueue']();

},0x0);

},'running'===_0x203693['state']&&'interrupted'!==_0x203693['ctx']['state']?_0x986b7b():(_0x5c857d['_playLock']=!0x0,_0x5c857d['once']('resume',_0x986b7b),_0x5c857d['_clearTimer'](_0x4bc4a0['_id']));
else{
var _0x1403fa=function(){
_0xd4f824['currentTime']=_0xf3d5a6,_0xd4f824['muted']=_0x4bc4a0['_muted']||_0x5c857d['_muted']||_0x203693['_muted']||_0xd4f824['muted'],_0xd4f824['volume']=_0x4bc4a0['_volume']*_0x203693['volume'](),_0xd4f824['playbackRate']=_0x4bc4a0['_rate'];
try{
var _0xb6a579=_0xd4f824['play']();
_0xb6a579&&'undefined'!==typeof Promise&&(_0xb6a579 instanceof Promise||'function'===typeof _0xb6a579['then'])?(_0x5c857d['_playLock']=!0x0,_0xfe8102(),_0xb6a579['then'](function(){
_0x5c857d['_playLock']=!0x1,_0xd4f824['_unlocked']=!0x0,_0x421b12||(_0x5c857d['_emit']('play',_0x4bc4a0['_id']),_0x5c857d['_loadQueue']());

})['catch'](function(){
_0x5c857d['_playLock']=!0x1,_0x5c857d['_emit']('playerror',_0x4bc4a0['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x4bc4a0['_ended']=!0x0,_0x4bc4a0['_paused']=!0x0;

})):_0x421b12||(_0x5c857d['_playLock']=!0x1,_0xfe8102(),_0x5c857d['_emit']('play',_0x4bc4a0['_id']),_0x5c857d['_loadQueue']()),_0xd4f824['playbackRate']=_0x4bc4a0['_rate'],_0xd4f824['paused']?_0x5c857d['_emit']('playerror',_0x4bc4a0['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0xfa71d6||_0x4bc4a0['_loop']?_0x5c857d['_endTimers'][_0x4bc4a0['_id']]=setTimeout(_0x5c857d['_ended']['bind'](_0x5c857d,_0x4bc4a0),_0x3ce03b):(_0x5c857d['_endTimers'][_0x4bc4a0['_id']]=function(){
_0x5c857d['_ended'](_0x4bc4a0),_0xd4f824['removeEventListener']('ended',_0x5c857d['_endTimers'][_0x4bc4a0['_id']],!0x1);

},_0xd4f824['addEventListener']('ended',_0x5c857d['_endTimers'][_0x4bc4a0['_id']],!0x1));

}catch(_0x4c2758){
_0x5c857d['_emit']('playerror',_0x4bc4a0['_id'],_0x4c2758);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0xd4f824['src']&&(_0xd4f824['src']=_0x5c857d['_src'],_0xd4f824['load']()),_0x986b7b=window&&window['ejecta']||!_0xd4f824['readyState']&&_0x203693['_navigator']['isCocoonJS'];
if(0x3<=_0xd4f824['readyState']||_0x986b7b)_0x1403fa();
else{
_0x5c857d['_playLock']=!0x0;
var _0x4b9049=function(){
_0x1403fa(),_0xd4f824['removeEventListener'](_0x203693['_canPlayEvent'],_0x4b9049,!0x1);

};
_0xd4f824['addEventListener'](_0x203693['_canPlayEvent'],_0x4b9049,!0x1),_0x5c857d['_clearTimer'](_0x4bc4a0['_id']);

}
}return _0x4bc4a0['_id'];

}
},'pause':function(_0x443a21,_0x42dc9b){
var _0x4c5ef2=this;
if('loaded'!==_0x4c5ef2['_state']||_0x4c5ef2['_playLock'])return _0x4c5ef2['_queue']['push']({
'event':'pause','action':function(){
_0x4c5ef2['pause'](_0x443a21);

}
}),_0x4c5ef2;
for(var _0x2238c9=_0x4c5ef2['_getSoundIds'](_0x443a21),_0x550a54=0x0;
_0x550a54<_0x2238c9['length'];
_0x550a54++){
_0x4c5ef2['_clearTimer'](_0x2238c9[_0x550a54]);
var _0x244fa1=_0x4c5ef2['_soundById'](_0x2238c9[_0x550a54]);
if(_0x244fa1&&!_0x244fa1['_paused']&&(_0x244fa1['_seek']=_0x4c5ef2['seek'](_0x2238c9[_0x550a54]),_0x244fa1['_rateSeek']=0x0,_0x244fa1['_paused']=!0x0,_0x4c5ef2['_stopFade'](_0x2238c9[_0x550a54]),_0x244fa1['_node'])){
if(_0x4c5ef2['_webAudio']){
if(!_0x244fa1['_node']['bufferSource'])continue;
'undefined'===typeof _0x244fa1['_node']['bufferSource']['stop']?_0x244fa1['_node']['bufferSource']['noteOff'](0x0):_0x244fa1['_node']['bufferSource']['stop'](0x0),_0x4c5ef2['_cleanBuffer'](_0x244fa1['_node']);

}else(!isNaN(_0x244fa1['_node']['duration'])||Infinity===_0x244fa1['_node']['duration'])&&_0x244fa1['_node']['pause']();

}_0x42dc9b||_0x4c5ef2['_emit']('pause',_0x244fa1?_0x244fa1['_id']:null);

}return _0x4c5ef2;

},'stop':function(_0xa5869a,_0x4f42fc){
var _0x5949c7=this;
if('loaded'!==_0x5949c7['_state']||_0x5949c7['_playLock'])return _0x5949c7['_queue']['push']({
'event':'stop','action':function(){
_0x5949c7['stop'](_0xa5869a);

}
}),_0x5949c7;
for(var _0x189551=_0x5949c7['_getSoundIds'](_0xa5869a),_0xecf596=0x0;
_0xecf596<_0x189551['length'];
_0xecf596++){
_0x5949c7['_clearTimer'](_0x189551[_0xecf596]);
var _0x56e48e=_0x5949c7['_soundById'](_0x189551[_0xecf596]);
if(_0x56e48e){
_0x56e48e['_seek']=_0x56e48e['_start']||0x0,_0x56e48e['_rateSeek']=0x0,_0x56e48e['_paused']=!0x0,_0x56e48e['_ended']=!0x0,_0x5949c7['_stopFade'](_0x189551[_0xecf596]);
if(_0x56e48e['_node']){
if(_0x5949c7['_webAudio'])_0x56e48e['_node']['bufferSource']&&('undefined'===typeof _0x56e48e['_node']['bufferSource']['stop']?_0x56e48e['_node']['bufferSource']['noteOff'](0x0):_0x56e48e['_node']['bufferSource']['stop'](0x0),_0x5949c7['_cleanBuffer'](_0x56e48e['_node']));
else{
if(!isNaN(_0x56e48e['_node']['duration'])||Infinity===_0x56e48e['_node']['duration'])_0x56e48e['_node']['currentTime']=_0x56e48e['_start']||0x0,_0x56e48e['_node']['pause'](),Infinity===_0x56e48e['_node']['duration']&&_0x5949c7['_clearSound'](_0x56e48e['_node']);

}
}_0x4f42fc||_0x5949c7['_emit']('stop',_0x56e48e['_id']);

}
}return _0x5949c7;

},'mute':function(_0x48b196,_0x3ee7e2){
var _0x19517c=this;
if('loaded'!==_0x19517c['_state']||_0x19517c['_playLock'])return _0x19517c['_queue']['push']({
'event':'mute','action':function(){
_0x19517c['mute'](_0x48b196,_0x3ee7e2);

}
}),_0x19517c;
if('undefined'===typeof _0x3ee7e2){
if('boolean'===typeof _0x48b196)_0x19517c['_muted']=_0x48b196;
else return _0x19517c['_muted'];

}for(var _0x3497c1=_0x19517c['_getSoundIds'](_0x3ee7e2),_0x3103ba=0x0;
_0x3103ba<_0x3497c1['length'];
_0x3103ba++){
var _0x54c2e3=_0x19517c['_soundById'](_0x3497c1[_0x3103ba]);
_0x54c2e3&&(_0x54c2e3['_muted']=_0x48b196,_0x54c2e3['_interval']&&_0x19517c['_stopFade'](_0x54c2e3['_id']),_0x19517c['_webAudio']&&_0x54c2e3['_node']?_0x54c2e3['_node']['gain']['setValueAtTime'](_0x48b196?0x0:_0x54c2e3['_volume'],_0x203693['ctx']['currentTime']):_0x54c2e3['_node']&&(_0x54c2e3['_node']['muted']=_0x203693['_muted']?!0x0:_0x48b196),_0x19517c['_emit']('mute',_0x54c2e3['_id']));

}return _0x19517c;

},'volume':function(){
var _0x4336fb=this,_0xdac138=arguments,_0x5dcef3,_0x100cbb;
if(0x0===_0xdac138['length'])return _0x4336fb['_volume'];
0x1===_0xdac138['length']||0x2===_0xdac138['length']&&'undefined'===typeof _0xdac138[0x1]?0x0<=_0x4336fb['_getSoundIds']()['indexOf'](_0xdac138[0x0])?_0x100cbb=parseInt(_0xdac138[0x0],0xa):_0x5dcef3=parseFloat(_0xdac138[0x0]):0x2<=_0xdac138['length']&&(_0x5dcef3=parseFloat(_0xdac138[0x0]),_0x100cbb=parseInt(_0xdac138[0x1],0xa));
var _0x2d44d7;
if('undefined'!==typeof _0x5dcef3&&0x0<=_0x5dcef3&&0x1>=_0x5dcef3){
if('loaded'!==_0x4336fb['_state']||_0x4336fb['_playLock'])return _0x4336fb['_queue']['push']({
'event':'volume','action':function(){
_0x4336fb['volume']['apply'](_0x4336fb,_0xdac138);

}
}),_0x4336fb;
'undefined'===typeof _0x100cbb&&(_0x4336fb['_volume']=_0x5dcef3),_0x100cbb=_0x4336fb['_getSoundIds'](_0x100cbb);
for(var _0x556994=0x0;
_0x556994<_0x100cbb['length'];
_0x556994++)if(_0x2d44d7=_0x4336fb['_soundById'](_0x100cbb[_0x556994]))_0x2d44d7['_volume']=_0x5dcef3,_0xdac138[0x2]||_0x4336fb['_stopFade'](_0x100cbb[_0x556994]),_0x4336fb['_webAudio']&&_0x2d44d7['_node']&&!_0x2d44d7['_muted']?_0x2d44d7['_node']['gain']['setValueAtTime'](_0x5dcef3,_0x203693['ctx']['currentTime']):_0x2d44d7['_node']&&!_0x2d44d7['_muted']&&(_0x2d44d7['_node']['volume']=_0x5dcef3*_0x203693['volume']()),_0x4336fb['_emit']('volume',_0x2d44d7['_id']);

}else return(_0x2d44d7=_0x100cbb?_0x4336fb['_soundById'](_0x100cbb):_0x4336fb['_sounds'][0x0])?_0x2d44d7['_volume']:0x0;
return _0x4336fb;

},'fade':function(_0x261bd5,_0x46bd47,_0xf5a0db,_0x80867a){
var _0x14c036=this;
if('loaded'!==_0x14c036['_state']||_0x14c036['_playLock'])return _0x14c036['_queue']['push']({
'event':'fade','action':function(){
_0x14c036['fade'](_0x261bd5,_0x46bd47,_0xf5a0db,_0x80867a);

}
}),_0x14c036;
_0x261bd5=Math['min'](Math['max'](0x0,parseFloat(_0x261bd5)),0x1),_0x46bd47=Math['min'](Math['max'](0x0,parseFloat(_0x46bd47)),0x1),_0xf5a0db=parseFloat(_0xf5a0db),_0x14c036['volume'](_0x261bd5,_0x80867a);
for(var _0x26d077=_0x14c036['_getSoundIds'](_0x80867a),_0x5e6e2d=0x0;
_0x5e6e2d<_0x26d077['length'];
_0x5e6e2d++){
var _0x1e0a23=_0x14c036['_soundById'](_0x26d077[_0x5e6e2d]);
if(_0x1e0a23){
_0x80867a||_0x14c036['_stopFade'](_0x26d077[_0x5e6e2d]);
if(_0x14c036['_webAudio']&&!_0x1e0a23['_muted']){
var _0x137a95=_0x203693['ctx']['currentTime'],_0x2eacb6=_0x137a95+_0xf5a0db/0x3e8;
_0x1e0a23['_volume']=_0x261bd5,_0x1e0a23['_node']['gain']['setValueAtTime'](_0x261bd5,_0x137a95),_0x1e0a23['_node']['gain']['linearRampToValueAtTime'](_0x46bd47,_0x2eacb6);

}_0x14c036['_startFadeInterval'](_0x1e0a23,_0x261bd5,_0x46bd47,_0xf5a0db,_0x26d077[_0x5e6e2d],'undefined'===typeof _0x80867a);

}
}return _0x14c036;

},'_startFadeInterval':function(_0x591ed4,_0x4d672a,_0x44f921,_0x5eff33,_0x4310cd,_0x4252ee){
var _0x17b195=this,_0x323897=_0x4d672a,_0x3aa6c2=_0x44f921-_0x4d672a;
_0x4310cd=Math['abs'](_0x3aa6c2/0.01),_0x4310cd=Math['max'](0x4,0x0<_0x4310cd?_0x5eff33/_0x4310cd:_0x5eff33);
var _0x32a8b0=Date['now']();
_0x591ed4['_fadeTo']=_0x44f921,_0x591ed4['_interval']=setInterval(function(){
var _0x2c7a94=(Date['now']()-_0x32a8b0)/_0x5eff33;
_0x32a8b0=Date['now'](),_0x323897+=_0x3aa6c2*_0x2c7a94,_0x323897=0x0>_0x3aa6c2?Math['max'](_0x44f921,_0x323897):Math['min'](_0x44f921,_0x323897),_0x323897=Math['round'](0x64*_0x323897)/0x64,_0x17b195['_webAudio']?_0x591ed4['_volume']=_0x323897:_0x17b195['volume'](_0x323897,_0x591ed4['_id'],!0x0),_0x4252ee&&(_0x17b195['_volume']=_0x323897);
if(_0x44f921<_0x4d672a&&_0x323897<=_0x44f921||_0x44f921>_0x4d672a&&_0x323897>=_0x44f921)clearInterval(_0x591ed4['_interval']),_0x591ed4['_interval']=null,_0x591ed4['_fadeTo']=null,_0x17b195['volume'](_0x44f921,_0x591ed4['_id']),_0x17b195['_emit']('fade',_0x591ed4['_id']);

},_0x4310cd);

},'_stopFade':function(_0x4deb7f){
var _0x347b9e=this['_soundById'](_0x4deb7f);
return _0x347b9e&&_0x347b9e['_interval']&&(this['_webAudio']&&_0x347b9e['_node']['gain']['cancelScheduledValues'](_0x203693['ctx']['currentTime']),clearInterval(_0x347b9e['_interval']),_0x347b9e['_interval']=null,this['volume'](_0x347b9e['_fadeTo'],_0x4deb7f),_0x347b9e['_fadeTo']=null,this['_emit']('fade',_0x4deb7f)),this;

},'loop':function(){
var _0x258b2f=arguments,_0x43f4cb,_0x3a51a2;
if(0x0===_0x258b2f['length'])return this['_loop'];
if(0x1===_0x258b2f['length']){
if('boolean'===typeof _0x258b2f[0x0])this['_loop']=_0x43f4cb=_0x258b2f[0x0];
else return(_0x258b2f=this['_soundById'](parseInt(_0x258b2f[0x0],0xa)))?_0x258b2f['_loop']:!0x1;

}else 0x2===_0x258b2f['length']&&(_0x43f4cb=_0x258b2f[0x0],_0x3a51a2=parseInt(_0x258b2f[0x1],0xa));
_0x3a51a2=this['_getSoundIds'](_0x3a51a2);
for(var _0x4d616f=0x0;
_0x4d616f<_0x3a51a2['length'];
_0x4d616f++)if(_0x258b2f=this['_soundById'](_0x3a51a2[_0x4d616f])){
if(_0x258b2f['_loop']=_0x43f4cb,this['_webAudio']&&_0x258b2f['_node']&&_0x258b2f['_node']['bufferSource']&&(_0x258b2f['_node']['bufferSource']['loop']=_0x43f4cb))_0x258b2f['_node']['bufferSource']['loopStart']=_0x258b2f['_start']||0x0,_0x258b2f['_node']['bufferSource']['loopEnd']=_0x258b2f['_stop'];

}return this;

},'rate':function(){
var _0x13d795=this,_0x2688f9=arguments,_0x18eddb,_0x57b118;
0x0===_0x2688f9['length']?_0x57b118=_0x13d795['_sounds'][0x0]['_id']:0x1===_0x2688f9['length']?0x0<=_0x13d795['_getSoundIds']()['indexOf'](_0x2688f9[0x0])?_0x57b118=parseInt(_0x2688f9[0x0],0xa):_0x18eddb=parseFloat(_0x2688f9[0x0]):0x2===_0x2688f9['length']&&(_0x18eddb=parseFloat(_0x2688f9[0x0]),_0x57b118=parseInt(_0x2688f9[0x1],0xa));
var _0xf62052;
if('number'===typeof _0x18eddb){
if('loaded'!==_0x13d795['_state']||_0x13d795['_playLock'])return _0x13d795['_queue']['push']({
'event':'rate','action':function(){
_0x13d795['rate']['apply'](_0x13d795,_0x2688f9);

}
}),_0x13d795;
'undefined'===typeof _0x57b118&&(_0x13d795['_rate']=_0x18eddb),_0x57b118=_0x13d795['_getSoundIds'](_0x57b118);
for(var _0x32d2ad=0x0;
_0x32d2ad<_0x57b118['length'];
_0x32d2ad++)if(_0xf62052=_0x13d795['_soundById'](_0x57b118[_0x32d2ad])){
_0x13d795['playing'](_0x57b118[_0x32d2ad])&&(_0xf62052['_rateSeek']=_0x13d795['seek'](_0x57b118[_0x32d2ad]),_0xf62052['_playStart']=_0x13d795['_webAudio']?_0x203693['ctx']['currentTime']:_0xf62052['_playStart']),_0xf62052['_rate']=_0x18eddb,_0x13d795['_webAudio']&&_0xf62052['_node']&&_0xf62052['_node']['bufferSource']?_0xf62052['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x18eddb,_0x203693['ctx']['currentTime']):_0xf62052['_node']&&(_0xf62052['_node']['playbackRate']=_0x18eddb);
var _0x1b8f7f=_0x13d795['seek'](_0x57b118[_0x32d2ad]),_0x1b8f7f=0x3e8*((_0x13d795['_sprite'][_0xf62052['_sprite']][0x0]+_0x13d795['_sprite'][_0xf62052['_sprite']][0x1])/0x3e8-_0x1b8f7f)/Math['abs'](_0xf62052['_rate']);
if(_0x13d795['_endTimers'][_0x57b118[_0x32d2ad]]||!_0xf62052['_paused'])_0x13d795['_clearTimer'](_0x57b118[_0x32d2ad]),_0x13d795['_endTimers'][_0x57b118[_0x32d2ad]]=setTimeout(_0x13d795['_ended']['bind'](_0x13d795,_0xf62052),_0x1b8f7f);
_0x13d795['_emit']('rate',_0xf62052['_id']);

}
}else return(_0xf62052=_0x13d795['_soundById'](_0x57b118))?_0xf62052['_rate']:_0x13d795['_rate'];
return _0x13d795;

},'seek':function(){
var _0x26fa26=this,_0x5687cf=arguments,_0x4839cc,_0x529a83;
0x0===_0x5687cf['length']?_0x529a83=_0x26fa26['_sounds'][0x0]['_id']:0x1===_0x5687cf['length']?0x0<=_0x26fa26['_getSoundIds']()['indexOf'](_0x5687cf[0x0])?_0x529a83=parseInt(_0x5687cf[0x0],0xa):_0x26fa26['_sounds']['length']&&(_0x529a83=_0x26fa26['_sounds'][0x0]['_id'],_0x4839cc=parseFloat(_0x5687cf[0x0])):0x2===_0x5687cf['length']&&(_0x4839cc=parseFloat(_0x5687cf[0x0]),_0x529a83=parseInt(_0x5687cf[0x1],0xa));
if('undefined'===typeof _0x529a83)return _0x26fa26;
if('loaded'!==_0x26fa26['_state']||_0x26fa26['_playLock'])return _0x26fa26['_queue']['push']({
'event':'seek','action':function(){
_0x26fa26['seek']['apply'](_0x26fa26,_0x5687cf);

}
}),_0x26fa26;
var _0x3a70a9=_0x26fa26['_soundById'](_0x529a83);
if(_0x3a70a9){
if('number'===typeof _0x4839cc&&0x0<=_0x4839cc){
var _0x26c31c=_0x26fa26['playing'](_0x529a83);
_0x26c31c&&_0x26fa26['pause'](_0x529a83,!0x0),_0x3a70a9['_seek']=_0x4839cc,_0x3a70a9['_ended']=!0x1,_0x26fa26['_clearTimer'](_0x529a83),!_0x26fa26['_webAudio']&&_0x3a70a9['_node']&&!isNaN(_0x3a70a9['_node']['duration'])&&(_0x3a70a9['_node']['currentTime']=_0x4839cc);
var _0x4ecdef=function(){
_0x26fa26['_emit']('seek',_0x529a83),_0x26c31c&&_0x26fa26['play'](_0x529a83,!0x0);

};
if(_0x26c31c&&!_0x26fa26['_webAudio']){
var _0x302482=function(){
_0x26fa26['_playLock']?setTimeout(_0x302482,0x0):_0x4ecdef();

};
setTimeout(_0x302482,0x0);

}else _0x4ecdef();

}else return _0x26fa26['_webAudio']?(_0x4839cc=_0x26fa26['playing'](_0x529a83)?_0x203693['ctx']['currentTime']-_0x3a70a9['_playStart']:0x0,_0x3a70a9['_seek']+((_0x3a70a9['_rateSeek']?_0x3a70a9['_rateSeek']-_0x3a70a9['_seek']:0x0)+_0x4839cc*Math['abs'](_0x3a70a9['_rate']))):_0x3a70a9['_node']['currentTime'];

}return _0x26fa26;

},'playing':function(_0x1881bb){
if('number'===typeof _0x1881bb)return(_0x1881bb=this['_soundById'](_0x1881bb))?!_0x1881bb['_paused']:!0x1;
for(_0x1881bb=0x0;
_0x1881bb<this['_sounds']['length'];
_0x1881bb++)if(!this['_sounds'][_0x1881bb]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x20abd8){
var _0x1f4cbf=this['_duration'];
return(_0x20abd8=this['_soundById'](_0x20abd8))&&(_0x1f4cbf=this['_sprite'][_0x20abd8['_sprite']][0x1]/0x3e8),_0x1f4cbf;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x2bf7a6=this['_sounds'],_0x189a21=0x0;
_0x189a21<_0x2bf7a6['length'];
_0x189a21++)_0x2bf7a6[_0x189a21]['_paused']||this['stop'](_0x2bf7a6[_0x189a21]['_id']),this['_webAudio']||(this['_clearSound'](_0x2bf7a6[_0x189a21]['_node']),_0x2bf7a6[_0x189a21]['_node']['removeEventListener']('error',_0x2bf7a6[_0x189a21]['_errorFn'],!0x1),_0x2bf7a6[_0x189a21]['_node']['removeEventListener'](_0x203693['_canPlayEvent'],_0x2bf7a6[_0x189a21]['_loadFn'],!0x1),_0x203693['_releaseHtml5Audio'](_0x2bf7a6[_0x189a21]['_node'])),delete _0x2bf7a6[_0x189a21]['_node'],this['_clearTimer'](_0x2bf7a6[_0x189a21]['_id']);
_0x189a21=_0x203693['_howls']['indexOf'](this),0x0<=_0x189a21&&_0x203693['_howls']['splice'](_0x189a21,0x1),_0x2bf7a6=!0x0;
for(_0x189a21=0x0;
_0x189a21<_0x203693['_howls']['length'];
_0x189a21++)if(_0x203693['_howls'][_0x189a21]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x203693['_howls'][_0x189a21]['_src'])){
_0x2bf7a6=!0x1;
break;

}return _0x444e07&&_0x2bf7a6&&delete _0x444e07[this['_src']],_0x203693['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x5501ba,_0x1a2dfe,_0x2afeda,_0x21ff25){
return _0x5501ba=this['_on'+_0x5501ba],'function'===typeof _0x1a2dfe&&_0x5501ba['push'](_0x21ff25?{
'id':_0x2afeda,'fn':_0x1a2dfe,'once':_0x21ff25
}:{
'id':_0x2afeda,'fn':_0x1a2dfe
}),this;

},'off':function(_0x3177d4,_0x47b908,_0x4d73fb){
var _0x41f22f=this['_on'+_0x3177d4],_0x20bfe7=0x0;
'number'===typeof _0x47b908&&(_0x4d73fb=_0x47b908,_0x47b908=null);
if(_0x47b908||_0x4d73fb)for(_0x20bfe7=0x0;
_0x20bfe7<_0x41f22f['length'];
_0x20bfe7++){
if(_0x3177d4=_0x4d73fb===_0x41f22f[_0x20bfe7]['id'],_0x47b908===_0x41f22f[_0x20bfe7]['fn']&&_0x3177d4||!_0x47b908&&_0x3177d4){
_0x41f22f['splice'](_0x20bfe7,0x1);
break;

}
}else{
if(_0x3177d4)this['_on'+_0x3177d4]=[];
else{
_0x47b908=Object['keys'](this);
for(_0x20bfe7=0x0;
_0x20bfe7<_0x47b908['length'];
_0x20bfe7++)0x0===_0x47b908[_0x20bfe7]['indexOf']('_on')&&Array['isArray'](this[_0x47b908[_0x20bfe7]])&&(this[_0x47b908[_0x20bfe7]]=[]);

}
}return this;

},'once':function(_0x38a00d,_0x1c7f4b,_0x14ac23){
return this['on'](_0x38a00d,_0x1c7f4b,_0x14ac23,0x1),this;

},'_emit':function(_0x1c4ff6,_0x56eadc,_0x3b532f){
for(var _0x1510fb=this['_on'+_0x1c4ff6],_0x3086c9=_0x1510fb['length']-0x1;
0x0<=_0x3086c9;
_0x3086c9--)if(!_0x1510fb[_0x3086c9]['id']||_0x1510fb[_0x3086c9]['id']===_0x56eadc||'load'===_0x1c4ff6)setTimeout(function(_0x31972f){
_0x31972f['call'](this,_0x56eadc,_0x3b532f);

}['bind'](this,_0x1510fb[_0x3086c9]['fn']),0x0),_0x1510fb[_0x3086c9]['once']&&this['off'](_0x1c4ff6,_0x1510fb[_0x3086c9]['fn'],_0x1510fb[_0x3086c9]['id']);
return this['_loadQueue'](_0x1c4ff6),this;

},'_loadQueue':function(_0xffbacb){
if(0x0<this['_queue']['length']){
var _0x14f808=this['_queue'][0x0];
_0x14f808['event']===_0xffbacb&&(this['_queue']['shift'](),this['_loadQueue']()),_0xffbacb||_0x14f808['action']();

}return this;

},'_ended':function(_0x232675){
var _0x421bda=_0x232675['_sprite'];
if(!this['_webAudio']&&_0x232675['_node']&&!_0x232675['_node']['paused']&&!_0x232675['_node']['ended']&&_0x232675['_node']['currentTime']<_0x232675['_stop'])return setTimeout(this['_ended']['bind'](this,_0x232675),0x64),this;
_0x421bda=!(!_0x232675['_loop']&&!this['_sprite'][_0x421bda][0x2]),this['_emit']('end',_0x232675['_id']),!this['_webAudio']&&_0x421bda&&this['stop'](_0x232675['_id'],!0x0)['play'](_0x232675['_id']);
if(this['_webAudio']&&_0x421bda){
this['_emit']('play',_0x232675['_id']),_0x232675['_seek']=_0x232675['_start']||0x0,_0x232675['_rateSeek']=0x0,_0x232675['_playStart']=_0x203693['ctx']['currentTime'];
var _0x5c273e=0x3e8*(_0x232675['_stop']-_0x232675['_start'])/Math['abs'](_0x232675['_rate']);
this['_endTimers'][_0x232675['_id']]=setTimeout(this['_ended']['bind'](this,_0x232675),_0x5c273e);

}return this['_webAudio']&&!_0x421bda&&(_0x232675['_paused']=!0x0,_0x232675['_ended']=!0x0,_0x232675['_seek']=_0x232675['_start']||0x0,_0x232675['_rateSeek']=0x0,this['_clearTimer'](_0x232675['_id']),this['_cleanBuffer'](_0x232675['_node']),_0x203693['_autoSuspend']()),!this['_webAudio']&&!_0x421bda&&this['stop'](_0x232675['_id'],!0x0),this;

},'_clearTimer':function(_0x5c0cfb){
if(this['_endTimers'][_0x5c0cfb]){
if('function'!==typeof this['_endTimers'][_0x5c0cfb])clearTimeout(this['_endTimers'][_0x5c0cfb]);
else{
var _0x59fa55=this['_soundById'](_0x5c0cfb);
_0x59fa55&&_0x59fa55['_node']&&_0x59fa55['_node']['removeEventListener']('ended',this['_endTimers'][_0x5c0cfb],!0x1);

}delete this['_endTimers'][_0x5c0cfb];

}return this;

},'_soundById':function(_0x4741ed){
for(var _0x46f62f=0x0;
_0x46f62f<this['_sounds']['length'];
_0x46f62f++)if(_0x4741ed===this['_sounds'][_0x46f62f]['_id'])return this['_sounds'][_0x46f62f];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x4e6e66=0x0;
_0x4e6e66<this['_sounds']['length'];
_0x4e6e66++)if(this['_sounds'][_0x4e6e66]['_ended'])return this['_sounds'][_0x4e6e66]['reset']();
return new _0x2292a1(this);

},'_drain':function(){
var _0x552ea8=this['_pool'],_0x1d4a8c=0x0,_0x270808=0x0;
if(!(this['_sounds']['length']<_0x552ea8)){
for(_0x270808=0x0;
_0x270808<this['_sounds']['length'];
_0x270808++)this['_sounds'][_0x270808]['_ended']&&_0x1d4a8c++;
for(_0x270808=this['_sounds']['length']-0x1;
0x0<=_0x270808&&!(_0x1d4a8c<=_0x552ea8);
_0x270808--)this['_sounds'][_0x270808]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x270808]['_node']&&this['_sounds'][_0x270808]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x270808,0x1),_0x1d4a8c--);

}
},'_getSoundIds':function(_0x2fbd68){
if('undefined'===typeof _0x2fbd68){
_0x2fbd68=[];
for(var _0x3cab15=0x0;
_0x3cab15<this['_sounds']['length'];
_0x3cab15++)_0x2fbd68['push'](this['_sounds'][_0x3cab15]['_id']);
return _0x2fbd68;

}return[_0x2fbd68];

},'_refreshBuffer':function(_0x410a8c){
_0x410a8c['_node']['bufferSource']=_0x203693['ctx']['createBufferSource'](),_0x410a8c['_node']['bufferSource']['buffer']=_0x444e07[this['_src']],_0x410a8c['_panner']?_0x410a8c['_node']['bufferSource']['connect'](_0x410a8c['_panner']):_0x410a8c['_node']['bufferSource']['connect'](_0x410a8c['_node']);
if(_0x410a8c['_node']['bufferSource']['loop']=_0x410a8c['_loop'])_0x410a8c['_node']['bufferSource']['loopStart']=_0x410a8c['_start']||0x0,_0x410a8c['_node']['bufferSource']['loopEnd']=_0x410a8c['_stop']||0x0;
return _0x410a8c['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x410a8c['_rate'],_0x203693['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x3a5ebe){
var _0x42aa92=_0x203693['_navigator']&&0x0<=_0x203693['_navigator']['vendor']['indexOf']('Apple');
if(_0x203693['_scratchBuffer']&&_0x3a5ebe['bufferSource']&&(_0x3a5ebe['bufferSource']['onended']=null,_0x3a5ebe['bufferSource']['disconnect'](0x0),_0x42aa92))try{
_0x3a5ebe['bufferSource']['buffer']=_0x203693['_scratchBuffer'];

}catch(_0x4aa3a0){

}return _0x3a5ebe['bufferSource']=null,this;

},'_clearSound':function(_0x25ac0c){
/MSIE |Trident\//['test'](_0x203693['_navigator']&&_0x203693['_navigator']['userAgent'])||(_0x25ac0c['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x2292a1=function(_0x5533c7){
this['_parent']=_0x5533c7,this['init']();

};
_0x2292a1['prototype']={
'init':function(){
var _0x10f5b8=this['_parent'];
return this['_muted']=_0x10f5b8['_muted'],this['_loop']=_0x10f5b8['_loop'],this['_volume']=_0x10f5b8['_volume'],this['_rate']=_0x10f5b8['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x203693['_counter'],_0x10f5b8['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x43ca1e=this['_parent'],_0x4bc8d8=_0x203693['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x43ca1e['_webAudio']?(this['_node']='undefined'===typeof _0x203693['ctx']['createGain']?_0x203693['ctx']['createGainNode']():_0x203693['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x4bc8d8,_0x203693['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x203693['masterGain'])):_0x203693['noAudio']||(this['_node']=_0x203693['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x203693['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x43ca1e['_src'],this['_node']['preload']=!0x0===_0x43ca1e['_preload']?'auto':_0x43ca1e['_preload'],this['_node']['volume']=_0x4bc8d8*_0x203693['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x9782e1=this['_parent'];
return this['_muted']=_0x9782e1['_muted'],this['_loop']=_0x9782e1['_loop'],this['_volume']=_0x9782e1['_volume'],this['_rate']=_0x9782e1['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x203693['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x47aa11=this['_parent'];
_0x47aa11['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x47aa11['_sprite'])['length']&&(_0x47aa11['_sprite']={
'__default':[0x0,0x3e8*_0x47aa11['_duration']]
}),'loaded'!==_0x47aa11['_state']&&(_0x47aa11['_state']='loaded',_0x47aa11['_emit']('load'),_0x47aa11['_loadQueue']()),this['_node']['removeEventListener'](_0x203693['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x444e07={

},_0x28a85e=function(_0x284a5a,_0x90f07b){
var _0x42b1c9=function(){
_0x90f07b['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x4811bd=function(_0x8f4bf7){
_0x8f4bf7&&0x0<_0x90f07b['_sounds']['length']?(_0x444e07[_0x90f07b['_src']]=_0x8f4bf7,_0x26af2b(_0x90f07b,_0x8f4bf7)):_0x42b1c9();

};
'undefined'!==typeof Promise&&0x1===_0x203693['ctx']['decodeAudioData']['length']?_0x203693['ctx']['decodeAudioData'](_0x284a5a)['then'](_0x4811bd)['catch'](_0x42b1c9):_0x203693['ctx']['decodeAudioData'](_0x284a5a,_0x4811bd,_0x42b1c9);

},_0x26af2b=function(_0x545e0b,_0xb8a299){
_0xb8a299&&!_0x545e0b['_duration']&&(_0x545e0b['_duration']=_0xb8a299['duration']),0x0===Object['keys'](_0x545e0b['_sprite'])['length']&&(_0x545e0b['_sprite']={
'__default':[0x0,0x3e8*_0x545e0b['_duration']]
}),'loaded'!==_0x545e0b['_state']&&(_0x545e0b['_state']='loaded',_0x545e0b['_emit']('load'),_0x545e0b['_loadQueue']());

},_0x1aa677=function(){
if(_0x203693['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x203693['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x203693['ctx']=new webkitAudioContext():_0x203693['usingWebAudio']=!0x1;

}catch(_0x2508d9){
_0x203693['usingWebAudio']=!0x1;

}_0x203693['ctx']||(_0x203693['usingWebAudio']=!0x1);
var _0x1cd0fe=/iP(hone|od|ad)/['test'](_0x203693['_navigator']&&_0x203693['_navigator']['platform']),_0x12a95d=_0x203693['_navigator']&&_0x203693['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x12a95d=_0x12a95d?parseInt(_0x12a95d[0x1],0xa):null;
_0x1cd0fe&&_0x12a95d&&0x9>_0x12a95d&&(_0x1cd0fe=/safari/['test'](_0x203693['_navigator']&&_0x203693['_navigator']['userAgent']['toLowerCase']()),_0x203693['_navigator']&&!_0x1cd0fe&&(_0x203693['usingWebAudio']=!0x1)),_0x203693['usingWebAudio']&&(_0x203693['masterGain']='undefined'===typeof _0x203693['ctx']['createGain']?_0x203693['ctx']['createGainNode']():_0x203693['ctx']['createGain'](),_0x203693['masterGain']['gain']['setValueAtTime'](_0x203693['_muted']?0x0:_0x203693['_volume'],_0x203693['ctx']['currentTime']),_0x203693['masterGain']['connect'](_0x203693['ctx']['destination'])),_0x203693['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x203693,'Howl':_0x1aec77
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x203693,exports['Howl']=_0x1aec77),'undefined'!==typeof global?(global['HowlerGlobal']=_0x4ed7b1,global['Howler']=_0x203693,global['Howl']=_0x1aec77,global['Sound']=_0x2292a1):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x4ed7b1,window['Howler']=_0x203693,window['Howl']=_0x1aec77,window['Sound']=_0x2292a1);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x2c2593){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x490009=this['_howls']['length']-0x1;
0x0<=_0x490009;
_0x490009--)this['_howls'][_0x490009]['stereo'](_0x2c2593);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x594d2e,_0x4d9476,_0x5e9147){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x4d9476='number'!==typeof _0x4d9476?this['_pos'][0x1]:_0x4d9476,_0x5e9147='number'!==typeof _0x5e9147?this['_pos'][0x2]:_0x5e9147;
if('number'===typeof _0x594d2e)this['_pos']=[_0x594d2e,_0x4d9476,_0x5e9147],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x2154ec,_0xd39f97,_0x54f8aa,_0x3a0b86,_0x4b118d,_0x5428d9){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x56b2a8=this['_orientation'];
_0xd39f97='number'!==typeof _0xd39f97?_0x56b2a8[0x1]:_0xd39f97,_0x54f8aa='number'!==typeof _0x54f8aa?_0x56b2a8[0x2]:_0x54f8aa,_0x3a0b86='number'!==typeof _0x3a0b86?_0x56b2a8[0x3]:_0x3a0b86,_0x4b118d='number'!==typeof _0x4b118d?_0x56b2a8[0x4]:_0x4b118d,_0x5428d9='number'!==typeof _0x5428d9?_0x56b2a8[0x5]:_0x5428d9;
if('number'===typeof _0x2154ec)this['_orientation']=[_0x2154ec,_0xd39f97,_0x54f8aa,_0x3a0b86,_0x4b118d,_0x5428d9],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x2154ec,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0xd39f97,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x54f8aa,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x3a0b86,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4b118d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x5428d9,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x2154ec,_0xd39f97,_0x54f8aa,_0x3a0b86,_0x4b118d,_0x5428d9);
else return _0x56b2a8;
return this;

};
var _0x579fb8=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x29379b){
return this['_orientation']=_0x29379b['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x29379b['stereo']||null,this['_pos']=_0x29379b['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x29379b['coneInnerAngle']?_0x29379b['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x29379b['coneOuterAngle']?_0x29379b['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x29379b['coneOuterGain']?_0x29379b['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x29379b['distanceModel']?_0x29379b['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x29379b['maxDistance']?_0x29379b['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x29379b['panningModel']?_0x29379b['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x29379b['refDistance']?_0x29379b['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x29379b['rolloffFactor']?_0x29379b['rolloffFactor']:0x1
},this['_onstereo']=_0x29379b['onstereo']?[{
'fn':_0x29379b['onstereo']
}]:[],this['_onpos']=_0x29379b['onpos']?[{
'fn':_0x29379b['onpos']
}]:[],this['_onorientation']=_0x29379b['onorientation']?[{
'fn':_0x29379b['onorientation']
}]:[],_0x579fb8['call'](this,_0x29379b);

},Howl['prototype']['stereo']=function(_0x10a6eb,_0x111d41){
var _0x1180da=this;
if(!_0x1180da['_webAudio'])return _0x1180da;
if('loaded'!==_0x1180da['_state'])return _0x1180da['_queue']['push']({
'event':'stereo','action':function(){
_0x1180da['stereo'](_0x10a6eb,_0x111d41);

}
}),_0x1180da;
var _0x4d3ac1='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x111d41){
if('number'===typeof _0x10a6eb)_0x1180da['_stereo']=_0x10a6eb,_0x1180da['_pos']=[_0x10a6eb,0x0,0x0];
else return _0x1180da['_stereo'];

}for(var _0x447366=_0x1180da['_getSoundIds'](_0x111d41),_0x313104=0x0;
_0x313104<_0x447366['length'];
_0x313104++){
var _0x4a8b79=_0x1180da['_soundById'](_0x447366[_0x313104]);
if(_0x4a8b79){
if('number'===typeof _0x10a6eb)_0x4a8b79['_stereo']=_0x10a6eb,_0x4a8b79['_pos']=[_0x10a6eb,0x0,0x0],_0x4a8b79['_node']&&(_0x4a8b79['_pannerAttr']['panningModel']='equalpower',(!_0x4a8b79['_panner']||!_0x4a8b79['_panner']['pan'])&&_0x37648a(_0x4a8b79,_0x4d3ac1),'spatial'===_0x4d3ac1?'undefined'!==typeof _0x4a8b79['_panner']['positionX']?(_0x4a8b79['_panner']['positionX']['setValueAtTime'](_0x10a6eb,Howler['ctx']['currentTime']),_0x4a8b79['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x4a8b79['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x4a8b79['_panner']['setPosition'](_0x10a6eb,0x0,0x0):_0x4a8b79['_panner']['pan']['setValueAtTime'](_0x10a6eb,Howler['ctx']['currentTime'])),_0x1180da['_emit']('stereo',_0x4a8b79['_id']);
else return _0x4a8b79['_stereo'];

}
}return _0x1180da;

},Howl['prototype']['pos']=function(_0x2926dc,_0x1507d5,_0x59d206,_0x275ebe){
var _0x24ac0b=this;
if(!_0x24ac0b['_webAudio'])return _0x24ac0b;
if('loaded'!==_0x24ac0b['_state'])return _0x24ac0b['_queue']['push']({
'event':'pos','action':function(){
_0x24ac0b['pos'](_0x2926dc,_0x1507d5,_0x59d206,_0x275ebe);

}
}),_0x24ac0b;
_0x1507d5='number'!==typeof _0x1507d5?0x0:_0x1507d5,_0x59d206='number'!==typeof _0x59d206?-0.5:_0x59d206;
if('undefined'===typeof _0x275ebe){
if('number'===typeof _0x2926dc)_0x24ac0b['_pos']=[_0x2926dc,_0x1507d5,_0x59d206];
else return _0x24ac0b['_pos'];

}for(var _0xbff28e=_0x24ac0b['_getSoundIds'](_0x275ebe),_0x5806fd=0x0;
_0x5806fd<_0xbff28e['length'];
_0x5806fd++){
var _0x22f990=_0x24ac0b['_soundById'](_0xbff28e[_0x5806fd]);
if(_0x22f990){
if('number'===typeof _0x2926dc)_0x22f990['_pos']=[_0x2926dc,_0x1507d5,_0x59d206],_0x22f990['_node']&&((!_0x22f990['_panner']||_0x22f990['_panner']['pan'])&&_0x37648a(_0x22f990,'spatial'),'undefined'!==typeof _0x22f990['_panner']['positionX']?(_0x22f990['_panner']['positionX']['setValueAtTime'](_0x2926dc,Howler['ctx']['currentTime']),_0x22f990['_panner']['positionY']['setValueAtTime'](_0x1507d5,Howler['ctx']['currentTime']),_0x22f990['_panner']['positionZ']['setValueAtTime'](_0x59d206,Howler['ctx']['currentTime'])):_0x22f990['_panner']['setPosition'](_0x2926dc,_0x1507d5,_0x59d206)),_0x24ac0b['_emit']('pos',_0x22f990['_id']);
else return _0x22f990['_pos'];

}
}return _0x24ac0b;

},Howl['prototype']['orientation']=function(_0x2ee6a7,_0x512252,_0x5ba2ec,_0xb21a0a){
var _0x17d44d=this;
if(!_0x17d44d['_webAudio'])return _0x17d44d;
if('loaded'!==_0x17d44d['_state'])return _0x17d44d['_queue']['push']({
'event':'orientation','action':function(){
_0x17d44d['orientation'](_0x2ee6a7,_0x512252,_0x5ba2ec,_0xb21a0a);

}
}),_0x17d44d;
_0x512252='number'!==typeof _0x512252?_0x17d44d['_orientation'][0x1]:_0x512252,_0x5ba2ec='number'!==typeof _0x5ba2ec?_0x17d44d['_orientation'][0x2]:_0x5ba2ec;
if('undefined'===typeof _0xb21a0a){
if('number'===typeof _0x2ee6a7)_0x17d44d['_orientation']=[_0x2ee6a7,_0x512252,_0x5ba2ec];
else return _0x17d44d['_orientation'];

}for(var _0x2b8376=_0x17d44d['_getSoundIds'](_0xb21a0a),_0xdef669=0x0;
_0xdef669<_0x2b8376['length'];
_0xdef669++){
var _0x3e9895=_0x17d44d['_soundById'](_0x2b8376[_0xdef669]);
if(_0x3e9895){
if('number'===typeof _0x2ee6a7)_0x3e9895['_orientation']=[_0x2ee6a7,_0x512252,_0x5ba2ec],_0x3e9895['_node']&&(_0x3e9895['_panner']||(_0x3e9895['_pos']||(_0x3e9895['_pos']=_0x17d44d['_pos']||[0x0,0x0,-0.5]),_0x37648a(_0x3e9895,'spatial')),'undefined'!==typeof _0x3e9895['_panner']['orientationX']?(_0x3e9895['_panner']['orientationX']['setValueAtTime'](_0x2ee6a7,Howler['ctx']['currentTime']),_0x3e9895['_panner']['orientationY']['setValueAtTime'](_0x512252,Howler['ctx']['currentTime']),_0x3e9895['_panner']['orientationZ']['setValueAtTime'](_0x5ba2ec,Howler['ctx']['currentTime'])):_0x3e9895['_panner']['setOrientation'](_0x2ee6a7,_0x512252,_0x5ba2ec)),_0x17d44d['_emit']('orientation',_0x3e9895['_id']);
else return _0x3e9895['_orientation'];

}
}return _0x17d44d;

},Howl['prototype']['pannerAttr']=function(){
var _0x3b497f=arguments,_0x13a0f7,_0xf11a62;
if(!this['_webAudio'])return this;
if(0x0===_0x3b497f['length'])return this['_pannerAttr'];
if(0x1===_0x3b497f['length']){
if('object'===typeof _0x3b497f[0x0])_0x13a0f7=_0x3b497f[0x0],'undefined'===typeof _0xf11a62&&(_0x13a0f7['pannerAttr']||(_0x13a0f7['pannerAttr']={
'coneInnerAngle':_0x13a0f7['coneInnerAngle'],'coneOuterAngle':_0x13a0f7['coneOuterAngle'],'coneOuterGain':_0x13a0f7['coneOuterGain'],'distanceModel':_0x13a0f7['distanceModel'],'maxDistance':_0x13a0f7['maxDistance'],'refDistance':_0x13a0f7['refDistance'],'rolloffFactor':_0x13a0f7['rolloffFactor'],'panningModel':_0x13a0f7['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x13a0f7['pannerAttr']['coneInnerAngle']?_0x13a0f7['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x13a0f7['pannerAttr']['coneOuterAngle']?_0x13a0f7['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x13a0f7['pannerAttr']['coneOuterGain']?_0x13a0f7['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x13a0f7['pannerAttr']['distanceModel']?_0x13a0f7['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x13a0f7['pannerAttr']['maxDistance']?_0x13a0f7['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x13a0f7['pannerAttr']['refDistance']?_0x13a0f7['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x13a0f7['pannerAttr']['rolloffFactor']?_0x13a0f7['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x13a0f7['pannerAttr']['panningModel']?_0x13a0f7['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x3b497f=this['_soundById'](parseInt(_0x3b497f[0x0],0xa)))?_0x3b497f['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x3b497f['length']&&(_0x13a0f7=_0x3b497f[0x0],_0xf11a62=parseInt(_0x3b497f[0x1],0xa));
_0xf11a62=this['_getSoundIds'](_0xf11a62);
for(var _0x5dfda1=0x0;
_0x5dfda1<_0xf11a62['length'];
_0x5dfda1++)if(_0x3b497f=this['_soundById'](_0xf11a62[_0x5dfda1])){
var _0x44e4eb=_0x3b497f['_pannerAttr'],_0x44e4eb={
'coneInnerAngle':'undefined'!==typeof _0x13a0f7['coneInnerAngle']?_0x13a0f7['coneInnerAngle']:_0x44e4eb['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x13a0f7['coneOuterAngle']?_0x13a0f7['coneOuterAngle']:_0x44e4eb['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x13a0f7['coneOuterGain']?_0x13a0f7['coneOuterGain']:_0x44e4eb['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x13a0f7['distanceModel']?_0x13a0f7['distanceModel']:_0x44e4eb['distanceModel'],'maxDistance':'undefined'!==typeof _0x13a0f7['maxDistance']?_0x13a0f7['maxDistance']:_0x44e4eb['maxDistance'],'refDistance':'undefined'!==typeof _0x13a0f7['refDistance']?_0x13a0f7['refDistance']:_0x44e4eb['refDistance'],'rolloffFactor':'undefined'!==typeof _0x13a0f7['rolloffFactor']?_0x13a0f7['rolloffFactor']:_0x44e4eb['rolloffFactor'],'panningModel':'undefined'!==typeof _0x13a0f7['panningModel']?_0x13a0f7['panningModel']:_0x44e4eb['panningModel']
},_0x46c967=_0x3b497f['_panner'];
_0x46c967?(_0x46c967['coneInnerAngle']=_0x44e4eb['coneInnerAngle'],_0x46c967['coneOuterAngle']=_0x44e4eb['coneOuterAngle'],_0x46c967['coneOuterGain']=_0x44e4eb['coneOuterGain'],_0x46c967['distanceModel']=_0x44e4eb['distanceModel'],_0x46c967['maxDistance']=_0x44e4eb['maxDistance'],_0x46c967['refDistance']=_0x44e4eb['refDistance'],_0x46c967['rolloffFactor']=_0x44e4eb['rolloffFactor'],_0x46c967['panningModel']=_0x44e4eb['panningModel']):(_0x3b497f['_pos']||(_0x3b497f['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x37648a(_0x3b497f,'spatial'));

}return this;

};
var _0x58aa93=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x476a86=this['_parent'];
this['_orientation']=_0x476a86['_orientation'],this['_stereo']=_0x476a86['_stereo'],this['_pos']=_0x476a86['_pos'],this['_pannerAttr']=_0x476a86['_pannerAttr'],_0x58aa93['call'](this),this['_stereo']?_0x476a86['stereo'](this['_stereo']):this['_pos']&&_0x476a86['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x20211d=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x485a71=this['_parent'];
return this['_orientation']=_0x485a71['_orientation'],this['_stereo']=_0x485a71['_stereo'],this['_pos']=_0x485a71['_pos'],this['_pannerAttr']=_0x485a71['_pannerAttr'],this['_stereo']?_0x485a71['stereo'](this['_stereo']):this['_pos']?_0x485a71['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x485a71['_refreshBuffer'](this)),_0x20211d['call'](this);

};
var _0x37648a=function(_0x5e1d6f,_0x3ceb47){
'spatial'===(_0x3ceb47||'spatial')?(_0x5e1d6f['_panner']=Howler['ctx']['createPanner'](),_0x5e1d6f['_panner']['coneInnerAngle']=_0x5e1d6f['_pannerAttr']['coneInnerAngle'],_0x5e1d6f['_panner']['coneOuterAngle']=_0x5e1d6f['_pannerAttr']['coneOuterAngle'],_0x5e1d6f['_panner']['coneOuterGain']=_0x5e1d6f['_pannerAttr']['coneOuterGain'],_0x5e1d6f['_panner']['distanceModel']=_0x5e1d6f['_pannerAttr']['distanceModel'],_0x5e1d6f['_panner']['maxDistance']=_0x5e1d6f['_pannerAttr']['maxDistance'],_0x5e1d6f['_panner']['refDistance']=_0x5e1d6f['_pannerAttr']['refDistance'],_0x5e1d6f['_panner']['rolloffFactor']=_0x5e1d6f['_pannerAttr']['rolloffFactor'],_0x5e1d6f['_panner']['panningModel']=_0x5e1d6f['_pannerAttr']['panningModel'],'undefined'!==typeof _0x5e1d6f['_panner']['positionX']?(_0x5e1d6f['_panner']['positionX']['setValueAtTime'](_0x5e1d6f['_pos'][0x0],Howler['ctx']['currentTime']),_0x5e1d6f['_panner']['positionY']['setValueAtTime'](_0x5e1d6f['_pos'][0x1],Howler['ctx']['currentTime']),_0x5e1d6f['_panner']['positionZ']['setValueAtTime'](_0x5e1d6f['_pos'][0x2],Howler['ctx']['currentTime'])):_0x5e1d6f['_panner']['setPosition'](_0x5e1d6f['_pos'][0x0],_0x5e1d6f['_pos'][0x1],_0x5e1d6f['_pos'][0x2]),'undefined'!==typeof _0x5e1d6f['_panner']['orientationX']?(_0x5e1d6f['_panner']['orientationX']['setValueAtTime'](_0x5e1d6f['_orientation'][0x0],Howler['ctx']['currentTime']),_0x5e1d6f['_panner']['orientationY']['setValueAtTime'](_0x5e1d6f['_orientation'][0x1],Howler['ctx']['currentTime']),_0x5e1d6f['_panner']['orientationZ']['setValueAtTime'](_0x5e1d6f['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x5e1d6f['_panner']['setOrientation'](_0x5e1d6f['_orientation'][0x0],_0x5e1d6f['_orientation'][0x1],_0x5e1d6f['_orientation'][0x2])):(_0x5e1d6f['_panner']=Howler['ctx']['createStereoPanner'](),_0x5e1d6f['_panner']['pan']['setValueAtTime'](_0x5e1d6f['_stereo'],Howler['ctx']['currentTime'])),_0x5e1d6f['_panner']['connect'](_0x5e1d6f['_node']),_0x5e1d6f['_paused']||_0x5e1d6f['_parent']['pause'](_0x5e1d6f['_id'],!0x0)['play'](_0x5e1d6f['_id'],!0x0);

};

}()),!function(_0x19a9f4,_0x4958c6){
'object'==typeof exports&&'undefined'!=typeof module?_0x4958c6():'function'==typeof define&&define['amd']?define(_0x4958c6):_0x4958c6();

}(0x0,function(){
function _0x5a5938(_0x3eb9a3){
var _0x125740=this['constructor'];
return this['then'](function(_0x2fdef6){
return _0x125740['resolve'](_0x3eb9a3())['then'](function(){
return _0x2fdef6;

});

},function(_0x1af39c){
return _0x125740['resolve'](_0x3eb9a3())['then'](function(){
return _0x125740['reject'](_0x1af39c);

});

});

}function _0x3aeead(){

}function _0x2067e6(_0x34e6d1){
if(!(this instanceof _0x2067e6))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x34e6d1)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x3a1dec(_0x34e6d1,this);

}function _0xd97610(_0x589de7,_0x32896e){
for(;
0x3===_0x589de7['_state'];
)_0x589de7=_0x589de7['_value'];
0x0!==_0x589de7['_state']?(_0x589de7['_handled']=!0x0,_0x2067e6['_immediateFn'](function(){
var _0x256cda=0x1===_0x589de7['_state']?_0x32896e['onFulfilled']:_0x32896e['onRejected'];
if(null!==_0x256cda){
var _0x3ba5c9;
try{
_0x3ba5c9=_0x256cda(_0x589de7['_value']);

}catch(_0x3889cc){
return void _0x2e4e83(_0x32896e['promise'],_0x3889cc);

}_0x65b5a1(_0x32896e['promise'],_0x3ba5c9);

}else(0x1===_0x589de7['_state']?_0x65b5a1:_0x2e4e83)(_0x32896e['promise'],_0x589de7['_value']);

})):_0x589de7['_deferreds']['push'](_0x32896e);

}function _0x65b5a1(_0x2fd4d4,_0x18c798){
try{
if(_0x18c798===_0x2fd4d4)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x18c798&&('object'==typeof _0x18c798||'function'==typeof _0x18c798)){
var _0x2662c5=_0x18c798['then'];
if(_0x18c798 instanceof _0x2067e6)return _0x2fd4d4['_state']=0x3,_0x2fd4d4['_value']=_0x18c798,void _0x4d4d6f(_0x2fd4d4);
if('function'==typeof _0x2662c5)return void _0x3a1dec(function(){
_0x2662c5['apply'](_0x18c798,arguments);

},_0x2fd4d4);

}_0x2fd4d4['_state']=0x1,_0x2fd4d4['_value']=_0x18c798,_0x4d4d6f(_0x2fd4d4);

}catch(_0x6228c9){
_0x2e4e83(_0x2fd4d4,_0x6228c9);

}
}function _0x2e4e83(_0x10f30d,_0x3feb6f){
_0x10f30d['_state']=0x2,_0x10f30d['_value']=_0x3feb6f,_0x4d4d6f(_0x10f30d);

}function _0x4d4d6f(_0x1a4fe9){
0x2===_0x1a4fe9['_state']&&0x0===_0x1a4fe9['_deferreds']['length']&&_0x2067e6['_immediateFn'](function(){
_0x1a4fe9['_handled']||_0x2067e6['_unhandledRejectionFn'](_0x1a4fe9['_value']);

});
for(var _0x1a405f=0x0,_0x2be018=_0x1a4fe9['_deferreds']['length'];
_0x2be018>_0x1a405f;
_0x1a405f++)_0xd97610(_0x1a4fe9,_0x1a4fe9['_deferreds'][_0x1a405f]);
_0x1a4fe9['_deferreds']=null;

}function _0x3a1dec(_0x212bb0,_0x514d20){
var _0x454387=!0x1;
try{
_0x212bb0(function(_0x59645a){
_0x454387||(_0x454387=!0x0,_0x65b5a1(_0x514d20,_0x59645a));

},function(_0x21e156){
_0x454387||(_0x454387=!0x0,_0x2e4e83(_0x514d20,_0x21e156));

});

}catch(_0x48b5ad){
_0x454387||(_0x454387=!0x0,_0x2e4e83(_0x514d20,_0x48b5ad));

}
}var _0x506451=setTimeout;
_0x2067e6['prototype']['catch']=function(_0xa55202){
return this['then'](null,_0xa55202);

},_0x2067e6['prototype']['then']=function(_0x35137c,_0x236651){
var _0x24da1a=new this['constructor'](_0x3aeead);
return _0xd97610(this,new function(_0x1928a5,_0x3cf958,_0x56d0cf){
this['onFulfilled']='function'==typeof _0x1928a5?_0x1928a5:null,this['onRejected']='function'==typeof _0x3cf958?_0x3cf958:null,this['promise']=_0x56d0cf;

}(_0x35137c,_0x236651,_0x24da1a)),_0x24da1a;

},_0x2067e6['prototype']['finally']=_0x5a5938,_0x2067e6['all']=function(_0x184134){
return new _0x2067e6(function(_0x1621b1,_0x519f53){
function _0x159bbc(_0x34429d,_0x410079){
try{
if(_0x410079&&('object'==typeof _0x410079||'function'==typeof _0x410079)){
var _0x472100=_0x410079['then'];
if('function'==typeof _0x472100)return void _0x472100['call'](_0x410079,function(_0xf7fc3d){
_0x159bbc(_0x34429d,_0xf7fc3d);

},_0x519f53);

}_0x406384[_0x34429d]=_0x410079,0x0==--_0x5afed6&&_0x1621b1(_0x406384);

}catch(_0x408000){
_0x519f53(_0x408000);

}
}if(!_0x184134||'undefined'==typeof _0x184134['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x406384=Array['prototype']['slice']['call'](_0x184134);
if(0x0===_0x406384['length'])return _0x1621b1([]);
for(var _0x5afed6=_0x406384['length'],_0x2f9ab9=0x0;
_0x406384['length']>_0x2f9ab9;
_0x2f9ab9++)_0x159bbc(_0x2f9ab9,_0x406384[_0x2f9ab9]);

});

},_0x2067e6['resolve']=function(_0x26014b){
return _0x26014b&&'object'==typeof _0x26014b&&_0x26014b['constructor']===_0x2067e6?_0x26014b:new _0x2067e6(function(_0x196233){
_0x196233(_0x26014b);

});

},_0x2067e6['reject']=function(_0x7aca68){
return new _0x2067e6(function(_0x217306,_0x2e197e){
_0x2e197e(_0x7aca68);

});

},_0x2067e6['race']=function(_0x17fede){
return new _0x2067e6(function(_0x20ee7f,_0xa033c5){
for(var _0x38f2e=0x0,_0xd7416e=_0x17fede['length'];
_0xd7416e>_0x38f2e;
_0x38f2e++)_0x17fede[_0x38f2e]['then'](_0x20ee7f,_0xa033c5);

});

},_0x2067e6['_immediateFn']='function'==typeof setImmediate&&function(_0x12edc0){
setImmediate(_0x12edc0);

}||function(_0x3cc931){
_0x506451(_0x3cc931,0x0);

},_0x2067e6['_unhandledRejectionFn']=function(_0x306fcb){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x306fcb);

};
var _0x4ff187=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x4ff187?_0x4ff187['Promise']['prototype']['finally']||(_0x4ff187['Promise']['prototype']['finally']=_0x5a5938):_0x4ff187['Promise']=_0x2067e6;

}),(function(){
function _0xdd8905(_0x24bd15,_0x123fc9){
document['addEventListener']?_0x24bd15['addEventListener']('scroll',_0x123fc9,!0x1):_0x24bd15['attachEvent']('scroll',_0x123fc9);

}function _0x480fdf(_0x4264b2){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x4264b2)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x2d4b71(_0x324599,_0x329b1a){
_0x324599['a']['style']['cssText']='max-width:none;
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
font:'+_0x329b1a+';
';

}function _0x2c232c(_0x1f4ef9){
var _0x2e4e35=_0x1f4ef9['a']['offsetWidth'],_0xce99d0=_0x2e4e35+0x64;
return _0x1f4ef9['f']['style']['width']=_0xce99d0+'px',_0x1f4ef9['c']['scrollLeft']=_0xce99d0,_0x1f4ef9['b']['scrollLeft']=_0x1f4ef9['b']['scrollWidth']+0x64,_0x1f4ef9['g']!==_0x2e4e35?(_0x1f4ef9['g']=_0x2e4e35,!0x0):!0x1;

}function _0x4afbeb(_0x2d733e,_0x49c1fd){
function _0x3a83a5(){
var _0x54afb4=_0x546759;
_0x2c232c(_0x54afb4)&&_0x54afb4['a']['parentNode']&&_0x49c1fd(_0x54afb4['g']);

}var _0x546759=_0x2d733e;
_0xdd8905(_0x2d733e['b'],_0x3a83a5),_0xdd8905(_0x2d733e['c'],_0x3a83a5),_0x2c232c(_0x2d733e);

}function _0x2c6d3c(_0x1b5f4b,_0x571c27){
var _0x3bed6b=_0x571c27||{

};
this['family']=_0x1b5f4b,this['style']=_0x3bed6b['style']||'normal',this['weight']=_0x3bed6b['weight']||'normal',this['stretch']=_0x3bed6b['stretch']||'normal';

}function _0x5ed32f(){
return null===_0x5af093&&(_0x5af093=!!document['fonts']),_0x5af093;

}function _0x424609(){
if(null===_0x40827f){
var _0x7a14cc=document['createElement']('div');
try{
_0x7a14cc['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x564373){

}_0x40827f=''!==_0x7a14cc['style']['font'];

}return _0x40827f;

}function _0x32a1f8(_0x156f0a,_0xfc6b82){
return[_0x156f0a['style'],_0x156f0a['weight'],_0x424609()?_0x156f0a['stretch']:'','100px',_0xfc6b82]['join']('\x20');

}var _0x28d052=null,_0x4e672a=null,_0x40827f=null,_0x5af093=null;
_0x2c6d3c['prototype']['load']=function(_0x1df9b0,_0x2bda70){
var _0x21a838=this,_0x3d802b=_0x1df9b0||'BESbswy',_0x4072f2=0x0,_0x497aab=_0x2bda70||0xbb8,_0x5f5a93=new Date()['getTime']();
return new Promise(function(_0x241911,_0x131a6e){
var _0xae3004;
if(_0xae3004=_0x5ed32f())null===_0x4e672a&&(_0x5ed32f()&&/Apple/['test'](window['navigator']['vendor'])?(_0xae3004=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4e672a=!!_0xae3004&&0x25b>parseInt(_0xae3004[0x1],0xa)):_0x4e672a=!0x1),_0xae3004=!_0x4e672a;
if(_0xae3004){
_0xae3004=new Promise(function(_0x2f06ea,_0xf61245){
function _0x2dfca4(){
new Date()['getTime']()-_0x5f5a93>=_0x497aab?_0xf61245(Error(''+_0x497aab+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x32a1f8(_0x21a838,'\x22'+_0x21a838['family']+'\x22'),_0x3d802b)['then'](function(_0x2b9cfa){
0x1<=_0x2b9cfa['length']?_0x2f06ea():setTimeout(_0x2dfca4,0x19);

},_0xf61245);

}_0x2dfca4();

});
var _0x188783=new Promise(function(_0x3c7c51,_0x111b44){
_0x4072f2=setTimeout(function(){
_0x111b44(Error(''+_0x497aab+'ms\x20timeout\x20exceeded'));

},_0x497aab);

});
Promise['race']([_0x188783,_0xae3004])['then'](function(){
clearTimeout(_0x4072f2),_0x241911(_0x21a838);

},_0x131a6e);

}else{
var _0x41861e=function(){
function _0x34edd6(){
var _0x2e621f;
if(_0x2e621f=-0x1!=_0x20cca2&&-0x1!=_0x174c7a||-0x1!=_0x20cca2&&-0x1!=_0x12926d||-0x1!=_0x174c7a&&-0x1!=_0x12926d)(_0x2e621f=_0x20cca2!=_0x174c7a&&_0x20cca2!=_0x12926d&&_0x174c7a!=_0x12926d)||(null===_0x28d052&&(_0x2e621f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x28d052=!!_0x2e621f&&(0x218>parseInt(_0x2e621f[0x1],0xa)||0x218===parseInt(_0x2e621f[0x1],0xa)&&0xb>=parseInt(_0x2e621f[0x2],0xa))),_0x2e621f=_0x28d052&&(_0x20cca2==_0x50c06d&&_0x174c7a==_0x50c06d&&_0x12926d==_0x50c06d||_0x20cca2==_0x2d6786&&_0x174c7a==_0x2d6786&&_0x12926d==_0x2d6786||_0x20cca2==_0x5c68ed&&_0x174c7a==_0x5c68ed&&_0x12926d==_0x5c68ed)),_0x2e621f=!_0x2e621f;
_0x2e621f&&(_0x58c0d6['parentNode']&&_0x58c0d6['parentNode']['removeChild'](_0x58c0d6),clearTimeout(_0x4072f2),_0x241911(_0x21a838));

}function _0x319000(){
if(new Date()['getTime']()-_0x5f5a93>=_0x497aab)_0x58c0d6['parentNode']&&_0x58c0d6['parentNode']['removeChild'](_0x58c0d6),_0x131a6e(Error(''+_0x497aab+'ms\x20timeout\x20exceeded'));
else{
var _0x164029=document['hidden'];
if(!0x0===_0x164029||void 0x0===_0x164029)_0x20cca2=_0x5ebfc3['a']['offsetWidth'],_0x174c7a=_0x2b3e7a['a']['offsetWidth'],_0x12926d=_0x308663['a']['offsetWidth'],_0x34edd6();
_0x4072f2=setTimeout(_0x319000,0x32);

}
}var _0x5ebfc3=new _0x480fdf(_0x3d802b),_0x2b3e7a=new _0x480fdf(_0x3d802b),_0x308663=new _0x480fdf(_0x3d802b),_0x20cca2=-0x1,_0x174c7a=-0x1,_0x12926d=-0x1,_0x50c06d=-0x1,_0x2d6786=-0x1,_0x5c68ed=-0x1,_0x58c0d6=document['createElement']('div');
_0x58c0d6['dir']='ltr',_0x2d4b71(_0x5ebfc3,_0x32a1f8(_0x21a838,'sans-serif')),_0x2d4b71(_0x2b3e7a,_0x32a1f8(_0x21a838,'serif')),_0x2d4b71(_0x308663,_0x32a1f8(_0x21a838,'monospace')),_0x58c0d6['appendChild'](_0x5ebfc3['a']),_0x58c0d6['appendChild'](_0x2b3e7a['a']),_0x58c0d6['appendChild'](_0x308663['a']),document['body']['appendChild'](_0x58c0d6),_0x50c06d=_0x5ebfc3['a']['offsetWidth'],_0x2d6786=_0x2b3e7a['a']['offsetWidth'],_0x5c68ed=_0x308663['a']['offsetWidth'],_0x319000(),_0x4afbeb(_0x5ebfc3,function(_0x5968da){
_0x20cca2=_0x5968da,_0x34edd6();

}),_0x2d4b71(_0x5ebfc3,_0x32a1f8(_0x21a838,'\x22'+_0x21a838['family']+'\x22,sans-serif')),_0x4afbeb(_0x2b3e7a,function(_0x355ca8){
_0x174c7a=_0x355ca8,_0x34edd6();

}),_0x2d4b71(_0x2b3e7a,_0x32a1f8(_0x21a838,'\x22'+_0x21a838['family']+'\x22,serif')),_0x4afbeb(_0x308663,function(_0x231d00){
_0x12926d=_0x231d00,_0x34edd6();

}),_0x2d4b71(_0x308663,_0x32a1f8(_0x21a838,'\x22'+_0x21a838['family']+'\x22,monospace'));

};
document['body']?_0x41861e():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x23fd54(){
document['removeEventListener']('DOMContentLoaded',_0x23fd54),_0x41861e();

}):document['attachEvent']('onreadystatechange',function _0x49b067(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x49b067),_0x41861e();

});

}
});

},'object'===typeof module?module['exports']=_0x2c6d3c:(window['FontFaceObserver']=_0x2c6d3c,window['FontFaceObserver']['prototype']['load']=_0x2c6d3c['prototype']['load']);

}()),function(_0xc172d6){
var _0x2a18c4=(function(){
var _0x535df6=!![];
return function(_0x26b753,_0x5ac287){
var _0xfa60e4=_0x535df6?function(){
if(_0x5ac287){
var _0x541082=_0x5ac287['apply'](_0x26b753,arguments);
return _0x5ac287=null,_0x541082;

}
}:function(){

};
return _0x535df6=![],_0xfa60e4;

};

}()),_0x31a749=_0x2a18c4(this,function(){
var _0x287d50;
try{
var _0x36f347=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x287d50=_0x36f347();

}catch(_0x22539c){
_0x287d50=window;

}var _0x2a95d9=new RegExp('[xbDMQEQARPETClIvCbwWEZhONVZFqgNVMRTEEwKTIJLpFPpV]','g'),_0xd63f8c='cdxn-facbDtoMQEryQ.mARPETCarlIketjvs.CbcwWEZhomONVZFqgNVMRTEEwKTIJLpFPpV'['replace'](_0x2a95d9,'')['split'](';
'),_0x39e4af,_0x42aae0,_0xb9a3c2,_0x2a4d1c,_0x17a2df=function(_0x10c2f3,_0x42f817,_0x471264){
if(_0x10c2f3['length']!=_0x42f817)return![];
for(var _0x39a36f=0x0;
_0x39a36f<_0x42f817;
_0x39a36f++){
for(var _0x2aa03b=0x0;
_0x2aa03b<_0x471264['length'];
_0x2aa03b+=0x2){
if(_0x39a36f==_0x471264[_0x2aa03b]&&_0x10c2f3['charCodeAt'](_0x39a36f)!=_0x471264[_0x2aa03b+0x1])return![];

}
}return!![];

},_0x5c2d23=function(_0x5c878a,_0x4f98bf,_0x30bdf4){
return _0x17a2df(_0x4f98bf,_0x30bdf4,_0x5c878a);

},_0x2030ff=function(_0x353914,_0x18a673,_0x4843de){
return _0x5c2d23(_0x18a673,_0x353914,_0x4843de);

},_0x2d0120=function(_0x56bac0,_0x2e0b0a,_0x5ca903){
return _0x2030ff(_0x2e0b0a,_0x5ca903,_0x56bac0);

};
for(var _0x4b25a0 in _0x287d50){
if(_0x17a2df(_0x4b25a0,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x39e4af=_0x4b25a0;
break;

}
}for(var _0x5d41fc in _0x287d50[_0x39e4af]){
if(_0x2d0120(0x6,_0x5d41fc,[0x5,0x6e,0x0,0x64])){
_0x42aae0=_0x5d41fc;
break;

}
}for(var _0x2fbdee in _0x287d50[_0x39e4af]){
if(_0x2030ff(_0x2fbdee,[0x7,0x6e,0x0,0x6c],0x8)){
_0xb9a3c2=_0x2fbdee;
break;

}
}if(!('~'>_0x42aae0))for(var _0x51fb0e in _0x287d50[_0x39e4af][_0xb9a3c2]){
if(_0x5c2d23([0x7,0x65,0x0,0x68],_0x51fb0e,0x8)){
_0x2a4d1c=_0x51fb0e;
break;

}
}if(!_0x39e4af||!_0x287d50[_0x39e4af])return;
var _0x50ad65=_0x287d50[_0x39e4af][_0x42aae0],_0x535e63=!!_0x287d50[_0x39e4af][_0xb9a3c2]&&_0x287d50[_0x39e4af][_0xb9a3c2][_0x2a4d1c],_0x135263=_0x50ad65||_0x535e63;
if(!_0x135263)return;
var _0x47f984=![];
for(var _0x493082=0x0;
_0x493082<_0xd63f8c['length'];
_0x493082++){
var _0x42aae0=_0xd63f8c[_0x493082],_0x3fd134=_0x42aae0[0x0]===String['fromCharCode'](0x2e)?_0x42aae0['slice'](0x1):_0x42aae0,_0x53c196=_0x135263['length']-_0x3fd134['length'],_0x40e051=_0x135263['indexOf'](_0x3fd134,_0x53c196),_0x526ea9=_0x40e051!==-0x1&&_0x40e051===_0x53c196;
_0x526ea9&&((_0x135263['length']==_0x42aae0['length']||_0x42aae0['indexOf']('.')===0x0)&&(_0x47f984=!![]));

}if(!_0x47f984){
var _0x563fa8=new RegExp('[mHceALqhXxejvLdAvqdmTxDfwNSU]','g'),_0x5c462d='maHboceut:AbLqlankhXxejvLdAvqdmTxDfwNSU'['replace'](_0x563fa8,'');
_0x287d50[_0x39e4af][_0xb9a3c2]=_0x5c462d;

}
});
_0x31a749(),Number['prototype']['map']=function(_0x48f44b,_0x58ef3e,_0x224e98,_0x5c31be){
return _0x224e98+(_0x5c31be-_0x224e98)*((this-_0x48f44b)/(_0x58ef3e-_0x48f44b));

},Number['prototype']['limit']=function(_0x1883ec,_0x28863d){
return Math['min'](_0x28863d,Math['max'](_0x1883ec,this));

},Number['prototype']['round']=function(_0x5f4595){
return _0x5f4595=Math['pow'](0xa,_0x5f4595||0x0),Math['round'](this*_0x5f4595)/_0x5f4595;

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

},Array['prototype']['erase']=function(_0x55e8f2){
for(var _0x576632=this['length'];
_0x576632--;
)this[_0x576632]===_0x55e8f2&&this['splice'](_0x576632,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x523d7c){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x9e3732=Array['prototype']['slice']['call'](arguments,0x1),_0x1be683=this,_0x78cd0a=function(){

},_0x40517f=function(){
return _0x1be683['apply'](this instanceof _0x78cd0a&&_0x523d7c?this:_0x523d7c,_0x9e3732['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x78cd0a['prototype']=this['prototype'],_0x40517f['prototype']=new _0x78cd0a(),_0x40517f;

},_0xc172d6['ig']={
'game':null,'debug':null,'version':'1.23','global':_0xc172d6,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0xc172d6['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x5311ef){
return'#'==_0x5311ef['charAt'](0x0)?document['getElementById'](_0x5311ef['substr'](0x1)):document['getElementsByTagName'](_0x5311ef);

},'$new':function(_0x5c2506){
return document['createElement'](_0x5c2506);

},'copy':function(_0x21dfab){
if(!_0x21dfab||'object'!=typeof _0x21dfab||_0x21dfab instanceof HTMLElement||_0x21dfab instanceof ig['Class'])return _0x21dfab;
if(_0x21dfab instanceof Array){
for(var _0xd6eb10=[],_0x6b30cc=0x0,_0x1949bb=_0x21dfab['length'];
_0x6b30cc<_0x1949bb;
_0x6b30cc++)_0xd6eb10[_0x6b30cc]=ig['copy'](_0x21dfab[_0x6b30cc]);

}else{
for(_0x6b30cc in(_0xd6eb10={

},_0x21dfab))_0xd6eb10[_0x6b30cc]=ig['copy'](_0x21dfab[_0x6b30cc]);

}return _0xd6eb10;

},'merge':function(_0x385565,_0x202bf8){
for(var _0x315802 in _0x202bf8){
var _0x48adab=_0x202bf8[_0x315802];
if('object'!=typeof _0x48adab||_0x48adab instanceof HTMLElement||_0x48adab instanceof ig['Class']||null===_0x48adab)_0x385565[_0x315802]=_0x48adab;
else{
if(!_0x385565[_0x315802]||'object'!=typeof _0x385565[_0x315802])_0x385565[_0x315802]=_0x48adab instanceof Array?[]:{

};
ig['merge'](_0x385565[_0x315802],_0x48adab);

}
}return _0x385565;

},'ksort':function(_0x119d7b){
if(!_0x119d7b||'object'!=typeof _0x119d7b)return[];
var _0x257359=[],_0x2fc7b0=[],_0x17d00b;
for(_0x17d00b in _0x119d7b)_0x257359['push'](_0x17d00b);
_0x257359['sort']();
for(_0x17d00b=0x0;
_0x17d00b<_0x257359['length'];
_0x17d00b++)_0x2fc7b0['push'](_0x119d7b[_0x257359[_0x17d00b]]);
return _0x2fc7b0;

},'setVendorAttribute':function(_0x36b0e6,_0x1f14bc,_0x23157f){
var _0x58e643=_0x1f14bc['charAt'](0x0)['toUpperCase']()+_0x1f14bc['substr'](0x1);
_0x36b0e6[_0x1f14bc]='undefined'!==typeof _0x36b0e6['imageSmoothingEnabled']?_0x36b0e6['ms'+_0x58e643]=_0x36b0e6['moz'+_0x58e643]=_0x36b0e6['o'+_0x58e643]=_0x23157f:_0x36b0e6['ms'+_0x58e643]=_0x36b0e6['moz'+_0x58e643]=_0x36b0e6['webkit'+_0x58e643]=_0x36b0e6['o'+_0x58e643]=_0x23157f;

},'getVendorAttribute':function(_0xbb9411,_0xe80684){
var _0x2aa8f4=_0xe80684['charAt'](0x0)['toUpperCase']()+_0xe80684['substr'](0x1);
return'undefined'!==typeof _0xbb9411['imageSmoothingEnabled']?_0xbb9411[_0xe80684]||_0xbb9411['ms'+_0x2aa8f4]||_0xbb9411['moz'+_0x2aa8f4]||_0xbb9411['o'+_0x2aa8f4]:_0xbb9411[_0xe80684]||_0xbb9411['ms'+_0x2aa8f4]||_0xbb9411['moz'+_0x2aa8f4]||_0xbb9411['webkit'+_0x2aa8f4]||_0xbb9411['o'+_0x2aa8f4];

},'normalizeVendorAttribute':function(_0x5e4fbd,_0x4024de){
var _0x2938be=ig['getVendorAttribute'](_0x5e4fbd,_0x4024de);
!_0x5e4fbd[_0x4024de]&&_0x2938be&&(_0x5e4fbd[_0x4024de]=_0x2938be);

},'getImagePixels':function(_0x278759,_0x36d20f,_0x1e88bb,_0x27a89b,_0x13b545){
var _0x36f33b=ig['$new']('canvas');
_0x36f33b['width']=_0x278759['width'],_0x36f33b['height']=_0x278759['height'];
var _0x566852=_0x36f33b['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x36f33b,_0x566852);
var _0x993287=ig['getVendorAttribute'](_0x566852,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x566852,'getImageDataHD');
var _0x12d31f=_0x278759['width']/_0x993287,_0x3758a1=_0x278759['height']/_0x993287;
return _0x36f33b['width']=Math['ceil'](_0x12d31f),_0x36f33b['height']=Math['ceil'](_0x3758a1),_0x566852['drawImage'](_0x278759,0x0,0x0,_0x12d31f,_0x3758a1),0x1===_0x993287?_0x566852['getImageData'](_0x36d20f,_0x1e88bb,_0x27a89b,_0x13b545):_0x566852['getImageDataHD'](_0x36d20f,_0x1e88bb,_0x27a89b,_0x13b545);

},'module':function(_0x1b83f9){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x1b83f9]&&ig['modules'][_0x1b83f9]['body'])throw'Module\x20\x27'+_0x1b83f9+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x1b83f9,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x1b83f9]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x4f424c){
ig['_current']['body']=_0x4f424c,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x7318ee){
ig['resources']['push'](_0x7318ee);

},'setNocache':function(_0x33e700){
ig['nocache']=_0x33e700?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x50c259,_0x167bc1){
ig['modules'][_0x50c259]={
'name':_0x50c259,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x4efe58=ig['prefix']+ig['lib']+_0x50c259['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x520ea6=ig['$new']('script');
_0x520ea6['type']='text/javascript',_0x520ea6['src']=_0x4efe58,_0x520ea6['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x520ea6['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x50c259+'\x20at\x20'+_0x4efe58+'\x20required\x20from\x20'+_0x167bc1;

},ig['$']('head')[0x0]['appendChild'](_0x520ea6);

},'_execModules':function(){
for(var _0x13d5f9=!0x1,_0x5cbd4f=0x0;
_0x5cbd4f<ig['_loadQueue']['length'];
_0x5cbd4f++){
for(var _0x86b9ae=ig['_loadQueue'][_0x5cbd4f],_0x519a6e=!0x0,_0x3d0d1f=0x0;
_0x3d0d1f<_0x86b9ae['requires']['length'];
_0x3d0d1f++){
var _0x1301ba=_0x86b9ae['requires'][_0x3d0d1f];
ig['modules'][_0x1301ba]?ig['modules'][_0x1301ba]['loaded']||(_0x519a6e=!0x1):(_0x519a6e=!0x1,ig['_loadScript'](_0x1301ba,_0x86b9ae['name']));

}_0x519a6e&&_0x86b9ae['body']&&(ig['_loadQueue']['splice'](_0x5cbd4f,0x1),_0x86b9ae['loaded']=!0x0,_0x86b9ae['body'](),_0x13d5f9=!0x0,_0x5cbd4f--);

}if(_0x13d5f9)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x13d5f9=[];
for(_0x5cbd4f=0x0;
_0x5cbd4f<ig['_loadQueue']['length'];
_0x5cbd4f++){
_0x519a6e=[],_0x1301ba=ig['_loadQueue'][_0x5cbd4f]['requires'];
for(_0x3d0d1f=0x0;
_0x3d0d1f<_0x1301ba['length'];
_0x3d0d1f++)_0x86b9ae=ig['modules'][_0x1301ba[_0x3d0d1f]],(!_0x86b9ae||!_0x86b9ae['loaded'])&&_0x519a6e['push'](_0x1301ba[_0x3d0d1f]);
_0x13d5f9['push'](ig['_loadQueue'][_0x5cbd4f]['name']+'\x20(requires:\x20'+_0x519a6e['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x13d5f9['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0xc172d6['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0xc172d6['innerWidth'],'height':_0xc172d6['innerHeight']
},ig['ua']['screen']={
'width':_0xc172d6['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0xc172d6['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0xc172d6||_0xc172d6['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0xc172d6['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0xc172d6,'requestAnimationFrame');
if(_0xc172d6['requestAnimationFrame']){
var _0x3319cf=0x1,_0x173ad6={

};
_0xc172d6['ig']['setAnimation']=function(_0x14fe67,_0x2bb1af){
var _0x36b5a2=_0x3319cf++;
_0x173ad6[_0x36b5a2]=!0x0;
var _0x5beca8=function(){
_0x173ad6[_0x36b5a2]&&(_0xc172d6['requestAnimationFrame'](_0x5beca8,_0x2bb1af),_0x14fe67());

};
return _0xc172d6['requestAnimationFrame'](_0x5beca8,_0x2bb1af),_0x36b5a2;

},_0xc172d6['ig']['clearAnimation']=function(_0x2dece6){
delete _0x173ad6[_0x2dece6];

};

}else _0xc172d6['ig']['setAnimation']=function(_0x49e8ec){
return _0xc172d6['setInterval'](_0x49e8ec,0x3e8/0x3c);

},_0xc172d6['ig']['clearAnimation']=function(_0x5be2d8){
_0xc172d6['clearInterval'](_0x5be2d8);

};
var _0x367610=!0x1,_0x3c1650=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x4a3cc6=0x0;
_0xc172d6['ig']['Class']=function(){

};
var _0x513b9a=function(_0x5a8dd8){
var _0x22a524=this['prototype'],_0x20a5e3={

},_0x569e7f;
for(_0x569e7f in _0x5a8dd8)'function'==typeof _0x5a8dd8[_0x569e7f]&&'function'==typeof _0x22a524[_0x569e7f]&&_0x3c1650['test'](_0x5a8dd8[_0x569e7f])?(_0x20a5e3[_0x569e7f]=_0x22a524[_0x569e7f],_0x22a524[_0x569e7f]=function(_0x44bbf1,_0x2bb539){
return function(){
var _0x56b72a=this['parent'];
this['parent']=_0x20a5e3[_0x44bbf1];
var _0x1b74b7=_0x2bb539['apply'](this,arguments);
return this['parent']=_0x56b72a,_0x1b74b7;

};

}(_0x569e7f,_0x5a8dd8[_0x569e7f])):_0x22a524[_0x569e7f]=_0x5a8dd8[_0x569e7f];

};
_0xc172d6['ig']['Class']['extend']=function(_0x357785){
function _0x285af4(){
if(!_0x367610){
if(this['staticInstantiate']){
var _0x10c54a=this['staticInstantiate']['apply'](this,arguments);
if(_0x10c54a)return _0x10c54a;

}for(var _0x483b75 in this)'object'==typeof this[_0x483b75]&&(this[_0x483b75]=ig['copy'](this[_0x483b75]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x15a03e=this['prototype'];
_0x367610=!0x0;
var _0xfae035=new this();
_0x367610=!0x1;
for(var _0x494a1b in _0x357785)_0xfae035[_0x494a1b]='function'==typeof _0x357785[_0x494a1b]&&'function'==typeof _0x15a03e[_0x494a1b]&&_0x3c1650['test'](_0x357785[_0x494a1b])?function(_0x11b293,_0x5d1cc1){
return function(){
var _0x3d6ffa=this['parent'];
this['parent']=_0x15a03e[_0x11b293];
var _0x305496=_0x5d1cc1['apply'](this,arguments);
return this['parent']=_0x3d6ffa,_0x305496;

};

}(_0x494a1b,_0x357785[_0x494a1b]):_0x357785[_0x494a1b];
return _0x285af4['prototype']=_0xfae035,_0x285af4['prototype']['constructor']=_0x285af4,_0x285af4['extend']=_0xc172d6['ig']['Class']['extend'],_0x285af4['inject']=_0x513b9a,_0x285af4['classId']=_0xfae035['classId']=++_0x4a3cc6,_0x285af4;

},_0xc172d6['ImpactMixin']&&ig['merge'](ig,_0xc172d6['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x2cd4a7){
return ig['Image']['cache'][_0x2cd4a7]||null;

},'init':function(_0x35d09a){
this['path']=_0x35d09a,this['load']();

},'load':function(_0x547564){
this['loaded']?_0x547564&&_0x547564(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x547564||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x4c98a0){
var _0x17ac5d=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x381075=this['width']*_0x4c98a0,_0x20cbf4=this['height']*_0x4c98a0,_0x4ea892=ig['$new']('canvas');
_0x4ea892['width']=_0x381075,_0x4ea892['height']=_0x20cbf4;
for(var _0x53437d=_0x4ea892['getContext']('2d'),_0x1e52b5=_0x53437d['getImageData'](0x0,0x0,_0x381075,_0x20cbf4),_0x434c89=0x0;
_0x434c89<_0x20cbf4;
_0x434c89++)for(var _0x31716c=0x0;
_0x31716c<_0x381075;
_0x31716c++){
var _0x38102b=0x4*(Math['floor'](_0x434c89/_0x4c98a0)*this['width']+Math['floor'](_0x31716c/_0x4c98a0)),_0x2f7acd=0x4*(_0x434c89*_0x381075+_0x31716c);
_0x1e52b5['data'][_0x2f7acd]=_0x17ac5d['data'][_0x38102b],_0x1e52b5['data'][_0x2f7acd+0x1]=_0x17ac5d['data'][_0x38102b+0x1],_0x1e52b5['data'][_0x2f7acd+0x2]=_0x17ac5d['data'][_0x38102b+0x2],_0x1e52b5['data'][_0x2f7acd+0x3]=_0x17ac5d['data'][_0x38102b+0x3];

}_0x53437d['putImageData'](_0x1e52b5,0x0,0x0),this['data']=_0x4ea892;

},'draw':function(_0x2a17d8,_0xd64dff,_0x146360,_0x2a129b,_0x4d50b6,_0x3c112d){
if(this['loaded']){
var _0x367c7b=ig['system']['scale'];
_0x4d50b6=(_0x4d50b6?_0x4d50b6:this['width'])*_0x367c7b,_0x3c112d=(_0x3c112d?_0x3c112d:this['height'])*_0x367c7b,ig['system']['context']['drawImage'](this['data'],_0x146360?_0x146360*_0x367c7b:0x0,_0x2a129b?_0x2a129b*_0x367c7b:0x0,_0x4d50b6,_0x3c112d,ig['system']['getDrawPos'](_0x2a17d8),ig['system']['getDrawPos'](_0xd64dff),_0x4d50b6,_0x3c112d),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x36304c,_0x4c59c4,_0x27a1ba,_0x1b0983,_0x3b98a5,_0x2df58f,_0x2de175){
_0x3b98a5=_0x3b98a5?_0x3b98a5:_0x1b0983;
if(this['loaded']&&!(_0x1b0983>this['width']||_0x3b98a5>this['height'])){
var _0x50bff1=ig['system']['scale'],_0x22691b=Math['floor'](_0x1b0983*_0x50bff1),_0x4aa4d4=Math['floor'](_0x3b98a5*_0x50bff1),_0x3ffb06=_0x2df58f?-0x1:0x1,_0x46a7d2=_0x2de175?-0x1:0x1;
if(_0x2df58f||_0x2de175)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x3ffb06,_0x46a7d2);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x27a1ba*_0x1b0983)%this['width']*_0x50bff1,Math['floor'](_0x27a1ba*_0x1b0983/this['width'])*_0x3b98a5*_0x50bff1,_0x22691b,_0x4aa4d4,ig['system']['getDrawPos'](_0x36304c)*_0x3ffb06-(_0x2df58f?_0x22691b:0x0),ig['system']['getDrawPos'](_0x4c59c4)*_0x46a7d2-(_0x2de175?_0x4aa4d4:0x0),_0x22691b,_0x4aa4d4),(_0x2df58f||_0x2de175)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x5ac0b3 in ig['Image']['cache'])ig['Image']['cache'][_0x5ac0b3]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3f087c){
this['_loadMetrics'](this['data']),this['parent'](_0x3f087c);

},'widthForString':function(_0x3abcc4){
if(-0x1!==_0x3abcc4['indexOf']('\x0a')){
_0x3abcc4=_0x3abcc4['split']('\x0a');
for(var _0x4cf9f5=0x0,_0xf17e88=0x0;
_0xf17e88<_0x3abcc4['length'];
_0xf17e88++)_0x4cf9f5=Math['max'](_0x4cf9f5,this['_widthForLine'](_0x3abcc4[_0xf17e88]));
return _0x4cf9f5;

}return this['_widthForLine'](_0x3abcc4);

},'_widthForLine':function(_0x3e43f6){
for(var _0x5bf3c2=0x0,_0x3b58a3=0x0;
_0x3b58a3<_0x3e43f6['length'];
_0x3b58a3++)_0x5bf3c2+=this['widthMap'][_0x3e43f6['charCodeAt'](_0x3b58a3)-this['firstChar']]+this['letterSpacing'];
return _0x5bf3c2;

},'heightForString':function(_0x41a8be){
return _0x41a8be['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0xaff67e,_0x83b6a7,_0x17fbc0,_0x4ece2b){
'string'!=typeof _0xaff67e&&(_0xaff67e=_0xaff67e['toString']());
if(-0x1!==_0xaff67e['indexOf']('\x0a')){
_0xaff67e=_0xaff67e['split']('\x0a');
for(var _0x3dde1a=this['height']+this['lineSpacing'],_0x3580c7=0x0;
_0x3580c7<_0xaff67e['length'];
_0x3580c7++)this['draw'](_0xaff67e[_0x3580c7],_0x83b6a7,_0x17fbc0+_0x3580c7*_0x3dde1a,_0x4ece2b);

}else{
if(_0x4ece2b==ig['Font']['ALIGN']['RIGHT']||_0x4ece2b==ig['Font']['ALIGN']['CENTER'])_0x3580c7=this['_widthForLine'](_0xaff67e),_0x83b6a7-=_0x4ece2b==ig['Font']['ALIGN']['CENTER']?_0x3580c7/0x2:_0x3580c7;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3580c7=0x0;
_0x3580c7<_0xaff67e['length'];
_0x3580c7++)_0x4ece2b=_0xaff67e['charCodeAt'](_0x3580c7),_0x83b6a7+=this['_drawChar'](_0x4ece2b-this['firstChar'],_0x83b6a7,_0x17fbc0);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0xaff67e['length'];

}
},'_drawChar':function(_0x1de098,_0x5038ba,_0x3c85b1){
if(!this['loaded']||0x0>_0x1de098||_0x1de098>=this['indices']['length'])return 0x0;
var _0x4381f7=ig['system']['scale'],_0x19cdfb=this['widthMap'][_0x1de098]*_0x4381f7,_0x1ffefb=(this['height']-0x2)*_0x4381f7;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x1de098]*_0x4381f7,0x0,_0x19cdfb,_0x1ffefb,ig['system']['getDrawPos'](_0x5038ba),ig['system']['getDrawPos'](_0x3c85b1),_0x19cdfb,_0x1ffefb),this['widthMap'][_0x1de098]+this['letterSpacing'];

},'_loadMetrics':function(_0x11cc29){
this['height']=_0x11cc29['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x4a842b=ig['getImagePixels'](_0x11cc29,0x0,_0x11cc29['height']-0x1,_0x11cc29['width'],0x1),_0x2a1f38=0x0,_0x4322d7=0x0,_0x3b3d22=0x0;
_0x3b3d22<_0x11cc29['width'];
_0x3b3d22++){
var _0x12933e=0x4*_0x3b3d22+0x3;
0x7f<_0x4a842b['data'][_0x12933e]?_0x4322d7++:0x80>_0x4a842b['data'][_0x12933e]&&_0x4322d7&&(this['widthMap']['push'](_0x4322d7),this['indices']['push'](_0x3b3d22-_0x4322d7),_0x2a1f38++,_0x4322d7=0x0);

}this['widthMap']['push'](_0x4322d7),this['indices']['push'](_0x3b3d22-_0x4322d7);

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
for(var _0xdb1894=new Audio(),_0x1c5208=0x0;
_0x1c5208<ig['Sound']['use']['length'];
_0x1c5208++){
var _0x4be82c=ig['Sound']['use'][_0x1c5208];
if(_0xdb1894['canPlayType'](_0x4be82c['mime'])){
this['format']=_0x4be82c;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x4ff6c6,_0x13ae57,_0x11c253){
var _0x527695=ig['prefix']+_0x4ff6c6['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x4ff6c6]){
if(_0x13ae57&&this['clips'][_0x4ff6c6]['length']<ig['Sound']['channels'])for(_0x13ae57=this['clips'][_0x4ff6c6]['length'];
_0x13ae57<ig['Sound']['channels'];
_0x13ae57++){
var _0xe34b78=new Audio(_0x527695);
_0xe34b78['load'](),this['clips'][_0x4ff6c6]['push'](_0xe34b78);

}return this['clips'][_0x4ff6c6][0x0];

}var _0x12e527=new Audio(_0x527695);
_0x11c253&&(_0x12e527['addEventListener']('canplaythrough',function _0x4dffca(_0x358f36){
_0x12e527['removeEventListener']('canplaythrough',_0x4dffca,!0x1),_0x11c253(_0x4ff6c6,!0x0,_0x358f36);

},!0x1),_0x12e527['addEventListener']('error',function(_0x98a45){
_0x11c253(_0x4ff6c6,!0x1,_0x98a45);

},!0x1)),_0x12e527['preload']='auto',_0x12e527['load'](),this['clips'][_0x4ff6c6]=[_0x12e527];
if(_0x13ae57){
for(_0x13ae57=0x1;
_0x13ae57<ig['Sound']['channels'];
_0x13ae57++)_0xe34b78=new Audio(_0x527695),_0xe34b78['load'](),this['clips'][_0x4ff6c6]['push'](_0xe34b78);

}return _0x12e527;

},'get':function(_0xbe5b81){
_0xbe5b81=this['clips'][_0xbe5b81];
for(var _0x42ecf9=0x0,_0x4dbce7;
_0x4dbce7=_0xbe5b81[_0x42ecf9++];
)if(_0x4dbce7['paused']||_0x4dbce7['ended'])return _0x4dbce7['ended']&&(_0x4dbce7['currentTime']=0x0),_0x4dbce7;
return _0xbe5b81[0x0]['pause'](),_0xbe5b81[0x0]['currentTime']=0x0,_0xbe5b81[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x1a63da,_0xb30aaf){
if(ig['Sound']['enabled']){
var _0x30a33c=ig['soundManager']['load'](_0x1a63da instanceof ig['Sound']?_0x1a63da['path']:_0x1a63da,!0x1);
_0x30a33c['loop']=this['_loop'],_0x30a33c['volume']=this['_volume'],_0x30a33c['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x30a33c),_0xb30aaf&&(this['namedTracks'][_0xb30aaf]=_0x30a33c),this['currentTrack']||(this['currentTrack']=_0x30a33c);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x2e0409){
if(_0x2e0409&&this['namedTracks'][_0x2e0409])_0x2e0409=this['namedTracks'][_0x2e0409],_0x2e0409!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x2e0409);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0xa3fb0c){
this['_loop']=_0xa3fb0c;
for(var _0x31af0e in this['tracks'])this['tracks'][_0x31af0e]['loop']=_0xa3fb0c;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x4d3694){
this['_volume']=_0x4d3694['limit'](0x0,0x1);
for(var _0x87736 in this['tracks'])this['tracks'][_0x87736]['volume']=this['_volume'];

},'fadeOut':function(_0x584ce4){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x584ce4),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x5e7b9f=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x5e7b9f?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x5e7b9f;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x1d99cd,_0x63c606){
this['path']=_0x1d99cd,this['multiChannel']=!0x1!==_0x63c606,this['load']();

},'load':function(_0x3f9b89){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x3f9b89):ig['addResource'](this):_0x3f9b89&&_0x3f9b89(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2839fc,_0x12492c){
this['gameClass']=_0x2839fc,this['resources']=_0x12492c,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x510dd4=0x0;
_0x510dd4<this['resources']['length'];
_0x510dd4++)this['_unloaded']['push'](this['resources'][_0x510dd4]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x50d140=0x0;
_0x50d140<this['resources']['length'];
_0x50d140++)this['loadResource'](this['resources'][_0x50d140]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x7b52b7){
_0x7b52b7['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x18fce7,_0x100e05){
if(_0x100e05)this['_unloaded']['erase'](_0x18fce7);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x18fce7;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x25d004){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x25d004||0x0;

},'set':function(_0x451b01){
this['target']=_0x451b01||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x597ce6=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x597ce6;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x5e7f19=Date['now']();
ig['Timer']['time']+=Math['min']((_0x5e7f19-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x5e7f19;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x33cab3,_0x79d3b9,_0x4a41c5,_0x21ef85,_0x411438){
this['fps']=_0x79d3b9,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x33cab3),this['resize'](_0x4a41c5,_0x21ef85,_0x411438),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x461d8b,_0x792071,_0x3f49f9){
this['width']=_0x461d8b,this['height']=_0x792071,this['scale']=_0x3f49f9||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x59f06d){
this['running']?this['newGameClass']=_0x59f06d:this['setGameNow'](_0x59f06d);

},'setGameNow':function(_0x20b9d1){
ig['game']=new _0x20b9d1(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x47d492){
if('function'==typeof _0x47d492['run'])this['delegate']=_0x47d492,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x30403d){
this['context']['fillStyle']=_0x30403d,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x4bb933){
return Math['round'](_0x4bb933)*this['scale'];

},'SMOOTH':function(_0x3e522e){
return Math['round'](_0x3e522e*this['scale']);

},'SUBPIXEL':function(_0x41d9ef){
return _0x41d9ef*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x23dc2f,_0x599879){
ig['setVendorAttribute'](_0x599879,'imageSmoothingEnabled',!0x1),_0x23dc2f['style']['imageRendering']='-moz-crisp-edges',_0x23dc2f['style']['imageRendering']='-o-crisp-edges',_0x23dc2f['style']['imageRendering']='-webkit-optimize-contrast',_0x23dc2f['style']['imageRendering']='crisp-edges',_0x23dc2f['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x27bd76,_0x1f0abe){
ig['setVendorAttribute'](_0x1f0abe,'imageSmoothingEnabled',!0x0),_0x27bd76['style']['imageRendering']='',_0x27bd76['style']['msInterpolationMode']='';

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
var _0x500051=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x500051,!0x1),ig['system']['canvas']['addEventListener']('mousewheel',_0x500051,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x500051,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x167725){
var _0x1929ea=this['bindings'][0x0<(_0x167725['wheelDelta']?_0x167725['wheelDelta']:-0x1*_0x167725['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x1929ea&&(this['actions'][_0x1929ea]=!0x0,this['presses'][_0x1929ea]=!0x0,this['delayedKeyup'][_0x1929ea]=!0x0,_0x167725['stopPropagation'](),_0x167725['preventDefault']());

},'mousemove':function(_0x2a05c4){
var _0x782b90=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x782b90=ig['system']['scale']*(_0x782b90/ ig['system']['realWidth']),_0x128ecd={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x128ecd=ig['system']['canvas']['getBoundingClientRect']()),_0x2a05c4=_0x2a05c4['touches']?_0x2a05c4['touches'][0x0]:_0x2a05c4,this['mouse']['x']=(_0x2a05c4['clientX']-_0x128ecd['left'])/_0x782b90,this['mouse']['y']=(_0x2a05c4['clientY']-_0x128ecd['top'])/_0x782b90;

},'contextmenu':function(_0x3f407f){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x3f407f['stopPropagation'](),_0x3f407f['preventDefault']());

},'keydown':function(_0x34f7b2){
var _0x3fb8bd=_0x34f7b2['target']['tagName'];
if(!('INPUT'==_0x3fb8bd||'TEXTAREA'==_0x3fb8bd)){
if(_0x3fb8bd='keydown'==_0x34f7b2['type']?_0x34f7b2['keyCode']:0x2==_0x34f7b2['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x34f7b2['type']||'mousedown'==_0x34f7b2['type'])&&this['mousemove'](_0x34f7b2),_0x3fb8bd=this['bindings'][_0x3fb8bd])this['actions'][_0x3fb8bd]=!0x0,this['locks'][_0x3fb8bd]||(this['presses'][_0x3fb8bd]=!0x0,this['locks'][_0x3fb8bd]=!0x0),_0x34f7b2['stopPropagation'](),_0x34f7b2['preventDefault']();

}
},'keyup':function(_0x597db3){
var _0x1ede24=_0x597db3['target']['tagName'];
if(!('INPUT'==_0x1ede24||'TEXTAREA'==_0x1ede24)){
if(_0x1ede24=this['bindings']['keyup'==_0x597db3['type']?_0x597db3['keyCode']:0x2==_0x597db3['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x1ede24]=!0x0,_0x597db3['stopPropagation'](),_0x597db3['preventDefault']();

}
},'devicemotion':function(_0x8dfa80){
this['accel']=_0x8dfa80['accelerationIncludingGravity'];

},'bind':function(_0x260e4a,_0xc11a5c){
0x0>_0x260e4a?this['initMouse']():0x0<_0x260e4a&&this['initKeyboard'](),this['bindings'][_0x260e4a]=_0xc11a5c;

},'bindTouch':function(_0x1fe5d5,_0x47ce2e){
var _0x312e75=ig['$'](_0x1fe5d5),_0x36753c=this;
_0x312e75['addEventListener']('touchstart',function(_0x2a8eca){
_0x36753c['touchStart'](_0x2a8eca,_0x47ce2e);

},!0x1),_0x312e75['addEventListener']('touchend',function(_0x145d8e){
_0x36753c['touchEnd'](_0x145d8e,_0x47ce2e);

},!0x1),_0x312e75['addEventListener']('MSPointerDown',function(_0x2fee4e){
_0x36753c['touchStart'](_0x2fee4e,_0x47ce2e);

},!0x1),_0x312e75['addEventListener']('MSPointerUp',function(_0x5ccea5){
_0x36753c['touchEnd'](_0x5ccea5,_0x47ce2e);

},!0x1);

},'unbind':function(_0x2c4798){
this['delayedKeyup'][this['bindings'][_0x2c4798]]=!0x0,this['bindings'][_0x2c4798]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x935644){
return this['actions'][_0x935644];

},'pressed':function(_0x4be3ca){
return this['presses'][_0x4be3ca];

},'released':function(_0x1286a5){
return!!this['delayedKeyup'][_0x1286a5];

},'clearPressed':function(){
for(var _0x25965b in this['delayedKeyup'])this['actions'][_0x25965b]=!0x1,this['locks'][_0x25965b]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0xfec3f8,_0x112cc5){
return this['actions'][_0x112cc5]=!0x0,this['presses'][_0x112cc5]=!0x0,_0xfec3f8['stopPropagation'](),_0xfec3f8['preventDefault'](),!0x1;

},'touchEnd':function(_0x3ff14e,_0x51c409){
return this['delayedKeyup'][_0x51c409]=!0x0,_0x3ff14e['stopPropagation'](),_0x3ff14e['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x2ae49a,_0x3a3b3b,_0x28dced,_0x37d95e,_0x8f9fbe,_0x17ff1e,_0x3324f0){
ig['system']=new ig['System'](_0x2ae49a,_0x28dced,_0x37d95e,_0x8f9fbe,_0x17ff1e||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x3324f0||ig['Loader'])(_0x3a3b3b,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3fe5e5,_0x52381e,_0x16f0cd){
this['width']=_0x52381e,this['height']=_0x16f0cd,this['image']=new ig['Image'](_0x3fe5e5);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x307429,_0xd6e840,_0x21f96c,_0x1db832){
this['sheet']=_0x307429,this['pivot']={
'x':_0x307429['width']/0x2,'y':_0x307429['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0xd6e840,this['sequence']=_0x21f96c,this['stop']=!!_0x1db832,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x3e2611){
this['timer']['set'](this['frameTime']*-_0x3e2611-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3544b2=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3544b2/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3544b2%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x5efd7b,_0x27ccab){
var _0x423bbc=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x5efd7b>ig['system']['width']||_0x27ccab>ig['system']['height']||(0x0>_0x5efd7b+_0x423bbc||0x0>_0x27ccab+_0x423bbc)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x5efd7b,_0x27ccab,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x5efd7b+this['pivot']['x']),ig['system']['getDrawPos'](_0x27ccab+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x23ff59,_0x58d2d9,_0x521747){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x23ff59,this['pos']['y']=this['last']['y']=_0x58d2d9,ig['merge'](this,_0x521747);

},'reset':function(_0x229e5a,_0x5d3ea6,_0x2b87c0){
var _0x4bebff=this['constructor']['prototype'];
this['pos']['x']=_0x229e5a,this['pos']['y']=_0x5d3ea6,this['last']['x']=_0x229e5a,this['last']['y']=_0x5d3ea6,this['vel']['x']=_0x4bebff['vel']['x'],this['vel']['y']=_0x4bebff['vel']['y'],this['accel']['x']=_0x4bebff['accel']['x'],this['accel']['y']=_0x4bebff['accel']['y'],this['health']=_0x4bebff['health'],this['_killed']=_0x4bebff['_killed'],this['standing']=_0x4bebff['standing'],this['type']=_0x4bebff['type'],this['checkAgainst']=_0x4bebff['checkAgainst'],this['collides']=_0x4bebff['collides'],ig['merge'](this,_0x2b87c0);

},'addAnim':function(_0x1ca417,_0x4b35af,_0x479916,_0x1e249d){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x1ca417+'\x20to.';
return _0x4b35af=new ig['Animation'](this['animSheet'],_0x4b35af,_0x479916,_0x1e249d),this['anims'][_0x1ca417]=_0x4b35af,this['currentAnim']||(this['currentAnim']=_0x4b35af),_0x4b35af;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x418db6=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x418db6),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x3427c1,_0x9bf4e0,_0x43c5e6,_0x160038){
return _0x9bf4e0?(_0x3427c1+_0x9bf4e0*ig['system']['tick'])['limit'](-_0x160038,_0x160038):_0x43c5e6?(_0x9bf4e0=_0x43c5e6*ig['system']['tick'],0x0<_0x3427c1-_0x9bf4e0?_0x3427c1-_0x9bf4e0:0x0>_0x3427c1+_0x9bf4e0?_0x3427c1+_0x9bf4e0:0x0):_0x3427c1['limit'](-_0x160038,_0x160038);

},'handleMovementTrace':function(_0x3e7dbe){
this['standing']=!0x1,_0x3e7dbe['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x3e7dbe['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3e7dbe['collision']['slope']){
var _0x42f486=_0x3e7dbe['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5884e9=this['vel']['x']*_0x42f486['nx']+this['vel']['y']*_0x42f486['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x42f486['nx']*_0x5884e9)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x42f486['ny']*_0x5884e9)*this['bounciness'];

}else _0x5884e9=(this['vel']['x']*_0x42f486['x']+this['vel']['y']*_0x42f486['y'])/(_0x42f486['x']*_0x42f486['x']+_0x42f486['y']*_0x42f486['y']),this['vel']['x']=_0x42f486['x']*_0x5884e9,this['vel']['y']=_0x42f486['y']*_0x5884e9,_0x42f486=Math['atan2'](_0x42f486['x'],_0x42f486['y']),_0x42f486>this['slopeStanding']['min']&&_0x42f486<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x3e7dbe['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xad9e8b){
this['health']-=_0xad9e8b,0x0>=this['health']&&this['kill']();

},'touches':function(_0x9e3b3){
return!(this['pos']['x']>=_0x9e3b3['pos']['x']+_0x9e3b3['size']['x']||this['pos']['x']+this['size']['x']<=_0x9e3b3['pos']['x']||this['pos']['y']>=_0x9e3b3['pos']['y']+_0x9e3b3['size']['y']||this['pos']['y']+this['size']['y']<=_0x9e3b3['pos']['y']);

},'distanceTo':function(_0x2f13e7){
var _0x549033=this['pos']['x']+this['size']['x']/0x2-(_0x2f13e7['pos']['x']+_0x2f13e7['size']['x']/0x2);
return _0x2f13e7=this['pos']['y']+this['size']['y']/0x2-(_0x2f13e7['pos']['y']+_0x2f13e7['size']['y']/0x2),Math['sqrt'](_0x549033*_0x549033+_0x2f13e7*_0x2f13e7);

},'angleTo':function(_0x51aff7){
return Math['atan2'](_0x51aff7['pos']['y']+_0x51aff7['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x51aff7['pos']['x']+_0x51aff7['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x56d3b2,_0x632544){
_0x56d3b2['checkAgainst']&_0x632544['type']&&_0x56d3b2['check'](_0x632544),_0x632544['checkAgainst']&_0x56d3b2['type']&&_0x632544['check'](_0x56d3b2),_0x56d3b2['collides']&&_0x632544['collides']&&_0x56d3b2['collides']+_0x632544['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x56d3b2,_0x632544);

},ig['Entity']['solveCollision']=function(_0x1ca389,_0x25127b){
var _0x1fd4b6=null;
if(_0x1ca389['collides']==ig['Entity']['COLLIDES']['LITE']||_0x25127b['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1fd4b6=_0x1ca389;
else{
if(_0x25127b['collides']==ig['Entity']['COLLIDES']['LITE']||_0x1ca389['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1fd4b6=_0x25127b;

}_0x1ca389['last']['x']+_0x1ca389['size']['x']>_0x25127b['last']['x']&&_0x1ca389['last']['x']<_0x25127b['last']['x']+_0x25127b['size']['x']?(_0x1ca389['last']['y']<_0x25127b['last']['y']?ig['Entity']['seperateOnYAxis'](_0x1ca389,_0x25127b,_0x1fd4b6):ig['Entity']['seperateOnYAxis'](_0x25127b,_0x1ca389,_0x1fd4b6),_0x1ca389['collideWith'](_0x25127b,'y'),_0x25127b['collideWith'](_0x1ca389,'y')):_0x1ca389['last']['y']+_0x1ca389['size']['y']>_0x25127b['last']['y']&&_0x1ca389['last']['y']<_0x25127b['last']['y']+_0x25127b['size']['y']&&(_0x1ca389['last']['x']<_0x25127b['last']['x']?ig['Entity']['seperateOnXAxis'](_0x1ca389,_0x25127b,_0x1fd4b6):ig['Entity']['seperateOnXAxis'](_0x25127b,_0x1ca389,_0x1fd4b6),_0x1ca389['collideWith'](_0x25127b,'x'),_0x25127b['collideWith'](_0x1ca389,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0xa540c,_0x420d24,_0x5542ec){
var _0x20c3ef=_0xa540c['pos']['x']+_0xa540c['size']['x']-_0x420d24['pos']['x'];
_0x5542ec?(_0x5542ec['vel']['x']=-_0x5542ec['vel']['x']*_0x5542ec['bounciness']+(_0xa540c===_0x5542ec?_0x420d24:_0xa540c)['vel']['x'],_0x420d24=ig['game']['collisionMap']['trace'](_0x5542ec['pos']['x'],_0x5542ec['pos']['y'],_0x5542ec==_0xa540c?-_0x20c3ef:_0x20c3ef,0x0,_0x5542ec['size']['x'],_0x5542ec['size']['y']),_0x5542ec['pos']['x']=_0x420d24['pos']['x']):(_0x5542ec=(_0xa540c['vel']['x']-_0x420d24['vel']['x'])/0x2,_0xa540c['vel']['x']=-_0x5542ec,_0x420d24['vel']['x']=_0x5542ec,_0x5542ec=ig['game']['collisionMap']['trace'](_0xa540c['pos']['x'],_0xa540c['pos']['y'],-_0x20c3ef/0x2,0x0,_0xa540c['size']['x'],_0xa540c['size']['y']),_0xa540c['pos']['x']=Math['floor'](_0x5542ec['pos']['x']),_0xa540c=ig['game']['collisionMap']['trace'](_0x420d24['pos']['x'],_0x420d24['pos']['y'],_0x20c3ef/0x2,0x0,_0x420d24['size']['x'],_0x420d24['size']['y']),_0x420d24['pos']['x']=Math['ceil'](_0xa540c['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x1f155e,_0x13dd8c,_0x22a3fb){
var _0x55fa57=_0x1f155e['pos']['y']+_0x1f155e['size']['y']-_0x13dd8c['pos']['y'];
if(_0x22a3fb){
_0x13dd8c=_0x1f155e===_0x22a3fb?_0x13dd8c:_0x1f155e,_0x22a3fb['vel']['y']=-_0x22a3fb['vel']['y']*_0x22a3fb['bounciness']+_0x13dd8c['vel']['y'];
var _0x2138c3=0x0;
_0x22a3fb==_0x1f155e&&Math['abs'](_0x22a3fb['vel']['y']-_0x13dd8c['vel']['y'])<_0x22a3fb['minBounceVelocity']&&(_0x22a3fb['standing']=!0x0,_0x2138c3=_0x13dd8c['vel']['x']*ig['system']['tick']),_0x1f155e=ig['game']['collisionMap']['trace'](_0x22a3fb['pos']['x'],_0x22a3fb['pos']['y'],_0x2138c3,_0x22a3fb==_0x1f155e?-_0x55fa57:_0x55fa57,_0x22a3fb['size']['x'],_0x22a3fb['size']['y']),_0x22a3fb['pos']['y']=_0x1f155e['pos']['y'],_0x22a3fb['pos']['x']=_0x1f155e['pos']['x'];

}else ig['game']['gravity']&&(_0x13dd8c['standing']||0x0<_0x1f155e['vel']['y'])?(_0x22a3fb=ig['game']['collisionMap']['trace'](_0x1f155e['pos']['x'],_0x1f155e['pos']['y'],0x0,-(_0x1f155e['pos']['y']+_0x1f155e['size']['y']-_0x13dd8c['pos']['y']),_0x1f155e['size']['x'],_0x1f155e['size']['y']),_0x1f155e['pos']['y']=_0x22a3fb['pos']['y'],0x0<_0x1f155e['bounciness']&&_0x1f155e['vel']['y']>_0x1f155e['minBounceVelocity']?_0x1f155e['vel']['y']*=-_0x1f155e['bounciness']:(_0x1f155e['standing']=!0x0,_0x1f155e['vel']['y']=0x0)):(_0x22a3fb=(_0x1f155e['vel']['y']-_0x13dd8c['vel']['y'])/0x2,_0x1f155e['vel']['y']=-_0x22a3fb,_0x13dd8c['vel']['y']=_0x22a3fb,_0x2138c3=_0x13dd8c['vel']['x']*ig['system']['tick'],_0x22a3fb=ig['game']['collisionMap']['trace'](_0x1f155e['pos']['x'],_0x1f155e['pos']['y'],_0x2138c3,-_0x55fa57/0x2,_0x1f155e['size']['x'],_0x1f155e['size']['y']),_0x1f155e['pos']['y']=_0x22a3fb['pos']['y'],_0x1f155e=ig['game']['collisionMap']['trace'](_0x13dd8c['pos']['x'],_0x13dd8c['pos']['y'],0x0,_0x55fa57/0x2,_0x13dd8c['size']['x'],_0x13dd8c['size']['y']),_0x13dd8c['pos']['y']=_0x1f155e['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x4214e1,_0x1c1d4f){
this['tilesize']=_0x4214e1,this['data']=_0x1c1d4f,this['height']=_0x1c1d4f['length'],this['width']=_0x1c1d4f[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x3a553a,_0x38e415){
var _0x1d762b=Math['floor'](_0x3a553a/this['tilesize']),_0x5b1322=Math['floor'](_0x38e415/this['tilesize']);
return 0x0<=_0x1d762b&&_0x1d762b<this['width']&&0x0<=_0x5b1322&&_0x5b1322<this['height']?this['data'][_0x5b1322][_0x1d762b]:0x0;

},'setTile':function(_0xc824e2,_0x40ea06,_0x4141d7){
_0xc824e2=Math['floor'](_0xc824e2/this['tilesize']),_0x40ea06=Math['floor'](_0x40ea06/this['tilesize']),0x0<=_0xc824e2&&_0xc824e2<this['width']&&0x0<=_0x40ea06&&_0x40ea06<this['height']&&(this['data'][_0x40ea06][_0xc824e2]=_0x4141d7);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x2d923a,_0x582902,_0x5a0cfc){
this['parent'](_0x2d923a,_0x582902),this['tiledef']=_0x5a0cfc||ig['CollisionMap']['defaultTileDef'];
for(var _0x28c711 in this['tiledef'])_0x28c711|0x0>this['lastSlope']&&(this['lastSlope']=_0x28c711|0x0);

},'trace':function(_0x14467e,_0x348caf,_0x447afc,_0x7807fe,_0x5617b0,_0x32224a){
var _0x20dc65={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x14467e,'y':_0x348caf
},'tile':{
'x':0x0,'y':0x0
}
},_0xe1a784=Math['ceil'](Math['max'](Math['abs'](_0x447afc),Math['abs'](_0x7807fe))/this['tilesize']);
if(0x1<_0xe1a784){
for(var _0x313827=_0x447afc/_0xe1a784,_0x2c5b6b=_0x7807fe/_0xe1a784,_0x1e4565=0x0;
_0x1e4565<_0xe1a784&&(_0x313827||_0x2c5b6b)&&!(this['_traceStep'](_0x20dc65,_0x14467e,_0x348caf,_0x313827,_0x2c5b6b,_0x5617b0,_0x32224a,_0x447afc,_0x7807fe,_0x1e4565),_0x14467e=_0x20dc65['pos']['x'],_0x348caf=_0x20dc65['pos']['y'],_0x20dc65['collision']['x']&&(_0x447afc=_0x313827=0x0),_0x20dc65['collision']['y']&&(_0x7807fe=_0x2c5b6b=0x0),_0x20dc65['collision']['slope']);
_0x1e4565++);

}else this['_traceStep'](_0x20dc65,_0x14467e,_0x348caf,_0x447afc,_0x7807fe,_0x5617b0,_0x32224a,_0x447afc,_0x7807fe,0x0);
return _0x20dc65;

},'_traceStep':function(_0x4ee807,_0x557c3a,_0x1d4957,_0x384c18,_0x5be079,_0x2cc213,_0x59116b,_0x263b75,_0xc5c021,_0x3f081b){
_0x4ee807['pos']['x']+=_0x384c18,_0x4ee807['pos']['y']+=_0x5be079;
var _0x3f800a=0x0;
if(_0x384c18){
var _0x530064=0x0<_0x384c18?_0x2cc213:0x0,_0x37f85c=0x0>_0x384c18?this['tilesize']:0x0,_0x3f800a=Math['max'](Math['floor'](_0x1d4957/this['tilesize']),0x0),_0x2faf9f=Math['min'](Math['ceil']((_0x1d4957+_0x59116b)/this['tilesize']),this['height']);
_0x384c18=Math['floor']((_0x4ee807['pos']['x']+_0x530064)/this['tilesize']);
var _0x2b4f98=Math['floor']((_0x557c3a+_0x530064)/this['tilesize']);
if(0x0<_0x3f081b||_0x384c18==_0x2b4f98||0x0>_0x2b4f98||_0x2b4f98>=this['width'])_0x2b4f98=-0x1;
if(0x0<=_0x384c18&&_0x384c18<this['width']){
for(var _0x450d26=_0x3f800a;
_0x450d26<_0x2faf9f&&!(-0x1!=_0x2b4f98&&(_0x3f800a=this['data'][_0x450d26][_0x2b4f98],0x1<_0x3f800a&&_0x3f800a<=this['lastSlope']&&this['_checkTileDef'](_0x4ee807,_0x3f800a,_0x557c3a,_0x1d4957,_0x263b75,_0xc5c021,_0x2cc213,_0x59116b,_0x2b4f98,_0x450d26)));
_0x450d26++)if(_0x3f800a=this['data'][_0x450d26][_0x384c18],0x1==_0x3f800a||_0x3f800a>this['lastSlope']||0x1<_0x3f800a&&this['_checkTileDef'](_0x4ee807,_0x3f800a,_0x557c3a,_0x1d4957,_0x263b75,_0xc5c021,_0x2cc213,_0x59116b,_0x384c18,_0x450d26)){
if(0x1<_0x3f800a&&_0x3f800a<=this['lastSlope']&&_0x4ee807['collision']['slope'])break;
_0x4ee807['collision']['x']=!0x0,_0x4ee807['tile']['x']=_0x3f800a,_0x557c3a=_0x4ee807['pos']['x']=_0x384c18*this['tilesize']-_0x530064+_0x37f85c,_0x263b75=0x0;
break;

}
}
}if(_0x5be079){
_0x530064=0x0<_0x5be079?_0x59116b:0x0,_0x5be079=0x0>_0x5be079?this['tilesize']:0x0,_0x3f800a=Math['max'](Math['floor'](_0x4ee807['pos']['x']/this['tilesize']),0x0),_0x37f85c=Math['min'](Math['ceil']((_0x4ee807['pos']['x']+_0x2cc213)/this['tilesize']),this['width']),_0x450d26=Math['floor']((_0x4ee807['pos']['y']+_0x530064)/this['tilesize']),_0x2faf9f=Math['floor']((_0x1d4957+_0x530064)/this['tilesize']);
if(0x0<_0x3f081b||_0x450d26==_0x2faf9f||0x0>_0x2faf9f||_0x2faf9f>=this['height'])_0x2faf9f=-0x1;
if(0x0<=_0x450d26&&_0x450d26<this['height']){
for(_0x384c18=_0x3f800a;
_0x384c18<_0x37f85c&&!(-0x1!=_0x2faf9f&&(_0x3f800a=this['data'][_0x2faf9f][_0x384c18],0x1<_0x3f800a&&_0x3f800a<=this['lastSlope']&&this['_checkTileDef'](_0x4ee807,_0x3f800a,_0x557c3a,_0x1d4957,_0x263b75,_0xc5c021,_0x2cc213,_0x59116b,_0x384c18,_0x2faf9f)));
_0x384c18++)if(_0x3f800a=this['data'][_0x450d26][_0x384c18],0x1==_0x3f800a||_0x3f800a>this['lastSlope']||0x1<_0x3f800a&&this['_checkTileDef'](_0x4ee807,_0x3f800a,_0x557c3a,_0x1d4957,_0x263b75,_0xc5c021,_0x2cc213,_0x59116b,_0x384c18,_0x450d26)){
if(0x1<_0x3f800a&&_0x3f800a<=this['lastSlope']&&_0x4ee807['collision']['slope'])break;
_0x4ee807['collision']['y']=!0x0,_0x4ee807['tile']['y']=_0x3f800a,_0x4ee807['pos']['y']=_0x450d26*this['tilesize']-_0x530064+_0x5be079;
break;

}
}
}
},'_checkTileDef':function(_0x43c24c,_0x5263b2,_0x4adee9,_0x48505d,_0x18e3ff,_0x4d3646,_0x4b89f5,_0x290060,_0x3b13d1,_0x14205b){
var _0x2b5db7=this['tiledef'][_0x5263b2];
if(!_0x2b5db7)return!0x1;
_0x5263b2=(_0x2b5db7[0x2]-_0x2b5db7[0x0])*this['tilesize'];
var _0x1d826b=(_0x2b5db7[0x3]-_0x2b5db7[0x1])*this['tilesize'],_0x4f8691=_0x2b5db7[0x4];
_0x4b89f5=_0x4adee9+_0x18e3ff+(0x0>_0x1d826b?_0x4b89f5:0x0)-(_0x3b13d1+_0x2b5db7[0x0])*this['tilesize'],_0x290060=_0x48505d+_0x4d3646+(0x0<_0x5263b2?_0x290060:0x0)-(_0x14205b+_0x2b5db7[0x1])*this['tilesize'];
if(0x0<_0x5263b2*_0x290060-_0x1d826b*_0x4b89f5){
if(0x0>_0x18e3ff*-_0x1d826b+_0x4d3646*_0x5263b2)return _0x4f8691;
_0x3b13d1=Math['sqrt'](_0x5263b2*_0x5263b2+_0x1d826b*_0x1d826b),_0x14205b=_0x1d826b/_0x3b13d1,_0x3b13d1=-_0x5263b2/_0x3b13d1;
var _0x161c55=_0x4b89f5*_0x14205b+_0x290060*_0x3b13d1,_0x2b5db7=_0x14205b*_0x161c55,_0x161c55=_0x3b13d1*_0x161c55;
if(_0x2b5db7*_0x2b5db7+_0x161c55*_0x161c55>=_0x18e3ff*_0x18e3ff+_0x4d3646*_0x4d3646)return _0x4f8691||0.5>_0x5263b2*(_0x290060-_0x4d3646)-_0x1d826b*(_0x4b89f5-_0x18e3ff);
return _0x43c24c['pos']['x']=_0x4adee9+_0x18e3ff-_0x2b5db7,_0x43c24c['pos']['y']=_0x48505d+_0x4d3646-_0x161c55,_0x43c24c['collision']['slope']={
'x':_0x5263b2,'y':_0x1d826b,'nx':_0x14205b,'ny':_0x3b13d1
},!0x0;

}return!0x1;

}
});
var _0x1f0fa2=0x1/0x3,_0x31cab5=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x31cab5,!0x0],0x6:[0x0,_0x31cab5,0x1,_0x1f0fa2,!0x0],0x7:[0x0,_0x1f0fa2,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x31cab5,0x1,0x1,0x0,!0x0],0x2b:[_0x1f0fa2,0x1,_0x31cab5,0x0,!0x0],0x36:[0x0,0x1,_0x1f0fa2,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x1f0fa2,!0x0],0x1c:[0x0,_0x1f0fa2,0x1,_0x31cab5,!0x0],0x1d:[0x0,_0x31cab5,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x1f0fa2,0x1,!0x0],0x2c:[_0x1f0fa2,0x0,_0x31cab5,0x1,!0x0],0x37:[_0x31cab5,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x1f0fa2,0x0,0x0,!0x0],0x11:[0x1,_0x31cab5,0x0,_0x1f0fa2,!0x0],0x12:[0x1,0x1,0x0,_0x31cab5,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x1f0fa2,0x1,0x0,0x0,!0x0],0x29:[_0x31cab5,0x1,_0x1f0fa2,0x0,!0x0],0x34:[0x1,0x1,_0x31cab5,0x0,!0x0],0x26:[0x1,_0x31cab5,0x0,0x1,!0x0],0x27:[0x1,_0x1f0fa2,0x0,_0x31cab5,!0x0],0x28:[0x1,0x0,0x0,_0x1f0fa2,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x31cab5,0x1,!0x0],0x2a:[_0x31cab5,0x0,_0x1f0fa2,0x1,!0x0],0x35:[_0x1f0fa2,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x424bf4,_0x4c7811,_0x33f584,_0x1806c8){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x424bf4+_0x33f584,'y':_0x4c7811+_0x1806c8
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

},'init':function(_0x3b9400,_0x5e2cbd,_0x394794){
this['parent'](_0x3b9400,_0x5e2cbd),this['setTileset'](_0x394794);

},'setTileset':function(_0x141993){
this['tilesetName']=_0x141993 instanceof ig['Image']?_0x141993['path']:_0x141993,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x45c16f,_0x226fe3){
this['scroll']['x']=_0x45c16f/this['distance'],this['scroll']['y']=_0x226fe3/this['distance'];

},'preRenderMapToChunks':function(){
var _0x1f164d=this['width']*this['tilesize']*ig['system']['scale'],_0x3dd2e9=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x1f164d,_0x3dd2e9),this['chunkSize']);
var _0x58badf=Math['ceil'](_0x1f164d/this['chunkSize']),_0x471f03=Math['ceil'](_0x3dd2e9/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x3da534=0x0;
_0x3da534<_0x471f03;
_0x3da534++){
this['preRenderedChunks'][_0x3da534]=[];
for(var _0x3eee4d=0x0;
_0x3eee4d<_0x58badf;
_0x3eee4d++)this['preRenderedChunks'][_0x3da534][_0x3eee4d]=this['preRenderChunk'](_0x3eee4d,_0x3da534,_0x3eee4d==_0x58badf-0x1?_0x1f164d-_0x3eee4d*this['chunkSize']:this['chunkSize'],_0x3da534==_0x471f03-0x1?_0x3dd2e9-_0x3da534*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x197c3a,_0x1f905c,_0xd8596f,_0x49172f){
var _0x205b0f=_0xd8596f/this['tilesize']/ ig['system']['scale']+0x1,_0x46c1e0=_0x49172f/this['tilesize']/ ig['system']['scale']+0x1,_0x53ae70=_0x197c3a*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x39143f=_0x1f905c*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x197c3a=Math['floor'](_0x197c3a*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x1f905c=Math['floor'](_0x1f905c*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x5aa65d=ig['$new']('canvas');
_0x5aa65d['width']=_0xd8596f,_0x5aa65d['height']=_0x49172f,_0x5aa65d['retinaResolutionEnabled']=!0x1,_0x49172f=_0x5aa65d['getContext']('2d'),ig['System']['scaleMode'](_0x5aa65d,_0x49172f),_0xd8596f=ig['system']['context'],ig['system']['context']=_0x49172f;
for(_0x49172f=0x0;
_0x49172f<_0x205b0f;
_0x49172f++)for(var _0x3cbb7d=0x0;
_0x3cbb7d<_0x46c1e0;
_0x3cbb7d++)if(_0x49172f+_0x197c3a<this['width']&&_0x3cbb7d+_0x1f905c<this['height']){
var _0x204db6=this['data'][_0x3cbb7d+_0x1f905c][_0x49172f+_0x197c3a];
_0x204db6&&this['tiles']['drawTile'](_0x49172f*this['tilesize']-_0x53ae70,_0x3cbb7d*this['tilesize']-_0x39143f,_0x204db6-0x1,this['tilesize']);

}return ig['system']['context']=_0xd8596f,_0x5aa65d;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x4aea63=ig['system']['getDrawPos'](this['scroll']['x']),_0x17eb3a=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x43c1bb=this['width']*this['tilesize']*ig['system']['scale'],_0x4aea63=(_0x4aea63%_0x43c1bb+_0x43c1bb)%_0x43c1bb,_0x43c1bb=this['height']*this['tilesize']*ig['system']['scale'],_0x17eb3a=(_0x17eb3a%_0x43c1bb+_0x43c1bb)%_0x43c1bb;
var _0x43c1bb=Math['max'](Math['floor'](_0x4aea63/this['chunkSize']),0x0),_0x449880=Math['max'](Math['floor'](_0x17eb3a/this['chunkSize']),0x0),_0x25c91f=Math['ceil']((_0x4aea63+ig['system']['realWidth'])/this['chunkSize']),_0x4e3ac1=Math['ceil']((_0x17eb3a+ig['system']['realHeight'])/this['chunkSize']),_0x5793bf=this['preRenderedChunks'][0x0]['length'],_0x19a661=this['preRenderedChunks']['length'];
this['repeat']||(_0x25c91f=Math['min'](_0x25c91f,_0x5793bf),_0x4e3ac1=Math['min'](_0x4e3ac1,_0x19a661));
for(var _0x247b5c=0x0;
_0x449880<_0x4e3ac1;
_0x449880++){
for(var _0x59b086=0x0,_0x135c12=_0x43c1bb;
_0x135c12<_0x25c91f;
_0x135c12++){
var _0x29b7fb=this['preRenderedChunks'][_0x449880%_0x19a661][_0x135c12%_0x5793bf],_0x5359ae=-_0x4aea63+_0x135c12*this['chunkSize']-_0x59b086,_0x3978eb=-_0x17eb3a+_0x449880*this['chunkSize']-_0x247b5c;
ig['system']['context']['drawImage'](_0x29b7fb,_0x5359ae,_0x3978eb),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x5359ae,_0x3978eb,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x29b7fb['width']<this['chunkSize']&&_0x5359ae+_0x29b7fb['width']<ig['system']['realWidth']&&(_0x59b086+=this['chunkSize']-_0x29b7fb['width'],_0x25c91f++);

}this['repeat']&&_0x29b7fb['height']<this['chunkSize']&&_0x3978eb+_0x29b7fb['height']<ig['system']['realHeight']&&(_0x247b5c+=this['chunkSize']-_0x29b7fb['height'],_0x4e3ac1++);

}
},'drawTiled':function(){
for(var _0x2cf1ea=0x0,_0x520a79=null,_0xc58f36=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x26727b=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x463a30=this['scroll']['x']%this['tilesize'],_0x1f6c21=this['scroll']['y']%this['tilesize'],_0x5dc31e=-_0x463a30-this['tilesize'],_0x463a30=ig['system']['width']+this['tilesize']-_0x463a30,_0x46adb3=ig['system']['height']+this['tilesize']-_0x1f6c21,_0x240eb6=-0x1,_0x1f6c21=-_0x1f6c21-this['tilesize'];
_0x1f6c21<_0x46adb3;
_0x240eb6++,_0x1f6c21+=this['tilesize']){
var _0x1103fe=_0x240eb6+_0x26727b;
if(_0x1103fe>=this['height']||0x0>_0x1103fe){
if(!this['repeat'])continue;
_0x1103fe=(_0x1103fe%this['height']+this['height'])%this['height'];

}for(var _0x98fc90=-0x1,_0x21163f=_0x5dc31e;
_0x21163f<_0x463a30;
_0x98fc90++,_0x21163f+=this['tilesize']){
_0x2cf1ea=_0x98fc90+_0xc58f36;
if(_0x2cf1ea>=this['width']||0x0>_0x2cf1ea){
if(!this['repeat'])continue;
_0x2cf1ea=(_0x2cf1ea%this['width']+this['width'])%this['width'];

}if(_0x2cf1ea=this['data'][_0x1103fe][_0x2cf1ea])(_0x520a79=this['anims'][_0x2cf1ea-0x1])?_0x520a79['draw'](_0x21163f,_0x1f6c21):this['tiles']['drawTile'](_0x21163f,_0x1f6c21,_0x2cf1ea-0x1,this['tilesize']);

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

},'loadLevel':function(_0x4b346d){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x21849c=0x0;
_0x21849c<_0x4b346d['entities']['length'];
_0x21849c++){
var _0x55b37d=_0x4b346d['entities'][_0x21849c];
this['spawnEntity'](_0x55b37d['type'],_0x55b37d['x'],_0x55b37d['y'],_0x55b37d['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x21849c=0x0;
_0x21849c<_0x4b346d['layer']['length'];
_0x21849c++)if(_0x55b37d=_0x4b346d['layer'][_0x21849c],'collision'==_0x55b37d['name'])this['collisionMap']=new ig['CollisionMap'](_0x55b37d['tilesize'],_0x55b37d['data']);
else{
var _0x8a1485=new ig['BackgroundMap'](_0x55b37d['tilesize'],_0x55b37d['data'],_0x55b37d['tilesetName']);
_0x8a1485['anims']=this['backgroundAnims'][_0x55b37d['tilesetName']]||{

},_0x8a1485['repeat']=_0x55b37d['repeat'],_0x8a1485['distance']=_0x55b37d['distance'],_0x8a1485['foreground']=!!_0x55b37d['foreground'],_0x8a1485['preRender']=!!_0x55b37d['preRender'],_0x8a1485['name']=_0x55b37d['name'],this['backgroundMaps']['push'](_0x8a1485);

}for(_0x21849c=0x0;
_0x21849c<this['entities']['length'];
_0x21849c++)this['entities'][_0x21849c]['ready']();

},'loadLevelDeferred':function(_0x124bc9){
this['_levelToLoad']=_0x124bc9;

},'getMapByName':function(_0x349d4d){
if('collision'==_0x349d4d)return this['collisionMap'];
for(var _0x30d01e=0x0;
_0x30d01e<this['backgroundMaps']['length'];
_0x30d01e++)if(this['backgroundMaps'][_0x30d01e]['name']==_0x349d4d)return this['backgroundMaps'][_0x30d01e];
return null;

},'getEntityByName':function(_0x53bf30){
return this['namedEntities'][_0x53bf30];

},'getEntitiesByType':function(_0x5ee4b6){
_0x5ee4b6='string'===typeof _0x5ee4b6?ig['global'][_0x5ee4b6]:_0x5ee4b6;
for(var _0x362b14=[],_0x7a7052=0x0;
_0x7a7052<this['entities']['length'];
_0x7a7052++){
var _0x5a7436=this['entities'][_0x7a7052];
_0x5a7436 instanceof _0x5ee4b6&&!_0x5a7436['_killed']&&_0x362b14['push'](_0x5a7436);

}return _0x362b14;

},'spawnEntity':function(_0x389bec,_0x198807,_0x27582e,_0x43b2b5){
var _0x4b7d26='string'===typeof _0x389bec?ig['global'][_0x389bec]:_0x389bec;
if(!_0x4b7d26)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x389bec;
return _0x389bec=new _0x4b7d26(_0x198807,_0x27582e,_0x43b2b5||{

}),this['entities']['push'](_0x389bec),_0x389bec['name']&&(this['namedEntities'][_0x389bec['name']]=_0x389bec),_0x389bec;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x10eced){
_0x10eced['name']&&delete this['namedEntities'][_0x10eced['name']],_0x10eced['_killed']=!0x0,_0x10eced['type']=ig['Entity']['TYPE']['NONE'],_0x10eced['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x10eced['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x10eced);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x120567=0x0;
_0x120567<this['_deferredKill']['length'];
_0x120567++)this['_deferredKill'][_0x120567]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x120567]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x18549a in this['backgroundAnims']){
var _0x120567=this['backgroundAnims'][_0x18549a],_0x35d7b2;
for(_0x35d7b2 in _0x120567)_0x120567[_0x35d7b2]['update']();

}
},'updateEntities':function(){
for(var _0x9dbd7=0x0;
_0x9dbd7<this['entities']['length'];
_0x9dbd7++){
var _0x68368=this['entities'][_0x9dbd7];
_0x68368['_killed']||_0x68368['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x259a2c;
for(_0x259a2c=0x0;
_0x259a2c<this['backgroundMaps']['length'];
_0x259a2c++){
var _0x18f32a=this['backgroundMaps'][_0x259a2c];
if(_0x18f32a['foreground'])break;
_0x18f32a['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x18f32a['draw']();

}this['drawEntities']();
for(_0x259a2c;
_0x259a2c<this['backgroundMaps']['length'];
_0x259a2c++)_0x18f32a=this['backgroundMaps'][_0x259a2c],_0x18f32a['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x18f32a['draw']();

},'drawEntities':function(){
for(var _0x57eac2=0x0;
_0x57eac2<this['entities']['length'];
_0x57eac2++)this['entities'][_0x57eac2]['draw']();

},'checkEntities':function(){
for(var _0x25314a={

},_0xa8a2c=0x0;
_0xa8a2c<this['entities']['length'];
_0xa8a2c++){
var _0x591517=this['entities'][_0xa8a2c];
if(!(_0x591517['type']==ig['Entity']['TYPE']['NONE']&&_0x591517['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x591517['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x1e06dd={

},_0xd07582=Math['floor'](_0x591517['pos']['y']/this['cellSize']),_0x416f8a=Math['floor']((_0x591517['pos']['x']+_0x591517['size']['x'])/this['cellSize'])+0x1,_0x5490ed=Math['floor']((_0x591517['pos']['y']+_0x591517['size']['y'])/this['cellSize'])+0x1,_0x183ac8=Math['floor'](_0x591517['pos']['x']/this['cellSize']);
_0x183ac8<_0x416f8a;
_0x183ac8++)for(var _0x25e810=_0xd07582;
_0x25e810<_0x5490ed;
_0x25e810++)if(_0x25314a[_0x183ac8]){
if(_0x25314a[_0x183ac8][_0x25e810]){
for(var _0x2a5daf=_0x25314a[_0x183ac8][_0x25e810],_0x47bbb6=0x0;
_0x47bbb6<_0x2a5daf['length'];
_0x47bbb6++)_0x591517['touches'](_0x2a5daf[_0x47bbb6])&&!_0x1e06dd[_0x2a5daf[_0x47bbb6]['id']]&&(_0x1e06dd[_0x2a5daf[_0x47bbb6]['id']]=!0x0,ig['Entity']['checkPair'](_0x591517,_0x2a5daf[_0x47bbb6]));
_0x2a5daf['push'](_0x591517);

}else _0x25314a[_0x183ac8][_0x25e810]=[_0x591517];

}else _0x25314a[_0x183ac8]={

},_0x25314a[_0x183ac8][_0x25e810]=[_0x591517];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x28f0e1,_0x411be8){
return _0x28f0e1['zIndex']-_0x411be8['zIndex'];

},'POS_X':function(_0x21a5c0,_0x59b618){
return _0x21a5c0['pos']['x']+_0x21a5c0['size']['x']-(_0x59b618['pos']['x']+_0x59b618['size']['x']);

},'POS_Y':function(_0x50273b,_0xaf61c7){
return _0x50273b['pos']['y']+_0x50273b['size']['y']-(_0xaf61c7['pos']['y']+_0xaf61c7['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x2550a2,_0xfa16e2){
_0xfa16e2['imageSmoothingEnabled']=_0xfa16e2['msImageSmoothingEnabled']=_0xfa16e2['mozImageSmoothingEnabled']=_0xfa16e2['oImageSmoothingEnabled']=!0x1,_0x2550a2['style']['imageRendering']='-moz-crisp-edges',_0x2550a2['style']['imageRendering']='-o-crisp-edges',_0x2550a2['style']['imageRendering']='-webkit-optimize-contrast',_0x2550a2['style']['imageRendering']='crisp-edges',_0x2550a2['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x428a89,_0x3a6998){
_0x3a6998['imageSmoothingEnabled']=_0x3a6998['msImageSmoothingEnabled']=_0x3a6998['mozImageSmoothingEnabled']=_0x3a6998['oImageSmoothingEnabled']=!0x0,_0x428a89['style']['imageRendering']='',_0x428a89['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x50a149=!0x1;
try{
_0x50a149=window['self']!==window['top'],!0x1===_0x50a149&&(_0x50a149=0x0<window['frames']['length']);

}catch(_0xb984da){
_0x50a149=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x53404a){
var _0x42699d=_0x53404a['target']['tagName'];
if(!('INPUT'==_0x42699d||'TEXTAREA'==_0x42699d)){
if(_0x42699d='keydown'==_0x53404a['type']?_0x53404a['keyCode']:0x2==_0x53404a['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x50a149&&0x0>_0x42699d&&window['focus'](),('touchstart'==_0x53404a['type']||'mousedown'==_0x53404a['type'])&&this['mousemove'](_0x53404a),_0x42699d=this['bindings'][_0x42699d])this['actions'][_0x42699d]=!0x0,this['locks'][_0x42699d]||(this['presses'][_0x42699d]=!0x0,this['locks'][_0x42699d]=!0x0),_0x53404a['stopPropagation'](),_0x53404a['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x6d8832){
var _0x4e1cbc=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x3d01e2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3d01e2=ig['system']['canvas']['getBoundingClientRect']()),_0x6d8832=_0x6d8832['touches']?_0x6d8832['touches'][0x0]:_0x6d8832,this['mouse']['x']=(_0x6d8832['clientX']-_0x3d01e2['left'])/_0x4e1cbc,this['mouse']['y']=(_0x6d8832['clientY']-_0x3d01e2['top'])/_0x4e1cbc;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5a1c08){

}
},'keyup':function(_0x272d9f){
var _0x52e22f=_0x272d9f['target']['tagName'];
if(!('INPUT'==_0x52e22f||'TEXTAREA'==_0x52e22f)){
if(_0x52e22f=this['bindings']['keyup'==_0x272d9f['type']?_0x272d9f['keyCode']:0x2==_0x272d9f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x52e22f]=!0x0,_0x272d9f['stopPropagation'](),_0x272d9f['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x310e09){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x557c23,_0x1a2ab7,_0x5de1a8,_0x4597ce){
if(this['JQUERYAVAILABLE'])_0x557c23['on'](_0x1a2ab7,_0x5de1a8);
else _0x557c23['addEventListener'](_0x1a2ab7,_0x5de1a8,_0x4597ce);

},'create':function(_0x4e4de6){
return this['JQUERYAVAILABLE']?$('<'+_0x4e4de6+'>'):ig['$new'](_0x4e4de6);

},'getElementByClass':function(_0x370ddb){
return this['JQUERYAVAILABLE']?$('.'+_0x370ddb):document['getElementsByClassName'](_0x370ddb);

},'getElementById':function(_0x21ee45){
return this['JQUERYAVAILABLE']?0x0<$(_0x21ee45)['length']?$(_0x21ee45):null:ig['$'](_0x21ee45);

},'appendChild':function(_0x2056e3,_0x5bd579){
this['JQUERYAVAILABLE']?_0x2056e3['append'](_0x5bd579):_0x2056e3['appendChild'](_0x5bd579);

},'appendToBody':function(_0xdd8923){
this['JQUERYAVAILABLE']?$('body')['append'](_0xdd8923):document['body']['appendChild'](_0xdd8923);

},'resize':function(_0x553b34,_0x5e313a,_0x17df4d){
if(this['JQUERYAVAILABLE'])_0x553b34['width'](_0x5e313a['toFixed'](0x2)),_0x553b34['height'](_0x17df4d['toFixed'](0x2));
else{
var _0x5009d9=_0x553b34['style']['visibility'];
_0x5e313a='width:'+_0x5e313a['toFixed'](0x2)+'px;
\x20height:'+_0x17df4d['toFixed'](0x2)+'px;
',this['attr'](_0x553b34,'style',_0x5e313a),_0x553b34['style']['visibility']=_0x5009d9;

}
},'resizeOffsetLeft':function(_0x4278e1,_0xba0bc,_0x1496a9,_0x2feca4){
if(this['JQUERYAVAILABLE'])_0x4278e1['width'](_0xba0bc['toFixed'](0x2)),_0x4278e1['height'](_0x1496a9['toFixed'](0x2)),_0x4278e1['css']('left',_0x2feca4);
else{
var _0x579831=_0x4278e1['style']['visibility'];
_0xba0bc='width:'+_0xba0bc['toFixed'](0x2)+'px;
\x20height:'+_0x1496a9['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2feca4['toFixed'](0x2)+'px;
',this['attr'](_0x4278e1,'style',_0xba0bc),_0x4278e1['style']['visibility']=_0x579831;

}
},'resizeOffset':function(_0x17a55b,_0x33fe30,_0x1615e2,_0x53471f,_0x24b5c0){
if(this['JQUERYAVAILABLE'])_0x17a55b['width'](_0x33fe30['toFixed'](0x2)),_0x17a55b['height'](_0x1615e2['toFixed'](0x2)),_0x17a55b['css']('left',_0x53471f),_0x17a55b['css']('top',_0x24b5c0);
else{
var _0x2b5df9=_0x17a55b['style']['visibility'];
_0x33fe30='width:'+_0x33fe30['toFixed'](0x2)+'px;
\x20height:'+_0x1615e2['toFixed'](0x2)+'px;
\x20left:\x20'+_0x53471f['toFixed'](0x2)+'px;
\x20top:\x20'+_0x24b5c0['toFixed'](0x2)+'px;
',this['attr'](_0x17a55b,'style',_0x33fe30),_0x17a55b['style']['visibility']=_0x2b5df9;

}
},'css':function(_0x49616d,_0x1089e2){
if(this['JQUERYAVAILABLE'])_0x49616d['css'](_0x1089e2);
else{
var _0xeabad4='',_0x4ff2a9;
for(_0x4ff2a9 in _0x1089e2)_0xeabad4+=_0x4ff2a9+':'+_0x1089e2[_0x4ff2a9]+';
';
this['attr'](_0x49616d,'style',_0xeabad4);

}
},'getOffsets':function(_0x486dc4){
return this['JQUERYAVAILABLE']?(_0x486dc4=_0x486dc4['offset'](),{
'left':_0x486dc4['left'],'top':_0x486dc4['top']
}):{
'left':_0x486dc4['offsetLeft'],'top':_0x486dc4['offsetTop']
};

},'attr':function(_0x43d208,_0x5d7239,_0x214438){
if('undefined'===typeof _0x214438)return this['JQUERYAVAILABLE']?_0x43d208['attr'](_0x5d7239):_0x43d208['getAttribute'](_0x5d7239);
this['JQUERYAVAILABLE']?_0x43d208['attr'](_0x5d7239,_0x214438):_0x43d208['setAttribute'](_0x5d7239,_0x214438);

},'show':function(_0x40f8c4){
this['JQUERYAVAILABLE']?(_0x40f8c4['show'](),_0x40f8c4['css']('visibility','visible')):_0x40f8c4&&(_0x40f8c4['style']?_0x40f8c4['style']['visibility']='visible':_0x40f8c4[0x0]&&(_0x40f8c4[0x0]['style']['visibility']='visible'));

},'hide':function(_0x5ea586){
this['JQUERYAVAILABLE']?(_0x5ea586['hide'](),_0x5ea586['css']('visibility','hidden')):_0x5ea586&&(_0x5ea586['style']?_0x5ea586['style']['visibility']='hidden':_0x5ea586[0x0]&&(_0x5ea586[0x0]['style']['visibility']='hidden'));

},'getQueryVariable':function(_0x574b71){
for(var _0x3f6555=window['location']['search']['substring'](0x1)['split']('&'),_0x4a565=0x0;
_0x4a565<_0x3f6555['length'];
_0x4a565++){
var _0x418a6a=_0x3f6555[_0x4a565]['split']('=');
if(decodeURIComponent(_0x418a6a[0x0])==_0x574b71)return decodeURIComponent(_0x418a6a[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x2a8fa7=this['getQueryVariable']('device');
if(_0x2a8fa7)switch(_0x2a8fa7){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x2c17e2=this['getQueryVariable']('force-rotate');
if(_0x2c17e2)switch(_0x2c17e2){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x5f0d6e,_0x2cc5f9){
this['x']=_0x5f0d6e||0x0,this['y']=_0x2cc5f9||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0xaa097c){
return typeof _0xaa097c===this['valType']&&(this['y']=_0xaa097c),this['y'];

},'col':function(_0x1b7c41){
return typeof _0x1b7c41===this['valType']&&(this['x']=_0x1b7c41),this['x'];

},'add':function(_0x42fbcd){
return _0x42fbcd instanceof Vector2?(this['x']+=_0x42fbcd['x'],this['y']+=_0x42fbcd['y']):(this['x']+=_0x42fbcd,this['y']+=_0x42fbcd),this;

},'sub':function(_0x179a3e){
return _0x179a3e instanceof Vector2?(this['x']-=_0x179a3e['x'],this['y']-=_0x179a3e['y']):(this['x']-=_0x179a3e,this['y']-=_0x179a3e),this;

},'mul':function(_0x390404){
return _0x390404 instanceof Vector2?(this['x']*=_0x390404['x'],this['y']*=_0x390404['y']):(this['x']*=_0x390404,this['y']*=_0x390404),this;

},'div':function(_0x3fb738){
return _0x3fb738 instanceof Vector2?(0x0!=_0x3fb738['x']&&(this['x']/=_0x3fb738['x']),0x0!=_0x3fb738['y']&&(this['y']/=_0x3fb738['y'])):0x0!=_0x3fb738&&(this['x']/=_0x3fb738,this['y']/=_0x3fb738),this;

},'equals':function(_0x3c0634){
return this['x']==_0x3c0634['x']&&this['y']==_0x3c0634['y'];

},'dot':function(_0x506b7c){
return this['x']*_0x506b7c['x']+this['y']*_0x506b7c['y'];

},'cross':function(_0x1a19cc){
return this['x']*_0x1a19cc['y']-this['y']*_0x1a19cc['x'];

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

},'angleTo':function(_0x5ec2d){
return Math['acos'](this['dot'](_0x5ec2d)/(this['length']()*_0x5ec2d['length']()));

},'toArray':function(_0x3596e2){
return[this['x'],this['y']]['slice'](0x0,_0x3596e2||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0xfef725,_0x499dd9){
return this['x']=_0xfef725,this['y']=_0x499dd9,this;

},'unit':function(){
var _0x172e66=this['length']();
if(0x0<_0x172e66)return new Vector2(this['x']/_0x172e66,this['y']/_0x172e66);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x1f4774=this['x'];
return this['x']=-this['y'],this['y']=_0x1f4774,this;

},'turnLeft':function(){
var _0x2a4d19=this['x'];
return this['x']=this['y'],this['y']=-_0x2a4d19,this;

},'rotate':function(_0x2b11a9){
var _0x349332=this['clone']();
return this['x']=_0x349332['x']*Math['cos'](_0x2b11a9)-_0x349332['y']*Math['sin'](_0x2b11a9),this['y']=_0x349332['x']*Math['sin'](_0x2b11a9)+_0x349332['y']*Math['cos'](_0x2b11a9),this;

}
},Vector2['negative']=function(_0x2fdc46){
return new Vector2(-_0x2fdc46['x'],-_0x2fdc46['y']);

},Vector2['add']=function(_0xb555f2,_0x3d2291){
return _0x3d2291 instanceof Vector2?new Vector2(_0xb555f2['x']+_0x3d2291['x'],_0xb555f2['y']+_0x3d2291['y']):new Vector2(_0xb555f2['x']+v,_0xb555f2['y']+v);

},Vector2['subtract']=function(_0x559a4f,_0x460e41){
return _0x460e41 instanceof Vector2?new Vector2(_0x559a4f['x']-_0x460e41['x'],_0x559a4f['y']-_0x460e41['y']):new Vector2(_0x559a4f['x']-v,_0x559a4f['y']-v);

},Vector2['multiply']=function(_0x5d8078,_0x379d67){
return _0x379d67 instanceof Vector2?new Vector2(_0x5d8078['x']*_0x379d67['x'],_0x5d8078['y']*_0x379d67['y']):new Vector2(_0x5d8078['x']*v,_0x5d8078['y']*v);

},Vector2['divide']=function(_0x17fa9,_0x30185f){
return _0x30185f instanceof Vector2?new Vector2(_0x17fa9['x']/_0x30185f['x'],_0x17fa9['y']/_0x30185f['y']):new Vector2(_0x17fa9['x']/v,_0x17fa9['y']/v);

},Vector2['equals']=function(_0x4f7a78,_0xc8c013){
return _0x4f7a78['x']==_0xc8c013['x']&&_0x4f7a78['y']==_0xc8c013['y'];

},Vector2['dot']=function(_0x203174,_0x514711){
return _0x203174['x']*_0x514711['x']+_0x203174['y']*_0x514711['y'];

},Vector2['cross']=function(_0x3dff78,_0x37a6a6){
return _0x3dff78['x']*_0x37a6a6['y']-_0x3dff78['y']*_0x37a6a6['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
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
},'init':function(_0x1b8b3b){
this['domHandler']=_0x1b8b3b;
if('undefined'===typeof _0x1b8b3b)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x1511d2=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x1511d2['x'],this['mobile']['actualSize']['y']/_0x1511d2['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x368a3c=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x368a3c>this['maxScalingOnMobile']&&(_0x368a3c=this['maxScalingOnMobile']),_0x368a3c<this['maxScalingOnMobile']&&(_0x368a3c=this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x1511d2['x']*_0x368a3c,this['mobile']['actualSize']['y']=_0x1511d2['y']*_0x368a3c,this['scaleRatioMultiplier']['x']=_0x368a3c,this['scaleRatioMultiplier']['y']=_0x368a3c;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x1511d2=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x1511d2['x'],this['desktop']['actualSize']['y']/_0x1511d2['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x368a3c=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x368a3c>this['maxScalingOnDesktop']&&(_0x368a3c=this['maxScalingOnDesktop']),_0x368a3c<this['minScalingOnDesktop']&&(_0x368a3c=this['minScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x1511d2['x']*_0x368a3c,this['desktop']['actualSize']['y']=_0x1511d2['y']*_0x368a3c,this['scaleRatioMultiplier']['x']=_0x368a3c,this['scaleRatioMultiplier']['y']=_0x368a3c);

},'resizeLayers':function(){
for(var _0x12a608=0x0;
_0x12a608<this['coreDivsToResize']['length'];
_0x12a608++){
var _0x471e8a=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x12a608]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x226ac3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x536ccf=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x226ac3&&(_0x226ac3=0x0),0x0>_0x536ccf&&(_0x536ccf=0x0),ig['domHandler']['resizeOffset'](_0x471e8a,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x226ac3,_0x536ccf);
var _0x4506ba=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x471e8a,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x4506ba=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x226ac3=Math['min'](_0x4506ba['x'],_0x4506ba['y']),_0x4506ba=this['mobile']['actualResolution']['y']*_0x226ac3,_0x12beda=this['mobile']['actualResolution']['x']*_0x226ac3,_0x226ac3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x4506ba/0x2),_0x536ccf=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x12beda/0x2);
0x0>_0x226ac3&&(_0x226ac3=0x0),0x0>_0x536ccf&&(_0x536ccf=0x0),ig['domHandler']['resizeOffset'](_0x471e8a,Math['floor'](_0x4506ba),Math['floor'](_0x12beda),_0x226ac3,_0x536ccf);

}
}
}else ig['domHandler']['resize'](_0x471e8a,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x471e8a,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x226ac3=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x536ccf=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x226ac3&&(_0x226ac3=0x0),0x0>_0x536ccf&&(_0x536ccf=0x0),ig['domHandler']['resizeOffset'](_0x471e8a,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x226ac3,_0x536ccf));

}for(var _0x5e7f7e in this['adsToResize'])_0x12a608=ig['domHandler']['getElementById']('#'+_0x5e7f7e),_0x471e8a=ig['domHandler']['getElementById']('#'+_0x5e7f7e+'-Box'),_0x4506ba=(window['innerWidth']-this['adsToResize'][_0x5e7f7e]['box-width'])/0x2+'px',_0x226ac3=(window['innerHeight']-this['adsToResize'][_0x5e7f7e]['box-height'])/0x2+'px',_0x12a608&&ig['domHandler']['css'](_0x12a608,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x471e8a&&ig['domHandler']['css'](_0x471e8a,{
'left':_0x4506ba,'top':_0x226ac3
});
for(_0x5e7f7e in this['dynamicClickableEntityDivs']){
_0x12a608=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x471e8a=ig['domHandler']['getElementById']('#'+_0x5e7f7e);
if(ig['ua']['mobile'])var _0xac801a=this['dynamicClickableEntityDivs'][_0x5e7f7e]['entity_pos_x'],_0x12beda=this['dynamicClickableEntityDivs'][_0x5e7f7e]['entity_pos_y'],_0x226ac3=this['dynamicClickableEntityDivs'][_0x5e7f7e]['width'],_0x4506ba=this['dynamicClickableEntityDivs'][_0x5e7f7e]['height'],_0x536ccf=Math['floor'](_0xac801a*this['scaleRatioMultiplier']['x'])+'px',_0x12beda=Math['floor'](_0x12beda*this['scaleRatioMultiplier']['y'])+'px',_0x226ac3=Math['floor'](_0x226ac3*this['scaleRatioMultiplier']['x'])+'px',_0x4506ba=Math['floor'](_0x4506ba*this['scaleRatioMultiplier']['y'])+'px';
else var _0x4506ba=ig['domHandler']['getElementById']('#canvas'),_0x4506ba=ig['domHandler']['getOffsets'](_0x4506ba),_0x536ccf=_0x4506ba['left'],_0x5c0950=_0x4506ba['top'],_0xac801a=this['dynamicClickableEntityDivs'][_0x5e7f7e]['entity_pos_x'],_0x12beda=this['dynamicClickableEntityDivs'][_0x5e7f7e]['entity_pos_y'],_0x226ac3=this['dynamicClickableEntityDivs'][_0x5e7f7e]['width'],_0x4506ba=this['dynamicClickableEntityDivs'][_0x5e7f7e]['height'],_0x536ccf=Math['floor'](_0x536ccf+_0xac801a*_0x12a608)+'px',_0x12beda=Math['floor'](_0x5c0950+_0x12beda*_0x12a608)+'px',_0x226ac3=Math['floor'](_0x226ac3*_0x12a608)+'px',_0x4506ba=Math['floor'](_0x4506ba*_0x12a608)+'px';
ig['domHandler']['css'](_0x471e8a,{
'float':'left','position':'absolute','left':_0x536ccf,'top':_0x12beda,'width':_0x226ac3,'height':_0x4506ba,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x5e7f7e]['font-size']&&ig['domHandler']['css'](_0x471e8a,{
'font-size':this['dynamicClickableEntityDivs'][_0x5e7f7e]['font-size']*_0x12a608+'px'
});

}
},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x6b3b8e=!0x1,_0x6b3b8e=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x4c133d=this['domHandler']['getElementById']('#orientate'),_0x5f265e=this['domHandler']['getElementById']('#game');
_0x6b3b8e?(this['domHandler']['show'](_0x4c133d),this['domHandler']['hide'](_0x5f265e),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x5f265e),this['domHandler']['hide'](_0x4c133d),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x4c759e in this['adsToResize']){
var _0x15bdb3=ig['domHandler']['getElementById']('#'+_0x4c759e),_0x4d5f92=ig['domHandler']['getElementById']('#'+_0x4c759e+'-Box'),_0x32b08b=(window['innerWidth']-this['adsToResize'][_0x4c759e]['box-width'])/0x2+'px',_0x330d68=(window['innerHeight']-this['adsToResize'][_0x4c759e]['box-height'])/0x2+'px';
_0x15bdb3&&ig['domHandler']['css'](_0x15bdb3,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4d5f92&&ig['domHandler']['css'](_0x4d5f92,{
'left':_0x32b08b,'top':_0x330d68
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x85b0){
return _0x85b0['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x8342bf){
return _0x8342bf['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x243ceb){
return _0x243ceb['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x80bbc7){
window['scrollTo'](0x0,0x1),_0x80bbc7['preventDefault']();

};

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
},'run':function(_0x57ea9f,_0x3d6b73){
if(this['apiAvailable'][_0x57ea9f])this['apiAvailable'][_0x57ea9f](_0x3d6b73);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4ba951){
this['debug']&&console['log']('play\x20sound\x20',_0x4ba951);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x4ac22c){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x4ac22c?this['stayMuteFlag']=!0x0:_0x4ac22c&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x22f444){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x22f444?this['stayMuteFlag']=!0x1:_0x22f444&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x473e05,_0x42d9ff){
this['parent'](_0x473e05,_0x42d9ff);
for(var _0x286dca in _0x473e05)this['soundList'][_0x286dca]=_0x286dca,ig['music']['add'](_0x473e05[_0x286dca]['path']+'.*',_0x286dca);
_0x42d9ff&&_0x42d9ff['loop']&&(ig['music']['loop']=_0x42d9ff['loop']);

},'play':function(_0x45f40b){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x45f40b?ig['music']['play'](_0x45f40b):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x30bc7b){
console['log']('impactmusic:',_0x30bc7b),ig['music']['volume']=0x0>_0x30bc7b?0x0:isNaN(_0x30bc7b)?0x1:0x1<_0x30bc7b?0x1:_0x30bc7b;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3d93c2){
this['parent'](_0x3d93c2),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x1ba63e){
this['parent'](_0x1ba63e),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x166959,_0x546a1c){
this['parent'](_0x166959,_0x546a1c);
for(var _0x33e34d in _0x166959){
var _0x14f195=new ig['Sound'](_0x166959[_0x33e34d]['path']+'.*');
this['soundList'][_0x33e34d]=_0x14f195;

}
},'play':function(_0x214dd1){
this['stayMuteFlag']||('object'===typeof _0x214dd1?(console['log'](_0x214dd1+'\x20exists'),_0x214dd1['play']()):'string'===typeof _0x214dd1&&this['soundList'][_0x214dd1]['play']());

},'stop':function(_0x427bc8){
this['parent'](_0x427bc8),_0x427bc8['stop']();

},'volume':function(_0x39a89d){
ig['soundManager']['volume']=0x0>_0x39a89d?0x0:isNaN(_0x39a89d)?0x1:0x1<_0x39a89d?0x1:_0x39a89d;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x57981f){
this['parent'](_0x57981f),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x3f41b0){
this['parent'](_0x3f41b0),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0xe393a3,_0x15af5a){
this['parent'](_0xe393a3,_0x15af5a);
for(var _0x94eae6 in _0xe393a3){
var _0xeba333=_0xe393a3[_0x94eae6]['path'],_0xeba333=new Howl({
'src':[_0xeba333+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xeba333+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x94eae6]=_0xeba333;

}
},'play':function(_0x67c405){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x67c405?_0x67c405['play']():'string'===typeof _0x67c405&&this['soundList'][_0x67c405]['play']());

},'stop':function(_0x5f074e){
this['parent'](_0x5f074e),'object'===typeof _0x5f074e?_0x5f074e['stop']():'string'===typeof _0x5f074e&&this['soundList'][_0x5f074e]['stop']();

},'volume':function(_0x578a14){
for(var _0x2a26cd in this['soundList']){
if(0x0>_0x578a14){
this['soundList'][_0x2a26cd]['volume'](0x0);
break;

}isNaN(_0x578a14)?this['soundList'][_0x2a26cd]['volume'](0x1):0x1<_0x578a14?this['soundList'][_0x2a26cd]['volume'](0x1):this['soundList'][_0x2a26cd]['volume'](_0x578a14);

}
},'getVolume':function(){
for(var _0x105c68 in this['soundList'])return this['soundList'][_0x105c68]['volume']();

},'mute':function(_0x121759){
this['parent'](_0x121759),Howler['mute'](!0x0);

},'unmute':function(_0x4ec0c6){
this['parent'](_0x4ec0c6),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0xffa6f3,_0x38705b){
this['parent'](_0xffa6f3,_0x38705b);
for(var _0xa6c250 in _0xffa6f3){
var _0x2732af=_0xffa6f3[_0xa6c250]['path'],_0x2732af=new Howl({
'src':[_0x2732af+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2732af+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0xa6c250]=_0x2732af;

}
},'play':function(_0x168108){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x168108)this['bgmPlaying']=!0x0,_0x168108['play']();
else{
if('string'===typeof _0x168108)this['bgmPlaying']=!0x0,this['soundList'][_0x168108]['play']();
else for(var _0x3aa190 in this['soundList']){
this['soundList'][_0x3aa190]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x494b06){
this['parent'](_0x494b06);
if(this['bgmPlaying']){
for(var _0x3d3f3e in this['soundList'])this['soundList'][_0x3d3f3e]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x2ec749){
console['log']('howler',_0x2ec749);
for(var _0x501a74 in this['soundList']){
if(0x0>_0x2ec749){
this['soundList'][_0x501a74]['volume'](0x0);
break;

}isNaN(_0x2ec749)?this['soundList'][_0x501a74]['volume'](0x1):0x1<_0x2ec749?this['soundList'][_0x501a74]['volume'](0x1):this['soundList'][_0x501a74]['volume'](_0x2ec749);

}
},'getVolume':function(){
for(var _0x36bab1 in this['soundList'])return this['soundList'][_0x36bab1]['volume']();

},'mute':function(_0x207c43){
this['parent'](_0x207c43),Howler['mute'](!0x0);

},'unmute':function(_0x24920c){
this['parent'](_0x24920c),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x5286d6,_0x578759){
this['parent'](_0x5286d6,_0x578759);
for(var _0xaa1c9f in _0x5286d6){
this['soundList'][_0xaa1c9f]=_0xaa1c9f;
var _0x365eec=_0x5286d6[_0xaa1c9f]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x365eec+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x365eec+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x5286d6[_0xaa1c9f]['startMp3'],'end':_0x5286d6[_0xaa1c9f]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1dd46f){
console['log']('jukebox:',_0x1dd46f),0x0>=_0x1dd46f?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1dd46f)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1dd46f?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1dd46f);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x6c8c4c){
this['parent'](_0x6c8c4c),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x194e26){
this['parent'](_0x194e26),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x5e6adc){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x48707d){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x3a0c83){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5e6adc));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x5e6adc,this['initWebAudio'](_0x5e6adc));

},'initWebAudio':function(_0x58f24b){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0xe9a470='start',_0x4a42f0='stop',_0x2e6f08=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2e6f08['start']&&(_0xe9a470='noteOn'),this['webaudio']['compatibility']['start']=_0xe9a470,'function'!==typeof _0x2e6f08['stop']&&(_0x4a42f0='noteOff'),this['webaudio']['compatibility']['stop']=_0x4a42f0;
for(var _0x2339cc in _0x58f24b){
this['soundList'][_0x2339cc]=_0x2339cc;
var _0x4a42f0=_0x58f24b[_0x2339cc]['path'],_0xe9a470=_0x4a42f0+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x533abe=_0x4a42f0+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x533abe=_0xe9a470):(_0x4a42f0=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4a42f0['indexOf']('safari')&&-0x1>=_0x4a42f0['indexOf']('chrome')&&(_0x533abe=_0xe9a470),_0x4a42f0['indexOf']('win64')&&(_0x533abe=_0xe9a470));
var _0x6ebf83=new XMLHttpRequest();
_0x6ebf83['open']('GET',_0x533abe,!0x0),_0x6ebf83['responseType']='arraybuffer',_0x6ebf83['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x6ebf83['response'],function(_0x1fef92){
this['webaudio']['buffer']=_0x1fef92,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x533abe+'\x22.');

});

}['bind'](this),_0x6ebf83['send']();
if(0x4==_0x6ebf83['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x279412){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x58f24b));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x42de9f=function(){
var _0x4d3b2c=webaudio['context'],_0x360666=_0x4d3b2c['createBuffer'](0x1,0x1,0x5622),_0x4a49d7=_0x4d3b2c['createBufferSource']();
_0x4a49d7['buffer']=_0x360666,_0x4a49d7['connect'](_0x4d3b2c['destination']),'undefined'===typeof _0x4a49d7['start']?_0x4a49d7['noteOn'](0x0):_0x4a49d7['start'](0x0),setTimeout(function(){
(_0x4a49d7['playbackState']===_0x4a49d7['PLAYING_STATE']||_0x4a49d7['playbackState']===_0x4a49d7['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x42de9f,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x42de9f,!0x1);

}
},'initHTML5Audio':function(_0xa50ff6){
if(this['useHTML5Audio']&&this['audio']){
var _0x5b33cf=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x5b33cf['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x5b33cf['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x5b33cf['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x5b33cf['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x5b33cf['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x5b33cf['canPlayType']('audio/x-m4a;
')||_0x5b33cf['canPlayType']('audio/m4a;
')||_0x5b33cf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x5b33cf['canPlayType']('audio/x-mp4;
')||_0x5b33cf['canPlayType']('audio/mp4;
')||_0x5b33cf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x5b33cf['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x3cba63 in _0xa50ff6){
this['soundList'][_0x3cba63]=_0x3cba63;
var _0x492bdb=_0xa50ff6[_0x3cba63]['path'],_0x5b33cf=_0x492bdb+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x492bdb=_0x492bdb+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x182348=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x182348=_0x5b33cf:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x182348=_0x492bdb);
if(_0x182348){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x182348=_0x492bdb):(_0xa50ff6=navigator['userAgent']['toLowerCase'](),-0x1!=_0xa50ff6['indexOf']('safari')&&-0x1>=_0xa50ff6['indexOf']('chrome')&&(_0x182348=_0x492bdb)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x182348,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x182348,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x540cb3=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x540cb3,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x540cb3,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x406746,_0x3fcc66){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x3fcc66&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x55b018='start',_0x128f2d='stop',_0x4c863a=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4c863a['start']&&(_0x55b018='noteOn'),this['webaudio']['compatibility']['start']=_0x55b018,'function'!==typeof _0x4c863a['stop']&&(_0x128f2d='noteOff'),this['webaudio']['compatibility']['stop']=_0x128f2d,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x28d29d){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x406746||isNaN(_0x406746))_0x406746=0x0,this['pausedTime']&&(_0x406746=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x406746,this['webaudio']['buffer']['duration']-_0x406746),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x406746));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x406746);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x21d204=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x406746)&&(_0x406746=0x0,this['pausedTime']&&(_0x406746=this['pausedTime'])),_0x55b018=this['_duration']-_0x406746,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0xee595b=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0xee595b;

}this['play']();

}['bind'](this),0x3e8*_0x55b018+this['playDelay']),0x4===_0x21d204['readyState']||!_0x21d204['readyState']&&navigator['isCocoonJS'])_0x21d204['readyState']=0x4,_0x21d204['currentTime']=_0x406746,_0x21d204['muted']=this['muteFlag']||_0x21d204['muted'],_0x21d204['volume']=this['_volume'],setTimeout(function(){
_0x21d204['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x4fb5a6=function(){
typeof('function'==this['play'])&&(this['play'](),_0x21d204['removeEventListener']('canplaythrough',_0x4fb5a6,!0x1));

}['bind'](this);
_0x21d204['addEventListener']('canplaythrough',_0x4fb5a6,!0x1);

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
var _0x2409eb=this['audio'];
0x4==_0x2409eb['readyState']&&(this['pausedTime']=_0x2409eb['currentTime'],_0x2409eb['currentTime']=0x0,_0x2409eb['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x33eaef){
if(isNaN(_0x33eaef)||null==_0x33eaef)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x33eaef,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x24e58a){
this['parent'](_0x24e58a),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x2852ee){
this['parent'](_0x2852ee),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'click':{
'path':'media/audio/game/click'
},'lost':{
'path':'media/audio/game/lost'
},'win':{
'path':'media/audio/game/win'
},'right':{
'path':'media/audio/game/right'
},'wrong':{
'path':'media/audio/game/wrong'
},'slide':{
'path':'media/audio/game/slide'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':0x10,'startMp3':0x0,'endMp3':0x10
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler'),this['initWindowHandler'](),ig['ua']['mobile']?(this['initPowerButtonFix'](),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))),this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']);

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']()),ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume'](),this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x29efc3){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x29efc3);

},'muteBGM':function(_0x12a97b){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x12a97b);

},'unmuteSFX':function(_0x1c40f2){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1c40f2);

},'unmuteBGM':function(_0x44cad7){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x44cad7);

},'muteAll':function(_0x192352){
this['muteSFX'](_0x192352),this['muteBGM'](_0x192352);

},'unmuteAll':function(_0x4bdea0){
this['unlockWebAudio'](),this['unmuteSFX'](_0x4bdea0),this['unmuteBGM'](_0x4bdea0);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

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
var _0x15f4ef=this['getHiddenProp']();
_0x15f4ef&&(_0x15f4ef=_0x15f4ef['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0x15f4ef,this['visChange'])),window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1),window['addEventListener']('pageshow',function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x5bda16=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x5288e2=0x0;
_0x5288e2<_0x5bda16['length'];
_0x5288e2++)if(_0x5bda16[_0x5288e2]+'Hidden'in document)return _0x5bda16[_0x5288e2]+'Hidden';
return null;

},'isHidden':function(){
var _0x46fa4b=this['getHiddenProp']();
return!_0x46fa4b?!0x1:document[_0x46fa4b];

},'visChange':function(){
ig['soundHandler']['isHidden']()?ig['soundHandler']&&ig['soundHandler']['forceMuteAll']():ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x30eade;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x2c9ca1=this['bgmPlayer']['jukeboxPlayer'];
if(_0x2c9ca1){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x30eade=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x28129f=0.1;
ig['ua']['mobile']&&(_0x28129f=0.115,ig['ua']['android']&&(_0x28129f=0.45,_0x30eade&&(_0x28129f=0.3))),_0x2c9ca1['settings']['spritemap']['music']&&(_0x30eade=_0x2c9ca1['settings']['spritemap']['music']['end']-_0x28129f,_0x2c9ca1['getCurrentTime']()>=_0x30eade&&(_0x30eade=_0x2c9ca1['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x2c9ca1['play'](_0x30eade,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x28129f)):_0x2c9ca1['setCurrentTime'](_0x30eade)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x30eade=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x28129f=0.1,ig['ua']['mobile']&&(_0x28129f=0.115,ig['ua']['android']&&(_0x28129f=0.45,_0x30eade&&(_0x28129f=0.3))),_0x2c9ca1=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x2c9ca1=0.05),ig['music']['currentTrack']&&(_0x30eade=ig['music']['currentTrack']['duration']-_0x28129f,ig['music']['currentTrack']['currentTime']>=_0x30eade&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x2c9ca1,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x28129f)):ig['music']['currentTrack']['currentTime']=_0x2c9ca1)));

}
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

},'isSet':function(_0x530105){
return null!==this['get'](_0x530105);

},'initUnset':function(_0x10d5ed,_0x1c3844){
null===this['get'](_0x10d5ed)&&this['set'](_0x10d5ed,_0x1c3844);

},'get':function(_0x1b52fa){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1b52fa));

}catch(_0x5aaad8){
return window['localStorage']['getItem'](_0x1b52fa);

}
},'getInt':function(_0x32b0a6){
return~~this['get'](_0x32b0a6);

},'getFloat':function(_0x2247c4){
return parseFloat(this['get'](_0x2247c4));

},'getBool':function(_0x269bbd){
return!!this['get'](_0x269bbd);

},'key':function(_0x402c71){
return this['isCapable']()?window['localStorage']['key'](_0x402c71):null;

},'set':function(_0x1a314b,_0x2d5284){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1a314b,JSON['stringify'](_0x2d5284));

}catch(_0x422440){
console['log'](_0x422440);

}
},'setHighest':function(_0x31ad4c,_0x4bf2b3){
_0x4bf2b3>this['getFloat'](_0x31ad4c)&&this['set'](_0x31ad4c,_0x4bf2b3);

},'remove':function(_0xf692f8){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xf692f8);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.mouse')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x4b7b7c in this['bindings']){
this[_0x4b7b7c]=_0x4b7b7c;
for(var _0x218275=0x0;
_0x218275<this['bindings'][_0x4b7b7c]['length'];
_0x218275++)ig['input']['bind'](this['bindings'][_0x4b7b7c][_0x218275],_0x4b7b7c);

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
for(var _0x2b9c8d in this['bindings']){
this[_0x2b9c8d]=_0x2b9c8d;
for(var _0x56f10c=0x0;
_0x56f10c<this['bindings'][_0x2b9c8d]['length'];
_0x56f10c++)ig['input']['bind'](this['bindings'][_0x2b9c8d][_0x56f10c],_0x2b9c8d);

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
var _0x18aff9=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x18aff9&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x18aff9;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x2121ec){
return'object'==typeof _0x2121ec?_0x2121ec['pressed']:0x1==_0x2121ec;

},'buttonDown':function(_0x5d09ed){
if(_0x5d09ed=this['bindings'][_0x5d09ed])this['states'][_0x5d09ed]=!0x0,this['downLocks'][_0x5d09ed]||(this['presses'][_0x5d09ed]=!0x0,this['downLocks'][_0x5d09ed]=!0x0);

},'buttonUp':function(_0x13d9fb){
if((_0x13d9fb=this['bindings'][_0x13d9fb])&&this['downLocks'][_0x13d9fb]&&!this['upLocks'][_0x13d9fb])this['states'][_0x13d9fb]=!0x1,this['releases'][_0x13d9fb]=!0x0,this['upLocks'][_0x13d9fb]=!0x0;

},'clearPressed':function(){
for(var _0x11b4e6 in this['releases'])this['states'][_0x11b4e6]=!0x1,this['downLocks'][_0x11b4e6]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x453908,_0x19c4f5){
this['bindings'][_0x453908]=_0x19c4f5;

},'unbind':function(_0x35ad17){
this['releases'][this['bindings'][_0x35ad17]]=!0x0,this['bindings'][_0x35ad17]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x320bf3){
return this['states'][_0x320bf3];

},'pressed':function(_0x28307a){
return this['presses'][_0x28307a];

},'released':function(_0x4dc60c){
return this['releases'][_0x4dc60c];

},'clamp':function(_0x6afbbb,_0x26e4b1,_0xb693da){
return _0x6afbbb<_0x26e4b1?_0x26e4b1:_0x6afbbb>_0xb693da?_0xb693da:_0x6afbbb;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x475efc in this['bindings']){
for(var _0x11e626=!0x1,_0x5cdcec=0x0;
_0x5cdcec<this['list']['length'];
_0x5cdcec++){
var _0x3dfac8=this['list'][_0x5cdcec];
if(_0x3dfac8&&_0x3dfac8['buttons']&&this['buttonPressed'](_0x3dfac8['buttons'][_0x475efc])){
_0x11e626=!0x0;
break;

}
}_0x11e626?this['buttonDown'](_0x475efc):this['buttonUp'](_0x475efc);

}for(_0x5cdcec=0x0;
_0x5cdcec<this['list']['length'];
_0x5cdcec++)if((_0x3dfac8=this['list'][_0x5cdcec])&&_0x3dfac8['axes']){
_0x475efc=_0x3dfac8['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x11e626=_0x3dfac8['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x537ea5=_0x3dfac8['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x3dfac8=_0x3dfac8['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x475efc)?0x0:_0x475efc,this['leftStick']['y']+=isNaN(_0x11e626)?0x0:_0x11e626,this['rightStick']['x']+=isNaN(_0x537ea5)?0x0:_0x537ea5,this['rightStick']['y']+=isNaN(_0x3dfac8)?0x0:_0x3dfac8;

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
for(var _0x8f84fb in this['bindings'])for(var _0x27f107=0x0;
_0x27f107<this['bindings'][_0x8f84fb]['length'];
_0x27f107++)ig['gamepadInput']['bind'](this['bindings'][_0x8f84fb][_0x27f107],_0x8f84fb);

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
for(var _0x33a4a6=[],_0x5611aa=0x0;
_0x5611aa<ig['multitouchInput']['touches']['length'];
_0x5611aa++){
var _0x284fad=ig['multitouchInput']['touches'][_0x5611aa];
_0x33a4a6['push']({
'x':_0x284fad['x'],'y':_0x284fad['y']
});

}return _0x33a4a6;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x14ffb4){
if(ig['ua']['touchDevice']){
var _0x49d61c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x113d98=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x49d61c=ig['system']['scale']*(_0x49d61c/ ig['system']['realWidth']),_0x113d98=ig['system']['scale']*(_0x113d98/ ig['system']['realHeight']);
if(_0x14ffb4['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x14ffb4['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x24ab13={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x24ab13=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x17e321=0x0;
_0x17e321<_0x14ffb4['touches']['length'];
_0x17e321++){
var _0xabb00d=_0x14ffb4['touches'][_0x17e321];
_0xabb00d&&this['touches']['push']({
'x':(_0xabb00d['clientX']-_0x24ab13['left'])/_0x49d61c,'y':(_0xabb00d['clientY']-_0x24ab13['top'])/_0x113d98
});

}
}else this['windowMove'](_0x14ffb4);

}
},'touchdown':function(_0x59de4a){
var _0x264950=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x39c768=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x264950=ig['system']['scale']*(_0x264950/ ig['system']['realWidth']),_0x39c768=ig['system']['scale']*(_0x39c768/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x59de4a);
else{
if(ig['ua']['touchDevice']&&_0x59de4a['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x59de4a['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x67e883={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x67e883=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5b0891=0x0;
_0x5b0891<_0x59de4a['touches']['length'];
_0x5b0891++){
var _0xe5bda1=_0x59de4a['touches'][_0x5b0891];
_0xe5bda1&&this['touches']['push']({
'x':(_0xe5bda1['clientX']-_0x67e883['left'])/_0x264950,'y':(_0xe5bda1['clientY']-_0x67e883['top'])/_0x39c768
});

}
}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x13243c){

}
},'touchup':function(_0x4e6a04){
var _0x46e140=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x46e140=ig['system']['scale']*(_0x46e140/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x4e6a04);
else{
this['lastEventUp']=_0x4e6a04;
var _0x24037b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x24037b=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x4e6a04=(_0x4e6a04['changedTouches'][0x0]['clientX']-_0x24037b['left'])/_0x46e140;
for(_0x46e140=0x0;
_0x46e140<this['touches']['length'];
_0x46e140++)this['touches'][_0x46e140]['x']>=_0x4e6a04-0x28&&this['touches'][_0x46e140]['x']<=_0x4e6a04+0x28&&this['touches']['splice'](_0x46e140,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2b9b04){

}
},'windowKeyDown':function(_0x4933c4){
var _0x54635c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x36430e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x54635c=ig['system']['scale']*(_0x54635c/ ig['system']['realWidth']),_0x36430e=ig['system']['scale']*(_0x36430e/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0xa3873={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xa3873=ig['system']['canvas']['getBoundingClientRect']()),_0x4933c4=_0x4933c4['changedTouches']?_0x4933c4['changedTouches']:[_0x4933c4];
for(var _0x214a62=0x0;
_0x214a62<_0x4933c4['length'];
++_0x214a62){
for(var _0x18d56d=_0x4933c4[_0x214a62],_0x52802d='undefined'!=typeof _0x18d56d['identifier']?_0x18d56d['identifier']:'undefined'!=typeof _0x18d56d['pointerId']?_0x18d56d['pointerId']:0x1,_0x1cfdb3=(_0x18d56d['clientX']-_0xa3873['left'])/_0x54635c,_0x18d56d=(_0x18d56d['clientY']-_0xa3873['top'])/_0x36430e,_0x538b48=0x0;
_0x538b48<this['touches']['length'];
++_0x538b48)this['touches'][_0x538b48]['identifier']==_0x52802d&&this['touches']['splice'](_0x538b48,0x1);
this['touches']['push']({
'x':_0x1cfdb3,'y':_0x18d56d,'identifier':_0x52802d
});

}for(_0x54635c=0x0;
_0x54635c<this['touches']['length'];
_0x54635c++);

}
},'windowKeyUp':function(_0x5236cf){
_0x5236cf='undefined'!=typeof _0x5236cf['identifier']?_0x5236cf['identifier']:'undefined'!=typeof _0x5236cf['pointerId']?_0x5236cf['pointerId']:0x1;
for(var _0x186ef3=0x0;
_0x186ef3<this['touches']['length'];
++_0x186ef3)this['touches'][_0x186ef3]['identifier']==_0x5236cf&&this['touches']['splice'](_0x186ef3,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x49f34a){

}
},'windowMove':function(_0x9eb882){
var _0x1df489=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5a6441=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1df489=ig['system']['scale']*(_0x1df489/ ig['system']['realWidth']),_0x5a6441=ig['system']['scale']*(_0x5a6441/ ig['system']['realHeight']),_0x4a443a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4a443a=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x5d7643='undefined'!=typeof _0x9eb882['identifier']?_0x9eb882['identifier']:'undefined'!=typeof _0x9eb882['pointerId']?_0x9eb882['pointerId']:0x1,_0x3b39e9=0x0;
_0x3b39e9<this['touches']['length'];
++_0x3b39e9)if(this['touches'][_0x3b39e9]['identifier']==_0x5d7643){
var _0x18ddf9=(_0x9eb882['clientY']-_0x4a443a['top'])/_0x5a6441;
this['touches'][_0x3b39e9]['x']=(_0x9eb882['clientX']-_0x4a443a['left'])/_0x1df489,this['touches'][_0x3b39e9]['y']=_0x18ddf9;

}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x36aacb,_0x56cbf5){
null===this['get'](_0x36aacb)&&this['set'](_0x36aacb,_0x56cbf5);

},'set':function(_0x3ed792,_0x370351){
this['tempData'][_0x3ed792]=JSON['stringify'](_0x370351);

},'setHighest':function(_0x5f492a,_0x43704d){
_0x43704d>this['getFloat'](_0x5f492a)&&this['set'](_0x5f492a,_0x43704d);

},'get':function(_0x4d0f00){
return'undefined'==typeof this['tempData'][_0x4d0f00]?null:JSON['parse'](this['tempData'][_0x4d0f00]);

},'getInt':function(_0x56ad48){
return~~this['get'](_0x56ad48);

},'getFloat':function(_0x22ac79){
return parseFloat(this['get'](_0x22ac79));

},'getBool':function(_0xa5dac5){
return!!this['get'](_0xa5dac5);

},'isSet':function(_0x3cb2e6){
return null!==this['get'](_0x3cb2e6);

},'remove':function(_0x308539){
delete this['tempData'][_0x308539];

},'clear':function(){
this['tempData']={

};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput'](),ig['gamepadInput']=new ig['GamepadInput'](),this['unbindAll'](),this['initStorage'](),this['initMouse'](),this['initKeyboard']();

},'unbindAll':function(){
ig['input']['unbindAll'](),ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),this['storage']=new ig['Storage']();

}catch(_0x242181){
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

},'press':function(_0x2d9909){
return ig['input']['pressed'](_0x2d9909)||this['gamepad']&&this['gamepad']['press'](_0x2d9909)?!0x0:!0x1;

},'held':function(_0x410e91){
return ig['input']['state'](_0x410e91)||this['gamepad']&&this['gamepad']['state'](_0x410e91)?!0x0:!0x1;

},'release':function(_0x2fe4e6){
return ig['input']['released'](_0x2fe4e6)||this['gamepad']&&this['gamepad']['released'](_0x2fe4e6)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x1a2004,_0x525fc6,_0x3ef21a,_0x362b35,_0x4abef2){
return _0x1a2004['x']>_0x525fc6+_0x362b35||_0x1a2004['x']<_0x525fc6||_0x1a2004['y']>_0x3ef21a+_0x4abef2||_0x1a2004['y']<_0x3ef21a?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x3a4fe3){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x3eb965){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x3eb965);

},'storageGet':function(_0x50ad66){
return!this['localStorageSupport']?null:this['storage']['get'](_0x50ad66);

},'storageSet':function(_0x25a22b,_0xd4551){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x25a22b,_0xd4551);

},'assert':function(_0x57a58f,_0x5c182d,_0x514c1e){
if(_0x5c182d!==_0x514c1e)throw'actualValue:'+_0x5c182d+'\x20not\x20equal\x20to\x20testValue:'+_0x514c1e+'\x20at\x20'+_0x57a58f;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game',ig['Game']['prototype']['version']='1.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x542345=this['storage']['get'](this['storageName']);
if(null===_0x542345||'undefined'===typeof _0x542345)_0x542345=this['initData']();
for(var _0x20ad0c in _0x542345)this['sessionData'][_0x20ad0c]=_0x542345[_0x20ad0c];
this['storage']['set'](this['storageName'],_0x542345);

},ig['Game']['prototype']['saveAll']=function(){
var _0x2b5827=this['storage']['get'](this['storageName']),_0x1284f9;
for(_0x1284f9 in _0x2b5827)_0x2b5827[_0x1284f9]=this['sessionData'][_0x1284f9];
this['storage']['set'](this['storageName'],_0x2b5827);

},ig['Game']['prototype']['load']=function(_0x3e00f8){
return this['storage']['get'](this['storageName'])[_0x3e00f8];

},ig['Game']['prototype']['save']=function(_0x39deb4,_0xde1b1d){
var _0x47a9b8=this['storage']['get'](this['storageName']);
_0x47a9b8[_0x39deb4]=_0xde1b1d,this['storage']['set'](this['storageName'],_0x47a9b8);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'desktopCoverDIVID':'play-desktop','imgBGTitle':new ig['Image']('media/graphics/sprites/bg_title.png'),'imgTitle':new ig['Image']('media/graphics/sprites/pic-logo.png'),'border':new ig['Image']('media/graphics/splash/loading_frame.png'),'bar':new ig['Image']('media/graphics/splash/loading_bar.png'),'barSize':{
'x':0x316,'y':0x46
},'resources':[new ig['Image']('media/graphics/orientate/portrait.png'),new ig['Image']('media/graphics/orientate/scroll_down.png'),new ig['Image']('media/graphics/overlays/close-button.png'),new ig['Image']('media/graphics/overlays/close-button2.png'),new ig['Image']('media/graphics/splash/loading_bar.png'),new ig['Image']('media/graphics/splash/loading_frame.png'),new ig['Image']('media/graphics/splash/splash.png'),new ig['Image']('media/graphics/sprites/bg-result.png'),new ig['Image']('media/graphics/sprites/btn-retry.png'),new ig['Image']('media/graphics/sprites/enter-fullscreen.png'),new ig['Image']('media/graphics/sprites/exit-fullscreen.png'),new ig['Image']('media/graphics/sprites/sound_btn.png'),new ig['Image']('media/graphics/sprites/1/1.jpg'),new ig['Image']('media/graphics/sprites/1/2.jpg'),new ig['Image']('media/graphics/sprites/1/3.jpg'),new ig['Image']('media/graphics/sprites/1/4.jpg'),new ig['Image']('media/graphics/sprites/1/5.jpg'),new ig['Image']('media/graphics/sprites/1/6.jpg'),new ig['Image']('media/graphics/sprites/1/7.jpg'),new ig['Image']('media/graphics/sprites/1/8.jpg'),new ig['Image']('media/graphics/sprites/1/9.jpg'),new ig['Image']('media/graphics/sprites/1/10.jpg'),new ig['Image']('media/graphics/sprites/1/11.jpg'),new ig['Image']('media/graphics/sprites/1/12.jpg'),new ig['Image']('media/graphics/sprites/1/13.jpg'),new ig['Image']('media/graphics/sprites/1/14.jpg'),new ig['Image']('media/graphics/sprites/1/15.jpg')],'init':function(_0x44ac66,_0x38794f){
this['parent'](_0x44ac66,_0x38794f),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),ig['system']['setGame'](MyGame);

}['bind'](this)):(this['_endParent'](),ig['system']['setGame'](MyGame)),this['draw']();

},'tapToStartDiv':function(_0x4a7f2c){
this['desktopCoverDIV']=document['getElementById'](this['desktopCoverDIVID']);
if(!this['desktopCoverDIV']){
this['desktopCoverDIV']=document['createElement']('div'),this['desktopCoverDIV']['id']=this['desktopCoverDIVID'],this['desktopCoverDIV']['setAttribute']('class','play'),this['desktopCoverDIV']['setAttribute']('style','position:\x20absolute;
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
\x20font-family:\x20Arial;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['desktopCoverDIVID']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['desktopCoverDIVID']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x4f1c5b){
console['log'](_0x4f1c5b);

}this['desktopCoverDIV']['addEventListener']('click',function(){
try{
'undefined'!==typeof ig['soundHandler']?('undefined'!==typeof ig['soundHandler']['bgmPlayer']?'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']&&'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']():(ig['soundHandler']=null,ig['soundHandler']='undefined'!==typeof ig['soundList']?new ig['SoundHandler'](ig['soundList']):new ig['SoundHandler']()),'undefined'!==typeof ig['soundHandler']['sfxPlayer']?'function'===typeof ig['soundHandler']['sfxPlayer']['play']&&ig['soundHandler']['sfxPlayer']['play']('staticSound'):'undefined'!==typeof ig['soundHandler']['staticSound']?'function'===typeof ig['soundHandler']['staticSound']['play']&&ig['soundHandler']['staticSound']['play']():'function'===typeof ig['soundHandler']['playSound']&&ig['soundHandler']['playSound']('staticSound')):'undefined'!==typeof Howl?(ig['global']['staticSound']=new Howl({
'src':['media/audio/play/static.ogg','media/audio/play/static.mp3']
}),ig['global']['staticSound']['play']()):'undefined'!==typeof createjs&&'undefined'!==typeof createjs['Sound']&&'function'===typeof createjs['Sound']['play']&&createjs['Sound']['play']('opening');

}catch(_0x226e48){
console['log'](_0x226e48);

}this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x4a7f2c&&_0x4a7f2c();

});

}
},'createRoundRect':function(_0x213b6f,_0x961fbe,_0x435d6e,_0x3ee6b5,_0x2c32e3){
_0x435d6e<0x2*_0x2c32e3&&(_0x2c32e3=_0x435d6e/0x2),_0x3ee6b5<0x2*_0x2c32e3&&(_0x2c32e3=_0x3ee6b5/0x2);
var _0x561b85=ig['system']['context'];
return _0x561b85['beginPath'](),_0x561b85['moveTo'](_0x213b6f+_0x2c32e3,_0x961fbe),_0x561b85['arcTo'](_0x213b6f+_0x435d6e,_0x961fbe,_0x213b6f+_0x435d6e,_0x961fbe+_0x3ee6b5,_0x2c32e3),_0x561b85['arcTo'](_0x213b6f+_0x435d6e,_0x961fbe+_0x3ee6b5,_0x213b6f,_0x961fbe+_0x3ee6b5,_0x2c32e3),_0x561b85['arcTo'](_0x213b6f,_0x961fbe+_0x3ee6b5,_0x213b6f,_0x961fbe,_0x2c32e3),_0x561b85['arcTo'](_0x213b6f,_0x961fbe,_0x213b6f+_0x435d6e,_0x961fbe,_0x2c32e3),_0x561b85['closePath'](),_0x561b85;

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x278326=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x17ef53=ig['responsive'];
Math['max'](_0x17ef53['width']/0x500,_0x17ef53['height']/0x2d0),this['drawBG'](ig['system']['context'],0x0,0x0,ig['system']['width'],ig['system']['height'],'#ffca23'),ig['responsive']['drawScaledImage'](this['imgBGTitle'],_0x278326['x'],_0x278326['y'],1.5,1.5,0.5,0.5),ig['responsive']['drawScaledImage'](this['imgTitle'],_0x278326['x'],_0x278326['y']-0xc8,0x1,0x1,0.5,0.5),ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['font']='16px\x20dimbo',this['border']['draw'](0.5*ig['system']['width']-0.5*this['border']['width'],0.7*ig['system']['height']),this['bar']['draw'](0.5*ig['system']['width']-0.5*this['bar']['width'],0.7*ig['system']['height']+0x2,0x0,0x0,this['barSize']['x']*this['_drawStatus'],this['barSize']['y']),ig['system']['context']['font']='16px\x20main-bold',ig['system']['context']['fillText']('\x20',-0x186a0,-0x2710),ig['system']['context']['font']='16px\x20main-regular',ig['system']['context']['fillText']('\x20',-0x186a0,-0x2710),ig['system']['context']['font']='16px\x20pier-regular',ig['system']['context']['fillText']('\x20',-0x186a0,-0x2710),this['drawVersion']();

},'drawBG':function(_0x10a1a1,_0x23a1b8,_0x1aff40,_0x143f90,_0x51c81e,_0x86964b){
_0x10a1a1['save'](),_0x10a1a1['fillStyle']=_0x86964b,_0x10a1a1['fillRect'](_0x23a1b8,_0x1aff40,_0x143f90,_0x51c81e),_0x10a1a1['restore']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0xce91d=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0xce91d['save'](),_0xce91d['textBaseline']='bottom',_0xce91d['textAlign']='left',_0xce91d['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0xce91d['fillStyle']=fillStyle||'#ffffff',_0xce91d['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0xce91d['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x274302){
for(var _0x14b233=0x0;
_0x14b233<this['length'];
++_0x14b233)if(this[_0x14b233]===_0x274302)return _0x14b233;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x44f8df=[],_0x132698=0x0;
_0x132698<this['tweens']['length'];
_0x132698++)this['tweens'][_0x132698]['update'](),this['tweens'][_0x132698]['complete']||_0x44f8df['push'](this['tweens'][_0x132698]);
this['tweens']=_0x44f8df;

}
},ig['Entity']['prototype']['tween']=function(_0xdc7078,_0x9e4831,_0x2e10db){
return _0xdc7078=new ig['Tween'](this,_0xdc7078,_0x9e4831,_0x2e10db),this['tweens']['push'](_0xdc7078),_0xdc7078;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x4eafaa=0x0;
_0x4eafaa<this['tweens']['length'];
_0x4eafaa++)this['tweens'][_0x4eafaa]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x45e78b=0x0;
_0x45e78b<this['tweens']['length'];
_0x45e78b++)this['tweens'][_0x45e78b]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x456e87){
for(var _0x5d829a=0x0;
_0x5d829a<this['tweens']['length'];
_0x5d829a++)this['tweens'][_0x5d829a]['stop'](_0x456e87);

},ig['Tween']=function(_0x5bd798,_0x7e9163,_0x4d13c5,_0x42a361){
var _0x3173fb={

},_0x53cae6={

},_0x52461c={

},_0x321b4b=0x0,_0x18c493=!0x1,_0x3002d7=!0x1,_0x4e23c7=!0x1;
this['duration']=_0x4d13c5,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x42a361),this['loopNum']=this['loopCount'],this['chain']=function(_0x1617a9){
_0x4e23c7=_0x1617a9;

},this['initEnd']=function(_0x552d7c,_0x3ce6f8,_0x44c2ec){
if('object'!==typeof _0x3ce6f8[_0x552d7c])_0x44c2ec[_0x552d7c]=_0x3ce6f8[_0x552d7c];
else{
for(subprop in _0x3ce6f8[_0x552d7c])_0x44c2ec[_0x552d7c]||(_0x44c2ec[_0x552d7c]={

}),this['initEnd'](subprop,_0x3ce6f8[_0x552d7c],_0x44c2ec[_0x552d7c]);

}
},this['initStart']=function(_0x32904a,_0x114260,_0x180ead,_0xfa1bc6){
if('object'!==typeof _0x180ead[_0x32904a])'undefined'!==typeof _0x114260[_0x32904a]&&(_0xfa1bc6[_0x32904a]=_0x180ead[_0x32904a]);
else{
for(subprop in _0x180ead[_0x32904a])_0xfa1bc6[_0x32904a]||(_0xfa1bc6[_0x32904a]={

}),'undefined'!==typeof _0x114260[_0x32904a]&&this['initStart'](subprop,_0x114260[_0x32904a],_0x180ead[_0x32904a],_0xfa1bc6[_0x32904a]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x321b4b=0x0,-0x1==_0x5bd798['tweens']['indexOf'](this)&&_0x5bd798['tweens']['push'](this),_0x3002d7=!0x0,_0x18c493=new ig['Timer']();
for(var _0x4de0e5 in _0x7e9163)this['initEnd'](_0x4de0e5,_0x7e9163,_0x53cae6);
for(_0x4de0e5 in _0x53cae6)this['initStart'](_0x4de0e5,_0x53cae6,_0x5bd798,_0x3173fb),this['initDelta'](_0x4de0e5,_0x52461c,_0x5bd798,_0x53cae6);

},this['initDelta']=function(_0x58874e,_0x1bd57a,_0x307060,_0x7539ec){
if('object'!==typeof _0x7539ec[_0x58874e])_0x1bd57a[_0x58874e]=_0x7539ec[_0x58874e]-_0x307060[_0x58874e];
else{
for(subprop in _0x7539ec[_0x58874e])_0x1bd57a[_0x58874e]||(_0x1bd57a[_0x58874e]={

}),this['initDelta'](subprop,_0x1bd57a[_0x58874e],_0x307060[_0x58874e],_0x7539ec[_0x58874e]);

}
},this['propUpdate']=function(_0x3e8e2f,_0xb78e37,_0x1005c7,_0x978b83,_0x1e1bd9){
if('object'!==typeof _0x1005c7[_0x3e8e2f])_0xb78e37[_0x3e8e2f]='undefined'!=typeof _0x1005c7[_0x3e8e2f]?_0x1005c7[_0x3e8e2f]+_0x978b83[_0x3e8e2f]*_0x1e1bd9:_0xb78e37[_0x3e8e2f];
else{
for(subprop in _0x1005c7[_0x3e8e2f])this['propUpdate'](subprop,_0xb78e37[_0x3e8e2f],_0x1005c7[_0x3e8e2f],_0x978b83[_0x3e8e2f],_0x1e1bd9);

}
},this['propSet']=function(_0xfcfa4f,_0xcccd04,_0x1df95b){
if('object'!==typeof _0xcccd04[_0xfcfa4f])_0x1df95b[_0xfcfa4f]=_0xcccd04[_0xfcfa4f];
else{
for(subprop in _0xcccd04[_0xfcfa4f])_0x1df95b[_0xfcfa4f]||(_0x1df95b[_0xfcfa4f]={

}),this['propSet'](subprop,_0xcccd04[_0xfcfa4f],_0x1df95b[_0xfcfa4f]);

}
},this['update']=function(){
if(!_0x3002d7)return!0x1;
if(this['delay']){
if(_0x18c493['delta']()<this['delay'])return;
this['delay']=0x0,_0x18c493['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x285a90=(_0x18c493['delta']()+_0x321b4b)/this['duration'],_0x285a90=0x1<_0x285a90?0x1:_0x285a90,_0x22431d=this['easing'](_0x285a90);
for(property in _0x52461c)this['propUpdate'](property,_0x5bd798,_0x3173fb,_0x52461c,_0x22431d);
if(0x1<=_0x285a90){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x4e23c7&&_0x4e23c7['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3173fb)this['propSet'](property,_0x3173fb,_0x5bd798);
_0x321b4b=0x0,_0x18c493['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x285a90={

},_0x22431d={

},ig['merge'](_0x285a90,_0x53cae6),ig['merge'](_0x22431d,_0x3173fb),ig['merge'](_0x3173fb,_0x285a90),ig['merge'](_0x53cae6,_0x22431d);
for(property in _0x53cae6)this['initDelta'](property,_0x52461c,_0x5bd798,_0x53cae6);
_0x321b4b=0x0,_0x18c493['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x18c493&&_0x18c493['delta']&&(_0x321b4b+=_0x18c493['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x18c493&&_0x18c493['reset']&&_0x18c493['reset']();

},this['stop']=function(_0x1d3af4){
_0x1d3af4&&(this['loop']=this['complete']=this['paused']=!0x1,_0x321b4b+=_0x4d13c5,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x24cba7){
return _0x24cba7;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x1bf69d){
return _0x1bf69d*_0x1bf69d;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x350f05){
return-_0x350f05*(_0x350f05-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x532333){
return 0x1>(_0x532333*=0x2)?0.5*_0x532333*_0x532333:-0.5*(--_0x532333*(_0x532333-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x4007e1){
return _0x4007e1*_0x4007e1*_0x4007e1;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x104afa){
return--_0x104afa*_0x104afa*_0x104afa+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x4f54ee){
return 0x1>(_0x4f54ee*=0x2)?0.5*_0x4f54ee*_0x4f54ee*_0x4f54ee:0.5*((_0x4f54ee-=0x2)*_0x4f54ee*_0x4f54ee+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1388d5){
return _0x1388d5*_0x1388d5*_0x1388d5*_0x1388d5;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x1a6cd4){
return-(--_0x1a6cd4*_0x1a6cd4*_0x1a6cd4*_0x1a6cd4-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x246a27){
return 0x1>(_0x246a27*=0x2)?0.5*_0x246a27*_0x246a27*_0x246a27*_0x246a27:-0.5*((_0x246a27-=0x2)*_0x246a27*_0x246a27*_0x246a27-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x21cdb4){
return _0x21cdb4*_0x21cdb4*_0x21cdb4*_0x21cdb4*_0x21cdb4;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x12c42b){
return(_0x12c42b-=0x1)*_0x12c42b*_0x12c42b*_0x12c42b*_0x12c42b+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x541b36){
return 0x1>(_0x541b36*=0x2)?0.5*_0x541b36*_0x541b36*_0x541b36*_0x541b36*_0x541b36:0.5*((_0x541b36-=0x2)*_0x541b36*_0x541b36*_0x541b36*_0x541b36+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1ff6be){
return-Math['cos'](_0x1ff6be*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x268de7){
return Math['sin'](_0x268de7*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x4c3312){
return-0.5*(Math['cos'](Math['PI']*_0x4c3312)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x56a520){
return 0x0==_0x56a520?0x0:Math['pow'](0x2,0xa*(_0x56a520-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x3935a7){
return 0x1==_0x3935a7?0x1:-Math['pow'](0x2,-0xa*_0x3935a7)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0xb8ce12){
return 0x0==_0xb8ce12?0x0:0x1==_0xb8ce12?0x1:0x1>(_0xb8ce12*=0x2)?0.5*Math['pow'](0x2,0xa*(_0xb8ce12-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0xb8ce12-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x22657b){
return-(Math['sqrt'](0x1-_0x22657b*_0x22657b)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1536fa){
return Math['sqrt'](0x1- --_0x1536fa*_0x1536fa);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x3742b3){
return 0x1>(_0x3742b3/=0.5)?-0.5*(Math['sqrt'](0x1-_0x3742b3*_0x3742b3)-0x1):0.5*(Math['sqrt'](0x1-(_0x3742b3-=0x2)*_0x3742b3)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x418a0f){
var _0x1b214f,_0x5a78e5=0.1,_0x3db975=0.4;
if(0x0==_0x418a0f)return 0x0;
if(0x1==_0x418a0f)return 0x1;
return _0x3db975||(_0x3db975=0.3),!_0x5a78e5||0x1>_0x5a78e5?(_0x5a78e5=0x1,_0x1b214f=_0x3db975/0x4):_0x1b214f=_0x3db975/(0x2*Math['PI'])*Math['asin'](0x1/_0x5a78e5),-(_0x5a78e5*Math['pow'](0x2,0xa*(_0x418a0f-=0x1))*Math['sin'](0x2*(_0x418a0f-_0x1b214f)*Math['PI']/_0x3db975));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x492ac5){
var _0x473920,_0x564753=0.1,_0x425ac0=0.4;
if(0x0==_0x492ac5)return 0x0;
if(0x1==_0x492ac5)return 0x1;
return _0x425ac0||(_0x425ac0=0.3),!_0x564753||0x1>_0x564753?(_0x564753=0x1,_0x473920=_0x425ac0/0x4):_0x473920=_0x425ac0/(0x2*Math['PI'])*Math['asin'](0x1/_0x564753),_0x564753*Math['pow'](0x2,-0xa*_0x492ac5)*Math['sin'](0x2*(_0x492ac5-_0x473920)*Math['PI']/_0x425ac0)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x5de68a){
var _0x3aaea3,_0x5110a9=0.1,_0x3f1e7a=0.4;
if(0x0==_0x5de68a)return 0x0;
if(0x1==_0x5de68a)return 0x1;
return _0x3f1e7a||(_0x3f1e7a=0.3),!_0x5110a9||0x1>_0x5110a9?(_0x5110a9=0x1,_0x3aaea3=_0x3f1e7a/0x4):_0x3aaea3=_0x3f1e7a/(0x2*Math['PI'])*Math['asin'](0x1/_0x5110a9),0x1>(_0x5de68a*=0x2)?-0.5*_0x5110a9*Math['pow'](0x2,0xa*(_0x5de68a-=0x1))*Math['sin'](0x2*(_0x5de68a-_0x3aaea3)*Math['PI']/_0x3f1e7a):0.5*_0x5110a9*Math['pow'](0x2,-0xa*(_0x5de68a-=0x1))*Math['sin'](0x2*(_0x5de68a-_0x3aaea3)*Math['PI']/_0x3f1e7a)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x4c3a63){
return _0x4c3a63*_0x4c3a63*(2.70158*_0x4c3a63-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x59140b){
return(_0x59140b-=0x1)*_0x59140b*(2.70158*_0x59140b+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x43b281){
return 0x1>(_0x43b281*=0x2)?0.5*_0x43b281*_0x43b281*(3.5949095*_0x43b281-2.5949095):0.5*((_0x43b281-=0x2)*_0x43b281*(3.5949095*_0x43b281+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2954b8){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2954b8);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x527b9c){
return(_0x527b9c/=0x1)<0x1/2.75?7.5625*_0x527b9c*_0x527b9c:_0x527b9c<0x2/2.75?7.5625*(_0x527b9c-=1.5/2.75)*_0x527b9c+0.75:_0x527b9c<2.5/2.75?7.5625*(_0x527b9c-=2.25/2.75)*_0x527b9c+0.9375:7.5625*(_0x527b9c-=2.625/2.75)*_0x527b9c+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x1439b6){
return 0.5>_0x1439b6?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x1439b6):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x1439b6-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x352c45,_0x45bc39){
var _0x476bdc=_0x352c45['length']-0x1,_0x6673fd=_0x476bdc*_0x45bc39,_0x5aef83=Math['floor'](_0x6673fd),_0x2bfa8d=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x45bc39?_0x2bfa8d(_0x352c45[0x0],_0x352c45[0x1],_0x6673fd):0x1<_0x45bc39?_0x2bfa8d(_0x352c45[_0x476bdc],_0x352c45[_0x476bdc-0x1],_0x476bdc-_0x6673fd):_0x2bfa8d(_0x352c45[_0x5aef83],_0x352c45[_0x5aef83+0x1>_0x476bdc?_0x476bdc:_0x5aef83+0x1],_0x6673fd-_0x5aef83);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x26e303){
this['standing']=!0x1,_0x26e303['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x26e303['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x26e303['collision']['slope']){
var _0x197c1a=_0x26e303['collision']['slope'];
if(0x0<this['bounciness']){
var _0x13df5f=this['vel']['x']*_0x197c1a['nx']+this['vel']['y']*_0x197c1a['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x197c1a['nx']*_0x13df5f)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x197c1a['ny']*_0x13df5f)*this['bounciness'];

}else _0x13df5f=(this['vel']['x']*_0x197c1a['x']+this['vel']['y']*_0x197c1a['y'])/(_0x197c1a['x']*_0x197c1a['x']+_0x197c1a['y']*_0x197c1a['y']),this['vel']['x']=_0x197c1a['x']*_0x13df5f,this['vel']['y']=_0x197c1a['y']*_0x13df5f,_0x197c1a=Math['atan2'](_0x197c1a['x'],_0x197c1a['y']),_0x197c1a>this['slopeStanding']['min']&&_0x197c1a<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x26e303['pos']['x'],this['pos']['y']=_0x26e303['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x5c8b6c){
for(var _0x13bbbc=0x0;
_0x13bbbc<this['length'];
++_0x13bbbc)if(this[_0x13bbbc]===_0x5c8b6c)return _0x13bbbc;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x3eb527){
this['_tweens']['push'](_0x3eb527);

},'remove':function(_0xd557bc){
_0xd557bc=this['_tweens']['indexOf'](_0xd557bc),-0x1!==_0xd557bc&&this['_tweens']['splice'](_0xd557bc,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x3613e2=0x0,_0x581c05=null;
_0x3613e2<this['_tweens']['length'];
)_0x581c05=this['_tweens'][_0x3613e2],_0x581c05['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x581c05),_0x581c05['pause']()),_0x3613e2++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x26f54e=0x0;
_0x26f54e<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x26f54e]['resume'](),_0x26f54e++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x5b11d6,_0x2aaa12){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x1c5439=0x0;
for(_0x5b11d6=void 0x0!==_0x5b11d6?_0x5b11d6:ig['game']['tweens']['now']();
_0x1c5439<this['_tweens']['length'];
)this['_tweens'][_0x1c5439]['update'](_0x5b11d6)||_0x2aaa12?_0x1c5439++:this['_tweens']['splice'](_0x1c5439,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x50b3aa){
this['_object']=_0x50b3aa;

},'to':function(_0x3e5ee1,_0x38f89e){
return this['_valuesEnd']=_0x3e5ee1,void 0x0!==_0x38f89e&&(this['_duration']=_0x38f89e),this;

},'start':function(_0x1c4bdc){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x1c4bdc?_0x1c4bdc:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x3c03cd in this['_valuesEnd']){
if(this['_valuesEnd'][_0x3c03cd]instanceof Array){
if(0x0===this['_valuesEnd'][_0x3c03cd]['length'])continue;
this['_valuesEnd'][_0x3c03cd]=[this['_object'][_0x3c03cd]]['concat'](this['_valuesEnd'][_0x3c03cd]);

}void 0x0!==this['_object'][_0x3c03cd]&&(this['_valuesStart'][_0x3c03cd]=this['_object'][_0x3c03cd],!0x1===this['_valuesStart'][_0x3c03cd]instanceof Array&&(this['_valuesStart'][_0x3c03cd]*=0x1),this['_valuesStartRepeat'][_0x3c03cd]=this['_valuesStart'][_0x3c03cd]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x5dceed=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x5dceed,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x103bcc=0x0,_0x1312d6=this['_chainedTweens']['length'];
_0x103bcc<_0x1312d6;
_0x103bcc++)this['_chainedTweens'][_0x103bcc]['stop']();

},'delay':function(_0x4a5bcd){
return this['_delayTime']=_0x4a5bcd,this;

},'repeat':function(_0x1fdbb1){
return this['_repeat']=_0x1fdbb1,this;

},'repeatDelay':function(_0x2c0a4c){
return this['_repeatDelayTime']=_0x2c0a4c,this;

},'yoyo':function(_0xd67926){
return this['_yoyo']=_0xd67926,this;

},'easing':function(_0x15509c){
return this['_easingFunction']=_0x15509c,this;

},'interpolation':function(_0x105158){
return this['_interpolationFunction']=_0x105158,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x33ce6f){
return this['_onStartCallback']=_0x33ce6f,this;

},'onUpdate':function(_0x15ad6d){
return this['_onUpdateCallback']=_0x15ad6d,this;

},'onComplete':function(_0x4cae81){
return this['_onCompleteCallback']=_0x4cae81,this;

},'onStop':function(_0x5bfcb4){
return this['_onStopCallback']=_0x5bfcb4,this;

},'onPause':function(_0x25e27f){
return this['_onPauseCallback']=_0x25e27f,this;

},'onResume':function(_0x38fa34){
return this['_onResumeCallback']=_0x38fa34,this;

},'update':function(_0x2bd9c8){
var _0x1b6308,_0x27942a,_0x2ba1be;
if(_0x2bd9c8<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x27942a=(_0x2bd9c8-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x27942a=0x1<_0x27942a?0x1:_0x27942a,_0x2ba1be=this['_easingFunction'](_0x27942a);
for(_0x1b6308 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x1b6308]){
var _0x3840be=this['_valuesStart'][_0x1b6308]||0x0,_0x36b6fd=this['_valuesEnd'][_0x1b6308];
_0x36b6fd instanceof Array?this['_object'][_0x1b6308]=this['_interpolationFunction'](_0x36b6fd,_0x2ba1be):('string'===typeof _0x36b6fd&&(_0x36b6fd='+'===_0x36b6fd['charAt'](0x0)||'-'===_0x36b6fd['charAt'](0x0)?_0x3840be+parseFloat(_0x36b6fd):parseFloat(_0x36b6fd)),'number'===typeof _0x36b6fd&&(this['_object'][_0x1b6308]=_0x3840be+(_0x36b6fd-_0x3840be)*_0x2ba1be));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x2ba1be);
if(0x1===_0x27942a){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x1b6308 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x1b6308]&&(this['_valuesStartRepeat'][_0x1b6308]=_valuesStartRepeat[_0x1b6308]+parseFloat(_valuesEnd[_0x1b6308])),this['_yoyo']&&(_0x27942a=this['_valuesStartRepeat'][_0x1b6308],this['_valuesStartRepeat'][_0x1b6308]=this['_valuesEnd'][_0x1b6308],this['_valuesEnd'][_0x1b6308]=_0x27942a),this['_valuesStart'][_0x1b6308]=this['_valuesStartRepeat'][_0x1b6308];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x2bd9c8+this['_repeatDelayTime']:_0x2bd9c8+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x2bd9c8=0x0;
for(_0x1b6308=this['_chainedTweens']['length'];
_0x2bd9c8<_0x1b6308;
_0x2bd9c8++)this['_chainedTweens'][_0x2bd9c8]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x29ed82=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x5c268a,_0x433c91){
var _0x102ca1=_0x5c268a['length']-0x1,_0x839fe3=_0x102ca1*_0x433c91,_0x54fbb3=Math['floor'](_0x839fe3),_0x5b7c37=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x433c91?_0x5b7c37(_0x5c268a[0x0],_0x5c268a[0x1],_0x839fe3):0x1<_0x433c91?_0x5b7c37(_0x5c268a[_0x102ca1],_0x5c268a[_0x102ca1-0x1],_0x102ca1-_0x839fe3):_0x5b7c37(_0x5c268a[_0x54fbb3],_0x5c268a[_0x54fbb3+0x1>_0x102ca1?_0x102ca1:_0x54fbb3+0x1],_0x839fe3-_0x54fbb3);

},'Bezier':function(_0x2767a8,_0x35ea93){
for(var _0x33f0e1=0x0,_0x28b81f=_0x2767a8['length']-0x1,_0x45beae=Math['pow'],_0x59bb83=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x10bf31=0x0;
_0x10bf31<=_0x28b81f;
_0x10bf31++)_0x33f0e1+=_0x45beae(0x1-_0x35ea93,_0x28b81f-_0x10bf31)*_0x45beae(_0x35ea93,_0x10bf31)*_0x2767a8[_0x10bf31]*_0x59bb83(_0x28b81f,_0x10bf31);
return _0x33f0e1;

},'CatmullRom':function(_0x5073a0,_0xbe5e26){
var _0x144c1f=_0x5073a0['length']-0x1,_0x5aff51=_0x144c1f*_0xbe5e26,_0x2829fc=Math['floor'](_0x5aff51),_0x31ab52=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x5073a0[0x0]===_0x5073a0[_0x144c1f]?(0x0>_0xbe5e26&&(_0x2829fc=Math['floor'](_0x5aff51=_0x144c1f*(0x1+_0xbe5e26))),_0x31ab52(_0x5073a0[(_0x2829fc-0x1+_0x144c1f)%_0x144c1f],_0x5073a0[_0x2829fc],_0x5073a0[(_0x2829fc+0x1)%_0x144c1f],_0x5073a0[(_0x2829fc+0x2)%_0x144c1f],_0x5aff51-_0x2829fc)):0x0>_0xbe5e26?_0x5073a0[0x0]-(_0x31ab52(_0x5073a0[0x0],_0x5073a0[0x0],_0x5073a0[0x1],_0x5073a0[0x1],-_0x5aff51)-_0x5073a0[0x0]):0x1<_0xbe5e26?_0x5073a0[_0x144c1f]-(_0x31ab52(_0x5073a0[_0x144c1f],_0x5073a0[_0x144c1f],_0x5073a0[_0x144c1f-0x1],_0x5073a0[_0x144c1f-0x1],_0x5aff51-_0x144c1f)-_0x5073a0[_0x144c1f]):_0x31ab52(_0x5073a0[_0x2829fc?_0x2829fc-0x1:0x0],_0x5073a0[_0x2829fc],_0x5073a0[_0x144c1f<_0x2829fc+0x1?_0x144c1f:_0x2829fc+0x1],_0x5073a0[_0x144c1f<_0x2829fc+0x2?_0x144c1f:_0x2829fc+0x2],_0x5aff51-_0x2829fc);

},'Utils':{
'Linear':function(_0xc75eba,_0x2630ca,_0x4a8973){
return(_0x2630ca-_0xc75eba)*_0x4a8973+_0xc75eba;

},'Bernstein':function(_0x34a2c7,_0x10fe1b){
var _0x4b634d=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x4b634d(_0x34a2c7)/_0x4b634d(_0x10fe1b)/_0x4b634d(_0x34a2c7-_0x10fe1b);

},'Factorial':function(_0x4bb0cd){
var _0x27b13c=0x1;
if(_0x29ed82[_0x4bb0cd])return _0x29ed82[_0x4bb0cd];
for(var _0x50c3ff=_0x4bb0cd;
0x1<_0x50c3ff;
_0x50c3ff--)_0x27b13c*=_0x50c3ff;
return _0x29ed82[_0x4bb0cd]=_0x27b13c;

},'CatmullRom':function(_0x64270f,_0x5b6472,_0x1e013b,_0x2fb57d,_0x4957f6){
_0x64270f=0.5*(_0x1e013b-_0x64270f),_0x2fb57d=0.5*(_0x2fb57d-_0x5b6472);
var _0x59c6a9=_0x4957f6*_0x4957f6;
return(0x2*_0x5b6472-0x2*_0x1e013b+_0x64270f+_0x2fb57d)*_0x4957f6*_0x59c6a9+(-0x3*_0x5b6472+0x3*_0x1e013b-0x2*_0x64270f-_0x2fb57d)*_0x59c6a9+_0x64270f*_0x4957f6+_0x5b6472;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x3f3f49=getQueryVariable('webview');
if(_0x3f3f49)switch(_0x3f3f49){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x3f3f49=getQueryVariable('debug'))switch(_0x3f3f49){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x191292,_0x19b7f0){
this['game']=_0x191292,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x19b7f0);

},'loadLevel':function(_0x5ed947){
for(var _0x1574c4 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x560061=ig['domHandler']['getElementById']('#'+_0x1574c4);
ig['domHandler']['hide'](_0x560061);

}return this['currentLevel']=_0x5ed947,this['game']['loadLevel'](this['levels'][_0x5ed947]),!0x0;

},'loadLevelWithoutEntities':function(_0xafddbe){
return this['currentLevel']=_0xafddbe,this['game']['loadLevelWithoutEntities'](this['levels'][_0xafddbe]),!0x0;

},'append':function(_0x2f52ec){
return newLevels=[],'object'===typeof _0x2f52ec?(_0x2f52ec['constructor']===[]['constructor']?newLevels=_0x2f52ec:newLevels[0x0]=_0x2f52ec,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x51c8f1){
var _0x314a54=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x51c8f1&&(_0x314a54=i);
return 0x0<=_0x314a54?this['loadLevel'](_0x314a54):!0x1;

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

},'isSet':function(_0x104b9d){
return null!==this['get'](_0x104b9d);

},'initUnset':function(_0x30ee61,_0x1476fa){
null===this['get'](_0x30ee61)&&this['set'](_0x30ee61,_0x1476fa);

},'get':function(_0x48a6f7){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x48a6f7));

}catch(_0x12c417){
return window['localStorage']['getItem'](_0x48a6f7);

}
},'getInt':function(_0x5560de){
return~~this['get'](_0x5560de);

},'getFloat':function(_0x90c1a0){
return parseFloat(this['get'](_0x90c1a0));

},'getBool':function(_0x467ad7){
return!!this['get'](_0x467ad7);

},'key':function(_0x33aa8b){
return this['isCapable']()?window['localStorage']['key'](_0x33aa8b):null;

},'set':function(_0x2f378d,_0x9abea5){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2f378d,JSON['stringify'](_0x9abea5));

}catch(_0x135719){
console['log'](_0x135719);

}
},'setHighest':function(_0x37779a,_0x439d25){
_0x439d25>this['getFloat'](_0x37779a)&&this['set'](_0x37779a,_0x439d25);

},'remove':function(_0x5a0fae){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x5a0fae);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.textwrapper')['defines'](function(){
ig['Textwrapper']=ig['Class']['extend']({
'textFontSize':0xc,'textFont':'main-bold,\x20Charcoal,\x20wwbd','textLineHeight':0xc,'textHeight':0x0,'textSpacing':0x0,'textAlign':'left','init':function(_0x46847d,_0x4367f9){
_0x46847d&&(this['textLineHeight']=this['textFontSize']=_0x46847d),_0x4367f9&&(this['textFont']=_0x4367f9);

},'wrapText':function(_0x3bb281,_0x4d4d76){
if(!_0x3bb281||''==_0x3bb281||0x0>=_0x4d4d76)return[];
if('string'==typeof _0x3bb281){
var _0x20e224=ig['system']['context'];
_0x20e224['font']=this['textFontSize']+'px\x20'+this['textFont'];
var _0xdab442=_0x3bb281['split']('\x20'),_0xcf9892='',_0x3cdee3=[];
if(0x1==_0xdab442['length'])for(var _0x24ff1b=0x0;
_0x24ff1b<_0x3bb281['length'];
_0x24ff1b++){
var _0x22eaa4=_0xcf9892+_0x3bb281[_0x24ff1b],_0x1371af=_0x20e224['measureText'](_0x22eaa4),_0x1371af=_0x1371af['width'];
_0x1371af>_0x4d4d76&&0x0<_0x24ff1b?(_0x3cdee3['push'](_0xcf9892),_0xcf9892=_0x3bb281[_0x24ff1b]):_0xcf9892=_0x22eaa4;

}else{
for(_0x24ff1b=0x0;
_0x24ff1b<_0xdab442['length'];
_0x24ff1b++)_0x22eaa4=_0xcf9892+_0xdab442[_0x24ff1b]+'\x20',_0x1371af=_0x20e224['measureText'](_0x22eaa4),_0x1371af=_0x1371af['width'],'\x0a'==_0xdab442[_0x24ff1b]?(_0x3cdee3['push'](_0xcf9892),_0xcf9892=''):_0x1371af>_0x4d4d76&&0x0<_0x24ff1b?(_0x3cdee3['push'](_0xcf9892),_0xcf9892=_0xdab442[_0x24ff1b]+'\x20'):_0xcf9892=_0x22eaa4;

}return _0x3cdee3['push'](_0xcf9892),this['textHeight']=(this['textLineHeight']+0x4)*_0x3cdee3['length'],_0x3cdee3;

}
},'fillTextWithSpacing':function(_0x37bb7e,_0x5a590a,_0x270264,_0x31f8b9,_0x5799ff){
var _0x5886e3=0x0;
_0x37bb7e['save'](),_0x37bb7e['font']=this['textFontSize']+'px\x20'+this['textFont'],_0x37bb7e['restore']();
for(var _0x3b1b65=0x0;
_0x3b1b65<_0x5a590a['length']-0x1;
_0x3b1b65++)char=_0x5a590a['substr'](_0x3b1b65,0x1),_0x37bb7e['save'](),_0x37bb7e['font']=this['textFontSize']+'px\x20'+this['textFont'],_0x5886e3+=_0x37bb7e['measureText'](char)['width'],_0x37bb7e['restore']();
_0x5886e3-=_0x5799ff*(_0x5a590a['length']+0x2),_0x37bb7e['save'](),_0x37bb7e['font']=this['textFontSize']+'px\x20'+this['textFont'],wAll=_0x37bb7e['measureText'](_0x5a590a)['width'],'center'==this['textAlign']&&(_0x270264-=_0x5886e3/0x2);
do char=_0x5a590a['substr'](0x0,0x1),_0x5a590a=_0x5a590a['substr'](0x1),_0x37bb7e['fillText'](char,_0x270264,_0x31f8b9),wShorter=''==_0x5a590a?0x0:_0x37bb7e['measureText'](_0x5a590a)['width'],wChar=wAll-wShorter,_0x270264+=wChar-_0x5799ff,wAll=wShorter;
while(''!=_0x5a590a);
_0x37bb7e['restore']();

},'drawTextList':function(_0x38623b,_0x4e6daa,_0x298f4f){
if(_0x38623b&&_0x38623b['length']&&!(0x0>=_0x38623b['length'])){
var _0x4729db=ig['system']['context'];
_0x4729db['font']=this['textFontSize']+'px\x20'+this['textFont'];
for(var _0xa34dbe=0x0,_0x380d0e=0x0;
_0x380d0e<_0x38623b['length'];
_0x380d0e++)this['fillTextWithSpacing'](_0x4729db,_0x38623b[_0x380d0e],_0x4e6daa,_0x298f4f+_0xa34dbe,this['textSpacing']),_0xa34dbe+=this['textLineHeight']+0x4;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x2541aa,_0x4a856c){
null===this['get'](_0x2541aa)&&this['set'](_0x2541aa,_0x4a856c);

},'set':function(_0xde707e,_0x14ee2f){
this['tempData'][_0xde707e]=JSON['stringify'](_0x14ee2f);

},'setHighest':function(_0x31e5b4,_0x424bbe){
_0x424bbe>this['getFloat'](_0x31e5b4)&&this['set'](_0x31e5b4,_0x424bbe);

},'get':function(_0x141ff5){
return'undefined'==typeof this['tempData'][_0x141ff5]?null:JSON['parse'](this['tempData'][_0x141ff5]);

},'getInt':function(_0x1757d4){
return~~this['get'](_0x1757d4);

},'getFloat':function(_0x2fe29a){
return parseFloat(this['get'](_0x2fe29a));

},'getBool':function(_0x328a2f){
return!!this['get'](_0x328a2f);

},'isSet':function(_0x393fc5){
return null!==this['get'](_0x393fc5);

},'remove':function(){
delete this['tempData']['key'];

},'clear':function(){
this['tempData']={

};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x58d08f){

}
},'requestFullscreen':function(){
var _0x132a68=document['documentElement'];
_0x132a68['requestFullscreen']?_0x132a68['requestFullscreen']():_0x132a68['webkitRequestFullscreen']?_0x132a68['webkitRequestFullscreen']():_0x132a68['mozRequestFullScreen']?_0x132a68['mozRequestFullScreen']():_0x132a68['msRequestFullscreen']?_0x132a68['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0xe344ce){
var _0x44d7da=ig['Fullscreen']['divs'],_0x1f4f27;
for(_0x1f4f27 in _0x44d7da)_0x44d7da=ig['domHandler']['getElementById']('#'+_0x1f4f27),ig['domHandler']['hide'](_0x44d7da);
return this['parent'](_0xe344ce);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x3d1b39=ig['Fullscreen']['divs'],_0x4a3c68;
for(_0x4a3c68 in _0x3d1b39){
var _0x1eaca4=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x13f9e0=ig['domHandler']['getElementById']('#'+_0x4a3c68),_0x5aba1f=_0x3d1b39[_0x4a3c68]['entity_pos_x'],_0x54a51f=_0x3d1b39[_0x4a3c68]['entity_pos_y'],_0x14e78b=_0x3d1b39[_0x4a3c68]['width'],_0x53b42e=_0x3d1b39[_0x4a3c68]['height'],_0x57d82a=ig['domHandler']['getElementById']('#canvas'),_0x57d82a=ig['domHandler']['getOffsets'](_0x57d82a);
ig['domHandler']['css'](_0x13f9e0,{
'float':'left','position':'absolute','left':Math['floor'](_0x57d82a['left']+_0x5aba1f*_0x1eaca4)+'px','top':Math['floor'](_0x57d82a['top']+_0x54a51f*_0x1eaca4)+'px','width':Math['floor'](_0x14e78b*_0x1eaca4)+'px','height':Math['floor'](_0x53b42e*_0x1eaca4)+'px','z-index':0x3
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x42086e,_0x18f37d,_0xeceea4){
this['parent'](_0x42086e,_0x18f37d,_0xeceea4),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0xc7d6e7=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xc7d6e7?(ig['domHandler']['show'](_0xc7d6e7),ig['domHandler']['attr'](_0xc7d6e7,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x3db294,_0x4711d0){
this['parent'](),_0x3db294=this['pos']['x'],_0x4711d0=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']==_0x3db294&&this['prevPos']['y']==_0x4711d0)&&(this['prevPos']['x']=_0x3db294,this['prevPos']['y']=_0x4711d0,ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resize']());

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x8a9373=this['identifier'],_0x2f6596=this['invisImagePath'],_0x2dbec7=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2dbec7,'id',_0x8a9373),ig['domHandler']['attr'](_0x2dbec7,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x3f936f=ig['domHandler']['create']('a'),_0x2949b7=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2949b7,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2949b7,'src',_0x2f6596),_0x2f6596=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x52475b=ig['domHandler']['getElementById']('#canvas'),_0x52475b=ig['domHandler']['getOffsets'](_0x52475b),_0x4fc444=_0x52475b['left'],_0x48d779=_0x52475b['top'];
console['log'](_0x52475b['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x52475b=Math['floor'](_0x4fc444+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x48d779=Math['floor'](_0x48d779+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4fc444=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2f6596=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x52475b=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x48d779=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4fc444=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2f6596=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x52475b=ig['domHandler']['getElementById']('#canvas'),_0x52475b=ig['domHandler']['getOffsets'](_0x52475b),_0x4fc444=_0x52475b['left'],_0x48d779=_0x52475b['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x52475b=Math['floor'](_0x4fc444+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x48d779=Math['floor'](_0x48d779+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4fc444=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2f6596=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x52475b=Math['floor'](_0x4fc444+this['pos']['x']*_0x2f6596)+'px',_0x48d779=Math['floor'](_0x48d779+this['pos']['y']*_0x2f6596)+'px',_0x4fc444=Math['floor'](this['size']['x']*_0x2f6596)+'px',_0x2f6596=Math['floor'](this['size']['y']*_0x2f6596)+'px');
ig['domHandler']['css'](_0x2dbec7,{
'float':'left','position':'absolute','left':_0x52475b,'top':_0x48d779,'width':_0x4fc444,'height':_0x2f6596,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x2dbec7,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x3f936f,_0x2949b7),ig['domHandler']['appendChild'](_0x2dbec7,_0x3f936f),ig['domHandler']['appendToBody'](_0x2dbec7),ig['Fullscreen']['divs'][_0x8a9373]={

},ig['Fullscreen']['divs'][_0x8a9373]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x8a9373]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x8a9373]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x8a9373]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x51812e,_0x4468a7,_0x1ad314){
switch(_0x1ad314){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x51812e,_0x4468a7);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x51812e,_0x4468a7);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x51812e,_0x4468a7);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x51812e,_0x4468a7);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x51812e,_0x4468a7);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x51812e,_0x4468a7);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x51812e,_0x4468a7);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x51812e,_0x4468a7);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x51812e,_0x4468a7);
default:return this['toAnchorDefault'](_0x51812e,_0x4468a7);

}
},'toAnchorDefault':function(_0x302945,_0x4cc581){
return{
'x':_0x302945+(this['width']-this['originalWidth'])/0x2,'y':_0x4cc581+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x4d9831,_0x5923c3){
return{
'x':_0x4d9831+this['halfWidth'],'y':_0x5923c3+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x394e39,_0x53c651){
return{
'x':_0x394e39,'y':_0x53c651+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x521a80,_0x5e00f3){
return{
'x':_0x521a80+this['halfWidth'],'y':_0x5e00f3
};

},'toAnchorRightMiddle':function(_0x1a919a,_0x54e85b){
return{
'x':_0x1a919a+this['width'],'y':_0x54e85b+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x35fea4,_0x4b88c6){
return{
'x':_0x35fea4+this['halfWidth'],'y':_0x4b88c6+this['height']
};

},'toAnchorTopLeft':function(_0x244a81,_0x11a4e5){
return{
'x':_0x244a81,'y':_0x11a4e5
};

},'toAnchorBottomLeft':function(_0x194721,_0x330be2){
return{
'x':_0x194721,'y':_0x330be2+this['height']
};

},'toAnchorTopRight':function(_0x3bfdfe,_0x2cab55){
return{
'x':_0x3bfdfe+this['width'],'y':_0x2cab55
};

},'toAnchorBottomRight':function(_0x375b7f,_0x52267d){
return{
'x':_0x375b7f+this['width'],'y':_0x52267d+this['height']
};

},'drawScaledImage':function(_0x49f35d,_0x44aacd,_0x1f0f5d,_0x504a8b,_0x3a197c,_0x1ac3bf,_0x5ada54,_0x49632b){
_0x1ac3bf||(_0x1ac3bf=0x0),_0x5ada54||(_0x5ada54=0x0),_0x49632b||(_0x49632b=0x0);
var _0x45d90b=ig['system']['context'];
_0x45d90b['save'](),_0x45d90b['translate'](_0x44aacd,_0x1f0f5d),_0x45d90b['rotate'](_0x49632b),(0x1!=_0x504a8b||0x1!=_0x3a197c)&&_0x45d90b['scale'](_0x504a8b,_0x3a197c),_0x49f35d['draw'](-_0x49f35d['width']*_0x1ac3bf,-_0x49f35d['height']*_0x5ada54),_0x45d90b['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x595f58=window['innerWidth'],_0x4af68b=window['innerHeight'],_0x5d8b81=_0x595f58/_0x4af68b,_0x3909f0=this['originalResolution']['x']/this['originalResolution']['y'],_0x26df3e=0x0,_0x10d517=0x0;
this['windowSize']=new Vector2(_0x595f58,_0x4af68b),_0x5d8b81<_0x3909f0?(_0x26df3e=this['originalResolution']['x'],_0x10d517=_0x26df3e/_0x5d8b81,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x10d517/this['originalResolution']['y']):(_0x10d517=this['originalResolution']['y'],_0x26df3e=_0x10d517*_0x5d8b81,ig['responsive']['scaleX']=_0x26df3e/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x595f58/_0x26df3e,_0x4af68b/_0x10d517),this['desktop']['actualResolution']=new Vector2(_0x26df3e,_0x10d517),this['mobile']['actualResolution']=new Vector2(_0x26df3e,_0x10d517),this['desktop']['actualSize']=new Vector2(_0x595f58,_0x4af68b),this['mobile']['actualSize']=new Vector2(_0x595f58,_0x4af68b),ig['responsive']['width']=_0x26df3e,ig['responsive']['height']=_0x10d517,ig['responsive']['halfWidth']=_0x26df3e/0x2,ig['responsive']['halfHeight']=_0x10d517/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x308065=0x0;
_0x308065<this['coreDivsToResize']['length'];
_0x308065++){
var _0x846f05=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x308065]),_0x3d92f7=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x360e39=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x3d92f7&&(_0x3d92f7=0x0),0x0>_0x360e39&&(_0x360e39=0x0),ig['domHandler']['resizeOffset'](_0x846f05,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x3d92f7,_0x360e39);

}for(var _0x27ddc8 in this['adsToResize'])_0x308065=ig['domHandler']['getElementById']('#'+_0x27ddc8),_0x846f05=ig['domHandler']['getElementById']('#'+_0x27ddc8+'-Box'),_0x3d92f7=(window['innerWidth']-this['adsToResize'][_0x27ddc8]['box-width'])/0x2+'px',_0x360e39=(window['innerHeight']-this['adsToResize'][_0x27ddc8]['box-height'])/0x2+'px',_0x308065&&ig['domHandler']['css'](_0x308065,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x846f05&&ig['domHandler']['css'](_0x846f05,{
'left':_0x3d92f7,'top':_0x360e39
});
_0x308065=ig['domHandler']['getElementById']('#canvas'),_0x846f05=ig['domHandler']['getOffsets'](_0x308065),_0x308065=_0x846f05['left'],_0x846f05=_0x846f05['top'],_0x3d92f7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x27ddc8 in this['dynamicClickableEntityDivs'])_0x360e39=ig['domHandler']['getElementById']('#'+_0x27ddc8),ig['domHandler']['css'](_0x360e39,{
'float':'left','position':'absolute','left':Math['floor'](_0x308065+this['dynamicClickableEntityDivs'][_0x27ddc8]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x846f05+this['dynamicClickableEntityDivs'][_0x27ddc8]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x27ddc8]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x27ddc8]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x27ddc8]['font-size']&&ig['domHandler']['css'](_0x360e39,{
'font-size':this['dynamicClickableEntityDivs'][_0x27ddc8]['font-size']*_0x3d92f7+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x3e102a=window['innerWidth'],_0x2f15ef=window['innerHeight'],_0x59900c=_0x3e102a/_0x2f15ef,_0x6052b1=ig['responsive']['originalWidth'],_0x20878a=ig['responsive']['originalHeight'],_0x38b6c7=_0x6052b1/_0x20878a,_0x3d9961=Math['max'](_0x6052b1,_0x20878a);
ig['ua']['mobile']&&(_0x3d9961=0x280),minSize=Math['min'](_0x6052b1,_0x20878a),_0x59900c>_0x38b6c7?(_0x2f15ef>_0x20878a&&(_0x2f15ef=_0x20878a),_0x3e102a=Math['floor'](window['innerWidth']/window['innerHeight']*_0x2f15ef),_0x3e102a>_0x3d9961&&(_0x3e102a=_0x3d9961),_0x2f15ef=Math['floor'](window['innerHeight']/window['innerWidth']*_0x3e102a)):(_0x3e102a>_0x6052b1&&(_0x3e102a=_0x6052b1),_0x2f15ef=Math['floor'](window['innerHeight']/window['innerWidth']*_0x3e102a),_0x2f15ef>_0x3d9961&&(_0x2f15ef=_0x3d9961),_0x3e102a=Math['floor'](window['innerWidth']/window['innerHeight']*_0x2f15ef)),_0x6052b1=_0x59900c=0x1,window['innerWidth']>_0x3d9961&&(_0x59900c=window['innerWidth']/_0x3d9961),window['innerHeight']>_0x3d9961&&(_0x6052b1=window['innerHeight']/_0x3d9961),wgl['system']['engine']['setSize'](_0x3e102a,_0x2f15ef),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x59900c,_0x6052b1)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x3d9961&&(ig['gameScene']['zoomFactor']=_0x3d9961/minSize),ig['wglW']=_0x3e102a,ig['wglH']=_0x2f15ef,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x4c965f,_0x5dca3e,_0xf512a5){
this['parent'](_0x4c965f,_0x5dca3e,_0xf512a5),_0xf512a5['anchorType']||(this['anchorType']='none'),this['anchoredPositionX']=_0x4c965f,this['anchoredPositionY']=_0x5dca3e;

},'setAnchoredPosition':function(_0x2aa644,_0x4d0c94,_0x18453e){
_0x18453e||(_0x18453e='default'),this['anchorType']=_0x18453e,this['anchoredPositionX']=_0x2aa644,this['anchoredPositionY']=_0x4d0c94;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x47e4c3=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x47e4c3['x'],this['pos']['y']=_0x47e4c3['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x457eb7,_0x2ee45e,_0x47f69a,_0x46b68a){
this['r']=_0x457eb7||0x0,this['g']=_0x2ee45e||0x0,this['b']=_0x47f69a||0x0,this['a']=_0x46b68a||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x7b56ab=this['r']['toString'](0x10),_0x3be968=this['g']['toString'](0x10),_0x6791bb=this['b']['toString'](0x10);
0x2>_0x7b56ab['length'];
)_0x7b56ab='0'+_0x7b56ab;
for(;
0x2>_0x3be968['length'];
)_0x3be968='0'+_0x3be968;
for(;
0x2>_0x6791bb['length'];
)_0x6791bb='0'+_0x6791bb;
return'#'+_0x7b56ab+_0x3be968+_0x6791bb;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x5f4ce4,_0x148dba,_0x4c0b90){
this['parent'](_0x5f4ce4,_0x148dba,_0x4c0b90),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x5f4ce4=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x148dba=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x5f4ce4['chain'](_0x148dba),_0x5f4ce4['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x17feb5){
for(k in dynamicClickableEntityDivs)if(k==_0x17feb5)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x14573f,_0x2e1ca6,_0x17a46c){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x14573f)?(ig['game']['showOverlay']([_0x14573f]),$('#'+_0x14573f)['find']('[href]')['attr']('href',_0x2e1ca6)):this['createClickableOutboundLayer'](_0x14573f,_0x2e1ca6,'media/graphics/misc/invisible.png',_0x17a46c));

},'createClickableOutboundLayer':function(_0x528c5d,_0x147158,_0x487ef5,_0x4aad1c){
var _0x305d97=ig['$new']('div');
_0x305d97['id']=_0x528c5d,document['body']['appendChild'](_0x305d97),_0x305d97=$('#'+_0x305d97['id']),_0x305d97['css']('float','left'),_0x305d97['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x3e32e8=window['innerHeight']/mobileHeight,_0x2c5e4d=window['innerWidth']/mobileWidth;
_0x305d97['css']('left',this['pos']['x']*_0x2c5e4d),_0x305d97['css']('top',this['pos']['y']*_0x3e32e8),_0x305d97['css']('width',this['size']['x']*_0x2c5e4d),_0x305d97['css']('height',this['size']['y']*_0x3e32e8);

}else _0x3e32e8=w/0x2-destW/0x2,_0x2c5e4d=h/0x2-destH/0x2,console['log'](_0x3e32e8,_0x2c5e4d),_0x305d97['css']('left',_0x3e32e8+this['pos']['x']*multiplier),_0x305d97['css']('top',_0x2c5e4d+this['pos']['y']*multiplier),_0x305d97['css']('width',this['size']['x']*multiplier),_0x305d97['css']('height',this['size']['y']*multiplier);
_0x4aad1c?_0x305d97['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x147158+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x487ef5+'\x27></a>'):_0x305d97['html']('<a\x20href=\x27'+_0x147158+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x487ef5+'\x27></a>'),dynamicClickableEntityDivs[_0x528c5d]={

},dynamicClickableEntityDivs[_0x528c5d]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x528c5d]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x528c5d]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x528c5d]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x3b13a0,_0x1b7b52,_0x20f636){
this['parent'](_0x3b13a0,_0x1b7b52,_0x20f636),!ig['global']['wm']&&!isNaN(_0x20f636['zIndex'])&&(this['zIndex']=_0x20f636['zIndex']),_0x3b13a0=Math['floor'](0x100*Math['random']()),_0x1b7b52=Math['floor'](0x100*Math['random']()),_0x20f636=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x3b13a0+','+_0x20f636+','+_0x1b7b52+',1)';

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x24dea7){
this['pos']=new Vector2(_0x24dea7['pos']['x'],_0x24dea7['pos']['y']),this['size']=new Vector2(_0x24dea7['size']['x'],_0x24dea7['size']['y']);
var _0x3d350f='more-games',_0x52d7ef='www.google.com',_0xbb5254=!0x1;
_0x24dea7['div_layer_name']&&(_0x3d350f=_0x24dea7['div_layer_name']),_0x24dea7['link']&&(_0x52d7ef=_0x24dea7['link']),_0x24dea7['newWindow']&&(_0xbb5254=_0x24dea7['newWindow']),this['createClickableLayer'](_0x3d350f,_0x52d7ef,_0xbb5254);

},'createClickableLayer':function(_0x3816a9,_0x4c36bd,_0x199613){
this['identifier']=_0x3816a9;
var _0x5361e3=ig['domHandler']['getElementById']('#'+_0x3816a9);
_0x5361e3?(ig['domHandler']['show'](_0x5361e3),ig['domHandler']['attr'](_0x5361e3,'href',_0x4c36bd)):this['createClickableOutboundLayer'](_0x3816a9,_0x4c36bd,this['invisImagePath'],_0x199613);

},'update':function(_0xe60b0e,_0x3ede48,_0x4b2d56,_0x421aeb){
this['pos']['x']==_0xe60b0e&&this['pos']['y']==_0x3ede48||(this['pos']['x']=_0xe60b0e,this['pos']['y']=_0x3ede48,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=_0x4b2d56,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=_0x421aeb,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x1a8722,_0x15835a,_0x3033fa,_0x2d0e8f){
var _0x44c6d6=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x44c6d6,'id',_0x1a8722);
var _0x14c737=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x44c6d6,'mousedown',function(_0x44e791){
_0x44e791['preventDefault']();

}),_0x2d0e8f?(ig['domHandler']['attr'](_0x14c737,'href',_0x15835a),ig['domHandler']['attr'](_0x14c737,'target','_blank')):ig['domHandler']['attr'](_0x14c737,'href',_0x15835a),_0x15835a=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x15835a,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x15835a,'src',_0x3033fa),_0x3033fa=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x2d0e8f=Math['floor'](this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x3b6793=Math['floor'](this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4787c6=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x3033fa=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x2d0e8f=ig['domHandler']['getElementById']('#canvas'),_0x2d0e8f=ig['domHandler']['getOffsets'](_0x2d0e8f),_0x3b6793=_0x2d0e8f['top'],_0x2d0e8f=Math['floor'](_0x2d0e8f['left']+this['pos']['x']*_0x3033fa)+'px',_0x3b6793=Math['floor'](_0x3b6793+this['pos']['y']*_0x3033fa)+'px',_0x4787c6=Math['floor'](this['size']['x']*_0x3033fa)+'px',_0x3033fa=Math['floor'](this['size']['y']*_0x3033fa)+'px';
ig['domHandler']['css'](_0x44c6d6,{
'float':'left','position':'absolute','left':_0x2d0e8f,'top':_0x3b6793,'width':_0x4787c6,'height':_0x3033fa,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x44c6d6,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x14c737,_0x15835a),ig['domHandler']['appendChild'](_0x44c6d6,_0x14c737),ig['domHandler']['appendToBody'](_0x44c6d6),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8722]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8722]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8722]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8722]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1a8722]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x4dee9d,_0x868759,_0x3d8a3f){
this['parent'](_0x4dee9d,_0x868759,_0x3d8a3f);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x3d8a3f&&_0x3d8a3f['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x3d8a3f['div_layer_name']?_0x3d8a3f['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x20713a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x20713a);

},'hide':function(){
var _0x31da3f=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x31da3f);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x54993c,_0x39dff6,_0x3a11d9){
this['parent'](_0x54993c,_0x39dff6,_0x3a11d9);
if(_0x3a11d9)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x54993c=_0x3a11d9['div_layer_name'],console['log']('settings.centralize:',_0x3a11d9['centralize']),_0x3a11d9['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x54993c='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x54993c,'centralize':centralize
});

}catch(_0x38c052){
console['log'](_0x38c052);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn-moregames-empty.png',0x273,0xa4),'size':{
'x':0x273,'y':0xa4
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','offsetText':{
'x':0x0,'y':0x0
},'init':function(_0x2e7430,_0x59f792,_0x9d43e0){
this['parent'](_0x2e7430,_0x59f792,_0x9d43e0),ig['global']['wm']||(this['div_layer_name']=_0x9d43e0['div_layer_name']?_0x9d43e0['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x243849=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x243849&&ig['domHandler']['show'](_0x243849);

},'hide':function(){
var _0x37d3d9=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x37d3d9&&ig['domHandler']['hide'](_0x37d3d9);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent'](),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

},'draw':function(){
this['parent']();
if(this['textString']){
ig['system']['context']['save']();
var _0x4fc396=0.9*this['logo']['width'],_0xf9b81c=new ig['Textwrapper'](this['fontSize'],'main-bold'),_0x4fc396=_0xf9b81c['wrapText'](this['textString'],_0x4fc396);
_0xf9b81c['textAlign']='center',_0xf9b81c['textLineHeight']=0.9*_0xf9b81c['textFontSize'],_0xf9b81c['textSpacing']=0x1,ig['system']['context']['fillStyle']='#ffffff',_0xf9b81c['drawTextList'](_0x4fc396,this['pos']['x']+this['offsetText']['x'],this['pos']['y']+this['offsetText']['y']);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x24b9df){
this['objectArray']['push'](_0x24b9df);

},'clickObject':function(_0x50e5fd){
this['isFirstPressed']&&'function'==typeof _0x50e5fd['clicked']&&(_0x50e5fd['clicked'](),this['addToClickedObjectList'](_0x50e5fd)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x50e5fd['clicking']&&_0x50e5fd['clicking'](),this['isReleased']&&'function'==typeof _0x50e5fd['released']&&(_0x50e5fd['released'](),this['removeFromClickedObjectList'](_0x50e5fd));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x170365=null,_0x1213a9=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x1213a9&&(_0x1213a9=this['objectArray'][a]['zIndex'],_0x170365=this['objectArray'][a]);
if(null!=_0x170365)null!=this['hoveringItem']?this['hoveringItem']!=_0x170365&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x170365['over']&&_0x170365['over']()):'function'==typeof _0x170365['over']&&_0x170365['over'](),this['hoveringItem']=_0x170365,this['clickObject'](_0x170365),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x170365=0x0;
_0x170365<this['clickedObjectList']['length'];
_0x170365++)_0x1213a9=this['clickedObjectList'][_0x170365],'function'==typeof _0x1213a9['releasedOutside']&&_0x1213a9['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x4292f2){
this['clickedObjectList']['push'](_0x4292f2);

},'removeFromClickedObjectList':function(_0x1e1786){
for(var _0x215c84=[],_0x2446b5=0x0;
_0x2446b5<this['clickedObjectList']['length'];
_0x2446b5++){
var _0xe4a035=this['clickedObjectList'][_0x2446b5];
_0xe4a035!=_0x1e1786&&_0x215c84['push'](_0xe4a035);

}this['clickedObjectList']=_0x215c84;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x3b64db,_0x5f3bcf,_0x5eb8f6){
this['parent'](_0x3b64db,_0x5f3bcf,_0x5eb8f6);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x2b2781,_0x55e0a8,_0x5b6f37){
this['parent'](_0x2b2781,_0x55e0a8,_0x5b6f37),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x21c94b){
for(k in dynamicClickableEntityDivs)if(k==_0x21c94b)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1f5f38,_0xf155e2,_0x526159){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1f5f38)?(ig['game']['showOverlay']([_0x1f5f38]),$('#'+_0x1f5f38)['find']('[href]')['attr']('href',_0xf155e2)):this['createClickableOutboundLayer'](_0x1f5f38,_0xf155e2,'media/graphics/misc/invisible.png',_0x526159));

},'createClickableOutboundLayer':function(_0x3a6c8b,_0x1d5993,_0x2706be,_0xb93da9){
var _0x26b90e=ig['$new']('div');
_0x26b90e['id']=_0x3a6c8b,document['body']['appendChild'](_0x26b90e),$('#'+_0x26b90e['id'])['css']('float','left'),$('#'+_0x26b90e['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x26b90e['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x26b90e['id'])['css']('position','absolute');
var _0x3b12f1=w/0x2-destW/0x2,_0x183f4b=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x26b90e['id'])['css']('left',this['pos']['x']),$('#'+_0x26b90e['id'])['css']('top',this['pos']['y'])):($('#'+_0x26b90e['id'])['css']('left',_0x3b12f1+this['pos']['x']*multiplier),$('#'+_0x26b90e['id'])['css']('top',_0x183f4b+this['pos']['y']*multiplier)),_0xb93da9?$('#'+_0x26b90e['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1d5993+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2706be+'\x27></a>'):$('#'+_0x26b90e['id'])['html']('<a\x20href=\x27'+_0x1d5993+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2706be+'\x27></a>'),dynamicClickableEntityDivs[_0x3a6c8b]={

},dynamicClickableEntityDivs[_0x3a6c8b]['width']=$('#'+_0x26b90e['id'])['width'](),dynamicClickableEntityDivs[_0x3a6c8b]['height']=$('#'+_0x26b90e['id'])['height'](),dynamicClickableEntityDivs[_0x3a6c8b]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x3a6c8b]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x5a14ce=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x5a14ce['length'];
i++)_0x5a14ce[i]!=this&&(_0x5a14ce[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x207301=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x207301['length'];
i++)_0x207301[i]!=this&&(_0x207301[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x2b2252,_0x58b560,_0x2f375d){
this['parent'](_0x2b2252,_0x58b560,_0x2f375d),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x27efd7,_0x2f8787,_0x11112c,_0xccaf72,_0x35f2f4){
return _0x27efd7={
'x':_0x2f8787,'y':_0x11112c,'width':_0xccaf72,'height':_0x35f2f4,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x27efd7
},this['objects']['push'](_0x27efd7),_0x27efd7;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x30dee9=ig['system']['tick'];
_0x30dee9>0x1/0x3c&&(_0x30dee9=0x1/0x3c),this['updateLocalTween'](_0x30dee9),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3a976f){

}
},'addLocalDelayedCall':function(_0x18e859,_0xb16015){
this['addLocalTweenTo'](null,{

},_0x18e859,this['easeNone'],0x0,_0xb16015);

},'addLocalTweenTo':function(_0xd79a38,_0x6fa271,_0x538229,_0x397277,_0x5bfb3d,_0x347881){
'undefined'==typeof _0x5bfb3d&&(_0x5bfb3d=0x0),'undefined'==typeof _0x397277&&(_0x397277=this['easeNone']),'undefined'==typeof _0x347881&&(_0x347881=null),_0x538229={
'obj':_0xd79a38,'endProperties':_0x6fa271,'duration':_0x538229,'easing':_0x397277,'delay':_0x5bfb3d,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x347881
};
for(var _0x45ffc9 in _0x6fa271)Object['hasOwnProperty']['call'](_0x6fa271,_0x45ffc9)&&(_0x538229['startProperties'][_0x45ffc9]=_0xd79a38[_0x45ffc9],_0x538229['deltaProperties'][_0x45ffc9]=_0x6fa271[_0x45ffc9]-_0xd79a38[_0x45ffc9]);
this['localTweens']['push'](_0x538229);

},'updateLocalTween':function(_0x2e9bb2){
for(var _0x236605=0x0;
_0x236605<this['localTweens']['length'];
_0x236605++){
var _0x586e34=this['localTweens'][_0x236605];
if(0x0<_0x586e34['delay'])_0x586e34['delay']-=_0x2e9bb2;
else{
_0x586e34['elapsed']+=_0x2e9bb2;
for(var _0x2ace9d in _0x586e34['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x586e34['deltaProperties'],_0x2ace9d)){
var _0x1ef0e0=_0x586e34['deltaProperties'][_0x2ace9d],_0x5b936c=_0x586e34['startProperties'][_0x2ace9d],_0xe9251e=_0x586e34['easing'],_0x26c19f=_0x586e34['elapsed']/_0x586e34['duration'];
0x1<_0x26c19f&&(_0x26c19f=0x1),_0x26c19f=_0xe9251e(_0x26c19f),_0x586e34['obj'][_0x2ace9d]=_0x5b936c+_0x1ef0e0*_0x26c19f;

}if(_0x586e34['elapsed']>=_0x586e34['duration']&&(this['localTweens']['splice'](_0x236605,0x1),_0x236605--,_0x586e34['onComplete']))_0x586e34['onComplete']();

}
}
},'quadOut':function(_0xec0d15){
return-_0xec0d15*(_0xec0d15-0x2);

},'quartOut':function(_0x17e296){
return-(--_0x17e296*_0x17e296*_0x17e296*_0x17e296-0x1);

},'backOut':function(_0x3404e9){
return(_0x3404e9-=0x1)*_0x3404e9*(2.70158*_0x3404e9+1.70158)+0x1;

},'easeNone':function(_0x3306b8){
return _0x3306b8;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x179d12=ig['system']['context'];
_0x179d12['fillStyle']='#ffffff',_0x179d12['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x179d12=0x0;
_0x179d12<this['objects']['length'];
_0x179d12++){
var _0x1df841=this['objects'][_0x179d12];
0x1<_0x1df841['alpha']&&(_0x1df841['alpha']=0x1);
if(0x0!=_0x1df841['scaleX']&&0x0!=_0x1df841['scaleY']&&0x0<_0x1df841['alpha'])this[_0x1df841['drawFunctionName']](_0x1df841);

}
}
},'drawLogoShield':function(_0x575bac){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x9999e=this['logoCanvas']['getContext']('2d'),_0x27089c=this['logoCacheSize'],_0x9c02c6=this['logoCacheSize'],_0x149dac=0x0,_0x459d47=0x0;
_0x9999e['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x9999e['save'](),_0x9999e['fillStyle']='#e35026',_0x9999e['beginPath'](),_0x9999e['moveTo'](_0x149dac+0.06*_0x27089c,_0x459d47),_0x9999e['lineTo'](_0x149dac+0.94*_0x27089c,_0x459d47),_0x9999e['lineTo'](_0x149dac+0.86*_0x27089c,_0x459d47+0.89*_0x9c02c6),_0x9999e['lineTo'](_0x149dac+0.5*_0x27089c,_0x459d47+_0x9c02c6),_0x9999e['lineTo'](_0x149dac+0.14*_0x27089c,_0x459d47+0.89*_0x9c02c6),_0x9999e['closePath'](),_0x9999e['fill'](),_0x9999e['fillStyle']='#ee652b',_0x9999e['beginPath'](),_0x9999e['moveTo'](_0x149dac+0.5*_0x27089c,_0x459d47+0.07*_0x9c02c6),_0x9999e['lineTo'](_0x149dac+0.86*_0x27089c,_0x459d47+0.07*_0x9c02c6),_0x9999e['lineTo'](_0x149dac+0.79*_0x27089c,_0x459d47+0.84*_0x9c02c6),_0x9999e['lineTo'](_0x149dac+0.5*_0x27089c,_0x459d47+0.92*_0x9c02c6),_0x9999e['closePath'](),_0x9999e['fill'](),_0x9999e['restore']();

}_0x27089c=_0x575bac['width']*_0x575bac['scaleX'],_0x9c02c6=_0x575bac['height']*_0x575bac['scaleY'],_0x149dac=ig['system']['width']/0x2+_0x575bac['x']-_0x27089c/0x2,_0x459d47=ig['system']['height']/0x2+_0x575bac['y']-_0x9c02c6/0x2,_0x9999e=ig['system']['context'],_0x9999e['globalAlpha']=_0x575bac['alpha'],_0x9999e['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x149dac,_0x459d47,_0x27089c,_0x9c02c6),_0x9999e['globalAlpha']=0x1;

},'drawLetterM':function(_0x1e5edb){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x29d9a9=this['mCanvas']['getContext']('2d'),_0xa0c921=this['logoCacheSize'],_0x231eb0=this['logoCacheSize'],_0x32a119=0x0,_0xbc8ffa=0x0;
_0x29d9a9['save'](),_0x29d9a9['fillStyle']='#ffffff',_0x29d9a9['beginPath'](),_0x29d9a9['moveTo'](_0x32a119+0.25*_0xa0c921,_0xbc8ffa+0.2*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.4*_0xa0c921,_0xbc8ffa+0.2*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.5*_0xa0c921,_0xbc8ffa+0.37*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.6*_0xa0c921,_0xbc8ffa+0.2*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.75*_0xa0c921,_0xbc8ffa+0.2*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.75*_0xa0c921,_0xbc8ffa+0.7*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.6*_0xa0c921,_0xbc8ffa+0.7*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.6*_0xa0c921,_0xbc8ffa+0.45*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.5*_0xa0c921,_0xbc8ffa+0.63*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.4*_0xa0c921,_0xbc8ffa+0.45*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.4*_0xa0c921,_0xbc8ffa+0.7*_0x231eb0),_0x29d9a9['lineTo'](_0x32a119+0.25*_0xa0c921,_0xbc8ffa+0.7*_0x231eb0),_0x29d9a9['closePath'](),_0x29d9a9['fill'](),_0x29d9a9['restore']();

}_0x29d9a9=ig['system']['context'],_0xa0c921=_0x1e5edb['width']*_0x1e5edb['scaleX'],_0x231eb0=_0x1e5edb['height']*_0x1e5edb['scaleY'],_0x32a119=ig['system']['width']/0x2+_0x1e5edb['x']-_0xa0c921/0x2,_0xbc8ffa=ig['system']['height']/0x2+_0x1e5edb['y']-_0x231eb0/0x2,_0x29d9a9['globalAlpha']=_0x1e5edb['alpha'],_0x29d9a9['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x32a119,_0xbc8ffa,_0xa0c921,_0x231eb0),_0x29d9a9['globalAlpha']=0x1;

},'drawText':function(_0x1da184){
if(ig['splashLogoFontLoaded']){
var _0x53da63=ig['system']['context'],_0xd52601=_0x1da184['height']*_0x1da184['scaleY'],_0x36a839=ig['system']['width']/0x2+_0x1da184['x'],_0x28e3fd=ig['system']['height']/0x2+_0x1da184['y'];
_0x53da63['save'](),_0x53da63['globalAlpha']=_0x1da184['alpha'],_0x1da184=Math['round'](0x73/0x98*_0xd52601);
var _0x40b7a8=Math['round'](0x3e/0x98*_0xd52601);
_0x53da63['textAlign']='left',_0x53da63['fillStyle']='#316198',_0x53da63['font']=_0x1da184+'px\x20logofont',_0x53da63_0x53da63['font']=_0x40b7a8+'px\x20logofont',_0x53da63['fillText']('HTML5\x20gaming\x20solutions',_0x36a839-0.02*_0x40b7a8,_0x28e3fd+_0xd52601-0.1*_0x40b7a8),_0x53da63['globalAlpha']=0x1,_0x53da63['restore']();

}
},'drawCover':function(_0x44f82d){
var _0x53549e=ig['system']['context'],_0x11acef=ig['system']['width']/0x2+_0x44f82d['x'],_0x521d1d=ig['system']['height']/0x2+_0x44f82d['y'];
_0x53549e['save'](),_0x53549e['globalAlpha']=_0x44f82d['alpha'],_0x53549e['fillStyle']='#ffffff',_0x53549e['fillRect'](_0x11acef-ig['system']['width']/0x2,_0x521d1d-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0x53549e['globalAlpha']=0x1,_0x53549e['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0xc20c3c=function(_0x4472ef,_0x4c7933){
document['addEventListener']?_0x4472ef['addEventListener']('scroll',_0x4c7933,!0x1):_0x4472ef['attachEvent']('scroll',_0x4c7933);

},_0xeeeabb=function(_0x4b33f7){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x4b33f7)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x147bcf=function(_0x2bfa0a,_0x321549){
_0x2bfa0a['a']['style']['cssText']='max-width:none;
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
font:'+_0x321549+';
';

},_0x5cf81f=function(_0x3345a0){
var _0x2f3cab=_0x3345a0['a']['offsetWidth'],_0x46f0fa=_0x2f3cab+0x64;
return _0x3345a0['f']['style']['width']=_0x46f0fa+'px',_0x3345a0['c']['scrollLeft']=_0x46f0fa,_0x3345a0['b']['scrollLeft']=_0x3345a0['b']['scrollWidth']+0x64,_0x3345a0['g']!==_0x2f3cab?(_0x3345a0['g']=_0x2f3cab,!0x0):!0x1;

},_0xcd17c5=function(_0x1d07ee,_0x4cd46b){
function _0x2c5304(){
var _0x4f9223=_0x9040c;
_0x5cf81f(_0x4f9223)&&_0x4f9223['a']['parentNode']&&_0x4cd46b(_0x4f9223['g']);

}var _0x9040c=_0x1d07ee;
_0xc20c3c(_0x1d07ee['b'],_0x2c5304),_0xc20c3c(_0x1d07ee['c'],_0x2c5304),_0x5cf81f(_0x1d07ee);

},_0xbd4aa0=function(_0x388aa2,_0x505cc8){
var _0x3f2238=_0x505cc8||{

};
this['family']=_0x388aa2,this['style']=_0x3f2238['style']||'normal',this['weight']=_0x3f2238['weight']||'normal',this['stretch']=_0x3f2238['stretch']||'normal';

},_0x418fb9=function(){
return null===_0x265920&&(_0x265920=!!document['fonts']),_0x265920;

},_0x304065=function(){
if(null===_0x476a38){
var _0x239f0b=document['createElement']('div');
try{
_0x239f0b['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x261272){

}_0x476a38=''!==_0x239f0b['style']['font'];

}return _0x476a38;

},_0x5448e6=function(_0x29c566,_0x368087){
return[_0x29c566['style'],_0x29c566['weight'],_0x304065()?_0x29c566['stretch']:'','100px',_0x368087]['join']('\x20');

},_0x45a98e=null,_0x24b0ad=null,_0x476a38=null,_0x265920=null;
_0xbd4aa0['prototype']['load']=function(_0x10d84c,_0x1b27cb){
var _0x53d3a9=this,_0x39b906=_0x10d84c||'BESbswy',_0x8896ba=0x0,_0x1ace34=_0x1b27cb||0xbb8,_0xda0306=new Date()['getTime']();
return new Promise(function(_0x416633,_0x249a66){
var _0x15861f;
if(_0x15861f=_0x418fb9())null===_0x24b0ad&&(_0x418fb9()&&/Apple/['test'](window['navigator']['vendor'])?(_0x15861f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x24b0ad=!!_0x15861f&&0x25b>parseInt(_0x15861f[0x1],0xa)):_0x24b0ad=!0x1),_0x15861f=!_0x24b0ad;
if(_0x15861f){
_0x15861f=new Promise(function(_0x1f451f,_0x1f2d13){
function _0x22a6ff(){
new Date()['getTime']()-_0xda0306>=_0x1ace34?_0x1f2d13(Error(''+_0x1ace34+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x5448e6(_0x53d3a9,'\x22'+_0x53d3a9['family']+'\x22'),_0x39b906)['then'](function(_0x4043f5){
0x1<=_0x4043f5['length']?_0x1f451f():setTimeout(_0x22a6ff,0x19);

},_0x1f2d13);

}_0x22a6ff();

});
var _0x2ea950=new Promise(function(_0x227aeb,_0x25ce1a){
_0x8896ba=setTimeout(function(){
_0x25ce1a(Error(''+_0x1ace34+'ms\x20timeout\x20exceeded'));

},_0x1ace34);

});
Promise['race']([_0x2ea950,_0x15861f])['then'](function(){
clearTimeout(_0x8896ba),_0x416633(_0x53d3a9);

},_0x249a66);

}else{
var _0x3c74c1=function(){
function _0x3ebd3f(){
var _0x289705;
if(_0x289705=-0x1!=_0x2463a9&&-0x1!=_0x2c2bb4||-0x1!=_0x2463a9&&-0x1!=_0x7161bb||-0x1!=_0x2c2bb4&&-0x1!=_0x7161bb)(_0x289705=_0x2463a9!=_0x2c2bb4&&_0x2463a9!=_0x7161bb&&_0x2c2bb4!=_0x7161bb)||(null===_0x45a98e&&(_0x289705=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x45a98e=!!_0x289705&&(0x218>parseInt(_0x289705[0x1],0xa)||0x218===parseInt(_0x289705[0x1],0xa)&&0xb>=parseInt(_0x289705[0x2],0xa))),_0x289705=_0x45a98e&&(_0x2463a9==_0x3d553a&&_0x2c2bb4==_0x3d553a&&_0x7161bb==_0x3d553a||_0x2463a9==_0x49cea2&&_0x2c2bb4==_0x49cea2&&_0x7161bb==_0x49cea2||_0x2463a9==_0x2337ea&&_0x2c2bb4==_0x2337ea&&_0x7161bb==_0x2337ea)),_0x289705=!_0x289705;
_0x289705&&(_0x274dfd['parentNode']&&_0x274dfd['parentNode']['removeChild'](_0x274dfd),clearTimeout(_0x8896ba),_0x416633(_0x53d3a9));

}function _0x49087a(){
if(new Date()['getTime']()-_0xda0306>=_0x1ace34)_0x274dfd['parentNode']&&_0x274dfd['parentNode']['removeChild'](_0x274dfd),_0x249a66(Error(''+_0x1ace34+'ms\x20timeout\x20exceeded'));
else{
var _0x57ea58=document['hidden'];
if(!0x0===_0x57ea58||void 0x0===_0x57ea58)_0x2463a9=_0x3fe7ac['a']['offsetWidth'],_0x2c2bb4=_0x346e9a['a']['offsetWidth'],_0x7161bb=_0x18d1e8['a']['offsetWidth'],_0x3ebd3f();
_0x8896ba=setTimeout(_0x49087a,0x32);

}
}var _0x3fe7ac=new _0xeeeabb(_0x39b906),_0x346e9a=new _0xeeeabb(_0x39b906),_0x18d1e8=new _0xeeeabb(_0x39b906),_0x2463a9=-0x1,_0x2c2bb4=-0x1,_0x7161bb=-0x1,_0x3d553a=-0x1,_0x49cea2=-0x1,_0x2337ea=-0x1,_0x274dfd=document['createElement']('div');
_0x274dfd['dir']='ltr',_0x147bcf(_0x3fe7ac,_0x5448e6(_0x53d3a9,'sans-serif')),_0x147bcf(_0x346e9a,_0x5448e6(_0x53d3a9,'serif')),_0x147bcf(_0x18d1e8,_0x5448e6(_0x53d3a9,'monospace')),_0x274dfd['appendChild'](_0x3fe7ac['a']),_0x274dfd['appendChild'](_0x346e9a['a']),_0x274dfd['appendChild'](_0x18d1e8['a']),document['body']['appendChild'](_0x274dfd),_0x3d553a=_0x3fe7ac['a']['offsetWidth'],_0x49cea2=_0x346e9a['a']['offsetWidth'],_0x2337ea=_0x18d1e8['a']['offsetWidth'],_0x49087a(),_0xcd17c5(_0x3fe7ac,function(_0x2a42f3){
_0x2463a9=_0x2a42f3,_0x3ebd3f();

}),_0x147bcf(_0x3fe7ac,_0x5448e6(_0x53d3a9,'\x22'+_0x53d3a9['family']+'\x22,sans-serif')),_0xcd17c5(_0x346e9a,function(_0x5cd98a){
_0x2c2bb4=_0x5cd98a,_0x3ebd3f();

}),_0x147bcf(_0x346e9a,_0x5448e6(_0x53d3a9,'\x22'+_0x53d3a9['family']+'\x22,serif')),_0xcd17c5(_0x18d1e8,function(_0x51e432){
_0x7161bb=_0x51e432,_0x3ebd3f();

}),_0x147bcf(_0x18d1e8,_0x5448e6(_0x53d3a9,'\x22'+_0x53d3a9['family']+'\x22,monospace'));

};
document['body']?_0x3c74c1():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x950278(){
document['removeEventListener']('DOMContentLoaded',_0x950278),_0x3c74c1();

}):document['attachEvent']('onreadystatechange',function _0x3dc6d3(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x3dc6d3),_0x3c74c1();

});

}
});

},'object'===typeof module?module['exports']=_0xbd4aa0:(window['FontFaceObserver']=_0xbd4aa0,window['FontFaceObserver']['prototype']['load']=_0xbd4aa0['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0xbd4aa0=document['createElement']('style'),_0xbd4aa0['type']='text/css',_0xbd4aa0['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0xbd4aa0),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-text')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonText=EntityButton['extend']({
'text':'BUTTON','idleColor':{
'fill':'#fff','shadow':'#2AB2D1'
},'clickColor':{
'fill':'#8FDAFF','shadow':'#2AB2D1'
},'correctColor':{
'fill':'#0FCABF','shadow':'#0C9187'
},'wrongColor':{
'fill':'#EA3F68','shadow':'#D13047'
},'answerSymbol':!0x1,'circle':{
'radius':0x32,'colorFill':'#573B63','textString':'A','colorTextString':'#fff'
},'radiusButtonShape':0xa,'fillColor':'#0077cc','shadowColor':'#000','size':new Vector2(0xf3,0x49),'name':'button-text','clickCallBack':null,'clickCallBackContext':null,'enabled':!0x0,'clickPos':0x0,'timeCount':0x0,'fontSize':0x37,'fontColor':'#fff','zIndex':0x4c,'textString':null,'init':function(_0xb75e6c,_0x350c86,_0x1fd3cc){
this['parent'](_0xb75e6c,_0x350c86,_0x1fd3cc);

},'clicked':function(){
this['enabled']&&(this['enabled']=!0x1,this['fillColor']='#0568af',this['clickPos']=0xa);

},'update':function(){
this['parent'](),!0x1==this['enabled']&&(this['timeCount']++,0x28<this['timeCount']&&this['clickCallBack']&&this['clickCallBack']['apply'](this['clickCallBackContext'],[this['name']]));

},'draw':function(){
this['drawBGWindow'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),this['drawString'](this['pos']['x'],this['pos']['y'],this['textString'],this['fontColor']),this['answerSymbol']&&this['drawCicrcleText'](this['pos']['x']+0.15*this['size']['x'],this['pos']['y']+0.48*this['size']['y'],this['circle']['radius'],this['circle']['colorFill'],this['circle']['textString'],this['circle']['colorTextString']),this['parent']();

},'drawBGWindow':function(_0x231d20,_0x1b1fd2,_0x44f77a,_0x589257){
var _0x38ccc8=ig['system']['context'];
_0x38ccc8['save'](),_0x38ccc8['fillStyle']=this['shadowColor'],ig['game']['createRoundRect'](_0x231d20,_0x1b1fd2+0xa,_0x44f77a,_0x589257,this['radiusButtonShape']),_0x38ccc8['fill'](),_0x38ccc8['fillStyle']=this['fillColor'],ig['game']['createRoundRect'](_0x231d20,_0x1b1fd2,_0x44f77a,_0x589257,this['radiusButtonShape']),_0x38ccc8['fill'](),_0x38ccc8['restore']();

},'drawCicrcleText':function(_0x1ddead,_0xa42ed5,_0x5684bd,_0x5475cc,_0x512be0,_0x42fccd){
var _0x1004bd=ig['system']['context'];
_0x5684bd=0x0>=_0x5684bd?0.4*this['size']['y']:_0x5684bd,_0x1004bd['save'](),_0x1004bd['beginPath'](),_0x1004bd['arc'](_0x1ddead,_0xa42ed5,_0x5684bd,0x0,0x2*Math['PI']),_0x1004bd['fillStyle']=_0x5475cc,_0x1004bd['fill'](),_0x1004bd['fillStyle']=_0x42fccd,_0x1004bd['textAlign']='center',_0x1004bd['fillText'](_0x512be0,_0x1ddead,_0xa42ed5+0.3*_0x5684bd),_0x1004bd['restore']();

},'drawString':function(_0x4bf8ab,_0x4cb3e3,_0x50b2d9,_0xd57873){
var _0x3f342d,_0x564c34;
_0x3f342d=_0x50b2d9,'number'==typeof this['textString']&&(_0x3f342d=this['textString']['toString']()),_0x564c34=0.9*this['size']['x'],_0x50b2d9=new ig['Textwrapper'](this['fontSize'],'main-regular');
var _0x1ab7d8=_0x50b2d9['wrapText'](_0x3f342d,_0x564c34);
0x1==_0x1ab7d8['length']?(_0x50b2d9['textFontSize']=this['fontSize'],_0x3f342d=0.5*this['size']['x'],_0x564c34=0.6*this['size']['y']):0x2==_0x1ab7d8['length']?(_0x50b2d9['textFontSize']=this['fontSize']-0x4,_0x3f342d=0.5*this['size']['x'],_0x564c34=0.6*this['size']['y']):(_0x50b2d9['textFontSize']=this['fontSize']-0x8,_0x3f342d=0.5*this['size']['x'],_0x564c34=0.3*this['size']['y']),_0x50b2d9['textAlign']='center',_0x50b2d9['textBaseline']='alphabetic',_0x50b2d9['textLineHeight']=0.9*_0x50b2d9['textFontSize'],_0x50b2d9['textSpacing']=0x1,ig['system']['context']['fillStyle']=_0xd57873,_0x50b2d9['drawTextList'](_0x1ab7d8,_0x4bf8ab+_0x3f342d,_0x4cb3e3+_0x564c34);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/sound_btn.png',0x91,0x9b),'zIndex':0x2711,'size':{
'x':0x91,'y':0x9b
},'mutetest':!0x1,'name':'soundtest','init':function(_0x3dc46f,_0x117ceb,_0x5e2864){
this['parent'](_0x3dc46f,_0x117ceb,_0x5e2864),ig['global']['wm']||(this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['refreshToggleButton']());

},'draw':function(){
this['parent']();

},'refreshToggleButton':function(){
this['currentAnim']=0x0<ig['game']['sessionData']['sound']?this['anims']['on']:this['anims']['off'];

},'clicked':function(){
console['log']('pressed'),0x0<ig['game']['sessionData']['sound']?(ig['game']['sessionData']['sound']=0x0,ig['game']['sessionData']['music']=0x0):(ig['game']['sessionData']['sound']=0x1,ig['game']['sessionData']['music']=0x1),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sessionData']['sound']),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['sessionData']['music']),ig['game']['saveAll'](),this['refreshToggleButton']();

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.black-screen')['requires']('impact.entity')['defines'](function(){
EntityBlackScreen=ig['Entity']['extend']({
'from':null,'to':null,'alpha':0x0,'isFadeIn':!0x0,'callback':null,'callbackContext':null,'init':function(_0x2a4b07,_0x2b0491,_0x302738){
this['parent'](_0x2a4b07,_0x2b0491,_0x302738),!0x1==this['isFadeIn']?(this['alpha']=0x1,this['tween']({
'alpha':0x0
},0.3,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':this['fadeOut']['bind'](this),'delay':0.05
})['start']()):this['tween']({
'alpha':0x1
},0.3,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':this['fadeOut']['bind'](this)
})['start']();

},'fadeOut':function(){
this['callback']&&this['callback']['apply'](this['callbackContext']),this['isFadeIn']?'LevelGame'==this['to']?ig['game']['director']['jumpTo'](LevelGame):'LevelResult'==this['to']?ig['game']['director']['jumpTo'](LevelResult):'LevelMainMenu'==this['to']&&ig['game']['director']['jumpTo'](LevelMainMenu):this['kill']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x278fd3=ig['system']['context'];
_0x278fd3['save'](),_0x278fd3['fillStyle']='#000',_0x278fd3['globalAlpha']=this['alpha'],_0x278fd3['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x278fd3['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.main-menu-control')['requires']('impact.entity','game.entities.buttons.button-text','game.entities.buttons.button-sound','game.entities.black-screen')['defines'](function(){
EntityMainMenuControl=ig['Entity']['extend']({
'imgBGCover':new ig['Image']('media/graphics/sprites/bg_title.png'),'imgBG':new ig['Image']('media/graphics/splash/splash.png'),'imgTitle':new ig['Image']('media/graphics/sprites/pic-logo.png'),'imgSoundOn':new ig['Image']('media/graphics/sprites/btn-sound-on.png'),'imgSoundOff':new ig['Image']('media/graphics/sprites/btn-sound-off.png'),'imgBtnEmpty':new ig['Image']('media/graphics/sprites/btn-empty.png'),'enabled':!0x0,'init':function(_0x343c4e,_0x2b77e9,_0x18cca9){
this['parent'](_0x343c4e,_0x2b77e9,_0x18cca9),ig['game']['spawnEntity'](EntityButtonImage,-0xa0,0x50,{
'pathImage':this['imgBtnEmpty']['path'],'clickCallBackContext':this,'clickCallBack':this['onPlay'],'name':'btn-play','zIndex':this['zIndex']+0x1,'mother':this,'anchorType':'middle-center','textString':_STRINGS['Game']['play'],'forAnswer':!0x1,'fontSize':0x50,'offsetText':{
'x':0xa0,'y':0x64
}
}),ig['game']['spawnEntity'](ig['FullscreenButton'],0x1e,0x1e,{
'enterImage':new ig['Image']('media/graphics/sprites/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/sprites/exit-fullscreen.png')
}),ig['game']['spawnEntity'](EntityButtonMoreGames,-0x122,0x12c,{
'anchorType':'center-middle','textString':_STRINGS['Game']['moregames'],'fontSize':0x50,'offsetText':{
'x':0x13a,'y':0x64
}
}),this['btnSound']=ig['game']['spawnEntity'](EntityButtonImage,-0xaa,0x1e,{
'anchorType':'top-right','clickCallBackContext':this,'clickCallBack':this['soundClick'],'name':'btn-sound','pathImage':this['imgSoundOn']['path'],'zIndex':this['zIndex']+0x1
}),this['refreshToggleButton'](),ig['game']['loadFromMain']?ig['game']['loadFromMain']=!0x1:ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0,{
'isFadeIn':!0x1,'zIndex':this['zIndex']+0x3e8
});

},'soundClick':function(){
console['log']('sound\x20click'),0x0<ig['game']['sessionData']['sound']?(ig['game']['sessionData']['sound']=0x0,ig['game']['sessionData']['music']=0x0):(ig['game']['sessionData']['sound']=0x1,ig['game']['sessionData']['music']=0.8),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sessionData']['sound']),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['sessionData']['music']),ig['game']['saveAll'](),this['refreshToggleButton']();

},'refreshToggleButton':function(){
0x0<ig['game']['sessionData']['sound']?this['btnSound']['swapImage'](this['imgSoundOn']):this['btnSound']['swapImage'](this['imgSoundOff']);

},'onPlay':function(){
this['enabled']&&(this['enabled']=!0x1,ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0,{
'to':'LevelGame'
}));

},'draw':function(){
var _0x204502=ig['system']['context'],_0x4e40fc=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x2e564e=ig['responsive'];
Math['max'](_0x2e564e['width']/0x500,_0x2e564e['height']/0x2d0),this['drawBG'](_0x204502,0x0,0x0,ig['system']['width'],ig['system']['height'],'#ffca23'),ig['responsive']['drawScaledImage'](this['imgBGCover'],_0x4e40fc['x'],_0x4e40fc['y'],1.5,1.5,0.5,0.525),ig['responsive']['drawScaledImage'](this['imgTitle'],_0x4e40fc['x'],_0x4e40fc['y']-0xc8,0x1,0x1,0.5,0.5),this['parent']();

},'drawBG':function(_0x50e669,_0x549521,_0x210211,_0x5d9ce2,_0x444b24,_0x10659b){
_0x50e669['save'](),_0x50e669['fillStyle']=_0x10659b,_0x50e669['fillRect'](_0x549521,_0x210211,_0x5d9ce2,_0x444b24),_0x50e669['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.main-menu')['requires']('impact.image','game.entities.controller.main-menu-control')['defines'](function(){
LevelMainMenu={
'entities':[{
'type':'EntityMainMenuControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-image')['requires']('game.entities.buttons.button','plugins.data.vector','plugins.textwrapper')['defines'](function(){
EntityButtonImage=EntityButton['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x27,0x2c),'fillColor':null,'zIndex':0x4c,'img':null,'isClicked':!0x1,'timerPause':0xa,'clickCallBack':null,'clickCallBackContext':null,'mother':null,'name':'button-image','textString':null,'fontSize':0x3c,'buttonScale':0x1,'_buttonScale':{
'default':0x1,'min':0.9,'current':0x1
},'imgScale':0x1,'offSet':{
'x':0x0,'y':0x0
},'bolUpdateSize':!0x1,'isShow':!0x0,'enabled':!0x0,'forAnswer':!0x0,'sfxButton':'click','offsetText':{
'x':0x0,'y':0x0
},'init':function(_0x43608f,_0xd2b0af,_0x54ff47){
this['parent'](_0x43608f,_0xd2b0af,_0x54ff47),this['img']=new ig['Image'](_0x54ff47['pathImage']),this['_buttonScale']['default']=this['buttonScale'],this['size']=new Vector2(this['img']['width']*this['_buttonScale']['default']*this['imgScale'],this['img']['height']*this['_buttonScale']['default']*this['imgScale']);

},'swapImage':function(_0x5c8013){
this['img']=_0x5c8013;

},'draw':function(){
if(this['isShow']){
this['parent']();
var _0x377049=ig['system']['context'];
_0x377049['save'](),_0x377049['drawImage'](this['img']['data'],0x0,0x0,this['img']['width'],this['img']['height'],this['pos']['x']+this['img']['width']*this['imgScale']*(0x1-this['_buttonScale']['current'])/0x2,this['pos']['y']+this['img']['height']*this['imgScale']*(0x1-this['_buttonScale']['current'])/0x2,this['img']['width']*this['_buttonScale']['current']*this['imgScale'],this['img']['height']*this['_buttonScale']['current']*this['imgScale']);
if(null!=this['textString']){
if(this['forAnswer']){
var _0x36b616,_0x20d371;
_0x36b616=this['textString'],'number'==typeof this['textString']&&(_0x36b616=this['textString']['toString']()),_0x20d371=0.9*this['img']['width'];
var _0x3e8673=new ig['Textwrapper'](this['fontSize'],'main-bold'),_0x3a54c0=_0x3e8673['wrapText'](_0x36b616,_0x20d371);
0x1==_0x3a54c0['length']?(_0x3e8673['textFontSize']=this['fontSize'],_0x36b616=0.5*this['img']['width'],_0x20d371=0.6*this['img']['height']):0x2==_0x3a54c0['length']?(_0x3e8673['textFontSize']=this['fontSize']-0x4,_0x36b616=0.5*this['img']['width'],_0x20d371=0.4*this['img']['height']):(_0x3e8673['textFontSize']=this['fontSize']-0x8,_0x36b616=0.5*this['img']['width'],_0x20d371=0.3*this['img']['height']),_0x3e8673['textAlign']='center',_0x3e8673['textBaseline']='alphabetic',_0x3e8673['textLineHeight']=0.9*_0x3e8673['textFontSize'],_0x3e8673['textSpacing']=0x1,ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['textAlign']='left',_0x3e8673['drawTextList'](_0x3a54c0,this['pos']['x']+_0x36b616+this['offsetText']['x'],this['pos']['y']+_0x20d371+this['offsetText']['y']);

}else _0x20d371=0.9*this['img']['width'],_0x3e8673=new ig['Textwrapper'](this['fontSize'],'main-bold'),_0x3a54c0=_0x3e8673['wrapText'](this['textString'],_0x20d371),_0x3e8673['textAlign']='center',_0x3e8673['textLineHeight']=0.9*_0x3e8673['textFontSize'],_0x3e8673['textSpacing']=0x1,ig['system']['context']['fillStyle']='#ffffff',_0x3e8673['drawTextList'](_0x3a54c0,this['pos']['x']+this['offsetText']['x'],this['pos']['y']+this['offsetText']['y']);

}_0x377049['restore']();

}
},'update':function(){
this['parent'](),!0x1==this['bolUpdateSize']&&this['img']['loaded']&&(this['size']=new Vector2(this['img']['width']*this['_buttonScale']['current']*this['imgScale'],this['img']['height']*this['_buttonScale']['current']*this['imgScale']),this['bolUpdateSize']=!0x0),this['isClicked']&&(this['_buttonScale']['current']>this['_buttonScale']['min']&&(this['_buttonScale']['current']-=0.1),this['timerPause']--,0x0==this['timerPause']&&(this['isClicked']=!0x1,ig['game']['tweening']=!0x1,this['clickCallBack']['apply'](this['clickCallBackContext'],[this['name']]),this['_buttonScale']['current']=this['_buttonScale']['default'],this['timerPause']=0xa));

},'changeImage':function(_0xbeb89d){
this['img']=new ig['Image'](_0xbeb89d);

},'clicked':function(){
if((this['mother']&&this['mother']['enabled']||null==this['mother']&&this['isShow'])&&!0x1==ig['game']['tweening']&&!0x1==this['isClicked'])this['parent'](),ig['soundHandler']['sfxPlayer']['play'](this['sfxButton']),this['isClicked']=ig['game']['tweening']=!0x0;

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.question-number')['requires']('impact.entity')['defines'](function(){
EntityQuestionNumber=ig['Entity']['extend']({
'sprite':new ig['AnimationSheet']('media/graphics/sprites/ban_questionnumber.png',0x143,0x68),'size':{
'x':0x143,'y':0x68
},'numQuestion':0x0,'fontSize':0x1d,'zIndex':0x14,'init':function(_0x2086b1,_0x3f139d,_0x5d2518){
ig['global']['wm']||(this['parent'](_0x2086b1,_0x3f139d,_0x5d2518),this['anims']['idle']=new ig['Animation'](this['sprite'],0x1,[0x0],!0x1),this['currentAnim']=this['anims']['idle']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x55b8f7=ig['system']['context'];
_0x55b8f7['save'](),_0x55b8f7['font']=this['fontSize']+'px\x20pier-regular',_0x55b8f7['textAlign']='center',_0x55b8f7['textBaseline']='middle',_0x55b8f7['fillStyle']='white',_0x55b8f7['fillText'](_STRINGS['Game']['question']+'\x20'+(this['numQuestion']+0x1),this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2),_0x55b8f7['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.score-board')['requires']('impact.entity')['defines'](function(){
EntityScoreBoard=ig['Entity']['extend']({
'size':{
'x':0xb9,'y':0x50
},'score':0x0,'maxScore':0x1e,'fontsize':0x28,'fillColor':'#573B63','shadowColor':'#3F2C49','textColor':'white','zIndex':0x14,'init':function(_0x4f6eda,_0x2e3d0a,_0x1ff246){
ig['global']['wm']||this['parent'](_0x4f6eda,_0x2e3d0a,_0x1ff246);

},'setMaxScore':function(_0x1c3360){
this['maxScore']=_0x1c3360;

},'setScore':function(_0x590d61){
this['score']=_0x590d61;

},'addScore':function(_0x43f086){
this['score']+=_0x43f086;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x3b1d3a=ig['system']['context'];
_0x3b1d3a['save'](),ig['game']['createRoundRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y'],0xc),_0x3b1d3a['fillStyle']=this['shadowColor'],_0x3b1d3a['fill'](),ig['game']['createRoundRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']-0x5,0xc),_0x3b1d3a['fillStyle']=this['fillColor'],_0x3b1d3a['fill'](),_0x3b1d3a['font']=this['fontsize']+'px\x20pier-regular',_0x3b1d3a['textAlign']='center',_0x3b1d3a['textBaseline']='middle',_0x3b1d3a['fillStyle']=this['textColor'],_0x3b1d3a['fillText'](this['score']+'/'+this['maxScore'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2),_0x3b1d3a['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.picture-window')['requires']('impact.entity')['defines'](function(){
EntityPictureWindow=ig['Entity']['extend']({
'image':null,'size':{
'x':0x1a4,'y':0x112
},'sizeWindowPicture':{
'x':0x186,'y':0xdc
},'scale':0x1,'imgTV':new ig['Image']('media/graphics/sprites/game_tv.png'),'init':function(_0x36e145,_0x4eea3d,_0xe4ecdc){
ig['global']['wm']||(this['parent'](_0x36e145,_0x4eea3d,_0xe4ecdc),this['setPicture'](new ig['Image']('media/graphics/sprites/pic-logo.png')));

},'setPicture':function(_0x444d84){
this['image']=_0x444d84;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
if(null!=this['image']){
var _0x1cf8ca=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
ig['responsive']['drawScaledImage'](this['imgTV'],_0x1cf8ca['x'],_0x1cf8ca['y'],this['scale'],this['scale'],0.5,0.5),_0x1cf8ca=ig['system']['context'],_0x1cf8ca['save'](),this['roundRectMask'](_0x1cf8ca,-(0.5*this['size']['x']*this['scale'])+this['pos']['x']+0xd*this['scale'],-(0.5*this['size']['y']*this['scale'])+this['pos']['y']+0xd*this['scale'],this['sizeWindowPicture']['x']*this['scale'],this['sizeWindowPicture']['y']*this['scale'],0x2),_0x1cf8ca['drawImage'](this['image']['data'],0x0,0x0,this['image']['width'],this['image']['height'],-(0.5*this['size']['x']*this['scale'])+this['pos']['x']+0xd*this['scale'],-(0.5*this['size']['y']*this['scale'])+this['pos']['y']+0xd*this['scale'],this['sizeWindowPicture']['x']*this['scale'],this['sizeWindowPicture']['y']*this['scale']),_0x1cf8ca['restore']();

}
},'roundRectMask':function(_0x5c8514,_0xb42529,_0x419b6a,_0x44251a,_0x245b85,_0x40303b){
'undefined'===typeof _0x40303b&&(_0x40303b=0x3),ig['game']['createRoundRect'](_0xb42529,_0x419b6a,_0x44251a,_0x245b85,_0x40303b),_0x5c8514['clip']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.question-window')['requires']('impact.entity')['defines'](function(){
EntityQuestionWindow=ig['Entity']['extend']({
'fillColor':'#0FCABF','shadowColor':'#0C9187','size':{
'x':0x3e8,'y':0xc8
},'offSet':{
'x':0x0,'y':0x3
},'fontHeight':0x0,'fontColor':'#ffffff','fontSize':0x14,'textoffset':{
'x':0x0,'y':0x0
},'textString':'','textMaxLine':0x4,'maxWidthQuestion':0x3e8,'init':function(_0x19ddb2,_0x42421f,_0x406eb4){
ig['global']['wm']||(this['parent'](_0x19ddb2,_0x42421f,_0x406eb4),0x0==this['fontHeight']&&(this['fontHeight']=this['fontSize']));

},'update':function(){
this['parent']();

},'drawString':function(_0x158c6b,_0x31be7f){
var _0x3b7fa9=new ig['Textwrapper'](this['fontSize'],'main-regular');
_0x3b7fa9['textLineHeight']=this['fontHeight'],_0x3b7fa9['textSpacing']=0x1,_0x3b7fa9['textAlign']='center';
var _0x532975=_0x3b7fa9['wrapText'](_0x158c6b,this['maxWidthQuestion']);
ig['system']['context']['fillStyle']=_0x31be7f,ig['system']['context']['textAlign']='left',_0x3b7fa9['drawTextList'](_0x532975,this['pos']['x']-this['textoffset']['x'],this['pos']['y']-this['textoffset']['y']+(this['textMaxLine']-_0x532975['length'])*this['fontHeight']/0x2);

},'draw':function(){
var _0x1327ec=ig['system']['context'];
_0x1327ec['save'](),ig['game']['createRoundRect'](this['pos']['x'],this['pos']['y']+0xa,this['size']['x'],this['size']['y']-0xa,0xc),_0x1327ec['fillStyle']=this['shadowColor'],_0x1327ec['fill'](),ig['game']['createRoundRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']-0x5,0xc),_0x1327ec['fillStyle']=this['fillColor'],_0x1327ec['fill'](),this['drawString'](this['textString'],this['fontColor']),_0x1327ec['restore'](),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.answer-window')['requires']('impact.entity')['defines'](function(){
EntityAnswerWindow=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'idleColor':{
'fill':'#fff','shadow':'#2AB2D1'
},'clickColor':{
'fill':'#8FDAFF','shadow':'#2AB2D1'
},'correctColor':{
'fill':'#0FCABF','shadow':'#0C9187'
},'wrongColor':{
'fill':'#EA3F68','shadow':'#D13047'
},'answerSymbol':!0x1,'circle':{
'radius':0x32,'colorFill':'#573B63','textString':'A','colorTextString':'#fff'
},'radiusButtonShape':0xa,'fillColor':'#0077cc','shadowColor':'#000','size':{
'x':0xf3,'y':0x49
},'name':'button-text','clickCallBack':null,'clickCallBackContext':null,'enabled':!0x0,'clickPos':0x0,'timeCount':0x0,'fontSize':0x37,'fontColor':'#000','zIndex':0x4c,'textString':null,'countCheck':0x0,'init':function(_0x44dd34,_0x410a4d,_0x2c0dcd){
this['parent'](_0x44dd34,_0x410a4d,_0x2c0dcd),this['setColor'](this['idleColor']);

},'clicking':function(){

},'released':function(){

},'clicked':function(){
this['mother']&&this['mother']['enabled']&&(this['isClicked']=!0x0);

},'setColor':function(_0x4e8c1f){
this['fillColor']=_0x4e8c1f['fill'],this['shadowColor']=_0x4e8c1f['shadow'];

},'update':function(){
this['parent'](),this['isClicked']&&(this['isClicked']=!0x1,this['delayCheck']=!0x0,this['clickCallBack']&&this['clickCallBack']['apply'](this['clickCallBackContext'],[this['name']])),this['animationDelayCheck']();

},'animationDelayCheck':function(){
this['delayCheck']?(this['countCheck']++,0x1<=this['countCheck']&&(this['countCheck']=0x0,this['delayCheck']=!0x1,this['isAnimAnswer']=!0x0)):this['isAnimAnswer']?(this['countCheck']++,0x0==this['countCheck']%0xa&&(this['fillColor']==this['idleColor']['fill']?0x1==this['idx']?this['setColor'](this['correctColor']):this['setColor'](this['wrongColor']):this['setColor'](this['idleColor'])),0x28<=this['countCheck']&&(this['countCheck']=0x0,this['isAnimAnswer']=!0x1,0x1==this['idx']?this['setColor'](this['correctColor']):this['setColor'](this['wrongColor']),this['delayChangeQuestion']=!0x0)):this['delayChangeQuestion']&&(this['countCheck']++,0x1e<=this['countCheck']&&(this['mother']['changeQuestion'](),this['delayChangeQuestion']=!0x1,this['countCheck']=0x0));

},'draw':function(){
this['drawBGWindow'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),this['drawString'](this['pos']['x'],this['pos']['y'],this['textString'],this['fontColor']),this['answerSymbol']&&this['drawCicrcleText'](this['pos']['x']+0.15*this['size']['x'],this['pos']['y']+0.48*this['size']['y'],this['circle']['radius'],this['circle']['colorFill'],this['circle']['textString'],this['circle']['colorTextString']),this['parent']();

},'drawBGWindow':function(_0x492abc,_0x240a13,_0x30f962,_0x49b6e7){
var _0x441f13=ig['system']['context'];
_0x441f13['save'](),_0x441f13['fillStyle']=this['shadowColor'],ig['game']['createRoundRect'](_0x492abc,_0x240a13+0xa,_0x30f962,_0x49b6e7,this['radiusButtonShape']),_0x441f13['fill'](),_0x441f13['fillStyle']=this['fillColor'],ig['game']['createRoundRect'](_0x492abc,_0x240a13,_0x30f962,_0x49b6e7,this['radiusButtonShape']),_0x441f13['fill'](),_0x441f13['restore']();

},'drawCicrcleText':function(_0x2e7d31,_0x5abb4f,_0x3c8b11,_0x10ba87,_0x4ff9ef,_0x439593){
var _0xc7f8cd=ig['system']['context'];
_0x3c8b11=0x0>=_0x3c8b11?0.4*this['size']['y']:_0x3c8b11,_0xc7f8cd['save'](),_0xc7f8cd['beginPath'](),_0xc7f8cd['arc'](_0x2e7d31,_0x5abb4f,_0x3c8b11,0x0,0x2*Math['PI']),_0xc7f8cd['fillStyle']=_0x10ba87,_0xc7f8cd['fill'](),_0xc7f8cd['fillStyle']=_0x439593,_0xc7f8cd['textAlign']='center',_0xc7f8cd['fillText'](_0x4ff9ef,_0x2e7d31,_0x5abb4f+0.3*_0x3c8b11),_0xc7f8cd['restore']();

},'drawString':function(_0x1dc983,_0x1ef36d,_0x8bfdbd,_0x35b3df){
var _0x79aeb1,_0x55e9fe;
_0x79aeb1=_0x8bfdbd,'number'==typeof this['textString']&&(_0x79aeb1=this['textString']['toString']()),_0x55e9fe=0.8*this['size']['x'],_0x8bfdbd=new ig['Textwrapper'](this['fontSize'],'main-regular');
var _0x4874b2=_0x8bfdbd['wrapText'](_0x79aeb1,_0x55e9fe);
0x1==_0x4874b2['length']?(_0x8bfdbd['textFontSize']=this['fontSize'],_0x79aeb1=0.53*this['size']['x'],_0x55e9fe=0.6*this['size']['y']):0x2==_0x4874b2['length']?(_0x8bfdbd['textFontSize']=this['fontSize']-0x4,_0x79aeb1=0.53*this['size']['x'],_0x55e9fe=0.52*this['size']['y']):(_0x8bfdbd['textFontSize']=this['fontSize']-0x8,_0x79aeb1=0.53*this['size']['x'],_0x55e9fe=0.3*this['size']['y']),_0x8bfdbd['textAlign']='center',_0x8bfdbd['textBaseline']='alphabetic',_0x8bfdbd['textLineHeight']=0.9*_0x8bfdbd['textFontSize'],_0x8bfdbd['textSpacing']=0x1,ig['system']['context']['fillStyle']=_0x35b3df,_0x8bfdbd['drawTextList'](_0x4874b2,_0x1dc983+_0x79aeb1,_0x1ef36d+_0x55e9fe);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.game-control')['requires']('impact.entity','game.entities.buttons.button-image','game.entities.buttons.button-sound','game.entities.question-number','game.entities.score-board','game.entities.picture-window','game.entities.question-window','game.entities.answer-window','plugins.textwrapper')['defines'](function(){
EntityGameControl=ig['Entity']['extend']({
'fontSize':0x50,'fontHeight':0x50,'maxWidthQuestion':0x3e8,'imgSoundOn':new ig['Image']('media/graphics/sprites/btn-sound-on.png'),'imgSoundOff':new ig['Image']('media/graphics/sprites/btn-sound-off.png'),'imgs':[new ig['Image']('media/graphics/sprites/btn-home.png')],'numQuestion':0x1,'maxLine':0x4,'numAnswer':0x4,'arrAnswer':[],'shuffleQuestion':[],'isCorrect':!0x1,'timeChange':0xb4,'countChange':0x0,'bolAnswer':!0x1,'enabled':!0x0,'backgroundImg':0x0,'totalBg':0x5,'questionsCount':0x0,'imgTestingAnswer':new ig['Image']('media/graphics/sprites/score_holder_result.png'),'init':function(_0x3838d6,_0x2cb73e,_0x33f6b5){
this['parent'](_0x3838d6,_0x2cb73e,_0x33f6b5);
for(var _0xe24243 in _Question)_Question['hasOwnProperty'](_0xe24243)&&(this['questionsCount']++,this['shuffleQuestion']['push'](_0xe24243));
this['shuffleQuestion']['length']>ig['game']['maxQuestionInARound']&&(_0x3838d6=this['shuffleQuestion']['length']-ig['game']['maxQuestionInARound'],this['shuffleQuestion']['splice'](this['shuffleQuestion']['length']-_0x3838d6,_0x3838d6)),this['numAnswer']=ig['game']['answerTotal'],ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0,{
'isFadeIn':!0x1,'zIndex':this['zIndex']+0x3e8
}),this['btnSound']=ig['game']['spawnEntity'](EntityButtonImage,-0xaa,0x1e,{
'anchorType':'top-right','clickCallBackContext':this,'clickCallBack':this['soundClick'],'name':'btn-sound','pathImage':this['imgSoundOn']['path'],'zIndex':this['zIndex']+0x1
}),this['btnHome']=ig['game']['spawnEntity'](EntityButtonImage,-0x15e,0x1e,{
'anchorType':'top-right','pathImage':this['imgs'][0x0]['path'],'clickCallBack':this['onHome'],'clickCallBackContext':this,'mother':this,'zIndex':this['zIndex']+0x1
}),this['questionNumber']=ig['game']['spawnEntity'](EntityQuestionNumber,0xf,0x14,{
'anchorType':'top-left','fontSize':0x28
}),this['scoreBoard']=ig['game']['spawnEntity'](EntityScoreBoard,0x5a,0x96,{
'anchorType':'top-left'
}),this['tvWindow']=ig['game']['spawnEntity'](EntityPictureWindow,0x0,-0x15e,{
'anchorType':'middle-center','zIndex':this['zIndex']+0x1,'size':{
'x':0x1a4,'y':0x112
}
}),this['questionWindow']=ig['game']['spawnEntity'](EntityQuestionWindow,-0x1f4,-0xc8,{
'anchorType':'middle-center','zIndex':this['zIndex']+0x1,'size':{
'x':0x3e8,'y':0x96
},'textoffset':{
'x':-0x1f4,'y':-0xa
},'fontSize':0x36,'fontHeight':0x38,'textString':_Question[this['numQuestion']]['question']
}),this['scoreBoard']['setMaxScore'](this['questionsCount']),this['loadAnswer'](),this['loadQuestion'](),this['loadAnswer'](),this['refreshToggleButton'](),ig['game']['sortEntitiesDeferred']();

},'testCodeLength':function(){
for(var _0x1d7077 in _Question)if(_Question['hasOwnProperty'](_0x1d7077)){
var _0x2cccc4=new ig['Image'](this['imgTestingAnswer']['path']),_0x2119c3=_Question[_0x1d7077]['textAnswer'],_0x2cccc4=0.9*_0x2cccc4['width'],_0x4e69a0;
for(_0x4e69a0 in _0x2119c3){
var _0x335ea0='',_0x328fb4=_0x2119c3[_0x4e69a0],_0x335ea0=_0x328fb4;
'number'==typeof _0x328fb4&&(_0x335ea0=_0x328fb4['toString']()),0x19<_0x335ea0['length']&&console['log'](_0x1d7077),0x2<new ig['Textwrapper'](0x3c,'main-bold')['wrapText'](_0x335ea0,_0x2cccc4)['length']&&console['log'](_0x1d7077);

}
}
},'shuffle':function(_0x36e74e){
for(var _0x1c1a6d=_0x36e74e['length']-0x1;
0x0<_0x1c1a6d;
_0x1c1a6d--){
var _0x1336e0=Math['floor'](Math['random']()*(_0x1c1a6d+0x1)),_0x734456=_0x36e74e[_0x1c1a6d];
_0x36e74e[_0x1c1a6d]=_0x36e74e[_0x1336e0],_0x36e74e[_0x1336e0]=_0x734456;

}return _0x36e74e;

},'soundClick':function(){
console['log']('sound\x20click'),0x0<ig['game']['sessionData']['sound']?(ig['game']['sessionData']['sound']=0x0,ig['game']['sessionData']['music']=0x0):(ig['game']['sessionData']['sound']=0x1,ig['game']['sessionData']['music']=0.8),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sessionData']['sound']),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['sessionData']['music']),ig['game']['saveAll'](),this['refreshToggleButton']();

},'refreshToggleButton':function(){
0x0<ig['game']['sessionData']['sound']?this['btnSound']['swapImage'](this['imgSoundOn']):this['btnSound']['swapImage'](this['imgSoundOff']);

},'onHome':function(){
this['enabled']&&(this['enabled']=!0x1,ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0,{
'to':'LevelMainMenu','zIndex':this['zIndex']+0x3e8
}));

},'update':function(){
1.38>ig['system']['height']/ ig['system']['width']?this['landscapeUpdate']():this['portraitUpdate'](),this['parent']();

},'landscapeUpdate':function(){
for(var _0x542654=0.25*ig['system']['width'],_0x5de8c6=0.5*this['arrAnswer'][0x0]['size']['x'],_0x32873a=0x0;
_0x32873a<this['arrAnswer']['length'];
_0x32873a++){
var _0x4efc31=this['arrAnswer'][_0x32873a];
0x0==_0x32873a%0x2?(_0x4efc31['anchoredPositionX']=-_0x542654-_0x5de8c6,0x5aa<ig['system']['width']&&(_0x4efc31['anchoredPositionX']=-0x2bc)):(_0x4efc31['anchoredPositionX']=_0x542654-_0x5de8c6,0x5aa<ig['system']['width']&&(_0x4efc31['anchoredPositionX']=0x1a)),_0x4efc31['anchoredPositionY']=0x1<_0x32873a?0x1c2:0xe6;

}this['questionWindow']['anchoredPositionY']=0x28,this['tvWindow']['anchoredPositionY']=-0x104,this['tvWindow']['scale']=0x2,this['scoreBoard']['setAnchoredPosition'](0x5a,0x96,'top-left');

},'portraitUpdate':function(){
for(var _0x28e85b=0x0;
_0x28e85b<this['arrAnswer']['length'];
_0x28e85b++){
var _0x120826=this['arrAnswer'][_0x28e85b];
_0x120826['anchoredPositionX']=0.5*-_0x120826['size']['x'],_0x120826['anchoredPositionY']=0x6e+0xcd*_0x28e85b;

}this['questionWindow']['anchoredPositionY']=-0x3c,this['tvWindow']['anchoredPositionY']=-0x1ae,this['tvWindow']['scale']=2.6,this['scoreBoard']['setAnchoredPosition'](-0x5a,0x1e,'top');

},'onRetry':function(){
ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0,{
'to':'LevelGame','zIndex':this['zIndex']+0x14
}),ig['game']['sortEntitiesDeferred']();

},'onAnswer':function(_0x1b0f1a){
this['enabled']&&(this['enabled']=!0x1,'a1'==_0x1b0f1a?(this['scoreBoard']['addScore'](0x1),ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['right'])):ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['wrong']));

},'changeQuestion':function(){
this['enabled']=!0x0,this['shuffleQuestion']['shift'](),this['backgroundImg']=Math['floor'](Math['random']()*this['totalBg']),0x0<this['shuffleQuestion']['length']?(this['questionNumber']['numQuestion']++,this['loadAnswer'](),this['loadQuestion']()):this['doneStage']();

},'doneStage':function(){
this['enabled']&&(this['enabled']=!0x1,ig['game']['winOrLose']='win',ig['game']['score']=this['scoreBoard']['score'],ig['game']['maxScore']=this['scoreBoard']['maxScore'],ig['game']['sessionData']['bestScore']<ig['game']['score']&&(ig['game']['sessionData']['bestScore']=ig['game']['score'],ig['game']['saveAll']()),ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0,{
'to':'LevelResult'
}));

},'loadAnswer':function(){
if(0x4==ig['game']['answerTotal'])var _0x59710d=[0x0,0x1,0x2,0x3];
else 0x3==ig['game']['answerTotal']?_0x59710d=[0x0,0x1,0x2]:0x2==ig['game']['answerTotal']&&(_0x59710d=[0x0,0x1]);
var _0x22b33c=0x0,_0x34c4cc=ig['system']['width']/0x4-0x14;
this['numQuestion']=this['shuffleQuestion'][0x0];
for(var _0x46abcb=0x0;
_0x46abcb<this['numAnswer'];
_0x46abcb++){
var _0x22b33c=0x0<Math['floor'](_0x46abcb/0x2)?0xb4:0x0,_0x580cd9=0x0==_0x46abcb?'A':0x1==_0x46abcb?'B':0x2==_0x46abcb?'C':'D';
if(this['arrAnswer']['length']<this['numAnswer']){
var _0xea808b=Math['floor'](Math['random']()*_0x59710d['length']),_0x22b33c=ig['game']['spawnEntity'](EntityAnswerWindow,_0x34c4cc+_0x59710d[_0xea808b],_0x22b33c,{
'textString':_Question[this['numQuestion']]['textAnswer'][_0x46abcb+0x1],'clickCallBackContext':this,'clickCallBack':this['onAnswer'],'name':'a'+(_0x46abcb+0x1)['toString'](),'zIndex':this['zIndex']+_0x46abcb+0x1,'mother':this,'anchorType':'middle-center','size':{
'x':0x28a,'y':0xb4
},'answerSymbol':!0x0,'circle':{
'textString':_0x580cd9
},'idx':_0x46abcb+0x1
});
_0x59710d['splice'](_0xea808b,0x1),this['arrAnswer']['push'](_0x22b33c);

}else _0x22b33c=this['arrAnswer'][_0x46abcb],_0xea808b=Math['floor'](Math['random']()*_0x59710d['length']),_0x22b33c['textString']=_Question[this['numQuestion']]['textAnswer'][_0x59710d[_0xea808b]+0x1],_0x22b33c['name']='a'+(_0x59710d[_0xea808b]+0x1)['toString'](),_0x22b33c['idx']=_0x59710d[_0xea808b]+0x1,_0x22b33c['circle']['textString']=_0x580cd9,_0x22b33c['setColor'](_0x22b33c['idleColor']),_0x59710d['splice'](_0xea808b,0x1);

}
},'loadQuestion':function(){
this['questionWindow']['textString']=_Question[this['numQuestion']]['question'],this['tvWindow']['setPicture'](ig['Image']['cache']['media/graphics/sprites/1/'+this['numQuestion']+'.jpg']);

},'draw':function(){
this['drawBG'](ig['system']['context'],0x0,0x0,ig['system']['width'],ig['system']['height'],'#ffca23'),this['parent']();

},'drawBG':function(_0x5eac79,_0x3ab90a,_0x2a7c1f,_0x30f8dc,_0x51c8,_0x14c14a){
_0x5eac79['save'](),_0x5eac79['fillStyle']=_0x14c14a,_0x5eac79['fillRect'](_0x3ab90a,_0x2a7c1f,_0x30f8dc,_0x51c8),_0x5eac79['restore']();

},'fillTextWithSpacing':function(_0x3089d0,_0x3a0488,_0x59c877,_0x2adf6f,_0x348fe6){
var _0x8ed7a6=_0x3089d0['measureText'](_0x3a0488)['width'],_0x1863ba=0x0;
do _0x1863ba=_0x3a0488['substr'](0x0,0x1),_0x3a0488=_0x3a0488['substr'](0x1),_0x3089d0['fillText'](_0x1863ba,_0x59c877,_0x2adf6f),_0x1863ba=''==_0x3a0488?0x0:_0x3089d0['measureText'](_0x3a0488)['width'],_0x59c877+=_0x8ed7a6-_0x1863ba-_0x348fe6,_0x8ed7a6=_0x1863ba;
while(''!=_0x3a0488);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controller.game-control')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.result-popup')['requires']('impact.entity','plugins.textwrapper')['defines'](function(){
EntityResultPopup=ig['Entity']['extend']({
'mother':null,'isCorrect':!0x1,'imgBGResult':new ig['Image']('media/graphics/sprites/bg-result.png'),'imgStar':new ig['Image']('media/graphics/sprites/star.png'),'imgScoreHolder':new ig['Image']('media/graphics/sprites/score_holder_result.png'),'imgBtnRetry':new ig['Image']('media/graphics/sprites/btn-retry.png'),'imgBtnHome':new ig['Image']('media/graphics/sprites/btn-home.png'),'starScaleLeft':0x0,'starScaleRight':0x0,'starScaleMid':0x0,'scale':0x1,'count':0xb4,'textString':null,'isShow':!0x1,'finishTween':!0x1,'maxWidthQuestion':0x384,'maxLine':0x4,'fontHeight':0x50,'alpaText':0x0,'init':function(_0x24e198,_0x397e65,_0x73263c){
this['parent'](_0x24e198,_0x397e65,_0x73263c),this['btnReplay']=ig['game']['spawnEntity'](EntityButtonImage,0x50,0x1388,{
'pathImage':this['imgBtnRetry']['path'],'clickCallBack':this['onRetry'],'clickCallBackContext':this,'isShow':!0x1,'anchorType':'middle-center'
}),this['btnHome']=ig['game']['spawnEntity'](EntityButtonImage,-0xc8,0x1388,{
'pathImage':this['imgBtnHome']['path'],'clickCallBack':this['onHome'],'clickCallBackContext':this,'isShow':!0x1,'anchorType':'middle-center'
});

},'onRetry':function(){
this['enabled']&&(this['enabled']=!0x1,ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0,{
'to':'LevelGame'
}));

},'onHome':function(){
this['enabled']&&(this['enabled']=!0x1,ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0,{
'to':'LevelMainMenu'
}));

},'showPopup':function(_0x6a1668){
this['isShow']=!0x0,this['scale']=0.1,this['btnHome']['isShow']=!0x0,this['btnReplay']['isShow']=!0x0,ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['slide']),this['isGameover']='win'==_0x6a1668?!0x1:!0x0,this['tween']({
'scale':0.8
},0.3,{
'onComplete':function(){
this['enabled']=this['finishTween']=!0x0,ig['game']['spawnEntity'](EntityConfetti,0x0,0x0),this['delayStarAndScore']();

}['bind'](this),'easing':ig['Tween']['Easing']['Bounce']['EaseOut']
})['start'](),this['btnHome']['tween']({
'anchoredPositionY':0x190
},0.5)['start'](),this['btnReplay']['tween']({
'anchoredPositionY':0x190
},0.5)['start']();

},'delayStarAndScore':function(){
this['isGameover']?(this['tween']({
'starScaleLeft':0.8
},0.2,{
'easing':ig['Tween']['Easing']['Bounce']['EaseOut']
})['start'](),this['tween']({
'starScaleRight':0.8
},0.2,{
'delay':0.1,'easing':ig['Tween']['Easing']['Bounce']['EaseOut']
})['start'](),this['tween']({
'alpaText':0x1
},0.2,{
'delay':0.2,'onComplete':function(){
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['lost']);

}
})['start']()):(this['tween']({
'starScaleLeft':0.8
},0.2,{
'easing':ig['Tween']['Easing']['Bounce']['EaseOut']
})['start'](),this['tween']({
'starScaleMid':1.2
},0.2,{
'delay':0.1,'easing':ig['Tween']['Easing']['Bounce']['EaseOut']
})['start'](),this['tween']({
'starScaleRight':0.8
},0.2,{
'delay':0.2,'easing':ig['Tween']['Easing']['Bounce']['EaseOut']
})['start'](),this['tween']({
'alpaText':0x1
},0.2,{
'delay':0.3,'onComplete':function(){
ig['soundHandler']['sfxPlayer']['play'](ig['soundHandler']['sfxPlayer']['soundList']['win']);

}
})['start']());

},'delayHide':function(){
this['scale']=0x1,this['tween']({
'scale':0.1
},0.1,{
'delay':0.6,'onComplete':function(){

}['bind'](this),'easing':ig['Tween']['Easing']['Linear']['EaseNone']
})['start']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['drawBG'](),this['isGameover']?(this['drawStarLose'](),this['drawText'](_STRINGS['Results']['result'],0x0,-0xc8,{
'fontSize':0x3c,'fontColor':'#000000'
}),this['drawText'](ig['game']['score']+'/'+ig['game']['maxScore'],0x0,-0x50,{
'fontSize':0x4a,'fontColor':'#FFFFFF'
}),this['drawText'](_STRINGS['Results']['best'],0x0,0x22,{
'fontSize':0x3c,'fontColor':'#000000'
}),this['drawText'](ig['game']['score']+'/'+ig['game']['maxScore'],0x0,0x8c,{
'fontSize':0x4a,'fontColor':'#FFFFFF'
})):(this['drawStarWin'](),this['drawText'](ig['game']['score']+'/'+ig['game']['maxScore'],0x0,0x0,{
'fontSize':0x4a
}));

},'drawBG':function(){
if(this['isShow']){
var _0x41fb92=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['imgBGResult'],_0x41fb92['x'],_0x41fb92['y'],this['scale'],this['scale'],0.5,0.5);
if(this['isGameover']){
var _0x41fb92=ig['responsive']['toAnchor'](0x0,-0x50,'center-middle'),_0x3a4627=ig['responsive']['toAnchor'](0x0,0x8c,'center-middle'),_0x1f3d1e=0x0>this['scale']-0.3?0x0:this['scale']-0.3;
ig['responsive']['drawScaledImage'](this['imgScoreHolder'],_0x41fb92['x'],_0x41fb92['y'],_0x1f3d1e,_0x1f3d1e,0.5,0.5),ig['responsive']['drawScaledImage'](this['imgScoreHolder'],_0x3a4627['x'],_0x3a4627['y'],_0x1f3d1e,_0x1f3d1e,0.5,0.5);

}else _0x1f3d1e=0x0>this['scale']-0.3?0x0:this['scale']-0.3,ig['responsive']['drawScaledImage'](this['imgScoreHolder'],_0x41fb92['x'],_0x41fb92['y'],_0x1f3d1e,_0x1f3d1e,0.5,0.5);

}
},'drawStarWin':function(){
var _0x2f7f20=ig['responsive']['toAnchor'](0x0,-0xaf,'center-middle'),_0x552282=ig['responsive']['toAnchor'](-0x50,-0x96,'center-middle'),_0x58e3e3=ig['responsive']['toAnchor'](0x50,-0x96,'center-middle');
ig['responsive']['drawScaledImage'](this['imgStar'],_0x552282['x'],_0x552282['y'],this['starScaleLeft'],this['starScaleLeft'],0.5,0x0),ig['responsive']['drawScaledImage'](this['imgStar'],_0x2f7f20['x'],_0x2f7f20['y'],this['starScaleMid'],this['starScaleMid'],0.5,0x0),ig['responsive']['drawScaledImage'](this['imgStar'],_0x58e3e3['x'],_0x58e3e3['y'],this['starScaleRight'],this['starScaleRight'],0.5,0x0);

},'drawStarLose':function(){
var _0x42a664=ig['responsive']['toAnchor'](-0x5a,0x5,'center-middle'),_0x87d38=ig['responsive']['toAnchor'](0x5a,0x5,'center-middle');
ig['responsive']['drawScaledImage'](this['imgStar'],_0x42a664['x'],_0x42a664['y'],this['starScaleLeft'],this['starScaleLeft'],0.5,0x0),ig['responsive']['drawScaledImage'](this['imgStar'],_0x87d38['x'],_0x87d38['y'],this['starScaleRight'],this['starScaleRight'],0.5,0x0);

},'drawText':function(_0x3c3e21,_0x467b6c,_0x150925,_0x3b72e5){
_0x467b6c=ig['responsive']['toAnchor'](_0x467b6c,_0x150925,'center-middle'),_0x150925=ig['system']['context'],_0x3b72e5?(_0x3b72e5['fontSize']||(_0x3b72e5['fontSize']=0xc),_0x3b72e5['fontColor']||(_0x3b72e5['fontColor']='#FFFFFF')):_0x3b72e5={
'fontSize':0xc,'fontColor':'#FFFFFF'
},_0x150925['save'](),_0x150925['globalAlpha']=this['alpaText'],_0x150925['font']=_0x3b72e5['fontSize']+'px\x20pier-regular',_0x150925['textAlign']='center',_0x150925['textBaseline']='middle',_0x150925['fillStyle']=_0x3b72e5['fontColor'],_0x150925['fillText'](_0x3c3e21,_0x467b6c['x'],_0x467b6c['y']),_0x150925['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.result-bar')['requires']('impact.entity')['defines'](function(){
EntityResultBar=ig['Entity']['extend']({
'imgWin':new ig['Image']('media/graphics/sprites/win.png'),'imgGameOver':new ig['Image']('media/graphics/sprites/game-over.png'),'isGameover':!0x1,'init':function(_0x37a55c,_0x994e69,_0x2429a8){
this['parent'](_0x37a55c,_0x994e69,_0x2429a8);

},'showBar':function(){
this['tween']({
'anchoredPositionY':-0x1f4
},0.5)['start']();

},'draw':function(){
this['isGameover']?(ig['responsive']['drawScaledImage'](this['imgGameOver'],this['pos']['x'],this['pos']['y'],1.6,1.6,0.5,0.5),this['drawText'](_STRINGS['Results']['gameover'],this['pos']['x'],this['pos']['y'],{
'fontSize':0x40,'fontColor':'#FFFFFF'
})):(ig['responsive']['drawScaledImage'](this['imgWin'],this['pos']['x'],this['pos']['y'],1.6,1.6,0.5,0.5),this['drawText'](_STRINGS['Results']['win'],this['pos']['x'],this['pos']['y'],{
'fontSize':0x40,'fontColor':'#FFFFFF'
})),this['parent']();

},'drawText':function(_0x27b3af,_0x1c2cf9,_0x26dd73,_0x4adf21){
var _0x4c677e=ig['system']['context'];
_0x4adf21?(_0x4adf21['fontSize']||(_0x4adf21['fontSize']=0xc),_0x4adf21['fontColor']||(_0x4adf21['fontColor']='#FFFFFF')):_0x4adf21={
'fontSize':0xc,'fontColor':'#FFFFFF'
},_0x4c677e['save'](),_0x4c677e['font']=_0x4adf21['fontSize']+'px\x20pier-regular',_0x4c677e['textAlign']='center',_0x4c677e['textBaseline']='middle',_0x4c677e['fillStyle']=_0x4adf21['fontColor'],_0x4c677e['fillText'](_0x27b3af,_0x1c2cf9,_0x26dd73),_0x4c677e['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.confetti')['requires']('impact.entity')['defines'](function(){
EntityConfetti=ig['Entity']['extend']({
'size':{
'x':0x0,'y':0x0
},'particles':[],'maxParticles':0x0,'particleLimit':0x96,'W':0x21c,'H':0x3c0,'anglex':0x0,'zIndex':0x5f5e100,'init':function(_0x3e3df3,_0x3b12d1,_0x3e2991){
this['parent'](_0x3e3df3,_0x3b12d1,_0x3e2991),this['maxParticles']=this['valMax'](0x67,this['particleLimit']),_0x3e3df3='30,144,255\x20107,142,35\x20255,215,0\x20255,192,203\x20106,90,205\x20173,216,230\x20238,130,238\x20152,251,152\x2070,130,180\x20244,164,96\x20210,105,30\x20255,0,0'['split']('\x20'),_0x3e2991['hp']&&_0x3e3df3['push']('250,202,23');
for(_0x3e2991=0x0;
_0x3e2991<this['maxParticles'];
_0x3e2991++)this['particles']['push']({
'x':Math['random']()*ig['system']['width'],'y':Math['random']()*ig['system']['height'],'r':this['randomInt'](0x5,0x1e),'d':Math['random']()*this['maxParticles']+0xa,'color':'rgba('+_0x3e3df3[this['randomInt'](0x0,_0x3e3df3['length']-0x1)]+',\x200.7)','tilt':Math['floor'](0x1e*Math['random']())-0xa,'tiltAngleIncremental':0.07*Math['random']()+0.05,'tiltAngle':0x0
});

},'randomInt':function(_0x3123a4,_0x4fdf6a){
return Math['floor'](Math['random']()*(_0x4fdf6a-_0x3123a4+0x1))+_0x3123a4;

},'valMax':function(_0x261701,_0x214beb){
return _0x261701>=_0x214beb?_0x214beb:_0x261701;

},'update':function(){
this['anglex']+=0.01;
for(var _0x54ecd0=0x0;
_0x54ecd0<this['maxParticles'];
_0x54ecd0++){
var _0x5760e9=this['particles'][_0x54ecd0];
_0x5760e9['tiltAngle']+=_0x5760e9['tiltAngleIncremental'],_0x5760e9['y']+=(Math['cos'](this['anglex']+_0x5760e9['d'])+0x1+_0x5760e9['r']/0x2)/0x2,_0x5760e9['x']+=Math['sin'](this['anglex']),_0x5760e9['tilt']=0xf*Math['sin'](_0x5760e9['tiltAngle']-_0x54ecd0/0x3);
if(_0x5760e9['x']>ig['system']['width']+0x5||-0x5>_0x5760e9['x']||_0x5760e9['y']>ig['system']['height'])this['particles'][_0x54ecd0]=0x0<_0x54ecd0%0x5||0x0==_0x54ecd0%0x2?{
'x':Math['random']()*ig['system']['width'],'y':-0xa,'r':_0x5760e9['r'],'d':_0x5760e9['d'],'color':_0x5760e9['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngle':_0x5760e9['tiltAngle'],'tiltAngleIncremental':_0x5760e9['tiltAngleIncremental']
}:0x0<Math['sin'](this['anglex'])?{
'x':-0x5,'y':Math['random']()*ig['system']['height'],'r':_0x5760e9['r'],'d':_0x5760e9['d'],'color':_0x5760e9['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':_0x5760e9['tiltAngleIncremental']
}:{
'x':ig['system']['width']+0x5,'y':Math['random']()*ig['system']['height'],'r':_0x5760e9['r'],'d':_0x5760e9['d'],'color':_0x5760e9['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':_0x5760e9['tiltAngleIncremental']
};

}this['parent']();

},'draw':function(){
var _0x4761c4=ig['system']['context'];
_0x4761c4['save']();
for(var _0x2e78cf=0x0;
_0x2e78cf<this['maxParticles'];
_0x2e78cf++){
var _0x34df76=this['particles'][_0x2e78cf];
_0x4761c4['beginPath'](),_0x4761c4['lineWidth']=_0x34df76['r']/0x2,_0x4761c4['strokeStyle']=_0x34df76['color'],_0x4761c4['moveTo'](_0x34df76['x']+_0x34df76['tilt']+_0x34df76['r']/0x4,_0x34df76['y']),_0x4761c4['lineTo'](_0x34df76['x']+_0x34df76['tilt'],_0x34df76['y']+_0x34df76['tilt']+_0x34df76['r']/0x4),_0x4761c4['stroke']();

}_0x4761c4['restore'](),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.result-control')['requires']('impact.entity','game.entities.result-popup','game.entities.result-bar','game.entities.confetti')['defines'](function(){
EntityResultControl=ig['Entity']['extend']({
'imgDot1':new ig['Image']('media/graphics/sprites/dot1.png'),'imgDot2':new ig['Image']('media/graphics/sprites/dot2.png'),'imgMark':new ig['Image']('media/graphics/sprites/mark.png'),'imgHand':new ig['Image']('media/graphics/sprites/hand.png'),'bgColor':'#573B63','enabled':!0x0,'markRotate':{
'left':-1.3962634015954636,'right':0.25
},'init':function(_0x715b52,_0x577fee,_0x264d85){
this['parent'](_0x715b52,_0x577fee,_0x264d85),ig['game']['spawnEntity'](EntityBlackScreen,0x0,0x0,{
'isFadeIn':!0x1,'callback':this['showResultPopup'],'callbackContext':this
}),this['resultPopup']=ig['game']['spawnEntity'](EntityResultPopup,0x0,0x0,{
'mother':this,'zIndex':this['zIndex']+0xa,'anchorType':'center-middle'
}),this['resultBar']=ig['game']['spawnEntity'](EntityResultBar,0x0,-0x1388,{
'anchorType':'center-middle','zIndex':this['zIndex']+0xa
}),'win'!=ig['game']['winOrLose']&&(this['resultBar']['isGameover']=!0x0),ig['game']['sortEntitiesDeferred']();

},'showResultPopup':function(){
this['resultPopup']['showPopup'](ig['game']['winOrLose']),this['resultBar']['showBar']();

},'draw':function(){
this['drawBG'](ig['system']['context'],0x0,0x0,ig['system']['width'],ig['system']['height'],this['bgColor']);
if('win'==ig['game']['winOrLose']){
var _0x201c6c=ig['responsive']['toAnchor'](0x258,0x0,'center-middle'),_0x3633b9=ig['responsive']['toAnchor'](-0x258,0x0,'center-middle');
ig['responsive']['drawScaledImage'](this['imgMark'],_0x201c6c['x'],_0x201c6c['y'],0x2,0x2,0.5,0.5,this['markRotate']['right']),ig['responsive']['drawScaledImage'](this['imgMark'],_0x3633b9['x'],_0x3633b9['y'],0x2,0x2,0.5,0.5,this['markRotate']['left']);

}else{
var _0x201c6c=ig['responsive']['toAnchor'](0x258,0xa0,'center-middle'),_0x3633b9=ig['responsive']['toAnchor'](-0x258,-0xa0,'center-middle'),_0x4b41a1=ig['responsive']['toAnchor'](0x258,-0xa0,'center-middle'),_0x22fa1c=ig['responsive']['toAnchor'](-0x258,0xa0,'center-middle');
ig['responsive']['drawScaledImage'](this['imgMark'],_0x201c6c['x'],_0x201c6c['y'],0x2,0x2,0.5,0.5,this['markRotate']['right']),ig['responsive']['drawScaledImage'](this['imgMark'],_0x3633b9['x'],_0x3633b9['y'],0x2,0x2,0.5,0.5,this['markRotate']['left']),ig['responsive']['drawScaledImage'](this['imgHand'],_0x4b41a1['x'],_0x4b41a1['y'],0x2,0x2,0.5,0.5),ig['responsive']['drawScaledImage'](this['imgHand'],_0x22fa1c['x'],_0x22fa1c['y'],0x2,0x2,0.5,0.5);

}this['parent']();

},'drawBG':function(_0x22e850,_0x158285,_0xd535ac,_0x20c580,_0x4fe05b,_0x41655d){
_0x22e850['save'](),_0x22e850['fillStyle']=_0x41655d,_0x22e850['fillRect'](_0x158285,_0xd535ac,_0x20c580,_0x4fe05b),_0x22e850['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.result')['requires']('impact.image','game.entities.controller.result-control')['defines'](function(){
LevelResult={
'entities':[{
'type':'EntityResultControl','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.textwrapper','plugins.fake-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.main-menu','game.levels.game','game.levels.result')['defines'](function(){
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
'name':'Trivia-Game-HD','version':'1.0.3','sessionData':{

},'io':null,'paused':![],'tweens':null,'tweening':![],'soundOn':null,'maxQuestionInARound':0x14,'marginCorrectAnswer':0x4,'fontSize':0x50,'fontHeight':0x50,'score':0x0,'maxScore':0xf,'description':null,'timer':null,'time':0x0,'answerTotal':0x4,'soundOn':!![],'winOrLose':'win','storage':new ig['Storage'](),'loadFromMain':!![],'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize'](),ig['soundHandler']['bgmPlayer']['volume'](ig['game']['sessionData']['music']),ig['soundHandler']['sfxPlayer']['volume'](ig['game']['sessionData']['sound']),console['log'](this['name']+'\x20version\x20'+this['version']);

},'createRoundRect':function(_0x16ed6b,_0x5c4a71,_0x4ddbe6,_0x2ae623,_0x10b4ed){
if(_0x4ddbe6<0x2*_0x10b4ed)_0x10b4ed=_0x4ddbe6/0x2;
if(_0x2ae623<0x2*_0x10b4ed)_0x10b4ed=_0x2ae623/0x2;
var _0x288208=ig['system']['context'];
return _0x288208['beginPath'](),_0x288208['moveTo'](_0x16ed6b+_0x10b4ed,_0x5c4a71),_0x288208['arcTo'](_0x16ed6b+_0x4ddbe6,_0x5c4a71,_0x16ed6b+_0x4ddbe6,_0x5c4a71+_0x2ae623,_0x10b4ed),_0x288208['arcTo'](_0x16ed6b+_0x4ddbe6,_0x5c4a71+_0x2ae623,_0x16ed6b,_0x5c4a71+_0x2ae623,_0x10b4ed),_0x288208['arcTo'](_0x16ed6b,_0x5c4a71+_0x2ae623,_0x16ed6b,_0x5c4a71,_0x10b4ed),_0x288208['arcTo'](_0x16ed6b,_0x5c4a71,_0x16ed6b+_0x4ddbe6,_0x5c4a71,_0x10b4ed),_0x288208['closePath'](),_0x288208;

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0.8,'bestScore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x5700f4=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x5700f4,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x5700f4);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x3d02b1){
console['log'](_0x3d02b1);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats'](),this['director']=new ig['Director'](this,[LevelOpening,LevelMainMenu,LevelGame,LevelResult]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x3cd11d){
console['log'](_0x3cd11d),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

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

},'splashClick':function(){
var _0x3d59c0=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x3d59c0),ig['apiHandler']['run']('MJSFooter'),ig['apiHandler']['run']('MJSHeader'),ig['game']['start']();

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemPause'](),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x42ea21){
for(i=0x0;
i<_0x42ea21['length'];
i++){
if($('#'+_0x42ea21[i]))$('#'+_0x42ea21[i])['show']();
if(document['getElementById'](_0x42ea21[i]))document['getElementById'](_0x42ea21[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x29d858){
for(i=0x0;
i<_0x29d858['length'];
i++){
if($('#'+_0x29d858[i]))$('#'+_0x29d858[i])['hide']();
if(document['getElementById'](_0x29d858[i]))document['getElementById'](_0x29d858[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']()),ig['game']['getEntitiesByType'](EntityPointer)['length']<0x1&&(this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32));

},'updateWhilePaused':function(){
for(var _0x2aa283=0x0;
_0x2aa283<this['entities']['length'];
_0x2aa283++){
this['entities'][_0x2aa283]['ignorePause']&&this['entities'][_0x2aa283]['update']();

}
},'checkWhilePaused':function(){
var _0x141ea1={

};
for(var _0x1d3847=0x0;
_0x1d3847<this['entities']['length'];
_0x1d3847++){
var _0x205fcc=this['entities'][_0x1d3847];
if(_0x205fcc['ignorePause']){
if(_0x205fcc['type']==ig['Entity']['TYPE']['NONE']&&_0x205fcc['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x205fcc['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x4dac44={

},_0x16dd21=Math['floor'](_0x205fcc['pos']['x']/this['cellSize']),_0x6ab5f3=Math['floor'](_0x205fcc['pos']['y']/this['cellSize']),_0x3441f9=Math['floor']((_0x205fcc['pos']['x']+_0x205fcc['size']['x'])/this['cellSize'])+0x1,_0x46b64c=Math['floor']((_0x205fcc['pos']['y']+_0x205fcc['size']['y'])/this['cellSize'])+0x1;
for(var _0x29491d=_0x16dd21;
_0x29491d<_0x3441f9;
_0x29491d++){
for(var _0x313445=_0x6ab5f3;
_0x313445<_0x46b64c;
_0x313445++){
if(!_0x141ea1[_0x29491d])_0x141ea1[_0x29491d]={

},_0x141ea1[_0x29491d][_0x313445]=[_0x205fcc];
else{
if(!_0x141ea1[_0x29491d][_0x313445])_0x141ea1[_0x29491d][_0x313445]=[_0x205fcc];
else{
var _0x6a2f42=_0x141ea1[_0x29491d][_0x313445];
for(var _0x273a45=0x0;
_0x273a45<_0x6a2f42['length'];
_0x273a45++){
_0x205fcc['touches'](_0x6a2f42[_0x273a45])&&!_0x4dac44[_0x6a2f42[_0x273a45]['id']]&&(_0x4dac44[_0x6a2f42[_0x273a45]['id']]=!![],ig['Entity']['checkPair'](_0x205fcc,_0x6a2f42[_0x273a45]));

}_0x6a2f42['push'](_0x205fcc);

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

},'clearCanvas':function(_0x29b95d,_0x2d577b,_0x34b3c0){
var _0x1e58f7=_0x29b95d['canvas'];
_0x29b95d['clearRect'](0x0,0x0,_0x2d577b,_0x34b3c0),_0x1e58f7['style']['display']='none',_0x1e58f7['offsetHeight'],_0x1e58f7['style']['display']='inherit';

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
},'debugCL':function(_0x6bfa48){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x6bfa48)):(this['debug']['length']<0x32?this['debug']['push'](_0x6bfa48):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x6bfa48)),this['debugLine']++),console['log'](_0x6bfa48);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x49e62a=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x49e62a,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x49e62a,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
