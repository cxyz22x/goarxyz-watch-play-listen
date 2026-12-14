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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time'
},'Results':{
'Title':'High\x20score'
},'Tutorial':{
'Init':'Tap\x20to\x20fly\x20jetpack.\x20Collect\x20bonuses.\x20Avoid\x20obstacles!'
},'Game':{
'Next':'Continue','Distance':'Distance','Obstacle':'Obstacle','Coins':'Coins','Play':'PLAY','MoreGames':'MORE\x20GAMES','Paused':'PAUSED','Results':'RESULTS','TapToRevive':'TAP\x20TO\x20REVIVE','Start':'START','Shop':'SHOP','BGMON':'BGM\x20ON','BGMOFF':'BGM\x20OFF','SFXON':'SFX\x20ON','SFXOFF':'SFX\x20OFF','Home':'HOME','Retry':'RETRY','DescMagnet':'Coin\x20Magnet\x20Radius','DescBubble':'Invincibility\x20Bubble\x20Duration','DescDouble':'Double\x20Coin\x20Duration','DescForward':'Fast\x20Forward','DescHeart':'Extra\x20Lives'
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
'Enabled':!0x0,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0xa6,'Height':0x3d
}
},'Branding':{
'Splash':{
'Enabled':!0x1
},'Logo':{
'Enabled':!0x0,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0xa6,'Height':0x3d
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
var _0xbaedcb=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x365dd6=_0xbaedcb['MobileAdInGamePreroll'],_0x36fc1e=_0x365dd6+_0xbaedcb['MobileAdInGamePreroll2'],_0xbaedcb=_0x36fc1e+_0xbaedcb['MobileAdInGamePreroll3'],_0x4d767d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4d767d);
_0x4d767d<=_0x365dd6?this['selectedOverlayName']='MobileAdInGamePreroll':_0x4d767d<=_0x36fc1e?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x4d767d<=_0xbaedcb&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x195eb1){
var _0x2ee01e=_0x195eb1,_0x3f12c5=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x2ee01e+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x2ee01e--;
0x0>_0x2ee01e&&(clearInterval(_0x3f12c5),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0xfff242=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x26c3a2=_0xfff242['MobileAdInGameHeader'],_0x5b2d07=_0x26c3a2+_0xfff242['MobileAdInGameHeader2'],_0xfff242=_0x5b2d07+_0xfff242['MobileAdInGameHeader3'],_0x349125=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x349125);
_0x349125<=_0x26c3a2?this['selectedOverlayName']='MobileAdInGameHeader':_0x349125<=_0x5b2d07?this['selectedOverlayName']='MobileAdInGameHeader2':_0x349125<=_0xfff242&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xa64163){
var _0x375524=setInterval(function(){
_0xa64163--;
0x0>_0xa64163&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x375524));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x14d35b=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0xdd7308=_0x14d35b['MobileAdInGameFooter'],_0x341dac=_0xdd7308+_0x14d35b['MobileAdInGameFooter2'],_0x14d35b=_0x341dac+_0x14d35b['MobileAdInGameFooter3'],_0x24d4fb=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x24d4fb);
_0x24d4fb<=_0xdd7308?this['selectedOverlayName']='MobileAdInGameFooter':_0x24d4fb<=_0x341dac?this['selectedOverlayName']='MobileAdInGameFooter2':_0x24d4fb<=_0x14d35b&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3c2b0f){
var _0x3845b2=setInterval(function(){
_0x3c2b0f--;
0x0>_0x3c2b0f&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x3845b2));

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
var _0x567439=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x14d84c=_0x567439['MobileAdInGameEnd'],_0xe2b35f=_0x14d84c+_0x567439['MobileAdInGameEnd2'],_0x567439=_0xe2b35f+_0x567439['MobileAdInGameEnd3'],_0x40c45c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x40c45c);
_0x40c45c<=_0x14d84c?this['selectedOverlayName']='MobileAdInGameEnd':_0x40c45c<=_0xe2b35f?this['selectedOverlayName']='MobileAdInGameEnd2':_0x40c45c<=_0x567439&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x235d3d){
var _0x4e9253=_0x235d3d,_0x54de35=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4e9253+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x4e9253--;
0x0>_0x4e9253&&(clearInterval(_0x54de35),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x45d878,_0x528d38){
var _0x42812b=function(){
var _0x584076=!![];
return function(_0x352c1c,_0x2f336a){
var _0x441857=_0x584076?function(){
if(_0x2f336a){
var _0x3d285e=_0x2f336a['apply'](_0x352c1c,arguments);
_0x2f336a=null;
return _0x3d285e;

}
}:function(){

};
_0x584076=![];
return _0x441857;

};

}();
var _0x33ede7=_0x42812b(this,function(){
var _0x5e46ee=function(){
var _0x3a29fa;
try{
_0x3a29fa=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x40408e){
_0x3a29fa=window;

}return _0x3a29fa;

};
var _0x1ae904=_0x5e46ee();
var _0x1e2af7=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x5132f5=0x0;
_0x5132f5<0x3e8;
_0x5132f5--){
var _0x400063=_0x5132f5>0x0;
switch(_0x400063){
case!![]:return this['item']+'_'+this['value']+'_'+_0x5132f5;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x91882d=new RegExp('[YTAXAiAzqDxVFLECKzRYFYGlEuDEFTuSHxYOzWwwUYKWGYXPXWqUYT]','g');
var _0x191cdc='YcdnT-fAXAiacAzqDxtoVrFy.marketLjsE.comCKzRYFYGlEuDEFTuSHxYOzWwwUYKWGYXPXWqUYT'['replace'](_0x91882d,'')['split'](';
');
var _0x317aee;
var _0x4b610a;
var _0x51da94;
var _0x31cafc;
for(var _0x222752 in _0x1ae904){
if(_0x222752['length']==0x8&&_0x222752['charCodeAt'](0x7)==0x74&&_0x222752['charCodeAt'](0x5)==0x65&&_0x222752['charCodeAt'](0x3)==0x75&&_0x222752['charCodeAt'](0x0)==0x64){
_0x317aee=_0x222752;
break;

}
}for(var _0x5777d3 in _0x1ae904[_0x317aee]){
if(_0x5777d3['length']==0x6&&_0x5777d3['charCodeAt'](0x5)==0x6e&&_0x5777d3['charCodeAt'](0x0)==0x64){
_0x4b610a=_0x5777d3;
break;

}
}if(!('~'>_0x4b610a)){
for(var _0x2905fb in _0x1ae904[_0x317aee]){
if(_0x2905fb['length']==0x8&&_0x2905fb['charCodeAt'](0x7)==0x6e&&_0x2905fb['charCodeAt'](0x0)==0x6c){
_0x51da94=_0x2905fb;
break;

}
}for(var _0xbfdfbb in _0x1ae904[_0x317aee][_0x51da94]){
if(_0xbfdfbb['length']==0x8&&_0xbfdfbb['charCodeAt'](0x7)==0x65&&_0xbfdfbb['charCodeAt'](0x0)==0x68){
_0x31cafc=_0xbfdfbb;
break;

}
}
}if(!_0x317aee||!_0x1ae904[_0x317aee]){
return;

}var _0x41ff27=_0x1ae904[_0x317aee][_0x4b610a];
var _0x4a33e6=!!_0x1ae904[_0x317aee][_0x51da94]&&_0x1ae904[_0x317aee][_0x51da94][_0x31cafc];
var _0x326f4e=_0x41ff27||_0x4a33e6;
if(!_0x326f4e){
return;

}var _0x52b1d4=![];
for(var _0x4d3993=0x0;
_0x4d3993<_0x191cdc['length'];
_0x4d3993++){
var _0x4b610a=_0x191cdc[_0x4d3993];
var _0x388eff=_0x326f4e['length']-_0x4b610a['length'];
var _0x312413=_0x326f4e['indexOf'](_0x4b610a,_0x388eff);
var _0x22d344=_0x312413!==-0x1&&_0x312413===_0x388eff;
if(_0x22d344){
if(_0x326f4e['length']==_0x4b610a['length']||_0x4b610a['indexOf']('.')===0x0){
_0x52b1d4=!![];

}
}
}else{
return;

}_0x1e2af7();

});
_0x33ede7();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x45d878['document']?_0x528d38(_0x45d878,!0x0):function(_0xc10ff0){
if(!_0xc10ff0['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x528d38(_0xc10ff0);

}:_0x528d38(_0x45d878);

}('undefined'!=typeof window?window:this,function(_0x5babea,_0x499103){
function _0x6ccef(_0x4565c9,_0x4ddd7b){
_0x4ddd7b=_0x4ddd7b||_0x4b64eb;
var _0x20a663=_0x4ddd7b['createElement']('script');
_0x20a663['text']=_0x4565c9;
_0x4ddd7b['head']['appendChild'](_0x20a663)['parentNode']['removeChild'](_0x20a663);

}function _0x22e7fd(_0x3c2902){
var _0x53b27d=!!_0x3c2902&&'length'in _0x3c2902&&_0x3c2902['length'],_0x59a76e=_0x18c7cc['type'](_0x3c2902);
return'function'!==_0x59a76e&&!_0x18c7cc['isWindow'](_0x3c2902)&&('array'===_0x59a76e||0x0===_0x53b27d||'number'==typeof _0x53b27d&&0x0<_0x53b27d&&_0x53b27d-0x1 in _0x3c2902);

}function _0x27c740(_0x3897cc,_0x4b1f01){
return _0x3897cc['nodeName']&&_0x3897cc['nodeName']['toLowerCase']()===_0x4b1f01['toLowerCase']();

}function _0x53e427(_0x3adf10,_0xfec093,_0x41fb0f){
return _0x18c7cc['isFunction'](_0xfec093)?_0x18c7cc['grep'](_0x3adf10,function(_0x12d9c7,_0x2d1f38){
return!!_0xfec093['call'](_0x12d9c7,_0x2d1f38,_0x12d9c7)!==_0x41fb0f;

}):_0xfec093['nodeType']?_0x18c7cc['grep'](_0x3adf10,function(_0x28f49c){
return _0x28f49c===_0xfec093!==_0x41fb0f;

}):'string'!=typeof _0xfec093?_0x18c7cc['grep'](_0x3adf10,function(_0x252fef){
return-0x1<_0x1f0260['call'](_0xfec093,_0x252fef)!==_0x41fb0f;

}):_0x584b3b['test'](_0xfec093)?_0x18c7cc['filter'](_0xfec093,_0x3adf10,_0x41fb0f):(_0xfec093=_0x18c7cc['filter'](_0xfec093,_0x3adf10),_0x18c7cc['grep'](_0x3adf10,function(_0x2347ed){
return-0x1<_0x1f0260['call'](_0xfec093,_0x2347ed)!==_0x41fb0f&&0x1===_0x2347ed['nodeType'];

}));

}function _0x5f5d24(_0x150ea6,_0x4fbf1d){
for(;
(_0x150ea6=_0x150ea6[_0x4fbf1d])&&0x1!==_0x150ea6['nodeType'];
);
return _0x150ea6;

}function _0x12c64c(_0x225926){
return _0x225926;

}function _0x41ac16(_0x47e944){
throw _0x47e944;

}function _0x5dd197(_0x43c24a,_0x48d8fe,_0x7ea04d,_0x484a0a){
var _0x25f0a9;
try{
_0x43c24a&&_0x18c7cc['isFunction'](_0x25f0a9=_0x43c24a['promise'])?_0x25f0a9['call'](_0x43c24a)['done'](_0x48d8fe)['fail'](_0x7ea04d):_0x43c24a&&_0x18c7cc['isFunction'](_0x25f0a9=_0x43c24a['then'])?_0x25f0a9['call'](_0x43c24a,_0x48d8fe,_0x7ea04d):_0x48d8fe['apply'](void 0x0,[_0x43c24a]['slice'](_0x484a0a));

}catch(_0x5a32b3){
_0x7ea04d['apply'](void 0x0,[_0x5a32b3]);

}
}function _0x35fb17(){
_0x4b64eb['removeEventListener']('DOMContentLoaded',_0x35fb17);
_0x5babea['removeEventListener']('load',_0x35fb17);
_0x18c7cc['ready']();

}function _0x359e20(){
this['expando']=_0x18c7cc['expando']+_0x359e20['uid']++;

}function _0x82a2b3(_0x197537,_0x3e9abb,_0x398765){
var _0x432281;
if(void 0x0===_0x398765&&0x1===_0x197537['nodeType'])if(_0x432281='data-'+_0x3e9abb['replace'](_0x14287b,'-$&')['toLowerCase'](),_0x398765=_0x197537['getAttribute'](_0x432281),'string'==typeof _0x398765){
try{
_0x398765='true'===_0x398765||'false'!==_0x398765&&('null'===_0x398765?null:_0x398765===+_0x398765+''?+_0x398765:_0x5813cb['test'](_0x398765)?JSON['parse'](_0x398765):_0x398765);

}catch(_0x87c008){

}_0x5f34ca['set'](_0x197537,_0x3e9abb,_0x398765);

}else _0x398765=void 0x0;
return _0x398765;

}function _0x597792(_0x3b1eb0,_0x570d19,_0x2c1eba,_0x335797){
var _0x9152dc,_0x539457=0x1,_0x4ffc5e=0x14,_0x14ede5=_0x335797?function(){
return _0x335797['cur']();

}:function(){
return _0x18c7cc['css'](_0x3b1eb0,_0x570d19,'');

},_0x545e7f=_0x14ede5(),_0x25c054=_0x2c1eba&&_0x2c1eba[0x3]||(_0x18c7cc['cssNumber'][_0x570d19]?'':'px'),_0x3c986d=(_0x18c7cc['cssNumber'][_0x570d19]||'px'!==_0x25c054&&+_0x545e7f)&&_0x1eade8['exec'](_0x18c7cc['css'](_0x3b1eb0,_0x570d19));
if(_0x3c986d&&_0x3c986d[0x3]!==_0x25c054){
_0x25c054=_0x25c054||_0x3c986d[0x3];
_0x2c1eba=_0x2c1eba||[];
_0x3c986d=+_0x545e7f||0x1;
do _0x539457=_0x539457||'.5',_0x3c986d/=_0x539457,_0x18c7cc['style'](_0x3b1eb0,_0x570d19,_0x3c986d+_0x25c054);
while(_0x539457!==(_0x539457=_0x14ede5()/_0x545e7f)&&0x1!==_0x539457&&--_0x4ffc5e);

}return _0x2c1eba&&(_0x3c986d=+_0x3c986d||+_0x545e7f||0x0,_0x9152dc=_0x2c1eba[0x1]?_0x3c986d+(_0x2c1eba[0x1]+0x1)*_0x2c1eba[0x2]:+_0x2c1eba[0x2],_0x335797&&(_0x335797['unit']=_0x25c054,_0x335797['start']=_0x3c986d,_0x335797['end']=_0x9152dc)),_0x9152dc;

}function _0x306373(_0x3b7ac8,_0x34ff04){
for(var _0x3d60f9,_0x5c7a97,_0x274637=[],_0x3a94ea=0x0,_0x501bd1=_0x3b7ac8['length'];
_0x3a94ea<_0x501bd1;
_0x3a94ea++)if(_0x5c7a97=_0x3b7ac8[_0x3a94ea],_0x5c7a97['style'])if(_0x3d60f9=_0x5c7a97['style']['display'],_0x34ff04){
if('none'===_0x3d60f9&&(_0x274637[_0x3a94ea]=_0x102f26['get'](_0x5c7a97,'display')||null,_0x274637[_0x3a94ea]||(_0x5c7a97['style']['display']='')),''===_0x5c7a97['style']['display']&&_0x7c9cde(_0x5c7a97)){
_0x3d60f9=_0x274637;
var _0x3592d8=_0x3a94ea,_0x2935a1,_0x45bd26=void 0x0;
_0x2935a1=_0x5c7a97['ownerDocument'];
var _0x95235f=_0x5c7a97['nodeName'];
_0x2935a1=(_0x5c7a97=_0x460901[_0x95235f])?_0x5c7a97:(_0x45bd26=_0x2935a1['body']['appendChild'](_0x2935a1['createElement'](_0x95235f)),_0x5c7a97=_0x18c7cc['css'](_0x45bd26,'display'),_0x45bd26['parentNode']['removeChild'](_0x45bd26),'none'===_0x5c7a97&&(_0x5c7a97='block'),_0x460901[_0x95235f]=_0x5c7a97,_0x5c7a97);
_0x3d60f9[_0x3592d8]=_0x2935a1;

}
}else'none'!==_0x3d60f9&&(_0x274637[_0x3a94ea]='none',_0x102f26['set'](_0x5c7a97,'display',_0x3d60f9));
for(_0x3a94ea=0x0;
_0x3a94ea<_0x501bd1;
_0x3a94ea++)null!=_0x274637[_0x3a94ea]&&(_0x3b7ac8[_0x3a94ea]['style']['display']=_0x274637[_0x3a94ea]);
return _0x3b7ac8;

}function _0x3803be(_0x453c28,_0x110d9c){
var _0x2f8093;
return _0x2f8093='undefined'!=typeof _0x453c28['getElementsByTagName']?_0x453c28['getElementsByTagName'](_0x110d9c||'*'):'undefined'!=typeof _0x453c28['querySelectorAll']?_0x453c28['querySelectorAll'](_0x110d9c||'*'):[],void 0x0===_0x110d9c||_0x110d9c&&_0x27c740(_0x453c28,_0x110d9c)?_0x18c7cc['merge']([_0x453c28],_0x2f8093):_0x2f8093;

}function _0x143d3a(_0x16d564,_0x38adad){
for(var _0x4a8e55=0x0,_0x5775b8=_0x16d564['length'];
_0x4a8e55<_0x5775b8;
_0x4a8e55++)_0x102f26['set'](_0x16d564[_0x4a8e55],'globalEval',!_0x38adad||_0x102f26['get'](_0x38adad[_0x4a8e55],'globalEval'));

}function _0x367323(_0x2454b0,_0x495d7f,_0x1fec6a,_0x47cc85,_0x141746){
for(var _0x5b04f6,_0x46b954,_0x30ffb9,_0x325b16,_0x583d38=_0x495d7f['createDocumentFragment'](),_0x2d66a4=[],_0x16086e=0x0,_0x438a78=_0x2454b0['length'];
_0x16086e<_0x438a78;
_0x16086e++)if(_0x5b04f6=_0x2454b0[_0x16086e],_0x5b04f6||0x0===_0x5b04f6)if('object'===_0x18c7cc['type'](_0x5b04f6))_0x18c7cc['merge'](_0x2d66a4,_0x5b04f6['nodeType']?[_0x5b04f6]:_0x5b04f6);
else if(_0x43a69b['test'](_0x5b04f6)){
_0x46b954=_0x46b954||_0x583d38['appendChild'](_0x495d7f['createElement']('div'));
_0x30ffb9=(_0x101c4b['exec'](_0x5b04f6)||['',''])[0x1]['toLowerCase']();
_0x30ffb9=_0x12e02f[_0x30ffb9]||_0x12e02f['_default'];
_0x46b954['innerHTML']=_0x30ffb9[0x1]+_0x18c7cc['htmlPrefilter'](_0x5b04f6)+_0x30ffb9[0x2];
for(_0x30ffb9=_0x30ffb9[0x0];
_0x30ffb9--;
)_0x46b954=_0x46b954['lastChild'];
_0x18c7cc['merge'](_0x2d66a4,_0x46b954['childNodes']);
_0x46b954=_0x583d38['firstChild'];
_0x46b954['textContent']='';

}else _0x2d66a4['push'](_0x495d7f['createTextNode'](_0x5b04f6));
_0x583d38['textContent']='';
for(_0x16086e=0x0;
_0x5b04f6=_0x2d66a4[_0x16086e++];
)if(_0x47cc85&&-0x1<_0x18c7cc['inArray'](_0x5b04f6,_0x47cc85))_0x141746&&_0x141746['push'](_0x5b04f6);
else if(_0x325b16=_0x18c7cc['contains'](_0x5b04f6['ownerDocument'],_0x5b04f6),_0x46b954=_0x3803be(_0x583d38['appendChild'](_0x5b04f6),'script'),_0x325b16&&_0x143d3a(_0x46b954),_0x1fec6a)for(_0x30ffb9=0x0;
_0x5b04f6=_0x46b954[_0x30ffb9++];
)_0xa2b2a2['test'](_0x5b04f6['type']||'')&&_0x1fec6a['push'](_0x5b04f6);
return _0x583d38;

}function _0x1edfd8(){
return!0x0;

}function _0x3255ba(){
return!0x1;

}function _0x435cdc(){
try{
return _0x4b64eb['activeElement'];

}catch(_0x35ce00){

}
}function _0x87ebd6(_0x3822c7,_0x45b0c7,_0x186804,_0x301fbe,_0x426955,_0x10d85c){
var _0x436159,_0x2a0c40;
if('object'==typeof _0x45b0c7){
'string'!=typeof _0x186804&&(_0x301fbe=_0x301fbe||_0x186804,_0x186804=void 0x0);
for(_0x2a0c40 in _0x45b0c7)_0x87ebd6(_0x3822c7,_0x2a0c40,_0x186804,_0x301fbe,_0x45b0c7[_0x2a0c40],_0x10d85c);
return _0x3822c7;

}if(null==_0x301fbe&&null==_0x426955?(_0x426955=_0x186804,_0x301fbe=_0x186804=void 0x0):null==_0x426955&&('string'==typeof _0x186804?(_0x426955=_0x301fbe,_0x301fbe=void 0x0):(_0x426955=_0x301fbe,_0x301fbe=_0x186804,_0x186804=void 0x0)),!0x1===_0x426955)_0x426955=_0x3255ba;
else if(!_0x426955)return _0x3822c7;
return 0x1===_0x10d85c&&(_0x436159=_0x426955,_0x426955=function(_0x3155a8){
return _0x18c7cc()['off'](_0x3155a8),_0x436159['apply'](this,arguments);

},_0x426955['guid']=_0x436159['guid']||(_0x436159['guid']=_0x18c7cc['guid']++)),_0x3822c7['each'](function(){
_0x18c7cc['event']['add'](this,_0x45b0c7,_0x426955,_0x301fbe,_0x186804);

});

}function _0x31144b(_0x1c43f5,_0x4ca81f){
return _0x27c740(_0x1c43f5,'table')&&_0x27c740(0xb!==_0x4ca81f['nodeType']?_0x4ca81f:_0x4ca81f['firstChild'],'tr')?_0x18c7cc('>tbody',_0x1c43f5)[0x0]||_0x1c43f5:_0x1c43f5;

}function _0x40d93b(_0x480a75){
return _0x480a75['type']=(null!==_0x480a75['getAttribute']('type'))+'/'+_0x480a75['type'],_0x480a75;

}function _0x5c8aa5(_0x334181){
var _0x464b05=_0x48230f['exec'](_0x334181['type']);
return _0x464b05?_0x334181['type']=_0x464b05[0x1]:_0x334181['removeAttribute']('type'),_0x334181;

}function _0x48e512(_0x20ec46,_0x1a2758){
var _0x2808dd,_0x180002,_0x5e2bbb,_0x1ae62a,_0x24d304,_0x6c2d31;
if(0x1===_0x1a2758['nodeType']){
if(_0x102f26['hasData'](_0x20ec46)&&(_0x2808dd=_0x102f26['access'](_0x20ec46),_0x180002=_0x102f26['set'](_0x1a2758,_0x2808dd),_0x6c2d31=_0x2808dd['events']))for(_0x5e2bbb in(delete _0x180002['handle'],_0x180002['events']={

},_0x6c2d31)){
_0x2808dd=0x0;
for(_0x180002=_0x6c2d31[_0x5e2bbb]['length'];
_0x2808dd<_0x180002;
_0x2808dd++)_0x18c7cc['event']['add'](_0x1a2758,_0x5e2bbb,_0x6c2d31[_0x5e2bbb][_0x2808dd]);

}_0x5f34ca['hasData'](_0x20ec46)&&(_0x1ae62a=_0x5f34ca['access'](_0x20ec46),_0x24d304=_0x18c7cc['extend']({

},_0x1ae62a),_0x5f34ca['set'](_0x1a2758,_0x24d304));

}
}function _0x81c8ef(_0x44beb8,_0x753520,_0x4c6d86,_0x24cef0){
_0x753520=_0x432c62['apply']([],_0x753520);
var _0x6417c1,_0x5d169f,_0x296796,_0x4143aa,_0x3517be=0x0,_0x1ca820=_0x44beb8['length'],_0x5bbe7a=_0x1ca820-0x1,_0x3e265a=_0x753520[0x0],_0x3a0683=_0x18c7cc['isFunction'](_0x3e265a);
if(_0x3a0683||0x1<_0x1ca820&&'string'==typeof _0x3e265a&&!_0x43dc6f['checkClone']&&_0x51f918['test'](_0x3e265a))return _0x44beb8['each'](function(_0x5e0578){
var _0x436c71=_0x44beb8['eq'](_0x5e0578);
_0x3a0683&&(_0x753520[0x0]=_0x3e265a['call'](this,_0x5e0578,_0x436c71['html']()));
_0x81c8ef(_0x436c71,_0x753520,_0x4c6d86,_0x24cef0);

});
if(_0x1ca820&&(_0x6417c1=_0x367323(_0x753520,_0x44beb8[0x0]['ownerDocument'],!0x1,_0x44beb8,_0x24cef0),_0x5d169f=_0x6417c1['firstChild'],0x1===_0x6417c1['childNodes']['length']&&(_0x6417c1=_0x5d169f),_0x5d169f||_0x24cef0)){
_0x5d169f=_0x18c7cc['map'](_0x3803be(_0x6417c1,'script'),_0x40d93b);
for(_0x296796=_0x5d169f['length'];
_0x3517be<_0x1ca820;
_0x3517be++)_0x4143aa=_0x6417c1,_0x3517be!==_0x5bbe7a&&(_0x4143aa=_0x18c7cc['clone'](_0x4143aa,!0x0,!0x0),_0x296796&&_0x18c7cc['merge'](_0x5d169f,_0x3803be(_0x4143aa,'script'))),_0x4c6d86['call'](_0x44beb8[_0x3517be],_0x4143aa,_0x3517be);
if(_0x296796){
_0x6417c1=_0x5d169f[_0x5d169f['length']-0x1]['ownerDocument'];
_0x18c7cc['map'](_0x5d169f,_0x5c8aa5);
for(_0x3517be=0x0;
_0x3517be<_0x296796;
_0x3517be++)_0x4143aa=_0x5d169f[_0x3517be],_0xa2b2a2['test'](_0x4143aa['type']||'')&&!_0x102f26['access'](_0x4143aa,'globalEval')&&_0x18c7cc['contains'](_0x6417c1,_0x4143aa)&&(_0x4143aa['src']?_0x18c7cc['_evalUrl']&&_0x18c7cc['_evalUrl'](_0x4143aa['src']):_0x6ccef(_0x4143aa['textContent']['replace'](_0x396c4e,''),_0x6417c1));

}
}return _0x44beb8;

}function _0x20a606(_0x3edad9,_0x33d29f,_0x5781f6){
for(var _0x1f7ae9=_0x33d29f?_0x18c7cc['filter'](_0x33d29f,_0x3edad9):_0x3edad9,_0x10ba68=0x0;
null!=(_0x33d29f=_0x1f7ae9[_0x10ba68]);
_0x10ba68++)_0x5781f6||0x1!==_0x33d29f['nodeType']||_0x18c7cc['cleanData'](_0x3803be(_0x33d29f)),_0x33d29f['parentNode']&&(_0x5781f6&&_0x18c7cc['contains'](_0x33d29f['ownerDocument'],_0x33d29f)&&_0x143d3a(_0x3803be(_0x33d29f,'script')),_0x33d29f['parentNode']['removeChild'](_0x33d29f));
return _0x3edad9;

}function _0x38839b(_0x56d5a8,_0x585b2c,_0x5dc057){
var _0x336b83,_0x167f60,_0x14f7e1,_0x345c05,_0x2c8b8b=_0x56d5a8['style'];
return _0x5dc057=_0x5dc057||_0x5253dc(_0x56d5a8),_0x5dc057&&(_0x345c05=_0x5dc057['getPropertyValue'](_0x585b2c)||_0x5dc057[_0x585b2c],''!==_0x345c05||_0x18c7cc['contains'](_0x56d5a8['ownerDocument'],_0x56d5a8)||(_0x345c05=_0x18c7cc['style'](_0x56d5a8,_0x585b2c)),!_0x43dc6f['pixelMarginRight']()&&_0x44b653['test'](_0x345c05)&&_0x4e740b['test'](_0x585b2c)&&(_0x336b83=_0x2c8b8b['width'],_0x167f60=_0x2c8b8b['minWidth'],_0x14f7e1=_0x2c8b8b['maxWidth'],_0x2c8b8b['minWidth']=_0x2c8b8b['maxWidth']=_0x2c8b8b['width']=_0x345c05,_0x345c05=_0x5dc057['width'],_0x2c8b8b['width']=_0x336b83,_0x2c8b8b['minWidth']=_0x167f60,_0x2c8b8b['maxWidth']=_0x14f7e1)),void 0x0!==_0x345c05?_0x345c05+'':_0x345c05;

}function _0x104e10(_0x2599de,_0x396e83){
return{
'get':function(){
return _0x2599de()?void delete this['get']:(this['get']=_0x396e83)['apply'](this,arguments);

}
};

}function _0xb6743d(_0x2560a0){
var _0x7d5a43=_0x18c7cc['cssProps'][_0x2560a0];
if(!_0x7d5a43){
var _0x7d5a43=_0x18c7cc['cssProps'],_0x721ab7;
_0x4c3e2a:if(_0x721ab7=_0x2560a0,!(_0x721ab7 in _0x12eb03)){
for(var _0xe5d28e=_0x721ab7[0x0]['toUpperCase']()+_0x721ab7['slice'](0x1),_0x1a0d9a=_0x358aa3['length'];
_0x1a0d9a--;
)if(_0x721ab7=_0x358aa3[_0x1a0d9a]+_0xe5d28e,_0x721ab7 in _0x12eb03)break _0x4c3e2a;
_0x721ab7=void 0x0;

}_0x7d5a43=_0x7d5a43[_0x2560a0]=_0x721ab7||_0x2560a0;

}return _0x7d5a43;

}function _0x590047(_0x3cde49,_0x3e1618,_0xf6a4ec){
return(_0x3cde49=_0x1eade8['exec'](_0x3e1618))?Math['max'](0x0,_0x3cde49[0x2]-(_0xf6a4ec||0x0))+(_0x3cde49[0x3]||'px'):_0x3e1618;

}function _0x19da8b(_0x3f1646,_0xf3aea7,_0x2af254,_0x3df9d4,_0x506d7a){
var _0x27c63e=0x0;
for(_0xf3aea7=_0x2af254===(_0x3df9d4?'border':'content')?0x4:'width'===_0xf3aea7?0x1:0x0;
0x4>_0xf3aea7;
_0xf3aea7+=0x2)'margin'===_0x2af254&&(_0x27c63e+=_0x18c7cc['css'](_0x3f1646,_0x2af254+_0x5a213b[_0xf3aea7],!0x0,_0x506d7a)),_0x3df9d4?('content'===_0x2af254&&(_0x27c63e-=_0x18c7cc['css'](_0x3f1646,'padding'+_0x5a213b[_0xf3aea7],!0x0,_0x506d7a)),'margin'!==_0x2af254&&(_0x27c63e-=_0x18c7cc['css'](_0x3f1646,'border'+_0x5a213b[_0xf3aea7]+'Width',!0x0,_0x506d7a))):(_0x27c63e+=_0x18c7cc['css'](_0x3f1646,'padding'+_0x5a213b[_0xf3aea7],!0x0,_0x506d7a),'padding'!==_0x2af254&&(_0x27c63e+=_0x18c7cc['css'](_0x3f1646,'border'+_0x5a213b[_0xf3aea7]+'Width',!0x0,_0x506d7a)));
return _0x27c63e;

}function _0x3155ab(_0x2648b9,_0x561ec4,_0x44d924){
var _0x3d3ca6,_0xc9383b=_0x5253dc(_0x2648b9),_0x2d0fba=_0x38839b(_0x2648b9,_0x561ec4,_0xc9383b),_0x188a00='border-box'===_0x18c7cc['css'](_0x2648b9,'boxSizing',!0x1,_0xc9383b);
return _0x44b653['test'](_0x2d0fba)?_0x2d0fba:(_0x3d3ca6=_0x188a00&&(_0x43dc6f['boxSizingReliable']()||_0x2d0fba===_0x2648b9['style'][_0x561ec4]),'auto'===_0x2d0fba&&(_0x2d0fba=_0x2648b9['offset'+_0x561ec4[0x0]['toUpperCase']()+_0x561ec4['slice'](0x1)]),_0x2d0fba=parseFloat(_0x2d0fba)||0x0,_0x2d0fba+_0x19da8b(_0x2648b9,_0x561ec4,_0x44d924||(_0x188a00?'border':'content'),_0x3d3ca6,_0xc9383b)+'px');

}function _0x1d1485(_0x1dfd2b,_0x411302,_0x4649f6,_0x1dc881,_0x89ae6d){
return new _0x1d1485['prototype']['init'](_0x1dfd2b,_0x411302,_0x4649f6,_0x1dc881,_0x89ae6d);

}function _0x55f5bc(){
_0x247102&&(!0x1===_0x4b64eb['hidden']&&_0x5babea['requestAnimationFrame']?_0x5babea['requestAnimationFrame'](_0x55f5bc):_0x5babea['setTimeout'](_0x55f5bc,_0x18c7cc['fx']['interval']),_0x18c7cc['fx']['tick']());

}function _0x3d2659(){
return _0x5babea['setTimeout'](function(){
_0x430172=void 0x0;

}),_0x430172=_0x18c7cc['now']();

}function _0x643a8c(_0xc0a9f2,_0x3d6233){
var _0x4f31d5,_0x3dee00=0x0,_0x38fdc9={
'height':_0xc0a9f2
};
for(_0x3d6233=_0x3d6233?0x1:0x0;
0x4>_0x3dee00;
_0x3dee00+=0x2-_0x3d6233)_0x4f31d5=_0x5a213b[_0x3dee00],_0x38fdc9['margin'+_0x4f31d5]=_0x38fdc9['padding'+_0x4f31d5]=_0xc0a9f2;
return _0x3d6233&&(_0x38fdc9['opacity']=_0x38fdc9['width']=_0xc0a9f2),_0x38fdc9;

}function _0x1c51d5(_0x16eea7,_0x4964b7,_0x4d66fd){
for(var _0x4d2495,_0x5af8da=(_0x12d9b0['tweeners'][_0x4964b7]||[])['concat'](_0x12d9b0['tweeners']['*']),_0x1e2138=0x0,_0x32b3dd=_0x5af8da['length'];
_0x1e2138<_0x32b3dd;
_0x1e2138++)if(_0x4d2495=_0x5af8da[_0x1e2138]['call'](_0x4d66fd,_0x4964b7,_0x16eea7))return _0x4d2495;

}function _0x12d9b0(_0x50f717,_0x5ce153,_0x52561e){
var _0x2ef91a,_0x111c54,_0x2a86b9=0x0,_0x4cf500=_0x12d9b0['prefilters']['length'],_0x167af3=_0x18c7cc['Deferred']()['always'](function(){
delete _0x57317c['elem'];

}),_0x57317c=function(){
if(_0x111c54)return!0x1;
for(var _0x134609=_0x430172||_0x3d2659(),_0x134609=Math['max'](0x0,_0x123ec8['startTime']+_0x123ec8['duration']-_0x134609),_0x5bf44e=0x1-(_0x134609/_0x123ec8['duration']||0x0),_0x2a4594=0x0,_0x1f33e1=_0x123ec8['tweens']['length'];
_0x2a4594<_0x1f33e1;
_0x2a4594++)_0x123ec8['tweens'][_0x2a4594]['run'](_0x5bf44e);
return _0x167af3['notifyWith'](_0x50f717,[_0x123ec8,_0x5bf44e,_0x134609]),0x1>_0x5bf44e&&_0x1f33e1?_0x134609:(_0x1f33e1||_0x167af3['notifyWith'](_0x50f717,[_0x123ec8,0x1,0x0]),_0x167af3['resolveWith'](_0x50f717,[_0x123ec8]),!0x1);

},_0x123ec8=_0x167af3['promise']({
'elem':_0x50f717,'props':_0x18c7cc['extend']({

},_0x5ce153),'opts':_0x18c7cc['extend'](!0x0,{
'specialEasing':{

},'easing':_0x18c7cc['easing']['_default']
},_0x52561e),'originalProperties':_0x5ce153,'originalOptions':_0x52561e,'startTime':_0x430172||_0x3d2659(),'duration':_0x52561e['duration'],'tweens':[],'createTween':function(_0x30ddd7,_0x3852b1){
var _0x41b62e=_0x18c7cc['Tween'](_0x50f717,_0x123ec8['opts'],_0x30ddd7,_0x3852b1,_0x123ec8['opts']['specialEasing'][_0x30ddd7]||_0x123ec8['opts']['easing']);
return _0x123ec8['tweens']['push'](_0x41b62e),_0x41b62e;

},'stop':function(_0x27b23c){
var _0x366325=0x0,_0x1e4141=_0x27b23c?_0x123ec8['tweens']['length']:0x0;
if(_0x111c54)return this;
for(_0x111c54=!0x0;
_0x366325<_0x1e4141;
_0x366325++)_0x123ec8['tweens'][_0x366325]['run'](0x1);
return _0x27b23c?(_0x167af3['notifyWith'](_0x50f717,[_0x123ec8,0x1,0x0]),_0x167af3['resolveWith'](_0x50f717,[_0x123ec8,_0x27b23c])):_0x167af3['rejectWith'](_0x50f717,[_0x123ec8,_0x27b23c]),this;

}
});
_0x5ce153=_0x123ec8['props'];
_0x52561e=_0x123ec8['opts']['specialEasing'];
var _0x103a4c,_0x6ec183,_0x7201e3,_0x2a8219;
for(_0x2ef91a in _0x5ce153)if(_0x103a4c=_0x18c7cc['camelCase'](_0x2ef91a),_0x6ec183=_0x52561e[_0x103a4c],_0x7201e3=_0x5ce153[_0x2ef91a],Array['isArray'](_0x7201e3)&&(_0x6ec183=_0x7201e3[0x1],_0x7201e3=_0x5ce153[_0x2ef91a]=_0x7201e3[0x0]),_0x2ef91a!==_0x103a4c&&(_0x5ce153[_0x103a4c]=_0x7201e3,delete _0x5ce153[_0x2ef91a]),_0x2a8219=_0x18c7cc['cssHooks'][_0x103a4c],_0x2a8219&&'expand'in _0x2a8219)for(_0x2ef91a in(_0x7201e3=_0x2a8219['expand'](_0x7201e3),delete _0x5ce153[_0x103a4c],_0x7201e3))_0x2ef91a in _0x5ce153||(_0x5ce153[_0x2ef91a]=_0x7201e3[_0x2ef91a],_0x52561e[_0x2ef91a]=_0x6ec183);
else _0x52561e[_0x103a4c]=_0x6ec183;
for(;
_0x2a86b9<_0x4cf500;
_0x2a86b9++)if(_0x2ef91a=_0x12d9b0['prefilters'][_0x2a86b9]['call'](_0x123ec8,_0x50f717,_0x5ce153,_0x123ec8['opts']))return _0x18c7cc['isFunction'](_0x2ef91a['stop'])&&(_0x18c7cc['_queueHooks'](_0x123ec8['elem'],_0x123ec8['opts']['queue'])['stop']=_0x18c7cc['proxy'](_0x2ef91a['stop'],_0x2ef91a)),_0x2ef91a;
return _0x18c7cc['map'](_0x5ce153,_0x1c51d5,_0x123ec8),_0x18c7cc['isFunction'](_0x123ec8['opts']['start'])&&_0x123ec8['opts']['start']['call'](_0x50f717,_0x123ec8),_0x123ec8['progress'](_0x123ec8['opts']['progress'])['done'](_0x123ec8['opts']['done'],_0x123ec8['opts']['complete'])['fail'](_0x123ec8['opts']['fail'])['always'](_0x123ec8['opts']['always']),_0x18c7cc['fx']['timer'](_0x18c7cc['extend'](_0x57317c,{
'elem':_0x50f717,'anim':_0x123ec8,'queue':_0x123ec8['opts']['queue']
})),_0x123ec8;

}function _0x7a3311(_0x4af9c6){
return(_0x4af9c6['match'](_0x22de04)||[])['join']('\x20');

}function _0x588269(_0x1458dd){
return _0x1458dd['getAttribute']&&_0x1458dd['getAttribute']('class')||'';

}function _0x18b9b7(_0x273109,_0x4d033c,_0x43d246,_0x4aa07c){
var _0x20f717;
if(Array['isArray'](_0x4d033c))_0x18c7cc['each'](_0x4d033c,function(_0x56ec04,_0x37404e){
_0x43d246||_0x40501c['test'](_0x273109)?_0x4aa07c(_0x273109,_0x37404e):_0x18b9b7(_0x273109+'['+('object'==typeof _0x37404e&&null!=_0x37404e?_0x56ec04:'')+']',_0x37404e,_0x43d246,_0x4aa07c);

});
else if(_0x43d246||'object'!==_0x18c7cc['type'](_0x4d033c))_0x4aa07c(_0x273109,_0x4d033c);
else for(_0x20f717 in _0x4d033c)_0x18b9b7(_0x273109+'['+_0x20f717+']',_0x4d033c[_0x20f717],_0x43d246,_0x4aa07c);

}function _0x97e502(_0x3d8cd4){
return function(_0x517deb,_0x24666a){
'string'!=typeof _0x517deb&&(_0x24666a=_0x517deb,_0x517deb='*');
var _0x599274,_0x299ea0=0x0,_0x5279bd=_0x517deb['toLowerCase']()['match'](_0x22de04)||[];
if(_0x18c7cc['isFunction'](_0x24666a))for(;
_0x599274=_0x5279bd[_0x299ea0++];
)'+'===_0x599274[0x0]?(_0x599274=_0x599274['slice'](0x1)||'*',(_0x3d8cd4[_0x599274]=_0x3d8cd4[_0x599274]||[])['unshift'](_0x24666a)):(_0x3d8cd4[_0x599274]=_0x3d8cd4[_0x599274]||[])['push'](_0x24666a);

};

}function _0x2c9f1c(_0x5b9228,_0x4efd3b,_0x3b4183,_0x17d91e){
function _0x35f9b5(_0x3c7f87){
var _0x3608da;
return _0x379194[_0x3c7f87]=!0x0,_0x18c7cc['each'](_0x5b9228[_0x3c7f87]||[],function(_0x325151,_0x339063){
var _0x395b50=_0x339063(_0x4efd3b,_0x3b4183,_0x17d91e);
return'string'!=typeof _0x395b50||_0x220990||_0x379194[_0x395b50]?_0x220990?!(_0x3608da=_0x395b50):void 0x0:(_0x4efd3b['dataTypes']['unshift'](_0x395b50),_0x35f9b5(_0x395b50),!0x1);

}),_0x3608da;

}var _0x379194={

},_0x220990=_0x5b9228===_0x28f124;
return _0x35f9b5(_0x4efd3b['dataTypes'][0x0])||!_0x379194['*']&&_0x35f9b5('*');

}function _0x1cf857(_0x3191d9,_0x55cec9){
var _0x5a2c6e,_0x5b9918,_0x51b34f=_0x18c7cc['ajaxSettings']['flatOptions']||{

};
for(_0x5a2c6e in _0x55cec9)void 0x0!==_0x55cec9[_0x5a2c6e]&&((_0x51b34f[_0x5a2c6e]?_0x3191d9:_0x5b9918||(_0x5b9918={

}))[_0x5a2c6e]=_0x55cec9[_0x5a2c6e]);
return _0x5b9918&&_0x18c7cc['extend'](!0x0,_0x3191d9,_0x5b9918),_0x3191d9;

}var _0x33ab25=[],_0x4b64eb=_0x5babea['document'],_0x1e1054=Object['getPrototypeOf'],_0x219216=_0x33ab25['slice'],_0x432c62=_0x33ab25['concat'],_0x467da2=_0x33ab25['push'],_0x1f0260=_0x33ab25['indexOf'],_0x1d55a8={

},_0x67ce2=_0x1d55a8['toString'],_0x4fcee5=_0x1d55a8['hasOwnProperty'],_0x5e76ab=_0x4fcee5['toString'],_0x5a378e=_0x5e76ab['call'](Object),_0x43dc6f={

},_0x18c7cc=function(_0x28acac,_0x3dc12e){
return new _0x18c7cc['fn']['init'](_0x28acac,_0x3dc12e);

},_0x573199=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2ed436=/^-ms-/,_0xb50480=/-([a-z])/g,_0x128d6f=function(_0x4987fa,_0x4b7c30){
return _0x4b7c30['toUpperCase']();

};
_0x18c7cc['fn']=_0x18c7cc['prototype']={
'jquery':'3.2.1','constructor':_0x18c7cc,'length':0x0,'toArray':function(){
return _0x219216['call'](this);

},'get':function(_0x289c6e){
return null==_0x289c6e?_0x219216['call'](this):0x0>_0x289c6e?this[_0x289c6e+this['length']]:this[_0x289c6e];

},'pushStack':function(_0x51a616){
_0x51a616=_0x18c7cc['merge'](this['constructor'](),_0x51a616);
return _0x51a616['prevObject']=this,_0x51a616;

},'each':function(_0x4f095e){
return _0x18c7cc['each'](this,_0x4f095e);

},'map':function(_0x449256){
return this['pushStack'](_0x18c7cc['map'](this,function(_0x27f8f7,_0x4b271e){
return _0x449256['call'](_0x27f8f7,_0x4b271e,_0x27f8f7);

}));

},'slice':function(){
return this['pushStack'](_0x219216['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x1c6296){
var _0x4868c2=this['length'];
_0x1c6296=+_0x1c6296+(0x0>_0x1c6296?_0x4868c2:0x0);
return this['pushStack'](0x0<=_0x1c6296&&_0x1c6296<_0x4868c2?[this[_0x1c6296]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x467da2,'sort':_0x33ab25['sort'],'splice':_0x33ab25['splice']
};
_0x18c7cc['extend']=_0x18c7cc['fn']['extend']=function(){
var _0x201fd6,_0x1f9f22,_0x29a9c4,_0x593537,_0x36525a,_0x29ac6e,_0x1aa8e4=arguments[0x0]||{

},_0x1b1a4a=0x1,_0x35fd8c=arguments['length'],_0x572d60=!0x1;
'boolean'==typeof _0x1aa8e4&&(_0x572d60=_0x1aa8e4,_0x1aa8e4=arguments[_0x1b1a4a]||{

},_0x1b1a4a++);
'object'==typeof _0x1aa8e4||_0x18c7cc['isFunction'](_0x1aa8e4)||(_0x1aa8e4={

});
for(_0x1b1a4a===_0x35fd8c&&(_0x1aa8e4=this,_0x1b1a4a--);
_0x1b1a4a<_0x35fd8c;
_0x1b1a4a++)if(null!=(_0x201fd6=arguments[_0x1b1a4a]))for(_0x1f9f22 in _0x201fd6)_0x29a9c4=_0x1aa8e4[_0x1f9f22],_0x593537=_0x201fd6[_0x1f9f22],_0x1aa8e4!==_0x593537&&(_0x572d60&&_0x593537&&(_0x18c7cc['isPlainObject'](_0x593537)||(_0x36525a=Array['isArray'](_0x593537)))?(_0x36525a?(_0x36525a=!0x1,_0x29ac6e=_0x29a9c4&&Array['isArray'](_0x29a9c4)?_0x29a9c4:[]):_0x29ac6e=_0x29a9c4&&_0x18c7cc['isPlainObject'](_0x29a9c4)?_0x29a9c4:{

},_0x1aa8e4[_0x1f9f22]=_0x18c7cc['extend'](_0x572d60,_0x29ac6e,_0x593537)):void 0x0!==_0x593537&&(_0x1aa8e4[_0x1f9f22]=_0x593537));
return _0x1aa8e4;

};
_0x18c7cc['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x18621c){
throw Error(_0x18621c);

},'noop':function(){

},'isFunction':function(_0x9997e8){
return'function'===_0x18c7cc['type'](_0x9997e8);

},'isWindow':function(_0x24fa38){
return null!=_0x24fa38&&_0x24fa38===_0x24fa38['window'];

},'isNumeric':function(_0x95620a){
var _0x5efff2=_0x18c7cc['type'](_0x95620a);
return('number'===_0x5efff2||'string'===_0x5efff2)&&!isNaN(_0x95620a-parseFloat(_0x95620a));

},'isPlainObject':function(_0x103ce2){
var _0x226c8e,_0x1b6c63;
return!(!_0x103ce2||'[object\x20Object]'!==_0x67ce2['call'](_0x103ce2))&&(!(_0x226c8e=_0x1e1054(_0x103ce2))||(_0x1b6c63=_0x4fcee5['call'](_0x226c8e,'constructor')&&_0x226c8e['constructor'],'function'==typeof _0x1b6c63&&_0x5e76ab['call'](_0x1b6c63)===_0x5a378e));

},'isEmptyObject':function(_0x23007e){
for(var _0x1e36ea in _0x23007e)return!0x1;
return!0x0;

},'type':function(_0x4387ca){
return null==_0x4387ca?_0x4387ca+'':'object'==typeof _0x4387ca||'function'==typeof _0x4387ca?_0x1d55a8[_0x67ce2['call'](_0x4387ca)]||'object':typeof _0x4387ca;

},'globalEval':function(_0x1770f3){
_0x6ccef(_0x1770f3);

},'camelCase':function(_0x476039){
return _0x476039['replace'](_0x2ed436,'ms-')['replace'](_0xb50480,_0x128d6f);

},'each':function(_0x19b6b7,_0x2bb643){
var _0x2c8451,_0x18113e=0x0;
if(_0x22e7fd(_0x19b6b7))for(_0x2c8451=_0x19b6b7['length'];
_0x18113e<_0x2c8451&&!0x1!==_0x2bb643['call'](_0x19b6b7[_0x18113e],_0x18113e,_0x19b6b7[_0x18113e]);
_0x18113e++);
else for(_0x18113e in _0x19b6b7)if(!0x1===_0x2bb643['call'](_0x19b6b7[_0x18113e],_0x18113e,_0x19b6b7[_0x18113e]))break;
return _0x19b6b7;

},'trim':function(_0x4a703b){
return null==_0x4a703b?'':(_0x4a703b+'')['replace'](_0x573199,'');

},'makeArray':function(_0x5b4ba0,_0x412c73){
var _0x1e22e1=_0x412c73||[];
return null!=_0x5b4ba0&&(_0x22e7fd(Object(_0x5b4ba0))?_0x18c7cc['merge'](_0x1e22e1,'string'==typeof _0x5b4ba0?[_0x5b4ba0]:_0x5b4ba0):_0x467da2['call'](_0x1e22e1,_0x5b4ba0)),_0x1e22e1;

},'inArray':function(_0x122fc6,_0x489730,_0x539b27){
return null==_0x489730?-0x1:_0x1f0260['call'](_0x489730,_0x122fc6,_0x539b27);

},'merge':function(_0x52b4e8,_0x271cf6){
for(var _0x14eded=+_0x271cf6['length'],_0x30ba1d=0x0,_0x17dc46=_0x52b4e8['length'];
_0x30ba1d<_0x14eded;
_0x30ba1d++)_0x52b4e8[_0x17dc46++]=_0x271cf6[_0x30ba1d];
return _0x52b4e8['length']=_0x17dc46,_0x52b4e8;

},'grep':function(_0x59c9c0,_0x37d9d0,_0x48b3d1){
for(var _0x507fd9=[],_0x222ccb=0x0,_0x19c087=_0x59c9c0['length'],_0x5fbbdb=!_0x48b3d1;
_0x222ccb<_0x19c087;
_0x222ccb++)_0x48b3d1=!_0x37d9d0(_0x59c9c0[_0x222ccb],_0x222ccb),_0x48b3d1!==_0x5fbbdb&&_0x507fd9['push'](_0x59c9c0[_0x222ccb]);
return _0x507fd9;

},'map':function(_0x538731,_0x271271,_0x4155ea){
var _0x5b3f1e,_0x108385,_0x2f7f74=0x0,_0x18bd14=[];
if(_0x22e7fd(_0x538731))for(_0x5b3f1e=_0x538731['length'];
_0x2f7f74<_0x5b3f1e;
_0x2f7f74++)_0x108385=_0x271271(_0x538731[_0x2f7f74],_0x2f7f74,_0x4155ea),null!=_0x108385&&_0x18bd14['push'](_0x108385);
else for(_0x2f7f74 in _0x538731)_0x108385=_0x271271(_0x538731[_0x2f7f74],_0x2f7f74,_0x4155ea),null!=_0x108385&&_0x18bd14['push'](_0x108385);
return _0x432c62['apply']([],_0x18bd14);

},'guid':0x1,'proxy':function(_0x2402a6,_0x17f9e4){
var _0x50d4e6,_0x1e38e4,_0x5dfd3a;
if('string'==typeof _0x17f9e4&&(_0x50d4e6=_0x2402a6[_0x17f9e4],_0x17f9e4=_0x2402a6,_0x2402a6=_0x50d4e6),_0x18c7cc['isFunction'](_0x2402a6))return _0x1e38e4=_0x219216['call'](arguments,0x2),_0x5dfd3a=function(){
return _0x2402a6['apply'](_0x17f9e4||this,_0x1e38e4['concat'](_0x219216['call'](arguments)));

},_0x5dfd3a['guid']=_0x2402a6['guid']=_0x2402a6['guid']||_0x18c7cc['guid']++,_0x5dfd3a;

},'now':Date['now'],'support':_0x43dc6f
});
'function'==typeof Symbol&&(_0x18c7cc['fn'][Symbol['iterator']]=_0x33ab25[Symbol['iterator']]);
_0x18c7cc['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x5ee395,_0x28515b){
_0x1d55a8['[object\x20'+_0x28515b+']']=_0x28515b['toLowerCase']();

});
var _0x5aaecd,_0x4adc66=_0x5babea,_0x424f8c=function(_0x691a9e,_0x5c01f8,_0x3cd070,_0x94cb4b){
var _0x3a5149,_0x5f0d0b,_0x935e89,_0x567503,_0x35eb23,_0x51b7b5=_0x5c01f8&&_0x5c01f8['ownerDocument'],_0x157629=_0x5c01f8?_0x5c01f8['nodeType']:0x9;
if(_0x3cd070=_0x3cd070||[],'string'!=typeof _0x691a9e||!_0x691a9e||0x1!==_0x157629&&0x9!==_0x157629&&0xb!==_0x157629)return _0x3cd070;
if(!_0x94cb4b&&((_0x5c01f8?_0x5c01f8['ownerDocument']||_0x5c01f8:_0x531e9a)!==_0x5d677b&&_0x2d5ccd(_0x5c01f8),_0x5c01f8=_0x5c01f8||_0x5d677b,_0x522c1f)){
if(0xb!==_0x157629&&(_0x567503=_0x106993['exec'](_0x691a9e)))if(_0x3a5149=_0x567503[0x1])if(0x9===_0x157629){
if(!(_0x5f0d0b=_0x5c01f8['getElementById'](_0x3a5149)))return _0x3cd070;
if(_0x5f0d0b['id']===_0x3a5149)return _0x3cd070['push'](_0x5f0d0b),_0x3cd070;

}else{
if(_0x51b7b5&&(_0x5f0d0b=_0x51b7b5['getElementById'](_0x3a5149))&&_0x793316(_0x5c01f8,_0x5f0d0b)&&_0x5f0d0b['id']===_0x3a5149)return _0x3cd070['push'](_0x5f0d0b),_0x3cd070;

}else{
if(_0x567503[0x2])return _0x59d1c8['apply'](_0x3cd070,_0x5c01f8['getElementsByTagName'](_0x691a9e)),_0x3cd070;
if((_0x3a5149=_0x567503[0x3])&&_0x245d1f['getElementsByClassName']&&_0x5c01f8['getElementsByClassName'])return _0x59d1c8['apply'](_0x3cd070,_0x5c01f8['getElementsByClassName'](_0x3a5149)),_0x3cd070;

}if(_0x245d1f['qsa']&&!_0x14b745[_0x691a9e+'\x20']&&(!_0x38548e||!_0x38548e['test'](_0x691a9e))){
if(0x1!==_0x157629)_0x51b7b5=_0x5c01f8,_0x35eb23=_0x691a9e;
else if('object'!==_0x5c01f8['nodeName']['toLowerCase']()){
(_0x935e89=_0x5c01f8['getAttribute']('id'))?_0x935e89=_0x935e89['replace'](_0x30d0a4,_0x133837):_0x5c01f8['setAttribute']('id',_0x935e89=_0x28c1a8);
_0x5f0d0b=_0x4cf28d(_0x691a9e);
for(_0x3a5149=_0x5f0d0b['length'];
_0x3a5149--;
)_0x5f0d0b[_0x3a5149]='#'+_0x935e89+'\x20'+_0x175779(_0x5f0d0b[_0x3a5149]);
_0x35eb23=_0x5f0d0b['join'](',');
_0x51b7b5=_0x57fe92['test'](_0x691a9e)&&_0x17d5f0(_0x5c01f8['parentNode'])||_0x5c01f8;

}if(_0x35eb23)try{
return _0x59d1c8['apply'](_0x3cd070,_0x51b7b5['querySelectorAll'](_0x35eb23)),_0x3cd070;

}catch(_0xee9944){

}finally{
_0x935e89===_0x28c1a8&&_0x5c01f8['removeAttribute']('id');

}
}
}return _0x2a777f(_0x691a9e['replace'](_0x5b8644,'$1'),_0x5c01f8,_0x3cd070,_0x94cb4b);

},_0x53505a=function(){
function _0x37e310(_0x999592,_0x769129){
return _0x305603['push'](_0x999592+'\x20')>_0x4d5a89['cacheLength']&&delete _0x37e310[_0x305603['shift']()],_0x37e310[_0x999592+'\x20']=_0x769129;

}var _0x305603=[];
return _0x37e310;

},_0x190d94=function(_0x8935c8){
return _0x8935c8[_0x28c1a8]=!0x0,_0x8935c8;

},_0x2abe16=function(_0x577fdd){
var _0x1bd266=_0x5d677b['createElement']('fieldset');
try{
return!!_0x577fdd(_0x1bd266);

}catch(_0x3c7bc4){
return!0x1;

}finally{
_0x1bd266['parentNode']&&_0x1bd266['parentNode']['removeChild'](_0x1bd266);

}
},_0x547310=function(_0x4c0dde,_0x6d9249){
for(var _0x33aa49=_0x4c0dde['split']('|'),_0x582e36=_0x33aa49['length'];
_0x582e36--;
)_0x4d5a89['attrHandle'][_0x33aa49[_0x582e36]]=_0x6d9249;

},_0x207f3a=function(_0x4c5936,_0x554688){
var _0x25fa01=_0x554688&&_0x4c5936,_0x4691c9=_0x25fa01&&0x1===_0x4c5936['nodeType']&&0x1===_0x554688['nodeType']&&_0x4c5936['sourceIndex']-_0x554688['sourceIndex'];
if(_0x4691c9)return _0x4691c9;
if(_0x25fa01)for(;
_0x25fa01=_0x25fa01['nextSibling'];
)if(_0x25fa01===_0x554688)return-0x1;
return _0x4c5936?0x1:-0x1;

},_0x139e21=function(_0x127594){
return function(_0x130b48){
return'input'===_0x130b48['nodeName']['toLowerCase']()&&_0x130b48['type']===_0x127594;

};

},_0x46a1ba=function(_0x53a00e){
return function(_0x3dbc27){
var _0x185e96=_0x3dbc27['nodeName']['toLowerCase']();
return('input'===_0x185e96||'button'===_0x185e96)&&_0x3dbc27['type']===_0x53a00e;

};

},_0x37a73b=function(_0x395eec){
return function(_0x444393){
return'form'in _0x444393?_0x444393['parentNode']&&!0x1===_0x444393['disabled']?'label'in _0x444393?'label'in _0x444393['parentNode']?_0x444393['parentNode']['disabled']===_0x395eec:_0x444393['disabled']===_0x395eec:_0x444393['isDisabled']===_0x395eec||_0x444393['isDisabled']!==!_0x395eec&&_0x329542(_0x444393)===_0x395eec:_0x444393['disabled']===_0x395eec:'label'in _0x444393&&_0x444393['disabled']===_0x395eec;

};

},_0x44ab3c=function(_0x5a5bfb){
return _0x190d94(function(_0x4a8c8b){
return _0x4a8c8b=+_0x4a8c8b,_0x190d94(function(_0x5eec0b,_0x232870){
for(var _0x5ac8c0,_0x320efc=_0x5a5bfb([],_0x5eec0b['length'],_0x4a8c8b),_0x3aebd2=_0x320efc['length'];
_0x3aebd2--;
)_0x5eec0b[_0x5ac8c0=_0x320efc[_0x3aebd2]]&&(_0x5eec0b[_0x5ac8c0]=!(_0x232870[_0x5ac8c0]=_0x5eec0b[_0x5ac8c0]));

});

});

},_0x17d5f0=function(_0x12c45a){
return _0x12c45a&&'undefined'!=typeof _0x12c45a['getElementsByTagName']&&_0x12c45a;

},_0x322beb=function(){

},_0x175779=function(_0xdc7eff){
for(var _0x33b0b4=0x0,_0x2f821b=_0xdc7eff['length'],_0x1afc58='';
_0x33b0b4<_0x2f821b;
_0x33b0b4++)_0x1afc58+=_0xdc7eff[_0x33b0b4]['value'];
return _0x1afc58;

},_0x2d97f6=function(_0x29fda9,_0x2eb574,_0x2624c0){
var _0x4fca5c=_0x2eb574['dir'],_0x5355be=_0x2eb574['next'],_0x3fd2f7=_0x5355be||_0x4fca5c,_0x520590=_0x2624c0&&'parentNode'===_0x3fd2f7,_0x5c10bd=_0x442efd++;
return _0x2eb574['first']?function(_0x5bb75f,_0x55e666,_0x5cb4b5){
for(;
_0x5bb75f=_0x5bb75f[_0x4fca5c];
)if(0x1===_0x5bb75f['nodeType']||_0x520590)return _0x29fda9(_0x5bb75f,_0x55e666,_0x5cb4b5);
return!0x1;

}:function(_0x4139dc,_0x5240fb,_0x16e990){
var _0x1194de,_0x511607,_0x5cc3fc,_0x32f341=[_0x2cc924,_0x5c10bd];
if(_0x16e990)for(;
_0x4139dc=_0x4139dc[_0x4fca5c];
){
if((0x1===_0x4139dc['nodeType']||_0x520590)&&_0x29fda9(_0x4139dc,_0x5240fb,_0x16e990))return!0x0;

}else for(;
_0x4139dc=_0x4139dc[_0x4fca5c];
)if(0x1===_0x4139dc['nodeType']||_0x520590)if(_0x5cc3fc=_0x4139dc[_0x28c1a8]||(_0x4139dc[_0x28c1a8]={

}),_0x511607=_0x5cc3fc[_0x4139dc['uniqueID']]||(_0x5cc3fc[_0x4139dc['uniqueID']]={

}),_0x5355be&&_0x5355be===_0x4139dc['nodeName']['toLowerCase']())_0x4139dc=_0x4139dc[_0x4fca5c]||_0x4139dc;
else{
if((_0x1194de=_0x511607[_0x3fd2f7])&&_0x1194de[0x0]===_0x2cc924&&_0x1194de[0x1]===_0x5c10bd)return _0x32f341[0x2]=_0x1194de[0x2];
if(_0x511607[_0x3fd2f7]=_0x32f341,_0x32f341[0x2]=_0x29fda9(_0x4139dc,_0x5240fb,_0x16e990))return!0x0;

}return!0x1;

};

},_0x46c526=function(_0x7190f1){
return 0x1<_0x7190f1['length']?function(_0x20e1ab,_0x58162b,_0x268f7d){
for(var _0x273b1b=_0x7190f1['length'];
_0x273b1b--;
)if(!_0x7190f1[_0x273b1b](_0x20e1ab,_0x58162b,_0x268f7d))return!0x1;
return!0x0;

}:_0x7190f1[0x0];

},_0x196005=function(_0x5dc7f4,_0x3561ed,_0x5a3d93,_0x37bc93,_0x71f44f){
for(var _0x420725,_0xe16985=[],_0x15e170=0x0,_0x12d1a2=_0x5dc7f4['length'],_0x276541=null!=_0x3561ed;
_0x15e170<_0x12d1a2;
_0x15e170++)(_0x420725=_0x5dc7f4[_0x15e170])&&(_0x5a3d93&&!_0x5a3d93(_0x420725,_0x37bc93,_0x71f44f)||(_0xe16985['push'](_0x420725),_0x276541&&_0x3561ed['push'](_0x15e170)));
return _0xe16985;

},_0x4ead79=function(_0x9d2752,_0x446a3b,_0x4c310e,_0x180b9b,_0x7dd1e0,_0xe7aa03){
return _0x180b9b&&!_0x180b9b[_0x28c1a8]&&(_0x180b9b=_0x4ead79(_0x180b9b)),_0x7dd1e0&&!_0x7dd1e0[_0x28c1a8]&&(_0x7dd1e0=_0x4ead79(_0x7dd1e0,_0xe7aa03)),_0x190d94(function(_0x3277ce,_0x37b3cf,_0x785120,_0x203d3c){
var _0x114a2b,_0x5d52cc,_0x835b53=[],_0x1938df=[],_0x9fd42e=_0x37b3cf['length'],_0x1bfa71;
if(!(_0x1bfa71=_0x3277ce)){
_0x1bfa71=_0x446a3b||'*';
for(var _0xdf59e6=_0x785120['nodeType']?[_0x785120]:_0x785120,_0x5da529=[],_0x2daa29=0x0,_0x511848=_0xdf59e6['length'];
_0x2daa29<_0x511848;
_0x2daa29++)_0x424f8c(_0x1bfa71,_0xdf59e6[_0x2daa29],_0x5da529);
_0x1bfa71=_0x5da529;

}_0x1bfa71=!_0x9d2752||!_0x3277ce&&_0x446a3b?_0x1bfa71:_0x196005(_0x1bfa71,_0x835b53,_0x9d2752,_0x785120,_0x203d3c);
_0xdf59e6=_0x4c310e?_0x7dd1e0||(_0x3277ce?_0x9d2752:_0x9fd42e||_0x180b9b)?[]:_0x37b3cf:_0x1bfa71;
if(_0x4c310e&&_0x4c310e(_0x1bfa71,_0xdf59e6,_0x785120,_0x203d3c),_0x180b9b){
_0x114a2b=_0x196005(_0xdf59e6,_0x1938df);
_0x180b9b(_0x114a2b,[],_0x785120,_0x203d3c);
for(_0x785120=_0x114a2b['length'];
_0x785120--;
)(_0x5d52cc=_0x114a2b[_0x785120])&&(_0xdf59e6[_0x1938df[_0x785120]]=!(_0x1bfa71[_0x1938df[_0x785120]]=_0x5d52cc));

}if(_0x3277ce){
if(_0x7dd1e0||_0x9d2752){
if(_0x7dd1e0){
_0x114a2b=[];
for(_0x785120=_0xdf59e6['length'];
_0x785120--;
)(_0x5d52cc=_0xdf59e6[_0x785120])&&_0x114a2b['push'](_0x1bfa71[_0x785120]=_0x5d52cc);
_0x7dd1e0(null,_0xdf59e6=[],_0x114a2b,_0x203d3c);

}for(_0x785120=_0xdf59e6['length'];
_0x785120--;
)(_0x5d52cc=_0xdf59e6[_0x785120])&&-0x1<(_0x114a2b=_0x7dd1e0?_0x45ff28(_0x3277ce,_0x5d52cc):_0x835b53[_0x785120])&&(_0x3277ce[_0x114a2b]=!(_0x37b3cf[_0x114a2b]=_0x5d52cc));

}
}else _0xdf59e6=_0x196005(_0xdf59e6===_0x37b3cf?_0xdf59e6['splice'](_0x9fd42e,_0xdf59e6['length']):_0xdf59e6),_0x7dd1e0?_0x7dd1e0(null,_0x37b3cf,_0xdf59e6,_0x203d3c):_0x59d1c8['apply'](_0x37b3cf,_0xdf59e6);

});

},_0x118822=function(_0x44acf9){
var _0x34a4d2,_0x1afab3,_0x20dc23,_0x1c236a=_0x44acf9['length'],_0x4e9e5d=_0x4d5a89['relative'][_0x44acf9[0x0]['type']];
_0x1afab3=_0x4e9e5d||_0x4d5a89['relative']['\x20'];
for(var _0x1b3c2e=_0x4e9e5d?0x1:0x0,_0x5acfc5=_0x2d97f6(function(_0x4c6fb6){
return _0x4c6fb6===_0x34a4d2;

},_0x1afab3,!0x0),_0x3a224b=_0x2d97f6(function(_0x433036){
return-0x1<_0x45ff28(_0x34a4d2,_0x433036);

},_0x1afab3,!0x0),_0x257cf0=[function(_0x1beb1d,_0x16ca1a,_0x3b39e5){
_0x1beb1d=!_0x4e9e5d&&(_0x3b39e5||_0x16ca1a!==_0x501750)||((_0x34a4d2=_0x16ca1a)['nodeType']?_0x5acfc5(_0x1beb1d,_0x16ca1a,_0x3b39e5):_0x3a224b(_0x1beb1d,_0x16ca1a,_0x3b39e5));
return _0x34a4d2=null,_0x1beb1d;

}];
_0x1b3c2e<_0x1c236a;
_0x1b3c2e++)if(_0x1afab3=_0x4d5a89['relative'][_0x44acf9[_0x1b3c2e]['type']])_0x257cf0=[_0x2d97f6(_0x46c526(_0x257cf0),_0x1afab3)];
else{
if(_0x1afab3=_0x4d5a89['filter'][_0x44acf9[_0x1b3c2e]['type']]['apply'](null,_0x44acf9[_0x1b3c2e]['matches']),_0x1afab3[_0x28c1a8]){
for(_0x20dc23=++_0x1b3c2e;
_0x20dc23<_0x1c236a&&!_0x4d5a89['relative'][_0x44acf9[_0x20dc23]['type']];
_0x20dc23++);
return _0x4ead79(0x1<_0x1b3c2e&&_0x46c526(_0x257cf0),0x1<_0x1b3c2e&&_0x175779(_0x44acf9['slice'](0x0,_0x1b3c2e-0x1)['concat']({
'value':'\x20'===_0x44acf9[_0x1b3c2e-0x2]['type']?'*':''
}))['replace'](_0x5b8644,'$1'),_0x1afab3,_0x1b3c2e<_0x20dc23&&_0x118822(_0x44acf9['slice'](_0x1b3c2e,_0x20dc23)),_0x20dc23<_0x1c236a&&_0x118822(_0x44acf9=_0x44acf9['slice'](_0x20dc23)),_0x20dc23<_0x1c236a&&_0x175779(_0x44acf9));

}_0x257cf0['push'](_0x1afab3);

}return _0x46c526(_0x257cf0);

},_0x57fee7,_0x245d1f,_0x4d5a89,_0x138921,_0x36672a,_0x4cf28d,_0x51e42a,_0x2a777f,_0x501750,_0x2b1867,_0x46f7dd,_0x2d5ccd,_0x5d677b,_0x49324a,_0x522c1f,_0x38548e,_0x540b77,_0x3123c1,_0x793316,_0x28c1a8='sizzle'+0x1*new Date(),_0x531e9a=_0x4adc66['document'],_0x2cc924=0x0,_0x442efd=0x0,_0x525be0=_0x53505a(),_0x12f5dc=_0x53505a(),_0x14b745=_0x53505a(),_0x446417=function(_0xb428,_0x257bd0){
return _0xb428===_0x257bd0&&(_0x46f7dd=!0x0),0x0;

},_0x3a374f={

}['hasOwnProperty'],_0x402c50=[],_0x4deb9b=_0x402c50['pop'],_0x5bd517=_0x402c50['push'],_0x59d1c8=_0x402c50['push'],_0x7c43c7=_0x402c50['slice'],_0x45ff28=function(_0x531f5a,_0x37438f){
for(var _0x1c4d90=0x0,_0x4143e9=_0x531f5a['length'];
_0x1c4d90<_0x4143e9;
_0x1c4d90++)if(_0x531f5a[_0x1c4d90]===_0x37438f)return _0x1c4d90;
return-0x1;

},_0x18f6d6=/[\x20\t\r\n\f]+/g,_0x5b8644=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x1292b0=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x75ad75=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x50450f=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x54fd4c=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x3d25f0=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x22e8e0={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x1bb862=/^(?:input|select|textarea|button)$/i,_0x9645a6=/^h\d$/i,_0x5f4432=/^[^{
]+\{
\s*\[native \w/,_0x106993=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x57fe92=/[+~]/,_0x1e36cb=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x24848b=function(_0x1fb30b,_0x176383,_0x447ecf){
_0x1fb30b='0x'+_0x176383-0x10000;
return _0x1fb30b!==_0x1fb30b||_0x447ecf?_0x176383:0x0>_0x1fb30b?String['fromCharCode'](_0x1fb30b+0x10000):String['fromCharCode'](_0x1fb30b>>0xa|0xd800,0x3ff&_0x1fb30b|0xdc00);

},_0x30d0a4=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x133837=function(_0x12fd36,_0x189350){
return _0x189350?' '===_0x12fd36?'�':_0x12fd36['slice'](0x0,-0x1)+'\x5c'+_0x12fd36['charCodeAt'](_0x12fd36['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x12fd36;

},_0x1e481a=function(){
_0x2d5ccd();

},_0x329542=_0x2d97f6(function(_0x3f2ebc){
return!0x0===_0x3f2ebc['disabled']&&('form'in _0x3f2ebc||'label'in _0x3f2ebc);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x59d1c8['apply'](_0x402c50=_0x7c43c7['call'](_0x531e9a['childNodes']),_0x531e9a['childNodes']),_0x402c50[_0x531e9a['childNodes']['length']]['nodeType'];

}catch(_0x3cc2c9){
_0x59d1c8={
'apply':_0x402c50['length']?function(_0x16a86b,_0x480cb5){
_0x5bd517['apply'](_0x16a86b,_0x7c43c7['call'](_0x480cb5));

}:function(_0x3de085,_0x24536c){
for(var _0x18a503=_0x3de085['length'],_0x161bdb=0x0;
_0x3de085[_0x18a503++]=_0x24536c[_0x161bdb++];
);
_0x3de085['length']=_0x18a503-0x1;

}
};

}_0x245d1f=_0x424f8c['support']={

};
_0x36672a=_0x424f8c['isXML']=function(_0x22a002){
_0x22a002=_0x22a002&&(_0x22a002['ownerDocument']||_0x22a002)['documentElement'];
return!!_0x22a002&&'HTML'!==_0x22a002['nodeName'];

};
_0x2d5ccd=_0x424f8c['setDocument']=function(_0x3cde24){
var _0xe55e17,_0x21598e;
_0x3cde24=_0x3cde24?_0x3cde24['ownerDocument']||_0x3cde24:_0x531e9a;
return _0x3cde24!==_0x5d677b&&0x9===_0x3cde24['nodeType']&&_0x3cde24['documentElement']?(_0x5d677b=_0x3cde24,_0x49324a=_0x5d677b['documentElement'],_0x522c1f=!_0x36672a(_0x5d677b),_0x531e9a!==_0x5d677b&&(_0x21598e=_0x5d677b['defaultView'])&&_0x21598e['top']!==_0x21598e&&(_0x21598e['addEventListener']?_0x21598e['addEventListener']('unload',_0x1e481a,!0x1):_0x21598e['attachEvent']&&_0x21598e['attachEvent']('onunload',_0x1e481a)),_0x245d1f['attributes']=_0x2abe16(function(_0x1e2ff1){
return _0x1e2ff1['className']='i',!_0x1e2ff1['getAttribute']('className');

}),_0x245d1f['getElementsByTagName']=_0x2abe16(function(_0x16b031){
return _0x16b031['appendChild'](_0x5d677b['createComment']('')),!_0x16b031['getElementsByTagName']('*')['length'];

}),_0x245d1f['getElementsByClassName']=_0x5f4432['test'](_0x5d677b['getElementsByClassName']),_0x245d1f['getById']=_0x2abe16(function(_0x46d40d){
return _0x49324a['appendChild'](_0x46d40d)['id']=_0x28c1a8,!_0x5d677b['getElementsByName']||!_0x5d677b['getElementsByName'](_0x28c1a8)['length'];

}),_0x245d1f['getById']?(_0x4d5a89['filter']['ID']=function(_0x18ea11){
var _0x3920df=_0x18ea11['replace'](_0x1e36cb,_0x24848b);
return function(_0x404492){
return _0x404492['getAttribute']('id')===_0x3920df;

};

},_0x4d5a89['find']['ID']=function(_0x296ec9,_0x4f440c){
if('undefined'!=typeof _0x4f440c['getElementById']&&_0x522c1f){
var _0x28d5ac=_0x4f440c['getElementById'](_0x296ec9);
return _0x28d5ac?[_0x28d5ac]:[];

}
}):(_0x4d5a89['filter']['ID']=function(_0x5a1170){
var _0x57723c=_0x5a1170['replace'](_0x1e36cb,_0x24848b);
return function(_0x23fb29){
return(_0x23fb29='undefined'!=typeof _0x23fb29['getAttributeNode']&&_0x23fb29['getAttributeNode']('id'))&&_0x23fb29['value']===_0x57723c;

};

},_0x4d5a89['find']['ID']=function(_0x238449,_0xa4d507){
if('undefined'!=typeof _0xa4d507['getElementById']&&_0x522c1f){
var _0x743f2c,_0x47a154,_0xd0afed,_0x415d48=_0xa4d507['getElementById'](_0x238449);
if(_0x415d48){
if(_0x743f2c=_0x415d48['getAttributeNode']('id'),_0x743f2c&&_0x743f2c['value']===_0x238449)return[_0x415d48];
_0xd0afed=_0xa4d507['getElementsByName'](_0x238449);
for(_0x47a154=0x0;
_0x415d48=_0xd0afed[_0x47a154++];
)if(_0x743f2c=_0x415d48['getAttributeNode']('id'),_0x743f2c&&_0x743f2c['value']===_0x238449)return[_0x415d48];

}return[];

}
}),_0x4d5a89['find']['TAG']=_0x245d1f['getElementsByTagName']?function(_0x2f1e72,_0x2a0df7){
return'undefined'!=typeof _0x2a0df7['getElementsByTagName']?_0x2a0df7['getElementsByTagName'](_0x2f1e72):_0x245d1f['qsa']?_0x2a0df7['querySelectorAll'](_0x2f1e72):void 0x0;

}:function(_0x5f5440,_0x4d3b82){
var _0x52673,_0x3ae476=[],_0x1f0749=0x0,_0x1f3274=_0x4d3b82['getElementsByTagName'](_0x5f5440);
if('*'===_0x5f5440){
for(;
_0x52673=_0x1f3274[_0x1f0749++];
)0x1===_0x52673['nodeType']&&_0x3ae476['push'](_0x52673);
return _0x3ae476;

}return _0x1f3274;

},_0x4d5a89['find']['CLASS']=_0x245d1f['getElementsByClassName']&&function(_0x4f9ef4,_0x4a317a){
if('undefined'!=typeof _0x4a317a['getElementsByClassName']&&_0x522c1f)return _0x4a317a['getElementsByClassName'](_0x4f9ef4);

},_0x540b77=[],_0x38548e=[],(_0x245d1f['qsa']=_0x5f4432['test'](_0x5d677b['querySelectorAll']))&&(_0x2abe16(function(_0x3551a5){
_0x49324a['appendChild'](_0x3551a5)['innerHTML']='<a\x20id=\x27'+_0x28c1a8+'\x27></a><select\x20id=\x27'+_0x28c1a8+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x3551a5['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x38548e['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x3551a5['querySelectorAll']('[selected]')['length']||_0x38548e['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x3551a5['querySelectorAll']('[id~='+_0x28c1a8+'-]')['length']||_0x38548e['push']('~=');
_0x3551a5['querySelectorAll'](':checked')['length']||_0x38548e['push'](':checked');
_0x3551a5['querySelectorAll']('a#'+_0x28c1a8+'+*')['length']||_0x38548e['push']('.#.+[+~]');

}),_0x2abe16(function(_0xf1799d){
_0xf1799d['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x4d29a3=_0x5d677b['createElement']('input');
_0x4d29a3['setAttribute']('type','hidden');
_0xf1799d['appendChild'](_0x4d29a3)['setAttribute']('name','D');
_0xf1799d['querySelectorAll']('[name=d]')['length']&&_0x38548e['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0xf1799d['querySelectorAll'](':enabled')['length']&&_0x38548e['push'](':enabled',':disabled');
_0x49324a['appendChild'](_0xf1799d)['disabled']=!0x0;
0x2!==_0xf1799d['querySelectorAll'](':disabled')['length']&&_0x38548e['push'](':enabled',':disabled');
_0xf1799d['querySelectorAll']('*,:x');
_0x38548e['push'](',.*:');

})),(_0x245d1f['matchesSelector']=_0x5f4432['test'](_0x3123c1=_0x49324a['matches']||_0x49324a['webkitMatchesSelector']||_0x49324a['mozMatchesSelector']||_0x49324a['oMatchesSelector']||_0x49324a['msMatchesSelector']))&&_0x2abe16(function(_0x492070){
_0x245d1f['disconnectedMatch']=_0x3123c1['call'](_0x492070,'*');
_0x3123c1['call'](_0x492070,'[s!=\x27\x27]:x');
_0x540b77['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x38548e=_0x38548e['length']&&RegExp(_0x38548e['join']('|')),_0x540b77=_0x540b77['length']&&RegExp(_0x540b77['join']('|')),_0xe55e17=_0x5f4432['test'](_0x49324a['compareDocumentPosition']),_0x793316=_0xe55e17||_0x5f4432['test'](_0x49324a['contains'])?function(_0x3321ed,_0x4c0f4f){
var _0x22b0ff=0x9===_0x3321ed['nodeType']?_0x3321ed['documentElement']:_0x3321ed,_0x424e6a=_0x4c0f4f&&_0x4c0f4f['parentNode'];
return _0x3321ed===_0x424e6a||!(!_0x424e6a||0x1!==_0x424e6a['nodeType']||!(_0x22b0ff['contains']?_0x22b0ff['contains'](_0x424e6a):_0x3321ed['compareDocumentPosition']&&0x10&_0x3321ed['compareDocumentPosition'](_0x424e6a)));

}:function(_0x46cbfc,_0x3791df){
if(_0x3791df)for(;
_0x3791df=_0x3791df['parentNode'];
)if(_0x3791df===_0x46cbfc)return!0x0;
return!0x1;

},_0x446417=_0xe55e17?function(_0x9f5c7d,_0x141dfb){
if(_0x9f5c7d===_0x141dfb)return _0x46f7dd=!0x0,0x0;
var _0x1e9eb7=!_0x9f5c7d['compareDocumentPosition']-!_0x141dfb['compareDocumentPosition'];
return _0x1e9eb7?_0x1e9eb7:(_0x1e9eb7=(_0x9f5c7d['ownerDocument']||_0x9f5c7d)===(_0x141dfb['ownerDocument']||_0x141dfb)?_0x9f5c7d['compareDocumentPosition'](_0x141dfb):0x1,0x1&_0x1e9eb7||!_0x245d1f['sortDetached']&&_0x141dfb['compareDocumentPosition'](_0x9f5c7d)===_0x1e9eb7?_0x9f5c7d===_0x5d677b||_0x9f5c7d['ownerDocument']===_0x531e9a&&_0x793316(_0x531e9a,_0x9f5c7d)?-0x1:_0x141dfb===_0x5d677b||_0x141dfb['ownerDocument']===_0x531e9a&&_0x793316(_0x531e9a,_0x141dfb)?0x1:_0x2b1867?_0x45ff28(_0x2b1867,_0x9f5c7d)-_0x45ff28(_0x2b1867,_0x141dfb):0x0:0x4&_0x1e9eb7?-0x1:0x1);

}:function(_0x3cabb9,_0x3ff5a2){
if(_0x3cabb9===_0x3ff5a2)return _0x46f7dd=!0x0,0x0;
var _0x4ef967,_0x137c15=0x0;
_0x4ef967=_0x3cabb9['parentNode'];
var _0x587287=_0x3ff5a2['parentNode'],_0x52d60a=[_0x3cabb9],_0x454e3c=[_0x3ff5a2];
if(!_0x4ef967||!_0x587287)return _0x3cabb9===_0x5d677b?-0x1:_0x3ff5a2===_0x5d677b?0x1:_0x4ef967?-0x1:_0x587287?0x1:_0x2b1867?_0x45ff28(_0x2b1867,_0x3cabb9)-_0x45ff28(_0x2b1867,_0x3ff5a2):0x0;
if(_0x4ef967===_0x587287)return _0x207f3a(_0x3cabb9,_0x3ff5a2);
for(_0x4ef967=_0x3cabb9;
_0x4ef967=_0x4ef967['parentNode'];
)_0x52d60a['unshift'](_0x4ef967);
for(_0x4ef967=_0x3ff5a2;
_0x4ef967=_0x4ef967['parentNode'];
)_0x454e3c['unshift'](_0x4ef967);
for(;
_0x52d60a[_0x137c15]===_0x454e3c[_0x137c15];
)_0x137c15++;
return _0x137c15?_0x207f3a(_0x52d60a[_0x137c15],_0x454e3c[_0x137c15]):_0x52d60a[_0x137c15]===_0x531e9a?-0x1:_0x454e3c[_0x137c15]===_0x531e9a?0x1:0x0;

},_0x5d677b):_0x5d677b;

};
_0x424f8c['matches']=function(_0x3af67a,_0x36f71d){
return _0x424f8c(_0x3af67a,null,null,_0x36f71d);

};
_0x424f8c['matchesSelector']=function(_0x42b44b,_0x206980){
if((_0x42b44b['ownerDocument']||_0x42b44b)!==_0x5d677b&&_0x2d5ccd(_0x42b44b),_0x206980=_0x206980['replace'](_0x50450f,'=\x27$1\x27]'),_0x245d1f['matchesSelector']&&_0x522c1f&&!_0x14b745[_0x206980+'\x20']&&(!_0x540b77||!_0x540b77['test'](_0x206980))&&(!_0x38548e||!_0x38548e['test'](_0x206980)))try{
var _0x34b8d6=_0x3123c1['call'](_0x42b44b,_0x206980);
if(_0x34b8d6||_0x245d1f['disconnectedMatch']||_0x42b44b['document']&&0xb!==_0x42b44b['document']['nodeType'])return _0x34b8d6;

}catch(_0x735cd1){

}return 0x0<_0x424f8c(_0x206980,_0x5d677b,null,[_0x42b44b])['length'];

};
_0x424f8c['contains']=function(_0x2c04ae,_0x134741){
return(_0x2c04ae['ownerDocument']||_0x2c04ae)!==_0x5d677b&&_0x2d5ccd(_0x2c04ae),_0x793316(_0x2c04ae,_0x134741);

};
_0x424f8c['attr']=function(_0x100393,_0x19b022){
(_0x100393['ownerDocument']||_0x100393)!==_0x5d677b&&_0x2d5ccd(_0x100393);
var _0xd5f8ff=_0x4d5a89['attrHandle'][_0x19b022['toLowerCase']()],_0xd5f8ff=_0xd5f8ff&&_0x3a374f['call'](_0x4d5a89['attrHandle'],_0x19b022['toLowerCase']())?_0xd5f8ff(_0x100393,_0x19b022,!_0x522c1f):void 0x0;
return void 0x0!==_0xd5f8ff?_0xd5f8ff:_0x245d1f['attributes']||!_0x522c1f?_0x100393['getAttribute'](_0x19b022):(_0xd5f8ff=_0x100393['getAttributeNode'](_0x19b022))&&_0xd5f8ff['specified']?_0xd5f8ff['value']:null;

};
_0x424f8c['escape']=function(_0x14e32c){
return(_0x14e32c+'')['replace'](_0x30d0a4,_0x133837);

};
_0x424f8c['error']=function(_0x4f80a8){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x4f80a8);

};
_0x424f8c['uniqueSort']=function(_0x2a321e){
var _0x509643,_0x13c0bb=[],_0x3a31dc=0x0,_0x3ee2ad=0x0;
if(_0x46f7dd=!_0x245d1f['detectDuplicates'],_0x2b1867=!_0x245d1f['sortStable']&&_0x2a321e['slice'](0x0),_0x2a321e['sort'](_0x446417),_0x46f7dd){
for(;
_0x509643=_0x2a321e[_0x3ee2ad++];
)_0x509643===_0x2a321e[_0x3ee2ad]&&(_0x3a31dc=_0x13c0bb['push'](_0x3ee2ad));
for(;
_0x3a31dc--;
)_0x2a321e['splice'](_0x13c0bb[_0x3a31dc],0x1);

}return _0x2b1867=null,_0x2a321e;

};
_0x138921=_0x424f8c['getText']=function(_0x221c74){
var _0x24beb5,_0x44dd4c='',_0x5e880f=0x0;
if(_0x24beb5=_0x221c74['nodeType'])if(0x1===_0x24beb5||0x9===_0x24beb5||0xb===_0x24beb5){
if('string'==typeof _0x221c74['textContent'])return _0x221c74['textContent'];
for(_0x221c74=_0x221c74['firstChild'];
_0x221c74;
_0x221c74=_0x221c74['nextSibling'])_0x44dd4c+=_0x138921(_0x221c74);

}else{
if(0x3===_0x24beb5||0x4===_0x24beb5)return _0x221c74['nodeValue'];

}else for(;
_0x24beb5=_0x221c74[_0x5e880f++];
)_0x44dd4c+=_0x138921(_0x24beb5);
return _0x44dd4c;

};
_0x4d5a89=_0x424f8c['selectors']={
'cacheLength':0x32,'createPseudo':_0x190d94,'match':_0x22e8e0,'attrHandle':{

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
'ATTR':function(_0x4a3b47){
return _0x4a3b47[0x1]=_0x4a3b47[0x1]['replace'](_0x1e36cb,_0x24848b),_0x4a3b47[0x3]=(_0x4a3b47[0x3]||_0x4a3b47[0x4]||_0x4a3b47[0x5]||'')['replace'](_0x1e36cb,_0x24848b),'~='===_0x4a3b47[0x2]&&(_0x4a3b47[0x3]='\x20'+_0x4a3b47[0x3]+'\x20'),_0x4a3b47['slice'](0x0,0x4);

},'CHILD':function(_0x5a6a9f){
return _0x5a6a9f[0x1]=_0x5a6a9f[0x1]['toLowerCase'](),'nth'===_0x5a6a9f[0x1]['slice'](0x0,0x3)?(_0x5a6a9f[0x3]||_0x424f8c['error'](_0x5a6a9f[0x0]),_0x5a6a9f[0x4]=+(_0x5a6a9f[0x4]?_0x5a6a9f[0x5]+(_0x5a6a9f[0x6]||0x1):0x2*('even'===_0x5a6a9f[0x3]||'odd'===_0x5a6a9f[0x3])),_0x5a6a9f[0x5]=+(_0x5a6a9f[0x7]+_0x5a6a9f[0x8]||'odd'===_0x5a6a9f[0x3])):_0x5a6a9f[0x3]&&_0x424f8c['error'](_0x5a6a9f[0x0]),_0x5a6a9f;

},'PSEUDO':function(_0x263302){
var _0x45a4d3,_0x35ad17=!_0x263302[0x6]&&_0x263302[0x2];
return _0x22e8e0['CHILD']['test'](_0x263302[0x0])?null:(_0x263302[0x3]?_0x263302[0x2]=_0x263302[0x4]||_0x263302[0x5]||'':_0x35ad17&&_0x54fd4c['test'](_0x35ad17)&&(_0x45a4d3=_0x4cf28d(_0x35ad17,!0x0))&&(_0x45a4d3=_0x35ad17['indexOf'](')',_0x35ad17['length']-_0x45a4d3)-_0x35ad17['length'])&&(_0x263302[0x0]=_0x263302[0x0]['slice'](0x0,_0x45a4d3),_0x263302[0x2]=_0x35ad17['slice'](0x0,_0x45a4d3)),_0x263302['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x141e11){
var _0x56c5aa=_0x141e11['replace'](_0x1e36cb,_0x24848b)['toLowerCase']();
return'*'===_0x141e11?function(){
return!0x0;

}:function(_0x1a08be){
return _0x1a08be['nodeName']&&_0x1a08be['nodeName']['toLowerCase']()===_0x56c5aa;

};

},'CLASS':function(_0x45809d){
var _0x1f617c=_0x525be0[_0x45809d+'\x20'];
return _0x1f617c||(_0x1f617c=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x45809d+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x525be0(_0x45809d,function(_0x627495){
return _0x1f617c['test']('string'==typeof _0x627495['className']&&_0x627495['className']||'undefined'!=typeof _0x627495['getAttribute']&&_0x627495['getAttribute']('class')||'');

});

},'ATTR':function(_0x3c5515,_0x5122bb,_0x557d10){
return function(_0x4cd368){
_0x4cd368=_0x424f8c['attr'](_0x4cd368,_0x3c5515);
return null==_0x4cd368?'!='===_0x5122bb:!_0x5122bb||(_0x4cd368+='','='===_0x5122bb?_0x4cd368===_0x557d10:'!='===_0x5122bb?_0x4cd368!==_0x557d10:'^='===_0x5122bb?_0x557d10&&0x0===_0x4cd368['indexOf'](_0x557d10):'*='===_0x5122bb?_0x557d10&&-0x1<_0x4cd368['indexOf'](_0x557d10):'$='===_0x5122bb?_0x557d10&&_0x4cd368['slice'](-_0x557d10['length'])===_0x557d10:'~='===_0x5122bb?-0x1<('\x20'+_0x4cd368['replace'](_0x18f6d6,'\x20')+'\x20')['indexOf'](_0x557d10):'|='===_0x5122bb&&(_0x4cd368===_0x557d10||_0x4cd368['slice'](0x0,_0x557d10['length']+0x1)===_0x557d10+'-'));

};

},'CHILD':function(_0x4441f1,_0x46701f,_0x490c68,_0x3ddf76,_0x236c92){
var _0x518cc3='nth'!==_0x4441f1['slice'](0x0,0x3),_0x149607='last'!==_0x4441f1['slice'](-0x4),_0xc10af7='of-type'===_0x46701f;
return 0x1===_0x3ddf76&&0x0===_0x236c92?function(_0x57f6c0){
return!!_0x57f6c0['parentNode'];

}:function(_0x441a1d,_0x40c12b,_0xceaa42){
var _0x700adf,_0xeb4245,_0x4826a7,_0x54d125,_0x444657,_0xbd1fd0;
_0x40c12b=_0x518cc3!==_0x149607?'nextSibling':'previousSibling';
var _0x458db9=_0x441a1d['parentNode'],_0xe271b9=_0xc10af7&&_0x441a1d['nodeName']['toLowerCase']();
_0xceaa42=!_0xceaa42&&!_0xc10af7;
var _0x1d2f73=!0x1;
if(_0x458db9){
if(_0x518cc3){
for(;
_0x40c12b;
){
for(_0x54d125=_0x441a1d;
_0x54d125=_0x54d125[_0x40c12b];
)if(_0xc10af7?_0x54d125['nodeName']['toLowerCase']()===_0xe271b9:0x1===_0x54d125['nodeType'])return!0x1;
_0xbd1fd0=_0x40c12b='only'===_0x4441f1&&!_0xbd1fd0&&'nextSibling';

}return!0x0;

}if(_0xbd1fd0=[_0x149607?_0x458db9['firstChild']:_0x458db9['lastChild']],_0x149607&&_0xceaa42){
_0x54d125=_0x458db9;
_0x4826a7=_0x54d125[_0x28c1a8]||(_0x54d125[_0x28c1a8]={

});
_0xeb4245=_0x4826a7[_0x54d125['uniqueID']]||(_0x4826a7[_0x54d125['uniqueID']]={

});
_0x700adf=_0xeb4245[_0x4441f1]||[];
_0x1d2f73=(_0x444657=_0x700adf[0x0]===_0x2cc924&&_0x700adf[0x1])&&_0x700adf[0x2];
for(_0x54d125=_0x444657&&_0x458db9['childNodes'][_0x444657];
_0x54d125=++_0x444657&&_0x54d125&&_0x54d125[_0x40c12b]||(_0x1d2f73=_0x444657=0x0)||_0xbd1fd0['pop']();
)if(0x1===_0x54d125['nodeType']&&++_0x1d2f73&&_0x54d125===_0x441a1d){
_0xeb4245[_0x4441f1]=[_0x2cc924,_0x444657,_0x1d2f73];
break;

}
}else if(_0xceaa42&&(_0x54d125=_0x441a1d,_0x4826a7=_0x54d125[_0x28c1a8]||(_0x54d125[_0x28c1a8]={

}),_0xeb4245=_0x4826a7[_0x54d125['uniqueID']]||(_0x4826a7[_0x54d125['uniqueID']]={

}),_0x700adf=_0xeb4245[_0x4441f1]||[],_0x444657=_0x700adf[0x0]===_0x2cc924&&_0x700adf[0x1],_0x1d2f73=_0x444657),!0x1===_0x1d2f73)for(;
(_0x54d125=++_0x444657&&_0x54d125&&_0x54d125[_0x40c12b]||(_0x1d2f73=_0x444657=0x0)||_0xbd1fd0['pop']())&&(!(_0xc10af7?_0x54d125['nodeName']['toLowerCase']()===_0xe271b9:0x1===_0x54d125['nodeType'])||!++_0x1d2f73||!(_0xceaa42&&(_0x4826a7=_0x54d125[_0x28c1a8]||(_0x54d125[_0x28c1a8]={

}),_0xeb4245=_0x4826a7[_0x54d125['uniqueID']]||(_0x4826a7[_0x54d125['uniqueID']]={

}),_0xeb4245[_0x4441f1]=[_0x2cc924,_0x1d2f73]),_0x54d125===_0x441a1d));
);
return _0x1d2f73-=_0x236c92,_0x1d2f73===_0x3ddf76||0x0===_0x1d2f73%_0x3ddf76&&0x0<=_0x1d2f73/_0x3ddf76;

}
};

},'PSEUDO':function(_0x5176c6,_0x303648){
var _0x5dcce1,_0x50e862=_0x4d5a89['pseudos'][_0x5176c6]||_0x4d5a89['setFilters'][_0x5176c6['toLowerCase']()]||_0x424f8c['error']('unsupported\x20pseudo:\x20'+_0x5176c6);
return _0x50e862[_0x28c1a8]?_0x50e862(_0x303648):0x1<_0x50e862['length']?(_0x5dcce1=[_0x5176c6,_0x5176c6,'',_0x303648],_0x4d5a89['setFilters']['hasOwnProperty'](_0x5176c6['toLowerCase']())?_0x190d94(function(_0x2ec8b6,_0x2a06b2){
for(var _0x21e4f6,_0x1d6bbf=_0x50e862(_0x2ec8b6,_0x303648),_0x2dad37=_0x1d6bbf['length'];
_0x2dad37--;
)_0x21e4f6=_0x45ff28(_0x2ec8b6,_0x1d6bbf[_0x2dad37]),_0x2ec8b6[_0x21e4f6]=!(_0x2a06b2[_0x21e4f6]=_0x1d6bbf[_0x2dad37]);

}):function(_0x43eb29){
return _0x50e862(_0x43eb29,0x0,_0x5dcce1);

}):_0x50e862;

}
},'pseudos':{
'not':_0x190d94(function(_0x4cee09){
var _0x217f3a=[],_0x112d97=[],_0x3148c0=_0x51e42a(_0x4cee09['replace'](_0x5b8644,'$1'));
return _0x3148c0[_0x28c1a8]?_0x190d94(function(_0x2ed0d4,_0x4613ae,_0x4051dc,_0x3d8eea){
var _0x3a0020;
_0x4051dc=_0x3148c0(_0x2ed0d4,null,_0x3d8eea,[]);
for(_0x3d8eea=_0x2ed0d4['length'];
_0x3d8eea--;
)(_0x3a0020=_0x4051dc[_0x3d8eea])&&(_0x2ed0d4[_0x3d8eea]=!(_0x4613ae[_0x3d8eea]=_0x3a0020));

}):function(_0xf1293f,_0x36f225,_0x21a2eb){
return _0x217f3a[0x0]=_0xf1293f,_0x3148c0(_0x217f3a,null,_0x21a2eb,_0x112d97),_0x217f3a[0x0]=null,!_0x112d97['pop']();

};

}),'has':_0x190d94(function(_0x4099ed){
return function(_0x20647a){
return 0x0<_0x424f8c(_0x4099ed,_0x20647a)['length'];

};

}),'contains':_0x190d94(function(_0x10f4c1){
return _0x10f4c1=_0x10f4c1['replace'](_0x1e36cb,_0x24848b),function(_0x48acf9){
return-0x1<(_0x48acf9['textContent']||_0x48acf9['innerText']||_0x138921(_0x48acf9))['indexOf'](_0x10f4c1);

};

}),'lang':_0x190d94(function(_0x5a496b){
return _0x3d25f0['test'](_0x5a496b||'')||_0x424f8c['error']('unsupported\x20lang:\x20'+_0x5a496b),_0x5a496b=_0x5a496b['replace'](_0x1e36cb,_0x24848b)['toLowerCase'](),function(_0x47fbfd){
var _0x22ce1a;
do if(_0x22ce1a=_0x522c1f?_0x47fbfd['lang']:_0x47fbfd['getAttribute']('xml:lang')||_0x47fbfd['getAttribute']('lang'))return _0x22ce1a=_0x22ce1a['toLowerCase'](),_0x22ce1a===_0x5a496b||0x0===_0x22ce1a['indexOf'](_0x5a496b+'-');
while((_0x47fbfd=_0x47fbfd['parentNode'])&&0x1===_0x47fbfd['nodeType']);
return!0x1;

};

}),'target':function(_0x2fdafc){
var _0x5bac51=_0x4adc66['location']&&_0x4adc66['location']['hash'];
return _0x5bac51&&_0x5bac51['slice'](0x1)===_0x2fdafc['id'];

},'root':function(_0x3f73b2){
return _0x3f73b2===_0x49324a;

},'focus':function(_0x69ff8e){
return _0x69ff8e===_0x5d677b['activeElement']&&(!_0x5d677b['hasFocus']||_0x5d677b['hasFocus']())&&!(!_0x69ff8e['type']&&!_0x69ff8e['href']&&!~_0x69ff8e['tabIndex']);

},'enabled':_0x37a73b(!0x1),'disabled':_0x37a73b(!0x0),'checked':function(_0x1836dd){
var _0x42febb=_0x1836dd['nodeName']['toLowerCase']();
return'input'===_0x42febb&&!!_0x1836dd['checked']||'option'===_0x42febb&&!!_0x1836dd['selected'];

},'selected':function(_0x3dfcea){
return _0x3dfcea['parentNode']&&_0x3dfcea['parentNode']['selectedIndex'],!0x0===_0x3dfcea['selected'];

},'empty':function(_0x326283){
for(_0x326283=_0x326283['firstChild'];
_0x326283;
_0x326283=_0x326283['nextSibling'])if(0x6>_0x326283['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x44a5db){
return!_0x4d5a89['pseudos']['empty'](_0x44a5db);

},'header':function(_0x37e3e){
return _0x9645a6['test'](_0x37e3e['nodeName']);

},'input':function(_0x3a6d0a){
return _0x1bb862['test'](_0x3a6d0a['nodeName']);

},'button':function(_0x2a92e4){
var _0x2aa316=_0x2a92e4['nodeName']['toLowerCase']();
return'input'===_0x2aa316&&'button'===_0x2a92e4['type']||'button'===_0x2aa316;

},'text':function(_0x238c32){
var _0x14e766;
return'input'===_0x238c32['nodeName']['toLowerCase']()&&'text'===_0x238c32['type']&&(null==(_0x14e766=_0x238c32['getAttribute']('type'))||'text'===_0x14e766['toLowerCase']());

},'first':_0x44ab3c(function(){
return[0x0];

}),'last':_0x44ab3c(function(_0x1af9cd,_0x3e55fe){
return[_0x3e55fe-0x1];

}),'eq':_0x44ab3c(function(_0x4ba2ce,_0x3f4c8b,_0x1583ad){
return[0x0>_0x1583ad?_0x1583ad+_0x3f4c8b:_0x1583ad];

}),'even':_0x44ab3c(function(_0x5e3a45,_0x87add9){
for(var _0x224f3d=0x0;
_0x224f3d<_0x87add9;
_0x224f3d+=0x2)_0x5e3a45['push'](_0x224f3d);
return _0x5e3a45;

}),'odd':_0x44ab3c(function(_0x3c3337,_0x2c8df4){
for(var _0x822d62=0x1;
_0x822d62<_0x2c8df4;
_0x822d62+=0x2)_0x3c3337['push'](_0x822d62);
return _0x3c3337;

}),'lt':_0x44ab3c(function(_0x524203,_0x2d2ac0,_0x4e5033){
for(_0x2d2ac0=0x0>_0x4e5033?_0x4e5033+_0x2d2ac0:_0x4e5033;
0x0<=--_0x2d2ac0;
)_0x524203['push'](_0x2d2ac0);
return _0x524203;

}),'gt':_0x44ab3c(function(_0x4cb7cd,_0x39f3e9,_0x2a63d0){
for(_0x2a63d0=0x0>_0x2a63d0?_0x2a63d0+_0x39f3e9:_0x2a63d0;
++_0x2a63d0<_0x39f3e9;
)_0x4cb7cd['push'](_0x2a63d0);
return _0x4cb7cd;

})
}
};
_0x4d5a89['pseudos']['nth']=_0x4d5a89['pseudos']['eq'];
for(_0x57fee7 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x4d5a89['pseudos'][_0x57fee7]=_0x139e21(_0x57fee7);
for(_0x57fee7 in{
'submit':!0x0,'reset':!0x0
})_0x4d5a89['pseudos'][_0x57fee7]=_0x46a1ba(_0x57fee7);
_0x322beb['prototype']=_0x4d5a89['filters']=_0x4d5a89['pseudos'];
_0x4d5a89['setFilters']=new _0x322beb();
_0x4cf28d=_0x424f8c['tokenize']=function(_0x33252c,_0x148f5a){
var _0x531b92,_0x7d045d,_0x22d6c4,_0x5e495,_0x3cb6ff,_0x139918,_0x49ddf4;
if(_0x3cb6ff=_0x12f5dc[_0x33252c+'\x20'])return _0x148f5a?0x0:_0x3cb6ff['slice'](0x0);
_0x3cb6ff=_0x33252c;
_0x139918=[];
for(_0x49ddf4=_0x4d5a89['preFilter'];
_0x3cb6ff;
){
_0x531b92&&!(_0x7d045d=_0x1292b0['exec'](_0x3cb6ff))||(_0x7d045d&&(_0x3cb6ff=_0x3cb6ff['slice'](_0x7d045d[0x0]['length'])||_0x3cb6ff),_0x139918['push'](_0x22d6c4=[]));
_0x531b92=!0x1;
(_0x7d045d=_0x75ad75['exec'](_0x3cb6ff))&&(_0x531b92=_0x7d045d['shift'](),_0x22d6c4['push']({
'value':_0x531b92,'type':_0x7d045d[0x0]['replace'](_0x5b8644,'\x20')
}),_0x3cb6ff=_0x3cb6ff['slice'](_0x531b92['length']));
for(_0x5e495 in _0x4d5a89['filter'])!(_0x7d045d=_0x22e8e0[_0x5e495]['exec'](_0x3cb6ff))||_0x49ddf4[_0x5e495]&&!(_0x7d045d=_0x49ddf4[_0x5e495](_0x7d045d))||(_0x531b92=_0x7d045d['shift'](),_0x22d6c4['push']({
'value':_0x531b92,'type':_0x5e495,'matches':_0x7d045d
}),_0x3cb6ff=_0x3cb6ff['slice'](_0x531b92['length']));
if(!_0x531b92)break;

}return _0x148f5a?_0x3cb6ff['length']:_0x3cb6ff?_0x424f8c['error'](_0x33252c):_0x12f5dc(_0x33252c,_0x139918)['slice'](0x0);

};
_0x5aaecd=(_0x51e42a=_0x424f8c['compile']=function(_0x1a63f1,_0x59dd92){
var _0x3f7d95,_0x32642d=[],_0x2471b7=[],_0x715121=_0x14b745[_0x1a63f1+'\x20'];
if(!_0x715121){
_0x59dd92||(_0x59dd92=_0x4cf28d(_0x1a63f1));
for(_0x3f7d95=_0x59dd92['length'];
_0x3f7d95--;
)_0x715121=_0x118822(_0x59dd92[_0x3f7d95]),_0x715121[_0x28c1a8]?_0x32642d['push'](_0x715121):_0x2471b7['push'](_0x715121);
_0x3f7d95=_0x14b745;
var _0x48039d=0x0<_0x32642d['length'],_0x3eefd5=0x0<_0x2471b7['length'],_0x715121=function(_0x226b54,_0x3c4c43,_0x2a0c8b,_0x4218d8,_0x3acd48){
var _0x189d91,_0x50eb52,_0x2b7b8a,_0xc2e02a=0x0,_0x18c5e1='0',_0xbba1b9=_0x226b54&&[],_0xfacabd=[],_0x31aec5=_0x501750,_0x3e3960=_0x226b54||_0x3eefd5&&_0x4d5a89['find']['TAG']('*',_0x3acd48),_0x52ac29=_0x2cc924+=null==_0x31aec5?0x1:Math['random']()||0.1,_0x57923b=_0x3e3960['length'];
for(_0x3acd48&&(_0x501750=_0x3c4c43===_0x5d677b||_0x3c4c43||_0x3acd48);
_0x18c5e1!==_0x57923b&&null!=(_0x189d91=_0x3e3960[_0x18c5e1]);
_0x18c5e1++){
if(_0x3eefd5&&_0x189d91){
_0x50eb52=0x0;
for(_0x3c4c43||_0x189d91['ownerDocument']===_0x5d677b||(_0x2d5ccd(_0x189d91),_0x2a0c8b=!_0x522c1f);
_0x2b7b8a=_0x2471b7[_0x50eb52++];
)if(_0x2b7b8a(_0x189d91,_0x3c4c43||_0x5d677b,_0x2a0c8b)){
_0x4218d8['push'](_0x189d91);
break;

}_0x3acd48&&(_0x2cc924=_0x52ac29);

}_0x48039d&&((_0x189d91=!_0x2b7b8a&&_0x189d91)&&_0xc2e02a--,_0x226b54&&_0xbba1b9['push'](_0x189d91));

}if(_0xc2e02a+=_0x18c5e1,_0x48039d&&_0x18c5e1!==_0xc2e02a){
for(_0x50eb52=0x0;
_0x2b7b8a=_0x32642d[_0x50eb52++];
)_0x2b7b8a(_0xbba1b9,_0xfacabd,_0x3c4c43,_0x2a0c8b);
if(_0x226b54){
if(0x0<_0xc2e02a)for(;
_0x18c5e1--;
)_0xbba1b9[_0x18c5e1]||_0xfacabd[_0x18c5e1]||(_0xfacabd[_0x18c5e1]=_0x4deb9b['call'](_0x4218d8));
_0xfacabd=_0x196005(_0xfacabd);

}_0x59d1c8['apply'](_0x4218d8,_0xfacabd);
_0x3acd48&&!_0x226b54&&0x0<_0xfacabd['length']&&0x1<_0xc2e02a+_0x32642d['length']&&_0x424f8c['uniqueSort'](_0x4218d8);

}return _0x3acd48&&(_0x2cc924=_0x52ac29,_0x501750=_0x31aec5),_0xbba1b9;

},_0x715121=_0x48039d?_0x190d94(_0x715121):_0x715121,_0x715121=_0x3f7d95(_0x1a63f1,_0x715121);
_0x715121['selector']=_0x1a63f1;

}return _0x715121;

},_0x2a777f=_0x424f8c['select']=function(_0x3fca2f,_0x2a1a36,_0xcbd58f,_0x2b7805){
var _0xb92303,_0x25575f,_0x3ced99,_0x146907,_0x39160b,_0x202cd3='function'==typeof _0x3fca2f&&_0x3fca2f,_0x35aeaf=!_0x2b7805&&_0x4cf28d(_0x3fca2f=_0x202cd3['selector']||_0x3fca2f);
if(_0xcbd58f=_0xcbd58f||[],0x1===_0x35aeaf['length']){
if(_0x25575f=_0x35aeaf[0x0]=_0x35aeaf[0x0]['slice'](0x0),0x2<_0x25575f['length']&&'ID'===(_0x3ced99=_0x25575f[0x0])['type']&&0x9===_0x2a1a36['nodeType']&&_0x522c1f&&_0x4d5a89['relative'][_0x25575f[0x1]['type']]){
if(_0x2a1a36=(_0x4d5a89['find']['ID'](_0x3ced99['matches'][0x0]['replace'](_0x1e36cb,_0x24848b),_0x2a1a36)||[])[0x0],!_0x2a1a36)return _0xcbd58f;
_0x202cd3&&(_0x2a1a36=_0x2a1a36['parentNode']);
_0x3fca2f=_0x3fca2f['slice'](_0x25575f['shift']()['value']['length']);

}for(_0xb92303=_0x22e8e0['needsContext']['test'](_0x3fca2f)?0x0:_0x25575f['length'];
_0xb92303--&&!(_0x3ced99=_0x25575f[_0xb92303],_0x4d5a89['relative'][_0x146907=_0x3ced99['type']]);
)if((_0x39160b=_0x4d5a89['find'][_0x146907])&&(_0x2b7805=_0x39160b(_0x3ced99['matches'][0x0]['replace'](_0x1e36cb,_0x24848b),_0x57fe92['test'](_0x25575f[0x0]['type'])&&_0x17d5f0(_0x2a1a36['parentNode'])||_0x2a1a36))){
if(_0x25575f['splice'](_0xb92303,0x1),_0x3fca2f=_0x2b7805['length']&&_0x175779(_0x25575f),!_0x3fca2f)return _0x59d1c8['apply'](_0xcbd58f,_0x2b7805),_0xcbd58f;
break;

}
}return(_0x202cd3||_0x51e42a(_0x3fca2f,_0x35aeaf))(_0x2b7805,_0x2a1a36,!_0x522c1f,_0xcbd58f,!_0x2a1a36||_0x57fe92['test'](_0x3fca2f)&&_0x17d5f0(_0x2a1a36['parentNode'])||_0x2a1a36),_0xcbd58f;

},_0x245d1f['sortStable']=_0x28c1a8['split']('')['sort'](_0x446417)['join']('')===_0x28c1a8,_0x245d1f['detectDuplicates']=!!_0x46f7dd,_0x2d5ccd(),_0x245d1f['sortDetached']=_0x2abe16(function(_0x5b3604){
return 0x1&_0x5b3604['compareDocumentPosition'](_0x5d677b['createElement']('fieldset'));

}),_0x2abe16(function(_0x57016b){
return _0x57016b['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x57016b['firstChild']['getAttribute']('href');

})||_0x547310('type|href|height|width',function(_0x3b0e27,_0x342d5b,_0x40ac7a){
if(!_0x40ac7a)return _0x3b0e27['getAttribute'](_0x342d5b,'type'===_0x342d5b['toLowerCase']()?0x1:0x2);

}),_0x245d1f['attributes']&&_0x2abe16(function(_0x5ad038){
return _0x5ad038['innerHTML']='<input/>',_0x5ad038['firstChild']['setAttribute']('value',''),''===_0x5ad038['firstChild']['getAttribute']('value');

})||_0x547310('value',function(_0x4ab583,_0x5d8dd1,_0x2b3ade){
if(!_0x2b3ade&&'input'===_0x4ab583['nodeName']['toLowerCase']())return _0x4ab583['defaultValue'];

}),_0x2abe16(function(_0x456a90){
return null==_0x456a90['getAttribute']('disabled');

})||_0x547310('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x392ec9,_0x256b52,_0x27231f){
var _0x142bf6;
if(!_0x27231f)return!0x0===_0x392ec9[_0x256b52]?_0x256b52['toLowerCase']():(_0x142bf6=_0x392ec9['getAttributeNode'](_0x256b52))&&_0x142bf6['specified']?_0x142bf6['value']:null;

}),_0x424f8c);
_0x18c7cc['find']=_0x5aaecd;
_0x18c7cc['expr']=_0x5aaecd['selectors'];
_0x18c7cc['expr'][':']=_0x18c7cc['expr']['pseudos'];
_0x18c7cc['uniqueSort']=_0x18c7cc['unique']=_0x5aaecd['uniqueSort'];
_0x18c7cc['text']=_0x5aaecd['getText'];
_0x18c7cc['isXMLDoc']=_0x5aaecd['isXML'];
_0x18c7cc['contains']=_0x5aaecd['contains'];
_0x18c7cc['escapeSelector']=_0x5aaecd['escape'];
var _0x559464=function(_0x3e9820,_0x28e55e,_0x3ebc84){
for(var _0x47bb12=[],_0x4de87d=void 0x0!==_0x3ebc84;
(_0x3e9820=_0x3e9820[_0x28e55e])&&0x9!==_0x3e9820['nodeType'];
)if(0x1===_0x3e9820['nodeType']){
if(_0x4de87d&&_0x18c7cc(_0x3e9820)['is'](_0x3ebc84))break;
_0x47bb12['push'](_0x3e9820);

}return _0x47bb12;

},_0x5e37a0=function(_0xa5849c,_0x1d45e4){
for(var _0x377a25=[];
_0xa5849c;
_0xa5849c=_0xa5849c['nextSibling'])0x1===_0xa5849c['nodeType']&&_0xa5849c!==_0x1d45e4&&_0x377a25['push'](_0xa5849c);
return _0x377a25;

},_0x50b9be=_0x18c7cc['expr']['match']['needsContext'],_0x266d4f=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x584b3b=/^.[^:#\[\.,]*$/;
_0x18c7cc['filter']=function(_0x4cd58f,_0x512e91,_0x3f7906){
var _0x20636f=_0x512e91[0x0];
return _0x3f7906&&(_0x4cd58f=':not('+_0x4cd58f+')'),0x1===_0x512e91['length']&&0x1===_0x20636f['nodeType']?_0x18c7cc['find']['matchesSelector'](_0x20636f,_0x4cd58f)?[_0x20636f]:[]:_0x18c7cc['find']['matches'](_0x4cd58f,_0x18c7cc['grep'](_0x512e91,function(_0x4a370e){
return 0x1===_0x4a370e['nodeType'];

}));

};
_0x18c7cc['fn']['extend']({
'find':function(_0x5beca2){
var _0x10f408,_0x386bba,_0x3acedb=this['length'],_0x1e1f88=this;
if('string'!=typeof _0x5beca2)return this['pushStack'](_0x18c7cc(_0x5beca2)['filter'](function(){
for(_0x10f408=0x0;
_0x10f408<_0x3acedb;
_0x10f408++)if(_0x18c7cc['contains'](_0x1e1f88[_0x10f408],this))return!0x0;

}));
_0x386bba=this['pushStack']([]);
for(_0x10f408=0x0;
_0x10f408<_0x3acedb;
_0x10f408++)_0x18c7cc['find'](_0x5beca2,_0x1e1f88[_0x10f408],_0x386bba);
return 0x1<_0x3acedb?_0x18c7cc['uniqueSort'](_0x386bba):_0x386bba;

},'filter':function(_0x186298){
return this['pushStack'](_0x53e427(this,_0x186298||[],!0x1));

},'not':function(_0x35c6e9){
return this['pushStack'](_0x53e427(this,_0x35c6e9||[],!0x0));

},'is':function(_0x6ed552){
return!!_0x53e427(this,'string'==typeof _0x6ed552&&_0x50b9be['test'](_0x6ed552)?_0x18c7cc(_0x6ed552):_0x6ed552||[],!0x1)['length'];

}
});
var _0x314889,_0x5b5d1f=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x18c7cc['fn']['init']=function(_0x56f164,_0x4bbcef,_0x5612f1){
var _0x2722ea,_0x3c0e01;
if(!_0x56f164)return this;
if(_0x5612f1=_0x5612f1||_0x314889,'string'==typeof _0x56f164){
if(_0x2722ea='<'===_0x56f164[0x0]&&'>'===_0x56f164[_0x56f164['length']-0x1]&&0x3<=_0x56f164['length']?[null,_0x56f164,null]:_0x5b5d1f['exec'](_0x56f164),!_0x2722ea||!_0x2722ea[0x1]&&_0x4bbcef)return!_0x4bbcef||_0x4bbcef['jquery']?(_0x4bbcef||_0x5612f1)['find'](_0x56f164):this['constructor'](_0x4bbcef)['find'](_0x56f164);
if(_0x2722ea[0x1]){
if(_0x4bbcef=_0x4bbcef instanceof _0x18c7cc?_0x4bbcef[0x0]:_0x4bbcef,_0x18c7cc['merge'](this,_0x18c7cc['parseHTML'](_0x2722ea[0x1],_0x4bbcef&&_0x4bbcef['nodeType']?_0x4bbcef['ownerDocument']||_0x4bbcef:_0x4b64eb,!0x0)),_0x266d4f['test'](_0x2722ea[0x1])&&_0x18c7cc['isPlainObject'](_0x4bbcef))for(_0x2722ea in _0x4bbcef)_0x18c7cc['isFunction'](this[_0x2722ea])?this[_0x2722ea](_0x4bbcef[_0x2722ea]):this['attr'](_0x2722ea,_0x4bbcef[_0x2722ea]);
return this;

}return _0x3c0e01=_0x4b64eb['getElementById'](_0x2722ea[0x2]),_0x3c0e01&&(this[0x0]=_0x3c0e01,this['length']=0x1),this;

}return _0x56f164['nodeType']?(this[0x0]=_0x56f164,this['length']=0x1,this):_0x18c7cc['isFunction'](_0x56f164)?void 0x0!==_0x5612f1['ready']?_0x5612f1['ready'](_0x56f164):_0x56f164(_0x18c7cc):_0x18c7cc['makeArray'](_0x56f164,this);

})['prototype']=_0x18c7cc['fn'];
_0x314889=_0x18c7cc(_0x4b64eb);
var _0x339fb5=/^(?:parents|prev(?:Until|All))/,_0x5af680={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x18c7cc['fn']['extend']({
'has':function(_0x39b6d2){
var _0x571f07=_0x18c7cc(_0x39b6d2,this),_0x23d612=_0x571f07['length'];
return this['filter'](function(){
for(var _0x2c7029=0x0;
_0x2c7029<_0x23d612;
_0x2c7029++)if(_0x18c7cc['contains'](this,_0x571f07[_0x2c7029]))return!0x0;

});

},'closest':function(_0x28b9b8,_0xb584c0){
var _0x1dd9b5,_0x75a84a=0x0,_0x50e037=this['length'],_0x1404cb=[],_0x2218d5='string'!=typeof _0x28b9b8&&_0x18c7cc(_0x28b9b8);
if(!_0x50b9be['test'](_0x28b9b8))for(;
_0x75a84a<_0x50e037;
_0x75a84a++)for(_0x1dd9b5=this[_0x75a84a];
_0x1dd9b5&&_0x1dd9b5!==_0xb584c0;
_0x1dd9b5=_0x1dd9b5['parentNode'])if(0xb>_0x1dd9b5['nodeType']&&(_0x2218d5?-0x1<_0x2218d5['index'](_0x1dd9b5):0x1===_0x1dd9b5['nodeType']&&_0x18c7cc['find']['matchesSelector'](_0x1dd9b5,_0x28b9b8))){
_0x1404cb['push'](_0x1dd9b5);
break;

}return this['pushStack'](0x1<_0x1404cb['length']?_0x18c7cc['uniqueSort'](_0x1404cb):_0x1404cb);

},'index':function(_0x508c1f){
return _0x508c1f?'string'==typeof _0x508c1f?_0x1f0260['call'](_0x18c7cc(_0x508c1f),this[0x0]):_0x1f0260['call'](this,_0x508c1f['jquery']?_0x508c1f[0x0]:_0x508c1f):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x503f41,_0x5a1c1e){
return this['pushStack'](_0x18c7cc['uniqueSort'](_0x18c7cc['merge'](this['get'](),_0x18c7cc(_0x503f41,_0x5a1c1e))));

},'addBack':function(_0x28844e){
return this['add'](null==_0x28844e?this['prevObject']:this['prevObject']['filter'](_0x28844e));

}
});
_0x18c7cc['each']({
'parent':function(_0x1ae433){
return(_0x1ae433=_0x1ae433['parentNode'])&&0xb!==_0x1ae433['nodeType']?_0x1ae433:null;

},'parents':function(_0x46730d){
return _0x559464(_0x46730d,'parentNode');

},'parentsUntil':function(_0x575d5f,_0x34dc04,_0x548b3f){
return _0x559464(_0x575d5f,'parentNode',_0x548b3f);

},'next':function(_0x4c820e){
return _0x5f5d24(_0x4c820e,'nextSibling');

},'prev':function(_0x1fc652){
return _0x5f5d24(_0x1fc652,'previousSibling');

},'nextAll':function(_0x367ed0){
return _0x559464(_0x367ed0,'nextSibling');

},'prevAll':function(_0x239dc0){
return _0x559464(_0x239dc0,'previousSibling');

},'nextUntil':function(_0x3310ac,_0x9d9268,_0x152bef){
return _0x559464(_0x3310ac,'nextSibling',_0x152bef);

},'prevUntil':function(_0x473361,_0xc301ae,_0x1db3e1){
return _0x559464(_0x473361,'previousSibling',_0x1db3e1);

},'siblings':function(_0x36f097){
return _0x5e37a0((_0x36f097['parentNode']||{

})['firstChild'],_0x36f097);

},'children':function(_0x3b6451){
return _0x5e37a0(_0x3b6451['firstChild']);

},'contents':function(_0x448cc3){
return _0x27c740(_0x448cc3,'iframe')?_0x448cc3['contentDocument']:(_0x27c740(_0x448cc3,'template')&&(_0x448cc3=_0x448cc3['content']||_0x448cc3),_0x18c7cc['merge']([],_0x448cc3['childNodes']));

}
},function(_0xf60c6,_0x5c1871){
_0x18c7cc['fn'][_0xf60c6]=function(_0x4f9f5a,_0x467e53){
var _0x289641=_0x18c7cc['map'](this,_0x5c1871,_0x4f9f5a);
return'Until'!==_0xf60c6['slice'](-0x5)&&(_0x467e53=_0x4f9f5a),_0x467e53&&'string'==typeof _0x467e53&&(_0x289641=_0x18c7cc['filter'](_0x467e53,_0x289641)),0x1<this['length']&&(_0x5af680[_0xf60c6]||_0x18c7cc['uniqueSort'](_0x289641),_0x339fb5['test'](_0xf60c6)&&_0x289641['reverse']()),this['pushStack'](_0x289641);

};

});
var _0x22de04=/[^\x20\t\r\n\f]+/g;
_0x18c7cc['Callbacks']=function(_0x2e80b2){
var _0x38042c;
if('string'==typeof _0x2e80b2){
var _0x3b54f8={

};
_0x38042c=(_0x18c7cc['each'](_0x2e80b2['match'](_0x22de04)||[],function(_0x1e8073,_0x4834f3){
_0x3b54f8[_0x4834f3]=!0x0;

}),_0x3b54f8);

}else _0x38042c=_0x18c7cc['extend']({

},_0x2e80b2);
_0x2e80b2=_0x38042c;
var _0x4fa5a5,_0x6e9072,_0x2b0e2f,_0x40c01e,_0x409d8d=[],_0x1c1cfe=[],_0x250741=-0x1,_0x2c6451=function(){
_0x40c01e=_0x40c01e||_0x2e80b2['once'];
for(_0x2b0e2f=_0x4fa5a5=!0x0;
_0x1c1cfe['length'];
_0x250741=-0x1)for(_0x6e9072=_0x1c1cfe['shift']();
++_0x250741<_0x409d8d['length'];
)!0x1===_0x409d8d[_0x250741]['apply'](_0x6e9072[0x0],_0x6e9072[0x1])&&_0x2e80b2['stopOnFalse']&&(_0x250741=_0x409d8d['length'],_0x6e9072=!0x1);
_0x2e80b2['memory']||(_0x6e9072=!0x1);
_0x4fa5a5=!0x1;
_0x40c01e&&(_0x409d8d=_0x6e9072?[]:'');

},_0x2664e9={
'add':function(){
return _0x409d8d&&(_0x6e9072&&!_0x4fa5a5&&(_0x250741=_0x409d8d['length']-0x1,_0x1c1cfe['push'](_0x6e9072)),function _0x38e9ad(_0x1df252){
_0x18c7cc['each'](_0x1df252,function(_0x4986fa,_0x198c7f){
_0x18c7cc['isFunction'](_0x198c7f)?_0x2e80b2['unique']&&_0x2664e9['has'](_0x198c7f)||_0x409d8d['push'](_0x198c7f):_0x198c7f&&_0x198c7f['length']&&'string'!==_0x18c7cc['type'](_0x198c7f)&&_0x38e9ad(_0x198c7f);

});

}(arguments),_0x6e9072&&!_0x4fa5a5&&_0x2c6451()),this;

},'remove':function(){
return _0x18c7cc['each'](arguments,function(_0x6c33f2,_0x5b35f0){
for(var _0x58b00f;
-0x1<(_0x58b00f=_0x18c7cc['inArray'](_0x5b35f0,_0x409d8d,_0x58b00f));
)_0x409d8d['splice'](_0x58b00f,0x1),_0x58b00f<=_0x250741&&_0x250741--;

}),this;

},'has':function(_0x54f243){
return _0x54f243?-0x1<_0x18c7cc['inArray'](_0x54f243,_0x409d8d):0x0<_0x409d8d['length'];

},'empty':function(){
return _0x409d8d&&(_0x409d8d=[]),this;

},'disable':function(){
return _0x40c01e=_0x1c1cfe=[],_0x409d8d=_0x6e9072='',this;

},'disabled':function(){
return!_0x409d8d;

},'lock':function(){
return _0x40c01e=_0x1c1cfe=[],_0x6e9072||_0x4fa5a5||(_0x409d8d=_0x6e9072=''),this;

},'locked':function(){
return!!_0x40c01e;

},'fireWith':function(_0x17987f,_0x656bfa){
return _0x40c01e||(_0x656bfa=_0x656bfa||[],_0x656bfa=[_0x17987f,_0x656bfa['slice']?_0x656bfa['slice']():_0x656bfa],_0x1c1cfe['push'](_0x656bfa),_0x4fa5a5||_0x2c6451()),this;

},'fire':function(){
return _0x2664e9['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x2b0e2f;

}
};
return _0x2664e9;

};
_0x18c7cc['extend']({
'Deferred':function(_0x309db8){
var _0x1f4586=[['notify','progress',_0x18c7cc['Callbacks']('memory'),_0x18c7cc['Callbacks']('memory'),0x2],['resolve','done',_0x18c7cc['Callbacks']('once\x20memory'),_0x18c7cc['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x18c7cc['Callbacks']('once\x20memory'),_0x18c7cc['Callbacks']('once\x20memory'),0x1,'rejected']],_0x337cac='pending',_0x1fcec1={
'state':function(){
return _0x337cac;

},'always':function(){
return _0x590904['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x277e85){
return _0x1fcec1['then'](null,_0x277e85);

},'pipe':function(){
var _0x1631fd=arguments;
return _0x18c7cc['Deferred'](function(_0x102dce){
_0x18c7cc['each'](_0x1f4586,function(_0x247217,_0xdff91){
var _0x5a628e=_0x18c7cc['isFunction'](_0x1631fd[_0xdff91[0x4]])&&_0x1631fd[_0xdff91[0x4]];
_0x590904[_0xdff91[0x1]](function(){
var _0x27f234=_0x5a628e&&_0x5a628e['apply'](this,arguments);
_0x27f234&&_0x18c7cc['isFunction'](_0x27f234['promise'])?_0x27f234['promise']()['progress'](_0x102dce['notify'])['done'](_0x102dce['resolve'])['fail'](_0x102dce['reject']):_0x102dce[_0xdff91[0x0]+'With'](this,_0x5a628e?[_0x27f234]:arguments);

});

});
_0x1631fd=null;

})['promise']();

},'then':function(_0x327e8e,_0x4a4416,_0x1e85a6){
function _0x536aa1(_0x58b685,_0x42e63c,_0x3aacaf,_0x1f4e10){
return function(){
var _0x5492e4=this,_0x24f0f6=arguments,_0x34d9c9=function(){
var _0xfdb97c,_0xd69c6d;
if(!(_0x58b685<_0x3ab071)){
if(_0xfdb97c=_0x3aacaf['apply'](_0x5492e4,_0x24f0f6),_0xfdb97c===_0x42e63c['promise']())throw new TypeError('Thenable\x20self-resolution');
_0xd69c6d=_0xfdb97c&&('object'==typeof _0xfdb97c||'function'==typeof _0xfdb97c)&&_0xfdb97c['then'];
_0x18c7cc['isFunction'](_0xd69c6d)?_0x1f4e10?_0xd69c6d['call'](_0xfdb97c,_0x536aa1(_0x3ab071,_0x42e63c,_0x12c64c,_0x1f4e10),_0x536aa1(_0x3ab071,_0x42e63c,_0x41ac16,_0x1f4e10)):(_0x3ab071++,_0xd69c6d['call'](_0xfdb97c,_0x536aa1(_0x3ab071,_0x42e63c,_0x12c64c,_0x1f4e10),_0x536aa1(_0x3ab071,_0x42e63c,_0x41ac16,_0x1f4e10),_0x536aa1(_0x3ab071,_0x42e63c,_0x12c64c,_0x42e63c['notifyWith']))):(_0x3aacaf!==_0x12c64c&&(_0x5492e4=void 0x0,_0x24f0f6=[_0xfdb97c]),(_0x1f4e10||_0x42e63c['resolveWith'])(_0x5492e4,_0x24f0f6));

}
},_0x511953=_0x1f4e10?_0x34d9c9:function(){
try{
_0x34d9c9();

}catch(_0x1d14bd){
_0x18c7cc['Deferred']['exceptionHook']&&_0x18c7cc['Deferred']['exceptionHook'](_0x1d14bd,_0x511953['stackTrace']),_0x58b685+0x1>=_0x3ab071&&(_0x3aacaf!==_0x41ac16&&(_0x5492e4=void 0x0,_0x24f0f6=[_0x1d14bd]),_0x42e63c['rejectWith'](_0x5492e4,_0x24f0f6));

}
};
_0x58b685?_0x511953():(_0x18c7cc['Deferred']['getStackHook']&&(_0x511953['stackTrace']=_0x18c7cc['Deferred']['getStackHook']()),_0x5babea['setTimeout'](_0x511953));

};

}var _0x3ab071=0x0;
return _0x18c7cc['Deferred'](function(_0xd10b36){
_0x1f4586[0x0][0x3]['add'](_0x536aa1(0x0,_0xd10b36,_0x18c7cc['isFunction'](_0x1e85a6)?_0x1e85a6:_0x12c64c,_0xd10b36['notifyWith']));
_0x1f4586[0x1][0x3]['add'](_0x536aa1(0x0,_0xd10b36,_0x18c7cc['isFunction'](_0x327e8e)?_0x327e8e:_0x12c64c));
_0x1f4586[0x2][0x3]['add'](_0x536aa1(0x0,_0xd10b36,_0x18c7cc['isFunction'](_0x4a4416)?_0x4a4416:_0x41ac16));

})['promise']();

},'promise':function(_0x4bb329){
return null!=_0x4bb329?_0x18c7cc['extend'](_0x4bb329,_0x1fcec1):_0x1fcec1;

}
},_0x590904={

};
return _0x18c7cc['each'](_0x1f4586,function(_0x5e8abd,_0x338783){
var _0x197dc9=_0x338783[0x2],_0x3fe70f=_0x338783[0x5];
_0x1fcec1[_0x338783[0x1]]=_0x197dc9['add'];
_0x3fe70f&&_0x197dc9['add'](function(){
_0x337cac=_0x3fe70f;

},_0x1f4586[0x3-_0x5e8abd][0x2]['disable'],_0x1f4586[0x0][0x2]['lock']);
_0x197dc9['add'](_0x338783[0x3]['fire']);
_0x590904[_0x338783[0x0]]=function(){
return _0x590904[_0x338783[0x0]+'With'](this===_0x590904?void 0x0:this,arguments),this;

};
_0x590904[_0x338783[0x0]+'With']=_0x197dc9['fireWith'];

}),_0x1fcec1['promise'](_0x590904),_0x309db8&&_0x309db8['call'](_0x590904,_0x590904),_0x590904;

},'when':function(_0x198150){
var _0x46255a=arguments['length'],_0x2cf568=_0x46255a,_0x38875f=Array(_0x2cf568),_0x249123=_0x219216['call'](arguments),_0x3193dd=_0x18c7cc['Deferred'](),_0x3c16ee=function(_0xd2293d){
return function(_0x433e97){
_0x38875f[_0xd2293d]=this;
_0x249123[_0xd2293d]=0x1<arguments['length']?_0x219216['call'](arguments):_0x433e97;
--_0x46255a||_0x3193dd['resolveWith'](_0x38875f,_0x249123);

};

};
if(0x1>=_0x46255a&&(_0x5dd197(_0x198150,_0x3193dd['done'](_0x3c16ee(_0x2cf568))['resolve'],_0x3193dd['reject'],!_0x46255a),'pending'===_0x3193dd['state']()||_0x18c7cc['isFunction'](_0x249123[_0x2cf568]&&_0x249123[_0x2cf568]['then'])))return _0x3193dd['then']();
for(;
_0x2cf568--;
)_0x5dd197(_0x249123[_0x2cf568],_0x3c16ee(_0x2cf568),_0x3193dd['reject']);
return _0x3193dd['promise']();

}
});
var _0x956b49=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x18c7cc['Deferred']['exceptionHook']=function(_0x4fea35,_0x25388d){
_0x5babea['console']&&_0x5babea['console']['warn']&&_0x4fea35&&_0x956b49['test'](_0x4fea35['name'])&&_0x5babea['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4fea35['message'],_0x4fea35['stack'],_0x25388d);

};
_0x18c7cc['readyException']=function(_0x308784){
_0x5babea['setTimeout'](function(){
throw _0x308784;

});

};
var _0x387e1a=_0x18c7cc['Deferred']();
_0x18c7cc['fn']['ready']=function(_0x3e1500){
return _0x387e1a['then'](_0x3e1500)['catch'](function(_0x5e0206){
_0x18c7cc['readyException'](_0x5e0206);

}),this;

};
_0x18c7cc['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x237b2a){
(!0x0===_0x237b2a?--_0x18c7cc['readyWait']:_0x18c7cc['isReady'])||(_0x18c7cc['isReady']=!0x0,!0x0!==_0x237b2a&&0x0<--_0x18c7cc['readyWait']||_0x387e1a['resolveWith'](_0x4b64eb,[_0x18c7cc]));

}
});
_0x18c7cc['ready']['then']=_0x387e1a['then'];
'complete'===_0x4b64eb['readyState']||'loading'!==_0x4b64eb['readyState']&&!_0x4b64eb['documentElement']['doScroll']?_0x5babea['setTimeout'](_0x18c7cc['ready']):(_0x4b64eb['addEventListener']('DOMContentLoaded',_0x35fb17),_0x5babea['addEventListener']('load',_0x35fb17));
var _0x39234d=function(_0x5a7619,_0x5a27eb,_0x400167,_0x135285,_0x48e9df,_0x5815c5,_0x36d36a){
var _0x1e05c7=0x0,_0x1e6d21=_0x5a7619['length'],_0x49391c=null==_0x400167;
if('object'===_0x18c7cc['type'](_0x400167))for(_0x1e05c7 in(_0x48e9df=!0x0,_0x400167))_0x39234d(_0x5a7619,_0x5a27eb,_0x1e05c7,_0x400167[_0x1e05c7],!0x0,_0x5815c5,_0x36d36a);
else if(void 0x0!==_0x135285&&(_0x48e9df=!0x0,_0x18c7cc['isFunction'](_0x135285)||(_0x36d36a=!0x0),_0x49391c&&(_0x36d36a?(_0x5a27eb['call'](_0x5a7619,_0x135285),_0x5a27eb=null):(_0x49391c=_0x5a27eb,_0x5a27eb=function(_0x28ec88,_0xf6e1fc,_0x39472d){
return _0x49391c['call'](_0x18c7cc(_0x28ec88),_0x39472d);

})),_0x5a27eb))for(;
_0x1e05c7<_0x1e6d21;
_0x1e05c7++)_0x5a27eb(_0x5a7619[_0x1e05c7],_0x400167,_0x36d36a?_0x135285:_0x135285['call'](_0x5a7619[_0x1e05c7],_0x1e05c7,_0x5a27eb(_0x5a7619[_0x1e05c7],_0x400167)));
return _0x48e9df?_0x5a7619:_0x49391c?_0x5a27eb['call'](_0x5a7619):_0x1e6d21?_0x5a27eb(_0x5a7619[0x0],_0x400167):_0x5815c5;

},_0x3fda63=function(_0x100a37){
return 0x1===_0x100a37['nodeType']||0x9===_0x100a37['nodeType']||!+_0x100a37['nodeType'];

};
_0x359e20['uid']=0x1;
_0x359e20['prototype']={
'cache':function(_0x591889){
var _0x1e365f=_0x591889[this['expando']];
return _0x1e365f||(_0x1e365f={

},_0x3fda63(_0x591889)&&(_0x591889['nodeType']?_0x591889[this['expando']]=_0x1e365f:Object['defineProperty'](_0x591889,this['expando'],{
'value':_0x1e365f,'configurable':!0x0
}))),_0x1e365f;

},'set':function(_0x6a5c18,_0xc6f252,_0x5d0280){
var _0x1400fe;
_0x6a5c18=this['cache'](_0x6a5c18);
if('string'==typeof _0xc6f252)_0x6a5c18[_0x18c7cc['camelCase'](_0xc6f252)]=_0x5d0280;
else for(_0x1400fe in _0xc6f252)_0x6a5c18[_0x18c7cc['camelCase'](_0x1400fe)]=_0xc6f252[_0x1400fe];
return _0x6a5c18;

},'get':function(_0x5aa997,_0x42fe61){
return void 0x0===_0x42fe61?this['cache'](_0x5aa997):_0x5aa997[this['expando']]&&_0x5aa997[this['expando']][_0x18c7cc['camelCase'](_0x42fe61)];

},'access':function(_0x49dc35,_0xcfbd75,_0x407775){
return void 0x0===_0xcfbd75||_0xcfbd75&&'string'==typeof _0xcfbd75&&void 0x0===_0x407775?this['get'](_0x49dc35,_0xcfbd75):(this['set'](_0x49dc35,_0xcfbd75,_0x407775),void 0x0!==_0x407775?_0x407775:_0xcfbd75);

},'remove':function(_0x541369,_0x30d75d){
var _0x44143e,_0x508a73=_0x541369[this['expando']];
if(void 0x0!==_0x508a73){
if(void 0x0!==_0x30d75d){
Array['isArray'](_0x30d75d)?_0x30d75d=_0x30d75d['map'](_0x18c7cc['camelCase']):(_0x30d75d=_0x18c7cc['camelCase'](_0x30d75d),_0x30d75d=_0x30d75d in _0x508a73?[_0x30d75d]:_0x30d75d['match'](_0x22de04)||[]);
for(_0x44143e=_0x30d75d['length'];
_0x44143e--;
)delete _0x508a73[_0x30d75d[_0x44143e]];

}(void 0x0===_0x30d75d||_0x18c7cc['isEmptyObject'](_0x508a73))&&(_0x541369['nodeType']?_0x541369[this['expando']]=void 0x0:delete _0x541369[this['expando']]);

}
},'hasData':function(_0xc16342){
_0xc16342=_0xc16342[this['expando']];
return void 0x0!==_0xc16342&&!_0x18c7cc['isEmptyObject'](_0xc16342);

}
};
var _0x102f26=new _0x359e20(),_0x5f34ca=new _0x359e20(),_0x5813cb=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x14287b=/[A-Z]/g;
_0x18c7cc['extend']({
'hasData':function(_0x2679cd){
return _0x5f34ca['hasData'](_0x2679cd)||_0x102f26['hasData'](_0x2679cd);

},'data':function(_0x23f41e,_0x929281,_0x4fd0a3){
return _0x5f34ca['access'](_0x23f41e,_0x929281,_0x4fd0a3);

},'removeData':function(_0x20357b,_0x4fe991){
_0x5f34ca['remove'](_0x20357b,_0x4fe991);

},'_data':function(_0x50714e,_0x118f02,_0x28978c){
return _0x102f26['access'](_0x50714e,_0x118f02,_0x28978c);

},'_removeData':function(_0x387774,_0x2e02f7){
_0x102f26['remove'](_0x387774,_0x2e02f7);

}
});
_0x18c7cc['fn']['extend']({
'data':function(_0x2fc83b,_0xe6af1a){
var _0x2db130,_0xeddf6b,_0x33b72c,_0x225af5=this[0x0],_0x258afc=_0x225af5&&_0x225af5['attributes'];
if(void 0x0===_0x2fc83b){
if(this['length']&&(_0x33b72c=_0x5f34ca['get'](_0x225af5),0x1===_0x225af5['nodeType']&&!_0x102f26['get'](_0x225af5,'hasDataAttrs'))){
for(_0x2db130=_0x258afc['length'];
_0x2db130--;
)_0x258afc[_0x2db130]&&(_0xeddf6b=_0x258afc[_0x2db130]['name'],0x0===_0xeddf6b['indexOf']('data-')&&(_0xeddf6b=_0x18c7cc['camelCase'](_0xeddf6b['slice'](0x5)),_0x82a2b3(_0x225af5,_0xeddf6b,_0x33b72c[_0xeddf6b])));
_0x102f26['set'](_0x225af5,'hasDataAttrs',!0x0);

}return _0x33b72c;

}return'object'==typeof _0x2fc83b?this['each'](function(){
_0x5f34ca['set'](this,_0x2fc83b);

}):_0x39234d(this,function(_0x2cab22){
var _0x26ddf7;
if(_0x225af5&&void 0x0===_0x2cab22){
if((_0x26ddf7=_0x5f34ca['get'](_0x225af5,_0x2fc83b),void 0x0!==_0x26ddf7)||(_0x26ddf7=_0x82a2b3(_0x225af5,_0x2fc83b),void 0x0!==_0x26ddf7))return _0x26ddf7;

}else this['each'](function(){
_0x5f34ca['set'](this,_0x2fc83b,_0x2cab22);

});

},null,_0xe6af1a,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x13697d){
return this['each'](function(){
_0x5f34ca['remove'](this,_0x13697d);

});

}
});
_0x18c7cc['extend']({
'queue':function(_0x3c74ea,_0x3ee098,_0x509e68){
var _0xfc5da5;
if(_0x3c74ea)return _0x3ee098=(_0x3ee098||'fx')+'queue',_0xfc5da5=_0x102f26['get'](_0x3c74ea,_0x3ee098),_0x509e68&&(!_0xfc5da5||Array['isArray'](_0x509e68)?_0xfc5da5=_0x102f26['access'](_0x3c74ea,_0x3ee098,_0x18c7cc['makeArray'](_0x509e68)):_0xfc5da5['push'](_0x509e68)),_0xfc5da5||[];

},'dequeue':function(_0x3dd2e4,_0x21456b){
_0x21456b=_0x21456b||'fx';
var _0xf5c264=_0x18c7cc['queue'](_0x3dd2e4,_0x21456b),_0x4a4328=_0xf5c264['length'],_0x21d20d=_0xf5c264['shift'](),_0x38d54b=_0x18c7cc['_queueHooks'](_0x3dd2e4,_0x21456b),_0x3f1dd3=function(){
_0x18c7cc['dequeue'](_0x3dd2e4,_0x21456b);

};
'inprogress'===_0x21d20d&&(_0x21d20d=_0xf5c264['shift'](),_0x4a4328--);
_0x21d20d&&('fx'===_0x21456b&&_0xf5c264['unshift']('inprogress'),delete _0x38d54b['stop'],_0x21d20d['call'](_0x3dd2e4,_0x3f1dd3,_0x38d54b));
!_0x4a4328&&_0x38d54b&&_0x38d54b['empty']['fire']();

},'_queueHooks':function(_0x45a284,_0xc00b8f){
var _0x432200=_0xc00b8f+'queueHooks';
return _0x102f26['get'](_0x45a284,_0x432200)||_0x102f26['access'](_0x45a284,_0x432200,{
'empty':_0x18c7cc['Callbacks']('once\x20memory')['add'](function(){
_0x102f26['remove'](_0x45a284,[_0xc00b8f+'queue',_0x432200]);

})
});

}
});
_0x18c7cc['fn']['extend']({
'queue':function(_0x1cab54,_0xde2d66){
var _0x3b1bb9=0x2;
return'string'!=typeof _0x1cab54&&(_0xde2d66=_0x1cab54,_0x1cab54='fx',_0x3b1bb9--),arguments['length']<_0x3b1bb9?_0x18c7cc['queue'](this[0x0],_0x1cab54):void 0x0===_0xde2d66?this:this['each'](function(){
var _0x25e898=_0x18c7cc['queue'](this,_0x1cab54,_0xde2d66);
_0x18c7cc['_queueHooks'](this,_0x1cab54);
'fx'===_0x1cab54&&'inprogress'!==_0x25e898[0x0]&&_0x18c7cc['dequeue'](this,_0x1cab54);

});

},'dequeue':function(_0x5ce95e){
return this['each'](function(){
_0x18c7cc['dequeue'](this,_0x5ce95e);

});

},'clearQueue':function(_0x23f7e2){
return this['queue'](_0x23f7e2||'fx',[]);

},'promise':function(_0x53879d,_0x53013d){
var _0x457ddd,_0x2d12c5=0x1,_0xc9738b=_0x18c7cc['Deferred'](),_0x25c0ed=this,_0x50142f=this['length'],_0x5a342a=function(){
--_0x2d12c5||_0xc9738b['resolveWith'](_0x25c0ed,[_0x25c0ed]);

};
'string'!=typeof _0x53879d&&(_0x53013d=_0x53879d,_0x53879d=void 0x0);
for(_0x53879d=_0x53879d||'fx';
_0x50142f--;
)(_0x457ddd=_0x102f26['get'](_0x25c0ed[_0x50142f],_0x53879d+'queueHooks'))&&_0x457ddd['empty']&&(_0x2d12c5++,_0x457ddd['empty']['add'](_0x5a342a));
return _0x5a342a(),_0xc9738b['promise'](_0x53013d);

}
});
var _0x54cd63=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x1eade8=RegExp('^(?:([+-])=|)('+_0x54cd63+')([a-z%]*)$','i'),_0x5a213b=['Top','Right','Bottom','Left'],_0x7c9cde=function(_0x2fd424,_0x1734d5){
return _0x2fd424=_0x1734d5||_0x2fd424,'none'===_0x2fd424['style']['display']||''===_0x2fd424['style']['display']&&_0x18c7cc['contains'](_0x2fd424['ownerDocument'],_0x2fd424)&&'none'===_0x18c7cc['css'](_0x2fd424,'display');

},_0x1a1b8b=function(_0x2c80d3,_0x59a6b8,_0xd25dd,_0x112755){
var _0x2e732f,_0x1630a3={

};
for(_0x2e732f in _0x59a6b8)_0x1630a3[_0x2e732f]=_0x2c80d3['style'][_0x2e732f],_0x2c80d3['style'][_0x2e732f]=_0x59a6b8[_0x2e732f];
_0xd25dd=_0xd25dd['apply'](_0x2c80d3,_0x112755||[]);
for(_0x2e732f in _0x59a6b8)_0x2c80d3['style'][_0x2e732f]=_0x1630a3[_0x2e732f];
return _0xd25dd;

},_0x460901={

};
_0x18c7cc['fn']['extend']({
'show':function(){
return _0x306373(this,!0x0);

},'hide':function(){
return _0x306373(this);

},'toggle':function(_0x328897){
return'boolean'==typeof _0x328897?_0x328897?this['show']():this['hide']():this['each'](function(){
_0x7c9cde(this)?_0x18c7cc(this)['show']():_0x18c7cc(this)['hide']();

});

}
});
var _0x43216a=/^(?:checkbox|radio)$/i,_0x101c4b=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0xa2b2a2=/^$|\/(?:java|ecma)script/i,_0x12e02f={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x12e02f['optgroup']=_0x12e02f['option'];
_0x12e02f['tbody']=_0x12e02f['tfoot']=_0x12e02f['colgroup']=_0x12e02f['caption']=_0x12e02f['thead'];
_0x12e02f['th']=_0x12e02f['td'];
var _0x43a69b=/<|&#?\w+;
/,_0x518148=_0x4b64eb['createDocumentFragment']()['appendChild'](_0x4b64eb['createElement']('div')),_0x1605af=_0x4b64eb['createElement']('input');
_0x1605af['setAttribute']('type','radio');
_0x1605af['setAttribute']('checked','checked');
_0x1605af['setAttribute']('name','t');
_0x518148['appendChild'](_0x1605af);
_0x43dc6f['checkClone']=_0x518148['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x518148['innerHTML']='<textarea>x</textarea>';
_0x43dc6f['noCloneChecked']=!!_0x518148['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x3d5ac0=_0x4b64eb['documentElement'],_0x3dded5=/^key/,_0x29f5e5=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x335e94=/^([^.]*)(?:\.(.+)|)/;
_0x18c7cc['event']={
'global':{

},'add':function(_0x231fa0,_0x483255,_0x1db9dd,_0x23538b,_0x5bf5b3){
var _0x51eb4c,_0x4a4944,_0x34d088,_0x181e81,_0x454812,_0x7be7c0,_0x579e71,_0x20114e,_0x21adff,_0x3a0bab;
if(_0x454812=_0x102f26['get'](_0x231fa0)){
_0x1db9dd['handler']&&(_0x51eb4c=_0x1db9dd,_0x1db9dd=_0x51eb4c['handler'],_0x5bf5b3=_0x51eb4c['selector']);
_0x5bf5b3&&_0x18c7cc['find']['matchesSelector'](_0x3d5ac0,_0x5bf5b3);
_0x1db9dd['guid']||(_0x1db9dd['guid']=_0x18c7cc['guid']++);
(_0x181e81=_0x454812['events'])||(_0x181e81=_0x454812['events']={

});
(_0x4a4944=_0x454812['handle'])||(_0x4a4944=_0x454812['handle']=function(_0x72d615){
return'undefined'!=typeof _0x18c7cc&&_0x18c7cc['event']['triggered']!==_0x72d615['type']?_0x18c7cc['event']['dispatch']['apply'](_0x231fa0,arguments):void 0x0;

});
_0x483255=(_0x483255||'')['match'](_0x22de04)||[''];
for(_0x454812=_0x483255['length'];
_0x454812--;
)_0x34d088=_0x335e94['exec'](_0x483255[_0x454812])||[],_0x21adff=_0x3a0bab=_0x34d088[0x1],_0x34d088=(_0x34d088[0x2]||'')['split']('.')['sort'](),_0x21adff&&(_0x579e71=_0x18c7cc['event']['special'][_0x21adff]||{

},_0x21adff=(_0x5bf5b3?_0x579e71['delegateType']:_0x579e71['bindType'])||_0x21adff,_0x579e71=_0x18c7cc['event']['special'][_0x21adff]||{

},_0x7be7c0=_0x18c7cc['extend']({
'type':_0x21adff,'origType':_0x3a0bab,'data':_0x23538b,'handler':_0x1db9dd,'guid':_0x1db9dd['guid'],'selector':_0x5bf5b3,'needsContext':_0x5bf5b3&&_0x18c7cc['expr']['match']['needsContext']['test'](_0x5bf5b3),'namespace':_0x34d088['join']('.')
},_0x51eb4c),(_0x20114e=_0x181e81[_0x21adff])||(_0x20114e=_0x181e81[_0x21adff]=[],_0x20114e['delegateCount']=0x0,_0x579e71['setup']&&!0x1!==_0x579e71['setup']['call'](_0x231fa0,_0x23538b,_0x34d088,_0x4a4944)||_0x231fa0['addEventListener']&&_0x231fa0['addEventListener'](_0x21adff,_0x4a4944)),_0x579e71['add']&&(_0x579e71['add']['call'](_0x231fa0,_0x7be7c0),_0x7be7c0['handler']['guid']||(_0x7be7c0['handler']['guid']=_0x1db9dd['guid'])),_0x5bf5b3?_0x20114e['splice'](_0x20114e['delegateCount']++,0x0,_0x7be7c0):_0x20114e['push'](_0x7be7c0),_0x18c7cc['event']['global'][_0x21adff]=!0x0);

}
},'remove':function(_0x4553f6,_0x3cbdb9,_0x542066,_0x3fcb65,_0x340032){
var _0xc67dba,_0x5d75d9,_0x5835f5,_0x3449cc,_0x413bd4,_0x5e2e38,_0x13a077,_0x164284,_0x4f64ed,_0x4e6191,_0x608050,_0x5b681b=_0x102f26['hasData'](_0x4553f6)&&_0x102f26['get'](_0x4553f6);
if(_0x5b681b&&(_0x3449cc=_0x5b681b['events'])){
_0x3cbdb9=(_0x3cbdb9||'')['match'](_0x22de04)||[''];
for(_0x413bd4=_0x3cbdb9['length'];
_0x413bd4--;
)if(_0x5835f5=_0x335e94['exec'](_0x3cbdb9[_0x413bd4])||[],_0x4f64ed=_0x608050=_0x5835f5[0x1],_0x4e6191=(_0x5835f5[0x2]||'')['split']('.')['sort'](),_0x4f64ed){
_0x13a077=_0x18c7cc['event']['special'][_0x4f64ed]||{

};
_0x4f64ed=(_0x3fcb65?_0x13a077['delegateType']:_0x13a077['bindType'])||_0x4f64ed;
_0x164284=_0x3449cc[_0x4f64ed]||[];
_0x5835f5=_0x5835f5[0x2]&&RegExp('(^|\x5c.)'+_0x4e6191['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x5d75d9=_0xc67dba=_0x164284['length'];
_0xc67dba--;
)_0x5e2e38=_0x164284[_0xc67dba],!_0x340032&&_0x608050!==_0x5e2e38['origType']||_0x542066&&_0x542066['guid']!==_0x5e2e38['guid']||_0x5835f5&&!_0x5835f5['test'](_0x5e2e38['namespace'])||_0x3fcb65&&_0x3fcb65!==_0x5e2e38['selector']&&('**'!==_0x3fcb65||!_0x5e2e38['selector'])||(_0x164284['splice'](_0xc67dba,0x1),_0x5e2e38['selector']&&_0x164284['delegateCount']--,_0x13a077['remove']&&_0x13a077['remove']['call'](_0x4553f6,_0x5e2e38));
_0x5d75d9&&!_0x164284['length']&&(_0x13a077['teardown']&&!0x1!==_0x13a077['teardown']['call'](_0x4553f6,_0x4e6191,_0x5b681b['handle'])||_0x18c7cc['removeEvent'](_0x4553f6,_0x4f64ed,_0x5b681b['handle']),delete _0x3449cc[_0x4f64ed]);

}else for(_0x4f64ed in _0x3449cc)_0x18c7cc['event']['remove'](_0x4553f6,_0x4f64ed+_0x3cbdb9[_0x413bd4],_0x542066,_0x3fcb65,!0x0);
_0x18c7cc['isEmptyObject'](_0x3449cc)&&_0x102f26['remove'](_0x4553f6,'handle\x20events');

}
},'dispatch':function(_0x50c535){
var _0x28959a=_0x18c7cc['event']['fix'](_0x50c535),_0x588cc7,_0x4b4f2e,_0x1ba4a5,_0x150224,_0x55df57,_0x550924,_0x26e80c=Array(arguments['length']);
_0x4b4f2e=(_0x102f26['get'](this,'events')||{

})[_0x28959a['type']]||[];
var _0x1462f5=_0x18c7cc['event']['special'][_0x28959a['type']]||{

};
_0x26e80c[0x0]=_0x28959a;
for(_0x588cc7=0x1;
_0x588cc7<arguments['length'];
_0x588cc7++)_0x26e80c[_0x588cc7]=arguments[_0x588cc7];
if(_0x28959a['delegateTarget']=this,!_0x1462f5['preDispatch']||!0x1!==_0x1462f5['preDispatch']['call'](this,_0x28959a)){
_0x550924=_0x18c7cc['event']['handlers']['call'](this,_0x28959a,_0x4b4f2e);
for(_0x588cc7=0x0;
(_0x150224=_0x550924[_0x588cc7++])&&!_0x28959a['isPropagationStopped']();
){
_0x28959a['currentTarget']=_0x150224['elem'];
for(_0x4b4f2e=0x0;
(_0x55df57=_0x150224['handlers'][_0x4b4f2e++])&&!_0x28959a['isImmediatePropagationStopped']();
)_0x28959a['rnamespace']&&!_0x28959a['rnamespace']['test'](_0x55df57['namespace'])||(_0x28959a['handleObj']=_0x55df57,_0x28959a['data']=_0x55df57['data'],_0x1ba4a5=((_0x18c7cc['event']['special'][_0x55df57['origType']]||{

})['handle']||_0x55df57['handler'])['apply'](_0x150224['elem'],_0x26e80c),void 0x0!==_0x1ba4a5&&!0x1===(_0x28959a['result']=_0x1ba4a5)&&(_0x28959a['preventDefault'](),_0x28959a['stopPropagation']()));

}return _0x1462f5['postDispatch']&&_0x1462f5['postDispatch']['call'](this,_0x28959a),_0x28959a['result'];

}
},'handlers':function(_0x4ba20a,_0x2e95cf){
var _0x533fb2,_0x427dd2,_0x1bf8b9,_0x3d886c,_0x42dd18,_0x398bf8=[],_0x1a99fb=_0x2e95cf['delegateCount'],_0x2b52a3=_0x4ba20a['target'];
if(_0x1a99fb&&_0x2b52a3['nodeType']&&!('click'===_0x4ba20a['type']&&0x1<=_0x4ba20a['button']))for(;
_0x2b52a3!==this;
_0x2b52a3=_0x2b52a3['parentNode']||this)if(0x1===_0x2b52a3['nodeType']&&('click'!==_0x4ba20a['type']||!0x0!==_0x2b52a3['disabled'])){
_0x3d886c=[];
_0x42dd18={

};
for(_0x533fb2=0x0;
_0x533fb2<_0x1a99fb;
_0x533fb2++)_0x427dd2=_0x2e95cf[_0x533fb2],_0x1bf8b9=_0x427dd2['selector']+'\x20',void 0x0===_0x42dd18[_0x1bf8b9]&&(_0x42dd18[_0x1bf8b9]=_0x427dd2['needsContext']?-0x1<_0x18c7cc(_0x1bf8b9,this)['index'](_0x2b52a3):_0x18c7cc['find'](_0x1bf8b9,this,null,[_0x2b52a3])['length']),_0x42dd18[_0x1bf8b9]&&_0x3d886c['push'](_0x427dd2);
_0x3d886c['length']&&_0x398bf8['push']({
'elem':_0x2b52a3,'handlers':_0x3d886c
});

}return _0x2b52a3=this,_0x1a99fb<_0x2e95cf['length']&&_0x398bf8['push']({
'elem':_0x2b52a3,'handlers':_0x2e95cf['slice'](_0x1a99fb)
}),_0x398bf8;

},'addProp':function(_0x28e387,_0xbb6acb){
Object['defineProperty'](_0x18c7cc['Event']['prototype'],_0x28e387,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x18c7cc['isFunction'](_0xbb6acb)?function(){
if(this['originalEvent'])return _0xbb6acb(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x28e387];

},'set':function(_0xaaf351){
Object['defineProperty'](this,_0x28e387,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0xaaf351
});

}
});

},'fix':function(_0xf18ff1){
return _0xf18ff1[_0x18c7cc['expando']]?_0xf18ff1:new _0x18c7cc['Event'](_0xf18ff1);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x435cdc()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x435cdc()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x27c740(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x38f2a0){
return _0x27c740(_0x38f2a0['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x55ac41){
void 0x0!==_0x55ac41['result']&&_0x55ac41['originalEvent']&&(_0x55ac41['originalEvent']['returnValue']=_0x55ac41['result']);

}
}
}
};
_0x18c7cc['removeEvent']=function(_0x5ab767,_0x625c66,_0x4fbac8){
_0x5ab767['removeEventListener']&&_0x5ab767['removeEventListener'](_0x625c66,_0x4fbac8);

};
_0x18c7cc['Event']=function(_0x24bbb2,_0x5b54c9){
return this instanceof _0x18c7cc['Event']?(_0x24bbb2&&_0x24bbb2['type']?(this['originalEvent']=_0x24bbb2,this['type']=_0x24bbb2['type'],this['isDefaultPrevented']=_0x24bbb2['defaultPrevented']||void 0x0===_0x24bbb2['defaultPrevented']&&!0x1===_0x24bbb2['returnValue']?_0x1edfd8:_0x3255ba,this['target']=_0x24bbb2['target']&&0x3===_0x24bbb2['target']['nodeType']?_0x24bbb2['target']['parentNode']:_0x24bbb2['target'],this['currentTarget']=_0x24bbb2['currentTarget'],this['relatedTarget']=_0x24bbb2['relatedTarget']):this['type']=_0x24bbb2,_0x5b54c9&&_0x18c7cc['extend'](this,_0x5b54c9),this['timeStamp']=_0x24bbb2&&_0x24bbb2['timeStamp']||_0x18c7cc['now'](),void(this[_0x18c7cc['expando']]=!0x0)):new _0x18c7cc['Event'](_0x24bbb2,_0x5b54c9);

};
_0x18c7cc['Event']['prototype']={
'constructor':_0x18c7cc['Event'],'isDefaultPrevented':_0x3255ba,'isPropagationStopped':_0x3255ba,'isImmediatePropagationStopped':_0x3255ba,'isSimulated':!0x1,'preventDefault':function(){
var _0x1ee7d0=this['originalEvent'];
this['isDefaultPrevented']=_0x1edfd8;
_0x1ee7d0&&!this['isSimulated']&&_0x1ee7d0['preventDefault']();

},'stopPropagation':function(){
var _0x13005e=this['originalEvent'];
this['isPropagationStopped']=_0x1edfd8;
_0x13005e&&!this['isSimulated']&&_0x13005e['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x4992b7=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x1edfd8;
_0x4992b7&&!this['isSimulated']&&_0x4992b7['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x18c7cc['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x104016){
var _0xb3db78=_0x104016['button'];
return null==_0x104016['which']&&_0x3dded5['test'](_0x104016['type'])?null!=_0x104016['charCode']?_0x104016['charCode']:_0x104016['keyCode']:!_0x104016['which']&&void 0x0!==_0xb3db78&&_0x29f5e5['test'](_0x104016['type'])?0x1&_0xb3db78?0x1:0x2&_0xb3db78?0x3:0x4&_0xb3db78?0x2:0x0:_0x104016['which'];

}
},_0x18c7cc['event']['addProp']);
_0x18c7cc['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x479116,_0x4e85da){
_0x18c7cc['event']['special'][_0x479116]={
'delegateType':_0x4e85da,'bindType':_0x4e85da,'handle':function(_0x109c79){
var _0x2b0be2,_0xfbe47d=_0x109c79['relatedTarget'],_0x24c0a0=_0x109c79['handleObj'];
return _0xfbe47d&&(_0xfbe47d===this||_0x18c7cc['contains'](this,_0xfbe47d))||(_0x109c79['type']=_0x24c0a0['origType'],_0x2b0be2=_0x24c0a0['handler']['apply'](this,arguments),_0x109c79['type']=_0x4e85da),_0x2b0be2;

}
};

});
_0x18c7cc['fn']['extend']({
'on':function(_0x4e991d,_0x4f14e7,_0x3a2923,_0x281e9d){
return _0x87ebd6(this,_0x4e991d,_0x4f14e7,_0x3a2923,_0x281e9d);

},'one':function(_0x17011a,_0x255db2,_0x13b688,_0x4f16c3){
return _0x87ebd6(this,_0x17011a,_0x255db2,_0x13b688,_0x4f16c3,0x1);

},'off':function(_0x38a7cb,_0x15b864,_0x276076){
var _0x22e4c8,_0x327371;
if(_0x38a7cb&&_0x38a7cb['preventDefault']&&_0x38a7cb['handleObj'])return _0x22e4c8=_0x38a7cb['handleObj'],_0x18c7cc(_0x38a7cb['delegateTarget'])['off'](_0x22e4c8['namespace']?_0x22e4c8['origType']+'.'+_0x22e4c8['namespace']:_0x22e4c8['origType'],_0x22e4c8['selector'],_0x22e4c8['handler']),this;
if('object'==typeof _0x38a7cb){
for(_0x327371 in _0x38a7cb)this['off'](_0x327371,_0x15b864,_0x38a7cb[_0x327371]);
return this;

}return!0x1!==_0x15b864&&'function'!=typeof _0x15b864||(_0x276076=_0x15b864,_0x15b864=void 0x0),!0x1===_0x276076&&(_0x276076=_0x3255ba),this['each'](function(){
_0x18c7cc['event']['remove'](this,_0x38a7cb,_0x276076,_0x15b864);

});

}
});
var _0x4ec9d=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x3be2dd=/<script|<style|<link/i,_0x51f918=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x48230f=/^true\/(.*)/,_0x396c4e=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x18c7cc['extend']({
'htmlPrefilter':function(_0x4fb785){
return _0x4fb785['replace'](_0x4ec9d,'<$1></$2>');

},'clone':function(_0x3bc6f3,_0x54b011,_0x255385){
var _0x1b1bf5,_0x27445b,_0x2dace9,_0x4975a5,_0xe12d1b=_0x3bc6f3['cloneNode'](!0x0),_0x5d508a=_0x18c7cc['contains'](_0x3bc6f3['ownerDocument'],_0x3bc6f3);
if(!_0x43dc6f['noCloneChecked']&&!(0x1!==_0x3bc6f3['nodeType']&&0xb!==_0x3bc6f3['nodeType']||_0x18c7cc['isXMLDoc'](_0x3bc6f3))){
_0x4975a5=_0x3803be(_0xe12d1b);
_0x2dace9=_0x3803be(_0x3bc6f3);
_0x1b1bf5=0x0;
for(_0x27445b=_0x2dace9['length'];
_0x1b1bf5<_0x27445b;
_0x1b1bf5++){
var _0x33af6a=_0x2dace9[_0x1b1bf5],_0x447101=_0x4975a5[_0x1b1bf5],_0x4d85a7=_0x447101['nodeName']['toLowerCase']();
'input'===_0x4d85a7&&_0x43216a['test'](_0x33af6a['type'])?_0x447101['checked']=_0x33af6a['checked']:'input'!==_0x4d85a7&&'textarea'!==_0x4d85a7||(_0x447101['defaultValue']=_0x33af6a['defaultValue']);

}
}if(_0x54b011)if(_0x255385){
_0x2dace9=_0x2dace9||_0x3803be(_0x3bc6f3);
_0x4975a5=_0x4975a5||_0x3803be(_0xe12d1b);
_0x1b1bf5=0x0;
for(_0x27445b=_0x2dace9['length'];
_0x1b1bf5<_0x27445b;
_0x1b1bf5++)_0x48e512(_0x2dace9[_0x1b1bf5],_0x4975a5[_0x1b1bf5]);

}else _0x48e512(_0x3bc6f3,_0xe12d1b);
return _0x4975a5=_0x3803be(_0xe12d1b,'script'),0x0<_0x4975a5['length']&&_0x143d3a(_0x4975a5,!_0x5d508a&&_0x3803be(_0x3bc6f3,'script')),_0xe12d1b;

},'cleanData':function(_0x148324){
for(var _0x137dc5,_0x1ecdd9,_0x237ee5,_0x10dd30=_0x18c7cc['event']['special'],_0x44eed1=0x0;
void 0x0!==(_0x1ecdd9=_0x148324[_0x44eed1]);
_0x44eed1++)if(_0x3fda63(_0x1ecdd9)){
if(_0x137dc5=_0x1ecdd9[_0x102f26['expando']]){
if(_0x137dc5['events'])for(_0x237ee5 in _0x137dc5['events'])_0x10dd30[_0x237ee5]?_0x18c7cc['event']['remove'](_0x1ecdd9,_0x237ee5):_0x18c7cc['removeEvent'](_0x1ecdd9,_0x237ee5,_0x137dc5['handle']);
_0x1ecdd9[_0x102f26['expando']]=void 0x0;

}_0x1ecdd9[_0x5f34ca['expando']]&&(_0x1ecdd9[_0x5f34ca['expando']]=void 0x0);

}
}
});
_0x18c7cc['fn']['extend']({
'detach':function(_0xf90dd0){
return _0x20a606(this,_0xf90dd0,!0x0);

},'remove':function(_0x2e4510){
return _0x20a606(this,_0x2e4510);

},'text':function(_0x5db2df){
return _0x39234d(this,function(_0x414262){
return void 0x0===_0x414262?_0x18c7cc['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x414262);

});

},null,_0x5db2df,arguments['length']);

},'append':function(){
return _0x81c8ef(this,arguments,function(_0x2a7db7){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x31144b(this,_0x2a7db7)['appendChild'](_0x2a7db7);

});

},'prepend':function(){
return _0x81c8ef(this,arguments,function(_0x34b913){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x153faa=_0x31144b(this,_0x34b913);
_0x153faa['insertBefore'](_0x34b913,_0x153faa['firstChild']);

}
});

},'before':function(){
return _0x81c8ef(this,arguments,function(_0x4a26b3){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4a26b3,this);

});

},'after':function(){
return _0x81c8ef(this,arguments,function(_0x1fde75){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1fde75,this['nextSibling']);

});

},'empty':function(){
for(var _0x1b4e96,_0x2101a3=0x0;
null!=(_0x1b4e96=this[_0x2101a3]);
_0x2101a3++)0x1===_0x1b4e96['nodeType']&&(_0x18c7cc['cleanData'](_0x3803be(_0x1b4e96,!0x1)),_0x1b4e96['textContent']='');
return this;

},'clone':function(_0x54dcdc,_0x13f8d9){
return _0x54dcdc=null!=_0x54dcdc&&_0x54dcdc,_0x13f8d9=null==_0x13f8d9?_0x54dcdc:_0x13f8d9,this['map'](function(){
return _0x18c7cc['clone'](this,_0x54dcdc,_0x13f8d9);

});

},'html':function(_0x1db43a){
return _0x39234d(this,function(_0x1b6bdc){
var _0x3dd397=this[0x0]||{

},_0x1f39ce=0x0,_0x3a1fcb=this['length'];
if(void 0x0===_0x1b6bdc&&0x1===_0x3dd397['nodeType'])return _0x3dd397['innerHTML'];
if('string'==typeof _0x1b6bdc&&!_0x3be2dd['test'](_0x1b6bdc)&&!_0x12e02f[(_0x101c4b['exec'](_0x1b6bdc)||['',''])[0x1]['toLowerCase']()]){
_0x1b6bdc=_0x18c7cc['htmlPrefilter'](_0x1b6bdc);
try{
for(;
_0x1f39ce<_0x3a1fcb;
_0x1f39ce++)_0x3dd397=this[_0x1f39ce]||{

},0x1===_0x3dd397['nodeType']&&(_0x18c7cc['cleanData'](_0x3803be(_0x3dd397,!0x1)),_0x3dd397['innerHTML']=_0x1b6bdc);
_0x3dd397=0x0;

}catch(_0x5f059a){

}
}_0x3dd397&&this['empty']()['append'](_0x1b6bdc);

},null,_0x1db43a,arguments['length']);

},'replaceWith':function(){
var _0xf3386d=[];
return _0x81c8ef(this,arguments,function(_0x2d0d27){
var _0x4e736c=this['parentNode'];
0x0>_0x18c7cc['inArray'](this,_0xf3386d)&&(_0x18c7cc['cleanData'](_0x3803be(this)),_0x4e736c&&_0x4e736c['replaceChild'](_0x2d0d27,this));

},_0xf3386d);

}
});
_0x18c7cc['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x4d1795,_0x55e787){
_0x18c7cc['fn'][_0x4d1795]=function(_0xa6c51b){
for(var _0x47c232=[],_0x145aa7=_0x18c7cc(_0xa6c51b),_0x1de1af=_0x145aa7['length']-0x1,_0x51b3e1=0x0;
_0x51b3e1<=_0x1de1af;
_0x51b3e1++)_0xa6c51b=_0x51b3e1===_0x1de1af?this:this['clone'](!0x0),_0x18c7cc(_0x145aa7[_0x51b3e1])[_0x55e787](_0xa6c51b),_0x467da2['apply'](_0x47c232,_0xa6c51b['get']());
return this['pushStack'](_0x47c232);

};

});
var _0x4e740b=/^margin/,_0x44b653=RegExp('^('+_0x54cd63+')(?!px)[a-z%]+$','i'),_0x5253dc=function(_0x30cb65){
var _0xef5663=_0x30cb65['ownerDocument']['defaultView'];
return _0xef5663&&_0xef5663['opener']||(_0xef5663=_0x5babea),_0xef5663['getComputedStyle'](_0x30cb65);

},_0xfecfce=function(){
if(_0x33ae19){
_0x33ae19['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x33ae19['innerHTML']='';
_0x3d5ac0['appendChild'](_0x131dd0);
var _0x340930=_0x5babea['getComputedStyle'](_0x33ae19);
_0xfc54e4='1%'!==_0x340930['top'];
_0x5173e3='2px'===_0x340930['marginLeft'];
_0x7425c0='4px'===_0x340930['width'];
_0x33ae19['style']['marginRight']='50%';
_0x172965='4px'===_0x340930['marginRight'];
_0x3d5ac0['removeChild'](_0x131dd0);
_0x33ae19=null;

}
},_0xfc54e4,_0x7425c0,_0x172965,_0x5173e3,_0x131dd0=_0x4b64eb['createElement']('div'),_0x33ae19=_0x4b64eb['createElement']('div');
_0x33ae19['style']&&(_0x33ae19['style']['backgroundClip']='content-box',_0x33ae19['cloneNode'](!0x0)['style']['backgroundClip']='',_0x43dc6f['clearCloneStyle']='content-box'===_0x33ae19['style']['backgroundClip'],_0x131dd0['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x131dd0['appendChild'](_0x33ae19),_0x18c7cc['extend'](_0x43dc6f,{
'pixelPosition':function(){
return _0xfecfce(),_0xfc54e4;

},'boxSizingReliable':function(){
return _0xfecfce(),_0x7425c0;

},'pixelMarginRight':function(){
return _0xfecfce(),_0x172965;

},'reliableMarginLeft':function(){
return _0xfecfce(),_0x5173e3;

}
}));
!0x0;
var _0x3584f1=/^(none|table(?!-c[ea]).+)/,_0x412ab9=/^--/,_0x28ad1d={
'position':'absolute','visibility':'hidden','display':'block'
},_0x1671b6={
'letterSpacing':'0','fontWeight':'400'
},_0x358aa3=['Webkit','Moz','ms'],_0x12eb03=_0x4b64eb['createElement']('div')['style'];
_0x18c7cc['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x25e24c,_0x1779d5){
if(_0x1779d5){
var _0x4f6305=_0x38839b(_0x25e24c,'opacity');
return''===_0x4f6305?'1':_0x4f6305;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x5b0de2,_0x1eeac1,_0x109087,_0x139639){
if(_0x5b0de2&&0x3!==_0x5b0de2['nodeType']&&0x8!==_0x5b0de2['nodeType']&&_0x5b0de2['style']){
var _0x154ee4,_0x737bd7,_0xe0ddcb,_0x4e409e=_0x18c7cc['camelCase'](_0x1eeac1),_0x447109=_0x412ab9['test'](_0x1eeac1),_0x4eaa76=_0x5b0de2['style'];
return _0x447109||(_0x1eeac1=_0xb6743d(_0x4e409e)),_0xe0ddcb=_0x18c7cc['cssHooks'][_0x1eeac1]||_0x18c7cc['cssHooks'][_0x4e409e],void 0x0===_0x109087?_0xe0ddcb&&'get'in _0xe0ddcb&&void 0x0!==(_0x154ee4=_0xe0ddcb['get'](_0x5b0de2,!0x1,_0x139639))?_0x154ee4:_0x4eaa76[_0x1eeac1]:(_0x737bd7=typeof _0x109087,'string'===_0x737bd7&&(_0x154ee4=_0x1eade8['exec'](_0x109087))&&_0x154ee4[0x1]&&(_0x109087=_0x597792(_0x5b0de2,_0x1eeac1,_0x154ee4),_0x737bd7='number'),null!=_0x109087&&_0x109087===_0x109087&&('number'===_0x737bd7&&(_0x109087+=_0x154ee4&&_0x154ee4[0x3]||(_0x18c7cc['cssNumber'][_0x4e409e]?'':'px')),_0x43dc6f['clearCloneStyle']||''!==_0x109087||0x0!==_0x1eeac1['indexOf']('background')||(_0x4eaa76[_0x1eeac1]='inherit'),_0xe0ddcb&&'set'in _0xe0ddcb&&void 0x0===(_0x109087=_0xe0ddcb['set'](_0x5b0de2,_0x109087,_0x139639))||(_0x447109?_0x4eaa76['setProperty'](_0x1eeac1,_0x109087):_0x4eaa76[_0x1eeac1]=_0x109087)),void 0x0);

}
},'css':function(_0x1f03be,_0xadb0ce,_0x149d53,_0x15a1bd){
var _0x1f87ed,_0x1232e9,_0xfe4cc1,_0x3e6137=_0x18c7cc['camelCase'](_0xadb0ce);
return _0x412ab9['test'](_0xadb0ce)||(_0xadb0ce=_0xb6743d(_0x3e6137)),_0xfe4cc1=_0x18c7cc['cssHooks'][_0xadb0ce]||_0x18c7cc['cssHooks'][_0x3e6137],_0xfe4cc1&&'get'in _0xfe4cc1&&(_0x1f87ed=_0xfe4cc1['get'](_0x1f03be,!0x0,_0x149d53)),void 0x0===_0x1f87ed&&(_0x1f87ed=_0x38839b(_0x1f03be,_0xadb0ce,_0x15a1bd)),'normal'===_0x1f87ed&&_0xadb0ce in _0x1671b6&&(_0x1f87ed=_0x1671b6[_0xadb0ce]),''===_0x149d53||_0x149d53?(_0x1232e9=parseFloat(_0x1f87ed),!0x0===_0x149d53||isFinite(_0x1232e9)?_0x1232e9||0x0:_0x1f87ed):_0x1f87ed;

}
});
_0x18c7cc['each'](['height','width'],function(_0x990685,_0x47331a){
_0x18c7cc['cssHooks'][_0x47331a]={
'get':function(_0x436c6e,_0x42deb0,_0x385d34){
if(_0x42deb0)return!_0x3584f1['test'](_0x18c7cc['css'](_0x436c6e,'display'))||_0x436c6e['getClientRects']()['length']&&_0x436c6e['getBoundingClientRect']()['width']?_0x3155ab(_0x436c6e,_0x47331a,_0x385d34):_0x1a1b8b(_0x436c6e,_0x28ad1d,function(){
return _0x3155ab(_0x436c6e,_0x47331a,_0x385d34);

});

},'set':function(_0x1808ca,_0x453881,_0x41b40d){
var _0x3fc60b,_0x4daed0=_0x41b40d&&_0x5253dc(_0x1808ca);
_0x41b40d=_0x41b40d&&_0x19da8b(_0x1808ca,_0x47331a,_0x41b40d,'border-box'===_0x18c7cc['css'](_0x1808ca,'boxSizing',!0x1,_0x4daed0),_0x4daed0);
return _0x41b40d&&(_0x3fc60b=_0x1eade8['exec'](_0x453881))&&'px'!==(_0x3fc60b[0x3]||'px')&&(_0x1808ca['style'][_0x47331a]=_0x453881,_0x453881=_0x18c7cc['css'](_0x1808ca,_0x47331a)),_0x590047(_0x1808ca,_0x453881,_0x41b40d);

}
};

});
_0x18c7cc['cssHooks']['marginLeft']=_0x104e10(_0x43dc6f['reliableMarginLeft'],function(_0x22eff2,_0x19abe7){
if(_0x19abe7)return(parseFloat(_0x38839b(_0x22eff2,'marginLeft'))||_0x22eff2['getBoundingClientRect']()['left']-_0x1a1b8b(_0x22eff2,{
'marginLeft':0x0
},function(){
return _0x22eff2['getBoundingClientRect']()['left'];

}))+'px';

});
_0x18c7cc['each']({
'margin':'','padding':'','border':'Width'
},function(_0x4a8c90,_0x257262){
_0x18c7cc['cssHooks'][_0x4a8c90+_0x257262]={
'expand':function(_0x184937){
var _0x45e87c=0x0,_0x250034={

};
for(_0x184937='string'==typeof _0x184937?_0x184937['split']('\x20'):[_0x184937];
0x4>_0x45e87c;
_0x45e87c++)_0x250034[_0x4a8c90+_0x5a213b[_0x45e87c]+_0x257262]=_0x184937[_0x45e87c]||_0x184937[_0x45e87c-0x2]||_0x184937[0x0];
return _0x250034;

}
};
_0x4e740b['test'](_0x4a8c90)||(_0x18c7cc['cssHooks'][_0x4a8c90+_0x257262]['set']=_0x590047);

});
_0x18c7cc['fn']['extend']({
'css':function(_0x26f3df,_0x4f6415){
return _0x39234d(this,function(_0x30ba30,_0x22d80f,_0x581da3){
var _0x26f05e,_0x51fc14={

},_0x22ef8c=0x0;
if(Array['isArray'](_0x22d80f)){
_0x581da3=_0x5253dc(_0x30ba30);
for(_0x26f05e=_0x22d80f['length'];
_0x22ef8c<_0x26f05e;
_0x22ef8c++)_0x51fc14[_0x22d80f[_0x22ef8c]]=_0x18c7cc['css'](_0x30ba30,_0x22d80f[_0x22ef8c],!0x1,_0x581da3);
return _0x51fc14;

}return void 0x0!==_0x581da3?_0x18c7cc['style'](_0x30ba30,_0x22d80f,_0x581da3):_0x18c7cc['css'](_0x30ba30,_0x22d80f);

},_0x26f3df,_0x4f6415,0x1<arguments['length']);

}
});
_0x18c7cc['Tween']=_0x1d1485;
_0x1d1485['prototype']={
'constructor':_0x1d1485,'init':function(_0x4d3d71,_0x9c13c,_0x52c3db,_0x4de481,_0x19cc3d,_0x187b7f){
this['elem']=_0x4d3d71;
this['prop']=_0x52c3db;
this['easing']=_0x19cc3d||_0x18c7cc['easing']['_default'];
this['options']=_0x9c13c;
this['start']=this['now']=this['cur']();
this['end']=_0x4de481;
this['unit']=_0x187b7f||(_0x18c7cc['cssNumber'][_0x52c3db]?'':'px');

},'cur':function(){
var _0x4e96d0=_0x1d1485['propHooks'][this['prop']];
return _0x4e96d0&&_0x4e96d0['get']?_0x4e96d0['get'](this):_0x1d1485['propHooks']['_default']['get'](this);

},'run':function(_0x4d9adf){
var _0x499d70,_0x17f64a=_0x1d1485['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x499d70=_0x18c7cc['easing'][this['easing']](_0x4d9adf,this['options']['duration']*_0x4d9adf,0x0,0x1,this['options']['duration']):this['pos']=_0x499d70=_0x4d9adf,this['now']=(this['end']-this['start'])*_0x499d70+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x17f64a&&_0x17f64a['set']?_0x17f64a['set'](this):_0x1d1485['propHooks']['_default']['set'](this),this;

}
};
_0x1d1485['prototype']['init']['prototype']=_0x1d1485['prototype'];
_0x1d1485['propHooks']={
'_default':{
'get':function(_0xb11526){
var _0x1cdc6c;
return 0x1!==_0xb11526['elem']['nodeType']||null!=_0xb11526['elem'][_0xb11526['prop']]&&null==_0xb11526['elem']['style'][_0xb11526['prop']]?_0xb11526['elem'][_0xb11526['prop']]:(_0x1cdc6c=_0x18c7cc['css'](_0xb11526['elem'],_0xb11526['prop'],''),_0x1cdc6c&&'auto'!==_0x1cdc6c?_0x1cdc6c:0x0);

},'set':function(_0x4fa8ed){
_0x18c7cc['fx']['step'][_0x4fa8ed['prop']]?_0x18c7cc['fx']['step'][_0x4fa8ed['prop']](_0x4fa8ed):0x1!==_0x4fa8ed['elem']['nodeType']||null==_0x4fa8ed['elem']['style'][_0x18c7cc['cssProps'][_0x4fa8ed['prop']]]&&!_0x18c7cc['cssHooks'][_0x4fa8ed['prop']]?_0x4fa8ed['elem'][_0x4fa8ed['prop']]=_0x4fa8ed['now']:_0x18c7cc['style'](_0x4fa8ed['elem'],_0x4fa8ed['prop'],_0x4fa8ed['now']+_0x4fa8ed['unit']);

}
}
};
_0x1d1485['propHooks']['scrollTop']=_0x1d1485['propHooks']['scrollLeft']={
'set':function(_0x2ca55f){
_0x2ca55f['elem']['nodeType']&&_0x2ca55f['elem']['parentNode']&&(_0x2ca55f['elem'][_0x2ca55f['prop']]=_0x2ca55f['now']);

}
};
_0x18c7cc['easing']={
'linear':function(_0x34b571){
return _0x34b571;

},'swing':function(_0x2145e4){
return 0.5-Math['cos'](_0x2145e4*Math['PI'])/0x2;

},'_default':'swing'
};
_0x18c7cc['fx']=_0x1d1485['prototype']['init'];
_0x18c7cc['fx']['step']={

};
var _0x430172,_0x247102,_0x5be560=/^(?:toggle|show|hide)$/,_0x403a6a=/queueHooks$/;
_0x18c7cc['Animation']=_0x18c7cc['extend'](_0x12d9b0,{
'tweeners':{
'*':[function(_0x3099f0,_0x121b09){
var _0x1e6063=this['createTween'](_0x3099f0,_0x121b09);
return _0x597792(_0x1e6063['elem'],_0x3099f0,_0x1eade8['exec'](_0x121b09),_0x1e6063),_0x1e6063;

}]
},'tweener':function(_0x202e2b,_0xb9be96){
_0x18c7cc['isFunction'](_0x202e2b)?(_0xb9be96=_0x202e2b,_0x202e2b=['*']):_0x202e2b=_0x202e2b['match'](_0x22de04);
for(var _0x153abd,_0x542515=0x0,_0x5bb66c=_0x202e2b['length'];
_0x542515<_0x5bb66c;
_0x542515++)_0x153abd=_0x202e2b[_0x542515],_0x12d9b0['tweeners'][_0x153abd]=_0x12d9b0['tweeners'][_0x153abd]||[],_0x12d9b0['tweeners'][_0x153abd]['unshift'](_0xb9be96);

},'prefilters':[function(_0x2558be,_0x42f64c,_0x23e4a6){
var _0x3b23e4,_0xf50ae0,_0x5cd804,_0x53260e,_0x47bee1,_0x5d5422,_0xa72946,_0x583325,_0x4f4b51='width'in _0x42f64c||'height'in _0x42f64c,_0x4a7e4c=this,_0x47de89={

},_0x5eee9a=_0x2558be['style'],_0x394541=_0x2558be['nodeType']&&_0x7c9cde(_0x2558be),_0x1a84c1=_0x102f26['get'](_0x2558be,'fxshow');
_0x23e4a6['queue']||(_0x53260e=_0x18c7cc['_queueHooks'](_0x2558be,'fx'),null==_0x53260e['unqueued']&&(_0x53260e['unqueued']=0x0,_0x47bee1=_0x53260e['empty']['fire'],_0x53260e['empty']['fire']=function(){
_0x53260e['unqueued']||_0x47bee1();

}),_0x53260e['unqueued']++,_0x4a7e4c['always'](function(){
_0x4a7e4c['always'](function(){
_0x53260e['unqueued']--;
_0x18c7cc['queue'](_0x2558be,'fx')['length']||_0x53260e['empty']['fire']();

});

}));
for(_0x3b23e4 in _0x42f64c)if(_0xf50ae0=_0x42f64c[_0x3b23e4],_0x5be560['test'](_0xf50ae0)){
if(delete _0x42f64c[_0x3b23e4],_0x5cd804=_0x5cd804||'toggle'===_0xf50ae0,_0xf50ae0===(_0x394541?'hide':'show')){
if('show'!==_0xf50ae0||!_0x1a84c1||void 0x0===_0x1a84c1[_0x3b23e4])continue;
_0x394541=!0x0;

}_0x47de89[_0x3b23e4]=_0x1a84c1&&_0x1a84c1[_0x3b23e4]||_0x18c7cc['style'](_0x2558be,_0x3b23e4);

}if(_0x5d5422=!_0x18c7cc['isEmptyObject'](_0x42f64c),_0x5d5422||!_0x18c7cc['isEmptyObject'](_0x47de89))for(_0x3b23e4 in(_0x4f4b51&&0x1===_0x2558be['nodeType']&&(_0x23e4a6['overflow']=[_0x5eee9a['overflow'],_0x5eee9a['overflowX'],_0x5eee9a['overflowY']],_0xa72946=_0x1a84c1&&_0x1a84c1['display'],null==_0xa72946&&(_0xa72946=_0x102f26['get'](_0x2558be,'display')),_0x583325=_0x18c7cc['css'](_0x2558be,'display'),'none'===_0x583325&&(_0xa72946?_0x583325=_0xa72946:(_0x306373([_0x2558be],!0x0),_0xa72946=_0x2558be['style']['display']||_0xa72946,_0x583325=_0x18c7cc['css'](_0x2558be,'display'),_0x306373([_0x2558be]))),('inline'===_0x583325||'inline-block'===_0x583325&&null!=_0xa72946)&&'none'===_0x18c7cc['css'](_0x2558be,'float')&&(_0x5d5422||(_0x4a7e4c['done'](function(){
_0x5eee9a['display']=_0xa72946;

}),null==_0xa72946&&(_0x583325=_0x5eee9a['display'],_0xa72946='none'===_0x583325?'':_0x583325)),_0x5eee9a['display']='inline-block')),_0x23e4a6['overflow']&&(_0x5eee9a['overflow']='hidden',_0x4a7e4c['always'](function(){
_0x5eee9a['overflow']=_0x23e4a6['overflow'][0x0];
_0x5eee9a['overflowX']=_0x23e4a6['overflow'][0x1];
_0x5eee9a['overflowY']=_0x23e4a6['overflow'][0x2];

})),_0x5d5422=!0x1,_0x47de89))_0x5d5422||(_0x1a84c1?'hidden'in _0x1a84c1&&(_0x394541=_0x1a84c1['hidden']):_0x1a84c1=_0x102f26['access'](_0x2558be,'fxshow',{
'display':_0xa72946
}),_0x5cd804&&(_0x1a84c1['hidden']=!_0x394541),_0x394541&&_0x306373([_0x2558be],!0x0),_0x4a7e4c['done'](function(){
_0x394541||_0x306373([_0x2558be]);
_0x102f26['remove'](_0x2558be,'fxshow');
for(_0x3b23e4 in _0x47de89)_0x18c7cc['style'](_0x2558be,_0x3b23e4,_0x47de89[_0x3b23e4]);

})),_0x5d5422=_0x1c51d5(_0x394541?_0x1a84c1[_0x3b23e4]:0x0,_0x3b23e4,_0x4a7e4c),_0x3b23e4 in _0x1a84c1||(_0x1a84c1[_0x3b23e4]=_0x5d5422['start'],_0x394541&&(_0x5d5422['end']=_0x5d5422['start'],_0x5d5422['start']=0x0));

}],'prefilter':function(_0x1d6876,_0x498ffa){
_0x498ffa?_0x12d9b0['prefilters']['unshift'](_0x1d6876):_0x12d9b0['prefilters']['push'](_0x1d6876);

}
});
_0x18c7cc['speed']=function(_0x36c219,_0x8dfb02,_0x33a385){
var _0x4a4c1e=_0x36c219&&'object'==typeof _0x36c219?_0x18c7cc['extend']({

},_0x36c219):{
'complete':_0x33a385||!_0x33a385&&_0x8dfb02||_0x18c7cc['isFunction'](_0x36c219)&&_0x36c219,'duration':_0x36c219,'easing':_0x33a385&&_0x8dfb02||_0x8dfb02&&!_0x18c7cc['isFunction'](_0x8dfb02)&&_0x8dfb02
};
return _0x18c7cc['fx']['off']?_0x4a4c1e['duration']=0x0:'number'!=typeof _0x4a4c1e['duration']&&(_0x4a4c1e['duration']in _0x18c7cc['fx']['speeds']?_0x4a4c1e['duration']=_0x18c7cc['fx']['speeds'][_0x4a4c1e['duration']]:_0x4a4c1e['duration']=_0x18c7cc['fx']['speeds']['_default']),null!=_0x4a4c1e['queue']&&!0x0!==_0x4a4c1e['queue']||(_0x4a4c1e['queue']='fx'),_0x4a4c1e['old']=_0x4a4c1e['complete'],_0x4a4c1e['complete']=function(){
_0x18c7cc['isFunction'](_0x4a4c1e['old'])&&_0x4a4c1e['old']['call'](this);
_0x4a4c1e['queue']&&_0x18c7cc['dequeue'](this,_0x4a4c1e['queue']);

},_0x4a4c1e;

};
_0x18c7cc['fn']['extend']({
'fadeTo':function(_0x2d1eb7,_0x3b4314,_0x49d2a2,_0x425c5c){
return this['filter'](_0x7c9cde)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x3b4314
},_0x2d1eb7,_0x49d2a2,_0x425c5c);

},'animate':function(_0xc1f0a4,_0x45ed9f,_0x14d473,_0x106219){
var _0x54f7c0=_0x18c7cc['isEmptyObject'](_0xc1f0a4),_0x28bffe=_0x18c7cc['speed'](_0x45ed9f,_0x14d473,_0x106219);
_0x45ed9f=function(){
var _0x10d8fc=_0x12d9b0(this,_0x18c7cc['extend']({

},_0xc1f0a4),_0x28bffe);
(_0x54f7c0||_0x102f26['get'](this,'finish'))&&_0x10d8fc['stop'](!0x0);

};
return _0x45ed9f['finish']=_0x45ed9f,_0x54f7c0||!0x1===_0x28bffe['queue']?this['each'](_0x45ed9f):this['queue'](_0x28bffe['queue'],_0x45ed9f);

},'stop':function(_0x224946,_0x546dfa,_0x6c208){
var _0x3ffcb5=function(_0x1fb9ba){
var _0x1b36c2=_0x1fb9ba['stop'];
delete _0x1fb9ba['stop'];
_0x1b36c2(_0x6c208);

};
return'string'!=typeof _0x224946&&(_0x6c208=_0x546dfa,_0x546dfa=_0x224946,_0x224946=void 0x0),_0x546dfa&&!0x1!==_0x224946&&this['queue'](_0x224946||'fx',[]),this['each'](function(){
var _0x8954f4=!0x0,_0x2386c8=null!=_0x224946&&_0x224946+'queueHooks',_0x45987b=_0x18c7cc['timers'],_0x54605b=_0x102f26['get'](this);
if(_0x2386c8)_0x54605b[_0x2386c8]&&_0x54605b[_0x2386c8]['stop']&&_0x3ffcb5(_0x54605b[_0x2386c8]);
else for(_0x2386c8 in _0x54605b)_0x54605b[_0x2386c8]&&_0x54605b[_0x2386c8]['stop']&&_0x403a6a['test'](_0x2386c8)&&_0x3ffcb5(_0x54605b[_0x2386c8]);
for(_0x2386c8=_0x45987b['length'];
_0x2386c8--;
)_0x45987b[_0x2386c8]['elem']!==this||null!=_0x224946&&_0x45987b[_0x2386c8]['queue']!==_0x224946||(_0x45987b[_0x2386c8]['anim']['stop'](_0x6c208),_0x8954f4=!0x1,_0x45987b['splice'](_0x2386c8,0x1));
!_0x8954f4&&_0x6c208||_0x18c7cc['dequeue'](this,_0x224946);

});

},'finish':function(_0x3bdfcf){
return!0x1!==_0x3bdfcf&&(_0x3bdfcf=_0x3bdfcf||'fx'),this['each'](function(){
var _0x1852fc,_0x57d975=_0x102f26['get'](this),_0x5c20b5=_0x57d975[_0x3bdfcf+'queue'];
_0x1852fc=_0x57d975[_0x3bdfcf+'queueHooks'];
var _0x28235f=_0x18c7cc['timers'],_0x5a22e9=_0x5c20b5?_0x5c20b5['length']:0x0;
_0x57d975['finish']=!0x0;
_0x18c7cc['queue'](this,_0x3bdfcf,[]);
_0x1852fc&&_0x1852fc['stop']&&_0x1852fc['stop']['call'](this,!0x0);
for(_0x1852fc=_0x28235f['length'];
_0x1852fc--;
)_0x28235f[_0x1852fc]['elem']===this&&_0x28235f[_0x1852fc]['queue']===_0x3bdfcf&&(_0x28235f[_0x1852fc]['anim']['stop'](!0x0),_0x28235f['splice'](_0x1852fc,0x1));
for(_0x1852fc=0x0;
_0x1852fc<_0x5a22e9;
_0x1852fc++)_0x5c20b5[_0x1852fc]&&_0x5c20b5[_0x1852fc]['finish']&&_0x5c20b5[_0x1852fc]['finish']['call'](this);
delete _0x57d975['finish'];

});

}
});
_0x18c7cc['each'](['toggle','show','hide'],function(_0x16e8f0,_0x223271){
var _0x18db13=_0x18c7cc['fn'][_0x223271];
_0x18c7cc['fn'][_0x223271]=function(_0x4e5293,_0x30ab0c,_0x7a956){
return null==_0x4e5293||'boolean'==typeof _0x4e5293?_0x18db13['apply'](this,arguments):this['animate'](_0x643a8c(_0x223271,!0x0),_0x4e5293,_0x30ab0c,_0x7a956);

};

});
_0x18c7cc['each']({
'slideDown':_0x643a8c('show'),'slideUp':_0x643a8c('hide'),'slideToggle':_0x643a8c('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x2e8c6b,_0x2f97cb){
_0x18c7cc['fn'][_0x2e8c6b]=function(_0x1bf27b,_0x335a5e,_0x13b27d){
return this['animate'](_0x2f97cb,_0x1bf27b,_0x335a5e,_0x13b27d);

};

});
_0x18c7cc['timers']=[];
_0x18c7cc['fx']['tick']=function(){
var _0x28cc9a,_0x551580=0x0,_0xf0ec6=_0x18c7cc['timers'];
for(_0x430172=_0x18c7cc['now']();
_0x551580<_0xf0ec6['length'];
_0x551580++)_0x28cc9a=_0xf0ec6[_0x551580],_0x28cc9a()||_0xf0ec6[_0x551580]!==_0x28cc9a||_0xf0ec6['splice'](_0x551580--,0x1);
_0xf0ec6['length']||_0x18c7cc['fx']['stop']();
_0x430172=void 0x0;

};
_0x18c7cc['fx']['timer']=function(_0x12d3fc){
_0x18c7cc['timers']['push'](_0x12d3fc);
_0x18c7cc['fx']['start']();

};
_0x18c7cc['fx']['interval']=0xd;
_0x18c7cc['fx']['start']=function(){
_0x247102||(_0x247102=!0x0,_0x55f5bc());

};
_0x18c7cc['fx']['stop']=function(){
_0x247102=null;

};
_0x18c7cc['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x18c7cc['fn']['delay']=function(_0xd65685,_0xe6bc44){
return _0xd65685=_0x18c7cc['fx']?_0x18c7cc['fx']['speeds'][_0xd65685]||_0xd65685:_0xd65685,_0xe6bc44=_0xe6bc44||'fx',this['queue'](_0xe6bc44,function(_0x1cc948,_0x35a249){
var _0x20a0ef=_0x5babea['setTimeout'](_0x1cc948,_0xd65685);
_0x35a249['stop']=function(){
_0x5babea['clearTimeout'](_0x20a0ef);

};

});

};
var _0x22417a=_0x4b64eb['createElement']('input'),_0x79e77=_0x4b64eb['createElement']('select')['appendChild'](_0x4b64eb['createElement']('option'));
_0x22417a['type']='checkbox';
_0x43dc6f['checkOn']=''!==_0x22417a['value'];
_0x43dc6f['optSelected']=_0x79e77['selected'];
_0x22417a=_0x4b64eb['createElement']('input');
_0x22417a['value']='t';
_0x22417a['type']='radio';
_0x43dc6f['radioValue']='t'===_0x22417a['value'];
var _0xdff2ba,_0x56141d=_0x18c7cc['expr']['attrHandle'];
_0x18c7cc['fn']['extend']({
'attr':function(_0x4d2223,_0xc4e468){
return _0x39234d(this,_0x18c7cc['attr'],_0x4d2223,_0xc4e468,0x1<arguments['length']);

},'removeAttr':function(_0x34cf8e){
return this['each'](function(){
_0x18c7cc['removeAttr'](this,_0x34cf8e);

});

}
});
_0x18c7cc['extend']({
'attr':function(_0x3008fe,_0x585946,_0xef2746){
var _0x1483d7,_0x2081b6,_0x3915a4=_0x3008fe['nodeType'];
if(0x3!==_0x3915a4&&0x8!==_0x3915a4&&0x2!==_0x3915a4)return'undefined'==typeof _0x3008fe['getAttribute']?_0x18c7cc['prop'](_0x3008fe,_0x585946,_0xef2746):(0x1===_0x3915a4&&_0x18c7cc['isXMLDoc'](_0x3008fe)||(_0x2081b6=_0x18c7cc['attrHooks'][_0x585946['toLowerCase']()]||(_0x18c7cc['expr']['match']['bool']['test'](_0x585946)?_0xdff2ba:void 0x0)),void 0x0!==_0xef2746?null===_0xef2746?void _0x18c7cc['removeAttr'](_0x3008fe,_0x585946):_0x2081b6&&'set'in _0x2081b6&&void 0x0!==(_0x1483d7=_0x2081b6['set'](_0x3008fe,_0xef2746,_0x585946))?_0x1483d7:(_0x3008fe['setAttribute'](_0x585946,_0xef2746+''),_0xef2746):_0x2081b6&&'get'in _0x2081b6&&null!==(_0x1483d7=_0x2081b6['get'](_0x3008fe,_0x585946))?_0x1483d7:(_0x1483d7=_0x18c7cc['find']['attr'](_0x3008fe,_0x585946),null==_0x1483d7?void 0x0:_0x1483d7));

},'attrHooks':{
'type':{
'set':function(_0x142b09,_0x3b6914){
if(!_0x43dc6f['radioValue']&&'radio'===_0x3b6914&&_0x27c740(_0x142b09,'input')){
var _0x4e9cfd=_0x142b09['value'];
return _0x142b09['setAttribute']('type',_0x3b6914),_0x4e9cfd&&(_0x142b09['value']=_0x4e9cfd),_0x3b6914;

}
}
}
},'removeAttr':function(_0x112e03,_0x4d9272){
var _0x5e24ac,_0x1ec42d=0x0,_0x38158f=_0x4d9272&&_0x4d9272['match'](_0x22de04);
if(_0x38158f&&0x1===_0x112e03['nodeType'])for(;
_0x5e24ac=_0x38158f[_0x1ec42d++];
)_0x112e03['removeAttribute'](_0x5e24ac);

}
});
_0xdff2ba={
'set':function(_0x265bca,_0x690824,_0x2d9374){
return!0x1===_0x690824?_0x18c7cc['removeAttr'](_0x265bca,_0x2d9374):_0x265bca['setAttribute'](_0x2d9374,_0x2d9374),_0x2d9374;

}
};
_0x18c7cc['each'](_0x18c7cc['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x1ca2e7,_0x1ae07d){
var _0x6637d3=_0x56141d[_0x1ae07d]||_0x18c7cc['find']['attr'];
_0x56141d[_0x1ae07d]=function(_0x5d787d,_0xac82f4,_0x13f012){
var _0x5102e9,_0x411dc0,_0x52250a=_0xac82f4['toLowerCase']();
return _0x13f012||(_0x411dc0=_0x56141d[_0x52250a],_0x56141d[_0x52250a]=_0x5102e9,_0x5102e9=null!=_0x6637d3(_0x5d787d,_0xac82f4,_0x13f012)?_0x52250a:null,_0x56141d[_0x52250a]=_0x411dc0),_0x5102e9;

};

});
var _0x263b1f=/^(?:input|select|textarea|button)$/i,_0xef2dcd=/^(?:a|area)$/i;
_0x18c7cc['fn']['extend']({
'prop':function(_0x2ddd9a,_0x5178ee){
return _0x39234d(this,_0x18c7cc['prop'],_0x2ddd9a,_0x5178ee,0x1<arguments['length']);

},'removeProp':function(_0x5022f9){
return this['each'](function(){
delete this[_0x18c7cc['propFix'][_0x5022f9]||_0x5022f9];

});

}
});
_0x18c7cc['extend']({
'prop':function(_0x484f54,_0x4763ae,_0x154f31){
var _0x4a8de5,_0x20bbb6,_0x446ad8=_0x484f54['nodeType'];
if(0x3!==_0x446ad8&&0x8!==_0x446ad8&&0x2!==_0x446ad8)return 0x1===_0x446ad8&&_0x18c7cc['isXMLDoc'](_0x484f54)||(_0x4763ae=_0x18c7cc['propFix'][_0x4763ae]||_0x4763ae,_0x20bbb6=_0x18c7cc['propHooks'][_0x4763ae]),void 0x0!==_0x154f31?_0x20bbb6&&'set'in _0x20bbb6&&void 0x0!==(_0x4a8de5=_0x20bbb6['set'](_0x484f54,_0x154f31,_0x4763ae))?_0x4a8de5:_0x484f54[_0x4763ae]=_0x154f31:_0x20bbb6&&'get'in _0x20bbb6&&null!==(_0x4a8de5=_0x20bbb6['get'](_0x484f54,_0x4763ae))?_0x4a8de5:_0x484f54[_0x4763ae];

},'propHooks':{
'tabIndex':{
'get':function(_0x8e169b){
var _0x2e2c75=_0x18c7cc['find']['attr'](_0x8e169b,'tabindex');
return _0x2e2c75?parseInt(_0x2e2c75,0xa):_0x263b1f['test'](_0x8e169b['nodeName'])||_0xef2dcd['test'](_0x8e169b['nodeName'])&&_0x8e169b['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x43dc6f['optSelected']||(_0x18c7cc['propHooks']['selected']={
'get':function(_0x3b431d){
_0x3b431d=_0x3b431d['parentNode'];
return _0x3b431d&&_0x3b431d['parentNode']&&_0x3b431d['parentNode']['selectedIndex'],null;

},'set':function(_0x1280c7){
_0x1280c7=_0x1280c7['parentNode'];
_0x1280c7&&(_0x1280c7['selectedIndex'],_0x1280c7['parentNode']&&_0x1280c7['parentNode']['selectedIndex']);

}
});
_0x18c7cc['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x18c7cc['propFix'][this['toLowerCase']()]=this;

});
_0x18c7cc['fn']['extend']({
'addClass':function(_0x4ca9b9){
var _0x7e0755,_0x3783fb,_0x5d946c,_0x5b3dd3,_0x371317,_0x332086,_0x5a8e93=0x0;
if(_0x18c7cc['isFunction'](_0x4ca9b9))return this['each'](function(_0x34a2ab){
_0x18c7cc(this)['addClass'](_0x4ca9b9['call'](this,_0x34a2ab,_0x588269(this)));

});
if('string'==typeof _0x4ca9b9&&_0x4ca9b9)for(_0x7e0755=_0x4ca9b9['match'](_0x22de04)||[];
_0x3783fb=this[_0x5a8e93++];
)if(_0x5b3dd3=_0x588269(_0x3783fb),_0x5d946c=0x1===_0x3783fb['nodeType']&&'\x20'+_0x7a3311(_0x5b3dd3)+'\x20'){
for(_0x332086=0x0;
_0x371317=_0x7e0755[_0x332086++];
)0x0>_0x5d946c['indexOf']('\x20'+_0x371317+'\x20')&&(_0x5d946c+=_0x371317+'\x20');
_0x5d946c=_0x7a3311(_0x5d946c);
_0x5b3dd3!==_0x5d946c&&_0x3783fb['setAttribute']('class',_0x5d946c);

}return this;

},'removeClass':function(_0x321dfa){
var _0x2c276e,_0x111c95,_0x5a32eb,_0x5a7b77,_0x515529,_0x2fb7f9,_0x27505c=0x0;
if(_0x18c7cc['isFunction'](_0x321dfa))return this['each'](function(_0x55eab2){
_0x18c7cc(this)['removeClass'](_0x321dfa['call'](this,_0x55eab2,_0x588269(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x321dfa&&_0x321dfa)for(_0x2c276e=_0x321dfa['match'](_0x22de04)||[];
_0x111c95=this[_0x27505c++];
)if(_0x5a7b77=_0x588269(_0x111c95),_0x5a32eb=0x1===_0x111c95['nodeType']&&'\x20'+_0x7a3311(_0x5a7b77)+'\x20'){
for(_0x2fb7f9=0x0;
_0x515529=_0x2c276e[_0x2fb7f9++];
)for(;
-0x1<_0x5a32eb['indexOf']('\x20'+_0x515529+'\x20');
)_0x5a32eb=_0x5a32eb['replace']('\x20'+_0x515529+'\x20','\x20');
_0x5a32eb=_0x7a3311(_0x5a32eb);
_0x5a7b77!==_0x5a32eb&&_0x111c95['setAttribute']('class',_0x5a32eb);

}return this;

},'toggleClass':function(_0x163d73,_0x56e92b){
var _0xe2466b=typeof _0x163d73;
return'boolean'==typeof _0x56e92b&&'string'===_0xe2466b?_0x56e92b?this['addClass'](_0x163d73):this['removeClass'](_0x163d73):_0x18c7cc['isFunction'](_0x163d73)?this['each'](function(_0xfd20a1){
_0x18c7cc(this)['toggleClass'](_0x163d73['call'](this,_0xfd20a1,_0x588269(this),_0x56e92b),_0x56e92b);

}):this['each'](function(){
var _0x5a8a01,_0x2c5d07,_0x5a7894,_0x259fb7;
if('string'===_0xe2466b){
_0x2c5d07=0x0;
_0x5a7894=_0x18c7cc(this);
for(_0x259fb7=_0x163d73['match'](_0x22de04)||[];
_0x5a8a01=_0x259fb7[_0x2c5d07++];
)_0x5a7894['hasClass'](_0x5a8a01)?_0x5a7894['removeClass'](_0x5a8a01):_0x5a7894['addClass'](_0x5a8a01);

}else void 0x0!==_0x163d73&&'boolean'!==_0xe2466b||(_0x5a8a01=_0x588269(this),_0x5a8a01&&_0x102f26['set'](this,'__className__',_0x5a8a01),this['setAttribute']&&this['setAttribute']('class',_0x5a8a01||!0x1===_0x163d73?'':_0x102f26['get'](this,'__className__')||''));

});

},'hasClass':function(_0x21ef14){
var _0x9760be,_0x439be2=0x0;
for(_0x21ef14='\x20'+_0x21ef14+'\x20';
_0x9760be=this[_0x439be2++];
)if(0x1===_0x9760be['nodeType']&&-0x1<('\x20'+_0x7a3311(_0x588269(_0x9760be))+'\x20')['indexOf'](_0x21ef14))return!0x0;
return!0x1;

}
});
var _0x4f4478=/\r/g;
_0x18c7cc['fn']['extend']({
'val':function(_0x217713){
var _0x437f82,_0x9d0e0a,_0x57c3e8,_0x5b46c8=this[0x0];
if(arguments['length'])return _0x57c3e8=_0x18c7cc['isFunction'](_0x217713),this['each'](function(_0x26deae){
var _0x54c488;
0x1===this['nodeType']&&(_0x54c488=_0x57c3e8?_0x217713['call'](this,_0x26deae,_0x18c7cc(this)['val']()):_0x217713,null==_0x54c488?_0x54c488='':'number'==typeof _0x54c488?_0x54c488+='':Array['isArray'](_0x54c488)&&(_0x54c488=_0x18c7cc['map'](_0x54c488,function(_0x225802){
return null==_0x225802?'':_0x225802+'';

})),_0x437f82=_0x18c7cc['valHooks'][this['type']]||_0x18c7cc['valHooks'][this['nodeName']['toLowerCase']()],_0x437f82&&'set'in _0x437f82&&void 0x0!==_0x437f82['set'](this,_0x54c488,'value')||(this['value']=_0x54c488));

});
if(_0x5b46c8)return _0x437f82=_0x18c7cc['valHooks'][_0x5b46c8['type']]||_0x18c7cc['valHooks'][_0x5b46c8['nodeName']['toLowerCase']()],_0x437f82&&'get'in _0x437f82&&void 0x0!==(_0x9d0e0a=_0x437f82['get'](_0x5b46c8,'value'))?_0x9d0e0a:(_0x9d0e0a=_0x5b46c8['value'],'string'==typeof _0x9d0e0a?_0x9d0e0a['replace'](_0x4f4478,''):null==_0x9d0e0a?'':_0x9d0e0a);

}
});
_0x18c7cc['extend']({
'valHooks':{
'option':{
'get':function(_0x45b367){
var _0x1dbd63=_0x18c7cc['find']['attr'](_0x45b367,'value');
return null!=_0x1dbd63?_0x1dbd63:_0x7a3311(_0x18c7cc['text'](_0x45b367));

}
},'select':{
'get':function(_0x4456d0){
var _0x4b0fd6,_0x170c04,_0x2f70c3=_0x4456d0['options'],_0x141333=_0x4456d0['selectedIndex'],_0x4acdf9='select-one'===_0x4456d0['type'],_0x5bfdd0=_0x4acdf9?null:[],_0x92d870=_0x4acdf9?_0x141333+0x1:_0x2f70c3['length'];
for(_0x170c04=0x0>_0x141333?_0x92d870:_0x4acdf9?_0x141333:0x0;
_0x170c04<_0x92d870;
_0x170c04++)if(_0x4b0fd6=_0x2f70c3[_0x170c04],(_0x4b0fd6['selected']||_0x170c04===_0x141333)&&!_0x4b0fd6['disabled']&&(!_0x4b0fd6['parentNode']['disabled']||!_0x27c740(_0x4b0fd6['parentNode'],'optgroup'))){
if(_0x4456d0=_0x18c7cc(_0x4b0fd6)['val'](),_0x4acdf9)return _0x4456d0;
_0x5bfdd0['push'](_0x4456d0);

}return _0x5bfdd0;

},'set':function(_0x3e1a98,_0x328000){
for(var _0x2fafc3,_0x344d17,_0x326539=_0x3e1a98['options'],_0xdc8dd9=_0x18c7cc['makeArray'](_0x328000),_0x216bf3=_0x326539['length'];
_0x216bf3--;
)_0x344d17=_0x326539[_0x216bf3],(_0x344d17['selected']=-0x1<_0x18c7cc['inArray'](_0x18c7cc['valHooks']['option']['get'](_0x344d17),_0xdc8dd9))&&(_0x2fafc3=!0x0);
return _0x2fafc3||(_0x3e1a98['selectedIndex']=-0x1),_0xdc8dd9;

}
}
}
});
_0x18c7cc['each'](['radio','checkbox'],function(){
_0x18c7cc['valHooks'][this]={
'set':function(_0x3e6609,_0x121a7f){
if(Array['isArray'](_0x121a7f))return _0x3e6609['checked']=-0x1<_0x18c7cc['inArray'](_0x18c7cc(_0x3e6609)['val'](),_0x121a7f);

}
};
_0x43dc6f['checkOn']||(_0x18c7cc['valHooks'][this]['get']=function(_0x114448){
return null===_0x114448['getAttribute']('value')?'on':_0x114448['value'];

});

});
var _0x3f20c1=/^(?:focusinfocus|focusoutblur)$/;
_0x18c7cc['extend'](_0x18c7cc['event'],{
'trigger':function(_0x548241,_0x1018de,_0x432b3a,_0x54abab){
var _0x582fa0,_0x3d17ef,_0x5a2d4b,_0x79d8b9,_0x5e2f41,_0x50f407,_0x4298c0,_0x41eef7=[_0x432b3a||_0x4b64eb],_0x3ffe56=_0x4fcee5['call'](_0x548241,'type')?_0x548241['type']:_0x548241;
_0x582fa0=_0x4fcee5['call'](_0x548241,'namespace')?_0x548241['namespace']['split']('.'):[];
if(_0x3d17ef=_0x5a2d4b=_0x432b3a=_0x432b3a||_0x4b64eb,0x3!==_0x432b3a['nodeType']&&0x8!==_0x432b3a['nodeType']&&!_0x3f20c1['test'](_0x3ffe56+_0x18c7cc['event']['triggered'])&&(-0x1<_0x3ffe56['indexOf']('.')&&(_0x582fa0=_0x3ffe56['split']('.'),_0x3ffe56=_0x582fa0['shift'](),_0x582fa0['sort']()),_0x5e2f41=0x0>_0x3ffe56['indexOf'](':')&&'on'+_0x3ffe56,_0x548241=_0x548241[_0x18c7cc['expando']]?_0x548241:new _0x18c7cc['Event'](_0x3ffe56,'object'==typeof _0x548241&&_0x548241),_0x548241['isTrigger']=_0x54abab?0x2:0x3,_0x548241['namespace']=_0x582fa0['join']('.'),_0x548241['rnamespace']=_0x548241['namespace']?RegExp('(^|\x5c.)'+_0x582fa0['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x548241['result']=void 0x0,_0x548241['target']||(_0x548241['target']=_0x432b3a),_0x1018de=null==_0x1018de?[_0x548241]:_0x18c7cc['makeArray'](_0x1018de,[_0x548241]),_0x4298c0=_0x18c7cc['event']['special'][_0x3ffe56]||{

},_0x54abab||!_0x4298c0['trigger']||!0x1!==_0x4298c0['trigger']['apply'](_0x432b3a,_0x1018de))){
if(!_0x54abab&&!_0x4298c0['noBubble']&&!_0x18c7cc['isWindow'](_0x432b3a)){
_0x79d8b9=_0x4298c0['delegateType']||_0x3ffe56;
for(_0x3f20c1['test'](_0x79d8b9+_0x3ffe56)||(_0x3d17ef=_0x3d17ef['parentNode']);
_0x3d17ef;
_0x3d17ef=_0x3d17ef['parentNode'])_0x41eef7['push'](_0x3d17ef),_0x5a2d4b=_0x3d17ef;
_0x5a2d4b===(_0x432b3a['ownerDocument']||_0x4b64eb)&&_0x41eef7['push'](_0x5a2d4b['defaultView']||_0x5a2d4b['parentWindow']||_0x5babea);

}for(_0x582fa0=0x0;
(_0x3d17ef=_0x41eef7[_0x582fa0++])&&!_0x548241['isPropagationStopped']();
)_0x548241['type']=0x1<_0x582fa0?_0x79d8b9:_0x4298c0['bindType']||_0x3ffe56,(_0x50f407=(_0x102f26['get'](_0x3d17ef,'events')||{

})[_0x548241['type']]&&_0x102f26['get'](_0x3d17ef,'handle'))&&_0x50f407['apply'](_0x3d17ef,_0x1018de),(_0x50f407=_0x5e2f41&&_0x3d17ef[_0x5e2f41])&&_0x50f407['apply']&&_0x3fda63(_0x3d17ef)&&(_0x548241['result']=_0x50f407['apply'](_0x3d17ef,_0x1018de),!0x1===_0x548241['result']&&_0x548241['preventDefault']());
return _0x548241['type']=_0x3ffe56,_0x54abab||_0x548241['isDefaultPrevented']()||_0x4298c0['_default']&&!0x1!==_0x4298c0['_default']['apply'](_0x41eef7['pop'](),_0x1018de)||!_0x3fda63(_0x432b3a)||_0x5e2f41&&_0x18c7cc['isFunction'](_0x432b3a[_0x3ffe56])&&!_0x18c7cc['isWindow'](_0x432b3a)&&(_0x5a2d4b=_0x432b3a[_0x5e2f41],_0x5a2d4b&&(_0x432b3a[_0x5e2f41]=null),_0x18c7cc['event']['triggered']=_0x3ffe56,_0x432b3a[_0x3ffe56](),_0x18c7cc['event']['triggered']=void 0x0,_0x5a2d4b&&(_0x432b3a[_0x5e2f41]=_0x5a2d4b)),_0x548241['result'];

}
},'simulate':function(_0x6a7902,_0x3e105b,_0x3e153c){
_0x6a7902=_0x18c7cc['extend'](new _0x18c7cc['Event'](),_0x3e153c,{
'type':_0x6a7902,'isSimulated':!0x0
});
_0x18c7cc['event']['trigger'](_0x6a7902,null,_0x3e105b);

}
});
_0x18c7cc['fn']['extend']({
'trigger':function(_0x1b32e2,_0x2210a1){
return this['each'](function(){
_0x18c7cc['event']['trigger'](_0x1b32e2,_0x2210a1,this);

});

},'triggerHandler':function(_0x23848a,_0x2a531a){
var _0x9574bb=this[0x0];
if(_0x9574bb)return _0x18c7cc['event']['trigger'](_0x23848a,_0x2a531a,_0x9574bb,!0x0);

}
});
_0x18c7cc['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0xe5e9d4,_0x529f5c){
_0x18c7cc['fn'][_0x529f5c]=function(_0x2e845d,_0x28d9b3){
return 0x0<arguments['length']?this['on'](_0x529f5c,null,_0x2e845d,_0x28d9b3):this['trigger'](_0x529f5c);

};

});
_0x18c7cc['fn']['extend']({
'hover':function(_0x5bef8d,_0x5c24e1){
return this['mouseenter'](_0x5bef8d)['mouseleave'](_0x5c24e1||_0x5bef8d);

}
});
_0x43dc6f['focusin']='onfocusin'in _0x5babea;
_0x43dc6f['focusin']||_0x18c7cc['each']({
'focus':'focusin','blur':'focusout'
},function(_0x458ef3,_0x3233a7){
var _0x37b82d=function(_0x16b809){
_0x18c7cc['event']['simulate'](_0x3233a7,_0x16b809['target'],_0x18c7cc['event']['fix'](_0x16b809));

};
_0x18c7cc['event']['special'][_0x3233a7]={
'setup':function(){
var _0x13bb23=this['ownerDocument']||this,_0x1a73d2=_0x102f26['access'](_0x13bb23,_0x3233a7);
_0x1a73d2||_0x13bb23['addEventListener'](_0x458ef3,_0x37b82d,!0x0);
_0x102f26['access'](_0x13bb23,_0x3233a7,(_0x1a73d2||0x0)+0x1);

},'teardown':function(){
var _0x59fc0f=this['ownerDocument']||this,_0x2dbfe8=_0x102f26['access'](_0x59fc0f,_0x3233a7)-0x1;
_0x2dbfe8?_0x102f26['access'](_0x59fc0f,_0x3233a7,_0x2dbfe8):(_0x59fc0f['removeEventListener'](_0x458ef3,_0x37b82d,!0x0),_0x102f26['remove'](_0x59fc0f,_0x3233a7));

}
};

});
var _0xf7ead2=_0x5babea['location'],_0x56a236=_0x18c7cc['now'](),_0x2d7b1c=/\?/;
_0x18c7cc['parseXML']=function(_0x3349bd){
var _0x2364ad;
if(!_0x3349bd||'string'!=typeof _0x3349bd)return null;
try{
_0x2364ad=new _0x5babea['DOMParser']()['parseFromString'](_0x3349bd,'text/xml');

}catch(_0x40a6a9){
_0x2364ad=void 0x0;

}return _0x2364ad&&!_0x2364ad['getElementsByTagName']('parsererror')['length']||_0x18c7cc['error']('Invalid\x20XML:\x20'+_0x3349bd),_0x2364ad;

};
var _0x40501c=/\[\]$/,_0x238ee5=/\r?\n/g,_0x3d2ade=/^(?:submit|button|image|reset|file)$/i,_0x256575=/^(?:input|select|textarea|keygen)/i;
_0x18c7cc['param']=function(_0x2a3483,_0x27305f){
var _0xaf7a89,_0x25a410=[],_0x4e8d91=function(_0x19b8c9,_0x42ebcf){
var _0x3a5596=_0x18c7cc['isFunction'](_0x42ebcf)?_0x42ebcf():_0x42ebcf;
_0x25a410[_0x25a410['length']]=encodeURIComponent(_0x19b8c9)+'='+encodeURIComponent(null==_0x3a5596?'':_0x3a5596);

};
if(Array['isArray'](_0x2a3483)||_0x2a3483['jquery']&&!_0x18c7cc['isPlainObject'](_0x2a3483))_0x18c7cc['each'](_0x2a3483,function(){
_0x4e8d91(this['name'],this['value']);

});
else for(_0xaf7a89 in _0x2a3483)_0x18b9b7(_0xaf7a89,_0x2a3483[_0xaf7a89],_0x27305f,_0x4e8d91);
return _0x25a410['join']('&');

};
_0x18c7cc['fn']['extend']({
'serialize':function(){
return _0x18c7cc['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x465271=_0x18c7cc['prop'](this,'elements');
return _0x465271?_0x18c7cc['makeArray'](_0x465271):this;

})['filter'](function(){
var _0x194412=this['type'];
return this['name']&&!_0x18c7cc(this)['is'](':disabled')&&_0x256575['test'](this['nodeName'])&&!_0x3d2ade['test'](_0x194412)&&(this['checked']||!_0x43216a['test'](_0x194412));

})['map'](function(_0x473e0f,_0x407829){
var _0x2b9485=_0x18c7cc(this)['val']();
return null==_0x2b9485?null:Array['isArray'](_0x2b9485)?_0x18c7cc['map'](_0x2b9485,function(_0x2737e8){
return{
'name':_0x407829['name'],'value':_0x2737e8['replace'](_0x238ee5,'\x0d\x0a')
};

}):{
'name':_0x407829['name'],'value':_0x2b9485['replace'](_0x238ee5,'\x0d\x0a')
};

})['get']();

}
});
var _0x570df0=/%20/g,_0x472dff=/#.*$/,_0x10d23f=/([?&])_=[^&]*/,_0x3dfb92=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4094d4=/^(?:GET|HEAD)$/,_0x9d2105=/^\/\//,_0x2f536c={

},_0x28f124={

},_0x33000b='*/'['concat']('*'),_0x42cc8c=_0x4b64eb['createElement']('a');
_0x42cc8c['href']=_0xf7ead2['href'];
_0x18c7cc['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0xf7ead2['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0xf7ead2['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x33000b,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x18c7cc['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x11ae44,_0xf29d08){
return _0xf29d08?_0x1cf857(_0x1cf857(_0x11ae44,_0x18c7cc['ajaxSettings']),_0xf29d08):_0x1cf857(_0x18c7cc['ajaxSettings'],_0x11ae44);

},'ajaxPrefilter':_0x97e502(_0x2f536c),'ajaxTransport':_0x97e502(_0x28f124),'ajax':function(_0x422784,_0x48bbca){
function _0x49b2ce(_0x51bc0a,_0x260478,_0x19a85e,_0x2430c6){
var _0x402234,_0x1346e8,_0x272e54,_0x2b3a3d,_0xbacbfe=_0x260478;
if(!_0x119c12){
_0x119c12=!0x0;
_0x5922af&&_0x5babea['clearTimeout'](_0x5922af);
_0x26045c=void 0x0;
_0x4e3441=_0x2430c6||'';
_0x423f17['readyState']=0x0<_0x51bc0a?0x4:0x0;
_0x2430c6=0xc8<=_0x51bc0a&&0x12c>_0x51bc0a||0x130===_0x51bc0a;
if(_0x19a85e){
_0x272e54=_0x522acb;
for(var _0x2e3da3=_0x423f17,_0x4b293b,_0x46d7d8,_0x2a953c,_0xfa5b6,_0xa62fde=_0x272e54['contents'],_0x340b52=_0x272e54['dataTypes'];
'*'===_0x340b52[0x0];
)_0x340b52['shift'](),void 0x0===_0x4b293b&&(_0x4b293b=_0x272e54['mimeType']||_0x2e3da3['getResponseHeader']('Content-Type'));
if(_0x4b293b)for(_0x46d7d8 in _0xa62fde)if(_0xa62fde[_0x46d7d8]&&_0xa62fde[_0x46d7d8]['test'](_0x4b293b)){
_0x340b52['unshift'](_0x46d7d8);
break;

}if(_0x340b52[0x0]in _0x19a85e)_0x2a953c=_0x340b52[0x0];
else{
for(_0x46d7d8 in _0x19a85e){
if(!_0x340b52[0x0]||_0x272e54['converters'][_0x46d7d8+'\x20'+_0x340b52[0x0]]){
_0x2a953c=_0x46d7d8;
break;

}_0xfa5b6||(_0xfa5b6=_0x46d7d8);

}_0x2a953c=_0x2a953c||_0xfa5b6;

}_0x272e54=_0x19a85e=_0x2a953c?(_0x2a953c!==_0x340b52[0x0]&&_0x340b52['unshift'](_0x2a953c),_0x19a85e[_0x2a953c]):void 0x0;

}var _0x180dc3;
_0x452388:{
_0x19a85e=_0x522acb;
_0x4b293b=_0x272e54;
_0x46d7d8=_0x423f17;
_0x2a953c=_0x2430c6;
var _0x10878f,_0x2dc1c5,_0x5e24df;
_0x272e54={

};
_0x2e3da3=_0x19a85e['dataTypes']['slice']();
if(_0x2e3da3[0x1])for(_0x10878f in _0x19a85e['converters'])_0x272e54[_0x10878f['toLowerCase']()]=_0x19a85e['converters'][_0x10878f];
for(_0xfa5b6=_0x2e3da3['shift']();
_0xfa5b6;
)if(_0x19a85e['responseFields'][_0xfa5b6]&&(_0x46d7d8[_0x19a85e['responseFields'][_0xfa5b6]]=_0x4b293b),!_0x5e24df&&_0x2a953c&&_0x19a85e['dataFilter']&&(_0x4b293b=_0x19a85e['dataFilter'](_0x4b293b,_0x19a85e['dataType'])),_0x5e24df=_0xfa5b6,_0xfa5b6=_0x2e3da3['shift']())if('*'===_0xfa5b6)_0xfa5b6=_0x5e24df;
else if('*'!==_0x5e24df&&_0x5e24df!==_0xfa5b6){
if(_0x10878f=_0x272e54[_0x5e24df+'\x20'+_0xfa5b6]||_0x272e54['*\x20'+_0xfa5b6],!_0x10878f)for(_0x180dc3 in _0x272e54)if(_0x2dc1c5=_0x180dc3['split']('\x20'),_0x2dc1c5[0x1]===_0xfa5b6&&(_0x10878f=_0x272e54[_0x5e24df+'\x20'+_0x2dc1c5[0x0]]||_0x272e54['*\x20'+_0x2dc1c5[0x0]])){
!0x0===_0x10878f?_0x10878f=_0x272e54[_0x180dc3]:!0x0!==_0x272e54[_0x180dc3]&&(_0xfa5b6=_0x2dc1c5[0x0],_0x2e3da3['unshift'](_0x2dc1c5[0x1]));
break;

}if(!0x0!==_0x10878f)if(_0x10878f&&_0x19a85e['throws'])_0x4b293b=_0x10878f(_0x4b293b);
else try{
_0x4b293b=_0x10878f(_0x4b293b);

}catch(_0x3bd71a){
_0x180dc3={
'state':'parsererror','error':_0x10878f?_0x3bd71a:'No\x20conversion\x20from\x20'+_0x5e24df+'\x20to\x20'+_0xfa5b6
};
break _0x452388;

}
}_0x180dc3={
'state':'success','data':_0x4b293b
};

}_0x272e54=_0x180dc3;
_0x2430c6?(_0x522acb['ifModified']&&(_0x2b3a3d=_0x423f17['getResponseHeader']('Last-Modified'),_0x2b3a3d&&(_0x18c7cc['lastModified'][_0x3e6f87]=_0x2b3a3d),_0x2b3a3d=_0x423f17['getResponseHeader']('etag'),_0x2b3a3d&&(_0x18c7cc['etag'][_0x3e6f87]=_0x2b3a3d)),0xcc===_0x51bc0a||'HEAD'===_0x522acb['type']?_0xbacbfe='nocontent':0x130===_0x51bc0a?_0xbacbfe='notmodified':(_0xbacbfe=_0x272e54['state'],_0x402234=_0x272e54['data'],_0x1346e8=_0x272e54['error'],_0x2430c6=!_0x1346e8)):(_0x1346e8=_0xbacbfe,!_0x51bc0a&&_0xbacbfe||(_0xbacbfe='error',0x0>_0x51bc0a&&(_0x51bc0a=0x0)));
_0x423f17['status']=_0x51bc0a;
_0x423f17['statusText']=(_0x260478||_0xbacbfe)+'';
_0x2430c6?_0x5b4ac3['resolveWith'](_0x47e842,[_0x402234,_0xbacbfe,_0x423f17]):_0x5b4ac3['rejectWith'](_0x47e842,[_0x423f17,_0xbacbfe,_0x1346e8]);
_0x423f17['statusCode'](_0x18416b);
_0x18416b=void 0x0;
_0x1b5ac3&&_0x48e106['trigger'](_0x2430c6?'ajaxSuccess':'ajaxError',[_0x423f17,_0x522acb,_0x2430c6?_0x402234:_0x1346e8]);
_0x9de36['fireWith'](_0x47e842,[_0x423f17,_0xbacbfe]);
_0x1b5ac3&&(_0x48e106['trigger']('ajaxComplete',[_0x423f17,_0x522acb]),--_0x18c7cc['active']||_0x18c7cc['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x422784&&(_0x48bbca=_0x422784,_0x422784=void 0x0);
_0x48bbca=_0x48bbca||{

};
var _0x26045c,_0x3e6f87,_0x4e3441,_0x197fbf,_0x5922af,_0x3f2c5e,_0x119c12,_0x1b5ac3,_0x4528c5,_0x48b7e0,_0x522acb=_0x18c7cc['ajaxSetup']({

},_0x48bbca),_0x47e842=_0x522acb['context']||_0x522acb,_0x48e106=_0x522acb['context']&&(_0x47e842['nodeType']||_0x47e842['jquery'])?_0x18c7cc(_0x47e842):_0x18c7cc['event'],_0x5b4ac3=_0x18c7cc['Deferred'](),_0x9de36=_0x18c7cc['Callbacks']('once\x20memory'),_0x18416b=_0x522acb['statusCode']||{

},_0x39843b={

},_0x4f86e0={

},_0x2bc624='canceled',_0x423f17={
'readyState':0x0,'getResponseHeader':function(_0x24cc7b){
var _0x3e08f6;
if(_0x119c12){
if(!_0x197fbf)for(_0x197fbf={

};
_0x3e08f6=_0x3dfb92['exec'](_0x4e3441);
)_0x197fbf[_0x3e08f6[0x1]['toLowerCase']()]=_0x3e08f6[0x2];
_0x3e08f6=_0x197fbf[_0x24cc7b['toLowerCase']()];

}return null==_0x3e08f6?null:_0x3e08f6;

},'getAllResponseHeaders':function(){
return _0x119c12?_0x4e3441:null;

},'setRequestHeader':function(_0x24fc47,_0x1aac42){
return null==_0x119c12&&(_0x24fc47=_0x4f86e0[_0x24fc47['toLowerCase']()]=_0x4f86e0[_0x24fc47['toLowerCase']()]||_0x24fc47,_0x39843b[_0x24fc47]=_0x1aac42),this;

},'overrideMimeType':function(_0x61c7e8){
return null==_0x119c12&&(_0x522acb['mimeType']=_0x61c7e8),this;

},'statusCode':function(_0x4e75d6){
var _0x1db7da;
if(_0x4e75d6)if(_0x119c12)_0x423f17['always'](_0x4e75d6[_0x423f17['status']]);
else for(_0x1db7da in _0x4e75d6)_0x18416b[_0x1db7da]=[_0x18416b[_0x1db7da],_0x4e75d6[_0x1db7da]];
return this;

},'abort':function(_0xf3d7ab){
_0xf3d7ab=_0xf3d7ab||_0x2bc624;
return _0x26045c&&_0x26045c['abort'](_0xf3d7ab),_0x49b2ce(0x0,_0xf3d7ab),this;

}
};
if(_0x5b4ac3['promise'](_0x423f17),_0x522acb['url']=((_0x422784||_0x522acb['url']||_0xf7ead2['href'])+'')['replace'](_0x9d2105,_0xf7ead2['protocol']+'//'),_0x522acb['type']=_0x48bbca['method']||_0x48bbca['type']||_0x522acb['method']||_0x522acb['type'],_0x522acb['dataTypes']=(_0x522acb['dataType']||'*')['toLowerCase']()['match'](_0x22de04)||[''],null==_0x522acb['crossDomain']){
_0x3f2c5e=_0x4b64eb['createElement']('a');
try{
_0x3f2c5e['href']=_0x522acb['url'],_0x3f2c5e['href']=_0x3f2c5e['href'],_0x522acb['crossDomain']=_0x42cc8c['protocol']+'//'+_0x42cc8c['host']!=_0x3f2c5e['protocol']+'//'+_0x3f2c5e['host'];

}catch(_0x500c0d){
_0x522acb['crossDomain']=!0x0;

}
}if(_0x522acb['data']&&_0x522acb['processData']&&'string'!=typeof _0x522acb['data']&&(_0x522acb['data']=_0x18c7cc['param'](_0x522acb['data'],_0x522acb['traditional'])),_0x2c9f1c(_0x2f536c,_0x522acb,_0x48bbca,_0x423f17),_0x119c12)return _0x423f17;
(_0x1b5ac3=_0x18c7cc['event']&&_0x522acb['global'])&&0x0===_0x18c7cc['active']++&&_0x18c7cc['event']['trigger']('ajaxStart');
_0x522acb['type']=_0x522acb['type']['toUpperCase']();
_0x522acb['hasContent']=!_0x4094d4['test'](_0x522acb['type']);
_0x3e6f87=_0x522acb['url']['replace'](_0x472dff,'');
_0x522acb['hasContent']?_0x522acb['data']&&_0x522acb['processData']&&0x0===(_0x522acb['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x522acb['data']=_0x522acb['data']['replace'](_0x570df0,'+')):(_0x48b7e0=_0x522acb['url']['slice'](_0x3e6f87['length']),_0x522acb['data']&&(_0x3e6f87+=(_0x2d7b1c['test'](_0x3e6f87)?'&':'?')+_0x522acb['data'],delete _0x522acb['data']),!0x1===_0x522acb['cache']&&(_0x3e6f87=_0x3e6f87['replace'](_0x10d23f,'$1'),_0x48b7e0=(_0x2d7b1c['test'](_0x3e6f87)?'&':'?')+'_='+_0x56a236++ +_0x48b7e0),_0x522acb['url']=_0x3e6f87+_0x48b7e0);
_0x522acb['ifModified']&&(_0x18c7cc['lastModified'][_0x3e6f87]&&_0x423f17['setRequestHeader']('If-Modified-Since',_0x18c7cc['lastModified'][_0x3e6f87]),_0x18c7cc['etag'][_0x3e6f87]&&_0x423f17['setRequestHeader']('If-None-Match',_0x18c7cc['etag'][_0x3e6f87]));
(_0x522acb['data']&&_0x522acb['hasContent']&&!0x1!==_0x522acb['contentType']||_0x48bbca['contentType'])&&_0x423f17['setRequestHeader']('Content-Type',_0x522acb['contentType']);
_0x423f17['setRequestHeader']('Accept',_0x522acb['dataTypes'][0x0]&&_0x522acb['accepts'][_0x522acb['dataTypes'][0x0]]?_0x522acb['accepts'][_0x522acb['dataTypes'][0x0]]+('*'!==_0x522acb['dataTypes'][0x0]?',\x20'+_0x33000b+';
\x20q=0.01':''):_0x522acb['accepts']['*']);
for(_0x4528c5 in _0x522acb['headers'])_0x423f17['setRequestHeader'](_0x4528c5,_0x522acb['headers'][_0x4528c5]);
if(_0x522acb['beforeSend']&&(!0x1===_0x522acb['beforeSend']['call'](_0x47e842,_0x423f17,_0x522acb)||_0x119c12))return _0x423f17['abort']();
if(_0x2bc624='abort',_0x9de36['add'](_0x522acb['complete']),_0x423f17['done'](_0x522acb['success']),_0x423f17['fail'](_0x522acb['error']),_0x26045c=_0x2c9f1c(_0x28f124,_0x522acb,_0x48bbca,_0x423f17)){
if(_0x423f17['readyState']=0x1,_0x1b5ac3&&_0x48e106['trigger']('ajaxSend',[_0x423f17,_0x522acb]),_0x119c12)return _0x423f17;
_0x522acb['async']&&0x0<_0x522acb['timeout']&&(_0x5922af=_0x5babea['setTimeout'](function(){
_0x423f17['abort']('timeout');

},_0x522acb['timeout']));
try{
_0x119c12=!0x1,_0x26045c['send'](_0x39843b,_0x49b2ce);

}catch(_0x4d6e77){
if(_0x119c12)throw _0x4d6e77;
_0x49b2ce(-0x1,_0x4d6e77);

}
}else _0x49b2ce(-0x1,'No\x20Transport');
return _0x423f17;

},'getJSON':function(_0x5718bf,_0x1d182e,_0x1d0657){
return _0x18c7cc['get'](_0x5718bf,_0x1d182e,_0x1d0657,'json');

},'getScript':function(_0x205baf,_0x2004c4){
return _0x18c7cc['get'](_0x205baf,void 0x0,_0x2004c4,'script');

}
});
_0x18c7cc['each'](['get','post'],function(_0x5d45ec,_0x39dcaf){
_0x18c7cc[_0x39dcaf]=function(_0x4a02ec,_0x399a28,_0xffa86f,_0x36a8d9){
return _0x18c7cc['isFunction'](_0x399a28)&&(_0x36a8d9=_0x36a8d9||_0xffa86f,_0xffa86f=_0x399a28,_0x399a28=void 0x0),_0x18c7cc['ajax'](_0x18c7cc['extend']({
'url':_0x4a02ec,'type':_0x39dcaf,'dataType':_0x36a8d9,'data':_0x399a28,'success':_0xffa86f
},_0x18c7cc['isPlainObject'](_0x4a02ec)&&_0x4a02ec));

};

});
_0x18c7cc['_evalUrl']=function(_0x4d7b73){
return _0x18c7cc['ajax']({
'url':_0x4d7b73,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x18c7cc['fn']['extend']({
'wrapAll':function(_0x18a776){
var _0x47d4b3;
return this[0x0]&&(_0x18c7cc['isFunction'](_0x18a776)&&(_0x18a776=_0x18a776['call'](this[0x0])),_0x47d4b3=_0x18c7cc(_0x18a776,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x47d4b3['insertBefore'](this[0x0]),_0x47d4b3['map'](function(){
for(var _0x370d30=this;
_0x370d30['firstElementChild'];
)_0x370d30=_0x370d30['firstElementChild'];
return _0x370d30;

})['append'](this)),this;

},'wrapInner':function(_0x192eb9){
return _0x18c7cc['isFunction'](_0x192eb9)?this['each'](function(_0x7b73ca){
_0x18c7cc(this)['wrapInner'](_0x192eb9['call'](this,_0x7b73ca));

}):this['each'](function(){
var _0x2514e2=_0x18c7cc(this),_0x446e34=_0x2514e2['contents']();
_0x446e34['length']?_0x446e34['wrapAll'](_0x192eb9):_0x2514e2['append'](_0x192eb9);

});

},'wrap':function(_0x13ed6a){
var _0x3bd97c=_0x18c7cc['isFunction'](_0x13ed6a);
return this['each'](function(_0x355273){
_0x18c7cc(this)['wrapAll'](_0x3bd97c?_0x13ed6a['call'](this,_0x355273):_0x13ed6a);

});

},'unwrap':function(_0x1cead8){
return this['parent'](_0x1cead8)['not']('body')['each'](function(){
_0x18c7cc(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x18c7cc['expr']['pseudos']['hidden']=function(_0xde5f49){
return!_0x18c7cc['expr']['pseudos']['visible'](_0xde5f49);

};
_0x18c7cc['expr']['pseudos']['visible']=function(_0x55c15d){
return!(!_0x55c15d['offsetWidth']&&!_0x55c15d['offsetHeight']&&!_0x55c15d['getClientRects']()['length']);

};
_0x18c7cc['ajaxSettings']['xhr']=function(){
try{
return new _0x5babea['XMLHttpRequest']();

}catch(_0x36125c){

}
};
var _0x293d0f={
'0':0xc8,1223:0xcc
},_0x13a5be=_0x18c7cc['ajaxSettings']['xhr']();
_0x43dc6f['cors']=!!_0x13a5be&&'withCredentials'in _0x13a5be;
_0x43dc6f['ajax']=_0x13a5be=!!_0x13a5be;
_0x18c7cc['ajaxTransport'](function(_0x5285a0){
var _0x3b7685,_0x4a548d;
if(_0x43dc6f['cors']||_0x13a5be&&!_0x5285a0['crossDomain'])return{
'send':function(_0x1d5b5e,_0x177301){
var _0x574f16,_0x55bee7=_0x5285a0['xhr']();
if(_0x55bee7['open'](_0x5285a0['type'],_0x5285a0['url'],_0x5285a0['async'],_0x5285a0['username'],_0x5285a0['password']),_0x5285a0['xhrFields'])for(_0x574f16 in _0x5285a0['xhrFields'])_0x55bee7[_0x574f16]=_0x5285a0['xhrFields'][_0x574f16];
_0x5285a0['mimeType']&&_0x55bee7['overrideMimeType']&&_0x55bee7['overrideMimeType'](_0x5285a0['mimeType']);
_0x5285a0['crossDomain']||_0x1d5b5e['X-Requested-With']||(_0x1d5b5e['X-Requested-With']='XMLHttpRequest');
for(_0x574f16 in _0x1d5b5e)_0x55bee7['setRequestHeader'](_0x574f16,_0x1d5b5e[_0x574f16]);
_0x3b7685=function(_0x785c9c){
return function(){
_0x3b7685&&(_0x3b7685=_0x4a548d=_0x55bee7['onload']=_0x55bee7['onerror']=_0x55bee7['onabort']=_0x55bee7['onreadystatechange']=null,'abort'===_0x785c9c?_0x55bee7['abort']():'error'===_0x785c9c?'number'!=typeof _0x55bee7['status']?_0x177301(0x0,'error'):_0x177301(_0x55bee7['status'],_0x55bee7['statusText']):_0x177301(_0x293d0f[_0x55bee7['status']]||_0x55bee7['status'],_0x55bee7['statusText'],'text'!==(_0x55bee7['responseType']||'text')||'string'!=typeof _0x55bee7['responseText']?{
'binary':_0x55bee7['response']
}:{
'text':_0x55bee7['responseText']
},_0x55bee7['getAllResponseHeaders']()));

};

};
_0x55bee7['onload']=_0x3b7685();
_0x4a548d=_0x55bee7['onerror']=_0x3b7685('error');
void 0x0!==_0x55bee7['onabort']?_0x55bee7['onabort']=_0x4a548d:_0x55bee7['onreadystatechange']=function(){
0x4===_0x55bee7['readyState']&&_0x5babea['setTimeout'](function(){
_0x3b7685&&_0x4a548d();

});

};
_0x3b7685=_0x3b7685('abort');
try{
_0x55bee7['send'](_0x5285a0['hasContent']&&_0x5285a0['data']||null);

}catch(_0x6e1f87){
if(_0x3b7685)throw _0x6e1f87;

}
},'abort':function(){
_0x3b7685&&_0x3b7685();

}
};

});
_0x18c7cc['ajaxPrefilter'](function(_0x51f8c2){
_0x51f8c2['crossDomain']&&(_0x51f8c2['contents']['script']=!0x1);

});
_0x18c7cc['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x3eed1c){
return _0x18c7cc['globalEval'](_0x3eed1c),_0x3eed1c;

}
}
});
_0x18c7cc['ajaxPrefilter']('script',function(_0x370378){
void 0x0===_0x370378['cache']&&(_0x370378['cache']=!0x1);
_0x370378['crossDomain']&&(_0x370378['type']='GET');

});
_0x18c7cc['ajaxTransport']('script',function(_0x1b524a){
if(_0x1b524a['crossDomain']){
var _0x2b2596,_0x2c2665;
return{
'send':function(_0x10c84c,_0x1152e4){
_0x2b2596=_0x18c7cc('<script>')['prop']({
'charset':_0x1b524a['scriptCharset'],'src':_0x1b524a['url']
})['on']('load\x20error',_0x2c2665=function(_0x501e92){
_0x2b2596['remove']();
_0x2c2665=null;
_0x501e92&&_0x1152e4('error'===_0x501e92['type']?0x194:0xc8,_0x501e92['type']);

});
_0x4b64eb['head']['appendChild'](_0x2b2596[0x0]);

},'abort':function(){
_0x2c2665&&_0x2c2665();

}
};

}
});
var _0x46a674=[],_0x315278=/(=)\?(?=&|$)|\?\?/;
_0x18c7cc['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x57f2c1=_0x46a674['pop']()||_0x18c7cc['expando']+'_'+_0x56a236++;
return this[_0x57f2c1]=!0x0,_0x57f2c1;

}
});
_0x18c7cc['ajaxPrefilter']('json\x20jsonp',function(_0x72de18,_0x15b97c,_0x32bbe3){
var _0x1c76b6,_0x4e0898,_0x478876,_0x1210b8=!0x1!==_0x72de18['jsonp']&&(_0x315278['test'](_0x72de18['url'])?'url':'string'==typeof _0x72de18['data']&&0x0===(_0x72de18['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x315278['test'](_0x72de18['data'])&&'data');
if(_0x1210b8||'jsonp'===_0x72de18['dataTypes'][0x0])return _0x1c76b6=_0x72de18['jsonpCallback']=_0x18c7cc['isFunction'](_0x72de18['jsonpCallback'])?_0x72de18['jsonpCallback']():_0x72de18['jsonpCallback'],_0x1210b8?_0x72de18[_0x1210b8]=_0x72de18[_0x1210b8]['replace'](_0x315278,'$1'+_0x1c76b6):!0x1!==_0x72de18['jsonp']&&(_0x72de18['url']+=(_0x2d7b1c['test'](_0x72de18['url'])?'&':'?')+_0x72de18['jsonp']+'='+_0x1c76b6),_0x72de18['converters']['script\x20json']=function(){
return _0x478876||_0x18c7cc['error'](_0x1c76b6+'\x20was\x20not\x20called'),_0x478876[0x0];

},_0x72de18['dataTypes'][0x0]='json',_0x4e0898=_0x5babea[_0x1c76b6],_0x5babea[_0x1c76b6]=function(){
_0x478876=arguments;

},_0x32bbe3['always'](function(){
void 0x0===_0x4e0898?_0x18c7cc(_0x5babea)['removeProp'](_0x1c76b6):_0x5babea[_0x1c76b6]=_0x4e0898;
_0x72de18[_0x1c76b6]&&(_0x72de18['jsonpCallback']=_0x15b97c['jsonpCallback'],_0x46a674['push'](_0x1c76b6));
_0x478876&&_0x18c7cc['isFunction'](_0x4e0898)&&_0x4e0898(_0x478876[0x0]);
_0x478876=_0x4e0898=void 0x0;

}),'script';

});
var _0x378e15=_0x43dc6f,_0x395d72,_0x516f79=_0x4b64eb['implementation']['createHTMLDocument']('')['body'];
_0x395d72=(_0x516f79['innerHTML']='<form></form><form></form>',0x2===_0x516f79['childNodes']['length']);
_0x378e15['createHTMLDocument']=_0x395d72;
_0x18c7cc['parseHTML']=function(_0x297dc0,_0x29ad28,_0x16342d){
if('string'!=typeof _0x297dc0)return[];
'boolean'==typeof _0x29ad28&&(_0x16342d=_0x29ad28,_0x29ad28=!0x1);
var _0x1d3b81,_0x507361,_0x4bf0b9;
return _0x29ad28||(_0x43dc6f['createHTMLDocument']?(_0x29ad28=_0x4b64eb['implementation']['createHTMLDocument'](''),_0x1d3b81=_0x29ad28['createElement']('base'),_0x1d3b81['href']=_0x4b64eb['location']['href'],_0x29ad28['head']['appendChild'](_0x1d3b81)):_0x29ad28=_0x4b64eb),_0x507361=_0x266d4f['exec'](_0x297dc0),_0x4bf0b9=!_0x16342d&&[],_0x507361?[_0x29ad28['createElement'](_0x507361[0x1])]:(_0x507361=_0x367323([_0x297dc0],_0x29ad28,_0x4bf0b9),_0x4bf0b9&&_0x4bf0b9['length']&&_0x18c7cc(_0x4bf0b9)['remove'](),_0x18c7cc['merge']([],_0x507361['childNodes']));

};
_0x18c7cc['fn']['load']=function(_0x158f03,_0x1765dd,_0xfebef8){
var _0x1b6fdb,_0x103ca0,_0x5a7eff,_0x4ab534=this,_0x4d7318=_0x158f03['indexOf']('\x20');
return-0x1<_0x4d7318&&(_0x1b6fdb=_0x7a3311(_0x158f03['slice'](_0x4d7318)),_0x158f03=_0x158f03['slice'](0x0,_0x4d7318)),_0x18c7cc['isFunction'](_0x1765dd)?(_0xfebef8=_0x1765dd,_0x1765dd=void 0x0):_0x1765dd&&'object'==typeof _0x1765dd&&(_0x103ca0='POST'),0x0<_0x4ab534['length']&&_0x18c7cc['ajax']({
'url':_0x158f03,'type':_0x103ca0||'GET','dataType':'html','data':_0x1765dd
})['done'](function(_0x1dfeda){
_0x5a7eff=arguments;
_0x4ab534['html'](_0x1b6fdb?_0x18c7cc('<div>')['append'](_0x18c7cc['parseHTML'](_0x1dfeda))['find'](_0x1b6fdb):_0x1dfeda);

})['always'](_0xfebef8&&function(_0x1b3758,_0x5f48cf){
_0x4ab534['each'](function(){
_0xfebef8['apply'](this,_0x5a7eff||[_0x1b3758['responseText'],_0x5f48cf,_0x1b3758]);

});

}),this;

};
_0x18c7cc['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x55e61f,_0x4de71a){
_0x18c7cc['fn'][_0x4de71a]=function(_0x15907d){
return this['on'](_0x4de71a,_0x15907d);

};

});
_0x18c7cc['expr']['pseudos']['animated']=function(_0x423b21){
return _0x18c7cc['grep'](_0x18c7cc['timers'],function(_0x3b3aa1){
return _0x423b21===_0x3b3aa1['elem'];

})['length'];

};
_0x18c7cc['offset']={
'setOffset':function(_0x5c197a,_0xf1ed90,_0x29713f){
var _0x5a8a29,_0x143313,_0x1321a1,_0x3c4847,_0x55759b,_0x572857,_0x3a4e15=_0x18c7cc['css'](_0x5c197a,'position'),_0x25ef03=_0x18c7cc(_0x5c197a),_0xbbbe30={

};
'static'===_0x3a4e15&&(_0x5c197a['style']['position']='relative');
_0x55759b=_0x25ef03['offset']();
_0x1321a1=_0x18c7cc['css'](_0x5c197a,'top');
_0x572857=_0x18c7cc['css'](_0x5c197a,'left');
('absolute'===_0x3a4e15||'fixed'===_0x3a4e15)&&-0x1<(_0x1321a1+_0x572857)['indexOf']('auto')?(_0x5a8a29=_0x25ef03['position'](),_0x3c4847=_0x5a8a29['top'],_0x143313=_0x5a8a29['left']):(_0x3c4847=parseFloat(_0x1321a1)||0x0,_0x143313=parseFloat(_0x572857)||0x0);
_0x18c7cc['isFunction'](_0xf1ed90)&&(_0xf1ed90=_0xf1ed90['call'](_0x5c197a,_0x29713f,_0x18c7cc['extend']({

},_0x55759b)));
null!=_0xf1ed90['top']&&(_0xbbbe30['top']=_0xf1ed90['top']-_0x55759b['top']+_0x3c4847);
null!=_0xf1ed90['left']&&(_0xbbbe30['left']=_0xf1ed90['left']-_0x55759b['left']+_0x143313);
'using'in _0xf1ed90?_0xf1ed90['using']['call'](_0x5c197a,_0xbbbe30):_0x25ef03['css'](_0xbbbe30);

}
};
_0x18c7cc['fn']['extend']({
'offset':function(_0x3886b8){
if(arguments['length'])return void 0x0===_0x3886b8?this:this['each'](function(_0x3fb6a7){
_0x18c7cc['offset']['setOffset'](this,_0x3886b8,_0x3fb6a7);

});
var _0x3e79a1,_0x4a7a17,_0x4f1347,_0x4bf239,_0x207a8a=this[0x0];
if(_0x207a8a)return _0x207a8a['getClientRects']()['length']?(_0x4f1347=_0x207a8a['getBoundingClientRect'](),_0x3e79a1=_0x207a8a['ownerDocument'],_0x4a7a17=_0x3e79a1['documentElement'],_0x4bf239=_0x3e79a1['defaultView'],{
'top':_0x4f1347['top']+_0x4bf239['pageYOffset']-_0x4a7a17['clientTop'],'left':_0x4f1347['left']+_0x4bf239['pageXOffset']-_0x4a7a17['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x54925b,_0x1793ec,_0x2d8034=this[0x0],_0x3bc044={
'top':0x0,'left':0x0
};
return'fixed'===_0x18c7cc['css'](_0x2d8034,'position')?_0x1793ec=_0x2d8034['getBoundingClientRect']():(_0x54925b=this['offsetParent'](),_0x1793ec=this['offset'](),_0x27c740(_0x54925b[0x0],'html')||(_0x3bc044=_0x54925b['offset']()),_0x3bc044={
'top':_0x3bc044['top']+_0x18c7cc['css'](_0x54925b[0x0],'borderTopWidth',!0x0),'left':_0x3bc044['left']+_0x18c7cc['css'](_0x54925b[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x1793ec['top']-_0x3bc044['top']-_0x18c7cc['css'](_0x2d8034,'marginTop',!0x0),'left':_0x1793ec['left']-_0x3bc044['left']-_0x18c7cc['css'](_0x2d8034,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x5c3de0=this['offsetParent'];
_0x5c3de0&&'static'===_0x18c7cc['css'](_0x5c3de0,'position');
)_0x5c3de0=_0x5c3de0['offsetParent'];
return _0x5c3de0||_0x3d5ac0;

});

}
});
_0x18c7cc['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x568269,_0x5c2d07){
var _0x38d9d4='pageYOffset'===_0x5c2d07;
_0x18c7cc['fn'][_0x568269]=function(_0x12a28b){
return _0x39234d(this,function(_0x1ff792,_0x14aee4,_0x34b6ac){
var _0x1afcd9;
return _0x18c7cc['isWindow'](_0x1ff792)?_0x1afcd9=_0x1ff792:0x9===_0x1ff792['nodeType']&&(_0x1afcd9=_0x1ff792['defaultView']),void 0x0===_0x34b6ac?_0x1afcd9?_0x1afcd9[_0x5c2d07]:_0x1ff792[_0x14aee4]:void(_0x1afcd9?_0x1afcd9['scrollTo'](_0x38d9d4?_0x1afcd9['pageXOffset']:_0x34b6ac,_0x38d9d4?_0x34b6ac:_0x1afcd9['pageYOffset']):_0x1ff792[_0x14aee4]=_0x34b6ac);

},_0x568269,_0x12a28b,arguments['length']);

};

});
_0x18c7cc['each'](['top','left'],function(_0x532cf7,_0x5d6024){
_0x18c7cc['cssHooks'][_0x5d6024]=_0x104e10(_0x43dc6f['pixelPosition'],function(_0xd6889c,_0x2da457){
if(_0x2da457)return _0x2da457=_0x38839b(_0xd6889c,_0x5d6024),_0x44b653['test'](_0x2da457)?_0x18c7cc(_0xd6889c)['position']()[_0x5d6024]+'px':_0x2da457;

});

});
_0x18c7cc['each']({
'Height':'height','Width':'width'
},function(_0x4bdc68,_0x4cce68){
_0x18c7cc['each']({
'padding':'inner'+_0x4bdc68,'content':_0x4cce68,'':'outer'+_0x4bdc68
},function(_0x3b733a,_0x2851f9){
_0x18c7cc['fn'][_0x2851f9]=function(_0xb45716,_0x3a64ba){
var _0x40c735=arguments['length']&&(_0x3b733a||'boolean'!=typeof _0xb45716),_0x572d9c=_0x3b733a||(!0x0===_0xb45716||!0x0===_0x3a64ba?'margin':'border');
return _0x39234d(this,function(_0x46755a,_0x241990,_0x399cfe){
var _0x2cb4e0;
return _0x18c7cc['isWindow'](_0x46755a)?0x0===_0x2851f9['indexOf']('outer')?_0x46755a['inner'+_0x4bdc68]:_0x46755a['document']['documentElement']['client'+_0x4bdc68]:0x9===_0x46755a['nodeType']?(_0x2cb4e0=_0x46755a['documentElement'],Math['max'](_0x46755a['body']['scroll'+_0x4bdc68],_0x2cb4e0['scroll'+_0x4bdc68],_0x46755a['body']['offset'+_0x4bdc68],_0x2cb4e0['offset'+_0x4bdc68],_0x2cb4e0['client'+_0x4bdc68])):void 0x0===_0x399cfe?_0x18c7cc['css'](_0x46755a,_0x241990,_0x572d9c):_0x18c7cc['style'](_0x46755a,_0x241990,_0x399cfe,_0x572d9c);

},_0x4cce68,_0x40c735?_0xb45716:void 0x0,_0x40c735);

};

});

});
_0x18c7cc['fn']['extend']({
'bind':function(_0xc31292,_0x5f1ac9,_0x45265d){
return this['on'](_0xc31292,null,_0x5f1ac9,_0x45265d);

},'unbind':function(_0x3ce74e,_0x4fd142){
return this['off'](_0x3ce74e,null,_0x4fd142);

},'delegate':function(_0x3ab708,_0x297417,_0x718524,_0x543a1b){
return this['on'](_0x297417,_0x3ab708,_0x718524,_0x543a1b);

},'undelegate':function(_0x1d6603,_0xb27808,_0x50289d){
return 0x1===arguments['length']?this['off'](_0x1d6603,'**'):this['off'](_0xb27808,_0x1d6603||'**',_0x50289d);

}
});
_0x18c7cc['holdReady']=function(_0x49e8f1){
_0x49e8f1?_0x18c7cc['readyWait']++:_0x18c7cc['ready'](!0x0);

};
_0x18c7cc['isArray']=Array['isArray'];
_0x18c7cc['parseJSON']=JSON['parse'];
_0x18c7cc['nodeName']=_0x27c740;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x18c7cc;

});
var _0x57eda1=_0x5babea['jQuery'],_0x14a835=_0x5babea['$'];
return _0x18c7cc['noConflict']=function(_0x63e910){
return _0x5babea['$']===_0x18c7cc&&(_0x5babea['$']=_0x14a835),_0x63e910&&_0x5babea['jQuery']===_0x18c7cc&&(_0x5babea['jQuery']=_0x57eda1),_0x18c7cc;

},_0x499103||(_0x5babea['jQuery']=_0x5babea['$']=_0x18c7cc),_0x18c7cc;

});
function getInternetExplorerVersion(){
var _0x25d69a=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x25d69a=parseFloat(RegExp['$1']));
return _0x25d69a;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x2e0483){
for(var _0x2b1fc8=window['location']['search']['substring'](0x1)['split']('&'),_0x50f662=0x0;
_0x50f662<_0x2b1fc8['length'];
_0x50f662++){
var _0x44b45a=_0x2b1fc8[_0x50f662]['split']('=');
if(decodeURIComponent(_0x44b45a[0x0])==_0x2e0483)return decodeURIComponent(_0x44b45a[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x3e3398,_0x19011a){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x19011a||null;
this['settings']={

};
for(var _0x44c901 in this['defaults'])this['settings'][_0x44c901]=this['defaults'][_0x44c901];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3e3398))for(var _0x4e4927 in _0x3e3398)this['settings'][_0x4e4927]=_0x3e3398[_0x4e4927];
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
var _0x1d5590=this,_0x136b41=this['settings'],_0x38cac1={

},_0x3ea139;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x38cac1=jukebox['Manager']['features']);
if(!0x0===_0x38cac1['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x58dd1b=function(_0x53a018){
_0x1d5590['__addToManager'](_0x53a018);

};
this['context']['addEventListener']('canplaythrough',_0x58dd1b,!0x0);
window['setTimeout'](function(){
_0x1d5590['context']['removeEventListener']('canplaythrough',_0x58dd1b,!0x0);
_0x58dd1b('timeout');

},_0x136b41['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x3ea139 in this['HTML5API'])this[_0x3ea139]=this['HTML5API'][_0x3ea139];
0x1<_0x38cac1['channels']?!0x0===_0x136b41['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x136b41['spritemap'][_0x136b41['autoplay']]&&this['play'](_0x136b41['autoplay']):0x1===_0x38cac1['channels']&&void 0x0!==_0x136b41['spritemap'][_0x136b41['autoplay']]&&(this['backgroundMusic']=_0x136b41['spritemap'][_0x136b41['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x136b41['autoplay']));
0x1==_0x38cac1['channels']&&!0x0!==_0x136b41['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x1d5590['isPlaying']&&(_0x1d5590['pause'](),_0x1d5590['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x1d5590['__wasAutoPaused']&&(_0x1d5590['resume'](),delete _0x1d5590['_wasAutoPaused']);

}));

}else if(!0x0===_0x38cac1['flashaudio']){
for(_0x3ea139 in this['FLASHAPI'])this[_0x3ea139]=this['FLASHAPI'][_0x3ea139];
_0x38cac1=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x136b41['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x38cac1);
!0x0===_0x136b41['autoplay']?this['play'](0x0):_0x136b41['spritemap'][_0x136b41['autoplay']]&&this['play'](_0x136b41['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x197587){
var _0xf40da0,_0x2634e9=this['settings']['flashMediaElement'],_0x477f80,_0x4ab3ee={
'flashvars':_0x197587['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0xf40da0=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0xf40da0);
var _0x463ce4=document['createElement']('object');
_0x463ce4['id']='jukebox-flashstream-'+this['id'];
_0x463ce4['setAttribute']('type','application/x-shockwave-flash');
_0x463ce4['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x463ce4['setAttribute']('width','0');
_0x463ce4['setAttribute']('height','0');
_0x4ab3ee['movie']=_0x2634e9+'?x='+(Date['now']?Date['now']():+new Date());
_0x4ab3ee['flashvars']=_0x197587['join']('&amp;
');
for(_0x477f80 in _0x4ab3ee)_0x197587=document['createElement']('param'),_0x197587['setAttribute']('name',_0x477f80),_0x197587['setAttribute']('value',_0x4ab3ee[_0x477f80]),_0x463ce4['appendChild'](_0x197587);
_0xf40da0['outerHTML']=_0x463ce4['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0xf40da0=document['createElement']('embed');
_0xf40da0['id']='jukebox-flashstream-'+this['id'];
_0xf40da0['setAttribute']('type','application/x-shockwave-flash');
_0xf40da0['setAttribute']('width','100');
_0xf40da0['setAttribute']('height','100');
_0x4ab3ee['play']=!0x1;
_0x4ab3ee['loop']=!0x1;
_0x4ab3ee['src']=_0x2634e9+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x477f80 in _0x4ab3ee)_0xf40da0['setAttribute'](_0x477f80,_0x4ab3ee[_0x477f80]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0xf40da0);
this['context']=_0xf40da0;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x5bf733=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x5bf733,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x5bf733-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x373b6b,_0x5a3620){
if(null!==this['isPlaying']&&!0x0!==_0x5a3620)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x373b6b,this['id']);
else{
var _0x32284d=this['settings']['spritemap'],_0x2b463e;
if(void 0x0!==_0x32284d[_0x373b6b])_0x2b463e=_0x32284d[_0x373b6b]['start'];
else if('number'===typeof _0x373b6b){
_0x2b463e=_0x373b6b;
for(var _0xed9671 in _0x32284d)if(_0x2b463e>=_0x32284d[_0xed9671]['start']&&_0x2b463e<=_0x32284d[_0xed9671]['end']){
_0x373b6b=_0xed9671;
break;

}
}void 0x0!==_0x2b463e&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x32284d[_0x373b6b])&&(this['isPlaying']=this['settings']['spritemap'][_0x373b6b],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x2b463e));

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

},'resume':function(_0x149ac7){
_0x149ac7='number'===typeof _0x149ac7?_0x149ac7:this['__lastPosition'];
if(null!==_0x149ac7)return this['play'](_0x149ac7),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x5300f2){
this['context']['volume']=_0x5300f2;
return 0.0001>Math['abs'](this['context']['volume']-_0x5300f2)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x1f2e95){
try{
return this['context']['currentTime']=_0x1f2e95,!0x0;

}catch(_0x5dda44){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x2e692d){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x2e692d),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x1cb2f9){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x1cb2f9):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x2b56eb){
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
for(var _0x4bd4ad in this['defaults'])this['settings'][_0x4bd4ad]=this['defaults'][_0x4bd4ad];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2b56eb))for(var _0x3d6b73 in _0x2b56eb)this['settings'][_0x3d6b73]=_0x2b56eb[_0x3d6b73];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x5eebf9=window['Audio']&&new Audio();
if(_0x5eebf9&&_0x5eebf9['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x1963a9=[{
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
}],_0x519672,_0x1aee18,_0x339f87=0x0,_0x5c1307=_0x1963a9['length'];
_0x339f87<_0x5c1307;
_0x339f87++)if(_0x1aee18=_0x1963a9[_0x339f87]['e'],_0x1963a9[_0x339f87]['m']['length']&&'object'===typeof _0x1963a9[_0x339f87]['m'])for(var _0x5384d5=0x0,_0x32ef5e=_0x1963a9[_0x339f87]['m']['length'];
_0x5384d5<_0x32ef5e;
_0x5384d5++)if(_0x519672=_0x1963a9[_0x339f87]['m'][_0x5384d5],''!==_0x5eebf9['canPlayType'](_0x519672)){
this['codecs'][_0x1aee18]=_0x519672;
break;

}else this['codecs'][_0x1aee18]||(this['codecs'][_0x1aee18]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x5eebf9['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x5eebf9['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2d0f70){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3ce34a){
return this['__players']&&void 0x0!==this['__players'][_0x3ce34a]?this['__players'][_0x3ce34a]:null;

},'__getClone':function(_0xf4d0c5,_0x25c475){
for(var _0xbcba72 in this['__clones']){
var _0x3987e6=this['__clones'][_0xbcba72];
if(null===_0x3987e6['isPlaying']&&_0x3987e6['origin']===_0xf4d0c5)return _0x3987e6;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x25c475)){
_0xbcba72={

};
for(var _0x4cee26 in _0x25c475)_0xbcba72[_0x4cee26]=_0x25c475[_0x4cee26];
_0xbcba72['autoplay']=!0x1;
_0x4cee26=new jukebox['Player'](_0xbcba72,_0xf4d0c5);
_0x4cee26['isClone']=!0x0;
_0x4cee26['wasReady']=!0x1;
return this['__clones'][_0x4cee26['id']]=_0x4cee26;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x7712a2=this['__queue'][0x0],_0x6776a0=this['__getPlayerById'](_0x7712a2['origin']);
if(null!==_0x6776a0){
var _0x11a204=this['__getClone'](_0x7712a2['origin'],_0x6776a0['settings']);
null!==_0x11a204&&(!0x0===this['features']['volume']&&(_0x6776a0=this['__players'][_0x7712a2['origin']])&&_0x11a204['setVolume'](_0x6776a0['getVolume']()),this['add'](_0x11a204),_0x11a204['play'](_0x7712a2['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x11a204 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x7712a2=this['__queue'][0x0],_0x6776a0=this['__getPlayerById'](_0x7712a2['origin']),null!==_0x6776a0&&_0x6776a0['play'](_0x7712a2['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x7712a2=this['__players'][_0x11a204],_0x6776a0=_0x7712a2['getCurrentTime']()||0x0,_0x7712a2['isPlaying']&&!0x1===_0x7712a2['wasReady']?_0x7712a2['wasReady']=_0x7712a2['setCurrentTime'](_0x7712a2['isPlaying']['start']):_0x7712a2['isPlaying']&&!0x0===_0x7712a2['wasReady']?_0x6776a0>_0x7712a2['isPlaying']['end']&&(!0x0===_0x7712a2['isPlaying']['loop']?_0x7712a2['play'](_0x7712a2['isPlaying']['start'],!0x0):_0x7712a2['stop']()):_0x7712a2['isClone']&&null===_0x7712a2['isPlaying']?this['remove'](_0x7712a2):void 0x0!==_0x7712a2['backgroundMusic']&&null===_0x7712a2['isPlaying']&&_0x6776a0>_0x7712a2['backgroundMusic']['end']&&_0x7712a2['backgroundHackForiOS']();

},'getPlayableResource':function(_0x166636){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x166636)&&(_0x166636=[_0x166636]);
for(var _0x47101f=0x0,_0x53f9d7=_0x166636['length'];
_0x47101f<_0x53f9d7;
_0x47101f++){
var _0x2547c5=_0x166636[_0x47101f],_0x4b9918=_0x2547c5['match'](/\.([^\.]*)$/)[0x1];
if(_0x4b9918&&this['codecs'][_0x4b9918])return _0x2547c5;

}return null;

},'add':function(_0xa32234){
return _0xa32234 instanceof jukebox['Player']&&void 0x0===this['__players'][_0xa32234['id']]?(this['__playersLength']++,this['__players'][_0xa32234['id']]=_0xa32234,!0x0):!0x1;

},'remove':function(_0x5c54ed){
return _0x5c54ed instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x5c54ed['id']]?(this['__playersLength']--,delete this['__players'][_0x5c54ed['id']],!0x0):!0x1;

},'addToQueue':function(_0x72d8ca,_0x4e6355){
return('string'===typeof _0x72d8ca||'number'===typeof _0x72d8ca)&&void 0x0!==this['__players'][_0x4e6355]?(this['__queue']['push']({
'pointer':_0x72d8ca,'origin':_0x4e6355
}),!0x0):!0x1;

}
};
(function(){
var _0x51b045=function(){
this['init']();

};
_0x51b045['prototype']={
'init':function(){
var _0x4889a4=this||_0x193c38;
_0x4889a4['_counter']=0x3e8;
_0x4889a4['_html5AudioPool']=[];
_0x4889a4['html5PoolSize']=0xa;
_0x4889a4['_codecs']={

};
_0x4889a4['_howls']=[];
_0x4889a4['_muted']=!0x1;
_0x4889a4['_volume']=0x1;
_0x4889a4['_canPlayEvent']='canplaythrough';
_0x4889a4['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x4889a4['masterGain']=null;
_0x4889a4['noAudio']=!0x1;
_0x4889a4['usingWebAudio']=!0x0;
_0x4889a4['autoSuspend']=!0x1;
_0x4889a4['ctx']=null;
_0x4889a4['autoUnlock']=!0x0;
_0x4889a4['_setup']();
return _0x4889a4;

},'volume':function(_0x21c743){
var _0x5afb29=this||_0x193c38;
_0x21c743=parseFloat(_0x21c743);
_0x5afb29['ctx']||_0x25cfae();
if('undefined'!==typeof _0x21c743&&0x0<=_0x21c743&&0x1>=_0x21c743){
_0x5afb29['_volume']=_0x21c743;
if(_0x5afb29['_muted'])return _0x5afb29;
_0x5afb29['usingWebAudio']&&_0x5afb29['masterGain']['gain']['setValueAtTime'](_0x21c743,_0x193c38['ctx']['currentTime']);
for(var _0x5a2864=0x0;
_0x5a2864<_0x5afb29['_howls']['length'];
_0x5a2864++)if(!_0x5afb29['_howls'][_0x5a2864]['_webAudio'])for(var _0x26870c=_0x5afb29['_howls'][_0x5a2864]['_getSoundIds'](),_0x151929=0x0;
_0x151929<_0x26870c['length'];
_0x151929++){
var _0x147293=_0x5afb29['_howls'][_0x5a2864]['_soundById'](_0x26870c[_0x151929]);
_0x147293&&_0x147293['_node']&&(_0x147293['_node']['volume']=_0x147293['_volume']*_0x21c743);

}return _0x5afb29;

}return _0x5afb29['_volume'];

},'mute':function(_0x3b9fb1){
var _0x358423=this||_0x193c38;
_0x358423['ctx']||_0x25cfae();
_0x358423['_muted']=_0x3b9fb1;
_0x358423['usingWebAudio']&&_0x358423['masterGain']['gain']['setValueAtTime'](_0x3b9fb1?0x0:_0x358423['_volume'],_0x193c38['ctx']['currentTime']);
for(var _0x432e4f=0x0;
_0x432e4f<_0x358423['_howls']['length'];
_0x432e4f++)if(!_0x358423['_howls'][_0x432e4f]['_webAudio'])for(var _0xcd9ad0=_0x358423['_howls'][_0x432e4f]['_getSoundIds'](),_0x152211=0x0;
_0x152211<_0xcd9ad0['length'];
_0x152211++){
var _0x52d228=_0x358423['_howls'][_0x432e4f]['_soundById'](_0xcd9ad0[_0x152211]);
_0x52d228&&_0x52d228['_node']&&(_0x52d228['_node']['muted']=_0x3b9fb1?!0x0:_0x52d228['_muted']);

}return _0x358423;

},'unload':function(){
for(var _0x24b6aa=this||_0x193c38,_0x1fe992=_0x24b6aa['_howls']['length']-0x1;
0x0<=_0x1fe992;
_0x1fe992--)_0x24b6aa['_howls'][_0x1fe992]['unload']();
_0x24b6aa['usingWebAudio']&&_0x24b6aa['ctx']&&'undefined'!==typeof _0x24b6aa['ctx']['close']&&(_0x24b6aa['ctx']['close'](),_0x24b6aa['ctx']=null,_0x25cfae());
return _0x24b6aa;

},'codecs':function(_0x4756c2){
return(this||_0x193c38)['_codecs'][_0x4756c2['replace'](/^x-/,'')];

},'_setup':function(){
var _0x42174a=this||_0x193c38;
_0x42174a['state']=_0x42174a['ctx']?_0x42174a['ctx']['state']||'suspended':'suspended';
_0x42174a['_autoSuspend']();
if(!_0x42174a['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x2a9800=new Audio();
'undefined'===typeof _0x2a9800['oncanplaythrough']&&(_0x42174a['_canPlayEvent']='canplay');

}catch(_0x53cbb8){
_0x42174a['noAudio']=!0x0;

}else _0x42174a['noAudio']=!0x0;
try{
_0x2a9800=new Audio(),_0x2a9800['muted']&&(_0x42174a['noAudio']=!0x0);

}catch(_0x3b08e0){

}_0x42174a['noAudio']||_0x42174a['_setupCodecs']();
return _0x42174a;

},'_setupCodecs':function(){
var _0x50892e=this||_0x193c38,_0x15a836=null;
try{
_0x15a836='undefined'!==typeof Audio?new Audio():null;

}catch(_0x1a4fd1){
return _0x50892e;

}if(!_0x15a836||'function'!==typeof _0x15a836['canPlayType'])return _0x50892e;
var _0x2a5950=_0x15a836['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x33d4d9=_0x50892e['_navigator']&&_0x50892e['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x33d4d9=_0x33d4d9&&0x21>parseInt(_0x33d4d9[0x0]['split']('/')[0x1],0xa);
_0x50892e['_codecs']={
'mp3':!(_0x33d4d9||!_0x2a5950&&!_0x15a836['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2a5950,'opus':!!_0x15a836['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x15a836['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x15a836['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x15a836['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x15a836['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x15a836['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x15a836['canPlayType']('audio/x-m4a;
')||_0x15a836['canPlayType']('audio/m4a;
')||_0x15a836['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x15a836['canPlayType']('audio/x-mp4;
')||_0x15a836['canPlayType']('audio/mp4;
')||_0x15a836['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x15a836['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x15a836['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x15a836['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x15a836['canPlayType']('audio/x-flac;
')||_0x15a836['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x50892e;

},'_unlockAudio':function(){
var _0x256fb7=this||_0x193c38;
if(!_0x256fb7['_audioUnlocked']&&_0x256fb7['ctx']){
_0x256fb7['_audioUnlocked']=!0x1;
_0x256fb7['autoUnlock']=!0x1;
!_0x256fb7['_mobileUnloaded']&&0xac44!==_0x256fb7['ctx']['sampleRate']&&(_0x256fb7['_mobileUnloaded']=!0x0,_0x256fb7['unload']());
_0x256fb7['ctx']||_0x25cfae();
_0x256fb7['ctx']&&(_0x256fb7['_scratchBuffer']=_0x256fb7['ctx']['createBuffer'](0x1,0x1,0x5622));
var _0x17e3fb=function(){
for(var _0x5560d6=0x0;
_0x5560d6<_0x256fb7['html5PoolSize'];
_0x5560d6++)try{
var _0x555f8b=new Audio();
_0x555f8b['_unlocked']=!0x0;
_0x256fb7['_releaseHtml5Audio'](_0x555f8b);

}catch(_0x484c09){
_0x256fb7['noAudio']=!0x0;

}for(_0x5560d6=0x0;
_0x5560d6<_0x256fb7['_howls']['length'];
_0x5560d6++)if(!_0x256fb7['_howls'][_0x5560d6]['_webAudio'])for(var _0x555f8b=_0x256fb7['_howls'][_0x5560d6]['_getSoundIds'](),_0x1fa224=0x0;
_0x1fa224<_0x555f8b['length'];
_0x1fa224++){
var _0x4c30f3=_0x256fb7['_howls'][_0x5560d6]['_soundById'](_0x555f8b[_0x1fa224]);
_0x4c30f3&&_0x4c30f3['_node']&&!_0x4c30f3['_node']['_unlocked']&&(_0x4c30f3['_node']['_unlocked']=!0x0,_0x4c30f3['_node']['load']());

}_0x256fb7['_autoResume']();
_0x256fb7['ctx']||_0x25cfae();
var _0x42325a=_0x256fb7['ctx']['createBufferSource']();
_0x42325a['buffer']=_0x256fb7['_scratchBuffer'];
_0x42325a['connect'](_0x256fb7['ctx']['destination']);
'undefined'===typeof _0x42325a['start']?_0x42325a['noteOn'](0x0):_0x42325a['start'](0x0);
'function'===typeof _0x256fb7['ctx']['resume']&&_0x256fb7['ctx']['resume']();
_0x42325a['onended']=function(){
_0x42325a['disconnect'](0x0);
_0x256fb7['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x17e3fb,!0x0);
document['removeEventListener']('touchend',_0x17e3fb,!0x0);
document['removeEventListener']('click',_0x17e3fb,!0x0);
for(var _0x17a0a9=0x0;
_0x17a0a9<_0x256fb7['_howls']['length'];
_0x17a0a9++)_0x256fb7['_howls'][_0x17a0a9]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x17e3fb,!0x0);
document['addEventListener']('touchend',_0x17e3fb,!0x0);
document['addEventListener']('click',_0x17e3fb,!0x0);
return _0x256fb7;

}
},'_obtainHtml5Audio':function(){
var _0x3b281d=this||_0x193c38;
if(_0x3b281d['_html5AudioPool']['length'])return _0x3b281d['_html5AudioPool']['pop']();
(_0x3b281d=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x3b281d instanceof Promise||'function'===typeof _0x3b281d['then'])&&_0x3b281d['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x1b5d72){
var _0x1d2996=this||_0x193c38;
_0x1b5d72['_unlocked']&&_0x1d2996['_html5AudioPool']['push'](_0x1b5d72);
return _0x1d2996;

},'_autoSuspend':function(){
var _0xbfa5ba=this;
if(_0xbfa5ba['autoSuspend']&&_0xbfa5ba['ctx']&&'undefined'!==typeof _0xbfa5ba['ctx']['suspend']&&_0x193c38['usingWebAudio']){
for(var _0x49a367=0x0;
_0x49a367<_0xbfa5ba['_howls']['length'];
_0x49a367++)if(_0xbfa5ba['_howls'][_0x49a367]['_webAudio'])for(var _0x24ed91=0x0;
_0x24ed91<_0xbfa5ba['_howls'][_0x49a367]['_sounds']['length'];
_0x24ed91++)if(!_0xbfa5ba['_howls'][_0x49a367]['_sounds'][_0x24ed91]['_paused'])return _0xbfa5ba;
_0xbfa5ba['_suspendTimer']&&clearTimeout(_0xbfa5ba['_suspendTimer']);
_0xbfa5ba['_suspendTimer']=setTimeout(function(){
_0xbfa5ba['autoSuspend']&&(_0xbfa5ba['_suspendTimer']=null,_0xbfa5ba['state']='suspending',_0xbfa5ba['ctx']['suspend']()['then'](function(){
_0xbfa5ba['state']='suspended';
_0xbfa5ba['_resumeAfterSuspend']&&(delete _0xbfa5ba['_resumeAfterSuspend'],_0xbfa5ba['_autoResume']());

}));

},0x7530);
return _0xbfa5ba;

}
},'_autoResume':function(){
var _0x8d43c3=this;
if(_0x8d43c3['ctx']&&'undefined'!==typeof _0x8d43c3['ctx']['resume']&&_0x193c38['usingWebAudio'])return'running'===_0x8d43c3['state']&&_0x8d43c3['_suspendTimer']?(clearTimeout(_0x8d43c3['_suspendTimer']),_0x8d43c3['_suspendTimer']=null):'suspended'===_0x8d43c3['state']?(_0x8d43c3['ctx']['resume']()['then'](function(){
_0x8d43c3['state']='running';
for(var _0x5d86d6=0x0;
_0x5d86d6<_0x8d43c3['_howls']['length'];
_0x5d86d6++)_0x8d43c3['_howls'][_0x5d86d6]['_emit']('resume');

}),_0x8d43c3['_suspendTimer']&&(clearTimeout(_0x8d43c3['_suspendTimer']),_0x8d43c3['_suspendTimer']=null)):'suspending'===_0x8d43c3['state']&&(_0x8d43c3['_resumeAfterSuspend']=!0x0),_0x8d43c3;

}
};
var _0x193c38=new _0x51b045(),_0xe4c3a1=function(_0x28e25c){
!_0x28e25c['src']||0x0===_0x28e25c['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x28e25c);

};
_0xe4c3a1['prototype']={
'init':function(_0x463b06){
var _0x42d55f=this;
_0x193c38['ctx']||_0x25cfae();
_0x42d55f['_autoplay']=_0x463b06['autoplay']||!0x1;
_0x42d55f['_format']='string'!==typeof _0x463b06['format']?_0x463b06['format']:[_0x463b06['format']];
_0x42d55f['_html5']=_0x463b06['html5']||!0x1;
_0x42d55f['_muted']=_0x463b06['mute']||!0x1;
_0x42d55f['_loop']=_0x463b06['loop']||!0x1;
_0x42d55f['_pool']=_0x463b06['pool']||0x5;
_0x42d55f['_preload']='boolean'===typeof _0x463b06['preload']?_0x463b06['preload']:!0x0;
_0x42d55f['_rate']=_0x463b06['rate']||0x1;
_0x42d55f['_sprite']=_0x463b06['sprite']||{

};
_0x42d55f['_src']='string'!==typeof _0x463b06['src']?_0x463b06['src']:[_0x463b06['src']];
_0x42d55f['_volume']=void 0x0!==_0x463b06['volume']?_0x463b06['volume']:0x1;
_0x42d55f['_xhrWithCredentials']=_0x463b06['xhrWithCredentials']||!0x1;
_0x42d55f['_duration']=0x0;
_0x42d55f['_state']='unloaded';
_0x42d55f['_sounds']=[];
_0x42d55f['_endTimers']={

};
_0x42d55f['_queue']=[];
_0x42d55f['_playLock']=!0x1;
_0x42d55f['_onend']=_0x463b06['onend']?[{
'fn':_0x463b06['onend']
}]:[];
_0x42d55f['_onfade']=_0x463b06['onfade']?[{
'fn':_0x463b06['onfade']
}]:[];
_0x42d55f['_onload']=_0x463b06['onload']?[{
'fn':_0x463b06['onload']
}]:[];
_0x42d55f['_onloaderror']=_0x463b06['onloaderror']?[{
'fn':_0x463b06['onloaderror']
}]:[];
_0x42d55f['_onplayerror']=_0x463b06['onplayerror']?[{
'fn':_0x463b06['onplayerror']
}]:[];
_0x42d55f['_onpause']=_0x463b06['onpause']?[{
'fn':_0x463b06['onpause']
}]:[];
_0x42d55f['_onplay']=_0x463b06['onplay']?[{
'fn':_0x463b06['onplay']
}]:[];
_0x42d55f['_onstop']=_0x463b06['onstop']?[{
'fn':_0x463b06['onstop']
}]:[];
_0x42d55f['_onmute']=_0x463b06['onmute']?[{
'fn':_0x463b06['onmute']
}]:[];
_0x42d55f['_onvolume']=_0x463b06['onvolume']?[{
'fn':_0x463b06['onvolume']
}]:[];
_0x42d55f['_onrate']=_0x463b06['onrate']?[{
'fn':_0x463b06['onrate']
}]:[];
_0x42d55f['_onseek']=_0x463b06['onseek']?[{
'fn':_0x463b06['onseek']
}]:[];
_0x42d55f['_onunlock']=_0x463b06['onunlock']?[{
'fn':_0x463b06['onunlock']
}]:[];
_0x42d55f['_onresume']=[];
_0x42d55f['_webAudio']=_0x193c38['usingWebAudio']&&!_0x42d55f['_html5'];
'undefined'!==typeof _0x193c38['ctx']&&_0x193c38['ctx']&&_0x193c38['autoUnlock']&&_0x193c38['_unlockAudio']();
_0x193c38['_howls']['push'](_0x42d55f);
_0x42d55f['_autoplay']&&_0x42d55f['_queue']['push']({
'event':'play','action':function(){
_0x42d55f['play']();

}
});
_0x42d55f['_preload']&&_0x42d55f['load']();
return _0x42d55f;

},'load':function(){
var _0x27e93d=null;
if(_0x193c38['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x1e5b71=0x0;
_0x1e5b71<this['_src']['length'];
_0x1e5b71++){
var _0x193f32,_0x1e3c88;
if(this['_format']&&this['_format'][_0x1e5b71])_0x193f32=this['_format'][_0x1e5b71];
else{
_0x1e3c88=this['_src'][_0x1e5b71];
if('string'!==typeof _0x1e3c88){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x193f32=/^data:audio\/([^;
,]+);
/i['exec'](_0x1e3c88))||(_0x193f32=/\.([^.]+)$/['exec'](_0x1e3c88['split']('?',0x1)[0x0]));
_0x193f32&&(_0x193f32=_0x193f32[0x1]['toLowerCase']());

}_0x193f32||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x193f32&&_0x193c38['codecs'](_0x193f32)){
_0x27e93d=this['_src'][_0x1e5b71];
break;

}
}if(_0x27e93d){
this['_src']=_0x27e93d;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x27e93d['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x17590f(this);
if(this['_webAudio']){
var _0x3744f6=this,_0x3c7026=_0x3744f6['_src'];
if(_0x3682aa[_0x3c7026])_0x3744f6['_duration']=_0x3682aa[_0x3c7026]['duration'],_0x48a8b0(_0x3744f6);
else if(/^data:[^;
]+;
base64,/['test'](_0x3c7026)){
_0x27e93d=atob(_0x3c7026['split'](',')[0x1]);
_0x1e5b71=new Uint8Array(_0x27e93d['length']);
for(_0x193f32=0x0;
_0x193f32<_0x27e93d['length'];
++_0x193f32)_0x1e5b71[_0x193f32]=_0x27e93d['charCodeAt'](_0x193f32);
_0x1eb681(_0x1e5b71['buffer'],_0x3744f6);

}else{
var _0x15c0d0=new XMLHttpRequest();
_0x15c0d0['open']('GET',_0x3c7026,!0x0);
_0x15c0d0['withCredentials']=_0x3744f6['_xhrWithCredentials'];
_0x15c0d0['responseType']='arraybuffer';
_0x15c0d0['onload']=function(){
var _0x38cb48=(_0x15c0d0['status']+'')[0x0];
'0'!==_0x38cb48&&'2'!==_0x38cb48&&'3'!==_0x38cb48?_0x3744f6['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x15c0d0['status']+'.'):_0x1eb681(_0x15c0d0['response'],_0x3744f6);

};
_0x15c0d0['onerror']=function(){
_0x3744f6['_webAudio']&&(_0x3744f6['_html5']=!0x0,_0x3744f6['_webAudio']=!0x1,_0x3744f6['_sounds']=[],delete _0x3682aa[_0x3c7026],_0x3744f6['load']());

};
try{
_0x15c0d0['send']();

}catch(_0x1a2c03){
_0x15c0d0['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x1183fd,_0x54fa80){
var _0x374e2c=this,_0x45d393=null;
if('number'===typeof _0x1183fd)_0x45d393=_0x1183fd,_0x1183fd=null;
else{
if('string'===typeof _0x1183fd&&'loaded'===_0x374e2c['_state']&&!_0x374e2c['_sprite'][_0x1183fd])return null;
if('undefined'===typeof _0x1183fd&&(_0x1183fd='__default',!_0x374e2c['_playLock'])){
for(var _0x41ca19=0x0,_0x469830=0x0;
_0x469830<_0x374e2c['_sounds']['length'];
_0x469830++)_0x374e2c['_sounds'][_0x469830]['_paused']&&!_0x374e2c['_sounds'][_0x469830]['_ended']&&(_0x41ca19++,_0x45d393=_0x374e2c['_sounds'][_0x469830]['_id']);
0x1===_0x41ca19?_0x1183fd=null:_0x45d393=null;

}
}var _0x54535a=_0x45d393?_0x374e2c['_soundById'](_0x45d393):_0x374e2c['_inactiveSound']();
if(!_0x54535a)return null;
_0x45d393&&!_0x1183fd&&(_0x1183fd=_0x54535a['_sprite']||'__default');
if('loaded'!==_0x374e2c['_state']){
_0x54535a['_sprite']=_0x1183fd;
_0x54535a['_ended']=!0x1;
var _0x46c6fb=_0x54535a['_id'];
_0x374e2c['_queue']['push']({
'event':'play','action':function(){
_0x374e2c['play'](_0x46c6fb);

}
});
return _0x46c6fb;

}if(_0x45d393&&!_0x54535a['_paused'])return _0x54fa80||_0x374e2c['_loadQueue']('play'),_0x54535a['_id'];
_0x374e2c['_webAudio']&&_0x193c38['_autoResume']();
var _0xc1a81d=Math['max'](0x0,0x0<_0x54535a['_seek']?_0x54535a['_seek']:_0x374e2c['_sprite'][_0x1183fd][0x0]/0x3e8),_0x2a6f1d=Math['max'](0x0,(_0x374e2c['_sprite'][_0x1183fd][0x0]+_0x374e2c['_sprite'][_0x1183fd][0x1])/0x3e8-_0xc1a81d),_0x4a9f5e=0x3e8*_0x2a6f1d/Math['abs'](_0x54535a['_rate']),_0x805d97=_0x374e2c['_sprite'][_0x1183fd][0x0]/0x3e8,_0xe3a01c=(_0x374e2c['_sprite'][_0x1183fd][0x0]+_0x374e2c['_sprite'][_0x1183fd][0x1])/0x3e8,_0x2a0c7d=!(!_0x54535a['_loop']&&!_0x374e2c['_sprite'][_0x1183fd][0x2]);
_0x54535a['_sprite']=_0x1183fd;
_0x54535a['_ended']=!0x1;
var _0x3e22fa=function(){
_0x54535a['_paused']=!0x1;
_0x54535a['_seek']=_0xc1a81d;
_0x54535a['_start']=_0x805d97;
_0x54535a['_stop']=_0xe3a01c;
_0x54535a['_loop']=_0x2a0c7d;

};
if(_0xc1a81d>=_0xe3a01c)_0x374e2c['_ended'](_0x54535a);
else{
var _0x2aaa1c=_0x54535a['_node'];
if(_0x374e2c['_webAudio'])_0x45d393=function(){
_0x374e2c['_playLock']=!0x1;
_0x3e22fa();
_0x374e2c['_refreshBuffer'](_0x54535a);
_0x2aaa1c['gain']['setValueAtTime'](_0x54535a['_muted']||_0x374e2c['_muted']?0x0:_0x54535a['_volume'],_0x193c38['ctx']['currentTime']);
_0x54535a['_playStart']=_0x193c38['ctx']['currentTime'];
'undefined'===typeof _0x2aaa1c['bufferSource']['start']?_0x54535a['_loop']?_0x2aaa1c['bufferSource']['noteGrainOn'](0x0,_0xc1a81d,0x15180):_0x2aaa1c['bufferSource']['noteGrainOn'](0x0,_0xc1a81d,_0x2a6f1d):_0x54535a['_loop']?_0x2aaa1c['bufferSource']['start'](0x0,_0xc1a81d,0x15180):_0x2aaa1c['bufferSource']['start'](0x0,_0xc1a81d,_0x2a6f1d);
Infinity!==_0x4a9f5e&&(_0x374e2c['_endTimers'][_0x54535a['_id']]=setTimeout(_0x374e2c['_ended']['bind'](_0x374e2c,_0x54535a),_0x4a9f5e));
_0x54fa80||setTimeout(function(){
_0x374e2c['_emit']('play',_0x54535a['_id']);
_0x374e2c['_loadQueue']();

},0x0);

},'running'===_0x193c38['state']?_0x45d393():(_0x374e2c['_playLock']=!0x0,_0x374e2c['once']('resume',_0x45d393),_0x374e2c['_clearTimer'](_0x54535a['_id']));
else{
var _0x1e368e=function(){
_0x2aaa1c['currentTime']=_0xc1a81d;
_0x2aaa1c['muted']=_0x54535a['_muted']||_0x374e2c['_muted']||_0x193c38['_muted']||_0x2aaa1c['muted'];
_0x2aaa1c['volume']=_0x54535a['_volume']*_0x193c38['volume']();
_0x2aaa1c['playbackRate']=_0x54535a['_rate'];
try{
var _0x2e58dc=_0x2aaa1c['play']();
_0x2e58dc&&'undefined'!==typeof Promise&&(_0x2e58dc instanceof Promise||'function'===typeof _0x2e58dc['then'])?(_0x374e2c['_playLock']=!0x0,_0x3e22fa(),_0x2e58dc['then'](function(){
_0x374e2c['_playLock']=!0x1;
_0x2aaa1c['_unlocked']=!0x0;
_0x54fa80||(_0x374e2c['_emit']('play',_0x54535a['_id']),_0x374e2c['_loadQueue']());

})['catch'](function(){
_0x374e2c['_playLock']=!0x1;
_0x374e2c['_emit']('playerror',_0x54535a['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x54535a['_ended']=!0x0;
_0x54535a['_paused']=!0x0;

})):_0x54fa80||(_0x374e2c['_playLock']=!0x1,_0x3e22fa(),_0x374e2c['_emit']('play',_0x54535a['_id']),_0x374e2c['_loadQueue']());
_0x2aaa1c['playbackRate']=_0x54535a['_rate'];
_0x2aaa1c['paused']?_0x374e2c['_emit']('playerror',_0x54535a['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x1183fd||_0x54535a['_loop']?_0x374e2c['_endTimers'][_0x54535a['_id']]=setTimeout(_0x374e2c['_ended']['bind'](_0x374e2c,_0x54535a),_0x4a9f5e):(_0x374e2c['_endTimers'][_0x54535a['_id']]=function(){
_0x374e2c['_ended'](_0x54535a);
_0x2aaa1c['removeEventListener']('ended',_0x374e2c['_endTimers'][_0x54535a['_id']],!0x1);

},_0x2aaa1c['addEventListener']('ended',_0x374e2c['_endTimers'][_0x54535a['_id']],!0x1));

}catch(_0x4f85cf){
_0x374e2c['_emit']('playerror',_0x54535a['_id'],_0x4f85cf);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x2aaa1c['src']&&(_0x2aaa1c['src']=_0x374e2c['_src'],_0x2aaa1c['load']());
_0x45d393=window&&window['ejecta']||!_0x2aaa1c['readyState']&&_0x193c38['_navigator']['isCocoonJS'];
if(0x3<=_0x2aaa1c['readyState']||_0x45d393)_0x1e368e();
else{
_0x374e2c['_playLock']=!0x0;
var _0x1ae31c=function(){
_0x1e368e();
_0x2aaa1c['removeEventListener'](_0x193c38['_canPlayEvent'],_0x1ae31c,!0x1);

};
_0x2aaa1c['addEventListener'](_0x193c38['_canPlayEvent'],_0x1ae31c,!0x1);
_0x374e2c['_clearTimer'](_0x54535a['_id']);

}
}return _0x54535a['_id'];

}
},'pause':function(_0x534931,_0x28dead){
var _0x5a2a5a=this;
if('loaded'!==_0x5a2a5a['_state']||_0x5a2a5a['_playLock'])return _0x5a2a5a['_queue']['push']({
'event':'pause','action':function(){
_0x5a2a5a['pause'](_0x534931);

}
}),_0x5a2a5a;
for(var _0x546d7b=_0x5a2a5a['_getSoundIds'](_0x534931),_0x2e3bb6=0x0;
_0x2e3bb6<_0x546d7b['length'];
_0x2e3bb6++){
_0x5a2a5a['_clearTimer'](_0x546d7b[_0x2e3bb6]);
var _0x4d05fa=_0x5a2a5a['_soundById'](_0x546d7b[_0x2e3bb6]);
if(_0x4d05fa&&!_0x4d05fa['_paused']&&(_0x4d05fa['_seek']=_0x5a2a5a['seek'](_0x546d7b[_0x2e3bb6]),_0x4d05fa['_rateSeek']=0x0,_0x4d05fa['_paused']=!0x0,_0x5a2a5a['_stopFade'](_0x546d7b[_0x2e3bb6]),_0x4d05fa['_node']))if(_0x5a2a5a['_webAudio']){
if(!_0x4d05fa['_node']['bufferSource'])continue;
'undefined'===typeof _0x4d05fa['_node']['bufferSource']['stop']?_0x4d05fa['_node']['bufferSource']['noteOff'](0x0):_0x4d05fa['_node']['bufferSource']['stop'](0x0);
_0x5a2a5a['_cleanBuffer'](_0x4d05fa['_node']);

}else(!isNaN(_0x4d05fa['_node']['duration'])||Infinity===_0x4d05fa['_node']['duration'])&&_0x4d05fa['_node']['pause']();
_0x28dead||_0x5a2a5a['_emit']('pause',_0x4d05fa?_0x4d05fa['_id']:null);

}return _0x5a2a5a;

},'stop':function(_0x555fd5,_0x2aa35f){
var _0x311d1d=this;
if('loaded'!==_0x311d1d['_state']||_0x311d1d['_playLock'])return _0x311d1d['_queue']['push']({
'event':'stop','action':function(){
_0x311d1d['stop'](_0x555fd5);

}
}),_0x311d1d;
for(var _0xa65ce2=_0x311d1d['_getSoundIds'](_0x555fd5),_0x541b59=0x0;
_0x541b59<_0xa65ce2['length'];
_0x541b59++){
_0x311d1d['_clearTimer'](_0xa65ce2[_0x541b59]);
var _0x4e9716=_0x311d1d['_soundById'](_0xa65ce2[_0x541b59]);
if(_0x4e9716){
_0x4e9716['_seek']=_0x4e9716['_start']||0x0;
_0x4e9716['_rateSeek']=0x0;
_0x4e9716['_paused']=!0x0;
_0x4e9716['_ended']=!0x0;
_0x311d1d['_stopFade'](_0xa65ce2[_0x541b59]);
if(_0x4e9716['_node'])if(_0x311d1d['_webAudio'])_0x4e9716['_node']['bufferSource']&&('undefined'===typeof _0x4e9716['_node']['bufferSource']['stop']?_0x4e9716['_node']['bufferSource']['noteOff'](0x0):_0x4e9716['_node']['bufferSource']['stop'](0x0),_0x311d1d['_cleanBuffer'](_0x4e9716['_node']));
else if(!isNaN(_0x4e9716['_node']['duration'])||Infinity===_0x4e9716['_node']['duration'])_0x4e9716['_node']['currentTime']=_0x4e9716['_start']||0x0,_0x4e9716['_node']['pause'](),Infinity===_0x4e9716['_node']['duration']&&_0x311d1d['_clearSound'](_0x4e9716['_node']);
_0x2aa35f||_0x311d1d['_emit']('stop',_0x4e9716['_id']);

}
}return _0x311d1d;

},'mute':function(_0x2a401b,_0x1ef1c3){
var _0x35851e=this;
if('loaded'!==_0x35851e['_state']||_0x35851e['_playLock'])return _0x35851e['_queue']['push']({
'event':'mute','action':function(){
_0x35851e['mute'](_0x2a401b,_0x1ef1c3);

}
}),_0x35851e;
if('undefined'===typeof _0x1ef1c3)if('boolean'===typeof _0x2a401b)_0x35851e['_muted']=_0x2a401b;
else return _0x35851e['_muted'];
for(var _0x4ced52=_0x35851e['_getSoundIds'](_0x1ef1c3),_0x22915f=0x0;
_0x22915f<_0x4ced52['length'];
_0x22915f++){
var _0x523daf=_0x35851e['_soundById'](_0x4ced52[_0x22915f]);
_0x523daf&&(_0x523daf['_muted']=_0x2a401b,_0x523daf['_interval']&&_0x35851e['_stopFade'](_0x523daf['_id']),_0x35851e['_webAudio']&&_0x523daf['_node']?_0x523daf['_node']['gain']['setValueAtTime'](_0x2a401b?0x0:_0x523daf['_volume'],_0x193c38['ctx']['currentTime']):_0x523daf['_node']&&(_0x523daf['_node']['muted']=_0x193c38['_muted']?!0x0:_0x2a401b),_0x35851e['_emit']('mute',_0x523daf['_id']));

}return _0x35851e;

},'volume':function(){
var _0x537d14=this,_0x9f5414=arguments,_0xd9c614,_0x53adf7;
if(0x0===_0x9f5414['length'])return _0x537d14['_volume'];
0x1===_0x9f5414['length']||0x2===_0x9f5414['length']&&'undefined'===typeof _0x9f5414[0x1]?0x0<=_0x537d14['_getSoundIds']()['indexOf'](_0x9f5414[0x0])?_0x53adf7=parseInt(_0x9f5414[0x0],0xa):_0xd9c614=parseFloat(_0x9f5414[0x0]):0x2<=_0x9f5414['length']&&(_0xd9c614=parseFloat(_0x9f5414[0x0]),_0x53adf7=parseInt(_0x9f5414[0x1],0xa));
var _0xba72e7;
if('undefined'!==typeof _0xd9c614&&0x0<=_0xd9c614&&0x1>=_0xd9c614){
if('loaded'!==_0x537d14['_state']||_0x537d14['_playLock'])return _0x537d14['_queue']['push']({
'event':'volume','action':function(){
_0x537d14['volume']['apply'](_0x537d14,_0x9f5414);

}
}),_0x537d14;
'undefined'===typeof _0x53adf7&&(_0x537d14['_volume']=_0xd9c614);
_0x53adf7=_0x537d14['_getSoundIds'](_0x53adf7);
for(var _0x1fe1bb=0x0;
_0x1fe1bb<_0x53adf7['length'];
_0x1fe1bb++)if(_0xba72e7=_0x537d14['_soundById'](_0x53adf7[_0x1fe1bb]))_0xba72e7['_volume']=_0xd9c614,_0x9f5414[0x2]||_0x537d14['_stopFade'](_0x53adf7[_0x1fe1bb]),_0x537d14['_webAudio']&&_0xba72e7['_node']&&!_0xba72e7['_muted']?_0xba72e7['_node']['gain']['setValueAtTime'](_0xd9c614,_0x193c38['ctx']['currentTime']):_0xba72e7['_node']&&!_0xba72e7['_muted']&&(_0xba72e7['_node']['volume']=_0xd9c614*_0x193c38['volume']()),_0x537d14['_emit']('volume',_0xba72e7['_id']);

}else return(_0xba72e7=_0x53adf7?_0x537d14['_soundById'](_0x53adf7):_0x537d14['_sounds'][0x0])?_0xba72e7['_volume']:0x0;
return _0x537d14;

},'fade':function(_0x423c71,_0x5bb324,_0x2735dd,_0x4b2493){
var _0x1f0da5=this;
if('loaded'!==_0x1f0da5['_state']||_0x1f0da5['_playLock'])return _0x1f0da5['_queue']['push']({
'event':'fade','action':function(){
_0x1f0da5['fade'](_0x423c71,_0x5bb324,_0x2735dd,_0x4b2493);

}
}),_0x1f0da5;
_0x423c71=parseFloat(_0x423c71);
_0x5bb324=parseFloat(_0x5bb324);
_0x2735dd=parseFloat(_0x2735dd);
_0x1f0da5['volume'](_0x423c71,_0x4b2493);
for(var _0x1e9cbb=_0x1f0da5['_getSoundIds'](_0x4b2493),_0xa4f708=0x0;
_0xa4f708<_0x1e9cbb['length'];
_0xa4f708++){
var _0x211a62=_0x1f0da5['_soundById'](_0x1e9cbb[_0xa4f708]);
if(_0x211a62){
_0x4b2493||_0x1f0da5['_stopFade'](_0x1e9cbb[_0xa4f708]);
if(_0x1f0da5['_webAudio']&&!_0x211a62['_muted']){
var _0x2286ff=_0x193c38['ctx']['currentTime'],_0x4de7c5=_0x2286ff+_0x2735dd/0x3e8;
_0x211a62['_volume']=_0x423c71;
_0x211a62['_node']['gain']['setValueAtTime'](_0x423c71,_0x2286ff);
_0x211a62['_node']['gain']['linearRampToValueAtTime'](_0x5bb324,_0x4de7c5);

}_0x1f0da5['_startFadeInterval'](_0x211a62,_0x423c71,_0x5bb324,_0x2735dd,_0x1e9cbb[_0xa4f708],'undefined'===typeof _0x4b2493);

}
}return _0x1f0da5;

},'_startFadeInterval':function(_0xc49b28,_0x426eab,_0x1cf8b5,_0x196d4a,_0x407405,_0x3ff064){
var _0x2eccfa=this,_0x199719=_0x426eab,_0x5e9e3c=_0x1cf8b5-_0x426eab;
_0x407405=Math['abs'](_0x5e9e3c/0.01);
_0x407405=Math['max'](0x4,0x0<_0x407405?_0x196d4a/_0x407405:_0x196d4a);
var _0x54b819=Date['now']();
_0xc49b28['_fadeTo']=_0x1cf8b5;
_0xc49b28['_interval']=setInterval(function(){
var _0x2d7624=(Date['now']()-_0x54b819)/_0x196d4a;
_0x54b819=Date['now']();
_0x199719+=_0x5e9e3c*_0x2d7624;
_0x199719=Math['max'](0x0,_0x199719);
_0x199719=Math['min'](0x1,_0x199719);
_0x199719=Math['round'](0x64*_0x199719)/0x64;
_0x2eccfa['_webAudio']?_0xc49b28['_volume']=_0x199719:_0x2eccfa['volume'](_0x199719,_0xc49b28['_id'],!0x0);
_0x3ff064&&(_0x2eccfa['_volume']=_0x199719);
if(_0x1cf8b5<_0x426eab&&_0x199719<=_0x1cf8b5||_0x1cf8b5>_0x426eab&&_0x199719>=_0x1cf8b5)clearInterval(_0xc49b28['_interval']),_0xc49b28['_interval']=null,_0xc49b28['_fadeTo']=null,_0x2eccfa['volume'](_0x1cf8b5,_0xc49b28['_id']),_0x2eccfa['_emit']('fade',_0xc49b28['_id']);

},_0x407405);

},'_stopFade':function(_0x9a9107){
var _0x29366f=this['_soundById'](_0x9a9107);
_0x29366f&&_0x29366f['_interval']&&(this['_webAudio']&&_0x29366f['_node']['gain']['cancelScheduledValues'](_0x193c38['ctx']['currentTime']),clearInterval(_0x29366f['_interval']),_0x29366f['_interval']=null,this['volume'](_0x29366f['_fadeTo'],_0x9a9107),_0x29366f['_fadeTo']=null,this['_emit']('fade',_0x9a9107));
return this;

},'loop':function(){
var _0x3a1bc4=arguments,_0x3a5b6c,_0x1381ce;
if(0x0===_0x3a1bc4['length'])return this['_loop'];
if(0x1===_0x3a1bc4['length'])if('boolean'===typeof _0x3a1bc4[0x0])this['_loop']=_0x3a5b6c=_0x3a1bc4[0x0];
else return(_0x3a1bc4=this['_soundById'](parseInt(_0x3a1bc4[0x0],0xa)))?_0x3a1bc4['_loop']:!0x1;
else 0x2===_0x3a1bc4['length']&&(_0x3a5b6c=_0x3a1bc4[0x0],_0x1381ce=parseInt(_0x3a1bc4[0x1],0xa));
_0x1381ce=this['_getSoundIds'](_0x1381ce);
for(var _0xea27b3=0x0;
_0xea27b3<_0x1381ce['length'];
_0xea27b3++)if(_0x3a1bc4=this['_soundById'](_0x1381ce[_0xea27b3]))if(_0x3a1bc4['_loop']=_0x3a5b6c,this['_webAudio']&&_0x3a1bc4['_node']&&_0x3a1bc4['_node']['bufferSource']&&(_0x3a1bc4['_node']['bufferSource']['loop']=_0x3a5b6c))_0x3a1bc4['_node']['bufferSource']['loopStart']=_0x3a1bc4['_start']||0x0,_0x3a1bc4['_node']['bufferSource']['loopEnd']=_0x3a1bc4['_stop'];
return this;

},'rate':function(){
var _0x71426b=this,_0x53a127=arguments,_0x485faf,_0x5dafff;
0x0===_0x53a127['length']?_0x5dafff=_0x71426b['_sounds'][0x0]['_id']:0x1===_0x53a127['length']?0x0<=_0x71426b['_getSoundIds']()['indexOf'](_0x53a127[0x0])?_0x5dafff=parseInt(_0x53a127[0x0],0xa):_0x485faf=parseFloat(_0x53a127[0x0]):0x2===_0x53a127['length']&&(_0x485faf=parseFloat(_0x53a127[0x0]),_0x5dafff=parseInt(_0x53a127[0x1],0xa));
var _0x306019;
if('number'===typeof _0x485faf){
if('loaded'!==_0x71426b['_state']||_0x71426b['_playLock'])return _0x71426b['_queue']['push']({
'event':'rate','action':function(){
_0x71426b['rate']['apply'](_0x71426b,_0x53a127);

}
}),_0x71426b;
'undefined'===typeof _0x5dafff&&(_0x71426b['_rate']=_0x485faf);
_0x5dafff=_0x71426b['_getSoundIds'](_0x5dafff);
for(var _0x48b29c=0x0;
_0x48b29c<_0x5dafff['length'];
_0x48b29c++)if(_0x306019=_0x71426b['_soundById'](_0x5dafff[_0x48b29c])){
_0x71426b['playing'](_0x5dafff[_0x48b29c])&&(_0x306019['_rateSeek']=_0x71426b['seek'](_0x5dafff[_0x48b29c]),_0x306019['_playStart']=_0x71426b['_webAudio']?_0x193c38['ctx']['currentTime']:_0x306019['_playStart']);
_0x306019['_rate']=_0x485faf;
_0x71426b['_webAudio']&&_0x306019['_node']&&_0x306019['_node']['bufferSource']?_0x306019['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x485faf,_0x193c38['ctx']['currentTime']):_0x306019['_node']&&(_0x306019['_node']['playbackRate']=_0x485faf);
var _0x371aec=_0x71426b['seek'](_0x5dafff[_0x48b29c]),_0x371aec=0x3e8*((_0x71426b['_sprite'][_0x306019['_sprite']][0x0]+_0x71426b['_sprite'][_0x306019['_sprite']][0x1])/0x3e8-_0x371aec)/Math['abs'](_0x306019['_rate']);
if(_0x71426b['_endTimers'][_0x5dafff[_0x48b29c]]||!_0x306019['_paused'])_0x71426b['_clearTimer'](_0x5dafff[_0x48b29c]),_0x71426b['_endTimers'][_0x5dafff[_0x48b29c]]=setTimeout(_0x71426b['_ended']['bind'](_0x71426b,_0x306019),_0x371aec);
_0x71426b['_emit']('rate',_0x306019['_id']);

}
}else return(_0x306019=_0x71426b['_soundById'](_0x5dafff))?_0x306019['_rate']:_0x71426b['_rate'];
return _0x71426b;

},'seek':function(){
var _0x21a9a4=this,_0xe13437=arguments,_0x5a0323,_0x55e44c;
0x0===_0xe13437['length']?_0x55e44c=_0x21a9a4['_sounds'][0x0]['_id']:0x1===_0xe13437['length']?0x0<=_0x21a9a4['_getSoundIds']()['indexOf'](_0xe13437[0x0])?_0x55e44c=parseInt(_0xe13437[0x0],0xa):_0x21a9a4['_sounds']['length']&&(_0x55e44c=_0x21a9a4['_sounds'][0x0]['_id'],_0x5a0323=parseFloat(_0xe13437[0x0])):0x2===_0xe13437['length']&&(_0x5a0323=parseFloat(_0xe13437[0x0]),_0x55e44c=parseInt(_0xe13437[0x1],0xa));
if('undefined'===typeof _0x55e44c)return _0x21a9a4;
if('loaded'!==_0x21a9a4['_state']||_0x21a9a4['_playLock'])return _0x21a9a4['_queue']['push']({
'event':'seek','action':function(){
_0x21a9a4['seek']['apply'](_0x21a9a4,_0xe13437);

}
}),_0x21a9a4;
var _0x5ca067=_0x21a9a4['_soundById'](_0x55e44c);
if(_0x5ca067)if('number'===typeof _0x5a0323&&0x0<=_0x5a0323){
var _0x2ef557=_0x21a9a4['playing'](_0x55e44c);
_0x2ef557&&_0x21a9a4['pause'](_0x55e44c,!0x0);
_0x5ca067['_seek']=_0x5a0323;
_0x5ca067['_ended']=!0x1;
_0x21a9a4['_clearTimer'](_0x55e44c);
!_0x21a9a4['_webAudio']&&_0x5ca067['_node']&&!isNaN(_0x5ca067['_node']['duration'])&&(_0x5ca067['_node']['currentTime']=_0x5a0323);
var _0x2abfe0=function(){
_0x21a9a4['_emit']('seek',_0x55e44c);
_0x2ef557&&_0x21a9a4['play'](_0x55e44c,!0x0);

};
if(_0x2ef557&&!_0x21a9a4['_webAudio']){
var _0xf8e0f0=function(){
_0x21a9a4['_playLock']?setTimeout(_0xf8e0f0,0x0):_0x2abfe0();

};
setTimeout(_0xf8e0f0,0x0);

}else _0x2abfe0();

}else return _0x21a9a4['_webAudio']?(_0x5a0323=_0x21a9a4['playing'](_0x55e44c)?_0x193c38['ctx']['currentTime']-_0x5ca067['_playStart']:0x0,_0x5ca067['_seek']+((_0x5ca067['_rateSeek']?_0x5ca067['_rateSeek']-_0x5ca067['_seek']:0x0)+_0x5a0323*Math['abs'](_0x5ca067['_rate']))):_0x5ca067['_node']['currentTime'];
return _0x21a9a4;

},'playing':function(_0xf431d3){
if('number'===typeof _0xf431d3)return(_0xf431d3=this['_soundById'](_0xf431d3))?!_0xf431d3['_paused']:!0x1;
for(_0xf431d3=0x0;
_0xf431d3<this['_sounds']['length'];
_0xf431d3++)if(!this['_sounds'][_0xf431d3]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x40641a){
var _0x3ae9a4=this['_duration'];
(_0x40641a=this['_soundById'](_0x40641a))&&(_0x3ae9a4=this['_sprite'][_0x40641a['_sprite']][0x1]/0x3e8);
return _0x3ae9a4;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x33adf9=this['_sounds'],_0x360750=0x0;
_0x360750<_0x33adf9['length'];
_0x360750++)_0x33adf9[_0x360750]['_paused']||this['stop'](_0x33adf9[_0x360750]['_id']),this['_webAudio']||(this['_clearSound'](_0x33adf9[_0x360750]['_node']),_0x33adf9[_0x360750]['_node']['removeEventListener']('error',_0x33adf9[_0x360750]['_errorFn'],!0x1),_0x33adf9[_0x360750]['_node']['removeEventListener'](_0x193c38['_canPlayEvent'],_0x33adf9[_0x360750]['_loadFn'],!0x1),_0x193c38['_releaseHtml5Audio'](_0x33adf9[_0x360750]['_node'])),delete _0x33adf9[_0x360750]['_node'],this['_clearTimer'](_0x33adf9[_0x360750]['_id']);
_0x360750=_0x193c38['_howls']['indexOf'](this);
0x0<=_0x360750&&_0x193c38['_howls']['splice'](_0x360750,0x1);
_0x33adf9=!0x0;
for(_0x360750=0x0;
_0x360750<_0x193c38['_howls']['length'];
_0x360750++)if(_0x193c38['_howls'][_0x360750]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x193c38['_howls'][_0x360750]['_src'])){
_0x33adf9=!0x1;
break;

}_0x3682aa&&_0x33adf9&&delete _0x3682aa[this['_src']];
_0x193c38['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x4dca38,_0x1ada61,_0x422847,_0x27ad5a){
_0x4dca38=this['_on'+_0x4dca38];
'function'===typeof _0x1ada61&&_0x4dca38['push'](_0x27ad5a?{
'id':_0x422847,'fn':_0x1ada61,'once':_0x27ad5a
}:{
'id':_0x422847,'fn':_0x1ada61
});
return this;

},'off':function(_0x4257cc,_0x299416,_0x38b19d){
var _0x5315a8=this['_on'+_0x4257cc],_0x276e83=0x0;
'number'===typeof _0x299416&&(_0x38b19d=_0x299416,_0x299416=null);
if(_0x299416||_0x38b19d)for(_0x276e83=0x0;
_0x276e83<_0x5315a8['length'];
_0x276e83++){
if(_0x4257cc=_0x38b19d===_0x5315a8[_0x276e83]['id'],_0x299416===_0x5315a8[_0x276e83]['fn']&&_0x4257cc||!_0x299416&&_0x4257cc){
_0x5315a8['splice'](_0x276e83,0x1);
break;

}
}else if(_0x4257cc)this['_on'+_0x4257cc]=[];
else{
_0x299416=Object['keys'](this);
for(_0x276e83=0x0;
_0x276e83<_0x299416['length'];
_0x276e83++)0x0===_0x299416[_0x276e83]['indexOf']('_on')&&Array['isArray'](this[_0x299416[_0x276e83]])&&(this[_0x299416[_0x276e83]]=[]);

}return this;

},'once':function(_0x1861c0,_0x8e065f,_0x4f2442){
this['on'](_0x1861c0,_0x8e065f,_0x4f2442,0x1);
return this;

},'_emit':function(_0x2cfead,_0x4941e1,_0x5a0fd0){
for(var _0x47853f=this['_on'+_0x2cfead],_0x2269c8=_0x47853f['length']-0x1;
0x0<=_0x2269c8;
_0x2269c8--)if(!_0x47853f[_0x2269c8]['id']||_0x47853f[_0x2269c8]['id']===_0x4941e1||'load'===_0x2cfead)setTimeout(function(_0x5ccffa){
_0x5ccffa['call'](this,_0x4941e1,_0x5a0fd0);

}['bind'](this,_0x47853f[_0x2269c8]['fn']),0x0),_0x47853f[_0x2269c8]['once']&&this['off'](_0x2cfead,_0x47853f[_0x2269c8]['fn'],_0x47853f[_0x2269c8]['id']);
this['_loadQueue'](_0x2cfead);
return this;

},'_loadQueue':function(_0x286e32){
if(0x0<this['_queue']['length']){
var _0x32c51e=this['_queue'][0x0];
_0x32c51e['event']===_0x286e32&&(this['_queue']['shift'](),this['_loadQueue']());
_0x286e32||_0x32c51e['action']();

}return this;

},'_ended':function(_0x5b89f4){
var _0x42f43e=_0x5b89f4['_sprite'];
if(!this['_webAudio']&&_0x5b89f4['_node']&&!_0x5b89f4['_node']['paused']&&!_0x5b89f4['_node']['ended']&&_0x5b89f4['_node']['currentTime']<_0x5b89f4['_stop'])return setTimeout(this['_ended']['bind'](this,_0x5b89f4),0x64),this;
_0x42f43e=!(!_0x5b89f4['_loop']&&!this['_sprite'][_0x42f43e][0x2]);
this['_emit']('end',_0x5b89f4['_id']);
!this['_webAudio']&&_0x42f43e&&this['stop'](_0x5b89f4['_id'],!0x0)['play'](_0x5b89f4['_id']);
if(this['_webAudio']&&_0x42f43e){
this['_emit']('play',_0x5b89f4['_id']);
_0x5b89f4['_seek']=_0x5b89f4['_start']||0x0;
_0x5b89f4['_rateSeek']=0x0;
_0x5b89f4['_playStart']=_0x193c38['ctx']['currentTime'];
var _0x521085=0x3e8*(_0x5b89f4['_stop']-_0x5b89f4['_start'])/Math['abs'](_0x5b89f4['_rate']);
this['_endTimers'][_0x5b89f4['_id']]=setTimeout(this['_ended']['bind'](this,_0x5b89f4),_0x521085);

}this['_webAudio']&&!_0x42f43e&&(_0x5b89f4['_paused']=!0x0,_0x5b89f4['_ended']=!0x0,_0x5b89f4['_seek']=_0x5b89f4['_start']||0x0,_0x5b89f4['_rateSeek']=0x0,this['_clearTimer'](_0x5b89f4['_id']),this['_cleanBuffer'](_0x5b89f4['_node']),_0x193c38['_autoSuspend']());
!this['_webAudio']&&!_0x42f43e&&this['stop'](_0x5b89f4['_id'],!0x0);
return this;

},'_clearTimer':function(_0x51bf27){
if(this['_endTimers'][_0x51bf27]){
if('function'!==typeof this['_endTimers'][_0x51bf27])clearTimeout(this['_endTimers'][_0x51bf27]);
else{
var _0x350af5=this['_soundById'](_0x51bf27);
_0x350af5&&_0x350af5['_node']&&_0x350af5['_node']['removeEventListener']('ended',this['_endTimers'][_0x51bf27],!0x1);

}delete this['_endTimers'][_0x51bf27];

}return this;

},'_soundById':function(_0xa600ea){
for(var _0x239daa=0x0;
_0x239daa<this['_sounds']['length'];
_0x239daa++)if(_0xa600ea===this['_sounds'][_0x239daa]['_id'])return this['_sounds'][_0x239daa];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x338252=0x0;
_0x338252<this['_sounds']['length'];
_0x338252++)if(this['_sounds'][_0x338252]['_ended'])return this['_sounds'][_0x338252]['reset']();
return new _0x17590f(this);

},'_drain':function(){
var _0x138103=this['_pool'],_0x1e149f=0x0,_0x2c8c90=0x0;
if(!(this['_sounds']['length']<_0x138103)){
for(_0x2c8c90=0x0;
_0x2c8c90<this['_sounds']['length'];
_0x2c8c90++)this['_sounds'][_0x2c8c90]['_ended']&&_0x1e149f++;
for(_0x2c8c90=this['_sounds']['length']-0x1;
0x0<=_0x2c8c90&&!(_0x1e149f<=_0x138103);
_0x2c8c90--)this['_sounds'][_0x2c8c90]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x2c8c90]['_node']&&this['_sounds'][_0x2c8c90]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x2c8c90,0x1),_0x1e149f--);

}
},'_getSoundIds':function(_0x4e7808){
if('undefined'===typeof _0x4e7808){
_0x4e7808=[];
for(var _0x5d7bcd=0x0;
_0x5d7bcd<this['_sounds']['length'];
_0x5d7bcd++)_0x4e7808['push'](this['_sounds'][_0x5d7bcd]['_id']);
return _0x4e7808;

}return[_0x4e7808];

},'_refreshBuffer':function(_0x30a04d){
_0x193c38['ctx']||_0x25cfae();
_0x30a04d['_node']['bufferSource']=_0x193c38['ctx']['createBufferSource']();
_0x30a04d['_node']['bufferSource']['buffer']=_0x3682aa[this['_src']];
_0x30a04d['_panner']?_0x30a04d['_node']['bufferSource']['connect'](_0x30a04d['_panner']):_0x30a04d['_node']['bufferSource']['connect'](_0x30a04d['_node']);
if(_0x30a04d['_node']['bufferSource']['loop']=_0x30a04d['_loop'])_0x30a04d['_node']['bufferSource']['loopStart']=_0x30a04d['_start']||0x0,_0x30a04d['_node']['bufferSource']['loopEnd']=_0x30a04d['_stop']||0x0;
_0x30a04d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x30a04d['_rate'],_0x193c38['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x166e17){
var _0x2f7f79=_0x193c38['_navigator']&&0x0<=_0x193c38['_navigator']['vendor']['indexOf']('Apple');
if(_0x193c38['_scratchBuffer']&&_0x166e17['bufferSource']&&(_0x166e17['bufferSource']['onended']=null,_0x166e17['bufferSource']['disconnect'](0x0),_0x2f7f79))try{
_0x166e17['bufferSource']['buffer']=_0x193c38['_scratchBuffer'];

}catch(_0x555086){

}_0x166e17['bufferSource']=null;
return this;

},'_clearSound':function(_0x577245){
/MSIE |Trident\//['test'](_0x193c38['_navigator']&&_0x193c38['_navigator']['userAgent'])||(_0x577245['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x17590f=function(_0x331f95){
this['_parent']=_0x331f95;
this['init']();

};
_0x17590f['prototype']={
'init':function(){
var _0x170fb0=this['_parent'];
this['_muted']=_0x170fb0['_muted'];
this['_loop']=_0x170fb0['_loop'];
this['_volume']=_0x170fb0['_volume'];
this['_rate']=_0x170fb0['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x193c38['_counter'];
_0x170fb0['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x325eec=this['_parent'],_0x2230a0=_0x193c38['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x325eec['_webAudio']?(_0x193c38['ctx']||_0x25cfae(),this['_node']='undefined'===typeof _0x193c38['ctx']['createGain']?_0x193c38['ctx']['createGainNode']():_0x193c38['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x2230a0,_0x193c38['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x193c38['masterGain'])):(this['_node']=_0x193c38['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x193c38['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x325eec['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x2230a0*_0x193c38['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x317804=this['_parent'];
this['_muted']=_0x317804['_muted'];
this['_loop']=_0x317804['_loop'];
this['_volume']=_0x317804['_volume'];
this['_rate']=_0x317804['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x193c38['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x2c1e58=this['_parent'];
_0x2c1e58['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x2c1e58['_sprite'])['length']&&(_0x2c1e58['_sprite']={
'__default':[0x0,0x3e8*_0x2c1e58['_duration']]
});
'loaded'!==_0x2c1e58['_state']&&(_0x2c1e58['_state']='loaded',_0x2c1e58['_emit']('load'),_0x2c1e58['_loadQueue']());
this['_node']['removeEventListener'](_0x193c38['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x3682aa={

},_0x1eb681=function(_0xf165a2,_0x108a18){
var _0x27f7ee=function(){
_0x108a18['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x142a6f=function(_0x1f7931){
_0x1f7931&&0x0<_0x108a18['_sounds']['length']?(_0x3682aa[_0x108a18['_src']]=_0x1f7931,_0x48a8b0(_0x108a18,_0x1f7931)):_0x27f7ee();

};
'undefined'!==typeof Promise&&0x1===_0x193c38['ctx']['decodeAudioData']['length']?_0x193c38['ctx']['decodeAudioData'](_0xf165a2)['then'](_0x142a6f)['catch'](_0x27f7ee):_0x193c38['ctx']['decodeAudioData'](_0xf165a2,_0x142a6f,_0x27f7ee);

},_0x48a8b0=function(_0x4f2d76,_0x124884){
_0x124884&&!_0x4f2d76['_duration']&&(_0x4f2d76['_duration']=_0x124884['duration']);
0x0===Object['keys'](_0x4f2d76['_sprite'])['length']&&(_0x4f2d76['_sprite']={
'__default':[0x0,0x3e8*_0x4f2d76['_duration']]
});
'loaded'!==_0x4f2d76['_state']&&(_0x4f2d76['_state']='loaded',_0x4f2d76['_emit']('load'),_0x4f2d76['_loadQueue']());

},_0x25cfae=function(){
if(_0x193c38['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x193c38['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x193c38['ctx']=new webkitAudioContext():_0x193c38['usingWebAudio']=!0x1;

}catch(_0x4ac34b){
_0x193c38['usingWebAudio']=!0x1;

}_0x193c38['ctx']||(_0x193c38['usingWebAudio']=!0x1);
var _0x59cf6b=/iP(hone|od|ad)/['test'](_0x193c38['_navigator']&&_0x193c38['_navigator']['platform']),_0x35a45e=_0x193c38['_navigator']&&_0x193c38['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x35a45e=_0x35a45e?parseInt(_0x35a45e[0x1],0xa):null;
if(_0x59cf6b&&_0x35a45e&&0x9>_0x35a45e&&(_0x59cf6b=/safari/['test'](_0x193c38['_navigator']&&_0x193c38['_navigator']['userAgent']['toLowerCase']()),_0x193c38['_navigator']&&_0x193c38['_navigator']['standalone']&&!_0x59cf6b||_0x193c38['_navigator']&&!_0x193c38['_navigator']['standalone']&&!_0x59cf6b))_0x193c38['usingWebAudio']=!0x1;
_0x193c38['usingWebAudio']&&(_0x193c38['masterGain']='undefined'===typeof _0x193c38['ctx']['createGain']?_0x193c38['ctx']['createGainNode']():_0x193c38['ctx']['createGain'](),_0x193c38['masterGain']['gain']['setValueAtTime'](_0x193c38['_muted']?0x0:0x1,_0x193c38['ctx']['currentTime']),_0x193c38['masterGain']['connect'](_0x193c38['ctx']['destination']));
_0x193c38['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x193c38,'Howl':_0xe4c3a1
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x193c38,exports['Howl']=_0xe4c3a1);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x51b045,window['Howler']=_0x193c38,window['Howl']=_0xe4c3a1,window['Sound']=_0x17590f):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x51b045,global['Howler']=_0x193c38,global['Howl']=_0xe4c3a1,global['Sound']=_0x17590f);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x24fbe4){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x6b6f3a=this['_howls']['length']-0x1;
0x0<=_0x6b6f3a;
_0x6b6f3a--)this['_howls'][_0x6b6f3a]['stereo'](_0x24fbe4);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x2c242c,_0x5e5680,_0xc5f738){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x5e5680='number'!==typeof _0x5e5680?this['_pos'][0x1]:_0x5e5680;
_0xc5f738='number'!==typeof _0xc5f738?this['_pos'][0x2]:_0xc5f738;
if('number'===typeof _0x2c242c)this['_pos']=[_0x2c242c,_0x5e5680,_0xc5f738],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x1b00e2,_0x26cad2,_0x515893,_0x21c355,_0x246b82,_0x13ba51){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x43feae=this['_orientation'];
_0x26cad2='number'!==typeof _0x26cad2?_0x43feae[0x1]:_0x26cad2;
_0x515893='number'!==typeof _0x515893?_0x43feae[0x2]:_0x515893;
_0x21c355='number'!==typeof _0x21c355?_0x43feae[0x3]:_0x21c355;
_0x246b82='number'!==typeof _0x246b82?_0x43feae[0x4]:_0x246b82;
_0x13ba51='number'!==typeof _0x13ba51?_0x43feae[0x5]:_0x13ba51;
if('number'===typeof _0x1b00e2)this['_orientation']=[_0x1b00e2,_0x26cad2,_0x515893,_0x21c355,_0x246b82,_0x13ba51],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x1b00e2,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x26cad2,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x515893,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1b00e2,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x26cad2,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x515893,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x1b00e2,_0x26cad2,_0x515893,_0x21c355,_0x246b82,_0x13ba51);
else return _0x43feae;
return this;

};
var _0x250ff7=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x20a11e){
this['_orientation']=_0x20a11e['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x20a11e['stereo']||null;
this['_pos']=_0x20a11e['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x20a11e['coneInnerAngle']?_0x20a11e['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x20a11e['coneOuterAngle']?_0x20a11e['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x20a11e['coneOuterGain']?_0x20a11e['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x20a11e['distanceModel']?_0x20a11e['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x20a11e['maxDistance']?_0x20a11e['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x20a11e['panningModel']?_0x20a11e['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x20a11e['refDistance']?_0x20a11e['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x20a11e['rolloffFactor']?_0x20a11e['rolloffFactor']:0x1
};
this['_onstereo']=_0x20a11e['onstereo']?[{
'fn':_0x20a11e['onstereo']
}]:[];
this['_onpos']=_0x20a11e['onpos']?[{
'fn':_0x20a11e['onpos']
}]:[];
this['_onorientation']=_0x20a11e['onorientation']?[{
'fn':_0x20a11e['onorientation']
}]:[];
return _0x250ff7['call'](this,_0x20a11e);

};
Howl['prototype']['stereo']=function(_0x3791bb,_0x2389ea){
var _0x447825=this;
if(!_0x447825['_webAudio'])return _0x447825;
if('loaded'!==_0x447825['_state'])return _0x447825['_queue']['push']({
'event':'stereo','action':function(){
_0x447825['stereo'](_0x3791bb,_0x2389ea);

}
}),_0x447825;
var _0x5e7a9a='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x2389ea)if('number'===typeof _0x3791bb)_0x447825['_stereo']=_0x3791bb,_0x447825['_pos']=[_0x3791bb,0x0,0x0];
else return _0x447825['_stereo'];
for(var _0x45da40=_0x447825['_getSoundIds'](_0x2389ea),_0x463725=0x0;
_0x463725<_0x45da40['length'];
_0x463725++){
var _0x294781=_0x447825['_soundById'](_0x45da40[_0x463725]);
if(_0x294781)if('number'===typeof _0x3791bb)_0x294781['_stereo']=_0x3791bb,_0x294781['_pos']=[_0x3791bb,0x0,0x0],_0x294781['_node']&&(_0x294781['_pannerAttr']['panningModel']='equalpower',(!_0x294781['_panner']||!_0x294781['_panner']['pan'])&&_0x3a06ef(_0x294781,_0x5e7a9a),'spatial'===_0x5e7a9a?'undefined'!==typeof _0x294781['_panner']['positionX']?(_0x294781['_panner']['positionX']['setValueAtTime'](_0x3791bb,Howler['ctx']['currentTime']),_0x294781['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x294781['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x294781['_panner']['setPosition'](_0x3791bb,0x0,0x0):_0x294781['_panner']['pan']['setValueAtTime'](_0x3791bb,Howler['ctx']['currentTime'])),_0x447825['_emit']('stereo',_0x294781['_id']);
else return _0x294781['_stereo'];

}return _0x447825;

};
Howl['prototype']['pos']=function(_0x514487,_0x4baed7,_0x292558,_0xa6d9be){
var _0x42934a=this;
if(!_0x42934a['_webAudio'])return _0x42934a;
if('loaded'!==_0x42934a['_state'])return _0x42934a['_queue']['push']({
'event':'pos','action':function(){
_0x42934a['pos'](_0x514487,_0x4baed7,_0x292558,_0xa6d9be);

}
}),_0x42934a;
_0x4baed7='number'!==typeof _0x4baed7?0x0:_0x4baed7;
_0x292558='number'!==typeof _0x292558?-0.5:_0x292558;
if('undefined'===typeof _0xa6d9be)if('number'===typeof _0x514487)_0x42934a['_pos']=[_0x514487,_0x4baed7,_0x292558];
else return _0x42934a['_pos'];
for(var _0x5b7d69=_0x42934a['_getSoundIds'](_0xa6d9be),_0x2c60b2=0x0;
_0x2c60b2<_0x5b7d69['length'];
_0x2c60b2++){
var _0x1989fe=_0x42934a['_soundById'](_0x5b7d69[_0x2c60b2]);
if(_0x1989fe)if('number'===typeof _0x514487)_0x1989fe['_pos']=[_0x514487,_0x4baed7,_0x292558],_0x1989fe['_node']&&((!_0x1989fe['_panner']||_0x1989fe['_panner']['pan'])&&_0x3a06ef(_0x1989fe,'spatial'),'undefined'!==typeof _0x1989fe['_panner']['positionX']?(_0x1989fe['_panner']['positionX']['setValueAtTime'](_0x514487,Howler['ctx']['currentTime']),_0x1989fe['_panner']['positionY']['setValueAtTime'](_0x4baed7,Howler['ctx']['currentTime']),_0x1989fe['_panner']['positionZ']['setValueAtTime'](_0x292558,Howler['ctx']['currentTime'])):_0x1989fe['_panner']['setPosition'](_0x514487,_0x4baed7,_0x292558)),_0x42934a['_emit']('pos',_0x1989fe['_id']);
else return _0x1989fe['_pos'];

}return _0x42934a;

};
Howl['prototype']['orientation']=function(_0x50fd12,_0x382eb8,_0x496df1,_0x4fbccb){
var _0x2b05fa=this;
if(!_0x2b05fa['_webAudio'])return _0x2b05fa;
if('loaded'!==_0x2b05fa['_state'])return _0x2b05fa['_queue']['push']({
'event':'orientation','action':function(){
_0x2b05fa['orientation'](_0x50fd12,_0x382eb8,_0x496df1,_0x4fbccb);

}
}),_0x2b05fa;
_0x382eb8='number'!==typeof _0x382eb8?_0x2b05fa['_orientation'][0x1]:_0x382eb8;
_0x496df1='number'!==typeof _0x496df1?_0x2b05fa['_orientation'][0x2]:_0x496df1;
if('undefined'===typeof _0x4fbccb)if('number'===typeof _0x50fd12)_0x2b05fa['_orientation']=[_0x50fd12,_0x382eb8,_0x496df1];
else return _0x2b05fa['_orientation'];
for(var _0x1559c5=_0x2b05fa['_getSoundIds'](_0x4fbccb),_0x4c595d=0x0;
_0x4c595d<_0x1559c5['length'];
_0x4c595d++){
var _0x1bfdf3=_0x2b05fa['_soundById'](_0x1559c5[_0x4c595d]);
if(_0x1bfdf3)if('number'===typeof _0x50fd12)_0x1bfdf3['_orientation']=[_0x50fd12,_0x382eb8,_0x496df1],_0x1bfdf3['_node']&&(_0x1bfdf3['_panner']||(_0x1bfdf3['_pos']||(_0x1bfdf3['_pos']=_0x2b05fa['_pos']||[0x0,0x0,-0.5]),_0x3a06ef(_0x1bfdf3,'spatial')),'undefined'!==typeof _0x1bfdf3['_panner']['orientationX']?(_0x1bfdf3['_panner']['orientationX']['setValueAtTime'](_0x50fd12,Howler['ctx']['currentTime']),_0x1bfdf3['_panner']['orientationY']['setValueAtTime'](_0x382eb8,Howler['ctx']['currentTime']),_0x1bfdf3['_panner']['orientationZ']['setValueAtTime'](_0x496df1,Howler['ctx']['currentTime'])):_0x1bfdf3['_panner']['setOrientation'](_0x50fd12,_0x382eb8,_0x496df1)),_0x2b05fa['_emit']('orientation',_0x1bfdf3['_id']);
else return _0x1bfdf3['_orientation'];

}return _0x2b05fa;

};
Howl['prototype']['pannerAttr']=function(){
var _0x1d11f0=arguments,_0x428fb2,_0x4cd19e;
if(!this['_webAudio'])return this;
if(0x0===_0x1d11f0['length'])return this['_pannerAttr'];
if(0x1===_0x1d11f0['length'])if('object'===typeof _0x1d11f0[0x0])_0x428fb2=_0x1d11f0[0x0],'undefined'===typeof _0x4cd19e&&(_0x428fb2['pannerAttr']||(_0x428fb2['pannerAttr']={
'coneInnerAngle':_0x428fb2['coneInnerAngle'],'coneOuterAngle':_0x428fb2['coneOuterAngle'],'coneOuterGain':_0x428fb2['coneOuterGain'],'distanceModel':_0x428fb2['distanceModel'],'maxDistance':_0x428fb2['maxDistance'],'refDistance':_0x428fb2['refDistance'],'rolloffFactor':_0x428fb2['rolloffFactor'],'panningModel':_0x428fb2['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x428fb2['pannerAttr']['coneInnerAngle']?_0x428fb2['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x428fb2['pannerAttr']['coneOuterAngle']?_0x428fb2['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x428fb2['pannerAttr']['coneOuterGain']?_0x428fb2['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x428fb2['pannerAttr']['distanceModel']?_0x428fb2['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x428fb2['pannerAttr']['maxDistance']?_0x428fb2['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x428fb2['pannerAttr']['refDistance']?_0x428fb2['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x428fb2['pannerAttr']['rolloffFactor']?_0x428fb2['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x428fb2['pannerAttr']['panningModel']?_0x428fb2['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x1d11f0=this['_soundById'](parseInt(_0x1d11f0[0x0],0xa)))?_0x1d11f0['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x1d11f0['length']&&(_0x428fb2=_0x1d11f0[0x0],_0x4cd19e=parseInt(_0x1d11f0[0x1],0xa));
_0x4cd19e=this['_getSoundIds'](_0x4cd19e);
for(var _0x1d655b=0x0;
_0x1d655b<_0x4cd19e['length'];
_0x1d655b++)if(_0x1d11f0=this['_soundById'](_0x4cd19e[_0x1d655b])){
var _0x549657=_0x1d11f0['_pannerAttr'],_0x549657={
'coneInnerAngle':'undefined'!==typeof _0x428fb2['coneInnerAngle']?_0x428fb2['coneInnerAngle']:_0x549657['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x428fb2['coneOuterAngle']?_0x428fb2['coneOuterAngle']:_0x549657['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x428fb2['coneOuterGain']?_0x428fb2['coneOuterGain']:_0x549657['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x428fb2['distanceModel']?_0x428fb2['distanceModel']:_0x549657['distanceModel'],'maxDistance':'undefined'!==typeof _0x428fb2['maxDistance']?_0x428fb2['maxDistance']:_0x549657['maxDistance'],'refDistance':'undefined'!==typeof _0x428fb2['refDistance']?_0x428fb2['refDistance']:_0x549657['refDistance'],'rolloffFactor':'undefined'!==typeof _0x428fb2['rolloffFactor']?_0x428fb2['rolloffFactor']:_0x549657['rolloffFactor'],'panningModel':'undefined'!==typeof _0x428fb2['panningModel']?_0x428fb2['panningModel']:_0x549657['panningModel']
},_0x195c4f=_0x1d11f0['_panner'];
_0x195c4f?(_0x195c4f['coneInnerAngle']=_0x549657['coneInnerAngle'],_0x195c4f['coneOuterAngle']=_0x549657['coneOuterAngle'],_0x195c4f['coneOuterGain']=_0x549657['coneOuterGain'],_0x195c4f['distanceModel']=_0x549657['distanceModel'],_0x195c4f['maxDistance']=_0x549657['maxDistance'],_0x195c4f['refDistance']=_0x549657['refDistance'],_0x195c4f['rolloffFactor']=_0x549657['rolloffFactor'],_0x195c4f['panningModel']=_0x549657['panningModel']):(_0x1d11f0['_pos']||(_0x1d11f0['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x3a06ef(_0x1d11f0,'spatial'));

}return this;

};
var _0x2a0d1b=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x48aaa4=this['_parent'];
this['_orientation']=_0x48aaa4['_orientation'];
this['_stereo']=_0x48aaa4['_stereo'];
this['_pos']=_0x48aaa4['_pos'];
this['_pannerAttr']=_0x48aaa4['_pannerAttr'];
_0x2a0d1b['call'](this);
this['_stereo']?_0x48aaa4['stereo'](this['_stereo']):this['_pos']&&_0x48aaa4['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x3f2b38=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x10eb90=this['_parent'];
this['_orientation']=_0x10eb90['_orientation'];
this['_stereo']=_0x10eb90['_stereo'];
this['_pos']=_0x10eb90['_pos'];
this['_pannerAttr']=_0x10eb90['_pannerAttr'];
this['_stereo']?_0x10eb90['stereo'](this['_stereo']):this['_pos']?_0x10eb90['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x10eb90['_refreshBuffer'](this));
return _0x3f2b38['call'](this);

};
var _0x3a06ef=function(_0x33adde,_0x319000){
'spatial'===(_0x319000||'spatial')?(_0x33adde['_panner']=Howler['ctx']['createPanner'](),_0x33adde['_panner']['coneInnerAngle']=_0x33adde['_pannerAttr']['coneInnerAngle'],_0x33adde['_panner']['coneOuterAngle']=_0x33adde['_pannerAttr']['coneOuterAngle'],_0x33adde['_panner']['coneOuterGain']=_0x33adde['_pannerAttr']['coneOuterGain'],_0x33adde['_panner']['distanceModel']=_0x33adde['_pannerAttr']['distanceModel'],_0x33adde['_panner']['maxDistance']=_0x33adde['_pannerAttr']['maxDistance'],_0x33adde['_panner']['refDistance']=_0x33adde['_pannerAttr']['refDistance'],_0x33adde['_panner']['rolloffFactor']=_0x33adde['_pannerAttr']['rolloffFactor'],_0x33adde['_panner']['panningModel']=_0x33adde['_pannerAttr']['panningModel'],'undefined'!==typeof _0x33adde['_panner']['positionX']?(_0x33adde['_panner']['positionX']['setValueAtTime'](_0x33adde['_pos'][0x0],Howler['ctx']['currentTime']),_0x33adde['_panner']['positionY']['setValueAtTime'](_0x33adde['_pos'][0x1],Howler['ctx']['currentTime']),_0x33adde['_panner']['positionZ']['setValueAtTime'](_0x33adde['_pos'][0x2],Howler['ctx']['currentTime'])):_0x33adde['_panner']['setPosition'](_0x33adde['_pos'][0x0],_0x33adde['_pos'][0x1],_0x33adde['_pos'][0x2]),'undefined'!==typeof _0x33adde['_panner']['orientationX']?(_0x33adde['_panner']['orientationX']['setValueAtTime'](_0x33adde['_orientation'][0x0],Howler['ctx']['currentTime']),_0x33adde['_panner']['orientationY']['setValueAtTime'](_0x33adde['_orientation'][0x1],Howler['ctx']['currentTime']),_0x33adde['_panner']['orientationZ']['setValueAtTime'](_0x33adde['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x33adde['_panner']['setOrientation'](_0x33adde['_orientation'][0x0],_0x33adde['_orientation'][0x1],_0x33adde['_orientation'][0x2])):(_0x33adde['_panner']=Howler['ctx']['createStereoPanner'](),_0x33adde['_panner']['pan']['setValueAtTime'](_0x33adde['_stereo'],Howler['ctx']['currentTime']));
_0x33adde['_panner']['connect'](_0x33adde['_node']);
_0x33adde['_paused']||_0x33adde['_parent']['pause'](_0x33adde['_id'],!0x0)['play'](_0x33adde['_id'],!0x0);

};

}());
!function(_0x3d8bd2,_0x582fc5){
'object'==typeof exports&&'undefined'!=typeof module?_0x582fc5():'function'==typeof define&&define['amd']?define(_0x582fc5):_0x582fc5();

}(0x0,function(){
function _0x3368a5(_0x1b95c0){
var _0x4fbb04=this['constructor'];
return this['then'](function(_0x5cd35c){
return _0x4fbb04['resolve'](_0x1b95c0())['then'](function(){
return _0x5cd35c;

});

},function(_0x5c4d64){
return _0x4fbb04['resolve'](_0x1b95c0())['then'](function(){
return _0x4fbb04['reject'](_0x5c4d64);

});

});

}function _0x200e9f(){

}function _0xbab4ce(_0x1a36a7){
if(!(this instanceof _0xbab4ce))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x1a36a7)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x1ce13a(_0x1a36a7,this);

}function _0x1d355e(_0x390253,_0x2ae798){
for(;
0x3===_0x390253['_state'];
)_0x390253=_0x390253['_value'];
0x0!==_0x390253['_state']?(_0x390253['_handled']=!0x0,_0xbab4ce['_immediateFn'](function(){
var _0x300894=0x1===_0x390253['_state']?_0x2ae798['onFulfilled']:_0x2ae798['onRejected'];
if(null!==_0x300894){
var _0x2cb1df;
try{
_0x2cb1df=_0x300894(_0x390253['_value']);

}catch(_0x187858){
return void _0x1e8147(_0x2ae798['promise'],_0x187858);

}_0x5adee0(_0x2ae798['promise'],_0x2cb1df);

}else(0x1===_0x390253['_state']?_0x5adee0:_0x1e8147)(_0x2ae798['promise'],_0x390253['_value']);

})):_0x390253['_deferreds']['push'](_0x2ae798);

}function _0x5adee0(_0x12d846,_0x3daed5){
try{
if(_0x3daed5===_0x12d846)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x3daed5&&('object'==typeof _0x3daed5||'function'==typeof _0x3daed5)){
var _0x5dd6fb=_0x3daed5['then'];
if(_0x3daed5 instanceof _0xbab4ce)return _0x12d846['_state']=0x3,_0x12d846['_value']=_0x3daed5,void _0x38fbe5(_0x12d846);
if('function'==typeof _0x5dd6fb)return void _0x1ce13a(function(){
_0x5dd6fb['apply'](_0x3daed5,arguments);

},_0x12d846);

}_0x12d846['_state']=0x1;
_0x12d846['_value']=_0x3daed5;
_0x38fbe5(_0x12d846);

}catch(_0x1613cd){
_0x1e8147(_0x12d846,_0x1613cd);

}
}function _0x1e8147(_0x438b02,_0xef57){
_0x438b02['_state']=0x2;
_0x438b02['_value']=_0xef57;
_0x38fbe5(_0x438b02);

}function _0x38fbe5(_0x1c8b91){
0x2===_0x1c8b91['_state']&&0x0===_0x1c8b91['_deferreds']['length']&&_0xbab4ce['_immediateFn'](function(){
_0x1c8b91['_handled']||_0xbab4ce['_unhandledRejectionFn'](_0x1c8b91['_value']);

});
for(var _0x5855fb=0x0,_0x426086=_0x1c8b91['_deferreds']['length'];
_0x426086>_0x5855fb;
_0x5855fb++)_0x1d355e(_0x1c8b91,_0x1c8b91['_deferreds'][_0x5855fb]);
_0x1c8b91['_deferreds']=null;

}function _0x1ce13a(_0xaa0fc0,_0x2fa17e){
var _0x23691d=!0x1;
try{
_0xaa0fc0(function(_0x3d0fbd){
_0x23691d||(_0x23691d=!0x0,_0x5adee0(_0x2fa17e,_0x3d0fbd));

},function(_0x305cf6){
_0x23691d||(_0x23691d=!0x0,_0x1e8147(_0x2fa17e,_0x305cf6));

});

}catch(_0x2c5b99){
_0x23691d||(_0x23691d=!0x0,_0x1e8147(_0x2fa17e,_0x2c5b99));

}
}var _0x5373df=setTimeout;
_0xbab4ce['prototype']['catch']=function(_0x2286ca){
return this['then'](null,_0x2286ca);

};
_0xbab4ce['prototype']['then']=function(_0x513ee2,_0x34e61d){
var _0xaf9557=new this['constructor'](_0x200e9f);
return _0x1d355e(this,new function(_0x5f2bba,_0x40dbbc,_0x3be03c){
this['onFulfilled']='function'==typeof _0x5f2bba?_0x5f2bba:null;
this['onRejected']='function'==typeof _0x40dbbc?_0x40dbbc:null;
this['promise']=_0x3be03c;

}(_0x513ee2,_0x34e61d,_0xaf9557)),_0xaf9557;

};
_0xbab4ce['prototype']['finally']=_0x3368a5;
_0xbab4ce['all']=function(_0x4f2311){
return new _0xbab4ce(function(_0x52e3ad,_0x2d66e2){
function _0x46618b(_0xc6ca1a,_0x563f5a){
try{
if(_0x563f5a&&('object'==typeof _0x563f5a||'function'==typeof _0x563f5a)){
var _0x1d10f8=_0x563f5a['then'];
if('function'==typeof _0x1d10f8)return void _0x1d10f8['call'](_0x563f5a,function(_0x192b98){
_0x46618b(_0xc6ca1a,_0x192b98);

},_0x2d66e2);

}_0x43c489[_0xc6ca1a]=_0x563f5a;
0x0==--_0x2809d6&&_0x52e3ad(_0x43c489);

}catch(_0x1d07e1){
_0x2d66e2(_0x1d07e1);

}
}if(!_0x4f2311||'undefined'==typeof _0x4f2311['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x43c489=Array['prototype']['slice']['call'](_0x4f2311);
if(0x0===_0x43c489['length'])return _0x52e3ad([]);
for(var _0x2809d6=_0x43c489['length'],_0x516db6=0x0;
_0x43c489['length']>_0x516db6;
_0x516db6++)_0x46618b(_0x516db6,_0x43c489[_0x516db6]);

});

};
_0xbab4ce['resolve']=function(_0x2e63a7){
return _0x2e63a7&&'object'==typeof _0x2e63a7&&_0x2e63a7['constructor']===_0xbab4ce?_0x2e63a7:new _0xbab4ce(function(_0x5b1a88){
_0x5b1a88(_0x2e63a7);

});

};
_0xbab4ce['reject']=function(_0xabeac8){
return new _0xbab4ce(function(_0x2ae8fa,_0x490382){
_0x490382(_0xabeac8);

});

};
_0xbab4ce['race']=function(_0x16e417){
return new _0xbab4ce(function(_0x13f844,_0x553dca){
for(var _0x5509ec=0x0,_0xbb3395=_0x16e417['length'];
_0xbb3395>_0x5509ec;
_0x5509ec++)_0x16e417[_0x5509ec]['then'](_0x13f844,_0x553dca);

});

};
_0xbab4ce['_immediateFn']='function'==typeof setImmediate&&function(_0x4183e9){
setImmediate(_0x4183e9);

}||function(_0x3c488b){
_0x5373df(_0x3c488b,0x0);

};
_0xbab4ce['_unhandledRejectionFn']=function(_0x76931b){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x76931b);

};
var _0x3831b4=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x3831b4?_0x3831b4['Promise']['prototype']['finally']||(_0x3831b4['Promise']['prototype']['finally']=_0x3368a5):_0x3831b4['Promise']=_0xbab4ce;

});
(function(){
function _0x174abe(_0x1a550c,_0x746e08){
document['addEventListener']?_0x1a550c['addEventListener']('scroll',_0x746e08,!0x1):_0x1a550c['attachEvent']('scroll',_0x746e08);

}function _0x1b9d26(_0x1b4567){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x1b4567));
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

}function _0xa55c27(_0x6f0327,_0x3de61d){
_0x6f0327['a']['style']['cssText']='max-width:none;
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
font:'+_0x3de61d+';
';

}function _0x47246e(_0x6f462d){
var _0x2354bf=_0x6f462d['a']['offsetWidth'],_0x3b8917=_0x2354bf+0x64;
_0x6f462d['f']['style']['width']=_0x3b8917+'px';
_0x6f462d['c']['scrollLeft']=_0x3b8917;
_0x6f462d['b']['scrollLeft']=_0x6f462d['b']['scrollWidth']+0x64;
return _0x6f462d['g']!==_0x2354bf?(_0x6f462d['g']=_0x2354bf,!0x0):!0x1;

}function _0x51a2d4(_0x1fcbb5,_0x5f14b6){
function _0x1e3387(){
var _0x1b3f0a=_0xe15793;
_0x47246e(_0x1b3f0a)&&_0x1b3f0a['a']['parentNode']&&_0x5f14b6(_0x1b3f0a['g']);

}var _0xe15793=_0x1fcbb5;
_0x174abe(_0x1fcbb5['b'],_0x1e3387);
_0x174abe(_0x1fcbb5['c'],_0x1e3387);
_0x47246e(_0x1fcbb5);

}function _0x1eb4ff(_0x2bfd87,_0x248624){
var _0x7ed1ab=_0x248624||{

};
this['family']=_0x2bfd87;
this['style']=_0x7ed1ab['style']||'normal';
this['weight']=_0x7ed1ab['weight']||'normal';
this['stretch']=_0x7ed1ab['stretch']||'normal';

}function _0x373bed(){
null===_0x397f77&&(_0x397f77=!!document['fonts']);
return _0x397f77;

}function _0x5311d1(){
if(null===_0x29525f){
var _0x5efc41=document['createElement']('div');
try{
_0x5efc41['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x5560e2){

}_0x29525f=''!==_0x5efc41['style']['font'];

}return _0x29525f;

}function _0x11172d(_0x46d452,_0x22de96){
return[_0x46d452['style'],_0x46d452['weight'],_0x5311d1()?_0x46d452['stretch']:'','100px',_0x22de96]['join']('\x20');

}var _0x3dbed9=null,_0x1b41b4=null,_0x29525f=null,_0x397f77=null;
_0x1eb4ff['prototype']['load']=function(_0x4ed418,_0x6f3a1d){
var _0xf0bb1c=this,_0x354d1b=_0x4ed418||'BESbswy',_0x263156=0x0,_0x506277=_0x6f3a1d||0xbb8,_0x44251b=new Date()['getTime']();
return new Promise(function(_0x4650ae,_0xe2ca29){
var _0xd7a7d9;
if(_0xd7a7d9=_0x373bed())null===_0x1b41b4&&(_0x373bed()&&/Apple/['test'](window['navigator']['vendor'])?(_0xd7a7d9=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1b41b4=!!_0xd7a7d9&&0x25b>parseInt(_0xd7a7d9[0x1],0xa)):_0x1b41b4=!0x1),_0xd7a7d9=!_0x1b41b4;
if(_0xd7a7d9){
_0xd7a7d9=new Promise(function(_0x577d60,_0x2ca866){
function _0x183747(){
new Date()['getTime']()-_0x44251b>=_0x506277?_0x2ca866(Error(''+_0x506277+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x11172d(_0xf0bb1c,'\x22'+_0xf0bb1c['family']+'\x22'),_0x354d1b)['then'](function(_0x6cef3f){
0x1<=_0x6cef3f['length']?_0x577d60():setTimeout(_0x183747,0x19);

},_0x2ca866);

}_0x183747();

});
var _0x514065=new Promise(function(_0x40f604,_0x33abc7){
_0x263156=setTimeout(function(){
_0x33abc7(Error(''+_0x506277+'ms\x20timeout\x20exceeded'));

},_0x506277);

});
Promise['race']([_0x514065,_0xd7a7d9])['then'](function(){
clearTimeout(_0x263156);
_0x4650ae(_0xf0bb1c);

},_0xe2ca29);

}else{
var _0x21fb67=function(){
function _0x2eb705(){
var _0x24138a;
if(_0x24138a=-0x1!=_0x344af5&&-0x1!=_0x2f6d5e||-0x1!=_0x344af5&&-0x1!=_0x50a577||-0x1!=_0x2f6d5e&&-0x1!=_0x50a577)(_0x24138a=_0x344af5!=_0x2f6d5e&&_0x344af5!=_0x50a577&&_0x2f6d5e!=_0x50a577)||(null===_0x3dbed9&&(_0x24138a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3dbed9=!!_0x24138a&&(0x218>parseInt(_0x24138a[0x1],0xa)||0x218===parseInt(_0x24138a[0x1],0xa)&&0xb>=parseInt(_0x24138a[0x2],0xa))),_0x24138a=_0x3dbed9&&(_0x344af5==_0x39fd1f&&_0x2f6d5e==_0x39fd1f&&_0x50a577==_0x39fd1f||_0x344af5==_0x4a34e9&&_0x2f6d5e==_0x4a34e9&&_0x50a577==_0x4a34e9||_0x344af5==_0x3a1e6a&&_0x2f6d5e==_0x3a1e6a&&_0x50a577==_0x3a1e6a)),_0x24138a=!_0x24138a;
_0x24138a&&(_0x5d6dc7['parentNode']&&_0x5d6dc7['parentNode']['removeChild'](_0x5d6dc7),clearTimeout(_0x263156),_0x4650ae(_0xf0bb1c));

}function _0x52bcf0(){
if(new Date()['getTime']()-_0x44251b>=_0x506277)_0x5d6dc7['parentNode']&&_0x5d6dc7['parentNode']['removeChild'](_0x5d6dc7),_0xe2ca29(Error(''+_0x506277+'ms\x20timeout\x20exceeded'));
else{
var _0x144759=document['hidden'];
if(!0x0===_0x144759||void 0x0===_0x144759)_0x344af5=_0x3a4fd5['a']['offsetWidth'],_0x2f6d5e=_0xec82b['a']['offsetWidth'],_0x50a577=_0x4db49d['a']['offsetWidth'],_0x2eb705();
_0x263156=setTimeout(_0x52bcf0,0x32);

}
}var _0x3a4fd5=new _0x1b9d26(_0x354d1b),_0xec82b=new _0x1b9d26(_0x354d1b),_0x4db49d=new _0x1b9d26(_0x354d1b),_0x344af5=-0x1,_0x2f6d5e=-0x1,_0x50a577=-0x1,_0x39fd1f=-0x1,_0x4a34e9=-0x1,_0x3a1e6a=-0x1,_0x5d6dc7=document['createElement']('div');
_0x5d6dc7['dir']='ltr';
_0xa55c27(_0x3a4fd5,_0x11172d(_0xf0bb1c,'sans-serif'));
_0xa55c27(_0xec82b,_0x11172d(_0xf0bb1c,'serif'));
_0xa55c27(_0x4db49d,_0x11172d(_0xf0bb1c,'monospace'));
_0x5d6dc7['appendChild'](_0x3a4fd5['a']);
_0x5d6dc7['appendChild'](_0xec82b['a']);
_0x5d6dc7['appendChild'](_0x4db49d['a']);
document['body']['appendChild'](_0x5d6dc7);
_0x39fd1f=_0x3a4fd5['a']['offsetWidth'];
_0x4a34e9=_0xec82b['a']['offsetWidth'];
_0x3a1e6a=_0x4db49d['a']['offsetWidth'];
_0x52bcf0();
_0x51a2d4(_0x3a4fd5,function(_0x776ee5){
_0x344af5=_0x776ee5;
_0x2eb705();

});
_0xa55c27(_0x3a4fd5,_0x11172d(_0xf0bb1c,'\x22'+_0xf0bb1c['family']+'\x22,sans-serif'));
_0x51a2d4(_0xec82b,function(_0x34716b){
_0x2f6d5e=_0x34716b;
_0x2eb705();

});
_0xa55c27(_0xec82b,_0x11172d(_0xf0bb1c,'\x22'+_0xf0bb1c['family']+'\x22,serif'));
_0x51a2d4(_0x4db49d,function(_0x27fa5a){
_0x50a577=_0x27fa5a;
_0x2eb705();

});
_0xa55c27(_0x4db49d,_0x11172d(_0xf0bb1c,'\x22'+_0xf0bb1c['family']+'\x22,monospace'));

};
document['body']?_0x21fb67():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x283d60(){
document['removeEventListener']('DOMContentLoaded',_0x283d60);
_0x21fb67();

}):document['attachEvent']('onreadystatechange',function _0x361764(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x361764),_0x21fb67();

});

}
});

};
'object'===typeof module?module['exports']=_0x1eb4ff:(window['FontFaceObserver']=_0x1eb4ff,window['FontFaceObserver']['prototype']['load']=_0x1eb4ff['prototype']['load']);

}());
(function(_0x16660c){
var _0x243d64=function(){
var _0x27c27b=!![];
return function(_0x3daa34,_0x2658ce){
var _0x3ad849=_0x27c27b?function(){
if(_0x2658ce){
var _0x49c6b2=_0x2658ce['apply'](_0x3daa34,arguments);
_0x2658ce=null;
return _0x49c6b2;

}
}:function(){

};
_0x27c27b=![];
return _0x3ad849;

};

}();
var _0x4a9708=_0x243d64(this,function(){
var _0x364e56=function(){

};
var _0x4915ec=function(){
var _0x31e1b9;
try{
_0x31e1b9=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x42f7e4){
_0x31e1b9=window;

}return _0x31e1b9;

};
var _0x364999=_0x4915ec();
if(!_0x364999['console']){
_0x364999['console']=function(_0x2ae6e1){
var _0xcacede={

};
_0xcacede['log']=_0x2ae6e1;
_0xcacede['warn']=_0x2ae6e1;
_0xcacede['debug']=_0x2ae6e1;
_0xcacede['info']=_0x2ae6e1;
_0xcacede['error']=_0x2ae6e1;
_0xcacede['exception']=_0x2ae6e1;
_0xcacede['table']=_0x2ae6e1;
_0xcacede['trace']=_0x2ae6e1;
return _0xcacede;

}(_0x364e56);

}else{
_0x364999['console']['log']=_0x364e56;
_0x364999['console']['warn']=_0x364e56;
_0x364999['console']['debug']=_0x364e56;
_0x364999['console']['info']=_0x364e56;
_0x364999['console']['error']=_0x364e56;
_0x364999['console']['exception']=_0x364e56;
_0x364999['console']['table']=_0x364e56;
_0x364999['console']['trace']=_0x364e56;

}
});
_0x4a9708();
Number['prototype']['map']=function(_0x229f91,_0x2847f4,_0x31e1cd,_0x602654){
return _0x31e1cd+(_0x602654-_0x31e1cd)*((this-_0x229f91)/(_0x2847f4-_0x229f91));

};
Number['prototype']['limit']=function(_0x2b317c,_0x2ac318){
return Math['min'](_0x2ac318,Math['max'](_0x2b317c,this));

};
Number['prototype']['round']=function(_0x484462){
_0x484462=Math['pow'](0xa,_0x484462||0x0);
return Math['round'](this*_0x484462)/_0x484462;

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
Array['prototype']['erase']=function(_0x24d586){
for(var _0x15f3fe=this['length'];
_0x15f3fe--;
)this[_0x15f3fe]===_0x24d586&&this['splice'](_0x15f3fe,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x5037c6){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x1b7c47=Array['prototype']['slice']['call'](arguments,0x1),_0x339b29=this,_0x747894=function(){

},_0x226611=function(){
return _0x339b29['apply'](this instanceof _0x747894&&_0x5037c6?this:_0x5037c6,_0x1b7c47['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x747894['prototype']=this['prototype'];
_0x226611['prototype']=new _0x747894();
return _0x226611;

};
_0x16660c['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x16660c,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x16660c['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x509d7b){
return'#'==_0x509d7b['charAt'](0x0)?document['getElementById'](_0x509d7b['substr'](0x1)):document['getElementsByTagName'](_0x509d7b);

},'$new':function(_0x581b0f){
return document['createElement'](_0x581b0f);

},'copy':function(_0x2f2419){
if(!_0x2f2419||'object'!=typeof _0x2f2419||_0x2f2419 instanceof HTMLElement||_0x2f2419 instanceof ig['Class'])return _0x2f2419;
if(_0x2f2419 instanceof Array)for(var _0x461b2d=[],_0x415685=0x0,_0x3c381e=_0x2f2419['length'];
_0x415685<_0x3c381e;
_0x415685++)_0x461b2d[_0x415685]=ig['copy'](_0x2f2419[_0x415685]);
else for(_0x415685 in(_0x461b2d={

},_0x2f2419))_0x461b2d[_0x415685]=ig['copy'](_0x2f2419[_0x415685]);
return _0x461b2d;

},'merge':function(_0x2269e8,_0x46f20b){
for(var _0x2a9a48 in _0x46f20b){
var _0xb3efe2=_0x46f20b[_0x2a9a48];
if('object'!=typeof _0xb3efe2||_0xb3efe2 instanceof HTMLElement||_0xb3efe2 instanceof ig['Class']||null===_0xb3efe2)_0x2269e8[_0x2a9a48]=_0xb3efe2;
else{
if(!_0x2269e8[_0x2a9a48]||'object'!=typeof _0x2269e8[_0x2a9a48])_0x2269e8[_0x2a9a48]=_0xb3efe2 instanceof Array?[]:{

};
ig['merge'](_0x2269e8[_0x2a9a48],_0xb3efe2);

}
}return _0x2269e8;

},'ksort':function(_0x3449d8){
if(!_0x3449d8||'object'!=typeof _0x3449d8)return[];
var _0x55a384=[],_0x1a8969=[],_0x355966;
for(_0x355966 in _0x3449d8)_0x55a384['push'](_0x355966);
_0x55a384['sort']();
for(_0x355966=0x0;
_0x355966<_0x55a384['length'];
_0x355966++)_0x1a8969['push'](_0x3449d8[_0x55a384[_0x355966]]);
return _0x1a8969;

},'setVendorAttribute':function(_0x3690e1,_0x15bcc2,_0x1768df){
var _0x5d4032=_0x15bcc2['charAt'](0x0)['toUpperCase']()+_0x15bcc2['substr'](0x1);
_0x3690e1[_0x15bcc2]='undefined'!==typeof _0x3690e1['imageSmoothingEnabled']?_0x3690e1['ms'+_0x5d4032]=_0x3690e1['moz'+_0x5d4032]=_0x3690e1['o'+_0x5d4032]=_0x1768df:_0x3690e1['ms'+_0x5d4032]=_0x3690e1['moz'+_0x5d4032]=_0x3690e1['webkit'+_0x5d4032]=_0x3690e1['o'+_0x5d4032]=_0x1768df;

},'getVendorAttribute':function(_0x34ad74,_0x3150d7){
var _0x186fe5=_0x3150d7['charAt'](0x0)['toUpperCase']()+_0x3150d7['substr'](0x1);
return'undefined'!==typeof _0x34ad74['imageSmoothingEnabled']?_0x34ad74[_0x3150d7]||_0x34ad74['ms'+_0x186fe5]||_0x34ad74['moz'+_0x186fe5]||_0x34ad74['o'+_0x186fe5]:_0x34ad74[_0x3150d7]||_0x34ad74['ms'+_0x186fe5]||_0x34ad74['moz'+_0x186fe5]||_0x34ad74['webkit'+_0x186fe5]||_0x34ad74['o'+_0x186fe5];

},'normalizeVendorAttribute':function(_0x4160d9,_0x4c33c3){
var _0x1b30c6=ig['getVendorAttribute'](_0x4160d9,_0x4c33c3);
!_0x4160d9[_0x4c33c3]&&_0x1b30c6&&(_0x4160d9[_0x4c33c3]=_0x1b30c6);

},'getImagePixels':function(_0x5c9639,_0x1ed160,_0x3bc071,_0x54facc,_0x1b52de){
var _0xf1dafc=ig['$new']('canvas');
_0xf1dafc['width']=_0x5c9639['width'];
_0xf1dafc['height']=_0x5c9639['height'];
var _0xc707dd=_0xf1dafc['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0xf1dafc,_0xc707dd);
var _0x248724=ig['getVendorAttribute'](_0xc707dd,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0xc707dd,'getImageDataHD');
var _0x5c2e2f=_0x5c9639['width']/_0x248724,_0x57a9a0=_0x5c9639['height']/_0x248724;
_0xf1dafc['width']=Math['ceil'](_0x5c2e2f);
_0xf1dafc['height']=Math['ceil'](_0x57a9a0);
_0xc707dd['drawImage'](_0x5c9639,0x0,0x0,_0x5c2e2f,_0x57a9a0);
return 0x1===_0x248724?_0xc707dd['getImageData'](_0x1ed160,_0x3bc071,_0x54facc,_0x1b52de):_0xc707dd['getImageDataHD'](_0x1ed160,_0x3bc071,_0x54facc,_0x1b52de);

},'module':function(_0x34385b){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x34385b]&&ig['modules'][_0x34385b]['body'])throw'Module\x20\x27'+_0x34385b+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x34385b,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x34385b]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x58b7a4){
ig['_current']['body']=_0x58b7a4;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x28f778){
ig['resources']['push'](_0x28f778);

},'setNocache':function(_0x190716){
ig['nocache']=_0x190716?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x12d2ef,_0x358d2b){
ig['modules'][_0x12d2ef]={
'name':_0x12d2ef,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0xf73de1=ig['prefix']+ig['lib']+_0x12d2ef['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2563a4=ig['$new']('script');
_0x2563a4['type']='text/javascript';
_0x2563a4['src']=_0xf73de1;
_0x2563a4['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x2563a4['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x12d2ef+'\x20at\x20'+_0xf73de1+'\x20required\x20from\x20'+_0x358d2b;

};
ig['$']('head')[0x0]['appendChild'](_0x2563a4);

},'_execModules':function(){
for(var _0x3d8394=!0x1,_0x266128=0x0;
_0x266128<ig['_loadQueue']['length'];
_0x266128++){
for(var _0x23cd98=ig['_loadQueue'][_0x266128],_0x14c18e=!0x0,_0x3ffb3c=0x0;
_0x3ffb3c<_0x23cd98['requires']['length'];
_0x3ffb3c++){
var _0x29094c=_0x23cd98['requires'][_0x3ffb3c];
ig['modules'][_0x29094c]?ig['modules'][_0x29094c]['loaded']||(_0x14c18e=!0x1):(_0x14c18e=!0x1,ig['_loadScript'](_0x29094c,_0x23cd98['name']));

}_0x14c18e&&_0x23cd98['body']&&(ig['_loadQueue']['splice'](_0x266128,0x1),_0x23cd98['loaded']=!0x0,_0x23cd98['body'](),_0x3d8394=!0x0,_0x266128--);

}if(_0x3d8394)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x3d8394=[];
for(_0x266128=0x0;
_0x266128<ig['_loadQueue']['length'];
_0x266128++){
_0x14c18e=[];
_0x29094c=ig['_loadQueue'][_0x266128]['requires'];
for(_0x3ffb3c=0x0;
_0x3ffb3c<_0x29094c['length'];
_0x3ffb3c++)_0x23cd98=ig['modules'][_0x29094c[_0x3ffb3c]],(!_0x23cd98||!_0x23cd98['loaded'])&&_0x14c18e['push'](_0x29094c[_0x3ffb3c]);
_0x3d8394['push'](ig['_loadQueue'][_0x266128]['name']+'\x20(requires:\x20'+_0x14c18e['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x3d8394['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x16660c['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x16660c['innerWidth'],'height':_0x16660c['innerHeight']
};
ig['ua']['screen']={
'width':_0x16660c['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x16660c['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x16660c||_0x16660c['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x16660c['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x16660c,'requestAnimationFrame');
if(_0x16660c['requestAnimationFrame']){
var _0x579775=0x1,_0x5d26fe={

};
_0x16660c['ig']['setAnimation']=function(_0x41d8a5,_0x1f2b41){
var _0x49d14d=_0x579775++;
_0x5d26fe[_0x49d14d]=!0x0;
var _0x24128=function(){
_0x5d26fe[_0x49d14d]&&(_0x16660c['requestAnimationFrame'](_0x24128,_0x1f2b41),_0x41d8a5());

};
_0x16660c['requestAnimationFrame'](_0x24128,_0x1f2b41);
return _0x49d14d;

};
_0x16660c['ig']['clearAnimation']=function(_0x32de5c){
delete _0x5d26fe[_0x32de5c];

};

}else _0x16660c['ig']['setAnimation']=function(_0x425894){
return _0x16660c['setInterval'](_0x425894,0x3e8/0x3c);

},_0x16660c['ig']['clearAnimation']=function(_0x2c7219){
_0x16660c['clearInterval'](_0x2c7219);

};
var _0x307927=!0x1,_0x2536d8=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x5640a6=0x0;
_0x16660c['ig']['Class']=function(){

};
var _0x140ade=function(_0x2adda9){
var _0x29edd2=this['prototype'],_0xfffc89={

},_0x26eaf5;
for(_0x26eaf5 in _0x2adda9)'function'==typeof _0x2adda9[_0x26eaf5]&&'function'==typeof _0x29edd2[_0x26eaf5]&&_0x2536d8['test'](_0x2adda9[_0x26eaf5])?(_0xfffc89[_0x26eaf5]=_0x29edd2[_0x26eaf5],_0x29edd2[_0x26eaf5]=function(_0x2a67ab,_0x18a378){
return function(){
var _0x8a107a=this['parent'];
this['parent']=_0xfffc89[_0x2a67ab];
var _0x217f9c=_0x18a378['apply'](this,arguments);
this['parent']=_0x8a107a;
return _0x217f9c;

};

}(_0x26eaf5,_0x2adda9[_0x26eaf5])):_0x29edd2[_0x26eaf5]=_0x2adda9[_0x26eaf5];

};
_0x16660c['ig']['Class']['extend']=function(_0x432cb6){
function _0x226d2b(){
if(!_0x307927){
if(this['staticInstantiate']){
var _0x2f9563=this['staticInstantiate']['apply'](this,arguments);
if(_0x2f9563)return _0x2f9563;

}for(var _0x2c663d in this)'object'==typeof this[_0x2c663d]&&(this[_0x2c663d]=ig['copy'](this[_0x2c663d]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x54cc80=this['prototype'];
_0x307927=!0x0;
var _0x3f340d=new this();
_0x307927=!0x1;
for(var _0x149b28 in _0x432cb6)_0x3f340d[_0x149b28]='function'==typeof _0x432cb6[_0x149b28]&&'function'==typeof _0x54cc80[_0x149b28]&&_0x2536d8['test'](_0x432cb6[_0x149b28])?function(_0xcb6920,_0xee7182){
return function(){
var _0x5dc466=this['parent'];
this['parent']=_0x54cc80[_0xcb6920];
var _0x180604=_0xee7182['apply'](this,arguments);
this['parent']=_0x5dc466;
return _0x180604;

};

}(_0x149b28,_0x432cb6[_0x149b28]):_0x432cb6[_0x149b28];
_0x226d2b['prototype']=_0x3f340d;
_0x226d2b['prototype']['constructor']=_0x226d2b;
_0x226d2b['extend']=_0x16660c['ig']['Class']['extend'];
_0x226d2b['inject']=_0x140ade;
_0x226d2b['classId']=_0x3f340d['classId']=++_0x5640a6;
return _0x226d2b;

};
_0x16660c['ImpactMixin']&&ig['merge'](ig,_0x16660c['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x254b42){
return ig['Image']['cache'][_0x254b42]||null;

},'init':function(_0x15e388){
this['path']=_0x15e388;
this['load']();

},'load':function(_0x219df8){
this['loaded']?_0x219df8&&_0x219df8(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x219df8||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x51bbfe){
var _0x8bba1d=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x53ce6f=this['width']*_0x51bbfe,_0x3dc26a=this['height']*_0x51bbfe,_0x244273=ig['$new']('canvas');
_0x244273['width']=_0x53ce6f;
_0x244273['height']=_0x3dc26a;
for(var _0x4103bb=_0x244273['getContext']('2d'),_0x4d3d5c=_0x4103bb['getImageData'](0x0,0x0,_0x53ce6f,_0x3dc26a),_0x1ade3c=0x0;
_0x1ade3c<_0x3dc26a;
_0x1ade3c++)for(var _0x4f025c=0x0;
_0x4f025c<_0x53ce6f;
_0x4f025c++){
var _0xca83f=0x4*(Math['floor'](_0x1ade3c/_0x51bbfe)*this['width']+Math['floor'](_0x4f025c/_0x51bbfe)),_0x244f60=0x4*(_0x1ade3c*_0x53ce6f+_0x4f025c);
_0x4d3d5c['data'][_0x244f60]=_0x8bba1d['data'][_0xca83f];
_0x4d3d5c['data'][_0x244f60+0x1]=_0x8bba1d['data'][_0xca83f+0x1];
_0x4d3d5c['data'][_0x244f60+0x2]=_0x8bba1d['data'][_0xca83f+0x2];
_0x4d3d5c['data'][_0x244f60+0x3]=_0x8bba1d['data'][_0xca83f+0x3];

}_0x4103bb['putImageData'](_0x4d3d5c,0x0,0x0);
this['data']=_0x244273;

},'draw':function(_0x358f8d,_0x4e3586,_0x597d40,_0x5188a1,_0x40c70f,_0x1ff928){
if(this['loaded']){
var _0x4e2f6c=ig['system']['scale'];
_0x597d40=_0x597d40?_0x597d40*_0x4e2f6c:0x0;
_0x5188a1=_0x5188a1?_0x5188a1*_0x4e2f6c:0x0;
_0x40c70f=(_0x40c70f?_0x40c70f:this['width'])*_0x4e2f6c;
_0x1ff928=(_0x1ff928?_0x1ff928:this['height'])*_0x4e2f6c;
ig['system']['context']['save']();
ig['system']['context']['translate'](ig['game']['cameraX']*this['cameraFactorX'],ig['game']['cameraY']*this['cameraFactorY']);
ig['system']['context']['drawImage'](this['data'],_0x597d40,_0x5188a1,_0x40c70f,_0x1ff928,ig['system']['getDrawPos'](_0x358f8d),ig['system']['getDrawPos'](_0x4e3586),_0x40c70f,_0x1ff928);
ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
},'cameraFactorX':0x0,'cameraFactorY':0x0,'drawTile':function(_0x29db6e,_0x187d51,_0x253cba,_0x3e93e0,_0x5f0536,_0x519271,_0x23e462){
_0x5f0536=_0x5f0536?_0x5f0536:_0x3e93e0;
if(this['loaded']&&!(_0x3e93e0>this['width']||_0x5f0536>this['height'])){
var _0x4bd461=ig['system']['scale'],_0x553c73=Math['floor'](_0x3e93e0*_0x4bd461),_0x2ea8f8=Math['floor'](_0x5f0536*_0x4bd461),_0x31b09a=_0x519271?-0x1:0x1,_0x81bd75=_0x23e462?-0x1:0x1;
ig['system']['context']['save']();
ig['system']['context']['translate'](ig['game']['cameraX']*this['cameraFactorX'],ig['game']['cameraY']*this['cameraFactorY']);
(_0x519271||_0x23e462)&&ig['system']['context']['scale'](_0x31b09a,_0x81bd75);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x253cba*_0x3e93e0)%this['width']*_0x4bd461,Math['floor'](_0x253cba*_0x3e93e0/this['width'])*_0x5f0536*_0x4bd461,_0x553c73,_0x2ea8f8,ig['system']['getDrawPos'](_0x29db6e)*_0x31b09a-(_0x519271?_0x553c73:0x0),ig['system']['getDrawPos'](_0x187d51)*_0x81bd75-(_0x23e462?_0x2ea8f8:0x0),_0x553c73,_0x2ea8f8);
ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x541157 in ig['Image']['cache'])ig['Image']['cache'][_0x541157]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x2646f4){
this['_loadMetrics'](this['data']);
this['parent'](_0x2646f4);

},'widthForString':function(_0x482246){
if(-0x1!==_0x482246['indexOf']('\x0a')){
_0x482246=_0x482246['split']('\x0a');
for(var _0x49c5b0=0x0,_0x447fbe=0x0;
_0x447fbe<_0x482246['length'];
_0x447fbe++)_0x49c5b0=Math['max'](_0x49c5b0,this['_widthForLine'](_0x482246[_0x447fbe]));
return _0x49c5b0;

}return this['_widthForLine'](_0x482246);

},'_widthForLine':function(_0x3d0707){
for(var _0x5c4fd5=0x0,_0x3e5844=0x0;
_0x3e5844<_0x3d0707['length'];
_0x3e5844++)_0x5c4fd5+=this['widthMap'][_0x3d0707['charCodeAt'](_0x3e5844)-this['firstChar']]+this['letterSpacing'];
return _0x5c4fd5;

},'heightForString':function(_0x3dd405){
return _0x3dd405['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x6fcc5,_0x15573a,_0x15f5c1,_0x2bb631){
'string'!=typeof _0x6fcc5&&(_0x6fcc5=_0x6fcc5['toString']());
if(-0x1!==_0x6fcc5['indexOf']('\x0a')){
_0x6fcc5=_0x6fcc5['split']('\x0a');
for(var _0x8f7d83=this['height']+this['lineSpacing'],_0x7592ea=0x0;
_0x7592ea<_0x6fcc5['length'];
_0x7592ea++)this['draw'](_0x6fcc5[_0x7592ea],_0x15573a,_0x15f5c1+_0x7592ea*_0x8f7d83,_0x2bb631);

}else{
if(_0x2bb631==ig['Font']['ALIGN']['RIGHT']||_0x2bb631==ig['Font']['ALIGN']['CENTER'])_0x7592ea=this['_widthForLine'](_0x6fcc5),_0x15573a-=_0x2bb631==ig['Font']['ALIGN']['CENTER']?_0x7592ea/0x2:_0x7592ea;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x7592ea=0x0;
_0x7592ea<_0x6fcc5['length'];
_0x7592ea++)_0x2bb631=_0x6fcc5['charCodeAt'](_0x7592ea),_0x15573a+=this['_drawChar'](_0x2bb631-this['firstChar'],_0x15573a,_0x15f5c1);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x6fcc5['length'];

}
},'_drawChar':function(_0xce9cb1,_0x43652f,_0x1ba0d9){
if(!this['loaded']||0x0>_0xce9cb1||_0xce9cb1>=this['indices']['length'])return 0x0;
var _0x544972=ig['system']['scale'],_0x1e0d30=this['widthMap'][_0xce9cb1]*_0x544972,_0x213ebe=(this['height']-0x2)*_0x544972;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0xce9cb1]*_0x544972,0x0,_0x1e0d30,_0x213ebe,ig['system']['getDrawPos'](_0x43652f),ig['system']['getDrawPos'](_0x1ba0d9),_0x1e0d30,_0x213ebe);
return this['widthMap'][_0xce9cb1]+this['letterSpacing'];

},'_loadMetrics':function(_0x2710fb){
this['height']=_0x2710fb['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x2869aa=ig['getImagePixels'](_0x2710fb,0x0,_0x2710fb['height']-0x1,_0x2710fb['width'],0x1),_0x4088aa=0x0,_0x5031ff=0x0,_0x5da040=0x0;
_0x5da040<_0x2710fb['width'];
_0x5da040++){
var _0x40f896=0x4*_0x5da040+0x3;
0x7f<_0x2869aa['data'][_0x40f896]?_0x5031ff++:0x80>_0x2869aa['data'][_0x40f896]&&_0x5031ff&&(this['widthMap']['push'](_0x5031ff),this['indices']['push'](_0x5da040-_0x5031ff),_0x4088aa++,_0x5031ff=0x0);

}this['widthMap']['push'](_0x5031ff);
this['indices']['push'](_0x5da040-_0x5031ff);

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
for(var _0x3b7000=new Audio(),_0x5390f4=0x0;
_0x5390f4<ig['Sound']['use']['length'];
_0x5390f4++){
var _0x1914d6=ig['Sound']['use'][_0x5390f4];
if(_0x3b7000['canPlayType'](_0x1914d6['mime'])){
this['format']=_0x1914d6;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x1b14ff,_0x10831f,_0x376ca2){
var _0x21b8d8=ig['prefix']+_0x1b14ff['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1b14ff]){
if(_0x10831f&&this['clips'][_0x1b14ff]['length']<ig['Sound']['channels'])for(_0x10831f=this['clips'][_0x1b14ff]['length'];
_0x10831f<ig['Sound']['channels'];
_0x10831f++){
var _0x3ace93=new Audio(_0x21b8d8);
_0x3ace93['load']();
this['clips'][_0x1b14ff]['push'](_0x3ace93);

}return this['clips'][_0x1b14ff][0x0];

}var _0x1b2a84=new Audio(_0x21b8d8);
_0x376ca2&&(_0x1b2a84['addEventListener']('canplaythrough',function _0xd1645a(_0x319891){
_0x1b2a84['removeEventListener']('canplaythrough',_0xd1645a,!0x1);
_0x376ca2(_0x1b14ff,!0x0,_0x319891);

},!0x1),_0x1b2a84['addEventListener']('error',function(_0x56c03b){
_0x376ca2(_0x1b14ff,!0x1,_0x56c03b);

},!0x1));
_0x1b2a84['preload']='auto';
_0x1b2a84['load']();
this['clips'][_0x1b14ff]=[_0x1b2a84];
if(_0x10831f)for(_0x10831f=0x1;
_0x10831f<ig['Sound']['channels'];
_0x10831f++)_0x3ace93=new Audio(_0x21b8d8),_0x3ace93['load'](),this['clips'][_0x1b14ff]['push'](_0x3ace93);
return _0x1b2a84;

},'get':function(_0x36d9a9){
_0x36d9a9=this['clips'][_0x36d9a9];
for(var _0x3658c0=0x0,_0x3708ab;
_0x3708ab=_0x36d9a9[_0x3658c0++];
)if(_0x3708ab['paused']||_0x3708ab['ended'])return _0x3708ab['ended']&&(_0x3708ab['currentTime']=0x0),_0x3708ab;
_0x36d9a9[0x0]['pause']();
_0x36d9a9[0x0]['currentTime']=0x0;
return _0x36d9a9[0x0];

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

},'add':function(_0x1fe677,_0xbe6ac9){
if(ig['Sound']['enabled']){
var _0x48059e=ig['soundManager']['load'](_0x1fe677 instanceof ig['Sound']?_0x1fe677['path']:_0x1fe677,!0x1);
_0x48059e['loop']=this['_loop'];
_0x48059e['volume']=this['_volume'];
_0x48059e['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x48059e);
_0xbe6ac9&&(this['namedTracks'][_0xbe6ac9]=_0x48059e);
this['currentTrack']||(this['currentTrack']=_0x48059e);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0xd9ce5e){
if(_0xd9ce5e&&this['namedTracks'][_0xd9ce5e])_0xd9ce5e=this['namedTracks'][_0xd9ce5e],_0xd9ce5e!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0xd9ce5e);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x36a7ea){
this['_loop']=_0x36a7ea;
for(var _0x180f11 in this['tracks'])this['tracks'][_0x180f11]['loop']=_0x36a7ea;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x592fb4){
this['_volume']=_0x592fb4['limit'](0x0,0x1);
for(var _0x27617b in this['tracks'])this['tracks'][_0x27617b]['volume']=this['_volume'];

},'fadeOut':function(_0x5a42c8){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x5a42c8),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x9ee938=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x9ee938?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x9ee938;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x51c413,_0x22f733){
this['path']=_0x51c413;
this['multiChannel']=!0x1!==_0x22f733;
this['load']();

},'load':function(_0x3d6140){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x3d6140):ig['addResource'](this):_0x3d6140&&_0x3d6140(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3835e6,_0x219252){
this['gameClass']=_0x3835e6;
this['resources']=_0x219252;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x3b04ad=0x0;
_0x3b04ad<this['resources']['length'];
_0x3b04ad++)this['_unloaded']['push'](this['resources'][_0x3b04ad]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x508360=0x0;
_0x508360<this['resources']['length'];
_0x508360++)this['loadResource'](this['resources'][_0x508360]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x17dab5){
_0x17dab5['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x45a347,_0x2b7557){
if(_0x2b7557)this['_unloaded']['erase'](_0x45a347);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x45a347;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x25be9b){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x25be9b||0x0;

},'set':function(_0x448be1){
this['target']=_0x448be1||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0xe59496=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0xe59496;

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
var _0x1f8eda=Date['now']();
ig['Timer']['time']+=Math['min']((_0x1f8eda-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x1f8eda;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x415a76,_0x3d6808,_0x1a31ad,_0x295091,_0x5a7f7a){
this['fps']=_0x3d6808;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x415a76);
this['resize'](_0x1a31ad,_0x295091,_0x5a7f7a);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x1739fe,_0x55616e,_0x3e433e){
this['width']=_0x1739fe;
this['height']=_0x55616e;
this['scale']=_0x3e433e||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2b9a30){
this['running']?this['newGameClass']=_0x2b9a30:this['setGameNow'](_0x2b9a30);

},'setGameNow':function(_0x1458b7){
ig['game']=new _0x1458b7();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x28f74d){
if('function'==typeof _0x28f74d['run'])this['delegate']=_0x28f74d,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x34491c){
this['context']['fillStyle']=_0x34491c;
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
'AUTHENTIC':function(_0x1552c1){
return Math['round'](_0x1552c1)*this['scale'];

},'SMOOTH':function(_0x12ba17){
return Math['round'](_0x12ba17*this['scale']);

},'SUBPIXEL':function(_0x1cf9f1){
return _0x1cf9f1*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x4fbddc,_0x46469e){
ig['setVendorAttribute'](_0x46469e,'imageSmoothingEnabled',!0x1);
_0x4fbddc['style']['imageRendering']='-moz-crisp-edges';
_0x4fbddc['style']['imageRendering']='-o-crisp-edges';
_0x4fbddc['style']['imageRendering']='-webkit-optimize-contrast';
_0x4fbddc['style']['imageRendering']='crisp-edges';
_0x4fbddc['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3a03ec,_0x2f16d5){
ig['setVendorAttribute'](_0x2f16d5,'imageSmoothingEnabled',!0x0);
_0x3a03ec['style']['imageRendering']='';
_0x3a03ec['style']['msInterpolationMode']='';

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
var _0x28c0e4=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x28c0e4,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x28c0e4,!0x1);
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

},'mousewheel':function(_0x578866){
var _0x4587aa=this['bindings'][0x0<(_0x578866['wheelDelta']?_0x578866['wheelDelta']:-0x1*_0x578866['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x4587aa&&(this['actions'][_0x4587aa]=!0x0,this['presses'][_0x4587aa]=!0x0,this['delayedKeyup'][_0x4587aa]=!0x0,_0x578866['stopPropagation'](),_0x578866['preventDefault']());

},'mousemove':function(_0x262733){
var _0x11404b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x11404b=ig['system']['scale']*(_0x11404b/ ig['system']['realWidth']),_0x829253={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x829253=ig['system']['canvas']['getBoundingClientRect']());
_0x262733=_0x262733['touches']?_0x262733['touches'][0x0]:_0x262733;
this['mouse']['x']=(_0x262733['clientX']-_0x829253['left'])/_0x11404b;
this['mouse']['y']=(_0x262733['clientY']-_0x829253['top'])/_0x11404b;

},'contextmenu':function(_0x1766a0){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x1766a0['stopPropagation'](),_0x1766a0['preventDefault']());

},'keydown':function(_0x523321){
var _0x5a1293=_0x523321['target']['tagName'];
if(!('INPUT'==_0x5a1293||'TEXTAREA'==_0x5a1293))if(_0x5a1293='keydown'==_0x523321['type']?_0x523321['keyCode']:0x2==_0x523321['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x523321['type']||'mousedown'==_0x523321['type'])&&this['mousemove'](_0x523321),_0x5a1293=this['bindings'][_0x5a1293])this['actions'][_0x5a1293]=!0x0,this['locks'][_0x5a1293]||(this['presses'][_0x5a1293]=!0x0,this['locks'][_0x5a1293]=!0x0),_0x523321['stopPropagation'](),_0x523321['preventDefault']();

},'keyup':function(_0xf272fd){
var _0x2e4e63=_0xf272fd['target']['tagName'];
if(!('INPUT'==_0x2e4e63||'TEXTAREA'==_0x2e4e63))if(_0x2e4e63=this['bindings']['keyup'==_0xf272fd['type']?_0xf272fd['keyCode']:0x2==_0xf272fd['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x2e4e63]=!0x0,_0xf272fd['stopPropagation'](),_0xf272fd['preventDefault']();

},'devicemotion':function(_0x3e8207){
this['accel']=_0x3e8207['accelerationIncludingGravity'];

},'bind':function(_0x5be12f,_0x1ad39d){
0x0>_0x5be12f?this['initMouse']():0x0<_0x5be12f&&this['initKeyboard']();
this['bindings'][_0x5be12f]=_0x1ad39d;

},'bindTouch':function(_0x2c77cf,_0x928f32){
var _0x295ce9=ig['$'](_0x2c77cf),_0x573089=this;
_0x295ce9['addEventListener']('touchstart',function(_0x13bea2){
_0x573089['touchStart'](_0x13bea2,_0x928f32);

},!0x1);
_0x295ce9['addEventListener']('touchend',function(_0x5b72e6){
_0x573089['touchEnd'](_0x5b72e6,_0x928f32);

},!0x1);
_0x295ce9['addEventListener']('MSPointerDown',function(_0x435695){
_0x573089['touchStart'](_0x435695,_0x928f32);

},!0x1);
_0x295ce9['addEventListener']('MSPointerUp',function(_0x44498a){
_0x573089['touchEnd'](_0x44498a,_0x928f32);

},!0x1);

},'unbind':function(_0x4ed2c9){
this['delayedKeyup'][this['bindings'][_0x4ed2c9]]=!0x0;
this['bindings'][_0x4ed2c9]=null;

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

},'state':function(_0x3eaa73){
return this['actions'][_0x3eaa73];

},'pressed':function(_0x161509){
return this['presses'][_0x161509];

},'released':function(_0x51de3a){
return!!this['delayedKeyup'][_0x51de3a];

},'clearPressed':function(){
for(var _0x382c6d in this['delayedKeyup'])this['actions'][_0x382c6d]=!0x1,this['locks'][_0x382c6d]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0xbb2cc1,_0x4b42b1){
this['actions'][_0x4b42b1]=!0x0;
this['presses'][_0x4b42b1]=!0x0;
_0xbb2cc1['stopPropagation']();
_0xbb2cc1['preventDefault']();
return!0x1;

},'touchEnd':function(_0x5efc01,_0x1f938d){
this['delayedKeyup'][_0x1f938d]=!0x0;
_0x5efc01['stopPropagation']();
_0x5efc01['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x3289cc,_0x2f2439,_0x87e4b5,_0x9e5211,_0x452e96,_0xc764a2,_0x1b75a8){
ig['system']=new ig['System'](_0x3289cc,_0x87e4b5,_0x9e5211,_0x452e96,_0xc764a2||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x1b75a8||ig['Loader'])(_0x2f2439,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x542f38,_0xaaffc1,_0x587845){
this['width']=_0xaaffc1;
this['height']=_0x587845;
this['image']=new ig['Image'](_0x542f38);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'cameraFactorX':0x0,'cameraFactorY':0x0,'init':function(_0x21886a,_0x4bcaf9,_0x19219a,_0x22f014){
this['sheet']=_0x21886a;
this['pivot']={
'x':_0x21886a['width']/0x2,'y':_0x21886a['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x4bcaf9;
this['sequence']=_0x19219a;
this['stop']=!!_0x22f014;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x5d3057){
this['timer']['set'](this['frameTime']*-_0x5d3057-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x51f0a1=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x51f0a1/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x51f0a1%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x1d7057,_0x5b08df){
var _0x2a945c=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1d7057>ig['system']['width']||_0x5b08df>ig['system']['height']||(0x0>_0x1d7057+_0x2a945c||0x0>_0x5b08df+_0x2a945c)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x1d7057,_0x5b08df,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1d7057+this['pivot']['x']+ig['game']['cameraX']*this['cameraFactorX']),ig['system']['getDrawPos'](_0x5b08df+this['pivot']['y']+ig['game']['cameraY']*this['cameraFactorY'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x559ae8,_0x4224f2,_0x11823b){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x559ae8;
this['pos']['y']=this['last']['y']=_0x4224f2;
ig['merge'](this,_0x11823b);

},'reset':function(_0x102609,_0x3fd89b,_0x26350f){
var _0x2a861c=this['constructor']['prototype'];
this['pos']['x']=_0x102609;
this['pos']['y']=_0x3fd89b;
this['last']['x']=_0x102609;
this['last']['y']=_0x3fd89b;
this['vel']['x']=_0x2a861c['vel']['x'];
this['vel']['y']=_0x2a861c['vel']['y'];
this['accel']['x']=_0x2a861c['accel']['x'];
this['accel']['y']=_0x2a861c['accel']['y'];
this['health']=_0x2a861c['health'];
this['_killed']=_0x2a861c['_killed'];
this['standing']=_0x2a861c['standing'];
this['type']=_0x2a861c['type'];
this['checkAgainst']=_0x2a861c['checkAgainst'];
this['collides']=_0x2a861c['collides'];
ig['merge'](this,_0x26350f);

},'addAnim':function(_0x17fa49,_0x555fc7,_0x37a465,_0x23a44c){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x17fa49+'\x20to.';
_0x555fc7=new ig['Animation'](this['animSheet'],_0x555fc7,_0x37a465,_0x23a44c);
this['anims'][_0x17fa49]=_0x555fc7;
this['currentAnim']||(this['currentAnim']=_0x555fc7);
return _0x555fc7;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x3eeaee=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x3eeaee);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x18d11c,_0x4aa4d1,_0x3868a4,_0x277715){
return _0x4aa4d1?(_0x18d11c+_0x4aa4d1*ig['system']['tick'])['limit'](-_0x277715,_0x277715):_0x3868a4?(_0x4aa4d1=_0x3868a4*ig['system']['tick'],0x0<_0x18d11c-_0x4aa4d1?_0x18d11c-_0x4aa4d1:0x0>_0x18d11c+_0x4aa4d1?_0x18d11c+_0x4aa4d1:0x0):_0x18d11c['limit'](-_0x277715,_0x277715);

},'handleMovementTrace':function(_0x1a29e7){
this['standing']=!0x1;
_0x1a29e7['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x1a29e7['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1a29e7['collision']['slope']){
var _0x248b3d=_0x1a29e7['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1b2ffb=this['vel']['x']*_0x248b3d['nx']+this['vel']['y']*_0x248b3d['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x248b3d['nx']*_0x1b2ffb)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x248b3d['ny']*_0x1b2ffb)*this['bounciness'];

}else _0x1b2ffb=(this['vel']['x']*_0x248b3d['x']+this['vel']['y']*_0x248b3d['y'])/(_0x248b3d['x']*_0x248b3d['x']+_0x248b3d['y']*_0x248b3d['y']),this['vel']['x']=_0x248b3d['x']*_0x1b2ffb,this['vel']['y']=_0x248b3d['y']*_0x1b2ffb,_0x248b3d=Math['atan2'](_0x248b3d['x'],_0x248b3d['y']),_0x248b3d>this['slopeStanding']['min']&&_0x248b3d<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x1a29e7['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x17604e){
this['health']-=_0x17604e;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x9a649d){
return!(this['pos']['x']>=_0x9a649d['pos']['x']+_0x9a649d['size']['x']||this['pos']['x']+this['size']['x']<=_0x9a649d['pos']['x']||this['pos']['y']>=_0x9a649d['pos']['y']+_0x9a649d['size']['y']||this['pos']['y']+this['size']['y']<=_0x9a649d['pos']['y']);

},'distanceTo':function(_0x3fcdc7){
var _0x4e069b=this['pos']['x']+this['size']['x']/0x2-(_0x3fcdc7['pos']['x']+_0x3fcdc7['size']['x']/0x2);
_0x3fcdc7=this['pos']['y']+this['size']['y']/0x2-(_0x3fcdc7['pos']['y']+_0x3fcdc7['size']['y']/0x2);
return Math['sqrt'](_0x4e069b*_0x4e069b+_0x3fcdc7*_0x3fcdc7);

},'angleTo':function(_0x46c691){
return Math['atan2'](_0x46c691['pos']['y']+_0x46c691['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x46c691['pos']['x']+_0x46c691['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x4ff187,_0x1a778e){
_0x4ff187['checkAgainst']&_0x1a778e['type']&&_0x4ff187['check'](_0x1a778e);
_0x1a778e['checkAgainst']&_0x4ff187['type']&&_0x1a778e['check'](_0x4ff187);
_0x4ff187['collides']&&_0x1a778e['collides']&&_0x4ff187['collides']+_0x1a778e['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x4ff187,_0x1a778e);

};
ig['Entity']['solveCollision']=function(_0x4a194c,_0x53b62a){
var _0xb95a4d=null;
if(_0x4a194c['collides']==ig['Entity']['COLLIDES']['LITE']||_0x53b62a['collides']==ig['Entity']['COLLIDES']['FIXED'])_0xb95a4d=_0x4a194c;
else if(_0x53b62a['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4a194c['collides']==ig['Entity']['COLLIDES']['FIXED'])_0xb95a4d=_0x53b62a;
_0x4a194c['last']['x']+_0x4a194c['size']['x']>_0x53b62a['last']['x']&&_0x4a194c['last']['x']<_0x53b62a['last']['x']+_0x53b62a['size']['x']?(_0x4a194c['last']['y']<_0x53b62a['last']['y']?ig['Entity']['seperateOnYAxis'](_0x4a194c,_0x53b62a,_0xb95a4d):ig['Entity']['seperateOnYAxis'](_0x53b62a,_0x4a194c,_0xb95a4d),_0x4a194c['collideWith'](_0x53b62a,'y'),_0x53b62a['collideWith'](_0x4a194c,'y')):_0x4a194c['last']['y']+_0x4a194c['size']['y']>_0x53b62a['last']['y']&&_0x4a194c['last']['y']<_0x53b62a['last']['y']+_0x53b62a['size']['y']&&(_0x4a194c['last']['x']<_0x53b62a['last']['x']?ig['Entity']['seperateOnXAxis'](_0x4a194c,_0x53b62a,_0xb95a4d):ig['Entity']['seperateOnXAxis'](_0x53b62a,_0x4a194c,_0xb95a4d),_0x4a194c['collideWith'](_0x53b62a,'x'),_0x53b62a['collideWith'](_0x4a194c,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x1392c0,_0x333928,_0x5ae089){
var _0x3ac8fe=_0x1392c0['pos']['x']+_0x1392c0['size']['x']-_0x333928['pos']['x'];
_0x5ae089?(_0x5ae089['vel']['x']=-_0x5ae089['vel']['x']*_0x5ae089['bounciness']+(_0x1392c0===_0x5ae089?_0x333928:_0x1392c0)['vel']['x'],_0x333928=ig['game']['collisionMap']['trace'](_0x5ae089['pos']['x'],_0x5ae089['pos']['y'],_0x5ae089==_0x1392c0?-_0x3ac8fe:_0x3ac8fe,0x0,_0x5ae089['size']['x'],_0x5ae089['size']['y']),_0x5ae089['pos']['x']=_0x333928['pos']['x']):(_0x5ae089=(_0x1392c0['vel']['x']-_0x333928['vel']['x'])/0x2,_0x1392c0['vel']['x']=-_0x5ae089,_0x333928['vel']['x']=_0x5ae089,_0x5ae089=ig['game']['collisionMap']['trace'](_0x1392c0['pos']['x'],_0x1392c0['pos']['y'],-_0x3ac8fe/0x2,0x0,_0x1392c0['size']['x'],_0x1392c0['size']['y']),_0x1392c0['pos']['x']=Math['floor'](_0x5ae089['pos']['x']),_0x1392c0=ig['game']['collisionMap']['trace'](_0x333928['pos']['x'],_0x333928['pos']['y'],_0x3ac8fe/0x2,0x0,_0x333928['size']['x'],_0x333928['size']['y']),_0x333928['pos']['x']=Math['ceil'](_0x1392c0['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x4f04ad,_0x5e0bf8,_0x5ef418){
var _0x3d4b6b=_0x4f04ad['pos']['y']+_0x4f04ad['size']['y']-_0x5e0bf8['pos']['y'];
if(_0x5ef418){
_0x5e0bf8=_0x4f04ad===_0x5ef418?_0x5e0bf8:_0x4f04ad;
_0x5ef418['vel']['y']=-_0x5ef418['vel']['y']*_0x5ef418['bounciness']+_0x5e0bf8['vel']['y'];
var _0x27316b=0x0;
_0x5ef418==_0x4f04ad&&Math['abs'](_0x5ef418['vel']['y']-_0x5e0bf8['vel']['y'])<_0x5ef418['minBounceVelocity']&&(_0x5ef418['standing']=!0x0,_0x27316b=_0x5e0bf8['vel']['x']*ig['system']['tick']);
_0x4f04ad=ig['game']['collisionMap']['trace'](_0x5ef418['pos']['x'],_0x5ef418['pos']['y'],_0x27316b,_0x5ef418==_0x4f04ad?-_0x3d4b6b:_0x3d4b6b,_0x5ef418['size']['x'],_0x5ef418['size']['y']);
_0x5ef418['pos']['y']=_0x4f04ad['pos']['y'];
_0x5ef418['pos']['x']=_0x4f04ad['pos']['x'];

}else ig['game']['gravity']&&(_0x5e0bf8['standing']||0x0<_0x4f04ad['vel']['y'])?(_0x5ef418=ig['game']['collisionMap']['trace'](_0x4f04ad['pos']['x'],_0x4f04ad['pos']['y'],0x0,-(_0x4f04ad['pos']['y']+_0x4f04ad['size']['y']-_0x5e0bf8['pos']['y']),_0x4f04ad['size']['x'],_0x4f04ad['size']['y']),_0x4f04ad['pos']['y']=_0x5ef418['pos']['y'],0x0<_0x4f04ad['bounciness']&&_0x4f04ad['vel']['y']>_0x4f04ad['minBounceVelocity']?_0x4f04ad['vel']['y']*=-_0x4f04ad['bounciness']:(_0x4f04ad['standing']=!0x0,_0x4f04ad['vel']['y']=0x0)):(_0x5ef418=(_0x4f04ad['vel']['y']-_0x5e0bf8['vel']['y'])/0x2,_0x4f04ad['vel']['y']=-_0x5ef418,_0x5e0bf8['vel']['y']=_0x5ef418,_0x27316b=_0x5e0bf8['vel']['x']*ig['system']['tick'],_0x5ef418=ig['game']['collisionMap']['trace'](_0x4f04ad['pos']['x'],_0x4f04ad['pos']['y'],_0x27316b,-_0x3d4b6b/0x2,_0x4f04ad['size']['x'],_0x4f04ad['size']['y']),_0x4f04ad['pos']['y']=_0x5ef418['pos']['y'],_0x4f04ad=ig['game']['collisionMap']['trace'](_0x5e0bf8['pos']['x'],_0x5e0bf8['pos']['y'],0x0,_0x3d4b6b/0x2,_0x5e0bf8['size']['x'],_0x5e0bf8['size']['y']),_0x5e0bf8['pos']['y']=_0x4f04ad['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x2bfa8f,_0x3d9446){
this['tilesize']=_0x2bfa8f;
this['data']=_0x3d9446;
this['height']=_0x3d9446['length'];
this['width']=_0x3d9446[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4d6f4e,_0xb11e98){
var _0x4225cc=Math['floor'](_0x4d6f4e/this['tilesize']),_0xca64b6=Math['floor'](_0xb11e98/this['tilesize']);
return 0x0<=_0x4225cc&&_0x4225cc<this['width']&&0x0<=_0xca64b6&&_0xca64b6<this['height']?this['data'][_0xca64b6][_0x4225cc]:0x0;

},'setTile':function(_0x398e2e,_0xce8dc3,_0x55f572){
_0x398e2e=Math['floor'](_0x398e2e/this['tilesize']);
_0xce8dc3=Math['floor'](_0xce8dc3/this['tilesize']);
0x0<=_0x398e2e&&_0x398e2e<this['width']&&0x0<=_0xce8dc3&&_0xce8dc3<this['height']&&(this['data'][_0xce8dc3][_0x398e2e]=_0x55f572);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x2bbe45,_0x373e49,_0x45db58){
this['parent'](_0x2bbe45,_0x373e49);
this['tiledef']=_0x45db58||ig['CollisionMap']['defaultTileDef'];
for(var _0x3dbd39 in this['tiledef'])_0x3dbd39|0x0>this['lastSlope']&&(this['lastSlope']=_0x3dbd39|0x0);

},'trace':function(_0x302915,_0x243c94,_0x41153c,_0x4662c5,_0x2896f9,_0x576d82){
var _0x1adac8={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x302915,'y':_0x243c94
},'tile':{
'x':0x0,'y':0x0
}
},_0x3db2b0=Math['ceil'](Math['max'](Math['abs'](_0x41153c),Math['abs'](_0x4662c5))/this['tilesize']);
if(0x1<_0x3db2b0)for(var _0x46e000=_0x41153c/_0x3db2b0,_0x14633c=_0x4662c5/_0x3db2b0,_0x15bada=0x0;
_0x15bada<_0x3db2b0&&(_0x46e000||_0x14633c)&&!(this['_traceStep'](_0x1adac8,_0x302915,_0x243c94,_0x46e000,_0x14633c,_0x2896f9,_0x576d82,_0x41153c,_0x4662c5,_0x15bada),_0x302915=_0x1adac8['pos']['x'],_0x243c94=_0x1adac8['pos']['y'],_0x1adac8['collision']['x']&&(_0x41153c=_0x46e000=0x0),_0x1adac8['collision']['y']&&(_0x4662c5=_0x14633c=0x0),_0x1adac8['collision']['slope']);
_0x15bada++);
else this['_traceStep'](_0x1adac8,_0x302915,_0x243c94,_0x41153c,_0x4662c5,_0x2896f9,_0x576d82,_0x41153c,_0x4662c5,0x0);
return _0x1adac8;

},'_traceStep':function(_0x3158de,_0x83b389,_0x51325d,_0x2820e7,_0x1f714b,_0x3d073b,_0x42712c,_0x2bd907,_0xc1eee4,_0x130f8d){
_0x3158de['pos']['x']+=_0x2820e7;
_0x3158de['pos']['y']+=_0x1f714b;
var _0x23abd2=0x0;
if(_0x2820e7){
var _0x62eeb4=0x0<_0x2820e7?_0x3d073b:0x0,_0x39ad8c=0x0>_0x2820e7?this['tilesize']:0x0,_0x23abd2=Math['max'](Math['floor'](_0x51325d/this['tilesize']),0x0),_0x1e00fd=Math['min'](Math['ceil']((_0x51325d+_0x42712c)/this['tilesize']),this['height']);
_0x2820e7=Math['floor']((_0x3158de['pos']['x']+_0x62eeb4)/this['tilesize']);
var _0x15c60c=Math['floor']((_0x83b389+_0x62eeb4)/this['tilesize']);
if(0x0<_0x130f8d||_0x2820e7==_0x15c60c||0x0>_0x15c60c||_0x15c60c>=this['width'])_0x15c60c=-0x1;
if(0x0<=_0x2820e7&&_0x2820e7<this['width'])for(var _0x561095=_0x23abd2;
_0x561095<_0x1e00fd&&!(-0x1!=_0x15c60c&&(_0x23abd2=this['data'][_0x561095][_0x15c60c],0x1<_0x23abd2&&_0x23abd2<=this['lastSlope']&&this['_checkTileDef'](_0x3158de,_0x23abd2,_0x83b389,_0x51325d,_0x2bd907,_0xc1eee4,_0x3d073b,_0x42712c,_0x15c60c,_0x561095)));
_0x561095++)if(_0x23abd2=this['data'][_0x561095][_0x2820e7],0x1==_0x23abd2||_0x23abd2>this['lastSlope']||0x1<_0x23abd2&&this['_checkTileDef'](_0x3158de,_0x23abd2,_0x83b389,_0x51325d,_0x2bd907,_0xc1eee4,_0x3d073b,_0x42712c,_0x2820e7,_0x561095)){
if(0x1<_0x23abd2&&_0x23abd2<=this['lastSlope']&&_0x3158de['collision']['slope'])break;
_0x3158de['collision']['x']=!0x0;
_0x3158de['tile']['x']=_0x23abd2;
_0x83b389=_0x3158de['pos']['x']=_0x2820e7*this['tilesize']-_0x62eeb4+_0x39ad8c;
_0x2bd907=0x0;
break;

}
}if(_0x1f714b){
_0x62eeb4=0x0<_0x1f714b?_0x42712c:0x0;
_0x1f714b=0x0>_0x1f714b?this['tilesize']:0x0;
_0x23abd2=Math['max'](Math['floor'](_0x3158de['pos']['x']/this['tilesize']),0x0);
_0x39ad8c=Math['min'](Math['ceil']((_0x3158de['pos']['x']+_0x3d073b)/this['tilesize']),this['width']);
_0x561095=Math['floor']((_0x3158de['pos']['y']+_0x62eeb4)/this['tilesize']);
_0x1e00fd=Math['floor']((_0x51325d+_0x62eeb4)/this['tilesize']);
if(0x0<_0x130f8d||_0x561095==_0x1e00fd||0x0>_0x1e00fd||_0x1e00fd>=this['height'])_0x1e00fd=-0x1;
if(0x0<=_0x561095&&_0x561095<this['height'])for(_0x2820e7=_0x23abd2;
_0x2820e7<_0x39ad8c&&!(-0x1!=_0x1e00fd&&(_0x23abd2=this['data'][_0x1e00fd][_0x2820e7],0x1<_0x23abd2&&_0x23abd2<=this['lastSlope']&&this['_checkTileDef'](_0x3158de,_0x23abd2,_0x83b389,_0x51325d,_0x2bd907,_0xc1eee4,_0x3d073b,_0x42712c,_0x2820e7,_0x1e00fd)));
_0x2820e7++)if(_0x23abd2=this['data'][_0x561095][_0x2820e7],0x1==_0x23abd2||_0x23abd2>this['lastSlope']||0x1<_0x23abd2&&this['_checkTileDef'](_0x3158de,_0x23abd2,_0x83b389,_0x51325d,_0x2bd907,_0xc1eee4,_0x3d073b,_0x42712c,_0x2820e7,_0x561095)){
if(0x1<_0x23abd2&&_0x23abd2<=this['lastSlope']&&_0x3158de['collision']['slope'])break;
_0x3158de['collision']['y']=!0x0;
_0x3158de['tile']['y']=_0x23abd2;
_0x3158de['pos']['y']=_0x561095*this['tilesize']-_0x62eeb4+_0x1f714b;
break;

}
}
},'_checkTileDef':function(_0x4a956d,_0x5e50a5,_0x5f33c7,_0x405822,_0x4135ca,_0x37a381,_0x477992,_0x3a1b3f,_0x2182a9,_0x4d43fd){
var _0x3dfac8=this['tiledef'][_0x5e50a5];
if(!_0x3dfac8)return!0x1;
_0x5e50a5=(_0x3dfac8[0x2]-_0x3dfac8[0x0])*this['tilesize'];
var _0x4d0242=(_0x3dfac8[0x3]-_0x3dfac8[0x1])*this['tilesize'],_0x1f93de=_0x3dfac8[0x4];
_0x477992=_0x5f33c7+_0x4135ca+(0x0>_0x4d0242?_0x477992:0x0)-(_0x2182a9+_0x3dfac8[0x0])*this['tilesize'];
_0x3a1b3f=_0x405822+_0x37a381+(0x0<_0x5e50a5?_0x3a1b3f:0x0)-(_0x4d43fd+_0x3dfac8[0x1])*this['tilesize'];
if(0x0<_0x5e50a5*_0x3a1b3f-_0x4d0242*_0x477992){
if(0x0>_0x4135ca*-_0x4d0242+_0x37a381*_0x5e50a5)return _0x1f93de;
_0x2182a9=Math['sqrt'](_0x5e50a5*_0x5e50a5+_0x4d0242*_0x4d0242);
_0x4d43fd=_0x4d0242/_0x2182a9;
_0x2182a9=-_0x5e50a5/_0x2182a9;
var _0x34ab82=_0x477992*_0x4d43fd+_0x3a1b3f*_0x2182a9,_0x3dfac8=_0x4d43fd*_0x34ab82,_0x34ab82=_0x2182a9*_0x34ab82;
if(_0x3dfac8*_0x3dfac8+_0x34ab82*_0x34ab82>=_0x4135ca*_0x4135ca+_0x37a381*_0x37a381)return _0x1f93de||0.5>_0x5e50a5*(_0x3a1b3f-_0x37a381)-_0x4d0242*(_0x477992-_0x4135ca);
_0x4a956d['pos']['x']=_0x5f33c7+_0x4135ca-_0x3dfac8;
_0x4a956d['pos']['y']=_0x405822+_0x37a381-_0x34ab82;
_0x4a956d['collision']['slope']={
'x':_0x5e50a5,'y':_0x4d0242,'nx':_0x4d43fd,'ny':_0x2182a9
};
return!0x0;

}return!0x1;

}
});
var _0x3a7cd7=0x1/0x3,_0x523b62=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x523b62,!0x0],6:[0x0,_0x523b62,0x1,_0x3a7cd7,!0x0],7:[0x0,_0x3a7cd7,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x523b62,0x1,0x1,0x0,!0x0],43:[_0x3a7cd7,0x1,_0x523b62,0x0,!0x0],54:[0x0,0x1,_0x3a7cd7,0x0,!0x0],27:[0x0,0x0,0x1,_0x3a7cd7,!0x0],28:[0x0,_0x3a7cd7,0x1,_0x523b62,!0x0],29:[0x0,_0x523b62,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x3a7cd7,0x1,!0x0],44:[_0x3a7cd7,0x0,_0x523b62,0x1,!0x0],55:[_0x523b62,0x0,0x1,0x1,!0x0],16:[0x1,_0x3a7cd7,0x0,0x0,!0x0],17:[0x1,_0x523b62,0x0,_0x3a7cd7,!0x0],18:[0x1,0x1,0x0,_0x523b62,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x3a7cd7,0x1,0x0,0x0,!0x0],41:[_0x523b62,0x1,_0x3a7cd7,0x0,!0x0],52:[0x1,0x1,_0x523b62,0x0,!0x0],38:[0x1,_0x523b62,0x0,0x1,!0x0],39:[0x1,_0x3a7cd7,0x0,_0x523b62,!0x0],40:[0x1,0x0,0x0,_0x3a7cd7,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x523b62,0x1,!0x0],42:[_0x523b62,0x0,_0x3a7cd7,0x1,!0x0],53:[_0x3a7cd7,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x13d352,_0x3a0d66,_0xd14958,_0x56e113){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x13d352+_0xd14958,'y':_0x3a0d66+_0x56e113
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

},'init':function(_0x564d73,_0x5b37d9,_0x5662df){
this['parent'](_0x564d73,_0x5b37d9);
this['setTileset'](_0x5662df);

},'setTileset':function(_0x74344){
this['tilesetName']=_0x74344 instanceof ig['Image']?_0x74344['path']:_0x74344;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x409a1e,_0x2de675){
this['scroll']['x']=_0x409a1e/this['distance'];
this['scroll']['y']=_0x2de675/this['distance'];

},'preRenderMapToChunks':function(){
var _0x22a394=this['width']*this['tilesize']*ig['system']['scale'],_0x498e62=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x22a394,_0x498e62),this['chunkSize']);
var _0x4881ba=Math['ceil'](_0x22a394/this['chunkSize']),_0x4ef23a=Math['ceil'](_0x498e62/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x50d44b=0x0;
_0x50d44b<_0x4ef23a;
_0x50d44b++){
this['preRenderedChunks'][_0x50d44b]=[];
for(var _0x175c47=0x0;
_0x175c47<_0x4881ba;
_0x175c47++)this['preRenderedChunks'][_0x50d44b][_0x175c47]=this['preRenderChunk'](_0x175c47,_0x50d44b,_0x175c47==_0x4881ba-0x1?_0x22a394-_0x175c47*this['chunkSize']:this['chunkSize'],_0x50d44b==_0x4ef23a-0x1?_0x498e62-_0x50d44b*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1f1f4f,_0x40d146,_0x3d6d06,_0x138b7d){
var _0x1fd322=_0x3d6d06/this['tilesize']/ ig['system']['scale']+0x1,_0x1d6695=_0x138b7d/this['tilesize']/ ig['system']['scale']+0x1,_0xfa1045=_0x1f1f4f*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x5cf5bc=_0x40d146*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1f1f4f=Math['floor'](_0x1f1f4f*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x40d146=Math['floor'](_0x40d146*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x146068=ig['$new']('canvas');
_0x146068['width']=_0x3d6d06;
_0x146068['height']=_0x138b7d;
_0x146068['retinaResolutionEnabled']=!0x1;
_0x138b7d=_0x146068['getContext']('2d');
ig['System']['scaleMode'](_0x146068,_0x138b7d);
_0x3d6d06=ig['system']['context'];
ig['system']['context']=_0x138b7d;
for(_0x138b7d=0x0;
_0x138b7d<_0x1fd322;
_0x138b7d++)for(var _0x449867=0x0;
_0x449867<_0x1d6695;
_0x449867++)if(_0x138b7d+_0x1f1f4f<this['width']&&_0x449867+_0x40d146<this['height']){
var _0x182681=this['data'][_0x449867+_0x40d146][_0x138b7d+_0x1f1f4f];
_0x182681&&this['tiles']['drawTile'](_0x138b7d*this['tilesize']-_0xfa1045,_0x449867*this['tilesize']-_0x5cf5bc,_0x182681-0x1,this['tilesize']);

}ig['system']['context']=_0x3d6d06;
return _0x146068;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2c825b=ig['system']['getDrawPos'](this['scroll']['x']),_0x4e6216=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x377db6=this['width']*this['tilesize']*ig['system']['scale'],_0x2c825b=(_0x2c825b%_0x377db6+_0x377db6)%_0x377db6,_0x377db6=this['height']*this['tilesize']*ig['system']['scale'],_0x4e6216=(_0x4e6216%_0x377db6+_0x377db6)%_0x377db6;
var _0x377db6=Math['max'](Math['floor'](_0x2c825b/this['chunkSize']),0x0),_0x27b1c3=Math['max'](Math['floor'](_0x4e6216/this['chunkSize']),0x0),_0x416fef=Math['ceil']((_0x2c825b+ig['system']['realWidth'])/this['chunkSize']),_0x4f153a=Math['ceil']((_0x4e6216+ig['system']['realHeight'])/this['chunkSize']),_0xf43f24=this['preRenderedChunks'][0x0]['length'],_0x509d4a=this['preRenderedChunks']['length'];
this['repeat']||(_0x416fef=Math['min'](_0x416fef,_0xf43f24),_0x4f153a=Math['min'](_0x4f153a,_0x509d4a));
for(var _0x47fbc8=0x0;
_0x27b1c3<_0x4f153a;
_0x27b1c3++){
for(var _0x589d09=0x0,_0x5723a1=_0x377db6;
_0x5723a1<_0x416fef;
_0x5723a1++){
var _0xfaa29=this['preRenderedChunks'][_0x27b1c3%_0x509d4a][_0x5723a1%_0xf43f24],_0x35e82e=-_0x2c825b+_0x5723a1*this['chunkSize']-_0x589d09,_0x2082b5=-_0x4e6216+_0x27b1c3*this['chunkSize']-_0x47fbc8;
ig['system']['context']['drawImage'](_0xfaa29,_0x35e82e,_0x2082b5);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x35e82e,_0x2082b5,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0xfaa29['width']<this['chunkSize']&&_0x35e82e+_0xfaa29['width']<ig['system']['realWidth']&&(_0x589d09+=this['chunkSize']-_0xfaa29['width'],_0x416fef++);

}this['repeat']&&_0xfaa29['height']<this['chunkSize']&&_0x2082b5+_0xfaa29['height']<ig['system']['realHeight']&&(_0x47fbc8+=this['chunkSize']-_0xfaa29['height'],_0x4f153a++);

}
},'drawTiled':function(){
for(var _0x334f4=0x0,_0x1f7438=null,_0x2731f9=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2edb02=(this['scroll']['y']/this['tilesize'])['toInt'](),_0xc2c841=this['scroll']['x']%this['tilesize'],_0xe6e743=this['scroll']['y']%this['tilesize'],_0x1ce93b=-_0xc2c841-this['tilesize'],_0xc2c841=ig['system']['width']+this['tilesize']-_0xc2c841,_0x68d242=ig['system']['height']+this['tilesize']-_0xe6e743,_0x1953ad=-0x1,_0xe6e743=-_0xe6e743-this['tilesize'];
_0xe6e743<_0x68d242;
_0x1953ad++,_0xe6e743+=this['tilesize']){
var _0x325f02=_0x1953ad+_0x2edb02;
if(_0x325f02>=this['height']||0x0>_0x325f02){
if(!this['repeat'])continue;
_0x325f02=(_0x325f02%this['height']+this['height'])%this['height'];

}for(var _0x326c76=-0x1,_0x514818=_0x1ce93b;
_0x514818<_0xc2c841;
_0x326c76++,_0x514818+=this['tilesize']){
_0x334f4=_0x326c76+_0x2731f9;
if(_0x334f4>=this['width']||0x0>_0x334f4){
if(!this['repeat'])continue;
_0x334f4=(_0x334f4%this['width']+this['width'])%this['width'];

}if(_0x334f4=this['data'][_0x325f02][_0x334f4])(_0x1f7438=this['anims'][_0x334f4-0x1])?_0x1f7438['draw'](_0x514818,_0xe6e743):this['tiles']['drawTile'](_0x514818,_0xe6e743,_0x334f4-0x1,this['tilesize']);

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

},'loadLevel':function(_0x178264){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x290735=0x0;
_0x290735<_0x178264['entities']['length'];
_0x290735++){
var _0x7edaf3=_0x178264['entities'][_0x290735];
this['spawnEntity'](_0x7edaf3['type'],_0x7edaf3['x'],_0x7edaf3['y'],_0x7edaf3['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x290735=0x0;
_0x290735<_0x178264['layer']['length'];
_0x290735++)if(_0x7edaf3=_0x178264['layer'][_0x290735],'collision'==_0x7edaf3['name'])this['collisionMap']=new ig['CollisionMap'](_0x7edaf3['tilesize'],_0x7edaf3['data']);
else{
var _0x4d954f=new ig['BackgroundMap'](_0x7edaf3['tilesize'],_0x7edaf3['data'],_0x7edaf3['tilesetName']);
_0x4d954f['anims']=this['backgroundAnims'][_0x7edaf3['tilesetName']]||{

};
_0x4d954f['repeat']=_0x7edaf3['repeat'];
_0x4d954f['distance']=_0x7edaf3['distance'];
_0x4d954f['foreground']=!!_0x7edaf3['foreground'];
_0x4d954f['preRender']=!!_0x7edaf3['preRender'];
_0x4d954f['name']=_0x7edaf3['name'];
this['backgroundMaps']['push'](_0x4d954f);

}for(_0x290735=0x0;
_0x290735<this['entities']['length'];
_0x290735++)this['entities'][_0x290735]['ready']();

},'loadLevelDeferred':function(_0x2cec9b){
this['_levelToLoad']=_0x2cec9b;

},'getMapByName':function(_0x3c1948){
if('collision'==_0x3c1948)return this['collisionMap'];
for(var _0x4a57c6=0x0;
_0x4a57c6<this['backgroundMaps']['length'];
_0x4a57c6++)if(this['backgroundMaps'][_0x4a57c6]['name']==_0x3c1948)return this['backgroundMaps'][_0x4a57c6];
return null;

},'getEntityByName':function(_0x4861c1){
return this['namedEntities'][_0x4861c1];

},'getEntitiesByType':function(_0x23b72f){
_0x23b72f='string'===typeof _0x23b72f?ig['global'][_0x23b72f]:_0x23b72f;
for(var _0x3cd186=[],_0x93c7e=0x0;
_0x93c7e<this['entities']['length'];
_0x93c7e++){
var _0x38ee09=this['entities'][_0x93c7e];
_0x38ee09 instanceof _0x23b72f&&!_0x38ee09['_killed']&&_0x3cd186['push'](_0x38ee09);

}return _0x3cd186;

},'spawnEntity':function(_0x454eee,_0x5ddee2,_0x46c655,_0x5dfa50){
var _0x1789e8='string'===typeof _0x454eee?ig['global'][_0x454eee]:_0x454eee;
if(!_0x1789e8)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x454eee;
_0x454eee=new _0x1789e8(_0x5ddee2,_0x46c655,_0x5dfa50||{

});
this['entities']['push'](_0x454eee);
_0x454eee['name']&&(this['namedEntities'][_0x454eee['name']]=_0x454eee);
return _0x454eee;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x6f4759){
_0x6f4759['name']&&delete this['namedEntities'][_0x6f4759['name']];
_0x6f4759['_killed']=!0x0;
_0x6f4759['type']=ig['Entity']['TYPE']['NONE'];
_0x6f4759['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x6f4759['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x6f4759);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x144acb=0x0;
_0x144acb<this['_deferredKill']['length'];
_0x144acb++)this['_deferredKill'][_0x144acb]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x144acb]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x54a3aa in this['backgroundAnims']){
var _0x144acb=this['backgroundAnims'][_0x54a3aa],_0x4a18d0;
for(_0x4a18d0 in _0x144acb)_0x144acb[_0x4a18d0]['update']();

}
},'updateEntities':function(){
for(var _0x10b0ba=0x0;
_0x10b0ba<this['entities']['length'];
_0x10b0ba++){
var _0xab8685=this['entities'][_0x10b0ba];
_0xab8685['_killed']||_0xab8685['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x27cb85;
for(_0x27cb85=0x0;
_0x27cb85<this['backgroundMaps']['length'];
_0x27cb85++){
var _0x1ba0b8=this['backgroundMaps'][_0x27cb85];
if(_0x1ba0b8['foreground'])break;
_0x1ba0b8['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x1ba0b8['draw']();

}this['drawEntities']();
for(_0x27cb85;
_0x27cb85<this['backgroundMaps']['length'];
_0x27cb85++)_0x1ba0b8=this['backgroundMaps'][_0x27cb85],_0x1ba0b8['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x1ba0b8['draw']();

},'drawEntities':function(){
for(var _0x45da29=0x0;
_0x45da29<this['entities']['length'];
_0x45da29++)this['entities'][_0x45da29]['draw']();

},'checkEntities':function(){
for(var _0x57a680={

},_0x317432=0x0;
_0x317432<this['entities']['length'];
_0x317432++){
var _0x3cd6b3=this['entities'][_0x317432];
if(!(_0x3cd6b3['type']==ig['Entity']['TYPE']['NONE']&&_0x3cd6b3['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3cd6b3['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x4d50bc={

},_0x1cc5c2=Math['floor'](_0x3cd6b3['pos']['y']/this['cellSize']),_0x32e8b9=Math['floor']((_0x3cd6b3['pos']['x']+_0x3cd6b3['size']['x'])/this['cellSize'])+0x1,_0xd3d49f=Math['floor']((_0x3cd6b3['pos']['y']+_0x3cd6b3['size']['y'])/this['cellSize'])+0x1,_0x320513=Math['floor'](_0x3cd6b3['pos']['x']/this['cellSize']);
_0x320513<_0x32e8b9;
_0x320513++)for(var _0x23cbaf=_0x1cc5c2;
_0x23cbaf<_0xd3d49f;
_0x23cbaf++)if(_0x57a680[_0x320513])if(_0x57a680[_0x320513][_0x23cbaf]){
for(var _0x3b3bb3=_0x57a680[_0x320513][_0x23cbaf],_0x1f6b39=0x0;
_0x1f6b39<_0x3b3bb3['length'];
_0x1f6b39++)_0x3cd6b3['touches'](_0x3b3bb3[_0x1f6b39])&&!_0x4d50bc[_0x3b3bb3[_0x1f6b39]['id']]&&(_0x4d50bc[_0x3b3bb3[_0x1f6b39]['id']]=!0x0,ig['Entity']['checkPair'](_0x3cd6b3,_0x3b3bb3[_0x1f6b39]));
_0x3b3bb3['push'](_0x3cd6b3);

}else _0x57a680[_0x320513][_0x23cbaf]=[_0x3cd6b3];
else _0x57a680[_0x320513]={

},_0x57a680[_0x320513][_0x23cbaf]=[_0x3cd6b3];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x883712,_0x23bd62){
return _0x883712['zIndex']-_0x23bd62['zIndex'];

},'POS_X':function(_0x4aa20b,_0x489eff){
return _0x4aa20b['pos']['x']+_0x4aa20b['size']['x']-(_0x489eff['pos']['x']+_0x489eff['size']['x']);

},'POS_Y':function(_0x249e1d,_0x10d55c){
return _0x249e1d['pos']['y']+_0x249e1d['size']['y']-(_0x10d55c['pos']['y']+_0x10d55c['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x1e260c,_0x44e1c7){
_0x44e1c7['imageSmoothingEnabled']=_0x44e1c7['msImageSmoothingEnabled']=_0x44e1c7['mozImageSmoothingEnabled']=_0x44e1c7['oImageSmoothingEnabled']=!0x1;
_0x1e260c['style']['imageRendering']='-moz-crisp-edges';
_0x1e260c['style']['imageRendering']='-o-crisp-edges';
_0x1e260c['style']['imageRendering']='-webkit-optimize-contrast';
_0x1e260c['style']['imageRendering']='crisp-edges';
_0x1e260c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x44d973,_0xb830b5){
_0xb830b5['imageSmoothingEnabled']=_0xb830b5['msImageSmoothingEnabled']=_0xb830b5['mozImageSmoothingEnabled']=_0xb830b5['oImageSmoothingEnabled']=!0x0;
_0x44d973['style']['imageRendering']='';
_0x44d973['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x2580c7=!0x1;
try{
_0x2580c7=window['self']!==window['top'],!0x1===_0x2580c7&&(_0x2580c7=0x0<window['frames']['length']);

}catch(_0x270b1f){
_0x2580c7=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x5d595f){
var _0x2620ff=_0x5d595f['target']['tagName'];
if(!('INPUT'==_0x2620ff||'TEXTAREA'==_0x2620ff))if(_0x2620ff='keydown'==_0x5d595f['type']?_0x5d595f['keyCode']:0x2==_0x5d595f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x2580c7&&0x0>_0x2620ff&&window['focus'](),('touchstart'==_0x5d595f['type']||'mousedown'==_0x5d595f['type'])&&this['mousemove'](_0x5d595f),_0x2620ff=this['bindings'][_0x2620ff])this['actions'][_0x2620ff]=!0x0,this['locks'][_0x2620ff]||(this['presses'][_0x2620ff]=!0x0,this['locks'][_0x2620ff]=!0x0),_0x5d595f['stopPropagation'](),_0x5d595f['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x4c5914){
var _0x87988a=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x4151eb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4151eb=ig['system']['canvas']['getBoundingClientRect']());
_0x4c5914=_0x4c5914['touches']?_0x4c5914['touches'][0x0]:_0x4c5914;
this['mouse']['x']=(_0x4c5914['clientX']-_0x4151eb['left'])/_0x87988a;
this['mouse']['y']=(_0x4c5914['clientY']-_0x4151eb['top'])/_0x87988a;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.impact')['defines'](function(){
ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x379e79=0x1,_0x8af526={

};
window['ig']['setAnimation']=function(_0xe1b05e){
var _0x110321=_0x379e79++;
_0x8af526[_0x110321]=!0x0;
var _0x5018b2=ig['system']['fps']||0x3c;
performance['now']();
var _0x523d2f=function(_0xfd3e5e){
if(_0x8af526[_0x110321]){
window['requestAnimationFrame'](_0x523d2f);
for(_0xe1b05e();
performance['now']()-_0xfd3e5e<0x3e8/_0x5018b2;
);

}
};
window['requestAnimationFrame'](_0x523d2f);
return _0x110321;

};
window['ig']['clearAnimation']=function(_0xd96a86){
delete _0x8af526[_0xd96a86];

};

}
});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'noir-pro-medium','source':'media/fonts/noir-pro-medium'
},{
'name':'noir-pro-bold','source':'media/fonts/noir-pro-bold'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x7e5b13=document['createElement']('style');
_0x7e5b13['type']='text/css';
for(var _0x54b5f2='',_0x2208da=0x0;
_0x2208da<this['fonts']['length'];
_0x2208da++)var _0x476339=this['fonts'][_0x2208da],_0x54b5f2=_0x54b5f2+('@font-face\x20{
font-family:\x20\x27'+_0x476339['name']+'\x27;
src:\x20url(\x27'+_0x476339['source']+'.eot\x27);
src:\x20url(\x27'+_0x476339['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x476339['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x476339['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x476339['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x476339['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x7e5b13['appendChild'](document['createTextNode'](_0x54b5f2));
document['head']['appendChild'](_0x7e5b13);

}
},'isValid':function(){
for(var _0x5d4a41=0x0;
_0x5d4a41<this['fonts']['length'];
_0x5d4a41++)if(!this['_isValidName'](this['fonts'][_0x5d4a41]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x4be981){
return-0x1==_0x4be981['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4df619,_0x402831){
this['onload']=_0x4df619;
this['onerror']=_0x402831;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x927723=[],_0x21e3cd=0x0;
_0x21e3cd<this['fontInfo']['fonts']['length'];
_0x21e3cd++){
var _0x4251c7=new FontFaceObserver(this['fontInfo']['fonts'][_0x21e3cd]['name']);
_0x927723['push'](_0x4251c7['load']());

}Promise['all'](_0x927723)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x3dd2a0,_0x3dc730,_0x2c57df,_0x10ddf7){
if(this['JQUERYAVAILABLE'])_0x3dd2a0['on'](_0x3dc730,_0x2c57df);
else _0x3dd2a0['addEventListener'](_0x3dc730,_0x2c57df,_0x10ddf7);

},'create':function(_0x174aca){
return this['JQUERYAVAILABLE']?$('<'+_0x174aca+'>'):ig['$new'](_0x174aca);

},'getElementByClass':function(_0x3b2eb1){
return this['JQUERYAVAILABLE']?$('.'+_0x3b2eb1):document['getElementsByClassName'](_0x3b2eb1);

},'getElementById':function(_0x21dc73){
return this['JQUERYAVAILABLE']?0x0<$(_0x21dc73)['length']?$(_0x21dc73):null:ig['$'](_0x21dc73);

},'appendChild':function(_0x1a1d9f,_0x3e02e7){
this['JQUERYAVAILABLE']?_0x1a1d9f['append'](_0x3e02e7):_0x1a1d9f['appendChild'](_0x3e02e7);

},'appendToBody':function(_0x242ff4){
this['JQUERYAVAILABLE']?$('body')['append'](_0x242ff4):document['body']['appendChild'](_0x242ff4);

},'resize':function(_0xc2e7de,_0xc956f4,_0x145eb9){
if(this['JQUERYAVAILABLE'])_0xc2e7de['width'](_0xc956f4['toFixed'](0x2)),_0xc2e7de['height'](_0x145eb9['toFixed'](0x2));
else{
var _0x288abc=_0xc2e7de['style']['visibility'];
_0xc956f4='width:'+_0xc956f4['toFixed'](0x2)+'px;
\x20height:'+_0x145eb9['toFixed'](0x2)+'px;
';
this['attr'](_0xc2e7de,'style',_0xc956f4);
_0xc2e7de['style']['visibility']=_0x288abc;

}
},'resizeOffsetLeft':function(_0x3c7ed9,_0x3da39c,_0x4d99c0,_0x5d95e3){
if(this['JQUERYAVAILABLE'])_0x3c7ed9['width'](_0x3da39c['toFixed'](0x2)),_0x3c7ed9['height'](_0x4d99c0['toFixed'](0x2)),_0x3c7ed9['css']('left',_0x5d95e3);
else{
var _0x64838=_0x3c7ed9['style']['visibility'];
_0x3da39c='width:'+_0x3da39c['toFixed'](0x2)+'px;
\x20height:'+_0x4d99c0['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5d95e3['toFixed'](0x2)+'px;
';
this['attr'](_0x3c7ed9,'style',_0x3da39c);
_0x3c7ed9['style']['visibility']=_0x64838;

}
},'resizeOffset':function(_0x4c8908,_0x4df498,_0x11fdb6,_0x37bbda,_0x4d60d8){
if(this['JQUERYAVAILABLE'])_0x4c8908['width'](_0x4df498['toFixed'](0x2)),_0x4c8908['height'](_0x11fdb6['toFixed'](0x2)),_0x4c8908['css']('left',_0x37bbda),_0x4c8908['css']('top',_0x4d60d8);
else{
var _0x5b5357=_0x4c8908['style']['visibility'];
_0x4df498='width:'+_0x4df498['toFixed'](0x2)+'px;
\x20height:'+_0x11fdb6['toFixed'](0x2)+'px;
\x20left:\x20'+_0x37bbda['toFixed'](0x2)+'px;
\x20top:\x20'+_0x4d60d8['toFixed'](0x2)+'px;
';
this['attr'](_0x4c8908,'style',_0x4df498);
_0x4c8908['style']['visibility']=_0x5b5357;

}
},'css':function(_0x2e2619,_0x3dbcf6){
if(this['JQUERYAVAILABLE'])_0x2e2619['css'](_0x3dbcf6);
else{
var _0x21362c='',_0x2057a9;
for(_0x2057a9 in _0x3dbcf6)_0x21362c+=_0x2057a9+':'+_0x3dbcf6[_0x2057a9]+';
';
this['attr'](_0x2e2619,'style',_0x21362c);

}
},'getOffsets':function(_0x23294f){
return this['JQUERYAVAILABLE']?(_0x23294f=_0x23294f['offset'](),{
'left':_0x23294f['left'],'top':_0x23294f['top']
}):{
'left':_0x23294f['offsetLeft'],'top':_0x23294f['offsetTop']
};

},'attr':function(_0x32c5db,_0x3a5dd3,_0x3f40d7){
if('undefined'===typeof _0x3f40d7)return this['JQUERYAVAILABLE']?_0x32c5db['attr'](_0x3a5dd3):_0x32c5db['getAttribute'](_0x3a5dd3);
this['JQUERYAVAILABLE']?_0x32c5db['attr'](_0x3a5dd3,_0x3f40d7):_0x32c5db['setAttribute'](_0x3a5dd3,_0x3f40d7);

},'show':function(_0x33e98e){
_0x33e98e&&'undefined'!==typeof _0x33e98e&&(this['JQUERYAVAILABLE']?(_0x33e98e['show'](),_0x33e98e['css']('visibility','visible')):_0x33e98e&&(_0x33e98e['style']?_0x33e98e['style']['visibility']='visible':_0x33e98e[0x0]&&(_0x33e98e[0x0]['style']['visibility']='visible')));

},'hide':function(_0x517953){
_0x517953&&'undefined'!==typeof _0x517953&&(this['JQUERYAVAILABLE']?(_0x517953['hide'](),_0x517953['css']('visibility','hidden')):_0x517953&&(_0x517953['style']?_0x517953['style']['visibility']='hidden':_0x517953[0x0]&&(_0x517953[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x181573){
for(var _0x533b30=window['location']['search']['substring'](0x1)['split']('&'),_0x1cf8e6=0x0;
_0x1cf8e6<_0x533b30['length'];
_0x1cf8e6++){
var _0x145a35=_0x533b30[_0x1cf8e6]['split']('=');
if(decodeURIComponent(_0x145a35[0x0])==_0x181573)return decodeURIComponent(_0x145a35[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x14ce49=this['getQueryVariable']('device');
if(_0x14ce49)switch(_0x14ce49){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xe64f80=this['getQueryVariable']('force-rotate');
if(_0xe64f80)switch(_0xe64f80){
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
Vector2=function(_0x5ef25e,_0x130f9e){
this['x']=_0x5ef25e||0x0;
this['y']=_0x130f9e||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x5c5b19){
typeof _0x5c5b19===this['valType']&&(this['y']=_0x5c5b19);
return this['y'];

},'col':function(_0x36bd27){
typeof _0x36bd27===this['valType']&&(this['x']=_0x36bd27);
return this['x'];

},'add':function(_0x108b17){
_0x108b17 instanceof Vector2?(this['x']+=_0x108b17['x'],this['y']+=_0x108b17['y']):(this['x']+=_0x108b17,this['y']+=_0x108b17);
return this;

},'sub':function(_0x90bbf4){
_0x90bbf4 instanceof Vector2?(this['x']-=_0x90bbf4['x'],this['y']-=_0x90bbf4['y']):(this['x']-=_0x90bbf4,this['y']-=_0x90bbf4);
return this;

},'mul':function(_0x44f7e5){
_0x44f7e5 instanceof Vector2?(this['x']*=_0x44f7e5['x'],this['y']*=_0x44f7e5['y']):(this['x']*=_0x44f7e5,this['y']*=_0x44f7e5);
return this;

},'div':function(_0x2c8796){
_0x2c8796 instanceof Vector2?(0x0!=_0x2c8796['x']&&(this['x']/=_0x2c8796['x']),0x0!=_0x2c8796['y']&&(this['y']/=_0x2c8796['y'])):0x0!=_0x2c8796&&(this['x']/=_0x2c8796,this['y']/=_0x2c8796);
return this;

},'equals':function(_0x74ea2e){
return this['x']==_0x74ea2e['x']&&this['y']==_0x74ea2e['y'];

},'dot':function(_0x412f78){
return this['x']*_0x412f78['x']+this['y']*_0x412f78['y'];

},'cross':function(_0x24f05f){
return this['x']*_0x24f05f['y']-this['y']*_0x24f05f['x'];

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

},'angleTo':function(_0x172faf){
return Math['acos'](this['dot'](_0x172faf)/(this['length']()*_0x172faf['length']()));

},'toArray':function(_0x3b44e3){
return[this['x'],this['y']]['slice'](0x0,_0x3b44e3||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x39f0dc,_0xcbd0bc){
this['x']=_0x39f0dc;
this['y']=_0xcbd0bc;
return this;

},'unit':function(){
var _0x16e571=this['length']();
if(0x0<_0x16e571)return new Vector2(this['x']/_0x16e571,this['y']/_0x16e571);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x199708=this['x'];
this['x']=-this['y'];
this['y']=_0x199708;
return this;

},'turnLeft':function(){
var _0x27d8b0=this['x'];
this['x']=this['y'];
this['y']=-_0x27d8b0;
return this;

},'rotate':function(_0x3d977b){
var _0x55400c=this['clone']();
this['x']=_0x55400c['x']*Math['cos'](_0x3d977b)-_0x55400c['y']*Math['sin'](_0x3d977b);
this['y']=_0x55400c['x']*Math['sin'](_0x3d977b)+_0x55400c['y']*Math['cos'](_0x3d977b);
return this;

}
};
Vector2['negative']=function(_0x50687e){
return new Vector2(-_0x50687e['x'],-_0x50687e['y']);

};
Vector2['add']=function(_0x4b2a73,_0x2d7226){
return _0x2d7226 instanceof Vector2?new Vector2(_0x4b2a73['x']+_0x2d7226['x'],_0x4b2a73['y']+_0x2d7226['y']):new Vector2(_0x4b2a73['x']+v,_0x4b2a73['y']+v);

};
Vector2['subtract']=function(_0x170bec,_0xe9e973){
return _0xe9e973 instanceof Vector2?new Vector2(_0x170bec['x']-_0xe9e973['x'],_0x170bec['y']-_0xe9e973['y']):new Vector2(_0x170bec['x']-v,_0x170bec['y']-v);

};
Vector2['multiply']=function(_0x3627e1,_0x1cc557){
return _0x1cc557 instanceof Vector2?new Vector2(_0x3627e1['x']*_0x1cc557['x'],_0x3627e1['y']*_0x1cc557['y']):new Vector2(_0x3627e1['x']*v,_0x3627e1['y']*v);

};
Vector2['divide']=function(_0x5c6070,_0x50fbde){
return _0x50fbde instanceof Vector2?new Vector2(_0x5c6070['x']/_0x50fbde['x'],_0x5c6070['y']/_0x50fbde['y']):new Vector2(_0x5c6070['x']/v,_0x5c6070['y']/v);

};
Vector2['equals']=function(_0x4568d8,_0x383f91){
return _0x4568d8['x']==_0x383f91['x']&&_0x4568d8['y']==_0x383f91['y'];

};
Vector2['dot']=function(_0x528387,_0x3c3fe1){
return _0x528387['x']*_0x3c3fe1['x']+_0x528387['y']*_0x3c3fe1['y'];

};
Vector2['cross']=function(_0x161c28,_0x54dfef){
return _0x161c28['x']*_0x54dfef['y']-_0x161c28['y']*_0x54dfef['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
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
},'init':function(_0x2493d0){
this['domHandler']=_0x2493d0;
if('undefined'===typeof _0x2493d0)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x259cf7=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x259cf7['x'],this['mobile']['actualSize']['y']/_0x259cf7['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x77a3c9=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x77a3c9=_0x77a3c9['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x259cf7['x']*_0x77a3c9;
this['mobile']['actualSize']['y']=_0x259cf7['y']*_0x77a3c9;
this['scaleRatioMultiplier']['x']=_0x77a3c9;
this['scaleRatioMultiplier']['y']=_0x77a3c9;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x259cf7=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x259cf7['x'],this['desktop']['actualSize']['y']/_0x259cf7['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x77a3c9=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x77a3c9=_0x77a3c9['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x259cf7['x']*_0x77a3c9,this['desktop']['actualSize']['y']=_0x259cf7['y']*_0x77a3c9,this['scaleRatioMultiplier']['x']=_0x77a3c9,this['scaleRatioMultiplier']['y']=_0x77a3c9);

},'resizeLayers':function(){
for(var _0x3c1402=0x0;
_0x3c1402<this['coreDivsToResize']['length'];
_0x3c1402++){
var _0x4af42b=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x3c1402]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x3fa1c7=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x14587d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x3fa1c7&&(_0x3fa1c7=0x0);
0x0>_0x14587d&&(_0x14587d=0x0);
ig['domHandler']['resizeOffset'](_0x4af42b,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x3fa1c7,_0x14587d);
var _0x325b8e=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x4af42b,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x325b8e=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x3fa1c7=Math['min'](_0x325b8e['x'],_0x325b8e['y']),_0x325b8e=this['mobile']['actualResolution']['y']*_0x3fa1c7,_0x2badd9=this['mobile']['actualResolution']['x']*_0x3fa1c7,_0x3fa1c7=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x325b8e/0x2),_0x14587d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2badd9/0x2);
0x0>_0x3fa1c7&&(_0x3fa1c7=0x0);
0x0>_0x14587d&&(_0x14587d=0x0);
ig['domHandler']['resizeOffset'](_0x4af42b,Math['floor'](_0x325b8e),Math['floor'](_0x2badd9),_0x3fa1c7,_0x14587d);

}
}else ig['domHandler']['resize'](_0x4af42b,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x4af42b,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x3fa1c7=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x14587d=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x3fa1c7&&(_0x3fa1c7=0x0),0x0>_0x14587d&&(_0x14587d=0x0),ig['domHandler']['resizeOffset'](_0x4af42b,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x3fa1c7,_0x14587d));

}for(var _0x1fa669 in this['adsToResize'])_0x3c1402=ig['domHandler']['getElementById']('#'+_0x1fa669),_0x4af42b=ig['domHandler']['getElementById']('#'+_0x1fa669+'-Box'),_0x325b8e=(window['innerWidth']-this['adsToResize'][_0x1fa669]['box-width'])/0x2+'px',_0x3fa1c7=(window['innerHeight']-this['adsToResize'][_0x1fa669]['box-height'])/0x2+'px',_0x3c1402&&ig['domHandler']['css'](_0x3c1402,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4af42b&&ig['domHandler']['css'](_0x4af42b,{
'left':_0x325b8e,'top':_0x3fa1c7
});
_0x3c1402=ig['domHandler']['getElementById']('#canvas');
_0x4af42b=ig['domHandler']['getOffsets'](_0x3c1402);
_0x3c1402=_0x4af42b['left'];
_0x4af42b=_0x4af42b['top'];
_0x325b8e=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1fa669 in this['dynamicClickableEntityDivs']){
_0x3fa1c7=ig['domHandler']['getElementById']('#'+_0x1fa669);
if(ig['ua']['mobile']){
var _0x2badd9=this['dynamicClickableEntityDivs'][_0x1fa669]['entity_pos_x'],_0x571ae0=this['dynamicClickableEntityDivs'][_0x1fa669]['entity_pos_y'],_0x23f394=this['dynamicClickableEntityDivs'][_0x1fa669]['width'],_0x14587d=this['dynamicClickableEntityDivs'][_0x1fa669]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2badd9=Math['floor'](_0x3c1402+_0x2badd9*this['scaleRatioMultiplier']['x'])+'px',_0x571ae0=Math['floor'](_0x4af42b+_0x571ae0*this['scaleRatioMultiplier']['y'])+'px',_0x23f394=Math['floor'](_0x23f394*this['scaleRatioMultiplier']['x'])+'px',_0x14587d=Math['floor'](_0x14587d*this['scaleRatioMultiplier']['y'])+'px'):(_0x2badd9=Math['floor'](_0x2badd9*this['sizeRatio']['x'])+'px',_0x571ae0=Math['floor'](_0x571ae0*this['sizeRatio']['y'])+'px',_0x23f394=Math['floor'](_0x23f394*this['sizeRatio']['x'])+'px',_0x14587d=Math['floor'](_0x14587d*this['sizeRatio']['y'])+'px');

}else _0x2badd9=this['dynamicClickableEntityDivs'][_0x1fa669]['entity_pos_x'],_0x571ae0=this['dynamicClickableEntityDivs'][_0x1fa669]['entity_pos_y'],_0x23f394=this['dynamicClickableEntityDivs'][_0x1fa669]['width'],_0x14587d=this['dynamicClickableEntityDivs'][_0x1fa669]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2badd9=Math['floor'](_0x2badd9*this['sizeRatio']['x'])+'px',_0x571ae0=Math['floor'](_0x571ae0*this['sizeRatio']['y'])+'px',_0x23f394=Math['floor'](_0x23f394*this['sizeRatio']['x'])+'px',_0x14587d=Math['floor'](_0x14587d*this['sizeRatio']['y'])+'px'):(_0x2badd9=Math['floor'](_0x3c1402+_0x2badd9*this['scaleRatioMultiplier']['x'])+'px',_0x571ae0=Math['floor'](_0x4af42b+_0x571ae0*this['scaleRatioMultiplier']['y'])+'px',_0x23f394=Math['floor'](_0x23f394*this['scaleRatioMultiplier']['x'])+'px',_0x14587d=Math['floor'](_0x14587d*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x3fa1c7,{
'float':'left','position':'absolute','left':_0x2badd9,'top':_0x571ae0,'width':_0x23f394,'height':_0x14587d,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x1fa669]['font-size']&&ig['domHandler']['css'](_0x3fa1c7,{
'font-size':this['dynamicClickableEntityDivs'][_0x1fa669]['font-size']*_0x325b8e+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x2485c0=!0x1,_0x2485c0=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x56fafd=this['domHandler']['getElementById']('#orientate'),_0x38fed9=this['domHandler']['getElementById']('#game');
_0x2485c0?(this['domHandler']['show'](_0x56fafd),this['domHandler']['hide'](_0x38fed9),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x38fed9),this['domHandler']['hide'](_0x56fafd),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x4e7f63 in this['adsToResize']){
var _0xb3dde8=ig['domHandler']['getElementById']('#'+_0x4e7f63),_0x3d6d91=ig['domHandler']['getElementById']('#'+_0x4e7f63+'-Box'),_0x5cba16=(window['innerWidth']-this['adsToResize'][_0x4e7f63]['box-width'])/0x2+'px',_0x338380=(window['innerHeight']-this['adsToResize'][_0x4e7f63]['box-height'])/0x2+'px';
_0xb3dde8&&ig['domHandler']['css'](_0xb3dde8,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x3d6d91&&ig['domHandler']['css'](_0x3d6d91,{
'left':_0x5cba16,'top':_0x338380
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x3e0d36){
_0x3e0d36['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x406eeb){
_0x406eeb['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x4b372d){
_0x4b372d['preventDefault']();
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
document['ontouchmove']=function(_0x5bb3a1){
window['scrollTo'](0x0,0x1);
_0x5bb3a1['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x251525=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x20e0a6='ontouchstart'in document['documentElement'];
if(_0x251525&&_0x20e0a6){
var _0x59d524=_0x251525=!0x1,_0x1e2ddf=0x0,_0x1faf8a=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x251525=!0x0);

}catch(_0x5e695c){

}try{
if(_0x251525)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x4329a9){

}_0x251525=document['head']||document['body'];
_0x20e0a6=document['createElement']('style');
_0x20e0a6['type']='text/css';
_0x20e0a6['styleSheet']?_0x20e0a6['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x20e0a6['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x251525['appendChild'](_0x20e0a6);
try{
addEventListener('test',null,{
get 'passive'(){
_0x59d524=!0x0;

}
});

}catch(_0x397b95){

}document['addEventListener']('touchstart',function(_0x325984){
0x1===_0x325984['touches']['length']&&(_0x1e2ddf=_0x325984['touches'][0x0]['clientY'],_0x1faf8a=0x0===window['pageYOffset']);

},!!_0x59d524&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x3634c7){
var _0x59c0ef;
if(_0x59c0ef=_0x1faf8a){
_0x1faf8a=!0x1;
_0x59c0ef=_0x3634c7['touches'][0x0]['clientY'];
var _0x539145=_0x59c0ef-_0x1e2ddf;
_0x59c0ef=(_0x1e2ddf=_0x59c0ef,0x0<_0x539145);

}if(_0x59c0ef)return _0x3634c7['preventDefault']();

},!!_0x59d524&&{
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
},'run':function(_0x3f72e3,_0xaa803d){
if(this['apiAvailable'][_0x3f72e3])this['apiAvailable'][_0x3f72e3](_0xaa803d);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4bef58){
this['debug']&&console['log']('play\x20sound\x20',_0x4bef58);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x48e418){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x48e418?this['stayMuteFlag']=!0x0:_0x48e418&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x48aabc){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x48aabc?this['stayMuteFlag']=!0x1:_0x48aabc&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1cde77,_0x3e216b){
this['parent'](_0x1cde77,_0x3e216b);
for(var _0x1355b1 in _0x1cde77)this['soundList'][_0x1355b1]=_0x1355b1,ig['music']['add'](_0x1cde77[_0x1355b1]['path']+'.*',_0x1355b1);
_0x3e216b&&_0x3e216b['loop']&&(ig['music']['loop']=_0x3e216b['loop']);

},'play':function(_0x2cdf06){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x2cdf06?ig['music']['play'](_0x2cdf06):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x3e1a23){
console['log']('impactmusic:',_0x3e1a23);
ig['music']['volume']=0x0>_0x3e1a23?0x0:isNaN(_0x3e1a23)?0x1:0x1<_0x3e1a23?0x1:_0x3e1a23;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x5ed890){
this['parent'](_0x5ed890);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x5cc3c3){
this['parent'](_0x5cc3c3);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x43fb33,_0x58be25){
this['parent'](_0x43fb33,_0x58be25);
for(var _0x32b313 in _0x43fb33){
var _0x26b7ca=new ig['Sound'](_0x43fb33[_0x32b313]['path']+'.*');
this['soundList'][_0x32b313]=_0x26b7ca;

}
},'play':function(_0x1941cf){
this['stayMuteFlag']||('object'===typeof _0x1941cf?(console['log'](_0x1941cf+'\x20exists'),_0x1941cf['play']()):'string'===typeof _0x1941cf&&this['soundList'][_0x1941cf]['play']());

},'stop':function(_0xf2bda7){
this['parent'](_0xf2bda7);
_0xf2bda7['stop']();

},'volume':function(_0x1b836d){
ig['soundManager']['volume']=0x0>_0x1b836d?0x0:isNaN(_0x1b836d)?0x1:0x1<_0x1b836d?0x1:_0x1b836d;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x231884){
this['parent'](_0x231884);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x1fd1fd){
this['parent'](_0x1fd1fd);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x228296,_0x253a32){
this['parent'](_0x228296,_0x253a32);
for(var _0x459edd in _0x228296){
var _0x370334=_0x228296[_0x459edd]['path'],_0x370334=new Howl({
'src':[_0x370334+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x370334+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x459edd]=_0x370334;

}
},'play':function(_0x486910){
Howler['ctx']&&'running'!==Howler['ctx']['state']||this['stayMuteFlag']||('object'===typeof _0x486910?_0x486910['play']():'string'===typeof _0x486910&&this['soundList'][_0x486910]['play']());

},'stop':function(_0x54f91e){
this['parent'](_0x54f91e);
'object'===typeof _0x54f91e?_0x54f91e['stop']():'string'===typeof _0x54f91e&&this['soundList'][_0x54f91e]['stop']();

},'volume':function(_0x44822e){
for(var _0x1723e8 in this['soundList']){
if(0x0>_0x44822e){
this['soundList'][_0x1723e8]['volume'](0x0);
break;

}isNaN(_0x44822e)?this['soundList'][_0x1723e8]['volume'](0x1):0x1<_0x44822e?this['soundList'][_0x1723e8]['volume'](0x1):this['soundList'][_0x1723e8]['volume'](_0x44822e);

}
},'getVolume':function(){
for(var _0x5664cd in this['soundList'])return this['soundList'][_0x5664cd]['volume']();

},'mute':function(_0x98c010){
this['parent'](_0x98c010);
Howler['mute'](!0x0);

},'unmute':function(_0x3679c4){
this['parent'](_0x3679c4);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4a4774,_0x50bf15){
this['parent'](_0x4a4774,_0x50bf15);
for(var _0x52e827 in _0x4a4774){
var _0x26ec4a=_0x4a4774[_0x52e827]['path'],_0x26ec4a=new Howl({
'src':[_0x26ec4a+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x26ec4a+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x52e827]=_0x26ec4a;

}
},'play':function(_0x667c20){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x667c20)this['bgmPlaying']=!0x0,_0x667c20['play']();
else if('string'===typeof _0x667c20)this['bgmPlaying']=!0x0,this['soundList'][_0x667c20]['play']();
else for(var _0x1f3cdb in this['soundList']){
this['soundList'][_0x1f3cdb]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0xf04130){
this['parent'](_0xf04130);
if(this['bgmPlaying']){
for(var _0x11c43c in this['soundList'])this['soundList'][_0x11c43c]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0xa1c5e3){
console['log']('howler',_0xa1c5e3);
for(var _0x2c744d in this['soundList']){
if(0x0>_0xa1c5e3){
this['soundList'][_0x2c744d]['volume'](0x0);
break;

}isNaN(_0xa1c5e3)?this['soundList'][_0x2c744d]['volume'](0x1):0x1<_0xa1c5e3?this['soundList'][_0x2c744d]['volume'](0x1):this['soundList'][_0x2c744d]['volume'](_0xa1c5e3);

}
},'getVolume':function(){
for(var _0x2be450 in this['soundList'])return this['soundList'][_0x2be450]['volume']();

},'mute':function(_0x8a953b){
this['parent'](_0x8a953b);
Howler['mute'](!0x0);

},'unmute':function(_0x4bcad0){
this['parent'](_0x4bcad0);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2b69fd,_0x209df6){
this['parent'](_0x2b69fd,_0x209df6);
for(var _0x1d4821 in _0x2b69fd){
this['soundList'][_0x1d4821]=_0x1d4821;
var _0x304d9f=_0x2b69fd[_0x1d4821]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x304d9f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x304d9f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2b69fd[_0x1d4821]['startMp3'],'end':_0x2b69fd[_0x1d4821]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1a0493){
console['log']('jukebox:',_0x1a0493);
0x0>=_0x1a0493?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1a0493)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1a0493?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1a0493);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x1033c9){
this['parent'](_0x1033c9);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x3623f0){
this['parent'](_0x3623f0);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x5a6bae){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4c6565){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x3de594){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5a6bae));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x5a6bae,this['initWebAudio'](_0x5a6bae));

},'initWebAudio':function(_0x393065){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x230e81='start',_0x3293d7='stop',_0x3d4911=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3d4911['start']&&(_0x230e81='noteOn');
this['webaudio']['compatibility']['start']=_0x230e81;
'function'!==typeof _0x3d4911['stop']&&(_0x3293d7='noteOff');
this['webaudio']['compatibility']['stop']=_0x3293d7;
for(var _0x1c0245 in _0x393065){
this['soundList'][_0x1c0245]=_0x1c0245;
var _0x3293d7=_0x393065[_0x1c0245]['path'],_0x230e81=_0x3293d7+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x1b4ce6=_0x3293d7+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x1b4ce6=_0x230e81):(_0x3293d7=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3293d7['indexOf']('safari')&&-0x1>=_0x3293d7['indexOf']('chrome')&&(_0x1b4ce6=_0x230e81),_0x3293d7['indexOf']('win64')&&(_0x1b4ce6=_0x230e81));
var _0x2a426d=new XMLHttpRequest();
_0x2a426d['open']('GET',_0x1b4ce6,!0x0);
_0x2a426d['responseType']='arraybuffer';
_0x2a426d['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x2a426d['response'],function(_0x324bd4){
this['webaudio']['buffer']=_0x324bd4;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x1b4ce6+'\x22.');

});

}['bind'](this);
_0x2a426d['send']();
if(0x4==_0x2a426d['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x226562){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x393065));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x3bdfcb=function(){
var _0x56dd51=webaudio['context'],_0x378126=_0x56dd51['createBuffer'](0x1,0x1,0x5622),_0x4fdf68=_0x56dd51['createBufferSource']();
_0x4fdf68['buffer']=_0x378126;
_0x4fdf68['connect'](_0x56dd51['destination']);
'undefined'===typeof _0x4fdf68['start']?_0x4fdf68['noteOn'](0x0):_0x4fdf68['start'](0x0);
setTimeout(function(){
(_0x4fdf68['playbackState']===_0x4fdf68['PLAYING_STATE']||_0x4fdf68['playbackState']===_0x4fdf68['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x3bdfcb,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x3bdfcb,!0x1);

}
},'initHTML5Audio':function(_0x55a169){
if(this['useHTML5Audio']&&this['audio']){
var _0x135ad1=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x135ad1['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x135ad1['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x135ad1['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x135ad1['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x135ad1['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x135ad1['canPlayType']('audio/x-m4a;
')||_0x135ad1['canPlayType']('audio/m4a;
')||_0x135ad1['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x135ad1['canPlayType']('audio/x-mp4;
')||_0x135ad1['canPlayType']('audio/mp4;
')||_0x135ad1['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x135ad1['canPlayType']('audio/webm;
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
for(var _0x3d285f in _0x55a169){
this['soundList'][_0x3d285f]=_0x3d285f;
var _0x3f8f19=_0x55a169[_0x3d285f]['path'],_0x135ad1=_0x3f8f19+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3f8f19=_0x3f8f19+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2c1cfd=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x2c1cfd=_0x135ad1:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x2c1cfd=_0x3f8f19);
if(_0x2c1cfd){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2c1cfd=_0x3f8f19):(_0x55a169=navigator['userAgent']['toLowerCase'](),-0x1!=_0x55a169['indexOf']('safari')&&-0x1>=_0x55a169['indexOf']('chrome')&&(_0x2c1cfd=_0x3f8f19));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x2c1cfd;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x2c1cfd;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x54c1cb=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x54c1cb,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x54c1cb,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x544cc8,_0x2e3401){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x2e3401&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x30de45='start',_0x2d591f='stop',_0x5ef434=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5ef434['start']&&(_0x30de45='noteOn');
this['webaudio']['compatibility']['start']=_0x30de45;
'function'!==typeof _0x5ef434['stop']&&(_0x2d591f='noteOff');
this['webaudio']['compatibility']['stop']=_0x2d591f;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x199b6b){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x544cc8||isNaN(_0x544cc8))_0x544cc8=0x0,this['pausedTime']&&(_0x544cc8=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x544cc8,this['webaudio']['buffer']['duration']-_0x544cc8),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x544cc8));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x544cc8);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x1b2df2=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x544cc8)&&(_0x544cc8=0x0,this['pausedTime']&&(_0x544cc8=this['pausedTime'])),_0x30de45=this['_duration']-_0x544cc8,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x117b91=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x117b91;

}this['play']();

}['bind'](this),0x3e8*_0x30de45+this['playDelay']),0x4===_0x1b2df2['readyState']||!_0x1b2df2['readyState']&&navigator['isCocoonJS'])_0x1b2df2['readyState']=0x4,_0x1b2df2['currentTime']=_0x544cc8,_0x1b2df2['muted']=this['muteFlag']||_0x1b2df2['muted'],_0x1b2df2['volume']=this['_volume'],setTimeout(function(){
_0x1b2df2['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x1f755e=function(){
typeof('function'==this['play'])&&(this['play'](),_0x1b2df2['removeEventListener']('canplaythrough',_0x1f755e,!0x1));

}['bind'](this);
_0x1b2df2['addEventListener']('canplaythrough',_0x1f755e,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x3aebc4=this['audio'];
0x4==_0x3aebc4['readyState']&&(this['pausedTime']=_0x3aebc4['currentTime'],_0x3aebc4['currentTime']=0x0,_0x3aebc4['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x599371){
if(isNaN(_0x599371)||null==_0x599371)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x599371,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x56bceb){
this['parent'](_0x56bceb);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x19d391){
this['parent'](_0x19d391);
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
'path':'media/audio/play/clickbtn'
},'clickfail':{
'path':'media/audio/play/clickfail'
},'coin':{
'path':'media/audio/play/coin'
},'powerup':{
'path':'media/audio/play/perfecthit'
},'shoot1':{
'path':'media/audio/play/shoot-1'
},'shoot2':{
'path':'media/audio/play/shoot-2'
},'shoot3':{
'path':'media/audio/play/shoot-3'
},'step':{
'path':'media/audio/play/step'
},'hit':{
'path':'media/audio/play/hit'
},'missile':{
'path':'media/audio/play/missile'
},'ugh':{
'path':'media/audio/play/ugh'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':67.764,'startMp3':0x0,'endMp3':67.764
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler');
ig['ua']['mobile']?(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})));
this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']);

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
ig['soundHandler']['bgmPlayer']['webaudio']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['state']&&'running'!==ig['soundHandler']['bgmPlayer']['webaudio']['context']['state']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x209f95){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x209f95);

},'muteBGM':function(_0x2d99aa){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x2d99aa);

},'unmuteSFX':function(_0x4afa39){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x4afa39);

},'unmuteBGM':function(_0x44ecec){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x44ecec);

},'muteAll':function(_0x5c2a4a){
this['muteSFX'](_0x5c2a4a);
this['muteBGM'](_0x5c2a4a);

},'unmuteAll':function(_0xde238d){
this['unlockWebAudio']();
this['unmuteSFX'](_0xde238d);
this['unmuteBGM'](_0xde238d);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x382f6b;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x4db4ff=this['bgmPlayer']['jukeboxPlayer'];
if(_0x4db4ff){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x382f6b=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0xa320c7=0.1;
ig['ua']['mobile']&&(_0xa320c7=0.115,ig['ua']['android']&&(_0xa320c7=0.45,_0x382f6b&&(_0xa320c7=0.3)));
_0x4db4ff['settings']['spritemap']['music']&&(_0x382f6b=_0x4db4ff['settings']['spritemap']['music']['end']-_0xa320c7,_0x4db4ff['getCurrentTime']()>=_0x382f6b&&(_0x382f6b=_0x4db4ff['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x4db4ff['play'](_0x382f6b,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xa320c7)):_0x4db4ff['setCurrentTime'](_0x382f6b)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x382f6b=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0xa320c7=0.1,ig['ua']['mobile']&&(_0xa320c7=0.115,ig['ua']['android']&&(_0xa320c7=0.45,_0x382f6b&&(_0xa320c7=0.3))),_0x4db4ff=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x4db4ff=0.05),ig['music']['currentTrack']&&(_0x382f6b=ig['music']['currentTrack']['duration']-_0xa320c7,ig['music']['currentTrack']['currentTime']>=_0x382f6b&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x4db4ff,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xa320c7)):ig['music']['currentTrack']['currentTime']=_0x4db4ff)));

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
var _0x3bae5d=null;
this['browserPrefixes']['forEach'](function(_0xd6f887){
if(this['getHiddenPropertyName'](_0xd6f887)in document)return _0x3bae5d=_0xd6f887;

}['bind'](this));
return _0x3bae5d;

},'getHiddenPropertyName':function(_0x58c3f3){
return _0x58c3f3?_0x58c3f3+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x5cb579){
return(_0x5cb579?_0x5cb579:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x28f444){
return _0x28f444?_0x28f444+'VisibilityState':'visibilityState';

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

},'focus':function(_0x4b1003){
window['focus']&&_0x4b1003&&window['focus']();

},'handleDelayedEvent':function(_0x531bc6){
if(!this['hasView']()||'pause'===_0x531bc6['type']||'pageHide'===_0x531bc6['type']||'blur'===_0x531bc6['type']||'focusout'===_0x531bc6['type']){
if('blur'===_0x531bc6['type']||'focusout'===_0x531bc6['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x531bc6);

}if('focus'===_0x531bc6['type']||'focusin'===_0x531bc6['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x531bc6);

},'startDelayedEventHandler':function(_0x3aa237){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x59f70d){
this['handleDelayedEvent'](_0x59f70d);

}['bind'](this,_0x3aa237),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3aa237):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x25a9a5){
this['handleDelayedEvent'](_0x25a9a5);

}['bind'](this,_0x3aa237),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x3aa237):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x4b2338){
this['handleDelayedEvent'](_0x4b2338);

}['bind'](this,_0x3aa237),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x3aa237);

},'onChange':function(_0x55eb82){
this['startDelayedEventHandler'](_0x55eb82);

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

},'isSet':function(_0x34efab){
return null!==this['get'](_0x34efab);

},'initUnset':function(_0x274bba,_0x1657df){
null===this['get'](_0x274bba)&&this['set'](_0x274bba,_0x1657df);

},'get':function(_0xa1069d){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0xa1069d));

}catch(_0x1ba170){
return window['localStorage']['getItem'](_0xa1069d);

}
},'getInt':function(_0x308e27){
return~~this['get'](_0x308e27);

},'getFloat':function(_0x33840a){
return parseFloat(this['get'](_0x33840a));

},'getBool':function(_0x434fc){
return!!this['get'](_0x434fc);

},'key':function(_0x35b3d8){
return this['isCapable']()?window['localStorage']['key'](_0x35b3d8):null;

},'set':function(_0x57bee2,_0x1481e9){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x57bee2,JSON['stringify'](_0x1481e9));

}catch(_0x3cf777){
console['log'](_0x3cf777);

}
},'setHighest':function(_0x3fbff9,_0x5e05f3){
_0x5e05f3>this['getFloat'](_0x3fbff9)&&this['set'](_0x3fbff9,_0x5e05f3);

},'remove':function(_0x380503){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x380503);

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
for(var _0x2b1410 in this['bindings']){
this[_0x2b1410]=_0x2b1410;
for(var _0x3f77b9=0x0;
_0x3f77b9<this['bindings'][_0x2b1410]['length'];
_0x3f77b9++)ig['input']['bind'](this['bindings'][_0x2b1410][_0x3f77b9],_0x2b1410);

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
for(var _0x6963df in this['bindings']){
this[_0x6963df]=_0x6963df;
for(var _0x51d064=0x0;
_0x51d064<this['bindings'][_0x6963df]['length'];
_0x51d064++)ig['input']['bind'](this['bindings'][_0x6963df][_0x51d064],_0x6963df);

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
var _0x3f982c=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3f982c&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x3f982c;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x143913){
return'object'==typeof _0x143913?_0x143913['pressed']:0x1==_0x143913;

},'buttonDown':function(_0x3f16ea){
if(_0x3f16ea=this['bindings'][_0x3f16ea])this['states'][_0x3f16ea]=!0x0,this['downLocks'][_0x3f16ea]||(this['presses'][_0x3f16ea]=!0x0,this['downLocks'][_0x3f16ea]=!0x0);

},'buttonUp':function(_0x1e7eb1){
if((_0x1e7eb1=this['bindings'][_0x1e7eb1])&&this['downLocks'][_0x1e7eb1]&&!this['upLocks'][_0x1e7eb1])this['states'][_0x1e7eb1]=!0x1,this['releases'][_0x1e7eb1]=!0x0,this['upLocks'][_0x1e7eb1]=!0x0;

},'clearPressed':function(){
for(var _0x1ac5f1 in this['releases'])this['states'][_0x1ac5f1]=!0x1,this['downLocks'][_0x1ac5f1]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x47bcd1,_0x5e48c7){
this['bindings'][_0x47bcd1]=_0x5e48c7;

},'unbind':function(_0x40e2fa){
this['releases'][this['bindings'][_0x40e2fa]]=!0x0;
this['bindings'][_0x40e2fa]=null;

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

},'state':function(_0x552752){
return this['states'][_0x552752];

},'pressed':function(_0xa90050){
return this['presses'][_0xa90050];

},'released':function(_0x2712f2){
return this['releases'][_0x2712f2];

},'clamp':function(_0x1738d6,_0xa8e704,_0x22401a){
return _0x1738d6<_0xa8e704?_0xa8e704:_0x1738d6>_0x22401a?_0x22401a:_0x1738d6;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x3471a1 in this['bindings']){
for(var _0x1c68e4=!0x1,_0x1e1600=0x0;
_0x1e1600<this['list']['length'];
_0x1e1600++){
var _0x1625d7=this['list'][_0x1e1600];
if(_0x1625d7&&_0x1625d7['buttons']&&this['buttonPressed'](_0x1625d7['buttons'][_0x3471a1])){
_0x1c68e4=!0x0;
break;

}
}_0x1c68e4?this['buttonDown'](_0x3471a1):this['buttonUp'](_0x3471a1);

}for(_0x1e1600=0x0;
_0x1e1600<this['list']['length'];
_0x1e1600++)if((_0x1625d7=this['list'][_0x1e1600])&&_0x1625d7['axes']){
_0x3471a1=_0x1625d7['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x1c68e4=_0x1625d7['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x3e96de=_0x1625d7['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x1625d7=_0x1625d7['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3471a1)?0x0:_0x3471a1;
this['leftStick']['y']+=isNaN(_0x1c68e4)?0x0:_0x1c68e4;
this['rightStick']['x']+=isNaN(_0x3e96de)?0x0:_0x3e96de;
this['rightStick']['y']+=isNaN(_0x1625d7)?0x0:_0x1625d7;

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
for(var _0xd2359 in this['bindings'])for(var _0x2d9fa7=0x0;
_0x2d9fa7<this['bindings'][_0xd2359]['length'];
_0x2d9fa7++)ig['gamepadInput']['bind'](this['bindings'][_0xd2359][_0x2d9fa7],_0xd2359);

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
for(var _0x460994=[],_0x60b864=0x0;
_0x60b864<ig['multitouchInput']['touches']['length'];
_0x60b864++){
var _0x50a9da=ig['multitouchInput']['touches'][_0x60b864];
_0x460994['push']({
'x':_0x50a9da['x'],'y':_0x50a9da['y']
});

}return _0x460994;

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

},'touchmove':function(_0x3e5f53){
if(ig['ua']['touchDevice']){
var _0x5a68f5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x322111=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5a68f5=ig['system']['scale']*(_0x5a68f5/ ig['system']['realWidth']),_0x322111=ig['system']['scale']*(_0x322111/ ig['system']['realHeight']);
if(_0x3e5f53['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3e5f53['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x186235={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x186235=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x111f0b=0x0;
_0x111f0b<_0x3e5f53['touches']['length'];
_0x111f0b++){
var _0x176340=_0x3e5f53['touches'][_0x111f0b];
_0x176340&&this['touches']['push']({
'x':(_0x176340['clientX']-_0x186235['left'])/_0x5a68f5,'y':(_0x176340['clientY']-_0x186235['top'])/_0x322111
});

}
}else this['windowMove'](_0x3e5f53);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2ebf11){

}
},'touchdown':function(_0x7f7b98){
var _0x155ae=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x442bde=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x155ae=ig['system']['scale']*(_0x155ae/ ig['system']['realWidth']),_0x442bde=ig['system']['scale']*(_0x442bde/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x7f7b98);
else if(ig['ua']['touchDevice']&&_0x7f7b98['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x7f7b98['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x313d2d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x313d2d=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4ffdeb=0x0;
_0x4ffdeb<_0x7f7b98['touches']['length'];
_0x4ffdeb++){
var _0x55637a=_0x7f7b98['touches'][_0x4ffdeb];
_0x55637a&&this['touches']['push']({
'x':(_0x55637a['clientX']-_0x313d2d['left'])/_0x155ae,'y':(_0x55637a['clientY']-_0x313d2d['top'])/_0x442bde
});

}
}
},'touchup':function(_0x44d992){
var _0x5ecfbc=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x5ecfbc=ig['system']['scale']*(_0x5ecfbc/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x44d992);
else{
this['lastEventUp']=_0x44d992;
var _0x3459ba={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3459ba=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x44d992=(_0x44d992['changedTouches'][0x0]['clientX']-_0x3459ba['left'])/_0x5ecfbc;
for(_0x5ecfbc=0x0;
_0x5ecfbc<this['touches']['length'];
_0x5ecfbc++)this['touches'][_0x5ecfbc]['x']>=_0x44d992-0x28&&this['touches'][_0x5ecfbc]['x']<=_0x44d992+0x28&&this['touches']['splice'](_0x5ecfbc,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x10ea51){

}
},'windowKeyDown':function(_0x1b483d){
var _0x49fbd4=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x294f25=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x49fbd4=ig['system']['scale']*(_0x49fbd4/ ig['system']['realWidth']),_0x294f25=ig['system']['scale']*(_0x294f25/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0xbb799={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xbb799=ig['system']['canvas']['getBoundingClientRect']());
_0x1b483d=_0x1b483d['changedTouches']?_0x1b483d['changedTouches']:[_0x1b483d];
for(var _0xa68c8c=0x0;
_0xa68c8c<_0x1b483d['length'];
++_0xa68c8c){
for(var _0x1bbb0d=_0x1b483d[_0xa68c8c],_0x1c894a='undefined'!=typeof _0x1bbb0d['identifier']?_0x1bbb0d['identifier']:'undefined'!=typeof _0x1bbb0d['pointerId']?_0x1bbb0d['pointerId']:0x1,_0xc37938=(_0x1bbb0d['clientX']-_0xbb799['left'])/_0x49fbd4,_0x1bbb0d=(_0x1bbb0d['clientY']-_0xbb799['top'])/_0x294f25,_0x460877=0x0;
_0x460877<this['touches']['length'];
++_0x460877)this['touches'][_0x460877]['identifier']==_0x1c894a&&this['touches']['splice'](_0x460877,0x1);
this['touches']['push']({
'x':_0xc37938,'y':_0x1bbb0d,'identifier':_0x1c894a
});

}for(_0x49fbd4=0x0;
_0x49fbd4<this['touches']['length'];
_0x49fbd4++);

}
},'windowKeyUp':function(_0x2fc909){
_0x2fc909='undefined'!=typeof _0x2fc909['identifier']?_0x2fc909['identifier']:'undefined'!=typeof _0x2fc909['pointerId']?_0x2fc909['pointerId']:0x1;
for(var _0x6c1bde=0x0;
_0x6c1bde<this['touches']['length'];
++_0x6c1bde)this['touches'][_0x6c1bde]['identifier']==_0x2fc909&&this['touches']['splice'](_0x6c1bde,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4549eb){

}
},'windowMove':function(_0x2c7e48){
var _0x387a87=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x471244=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x387a87=ig['system']['scale']*(_0x387a87/ ig['system']['realWidth']),_0x471244=ig['system']['scale']*(_0x471244/ ig['system']['realHeight']),_0x4b6987={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4b6987=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x3aa8a8='undefined'!=typeof _0x2c7e48['identifier']?_0x2c7e48['identifier']:'undefined'!=typeof _0x2c7e48['pointerId']?_0x2c7e48['pointerId']:0x1,_0x2342e7=0x0;
_0x2342e7<this['touches']['length'];
++_0x2342e7)if(this['touches'][_0x2342e7]['identifier']==_0x3aa8a8){
var _0x177e0f=(_0x2c7e48['clientY']-_0x4b6987['top'])/_0x471244;
this['touches'][_0x2342e7]['x']=(_0x2c7e48['clientX']-_0x4b6987['left'])/_0x387a87;
this['touches'][_0x2342e7]['y']=_0x177e0f;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x11aceb){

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

},'initUnset':function(_0xd7d1c0,_0x17ce51){
null===this['get'](_0xd7d1c0)&&this['set'](_0xd7d1c0,_0x17ce51);

},'set':function(_0x1c65c8,_0xb47de1){
this['tempData'][_0x1c65c8]=JSON['stringify'](_0xb47de1);

},'setHighest':function(_0x50fd28,_0xed8219){
_0xed8219>this['getFloat'](_0x50fd28)&&this['set'](_0x50fd28,_0xed8219);

},'get':function(_0x420897){
return'undefined'==typeof this['tempData'][_0x420897]?null:JSON['parse'](this['tempData'][_0x420897]);

},'getInt':function(_0x1286ec){
return~~this['get'](_0x1286ec);

},'getFloat':function(_0x4ff420){
return parseFloat(this['get'](_0x4ff420));

},'getBool':function(_0x9db111){
return!!this['get'](_0x9db111);

},'isSet':function(_0x3e729b){
return null!==this['get'](_0x3e729b);

},'remove':function(_0x1b7ee0){
delete this['tempData'][_0x1b7ee0];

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
this['initMultitouch']();

},'unbindAll':function(){
ig['input']['unbindAll']();
ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),this['storage']=new ig['Storage']();

}catch(_0x352990){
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

},'press':function(_0x57273d){
return ig['input']['pressed'](_0x57273d)||this['gamepad']&&this['gamepad']['press'](_0x57273d)?!0x0:!0x1;

},'held':function(_0x45cbe1){
return ig['input']['state'](_0x45cbe1)||this['gamepad']&&this['gamepad']['state'](_0x45cbe1)?!0x0:!0x1;

},'release':function(_0x30da75){
return ig['input']['released'](_0x30da75)||this['gamepad']&&this['gamepad']['released'](_0x30da75)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x16feb7,_0x503cec,_0x2286b0,_0x224538,_0x4916d7){
return _0x16feb7['x']>_0x503cec+_0x224538||_0x16feb7['x']<_0x503cec||_0x16feb7['y']>_0x2286b0+_0x4916d7||_0x16feb7['y']<_0x2286b0?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x472278){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x5432ea){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x5432ea);

},'storageGet':function(_0x48d075){
return!this['localStorageSupport']?null:this['storage']['get'](_0x48d075);

},'storageSet':function(_0x59b08f,_0xf90e05){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x59b08f,_0xf90e05);

},'assert':function(_0x13afb9,_0x3507d3,_0x1867f2){
if(_0x3507d3!==_0x1867f2)throw'actualValue:'+_0x3507d3+'\x20not\x20equal\x20to\x20testValue:'+_0x1867f2+'\x20at\x20'+_0x13afb9;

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
var _0x16f29d=this['storage']['get'](this['storageName']);
if(null===_0x16f29d||'undefined'===typeof _0x16f29d)_0x16f29d=this['initData']();
for(var _0x58c959 in _0x16f29d)this['sessionData'][_0x58c959]=_0x16f29d[_0x58c959];
this['storage']['set'](this['storageName'],_0x16f29d);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x50ecd5=this['storage']['get'](this['storageName']),_0x5d1e4c;
for(_0x5d1e4c in _0x50ecd5)_0x50ecd5[_0x5d1e4c]=this['sessionData'][_0x5d1e4c];
this['storage']['set'](this['storageName'],_0x50ecd5);

};
ig['Game']['prototype']['load']=function(_0x4bfd1b){
return this['storage']['get'](this['storageName'])[_0x4bfd1b];

};
ig['Game']['prototype']['save']=function(_0x481a47,_0x7f19f9){
var _0x58fb19=this['storage']['get'](this['storageName']);
_0x58fb19[_0x481a47]=_0x7f19f9;
this['storage']['set'](this['storageName'],_0x58fb19);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/splash/preloader.jpg'),'splashMobile':new ig['Image']('media/graphics/splash/preloader.jpg'),'frameBar':new ig['Image']('media/graphics/game/ui/run-bar-frame.png'),'frameFill':new ig['Image']('media/graphics/game/ui/run-bar-fill.png'),'init':function(_0x5517b8,_0x105617){
this['parent'](_0x5517b8,_0x105617);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame);
this['draw']();

},'tapToStartDiv':function(_0x3ad3cd){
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
\x20font-family:\x20noir-pro-medium;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&console['log']('sizeHandler'));

}catch(_0x339696){
console['log'](_0x339696);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['desktopCoverDIV']['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x3ad3cd&&_0x3ad3cd();

}['bind'](this));

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x36411d=ig['system']['context'];
_0x36411d['save']();
_0x36411d['drawImage'](this['splashDesktop']['data'],0x0,0x0);
_0x36411d['drawImage'](this['frameBar']['data'],0.5*(ig['system']['width']-this['frameBar']['width']),ig['system']['height']-0x32-0x32,this['frameBar']['width'],this['frameBar']['height']);
0x0>=this['_drawStatus']?this['_drawStatus']:0x1<this['_drawStatus']&&(this['_drawStatus']=0x1);
var _0x14d584=this['_drawStatus']*this['frameFill']['width'],_0xf0c86b=this['frameFill']['height'];
!(0x0>=_0x14d584)&&!(0x0>=_0xf0c86b)&&(_0x36411d['drawImage'](this['frameFill']['data'],0x0,0x0,_0x14d584,_0xf0c86b,0.5*(ig['system']['width']-this['frameFill']['width'])+0x1,ig['system']['height']-0x32+0x4-0x32,_0x14d584,_0xf0c86b),_0x36411d['restore']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x4c8f6c){
for(var _0xac897d=0x0;
_0xac897d<this['length'];
++_0xac897d)if(this[_0xac897d]===_0x4c8f6c)return _0xac897d;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x9b6df=[],_0x259668=0x0;
_0x259668<this['tweens']['length'];
_0x259668++)this['tweens'][_0x259668]['update'](),this['tweens'][_0x259668]['complete']||_0x9b6df['push'](this['tweens'][_0x259668]);
this['tweens']=_0x9b6df;

}
};
ig['Entity']['prototype']['tween']=function(_0x14a35d,_0x5f1c8d,_0x5eb79b){
_0x14a35d=new ig['Tween'](this,_0x14a35d,_0x5f1c8d,_0x5eb79b);
this['tweens']['push'](_0x14a35d);
return _0x14a35d;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x5c808f=0x0;
_0x5c808f<this['tweens']['length'];
_0x5c808f++)this['tweens'][_0x5c808f]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0xacefc1=0x0;
_0xacefc1<this['tweens']['length'];
_0xacefc1++)this['tweens'][_0xacefc1]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x53a13a){
for(var _0x50795f=0x0;
_0x50795f<this['tweens']['length'];
_0x50795f++)this['tweens'][_0x50795f]['stop'](_0x53a13a);

};
ig['Tween']=function(_0x3edba5,_0x362e56,_0x38886b,_0x2a80c4){
var _0xdcd9c4={

},_0x17b0af={

},_0x45ed1a={

},_0x3e487b=0x0,_0x371a3f=!0x1,_0x17c5fe=!0x1,_0x1e6c33=!0x1;
this['duration']=_0x38886b;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x2a80c4);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x4fd272){
_0x1e6c33=_0x4fd272;

};
this['initEnd']=function(_0x4ff582,_0x545a93,_0x3e4bd0){
if('object'!==typeof _0x545a93[_0x4ff582])_0x3e4bd0[_0x4ff582]=_0x545a93[_0x4ff582];
else for(subprop in _0x545a93[_0x4ff582])_0x3e4bd0[_0x4ff582]||(_0x3e4bd0[_0x4ff582]={

}),this['initEnd'](subprop,_0x545a93[_0x4ff582],_0x3e4bd0[_0x4ff582]);

};
this['initStart']=function(_0x361b82,_0x11662c,_0x270885,_0x340509){
if('object'!==typeof _0x270885[_0x361b82])'undefined'!==typeof _0x11662c[_0x361b82]&&(_0x340509[_0x361b82]=_0x270885[_0x361b82]);
else for(subprop in _0x270885[_0x361b82])_0x340509[_0x361b82]||(_0x340509[_0x361b82]={

}),'undefined'!==typeof _0x11662c[_0x361b82]&&this['initStart'](subprop,_0x11662c[_0x361b82],_0x270885[_0x361b82],_0x340509[_0x361b82]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x3e487b=0x0;
-0x1==_0x3edba5['tweens']['indexOf'](this)&&_0x3edba5['tweens']['push'](this);
_0x17c5fe=!0x0;
_0x371a3f=new ig['Timer']();
for(var _0x51bc15 in _0x362e56)this['initEnd'](_0x51bc15,_0x362e56,_0x17b0af);
for(_0x51bc15 in _0x17b0af)this['initStart'](_0x51bc15,_0x17b0af,_0x3edba5,_0xdcd9c4),this['initDelta'](_0x51bc15,_0x45ed1a,_0x3edba5,_0x17b0af);

};
this['initDelta']=function(_0x259f52,_0x36e779,_0x3092e6,_0x398a2d){
if('object'!==typeof _0x398a2d[_0x259f52])_0x36e779[_0x259f52]=_0x398a2d[_0x259f52]-_0x3092e6[_0x259f52];
else for(subprop in _0x398a2d[_0x259f52])_0x36e779[_0x259f52]||(_0x36e779[_0x259f52]={

}),this['initDelta'](subprop,_0x36e779[_0x259f52],_0x3092e6[_0x259f52],_0x398a2d[_0x259f52]);

};
this['propUpdate']=function(_0x2bdaa4,_0x105d41,_0x4b65bd,_0x43be7a,_0x19503f){
if('object'!==typeof _0x4b65bd[_0x2bdaa4])_0x105d41[_0x2bdaa4]='undefined'!=typeof _0x4b65bd[_0x2bdaa4]?_0x4b65bd[_0x2bdaa4]+_0x43be7a[_0x2bdaa4]*_0x19503f:_0x105d41[_0x2bdaa4];
else for(subprop in _0x4b65bd[_0x2bdaa4])this['propUpdate'](subprop,_0x105d41[_0x2bdaa4],_0x4b65bd[_0x2bdaa4],_0x43be7a[_0x2bdaa4],_0x19503f);

};
this['propSet']=function(_0x5a9fbb,_0xa8178c,_0x1de479){
if('object'!==typeof _0xa8178c[_0x5a9fbb])_0x1de479[_0x5a9fbb]=_0xa8178c[_0x5a9fbb];
else for(subprop in _0xa8178c[_0x5a9fbb])_0x1de479[_0x5a9fbb]||(_0x1de479[_0x5a9fbb]={

}),this['propSet'](subprop,_0xa8178c[_0x5a9fbb],_0x1de479[_0x5a9fbb]);

};
this['update']=function(){
if(!_0x17c5fe)return!0x1;
if(this['delay']){
if(_0x371a3f['delta']()<this['delay'])return;
this['delay']=0x0;
_0x371a3f['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x568990=(_0x371a3f['delta']()+_0x3e487b)/this['duration'],_0x568990=0x1<_0x568990?0x1:_0x568990,_0x5aa8cd=this['easing'](_0x568990);
for(property in _0x45ed1a)this['propUpdate'](property,_0x3edba5,_0xdcd9c4,_0x45ed1a,_0x5aa8cd);
if(0x1<=_0x568990){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x1e6c33&&_0x1e6c33['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0xdcd9c4)this['propSet'](property,_0xdcd9c4,_0x3edba5);
_0x3e487b=0x0;
_0x371a3f['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x568990={

};
_0x5aa8cd={

};
ig['merge'](_0x568990,_0x17b0af);
ig['merge'](_0x5aa8cd,_0xdcd9c4);
ig['merge'](_0xdcd9c4,_0x568990);
ig['merge'](_0x17b0af,_0x5aa8cd);
for(property in _0x17b0af)this['initDelta'](property,_0x45ed1a,_0x3edba5,_0x17b0af);
_0x3e487b=0x0;
_0x371a3f['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x371a3f&&_0x371a3f['delta']&&(_0x3e487b+=_0x371a3f['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x371a3f&&_0x371a3f['reset']&&_0x371a3f['reset']();

};
this['stop']=function(_0x1fc8c5){
_0x1fc8c5&&(this['loop']=this['complete']=this['paused']=!0x1,_0x3e487b+=_0x38886b,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x991b65){
return _0x991b65;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x1e3530){
return _0x1e3530*_0x1e3530;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x1d2558){
return-_0x1d2558*(_0x1d2558-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x409db6){
return 0x1>(_0x409db6*=0x2)?0.5*_0x409db6*_0x409db6:-0.5*(--_0x409db6*(_0x409db6-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0xa04a29){
return _0xa04a29*_0xa04a29*_0xa04a29;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x2a3ea0){
return--_0x2a3ea0*_0x2a3ea0*_0x2a3ea0+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x59ba05){
return 0x1>(_0x59ba05*=0x2)?0.5*_0x59ba05*_0x59ba05*_0x59ba05:0.5*((_0x59ba05-=0x2)*_0x59ba05*_0x59ba05+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x57859e){
return _0x57859e*_0x57859e*_0x57859e*_0x57859e;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x37fefa){
return-(--_0x37fefa*_0x37fefa*_0x37fefa*_0x37fefa-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x38d950){
return 0x1>(_0x38d950*=0x2)?0.5*_0x38d950*_0x38d950*_0x38d950*_0x38d950:-0.5*((_0x38d950-=0x2)*_0x38d950*_0x38d950*_0x38d950-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1974ad){
return _0x1974ad*_0x1974ad*_0x1974ad*_0x1974ad*_0x1974ad;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0xcfdc13){
return(_0xcfdc13-=0x1)*_0xcfdc13*_0xcfdc13*_0xcfdc13*_0xcfdc13+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x394340){
return 0x1>(_0x394340*=0x2)?0.5*_0x394340*_0x394340*_0x394340*_0x394340*_0x394340:0.5*((_0x394340-=0x2)*_0x394340*_0x394340*_0x394340*_0x394340+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x548955){
return-Math['cos'](_0x548955*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x3806eb){
return Math['sin'](_0x3806eb*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x540df7){
return-0.5*(Math['cos'](Math['PI']*_0x540df7)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x1b7d74){
return 0x0==_0x1b7d74?0x0:Math['pow'](0x2,0xa*(_0x1b7d74-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x18c4ad){
return 0x1==_0x18c4ad?0x1:-Math['pow'](0x2,-0xa*_0x18c4ad)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x2aee51){
return 0x0==_0x2aee51?0x0:0x1==_0x2aee51?0x1:0x1>(_0x2aee51*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2aee51-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2aee51-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0xa00d4e){
return-(Math['sqrt'](0x1-_0xa00d4e*_0xa00d4e)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1f285c){
return Math['sqrt'](0x1- --_0x1f285c*_0x1f285c);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x4a8f54){
return 0x1>(_0x4a8f54/=0.5)?-0.5*(Math['sqrt'](0x1-_0x4a8f54*_0x4a8f54)-0x1):0.5*(Math['sqrt'](0x1-(_0x4a8f54-=0x2)*_0x4a8f54)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x4688a1){
var _0x43ad90,_0x42a29f=0.1,_0x2c243c=0.4;
if(0x0==_0x4688a1)return 0x0;
if(0x1==_0x4688a1)return 0x1;
_0x2c243c||(_0x2c243c=0.3);
!_0x42a29f||0x1>_0x42a29f?(_0x42a29f=0x1,_0x43ad90=_0x2c243c/0x4):_0x43ad90=_0x2c243c/(0x2*Math['PI'])*Math['asin'](0x1/_0x42a29f);
return-(_0x42a29f*Math['pow'](0x2,0xa*(_0x4688a1-=0x1))*Math['sin'](0x2*(_0x4688a1-_0x43ad90)*Math['PI']/_0x2c243c));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x260572){
var _0x2e0cd7,_0x431387=0.1,_0x554526=0.4;
if(0x0==_0x260572)return 0x0;
if(0x1==_0x260572)return 0x1;
_0x554526||(_0x554526=0.3);
!_0x431387||0x1>_0x431387?(_0x431387=0x1,_0x2e0cd7=_0x554526/0x4):_0x2e0cd7=_0x554526/(0x2*Math['PI'])*Math['asin'](0x1/_0x431387);
return _0x431387*Math['pow'](0x2,-0xa*_0x260572)*Math['sin'](0x2*(_0x260572-_0x2e0cd7)*Math['PI']/_0x554526)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x1b5381){
var _0x5b1102,_0x24763c=0.1,_0x46db82=0.4;
if(0x0==_0x1b5381)return 0x0;
if(0x1==_0x1b5381)return 0x1;
_0x46db82||(_0x46db82=0.3);
!_0x24763c||0x1>_0x24763c?(_0x24763c=0x1,_0x5b1102=_0x46db82/0x4):_0x5b1102=_0x46db82/(0x2*Math['PI'])*Math['asin'](0x1/_0x24763c);
return 0x1>(_0x1b5381*=0x2)?-0.5*_0x24763c*Math['pow'](0x2,0xa*(_0x1b5381-=0x1))*Math['sin'](0x2*(_0x1b5381-_0x5b1102)*Math['PI']/_0x46db82):0.5*_0x24763c*Math['pow'](0x2,-0xa*(_0x1b5381-=0x1))*Math['sin'](0x2*(_0x1b5381-_0x5b1102)*Math['PI']/_0x46db82)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x540524){
return _0x540524*_0x540524*(2.70158*_0x540524-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x17bb66){
return(_0x17bb66-=0x1)*_0x17bb66*(2.70158*_0x17bb66+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x1d3119){
return 0x1>(_0x1d3119*=0x2)?0.5*_0x1d3119*_0x1d3119*(3.5949095*_0x1d3119-2.5949095):0.5*((_0x1d3119-=0x2)*_0x1d3119*(3.5949095*_0x1d3119+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2eb428){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2eb428);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x25ed88){
return(_0x25ed88/=0x1)<0x1/2.75?7.5625*_0x25ed88*_0x25ed88:_0x25ed88<0x2/2.75?7.5625*(_0x25ed88-=1.5/2.75)*_0x25ed88+0.75:_0x25ed88<2.5/2.75?7.5625*(_0x25ed88-=2.25/2.75)*_0x25ed88+0.9375:7.5625*(_0x25ed88-=2.625/2.75)*_0x25ed88+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x41640b){
return 0.5>_0x41640b?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x41640b):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x41640b-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x24054e,_0x4d431d){
var _0x4fcaf3=_0x24054e['length']-0x1,_0x123400=_0x4fcaf3*_0x4d431d,_0xba0f32=Math['floor'](_0x123400),_0x4dbbf4=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x4d431d?_0x4dbbf4(_0x24054e[0x0],_0x24054e[0x1],_0x123400):0x1<_0x4d431d?_0x4dbbf4(_0x24054e[_0x4fcaf3],_0x24054e[_0x4fcaf3-0x1],_0x4fcaf3-_0x123400):_0x4dbbf4(_0x24054e[_0xba0f32],_0x24054e[_0xba0f32+0x1>_0x4fcaf3?_0x4fcaf3:_0xba0f32+0x1],_0x123400-_0xba0f32);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x320f39){
this['standing']=!0x1;
_0x320f39['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x320f39['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x320f39['collision']['slope']){
var _0x5096fb=_0x320f39['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4261f4=this['vel']['x']*_0x5096fb['nx']+this['vel']['y']*_0x5096fb['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5096fb['nx']*_0x4261f4)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x5096fb['ny']*_0x4261f4)*this['bounciness'];

}else _0x4261f4=(this['vel']['x']*_0x5096fb['x']+this['vel']['y']*_0x5096fb['y'])/(_0x5096fb['x']*_0x5096fb['x']+_0x5096fb['y']*_0x5096fb['y']),this['vel']['x']=_0x5096fb['x']*_0x4261f4,this['vel']['y']=_0x5096fb['y']*_0x4261f4,_0x5096fb=Math['atan2'](_0x5096fb['x'],_0x5096fb['y']),_0x5096fb>this['slopeStanding']['min']&&_0x5096fb<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x320f39['pos']['x'];
this['pos']['y']=_0x320f39['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x5d93b6){
for(var _0x14858=0x0;
_0x14858<this['length'];
++_0x14858)if(this[_0x14858]===_0x5d93b6)return _0x14858;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x522528){
this['_tweens']['push'](_0x522528);

},'remove':function(_0x3d95f0){
_0x3d95f0=this['_tweens']['indexOf'](_0x3d95f0);
-0x1!==_0x3d95f0&&this['_tweens']['splice'](_0x3d95f0,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x2d5cb4=0x0,_0x45efb9=null;
_0x2d5cb4<this['_tweens']['length'];
)_0x45efb9=this['_tweens'][_0x2d5cb4],_0x45efb9['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x45efb9),_0x45efb9['pause']()),_0x2d5cb4++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x31f5e1=0x0;
_0x31f5e1<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x31f5e1]['resume'](),_0x31f5e1++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x44b251,_0x39d008){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x1e0d2d=0x0;
for(_0x44b251=void 0x0!==_0x44b251?_0x44b251:ig['game']['tweens']['now']();
_0x1e0d2d<this['_tweens']['length'];
)this['_tweens'][_0x1e0d2d]['update'](_0x44b251)||_0x39d008?_0x1e0d2d++:this['_tweens']['splice'](_0x1e0d2d,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x306f4d){
this['_object']=_0x306f4d;

},'to':function(_0x2c25a1,_0x97ba0b){
this['_valuesEnd']=_0x2c25a1;
void 0x0!==_0x97ba0b&&(this['_duration']=_0x97ba0b);
return this;

},'start':function(_0x41513c){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x41513c?_0x41513c:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x871015 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x871015]instanceof Array){
if(0x0===this['_valuesEnd'][_0x871015]['length'])continue;
this['_valuesEnd'][_0x871015]=[this['_object'][_0x871015]]['concat'](this['_valuesEnd'][_0x871015]);

}void 0x0!==this['_object'][_0x871015]&&(this['_valuesStart'][_0x871015]=this['_object'][_0x871015],!0x1===this['_valuesStart'][_0x871015]instanceof Array&&(this['_valuesStart'][_0x871015]*=0x1),this['_valuesStartRepeat'][_0x871015]=this['_valuesStart'][_0x871015]||0x0);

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
var _0x54337d=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x54337d;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0xdb4d7=0x0,_0x1127bf=this['_chainedTweens']['length'];
_0xdb4d7<_0x1127bf;
_0xdb4d7++)this['_chainedTweens'][_0xdb4d7]['stop']();

},'delay':function(_0xe441e2){
this['_delayTime']=_0xe441e2;
return this;

},'repeat':function(_0x38d101){
this['_repeat']=_0x38d101;
return this;

},'repeatDelay':function(_0x3e67f2){
this['_repeatDelayTime']=_0x3e67f2;
return this;

},'yoyo':function(_0x37f889){
this['_yoyo']=_0x37f889;
return this;

},'easing':function(_0x199e09){
this['_easingFunction']=_0x199e09;
return this;

},'interpolation':function(_0x33cb0d){
this['_interpolationFunction']=_0x33cb0d;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x2c269c){
this['_onStartCallback']=_0x2c269c;
return this;

},'onUpdate':function(_0x7554ae){
this['_onUpdateCallback']=_0x7554ae;
return this;

},'onComplete':function(_0x1b826a){
this['_onCompleteCallback']=_0x1b826a;
return this;

},'onStop':function(_0x4b28c3){
this['_onStopCallback']=_0x4b28c3;
return this;

},'onPause':function(_0x4810ce){
this['_onPauseCallback']=_0x4810ce;
return this;

},'onResume':function(_0x1b13da){
this['_onResumeCallback']=_0x1b13da;
return this;

},'update':function(_0x3c776c){
var _0x3b085a,_0x587d65,_0x28329f;
if(_0x3c776c<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x587d65=(_0x3c776c-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x587d65=0x1<_0x587d65?0x1:_0x587d65;
_0x28329f=this['_easingFunction'](_0x587d65);
for(_0x3b085a in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x3b085a]){
var _0xa954bd=this['_valuesStart'][_0x3b085a]||0x0,_0x57bacc=this['_valuesEnd'][_0x3b085a];
_0x57bacc instanceof Array?this['_object'][_0x3b085a]=this['_interpolationFunction'](_0x57bacc,_0x28329f):('string'===typeof _0x57bacc&&(_0x57bacc='+'===_0x57bacc['charAt'](0x0)||'-'===_0x57bacc['charAt'](0x0)?_0xa954bd+parseFloat(_0x57bacc):parseFloat(_0x57bacc)),'number'===typeof _0x57bacc&&(this['_object'][_0x3b085a]=_0xa954bd+(_0x57bacc-_0xa954bd)*_0x28329f));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x28329f);
if(0x1===_0x587d65)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x3b085a in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x3b085a]&&(this['_valuesStartRepeat'][_0x3b085a]=_valuesStartRepeat[_0x3b085a]+parseFloat(_valuesEnd[_0x3b085a])),this['_yoyo']&&(_0x587d65=this['_valuesStartRepeat'][_0x3b085a],this['_valuesStartRepeat'][_0x3b085a]=this['_valuesEnd'][_0x3b085a],this['_valuesEnd'][_0x3b085a]=_0x587d65),this['_valuesStart'][_0x3b085a]=this['_valuesStartRepeat'][_0x3b085a];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x3c776c+this['_repeatDelayTime']:_0x3c776c+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x3c776c=0x0;
for(_0x3b085a=this['_chainedTweens']['length'];
_0x3c776c<_0x3b085a;
_0x3c776c++)this['_chainedTweens'][_0x3c776c]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x1ba7e3=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x3916dc,_0x25d056){
var _0x17412f=_0x3916dc['length']-0x1,_0x324c82=_0x17412f*_0x25d056,_0x5b84a2=Math['floor'](_0x324c82),_0xf9534=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x25d056?_0xf9534(_0x3916dc[0x0],_0x3916dc[0x1],_0x324c82):0x1<_0x25d056?_0xf9534(_0x3916dc[_0x17412f],_0x3916dc[_0x17412f-0x1],_0x17412f-_0x324c82):_0xf9534(_0x3916dc[_0x5b84a2],_0x3916dc[_0x5b84a2+0x1>_0x17412f?_0x17412f:_0x5b84a2+0x1],_0x324c82-_0x5b84a2);

},'Bezier':function(_0x448540,_0x50fa28){
for(var _0x59b0b1=0x0,_0x43d615=_0x448540['length']-0x1,_0x213fc9=Math['pow'],_0xcbcbc2=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x2b0f4d=0x0;
_0x2b0f4d<=_0x43d615;
_0x2b0f4d++)_0x59b0b1+=_0x213fc9(0x1-_0x50fa28,_0x43d615-_0x2b0f4d)*_0x213fc9(_0x50fa28,_0x2b0f4d)*_0x448540[_0x2b0f4d]*_0xcbcbc2(_0x43d615,_0x2b0f4d);
return _0x59b0b1;

},'CatmullRom':function(_0x10ad56,_0x25db51){
var _0x4a928d=_0x10ad56['length']-0x1,_0x3d0129=_0x4a928d*_0x25db51,_0x5eecf4=Math['floor'](_0x3d0129),_0x5980b4=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x10ad56[0x0]===_0x10ad56[_0x4a928d]?(0x0>_0x25db51&&(_0x5eecf4=Math['floor'](_0x3d0129=_0x4a928d*(0x1+_0x25db51))),_0x5980b4(_0x10ad56[(_0x5eecf4-0x1+_0x4a928d)%_0x4a928d],_0x10ad56[_0x5eecf4],_0x10ad56[(_0x5eecf4+0x1)%_0x4a928d],_0x10ad56[(_0x5eecf4+0x2)%_0x4a928d],_0x3d0129-_0x5eecf4)):0x0>_0x25db51?_0x10ad56[0x0]-(_0x5980b4(_0x10ad56[0x0],_0x10ad56[0x0],_0x10ad56[0x1],_0x10ad56[0x1],-_0x3d0129)-_0x10ad56[0x0]):0x1<_0x25db51?_0x10ad56[_0x4a928d]-(_0x5980b4(_0x10ad56[_0x4a928d],_0x10ad56[_0x4a928d],_0x10ad56[_0x4a928d-0x1],_0x10ad56[_0x4a928d-0x1],_0x3d0129-_0x4a928d)-_0x10ad56[_0x4a928d]):_0x5980b4(_0x10ad56[_0x5eecf4?_0x5eecf4-0x1:0x0],_0x10ad56[_0x5eecf4],_0x10ad56[_0x4a928d<_0x5eecf4+0x1?_0x4a928d:_0x5eecf4+0x1],_0x10ad56[_0x4a928d<_0x5eecf4+0x2?_0x4a928d:_0x5eecf4+0x2],_0x3d0129-_0x5eecf4);

},'Utils':{
'Linear':function(_0x303246,_0x27a365,_0x4d11ce){
return(_0x27a365-_0x303246)*_0x4d11ce+_0x303246;

},'Bernstein':function(_0x9db557,_0x1936bb){
var _0x2b8cf1=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x2b8cf1(_0x9db557)/_0x2b8cf1(_0x1936bb)/_0x2b8cf1(_0x9db557-_0x1936bb);

},'Factorial':function(_0x405819){
var _0x5311db=0x1;
if(_0x1ba7e3[_0x405819])return _0x1ba7e3[_0x405819];
for(var _0x3f5872=_0x405819;
0x1<_0x3f5872;
_0x3f5872--)_0x5311db*=_0x3f5872;
return _0x1ba7e3[_0x405819]=_0x5311db;

},'CatmullRom':function(_0x156d39,_0x125deb,_0x29ed9a,_0x1190e1,_0x5831e7){
_0x156d39=0.5*(_0x29ed9a-_0x156d39);
_0x1190e1=0.5*(_0x1190e1-_0x125deb);
var _0x43f4c3=_0x5831e7*_0x5831e7;
return(0x2*_0x125deb-0x2*_0x29ed9a+_0x156d39+_0x1190e1)*_0x5831e7*_0x43f4c3+(-0x3*_0x125deb+0x3*_0x29ed9a-0x2*_0x156d39-_0x1190e1)*_0x43f4c3+_0x156d39*_0x5831e7+_0x125deb;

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

}var _0xacc68d=getQueryVariable('webview');
if(_0xacc68d)switch(_0xacc68d){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0xacc68d=getQueryVariable('debug'))switch(_0xacc68d){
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
'init':function(_0x344b14,_0x591353){
this['game']=_0x344b14;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x591353);

},'loadLevel':function(_0x19f533){
for(var _0x19a572 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0xb1cab0=ig['domHandler']['getElementById']('#'+_0x19a572);
ig['domHandler']['hide'](_0xb1cab0);

}this['currentLevel']=_0x19f533;
this['game']['loadLevel'](this['levels'][_0x19f533]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x65fde8){
this['currentLevel']=_0x65fde8;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x65fde8]);
return!0x0;

},'append':function(_0x678db3){
newLevels=[];
return'object'===typeof _0x678db3?(_0x678db3['constructor']===[]['constructor']?newLevels=_0x678db3:newLevels[0x0]=_0x678db3,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x56a3f5){
var _0x4f2a9c=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x56a3f5&&(_0x4f2a9c=i);
return 0x0<=_0x4f2a9c?this['loadLevel'](_0x4f2a9c):!0x1;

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

},'isSet':function(_0x10a9f8){
return null!==this['get'](_0x10a9f8);

},'initUnset':function(_0x4da40c,_0x228cc3){
null===this['get'](_0x4da40c)&&this['set'](_0x4da40c,_0x228cc3);

},'get':function(_0x353a40){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x353a40));

}catch(_0x4d3cc2){
return window['localStorage']['getItem'](_0x353a40);

}
},'getInt':function(_0x2cbfa4){
return~~this['get'](_0x2cbfa4);

},'getFloat':function(_0x2e9742){
return parseFloat(this['get'](_0x2e9742));

},'getBool':function(_0x348862){
return!!this['get'](_0x348862);

},'key':function(_0x30eadd){
return this['isCapable']()?window['localStorage']['key'](_0x30eadd):null;

},'set':function(_0x848e67,_0x28e3f3){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x848e67,JSON['stringify'](_0x28e3f3));

}catch(_0x5f0ff9){
console['log'](_0x5f0ff9);

}
},'setHighest':function(_0x46bbd8,_0x3dc8f6){
_0x3dc8f6>this['getFloat'](_0x46bbd8)&&this['set'](_0x46bbd8,_0x3dc8f6);

},'remove':function(_0x4ddc8b){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4ddc8b);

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

},'requestFullscreen':function(){
var _0x2eca98=document['documentElement'];
_0x2eca98['requestFullscreen']?_0x2eca98['requestFullscreen']():_0x2eca98['webkitRequestFullscreen']?_0x2eca98['webkitRequestFullscreen']():_0x2eca98['mozRequestFullScreen']?_0x2eca98['mozRequestFullScreen']():_0x2eca98['msRequestFullscreen']?_0x2eca98['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x39bf5d){
var _0x484fa4=ig['Fullscreen']['divs'],_0x295dba;
for(_0x295dba in _0x484fa4)_0x484fa4=ig['domHandler']['getElementById']('#'+_0x295dba),ig['domHandler']['hide'](_0x484fa4);
return this['parent'](_0x39bf5d);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x1c5a30=ig['Fullscreen']['divs'],_0x4ccc75;
for(_0x4ccc75 in _0x1c5a30){
var _0x16de66=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x58c81d=ig['domHandler']['getElementById']('#'+_0x4ccc75),_0x49bac7=_0x1c5a30[_0x4ccc75]['entity_pos_x'],_0x3be1a7=_0x1c5a30[_0x4ccc75]['entity_pos_y'],_0x18e7d0=_0x1c5a30[_0x4ccc75]['width'],_0x455893=_0x1c5a30[_0x4ccc75]['height'],_0x19afb3=ig['domHandler']['getElementById']('#canvas'),_0xd32405=ig['domHandler']['getOffsets'](_0x19afb3);
ig['ua']['mobile']?(_0x19afb3=_0xd32405['left'],_0xd32405=_0xd32405['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x49bac7=Math['floor'](_0x19afb3+_0x49bac7*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3be1a7=Math['floor'](_0xd32405+_0x3be1a7*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x18e7d0=Math['floor'](_0x18e7d0*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x455893=Math['floor'](_0x455893*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x49bac7=Math['floor'](_0x49bac7*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3be1a7=Math['floor'](_0x3be1a7*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x18e7d0=Math['floor'](_0x18e7d0*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x455893=Math['floor'](_0x455893*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x19afb3=_0xd32405['left'],_0xd32405=_0xd32405['top'],_0x49bac7=Math['floor'](_0x19afb3+_0x49bac7*_0x16de66)+'px',_0x3be1a7=Math['floor'](_0xd32405+_0x3be1a7*_0x16de66)+'px',_0x18e7d0=Math['floor'](_0x18e7d0*_0x16de66)+'px',_0x455893=Math['floor'](_0x455893*_0x16de66)+'px');
ig['domHandler']['css'](_0x58c81d,{
'float':'left','position':'absolute','left':_0x49bac7,'top':_0x3be1a7,'width':_0x18e7d0,'height':_0x455893,'z-index':0x3
});
_0x1c5a30[_0x4ccc75]['font-size']&&ig['domHandler']['css'](_0x58c81d,{
'font-size':_0x1c5a30[_0x4ccc75]['font-size']*_0x16de66+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x8e0b45,_0x48754d,_0x17b61a){
this['parent'](_0x8e0b45,_0x48754d,_0x17b61a);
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
var _0x4942db=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4942db?(ig['domHandler']['show'](_0x4942db),ig['domHandler']['attr'](_0x4942db,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0xd17f32,_0xbd4143){
_0xd17f32=this['pos']['x'];
_0xbd4143=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0xd17f32&&this['prevPos']['y']===_0xbd4143)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0xd17f32,this['prevPos']['y']=_0xbd4143);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x7bbba8=this['identifier'],_0x1f32bc=this['invisImagePath'],_0x416285=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x416285,'id',_0x7bbba8);
ig['domHandler']['attr'](_0x416285,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x3d94a1=ig['domHandler']['create']('a'),_0x2e7aba=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2e7aba,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x2e7aba,'src',_0x1f32bc);
_0x1f32bc=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x3b858e=ig['domHandler']['getElementById']('#canvas'),_0x3b858e=ig['domHandler']['getOffsets'](_0x3b858e),_0x29c911=_0x3b858e['left'],_0x27e735=_0x3b858e['top'];
console['log'](_0x3b858e['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3b858e=Math['floor'](_0x29c911+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x27e735=Math['floor'](_0x27e735+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x29c911=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1f32bc=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3b858e=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x27e735=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x29c911=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1f32bc=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x3b858e=ig['domHandler']['getElementById']('#canvas'),_0x3b858e=ig['domHandler']['getOffsets'](_0x3b858e),_0x29c911=_0x3b858e['left'],_0x27e735=_0x3b858e['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3b858e=Math['floor'](_0x29c911+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x27e735=Math['floor'](_0x27e735+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x29c911=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1f32bc=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3b858e=Math['floor'](_0x29c911+this['pos']['x']*_0x1f32bc)+'px',_0x27e735=Math['floor'](_0x27e735+this['pos']['y']*_0x1f32bc)+'px',_0x29c911=Math['floor'](this['size']['x']*_0x1f32bc)+'px',_0x1f32bc=Math['floor'](this['size']['y']*_0x1f32bc)+'px');
ig['domHandler']['css'](_0x416285,{
'float':'left','position':'absolute','left':_0x3b858e,'top':_0x27e735,'width':_0x29c911,'height':_0x1f32bc,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x416285,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x3d94a1,_0x2e7aba);
ig['domHandler']['appendChild'](_0x416285,_0x3d94a1);
ig['domHandler']['appendToBody'](_0x416285);
ig['Fullscreen']['divs'][_0x7bbba8]={

};
ig['Fullscreen']['divs'][_0x7bbba8]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x7bbba8]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x7bbba8]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x7bbba8]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.animation')['requires']('impact.impact')['defines'](function(){
SpriterAnimationLooping={
'NO_LOOPING':0x0,'LOOPING':0x1
};
SpriterAnimation=ig['Class']['extend']({
'id':0x0,'name':null,'length':0x0,'loopType':0x0,'mainLineKeys':[],'timelines':null,'init':function(_0xe95a88,_0x698def,_0x3d7035,_0x491aa3){
this['id']=_0xe95a88;
this['name']=_0x698def;
this['length']=_0x3d7035;
this['loopType']=_0x491aa3;
this['timelines']=new SpriterIdNameMap();

},'addMainLineKey':function(_0xa1ebb2){
this['mainLineKeys']['push'](_0xa1ebb2);

},'addTimeline':function(_0x58ccf9){
this['timelines']['add'](_0x58ccf9,_0x58ccf9['id'],_0x58ccf9['name']);

},'getTimelineById':function(_0x1f5f88){
return this['timelines']['getById'](_0x1f5f88);

},'getTimelineByName':function(_0x3b506a){
return this['timelines']['getByName'](_0x3b506a);

},'updateCurve':function(){
for(var _0x160efc=0x0;
_0x160efc<this['mainLineKeys']['length'];
_0x160efc++){
var _0x4d580c=this['mainLineKeys'][_0x160efc];
if(_0x4d580c['curveType']!=ig['SpriterCurveType']['LINEAR']){
for(var _0x2fa735=0x0;
_0x2fa735<_0x4d580c['boneRefs']['length'];
_0x2fa735++){
var _0x4da68d=_0x4d580c['boneRefs'][_0x2fa735];
this['timelines']['getById'](_0x4da68d['timeline'])['keys'][_0x4da68d['key']]['setCurve'](_0x4d580c['curveType'],_0x4d580c['c1'],_0x4d580c['c2'],_0x4d580c['c3'],_0x4d580c['c4']);

}for(_0x2fa735=0x0;
_0x2fa735<_0x4d580c['objectRefs']['length'];
_0x2fa735++)_0x4da68d=_0x4d580c['objectRefs'][_0x2fa735],this['timelines']['getById'](_0x4da68d['timeline'])['keys'][_0x4da68d['key']]['setCurve'](_0x4d580c['curveType'],_0x4d580c['c1'],_0x4d580c['c2'],_0x4d580c['c3'],_0x4d580c['c4']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.timeline-key')['requires']('impact.impact')['defines'](function(){
SpriterTimelineKey=ig['Class']['extend']({
'id':0x0,'time':0x0,'spin':0x0,'curveType':0x0,'c1':0x0,'c2':0x0,'c3':0x0,'c4':0x0,'init':function(_0x7945e9,_0xef32de,_0x5ad7a6){
this['id']=_0x7945e9;
this['time']=_0xef32de;
this['spin']=_0x5ad7a6;
this['setCurve'](ig['SpriterCurveType']['LINEAR']);

},'setCurve':function(_0x5a0ffa,_0x210851,_0x49242d,_0x19332e,_0x3fdac1){
void 0x0===_0x5a0ffa&&(_0x5a0ffa=ig['SpriterCurveType']['LINEAR']);
void 0x0===_0x210851&&(_0x210851=0x0);
void 0x0===_0x49242d&&(_0x49242d=0x0);
void 0x0===_0x19332e&&(_0x19332e=0x0);
void 0x0===_0x3fdac1&&(_0x3fdac1=0x0);
this['curveType']=_0x5a0ffa;
this['c1']=_0x210851;
this['c2']=_0x49242d;
this['c3']=_0x19332e;
this['c4']=_0x3fdac1;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.spatial-timeline-key')['requires']('plugins.spriter.structure.timeline-key')['defines'](function(){
SpriterSpatialTimelineKey=SpriterTimelineKey['extend']({
'info':null,'init':function(_0x4862cc,_0xc8c265,_0x52b5bd){
this['parent'](_0x4862cc,_0xc8c265,_0x52b5bd);
this['info']=new SpriterSpatialInfo();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.bone-timeline-key')['requires']('plugins.spriter.structure.spatial-timeline-key')['defines'](function(){
SpriterBoneTimelineKey=SpriterSpatialTimelineKey['extend']({
'init':function(_0x3490a7,_0x276982,_0x4fe5c6){
this['parent'](_0x3490a7,_0x276982,_0x4fe5c6);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.curve-type')['requires']('impact.impact')['defines'](function(){
ig['SpriterCurveType']={
'LINEAR':0x0,'INSTANT':0x1,'QUADRATIC':0x2,'CUBIC':0x3
};
ig['SpriterCurveType']['getCurveTypeForName']=function(_0x274a2d){
if('linear'===_0x274a2d)return ig['SpriterCurveType']['LINEAR'];
if('instant'===_0x274a2d)return ig['SpriterCurveType']['INSTANT'];
if('quadratic'===_0x274a2d)return ig['SpriterCurveType']['QUADRATIC'];
if('cubic'===_0x274a2d)return ig['SpriterCurveType']['CUBIC'];
console['warn']('Unknown\x20curve\x20type:\x20'+_0x274a2d);
return ig['SpriterCurveType']['LINEAR'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.entity')['requires']('impact.impact')['defines'](function(){
SpriterEntity=ig['Class']['extend']({
'id':0x0,'name':'','objectInfos':null,'animations':null,'init':function(_0x45a549,_0x2825cb){
this['id']=_0x45a549;
this['name']=_0x2825cb;
this['objectInfos']=new SpriterIdNameMap();
this['animations']=new SpriterIdNameMap();

},'addObjectInfo':function(_0x4472d5){
this['objectInfos']['add'](_0x4472d5,_0x4472d5['id'],_0x4472d5['name']);

},'getObjectInfoById':function(_0x31e51f){
return this['objectInfos']['getById'](_0x31e51f);

},'getObjectInfoByName':function(_0x28ec0e){
return this['objectInfos']['getByName'](_0x28ec0e);

},'addAnimation':function(_0x3f7e18){
this['animations']['add'](_0x3f7e18,_0x3f7e18['id'],_0x3f7e18['name']);

},'getAnimationById':function(_0xef2e1){
return this['animations']['getById'](_0xef2e1);

},'getAnimationByName':function(_0x260afe){
return this['animations']['getByName'](_0x260afe);

},'getAnimationsCount':function(){
return this['animations']['getLength']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.file')['requires']('impact.impact')['defines'](function(){
SpriterFile=ig['Class']['extend']({
'id':0x0,'name':'','anchorX':0x0,'anchorY':0x0,'init':function(_0x10015,_0x1958d0,_0x4d6121,_0x9b9645){
this['id']=_0x10015;
this['name']=_0x1958d0;
this['anchorX']=_0x4d6121;
this['anchorY']=_0x9b9645;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.folder')['requires']('impact.impact')['defines'](function(){
SpriterFolder=ig['Class']['extend']({
'id':0x0,'name':'','files':null,'init':function(_0x5cf9c0,_0x17b2f1){
this['id']=_0x5cf9c0;
this['name']=_0x17b2f1;
this['files']=new SpriterIdNameMap();

},'addFile':function(_0x1d67dc){
this['files']['add'](_0x1d67dc,_0x1d67dc['id'],_0x1d67dc['name']);

},'getFileById':function(_0x5b110f){
return this['files']['getById'](_0x5b110f);

},'getFileByName':function(_0x9a892f){
return this['files']['getByName'](_0x9a892f);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.main-line-key')['requires']('impact.impact')['defines'](function(){
SpriterMainLineKey=ig['Class']['extend']({
'time':0x0,'curveType':0x0,'c1':0x0,'c2':0x0,'c3':0x0,'c4':0x0,'boneRefs':[],'objectRefs':[],'init':function(_0x170c7b){
this['time']=_0x170c7b;
this['setCurve'](ig['SpriterCurveType']['LINEAR']);

},'addBoneRef':function(_0x399af4){
this['boneRefs']['push'](_0x399af4);

},'addObjectRef':function(_0x501ca8){
this['objectRefs']['push'](_0x501ca8);

},'setCurve':function(_0x33fbf8,_0x4e55e2,_0x4d566c,_0x45d7c0,_0x3d6533){
void 0x0===_0x33fbf8&&(_0x33fbf8=ig['SpriterCurveType']['LINEAR']);
void 0x0===_0x4e55e2&&(_0x4e55e2=0x0);
void 0x0===_0x4d566c&&(_0x4d566c=0x0);
void 0x0===_0x45d7c0&&(_0x45d7c0=0x0);
void 0x0===_0x3d6533&&(_0x3d6533=0x0);
this['curveType']=_0x33fbf8;
this['c1']=_0x4e55e2;
this['c2']=_0x4d566c;
this['c3']=_0x45d7c0;
this['c4']=_0x3d6533;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.object-info')['requires']('impact.impact')['defines'](function(){
SpriterObjectInfo=ig['Class']['extend']({
'id':0x0,'type':0x0,'name':'','width':0x0,'height':0x0,'init':function(_0x371bb7,_0x357643,_0x1a1e1b,_0x4b0514,_0x57b902){
this['id']=_0x371bb7;
this['type']=_0x1a1e1b;
this['name']=_0x357643;
this['width']=_0x4b0514;
this['height']=_0x57b902;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.object-timeline-key')['requires']('plugins.spriter.structure.spatial-timeline-key')['defines'](function(){
SpriterObjectTimelineKey=SpriterSpatialTimelineKey['extend']({
'folder':0x0,'file':0x0,'init':function(_0x1cbae7,_0x24d337,_0x310a70){
this['parent'](_0x1cbae7,_0x24d337,_0x310a70);

},'setFolderAndFile':function(_0x39e70d,_0x4b80c9){
this['folder']=_0x39e70d;
this['file']=_0x4b80c9;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.object-type')['requires']('impact.impact')['defines'](function(){
SpriterObjectType={
'SPRITE':0x0,'BONE':0x1,'getObjectTypeForName':function(_0x52d01e){
if('sprite'===_0x52d01e)return SpriterObjectType['SPRITE'];
if('bone'===_0x52d01e)return SpriterObjectType['BONE'];

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.ref')['requires']('impact.impact')['defines'](function(){
SpriterRef=ig['Class']['extend']({
'id':0x0,'parentId':0x0,'timeline':0x0,'key':0x0,'z':0x0,'init':function(_0x587d1c,_0x5d0fba,_0x565a74,_0x325dd5,_0x446707){
this['id']=_0x587d1c;
this['parentId']=_0x5d0fba;
this['timeline']=_0x565a74;
this['key']=_0x325dd5;
this['z']=_0x446707;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.spatial-info')['requires']('impact.impact')['defines'](function(){
SpriterSpatialInfo=ig['Class']['extend']({
'x':0x0,'y':0x0,'scaleX':0x1,'scaleY':0x1,'pivotX':0x0,'pivotY':0x0,'alpha':0x1,'angle':0x0
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.structure.timeline')['requires']('impact.impact')['defines'](function(){
SpriterTimeline=ig['Class']['extend']({
'id':0x0,'name':'','type':0x0,'objectRef':0x0,'keys':[],'init':function(_0x7fb6b5,_0x488286,_0x2d6876,_0x32e608){
this['id']=_0x7fb6b5;
this['name']=_0x488286;
this['type']=_0x2d6876;
this['objectRef']=_0x32e608;

},'addKey':function(_0x2306fd){
this['keys']['push'](_0x2306fd);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.id-name-map')['requires']('impact.impact')['defines'](function(){
SpriterIdNameMap=ig['Class']['extend']({
'items':[],'itemNames':[],'add':function(_0x24c184,_0x4ff5c7,_0x465596){
void 0x0===_0x4ff5c7&&(_0x4ff5c7=this['items']['length']);
if(void 0x0===_0x465596||null===_0x465596)_0x465596='item_'+_0x4ff5c7;
this['items'][_0x4ff5c7]=_0x24c184;
this['itemNames'][_0x465596]=_0x4ff5c7;

},'getById':function(_0x4843fc){
return this['items'][_0x4843fc];

},'getByName':function(_0x5cc103){
return this['getById'](this['itemNames'][_0x5cc103]);

},'getLength':function(){
return this['items']['length'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.loader')['requires']('impact.impact')['defines'](function(){
SpriterLoader=ig['Class']['extend']({
'spriter':null,'getFileNameWithoutExtension':function(_0x25bc35){
return _0x25bc35['split']('\x5c')['pop']()['split']('/')['pop']()['split']('.')[0x0];

},'getDirectoryPath':function(_0x2da191){
_0x2da191=_0x2da191['split']('\x5c')['pop']()['split']('/');
_0x2da191['pop']();
return _0x2da191['join']('/')+'/';

},'parseInt':function(_0x29744d,_0x594771,_0x49b4ed){
void 0x0===_0x49b4ed&&(_0x49b4ed=0x0);
_0x29744d=_0x29744d['getAttribute'](_0x594771);
return null!==_0x29744d?parseInt(_0x29744d):_0x49b4ed;

},'parseFloat':function(_0x47a260,_0x2a9219,_0x242bfc){
void 0x0===_0x242bfc&&(_0x242bfc=0x0);
_0x47a260=_0x47a260['getAttribute'](_0x2a9219);
return null!==_0x47a260?parseFloat(_0x47a260):_0x242bfc;

},'parseString':function(_0x5720e3,_0x5a7da8,_0x55594a){
void 0x0===_0x55594a&&(_0x55594a='');
_0x5720e3=_0x5720e3['getAttribute'](_0x5a7da8);
return null!==_0x5720e3?_0x5720e3:_0x55594a;

},'load':function(_0x113369){
ig['spriterHasPrint']||(ig['spriterHasPrint']=!0x0,console['log']('Spriter\x20plugin\x20version\x201.0.2'));
var _0x2a934f=$['parseXML'](_0x113369['data']);
this['spriter']=new Spriter();
this['spriter']['path']=this['getDirectoryPath'](_0x113369['path']);
_0x113369=_0x2a934f['getElementsByTagName']('folder');
this['loadFolders'](this['spriter'],_0x113369);
_0x2a934f=_0x2a934f['getElementsByTagName']('entity');
this['loadEntities'](this['spriter'],_0x2a934f);
return this['spriter'];

},'loadFolders':function(_0x63a1d8,_0x53f8cd){
for(var _0x32707d=0x0;
_0x32707d<_0x53f8cd['length'];
_0x32707d++){
var _0x1376fb=_0x53f8cd['item'](_0x32707d),_0x419084=new SpriterFolder(this['parseInt'](_0x1376fb,'id'),_0x1376fb['getAttribute']('name')),_0x1376fb=_0x1376fb['getElementsByTagName']('file');
this['loadFiles'](_0x419084,_0x1376fb);
_0x63a1d8['addFolder'](_0x419084);

}
},'loadFiles':function(_0x5128d0,_0x5bfa0d){
for(var _0x1a88af=0x0;
_0x1a88af<_0x5bfa0d['length'];
_0x1a88af++){
var _0x15baeb=_0x5bfa0d[_0x1a88af],_0x15baeb=new SpriterFile(this['parseInt'](_0x15baeb,'id'),this['getFileNameWithoutExtension'](_0x15baeb['getAttribute']('name')),this['parseFloat'](_0x15baeb,'pivot_x'),0x1-this['parseFloat'](_0x15baeb,'pivot_y'));
_0x5128d0['addFile'](_0x15baeb);
new ig['Image'](this['spriter']['path']+_0x5128d0['name']+'/'+_0x15baeb['name']+'.png');

}
},'loadEntities':function(_0x2b8b40,_0x2fa9c0){
for(var _0x431590=0x0;
_0x431590<_0x2fa9c0['length'];
_0x431590++){
var _0x2e990f=_0x2fa9c0['item'](_0x431590),_0x4c9581=new SpriterEntity(this['parseInt'](_0x2e990f,'id'),_0x2e990f['getAttribute']('name')),_0x460be6=_0x2e990f['getElementsByTagName']('obj_info');
this['loadBones'](_0x4c9581,_0x460be6);
_0x2e990f=_0x2e990f['getElementsByTagName']('animation');
this['loadAnimations'](_0x4c9581,_0x2e990f);
_0x2b8b40['addEntity'](_0x4c9581);

}
},'loadBones':function(_0x48c8f5,_0x386754){
for(var _0x43fee9=0x0;
_0x43fee9<_0x386754['length'];
_0x43fee9++){
var _0x4a864a=_0x386754['item'](_0x43fee9),_0x4a864a=new SpriterObjectInfo(_0x43fee9,_0x4a864a['getAttribute']('name'),SpriterObjectType['getObjectTypeForName'](_0x4a864a['getAttribute']('type')),this['parseFloat'](_0x4a864a,'w'),this['parseFloat'](_0x4a864a,'h'));
_0x48c8f5['addObjectInfo'](_0x4a864a);

}
},'loadAnimations':function(_0x4cedf9,_0x1514ac){
for(var _0x5e06f2=0x0;
_0x5e06f2<_0x1514ac['length'];
_0x5e06f2++){
var _0x33577d=_0x1514ac['item'](_0x5e06f2),_0x4a2896=new SpriterAnimation(this['parseInt'](_0x33577d,'id'),_0x33577d['getAttribute']('name'),this['parseFloat'](_0x33577d,'length'),'true'===this['parseString'](_0x33577d,'looping','true')?SpriterAnimationLooping['LOOPING']:SpriterAnimationLooping['NO_LOOPING']),_0x29f721=_0x33577d['getElementsByTagName']('mainline')[0x0]['getElementsByTagName']('key');
this['loadMainLineKeys'](_0x4a2896,_0x29f721);
_0x33577d=_0x33577d['getElementsByTagName']('timeline');
this['loadTimelines'](_0x4a2896,_0x33577d);
_0x4a2896['updateCurve']();
_0x4cedf9['addAnimation'](_0x4a2896);

}
},'loadMainLineKeys':function(_0x3299f0,_0x348b1b){
for(var _0x11878e=0x0;
_0x11878e<_0x348b1b['length'];
_0x11878e++){
var _0x497101=_0x348b1b['item'](_0x11878e),_0x17c1a9=new SpriterMainLineKey(this['parseFloat'](_0x497101,'time')),_0x134c7a=this['parseString'](_0x497101,'curve_type','linear');
'linear'!==_0x134c7a&&_0x17c1a9['setCurve'](ig['SpriterCurveType']['getCurveTypeForName'](_0x134c7a),this['parseFloat'](_0x497101,'c1',0x0),this['parseFloat'](_0x497101,'c2',0x0),this['parseFloat'](_0x497101,'c3',0x0),this['parseFloat'](_0x497101,'c4',0x0));
for(var _0x134c7a=_0x497101['getElementsByTagName']('bone_ref'),_0x420d64=0x0;
_0x420d64<_0x134c7a['length'];
_0x420d64++)_0x17c1a9['addBoneRef'](this['loadRef'](_0x134c7a['item'](_0x420d64)));
_0x497101=_0x497101['getElementsByTagName']('object_ref');
for(_0x134c7a=0x0;
_0x134c7a<_0x497101['length'];
_0x134c7a++)_0x17c1a9['addObjectRef'](this['loadRef'](_0x497101['item'](_0x134c7a)));
_0x3299f0['addMainLineKey'](_0x17c1a9);

}
},'loadRef':function(_0x3f2966){
return new SpriterRef(this['parseInt'](_0x3f2966,'id'),this['parseInt'](_0x3f2966,'parent',-0x1),this['parseInt'](_0x3f2966,'timeline'),this['parseInt'](_0x3f2966,'key'),this['parseInt'](_0x3f2966,'z_index'));

},'loadTimelines':function(_0x3266de,_0x515d81){
for(var _0x3a3574=0x0;
_0x3a3574<_0x515d81['length'];
_0x3a3574++){
var _0x30a11c=_0x515d81['item'](_0x3a3574),_0x1b00e3=new SpriterTimeline(this['parseInt'](_0x30a11c,'id'),_0x30a11c['getAttribute']('name'),'bone'===_0x30a11c['getAttribute']('object_type')?SpriterObjectType['BONE']:SpriterObjectType['SPRITE'],this['parseInt'](_0x30a11c,'obj',-0x1)),_0x30a11c=_0x30a11c['getElementsByTagName']('key');
this['loadTimelineKeys'](_0x1b00e3,_0x30a11c);
_0x3266de['addTimeline'](_0x1b00e3);

}
},'loadTimelineKeys':function(_0x7a576b,_0x285256){
for(var _0x3a10ea=0x0;
_0x3a10ea<_0x285256['length'];
_0x3a10ea++){
var _0x52b8a5=_0x285256['item'](_0x3a10ea),_0x25943f=null,_0x83d7b=_0x52b8a5['firstElementChild'],_0x33d848=this['parseInt'](_0x52b8a5,'time'),_0x2cbe4d=this['parseInt'](_0x52b8a5,'spin',0x1),_0x2e7862=!0x1;
'bone'===_0x83d7b['tagName']?_0x25943f=new SpriterBoneTimelineKey(_0x3a10ea,_0x33d848,_0x2cbe4d):'object'===_0x83d7b['tagName']?(_0x25943f=new SpriterObjectTimelineKey(_0x3a10ea,_0x33d848,_0x2cbe4d),_0x2e7862=!0x0):console['warn']('Unknown\x20key\x20type:\x20'+_0x83d7b['tagName']);
_0x33d848=this['parseString'](_0x52b8a5,'curve_type','linear');
'linear'!==_0x33d848&&_0x25943f['setCurve'](ig['SpriterCurveType']['getCurveTypeForName'](_0x33d848),this['parseFloat'](_0x52b8a5,'c1',0x0),this['parseFloat'](_0x52b8a5,'c2',0x0),this['parseFloat'](_0x52b8a5,'c3',0x0),this['parseFloat'](_0x52b8a5,'c4',0x0));
_0x52b8a5=_0x25943f['info'];
_0x52b8a5['x']=this['parseFloat'](_0x83d7b,'x');
_0x52b8a5['y']=-this['parseFloat'](_0x83d7b,'y');
_0x52b8a5['scaleX']=this['parseFloat'](_0x83d7b,'scale_x',0x1);
_0x52b8a5['scaleY']=this['parseFloat'](_0x83d7b,'scale_y',0x1);
_0x52b8a5['angle']=0x168-this['parseFloat'](_0x83d7b,'angle');
_0x52b8a5['alpha']=this['parseFloat'](_0x83d7b,'a',0x1);
_0x2e7862&&(_0x2e7862=this['parseInt'](_0x83d7b,'folder'),_0x33d848=this['parseInt'](_0x83d7b,'file'),_0x25943f['setFolderAndFile'](_0x2e7862,_0x33d848),_0x2e7862=this['spriter']['getFolderById'](_0x2e7862)['getFileById'](_0x33d848),_0x52b8a5['pivotX']=this['parseFloat'](_0x83d7b,'pivot_x',_0x2e7862['anchorX']),_0x52b8a5['pivotY']=this['parseFloat'](_0x83d7b,'pivot_y',_0x2e7862['anchorY']));
_0x7a576b['addKey'](_0x25943f);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.scml')['requires']('impact.impact')['defines'](function(){
SpriterScml=ig['Class']['extend']({
'data':null,'spriter':null,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x2abc02){
return SpriterScml['cache'][_0x2abc02]||null;

},'init':function(_0x25fb61){
this['path']=_0x25fb61;
this['load']();

},'load':function(_0x21cb61){
this['loaded']?_0x21cb61&&_0x21cb61(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x21cb61||null,$['ajax'](ig['prefix']+this['path']+ig['nocache'],{
'dataType':'text','success':function(_0x121e6c){
this['loaded']=!0x0;
this['data']=_0x121e6c;
this['spriter']=new SpriterLoader()['load'](this);
this['loadCallback']&&_0x21cb61(this['path'],!0x0);

}['bind'](this),'error':function(){
this['failed']=!0x0;
this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}['bind'](this)
})):ig['addResource'](this),SpriterScml['cache'][this['path']]=this);

}
});
SpriterScml['cache']={

};

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter-bone')['requires']('impact.impact')['defines'](function(){
SpriterBone=ig['Class']['extend']({
'UPDATE_X':0x1,'UPDATE_Y':0x2,'UPDATE_SCALE_X':0x4,'UPDATE_SCALE_Y':0x8,'UPDATE_PIVOT_X':0x10,'UPDATE_PIVOT_Y':0x20,'UPDATE_ANGLE':0x40,'UPDATE_ALPHA':0x80,'on':!0x1,'parentId':0x0,'timelineKey':-0x1,'key':null,'timeFrom':0x0,'timeTo':0x0,'from':null,'to':null,'transformed':null,'updateMask':0x0,'init':function(){
this['transformed']=new SpriterSpatialInfo();

},'setOn':function(_0x58ead3){
this['on']=_0x58ead3;

},'setKey':function(_0x2bdb6b,_0x4d8c0b,_0x13d35b){
this['timelineKey']=_0x13d35b;
var _0x5cee1e=_0x2bdb6b['getTimelineById'](_0x4d8c0b)['keys'];
_0x4d8c0b=_0x5cee1e[_0x13d35b];
var _0x46276e=(_0x13d35b+0x1)%_0x5cee1e['length'];
0x0===_0x46276e&&_0x2bdb6b['loopType']===SpriterAnimationLooping['NO_LOOPING']&&(_0x46276e=_0x13d35b);
_0x13d35b=_0x5cee1e[_0x46276e];
this['key']=_0x4d8c0b;
this['timeFrom']=_0x4d8c0b['time'];
this['timeTo']=_0x13d35b['time'];
this['timeTo']<this['timeFrom']&&(this['timeTo']=_0x2bdb6b['length']);
this['from']=_0x4d8c0b['info'];
this['to']=_0x13d35b['info'];
this['updateMask']=0x0;
0.000001<Math['abs'](this['from']['x']-this['to']['x'])&&(this['updateMask']+=this['UPDATE_X']);
0.000001<Math['abs'](this['from']['y']-this['to']['y'])&&(this['updateMask']+=this['UPDATE_Y']);
0.000001<Math['abs'](this['from']['scaleX']-this['to']['scaleX'])&&(this['updateMask']+=this['UPDATE_SCALE_X']);
0.000001<Math['abs'](this['from']['scaleY']-this['to']['scaleY'])&&(this['updateMask']+=this['UPDATE_SCALE_Y']);
0.000001<Math['abs'](this['from']['pivotX']-this['to']['pivotX'])&&(this['updateMask']+=this['UPDATE_PIVOT_X']);
0.000001<Math['abs'](this['from']['pivotY']-this['to']['pivotY'])&&(this['updateMask']+=this['UPDATE_PIVOT_Y']);
0.000001<Math['abs'](this['from']['alpha']-this['to']['alpha'])&&(this['updateMask']+=this['UPDATE_ALPHA']);
0.000001<Math['abs'](this['from']['angle']-this['to']['angle'])&&(this['updateMask']+=this['UPDATE_ANGLE']);
this['transformed']['x']=this['from']['x'];
this['transformed']['y']=this['from']['y'];
this['transformed']['scaleX']=this['from']['scaleX'];
this['transformed']['scaleY']=this['from']['scaleY'];
this['transformed']['pivotX']=this['from']['pivotX'];
this['transformed']['pivotY']=this['from']['pivotY'];
this['transformed']['angle']=this['from']['angle'];
this['transformed']['alpha']=this['from']['alpha'];

},'tween':function(_0x1eeca4){
_0x1eeca4=0x0<this['updateMask']?this['getTweenTime'](_0x1eeca4):0x0;
this['transformed']['x']=0x0<(this['updateMask']&this['UPDATE_X'])?this['linear'](this['from']['x'],this['to']['x'],_0x1eeca4):this['from']['x'];
this['transformed']['y']=0x0<(this['updateMask']&this['UPDATE_Y'])?this['linear'](this['from']['y'],this['to']['y'],_0x1eeca4):this['from']['y'];
this['transformed']['scaleX']=0x0<(this['updateMask']&this['UPDATE_SCALE_X'])?this['linear'](this['from']['scaleX'],this['to']['scaleX'],_0x1eeca4):this['from']['scaleX'];
this['transformed']['scaleY']=0x0<(this['updateMask']&this['UPDATE_SCALE_Y'])?this['linear'](this['from']['scaleY'],this['to']['scaleY'],_0x1eeca4):this['from']['scaleY'];
this['transformed']['pivotX']=0x0<(this['updateMask']&this['UPDATE_PIVOT_X'])?this['linear'](this['from']['pivotX'],this['to']['pivotX'],_0x1eeca4):this['from']['pivotX'];
this['transformed']['pivotY']=0x0<(this['updateMask']&this['UPDATE_PIVOT_Y'])?this['linear'](this['from']['pivotY'],this['to']['pivotY'],_0x1eeca4):this['from']['pivotY'];
this['transformed']['alpha']=0x0<(this['updateMask']&this['UPDATE_ALPHA'])?this['linear'](this['from']['alpha'],this['to']['alpha'],_0x1eeca4):this['from']['alpha'];
this['transformed']['angle']=0x0<(this['updateMask']&this['UPDATE_ANGLE'])?this['angleLinear'](this['from']['angle'],this['to']['angle'],this['key']['spin'],_0x1eeca4):this['from']['angle'];

},'update':function(_0xb7513){
this['transformed']['angle']*=this['sign'](_0xb7513['scaleX'])*this['sign'](_0xb7513['scaleY']);
this['transformed']['angle']+=_0xb7513['angle'];
this['transformed']['scaleX']*=_0xb7513['scaleX'];
this['transformed']['scaleY']*=_0xb7513['scaleY'];
this['scalePosition'](_0xb7513['scaleX'],_0xb7513['scaleY']);
this['rotatePosition'](_0xb7513['angle']);
this['translatePosition'](_0xb7513['x'],_0xb7513['y']);
this['transformed']['alpha']*=_0xb7513['alpha'];

},'scalePosition':function(_0x5dd4fa,_0x504c34){
this['transformed']['x']*=_0x5dd4fa;
this['transformed']['y']*=_0x504c34;

},'rotatePosition':function(_0x46a1a8){
var _0x1aac8e=this['transformed']['x'],_0x309b3b=this['transformed']['y'];
if(0x0!==_0x1aac8e||0x0!==_0x309b3b){
var _0x3b5c0c=_0x46a1a8*(Math['PI']/0xb4);
_0x46a1a8=Math['cos'](_0x3b5c0c);
_0x3b5c0c=Math['sin'](_0x3b5c0c);
this['transformed']['x']=_0x1aac8e*_0x46a1a8-_0x309b3b*_0x3b5c0c;
this['transformed']['y']=_0x1aac8e*_0x3b5c0c+_0x309b3b*_0x46a1a8;

}
},'translatePosition':function(_0x22070a,_0x4e8741){
this['transformed']['x']+=_0x22070a;
this['transformed']['y']+=_0x4e8741;

},'getTweenTime':function(_0x459d28){
if(this['key']['curveType']===ig['SpriterCurveType']['INSTANT'])return 0x0;
_0x459d28=this['clamp']((_0x459d28-this['timeFrom'])/(this['timeTo']-this['timeFrom']),0x0,0x1);
switch(this['key']['curveType']){
case ig['SpriterCurveType']['LINEAR']:return _0x459d28;
case ig['SpriterCurveType']['QUADRATIC']:return this['quadratic'](0x0,this['key']['c1'],0x1,_0x459d28);
case ig['SpriterCurveType']['CUBIC']:return this['cubic'](0x0,this['key']['c1'],this['key']['c2'],0x1,_0x459d28);

}return 0x0;

},'linear':function(_0x414a67,_0x3a2df2,_0x1b9b27){
return(_0x3a2df2-_0x414a67)*_0x1b9b27+_0x414a67;

},'quadratic':function(_0xd720ca,_0x5c94c7,_0x48c361,_0x333366){
return this['linear'](this['linear'](_0xd720ca,_0x5c94c7,_0x333366),this['linear'](_0x5c94c7,_0x48c361,_0x333366),_0x333366);

},'cubic':function(_0x24b418,_0x33b434,_0x267647,_0x51bd20,_0x5bac00){
return this['linear'](this['quadratic'](_0x24b418,_0x33b434,_0x267647,_0x5bac00),this['quadratic'](_0x33b434,_0x267647,_0x51bd20,_0x5bac00),_0x5bac00);

},'angleLinear':function(_0x15eef6,_0x533485,_0x11f3d2,_0x2ff423){
if(0x0===_0x11f3d2)return _0x15eef6;
0x0<_0x11f3d2?_0x533485>_0x15eef6&&(_0x533485-=0x168):_0x533485<_0x15eef6&&(_0x533485+=0x168);
return this['linear'](_0x15eef6,_0x533485,_0x2ff423);

},'sign':function(_0x419847){
return 0x0>_0x419847?-0x1:0x0<_0x419847?0x1:0x0;

},'clamp':function(_0x2f39f4,_0xe70f1b,_0x261412){
return _0x2f39f4<_0xe70f1b?_0xe70f1b:_0x261412<_0x2f39f4?_0x261412:_0x2f39f4;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter-display')['requires']('impact.entity')['defines'](function(){
SpriterDisplay=ig['Entity']['extend']({
'scml':null,'spriter':null,'entityName':'','currentAnimationName':'','animation':null,'animationSpeed':0x0,'bones':[],'objects':[],'time':0x0,'nextTime':0x0,'keyIndex':0x0,'root':null,'pause':!0x1,'finished':!0x1,'cameraFactorX':0x0,'cameraFactorY':0x1,'init':function(_0x48d40f,_0x35ab5b,_0x28d82e){
this['parent'](_0x48d40f,_0x35ab5b,_0x28d82e);
null==this['scml']?console['error']('scml\x20is\x20null,\x20please\x20provide\x20one'):(this['spriter']=this['scml']['spriter'],this['entityName']=this['spriter']['getEntityById'](0x0)['name'],this['root']=new SpriterSpatialInfo(),this['setAnimationSpeedPercent'](0x64),this['setAnimationById'](0x0));

},'getAnimationCount':function(){
return this['spriter']['getEntityByName'](this['entityName'])['getAnimationsCount']();

},'setAnimationSpeedPercent':function(_0xd22d41){
void 0x0===_0xd22d41&&(_0xd22d41=0x64);
this['animationSpeed']=_0xd22d41/0x64;

},'setAnimationById':function(_0x50da01,_0x3cddd7){
var _0x1b3086=this['spriter']['getEntityByName'](this['entityName'])['getAnimationById'](_0x50da01);
void 0x0===_0x1b3086||null===_0x1b3086?console['warn']('Animation\x20'+_0x50da01+'\x20for\x20entity\x20'+this['entityName']+'\x20does\x20not\x20exist!'):this['setAnimation'](_0x1b3086,_0x3cddd7);

},'setAnimationByName':function(_0x512a28,_0x43b96a){
var _0x327cdf=this['spriter']['getEntityByName'](this['entityName'])['getAnimationByName'](_0x512a28);
void 0x0===_0x327cdf||null===_0x327cdf?console['warn']('Animation\x20'+_0x512a28+'\x20for\x20entity\x20'+this['entityName']+'\x20does\x20not\x20exist!'):this['setAnimation'](_0x327cdf,_0x43b96a);

},'setAnimation':function(_0x348221,_0x33e260){
void 0x0===_0x33e260&&(_0x33e260=!0x0);
this['animation']=_0x348221;
this['finished']=!0x1;
if(_0x33e260||this['currentAnimationName']!=_0x348221['name'])this['clearTime'](),this['currentAnimationName']=_0x348221['name'],this['loadKeys'](0x0,!0x0);

},'clearTime':function(){
this['time']=0x0;
this['keyIndex']=-0x1;

},'getNextMainLineKeyTime':function(){
var _0x4933bf=this['animation']['mainLineKeys'],_0x23d152=(this['keyIndex']+0x1)%_0x4933bf['length'];
this['nextTime']=0x0!==_0x23d152?_0x4933bf[_0x23d152]['time']:this['animation']['length'];

},'setBones':function(_0x165b2c,_0x37cb58){
void 0x0===_0x37cb58&&(_0x37cb58=!0x1);
for(var _0x1fc925=0x0;
_0x1fc925<this['bones']['length'];
_0x1fc925++)void 0x0!==this['bones'][_0x1fc925]&&this['bones'][_0x1fc925]['setOn'](!0x1);
for(_0x1fc925=0x0;
_0x1fc925<_0x165b2c['length'];
_0x1fc925++){
var _0x2d43a7=_0x165b2c[_0x1fc925];
void 0x0===this['bones'][_0x2d43a7['id']]&&(this['bones'][_0x2d43a7['id']]=new SpriterBone());
var _0x2f0af7=this['bones'][_0x2d43a7['id']];
_0x2f0af7['setOn'](!0x0);
_0x2f0af7['parentId']=_0x2d43a7['parentId'];
(_0x2f0af7['timelineKey']!=_0x2d43a7['key']||_0x37cb58)&&_0x2f0af7['setKey'](this['animation'],_0x2d43a7['timeline'],_0x2d43a7['key']);

}
},'setObjects':function(_0x20c946,_0x5ce7d3){
void 0x0===_0x5ce7d3&&(_0x5ce7d3=!0x1);
for(var _0x52c236=0x0;
_0x52c236<this['objects']['length'];
_0x52c236++)void 0x0!==this['objects'][_0x52c236]&&this['objects'][_0x52c236]['setOn'](!0x1);
for(_0x52c236=0x0;
_0x52c236<_0x20c946['length'];
_0x52c236++){
var _0x48d115=_0x20c946[_0x52c236],_0x28ff71=null;
void 0x0===this['objects'][_0x48d115['id']]?(_0x28ff71=new SpriterObject(this['spriter']),this['objects'][_0x48d115['id']]=_0x28ff71):_0x28ff71=this['objects'][_0x48d115['id']];
_0x28ff71['setOn'](!0x0);
_0x28ff71['parentId']=_0x48d115['parentId'];
(_0x28ff71['timelineKey']!=_0x48d115['key']||_0x5ce7d3)&&_0x28ff71['setKey'](this['animation'],_0x48d115['timeline'],_0x48d115['key']);

}
},'loadKeys':function(_0x35a8c6,_0x2bdde8){
void 0x0===_0x2bdde8&&(_0x2bdde8=!0x0);
this['setBones'](this['animation']['mainLineKeys'][_0x35a8c6]['boneRefs'],_0x2bdde8);
this['setObjects'](this['animation']['mainLineKeys'][_0x35a8c6]['objectRefs'],_0x2bdde8);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x58127b=ig['system'],_0x27b99e=_0x58127b['context'];
_0x27b99e['save']();
_0x27b99e['translate'](_0x58127b['getDrawPos'](this['pos']['x']+ig['game']['cameraX']*this['cameraFactorX']),_0x58127b['getDrawPos'](this['pos']['y']+ig['game']['cameraY']*this['cameraFactorY']));
this['scale']?(0x1!=this['scale']['x']||0x1!=this['scale']['y'])&&_0x27b99e['scale'](this['scale']['x'],this['scale']['y']):(this['scale']={

},this['scale']['x']=0x1,this['scale']['y']=0x1);
this['updateAnimation']();
_0x27b99e['restore']();

},'updateAnimation':function(){
if(this['nextTime']<this['animation']['length']||this['animation']['loopType']===SpriterAnimationLooping['LOOPING']){
if(-0x1===this['keyIndex']||this['time']>this['nextTime']){
this['keyIndex']=(this['keyIndex']+0x1)%this['animation']['mainLineKeys']['length'];
if(this['time']>this['animation']['length']){
if(this['animation']['loopType']===SpriterAnimationLooping['NO_LOOPING']){
for(;
0x0!==this['keyIndex'];
)this['getNextMainLineKeyTime'](this['time']),this['loadKeys'](this['keyIndex']),this['updateCharacter'](),this['keyIndex']=(this['keyIndex']+0x1)%this['animation']['mainLineKeys']['length'];
this['finished']=!0x0;
return;

}this['keyIndex']=this['time']=0x0;

}this['getNextMainLineKeyTime'](this['time']);
this['loadKeys'](this['keyIndex']);

}this['updateCharacter']();
!this['pause']&&!this['finished']&&(this['time']+=0x3e8*ig['system']['tick']*this['animationSpeed']);

}else this['time']=this['animation']['length'],this['finished']=!0x0,this['updateCharacter']();

},'updateCharacter':function(){
for(var _0x3c3cc3=0x0;
_0x3c3cc3<this['bones']['length'];
_0x3c3cc3++){
var _0x268620=this['bones'][_0x3c3cc3];
if(_0x268620['on']){
var _0x33cba0=-0x1===_0x268620['parentId']?this['root']:this['bones'][_0x268620['parentId']]['transformed'];
_0x268620['tween'](this['time']);
_0x268620['update'](_0x33cba0);

}
}for(_0x3c3cc3=0x0;
_0x3c3cc3<this['objects']['length'];
_0x3c3cc3++)_0x268620=this['objects'][_0x3c3cc3],_0x268620['on']&&(_0x33cba0=-0x1===_0x268620['parentId']?this['root']:this['bones'][_0x268620['parentId']]['transformed'],_0x268620['tween'](this['time']),_0x268620['update'](_0x33cba0));

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter-hero')['requires']('impact.entity')['defines'](function(){
SpriterHero=ig['Entity']['extend']({
'animSheetHero':new ig['AnimationSheet']('media/graphics/game/anim/char-run.png',0xb1,0xdc),'animSheetEnemy1':new ig['AnimationSheet']('media/graphics/game/anim/minion-1.png',0x78,0x8e),'animSheetEnemy2':new ig['AnimationSheet']('media/graphics/game/anim/minion-2.png',0x73,0x8e),'animSheetEnemy3':new ig['AnimationSheet']('media/graphics/game/anim/minion-3.png',0x82,0x8e),'imageFly':new ig['Image']('media/graphics/game/anim/flying.png'),'imageShadow':new ig['Image']('media/graphics/game/vfx/shadow.png'),'pause':!0x1,'finished':!0x1,'cameraFactorX':0x0,'cameraFactorY':0x1,'hitBox':null,'init':function(_0x387a8e,_0x343239,_0x513391){
this['parent'](_0x387a8e,_0x343239,_0x513391);
this['hitBox']=_0x513391['hitBox'];
switch(_0x513391['type']){
case'minion1':this['animSheet']=this['animSheetEnemy1'];
this['addAnim']('idle',0.05,[0x0,0x1,0x2,0x3,0x4,0x5]);
break;
case'minion2':this['animSheet']=this['animSheetEnemy2'];
this['addAnim']('idle',0.05,[0x0,0x1,0x2,0x3,0x4,0x5]);
break;
case'minion3':this['animSheet']=this['animSheetEnemy3'];
this['addAnim']('idle',0.05,[0x0,0x1,0x2,0x3,0x4,0x5]);
break;
default:this['animSheet']=this['animSheetHero'],this['addAnim']('idle',0.05,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb]);

}this['currentAnimSheet']=this['anims']['idle'];

},'setAnimationByName':function(_0x2fc522){
this['animationName']=_0x2fc522;

},'isDying':!0x1,'rotationRate':0x0,'doDead':function(){
this['isDying']=!0x0;

},'update':function(){
ig['game']['isPaused']||(this['animationName']!=ANIMATION_FALLEN&&this['parent'](),this['isDying']&&(this['pos']['x']-=this['speed']+this['control']['getSpeed'](),this['pos']['y']+=0x5,this['rotationRate']+=0xa,this['pos']['y']>ig['system']['height']+0x64&&this['kill']()));

},'draw':function(){
if(ig['game']['isStarted']){
var _0x286c1e=ig['system'],_0x46d3f7=_0x286c1e['context'];
if(!this['isDying']){
_0x46d3f7['save']();
if('hero'==this['type']){
var _0x4ee168=0.5;
_0x46d3f7['translate'](this['pos']['x'],this['control']['maxY']);
_0x4ee168*=0x1-(this['control']['maxY']-this['pos']['y'])/this['maxY'];
_0x46d3f7['scale'](_0x4ee168,_0x4ee168);

}else _0x46d3f7['translate'](this['pos']['x']-0x2,this['control']['maxY']),_0x46d3f7['scale'](0.4,0.4);
_0x46d3f7['globalAlpha']=0.25;
this['imageShadow']['draw'](0.5*-this['imageShadow']['width'],0.75*this['imageShadow']['height']);
_0x46d3f7['restore']();

}_0x46d3f7['save']();
if(this['animationName']==ANIMATION_FALLEN)_0x46d3f7['translate'](_0x286c1e['getDrawPos'](this['pos']['x']+ig['game']['cameraX']*this['cameraFactorX']),_0x286c1e['getDrawPos'](this['pos']['y']+ig['game']['cameraY']*this['cameraFactorY']+0x32)),this['scale']?(0x1!=this['scale']['x']||0x1!=this['scale']['y'])&&_0x46d3f7['scale'](this['scale']['x'],this['scale']['y']):(this['scale']={

},this['scale']['x']=0x1,this['scale']['y']=0x1),this['isDying']?_0x46d3f7['rotate'](this['rotationRate']*Math['PI']/0xb4):_0x46d3f7['rotate'](-0x5a*Math['PI']/0xb4),this['currentAnim']['draw'](-0.5*this['animSheet']['width'],0.5*-this['animSheet']['height']);
else switch(_0x46d3f7['translate'](_0x286c1e['getDrawPos'](this['pos']['x']+ig['game']['cameraX']*this['cameraFactorX']),_0x286c1e['getDrawPos'](this['pos']['y']+ig['game']['cameraY']*this['cameraFactorY'])),this['isDying']&&_0x46d3f7['rotate'](this['rotationRate']*Math['PI']/0xb4),this['scale']?(0x1!=this['scale']['x']||0x1!=this['scale']['y'])&&_0x46d3f7['scale'](this['scale']['x'],this['scale']['y']):(this['scale']={

},this['scale']['x']=0x1,this['scale']['y']=0x1),this['animationName']){
case ANIMATION_JUMP_START:case ANIMATION_JUMP_LAND:this['imageFly']['draw'](-0.5*this['imageFly']['width'],-0.5*this['imageFly']['height']);
break;
default:this['currentAnim']['draw'](-0.5*this['animSheet']['width'],0.5*-this['animSheet']['height']);

}_0x46d3f7['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter-object')['requires']('plugins.spriter.spriter-bone')['defines'](function(){
SpriterObject=SpriterBone['extend']({
'spriter':null,'sprite':null,'image':null,'degToRad':Math['PI']/0xb4,'init':function(_0x451b70){
this['parent']();
this['spriter']=_0x451b70;

},'setOn':function(_0x53ee0f){
this['parent'](_0x53ee0f);

},'setKey':function(_0x48a033,_0x8c75e0,_0x35b893){
this['parent'](_0x48a033,_0x8c75e0,_0x35b893);
_0x8c75e0=this['key'];
_0x48a033=this['spriter']['getFolderById'](_0x8c75e0['folder']);
_0x8c75e0=_0x48a033['getFileById'](_0x8c75e0['file']);
_0x48a033=this['spriter']['path']+_0x48a033['name']+'/'+_0x8c75e0['name']+'.png';
if(null==this['image']||this['image']['path']!=_0x48a033)this['image']=new ig['Image'](_0x48a033);

},'update':function(_0xf3b6f1){
this['parent'](_0xf3b6f1);
this['updateSprite']();

},'updateSprite':function(){
var _0x224bf5=this['transformed'],_0x69de2c=this['image'];
if(this['on']&&_0x69de2c){
var _0x39631c=ig['system'],_0x40009d=_0x39631c['context'],_0x1dedde=_0x69de2c['width'],_0x551a8e=_0x69de2c['height'],_0x461d2b=-_0x1dedde*_0x224bf5['pivotX'],_0x3dc71d=-_0x551a8e*_0x224bf5['pivotY'];
_0x40009d['save']();
0x1>_0x224bf5['alpha']&&(_0x40009d['globalAlpha']=_0x224bf5['alpha']);
_0x40009d['translate'](_0x39631c['getDrawPos'](_0x224bf5['x']),_0x39631c['getDrawPos'](_0x224bf5['y']));
_0x40009d['rotate'](_0x224bf5['angle']*this['degToRad']);
_0x40009d['scale'](_0x224bf5['scaleX'],_0x224bf5['scaleY']);
_0x40009d['drawImage'](_0x69de2c['data'],0x0,0x0,_0x1dedde,_0x551a8e,_0x461d2b,_0x3dc71d,_0x1dedde,_0x551a8e);
_0x40009d['restore']();
0x1>_0x224bf5['alpha']&&(_0x40009d['globalAlpha']=0x1);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.spriter.spriter')['requires']('impact.impact','plugins.spriter.structure.animation','plugins.spriter.structure.bone-timeline-key','plugins.spriter.structure.curve-type','plugins.spriter.structure.entity','plugins.spriter.structure.file','plugins.spriter.structure.folder','plugins.spriter.structure.main-line-key','plugins.spriter.structure.object-info','plugins.spriter.structure.object-timeline-key','plugins.spriter.structure.object-type','plugins.spriter.structure.ref','plugins.spriter.structure.spatial-info','plugins.spriter.structure.spatial-timeline-key','plugins.spriter.structure.timeline-key','plugins.spriter.structure.timeline','plugins.spriter.id-name-map','plugins.spriter.loader','plugins.spriter.scml','plugins.spriter.spriter-bone','plugins.spriter.spriter-display','plugins.spriter.spriter-hero','plugins.spriter.spriter-object')['defines'](function(){
Spriter=ig['Class']['extend']({
'folders':null,'entities':null,'path':'','init':function(){
this['folders']=new SpriterIdNameMap();
this['entities']=new SpriterIdNameMap();

},'addFolder':function(_0x5b365b){
this['folders']['add'](_0x5b365b,_0x5b365b['id'],_0x5b365b['name']);

},'getFolderById':function(_0x124717){
return this['folders']['getById'](_0x124717);

},'getFolderByName':function(_0x8a512e){
return this['folders']['getByName'](_0x8a512e);

},'addEntity':function(_0x194a0a){
this['entities']['add'](_0x194a0a,_0x194a0a['id'],_0x194a0a['name']);

},'getEntityById':function(_0x12e52f){
return this['entities']['getById'](_0x12e52f);

},'getEntityByName':function(_0x343ccf){
return this['entities']['getByName'](_0x343ccf);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x4bc058,_0x2e2479,_0x32b528,_0x43fde0){
this['r']=_0x4bc058||0x0;
this['g']=_0x2e2479||0x0;
this['b']=_0x32b528||0x0;
this['a']=_0x43fde0||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x5736a4=this['r']['toString'](0x10),_0x44ebef=this['g']['toString'](0x10),_0x1ce7ec=this['b']['toString'](0x10);
0x2>_0x5736a4['length'];
)_0x5736a4='0'+_0x5736a4;
for(;
0x2>_0x44ebef['length'];
)_0x44ebef='0'+_0x44ebef;
for(;
0x2>_0x1ce7ec['length'];
)_0x1ce7ec='0'+_0x1ce7ec;
return'#'+_0x5736a4+_0x44ebef+_0x1ce7ec;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x8c769d,_0x4ea63c,_0x2bfe1b){
this['parent'](_0x8c769d,_0x4ea63c,_0x2bfe1b);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x8c769d=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x4ea63c=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x8c769d['chain'](_0x4ea63c);
_0x8c769d['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x40b3e3){
for(k in dynamicClickableEntityDivs)if(k==_0x40b3e3)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4845d8,_0x36e0d3,_0x39700e){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4845d8)?(ig['game']['showOverlay']([_0x4845d8]),$('#'+_0x4845d8)['find']('[href]')['attr']('href',_0x36e0d3)):this['createClickableOutboundLayer'](_0x4845d8,_0x36e0d3,'media/graphics/misc/invisible.png',_0x39700e));

},'createClickableOutboundLayer':function(_0x44f0f9,_0x4294d0,_0x52a128,_0x576481){
var _0x1e2845=ig['$new']('div');
_0x1e2845['id']=_0x44f0f9;
document['body']['appendChild'](_0x1e2845);
_0x1e2845=$('#'+_0x1e2845['id']);
_0x1e2845['css']('float','left');
_0x1e2845['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x4a082f=window['innerHeight']/mobileHeight,_0x4f2afe=window['innerWidth']/mobileWidth;
_0x1e2845['css']('left',this['pos']['x']*_0x4f2afe);
_0x1e2845['css']('top',this['pos']['y']*_0x4a082f);
_0x1e2845['css']('width',this['size']['x']*_0x4f2afe);
_0x1e2845['css']('height',this['size']['y']*_0x4a082f);

}else _0x4a082f=w/0x2-destW/0x2,_0x4f2afe=h/0x2-destH/0x2,console['log'](_0x4a082f,_0x4f2afe),_0x1e2845['css']('left',_0x4a082f+this['pos']['x']*multiplier),_0x1e2845['css']('top',_0x4f2afe+this['pos']['y']*multiplier),_0x1e2845['css']('width',this['size']['x']*multiplier),_0x1e2845['css']('height',this['size']['y']*multiplier);
_0x576481?_0x1e2845['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4294d0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x52a128+'\x27></a>'):_0x1e2845['html']('<a\x20href=\x27'+_0x4294d0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x52a128+'\x27></a>');
dynamicClickableEntityDivs[_0x44f0f9]={

};
dynamicClickableEntityDivs[_0x44f0f9]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x44f0f9]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x44f0f9]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x44f0f9]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':ZINDEX_UI,'image':null,'disableImage':null,'subImage':null,'cbClicked':null,'cbClicking':null,'cbReleased':null,'isBlinking':!0x1,'target':null,'title':'','titleX':0x0,'titleY':0xa,'titleSize':0x1e,'titleColor':'#FFFFFF','titleFont':'noir-pro-medium','visible':!0x0,'subImagePos':{
'x':0x0,'y':0x0
},'imageRotation':0x0,'enabled':!0x0,'enableBuy':!0x0,'isPauseButton':!0x1,'isSingleClick':!0x1,'init':function(_0x32b916,_0x701059,_0x3af1aa){
this['parent'](_0x32b916,_0x701059,_0x3af1aa);
_0x3af1aa['title']&&(this['title']=_0x3af1aa['title']);
_0x3af1aa['image']&&(this['target']=this['image']=_0x3af1aa['image'],this['size']=new Vector2(this['image']['width'],this['image']['height']));
this['cbClicked']=_0x3af1aa['cbClicked'];
this['cbClicking']=_0x3af1aa['cbClicking'];
this['cbReleased']=_0x3af1aa['cbReleased'];
this['isBlinking']=_0x3af1aa['isBlinking'];
this['isSingleClick']=_0x3af1aa['isSingleClick'];
!ig['global']['wm']&&!isNaN(_0x3af1aa['zIndex'])&&(this['zIndex']=_0x3af1aa['zIndex']);
this['animateIn']&&(this['scaleCounter']=0x0,this['tween']({
'scaleCounter':0x1
},0.2,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
this['animateIn']=!0x1;

}['bind'](this)
})['start']());

},'update':function(){
0x1>this['targetAlpha']&&(this['targetAlpha']+=0.05);
if((!ig['game']['isPaused']||this['isPauseButton'])&&this['visible'])this['parent'](),this['updateScale']();

},'scaleTotal':0x1,'scaleCounter':0x1,'scaleFactor':0.01,'alphaCounter':0x1,'alphaFactor':-0.05,'draw':function(){
this['visible']&&(this['parent'](),this['drawCustom']());

},'updateScale':function(){
this['animateIn']||(0x1>this['scaleCounter']&&(this['scaleCounter']+=this['scaleFactor'],0x1<this['scaleCounter']&&(this['scaleCounter']=0x1)),this['isBlinking']&&(this['alphaCounter']+=this['alphaFactor'],0x1<this['alphaCounter']?(this['alphaCounter']=0x1,this['alphaFactor']=-0x1*Math['abs'](this['alphaFactor'])):0x0>this['alphaCounter']&&(this['alphaCounter']=0x0,this['alphaFactor']=0x1*Math['abs'](this['alphaFactor']))));

},'targetAlpha':0x1,'drawCustom':function(){
var _0x41aed3=ig['system']['context'];
_0x41aed3['save']();
_0x41aed3['globalAlpha']=this['alphaCounter'];
_0x41aed3['translate'](this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);
_0x41aed3['rotate'](this['imageRotation']*Math['PI']/0xb4);
_0x41aed3['scale'](this['scaleCounter']*this['scaleTotal'],this['scaleCounter']*this['scaleTotal']);
this['disableImage']&&(_0x41aed3['globalAlpha']=0x1,this['disableImage']['draw'](-0.5*this['size']['x'],-0.5*this['size']['y']));
this['target']&&(_0x41aed3['globalAlpha']=this['targetAlpha'],this['target']['draw'](-0.5*this['size']['x'],-0.5*this['size']['y']));
this['subImage']&&(_0x41aed3['globalAlpha']=0x1,this['subImage']['draw'](-0.5*this['subImage']['width']+this['subImagePos']['x'],-0.5*this['subImage']['height']+this['subImagePos']['y']));
_0x41aed3['fillStyle']=this['titleColor'];
_0x41aed3['font']=this['titleSize']+'px\x20'+this['titleFont'];
_0x41aed3['textAlign']='center';
_0x41aed3['fillText'](this['title'],this['titleX'],this['titleY']);
_0x41aed3['restore']();

},'clicked':function(){
if(this['enabled']&&this['visible']&&(!ig['game']['isPaused']||this['isPauseButton']))this['isSingleClick']&&(this['enabled']=!0x1),this['scaleCounter']=0.9,this['cbClicked']&&(this['enableBuy']?(ig['soundHandler']['sfxPlayer']['play']('click'),this['cbClicked'](this)):(this['targetAlpha']=0x0,ig['soundHandler']['sfxPlayer']['play']('clickfail')));

},'clicking':function(){
this['enabled']&&this['visible']&&this['cbClicking']&&this['cbClicking']();

},'released':function(){
this['enabled']&&this['visible']&&this['cbReleased']&&this['cbReleased']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3a2611){
this['pos']=new Vector2(_0x3a2611['pos']['x'],_0x3a2611['pos']['y']);
this['size']=new Vector2(_0x3a2611['size']['x'],_0x3a2611['size']['y']);
var _0x1a9b6c='more-games',_0x51f45e='www.google.com',_0x1498a5=!0x1;
_0x3a2611['div_layer_name']&&(_0x1a9b6c=_0x3a2611['div_layer_name']);
_0x3a2611['link']&&(_0x51f45e=_0x3a2611['link']);
_0x3a2611['newWindow']&&(_0x1498a5=_0x3a2611['newWindow']);
this['createClickableLayer'](_0x1a9b6c,_0x51f45e,_0x1498a5);

},'createClickableLayer':function(_0x91f75b,_0x365de9,_0x827034){
this['identifier']=_0x91f75b;
var _0x3e210f=ig['domHandler']['getElementById']('#'+_0x91f75b);
_0x3e210f?(ig['domHandler']['show'](_0x3e210f),ig['domHandler']['attr'](_0x3e210f,'href',_0x365de9)):this['createClickableOutboundLayer'](_0x91f75b,_0x365de9,this['invisImagePath'],_0x827034);

},'update':function(_0x4a20b8,_0x5768f8){
this['pos']['x']===_0x4a20b8&&this['pos']['y']===_0x5768f8||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x384bae,_0x642ea4,_0x386296,_0x1579f6){
var _0x503d23=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x503d23,'id',_0x384bae);
var _0x145422=ig['domHandler']['create']('a');
_0x1579f6?(ig['domHandler']['attr'](_0x145422,'href',_0x642ea4),ig['domHandler']['attr'](_0x145422,'target','_blank')):ig['domHandler']['attr'](_0x145422,'href',_0x642ea4);
_0x642ea4=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x642ea4,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x642ea4,'src',_0x386296);
_0x386296=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x1579f6=ig['domHandler']['getElementById']('#canvas');
_0x1579f6=ig['domHandler']['getOffsets'](_0x1579f6);
var _0xd02e26=_0x1579f6['left'],_0x32e24b=_0x1579f6['top'];
console['log'](_0x1579f6['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x1579f6=Math['floor'](_0xd02e26+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x32e24b=Math['floor'](_0x32e24b+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0xd02e26=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x386296=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x1579f6=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x32e24b=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xd02e26=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x386296=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x1579f6=ig['domHandler']['getElementById']('#canvas'),_0x1579f6=ig['domHandler']['getOffsets'](_0x1579f6),_0xd02e26=_0x1579f6['left'],_0x32e24b=_0x1579f6['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x1579f6=Math['floor'](_0xd02e26+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x32e24b=Math['floor'](_0x32e24b+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xd02e26=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x386296=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x1579f6=Math['floor'](_0xd02e26+this['pos']['x']*_0x386296)+'px',_0x32e24b=Math['floor'](_0x32e24b+this['pos']['y']*_0x386296)+'px',_0xd02e26=Math['floor'](this['size']['x']*_0x386296)+'px',_0x386296=Math['floor'](this['size']['y']*_0x386296)+'px');
ig['domHandler']['css'](_0x503d23,{
'float':'left','position':'absolute','left':_0x1579f6,'top':_0x32e24b,'width':_0xd02e26,'height':_0x386296,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x503d23,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x145422,_0x642ea4);
ig['domHandler']['appendChild'](_0x503d23,_0x145422);
ig['domHandler']['appendToBody'](_0x503d23);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x384bae]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x384bae]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x384bae]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x384bae]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x384bae]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x52153d,_0x3f3675,_0x542300){
this['parent'](_0x52153d,_0x3f3675,_0x542300);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x542300&&_0x542300['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x542300['div_layer_name']?_0x542300['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x4baa74=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x4baa74);

},'hide':function(){
var _0x4aafec=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x4aafec);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x42d168,_0x26a5d2,_0x52cc06){
this['parent'](_0x42d168,_0x26a5d2,_0x52cc06);
if(_0x52cc06)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x42d168=_0x52cc06['div_layer_name'],console['log']('settings.centralize:',_0x52cc06['centralize']),_0x52cc06['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x42d168='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x42d168,'centralize':centralize
});

}catch(_0x3a2d88){
console['log'](_0x3a2d88);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/game/btn_more_games.png',0x40,0x42),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x4b2bfc,_0x3168b8,_0x103d65){
this['parent'](_0x4b2bfc,_0x3168b8,_0x103d65);
ig['global']['wm']||(this['div_layer_name']=_0x103d65['div_layer_name']?_0x103d65['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x1d9b50=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1d9b50&&ig['domHandler']['show'](_0x1d9b50);

},'hide':function(){
var _0x145333=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x145333&&ig['domHandler']['hide'](_0x145333);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x427181,_0x259e9c,_0x398964){
this['parent'](_0x427181,_0x259e9c,_0x398964);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x47d9a8){
console['log'](_0x47d9a8);

}
}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'update':function(){
ig['game']['isPaused']||(this['parent'](),this['updateOriginalShieldOpening']());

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
var _0x334996=ig['system']['context'];
_0x334996['save']();
var _0x45bdf8=ig['system']['width']/0x2,_0x445a45=ig['system']['height']/0x2;
_0x334996['translate'](_0x45bdf8,_0x445a45);
_0x334996['rotate'](this['move']*Math['PI']/0xb4);
_0x334996['beginPath']();
_0x334996['moveTo'](0x0,0x0);
for(var _0x25a32b=0x0,_0x1c8b6d=0x1;
0x30>=_0x1c8b6d;
_0x1c8b6d+=0x1)_0x334996['lineTo'](0x0+0x320*Math['cos'](0x2*_0x1c8b6d*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x1c8b6d*Math['PI']/0x30)),_0x25a32b++,0x2==_0x25a32b&&(_0x25a32b=0x0,_0x334996['lineTo'](0x0,0x0));
_0x334996['translate'](-_0x45bdf8,-_0x445a45);
_0x45bdf8=_0x334996['createRadialGradient'](_0x45bdf8,_0x445a45,0x64,_0x45bdf8,_0x445a45,0xfa);
_0x45bdf8['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x45bdf8['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x334996['fillStyle']=_0x45bdf8;
_0x334996['fill']();
_0x334996['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x3fb8c8,_0x1e8700,_0x233809){
this['parent'](_0x3fb8c8,_0x1e8700,_0x233809);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xa68dda){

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

}catch(_0x469add){
console['log'](_0x469add);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x256b01=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x256b01['addColorStop'](0x0,'#ffed94');
_0x256b01['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x256b01;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x31bc50){
this['objectArray']['push'](_0x31bc50);

},'clickObject':function(_0xcc344d){
this['isFirstPressed']&&'function'==typeof _0xcc344d['clicked']&&(_0xcc344d['clicked'](),this['addToClickedObjectList'](_0xcc344d));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0xcc344d['clicking']&&_0xcc344d['clicking']();
this['isReleased']&&'function'==typeof _0xcc344d['released']&&(_0xcc344d['released'](),this['removeFromClickedObjectList'](_0xcc344d));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x16e88b=null,_0x475778=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x475778&&(_0x475778=this['objectArray'][a]['zIndex'],_0x16e88b=this['objectArray'][a]);
if(null!=_0x16e88b)null!=this['hoveringItem']?this['hoveringItem']!=_0x16e88b&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x16e88b['over']&&_0x16e88b['over']()):'function'==typeof _0x16e88b['over']&&_0x16e88b['over'](),this['hoveringItem']=_0x16e88b,this['clickObject'](_0x16e88b),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x16e88b=0x0;
_0x16e88b<this['clickedObjectList']['length'];
_0x16e88b++)_0x475778=this['clickedObjectList'][_0x16e88b],'function'==typeof _0x475778['releasedOutside']&&_0x475778['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x2a6a3e){
this['clickedObjectList']['push'](_0x2a6a3e);

},'removeFromClickedObjectList':function(_0x4063de){
for(var _0x5eb044=[],_0x5731a9=0x0;
_0x5731a9<this['clickedObjectList']['length'];
_0x5731a9++){
var _0x424261=this['clickedObjectList'][_0x5731a9];
_0x424261!=_0x4063de&&_0x5eb044['push'](_0x424261);

}this['clickedObjectList']=_0x5eb044;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x1,'y':0x1
},'init':function(_0x2f9e4,_0xc6f4ac,_0x5dda80){
this['parent'](_0x2f9e4,_0xc6f4ac,_0x5dda80);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x18d305,_0x25fe10,_0x199779){
this['parent'](_0x18d305,_0x25fe10,_0x199779);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x4154b2){
for(k in dynamicClickableEntityDivs)if(k==_0x4154b2)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1bbe17,_0x56cf18,_0x1e931e){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1bbe17)?(ig['game']['showOverlay']([_0x1bbe17]),$('#'+_0x1bbe17)['find']('[href]')['attr']('href',_0x56cf18)):this['createClickableOutboundLayer'](_0x1bbe17,_0x56cf18,'media/graphics/misc/invisible.png',_0x1e931e));

},'createClickableOutboundLayer':function(_0x424e15,_0x3851e3,_0xf14d8b,_0x41c90e){
var _0x1cb077=ig['$new']('div');
_0x1cb077['id']=_0x424e15;
document['body']['appendChild'](_0x1cb077);
$('#'+_0x1cb077['id'])['css']('float','left');
$('#'+_0x1cb077['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x1cb077['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x1cb077['id'])['css']('position','absolute');
var _0xe5d6ca=w/0x2-destW/0x2,_0xadbf3d=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x1cb077['id'])['css']('left',this['pos']['x']),$('#'+_0x1cb077['id'])['css']('top',this['pos']['y'])):($('#'+_0x1cb077['id'])['css']('left',_0xe5d6ca+this['pos']['x']*multiplier),$('#'+_0x1cb077['id'])['css']('top',_0xadbf3d+this['pos']['y']*multiplier));
_0x41c90e?$('#'+_0x1cb077['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x3851e3+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xf14d8b+'\x27></a>'):$('#'+_0x1cb077['id'])['html']('<a\x20href=\x27'+_0x3851e3+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xf14d8b+'\x27></a>');
dynamicClickableEntityDivs[_0x424e15]={

};
dynamicClickableEntityDivs[_0x424e15]['width']=$('#'+_0x1cb077['id'])['width']();
dynamicClickableEntityDivs[_0x424e15]['height']=$('#'+_0x1cb077['id'])['height']();
dynamicClickableEntityDivs[_0x424e15]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x424e15]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x1ec24f=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x1ec24f['length'];
i++)_0x1ec24f[i]!=this&&(_0x1ec24f[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x52af56=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x52af56['length'];
i++)_0x52af56[i]!=this&&(_0x52af56[i]['isSelected']=!0x1);

},'update':function(){
ig['game']['isPaused']||(this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null));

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
ig['module']('game.entities.signal')['requires']('impact.impact')['defines'](function(){
ig['Signal']=ig['Class']['extend']({
'signalListeners':null,'id':0x0,'init':function(){
this['id']=++ig['Signal']['_lastId'];
this['signalListeners']=[];

},'addOnce':function(_0x859089,_0x20b3fe){
this['signalListeners']['push']({
'signalListener':_0x859089,'signalContext':_0x20b3fe,'isOnce':!0x0
});

},'add':function(_0x285ca6,_0x22d35d){
this['signalListeners']['push']({
'signalListener':_0x285ca6,'signalContext':_0x22d35d,'isOnce':!0x1
});

},'dispatch':function(){
for(var _0x4abc43=0x0;
_0x4abc43<this['signalListeners']['length'];
)obj=this['signalListeners'][_0x4abc43],obj['signalListener']['apply'](obj['signalContext'],arguments),obj['isOnce']?(console['log'](this['signalListeners'][_0x4abc43]['signalContext']['zIndex']),this['signalListeners']['splice'](_0x4abc43,0x1),console['log']('splice',this['id'])):_0x4abc43++;

}
});
ig['Signal']['_lastId']=0x0;

});
ig['baked']=!0x0;
ig['module']('game.entities.game-object')['requires']('impact.entity','game.entities.signal')['defines'](function(){
ig['color']={
'hexToRgb':function(_0x1adaa2){
var _0x18016e=/^#?([a-f\d]{
2
})([a-f\d]{
2
})([a-f\d]{
2
})$/i['exec'](_0x1adaa2);
return _0x18016e?{
'r':parseInt(_0x18016e[0x1],0x10),'g':parseInt(_0x18016e[0x2],0x10),'b':parseInt(_0x18016e[0x3],0x10),'hex':_0x1adaa2
}:null;

}
};
EntityGameObject=ig['Entity']['extend']({
'gravityFactor':0x0,'idleSheetInfo':null,'singleFrameImage':null,'visible':!0x0,'alpha':0x1,'zIndex':ZINDEX_PLATFORM,'drawAsRect':!0x1,'drawAsOutline':!0x1,'outlineWidth':0x1,'rectColor':ig['color']['hexToRgb']('#FFFFFF'),'scaleX':0x1,'scaleY':0x1,'angle':0x0,'anchorX':0x0,'anchorY':0x0,'forceDraw':!0x1,'width':0x20,'height':0x20,'onClicked':null,'onClicking':null,'onReleased':null,'inputEnabled':!0x1,'isClicking':!0x1,'boundLeft':0x0,'boundRight':0x0,'boundTop':0x0,'boundBottom':0x0,'timedLife':-0x3e7,'size':{
'x':0x20,'y':0x20
},'init':function(_0x34308d,_0x548ba3,_0x39d29e){
this['onClicked']=new ig['Signal']();
this['onClicking']=new ig['Signal']();
this['onReleased']=new ig['Signal']();
_0x39d29e['singleFrameImage']&&(this['singleFrameImage']=_0x39d29e['singleFrameImage']);
null!=this['singleFrameImage']?(this['idleSheetInfo']={
'sheetImage':this['singleFrameImage'],'sheetX':0x1,'sheetY':0x1
},this['setSpriteSheet']('idle'),this['setSize']('idle'),this['addAnimation']('idle','idleSheet',0x1,[0x0],!0x1,!0x0)):null!=this['idleSheetInfo']&&(this['setSpriteSheet']('idle'),this['setSize']('idle'));
this['parent'](_0x34308d,_0x548ba3,_0x39d29e);

},'setSpriteSheet':function(_0x420bae){
this[_0x420bae+'Sheet']=new ig['AnimationSheet'](this[_0x420bae+'SheetInfo']['sheetImage']['path'],this[_0x420bae+'SheetInfo']['sheetImage']['width']/this[_0x420bae+'SheetInfo']['sheetX'],this[_0x420bae+'SheetInfo']['sheetImage']['height']/this[_0x420bae+'SheetInfo']['sheetY']);

},'setSize':function(_0xa6fdb8){
this['width']=this[_0xa6fdb8+'SheetInfo']['sheetImage']['width']/this[_0xa6fdb8+'SheetInfo']['sheetX'];
this['height']=this[_0xa6fdb8+'SheetInfo']['sheetImage']['height']/this[_0xa6fdb8+'SheetInfo']['sheetY'];

},'addAnimation':function(_0x3ee08b,_0x384735,_0x44fee2,_0xca1be7,_0xb4d3ee,_0x40bc87){
this[_0x3ee08b]=new ig['Animation'](this[_0x384735],_0x44fee2,_0xca1be7,!_0xb4d3ee);
this[_0x3ee08b]['sheetName']=_0x384735['substring'](0x0,_0x384735['length']-0x5);
!0x0==_0x40bc87&&(this['currentAnim']=this[_0x3ee08b]);

},'playAnimation':function(_0x32a98e){
this['currentAnim']=this[_0x32a98e];
this['setSize'](this['currentAnim']['sheetName']);

},'makeFramesArray':function(_0x1f4f32,_0x5afe84,_0x1c82f4){
for(var _0x3c7045=[],_0x26b5bb=_0x1f4f32;
_0x26b5bb<=_0x5afe84;
_0x26b5bb++)_0x3c7045['push'](_0x26b5bb);
if(_0x1c82f4)for(_0x26b5bb=_0x5afe84;
_0x26b5bb>=_0x1f4f32;
_0x26b5bb--)_0x3c7045['push'](_0x26b5bb);
return _0x3c7045;

},'draw':function(){
if(this['visible']&&(this['forceDraw']||this['currentAnim']||this['drawAsRect']||this['drawAsOutline'])){
var _0x2f8965=ig['system']['context'];
_0x2f8965['save']();
_0x2f8965['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
(0x1!=this['scaleX']||0x1!=this['scaleY'])&&_0x2f8965['scale'](this['scaleX'],this['scaleY']);
this['drawObject'](-this['anchorX']*this['width'],-this['anchorY']*this['height']);
_0x2f8965['restore']();

}
},'drawObject':function(_0x32d8f1,_0x30a362){
var _0x4d06c8=ig['system']['context'],_0x58e4ae=this['rectColor'];
this['drawAsRect']&&(_0x4d06c8['fillStyle']=0x1>this['alpha']?'rgba('+_0x58e4ae['r']+','+_0x58e4ae['g']+','+_0x58e4ae['b']+','+this['alpha']+')':_0x58e4ae['hex'],_0x4d06c8['fillRect'](_0x32d8f1,_0x30a362,this['width'],this['height']));
this['drawAsOutline']?(_0x4d06c8['strokeStyle']=0x1>this['alpha']?'rgba('+_0x58e4ae['r']+','+_0x58e4ae['g']+','+_0x58e4ae['b']+','+this['alpha']+')':_0x58e4ae['hex'],_0x4d06c8['strokeRect'](_0x32d8f1,_0x30a362,this['width'],this['height'])):null!=this['currentAnim']&&(this['currentAnim']['alpha']=this['alpha'],this['currentAnim']['draw'](_0x32d8f1,_0x30a362));

},'update':function(){
this['parent']();
if(this['inputEnabled']&&this['visible']){
for(var _0xc73c2e=!0x1,_0x8b0939=0x0;
_0x8b0939<ig['multitouchInput']['touches']['length'];
_0x8b0939++){
var _0xc73c2e=!0x0,_0x43bda7=ig['multitouchInput']['touches'][_0x8b0939];
this['processInput'](_0x43bda7['x'],_0x43bda7['y']);

}!_0xc73c2e&&ig['input']['state']('click')&&(_0xc73c2e=!0x0,_0x8b0939=ig['game']['io']['mouse']['getPos'](),this['processInput'](_0x8b0939['x'],_0x8b0939['y']));
_0xc73c2e||(this['isClicking']&&(this['onReleased']['dispatch'](this),console['log'](0x6c81c)),this['isClicking']=!0x1);

}-0x3e7!=this['timedLife']&&(this['timedLife']-=ig['system']['tick'],0x0>=this['timedLife']&&(this['timedLife']=-0x3e7,this['destroy']()));

},'processInput':function(_0x33d8e5,_0x572d90){
this['isInsideBounds'](_0x33d8e5,_0x572d90)&&!this['isClicking']&&(this['isClicking']=!0x0,this['onClicked']['dispatch'](this),console['log'](0x32dcd5));

},'isInsideBounds':function(_0x48622c,_0xb7fbde){
var _0x4f8b3c=this['scaleX']*this['width'],_0x44ae0b=this['scaleY']*this['height'];
this['boundLeft']=this['pos']['x']-_0x4f8b3c*this['anchorX'];
this['boundTop']=this['pos']['y']-_0x44ae0b*this['anchorY'];
this['boundRight']=this['boundLeft']+_0x4f8b3c;
this['boundBottom']=this['boundTop']+_0x44ae0b;
this['boundLeft']>this['boundRight']&&(_0x4f8b3c=this['boundLeft'],this['boundLeft']=this['boundRight'],this['boundRight']=_0x4f8b3c);
this['boundTop']>this['boundBottom']&&(_0x4f8b3c=this['boundTop'],this['boundTop']=this['boundBottom'],this['boundBottom']=_0x4f8b3c);
return _0x48622c<this['boundLeft']||_0xb7fbde<this['boundTop']||_0x48622c>this['boundRight']||_0xb7fbde>this['boundBottom']?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controls.home-control')['requires']('impact.entity','game.entities.buttons.button','game.entities.game-object','game.entities.pointer','game.entities.pointer-selector','plugins.tween')['defines'](function(){
HomeControl=ig['Entity']['extend']({
'zIndex':ZINDEX_UI,'imageBG':new ig['Image']('media/graphics/game/home-bg.png'),'imageLogo':new ig['Image']('media/graphics/game/logo.png'),'imageSetting':new ig['Image']('media/graphics/game/ui/button-setting.png'),'arrayImage':{
'buttonClose':new ig['Image']('media/graphics/game/ui/button-close.png'),'buttonBlue':new ig['Image']('media/graphics/game/ui/btn-long-green.png'),'iconCoin':new ig['Image']('media/graphics/game/ui/icon-coin.png'),'iconGlobe':new ig['Image']('media/graphics/game/ui/icon-globe.png'),'iconRetry':new ig['Image']('media/graphics/game/ui/icon-retry.png')
},'posTitle':null,'pointer':null,'arrayObject':[],'init':function(_0x57be48,_0x25be10,_0x4d4f41){
this['parent'](_0x57be48,_0x25be10,_0x4d4f41);
ig['game']['isPaused']=!0x1;
this['bg']=ig['game']['spawnEntity'](EntityGameObject,0x0,0x0,{
'singleFrameImage':this['imageBG'],'anchorX':0x0,'anchorY':0x0
});
this['logo']=ig['game']['spawnEntity'](EntityGameObject,0.5*(ig['system']['width']-this['imageLogo']['width']),ig['system']['height']+0x64,{
'singleFrameImage':this['imageLogo'],'anchorX':0x0,'anchorY':0x0
});
this['posTitle']={
'x':ig['system']['width'],'y':ig['system']['height']+0x3e8
};
this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32);
this['tween']({
'logo':{
'pos':{
'y':0x32
}
}
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();
this['tween']({
'posTitle':{
'x':ig['system']['width']-0x1e
}
},0.5,{
'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();
this['buttonPause']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['imageSetting'],'cbClicked':this['pauseClicked']['bind'](this)
});
this['buttonPause']['pos']['x']=ig['system']['width']-this['buttonPause']['image']['width']-0x5;
this['buttonPause']['pos']['y']=0x5;
this['buttonMap']=ig['game']['spawnEntity'](EntityButton,0.5*(ig['system']['width']-this['arrayImage']['buttonBlue']['width']),0x190,{
'image':this['arrayImage']['buttonBlue'],'titleY':0xa,'cbClicked':this['homeClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'title':_STRINGS['Game']['Play'],'titleColor':'#041738','isPauseButton':!0x0,'isSingleClick':!0x0
});
_SETTINGS['MoreGames']['Enabled']&&(this['buttonMoreGames']=ig['game']['spawnEntity'](EntityButton,0.5*(ig['system']['width']-this['arrayImage']['buttonBlue']['width']),0x1f4,{
'image':this['arrayImage']['buttonBlue'],'titleY':0x8,'cbClicked':this['moreGameClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'title':_STRINGS['Game']['MoreGames'],'titleColor':'#041738','titleSize':0x18,'isPauseButton':!0x0
}),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/game/btn-expand.png'),'exitImage':new ig['Image']('media/graphics/game/btn-shrink.png')
}));

},'pauseAll':function(){

},'unpauseAll':function(){
this['buttonMap']['enabled']=!0x0;
this['buttonMoreGames']['enabled']=!0x0;

},'pauseClicked':function(){
this['windowPause']=ig['game']['spawnEntity'](WindowPause,0x0,0x0,{
'control':this,'zIndex':this['zIndex']+0x64,'title':_STRINGS['Game']['Paused'],'zIndex':0x2710,'isSetting':!0x0
});
this['buttonMap']['enabled']=!0x1;
this['buttonMoreGames']['enabled']=!0x1;
ig['game']['sortEntitiesDeferred']();

},'homeClicked':function(){
window['setTimeout'](function(){
ig['game']['director']['loadLevel'](0x2);

}['bind'](this),0xc8);

},'moreGameClicked':function(){
window['setTimeout'](function(){
window['open'](_SETTINGS['MoreGames']['Link'],'_blank')['focus']();

}['bind'](this),0xc8);

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.home')['requires']('impact.image','game.entities.controls.home-control')['defines'](function(){
LevelHome={
'entities':[{
'type':'HomeControl','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.background.platform')['requires']('impact.entity')['defines'](function(){
Platform=ig['Entity']['extend']({
'control':null,'visible':!0x0,'init':function(_0x3d866b,_0x5165e2,_0x541dec){
this['parent'](_0x3d866b,_0x5165e2,_0x541dec);
_0x541dec['control']&&(this['control']=_0x541dec['control']);
_0x541dec['image']&&(this['image']=_0x541dec['image']);
_0x541dec['visible']&&(this['visible']=_0x541dec['visible']);
this['image']['cameraFactorY']=0x0;

},'draw':function(){
this['parent']();

},'update':function(){
ig['game']['isPaused']||this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background.bg-city')['requires']('impact.entity','game.entities.background.platform')['defines'](function(){
BGCity=ig['Entity']['extend']({
'zIndex':ZINDEX_BG_STATIC,'arrayCloudImage':[{
'image':new ig['Image']('media/graphics/game/bg/cloud-0.png')
},{
'image':new ig['Image']('media/graphics/game/bg/cloud-1.png')
},{
'image':new ig['Image']('media/graphics/game/bg/cloud-2.png')
}],'arrayBG':[{
'image':new ig['Image']('media/graphics/game/gameplay-bg-1.png')
},{
'image':new ig['Image']('media/graphics/game/gameplay-bg-1.png')
},{
'image':new ig['Image']('media/graphics/game/gameplay-bg-1.png')
}],'speed':0x5,'latestX':0x0,'leftLimit':0x0,'init':function(_0x315e5c,_0x262c3a,_0x108338){
this['parent'](_0x315e5c,_0x262c3a,_0x108338);
this['arrayCloud']=[];
for(_0x315e5c=0x0;
_0x315e5c<this['arrayBG']['length'];
_0x315e5c++)_0x262c3a=this['arrayBG'][_0x315e5c],_0x262c3a['x']=_0x315e5c*_0x262c3a['image']['width'],_0x262c3a['y']=0x0,_0x262c3a['speed']=0x1,_0x262c3a['image']['cameraFactorY']=0.2;
for(_0x315e5c=0x0;
_0x315e5c<this['arrayCloudImage']['length'];
_0x315e5c++)_0x262c3a=this['arrayCloudImage'][_0x315e5c],_0x262c3a['x']=0x2*Math['random']()*ig['system']['width'],_0x262c3a['y']=0.3*Math['random']()*ig['system']['height'],_0x262c3a['speed']=Math['random']()+0.5,_0x262c3a['image']['cameraFactorY']=0.1;

},'update':function(){
ig['game']['isPaused']||(this['parent'](),ig['game']['isPaused']||(this['updateCloud'](),this['updateBGCity']()));

},'draw':function(){
this['parent']();
this['drawCloud']();
this['drawBGCity']();

},'updateCloud':function(){
for(var _0x215fdd=0x0;
_0x215fdd<this['arrayCloudImage']['length'];
_0x215fdd++){
var _0x3e17a0=this['arrayCloudImage'][_0x215fdd];
_0x3e17a0['x']-=_0x3e17a0['speed'];
0x0>_0x3e17a0['x']+_0x3e17a0['image']['width']&&(_0x3e17a0['x']=ig['system']['width']+Math['random']()*_0x3e17a0['image']['width'],_0x3e17a0['speed']=Math['random']()+0.5);

}
},'updateBGCity':function(){
for(var _0x1d713d=0x0;
_0x1d713d<this['arrayBG']['length'];
_0x1d713d++){
var _0x521164=this['arrayBG'][_0x1d713d];
_0x521164['x']-=this['control']['getSpeed']();
0x0>_0x521164['x']+_0x521164['image']['width']&&(_0x521164['x']=this['latestBGX']()-this['control']['getSpeed']());

}
},'drawCloud':function(){
for(var _0x59ed18=0x0;
_0x59ed18<this['arrayCloudImage']['length'];
_0x59ed18++){
var _0x24f955=this['arrayCloudImage'][_0x59ed18];
_0x24f955['image']['draw'](_0x24f955['x'],_0x24f955['y']);

}
},'drawShip':function(){
for(var _0x1f2fa8=0x0;
_0x1f2fa8<this['arrayShipImage']['length'];
_0x1f2fa8++){
var _0xd66958=this['arrayShipImage'][_0x1f2fa8];
_0xd66958['image']['draw'](_0xd66958['x'],_0xd66958['y']);

}
},'drawBush':function(){
for(var _0x5f5b31=0x0;
_0x5f5b31<this['arrayBush']['length'];
_0x5f5b31++){
var _0x28cdcd=this['arrayBush'][_0x5f5b31];
_0x28cdcd['image']['draw'](_0x28cdcd['x'],_0x28cdcd['y']);

}
},'drawBGCity':function(){
for(var _0x733627=0x0;
_0x733627<this['arrayBG']['length'];
_0x733627++){
var _0x3aad17=this['arrayBG'][_0x733627];
_0x3aad17['image']['draw'](_0x3aad17['x'],_0x3aad17['y']);

}
},'latestBGX':function(){
for(var _0x59d35d=this['arrayBG'][0x0]['x'],_0x3a42b6=this['arrayBG'],_0x34cf10=0x0;
_0x34cf10<_0x3a42b6['length'];
_0x34cf10++){
var _0x45d3f1=_0x3a42b6[_0x34cf10];
_0x45d3f1['x']>_0x59d35d&&(_0x59d35d=_0x45d3f1['x']);

}return _0x59d35d+this['arrayBG'][0x0]['image']['width'];

},'removeArrayKill':function(_0x2aa32e,_0x21969d,_0x5f3281){
for(var _0x4ebb43=0x0;
_0x4ebb43<_0x2aa32e['length'];
_0x4ebb43++){
var _0x4c3947=_0x2aa32e[_0x4ebb43],_0x4ebb43=_0x21969d['indexOf'](_0x4c3947);
_0x4c3947['visible']=!0x1;
_0x5f3281['push'](_0x4c3947);
_0x21969d['splice'](_0x4ebb43,0x1);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.status-coin')['requires']('impact.entity')['defines'](function(){
StatusCoin=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/ui/icon-coin.png'),'init':function(_0x23600d,_0x2103d1,_0x3634a2){
this['parent'](_0x23600d,_0x2103d1,_0x3634a2);

},'draw':function(){
this['drawBG']();
this['drawText']();

},'drawText':function(){
var _0x327615=ig['system']['context'],_0x1f0d2c=ig['game']['coinCounter']+'';
_0x327615['save']();
_0x327615['translate'](this['pos']['x'],this['pos']['y']);
_0x327615['fillStyle']='#25419B';
_0x327615['font']='40px\x20noir-pro-bold';
_0x327615['textAlign']='left';
_0x327615['fillText'](_0x1f0d2c,0x28,0x1e);
this['pos']['x']=0.5*(ig['system']['width']-(_0x327615['measureText'](_0x1f0d2c)['width']+this['image']['width']+0xa));
this['pos']['y']=0xa;
_0x327615['restore']();

},'drawBG':function(){
var _0x1ff8c9=ig['system']['context'];
_0x1ff8c9['save']();
_0x1ff8c9['translate'](this['pos']['x'],this['pos']['y']);
this['image']['draw'](0x0,0x0);
_0x1ff8c9['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.status-distance')['requires']('impact.entity')['defines'](function(){
StatusDistance=ig['Entity']['extend']({
'imageFrame':new ig['Image']('media/graphics/game/ui/run-bar-frame.png'),'imageFill':new ig['Image']('media/graphics/game/ui/run-bar-fill.png'),'imageDistance':new ig['Image']('media/graphics/game/ui/status-distance.png'),'distanceCounter':0x0,'distanceMax':0x0,'visible':!0x0,'visibleV':!0x0,'visibleMonster':!0x0,'init':function(_0x173958,_0x272318,_0x503a29){
this['parent'](_0x173958,_0x272318,_0x503a29);

},'draw':function(){
this['visible']&&this['drawText']();

},'drawText':function(){
var _0x415a01=ig['system']['context'],_0x444bbe=this['distanceCounter']+'M';
_0x415a01['save']();
_0x415a01['translate'](ig['system']['width']-0xa,ig['system']['height']-0xa);
_0x415a01['fillStyle']='#25419B';
_0x415a01['font']='32px\x20noir-pro-bold';
_0x415a01['textAlign']='right';
_0x415a01['fillText'](_0x444bbe,0x0,0x0);
_0x415a01['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.status-power-up')['requires']('impact.entity')['defines'](function(){
StatusPowerUp=ig['Entity']['extend']({
'image':new ig['AnimationSheet']('media/graphics/game/ui/status-power-up.png',0x46,0x4b),'imageFill':new ig['Image']('media/graphics/game/ui/bar-power-up.png'),'visible':!0x0,'index':-0x1,'duration':0x0,'init':function(_0x59a099,_0x2dcceb,_0x13aa80){
this['parent'](_0x59a099,_0x2dcceb,_0x13aa80);
_0x13aa80['visible']&&(this['visible']=_0x13aa80['visible']);
this['index']=_0x13aa80['index'];
this['animation']=new ig['Animation'](this['image'],0x1,[this['index']]);

},'update':function(){
if(!ig['game']['isPaused']){
switch(this['index']){
case STATUS_POWER_UP_SHIELD:this['duration']=this['imageFill']['width']*ig['game']['shieldCounter']/ ig['game']['shieldMax'];
0x0>=ig['game']['shieldMax']&&(this['duration']=0x0);
break;
case STATUS_POWER_UP_DOUBLE:this['duration']=this['imageFill']['width']*ig['game']['doubleCounter']/ ig['game']['doubleMax'];
0x0>=ig['game']['doubleMax']&&(this['duration']=0x0);
break;
case STATUS_POWER_UP_MAGNET:this['duration']=this['imageFill']['width']*ig['game']['magnetCounter']/ ig['game']['magnetMax'],0x0>=ig['game']['magnetMax']&&(this['duration']=0x0);

}0x0>=this['duration']||this['animation']['update']();

}
},'draw':function(){
if(!(0x0>=this['duration'])){
var _0x2cc887=ig['system']['context'];
_0x2cc887['save']();
_0x2cc887['translate'](this['pos']['x'],this['pos']['y']);
this['animation']['draw'](0x0,0x0);
_0x2cc887['restore']();
_0x2cc887['save']();
_0x2cc887['translate'](this['pos']['x']+9.5,this['pos']['y']+64.5);
_0x2cc887['scale'](this['duration']/this['imageFill']['width'],0x1);
this['imageFill']['draw'](0x0,0x0);
_0x2cc887['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.screen-run-gui')['requires']('impact.entity','game.entities.buttons.button','game.entities.gui.status-coin','game.entities.gui.status-distance','game.entities.gui.status-power-up')['defines'](function(){
ScreenRunGUI=ig['Entity']['extend']({
'imageStart':new ig['Image']('media/graphics/game/ui/btn-long-orange.png'),'imagePause':new ig['Image']('media/graphics/game/ui/button-pause.png'),'imageHeart':new ig['Image']('media/graphics/game/ui/indicator-heart.png'),'control':null,'boostRun':null,'buttonStart':null,'buttonPause':null,'statusCoin':null,'statusDistance':null,'statusPowerUp':null,'arrayStatusPowerUp':[],'arrayPowerUp':[],'arrayBoost':[],'buttonBlue':null,'buttonGreen':null,'buttonPink':null,'buttonRed':null,'buttonYellow':null,'init':function(_0x1bf12b,_0x20c95a,_0x5affc9){
this['parent'](_0x1bf12b,_0x20c95a,_0x5affc9);
console['log']('init\x20screen\x20run\x20gui');
this['control']=_0x5affc9['control'];
this['buttonStart']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['imageStart'],'title':_STRINGS['Game']['Start'],'cbClicked':this['startClicked']['bind'](this),'zIndex':this['zIndex']+0xc8,'isPauseButton':!0x0
});
this['buttonStart']['pos']['x']=0.5*(ig['system']['width']-this['buttonStart']['image']['width']);
this['buttonStart']['pos']['y']=ig['system']['height']-this['buttonStart']['image']['height']-0xa;
ig['game']['firstTime']||(this['windowUpgrade']=ig['game']['spawnEntity'](WindowUpgrade,0x0,0x0,{
'control':this['control'],'zIndex':this['zIndex']+0x64,'title':_STRINGS['Game']['Shop']
}));
this['statusCoin']=ig['game']['spawnEntity'](StatusCoin,0x0,0x0,{
'zIndex':this['zIndex']
});
this['buttonPause']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['imagePause'],'cbClicked':this['pauseClicked']['bind'](this),'visible':!0x1
});
this['buttonPause']['pos']['x']=ig['system']['width']-this['buttonPause']['image']['width']-0x5;
this['buttonPause']['pos']['y']=0x5;
this['statusDistance']=ig['game']['spawnEntity'](StatusDistance,0x0,0x0,{
'zIndex':this['zIndex'],'visible':!0x1
});
this['statusDistance']['pos']['x']=ig['system']['width']-this['statusCoin']['image']['width']-0x32-ig['game']['margin'];
this['statusDistance']['pos']['y']=ig['system']['height']-0x32;
this['statusDistance']['visibleV']=!0x1;
this['statusDistance']['visibleMax']=!0x1;
this['statusDistance']['visibleMonster']=!0x1;
this['statusDistance']['pos']['x']=ig['system']['width']-this['statusDistance']['imageDistance']['width']-0xa;
this['arrayStatusPowerUp']['push'](ig['game']['spawnEntity'](StatusPowerUp,0x0,0x0,{
'zIndex':this['zIndex'],'index':STATUS_POWER_UP_SHIELD
}));
this['arrayStatusPowerUp']['push'](ig['game']['spawnEntity'](StatusPowerUp,0x0,0x0,{
'zIndex':this['zIndex'],'index':STATUS_POWER_UP_DOUBLE
}));
this['arrayStatusPowerUp']['push'](ig['game']['spawnEntity'](StatusPowerUp,0x0,0x0,{
'zIndex':this['zIndex'],'index':STATUS_POWER_UP_MAGNET
}));
ig['game']['sortEntitiesDeferred']();
this['pauseClicked']();

},'pauseClicked':function(){
this['control']['status']==STATUS_RUNNING&&(this['windowPause']=ig['game']['spawnEntity'](WindowPause,0x0,0x0,{
'control':this['control'],'zIndex':this['zIndex']+0x64,'title':_STRINGS['Game']['Paused']
}));

},'startClicked':function(){
this['windowUpgrade']['closeWindow']();
this['control']['startGame']();

},'update':function(){
ig['game']['isPaused']||(this['parent'](),this['updatePowerUp']());

},'updatePowerUp':function(){
for(var _0x20511d=0x0,_0x339726=0x0;
_0x339726<this['arrayStatusPowerUp']['length'];
_0x339726++){
var _0x116ab7=this['arrayStatusPowerUp'][_0x339726];
_0x116ab7['pos']['x']=0.25*ig['game']['margin']+_0x20511d*_0x116ab7['image']['width']+0.25*_0x20511d*ig['game']['margin'];
_0x116ab7['pos']['y']=ig['game']['margin'];
0x0<_0x116ab7['duration']&&_0x20511d++;

}
},'kill':function(){
this['parent']();
this['boostRun']&&(this['boostRun']['pos']['y']=-0x3e8);
this['buttonStart']&&this['buttonStart']['kill']();

},'draw':function(){
this['parent']();
this['drawHeart']();

},'drawHeart':function(){
var _0x22f40e=ig['system']['context'];
_0x22f40e['save']();
_0x22f40e['translate'](0.5*(ig['system']['width']-ig['game']['currentHeart']*this['imageHeart']['width']-0xa*ig['game']['currentHeart']),0x3c);
for(var _0x3d82d7=0x0;
_0x3d82d7<ig['game']['currentHeart'];
_0x3d82d7++)this['imageHeart']['draw'](this['imageHeart']['width']*_0x3d82d7+0xa*_0x3d82d7,0x0);
_0x22f40e['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.hitbox')['requires']('impact.entity')['defines'](function(){
HitBox=ig['Entity']['extend']({
'control':null,'zIndex':ZINDEX_VFX_UG,'init':function(_0x59046e,_0x204fdb,_0xe4ba86){
this['parent'](_0x59046e,_0x204fdb,_0xe4ba86);
this['control']=_0xe4ba86['control'];

},'draw':function(){
this['parent']();
this['drawHitBoxSprite']();

},'drawHitBoxSprite':function(){
var _0x30db89=this['control']['spriteHero'];
if(null!=_0x30db89&&0x0!=ig['game']['hitBoxAlpha'])for(var _0x48045a=0x0;
_0x48045a<_0x30db89['hitBox']['length'];
_0x48045a++){
var _0x26987f=_0x30db89['hitBox'][_0x48045a],_0x6acdc3=ig['system']['context'];
_0x6acdc3['save']();
_0x6acdc3['fillStyle']='#FFFFFF';
_0x6acdc3['globalAlpha']=ig['game']['hitBoxAlpha'];
_0x6acdc3['fillRect'](_0x30db89['pos']['x']+_0x26987f['x'],_0x30db89['pos']['y']+_0x26987f['y'],_0x26987f['width'],_0x26987f['height']);
_0x6acdc3['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.window-result')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
WindowResult=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/ui/window-bg-setting.png'),'arrayImage':{
'buttonClose':new ig['Image']('media/graphics/game/ui/button-close.png'),'buttonBlue':new ig['Image']('media/graphics/game/ui/btn-long-green.png'),'iconCoin':new ig['Image']('media/graphics/game/ui/icon-coin.png')
},'title':'','startX':0x0,'startY':0x0,'control':null,'init':function(_0x288302,_0x1372b6,_0x3ed30f){
this['parent'](_0x288302,_0x1372b6,_0x3ed30f);
this['control']=_0x3ed30f['control'];
this['startX']=0.5*(ig['system']['width']-this['image']['width']);
this['startY']=0.5*(ig['system']['height']-this['image']['height'])+0x1e;
this['buttonMap']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonBlue'],'cbClicked':this['mapClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'title':_STRINGS['Game']['Home'],'titleFont':'noir-pro-bold','titleColor':'#041738'
});
this['buttonMap']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonBlue']['width'])-0x64;
this['buttonMap']['pos']['y']=this['startY']+0x136;
this['buttonRetry']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonBlue'],'cbClicked':this['retryClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'title':_STRINGS['Game']['Retry'],'titleFont':'noir-pro-bold','titleColor':'#041738'
});
this['buttonRetry']['pos']['x']=0.5*(ig['system']['width']-this['arrayImage']['buttonBlue']['width'])+0x64;
this['buttonRetry']['pos']['y']=this['startY']+0x136;
ig['game']['sortEntitiesDeferred']();
_0x288302=0x2/ ig['system']['tick'];
this['sessionCoinFactor']=Math['ceil'](ig['game']['coinCounter']/_0x288302);
this['sessionDistanceFactor']=Math['ceil'](ig['game']['distanceCounter']/_0x288302);
this['sessionEnemyFactor']=Math['ceil'](ig['game']['enemyCounter']/_0x288302);

},'clickedRed':function(){

},'clickedBlue':function(){

},'clickedPink':function(){

},'clickedGreen':function(){

},'clickedYellow':function(){

},'closeClicked':function(){
window['setTimeout'](function(){
this['killAll']();
this['kill']();

}['bind'](this),0xc8);

},'mapClicked':function(){
window['setTimeout'](function(){
this['killAll']();
ig['game']['director']['loadLevel'](0x1);

}['bind'](this),0xc8);

},'killAll':function(){
this['buttonClose']&&this['buttonClose']['kill']();
this['buttonRetry']&&this['buttonRetry']['kill']();
this['buttonMap']&&this['buttonMap']['kill']();

},'retryClicked':function(){
window['setTimeout'](function(){
this['killAll']();
ig['game']['director']['reloadLevel']();

}['bind'](this),0xc8);

},'draw':function(){
this['parent']();
this['drawCover']();
this['drawBG']();
this['drawText']();
this['drawNote']();

},'drawCover':function(){
var _0x23a109=ig['system']['context'];
_0x23a109['save']();
_0x23a109['fillStyle']='#000000';
_0x23a109['globalAlpha']=0.5;
_0x23a109['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x23a109['restore']();

},'drawBG':function(){
var _0x18a700=ig['system']['context'];
_0x18a700['save']();
_0x18a700['translate'](this['startX'],this['startY']);
this['image']['draw'](0x0,0x0);
_0x18a700['restore']();

},'drawText':function(){
var _0x38451c=ig['system']['context'];
_0x38451c['save']();
_0x38451c['translate'](0.5*ig['system']['width'],this['startY']+0x37);
_0x38451c['fillStyle']='#FFFFFF';
_0x38451c['font']='50px\x20noir-pro-medium';
_0x38451c['textAlign']='center';
_0x38451c['fillText'](this['title'],0x0,0x0);
_0x38451c['restore']();

},'update':function(){
this['parent']();
this['sessionDistanceCounter']<ig['game']['distanceCounter']&&(this['sessionDistanceCounter']+=this['sessionDistanceFactor'],this['sessionDistanceCounter']>ig['game']['distanceCounter']&&(this['sessionDistanceCounter']=ig['game']['distanceCounter']));
this['sessionCoinCounter']<ig['game']['coinCounter']&&(this['sessionCoinCounter']+=this['sessionCoinFactor'],this['sessionCoinCounter']>ig['game']['coinCounter']&&(this['sessionCoinCounter']=ig['game']['coinCounter']));
this['sessionEnemyCounter']<ig['game']['enemyCounter']&&(this['sessionEnemyCounter']+=this['sessionEnemyFactor'],this['sessionEnemyCounter']>ig['game']['enemyCounter']&&(this['sessionEnemyCounter']=ig['game']['enemyCounter']));

},'sessionDistanceCounter':0x0,'sessionCoinCounter':0x0,'sessionEnemyCounter':0x0,'sessionDistanceFactor':0x1,'sessionCoinFactor':0x1,'sessionEnemyFactor':0x1,'drawNote':function(){
var _0x41f5cf=ig['system']['context'];
_0x41f5cf['save']();
_0x41f5cf['translate'](this['startX'],this['startY']);
_0x41f5cf['font']='24px\x20noir-pro-medium';
_0x41f5cf['textAlign']='left';
_0x41f5cf['fillStyle']='#FFFFFF';
_0x41f5cf['fillText'](_STRINGS['Game']['Distance'],0x4b,0x96);
_0x41f5cf['textAlign']='right';
_0x41f5cf['fillStyle']='#FFFFFF';
_0x41f5cf['fillText'](this['sessionDistanceCounter']+'\x20M',0x15e,0x96);
_0x41f5cf['textAlign']='left';
_0x41f5cf['fillStyle']='#FFFFFF';
_0x41f5cf['fillText'](_STRINGS['Game']['Coins'],0x4b,0xb9);
_0x41f5cf['textAlign']='right';
_0x41f5cf['fillStyle']='#FFFFFF';
_0x41f5cf['fillText'](this['sessionCoinCounter']+'\x20\x20\x20\x20',0x159,0xb9);
this['arrayImage']['iconCoin']['draw'](0x140,0xa0);
_0x41f5cf['textAlign']='left';
_0x41f5cf['fillStyle']='#FFFFFF';
_0x41f5cf['fillText'](_STRINGS['Game']['Obstacle'],0x4b,0xdc);
_0x41f5cf['textAlign']='right';
_0x41f5cf['fillStyle']='#FFFFFF';
_0x41f5cf['fillText'](this['sessionEnemyCounter'],0x15e,0xdc);
_0x41f5cf['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.window-pause')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
WindowPause=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/ui/window-bg.png'),'arrayImage':{
'buttonClose':new ig['Image']('media/graphics/game/ui/button-close.png'),'buttonGreen':new ig['Image']('media/graphics/game/ui/btn-long-green.png'),'buttonOrange':new ig['Image']('media/graphics/game/ui/btn-long-orange.png')
},'title':'','startX':0x0,'startY':0x0,'control':null,'init':function(_0xf30f25,_0x2d07c8,_0xeb9c99){
this['parent'](_0xf30f25,_0x2d07c8,_0xeb9c99);
this['startX']=0.5*(ig['system']['width']-this['image']['width']);
this['startY']=0.5*(ig['system']['height']-this['image']['height']);
this['buttonClose']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonClose'],'cbClicked':this['closeWindow']['bind'](this),'zIndex':this['zIndex']+0xa,'isPauseButton':!0x0
});
this['buttonClose']['pos']['x']=this['startX']+this['image']['width']-this['arrayImage']['buttonClose']['width']-0x5;
this['buttonClose']['pos']['y']=this['startY']+0x5;
this['buttonBGM']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonGreen'],'cbClicked':this['bgmClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'title':_STRINGS['Game']['BGMON'],'titleColor':'#FFFFFF','isPauseButton':!0x0
});
this['buttonSFX']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonGreen'],'cbClicked':this['sfxClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'title':_STRINGS['Game']['SFXON'],'titleColor':'#FFFFFF','isPauseButton':!0x0
});
this['isSetting']?(this['buttonBGM']['pos']['x']=0.5*ig['system']['width']-0.5*this['buttonBGM']['image']['width'],this['buttonBGM']['pos']['y']=this['startY']+0x64+0x32-0x5,this['buttonSFX']['pos']['x']=0.5*ig['system']['width']-0.5*this['buttonBGM']['image']['width'],this['buttonSFX']['pos']['y']=this['startY']+0xb4+0x4b-0xa):(this['buttonMap']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonGreen'],'cbClicked':this['homeClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'title':_STRINGS['Game']['Home'],'titleColor':'#FFFFFF','isPauseButton':!0x0,'isSingleClick':!0x0
}),this['buttonRetry']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonGreen'],'cbClicked':this['retryClicked']['bind'](this),'zIndex':this['zIndex']+0xa,'title':_STRINGS['Game']['Retry'],'titleColor':'#FFFFFF','isPauseButton':!0x0
}),this['buttonBGM']['pos']['x']=0.5*ig['system']['width']-0.5*this['buttonBGM']['image']['width'],this['buttonBGM']['pos']['y']=this['startY']+0x64-0x5,this['buttonSFX']['pos']['x']=0.5*ig['system']['width']-0.5*this['buttonBGM']['image']['width'],this['buttonSFX']['pos']['y']=this['startY']+0xb4-0xa);
this['buttonMap']&&(this['buttonMap']['pos']['x']=0.5*ig['system']['width']-0.5*this['buttonBGM']['image']['width']);
this['buttonMap']&&(this['buttonMap']['pos']['y']=this['startY']+0x104-0xf);
this['buttonRetry']&&(this['buttonRetry']['pos']['x']=0.5*ig['system']['width']-0.5*this['buttonBGM']['image']['width']);
this['buttonRetry']&&(this['buttonRetry']['pos']['y']=this['startY']+0x154-0x14);
ig['game']['sortEntitiesDeferred']();
ig['game']['isPaused']=!0x0;
this['control']['pauseAll']();
'muted'==ig['game']['load']('bgmVolume')?(this['buttonBGM']['title']=_STRINGS['Game']['BGMOFF'],this['buttonBGM']['target']=this['arrayImage']['buttonOrange'],ig['game']['save']('bgmVolume','muted')):(this['buttonBGM']['title']=_STRINGS['Game']['BGMON'],this['buttonBGM']['target']=this['arrayImage']['buttonGreen'],ig['game']['save']('bgmVolume','unmuted'));
'muted'==ig['game']['load']('sfxVolume')?(this['buttonSFX']['title']=_STRINGS['Game']['SFXOFF'],this['buttonSFX']['target']=this['arrayImage']['buttonOrange'],ig['game']['save']('sfxVolume','muted')):(this['buttonSFX']['title']=_STRINGS['Game']['SFXON'],this['buttonSFX']['target']=this['arrayImage']['buttonGreen'],ig['game']['save']('sfxVolume','unmuted'));

},'bgmClicked':function(){
console['log']('bgm\x20clicked');
'BGM\x20ON'==this['buttonBGM']['title']?(this['buttonBGM']['title']=_STRINGS['Game']['BGMOFF'],this['buttonBGM']['target']=this['arrayImage']['buttonOrange'],ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['game']['save']('bgmVolume','muted')):(this['buttonBGM']['title']=_STRINGS['Game']['BGMON'],this['buttonBGM']['target']=this['arrayImage']['buttonGreen'],ig['soundHandler']['bgmPlayer']['volume'](0.25),ig['game']['save']('bgmVolume','unmuted'));

},'sfxClicked':function(){
console['log']('sfx\x20clicked');
'SFX\x20ON'==this['buttonSFX']['title']?(this['buttonSFX']['title']=_STRINGS['Game']['SFXOFF'],this['buttonSFX']['target']=this['arrayImage']['buttonOrange'],ig['soundHandler']['sfxPlayer']['volume'](0x0),ig['game']['save']('sfxVolume','muted')):(this['buttonSFX']['title']=_STRINGS['Game']['SFXON'],this['buttonSFX']['target']=this['arrayImage']['buttonGreen'],ig['soundHandler']['sfxPlayer']['volume'](0.15),ig['game']['save']('sfxVolume','unmuted'));

},'homeClicked':function(){
window['setTimeout'](function(){
this['killAll']();
ig['game']['director']['loadLevel'](0x1);

}['bind'](this),0xc8);

},'retryClicked':function(){
window['setTimeout'](function(){
this['killAll']();
ig['game']['director']['reloadLevel']();

}['bind'](this),0xc8);

},'killAll':function(){
this['buttonClose']&&this['buttonClose']['kill']();
this['buttonRetry']&&this['buttonRetry']['kill']();
this['buttonMap']&&this['buttonMap']['kill']();
this['buttonBGM']&&this['buttonBGM']['kill']();
this['buttonSFX']&&this['buttonSFX']['kill']();

},'closeWindow':function(){
window['setTimeout'](function(){
this['killAll']();
this['kill']();
ig['game']['isPaused']=!0x1;
this['control']['unpauseAll']();

}['bind'](this),0xc8);

},'draw':function(){
this['parent']();
this['drawCover']();
this['drawBG']();
this['drawText']();

},'drawCover':function(){
var _0x9370e=ig['system']['context'];
_0x9370e['save']();
_0x9370e['fillStyle']='#000000';
_0x9370e['globalAlpha']=0.5;
_0x9370e['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x9370e['restore']();

},'drawBG':function(){
var _0x2a5fe3=ig['system']['context'];
_0x2a5fe3['save']();
_0x2a5fe3['translate'](this['startX'],this['startY']);
this['image']['draw'](0x0,0x0);
_0x2a5fe3['restore']();

},'drawText':function(){
var _0x3160ec=ig['system']['context'];
_0x3160ec['save']();
_0x3160ec['translate'](0.5*ig['system']['width'],this['startY']+0x32);
_0x3160ec['fillStyle']='#FFFFFF';
_0x3160ec['font']='40px\x20noir-pro-medium';
_0x3160ec['textAlign']='center';
_0x3160ec['fillText'](this['title'],0x0,0x0);
_0x3160ec['strokeStyle']='#FFFFFF';
_0x3160ec['lineWidth']=0x1;
_0x3160ec['strokeText'](this['title'],0x0,0x0);
_0x3160ec['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.warning')['requires']('impact.entity')['defines'](function(){
Warning=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/ui/warning.png'),'control':null,'zIndex':ZINDEX_UI,'scale':0.5,'scaleTarget':0.6,'init':function(_0x145c1b,_0x50970f,_0x19dbba){
this['parent'](_0x145c1b,_0x50970f,_0x19dbba);
this['tween']({
'scale':this['scaleTarget']
},0.2,{
'loop':ig['Tween']['Loop']['Reverse']
})['start']();

},'duration':0x3,'update':function(){
ig['game']['isPaused']||(this['parent'](),this['updateDuration']());

},'updateDuration':function(){
0x0<this['duration']&&(this['duration']-=ig['system']['tick'],0x0>=this['duration']&&(this['duration']=0x3,this['killCB']&&this['killCB'](this),this['kill']()));

},'draw':function(){
this['parent']();
this['drawImage']();

},'drawImage':function(){
if(this['image']){
var _0x1321da=ig['system']['context'];
_0x1321da['save']();
_0x1321da['translate'](this['pos']['x'],this['pos']['y']);
_0x1321da['scale'](this['scale'],this['scale']);
this['image']['draw'](-0.5*this['image']['width'],-0.5*this['image']['height']);
_0x1321da['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bullets.bullet')['requires']('impact.entity')['defines'](function(){
Bullet=ig['Entity']['extend']({
'zIndex':ZINDEX_VFX_BG,'hitBox':null,'distance':0x0,'speed':0x5,'directionAngle':0x0,'image':new ig['Image']('media/graphics/game/vfx/bullet.png'),'newPos':null,'isBullet':!0x0,'scale':{
'x':0x1,'y':0x1
},'init':function(_0x2de4c2,_0x3e6954,_0x54427b){
this['parent'](_0x2de4c2,_0x3e6954,_0x54427b);
this['newPos']={
'x':0x0,'y':0x0
};
this['hitBox']=_0x54427b['hitBox'];

},'updateDirection':function(){
this['distance']+=this['speed'];
this['newPos']['x']=Math['cos'](this['directionAngle']*Math['PI']/0xb4)*this['distance'];
this['newPos']['y']=Math['sin'](this['directionAngle']*Math['PI']/0xb4)*this['distance'];
this['scale']?(this['hitBox'][0x0]['x']=this['newPos']['x']-0.5*this['image']['width']*this['scale']['x'],this['hitBox'][0x0]['y']=this['newPos']['y']-0.5*this['image']['height']*this['scale']['y']):(this['hitBox'][0x0]['x']=this['newPos']['x']-0.5*this['image']['width'],this['hitBox'][0x0]['y']=this['newPos']['y']-0.5*this['image']['height']);

},'draw':function(){
this['parent']();
this['drawImage']();
this['drawHitBox']();

},'drawImage':function(){
if(this['image']){
var _0x47d01d=ig['system']['context'];
_0x47d01d['save']();
_0x47d01d['translate'](this['pos']['x']+this['newPos']['x'],this['pos']['y']+this['newPos']['y']);
this['imageRotation']&&_0x47d01d['rotate'](this['imageRotation']*Math['PI']/0xb4);
this['scale']&&_0x47d01d['scale'](this['scale']['x'],this['scale']['y']);
this['image']['draw'](-0.5*this['image']['width']*this['scale']['x'],-0.5*this['image']['height']*this['scale']['y']);
_0x47d01d['restore']();

}
},'drawHitBox':function(){
if(this['hitBox']&&0x0!=ig['game']['hitBoxAlpha'])for(var _0x4bd661=0x0;
_0x4bd661<this['hitBox']['length'];
_0x4bd661++){
var _0x1512cb=this['hitBox'][_0x4bd661],_0x47be1d=ig['system']['context'];
_0x47be1d['save']();
_0x47be1d['fillStyle']='#FFFFFF';
_0x47be1d['globalAlpha']=ig['game']['hitBoxAlpha'];
_0x47be1d['fillRect'](this['pos']['x']+_0x1512cb['x'],this['pos']['y']+_0x1512cb['y'],_0x1512cb['width'],_0x1512cb['height']);
_0x47be1d['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.collectibles.collectible')['requires']('impact.entity')['defines'](function(){
Collectible=ig['Entity']['extend']({
'zIndex':ZINDEX_COLLECTIBLE,'hitBox':null,'scale':{
'x':0x1,'y':0x1
},'visible':!0x0,'isMagnetized':!0x1,'distance':0x0,'speed':0x5,'directionAngle':0x0,'init':function(_0x4d6f53,_0x1f2ab8,_0x18faf5){
this['parent'](_0x4d6f53,_0x1f2ab8,_0x18faf5);

},'update':function(){
ig['game']['isPaused']||(this['parent'](),this['updateMagnetized']());

},'originalPos':null,'updateMagnetized':function(){
this['isMagnetized']&&(this['distance']+=this['speed'],this['speed']++,this['pos']['x']=this['originalPos']['x']+Math['cos'](this['directionAngle']*Math['PI']/0xb4)*this['distance'],this['pos']['y']=this['originalPos']['y']+Math['sin'](this['directionAngle']*Math['PI']/0xb4)*this['distance']);

},'draw':function(){
this['parent']();
this['drawHitBox']();

},'drawHitBox':function(){
if(this['hitBox']&&0x0!=ig['game']['hitBoxAlpha'])for(var _0x4a20e3=0x0;
_0x4a20e3<this['hitBox']['length'];
_0x4a20e3++){
var _0x309af7=this['hitBox'][_0x4a20e3],_0x55143f=ig['system']['context'];
_0x55143f['save']();
_0x55143f['fillStyle']='#FFFFFF';
_0x55143f['globalAlpha']=ig['game']['hitBoxAlpha'];
_0x55143f['fillRect'](this['pos']['x']+_0x309af7['x'],this['pos']['y']+_0x309af7['y'],_0x309af7['width'],_0x309af7['height']);
_0x55143f['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.collectibles.coin')['requires']('impact.entity','game.entities.collectibles.collectible')['defines'](function(){
Coin=Collectible['extend']({
'zIndex':ZINDEX_COLLECTIBLE,'animSheet':new ig['AnimationSheet']('media/graphics/game/collectible/coin.png',0x2b,0x2c),'coinScale':0.6,'init':function(_0x788eb1,_0x791c79,_0x4f1c63){
this['parent'](_0x788eb1,_0x791c79,_0x4f1c63);
this['addAnim']('idle',0.02,[0x0]);
this['currentAnim']=this['anims']['idle'];
this['hitBox']=[{
'x':-0x19*this['coinScale'],'y':-0x3c*this['coinScale']+0x3,'width':0x32*this['coinScale'],'height':0x32*this['coinScale']
}];

},'draw':function(){
if(this['visible']){
var _0x2cc8dd=ig['system']['context'];
_0x2cc8dd['save']();
_0x2cc8dd['translate'](this['pos']['x'],this['pos']['y']-0xa+ig['game']['cameraY']);
_0x2cc8dd['scale'](this['coinScale'],this['coinScale']);
this['currentAnim']['draw'](-0.5*this['animSheet']['width'],-this['animSheet']['height']);
_0x2cc8dd['restore']();
this['drawHitBox']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.collectibles.power-up')['requires']('impact.entity','game.entities.collectibles.collectible')['defines'](function(){
PowerUp=Collectible['extend']({
'zIndex':ZINDEX_COLLECTIBLE,'animSheet':new ig['AnimationSheet']('media/graphics/game/collectible/power-up.png',0x4b,0x4b),'init':function(_0x3c156d,_0x5e47ac,_0x4b37b4){
this['parent'](_0x3c156d,_0x5e47ac,_0x4b37b4);
switch(_0x4b37b4['title']){
case POWER_UP_SHIELD:this['addAnim']('idle',0x1,[0x0]);
break;
case POWER_UP_DOUBLE:this['addAnim']('idle',0x1,[0x1]);
break;
case POWER_UP_MAGNET:this['addAnim']('idle',0x1,[0x2]);

}this['currentAnim']=this['anims']['idle'];
this['hitBox']=[{
'x':-0x28*ig['game']['defaultScale']/ ig['game']['rrsvScale'],'y':-0x28*ig['game']['defaultScale']/ ig['game']['rrsvScale'],'width':0x50*ig['game']['defaultScale']/ ig['game']['rrsvScale'],'height':0x50*ig['game']['defaultScale']/ ig['game']['rrsvScale']
}];

},'update':function(){
ig['game']['isPaused']||this['parent']();

},'draw':function(){
var _0x84fd46=ig['system']['context'];
_0x84fd46['save']();
_0x84fd46['translate'](this['pos']['x'],this['pos']['y']+ig['game']['cameraY']);
_0x84fd46['scale'](0x1,0x1);
this['currentAnim']['draw'](-37.5,-37.5);
_0x84fd46['restore']();
this['drawHitBox']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.obstacles.obstacle')['requires']('impact.entity')['defines'](function(){
Obstacle=ig['Entity']['extend']({
'zIndex':ZINDEX_OBSTACLE,'hitBox':null,'init':function(_0x368aea,_0x1ca36a,_0x1d49b9){
this['parent'](_0x368aea,_0x1ca36a,_0x1d49b9);

},'draw':function(){
this['parent']();
this['drawHitBox']();

},'drawHitBox':function(){
if(this['hitBox']&&0x0!=ig['game']['hitBoxAlpha'])for(var _0x84aae4=0x0;
_0x84aae4<this['hitBox']['length'];
_0x84aae4++){
var _0x27b3ec=this['hitBox'][_0x84aae4],_0x2a38d7=ig['system']['context'];
_0x2a38d7['save']();
_0x2a38d7['fillStyle']='#FFFFFF';
_0x2a38d7['globalAlpha']=ig['game']['hitBoxAlpha'];
_0x2a38d7['fillRect'](this['pos']['x']+_0x27b3ec['x'],this['pos']['y']+_0x27b3ec['y'],_0x27b3ec['width'],_0x27b3ec['height']);
_0x2a38d7['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.obstacles.drill')['requires']('impact.entity','game.entities.obstacles.obstacle')['defines'](function(){
Drill=Obstacle['extend']({
'init':function(_0x3bac5a,_0x5c27c1,_0x16e0de){
this['parent'](_0x3bac5a,_0x5c27c1,_0x16e0de);
this['hitBox']=[{
'x':-0x14,'y':-0x5a,'width':0x28,'height':0x5a
}];

},'counterY':0x0,'factorY':0.2,'limitY':0xa,'draw':function(){
var _0x2f7829=ig['system']['context'];
_0x2f7829['save']();
_0x2f7829['restore']();
this['drawHitBox']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.vfx')['requires']('impact.entity')['defines'](function(){
VFX=ig['Entity']['extend']({
'duration':-0x1,'arrayContainer':null,'visible':!0x0,'target':null,'moveable':!0x0,'init':function(_0x3ace74,_0x2b74ea,_0xe00863){
this['parent'](_0x3ace74,_0x2b74ea,_0xe00863);
this['duration']=_0xe00863['duration'];
this['arrayContainer']=_0xe00863['arrayContainer'];
this['target']=_0xe00863['target'];

},'activated':!0x1,'update':function(){
if(!ig['game']['isPaused']&&(this['parent'](),this['target']&&(this['activated']=!0x0,this['pos']['x']=this['target']['pos']['x'],this['pos']['y']=this['target']['pos']['y']-0x4b),this['activated']&&this['target']['_killed']&&(this['duration']=0x0),0x0<this['duration']&&this['duration']--,0x0==this['duration']&&(this['kill'](),this['arrayContainer']))){
var _0x5314fa=this['arrayContainer']['indexOf'](this);
this['arrayContainer']['splice'](_0x5314fa,0x1);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.coin-vertical')['requires']('impact.entity','game.entities.vfx.vfx')['defines'](function(){
CoinVertical=VFX['extend']({
'zIndex':ZINDEX_VFX_UG,'animSheet':new ig['AnimationSheet']('media/graphics/game/vfx/coin-vertical.png',0x44,0x18f),'init':function(_0x27a7b9,_0x49bfdb,_0x6a8294){
this['parent'](_0x27a7b9,_0x49bfdb,_0x6a8294);
this['addAnim']('idle',0.1,[0x0,0x1,0x2,0x3],!0x1);
this['currentAnim']=this['anims']['idle'];

},'draw':function(){
var _0x57e944=ig['system']['context'];
_0x57e944['save']();
_0x57e944['translate'](this['pos']['x'],this['pos']['y']);
_0x57e944['scale'](ig['game']['defaultScale'],ig['game']['defaultScale']);
this['currentAnim']['draw'](-0.5*this['animSheet']['width'],-this['animSheet']['height']);
_0x57e944['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.coin-center')['requires']('impact.entity','game.entities.vfx.vfx','game.entities.vfx.coin-vertical')['defines'](function(){
CoinCenter=VFX['extend']({
'zIndex':ZINDEX_VFX_UG,'animSheet':new ig['AnimationSheet']('media/graphics/game/vfx/coin-center.png',0x4b,0x4b),'init':function(_0x18b980,_0x2c3558,_0x53dc26){
this['parent'](_0x18b980,_0x2c3558,_0x53dc26);
this['addAnim']('idle',0.1,[0x1,0x2,0x3],!0x1);
this['currentAnim']=this['anims']['idle'];

},'update':function(){
ig['game']['isPaused']||(this['parent'](),0x0<this['duration']&&this['duration']--);

},'draw':function(){
var _0x304d79=ig['system']['context'];
_0x304d79['save']();
_0x304d79['translate'](this['pos']['x'],this['pos']['y']);
_0x304d79['scale'](ig['game']['defaultScale'],ig['game']['defaultScale']);
this['currentAnim']['draw'](-0.5*this['animSheet']['width'],-0.5*this['animSheet']['height']);
_0x304d79['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.hero-shield')['requires']('impact.entity','game.entities.vfx.vfx')['defines'](function(){
HeroShield=VFX['extend']({
'zIndex':ZINDEX_VFX_UG,'innerImage':new ig['AnimationSheet']('media/graphics/game/vfx/hero-shield.png',0xd5,0xd4),'innerAnimation':null,'init':function(_0x22f186,_0x3304b1,_0x1ee3ba){
this['parent'](_0x22f186,_0x3304b1,_0x1ee3ba);
this['innerAnimation']=new ig['Animation'](this['innerImage'],0.1,[0x0]);

},'scaleCounter':0x1,'scaleFactor':0.005,'scaleCounter1':0x1,'scaleFactor1':0.003,'update':function(){
ig['game']['isPaused']||(this['innerAnimation']['update'](),this['scaleCounter']+=this['scaleFactor'],this['scaleCounter1']+=this['scaleFactor1'],1.1<=this['scaleCounter']?this['scaleFactor']=-0x1*Math['abs'](this['scaleFactor']):0x1>=this['scaleCounter']&&(this['scaleFactor']=0x1*Math['abs'](this['scaleFactor'])),1.1<=this['scaleCounter1']?this['scaleFactor1']=-0x1*Math['abs'](this['scaleFactor1']):0x1>=this['scaleCounter1']&&(this['scaleFactor1']=0x1*Math['abs'](this['scaleFactor1'])));

},'draw':function(){
if(!(0x0>=ig['game']['shieldCounter']||this['control']['isRushing'])){
var _0x40769e=ig['system']['context'];
_0x40769e['save']();
_0x40769e['translate'](this['pos']['x'],this['pos']['y']);
this['innerAnimation']['draw'](-0.5*this['innerImage']['width'],-0.5*this['innerImage']['height']);
_0x40769e['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.explosion')['requires']('impact.entity','game.entities.vfx.vfx')['defines'](function(){
Explosion=VFX['extend']({
'zIndex':ZINDEX_VFX_UG,'animSheet':new ig['AnimationSheet']('media/graphics/game/vfx/explosion.png',0x118,0x113),'init':function(_0x26444e,_0x5ea3a1,_0x40345c){
this['parent'](_0x26444e,_0x5ea3a1,_0x40345c);
this['addAnim']('idle',0.1,[0x0,0x1,0x2,0x3,0x4,0x5],!0x0);
this['currentAnim']=this['anims']['idle'];
_0x40345c['scaleCounter']&&(this['scaleCounter']=_0x40345c['scaleCounter']);

},'update':function(){
ig['game']['isPaused']||(this['parent'](),0x0<this['alphaCounter']&&(this['alphaCounter']-=0.01));

},'scaleCounter':0x1,'alphaCounter':0x1,'draw':function(){
var _0x1f0a0b=ig['system']['context'];
_0x1f0a0b['save']();
_0x1f0a0b['translate'](this['pos']['x'],this['pos']['y']);
_0x1f0a0b['globalAlpha']=this['alphaCounter'];
_0x1f0a0b['scale'](this['scaleCounter'],this['scaleCounter']);
this['currentAnim']['draw'](-0.5*this['animSheet']['width'],-0.5*this['animSheet']['width']);
_0x1f0a0b['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.spark-object')['requires']('impact.entity','game.entities.vfx.vfx')['defines'](function(){
SparkObject=VFX['extend']({
'image':new ig['AnimationSheet']('media/graphics/game/vfx/particle.png',0x75,0x77),'animation':null,'radianDirection':0x0,'distanceCounter':0x0,'distanceFactor':0x2,'alphaCounter':0x1,'alphaFactor':0.03,'scaleCounter':0x0,'scaleFactor':0.01,'posX':0x0,'posY':0x0,'movement':'','speedUp':0x5,'init':function(_0x910e1b,_0x2c5db8,_0x4af2ac){
this['parent'](_0x910e1b,_0x2c5db8,_0x4af2ac);
_0x4af2ac['index']||(_0x4af2ac['index']=SPARK_BLUE_STAR);
_0x4af2ac['movement']&&(this['movement']=_0x4af2ac['movement']);
this['radianDirection']=0x168*Math['random']()*Math['PI']/0xb4;
switch(this['movement']){
case SPARK_STATIC:this['alphaCounter']=0x1;
this['alphaFactor']=0.05;
this['scaleCounter']=0x0;
this['scaleFactor']=0.05;
this['distanceFactor']=0x2;
this['animation']=new ig['Animation'](this['image'],0x1,[_0x4af2ac['index']]);
break;
default:this['alphaCounter']=0x1,this['alphaFactor']=0.03,this['scaleCounter']=0x0,this['scaleFactor']=0.05,this['distanceFactor']=0x2,this['animation']=new ig['Animation'](this['image'],0x1,[_0x4af2ac['index']]);

}
},'update':function(){
ig['game']['isPaused']||(this['movement']==SPARK_UP?this['posY']-=Math['random']()*this['distanceFactor']+this['distanceFactor']:this['movement']==SPARK_SPARK&&(this['distanceCounter']+=this['distanceFactor'],this['posX']=this['distanceCounter']*Math['cos'](this['radianDirection']),this['posY']=this['distanceCounter']*Math['sin'](this['radianDirection'])),this['animation']['update'](),this['alphaCounter']-=this['alphaFactor'],this['scaleCounter']+=this['scaleFactor'],0x0>=this['alphaCounter']&&this['kill']());

},'draw':function(){
var _0x182d05=ig['system']['context'];
_0x182d05['save']();
_0x182d05['translate'](this['pos']['x']+this['posX'],this['pos']['y']+this['posY']);
_0x182d05['scale'](this['scaleCounter'],this['scaleCounter']);
_0x182d05['globalAlpha']=this['alphaCounter'];
this['animation']['draw'](-0.5*this['image']['width'],-0.5*this['image']['width']);
_0x182d05['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.spark')['requires']('impact.entity','game.entities.vfx.vfx','game.entities.vfx.spark-object')['defines'](function(){
Spark=VFX['extend']({
'zIndex':ZINDEX_VFX_UG,'sparkCounter':0x3,'sparkMax':0x3,'index':-0x1,'movement':'','init':function(_0x3a85e8,_0x420e29,_0x4dd8a6){
this['parent'](_0x3a85e8,_0x420e29,_0x4dd8a6);
this['zIndex']=_0x4dd8a6['zIndex'];
this['sparkCounter']=this['sparkMax']=0x2;
_0x4dd8a6['index']&&(this['index']=_0x4dd8a6['index']);
_0x4dd8a6['movement']&&(this['movement']=_0x4dd8a6['movement']);
_0x4dd8a6['sparkMax']&&(this['sparkCounter']=this['sparkMax']=_0x4dd8a6['sparkMax']);

},'update':function(){
if(!ig['game']['isPaused']&&this['visible']&&(this['parent'](),0x0<this['sparkCounter']&&this['sparkCounter']--,0x0==this['sparkCounter'])){
this['sparkCounter']=this['sparkMax'];
var _0x4a189f=this['pos']['x'];
this['movement']==SPARK_UP&&(_0x4a189f=_0x4a189f+0xc8*Math['random']()-0x64);
ig['game']['spawnEntity'](SparkObject,_0x4a189f,this['pos']['y'],{
'index':this['index'],'zIndex':this['zIndex'],'movement':this['movement']
});
ig['game']['sortEntitiesDeferred']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.attention')['requires']('impact.entity')['defines'](function(){
Attention=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/vfx/attention.png'),'zIndex':ZINDEX_UI,'init':function(_0x3a9922,_0x37bcb7,_0x283dc3){
this['parent'](_0x3a9922,_0x37bcb7,_0x283dc3);
ig['game']['sortEntitiesDeferred']();

},'scaleCounter':0x1,'angleCounter':0x0,'counter':0x5,'update':function(){
ig['game']['isPaused']||(this['parent'](),0x1==this['scaleCounter']?(this['scaleCounter']=0x1,this['angleCounter']=0x1e):(this['scaleCounter']=0.5,this['angleCounter']=0x0),this['counter']--,0x0>=this['counter']&&this['kill']());

},'draw':function(){
var _0x4e6d37=ig['system']['context'];
_0x4e6d37['save']();
_0x4e6d37['translate'](this['pos']['x'],this['pos']['y']);
_0x4e6d37['scale'](this['scaleCounter'],this['scaleCounter']);
_0x4e6d37['rotate'](this['angleCounter']*Math['PI']/0xb4);
this['image']['draw'](-0.5*this['image']['width'],-0.5*this['image']['height']);
_0x4e6d37['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controls.run-helper')['requires']('impact.entity','game.entities.collectibles.coin','game.entities.collectibles.power-up','game.entities.obstacles.drill','game.entities.vfx.coin-center','game.entities.vfx.coin-vertical','game.entities.vfx.hero-shield','game.entities.vfx.explosion','game.entities.vfx.spark','game.entities.vfx.attention')['defines'](function(){
RunHelper=ig['Entity']['extend']({
'arrayCollectible':[],'arrayObstacle':[],'arrayVFX':[],'arrayPlatformDesign':[],'arrayPlatform':[],'distance':0x32,'init':function(_0x323bb5,_0x221293,_0x27bb68){
this['parent'](_0x323bb5,_0x221293,_0x27bb68);

},'prepareFlat':function(){
for(;
0x0<this['distance']&&!(this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['getFlat']()),this['distance']-=ig['system']['width']/0x50,0x0>=this['distance']);
);

},'prepareSingleFlat':function(){
for(;
0x0<this['distance']&&!(this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['getSingleFlat']()),this['distance']-=ig['system']['width']/0x50,0x0>=this['distance']);
);

},'preparePlatform':function(){
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternSimple'](this['getFlat'](),-0x1));
this['distance']-=ig['system']['width']/0x50;
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternSimple'](this['getFlat'](),-0x1));
this['distance']-=ig['system']['width']/0x50;
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternSimple'](this['getFlat'](),-0x1));
this['distance']-=ig['system']['width']/0x50;
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternSimple'](this['getFlat'](),-0x1));
this['distance']-=ig['system']['width']/0x50;
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternSimple'](this['getFlat'](),-0x1));
this['distance']-=ig['system']['width']/0x50;
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternNoObstacle'](this['getFlat'](),-0x1));
this['distance']-=ig['system']['width']/0x50;
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternNoObstacle'](this['getFlat'](),-0x1));
this['distance']-=ig['system']['width']/0x50;
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternNoObstacle'](this['getFlat'](),-0x1));
this['distance']-=ig['system']['width']/0x50;
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternNoObstacle'](this['getFlat'](),-0x1));
this['distance']-=ig['system']['width']/0x50;
this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternNoObstacle'](this['getFlat'](),-0x1));
for(this['distance']-=ig['system']['width']/0x50;
0x0<this['distance']&&!(this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPatternObstacle'](this['getFlat'](),-0x1)),this['distance']-=ig['system']['width']/0x50,this['arrayPlatformDesign']=this['arrayPlatformDesign']['concat'](this['setPattern'](this['getFlat'](),-0x1)),this['distance']-=ig['system']['width']/0x50,0x0>=this['distance']);
);

},'coinPositionScaleX':0x28,'coinPositionScaleY':0x1e,'objPositionYFactor':0x1f4,'coinPositionYFactor':0x1db,'setPatternObstacle':function(_0x4d5664){
var _0x184176=this['arrayObstaclePattern'][Math['floor'](Math['random']()*this['arrayObstaclePattern']['length'])];
_0x4d5664[0x0]['object']=[];
for(var _0x2b9863=0x0;
_0x2b9863<_0x184176['length'];
_0x2b9863++)for(var _0x54e3c4=0x0;
_0x54e3c4<_0x184176[_0x2b9863]['length'];
_0x54e3c4++)switch(_0x184176[_0x2b9863][_0x54e3c4]){
case 0x1:_0x4d5664[0x0]['object']['push']({
'title':COLLECTIBLE_GOLD,'posX':_0x54e3c4*this['coinPositionScaleX']-0x14,'posY':_0x2b9863*this['coinPositionScaleY']-this['coinPositionYFactor']
});
break;
case 0x2:_0x4d5664[0x0]['object']['push']({
'title':POWER_UP_SHIELD,'posX':_0x54e3c4*this['coinPositionScaleX']-0x14,'posY':_0x2b9863*this['coinPositionScaleY']-this['objPositionYFactor']
});
break;
case 0x3:_0x4d5664[0x0]['object']['push']({
'title':POWER_UP_DOUBLE,'posX':_0x54e3c4*this['coinPositionScaleX']-0x14,'posY':_0x2b9863*this['coinPositionScaleY']-this['objPositionYFactor']
});
break;
case 0x4:_0x4d5664[0x0]['object']['push']({
'title':POWER_UP_MAGNET,'posX':_0x54e3c4*this['coinPositionScaleX']-0x14,'posY':_0x2b9863*this['coinPositionScaleY']-this['objPositionYFactor']
});
break;
case 0x5:_0x4d5664[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_UP,'posX':_0x54e3c4*this['coinPositionScaleX']-0x14,'posY':_0x2b9863*this['coinPositionScaleY']-this['objPositionYFactor']
});
break;
case 0x6:_0x4d5664[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_DOWN,'posX':_0x54e3c4*this['coinPositionScaleX']-0x14,'posY':_0x2b9863*this['coinPositionScaleY']-this['objPositionYFactor']
});
break;
case 0x7:_0x4d5664[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_LEFT,'posX':_0x54e3c4*this['coinPositionScaleX']-0x14,'posY':_0x2b9863*this['coinPositionScaleY']-this['objPositionYFactor']
});
break;
case 0x8:_0x4d5664[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_RIGHT,'posX':_0x54e3c4*this['coinPositionScaleX']-0x14,'posY':_0x2b9863*this['coinPositionScaleY']-this['objPositionYFactor']
});
break;
case 0x9:_0x4d5664[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_ROTATING,'posX':_0x54e3c4*this['coinPositionScaleX']-0x14,'posY':_0x2b9863*this['coinPositionScaleY']-this['objPositionYFactor']
});

}return _0x4d5664;

},'setPattern':function(_0x50e4c8){
var _0x13bb6e=this['arrayPattern'][Math['floor'](Math['random']()*this['arrayPattern']['length'])];
_0x50e4c8[0x0]['object']=[];
for(var _0x53bb41=0x0;
_0x53bb41<_0x13bb6e['length'];
_0x53bb41++)for(var _0x20d98e=0x0;
_0x20d98e<_0x13bb6e[_0x53bb41]['length'];
_0x20d98e++)switch(_0x13bb6e[_0x53bb41][_0x20d98e]){
case 0x1:_0x50e4c8[0x0]['object']['push']({
'title':COLLECTIBLE_GOLD,'posX':_0x20d98e*this['coinPositionScaleX']-0x14,'posY':_0x53bb41*this['coinPositionScaleY']-this['coinPositionYFactor']
});
break;
case 0x2:_0x50e4c8[0x0]['object']['push']({
'title':POWER_UP_SHIELD,'posX':_0x20d98e*this['coinPositionScaleX']-0x14,'posY':_0x53bb41*this['coinPositionScaleY']-this['coinPositionYFactor']
});
break;
case 0x3:_0x50e4c8[0x0]['object']['push']({
'title':POWER_UP_DOUBLE,'posX':_0x20d98e*this['coinPositionScaleX']-0x14,'posY':_0x53bb41*this['coinPositionScaleY']-this['coinPositionYFactor']
});
break;
case 0x4:_0x50e4c8[0x0]['object']['push']({
'title':POWER_UP_MAGNET,'posX':_0x20d98e*this['coinPositionScaleX']-0x14,'posY':_0x53bb41*this['coinPositionScaleY']-this['coinPositionYFactor']
});
break;
case 0x5:_0x50e4c8[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_UP,'posX':_0x20d98e*this['coinPositionScaleX']-0x14,'posY':_0x53bb41*this['coinPositionScaleY']-this['coinPositionYFactor']
});
break;
case 0x6:_0x50e4c8[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_DOWN,'posX':_0x20d98e*this['coinPositionScaleX']-0x14,'posY':_0x53bb41*this['coinPositionScaleY']-this['coinPositionYFactor']
});
break;
case 0x7:_0x50e4c8[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_LEFT,'posX':_0x20d98e*this['coinPositionScaleX']-0x14,'posY':_0x53bb41*this['coinPositionScaleY']-this['coinPositionYFactor']
});
break;
case 0x8:_0x50e4c8[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_RIGHT,'posX':_0x20d98e*this['coinPositionScaleX']-0x14,'posY':_0x53bb41*this['coinPositionScaleY']-this['coinPositionYFactor']
});
break;
case 0x9:_0x50e4c8[0x0]['object']['push']({
'title':OBSTACLE_LASER_STATIC_ROTATING,'posX':_0x20d98e*this['coinPositionScaleX']-0x14,'posY':_0x53bb41*this['coinPositionScaleY']-this['coinPositionYFactor']
});

}return _0x50e4c8;

},'setPatternSimple':function(_0x2a9ad8){
var _0x4fed6d=this['arraySimple'][Math['floor'](Math['random']()*this['arraySimple']['length'])];
_0x2a9ad8[0x0]['object']=[];
for(var _0x116a76=0x0;
_0x116a76<_0x4fed6d['length'];
_0x116a76++)for(var _0x41dcb9=0x0;
_0x41dcb9<_0x4fed6d[_0x116a76]['length'];
_0x41dcb9++)switch(_0x4fed6d[_0x116a76][_0x41dcb9]){
case 0x1:_0x2a9ad8[0x0]['object']['push']({
'title':COLLECTIBLE_GOLD,'posX':_0x41dcb9*this['coinPositionScaleX']-0x14,'posY':_0x116a76*this['coinPositionScaleY']-this['coinPositionYFactor']
});

}return _0x2a9ad8;

},'setPatternNoObstacle':function(_0x3f1ed9){
var _0x46d9a6=this['arrayPattern'][Math['floor'](Math['random']()*this['arrayPattern']['length'])];
_0x3f1ed9[0x0]['object']=[];
for(var _0x5cdda6=0x0;
_0x5cdda6<_0x46d9a6['length'];
_0x5cdda6++)for(var _0x21f7dc=0x0;
_0x21f7dc<_0x46d9a6[_0x5cdda6]['length'];
_0x21f7dc++)switch(_0x46d9a6[_0x5cdda6][_0x21f7dc]){
case 0x1:_0x3f1ed9[0x0]['object']['push']({
'title':COLLECTIBLE_GOLD,'posX':_0x21f7dc*this['coinPositionScaleX']-0x14,'posY':_0x5cdda6*this['coinPositionScaleY']-this['coinPositionYFactor']
});

}return _0x3f1ed9;

},'getSingleFlat':function(){
for(var _0x34528a=[],_0x1dcc4c=0x0;
0x1>_0x1dcc4c;
_0x1dcc4c++)_0x34528a['push']({
'platform':PLATFORM_FLAT
});
return _0x34528a;

},'getFlat':function(){
for(var _0x2a793d=Math['ceil'](ig['system']['width']/0x50),_0x7c186a=[],_0x3c0afc=0x0;
_0x3c0afc<_0x2a793d;
_0x3c0afc++)_0x7c186a['push']({
'platform':PLATFORM_FLAT
});
return _0x7c186a;

},'spawnObstacleDrillMonster':function(_0xc98f9,_0xafee8f){
var _0x3c0530=ig['game']['spawnEntity'](Drill,_0xc98f9,_0xafee8f,{
'title':OBSTACLE_LASER_STATIC_UP,'zIndex':ZINDEX_OBSTACLE
});
this['arrayObstacle']['push'](_0x3c0530);
ig['game']['sortEntitiesDeferred']();
return _0x3c0530;

},'spawnCollectiblePowerUp':function(_0x78ac91,_0x5b0c80,_0x2a79b7){
_0x78ac91=ig['game']['spawnEntity'](PowerUp,_0x78ac91,_0x5b0c80,{
'title':_0x2a79b7,'zIndex':ZINDEX_COLLECTIBLE
});
this['arrayCollectible']['push'](_0x78ac91);
ig['game']['sortEntitiesDeferred']();
return _0x78ac91;

},'spawnCollectibleCoin':function(_0x58258d,_0x241fb3){
var _0x112909=ig['game']['spawnEntity'](Coin,_0x58258d,_0x241fb3,{
'title':COLLECTIBLE_GOLD,'zIndex':ZINDEX_COLLECTIBLE
});
this['arrayCollectible']['push'](_0x112909);
ig['game']['sortEntitiesDeferred']();
return _0x112909;

},'spawnVFXAttention':function(_0xae0e4e,_0x882951){
var _0x5299f2=ig['game']['spawnEntity'](Attention,_0xae0e4e,_0x882951,{
'zIndex':ZINDEX_UI
});
ig['game']['sortEntitiesDeferred']();
return _0x5299f2;

},'spawnVFXExplosion':function(_0x44f293,_0x3c33f6){
var _0x3bfd68=ig['game']['spawnEntity'](Explosion,_0x44f293,_0x3c33f6,{
'duration':0x64,'arrayContainer':this['arrayVFX'],'zIndex':ZINDEX_VFX_UG
});
this['arrayVFX']['push'](_0x3bfd68);
ig['game']['sortEntitiesDeferred']();
return _0x3bfd68;

},'spawnVFXCoinCenter':function(_0x321df5,_0x5eab95){
var _0x26cba2=ig['game']['spawnEntity'](CoinCenter,_0x321df5,_0x5eab95,{
'duration':0x14,'arrayContainer':this['arrayVFX']
});
this['arrayVFX']['push'](_0x26cba2);
ig['game']['sortEntitiesDeferred']();
return _0x26cba2;

},'collisionDetection':function(_0x1cb5da,_0x397700,_0x22c6d5,_0x350779){
if(_0x1cb5da['invulnerable']&&_0x397700['isBullet']||_0x397700['invulnerable']&&_0x1cb5da['isBullet']||!_0x1cb5da||!_0x397700||!_0x1cb5da['hitBox']||!_0x397700['hitBox'])return!0x1;
for(var _0x2fb8ec=_0x1cb5da['hitBox'],_0x713014=_0x397700['hitBox'],_0xe3a7fc=0x0;
_0xe3a7fc<_0x2fb8ec['length'];
_0xe3a7fc++)for(var _0x54dedb=_0x2fb8ec[_0xe3a7fc],_0x3e6644=0x0;
_0x3e6644<_0x713014['length'];
_0x3e6644++){
var _0x7918bb=_0x713014[_0x3e6644],_0x17c496={
'x':_0x1cb5da['pos']['x']+_0x54dedb['x'],'y':_0x1cb5da['pos']['y']+_0x54dedb['y'],'width':_0x54dedb['width'],'height':_0x54dedb['height']
},_0x7918bb={
'x':_0x397700['pos']['x']+_0x7918bb['x'],'y':_0x397700['pos']['y']+_0x7918bb['y'],'width':_0x7918bb['width'],'height':_0x7918bb['height']
};
_0x22c6d5&&(_0x17c496['x']+=_0x22c6d5['x'],_0x17c496['y']+=_0x22c6d5['y'],_0x17c496['width']+=_0x22c6d5['width'],_0x17c496['height']+=_0x22c6d5['height']);
_0x350779&&(_0x7918bb['x']+=_0x350779['x'],_0x7918bb['y']+=_0x350779['y'],_0x7918bb['width']+=_0x350779['width'],_0x7918bb['height']+=_0x350779['height']);
if(this['aabb'](_0x17c496,_0x7918bb))return!0x0;

}return!0x1;

},'aabb':function(_0x1de05a,_0x319b8d){
return _0x1de05a['x']<_0x319b8d['x']+_0x319b8d['width']&&_0x1de05a['x']+_0x1de05a['width']>_0x319b8d['x']&&_0x1de05a['y']<_0x319b8d['y']+_0x319b8d['height']&&_0x1de05a['y']+_0x1de05a['height']>_0x319b8d['y']?!0x0:!0x1;

},'arrayObstaclePattern':[[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,0x1,0x1,0x1,,,,,,,,,,0x1,,,,,,,,,,,0x9,,,,,],[,,0x1,0x1,0x1,0x1,0x1,,,,,,,,0x1,,0x1,,,,,,,,,,,,,,,],[,,,0x1,0x1,0x1,,,,,,,,0x1,,,,0x1,,,,,,,,,,,,,,],[,,,,0x1,,,,,,,,0x1,,,0x2,,,0x1,,,,,,,,,,,,,],[,,,,,,,,,,,,,0x1,,,,0x1,,,,,,,,,0x1,,,,,],[,,,,,,,,,,,,,,0x1,,0x1,,,,,,,,,0x1,0x1,0x1,,,,],[,,,,,,,,,,,,,,,0x1,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,],[,,,,0x9,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,0x1,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,,,,,,,,,,,,,,,,,,,,,,0x1,,,,,],[,,,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,,,,],[,,,,0x1,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,0x1,,,,,],[,,,,,,,,,,,,,0x1,,,,0x1,,,,,,,,,,,,,,],[,,,,0x9,,,,,,,,,0x1,,0x3,,0x1,,,,,,,,,0x9,,,,,],[,,,,,,,,,,,,,0x1,,,,0x1,,,,,,,,,,,,,,],[,,,,0x1,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,0x1,,,,,],[,,,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,,,,],[,,,,0x1,,,,,,,,,,,,,,,,,,,,,,0x1,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,,,,],[,,,,0x9,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,,,,],[,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,0x1,0x1,0x1,,,,],[,,,,,,,,,,,,,0x1,,,,0x1,,,,,,,,,,,,,,],[,,,,,,,,,,,,,0x1,,0x4,,0x1,,,,,,,,,,,,,,],[,,,,,,,,,,,,,0x1,,,,0x1,,,,,,,,,,,,,,],[,,,0x1,0x1,0x1,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,],[,,,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,0x9,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]]],'arraySimple':[[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,]]],'arrayPattern':[[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,0x1,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,0x1,0x1,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,0x1,0x1,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,0x1,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,0x1,,,0x1,,0x1,0x1,0x1,0x1,,0x1,,,,,0x1,,,,,,0x1,0x1,0x1,,,,,],[,,,0x1,,,0x1,,0x1,,,,,0x1,,,,,0x1,,,,,0x1,,,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,,,0x1,,,,,0x1,,,,,0x1,,,,0x1,,,,],[,,,0x1,0x1,0x1,0x1,,0x1,0x1,0x1,,,0x1,,,,,0x1,,,,,0x1,,,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,,,0x1,,,,,0x1,,,,,0x1,,,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,,,0x1,,,,,0x1,,,,,0x1,,,,0x1,,,,],[,,,0x1,,,0x1,,0x1,0x1,0x1,0x1,,0x1,0x1,0x1,0x1,,0x1,0x1,0x1,0x1,,,0x1,0x1,0x1,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,0x1,,,0x1,,0x1,0x1,0x1,0x1,,0x1,,,,,0x1,0x1,0x1,,,,,0x1,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,,,0x1,,,,,0x1,,,0x1,,,,0x1,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,,,0x1,,,,,0x1,,,0x1,,,,0x1,,0x1,,,,],[,,,0x1,0x1,0x1,0x1,,0x1,0x1,0x1,,,0x1,,,,,0x1,0x1,0x1,,,,,0x1,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,,,0x1,,,,,0x1,,,,,,,0x1,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,,,0x1,,,,,0x1,,,,,,,,,,,,,],[,,,0x1,,,0x1,,0x1,0x1,0x1,0x1,,0x1,0x1,0x1,0x1,,0x1,,,,,,,0x1,,0x1,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,0x1,,,0x1,,,0x1,0x1,,,0x1,0x1,0x1,0x1,,,0x1,0x1,0x1,0x1,,,0x1,,,,0x1,,],[,,,0x1,,,0x1,,0x1,,,0x1,,0x1,,,,0x1,,0x1,,,,0x1,,0x1,,,,0x1,,],[,,,0x1,,,0x1,,0x1,,,0x1,,0x1,,,,0x1,,0x1,,,,0x1,,,0x1,,0x1,,,],[,,,0x1,0x1,0x1,0x1,,0x1,0x1,0x1,0x1,,0x1,0x1,0x1,0x1,,,0x1,0x1,0x1,0x1,,,,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,0x1,,0x1,,,,,,0x1,,,,,,,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,0x1,,0x1,,,,,,0x1,,,,,,,,0x1,,,,],[,,,0x1,,,0x1,,0x1,,,0x1,,0x1,,,,,,0x1,,,,,,,,0x1,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,0x1,,,,,,,,,,,,0x1,,,,,,,,,,,,,],[,,,,,0x1,,0x1,,,,,,,,,,0x1,,0x1,,,,,,,,,,,,],[,,,,0x1,,,,0x1,,,,,,,,0x1,,,,0x1,,,,,,,,,,,],[,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,,,,,],[,,0x1,,,,,,,,0x1,,,,0x1,,,,,,,,0x1,,,,,,,,,],[,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,,,,,],[,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,,,,],[,,,,,0x1,,0x1,,,,0x1,,0x1,,,,0x1,,0x1,,,,0x1,,0x1,,,,,,],[,,,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,,],[,,,,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,],[,,,,,,,,0x1,,,,,,,,0x1,,,,0x1,,,,,,,,0x1,,,],[,,,,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,],[,,,,,,,,,,0x1,,,,0x1,,,,,,,,0x1,,,,0x1,,,,,],[,,,,,,,,,,,0x1,,0x1,,,,,,,,,,0x1,,0x1,,,,,,],[,,,,,,0x5,,,,,,0x1,,,,,,0x5,,,,,,0x1,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,0x1,,,,,,,,,,,,0x1,,,,,,,],[,,,,,,,,,,,0x1,,0x1,,,,,,,,,,0x1,,0x1,,,,,,],[,,,,,,,,,,0x1,,,,0x1,,,,,,,,0x1,,,,0x1,,,,,],[,,,,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,],[,,,,,,,,0x1,,,,,,,,0x1,,,,0x1,,,,,,,,0x1,,,],[,,,,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,],[,,,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,,],[,,,,,0x1,,0x1,,,,0x1,,0x1,,,,0x1,,0x1,,,,0x1,,0x1,,,,,,],[,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,,,,],[,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,,,,,],[,,0x1,,,,,,,,0x1,,,,0x1,,,,,,,,0x1,,,,,,,,,],[,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,0x1,,,,,,,,,,],[,,,,0x1,,,,0x1,,,,,,,,0x1,,,,0x1,,,,,,,,,,,],[,,,,,0x1,,0x1,,,,,,,,,,0x1,,0x1,,,,,,,,,,,,],[,,,,,,0x1,,,,,,0x5,,,,,,0x1,,,,,,0x5,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,0x1,,,,,,,,0x1,,,,,,,,0x1,,,,,,,,],[,,,,,,0x1,,0x1,,,,,,0x1,,0x1,,,,,,0x1,,0x1,,,,,,,],[,,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,,,],[,,,,0x1,,,,,,0x1,,0x1,,,,,,0x1,,0x1,,,,,,0x1,,,,,],[,,,0x1,,,,,,,,0x1,,,,,,,,0x1,,,,,,,,0x1,,,,],[,,0x1,,,,,,,,0x1,,0x1,,,,,,0x1,,0x1,,,,,,,,0x1,,,],[,,,0x1,,,,,,,,0x1,,,,,,,,0x1,,,,,,,,0x1,,,,],[,,,,0x1,,,,,,0x1,,0x1,,,,,,0x1,,0x1,,,,,,0x1,,,,,],[,,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,0x1,,,,,,],[,,,,,,0x1,,0x1,,,,,,0x1,,0x1,,,,,,0x1,,0x1,,,,,,,],[,,,,,,,0x1,,,,,,,,0x1,,,,,,,,0x1,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,,],[,,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,,,],[,,,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,,,,],[,,,,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,,,,,],[,,,,,,0x1,,,,,,,,0x1,,0x1,,,,,,,,0x1,,,,,,,],[,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,,],[,,,,0x1,,,,,,,,,,0x1,,0x1,,,,,,,,,,0x1,,,,,],[,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,,],[,,,,,,0x1,,,,,,,,0x1,,0x1,,,,,,,,0x1,,,,,,,],[,,,,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,,,,,],[,,,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,,,,],[,,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,,,],[,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,0x1,0x1,0x1,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,0x1,0x1,,0x1,0x1,,,,,,,,,,,,,,],[,,,,,,,,,,,,0x1,0x1,,,,0x1,0x1,,,,,,,,,,,,,],[,,,,,,,,,,,0x1,0x1,,,,,,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,,,,,,,,0x1,0x1,,,,,,,,,,,],[,,,,,,,,,0x1,0x1,,,,,,,,,,0x1,0x1,,,,,,,,,,],[,,,,,,,,0x1,0x1,,,,,,,,,,,,0x1,0x1,,,,,,,,,],[,,,,,,,,,0x1,0x1,,,,,,,,,,0x1,0x1,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,,,,,,,,0x1,0x1,,,,,,,,,,,],[,,,,,,,,,,,0x1,0x1,,,,,,0x1,0x1,,,,,,,,,,,,],[,,,,0x9,,,,,,,,0x1,0x1,,,,0x1,0x1,,,,,,,,0x9,,,,,],[,,,,,,,,,,,,,0x1,0x1,,0x1,0x1,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,0x1,0x1,0x1,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,,,,,,0x1,,,,,,,,,,,0x1,,,,,,0x1,,,,],[,,,0x1,,0x1,,,,0x1,,0x1,,,,,,,,,0x1,,0x1,,,,0x1,,0x1,,,],[,,0x1,,,,0x1,,0x1,,,,0x1,,,,,,,0x1,,,,0x1,,0x1,,,,0x1,,],[,0x1,,,,,,0x1,,,,,,0x1,,,,,0x1,,,,,,0x1,,,,,,0x1],[0x1,,,,,,0x1,,0x1,,,,,,0x1,,,0x1,,,,,,0x1,,0x1,,,,,,0x1],[,0x1,,,,,,0x1,,,,,,0x1,,,,,0x1,,,,,,0x1,,,,,,0x1],[,,0x1,,,,0x1,,0x1,,,,0x1,,,,,,,0x1,,,,0x1,,0x1,,,,0x1,,],[,,,0x1,,0x1,,,,0x1,,0x1,,,,,,,,,0x1,,0x1,,,,0x1,,0x1,,,],[,,,,0x1,,,,,,0x1,,,,,0x5,,,,,,0x1,,,,,,0x1,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,],[,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,],[,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,],[,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,],[,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,],[,,,,,0x1,,0x1,,,,0x1,,,,0x1,,0x1,,,,0x1,,,,0x1,,0x1,,,,],[,,,,,,0x1,,,,0x1,,0x1,,,,0x1,,,,0x1,,0x1,,,,0x1,,,,,],[,,,,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,,,],[,,,,,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,,,,],[,,,,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,,,],[,,,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,,],[,,,0x5,,,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,0x5,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,],[,,,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,,],[,,,,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,,,],[,,,,,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,,,,],[,,,,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,,,],[,,,,,,0x1,,,,0x1,,0x1,,,,0x1,,,,0x1,,0x1,,,,0x1,,,,,],[,,,,,0x1,,0x1,,,,0x1,,,,0x1,,0x1,,,,0x1,,,,0x1,,0x1,,,,],[,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,],[,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,],[,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,],[,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,],[,,,,,,0x1,,,,,0x5,,,,,0x1,,,,,0x5,,,,,0x1,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,],[,,,0x1,,,0x1,,,0x1,,,,0x1,,,0x1,,,0x1,,,,0x1,,,0x1,,,0x1,,],[,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,],[,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,],[,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,],[,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,],[,,,,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,,,],[,,,,,,,,0x1,,,0x1,,,0x1,,,,0x1,,,0x1,,,0x1,,,,,,,],[,,,,,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,,,,],[,,,,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,,,],[,,,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,,],[,,,0x5,,,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,0x5,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,,,],[,,,,,,,,0x1,,,0x1,,,0x1,,,,0x1,,,0x1,,,0x1,,,,,,,],[,,,,,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,,,,],[,,,,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,,,],[,,,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,,],[,,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,],[,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,],[,,,0x1,,,0x1,,,0x1,,,,0x1,,,0x1,,,0x1,,,,0x1,,,0x1,,,0x1,,],[,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,],[,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,],[,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,,,,,0x1,,0x1,,,,],[,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,0x1,0x1,,,,0x1,,0x1,,,,,,,0x1,0x1,0x1,,,,0x1,,0x1,,,,],[,,,0x1,,,,0x1,,0x1,,,,0x1,,,,,0x1,,,,0x1,,0x1,,,,0x1,,,],[,,0x1,,,,,,0x1,,,,,,0x1,,,0x1,,,,,,0x1,,,,,,0x1,,],[,,0x1,,,,,,,,,,,,0x1,,,0x1,,,,,,,,,,,,0x1,,],[,,,0x1,,,,,,,,,,0x1,,,,,0x1,,,,,,,,,,0x1,,,],[,,,,0x1,,,,,,,,0x1,,,,,,,0x1,,,,,,,,0x1,,,,],[,,,,,0x1,,,,,,0x1,,,,,,,,,0x1,,,,,,0x1,,,,,],[,,,,,,0x1,,,,0x1,,,,,0x9,,,,,,0x1,,,,0x1,,,,,,],[,,,,,,,0x1,,0x1,,,,,,,,,,,,,0x1,,0x1,,,,,,,],[,,,,,,,,0x1,,,,,,,,,,,,,,,0x1,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,,,,,,,,,],[,,,,,,,,,0x1,,,,,0x1,,,,0x1,,,,,0x1,,,,,,,,],[,,,,,,,,0x1,,,,,,,0x1,,0x1,,,,,,,0x1,,,,,,,],[,,,,,,,0x1,,,,,,,,,0x1,,,,,,,,,0x1,,,,,,],[,,,,,,,0x1,,,,,,,,,,,,,,,,,,0x1,,,,,,],[,,,,,,,0x1,,,,,,,,,,,,,,,,,,0x1,,,,,,],[,,,,,,,,0x1,,,,,,,,,,,,,,,,0x1,,,,,,,],[,,,,,,,,,0x1,,,,,,,,,,,,,,0x1,,,,,,,,],[,,,,,,,,,,0x1,,,,,,,,,,,,0x1,,,,,,,,,],[,,,,,,,,,,,0x1,,,,,,,,,,0x1,,,,,,,,,,],[,,,,,,,,,,,,0x1,,,,,,,,0x1,,,,,,,,,,,],[,,,,,0x9,,,,,,,,0x1,,,,,,0x1,,,,,,,,0x9,,,,],[,,,,,,,,,,,,,,0x1,,,,0x1,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,0x1,,0x1,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,0x1,,,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,,,,],[,,,,,,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,,,,,],[,,,,,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,],[,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,],[,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1],[,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,],[,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,],[,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1],[,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,,,,],[,,,,,,,0x1,0x1,,,,,,0x1,0x1,,0x1,0x1,,,,,,0x1,0x1,,,,,,],[,,,,,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,0x1,0x1,,,,,,,],[,,0x5,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,0x5]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,,,,,],[,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,],[,,,0x1,0x1,,,,,,,0x1,0x1,,,,,,,0x1,0x1,,,,,,,0x1,0x1,,,],[,,0x1,0x1,,,,,,,,,0x1,0x1,,,,,0x1,0x1,,,,,,,,,0x1,0x1,,],[,,,0x1,0x1,,,,,,,0x1,0x1,,,,,,,0x1,0x1,,,,,,,0x1,0x1,,,],[,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,],[,,,,,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,],[,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,,0x1,0x1,,,,,,,0x1,0x1,,,,,,,,,,,],[,,,,0x9,,,,,,0x1,0x1,,,,,,,,,0x1,0x1,,,,,,0x9,,,,],[,,,,,,,,,,,0x1,0x1,,,,,,,0x1,0x1,,,,,,,,,,,],[,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,],[,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,],[,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,0x1,0x1,,,,,,,,,,,,,,,,0x1,0x1,,,,,,,],[,,,,,0x1,0x1,,,,,,,,,,,,,,,,,,0x1,0x1,,,,,,],[,,,,0x1,0x1,,,,,,,,,,,,,,,,,,,,0x1,0x1,,,,,],[,,,,,0x1,0x1,,,,,,,,,,,,,,,,,,0x1,0x1,,,,,,],[,,,,,,0x1,0x1,,,,,,,,,,,,,,,,0x1,0x1,,,,,,,],[,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,,,,,,,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,],[,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,],[,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,],[,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,],[,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,0x1,,,,,,0x1,,,,0x1,,,,,,0x1,,,,,,,],[,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,]],[[,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,,,,,,0x1,,,,,,,,,,,,,,,,,,,,,,,,,],[,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,],[,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,],[,,,,,,0x1,,,,,,0x1,,,,,,,,,,,,,,,0x9,,,,],[,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,],[,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,],[,,,,,,,,,,,,0x1,,,,,,0x1,,,,,,,,,,,,,],[,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,],[,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,0x9,,,,,,,,,,,,,,,0x1,,,,,,0x1,,,,,,,],[,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,,,,,0x1,,,,,,0x1],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,]],[[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,,,,,,0x1,,,,,,0x1],[,,,,,,,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,],[,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,0x9,,,,,,,,,,,,,,,0x1,,,,,,0x1,,,,,,,],[,,,,,,,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,],[,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,],[,,,,,,,,,,,,0x1,,,,,,0x1,,,,,,,,,,,,,],[,,,,,,,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,],[,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,],[,,,,,,0x1,,,,,,0x1,,,,,,,,,,,,,,,0x9,,,,],[,,,,,,,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,],[,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,],[0x1,,,,,,0x1,,,,,,,,,,,,,,,,,,,,,,,,,],[,0x1,0x1,0x1,0x1,0x1,,,,,,,,,,,,,,,,,,,,,,,,,,]]]
});

});
ig['baked']=!0x0;
ig['module']('game.entities.obstacles.laser')['requires']('impact.entity')['defines'](function(){
Laser=ig['Entity']['extend']({
'imageEndRight':new ig['Image']('media/graphics/game/obstacle/laser-end-right.png'),'imageEndLeft':new ig['Image']('media/graphics/game/obstacle/laser-end-left.png'),'imageBody':new ig['Image']('media/graphics/game/obstacle/laser-body.png'),'imageRotate':new ig['Image']('media/graphics/game/obstacle/laser-rotate.png'),'imageStatic':new ig['Image']('media/graphics/game/obstacle/laser-static.png'),'zIndex':ZINDEX_VFX_UG,'isActive':!0x1,'invulnerable':!0x0,'rotation':0x0,'isRotating':!0x1,'type':'rotate','init':function(_0x1f2373,_0x159ff9,_0x37284c){
this['parent'](_0x1f2373,_0x159ff9,_0x37284c);
if(_0x37284c['length']){
_0x159ff9=_0x37284c['length'];
_0x1f2373=Math['floor'](_0x159ff9/0x14);
_0x159ff9=-0.5*(_0x159ff9-0x14);
this['hitBox']=[];
for(_0x37284c=0x0;
_0x37284c<_0x1f2373;
_0x37284c++)this['hitBox']['push']({
'x':0x0,'y':0x0,'width':0x14,'height':0x14,'distance':_0x159ff9+0x14*_0x37284c
});

}
},'update':function(){
ig['game']['isPaused']||this['parent']();

},'draw':function(){
this['parent']();
this['drawAll']();
this['drawHitBox']();

},'rotateCounter':0x0,'distance':0x96,'drawAll':function(){
var _0x495aaf=ig['system']['context'];
'static'==this['type']?(_0x495aaf['save'](),_0x495aaf['translate'](this['pos']['x'],this['pos']['y']),_0x495aaf['rotate'](this['rotateCounter']*Math['PI']/0xb4),_0x495aaf['scale'](0x1*(0.5*this['length']/this['imageBody']['width']),0x1),this['imageBody']['draw'](0x0,-0.5*this['imageBody']['height']),_0x495aaf['scale'](0x1,0x1),_0x495aaf['restore'](),_0x495aaf['save'](),_0x495aaf['translate'](this['pos']['x'],this['pos']['y']),_0x495aaf['scale'](0x1,0x1),_0x495aaf['rotate'](this['rotateCounter']*Math['PI']/0xb4),this['imageStatic']['draw'](-0.5*this['imageStatic']['width'],-0.5*this['imageStatic']['height']),this['imageEndRight']['draw'](-0.5*this['imageEndRight']['width']+0.5*this['length'],-0.5*this['imageEndRight']['height'])):(this['isRotating']&&this['rotateCounter']++,_0x495aaf['save'](),_0x495aaf['translate'](this['pos']['x'],this['pos']['y']),_0x495aaf['rotate'](this['rotateCounter']*Math['PI']/0xb4),_0x495aaf['scale'](0x1*(this['length']/this['imageBody']['width']),0x1),this['imageBody']['draw'](-0.5*this['imageBody']['width'],-0.5*this['imageBody']['height']),_0x495aaf['scale'](0x1,0x1),_0x495aaf['restore'](),_0x495aaf['save'](),_0x495aaf['translate'](this['pos']['x'],this['pos']['y']),_0x495aaf['scale'](0x1,0x1),_0x495aaf['rotate'](this['rotateCounter']*Math['PI']/0xb4),this['imageRotate']['draw'](-0.5*this['imageRotate']['width'],-0.5*this['imageRotate']['height']),this['imageEndRight']['draw'](-0.5*this['imageEndRight']['width']+0.5*this['length'],-0.5*this['imageEndRight']['height']),this['imageEndLeft']['draw'](-0.5*this['imageEndLeft']['width']-0.5*this['length'],-0.5*this['imageEndLeft']['height']));
_0x495aaf['restore']();
for(var _0x495aaf=this['hitBox'],_0x5c9d9e=0x0;
_0x5c9d9e<_0x495aaf['length'];
_0x5c9d9e++){
var _0x3eee2c=_0x495aaf[_0x5c9d9e];
_0x3eee2c['x']=Math['cos'](this['rotateCounter']*Math['PI']/0xb4)*_0x3eee2c['distance']-0.5*_0x3eee2c['width'];
_0x3eee2c['y']=Math['sin'](this['rotateCounter']*Math['PI']/0xb4)*_0x3eee2c['distance']-0.5*_0x3eee2c['height'];

}
},'drawHitBox':function(){
if(this['hitBox']&&0x0!=ig['game']['hitBoxAlpha'])for(var _0x16969a=0x0;
_0x16969a<this['hitBox']['length'];
_0x16969a++){
var _0x113c56=this['hitBox'][_0x16969a],_0x10dd2c=ig['system']['context'];
_0x10dd2c['save']();
_0x10dd2c['fillStyle']='#FFFFFF';
_0x10dd2c['globalAlpha']=ig['game']['hitBoxAlpha'];
_0x10dd2c['fillRect'](this['pos']['x']+_0x113c56['x'],this['pos']['y']+_0x113c56['y'],_0x113c56['width'],_0x113c56['height']);
_0x10dd2c['restore']();

}
},'orbSize':0xa,'drawOrb1':function(){
var _0x1e27c4=ig['system']['context'];
_0x1e27c4['save']();
_0x1e27c4['translate'](this['pos']['x']-0.5*this['length'],this['pos']['y']);
_0x1e27c4['fillStyle']='#FF0000';
_0x1e27c4['fillRect'](-0.5*this['orbSize'],-0.5*this['orbSize'],this['orbSize'],this['orbSize']);
_0x1e27c4['restore']();

},'drawOrb2':function(){
var _0x1952ac=ig['system']['context'];
_0x1952ac['save']();
_0x1952ac['translate'](this['pos']['x']+0.5*this['length'],this['pos']['y']);
_0x1952ac['fillStyle']='#FF0000';
_0x1952ac['fillRect'](-0.5*this['orbSize'],-0.5*this['orbSize'],this['orbSize'],this['orbSize']);
_0x1952ac['restore']();

},'drawLaser':function(){
var _0x59320a=ig['system']['context'];
_0x59320a['save']();
_0x59320a['translate'](this['pos']['x'],this['pos']['y']);
_0x59320a['fillStyle']='#FF0000';
_0x59320a['fillRect'](-0.5*this['length'],-0x2,this['length'],0x4);
_0x59320a['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.obstacles.spike')['requires']('impact.entity')['defines'](function(){
Spike=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/obstacle/spike.png'),'zIndex':ZINDEX_OBSTACLE,'hitBox':null,'title':'spike','init':function(_0x509c6a,_0x5ef216,_0x96adb2){
this['parent'](_0x509c6a,_0x5ef216,_0x96adb2);

},'draw':function(){
this['parent']();
this['drawImage']();

},'update':function(){
ig['game']['isPaused']||(this['parent'](),this['pos']['x']--);

},'rotateCounter':0x0,'drawImage':function(){
this['rotateCounter']--;
var _0x413c62=ig['system']['context'];
_0x413c62['save']();
_0x413c62['translate'](this['pos']['x'],this['pos']['y']);
_0x413c62['rotate'](this['rotateCounter']*Math['PI']/0xb4);
this['image']['draw'](-0.5*this['image']['width'],-0.5*this['image']['height']);
_0x413c62['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.status-upgrade')['requires']('impact.entity')['defines'](function(){
StatusUpgrade=ig['Entity']['extend']({
'imageFrame':new ig['Image']('media/graphics/game/ui/run-bar-frame.png'),'imageFill':new ig['Image']('media/graphics/game/ui/run-bar-fill.png'),'distanceCounter':0x0,'distanceMax':0x0,'visibleV':!0x0,'visibleMonster':!0x0,'init':function(_0x4bdf8c,_0x17f286,_0x4ae9ca){
this['parent'](_0x4bdf8c,_0x17f286,_0x4ae9ca);

},'draw':function(){
this['drawBar']();
this['drawText']();

},'barWidth':0x0,'drawBar':function(){
var _0x5a4796=ig['system']['context'];
_0x5a4796['save']();
_0x5a4796['translate'](this['pos']['x'],this['pos']['y']);
this['imageFrame']['draw'](0x0,0x0);
_0x5a4796['restore']();
_0x5a4796['save']();
_0x5a4796['translate'](this['pos']['x']+0x4,this['pos']['y']+0x4);
var _0x1293ef=this['distanceCounter']/this['distanceMax']*this['imageFill']['width'],_0x6f7314=this['imageFill']['height'];
0x0<_0x1293ef&&_0x5a4796['drawImage'](this['imageFill']['data'],0x0,0x0,_0x1293ef,_0x6f7314,0x0,0x0,_0x1293ef,_0x6f7314);
_0x5a4796['restore']();

},'drawText':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.window-upgrade')['requires']('impact.entity','game.entities.buttons.button','game.entities.gui.status-upgrade')['defines'](function(){
WindowUpgrade=ig['Entity']['extend']({
'title':'','startX':0x0,'startY':0x0,'control':null,'containerRed':new ig['Image']('media/graphics/game/ui/icon-upgrade-4.png'),'containerBlue':new ig['Image']('media/graphics/game/ui/icon-upgrade-1.png'),'containerPink':new ig['Image']('media/graphics/game/ui/icon-upgrade-3.png'),'containerYellow':new ig['Image']('media/graphics/game/ui/icon-upgrade-5.png'),'containerGreen':new ig['Image']('media/graphics/game/ui/icon-upgrade-2.png'),'arrayImage':{
'bg':new ig['Image']('media/graphics/game/ui/window-bg.png'),'start':new ig['Image']('media/graphics/game/ui/btn-buy.png'),'disable':new ig['Image']('media/graphics/game/ui/btn-buy-red.png'),'coin':new ig['Image']('media/graphics/game/ui/icon-coin.png'),'buttonClose':new ig['Image']('media/graphics/game/ui/button-close.png')
},'init':function(_0x2d8435,_0x23ec97,_0x1a70a9){
this['parent'](_0x2d8435,_0x23ec97,_0x1a70a9);
this['startX']=0.5*(ig['system']['width']-this['arrayImage']['bg']['width']);
this['startY']=0.5*(ig['system']['height']-this['arrayImage']['bg']['height']);
_0x2d8435=this['startX']+0x64;
_0x23ec97=this['startY']+0x64;
_0x1a70a9=_0x2d8435+0xd2;
this['button0']=ig['game']['spawnEntity'](EntityButton,_0x1a70a9,_0x23ec97+0x0+-0x14,{
'image':this['arrayImage']['start'],'cbClicked':this['buttonClicked0']['bind'](this),'zIndex':this['zIndex']+0xa,'title':'100','scaleTotal':0x1,'titleColor':'#25419B','titleFont':'noir-pro-bold','subImage':this['arrayImage']['coin'],'subImagePos':{
'x':-0x32,'y':0x0
},'disableImage':this['arrayImage']['disable'],'isPauseButton':!0x0
});
this['progress0']=ig['game']['spawnEntity'](StatusUpgrade,_0x2d8435,_0x23ec97+0x0,{
'control':this,'zIndex':ZINDEX_MODAL+0x64,'visibleV':!0x1,'visibleMonster':!0x1,'distanceMax':0x5
});
this['button1']=ig['game']['spawnEntity'](EntityButton,_0x1a70a9,_0x23ec97+0x41+-0x14,{
'image':this['arrayImage']['start'],'cbClicked':this['buttonClicked1']['bind'](this),'zIndex':this['zIndex']+0xa,'title':'100','scaleTotal':0x1,'titleColor':'#25419B','titleFont':'noir-pro-bold','subImage':this['arrayImage']['coin'],'subImagePos':{
'x':-0x32,'y':0x0
},'disableImage':this['arrayImage']['disable'],'isPauseButton':!0x0
});
this['progress1']=ig['game']['spawnEntity'](StatusUpgrade,_0x2d8435,_0x23ec97+0x41,{
'control':this,'zIndex':ZINDEX_MODAL+0x64,'visibleV':!0x1,'visibleMonster':!0x1,'distanceMax':0x5
});
this['button2']=ig['game']['spawnEntity'](EntityButton,_0x1a70a9,_0x23ec97+0x82+-0x14,{
'image':this['arrayImage']['start'],'cbClicked':this['buttonClicked2']['bind'](this),'zIndex':this['zIndex']+0xa,'title':'100','scaleTotal':0x1,'titleColor':'#25419B','titleFont':'noir-pro-bold','subImage':this['arrayImage']['coin'],'subImagePos':{
'x':-0x32,'y':0x0
},'disableImage':this['arrayImage']['disable'],'isPauseButton':!0x0
});
this['progress2']=ig['game']['spawnEntity'](StatusUpgrade,_0x2d8435,_0x23ec97+0x82,{
'control':this,'zIndex':ZINDEX_MODAL+0x64,'visibleV':!0x1,'visibleMonster':!0x1,'distanceMax':0x5
});
this['button3']=ig['game']['spawnEntity'](EntityButton,_0x1a70a9,_0x23ec97+0xc3+-0x14,{
'image':this['arrayImage']['start'],'cbClicked':this['buttonClicked3']['bind'](this),'zIndex':this['zIndex']+0xa,'title':'100','scaleTotal':0x1,'titleColor':'#25419B','titleFont':'noir-pro-bold','subImage':this['arrayImage']['coin'],'subImagePos':{
'x':-0x32,'y':0x0
},'disableImage':this['arrayImage']['disable'],'isPauseButton':!0x0
});
this['progress3']=ig['game']['spawnEntity'](StatusUpgrade,_0x2d8435,_0x23ec97+0xc3,{
'control':this,'zIndex':ZINDEX_MODAL+0x64,'visibleV':!0x1,'visibleMonster':!0x1,'distanceMax':0x5
});
this['button4']=ig['game']['spawnEntity'](EntityButton,_0x1a70a9,_0x23ec97+0x104+-0x14,{
'image':this['arrayImage']['start'],'cbClicked':this['buttonClicked4']['bind'](this),'zIndex':this['zIndex']+0xa,'title':'100','scaleTotal':0x1,'titleColor':'#25419B','titleFont':'noir-pro-bold','subImage':this['arrayImage']['coin'],'subImagePos':{
'x':-0x32,'y':0x0
},'disableImage':this['arrayImage']['disable'],'isPauseButton':!0x0
});
this['progress4']=ig['game']['spawnEntity'](StatusUpgrade,_0x2d8435,_0x23ec97+0x104,{
'control':this,'zIndex':ZINDEX_MODAL+0x64,'visibleV':!0x1,'visibleMonster':!0x1,'distanceMax':0x5
});
ig['game']['arrayUpgrade'][0x0]['button']=this['button0'];
ig['game']['arrayUpgrade'][0x1]['button']=this['button1'];
ig['game']['arrayUpgrade'][0x2]['button']=this['button2'];
ig['game']['arrayUpgrade'][0x3]['button']=this['button3'];
ig['game']['arrayUpgrade'][0x4]['button']=this['button4'];
ig['game']['arrayUpgrade'][0x0]['progress']=this['progress0'];
ig['game']['arrayUpgrade'][0x1]['progress']=this['progress1'];
ig['game']['arrayUpgrade'][0x2]['progress']=this['progress2'];
ig['game']['arrayUpgrade'][0x3]['progress']=this['progress3'];
ig['game']['arrayUpgrade'][0x4]['progress']=this['progress4'];
ig['game']['sortEntitiesDeferred']();
this['resetStatus']();

},'buttonClicked0':function(){
this['doUpgrade'](UPGRADE_MAGNET);

},'buttonClicked1':function(){
this['doUpgrade'](UPGRADE_INVINCIBILITY);

},'buttonClicked2':function(){
this['doUpgrade'](UPGRADE_DOUBLE);

},'buttonClicked3':function(){
this['doUpgrade'](UPGRADE_FORWARD);

},'buttonClicked4':function(){
this['doUpgrade'](UPGRADE_HEARTS);

},'doUpgrade':function(_0x191a8a){
_0x191a8a=ig['game']['arrayUpgrade'][_0x191a8a];
_0x191a8a['current']>=_0x191a8a['max']||(ig['game']['coinCounter']-=_0x191a8a['price'][_0x191a8a['current']],_0x191a8a['current']++,_0x191a8a['button']['title']=_0x191a8a['price'][_0x191a8a['current']],_0x191a8a['progress']['distanceCounter']=_0x191a8a['current'],_0x191a8a['progress']['distanceMax']=_0x191a8a['max'],this['resetStatus']());

},'resetStatus':function(){
for(var _0x1d0859=ig['game']['arrayUpgrade'],_0x390c40=0x0;
_0x390c40<_0x1d0859['length'];
_0x390c40++){
var _0x5b491c=_0x1d0859[_0x390c40];
_0x5b491c['button']['enableBuy']=!0x0;
_0x5b491c['price'][_0x5b491c['current']]>ig['game']['coinCounter']&&(_0x5b491c['button']['enableBuy']=!0x1);
_0x5b491c['current']>=_0x5b491c['price']['length']-0x1&&(_0x5b491c['button']['enableBuy']=!0x1);
_0x5b491c['button']['title']=_0x5b491c['price'][_0x5b491c['current']];
_0x5b491c['progress']['distanceCounter']=_0x5b491c['current'];
_0x5b491c['progress']['distanceMax']=_0x5b491c['max'];

}ig['game']['currentHeart']=ig['game']['arrayUpgrade'][UPGRADE_HEARTS]['factor'][ig['game']['arrayUpgrade'][UPGRADE_HEARTS]['current']];

},'closeWindow':function(){
window['setTimeout'](function(){
this['kill']();
this['buttonClose']&&this['buttonClose']['kill']();
for(var _0x5f02d6=0x0;
_0x5f02d6<ig['game']['arrayUpgrade']['length'];
_0x5f02d6++){
var _0x367b8b=ig['game']['arrayUpgrade'][_0x5f02d6];
_0x367b8b['button']['kill']();
_0x367b8b['progress']['kill']();

}
}['bind'](this),0x0);

},'draw':function(){
this['parent']();
this['drawCover']();
this['drawBG']();
this['drawText']();
this['drawContainer']();
this['drawSubtitle']();

},'drawSubtitle':function(){
for(var _0x1776a4=ig['game']['arrayUpgrade'],_0x723724=0x0;
_0x723724<_0x1776a4['length'];
_0x723724++){
var _0x329d9f=_0x1776a4[_0x723724],_0x405fd6=ig['system']['context'];
_0x405fd6['save']();
_0x405fd6['translate'](_0x329d9f['progress']['pos']['x']+0x5,_0x329d9f['progress']['pos']['y']-0x5);
_0x405fd6['fillStyle']='#FFFFFF';
_0x405fd6['font']='14px\x20noir-pro-medium';
_0x405fd6['textAlign']='left';
_0x405fd6['fillText'](_0x329d9f['title'],0x0,0x0);
_0x405fd6['restore']();

}
},'drawContainer':function(){
var _0x2c7fa6=ig['system']['context'],_0x7027f9=this['startX']+0x19,_0x20c407=this['startY']+0x50,_0xf057bc=this['containerBlue']['height']+0xa;
_0x2c7fa6['save']();
_0x2c7fa6['translate'](_0x7027f9,_0x20c407);
_0x2c7fa6['scale'](0x1,0x1);
this['containerBlue']['draw'](0x0,0x0*_0xf057bc);
this['containerGreen']['draw'](0x0,0x1*_0xf057bc);
this['containerPink']['draw'](0x0,0x2*_0xf057bc);
this['containerRed']['draw'](0x0,0x3*_0xf057bc);
this['containerYellow']['draw'](0x0,0x4*_0xf057bc);
_0x2c7fa6['restore']();

},'drawCover':function(){
var _0x442393=ig['system']['context'];
_0x442393['save']();
_0x442393['fillStyle']='#000000';
_0x442393['globalAlpha']=0.5;
_0x442393['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x442393['restore']();

},'drawBG':function(){
var _0x59b813=ig['system']['context'];
_0x59b813['save']();
_0x59b813['translate'](this['startX'],this['startY']);
this['arrayImage']['bg']['draw'](0x0,0x0);
_0x59b813['restore']();

},'drawText':function(){
var _0x31bf8b=ig['system']['context'];
_0x31bf8b['save']();
_0x31bf8b['translate'](0.5*ig['system']['width'],this['startY']+0x32);
_0x31bf8b['fillStyle']='#FFFFFF';
_0x31bf8b['font']='40px\x20noir-pro-medium';
_0x31bf8b['textAlign']='center';
_0x31bf8b['fillText'](this['title'],0x0,0x0);
_0x31bf8b['strokeStyle']='#FFFFFF';
_0x31bf8b['lineWidth']=0x1;
_0x31bf8b['strokeText'](this['title'],0x0,0x0);
_0x31bf8b['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.window-revive')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
WindowRevive=ig['Entity']['extend']({
'title':'','control':null,'init':function(_0x49d209,_0x363b0f,_0x4a4861){
this['parent'](_0x49d209,_0x363b0f,_0x4a4861);
window['setTimeout'](function(){
this['isReady']=!0x0;

}['bind'](this),0x1f4);

},'isReviving':!0x1,'isReady':!0x1,'update':function(){
ig['game']['isPaused']||(this['parent'](),this['control']['pointer']['isPressed']&&this['isReady']&&!this['isReviving']&&(this['isReviving']=!0x0,this['kill'](),window['setTimeout'](function(){
this['control']['reviveHero']();

}['bind'](this),0x1f4)));

},'draw':function(){
this['parent']();
this['drawCover']();
this['drawText']();

},'drawCover':function(){
var _0x518d1f=ig['system']['context'];
_0x518d1f['save']();
_0x518d1f['fillStyle']='#000000';
_0x518d1f['globalAlpha']=0.5;
_0x518d1f['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x518d1f['restore']();

},'drawText':function(){
var _0x592e82=ig['system']['context'];
_0x592e82['save']();
_0x592e82['translate'](0.5*ig['system']['width'],0.5*ig['system']['height']);
_0x592e82['fillStyle']='#FFFFFF';
_0x592e82['font']='60px\x20noir-pro-medium';
_0x592e82['textAlign']='center';
_0x592e82['fillText'](this['title'],0x0,0xf);
_0x592e82['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.gui.window-tutorial')['requires']('impact.entity')['defines'](function(){
WindowTutorial=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/game/tutorial-box.png'),'arrayImage':{
'buttonClose':new ig['Image']('media/graphics/game/ui/button-close.png'),'buttonBlue':new ig['Image']('media/graphics/game/ui/btn-long-green.png'),'iconCoin':new ig['Image']('media/graphics/game/ui/icon-coin.png')
},'zIndex':ZINDEX_UI,'textAll':[],'textCurrent':'','textIndex':0x0,'init':function(_0x5d4814,_0x106818,_0x297633){
this['parent'](_0x5d4814,_0x106818,_0x297633);
this['textAll']['push'](_STRINGS['Tutorial']['Init']);
this['buttonNext']=ig['game']['spawnEntity'](EntityButton,0x0,0x0,{
'image':this['arrayImage']['buttonBlue'],'cbClicked':this['closeTutorial']['bind'](this),'zIndex':this['zIndex']+0xa,'title':_STRINGS['Game']['Next'],'titleFont':'noir-pro-bold','titleColor':'#041738'
});
this['buttonNext']['pos']['x']=ig['system']['width']-this['arrayImage']['buttonBlue']['width']-0xa;
this['buttonNext']['pos']['y']=this['pos']['y']+this['image']['height']-this['arrayImage']['buttonBlue']['height']-0x14;

},'closeTutorial':function(){
this['buttonNext']&&this['buttonNext']['kill']();
this['kill']();
this['control']&&this['control']['gui']&&(this['control']['gui']['buttonPause']['pos']['y']=0x5);

},'update':function(){
this['parent']();
this['textIndex']<this['textAll']['length']&&(this['textCurrent']+=this['textAll'][this['textIndex']],this['textIndex']++);

},'draw':function(){
this['parent']();
this['drawImage']();
this['drawText']();

},'drawText':function(){
var _0x47f46c=ig['system']['context'],_0x5502bf=0xa,_0x5502bf=0x28,_0x7efcd1=ig['system']['width']-0x32,_0x3ae63b=this['textCurrent']['split']('\x20'),_0x1c28fb=[],_0xc00997='',_0x5256d3=0x0;
_0x47f46c['save']();
_0x47f46c['translate'](_0x5502bf,this['pos']['y']+_0x5502bf+0x20);
_0x47f46c['fillStyle']='#FFFFFF';
_0x47f46c['font']='32px\x20noir-pro-medium';
_0x47f46c['textAlign']='left';
do{
var _0x18789b=_0xc00997,_0xc00997=_0xc00997+_0x3ae63b[_0x5256d3]+'\x20';
_0x47f46c['measureText'](_0xc00997)['width']>_0x7efcd1&&(_0x1c28fb['push'](_0x18789b),_0xc00997='',_0x5256d3--);
_0x5256d3++;

}while(_0x5256d3<_0x3ae63b['length']);
_0x1c28fb['push'](_0xc00997);
for(_0x5256d3=0x0;
_0x5256d3<_0x1c28fb['length'];
_0x5256d3++)_0x47f46c['fillText'](_0x1c28fb[_0x5256d3],0xf,_0x5256d3*_0x5502bf+0x0);
_0x47f46c['restore']();

},'drawImage':function(){
if(this['image']){
var _0x4d8c7b=ig['system']['context'];
_0x4d8c7b['save']();
_0x4d8c7b['translate'](this['pos']['x'],this['pos']['y']);
_0x4d8c7b['globalAlpha']=0.75;
this['image']['draw'](0x0,0x0);
_0x4d8c7b['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.hero-magnet')['requires']('impact.entity','game.entities.vfx.vfx')['defines'](function(){
HeroMagnet=VFX['extend']({
'zIndex':ZINDEX_VFX_UG,'innerImage':new ig['AnimationSheet']('media/graphics/game/vfx/hero-magnet.png',0xcd,0xce),'innerAnimation':null,'init':function(_0x22c9fa,_0x55b5b2,_0x419ec8){
this['parent'](_0x22c9fa,_0x55b5b2,_0x419ec8);
this['innerAnimation']=new ig['Animation'](this['innerImage'],0.1,[0x0]);
this['scaleOriginal']=this['scaleCounter']=0x2*ig['game']['arrayUpgrade'][0x0]['factor'][ig['game']['arrayUpgrade'][0x0]['current']]/0xc8;

},'scaleOriginal':0x1,'scaleCounter':0x1,'scaleFactor':0.02,'alphaCounter':0x1,'update':function(){
ig['game']['isPaused']||(this['innerAnimation']['update'](),this['scaleCounter']-=this['scaleFactor'],this['alphaCounter']-=0.01,0x0>this['scaleCounter']&&(this['scaleCounter']=this['scaleOriginal'],this['alphaCounter']=0x1),0x0>this['alphaCounter']&&(this['alphaCounter']=0x0));

},'draw':function(){
if(!(0x0>=ig['game']['magnetCounter'])){
var _0x3e65f1=ig['system']['context'];
_0x3e65f1['save']();
_0x3e65f1['translate'](this['pos']['x'],this['pos']['y']);
_0x3e65f1['scale'](this['scaleCounter'],this['scaleCounter']);
_0x3e65f1['globalAlpha']=this['alphaCounter'];
this['innerAnimation']['draw'](-0.5*this['innerImage']['width'],-0.5*this['innerImage']['height']);
_0x3e65f1['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.vfx.hero-rush')['requires']('impact.entity','game.entities.vfx.vfx')['defines'](function(){
HeroRush=VFX['extend']({
'zIndex':ZINDEX_VFX_UG,'innerImage':new ig['AnimationSheet']('media/graphics/game/vfx/hero-rush.png',0x15f,0xc4),'innerAnimation':null,'init':function(_0x594f44,_0x373b54,_0x222f77){
this['parent'](_0x594f44,_0x373b54,_0x222f77);
this['innerAnimation']=new ig['Animation'](this['innerImage'],0.1,[0x0]);

},'scaleCounter':0x1,'scaleFactor':0.005,'scaleCounter1':0x1,'scaleFactor1':0.003,'update':function(){
ig['game']['isPaused']||(this['innerAnimation']['update'](),this['scaleCounter']+=this['scaleFactor'],this['scaleCounter1']+=this['scaleFactor1'],1.1<=this['scaleCounter']?this['scaleFactor']=-0x1*Math['abs'](this['scaleFactor']):0x1>=this['scaleCounter']&&(this['scaleFactor']=0x1*Math['abs'](this['scaleFactor'])),1.1<=this['scaleCounter1']?this['scaleFactor1']=-0x1*Math['abs'](this['scaleFactor1']):0x1>=this['scaleCounter1']&&(this['scaleFactor1']=0x1*Math['abs'](this['scaleFactor1'])));

},'draw':function(){
if(!(0x0>=ig['game']['rushCounter'])){
var _0x1a4591=ig['system']['context'];
_0x1a4591['save']();
_0x1a4591['translate'](this['pos']['x'],this['pos']['y']);
_0x1a4591['globalAlpha']=0.5;
this['innerAnimation']['draw'](-0.5*this['innerImage']['width'],-0.5*this['innerImage']['height']);
_0x1a4591['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controls.run-control')['requires']('impact.entity','game.entities.buttons.button','game.entities.pointer','game.entities.pointer-selector','game.entities.background.bg-city','game.entities.background.platform','game.entities.gui.screen-run-gui','game.entities.gui.hitbox','game.entities.gui.window-result','game.entities.gui.window-pause','game.entities.gui.warning','game.entities.bullets.bullet','game.entities.controls.run-helper','game.entities.obstacles.laser','game.entities.obstacles.spike','game.entities.gui.window-upgrade','game.entities.gui.window-revive','game.entities.gui.window-tutorial','game.entities.vfx.hero-shield','game.entities.vfx.hero-magnet','game.entities.vfx.hero-rush')['defines'](function(){
RunControl=RunHelper['extend']({
'imageFlat3x4':new ig['Image']('media/graphics/game/bg/road_flat_3x4.png'),'imageRocket':new ig['Image']('media/graphics/game/obstacle/rocket.png'),'imageBullet':new ig['Image']('media/graphics/game/vfx/bullet.png'),'imageBulletBonus':new ig['Image']('media/graphics/game/vfx/bullet-bonus.png'),'spriteHero':null,'newHero':null,'zIndex':ZINDEX_BG_STATIC,'pointer':null,'jumpCounter':0x0,'isJumping':!0x1,'isJumpingSecond':!0x1,'jumpForceUp':0x0,'jumpForceUpDefault':0x5,'jumpForceDownFactor':0.25,'jumpForceUpFactor':0.5,'status':STATUS_STANDBY,'speed':0x0,'speedMin':0x5,'speedAdjust':0x0,'speedFactor':0.001,'nextPlatform':PLATFORM_FLAT,'factorHeight':67.5,'factorSlope':67.5,'enemySpeed':-0x5,'latestX':0x0,'latestY':0x0,'minY':0x0,'maxY':0x0,'adjustMaxY':0x32,'arrayEnemy':[],'arrayBulletJetPack':[],'arrayBulletObstacle':[],'background':null,'killBelowX':0x0,'platformCounter':0x0,'currentPlatform':'','isFallen':!0x1,'fallenCounter':0x64,'heroMaxX':0x15e,'marginTop':0x7d,'killBelowX':-0x1f4,'init':function(_0xe19252,_0x3efb90,_0x4c7ff0){
this['parent'](_0xe19252,_0x3efb90,_0x4c7ff0);
ig['game']['isPaused']=!0x0;
ig['game']['isStarted']=!0x1;
'firstTime'==ig['game']['load']('firstTime')?(ig['game']['firstTime']=!0x1,this['distance']=0xf,this['prepareFlat']()):(this['distance']=0x32,this['prepareFlat'](),ig['game']['isPaused']=!0x0);
this['initVar']();
this['initBG']();
this['initGUI']();
this['initPlatform']();
this['initHero']();
this['initPointer']();
switch(GAMEMODE){
case'object-preview':this['startGame']();
this['speedFactor']=this['speed']=0x0;
this['spawnEnemy'](0x2ee,0x1f4,ENEMY_DEFAULT);
this['spawnCollectibleCoin'](0x3e8,0x1f4);
_0xe19252=ig['game']['spawnEntity'](Laser,ig['system']['width']+0x1f4,0x12c,{
'length':0x1f4,'control':this
});
this['arrayObstacle']['push'](_0xe19252);
_0xe19252['isRotating']=!0x0;
this['spawnWarningBullet'](ig['system']['width']-0x64,0.2*ig['system']['height']);
this['spawnWarningBullet'](ig['system']['width']-0x64,0.8*ig['system']['height']);
_0xe19252=ig['game']['spawnEntity'](Spike,0x2ee,0x212,{
'control':this
});
this['arrayObstacle']['push'](_0xe19252);
break;
default:ig['game']['firstTime']&&(this['gui']['windowUpgrade']&&this['gui']['windowUpgrade']['closeWindow'](),ig['game']['firstTime']=!0x1,this['initTutorial'](),this['startGame'](),ig['game']['save']('firstTime','firstTime'));

}ig['game']['sortEntitiesDeferred']();

},'windowTutorial':null,'initTutorial':function(){
this['gui']['buttonPause']['pos']['y']=-0xc8;
this['windowTutorial']=ig['game']['spawnEntity'](WindowTutorial,0x0,0x0,{
'control':this,'tutorial':TUTORIAL_JUMP
});

},'spawnWarningBullet':function(_0x321477,_0x3afc22){
ig['game']['spawnEntity'](Warning,_0x321477,_0x3afc22,{
'control':this,'killCB':this['warningBulletKilled']['bind'](this)
});

},'warningBulletKilled':function(_0x17ef49){
this['spawnBulletObstacle'](ig['system']['width']+0x12c,_0x17ef49['pos']['y']);
ig['soundHandler']['sfxPlayer']['play']('missile');

},'initPointer':function(){
this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x32,0x32);

},'initBG':function(){
this['background']=ig['game']['spawnEntity'](BGCity,0x0,0x0,{
'control':this
});

},'initGUI':function(){
this['gui']=ig['game']['spawnEntity'](ScreenRunGUI,0x0,0x0,{
'control':this,'zIndex':ZINDEX_UI
});

},'initVar':function(){
ig['game']['arrayUpgrade'][0x0]['title']=_STRINGS['Game']['DescMagnet'];
ig['game']['arrayUpgrade'][0x1]['title']=_STRINGS['Game']['DescBubble'];
ig['game']['arrayUpgrade'][0x2]['title']=_STRINGS['Game']['DescDouble'];
ig['game']['arrayUpgrade'][0x3]['title']=_STRINGS['Game']['DescForward'];
ig['game']['arrayUpgrade'][0x4]['title']=_STRINGS['Game']['DescHeart'];
if(ig['game']['load']('statusUpgrade'))for(var _0x5a03e6=ig['game']['load']('statusUpgrade'),_0x240f8a=0x0;
_0x240f8a<_0x5a03e6['length'];
_0x240f8a++)ig['game']['arrayUpgrade'][_0x240f8a]['current']=_0x5a03e6[_0x240f8a];
ig['game']['currentHeart']=ig['game']['arrayUpgrade'][UPGRADE_HEARTS]['factor'][ig['game']['arrayUpgrade'][UPGRADE_HEARTS]['current']];
ig['game']['distanceCounter']=0x0;
ig['game']['shieldCounter']=0x0;
ig['game']['swordCounter']=0x0;
ig['game']['shootCounter']=0x0;
ig['game']['doubleCounter']=0x0;
this['adjustMaxY']=ig['game']['rushCounter']=0x0;
this['jumpForceUpDefault']=0x5;
this['latestX']=0x0;
this['minY']=0x2*ig['system']['height']/0x4;
this['maxY']=this['latestY']=0x4*ig['system']['height']/0x5+this['adjustMaxY'];

},'pauseAll':function(){
this['spriteHero']&&(this['spriteHero']['pause']=!0x0);
for(var _0x625368=this['arrayEnemy'],_0x5d07a0=0x0;
_0x5d07a0<_0x625368['length'];
_0x5d07a0++)_0x625368[_0x5d07a0]['pause']=!0x0;

},'unpauseAll':function(){
this['spriteHero']['pause']=!0x1;
for(var _0x10fca0=this['arrayEnemy'],_0x1f439e=0x0;
_0x1f439e<_0x10fca0['length'];
_0x1f439e++)_0x10fca0[_0x1f439e]['pause']=!0x1;

},'updateCamera':function(){
this['spriteHero']&&(ig['game']['cameraY']=this['spriteHero']['pos']['y']<this['marginTop']?this['marginTop']-this['spriteHero']['pos']['y']:0x0);

},'sfxCoinDelay':0x1,'playSFXCoin':function(){
0x0<this['sfxCoinDelay']||(this['sfxCoinDelay']=0x1,ig['soundHandler']['sfxPlayer']['play']('coin'));

},'sfxShootDelay':0x1,'playSFXShoot':function(){
0x0<this['sfxShootDelay']||(this['sfxShootDelay']=0x1,ig['soundHandler']['sfxPlayer']['play']('shoot2'));

},'update':function(){
if(!ig['game']['isPaused']&&(this['parent'](),!ig['game']['isPaused']&&(0x0<this['sfxCoinDelay']&&(this['sfxCoinDelay']-=0.1),0x0<this['sfxShootDelay']&&(this['sfxShootDelay']-=0.1),this['updatePositionYHero'](),this['updateBulletJetPack'](),this['status']!=STATUS_END&&(this['updateBulletObstacle'](),this['updateGUI'](),this['updateCamera'](),this['status']!=STATUS_STOP&&(this['updateHeroMaxY'](),this['updateVFXHero'](),this['status']!=STATUS_STANDBY)))))switch(this['updateHeroAnimation'](),this['detectJump'](),this['updatePowerUp'](),this['initPlatform'](),this['updatePlatform'](),this['updateCollectible'](),this['updateObstacle'](),this['updateVFX'](),this['updateEnemy'](),this['speedAdjust']+=this['speedFactor'],GAMEMODE){
case'object-preview':console['log']('object-preview');
break;
default:console['log']('spawnSpecialObstacle'),this['spawnSpecialObstacle']();

}
},'updateGUI':function(){
this['gui']&&this['gui']['statusDistance']&&(this['gui']['statusDistance']['distanceCounter']=ig['game']['distanceCounter'],this['gui']['statusDistance']['distanceMax']=ig['game']['distanceMax']);

},'delayBulletObstacle':0xa,'spawnSpecialObstacle':function(){
this['delayBulletObstacle']-=ig['system']['tick'];
if(0x0>=this['delayBulletObstacle']){
this['delayBulletObstacle']=0x8;
var _0x401d0e=[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc],_0x401d0e=_0x401d0e[Math['floor'](Math['random']()*_0x401d0e['length'])];
console['log']('index',_0x401d0e);
switch(_0x401d0e){
case 0x1:this['spawnWarningBullet'](ig['system']['width']-0x64,0.2*ig['system']['height']);
break;
case 0x2:this['spawnWarningBullet'](ig['system']['width']-0x64,0.3*ig['system']['height']);
break;
case 0x3:this['spawnWarningBullet'](ig['system']['width']-0x64,0.4*ig['system']['height']);
break;
case 0x4:this['spawnWarningBullet'](ig['system']['width']-0x64,0.5*ig['system']['height']);
break;
case 0x5:this['spawnWarningBullet'](ig['system']['width']-0x64,0.6*ig['system']['height']);
break;
case 0x6:this['spawnWarningBullet'](ig['system']['width']-0x64,0.7*ig['system']['height']);
break;
case 0x7:this['spawnWarningBullet'](ig['system']['width']-0x64,0.8*ig['system']['height']);
break;
case 0x8:this['spawnWarningBullet'](ig['system']['width']-0x64,0.2*ig['system']['height']);
this['spawnWarningBullet'](ig['system']['width']-0x64,0.8*ig['system']['height']);
break;
case 0x9:this['spawnWarningBullet'](ig['system']['width']-0x64,0.2*ig['system']['height']);
this['spawnWarningBullet'](ig['system']['width']-0x64,0.3*ig['system']['height']);
break;
case 0xa:this['spawnWarningBullet'](ig['system']['width']-0x64,0.7*ig['system']['height']);
this['spawnWarningBullet'](ig['system']['width']-0x64,0.8*ig['system']['height']);
break;
case 0xb:this['spawnWarningBullet'](ig['system']['width']-0x64,0.2*ig['system']['height']);
this['spawnWarningBullet'](ig['system']['width']-0x64,0.4*ig['system']['height']);
break;
case 0xc:_0x401d0e=ig['game']['spawnEntity'](Spike,ig['system']['width']+0x12c,0x212,{
'control':this
});
this['arrayObstacle']['push'](_0x401d0e);
break;
default:0xa<ig['game']['distanceCounter']&&this['spawnEnemy'](ig['system']['width']+0x12c,this['latestY'],ENEMY_DEFAULT,_0x401d0e);

}
}
},'testJumpCounter':0x64,'testJump':function(){
this['testJumpCounter']--;
0x0>this['testJumpCounter']&&(this['testJumpCounter']=0x64,this['doJump']());

},'updateHeroAnimation':function(){
if(this['spriteHero']&&(0x0<this['heroAnimationCounter']&&this['heroAnimationCounter']--,0x0==this['heroAnimationCounter']))switch(this['spriteHero']['animationName']){
case ANIMATION_SLASH:this['animationHeroRun']();
break;
case ANIMATION_JUMP_START:this['heroAnimationCounter']=0x19,this['spriteHero']['setAnimationByName'](ANIMATION_JUMP_LAND);

}
},'updateVFX':function(){
for(var _0x2ae602=this['arrayVFX'],_0x4a25fc=0x0;
_0x4a25fc<_0x2ae602['length'];
_0x4a25fc++){
var _0x484969=_0x2ae602[_0x4a25fc];
_0x484969['moveable']&&(_0x484969['pos']['x']-=this['getSpeed']());

}
},'updateVFXHero':function(){
this['spriteHero']&&(this['heroShield']&&(this['heroShield']['pos']['x']=this['spriteHero']['pos']['x']),this['heroShield']&&(this['heroShield']['pos']['y']=this['spriteHero']['pos']['y']),this['heroMagnet']&&(this['heroMagnet']['pos']['x']=this['spriteHero']['pos']['x']),this['heroMagnet']&&(this['heroMagnet']['pos']['y']=this['spriteHero']['pos']['y']),this['heroRush']&&(this['heroRush']['pos']['x']=this['spriteHero']['pos']['x']-0x50),this['heroRush']&&(this['heroRush']['pos']['y']=this['spriteHero']['pos']['y']));

},'updatePowerUp':function(){
0x0<ig['game']['rushCounter']?(ig['game']['rushCounter']-=ig['system']['tick'],ig['game']['shieldCounter']=ig['game']['rushCounter'],0x0>=ig['game']['rushCounter']&&this['isRushing']&&(this['doJump'](),this['isRushing']=!0x1,ig['game']['shieldCounter']=0x5,this['speed']=this['speedMin'])):(0x0<ig['game']['invulCounter']&&(ig['game']['invulCounter']-=ig['system']['tick']),0x0<ig['game']['magnetCounter']&&(ig['game']['magnetCounter']-=ig['system']['tick']),0x0<ig['game']['shieldCounter']&&(ig['game']['shieldCounter']-=ig['system']['tick']),0x0<ig['game']['swordCounter']&&(ig['game']['swordCounter']-=ig['system']['tick']),0x0<ig['game']['shootCounter']&&(ig['game']['shootCounter']-=ig['system']['tick']),0x0<ig['game']['doubleCounter']&&(ig['game']['doubleCounter']-=ig['system']['tick']));

},'draw':function(){
this['parent']();
this['drawHitBoxEnemy']();

},'drawHitBoxEnemy':function(){
for(var _0x2a0d61=this['arrayEnemy'],_0x2eb0a6=0x0;
_0x2eb0a6<_0x2a0d61['length'];
_0x2eb0a6++)this['drawHitBoxSprite'](_0x2a0d61[_0x2eb0a6]);

},'drawHitBoxSprite':function(_0x4bde70){
if(null!=_0x4bde70&&0x0!=ig['game']['hitBoxAlpha'])for(var _0x47b55d=0x0;
_0x47b55d<_0x4bde70['hitBox']['length'];
_0x47b55d++){
var _0x22f277=_0x4bde70['hitBox'][_0x47b55d],_0xabe48d=ig['system']['context'];
_0xabe48d['save']();
_0xabe48d['fillStyle']='#FFFFFF';
_0xabe48d['globalAlpha']=ig['game']['hitBoxAlpha'];
_0xabe48d['fillRect'](_0x4bde70['pos']['x']+_0x22f277['x'],_0x4bde70['pos']['y']+_0x22f277['y'],_0x22f277['width'],_0x22f277['height']);
_0xabe48d['restore']();

}
},'getSpeed':function(){
return this['status']!=STATUS_RUNNING?0x0:this['speed']+this['speedAdjust'];

},'updateHeroMaxY':function(){
if(this['spriteHero']){
var _0x571e19=this['updateMaxYHero'](this['spriteHero']);
this['spriteHero']['maxY']=_0x571e19;

}
},'updateEnemy':function(){
for(var _0x3e224e=this['arrayEnemy'],_0x1726d1=[],_0x52c8f3=0x0;
_0x52c8f3<_0x3e224e['length'];
_0x52c8f3++){
var _0x5ab678=_0x3e224e[_0x52c8f3];
_0x5ab678['pos']['x']-=_0x5ab678['speed']+this['getSpeed']();
_0x5ab678['pos']['y']=this['updateMaxYHero'](_0x5ab678);
if(0x0>_0x5ab678['pos']['x'])this['distinctPush'](_0x1726d1,_0x5ab678);
else if(_0x5ab678['animationName']!=ANIMATION_ENEMY_DEAD&&0x0>=ig['game']['invulCounter']&&this['collisionDetection'](_0x5ab678,this['spriteHero']))if(0x0<ig['game']['shieldCounter']||0x0<ig['game']['swordCounter']){
var _0x2ededc=_0x5ab678['pos']['x']+_0x5ab678['hitBox'][0x0]['x']+0.5*_0x5ab678['hitBox'][0x0]['width'],_0x2d6e6f=_0x5ab678['pos']['y']+_0x5ab678['hitBox'][0x0]['y']+0.5*_0x5ab678['hitBox'][0x0]['height'];
ig['soundHandler']['sfxPlayer']['play']('hit');
this['spawnVFXExplosion'](_0x2ededc,_0x2d6e6f);
_0x5ab678['setAnimationByName'](ANIMATION_ENEMY_DEAD);
_0x5ab678['doDead']();
ig['game']['coinCounter']+=0x5;
ig['game']['enemyCounter']++;
this['distinctPush'](_0x1726d1,_0x5ab678);

}else this['heroFallen']();

}this['removeArrayKill'](_0x1726d1,this['arrayEnemy']);

},'distinctPush':function(_0x2a0b83,_0x401b8b){
_0x2a0b83&&(0x0<=_0x2a0b83['indexOf'](_0x401b8b)||_0x2a0b83['push'](_0x401b8b));

},'spawnBulletObstacle':function(_0x14e4ef,_0x3432f7){
var _0x31efef=ig['game']['spawnEntity'](Bullet,_0x14e4ef,_0x3432f7,{
'directionAngle':0x0,'control':this,'speed':-0x19,'hitBox':[{
'x':0x0,'y':0x0,'width':this['imageRocket']['width'],'height':this['imageRocket']['height']
}],'imageRotation':0xb4,'image':this['imageRocket'],'scale':{
'x':0x1,'y':0x1
},'zIndex':ZINDEX_VFX_UG
});
this['arrayBulletObstacle']['push'](_0x31efef);
ig['game']['sortEntitiesDeferred']();

},'spawnBulletJetPack':function(){
var _0x5d1c16=this['spriteHero']['pos']['x']+(0x50*Math['random']()-0x28)-0x5,_0x4cdc74=this['imageBullet'];
0x0<ig['game']['doubleCounter']&&(_0x4cdc74=this['imageBulletBonus']);
_0x4cdc74=ig['game']['spawnEntity'](Bullet,_0x5d1c16,this['spriteHero']['pos']['y'],{
'image':_0x4cdc74,'directionAngle':0x5a,'control':this,'speed':0xf,'zIndex':ZINDEX_VFX_BG,'scale':{
'x':0.75,'y':0.75
},'hitBox':[{
'x':0x0,'y':0x0,'width':0x1e,'height':0x1e
}]
});
0.7<Math['random']()&&(ig['game']['spawnEntity'](SparkObject,_0x5d1c16,this['spriteHero']['pos']['y']+0x1e,{
'index':SPARK_DUST,'zIndex':ZINDEX_VFX_BG,'movement':SPARK_STATIC
}),ig['game']['sortEntitiesDeferred']());
this['playSFXShoot']();
ig['game']['sortEntitiesDeferred']();
this['arrayBulletJetPack']['push'](_0x4cdc74);

},'firstTimeDown':!0x1,'shootMax':0x5,'shootCounter':0x0,'updatePositionYHero':function(){
if(this['spriteHero'])if(this['isJumping']){
this['pointer']['isPressed']&&this['status']==STATUS_RUNNING?(this['spriteHero']['pos']['y']-this['jumpForceUp']>this['marginTop']?(this['jumpForceUp']+=this['jumpForceUpFactor'],this['spriteHero']['pos']['y']-=this['jumpForceUp']):this['spriteHero']['pos']['y']=this['marginTop'],0x0>=this['shootCounter']&&(this['spawnBulletJetPack'](),this['shootCounter']=this['shootMax']),this['shootCounter']--,this['spriteHero']['animationName']!=ANIMATION_JUMP_START&&(this['spriteHero']['animationName']=ANIMATION_JUMP_START)):(this['spriteHero']['pos']['y']<=this['marginTop']&&(this['jumpForceUp']=0.5*-this['jumpForceDownFactor']),this['jumpForceUp']-=this['jumpForceDownFactor'],this['spriteHero']['pos']['y']-=this['jumpForceUp'],this['spriteHero']['pos']['y']<this['marginTop']&&(this['spriteHero']['pos']['y']=this['marginTop']));
this['spriteHero']['pos']['y']>=this['spriteHero']['maxY']&&(this['spriteHero']['pos']['y']=this['spriteHero']['maxY'],this['isJumpingSecond']=this['isJumping']=!0x1,this['spriteHero']['animationName']!=ANIMATION_SLASH&&this['animationHeroRun']());
for(var _0x58bee6=[],_0x130ed3=this['arrayEnemy'],_0x324d74=0x0;
_0x324d74<_0x130ed3['length'];
_0x324d74++){
var _0x59322d=_0x130ed3[_0x324d74];
this['collisionDetection'](_0x59322d,this['spriteHero'])&&0x0>=ig['game']['invulCounter']&&(0x3c<_0x59322d['pos']['y']-this['spriteHero']['pos']['y']&&0x82>_0x59322d['pos']['y']-this['spriteHero']['pos']['y']&&0x0>this['jumpForceUp']&&this['status']!=STATUS_END&&_0x59322d['animationName']!=ANIMATION_ENEMY_DEAD)&&_0x58bee6['push'](_0x59322d);

}if(_0x130ed3=_0x58bee6)for(_0x324d74=0x0;
_0x324d74<_0x130ed3['length'];
_0x324d74++)_0x59322d=_0x130ed3[_0x324d74],ig['soundHandler']['sfxPlayer']['play']('powerup'),this['jumpForceUp']=0xa,this['arrayEnemy']['splice'](this['arrayEnemy']['indexOf'](_0x59322d),0x1),_0x59322d['setAnimationByName'](ANIMATION_ENEMY_DEAD),_0x59322d['doDead'](),ig['game']['coinCounter']+=0x5,ig['game']['enemyCounter']++;

}else 0x0<ig['game']['rushCounter']||(this['spriteHero']['pos']['y']=this['spriteHero']['maxY'],this['spriteHero']['animationName']!=ANIMATION_SLASH&&this['animationHeroRun']());

},'hideX':-0x64,'isRushing':!0x1,'startGame':function(){
this['status']=STATUS_RUNNING;
this['speed']=this['speedMin'];
this['jumpCounter']=0xa;
ig['game']['isPaused']=!0x1;
ig['game']['isStarted']=!0x0;
ig['soundHandler']['sfxPlayer']['play']('missile');
this['animationHeroRun']();
this['gui']&&this['gui']['buttonStart']['kill']();
this['spark']&&this['spark']['kill']();
0x0<ig['game']['arrayUpgrade'][0x3]['current']?(ig['game']['rushMax']=ig['game']['rushCounter']=ig['game']['arrayUpgrade'][0x3]['current'],this['spriteHero']['setAnimationByName'](ANIMATION_JUMP_START),this['spriteHero']['pos']['y']=0x12c,this['speed']=0x32,this['isRushing']=!0x0,ig['soundHandler']['sfxPlayer']['play']('missile')):this['isJumping']=!0x0;
for(var _0x46c1a0=[],_0x5afb03=0x0;
_0x5afb03<ig['game']['arrayUpgrade']['length'];
_0x5afb03++)_0x46c1a0['push'](ig['game']['arrayUpgrade'][_0x5afb03]['current']);
ig['game']['save']('statusUpgrade',_0x46c1a0);
this['gui']['buttonPause']&&(this['gui']['buttonPause']['visible']=!0x0);
this['gui']['statusDistance']&&(this['gui']['statusDistance']['visible']=!0x0);
this['tween']({
'spriteHero':{
'pos':{
'x':this['heroMaxX']
}
}
},0.75)['start']();

},'animationHeroRun':function(){
this['spriteHero']&&this['status']==STATUS_RUNNING&&(0x0<ig['game']['rushCounter']?this['spriteHero']['setAnimationByName'](ANIMATION_JUMP_LAND):0x0<ig['game']['swordCounter']?this['spriteHero']['animationName']!=ANIMATION_RUN_SWORD&&this['spriteHero']['setAnimationByName'](ANIMATION_RUN_SWORD):this['spriteHero']['animationName']!=ANIMATION_RUN&&this['spriteHero']['setAnimationByName'](ANIMATION_RUN));

},'detectJump':function(){
!(0x0<ig['game']['rushCounter'])&&this['status']!=STATUS_STANDBY&&this['spriteHero']&&(0x0<this['jumpCounter']&&this['jumpCounter']--,this['pointer']['isPressed']&&this['pointer']['pos']['y']<ig['system']['height']-0x32&&(0x0==this['jumpCounter']&&!this['isJumping'])&&this['doJump']());

},'doJump':function(){
this['spriteHero']&&(this['windowTutorial']&&(this['windowTutorial']['closeTutorial'](),this['windowTutorial']=null),this['isJumping']&&(this['isJumpingSecond']=!0x0),this['jumpForceUp']=this['jumpForceUpDefault'],this['jumpCounter']=0x14,this['isJumping']=!0x0,0x0<ig['game']['swordCounter']?(this['heroAnimationCounter']=0xa,this['spriteHero']['setAnimationByName'](ANIMATION_JUMP_ROLL_TRANSITION)):(this['heroAnimationCounter']=0xa,this['spriteHero']['setAnimationByName'](ANIMATION_JUMP_START)));

},'updateMaxYHero':function(_0x44e04b){
var _0x3aacae=this['detectCurrentPlatform'](_0x44e04b);
if(null!=_0x3aacae){
var _0x3ed7d7=_0x3aacae['pos']['y'];
_0x44e04b=_0x44e04b['pos']['x']-_0x3aacae['pos']['x'];
var _0x2bf7d3=_0x3aacae['image']['width'],_0x16d59b=0x0;
switch(_0x3aacae['title']){
case PLATFORM_SLOPE:_0x16d59b=_0x44e04b/_0x2bf7d3*this['factorSlope'];
break;
case PLATFORM_HILL:_0x16d59b=_0x44e04b/_0x2bf7d3*-this['factorSlope']+this['factorHeight'];

}return _0x3ed7d7+_0x16d59b;

}
},'detectCurrentPlatform':function(_0x37791b){
_0x37791b=_0x37791b['pos']['x'];
for(var _0x402a1f=this['arrayPlatform'],_0x2159cf=0x0;
_0x2159cf<_0x402a1f['length'];
_0x2159cf++){
var _0x4eeae4=_0x402a1f[_0x2159cf];
if(_0x37791b>=_0x4eeae4['pos']['x']&&_0x37791b<_0x4eeae4['pos']['x']+_0x4eeae4['image']['width'])return _0x4eeae4;

}
},'initPlatform':function(){
for(this['latestX']=this['getPlatformLatestX']();
this['latestX']<0x2*ig['system']['width'];
){
this['arrayPlatformDesign']['length']||(this['windowTutorial']?(this['distance']=0xa,this['prepareSingleFlat']()):(this['distance']=0x140,this['preparePlatform'](!0x1)));
var _0x1a1c36=null,_0xfd172=this['arrayPlatformDesign']['shift']();
this['latestY']+=0x0;
_0x1a1c36=this['spawnPlatformBG'](this['imageFlat3x4'],PLATFORM_FLAT);
this['spawnObject'](_0x1a1c36,_0xfd172);
this['arrayPlatform']['push'](_0x1a1c36);
this['latestX']=this['getPlatformLatestX']();

}
},'lastPowerUp':0x0,'spawnObject':function(_0x15cba8,_0x32efc0){
switch(GAMEMODE){
case'object-preview':return;

}var _0x18c6bd=_0x32efc0['object'];
if(_0x18c6bd)for(var _0x40522a=0x0;
_0x40522a<_0x18c6bd['length'];
_0x40522a++){
var _0x2f2264=_0x18c6bd[_0x40522a],_0x2eff1a=0x0,_0x2cfc68=0x0;
_0x2f2264['posX']&&(_0x2eff1a=_0x2f2264['posX']);
_0x2f2264['posY']&&(_0x2cfc68=_0x2f2264['posY']);
_0x2f2264=_0x2f2264['title'];
_0x2f2264==OBSTACLE_LASER_STATIC_ROTATING&&(_0x2f2264=-0x1,0x32<ig['game']['distanceCounter']&&(_0x2f2264=OBSTACLE_LASER_STATIC_LEFT),0x3c<ig['game']['distanceCounter']&&(_0x2f2264=OBSTACLE_LASER_STATIC_ROTATING));
_0x2f2264==OBSTACLE_LASER_STATIC_UP&&(_0x2f2264=-0x1,0x32<ig['game']['distanceCounter']&&(_0x2f2264=OBSTACLE_LASER_STATIC_UP));
_0x2f2264==OBSTACLE_LASER_STATIC_DOWN&&(_0x2f2264=-0x1,0x32<ig['game']['distanceCounter']&&(_0x2f2264=OBSTACLE_LASER_STATIC_DOWN));
if(this['lastPowerUp']==_0x2f2264)switch(_0x2f2264){
case POWER_UP_DOUBLE:_0x2f2264=POWER_UP_SHIELD;
break;
case POWER_UP_MAGNET:_0x2f2264=POWER_UP_DOUBLE;
break;
case POWER_UP_SHIELD:_0x2f2264=POWER_UP_MAGNET;

}switch(_0x2f2264){
case OBSTACLE_LASER_STATIC_UP:if(NO_OBJECT)return;
_0x2eff1a=_0x15cba8['pos']['x']+0.5*_0x15cba8['image']['width']+_0x2eff1a;
_0x2cfc68=_0x15cba8['pos']['y']+_0x2cfc68;
_0x2cfc68=ig['game']['spawnEntity'](Laser,_0x2eff1a,_0x2cfc68,{
'length':0xc8,'control':this,'type':'static','rotateCounter':-0x5a
});
this['arrayObstacle']['push'](_0x2cfc68);
break;
case OBSTACLE_LASER_STATIC_DOWN:if(NO_OBJECT)return;
_0x2eff1a=_0x15cba8['pos']['x']+0.5*_0x15cba8['image']['width']+_0x2eff1a;
_0x2cfc68=_0x15cba8['pos']['y']+_0x2cfc68;
_0x2cfc68=ig['game']['spawnEntity'](Laser,_0x2eff1a,_0x2cfc68,{
'length':0xc8,'control':this,'type':'static','rotateCounter':0x5a
});
this['arrayObstacle']['push'](_0x2cfc68);
break;
case OBSTACLE_LASER_STATIC_LEFT:if(NO_OBJECT)return;
_0x2eff1a=_0x15cba8['pos']['x']+0.5*_0x15cba8['image']['width']+_0x2eff1a;
_0x2cfc68=_0x15cba8['pos']['y']+_0x2cfc68;
_0x2cfc68=ig['game']['spawnEntity'](Laser,_0x2eff1a,_0x2cfc68,{
'length':0xc8,'control':this,'type':'static','rotateCounter':0xb4
});
this['arrayObstacle']['push'](_0x2cfc68);
break;
case OBSTACLE_LASER_STATIC_RIGHT:if(NO_OBJECT)return;
_0x2eff1a=_0x15cba8['pos']['x']+0.5*_0x15cba8['image']['width']+_0x2eff1a;
_0x2cfc68=_0x15cba8['pos']['y']+_0x2cfc68;
_0x2cfc68=ig['game']['spawnEntity'](Laser,_0x2eff1a,_0x2cfc68,{
'length':0xc8,'control':this,'type':'static','rotateCounter':0x0
});
this['arrayObstacle']['push'](_0x2cfc68);
break;
case OBSTACLE_LASER_STATIC_ROTATING:if(NO_OBJECT)return;
_0x2eff1a=_0x15cba8['pos']['x']+0.5*_0x15cba8['image']['width']+_0x2eff1a;
_0x2cfc68=_0x15cba8['pos']['y']+_0x2cfc68;
Math['random']();
_0x2f2264=0xc8;
_0x2cfc68=ig['game']['spawnEntity'](Laser,_0x2eff1a,_0x2cfc68,{
'length':_0x2f2264,'control':this
});
this['arrayObstacle']['push'](_0x2cfc68);
_0x2cfc68['isRotating']=!0x0;
break;
case COLLECTIBLE_GOLD:_0x2eff1a=_0x15cba8['pos']['x']+0.5*_0x15cba8['image']['width']+_0x2eff1a;
_0x2cfc68=_0x15cba8['pos']['y']+_0x2cfc68;
this['spawnCollectibleCoin'](_0x2eff1a,_0x2cfc68);
break;
case POWER_UP_SHIELD:this['lastPowerUp']=POWER_UP_SHIELD;
_0x2eff1a=_0x15cba8['pos']['x']+0.5*_0x15cba8['image']['width']+_0x2eff1a;
_0x2cfc68=_0x15cba8['pos']['y']+_0x2cfc68;
this['spawnCollectiblePowerUp'](_0x2eff1a,_0x2cfc68,POWER_UP_SHIELD);
break;
case POWER_UP_DOUBLE:this['lastPowerUp']=POWER_UP_DOUBLE;
_0x2eff1a=_0x15cba8['pos']['x']+0.5*_0x15cba8['image']['width']+_0x2eff1a;
_0x2cfc68=_0x15cba8['pos']['y']+_0x2cfc68;
this['spawnCollectiblePowerUp'](_0x2eff1a,_0x2cfc68,POWER_UP_DOUBLE);
break;
case POWER_UP_MAGNET:this['lastPowerUp']=POWER_UP_MAGNET,_0x2eff1a=_0x15cba8['pos']['x']+0.5*_0x15cba8['image']['width']+_0x2eff1a,_0x2cfc68=_0x15cba8['pos']['y']+_0x2cfc68,this['spawnCollectiblePowerUp'](_0x2eff1a,_0x2cfc68,POWER_UP_MAGNET);

}
}
},'hitboxHero':null,'initHero':function(){
NO_OBJECT||(this['spriteHero']=ig['game']['spawnEntity'](SpriterHero,-0x64,0xfa,{
'type':'hero','zIndex':ZINDEX_PLAYER,'control':this,'hitBox':[{
'x':-0x28,'y':-0x37,'width':0x50,'height':0x6e
}]
}),this['spriteHero']['entityName']=HERO_RED,this['spriteHero']['setAnimationByName'](ANIMATION_POSE),this['spriteHero']['scale']={
'x':ig['game']['heroScale'],'y':ig['game']['heroScale']
},this['heroShield']=ig['game']['spawnEntity'](HeroShield,0x0,0x0,{
'zIndex':ZINDEX_VFX_UG,'control':this
}),this['heroMagnet']=ig['game']['spawnEntity'](HeroMagnet,0x0,0x0,{
'zIndex':ZINDEX_VFX_UG,'control':this
}),this['heroRush']=ig['game']['spawnEntity'](HeroRush,0x0,0x0,{
'zIndex':ZINDEX_VFX_UG,'control':this
}),this['spark']=ig['game']['spawnEntity'](Spark,this['spriteHero']['pos']['x'],this['spriteHero']['pos']['y']-0x4b,{
'zIndex':ZINDEX_VFX_BG,'index':SPARK_BLUE_STAR,'movement':SPARK_SPARK
}),this['hitboxHero']=ig['game']['spawnEntity'](HitBox,this['spriteHero']['pos']['x'],this['spriteHero']['pos']['y']-0x4b,{
'control':this
}));

},'spawnEnemy':function(_0x1d684f,_0x5bc4ab,_0x22dff2,_0x3b16c1){
if(!NO_OBJECT){
var _0x1c1acc='minion1';
switch(_0x3b16c1){
case 0x0:_0x1c1acc='minion1';
break;
case 0x1:_0x1c1acc='minion2';
break;
default:_0x1c1acc='minion3';

}_0x1d684f=ig['game']['spawnEntity'](SpriterHero,_0x1d684f,_0x5bc4ab,{
'type':_0x1c1acc,'zIndex':ZINDEX_ENEMY,'control':this,'hitBox':[{
'x':-0x28*ig['game']['defaultScale']/ ig['game']['rrsvScale'],'y':-0x28,'width':0x50*ig['game']['defaultScale']/ ig['game']['rrsvScale'],'height':0x50
}]
});
switch(GAMEMODE){
case'object-preview':_0x1d684f['speed']=0x0;
break;
default:_0x1d684f['speed']=-0x1*(0x5*Math['random']()+0x1);

}_0x1d684f['setAnimationByName'](ANIMATION_ENEMY_WALK);
_0x1d684f['scale']={
'x':ig['game']['charScale'],'y':ig['game']['charScale']
};
_0x1d684f['title']=_0x22dff2;
0.5>Math['random']()&&(_0x1d684f['speed']*=-0x1,_0x1d684f['scale']={
'x':-ig['game']['charScale'],'y':ig['game']['charScale']
});
this['arrayEnemy']['push'](_0x1d684f);
ig['game']['sortEntitiesDeferred']();

}
},'spawnPlatformBG':function(_0x4f3c37,_0x5244ff){
this['currentPlatform']=_0x5244ff;
var _0x2bebae=ig['game']['spawnEntity'](Platform,this['latestX'],this['latestY'],{
'image':_0x4f3c37,'title':_0x5244ff,'zIndex':ZINDEX_PLATFORM,'visible':!0x1
});
_0x2bebae['image']['cameraFactorY']=0x1;
ig['game']['sortEntitiesDeferred']();
this['platformCounter']++;
return _0x2bebae;

},'getPlatformLatestX':function(){
if(0x1>this['arrayPlatform']['length'])return 0x0;
var _0x175872=this['arrayPlatform'][this['arrayPlatform']['length']-0x1];
return _0x175872['pos']['x']+_0x175872['image']['width'];

},'updatePlatform':function(){
for(var _0x24bc10=[],_0x533267=this['arrayPlatform'],_0x444143=0x0;
_0x444143<_0x533267['length'];
_0x444143++){
var _0x21e122=_0x533267[_0x444143];
_0x21e122['pos']['x']-=this['getSpeed']();
_0x21e122['pos']['x']+_0x21e122['image']['width']<this['killBelowX']&&this['distinctPush'](_0x24bc10,_0x21e122);

}this['windowTutorial']||(ig['game']['distanceCounter']+=_0x24bc10['length']);
this['removeArrayKill'](_0x24bc10,this['arrayPlatform']);
ig['game']['distanceCounter']>=ig['game']['distanceMax']&&ig['game']['director']['loadLevel'](0x2);

},'updateCollectible':function(){
for(var _0xeeaade=[],_0x1514ee=this['arrayCollectible'],_0x567cb5=0x0;
_0x567cb5<_0x1514ee['length'];
_0x567cb5++){
var _0x382d39=_0x1514ee[_0x567cb5],_0x440bda=this['spriteHero']['pos'],_0x54e378=_0x382d39['pos'];
0x0<ig['game']['magnetCounter']?Math['sqrt'](Math['pow'](_0x440bda['x']-_0x54e378['x'],0x2)+Math['pow'](_0x440bda['y']-_0x54e378['y'],0x2))>ig['game']['arrayUpgrade'][0x0]['factor'][ig['game']['arrayUpgrade'][0x0]['current']]?_0x382d39['pos']['x']-=this['getSpeed']():(_0x440bda=0xb4*Math['atan2'](_0x54e378['y']-(_0x440bda['y']+0xa*Math['random']()-0x14),_0x54e378['x']-(_0x440bda['x']+0xa*Math['random']()-0x14))/Math['PI'],_0x382d39['isMagnetized']=!0x0,_0x382d39['directionAngle']=_0x440bda+0xb4,_0x382d39['originalPos']=_0x382d39['pos']):_0x382d39['pos']['x']-=this['getSpeed']();
_0x382d39['pos']['x']+_0x382d39['hitBox'][0x0]['x']+_0x382d39['hitBox'][0x0]['width']<this['killBelowX']?(_0x382d39['isRetrieved']=!0x1,_0xeeaade['push'](_0x382d39)):this['collisionDetection'](_0x382d39,this['spriteHero'])&&(_0x382d39['isRetrieved']=!0x0,_0xeeaade['push'](_0x382d39));

}if(_0x1514ee=_0xeeaade)for(_0x567cb5=0x0;
_0x567cb5<_0x1514ee['length'];
_0x567cb5++){
_0x382d39=_0x1514ee[_0x567cb5];
_0xeeaade=this['arrayCollectible']['indexOf'](_0x382d39);
this['arrayCollectible']['splice'](_0xeeaade,0x1);
switch(_0x382d39['title']){
case COLLECTIBLE_GOLD:_0x382d39['isRetrieved']&&(ig['game']['coinCounter']++,this['playSFXCoin']());
break;
case POWER_UP_SHIELD:_0x382d39['isRetrieved']&&(ig['game']['shieldMax']=ig['game']['shieldCounter']=0xa,ig['soundHandler']['sfxPlayer']['play']('powerup'));
break;
case POWER_UP_DOUBLE:_0x382d39['isRetrieved']&&(ig['game']['doubleMax']=ig['game']['doubleCounter']=0xa,ig['soundHandler']['sfxPlayer']['play']('powerup'));
break;
case POWER_UP_MAGNET:_0x382d39['isRetrieved']&&(ig['game']['magnetMax']=ig['game']['magnetCounter']=0xa,ig['soundHandler']['sfxPlayer']['play']('powerup'));

}this['spawnVFXCoinCenter'](_0x382d39['pos']['x'],_0x382d39['pos']['y']);
_0x382d39['kill']();

}
},'updateBulletObstacle':function(){
for(var _0x5adc8f=[],_0x5bd514=this['arrayBulletObstacle'],_0x4552ee=0x0;
_0x4552ee<_0x5bd514['length'];
_0x4552ee++){
var _0x40919e=_0x5bd514[_0x4552ee];
_0x40919e['updateDirection']();
0.7<Math['random']()&&(ig['game']['spawnEntity'](SparkObject,_0x40919e['pos']['x']+_0x40919e['newPos']['x'],_0x40919e['pos']['y']+_0x40919e['newPos']['y']+(0xa-0x14*Math['random']()),{
'index':SPARK_DUST,'zIndex':ZINDEX_VFX_BG,'movement':SPARK_STATIC
}),ig['game']['sortEntitiesDeferred']());
if(_0x40919e['pos']['x']+_0x40919e['newPos']['x']<this['killBelowX']||-0x1f4>_0x40919e['pos']['y']+_0x40919e['newPos']['y']||_0x40919e['pos']['x']+_0x40919e['newPos']['x']>ig['system']['width']+0x1f4||_0x40919e['pos']['y']+_0x40919e['newPos']['y']>this['spriteHero']['maxY']){
_0x4552ee=this['arrayBulletObstacle']['indexOf'](_0x40919e);
_0x40919e['kill']();
this['arrayBulletObstacle']['splice'](_0x4552ee,0x1);
break;

}if(this['collisionDetection'](_0x40919e,this['spriteHero'])){
var _0x331585=_0x40919e['pos']['x']+_0x40919e['hitBox'][0x0]['x']+0.5*_0x40919e['hitBox'][0x0]['width'],_0x1d1db7=_0x40919e['pos']['y']+_0x40919e['hitBox'][0x0]['y']+0.5*_0x40919e['hitBox'][0x0]['height'];
ig['soundHandler']['sfxPlayer']['play']('hit');
this['spawnVFXExplosion'](_0x331585,_0x1d1db7);
_0x5adc8f['push'](_0x40919e);
ig['game']['enemyCounter']++;
this['removeArrayKill'](_0x5adc8f,this['arrayBulletObstacle']);
if(0x0<ig['game']['shieldCounter']||0x0<ig['game']['swordCounter'])break;
else this['heroFallen']();

}
}
},'updateBulletJetPack':function(){
for(var _0x5a7237=[],_0x3692e4=this['arrayBulletJetPack'],_0xc7d841=0x0;
_0xc7d841<_0x3692e4['length'];
_0xc7d841++){
var _0x220abf=_0x3692e4[_0xc7d841];
_0x220abf['updateDirection']();
if(_0x220abf['pos']['x']+_0x220abf['newPos']['x']<this['killBelowX']||-0x64>_0x220abf['pos']['y']+_0x220abf['newPos']['y']||_0x220abf['pos']['x']+_0x220abf['newPos']['x']>ig['system']['width']||_0x220abf['pos']['y']+_0x220abf['newPos']['y']>this['spriteHero']['maxY']){
_0xc7d841=this['arrayBulletJetPack']['indexOf'](_0x220abf);
_0x220abf['kill']();
this['arrayBulletJetPack']['splice'](_0xc7d841,0x1);
break;

}for(var _0x2b0077=0x0;
_0x2b0077<this['arrayObstacle']['length'];
_0x2b0077++){
var _0x585d04=this['arrayObstacle'][_0x2b0077];
if(this['collisionDetection'](_0x220abf,_0x585d04)){
this['spawnVFXExplosion'](_0x585d04['pos']['x']+_0x585d04['hitBox'][0x0]['x']+0.5*_0x585d04['hitBox'][0x0]['width'],_0x585d04['pos']['y']+_0x585d04['hitBox'][0x0]['y']+0.5*_0x585d04['hitBox'][0x0]['height']);
ig['soundHandler']['sfxPlayer']['play']('hit');
_0x5a7237['push'](_0x585d04);
this['removeArrayKill'](_0x5a7237,this['arrayObstacle']);
_0xc7d841=this['arrayBulletJetPack']['indexOf'](_0x220abf);
_0x220abf['doDead']();
this['arrayBulletJetPack']['splice'](_0xc7d841,0x1);
return;

}
}for(_0x2b0077=0x0;
_0x2b0077<this['arrayEnemy']['length'];
_0x2b0077++)if(_0x585d04=this['arrayEnemy'][_0x2b0077],this['collisionDetection'](_0x220abf,_0x585d04)){
ig['soundHandler']['sfxPlayer']['play']('hit');
_0x5a7237['push'](_0x585d04);
this['doDead'](_0x5a7237,this['arrayEnemy']);
_0x585d04['setAnimationByName'](ANIMATION_ENEMY_DEAD);
_0x585d04['doDead']();
ig['game']['coinCounter']+=0x5;
ig['game']['enemyCounter']++;
_0xc7d841=this['arrayBulletJetPack']['indexOf'](_0x220abf);
_0x220abf['kill']();
this['arrayBulletJetPack']['splice'](_0xc7d841,0x1);
return;

}
}
},'heroAnimationCounter':0x0,'updateObstacle':function(){
for(var _0x49332f=[],_0x4c939e=this['arrayObstacle'],_0x1fce7f=0x0;
_0x1fce7f<_0x4c939e['length'];
_0x1fce7f++){
var _0x167cd3=_0x4c939e[_0x1fce7f];
_0x167cd3['pos']['x']-=this['getSpeed']();
if('spike'==_0x167cd3['title']){
var _0x2f09c9=this['spriteHero']['pos'],_0xd37582=_0x167cd3['pos'],_0x2f09c9=Math['sqrt'](Math['pow'](_0x2f09c9['x']-_0xd37582['x'],0x2)+Math['pow'](_0x2f09c9['y']-_0xd37582['y'],0x2));
if(0x0>=ig['game']['invulCounter']&&_0x2f09c9<=0.5*_0x167cd3['image']['width']){
this['heroFallen']();
return;

}-0x1f4>_0x167cd3['pos']['x']&&_0x49332f['push'](_0x167cd3);

}else _0x167cd3['pos']['x']+_0x167cd3['hitBox'][0x0]['x']+_0x167cd3['hitBox'][0x0]['width']<this['killBelowX']?_0x49332f['push'](_0x167cd3):0x0>=ig['game']['invulCounter']&&this['collisionDetection'](_0x167cd3,this['spriteHero'])&&(0x0<ig['game']['shieldCounter']||0x0<ig['game']['swordCounter']?(_0x2f09c9=_0x167cd3['pos']['x']+_0x167cd3['hitBox'][0x0]['x']+0.5*_0x167cd3['hitBox'][0x0]['width'],_0xd37582=_0x167cd3['pos']['y']+_0x167cd3['hitBox'][0x0]['y']+0.5*_0x167cd3['hitBox'][0x0]['height'],ig['soundHandler']['sfxPlayer']['play']('hit'),this['spawnVFXExplosion'](_0x2f09c9,_0xd37582),_0x49332f['push'](_0x167cd3),ig['game']['enemyCounter']++):this['heroFallen']());

}this['removeArrayKill'](_0x49332f,this['arrayObstacle']);

},'heroFallen':function(){
this['spriteHero']['setAnimationByName'](ANIMATION_FALLEN);
this['status']=STATUS_END;
this['stopAllEnemy']();
ig['soundHandler']['sfxPlayer']['play']('hit');
ig['game']['magnetCounter']=0x0;
ig['game']['shieldCounter']=0x0;
ig['game']['swordCounter']=0x0;
ig['game']['shootCounter']=0x0;
ig['game']['doubleCounter']=0x0;
this['spawnVFXExplosion'](this['spriteHero']['pos']['x'],this['spriteHero']['pos']['y']-0.5*this['spriteHero']['hitBox'][0x0]['height']);
ig['game']['currentHeart']--;
if(0x0>ig['game']['currentHeart']){
for(var _0x28eaa6=this['arrayBulletJetPack'],_0x1f56c7=0x0;
_0x1f56c7<_0x28eaa6['length'];
_0x1f56c7++)_0x28eaa6[_0x1f56c7]['kill']();
this['speed']=0x0;
this['windowLevel']=ig['game']['spawnEntity'](WindowResult,0x0,0x0,{
'title':_STRINGS['Game']['Results'],'zIndex':ZINDEX_MODAL,'control':this
});
this['gui']['buttonPause']['enabled']=!0x1;

}else this['windowRevive']=ig['game']['spawnEntity'](WindowRevive,0x0,0x0,{
'title':_STRINGS['Game']['TapToRevive'],'zIndex':ZINDEX_MODAL,'control':this
});
ig['game']['sortEntitiesDeferred']();

},'reviveHero':function(){
ig['game']['invulCounter']=0x3;
ig['soundHandler']['sfxPlayer']['play']('powerup');
ig['game']['shieldCounter']=ig['game']['shieldMax']=0x5;
this['status']=STATUS_RUNNING;
this['animationHeroRun']();
this['startAllEnemy']();

},'stopAllEnemy':function(){
for(var _0x4a0214=this['arrayEnemy'],_0x353d43=0x0;
_0x353d43<_0x4a0214['length'];
_0x353d43++)_0x4a0214[_0x353d43]['setAnimationByName'](ANIMATION_ENEMY_IDLE);

},'startAllEnemy':function(){
for(var _0x41ec97=this['arrayEnemy'],_0x5b17b1=0x0;
_0x5b17b1<_0x41ec97['length'];
_0x5b17b1++)_0x41ec97[_0x5b17b1]['setAnimationByName'](ANIMATION_ENEMY_WALK);

},'doDead':function(_0x4cb5e6,_0x35149a){
if(_0x4cb5e6&&_0x35149a)for(var _0x537266=_0x4cb5e6['length'],_0x1a5c36=0x0;
_0x1a5c36<_0x537266;
_0x1a5c36++){
var _0x1d031f=_0x4cb5e6[_0x1a5c36];
if(_0x1d031f){
var _0x52cd74=_0x35149a['indexOf'](_0x1d031f);
-0x1<_0x52cd74&&_0x35149a['splice'](_0x52cd74,0x1);
_0x1d031f['doDead']();

}
}
},'removeArrayKill':function(_0x5e2df3,_0x57c2be){
if(_0x5e2df3&&_0x57c2be)for(var _0x5d60c5=_0x5e2df3['length'],_0x14997a=0x0;
_0x14997a<_0x5d60c5;
_0x14997a++){
var _0x23927d=_0x5e2df3[_0x14997a];
if(_0x23927d){
var _0x531448=_0x57c2be['indexOf'](_0x23927d);
-0x1<_0x531448&&_0x57c2be['splice'](_0x531448,0x1);
_0x23927d['kill']();

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.run')['requires']('impact.image','game.entities.controls.run-control')['defines'](function(){
LevelRun={
'entities':[{
'type':'RunControl','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.patches.fps-limit-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.spriter.spriter','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.home','game.levels.run')['defines'](function(){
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
'name':'MJS-Game-Crazy-Jetpack','version':'1.0','frameworkVersion':'1.0.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'rrsvScale':0x1,'defaultScale':0x1,'heroScale':0.5,'charScale':0.6,'hitBoxAlpha':0x0,'margin':0xa,'isPaused':![],'firstTime':!![],'invulCounter':0x0,'invulMax':0x0,'magnetCounter':0x0,'magnetMax':0xa,'rushCounter':0x0,'rushMax':0xa,'shieldCounter':0x0,'shieldMax':0xa,'swordCounter':0x0,'swordMax':0xa,'shootCounter':0x0,'shootMax':0xa,'doubleCounter':0x0,'doubleMax':0xa,'isStarted':!![],'coinCounter':0x1,'levelCounter':0x0,'gemCounter':0x0,'distanceCounter':0x0,'distanceMax':0xf423f,'enemyCounter':0x0,'expCounter':0x0,'screen':{
'x':0x0,'y':0x64
},'expArray':[{
'exp':0x3e8,'desc':'MORE\x201000\x20GOLD'
},{
'exp':0x7d0,'desc':'MORE\x20ROBO\x20HEALTH'
},{
'exp':0xbb8,'desc':'MORE\x20ROBO\x20DAMAGE'
},{
'exp':0xfa0,'desc':'MORE\x205000\x20GOLD'
},{
'exp':0x1388,'desc':'MORE\x20ROBO\x20HEALTH'
},{
'exp':0x1770,'desc':'MORE\x20ROBO\x20DAMAGE'
},{
'exp':0x1b58,'desc':'MORE\x2010000\x20GOLD'
},{
'exp':0x1f40,'desc':'MORE\x20ROBO\x20HEALTH'
},{
'exp':0x2328,'desc':'MORE\x20ROBO\x20DAMAGE'
},{
'exp':0x2710,'desc':'MORE\x2015000\x20GOLD'
},{
'exp':0x2af8,'desc':'MORE\x20ROBO\x20HEALTH'
},{
'exp':0x2ee0,'desc':'MORE\x20ROBO\x20DAMAGE'
},{
'exp':0x32c8,'desc':'MORE\x2020000\x20GOLD'
},{
'exp':0x36b0,'desc':'MORE\x20ROBO\x20HEALTH'
},{
'exp':0x3a98,'desc':'MORE\x20ROBO\x20DAMAGE'
}],'arrayUpgrade':[{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x64,0x78,0x8c,0xa0,0xb4,0xc8,0xdc],'title':''
},{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x1,0x2,0x3,0x4,0x5,0x6,0x7],'title':''
},{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x1,0x2,0x3,0x4,0x5,0x6,0x7],'title':''
},{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x1,0x2,0x3,0x4,0x5,0x6,0x7],'title':''
},{
'current':0x0,'max':0x5,'price':[0x64,0xc8,0x12c,0x190,0x1f4,'Max'],'factor':[0x0,0x1,0x2,0x3,0x4,0x5,0x6],'title':''
}],'roboPlayerHPMax':0x3e8,'roboEnemyHPMax':0x3e8,'roboPlayerHPCounter':0x3e8,'roboEnemyHPCounter':0x3e8,'roboPlayerHPBuffer':0x3e8,'roboEnemyHPBuffer':0x3e8,'cameraX':0x0,'cameraY':0x0,'currentHero':HERO_RED,'currentStage':0x0,'currentLevel':0x0,'sessionCoinCounter':0x0,'sessionCoinBuffer':0x0,'sessionEnemyCounter':0x0,'sessionEnemyBuffer':0x0,'sessionBossCounter':0x0,'sessionBossBuffer':0x0,'sessionExpCounter':0x0,'sessionExpBuffer':0x0,'sessionLevelCounter':0x0,'sessionLevelBuffer':0x0,'currentHeart':0x0,'arrayHero':{
'redstar':{
'unlocked':!![],'price':0x0
},'bluespade':{
'unlocked':![],'price':0x1388
},'greenclover':{
'unlocked':![],'price':0x2710
},'pinkheart':{
'unlocked':![],'price':0x3a98
},'yellowdiamond':{
'unlocked':![],'price':0x4e20
}
},'arrayName':[HERO_RED,HERO_BLUE,HERO_PINK,HERO_YELLOW,HERO_GREEN],'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0.25,'music':0.25,'level':0x1,'score':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x2c61ef=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x2c61ef,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x2c61ef);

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

}catch(_0x12b092){
console['log'](_0x12b092);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelRun]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x57d574){
console['log'](_0x57d574);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(ig['game']['load']('bgmVolume')=='muted'){
ig['soundHandler']['bgmPlayer']['volume'](0x0);

}else{
ig['soundHandler']['bgmPlayer']['volume'](0.25);

}if(ig['game']['load']('sfxVolume')=='muted'){
ig['soundHandler']['sfxPlayer']['volume'](0x0);

}else{
ig['soundHandler']['sfxPlayer']['volume'](0.15);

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
return;
ig['system']['stopRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemPause']();
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemResume']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x1d4a21){
for(i=0x0;
i<_0x1d4a21['length'];
i++){
if($('#'+_0x1d4a21[i]))$('#'+_0x1d4a21[i])['show']();
if(document['getElementById'](_0x1d4a21[i]))document['getElementById'](_0x1d4a21[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x1cbeee){
for(i=0x0;
i<_0x1cbeee['length'];
i++){
if($('#'+_0x1cbeee[i]))$('#'+_0x1cbeee[i])['hide']();
if(document['getElementById'](_0x1cbeee[i]))document['getElementById'](_0x1cbeee[i])['style']['visibility']='hidden';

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
for(var _0x4cf7a3=0x0;
_0x4cf7a3<this['entities']['length'];
_0x4cf7a3++){
if(this['entities'][_0x4cf7a3]['ignorePause']){
this['entities'][_0x4cf7a3]['update']();

}
}
},'checkWhilePaused':function(){
var _0x26c869={

};
for(var _0x9a8ea8=0x0;
_0x9a8ea8<this['entities']['length'];
_0x9a8ea8++){
var _0x542dde=this['entities'][_0x9a8ea8];
if(_0x542dde['ignorePause']){
if(_0x542dde['type']==ig['Entity']['TYPE']['NONE']&&_0x542dde['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x542dde['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x48f900={

},_0x508032=Math['floor'](_0x542dde['pos']['x']/this['cellSize']),_0x2c7529=Math['floor'](_0x542dde['pos']['y']/this['cellSize']),_0x4e3ff2=Math['floor']((_0x542dde['pos']['x']+_0x542dde['size']['x'])/this['cellSize'])+0x1,_0x59ca54=Math['floor']((_0x542dde['pos']['y']+_0x542dde['size']['y'])/this['cellSize'])+0x1;
for(var _0x583d8f=_0x508032;
_0x583d8f<_0x4e3ff2;
_0x583d8f++){
for(var _0x3b6865=_0x2c7529;
_0x3b6865<_0x59ca54;
_0x3b6865++){
if(!_0x26c869[_0x583d8f]){
_0x26c869[_0x583d8f]={

};
_0x26c869[_0x583d8f][_0x3b6865]=[_0x542dde];

}else if(!_0x26c869[_0x583d8f][_0x3b6865]){
_0x26c869[_0x583d8f][_0x3b6865]=[_0x542dde];

}else{
var _0x1d1029=_0x26c869[_0x583d8f][_0x3b6865];
for(var _0x47219b=0x0;
_0x47219b<_0x1d1029['length'];
_0x47219b++){
if(_0x542dde['touches'](_0x1d1029[_0x47219b])&&!_0x48f900[_0x1d1029[_0x47219b]['id']]){
_0x48f900[_0x1d1029[_0x47219b]['id']]=!![];
ig['Entity']['checkPair'](_0x542dde,_0x1d1029[_0x47219b]);

}
}_0x1d1029['push'](_0x542dde);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22'+(![]+'')[_['_$_']]+_['$$$_']+_['$$$$']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,'+_['__$']+_['___']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0xaf20b3,_0x1e50df,_0x47fd50){
var _0x58cdea=_0xaf20b3['canvas'];
_0xaf20b3['clearRect'](0x0,0x0,_0x1e50df,_0x47fd50);
_0x58cdea['style']['display']='none';
_0x58cdea['offsetHeight'];
_0x58cdea['style']['display']='inherit';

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
},'debugCL':function(_0x2c1edf){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x2c1edf);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x2c1edf);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x2c1edf);

}this['debugLine']++;

}console['log'](_0x2c1edf);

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
var _0x15c916=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x15c916,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x15c916,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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
var _STARTDIRECTLY=!0x0,ZINDEX_BG_STATIC=0x0,ZINDEX_BG_PARALAX=0x64,ZINDEX_PLATFORM=0x3e8,ZINDEX_VFX_BG=0x44c,ZINDEX_PLAYER=0x4b0,ZINDEX_OBSTACLE=0x514,ZINDEX_ENEMY=0x578,ZINDEX_COLLECTIBLE=0x5dc,ZINDEX_VFX_UG=0x640,ZINDEX_UI=0x7d0,ZINDEX_MODAL=0xbb8,SPARK_SPARK='spark',SPARK_UP='up',SPARK_STATIC='static',SPARK_WHITE_PAPER=0x0,SPARK_BLUE_CLOVER=0x1,SPARK_WHITE_DIAMOND=0x2,SPARK_WHITE_GLOW1=0x3,SPARK_BLUE_HEART=0x4,SPARK_WHITE_PLUS=0x5,SPARK_DUST=0x6,SPARK_WHITE_GLOW2=0x7,SPARK_BLUE_SPADE=0x8,SPARK_BLUE_SPARK=0x9,SPARK_BLUE_STAR=0xa,SPARK_BLUE_DIAMOND=0xb,NO_OBJECT=!0x1,PLATFORM_SLOPE='slope4x6',PLATFORM_HILL='hill4x6',PLATFORM_FLAT='flat3x4',PLATFORM_BLOCK='block',PLATFORM_UNBLOCK='unblock',COLLECTIBLE_GOLD='collectible-gold',COLLECTIBLE_POWER_UP='collectible-power-up',POWER_UP_SHIELD='power-up-shield',POWER_UP_MAGNET='power-up-magnet',POWER_UP_DOUBLE='power-up-double',OBSTACLE_LASER_STATIC_UP='laser-static-up',OBSTACLE_LASER_STATIC_DOWN='laser-static-down',OBSTACLE_LASER_STATIC_LEFT='laser-static-left',OBSTACLE_LASER_STATIC_RIGHT='laser-static-right',OBSTACLE_LASER_STATIC_ROTATING='laser-static-rotating',STATUS_STANDBY='status-stand-by',STATUS_RUNNING='status-running',STATUS_END='status-end',STATUS_STOP='status-stop',ANIMATION_POSE='pose',ANIMATION_RUN='run',ANIMATION_RUN_SWORD='run_sword',ANIMATION_SLASH='slash',ANIMATION_JUMP='jump',ANIMATION_JUMP_START='jump_start',ANIMATION_JUMP_LAND='jump_land',ANIMATION_JUMP_ROLL_TRANSITION='jump_roll_transition',ANIMATION_JUMP_ROLL_LOOP='jump_roll_loop',ANIMATION_FALLEN='fallen',ANIMATION_ENEMY_RIG='rig',ANIMATION_ENEMY_IDLE='idle',ANIMATION_ENEMY_WALK='walk',ANIMATION_ENEMY_DEAD='dead',ANIMATION_ENEMY_SPARK='spark',HERO_RED='redstar',HERO_BLUE='bluespade',HERO_GREEN='greenclover',HERO_PINK='pinkheart',HERO_YELLOW='yellowdiamond',ENEMY_DEFAULT='enemy-default',LEVEL_RUN='level-run',LEVEL_TRIFACE='level-triface',LEVEL_MOMMY='level-mommy',_FLYING=!0x0,ICON_MONSTER_CHOPPER=0x0,ICON_MONSTER_DRILL=0x1,ICON_MONSTER_SONIC=0x2,ICON_MONSTER_HAND=0x3,ICON_MONSTER_TRIFACE_MOMMY=0x4,ICON_MONSTER_NEGATRON=0x5,ICON_MONSTER_BULL_RED=0x6,ICON_MONSTER_BULL_BLACK=0x7,ICON_MONSTER_TRIFACE_COMMON=0x8,UPGRADE_MAGNET=0x0,UPGRADE_INVINCIBILITY=0x1,UPGRADE_DOUBLE=0x2,UPGRADE_FORWARD=0x3,UPGRADE_HEARTS=0x4,STATUS_POWER_UP_SHIELD=0x0,STATUS_POWER_UP_DOUBLE=0x1,STATUS_POWER_UP_MAGNET=0x2,BOOST_INSTANT_RESPAWN=0x0,BOOST_MORE_POWER_UP=0x1,BOOST_100M_HEAD_START=0x2,BOOST_LONGER_POWER_UP=0x3,BOOST_MORE_DAMAGE=0x4,BOOST_MORE_HEALTH=0x5,TEXT_TWEEN='up',GAMEMODE='run',TUTORIAL_JUMP='tutorial-jump',TUTORIAL_BONUS_MAGNET='tutorial-bonus-magnet',TUTORIAL_BONUS_SHIELD='tutorial-bonus-shield',TUTORIAL_BONUS_DOUBLE='tutorial-bonus-double',TUTORIAL_UPGRADE_HEART='tutorial-upgrade-heart',TUTORIAL_UPGRADE_FLASH='tutorial-upgrade-flash';
