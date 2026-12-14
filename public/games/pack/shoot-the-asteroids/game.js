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
'Title':['Shoot\x20The','ASTEROIDS'],'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score\x20:\x20','Time':'Time','Lives':'Lives','GameOver':'GAME\x20OVER','Restart':'Restart','Home':'Home','Close':'Close','Play':'Play\x20Game','MoreGames':'More\x20Games'
},'Tutorial':{
'Tutorial':'Controls','DesktopControlAll':['W/UP\x20ARROW\x20:\x20Move','A/LEFT\x20ARROW\x20:\x20Rotate\x20Left','D/RIGHT\x20ARROW\x20:\x20Rotate\x20Right','C/SPACE\x20:\x20Shoot','SHIFT\x20:\x20Random\x20Spawn'],'DesktopControl':['UP\x20ARROW','LEFT\x20ARROW','RIGHT\x20ARROW','SPACE','SHIFT'],'Control':['Move','Rotate\x20Left','Rotate\x20Right','Shoot','Teleport']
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
'Enabled':!0x1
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
var _0x19592e=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x406324=_0x19592e['MobileAdInGamePreroll'],_0xc0c05=_0x406324+_0x19592e['MobileAdInGamePreroll2'],_0x19592e=_0xc0c05+_0x19592e['MobileAdInGamePreroll3'],_0x17d805=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x17d805);
_0x17d805<=_0x406324?this['selectedOverlayName']='MobileAdInGamePreroll':_0x17d805<=_0xc0c05?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x17d805<=_0x19592e&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x3c1dd3){
var _0x2da292=_0x3c1dd3,_0x626e4d=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x2da292+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x2da292--;
0x0>_0x2da292&&(clearInterval(_0x626e4d),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x4c326f=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0xdaa066=_0x4c326f['MobileAdInGameHeader'],_0x5757eb=_0xdaa066+_0x4c326f['MobileAdInGameHeader2'],_0x4c326f=_0x5757eb+_0x4c326f['MobileAdInGameHeader3'],_0x47009b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x47009b);
_0x47009b<=_0xdaa066?this['selectedOverlayName']='MobileAdInGameHeader':_0x47009b<=_0x5757eb?this['selectedOverlayName']='MobileAdInGameHeader2':_0x47009b<=_0x4c326f&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x33b913){
var _0x1e443e=setInterval(function(){
_0x33b913--;
0x0>_0x33b913&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x1e443e));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x517f8f=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0xc9ad80=_0x517f8f['MobileAdInGameFooter'],_0x29e6f6=_0xc9ad80+_0x517f8f['MobileAdInGameFooter2'],_0x517f8f=_0x29e6f6+_0x517f8f['MobileAdInGameFooter3'],_0x55500c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x55500c);
_0x55500c<=_0xc9ad80?this['selectedOverlayName']='MobileAdInGameFooter':_0x55500c<=_0x29e6f6?this['selectedOverlayName']='MobileAdInGameFooter2':_0x55500c<=_0x517f8f&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2bbe64){
var _0x5f477b=setInterval(function(){
_0x2bbe64--;
0x0>_0x2bbe64&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x5f477b));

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
var _0x40f756=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x3db086=_0x40f756['MobileAdInGameEnd'],_0x153b9c=_0x3db086+_0x40f756['MobileAdInGameEnd2'],_0x40f756=_0x153b9c+_0x40f756['MobileAdInGameEnd3'],_0x13e1ce=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x13e1ce);
_0x13e1ce<=_0x3db086?this['selectedOverlayName']='MobileAdInGameEnd':_0x13e1ce<=_0x153b9c?this['selectedOverlayName']='MobileAdInGameEnd2':_0x13e1ce<=_0x40f756&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x365924){
var _0x162ca7=_0x365924,_0x2d3f32=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x162ca7+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x162ca7--;
0x0>_0x162ca7&&(clearInterval(_0x2d3f32),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x250072,_0x29a4b8){
var _0x47c44e=function(){
var _0x57080e=!![];
return function(_0x1e2c9e,_0x1e1e1c){
var _0xf37c15=_0x57080e?function(){
if(_0x1e1e1c){
var _0xe48bad=_0x1e1e1c['apply'](_0x1e2c9e,arguments);
_0x1e1e1c=null;
return _0xe48bad;

}
}:function(){

};
_0x57080e=![];
return _0xf37c15;

};

}();
var _0x3ed624=_0x47c44e(this,function(){
var _0x3e8ea4=function(){
var _0x577d02;
try{
_0x577d02=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x333ca3){
_0x577d02=window;

}return _0x577d02;

};
var _0x57e618=_0x3e8ea4();
var _0x1b0478=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x34a4c5=0x0;
_0x34a4c5<0x3e8;
_0x34a4c5--){
var _0x113fca=_0x34a4c5>0x0;
switch(_0x113fca){
case!![]:return this['item']+'_'+this['value']+'_'+_0x34a4c5;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x5cc120=new RegExp('[zUWYKQbLlUwgChXuMiElgJIVYILYBQIANxGJLuqWGJLOEwvUI]','g');
var _0x13a6a0='cdznU-WfacYtKQobLrly.UmawrgChXkuMiEetjlsgJ.IVYcIoLYBmQIANxGJLuqWGJLOEwvUI'['replace'](_0x5cc120,'')['split'](';
');
var _0x205173;
var _0x109f06;
var _0x3440ce;
var _0x492cf6;
for(var _0x2aef5e in _0x57e618){
if(_0x2aef5e['length']==0x8&&_0x2aef5e['charCodeAt'](0x7)==0x74&&_0x2aef5e['charCodeAt'](0x5)==0x65&&_0x2aef5e['charCodeAt'](0x3)==0x75&&_0x2aef5e['charCodeAt'](0x0)==0x64){
_0x205173=_0x2aef5e;
break;

}
}for(var _0x5825eb in _0x57e618[_0x205173]){
if(_0x5825eb['length']==0x6&&_0x5825eb['charCodeAt'](0x5)==0x6e&&_0x5825eb['charCodeAt'](0x0)==0x64){
_0x109f06=_0x5825eb;
break;

}
}if(!('~'>_0x109f06)){
for(var _0x328151 in _0x57e618[_0x205173]){
if(_0x328151['length']==0x8&&_0x328151['charCodeAt'](0x7)==0x6e&&_0x328151['charCodeAt'](0x0)==0x6c){
_0x3440ce=_0x328151;
break;

}
}for(var _0x593d7d in _0x57e618[_0x205173][_0x3440ce]){
if(_0x593d7d['length']==0x8&&_0x593d7d['charCodeAt'](0x7)==0x65&&_0x593d7d['charCodeAt'](0x0)==0x68){
_0x492cf6=_0x593d7d;
break;

}
}
}if(!_0x205173||!_0x57e618[_0x205173]){
return;

}var _0x27c22d=_0x57e618[_0x205173][_0x109f06];
var _0x251d92=!!_0x57e618[_0x205173][_0x3440ce]&&_0x57e618[_0x205173][_0x3440ce][_0x492cf6];
var _0x3dccac=_0x27c22d||_0x251d92;
if(!_0x3dccac){
return;

}var _0x5d7d92=![];
for(var _0x2d8a48=0x0;
_0x2d8a48<_0x13a6a0['length'];
_0x2d8a48++){
var _0x109f06=_0x13a6a0[_0x2d8a48];
var _0x583ca9=_0x3dccac['length']-_0x109f06['length'];
var _0x107332=_0x3dccac['indexOf'](_0x109f06,_0x583ca9);
var _0x341bb5=_0x107332!==-0x1&&_0x107332===_0x583ca9;
if(_0x341bb5){
if(_0x3dccac['length']==_0x109f06['length']||_0x109f06['indexOf']('.')===0x0){
_0x5d7d92=!![];

}
}
}else{
return;

}_0x1b0478();

});
_0x3ed624();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x250072['document']?_0x29a4b8(_0x250072,!0x0):function(_0x5c44dc){
if(!_0x5c44dc['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x29a4b8(_0x5c44dc);

}:_0x29a4b8(_0x250072);

}('undefined'!=typeof window?window:this,function(_0x550b1b,_0x378033){
function _0x5f3abf(_0x145f39,_0x42a143){
_0x42a143=_0x42a143||_0x38f654;
var _0x3c3f50=_0x42a143['createElement']('script');
_0x3c3f50['text']=_0x145f39;
_0x42a143['head']['appendChild'](_0x3c3f50)['parentNode']['removeChild'](_0x3c3f50);

}function _0x54fb90(_0x9b89de){
var _0x13c6b1=!!_0x9b89de&&'length'in _0x9b89de&&_0x9b89de['length'],_0x513d48=_0x3eac0c['type'](_0x9b89de);
return'function'!==_0x513d48&&!_0x3eac0c['isWindow'](_0x9b89de)&&('array'===_0x513d48||0x0===_0x13c6b1||'number'==typeof _0x13c6b1&&0x0<_0x13c6b1&&_0x13c6b1-0x1 in _0x9b89de);

}function _0x4b35a6(_0x189339,_0x2a24b7){
return _0x189339['nodeName']&&_0x189339['nodeName']['toLowerCase']()===_0x2a24b7['toLowerCase']();

}function _0x4b1fae(_0x2834f4,_0x51ebe3,_0x14afa4){
return _0x3eac0c['isFunction'](_0x51ebe3)?_0x3eac0c['grep'](_0x2834f4,function(_0x5f0e72,_0x10ea9d){
return!!_0x51ebe3['call'](_0x5f0e72,_0x10ea9d,_0x5f0e72)!==_0x14afa4;

}):_0x51ebe3['nodeType']?_0x3eac0c['grep'](_0x2834f4,function(_0x31d8a7){
return _0x31d8a7===_0x51ebe3!==_0x14afa4;

}):'string'!=typeof _0x51ebe3?_0x3eac0c['grep'](_0x2834f4,function(_0x514338){
return-0x1<_0x53f145['call'](_0x51ebe3,_0x514338)!==_0x14afa4;

}):_0x34c5af['test'](_0x51ebe3)?_0x3eac0c['filter'](_0x51ebe3,_0x2834f4,_0x14afa4):(_0x51ebe3=_0x3eac0c['filter'](_0x51ebe3,_0x2834f4),_0x3eac0c['grep'](_0x2834f4,function(_0x11d78e){
return-0x1<_0x53f145['call'](_0x51ebe3,_0x11d78e)!==_0x14afa4&&0x1===_0x11d78e['nodeType'];

}));

}function _0x3ed40c(_0x3394ac,_0x2064f0){
for(;
(_0x3394ac=_0x3394ac[_0x2064f0])&&0x1!==_0x3394ac['nodeType'];
);
return _0x3394ac;

}function _0x1e927b(_0x571bc6){
return _0x571bc6;

}function _0x4fbb40(_0xe6bb52){
throw _0xe6bb52;

}function _0x23e6e7(_0x314c12,_0x26641a,_0x227acd,_0x3f3214){
var _0x269c66;
try{
_0x314c12&&_0x3eac0c['isFunction'](_0x269c66=_0x314c12['promise'])?_0x269c66['call'](_0x314c12)['done'](_0x26641a)['fail'](_0x227acd):_0x314c12&&_0x3eac0c['isFunction'](_0x269c66=_0x314c12['then'])?_0x269c66['call'](_0x314c12,_0x26641a,_0x227acd):_0x26641a['apply'](void 0x0,[_0x314c12]['slice'](_0x3f3214));

}catch(_0x3c4d0a){
_0x227acd['apply'](void 0x0,[_0x3c4d0a]);

}
}function _0x5933d1(){
_0x38f654['removeEventListener']('DOMContentLoaded',_0x5933d1);
_0x550b1b['removeEventListener']('load',_0x5933d1);
_0x3eac0c['ready']();

}function _0x2d40d3(){
this['expando']=_0x3eac0c['expando']+_0x2d40d3['uid']++;

}function _0x3cb92c(_0x5926ab,_0x2b3578,_0x511de4){
var _0x386313;
if(void 0x0===_0x511de4&&0x1===_0x5926ab['nodeType'])if(_0x386313='data-'+_0x2b3578['replace'](_0x164f1c,'-$&')['toLowerCase'](),_0x511de4=_0x5926ab['getAttribute'](_0x386313),'string'==typeof _0x511de4){
try{
_0x511de4='true'===_0x511de4||'false'!==_0x511de4&&('null'===_0x511de4?null:_0x511de4===+_0x511de4+''?+_0x511de4:_0x5e85d1['test'](_0x511de4)?JSON['parse'](_0x511de4):_0x511de4);

}catch(_0xf89355){

}_0x1f5add['set'](_0x5926ab,_0x2b3578,_0x511de4);

}else _0x511de4=void 0x0;
return _0x511de4;

}function _0x1408c3(_0x411b47,_0x315066,_0x1aaa28,_0x46e35d){
var _0x57a0be,_0x16859b=0x1,_0x527a1f=0x14,_0x35f21d=_0x46e35d?function(){
return _0x46e35d['cur']();

}:function(){
return _0x3eac0c['css'](_0x411b47,_0x315066,'');

},_0x35d2a3=_0x35f21d(),_0x132a66=_0x1aaa28&&_0x1aaa28[0x3]||(_0x3eac0c['cssNumber'][_0x315066]?'':'px'),_0x31e338=(_0x3eac0c['cssNumber'][_0x315066]||'px'!==_0x132a66&&+_0x35d2a3)&&_0xc81510['exec'](_0x3eac0c['css'](_0x411b47,_0x315066));
if(_0x31e338&&_0x31e338[0x3]!==_0x132a66){
_0x132a66=_0x132a66||_0x31e338[0x3];
_0x1aaa28=_0x1aaa28||[];
_0x31e338=+_0x35d2a3||0x1;
do _0x16859b=_0x16859b||'.5',_0x31e338/=_0x16859b,_0x3eac0c['style'](_0x411b47,_0x315066,_0x31e338+_0x132a66);
while(_0x16859b!==(_0x16859b=_0x35f21d()/_0x35d2a3)&&0x1!==_0x16859b&&--_0x527a1f);

}return _0x1aaa28&&(_0x31e338=+_0x31e338||+_0x35d2a3||0x0,_0x57a0be=_0x1aaa28[0x1]?_0x31e338+(_0x1aaa28[0x1]+0x1)*_0x1aaa28[0x2]:+_0x1aaa28[0x2],_0x46e35d&&(_0x46e35d['unit']=_0x132a66,_0x46e35d['start']=_0x31e338,_0x46e35d['end']=_0x57a0be)),_0x57a0be;

}function _0x19ef77(_0x5e3ef9,_0x44555a){
for(var _0x5f21c2,_0x171a97,_0x3fb4ba=[],_0x33c1eb=0x0,_0x712199=_0x5e3ef9['length'];
_0x33c1eb<_0x712199;
_0x33c1eb++)if(_0x171a97=_0x5e3ef9[_0x33c1eb],_0x171a97['style'])if(_0x5f21c2=_0x171a97['style']['display'],_0x44555a){
if('none'===_0x5f21c2&&(_0x3fb4ba[_0x33c1eb]=_0x5bbf12['get'](_0x171a97,'display')||null,_0x3fb4ba[_0x33c1eb]||(_0x171a97['style']['display']='')),''===_0x171a97['style']['display']&&_0x2a5926(_0x171a97)){
_0x5f21c2=_0x3fb4ba;
var _0xac714=_0x33c1eb,_0x5aca7f,_0x4614ca=void 0x0;
_0x5aca7f=_0x171a97['ownerDocument'];
var _0x48cd8d=_0x171a97['nodeName'];
_0x5aca7f=(_0x171a97=_0x1f2749[_0x48cd8d])?_0x171a97:(_0x4614ca=_0x5aca7f['body']['appendChild'](_0x5aca7f['createElement'](_0x48cd8d)),_0x171a97=_0x3eac0c['css'](_0x4614ca,'display'),_0x4614ca['parentNode']['removeChild'](_0x4614ca),'none'===_0x171a97&&(_0x171a97='block'),_0x1f2749[_0x48cd8d]=_0x171a97,_0x171a97);
_0x5f21c2[_0xac714]=_0x5aca7f;

}
}else'none'!==_0x5f21c2&&(_0x3fb4ba[_0x33c1eb]='none',_0x5bbf12['set'](_0x171a97,'display',_0x5f21c2));
for(_0x33c1eb=0x0;
_0x33c1eb<_0x712199;
_0x33c1eb++)null!=_0x3fb4ba[_0x33c1eb]&&(_0x5e3ef9[_0x33c1eb]['style']['display']=_0x3fb4ba[_0x33c1eb]);
return _0x5e3ef9;

}function _0x14e05c(_0x363923,_0x46c7e8){
var _0x5cc29f;
return _0x5cc29f='undefined'!=typeof _0x363923['getElementsByTagName']?_0x363923['getElementsByTagName'](_0x46c7e8||'*'):'undefined'!=typeof _0x363923['querySelectorAll']?_0x363923['querySelectorAll'](_0x46c7e8||'*'):[],void 0x0===_0x46c7e8||_0x46c7e8&&_0x4b35a6(_0x363923,_0x46c7e8)?_0x3eac0c['merge']([_0x363923],_0x5cc29f):_0x5cc29f;

}function _0xd41ecd(_0x53c49b,_0x54d501){
for(var _0x376095=0x0,_0x1504d8=_0x53c49b['length'];
_0x376095<_0x1504d8;
_0x376095++)_0x5bbf12['set'](_0x53c49b[_0x376095],'globalEval',!_0x54d501||_0x5bbf12['get'](_0x54d501[_0x376095],'globalEval'));

}function _0x5d1fac(_0x2c3277,_0x672e98,_0x13890f,_0xd4419d,_0x5759e7){
for(var _0x3ee4cf,_0x3881b1,_0x28b153,_0xbf423c,_0x1d6899=_0x672e98['createDocumentFragment'](),_0x3a3644=[],_0x3fe289=0x0,_0x3f8bcf=_0x2c3277['length'];
_0x3fe289<_0x3f8bcf;
_0x3fe289++)if(_0x3ee4cf=_0x2c3277[_0x3fe289],_0x3ee4cf||0x0===_0x3ee4cf)if('object'===_0x3eac0c['type'](_0x3ee4cf))_0x3eac0c['merge'](_0x3a3644,_0x3ee4cf['nodeType']?[_0x3ee4cf]:_0x3ee4cf);
else if(_0x477315['test'](_0x3ee4cf)){
_0x3881b1=_0x3881b1||_0x1d6899['appendChild'](_0x672e98['createElement']('div'));
_0x28b153=(_0x5e9d08['exec'](_0x3ee4cf)||['',''])[0x1]['toLowerCase']();
_0x28b153=_0x2daca3[_0x28b153]||_0x2daca3['_default'];
_0x3881b1['innerHTML']=_0x28b153[0x1]+_0x3eac0c['htmlPrefilter'](_0x3ee4cf)+_0x28b153[0x2];
for(_0x28b153=_0x28b153[0x0];
_0x28b153--;
)_0x3881b1=_0x3881b1['lastChild'];
_0x3eac0c['merge'](_0x3a3644,_0x3881b1['childNodes']);
_0x3881b1=_0x1d6899['firstChild'];
_0x3881b1['textContent']='';

}else _0x3a3644['push'](_0x672e98['createTextNode'](_0x3ee4cf));
_0x1d6899['textContent']='';
for(_0x3fe289=0x0;
_0x3ee4cf=_0x3a3644[_0x3fe289++];
)if(_0xd4419d&&-0x1<_0x3eac0c['inArray'](_0x3ee4cf,_0xd4419d))_0x5759e7&&_0x5759e7['push'](_0x3ee4cf);
else if(_0xbf423c=_0x3eac0c['contains'](_0x3ee4cf['ownerDocument'],_0x3ee4cf),_0x3881b1=_0x14e05c(_0x1d6899['appendChild'](_0x3ee4cf),'script'),_0xbf423c&&_0xd41ecd(_0x3881b1),_0x13890f)for(_0x28b153=0x0;
_0x3ee4cf=_0x3881b1[_0x28b153++];
)_0xaca942['test'](_0x3ee4cf['type']||'')&&_0x13890f['push'](_0x3ee4cf);
return _0x1d6899;

}function _0x11ad95(){
return!0x0;

}function _0x35d724(){
return!0x1;

}function _0x489094(){
try{
return _0x38f654['activeElement'];

}catch(_0x29b03f){

}
}function _0xede139(_0xb1db4f,_0x485262,_0x4604dd,_0x377631,_0x4631fc,_0x174427){
var _0x55ceae,_0x495f1e;
if('object'==typeof _0x485262){
'string'!=typeof _0x4604dd&&(_0x377631=_0x377631||_0x4604dd,_0x4604dd=void 0x0);
for(_0x495f1e in _0x485262)_0xede139(_0xb1db4f,_0x495f1e,_0x4604dd,_0x377631,_0x485262[_0x495f1e],_0x174427);
return _0xb1db4f;

}if(null==_0x377631&&null==_0x4631fc?(_0x4631fc=_0x4604dd,_0x377631=_0x4604dd=void 0x0):null==_0x4631fc&&('string'==typeof _0x4604dd?(_0x4631fc=_0x377631,_0x377631=void 0x0):(_0x4631fc=_0x377631,_0x377631=_0x4604dd,_0x4604dd=void 0x0)),!0x1===_0x4631fc)_0x4631fc=_0x35d724;
else if(!_0x4631fc)return _0xb1db4f;
return 0x1===_0x174427&&(_0x55ceae=_0x4631fc,_0x4631fc=function(_0x3c25c1){
return _0x3eac0c()['off'](_0x3c25c1),_0x55ceae['apply'](this,arguments);

},_0x4631fc['guid']=_0x55ceae['guid']||(_0x55ceae['guid']=_0x3eac0c['guid']++)),_0xb1db4f['each'](function(){
_0x3eac0c['event']['add'](this,_0x485262,_0x4631fc,_0x377631,_0x4604dd);

});

}function _0x280d0e(_0x4449fe,_0x5cae43){
return _0x4b35a6(_0x4449fe,'table')&&_0x4b35a6(0xb!==_0x5cae43['nodeType']?_0x5cae43:_0x5cae43['firstChild'],'tr')?_0x3eac0c('>tbody',_0x4449fe)[0x0]||_0x4449fe:_0x4449fe;

}function _0x1e50bf(_0x310178){
return _0x310178['type']=(null!==_0x310178['getAttribute']('type'))+'/'+_0x310178['type'],_0x310178;

}function _0x5cab8d(_0x474b69){
var _0x2711ef=_0x3dc803['exec'](_0x474b69['type']);
return _0x2711ef?_0x474b69['type']=_0x2711ef[0x1]:_0x474b69['removeAttribute']('type'),_0x474b69;

}function _0x2c1580(_0x7e1103,_0x2bd0a3){
var _0x14f6e1,_0x1eba85,_0x37c744,_0x41ae81,_0x473b96,_0xb2cbea;
if(0x1===_0x2bd0a3['nodeType']){
if(_0x5bbf12['hasData'](_0x7e1103)&&(_0x14f6e1=_0x5bbf12['access'](_0x7e1103),_0x1eba85=_0x5bbf12['set'](_0x2bd0a3,_0x14f6e1),_0xb2cbea=_0x14f6e1['events']))for(_0x37c744 in(delete _0x1eba85['handle'],_0x1eba85['events']={

},_0xb2cbea)){
_0x14f6e1=0x0;
for(_0x1eba85=_0xb2cbea[_0x37c744]['length'];
_0x14f6e1<_0x1eba85;
_0x14f6e1++)_0x3eac0c['event']['add'](_0x2bd0a3,_0x37c744,_0xb2cbea[_0x37c744][_0x14f6e1]);

}_0x1f5add['hasData'](_0x7e1103)&&(_0x41ae81=_0x1f5add['access'](_0x7e1103),_0x473b96=_0x3eac0c['extend']({

},_0x41ae81),_0x1f5add['set'](_0x2bd0a3,_0x473b96));

}
}function _0x2b3330(_0x28050a,_0x8775d9,_0x3a6646,_0xb4059e){
_0x8775d9=_0x110867['apply']([],_0x8775d9);
var _0x2f8285,_0x3cf3d3,_0xd4cb5a,_0x125757,_0x566099=0x0,_0x19566d=_0x28050a['length'],_0x56b44d=_0x19566d-0x1,_0x3adff6=_0x8775d9[0x0],_0xd780d4=_0x3eac0c['isFunction'](_0x3adff6);
if(_0xd780d4||0x1<_0x19566d&&'string'==typeof _0x3adff6&&!_0x3f012c['checkClone']&&_0x455c1c['test'](_0x3adff6))return _0x28050a['each'](function(_0x79bbad){
var _0x18cb10=_0x28050a['eq'](_0x79bbad);
_0xd780d4&&(_0x8775d9[0x0]=_0x3adff6['call'](this,_0x79bbad,_0x18cb10['html']()));
_0x2b3330(_0x18cb10,_0x8775d9,_0x3a6646,_0xb4059e);

});
if(_0x19566d&&(_0x2f8285=_0x5d1fac(_0x8775d9,_0x28050a[0x0]['ownerDocument'],!0x1,_0x28050a,_0xb4059e),_0x3cf3d3=_0x2f8285['firstChild'],0x1===_0x2f8285['childNodes']['length']&&(_0x2f8285=_0x3cf3d3),_0x3cf3d3||_0xb4059e)){
_0x3cf3d3=_0x3eac0c['map'](_0x14e05c(_0x2f8285,'script'),_0x1e50bf);
for(_0xd4cb5a=_0x3cf3d3['length'];
_0x566099<_0x19566d;
_0x566099++)_0x125757=_0x2f8285,_0x566099!==_0x56b44d&&(_0x125757=_0x3eac0c['clone'](_0x125757,!0x0,!0x0),_0xd4cb5a&&_0x3eac0c['merge'](_0x3cf3d3,_0x14e05c(_0x125757,'script'))),_0x3a6646['call'](_0x28050a[_0x566099],_0x125757,_0x566099);
if(_0xd4cb5a){
_0x2f8285=_0x3cf3d3[_0x3cf3d3['length']-0x1]['ownerDocument'];
_0x3eac0c['map'](_0x3cf3d3,_0x5cab8d);
for(_0x566099=0x0;
_0x566099<_0xd4cb5a;
_0x566099++)_0x125757=_0x3cf3d3[_0x566099],_0xaca942['test'](_0x125757['type']||'')&&!_0x5bbf12['access'](_0x125757,'globalEval')&&_0x3eac0c['contains'](_0x2f8285,_0x125757)&&(_0x125757['src']?_0x3eac0c['_evalUrl']&&_0x3eac0c['_evalUrl'](_0x125757['src']):_0x5f3abf(_0x125757['textContent']['replace'](_0x31f864,''),_0x2f8285));

}
}return _0x28050a;

}function _0x10303e(_0x6ae833,_0x470292,_0x1f0364){
for(var _0x23ef3a=_0x470292?_0x3eac0c['filter'](_0x470292,_0x6ae833):_0x6ae833,_0xcb94a6=0x0;
null!=(_0x470292=_0x23ef3a[_0xcb94a6]);
_0xcb94a6++)_0x1f0364||0x1!==_0x470292['nodeType']||_0x3eac0c['cleanData'](_0x14e05c(_0x470292)),_0x470292['parentNode']&&(_0x1f0364&&_0x3eac0c['contains'](_0x470292['ownerDocument'],_0x470292)&&_0xd41ecd(_0x14e05c(_0x470292,'script')),_0x470292['parentNode']['removeChild'](_0x470292));
return _0x6ae833;

}function _0x53a00d(_0x1c8aed,_0x599f3f,_0x580e1a){
var _0x3632c4,_0x760f55,_0x5b3d5a,_0x3d5751,_0x114968=_0x1c8aed['style'];
return _0x580e1a=_0x580e1a||_0x106c37(_0x1c8aed),_0x580e1a&&(_0x3d5751=_0x580e1a['getPropertyValue'](_0x599f3f)||_0x580e1a[_0x599f3f],''!==_0x3d5751||_0x3eac0c['contains'](_0x1c8aed['ownerDocument'],_0x1c8aed)||(_0x3d5751=_0x3eac0c['style'](_0x1c8aed,_0x599f3f)),!_0x3f012c['pixelMarginRight']()&&_0x228d5d['test'](_0x3d5751)&&_0x31e887['test'](_0x599f3f)&&(_0x3632c4=_0x114968['width'],_0x760f55=_0x114968['minWidth'],_0x5b3d5a=_0x114968['maxWidth'],_0x114968['minWidth']=_0x114968['maxWidth']=_0x114968['width']=_0x3d5751,_0x3d5751=_0x580e1a['width'],_0x114968['width']=_0x3632c4,_0x114968['minWidth']=_0x760f55,_0x114968['maxWidth']=_0x5b3d5a)),void 0x0!==_0x3d5751?_0x3d5751+'':_0x3d5751;

}function _0x59b457(_0x1ff0f4,_0x48ec4b){
return{
'get':function(){
return _0x1ff0f4()?void delete this['get']:(this['get']=_0x48ec4b)['apply'](this,arguments);

}
};

}function _0x5a382f(_0x1d6106){
var _0x3241cf=_0x3eac0c['cssProps'][_0x1d6106];
if(!_0x3241cf){
var _0x3241cf=_0x3eac0c['cssProps'],_0x166513;
_0x18243e:if(_0x166513=_0x1d6106,!(_0x166513 in _0x20a095)){
for(var _0x36b9b8=_0x166513[0x0]['toUpperCase']()+_0x166513['slice'](0x1),_0x35ab6a=_0x1768f4['length'];
_0x35ab6a--;
)if(_0x166513=_0x1768f4[_0x35ab6a]+_0x36b9b8,_0x166513 in _0x20a095)break _0x18243e;
_0x166513=void 0x0;

}_0x3241cf=_0x3241cf[_0x1d6106]=_0x166513||_0x1d6106;

}return _0x3241cf;

}function _0x4171d0(_0x344eed,_0x3fcb7a,_0x2a48aa){
return(_0x344eed=_0xc81510['exec'](_0x3fcb7a))?Math['max'](0x0,_0x344eed[0x2]-(_0x2a48aa||0x0))+(_0x344eed[0x3]||'px'):_0x3fcb7a;

}function _0x1abc3d(_0x2d6624,_0x4c04ec,_0x39365a,_0x361107,_0x8ef415){
var _0x14f259=0x0;
for(_0x4c04ec=_0x39365a===(_0x361107?'border':'content')?0x4:'width'===_0x4c04ec?0x1:0x0;
0x4>_0x4c04ec;
_0x4c04ec+=0x2)'margin'===_0x39365a&&(_0x14f259+=_0x3eac0c['css'](_0x2d6624,_0x39365a+_0x46949d[_0x4c04ec],!0x0,_0x8ef415)),_0x361107?('content'===_0x39365a&&(_0x14f259-=_0x3eac0c['css'](_0x2d6624,'padding'+_0x46949d[_0x4c04ec],!0x0,_0x8ef415)),'margin'!==_0x39365a&&(_0x14f259-=_0x3eac0c['css'](_0x2d6624,'border'+_0x46949d[_0x4c04ec]+'Width',!0x0,_0x8ef415))):(_0x14f259+=_0x3eac0c['css'](_0x2d6624,'padding'+_0x46949d[_0x4c04ec],!0x0,_0x8ef415),'padding'!==_0x39365a&&(_0x14f259+=_0x3eac0c['css'](_0x2d6624,'border'+_0x46949d[_0x4c04ec]+'Width',!0x0,_0x8ef415)));
return _0x14f259;

}function _0x193bd8(_0x5872ba,_0x3314c6,_0x271beb){
var _0x33aadb,_0xc0ec0d=_0x106c37(_0x5872ba),_0x42daf9=_0x53a00d(_0x5872ba,_0x3314c6,_0xc0ec0d),_0x58ec3e='border-box'===_0x3eac0c['css'](_0x5872ba,'boxSizing',!0x1,_0xc0ec0d);
return _0x228d5d['test'](_0x42daf9)?_0x42daf9:(_0x33aadb=_0x58ec3e&&(_0x3f012c['boxSizingReliable']()||_0x42daf9===_0x5872ba['style'][_0x3314c6]),'auto'===_0x42daf9&&(_0x42daf9=_0x5872ba['offset'+_0x3314c6[0x0]['toUpperCase']()+_0x3314c6['slice'](0x1)]),_0x42daf9=parseFloat(_0x42daf9)||0x0,_0x42daf9+_0x1abc3d(_0x5872ba,_0x3314c6,_0x271beb||(_0x58ec3e?'border':'content'),_0x33aadb,_0xc0ec0d)+'px');

}function _0x234581(_0x4c9b3d,_0x3e6ab0,_0x379800,_0x4a3fdd,_0x2ffaee){
return new _0x234581['prototype']['init'](_0x4c9b3d,_0x3e6ab0,_0x379800,_0x4a3fdd,_0x2ffaee);

}function _0x15fa40(){
_0x2a65fc&&(!0x1===_0x38f654['hidden']&&_0x550b1b['requestAnimationFrame']?_0x550b1b['requestAnimationFrame'](_0x15fa40):_0x550b1b['setTimeout'](_0x15fa40,_0x3eac0c['fx']['interval']),_0x3eac0c['fx']['tick']());

}function _0x2549c9(){
return _0x550b1b['setTimeout'](function(){
_0x309555=void 0x0;

}),_0x309555=_0x3eac0c['now']();

}function _0x11c487(_0x20d217,_0x529177){
var _0x1f4f2f,_0x33675c=0x0,_0x58e639={
'height':_0x20d217
};
for(_0x529177=_0x529177?0x1:0x0;
0x4>_0x33675c;
_0x33675c+=0x2-_0x529177)_0x1f4f2f=_0x46949d[_0x33675c],_0x58e639['margin'+_0x1f4f2f]=_0x58e639['padding'+_0x1f4f2f]=_0x20d217;
return _0x529177&&(_0x58e639['opacity']=_0x58e639['width']=_0x20d217),_0x58e639;

}function _0x6e9f44(_0x1b6a46,_0x3586ce,_0x5b8595){
for(var _0x3b1d21,_0x4c484a=(_0x44d44f['tweeners'][_0x3586ce]||[])['concat'](_0x44d44f['tweeners']['*']),_0x57b35d=0x0,_0x16c499=_0x4c484a['length'];
_0x57b35d<_0x16c499;
_0x57b35d++)if(_0x3b1d21=_0x4c484a[_0x57b35d]['call'](_0x5b8595,_0x3586ce,_0x1b6a46))return _0x3b1d21;

}function _0x44d44f(_0xe065d6,_0x589c7c,_0xb48a68){
var _0xb0c37e,_0x4c3629,_0x302bb5=0x0,_0x1fec15=_0x44d44f['prefilters']['length'],_0x425d84=_0x3eac0c['Deferred']()['always'](function(){
delete _0x48882c['elem'];

}),_0x48882c=function(){
if(_0x4c3629)return!0x1;
for(var _0x89c753=_0x309555||_0x2549c9(),_0x89c753=Math['max'](0x0,_0x4dd44f['startTime']+_0x4dd44f['duration']-_0x89c753),_0x4ddbb2=0x1-(_0x89c753/_0x4dd44f['duration']||0x0),_0x1d3fd6=0x0,_0x3c615a=_0x4dd44f['tweens']['length'];
_0x1d3fd6<_0x3c615a;
_0x1d3fd6++)_0x4dd44f['tweens'][_0x1d3fd6]['run'](_0x4ddbb2);
return _0x425d84['notifyWith'](_0xe065d6,[_0x4dd44f,_0x4ddbb2,_0x89c753]),0x1>_0x4ddbb2&&_0x3c615a?_0x89c753:(_0x3c615a||_0x425d84['notifyWith'](_0xe065d6,[_0x4dd44f,0x1,0x0]),_0x425d84['resolveWith'](_0xe065d6,[_0x4dd44f]),!0x1);

},_0x4dd44f=_0x425d84['promise']({
'elem':_0xe065d6,'props':_0x3eac0c['extend']({

},_0x589c7c),'opts':_0x3eac0c['extend'](!0x0,{
'specialEasing':{

},'easing':_0x3eac0c['easing']['_default']
},_0xb48a68),'originalProperties':_0x589c7c,'originalOptions':_0xb48a68,'startTime':_0x309555||_0x2549c9(),'duration':_0xb48a68['duration'],'tweens':[],'createTween':function(_0x3b9679,_0x1aa2ad){
var _0x254873=_0x3eac0c['Tween'](_0xe065d6,_0x4dd44f['opts'],_0x3b9679,_0x1aa2ad,_0x4dd44f['opts']['specialEasing'][_0x3b9679]||_0x4dd44f['opts']['easing']);
return _0x4dd44f['tweens']['push'](_0x254873),_0x254873;

},'stop':function(_0x22f3d5){
var _0x575d97=0x0,_0x13fb5b=_0x22f3d5?_0x4dd44f['tweens']['length']:0x0;
if(_0x4c3629)return this;
for(_0x4c3629=!0x0;
_0x575d97<_0x13fb5b;
_0x575d97++)_0x4dd44f['tweens'][_0x575d97]['run'](0x1);
return _0x22f3d5?(_0x425d84['notifyWith'](_0xe065d6,[_0x4dd44f,0x1,0x0]),_0x425d84['resolveWith'](_0xe065d6,[_0x4dd44f,_0x22f3d5])):_0x425d84['rejectWith'](_0xe065d6,[_0x4dd44f,_0x22f3d5]),this;

}
});
_0x589c7c=_0x4dd44f['props'];
_0xb48a68=_0x4dd44f['opts']['specialEasing'];
var _0x3f5cfa,_0x327577,_0x181bec,_0x2c11be;
for(_0xb0c37e in _0x589c7c)if(_0x3f5cfa=_0x3eac0c['camelCase'](_0xb0c37e),_0x327577=_0xb48a68[_0x3f5cfa],_0x181bec=_0x589c7c[_0xb0c37e],Array['isArray'](_0x181bec)&&(_0x327577=_0x181bec[0x1],_0x181bec=_0x589c7c[_0xb0c37e]=_0x181bec[0x0]),_0xb0c37e!==_0x3f5cfa&&(_0x589c7c[_0x3f5cfa]=_0x181bec,delete _0x589c7c[_0xb0c37e]),_0x2c11be=_0x3eac0c['cssHooks'][_0x3f5cfa],_0x2c11be&&'expand'in _0x2c11be)for(_0xb0c37e in(_0x181bec=_0x2c11be['expand'](_0x181bec),delete _0x589c7c[_0x3f5cfa],_0x181bec))_0xb0c37e in _0x589c7c||(_0x589c7c[_0xb0c37e]=_0x181bec[_0xb0c37e],_0xb48a68[_0xb0c37e]=_0x327577);
else _0xb48a68[_0x3f5cfa]=_0x327577;
for(;
_0x302bb5<_0x1fec15;
_0x302bb5++)if(_0xb0c37e=_0x44d44f['prefilters'][_0x302bb5]['call'](_0x4dd44f,_0xe065d6,_0x589c7c,_0x4dd44f['opts']))return _0x3eac0c['isFunction'](_0xb0c37e['stop'])&&(_0x3eac0c['_queueHooks'](_0x4dd44f['elem'],_0x4dd44f['opts']['queue'])['stop']=_0x3eac0c['proxy'](_0xb0c37e['stop'],_0xb0c37e)),_0xb0c37e;
return _0x3eac0c['map'](_0x589c7c,_0x6e9f44,_0x4dd44f),_0x3eac0c['isFunction'](_0x4dd44f['opts']['start'])&&_0x4dd44f['opts']['start']['call'](_0xe065d6,_0x4dd44f),_0x4dd44f['progress'](_0x4dd44f['opts']['progress'])['done'](_0x4dd44f['opts']['done'],_0x4dd44f['opts']['complete'])['fail'](_0x4dd44f['opts']['fail'])['always'](_0x4dd44f['opts']['always']),_0x3eac0c['fx']['timer'](_0x3eac0c['extend'](_0x48882c,{
'elem':_0xe065d6,'anim':_0x4dd44f,'queue':_0x4dd44f['opts']['queue']
})),_0x4dd44f;

}function _0x33d7df(_0x5bd21c){
return(_0x5bd21c['match'](_0x502c52)||[])['join']('\x20');

}function _0x5bf608(_0xbff4d5){
return _0xbff4d5['getAttribute']&&_0xbff4d5['getAttribute']('class')||'';

}function _0x4f2ebd(_0x3eeb69,_0x4e86c1,_0x526805,_0x60c76f){
var _0x482195;
if(Array['isArray'](_0x4e86c1))_0x3eac0c['each'](_0x4e86c1,function(_0x221a9d,_0x594927){
_0x526805||_0x3f7819['test'](_0x3eeb69)?_0x60c76f(_0x3eeb69,_0x594927):_0x4f2ebd(_0x3eeb69+'['+('object'==typeof _0x594927&&null!=_0x594927?_0x221a9d:'')+']',_0x594927,_0x526805,_0x60c76f);

});
else if(_0x526805||'object'!==_0x3eac0c['type'](_0x4e86c1))_0x60c76f(_0x3eeb69,_0x4e86c1);
else for(_0x482195 in _0x4e86c1)_0x4f2ebd(_0x3eeb69+'['+_0x482195+']',_0x4e86c1[_0x482195],_0x526805,_0x60c76f);

}function _0x383d11(_0x253ea3){
return function(_0x125c7a,_0x3a381d){
'string'!=typeof _0x125c7a&&(_0x3a381d=_0x125c7a,_0x125c7a='*');
var _0x29a205,_0x1331be=0x0,_0x357b98=_0x125c7a['toLowerCase']()['match'](_0x502c52)||[];
if(_0x3eac0c['isFunction'](_0x3a381d))for(;
_0x29a205=_0x357b98[_0x1331be++];
)'+'===_0x29a205[0x0]?(_0x29a205=_0x29a205['slice'](0x1)||'*',(_0x253ea3[_0x29a205]=_0x253ea3[_0x29a205]||[])['unshift'](_0x3a381d)):(_0x253ea3[_0x29a205]=_0x253ea3[_0x29a205]||[])['push'](_0x3a381d);

};

}function _0x1ebe5d(_0x3391e5,_0x4d3c4b,_0x302de0,_0xae4dee){
function _0x567f7e(_0x28c2d6){
var _0x13385b;
return _0x32ac2f[_0x28c2d6]=!0x0,_0x3eac0c['each'](_0x3391e5[_0x28c2d6]||[],function(_0x322e7c,_0x4e977a){
var _0x55e93e=_0x4e977a(_0x4d3c4b,_0x302de0,_0xae4dee);
return'string'!=typeof _0x55e93e||_0x154554||_0x32ac2f[_0x55e93e]?_0x154554?!(_0x13385b=_0x55e93e):void 0x0:(_0x4d3c4b['dataTypes']['unshift'](_0x55e93e),_0x567f7e(_0x55e93e),!0x1);

}),_0x13385b;

}var _0x32ac2f={

},_0x154554=_0x3391e5===_0x2e0d33;
return _0x567f7e(_0x4d3c4b['dataTypes'][0x0])||!_0x32ac2f['*']&&_0x567f7e('*');

}function _0x13ac47(_0x1757cf,_0x1c97e8){
var _0x57cbb5,_0x580612,_0x4e0233=_0x3eac0c['ajaxSettings']['flatOptions']||{

};
for(_0x57cbb5 in _0x1c97e8)void 0x0!==_0x1c97e8[_0x57cbb5]&&((_0x4e0233[_0x57cbb5]?_0x1757cf:_0x580612||(_0x580612={

}))[_0x57cbb5]=_0x1c97e8[_0x57cbb5]);
return _0x580612&&_0x3eac0c['extend'](!0x0,_0x1757cf,_0x580612),_0x1757cf;

}var _0x4277fb=[],_0x38f654=_0x550b1b['document'],_0x50974c=Object['getPrototypeOf'],_0x17a243=_0x4277fb['slice'],_0x110867=_0x4277fb['concat'],_0x16270b=_0x4277fb['push'],_0x53f145=_0x4277fb['indexOf'],_0x30341d={

},_0x25fb4b=_0x30341d['toString'],_0x32e709=_0x30341d['hasOwnProperty'],_0x13963b=_0x32e709['toString'],_0x129e55=_0x13963b['call'](Object),_0x3f012c={

},_0x3eac0c=function(_0x3b4157,_0x43303e){
return new _0x3eac0c['fn']['init'](_0x3b4157,_0x43303e);

},_0x8cf1b5=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0xd2053d=/^-ms-/,_0x31c438=/-([a-z])/g,_0x414a38=function(_0x3b998c,_0x25a174){
return _0x25a174['toUpperCase']();

};
_0x3eac0c['fn']=_0x3eac0c['prototype']={
'jquery':'3.2.1','constructor':_0x3eac0c,'length':0x0,'toArray':function(){
return _0x17a243['call'](this);

},'get':function(_0x1978a3){
return null==_0x1978a3?_0x17a243['call'](this):0x0>_0x1978a3?this[_0x1978a3+this['length']]:this[_0x1978a3];

},'pushStack':function(_0x3e55fe){
_0x3e55fe=_0x3eac0c['merge'](this['constructor'](),_0x3e55fe);
return _0x3e55fe['prevObject']=this,_0x3e55fe;

},'each':function(_0x37b275){
return _0x3eac0c['each'](this,_0x37b275);

},'map':function(_0x1d57c9){
return this['pushStack'](_0x3eac0c['map'](this,function(_0x2ab899,_0x53e706){
return _0x1d57c9['call'](_0x2ab899,_0x53e706,_0x2ab899);

}));

},'slice':function(){
return this['pushStack'](_0x17a243['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x38f631){
var _0x588233=this['length'];
_0x38f631=+_0x38f631+(0x0>_0x38f631?_0x588233:0x0);
return this['pushStack'](0x0<=_0x38f631&&_0x38f631<_0x588233?[this[_0x38f631]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x16270b,'sort':_0x4277fb['sort'],'splice':_0x4277fb['splice']
};
_0x3eac0c['extend']=_0x3eac0c['fn']['extend']=function(){
var _0x25bbc4,_0x5f7914,_0xbbfe59,_0x7d392,_0x4d94d7,_0x4c02a1,_0x1717ca=arguments[0x0]||{

},_0x13243c=0x1,_0x41c8b2=arguments['length'],_0x1d8ee3=!0x1;
'boolean'==typeof _0x1717ca&&(_0x1d8ee3=_0x1717ca,_0x1717ca=arguments[_0x13243c]||{

},_0x13243c++);
'object'==typeof _0x1717ca||_0x3eac0c['isFunction'](_0x1717ca)||(_0x1717ca={

});
for(_0x13243c===_0x41c8b2&&(_0x1717ca=this,_0x13243c--);
_0x13243c<_0x41c8b2;
_0x13243c++)if(null!=(_0x25bbc4=arguments[_0x13243c]))for(_0x5f7914 in _0x25bbc4)_0xbbfe59=_0x1717ca[_0x5f7914],_0x7d392=_0x25bbc4[_0x5f7914],_0x1717ca!==_0x7d392&&(_0x1d8ee3&&_0x7d392&&(_0x3eac0c['isPlainObject'](_0x7d392)||(_0x4d94d7=Array['isArray'](_0x7d392)))?(_0x4d94d7?(_0x4d94d7=!0x1,_0x4c02a1=_0xbbfe59&&Array['isArray'](_0xbbfe59)?_0xbbfe59:[]):_0x4c02a1=_0xbbfe59&&_0x3eac0c['isPlainObject'](_0xbbfe59)?_0xbbfe59:{

},_0x1717ca[_0x5f7914]=_0x3eac0c['extend'](_0x1d8ee3,_0x4c02a1,_0x7d392)):void 0x0!==_0x7d392&&(_0x1717ca[_0x5f7914]=_0x7d392));
return _0x1717ca;

};
_0x3eac0c['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x5e21c1){
throw Error(_0x5e21c1);

},'noop':function(){

},'isFunction':function(_0x361640){
return'function'===_0x3eac0c['type'](_0x361640);

},'isWindow':function(_0x2f0ee9){
return null!=_0x2f0ee9&&_0x2f0ee9===_0x2f0ee9['window'];

},'isNumeric':function(_0x16eabd){
var _0x2cfd0a=_0x3eac0c['type'](_0x16eabd);
return('number'===_0x2cfd0a||'string'===_0x2cfd0a)&&!isNaN(_0x16eabd-parseFloat(_0x16eabd));

},'isPlainObject':function(_0x24bb79){
var _0x5d8c95,_0x8279d6;
return!(!_0x24bb79||'[object\x20Object]'!==_0x25fb4b['call'](_0x24bb79))&&(!(_0x5d8c95=_0x50974c(_0x24bb79))||(_0x8279d6=_0x32e709['call'](_0x5d8c95,'constructor')&&_0x5d8c95['constructor'],'function'==typeof _0x8279d6&&_0x13963b['call'](_0x8279d6)===_0x129e55));

},'isEmptyObject':function(_0x2851dd){
for(var _0x893f6f in _0x2851dd)return!0x1;
return!0x0;

},'type':function(_0x4e776d){
return null==_0x4e776d?_0x4e776d+'':'object'==typeof _0x4e776d||'function'==typeof _0x4e776d?_0x30341d[_0x25fb4b['call'](_0x4e776d)]||'object':typeof _0x4e776d;

},'globalEval':function(_0x340403){
_0x5f3abf(_0x340403);

},'camelCase':function(_0x327ee6){
return _0x327ee6['replace'](_0xd2053d,'ms-')['replace'](_0x31c438,_0x414a38);

},'each':function(_0x3c40fd,_0x4499d8){
var _0x470f38,_0x4a26c7=0x0;
if(_0x54fb90(_0x3c40fd))for(_0x470f38=_0x3c40fd['length'];
_0x4a26c7<_0x470f38&&!0x1!==_0x4499d8['call'](_0x3c40fd[_0x4a26c7],_0x4a26c7,_0x3c40fd[_0x4a26c7]);
_0x4a26c7++);
else for(_0x4a26c7 in _0x3c40fd)if(!0x1===_0x4499d8['call'](_0x3c40fd[_0x4a26c7],_0x4a26c7,_0x3c40fd[_0x4a26c7]))break;
return _0x3c40fd;

},'trim':function(_0x4b312b){
return null==_0x4b312b?'':(_0x4b312b+'')['replace'](_0x8cf1b5,'');

},'makeArray':function(_0x5c9028,_0x20182a){
var _0x191f77=_0x20182a||[];
return null!=_0x5c9028&&(_0x54fb90(Object(_0x5c9028))?_0x3eac0c['merge'](_0x191f77,'string'==typeof _0x5c9028?[_0x5c9028]:_0x5c9028):_0x16270b['call'](_0x191f77,_0x5c9028)),_0x191f77;

},'inArray':function(_0x13beba,_0x2068f9,_0x6e7726){
return null==_0x2068f9?-0x1:_0x53f145['call'](_0x2068f9,_0x13beba,_0x6e7726);

},'merge':function(_0x30c836,_0x512fdc){
for(var _0x3f3201=+_0x512fdc['length'],_0x51b508=0x0,_0x237685=_0x30c836['length'];
_0x51b508<_0x3f3201;
_0x51b508++)_0x30c836[_0x237685++]=_0x512fdc[_0x51b508];
return _0x30c836['length']=_0x237685,_0x30c836;

},'grep':function(_0x582e15,_0x54b1e0,_0x5f3b40){
for(var _0x36a32a=[],_0x2e32de=0x0,_0x32a96f=_0x582e15['length'],_0x5a7be3=!_0x5f3b40;
_0x2e32de<_0x32a96f;
_0x2e32de++)_0x5f3b40=!_0x54b1e0(_0x582e15[_0x2e32de],_0x2e32de),_0x5f3b40!==_0x5a7be3&&_0x36a32a['push'](_0x582e15[_0x2e32de]);
return _0x36a32a;

},'map':function(_0x4833cd,_0xb593c3,_0x27c47d){
var _0x1ea2f1,_0x924662,_0x13e580=0x0,_0x53f312=[];
if(_0x54fb90(_0x4833cd))for(_0x1ea2f1=_0x4833cd['length'];
_0x13e580<_0x1ea2f1;
_0x13e580++)_0x924662=_0xb593c3(_0x4833cd[_0x13e580],_0x13e580,_0x27c47d),null!=_0x924662&&_0x53f312['push'](_0x924662);
else for(_0x13e580 in _0x4833cd)_0x924662=_0xb593c3(_0x4833cd[_0x13e580],_0x13e580,_0x27c47d),null!=_0x924662&&_0x53f312['push'](_0x924662);
return _0x110867['apply']([],_0x53f312);

},'guid':0x1,'proxy':function(_0x5763d6,_0x46749e){
var _0x304ca9,_0x197a26,_0x3eb91c;
if('string'==typeof _0x46749e&&(_0x304ca9=_0x5763d6[_0x46749e],_0x46749e=_0x5763d6,_0x5763d6=_0x304ca9),_0x3eac0c['isFunction'](_0x5763d6))return _0x197a26=_0x17a243['call'](arguments,0x2),_0x3eb91c=function(){
return _0x5763d6['apply'](_0x46749e||this,_0x197a26['concat'](_0x17a243['call'](arguments)));

},_0x3eb91c['guid']=_0x5763d6['guid']=_0x5763d6['guid']||_0x3eac0c['guid']++,_0x3eb91c;

},'now':Date['now'],'support':_0x3f012c
});
'function'==typeof Symbol&&(_0x3eac0c['fn'][Symbol['iterator']]=_0x4277fb[Symbol['iterator']]);
_0x3eac0c['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x21bbfa,_0x371526){
_0x30341d['[object\x20'+_0x371526+']']=_0x371526['toLowerCase']();

});
var _0xb16049,_0x66a8df=_0x550b1b,_0x23e48e=function(_0x6d4e0,_0x5b675b,_0x52c973,_0x4696de){
var _0x574d11,_0xe00684,_0x209af9,_0x2d2584,_0xd44c93,_0x5b5e79=_0x5b675b&&_0x5b675b['ownerDocument'],_0x470307=_0x5b675b?_0x5b675b['nodeType']:0x9;
if(_0x52c973=_0x52c973||[],'string'!=typeof _0x6d4e0||!_0x6d4e0||0x1!==_0x470307&&0x9!==_0x470307&&0xb!==_0x470307)return _0x52c973;
if(!_0x4696de&&((_0x5b675b?_0x5b675b['ownerDocument']||_0x5b675b:_0x22eb45)!==_0x113249&&_0x2baa51(_0x5b675b),_0x5b675b=_0x5b675b||_0x113249,_0x229641)){
if(0xb!==_0x470307&&(_0x2d2584=_0x1ac9da['exec'](_0x6d4e0)))if(_0x574d11=_0x2d2584[0x1])if(0x9===_0x470307){
if(!(_0xe00684=_0x5b675b['getElementById'](_0x574d11)))return _0x52c973;
if(_0xe00684['id']===_0x574d11)return _0x52c973['push'](_0xe00684),_0x52c973;

}else{
if(_0x5b5e79&&(_0xe00684=_0x5b5e79['getElementById'](_0x574d11))&&_0x14c26f(_0x5b675b,_0xe00684)&&_0xe00684['id']===_0x574d11)return _0x52c973['push'](_0xe00684),_0x52c973;

}else{
if(_0x2d2584[0x2])return _0x56db31['apply'](_0x52c973,_0x5b675b['getElementsByTagName'](_0x6d4e0)),_0x52c973;
if((_0x574d11=_0x2d2584[0x3])&&_0x3c658a['getElementsByClassName']&&_0x5b675b['getElementsByClassName'])return _0x56db31['apply'](_0x52c973,_0x5b675b['getElementsByClassName'](_0x574d11)),_0x52c973;

}if(_0x3c658a['qsa']&&!_0x257e9b[_0x6d4e0+'\x20']&&(!_0x3f5088||!_0x3f5088['test'](_0x6d4e0))){
if(0x1!==_0x470307)_0x5b5e79=_0x5b675b,_0xd44c93=_0x6d4e0;
else if('object'!==_0x5b675b['nodeName']['toLowerCase']()){
(_0x209af9=_0x5b675b['getAttribute']('id'))?_0x209af9=_0x209af9['replace'](_0x115173,_0x1941d6):_0x5b675b['setAttribute']('id',_0x209af9=_0x6888f0);
_0xe00684=_0x460662(_0x6d4e0);
for(_0x574d11=_0xe00684['length'];
_0x574d11--;
)_0xe00684[_0x574d11]='#'+_0x209af9+'\x20'+_0x2a294a(_0xe00684[_0x574d11]);
_0xd44c93=_0xe00684['join'](',');
_0x5b5e79=_0xe92477['test'](_0x6d4e0)&&_0x458d6e(_0x5b675b['parentNode'])||_0x5b675b;

}if(_0xd44c93)try{
return _0x56db31['apply'](_0x52c973,_0x5b5e79['querySelectorAll'](_0xd44c93)),_0x52c973;

}catch(_0xab0714){

}finally{
_0x209af9===_0x6888f0&&_0x5b675b['removeAttribute']('id');

}
}
}return _0x9fd2eb(_0x6d4e0['replace'](_0x30681f,'$1'),_0x5b675b,_0x52c973,_0x4696de);

},_0x2cb2a6=function(){
function _0x470f69(_0x456601,_0x3706c8){
return _0x5caebf['push'](_0x456601+'\x20')>_0x3f5805['cacheLength']&&delete _0x470f69[_0x5caebf['shift']()],_0x470f69[_0x456601+'\x20']=_0x3706c8;

}var _0x5caebf=[];
return _0x470f69;

},_0x5b724c=function(_0x2ec0ad){
return _0x2ec0ad[_0x6888f0]=!0x0,_0x2ec0ad;

},_0x309010=function(_0x1f41d4){
var _0x57c67b=_0x113249['createElement']('fieldset');
try{
return!!_0x1f41d4(_0x57c67b);

}catch(_0x1f2857){
return!0x1;

}finally{
_0x57c67b['parentNode']&&_0x57c67b['parentNode']['removeChild'](_0x57c67b);

}
},_0x1b43a6=function(_0x3d20b3,_0x273e3b){
for(var _0x25278f=_0x3d20b3['split']('|'),_0x187bf6=_0x25278f['length'];
_0x187bf6--;
)_0x3f5805['attrHandle'][_0x25278f[_0x187bf6]]=_0x273e3b;

},_0x2a447d=function(_0x440bb9,_0x202e48){
var _0x54ee54=_0x202e48&&_0x440bb9,_0x833643=_0x54ee54&&0x1===_0x440bb9['nodeType']&&0x1===_0x202e48['nodeType']&&_0x440bb9['sourceIndex']-_0x202e48['sourceIndex'];
if(_0x833643)return _0x833643;
if(_0x54ee54)for(;
_0x54ee54=_0x54ee54['nextSibling'];
)if(_0x54ee54===_0x202e48)return-0x1;
return _0x440bb9?0x1:-0x1;

},_0x46c564=function(_0x5d838a){
return function(_0x21d695){
return'input'===_0x21d695['nodeName']['toLowerCase']()&&_0x21d695['type']===_0x5d838a;

};

},_0x1ed10a=function(_0x3bbe78){
return function(_0xf9b24){
var _0x4704b8=_0xf9b24['nodeName']['toLowerCase']();
return('input'===_0x4704b8||'button'===_0x4704b8)&&_0xf9b24['type']===_0x3bbe78;

};

},_0x3283ee=function(_0x357f31){
return function(_0x18aec4){
return'form'in _0x18aec4?_0x18aec4['parentNode']&&!0x1===_0x18aec4['disabled']?'label'in _0x18aec4?'label'in _0x18aec4['parentNode']?_0x18aec4['parentNode']['disabled']===_0x357f31:_0x18aec4['disabled']===_0x357f31:_0x18aec4['isDisabled']===_0x357f31||_0x18aec4['isDisabled']!==!_0x357f31&&_0x28279c(_0x18aec4)===_0x357f31:_0x18aec4['disabled']===_0x357f31:'label'in _0x18aec4&&_0x18aec4['disabled']===_0x357f31;

};

},_0x46159d=function(_0x5a09ef){
return _0x5b724c(function(_0x4cdbe6){
return _0x4cdbe6=+_0x4cdbe6,_0x5b724c(function(_0x2337c5,_0x28381c){
for(var _0x40f73f,_0x4aa543=_0x5a09ef([],_0x2337c5['length'],_0x4cdbe6),_0x149329=_0x4aa543['length'];
_0x149329--;
)_0x2337c5[_0x40f73f=_0x4aa543[_0x149329]]&&(_0x2337c5[_0x40f73f]=!(_0x28381c[_0x40f73f]=_0x2337c5[_0x40f73f]));

});

});

},_0x458d6e=function(_0x27bc7c){
return _0x27bc7c&&'undefined'!=typeof _0x27bc7c['getElementsByTagName']&&_0x27bc7c;

},_0x11c4da=function(){

},_0x2a294a=function(_0x394f26){
for(var _0x2ba3b1=0x0,_0x55f412=_0x394f26['length'],_0x4820d6='';
_0x2ba3b1<_0x55f412;
_0x2ba3b1++)_0x4820d6+=_0x394f26[_0x2ba3b1]['value'];
return _0x4820d6;

},_0x18986f=function(_0x302949,_0x259f41,_0xffdcd0){
var _0x43bae1=_0x259f41['dir'],_0xd69bc2=_0x259f41['next'],_0x5536e4=_0xd69bc2||_0x43bae1,_0x4af6d5=_0xffdcd0&&'parentNode'===_0x5536e4,_0x493991=_0x3c355b++;
return _0x259f41['first']?function(_0x338da7,_0x4c2a0f,_0x5b7f3d){
for(;
_0x338da7=_0x338da7[_0x43bae1];
)if(0x1===_0x338da7['nodeType']||_0x4af6d5)return _0x302949(_0x338da7,_0x4c2a0f,_0x5b7f3d);
return!0x1;

}:function(_0x14ed91,_0x24ac64,_0x249b9c){
var _0x2e6848,_0x1468db,_0x5cc125,_0x43c4ad=[_0x85fa1d,_0x493991];
if(_0x249b9c)for(;
_0x14ed91=_0x14ed91[_0x43bae1];
){
if((0x1===_0x14ed91['nodeType']||_0x4af6d5)&&_0x302949(_0x14ed91,_0x24ac64,_0x249b9c))return!0x0;

}else for(;
_0x14ed91=_0x14ed91[_0x43bae1];
)if(0x1===_0x14ed91['nodeType']||_0x4af6d5)if(_0x5cc125=_0x14ed91[_0x6888f0]||(_0x14ed91[_0x6888f0]={

}),_0x1468db=_0x5cc125[_0x14ed91['uniqueID']]||(_0x5cc125[_0x14ed91['uniqueID']]={

}),_0xd69bc2&&_0xd69bc2===_0x14ed91['nodeName']['toLowerCase']())_0x14ed91=_0x14ed91[_0x43bae1]||_0x14ed91;
else{
if((_0x2e6848=_0x1468db[_0x5536e4])&&_0x2e6848[0x0]===_0x85fa1d&&_0x2e6848[0x1]===_0x493991)return _0x43c4ad[0x2]=_0x2e6848[0x2];
if(_0x1468db[_0x5536e4]=_0x43c4ad,_0x43c4ad[0x2]=_0x302949(_0x14ed91,_0x24ac64,_0x249b9c))return!0x0;

}return!0x1;

};

},_0x12b964=function(_0x20507a){
return 0x1<_0x20507a['length']?function(_0x3f5d1c,_0x2133dc,_0x52d157){
for(var _0x1fa0c7=_0x20507a['length'];
_0x1fa0c7--;
)if(!_0x20507a[_0x1fa0c7](_0x3f5d1c,_0x2133dc,_0x52d157))return!0x1;
return!0x0;

}:_0x20507a[0x0];

},_0x41e3de=function(_0x1773ba,_0x5d26d1,_0x227250,_0x393361,_0x6cd629){
for(var _0x14d04a,_0x5ca462=[],_0x424ae8=0x0,_0x3b6954=_0x1773ba['length'],_0xab79ba=null!=_0x5d26d1;
_0x424ae8<_0x3b6954;
_0x424ae8++)(_0x14d04a=_0x1773ba[_0x424ae8])&&(_0x227250&&!_0x227250(_0x14d04a,_0x393361,_0x6cd629)||(_0x5ca462['push'](_0x14d04a),_0xab79ba&&_0x5d26d1['push'](_0x424ae8)));
return _0x5ca462;

},_0x59e800=function(_0x427850,_0x3a6990,_0x335b73,_0x3f8522,_0xd2434,_0x9c1965){
return _0x3f8522&&!_0x3f8522[_0x6888f0]&&(_0x3f8522=_0x59e800(_0x3f8522)),_0xd2434&&!_0xd2434[_0x6888f0]&&(_0xd2434=_0x59e800(_0xd2434,_0x9c1965)),_0x5b724c(function(_0x1d2623,_0x3766b1,_0x32b6b9,_0x20d17f){
var _0x323a5d,_0x29fcba,_0xdb0997=[],_0x164889=[],_0x1675f4=_0x3766b1['length'],_0x528624;
if(!(_0x528624=_0x1d2623)){
_0x528624=_0x3a6990||'*';
for(var _0x68e937=_0x32b6b9['nodeType']?[_0x32b6b9]:_0x32b6b9,_0x39c87c=[],_0xe6b727=0x0,_0x5bcff4=_0x68e937['length'];
_0xe6b727<_0x5bcff4;
_0xe6b727++)_0x23e48e(_0x528624,_0x68e937[_0xe6b727],_0x39c87c);
_0x528624=_0x39c87c;

}_0x528624=!_0x427850||!_0x1d2623&&_0x3a6990?_0x528624:_0x41e3de(_0x528624,_0xdb0997,_0x427850,_0x32b6b9,_0x20d17f);
_0x68e937=_0x335b73?_0xd2434||(_0x1d2623?_0x427850:_0x1675f4||_0x3f8522)?[]:_0x3766b1:_0x528624;
if(_0x335b73&&_0x335b73(_0x528624,_0x68e937,_0x32b6b9,_0x20d17f),_0x3f8522){
_0x323a5d=_0x41e3de(_0x68e937,_0x164889);
_0x3f8522(_0x323a5d,[],_0x32b6b9,_0x20d17f);
for(_0x32b6b9=_0x323a5d['length'];
_0x32b6b9--;
)(_0x29fcba=_0x323a5d[_0x32b6b9])&&(_0x68e937[_0x164889[_0x32b6b9]]=!(_0x528624[_0x164889[_0x32b6b9]]=_0x29fcba));

}if(_0x1d2623){
if(_0xd2434||_0x427850){
if(_0xd2434){
_0x323a5d=[];
for(_0x32b6b9=_0x68e937['length'];
_0x32b6b9--;
)(_0x29fcba=_0x68e937[_0x32b6b9])&&_0x323a5d['push'](_0x528624[_0x32b6b9]=_0x29fcba);
_0xd2434(null,_0x68e937=[],_0x323a5d,_0x20d17f);

}for(_0x32b6b9=_0x68e937['length'];
_0x32b6b9--;
)(_0x29fcba=_0x68e937[_0x32b6b9])&&-0x1<(_0x323a5d=_0xd2434?_0x344d34(_0x1d2623,_0x29fcba):_0xdb0997[_0x32b6b9])&&(_0x1d2623[_0x323a5d]=!(_0x3766b1[_0x323a5d]=_0x29fcba));

}
}else _0x68e937=_0x41e3de(_0x68e937===_0x3766b1?_0x68e937['splice'](_0x1675f4,_0x68e937['length']):_0x68e937),_0xd2434?_0xd2434(null,_0x3766b1,_0x68e937,_0x20d17f):_0x56db31['apply'](_0x3766b1,_0x68e937);

});

},_0x305d17=function(_0x341576){
var _0x124ce7,_0x34d226,_0x29b128,_0x328fc1=_0x341576['length'],_0x2eb61e=_0x3f5805['relative'][_0x341576[0x0]['type']];
_0x34d226=_0x2eb61e||_0x3f5805['relative']['\x20'];
for(var _0x4f642f=_0x2eb61e?0x1:0x0,_0x500e9e=_0x18986f(function(_0x1aa208){
return _0x1aa208===_0x124ce7;

},_0x34d226,!0x0),_0x14d8b4=_0x18986f(function(_0x2621cb){
return-0x1<_0x344d34(_0x124ce7,_0x2621cb);

},_0x34d226,!0x0),_0x4aa8c2=[function(_0x445ce3,_0xabcdb7,_0xd66cc3){
_0x445ce3=!_0x2eb61e&&(_0xd66cc3||_0xabcdb7!==_0xf96a73)||((_0x124ce7=_0xabcdb7)['nodeType']?_0x500e9e(_0x445ce3,_0xabcdb7,_0xd66cc3):_0x14d8b4(_0x445ce3,_0xabcdb7,_0xd66cc3));
return _0x124ce7=null,_0x445ce3;

}];
_0x4f642f<_0x328fc1;
_0x4f642f++)if(_0x34d226=_0x3f5805['relative'][_0x341576[_0x4f642f]['type']])_0x4aa8c2=[_0x18986f(_0x12b964(_0x4aa8c2),_0x34d226)];
else{
if(_0x34d226=_0x3f5805['filter'][_0x341576[_0x4f642f]['type']]['apply'](null,_0x341576[_0x4f642f]['matches']),_0x34d226[_0x6888f0]){
for(_0x29b128=++_0x4f642f;
_0x29b128<_0x328fc1&&!_0x3f5805['relative'][_0x341576[_0x29b128]['type']];
_0x29b128++);
return _0x59e800(0x1<_0x4f642f&&_0x12b964(_0x4aa8c2),0x1<_0x4f642f&&_0x2a294a(_0x341576['slice'](0x0,_0x4f642f-0x1)['concat']({
'value':'\x20'===_0x341576[_0x4f642f-0x2]['type']?'*':''
}))['replace'](_0x30681f,'$1'),_0x34d226,_0x4f642f<_0x29b128&&_0x305d17(_0x341576['slice'](_0x4f642f,_0x29b128)),_0x29b128<_0x328fc1&&_0x305d17(_0x341576=_0x341576['slice'](_0x29b128)),_0x29b128<_0x328fc1&&_0x2a294a(_0x341576));

}_0x4aa8c2['push'](_0x34d226);

}return _0x12b964(_0x4aa8c2);

},_0x50f4e1,_0x3c658a,_0x3f5805,_0x41aff0,_0x3bd253,_0x460662,_0x1fc711,_0x9fd2eb,_0xf96a73,_0xa8d6e7,_0x4a22b8,_0x2baa51,_0x113249,_0x51c1c0,_0x229641,_0x3f5088,_0x248021,_0x3611e4,_0x14c26f,_0x6888f0='sizzle'+0x1*new Date(),_0x22eb45=_0x66a8df['document'],_0x85fa1d=0x0,_0x3c355b=0x0,_0x37e5b7=_0x2cb2a6(),_0x2b3ff7=_0x2cb2a6(),_0x257e9b=_0x2cb2a6(),_0x3848e7=function(_0x247dcd,_0x52047d){
return _0x247dcd===_0x52047d&&(_0x4a22b8=!0x0),0x0;

},_0x590d74={

}['hasOwnProperty'],_0x1e6eb8=[],_0x5cd6df=_0x1e6eb8['pop'],_0xc9ef12=_0x1e6eb8['push'],_0x56db31=_0x1e6eb8['push'],_0x787bd5=_0x1e6eb8['slice'],_0x344d34=function(_0x5ea3e5,_0x11c431){
for(var _0x30251e=0x0,_0x7d94e1=_0x5ea3e5['length'];
_0x30251e<_0x7d94e1;
_0x30251e++)if(_0x5ea3e5[_0x30251e]===_0x11c431)return _0x30251e;
return-0x1;

},_0x5cf5a0=/[\x20\t\r\n\f]+/g,_0x30681f=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x5af068=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x418a6f=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x54280e=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x15acdf=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x55509a=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1d5599={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x3ba215=/^(?:input|select|textarea|button)$/i,_0x52cc47=/^h\d$/i,_0x1b62e6=/^[^{
]+\{
\s*\[native \w/,_0x1ac9da=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0xe92477=/[+~]/,_0x2c6f33=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x3985c0=function(_0x2caa4b,_0x267650,_0x28e58b){
_0x2caa4b='0x'+_0x267650-0x10000;
return _0x2caa4b!==_0x2caa4b||_0x28e58b?_0x267650:0x0>_0x2caa4b?String['fromCharCode'](_0x2caa4b+0x10000):String['fromCharCode'](_0x2caa4b>>0xa|0xd800,0x3ff&_0x2caa4b|0xdc00);

},_0x115173=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x1941d6=function(_0x602a7b,_0x580d81){
return _0x580d81?' '===_0x602a7b?'�':_0x602a7b['slice'](0x0,-0x1)+'\x5c'+_0x602a7b['charCodeAt'](_0x602a7b['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x602a7b;

},_0x559bc9=function(){
_0x2baa51();

},_0x28279c=_0x18986f(function(_0x5ddedf){
return!0x0===_0x5ddedf['disabled']&&('form'in _0x5ddedf||'label'in _0x5ddedf);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x56db31['apply'](_0x1e6eb8=_0x787bd5['call'](_0x22eb45['childNodes']),_0x22eb45['childNodes']),_0x1e6eb8[_0x22eb45['childNodes']['length']]['nodeType'];

}catch(_0x3341bc){
_0x56db31={
'apply':_0x1e6eb8['length']?function(_0x5cdb5e,_0x1705f5){
_0xc9ef12['apply'](_0x5cdb5e,_0x787bd5['call'](_0x1705f5));

}:function(_0x38602b,_0x4f5ce){
for(var _0x30ba12=_0x38602b['length'],_0x5c95f9=0x0;
_0x38602b[_0x30ba12++]=_0x4f5ce[_0x5c95f9++];
);
_0x38602b['length']=_0x30ba12-0x1;

}
};

}_0x3c658a=_0x23e48e['support']={

};
_0x3bd253=_0x23e48e['isXML']=function(_0x155b35){
_0x155b35=_0x155b35&&(_0x155b35['ownerDocument']||_0x155b35)['documentElement'];
return!!_0x155b35&&'HTML'!==_0x155b35['nodeName'];

};
_0x2baa51=_0x23e48e['setDocument']=function(_0x46afd8){
var _0xeaa411,_0x1c6f90;
_0x46afd8=_0x46afd8?_0x46afd8['ownerDocument']||_0x46afd8:_0x22eb45;
return _0x46afd8!==_0x113249&&0x9===_0x46afd8['nodeType']&&_0x46afd8['documentElement']?(_0x113249=_0x46afd8,_0x51c1c0=_0x113249['documentElement'],_0x229641=!_0x3bd253(_0x113249),_0x22eb45!==_0x113249&&(_0x1c6f90=_0x113249['defaultView'])&&_0x1c6f90['top']!==_0x1c6f90&&(_0x1c6f90['addEventListener']?_0x1c6f90['addEventListener']('unload',_0x559bc9,!0x1):_0x1c6f90['attachEvent']&&_0x1c6f90['attachEvent']('onunload',_0x559bc9)),_0x3c658a['attributes']=_0x309010(function(_0x4ad549){
return _0x4ad549['className']='i',!_0x4ad549['getAttribute']('className');

}),_0x3c658a['getElementsByTagName']=_0x309010(function(_0x568873){
return _0x568873['appendChild'](_0x113249['createComment']('')),!_0x568873['getElementsByTagName']('*')['length'];

}),_0x3c658a['getElementsByClassName']=_0x1b62e6['test'](_0x113249['getElementsByClassName']),_0x3c658a['getById']=_0x309010(function(_0x5f534f){
return _0x51c1c0['appendChild'](_0x5f534f)['id']=_0x6888f0,!_0x113249['getElementsByName']||!_0x113249['getElementsByName'](_0x6888f0)['length'];

}),_0x3c658a['getById']?(_0x3f5805['filter']['ID']=function(_0x545d76){
var _0x2fecdb=_0x545d76['replace'](_0x2c6f33,_0x3985c0);
return function(_0x12b172){
return _0x12b172['getAttribute']('id')===_0x2fecdb;

};

},_0x3f5805['find']['ID']=function(_0xbd258e,_0x574a4b){
if('undefined'!=typeof _0x574a4b['getElementById']&&_0x229641){
var _0x354d40=_0x574a4b['getElementById'](_0xbd258e);
return _0x354d40?[_0x354d40]:[];

}
}):(_0x3f5805['filter']['ID']=function(_0x530e44){
var _0x5e5147=_0x530e44['replace'](_0x2c6f33,_0x3985c0);
return function(_0x148005){
return(_0x148005='undefined'!=typeof _0x148005['getAttributeNode']&&_0x148005['getAttributeNode']('id'))&&_0x148005['value']===_0x5e5147;

};

},_0x3f5805['find']['ID']=function(_0x519b85,_0x5ae49c){
if('undefined'!=typeof _0x5ae49c['getElementById']&&_0x229641){
var _0x10881e,_0x4dad60,_0x4ae667,_0x26d447=_0x5ae49c['getElementById'](_0x519b85);
if(_0x26d447){
if(_0x10881e=_0x26d447['getAttributeNode']('id'),_0x10881e&&_0x10881e['value']===_0x519b85)return[_0x26d447];
_0x4ae667=_0x5ae49c['getElementsByName'](_0x519b85);
for(_0x4dad60=0x0;
_0x26d447=_0x4ae667[_0x4dad60++];
)if(_0x10881e=_0x26d447['getAttributeNode']('id'),_0x10881e&&_0x10881e['value']===_0x519b85)return[_0x26d447];

}return[];

}
}),_0x3f5805['find']['TAG']=_0x3c658a['getElementsByTagName']?function(_0x48b92a,_0x4cc577){
return'undefined'!=typeof _0x4cc577['getElementsByTagName']?_0x4cc577['getElementsByTagName'](_0x48b92a):_0x3c658a['qsa']?_0x4cc577['querySelectorAll'](_0x48b92a):void 0x0;

}:function(_0x3606f6,_0x2716c3){
var _0x2ee5ec,_0x317075=[],_0x25d62a=0x0,_0x109ce2=_0x2716c3['getElementsByTagName'](_0x3606f6);
if('*'===_0x3606f6){
for(;
_0x2ee5ec=_0x109ce2[_0x25d62a++];
)0x1===_0x2ee5ec['nodeType']&&_0x317075['push'](_0x2ee5ec);
return _0x317075;

}return _0x109ce2;

},_0x3f5805['find']['CLASS']=_0x3c658a['getElementsByClassName']&&function(_0x3e0315,_0x50e2a8){
if('undefined'!=typeof _0x50e2a8['getElementsByClassName']&&_0x229641)return _0x50e2a8['getElementsByClassName'](_0x3e0315);

},_0x248021=[],_0x3f5088=[],(_0x3c658a['qsa']=_0x1b62e6['test'](_0x113249['querySelectorAll']))&&(_0x309010(function(_0x101342){
_0x51c1c0['appendChild'](_0x101342)['innerHTML']='<a\x20id=\x27'+_0x6888f0+'\x27></a><select\x20id=\x27'+_0x6888f0+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x101342['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x3f5088['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x101342['querySelectorAll']('[selected]')['length']||_0x3f5088['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x101342['querySelectorAll']('[id~='+_0x6888f0+'-]')['length']||_0x3f5088['push']('~=');
_0x101342['querySelectorAll'](':checked')['length']||_0x3f5088['push'](':checked');
_0x101342['querySelectorAll']('a#'+_0x6888f0+'+*')['length']||_0x3f5088['push']('.#.+[+~]');

}),_0x309010(function(_0x136cf1){
_0x136cf1['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x50bd6b=_0x113249['createElement']('input');
_0x50bd6b['setAttribute']('type','hidden');
_0x136cf1['appendChild'](_0x50bd6b)['setAttribute']('name','D');
_0x136cf1['querySelectorAll']('[name=d]')['length']&&_0x3f5088['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x136cf1['querySelectorAll'](':enabled')['length']&&_0x3f5088['push'](':enabled',':disabled');
_0x51c1c0['appendChild'](_0x136cf1)['disabled']=!0x0;
0x2!==_0x136cf1['querySelectorAll'](':disabled')['length']&&_0x3f5088['push'](':enabled',':disabled');
_0x136cf1['querySelectorAll']('*,:x');
_0x3f5088['push'](',.*:');

})),(_0x3c658a['matchesSelector']=_0x1b62e6['test'](_0x3611e4=_0x51c1c0['matches']||_0x51c1c0['webkitMatchesSelector']||_0x51c1c0['mozMatchesSelector']||_0x51c1c0['oMatchesSelector']||_0x51c1c0['msMatchesSelector']))&&_0x309010(function(_0x1c962d){
_0x3c658a['disconnectedMatch']=_0x3611e4['call'](_0x1c962d,'*');
_0x3611e4['call'](_0x1c962d,'[s!=\x27\x27]:x');
_0x248021['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x3f5088=_0x3f5088['length']&&RegExp(_0x3f5088['join']('|')),_0x248021=_0x248021['length']&&RegExp(_0x248021['join']('|')),_0xeaa411=_0x1b62e6['test'](_0x51c1c0['compareDocumentPosition']),_0x14c26f=_0xeaa411||_0x1b62e6['test'](_0x51c1c0['contains'])?function(_0x247948,_0x3c09c3){
var _0xb882a9=0x9===_0x247948['nodeType']?_0x247948['documentElement']:_0x247948,_0x260580=_0x3c09c3&&_0x3c09c3['parentNode'];
return _0x247948===_0x260580||!(!_0x260580||0x1!==_0x260580['nodeType']||!(_0xb882a9['contains']?_0xb882a9['contains'](_0x260580):_0x247948['compareDocumentPosition']&&0x10&_0x247948['compareDocumentPosition'](_0x260580)));

}:function(_0x268922,_0x43df54){
if(_0x43df54)for(;
_0x43df54=_0x43df54['parentNode'];
)if(_0x43df54===_0x268922)return!0x0;
return!0x1;

},_0x3848e7=_0xeaa411?function(_0x1b4219,_0x1ad43f){
if(_0x1b4219===_0x1ad43f)return _0x4a22b8=!0x0,0x0;
var _0x59e369=!_0x1b4219['compareDocumentPosition']-!_0x1ad43f['compareDocumentPosition'];
return _0x59e369?_0x59e369:(_0x59e369=(_0x1b4219['ownerDocument']||_0x1b4219)===(_0x1ad43f['ownerDocument']||_0x1ad43f)?_0x1b4219['compareDocumentPosition'](_0x1ad43f):0x1,0x1&_0x59e369||!_0x3c658a['sortDetached']&&_0x1ad43f['compareDocumentPosition'](_0x1b4219)===_0x59e369?_0x1b4219===_0x113249||_0x1b4219['ownerDocument']===_0x22eb45&&_0x14c26f(_0x22eb45,_0x1b4219)?-0x1:_0x1ad43f===_0x113249||_0x1ad43f['ownerDocument']===_0x22eb45&&_0x14c26f(_0x22eb45,_0x1ad43f)?0x1:_0xa8d6e7?_0x344d34(_0xa8d6e7,_0x1b4219)-_0x344d34(_0xa8d6e7,_0x1ad43f):0x0:0x4&_0x59e369?-0x1:0x1);

}:function(_0x3ca3a7,_0x32346f){
if(_0x3ca3a7===_0x32346f)return _0x4a22b8=!0x0,0x0;
var _0x121305,_0x54c069=0x0;
_0x121305=_0x3ca3a7['parentNode'];
var _0x14092d=_0x32346f['parentNode'],_0x3fbb38=[_0x3ca3a7],_0x221062=[_0x32346f];
if(!_0x121305||!_0x14092d)return _0x3ca3a7===_0x113249?-0x1:_0x32346f===_0x113249?0x1:_0x121305?-0x1:_0x14092d?0x1:_0xa8d6e7?_0x344d34(_0xa8d6e7,_0x3ca3a7)-_0x344d34(_0xa8d6e7,_0x32346f):0x0;
if(_0x121305===_0x14092d)return _0x2a447d(_0x3ca3a7,_0x32346f);
for(_0x121305=_0x3ca3a7;
_0x121305=_0x121305['parentNode'];
)_0x3fbb38['unshift'](_0x121305);
for(_0x121305=_0x32346f;
_0x121305=_0x121305['parentNode'];
)_0x221062['unshift'](_0x121305);
for(;
_0x3fbb38[_0x54c069]===_0x221062[_0x54c069];
)_0x54c069++;
return _0x54c069?_0x2a447d(_0x3fbb38[_0x54c069],_0x221062[_0x54c069]):_0x3fbb38[_0x54c069]===_0x22eb45?-0x1:_0x221062[_0x54c069]===_0x22eb45?0x1:0x0;

},_0x113249):_0x113249;

};
_0x23e48e['matches']=function(_0xf66846,_0x374d6f){
return _0x23e48e(_0xf66846,null,null,_0x374d6f);

};
_0x23e48e['matchesSelector']=function(_0x36ea45,_0x304565){
if((_0x36ea45['ownerDocument']||_0x36ea45)!==_0x113249&&_0x2baa51(_0x36ea45),_0x304565=_0x304565['replace'](_0x54280e,'=\x27$1\x27]'),_0x3c658a['matchesSelector']&&_0x229641&&!_0x257e9b[_0x304565+'\x20']&&(!_0x248021||!_0x248021['test'](_0x304565))&&(!_0x3f5088||!_0x3f5088['test'](_0x304565)))try{
var _0x152184=_0x3611e4['call'](_0x36ea45,_0x304565);
if(_0x152184||_0x3c658a['disconnectedMatch']||_0x36ea45['document']&&0xb!==_0x36ea45['document']['nodeType'])return _0x152184;

}catch(_0x2e227f){

}return 0x0<_0x23e48e(_0x304565,_0x113249,null,[_0x36ea45])['length'];

};
_0x23e48e['contains']=function(_0x58ef09,_0x5d0b3f){
return(_0x58ef09['ownerDocument']||_0x58ef09)!==_0x113249&&_0x2baa51(_0x58ef09),_0x14c26f(_0x58ef09,_0x5d0b3f);

};
_0x23e48e['attr']=function(_0x45cdd0,_0x26aff7){
(_0x45cdd0['ownerDocument']||_0x45cdd0)!==_0x113249&&_0x2baa51(_0x45cdd0);
var _0x22b45d=_0x3f5805['attrHandle'][_0x26aff7['toLowerCase']()],_0x22b45d=_0x22b45d&&_0x590d74['call'](_0x3f5805['attrHandle'],_0x26aff7['toLowerCase']())?_0x22b45d(_0x45cdd0,_0x26aff7,!_0x229641):void 0x0;
return void 0x0!==_0x22b45d?_0x22b45d:_0x3c658a['attributes']||!_0x229641?_0x45cdd0['getAttribute'](_0x26aff7):(_0x22b45d=_0x45cdd0['getAttributeNode'](_0x26aff7))&&_0x22b45d['specified']?_0x22b45d['value']:null;

};
_0x23e48e['escape']=function(_0x1b2b6f){
return(_0x1b2b6f+'')['replace'](_0x115173,_0x1941d6);

};
_0x23e48e['error']=function(_0x27e103){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x27e103);

};
_0x23e48e['uniqueSort']=function(_0x301921){
var _0x311dd7,_0x418f15=[],_0x3753af=0x0,_0x4ccf72=0x0;
if(_0x4a22b8=!_0x3c658a['detectDuplicates'],_0xa8d6e7=!_0x3c658a['sortStable']&&_0x301921['slice'](0x0),_0x301921['sort'](_0x3848e7),_0x4a22b8){
for(;
_0x311dd7=_0x301921[_0x4ccf72++];
)_0x311dd7===_0x301921[_0x4ccf72]&&(_0x3753af=_0x418f15['push'](_0x4ccf72));
for(;
_0x3753af--;
)_0x301921['splice'](_0x418f15[_0x3753af],0x1);

}return _0xa8d6e7=null,_0x301921;

};
_0x41aff0=_0x23e48e['getText']=function(_0x3d3d74){
var _0x5857dd,_0x3c2ced='',_0x568305=0x0;
if(_0x5857dd=_0x3d3d74['nodeType'])if(0x1===_0x5857dd||0x9===_0x5857dd||0xb===_0x5857dd){
if('string'==typeof _0x3d3d74['textContent'])return _0x3d3d74['textContent'];
for(_0x3d3d74=_0x3d3d74['firstChild'];
_0x3d3d74;
_0x3d3d74=_0x3d3d74['nextSibling'])_0x3c2ced+=_0x41aff0(_0x3d3d74);

}else{
if(0x3===_0x5857dd||0x4===_0x5857dd)return _0x3d3d74['nodeValue'];

}else for(;
_0x5857dd=_0x3d3d74[_0x568305++];
)_0x3c2ced+=_0x41aff0(_0x5857dd);
return _0x3c2ced;

};
_0x3f5805=_0x23e48e['selectors']={
'cacheLength':0x32,'createPseudo':_0x5b724c,'match':_0x1d5599,'attrHandle':{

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
'ATTR':function(_0x4a72e3){
return _0x4a72e3[0x1]=_0x4a72e3[0x1]['replace'](_0x2c6f33,_0x3985c0),_0x4a72e3[0x3]=(_0x4a72e3[0x3]||_0x4a72e3[0x4]||_0x4a72e3[0x5]||'')['replace'](_0x2c6f33,_0x3985c0),'~='===_0x4a72e3[0x2]&&(_0x4a72e3[0x3]='\x20'+_0x4a72e3[0x3]+'\x20'),_0x4a72e3['slice'](0x0,0x4);

},'CHILD':function(_0x36dc33){
return _0x36dc33[0x1]=_0x36dc33[0x1]['toLowerCase'](),'nth'===_0x36dc33[0x1]['slice'](0x0,0x3)?(_0x36dc33[0x3]||_0x23e48e['error'](_0x36dc33[0x0]),_0x36dc33[0x4]=+(_0x36dc33[0x4]?_0x36dc33[0x5]+(_0x36dc33[0x6]||0x1):0x2*('even'===_0x36dc33[0x3]||'odd'===_0x36dc33[0x3])),_0x36dc33[0x5]=+(_0x36dc33[0x7]+_0x36dc33[0x8]||'odd'===_0x36dc33[0x3])):_0x36dc33[0x3]&&_0x23e48e['error'](_0x36dc33[0x0]),_0x36dc33;

},'PSEUDO':function(_0x344d3d){
var _0x2c1eaf,_0x47207c=!_0x344d3d[0x6]&&_0x344d3d[0x2];
return _0x1d5599['CHILD']['test'](_0x344d3d[0x0])?null:(_0x344d3d[0x3]?_0x344d3d[0x2]=_0x344d3d[0x4]||_0x344d3d[0x5]||'':_0x47207c&&_0x15acdf['test'](_0x47207c)&&(_0x2c1eaf=_0x460662(_0x47207c,!0x0))&&(_0x2c1eaf=_0x47207c['indexOf'](')',_0x47207c['length']-_0x2c1eaf)-_0x47207c['length'])&&(_0x344d3d[0x0]=_0x344d3d[0x0]['slice'](0x0,_0x2c1eaf),_0x344d3d[0x2]=_0x47207c['slice'](0x0,_0x2c1eaf)),_0x344d3d['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x550755){
var _0x289ad0=_0x550755['replace'](_0x2c6f33,_0x3985c0)['toLowerCase']();
return'*'===_0x550755?function(){
return!0x0;

}:function(_0xaa2e96){
return _0xaa2e96['nodeName']&&_0xaa2e96['nodeName']['toLowerCase']()===_0x289ad0;

};

},'CLASS':function(_0x276ac8){
var _0x3e77d1=_0x37e5b7[_0x276ac8+'\x20'];
return _0x3e77d1||(_0x3e77d1=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x276ac8+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x37e5b7(_0x276ac8,function(_0x2b6881){
return _0x3e77d1['test']('string'==typeof _0x2b6881['className']&&_0x2b6881['className']||'undefined'!=typeof _0x2b6881['getAttribute']&&_0x2b6881['getAttribute']('class')||'');

});

},'ATTR':function(_0x136f66,_0x567a80,_0x21ed1a){
return function(_0x4eb54b){
_0x4eb54b=_0x23e48e['attr'](_0x4eb54b,_0x136f66);
return null==_0x4eb54b?'!='===_0x567a80:!_0x567a80||(_0x4eb54b+='','='===_0x567a80?_0x4eb54b===_0x21ed1a:'!='===_0x567a80?_0x4eb54b!==_0x21ed1a:'^='===_0x567a80?_0x21ed1a&&0x0===_0x4eb54b['indexOf'](_0x21ed1a):'*='===_0x567a80?_0x21ed1a&&-0x1<_0x4eb54b['indexOf'](_0x21ed1a):'$='===_0x567a80?_0x21ed1a&&_0x4eb54b['slice'](-_0x21ed1a['length'])===_0x21ed1a:'~='===_0x567a80?-0x1<('\x20'+_0x4eb54b['replace'](_0x5cf5a0,'\x20')+'\x20')['indexOf'](_0x21ed1a):'|='===_0x567a80&&(_0x4eb54b===_0x21ed1a||_0x4eb54b['slice'](0x0,_0x21ed1a['length']+0x1)===_0x21ed1a+'-'));

};

},'CHILD':function(_0x3a4c33,_0x1347af,_0x2f759b,_0x1e90f9,_0x69ca63){
var _0x2e15fd='nth'!==_0x3a4c33['slice'](0x0,0x3),_0xa7855b='last'!==_0x3a4c33['slice'](-0x4),_0x52bdc0='of-type'===_0x1347af;
return 0x1===_0x1e90f9&&0x0===_0x69ca63?function(_0x2f7d92){
return!!_0x2f7d92['parentNode'];

}:function(_0xa2d7ec,_0x2698d5,_0x3e1f0f){
var _0x1e2af9,_0x3c284c,_0x4d584e,_0x3d3bb4,_0x5548f1,_0x4c9da9;
_0x2698d5=_0x2e15fd!==_0xa7855b?'nextSibling':'previousSibling';
var _0x22de26=_0xa2d7ec['parentNode'],_0x4fa4d0=_0x52bdc0&&_0xa2d7ec['nodeName']['toLowerCase']();
_0x3e1f0f=!_0x3e1f0f&&!_0x52bdc0;
var _0x401393=!0x1;
if(_0x22de26){
if(_0x2e15fd){
for(;
_0x2698d5;
){
for(_0x3d3bb4=_0xa2d7ec;
_0x3d3bb4=_0x3d3bb4[_0x2698d5];
)if(_0x52bdc0?_0x3d3bb4['nodeName']['toLowerCase']()===_0x4fa4d0:0x1===_0x3d3bb4['nodeType'])return!0x1;
_0x4c9da9=_0x2698d5='only'===_0x3a4c33&&!_0x4c9da9&&'nextSibling';

}return!0x0;

}if(_0x4c9da9=[_0xa7855b?_0x22de26['firstChild']:_0x22de26['lastChild']],_0xa7855b&&_0x3e1f0f){
_0x3d3bb4=_0x22de26;
_0x4d584e=_0x3d3bb4[_0x6888f0]||(_0x3d3bb4[_0x6888f0]={

});
_0x3c284c=_0x4d584e[_0x3d3bb4['uniqueID']]||(_0x4d584e[_0x3d3bb4['uniqueID']]={

});
_0x1e2af9=_0x3c284c[_0x3a4c33]||[];
_0x401393=(_0x5548f1=_0x1e2af9[0x0]===_0x85fa1d&&_0x1e2af9[0x1])&&_0x1e2af9[0x2];
for(_0x3d3bb4=_0x5548f1&&_0x22de26['childNodes'][_0x5548f1];
_0x3d3bb4=++_0x5548f1&&_0x3d3bb4&&_0x3d3bb4[_0x2698d5]||(_0x401393=_0x5548f1=0x0)||_0x4c9da9['pop']();
)if(0x1===_0x3d3bb4['nodeType']&&++_0x401393&&_0x3d3bb4===_0xa2d7ec){
_0x3c284c[_0x3a4c33]=[_0x85fa1d,_0x5548f1,_0x401393];
break;

}
}else if(_0x3e1f0f&&(_0x3d3bb4=_0xa2d7ec,_0x4d584e=_0x3d3bb4[_0x6888f0]||(_0x3d3bb4[_0x6888f0]={

}),_0x3c284c=_0x4d584e[_0x3d3bb4['uniqueID']]||(_0x4d584e[_0x3d3bb4['uniqueID']]={

}),_0x1e2af9=_0x3c284c[_0x3a4c33]||[],_0x5548f1=_0x1e2af9[0x0]===_0x85fa1d&&_0x1e2af9[0x1],_0x401393=_0x5548f1),!0x1===_0x401393)for(;
(_0x3d3bb4=++_0x5548f1&&_0x3d3bb4&&_0x3d3bb4[_0x2698d5]||(_0x401393=_0x5548f1=0x0)||_0x4c9da9['pop']())&&(!(_0x52bdc0?_0x3d3bb4['nodeName']['toLowerCase']()===_0x4fa4d0:0x1===_0x3d3bb4['nodeType'])||!++_0x401393||!(_0x3e1f0f&&(_0x4d584e=_0x3d3bb4[_0x6888f0]||(_0x3d3bb4[_0x6888f0]={

}),_0x3c284c=_0x4d584e[_0x3d3bb4['uniqueID']]||(_0x4d584e[_0x3d3bb4['uniqueID']]={

}),_0x3c284c[_0x3a4c33]=[_0x85fa1d,_0x401393]),_0x3d3bb4===_0xa2d7ec));
);
return _0x401393-=_0x69ca63,_0x401393===_0x1e90f9||0x0===_0x401393%_0x1e90f9&&0x0<=_0x401393/_0x1e90f9;

}
};

},'PSEUDO':function(_0x3f6c7c,_0x39b77d){
var _0x433303,_0x51ff32=_0x3f5805['pseudos'][_0x3f6c7c]||_0x3f5805['setFilters'][_0x3f6c7c['toLowerCase']()]||_0x23e48e['error']('unsupported\x20pseudo:\x20'+_0x3f6c7c);
return _0x51ff32[_0x6888f0]?_0x51ff32(_0x39b77d):0x1<_0x51ff32['length']?(_0x433303=[_0x3f6c7c,_0x3f6c7c,'',_0x39b77d],_0x3f5805['setFilters']['hasOwnProperty'](_0x3f6c7c['toLowerCase']())?_0x5b724c(function(_0x3be2ec,_0x164522){
for(var _0x2cd535,_0x283abd=_0x51ff32(_0x3be2ec,_0x39b77d),_0x4331cd=_0x283abd['length'];
_0x4331cd--;
)_0x2cd535=_0x344d34(_0x3be2ec,_0x283abd[_0x4331cd]),_0x3be2ec[_0x2cd535]=!(_0x164522[_0x2cd535]=_0x283abd[_0x4331cd]);

}):function(_0x21fd58){
return _0x51ff32(_0x21fd58,0x0,_0x433303);

}):_0x51ff32;

}
},'pseudos':{
'not':_0x5b724c(function(_0x283886){
var _0x237b24=[],_0x1ed4e7=[],_0x59ec17=_0x1fc711(_0x283886['replace'](_0x30681f,'$1'));
return _0x59ec17[_0x6888f0]?_0x5b724c(function(_0x24582c,_0x57d930,_0x5eef2a,_0x404dfb){
var _0x4a90f3;
_0x5eef2a=_0x59ec17(_0x24582c,null,_0x404dfb,[]);
for(_0x404dfb=_0x24582c['length'];
_0x404dfb--;
)(_0x4a90f3=_0x5eef2a[_0x404dfb])&&(_0x24582c[_0x404dfb]=!(_0x57d930[_0x404dfb]=_0x4a90f3));

}):function(_0xd383bd,_0x2cc195,_0x5f54f3){
return _0x237b24[0x0]=_0xd383bd,_0x59ec17(_0x237b24,null,_0x5f54f3,_0x1ed4e7),_0x237b24[0x0]=null,!_0x1ed4e7['pop']();

};

}),'has':_0x5b724c(function(_0x23d362){
return function(_0x411367){
return 0x0<_0x23e48e(_0x23d362,_0x411367)['length'];

};

}),'contains':_0x5b724c(function(_0x21158f){
return _0x21158f=_0x21158f['replace'](_0x2c6f33,_0x3985c0),function(_0x4027e2){
return-0x1<(_0x4027e2['textContent']||_0x4027e2['innerText']||_0x41aff0(_0x4027e2))['indexOf'](_0x21158f);

};

}),'lang':_0x5b724c(function(_0x17a6db){
return _0x55509a['test'](_0x17a6db||'')||_0x23e48e['error']('unsupported\x20lang:\x20'+_0x17a6db),_0x17a6db=_0x17a6db['replace'](_0x2c6f33,_0x3985c0)['toLowerCase'](),function(_0x33f3d7){
var _0xd12ef9;
do if(_0xd12ef9=_0x229641?_0x33f3d7['lang']:_0x33f3d7['getAttribute']('xml:lang')||_0x33f3d7['getAttribute']('lang'))return _0xd12ef9=_0xd12ef9['toLowerCase'](),_0xd12ef9===_0x17a6db||0x0===_0xd12ef9['indexOf'](_0x17a6db+'-');
while((_0x33f3d7=_0x33f3d7['parentNode'])&&0x1===_0x33f3d7['nodeType']);
return!0x1;

};

}),'target':function(_0x270906){
var _0x3fe921=_0x66a8df['location']&&_0x66a8df['location']['hash'];
return _0x3fe921&&_0x3fe921['slice'](0x1)===_0x270906['id'];

},'root':function(_0x2c00d2){
return _0x2c00d2===_0x51c1c0;

},'focus':function(_0x1ea431){
return _0x1ea431===_0x113249['activeElement']&&(!_0x113249['hasFocus']||_0x113249['hasFocus']())&&!(!_0x1ea431['type']&&!_0x1ea431['href']&&!~_0x1ea431['tabIndex']);

},'enabled':_0x3283ee(!0x1),'disabled':_0x3283ee(!0x0),'checked':function(_0x2be79d){
var _0x1cd964=_0x2be79d['nodeName']['toLowerCase']();
return'input'===_0x1cd964&&!!_0x2be79d['checked']||'option'===_0x1cd964&&!!_0x2be79d['selected'];

},'selected':function(_0x3e4e20){
return _0x3e4e20['parentNode']&&_0x3e4e20['parentNode']['selectedIndex'],!0x0===_0x3e4e20['selected'];

},'empty':function(_0x34ed54){
for(_0x34ed54=_0x34ed54['firstChild'];
_0x34ed54;
_0x34ed54=_0x34ed54['nextSibling'])if(0x6>_0x34ed54['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x4ace75){
return!_0x3f5805['pseudos']['empty'](_0x4ace75);

},'header':function(_0xe5842d){
return _0x52cc47['test'](_0xe5842d['nodeName']);

},'input':function(_0x3c4702){
return _0x3ba215['test'](_0x3c4702['nodeName']);

},'button':function(_0xd07688){
var _0x3ae988=_0xd07688['nodeName']['toLowerCase']();
return'input'===_0x3ae988&&'button'===_0xd07688['type']||'button'===_0x3ae988;

},'text':function(_0x1f6e01){
var _0x30cee9;
return'input'===_0x1f6e01['nodeName']['toLowerCase']()&&'text'===_0x1f6e01['type']&&(null==(_0x30cee9=_0x1f6e01['getAttribute']('type'))||'text'===_0x30cee9['toLowerCase']());

},'first':_0x46159d(function(){
return[0x0];

}),'last':_0x46159d(function(_0x59adef,_0x39bde9){
return[_0x39bde9-0x1];

}),'eq':_0x46159d(function(_0x3d408e,_0x508c5f,_0x483480){
return[0x0>_0x483480?_0x483480+_0x508c5f:_0x483480];

}),'even':_0x46159d(function(_0x4de7fb,_0x1f1a1f){
for(var _0x880ad7=0x0;
_0x880ad7<_0x1f1a1f;
_0x880ad7+=0x2)_0x4de7fb['push'](_0x880ad7);
return _0x4de7fb;

}),'odd':_0x46159d(function(_0x179119,_0x197cb4){
for(var _0x4e34a4=0x1;
_0x4e34a4<_0x197cb4;
_0x4e34a4+=0x2)_0x179119['push'](_0x4e34a4);
return _0x179119;

}),'lt':_0x46159d(function(_0x223f09,_0x1bb0b4,_0x458554){
for(_0x1bb0b4=0x0>_0x458554?_0x458554+_0x1bb0b4:_0x458554;
0x0<=--_0x1bb0b4;
)_0x223f09['push'](_0x1bb0b4);
return _0x223f09;

}),'gt':_0x46159d(function(_0xb7f668,_0x4141ff,_0x5d08fd){
for(_0x5d08fd=0x0>_0x5d08fd?_0x5d08fd+_0x4141ff:_0x5d08fd;
++_0x5d08fd<_0x4141ff;
)_0xb7f668['push'](_0x5d08fd);
return _0xb7f668;

})
}
};
_0x3f5805['pseudos']['nth']=_0x3f5805['pseudos']['eq'];
for(_0x50f4e1 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x3f5805['pseudos'][_0x50f4e1]=_0x46c564(_0x50f4e1);
for(_0x50f4e1 in{
'submit':!0x0,'reset':!0x0
})_0x3f5805['pseudos'][_0x50f4e1]=_0x1ed10a(_0x50f4e1);
_0x11c4da['prototype']=_0x3f5805['filters']=_0x3f5805['pseudos'];
_0x3f5805['setFilters']=new _0x11c4da();
_0x460662=_0x23e48e['tokenize']=function(_0x2bc653,_0x38b107){
var _0x4b95a9,_0x13b002,_0x568575,_0x10413b,_0x49892b,_0x27afd6,_0xae474f;
if(_0x49892b=_0x2b3ff7[_0x2bc653+'\x20'])return _0x38b107?0x0:_0x49892b['slice'](0x0);
_0x49892b=_0x2bc653;
_0x27afd6=[];
for(_0xae474f=_0x3f5805['preFilter'];
_0x49892b;
){
_0x4b95a9&&!(_0x13b002=_0x5af068['exec'](_0x49892b))||(_0x13b002&&(_0x49892b=_0x49892b['slice'](_0x13b002[0x0]['length'])||_0x49892b),_0x27afd6['push'](_0x568575=[]));
_0x4b95a9=!0x1;
(_0x13b002=_0x418a6f['exec'](_0x49892b))&&(_0x4b95a9=_0x13b002['shift'](),_0x568575['push']({
'value':_0x4b95a9,'type':_0x13b002[0x0]['replace'](_0x30681f,'\x20')
}),_0x49892b=_0x49892b['slice'](_0x4b95a9['length']));
for(_0x10413b in _0x3f5805['filter'])!(_0x13b002=_0x1d5599[_0x10413b]['exec'](_0x49892b))||_0xae474f[_0x10413b]&&!(_0x13b002=_0xae474f[_0x10413b](_0x13b002))||(_0x4b95a9=_0x13b002['shift'](),_0x568575['push']({
'value':_0x4b95a9,'type':_0x10413b,'matches':_0x13b002
}),_0x49892b=_0x49892b['slice'](_0x4b95a9['length']));
if(!_0x4b95a9)break;

}return _0x38b107?_0x49892b['length']:_0x49892b?_0x23e48e['error'](_0x2bc653):_0x2b3ff7(_0x2bc653,_0x27afd6)['slice'](0x0);

};
_0xb16049=(_0x1fc711=_0x23e48e['compile']=function(_0x4205c5,_0x49b8d3){
var _0x85a20a,_0x2b0170=[],_0x11ca31=[],_0x3fc3c0=_0x257e9b[_0x4205c5+'\x20'];
if(!_0x3fc3c0){
_0x49b8d3||(_0x49b8d3=_0x460662(_0x4205c5));
for(_0x85a20a=_0x49b8d3['length'];
_0x85a20a--;
)_0x3fc3c0=_0x305d17(_0x49b8d3[_0x85a20a]),_0x3fc3c0[_0x6888f0]?_0x2b0170['push'](_0x3fc3c0):_0x11ca31['push'](_0x3fc3c0);
_0x85a20a=_0x257e9b;
var _0x232957=0x0<_0x2b0170['length'],_0x4a62c8=0x0<_0x11ca31['length'],_0x3fc3c0=function(_0x358fd4,_0x4c6d7f,_0x24964c,_0x38c06c,_0x5ab92b){
var _0xbbe469,_0x95a036,_0x3a02a8,_0xb99a44=0x0,_0x2995d2='0',_0x17d84f=_0x358fd4&&[],_0x4b34d2=[],_0x268bbc=_0xf96a73,_0x58f6ee=_0x358fd4||_0x4a62c8&&_0x3f5805['find']['TAG']('*',_0x5ab92b),_0x42b352=_0x85fa1d+=null==_0x268bbc?0x1:Math['random']()||0.1,_0x4063dc=_0x58f6ee['length'];
for(_0x5ab92b&&(_0xf96a73=_0x4c6d7f===_0x113249||_0x4c6d7f||_0x5ab92b);
_0x2995d2!==_0x4063dc&&null!=(_0xbbe469=_0x58f6ee[_0x2995d2]);
_0x2995d2++){
if(_0x4a62c8&&_0xbbe469){
_0x95a036=0x0;
for(_0x4c6d7f||_0xbbe469['ownerDocument']===_0x113249||(_0x2baa51(_0xbbe469),_0x24964c=!_0x229641);
_0x3a02a8=_0x11ca31[_0x95a036++];
)if(_0x3a02a8(_0xbbe469,_0x4c6d7f||_0x113249,_0x24964c)){
_0x38c06c['push'](_0xbbe469);
break;

}_0x5ab92b&&(_0x85fa1d=_0x42b352);

}_0x232957&&((_0xbbe469=!_0x3a02a8&&_0xbbe469)&&_0xb99a44--,_0x358fd4&&_0x17d84f['push'](_0xbbe469));

}if(_0xb99a44+=_0x2995d2,_0x232957&&_0x2995d2!==_0xb99a44){
for(_0x95a036=0x0;
_0x3a02a8=_0x2b0170[_0x95a036++];
)_0x3a02a8(_0x17d84f,_0x4b34d2,_0x4c6d7f,_0x24964c);
if(_0x358fd4){
if(0x0<_0xb99a44)for(;
_0x2995d2--;
)_0x17d84f[_0x2995d2]||_0x4b34d2[_0x2995d2]||(_0x4b34d2[_0x2995d2]=_0x5cd6df['call'](_0x38c06c));
_0x4b34d2=_0x41e3de(_0x4b34d2);

}_0x56db31['apply'](_0x38c06c,_0x4b34d2);
_0x5ab92b&&!_0x358fd4&&0x0<_0x4b34d2['length']&&0x1<_0xb99a44+_0x2b0170['length']&&_0x23e48e['uniqueSort'](_0x38c06c);

}return _0x5ab92b&&(_0x85fa1d=_0x42b352,_0xf96a73=_0x268bbc),_0x17d84f;

},_0x3fc3c0=_0x232957?_0x5b724c(_0x3fc3c0):_0x3fc3c0,_0x3fc3c0=_0x85a20a(_0x4205c5,_0x3fc3c0);
_0x3fc3c0['selector']=_0x4205c5;

}return _0x3fc3c0;

},_0x9fd2eb=_0x23e48e['select']=function(_0x19abeb,_0x160607,_0x496716,_0x1f0f7d){
var _0x3775bb,_0x522afc,_0x36cca6,_0x3563f0,_0x14fa1d,_0x150772='function'==typeof _0x19abeb&&_0x19abeb,_0x5894d6=!_0x1f0f7d&&_0x460662(_0x19abeb=_0x150772['selector']||_0x19abeb);
if(_0x496716=_0x496716||[],0x1===_0x5894d6['length']){
if(_0x522afc=_0x5894d6[0x0]=_0x5894d6[0x0]['slice'](0x0),0x2<_0x522afc['length']&&'ID'===(_0x36cca6=_0x522afc[0x0])['type']&&0x9===_0x160607['nodeType']&&_0x229641&&_0x3f5805['relative'][_0x522afc[0x1]['type']]){
if(_0x160607=(_0x3f5805['find']['ID'](_0x36cca6['matches'][0x0]['replace'](_0x2c6f33,_0x3985c0),_0x160607)||[])[0x0],!_0x160607)return _0x496716;
_0x150772&&(_0x160607=_0x160607['parentNode']);
_0x19abeb=_0x19abeb['slice'](_0x522afc['shift']()['value']['length']);

}for(_0x3775bb=_0x1d5599['needsContext']['test'](_0x19abeb)?0x0:_0x522afc['length'];
_0x3775bb--&&!(_0x36cca6=_0x522afc[_0x3775bb],_0x3f5805['relative'][_0x3563f0=_0x36cca6['type']]);
)if((_0x14fa1d=_0x3f5805['find'][_0x3563f0])&&(_0x1f0f7d=_0x14fa1d(_0x36cca6['matches'][0x0]['replace'](_0x2c6f33,_0x3985c0),_0xe92477['test'](_0x522afc[0x0]['type'])&&_0x458d6e(_0x160607['parentNode'])||_0x160607))){
if(_0x522afc['splice'](_0x3775bb,0x1),_0x19abeb=_0x1f0f7d['length']&&_0x2a294a(_0x522afc),!_0x19abeb)return _0x56db31['apply'](_0x496716,_0x1f0f7d),_0x496716;
break;

}
}return(_0x150772||_0x1fc711(_0x19abeb,_0x5894d6))(_0x1f0f7d,_0x160607,!_0x229641,_0x496716,!_0x160607||_0xe92477['test'](_0x19abeb)&&_0x458d6e(_0x160607['parentNode'])||_0x160607),_0x496716;

},_0x3c658a['sortStable']=_0x6888f0['split']('')['sort'](_0x3848e7)['join']('')===_0x6888f0,_0x3c658a['detectDuplicates']=!!_0x4a22b8,_0x2baa51(),_0x3c658a['sortDetached']=_0x309010(function(_0x1e7b8a){
return 0x1&_0x1e7b8a['compareDocumentPosition'](_0x113249['createElement']('fieldset'));

}),_0x309010(function(_0x2169df){
return _0x2169df['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x2169df['firstChild']['getAttribute']('href');

})||_0x1b43a6('type|href|height|width',function(_0x1efb3c,_0x3e45ef,_0x338bd5){
if(!_0x338bd5)return _0x1efb3c['getAttribute'](_0x3e45ef,'type'===_0x3e45ef['toLowerCase']()?0x1:0x2);

}),_0x3c658a['attributes']&&_0x309010(function(_0x5662ca){
return _0x5662ca['innerHTML']='<input/>',_0x5662ca['firstChild']['setAttribute']('value',''),''===_0x5662ca['firstChild']['getAttribute']('value');

})||_0x1b43a6('value',function(_0x3c4ca3,_0x3e18b0,_0x11b3ca){
if(!_0x11b3ca&&'input'===_0x3c4ca3['nodeName']['toLowerCase']())return _0x3c4ca3['defaultValue'];

}),_0x309010(function(_0x81f063){
return null==_0x81f063['getAttribute']('disabled');

})||_0x1b43a6('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x56938e,_0x2c66be,_0x14f450){
var _0x3d2d1e;
if(!_0x14f450)return!0x0===_0x56938e[_0x2c66be]?_0x2c66be['toLowerCase']():(_0x3d2d1e=_0x56938e['getAttributeNode'](_0x2c66be))&&_0x3d2d1e['specified']?_0x3d2d1e['value']:null;

}),_0x23e48e);
_0x3eac0c['find']=_0xb16049;
_0x3eac0c['expr']=_0xb16049['selectors'];
_0x3eac0c['expr'][':']=_0x3eac0c['expr']['pseudos'];
_0x3eac0c['uniqueSort']=_0x3eac0c['unique']=_0xb16049['uniqueSort'];
_0x3eac0c['text']=_0xb16049['getText'];
_0x3eac0c['isXMLDoc']=_0xb16049['isXML'];
_0x3eac0c['contains']=_0xb16049['contains'];
_0x3eac0c['escapeSelector']=_0xb16049['escape'];
var _0x13a694=function(_0x49c462,_0x4d5a4e,_0x17d96c){
for(var _0x4d3837=[],_0x5414a3=void 0x0!==_0x17d96c;
(_0x49c462=_0x49c462[_0x4d5a4e])&&0x9!==_0x49c462['nodeType'];
)if(0x1===_0x49c462['nodeType']){
if(_0x5414a3&&_0x3eac0c(_0x49c462)['is'](_0x17d96c))break;
_0x4d3837['push'](_0x49c462);

}return _0x4d3837;

},_0x8532c8=function(_0x594cd7,_0x4ab66a){
for(var _0x19355a=[];
_0x594cd7;
_0x594cd7=_0x594cd7['nextSibling'])0x1===_0x594cd7['nodeType']&&_0x594cd7!==_0x4ab66a&&_0x19355a['push'](_0x594cd7);
return _0x19355a;

},_0x33d010=_0x3eac0c['expr']['match']['needsContext'],_0x250c0d=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x34c5af=/^.[^:#\[\.,]*$/;
_0x3eac0c['filter']=function(_0x5f4be8,_0x3980c1,_0xaa8995){
var _0x38d3ae=_0x3980c1[0x0];
return _0xaa8995&&(_0x5f4be8=':not('+_0x5f4be8+')'),0x1===_0x3980c1['length']&&0x1===_0x38d3ae['nodeType']?_0x3eac0c['find']['matchesSelector'](_0x38d3ae,_0x5f4be8)?[_0x38d3ae]:[]:_0x3eac0c['find']['matches'](_0x5f4be8,_0x3eac0c['grep'](_0x3980c1,function(_0x308665){
return 0x1===_0x308665['nodeType'];

}));

};
_0x3eac0c['fn']['extend']({
'find':function(_0x396fea){
var _0x4449dc,_0x2a0a36,_0x457bba=this['length'],_0x21e6ac=this;
if('string'!=typeof _0x396fea)return this['pushStack'](_0x3eac0c(_0x396fea)['filter'](function(){
for(_0x4449dc=0x0;
_0x4449dc<_0x457bba;
_0x4449dc++)if(_0x3eac0c['contains'](_0x21e6ac[_0x4449dc],this))return!0x0;

}));
_0x2a0a36=this['pushStack']([]);
for(_0x4449dc=0x0;
_0x4449dc<_0x457bba;
_0x4449dc++)_0x3eac0c['find'](_0x396fea,_0x21e6ac[_0x4449dc],_0x2a0a36);
return 0x1<_0x457bba?_0x3eac0c['uniqueSort'](_0x2a0a36):_0x2a0a36;

},'filter':function(_0x141586){
return this['pushStack'](_0x4b1fae(this,_0x141586||[],!0x1));

},'not':function(_0x4e3ca8){
return this['pushStack'](_0x4b1fae(this,_0x4e3ca8||[],!0x0));

},'is':function(_0x30e775){
return!!_0x4b1fae(this,'string'==typeof _0x30e775&&_0x33d010['test'](_0x30e775)?_0x3eac0c(_0x30e775):_0x30e775||[],!0x1)['length'];

}
});
var _0xe2bc8,_0x30e7ec=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x3eac0c['fn']['init']=function(_0x38b382,_0x2aa132,_0x2e652c){
var _0xfc1997,_0x5bb73b;
if(!_0x38b382)return this;
if(_0x2e652c=_0x2e652c||_0xe2bc8,'string'==typeof _0x38b382){
if(_0xfc1997='<'===_0x38b382[0x0]&&'>'===_0x38b382[_0x38b382['length']-0x1]&&0x3<=_0x38b382['length']?[null,_0x38b382,null]:_0x30e7ec['exec'](_0x38b382),!_0xfc1997||!_0xfc1997[0x1]&&_0x2aa132)return!_0x2aa132||_0x2aa132['jquery']?(_0x2aa132||_0x2e652c)['find'](_0x38b382):this['constructor'](_0x2aa132)['find'](_0x38b382);
if(_0xfc1997[0x1]){
if(_0x2aa132=_0x2aa132 instanceof _0x3eac0c?_0x2aa132[0x0]:_0x2aa132,_0x3eac0c['merge'](this,_0x3eac0c['parseHTML'](_0xfc1997[0x1],_0x2aa132&&_0x2aa132['nodeType']?_0x2aa132['ownerDocument']||_0x2aa132:_0x38f654,!0x0)),_0x250c0d['test'](_0xfc1997[0x1])&&_0x3eac0c['isPlainObject'](_0x2aa132))for(_0xfc1997 in _0x2aa132)_0x3eac0c['isFunction'](this[_0xfc1997])?this[_0xfc1997](_0x2aa132[_0xfc1997]):this['attr'](_0xfc1997,_0x2aa132[_0xfc1997]);
return this;

}return _0x5bb73b=_0x38f654['getElementById'](_0xfc1997[0x2]),_0x5bb73b&&(this[0x0]=_0x5bb73b,this['length']=0x1),this;

}return _0x38b382['nodeType']?(this[0x0]=_0x38b382,this['length']=0x1,this):_0x3eac0c['isFunction'](_0x38b382)?void 0x0!==_0x2e652c['ready']?_0x2e652c['ready'](_0x38b382):_0x38b382(_0x3eac0c):_0x3eac0c['makeArray'](_0x38b382,this);

})['prototype']=_0x3eac0c['fn'];
_0xe2bc8=_0x3eac0c(_0x38f654);
var _0x154ca4=/^(?:parents|prev(?:Until|All))/,_0x5c8992={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x3eac0c['fn']['extend']({
'has':function(_0x55f9b7){
var _0x2cad40=_0x3eac0c(_0x55f9b7,this),_0x5135a7=_0x2cad40['length'];
return this['filter'](function(){
for(var _0x307fdc=0x0;
_0x307fdc<_0x5135a7;
_0x307fdc++)if(_0x3eac0c['contains'](this,_0x2cad40[_0x307fdc]))return!0x0;

});

},'closest':function(_0x58b0d1,_0x19a2ef){
var _0x170afa,_0x53eca8=0x0,_0x388b01=this['length'],_0x3d4ff8=[],_0x408d94='string'!=typeof _0x58b0d1&&_0x3eac0c(_0x58b0d1);
if(!_0x33d010['test'](_0x58b0d1))for(;
_0x53eca8<_0x388b01;
_0x53eca8++)for(_0x170afa=this[_0x53eca8];
_0x170afa&&_0x170afa!==_0x19a2ef;
_0x170afa=_0x170afa['parentNode'])if(0xb>_0x170afa['nodeType']&&(_0x408d94?-0x1<_0x408d94['index'](_0x170afa):0x1===_0x170afa['nodeType']&&_0x3eac0c['find']['matchesSelector'](_0x170afa,_0x58b0d1))){
_0x3d4ff8['push'](_0x170afa);
break;

}return this['pushStack'](0x1<_0x3d4ff8['length']?_0x3eac0c['uniqueSort'](_0x3d4ff8):_0x3d4ff8);

},'index':function(_0x152b5f){
return _0x152b5f?'string'==typeof _0x152b5f?_0x53f145['call'](_0x3eac0c(_0x152b5f),this[0x0]):_0x53f145['call'](this,_0x152b5f['jquery']?_0x152b5f[0x0]:_0x152b5f):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x541633,_0x357db1){
return this['pushStack'](_0x3eac0c['uniqueSort'](_0x3eac0c['merge'](this['get'](),_0x3eac0c(_0x541633,_0x357db1))));

},'addBack':function(_0x2595c9){
return this['add'](null==_0x2595c9?this['prevObject']:this['prevObject']['filter'](_0x2595c9));

}
});
_0x3eac0c['each']({
'parent':function(_0xec4aab){
return(_0xec4aab=_0xec4aab['parentNode'])&&0xb!==_0xec4aab['nodeType']?_0xec4aab:null;

},'parents':function(_0x408df1){
return _0x13a694(_0x408df1,'parentNode');

},'parentsUntil':function(_0x47a608,_0x4b5ab6,_0xd6a57){
return _0x13a694(_0x47a608,'parentNode',_0xd6a57);

},'next':function(_0x5e91ff){
return _0x3ed40c(_0x5e91ff,'nextSibling');

},'prev':function(_0x18aa86){
return _0x3ed40c(_0x18aa86,'previousSibling');

},'nextAll':function(_0x23b406){
return _0x13a694(_0x23b406,'nextSibling');

},'prevAll':function(_0x48d260){
return _0x13a694(_0x48d260,'previousSibling');

},'nextUntil':function(_0x1434f5,_0xbeda81,_0x227b59){
return _0x13a694(_0x1434f5,'nextSibling',_0x227b59);

},'prevUntil':function(_0x3789cd,_0x11a961,_0x8fca77){
return _0x13a694(_0x3789cd,'previousSibling',_0x8fca77);

},'siblings':function(_0x139564){
return _0x8532c8((_0x139564['parentNode']||{

})['firstChild'],_0x139564);

},'children':function(_0x5ed2c8){
return _0x8532c8(_0x5ed2c8['firstChild']);

},'contents':function(_0x3e02ec){
return _0x4b35a6(_0x3e02ec,'iframe')?_0x3e02ec['contentDocument']:(_0x4b35a6(_0x3e02ec,'template')&&(_0x3e02ec=_0x3e02ec['content']||_0x3e02ec),_0x3eac0c['merge']([],_0x3e02ec['childNodes']));

}
},function(_0xa547ce,_0x67c2e7){
_0x3eac0c['fn'][_0xa547ce]=function(_0x800314,_0x35cfe9){
var _0x193491=_0x3eac0c['map'](this,_0x67c2e7,_0x800314);
return'Until'!==_0xa547ce['slice'](-0x5)&&(_0x35cfe9=_0x800314),_0x35cfe9&&'string'==typeof _0x35cfe9&&(_0x193491=_0x3eac0c['filter'](_0x35cfe9,_0x193491)),0x1<this['length']&&(_0x5c8992[_0xa547ce]||_0x3eac0c['uniqueSort'](_0x193491),_0x154ca4['test'](_0xa547ce)&&_0x193491['reverse']()),this['pushStack'](_0x193491);

};

});
var _0x502c52=/[^\x20\t\r\n\f]+/g;
_0x3eac0c['Callbacks']=function(_0x576cac){
var _0x1899b6;
if('string'==typeof _0x576cac){
var _0xa8e861={

};
_0x1899b6=(_0x3eac0c['each'](_0x576cac['match'](_0x502c52)||[],function(_0x5a23b2,_0x255779){
_0xa8e861[_0x255779]=!0x0;

}),_0xa8e861);

}else _0x1899b6=_0x3eac0c['extend']({

},_0x576cac);
_0x576cac=_0x1899b6;
var _0x49c81e,_0x5259a6,_0x1f1692,_0x581456,_0x13626c=[],_0x4cf9d8=[],_0x2dd1eb=-0x1,_0x397c56=function(){
_0x581456=_0x581456||_0x576cac['once'];
for(_0x1f1692=_0x49c81e=!0x0;
_0x4cf9d8['length'];
_0x2dd1eb=-0x1)for(_0x5259a6=_0x4cf9d8['shift']();
++_0x2dd1eb<_0x13626c['length'];
)!0x1===_0x13626c[_0x2dd1eb]['apply'](_0x5259a6[0x0],_0x5259a6[0x1])&&_0x576cac['stopOnFalse']&&(_0x2dd1eb=_0x13626c['length'],_0x5259a6=!0x1);
_0x576cac['memory']||(_0x5259a6=!0x1);
_0x49c81e=!0x1;
_0x581456&&(_0x13626c=_0x5259a6?[]:'');

},_0x1a4648={
'add':function(){
return _0x13626c&&(_0x5259a6&&!_0x49c81e&&(_0x2dd1eb=_0x13626c['length']-0x1,_0x4cf9d8['push'](_0x5259a6)),function _0xe33cc6(_0x362e8e){
_0x3eac0c['each'](_0x362e8e,function(_0x43e2bd,_0x523513){
_0x3eac0c['isFunction'](_0x523513)?_0x576cac['unique']&&_0x1a4648['has'](_0x523513)||_0x13626c['push'](_0x523513):_0x523513&&_0x523513['length']&&'string'!==_0x3eac0c['type'](_0x523513)&&_0xe33cc6(_0x523513);

});

}(arguments),_0x5259a6&&!_0x49c81e&&_0x397c56()),this;

},'remove':function(){
return _0x3eac0c['each'](arguments,function(_0x13b82c,_0xf67d9c){
for(var _0x151d07;
-0x1<(_0x151d07=_0x3eac0c['inArray'](_0xf67d9c,_0x13626c,_0x151d07));
)_0x13626c['splice'](_0x151d07,0x1),_0x151d07<=_0x2dd1eb&&_0x2dd1eb--;

}),this;

},'has':function(_0x58530e){
return _0x58530e?-0x1<_0x3eac0c['inArray'](_0x58530e,_0x13626c):0x0<_0x13626c['length'];

},'empty':function(){
return _0x13626c&&(_0x13626c=[]),this;

},'disable':function(){
return _0x581456=_0x4cf9d8=[],_0x13626c=_0x5259a6='',this;

},'disabled':function(){
return!_0x13626c;

},'lock':function(){
return _0x581456=_0x4cf9d8=[],_0x5259a6||_0x49c81e||(_0x13626c=_0x5259a6=''),this;

},'locked':function(){
return!!_0x581456;

},'fireWith':function(_0x4ad926,_0x3e46a4){
return _0x581456||(_0x3e46a4=_0x3e46a4||[],_0x3e46a4=[_0x4ad926,_0x3e46a4['slice']?_0x3e46a4['slice']():_0x3e46a4],_0x4cf9d8['push'](_0x3e46a4),_0x49c81e||_0x397c56()),this;

},'fire':function(){
return _0x1a4648['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x1f1692;

}
};
return _0x1a4648;

};
_0x3eac0c['extend']({
'Deferred':function(_0x3a4543){
var _0x244665=[['notify','progress',_0x3eac0c['Callbacks']('memory'),_0x3eac0c['Callbacks']('memory'),0x2],['resolve','done',_0x3eac0c['Callbacks']('once\x20memory'),_0x3eac0c['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x3eac0c['Callbacks']('once\x20memory'),_0x3eac0c['Callbacks']('once\x20memory'),0x1,'rejected']],_0x409785='pending',_0x226f96={
'state':function(){
return _0x409785;

},'always':function(){
return _0x2c95b5['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x2013cf){
return _0x226f96['then'](null,_0x2013cf);

},'pipe':function(){
var _0x473954=arguments;
return _0x3eac0c['Deferred'](function(_0x42b6bf){
_0x3eac0c['each'](_0x244665,function(_0x5e1b9b,_0x1854ba){
var _0x2a9fc3=_0x3eac0c['isFunction'](_0x473954[_0x1854ba[0x4]])&&_0x473954[_0x1854ba[0x4]];
_0x2c95b5[_0x1854ba[0x1]](function(){
var _0x37cae7=_0x2a9fc3&&_0x2a9fc3['apply'](this,arguments);
_0x37cae7&&_0x3eac0c['isFunction'](_0x37cae7['promise'])?_0x37cae7['promise']()['progress'](_0x42b6bf['notify'])['done'](_0x42b6bf['resolve'])['fail'](_0x42b6bf['reject']):_0x42b6bf[_0x1854ba[0x0]+'With'](this,_0x2a9fc3?[_0x37cae7]:arguments);

});

});
_0x473954=null;

})['promise']();

},'then':function(_0x787849,_0x27e94f,_0x2ee027){
function _0x30aced(_0x13c21e,_0x2faa24,_0x29cc4c,_0x57164){
return function(){
var _0x5e0bd7=this,_0x14777f=arguments,_0x2f9db4=function(){
var _0x41484c,_0x2992c7;
if(!(_0x13c21e<_0x47f05a)){
if(_0x41484c=_0x29cc4c['apply'](_0x5e0bd7,_0x14777f),_0x41484c===_0x2faa24['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2992c7=_0x41484c&&('object'==typeof _0x41484c||'function'==typeof _0x41484c)&&_0x41484c['then'];
_0x3eac0c['isFunction'](_0x2992c7)?_0x57164?_0x2992c7['call'](_0x41484c,_0x30aced(_0x47f05a,_0x2faa24,_0x1e927b,_0x57164),_0x30aced(_0x47f05a,_0x2faa24,_0x4fbb40,_0x57164)):(_0x47f05a++,_0x2992c7['call'](_0x41484c,_0x30aced(_0x47f05a,_0x2faa24,_0x1e927b,_0x57164),_0x30aced(_0x47f05a,_0x2faa24,_0x4fbb40,_0x57164),_0x30aced(_0x47f05a,_0x2faa24,_0x1e927b,_0x2faa24['notifyWith']))):(_0x29cc4c!==_0x1e927b&&(_0x5e0bd7=void 0x0,_0x14777f=[_0x41484c]),(_0x57164||_0x2faa24['resolveWith'])(_0x5e0bd7,_0x14777f));

}
},_0x124a53=_0x57164?_0x2f9db4:function(){
try{
_0x2f9db4();

}catch(_0x168630){
_0x3eac0c['Deferred']['exceptionHook']&&_0x3eac0c['Deferred']['exceptionHook'](_0x168630,_0x124a53['stackTrace']),_0x13c21e+0x1>=_0x47f05a&&(_0x29cc4c!==_0x4fbb40&&(_0x5e0bd7=void 0x0,_0x14777f=[_0x168630]),_0x2faa24['rejectWith'](_0x5e0bd7,_0x14777f));

}
};
_0x13c21e?_0x124a53():(_0x3eac0c['Deferred']['getStackHook']&&(_0x124a53['stackTrace']=_0x3eac0c['Deferred']['getStackHook']()),_0x550b1b['setTimeout'](_0x124a53));

};

}var _0x47f05a=0x0;
return _0x3eac0c['Deferred'](function(_0x122b4b){
_0x244665[0x0][0x3]['add'](_0x30aced(0x0,_0x122b4b,_0x3eac0c['isFunction'](_0x2ee027)?_0x2ee027:_0x1e927b,_0x122b4b['notifyWith']));
_0x244665[0x1][0x3]['add'](_0x30aced(0x0,_0x122b4b,_0x3eac0c['isFunction'](_0x787849)?_0x787849:_0x1e927b));
_0x244665[0x2][0x3]['add'](_0x30aced(0x0,_0x122b4b,_0x3eac0c['isFunction'](_0x27e94f)?_0x27e94f:_0x4fbb40));

})['promise']();

},'promise':function(_0x47944c){
return null!=_0x47944c?_0x3eac0c['extend'](_0x47944c,_0x226f96):_0x226f96;

}
},_0x2c95b5={

};
return _0x3eac0c['each'](_0x244665,function(_0x527623,_0x14d55e){
var _0xe9ac70=_0x14d55e[0x2],_0x56e047=_0x14d55e[0x5];
_0x226f96[_0x14d55e[0x1]]=_0xe9ac70['add'];
_0x56e047&&_0xe9ac70['add'](function(){
_0x409785=_0x56e047;

},_0x244665[0x3-_0x527623][0x2]['disable'],_0x244665[0x0][0x2]['lock']);
_0xe9ac70['add'](_0x14d55e[0x3]['fire']);
_0x2c95b5[_0x14d55e[0x0]]=function(){
return _0x2c95b5[_0x14d55e[0x0]+'With'](this===_0x2c95b5?void 0x0:this,arguments),this;

};
_0x2c95b5[_0x14d55e[0x0]+'With']=_0xe9ac70['fireWith'];

}),_0x226f96['promise'](_0x2c95b5),_0x3a4543&&_0x3a4543['call'](_0x2c95b5,_0x2c95b5),_0x2c95b5;

},'when':function(_0x4c573a){
var _0x446f09=arguments['length'],_0x503dac=_0x446f09,_0x20a3d7=Array(_0x503dac),_0x411e7c=_0x17a243['call'](arguments),_0x25e985=_0x3eac0c['Deferred'](),_0x101244=function(_0xffe9){
return function(_0x113e9b){
_0x20a3d7[_0xffe9]=this;
_0x411e7c[_0xffe9]=0x1<arguments['length']?_0x17a243['call'](arguments):_0x113e9b;
--_0x446f09||_0x25e985['resolveWith'](_0x20a3d7,_0x411e7c);

};

};
if(0x1>=_0x446f09&&(_0x23e6e7(_0x4c573a,_0x25e985['done'](_0x101244(_0x503dac))['resolve'],_0x25e985['reject'],!_0x446f09),'pending'===_0x25e985['state']()||_0x3eac0c['isFunction'](_0x411e7c[_0x503dac]&&_0x411e7c[_0x503dac]['then'])))return _0x25e985['then']();
for(;
_0x503dac--;
)_0x23e6e7(_0x411e7c[_0x503dac],_0x101244(_0x503dac),_0x25e985['reject']);
return _0x25e985['promise']();

}
});
var _0x5f832a=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x3eac0c['Deferred']['exceptionHook']=function(_0x4499d1,_0x2a8f5b){
_0x550b1b['console']&&_0x550b1b['console']['warn']&&_0x4499d1&&_0x5f832a['test'](_0x4499d1['name'])&&_0x550b1b['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4499d1['message'],_0x4499d1['stack'],_0x2a8f5b);

};
_0x3eac0c['readyException']=function(_0xbb7560){
_0x550b1b['setTimeout'](function(){
throw _0xbb7560;

});

};
var _0x45e233=_0x3eac0c['Deferred']();
_0x3eac0c['fn']['ready']=function(_0x4296e5){
return _0x45e233['then'](_0x4296e5)['catch'](function(_0x5a61e6){
_0x3eac0c['readyException'](_0x5a61e6);

}),this;

};
_0x3eac0c['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x218669){
(!0x0===_0x218669?--_0x3eac0c['readyWait']:_0x3eac0c['isReady'])||(_0x3eac0c['isReady']=!0x0,!0x0!==_0x218669&&0x0<--_0x3eac0c['readyWait']||_0x45e233['resolveWith'](_0x38f654,[_0x3eac0c]));

}
});
_0x3eac0c['ready']['then']=_0x45e233['then'];
'complete'===_0x38f654['readyState']||'loading'!==_0x38f654['readyState']&&!_0x38f654['documentElement']['doScroll']?_0x550b1b['setTimeout'](_0x3eac0c['ready']):(_0x38f654['addEventListener']('DOMContentLoaded',_0x5933d1),_0x550b1b['addEventListener']('load',_0x5933d1));
var _0x1fda4e=function(_0x1f7857,_0x1b2592,_0x258a16,_0x2f83ad,_0x2daea1,_0x27a7e2,_0x2935e0){
var _0x50c622=0x0,_0x485bc1=_0x1f7857['length'],_0x2f7f00=null==_0x258a16;
if('object'===_0x3eac0c['type'](_0x258a16))for(_0x50c622 in(_0x2daea1=!0x0,_0x258a16))_0x1fda4e(_0x1f7857,_0x1b2592,_0x50c622,_0x258a16[_0x50c622],!0x0,_0x27a7e2,_0x2935e0);
else if(void 0x0!==_0x2f83ad&&(_0x2daea1=!0x0,_0x3eac0c['isFunction'](_0x2f83ad)||(_0x2935e0=!0x0),_0x2f7f00&&(_0x2935e0?(_0x1b2592['call'](_0x1f7857,_0x2f83ad),_0x1b2592=null):(_0x2f7f00=_0x1b2592,_0x1b2592=function(_0x3ac3aa,_0x181fb0,_0x5ea07f){
return _0x2f7f00['call'](_0x3eac0c(_0x3ac3aa),_0x5ea07f);

})),_0x1b2592))for(;
_0x50c622<_0x485bc1;
_0x50c622++)_0x1b2592(_0x1f7857[_0x50c622],_0x258a16,_0x2935e0?_0x2f83ad:_0x2f83ad['call'](_0x1f7857[_0x50c622],_0x50c622,_0x1b2592(_0x1f7857[_0x50c622],_0x258a16)));
return _0x2daea1?_0x1f7857:_0x2f7f00?_0x1b2592['call'](_0x1f7857):_0x485bc1?_0x1b2592(_0x1f7857[0x0],_0x258a16):_0x27a7e2;

},_0x4ab95e=function(_0x562a67){
return 0x1===_0x562a67['nodeType']||0x9===_0x562a67['nodeType']||!+_0x562a67['nodeType'];

};
_0x2d40d3['uid']=0x1;
_0x2d40d3['prototype']={
'cache':function(_0x402dc0){
var _0x251638=_0x402dc0[this['expando']];
return _0x251638||(_0x251638={

},_0x4ab95e(_0x402dc0)&&(_0x402dc0['nodeType']?_0x402dc0[this['expando']]=_0x251638:Object['defineProperty'](_0x402dc0,this['expando'],{
'value':_0x251638,'configurable':!0x0
}))),_0x251638;

},'set':function(_0x593e37,_0x20c884,_0x1d190c){
var _0x402488;
_0x593e37=this['cache'](_0x593e37);
if('string'==typeof _0x20c884)_0x593e37[_0x3eac0c['camelCase'](_0x20c884)]=_0x1d190c;
else for(_0x402488 in _0x20c884)_0x593e37[_0x3eac0c['camelCase'](_0x402488)]=_0x20c884[_0x402488];
return _0x593e37;

},'get':function(_0x122fe0,_0x146e5e){
return void 0x0===_0x146e5e?this['cache'](_0x122fe0):_0x122fe0[this['expando']]&&_0x122fe0[this['expando']][_0x3eac0c['camelCase'](_0x146e5e)];

},'access':function(_0x3a47a4,_0x59fba4,_0x44cf97){
return void 0x0===_0x59fba4||_0x59fba4&&'string'==typeof _0x59fba4&&void 0x0===_0x44cf97?this['get'](_0x3a47a4,_0x59fba4):(this['set'](_0x3a47a4,_0x59fba4,_0x44cf97),void 0x0!==_0x44cf97?_0x44cf97:_0x59fba4);

},'remove':function(_0x3ed76b,_0x447e6d){
var _0x1fa499,_0xf02388=_0x3ed76b[this['expando']];
if(void 0x0!==_0xf02388){
if(void 0x0!==_0x447e6d){
Array['isArray'](_0x447e6d)?_0x447e6d=_0x447e6d['map'](_0x3eac0c['camelCase']):(_0x447e6d=_0x3eac0c['camelCase'](_0x447e6d),_0x447e6d=_0x447e6d in _0xf02388?[_0x447e6d]:_0x447e6d['match'](_0x502c52)||[]);
for(_0x1fa499=_0x447e6d['length'];
_0x1fa499--;
)delete _0xf02388[_0x447e6d[_0x1fa499]];

}(void 0x0===_0x447e6d||_0x3eac0c['isEmptyObject'](_0xf02388))&&(_0x3ed76b['nodeType']?_0x3ed76b[this['expando']]=void 0x0:delete _0x3ed76b[this['expando']]);

}
},'hasData':function(_0x261107){
_0x261107=_0x261107[this['expando']];
return void 0x0!==_0x261107&&!_0x3eac0c['isEmptyObject'](_0x261107);

}
};
var _0x5bbf12=new _0x2d40d3(),_0x1f5add=new _0x2d40d3(),_0x5e85d1=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x164f1c=/[A-Z]/g;
_0x3eac0c['extend']({
'hasData':function(_0x4b0555){
return _0x1f5add['hasData'](_0x4b0555)||_0x5bbf12['hasData'](_0x4b0555);

},'data':function(_0x3493a4,_0x560495,_0x57e04f){
return _0x1f5add['access'](_0x3493a4,_0x560495,_0x57e04f);

},'removeData':function(_0x4c05dc,_0x21300b){
_0x1f5add['remove'](_0x4c05dc,_0x21300b);

},'_data':function(_0x22d020,_0x56d8fc,_0x43170b){
return _0x5bbf12['access'](_0x22d020,_0x56d8fc,_0x43170b);

},'_removeData':function(_0x43b8b8,_0x50eee7){
_0x5bbf12['remove'](_0x43b8b8,_0x50eee7);

}
});
_0x3eac0c['fn']['extend']({
'data':function(_0x469028,_0x946b98){
var _0x97b10,_0x522147,_0x4db0ec,_0x2540c0=this[0x0],_0x1801da=_0x2540c0&&_0x2540c0['attributes'];
if(void 0x0===_0x469028){
if(this['length']&&(_0x4db0ec=_0x1f5add['get'](_0x2540c0),0x1===_0x2540c0['nodeType']&&!_0x5bbf12['get'](_0x2540c0,'hasDataAttrs'))){
for(_0x97b10=_0x1801da['length'];
_0x97b10--;
)_0x1801da[_0x97b10]&&(_0x522147=_0x1801da[_0x97b10]['name'],0x0===_0x522147['indexOf']('data-')&&(_0x522147=_0x3eac0c['camelCase'](_0x522147['slice'](0x5)),_0x3cb92c(_0x2540c0,_0x522147,_0x4db0ec[_0x522147])));
_0x5bbf12['set'](_0x2540c0,'hasDataAttrs',!0x0);

}return _0x4db0ec;

}return'object'==typeof _0x469028?this['each'](function(){
_0x1f5add['set'](this,_0x469028);

}):_0x1fda4e(this,function(_0x50f6f2){
var _0x3871c4;
if(_0x2540c0&&void 0x0===_0x50f6f2){
if((_0x3871c4=_0x1f5add['get'](_0x2540c0,_0x469028),void 0x0!==_0x3871c4)||(_0x3871c4=_0x3cb92c(_0x2540c0,_0x469028),void 0x0!==_0x3871c4))return _0x3871c4;

}else this['each'](function(){
_0x1f5add['set'](this,_0x469028,_0x50f6f2);

});

},null,_0x946b98,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x387955){
return this['each'](function(){
_0x1f5add['remove'](this,_0x387955);

});

}
});
_0x3eac0c['extend']({
'queue':function(_0x4236bd,_0x20a835,_0x47bc1c){
var _0x2df31b;
if(_0x4236bd)return _0x20a835=(_0x20a835||'fx')+'queue',_0x2df31b=_0x5bbf12['get'](_0x4236bd,_0x20a835),_0x47bc1c&&(!_0x2df31b||Array['isArray'](_0x47bc1c)?_0x2df31b=_0x5bbf12['access'](_0x4236bd,_0x20a835,_0x3eac0c['makeArray'](_0x47bc1c)):_0x2df31b['push'](_0x47bc1c)),_0x2df31b||[];

},'dequeue':function(_0x273b91,_0x443665){
_0x443665=_0x443665||'fx';
var _0x51cecb=_0x3eac0c['queue'](_0x273b91,_0x443665),_0x417f5e=_0x51cecb['length'],_0x2eebf1=_0x51cecb['shift'](),_0x29faf2=_0x3eac0c['_queueHooks'](_0x273b91,_0x443665),_0x1ce751=function(){
_0x3eac0c['dequeue'](_0x273b91,_0x443665);

};
'inprogress'===_0x2eebf1&&(_0x2eebf1=_0x51cecb['shift'](),_0x417f5e--);
_0x2eebf1&&('fx'===_0x443665&&_0x51cecb['unshift']('inprogress'),delete _0x29faf2['stop'],_0x2eebf1['call'](_0x273b91,_0x1ce751,_0x29faf2));
!_0x417f5e&&_0x29faf2&&_0x29faf2['empty']['fire']();

},'_queueHooks':function(_0x29546c,_0x5aa866){
var _0x301480=_0x5aa866+'queueHooks';
return _0x5bbf12['get'](_0x29546c,_0x301480)||_0x5bbf12['access'](_0x29546c,_0x301480,{
'empty':_0x3eac0c['Callbacks']('once\x20memory')['add'](function(){
_0x5bbf12['remove'](_0x29546c,[_0x5aa866+'queue',_0x301480]);

})
});

}
});
_0x3eac0c['fn']['extend']({
'queue':function(_0x47e7f7,_0x41fbac){
var _0x2ce9c3=0x2;
return'string'!=typeof _0x47e7f7&&(_0x41fbac=_0x47e7f7,_0x47e7f7='fx',_0x2ce9c3--),arguments['length']<_0x2ce9c3?_0x3eac0c['queue'](this[0x0],_0x47e7f7):void 0x0===_0x41fbac?this:this['each'](function(){
var _0x4d8cfd=_0x3eac0c['queue'](this,_0x47e7f7,_0x41fbac);
_0x3eac0c['_queueHooks'](this,_0x47e7f7);
'fx'===_0x47e7f7&&'inprogress'!==_0x4d8cfd[0x0]&&_0x3eac0c['dequeue'](this,_0x47e7f7);

});

},'dequeue':function(_0xe9bc1e){
return this['each'](function(){
_0x3eac0c['dequeue'](this,_0xe9bc1e);

});

},'clearQueue':function(_0x2fe326){
return this['queue'](_0x2fe326||'fx',[]);

},'promise':function(_0x538211,_0x545f45){
var _0x56fa23,_0x18bb47=0x1,_0x1c224c=_0x3eac0c['Deferred'](),_0x22b440=this,_0x2750a8=this['length'],_0x17c76a=function(){
--_0x18bb47||_0x1c224c['resolveWith'](_0x22b440,[_0x22b440]);

};
'string'!=typeof _0x538211&&(_0x545f45=_0x538211,_0x538211=void 0x0);
for(_0x538211=_0x538211||'fx';
_0x2750a8--;
)(_0x56fa23=_0x5bbf12['get'](_0x22b440[_0x2750a8],_0x538211+'queueHooks'))&&_0x56fa23['empty']&&(_0x18bb47++,_0x56fa23['empty']['add'](_0x17c76a));
return _0x17c76a(),_0x1c224c['promise'](_0x545f45);

}
});
var _0x36a8dd=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0xc81510=RegExp('^(?:([+-])=|)('+_0x36a8dd+')([a-z%]*)$','i'),_0x46949d=['Top','Right','Bottom','Left'],_0x2a5926=function(_0x2b7ac7,_0x10d9ca){
return _0x2b7ac7=_0x10d9ca||_0x2b7ac7,'none'===_0x2b7ac7['style']['display']||''===_0x2b7ac7['style']['display']&&_0x3eac0c['contains'](_0x2b7ac7['ownerDocument'],_0x2b7ac7)&&'none'===_0x3eac0c['css'](_0x2b7ac7,'display');

},_0x5dd019=function(_0x169628,_0x397fb5,_0x33d80a,_0xbc96b6){
var _0x1631b4,_0x33dc0d={

};
for(_0x1631b4 in _0x397fb5)_0x33dc0d[_0x1631b4]=_0x169628['style'][_0x1631b4],_0x169628['style'][_0x1631b4]=_0x397fb5[_0x1631b4];
_0x33d80a=_0x33d80a['apply'](_0x169628,_0xbc96b6||[]);
for(_0x1631b4 in _0x397fb5)_0x169628['style'][_0x1631b4]=_0x33dc0d[_0x1631b4];
return _0x33d80a;

},_0x1f2749={

};
_0x3eac0c['fn']['extend']({
'show':function(){
return _0x19ef77(this,!0x0);

},'hide':function(){
return _0x19ef77(this);

},'toggle':function(_0x46383e){
return'boolean'==typeof _0x46383e?_0x46383e?this['show']():this['hide']():this['each'](function(){
_0x2a5926(this)?_0x3eac0c(this)['show']():_0x3eac0c(this)['hide']();

});

}
});
var _0x98938c=/^(?:checkbox|radio)$/i,_0x5e9d08=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0xaca942=/^$|\/(?:java|ecma)script/i,_0x2daca3={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x2daca3['optgroup']=_0x2daca3['option'];
_0x2daca3['tbody']=_0x2daca3['tfoot']=_0x2daca3['colgroup']=_0x2daca3['caption']=_0x2daca3['thead'];
_0x2daca3['th']=_0x2daca3['td'];
var _0x477315=/<|&#?\w+;
/,_0x4407c9=_0x38f654['createDocumentFragment']()['appendChild'](_0x38f654['createElement']('div')),_0x5d77ef=_0x38f654['createElement']('input');
_0x5d77ef['setAttribute']('type','radio');
_0x5d77ef['setAttribute']('checked','checked');
_0x5d77ef['setAttribute']('name','t');
_0x4407c9['appendChild'](_0x5d77ef);
_0x3f012c['checkClone']=_0x4407c9['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x4407c9['innerHTML']='<textarea>x</textarea>';
_0x3f012c['noCloneChecked']=!!_0x4407c9['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x3c0940=_0x38f654['documentElement'],_0x35b655=/^key/,_0x187643=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x5e4610=/^([^.]*)(?:\.(.+)|)/;
_0x3eac0c['event']={
'global':{

},'add':function(_0x4dcce2,_0x8cf77d,_0x3dde81,_0x66dc2c,_0x487779){
var _0x32cfa7,_0x5f53f1,_0x42dd2c,_0x46cb63,_0x1b716f,_0x592cf5,_0xb8160a,_0x49ff52,_0xa556a2,_0x14c65e;
if(_0x1b716f=_0x5bbf12['get'](_0x4dcce2)){
_0x3dde81['handler']&&(_0x32cfa7=_0x3dde81,_0x3dde81=_0x32cfa7['handler'],_0x487779=_0x32cfa7['selector']);
_0x487779&&_0x3eac0c['find']['matchesSelector'](_0x3c0940,_0x487779);
_0x3dde81['guid']||(_0x3dde81['guid']=_0x3eac0c['guid']++);
(_0x46cb63=_0x1b716f['events'])||(_0x46cb63=_0x1b716f['events']={

});
(_0x5f53f1=_0x1b716f['handle'])||(_0x5f53f1=_0x1b716f['handle']=function(_0x3ab760){
return'undefined'!=typeof _0x3eac0c&&_0x3eac0c['event']['triggered']!==_0x3ab760['type']?_0x3eac0c['event']['dispatch']['apply'](_0x4dcce2,arguments):void 0x0;

});
_0x8cf77d=(_0x8cf77d||'')['match'](_0x502c52)||[''];
for(_0x1b716f=_0x8cf77d['length'];
_0x1b716f--;
)_0x42dd2c=_0x5e4610['exec'](_0x8cf77d[_0x1b716f])||[],_0xa556a2=_0x14c65e=_0x42dd2c[0x1],_0x42dd2c=(_0x42dd2c[0x2]||'')['split']('.')['sort'](),_0xa556a2&&(_0xb8160a=_0x3eac0c['event']['special'][_0xa556a2]||{

},_0xa556a2=(_0x487779?_0xb8160a['delegateType']:_0xb8160a['bindType'])||_0xa556a2,_0xb8160a=_0x3eac0c['event']['special'][_0xa556a2]||{

},_0x592cf5=_0x3eac0c['extend']({
'type':_0xa556a2,'origType':_0x14c65e,'data':_0x66dc2c,'handler':_0x3dde81,'guid':_0x3dde81['guid'],'selector':_0x487779,'needsContext':_0x487779&&_0x3eac0c['expr']['match']['needsContext']['test'](_0x487779),'namespace':_0x42dd2c['join']('.')
},_0x32cfa7),(_0x49ff52=_0x46cb63[_0xa556a2])||(_0x49ff52=_0x46cb63[_0xa556a2]=[],_0x49ff52['delegateCount']=0x0,_0xb8160a['setup']&&!0x1!==_0xb8160a['setup']['call'](_0x4dcce2,_0x66dc2c,_0x42dd2c,_0x5f53f1)||_0x4dcce2['addEventListener']&&_0x4dcce2['addEventListener'](_0xa556a2,_0x5f53f1)),_0xb8160a['add']&&(_0xb8160a['add']['call'](_0x4dcce2,_0x592cf5),_0x592cf5['handler']['guid']||(_0x592cf5['handler']['guid']=_0x3dde81['guid'])),_0x487779?_0x49ff52['splice'](_0x49ff52['delegateCount']++,0x0,_0x592cf5):_0x49ff52['push'](_0x592cf5),_0x3eac0c['event']['global'][_0xa556a2]=!0x0);

}
},'remove':function(_0x24369e,_0x29606e,_0x256fc3,_0x29f8dd,_0x9a79d4){
var _0x3f382d,_0x5aaaac,_0x5e5cb0,_0x580bd5,_0x1fb38b,_0x1087b4,_0x451916,_0x54025f,_0x2cc19a,_0xe5839e,_0xc094fb,_0xfa7da8=_0x5bbf12['hasData'](_0x24369e)&&_0x5bbf12['get'](_0x24369e);
if(_0xfa7da8&&(_0x580bd5=_0xfa7da8['events'])){
_0x29606e=(_0x29606e||'')['match'](_0x502c52)||[''];
for(_0x1fb38b=_0x29606e['length'];
_0x1fb38b--;
)if(_0x5e5cb0=_0x5e4610['exec'](_0x29606e[_0x1fb38b])||[],_0x2cc19a=_0xc094fb=_0x5e5cb0[0x1],_0xe5839e=(_0x5e5cb0[0x2]||'')['split']('.')['sort'](),_0x2cc19a){
_0x451916=_0x3eac0c['event']['special'][_0x2cc19a]||{

};
_0x2cc19a=(_0x29f8dd?_0x451916['delegateType']:_0x451916['bindType'])||_0x2cc19a;
_0x54025f=_0x580bd5[_0x2cc19a]||[];
_0x5e5cb0=_0x5e5cb0[0x2]&&RegExp('(^|\x5c.)'+_0xe5839e['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x5aaaac=_0x3f382d=_0x54025f['length'];
_0x3f382d--;
)_0x1087b4=_0x54025f[_0x3f382d],!_0x9a79d4&&_0xc094fb!==_0x1087b4['origType']||_0x256fc3&&_0x256fc3['guid']!==_0x1087b4['guid']||_0x5e5cb0&&!_0x5e5cb0['test'](_0x1087b4['namespace'])||_0x29f8dd&&_0x29f8dd!==_0x1087b4['selector']&&('**'!==_0x29f8dd||!_0x1087b4['selector'])||(_0x54025f['splice'](_0x3f382d,0x1),_0x1087b4['selector']&&_0x54025f['delegateCount']--,_0x451916['remove']&&_0x451916['remove']['call'](_0x24369e,_0x1087b4));
_0x5aaaac&&!_0x54025f['length']&&(_0x451916['teardown']&&!0x1!==_0x451916['teardown']['call'](_0x24369e,_0xe5839e,_0xfa7da8['handle'])||_0x3eac0c['removeEvent'](_0x24369e,_0x2cc19a,_0xfa7da8['handle']),delete _0x580bd5[_0x2cc19a]);

}else for(_0x2cc19a in _0x580bd5)_0x3eac0c['event']['remove'](_0x24369e,_0x2cc19a+_0x29606e[_0x1fb38b],_0x256fc3,_0x29f8dd,!0x0);
_0x3eac0c['isEmptyObject'](_0x580bd5)&&_0x5bbf12['remove'](_0x24369e,'handle\x20events');

}
},'dispatch':function(_0xa06429){
var _0x4d7a40=_0x3eac0c['event']['fix'](_0xa06429),_0x254019,_0x444cab,_0x3d60e8,_0x5aa568,_0x406f53,_0x5608b7,_0x27dc1a=Array(arguments['length']);
_0x444cab=(_0x5bbf12['get'](this,'events')||{

})[_0x4d7a40['type']]||[];
var _0x3e30f4=_0x3eac0c['event']['special'][_0x4d7a40['type']]||{

};
_0x27dc1a[0x0]=_0x4d7a40;
for(_0x254019=0x1;
_0x254019<arguments['length'];
_0x254019++)_0x27dc1a[_0x254019]=arguments[_0x254019];
if(_0x4d7a40['delegateTarget']=this,!_0x3e30f4['preDispatch']||!0x1!==_0x3e30f4['preDispatch']['call'](this,_0x4d7a40)){
_0x5608b7=_0x3eac0c['event']['handlers']['call'](this,_0x4d7a40,_0x444cab);
for(_0x254019=0x0;
(_0x5aa568=_0x5608b7[_0x254019++])&&!_0x4d7a40['isPropagationStopped']();
){
_0x4d7a40['currentTarget']=_0x5aa568['elem'];
for(_0x444cab=0x0;
(_0x406f53=_0x5aa568['handlers'][_0x444cab++])&&!_0x4d7a40['isImmediatePropagationStopped']();
)_0x4d7a40['rnamespace']&&!_0x4d7a40['rnamespace']['test'](_0x406f53['namespace'])||(_0x4d7a40['handleObj']=_0x406f53,_0x4d7a40['data']=_0x406f53['data'],_0x3d60e8=((_0x3eac0c['event']['special'][_0x406f53['origType']]||{

})['handle']||_0x406f53['handler'])['apply'](_0x5aa568['elem'],_0x27dc1a),void 0x0!==_0x3d60e8&&!0x1===(_0x4d7a40['result']=_0x3d60e8)&&(_0x4d7a40['preventDefault'](),_0x4d7a40['stopPropagation']()));

}return _0x3e30f4['postDispatch']&&_0x3e30f4['postDispatch']['call'](this,_0x4d7a40),_0x4d7a40['result'];

}
},'handlers':function(_0x2b118b,_0x172d7f){
var _0x14eada,_0x8d442c,_0x13ef64,_0xc0987f,_0x4f1cd3,_0x1e78bd=[],_0x2067a8=_0x172d7f['delegateCount'],_0x22a41a=_0x2b118b['target'];
if(_0x2067a8&&_0x22a41a['nodeType']&&!('click'===_0x2b118b['type']&&0x1<=_0x2b118b['button']))for(;
_0x22a41a!==this;
_0x22a41a=_0x22a41a['parentNode']||this)if(0x1===_0x22a41a['nodeType']&&('click'!==_0x2b118b['type']||!0x0!==_0x22a41a['disabled'])){
_0xc0987f=[];
_0x4f1cd3={

};
for(_0x14eada=0x0;
_0x14eada<_0x2067a8;
_0x14eada++)_0x8d442c=_0x172d7f[_0x14eada],_0x13ef64=_0x8d442c['selector']+'\x20',void 0x0===_0x4f1cd3[_0x13ef64]&&(_0x4f1cd3[_0x13ef64]=_0x8d442c['needsContext']?-0x1<_0x3eac0c(_0x13ef64,this)['index'](_0x22a41a):_0x3eac0c['find'](_0x13ef64,this,null,[_0x22a41a])['length']),_0x4f1cd3[_0x13ef64]&&_0xc0987f['push'](_0x8d442c);
_0xc0987f['length']&&_0x1e78bd['push']({
'elem':_0x22a41a,'handlers':_0xc0987f
});

}return _0x22a41a=this,_0x2067a8<_0x172d7f['length']&&_0x1e78bd['push']({
'elem':_0x22a41a,'handlers':_0x172d7f['slice'](_0x2067a8)
}),_0x1e78bd;

},'addProp':function(_0x7a0519,_0x7a69f7){
Object['defineProperty'](_0x3eac0c['Event']['prototype'],_0x7a0519,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x3eac0c['isFunction'](_0x7a69f7)?function(){
if(this['originalEvent'])return _0x7a69f7(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x7a0519];

},'set':function(_0x1555f1){
Object['defineProperty'](this,_0x7a0519,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x1555f1
});

}
});

},'fix':function(_0x5219cd){
return _0x5219cd[_0x3eac0c['expando']]?_0x5219cd:new _0x3eac0c['Event'](_0x5219cd);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x489094()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x489094()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x4b35a6(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x5ed495){
return _0x4b35a6(_0x5ed495['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x3e927b){
void 0x0!==_0x3e927b['result']&&_0x3e927b['originalEvent']&&(_0x3e927b['originalEvent']['returnValue']=_0x3e927b['result']);

}
}
}
};
_0x3eac0c['removeEvent']=function(_0x4f5535,_0x4c7c4e,_0x4de445){
_0x4f5535['removeEventListener']&&_0x4f5535['removeEventListener'](_0x4c7c4e,_0x4de445);

};
_0x3eac0c['Event']=function(_0x183175,_0x4acc19){
return this instanceof _0x3eac0c['Event']?(_0x183175&&_0x183175['type']?(this['originalEvent']=_0x183175,this['type']=_0x183175['type'],this['isDefaultPrevented']=_0x183175['defaultPrevented']||void 0x0===_0x183175['defaultPrevented']&&!0x1===_0x183175['returnValue']?_0x11ad95:_0x35d724,this['target']=_0x183175['target']&&0x3===_0x183175['target']['nodeType']?_0x183175['target']['parentNode']:_0x183175['target'],this['currentTarget']=_0x183175['currentTarget'],this['relatedTarget']=_0x183175['relatedTarget']):this['type']=_0x183175,_0x4acc19&&_0x3eac0c['extend'](this,_0x4acc19),this['timeStamp']=_0x183175&&_0x183175['timeStamp']||_0x3eac0c['now'](),void(this[_0x3eac0c['expando']]=!0x0)):new _0x3eac0c['Event'](_0x183175,_0x4acc19);

};
_0x3eac0c['Event']['prototype']={
'constructor':_0x3eac0c['Event'],'isDefaultPrevented':_0x35d724,'isPropagationStopped':_0x35d724,'isImmediatePropagationStopped':_0x35d724,'isSimulated':!0x1,'preventDefault':function(){
var _0xfa780a=this['originalEvent'];
this['isDefaultPrevented']=_0x11ad95;
_0xfa780a&&!this['isSimulated']&&_0xfa780a['preventDefault']();

},'stopPropagation':function(){
var _0x4f3031=this['originalEvent'];
this['isPropagationStopped']=_0x11ad95;
_0x4f3031&&!this['isSimulated']&&_0x4f3031['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x44e21d=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x11ad95;
_0x44e21d&&!this['isSimulated']&&_0x44e21d['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x3eac0c['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x2d1c29){
var _0x2ff98c=_0x2d1c29['button'];
return null==_0x2d1c29['which']&&_0x35b655['test'](_0x2d1c29['type'])?null!=_0x2d1c29['charCode']?_0x2d1c29['charCode']:_0x2d1c29['keyCode']:!_0x2d1c29['which']&&void 0x0!==_0x2ff98c&&_0x187643['test'](_0x2d1c29['type'])?0x1&_0x2ff98c?0x1:0x2&_0x2ff98c?0x3:0x4&_0x2ff98c?0x2:0x0:_0x2d1c29['which'];

}
},_0x3eac0c['event']['addProp']);
_0x3eac0c['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x4e0f0e,_0x3ec0fa){
_0x3eac0c['event']['special'][_0x4e0f0e]={
'delegateType':_0x3ec0fa,'bindType':_0x3ec0fa,'handle':function(_0x5ac8cc){
var _0x354fca,_0x21a65c=_0x5ac8cc['relatedTarget'],_0x66f07f=_0x5ac8cc['handleObj'];
return _0x21a65c&&(_0x21a65c===this||_0x3eac0c['contains'](this,_0x21a65c))||(_0x5ac8cc['type']=_0x66f07f['origType'],_0x354fca=_0x66f07f['handler']['apply'](this,arguments),_0x5ac8cc['type']=_0x3ec0fa),_0x354fca;

}
};

});
_0x3eac0c['fn']['extend']({
'on':function(_0x1ed0e5,_0x4b2bbe,_0x4e689f,_0x274c5b){
return _0xede139(this,_0x1ed0e5,_0x4b2bbe,_0x4e689f,_0x274c5b);

},'one':function(_0x3d3dd2,_0x3b612d,_0x2f9911,_0x4df54d){
return _0xede139(this,_0x3d3dd2,_0x3b612d,_0x2f9911,_0x4df54d,0x1);

},'off':function(_0x2812be,_0x13198e,_0x5f503b){
var _0x33ed9b,_0x314ffd;
if(_0x2812be&&_0x2812be['preventDefault']&&_0x2812be['handleObj'])return _0x33ed9b=_0x2812be['handleObj'],_0x3eac0c(_0x2812be['delegateTarget'])['off'](_0x33ed9b['namespace']?_0x33ed9b['origType']+'.'+_0x33ed9b['namespace']:_0x33ed9b['origType'],_0x33ed9b['selector'],_0x33ed9b['handler']),this;
if('object'==typeof _0x2812be){
for(_0x314ffd in _0x2812be)this['off'](_0x314ffd,_0x13198e,_0x2812be[_0x314ffd]);
return this;

}return!0x1!==_0x13198e&&'function'!=typeof _0x13198e||(_0x5f503b=_0x13198e,_0x13198e=void 0x0),!0x1===_0x5f503b&&(_0x5f503b=_0x35d724),this['each'](function(){
_0x3eac0c['event']['remove'](this,_0x2812be,_0x5f503b,_0x13198e);

});

}
});
var _0x21ac44=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x52746f=/<script|<style|<link/i,_0x455c1c=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x3dc803=/^true\/(.*)/,_0x31f864=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x3eac0c['extend']({
'htmlPrefilter':function(_0x5ee8f6){
return _0x5ee8f6['replace'](_0x21ac44,'<$1></$2>');

},'clone':function(_0x246aa1,_0x3396de,_0x247bed){
var _0x499328,_0x41b7ab,_0x51ecad,_0x30a5f0,_0x1ef63f=_0x246aa1['cloneNode'](!0x0),_0x2c6eb8=_0x3eac0c['contains'](_0x246aa1['ownerDocument'],_0x246aa1);
if(!_0x3f012c['noCloneChecked']&&!(0x1!==_0x246aa1['nodeType']&&0xb!==_0x246aa1['nodeType']||_0x3eac0c['isXMLDoc'](_0x246aa1))){
_0x30a5f0=_0x14e05c(_0x1ef63f);
_0x51ecad=_0x14e05c(_0x246aa1);
_0x499328=0x0;
for(_0x41b7ab=_0x51ecad['length'];
_0x499328<_0x41b7ab;
_0x499328++){
var _0x10712c=_0x51ecad[_0x499328],_0x5bcbe2=_0x30a5f0[_0x499328],_0x270391=_0x5bcbe2['nodeName']['toLowerCase']();
'input'===_0x270391&&_0x98938c['test'](_0x10712c['type'])?_0x5bcbe2['checked']=_0x10712c['checked']:'input'!==_0x270391&&'textarea'!==_0x270391||(_0x5bcbe2['defaultValue']=_0x10712c['defaultValue']);

}
}if(_0x3396de)if(_0x247bed){
_0x51ecad=_0x51ecad||_0x14e05c(_0x246aa1);
_0x30a5f0=_0x30a5f0||_0x14e05c(_0x1ef63f);
_0x499328=0x0;
for(_0x41b7ab=_0x51ecad['length'];
_0x499328<_0x41b7ab;
_0x499328++)_0x2c1580(_0x51ecad[_0x499328],_0x30a5f0[_0x499328]);

}else _0x2c1580(_0x246aa1,_0x1ef63f);
return _0x30a5f0=_0x14e05c(_0x1ef63f,'script'),0x0<_0x30a5f0['length']&&_0xd41ecd(_0x30a5f0,!_0x2c6eb8&&_0x14e05c(_0x246aa1,'script')),_0x1ef63f;

},'cleanData':function(_0x5e84ff){
for(var _0x2b12bd,_0x493b9b,_0x25d363,_0x3589da=_0x3eac0c['event']['special'],_0x5f3fe1=0x0;
void 0x0!==(_0x493b9b=_0x5e84ff[_0x5f3fe1]);
_0x5f3fe1++)if(_0x4ab95e(_0x493b9b)){
if(_0x2b12bd=_0x493b9b[_0x5bbf12['expando']]){
if(_0x2b12bd['events'])for(_0x25d363 in _0x2b12bd['events'])_0x3589da[_0x25d363]?_0x3eac0c['event']['remove'](_0x493b9b,_0x25d363):_0x3eac0c['removeEvent'](_0x493b9b,_0x25d363,_0x2b12bd['handle']);
_0x493b9b[_0x5bbf12['expando']]=void 0x0;

}_0x493b9b[_0x1f5add['expando']]&&(_0x493b9b[_0x1f5add['expando']]=void 0x0);

}
}
});
_0x3eac0c['fn']['extend']({
'detach':function(_0x4c0bfd){
return _0x10303e(this,_0x4c0bfd,!0x0);

},'remove':function(_0x194893){
return _0x10303e(this,_0x194893);

},'text':function(_0x23dc7f){
return _0x1fda4e(this,function(_0x42278e){
return void 0x0===_0x42278e?_0x3eac0c['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x42278e);

});

},null,_0x23dc7f,arguments['length']);

},'append':function(){
return _0x2b3330(this,arguments,function(_0x25258e){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x280d0e(this,_0x25258e)['appendChild'](_0x25258e);

});

},'prepend':function(){
return _0x2b3330(this,arguments,function(_0x286109){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x5aee73=_0x280d0e(this,_0x286109);
_0x5aee73['insertBefore'](_0x286109,_0x5aee73['firstChild']);

}
});

},'before':function(){
return _0x2b3330(this,arguments,function(_0x5cf4c4){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5cf4c4,this);

});

},'after':function(){
return _0x2b3330(this,arguments,function(_0x175fba){
this['parentNode']&&this['parentNode']['insertBefore'](_0x175fba,this['nextSibling']);

});

},'empty':function(){
for(var _0x54a901,_0x22dc9a=0x0;
null!=(_0x54a901=this[_0x22dc9a]);
_0x22dc9a++)0x1===_0x54a901['nodeType']&&(_0x3eac0c['cleanData'](_0x14e05c(_0x54a901,!0x1)),_0x54a901['textContent']='');
return this;

},'clone':function(_0x4e0d11,_0x440fac){
return _0x4e0d11=null!=_0x4e0d11&&_0x4e0d11,_0x440fac=null==_0x440fac?_0x4e0d11:_0x440fac,this['map'](function(){
return _0x3eac0c['clone'](this,_0x4e0d11,_0x440fac);

});

},'html':function(_0x1f8d74){
return _0x1fda4e(this,function(_0x4fb732){
var _0x5e0c25=this[0x0]||{

},_0x22186e=0x0,_0x1d42f5=this['length'];
if(void 0x0===_0x4fb732&&0x1===_0x5e0c25['nodeType'])return _0x5e0c25['innerHTML'];
if('string'==typeof _0x4fb732&&!_0x52746f['test'](_0x4fb732)&&!_0x2daca3[(_0x5e9d08['exec'](_0x4fb732)||['',''])[0x1]['toLowerCase']()]){
_0x4fb732=_0x3eac0c['htmlPrefilter'](_0x4fb732);
try{
for(;
_0x22186e<_0x1d42f5;
_0x22186e++)_0x5e0c25=this[_0x22186e]||{

},0x1===_0x5e0c25['nodeType']&&(_0x3eac0c['cleanData'](_0x14e05c(_0x5e0c25,!0x1)),_0x5e0c25['innerHTML']=_0x4fb732);
_0x5e0c25=0x0;

}catch(_0x301013){

}
}_0x5e0c25&&this['empty']()['append'](_0x4fb732);

},null,_0x1f8d74,arguments['length']);

},'replaceWith':function(){
var _0x5f008d=[];
return _0x2b3330(this,arguments,function(_0x49e398){
var _0x4e8790=this['parentNode'];
0x0>_0x3eac0c['inArray'](this,_0x5f008d)&&(_0x3eac0c['cleanData'](_0x14e05c(this)),_0x4e8790&&_0x4e8790['replaceChild'](_0x49e398,this));

},_0x5f008d);

}
});
_0x3eac0c['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x461a99,_0x6abbd3){
_0x3eac0c['fn'][_0x461a99]=function(_0x1036fe){
for(var _0x1f59a1=[],_0x3274da=_0x3eac0c(_0x1036fe),_0x5abb3b=_0x3274da['length']-0x1,_0x4a916d=0x0;
_0x4a916d<=_0x5abb3b;
_0x4a916d++)_0x1036fe=_0x4a916d===_0x5abb3b?this:this['clone'](!0x0),_0x3eac0c(_0x3274da[_0x4a916d])[_0x6abbd3](_0x1036fe),_0x16270b['apply'](_0x1f59a1,_0x1036fe['get']());
return this['pushStack'](_0x1f59a1);

};

});
var _0x31e887=/^margin/,_0x228d5d=RegExp('^('+_0x36a8dd+')(?!px)[a-z%]+$','i'),_0x106c37=function(_0x18e0ac){
var _0x4c79a4=_0x18e0ac['ownerDocument']['defaultView'];
return _0x4c79a4&&_0x4c79a4['opener']||(_0x4c79a4=_0x550b1b),_0x4c79a4['getComputedStyle'](_0x18e0ac);

},_0x19d527=function(){
if(_0x444432){
_0x444432['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x444432['innerHTML']='';
_0x3c0940['appendChild'](_0x4e4402);
var _0x2fd65d=_0x550b1b['getComputedStyle'](_0x444432);
_0x7cec1d='1%'!==_0x2fd65d['top'];
_0x1f080f='2px'===_0x2fd65d['marginLeft'];
_0x2e790d='4px'===_0x2fd65d['width'];
_0x444432['style']['marginRight']='50%';
_0x4d53fe='4px'===_0x2fd65d['marginRight'];
_0x3c0940['removeChild'](_0x4e4402);
_0x444432=null;

}
},_0x7cec1d,_0x2e790d,_0x4d53fe,_0x1f080f,_0x4e4402=_0x38f654['createElement']('div'),_0x444432=_0x38f654['createElement']('div');
_0x444432['style']&&(_0x444432['style']['backgroundClip']='content-box',_0x444432['cloneNode'](!0x0)['style']['backgroundClip']='',_0x3f012c['clearCloneStyle']='content-box'===_0x444432['style']['backgroundClip'],_0x4e4402['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x4e4402['appendChild'](_0x444432),_0x3eac0c['extend'](_0x3f012c,{
'pixelPosition':function(){
return _0x19d527(),_0x7cec1d;

},'boxSizingReliable':function(){
return _0x19d527(),_0x2e790d;

},'pixelMarginRight':function(){
return _0x19d527(),_0x4d53fe;

},'reliableMarginLeft':function(){
return _0x19d527(),_0x1f080f;

}
}));
!0x0;
var _0x37f85f=/^(none|table(?!-c[ea]).+)/,_0x4a266=/^--/,_0x189d73={
'position':'absolute','visibility':'hidden','display':'block'
},_0x1d4446={
'letterSpacing':'0','fontWeight':'400'
},_0x1768f4=['Webkit','Moz','ms'],_0x20a095=_0x38f654['createElement']('div')['style'];
_0x3eac0c['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x26aef5,_0x50c2e0){
if(_0x50c2e0){
var _0x106468=_0x53a00d(_0x26aef5,'opacity');
return''===_0x106468?'1':_0x106468;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x41cca0,_0x5cb7f1,_0x3817a2,_0x1f3448){
if(_0x41cca0&&0x3!==_0x41cca0['nodeType']&&0x8!==_0x41cca0['nodeType']&&_0x41cca0['style']){
var _0x407aef,_0x277ddb,_0x1e6267,_0x1f945d=_0x3eac0c['camelCase'](_0x5cb7f1),_0x3c00ca=_0x4a266['test'](_0x5cb7f1),_0x2b7657=_0x41cca0['style'];
return _0x3c00ca||(_0x5cb7f1=_0x5a382f(_0x1f945d)),_0x1e6267=_0x3eac0c['cssHooks'][_0x5cb7f1]||_0x3eac0c['cssHooks'][_0x1f945d],void 0x0===_0x3817a2?_0x1e6267&&'get'in _0x1e6267&&void 0x0!==(_0x407aef=_0x1e6267['get'](_0x41cca0,!0x1,_0x1f3448))?_0x407aef:_0x2b7657[_0x5cb7f1]:(_0x277ddb=typeof _0x3817a2,'string'===_0x277ddb&&(_0x407aef=_0xc81510['exec'](_0x3817a2))&&_0x407aef[0x1]&&(_0x3817a2=_0x1408c3(_0x41cca0,_0x5cb7f1,_0x407aef),_0x277ddb='number'),null!=_0x3817a2&&_0x3817a2===_0x3817a2&&('number'===_0x277ddb&&(_0x3817a2+=_0x407aef&&_0x407aef[0x3]||(_0x3eac0c['cssNumber'][_0x1f945d]?'':'px')),_0x3f012c['clearCloneStyle']||''!==_0x3817a2||0x0!==_0x5cb7f1['indexOf']('background')||(_0x2b7657[_0x5cb7f1]='inherit'),_0x1e6267&&'set'in _0x1e6267&&void 0x0===(_0x3817a2=_0x1e6267['set'](_0x41cca0,_0x3817a2,_0x1f3448))||(_0x3c00ca?_0x2b7657['setProperty'](_0x5cb7f1,_0x3817a2):_0x2b7657[_0x5cb7f1]=_0x3817a2)),void 0x0);

}
},'css':function(_0x4c5016,_0x4bf697,_0x411c5c,_0x46346d){
var _0x578353,_0x4fffdd,_0x4666db,_0x1ab606=_0x3eac0c['camelCase'](_0x4bf697);
return _0x4a266['test'](_0x4bf697)||(_0x4bf697=_0x5a382f(_0x1ab606)),_0x4666db=_0x3eac0c['cssHooks'][_0x4bf697]||_0x3eac0c['cssHooks'][_0x1ab606],_0x4666db&&'get'in _0x4666db&&(_0x578353=_0x4666db['get'](_0x4c5016,!0x0,_0x411c5c)),void 0x0===_0x578353&&(_0x578353=_0x53a00d(_0x4c5016,_0x4bf697,_0x46346d)),'normal'===_0x578353&&_0x4bf697 in _0x1d4446&&(_0x578353=_0x1d4446[_0x4bf697]),''===_0x411c5c||_0x411c5c?(_0x4fffdd=parseFloat(_0x578353),!0x0===_0x411c5c||isFinite(_0x4fffdd)?_0x4fffdd||0x0:_0x578353):_0x578353;

}
});
_0x3eac0c['each'](['height','width'],function(_0x895763,_0x375b11){
_0x3eac0c['cssHooks'][_0x375b11]={
'get':function(_0x32c543,_0x33b1a7,_0x50f3d3){
if(_0x33b1a7)return!_0x37f85f['test'](_0x3eac0c['css'](_0x32c543,'display'))||_0x32c543['getClientRects']()['length']&&_0x32c543['getBoundingClientRect']()['width']?_0x193bd8(_0x32c543,_0x375b11,_0x50f3d3):_0x5dd019(_0x32c543,_0x189d73,function(){
return _0x193bd8(_0x32c543,_0x375b11,_0x50f3d3);

});

},'set':function(_0x32d4e4,_0x402baa,_0x4c96d3){
var _0x2ad0b9,_0x55b96e=_0x4c96d3&&_0x106c37(_0x32d4e4);
_0x4c96d3=_0x4c96d3&&_0x1abc3d(_0x32d4e4,_0x375b11,_0x4c96d3,'border-box'===_0x3eac0c['css'](_0x32d4e4,'boxSizing',!0x1,_0x55b96e),_0x55b96e);
return _0x4c96d3&&(_0x2ad0b9=_0xc81510['exec'](_0x402baa))&&'px'!==(_0x2ad0b9[0x3]||'px')&&(_0x32d4e4['style'][_0x375b11]=_0x402baa,_0x402baa=_0x3eac0c['css'](_0x32d4e4,_0x375b11)),_0x4171d0(_0x32d4e4,_0x402baa,_0x4c96d3);

}
};

});
_0x3eac0c['cssHooks']['marginLeft']=_0x59b457(_0x3f012c['reliableMarginLeft'],function(_0xe86cc2,_0x6452a4){
if(_0x6452a4)return(parseFloat(_0x53a00d(_0xe86cc2,'marginLeft'))||_0xe86cc2['getBoundingClientRect']()['left']-_0x5dd019(_0xe86cc2,{
'marginLeft':0x0
},function(){
return _0xe86cc2['getBoundingClientRect']()['left'];

}))+'px';

});
_0x3eac0c['each']({
'margin':'','padding':'','border':'Width'
},function(_0x264c5b,_0x30cd77){
_0x3eac0c['cssHooks'][_0x264c5b+_0x30cd77]={
'expand':function(_0x5194a7){
var _0x4880df=0x0,_0x784a56={

};
for(_0x5194a7='string'==typeof _0x5194a7?_0x5194a7['split']('\x20'):[_0x5194a7];
0x4>_0x4880df;
_0x4880df++)_0x784a56[_0x264c5b+_0x46949d[_0x4880df]+_0x30cd77]=_0x5194a7[_0x4880df]||_0x5194a7[_0x4880df-0x2]||_0x5194a7[0x0];
return _0x784a56;

}
};
_0x31e887['test'](_0x264c5b)||(_0x3eac0c['cssHooks'][_0x264c5b+_0x30cd77]['set']=_0x4171d0);

});
_0x3eac0c['fn']['extend']({
'css':function(_0x385a90,_0x5f30ca){
return _0x1fda4e(this,function(_0x27e512,_0x3e3096,_0x5ed2a2){
var _0x3c6a5f,_0x4d7cc6={

},_0x5ac1ea=0x0;
if(Array['isArray'](_0x3e3096)){
_0x5ed2a2=_0x106c37(_0x27e512);
for(_0x3c6a5f=_0x3e3096['length'];
_0x5ac1ea<_0x3c6a5f;
_0x5ac1ea++)_0x4d7cc6[_0x3e3096[_0x5ac1ea]]=_0x3eac0c['css'](_0x27e512,_0x3e3096[_0x5ac1ea],!0x1,_0x5ed2a2);
return _0x4d7cc6;

}return void 0x0!==_0x5ed2a2?_0x3eac0c['style'](_0x27e512,_0x3e3096,_0x5ed2a2):_0x3eac0c['css'](_0x27e512,_0x3e3096);

},_0x385a90,_0x5f30ca,0x1<arguments['length']);

}
});
_0x3eac0c['Tween']=_0x234581;
_0x234581['prototype']={
'constructor':_0x234581,'init':function(_0x396ac4,_0x20db87,_0x3c7fb,_0x10165d,_0x1cac6a,_0x35b9e1){
this['elem']=_0x396ac4;
this['prop']=_0x3c7fb;
this['easing']=_0x1cac6a||_0x3eac0c['easing']['_default'];
this['options']=_0x20db87;
this['start']=this['now']=this['cur']();
this['end']=_0x10165d;
this['unit']=_0x35b9e1||(_0x3eac0c['cssNumber'][_0x3c7fb]?'':'px');

},'cur':function(){
var _0xf21ca0=_0x234581['propHooks'][this['prop']];
return _0xf21ca0&&_0xf21ca0['get']?_0xf21ca0['get'](this):_0x234581['propHooks']['_default']['get'](this);

},'run':function(_0x2e0407){
var _0x2f3370,_0x5d3a8c=_0x234581['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x2f3370=_0x3eac0c['easing'][this['easing']](_0x2e0407,this['options']['duration']*_0x2e0407,0x0,0x1,this['options']['duration']):this['pos']=_0x2f3370=_0x2e0407,this['now']=(this['end']-this['start'])*_0x2f3370+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x5d3a8c&&_0x5d3a8c['set']?_0x5d3a8c['set'](this):_0x234581['propHooks']['_default']['set'](this),this;

}
};
_0x234581['prototype']['init']['prototype']=_0x234581['prototype'];
_0x234581['propHooks']={
'_default':{
'get':function(_0x274de6){
var _0x1ea382;
return 0x1!==_0x274de6['elem']['nodeType']||null!=_0x274de6['elem'][_0x274de6['prop']]&&null==_0x274de6['elem']['style'][_0x274de6['prop']]?_0x274de6['elem'][_0x274de6['prop']]:(_0x1ea382=_0x3eac0c['css'](_0x274de6['elem'],_0x274de6['prop'],''),_0x1ea382&&'auto'!==_0x1ea382?_0x1ea382:0x0);

},'set':function(_0x33ba7e){
_0x3eac0c['fx']['step'][_0x33ba7e['prop']]?_0x3eac0c['fx']['step'][_0x33ba7e['prop']](_0x33ba7e):0x1!==_0x33ba7e['elem']['nodeType']||null==_0x33ba7e['elem']['style'][_0x3eac0c['cssProps'][_0x33ba7e['prop']]]&&!_0x3eac0c['cssHooks'][_0x33ba7e['prop']]?_0x33ba7e['elem'][_0x33ba7e['prop']]=_0x33ba7e['now']:_0x3eac0c['style'](_0x33ba7e['elem'],_0x33ba7e['prop'],_0x33ba7e['now']+_0x33ba7e['unit']);

}
}
};
_0x234581['propHooks']['scrollTop']=_0x234581['propHooks']['scrollLeft']={
'set':function(_0x2b7b66){
_0x2b7b66['elem']['nodeType']&&_0x2b7b66['elem']['parentNode']&&(_0x2b7b66['elem'][_0x2b7b66['prop']]=_0x2b7b66['now']);

}
};
_0x3eac0c['easing']={
'linear':function(_0x47c4e1){
return _0x47c4e1;

},'swing':function(_0x48dc11){
return 0.5-Math['cos'](_0x48dc11*Math['PI'])/0x2;

},'_default':'swing'
};
_0x3eac0c['fx']=_0x234581['prototype']['init'];
_0x3eac0c['fx']['step']={

};
var _0x309555,_0x2a65fc,_0x19296d=/^(?:toggle|show|hide)$/,_0x3abf0f=/queueHooks$/;
_0x3eac0c['Animation']=_0x3eac0c['extend'](_0x44d44f,{
'tweeners':{
'*':[function(_0xebc04d,_0x5199a1){
var _0x1cf901=this['createTween'](_0xebc04d,_0x5199a1);
return _0x1408c3(_0x1cf901['elem'],_0xebc04d,_0xc81510['exec'](_0x5199a1),_0x1cf901),_0x1cf901;

}]
},'tweener':function(_0x3723b6,_0x340bf6){
_0x3eac0c['isFunction'](_0x3723b6)?(_0x340bf6=_0x3723b6,_0x3723b6=['*']):_0x3723b6=_0x3723b6['match'](_0x502c52);
for(var _0x1e9751,_0x281546=0x0,_0x82f932=_0x3723b6['length'];
_0x281546<_0x82f932;
_0x281546++)_0x1e9751=_0x3723b6[_0x281546],_0x44d44f['tweeners'][_0x1e9751]=_0x44d44f['tweeners'][_0x1e9751]||[],_0x44d44f['tweeners'][_0x1e9751]['unshift'](_0x340bf6);

},'prefilters':[function(_0x2a05a8,_0x4d7865,_0x59be77){
var _0xddaa92,_0x5242c3,_0x26b0b7,_0x211535,_0x3c5146,_0x238d1,_0x115d24,_0x27c43d,_0x9c17eb='width'in _0x4d7865||'height'in _0x4d7865,_0x9fa3e1=this,_0x25785a={

},_0x236748=_0x2a05a8['style'],_0x3de376=_0x2a05a8['nodeType']&&_0x2a5926(_0x2a05a8),_0x44caf3=_0x5bbf12['get'](_0x2a05a8,'fxshow');
_0x59be77['queue']||(_0x211535=_0x3eac0c['_queueHooks'](_0x2a05a8,'fx'),null==_0x211535['unqueued']&&(_0x211535['unqueued']=0x0,_0x3c5146=_0x211535['empty']['fire'],_0x211535['empty']['fire']=function(){
_0x211535['unqueued']||_0x3c5146();

}),_0x211535['unqueued']++,_0x9fa3e1['always'](function(){
_0x9fa3e1['always'](function(){
_0x211535['unqueued']--;
_0x3eac0c['queue'](_0x2a05a8,'fx')['length']||_0x211535['empty']['fire']();

});

}));
for(_0xddaa92 in _0x4d7865)if(_0x5242c3=_0x4d7865[_0xddaa92],_0x19296d['test'](_0x5242c3)){
if(delete _0x4d7865[_0xddaa92],_0x26b0b7=_0x26b0b7||'toggle'===_0x5242c3,_0x5242c3===(_0x3de376?'hide':'show')){
if('show'!==_0x5242c3||!_0x44caf3||void 0x0===_0x44caf3[_0xddaa92])continue;
_0x3de376=!0x0;

}_0x25785a[_0xddaa92]=_0x44caf3&&_0x44caf3[_0xddaa92]||_0x3eac0c['style'](_0x2a05a8,_0xddaa92);

}if(_0x238d1=!_0x3eac0c['isEmptyObject'](_0x4d7865),_0x238d1||!_0x3eac0c['isEmptyObject'](_0x25785a))for(_0xddaa92 in(_0x9c17eb&&0x1===_0x2a05a8['nodeType']&&(_0x59be77['overflow']=[_0x236748['overflow'],_0x236748['overflowX'],_0x236748['overflowY']],_0x115d24=_0x44caf3&&_0x44caf3['display'],null==_0x115d24&&(_0x115d24=_0x5bbf12['get'](_0x2a05a8,'display')),_0x27c43d=_0x3eac0c['css'](_0x2a05a8,'display'),'none'===_0x27c43d&&(_0x115d24?_0x27c43d=_0x115d24:(_0x19ef77([_0x2a05a8],!0x0),_0x115d24=_0x2a05a8['style']['display']||_0x115d24,_0x27c43d=_0x3eac0c['css'](_0x2a05a8,'display'),_0x19ef77([_0x2a05a8]))),('inline'===_0x27c43d||'inline-block'===_0x27c43d&&null!=_0x115d24)&&'none'===_0x3eac0c['css'](_0x2a05a8,'float')&&(_0x238d1||(_0x9fa3e1['done'](function(){
_0x236748['display']=_0x115d24;

}),null==_0x115d24&&(_0x27c43d=_0x236748['display'],_0x115d24='none'===_0x27c43d?'':_0x27c43d)),_0x236748['display']='inline-block')),_0x59be77['overflow']&&(_0x236748['overflow']='hidden',_0x9fa3e1['always'](function(){
_0x236748['overflow']=_0x59be77['overflow'][0x0];
_0x236748['overflowX']=_0x59be77['overflow'][0x1];
_0x236748['overflowY']=_0x59be77['overflow'][0x2];

})),_0x238d1=!0x1,_0x25785a))_0x238d1||(_0x44caf3?'hidden'in _0x44caf3&&(_0x3de376=_0x44caf3['hidden']):_0x44caf3=_0x5bbf12['access'](_0x2a05a8,'fxshow',{
'display':_0x115d24
}),_0x26b0b7&&(_0x44caf3['hidden']=!_0x3de376),_0x3de376&&_0x19ef77([_0x2a05a8],!0x0),_0x9fa3e1['done'](function(){
_0x3de376||_0x19ef77([_0x2a05a8]);
_0x5bbf12['remove'](_0x2a05a8,'fxshow');
for(_0xddaa92 in _0x25785a)_0x3eac0c['style'](_0x2a05a8,_0xddaa92,_0x25785a[_0xddaa92]);

})),_0x238d1=_0x6e9f44(_0x3de376?_0x44caf3[_0xddaa92]:0x0,_0xddaa92,_0x9fa3e1),_0xddaa92 in _0x44caf3||(_0x44caf3[_0xddaa92]=_0x238d1['start'],_0x3de376&&(_0x238d1['end']=_0x238d1['start'],_0x238d1['start']=0x0));

}],'prefilter':function(_0x7a65b6,_0x26b2c9){
_0x26b2c9?_0x44d44f['prefilters']['unshift'](_0x7a65b6):_0x44d44f['prefilters']['push'](_0x7a65b6);

}
});
_0x3eac0c['speed']=function(_0x9bdfe1,_0x287d93,_0x22bb6d){
var _0x2e6f76=_0x9bdfe1&&'object'==typeof _0x9bdfe1?_0x3eac0c['extend']({

},_0x9bdfe1):{
'complete':_0x22bb6d||!_0x22bb6d&&_0x287d93||_0x3eac0c['isFunction'](_0x9bdfe1)&&_0x9bdfe1,'duration':_0x9bdfe1,'easing':_0x22bb6d&&_0x287d93||_0x287d93&&!_0x3eac0c['isFunction'](_0x287d93)&&_0x287d93
};
return _0x3eac0c['fx']['off']?_0x2e6f76['duration']=0x0:'number'!=typeof _0x2e6f76['duration']&&(_0x2e6f76['duration']in _0x3eac0c['fx']['speeds']?_0x2e6f76['duration']=_0x3eac0c['fx']['speeds'][_0x2e6f76['duration']]:_0x2e6f76['duration']=_0x3eac0c['fx']['speeds']['_default']),null!=_0x2e6f76['queue']&&!0x0!==_0x2e6f76['queue']||(_0x2e6f76['queue']='fx'),_0x2e6f76['old']=_0x2e6f76['complete'],_0x2e6f76['complete']=function(){
_0x3eac0c['isFunction'](_0x2e6f76['old'])&&_0x2e6f76['old']['call'](this);
_0x2e6f76['queue']&&_0x3eac0c['dequeue'](this,_0x2e6f76['queue']);

},_0x2e6f76;

};
_0x3eac0c['fn']['extend']({
'fadeTo':function(_0x5c533a,_0xdbb97d,_0x29b332,_0x13c480){
return this['filter'](_0x2a5926)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0xdbb97d
},_0x5c533a,_0x29b332,_0x13c480);

},'animate':function(_0x5312a4,_0x3b6a3f,_0x277881,_0x4697a7){
var _0x5b729e=_0x3eac0c['isEmptyObject'](_0x5312a4),_0x245796=_0x3eac0c['speed'](_0x3b6a3f,_0x277881,_0x4697a7);
_0x3b6a3f=function(){
var _0x77d245=_0x44d44f(this,_0x3eac0c['extend']({

},_0x5312a4),_0x245796);
(_0x5b729e||_0x5bbf12['get'](this,'finish'))&&_0x77d245['stop'](!0x0);

};
return _0x3b6a3f['finish']=_0x3b6a3f,_0x5b729e||!0x1===_0x245796['queue']?this['each'](_0x3b6a3f):this['queue'](_0x245796['queue'],_0x3b6a3f);

},'stop':function(_0xecfc84,_0x2fe52c,_0x1945ab){
var _0x49c1eb=function(_0x274da5){
var _0x5feb2e=_0x274da5['stop'];
delete _0x274da5['stop'];
_0x5feb2e(_0x1945ab);

};
return'string'!=typeof _0xecfc84&&(_0x1945ab=_0x2fe52c,_0x2fe52c=_0xecfc84,_0xecfc84=void 0x0),_0x2fe52c&&!0x1!==_0xecfc84&&this['queue'](_0xecfc84||'fx',[]),this['each'](function(){
var _0xac7198=!0x0,_0x4c0ca7=null!=_0xecfc84&&_0xecfc84+'queueHooks',_0x3bfddd=_0x3eac0c['timers'],_0x40c863=_0x5bbf12['get'](this);
if(_0x4c0ca7)_0x40c863[_0x4c0ca7]&&_0x40c863[_0x4c0ca7]['stop']&&_0x49c1eb(_0x40c863[_0x4c0ca7]);
else for(_0x4c0ca7 in _0x40c863)_0x40c863[_0x4c0ca7]&&_0x40c863[_0x4c0ca7]['stop']&&_0x3abf0f['test'](_0x4c0ca7)&&_0x49c1eb(_0x40c863[_0x4c0ca7]);
for(_0x4c0ca7=_0x3bfddd['length'];
_0x4c0ca7--;
)_0x3bfddd[_0x4c0ca7]['elem']!==this||null!=_0xecfc84&&_0x3bfddd[_0x4c0ca7]['queue']!==_0xecfc84||(_0x3bfddd[_0x4c0ca7]['anim']['stop'](_0x1945ab),_0xac7198=!0x1,_0x3bfddd['splice'](_0x4c0ca7,0x1));
!_0xac7198&&_0x1945ab||_0x3eac0c['dequeue'](this,_0xecfc84);

});

},'finish':function(_0xb2f238){
return!0x1!==_0xb2f238&&(_0xb2f238=_0xb2f238||'fx'),this['each'](function(){
var _0x24b275,_0x1b4138=_0x5bbf12['get'](this),_0x8e4965=_0x1b4138[_0xb2f238+'queue'];
_0x24b275=_0x1b4138[_0xb2f238+'queueHooks'];
var _0x2116b9=_0x3eac0c['timers'],_0x4d156c=_0x8e4965?_0x8e4965['length']:0x0;
_0x1b4138['finish']=!0x0;
_0x3eac0c['queue'](this,_0xb2f238,[]);
_0x24b275&&_0x24b275['stop']&&_0x24b275['stop']['call'](this,!0x0);
for(_0x24b275=_0x2116b9['length'];
_0x24b275--;
)_0x2116b9[_0x24b275]['elem']===this&&_0x2116b9[_0x24b275]['queue']===_0xb2f238&&(_0x2116b9[_0x24b275]['anim']['stop'](!0x0),_0x2116b9['splice'](_0x24b275,0x1));
for(_0x24b275=0x0;
_0x24b275<_0x4d156c;
_0x24b275++)_0x8e4965[_0x24b275]&&_0x8e4965[_0x24b275]['finish']&&_0x8e4965[_0x24b275]['finish']['call'](this);
delete _0x1b4138['finish'];

});

}
});
_0x3eac0c['each'](['toggle','show','hide'],function(_0xda41b4,_0x25763c){
var _0x22e664=_0x3eac0c['fn'][_0x25763c];
_0x3eac0c['fn'][_0x25763c]=function(_0x3d7c77,_0x5afe0e,_0x4c4845){
return null==_0x3d7c77||'boolean'==typeof _0x3d7c77?_0x22e664['apply'](this,arguments):this['animate'](_0x11c487(_0x25763c,!0x0),_0x3d7c77,_0x5afe0e,_0x4c4845);

};

});
_0x3eac0c['each']({
'slideDown':_0x11c487('show'),'slideUp':_0x11c487('hide'),'slideToggle':_0x11c487('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x48794a,_0x456e7d){
_0x3eac0c['fn'][_0x48794a]=function(_0x575edb,_0x245d89,_0x44c60b){
return this['animate'](_0x456e7d,_0x575edb,_0x245d89,_0x44c60b);

};

});
_0x3eac0c['timers']=[];
_0x3eac0c['fx']['tick']=function(){
var _0x2c40ee,_0x9d5176=0x0,_0x547d8a=_0x3eac0c['timers'];
for(_0x309555=_0x3eac0c['now']();
_0x9d5176<_0x547d8a['length'];
_0x9d5176++)_0x2c40ee=_0x547d8a[_0x9d5176],_0x2c40ee()||_0x547d8a[_0x9d5176]!==_0x2c40ee||_0x547d8a['splice'](_0x9d5176--,0x1);
_0x547d8a['length']||_0x3eac0c['fx']['stop']();
_0x309555=void 0x0;

};
_0x3eac0c['fx']['timer']=function(_0x1b1397){
_0x3eac0c['timers']['push'](_0x1b1397);
_0x3eac0c['fx']['start']();

};
_0x3eac0c['fx']['interval']=0xd;
_0x3eac0c['fx']['start']=function(){
_0x2a65fc||(_0x2a65fc=!0x0,_0x15fa40());

};
_0x3eac0c['fx']['stop']=function(){
_0x2a65fc=null;

};
_0x3eac0c['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x3eac0c['fn']['delay']=function(_0xeeef2,_0x336cba){
return _0xeeef2=_0x3eac0c['fx']?_0x3eac0c['fx']['speeds'][_0xeeef2]||_0xeeef2:_0xeeef2,_0x336cba=_0x336cba||'fx',this['queue'](_0x336cba,function(_0x3c7c69,_0x17f187){
var _0x1d5ad6=_0x550b1b['setTimeout'](_0x3c7c69,_0xeeef2);
_0x17f187['stop']=function(){
_0x550b1b['clearTimeout'](_0x1d5ad6);

};

});

};
var _0x400cf0=_0x38f654['createElement']('input'),_0x2bd42d=_0x38f654['createElement']('select')['appendChild'](_0x38f654['createElement']('option'));
_0x400cf0['type']='checkbox';
_0x3f012c['checkOn']=''!==_0x400cf0['value'];
_0x3f012c['optSelected']=_0x2bd42d['selected'];
_0x400cf0=_0x38f654['createElement']('input');
_0x400cf0['value']='t';
_0x400cf0['type']='radio';
_0x3f012c['radioValue']='t'===_0x400cf0['value'];
var _0x30ecd2,_0x2797f1=_0x3eac0c['expr']['attrHandle'];
_0x3eac0c['fn']['extend']({
'attr':function(_0xa2465a,_0x2c0701){
return _0x1fda4e(this,_0x3eac0c['attr'],_0xa2465a,_0x2c0701,0x1<arguments['length']);

},'removeAttr':function(_0x2db572){
return this['each'](function(){
_0x3eac0c['removeAttr'](this,_0x2db572);

});

}
});
_0x3eac0c['extend']({
'attr':function(_0x2cdb7c,_0x2640d6,_0x25666d){
var _0x578704,_0x1a5da6,_0xbcc88f=_0x2cdb7c['nodeType'];
if(0x3!==_0xbcc88f&&0x8!==_0xbcc88f&&0x2!==_0xbcc88f)return'undefined'==typeof _0x2cdb7c['getAttribute']?_0x3eac0c['prop'](_0x2cdb7c,_0x2640d6,_0x25666d):(0x1===_0xbcc88f&&_0x3eac0c['isXMLDoc'](_0x2cdb7c)||(_0x1a5da6=_0x3eac0c['attrHooks'][_0x2640d6['toLowerCase']()]||(_0x3eac0c['expr']['match']['bool']['test'](_0x2640d6)?_0x30ecd2:void 0x0)),void 0x0!==_0x25666d?null===_0x25666d?void _0x3eac0c['removeAttr'](_0x2cdb7c,_0x2640d6):_0x1a5da6&&'set'in _0x1a5da6&&void 0x0!==(_0x578704=_0x1a5da6['set'](_0x2cdb7c,_0x25666d,_0x2640d6))?_0x578704:(_0x2cdb7c['setAttribute'](_0x2640d6,_0x25666d+''),_0x25666d):_0x1a5da6&&'get'in _0x1a5da6&&null!==(_0x578704=_0x1a5da6['get'](_0x2cdb7c,_0x2640d6))?_0x578704:(_0x578704=_0x3eac0c['find']['attr'](_0x2cdb7c,_0x2640d6),null==_0x578704?void 0x0:_0x578704));

},'attrHooks':{
'type':{
'set':function(_0x19229f,_0x3fb911){
if(!_0x3f012c['radioValue']&&'radio'===_0x3fb911&&_0x4b35a6(_0x19229f,'input')){
var _0x5745b4=_0x19229f['value'];
return _0x19229f['setAttribute']('type',_0x3fb911),_0x5745b4&&(_0x19229f['value']=_0x5745b4),_0x3fb911;

}
}
}
},'removeAttr':function(_0x16b84f,_0x57b4ad){
var _0x3f833e,_0x293c15=0x0,_0x439484=_0x57b4ad&&_0x57b4ad['match'](_0x502c52);
if(_0x439484&&0x1===_0x16b84f['nodeType'])for(;
_0x3f833e=_0x439484[_0x293c15++];
)_0x16b84f['removeAttribute'](_0x3f833e);

}
});
_0x30ecd2={
'set':function(_0x3d8643,_0x898d77,_0x344819){
return!0x1===_0x898d77?_0x3eac0c['removeAttr'](_0x3d8643,_0x344819):_0x3d8643['setAttribute'](_0x344819,_0x344819),_0x344819;

}
};
_0x3eac0c['each'](_0x3eac0c['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x5b5156,_0x59166b){
var _0x140a00=_0x2797f1[_0x59166b]||_0x3eac0c['find']['attr'];
_0x2797f1[_0x59166b]=function(_0x1f780b,_0x7a4b4f,_0x31e30b){
var _0x312aa9,_0x420254,_0x3ef68a=_0x7a4b4f['toLowerCase']();
return _0x31e30b||(_0x420254=_0x2797f1[_0x3ef68a],_0x2797f1[_0x3ef68a]=_0x312aa9,_0x312aa9=null!=_0x140a00(_0x1f780b,_0x7a4b4f,_0x31e30b)?_0x3ef68a:null,_0x2797f1[_0x3ef68a]=_0x420254),_0x312aa9;

};

});
var _0x382a9a=/^(?:input|select|textarea|button)$/i,_0x54f9c9=/^(?:a|area)$/i;
_0x3eac0c['fn']['extend']({
'prop':function(_0x346160,_0xa57835){
return _0x1fda4e(this,_0x3eac0c['prop'],_0x346160,_0xa57835,0x1<arguments['length']);

},'removeProp':function(_0x4fad37){
return this['each'](function(){
delete this[_0x3eac0c['propFix'][_0x4fad37]||_0x4fad37];

});

}
});
_0x3eac0c['extend']({
'prop':function(_0x33ff05,_0x401c2c,_0x5dd50f){
var _0x12041d,_0x15941a,_0x194bd4=_0x33ff05['nodeType'];
if(0x3!==_0x194bd4&&0x8!==_0x194bd4&&0x2!==_0x194bd4)return 0x1===_0x194bd4&&_0x3eac0c['isXMLDoc'](_0x33ff05)||(_0x401c2c=_0x3eac0c['propFix'][_0x401c2c]||_0x401c2c,_0x15941a=_0x3eac0c['propHooks'][_0x401c2c]),void 0x0!==_0x5dd50f?_0x15941a&&'set'in _0x15941a&&void 0x0!==(_0x12041d=_0x15941a['set'](_0x33ff05,_0x5dd50f,_0x401c2c))?_0x12041d:_0x33ff05[_0x401c2c]=_0x5dd50f:_0x15941a&&'get'in _0x15941a&&null!==(_0x12041d=_0x15941a['get'](_0x33ff05,_0x401c2c))?_0x12041d:_0x33ff05[_0x401c2c];

},'propHooks':{
'tabIndex':{
'get':function(_0xb9e192){
var _0x3c870e=_0x3eac0c['find']['attr'](_0xb9e192,'tabindex');
return _0x3c870e?parseInt(_0x3c870e,0xa):_0x382a9a['test'](_0xb9e192['nodeName'])||_0x54f9c9['test'](_0xb9e192['nodeName'])&&_0xb9e192['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x3f012c['optSelected']||(_0x3eac0c['propHooks']['selected']={
'get':function(_0x711ec1){
_0x711ec1=_0x711ec1['parentNode'];
return _0x711ec1&&_0x711ec1['parentNode']&&_0x711ec1['parentNode']['selectedIndex'],null;

},'set':function(_0xaae812){
_0xaae812=_0xaae812['parentNode'];
_0xaae812&&(_0xaae812['selectedIndex'],_0xaae812['parentNode']&&_0xaae812['parentNode']['selectedIndex']);

}
});
_0x3eac0c['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x3eac0c['propFix'][this['toLowerCase']()]=this;

});
_0x3eac0c['fn']['extend']({
'addClass':function(_0x3d6b04){
var _0x202d44,_0x4953b4,_0x3eea2e,_0xe3d3a8,_0x10caa7,_0x12397b,_0x11247f=0x0;
if(_0x3eac0c['isFunction'](_0x3d6b04))return this['each'](function(_0x2b6153){
_0x3eac0c(this)['addClass'](_0x3d6b04['call'](this,_0x2b6153,_0x5bf608(this)));

});
if('string'==typeof _0x3d6b04&&_0x3d6b04)for(_0x202d44=_0x3d6b04['match'](_0x502c52)||[];
_0x4953b4=this[_0x11247f++];
)if(_0xe3d3a8=_0x5bf608(_0x4953b4),_0x3eea2e=0x1===_0x4953b4['nodeType']&&'\x20'+_0x33d7df(_0xe3d3a8)+'\x20'){
for(_0x12397b=0x0;
_0x10caa7=_0x202d44[_0x12397b++];
)0x0>_0x3eea2e['indexOf']('\x20'+_0x10caa7+'\x20')&&(_0x3eea2e+=_0x10caa7+'\x20');
_0x3eea2e=_0x33d7df(_0x3eea2e);
_0xe3d3a8!==_0x3eea2e&&_0x4953b4['setAttribute']('class',_0x3eea2e);

}return this;

},'removeClass':function(_0x2bfab2){
var _0x4c1d7d,_0x1b4d6e,_0x4d3169,_0x5b9a8a,_0x211aba,_0x18244c,_0x1dc6ac=0x0;
if(_0x3eac0c['isFunction'](_0x2bfab2))return this['each'](function(_0x2efa6c){
_0x3eac0c(this)['removeClass'](_0x2bfab2['call'](this,_0x2efa6c,_0x5bf608(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2bfab2&&_0x2bfab2)for(_0x4c1d7d=_0x2bfab2['match'](_0x502c52)||[];
_0x1b4d6e=this[_0x1dc6ac++];
)if(_0x5b9a8a=_0x5bf608(_0x1b4d6e),_0x4d3169=0x1===_0x1b4d6e['nodeType']&&'\x20'+_0x33d7df(_0x5b9a8a)+'\x20'){
for(_0x18244c=0x0;
_0x211aba=_0x4c1d7d[_0x18244c++];
)for(;
-0x1<_0x4d3169['indexOf']('\x20'+_0x211aba+'\x20');
)_0x4d3169=_0x4d3169['replace']('\x20'+_0x211aba+'\x20','\x20');
_0x4d3169=_0x33d7df(_0x4d3169);
_0x5b9a8a!==_0x4d3169&&_0x1b4d6e['setAttribute']('class',_0x4d3169);

}return this;

},'toggleClass':function(_0x4be9ce,_0x414c87){
var _0x490565=typeof _0x4be9ce;
return'boolean'==typeof _0x414c87&&'string'===_0x490565?_0x414c87?this['addClass'](_0x4be9ce):this['removeClass'](_0x4be9ce):_0x3eac0c['isFunction'](_0x4be9ce)?this['each'](function(_0x451af4){
_0x3eac0c(this)['toggleClass'](_0x4be9ce['call'](this,_0x451af4,_0x5bf608(this),_0x414c87),_0x414c87);

}):this['each'](function(){
var _0x10822a,_0x5bd6ab,_0x19780d,_0x11eb92;
if('string'===_0x490565){
_0x5bd6ab=0x0;
_0x19780d=_0x3eac0c(this);
for(_0x11eb92=_0x4be9ce['match'](_0x502c52)||[];
_0x10822a=_0x11eb92[_0x5bd6ab++];
)_0x19780d['hasClass'](_0x10822a)?_0x19780d['removeClass'](_0x10822a):_0x19780d['addClass'](_0x10822a);

}else void 0x0!==_0x4be9ce&&'boolean'!==_0x490565||(_0x10822a=_0x5bf608(this),_0x10822a&&_0x5bbf12['set'](this,'__className__',_0x10822a),this['setAttribute']&&this['setAttribute']('class',_0x10822a||!0x1===_0x4be9ce?'':_0x5bbf12['get'](this,'__className__')||''));

});

},'hasClass':function(_0x336d80){
var _0x14ccec,_0x3ceef8=0x0;
for(_0x336d80='\x20'+_0x336d80+'\x20';
_0x14ccec=this[_0x3ceef8++];
)if(0x1===_0x14ccec['nodeType']&&-0x1<('\x20'+_0x33d7df(_0x5bf608(_0x14ccec))+'\x20')['indexOf'](_0x336d80))return!0x0;
return!0x1;

}
});
var _0x4d3316=/\r/g;
_0x3eac0c['fn']['extend']({
'val':function(_0xab8d52){
var _0x457455,_0x155e0f,_0x1aa384,_0x270d66=this[0x0];
if(arguments['length'])return _0x1aa384=_0x3eac0c['isFunction'](_0xab8d52),this['each'](function(_0x3d4e75){
var _0x5baaaf;
0x1===this['nodeType']&&(_0x5baaaf=_0x1aa384?_0xab8d52['call'](this,_0x3d4e75,_0x3eac0c(this)['val']()):_0xab8d52,null==_0x5baaaf?_0x5baaaf='':'number'==typeof _0x5baaaf?_0x5baaaf+='':Array['isArray'](_0x5baaaf)&&(_0x5baaaf=_0x3eac0c['map'](_0x5baaaf,function(_0x563428){
return null==_0x563428?'':_0x563428+'';

})),_0x457455=_0x3eac0c['valHooks'][this['type']]||_0x3eac0c['valHooks'][this['nodeName']['toLowerCase']()],_0x457455&&'set'in _0x457455&&void 0x0!==_0x457455['set'](this,_0x5baaaf,'value')||(this['value']=_0x5baaaf));

});
if(_0x270d66)return _0x457455=_0x3eac0c['valHooks'][_0x270d66['type']]||_0x3eac0c['valHooks'][_0x270d66['nodeName']['toLowerCase']()],_0x457455&&'get'in _0x457455&&void 0x0!==(_0x155e0f=_0x457455['get'](_0x270d66,'value'))?_0x155e0f:(_0x155e0f=_0x270d66['value'],'string'==typeof _0x155e0f?_0x155e0f['replace'](_0x4d3316,''):null==_0x155e0f?'':_0x155e0f);

}
});
_0x3eac0c['extend']({
'valHooks':{
'option':{
'get':function(_0x1d523c){
var _0x41aaf6=_0x3eac0c['find']['attr'](_0x1d523c,'value');
return null!=_0x41aaf6?_0x41aaf6:_0x33d7df(_0x3eac0c['text'](_0x1d523c));

}
},'select':{
'get':function(_0x55146b){
var _0xb3224b,_0x2e613e,_0x2558c9=_0x55146b['options'],_0x12c0ea=_0x55146b['selectedIndex'],_0x391ff0='select-one'===_0x55146b['type'],_0x2feffa=_0x391ff0?null:[],_0x233774=_0x391ff0?_0x12c0ea+0x1:_0x2558c9['length'];
for(_0x2e613e=0x0>_0x12c0ea?_0x233774:_0x391ff0?_0x12c0ea:0x0;
_0x2e613e<_0x233774;
_0x2e613e++)if(_0xb3224b=_0x2558c9[_0x2e613e],(_0xb3224b['selected']||_0x2e613e===_0x12c0ea)&&!_0xb3224b['disabled']&&(!_0xb3224b['parentNode']['disabled']||!_0x4b35a6(_0xb3224b['parentNode'],'optgroup'))){
if(_0x55146b=_0x3eac0c(_0xb3224b)['val'](),_0x391ff0)return _0x55146b;
_0x2feffa['push'](_0x55146b);

}return _0x2feffa;

},'set':function(_0x158403,_0x43c8e5){
for(var _0x375eed,_0x44f8cc,_0x2a4d00=_0x158403['options'],_0x3f9582=_0x3eac0c['makeArray'](_0x43c8e5),_0x2b1646=_0x2a4d00['length'];
_0x2b1646--;
)_0x44f8cc=_0x2a4d00[_0x2b1646],(_0x44f8cc['selected']=-0x1<_0x3eac0c['inArray'](_0x3eac0c['valHooks']['option']['get'](_0x44f8cc),_0x3f9582))&&(_0x375eed=!0x0);
return _0x375eed||(_0x158403['selectedIndex']=-0x1),_0x3f9582;

}
}
}
});
_0x3eac0c['each'](['radio','checkbox'],function(){
_0x3eac0c['valHooks'][this]={
'set':function(_0x3207f6,_0x5c45e8){
if(Array['isArray'](_0x5c45e8))return _0x3207f6['checked']=-0x1<_0x3eac0c['inArray'](_0x3eac0c(_0x3207f6)['val'](),_0x5c45e8);

}
};
_0x3f012c['checkOn']||(_0x3eac0c['valHooks'][this]['get']=function(_0x360b43){
return null===_0x360b43['getAttribute']('value')?'on':_0x360b43['value'];

});

});
var _0x291d5d=/^(?:focusinfocus|focusoutblur)$/;
_0x3eac0c['extend'](_0x3eac0c['event'],{
'trigger':function(_0x2824ec,_0x2df2cc,_0x502325,_0x25b830){
var _0xa71fc9,_0x150683,_0x14873a,_0x3658d8,_0x267111,_0x5a7d76,_0x1c6f69,_0x374c4d=[_0x502325||_0x38f654],_0x314000=_0x32e709['call'](_0x2824ec,'type')?_0x2824ec['type']:_0x2824ec;
_0xa71fc9=_0x32e709['call'](_0x2824ec,'namespace')?_0x2824ec['namespace']['split']('.'):[];
if(_0x150683=_0x14873a=_0x502325=_0x502325||_0x38f654,0x3!==_0x502325['nodeType']&&0x8!==_0x502325['nodeType']&&!_0x291d5d['test'](_0x314000+_0x3eac0c['event']['triggered'])&&(-0x1<_0x314000['indexOf']('.')&&(_0xa71fc9=_0x314000['split']('.'),_0x314000=_0xa71fc9['shift'](),_0xa71fc9['sort']()),_0x267111=0x0>_0x314000['indexOf'](':')&&'on'+_0x314000,_0x2824ec=_0x2824ec[_0x3eac0c['expando']]?_0x2824ec:new _0x3eac0c['Event'](_0x314000,'object'==typeof _0x2824ec&&_0x2824ec),_0x2824ec['isTrigger']=_0x25b830?0x2:0x3,_0x2824ec['namespace']=_0xa71fc9['join']('.'),_0x2824ec['rnamespace']=_0x2824ec['namespace']?RegExp('(^|\x5c.)'+_0xa71fc9['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x2824ec['result']=void 0x0,_0x2824ec['target']||(_0x2824ec['target']=_0x502325),_0x2df2cc=null==_0x2df2cc?[_0x2824ec]:_0x3eac0c['makeArray'](_0x2df2cc,[_0x2824ec]),_0x1c6f69=_0x3eac0c['event']['special'][_0x314000]||{

},_0x25b830||!_0x1c6f69['trigger']||!0x1!==_0x1c6f69['trigger']['apply'](_0x502325,_0x2df2cc))){
if(!_0x25b830&&!_0x1c6f69['noBubble']&&!_0x3eac0c['isWindow'](_0x502325)){
_0x3658d8=_0x1c6f69['delegateType']||_0x314000;
for(_0x291d5d['test'](_0x3658d8+_0x314000)||(_0x150683=_0x150683['parentNode']);
_0x150683;
_0x150683=_0x150683['parentNode'])_0x374c4d['push'](_0x150683),_0x14873a=_0x150683;
_0x14873a===(_0x502325['ownerDocument']||_0x38f654)&&_0x374c4d['push'](_0x14873a['defaultView']||_0x14873a['parentWindow']||_0x550b1b);

}for(_0xa71fc9=0x0;
(_0x150683=_0x374c4d[_0xa71fc9++])&&!_0x2824ec['isPropagationStopped']();
)_0x2824ec['type']=0x1<_0xa71fc9?_0x3658d8:_0x1c6f69['bindType']||_0x314000,(_0x5a7d76=(_0x5bbf12['get'](_0x150683,'events')||{

})[_0x2824ec['type']]&&_0x5bbf12['get'](_0x150683,'handle'))&&_0x5a7d76['apply'](_0x150683,_0x2df2cc),(_0x5a7d76=_0x267111&&_0x150683[_0x267111])&&_0x5a7d76['apply']&&_0x4ab95e(_0x150683)&&(_0x2824ec['result']=_0x5a7d76['apply'](_0x150683,_0x2df2cc),!0x1===_0x2824ec['result']&&_0x2824ec['preventDefault']());
return _0x2824ec['type']=_0x314000,_0x25b830||_0x2824ec['isDefaultPrevented']()||_0x1c6f69['_default']&&!0x1!==_0x1c6f69['_default']['apply'](_0x374c4d['pop'](),_0x2df2cc)||!_0x4ab95e(_0x502325)||_0x267111&&_0x3eac0c['isFunction'](_0x502325[_0x314000])&&!_0x3eac0c['isWindow'](_0x502325)&&(_0x14873a=_0x502325[_0x267111],_0x14873a&&(_0x502325[_0x267111]=null),_0x3eac0c['event']['triggered']=_0x314000,_0x502325[_0x314000](),_0x3eac0c['event']['triggered']=void 0x0,_0x14873a&&(_0x502325[_0x267111]=_0x14873a)),_0x2824ec['result'];

}
},'simulate':function(_0x7904fb,_0x44e79b,_0x2171e2){
_0x7904fb=_0x3eac0c['extend'](new _0x3eac0c['Event'](),_0x2171e2,{
'type':_0x7904fb,'isSimulated':!0x0
});
_0x3eac0c['event']['trigger'](_0x7904fb,null,_0x44e79b);

}
});
_0x3eac0c['fn']['extend']({
'trigger':function(_0x436b36,_0x191bcd){
return this['each'](function(){
_0x3eac0c['event']['trigger'](_0x436b36,_0x191bcd,this);

});

},'triggerHandler':function(_0x327d8b,_0x2b4dad){
var _0xfd3b82=this[0x0];
if(_0xfd3b82)return _0x3eac0c['event']['trigger'](_0x327d8b,_0x2b4dad,_0xfd3b82,!0x0);

}
});
_0x3eac0c['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x3978a2,_0x4be73d){
_0x3eac0c['fn'][_0x4be73d]=function(_0x1cb1ba,_0x244403){
return 0x0<arguments['length']?this['on'](_0x4be73d,null,_0x1cb1ba,_0x244403):this['trigger'](_0x4be73d);

};

});
_0x3eac0c['fn']['extend']({
'hover':function(_0x54a54b,_0x201df1){
return this['mouseenter'](_0x54a54b)['mouseleave'](_0x201df1||_0x54a54b);

}
});
_0x3f012c['focusin']='onfocusin'in _0x550b1b;
_0x3f012c['focusin']||_0x3eac0c['each']({
'focus':'focusin','blur':'focusout'
},function(_0xe5ea2b,_0xa7d8bd){
var _0x3fb125=function(_0x2a4cb5){
_0x3eac0c['event']['simulate'](_0xa7d8bd,_0x2a4cb5['target'],_0x3eac0c['event']['fix'](_0x2a4cb5));

};
_0x3eac0c['event']['special'][_0xa7d8bd]={
'setup':function(){
var _0x134a6f=this['ownerDocument']||this,_0x507fe5=_0x5bbf12['access'](_0x134a6f,_0xa7d8bd);
_0x507fe5||_0x134a6f['addEventListener'](_0xe5ea2b,_0x3fb125,!0x0);
_0x5bbf12['access'](_0x134a6f,_0xa7d8bd,(_0x507fe5||0x0)+0x1);

},'teardown':function(){
var _0xef4bfe=this['ownerDocument']||this,_0x2727ff=_0x5bbf12['access'](_0xef4bfe,_0xa7d8bd)-0x1;
_0x2727ff?_0x5bbf12['access'](_0xef4bfe,_0xa7d8bd,_0x2727ff):(_0xef4bfe['removeEventListener'](_0xe5ea2b,_0x3fb125,!0x0),_0x5bbf12['remove'](_0xef4bfe,_0xa7d8bd));

}
};

});
var _0x3ae4e3=_0x550b1b['location'],_0x27e5cd=_0x3eac0c['now'](),_0x1b7c4a=/\?/;
_0x3eac0c['parseXML']=function(_0x25c617){
var _0xd1dce2;
if(!_0x25c617||'string'!=typeof _0x25c617)return null;
try{
_0xd1dce2=new _0x550b1b['DOMParser']()['parseFromString'](_0x25c617,'text/xml');

}catch(_0x176134){
_0xd1dce2=void 0x0;

}return _0xd1dce2&&!_0xd1dce2['getElementsByTagName']('parsererror')['length']||_0x3eac0c['error']('Invalid\x20XML:\x20'+_0x25c617),_0xd1dce2;

};
var _0x3f7819=/\[\]$/,_0xb627cf=/\r?\n/g,_0x2ac4d7=/^(?:submit|button|image|reset|file)$/i,_0x5d5062=/^(?:input|select|textarea|keygen)/i;
_0x3eac0c['param']=function(_0x266d3e,_0x44e6e0){
var _0x128ff3,_0x593e91=[],_0xa3c0af=function(_0x54fe4e,_0x5cea36){
var _0x45af90=_0x3eac0c['isFunction'](_0x5cea36)?_0x5cea36():_0x5cea36;
_0x593e91[_0x593e91['length']]=encodeURIComponent(_0x54fe4e)+'='+encodeURIComponent(null==_0x45af90?'':_0x45af90);

};
if(Array['isArray'](_0x266d3e)||_0x266d3e['jquery']&&!_0x3eac0c['isPlainObject'](_0x266d3e))_0x3eac0c['each'](_0x266d3e,function(){
_0xa3c0af(this['name'],this['value']);

});
else for(_0x128ff3 in _0x266d3e)_0x4f2ebd(_0x128ff3,_0x266d3e[_0x128ff3],_0x44e6e0,_0xa3c0af);
return _0x593e91['join']('&');

};
_0x3eac0c['fn']['extend']({
'serialize':function(){
return _0x3eac0c['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x533c8b=_0x3eac0c['prop'](this,'elements');
return _0x533c8b?_0x3eac0c['makeArray'](_0x533c8b):this;

})['filter'](function(){
var _0x504795=this['type'];
return this['name']&&!_0x3eac0c(this)['is'](':disabled')&&_0x5d5062['test'](this['nodeName'])&&!_0x2ac4d7['test'](_0x504795)&&(this['checked']||!_0x98938c['test'](_0x504795));

})['map'](function(_0x4dfeef,_0x4e6261){
var _0x197343=_0x3eac0c(this)['val']();
return null==_0x197343?null:Array['isArray'](_0x197343)?_0x3eac0c['map'](_0x197343,function(_0x2a6441){
return{
'name':_0x4e6261['name'],'value':_0x2a6441['replace'](_0xb627cf,'\x0d\x0a')
};

}):{
'name':_0x4e6261['name'],'value':_0x197343['replace'](_0xb627cf,'\x0d\x0a')
};

})['get']();

}
});
var _0x2a1b9f=/%20/g,_0x417bd4=/#.*$/,_0x35a91d=/([?&])_=[^&]*/,_0x5b54e5=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x1b5e8d=/^(?:GET|HEAD)$/,_0x5f4753=/^\/\//,_0x3d39eb={

},_0x2e0d33={

},_0x4270bb='*/'['concat']('*'),_0x403a7b=_0x38f654['createElement']('a');
_0x403a7b['href']=_0x3ae4e3['href'];
_0x3eac0c['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x3ae4e3['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x3ae4e3['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x4270bb,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x3eac0c['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x4efea6,_0x9b7c2){
return _0x9b7c2?_0x13ac47(_0x13ac47(_0x4efea6,_0x3eac0c['ajaxSettings']),_0x9b7c2):_0x13ac47(_0x3eac0c['ajaxSettings'],_0x4efea6);

},'ajaxPrefilter':_0x383d11(_0x3d39eb),'ajaxTransport':_0x383d11(_0x2e0d33),'ajax':function(_0x74cbd6,_0x16b046){
function _0x4b73e2(_0x30188f,_0xba4b0d,_0x360187,_0x429af2){
var _0x5efa74,_0x52cae8,_0x4dd9ed,_0x51c305,_0x1f176e=_0xba4b0d;
if(!_0x6c9b65){
_0x6c9b65=!0x0;
_0x2d5d4e&&_0x550b1b['clearTimeout'](_0x2d5d4e);
_0x12da7c=void 0x0;
_0x47e21b=_0x429af2||'';
_0x4cef7e['readyState']=0x0<_0x30188f?0x4:0x0;
_0x429af2=0xc8<=_0x30188f&&0x12c>_0x30188f||0x130===_0x30188f;
if(_0x360187){
_0x4dd9ed=_0x26424f;
for(var _0x567f04=_0x4cef7e,_0x39b07c,_0x1d676f,_0x5bdfdf,_0x17fedd,_0x3e57ab=_0x4dd9ed['contents'],_0xc2099=_0x4dd9ed['dataTypes'];
'*'===_0xc2099[0x0];
)_0xc2099['shift'](),void 0x0===_0x39b07c&&(_0x39b07c=_0x4dd9ed['mimeType']||_0x567f04['getResponseHeader']('Content-Type'));
if(_0x39b07c)for(_0x1d676f in _0x3e57ab)if(_0x3e57ab[_0x1d676f]&&_0x3e57ab[_0x1d676f]['test'](_0x39b07c)){
_0xc2099['unshift'](_0x1d676f);
break;

}if(_0xc2099[0x0]in _0x360187)_0x5bdfdf=_0xc2099[0x0];
else{
for(_0x1d676f in _0x360187){
if(!_0xc2099[0x0]||_0x4dd9ed['converters'][_0x1d676f+'\x20'+_0xc2099[0x0]]){
_0x5bdfdf=_0x1d676f;
break;

}_0x17fedd||(_0x17fedd=_0x1d676f);

}_0x5bdfdf=_0x5bdfdf||_0x17fedd;

}_0x4dd9ed=_0x360187=_0x5bdfdf?(_0x5bdfdf!==_0xc2099[0x0]&&_0xc2099['unshift'](_0x5bdfdf),_0x360187[_0x5bdfdf]):void 0x0;

}var _0x597433;
_0x46ff05:{
_0x360187=_0x26424f;
_0x39b07c=_0x4dd9ed;
_0x1d676f=_0x4cef7e;
_0x5bdfdf=_0x429af2;
var _0xb4657b,_0x40a2af,_0x3d6fd0;
_0x4dd9ed={

};
_0x567f04=_0x360187['dataTypes']['slice']();
if(_0x567f04[0x1])for(_0xb4657b in _0x360187['converters'])_0x4dd9ed[_0xb4657b['toLowerCase']()]=_0x360187['converters'][_0xb4657b];
for(_0x17fedd=_0x567f04['shift']();
_0x17fedd;
)if(_0x360187['responseFields'][_0x17fedd]&&(_0x1d676f[_0x360187['responseFields'][_0x17fedd]]=_0x39b07c),!_0x3d6fd0&&_0x5bdfdf&&_0x360187['dataFilter']&&(_0x39b07c=_0x360187['dataFilter'](_0x39b07c,_0x360187['dataType'])),_0x3d6fd0=_0x17fedd,_0x17fedd=_0x567f04['shift']())if('*'===_0x17fedd)_0x17fedd=_0x3d6fd0;
else if('*'!==_0x3d6fd0&&_0x3d6fd0!==_0x17fedd){
if(_0xb4657b=_0x4dd9ed[_0x3d6fd0+'\x20'+_0x17fedd]||_0x4dd9ed['*\x20'+_0x17fedd],!_0xb4657b)for(_0x597433 in _0x4dd9ed)if(_0x40a2af=_0x597433['split']('\x20'),_0x40a2af[0x1]===_0x17fedd&&(_0xb4657b=_0x4dd9ed[_0x3d6fd0+'\x20'+_0x40a2af[0x0]]||_0x4dd9ed['*\x20'+_0x40a2af[0x0]])){
!0x0===_0xb4657b?_0xb4657b=_0x4dd9ed[_0x597433]:!0x0!==_0x4dd9ed[_0x597433]&&(_0x17fedd=_0x40a2af[0x0],_0x567f04['unshift'](_0x40a2af[0x1]));
break;

}if(!0x0!==_0xb4657b)if(_0xb4657b&&_0x360187['throws'])_0x39b07c=_0xb4657b(_0x39b07c);
else try{
_0x39b07c=_0xb4657b(_0x39b07c);

}catch(_0x5bed6c){
_0x597433={
'state':'parsererror','error':_0xb4657b?_0x5bed6c:'No\x20conversion\x20from\x20'+_0x3d6fd0+'\x20to\x20'+_0x17fedd
};
break _0x46ff05;

}
}_0x597433={
'state':'success','data':_0x39b07c
};

}_0x4dd9ed=_0x597433;
_0x429af2?(_0x26424f['ifModified']&&(_0x51c305=_0x4cef7e['getResponseHeader']('Last-Modified'),_0x51c305&&(_0x3eac0c['lastModified'][_0x44d211]=_0x51c305),_0x51c305=_0x4cef7e['getResponseHeader']('etag'),_0x51c305&&(_0x3eac0c['etag'][_0x44d211]=_0x51c305)),0xcc===_0x30188f||'HEAD'===_0x26424f['type']?_0x1f176e='nocontent':0x130===_0x30188f?_0x1f176e='notmodified':(_0x1f176e=_0x4dd9ed['state'],_0x5efa74=_0x4dd9ed['data'],_0x52cae8=_0x4dd9ed['error'],_0x429af2=!_0x52cae8)):(_0x52cae8=_0x1f176e,!_0x30188f&&_0x1f176e||(_0x1f176e='error',0x0>_0x30188f&&(_0x30188f=0x0)));
_0x4cef7e['status']=_0x30188f;
_0x4cef7e['statusText']=(_0xba4b0d||_0x1f176e)+'';
_0x429af2?_0x2ffe77['resolveWith'](_0x5ee716,[_0x5efa74,_0x1f176e,_0x4cef7e]):_0x2ffe77['rejectWith'](_0x5ee716,[_0x4cef7e,_0x1f176e,_0x52cae8]);
_0x4cef7e['statusCode'](_0xc78b6b);
_0xc78b6b=void 0x0;
_0x5a6fe1&&_0x180194['trigger'](_0x429af2?'ajaxSuccess':'ajaxError',[_0x4cef7e,_0x26424f,_0x429af2?_0x5efa74:_0x52cae8]);
_0x346ab3['fireWith'](_0x5ee716,[_0x4cef7e,_0x1f176e]);
_0x5a6fe1&&(_0x180194['trigger']('ajaxComplete',[_0x4cef7e,_0x26424f]),--_0x3eac0c['active']||_0x3eac0c['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x74cbd6&&(_0x16b046=_0x74cbd6,_0x74cbd6=void 0x0);
_0x16b046=_0x16b046||{

};
var _0x12da7c,_0x44d211,_0x47e21b,_0x127eba,_0x2d5d4e,_0x3dfa8d,_0x6c9b65,_0x5a6fe1,_0x257c2a,_0x1e1ae3,_0x26424f=_0x3eac0c['ajaxSetup']({

},_0x16b046),_0x5ee716=_0x26424f['context']||_0x26424f,_0x180194=_0x26424f['context']&&(_0x5ee716['nodeType']||_0x5ee716['jquery'])?_0x3eac0c(_0x5ee716):_0x3eac0c['event'],_0x2ffe77=_0x3eac0c['Deferred'](),_0x346ab3=_0x3eac0c['Callbacks']('once\x20memory'),_0xc78b6b=_0x26424f['statusCode']||{

},_0x4b5b62={

},_0x4f777e={

},_0x49cb50='canceled',_0x4cef7e={
'readyState':0x0,'getResponseHeader':function(_0x464fee){
var _0xe48d1;
if(_0x6c9b65){
if(!_0x127eba)for(_0x127eba={

};
_0xe48d1=_0x5b54e5['exec'](_0x47e21b);
)_0x127eba[_0xe48d1[0x1]['toLowerCase']()]=_0xe48d1[0x2];
_0xe48d1=_0x127eba[_0x464fee['toLowerCase']()];

}return null==_0xe48d1?null:_0xe48d1;

},'getAllResponseHeaders':function(){
return _0x6c9b65?_0x47e21b:null;

},'setRequestHeader':function(_0x2abea4,_0xa37521){
return null==_0x6c9b65&&(_0x2abea4=_0x4f777e[_0x2abea4['toLowerCase']()]=_0x4f777e[_0x2abea4['toLowerCase']()]||_0x2abea4,_0x4b5b62[_0x2abea4]=_0xa37521),this;

},'overrideMimeType':function(_0x4e71b1){
return null==_0x6c9b65&&(_0x26424f['mimeType']=_0x4e71b1),this;

},'statusCode':function(_0x44715d){
var _0xcd3fdb;
if(_0x44715d)if(_0x6c9b65)_0x4cef7e['always'](_0x44715d[_0x4cef7e['status']]);
else for(_0xcd3fdb in _0x44715d)_0xc78b6b[_0xcd3fdb]=[_0xc78b6b[_0xcd3fdb],_0x44715d[_0xcd3fdb]];
return this;

},'abort':function(_0x520a1f){
_0x520a1f=_0x520a1f||_0x49cb50;
return _0x12da7c&&_0x12da7c['abort'](_0x520a1f),_0x4b73e2(0x0,_0x520a1f),this;

}
};
if(_0x2ffe77['promise'](_0x4cef7e),_0x26424f['url']=((_0x74cbd6||_0x26424f['url']||_0x3ae4e3['href'])+'')['replace'](_0x5f4753,_0x3ae4e3['protocol']+'//'),_0x26424f['type']=_0x16b046['method']||_0x16b046['type']||_0x26424f['method']||_0x26424f['type'],_0x26424f['dataTypes']=(_0x26424f['dataType']||'*')['toLowerCase']()['match'](_0x502c52)||[''],null==_0x26424f['crossDomain']){
_0x3dfa8d=_0x38f654['createElement']('a');
try{
_0x3dfa8d['href']=_0x26424f['url'],_0x3dfa8d['href']=_0x3dfa8d['href'],_0x26424f['crossDomain']=_0x403a7b['protocol']+'//'+_0x403a7b['host']!=_0x3dfa8d['protocol']+'//'+_0x3dfa8d['host'];

}catch(_0xd0cdf2){
_0x26424f['crossDomain']=!0x0;

}
}if(_0x26424f['data']&&_0x26424f['processData']&&'string'!=typeof _0x26424f['data']&&(_0x26424f['data']=_0x3eac0c['param'](_0x26424f['data'],_0x26424f['traditional'])),_0x1ebe5d(_0x3d39eb,_0x26424f,_0x16b046,_0x4cef7e),_0x6c9b65)return _0x4cef7e;
(_0x5a6fe1=_0x3eac0c['event']&&_0x26424f['global'])&&0x0===_0x3eac0c['active']++&&_0x3eac0c['event']['trigger']('ajaxStart');
_0x26424f['type']=_0x26424f['type']['toUpperCase']();
_0x26424f['hasContent']=!_0x1b5e8d['test'](_0x26424f['type']);
_0x44d211=_0x26424f['url']['replace'](_0x417bd4,'');
_0x26424f['hasContent']?_0x26424f['data']&&_0x26424f['processData']&&0x0===(_0x26424f['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x26424f['data']=_0x26424f['data']['replace'](_0x2a1b9f,'+')):(_0x1e1ae3=_0x26424f['url']['slice'](_0x44d211['length']),_0x26424f['data']&&(_0x44d211+=(_0x1b7c4a['test'](_0x44d211)?'&':'?')+_0x26424f['data'],delete _0x26424f['data']),!0x1===_0x26424f['cache']&&(_0x44d211=_0x44d211['replace'](_0x35a91d,'$1'),_0x1e1ae3=(_0x1b7c4a['test'](_0x44d211)?'&':'?')+'_='+_0x27e5cd++ +_0x1e1ae3),_0x26424f['url']=_0x44d211+_0x1e1ae3);
_0x26424f['ifModified']&&(_0x3eac0c['lastModified'][_0x44d211]&&_0x4cef7e['setRequestHeader']('If-Modified-Since',_0x3eac0c['lastModified'][_0x44d211]),_0x3eac0c['etag'][_0x44d211]&&_0x4cef7e['setRequestHeader']('If-None-Match',_0x3eac0c['etag'][_0x44d211]));
(_0x26424f['data']&&_0x26424f['hasContent']&&!0x1!==_0x26424f['contentType']||_0x16b046['contentType'])&&_0x4cef7e['setRequestHeader']('Content-Type',_0x26424f['contentType']);
_0x4cef7e['setRequestHeader']('Accept',_0x26424f['dataTypes'][0x0]&&_0x26424f['accepts'][_0x26424f['dataTypes'][0x0]]?_0x26424f['accepts'][_0x26424f['dataTypes'][0x0]]+('*'!==_0x26424f['dataTypes'][0x0]?',\x20'+_0x4270bb+';
\x20q=0.01':''):_0x26424f['accepts']['*']);
for(_0x257c2a in _0x26424f['headers'])_0x4cef7e['setRequestHeader'](_0x257c2a,_0x26424f['headers'][_0x257c2a]);
if(_0x26424f['beforeSend']&&(!0x1===_0x26424f['beforeSend']['call'](_0x5ee716,_0x4cef7e,_0x26424f)||_0x6c9b65))return _0x4cef7e['abort']();
if(_0x49cb50='abort',_0x346ab3['add'](_0x26424f['complete']),_0x4cef7e['done'](_0x26424f['success']),_0x4cef7e['fail'](_0x26424f['error']),_0x12da7c=_0x1ebe5d(_0x2e0d33,_0x26424f,_0x16b046,_0x4cef7e)){
if(_0x4cef7e['readyState']=0x1,_0x5a6fe1&&_0x180194['trigger']('ajaxSend',[_0x4cef7e,_0x26424f]),_0x6c9b65)return _0x4cef7e;
_0x26424f['async']&&0x0<_0x26424f['timeout']&&(_0x2d5d4e=_0x550b1b['setTimeout'](function(){
_0x4cef7e['abort']('timeout');

},_0x26424f['timeout']));
try{
_0x6c9b65=!0x1,_0x12da7c['send'](_0x4b5b62,_0x4b73e2);

}catch(_0x540329){
if(_0x6c9b65)throw _0x540329;
_0x4b73e2(-0x1,_0x540329);

}
}else _0x4b73e2(-0x1,'No\x20Transport');
return _0x4cef7e;

},'getJSON':function(_0x4f62a3,_0x490666,_0x43a8fe){
return _0x3eac0c['get'](_0x4f62a3,_0x490666,_0x43a8fe,'json');

},'getScript':function(_0x494c97,_0x2a2e00){
return _0x3eac0c['get'](_0x494c97,void 0x0,_0x2a2e00,'script');

}
});
_0x3eac0c['each'](['get','post'],function(_0x1d770a,_0x30b117){
_0x3eac0c[_0x30b117]=function(_0x4ceb9a,_0xd18bed,_0xbecf79,_0x2033b4){
return _0x3eac0c['isFunction'](_0xd18bed)&&(_0x2033b4=_0x2033b4||_0xbecf79,_0xbecf79=_0xd18bed,_0xd18bed=void 0x0),_0x3eac0c['ajax'](_0x3eac0c['extend']({
'url':_0x4ceb9a,'type':_0x30b117,'dataType':_0x2033b4,'data':_0xd18bed,'success':_0xbecf79
},_0x3eac0c['isPlainObject'](_0x4ceb9a)&&_0x4ceb9a));

};

});
_0x3eac0c['_evalUrl']=function(_0x52e700){
return _0x3eac0c['ajax']({
'url':_0x52e700,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x3eac0c['fn']['extend']({
'wrapAll':function(_0x8d7ffc){
var _0x5dcf46;
return this[0x0]&&(_0x3eac0c['isFunction'](_0x8d7ffc)&&(_0x8d7ffc=_0x8d7ffc['call'](this[0x0])),_0x5dcf46=_0x3eac0c(_0x8d7ffc,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x5dcf46['insertBefore'](this[0x0]),_0x5dcf46['map'](function(){
for(var _0x48bacf=this;
_0x48bacf['firstElementChild'];
)_0x48bacf=_0x48bacf['firstElementChild'];
return _0x48bacf;

})['append'](this)),this;

},'wrapInner':function(_0x141b81){
return _0x3eac0c['isFunction'](_0x141b81)?this['each'](function(_0x59a6af){
_0x3eac0c(this)['wrapInner'](_0x141b81['call'](this,_0x59a6af));

}):this['each'](function(){
var _0x274f7a=_0x3eac0c(this),_0x36d2b8=_0x274f7a['contents']();
_0x36d2b8['length']?_0x36d2b8['wrapAll'](_0x141b81):_0x274f7a['append'](_0x141b81);

});

},'wrap':function(_0x483d3e){
var _0x2e2b68=_0x3eac0c['isFunction'](_0x483d3e);
return this['each'](function(_0x10d20f){
_0x3eac0c(this)['wrapAll'](_0x2e2b68?_0x483d3e['call'](this,_0x10d20f):_0x483d3e);

});

},'unwrap':function(_0x4f0e56){
return this['parent'](_0x4f0e56)['not']('body')['each'](function(){
_0x3eac0c(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x3eac0c['expr']['pseudos']['hidden']=function(_0x5318a6){
return!_0x3eac0c['expr']['pseudos']['visible'](_0x5318a6);

};
_0x3eac0c['expr']['pseudos']['visible']=function(_0x4da435){
return!(!_0x4da435['offsetWidth']&&!_0x4da435['offsetHeight']&&!_0x4da435['getClientRects']()['length']);

};
_0x3eac0c['ajaxSettings']['xhr']=function(){
try{
return new _0x550b1b['XMLHttpRequest']();

}catch(_0x9baeb5){

}
};
var _0x1f8d2b={
'0':0xc8,1223:0xcc
},_0x49348b=_0x3eac0c['ajaxSettings']['xhr']();
_0x3f012c['cors']=!!_0x49348b&&'withCredentials'in _0x49348b;
_0x3f012c['ajax']=_0x49348b=!!_0x49348b;
_0x3eac0c['ajaxTransport'](function(_0xcd53cb){
var _0x596f62,_0x17ff44;
if(_0x3f012c['cors']||_0x49348b&&!_0xcd53cb['crossDomain'])return{
'send':function(_0x3e6194,_0x1cac9f){
var _0xcb73a3,_0x2c3cda=_0xcd53cb['xhr']();
if(_0x2c3cda['open'](_0xcd53cb['type'],_0xcd53cb['url'],_0xcd53cb['async'],_0xcd53cb['username'],_0xcd53cb['password']),_0xcd53cb['xhrFields'])for(_0xcb73a3 in _0xcd53cb['xhrFields'])_0x2c3cda[_0xcb73a3]=_0xcd53cb['xhrFields'][_0xcb73a3];
_0xcd53cb['mimeType']&&_0x2c3cda['overrideMimeType']&&_0x2c3cda['overrideMimeType'](_0xcd53cb['mimeType']);
_0xcd53cb['crossDomain']||_0x3e6194['X-Requested-With']||(_0x3e6194['X-Requested-With']='XMLHttpRequest');
for(_0xcb73a3 in _0x3e6194)_0x2c3cda['setRequestHeader'](_0xcb73a3,_0x3e6194[_0xcb73a3]);
_0x596f62=function(_0x21c527){
return function(){
_0x596f62&&(_0x596f62=_0x17ff44=_0x2c3cda['onload']=_0x2c3cda['onerror']=_0x2c3cda['onabort']=_0x2c3cda['onreadystatechange']=null,'abort'===_0x21c527?_0x2c3cda['abort']():'error'===_0x21c527?'number'!=typeof _0x2c3cda['status']?_0x1cac9f(0x0,'error'):_0x1cac9f(_0x2c3cda['status'],_0x2c3cda['statusText']):_0x1cac9f(_0x1f8d2b[_0x2c3cda['status']]||_0x2c3cda['status'],_0x2c3cda['statusText'],'text'!==(_0x2c3cda['responseType']||'text')||'string'!=typeof _0x2c3cda['responseText']?{
'binary':_0x2c3cda['response']
}:{
'text':_0x2c3cda['responseText']
},_0x2c3cda['getAllResponseHeaders']()));

};

};
_0x2c3cda['onload']=_0x596f62();
_0x17ff44=_0x2c3cda['onerror']=_0x596f62('error');
void 0x0!==_0x2c3cda['onabort']?_0x2c3cda['onabort']=_0x17ff44:_0x2c3cda['onreadystatechange']=function(){
0x4===_0x2c3cda['readyState']&&_0x550b1b['setTimeout'](function(){
_0x596f62&&_0x17ff44();

});

};
_0x596f62=_0x596f62('abort');
try{
_0x2c3cda['send'](_0xcd53cb['hasContent']&&_0xcd53cb['data']||null);

}catch(_0x420ec2){
if(_0x596f62)throw _0x420ec2;

}
},'abort':function(){
_0x596f62&&_0x596f62();

}
};

});
_0x3eac0c['ajaxPrefilter'](function(_0x56fcba){
_0x56fcba['crossDomain']&&(_0x56fcba['contents']['script']=!0x1);

});
_0x3eac0c['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x3bc835){
return _0x3eac0c['globalEval'](_0x3bc835),_0x3bc835;

}
}
});
_0x3eac0c['ajaxPrefilter']('script',function(_0x418fdd){
void 0x0===_0x418fdd['cache']&&(_0x418fdd['cache']=!0x1);
_0x418fdd['crossDomain']&&(_0x418fdd['type']='GET');

});
_0x3eac0c['ajaxTransport']('script',function(_0x1163cc){
if(_0x1163cc['crossDomain']){
var _0xc52da,_0x58ec54;
return{
'send':function(_0x221ce5,_0x4f1391){
_0xc52da=_0x3eac0c('<script>')['prop']({
'charset':_0x1163cc['scriptCharset'],'src':_0x1163cc['url']
})['on']('load\x20error',_0x58ec54=function(_0x1d6b67){
_0xc52da['remove']();
_0x58ec54=null;
_0x1d6b67&&_0x4f1391('error'===_0x1d6b67['type']?0x194:0xc8,_0x1d6b67['type']);

});
_0x38f654['head']['appendChild'](_0xc52da[0x0]);

},'abort':function(){
_0x58ec54&&_0x58ec54();

}
};

}
});
var _0x5a23e8=[],_0x101f45=/(=)\?(?=&|$)|\?\?/;
_0x3eac0c['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x1c8b93=_0x5a23e8['pop']()||_0x3eac0c['expando']+'_'+_0x27e5cd++;
return this[_0x1c8b93]=!0x0,_0x1c8b93;

}
});
_0x3eac0c['ajaxPrefilter']('json\x20jsonp',function(_0x10705c,_0x3c0925,_0x36dda7){
var _0x309fdd,_0x26da6d,_0x313ad8,_0x51c4af=!0x1!==_0x10705c['jsonp']&&(_0x101f45['test'](_0x10705c['url'])?'url':'string'==typeof _0x10705c['data']&&0x0===(_0x10705c['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x101f45['test'](_0x10705c['data'])&&'data');
if(_0x51c4af||'jsonp'===_0x10705c['dataTypes'][0x0])return _0x309fdd=_0x10705c['jsonpCallback']=_0x3eac0c['isFunction'](_0x10705c['jsonpCallback'])?_0x10705c['jsonpCallback']():_0x10705c['jsonpCallback'],_0x51c4af?_0x10705c[_0x51c4af]=_0x10705c[_0x51c4af]['replace'](_0x101f45,'$1'+_0x309fdd):!0x1!==_0x10705c['jsonp']&&(_0x10705c['url']+=(_0x1b7c4a['test'](_0x10705c['url'])?'&':'?')+_0x10705c['jsonp']+'='+_0x309fdd),_0x10705c['converters']['script\x20json']=function(){
return _0x313ad8||_0x3eac0c['error'](_0x309fdd+'\x20was\x20not\x20called'),_0x313ad8[0x0];

},_0x10705c['dataTypes'][0x0]='json',_0x26da6d=_0x550b1b[_0x309fdd],_0x550b1b[_0x309fdd]=function(){
_0x313ad8=arguments;

},_0x36dda7['always'](function(){
void 0x0===_0x26da6d?_0x3eac0c(_0x550b1b)['removeProp'](_0x309fdd):_0x550b1b[_0x309fdd]=_0x26da6d;
_0x10705c[_0x309fdd]&&(_0x10705c['jsonpCallback']=_0x3c0925['jsonpCallback'],_0x5a23e8['push'](_0x309fdd));
_0x313ad8&&_0x3eac0c['isFunction'](_0x26da6d)&&_0x26da6d(_0x313ad8[0x0]);
_0x313ad8=_0x26da6d=void 0x0;

}),'script';

});
var _0xb6b244=_0x3f012c,_0xf0f019,_0x2ff5ad=_0x38f654['implementation']['createHTMLDocument']('')['body'];
_0xf0f019=(_0x2ff5ad['innerHTML']='<form></form><form></form>',0x2===_0x2ff5ad['childNodes']['length']);
_0xb6b244['createHTMLDocument']=_0xf0f019;
_0x3eac0c['parseHTML']=function(_0x1d3239,_0x2cd8cd,_0x5a475c){
if('string'!=typeof _0x1d3239)return[];
'boolean'==typeof _0x2cd8cd&&(_0x5a475c=_0x2cd8cd,_0x2cd8cd=!0x1);
var _0x3d8b94,_0x27c790,_0x2c420a;
return _0x2cd8cd||(_0x3f012c['createHTMLDocument']?(_0x2cd8cd=_0x38f654['implementation']['createHTMLDocument'](''),_0x3d8b94=_0x2cd8cd['createElement']('base'),_0x3d8b94['href']=_0x38f654['location']['href'],_0x2cd8cd['head']['appendChild'](_0x3d8b94)):_0x2cd8cd=_0x38f654),_0x27c790=_0x250c0d['exec'](_0x1d3239),_0x2c420a=!_0x5a475c&&[],_0x27c790?[_0x2cd8cd['createElement'](_0x27c790[0x1])]:(_0x27c790=_0x5d1fac([_0x1d3239],_0x2cd8cd,_0x2c420a),_0x2c420a&&_0x2c420a['length']&&_0x3eac0c(_0x2c420a)['remove'](),_0x3eac0c['merge']([],_0x27c790['childNodes']));

};
_0x3eac0c['fn']['load']=function(_0x11fdbd,_0xd0cd06,_0x493fa0){
var _0x79861d,_0x1c55ff,_0x2bc266,_0x2ad1e7=this,_0x155c52=_0x11fdbd['indexOf']('\x20');
return-0x1<_0x155c52&&(_0x79861d=_0x33d7df(_0x11fdbd['slice'](_0x155c52)),_0x11fdbd=_0x11fdbd['slice'](0x0,_0x155c52)),_0x3eac0c['isFunction'](_0xd0cd06)?(_0x493fa0=_0xd0cd06,_0xd0cd06=void 0x0):_0xd0cd06&&'object'==typeof _0xd0cd06&&(_0x1c55ff='POST'),0x0<_0x2ad1e7['length']&&_0x3eac0c['ajax']({
'url':_0x11fdbd,'type':_0x1c55ff||'GET','dataType':'html','data':_0xd0cd06
})['done'](function(_0x3b1c05){
_0x2bc266=arguments;
_0x2ad1e7['html'](_0x79861d?_0x3eac0c('<div>')['append'](_0x3eac0c['parseHTML'](_0x3b1c05))['find'](_0x79861d):_0x3b1c05);

})['always'](_0x493fa0&&function(_0x17e2ee,_0x63e1f0){
_0x2ad1e7['each'](function(){
_0x493fa0['apply'](this,_0x2bc266||[_0x17e2ee['responseText'],_0x63e1f0,_0x17e2ee]);

});

}),this;

};
_0x3eac0c['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x5e2cdd,_0x4ec112){
_0x3eac0c['fn'][_0x4ec112]=function(_0x4f6c25){
return this['on'](_0x4ec112,_0x4f6c25);

};

});
_0x3eac0c['expr']['pseudos']['animated']=function(_0x57105d){
return _0x3eac0c['grep'](_0x3eac0c['timers'],function(_0x2ee2f5){
return _0x57105d===_0x2ee2f5['elem'];

})['length'];

};
_0x3eac0c['offset']={
'setOffset':function(_0x2ef4c2,_0xecf10f,_0x1c4131){
var _0x7c9d45,_0x15ca3a,_0x33fa98,_0x484675,_0x58d8ed,_0x27f88a,_0x1cbc48=_0x3eac0c['css'](_0x2ef4c2,'position'),_0x3b2cf1=_0x3eac0c(_0x2ef4c2),_0x5bd740={

};
'static'===_0x1cbc48&&(_0x2ef4c2['style']['position']='relative');
_0x58d8ed=_0x3b2cf1['offset']();
_0x33fa98=_0x3eac0c['css'](_0x2ef4c2,'top');
_0x27f88a=_0x3eac0c['css'](_0x2ef4c2,'left');
('absolute'===_0x1cbc48||'fixed'===_0x1cbc48)&&-0x1<(_0x33fa98+_0x27f88a)['indexOf']('auto')?(_0x7c9d45=_0x3b2cf1['position'](),_0x484675=_0x7c9d45['top'],_0x15ca3a=_0x7c9d45['left']):(_0x484675=parseFloat(_0x33fa98)||0x0,_0x15ca3a=parseFloat(_0x27f88a)||0x0);
_0x3eac0c['isFunction'](_0xecf10f)&&(_0xecf10f=_0xecf10f['call'](_0x2ef4c2,_0x1c4131,_0x3eac0c['extend']({

},_0x58d8ed)));
null!=_0xecf10f['top']&&(_0x5bd740['top']=_0xecf10f['top']-_0x58d8ed['top']+_0x484675);
null!=_0xecf10f['left']&&(_0x5bd740['left']=_0xecf10f['left']-_0x58d8ed['left']+_0x15ca3a);
'using'in _0xecf10f?_0xecf10f['using']['call'](_0x2ef4c2,_0x5bd740):_0x3b2cf1['css'](_0x5bd740);

}
};
_0x3eac0c['fn']['extend']({
'offset':function(_0x52d383){
if(arguments['length'])return void 0x0===_0x52d383?this:this['each'](function(_0x1a1825){
_0x3eac0c['offset']['setOffset'](this,_0x52d383,_0x1a1825);

});
var _0xec7fa6,_0xe0aa32,_0x110803,_0x25d827,_0x5d079d=this[0x0];
if(_0x5d079d)return _0x5d079d['getClientRects']()['length']?(_0x110803=_0x5d079d['getBoundingClientRect'](),_0xec7fa6=_0x5d079d['ownerDocument'],_0xe0aa32=_0xec7fa6['documentElement'],_0x25d827=_0xec7fa6['defaultView'],{
'top':_0x110803['top']+_0x25d827['pageYOffset']-_0xe0aa32['clientTop'],'left':_0x110803['left']+_0x25d827['pageXOffset']-_0xe0aa32['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x5b98f2,_0x4e426f,_0x500f22=this[0x0],_0x49ae76={
'top':0x0,'left':0x0
};
return'fixed'===_0x3eac0c['css'](_0x500f22,'position')?_0x4e426f=_0x500f22['getBoundingClientRect']():(_0x5b98f2=this['offsetParent'](),_0x4e426f=this['offset'](),_0x4b35a6(_0x5b98f2[0x0],'html')||(_0x49ae76=_0x5b98f2['offset']()),_0x49ae76={
'top':_0x49ae76['top']+_0x3eac0c['css'](_0x5b98f2[0x0],'borderTopWidth',!0x0),'left':_0x49ae76['left']+_0x3eac0c['css'](_0x5b98f2[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x4e426f['top']-_0x49ae76['top']-_0x3eac0c['css'](_0x500f22,'marginTop',!0x0),'left':_0x4e426f['left']-_0x49ae76['left']-_0x3eac0c['css'](_0x500f22,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x8127c4=this['offsetParent'];
_0x8127c4&&'static'===_0x3eac0c['css'](_0x8127c4,'position');
)_0x8127c4=_0x8127c4['offsetParent'];
return _0x8127c4||_0x3c0940;

});

}
});
_0x3eac0c['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x24bb03,_0x4743de){
var _0x4282be='pageYOffset'===_0x4743de;
_0x3eac0c['fn'][_0x24bb03]=function(_0x5d9c70){
return _0x1fda4e(this,function(_0x5e61fd,_0x49a2dc,_0x5244df){
var _0x1cf338;
return _0x3eac0c['isWindow'](_0x5e61fd)?_0x1cf338=_0x5e61fd:0x9===_0x5e61fd['nodeType']&&(_0x1cf338=_0x5e61fd['defaultView']),void 0x0===_0x5244df?_0x1cf338?_0x1cf338[_0x4743de]:_0x5e61fd[_0x49a2dc]:void(_0x1cf338?_0x1cf338['scrollTo'](_0x4282be?_0x1cf338['pageXOffset']:_0x5244df,_0x4282be?_0x5244df:_0x1cf338['pageYOffset']):_0x5e61fd[_0x49a2dc]=_0x5244df);

},_0x24bb03,_0x5d9c70,arguments['length']);

};

});
_0x3eac0c['each'](['top','left'],function(_0x4619b5,_0x29170c){
_0x3eac0c['cssHooks'][_0x29170c]=_0x59b457(_0x3f012c['pixelPosition'],function(_0x2784a4,_0x50e8b3){
if(_0x50e8b3)return _0x50e8b3=_0x53a00d(_0x2784a4,_0x29170c),_0x228d5d['test'](_0x50e8b3)?_0x3eac0c(_0x2784a4)['position']()[_0x29170c]+'px':_0x50e8b3;

});

});
_0x3eac0c['each']({
'Height':'height','Width':'width'
},function(_0x473b3d,_0x4088cc){
_0x3eac0c['each']({
'padding':'inner'+_0x473b3d,'content':_0x4088cc,'':'outer'+_0x473b3d
},function(_0x3c10e9,_0x265ab3){
_0x3eac0c['fn'][_0x265ab3]=function(_0x20372c,_0x4819d8){
var _0xdd6e98=arguments['length']&&(_0x3c10e9||'boolean'!=typeof _0x20372c),_0x155523=_0x3c10e9||(!0x0===_0x20372c||!0x0===_0x4819d8?'margin':'border');
return _0x1fda4e(this,function(_0x1bab6b,_0x430eab,_0x5b64c8){
var _0x5b4a07;
return _0x3eac0c['isWindow'](_0x1bab6b)?0x0===_0x265ab3['indexOf']('outer')?_0x1bab6b['inner'+_0x473b3d]:_0x1bab6b['document']['documentElement']['client'+_0x473b3d]:0x9===_0x1bab6b['nodeType']?(_0x5b4a07=_0x1bab6b['documentElement'],Math['max'](_0x1bab6b['body']['scroll'+_0x473b3d],_0x5b4a07['scroll'+_0x473b3d],_0x1bab6b['body']['offset'+_0x473b3d],_0x5b4a07['offset'+_0x473b3d],_0x5b4a07['client'+_0x473b3d])):void 0x0===_0x5b64c8?_0x3eac0c['css'](_0x1bab6b,_0x430eab,_0x155523):_0x3eac0c['style'](_0x1bab6b,_0x430eab,_0x5b64c8,_0x155523);

},_0x4088cc,_0xdd6e98?_0x20372c:void 0x0,_0xdd6e98);

};

});

});
_0x3eac0c['fn']['extend']({
'bind':function(_0x4f2e33,_0x43c3ae,_0x3c67cd){
return this['on'](_0x4f2e33,null,_0x43c3ae,_0x3c67cd);

},'unbind':function(_0x583e4f,_0x39ac6d){
return this['off'](_0x583e4f,null,_0x39ac6d);

},'delegate':function(_0x17ae50,_0x4e061c,_0x588996,_0x516e19){
return this['on'](_0x4e061c,_0x17ae50,_0x588996,_0x516e19);

},'undelegate':function(_0xd5ec83,_0x5b89e7,_0x16dcb0){
return 0x1===arguments['length']?this['off'](_0xd5ec83,'**'):this['off'](_0x5b89e7,_0xd5ec83||'**',_0x16dcb0);

}
});
_0x3eac0c['holdReady']=function(_0x1500a2){
_0x1500a2?_0x3eac0c['readyWait']++:_0x3eac0c['ready'](!0x0);

};
_0x3eac0c['isArray']=Array['isArray'];
_0x3eac0c['parseJSON']=JSON['parse'];
_0x3eac0c['nodeName']=_0x4b35a6;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x3eac0c;

});
var _0x187eb9=_0x550b1b['jQuery'],_0x9649c5=_0x550b1b['$'];
return _0x3eac0c['noConflict']=function(_0x39e32a){
return _0x550b1b['$']===_0x3eac0c&&(_0x550b1b['$']=_0x9649c5),_0x39e32a&&_0x550b1b['jQuery']===_0x3eac0c&&(_0x550b1b['jQuery']=_0x187eb9),_0x3eac0c;

},_0x378033||(_0x550b1b['jQuery']=_0x550b1b['$']=_0x3eac0c),_0x3eac0c;

});
function getInternetExplorerVersion(){
var _0x521b22=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x521b22=parseFloat(RegExp['$1']));
return _0x521b22;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4a2405){
for(var _0xb1d0a7=window['location']['search']['substring'](0x1)['split']('&'),_0x79bc38=0x0;
_0x79bc38<_0xb1d0a7['length'];
_0x79bc38++){
var _0x195130=_0xb1d0a7[_0x79bc38]['split']('=');
if(decodeURIComponent(_0x195130[0x0])==_0x4a2405)return decodeURIComponent(_0x195130[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x15d180,_0x5b3b4f){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x5b3b4f||null;
this['settings']={

};
for(var _0x56d575 in this['defaults'])this['settings'][_0x56d575]=this['defaults'][_0x56d575];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x15d180))for(var _0x51a18d in _0x15d180)this['settings'][_0x51a18d]=_0x15d180[_0x51a18d];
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
var _0x1f1e93=this,_0x166058=this['settings'],_0x19e823={

},_0x54bf63;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x19e823=jukebox['Manager']['features']);
if(!0x0===_0x19e823['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x2a5325=function(_0x25aebb){
_0x1f1e93['__addToManager'](_0x25aebb);

};
this['context']['addEventListener']('canplaythrough',_0x2a5325,!0x0);
window['setTimeout'](function(){
_0x1f1e93['context']['removeEventListener']('canplaythrough',_0x2a5325,!0x0);
_0x2a5325('timeout');

},_0x166058['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x54bf63 in this['HTML5API'])this[_0x54bf63]=this['HTML5API'][_0x54bf63];
0x1<_0x19e823['channels']?!0x0===_0x166058['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x166058['spritemap'][_0x166058['autoplay']]&&this['play'](_0x166058['autoplay']):0x1===_0x19e823['channels']&&void 0x0!==_0x166058['spritemap'][_0x166058['autoplay']]&&(this['backgroundMusic']=_0x166058['spritemap'][_0x166058['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x166058['autoplay']));
0x1==_0x19e823['channels']&&!0x0!==_0x166058['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x1f1e93['isPlaying']&&(_0x1f1e93['pause'](),_0x1f1e93['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x1f1e93['__wasAutoPaused']&&(_0x1f1e93['resume'](),delete _0x1f1e93['_wasAutoPaused']);

}));

}else if(!0x0===_0x19e823['flashaudio']){
for(_0x54bf63 in this['FLASHAPI'])this[_0x54bf63]=this['FLASHAPI'][_0x54bf63];
_0x19e823=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x166058['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x19e823);
!0x0===_0x166058['autoplay']?this['play'](0x0):_0x166058['spritemap'][_0x166058['autoplay']]&&this['play'](_0x166058['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x332808){
var _0x41a9de,_0x4d0789=this['settings']['flashMediaElement'],_0x433930,_0x3703b8={
'flashvars':_0x332808['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x41a9de=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x41a9de);
var _0x12f45d=document['createElement']('object');
_0x12f45d['id']='jukebox-flashstream-'+this['id'];
_0x12f45d['setAttribute']('type','application/x-shockwave-flash');
_0x12f45d['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x12f45d['setAttribute']('width','0');
_0x12f45d['setAttribute']('height','0');
_0x3703b8['movie']=_0x4d0789+'?x='+(Date['now']?Date['now']():+new Date());
_0x3703b8['flashvars']=_0x332808['join']('&amp;
');
for(_0x433930 in _0x3703b8)_0x332808=document['createElement']('param'),_0x332808['setAttribute']('name',_0x433930),_0x332808['setAttribute']('value',_0x3703b8[_0x433930]),_0x12f45d['appendChild'](_0x332808);
_0x41a9de['outerHTML']=_0x12f45d['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x41a9de=document['createElement']('embed');
_0x41a9de['id']='jukebox-flashstream-'+this['id'];
_0x41a9de['setAttribute']('type','application/x-shockwave-flash');
_0x41a9de['setAttribute']('width','100');
_0x41a9de['setAttribute']('height','100');
_0x3703b8['play']=!0x1;
_0x3703b8['loop']=!0x1;
_0x3703b8['src']=_0x4d0789+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x433930 in _0x3703b8)_0x41a9de['setAttribute'](_0x433930,_0x3703b8[_0x433930]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x41a9de);
this['context']=_0x41a9de;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x58444c=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x58444c,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x58444c-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x4ee109,_0x28b3b8){
if(null!==this['isPlaying']&&!0x0!==_0x28b3b8)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x4ee109,this['id']);
else{
var _0xbec038=this['settings']['spritemap'],_0x37e90d;
if(void 0x0!==_0xbec038[_0x4ee109])_0x37e90d=_0xbec038[_0x4ee109]['start'];
else if('number'===typeof _0x4ee109){
_0x37e90d=_0x4ee109;
for(var _0x4b7247 in _0xbec038)if(_0x37e90d>=_0xbec038[_0x4b7247]['start']&&_0x37e90d<=_0xbec038[_0x4b7247]['end']){
_0x4ee109=_0x4b7247;
break;

}
}void 0x0!==_0x37e90d&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0xbec038[_0x4ee109])&&(this['isPlaying']=this['settings']['spritemap'][_0x4ee109],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x37e90d));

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

},'resume':function(_0xeacaf0){
_0xeacaf0='number'===typeof _0xeacaf0?_0xeacaf0:this['__lastPosition'];
if(null!==_0xeacaf0)return this['play'](_0xeacaf0),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x3a62f8){
this['context']['volume']=_0x3a62f8;
return 0.0001>Math['abs'](this['context']['volume']-_0x3a62f8)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x351467){
try{
return this['context']['currentTime']=_0x351467,!0x0;

}catch(_0x114fb3){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x3b9080){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x3b9080),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x41cc4a){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x41cc4a):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x5a3160){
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
for(var _0x30e5a0 in this['defaults'])this['settings'][_0x30e5a0]=this['defaults'][_0x30e5a0];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5a3160))for(var _0x5b7071 in _0x5a3160)this['settings'][_0x5b7071]=_0x5a3160[_0x5b7071];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x101b0a=window['Audio']&&new Audio();
if(_0x101b0a&&_0x101b0a['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x3e5ada=[{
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
}],_0x619a98,_0x17e499,_0x115c67=0x0,_0x23454a=_0x3e5ada['length'];
_0x115c67<_0x23454a;
_0x115c67++)if(_0x17e499=_0x3e5ada[_0x115c67]['e'],_0x3e5ada[_0x115c67]['m']['length']&&'object'===typeof _0x3e5ada[_0x115c67]['m'])for(var _0x3f6bee=0x0,_0x377dfd=_0x3e5ada[_0x115c67]['m']['length'];
_0x3f6bee<_0x377dfd;
_0x3f6bee++)if(_0x619a98=_0x3e5ada[_0x115c67]['m'][_0x3f6bee],''!==_0x101b0a['canPlayType'](_0x619a98)){
this['codecs'][_0x17e499]=_0x619a98;
break;

}else this['codecs'][_0x17e499]||(this['codecs'][_0x17e499]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x101b0a['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x101b0a['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x4c5f71){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x89361f){
return this['__players']&&void 0x0!==this['__players'][_0x89361f]?this['__players'][_0x89361f]:null;

},'__getClone':function(_0x46b091,_0x125792){
for(var _0x3aede2 in this['__clones']){
var _0x261aee=this['__clones'][_0x3aede2];
if(null===_0x261aee['isPlaying']&&_0x261aee['origin']===_0x46b091)return _0x261aee;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x125792)){
_0x3aede2={

};
for(var _0x3800e3 in _0x125792)_0x3aede2[_0x3800e3]=_0x125792[_0x3800e3];
_0x3aede2['autoplay']=!0x1;
_0x3800e3=new jukebox['Player'](_0x3aede2,_0x46b091);
_0x3800e3['isClone']=!0x0;
_0x3800e3['wasReady']=!0x1;
return this['__clones'][_0x3800e3['id']]=_0x3800e3;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x46aad2=this['__queue'][0x0],_0x4cf5f4=this['__getPlayerById'](_0x46aad2['origin']);
if(null!==_0x4cf5f4){
var _0x56de7c=this['__getClone'](_0x46aad2['origin'],_0x4cf5f4['settings']);
null!==_0x56de7c&&(!0x0===this['features']['volume']&&(_0x4cf5f4=this['__players'][_0x46aad2['origin']])&&_0x56de7c['setVolume'](_0x4cf5f4['getVolume']()),this['add'](_0x56de7c),_0x56de7c['play'](_0x46aad2['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x56de7c in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x46aad2=this['__queue'][0x0],_0x4cf5f4=this['__getPlayerById'](_0x46aad2['origin']),null!==_0x4cf5f4&&_0x4cf5f4['play'](_0x46aad2['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x46aad2=this['__players'][_0x56de7c],_0x4cf5f4=_0x46aad2['getCurrentTime']()||0x0,_0x46aad2['isPlaying']&&!0x1===_0x46aad2['wasReady']?_0x46aad2['wasReady']=_0x46aad2['setCurrentTime'](_0x46aad2['isPlaying']['start']):_0x46aad2['isPlaying']&&!0x0===_0x46aad2['wasReady']?_0x4cf5f4>_0x46aad2['isPlaying']['end']&&(!0x0===_0x46aad2['isPlaying']['loop']?_0x46aad2['play'](_0x46aad2['isPlaying']['start'],!0x0):_0x46aad2['stop']()):_0x46aad2['isClone']&&null===_0x46aad2['isPlaying']?this['remove'](_0x46aad2):void 0x0!==_0x46aad2['backgroundMusic']&&null===_0x46aad2['isPlaying']&&_0x4cf5f4>_0x46aad2['backgroundMusic']['end']&&_0x46aad2['backgroundHackForiOS']();

},'getPlayableResource':function(_0x4400af){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x4400af)&&(_0x4400af=[_0x4400af]);
for(var _0x1d5ba5=0x0,_0x4bc7bd=_0x4400af['length'];
_0x1d5ba5<_0x4bc7bd;
_0x1d5ba5++){
var _0xe5e43b=_0x4400af[_0x1d5ba5],_0x5d32c5=_0xe5e43b['match'](/\.([^\.]*)$/)[0x1];
if(_0x5d32c5&&this['codecs'][_0x5d32c5])return _0xe5e43b;

}return null;

},'add':function(_0x282541){
return _0x282541 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x282541['id']]?(this['__playersLength']++,this['__players'][_0x282541['id']]=_0x282541,!0x0):!0x1;

},'remove':function(_0x415d72){
return _0x415d72 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x415d72['id']]?(this['__playersLength']--,delete this['__players'][_0x415d72['id']],!0x0):!0x1;

},'addToQueue':function(_0x5ad047,_0x51387f){
return('string'===typeof _0x5ad047||'number'===typeof _0x5ad047)&&void 0x0!==this['__players'][_0x51387f]?(this['__queue']['push']({
'pointer':_0x5ad047,'origin':_0x51387f
}),!0x0):!0x1;

}
};
(function(){
var _0x389cf6=function(){
this['init']();

};
_0x389cf6['prototype']={
'init':function(){
var _0x4e8217=this||_0xa246ee;
_0x4e8217['_counter']=0x3e8;
_0x4e8217['_html5AudioPool']=[];
_0x4e8217['html5PoolSize']=0xa;
_0x4e8217['_codecs']={

};
_0x4e8217['_howls']=[];
_0x4e8217['_muted']=!0x1;
_0x4e8217['_volume']=0x1;
_0x4e8217['_canPlayEvent']='canplaythrough';
_0x4e8217['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x4e8217['masterGain']=null;
_0x4e8217['noAudio']=!0x1;
_0x4e8217['usingWebAudio']=!0x0;
_0x4e8217['autoSuspend']=!0x1;
_0x4e8217['ctx']=null;
_0x4e8217['autoUnlock']=!0x0;
_0x4e8217['_setup']();
return _0x4e8217;

},'volume':function(_0x1ae07d){
var _0x46ce3e=this||_0xa246ee;
_0x1ae07d=parseFloat(_0x1ae07d);
_0x46ce3e['ctx']||_0x52a3be();
if('undefined'!==typeof _0x1ae07d&&0x0<=_0x1ae07d&&0x1>=_0x1ae07d){
_0x46ce3e['_volume']=_0x1ae07d;
if(_0x46ce3e['_muted'])return _0x46ce3e;
_0x46ce3e['usingWebAudio']&&_0x46ce3e['masterGain']['gain']['setValueAtTime'](_0x1ae07d,_0xa246ee['ctx']['currentTime']);
for(var _0x2e318b=0x0;
_0x2e318b<_0x46ce3e['_howls']['length'];
_0x2e318b++)if(!_0x46ce3e['_howls'][_0x2e318b]['_webAudio'])for(var _0x8ba5fe=_0x46ce3e['_howls'][_0x2e318b]['_getSoundIds'](),_0x5e044b=0x0;
_0x5e044b<_0x8ba5fe['length'];
_0x5e044b++){
var _0x41cf66=_0x46ce3e['_howls'][_0x2e318b]['_soundById'](_0x8ba5fe[_0x5e044b]);
_0x41cf66&&_0x41cf66['_node']&&(_0x41cf66['_node']['volume']=_0x41cf66['_volume']*_0x1ae07d);

}return _0x46ce3e;

}return _0x46ce3e['_volume'];

},'mute':function(_0x2807d8){
var _0x575b93=this||_0xa246ee;
_0x575b93['ctx']||_0x52a3be();
_0x575b93['_muted']=_0x2807d8;
_0x575b93['usingWebAudio']&&_0x575b93['masterGain']['gain']['setValueAtTime'](_0x2807d8?0x0:_0x575b93['_volume'],_0xa246ee['ctx']['currentTime']);
for(var _0x464b72=0x0;
_0x464b72<_0x575b93['_howls']['length'];
_0x464b72++)if(!_0x575b93['_howls'][_0x464b72]['_webAudio'])for(var _0x1e65a=_0x575b93['_howls'][_0x464b72]['_getSoundIds'](),_0x15cf13=0x0;
_0x15cf13<_0x1e65a['length'];
_0x15cf13++){
var _0x11c6c9=_0x575b93['_howls'][_0x464b72]['_soundById'](_0x1e65a[_0x15cf13]);
_0x11c6c9&&_0x11c6c9['_node']&&(_0x11c6c9['_node']['muted']=_0x2807d8?!0x0:_0x11c6c9['_muted']);

}return _0x575b93;

},'stop':function(){
for(var _0x1b1819=this||_0xa246ee,_0x3f329d=0x0;
_0x3f329d<_0x1b1819['_howls']['length'];
_0x3f329d++)_0x1b1819['_howls'][_0x3f329d]['stop']();
return _0x1b1819;

},'unload':function(){
for(var _0x22d3f2=this||_0xa246ee,_0x1d91d2=_0x22d3f2['_howls']['length']-0x1;
0x0<=_0x1d91d2;
_0x1d91d2--)_0x22d3f2['_howls'][_0x1d91d2]['unload']();
_0x22d3f2['usingWebAudio']&&_0x22d3f2['ctx']&&'undefined'!==typeof _0x22d3f2['ctx']['close']&&(_0x22d3f2['ctx']['close'](),_0x22d3f2['ctx']=null,_0x52a3be());
return _0x22d3f2;

},'codecs':function(_0x3a28f6){
return(this||_0xa246ee)['_codecs'][_0x3a28f6['replace'](/^x-/,'')];

},'_setup':function(){
var _0x3ed5ac=this||_0xa246ee;
_0x3ed5ac['state']=_0x3ed5ac['ctx']?_0x3ed5ac['ctx']['state']||'suspended':'suspended';
_0x3ed5ac['_autoSuspend']();
if(!_0x3ed5ac['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x3a149f=new Audio();
'undefined'===typeof _0x3a149f['oncanplaythrough']&&(_0x3ed5ac['_canPlayEvent']='canplay');

}catch(_0x1810d6){
_0x3ed5ac['noAudio']=!0x0;

}else _0x3ed5ac['noAudio']=!0x0;
try{
_0x3a149f=new Audio(),_0x3a149f['muted']&&(_0x3ed5ac['noAudio']=!0x0);

}catch(_0x3a1e18){

}_0x3ed5ac['noAudio']||_0x3ed5ac['_setupCodecs']();
return _0x3ed5ac;

},'_setupCodecs':function(){
var _0x5a0699=this||_0xa246ee,_0x5f24d7=null;
try{
_0x5f24d7='undefined'!==typeof Audio?new Audio():null;

}catch(_0x56e6ce){
return _0x5a0699;

}if(!_0x5f24d7||'function'!==typeof _0x5f24d7['canPlayType'])return _0x5a0699;
var _0x296cd5=_0x5f24d7['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x5728d8=_0x5a0699['_navigator']&&_0x5a0699['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x5728d8=_0x5728d8&&0x21>parseInt(_0x5728d8[0x0]['split']('/')[0x1],0xa);
_0x5a0699['_codecs']={
'mp3':!(_0x5728d8||!_0x296cd5&&!_0x5f24d7['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x296cd5,'opus':!!_0x5f24d7['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x5f24d7['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x5f24d7['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x5f24d7['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x5f24d7['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x5f24d7['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x5f24d7['canPlayType']('audio/x-m4a;
')||_0x5f24d7['canPlayType']('audio/m4a;
')||_0x5f24d7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x5f24d7['canPlayType']('audio/x-m4b;
')||_0x5f24d7['canPlayType']('audio/m4b;
')||_0x5f24d7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x5f24d7['canPlayType']('audio/x-mp4;
')||_0x5f24d7['canPlayType']('audio/mp4;
')||_0x5f24d7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x5f24d7['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x5f24d7['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x5f24d7['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x5f24d7['canPlayType']('audio/x-flac;
')||_0x5f24d7['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x5a0699;

},'_unlockAudio':function(){
var _0x1825bb=this||_0xa246ee;
if(!_0x1825bb['_audioUnlocked']&&_0x1825bb['ctx']){
_0x1825bb['_audioUnlocked']=!0x1;
_0x1825bb['autoUnlock']=!0x1;
!_0x1825bb['_mobileUnloaded']&&0xac44!==_0x1825bb['ctx']['sampleRate']&&(_0x1825bb['_mobileUnloaded']=!0x0,_0x1825bb['unload']());
_0x1825bb['_scratchBuffer']=_0x1825bb['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0xefb5f4=function(){
for(;
_0x1825bb['_html5AudioPool']['length']<_0x1825bb['html5PoolSize'];
)try{
var _0x57ad0a=new Audio();
_0x57ad0a['_unlocked']=!0x0;
_0x1825bb['_releaseHtml5Audio'](_0x57ad0a);

}catch(_0x4abe1e){
_0x1825bb['noAudio']=!0x0;
break;

}for(_0x57ad0a=0x0;
_0x57ad0a<_0x1825bb['_howls']['length'];
_0x57ad0a++)if(!_0x1825bb['_howls'][_0x57ad0a]['_webAudio'])for(var _0xe8344b=_0x1825bb['_howls'][_0x57ad0a]['_getSoundIds'](),_0xe7b58a=0x0;
_0xe7b58a<_0xe8344b['length'];
_0xe7b58a++){
var _0x3e0b35=_0x1825bb['_howls'][_0x57ad0a]['_soundById'](_0xe8344b[_0xe7b58a]);
_0x3e0b35&&_0x3e0b35['_node']&&!_0x3e0b35['_node']['_unlocked']&&(_0x3e0b35['_node']['_unlocked']=!0x0,_0x3e0b35['_node']['load']());

}_0x1825bb['_autoResume']();
var _0x5f7e23=_0x1825bb['ctx']['createBufferSource']();
_0x5f7e23['buffer']=_0x1825bb['_scratchBuffer'];
_0x5f7e23['connect'](_0x1825bb['ctx']['destination']);
'undefined'===typeof _0x5f7e23['start']?_0x5f7e23['noteOn'](0x0):_0x5f7e23['start'](0x0);
'function'===typeof _0x1825bb['ctx']['resume']&&_0x1825bb['ctx']['resume']();
_0x5f7e23['onended']=function(){
_0x5f7e23['disconnect'](0x0);
_0x1825bb['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0xefb5f4,!0x0);
document['removeEventListener']('touchend',_0xefb5f4,!0x0);
document['removeEventListener']('click',_0xefb5f4,!0x0);
for(var _0x12fb0c=0x0;
_0x12fb0c<_0x1825bb['_howls']['length'];
_0x12fb0c++)_0x1825bb['_howls'][_0x12fb0c]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0xefb5f4,!0x0);
document['addEventListener']('touchend',_0xefb5f4,!0x0);
document['addEventListener']('click',_0xefb5f4,!0x0);
return _0x1825bb;

}
},'_obtainHtml5Audio':function(){
var _0x4bbc45=this||_0xa246ee;
if(_0x4bbc45['_html5AudioPool']['length'])return _0x4bbc45['_html5AudioPool']['pop']();
(_0x4bbc45=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x4bbc45 instanceof Promise||'function'===typeof _0x4bbc45['then'])&&_0x4bbc45['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x3f95ee){
var _0x39a644=this||_0xa246ee;
_0x3f95ee['_unlocked']&&_0x39a644['_html5AudioPool']['push'](_0x3f95ee);
return _0x39a644;

},'_autoSuspend':function(){
var _0x33548b=this;
if(_0x33548b['autoSuspend']&&_0x33548b['ctx']&&'undefined'!==typeof _0x33548b['ctx']['suspend']&&_0xa246ee['usingWebAudio']){
for(var _0x1d88d3=0x0;
_0x1d88d3<_0x33548b['_howls']['length'];
_0x1d88d3++)if(_0x33548b['_howls'][_0x1d88d3]['_webAudio'])for(var _0x1e4e07=0x0;
_0x1e4e07<_0x33548b['_howls'][_0x1d88d3]['_sounds']['length'];
_0x1e4e07++)if(!_0x33548b['_howls'][_0x1d88d3]['_sounds'][_0x1e4e07]['_paused'])return _0x33548b;
_0x33548b['_suspendTimer']&&clearTimeout(_0x33548b['_suspendTimer']);
_0x33548b['_suspendTimer']=setTimeout(function(){
if(_0x33548b['autoSuspend']){
_0x33548b['_suspendTimer']=null;
_0x33548b['state']='suspending';
var _0x4883c3=function(){
_0x33548b['state']='suspended';
_0x33548b['_resumeAfterSuspend']&&(delete _0x33548b['_resumeAfterSuspend'],_0x33548b['_autoResume']());

};
_0x33548b['ctx']['suspend']()['then'](_0x4883c3,_0x4883c3);

}
},0x7530);
return _0x33548b;

}
},'_autoResume':function(){
var _0x5ec80d=this;
if(_0x5ec80d['ctx']&&'undefined'!==typeof _0x5ec80d['ctx']['resume']&&_0xa246ee['usingWebAudio'])return'running'===_0x5ec80d['state']&&'interrupted'!==_0x5ec80d['ctx']['state']&&_0x5ec80d['_suspendTimer']?(clearTimeout(_0x5ec80d['_suspendTimer']),_0x5ec80d['_suspendTimer']=null):'suspended'===_0x5ec80d['state']||'running'===_0x5ec80d['state']&&'interrupted'===_0x5ec80d['ctx']['state']?(_0x5ec80d['ctx']['resume']()['then'](function(){
_0x5ec80d['state']='running';
for(var _0x3595f6=0x0;
_0x3595f6<_0x5ec80d['_howls']['length'];
_0x3595f6++)_0x5ec80d['_howls'][_0x3595f6]['_emit']('resume');

}),_0x5ec80d['_suspendTimer']&&(clearTimeout(_0x5ec80d['_suspendTimer']),_0x5ec80d['_suspendTimer']=null)):'suspending'===_0x5ec80d['state']&&(_0x5ec80d['_resumeAfterSuspend']=!0x0),_0x5ec80d;

}
};
var _0xa246ee=new _0x389cf6(),_0x270a37=function(_0x1fce8b){
!_0x1fce8b['src']||0x0===_0x1fce8b['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x1fce8b);

};
_0x270a37['prototype']={
'init':function(_0x13aac4){
var _0x11ae2a=this;
_0xa246ee['ctx']||_0x52a3be();
_0x11ae2a['_autoplay']=_0x13aac4['autoplay']||!0x1;
_0x11ae2a['_format']='string'!==typeof _0x13aac4['format']?_0x13aac4['format']:[_0x13aac4['format']];
_0x11ae2a['_html5']=_0x13aac4['html5']||!0x1;
_0x11ae2a['_muted']=_0x13aac4['mute']||!0x1;
_0x11ae2a['_loop']=_0x13aac4['loop']||!0x1;
_0x11ae2a['_pool']=_0x13aac4['pool']||0x5;
_0x11ae2a['_preload']='boolean'===typeof _0x13aac4['preload']||'metadata'===_0x13aac4['preload']?_0x13aac4['preload']:!0x0;
_0x11ae2a['_rate']=_0x13aac4['rate']||0x1;
_0x11ae2a['_sprite']=_0x13aac4['sprite']||{

};
_0x11ae2a['_src']='string'!==typeof _0x13aac4['src']?_0x13aac4['src']:[_0x13aac4['src']];
_0x11ae2a['_volume']=void 0x0!==_0x13aac4['volume']?_0x13aac4['volume']:0x1;
_0x11ae2a['_xhr']={
'method':_0x13aac4['xhr']&&_0x13aac4['xhr']['method']?_0x13aac4['xhr']['method']:'GET','headers':_0x13aac4['xhr']&&_0x13aac4['xhr']['headers']?_0x13aac4['xhr']['headers']:null,'withCredentials':_0x13aac4['xhr']&&_0x13aac4['xhr']['withCredentials']?_0x13aac4['xhr']['withCredentials']:!0x1
};
_0x11ae2a['_duration']=0x0;
_0x11ae2a['_state']='unloaded';
_0x11ae2a['_sounds']=[];
_0x11ae2a['_endTimers']={

};
_0x11ae2a['_queue']=[];
_0x11ae2a['_playLock']=!0x1;
_0x11ae2a['_onend']=_0x13aac4['onend']?[{
'fn':_0x13aac4['onend']
}]:[];
_0x11ae2a['_onfade']=_0x13aac4['onfade']?[{
'fn':_0x13aac4['onfade']
}]:[];
_0x11ae2a['_onload']=_0x13aac4['onload']?[{
'fn':_0x13aac4['onload']
}]:[];
_0x11ae2a['_onloaderror']=_0x13aac4['onloaderror']?[{
'fn':_0x13aac4['onloaderror']
}]:[];
_0x11ae2a['_onplayerror']=_0x13aac4['onplayerror']?[{
'fn':_0x13aac4['onplayerror']
}]:[];
_0x11ae2a['_onpause']=_0x13aac4['onpause']?[{
'fn':_0x13aac4['onpause']
}]:[];
_0x11ae2a['_onplay']=_0x13aac4['onplay']?[{
'fn':_0x13aac4['onplay']
}]:[];
_0x11ae2a['_onstop']=_0x13aac4['onstop']?[{
'fn':_0x13aac4['onstop']
}]:[];
_0x11ae2a['_onmute']=_0x13aac4['onmute']?[{
'fn':_0x13aac4['onmute']
}]:[];
_0x11ae2a['_onvolume']=_0x13aac4['onvolume']?[{
'fn':_0x13aac4['onvolume']
}]:[];
_0x11ae2a['_onrate']=_0x13aac4['onrate']?[{
'fn':_0x13aac4['onrate']
}]:[];
_0x11ae2a['_onseek']=_0x13aac4['onseek']?[{
'fn':_0x13aac4['onseek']
}]:[];
_0x11ae2a['_onunlock']=_0x13aac4['onunlock']?[{
'fn':_0x13aac4['onunlock']
}]:[];
_0x11ae2a['_onresume']=[];
_0x11ae2a['_webAudio']=_0xa246ee['usingWebAudio']&&!_0x11ae2a['_html5'];
'undefined'!==typeof _0xa246ee['ctx']&&_0xa246ee['ctx']&&_0xa246ee['autoUnlock']&&_0xa246ee['_unlockAudio']();
_0xa246ee['_howls']['push'](_0x11ae2a);
_0x11ae2a['_autoplay']&&_0x11ae2a['_queue']['push']({
'event':'play','action':function(){
_0x11ae2a['play']();

}
});
_0x11ae2a['_preload']&&'none'!==_0x11ae2a['_preload']&&_0x11ae2a['load']();
return _0x11ae2a;

},'load':function(){
var _0x5b99a1=null;
if(_0xa246ee['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x5ef7fb=0x0;
_0x5ef7fb<this['_src']['length'];
_0x5ef7fb++){
var _0x510c99,_0x6a951d;
if(this['_format']&&this['_format'][_0x5ef7fb])_0x510c99=this['_format'][_0x5ef7fb];
else{
_0x6a951d=this['_src'][_0x5ef7fb];
if('string'!==typeof _0x6a951d){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x510c99=/^data:audio\/([^;
,]+);
/i['exec'](_0x6a951d))||(_0x510c99=/\.([^.]+)$/['exec'](_0x6a951d['split']('?',0x1)[0x0]));
_0x510c99&&(_0x510c99=_0x510c99[0x1]['toLowerCase']());

}_0x510c99||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x510c99&&_0xa246ee['codecs'](_0x510c99)){
_0x5b99a1=this['_src'][_0x5ef7fb];
break;

}
}if(_0x5b99a1){
this['_src']=_0x5b99a1;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x5b99a1['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x4b036b(this);
if(this['_webAudio']){
var _0x3f17c4=this,_0x28dc30=_0x3f17c4['_src'];
if(_0x1dc047[_0x28dc30])_0x3f17c4['_duration']=_0x1dc047[_0x28dc30]['duration'],_0x2ad4c2(_0x3f17c4);
else if(/^data:[^;
]+;
base64,/['test'](_0x28dc30)){
_0x5b99a1=atob(_0x28dc30['split'](',')[0x1]);
_0x5ef7fb=new Uint8Array(_0x5b99a1['length']);
for(_0x510c99=0x0;
_0x510c99<_0x5b99a1['length'];
++_0x510c99)_0x5ef7fb[_0x510c99]=_0x5b99a1['charCodeAt'](_0x510c99);
_0x1b094c(_0x5ef7fb['buffer'],_0x3f17c4);

}else{
var _0xea4b5f=new XMLHttpRequest();
_0xea4b5f['open'](_0x3f17c4['_xhr']['method'],_0x28dc30,!0x0);
_0xea4b5f['withCredentials']=_0x3f17c4['_xhr']['withCredentials'];
_0xea4b5f['responseType']='arraybuffer';
_0x3f17c4['_xhr']['headers']&&Object['keys'](_0x3f17c4['_xhr']['headers'])['forEach'](function(_0x41363b){
_0xea4b5f['setRequestHeader'](_0x41363b,_0x3f17c4['_xhr']['headers'][_0x41363b]);

});
_0xea4b5f['onload']=function(){
var _0x7d01fa=(_0xea4b5f['status']+'')[0x0];
'0'!==_0x7d01fa&&'2'!==_0x7d01fa&&'3'!==_0x7d01fa?_0x3f17c4['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0xea4b5f['status']+'.'):_0x1b094c(_0xea4b5f['response'],_0x3f17c4);

};
_0xea4b5f['onerror']=function(){
_0x3f17c4['_webAudio']&&(_0x3f17c4['_html5']=!0x0,_0x3f17c4['_webAudio']=!0x1,_0x3f17c4['_sounds']=[],delete _0x1dc047[_0x28dc30],_0x3f17c4['load']());

};
try{
_0xea4b5f['send']();

}catch(_0x7a34d8){
_0xea4b5f['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x518fa9,_0x5c88dd){
var _0xbbd155=this,_0x5baae1=null;
if('number'===typeof _0x518fa9)_0x5baae1=_0x518fa9,_0x518fa9=null;
else{
if('string'===typeof _0x518fa9&&'loaded'===_0xbbd155['_state']&&!_0xbbd155['_sprite'][_0x518fa9])return null;
if('undefined'===typeof _0x518fa9&&(_0x518fa9='__default',!_0xbbd155['_playLock'])){
for(var _0x496842=0x0,_0x6122c0=0x0;
_0x6122c0<_0xbbd155['_sounds']['length'];
_0x6122c0++)_0xbbd155['_sounds'][_0x6122c0]['_paused']&&!_0xbbd155['_sounds'][_0x6122c0]['_ended']&&(_0x496842++,_0x5baae1=_0xbbd155['_sounds'][_0x6122c0]['_id']);
0x1===_0x496842?_0x518fa9=null:_0x5baae1=null;

}
}var _0xc39739=_0x5baae1?_0xbbd155['_soundById'](_0x5baae1):_0xbbd155['_inactiveSound']();
if(!_0xc39739)return null;
_0x5baae1&&!_0x518fa9&&(_0x518fa9=_0xc39739['_sprite']||'__default');
if('loaded'!==_0xbbd155['_state']){
_0xc39739['_sprite']=_0x518fa9;
_0xc39739['_ended']=!0x1;
var _0x95608=_0xc39739['_id'];
_0xbbd155['_queue']['push']({
'event':'play','action':function(){
_0xbbd155['play'](_0x95608);

}
});
return _0x95608;

}if(_0x5baae1&&!_0xc39739['_paused'])return _0x5c88dd||_0xbbd155['_loadQueue']('play'),_0xc39739['_id'];
_0xbbd155['_webAudio']&&_0xa246ee['_autoResume']();
var _0x4ee5a7=Math['max'](0x0,0x0<_0xc39739['_seek']?_0xc39739['_seek']:_0xbbd155['_sprite'][_0x518fa9][0x0]/0x3e8),_0x41a060=Math['max'](0x0,(_0xbbd155['_sprite'][_0x518fa9][0x0]+_0xbbd155['_sprite'][_0x518fa9][0x1])/0x3e8-_0x4ee5a7),_0x401f06=0x3e8*_0x41a060/Math['abs'](_0xc39739['_rate']),_0x58fc36=_0xbbd155['_sprite'][_0x518fa9][0x0]/0x3e8,_0x3137b2=(_0xbbd155['_sprite'][_0x518fa9][0x0]+_0xbbd155['_sprite'][_0x518fa9][0x1])/0x3e8;
_0xc39739['_sprite']=_0x518fa9;
_0xc39739['_ended']=!0x1;
var _0x420cc4=function(){
_0xc39739['_paused']=!0x1;
_0xc39739['_seek']=_0x4ee5a7;
_0xc39739['_start']=_0x58fc36;
_0xc39739['_stop']=_0x3137b2;
_0xc39739['_loop']=!(!_0xc39739['_loop']&&!_0xbbd155['_sprite'][_0x518fa9][0x2]);

};
if(_0x4ee5a7>=_0x3137b2)_0xbbd155['_ended'](_0xc39739);
else{
var _0x4a5e81=_0xc39739['_node'];
if(_0xbbd155['_webAudio'])_0x5baae1=function(){
_0xbbd155['_playLock']=!0x1;
_0x420cc4();
_0xbbd155['_refreshBuffer'](_0xc39739);
_0x4a5e81['gain']['setValueAtTime'](_0xc39739['_muted']||_0xbbd155['_muted']?0x0:_0xc39739['_volume'],_0xa246ee['ctx']['currentTime']);
_0xc39739['_playStart']=_0xa246ee['ctx']['currentTime'];
'undefined'===typeof _0x4a5e81['bufferSource']['start']?_0xc39739['_loop']?_0x4a5e81['bufferSource']['noteGrainOn'](0x0,_0x4ee5a7,0x15180):_0x4a5e81['bufferSource']['noteGrainOn'](0x0,_0x4ee5a7,_0x41a060):_0xc39739['_loop']?_0x4a5e81['bufferSource']['start'](0x0,_0x4ee5a7,0x15180):_0x4a5e81['bufferSource']['start'](0x0,_0x4ee5a7,_0x41a060);
Infinity!==_0x401f06&&(_0xbbd155['_endTimers'][_0xc39739['_id']]=setTimeout(_0xbbd155['_ended']['bind'](_0xbbd155,_0xc39739),_0x401f06));
_0x5c88dd||setTimeout(function(){
_0xbbd155['_emit']('play',_0xc39739['_id']);
_0xbbd155['_loadQueue']();

},0x0);

},'running'===_0xa246ee['state']&&'interrupted'!==_0xa246ee['ctx']['state']?_0x5baae1():(_0xbbd155['_playLock']=!0x0,_0xbbd155['once']('resume',_0x5baae1),_0xbbd155['_clearTimer'](_0xc39739['_id']));
else{
var _0x4129c5=function(){
_0x4a5e81['currentTime']=_0x4ee5a7;
_0x4a5e81['muted']=_0xc39739['_muted']||_0xbbd155['_muted']||_0xa246ee['_muted']||_0x4a5e81['muted'];
_0x4a5e81['volume']=_0xc39739['_volume']*_0xa246ee['volume']();
_0x4a5e81['playbackRate']=_0xc39739['_rate'];
try{
var _0x2e2a1d=_0x4a5e81['play']();
_0x2e2a1d&&'undefined'!==typeof Promise&&(_0x2e2a1d instanceof Promise||'function'===typeof _0x2e2a1d['then'])?(_0xbbd155['_playLock']=!0x0,_0x420cc4(),_0x2e2a1d['then'](function(){
_0xbbd155['_playLock']=!0x1;
_0x4a5e81['_unlocked']=!0x0;
_0x5c88dd||(_0xbbd155['_emit']('play',_0xc39739['_id']),_0xbbd155['_loadQueue']());

})['catch'](function(){
_0xbbd155['_playLock']=!0x1;
_0xbbd155['_emit']('playerror',_0xc39739['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0xc39739['_ended']=!0x0;
_0xc39739['_paused']=!0x0;

})):_0x5c88dd||(_0xbbd155['_playLock']=!0x1,_0x420cc4(),_0xbbd155['_emit']('play',_0xc39739['_id']),_0xbbd155['_loadQueue']());
_0x4a5e81['playbackRate']=_0xc39739['_rate'];
_0x4a5e81['paused']?_0xbbd155['_emit']('playerror',_0xc39739['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x518fa9||_0xc39739['_loop']?_0xbbd155['_endTimers'][_0xc39739['_id']]=setTimeout(_0xbbd155['_ended']['bind'](_0xbbd155,_0xc39739),_0x401f06):(_0xbbd155['_endTimers'][_0xc39739['_id']]=function(){
_0xbbd155['_ended'](_0xc39739);
_0x4a5e81['removeEventListener']('ended',_0xbbd155['_endTimers'][_0xc39739['_id']],!0x1);

},_0x4a5e81['addEventListener']('ended',_0xbbd155['_endTimers'][_0xc39739['_id']],!0x1));

}catch(_0x28a614){
_0xbbd155['_emit']('playerror',_0xc39739['_id'],_0x28a614);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4a5e81['src']&&(_0x4a5e81['src']=_0xbbd155['_src'],_0x4a5e81['load']());
_0x5baae1=window&&window['ejecta']||!_0x4a5e81['readyState']&&_0xa246ee['_navigator']['isCocoonJS'];
if(0x3<=_0x4a5e81['readyState']||_0x5baae1)_0x4129c5();
else{
_0xbbd155['_playLock']=!0x0;
var _0x48c5ac=function(){
_0x4129c5();
_0x4a5e81['removeEventListener'](_0xa246ee['_canPlayEvent'],_0x48c5ac,!0x1);

};
_0x4a5e81['addEventListener'](_0xa246ee['_canPlayEvent'],_0x48c5ac,!0x1);
_0xbbd155['_clearTimer'](_0xc39739['_id']);

}
}return _0xc39739['_id'];

}
},'pause':function(_0x3f3381,_0x301a69){
var _0x28df6e=this;
if('loaded'!==_0x28df6e['_state']||_0x28df6e['_playLock'])return _0x28df6e['_queue']['push']({
'event':'pause','action':function(){
_0x28df6e['pause'](_0x3f3381);

}
}),_0x28df6e;
for(var _0x198dd7=_0x28df6e['_getSoundIds'](_0x3f3381),_0x48e827=0x0;
_0x48e827<_0x198dd7['length'];
_0x48e827++){
_0x28df6e['_clearTimer'](_0x198dd7[_0x48e827]);
var _0x351dbe=_0x28df6e['_soundById'](_0x198dd7[_0x48e827]);
if(_0x351dbe&&!_0x351dbe['_paused']&&(_0x351dbe['_seek']=_0x28df6e['seek'](_0x198dd7[_0x48e827]),_0x351dbe['_rateSeek']=0x0,_0x351dbe['_paused']=!0x0,_0x28df6e['_stopFade'](_0x198dd7[_0x48e827]),_0x351dbe['_node']))if(_0x28df6e['_webAudio']){
if(!_0x351dbe['_node']['bufferSource'])continue;
'undefined'===typeof _0x351dbe['_node']['bufferSource']['stop']?_0x351dbe['_node']['bufferSource']['noteOff'](0x0):_0x351dbe['_node']['bufferSource']['stop'](0x0);
_0x28df6e['_cleanBuffer'](_0x351dbe['_node']);

}else(!isNaN(_0x351dbe['_node']['duration'])||Infinity===_0x351dbe['_node']['duration'])&&_0x351dbe['_node']['pause']();
_0x301a69||_0x28df6e['_emit']('pause',_0x351dbe?_0x351dbe['_id']:null);

}return _0x28df6e;

},'stop':function(_0x52b1ec,_0x3c800a){
var _0x584d48=this;
if('loaded'!==_0x584d48['_state']||_0x584d48['_playLock'])return _0x584d48['_queue']['push']({
'event':'stop','action':function(){
_0x584d48['stop'](_0x52b1ec);

}
}),_0x584d48;
for(var _0x340b93=_0x584d48['_getSoundIds'](_0x52b1ec),_0x16082a=0x0;
_0x16082a<_0x340b93['length'];
_0x16082a++){
_0x584d48['_clearTimer'](_0x340b93[_0x16082a]);
var _0x573cdb=_0x584d48['_soundById'](_0x340b93[_0x16082a]);
if(_0x573cdb){
_0x573cdb['_seek']=_0x573cdb['_start']||0x0;
_0x573cdb['_rateSeek']=0x0;
_0x573cdb['_paused']=!0x0;
_0x573cdb['_ended']=!0x0;
_0x584d48['_stopFade'](_0x340b93[_0x16082a]);
if(_0x573cdb['_node'])if(_0x584d48['_webAudio'])_0x573cdb['_node']['bufferSource']&&('undefined'===typeof _0x573cdb['_node']['bufferSource']['stop']?_0x573cdb['_node']['bufferSource']['noteOff'](0x0):_0x573cdb['_node']['bufferSource']['stop'](0x0),_0x584d48['_cleanBuffer'](_0x573cdb['_node']));
else if(!isNaN(_0x573cdb['_node']['duration'])||Infinity===_0x573cdb['_node']['duration'])_0x573cdb['_node']['currentTime']=_0x573cdb['_start']||0x0,_0x573cdb['_node']['pause'](),Infinity===_0x573cdb['_node']['duration']&&_0x584d48['_clearSound'](_0x573cdb['_node']);
_0x3c800a||_0x584d48['_emit']('stop',_0x573cdb['_id']);

}
}return _0x584d48;

},'mute':function(_0x1af762,_0x2228ea){
var _0x430cfd=this;
if('loaded'!==_0x430cfd['_state']||_0x430cfd['_playLock'])return _0x430cfd['_queue']['push']({
'event':'mute','action':function(){
_0x430cfd['mute'](_0x1af762,_0x2228ea);

}
}),_0x430cfd;
if('undefined'===typeof _0x2228ea)if('boolean'===typeof _0x1af762)_0x430cfd['_muted']=_0x1af762;
else return _0x430cfd['_muted'];
for(var _0x1f2a82=_0x430cfd['_getSoundIds'](_0x2228ea),_0x463f9d=0x0;
_0x463f9d<_0x1f2a82['length'];
_0x463f9d++){
var _0x4d5b05=_0x430cfd['_soundById'](_0x1f2a82[_0x463f9d]);
_0x4d5b05&&(_0x4d5b05['_muted']=_0x1af762,_0x4d5b05['_interval']&&_0x430cfd['_stopFade'](_0x4d5b05['_id']),_0x430cfd['_webAudio']&&_0x4d5b05['_node']?_0x4d5b05['_node']['gain']['setValueAtTime'](_0x1af762?0x0:_0x4d5b05['_volume'],_0xa246ee['ctx']['currentTime']):_0x4d5b05['_node']&&(_0x4d5b05['_node']['muted']=_0xa246ee['_muted']?!0x0:_0x1af762),_0x430cfd['_emit']('mute',_0x4d5b05['_id']));

}return _0x430cfd;

},'volume':function(){
var _0xd6e2cf=this,_0x554f8d=arguments,_0x277b68,_0x47c2f7;
if(0x0===_0x554f8d['length'])return _0xd6e2cf['_volume'];
0x1===_0x554f8d['length']||0x2===_0x554f8d['length']&&'undefined'===typeof _0x554f8d[0x1]?0x0<=_0xd6e2cf['_getSoundIds']()['indexOf'](_0x554f8d[0x0])?_0x47c2f7=parseInt(_0x554f8d[0x0],0xa):_0x277b68=parseFloat(_0x554f8d[0x0]):0x2<=_0x554f8d['length']&&(_0x277b68=parseFloat(_0x554f8d[0x0]),_0x47c2f7=parseInt(_0x554f8d[0x1],0xa));
var _0x37817f;
if('undefined'!==typeof _0x277b68&&0x0<=_0x277b68&&0x1>=_0x277b68){
if('loaded'!==_0xd6e2cf['_state']||_0xd6e2cf['_playLock'])return _0xd6e2cf['_queue']['push']({
'event':'volume','action':function(){
_0xd6e2cf['volume']['apply'](_0xd6e2cf,_0x554f8d);

}
}),_0xd6e2cf;
'undefined'===typeof _0x47c2f7&&(_0xd6e2cf['_volume']=_0x277b68);
_0x47c2f7=_0xd6e2cf['_getSoundIds'](_0x47c2f7);
for(var _0x3135b0=0x0;
_0x3135b0<_0x47c2f7['length'];
_0x3135b0++)if(_0x37817f=_0xd6e2cf['_soundById'](_0x47c2f7[_0x3135b0]))_0x37817f['_volume']=_0x277b68,_0x554f8d[0x2]||_0xd6e2cf['_stopFade'](_0x47c2f7[_0x3135b0]),_0xd6e2cf['_webAudio']&&_0x37817f['_node']&&!_0x37817f['_muted']?_0x37817f['_node']['gain']['setValueAtTime'](_0x277b68,_0xa246ee['ctx']['currentTime']):_0x37817f['_node']&&!_0x37817f['_muted']&&(_0x37817f['_node']['volume']=_0x277b68*_0xa246ee['volume']()),_0xd6e2cf['_emit']('volume',_0x37817f['_id']);

}else return(_0x37817f=_0x47c2f7?_0xd6e2cf['_soundById'](_0x47c2f7):_0xd6e2cf['_sounds'][0x0])?_0x37817f['_volume']:0x0;
return _0xd6e2cf;

},'fade':function(_0x50544d,_0x3ec2e7,_0x50f698,_0x46f5ae){
var _0x1fbef8=this;
if('loaded'!==_0x1fbef8['_state']||_0x1fbef8['_playLock'])return _0x1fbef8['_queue']['push']({
'event':'fade','action':function(){
_0x1fbef8['fade'](_0x50544d,_0x3ec2e7,_0x50f698,_0x46f5ae);

}
}),_0x1fbef8;
_0x50544d=Math['min'](Math['max'](0x0,parseFloat(_0x50544d)),0x1);
_0x3ec2e7=Math['min'](Math['max'](0x0,parseFloat(_0x3ec2e7)),0x1);
_0x50f698=parseFloat(_0x50f698);
_0x1fbef8['volume'](_0x50544d,_0x46f5ae);
for(var _0x13534e=_0x1fbef8['_getSoundIds'](_0x46f5ae),_0x1541ff=0x0;
_0x1541ff<_0x13534e['length'];
_0x1541ff++){
var _0x313295=_0x1fbef8['_soundById'](_0x13534e[_0x1541ff]);
if(_0x313295){
_0x46f5ae||_0x1fbef8['_stopFade'](_0x13534e[_0x1541ff]);
if(_0x1fbef8['_webAudio']&&!_0x313295['_muted']){
var _0x162fe7=_0xa246ee['ctx']['currentTime'],_0x1dd86d=_0x162fe7+_0x50f698/0x3e8;
_0x313295['_volume']=_0x50544d;
_0x313295['_node']['gain']['setValueAtTime'](_0x50544d,_0x162fe7);
_0x313295['_node']['gain']['linearRampToValueAtTime'](_0x3ec2e7,_0x1dd86d);

}_0x1fbef8['_startFadeInterval'](_0x313295,_0x50544d,_0x3ec2e7,_0x50f698,_0x13534e[_0x1541ff],'undefined'===typeof _0x46f5ae);

}
}return _0x1fbef8;

},'_startFadeInterval':function(_0x276922,_0x4d3949,_0x39276c,_0x163292,_0xae288a,_0x35efd4){
var _0x25e1ae=this,_0x4bbecb=_0x4d3949,_0x1fa0e5=_0x39276c-_0x4d3949;
_0xae288a=Math['abs'](_0x1fa0e5/0.01);
_0xae288a=Math['max'](0x4,0x0<_0xae288a?_0x163292/_0xae288a:_0x163292);
var _0x135bff=Date['now']();
_0x276922['_fadeTo']=_0x39276c;
_0x276922['_interval']=setInterval(function(){
var _0x1f20cf=(Date['now']()-_0x135bff)/_0x163292;
_0x135bff=Date['now']();
_0x4bbecb+=_0x1fa0e5*_0x1f20cf;
_0x4bbecb=0x0>_0x1fa0e5?Math['max'](_0x39276c,_0x4bbecb):Math['min'](_0x39276c,_0x4bbecb);
_0x4bbecb=Math['round'](0x64*_0x4bbecb)/0x64;
_0x25e1ae['_webAudio']?_0x276922['_volume']=_0x4bbecb:_0x25e1ae['volume'](_0x4bbecb,_0x276922['_id'],!0x0);
_0x35efd4&&(_0x25e1ae['_volume']=_0x4bbecb);
if(_0x39276c<_0x4d3949&&_0x4bbecb<=_0x39276c||_0x39276c>_0x4d3949&&_0x4bbecb>=_0x39276c)clearInterval(_0x276922['_interval']),_0x276922['_interval']=null,_0x276922['_fadeTo']=null,_0x25e1ae['volume'](_0x39276c,_0x276922['_id']),_0x25e1ae['_emit']('fade',_0x276922['_id']);

},_0xae288a);

},'_stopFade':function(_0x505fe1){
var _0x4f9a6c=this['_soundById'](_0x505fe1);
_0x4f9a6c&&_0x4f9a6c['_interval']&&(this['_webAudio']&&_0x4f9a6c['_node']['gain']['cancelScheduledValues'](_0xa246ee['ctx']['currentTime']),clearInterval(_0x4f9a6c['_interval']),_0x4f9a6c['_interval']=null,this['volume'](_0x4f9a6c['_fadeTo'],_0x505fe1),_0x4f9a6c['_fadeTo']=null,this['_emit']('fade',_0x505fe1));
return this;

},'loop':function(){
var _0x1515cb=arguments,_0x5a59ed,_0x2bc953;
if(0x0===_0x1515cb['length'])return this['_loop'];
if(0x1===_0x1515cb['length'])if('boolean'===typeof _0x1515cb[0x0])this['_loop']=_0x5a59ed=_0x1515cb[0x0];
else return(_0x1515cb=this['_soundById'](parseInt(_0x1515cb[0x0],0xa)))?_0x1515cb['_loop']:!0x1;
else 0x2===_0x1515cb['length']&&(_0x5a59ed=_0x1515cb[0x0],_0x2bc953=parseInt(_0x1515cb[0x1],0xa));
_0x2bc953=this['_getSoundIds'](_0x2bc953);
for(var _0x22e76d=0x0;
_0x22e76d<_0x2bc953['length'];
_0x22e76d++)if(_0x1515cb=this['_soundById'](_0x2bc953[_0x22e76d]))if(_0x1515cb['_loop']=_0x5a59ed,this['_webAudio']&&_0x1515cb['_node']&&_0x1515cb['_node']['bufferSource']&&(_0x1515cb['_node']['bufferSource']['loop']=_0x5a59ed))_0x1515cb['_node']['bufferSource']['loopStart']=_0x1515cb['_start']||0x0,_0x1515cb['_node']['bufferSource']['loopEnd']=_0x1515cb['_stop'];
return this;

},'rate':function(){
var _0x436757=this,_0x1817c9=arguments,_0x4d924a,_0x5c8d66;
0x0===_0x1817c9['length']?_0x5c8d66=_0x436757['_sounds'][0x0]['_id']:0x1===_0x1817c9['length']?0x0<=_0x436757['_getSoundIds']()['indexOf'](_0x1817c9[0x0])?_0x5c8d66=parseInt(_0x1817c9[0x0],0xa):_0x4d924a=parseFloat(_0x1817c9[0x0]):0x2===_0x1817c9['length']&&(_0x4d924a=parseFloat(_0x1817c9[0x0]),_0x5c8d66=parseInt(_0x1817c9[0x1],0xa));
var _0x2a7189;
if('number'===typeof _0x4d924a){
if('loaded'!==_0x436757['_state']||_0x436757['_playLock'])return _0x436757['_queue']['push']({
'event':'rate','action':function(){
_0x436757['rate']['apply'](_0x436757,_0x1817c9);

}
}),_0x436757;
'undefined'===typeof _0x5c8d66&&(_0x436757['_rate']=_0x4d924a);
_0x5c8d66=_0x436757['_getSoundIds'](_0x5c8d66);
for(var _0x495b53=0x0;
_0x495b53<_0x5c8d66['length'];
_0x495b53++)if(_0x2a7189=_0x436757['_soundById'](_0x5c8d66[_0x495b53])){
_0x436757['playing'](_0x5c8d66[_0x495b53])&&(_0x2a7189['_rateSeek']=_0x436757['seek'](_0x5c8d66[_0x495b53]),_0x2a7189['_playStart']=_0x436757['_webAudio']?_0xa246ee['ctx']['currentTime']:_0x2a7189['_playStart']);
_0x2a7189['_rate']=_0x4d924a;
_0x436757['_webAudio']&&_0x2a7189['_node']&&_0x2a7189['_node']['bufferSource']?_0x2a7189['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x4d924a,_0xa246ee['ctx']['currentTime']):_0x2a7189['_node']&&(_0x2a7189['_node']['playbackRate']=_0x4d924a);
var _0x472a6c=_0x436757['seek'](_0x5c8d66[_0x495b53]),_0x472a6c=0x3e8*((_0x436757['_sprite'][_0x2a7189['_sprite']][0x0]+_0x436757['_sprite'][_0x2a7189['_sprite']][0x1])/0x3e8-_0x472a6c)/Math['abs'](_0x2a7189['_rate']);
if(_0x436757['_endTimers'][_0x5c8d66[_0x495b53]]||!_0x2a7189['_paused'])_0x436757['_clearTimer'](_0x5c8d66[_0x495b53]),_0x436757['_endTimers'][_0x5c8d66[_0x495b53]]=setTimeout(_0x436757['_ended']['bind'](_0x436757,_0x2a7189),_0x472a6c);
_0x436757['_emit']('rate',_0x2a7189['_id']);

}
}else return(_0x2a7189=_0x436757['_soundById'](_0x5c8d66))?_0x2a7189['_rate']:_0x436757['_rate'];
return _0x436757;

},'seek':function(){
var _0x113f96=this,_0x232a39=arguments,_0x44687,_0x3a047f;
0x0===_0x232a39['length']?_0x3a047f=_0x113f96['_sounds'][0x0]['_id']:0x1===_0x232a39['length']?0x0<=_0x113f96['_getSoundIds']()['indexOf'](_0x232a39[0x0])?_0x3a047f=parseInt(_0x232a39[0x0],0xa):_0x113f96['_sounds']['length']&&(_0x3a047f=_0x113f96['_sounds'][0x0]['_id'],_0x44687=parseFloat(_0x232a39[0x0])):0x2===_0x232a39['length']&&(_0x44687=parseFloat(_0x232a39[0x0]),_0x3a047f=parseInt(_0x232a39[0x1],0xa));
if('undefined'===typeof _0x3a047f)return _0x113f96;
if('loaded'!==_0x113f96['_state']||_0x113f96['_playLock'])return _0x113f96['_queue']['push']({
'event':'seek','action':function(){
_0x113f96['seek']['apply'](_0x113f96,_0x232a39);

}
}),_0x113f96;
var _0x21a7a0=_0x113f96['_soundById'](_0x3a047f);
if(_0x21a7a0)if('number'===typeof _0x44687&&0x0<=_0x44687){
var _0x238047=_0x113f96['playing'](_0x3a047f);
_0x238047&&_0x113f96['pause'](_0x3a047f,!0x0);
_0x21a7a0['_seek']=_0x44687;
_0x21a7a0['_ended']=!0x1;
_0x113f96['_clearTimer'](_0x3a047f);
!_0x113f96['_webAudio']&&_0x21a7a0['_node']&&!isNaN(_0x21a7a0['_node']['duration'])&&(_0x21a7a0['_node']['currentTime']=_0x44687);
var _0x39a741=function(){
_0x113f96['_emit']('seek',_0x3a047f);
_0x238047&&_0x113f96['play'](_0x3a047f,!0x0);

};
if(_0x238047&&!_0x113f96['_webAudio']){
var _0x54dfc2=function(){
_0x113f96['_playLock']?setTimeout(_0x54dfc2,0x0):_0x39a741();

};
setTimeout(_0x54dfc2,0x0);

}else _0x39a741();

}else return _0x113f96['_webAudio']?(_0x44687=_0x113f96['playing'](_0x3a047f)?_0xa246ee['ctx']['currentTime']-_0x21a7a0['_playStart']:0x0,_0x21a7a0['_seek']+((_0x21a7a0['_rateSeek']?_0x21a7a0['_rateSeek']-_0x21a7a0['_seek']:0x0)+_0x44687*Math['abs'](_0x21a7a0['_rate']))):_0x21a7a0['_node']['currentTime'];
return _0x113f96;

},'playing':function(_0x5ec955){
if('number'===typeof _0x5ec955)return(_0x5ec955=this['_soundById'](_0x5ec955))?!_0x5ec955['_paused']:!0x1;
for(_0x5ec955=0x0;
_0x5ec955<this['_sounds']['length'];
_0x5ec955++)if(!this['_sounds'][_0x5ec955]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x50263f){
var _0x537a2f=this['_duration'];
(_0x50263f=this['_soundById'](_0x50263f))&&(_0x537a2f=this['_sprite'][_0x50263f['_sprite']][0x1]/0x3e8);
return _0x537a2f;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x4653bf=this['_sounds'],_0x572d8c=0x0;
_0x572d8c<_0x4653bf['length'];
_0x572d8c++)_0x4653bf[_0x572d8c]['_paused']||this['stop'](_0x4653bf[_0x572d8c]['_id']),this['_webAudio']||(this['_clearSound'](_0x4653bf[_0x572d8c]['_node']),_0x4653bf[_0x572d8c]['_node']['removeEventListener']('error',_0x4653bf[_0x572d8c]['_errorFn'],!0x1),_0x4653bf[_0x572d8c]['_node']['removeEventListener'](_0xa246ee['_canPlayEvent'],_0x4653bf[_0x572d8c]['_loadFn'],!0x1),_0xa246ee['_releaseHtml5Audio'](_0x4653bf[_0x572d8c]['_node'])),delete _0x4653bf[_0x572d8c]['_node'],this['_clearTimer'](_0x4653bf[_0x572d8c]['_id']);
_0x572d8c=_0xa246ee['_howls']['indexOf'](this);
0x0<=_0x572d8c&&_0xa246ee['_howls']['splice'](_0x572d8c,0x1);
_0x4653bf=!0x0;
for(_0x572d8c=0x0;
_0x572d8c<_0xa246ee['_howls']['length'];
_0x572d8c++)if(_0xa246ee['_howls'][_0x572d8c]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0xa246ee['_howls'][_0x572d8c]['_src'])){
_0x4653bf=!0x1;
break;

}_0x1dc047&&_0x4653bf&&delete _0x1dc047[this['_src']];
_0xa246ee['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x20ede8,_0xb2cb45,_0x3529df,_0x57db73){
_0x20ede8=this['_on'+_0x20ede8];
'function'===typeof _0xb2cb45&&_0x20ede8['push'](_0x57db73?{
'id':_0x3529df,'fn':_0xb2cb45,'once':_0x57db73
}:{
'id':_0x3529df,'fn':_0xb2cb45
});
return this;

},'off':function(_0xe53b55,_0x1f5a70,_0x522968){
var _0xdb6170=this['_on'+_0xe53b55],_0x18cf6d=0x0;
'number'===typeof _0x1f5a70&&(_0x522968=_0x1f5a70,_0x1f5a70=null);
if(_0x1f5a70||_0x522968)for(_0x18cf6d=0x0;
_0x18cf6d<_0xdb6170['length'];
_0x18cf6d++){
if(_0xe53b55=_0x522968===_0xdb6170[_0x18cf6d]['id'],_0x1f5a70===_0xdb6170[_0x18cf6d]['fn']&&_0xe53b55||!_0x1f5a70&&_0xe53b55){
_0xdb6170['splice'](_0x18cf6d,0x1);
break;

}
}else if(_0xe53b55)this['_on'+_0xe53b55]=[];
else{
_0x1f5a70=Object['keys'](this);
for(_0x18cf6d=0x0;
_0x18cf6d<_0x1f5a70['length'];
_0x18cf6d++)0x0===_0x1f5a70[_0x18cf6d]['indexOf']('_on')&&Array['isArray'](this[_0x1f5a70[_0x18cf6d]])&&(this[_0x1f5a70[_0x18cf6d]]=[]);

}return this;

},'once':function(_0x2e29e8,_0x23dd55,_0x524dba){
this['on'](_0x2e29e8,_0x23dd55,_0x524dba,0x1);
return this;

},'_emit':function(_0x36a445,_0x47c594,_0x4a4ea7){
for(var _0x3395e7=this['_on'+_0x36a445],_0x4a452a=_0x3395e7['length']-0x1;
0x0<=_0x4a452a;
_0x4a452a--)if(!_0x3395e7[_0x4a452a]['id']||_0x3395e7[_0x4a452a]['id']===_0x47c594||'load'===_0x36a445)setTimeout(function(_0x37c510){
_0x37c510['call'](this,_0x47c594,_0x4a4ea7);

}['bind'](this,_0x3395e7[_0x4a452a]['fn']),0x0),_0x3395e7[_0x4a452a]['once']&&this['off'](_0x36a445,_0x3395e7[_0x4a452a]['fn'],_0x3395e7[_0x4a452a]['id']);
this['_loadQueue'](_0x36a445);
return this;

},'_loadQueue':function(_0x347483){
if(0x0<this['_queue']['length']){
var _0x3c4db4=this['_queue'][0x0];
_0x3c4db4['event']===_0x347483&&(this['_queue']['shift'](),this['_loadQueue']());
_0x347483||_0x3c4db4['action']();

}return this;

},'_ended':function(_0x2faed5){
var _0x2f8660=_0x2faed5['_sprite'];
if(!this['_webAudio']&&_0x2faed5['_node']&&!_0x2faed5['_node']['paused']&&!_0x2faed5['_node']['ended']&&_0x2faed5['_node']['currentTime']<_0x2faed5['_stop'])return setTimeout(this['_ended']['bind'](this,_0x2faed5),0x64),this;
_0x2f8660=!(!_0x2faed5['_loop']&&!this['_sprite'][_0x2f8660][0x2]);
this['_emit']('end',_0x2faed5['_id']);
!this['_webAudio']&&_0x2f8660&&this['stop'](_0x2faed5['_id'],!0x0)['play'](_0x2faed5['_id']);
if(this['_webAudio']&&_0x2f8660){
this['_emit']('play',_0x2faed5['_id']);
_0x2faed5['_seek']=_0x2faed5['_start']||0x0;
_0x2faed5['_rateSeek']=0x0;
_0x2faed5['_playStart']=_0xa246ee['ctx']['currentTime'];
var _0x424113=0x3e8*(_0x2faed5['_stop']-_0x2faed5['_start'])/Math['abs'](_0x2faed5['_rate']);
this['_endTimers'][_0x2faed5['_id']]=setTimeout(this['_ended']['bind'](this,_0x2faed5),_0x424113);

}this['_webAudio']&&!_0x2f8660&&(_0x2faed5['_paused']=!0x0,_0x2faed5['_ended']=!0x0,_0x2faed5['_seek']=_0x2faed5['_start']||0x0,_0x2faed5['_rateSeek']=0x0,this['_clearTimer'](_0x2faed5['_id']),this['_cleanBuffer'](_0x2faed5['_node']),_0xa246ee['_autoSuspend']());
!this['_webAudio']&&!_0x2f8660&&this['stop'](_0x2faed5['_id'],!0x0);
return this;

},'_clearTimer':function(_0xdd17dd){
if(this['_endTimers'][_0xdd17dd]){
if('function'!==typeof this['_endTimers'][_0xdd17dd])clearTimeout(this['_endTimers'][_0xdd17dd]);
else{
var _0xf12afc=this['_soundById'](_0xdd17dd);
_0xf12afc&&_0xf12afc['_node']&&_0xf12afc['_node']['removeEventListener']('ended',this['_endTimers'][_0xdd17dd],!0x1);

}delete this['_endTimers'][_0xdd17dd];

}return this;

},'_soundById':function(_0x1d8350){
for(var _0x334492=0x0;
_0x334492<this['_sounds']['length'];
_0x334492++)if(_0x1d8350===this['_sounds'][_0x334492]['_id'])return this['_sounds'][_0x334492];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x513e55=0x0;
_0x513e55<this['_sounds']['length'];
_0x513e55++)if(this['_sounds'][_0x513e55]['_ended'])return this['_sounds'][_0x513e55]['reset']();
return new _0x4b036b(this);

},'_drain':function(){
var _0x2059b1=this['_pool'],_0x50fc7a=0x0,_0x347ee9=0x0;
if(!(this['_sounds']['length']<_0x2059b1)){
for(_0x347ee9=0x0;
_0x347ee9<this['_sounds']['length'];
_0x347ee9++)this['_sounds'][_0x347ee9]['_ended']&&_0x50fc7a++;
for(_0x347ee9=this['_sounds']['length']-0x1;
0x0<=_0x347ee9&&!(_0x50fc7a<=_0x2059b1);
_0x347ee9--)this['_sounds'][_0x347ee9]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x347ee9]['_node']&&this['_sounds'][_0x347ee9]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x347ee9,0x1),_0x50fc7a--);

}
},'_getSoundIds':function(_0x47edc6){
if('undefined'===typeof _0x47edc6){
_0x47edc6=[];
for(var _0x4f9ecb=0x0;
_0x4f9ecb<this['_sounds']['length'];
_0x4f9ecb++)_0x47edc6['push'](this['_sounds'][_0x4f9ecb]['_id']);
return _0x47edc6;

}return[_0x47edc6];

},'_refreshBuffer':function(_0x5f49a7){
_0x5f49a7['_node']['bufferSource']=_0xa246ee['ctx']['createBufferSource']();
_0x5f49a7['_node']['bufferSource']['buffer']=_0x1dc047[this['_src']];
_0x5f49a7['_panner']?_0x5f49a7['_node']['bufferSource']['connect'](_0x5f49a7['_panner']):_0x5f49a7['_node']['bufferSource']['connect'](_0x5f49a7['_node']);
if(_0x5f49a7['_node']['bufferSource']['loop']=_0x5f49a7['_loop'])_0x5f49a7['_node']['bufferSource']['loopStart']=_0x5f49a7['_start']||0x0,_0x5f49a7['_node']['bufferSource']['loopEnd']=_0x5f49a7['_stop']||0x0;
_0x5f49a7['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5f49a7['_rate'],_0xa246ee['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x39ab04){
var _0x3ff1b9=_0xa246ee['_navigator']&&0x0<=_0xa246ee['_navigator']['vendor']['indexOf']('Apple');
if(_0xa246ee['_scratchBuffer']&&_0x39ab04['bufferSource']&&(_0x39ab04['bufferSource']['onended']=null,_0x39ab04['bufferSource']['disconnect'](0x0),_0x3ff1b9))try{
_0x39ab04['bufferSource']['buffer']=_0xa246ee['_scratchBuffer'];

}catch(_0x3c4523){

}_0x39ab04['bufferSource']=null;
return this;

},'_clearSound':function(_0x411959){
/MSIE |Trident\//['test'](_0xa246ee['_navigator']&&_0xa246ee['_navigator']['userAgent'])||(_0x411959['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x4b036b=function(_0x13b1a9){
this['_parent']=_0x13b1a9;
this['init']();

};
_0x4b036b['prototype']={
'init':function(){
var _0x3d3cce=this['_parent'];
this['_muted']=_0x3d3cce['_muted'];
this['_loop']=_0x3d3cce['_loop'];
this['_volume']=_0x3d3cce['_volume'];
this['_rate']=_0x3d3cce['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0xa246ee['_counter'];
_0x3d3cce['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x41a30b=this['_parent'],_0x1b7b92=_0xa246ee['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x41a30b['_webAudio']?(this['_node']='undefined'===typeof _0xa246ee['ctx']['createGain']?_0xa246ee['ctx']['createGainNode']():_0xa246ee['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x1b7b92,_0xa246ee['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0xa246ee['masterGain'])):_0xa246ee['noAudio']||(this['_node']=_0xa246ee['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0xa246ee['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x41a30b['_src'],this['_node']['preload']=!0x0===_0x41a30b['_preload']?'auto':_0x41a30b['_preload'],this['_node']['volume']=_0x1b7b92*_0xa246ee['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x3d37a7=this['_parent'];
this['_muted']=_0x3d37a7['_muted'];
this['_loop']=_0x3d37a7['_loop'];
this['_volume']=_0x3d37a7['_volume'];
this['_rate']=_0x3d37a7['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0xa246ee['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x1490c9=this['_parent'];
_0x1490c9['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x1490c9['_sprite'])['length']&&(_0x1490c9['_sprite']={
'__default':[0x0,0x3e8*_0x1490c9['_duration']]
});
'loaded'!==_0x1490c9['_state']&&(_0x1490c9['_state']='loaded',_0x1490c9['_emit']('load'),_0x1490c9['_loadQueue']());
this['_node']['removeEventListener'](_0xa246ee['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x1dc047={

},_0x1b094c=function(_0x28c6ed,_0x4ad54b){
var _0x28aa32=function(){
_0x4ad54b['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0xb4b79a=function(_0x559bda){
_0x559bda&&0x0<_0x4ad54b['_sounds']['length']?(_0x1dc047[_0x4ad54b['_src']]=_0x559bda,_0x2ad4c2(_0x4ad54b,_0x559bda)):_0x28aa32();

};
'undefined'!==typeof Promise&&0x1===_0xa246ee['ctx']['decodeAudioData']['length']?_0xa246ee['ctx']['decodeAudioData'](_0x28c6ed)['then'](_0xb4b79a)['catch'](_0x28aa32):_0xa246ee['ctx']['decodeAudioData'](_0x28c6ed,_0xb4b79a,_0x28aa32);

},_0x2ad4c2=function(_0x5cd5ed,_0x5929f9){
_0x5929f9&&!_0x5cd5ed['_duration']&&(_0x5cd5ed['_duration']=_0x5929f9['duration']);
0x0===Object['keys'](_0x5cd5ed['_sprite'])['length']&&(_0x5cd5ed['_sprite']={
'__default':[0x0,0x3e8*_0x5cd5ed['_duration']]
});
'loaded'!==_0x5cd5ed['_state']&&(_0x5cd5ed['_state']='loaded',_0x5cd5ed['_emit']('load'),_0x5cd5ed['_loadQueue']());

},_0x52a3be=function(){
if(_0xa246ee['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0xa246ee['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0xa246ee['ctx']=new webkitAudioContext():_0xa246ee['usingWebAudio']=!0x1;

}catch(_0xb6aba2){
_0xa246ee['usingWebAudio']=!0x1;

}_0xa246ee['ctx']||(_0xa246ee['usingWebAudio']=!0x1);
var _0x36aac2=/iP(hone|od|ad)/['test'](_0xa246ee['_navigator']&&_0xa246ee['_navigator']['platform']),_0x38a302=_0xa246ee['_navigator']&&_0xa246ee['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x38a302=_0x38a302?parseInt(_0x38a302[0x1],0xa):null;
_0x36aac2&&_0x38a302&&0x9>_0x38a302&&(_0x36aac2=/safari/['test'](_0xa246ee['_navigator']&&_0xa246ee['_navigator']['userAgent']['toLowerCase']()),_0xa246ee['_navigator']&&!_0x36aac2&&(_0xa246ee['usingWebAudio']=!0x1));
_0xa246ee['usingWebAudio']&&(_0xa246ee['masterGain']='undefined'===typeof _0xa246ee['ctx']['createGain']?_0xa246ee['ctx']['createGainNode']():_0xa246ee['ctx']['createGain'](),_0xa246ee['masterGain']['gain']['setValueAtTime'](_0xa246ee['_muted']?0x0:_0xa246ee['_volume'],_0xa246ee['ctx']['currentTime']),_0xa246ee['masterGain']['connect'](_0xa246ee['ctx']['destination']));
_0xa246ee['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0xa246ee,'Howl':_0x270a37
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0xa246ee,exports['Howl']=_0x270a37);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x389cf6,global['Howler']=_0xa246ee,global['Howl']=_0x270a37,global['Sound']=_0x4b036b):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x389cf6,window['Howler']=_0xa246ee,window['Howl']=_0x270a37,window['Sound']=_0x4b036b);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x35d61e){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x3851ea=this['_howls']['length']-0x1;
0x0<=_0x3851ea;
_0x3851ea--)this['_howls'][_0x3851ea]['stereo'](_0x35d61e);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x5eb1fc,_0x58842d,_0x1453e8){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x58842d='number'!==typeof _0x58842d?this['_pos'][0x1]:_0x58842d;
_0x1453e8='number'!==typeof _0x1453e8?this['_pos'][0x2]:_0x1453e8;
if('number'===typeof _0x5eb1fc)this['_pos']=[_0x5eb1fc,_0x58842d,_0x1453e8],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x680190,_0x579058,_0x53b194,_0x1a8116,_0x3102fd,_0x31836a){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x1051cc=this['_orientation'];
_0x579058='number'!==typeof _0x579058?_0x1051cc[0x1]:_0x579058;
_0x53b194='number'!==typeof _0x53b194?_0x1051cc[0x2]:_0x53b194;
_0x1a8116='number'!==typeof _0x1a8116?_0x1051cc[0x3]:_0x1a8116;
_0x3102fd='number'!==typeof _0x3102fd?_0x1051cc[0x4]:_0x3102fd;
_0x31836a='number'!==typeof _0x31836a?_0x1051cc[0x5]:_0x31836a;
if('number'===typeof _0x680190)this['_orientation']=[_0x680190,_0x579058,_0x53b194,_0x1a8116,_0x3102fd,_0x31836a],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x680190,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x579058,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x53b194,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1a8116,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x3102fd,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x31836a,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x680190,_0x579058,_0x53b194,_0x1a8116,_0x3102fd,_0x31836a);
else return _0x1051cc;
return this;

};
var _0x1ce3ea=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1ae19d){
this['_orientation']=_0x1ae19d['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x1ae19d['stereo']||null;
this['_pos']=_0x1ae19d['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1ae19d['coneInnerAngle']?_0x1ae19d['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1ae19d['coneOuterAngle']?_0x1ae19d['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1ae19d['coneOuterGain']?_0x1ae19d['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1ae19d['distanceModel']?_0x1ae19d['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1ae19d['maxDistance']?_0x1ae19d['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1ae19d['panningModel']?_0x1ae19d['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1ae19d['refDistance']?_0x1ae19d['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1ae19d['rolloffFactor']?_0x1ae19d['rolloffFactor']:0x1
};
this['_onstereo']=_0x1ae19d['onstereo']?[{
'fn':_0x1ae19d['onstereo']
}]:[];
this['_onpos']=_0x1ae19d['onpos']?[{
'fn':_0x1ae19d['onpos']
}]:[];
this['_onorientation']=_0x1ae19d['onorientation']?[{
'fn':_0x1ae19d['onorientation']
}]:[];
return _0x1ce3ea['call'](this,_0x1ae19d);

};
Howl['prototype']['stereo']=function(_0x49868f,_0x3aef0e){
var _0x26a0c4=this;
if(!_0x26a0c4['_webAudio'])return _0x26a0c4;
if('loaded'!==_0x26a0c4['_state'])return _0x26a0c4['_queue']['push']({
'event':'stereo','action':function(){
_0x26a0c4['stereo'](_0x49868f,_0x3aef0e);

}
}),_0x26a0c4;
var _0x120e78='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x3aef0e)if('number'===typeof _0x49868f)_0x26a0c4['_stereo']=_0x49868f,_0x26a0c4['_pos']=[_0x49868f,0x0,0x0];
else return _0x26a0c4['_stereo'];
for(var _0x5a1a15=_0x26a0c4['_getSoundIds'](_0x3aef0e),_0x153b2d=0x0;
_0x153b2d<_0x5a1a15['length'];
_0x153b2d++){
var _0x8c76bc=_0x26a0c4['_soundById'](_0x5a1a15[_0x153b2d]);
if(_0x8c76bc)if('number'===typeof _0x49868f)_0x8c76bc['_stereo']=_0x49868f,_0x8c76bc['_pos']=[_0x49868f,0x0,0x0],_0x8c76bc['_node']&&(_0x8c76bc['_pannerAttr']['panningModel']='equalpower',(!_0x8c76bc['_panner']||!_0x8c76bc['_panner']['pan'])&&_0x5f5bdd(_0x8c76bc,_0x120e78),'spatial'===_0x120e78?'undefined'!==typeof _0x8c76bc['_panner']['positionX']?(_0x8c76bc['_panner']['positionX']['setValueAtTime'](_0x49868f,Howler['ctx']['currentTime']),_0x8c76bc['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x8c76bc['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x8c76bc['_panner']['setPosition'](_0x49868f,0x0,0x0):_0x8c76bc['_panner']['pan']['setValueAtTime'](_0x49868f,Howler['ctx']['currentTime'])),_0x26a0c4['_emit']('stereo',_0x8c76bc['_id']);
else return _0x8c76bc['_stereo'];

}return _0x26a0c4;

};
Howl['prototype']['pos']=function(_0x2eb91d,_0x353b39,_0x4cb83c,_0x2a144f){
var _0x52168a=this;
if(!_0x52168a['_webAudio'])return _0x52168a;
if('loaded'!==_0x52168a['_state'])return _0x52168a['_queue']['push']({
'event':'pos','action':function(){
_0x52168a['pos'](_0x2eb91d,_0x353b39,_0x4cb83c,_0x2a144f);

}
}),_0x52168a;
_0x353b39='number'!==typeof _0x353b39?0x0:_0x353b39;
_0x4cb83c='number'!==typeof _0x4cb83c?-0.5:_0x4cb83c;
if('undefined'===typeof _0x2a144f)if('number'===typeof _0x2eb91d)_0x52168a['_pos']=[_0x2eb91d,_0x353b39,_0x4cb83c];
else return _0x52168a['_pos'];
for(var _0x4a930c=_0x52168a['_getSoundIds'](_0x2a144f),_0x1d1e6b=0x0;
_0x1d1e6b<_0x4a930c['length'];
_0x1d1e6b++){
var _0x5d9f2b=_0x52168a['_soundById'](_0x4a930c[_0x1d1e6b]);
if(_0x5d9f2b)if('number'===typeof _0x2eb91d)_0x5d9f2b['_pos']=[_0x2eb91d,_0x353b39,_0x4cb83c],_0x5d9f2b['_node']&&((!_0x5d9f2b['_panner']||_0x5d9f2b['_panner']['pan'])&&_0x5f5bdd(_0x5d9f2b,'spatial'),'undefined'!==typeof _0x5d9f2b['_panner']['positionX']?(_0x5d9f2b['_panner']['positionX']['setValueAtTime'](_0x2eb91d,Howler['ctx']['currentTime']),_0x5d9f2b['_panner']['positionY']['setValueAtTime'](_0x353b39,Howler['ctx']['currentTime']),_0x5d9f2b['_panner']['positionZ']['setValueAtTime'](_0x4cb83c,Howler['ctx']['currentTime'])):_0x5d9f2b['_panner']['setPosition'](_0x2eb91d,_0x353b39,_0x4cb83c)),_0x52168a['_emit']('pos',_0x5d9f2b['_id']);
else return _0x5d9f2b['_pos'];

}return _0x52168a;

};
Howl['prototype']['orientation']=function(_0x57d359,_0x2d19e8,_0x1028d7,_0x24bc68){
var _0x35e362=this;
if(!_0x35e362['_webAudio'])return _0x35e362;
if('loaded'!==_0x35e362['_state'])return _0x35e362['_queue']['push']({
'event':'orientation','action':function(){
_0x35e362['orientation'](_0x57d359,_0x2d19e8,_0x1028d7,_0x24bc68);

}
}),_0x35e362;
_0x2d19e8='number'!==typeof _0x2d19e8?_0x35e362['_orientation'][0x1]:_0x2d19e8;
_0x1028d7='number'!==typeof _0x1028d7?_0x35e362['_orientation'][0x2]:_0x1028d7;
if('undefined'===typeof _0x24bc68)if('number'===typeof _0x57d359)_0x35e362['_orientation']=[_0x57d359,_0x2d19e8,_0x1028d7];
else return _0x35e362['_orientation'];
for(var _0x3e2353=_0x35e362['_getSoundIds'](_0x24bc68),_0x38f0cd=0x0;
_0x38f0cd<_0x3e2353['length'];
_0x38f0cd++){
var _0x578c8e=_0x35e362['_soundById'](_0x3e2353[_0x38f0cd]);
if(_0x578c8e)if('number'===typeof _0x57d359)_0x578c8e['_orientation']=[_0x57d359,_0x2d19e8,_0x1028d7],_0x578c8e['_node']&&(_0x578c8e['_panner']||(_0x578c8e['_pos']||(_0x578c8e['_pos']=_0x35e362['_pos']||[0x0,0x0,-0.5]),_0x5f5bdd(_0x578c8e,'spatial')),'undefined'!==typeof _0x578c8e['_panner']['orientationX']?(_0x578c8e['_panner']['orientationX']['setValueAtTime'](_0x57d359,Howler['ctx']['currentTime']),_0x578c8e['_panner']['orientationY']['setValueAtTime'](_0x2d19e8,Howler['ctx']['currentTime']),_0x578c8e['_panner']['orientationZ']['setValueAtTime'](_0x1028d7,Howler['ctx']['currentTime'])):_0x578c8e['_panner']['setOrientation'](_0x57d359,_0x2d19e8,_0x1028d7)),_0x35e362['_emit']('orientation',_0x578c8e['_id']);
else return _0x578c8e['_orientation'];

}return _0x35e362;

};
Howl['prototype']['pannerAttr']=function(){
var _0x519ef3=arguments,_0x4d1c3c,_0x3f91f0;
if(!this['_webAudio'])return this;
if(0x0===_0x519ef3['length'])return this['_pannerAttr'];
if(0x1===_0x519ef3['length'])if('object'===typeof _0x519ef3[0x0])_0x4d1c3c=_0x519ef3[0x0],'undefined'===typeof _0x3f91f0&&(_0x4d1c3c['pannerAttr']||(_0x4d1c3c['pannerAttr']={
'coneInnerAngle':_0x4d1c3c['coneInnerAngle'],'coneOuterAngle':_0x4d1c3c['coneOuterAngle'],'coneOuterGain':_0x4d1c3c['coneOuterGain'],'distanceModel':_0x4d1c3c['distanceModel'],'maxDistance':_0x4d1c3c['maxDistance'],'refDistance':_0x4d1c3c['refDistance'],'rolloffFactor':_0x4d1c3c['rolloffFactor'],'panningModel':_0x4d1c3c['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4d1c3c['pannerAttr']['coneInnerAngle']?_0x4d1c3c['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4d1c3c['pannerAttr']['coneOuterAngle']?_0x4d1c3c['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4d1c3c['pannerAttr']['coneOuterGain']?_0x4d1c3c['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4d1c3c['pannerAttr']['distanceModel']?_0x4d1c3c['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x4d1c3c['pannerAttr']['maxDistance']?_0x4d1c3c['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x4d1c3c['pannerAttr']['refDistance']?_0x4d1c3c['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x4d1c3c['pannerAttr']['rolloffFactor']?_0x4d1c3c['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x4d1c3c['pannerAttr']['panningModel']?_0x4d1c3c['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x519ef3=this['_soundById'](parseInt(_0x519ef3[0x0],0xa)))?_0x519ef3['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x519ef3['length']&&(_0x4d1c3c=_0x519ef3[0x0],_0x3f91f0=parseInt(_0x519ef3[0x1],0xa));
_0x3f91f0=this['_getSoundIds'](_0x3f91f0);
for(var _0x1b9cc4=0x0;
_0x1b9cc4<_0x3f91f0['length'];
_0x1b9cc4++)if(_0x519ef3=this['_soundById'](_0x3f91f0[_0x1b9cc4])){
var _0x52a3e4=_0x519ef3['_pannerAttr'],_0x52a3e4={
'coneInnerAngle':'undefined'!==typeof _0x4d1c3c['coneInnerAngle']?_0x4d1c3c['coneInnerAngle']:_0x52a3e4['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4d1c3c['coneOuterAngle']?_0x4d1c3c['coneOuterAngle']:_0x52a3e4['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4d1c3c['coneOuterGain']?_0x4d1c3c['coneOuterGain']:_0x52a3e4['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4d1c3c['distanceModel']?_0x4d1c3c['distanceModel']:_0x52a3e4['distanceModel'],'maxDistance':'undefined'!==typeof _0x4d1c3c['maxDistance']?_0x4d1c3c['maxDistance']:_0x52a3e4['maxDistance'],'refDistance':'undefined'!==typeof _0x4d1c3c['refDistance']?_0x4d1c3c['refDistance']:_0x52a3e4['refDistance'],'rolloffFactor':'undefined'!==typeof _0x4d1c3c['rolloffFactor']?_0x4d1c3c['rolloffFactor']:_0x52a3e4['rolloffFactor'],'panningModel':'undefined'!==typeof _0x4d1c3c['panningModel']?_0x4d1c3c['panningModel']:_0x52a3e4['panningModel']
},_0x477653=_0x519ef3['_panner'];
_0x477653?(_0x477653['coneInnerAngle']=_0x52a3e4['coneInnerAngle'],_0x477653['coneOuterAngle']=_0x52a3e4['coneOuterAngle'],_0x477653['coneOuterGain']=_0x52a3e4['coneOuterGain'],_0x477653['distanceModel']=_0x52a3e4['distanceModel'],_0x477653['maxDistance']=_0x52a3e4['maxDistance'],_0x477653['refDistance']=_0x52a3e4['refDistance'],_0x477653['rolloffFactor']=_0x52a3e4['rolloffFactor'],_0x477653['panningModel']=_0x52a3e4['panningModel']):(_0x519ef3['_pos']||(_0x519ef3['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x5f5bdd(_0x519ef3,'spatial'));

}return this;

};
var _0x2dd422=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x4f48cc=this['_parent'];
this['_orientation']=_0x4f48cc['_orientation'];
this['_stereo']=_0x4f48cc['_stereo'];
this['_pos']=_0x4f48cc['_pos'];
this['_pannerAttr']=_0x4f48cc['_pannerAttr'];
_0x2dd422['call'](this);
this['_stereo']?_0x4f48cc['stereo'](this['_stereo']):this['_pos']&&_0x4f48cc['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0xa543dc=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x10ce97=this['_parent'];
this['_orientation']=_0x10ce97['_orientation'];
this['_stereo']=_0x10ce97['_stereo'];
this['_pos']=_0x10ce97['_pos'];
this['_pannerAttr']=_0x10ce97['_pannerAttr'];
this['_stereo']?_0x10ce97['stereo'](this['_stereo']):this['_pos']?_0x10ce97['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x10ce97['_refreshBuffer'](this));
return _0xa543dc['call'](this);

};
var _0x5f5bdd=function(_0x31a837,_0x148940){
'spatial'===(_0x148940||'spatial')?(_0x31a837['_panner']=Howler['ctx']['createPanner'](),_0x31a837['_panner']['coneInnerAngle']=_0x31a837['_pannerAttr']['coneInnerAngle'],_0x31a837['_panner']['coneOuterAngle']=_0x31a837['_pannerAttr']['coneOuterAngle'],_0x31a837['_panner']['coneOuterGain']=_0x31a837['_pannerAttr']['coneOuterGain'],_0x31a837['_panner']['distanceModel']=_0x31a837['_pannerAttr']['distanceModel'],_0x31a837['_panner']['maxDistance']=_0x31a837['_pannerAttr']['maxDistance'],_0x31a837['_panner']['refDistance']=_0x31a837['_pannerAttr']['refDistance'],_0x31a837['_panner']['rolloffFactor']=_0x31a837['_pannerAttr']['rolloffFactor'],_0x31a837['_panner']['panningModel']=_0x31a837['_pannerAttr']['panningModel'],'undefined'!==typeof _0x31a837['_panner']['positionX']?(_0x31a837['_panner']['positionX']['setValueAtTime'](_0x31a837['_pos'][0x0],Howler['ctx']['currentTime']),_0x31a837['_panner']['positionY']['setValueAtTime'](_0x31a837['_pos'][0x1],Howler['ctx']['currentTime']),_0x31a837['_panner']['positionZ']['setValueAtTime'](_0x31a837['_pos'][0x2],Howler['ctx']['currentTime'])):_0x31a837['_panner']['setPosition'](_0x31a837['_pos'][0x0],_0x31a837['_pos'][0x1],_0x31a837['_pos'][0x2]),'undefined'!==typeof _0x31a837['_panner']['orientationX']?(_0x31a837['_panner']['orientationX']['setValueAtTime'](_0x31a837['_orientation'][0x0],Howler['ctx']['currentTime']),_0x31a837['_panner']['orientationY']['setValueAtTime'](_0x31a837['_orientation'][0x1],Howler['ctx']['currentTime']),_0x31a837['_panner']['orientationZ']['setValueAtTime'](_0x31a837['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x31a837['_panner']['setOrientation'](_0x31a837['_orientation'][0x0],_0x31a837['_orientation'][0x1],_0x31a837['_orientation'][0x2])):(_0x31a837['_panner']=Howler['ctx']['createStereoPanner'](),_0x31a837['_panner']['pan']['setValueAtTime'](_0x31a837['_stereo'],Howler['ctx']['currentTime']));
_0x31a837['_panner']['connect'](_0x31a837['_node']);
_0x31a837['_paused']||_0x31a837['_parent']['pause'](_0x31a837['_id'],!0x0)['play'](_0x31a837['_id'],!0x0);

};

}());
!function(_0x1120ea,_0x3bad31){
'object'==typeof exports&&'undefined'!=typeof module?_0x3bad31():'function'==typeof define&&define['amd']?define(_0x3bad31):_0x3bad31();

}(0x0,function(){
function _0x9ac325(_0x2afa4e){
var _0x22a11e=this['constructor'];
return this['then'](function(_0x4ef709){
return _0x22a11e['resolve'](_0x2afa4e())['then'](function(){
return _0x4ef709;

});

},function(_0xe0758){
return _0x22a11e['resolve'](_0x2afa4e())['then'](function(){
return _0x22a11e['reject'](_0xe0758);

});

});

}function _0x3d1faa(){

}function _0xcd1ad4(_0x1e6667){
if(!(this instanceof _0xcd1ad4))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x1e6667)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x1ef141(_0x1e6667,this);

}function _0x581915(_0x1e0cf7,_0x4fafcb){
for(;
0x3===_0x1e0cf7['_state'];
)_0x1e0cf7=_0x1e0cf7['_value'];
0x0!==_0x1e0cf7['_state']?(_0x1e0cf7['_handled']=!0x0,_0xcd1ad4['_immediateFn'](function(){
var _0x1a6943=0x1===_0x1e0cf7['_state']?_0x4fafcb['onFulfilled']:_0x4fafcb['onRejected'];
if(null!==_0x1a6943){
var _0x4e00e3;
try{
_0x4e00e3=_0x1a6943(_0x1e0cf7['_value']);

}catch(_0x421f78){
return void _0x9b7147(_0x4fafcb['promise'],_0x421f78);

}_0x4cb73d(_0x4fafcb['promise'],_0x4e00e3);

}else(0x1===_0x1e0cf7['_state']?_0x4cb73d:_0x9b7147)(_0x4fafcb['promise'],_0x1e0cf7['_value']);

})):_0x1e0cf7['_deferreds']['push'](_0x4fafcb);

}function _0x4cb73d(_0x3551a8,_0xbc0a1f){
try{
if(_0xbc0a1f===_0x3551a8)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0xbc0a1f&&('object'==typeof _0xbc0a1f||'function'==typeof _0xbc0a1f)){
var _0x3260db=_0xbc0a1f['then'];
if(_0xbc0a1f instanceof _0xcd1ad4)return _0x3551a8['_state']=0x3,_0x3551a8['_value']=_0xbc0a1f,void _0x2a26a8(_0x3551a8);
if('function'==typeof _0x3260db)return void _0x1ef141(function(){
_0x3260db['apply'](_0xbc0a1f,arguments);

},_0x3551a8);

}_0x3551a8['_state']=0x1;
_0x3551a8['_value']=_0xbc0a1f;
_0x2a26a8(_0x3551a8);

}catch(_0x110609){
_0x9b7147(_0x3551a8,_0x110609);

}
}function _0x9b7147(_0x242fef,_0x200096){
_0x242fef['_state']=0x2;
_0x242fef['_value']=_0x200096;
_0x2a26a8(_0x242fef);

}function _0x2a26a8(_0x387b8d){
0x2===_0x387b8d['_state']&&0x0===_0x387b8d['_deferreds']['length']&&_0xcd1ad4['_immediateFn'](function(){
_0x387b8d['_handled']||_0xcd1ad4['_unhandledRejectionFn'](_0x387b8d['_value']);

});
for(var _0x15d1ce=0x0,_0x396c05=_0x387b8d['_deferreds']['length'];
_0x396c05>_0x15d1ce;
_0x15d1ce++)_0x581915(_0x387b8d,_0x387b8d['_deferreds'][_0x15d1ce]);
_0x387b8d['_deferreds']=null;

}function _0x1ef141(_0x264b24,_0x5c3abf){
var _0x516d7a=!0x1;
try{
_0x264b24(function(_0x5793ce){
_0x516d7a||(_0x516d7a=!0x0,_0x4cb73d(_0x5c3abf,_0x5793ce));

},function(_0x377c1c){
_0x516d7a||(_0x516d7a=!0x0,_0x9b7147(_0x5c3abf,_0x377c1c));

});

}catch(_0x52f02e){
_0x516d7a||(_0x516d7a=!0x0,_0x9b7147(_0x5c3abf,_0x52f02e));

}
}var _0x2b7e87=setTimeout;
_0xcd1ad4['prototype']['catch']=function(_0x133b81){
return this['then'](null,_0x133b81);

};
_0xcd1ad4['prototype']['then']=function(_0x2fd598,_0x1a13f1){
var _0x2efb0d=new this['constructor'](_0x3d1faa);
return _0x581915(this,new function(_0x5e3403,_0x1612cd,_0x5b84de){
this['onFulfilled']='function'==typeof _0x5e3403?_0x5e3403:null;
this['onRejected']='function'==typeof _0x1612cd?_0x1612cd:null;
this['promise']=_0x5b84de;

}(_0x2fd598,_0x1a13f1,_0x2efb0d)),_0x2efb0d;

};
_0xcd1ad4['prototype']['finally']=_0x9ac325;
_0xcd1ad4['all']=function(_0x1a1a70){
return new _0xcd1ad4(function(_0x36b84f,_0x2fe31e){
function _0x24232c(_0x4467b,_0x11ab48){
try{
if(_0x11ab48&&('object'==typeof _0x11ab48||'function'==typeof _0x11ab48)){
var _0x2b481e=_0x11ab48['then'];
if('function'==typeof _0x2b481e)return void _0x2b481e['call'](_0x11ab48,function(_0x4ab9de){
_0x24232c(_0x4467b,_0x4ab9de);

},_0x2fe31e);

}_0x4ca74c[_0x4467b]=_0x11ab48;
0x0==--_0x801813&&_0x36b84f(_0x4ca74c);

}catch(_0x4d9b40){
_0x2fe31e(_0x4d9b40);

}
}if(!_0x1a1a70||'undefined'==typeof _0x1a1a70['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x4ca74c=Array['prototype']['slice']['call'](_0x1a1a70);
if(0x0===_0x4ca74c['length'])return _0x36b84f([]);
for(var _0x801813=_0x4ca74c['length'],_0x365e42=0x0;
_0x4ca74c['length']>_0x365e42;
_0x365e42++)_0x24232c(_0x365e42,_0x4ca74c[_0x365e42]);

});

};
_0xcd1ad4['resolve']=function(_0x5330fd){
return _0x5330fd&&'object'==typeof _0x5330fd&&_0x5330fd['constructor']===_0xcd1ad4?_0x5330fd:new _0xcd1ad4(function(_0x126687){
_0x126687(_0x5330fd);

});

};
_0xcd1ad4['reject']=function(_0x582a60){
return new _0xcd1ad4(function(_0x4f6da7,_0x586756){
_0x586756(_0x582a60);

});

};
_0xcd1ad4['race']=function(_0x3f904c){
return new _0xcd1ad4(function(_0x36da15,_0x1956b5){
for(var _0x1f7b22=0x0,_0x2a1946=_0x3f904c['length'];
_0x2a1946>_0x1f7b22;
_0x1f7b22++)_0x3f904c[_0x1f7b22]['then'](_0x36da15,_0x1956b5);

});

};
_0xcd1ad4['_immediateFn']='function'==typeof setImmediate&&function(_0x4b44e0){
setImmediate(_0x4b44e0);

}||function(_0x3a23c8){
_0x2b7e87(_0x3a23c8,0x0);

};
_0xcd1ad4['_unhandledRejectionFn']=function(_0x40ba85){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x40ba85);

};
var _0x2ba493=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x2ba493?_0x2ba493['Promise']['prototype']['finally']||(_0x2ba493['Promise']['prototype']['finally']=_0x9ac325):_0x2ba493['Promise']=_0xcd1ad4;

});
(function(){
function _0x4bc799(_0x492d6b,_0x3fc851){
document['addEventListener']?_0x492d6b['addEventListener']('scroll',_0x3fc851,!0x1):_0x492d6b['attachEvent']('scroll',_0x3fc851);

}function _0x58008c(_0x41582e){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x41582e));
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

}function _0x27a12f(_0x181daf,_0x1f78d){
_0x181daf['a']['style']['cssText']='max-width:none;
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
font:'+_0x1f78d+';
';

}function _0x58287c(_0x59db96){
var _0x3caf0b=_0x59db96['a']['offsetWidth'],_0x3d4796=_0x3caf0b+0x64;
_0x59db96['f']['style']['width']=_0x3d4796+'px';
_0x59db96['c']['scrollLeft']=_0x3d4796;
_0x59db96['b']['scrollLeft']=_0x59db96['b']['scrollWidth']+0x64;
return _0x59db96['g']!==_0x3caf0b?(_0x59db96['g']=_0x3caf0b,!0x0):!0x1;

}function _0x19b53e(_0x1939e5,_0x429f8e){
function _0x4dbeb3(){
var _0xa18013=_0x1be157;
_0x58287c(_0xa18013)&&_0xa18013['a']['parentNode']&&_0x429f8e(_0xa18013['g']);

}var _0x1be157=_0x1939e5;
_0x4bc799(_0x1939e5['b'],_0x4dbeb3);
_0x4bc799(_0x1939e5['c'],_0x4dbeb3);
_0x58287c(_0x1939e5);

}function _0x64fb0e(_0x398670,_0x5a571c){
var _0xe35ce=_0x5a571c||{

};
this['family']=_0x398670;
this['style']=_0xe35ce['style']||'normal';
this['weight']=_0xe35ce['weight']||'normal';
this['stretch']=_0xe35ce['stretch']||'normal';

}function _0x5f284e(){
null===_0x4d0f9c&&(_0x4d0f9c=!!document['fonts']);
return _0x4d0f9c;

}function _0x33f5ba(){
if(null===_0x1e14a6){
var _0x3bc69c=document['createElement']('div');
try{
_0x3bc69c['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x2f3e5e){

}_0x1e14a6=''!==_0x3bc69c['style']['font'];

}return _0x1e14a6;

}function _0x1a688b(_0x4439d8,_0x2beced){
return[_0x4439d8['style'],_0x4439d8['weight'],_0x33f5ba()?_0x4439d8['stretch']:'','100px',_0x2beced]['join']('\x20');

}var _0x2b158a=null,_0x3ca3b6=null,_0x1e14a6=null,_0x4d0f9c=null;
_0x64fb0e['prototype']['load']=function(_0x33b6de,_0x257c39){
var _0x1c55c8=this,_0x27c6e5=_0x33b6de||'BESbswy',_0x5b07d8=0x0,_0x3cfb3b=_0x257c39||0xbb8,_0x47ac6d=new Date()['getTime']();
return new Promise(function(_0x142004,_0xcfd306){
var _0x22c3e8;
if(_0x22c3e8=_0x5f284e())null===_0x3ca3b6&&(_0x5f284e()&&/Apple/['test'](window['navigator']['vendor'])?(_0x22c3e8=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3ca3b6=!!_0x22c3e8&&0x25b>parseInt(_0x22c3e8[0x1],0xa)):_0x3ca3b6=!0x1),_0x22c3e8=!_0x3ca3b6;
if(_0x22c3e8){
_0x22c3e8=new Promise(function(_0x565ceb,_0x5018df){
function _0x205d9e(){
new Date()['getTime']()-_0x47ac6d>=_0x3cfb3b?_0x5018df(Error(''+_0x3cfb3b+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x1a688b(_0x1c55c8,'\x22'+_0x1c55c8['family']+'\x22'),_0x27c6e5)['then'](function(_0xbe53d3){
0x1<=_0xbe53d3['length']?_0x565ceb():setTimeout(_0x205d9e,0x19);

},_0x5018df);

}_0x205d9e();

});
var _0x38d7ad=new Promise(function(_0x31e453,_0x5d0828){
_0x5b07d8=setTimeout(function(){
_0x5d0828(Error(''+_0x3cfb3b+'ms\x20timeout\x20exceeded'));

},_0x3cfb3b);

});
Promise['race']([_0x38d7ad,_0x22c3e8])['then'](function(){
clearTimeout(_0x5b07d8);
_0x142004(_0x1c55c8);

},_0xcfd306);

}else{
var _0x5553a7=function(){
function _0x403897(){
var _0x541eaf;
if(_0x541eaf=-0x1!=_0x13c658&&-0x1!=_0x21723f||-0x1!=_0x13c658&&-0x1!=_0x559b2b||-0x1!=_0x21723f&&-0x1!=_0x559b2b)(_0x541eaf=_0x13c658!=_0x21723f&&_0x13c658!=_0x559b2b&&_0x21723f!=_0x559b2b)||(null===_0x2b158a&&(_0x541eaf=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2b158a=!!_0x541eaf&&(0x218>parseInt(_0x541eaf[0x1],0xa)||0x218===parseInt(_0x541eaf[0x1],0xa)&&0xb>=parseInt(_0x541eaf[0x2],0xa))),_0x541eaf=_0x2b158a&&(_0x13c658==_0x4847f9&&_0x21723f==_0x4847f9&&_0x559b2b==_0x4847f9||_0x13c658==_0x2d8b20&&_0x21723f==_0x2d8b20&&_0x559b2b==_0x2d8b20||_0x13c658==_0x5b1f3a&&_0x21723f==_0x5b1f3a&&_0x559b2b==_0x5b1f3a)),_0x541eaf=!_0x541eaf;
_0x541eaf&&(_0x332817['parentNode']&&_0x332817['parentNode']['removeChild'](_0x332817),clearTimeout(_0x5b07d8),_0x142004(_0x1c55c8));

}function _0x48aabb(){
if(new Date()['getTime']()-_0x47ac6d>=_0x3cfb3b)_0x332817['parentNode']&&_0x332817['parentNode']['removeChild'](_0x332817),_0xcfd306(Error(''+_0x3cfb3b+'ms\x20timeout\x20exceeded'));
else{
var _0x5b1e30=document['hidden'];
if(!0x0===_0x5b1e30||void 0x0===_0x5b1e30)_0x13c658=_0x5e7f58['a']['offsetWidth'],_0x21723f=_0x2ac007['a']['offsetWidth'],_0x559b2b=_0x26e334['a']['offsetWidth'],_0x403897();
_0x5b07d8=setTimeout(_0x48aabb,0x32);

}
}var _0x5e7f58=new _0x58008c(_0x27c6e5),_0x2ac007=new _0x58008c(_0x27c6e5),_0x26e334=new _0x58008c(_0x27c6e5),_0x13c658=-0x1,_0x21723f=-0x1,_0x559b2b=-0x1,_0x4847f9=-0x1,_0x2d8b20=-0x1,_0x5b1f3a=-0x1,_0x332817=document['createElement']('div');
_0x332817['dir']='ltr';
_0x27a12f(_0x5e7f58,_0x1a688b(_0x1c55c8,'sans-serif'));
_0x27a12f(_0x2ac007,_0x1a688b(_0x1c55c8,'serif'));
_0x27a12f(_0x26e334,_0x1a688b(_0x1c55c8,'monospace'));
_0x332817['appendChild'](_0x5e7f58['a']);
_0x332817['appendChild'](_0x2ac007['a']);
_0x332817['appendChild'](_0x26e334['a']);
document['body']['appendChild'](_0x332817);
_0x4847f9=_0x5e7f58['a']['offsetWidth'];
_0x2d8b20=_0x2ac007['a']['offsetWidth'];
_0x5b1f3a=_0x26e334['a']['offsetWidth'];
_0x48aabb();
_0x19b53e(_0x5e7f58,function(_0x378e42){
_0x13c658=_0x378e42;
_0x403897();

});
_0x27a12f(_0x5e7f58,_0x1a688b(_0x1c55c8,'\x22'+_0x1c55c8['family']+'\x22,sans-serif'));
_0x19b53e(_0x2ac007,function(_0x12c271){
_0x21723f=_0x12c271;
_0x403897();

});
_0x27a12f(_0x2ac007,_0x1a688b(_0x1c55c8,'\x22'+_0x1c55c8['family']+'\x22,serif'));
_0x19b53e(_0x26e334,function(_0x20027a){
_0x559b2b=_0x20027a;
_0x403897();

});
_0x27a12f(_0x26e334,_0x1a688b(_0x1c55c8,'\x22'+_0x1c55c8['family']+'\x22,monospace'));

};
document['body']?_0x5553a7():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x18478e(){
document['removeEventListener']('DOMContentLoaded',_0x18478e);
_0x5553a7();

}):document['attachEvent']('onreadystatechange',function _0x1bd7ab(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x1bd7ab),_0x5553a7();

});

}
});

};
'object'===typeof module?module['exports']=_0x64fb0e:(window['FontFaceObserver']=_0x64fb0e,window['FontFaceObserver']['prototype']['load']=_0x64fb0e['prototype']['load']);

}());
(function(_0x4d9bd6){
var _0x56f5d5=function(){
var _0x3d8471=!![];
return function(_0xf5273c,_0x4f9cc4){
var _0x162789=_0x3d8471?function(){
if(_0x4f9cc4){
var _0x66dfe9=_0x4f9cc4['apply'](_0xf5273c,arguments);
_0x4f9cc4=null;
return _0x66dfe9;

}
}:function(){

};
_0x3d8471=![];
return _0x162789;

};

}();
var _0x2c94cf=_0x56f5d5(this,function(){
var _0x31f27d=function(){

};
var _0x4200f7=function(){
var _0x136768;
try{
_0x136768=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x40f35a){
_0x136768=window;

}return _0x136768;

};
var _0x165c77=_0x4200f7();
if(!_0x165c77['console']){
_0x165c77['console']=function(_0x1159d5){
var _0x27e997={

};
_0x27e997['log']=_0x1159d5;
_0x27e997['warn']=_0x1159d5;
_0x27e997['debug']=_0x1159d5;
_0x27e997['info']=_0x1159d5;
_0x27e997['error']=_0x1159d5;
_0x27e997['exception']=_0x1159d5;
_0x27e997['table']=_0x1159d5;
_0x27e997['trace']=_0x1159d5;
return _0x27e997;

}(_0x31f27d);

}else{
_0x165c77['console']['log']=_0x31f27d;
_0x165c77['console']['warn']=_0x31f27d;
_0x165c77['console']['debug']=_0x31f27d;
_0x165c77['console']['info']=_0x31f27d;
_0x165c77['console']['error']=_0x31f27d;
_0x165c77['console']['exception']=_0x31f27d;
_0x165c77['console']['table']=_0x31f27d;
_0x165c77['console']['trace']=_0x31f27d;

}
});
_0x2c94cf();
Number['prototype']['map']=function(_0x32a90e,_0x11d95e,_0x1027e3,_0x4cd7f2){
return _0x1027e3+(_0x4cd7f2-_0x1027e3)*((this-_0x32a90e)/(_0x11d95e-_0x32a90e));

};
Number['prototype']['limit']=function(_0x33d3e4,_0x2c8ed9){
return Math['min'](_0x2c8ed9,Math['max'](_0x33d3e4,this));

};
Number['prototype']['round']=function(_0x31a6f5){
_0x31a6f5=Math['pow'](0xa,_0x31a6f5||0x0);
return Math['round'](this*_0x31a6f5)/_0x31a6f5;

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
Array['prototype']['erase']=function(_0x1d302f){
for(var _0x8e63ea=this['length'];
_0x8e63ea--;
)this[_0x8e63ea]===_0x1d302f&&this['splice'](_0x8e63ea,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x5207d2){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x45050d=Array['prototype']['slice']['call'](arguments,0x1),_0x744e5c=this,_0x2843c1=function(){

},_0x9bc456=function(){
return _0x744e5c['apply'](this instanceof _0x2843c1&&_0x5207d2?this:_0x5207d2,_0x45050d['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x2843c1['prototype']=this['prototype'];
_0x9bc456['prototype']=new _0x2843c1();
return _0x9bc456;

};
_0x4d9bd6['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x4d9bd6,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4d9bd6['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x39a4d4){
return'#'==_0x39a4d4['charAt'](0x0)?document['getElementById'](_0x39a4d4['substr'](0x1)):document['getElementsByTagName'](_0x39a4d4);

},'$new':function(_0x349775){
return document['createElement'](_0x349775);

},'copy':function(_0x125779){
if(!_0x125779||'object'!=typeof _0x125779||_0x125779 instanceof HTMLElement||_0x125779 instanceof ig['Class'])return _0x125779;
if(_0x125779 instanceof Array)for(var _0xc33a50=[],_0x25e366=0x0,_0x36f428=_0x125779['length'];
_0x25e366<_0x36f428;
_0x25e366++)_0xc33a50[_0x25e366]=ig['copy'](_0x125779[_0x25e366]);
else for(_0x25e366 in(_0xc33a50={

},_0x125779))_0xc33a50[_0x25e366]=ig['copy'](_0x125779[_0x25e366]);
return _0xc33a50;

},'merge':function(_0x5ce519,_0x342ca5){
for(var _0x20e686 in _0x342ca5){
var _0x4e3b99=_0x342ca5[_0x20e686];
if('object'!=typeof _0x4e3b99||_0x4e3b99 instanceof HTMLElement||_0x4e3b99 instanceof ig['Class']||null===_0x4e3b99)_0x5ce519[_0x20e686]=_0x4e3b99;
else{
if(!_0x5ce519[_0x20e686]||'object'!=typeof _0x5ce519[_0x20e686])_0x5ce519[_0x20e686]=_0x4e3b99 instanceof Array?[]:{

};
ig['merge'](_0x5ce519[_0x20e686],_0x4e3b99);

}
}return _0x5ce519;

},'ksort':function(_0x26507d){
if(!_0x26507d||'object'!=typeof _0x26507d)return[];
var _0x3d6cc8=[],_0x44308c=[],_0x4b8b92;
for(_0x4b8b92 in _0x26507d)_0x3d6cc8['push'](_0x4b8b92);
_0x3d6cc8['sort']();
for(_0x4b8b92=0x0;
_0x4b8b92<_0x3d6cc8['length'];
_0x4b8b92++)_0x44308c['push'](_0x26507d[_0x3d6cc8[_0x4b8b92]]);
return _0x44308c;

},'setVendorAttribute':function(_0x201a51,_0x40b6aa,_0x55f401){
var _0x23a44a=_0x40b6aa['charAt'](0x0)['toUpperCase']()+_0x40b6aa['substr'](0x1);
_0x201a51[_0x40b6aa]='undefined'!==typeof _0x201a51['imageSmoothingEnabled']?_0x201a51['ms'+_0x23a44a]=_0x201a51['moz'+_0x23a44a]=_0x201a51['o'+_0x23a44a]=_0x55f401:_0x201a51['ms'+_0x23a44a]=_0x201a51['moz'+_0x23a44a]=_0x201a51['webkit'+_0x23a44a]=_0x201a51['o'+_0x23a44a]=_0x55f401;

},'getVendorAttribute':function(_0x15d8e5,_0x17730f){
var _0x2d9815=_0x17730f['charAt'](0x0)['toUpperCase']()+_0x17730f['substr'](0x1);
return'undefined'!==typeof _0x15d8e5['imageSmoothingEnabled']?_0x15d8e5[_0x17730f]||_0x15d8e5['ms'+_0x2d9815]||_0x15d8e5['moz'+_0x2d9815]||_0x15d8e5['o'+_0x2d9815]:_0x15d8e5[_0x17730f]||_0x15d8e5['ms'+_0x2d9815]||_0x15d8e5['moz'+_0x2d9815]||_0x15d8e5['webkit'+_0x2d9815]||_0x15d8e5['o'+_0x2d9815];

},'normalizeVendorAttribute':function(_0x528c15,_0x1e058d){
var _0x48b3da=ig['getVendorAttribute'](_0x528c15,_0x1e058d);
!_0x528c15[_0x1e058d]&&_0x48b3da&&(_0x528c15[_0x1e058d]=_0x48b3da);

},'getImagePixels':function(_0x3d2965,_0x28537f,_0x29855d,_0x2568c9,_0x173aba){
var _0x5b0618=ig['$new']('canvas');
_0x5b0618['width']=_0x3d2965['width'];
_0x5b0618['height']=_0x3d2965['height'];
var _0x4e57e8=_0x5b0618['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5b0618,_0x4e57e8);
var _0xee70b9=ig['getVendorAttribute'](_0x4e57e8,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x4e57e8,'getImageDataHD');
var _0x22947a=_0x3d2965['width']/_0xee70b9,_0x4c24b5=_0x3d2965['height']/_0xee70b9;
_0x5b0618['width']=Math['ceil'](_0x22947a);
_0x5b0618['height']=Math['ceil'](_0x4c24b5);
_0x4e57e8['drawImage'](_0x3d2965,0x0,0x0,_0x22947a,_0x4c24b5);
return 0x1===_0xee70b9?_0x4e57e8['getImageData'](_0x28537f,_0x29855d,_0x2568c9,_0x173aba):_0x4e57e8['getImageDataHD'](_0x28537f,_0x29855d,_0x2568c9,_0x173aba);

},'module':function(_0x40734c){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x40734c]&&ig['modules'][_0x40734c]['body'])throw'Module\x20\x27'+_0x40734c+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x40734c,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x40734c]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x36e2e6){
ig['_current']['body']=_0x36e2e6;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x178c85){
ig['resources']['push'](_0x178c85);

},'setNocache':function(_0x4a53c3){
ig['nocache']=_0x4a53c3?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x17719d,_0x73106){
ig['modules'][_0x17719d]={
'name':_0x17719d,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0xac546f=ig['prefix']+ig['lib']+_0x17719d['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x5097f8=ig['$new']('script');
_0x5097f8['type']='text/javascript';
_0x5097f8['src']=_0xac546f;
_0x5097f8['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x5097f8['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x17719d+'\x20at\x20'+_0xac546f+'\x20required\x20from\x20'+_0x73106;

};
ig['$']('head')[0x0]['appendChild'](_0x5097f8);

},'_execModules':function(){
for(var _0x182b70=!0x1,_0x4529a6=0x0;
_0x4529a6<ig['_loadQueue']['length'];
_0x4529a6++){
for(var _0x136bc8=ig['_loadQueue'][_0x4529a6],_0x5ea66=!0x0,_0x1c76a6=0x0;
_0x1c76a6<_0x136bc8['requires']['length'];
_0x1c76a6++){
var _0x1b7525=_0x136bc8['requires'][_0x1c76a6];
ig['modules'][_0x1b7525]?ig['modules'][_0x1b7525]['loaded']||(_0x5ea66=!0x1):(_0x5ea66=!0x1,ig['_loadScript'](_0x1b7525,_0x136bc8['name']));

}_0x5ea66&&_0x136bc8['body']&&(ig['_loadQueue']['splice'](_0x4529a6,0x1),_0x136bc8['loaded']=!0x0,_0x136bc8['body'](),_0x182b70=!0x0,_0x4529a6--);

}if(_0x182b70)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x182b70=[];
for(_0x4529a6=0x0;
_0x4529a6<ig['_loadQueue']['length'];
_0x4529a6++){
_0x5ea66=[];
_0x1b7525=ig['_loadQueue'][_0x4529a6]['requires'];
for(_0x1c76a6=0x0;
_0x1c76a6<_0x1b7525['length'];
_0x1c76a6++)_0x136bc8=ig['modules'][_0x1b7525[_0x1c76a6]],(!_0x136bc8||!_0x136bc8['loaded'])&&_0x5ea66['push'](_0x1b7525[_0x1c76a6]);
_0x182b70['push'](ig['_loadQueue'][_0x4529a6]['name']+'\x20(requires:\x20'+_0x5ea66['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x182b70['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x4d9bd6['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x4d9bd6['innerWidth'],'height':_0x4d9bd6['innerHeight']
};
ig['ua']['screen']={
'width':_0x4d9bd6['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4d9bd6['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x4d9bd6||_0x4d9bd6['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4d9bd6['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x4d9bd6,'requestAnimationFrame');
if(_0x4d9bd6['requestAnimationFrame']){
var _0xd529a5=0x1,_0x600dd={

};
_0x4d9bd6['ig']['setAnimation']=function(_0x46ffef,_0x1b1abc){
var _0x18a4d9=_0xd529a5++;
_0x600dd[_0x18a4d9]=!0x0;
var _0x2386b2=function(){
_0x600dd[_0x18a4d9]&&(_0x4d9bd6['requestAnimationFrame'](_0x2386b2,_0x1b1abc),_0x46ffef());

};
_0x4d9bd6['requestAnimationFrame'](_0x2386b2,_0x1b1abc);
return _0x18a4d9;

};
_0x4d9bd6['ig']['clearAnimation']=function(_0x47e59f){
delete _0x600dd[_0x47e59f];

};

}else _0x4d9bd6['ig']['setAnimation']=function(_0xb3552e){
return _0x4d9bd6['setInterval'](_0xb3552e,0x3e8/0x3c);

},_0x4d9bd6['ig']['clearAnimation']=function(_0x2f0bdf){
_0x4d9bd6['clearInterval'](_0x2f0bdf);

};
var _0xb148e0=!0x1,_0x72f1f=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x242a88=0x0;
_0x4d9bd6['ig']['Class']=function(){

};
var _0x3600c4=function(_0x1a6bd3){
var _0x57e8e7=this['prototype'],_0x451ec6={

},_0x5f7ef9;
for(_0x5f7ef9 in _0x1a6bd3)'function'==typeof _0x1a6bd3[_0x5f7ef9]&&'function'==typeof _0x57e8e7[_0x5f7ef9]&&_0x72f1f['test'](_0x1a6bd3[_0x5f7ef9])?(_0x451ec6[_0x5f7ef9]=_0x57e8e7[_0x5f7ef9],_0x57e8e7[_0x5f7ef9]=function(_0x3e9502,_0x2f6763){
return function(){
var _0x18791d=this['parent'];
this['parent']=_0x451ec6[_0x3e9502];
var _0x20aef2=_0x2f6763['apply'](this,arguments);
this['parent']=_0x18791d;
return _0x20aef2;

};

}(_0x5f7ef9,_0x1a6bd3[_0x5f7ef9])):_0x57e8e7[_0x5f7ef9]=_0x1a6bd3[_0x5f7ef9];

};
_0x4d9bd6['ig']['Class']['extend']=function(_0x511280){
function _0x28bc07(){
if(!_0xb148e0){
if(this['staticInstantiate']){
var _0x27e4ab=this['staticInstantiate']['apply'](this,arguments);
if(_0x27e4ab)return _0x27e4ab;

}for(var _0x6a06d8 in this)'object'==typeof this[_0x6a06d8]&&(this[_0x6a06d8]=ig['copy'](this[_0x6a06d8]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x32d649=this['prototype'];
_0xb148e0=!0x0;
var _0x5793de=new this();
_0xb148e0=!0x1;
for(var _0x28b3a1 in _0x511280)_0x5793de[_0x28b3a1]='function'==typeof _0x511280[_0x28b3a1]&&'function'==typeof _0x32d649[_0x28b3a1]&&_0x72f1f['test'](_0x511280[_0x28b3a1])?function(_0x222d8b,_0x24d27c){
return function(){
var _0x1c798a=this['parent'];
this['parent']=_0x32d649[_0x222d8b];
var _0x1a2e0e=_0x24d27c['apply'](this,arguments);
this['parent']=_0x1c798a;
return _0x1a2e0e;

};

}(_0x28b3a1,_0x511280[_0x28b3a1]):_0x511280[_0x28b3a1];
_0x28bc07['prototype']=_0x5793de;
_0x28bc07['prototype']['constructor']=_0x28bc07;
_0x28bc07['extend']=_0x4d9bd6['ig']['Class']['extend'];
_0x28bc07['inject']=_0x3600c4;
_0x28bc07['classId']=_0x5793de['classId']=++_0x242a88;
return _0x28bc07;

};
_0x4d9bd6['ImpactMixin']&&ig['merge'](ig,_0x4d9bd6['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x37f033){
return ig['Image']['cache'][_0x37f033]||null;

},'init':function(_0x26dced){
this['path']=_0x26dced;
this['load']();

},'load':function(_0xfdfb66){
this['loaded']?_0xfdfb66&&_0xfdfb66(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0xfdfb66||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x190fb0){
var _0x5d53d9=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x107ce7=this['width']*_0x190fb0,_0x2e2c78=this['height']*_0x190fb0,_0x5eda04=ig['$new']('canvas');
_0x5eda04['width']=_0x107ce7;
_0x5eda04['height']=_0x2e2c78;
for(var _0x5cea38=_0x5eda04['getContext']('2d'),_0x3ade7d=_0x5cea38['getImageData'](0x0,0x0,_0x107ce7,_0x2e2c78),_0x10d4ca=0x0;
_0x10d4ca<_0x2e2c78;
_0x10d4ca++)for(var _0x770ef8=0x0;
_0x770ef8<_0x107ce7;
_0x770ef8++){
var _0x48397d=0x4*(Math['floor'](_0x10d4ca/_0x190fb0)*this['width']+Math['floor'](_0x770ef8/_0x190fb0)),_0x46dfe3=0x4*(_0x10d4ca*_0x107ce7+_0x770ef8);
_0x3ade7d['data'][_0x46dfe3]=_0x5d53d9['data'][_0x48397d];
_0x3ade7d['data'][_0x46dfe3+0x1]=_0x5d53d9['data'][_0x48397d+0x1];
_0x3ade7d['data'][_0x46dfe3+0x2]=_0x5d53d9['data'][_0x48397d+0x2];
_0x3ade7d['data'][_0x46dfe3+0x3]=_0x5d53d9['data'][_0x48397d+0x3];

}_0x5cea38['putImageData'](_0x3ade7d,0x0,0x0);
this['data']=_0x5eda04;

},'draw':function(_0x23a130,_0x145702,_0x48cbf2,_0xdbf4f2,_0x25624c,_0x18bbaa){
if(this['loaded']){
var _0x1a2ab5=ig['system']['scale'];
_0x25624c=(_0x25624c?_0x25624c:this['width'])*_0x1a2ab5;
_0x18bbaa=(_0x18bbaa?_0x18bbaa:this['height'])*_0x1a2ab5;
ig['system']['context']['drawImage'](this['data'],_0x48cbf2?_0x48cbf2*_0x1a2ab5:0x0,_0xdbf4f2?_0xdbf4f2*_0x1a2ab5:0x0,_0x25624c,_0x18bbaa,ig['system']['getDrawPos'](_0x23a130),ig['system']['getDrawPos'](_0x145702),_0x25624c,_0x18bbaa);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x26d61c,_0xd7f6db,_0x29e181,_0x3ede2b,_0x4fb25a,_0x49bce5,_0x880dab){
_0x4fb25a=_0x4fb25a?_0x4fb25a:_0x3ede2b;
if(this['loaded']&&!(_0x3ede2b>this['width']||_0x4fb25a>this['height'])){
var _0x3a2dfa=ig['system']['scale'],_0x1d9c32=Math['floor'](_0x3ede2b*_0x3a2dfa),_0x7fc54d=Math['floor'](_0x4fb25a*_0x3a2dfa),_0x62df91=_0x49bce5?-0x1:0x1,_0x5c5b54=_0x880dab?-0x1:0x1;
if(_0x49bce5||_0x880dab)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x62df91,_0x5c5b54);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x29e181*_0x3ede2b)%this['width']*_0x3a2dfa,Math['floor'](_0x29e181*_0x3ede2b/this['width'])*_0x4fb25a*_0x3a2dfa,_0x1d9c32,_0x7fc54d,ig['system']['getDrawPos'](_0x26d61c)*_0x62df91-(_0x49bce5?_0x1d9c32:0x0),ig['system']['getDrawPos'](_0xd7f6db)*_0x5c5b54-(_0x880dab?_0x7fc54d:0x0),_0x1d9c32,_0x7fc54d);
(_0x49bce5||_0x880dab)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x5efcd3 in ig['Image']['cache'])ig['Image']['cache'][_0x5efcd3]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4d8771){
this['_loadMetrics'](this['data']);
this['parent'](_0x4d8771);

},'widthForString':function(_0x3e7173){
if(-0x1!==_0x3e7173['indexOf']('\x0a')){
_0x3e7173=_0x3e7173['split']('\x0a');
for(var _0x170f1f=0x0,_0x50afc7=0x0;
_0x50afc7<_0x3e7173['length'];
_0x50afc7++)_0x170f1f=Math['max'](_0x170f1f,this['_widthForLine'](_0x3e7173[_0x50afc7]));
return _0x170f1f;

}return this['_widthForLine'](_0x3e7173);

},'_widthForLine':function(_0x1df111){
for(var _0x1c1d7b=0x0,_0x2ce2fd=0x0;
_0x2ce2fd<_0x1df111['length'];
_0x2ce2fd++)_0x1c1d7b+=this['widthMap'][_0x1df111['charCodeAt'](_0x2ce2fd)-this['firstChar']]+this['letterSpacing'];
return _0x1c1d7b;

},'heightForString':function(_0x388c87){
return _0x388c87['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x10aeef,_0x33f5fc,_0x1f0697,_0x28a056){
'string'!=typeof _0x10aeef&&(_0x10aeef=_0x10aeef['toString']());
if(-0x1!==_0x10aeef['indexOf']('\x0a')){
_0x10aeef=_0x10aeef['split']('\x0a');
for(var _0x3066f4=this['height']+this['lineSpacing'],_0x49daea=0x0;
_0x49daea<_0x10aeef['length'];
_0x49daea++)this['draw'](_0x10aeef[_0x49daea],_0x33f5fc,_0x1f0697+_0x49daea*_0x3066f4,_0x28a056);

}else{
if(_0x28a056==ig['Font']['ALIGN']['RIGHT']||_0x28a056==ig['Font']['ALIGN']['CENTER'])_0x49daea=this['_widthForLine'](_0x10aeef),_0x33f5fc-=_0x28a056==ig['Font']['ALIGN']['CENTER']?_0x49daea/0x2:_0x49daea;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x49daea=0x0;
_0x49daea<_0x10aeef['length'];
_0x49daea++)_0x28a056=_0x10aeef['charCodeAt'](_0x49daea),_0x33f5fc+=this['_drawChar'](_0x28a056-this['firstChar'],_0x33f5fc,_0x1f0697);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x10aeef['length'];

}
},'_drawChar':function(_0x58a86c,_0x3a82f7,_0x1b9d97){
if(!this['loaded']||0x0>_0x58a86c||_0x58a86c>=this['indices']['length'])return 0x0;
var _0x594580=ig['system']['scale'],_0xbb70fb=this['widthMap'][_0x58a86c]*_0x594580,_0x5e22d0=(this['height']-0x2)*_0x594580;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x58a86c]*_0x594580,0x0,_0xbb70fb,_0x5e22d0,ig['system']['getDrawPos'](_0x3a82f7),ig['system']['getDrawPos'](_0x1b9d97),_0xbb70fb,_0x5e22d0);
return this['widthMap'][_0x58a86c]+this['letterSpacing'];

},'_loadMetrics':function(_0x54620c){
this['height']=_0x54620c['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x101101=ig['getImagePixels'](_0x54620c,0x0,_0x54620c['height']-0x1,_0x54620c['width'],0x1),_0x3feef1=0x0,_0x2f719d=0x0,_0x920b89=0x0;
_0x920b89<_0x54620c['width'];
_0x920b89++){
var _0x308007=0x4*_0x920b89+0x3;
0x7f<_0x101101['data'][_0x308007]?_0x2f719d++:0x80>_0x101101['data'][_0x308007]&&_0x2f719d&&(this['widthMap']['push'](_0x2f719d),this['indices']['push'](_0x920b89-_0x2f719d),_0x3feef1++,_0x2f719d=0x0);

}this['widthMap']['push'](_0x2f719d);
this['indices']['push'](_0x920b89-_0x2f719d);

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
for(var _0x3e46a5=new Audio(),_0x2d3324=0x0;
_0x2d3324<ig['Sound']['use']['length'];
_0x2d3324++){
var _0x2f9730=ig['Sound']['use'][_0x2d3324];
if(_0x3e46a5['canPlayType'](_0x2f9730['mime'])){
this['format']=_0x2f9730;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x20698b,_0x5232c7,_0x1a7ca2){
var _0x28cacc=ig['prefix']+_0x20698b['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x20698b]){
if(_0x5232c7&&this['clips'][_0x20698b]['length']<ig['Sound']['channels'])for(_0x5232c7=this['clips'][_0x20698b]['length'];
_0x5232c7<ig['Sound']['channels'];
_0x5232c7++){
var _0x328144=new Audio(_0x28cacc);
_0x328144['load']();
this['clips'][_0x20698b]['push'](_0x328144);

}return this['clips'][_0x20698b][0x0];

}var _0x17fcad=new Audio(_0x28cacc);
_0x1a7ca2&&(_0x17fcad['addEventListener']('canplaythrough',function _0x46d5f2(_0xa07b5d){
_0x17fcad['removeEventListener']('canplaythrough',_0x46d5f2,!0x1);
_0x1a7ca2(_0x20698b,!0x0,_0xa07b5d);

},!0x1),_0x17fcad['addEventListener']('error',function(_0x119481){
_0x1a7ca2(_0x20698b,!0x1,_0x119481);

},!0x1));
_0x17fcad['preload']='auto';
_0x17fcad['load']();
this['clips'][_0x20698b]=[_0x17fcad];
if(_0x5232c7)for(_0x5232c7=0x1;
_0x5232c7<ig['Sound']['channels'];
_0x5232c7++)_0x328144=new Audio(_0x28cacc),_0x328144['load'](),this['clips'][_0x20698b]['push'](_0x328144);
return _0x17fcad;

},'get':function(_0x3c439e){
_0x3c439e=this['clips'][_0x3c439e];
for(var _0x205606=0x0,_0x447ed1;
_0x447ed1=_0x3c439e[_0x205606++];
)if(_0x447ed1['paused']||_0x447ed1['ended'])return _0x447ed1['ended']&&(_0x447ed1['currentTime']=0x0),_0x447ed1;
_0x3c439e[0x0]['pause']();
_0x3c439e[0x0]['currentTime']=0x0;
return _0x3c439e[0x0];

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

},'add':function(_0x4b4c87,_0x1d709f){
if(ig['Sound']['enabled']){
var _0x519c06=ig['soundManager']['load'](_0x4b4c87 instanceof ig['Sound']?_0x4b4c87['path']:_0x4b4c87,!0x1);
_0x519c06['loop']=this['_loop'];
_0x519c06['volume']=this['_volume'];
_0x519c06['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x519c06);
_0x1d709f&&(this['namedTracks'][_0x1d709f]=_0x519c06);
this['currentTrack']||(this['currentTrack']=_0x519c06);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x1a7f3b){
if(_0x1a7f3b&&this['namedTracks'][_0x1a7f3b])_0x1a7f3b=this['namedTracks'][_0x1a7f3b],_0x1a7f3b!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x1a7f3b);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x3cf1af){
this['_loop']=_0x3cf1af;
for(var _0x484afb in this['tracks'])this['tracks'][_0x484afb]['loop']=_0x3cf1af;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x28f2a2){
this['_volume']=_0x28f2a2['limit'](0x0,0x1);
for(var _0x3c0607 in this['tracks'])this['tracks'][_0x3c0607]['volume']=this['_volume'];

},'fadeOut':function(_0x4ac8cc){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x4ac8cc),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x56539a=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x56539a?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x56539a;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x5e547a,_0x5d9f69){
this['path']=_0x5e547a;
this['multiChannel']=!0x1!==_0x5d9f69;
this['load']();

},'load':function(_0x56f887){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x56f887):ig['addResource'](this):_0x56f887&&_0x56f887(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x432b44,_0x387e20){
this['gameClass']=_0x432b44;
this['resources']=_0x387e20;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x558fa0=0x0;
_0x558fa0<this['resources']['length'];
_0x558fa0++)this['_unloaded']['push'](this['resources'][_0x558fa0]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x2d0d41=0x0;
_0x2d0d41<this['resources']['length'];
_0x2d0d41++)this['loadResource'](this['resources'][_0x2d0d41]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x589726){
_0x589726['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x58c8a3,_0x462029){
if(_0x462029)this['_unloaded']['erase'](_0x58c8a3);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x58c8a3;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x3fb410){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x3fb410||0x0;

},'set':function(_0x506bc4){
this['target']=_0x506bc4||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x545e33=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x545e33;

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
var _0x31b78a=Date['now']();
ig['Timer']['time']+=Math['min']((_0x31b78a-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x31b78a;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x17902b,_0x28543a,_0x1e71bf,_0xbc4dbd,_0x259993){
this['fps']=_0x28543a;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x17902b);
this['resize'](_0x1e71bf,_0xbc4dbd,_0x259993);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x4492e7,_0x1c41c4,_0x182fb9){
this['width']=_0x4492e7;
this['height']=_0x1c41c4;
this['scale']=_0x182fb9||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x1b6efa){
this['running']?this['newGameClass']=_0x1b6efa:this['setGameNow'](_0x1b6efa);

},'setGameNow':function(_0x5a428f){
ig['game']=new _0x5a428f();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x6c4c6e){
if('function'==typeof _0x6c4c6e['run'])this['delegate']=_0x6c4c6e,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0xc515fe){
this['context']['fillStyle']=_0xc515fe;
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
'AUTHENTIC':function(_0x1e623e){
return Math['round'](_0x1e623e)*this['scale'];

},'SMOOTH':function(_0x408d4e){
return Math['round'](_0x408d4e*this['scale']);

},'SUBPIXEL':function(_0x15c9b5){
return _0x15c9b5*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x1d62df,_0x3a213e){
ig['setVendorAttribute'](_0x3a213e,'imageSmoothingEnabled',!0x1);
_0x1d62df['style']['imageRendering']='-moz-crisp-edges';
_0x1d62df['style']['imageRendering']='-o-crisp-edges';
_0x1d62df['style']['imageRendering']='-webkit-optimize-contrast';
_0x1d62df['style']['imageRendering']='crisp-edges';
_0x1d62df['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1b33d7,_0x3743bc){
ig['setVendorAttribute'](_0x3743bc,'imageSmoothingEnabled',!0x0);
_0x1b33d7['style']['imageRendering']='';
_0x1b33d7['style']['msInterpolationMode']='';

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
var _0x2e5f2c=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x2e5f2c,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x2e5f2c,!0x1);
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

},'mousewheel':function(_0x559a49){
var _0x320abf=this['bindings'][0x0<(_0x559a49['wheelDelta']?_0x559a49['wheelDelta']:-0x1*_0x559a49['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x320abf&&(this['actions'][_0x320abf]=!0x0,this['presses'][_0x320abf]=!0x0,this['delayedKeyup'][_0x320abf]=!0x0,_0x559a49['stopPropagation'](),_0x559a49['preventDefault']());

},'mousemove':function(_0x55a636){
var _0x352ea1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x352ea1=ig['system']['scale']*(_0x352ea1/ ig['system']['realWidth']),_0x49ea6f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x49ea6f=ig['system']['canvas']['getBoundingClientRect']());
_0x55a636=_0x55a636['touches']?_0x55a636['touches'][0x0]:_0x55a636;
this['mouse']['x']=(_0x55a636['clientX']-_0x49ea6f['left'])/_0x352ea1;
this['mouse']['y']=(_0x55a636['clientY']-_0x49ea6f['top'])/_0x352ea1;

},'contextmenu':function(_0x3fa062){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x3fa062['stopPropagation'](),_0x3fa062['preventDefault']());

},'keydown':function(_0x301e14){
var _0xc81c73=_0x301e14['target']['tagName'];
if(!('INPUT'==_0xc81c73||'TEXTAREA'==_0xc81c73))if(_0xc81c73='keydown'==_0x301e14['type']?_0x301e14['keyCode']:0x2==_0x301e14['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x301e14['type']||'mousedown'==_0x301e14['type'])&&this['mousemove'](_0x301e14),_0xc81c73=this['bindings'][_0xc81c73])this['actions'][_0xc81c73]=!0x0,this['locks'][_0xc81c73]||(this['presses'][_0xc81c73]=!0x0,this['locks'][_0xc81c73]=!0x0),_0x301e14['stopPropagation'](),_0x301e14['preventDefault']();

},'keyup':function(_0x39f724){
var _0x11749a=_0x39f724['target']['tagName'];
if(!('INPUT'==_0x11749a||'TEXTAREA'==_0x11749a))if(_0x11749a=this['bindings']['keyup'==_0x39f724['type']?_0x39f724['keyCode']:0x2==_0x39f724['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x11749a]=!0x0,_0x39f724['stopPropagation'](),_0x39f724['preventDefault']();

},'devicemotion':function(_0x2c50d5){
this['accel']=_0x2c50d5['accelerationIncludingGravity'];

},'bind':function(_0x1f145d,_0xd4ca75){
0x0>_0x1f145d?this['initMouse']():0x0<_0x1f145d&&this['initKeyboard']();
this['bindings'][_0x1f145d]=_0xd4ca75;

},'bindTouch':function(_0x12a853,_0x486f2d){
var _0x3c3688=ig['$'](_0x12a853),_0x5943f4=this;
_0x3c3688['addEventListener']('touchstart',function(_0x34035c){
_0x5943f4['touchStart'](_0x34035c,_0x486f2d);

},!0x1);
_0x3c3688['addEventListener']('touchend',function(_0x2559a0){
_0x5943f4['touchEnd'](_0x2559a0,_0x486f2d);

},!0x1);
_0x3c3688['addEventListener']('MSPointerDown',function(_0x3c8267){
_0x5943f4['touchStart'](_0x3c8267,_0x486f2d);

},!0x1);
_0x3c3688['addEventListener']('MSPointerUp',function(_0x5c652f){
_0x5943f4['touchEnd'](_0x5c652f,_0x486f2d);

},!0x1);

},'unbind':function(_0x4822be){
this['delayedKeyup'][this['bindings'][_0x4822be]]=!0x0;
this['bindings'][_0x4822be]=null;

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

},'state':function(_0x4901b5){
return this['actions'][_0x4901b5];

},'pressed':function(_0x51e02a){
return this['presses'][_0x51e02a];

},'released':function(_0x16b744){
return!!this['delayedKeyup'][_0x16b744];

},'clearPressed':function(){
for(var _0x233f8d in this['delayedKeyup'])this['actions'][_0x233f8d]=!0x1,this['locks'][_0x233f8d]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x13d0fc,_0x11de30){
this['actions'][_0x11de30]=!0x0;
this['presses'][_0x11de30]=!0x0;
_0x13d0fc['stopPropagation']();
_0x13d0fc['preventDefault']();
return!0x1;

},'touchEnd':function(_0x46ccd0,_0x218ded){
this['delayedKeyup'][_0x218ded]=!0x0;
_0x46ccd0['stopPropagation']();
_0x46ccd0['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x2a6069,_0x2a3b66,_0x2c22ef,_0x17cd63,_0xf3b592,_0x368edb,_0x41e4d9){
ig['system']=new ig['System'](_0x2a6069,_0x2c22ef,_0x17cd63,_0xf3b592,_0x368edb||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x41e4d9||ig['Loader'])(_0x2a3b66,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x256a29,_0x39b1ff,_0x431910){
this['width']=_0x39b1ff;
this['height']=_0x431910;
this['image']=new ig['Image'](_0x256a29);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3235a2,_0x522a8e,_0x59afaa,_0x5d2eec){
this['sheet']=_0x3235a2;
this['pivot']={
'x':_0x3235a2['width']/0x2,'y':_0x3235a2['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x522a8e;
this['sequence']=_0x59afaa;
this['stop']=!!_0x5d2eec;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x5e3d43){
this['timer']['set'](this['frameTime']*-_0x5e3d43-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x35acea=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x35acea/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x35acea%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x2867a7,_0x247f46){
var _0x518a0a=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x2867a7>ig['system']['width']||_0x247f46>ig['system']['height']||(0x0>_0x2867a7+_0x518a0a||0x0>_0x247f46+_0x518a0a)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x2867a7,_0x247f46,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x2867a7+this['pivot']['x']),ig['system']['getDrawPos'](_0x247f46+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x1abb30,_0x2a5959,_0x17f7ef){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x1abb30;
this['pos']['y']=this['last']['y']=_0x2a5959;
ig['merge'](this,_0x17f7ef);

},'reset':function(_0x3c9650,_0x133afb,_0xf5baa7){
var _0x2ba2c4=this['constructor']['prototype'];
this['pos']['x']=_0x3c9650;
this['pos']['y']=_0x133afb;
this['last']['x']=_0x3c9650;
this['last']['y']=_0x133afb;
this['vel']['x']=_0x2ba2c4['vel']['x'];
this['vel']['y']=_0x2ba2c4['vel']['y'];
this['accel']['x']=_0x2ba2c4['accel']['x'];
this['accel']['y']=_0x2ba2c4['accel']['y'];
this['health']=_0x2ba2c4['health'];
this['_killed']=_0x2ba2c4['_killed'];
this['standing']=_0x2ba2c4['standing'];
this['type']=_0x2ba2c4['type'];
this['checkAgainst']=_0x2ba2c4['checkAgainst'];
this['collides']=_0x2ba2c4['collides'];
ig['merge'](this,_0xf5baa7);

},'addAnim':function(_0x1ef20c,_0x35ba37,_0x425e5c,_0x365688){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x1ef20c+'\x20to.';
_0x35ba37=new ig['Animation'](this['animSheet'],_0x35ba37,_0x425e5c,_0x365688);
this['anims'][_0x1ef20c]=_0x35ba37;
this['currentAnim']||(this['currentAnim']=_0x35ba37);
return _0x35ba37;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x87a83d=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x87a83d);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x34b85c,_0x3171de,_0x2dfaf2,_0x75885b){
return _0x3171de?(_0x34b85c+_0x3171de*ig['system']['tick'])['limit'](-_0x75885b,_0x75885b):_0x2dfaf2?(_0x3171de=_0x2dfaf2*ig['system']['tick'],0x0<_0x34b85c-_0x3171de?_0x34b85c-_0x3171de:0x0>_0x34b85c+_0x3171de?_0x34b85c+_0x3171de:0x0):_0x34b85c['limit'](-_0x75885b,_0x75885b);

},'handleMovementTrace':function(_0x325daf){
this['standing']=!0x1;
_0x325daf['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x325daf['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x325daf['collision']['slope']){
var _0x201d91=_0x325daf['collision']['slope'];
if(0x0<this['bounciness']){
var _0x3bed54=this['vel']['x']*_0x201d91['nx']+this['vel']['y']*_0x201d91['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x201d91['nx']*_0x3bed54)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x201d91['ny']*_0x3bed54)*this['bounciness'];

}else _0x3bed54=(this['vel']['x']*_0x201d91['x']+this['vel']['y']*_0x201d91['y'])/(_0x201d91['x']*_0x201d91['x']+_0x201d91['y']*_0x201d91['y']),this['vel']['x']=_0x201d91['x']*_0x3bed54,this['vel']['y']=_0x201d91['y']*_0x3bed54,_0x201d91=Math['atan2'](_0x201d91['x'],_0x201d91['y']),_0x201d91>this['slopeStanding']['min']&&_0x201d91<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x325daf['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);
this['_killed']=!0x0;

},'receiveDamage':function(_0x56797d){
this['health']-=_0x56797d;

},'touches':function(_0x147b45){
return!(this['pos']['x']>=_0x147b45['pos']['x']+_0x147b45['size']['x']||this['pos']['x']+this['size']['x']<=_0x147b45['pos']['x']||this['pos']['y']>=_0x147b45['pos']['y']+_0x147b45['size']['y']||this['pos']['y']+this['size']['y']<=_0x147b45['pos']['y']);

},'distanceTo':function(_0xda0a0d){
var _0x2e0f34=this['pos']['x']+this['size']['x']/0x2-(_0xda0a0d['pos']['x']+_0xda0a0d['size']['x']/0x2);
_0xda0a0d=this['pos']['y']+this['size']['y']/0x2-(_0xda0a0d['pos']['y']+_0xda0a0d['size']['y']/0x2);
return Math['sqrt'](_0x2e0f34*_0x2e0f34+_0xda0a0d*_0xda0a0d);

},'angleTo':function(_0x31dec1){
return Math['atan2'](_0x31dec1['pos']['y']+_0x31dec1['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x31dec1['pos']['x']+_0x31dec1['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x51a856,_0x547842){
_0x51a856['checkAgainst']&_0x547842['type']&&_0x51a856['check'](_0x547842);
_0x547842['checkAgainst']&_0x51a856['type']&&_0x547842['check'](_0x51a856);
_0x51a856['collides']&&_0x547842['collides']&&_0x51a856['collides']+_0x547842['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x51a856,_0x547842);

};
ig['Entity']['solveCollision']=function(_0x9f3777,_0x34f39f){
var _0x2ad220=null;
if(_0x9f3777['collides']==ig['Entity']['COLLIDES']['LITE']||_0x34f39f['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2ad220=_0x9f3777;
else if(_0x34f39f['collides']==ig['Entity']['COLLIDES']['LITE']||_0x9f3777['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2ad220=_0x34f39f;
_0x9f3777['last']['x']+_0x9f3777['size']['x']>_0x34f39f['last']['x']&&_0x9f3777['last']['x']<_0x34f39f['last']['x']+_0x34f39f['size']['x']?(_0x9f3777['last']['y']<_0x34f39f['last']['y']?ig['Entity']['seperateOnYAxis'](_0x9f3777,_0x34f39f,_0x2ad220):ig['Entity']['seperateOnYAxis'](_0x34f39f,_0x9f3777,_0x2ad220),_0x9f3777['collideWith'](_0x34f39f,'y'),_0x34f39f['collideWith'](_0x9f3777,'y')):_0x9f3777['last']['y']+_0x9f3777['size']['y']>_0x34f39f['last']['y']&&_0x9f3777['last']['y']<_0x34f39f['last']['y']+_0x34f39f['size']['y']&&(_0x9f3777['last']['x']<_0x34f39f['last']['x']?ig['Entity']['seperateOnXAxis'](_0x9f3777,_0x34f39f,_0x2ad220):ig['Entity']['seperateOnXAxis'](_0x34f39f,_0x9f3777,_0x2ad220),_0x9f3777['collideWith'](_0x34f39f,'x'),_0x34f39f['collideWith'](_0x9f3777,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x57ca1b,_0x257989,_0x37d455){
var _0x5de826=_0x57ca1b['pos']['x']+_0x57ca1b['size']['x']-_0x257989['pos']['x'];
_0x37d455?(_0x37d455['vel']['x']=-_0x37d455['vel']['x']*_0x37d455['bounciness']+(_0x57ca1b===_0x37d455?_0x257989:_0x57ca1b)['vel']['x'],_0x257989=ig['game']['collisionMap']['trace'](_0x37d455['pos']['x'],_0x37d455['pos']['y'],_0x37d455==_0x57ca1b?-_0x5de826:_0x5de826,0x0,_0x37d455['size']['x'],_0x37d455['size']['y']),_0x37d455['pos']['x']=_0x257989['pos']['x']):(_0x37d455=(_0x57ca1b['vel']['x']-_0x257989['vel']['x'])/0x2,_0x57ca1b['vel']['x']=-_0x37d455,_0x257989['vel']['x']=_0x37d455,_0x37d455=ig['game']['collisionMap']['trace'](_0x57ca1b['pos']['x'],_0x57ca1b['pos']['y'],-_0x5de826/0x2,0x0,_0x57ca1b['size']['x'],_0x57ca1b['size']['y']),_0x57ca1b['pos']['x']=Math['floor'](_0x37d455['pos']['x']),_0x57ca1b=ig['game']['collisionMap']['trace'](_0x257989['pos']['x'],_0x257989['pos']['y'],_0x5de826/0x2,0x0,_0x257989['size']['x'],_0x257989['size']['y']),_0x257989['pos']['x']=Math['ceil'](_0x57ca1b['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x519602,_0x23a3c4,_0x4bf5eb){
var _0x3f40d3=_0x519602['pos']['y']+_0x519602['size']['y']-_0x23a3c4['pos']['y'];
if(_0x4bf5eb){
_0x23a3c4=_0x519602===_0x4bf5eb?_0x23a3c4:_0x519602;
_0x4bf5eb['vel']['y']=-_0x4bf5eb['vel']['y']*_0x4bf5eb['bounciness']+_0x23a3c4['vel']['y'];
var _0x409afc=0x0;
_0x4bf5eb==_0x519602&&Math['abs'](_0x4bf5eb['vel']['y']-_0x23a3c4['vel']['y'])<_0x4bf5eb['minBounceVelocity']&&(_0x4bf5eb['standing']=!0x0,_0x409afc=_0x23a3c4['vel']['x']*ig['system']['tick']);
_0x519602=ig['game']['collisionMap']['trace'](_0x4bf5eb['pos']['x'],_0x4bf5eb['pos']['y'],_0x409afc,_0x4bf5eb==_0x519602?-_0x3f40d3:_0x3f40d3,_0x4bf5eb['size']['x'],_0x4bf5eb['size']['y']);
_0x4bf5eb['pos']['y']=_0x519602['pos']['y'];
_0x4bf5eb['pos']['x']=_0x519602['pos']['x'];

}else ig['game']['gravity']&&(_0x23a3c4['standing']||0x0<_0x519602['vel']['y'])?(_0x4bf5eb=ig['game']['collisionMap']['trace'](_0x519602['pos']['x'],_0x519602['pos']['y'],0x0,-(_0x519602['pos']['y']+_0x519602['size']['y']-_0x23a3c4['pos']['y']),_0x519602['size']['x'],_0x519602['size']['y']),_0x519602['pos']['y']=_0x4bf5eb['pos']['y'],0x0<_0x519602['bounciness']&&_0x519602['vel']['y']>_0x519602['minBounceVelocity']?_0x519602['vel']['y']*=-_0x519602['bounciness']:(_0x519602['standing']=!0x0,_0x519602['vel']['y']=0x0)):(_0x4bf5eb=(_0x519602['vel']['y']-_0x23a3c4['vel']['y'])/0x2,_0x519602['vel']['y']=-_0x4bf5eb,_0x23a3c4['vel']['y']=_0x4bf5eb,_0x409afc=_0x23a3c4['vel']['x']*ig['system']['tick'],_0x4bf5eb=ig['game']['collisionMap']['trace'](_0x519602['pos']['x'],_0x519602['pos']['y'],_0x409afc,-_0x3f40d3/0x2,_0x519602['size']['x'],_0x519602['size']['y']),_0x519602['pos']['y']=_0x4bf5eb['pos']['y'],_0x519602=ig['game']['collisionMap']['trace'](_0x23a3c4['pos']['x'],_0x23a3c4['pos']['y'],0x0,_0x3f40d3/0x2,_0x23a3c4['size']['x'],_0x23a3c4['size']['y']),_0x23a3c4['pos']['y']=_0x519602['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x3c94ba,_0x92f9c8){
this['tilesize']=_0x3c94ba;
this['data']=_0x92f9c8;
this['height']=_0x92f9c8['length'];
this['width']=_0x92f9c8[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x1b2801,_0x283018){
var _0x54192f=Math['floor'](_0x1b2801/this['tilesize']),_0xbbff26=Math['floor'](_0x283018/this['tilesize']);
return 0x0<=_0x54192f&&_0x54192f<this['width']&&0x0<=_0xbbff26&&_0xbbff26<this['height']?this['data'][_0xbbff26][_0x54192f]:0x0;

},'setTile':function(_0x191740,_0x3236e4,_0x1fcfee){
_0x191740=Math['floor'](_0x191740/this['tilesize']);
_0x3236e4=Math['floor'](_0x3236e4/this['tilesize']);
0x0<=_0x191740&&_0x191740<this['width']&&0x0<=_0x3236e4&&_0x3236e4<this['height']&&(this['data'][_0x3236e4][_0x191740]=_0x1fcfee);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x4b89da,_0x225353,_0x342b7c){
this['parent'](_0x4b89da,_0x225353);
this['tiledef']=_0x342b7c||ig['CollisionMap']['defaultTileDef'];
for(var _0x386af7 in this['tiledef'])_0x386af7|0x0>this['lastSlope']&&(this['lastSlope']=_0x386af7|0x0);

},'trace':function(_0x476aa4,_0x18ae1b,_0x36e9e7,_0x465f69,_0x17fedc,_0x354784){
var _0x2f4cbf={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x476aa4,'y':_0x18ae1b
},'tile':{
'x':0x0,'y':0x0
}
},_0x3bcb05=Math['ceil'](Math['max'](Math['abs'](_0x36e9e7),Math['abs'](_0x465f69))/this['tilesize']);
if(0x1<_0x3bcb05)for(var _0x9e2ecd=_0x36e9e7/_0x3bcb05,_0x5362ff=_0x465f69/_0x3bcb05,_0x510e45=0x0;
_0x510e45<_0x3bcb05&&(_0x9e2ecd||_0x5362ff)&&!(this['_traceStep'](_0x2f4cbf,_0x476aa4,_0x18ae1b,_0x9e2ecd,_0x5362ff,_0x17fedc,_0x354784,_0x36e9e7,_0x465f69,_0x510e45),_0x476aa4=_0x2f4cbf['pos']['x'],_0x18ae1b=_0x2f4cbf['pos']['y'],_0x2f4cbf['collision']['x']&&(_0x36e9e7=_0x9e2ecd=0x0),_0x2f4cbf['collision']['y']&&(_0x465f69=_0x5362ff=0x0),_0x2f4cbf['collision']['slope']);
_0x510e45++);
else this['_traceStep'](_0x2f4cbf,_0x476aa4,_0x18ae1b,_0x36e9e7,_0x465f69,_0x17fedc,_0x354784,_0x36e9e7,_0x465f69,0x0);
return _0x2f4cbf;

},'_traceStep':function(_0x46a9bb,_0x50a5f7,_0x54024b,_0x330045,_0x4837fe,_0x5256f2,_0x26f99a,_0x45a77b,_0x3ea60e,_0x33f190){
_0x46a9bb['pos']['x']+=_0x330045;
_0x46a9bb['pos']['y']+=_0x4837fe;
var _0x5e06ef=0x0;
if(_0x330045){
var _0x453392=0x0<_0x330045?_0x5256f2:0x0,_0x1c585a=0x0>_0x330045?this['tilesize']:0x0,_0x5e06ef=Math['max'](Math['floor'](_0x54024b/this['tilesize']),0x0),_0x317ed6=Math['min'](Math['ceil']((_0x54024b+_0x26f99a)/this['tilesize']),this['height']);
_0x330045=Math['floor']((_0x46a9bb['pos']['x']+_0x453392)/this['tilesize']);
var _0x4c0427=Math['floor']((_0x50a5f7+_0x453392)/this['tilesize']);
if(0x0<_0x33f190||_0x330045==_0x4c0427||0x0>_0x4c0427||_0x4c0427>=this['width'])_0x4c0427=-0x1;
if(0x0<=_0x330045&&_0x330045<this['width'])for(var _0x5c68ae=_0x5e06ef;
_0x5c68ae<_0x317ed6&&!(-0x1!=_0x4c0427&&(_0x5e06ef=this['data'][_0x5c68ae][_0x4c0427],0x1<_0x5e06ef&&_0x5e06ef<=this['lastSlope']&&this['_checkTileDef'](_0x46a9bb,_0x5e06ef,_0x50a5f7,_0x54024b,_0x45a77b,_0x3ea60e,_0x5256f2,_0x26f99a,_0x4c0427,_0x5c68ae)));
_0x5c68ae++)if(_0x5e06ef=this['data'][_0x5c68ae][_0x330045],0x1==_0x5e06ef||_0x5e06ef>this['lastSlope']||0x1<_0x5e06ef&&this['_checkTileDef'](_0x46a9bb,_0x5e06ef,_0x50a5f7,_0x54024b,_0x45a77b,_0x3ea60e,_0x5256f2,_0x26f99a,_0x330045,_0x5c68ae)){
if(0x1<_0x5e06ef&&_0x5e06ef<=this['lastSlope']&&_0x46a9bb['collision']['slope'])break;
_0x46a9bb['collision']['x']=!0x0;
_0x46a9bb['tile']['x']=_0x5e06ef;
_0x50a5f7=_0x46a9bb['pos']['x']=_0x330045*this['tilesize']-_0x453392+_0x1c585a;
_0x45a77b=0x0;
break;

}
}if(_0x4837fe){
_0x453392=0x0<_0x4837fe?_0x26f99a:0x0;
_0x4837fe=0x0>_0x4837fe?this['tilesize']:0x0;
_0x5e06ef=Math['max'](Math['floor'](_0x46a9bb['pos']['x']/this['tilesize']),0x0);
_0x1c585a=Math['min'](Math['ceil']((_0x46a9bb['pos']['x']+_0x5256f2)/this['tilesize']),this['width']);
_0x5c68ae=Math['floor']((_0x46a9bb['pos']['y']+_0x453392)/this['tilesize']);
_0x317ed6=Math['floor']((_0x54024b+_0x453392)/this['tilesize']);
if(0x0<_0x33f190||_0x5c68ae==_0x317ed6||0x0>_0x317ed6||_0x317ed6>=this['height'])_0x317ed6=-0x1;
if(0x0<=_0x5c68ae&&_0x5c68ae<this['height'])for(_0x330045=_0x5e06ef;
_0x330045<_0x1c585a&&!(-0x1!=_0x317ed6&&(_0x5e06ef=this['data'][_0x317ed6][_0x330045],0x1<_0x5e06ef&&_0x5e06ef<=this['lastSlope']&&this['_checkTileDef'](_0x46a9bb,_0x5e06ef,_0x50a5f7,_0x54024b,_0x45a77b,_0x3ea60e,_0x5256f2,_0x26f99a,_0x330045,_0x317ed6)));
_0x330045++)if(_0x5e06ef=this['data'][_0x5c68ae][_0x330045],0x1==_0x5e06ef||_0x5e06ef>this['lastSlope']||0x1<_0x5e06ef&&this['_checkTileDef'](_0x46a9bb,_0x5e06ef,_0x50a5f7,_0x54024b,_0x45a77b,_0x3ea60e,_0x5256f2,_0x26f99a,_0x330045,_0x5c68ae)){
if(0x1<_0x5e06ef&&_0x5e06ef<=this['lastSlope']&&_0x46a9bb['collision']['slope'])break;
_0x46a9bb['collision']['y']=!0x0;
_0x46a9bb['tile']['y']=_0x5e06ef;
_0x46a9bb['pos']['y']=_0x5c68ae*this['tilesize']-_0x453392+_0x4837fe;
break;

}
}
},'_checkTileDef':function(_0x46e64e,_0x54665b,_0x2be10e,_0x10fba5,_0xe919fa,_0x483e56,_0x24a40b,_0x1a53e4,_0x125580,_0x5ea533){
var _0x23b4fc=this['tiledef'][_0x54665b];
if(!_0x23b4fc)return!0x1;
_0x54665b=(_0x23b4fc[0x2]-_0x23b4fc[0x0])*this['tilesize'];
var _0x531446=(_0x23b4fc[0x3]-_0x23b4fc[0x1])*this['tilesize'],_0x3b586b=_0x23b4fc[0x4];
_0x24a40b=_0x2be10e+_0xe919fa+(0x0>_0x531446?_0x24a40b:0x0)-(_0x125580+_0x23b4fc[0x0])*this['tilesize'];
_0x1a53e4=_0x10fba5+_0x483e56+(0x0<_0x54665b?_0x1a53e4:0x0)-(_0x5ea533+_0x23b4fc[0x1])*this['tilesize'];
if(0x0<_0x54665b*_0x1a53e4-_0x531446*_0x24a40b){
if(0x0>_0xe919fa*-_0x531446+_0x483e56*_0x54665b)return _0x3b586b;
_0x125580=Math['sqrt'](_0x54665b*_0x54665b+_0x531446*_0x531446);
_0x5ea533=_0x531446/_0x125580;
_0x125580=-_0x54665b/_0x125580;
var _0x58683e=_0x24a40b*_0x5ea533+_0x1a53e4*_0x125580,_0x23b4fc=_0x5ea533*_0x58683e,_0x58683e=_0x125580*_0x58683e;
if(_0x23b4fc*_0x23b4fc+_0x58683e*_0x58683e>=_0xe919fa*_0xe919fa+_0x483e56*_0x483e56)return _0x3b586b||0.5>_0x54665b*(_0x1a53e4-_0x483e56)-_0x531446*(_0x24a40b-_0xe919fa);
_0x46e64e['pos']['x']=_0x2be10e+_0xe919fa-_0x23b4fc;
_0x46e64e['pos']['y']=_0x10fba5+_0x483e56-_0x58683e;
_0x46e64e['collision']['slope']={
'x':_0x54665b,'y':_0x531446,'nx':_0x5ea533,'ny':_0x125580
};
return!0x0;

}return!0x1;

}
});
var _0x53a943=0x1/0x3,_0x4dde5b=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x4dde5b,!0x0],6:[0x0,_0x4dde5b,0x1,_0x53a943,!0x0],7:[0x0,_0x53a943,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x4dde5b,0x1,0x1,0x0,!0x0],43:[_0x53a943,0x1,_0x4dde5b,0x0,!0x0],54:[0x0,0x1,_0x53a943,0x0,!0x0],27:[0x0,0x0,0x1,_0x53a943,!0x0],28:[0x0,_0x53a943,0x1,_0x4dde5b,!0x0],29:[0x0,_0x4dde5b,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x53a943,0x1,!0x0],44:[_0x53a943,0x0,_0x4dde5b,0x1,!0x0],55:[_0x4dde5b,0x0,0x1,0x1,!0x0],16:[0x1,_0x53a943,0x0,0x0,!0x0],17:[0x1,_0x4dde5b,0x0,_0x53a943,!0x0],18:[0x1,0x1,0x0,_0x4dde5b,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x53a943,0x1,0x0,0x0,!0x0],41:[_0x4dde5b,0x1,_0x53a943,0x0,!0x0],52:[0x1,0x1,_0x4dde5b,0x0,!0x0],38:[0x1,_0x4dde5b,0x0,0x1,!0x0],39:[0x1,_0x53a943,0x0,_0x4dde5b,!0x0],40:[0x1,0x0,0x0,_0x53a943,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x4dde5b,0x1,!0x0],42:[_0x4dde5b,0x0,_0x53a943,0x1,!0x0],53:[_0x53a943,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x133ae2,_0x40d8e8,_0x58e3a4,_0x50f573){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x133ae2+_0x58e3a4,'y':_0x40d8e8+_0x50f573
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

},'init':function(_0x22906c,_0x4ff37e,_0x5d2047){
this['parent'](_0x22906c,_0x4ff37e);
this['setTileset'](_0x5d2047);

},'setTileset':function(_0x4949eb){
this['tilesetName']=_0x4949eb instanceof ig['Image']?_0x4949eb['path']:_0x4949eb;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x2f9f5e,_0x420baa){
this['scroll']['x']=_0x2f9f5e/this['distance'];
this['scroll']['y']=_0x420baa/this['distance'];

},'preRenderMapToChunks':function(){
var _0x20e6f4=this['width']*this['tilesize']*ig['system']['scale'],_0x2c8852=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x20e6f4,_0x2c8852),this['chunkSize']);
var _0x5212a3=Math['ceil'](_0x20e6f4/this['chunkSize']),_0x2566ef=Math['ceil'](_0x2c8852/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x38a977=0x0;
_0x38a977<_0x2566ef;
_0x38a977++){
this['preRenderedChunks'][_0x38a977]=[];
for(var _0x162aa5=0x0;
_0x162aa5<_0x5212a3;
_0x162aa5++)this['preRenderedChunks'][_0x38a977][_0x162aa5]=this['preRenderChunk'](_0x162aa5,_0x38a977,_0x162aa5==_0x5212a3-0x1?_0x20e6f4-_0x162aa5*this['chunkSize']:this['chunkSize'],_0x38a977==_0x2566ef-0x1?_0x2c8852-_0x38a977*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x177b12,_0x2039dd,_0x55104b,_0x57f4ef){
var _0xc6f008=_0x55104b/this['tilesize']/ ig['system']['scale']+0x1,_0x167789=_0x57f4ef/this['tilesize']/ ig['system']['scale']+0x1,_0x111198=_0x177b12*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3e546e=_0x2039dd*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x177b12=Math['floor'](_0x177b12*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x2039dd=Math['floor'](_0x2039dd*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x525128=ig['$new']('canvas');
_0x525128['width']=_0x55104b;
_0x525128['height']=_0x57f4ef;
_0x525128['retinaResolutionEnabled']=!0x1;
_0x57f4ef=_0x525128['getContext']('2d');
ig['System']['scaleMode'](_0x525128,_0x57f4ef);
_0x55104b=ig['system']['context'];
ig['system']['context']=_0x57f4ef;
for(_0x57f4ef=0x0;
_0x57f4ef<_0xc6f008;
_0x57f4ef++)for(var _0x32a63b=0x0;
_0x32a63b<_0x167789;
_0x32a63b++)if(_0x57f4ef+_0x177b12<this['width']&&_0x32a63b+_0x2039dd<this['height']){
var _0x10113a=this['data'][_0x32a63b+_0x2039dd][_0x57f4ef+_0x177b12];
_0x10113a&&this['tiles']['drawTile'](_0x57f4ef*this['tilesize']-_0x111198,_0x32a63b*this['tilesize']-_0x3e546e,_0x10113a-0x1,this['tilesize']);

}ig['system']['context']=_0x55104b;
return _0x525128;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x3da791=ig['system']['getDrawPos'](this['scroll']['x']),_0x4854e1=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x2674dd=this['width']*this['tilesize']*ig['system']['scale'],_0x3da791=(_0x3da791%_0x2674dd+_0x2674dd)%_0x2674dd,_0x2674dd=this['height']*this['tilesize']*ig['system']['scale'],_0x4854e1=(_0x4854e1%_0x2674dd+_0x2674dd)%_0x2674dd;
var _0x2674dd=Math['max'](Math['floor'](_0x3da791/this['chunkSize']),0x0),_0x3c7326=Math['max'](Math['floor'](_0x4854e1/this['chunkSize']),0x0),_0x3bd623=Math['ceil']((_0x3da791+ig['system']['realWidth'])/this['chunkSize']),_0x4f9bf5=Math['ceil']((_0x4854e1+ig['system']['realHeight'])/this['chunkSize']),_0x28bd3b=this['preRenderedChunks'][0x0]['length'],_0x4770dc=this['preRenderedChunks']['length'];
this['repeat']||(_0x3bd623=Math['min'](_0x3bd623,_0x28bd3b),_0x4f9bf5=Math['min'](_0x4f9bf5,_0x4770dc));
for(var _0x39faf8=0x0;
_0x3c7326<_0x4f9bf5;
_0x3c7326++){
for(var _0x3a5eaf=0x0,_0x1f47c6=_0x2674dd;
_0x1f47c6<_0x3bd623;
_0x1f47c6++){
var _0x49881a=this['preRenderedChunks'][_0x3c7326%_0x4770dc][_0x1f47c6%_0x28bd3b],_0x759d36=-_0x3da791+_0x1f47c6*this['chunkSize']-_0x3a5eaf,_0x3c1632=-_0x4854e1+_0x3c7326*this['chunkSize']-_0x39faf8;
ig['system']['context']['drawImage'](_0x49881a,_0x759d36,_0x3c1632);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x759d36,_0x3c1632,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x49881a['width']<this['chunkSize']&&_0x759d36+_0x49881a['width']<ig['system']['realWidth']&&(_0x3a5eaf+=this['chunkSize']-_0x49881a['width'],_0x3bd623++);

}this['repeat']&&_0x49881a['height']<this['chunkSize']&&_0x3c1632+_0x49881a['height']<ig['system']['realHeight']&&(_0x39faf8+=this['chunkSize']-_0x49881a['height'],_0x4f9bf5++);

}
},'drawTiled':function(){
for(var _0x4e6cfb=0x0,_0x4f136b=null,_0x13e392=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x4df0f6=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x29c6e6=this['scroll']['x']%this['tilesize'],_0x203abd=this['scroll']['y']%this['tilesize'],_0x1d4f4b=-_0x29c6e6-this['tilesize'],_0x29c6e6=ig['system']['width']+this['tilesize']-_0x29c6e6,_0x12c075=ig['system']['height']+this['tilesize']-_0x203abd,_0x1f967e=-0x1,_0x203abd=-_0x203abd-this['tilesize'];
_0x203abd<_0x12c075;
_0x1f967e++,_0x203abd+=this['tilesize']){
var _0x2d1c28=_0x1f967e+_0x4df0f6;
if(_0x2d1c28>=this['height']||0x0>_0x2d1c28){
if(!this['repeat'])continue;
_0x2d1c28=(_0x2d1c28%this['height']+this['height'])%this['height'];

}for(var _0x10dd2a=-0x1,_0x5cc4df=_0x1d4f4b;
_0x5cc4df<_0x29c6e6;
_0x10dd2a++,_0x5cc4df+=this['tilesize']){
_0x4e6cfb=_0x10dd2a+_0x13e392;
if(_0x4e6cfb>=this['width']||0x0>_0x4e6cfb){
if(!this['repeat'])continue;
_0x4e6cfb=(_0x4e6cfb%this['width']+this['width'])%this['width'];

}if(_0x4e6cfb=this['data'][_0x2d1c28][_0x4e6cfb])(_0x4f136b=this['anims'][_0x4e6cfb-0x1])?_0x4f136b['draw'](_0x5cc4df,_0x203abd):this['tiles']['drawTile'](_0x5cc4df,_0x203abd,_0x4e6cfb-0x1,this['tilesize']);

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

},'loadLevel':function(_0x23a445){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x54676d=0x0;
_0x54676d<_0x23a445['entities']['length'];
_0x54676d++){
var _0x2e9260=_0x23a445['entities'][_0x54676d];
this['spawnEntity'](_0x2e9260['type'],_0x2e9260['x'],_0x2e9260['y'],_0x2e9260['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x54676d=0x0;
_0x54676d<_0x23a445['layer']['length'];
_0x54676d++)if(_0x2e9260=_0x23a445['layer'][_0x54676d],'collision'==_0x2e9260['name'])this['collisionMap']=new ig['CollisionMap'](_0x2e9260['tilesize'],_0x2e9260['data']);
else{
var _0x184f31=new ig['BackgroundMap'](_0x2e9260['tilesize'],_0x2e9260['data'],_0x2e9260['tilesetName']);
_0x184f31['anims']=this['backgroundAnims'][_0x2e9260['tilesetName']]||{

};
_0x184f31['repeat']=_0x2e9260['repeat'];
_0x184f31['distance']=_0x2e9260['distance'];
_0x184f31['foreground']=!!_0x2e9260['foreground'];
_0x184f31['preRender']=!!_0x2e9260['preRender'];
_0x184f31['name']=_0x2e9260['name'];
this['backgroundMaps']['push'](_0x184f31);

}for(_0x54676d=0x0;
_0x54676d<this['entities']['length'];
_0x54676d++)this['entities'][_0x54676d]['ready']();

},'loadLevelDeferred':function(_0x23b930){
this['_levelToLoad']=_0x23b930;

},'getMapByName':function(_0x59438e){
if('collision'==_0x59438e)return this['collisionMap'];
for(var _0x185707=0x0;
_0x185707<this['backgroundMaps']['length'];
_0x185707++)if(this['backgroundMaps'][_0x185707]['name']==_0x59438e)return this['backgroundMaps'][_0x185707];
return null;

},'getEntityByName':function(_0x47db44){
return this['namedEntities'][_0x47db44];

},'getEntitiesByType':function(_0x1ac465){
_0x1ac465='string'===typeof _0x1ac465?ig['global'][_0x1ac465]:_0x1ac465;
for(var _0x54c67f=[],_0x124322=0x0;
_0x124322<this['entities']['length'];
_0x124322++){
var _0x14c327=this['entities'][_0x124322];
_0x14c327 instanceof _0x1ac465&&!_0x14c327['_killed']&&_0x54c67f['push'](_0x14c327);

}return _0x54c67f;

},'spawnEntity':function(_0x578946,_0x426d26,_0x5948c8,_0x2dab72){
var _0xe5ac43='string'===typeof _0x578946?ig['global'][_0x578946]:_0x578946;
if(!_0xe5ac43)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x578946;
_0x578946=new _0xe5ac43(_0x426d26,_0x5948c8,_0x2dab72||{

});
this['entities']['push'](_0x578946);
_0x578946['name']&&(this['namedEntities'][_0x578946['name']]=_0x578946);
return _0x578946;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x40a563){
_0x40a563['name']&&delete this['namedEntities'][_0x40a563['name']];
_0x40a563['_killed']=!0x0;
_0x40a563['type']=ig['Entity']['TYPE']['NONE'];
_0x40a563['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x40a563['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x40a563);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x4c8689=0x0;
_0x4c8689<this['_deferredKill']['length'];
_0x4c8689++)this['_deferredKill'][_0x4c8689]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x4c8689]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x25dbe4 in this['backgroundAnims']){
var _0x4c8689=this['backgroundAnims'][_0x25dbe4],_0x1a97ad;
for(_0x1a97ad in _0x4c8689)_0x4c8689[_0x1a97ad]['update']();

}
},'updateEntities':function(){
for(var _0x58182d=0x0;
_0x58182d<this['entities']['length'];
_0x58182d++){
var _0x57f38e=this['entities'][_0x58182d];
_0x57f38e['_killed']||_0x57f38e['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x32fa50;
for(_0x32fa50=0x0;
_0x32fa50<this['backgroundMaps']['length'];
_0x32fa50++){
var _0x5444ee=this['backgroundMaps'][_0x32fa50];
if(_0x5444ee['foreground'])break;
_0x5444ee['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x5444ee['draw']();

}this['drawEntities']();
for(_0x32fa50;
_0x32fa50<this['backgroundMaps']['length'];
_0x32fa50++)_0x5444ee=this['backgroundMaps'][_0x32fa50],_0x5444ee['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x5444ee['draw']();

},'drawEntities':function(){
for(var _0x2e4b84=0x0;
_0x2e4b84<this['entities']['length'];
_0x2e4b84++)this['entities'][_0x2e4b84]['draw']();

},'checkEntities':function(){
for(var _0x2f2817={

},_0x3195df=0x0;
_0x3195df<this['entities']['length'];
_0x3195df++){
var _0x13b258=this['entities'][_0x3195df];
if(!(_0x13b258['type']==ig['Entity']['TYPE']['NONE']&&_0x13b258['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x13b258['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x17c188={

},_0x1a4a70=Math['floor'](_0x13b258['pos']['y']/this['cellSize']),_0x4aa549=Math['floor']((_0x13b258['pos']['x']+_0x13b258['size']['x'])/this['cellSize'])+0x1,_0x47ca6b=Math['floor']((_0x13b258['pos']['y']+_0x13b258['size']['y'])/this['cellSize'])+0x1,_0x420ba9=Math['floor'](_0x13b258['pos']['x']/this['cellSize']);
_0x420ba9<_0x4aa549;
_0x420ba9++)for(var _0x502249=_0x1a4a70;
_0x502249<_0x47ca6b;
_0x502249++)if(_0x2f2817[_0x420ba9])if(_0x2f2817[_0x420ba9][_0x502249]){
for(var _0x1ddc13=_0x2f2817[_0x420ba9][_0x502249],_0x3a2f99=0x0;
_0x3a2f99<_0x1ddc13['length'];
_0x3a2f99++)_0x13b258['touches'](_0x1ddc13[_0x3a2f99])&&!_0x17c188[_0x1ddc13[_0x3a2f99]['id']]&&(_0x17c188[_0x1ddc13[_0x3a2f99]['id']]=!0x0,ig['Entity']['checkPair'](_0x13b258,_0x1ddc13[_0x3a2f99]));
_0x1ddc13['push'](_0x13b258);

}else _0x2f2817[_0x420ba9][_0x502249]=[_0x13b258];
else _0x2f2817[_0x420ba9]={

},_0x2f2817[_0x420ba9][_0x502249]=[_0x13b258];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x10cc46,_0x2de6e4){
return _0x10cc46['zIndex']-_0x2de6e4['zIndex'];

},'POS_X':function(_0x461e7b,_0xc236b){
return _0x461e7b['pos']['x']+_0x461e7b['size']['x']-(_0xc236b['pos']['x']+_0xc236b['size']['x']);

},'POS_Y':function(_0x513b12,_0x5e53c7){
return _0x513b12['pos']['y']+_0x513b12['size']['y']-(_0x5e53c7['pos']['y']+_0x5e53c7['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('impact.debug.menu')['requires']('dom.ready','impact.system')['defines'](function(){
ig['System']['inject']({
'run':function(){
ig['debug']['beforeRun']();
this['parent']();
ig['debug']['afterRun']();

},'setGameNow':function(_0x5373a0){
this['parent'](_0x5373a0);
ig['debug']['ready']();

}
});
ig['Debug']=ig['Class']['extend']({
'options':{

},'panels':{

},'numbers':{

},'container':null,'panelMenu':null,'activePanel':null,'debugTime':0x0,'debugTickAvg':0.016,'debugRealTime':Date['now'](),'init':function(){
var _0x2efae0=ig['$new']('link');
_0x2efae0['rel']='stylesheet';
_0x2efae0['type']='text/css';
_0x2efae0['href']=ig['prefix']+'lib/impact/debug/debug.css';
ig['$']('body')[0x0]['appendChild'](_0x2efae0);
this['container']=ig['$new']('div');
this['container']['className']='ig_debug';
ig['$']('body')[0x0]['appendChild'](this['container']);
this['panelMenu']=ig['$new']('div');
this['panelMenu']['innerHTML']='<div\x20class=\x22ig_debug_head\x22>Impact.Debug:</div>';
this['panelMenu']['className']='ig_debug_panel_menu';
this['container']['appendChild'](this['panelMenu']);
this['numberContainer']=ig['$new']('div');
this['numberContainer']['className']='ig_debug_stats';
this['panelMenu']['appendChild'](this['numberContainer']);
window['console']&&window['console']['log']&&window['console']['assert']&&(ig['log']=console['log']['bind']?console['log']['bind'](console):console['log'],ig['assert']=console['assert']['bind']?console['assert']['bind'](console):console['assert']);
ig['show']=this['showNumber']['bind'](this);

},'addNumber':function(_0x16591b){
var _0x592532=ig['$new']('span');
this['numberContainer']['appendChild'](_0x592532);
this['numberContainer']['appendChild'](document['createTextNode'](_0x16591b));
this['numbers'][_0x16591b]=_0x592532;

},'showNumber':function(_0x3e86cb,_0x6396d3,_0x33390f){
this['numbers'][_0x3e86cb]||this['addNumber'](_0x3e86cb,_0x33390f);
this['numbers'][_0x3e86cb]['textContent']=_0x6396d3;

},'addPanel':function(_0xd72932){
var _0x1cc7ac=new _0xd72932['type'](_0xd72932['name'],_0xd72932['label']);
if(_0xd72932['options'])for(var _0x3d932e=0x0;
_0x3d932e<_0xd72932['options']['length'];
_0x3d932e++){
var _0x418552=_0xd72932['options'][_0x3d932e];
_0x1cc7ac['addOption'](new ig['DebugOption'](_0x418552['name'],_0x418552['object'],_0x418552['property']));

}this['panels'][_0x1cc7ac['name']]=_0x1cc7ac;
_0x1cc7ac['container']['style']['display']='none';
this['container']['appendChild'](_0x1cc7ac['container']);
_0xd72932=ig['$new']('div');
_0xd72932['className']='ig_debug_menu_item';
_0xd72932['textContent']=_0x1cc7ac['label'];
_0xd72932['addEventListener']('click',function(){
this['togglePanel'](_0x1cc7ac);

}['bind'](this),!0x1);
_0x1cc7ac['menuItem']=_0xd72932;
_0x418552=!0x1;
for(_0x3d932e=0x1;
_0x3d932e<this['panelMenu']['childNodes']['length'];
_0x3d932e++){
var _0x5ce706=this['panelMenu']['childNodes'][_0x3d932e];
if(_0x5ce706['textContent']>_0x1cc7ac['label']){
this['panelMenu']['insertBefore'](_0xd72932,_0x5ce706);
_0x418552=!0x0;
break;

}
}_0x418552||this['panelMenu']['appendChild'](_0xd72932);

},'showPanel':function(_0x23bcf8){
this['togglePanel'](this['panels'][_0x23bcf8]);

},'togglePanel':function(_0x157ca5){
_0x157ca5!=this['activePanel']&&this['activePanel']&&(this['activePanel']['toggle'](!0x1),this['activePanel']['menuItem']['className']='ig_debug_menu_item',this['activePanel']=null);
var _0x4a6bf1='block'!=_0x157ca5['container']['style']['display'];
_0x157ca5['toggle'](_0x4a6bf1);
_0x157ca5['menuItem']['className']='ig_debug_menu_item'+(_0x4a6bf1?'\x20active':'');
_0x4a6bf1&&(this['activePanel']=_0x157ca5);

},'ready':function(){
for(var _0x7f67b4 in this['panels'])this['panels'][_0x7f67b4]['ready']();

},'beforeRun':function(){
var _0x53f297=Date['now']();
this['debugTickAvg']=0.8*this['debugTickAvg']+0.2*(_0x53f297-this['debugRealTime']);
this['debugRealTime']=_0x53f297;
this['activePanel']&&this['activePanel']['beforeRun']();

},'afterRun':function(){
var _0x3adae3=Date['now']()-this['debugRealTime'];
this['debugTime']=0.8*this['debugTime']+0.2*_0x3adae3;
this['activePanel']&&this['activePanel']['afterRun']();
this['showNumber']('ms',this['debugTime']['toFixed'](0x2));
this['showNumber']('fps',Math['round'](0x3e8/this['debugTickAvg']));
this['showNumber']('draws',ig['Image']['drawCount']);
ig['game']&&ig['game']['entities']&&this['showNumber']('entities',ig['game']['entities']['length']);
ig['Image']['drawCount']=0x0;

}
});
ig['DebugPanel']=ig['Class']['extend']({
'active':!0x1,'container':null,'options':[],'panels':[],'label':'','name':'','init':function(_0x1f75ad,_0x264a37){
this['name']=_0x1f75ad;
this['label']=_0x264a37;
this['container']=ig['$new']('div');
this['container']['className']='ig_debug_panel\x20'+this['name'];

},'toggle':function(_0x5cb9ac){
this['active']=_0x5cb9ac;
this['container']['style']['display']=_0x5cb9ac?'block':'none';

},'addPanel':function(_0x5d9289){
this['panels']['push'](_0x5d9289);
this['container']['appendChild'](_0x5d9289['container']);

},'addOption':function(_0x1f8b4c){
this['options']['push'](_0x1f8b4c);
this['container']['appendChild'](_0x1f8b4c['container']);

},'ready':function(){

},'beforeRun':function(){

},'afterRun':function(){

}
});
ig['DebugOption']=ig['Class']['extend']({
'name':'','labelName':'','className':'ig_debug_option','label':null,'mark':null,'container':null,'active':!0x1,'colors':{
'enabled':'#fff','disabled':'#444'
},'init':function(_0x59b298,_0x2b5cca,_0x3d5124){
this['name']=_0x59b298;
this['object']=_0x2b5cca;
this['property']=_0x3d5124;
this['active']=this['object'][this['property']];
this['container']=ig['$new']('div');
this['container']['className']='ig_debug_option';
this['label']=ig['$new']('span');
this['label']['className']='ig_debug_label';
this['label']['textContent']=this['name'];
this['mark']=ig['$new']('span');
this['mark']['className']='ig_debug_label_mark';
this['container']['appendChild'](this['mark']);
this['container']['appendChild'](this['label']);
this['container']['addEventListener']('click',this['click']['bind'](this),!0x1);
this['setLabel']();

},'setLabel':function(){
this['mark']['style']['backgroundColor']=this['active']?this['colors']['enabled']:this['colors']['disabled'];

},'click':function(_0x1cee5a){
this['active']=!this['active'];
this['object'][this['property']]=this['active'];
this['setLabel']();
_0x1cee5a['stopPropagation']();
_0x1cee5a['preventDefault']();
return!0x1;

}
});
ig['debug']=new ig['Debug']();

});
ig['baked']=!0x0;
ig['module']('impact.debug.entities-panel')['requires']('impact.debug.menu','impact.entity')['defines'](function(){
ig['Entity']['inject']({
'colors':{
'names':'#fff','velocities':'#0f0','boxes':'#f00'
},'draw':function(){
this['parent']();
ig['Entity']['_debugShowBoxes']&&(ig['system']['context']['strokeStyle']=this['colors']['boxes'],ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale']));
if(ig['Entity']['_debugShowVelocities']){
var _0x3bc20c=this['pos']['x']+this['size']['x']/0x2,_0x4c86d4=this['pos']['y']+this['size']['y']/0x2;
this['_debugDrawLine'](this['colors']['velocities'],_0x3bc20c,_0x4c86d4,_0x3bc20c+this['vel']['x'],_0x4c86d4+this['vel']['y']);

}if(ig['Entity']['_debugShowNames']&&(this['name']&&(ig['system']['context']['fillStyle']=this['colors']['names'],ig['system']['context']['fillText'](this['name'],ig['system']['getDrawPos'](this['pos']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']-ig['game']['screen']['y']))),'object'==typeof this['target']))for(var _0x256393 in this['target'])(_0x3bc20c=ig['game']['getEntityByName'](this['target'][_0x256393]))&&this['_debugDrawLine'](this['colors']['names'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,_0x3bc20c['pos']['x']+_0x3bc20c['size']['x']/0x2,_0x3bc20c['pos']['y']+_0x3bc20c['size']['y']/0x2);

},'_debugDrawLine':function(_0xde0518,_0x5686c3,_0x2cd7bb,_0x2dadab,_0x3ca916){
ig['system']['context']['strokeStyle']=_0xde0518;
ig['system']['context']['lineWidth']=0x1;
ig['system']['context']['beginPath']();
ig['system']['context']['moveTo'](ig['system']['getDrawPos'](_0x5686c3-ig['game']['screen']['x']),ig['system']['getDrawPos'](_0x2cd7bb-ig['game']['screen']['y']));
ig['system']['context']['lineTo'](ig['system']['getDrawPos'](_0x2dadab-ig['game']['screen']['x']),ig['system']['getDrawPos'](_0x3ca916-ig['game']['screen']['y']));
ig['system']['context']['stroke']();
ig['system']['context']['closePath']();

}
});
ig['Entity']['_debugEnableChecks']=!0x0;
ig['Entity']['_debugShowBoxes']=!0x1;
ig['Entity']['_debugShowVelocities']=!0x1;
ig['Entity']['_debugShowNames']=!0x1;
ig['Entity']['oldCheckPair']=ig['Entity']['checkPair'];
ig['Entity']['checkPair']=function(_0xf24f3b,_0x35bc2d){
ig['Entity']['_debugEnableChecks']&&ig['Entity']['oldCheckPair'](_0xf24f3b,_0x35bc2d);

};
ig['debug']['addPanel']({
'type':ig['DebugPanel'],'name':'entities','label':'Entities','options':[{
'name':'Checks\x20&\x20Collisions','object':ig['Entity'],'property':'_debugEnableChecks'
},{
'name':'Show\x20Collision\x20Boxes','object':ig['Entity'],'property':'_debugShowBoxes'
},{
'name':'Show\x20Velocities','object':ig['Entity'],'property':'_debugShowVelocities'
},{
'name':'Show\x20Names\x20&\x20Targets','object':ig['Entity'],'property':'_debugShowNames'
}]
});

});
ig['baked']=!0x0;
ig['module']('impact.debug.maps-panel')['requires']('impact.debug.menu','impact.game','impact.background-map')['defines'](function(){
ig['Game']['inject']({
'loadLevel':function(_0x365fd6){
this['parent'](_0x365fd6);
ig['debug']['panels']['maps']['load'](this);

}
});
ig['DebugMapsPanel']=ig['DebugPanel']['extend']({
'maps':[],'mapScreens':[],'init':function(_0x41a97f,_0x3bd324){
this['parent'](_0x41a97f,_0x3bd324);
this['load']();

},'load':function(_0x1062e0){
this['options']=[];
this['panels']=[];
if(!_0x1062e0||!_0x1062e0['backgroundMaps']['length'])this['container']['innerHTML']='<em>No\x20Maps\x20Loaded</em>';
else{
this['maps']=_0x1062e0['backgroundMaps'];
this['mapScreens']=[];
this['container']['innerHTML']='';
for(_0x1062e0=0x0;
_0x1062e0<this['maps']['length'];
_0x1062e0++){
var _0x17cb64=this['maps'][_0x1062e0],_0x2851ec=new ig['DebugPanel'](_0x1062e0,'Layer\x20'+_0x1062e0),_0x4cc06e=new ig['$new']('strong');
_0x4cc06e['textContent']=_0x1062e0+':\x20'+_0x17cb64['tiles']['path'];
_0x2851ec['container']['appendChild'](_0x4cc06e);
_0x2851ec['addOption'](new ig['DebugOption']('Enabled',_0x17cb64,'enabled'));
_0x2851ec['addOption'](new ig['DebugOption']('Pre\x20Rendered',_0x17cb64,'preRender'));
_0x2851ec['addOption'](new ig['DebugOption']('Show\x20Chunks',_0x17cb64,'debugChunks'));
this['generateMiniMap'](_0x2851ec,_0x17cb64,_0x1062e0);
this['addPanel'](_0x2851ec);

}
}
},'generateMiniMap':function(_0x1fb69c,_0x69bca2,_0x5778a3){
var _0x9a138f=ig['system']['scale'],_0x1aaed8=ig['$new']('canvas'),_0xd35adb=_0x1aaed8['getContext']('2d'),_0xde07d7=_0x69bca2['tiles']['width']*_0x9a138f,_0x42ef98=_0x69bca2['tiles']['height']*_0x9a138f,_0x875a4f=_0xde07d7/_0x69bca2['tilesize'],_0x2b21b4=_0x42ef98/_0x69bca2['tilesize'];
_0x1aaed8['width']=_0x875a4f;
_0x1aaed8['height']=_0x2b21b4;
_0xd35adb['drawImage'](_0x69bca2['tiles']['data'],0x0,0x0,_0xde07d7,_0x42ef98,0x0,0x0,_0x875a4f,_0x2b21b4);
_0xd35adb=ig['$new']('canvas');
_0xd35adb['width']=_0x69bca2['width']*_0x9a138f;
_0xd35adb['height']=_0x69bca2['height']*_0x9a138f;
_0x2b21b4=_0xd35adb['getContext']('2d');
ig['game']['clearColor']&&(_0x2b21b4['fillStyle']=ig['game']['clearColor'],_0x2b21b4['fillRect'](0x0,0x0,_0xde07d7,_0x42ef98));
for(_0x42ef98=_0xde07d7=0x0;
_0x42ef98<_0x69bca2['width'];
_0x42ef98++)for(var _0x2458ec=0x0;
_0x2458ec<_0x69bca2['height'];
_0x2458ec++)(_0xde07d7=_0x69bca2['data'][_0x2458ec][_0x42ef98])&&_0x2b21b4['drawImage'](_0x1aaed8,Math['floor']((_0xde07d7-0x1)*_0x9a138f%_0x875a4f),Math['floor']((_0xde07d7-0x1)*_0x9a138f/_0x875a4f)*_0x9a138f,_0x9a138f,_0x9a138f,_0x42ef98*_0x9a138f,_0x2458ec*_0x9a138f,_0x9a138f,_0x9a138f);
_0x1aaed8=ig['$new']('div');
_0x1aaed8['className']='ig_debug_map_container';
_0x1aaed8['style']['width']=_0x69bca2['width']*_0x9a138f+'px';
_0x1aaed8['style']['height']=_0x69bca2['height']*_0x9a138f+'px';
_0x875a4f=ig['$new']('div');
_0x875a4f['className']='ig_debug_map_screen';
_0x875a4f['style']['width']=ig['system']['width']/_0x69bca2['tilesize']*_0x9a138f-0x2+'px';
_0x875a4f['style']['height']=ig['system']['height']/_0x69bca2['tilesize']*_0x9a138f-0x2+'px';
this['mapScreens'][_0x5778a3]=_0x875a4f;
_0x1aaed8['appendChild'](_0xd35adb);
_0x1aaed8['appendChild'](_0x875a4f);
_0x1fb69c['container']['appendChild'](_0x1aaed8);

},'afterRun':function(){
for(var _0xbcd0d0=ig['system']['scale'],_0x151e48=0x0;
_0x151e48<this['maps']['length'];
_0x151e48++){
var _0x1bca5d=this['maps'][_0x151e48],_0x3b91e1=this['mapScreens'][_0x151e48];
if(_0x1bca5d&&_0x3b91e1){
var _0x1df7d2=_0x1bca5d['scroll']['x']/_0x1bca5d['tilesize'],_0x3a0888=_0x1bca5d['scroll']['y']/_0x1bca5d['tilesize'];
_0x1bca5d['repeat']&&(_0x1df7d2%=_0x1bca5d['width'],_0x3a0888%=_0x1bca5d['height']);
_0x3b91e1['style']['left']=_0x1df7d2*_0xbcd0d0+'px';
_0x3b91e1['style']['top']=_0x3a0888*_0xbcd0d0+'px';

}
}
}
});
ig['debug']['addPanel']({
'type':ig['DebugMapsPanel'],'name':'maps','label':'Background\x20Maps'
});

});
ig['baked']=!0x0;
ig['module']('impact.debug.graph-panel')['requires']('impact.debug.menu','impact.system','impact.game','impact.image')['defines'](function(){
ig['Game']['inject']({
'draw':function(){
ig['graph']['beginClock']('draw');
this['parent']();
ig['graph']['endClock']('draw');

},'update':function(){
ig['graph']['beginClock']('update');
this['parent']();
ig['graph']['endClock']('update');

},'checkEntities':function(){
ig['graph']['beginClock']('checks');
this['parent']();
ig['graph']['endClock']('checks');

}
});
ig['DebugGraphPanel']=ig['DebugPanel']['extend']({
'clocks':{

},'marks':[],'textY':0x0,'height':0x80,'ms':0x40,'timeBeforeRun':0x0,'init':function(_0x392e21,_0x24d21e){
this['parent'](_0x392e21,_0x24d21e);
this['mark16ms']=(this['height']-0x10*(this['height']/this['ms']))['round']();
this['mark33ms']=(this['height']-0x21*(this['height']/this['ms']))['round']();
this['msHeight']=this['height']/this['ms'];
this['graph']=ig['$new']('canvas');
this['graph']['width']=window['innerWidth'];
this['graph']['height']=this['height'];
this['container']['appendChild'](this['graph']);
this['ctx']=this['graph']['getContext']('2d');
this['ctx']['fillStyle']='#444';
this['ctx']['fillRect'](0x0,this['mark16ms'],this['graph']['width'],0x1);
this['ctx']['fillRect'](0x0,this['mark33ms'],this['graph']['width'],0x1);
this['addGraphMark']('16ms',this['mark16ms']);
this['addGraphMark']('33ms',this['mark33ms']);
this['addClock']('draw','Draw','#13baff');
this['addClock']('update','Entity\x20Update','#bb0fff');
this['addClock']('checks','Entity\x20Checks\x20&\x20Collisions','#a2e908');
this['addClock']('lag','System\x20Lag','#f26900');
ig['mark']=this['mark']['bind'](this);
ig['graph']=this;

},'addGraphMark':function(_0xae808d,_0x2258e6){
var _0x302a51=ig['$new']('span');
_0x302a51['className']='ig_debug_graph_mark';
_0x302a51['textContent']=_0xae808d;
_0x302a51['style']['top']=_0x2258e6['round']()+'px';
this['container']['appendChild'](_0x302a51);

},'addClock':function(_0x10b97a,_0x3f515e,_0x1cd08f){
var _0x202f69=ig['$new']('span');
_0x202f69['className']='ig_debug_legend_color';
_0x202f69['style']['backgroundColor']=_0x1cd08f;
var _0x406179=ig['$new']('span');
_0x406179['className']='ig_debug_legend_number';
_0x406179['appendChild'](document['createTextNode']('0'));
var _0x23b462=ig['$new']('span');
_0x23b462['className']='ig_debug_legend';
_0x23b462['appendChild'](_0x202f69);
_0x23b462['appendChild'](document['createTextNode'](_0x3f515e+'\x20('));
_0x23b462['appendChild'](_0x406179);
_0x23b462['appendChild'](document['createTextNode']('ms)'));
this['container']['appendChild'](_0x23b462);
this['clocks'][_0x10b97a]={
'description':_0x3f515e,'color':_0x1cd08f,'current':0x0,'start':Date['now'](),'avg':0x0,'html':_0x406179
};

},'beginClock':function(_0x5cacd6,_0x167541){
this['clocks'][_0x5cacd6]['start']=Date['now']()+(_0x167541||0x0);

},'endClock':function(_0x5eb0c0){
_0x5eb0c0=this['clocks'][_0x5eb0c0];
_0x5eb0c0['current']=Math['round'](Date['now']()-_0x5eb0c0['start']);
_0x5eb0c0['avg']=0.8*_0x5eb0c0['avg']+0.2*_0x5eb0c0['current'];

},'mark':function(_0x46a4eb,_0x18bb9c){
this['active']&&this['marks']['push']({
'msg':_0x46a4eb,'color':_0x18bb9c||'#fff'
});

},'beforeRun':function(){
this['endClock']('lag');
this['timeBeforeRun']=Date['now']();

},'afterRun':function(){
var _0x551e1a=Date['now']()-this['timeBeforeRun'];
this['beginClock']('lag',Math['max'](0x3e8/ ig['system']['fps']-_0x551e1a,0x0));
var _0x551e1a=this['graph']['width']-0x1,_0x579896=this['height'];
this['ctx']['drawImage'](this['graph'],-0x1,0x0);
this['ctx']['fillStyle']='#000';
this['ctx']['fillRect'](_0x551e1a,0x0,0x1,this['height']);
this['ctx']['fillStyle']='#444';
this['ctx']['fillRect'](_0x551e1a,this['mark16ms'],0x1,0x1);
this['ctx']['fillStyle']='#444';
this['ctx']['fillRect'](_0x551e1a,this['mark33ms'],0x1,0x1);
for(var _0x451e95 in this['clocks']){
var _0x2f76c0=this['clocks'][_0x451e95];
_0x2f76c0['html']['textContent']=_0x2f76c0['avg']['toFixed'](0x2);
if(_0x2f76c0['color']&&0x0<_0x2f76c0['current']){
this['ctx']['fillStyle']=_0x2f76c0['color'];
var _0x5636ae=_0x2f76c0['current']*this['msHeight'],_0x579896=_0x579896-_0x5636ae;
this['ctx']['fillRect'](_0x551e1a,_0x579896,0x1,_0x5636ae);
_0x2f76c0['current']=0x0;

}
}this['ctx']['textAlign']='right';
this['ctx']['textBaseline']='top';
this['ctx']['globalAlpha']=0.5;
for(_0x451e95=0x0;
_0x451e95<this['marks']['length'];
_0x451e95++)_0x579896=this['marks'][_0x451e95],this['ctx']['fillStyle']=_0x579896['color'],this['ctx']['fillRect'](_0x551e1a,0x0,0x1,this['height']),_0x579896['msg']&&(this['ctx']['fillText'](_0x579896['msg'],_0x551e1a-0x1,this['textY']),this['textY']=(this['textY']+0x8)%0x20);
this['ctx']['globalAlpha']=0x1;
this['marks']=[];

}
});
ig['debug']['addPanel']({
'type':ig['DebugGraphPanel'],'name':'graph','label':'Performance'
});

});
ig['baked']=!0x0;
ig['module']('impact.debug.debug')['requires']('impact.debug.entities-panel','impact.debug.maps-panel','impact.debug.graph-panel')['defines'](function(){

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
'CRISP':function(_0x5e906f,_0x5401f9){
_0x5401f9['imageSmoothingEnabled']=_0x5401f9['msImageSmoothingEnabled']=_0x5401f9['mozImageSmoothingEnabled']=_0x5401f9['oImageSmoothingEnabled']=!0x1;
_0x5e906f['style']['imageRendering']='-moz-crisp-edges';
_0x5e906f['style']['imageRendering']='-o-crisp-edges';
_0x5e906f['style']['imageRendering']='-webkit-optimize-contrast';
_0x5e906f['style']['imageRendering']='crisp-edges';
_0x5e906f['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x5d0a1f,_0x29b7b9){
_0x29b7b9['imageSmoothingEnabled']=_0x29b7b9['msImageSmoothingEnabled']=_0x29b7b9['mozImageSmoothingEnabled']=_0x29b7b9['oImageSmoothingEnabled']=!0x0;
_0x5d0a1f['style']['imageRendering']='';
_0x5d0a1f['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x3c9181=!0x1;
try{
_0x3c9181=window['self']!==window['top'],!0x1===_0x3c9181&&(_0x3c9181=0x0<window['frames']['length']);

}catch(_0x5184d9){
_0x3c9181=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x48c8ab){
var _0x459179=_0x48c8ab['target']['tagName'];
if(!('INPUT'==_0x459179||'TEXTAREA'==_0x459179))if(_0x459179='keydown'==_0x48c8ab['type']?_0x48c8ab['keyCode']:0x2==_0x48c8ab['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x3c9181&&0x0>_0x459179&&window['focus'](),('touchstart'==_0x48c8ab['type']||'mousedown'==_0x48c8ab['type'])&&this['mousemove'](_0x48c8ab),_0x459179=this['bindings'][_0x459179])this['actions'][_0x459179]=!0x0,this['locks'][_0x459179]||(this['presses'][_0x459179]=!0x0,this['locks'][_0x459179]=!0x0),_0x48c8ab['stopPropagation'](),_0x48c8ab['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x14c9e2){
var _0x21a35a=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x1d39d6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1d39d6=ig['system']['canvas']['getBoundingClientRect']());
_0x14c9e2=_0x14c9e2['touches']?_0x14c9e2['touches'][0x0]:_0x14c9e2;
this['mouse']['x']=(_0x14c9e2['clientX']-_0x1d39d6['left'])/_0x21a35a;
this['mouse']['y']=(_0x14c9e2['clientY']-_0x1d39d6['top'])/_0x21a35a;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x150f7b){

}
},'keyup':function(_0x4e41f1){
var _0x40caed=_0x4e41f1['target']['tagName'];
if(!('INPUT'==_0x40caed||'TEXTAREA'==_0x40caed))if(_0x40caed=this['bindings']['keyup'==_0x4e41f1['type']?_0x4e41f1['keyCode']:0x2==_0x4e41f1['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x40caed]=!0x0;
_0x4e41f1['stopPropagation']();
_0x4e41f1['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x9bf018){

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
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x5f409c=document['createElement']('style');
_0x5f409c['type']='text/css';
for(var _0x5141ad='',_0x16cc74=0x0;
_0x16cc74<this['fonts']['length'];
_0x16cc74++)var _0x1bea88=this['fonts'][_0x16cc74],_0x5141ad=_0x5141ad+('@font-face\x20{
font-family:\x20\x27'+_0x1bea88['name']+'\x27;
src:\x20url(\x27'+_0x1bea88['source']+'.eot\x27);
src:\x20url(\x27'+_0x1bea88['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x1bea88['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x1bea88['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x1bea88['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x1bea88['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x5f409c['appendChild'](document['createTextNode'](_0x5141ad));
document['head']['appendChild'](_0x5f409c);

}
},'isValid':function(){
for(var _0x5f011c=0x0;
_0x5f011c<this['fonts']['length'];
_0x5f011c++)if(!this['_isValidName'](this['fonts'][_0x5f011c]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x36b06d){
return-0x1==_0x36b06d['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x39ce92,_0xbdbe70){
this['onload']=_0x39ce92;
this['onerror']=_0xbdbe70;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5a9ea6=[],_0x1dac24=0x0;
_0x1dac24<this['fontInfo']['fonts']['length'];
_0x1dac24++){
var _0x1a315b=new FontFaceObserver(this['fontInfo']['fonts'][_0x1dac24]['name']);
_0x5a9ea6['push'](_0x1a315b['load']());

}Promise['all'](_0x5a9ea6)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x67365,_0xf909be,_0x3a41a1,_0x6f70d3){
if(this['JQUERYAVAILABLE'])_0x67365['on'](_0xf909be,_0x3a41a1);
else _0x67365['addEventListener'](_0xf909be,_0x3a41a1,_0x6f70d3);

},'create':function(_0x1b5b0e){
return this['JQUERYAVAILABLE']?$('<'+_0x1b5b0e+'>'):ig['$new'](_0x1b5b0e);

},'getElementByClass':function(_0x23a6be){
return this['JQUERYAVAILABLE']?$('.'+_0x23a6be):document['getElementsByClassName'](_0x23a6be);

},'getElementById':function(_0xeceffa){
return this['JQUERYAVAILABLE']?0x0<$(_0xeceffa)['length']?$(_0xeceffa):null:ig['$'](_0xeceffa);

},'appendChild':function(_0x54706b,_0xc10a2a){
this['JQUERYAVAILABLE']?_0x54706b['append'](_0xc10a2a):_0x54706b['appendChild'](_0xc10a2a);

},'appendToBody':function(_0x426f28){
this['JQUERYAVAILABLE']?$('body')['append'](_0x426f28):document['body']['appendChild'](_0x426f28);

},'resize':function(_0x35107c,_0xb89d43,_0x5084c2){
if(this['JQUERYAVAILABLE'])_0x35107c['width'](_0xb89d43['toFixed'](0x2)),_0x35107c['height'](_0x5084c2['toFixed'](0x2));
else{
var _0x55f98a=_0x35107c['style']['visibility'];
_0xb89d43='width:'+_0xb89d43['toFixed'](0x2)+'px;
\x20height:'+_0x5084c2['toFixed'](0x2)+'px;
';
this['attr'](_0x35107c,'style',_0xb89d43);
_0x35107c['style']['visibility']=_0x55f98a;

}
},'resizeOffsetLeft':function(_0x1aa7c9,_0x376791,_0x1fe213,_0x324404){
if(this['JQUERYAVAILABLE'])_0x1aa7c9['width'](_0x376791['toFixed'](0x2)),_0x1aa7c9['height'](_0x1fe213['toFixed'](0x2)),_0x1aa7c9['css']('left',_0x324404);
else{
var _0x547d71=_0x1aa7c9['style']['visibility'];
_0x376791='width:'+_0x376791['toFixed'](0x2)+'px;
\x20height:'+_0x1fe213['toFixed'](0x2)+'px;
\x20left:\x20'+_0x324404['toFixed'](0x2)+'px;
';
this['attr'](_0x1aa7c9,'style',_0x376791);
_0x1aa7c9['style']['visibility']=_0x547d71;

}
},'resizeOffset':function(_0x2b25b1,_0x5612d7,_0xb5ff28,_0x4eac02,_0x363430){
if(this['JQUERYAVAILABLE'])_0x2b25b1['width'](_0x5612d7['toFixed'](0x2)),_0x2b25b1['height'](_0xb5ff28['toFixed'](0x2)),_0x2b25b1['css']('left',_0x4eac02),_0x2b25b1['css']('top',_0x363430);
else{
var _0x23b58c=_0x2b25b1['style']['visibility'];
_0x5612d7='width:'+_0x5612d7['toFixed'](0x2)+'px;
\x20height:'+_0xb5ff28['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4eac02['toFixed'](0x2)+'px;
\x20top:\x20'+_0x363430['toFixed'](0x2)+'px;
';
this['attr'](_0x2b25b1,'style',_0x5612d7);
_0x2b25b1['style']['visibility']=_0x23b58c;

}
},'css':function(_0x1133ac,_0x2dc4b0){
if(this['JQUERYAVAILABLE'])_0x1133ac['css'](_0x2dc4b0);
else{
var _0x34fa89='',_0x2a3ce8;
for(_0x2a3ce8 in _0x2dc4b0)_0x34fa89+=_0x2a3ce8+':'+_0x2dc4b0[_0x2a3ce8]+';
';
this['attr'](_0x1133ac,'style',_0x34fa89);

}
},'getOffsets':function(_0x24b092){
return this['JQUERYAVAILABLE']?(_0x24b092=_0x24b092['offset'](),{
'left':_0x24b092['left'],'top':_0x24b092['top']
}):{
'left':_0x24b092['offsetLeft'],'top':_0x24b092['offsetTop']
};

},'attr':function(_0xb5eeb2,_0x251075,_0x3021b4){
if('undefined'===typeof _0x3021b4)return this['JQUERYAVAILABLE']?_0xb5eeb2['attr'](_0x251075):_0xb5eeb2['getAttribute'](_0x251075);
this['JQUERYAVAILABLE']?_0xb5eeb2['attr'](_0x251075,_0x3021b4):_0xb5eeb2['setAttribute'](_0x251075,_0x3021b4);

},'show':function(_0x5dcb1f){
_0x5dcb1f&&'undefined'!==typeof _0x5dcb1f&&(this['JQUERYAVAILABLE']?(_0x5dcb1f['show'](),_0x5dcb1f['css']('visibility','visible')):_0x5dcb1f&&(_0x5dcb1f['style']?_0x5dcb1f['style']['visibility']='visible':_0x5dcb1f[0x0]&&(_0x5dcb1f[0x0]['style']['visibility']='visible')));

},'hide':function(_0x17bdc7){
_0x17bdc7&&'undefined'!==typeof _0x17bdc7&&(this['JQUERYAVAILABLE']?(_0x17bdc7['hide'](),_0x17bdc7['css']('visibility','hidden')):_0x17bdc7&&(_0x17bdc7['style']?_0x17bdc7['style']['visibility']='hidden':_0x17bdc7[0x0]&&(_0x17bdc7[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x2785f4){
for(var _0x20cdb3=window['location']['search']['substring'](0x1)['split']('&'),_0x1918c6=0x0;
_0x1918c6<_0x20cdb3['length'];
_0x1918c6++){
var _0x5ee6b4=_0x20cdb3[_0x1918c6]['split']('=');
if(decodeURIComponent(_0x5ee6b4[0x0])==_0x2785f4)return decodeURIComponent(_0x5ee6b4[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x3b6c58=this['getQueryVariable']('device');
if(_0x3b6c58)switch(_0x3b6c58){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xa15825=this['getQueryVariable']('force-rotate');
if(_0xa15825)switch(_0xa15825){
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
Vector2=function(_0x53cbb7,_0x1afc04){
this['x']=_0x53cbb7||0x0;
this['y']=_0x1afc04||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x929229){
typeof _0x929229===this['valType']&&(this['y']=_0x929229);
return this['y'];

},'col':function(_0x50904b){
typeof _0x50904b===this['valType']&&(this['x']=_0x50904b);
return this['x'];

},'add':function(_0x3ffefe){
_0x3ffefe instanceof Vector2?(this['x']+=_0x3ffefe['x'],this['y']+=_0x3ffefe['y']):(this['x']+=_0x3ffefe,this['y']+=_0x3ffefe);
return this;

},'sub':function(_0x3d5a21){
_0x3d5a21 instanceof Vector2?(this['x']-=_0x3d5a21['x'],this['y']-=_0x3d5a21['y']):(this['x']-=_0x3d5a21,this['y']-=_0x3d5a21);
return this;

},'mul':function(_0x4cc508){
_0x4cc508 instanceof Vector2?(this['x']*=_0x4cc508['x'],this['y']*=_0x4cc508['y']):(this['x']*=_0x4cc508,this['y']*=_0x4cc508);
return this;

},'div':function(_0x575970){
_0x575970 instanceof Vector2?(0x0!=_0x575970['x']&&(this['x']/=_0x575970['x']),0x0!=_0x575970['y']&&(this['y']/=_0x575970['y'])):0x0!=_0x575970&&(this['x']/=_0x575970,this['y']/=_0x575970);
return this;

},'equals':function(_0x1802a8){
return this['x']==_0x1802a8['x']&&this['y']==_0x1802a8['y'];

},'dot':function(_0x3b2cb1){
return this['x']*_0x3b2cb1['x']+this['y']*_0x3b2cb1['y'];

},'cross':function(_0x3a8aac){
return this['x']*_0x3a8aac['y']-this['y']*_0x3a8aac['x'];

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

},'angleTo':function(_0x1d8097){
return Math['acos'](this['dot'](_0x1d8097)/(this['length']()*_0x1d8097['length']()));

},'toArray':function(_0x291bba){
return[this['x'],this['y']]['slice'](0x0,_0x291bba||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x4e9369,_0x196c0a){
this['x']=_0x4e9369;
this['y']=_0x196c0a;
return this;

},'unit':function(){
var _0x239af0=this['length']();
if(0x0<_0x239af0)return new Vector2(this['x']/_0x239af0,this['y']/_0x239af0);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x1ff3aa=this['x'];
this['x']=-this['y'];
this['y']=_0x1ff3aa;
return this;

},'turnLeft':function(){
var _0x3a0c60=this['x'];
this['x']=this['y'];
this['y']=-_0x3a0c60;
return this;

},'rotate':function(_0x1d3392){
var _0x4d86bc=this['clone']();
this['x']=_0x4d86bc['x']*Math['cos'](_0x1d3392)-_0x4d86bc['y']*Math['sin'](_0x1d3392);
this['y']=_0x4d86bc['x']*Math['sin'](_0x1d3392)+_0x4d86bc['y']*Math['cos'](_0x1d3392);
return this;

}
};
Vector2['negative']=function(_0x273022){
return new Vector2(-_0x273022['x'],-_0x273022['y']);

};
Vector2['add']=function(_0x28219a,_0xe8cda1){
return _0xe8cda1 instanceof Vector2?new Vector2(_0x28219a['x']+_0xe8cda1['x'],_0x28219a['y']+_0xe8cda1['y']):new Vector2(_0x28219a['x']+v,_0x28219a['y']+v);

};
Vector2['subtract']=function(_0x34f182,_0x21fd92){
return _0x21fd92 instanceof Vector2?new Vector2(_0x34f182['x']-_0x21fd92['x'],_0x34f182['y']-_0x21fd92['y']):new Vector2(_0x34f182['x']-v,_0x34f182['y']-v);

};
Vector2['multiply']=function(_0x2a8b89,_0x1768c3){
return _0x1768c3 instanceof Vector2?new Vector2(_0x2a8b89['x']*_0x1768c3['x'],_0x2a8b89['y']*_0x1768c3['y']):new Vector2(_0x2a8b89['x']*v,_0x2a8b89['y']*v);

};
Vector2['divide']=function(_0x591519,_0x141c26){
return _0x141c26 instanceof Vector2?new Vector2(_0x591519['x']/_0x141c26['x'],_0x591519['y']/_0x141c26['y']):new Vector2(_0x591519['x']/v,_0x591519['y']/v);

};
Vector2['equals']=function(_0x4547c5,_0x275c61){
return _0x4547c5['x']==_0x275c61['x']&&_0x4547c5['y']==_0x275c61['y'];

};
Vector2['dot']=function(_0x3bbc54,_0x365b56){
return _0x3bbc54['x']*_0x365b56['x']+_0x3bbc54['y']*_0x365b56['y'];

};
Vector2['cross']=function(_0x41dfc0,_0x10fd61){
return _0x41dfc0['x']*_0x10fd61['y']-_0x41dfc0['y']*_0x10fd61['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x280,0x3c0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x280,0x3c0)
},'windowSize':new Vector2(window['innerWidth'],window['innerHeight']),'scaleRatioMultiplier':new Vector2(0x1,0x1),'sizeRatio':new Vector2(0x1,0x1),'scale':0x1,'domHandler':null,'dynamicClickableEntityDivs':{

},'coreDivsToResize':['#canvas','#play'],'adsToResize':{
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
},'init':function(_0x293b90){
this['domHandler']=_0x293b90;
if('undefined'===typeof _0x293b90)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x20d4f7=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x20d4f7['x'],this['mobile']['actualSize']['y']/_0x20d4f7['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x56676e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x56676e=_0x56676e['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x20d4f7['x']*_0x56676e;
this['mobile']['actualSize']['y']=_0x20d4f7['y']*_0x56676e;
this['scaleRatioMultiplier']['x']=_0x56676e;
this['scaleRatioMultiplier']['y']=_0x56676e;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x20d4f7=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x20d4f7['x'],this['desktop']['actualSize']['y']/_0x20d4f7['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x56676e=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x56676e=_0x56676e['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x20d4f7['x']*_0x56676e,this['desktop']['actualSize']['y']=_0x20d4f7['y']*_0x56676e,this['scaleRatioMultiplier']['x']=_0x56676e,this['scaleRatioMultiplier']['y']=_0x56676e);

},'resizeLayers':function(){
for(var _0x63a37c=0x0;
_0x63a37c<this['coreDivsToResize']['length'];
_0x63a37c++){
var _0x11b1c0=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x63a37c]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x580c36=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x76eddf=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x580c36&&(_0x580c36=0x0);
0x0>_0x76eddf&&(_0x76eddf=0x0);
ig['domHandler']['resizeOffset'](_0x11b1c0,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x580c36,_0x76eddf);
var _0x5db9c7=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x11b1c0,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x5db9c7=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x580c36=Math['min'](_0x5db9c7['x'],_0x5db9c7['y']),_0x5db9c7=this['mobile']['actualResolution']['y']*_0x580c36,_0x266b2c=this['mobile']['actualResolution']['x']*_0x580c36,_0x580c36=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x5db9c7/0x2),_0x76eddf=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x266b2c/0x2);
0x0>_0x580c36&&(_0x580c36=0x0);
0x0>_0x76eddf&&(_0x76eddf=0x0);
ig['domHandler']['resizeOffset'](_0x11b1c0,Math['floor'](_0x5db9c7),Math['floor'](_0x266b2c),_0x580c36,_0x76eddf);

}
}else ig['domHandler']['resize'](_0x11b1c0,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x11b1c0,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x580c36=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x76eddf=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x580c36&&(_0x580c36=0x0),0x0>_0x76eddf&&(_0x76eddf=0x0),ig['domHandler']['resizeOffset'](_0x11b1c0,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x580c36,_0x76eddf));

}for(var _0x3aa826 in this['adsToResize'])_0x63a37c=ig['domHandler']['getElementById']('#'+_0x3aa826),_0x11b1c0=ig['domHandler']['getElementById']('#'+_0x3aa826+'-Box'),_0x5db9c7=(window['innerWidth']-this['adsToResize'][_0x3aa826]['box-width'])/0x2+'px',_0x580c36=(window['innerHeight']-this['adsToResize'][_0x3aa826]['box-height'])/0x2+'px',_0x63a37c&&ig['domHandler']['css'](_0x63a37c,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x11b1c0&&ig['domHandler']['css'](_0x11b1c0,{
'left':_0x5db9c7,'top':_0x580c36
});
_0x63a37c=ig['domHandler']['getElementById']('#canvas');
_0x11b1c0=ig['domHandler']['getOffsets'](_0x63a37c);
_0x63a37c=_0x11b1c0['left'];
_0x11b1c0=_0x11b1c0['top'];
_0x5db9c7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x3aa826 in this['dynamicClickableEntityDivs']){
_0x580c36=ig['domHandler']['getElementById']('#'+_0x3aa826);
if(ig['ua']['mobile']){
var _0x266b2c=this['dynamicClickableEntityDivs'][_0x3aa826]['entity_pos_x'],_0x84aad1=this['dynamicClickableEntityDivs'][_0x3aa826]['entity_pos_y'],_0x4511db=this['dynamicClickableEntityDivs'][_0x3aa826]['width'],_0x76eddf=this['dynamicClickableEntityDivs'][_0x3aa826]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x266b2c=Math['floor'](_0x63a37c+_0x266b2c*this['scaleRatioMultiplier']['x'])+'px',_0x84aad1=Math['floor'](_0x11b1c0+_0x84aad1*this['scaleRatioMultiplier']['y'])+'px',_0x4511db=Math['floor'](_0x4511db*this['scaleRatioMultiplier']['x'])+'px',_0x76eddf=Math['floor'](_0x76eddf*this['scaleRatioMultiplier']['y'])+'px'):(_0x266b2c=Math['floor'](_0x266b2c*this['sizeRatio']['x'])+'px',_0x84aad1=Math['floor'](_0x84aad1*this['sizeRatio']['y'])+'px',_0x4511db=Math['floor'](_0x4511db*this['sizeRatio']['x'])+'px',_0x76eddf=Math['floor'](_0x76eddf*this['sizeRatio']['y'])+'px');

}else _0x266b2c=this['dynamicClickableEntityDivs'][_0x3aa826]['entity_pos_x'],_0x84aad1=this['dynamicClickableEntityDivs'][_0x3aa826]['entity_pos_y'],_0x4511db=this['dynamicClickableEntityDivs'][_0x3aa826]['width'],_0x76eddf=this['dynamicClickableEntityDivs'][_0x3aa826]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x266b2c=Math['floor'](_0x266b2c*this['sizeRatio']['x'])+'px',_0x84aad1=Math['floor'](_0x84aad1*this['sizeRatio']['y'])+'px',_0x4511db=Math['floor'](_0x4511db*this['sizeRatio']['x'])+'px',_0x76eddf=Math['floor'](_0x76eddf*this['sizeRatio']['y'])+'px'):(_0x266b2c=Math['floor'](_0x63a37c+_0x266b2c*this['scaleRatioMultiplier']['x'])+'px',_0x84aad1=Math['floor'](_0x11b1c0+_0x84aad1*this['scaleRatioMultiplier']['y'])+'px',_0x4511db=Math['floor'](_0x4511db*this['scaleRatioMultiplier']['x'])+'px',_0x76eddf=Math['floor'](_0x76eddf*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x580c36,{
'float':'left','position':'absolute','left':_0x266b2c,'top':_0x84aad1,'width':_0x4511db,'height':_0x76eddf,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x3aa826]['font-size']&&ig['domHandler']['css'](_0x580c36,{
'font-size':this['dynamicClickableEntityDivs'][_0x3aa826]['font-size']*_0x5db9c7+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x3c874a=!0x1,_0x3c874a=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x290667=this['domHandler']['getElementById']('#orientate'),_0x440b32=this['domHandler']['getElementById']('#game');
_0x3c874a?(this['domHandler']['show'](_0x440b32),this['domHandler']['hide'](_0x290667),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x440b32),this['domHandler']['hide'](_0x290667),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x3b13bb in this['adsToResize']){
var _0x4b66a0=ig['domHandler']['getElementById']('#'+_0x3b13bb),_0x5ac8ac=ig['domHandler']['getElementById']('#'+_0x3b13bb+'-Box'),_0x517bda=(window['innerWidth']-this['adsToResize'][_0x3b13bb]['box-width'])/0x2+'px',_0x373077=(window['innerHeight']-this['adsToResize'][_0x3b13bb]['box-height'])/0x2+'px';
_0x4b66a0&&ig['domHandler']['css'](_0x4b66a0,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x5ac8ac&&ig['domHandler']['css'](_0x5ac8ac,{
'left':_0x517bda,'top':_0x373077
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x42be15){
_0x42be15['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x3ff696){
_0x3ff696['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x1dee8f){
_0x1dee8f['preventDefault']();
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
document['ontouchmove']=function(_0x2d02a5){
window['scrollTo'](0x0,0x1);
_0x2d02a5['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x505c7e=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x14da13='ontouchstart'in document['documentElement'];
if(_0x505c7e&&_0x14da13){
var _0x443966=_0x505c7e=!0x1,_0x2deae3=0x0,_0x27f34e=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x505c7e=!0x0);

}catch(_0x49cdbd){

}try{
if(_0x505c7e)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x5944d6){

}_0x505c7e=document['head']||document['body'];
_0x14da13=document['createElement']('style');
_0x14da13['type']='text/css';
_0x14da13['styleSheet']?_0x14da13['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x14da13['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x505c7e['appendChild'](_0x14da13);
try{
addEventListener('test',null,{
get 'passive'(){
_0x443966=!0x0;

}
});

}catch(_0x44981d){

}document['addEventListener']('touchstart',function(_0x3594d5){
0x1===_0x3594d5['touches']['length']&&(_0x2deae3=_0x3594d5['touches'][0x0]['clientY'],_0x27f34e=0x0===window['pageYOffset']);

},!!_0x443966&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0xca86d2){
var _0x49a050;
if(_0x49a050=_0x27f34e){
_0x27f34e=!0x1;
_0x49a050=_0xca86d2['touches'][0x0]['clientY'];
var _0x2296a2=_0x49a050-_0x2deae3;
_0x49a050=(_0x2deae3=_0x49a050,0x0<_0x2296a2);

}if(_0x49a050)return _0xca86d2['preventDefault']();

},!!_0x443966&&{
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
},'run':function(_0x2fede9,_0xdfc24a){
if(this['apiAvailable'][_0x2fede9])this['apiAvailable'][_0x2fede9](_0xdfc24a);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x0,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x1cf432){
this['debug']&&console['log']('play\x20sound\x20',_0x1cf432);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x43d329){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x43d329?this['stayMuteFlag']=!0x0:_0x43d329&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x37ce14){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x37ce14?this['stayMuteFlag']=!0x1:_0x37ce14&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x16c62c,_0x18f56e){
this['parent'](_0x16c62c,_0x18f56e);
for(var _0x171584 in _0x16c62c)this['soundList'][_0x171584]=_0x171584,ig['music']['add'](_0x16c62c[_0x171584]['path']+'.*',_0x171584);
_0x18f56e&&_0x18f56e['loop']&&(ig['music']['loop']=_0x18f56e['loop']);

},'play':function(_0x229eaa){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x229eaa?ig['music']['play'](_0x229eaa):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x3fe6c0){
console['log']('impactmusic:',_0x3fe6c0);
ig['music']['volume']=0x0>_0x3fe6c0?0x0:isNaN(_0x3fe6c0)?0x1:0x1<_0x3fe6c0?0x1:_0x3fe6c0;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3e7058){
this['parent'](_0x3e7058);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x4168c9){
this['parent'](_0x4168c9);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x39ad3b,_0x4057b2){
this['parent'](_0x39ad3b,_0x4057b2);
for(var _0x4261bf in _0x39ad3b){
var _0x433881=new ig['Sound'](_0x39ad3b[_0x4261bf]['path']+'.*');
this['soundList'][_0x4261bf]=_0x433881;

}
},'play':function(_0x48a4ef){
this['stayMuteFlag']||('object'===typeof _0x48a4ef?(console['log'](_0x48a4ef+'\x20exists'),_0x48a4ef['play']()):'string'===typeof _0x48a4ef&&this['soundList'][_0x48a4ef]['play']());

},'stop':function(_0x4c2b50){
this['parent'](_0x4c2b50);
_0x4c2b50['stop']();

},'volume':function(_0x3dcea6){
ig['soundManager']['volume']=0x0>_0x3dcea6?0x0:isNaN(_0x3dcea6)?0x1:0x1<_0x3dcea6?0x1:_0x3dcea6;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x242f83){
this['parent'](_0x242f83);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x13e7d2){
this['parent'](_0x13e7d2);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x245917,_0x125d18){
this['parent'](_0x245917,_0x125d18);
for(var _0x3e5f12 in _0x245917){
var _0x1d5391=_0x245917[_0x3e5f12]['path'],_0x1d5391=new Howl({
'src':[_0x1d5391+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1d5391+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x3e5f12]=_0x1d5391;

}
},'play':function(_0x31fa32){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x31fa32?_0x31fa32['play']():'string'===typeof _0x31fa32&&this['soundList'][_0x31fa32]['play']());

},'stop':function(_0x120fa0){
this['parent'](_0x120fa0);
'object'===typeof _0x120fa0?_0x120fa0['stop']():'string'===typeof _0x120fa0&&this['soundList'][_0x120fa0]['stop']();

},'volume':function(_0x3cd0b1){
for(var _0xdc5f3 in this['soundList']){
if(0x0>_0x3cd0b1){
this['soundList'][_0xdc5f3]['volume'](0x0);
break;

}isNaN(_0x3cd0b1)?this['soundList'][_0xdc5f3]['volume'](0x1):0x1<_0x3cd0b1?this['soundList'][_0xdc5f3]['volume'](0x1):this['soundList'][_0xdc5f3]['volume'](_0x3cd0b1);

}
},'getVolume':function(){
for(var _0x59bb36 in this['soundList'])return this['soundList'][_0x59bb36]['volume']();

},'mute':function(_0x51ee0e){
this['parent'](_0x51ee0e);
Howler['mute'](!0x0);

},'unmute':function(_0x559f53){
this['parent'](_0x559f53);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x33e4c2,_0x47078e){
this['parent'](_0x33e4c2,_0x47078e);
for(var _0x27e41e in _0x33e4c2){
var _0x3e6d99=_0x33e4c2[_0x27e41e]['path'],_0x3e6d99=new Howl({
'src':[_0x3e6d99+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3e6d99+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x27e41e]=_0x3e6d99;

}
},'play':function(_0x21c741){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x21c741)this['bgmPlaying']=!0x0,_0x21c741['play']();
else if('string'===typeof _0x21c741)this['bgmPlaying']=!0x0,this['soundList'][_0x21c741]['play']();
else for(var _0x14f7e5 in this['soundList']){
this['soundList'][_0x14f7e5]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x40ae9d){
this['parent'](_0x40ae9d);
if(this['bgmPlaying']){
for(var _0x49b75c in this['soundList'])this['soundList'][_0x49b75c]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x5f1a43){
console['log']('howler',_0x5f1a43);
for(var _0x1f27ca in this['soundList']){
if(0x0>_0x5f1a43){
this['soundList'][_0x1f27ca]['volume'](0x0);
break;

}isNaN(_0x5f1a43)?this['soundList'][_0x1f27ca]['volume'](0x1):0x1<_0x5f1a43?this['soundList'][_0x1f27ca]['volume'](0x1):this['soundList'][_0x1f27ca]['volume'](_0x5f1a43);

}
},'getVolume':function(){
for(var _0x2b3d58 in this['soundList'])return this['soundList'][_0x2b3d58]['volume']();

},'mute':function(_0x9cc7aa){
this['parent'](_0x9cc7aa);
Howler['mute'](!0x0);

},'unmute':function(_0x48bc40){
this['parent'](_0x48bc40);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x31a06a,_0x30edd4){
this['parent'](_0x31a06a,_0x30edd4);
for(var _0x39245b in _0x31a06a){
this['soundList'][_0x39245b]=_0x39245b;
var _0x17fe64=_0x31a06a[_0x39245b]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x17fe64+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x17fe64+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x31a06a[_0x39245b]['startMp3'],'end':_0x31a06a[_0x39245b]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x39eba){
console['log']('jukebox:',_0x39eba);
0x0>=_0x39eba?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x39eba)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x39eba?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x39eba);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x128173){
this['parent'](_0x128173);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x24ed8c){
this['parent'](_0x24ed8c);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x44cd4c){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4e1e3f){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2d4753){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x44cd4c));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x44cd4c,this['initWebAudio'](_0x44cd4c));

},'initWebAudio':function(_0xa94506){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0xa5e787='start',_0x54209b='stop',_0x5e625a=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5e625a['start']&&(_0xa5e787='noteOn');
this['webaudio']['compatibility']['start']=_0xa5e787;
'function'!==typeof _0x5e625a['stop']&&(_0x54209b='noteOff');
this['webaudio']['compatibility']['stop']=_0x54209b;
for(var _0x25175b in _0xa94506){
this['soundList'][_0x25175b]=_0x25175b;
var _0x54209b=_0xa94506[_0x25175b]['path'],_0xa5e787=_0x54209b+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3ef0d6=_0x54209b+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3ef0d6=_0xa5e787):(_0x54209b=navigator['userAgent']['toLowerCase'](),-0x1!=_0x54209b['indexOf']('safari')&&-0x1>=_0x54209b['indexOf']('chrome')&&(_0x3ef0d6=_0xa5e787),_0x54209b['indexOf']('win64')&&(_0x3ef0d6=_0xa5e787));
var _0x4f5db2=new XMLHttpRequest();
_0x4f5db2['open']('GET',_0x3ef0d6,!0x0);
_0x4f5db2['responseType']='arraybuffer';
_0x4f5db2['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x4f5db2['response'],function(_0x307c54){
this['webaudio']['buffer']=_0x307c54;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3ef0d6+'\x22.');

});

}['bind'](this);
_0x4f5db2['send']();
if(0x4==_0x4f5db2['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x296ad9){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0xa94506));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x2fa907=function(){
var _0x501c28=webaudio['context'],_0x271a7c=_0x501c28['createBuffer'](0x1,0x1,0x5622),_0x14d7d9=_0x501c28['createBufferSource']();
_0x14d7d9['buffer']=_0x271a7c;
_0x14d7d9['connect'](_0x501c28['destination']);
'undefined'===typeof _0x14d7d9['start']?_0x14d7d9['noteOn'](0x0):_0x14d7d9['start'](0x0);
setTimeout(function(){
(_0x14d7d9['playbackState']===_0x14d7d9['PLAYING_STATE']||_0x14d7d9['playbackState']===_0x14d7d9['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x2fa907,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x2fa907,!0x1);

}
},'initHTML5Audio':function(_0x3983d0){
if(this['useHTML5Audio']&&this['audio']){
var _0x4355cf=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x4355cf['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x4355cf['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4355cf['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4355cf['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4355cf['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x4355cf['canPlayType']('audio/x-m4a;
')||_0x4355cf['canPlayType']('audio/m4a;
')||_0x4355cf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4355cf['canPlayType']('audio/x-mp4;
')||_0x4355cf['canPlayType']('audio/mp4;
')||_0x4355cf['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4355cf['canPlayType']('audio/webm;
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
for(var _0x8978b7 in _0x3983d0){
this['soundList'][_0x8978b7]=_0x8978b7;
var _0x5626cb=_0x3983d0[_0x8978b7]['path'],_0x4355cf=_0x5626cb+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5626cb=_0x5626cb+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x54a6c9=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x54a6c9=_0x4355cf:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x54a6c9=_0x5626cb);
if(_0x54a6c9){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x54a6c9=_0x5626cb):(_0x3983d0=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3983d0['indexOf']('safari')&&-0x1>=_0x3983d0['indexOf']('chrome')&&(_0x54a6c9=_0x5626cb));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x54a6c9;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x54a6c9;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x155174=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x155174,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x155174,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x45a620,_0x261f2e){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x261f2e&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x2a5c8d='start',_0x38530f='stop',_0x1f3d03=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x1f3d03['start']&&(_0x2a5c8d='noteOn');
this['webaudio']['compatibility']['start']=_0x2a5c8d;
'function'!==typeof _0x1f3d03['stop']&&(_0x38530f='noteOff');
this['webaudio']['compatibility']['stop']=_0x38530f;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x1f94f3){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x45a620||isNaN(_0x45a620))_0x45a620=0x0,this['pausedTime']&&(_0x45a620=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x45a620,this['webaudio']['buffer']['duration']-_0x45a620),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x45a620));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x45a620);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x4dd214=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x45a620)&&(_0x45a620=0x0,this['pausedTime']&&(_0x45a620=this['pausedTime'])),_0x2a5c8d=this['_duration']-_0x45a620,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x21e1bd=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x21e1bd;

}this['play']();

}['bind'](this),0x3e8*_0x2a5c8d+this['playDelay']),0x4===_0x4dd214['readyState']||!_0x4dd214['readyState']&&navigator['isCocoonJS'])_0x4dd214['readyState']=0x4,_0x4dd214['currentTime']=_0x45a620,_0x4dd214['muted']=this['muteFlag']||_0x4dd214['muted'],_0x4dd214['volume']=this['_volume'],setTimeout(function(){
_0x4dd214['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x233378=function(){
typeof('function'==this['play'])&&(this['play'](),_0x4dd214['removeEventListener']('canplaythrough',_0x233378,!0x1));

}['bind'](this);
_0x4dd214['addEventListener']('canplaythrough',_0x233378,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x15d8c8=this['audio'];
0x4==_0x15d8c8['readyState']&&(this['pausedTime']=_0x15d8c8['currentTime'],_0x15d8c8['currentTime']=0x0,_0x15d8c8['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0xa558fa){
if(isNaN(_0xa558fa)||null==_0xa558fa)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0xa558fa,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x5b8015){
this['parent'](_0x5b8015);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x59fd92){
this['parent'](_0x59fd92);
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
},'shootSound':{
'path':'media/audio/play/shoot'
},'explosionPlayerSound':{
'path':'media/audio/play/explosion-player'
},'explosionSound':{
'path':'media/audio/play/explosion'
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

},'muteSFX':function(_0x2893d3){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2893d3);

},'muteBGM':function(_0x2b41cc){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x2b41cc);

},'unmuteSFX':function(_0x5d0e9c){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x5d0e9c);

},'unmuteBGM':function(_0x3394d4){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x3394d4);

},'muteAll':function(_0x2b39ad){
this['muteSFX'](_0x2b39ad);
this['muteBGM'](_0x2b39ad);

},'unmuteAll':function(_0x381b3f){
this['unlockWebAudio']();
this['unmuteSFX'](_0x381b3f);
this['unmuteBGM'](_0x381b3f);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x1ecd49;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x4eeee6=this['bgmPlayer']['jukeboxPlayer'];
if(_0x4eeee6){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x1ecd49=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x366abe=0.1;
ig['ua']['mobile']&&(_0x366abe=0.115,ig['ua']['android']&&(_0x366abe=0.45,_0x1ecd49&&(_0x366abe=0.3)));
_0x4eeee6['settings']['spritemap']['music']&&(_0x1ecd49=_0x4eeee6['settings']['spritemap']['music']['end']-_0x366abe,_0x4eeee6['getCurrentTime']()>=_0x1ecd49&&(_0x1ecd49=_0x4eeee6['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x4eeee6['play'](_0x1ecd49,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x366abe)):_0x4eeee6['setCurrentTime'](_0x1ecd49)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1ecd49=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x366abe=0.1,ig['ua']['mobile']&&(_0x366abe=0.115,ig['ua']['android']&&(_0x366abe=0.45,_0x1ecd49&&(_0x366abe=0.3))),_0x4eeee6=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x4eeee6=0.05),ig['music']['currentTrack']&&(_0x1ecd49=ig['music']['currentTrack']['duration']-_0x366abe,ig['music']['currentTrack']['currentTime']>=_0x1ecd49&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x4eeee6,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x366abe)):ig['music']['currentTrack']['currentTime']=_0x4eeee6)));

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
var _0x213039=null;
this['browserPrefixes']['forEach'](function(_0x8e7e7b){
if(this['getHiddenPropertyName'](_0x8e7e7b)in document)return _0x213039=_0x8e7e7b;

}['bind'](this));
return _0x213039;

},'getHiddenPropertyName':function(_0xc78453){
return _0xc78453?_0xc78453+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x5cd624){
return(_0x5cd624?_0x5cd624:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x1622ce){
return _0x1622ce?_0x1622ce+'VisibilityState':'visibilityState';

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

},'focus':function(_0x283e19){
window['focus']&&_0x283e19&&window['focus']();

},'handleDelayedEvent':function(_0x2da125){
if(!this['hasView']()||'pause'===_0x2da125['type']||'pageHide'===_0x2da125['type']||'blur'===_0x2da125['type']||'focusout'===_0x2da125['type']){
if('blur'===_0x2da125['type']||'focusout'===_0x2da125['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x2da125);

}if('focus'===_0x2da125['type']||'focusin'===_0x2da125['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x2da125);

},'startDelayedEventHandler':function(_0x3c9f97){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x413ef6){
this['handleDelayedEvent'](_0x413ef6);

}['bind'](this,_0x3c9f97),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3c9f97):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0xf9ee0d){
this['handleDelayedEvent'](_0xf9ee0d);

}['bind'](this,_0x3c9f97),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3c9f97):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x1e150a){
this['handleDelayedEvent'](_0x1e150a);

}['bind'](this,_0x3c9f97),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x3c9f97);

},'onChange':function(_0x264bcb){
this['startDelayedEventHandler'](_0x264bcb);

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

},'isSet':function(_0x3a7c47){
return null!==this['get'](_0x3a7c47);

},'initUnset':function(_0x899a6f,_0x122a28){
null===this['get'](_0x899a6f)&&this['set'](_0x899a6f,_0x122a28);

},'get':function(_0x487e4c){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x487e4c));

}catch(_0x561403){
return window['localStorage']['getItem'](_0x487e4c);

}
},'getInt':function(_0xe1a032){
return~~this['get'](_0xe1a032);

},'getFloat':function(_0x2540d1){
return parseFloat(this['get'](_0x2540d1));

},'getBool':function(_0x404e58){
return!!this['get'](_0x404e58);

},'key':function(_0x455446){
return this['isCapable']()?window['localStorage']['key'](_0x455446):null;

},'set':function(_0x336562,_0x1192a8){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x336562,JSON['stringify'](_0x1192a8));

}catch(_0x13b64b){
console['log'](_0x13b64b);

}
},'setHighest':function(_0x5333f6,_0x2fa5b6){
_0x2fa5b6>this['getFloat'](_0x5333f6)&&this['set'](_0x5333f6,_0x2fa5b6);

},'remove':function(_0xe437f){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xe437f);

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
for(var _0x11c959 in this['bindings']){
this[_0x11c959]=_0x11c959;
for(var _0x5c28e3=0x0;
_0x5c28e3<this['bindings'][_0x11c959]['length'];
_0x5c28e3++)ig['input']['bind'](this['bindings'][_0x11c959][_0x5c28e3],_0x11c959);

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
for(var _0x1a556d in this['bindings']){
this[_0x1a556d]=_0x1a556d;
for(var _0x4588d2=0x0;
_0x4588d2<this['bindings'][_0x1a556d]['length'];
_0x4588d2++)ig['input']['bind'](this['bindings'][_0x1a556d][_0x4588d2],_0x1a556d);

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
var _0x26a8fa=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x26a8fa&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x26a8fa;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x476bb6){
return'object'==typeof _0x476bb6?_0x476bb6['pressed']:0x1==_0x476bb6;

},'buttonDown':function(_0x310903){
if(_0x310903=this['bindings'][_0x310903])this['states'][_0x310903]=!0x0,this['downLocks'][_0x310903]||(this['presses'][_0x310903]=!0x0,this['downLocks'][_0x310903]=!0x0);

},'buttonUp':function(_0x41c9c9){
if((_0x41c9c9=this['bindings'][_0x41c9c9])&&this['downLocks'][_0x41c9c9]&&!this['upLocks'][_0x41c9c9])this['states'][_0x41c9c9]=!0x1,this['releases'][_0x41c9c9]=!0x0,this['upLocks'][_0x41c9c9]=!0x0;

},'clearPressed':function(){
for(var _0x3d23fe in this['releases'])this['states'][_0x3d23fe]=!0x1,this['downLocks'][_0x3d23fe]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x14849d,_0x1cdeb7){
this['bindings'][_0x14849d]=_0x1cdeb7;

},'unbind':function(_0x5e2e56){
this['releases'][this['bindings'][_0x5e2e56]]=!0x0;
this['bindings'][_0x5e2e56]=null;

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

},'state':function(_0x3adeec){
return this['states'][_0x3adeec];

},'pressed':function(_0x241e16){
return this['presses'][_0x241e16];

},'released':function(_0x845b6d){
return this['releases'][_0x845b6d];

},'clamp':function(_0x1e9107,_0x13b4a0,_0x3288d3){
return _0x1e9107<_0x13b4a0?_0x13b4a0:_0x1e9107>_0x3288d3?_0x3288d3:_0x1e9107;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x3c7b50 in this['bindings']){
for(var _0x2490c4=!0x1,_0x16ead6=0x0;
_0x16ead6<this['list']['length'];
_0x16ead6++){
var _0x76c3bf=this['list'][_0x16ead6];
if(_0x76c3bf&&_0x76c3bf['buttons']&&this['buttonPressed'](_0x76c3bf['buttons'][_0x3c7b50])){
_0x2490c4=!0x0;
break;

}
}_0x2490c4?this['buttonDown'](_0x3c7b50):this['buttonUp'](_0x3c7b50);

}for(_0x16ead6=0x0;
_0x16ead6<this['list']['length'];
_0x16ead6++)if((_0x76c3bf=this['list'][_0x16ead6])&&_0x76c3bf['axes']){
_0x3c7b50=_0x76c3bf['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x2490c4=_0x76c3bf['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4c6a1b=_0x76c3bf['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x76c3bf=_0x76c3bf['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3c7b50)?0x0:_0x3c7b50;
this['leftStick']['y']+=isNaN(_0x2490c4)?0x0:_0x2490c4;
this['rightStick']['x']+=isNaN(_0x4c6a1b)?0x0:_0x4c6a1b;
this['rightStick']['y']+=isNaN(_0x76c3bf)?0x0:_0x76c3bf;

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
for(var _0x1658b3 in this['bindings'])for(var _0x535fc3=0x0;
_0x535fc3<this['bindings'][_0x1658b3]['length'];
_0x535fc3++)ig['gamepadInput']['bind'](this['bindings'][_0x1658b3][_0x535fc3],_0x1658b3);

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
for(var _0x877a78=[],_0x939972=0x0;
_0x939972<ig['multitouchInput']['touches']['length'];
_0x939972++){
var _0x3b5dd0=ig['multitouchInput']['touches'][_0x939972];
_0x877a78['push']({
'x':_0x3b5dd0['x'],'y':_0x3b5dd0['y']
});

}return _0x877a78;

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

},'touchmove':function(_0x2401a8){
if(ig['ua']['touchDevice']){
var _0x449ab5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x435d76=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x449ab5=ig['system']['scale']*(_0x449ab5/ ig['system']['realWidth']),_0x435d76=ig['system']['scale']*(_0x435d76/ ig['system']['realHeight']);
if(_0x2401a8['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2401a8['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x230346={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x230346=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xf5005a=0x0;
_0xf5005a<_0x2401a8['touches']['length'];
_0xf5005a++){
var _0x32ecdd=_0x2401a8['touches'][_0xf5005a];
_0x32ecdd&&this['touches']['push']({
'x':(_0x32ecdd['clientX']-_0x230346['left'])/_0x449ab5,'y':(_0x32ecdd['clientY']-_0x230346['top'])/_0x435d76
});

}
}else this['windowMove'](_0x2401a8);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3bbafd){

}
},'touchdown':function(_0x163845){
var _0x4a7e47=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1ca727=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4a7e47=ig['system']['scale']*(_0x4a7e47/ ig['system']['realWidth']),_0x1ca727=ig['system']['scale']*(_0x1ca727/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x163845);
else if(ig['ua']['touchDevice']&&_0x163845['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x163845['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x80d0a6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x80d0a6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x54fe2b=0x0;
_0x54fe2b<_0x163845['touches']['length'];
_0x54fe2b++){
var _0x4082ca=_0x163845['touches'][_0x54fe2b];
_0x4082ca&&this['touches']['push']({
'x':(_0x4082ca['clientX']-_0x80d0a6['left'])/_0x4a7e47,'y':(_0x4082ca['clientY']-_0x80d0a6['top'])/_0x1ca727
});

}
}
},'touchup':function(_0x1b852d){
var _0x3e63a3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x3e63a3=ig['system']['scale']*(_0x3e63a3/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x1b852d);
else{
this['lastEventUp']=_0x1b852d;
var _0x300941={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x300941=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x1b852d=(_0x1b852d['changedTouches'][0x0]['clientX']-_0x300941['left'])/_0x3e63a3;
for(_0x3e63a3=0x0;
_0x3e63a3<this['touches']['length'];
_0x3e63a3++)this['touches'][_0x3e63a3]['x']>=_0x1b852d-0x28&&this['touches'][_0x3e63a3]['x']<=_0x1b852d+0x28&&this['touches']['splice'](_0x3e63a3,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4375c5){

}
},'windowKeyDown':function(_0x12b284){
var _0x31648a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3cea63=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x31648a=ig['system']['scale']*(_0x31648a/ ig['system']['realWidth']),_0x3cea63=ig['system']['scale']*(_0x3cea63/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x3f0135={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3f0135=ig['system']['canvas']['getBoundingClientRect']());
_0x12b284=_0x12b284['changedTouches']?_0x12b284['changedTouches']:[_0x12b284];
for(var _0x584731=0x0;
_0x584731<_0x12b284['length'];
++_0x584731){
for(var _0x5debc6=_0x12b284[_0x584731],_0x57aaec='undefined'!=typeof _0x5debc6['identifier']?_0x5debc6['identifier']:'undefined'!=typeof _0x5debc6['pointerId']?_0x5debc6['pointerId']:0x1,_0xb4f982=(_0x5debc6['clientX']-_0x3f0135['left'])/_0x31648a,_0x5debc6=(_0x5debc6['clientY']-_0x3f0135['top'])/_0x3cea63,_0x3c9d1e=0x0;
_0x3c9d1e<this['touches']['length'];
++_0x3c9d1e)this['touches'][_0x3c9d1e]['identifier']==_0x57aaec&&this['touches']['splice'](_0x3c9d1e,0x1);
this['touches']['push']({
'x':_0xb4f982,'y':_0x5debc6,'identifier':_0x57aaec
});

}for(_0x31648a=0x0;
_0x31648a<this['touches']['length'];
_0x31648a++);

}
},'windowKeyUp':function(_0x30dafe){
_0x30dafe='undefined'!=typeof _0x30dafe['identifier']?_0x30dafe['identifier']:'undefined'!=typeof _0x30dafe['pointerId']?_0x30dafe['pointerId']:0x1;
for(var _0x876a38=0x0;
_0x876a38<this['touches']['length'];
++_0x876a38)this['touches'][_0x876a38]['identifier']==_0x30dafe&&this['touches']['splice'](_0x876a38,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x48a532){

}
},'windowMove':function(_0x3b74ac){
var _0x2c6ed8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x195254=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2c6ed8=ig['system']['scale']*(_0x2c6ed8/ ig['system']['realWidth']),_0x195254=ig['system']['scale']*(_0x195254/ ig['system']['realHeight']),_0x188d64={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x188d64=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x426e5b='undefined'!=typeof _0x3b74ac['identifier']?_0x3b74ac['identifier']:'undefined'!=typeof _0x3b74ac['pointerId']?_0x3b74ac['pointerId']:0x1,_0x53bddf=0x0;
_0x53bddf<this['touches']['length'];
++_0x53bddf)if(this['touches'][_0x53bddf]['identifier']==_0x426e5b){
var _0x4ff2d2=(_0x3b74ac['clientY']-_0x188d64['top'])/_0x195254;
this['touches'][_0x53bddf]['x']=(_0x3b74ac['clientX']-_0x188d64['left'])/_0x2c6ed8;
this['touches'][_0x53bddf]['y']=_0x4ff2d2;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x29d5c2){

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

},'initUnset':function(_0x12af97,_0x344326){
null===this['get'](_0x12af97)&&this['set'](_0x12af97,_0x344326);

},'set':function(_0x5732c5,_0x5c83cb){
this['tempData'][_0x5732c5]=JSON['stringify'](_0x5c83cb);

},'setHighest':function(_0x3a0cef,_0x288d9a){
_0x288d9a>this['getFloat'](_0x3a0cef)&&this['set'](_0x3a0cef,_0x288d9a);

},'get':function(_0x28559b){
return'undefined'==typeof this['tempData'][_0x28559b]?null:JSON['parse'](this['tempData'][_0x28559b]);

},'getInt':function(_0x569797){
return~~this['get'](_0x569797);

},'getFloat':function(_0x2a8388){
return parseFloat(this['get'](_0x2a8388));

},'getBool':function(_0x45cf51){
return!!this['get'](_0x45cf51);

},'isSet':function(_0x347dd9){
return null!==this['get'](_0x347dd9);

},'remove':function(_0x398ca0){
delete this['tempData'][_0x398ca0];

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

}catch(_0x68546b){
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

},'press':function(_0x148e75){
return ig['input']['pressed'](_0x148e75)||this['gamepad']&&this['gamepad']['press'](_0x148e75)?!0x0:!0x1;

},'held':function(_0x144d3d){
return ig['input']['state'](_0x144d3d)||this['gamepad']&&this['gamepad']['state'](_0x144d3d)?!0x0:!0x1;

},'release':function(_0x4ba66e){
return ig['input']['released'](_0x4ba66e)||this['gamepad']&&this['gamepad']['released'](_0x4ba66e)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x1e8d5a,_0x28ad11,_0x2cbede,_0xd7cf17,_0x1141ef){
return _0x1e8d5a['x']>_0x28ad11+_0xd7cf17||_0x1e8d5a['x']<_0x28ad11||_0x1e8d5a['y']>_0x2cbede+_0x1141ef||_0x1e8d5a['y']<_0x2cbede?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x45c25a){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x2e70c7){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x2e70c7);

},'storageGet':function(_0x5dc158){
return!this['localStorageSupport']?null:this['storage']['get'](_0x5dc158);

},'storageSet':function(_0x29f7ca,_0x2cdf39){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x29f7ca,_0x2cdf39);

},'assert':function(_0x5b95f6,_0xbb8876,_0x3b08ac){
if(_0xbb8876!==_0x3b08ac)throw'actualValue:'+_0xbb8876+'\x20not\x20equal\x20to\x20testValue:'+_0x3b08ac+'\x20at\x20'+_0x5b95f6;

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
var _0x5db779=this['storage']['get'](this['storageName']);
if(null===_0x5db779||'undefined'===typeof _0x5db779)_0x5db779=this['initData']();
for(var _0x1fcc57 in _0x5db779)this['sessionData'][_0x1fcc57]=_0x5db779[_0x1fcc57];
this['storage']['set'](this['storageName'],_0x5db779);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x3b9a44=this['storage']['get'](this['storageName']),_0x35f9be;
for(_0x35f9be in _0x3b9a44)_0x3b9a44[_0x35f9be]=this['sessionData'][_0x35f9be];
this['storage']['set'](this['storageName'],_0x3b9a44);

};
ig['Game']['prototype']['load']=function(_0x2d8160){
return this['storage']['get'](this['storageName'])[_0x2d8160];

};
ig['Game']['prototype']['save']=function(_0x159179,_0x3504b2){
var _0x2db725=this['storage']['get'](this['storageName']);
_0x2db725[_0x159179]=_0x3504b2;
this['storage']['set'](this['storageName'],_0x2db725);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.jpg'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.jpg'),'customAnim':new ig['AnimationSheet']('media/graphics/splash/loading/anim.png',0x100,0xa0),'init':function(_0x99c36d,_0x6d9ade){
this['parent'](_0x99c36d,_0x6d9ade);
this['setupCustomAnimation']();
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0xeb7a05){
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

}catch(_0xbdb8db){
console['log'](_0xbdb8db);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0xeb7a05&&_0xeb7a05();

});

}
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
ig['system']['context']['save']();
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
ig['system']['context']['restore']();
var _0x192cff=ig['system']['scale'],_0xd119a1,_0x3b29bb,_0xb6e78b,_0x44605a;
ig['ua']['mobile']?(_0xd119a1=0xb4,_0x3b29bb=0x18):(_0xd119a1=0xfa,_0x3b29bb=0x1e);
_0xb6e78b=0.5*ig['system']['width']-_0xd119a1/0x2;
_0x44605a=0.67*ig['system']['height'];
ig['system']['context']['fillStyle']='#fff';
ig['system']['context']['fillRect'](_0xb6e78b*_0x192cff,_0x44605a*_0x192cff,_0xd119a1*_0x192cff,_0x3b29bb*_0x192cff);
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](_0xb6e78b*_0x192cff+_0x192cff,_0x44605a*_0x192cff+_0x192cff,_0xd119a1*_0x192cff-_0x192cff-_0x192cff,_0x3b29bb*_0x192cff-_0x192cff-_0x192cff);
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillRect'](_0xb6e78b*_0x192cff,_0x44605a*_0x192cff,_0xd119a1*_0x192cff*this['_drawStatus'],_0x3b29bb*_0x192cff);
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['font']='32px\x20montserrat';
_0xd119a1=_STRINGS['Splash']['Loading'];
_0x3b29bb=ig['system']['width']/0x2-ig['system']['context']['measureText'](_0xd119a1)['width']/0x2;
ig['system']['context']['fillText'](_0xd119a1,_0x3b29bb,_0x44605a*_0x192cff-0x14);
ig['system']['context']['font']='bold\x2014px\x20montserrat';
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['save']();
ig['system']['context']['font']='38pt\x20montserrat';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillText'](_STRINGS['Game']['Title'][0x0],ig['responsive']['width']/0x2,ig['responsive']['height']/0x4-0x50);
ig['system']['context']['font']='bold\x2078pt\x20montserrat';
ig['system']['context']['fillText'](_STRINGS['Game']['Title'][0x1],ig['responsive']['width']/0x2,ig['responsive']['height']/0x4+0x1e);
ig['system']['context']['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1dd833){
for(var _0x5007d8=0x0;
_0x5007d8<this['length'];
++_0x5007d8)if(this[_0x5007d8]===_0x1dd833)return _0x5007d8;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0xd685f7=[],_0x218db4=0x0;
_0x218db4<this['tweens']['length'];
_0x218db4++)this['tweens'][_0x218db4]['update'](),this['tweens'][_0x218db4]['complete']||_0xd685f7['push'](this['tweens'][_0x218db4]);
this['tweens']=_0xd685f7;

}
};
ig['Entity']['prototype']['tween']=function(_0xa64458,_0x24c026,_0x4e4e37){
_0xa64458=new ig['Tween'](this,_0xa64458,_0x24c026,_0x4e4e37);
this['tweens']['push'](_0xa64458);
return _0xa64458;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x38be17=0x0;
_0x38be17<this['tweens']['length'];
_0x38be17++)this['tweens'][_0x38be17]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x3dea95=0x0;
_0x3dea95<this['tweens']['length'];
_0x3dea95++)this['tweens'][_0x3dea95]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x165d61){
for(var _0x5cdcfd=0x0;
_0x5cdcfd<this['tweens']['length'];
_0x5cdcfd++)this['tweens'][_0x5cdcfd]['stop'](_0x165d61);

};
ig['Tween']=function(_0x10eeb7,_0x2f6317,_0x14dfa8,_0x55eb3b){
var _0x3f9e87={

},_0x1a3483={

},_0x39adcc={

},_0x3e4a1c=0x0,_0x14a708=!0x1,_0x4a0e9f=!0x1,_0x1869a0=!0x1;
this['duration']=_0x14dfa8;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x55eb3b);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x332bc6){
_0x1869a0=_0x332bc6;

};
this['initEnd']=function(_0x4db8b3,_0x238a54,_0x444b10){
if('object'!==typeof _0x238a54[_0x4db8b3])_0x444b10[_0x4db8b3]=_0x238a54[_0x4db8b3];
else for(subprop in _0x238a54[_0x4db8b3])_0x444b10[_0x4db8b3]||(_0x444b10[_0x4db8b3]={

}),this['initEnd'](subprop,_0x238a54[_0x4db8b3],_0x444b10[_0x4db8b3]);

};
this['initStart']=function(_0x362984,_0x14b3e0,_0x43f67b,_0x192054){
if('object'!==typeof _0x43f67b[_0x362984])'undefined'!==typeof _0x14b3e0[_0x362984]&&(_0x192054[_0x362984]=_0x43f67b[_0x362984]);
else for(subprop in _0x43f67b[_0x362984])_0x192054[_0x362984]||(_0x192054[_0x362984]={

}),'undefined'!==typeof _0x14b3e0[_0x362984]&&this['initStart'](subprop,_0x14b3e0[_0x362984],_0x43f67b[_0x362984],_0x192054[_0x362984]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x3e4a1c=0x0;
-0x1==_0x10eeb7['tweens']['indexOf'](this)&&_0x10eeb7['tweens']['push'](this);
_0x4a0e9f=!0x0;
_0x14a708=new ig['Timer']();
for(var _0x1a1b2e in _0x2f6317)this['initEnd'](_0x1a1b2e,_0x2f6317,_0x1a3483);
for(_0x1a1b2e in _0x1a3483)this['initStart'](_0x1a1b2e,_0x1a3483,_0x10eeb7,_0x3f9e87),this['initDelta'](_0x1a1b2e,_0x39adcc,_0x10eeb7,_0x1a3483);

};
this['initDelta']=function(_0x29ce54,_0x5b2170,_0x42c088,_0x279b0d){
if('object'!==typeof _0x279b0d[_0x29ce54])_0x5b2170[_0x29ce54]=_0x279b0d[_0x29ce54]-_0x42c088[_0x29ce54];
else for(subprop in _0x279b0d[_0x29ce54])_0x5b2170[_0x29ce54]||(_0x5b2170[_0x29ce54]={

}),this['initDelta'](subprop,_0x5b2170[_0x29ce54],_0x42c088[_0x29ce54],_0x279b0d[_0x29ce54]);

};
this['propUpdate']=function(_0x18cb1a,_0x16ed32,_0x3935fa,_0x504042,_0x36f720){
if('object'!==typeof _0x3935fa[_0x18cb1a])_0x16ed32[_0x18cb1a]='undefined'!=typeof _0x3935fa[_0x18cb1a]?_0x3935fa[_0x18cb1a]+_0x504042[_0x18cb1a]*_0x36f720:_0x16ed32[_0x18cb1a];
else for(subprop in _0x3935fa[_0x18cb1a])this['propUpdate'](subprop,_0x16ed32[_0x18cb1a],_0x3935fa[_0x18cb1a],_0x504042[_0x18cb1a],_0x36f720);

};
this['propSet']=function(_0x58e593,_0x2a80ca,_0x356334){
if('object'!==typeof _0x2a80ca[_0x58e593])_0x356334[_0x58e593]=_0x2a80ca[_0x58e593];
else for(subprop in _0x2a80ca[_0x58e593])_0x356334[_0x58e593]||(_0x356334[_0x58e593]={

}),this['propSet'](subprop,_0x2a80ca[_0x58e593],_0x356334[_0x58e593]);

};
this['update']=function(){
if(!_0x4a0e9f)return!0x1;
if(this['delay']){
if(_0x14a708['delta']()<this['delay'])return;
this['delay']=0x0;
_0x14a708['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x141bb3=(_0x14a708['delta']()+_0x3e4a1c)/this['duration'],_0x141bb3=0x1<_0x141bb3?0x1:_0x141bb3,_0x4b3ca8=this['easing'](_0x141bb3);
for(property in _0x39adcc)this['propUpdate'](property,_0x10eeb7,_0x3f9e87,_0x39adcc,_0x4b3ca8);
if(0x1<=_0x141bb3){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x1869a0&&_0x1869a0['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3f9e87)this['propSet'](property,_0x3f9e87,_0x10eeb7);
_0x3e4a1c=0x0;
_0x14a708['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x141bb3={

};
_0x4b3ca8={

};
ig['merge'](_0x141bb3,_0x1a3483);
ig['merge'](_0x4b3ca8,_0x3f9e87);
ig['merge'](_0x3f9e87,_0x141bb3);
ig['merge'](_0x1a3483,_0x4b3ca8);
for(property in _0x1a3483)this['initDelta'](property,_0x39adcc,_0x10eeb7,_0x1a3483);
_0x3e4a1c=0x0;
_0x14a708['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x14a708&&_0x14a708['delta']&&(_0x3e4a1c+=_0x14a708['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x14a708&&_0x14a708['reset']&&_0x14a708['reset']();

};
this['stop']=function(_0x574826){
_0x574826&&(this['loop']=this['complete']=this['paused']=!0x1,_0x3e4a1c+=_0x14dfa8,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x5c946b){
return _0x5c946b;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x218973){
return _0x218973*_0x218973;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x45057a){
return-_0x45057a*(_0x45057a-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x19ddb3){
return 0x1>(_0x19ddb3*=0x2)?0.5*_0x19ddb3*_0x19ddb3:-0.5*(--_0x19ddb3*(_0x19ddb3-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x41239a){
return _0x41239a*_0x41239a*_0x41239a;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x1b0b80){
return--_0x1b0b80*_0x1b0b80*_0x1b0b80+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x39a189){
return 0x1>(_0x39a189*=0x2)?0.5*_0x39a189*_0x39a189*_0x39a189:0.5*((_0x39a189-=0x2)*_0x39a189*_0x39a189+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x59dd71){
return _0x59dd71*_0x59dd71*_0x59dd71*_0x59dd71;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x31b3bc){
return-(--_0x31b3bc*_0x31b3bc*_0x31b3bc*_0x31b3bc-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0xaddafb){
return 0x1>(_0xaddafb*=0x2)?0.5*_0xaddafb*_0xaddafb*_0xaddafb*_0xaddafb:-0.5*((_0xaddafb-=0x2)*_0xaddafb*_0xaddafb*_0xaddafb-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0xde1c3c){
return _0xde1c3c*_0xde1c3c*_0xde1c3c*_0xde1c3c*_0xde1c3c;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x3690d4){
return(_0x3690d4-=0x1)*_0x3690d4*_0x3690d4*_0x3690d4*_0x3690d4+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x2b83c4){
return 0x1>(_0x2b83c4*=0x2)?0.5*_0x2b83c4*_0x2b83c4*_0x2b83c4*_0x2b83c4*_0x2b83c4:0.5*((_0x2b83c4-=0x2)*_0x2b83c4*_0x2b83c4*_0x2b83c4*_0x2b83c4+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x9f2d29){
return-Math['cos'](_0x9f2d29*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x2fcd4e){
return Math['sin'](_0x2fcd4e*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x53b643){
return-0.5*(Math['cos'](Math['PI']*_0x53b643)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x2d82e5){
return 0x0==_0x2d82e5?0x0:Math['pow'](0x2,0xa*(_0x2d82e5-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x2c212a){
return 0x1==_0x2c212a?0x1:-Math['pow'](0x2,-0xa*_0x2c212a)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x20a96f){
return 0x0==_0x20a96f?0x0:0x1==_0x20a96f?0x1:0x1>(_0x20a96f*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x20a96f-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x20a96f-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x5c9559){
return-(Math['sqrt'](0x1-_0x5c9559*_0x5c9559)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x37b7c8){
return Math['sqrt'](0x1- --_0x37b7c8*_0x37b7c8);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x334be7){
return 0x1>(_0x334be7/=0.5)?-0.5*(Math['sqrt'](0x1-_0x334be7*_0x334be7)-0x1):0.5*(Math['sqrt'](0x1-(_0x334be7-=0x2)*_0x334be7)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x40bd2a){
var _0x3f697f,_0x44298b=0.1,_0x1c98d8=0.4;
if(0x0==_0x40bd2a)return 0x0;
if(0x1==_0x40bd2a)return 0x1;
_0x1c98d8||(_0x1c98d8=0.3);
!_0x44298b||0x1>_0x44298b?(_0x44298b=0x1,_0x3f697f=_0x1c98d8/0x4):_0x3f697f=_0x1c98d8/(0x2*Math['PI'])*Math['asin'](0x1/_0x44298b);
return-(_0x44298b*Math['pow'](0x2,0xa*(_0x40bd2a-=0x1))*Math['sin'](0x2*(_0x40bd2a-_0x3f697f)*Math['PI']/_0x1c98d8));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x16e23a){
var _0x2a783e,_0x1f9be3=0.1,_0x321fdd=0.4;
if(0x0==_0x16e23a)return 0x0;
if(0x1==_0x16e23a)return 0x1;
_0x321fdd||(_0x321fdd=0.3);
!_0x1f9be3||0x1>_0x1f9be3?(_0x1f9be3=0x1,_0x2a783e=_0x321fdd/0x4):_0x2a783e=_0x321fdd/(0x2*Math['PI'])*Math['asin'](0x1/_0x1f9be3);
return _0x1f9be3*Math['pow'](0x2,-0xa*_0x16e23a)*Math['sin'](0x2*(_0x16e23a-_0x2a783e)*Math['PI']/_0x321fdd)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x48864d){
var _0x581467,_0x12b131=0.1,_0x27c168=0.4;
if(0x0==_0x48864d)return 0x0;
if(0x1==_0x48864d)return 0x1;
_0x27c168||(_0x27c168=0.3);
!_0x12b131||0x1>_0x12b131?(_0x12b131=0x1,_0x581467=_0x27c168/0x4):_0x581467=_0x27c168/(0x2*Math['PI'])*Math['asin'](0x1/_0x12b131);
return 0x1>(_0x48864d*=0x2)?-0.5*_0x12b131*Math['pow'](0x2,0xa*(_0x48864d-=0x1))*Math['sin'](0x2*(_0x48864d-_0x581467)*Math['PI']/_0x27c168):0.5*_0x12b131*Math['pow'](0x2,-0xa*(_0x48864d-=0x1))*Math['sin'](0x2*(_0x48864d-_0x581467)*Math['PI']/_0x27c168)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x17b3ac){
return _0x17b3ac*_0x17b3ac*(2.70158*_0x17b3ac-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x82c000){
return(_0x82c000-=0x1)*_0x82c000*(2.70158*_0x82c000+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x4bd55b){
return 0x1>(_0x4bd55b*=0x2)?0.5*_0x4bd55b*_0x4bd55b*(3.5949095*_0x4bd55b-2.5949095):0.5*((_0x4bd55b-=0x2)*_0x4bd55b*(3.5949095*_0x4bd55b+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x571ced){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x571ced);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0xb5d6a9){
return(_0xb5d6a9/=0x1)<0x1/2.75?7.5625*_0xb5d6a9*_0xb5d6a9:_0xb5d6a9<0x2/2.75?7.5625*(_0xb5d6a9-=1.5/2.75)*_0xb5d6a9+0.75:_0xb5d6a9<2.5/2.75?7.5625*(_0xb5d6a9-=2.25/2.75)*_0xb5d6a9+0.9375:7.5625*(_0xb5d6a9-=2.625/2.75)*_0xb5d6a9+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x4504f6){
return 0.5>_0x4504f6?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x4504f6):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x4504f6-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x2ff933,_0x1addd4){
var _0x46d198=_0x2ff933['length']-0x1,_0x1e9f48=_0x46d198*_0x1addd4,_0x24d674=Math['floor'](_0x1e9f48),_0x3f0112=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x1addd4?_0x3f0112(_0x2ff933[0x0],_0x2ff933[0x1],_0x1e9f48):0x1<_0x1addd4?_0x3f0112(_0x2ff933[_0x46d198],_0x2ff933[_0x46d198-0x1],_0x46d198-_0x1e9f48):_0x3f0112(_0x2ff933[_0x24d674],_0x2ff933[_0x24d674+0x1>_0x46d198?_0x46d198:_0x24d674+0x1],_0x1e9f48-_0x24d674);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x3a463e){
this['standing']=!0x1;
_0x3a463e['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x3a463e['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3a463e['collision']['slope']){
var _0x55adbd=_0x3a463e['collision']['slope'];
if(0x0<this['bounciness']){
var _0x160941=this['vel']['x']*_0x55adbd['nx']+this['vel']['y']*_0x55adbd['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x55adbd['nx']*_0x160941)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x55adbd['ny']*_0x160941)*this['bounciness'];

}else _0x160941=(this['vel']['x']*_0x55adbd['x']+this['vel']['y']*_0x55adbd['y'])/(_0x55adbd['x']*_0x55adbd['x']+_0x55adbd['y']*_0x55adbd['y']),this['vel']['x']=_0x55adbd['x']*_0x160941,this['vel']['y']=_0x55adbd['y']*_0x160941,_0x55adbd=Math['atan2'](_0x55adbd['x'],_0x55adbd['y']),_0x55adbd>this['slopeStanding']['min']&&_0x55adbd<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x3a463e['pos']['x'];
this['pos']['y']=_0x3a463e['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x10c6ac){
for(var _0x242794=0x0;
_0x242794<this['length'];
++_0x242794)if(this[_0x242794]===_0x10c6ac)return _0x242794;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5d95d7){
this['_tweens']['push'](_0x5d95d7);

},'remove':function(_0x2d23f1){
_0x2d23f1=this['_tweens']['indexOf'](_0x2d23f1);
-0x1!==_0x2d23f1&&this['_tweens']['splice'](_0x2d23f1,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x36ef4b=0x0,_0x31f17a=null;
_0x36ef4b<this['_tweens']['length'];
)_0x31f17a=this['_tweens'][_0x36ef4b],_0x31f17a['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x31f17a),_0x31f17a['pause']()),_0x36ef4b++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x375cec=0x0;
_0x375cec<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x375cec]['resume'](),_0x375cec++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x6fe9e0,_0x401d9f){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x116da2=0x0;
for(_0x6fe9e0=void 0x0!==_0x6fe9e0?_0x6fe9e0:ig['game']['tweens']['now']();
_0x116da2<this['_tweens']['length'];
)this['_tweens'][_0x116da2]['update'](_0x6fe9e0)||_0x401d9f?_0x116da2++:this['_tweens']['splice'](_0x116da2,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x50754a){
this['_object']=_0x50754a;

},'to':function(_0x5850a3,_0x2f3f94){
this['_valuesEnd']=_0x5850a3;
void 0x0!==_0x2f3f94&&(this['_duration']=_0x2f3f94);
return this;

},'start':function(_0x10d392){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x10d392?_0x10d392:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x34d55f in this['_valuesEnd']){
if(this['_valuesEnd'][_0x34d55f]instanceof Array){
if(0x0===this['_valuesEnd'][_0x34d55f]['length'])continue;
this['_valuesEnd'][_0x34d55f]=[this['_object'][_0x34d55f]]['concat'](this['_valuesEnd'][_0x34d55f]);

}void 0x0!==this['_object'][_0x34d55f]&&(this['_valuesStart'][_0x34d55f]=this['_object'][_0x34d55f],!0x1===this['_valuesStart'][_0x34d55f]instanceof Array&&(this['_valuesStart'][_0x34d55f]*=0x1),this['_valuesStartRepeat'][_0x34d55f]=this['_valuesStart'][_0x34d55f]||0x0);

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
var _0x362e2a=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x362e2a;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x179de5=0x0,_0x37664c=this['_chainedTweens']['length'];
_0x179de5<_0x37664c;
_0x179de5++)this['_chainedTweens'][_0x179de5]['stop']();

},'delay':function(_0xdbb4e){
this['_delayTime']=_0xdbb4e;
return this;

},'repeat':function(_0x9a3eed){
this['_repeat']=_0x9a3eed;
return this;

},'repeatDelay':function(_0x386932){
this['_repeatDelayTime']=_0x386932;
return this;

},'yoyo':function(_0x5ebd80){
this['_yoyo']=_0x5ebd80;
return this;

},'easing':function(_0x2af64a){
this['_easingFunction']=_0x2af64a;
return this;

},'interpolation':function(_0x21dc50){
this['_interpolationFunction']=_0x21dc50;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x1f4658){
this['_onStartCallback']=_0x1f4658;
return this;

},'onUpdate':function(_0x2c1714){
this['_onUpdateCallback']=_0x2c1714;
return this;

},'onComplete':function(_0xcf927e){
this['_onCompleteCallback']=_0xcf927e;
return this;

},'onStop':function(_0x1bcd4f){
this['_onStopCallback']=_0x1bcd4f;
return this;

},'onPause':function(_0x19ae7d){
this['_onPauseCallback']=_0x19ae7d;
return this;

},'onResume':function(_0x47e9b7){
this['_onResumeCallback']=_0x47e9b7;
return this;

},'update':function(_0x32fd55){
var _0x1eace8,_0x606f41,_0xf50aa4;
if(_0x32fd55<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x606f41=(_0x32fd55-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x606f41=0x1<_0x606f41?0x1:_0x606f41;
_0xf50aa4=this['_easingFunction'](_0x606f41);
for(_0x1eace8 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x1eace8]){
var _0x5a82ff=this['_valuesStart'][_0x1eace8]||0x0,_0x23c625=this['_valuesEnd'][_0x1eace8];
_0x23c625 instanceof Array?this['_object'][_0x1eace8]=this['_interpolationFunction'](_0x23c625,_0xf50aa4):('string'===typeof _0x23c625&&(_0x23c625='+'===_0x23c625['charAt'](0x0)||'-'===_0x23c625['charAt'](0x0)?_0x5a82ff+parseFloat(_0x23c625):parseFloat(_0x23c625)),'number'===typeof _0x23c625&&(this['_object'][_0x1eace8]=_0x5a82ff+(_0x23c625-_0x5a82ff)*_0xf50aa4));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0xf50aa4);
if(0x1===_0x606f41)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x1eace8 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x1eace8]&&(this['_valuesStartRepeat'][_0x1eace8]=_valuesStartRepeat[_0x1eace8]+parseFloat(_valuesEnd[_0x1eace8])),this['_yoyo']&&(_0x606f41=this['_valuesStartRepeat'][_0x1eace8],this['_valuesStartRepeat'][_0x1eace8]=this['_valuesEnd'][_0x1eace8],this['_valuesEnd'][_0x1eace8]=_0x606f41),this['_valuesStart'][_0x1eace8]=this['_valuesStartRepeat'][_0x1eace8];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x32fd55+this['_repeatDelayTime']:_0x32fd55+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x32fd55=0x0;
for(_0x1eace8=this['_chainedTweens']['length'];
_0x32fd55<_0x1eace8;
_0x32fd55++)this['_chainedTweens'][_0x32fd55]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x3d0ea9=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x2817e1,_0x45cf1f){
var _0x52d4af=_0x2817e1['length']-0x1,_0x2031aa=_0x52d4af*_0x45cf1f,_0x4201c1=Math['floor'](_0x2031aa),_0x3a82bf=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x45cf1f?_0x3a82bf(_0x2817e1[0x0],_0x2817e1[0x1],_0x2031aa):0x1<_0x45cf1f?_0x3a82bf(_0x2817e1[_0x52d4af],_0x2817e1[_0x52d4af-0x1],_0x52d4af-_0x2031aa):_0x3a82bf(_0x2817e1[_0x4201c1],_0x2817e1[_0x4201c1+0x1>_0x52d4af?_0x52d4af:_0x4201c1+0x1],_0x2031aa-_0x4201c1);

},'Bezier':function(_0x3968dd,_0x31943c){
for(var _0x3eb0ce=0x0,_0x2a6f6b=_0x3968dd['length']-0x1,_0x1ce50d=Math['pow'],_0xe7d05=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x54e349=0x0;
_0x54e349<=_0x2a6f6b;
_0x54e349++)_0x3eb0ce+=_0x1ce50d(0x1-_0x31943c,_0x2a6f6b-_0x54e349)*_0x1ce50d(_0x31943c,_0x54e349)*_0x3968dd[_0x54e349]*_0xe7d05(_0x2a6f6b,_0x54e349);
return _0x3eb0ce;

},'CatmullRom':function(_0x1f9607,_0x4ac0fb){
var _0x2eeb72=_0x1f9607['length']-0x1,_0x81797=_0x2eeb72*_0x4ac0fb,_0x15a864=Math['floor'](_0x81797),_0x29b690=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x1f9607[0x0]===_0x1f9607[_0x2eeb72]?(0x0>_0x4ac0fb&&(_0x15a864=Math['floor'](_0x81797=_0x2eeb72*(0x1+_0x4ac0fb))),_0x29b690(_0x1f9607[(_0x15a864-0x1+_0x2eeb72)%_0x2eeb72],_0x1f9607[_0x15a864],_0x1f9607[(_0x15a864+0x1)%_0x2eeb72],_0x1f9607[(_0x15a864+0x2)%_0x2eeb72],_0x81797-_0x15a864)):0x0>_0x4ac0fb?_0x1f9607[0x0]-(_0x29b690(_0x1f9607[0x0],_0x1f9607[0x0],_0x1f9607[0x1],_0x1f9607[0x1],-_0x81797)-_0x1f9607[0x0]):0x1<_0x4ac0fb?_0x1f9607[_0x2eeb72]-(_0x29b690(_0x1f9607[_0x2eeb72],_0x1f9607[_0x2eeb72],_0x1f9607[_0x2eeb72-0x1],_0x1f9607[_0x2eeb72-0x1],_0x81797-_0x2eeb72)-_0x1f9607[_0x2eeb72]):_0x29b690(_0x1f9607[_0x15a864?_0x15a864-0x1:0x0],_0x1f9607[_0x15a864],_0x1f9607[_0x2eeb72<_0x15a864+0x1?_0x2eeb72:_0x15a864+0x1],_0x1f9607[_0x2eeb72<_0x15a864+0x2?_0x2eeb72:_0x15a864+0x2],_0x81797-_0x15a864);

},'Utils':{
'Linear':function(_0x55692d,_0x541809,_0xf3282e){
return(_0x541809-_0x55692d)*_0xf3282e+_0x55692d;

},'Bernstein':function(_0x10b9c3,_0x3059fb){
var _0x51835f=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x51835f(_0x10b9c3)/_0x51835f(_0x3059fb)/_0x51835f(_0x10b9c3-_0x3059fb);

},'Factorial':function(_0x23dbfe){
var _0x16a7d7=0x1;
if(_0x3d0ea9[_0x23dbfe])return _0x3d0ea9[_0x23dbfe];
for(var _0xe89fa4=_0x23dbfe;
0x1<_0xe89fa4;
_0xe89fa4--)_0x16a7d7*=_0xe89fa4;
return _0x3d0ea9[_0x23dbfe]=_0x16a7d7;

},'CatmullRom':function(_0x3dd47f,_0x1dbd40,_0x3b7c49,_0xc54626,_0x3a6767){
_0x3dd47f=0.5*(_0x3b7c49-_0x3dd47f);
_0xc54626=0.5*(_0xc54626-_0x1dbd40);
var _0x18a600=_0x3a6767*_0x3a6767;
return(0x2*_0x1dbd40-0x2*_0x3b7c49+_0x3dd47f+_0xc54626)*_0x3a6767*_0x18a600+(-0x3*_0x1dbd40+0x3*_0x3b7c49-0x2*_0x3dd47f-_0xc54626)*_0x18a600+_0x3dd47f*_0x3a6767+_0x1dbd40;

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

}var _0x258c72=getQueryVariable('webview');
if(_0x258c72)switch(_0x258c72){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x258c72=getQueryVariable('debug'))switch(_0x258c72){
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
'init':function(_0x4e221b,_0x153bde){
this['game']=_0x4e221b;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x153bde);

},'loadLevel':function(_0x2e98f9){
for(var _0x43fbf2 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x112b61=ig['domHandler']['getElementById']('#'+_0x43fbf2);
ig['domHandler']['hide'](_0x112b61);

}this['currentLevel']=_0x2e98f9;
this['game']['loadLevel'](this['levels'][_0x2e98f9]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x5915e9){
this['currentLevel']=_0x5915e9;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x5915e9]);
return!0x0;

},'append':function(_0x5ce4b1){
newLevels=[];
return'object'===typeof _0x5ce4b1?(_0x5ce4b1['constructor']===[]['constructor']?newLevels=_0x5ce4b1:newLevels[0x0]=_0x5ce4b1,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x1c5d89){
var _0x391f50=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x1c5d89&&(_0x391f50=i);
return 0x0<=_0x391f50?this['loadLevel'](_0x391f50):!0x1;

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

},'isSet':function(_0x413ea1){
return null!==this['get'](_0x413ea1);

},'initUnset':function(_0x31cbbe,_0x2ad8b6){
null===this['get'](_0x31cbbe)&&this['set'](_0x31cbbe,_0x2ad8b6);

},'get':function(_0x4203ea){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4203ea));

}catch(_0x25b24d){
return window['localStorage']['getItem'](_0x4203ea);

}
},'getInt':function(_0xc4ddc0){
return~~this['get'](_0xc4ddc0);

},'getFloat':function(_0x3d300e){
return parseFloat(this['get'](_0x3d300e));

},'getBool':function(_0x1b921a){
return!!this['get'](_0x1b921a);

},'key':function(_0x5a65a5){
return this['isCapable']()?window['localStorage']['key'](_0x5a65a5):null;

},'set':function(_0x13b393,_0x49c317){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x13b393,JSON['stringify'](_0x49c317));

}catch(_0x1f86cf){
console['log'](_0x1f86cf);

}
},'setHighest':function(_0x89ea54,_0x454459){
_0x454459>this['getFloat'](_0x89ea54)&&this['set'](_0x89ea54,_0x454459);

},'remove':function(_0x7e89f7){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x7e89f7);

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

}catch(_0x52bfad){

}
},'requestFullscreen':function(){
var _0x54a4ba=document['documentElement'];
_0x54a4ba['requestFullscreen']?_0x54a4ba['requestFullscreen']():_0x54a4ba['webkitRequestFullscreen']?_0x54a4ba['webkitRequestFullscreen']():_0x54a4ba['mozRequestFullScreen']?_0x54a4ba['mozRequestFullScreen']():_0x54a4ba['msRequestFullscreen']?_0x54a4ba['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x43fb16){
var _0x7bcdbd=ig['Fullscreen']['divs'],_0x357d7a;
for(_0x357d7a in _0x7bcdbd)_0x7bcdbd=ig['domHandler']['getElementById']('#'+_0x357d7a),ig['domHandler']['hide'](_0x7bcdbd);
return this['parent'](_0x43fb16);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x233260=ig['Fullscreen']['divs'],_0x54777b;
for(_0x54777b in _0x233260){
var _0x1b048c=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x3a922e=ig['domHandler']['getElementById']('#'+_0x54777b),_0x2557f4=_0x233260[_0x54777b]['entity_pos_x'],_0x13d2a9=_0x233260[_0x54777b]['entity_pos_y'],_0x17ddb5=_0x233260[_0x54777b]['width'],_0x2d29d5=_0x233260[_0x54777b]['height'],_0xa6b23f=ig['domHandler']['getElementById']('#canvas'),_0xa6b23f=ig['domHandler']['getOffsets'](_0xa6b23f);
ig['domHandler']['css'](_0x3a922e,{
'float':'left','position':'absolute','left':Math['floor'](_0xa6b23f['left']+_0x2557f4*_0x1b048c)+'px','top':Math['floor'](_0xa6b23f['top']+_0x13d2a9*_0x1b048c)+'px','width':Math['floor'](_0x17ddb5*_0x1b048c)+'px','height':Math['floor'](_0x2d29d5*_0x1b048c)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x95028,_0x1ddb1f,_0x4051a5){
this['parent'](_0x95028,_0x1ddb1f,_0x4051a5);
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
var _0x557958=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x557958?(ig['domHandler']['show'](_0x557958),ig['domHandler']['attr'](_0x557958,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x1eec2d,_0x495462){
_0x1eec2d=this['pos']['x'];
_0x495462=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x1eec2d&&this['prevPos']['y']===_0x495462)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x1eec2d,this['prevPos']['y']=_0x495462);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x42920a=this['identifier'],_0x27d985=this['invisImagePath'],_0x3026e0=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3026e0,'id',_0x42920a);
ig['domHandler']['attr'](_0x3026e0,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x31537a=ig['domHandler']['create']('a'),_0x22744a=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x22744a,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x22744a,'src',_0x27d985);
_0x27d985=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x262ef9=ig['domHandler']['getElementById']('#canvas'),_0x262ef9=ig['domHandler']['getOffsets'](_0x262ef9),_0x4c81ba=_0x262ef9['left'],_0x58d426=_0x262ef9['top'];
console['log'](_0x262ef9['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x262ef9=Math['floor'](_0x4c81ba+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x58d426=Math['floor'](_0x58d426+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4c81ba=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x27d985=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x262ef9=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x58d426=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4c81ba=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x27d985=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x262ef9=ig['domHandler']['getElementById']('#canvas'),_0x262ef9=ig['domHandler']['getOffsets'](_0x262ef9),_0x4c81ba=_0x262ef9['left'],_0x58d426=_0x262ef9['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x262ef9=Math['floor'](_0x4c81ba+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x58d426=Math['floor'](_0x58d426+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4c81ba=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x27d985=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x262ef9=Math['floor'](_0x4c81ba+this['pos']['x']*_0x27d985)+'px',_0x58d426=Math['floor'](_0x58d426+this['pos']['y']*_0x27d985)+'px',_0x4c81ba=Math['floor'](this['size']['x']*_0x27d985)+'px',_0x27d985=Math['floor'](this['size']['y']*_0x27d985)+'px');
ig['domHandler']['css'](_0x3026e0,{
'float':'left','position':'absolute','left':_0x262ef9,'top':_0x58d426,'width':_0x4c81ba,'height':_0x27d985,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x3026e0,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x31537a,_0x22744a);
ig['domHandler']['appendChild'](_0x3026e0,_0x31537a);
ig['domHandler']['appendToBody'](_0x3026e0);
ig['Fullscreen']['divs'][_0x42920a]={

};
ig['Fullscreen']['divs'][_0x42920a]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x42920a]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x42920a]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x42920a]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x4bea15,_0x11b9fa,_0x59d880){
switch(_0x59d880){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x4bea15,_0x11b9fa);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x4bea15,_0x11b9fa);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x4bea15,_0x11b9fa);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x4bea15,_0x11b9fa);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x4bea15,_0x11b9fa);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x4bea15,_0x11b9fa);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x4bea15,_0x11b9fa);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x4bea15,_0x11b9fa);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x4bea15,_0x11b9fa);
default:return this['toAnchorDefault'](_0x4bea15,_0x11b9fa);

}
},'toAnchorDefault':function(_0xc6c898,_0xc5ec6d){
return{
'x':_0xc6c898+(this['width']-this['originalWidth'])/0x2,'y':_0xc5ec6d+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x484a18,_0x5d0e60){
return{
'x':_0x484a18+this['halfWidth'],'y':_0x5d0e60+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x1d53e2,_0x113235){
return{
'x':_0x1d53e2,'y':_0x113235+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x8819d,_0x4cc277){
return{
'x':_0x8819d+this['halfWidth'],'y':_0x4cc277
};

},'toAnchorRightMiddle':function(_0x1562e6,_0x4bfbc2){
return{
'x':_0x1562e6+this['width'],'y':_0x4bfbc2+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x2e31db,_0x1a3e58){
return{
'x':_0x2e31db+this['halfWidth'],'y':_0x1a3e58+this['height']
};

},'toAnchorTopLeft':function(_0x39d0f0,_0x5b780d){
return{
'x':_0x39d0f0,'y':_0x5b780d
};

},'toAnchorBottomLeft':function(_0x2be2e6,_0x39fb80){
return{
'x':_0x2be2e6,'y':_0x39fb80+this['height']
};

},'toAnchorTopRight':function(_0x257d73,_0x12f0f6){
return{
'x':_0x257d73+this['width'],'y':_0x12f0f6
};

},'toAnchorBottomRight':function(_0x16b7a0,_0xd4d21e){
return{
'x':_0x16b7a0+this['width'],'y':_0xd4d21e+this['height']
};

},'drawScaledImage':function(_0x43985f,_0x46e5c9,_0x1b0106,_0x1c27a2,_0x48b5c1,_0x3ac751,_0x3d715b){
_0x3ac751||(_0x3ac751=0x0);
_0x3d715b||(_0x3d715b=0x0);
var _0x458741=ig['system']['context'];
_0x458741['save']();
_0x458741['translate'](_0x46e5c9,_0x1b0106);
(0x1!=_0x1c27a2||0x1!=_0x48b5c1)&&_0x458741['scale'](_0x1c27a2,_0x48b5c1);
_0x43985f['draw'](-_0x43985f['width']*_0x3ac751,-_0x43985f['height']*_0x3d715b);
_0x458741['restore']();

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
var _0x56a69d=window['innerWidth'],_0x2d0e35=window['innerHeight'],_0x770f6f=_0x56a69d/_0x2d0e35,_0x30c4cf=this['originalResolution']['x']/this['originalResolution']['y'],_0x571e86=0x0,_0x4dc6c4=0x0;
this['windowSize']=new Vector2(_0x56a69d,_0x2d0e35);
_0x770f6f<_0x30c4cf?(_0x571e86=this['originalResolution']['x'],_0x4dc6c4=_0x571e86/_0x770f6f,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x4dc6c4/this['originalResolution']['y']):(_0x4dc6c4=this['originalResolution']['y'],_0x571e86=_0x4dc6c4*_0x770f6f,ig['responsive']['scaleX']=_0x571e86/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x56a69d/_0x571e86,_0x2d0e35/_0x4dc6c4);
this['desktop']['actualResolution']=new Vector2(_0x571e86,_0x4dc6c4);
this['mobile']['actualResolution']=new Vector2(_0x571e86,_0x4dc6c4);
this['desktop']['actualSize']=new Vector2(_0x56a69d,_0x2d0e35);
this['mobile']['actualSize']=new Vector2(_0x56a69d,_0x2d0e35);
ig['responsive']['width']=_0x571e86;
ig['responsive']['height']=_0x4dc6c4;
ig['responsive']['halfWidth']=_0x571e86/0x2;
ig['responsive']['halfHeight']=_0x4dc6c4/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x2bd396=0x0;
_0x2bd396<this['coreDivsToResize']['length'];
_0x2bd396++){
var _0x5cb4f4=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x2bd396]),_0x327bf5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x578a80=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x327bf5&&(_0x327bf5=0x0);
0x0>_0x578a80&&(_0x578a80=0x0);
ig['domHandler']['resizeOffset'](_0x5cb4f4,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x327bf5,_0x578a80);

}for(var _0x3d1e8f in this['adsToResize'])_0x2bd396=ig['domHandler']['getElementById']('#'+_0x3d1e8f),_0x5cb4f4=ig['domHandler']['getElementById']('#'+_0x3d1e8f+'-Box'),_0x327bf5=(window['innerWidth']-this['adsToResize'][_0x3d1e8f]['box-width'])/0x2+'px',_0x578a80=(window['innerHeight']-this['adsToResize'][_0x3d1e8f]['box-height'])/0x2+'px',_0x2bd396&&ig['domHandler']['css'](_0x2bd396,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x5cb4f4&&ig['domHandler']['css'](_0x5cb4f4,{
'left':_0x327bf5,'top':_0x578a80
});
_0x2bd396=ig['domHandler']['getElementById']('#canvas');
_0x5cb4f4=ig['domHandler']['getOffsets'](_0x2bd396);
_0x2bd396=_0x5cb4f4['left'];
_0x5cb4f4=_0x5cb4f4['top'];
_0x327bf5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x3d1e8f in this['dynamicClickableEntityDivs'])_0x578a80=ig['domHandler']['getElementById']('#'+_0x3d1e8f),ig['domHandler']['css'](_0x578a80,{
'float':'left','position':'absolute','left':Math['floor'](_0x2bd396+this['dynamicClickableEntityDivs'][_0x3d1e8f]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x5cb4f4+this['dynamicClickableEntityDivs'][_0x3d1e8f]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x3d1e8f]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x3d1e8f]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x3d1e8f]['font-size']&&ig['domHandler']['css'](_0x578a80,{
'font-size':this['dynamicClickableEntityDivs'][_0x3d1e8f]['font-size']*_0x327bf5+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x1dc526=window['innerWidth'],_0x13d1ee=window['innerHeight'],_0x36e94e=_0x1dc526/_0x13d1ee,_0x397e7e=ig['responsive']['originalWidth'],_0xbd7da4=ig['responsive']['originalHeight'],_0x1b386b=_0x397e7e/_0xbd7da4,_0x141d8b=Math['max'](_0x397e7e,_0xbd7da4);
ig['ua']['mobile']&&(_0x141d8b=0x280);
minSize=Math['min'](_0x397e7e,_0xbd7da4);
_0x36e94e>_0x1b386b?(_0x13d1ee>_0xbd7da4&&(_0x13d1ee=_0xbd7da4),_0x1dc526=Math['floor'](window['innerWidth']/window['innerHeight']*_0x13d1ee),_0x1dc526>_0x141d8b&&(_0x1dc526=_0x141d8b),_0x13d1ee=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1dc526)):(_0x1dc526>_0x397e7e&&(_0x1dc526=_0x397e7e),_0x13d1ee=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1dc526),_0x13d1ee>_0x141d8b&&(_0x13d1ee=_0x141d8b),_0x1dc526=Math['floor'](window['innerWidth']/window['innerHeight']*_0x13d1ee));
_0x397e7e=_0x36e94e=0x1;
window['innerWidth']>_0x141d8b&&(_0x36e94e=window['innerWidth']/_0x141d8b);
window['innerHeight']>_0x141d8b&&(_0x397e7e=window['innerHeight']/_0x141d8b);
wgl['system']['engine']['setSize'](_0x1dc526,_0x13d1ee);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x36e94e,_0x397e7e));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x141d8b&&(ig['gameScene']['zoomFactor']=_0x141d8b/minSize);
ig['wglW']=_0x1dc526;
ig['wglH']=_0x13d1ee;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x204233,_0x26352b,_0x592ba7){
this['parent'](_0x204233,_0x26352b,_0x592ba7);
this['anchorType']='none';
this['anchoredPositionX']=_0x204233;
this['anchoredPositionY']=_0x26352b;

},'setAnchoredPosition':function(_0x32aad0,_0x4f2fe5,_0x1d9e4f){
_0x1d9e4f||(_0x1d9e4f='default');
this['anchorType']=_0x1d9e4f;
this['anchoredPositionX']=_0x32aad0;
this['anchoredPositionY']=_0x4f2fe5;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x4244cf=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x4244cf['x'];
this['pos']['y']=_0x4244cf['y'];

}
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
},'init':function(_0x38de3c,_0x161403,_0x226d97){
this['parent'](_0x38de3c,_0x161403,_0x226d97);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x34cf7e=ig['system']['context'];
_0x34cf7e['save']();
_0x34cf7e['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x34cf7e['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x34cf7e['restore']();

},'setScale':function(_0x14b19e,_0x3522c3){
var _0x26582e=this['size']['x'],_0xaea8ea=this['size']['y'];
this['scale']['x']=_0x14b19e||this['scale']['x'];
this['scale']['y']=_0x3522c3||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x26582e-this['size']['x'])/0x2;
this['pos']['y']+=(_0xaea8ea-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x29a664,_0x43dd36,_0x1a9849,_0x3e9207){
this['r']=_0x29a664||0x0;
this['g']=_0x43dd36||0x0;
this['b']=_0x1a9849||0x0;
this['a']=_0x3e9207||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x33a596=this['r']['toString'](0x10),_0x4a80e5=this['g']['toString'](0x10),_0x1daa8a=this['b']['toString'](0x10);
0x2>_0x33a596['length'];
)_0x33a596='0'+_0x33a596;
for(;
0x2>_0x4a80e5['length'];
)_0x4a80e5='0'+_0x4a80e5;
for(;
0x2>_0x1daa8a['length'];
)_0x1daa8a='0'+_0x1daa8a;
return'#'+_0x33a596+_0x4a80e5+_0x1daa8a;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x77a978,_0x2471a7,_0x282fd9){
this['parent'](_0x77a978,_0x2471a7,_0x282fd9);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x77a978=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x2471a7=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x77a978['chain'](_0x2471a7);
_0x77a978['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x473889){
for(k in dynamicClickableEntityDivs)if(k==_0x473889)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5190d0,_0xd3bc54,_0x5a97e){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5190d0)?(ig['game']['showOverlay']([_0x5190d0]),$('#'+_0x5190d0)['find']('[href]')['attr']('href',_0xd3bc54)):this['createClickableOutboundLayer'](_0x5190d0,_0xd3bc54,'media/graphics/misc/invisible.png',_0x5a97e));

},'createClickableOutboundLayer':function(_0x3bf2a7,_0x2d4497,_0xaf686,_0x597f3f){
var _0x3b0ae8=ig['$new']('div');
_0x3b0ae8['id']=_0x3bf2a7;
document['body']['appendChild'](_0x3b0ae8);
_0x3b0ae8=$('#'+_0x3b0ae8['id']);
_0x3b0ae8['css']('float','left');
_0x3b0ae8['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x3563fe=window['innerHeight']/mobileHeight,_0x4154df=window['innerWidth']/mobileWidth;
_0x3b0ae8['css']('left',this['pos']['x']*_0x4154df);
_0x3b0ae8['css']('top',this['pos']['y']*_0x3563fe);
_0x3b0ae8['css']('width',this['size']['x']*_0x4154df);
_0x3b0ae8['css']('height',this['size']['y']*_0x3563fe);

}else _0x3563fe=w/0x2-destW/0x2,_0x4154df=h/0x2-destH/0x2,console['log'](_0x3563fe,_0x4154df),_0x3b0ae8['css']('left',_0x3563fe+this['pos']['x']*multiplier),_0x3b0ae8['css']('top',_0x4154df+this['pos']['y']*multiplier),_0x3b0ae8['css']('width',this['size']['x']*multiplier),_0x3b0ae8['css']('height',this['size']['y']*multiplier);
_0x597f3f?_0x3b0ae8['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2d4497+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xaf686+'\x27></a>'):_0x3b0ae8['html']('<a\x20href=\x27'+_0x2d4497+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xaf686+'\x27></a>');
dynamicClickableEntityDivs[_0x3bf2a7]={

};
dynamicClickableEntityDivs[_0x3bf2a7]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x3bf2a7]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x3bf2a7]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x3bf2a7]['entity_pos_y']=this['pos']['y'];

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
ig['module']('game.entities.primary')['requires']('impact.entity')['defines'](function(){
EntityPrimary=ig['Entity']['extend']({
'name':'primary','vertices':[],'soundCheck':function(_0x6b936e){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x6b936e]['_sounds'][0x0]['_ended'];

},'randomInteger':function(_0x35fc94,_0x38fbfc){
return Math['floor'](Math['random']()*(_0x38fbfc-_0x35fc94+0x1))+_0x35fc94;

},'randomFloat':function(_0x42c131,_0x4fd15e){
return Math['random']()*(_0x4fd15e-_0x42c131+0x1)+_0x42c131;

},'shuffleArray2':function(_0x5b0df5){
for(var _0x587e38=_0x5b0df5['length'],_0x12cdf7,_0x3361b6;
0x0!==_0x587e38;
)_0x3361b6=Math['floor'](Math['random']()*_0x587e38),_0x587e38-=0x1,_0x12cdf7=_0x5b0df5[_0x587e38],_0x5b0df5[_0x587e38]=_0x5b0df5[_0x3361b6],_0x5b0df5[_0x3361b6]=_0x12cdf7;
return _0x5b0df5;

},'shuffleArray':function(_0x48144a){
for(var _0x4b9b6f=_0x48144a['length'],_0x4a8d7f,_0x56de85;
0x0<_0x4b9b6f;
)_0x56de85=Math['floor'](Math['random']()*_0x4b9b6f),_0x4b9b6f--,_0x4a8d7f=_0x48144a[_0x4b9b6f],_0x48144a[_0x4b9b6f]=_0x48144a[_0x56de85],_0x48144a[_0x56de85]=_0x4a8d7f;
return _0x48144a;

},'fnGetAngleRad':function(_0x3041f5,_0x44152f){
return Math['atan2'](_0x3041f5,_0x44152f);

},'fnGetDistance':function(_0x1d1dbe,_0x51e32b){
var _0xa9f5e9=_0x1d1dbe['x']-_0x51e32b['x'],_0xa9fb63=_0x1d1dbe['y']-_0x51e32b['y'];
return Math['sqrt'](_0xa9f5e9*_0xa9f5e9+_0xa9fb63*_0xa9fb63);

},'fnGetQuadrantContext':function(){
var _0x4661a2=0.5*Math['PI'];
return{
'right':0x0,'bottom':_0x4661a2,'left':0x2*_0x4661a2,'top':-0x1*_0x4661a2
};

},'fnGetQuadrantAnimation':function(){
var _0x51a380=0.5*Math['PI'];
return{
'right':_0x51a380,'bottom':0x2*_0x51a380,'left':0x3*_0x51a380,'top':0x0
};

},'fnCtxDot':function(_0xbc0241,_0x2cf9d5,_0x4c2375,_0x13ea3e,_0x3aeb68){
_0x3aeb68=_0x3aeb68||0x2;
_0xbc0241['fillStyle']=_0x13ea3e||'black';
_0xbc0241['fillRect'](_0x2cf9d5-_0x3aeb68/0x2,_0x4c2375-_0x3aeb68/0x2,_0x3aeb68,_0x3aeb68);
_0xbc0241['restore']();

},'fnDrawText':function(_0x3efb6c,_0x231417,_0x42d22d,_0x514643,_0x1da75f,_0x29e611,_0x228982,_0x2d3286,_0x1350d7){
ig['system']['context']['save']();
ig['system']['context']['font']=_0x1da75f;
ig['system']['context']['textAlign']=_0x29e611||'center';
ig['system']['context']['fillStyle']=_0x514643;
ig['system']['context']['globalAlpha']=_0x1350d7||0x1;
ig['system']['context']['fillText'](_0x3efb6c,_0x231417,_0x42d22d);
ig['system']['context']['restore']();

},'fnDrawStrokeText':function(_0x12209b,_0x427d59,_0xdcad56,_0x17d3a9,_0x26b0f9,_0x5901c4,_0x4443ba,_0x1465b7){
ig['system']['context']['save']();
ig['system']['context']['font']=_0x5901c4;
ig['system']['context']['lineWidth']=_0x26b0f9;
ig['system']['context']['strokeStyle']=_0x17d3a9;
ig['system']['context']['textAlign']=_0x4443ba||'center';
ig['system']['context']['globalAlpha']=_0x1465b7||0x1;
ig['system']['context']['strokeText'](_0x12209b,_0x427d59,_0xdcad56);
ig['system']['context']['restore']();

},'fnDrawRectangle':function(_0xa07eb5,_0x51a6ee,_0xb57be4,_0x278daa,_0x4bdba3,_0x431f1e){
ig['system']['context']['save']();
ig['system']['context']['fillStyle']=_0xa07eb5;
ig['system']['context']['globalAlpha']=_0x431f1e;
ig['system']['context']['fillRect'](_0x278daa,_0x4bdba3,_0x51a6ee,_0xb57be4);
ig['system']['context']['restore']();

},'totalDaysinMonth':function(){
new Date()['getMonth']();

},'daysInMonth':function(_0x55e2c2,_0x269c94){
return new Date(_0x269c94,_0x55e2c2,0x0)['getDate']();

},'weekAndDay':function(){
for(var _0x32d427=new Date(),_0x2a7873=0x0,_0x533e76=_0x32d427['getTime'](),_0xeee7a9=_0x32d427=_0x32d427['getMonth']();
_0xeee7a9==_0x32d427;
)_0x2a7873++,_0xeee7a9=new Date(_0x533e76-0x240c8400*_0x2a7873)['getMonth']();
return _0x2a7873;

},'getMonthString':function(){
this['month']=new Date()['getMonth']();
0x0==this['month']?this['month']='January':0x1==this['month']?this['month']='February':0x2==this['month']?this['month']='March':0x3==this['month']?this['month']='April':0x4==this['month']?this['month']='May':0x5==this['month']?this['month']='June':0x6==this['month']?this['month']='July':0x7==this['month']?this['month']='August':0x8==this['month']?this['month']='September':0x9==this['month']?this['month']='October':0xa==this['month']?this['month']='November':0xb==this['month']&&(this['month']='December');
return this['month'];

},'getFullToday':function(){
this['objToday']=new Date();
weekday='Sunday\x20Monday\x20Tuesday\x20Wednesday\x20Thursday\x20Friday\x20Saturday'['split']('\x20');
dayOfWeek=weekday[this['objToday']['getDay']()];
domEnder=function(){
var _0x5849a8=this['objToday'];
if(/1/['test'](parseInt((_0x5849a8+'')['charAt'](0x0))))return'th';
_0x5849a8=parseInt((_0x5849a8+'')['charAt'](0x1));
return 0x1==_0x5849a8?'st':0x2==_0x5849a8?'nd':0x3==_0x5849a8?'rd':'th';

}();
dayOfMonth=this['today']+(0xa>this['objToday']['getDate']())?'0'+this['objToday']['getDate']()+domEnder:this['objToday']['getDate']()+domEnder;
months='January\x20February\x20March\x20April\x20May\x20June\x20July\x20August\x20September\x20October\x20November\x20December'['split']('\x20');
curMonth=months[this['objToday']['getMonth']()];
curYear=this['objToday']['getFullYear']();
curHour=0xc<this['objToday']['getHours']()?this['objToday']['getHours']()-0xc:0xa>this['objToday']['getHours']()?'0'+this['objToday']['getHours']():this['objToday']['getHours']();
curMinute=0xa>this['objToday']['getMinutes']()?'0'+this['objToday']['getMinutes']():this['objToday']['getMinutes']();
curSeconds=0xa>this['objToday']['getSeconds']()?'0'+this['objToday']['getSeconds']():this['objToday']['getSeconds']();
curMeridiem=0xc<this['objToday']['getHours']()?'PM':'AM';
this['today']=curHour+':'+curMinute+'.'+curSeconds+curMeridiem+'\x20'+dayOfWeek+'\x20'+dayOfMonth+'\x20of\x20'+curMonth+',\x20'+curYear;

},'checkHighScoreWeek':function(){
this['high']=Math['max'](ig['game']['firstweek'][0x0],ig['game']['firstweek'][0x1],ig['game']['firstweek'][0x2],ig['game']['firstweek'][0x3],ig['game']['firstweek'][0x4],ig['game']['firstweek'][0x5],ig['game']['firstweek'][0x6]);
ig['game']['allweek'][0x0]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);
this['high']=Math['max'](ig['game']['secondweek'][0x0],ig['game']['secondweek'][0x1],ig['game']['secondweek'][0x2],ig['game']['secondweek'][0x3],ig['game']['secondweek'][0x4],ig['game']['secondweek'][0x5],ig['game']['secondweek'][0x6]);
ig['game']['allweek'][0x1]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);
this['high']=Math['max'](ig['game']['thirdweek'][0x0],ig['game']['thirdweek'][0x1],ig['game']['thirdweek'][0x2],ig['game']['thirdweek'][0x3],ig['game']['thirdweek'][0x4],ig['game']['thirdweek'][0x5],ig['game']['thirdweek'][0x6]);
ig['game']['allweek'][0x2]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);
this['high']=Math['max'](ig['game']['fourthweek'][0x0],ig['game']['fourthweek'][0x1],ig['game']['fourthweek'][0x2],ig['game']['fourthweek'][0x3],ig['game']['fourthweek'][0x4],ig['game']['fourthweek'][0x5],ig['game']['fourthweek'][0x6]);
ig['game']['allweek'][0x3]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);
this['high']=Math['max'](ig['game']['fifthweek'][0x0],ig['game']['fifthweek'][0x1],ig['game']['fifthweek'][0x2],ig['game']['fifthweek'][0x3],ig['game']['fifthweek'][0x4],ig['game']['fifthweek'][0x5],ig['game']['fifthweek'][0x6]);
ig['game']['allweek'][0x4]=this['high'];
ig['game']['storage']['set']('plane-allweek',ig['game']['allweek']);

},'dateSet':function(_0x2296fd,_0x5972d9){
this['date']=new Date()['getDate']();
this['month']=new Date()['getMonth']();
this['week']&&(ig['game']['dateweek1'][_0x5972d9]=this['date'],ig['game']['storage']['set']('plane-dateweek1',ig['game']['dateweek1']));
this['week']&&(ig['game']['dateweek2'][_0x5972d9]=this['date'],ig['game']['storage']['set']('plane-dateweek2',ig['game']['dateweek2']));
this['week']&&(ig['game']['dateweek3'][_0x5972d9]=this['date'],ig['game']['storage']['set']('plane-dateweek3',ig['game']['dateweek3']));
this['week']&&(ig['game']['dateweek4'][_0x5972d9]=this['date'],ig['game']['storage']['set']('plane-dateweek4',ig['game']['dateweek4']));
this['week']&&(ig['game']['dateweek5'][_0x5972d9]=this['date'],ig['game']['storage']['set']('plane-dateweek5',ig['game']['dateweek5']));

},'wrapText':function(_0x2f168b,_0x3422be,_0x59aad8,_0x95e432,_0x23501c,_0x347d2a){
_0x3422be=_0x3422be['split']('\x0a');
for(var _0x3ca02f='',_0x23182e=0x0;
_0x23182e<_0x3422be['length'];
_0x23182e++)_0x3ca02f=_0x3ca02f+_0x3422be[_0x23182e]+'\x20breakLine\x20';
_0x3422be=_0x3ca02f['split']('\x20');
_0x3ca02f='';
for(_0x23182e=0x0;
_0x23182e<_0x3422be['length'];
_0x23182e++)if('breakLine'!=_0x3422be[_0x23182e]){
var _0x128493=_0x3ca02f+_0x3422be[_0x23182e]+'\x20';
_0x2f168b['measureText'](_0x128493)['width']>_0x23501c&&0x0<_0x23182e?(_0x2f168b['fillText'](_0x3ca02f,_0x59aad8,_0x95e432),_0x3ca02f=_0x3422be[_0x23182e]+'\x20',_0x95e432+=_0x347d2a):_0x3ca02f=_0x128493;

}else _0x2f168b['fillText'](_0x3ca02f,_0x59aad8,_0x95e432),_0x3ca02f='',_0x95e432+=_0x347d2a;
_0x2f168b['fillText'](_0x3ca02f,_0x59aad8,_0x95e432);

},'setSAT':function(_0x585bf7){
this['sat']=[];
this['vertices']=[_0x585bf7];
for(_0x585bf7=0x0;
_0x585bf7<this['vertices']['length'];
_0x585bf7++)for(var _0x229b51=0x0;
_0x229b51<this['vertices'][_0x585bf7]['length'];
_0x229b51++)this['vertices'][_0x585bf7][_0x229b51]['x']+=this['pos']['x']+0.5*this['size']['x'],this['vertices'][_0x585bf7][_0x229b51]['y']+=this['pos']['y']+0.5*this['size']['y'];
for(_0x585bf7=0x0;
_0x585bf7<this['vertices']['length'];
_0x585bf7++)this['sat']['push'](new ig['SAT']['Shape'](this['vertices'][_0x585bf7]));

},'showSAT':function(){
if(!0x0==ig['Entity']['_debugShowBoxes']){
var _0x512cac=ig['system']['context'];
_0x512cac['lineWidth']=0x2;
_0x512cac['strokeStyle']='rgb(0,255,188)';
for(var _0x2a3218=0x0;
_0x2a3218<this['vertices']['length'];
_0x2a3218++){
for(var _0x5a2d88=0x0;
_0x5a2d88<this['vertices'][_0x2a3218]['length'];
_0x5a2d88++){
var _0x47e0d0=this['vertices'][_0x2a3218][_0x5a2d88]['x'],_0x199c24=this['vertices'][_0x2a3218][_0x5a2d88]['y'];
0x0==_0x5a2d88?(_0x512cac['beginPath'](),_0x512cac['moveTo'](_0x47e0d0,_0x199c24)):_0x512cac['lineTo'](_0x47e0d0,_0x199c24);

}_0x512cac['closePath']();
_0x512cac['stroke']();

}
}
},'checkSAT':function(){
for(var _0x230422=!0x1,_0x16c9f2=0x0;
_0x16c9f2<this['sat']['length'];
_0x16c9f2++)if(ig['game']['sat']['simpleShapeIntersect'](this['getPointerSAT'](),this['sat'][_0x16c9f2])){
_0x230422=!0x0;
break;

}return _0x230422;

},'getPointerSAT':function(){
return new ig['SAT']['Shape']([{
'x':this['pointer']['pos']['x'],'y':this['pointer']['pos']['y']
}]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector','game.entities.primary')['defines'](function(){
EntityButton=EntityPrimary['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x38b366,_0x26fc7c,_0x48d543){
this['parent'](_0x38b366,_0x26fc7c,_0x48d543);
!ig['global']['wm']&&!isNaN(_0x48d543['zIndex'])&&(this['zIndex']=_0x48d543['zIndex']);
_0x38b366=Math['floor'](0x100*Math['random']());
_0x26fc7c=Math['floor'](0x100*Math['random']());
_0x48d543=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x38b366+','+_0x48d543+','+_0x26fc7c+',1)';

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x58f225){
this['pos']=new Vector2(_0x58f225['pos']['x'],_0x58f225['pos']['y']);
this['size']=new Vector2(_0x58f225['size']['x'],_0x58f225['size']['y']);
var _0x266773='more-games',_0x507e2c='www.google.com',_0x2312c1=!0x1;
_0x58f225['div_layer_name']&&(_0x266773=_0x58f225['div_layer_name']);
_0x58f225['link']&&(_0x507e2c=_0x58f225['link']);
_0x58f225['newWindow']&&(_0x2312c1=_0x58f225['newWindow']);
this['createClickableLayer'](_0x266773,_0x507e2c,_0x2312c1);

},'createClickableLayer':function(_0x1ec1dc,_0x57fcb9,_0x5c29b3){
this['identifier']=_0x1ec1dc;
var _0x3389c1=ig['domHandler']['getElementById']('#'+_0x1ec1dc);
_0x3389c1?(ig['domHandler']['show'](_0x3389c1),ig['domHandler']['attr'](_0x3389c1,'href',_0x57fcb9)):this['createClickableOutboundLayer'](_0x1ec1dc,_0x57fcb9,this['invisImagePath'],_0x5c29b3);

},'update':function(_0x34deea,_0x38aa5f){
this['pos']['x']==_0x34deea&&this['pos']['y']==_0x38aa5f||(this['pos']['x']=_0x34deea,this['pos']['y']=_0x38aa5f,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x5df7e5,_0x7e9869,_0x303820,_0x533191){
var _0x13183b=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x13183b,'id',_0x5df7e5);
var _0x310afe=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x13183b,'mousedown',function(_0x5d7c38){
_0x5d7c38['preventDefault']();

});
_0x533191?(ig['domHandler']['attr'](_0x310afe,'href',_0x7e9869),ig['domHandler']['attr'](_0x310afe,'target','_blank')):ig['domHandler']['attr'](_0x310afe,'href',_0x7e9869);
_0x7e9869=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x7e9869,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x7e9869,'src',_0x303820);
_0x303820=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x533191=ig['domHandler']['getElementById']('#canvas');
_0x533191=ig['domHandler']['getOffsets'](_0x533191);
var _0x40b0e1=_0x533191['left'],_0x2fa123=_0x533191['top'];
console['log'](_0x533191['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x533191=Math['floor'](_0x40b0e1+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2fa123=Math['floor'](_0x2fa123+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x40b0e1=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x303820=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x533191=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2fa123=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x40b0e1=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x303820=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x533191=ig['domHandler']['getElementById']('#canvas'),_0x533191=ig['domHandler']['getOffsets'](_0x533191),_0x40b0e1=_0x533191['left'],_0x2fa123=_0x533191['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x533191=Math['floor'](_0x40b0e1+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2fa123=Math['floor'](_0x2fa123+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x40b0e1=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x303820=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x533191=Math['floor'](_0x40b0e1+this['pos']['x']*_0x303820)+'px',_0x2fa123=Math['floor'](_0x2fa123+this['pos']['y']*_0x303820)+'px',_0x40b0e1=Math['floor'](this['size']['x']*_0x303820)+'px',_0x303820=Math['floor'](this['size']['y']*_0x303820)+'px');
ig['domHandler']['css'](_0x13183b,{
'float':'left','position':'absolute','left':_0x533191,'top':_0x2fa123,'width':_0x40b0e1,'height':_0x303820,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x13183b,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x310afe,_0x7e9869);
ig['domHandler']['appendChild'](_0x13183b,_0x310afe);
ig['domHandler']['appendToBody'](_0x13183b);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5df7e5]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5df7e5]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5df7e5]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5df7e5]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5df7e5]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x404f56,_0x369ae2,_0xfe9894){
this['parent'](_0x404f56,_0x369ae2,_0xfe9894);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0xfe9894&&_0xfe9894['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0xfe9894['div_layer_name']?_0xfe9894['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1eb204=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1eb204);

},'hide':function(){
var _0x1ceedc=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x1ceedc);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x4a9633,_0x3173b6,_0x3f0455){
this['parent'](_0x4a9633,_0x3173b6,_0x3f0455);
if(_0x3f0455)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x4a9633=_0x3f0455['div_layer_name'],console['log']('settings.centralize:',_0x3f0455['centralize']),_0x3f0455['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x4a9633='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x4a9633,'centralize':centralize
});

}catch(_0x115bf7){
console['log'](_0x115bf7);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x159,'y':0x2d
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x969782,_0xead666,_0x4c516f){
this['parent'](_0x969782,_0xead666,_0x4c516f);
ig['global']['wm']||(this['div_layer_name']=_0x4c516f['div_layer_name']?_0x4c516f['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);
this['pos']['x']=ig['responsive']['width']/0x2-this['size']['x']/0x2;
this['pos']['y']=ig['responsive']['height']/1.4;

},'show':function(){
var _0x5dc491=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5dc491&&ig['domHandler']['show'](_0x5dc491);

},'hide':function(){
var _0x2af1c6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x2af1c6&&ig['domHandler']['hide'](_0x2af1c6);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

},'draw':function(){
this['parent']();
this['fnDrawText'](_STRINGS['Game']['MoreGames'],this['pos']['x'],this['pos']['y']+0x28,'#ffffff','40pt\x20montserrat','left');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x50499a,_0x5619c0,_0x19be7c){
this['parent'](_0x50499a,_0x5619c0,_0x19be7c);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x459575){
console['log'](_0x459575);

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
var _0x1d178c=ig['system']['context'];
_0x1d178c['save']();
var _0x2bb13b=ig['system']['width']/0x2,_0xd33756=ig['system']['height']/0x2;
_0x1d178c['translate'](_0x2bb13b,_0xd33756);
_0x1d178c['rotate'](this['move']*Math['PI']/0xb4);
_0x1d178c['beginPath']();
_0x1d178c['moveTo'](0x0,0x0);
for(var _0x384e56=0x0,_0x49eaa0=0x1;
0x30>=_0x49eaa0;
_0x49eaa0+=0x1)_0x1d178c['lineTo'](0x0+0x320*Math['cos'](0x2*_0x49eaa0*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x49eaa0*Math['PI']/0x30)),_0x384e56++,0x2==_0x384e56&&(_0x384e56=0x0,_0x1d178c['lineTo'](0x0,0x0));
_0x1d178c['translate'](-_0x2bb13b,-_0xd33756);
_0x2bb13b=_0x1d178c['createRadialGradient'](_0x2bb13b,_0xd33756,0x64,_0x2bb13b,_0xd33756,0xfa);
_0x2bb13b['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x2bb13b['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x1d178c['fillStyle']=_0x2bb13b;
_0x1d178c['fill']();
_0x1d178c['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x2b3439,_0x45f707,_0x99a4f6){
this['parent'](_0x2b3439,_0x45f707,_0x99a4f6);

},'ready':function(){
ig['wm']||(_SETTINGS['DeveloperBranding']['Splash']['Enabled']?this['initTimer']=new ig['Timer'](0.1):(ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']()));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4417c5){

}
},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x2d6088){
console['log'](_0x2d6088);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawKittyOpening':function(){
var _0x5dc2f2=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x5dc2f2['addColorStop'](0x0,'#ffed94');
_0x5dc2f2['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x5dc2f2;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0xa,0xa),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'name':'pointer','check':function(_0x44b933){
this['objectArray']['push'](_0x44b933);

},'clickObject':function(_0x1e3b5f){
this['isFirstPressed']&&'function'==typeof _0x1e3b5f['clicked']&&(_0x1e3b5f['clicked'](),this['addToClickedObjectList'](_0x1e3b5f));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x1e3b5f['clicking']&&_0x1e3b5f['clicking']();
this['isReleased']&&'function'==typeof _0x1e3b5f['released']&&(_0x1e3b5f['released'](),this['removeFromClickedObjectList'](_0x1e3b5f));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x34fedc=null,_0x4212d7=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x4212d7&&(_0x4212d7=this['objectArray'][a]['zIndex'],_0x34fedc=this['objectArray'][a]);
if(null!=_0x34fedc)null!=this['hoveringItem']?this['hoveringItem']!=_0x34fedc&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x34fedc['over']&&_0x34fedc['over']()):'function'==typeof _0x34fedc['over']&&_0x34fedc['over'](),this['hoveringItem']=_0x34fedc,this['clickObject'](_0x34fedc),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x34fedc=0x0;
_0x34fedc<this['clickedObjectList']['length'];
_0x34fedc++)_0x4212d7=this['clickedObjectList'][_0x34fedc],'function'==typeof _0x4212d7['releasedOutside']&&_0x4212d7['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x16b245){
this['clickedObjectList']['push'](_0x16b245);

},'removeFromClickedObjectList':function(_0x4f859f){
for(var _0x4a1c5=[],_0x446979=0x0;
_0x446979<this['clickedObjectList']['length'];
_0x446979++){
var _0x16edbe=this['clickedObjectList'][_0x446979];
_0x16edbe!=_0x4f859f&&_0x4a1c5['push'](_0x16edbe);

}this['clickedObjectList']=_0x4a1c5;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'name':'pointer','init':function(_0x9528c8,_0x4f1f14,_0x4e1aff){
this['parent'](_0x9528c8,_0x4f1f14,_0x4e1aff);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0xa98d7e,_0x14c6cb,_0x154bf7){
this['parent'](_0xa98d7e,_0x14c6cb,_0x154bf7);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x81621){
for(k in dynamicClickableEntityDivs)if(k==_0x81621)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3c5408,_0x15c1ee,_0x4d2b02){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3c5408)?(ig['game']['showOverlay']([_0x3c5408]),$('#'+_0x3c5408)['find']('[href]')['attr']('href',_0x15c1ee)):this['createClickableOutboundLayer'](_0x3c5408,_0x15c1ee,'media/graphics/misc/invisible.png',_0x4d2b02));

},'createClickableOutboundLayer':function(_0x3d2523,_0x5bbf6e,_0x29ab94,_0x2db8dc){
var _0x2b375e=ig['$new']('div');
_0x2b375e['id']=_0x3d2523;
document['body']['appendChild'](_0x2b375e);
$('#'+_0x2b375e['id'])['css']('float','left');
$('#'+_0x2b375e['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x2b375e['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x2b375e['id'])['css']('position','absolute');
var _0x258a2b=w/0x2-destW/0x2,_0x314a3a=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x2b375e['id'])['css']('left',this['pos']['x']),$('#'+_0x2b375e['id'])['css']('top',this['pos']['y'])):($('#'+_0x2b375e['id'])['css']('left',_0x258a2b+this['pos']['x']*multiplier),$('#'+_0x2b375e['id'])['css']('top',_0x314a3a+this['pos']['y']*multiplier));
_0x2db8dc?$('#'+_0x2b375e['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5bbf6e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x29ab94+'\x27></a>'):$('#'+_0x2b375e['id'])['html']('<a\x20href=\x27'+_0x5bbf6e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x29ab94+'\x27></a>');
dynamicClickableEntityDivs[_0x3d2523]={

};
dynamicClickableEntityDivs[_0x3d2523]['width']=$('#'+_0x2b375e['id'])['width']();
dynamicClickableEntityDivs[_0x3d2523]['height']=$('#'+_0x2b375e['id'])['height']();
dynamicClickableEntityDivs[_0x3d2523]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x3d2523]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x1c052d=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x1c052d['length'];
i++)_0x1c052d[i]!=this&&(_0x1c052d[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3beed8=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3beed8['length'];
i++)_0x3beed8[i]!=this&&(_0x3beed8[i]['isSelected']=!0x1);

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
ig['module']('game.entities.ingame.triangle')['requires']('impact.entity','game.entities.primary')['defines'](function(){
EntityTriangle=EntityPrimary['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'zIndex':0xb,'size':{
'x':0x32,'y':0x3c
},'offset':{
'x':0x0,'y':0x0
},'maxVel':{
'x':0x64,'y':0xc8
},'friction':{
'x':0x258,'y':0x0
},'flip':!0x1,'name':null,'health':0xa,'alphaNum':0x0,'canDie':!0x1,'canMove':!0x1,'playerKilled':!0x1,'oneSpawn':!0x1,'minusLife':!0x1,'playOnce':!0x1,'firstMove':!0x1,'stillRandom':!0x1,'turningSpeed':0x3,'moveSpeed':0x5,'n':0x5,'init':function(_0x12de36,_0xec3979,_0x596100){
this['parent'](_0x12de36,_0xec3979,_0x596100);
ig['game']['player']=this;
this['speed']=this['moveAngle']=this['angle']=0x0;
this['canMove']=!0x0;
this['pos']['x']=ig['responsive']['width']/0x2-this['size']['x']/0x2;
this['pos']['y']=ig['responsive']['height']/0x2-this['size']['y']/0x2;
this['anchoredPositionX']=ig['responsive']['width']/0x2-this['size']['x']/0x2;
this['anchoredPositionY']=ig['responsive']['height']/0x2-this['size']['y']/0x2;
this['inviTimer']=new ig['Timer'](0x2);
this['invincibility'](0x1,ig['Tween']['Loop']['Reverse']);
this['dieTimer']=new ig['Timer'](0x1);
this['dieTimer']['pause']();
this['bulletSpawnTimer']=new ig['Timer'](0.2);
this['randomSpawnTimer']=new ig['Timer'](0.5);
this['particles']=[];
this['numparticles']=0x5;

},'update':function(){
ig['game']['pausing']?this['inviTimer']['pause']():(!0x1==this['canDie']&&this['inviTimer']['unpause'](),this['desktopInput'](),this['parent'](),0x0<this['inviTimer']['delta']()&&(this['canDie']=!0x0,this['name']='player',this['stopTweens'](),this['alphaNum']=0x1,this['inviTimer']['reset'](),this['inviTimer']['pause']()),!0x1==this['firstMove']&&(this['pos']['x']=ig['responsive']['width']/0x2-this['size']['x']/0x2,this['pos']['y']=ig['responsive']['height']/0x2-this['size']['y']/0x2,this['anchoredPositionX']=ig['responsive']['width']/0x2-this['size']['x']/0x2,this['anchoredPositionY']=ig['responsive']['height']/0x2-this['size']['y']/0x2),this['loopBounds'](),0x0>=this['health']&&!0x0==this['canDie']&&(0x0<ig['game']['gameControl']['life']&&!0x1==this['minusLife']&&(ig['game']['gameControl']['life']-=0x1,this['minusLife']=!0x0),this['dieTimer']['unpause'](),this['playerKilled']=!0x0,!0x1==this['playOnce']&&(ig['soundHandler']['sfxPlayer']['play']('explosionPlayerSound'),this['playOnce']=!0x0),0x0<this['dieTimer']['delta']()&&(this['dieTimer']['reset'](),this['kill'](),ig['game']['gameControl']['triangle']=null,ig['game']['gameControl']['reviveTimer']['unpause']())));

},'invincibility':function(_0x1afb95,_0x325502){
this['tween']({
'alphaNum':_0x1afb95
},0.3,{
'loop':_0x325502,'delay':0x0,'onComplete':function(){

}['bind'](this)
})['start']();

},'desktopInput':function(){
!0x1==this['playerKilled']&&(!0x0==this['canMove']&&(ig['input']['state']('left')&&(this['moveAngle']=-this['turningSpeed'],this['newAngle'](),this['firstMove']=!0x0),ig['input']['state']('right')&&(this['moveAngle']=+this['turningSpeed'],this['newAngle'](),this['firstMove']=!0x0),ig['input']['state']('up')&&(this['speed']=this['moveSpeed'],this['newPos'](),this['firstMove']=!0x0),ig['input']['pressed']('shoot')&&(this['spawnBullet'](),this['firstMove']=!0x0)),ig['input']['state']('hyperspace')&&(this['randomSpawn'](),this['firstMove']=!0x0),ig['input']['released']('hyperspace')&&this['afterRandomSpawn']());

},'newPos':function(){
this['anchoredPositionX']+=this['speed']*Math['sin'](this['angle']);
this['anchoredPositionY']-=this['speed']*Math['cos'](this['angle']);
this['pos']['x']+=this['speed']*Math['sin'](this['angle']);
this['pos']['y']-=this['speed']*Math['cos'](this['angle']);

},'newAngle':function(){
this['angle']+=this['moveAngle']*Math['PI']/0xb4;

},'loopBounds':function(){
this['pos']['y']<0x0-this['size']['y']?(this['pos']['y']+=ig['responsive']['height']+this['size']['y'],this['anchoredPositionY']+=ig['responsive']['height']+this['size']['y']):this['pos']['y']>ig['responsive']['height']&&(this['pos']['y']=0x0-this['size']['y'],this['anchoredPositionY']=0x0-this['size']['y']);
this['pos']['x']<0x0-this['size']['x']?(this['pos']['x']+=ig['responsive']['width']+this['size']['x'],this['anchoredPositionX']+=ig['responsive']['width']+this['size']['x']):this['pos']['x']>ig['responsive']['width']&&(this['pos']['x']=0x0-this['size']['x'],this['anchoredPositionX']=0x0-this['size']['x']);

},'spawnBullet':function(){
ig['soundHandler']['sfxPlayer']['play']('shootSound');
var _0x4df3a1=this['pos']['x']+this['size']['x']/0x2-0x5-0x19*Math['sin'](-this['angle']),_0x19f904=this['pos']['y']+this['size']['y']/0x2-0x5-0x19*Math['cos'](-this['angle']);
this['bullet']=ig['game']['spawnEntity'](EntityBullet,_0x4df3a1,_0x19f904,{
'mother':this,'angle':this['angle'],'zIndex':this['zIndex']-0x1
});
this['bullet']['anchorType']='none';
ig['game']['sortEntitiesDeferred']();

},'randomSpawn':function(){
this['stillRandom']=!0x0;
if(0x0<this['randomSpawnTimer']['delta']()){
this['firstMove']=!0x0;
this['canMove']=!0x1;
this['name']=null;
var _0x56e56c=this['randomFloat'](0x1,0x4),_0x2c9fe4=this['randomFloat'](1.1,0x8);
this['pos']['x']=ig['responsive']['width']/_0x56e56c-this['size']['x'];
this['pos']['y']=ig['responsive']['height']/_0x2c9fe4-this['size']['y'];
this['anchoredPositionX']=this['pos']['x'];
this['anchoredPositionY']=this['pos']['y'];
this['randomSpawnTimer']['reset']();

}
},'afterRandomSpawn':function(){
this['canMove']=this['firstMove']=!0x0;
this['alphaNum']=0x0;
this['invincibility'](0x1,ig['Tween']['Loop']['Reverse']);
this['inviTimer']['reset']();
this['inviTimer']['unpause']();

},'check':function(_0x51346f){
'enemy'==_0x51346f['typeObject']&&!0x1==this['playerKilled']&&(!0x1==this['stillRandom']&&!0x0==this['canDie'])&&_0x51346f['receiveDamage'](_0x51346f['health'],this);

},'drawPlayerKill':function(){
this['n']+=0x5;
ig['system']['context']['beginPath']();
ig['system']['context']['moveTo'](this['anchoredPositionX']+0x19+-0x1*this['n'],this['anchoredPositionY']+0x0);
ig['system']['context']['lineTo'](this['anchoredPositionX']+0x0+-0x1*this['n'],this['anchoredPositionY']+0x3c);
ig['system']['context']['stroke']();
ig['system']['context']['beginPath']();
ig['system']['context']['moveTo'](this['anchoredPositionX']+0x0+this['n'],this['anchoredPositionY']+0x3c+this['n']);
ig['system']['context']['lineTo'](this['anchoredPositionX']+0x32+this['n'],this['anchoredPositionY']+0x3c+this['n']);
ig['system']['context']['stroke']();
ig['system']['context']['beginPath']();
ig['system']['context']['moveTo'](this['anchoredPositionX']+0x32,this['anchoredPositionY']+0x3c+this['n']);
ig['system']['context']['lineTo'](this['anchoredPositionX']+0x19,this['anchoredPositionY']+0x0+this['n']);
ig['system']['context']['stroke']();
ig['system']['context']['closePath']();
ig['system']['context']['fillStyle']='000000';
ig['system']['context']['fill']();

},'drawPlayer':function(){
ig['system']['context']['beginPath']();
ig['system']['context']['moveTo'](this['anchoredPositionX']+0x19,this['anchoredPositionY']+0x0);
ig['system']['context']['lineTo'](this['anchoredPositionX']+0x0,this['anchoredPositionY']+0x3c);
ig['system']['context']['lineTo'](this['anchoredPositionX']+0x32,this['anchoredPositionY']+0x3c);
ig['system']['context']['lineTo'](this['anchoredPositionX']+0x19,this['anchoredPositionY']+0x0);
ig['system']['context']['closePath']();
ig['system']['context']['fillStyle']=ig['game']['bgColor'];
ig['system']['context']['fill']();
ig['system']['context']['stroke']();

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['lineWidth']=0x4;
ig['system']['context']['strokeStyle']='#ffffff';
ig['system']['context']['globalAlpha']=this['alphaNum'];
ig['system']['context']['translate'](this['anchoredPositionX']+0.5*this['size']['x'],this['anchoredPositionY']+0.5*this['size']['y']);
ig['system']['context']['rotate'](this['angle']);
ig['system']['context']['translate'](-(this['anchoredPositionX']+0.5*this['size']['x']),-(this['anchoredPositionY']+0.5*this['size']['y']));
if(!0x1==this['playerKilled'])this['drawPlayer']();
else{
this['drawPlayerKill']();
var _0x22f455=this['anchoredPositionX']+this['offset']['x'],_0x44d295=this['anchoredPositionY']+this['offset']['y'];
if(this['doneCreate'])for(var _0x41ff74=0x0;
_0x41ff74<this['numparticles'];
_0x41ff74++)this['particles'][_0x41ff74]['update'](),ig['system']['context']['save'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](this['particles'][_0x41ff74]['position']['getX'](),this['particles'][_0x41ff74]['position']['getY']()),ig['system']['context']['lineTo'](this['particles'][_0x41ff74]['position']['getX']()+0x19,this['particles'][_0x41ff74]['position']['getY']()+0x1e),ig['system']['context']['stroke'](),ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fill'](),ig['system']['context']['restore']();
else for(_0x41ff74=0x0;
_0x41ff74<this['numparticles'];
_0x41ff74++)this['particles']['push'](particle['create'](_0x22f455+this['size']['x']/0x2,_0x44d295+this['size']['y']/0x2,0xa*Math['random']()+0x1,0x2*Math['random']()*Math['PI'])),_0x41ff74==this['numparticles']-0x1&&(this['doneCreate']=!0x0);

}ig['system']['context']['restore']();

}
});
EntityBullet=EntityPrimary['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'zIndex':0xa,'size':{
'x':0xa,'y':0xa
},'offset':{
'x':0x0,'y':0x0
},'maxVel':{
'x':0x1f4,'y':0x1f4
},'friction':{
'x':0xc8,'y':0x64
},'flip':!0x1,'bounciness':0.6,'bounceCounter':0x0,'name':'bullet','angle':0x0,'init':function(_0x339d08,_0x5ae738,_0x461b60){
this['parent'](_0x339d08,_0x5ae738,_0x461b60);
this['bulletTimer']=new ig['Timer'](0x1);
this['vel']['x']=this['accel']['x']+=this['maxVel']['x']*Math['sin'](this['angle']);
this['vel']['y']=this['accel']['y']-=this['maxVel']['y']*Math['cos'](this['angle']);

},'update':function(){
this['parent']();
this['anchorType']='none';
0x0<this['bulletTimer']['delta']()&&this['kill']();
this['killingOutofBounds']();

},'check':function(_0x39ddba){
'enemy'==_0x39ddba['typeObject']&&_0x39ddba['receiveDamage'](0xa,this);
this['kill']();

},'killingOutofBounds':function(){
this['pos']['y']<0x0-this['size']['y']?this['kill']():this['pos']['y']>ig['responsive']['height']&&this['kill']();
this['pos']['x']<0x0-this['size']['x']?this['kill']():this['pos']['x']>ig['responsive']['width']&&this['kill']();
this['mother']['_killed']&&this['kill']();

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['lineWidth']=0xa;
ig['system']['context']['strokeStyle']='#ffffff';
ig['system']['context']['translate'](this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);
ig['system']['context']['rotate'](this['angle']);
ig['system']['context']['translate'](-(this['pos']['x']+0.5*this['size']['x']),-(this['pos']['y']+0.5*this['size']['y']));
ig['system']['context']['beginPath']();
ig['system']['context']['moveTo'](this['pos']['x']+0x4,this['pos']['y']+0x8);
ig['system']['context']['lineTo'](this['pos']['x']+0x4,this['pos']['y']+0x0);
ig['system']['context']['closePath']();
ig['system']['context']['stroke']();
ig['system']['context']['restore']();

}
});

});
particle={
'velocity':null,'position':null,'create':function(_0x2a2c2d,_0x12caa5,_0x126541,_0x282f9a){
var _0x2bc765=Object['create'](this);
_0x2bc765['velocity']=vector['create'](0x0,0x0);
_0x2bc765['velocity']['setLength'](_0x126541);
_0x2bc765['velocity']['setAngle'](_0x282f9a);
_0x2bc765['position']=vector['create'](_0x2a2c2d,_0x12caa5);
return _0x2bc765;

},'update':function(){
this['position']['addTo'](this['velocity']);

}
};
vector={
'_x':0x0,'_y':0x0,'create':function(_0x9815bb,_0x1e803c){
var _0x5c5ae4=Object['create'](this);
_0x5c5ae4['_y']=_0x1e803c;
_0x5c5ae4['_x']=_0x9815bb;
return _0x5c5ae4;

},'getX':function(){
return this['_x'];

},'getY':function(){
return this['_y'];

},'setX':function(_0x495c89){
this['_x']=_0x495c89;

},'setY':function(_0x228149){
this['_y']=_0x228149;

},'getLength':function(){
return Math['sqrt'](this['_x']*this['_x']+this['_y']*this['_y']);

},'getAngle':function(){
return Math['atan2'](this['_y'],this['_x']);

},'setAngle':function(_0x3df08c){
length=this['getLength']();
this['_y']=Math['cos'](_0x3df08c)*length;
this['_x']=Math['sin'](_0x3df08c)*length;

},'setLength':function(_0x3798db){
angle=this['getAngle']();
this['_y']=Math['cos'](angle)*_0x3798db;
this['_x']=Math['sin'](angle)*_0x3798db;

},'add':function(_0xf547b4){
return vect=this['create'](this['_x']+_0xf547b4['_x'],this['_y']+_0xf547b4['_y']);

},'subtract':function(_0x3394b7){
return vect=this['create'](this['_x']-_0x3394b7['_x'],this['_y']-_0x3394b7['_y']);

},'multiply':function(_0x4612fa){
return vector['create'](this['_x']*_0x4612fa,this['_y']*_0x4612fa);

},'divide':function(_0xb56908){
return vector['create'](this['_x']/_0xb56908,this['_y']/_0xb56908);

},'scale':function(_0x255d5e){
this['_x']*=_0x255d5e;
this['_y']*=_0x255d5e;

},'addTo':function(_0x3aef6b){
this['_x']+=_0x3aef6b['_x'];
this['_y']+=_0x3aef6b['_y'];

},'subtractFrom':function(_0x19dc8c){
this['_x']-=_0x19dc8c['_x'];
this['_y']-=_0x19dc8c['_y'];

}
};
ig['baked']=!0x0;
ig['module']('game.entities.ingame.asteroids')['requires']('impact.entity','game.entities.primary')['defines'](function(){
EntityAsteroids=EntityPrimary['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'zIndex':0x2,'size':{
'x':0x64,'y':0x5a
},'offset':{
'x':0x0,'y':0x0
},'vel':{
'x':0x0,'y':0x0
},'maxVel':{
'x':0x1e,'y':0x32
},'friction':{
'x':0x258,'y':0x0
},'flip':!0x1,'rotation':0x0,'name':'asteroids','typeAsteroids':null,'typeObject':'enemy','health':0xa,'oneSpawn':!0x1,'scalling':{
'x':0x1,'y':0x1
},'gravityFactor':0x1,'speed':{
'x':0x1,'y':0x1
},'moveAngle':0.5,'angle':0x0,'enemyKilled':!0x1,'playOnce':!0x1,'init':function(_0x4af588,_0x97e56e,_0x312031){
this['parent'](_0x4af588,_0x97e56e,_0x312031);
'large'==this['typeAsteroids']?(this['health']=0xa,this['size']['x']=0x64,this['size']['y']=0x50,this['speed']['x']=0x1,this['speed']['y']=0x1,this['offset']['x']=0x0,this['offset']['y']=0x0):'medium'==this['typeAsteroids']?(this['health']=0xa,this['size']['x']=0x3c,this['size']['y']=0x2b,this['scalling']['x']=0.7,this['scalling']['y']=0.7,this['speed']['x']=1.5,this['speed']['y']=1.5,this['offset']['x']=-0xf,this['offset']['y']=-0xf):'small'==this['typeAsteroids']&&(this['health']=0xa,this['size']['x']=0x28,this['size']['y']=0x1e,this['scalling']['x']=0.5,this['scalling']['y']=0.5,this['speed']['x']=2.2,this['speed']['y']=2.2,this['offset']['x']=-0x10,this['offset']['y']=-0xf);
switch(_0x312031['line']){
case 0x0:this['pos']['y']=ig['responsive']['height']/0x14;
break;
case 0x1:this['pos']['y']=ig['responsive']['height']/0xa;
break;
case 0x2:this['pos']['y']=ig['responsive']['height']/0x2;
break;
case 0x3:this['pos']['y']=ig['responsive']['height']/0x1;

}if('large'==this['typeAsteroids'])switch(_0x312031['lineX']){
case 0x0:this['pos']['x']=ig['responsive']['width']/0x14;
break;
case 0x1:this['pos']['x']=ig['responsive']['width']/ ig['responsive']['width'];
break;
case 0x2:this['pos']['x']=ig['responsive']['width']/0xa;
break;
case 0x3:this['pos']['x']=ig['responsive']['width']/1.2;

}this['speeding']=Math['floor'](0x2*Math['random']());
switch(this['speeding']){
case 0x0:this['speed']['y']*=-0x1;
break;
case 0x1:this['speed']['y']=this['speed']['y'];

}this['ranAngle']=Math['floor'](0x2*Math['random']());
switch(this['ranAngle']){
case 0x0:this['moveAngle']=-0.5;
break;
case 0x1:this['moveAngle']=0.5;

}this['moveTimer']=new ig['Timer'](0x1);
this['killTimer']=new ig['Timer'](0.5);
this['killTimer']['pause']();
this['particles']=[];
this['numparticles']=0x14;

},'update':function(){
ig['game']['pausing']||(this['killAndSpawn'](),this['parent'](),this['anchorType']='none','large'==this['typeAsteroids']&&(this['angle']+=this['moveAngle']*Math['PI']/0xb4),this['loopOutofBounds'](),!0x1==this['enemyKilled']&&(this['pos']['x']+=this['speed']['x'],this['pos']['y']+=this['speed']['y'],this['vel']['x']=this['maxVel']['x'],this['vel']['y']=this['maxVel']['y']),0x0>=this['health']&&(this['enemyKilled']=!0x0));

},'loopOutofBounds':function(){
this['pos']['y']<0x0-this['size']['y']?this['pos']['y']+=ig['responsive']['height']+this['size']['y']:this['pos']['y']>ig['responsive']['height']&&(this['pos']['y']=0x0-this['size']['y']);
this['pos']['x']<0x0-this['size']['x']?this['pos']['x']+=ig['responsive']['width']+this['size']['x']:this['pos']['x']>ig['responsive']['width']&&(this['pos']['x']=0x0-this['size']['x']);

},'killAndSpawn':function(){
if(0x0>=this['health']&&!0x1==this['oneSpawn']){
switch(this['typeAsteroids']){
case'large':this['asteroids']=[ig['game']['spawnEntity'](EntityAsteroids,this['pos']['x']+this['size']['x']/0x4,this['pos']['y'],{
'typeAsteroids':'medium'
}),ig['game']['spawnEntity'](EntityAsteroids,this['pos']['x']+this['size']['x']/0x4,this['pos']['y']+0x2*this['size']['y'],{
'typeAsteroids':'medium'
})];
ig['game']['scoreTotal']+=0x14;
break;
case'medium':this['asteroids']=[ig['game']['spawnEntity'](EntityAsteroids,this['pos']['x']+this['size']['x']/0x4,this['pos']['y'],{
'typeAsteroids':'small'
}),ig['game']['spawnEntity'](EntityAsteroids,this['pos']['x']+this['size']['x']/0x4,this['pos']['y']+0x4*this['size']['y'],{
'typeAsteroids':'small'
})],ig['game']['scoreTotal']+=0x32;

}this['oneSpawn']=!0x0;

}
},'check':function(_0x35a5ff){
'player'==_0x35a5ff['name']&&!0x1==this['enemyKilled']&&_0x35a5ff['receiveDamage'](_0x35a5ff['health'],this);

},'draw':function(){
this['parent']();
var _0x1763a9=this['pos']['x']+this['offset']['x'],_0x39be23=this['pos']['y']+this['offset']['y'];
ig['system']['context']['save']();
ig['system']['context']['lineWidth']=0x4;
ig['system']['context']['strokeStyle']='#ffffff';
ig['system']['context']['translate'](_0x1763a9+0.5*this['size']['x'],_0x39be23+0.5*this['size']['y']);
ig['system']['context']['rotate'](this['angle']);
ig['system']['context']['scale'](this['scalling']['x'],this['scalling']['y']);
ig['system']['context']['translate'](-(_0x1763a9+0.5*this['size']['x']),-(_0x39be23+0.5*this['size']['y']));
!0x1==this['enemyKilled']&&(ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x1763a9+0x0,_0x39be23+0x19),ig['system']['context']['lineTo'](_0x1763a9+0x17,_0x39be23+0x3),ig['system']['context']['lineTo'](_0x1763a9+0x2e,_0x39be23+0x9),ig['system']['context']['lineTo'](_0x1763a9+0x3f,_0x39be23+0x0),ig['system']['context']['lineTo'](_0x1763a9+0x5a,_0x39be23+0x10),ig['system']['context']['lineTo'](_0x1763a9+0x4d,_0x39be23+0x1a),ig['system']['context']['lineTo'](_0x1763a9+0x64,_0x39be23+0x2b),ig['system']['context']['lineTo'](_0x1763a9+0x52,_0x39be23+0x4a),ig['system']['context']['lineTo'](_0x1763a9+0x32,_0x39be23+0x4d),ig['system']['context']['lineTo'](_0x1763a9+0x30,_0x39be23+0x54),ig['system']['context']['lineTo'](_0x1763a9+0xf,_0x39be23+0x41),ig['system']['context']['lineTo'](_0x1763a9+0x10,_0x39be23+0x2f),ig['system']['context']['closePath']());
ig['system']['context']['stroke']();
ig['system']['context']['restore']();
if(!0x0==this['enemyKilled'])if(!0x1==this['playOnce']&&0x0==ig['game']['totalKilled']['length']&&(ig['game']['totalKilled']['push'](this),ig['soundHandler']['sfxPlayer']['play']('explosionSound'),this['playOnce']=!0x0),this['doneCreate']){
for(var _0x273ad0=0x0;
_0x273ad0<this['numparticles'];
_0x273ad0++)this['particles'][_0x273ad0]['update'](),ig['system']['context']['save'](),ig['system']['context']['beginPath'](),ig['system']['context']['arc'](this['particles'][_0x273ad0]['position']['getX'](),this['particles'][_0x273ad0]['position']['getY'](),0x3,0x0,0x2*Math['PI'],!0x1),ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fill'](),ig['system']['context']['restore']();
this['killTimer']['unpause']();
0x0<this['killTimer']['delta']()&&(ig['game']['totalKilled']['pop'](this),this['kill'](),'small'==this['typeAsteroids']&&(ig['game']['scoreTotal']+=0x64));

}else for(_0x273ad0=0x0;
_0x273ad0<this['numparticles'];
_0x273ad0++)this['particles']['push'](particle['create'](_0x1763a9+this['size']['x']/0x2,_0x39be23+this['size']['y']/0x2,0xa*Math['random']()+0x1,0x2*Math['random']()*Math['PI'])),_0x273ad0==this['numparticles']-0x1&&(this['doneCreate']=!0x0);

}
});

});
particle={
'velocity':null,'position':null,'create':function(_0x4f781a,_0x2edf29,_0xfcab9c,_0x7a359b){
var _0x5483b0=Object['create'](this);
_0x5483b0['velocity']=vector['create'](0x0,0x0);
_0x5483b0['velocity']['setLength'](_0xfcab9c);
_0x5483b0['velocity']['setAngle'](_0x7a359b);
_0x5483b0['position']=vector['create'](_0x4f781a,_0x2edf29);
return _0x5483b0;

},'update':function(){
this['position']['addTo'](this['velocity']);

}
};
vector={
'_x':0x0,'_y':0x0,'create':function(_0x269872,_0x10d4e7){
var _0x4a9290=Object['create'](this);
_0x4a9290['_y']=_0x10d4e7;
_0x4a9290['_x']=_0x269872;
return _0x4a9290;

},'getX':function(){
return this['_x'];

},'getY':function(){
return this['_y'];

},'setX':function(_0xaa3d95){
this['_x']=_0xaa3d95;

},'setY':function(_0x2cb25d){
this['_y']=_0x2cb25d;

},'getLength':function(){
return Math['sqrt'](this['_x']*this['_x']+this['_y']*this['_y']);

},'getAngle':function(){
return Math['atan2'](this['_y'],this['_x']);

},'setAngle':function(_0x219030){
length=this['getLength']();
this['_y']=Math['cos'](_0x219030)*length;
this['_x']=Math['sin'](_0x219030)*length;

},'setLength':function(_0x568c36){
angle=this['getAngle']();
this['_y']=Math['cos'](angle)*_0x568c36;
this['_x']=Math['sin'](angle)*_0x568c36;

},'add':function(_0x361c69){
return vect=this['create'](this['_x']+_0x361c69['_x'],this['_y']+_0x361c69['_y']);

},'subtract':function(_0x4dd062){
return vect=this['create'](this['_x']-_0x4dd062['_x'],this['_y']-_0x4dd062['_y']);

},'multiply':function(_0x5c1130){
return vector['create'](this['_x']*_0x5c1130,this['_y']*_0x5c1130);

},'divide':function(_0x5aef27){
return vector['create'](this['_x']/_0x5aef27,this['_y']/_0x5aef27);

},'scale':function(_0x3cb2c6){
this['_x']*=_0x3cb2c6;
this['_y']*=_0x3cb2c6;

},'addTo':function(_0x5c1439){
this['_x']+=_0x5c1439['_x'];
this['_y']+=_0x5c1439['_y'];

},'subtractFrom':function(_0x47c125){
this['_x']-=_0x47c125['_x'];
this['_y']-=_0x47c125['_y'];

}
};
ig['baked']=!0x0;
ig['module']('game.entities.ingame.saucer')['requires']('impact.entity','game.entities.primary')['defines'](function(){
EntitySaucer=EntityPrimary['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'zIndex':0xa,'size':{
'x':0x4c,'y':0x32
},'offset':{
'x':0x0,'y':0x0
},'maxVel':{
'x':0x1e,'y':0x32
},'friction':{
'x':0xc8,'y':0x0
},'flip':!0x1,'rotation':0x0,'name':'saucer','typeSaucer':null,'typeObject':'enemy','health':0xa,'oneSpawn':!0x1,'scalling':{
'x':0x1,'y':0x1
},'gravityFactor':0x1,'speed':{
'x':0x1,'y':0x1
},'moveAngle':0.5,'angle':0x0,'enemyKilled':!0x1,'playOnce':!0x1,'init':function(_0x8fcd6e,_0x406e49,_0x44da7d){
this['parent'](_0x8fcd6e,_0x406e49,_0x44da7d);
0x0==this['typeSaucer']?(this['health']=0xa,this['scalling']['x']=0x1,this['scalling']['y']=0x1,this['size']['x']*=this['scalling']['x'],this['size']['y']*=this['scalling']['y'],this['speed']['x']=0.5,this['speed']['y']=0.5,this['offset']['x']=0x0,this['offset']['y']=0x0):0x1==this['typeSaucer']&&(this['health']=0xa,this['scalling']['x']=0.7,this['scalling']['y']=0.7,this['size']['x']*=this['scalling']['x'],this['size']['y']*=this['scalling']['y'],this['speed']['x']=1.5,this['speed']['y']=1.5,this['offset']['x']=-0xa,this['offset']['y']=-0xa);
this['randomAll']();
this['bulletSpawnTimer']=new ig['Timer'](1.5);
this['killTimer']=new ig['Timer'](0.5);
this['killTimer']['pause']();
this['particles']=[];
this['numparticles']=0x1e;

},'update':function(){
this['parent']();
this['anchorType']='none';
ig['game']['pausing']||(this['killingOutofBounds'](),this['flip']=this['pos']['x']>ig['responsive']['width']/0x2?!0x0:!0x1,0x0<this['bulletSpawnTimer']['delta']()&&'player'==ig['game']['player']['name']&&!0x1==ig['game']['player']['playerKilled']&&(this['bulletEnemy']=ig['game']['spawnEntity'](EntityBulletEnemy,this['pos']['x']+this['size']['x']/2.1,this['pos']['y']+this['size']['y']/2.1,{
'mother':this,'angle':this['angle'],'zIndex':this['zIndex']-0x1,'flip':this['flip']
}),this['bulletSpawnTimer']['reset']()),!0x1==this['enemyKilled']&&(this['pos']['x']+=this['speed']['x'],this['pos']['y']+=this['speed']['y'],this['vel']['x']=this['maxVel']['x'],this['vel']['y']=this['maxVel']['y']),0x0>=this['health']&&(this['enemyKilled']=!0x0,!0x1==this['playOnce']&&0x0==ig['game']['totalKilled']['length']&&(ig['game']['totalKilled']['push'](this),ig['soundHandler']['sfxPlayer']['play']('explosionSound'),this['playOnce']=!0x0)));

},'randomAll':function(){
var _0x41dee8=this['randomInteger'](-0xa,0x14);
this['pos']['x']=ig['responsive']['width']/_0x41dee8;
_0x41dee8=this['randomInteger'](0xa,0x14);
this['pos']['y']=ig['responsive']['height']/_0x41dee8;
this['speeding']=Math['floor'](0x2*Math['random']());
switch(this['speeding']){
case 0x0:this['speed']['y']*=-0x1;
this['speed']['x']*=-0x1;
break;
case 0x1:this['speed']['y']=this['speed']['y'];
this['speed']['x']=this['speed']['x'];
break;
case 0x2:this['speed']['y']*=-0x1;
this['speed']['x']=this['speed']['x'];
break;
case 0x3:this['speed']['y']=this['speed']['y'],this['speed']['x']*=-0x1;

}this['ranAngle']=Math['floor'](0x2*Math['random']());
switch(this['ranAngle']){
case 0x0:this['moveAngle']=-0.5;
break;
case 0x1:this['moveAngle']=0.5;

}
},'killingOutofBounds':function(){
this['pos']['y']<0x0-this['size']['y']?this['pos']['y']+=ig['responsive']['height']+this['size']['y']:this['pos']['y']>ig['responsive']['height']&&(this['pos']['y']=0x0-this['size']['y']);
this['pos']['x']<0x0-this['size']['x']?this['pos']['x']+=ig['responsive']['width']+this['size']['x']:this['pos']['x']>ig['responsive']['width']&&(this['pos']['x']=0x0-this['size']['x']);

},'check':function(_0x1f5315){
'player'==_0x1f5315['name']&&!0x1==this['enemyKilled']&&_0x1f5315['receiveDamage'](_0x1f5315['health'],this);

},'draw':function(){
this['parent']();
var _0x145696=this['pos']['x']+this['offset']['x'],_0x51dba1=this['pos']['y']+this['offset']['y'];
ig['system']['context']['save']();
ig['system']['context']['lineWidth']=0x4;
ig['system']['context']['strokeStyle']='#ffffff';
ig['system']['context']['translate'](_0x145696+0.5*this['size']['x'],_0x51dba1+0.5*this['size']['y']);
ig['system']['context']['rotate'](this['angle']);
ig['system']['context']['scale'](this['scalling']['x'],this['scalling']['y']);
ig['system']['context']['translate'](-(_0x145696+0.5*this['size']['x']),-(_0x51dba1+0.5*this['size']['y']));
!0x1==this['enemyKilled']&&(ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x145696+0x0,_0x51dba1+0x1f),ig['system']['context']['lineTo'](_0x145696+0x12,_0x51dba1+0x10),ig['system']['context']['lineTo'](_0x145696+0x1c,_0x51dba1+0x4),ig['system']['context']['lineTo'](_0x145696+0x30,_0x51dba1+0x4),ig['system']['context']['lineTo'](_0x145696+0x39,_0x51dba1+0x10),ig['system']['context']['lineTo'](_0x145696+0x4b,_0x51dba1+0x1f),ig['system']['context']['lineTo'](_0x145696+0x36,_0x51dba1+0x32),ig['system']['context']['lineTo'](_0x145696+0x16,_0x51dba1+0x32),ig['system']['context']['lineTo'](_0x145696+0x0,_0x51dba1+0x1f),ig['system']['context']['fillStyle']=ig['game']['bgColor'],ig['system']['context']['fill'](),ig['system']['context']['stroke'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x145696+0x0,_0x51dba1+0x1f),ig['system']['context']['lineTo'](_0x145696+0x4b,_0x51dba1+0x1f),ig['system']['context']['stroke'](),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x145696+0x12,_0x51dba1+0x10),ig['system']['context']['lineTo'](_0x145696+0x39,_0x51dba1+0x10),ig['system']['context']['stroke'](),ig['system']['context']['closePath']());
ig['system']['context']['restore']();
if(!0x0==this['enemyKilled'])if(this['doneCreate']){
for(var _0x19f38c=0x0;
_0x19f38c<this['numparticles'];
_0x19f38c++)this['particles'][_0x19f38c]['update'](),ig['system']['context']['save'](),ig['system']['context']['beginPath'](),ig['system']['context']['arc'](this['particles'][_0x19f38c]['position']['getX'](),this['particles'][_0x19f38c]['position']['getY'](),0x5,0x0,0x2*Math['PI'],!0x1),ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fill'](),ig['system']['context']['restore']();
this['killTimer']['unpause']();
0x0<this['killTimer']['delta']()&&(ig['game']['scoreTotal']=0x0==this['typeSaucer']?ig['game']['scoreTotal']+0xc8:ig['game']['scoreTotal']+0x3e8,ig['game']['totalKilled']['pop'](this),this['kill']());

}else for(_0x19f38c=0x0;
_0x19f38c<this['numparticles'];
_0x19f38c++)this['particles']['push'](particle['create'](_0x145696+this['size']['x']/0x2,_0x51dba1+this['size']['y']/0x2,0xa*Math['random']()+0x1,0x2*Math['random']()*Math['PI'])),_0x19f38c==this['numparticles']-0x1&&(this['doneCreate']=!0x0);

}
});
EntityBulletEnemy=EntityPrimary['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'zIndex':0x9,'size':{
'x':0xa,'y':0xa
},'offset':{
'x':0x0,'y':0x0
},'maxVel':{
'x':0x2bc,'y':0x3e8
},'friction':{
'x':0x0,'y':0xc8
},'flip':!0x1,'name':'bulletEnemy','init':function(_0x1125c6,_0x2d06f5,_0x42d88b){
this['parent'](_0x1125c6,_0x2d06f5,_0x42d88b);
0x1!=this['mother']['typeSaucer']?(this['bulletTimer']=new ig['Timer'](0.5),this['vel']['x']=this['mother']['flip']?this['accel']['x']=-this['maxVel']['x']:this['accel']['x']=this['maxVel']['x']):(this['bulletTimer']=new ig['Timer'](0x1),this['tweenPos'](ig['game']['player']['pos']['x']-0x12c,ig['game']['player']['pos']['y']-0x12c));

},'update':function(){
this['parent']();
this['anchorType']='none';
0x0<this['bulletTimer']['delta']()&&this['kill']();
this['killingOutofBounds']();

},'tweenPos':function(_0x5b1946,_0x19e118){
this['tween']({
'pos':{
'x':_0x5b1946+0x19,'y':_0x19e118+0x21
}
},0x14,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'loop':0x0,'delay':0x0,'onComplete':function(){
this['oneTween']=!0x0;

}['bind'](this)
})['start']();

},'check':function(_0x1ed3b9){
'player'==_0x1ed3b9['name']&&_0x1ed3b9['receiveDamage'](0xa,this);
this['kill']();

},'killingOutofBounds':function(){
this['pos']['y']<0x0-this['size']['y']?this['kill']():this['pos']['y']>ig['responsive']['height']&&this['kill']();
this['pos']['x']<0x0-this['size']['x']?this['kill']():this['pos']['x']>ig['responsive']['width']&&this['kill']();
this['mother']['_killed']&&this['kill']();

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['lineWidth']=0xa;
ig['system']['context']['strokeStyle']='#ffffff';
ig['system']['context']['translate'](this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);
ig['system']['context']['rotate'](this['angle']);
ig['system']['context']['translate'](-(this['pos']['x']+0.5*this['size']['x']),-(this['pos']['y']+0.5*this['size']['y']));
ig['system']['context']['beginPath']();
ig['system']['context']['moveTo'](this['pos']['x']+0x4,this['pos']['y']+0x8);
ig['system']['context']['lineTo'](this['pos']['x']+0x4,this['pos']['y']+0x0);
ig['system']['context']['closePath']();
ig['system']['context']['stroke']();
ig['system']['context']['restore']();

}
});

});
particle={
'velocity':null,'position':null,'create':function(_0x235ffa,_0x56b1a5,_0x2ee904,_0x2f4622){
var _0x3496c3=Object['create'](this);
_0x3496c3['velocity']=vector['create'](0x0,0x0);
_0x3496c3['velocity']['setLength'](_0x2ee904);
_0x3496c3['velocity']['setAngle'](_0x2f4622);
_0x3496c3['position']=vector['create'](_0x235ffa,_0x56b1a5);
return _0x3496c3;

},'update':function(){
this['position']['addTo'](this['velocity']);

}
};
vector={
'_x':0x0,'_y':0x0,'create':function(_0x50208e,_0x373459){
var _0x31f847=Object['create'](this);
_0x31f847['_y']=_0x373459;
_0x31f847['_x']=_0x50208e;
return _0x31f847;

},'getX':function(){
return this['_x'];

},'getY':function(){
return this['_y'];

},'setX':function(_0x5ea760){
this['_x']=_0x5ea760;

},'setY':function(_0x3d4d04){
this['_y']=_0x3d4d04;

},'getLength':function(){
return Math['sqrt'](this['_x']*this['_x']+this['_y']*this['_y']);

},'getAngle':function(){
return Math['atan2'](this['_y'],this['_x']);

},'setAngle':function(_0x1ceb83){
length=this['getLength']();
this['_y']=Math['cos'](_0x1ceb83)*length;
this['_x']=Math['sin'](_0x1ceb83)*length;

},'setLength':function(_0x268756){
angle=this['getAngle']();
this['_y']=Math['cos'](angle)*_0x268756;
this['_x']=Math['sin'](angle)*_0x268756;

},'add':function(_0x47f7d9){
return vect=this['create'](this['_x']+_0x47f7d9['_x'],this['_y']+_0x47f7d9['_y']);

},'subtract':function(_0x1d444e){
return vect=this['create'](this['_x']-_0x1d444e['_x'],this['_y']-_0x1d444e['_y']);

},'multiply':function(_0x566506){
return vector['create'](this['_x']*_0x566506,this['_y']*_0x566506);

},'divide':function(_0x53605e){
return vector['create'](this['_x']/_0x53605e,this['_y']/_0x53605e);

},'scale':function(_0x2cab41){
this['_x']*=_0x2cab41;
this['_y']*=_0x2cab41;

},'addTo':function(_0x539a11){
this['_x']+=_0x539a11['_x'];
this['_y']+=_0x539a11['_y'];

},'subtractFrom':function(_0x141ff4){
this['_x']-=_0x141ff4['_x'];
this['_y']-=_0x141ff4['_y'];

}
};
ig['baked']=!0x0;
ig['module']('game.entities.ingame.joystick')['requires']('impact.entity','plugins.io.multitouch')['defines'](function(){
EntityJoystick=ig['Entity']['extend']({
'size':{
'x':0x124,'y':0x10a
},'offset':{
'x':-0x50,'y':0x0
},'scale':{
'x':0x1,'y':0x1
},'gravityFactor':0x0,'multitouch':null,'value':[],'zIndex':0x1770,'animSheet':new ig['AnimationSheet']('media/graphics/game/joystickpad-big.png',0x92,0x85),'clicktest':!0x1,'state':!0x1,'init':function(_0x5b2279,_0xbcf759,_0x55f237){
this['addAnim']('idle',0.09,[0x0],!0x0);
this['addAnim']('left',0.09,[0x1],!0x0);
this['addAnim']('right',0.09,[0x2],!0x0);
this['parent'](_0x5b2279,_0xbcf759,_0x55f237);
try{
ig['multitouchInput']=new ig['MultitouchInput']();

}catch(_0x2df2a9){
console['log'](_0x2df2a9);

}this['multitouch']=new Multitouch();
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['anchorType']='bottom-left';
this['anchoredPositionX']=0x0;
0x463>ig['responsive']['width']?(this['scale']['x']=0x1,this['scale']['y']=0x1,this['anchoredPositionY']=-0xc8,py=ig['responsive']['height']-0x10a):(this['scale']['x']=0x2,this['scale']['y']=0x2,this['anchoredPositionY']=-0x12c,py=ig['responsive']['height']-0x12c);
px=this['pos']['x'];
ex=px+this['size']['x'];
ey=py+this['size']['y'];
if(!ig['game']['player']['playerKilled'])if(this['value']=null!=this['getTouchesPos']()?this['getTouchesPos']():null,null!=this['value'])for(var _0x12be6a=0x0;
_0x12be6a<this['value']['length'];
_0x12be6a++)this['value'][_0x12be6a]['x']>px-0x64&&this['value'][_0x12be6a]['x']<ex?this['value'][_0x12be6a]['x']>px-0x64&&this['value'][_0x12be6a]['x']<ex-this['size']['x']/0x2+0x14&&this['value'][_0x12be6a]['y']>py-0x32&&this['value'][_0x12be6a]['y']<ey?!0x0==ig['game']['player']['canMove']&&(ig['game']['player']['moveAngle']=-0x2,ig['game']['player']['newAngle'](),ig['game']['player']['firstMove']=!0x0,this['currentAnim']=this['anims']['left']):this['value'][_0x12be6a]['x']>px+this['size']['x']/0x2+0x14&&this['value'][_0x12be6a]['x']<ex&&this['value'][_0x12be6a]['y']>py-0x32&&this['value'][_0x12be6a]['y']<ey+0x32?!0x0==ig['game']['player']['canMove']&&(ig['game']['player']['moveAngle']=0x2,ig['game']['player']['newAngle'](),ig['game']['player']['firstMove']=!0x0,this['currentAnim']=this['anims']['right']):this['currentAnim']=this['anims']['idle']:0x2>this['value']['length']&&(this['currentAnim']=this['anims']['idle']);
else this['currentAnim']=this['anims']['idle'];
this['parent']();
this['setScale'](this['scale']['x'],this['scale']['y']);

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'draw':function(){
this['parent']();
ig['system']['context']['font']='10pt\x20bit-wonder';
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['textAlign']='left\x20';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.joystick-right')['requires']('impact.entity','plugins.io.multitouch')['defines'](function(){
EntityJoystickRight=ig['Entity']['extend']({
'size':{
'x':0x15a,'y':0x121
},'offset':{
'x':0x0,'y':0x0
},'scale':{
'x':0x1,'y':0x1
},'gravityFactor':0x0,'zIndex':0x1770,'animSheet':new ig['AnimationSheet']('media/graphics/game/joystickpad-right-big.png',0x15a,0x121),'state':!0x1,'name':'joystick2','anchorType':'bottom-right','init':function(_0x21e134,_0x2dc464,_0x14e50b){
this['addAnim']('idle',0.09,[0x0],!0x0);
this['parent'](_0x21e134,_0x2dc464,_0x14e50b);
this['multitouch']=new Multitouch();
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['anchorType']='bottom-right';
if(0x463>ig['responsive']['width']){
this['scale']['x']=0x1;
this['scale']['y']=0x1;
this['anchoredPositionX']=-0x15e;
this['anchoredPositionY']=-0x12c;
var _0x5dd67b=ig['responsive']['width']-0x15e,_0xf206b3=ig['responsive']['height']-0x12c;

}else this['scale']['x']=1.5,this['scale']['y']=1.5,this['anchoredPositionX']=-0x208,this['anchoredPositionY']=-0x1c2,_0x5dd67b=ig['responsive']['width']-0x208,_0xf206b3=ig['responsive']['height']-0x1c2;
var _0x942063=_0x5dd67b+this['size']['x'],_0x2a3027=_0xf206b3+this['size']['y'];
if(!ig['game']['player']['playerKilled'])if(this['value2']=null!=this['getTouchesPos']()?this['getTouchesPos']():null,null!=this['value2'])for(var _0x34eeb6=0x0;
_0x34eeb6<this['value2']['length'];
_0x34eeb6++){
if(this['value2'][_0x34eeb6]['x']>_0x5dd67b&&this['value2'][_0x34eeb6]['x']<_0x942063&&this['value2'][_0x34eeb6]['y']>_0xf206b3&&this['value2'][_0x34eeb6]['y']<_0x2a3027)if(this['value2'][_0x34eeb6]['x']>_0x942063-0x5f*this['scale']['x']&&this['value2'][_0x34eeb6]['x']<_0x942063&&this['value2'][_0x34eeb6]['y']>_0xf206b3&&this['value2'][_0x34eeb6]['y']<_0xf206b3+0x5f*this['scale']['y'])ig['multitouchInput']['touchdown']['bind'](ig['game']['player']['randomSpawn']()),ig['multitouchInput']['touchup']['bind'](ig['game']['player']['afterRandomSpawn']());
else{
if(this['value2'][_0x34eeb6]['x']>_0x5dd67b&&this['value2'][_0x34eeb6]['x']<_0x5dd67b+0x96*this['scale']['x']&&this['value2'][_0x34eeb6]['y']>_0x2a3027-0x96*this['scale']['y']&&this['value2'][_0x34eeb6]['y']<_0x2a3027){
ig['game']['player']['speed']=0x5;
ig['game']['player']['newPos']();
ig['game']['player']['firstMove']=!0x0;
return;

}if(this['value2'][_0x34eeb6]['x']>_0x942063-0x96*this['scale']['x']&&this['value2'][_0x34eeb6]['x']<_0x942063&&this['value2'][_0x34eeb6]['y']>_0x2a3027-0x96*this['scale']['y']&&this['value2'][_0x34eeb6]['y']<_0x2a3027){
0x0<ig['game']['player']['bulletSpawnTimer']['delta']()&&(ig['game']['player']['spawnBullet'](),ig['game']['player']['bulletSpawnTimer']['reset']());
ig['game']['player']['firstMove']=!0x0;
return;

}
}
}else this['firstTouch']&&(this['firstTouch']=!0x1);
this['parent']();
this['setScale'](this['scale']['x'],this['scale']['y']);

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'draw':function(){
this['parent']();
ig['system']['context']['font']='10pt\x20bit-wonder';
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['textAlign']='left\x20';

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controller.uicontrol')['requires']('impact.entity','game.entities.primary')['defines'](function(){
EntityUiControl=EntityPrimary['extend']({
'zIndex':0x2,'size':{
'x':0x64,'y':0x5a
},'offset':{
'x':0x0,'y':0x0
},'scalling':{
'x':0.6,'y':0.6
},'name':'uicontrol','oneSpawn':!0x1,'init':function(_0x129d9a,_0x38a19f,_0xe60df4){
this['parent'](_0x129d9a,_0x38a19f,_0xe60df4);

},'update':function(){
this['parent']();
this['anchoredPositionX']=this['pos']['x'];
this['anchoredPositionY']=this['pos']['y'];

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['font']='bold\x2052pt\x20montserrat';
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](ig['game']['scoreTotal'],this['pos']['x']+ig['responsive']['width']/0x2,this['pos']['y']+0x46);
ig['system']['context']['restore']();
var _0x494de3=0x0,_0x5409fb=this['pos']['x']+this['offset']['x']-0x14,_0x431938=this['pos']['y']+this['offset']['y']+0xa;
for(i=0x0;
i<ig['game']['gameControl']['life'];
i++)n=0x14+_0x494de3,ig['system']['context']['save'](),ig['system']['context']['lineWidth']=0x4,ig['system']['context']['strokeStyle']='#ffffff',ig['system']['context']['translate'](_0x5409fb+0.5*this['size']['x'],_0x431938+0.5*this['size']['y']),ig['system']['context']['rotate'](this['angle']),ig['system']['context']['scale'](this['scalling']['x'],this['scalling']['y']),ig['system']['context']['translate'](-(_0x5409fb+0.5*this['size']['x']),-(_0x431938+0.5*this['size']['y'])),ig['system']['context']['beginPath'](),ig['system']['context']['moveTo'](_0x5409fb+0x19+n,_0x431938+0x0),ig['system']['context']['lineTo'](_0x5409fb+0x0+n,_0x431938+0x3c),ig['system']['context']['lineTo'](_0x5409fb+0x32+n,_0x431938+0x3c),ig['system']['context']['lineTo'](_0x5409fb+0x19+n,_0x431938+0x0),ig['system']['context']['closePath'](),ig['system']['context']['fillStyle']=ig['game']['bgColor'],ig['system']['context']['fill'](),ig['system']['context']['stroke'](),ig['system']['context']['restore'](),_0x494de3+=0x46;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x96,'y':0x20
},'currentPlace':'','name':'button-replay','popUp':null,'init':function(_0x2c641a,_0x537041,_0x1c776e){
this['parent'](_0x2c641a,_0x537041,_0x1c776e);

},'draw':function(){
this['parent']();
this['fnDrawText'](_STRINGS['Game']['Restart'],this['pos']['x'],this['pos']['y']+0x1e,'#ffffff','30pt\x20montserrat','left');

},'clicked':function(){
this['parent']();
this['onTrigger']();

},'clicking':function(){

},'released':function(){

},'onTrigger':function(){
ig['game']['director']['reloadLevel']();
console['log']('here');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x7d,'y':0x20
},'currentPlace':'','name':'button-home','popUp':null,'init':function(_0x1cc463,_0x583fc5,_0x49956a){
this['parent'](_0x1cc463,_0x583fc5,_0x49956a);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
this['fnDrawText'](_STRINGS['Game']['Home'],this['pos']['x'],this['pos']['y']+0x1e,'#ffffff','30pt\x20montserrat','left');

},'clicked':function(){
this['parent']();
this['onTrigger']();

},'clicking':function(){

},'released':function(){

},'onTrigger':function(){
ig['game']['director']['loadLevel'](0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-close')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonClose=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x6e,'y':0x20
},'currentPlace':'','name':'button-close','popUp':null,'init':function(_0x338295,_0xaa24b1,_0x55a5bb){
this['parent'](_0x338295,_0xaa24b1,_0x55a5bb);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
this['fnDrawText'](_STRINGS['Game']['Close'],this['pos']['x'],this['pos']['y']+0x1e,'#ffffff','30pt\x20montserrat','left',0x1,0x1,this['popUp']['alpha']);

},'clicked':function(){
this['parent']();
this['onTrigger']();

},'clicking':function(){

},'released':function(){

},'onTrigger':function(){
this['oneSpawn']||(ig['game']['pausing']=!0x1,this['popUp']['kill'](),this['kill'](),this['oneSpawn']=!0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controller.popup-controller')['requires']('game.entities.primary','game.entities.buttons.button-replay','game.entities.buttons.button-home','game.entities.buttons.button-close')['defines'](function(){
EntityPopupEnd=EntityPrimary['extend']({
'size':{
'x':0x3c0,'y':0x21c
},'name':'popupend','show':!0x1,'alpha':0x0,'init':function(_0x13ab72,_0x37714e,_0x4245c5){
this['parent'](_0x13ab72,_0x37714e,_0x4245c5);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['GameEnd'];
ig['game']['clickBtn']=!0x1;
ig['global']['wm']||(this['btnReplay']=ig['game']['spawnEntity'](EntityButtonReplay,this['pos']['x']+ig['responsive']['width']/0x2-0x4b,-0x3e8,{
'main':this,'popUp':this,'zIndex':this['zIndex']+0x2
}),this['btnHome']=ig['game']['spawnEntity'](EntityButtonHome,this['pos']['x']+ig['responsive']['width']/0x2-0x4b,-0x3e8,{
'main':this,'popUp':this,'zIndex':this['zIndex']+0x2
}));
this['showing']();
ig['game']['sortEntitiesDeferred']();

},'ready':function(){

},'update':function(){
this['parent']();
this['btnReplay']['pos']['x']=this['pos']['x']+ig['responsive']['width']/0x2-0x4b;
this['btnReplay']['pos']['y']=this['pos']['y']+ig['responsive']['height']/0x2+0x1e;
this['btnHome']['pos']['x']=this['pos']['x']+ig['responsive']['width']/0x2-0x3e;
this['btnHome']['pos']['y']=this['pos']['y']+ig['responsive']['height']/0x2+0x64;

},'draw':function(){
this['parent']();
this['fnDrawStrokeText'](_STRINGS['Game']['GameOver'],this['pos']['x']+ig['responsive']['width']/0x2,this['pos']['y']+ig['responsive']['height']/0x2-0x64,'#ffffff',0x5,'50pt\x20montserrat');
this['fnDrawText'](_STRINGS['Game']['GameOver'],this['pos']['x']+ig['responsive']['width']/0x2,this['pos']['y']+ig['responsive']['height']/0x2-0x64,'#ffffff','50pt\x20montserrat');

},'showing':function(){
this['tween']({
'pos':{
'y':0x0
},'alpha':0.7
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'loop':0x0,'onComplete':function(){
this['alpha']=0.7;
ig['game']['clickBtn']=!0x0;

}['bind'](this)
})['start']();
this['show']=!0x0;

},'hiding':function(){
this['tween']({
'pos':{
'y':-0x3e8
},'alpha':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'loop':0x0,'onComplete':function(){
this['alpha']=0x0;
this['kill']();
ig['game']['clickBtn']=!0x1;

}['bind'](this)
})['start']();
this['show']=!0x1;

}
});
EntityPopupTutorial=EntityPrimary['extend']({
'size':{
'x':0x3c0,'y':0x21c
},'name':'popuptutorial','show':!0x1,'alpha':0x1,'init':function(_0x1ce2b2,_0x4198f9,_0x50c790){
this['parent'](_0x1ce2b2,_0x4198f9,_0x50c790);
ig['game']['popTutorial']=this;
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['Tutorial'];
ig['game']['clickBtn']=!0x1;
ig['global']['wm']||(this['btnClose']=ig['game']['spawnEntity'](EntityButtonClose,this['pos']['x']+ig['responsive']['width']/0x2-0x4b,-0x3e8,{
'main':this,'popUp':this,'zIndex':this['zIndex']+0x2
}));
this['showing']();
ig['game']['sortEntitiesDeferred']();

},'ready':function(){

},'update':function(){
this['parent']();
this['btnClose']['pos']['x']=this['pos']['x']+ig['responsive']['width']/0x2-0x32;
this['btnClose']['pos']['y']=this['pos']['y']+ig['responsive']['height']/0x2+0xb4;

},'drawDesktopControl':function(){
var _0x5f0764=0x0;
if(!ig['ua']['mobile'])for(i=0x0;
0x5>i;
i++)this['fnDrawText'](_STRINGS['Tutorial']['DesktopControl'][i],this['pos']['x']+ig['responsive']['width']/0x2-0xfa,this['pos']['y']+ig['responsive']['height']/3.5+_0x5f0764,'#ffffff','bold\x2024pt\x20montserrat','left',0x1,0x1,this['alpha']),this['fnDrawText'](':',this['pos']['x']+ig['responsive']['width']/0x2+0x14,this['pos']['y']+ig['responsive']['height']/3.5+_0x5f0764,'#ffffff','bold\x2024pt\x20montserrat','left'),this['fnDrawText'](_STRINGS['Tutorial']['Control'][i],this['pos']['x']+ig['responsive']['width']/0x2+0x32,this['pos']['y']+ig['responsive']['height']/3.5+_0x5f0764,'#ffffff','bold\x2024pt\x20montserrat','left'),_0x5f0764+=0x41;

},'draw':function(){
this['parent']();
this['fnDrawRectangle']('black',ig['responsive']['width'],ig['responsive']['height'],this['pos']['x'],this['pos']['y'],this['alpha']);
this['fnDrawStrokeText'](_STRINGS['Tutorial']['Tutorial'],this['pos']['x']+ig['responsive']['width']/0x2,this['pos']['y']+ig['responsive']['height']/0x4-0x64,'#ffffff',0x5,'60pt\x20montserrat','center',this['alpha']);
this['fnDrawText'](_STRINGS['Tutorial']['Tutorial'],this['pos']['x']+ig['responsive']['width']/0x2,this['pos']['y']+ig['responsive']['height']/0x4-0x64,'#ffffff','bold\x2060pt\x20montserrat','center',0x1,0x1,this['alpha']);
ig['ua']['mobile']||this['drawDesktopControl']();

},'showing':function(){
ig['game']['pausing']=!0x0;
this['tween']({
'pos':{
'y':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'loop':0x0,'onComplete':function(){
ig['game']['clickBtn']=!0x0;

}['bind'](this)
})['start']();
this['show']=!0x0;

},'hiding':function(){
this['tween']({
'pos':{
'y':0x0
},'alpha':0x0
},0.5,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'loop':0x0,'onComplete':function(){
ig['game']['pausing']=!0x1;
this['btnClose']['kill']();
this['kill']();
ig['game']['clickBtn']=!0x1;

}['bind'](this)
})['start']();
this['show']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controller.game-controller')['requires']('impact.entity','game.entities.primary','game.entities.ingame.triangle','game.entities.ingame.asteroids','game.entities.ingame.saucer','game.entities.ingame.joystick','game.entities.ingame.joystick-right','game.entities.controller.uicontrol','game.entities.controller.popup-controller')['defines'](function(){
EntityGameController=EntityPrimary['extend']({
'zIndex':0x1,'size':new Vector2(0x14,0x14),'life':0x5,'init':function(_0x28454e,_0x2e7d03,_0x4edd8d){
this['parent'](_0x28454e,_0x2e7d03,_0x4edd8d);
ig['game']['gameControl']=this;
ig['game']['scoreTotal']=0x0;
ig['game']['totalKilled']=[];
this['hideTimer']=new ig['Timer'](0x1);
this['reviveTimer']=new ig['Timer'](0x1);
this['spawnSaucerTimer']=new ig['Timer'](0xa);
ig['global']['wm']||(this['triangle']=ig['game']['spawnEntity'](EntityTriangle,ig['responsive']['width']/0x2-0x19,ig['responsive']['height']/0x2-0x1e),this['asteroids']=ig['game']['spawnEntity'](EntityAsteroids,ig['responsive']['width']/0x2-0x32,this['triangle']['size']['y']-0x64,{
'typeAsteroids':'large','line':Math['floor'](0x4*Math['random']()),'lineX':Math['floor'](0x4*Math['random']())
}),this['ui']=ig['game']['spawnEntity'](EntityUiControl,0x0,0x0,{
'zIndex':this['zIndex']+0x2
}),ig['ua']['mobile']||(this['popTutorial']=ig['game']['spawnEntity'](EntityPopupTutorial,0x0,0x0,{
'zIndex':this['zIndex']+0x14,'size':{
'x':ig['responsive']['width'],'y':ig['responsive']['height']
}
})),ig['ua']['mobile']&&(ig['game']['joystick']=ig['game']['spawnEntity'](EntityJoystick,0x0,-0x12c),ig['game']['joystickRight']=ig['game']['spawnEntity'](EntityJoystickRight,-0x12c,-0x15e)));
this['reviveTimer']['pause']();
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
ig['game']['pausing']||(this['spawningEnemies'](),!this['triangle']&&0x0<this['life']&&0x0<this['reviveTimer']['delta']()&&(this['triangle']=ig['game']['spawnEntity'](EntityTriangle,ig['responsive']['width']/0x2-0x19,ig['responsive']['height']/0x2-0x1e),this['reviveTimer']['reset'](),this['reviveTimer']['pause']()),0x0>=this['life']&&!this['popEnd']&&(this['popEnd']=ig['game']['spawnEntity'](EntityPopupEnd,0x0,ig['responsive']['height']/0x2-0x1e,{
'zIndex':this['zIndex']+0x14,'size':{
'x':ig['responsive']['width'],'y':ig['responsive']['height']
}
})),ig['game']['sortEntitiesDeferred']());

},'generateLine':function(_0x42439c){
_0x42439c=Math['floor'](Math['random']()*_0x42439c);
return _0x42439c==this['asteroids']['line']?this['generateLine']():_0x42439c;

},'spawningEnemies':function(){
0x5>ig['game']['getEntitiesByType'](EntityAsteroids)['length']&&(distance=0x2*this['asteroids']['size']['y'],asteroidsX=this['asteroids']['pos']['x']+distance,asteroidsY=this['asteroids']['pos']['y']+distance,asteroidsType=Math['floor'](0x3*Math['random']()),asteroidsLine=this['generateLine'](0x4),asteroidsLineX=this['generateLine'](0x4),this['asteroids']=ig['game']['spawnEntity'](EntityAsteroids,asteroidsX,asteroidsY,{
'typeAsteroids':'large','line':asteroidsLine,'lineX':asteroidsLineX
}));
0x1>ig['game']['getEntitiesByType'](EntitySaucer)['length']&&0x0<this['spawnSaucerTimer']['delta']()&&(this['saucer']=ig['game']['spawnEntity'](EntitySaucer,ig['responsive']['width']/0x2-0x32,ig['responsive']['height']/0x2-0x32,{
'typeSaucer':Math['floor'](0x2*Math['random']())
}),this['spawnSaucerTimer']['reset']());
ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['fillStyle']=ig['game']['bgColor'];
ig['system']['context']['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
ig['system']['context']['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.fade-screen')['requires']('impact.entity','plugins.director')['defines'](function(){
EntityFadeScreen=ig['Entity']['extend']({
'size':{
'x':0x0,'y':0x0
},'zIndex':0x4b0,'name':'fade','init':function(_0x1961fc,_0x17ee35,_0x47cbfc){
this['parent'](_0x1961fc,_0x17ee35,_0x47cbfc);
this['alpha']=0x0;
ig['game']['fading']=this;

},'update':function(){
this['parent']();
this['fade']&&(this['alpha']+=0.05,0x1<=this['alpha']&&(this['fade']=!0x1,this['alpha']=0x0,ig['game']['animPlay']=!0x1,ig['game']['director']['loadLevel'](this['levelLoad'])));

},'callFade':function(_0x5d8977){
this['levelLoad']=_0x5d8977;
this['alpha']=0.01;
this['fade']=!0x0;
ig['game']['animPlay']=!0x0;

},'draw':function(){
this['parent']();
ig['system']['clear']('rgba(0,\x200,\x200,\x20'+this['alpha']+')');

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controller.game-controller','game.entities.pointer','game.entities.fade-screen')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x32,'y':0x32
},{
'type':'EntityFadeScreen','x':0x0,'y':0x0
}],'layer':[{
'name':'base','width':0x1e,'height':0x28,'linkWithCollision':!0x1,'visible':!0x0,'tilesetName':'','repeat':!0x1,'preRender':!0x1,'distance':'1','tilesize':0x10,'foreground':!0x1,'data':[[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0]]
}]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x127,'y':0x2d
},'currentPlace':'','name':'button-play','popUp':null,'init':function(_0x450c95,_0x31e849,_0x573c39){
this['parent'](_0x450c95,_0x31e849,_0x573c39);

},'update':function(){
this['parent']();
this['pos']['x']=ig['responsive']['width']/0x2-this['size']['x']/0x2;
this['pos']['y']=ig['responsive']['height']/1.5-0x32;

},'draw':function(){
this['parent']();
this['fnDrawText'](_STRINGS['Game']['Play'],this['pos']['x'],this['pos']['y']+0x28,'#ffffff','40pt\x20montserrat','left');

},'clicked':function(){
this['parent']();
this['onTrigger']();

},'clicking':function(){

},'released':function(){

},'onTrigger':function(){
ig['game']['director']['loadLevel'](0x2);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controller.menu-controller')['requires']('impact.entity','game.entities.primary','game.entities.ingame.triangle','game.entities.ingame.asteroids','game.entities.buttons.button-play','game.entities.buttons.button-more-games')['defines'](function(){
EntityMenuController=EntityPrimary['extend']({
'zIndex':0x1,'size':new Vector2(0x14,0x14),'init':function(_0x1f88f8,_0x351793,_0xd8c39){
this['parent'](_0x1f88f8,_0x351793,_0xd8c39);
ig['game']['menuControl']=this;
ig['global']['wm']||(this['asteroids']=ig['game']['spawnEntity'](EntityAsteroids,ig['responsive']['width']/0x2-0x32,ig['responsive']['height']/0x2-0x32,{
'zIndex':this['zIndex']+0x1,'typeAsteroids':'large','line':Math['floor'](0x4*Math['random']())
}),this['btnPlay']=ig['game']['spawnEntity'](EntityButtonPlay,ig['responsive']['width']/0x2-0x6b,ig['responsive']['height']/1.5-0x32,{
'zIndex':this['zIndex']+0x2
}),_SETTINGS['MoreGames']['Enabled']&&(this['btnMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGames,ig['responsive']['width']/0x2-0x82,ig['responsive']['height']/1.4,{
'zIndex':this['zIndex']+0x2
})),this['btnFullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}));
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['spawningAsteroids']();
this['parent']();
ig['game']['sortEntitiesDeferred']();

},'generateLine':function(_0x1a38fe){
_0x1a38fe=Math['floor'](Math['random']()*_0x1a38fe);
return _0x1a38fe==this['asteroids']['line']?this['generateLine']():_0x1a38fe;

},'spawningAsteroids':function(){
0x5>ig['game']['getEntitiesByType'](EntityAsteroids)['length']&&(distance=0x2*this['asteroids']['size']['y'],asteroidsX=this['asteroids']['pos']['x']+distance,asteroidsY=this['asteroids']['pos']['y']+distance,asteroidsType=Math['floor'](0x3*Math['random']()),asteroidsLine=this['generateLine'](0x4),this['asteroids']=ig['game']['spawnEntity'](EntityAsteroids,asteroidsX,asteroidsY,{
'zIndex':this['zIndex']+0x1,'typeAsteroids':asteroidsType,'line':asteroidsLine
}));
ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['fillStyle']=ig['game']['bgColor'];
ig['system']['context']['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
ig['system']['context']['restore']();
this['fnDrawText'](_STRINGS['Game']['Title'][0x0],this['pos']['x']+ig['responsive']['width']/0x2,this['pos']['y']+ig['responsive']['height']/0x4-0x50,'#ffffff','38pt\x20montserrat');
this['fnDrawText'](_STRINGS['Game']['Title'][0x1],this['pos']['x']+ig['responsive']['width']/0x2,this['pos']['y']+ig['responsive']['height']/0x4+0x1e,'#ffffff','bold\x2078pt\x20montserrat');

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controller.menu-controller','game.entities.pointer','game.entities.fade-screen')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x32,'y':0x32
},{
'type':'EntityFadeScreen','x':0x0,'y':0x0
}],'layer':[{
'name':'base','width':0x1e,'height':0x28,'linkWithCollision':!0x1,'visible':!0x0,'tilesetName':'','repeat':!0x1,'preRender':!0x1,'distance':'1','tilesize':0x10,'foreground':!0x1,'data':[[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0]]
}]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x32,'y':0x32
},'mutetest':!0x1,'name':'soundtest','init':function(_0x36aecd,_0x46f021,_0x5907ed){
this['parent'](_0x36aecd,_0x46f021,_0x5907ed);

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
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x368dc2,_0x19de69,_0x28d6e1){
this['parent'](_0x368dc2,_0x19de69,_0x28d6e1);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x92423d=ig['system']['context'];
_0x92423d['fillStyle']=this['color']['getHex']();
_0x92423d['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x31b34d,_0x4c02e9,_0x5b0d06){
this['parent'](_0x31b34d,_0x4c02e9,_0x5b0d06);
ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3'](),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}));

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
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x496cb3){
console['log']('Start',_0x496cb3);
this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x1518f6){
console['log']('Stop',_0x1518f6);

}['bind'](this))['onComplete'](function(_0x5975cb){
console['log']('Complete',_0x5975cb);

}['bind'](this))['onPause'](function(_0x6824df){
console['log']('Pause',_0x6824df);
this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x13e908){
console['log']('Resume',_0x13e908);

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
var _0x247a8f=null;
for(buttonKey in this['tweenControlButtons'])_0x247a8f=this['tweenControlButtons'][buttonKey],_0x247a8f['name']=buttonKey,_0x247a8f['backgroundColor']=_0x247a8f['color']['getStyle'](),_0x247a8f['foregroundColor']=_0x247a8f['color']['getInvertedColor']()['getStyle'](),_0x247a8f['draw']=function(){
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
ig['module']('game.main')['requires']('impact.game','impact.debug.debug','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.io.multitouch-input','plugins.scale','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.menu','game.levels.test-desktop','game.levels.test-mobile')['defines'](function(){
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
'name':'MJS-Game','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'pausing':![],'tweens':null,'scoreTotal':0x0,'totalKilled':[],'bgColor':'#000000','layers':{
'Home':0x0,'Game':0x64,'Settings':0xc8,'Pause':0x12c,'GameEnd':0x190,'Tutorial':0x1f4
},'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'left');
ig['input']['bind'](ig['KEY']['A'],'A');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'right');
ig['input']['bind'](ig['KEY']['D'],'D');
ig['input']['bind'](ig['KEY']['UP_ARROW'],'up');
ig['input']['bind'](ig['KEY']['W'],'W');
ig['input']['bind'](ig['KEY']['DOWN_ARROW'],'down');
ig['input']['bind'](ig['KEY']['S'],'S');
ig['input']['bind'](ig['KEY']['SPACE'],'shoot');
ig['input']['bind'](ig['KEY']['C'],'C');
ig['input']['bind'](ig['KEY']['SHIFT'],'hyperspace');

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x6c7fa9=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x6c7fa9,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x6c7fa9);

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

}catch(_0x99e19e){
console['log'](_0x99e19e);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x3110ef){
console['log'](_0x3110ef);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}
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

},'showOverlay':function(_0x4f1f26){
for(i=0x0;
i<_0x4f1f26['length'];
i++){
if($('#'+_0x4f1f26[i]))$('#'+_0x4f1f26[i])['show']();
if(document['getElementById'](_0x4f1f26[i]))document['getElementById'](_0x4f1f26[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x43df95){
for(i=0x0;
i<_0x43df95['length'];
i++){
if($('#'+_0x43df95[i]))$('#'+_0x43df95[i])['hide']();
if(document['getElementById'](_0x43df95[i]))document['getElementById'](_0x43df95[i])['style']['visibility']='hidden';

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
for(var _0x4624f2=0x0;
_0x4624f2<this['entities']['length'];
_0x4624f2++){
if(this['entities'][_0x4624f2]['ignorePause']){
this['entities'][_0x4624f2]['update']();

}
}
},'checkWhilePaused':function(){
var _0x3cce72={

};
for(var _0x720de=0x0;
_0x720de<this['entities']['length'];
_0x720de++){
var _0x2f718c=this['entities'][_0x720de];
if(_0x2f718c['ignorePause']){
if(_0x2f718c['type']==ig['Entity']['TYPE']['NONE']&&_0x2f718c['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x2f718c['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x3206db={

},_0x30aa6f=Math['floor'](_0x2f718c['pos']['x']/this['cellSize']),_0x12752c=Math['floor'](_0x2f718c['pos']['y']/this['cellSize']),_0x267280=Math['floor']((_0x2f718c['pos']['x']+_0x2f718c['size']['x'])/this['cellSize'])+0x1,_0x38bcf6=Math['floor']((_0x2f718c['pos']['y']+_0x2f718c['size']['y'])/this['cellSize'])+0x1;
for(var _0x38cf18=_0x30aa6f;
_0x38cf18<_0x267280;
_0x38cf18++){
for(var _0x359734=_0x12752c;
_0x359734<_0x38bcf6;
_0x359734++){
if(!_0x3cce72[_0x38cf18]){
_0x3cce72[_0x38cf18]={

};
_0x3cce72[_0x38cf18][_0x359734]=[_0x2f718c];

}else if(!_0x3cce72[_0x38cf18][_0x359734]){
_0x3cce72[_0x38cf18][_0x359734]=[_0x2f718c];

}else{
var _0x10a7c6=_0x3cce72[_0x38cf18][_0x359734];
for(var _0x133035=0x0;
_0x133035<_0x10a7c6['length'];
_0x133035++){
if(_0x2f718c['touches'](_0x10a7c6[_0x133035])&&!_0x3206db[_0x10a7c6[_0x133035]['id']]){
_0x3206db[_0x10a7c6[_0x133035]['id']]=!![];
ig['Entity']['checkPair'](_0x2f718c,_0x10a7c6[_0x133035]);

}
}_0x10a7c6['push'](_0x2f718c);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['$__']+_['___']+'=\x5c'+_['$__']+_['___']+'\x5c\x22#'+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+_['$$$$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x5dcbc8,_0x27ff6b,_0x3b83f7){
var _0x24a62b=_0x5dcbc8['canvas'];
_0x5dcbc8['clearRect'](0x0,0x0,_0x27ff6b,_0x3b83f7);
_0x24a62b['style']['display']='none';
_0x24a62b['offsetHeight'];
_0x24a62b['style']['display']='inherit';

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
},'debugCL':function(_0x5d1fe3){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x5d1fe3);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x5d1fe3);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x5d1fe3);

}this['debugLine']++;

}console['log'](_0x5d1fe3);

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
var _0x10af3d=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x10af3d,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x10af3d,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

