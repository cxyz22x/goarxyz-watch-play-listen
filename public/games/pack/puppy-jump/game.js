var _STRINGS={
'lang':{
'family':'Arial','fontSizeDiff':-0xf
},'Ad':{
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
'Loading':'Loading\x20...','LogoLine1':'','LogoLine2':'','LogoLine3':'','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'Sound':'Sound','Music':'Music','Select':'SELECT','Characters':{
'Bulldog':'Bulldog','Shiba':'Shiba','Pug':'Pug','Corgi':'Corgi','Husky':'Husky'
},'Items':{
'ExtraTime':'Extra\x20Time!','Trampoline':'Trampoline!','ScoreMultiple':'Score\x20Multiple!','TimeMultiple':'Time\x20Multiple!','SafeZone':'Safe\x20Zone!'
},'GameOver':'TIME\x27S\x20UP'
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
},'TapToStartAudioUnlock':{
'Enabled':!0x0
},'Gamecenter':{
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
var _0x580aa3=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x5dd7f8=_0x580aa3['MobileAdInGamePreroll'],_0x8c653e=_0x5dd7f8+_0x580aa3['MobileAdInGamePreroll2'],_0x580aa3=_0x8c653e+_0x580aa3['MobileAdInGamePreroll3'],_0x48d83c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x48d83c);
_0x48d83c<=_0x5dd7f8?this['selectedOverlayName']='MobileAdInGamePreroll':_0x48d83c<=_0x8c653e?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x48d83c<=_0x580aa3&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x48bf93){
var _0x5ef9ef=_0x48bf93,_0xad6529=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x5ef9ef+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x5ef9ef--;
0x0>_0x5ef9ef&&(clearInterval(_0xad6529),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x109d36=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x2952b3=_0x109d36['MobileAdInGameHeader'],_0x2f53c1=_0x2952b3+_0x109d36['MobileAdInGameHeader2'],_0x109d36=_0x2f53c1+_0x109d36['MobileAdInGameHeader3'],_0x2b8ff1=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2b8ff1);
_0x2b8ff1<=_0x2952b3?this['selectedOverlayName']='MobileAdInGameHeader':_0x2b8ff1<=_0x2f53c1?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2b8ff1<=_0x109d36&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x31ee2b){
var _0x2ede4c=setInterval(function(){
_0x31ee2b--;
0x0>_0x31ee2b&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x2ede4c));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0xc1297b=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x2c1770=_0xc1297b['MobileAdInGameFooter'],_0x32570d=_0x2c1770+_0xc1297b['MobileAdInGameFooter2'],_0xc1297b=_0x32570d+_0xc1297b['MobileAdInGameFooter3'],_0x582d3a=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x582d3a);
_0x582d3a<=_0x2c1770?this['selectedOverlayName']='MobileAdInGameFooter':_0x582d3a<=_0x32570d?this['selectedOverlayName']='MobileAdInGameFooter2':_0x582d3a<=_0xc1297b&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x36596b){
var _0x294eed=setInterval(function(){
_0x36596b--;
0x0>_0x36596b&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x294eed));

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
var _0x5d5932=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x5d32f7=_0x5d5932['MobileAdInGameEnd'],_0x326183=_0x5d32f7+_0x5d5932['MobileAdInGameEnd2'],_0x5d5932=_0x326183+_0x5d5932['MobileAdInGameEnd3'],_0x1d32da=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1d32da);
_0x1d32da<=_0x5d32f7?this['selectedOverlayName']='MobileAdInGameEnd':_0x1d32da<=_0x326183?this['selectedOverlayName']='MobileAdInGameEnd2':_0x1d32da<=_0x5d5932&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x3fdbcb){
var _0x42dfbb=_0x3fdbcb,_0x1421a5=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x42dfbb+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x42dfbb--;
0x0>_0x42dfbb&&(clearInterval(_0x1421a5),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x5a7ade,_0x10188a){
var _0x37e00a=function(){
var _0x5d849e=!![];
return function(_0x24a2f1,_0x5149ba){
var _0xfff92c=_0x5d849e?function(){
if(_0x5149ba){
var _0x4a0907=_0x5149ba['apply'](_0x24a2f1,arguments);
_0x5149ba=null;
return _0x4a0907;

}
}:function(){

};
_0x5d849e=![];
return _0xfff92c;

};

}();
var _0xf33ac8=_0x37e00a(this,function(){
var _0x5d7401;
try{
var _0x3c01f5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x5d7401=_0x3c01f5();

}catch(_0x3592c4){
_0x5d7401=window;

}var _0x3db0f3=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x238fd6=0x0;
_0x238fd6<0x3e8;
_0x238fd6--){
var _0x59e426=_0x238fd6>0x0;
switch(_0x59e426){
case!![]:return this['item']+'_'+this['value']+'_'+_0x238fd6;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x511c58=new RegExp('[JRSTbxFOPxJQVOOIZOYuvNJIUEGKIRMKVzxZXSqTFpTHbbxvYhHuCiCQX]','g');
var _0x361139='JRcSdnTbx-FOPxfaJctQVOoOry.mIarZkeOtjYus.comvNJIUEGKIRMKVzxZXSqTFpTHbbxvYhHuCiCQX'['replace'](_0x511c58,'')['split'](';
');
var _0x2d5ae0;
var _0x55d601;
var _0x5934c1;
var _0x5d62e3;
for(var _0x17902e in _0x5d7401){
if(_0x17902e['length']==0x8&&_0x17902e['charCodeAt'](0x7)==0x74&&_0x17902e['charCodeAt'](0x5)==0x65&&_0x17902e['charCodeAt'](0x3)==0x75&&_0x17902e['charCodeAt'](0x0)==0x64){
_0x2d5ae0=_0x17902e;
break;

}
}for(var _0x4e9414 in _0x5d7401[_0x2d5ae0]){
if(_0x4e9414['length']==0x6&&_0x4e9414['charCodeAt'](0x5)==0x6e&&_0x4e9414['charCodeAt'](0x0)==0x64){
_0x55d601=_0x4e9414;
break;

}
}if(!('~'>_0x55d601)){
for(var _0x1242ff in _0x5d7401[_0x2d5ae0]){
if(_0x1242ff['length']==0x8&&_0x1242ff['charCodeAt'](0x7)==0x6e&&_0x1242ff['charCodeAt'](0x0)==0x6c){
_0x5934c1=_0x1242ff;
break;

}
}for(var _0x3f47b9 in _0x5d7401[_0x2d5ae0][_0x5934c1]){
if(_0x3f47b9['length']==0x8&&_0x3f47b9['charCodeAt'](0x7)==0x65&&_0x3f47b9['charCodeAt'](0x0)==0x68){
_0x5d62e3=_0x3f47b9;
break;

}
}
}if(!_0x2d5ae0||!_0x5d7401[_0x2d5ae0]){
return;

}var _0x3d7ded=_0x5d7401[_0x2d5ae0][_0x55d601];
var _0x4efb98=!!_0x5d7401[_0x2d5ae0][_0x5934c1]&&_0x5d7401[_0x2d5ae0][_0x5934c1][_0x5d62e3];
var _0x4c6c75=_0x3d7ded||_0x4efb98;
if(!_0x4c6c75){
return;

}var _0x3c719a=![];
for(var _0x2bbf22=0x0;
_0x2bbf22<_0x361139['length'];
_0x2bbf22++){
var _0x55d601=_0x361139[_0x2bbf22];
var _0x37571d=_0x4c6c75['length']-_0x55d601['length'];
var _0x7d5e0b=_0x4c6c75['indexOf'](_0x55d601,_0x37571d);
var _0x53b312=_0x7d5e0b!==-0x1&&_0x7d5e0b===_0x37571d;
if(_0x53b312){
if(_0x4c6c75['length']==_0x55d601['length']||_0x55d601['indexOf']('.')===0x0){
_0x3c719a=!![];

}
}
}else{
return;

}_0x3db0f3();

});
_0xf33ac8();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x5a7ade['document']?_0x10188a(_0x5a7ade,!0x0):function(_0x56a74c){
if(!_0x56a74c['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x10188a(_0x56a74c);

}:_0x10188a(_0x5a7ade);

}('undefined'!=typeof window?window:this,function(_0x5e5e0e,_0x3faaf3){
function _0xdbf5fb(_0x14ffd5,_0x1b4a16){
_0x1b4a16=_0x1b4a16||_0x3515da;
var _0x4199c9=_0x1b4a16['createElement']('script');
_0x4199c9['text']=_0x14ffd5;
_0x1b4a16['head']['appendChild'](_0x4199c9)['parentNode']['removeChild'](_0x4199c9);

}function _0x31fdea(_0x49354d){
var _0x275ca8=!!_0x49354d&&'length'in _0x49354d&&_0x49354d['length'],_0xd4c213=_0x32895c['type'](_0x49354d);
return'function'!==_0xd4c213&&!_0x32895c['isWindow'](_0x49354d)&&('array'===_0xd4c213||0x0===_0x275ca8||'number'==typeof _0x275ca8&&0x0<_0x275ca8&&_0x275ca8-0x1 in _0x49354d);

}function _0x2ecdb4(_0x228bf9,_0xd94460){
return _0x228bf9['nodeName']&&_0x228bf9['nodeName']['toLowerCase']()===_0xd94460['toLowerCase']();

}function _0x11b42d(_0x338ad9,_0x17bbf4,_0x32af38){
return _0x32895c['isFunction'](_0x17bbf4)?_0x32895c['grep'](_0x338ad9,function(_0x415229,_0x58f04f){
return!!_0x17bbf4['call'](_0x415229,_0x58f04f,_0x415229)!==_0x32af38;

}):_0x17bbf4['nodeType']?_0x32895c['grep'](_0x338ad9,function(_0x258543){
return _0x258543===_0x17bbf4!==_0x32af38;

}):'string'!=typeof _0x17bbf4?_0x32895c['grep'](_0x338ad9,function(_0x3f7f64){
return-0x1<_0x371173['call'](_0x17bbf4,_0x3f7f64)!==_0x32af38;

}):_0x3d8eb2['test'](_0x17bbf4)?_0x32895c['filter'](_0x17bbf4,_0x338ad9,_0x32af38):(_0x17bbf4=_0x32895c['filter'](_0x17bbf4,_0x338ad9),_0x32895c['grep'](_0x338ad9,function(_0xa4b40b){
return-0x1<_0x371173['call'](_0x17bbf4,_0xa4b40b)!==_0x32af38&&0x1===_0xa4b40b['nodeType'];

}));

}function _0x16eed1(_0x204b51,_0x41ba86){
for(;
(_0x204b51=_0x204b51[_0x41ba86])&&0x1!==_0x204b51['nodeType'];
);
return _0x204b51;

}function _0x328f55(_0x148e94){
return _0x148e94;

}function _0x512746(_0x1f5007){
throw _0x1f5007;

}function _0x406d60(_0x48296f,_0x4e8d20,_0x11d526,_0x27231a){
var _0xd32fb6;
try{
_0x48296f&&_0x32895c['isFunction'](_0xd32fb6=_0x48296f['promise'])?_0xd32fb6['call'](_0x48296f)['done'](_0x4e8d20)['fail'](_0x11d526):_0x48296f&&_0x32895c['isFunction'](_0xd32fb6=_0x48296f['then'])?_0xd32fb6['call'](_0x48296f,_0x4e8d20,_0x11d526):_0x4e8d20['apply'](void 0x0,[_0x48296f]['slice'](_0x27231a));

}catch(_0x567598){
_0x11d526['apply'](void 0x0,[_0x567598]);

}
}function _0x5d5d6f(){
_0x3515da['removeEventListener']('DOMContentLoaded',_0x5d5d6f);
_0x5e5e0e['removeEventListener']('load',_0x5d5d6f);
_0x32895c['ready']();

}function _0x29b430(){
this['expando']=_0x32895c['expando']+_0x29b430['uid']++;

}function _0x3d97c9(_0x1a2fbd,_0x344358,_0x4fa6f7){
var _0x3d7281;
if(void 0x0===_0x4fa6f7&&0x1===_0x1a2fbd['nodeType'])if(_0x3d7281='data-'+_0x344358['replace'](_0x342d92,'-$&')['toLowerCase'](),_0x4fa6f7=_0x1a2fbd['getAttribute'](_0x3d7281),'string'==typeof _0x4fa6f7){
try{
_0x4fa6f7='true'===_0x4fa6f7||'false'!==_0x4fa6f7&&('null'===_0x4fa6f7?null:_0x4fa6f7===+_0x4fa6f7+''?+_0x4fa6f7:_0x313910['test'](_0x4fa6f7)?JSON['parse'](_0x4fa6f7):_0x4fa6f7);

}catch(_0x5c07cd){

}_0x50676e['set'](_0x1a2fbd,_0x344358,_0x4fa6f7);

}else _0x4fa6f7=void 0x0;
return _0x4fa6f7;

}function _0x2e4541(_0x45b7c3,_0x185287,_0x38867d,_0x6cff0b){
var _0xc9ff09,_0xa05a2c=0x1,_0x46151a=0x14,_0x57b03c=_0x6cff0b?function(){
return _0x6cff0b['cur']();

}:function(){
return _0x32895c['css'](_0x45b7c3,_0x185287,'');

},_0x21de55=_0x57b03c(),_0x1c9827=_0x38867d&&_0x38867d[0x3]||(_0x32895c['cssNumber'][_0x185287]?'':'px'),_0x5df4fc=(_0x32895c['cssNumber'][_0x185287]||'px'!==_0x1c9827&&+_0x21de55)&&_0x518ad3['exec'](_0x32895c['css'](_0x45b7c3,_0x185287));
if(_0x5df4fc&&_0x5df4fc[0x3]!==_0x1c9827){
_0x1c9827=_0x1c9827||_0x5df4fc[0x3];
_0x38867d=_0x38867d||[];
_0x5df4fc=+_0x21de55||0x1;
do _0xa05a2c=_0xa05a2c||'.5',_0x5df4fc/=_0xa05a2c,_0x32895c['style'](_0x45b7c3,_0x185287,_0x5df4fc+_0x1c9827);
while(_0xa05a2c!==(_0xa05a2c=_0x57b03c()/_0x21de55)&&0x1!==_0xa05a2c&&--_0x46151a);

}return _0x38867d&&(_0x5df4fc=+_0x5df4fc||+_0x21de55||0x0,_0xc9ff09=_0x38867d[0x1]?_0x5df4fc+(_0x38867d[0x1]+0x1)*_0x38867d[0x2]:+_0x38867d[0x2],_0x6cff0b&&(_0x6cff0b['unit']=_0x1c9827,_0x6cff0b['start']=_0x5df4fc,_0x6cff0b['end']=_0xc9ff09)),_0xc9ff09;

}function _0x5a3878(_0x565e04,_0x35df03){
for(var _0xd37830,_0x5595fd,_0x2f497b=[],_0x5876a6=0x0,_0x15c102=_0x565e04['length'];
_0x5876a6<_0x15c102;
_0x5876a6++)if(_0x5595fd=_0x565e04[_0x5876a6],_0x5595fd['style'])if(_0xd37830=_0x5595fd['style']['display'],_0x35df03){
if('none'===_0xd37830&&(_0x2f497b[_0x5876a6]=_0x162029['get'](_0x5595fd,'display')||null,_0x2f497b[_0x5876a6]||(_0x5595fd['style']['display']='')),''===_0x5595fd['style']['display']&&_0xa7b900(_0x5595fd)){
_0xd37830=_0x2f497b;
var _0x210551=_0x5876a6,_0x2289d5,_0x367f9f=void 0x0;
_0x2289d5=_0x5595fd['ownerDocument'];
var _0xc28c8e=_0x5595fd['nodeName'];
_0x2289d5=(_0x5595fd=_0x1d89d9[_0xc28c8e])?_0x5595fd:(_0x367f9f=_0x2289d5['body']['appendChild'](_0x2289d5['createElement'](_0xc28c8e)),_0x5595fd=_0x32895c['css'](_0x367f9f,'display'),_0x367f9f['parentNode']['removeChild'](_0x367f9f),'none'===_0x5595fd&&(_0x5595fd='block'),_0x1d89d9[_0xc28c8e]=_0x5595fd,_0x5595fd);
_0xd37830[_0x210551]=_0x2289d5;

}
}else'none'!==_0xd37830&&(_0x2f497b[_0x5876a6]='none',_0x162029['set'](_0x5595fd,'display',_0xd37830));
for(_0x5876a6=0x0;
_0x5876a6<_0x15c102;
_0x5876a6++)null!=_0x2f497b[_0x5876a6]&&(_0x565e04[_0x5876a6]['style']['display']=_0x2f497b[_0x5876a6]);
return _0x565e04;

}function _0x30fec2(_0x15bb6a,_0x5c7f5d){
var _0x32e911;
return _0x32e911='undefined'!=typeof _0x15bb6a['getElementsByTagName']?_0x15bb6a['getElementsByTagName'](_0x5c7f5d||'*'):'undefined'!=typeof _0x15bb6a['querySelectorAll']?_0x15bb6a['querySelectorAll'](_0x5c7f5d||'*'):[],void 0x0===_0x5c7f5d||_0x5c7f5d&&_0x2ecdb4(_0x15bb6a,_0x5c7f5d)?_0x32895c['merge']([_0x15bb6a],_0x32e911):_0x32e911;

}function _0x3a526c(_0xdbe07d,_0x4d7886){
for(var _0x266c71=0x0,_0x179f95=_0xdbe07d['length'];
_0x266c71<_0x179f95;
_0x266c71++)_0x162029['set'](_0xdbe07d[_0x266c71],'globalEval',!_0x4d7886||_0x162029['get'](_0x4d7886[_0x266c71],'globalEval'));

}function _0x38d2eb(_0x561428,_0x1201df,_0x569e25,_0x321018,_0x58a0fd){
for(var _0x2aa4d1,_0x2f035d,_0x14d0fd,_0x103ec0,_0x4b8a15=_0x1201df['createDocumentFragment'](),_0x17fa2b=[],_0x5eb262=0x0,_0x24bd6e=_0x561428['length'];
_0x5eb262<_0x24bd6e;
_0x5eb262++)if(_0x2aa4d1=_0x561428[_0x5eb262],_0x2aa4d1||0x0===_0x2aa4d1)if('object'===_0x32895c['type'](_0x2aa4d1))_0x32895c['merge'](_0x17fa2b,_0x2aa4d1['nodeType']?[_0x2aa4d1]:_0x2aa4d1);
else if(_0x1b0e15['test'](_0x2aa4d1)){
_0x2f035d=_0x2f035d||_0x4b8a15['appendChild'](_0x1201df['createElement']('div'));
_0x14d0fd=(_0x5e9231['exec'](_0x2aa4d1)||['',''])[0x1]['toLowerCase']();
_0x14d0fd=_0x3d85a0[_0x14d0fd]||_0x3d85a0['_default'];
_0x2f035d['innerHTML']=_0x14d0fd[0x1]+_0x32895c['htmlPrefilter'](_0x2aa4d1)+_0x14d0fd[0x2];
for(_0x14d0fd=_0x14d0fd[0x0];
_0x14d0fd--;
)_0x2f035d=_0x2f035d['lastChild'];
_0x32895c['merge'](_0x17fa2b,_0x2f035d['childNodes']);
_0x2f035d=_0x4b8a15['firstChild'];
_0x2f035d['textContent']='';

}else _0x17fa2b['push'](_0x1201df['createTextNode'](_0x2aa4d1));
_0x4b8a15['textContent']='';
for(_0x5eb262=0x0;
_0x2aa4d1=_0x17fa2b[_0x5eb262++];
)if(_0x321018&&-0x1<_0x32895c['inArray'](_0x2aa4d1,_0x321018))_0x58a0fd&&_0x58a0fd['push'](_0x2aa4d1);
else if(_0x103ec0=_0x32895c['contains'](_0x2aa4d1['ownerDocument'],_0x2aa4d1),_0x2f035d=_0x30fec2(_0x4b8a15['appendChild'](_0x2aa4d1),'script'),_0x103ec0&&_0x3a526c(_0x2f035d),_0x569e25)for(_0x14d0fd=0x0;
_0x2aa4d1=_0x2f035d[_0x14d0fd++];
)_0x374ace['test'](_0x2aa4d1['type']||'')&&_0x569e25['push'](_0x2aa4d1);
return _0x4b8a15;

}function _0x76b539(){
return!0x0;

}function _0x4eaa26(){
return!0x1;

}function _0x2e4bb5(){
try{
return _0x3515da['activeElement'];

}catch(_0x2a3f59){

}
}function _0x31db1b(_0x2a7c11,_0x2831e7,_0x2ca61c,_0x2c5e83,_0x236cd4,_0x5c2c12){
var _0x1842c4,_0x3bbff7;
if('object'==typeof _0x2831e7){
'string'!=typeof _0x2ca61c&&(_0x2c5e83=_0x2c5e83||_0x2ca61c,_0x2ca61c=void 0x0);
for(_0x3bbff7 in _0x2831e7)_0x31db1b(_0x2a7c11,_0x3bbff7,_0x2ca61c,_0x2c5e83,_0x2831e7[_0x3bbff7],_0x5c2c12);
return _0x2a7c11;

}if(null==_0x2c5e83&&null==_0x236cd4?(_0x236cd4=_0x2ca61c,_0x2c5e83=_0x2ca61c=void 0x0):null==_0x236cd4&&('string'==typeof _0x2ca61c?(_0x236cd4=_0x2c5e83,_0x2c5e83=void 0x0):(_0x236cd4=_0x2c5e83,_0x2c5e83=_0x2ca61c,_0x2ca61c=void 0x0)),!0x1===_0x236cd4)_0x236cd4=_0x4eaa26;
else if(!_0x236cd4)return _0x2a7c11;
return 0x1===_0x5c2c12&&(_0x1842c4=_0x236cd4,_0x236cd4=function(_0x2b1e1c){
return _0x32895c()['off'](_0x2b1e1c),_0x1842c4['apply'](this,arguments);

},_0x236cd4['guid']=_0x1842c4['guid']||(_0x1842c4['guid']=_0x32895c['guid']++)),_0x2a7c11['each'](function(){
_0x32895c['event']['add'](this,_0x2831e7,_0x236cd4,_0x2c5e83,_0x2ca61c);

});

}function _0x5c8540(_0x1ddc7e,_0x3abff6){
return _0x2ecdb4(_0x1ddc7e,'table')&&_0x2ecdb4(0xb!==_0x3abff6['nodeType']?_0x3abff6:_0x3abff6['firstChild'],'tr')?_0x32895c('>tbody',_0x1ddc7e)[0x0]||_0x1ddc7e:_0x1ddc7e;

}function _0x4e182d(_0x49d287){
return _0x49d287['type']=(null!==_0x49d287['getAttribute']('type'))+'/'+_0x49d287['type'],_0x49d287;

}function _0x4b9494(_0x122ca6){
var _0xc275d4=_0x1b2c94['exec'](_0x122ca6['type']);
return _0xc275d4?_0x122ca6['type']=_0xc275d4[0x1]:_0x122ca6['removeAttribute']('type'),_0x122ca6;

}function _0xe44d18(_0x341623,_0x185cc5){
var _0x55ad87,_0x43b627,_0x284b92,_0x30af11,_0x2537ff,_0xabb76a;
if(0x1===_0x185cc5['nodeType']){
if(_0x162029['hasData'](_0x341623)&&(_0x55ad87=_0x162029['access'](_0x341623),_0x43b627=_0x162029['set'](_0x185cc5,_0x55ad87),_0xabb76a=_0x55ad87['events']))for(_0x284b92 in(delete _0x43b627['handle'],_0x43b627['events']={

},_0xabb76a)){
_0x55ad87=0x0;
for(_0x43b627=_0xabb76a[_0x284b92]['length'];
_0x55ad87<_0x43b627;
_0x55ad87++)_0x32895c['event']['add'](_0x185cc5,_0x284b92,_0xabb76a[_0x284b92][_0x55ad87]);

}_0x50676e['hasData'](_0x341623)&&(_0x30af11=_0x50676e['access'](_0x341623),_0x2537ff=_0x32895c['extend']({

},_0x30af11),_0x50676e['set'](_0x185cc5,_0x2537ff));

}
}function _0x417ee9(_0x1460ff,_0x14a9f9,_0x545006,_0xc6fb6f){
_0x14a9f9=_0x5e424e['apply']([],_0x14a9f9);
var _0x5f2ac3,_0x3218ec,_0x200de0,_0xe4cdf3,_0x2c86e4=0x0,_0x26f806=_0x1460ff['length'],_0xe780e2=_0x26f806-0x1,_0x263ff2=_0x14a9f9[0x0],_0x45a24b=_0x32895c['isFunction'](_0x263ff2);
if(_0x45a24b||0x1<_0x26f806&&'string'==typeof _0x263ff2&&!_0x24dd19['checkClone']&&_0x4ba595['test'](_0x263ff2))return _0x1460ff['each'](function(_0x3b4b7f){
var _0x444dfd=_0x1460ff['eq'](_0x3b4b7f);
_0x45a24b&&(_0x14a9f9[0x0]=_0x263ff2['call'](this,_0x3b4b7f,_0x444dfd['html']()));
_0x417ee9(_0x444dfd,_0x14a9f9,_0x545006,_0xc6fb6f);

});
if(_0x26f806&&(_0x5f2ac3=_0x38d2eb(_0x14a9f9,_0x1460ff[0x0]['ownerDocument'],!0x1,_0x1460ff,_0xc6fb6f),_0x3218ec=_0x5f2ac3['firstChild'],0x1===_0x5f2ac3['childNodes']['length']&&(_0x5f2ac3=_0x3218ec),_0x3218ec||_0xc6fb6f)){
_0x3218ec=_0x32895c['map'](_0x30fec2(_0x5f2ac3,'script'),_0x4e182d);
for(_0x200de0=_0x3218ec['length'];
_0x2c86e4<_0x26f806;
_0x2c86e4++)_0xe4cdf3=_0x5f2ac3,_0x2c86e4!==_0xe780e2&&(_0xe4cdf3=_0x32895c['clone'](_0xe4cdf3,!0x0,!0x0),_0x200de0&&_0x32895c['merge'](_0x3218ec,_0x30fec2(_0xe4cdf3,'script'))),_0x545006['call'](_0x1460ff[_0x2c86e4],_0xe4cdf3,_0x2c86e4);
if(_0x200de0){
_0x5f2ac3=_0x3218ec[_0x3218ec['length']-0x1]['ownerDocument'];
_0x32895c['map'](_0x3218ec,_0x4b9494);
for(_0x2c86e4=0x0;
_0x2c86e4<_0x200de0;
_0x2c86e4++)_0xe4cdf3=_0x3218ec[_0x2c86e4],_0x374ace['test'](_0xe4cdf3['type']||'')&&!_0x162029['access'](_0xe4cdf3,'globalEval')&&_0x32895c['contains'](_0x5f2ac3,_0xe4cdf3)&&(_0xe4cdf3['src']?_0x32895c['_evalUrl']&&_0x32895c['_evalUrl'](_0xe4cdf3['src']):_0xdbf5fb(_0xe4cdf3['textContent']['replace'](_0x39781b,''),_0x5f2ac3));

}
}return _0x1460ff;

}function _0x5804e8(_0x39abf4,_0x111ad5,_0xfa9e49){
for(var _0x51292b=_0x111ad5?_0x32895c['filter'](_0x111ad5,_0x39abf4):_0x39abf4,_0x34c255=0x0;
null!=(_0x111ad5=_0x51292b[_0x34c255]);
_0x34c255++)_0xfa9e49||0x1!==_0x111ad5['nodeType']||_0x32895c['cleanData'](_0x30fec2(_0x111ad5)),_0x111ad5['parentNode']&&(_0xfa9e49&&_0x32895c['contains'](_0x111ad5['ownerDocument'],_0x111ad5)&&_0x3a526c(_0x30fec2(_0x111ad5,'script')),_0x111ad5['parentNode']['removeChild'](_0x111ad5));
return _0x39abf4;

}function _0x36e84a(_0x359681,_0x4b88f9,_0x1f8d0b){
var _0x7aabd8,_0x5e99f3,_0x2f1840,_0x5dcce6,_0x4d3d5b=_0x359681['style'];
return _0x1f8d0b=_0x1f8d0b||_0x2fe595(_0x359681),_0x1f8d0b&&(_0x5dcce6=_0x1f8d0b['getPropertyValue'](_0x4b88f9)||_0x1f8d0b[_0x4b88f9],''!==_0x5dcce6||_0x32895c['contains'](_0x359681['ownerDocument'],_0x359681)||(_0x5dcce6=_0x32895c['style'](_0x359681,_0x4b88f9)),!_0x24dd19['pixelMarginRight']()&&_0x274af5['test'](_0x5dcce6)&&_0x1b19d1['test'](_0x4b88f9)&&(_0x7aabd8=_0x4d3d5b['width'],_0x5e99f3=_0x4d3d5b['minWidth'],_0x2f1840=_0x4d3d5b['maxWidth'],_0x4d3d5b['minWidth']=_0x4d3d5b['maxWidth']=_0x4d3d5b['width']=_0x5dcce6,_0x5dcce6=_0x1f8d0b['width'],_0x4d3d5b['width']=_0x7aabd8,_0x4d3d5b['minWidth']=_0x5e99f3,_0x4d3d5b['maxWidth']=_0x2f1840)),void 0x0!==_0x5dcce6?_0x5dcce6+'':_0x5dcce6;

}function _0x1473ad(_0x32b51f,_0x3fba70){
return{
'get':function(){
return _0x32b51f()?void delete this['get']:(this['get']=_0x3fba70)['apply'](this,arguments);

}
};

}function _0x556320(_0x52925e){
var _0x3a4269=_0x32895c['cssProps'][_0x52925e];
if(!_0x3a4269){
var _0x3a4269=_0x32895c['cssProps'],_0x500293;
_0x43a81e:if(_0x500293=_0x52925e,!(_0x500293 in _0x2370ad)){
for(var _0x53cf37=_0x500293[0x0]['toUpperCase']()+_0x500293['slice'](0x1),_0x42891d=_0x370871['length'];
_0x42891d--;
)if(_0x500293=_0x370871[_0x42891d]+_0x53cf37,_0x500293 in _0x2370ad)break _0x43a81e;
_0x500293=void 0x0;

}_0x3a4269=_0x3a4269[_0x52925e]=_0x500293||_0x52925e;

}return _0x3a4269;

}function _0x2c7a74(_0x5de585,_0x287709,_0x3442bb){
return(_0x5de585=_0x518ad3['exec'](_0x287709))?Math['max'](0x0,_0x5de585[0x2]-(_0x3442bb||0x0))+(_0x5de585[0x3]||'px'):_0x287709;

}function _0x47ea27(_0x540b79,_0x35442f,_0x31ee96,_0x4ea5a1,_0x418450){
var _0x1b4b40=0x0;
for(_0x35442f=_0x31ee96===(_0x4ea5a1?'border':'content')?0x4:'width'===_0x35442f?0x1:0x0;
0x4>_0x35442f;
_0x35442f+=0x2)'margin'===_0x31ee96&&(_0x1b4b40+=_0x32895c['css'](_0x540b79,_0x31ee96+_0x3edd58[_0x35442f],!0x0,_0x418450)),_0x4ea5a1?('content'===_0x31ee96&&(_0x1b4b40-=_0x32895c['css'](_0x540b79,'padding'+_0x3edd58[_0x35442f],!0x0,_0x418450)),'margin'!==_0x31ee96&&(_0x1b4b40-=_0x32895c['css'](_0x540b79,'border'+_0x3edd58[_0x35442f]+'Width',!0x0,_0x418450))):(_0x1b4b40+=_0x32895c['css'](_0x540b79,'padding'+_0x3edd58[_0x35442f],!0x0,_0x418450),'padding'!==_0x31ee96&&(_0x1b4b40+=_0x32895c['css'](_0x540b79,'border'+_0x3edd58[_0x35442f]+'Width',!0x0,_0x418450)));
return _0x1b4b40;

}function _0x467c59(_0x53aa81,_0x31cf65,_0x1d4ecf){
var _0x4ed0f9,_0x154faa=_0x2fe595(_0x53aa81),_0x27e260=_0x36e84a(_0x53aa81,_0x31cf65,_0x154faa),_0x55a8f2='border-box'===_0x32895c['css'](_0x53aa81,'boxSizing',!0x1,_0x154faa);
return _0x274af5['test'](_0x27e260)?_0x27e260:(_0x4ed0f9=_0x55a8f2&&(_0x24dd19['boxSizingReliable']()||_0x27e260===_0x53aa81['style'][_0x31cf65]),'auto'===_0x27e260&&(_0x27e260=_0x53aa81['offset'+_0x31cf65[0x0]['toUpperCase']()+_0x31cf65['slice'](0x1)]),_0x27e260=parseFloat(_0x27e260)||0x0,_0x27e260+_0x47ea27(_0x53aa81,_0x31cf65,_0x1d4ecf||(_0x55a8f2?'border':'content'),_0x4ed0f9,_0x154faa)+'px');

}function _0x6e16f3(_0x419a70,_0x4598dd,_0x4b5300,_0x4af990,_0x10bacc){
return new _0x6e16f3['prototype']['init'](_0x419a70,_0x4598dd,_0x4b5300,_0x4af990,_0x10bacc);

}function _0x154282(){
_0x343a34&&(!0x1===_0x3515da['hidden']&&_0x5e5e0e['requestAnimationFrame']?_0x5e5e0e['requestAnimationFrame'](_0x154282):_0x5e5e0e['setTimeout'](_0x154282,_0x32895c['fx']['interval']),_0x32895c['fx']['tick']());

}function _0xeeadcc(){
return _0x5e5e0e['setTimeout'](function(){
_0x133b90=void 0x0;

}),_0x133b90=_0x32895c['now']();

}function _0x586dcd(_0x4a2e39,_0x591204){
var _0x32ae04,_0x5a7b18=0x0,_0x448a16={
'height':_0x4a2e39
};
for(_0x591204=_0x591204?0x1:0x0;
0x4>_0x5a7b18;
_0x5a7b18+=0x2-_0x591204)_0x32ae04=_0x3edd58[_0x5a7b18],_0x448a16['margin'+_0x32ae04]=_0x448a16['padding'+_0x32ae04]=_0x4a2e39;
return _0x591204&&(_0x448a16['opacity']=_0x448a16['width']=_0x4a2e39),_0x448a16;

}function _0x52911d(_0x5ba23b,_0x52b2e0,_0xb9f30d){
for(var _0x2aef8d,_0x39bbec=(_0x1ecddd['tweeners'][_0x52b2e0]||[])['concat'](_0x1ecddd['tweeners']['*']),_0x26490d=0x0,_0x37ce23=_0x39bbec['length'];
_0x26490d<_0x37ce23;
_0x26490d++)if(_0x2aef8d=_0x39bbec[_0x26490d]['call'](_0xb9f30d,_0x52b2e0,_0x5ba23b))return _0x2aef8d;

}function _0x1ecddd(_0x14453d,_0x40f9c3,_0xd20e67){
var _0x593175,_0x8a7be9,_0x332d97=0x0,_0x3496f7=_0x1ecddd['prefilters']['length'],_0x57feb0=_0x32895c['Deferred']()['always'](function(){
delete _0x2a0192['elem'];

}),_0x2a0192=function(){
if(_0x8a7be9)return!0x1;
for(var _0x1337a8=_0x133b90||_0xeeadcc(),_0x1337a8=Math['max'](0x0,_0x2c67c2['startTime']+_0x2c67c2['duration']-_0x1337a8),_0x21e1e5=0x1-(_0x1337a8/_0x2c67c2['duration']||0x0),_0x105182=0x0,_0x1d8d05=_0x2c67c2['tweens']['length'];
_0x105182<_0x1d8d05;
_0x105182++)_0x2c67c2['tweens'][_0x105182]['run'](_0x21e1e5);
return _0x57feb0['notifyWith'](_0x14453d,[_0x2c67c2,_0x21e1e5,_0x1337a8]),0x1>_0x21e1e5&&_0x1d8d05?_0x1337a8:(_0x1d8d05||_0x57feb0['notifyWith'](_0x14453d,[_0x2c67c2,0x1,0x0]),_0x57feb0['resolveWith'](_0x14453d,[_0x2c67c2]),!0x1);

},_0x2c67c2=_0x57feb0['promise']({
'elem':_0x14453d,'props':_0x32895c['extend']({

},_0x40f9c3),'opts':_0x32895c['extend'](!0x0,{
'specialEasing':{

},'easing':_0x32895c['easing']['_default']
},_0xd20e67),'originalProperties':_0x40f9c3,'originalOptions':_0xd20e67,'startTime':_0x133b90||_0xeeadcc(),'duration':_0xd20e67['duration'],'tweens':[],'createTween':function(_0x12893b,_0x2eaefc){
var _0x281e4e=_0x32895c['Tween'](_0x14453d,_0x2c67c2['opts'],_0x12893b,_0x2eaefc,_0x2c67c2['opts']['specialEasing'][_0x12893b]||_0x2c67c2['opts']['easing']);
return _0x2c67c2['tweens']['push'](_0x281e4e),_0x281e4e;

},'stop':function(_0x39dffa){
var _0x235443=0x0,_0x202935=_0x39dffa?_0x2c67c2['tweens']['length']:0x0;
if(_0x8a7be9)return this;
for(_0x8a7be9=!0x0;
_0x235443<_0x202935;
_0x235443++)_0x2c67c2['tweens'][_0x235443]['run'](0x1);
return _0x39dffa?(_0x57feb0['notifyWith'](_0x14453d,[_0x2c67c2,0x1,0x0]),_0x57feb0['resolveWith'](_0x14453d,[_0x2c67c2,_0x39dffa])):_0x57feb0['rejectWith'](_0x14453d,[_0x2c67c2,_0x39dffa]),this;

}
});
_0x40f9c3=_0x2c67c2['props'];
_0xd20e67=_0x2c67c2['opts']['specialEasing'];
var _0x567337,_0x8501e,_0x9e7682,_0x105416;
for(_0x593175 in _0x40f9c3)if(_0x567337=_0x32895c['camelCase'](_0x593175),_0x8501e=_0xd20e67[_0x567337],_0x9e7682=_0x40f9c3[_0x593175],Array['isArray'](_0x9e7682)&&(_0x8501e=_0x9e7682[0x1],_0x9e7682=_0x40f9c3[_0x593175]=_0x9e7682[0x0]),_0x593175!==_0x567337&&(_0x40f9c3[_0x567337]=_0x9e7682,delete _0x40f9c3[_0x593175]),_0x105416=_0x32895c['cssHooks'][_0x567337],_0x105416&&'expand'in _0x105416)for(_0x593175 in(_0x9e7682=_0x105416['expand'](_0x9e7682),delete _0x40f9c3[_0x567337],_0x9e7682))_0x593175 in _0x40f9c3||(_0x40f9c3[_0x593175]=_0x9e7682[_0x593175],_0xd20e67[_0x593175]=_0x8501e);
else _0xd20e67[_0x567337]=_0x8501e;
for(;
_0x332d97<_0x3496f7;
_0x332d97++)if(_0x593175=_0x1ecddd['prefilters'][_0x332d97]['call'](_0x2c67c2,_0x14453d,_0x40f9c3,_0x2c67c2['opts']))return _0x32895c['isFunction'](_0x593175['stop'])&&(_0x32895c['_queueHooks'](_0x2c67c2['elem'],_0x2c67c2['opts']['queue'])['stop']=_0x32895c['proxy'](_0x593175['stop'],_0x593175)),_0x593175;
return _0x32895c['map'](_0x40f9c3,_0x52911d,_0x2c67c2),_0x32895c['isFunction'](_0x2c67c2['opts']['start'])&&_0x2c67c2['opts']['start']['call'](_0x14453d,_0x2c67c2),_0x2c67c2['progress'](_0x2c67c2['opts']['progress'])['done'](_0x2c67c2['opts']['done'],_0x2c67c2['opts']['complete'])['fail'](_0x2c67c2['opts']['fail'])['always'](_0x2c67c2['opts']['always']),_0x32895c['fx']['timer'](_0x32895c['extend'](_0x2a0192,{
'elem':_0x14453d,'anim':_0x2c67c2,'queue':_0x2c67c2['opts']['queue']
})),_0x2c67c2;

}function _0x6e2a6(_0x1868da){
return(_0x1868da['match'](_0x423c12)||[])['join']('\x20');

}function _0x5f06bc(_0x26a96d){
return _0x26a96d['getAttribute']&&_0x26a96d['getAttribute']('class')||'';

}function _0x15df86(_0x39b1a4,_0x1fdbd7,_0x4697b9,_0x4fd84b){
var _0x272e75;
if(Array['isArray'](_0x1fdbd7))_0x32895c['each'](_0x1fdbd7,function(_0x4d0929,_0x12dfb6){
_0x4697b9||_0x2a6dfd['test'](_0x39b1a4)?_0x4fd84b(_0x39b1a4,_0x12dfb6):_0x15df86(_0x39b1a4+'['+('object'==typeof _0x12dfb6&&null!=_0x12dfb6?_0x4d0929:'')+']',_0x12dfb6,_0x4697b9,_0x4fd84b);

});
else if(_0x4697b9||'object'!==_0x32895c['type'](_0x1fdbd7))_0x4fd84b(_0x39b1a4,_0x1fdbd7);
else for(_0x272e75 in _0x1fdbd7)_0x15df86(_0x39b1a4+'['+_0x272e75+']',_0x1fdbd7[_0x272e75],_0x4697b9,_0x4fd84b);

}function _0x1923b8(_0x521825){
return function(_0x4b4c94,_0x17cd15){
'string'!=typeof _0x4b4c94&&(_0x17cd15=_0x4b4c94,_0x4b4c94='*');
var _0x33a8e1,_0x5bf2b3=0x0,_0xaba91d=_0x4b4c94['toLowerCase']()['match'](_0x423c12)||[];
if(_0x32895c['isFunction'](_0x17cd15))for(;
_0x33a8e1=_0xaba91d[_0x5bf2b3++];
)'+'===_0x33a8e1[0x0]?(_0x33a8e1=_0x33a8e1['slice'](0x1)||'*',(_0x521825[_0x33a8e1]=_0x521825[_0x33a8e1]||[])['unshift'](_0x17cd15)):(_0x521825[_0x33a8e1]=_0x521825[_0x33a8e1]||[])['push'](_0x17cd15);

};

}function _0x1206f9(_0x4fc9a4,_0x1b162b,_0xf4da8,_0x1284ba){
function _0x56ce17(_0x1f9fef){
var _0x1f2c1a;
return _0x3458fc[_0x1f9fef]=!0x0,_0x32895c['each'](_0x4fc9a4[_0x1f9fef]||[],function(_0x5b4d26,_0x32b096){
var _0x522c8e=_0x32b096(_0x1b162b,_0xf4da8,_0x1284ba);
return'string'!=typeof _0x522c8e||_0x256905||_0x3458fc[_0x522c8e]?_0x256905?!(_0x1f2c1a=_0x522c8e):void 0x0:(_0x1b162b['dataTypes']['unshift'](_0x522c8e),_0x56ce17(_0x522c8e),!0x1);

}),_0x1f2c1a;

}var _0x3458fc={

},_0x256905=_0x4fc9a4===_0x4ab560;
return _0x56ce17(_0x1b162b['dataTypes'][0x0])||!_0x3458fc['*']&&_0x56ce17('*');

}function _0x5c8ca0(_0x11e36a,_0x4684ca){
var _0x560b81,_0x2bcc15,_0x6ff18e=_0x32895c['ajaxSettings']['flatOptions']||{

};
for(_0x560b81 in _0x4684ca)void 0x0!==_0x4684ca[_0x560b81]&&((_0x6ff18e[_0x560b81]?_0x11e36a:_0x2bcc15||(_0x2bcc15={

}))[_0x560b81]=_0x4684ca[_0x560b81]);
return _0x2bcc15&&_0x32895c['extend'](!0x0,_0x11e36a,_0x2bcc15),_0x11e36a;

}var _0x83dc7e=[],_0x3515da=_0x5e5e0e['document'],_0x36f59c=Object['getPrototypeOf'],_0x1a28a5=_0x83dc7e['slice'],_0x5e424e=_0x83dc7e['concat'],_0x1fd94f=_0x83dc7e['push'],_0x371173=_0x83dc7e['indexOf'],_0x1a8aa2={

},_0x555293=_0x1a8aa2['toString'],_0x2336ad=_0x1a8aa2['hasOwnProperty'],_0x531ee0=_0x2336ad['toString'],_0x18800e=_0x531ee0['call'](Object),_0x24dd19={

},_0x32895c=function(_0x14e301,_0x3671b6){
return new _0x32895c['fn']['init'](_0x14e301,_0x3671b6);

},_0x3b583e=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1096dc=/^-ms-/,_0x7ad5ad=/-([a-z])/g,_0x4453b5=function(_0x33c3a2,_0x2a4550){
return _0x2a4550['toUpperCase']();

};
_0x32895c['fn']=_0x32895c['prototype']={
'jquery':'3.2.1','constructor':_0x32895c,'length':0x0,'toArray':function(){
return _0x1a28a5['call'](this);

},'get':function(_0x41230e){
return null==_0x41230e?_0x1a28a5['call'](this):0x0>_0x41230e?this[_0x41230e+this['length']]:this[_0x41230e];

},'pushStack':function(_0x54d9ba){
_0x54d9ba=_0x32895c['merge'](this['constructor'](),_0x54d9ba);
return _0x54d9ba['prevObject']=this,_0x54d9ba;

},'each':function(_0x5dc2e1){
return _0x32895c['each'](this,_0x5dc2e1);

},'map':function(_0x428f65){
return this['pushStack'](_0x32895c['map'](this,function(_0x5a88eb,_0x3682f7){
return _0x428f65['call'](_0x5a88eb,_0x3682f7,_0x5a88eb);

}));

},'slice':function(){
return this['pushStack'](_0x1a28a5['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x1bbb60){
var _0x4d4935=this['length'];
_0x1bbb60=+_0x1bbb60+(0x0>_0x1bbb60?_0x4d4935:0x0);
return this['pushStack'](0x0<=_0x1bbb60&&_0x1bbb60<_0x4d4935?[this[_0x1bbb60]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x1fd94f,'sort':_0x83dc7e['sort'],'splice':_0x83dc7e['splice']
};
_0x32895c['extend']=_0x32895c['fn']['extend']=function(){
var _0x4cb843,_0xb073c7,_0x54980a,_0x253d2f,_0x3a7d15,_0x30a76d,_0x3c3449=arguments[0x0]||{

},_0x1ce53f=0x1,_0x424d2c=arguments['length'],_0x100826=!0x1;
'boolean'==typeof _0x3c3449&&(_0x100826=_0x3c3449,_0x3c3449=arguments[_0x1ce53f]||{

},_0x1ce53f++);
'object'==typeof _0x3c3449||_0x32895c['isFunction'](_0x3c3449)||(_0x3c3449={

});
for(_0x1ce53f===_0x424d2c&&(_0x3c3449=this,_0x1ce53f--);
_0x1ce53f<_0x424d2c;
_0x1ce53f++)if(null!=(_0x4cb843=arguments[_0x1ce53f]))for(_0xb073c7 in _0x4cb843)_0x54980a=_0x3c3449[_0xb073c7],_0x253d2f=_0x4cb843[_0xb073c7],_0x3c3449!==_0x253d2f&&(_0x100826&&_0x253d2f&&(_0x32895c['isPlainObject'](_0x253d2f)||(_0x3a7d15=Array['isArray'](_0x253d2f)))?(_0x3a7d15?(_0x3a7d15=!0x1,_0x30a76d=_0x54980a&&Array['isArray'](_0x54980a)?_0x54980a:[]):_0x30a76d=_0x54980a&&_0x32895c['isPlainObject'](_0x54980a)?_0x54980a:{

},_0x3c3449[_0xb073c7]=_0x32895c['extend'](_0x100826,_0x30a76d,_0x253d2f)):void 0x0!==_0x253d2f&&(_0x3c3449[_0xb073c7]=_0x253d2f));
return _0x3c3449;

};
_0x32895c['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x3adece){
throw Error(_0x3adece);

},'noop':function(){

},'isFunction':function(_0xf14baa){
return'function'===_0x32895c['type'](_0xf14baa);

},'isWindow':function(_0x209de0){
return null!=_0x209de0&&_0x209de0===_0x209de0['window'];

},'isNumeric':function(_0x3431f8){
var _0x546d1a=_0x32895c['type'](_0x3431f8);
return('number'===_0x546d1a||'string'===_0x546d1a)&&!isNaN(_0x3431f8-parseFloat(_0x3431f8));

},'isPlainObject':function(_0x5ae542){
var _0x2039c0,_0x21a025;
return!(!_0x5ae542||'[object\x20Object]'!==_0x555293['call'](_0x5ae542))&&(!(_0x2039c0=_0x36f59c(_0x5ae542))||(_0x21a025=_0x2336ad['call'](_0x2039c0,'constructor')&&_0x2039c0['constructor'],'function'==typeof _0x21a025&&_0x531ee0['call'](_0x21a025)===_0x18800e));

},'isEmptyObject':function(_0x4985d0){
for(var _0x5d4abf in _0x4985d0)return!0x1;
return!0x0;

},'type':function(_0x14642e){
return null==_0x14642e?_0x14642e+'':'object'==typeof _0x14642e||'function'==typeof _0x14642e?_0x1a8aa2[_0x555293['call'](_0x14642e)]||'object':typeof _0x14642e;

},'globalEval':function(_0x4ac8bd){
_0xdbf5fb(_0x4ac8bd);

},'camelCase':function(_0x45c531){
return _0x45c531['replace'](_0x1096dc,'ms-')['replace'](_0x7ad5ad,_0x4453b5);

},'each':function(_0x13061d,_0x1ec4e4){
var _0x1c15cd,_0x2b35fb=0x0;
if(_0x31fdea(_0x13061d))for(_0x1c15cd=_0x13061d['length'];
_0x2b35fb<_0x1c15cd&&!0x1!==_0x1ec4e4['call'](_0x13061d[_0x2b35fb],_0x2b35fb,_0x13061d[_0x2b35fb]);
_0x2b35fb++);
else for(_0x2b35fb in _0x13061d)if(!0x1===_0x1ec4e4['call'](_0x13061d[_0x2b35fb],_0x2b35fb,_0x13061d[_0x2b35fb]))break;
return _0x13061d;

},'trim':function(_0x441be1){
return null==_0x441be1?'':(_0x441be1+'')['replace'](_0x3b583e,'');

},'makeArray':function(_0x59c640,_0x4246ce){
var _0x1633b5=_0x4246ce||[];
return null!=_0x59c640&&(_0x31fdea(Object(_0x59c640))?_0x32895c['merge'](_0x1633b5,'string'==typeof _0x59c640?[_0x59c640]:_0x59c640):_0x1fd94f['call'](_0x1633b5,_0x59c640)),_0x1633b5;

},'inArray':function(_0xeedcb9,_0x2279db,_0x5752ad){
return null==_0x2279db?-0x1:_0x371173['call'](_0x2279db,_0xeedcb9,_0x5752ad);

},'merge':function(_0x4ce34f,_0x5b5656){
for(var _0x2b4a07=+_0x5b5656['length'],_0x1db28c=0x0,_0x2408b9=_0x4ce34f['length'];
_0x1db28c<_0x2b4a07;
_0x1db28c++)_0x4ce34f[_0x2408b9++]=_0x5b5656[_0x1db28c];
return _0x4ce34f['length']=_0x2408b9,_0x4ce34f;

},'grep':function(_0x31d141,_0x1a1c64,_0x15bb74){
for(var _0x1df4ac=[],_0x350b04=0x0,_0xd328db=_0x31d141['length'],_0x5896c4=!_0x15bb74;
_0x350b04<_0xd328db;
_0x350b04++)_0x15bb74=!_0x1a1c64(_0x31d141[_0x350b04],_0x350b04),_0x15bb74!==_0x5896c4&&_0x1df4ac['push'](_0x31d141[_0x350b04]);
return _0x1df4ac;

},'map':function(_0x1ab163,_0x5a5b86,_0x105094){
var _0x41f76a,_0x2a22c0,_0xd695ef=0x0,_0x611e19=[];
if(_0x31fdea(_0x1ab163))for(_0x41f76a=_0x1ab163['length'];
_0xd695ef<_0x41f76a;
_0xd695ef++)_0x2a22c0=_0x5a5b86(_0x1ab163[_0xd695ef],_0xd695ef,_0x105094),null!=_0x2a22c0&&_0x611e19['push'](_0x2a22c0);
else for(_0xd695ef in _0x1ab163)_0x2a22c0=_0x5a5b86(_0x1ab163[_0xd695ef],_0xd695ef,_0x105094),null!=_0x2a22c0&&_0x611e19['push'](_0x2a22c0);
return _0x5e424e['apply']([],_0x611e19);

},'guid':0x1,'proxy':function(_0x3bdfa8,_0x54d06e){
var _0x54bac5,_0x254606,_0x4efa73;
if('string'==typeof _0x54d06e&&(_0x54bac5=_0x3bdfa8[_0x54d06e],_0x54d06e=_0x3bdfa8,_0x3bdfa8=_0x54bac5),_0x32895c['isFunction'](_0x3bdfa8))return _0x254606=_0x1a28a5['call'](arguments,0x2),_0x4efa73=function(){
return _0x3bdfa8['apply'](_0x54d06e||this,_0x254606['concat'](_0x1a28a5['call'](arguments)));

},_0x4efa73['guid']=_0x3bdfa8['guid']=_0x3bdfa8['guid']||_0x32895c['guid']++,_0x4efa73;

},'now':Date['now'],'support':_0x24dd19
});
'function'==typeof Symbol&&(_0x32895c['fn'][Symbol['iterator']]=_0x83dc7e[Symbol['iterator']]);
_0x32895c['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x5bd6ee,_0x45d20f){
_0x1a8aa2['[object\x20'+_0x45d20f+']']=_0x45d20f['toLowerCase']();

});
var _0x131999,_0x2aba3f=_0x5e5e0e,_0x459ddb=function(_0x28ddb2,_0x447fe3,_0x6ac584,_0x4663f2){
var _0x59a897,_0x3b5069,_0x237cd6,_0x9a2629,_0x1cddd1,_0x48f1e7=_0x447fe3&&_0x447fe3['ownerDocument'],_0x2a9b3c=_0x447fe3?_0x447fe3['nodeType']:0x9;
if(_0x6ac584=_0x6ac584||[],'string'!=typeof _0x28ddb2||!_0x28ddb2||0x1!==_0x2a9b3c&&0x9!==_0x2a9b3c&&0xb!==_0x2a9b3c)return _0x6ac584;
if(!_0x4663f2&&((_0x447fe3?_0x447fe3['ownerDocument']||_0x447fe3:_0x4a8c09)!==_0x514630&&_0x47a318(_0x447fe3),_0x447fe3=_0x447fe3||_0x514630,_0x5579d2)){
if(0xb!==_0x2a9b3c&&(_0x9a2629=_0x129e9b['exec'](_0x28ddb2)))if(_0x59a897=_0x9a2629[0x1])if(0x9===_0x2a9b3c){
if(!(_0x3b5069=_0x447fe3['getElementById'](_0x59a897)))return _0x6ac584;
if(_0x3b5069['id']===_0x59a897)return _0x6ac584['push'](_0x3b5069),_0x6ac584;

}else{
if(_0x48f1e7&&(_0x3b5069=_0x48f1e7['getElementById'](_0x59a897))&&_0x5b8a46(_0x447fe3,_0x3b5069)&&_0x3b5069['id']===_0x59a897)return _0x6ac584['push'](_0x3b5069),_0x6ac584;

}else{
if(_0x9a2629[0x2])return _0xfbf1ce['apply'](_0x6ac584,_0x447fe3['getElementsByTagName'](_0x28ddb2)),_0x6ac584;
if((_0x59a897=_0x9a2629[0x3])&&_0x2bb201['getElementsByClassName']&&_0x447fe3['getElementsByClassName'])return _0xfbf1ce['apply'](_0x6ac584,_0x447fe3['getElementsByClassName'](_0x59a897)),_0x6ac584;

}if(_0x2bb201['qsa']&&!_0x559468[_0x28ddb2+'\x20']&&(!_0x133208||!_0x133208['test'](_0x28ddb2))){
if(0x1!==_0x2a9b3c)_0x48f1e7=_0x447fe3,_0x1cddd1=_0x28ddb2;
else if('object'!==_0x447fe3['nodeName']['toLowerCase']()){
(_0x237cd6=_0x447fe3['getAttribute']('id'))?_0x237cd6=_0x237cd6['replace'](_0x3e5f98,_0x1b2279):_0x447fe3['setAttribute']('id',_0x237cd6=_0xc30289);
_0x3b5069=_0x348e2b(_0x28ddb2);
for(_0x59a897=_0x3b5069['length'];
_0x59a897--;
)_0x3b5069[_0x59a897]='#'+_0x237cd6+'\x20'+_0xf1d3bb(_0x3b5069[_0x59a897]);
_0x1cddd1=_0x3b5069['join'](',');
_0x48f1e7=_0x496dbb['test'](_0x28ddb2)&&_0x1add8c(_0x447fe3['parentNode'])||_0x447fe3;

}if(_0x1cddd1)try{
return _0xfbf1ce['apply'](_0x6ac584,_0x48f1e7['querySelectorAll'](_0x1cddd1)),_0x6ac584;

}catch(_0x163bdc){

}finally{
_0x237cd6===_0xc30289&&_0x447fe3['removeAttribute']('id');

}
}
}return _0x3c8d43(_0x28ddb2['replace'](_0x14a699,'$1'),_0x447fe3,_0x6ac584,_0x4663f2);

},_0xa0b4c0=function(){
function _0x3a7af8(_0x2505d9,_0x1ae5c5){
return _0xecd070['push'](_0x2505d9+'\x20')>_0x223aca['cacheLength']&&delete _0x3a7af8[_0xecd070['shift']()],_0x3a7af8[_0x2505d9+'\x20']=_0x1ae5c5;

}var _0xecd070=[];
return _0x3a7af8;

},_0x1fe869=function(_0x3e80da){
return _0x3e80da[_0xc30289]=!0x0,_0x3e80da;

},_0xd535c1=function(_0x3b1f16){
var _0xe39cdf=_0x514630['createElement']('fieldset');
try{
return!!_0x3b1f16(_0xe39cdf);

}catch(_0x346996){
return!0x1;

}finally{
_0xe39cdf['parentNode']&&_0xe39cdf['parentNode']['removeChild'](_0xe39cdf);

}
},_0x152a4b=function(_0x2b5f32,_0x5d22e9){
for(var _0x3bbb12=_0x2b5f32['split']('|'),_0x25a595=_0x3bbb12['length'];
_0x25a595--;
)_0x223aca['attrHandle'][_0x3bbb12[_0x25a595]]=_0x5d22e9;

},_0x407432=function(_0x156d88,_0x56510d){
var _0x3a38cb=_0x56510d&&_0x156d88,_0x5c3b2a=_0x3a38cb&&0x1===_0x156d88['nodeType']&&0x1===_0x56510d['nodeType']&&_0x156d88['sourceIndex']-_0x56510d['sourceIndex'];
if(_0x5c3b2a)return _0x5c3b2a;
if(_0x3a38cb)for(;
_0x3a38cb=_0x3a38cb['nextSibling'];
)if(_0x3a38cb===_0x56510d)return-0x1;
return _0x156d88?0x1:-0x1;

},_0x550d82=function(_0x124a9d){
return function(_0x232632){
return'input'===_0x232632['nodeName']['toLowerCase']()&&_0x232632['type']===_0x124a9d;

};

},_0x3448a7=function(_0xfeded8){
return function(_0x1f8fc4){
var _0x6b883=_0x1f8fc4['nodeName']['toLowerCase']();
return('input'===_0x6b883||'button'===_0x6b883)&&_0x1f8fc4['type']===_0xfeded8;

};

},_0x5bf1b5=function(_0x980df4){
return function(_0x15e3d8){
return'form'in _0x15e3d8?_0x15e3d8['parentNode']&&!0x1===_0x15e3d8['disabled']?'label'in _0x15e3d8?'label'in _0x15e3d8['parentNode']?_0x15e3d8['parentNode']['disabled']===_0x980df4:_0x15e3d8['disabled']===_0x980df4:_0x15e3d8['isDisabled']===_0x980df4||_0x15e3d8['isDisabled']!==!_0x980df4&&_0x4503f1(_0x15e3d8)===_0x980df4:_0x15e3d8['disabled']===_0x980df4:'label'in _0x15e3d8&&_0x15e3d8['disabled']===_0x980df4;

};

},_0x4ecbf6=function(_0x9294b6){
return _0x1fe869(function(_0x49be14){
return _0x49be14=+_0x49be14,_0x1fe869(function(_0x2501f3,_0x104007){
for(var _0x213f98,_0x160ee2=_0x9294b6([],_0x2501f3['length'],_0x49be14),_0x187b45=_0x160ee2['length'];
_0x187b45--;
)_0x2501f3[_0x213f98=_0x160ee2[_0x187b45]]&&(_0x2501f3[_0x213f98]=!(_0x104007[_0x213f98]=_0x2501f3[_0x213f98]));

});

});

},_0x1add8c=function(_0x4f6b42){
return _0x4f6b42&&'undefined'!=typeof _0x4f6b42['getElementsByTagName']&&_0x4f6b42;

},_0x4aca97=function(){

},_0xf1d3bb=function(_0x24ffbc){
for(var _0x2ec2f4=0x0,_0x14f88b=_0x24ffbc['length'],_0x30b625='';
_0x2ec2f4<_0x14f88b;
_0x2ec2f4++)_0x30b625+=_0x24ffbc[_0x2ec2f4]['value'];
return _0x30b625;

},_0x2269d1=function(_0x1f0528,_0x19b674,_0x330a6c){
var _0x45d082=_0x19b674['dir'],_0x3c829d=_0x19b674['next'],_0x1f7e18=_0x3c829d||_0x45d082,_0x518782=_0x330a6c&&'parentNode'===_0x1f7e18,_0x534c15=_0x4b9275++;
return _0x19b674['first']?function(_0x555148,_0x2095e1,_0x393701){
for(;
_0x555148=_0x555148[_0x45d082];
)if(0x1===_0x555148['nodeType']||_0x518782)return _0x1f0528(_0x555148,_0x2095e1,_0x393701);
return!0x1;

}:function(_0x4287ff,_0x1623f7,_0x5a145b){
var _0x4f2424,_0x5c99d8,_0x4824e6,_0x3f5a99=[_0x5f0783,_0x534c15];
if(_0x5a145b)for(;
_0x4287ff=_0x4287ff[_0x45d082];
){
if((0x1===_0x4287ff['nodeType']||_0x518782)&&_0x1f0528(_0x4287ff,_0x1623f7,_0x5a145b))return!0x0;

}else for(;
_0x4287ff=_0x4287ff[_0x45d082];
)if(0x1===_0x4287ff['nodeType']||_0x518782)if(_0x4824e6=_0x4287ff[_0xc30289]||(_0x4287ff[_0xc30289]={

}),_0x5c99d8=_0x4824e6[_0x4287ff['uniqueID']]||(_0x4824e6[_0x4287ff['uniqueID']]={

}),_0x3c829d&&_0x3c829d===_0x4287ff['nodeName']['toLowerCase']())_0x4287ff=_0x4287ff[_0x45d082]||_0x4287ff;
else{
if((_0x4f2424=_0x5c99d8[_0x1f7e18])&&_0x4f2424[0x0]===_0x5f0783&&_0x4f2424[0x1]===_0x534c15)return _0x3f5a99[0x2]=_0x4f2424[0x2];
if(_0x5c99d8[_0x1f7e18]=_0x3f5a99,_0x3f5a99[0x2]=_0x1f0528(_0x4287ff,_0x1623f7,_0x5a145b))return!0x0;

}return!0x1;

};

},_0x478fb7=function(_0x473ba8){
return 0x1<_0x473ba8['length']?function(_0x4562d2,_0x1420d9,_0x546bb2){
for(var _0x584c4d=_0x473ba8['length'];
_0x584c4d--;
)if(!_0x473ba8[_0x584c4d](_0x4562d2,_0x1420d9,_0x546bb2))return!0x1;
return!0x0;

}:_0x473ba8[0x0];

},_0x924c74=function(_0x577f58,_0x4946f6,_0x1c1f8e,_0x1414c,_0x50511e){
for(var _0x413fc6,_0xb3c87b=[],_0x350560=0x0,_0x2fe9a0=_0x577f58['length'],_0xd0cc0d=null!=_0x4946f6;
_0x350560<_0x2fe9a0;
_0x350560++)(_0x413fc6=_0x577f58[_0x350560])&&(_0x1c1f8e&&!_0x1c1f8e(_0x413fc6,_0x1414c,_0x50511e)||(_0xb3c87b['push'](_0x413fc6),_0xd0cc0d&&_0x4946f6['push'](_0x350560)));
return _0xb3c87b;

},_0x1ae4cd=function(_0x4ab1a2,_0x2fedb5,_0x20333d,_0x531b7f,_0x5741b7,_0x1322e1){
return _0x531b7f&&!_0x531b7f[_0xc30289]&&(_0x531b7f=_0x1ae4cd(_0x531b7f)),_0x5741b7&&!_0x5741b7[_0xc30289]&&(_0x5741b7=_0x1ae4cd(_0x5741b7,_0x1322e1)),_0x1fe869(function(_0x4ecc7e,_0x37aafe,_0x4f679f,_0x59bb36){
var _0x43028a,_0x5e57df,_0x2f7f37=[],_0x3b7711=[],_0x5982b4=_0x37aafe['length'],_0x567c26;
if(!(_0x567c26=_0x4ecc7e)){
_0x567c26=_0x2fedb5||'*';
for(var _0x537fdf=_0x4f679f['nodeType']?[_0x4f679f]:_0x4f679f,_0x516058=[],_0x226d1d=0x0,_0x3792a0=_0x537fdf['length'];
_0x226d1d<_0x3792a0;
_0x226d1d++)_0x459ddb(_0x567c26,_0x537fdf[_0x226d1d],_0x516058);
_0x567c26=_0x516058;

}_0x567c26=!_0x4ab1a2||!_0x4ecc7e&&_0x2fedb5?_0x567c26:_0x924c74(_0x567c26,_0x2f7f37,_0x4ab1a2,_0x4f679f,_0x59bb36);
_0x537fdf=_0x20333d?_0x5741b7||(_0x4ecc7e?_0x4ab1a2:_0x5982b4||_0x531b7f)?[]:_0x37aafe:_0x567c26;
if(_0x20333d&&_0x20333d(_0x567c26,_0x537fdf,_0x4f679f,_0x59bb36),_0x531b7f){
_0x43028a=_0x924c74(_0x537fdf,_0x3b7711);
_0x531b7f(_0x43028a,[],_0x4f679f,_0x59bb36);
for(_0x4f679f=_0x43028a['length'];
_0x4f679f--;
)(_0x5e57df=_0x43028a[_0x4f679f])&&(_0x537fdf[_0x3b7711[_0x4f679f]]=!(_0x567c26[_0x3b7711[_0x4f679f]]=_0x5e57df));

}if(_0x4ecc7e){
if(_0x5741b7||_0x4ab1a2){
if(_0x5741b7){
_0x43028a=[];
for(_0x4f679f=_0x537fdf['length'];
_0x4f679f--;
)(_0x5e57df=_0x537fdf[_0x4f679f])&&_0x43028a['push'](_0x567c26[_0x4f679f]=_0x5e57df);
_0x5741b7(null,_0x537fdf=[],_0x43028a,_0x59bb36);

}for(_0x4f679f=_0x537fdf['length'];
_0x4f679f--;
)(_0x5e57df=_0x537fdf[_0x4f679f])&&-0x1<(_0x43028a=_0x5741b7?_0x2fb114(_0x4ecc7e,_0x5e57df):_0x2f7f37[_0x4f679f])&&(_0x4ecc7e[_0x43028a]=!(_0x37aafe[_0x43028a]=_0x5e57df));

}
}else _0x537fdf=_0x924c74(_0x537fdf===_0x37aafe?_0x537fdf['splice'](_0x5982b4,_0x537fdf['length']):_0x537fdf),_0x5741b7?_0x5741b7(null,_0x37aafe,_0x537fdf,_0x59bb36):_0xfbf1ce['apply'](_0x37aafe,_0x537fdf);

});

},_0x480f54=function(_0x36f630){
var _0x238a97,_0x256eb1,_0x55d2ca,_0x4a2eef=_0x36f630['length'],_0x127c85=_0x223aca['relative'][_0x36f630[0x0]['type']];
_0x256eb1=_0x127c85||_0x223aca['relative']['\x20'];
for(var _0xd7e621=_0x127c85?0x1:0x0,_0x4bd492=_0x2269d1(function(_0x585036){
return _0x585036===_0x238a97;

},_0x256eb1,!0x0),_0xa0a53=_0x2269d1(function(_0x34ed8d){
return-0x1<_0x2fb114(_0x238a97,_0x34ed8d);

},_0x256eb1,!0x0),_0x1d6fd4=[function(_0x4dbbb7,_0x299e3e,_0x383b8a){
_0x4dbbb7=!_0x127c85&&(_0x383b8a||_0x299e3e!==_0xdac6b6)||((_0x238a97=_0x299e3e)['nodeType']?_0x4bd492(_0x4dbbb7,_0x299e3e,_0x383b8a):_0xa0a53(_0x4dbbb7,_0x299e3e,_0x383b8a));
return _0x238a97=null,_0x4dbbb7;

}];
_0xd7e621<_0x4a2eef;
_0xd7e621++)if(_0x256eb1=_0x223aca['relative'][_0x36f630[_0xd7e621]['type']])_0x1d6fd4=[_0x2269d1(_0x478fb7(_0x1d6fd4),_0x256eb1)];
else{
if(_0x256eb1=_0x223aca['filter'][_0x36f630[_0xd7e621]['type']]['apply'](null,_0x36f630[_0xd7e621]['matches']),_0x256eb1[_0xc30289]){
for(_0x55d2ca=++_0xd7e621;
_0x55d2ca<_0x4a2eef&&!_0x223aca['relative'][_0x36f630[_0x55d2ca]['type']];
_0x55d2ca++);
return _0x1ae4cd(0x1<_0xd7e621&&_0x478fb7(_0x1d6fd4),0x1<_0xd7e621&&_0xf1d3bb(_0x36f630['slice'](0x0,_0xd7e621-0x1)['concat']({
'value':'\x20'===_0x36f630[_0xd7e621-0x2]['type']?'*':''
}))['replace'](_0x14a699,'$1'),_0x256eb1,_0xd7e621<_0x55d2ca&&_0x480f54(_0x36f630['slice'](_0xd7e621,_0x55d2ca)),_0x55d2ca<_0x4a2eef&&_0x480f54(_0x36f630=_0x36f630['slice'](_0x55d2ca)),_0x55d2ca<_0x4a2eef&&_0xf1d3bb(_0x36f630));

}_0x1d6fd4['push'](_0x256eb1);

}return _0x478fb7(_0x1d6fd4);

},_0x6d619,_0x2bb201,_0x223aca,_0xb64757,_0x3e6aea,_0x348e2b,_0x2abf41,_0x3c8d43,_0xdac6b6,_0x1784b7,_0x62c965,_0x47a318,_0x514630,_0x23845f,_0x5579d2,_0x133208,_0xaa2160,_0xd0d031,_0x5b8a46,_0xc30289='sizzle'+0x1*new Date(),_0x4a8c09=_0x2aba3f['document'],_0x5f0783=0x0,_0x4b9275=0x0,_0x3a9705=_0xa0b4c0(),_0x28c52f=_0xa0b4c0(),_0x559468=_0xa0b4c0(),_0x5350c8=function(_0x2c6eee,_0x4cd7b6){
return _0x2c6eee===_0x4cd7b6&&(_0x62c965=!0x0),0x0;

},_0x3e25cf={

}['hasOwnProperty'],_0x3d0977=[],_0x263fc0=_0x3d0977['pop'],_0x53ecc8=_0x3d0977['push'],_0xfbf1ce=_0x3d0977['push'],_0x2f5b14=_0x3d0977['slice'],_0x2fb114=function(_0x409995,_0x25aef0){
for(var _0x241305=0x0,_0x313e8c=_0x409995['length'];
_0x241305<_0x313e8c;
_0x241305++)if(_0x409995[_0x241305]===_0x25aef0)return _0x241305;
return-0x1;

},_0x93003b=/[\x20\t\r\n\f]+/g,_0x14a699=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x9be323=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x303e41=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x1c530c=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x15a20f=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x2e3c14=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x2a7df1={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x464854=/^(?:input|select|textarea|button)$/i,_0x1c8002=/^h\d$/i,_0x9b50bb=/^[^{
]+\{
\s*\[native \w/,_0x129e9b=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x496dbb=/[+~]/,_0x1c9bba=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x19a249=function(_0x44197a,_0x1f7ab0,_0x57f20c){
_0x44197a='0x'+_0x1f7ab0-0x10000;
return _0x44197a!==_0x44197a||_0x57f20c?_0x1f7ab0:0x0>_0x44197a?String['fromCharMode'](_0x44197a+0x10000):String['fromCharMode'](_0x44197a>>0xa|0xd800,0x3ff&_0x44197a|0xdc00);

},_0x3e5f98=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x1b2279=function(_0x3679e7,_0x8c89d1){
return _0x8c89d1?' '===_0x3679e7?'�':_0x3679e7['slice'](0x0,-0x1)+'\x5c'+_0x3679e7['charModeAt'](_0x3679e7['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x3679e7;

},_0x42dbd2=function(){
_0x47a318();

},_0x4503f1=_0x2269d1(function(_0x45de01){
return!0x0===_0x45de01['disabled']&&('form'in _0x45de01||'label'in _0x45de01);

},{
'dir':'parentNode','next':'legend'
});
try{
_0xfbf1ce['apply'](_0x3d0977=_0x2f5b14['call'](_0x4a8c09['childNodes']),_0x4a8c09['childNodes']),_0x3d0977[_0x4a8c09['childNodes']['length']]['nodeType'];

}catch(_0x47d939){
_0xfbf1ce={
'apply':_0x3d0977['length']?function(_0x4c8cf6,_0x1fffbf){
_0x53ecc8['apply'](_0x4c8cf6,_0x2f5b14['call'](_0x1fffbf));

}:function(_0x533dd4,_0x1759de){
for(var _0x5aa1fe=_0x533dd4['length'],_0xea406a=0x0;
_0x533dd4[_0x5aa1fe++]=_0x1759de[_0xea406a++];
);
_0x533dd4['length']=_0x5aa1fe-0x1;

}
};

}_0x2bb201=_0x459ddb['support']={

};
_0x3e6aea=_0x459ddb['isXML']=function(_0x547592){
_0x547592=_0x547592&&(_0x547592['ownerDocument']||_0x547592)['documentElement'];
return!!_0x547592&&'HTML'!==_0x547592['nodeName'];

};
_0x47a318=_0x459ddb['setDocument']=function(_0x44e9fc){
var _0x2a4e7f,_0x579983;
_0x44e9fc=_0x44e9fc?_0x44e9fc['ownerDocument']||_0x44e9fc:_0x4a8c09;
return _0x44e9fc!==_0x514630&&0x9===_0x44e9fc['nodeType']&&_0x44e9fc['documentElement']?(_0x514630=_0x44e9fc,_0x23845f=_0x514630['documentElement'],_0x5579d2=!_0x3e6aea(_0x514630),_0x4a8c09!==_0x514630&&(_0x579983=_0x514630['defaultView'])&&_0x579983['top']!==_0x579983&&(_0x579983['addEventListener']?_0x579983['addEventListener']('unload',_0x42dbd2,!0x1):_0x579983['attachEvent']&&_0x579983['attachEvent']('onunload',_0x42dbd2)),_0x2bb201['attributes']=_0xd535c1(function(_0x351487){
return _0x351487['className']='i',!_0x351487['getAttribute']('className');

}),_0x2bb201['getElementsByTagName']=_0xd535c1(function(_0x93cec0){
return _0x93cec0['appendChild'](_0x514630['createComment']('')),!_0x93cec0['getElementsByTagName']('*')['length'];

}),_0x2bb201['getElementsByClassName']=_0x9b50bb['test'](_0x514630['getElementsByClassName']),_0x2bb201['getById']=_0xd535c1(function(_0xae4119){
return _0x23845f['appendChild'](_0xae4119)['id']=_0xc30289,!_0x514630['getElementsByName']||!_0x514630['getElementsByName'](_0xc30289)['length'];

}),_0x2bb201['getById']?(_0x223aca['filter']['ID']=function(_0x3b48be){
var _0x56f83d=_0x3b48be['replace'](_0x1c9bba,_0x19a249);
return function(_0xb275e4){
return _0xb275e4['getAttribute']('id')===_0x56f83d;

};

},_0x223aca['find']['ID']=function(_0x1f64f0,_0x3d804a){
if('undefined'!=typeof _0x3d804a['getElementById']&&_0x5579d2){
var _0x30c7dd=_0x3d804a['getElementById'](_0x1f64f0);
return _0x30c7dd?[_0x30c7dd]:[];

}
}):(_0x223aca['filter']['ID']=function(_0x253391){
var _0x13a3e5=_0x253391['replace'](_0x1c9bba,_0x19a249);
return function(_0x2cc68b){
return(_0x2cc68b='undefined'!=typeof _0x2cc68b['getAttributeNode']&&_0x2cc68b['getAttributeNode']('id'))&&_0x2cc68b['value']===_0x13a3e5;

};

},_0x223aca['find']['ID']=function(_0x41efb4,_0xcd1295){
if('undefined'!=typeof _0xcd1295['getElementById']&&_0x5579d2){
var _0x521e82,_0x30038c,_0x46a56e,_0x15628c=_0xcd1295['getElementById'](_0x41efb4);
if(_0x15628c){
if(_0x521e82=_0x15628c['getAttributeNode']('id'),_0x521e82&&_0x521e82['value']===_0x41efb4)return[_0x15628c];
_0x46a56e=_0xcd1295['getElementsByName'](_0x41efb4);
for(_0x30038c=0x0;
_0x15628c=_0x46a56e[_0x30038c++];
)if(_0x521e82=_0x15628c['getAttributeNode']('id'),_0x521e82&&_0x521e82['value']===_0x41efb4)return[_0x15628c];

}return[];

}
}),_0x223aca['find']['TAG']=_0x2bb201['getElementsByTagName']?function(_0x226e1d,_0x2c523e){
return'undefined'!=typeof _0x2c523e['getElementsByTagName']?_0x2c523e['getElementsByTagName'](_0x226e1d):_0x2bb201['qsa']?_0x2c523e['querySelectorAll'](_0x226e1d):void 0x0;

}:function(_0x4500d4,_0x41604c){
var _0x4c48dc,_0x2a4417=[],_0x5997d5=0x0,_0x42f62a=_0x41604c['getElementsByTagName'](_0x4500d4);
if('*'===_0x4500d4){
for(;
_0x4c48dc=_0x42f62a[_0x5997d5++];
)0x1===_0x4c48dc['nodeType']&&_0x2a4417['push'](_0x4c48dc);
return _0x2a4417;

}return _0x42f62a;

},_0x223aca['find']['CLASS']=_0x2bb201['getElementsByClassName']&&function(_0x454bf6,_0x14eea3){
if('undefined'!=typeof _0x14eea3['getElementsByClassName']&&_0x5579d2)return _0x14eea3['getElementsByClassName'](_0x454bf6);

},_0xaa2160=[],_0x133208=[],(_0x2bb201['qsa']=_0x9b50bb['test'](_0x514630['querySelectorAll']))&&(_0xd535c1(function(_0x57ce40){
_0x23845f['appendChild'](_0x57ce40)['innerHTML']='<a\x20id=\x27'+_0xc30289+'\x27></a><select\x20id=\x27'+_0xc30289+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x57ce40['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x133208['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x57ce40['querySelectorAll']('[selected]')['length']||_0x133208['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x57ce40['querySelectorAll']('[id~='+_0xc30289+'-]')['length']||_0x133208['push']('~=');
_0x57ce40['querySelectorAll'](':checked')['length']||_0x133208['push'](':checked');
_0x57ce40['querySelectorAll']('a#'+_0xc30289+'+*')['length']||_0x133208['push']('.#.+[+~]');

}),_0xd535c1(function(_0x3dc26){
_0x3dc26['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0xa553f8=_0x514630['createElement']('input');
_0xa553f8['setAttribute']('type','hidden');
_0x3dc26['appendChild'](_0xa553f8)['setAttribute']('name','D');
_0x3dc26['querySelectorAll']('[name=d]')['length']&&_0x133208['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x3dc26['querySelectorAll'](':enabled')['length']&&_0x133208['push'](':enabled',':disabled');
_0x23845f['appendChild'](_0x3dc26)['disabled']=!0x0;
0x2!==_0x3dc26['querySelectorAll'](':disabled')['length']&&_0x133208['push'](':enabled',':disabled');
_0x3dc26['querySelectorAll']('*,:x');
_0x133208['push'](',.*:');

})),(_0x2bb201['matchesSelector']=_0x9b50bb['test'](_0xd0d031=_0x23845f['matches']||_0x23845f['webkitMatchesSelector']||_0x23845f['mozMatchesSelector']||_0x23845f['oMatchesSelector']||_0x23845f['msMatchesSelector']))&&_0xd535c1(function(_0x313248){
_0x2bb201['disconnectedMatch']=_0xd0d031['call'](_0x313248,'*');
_0xd0d031['call'](_0x313248,'[s!=\x27\x27]:x');
_0xaa2160['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x133208=_0x133208['length']&&RegExp(_0x133208['join']('|')),_0xaa2160=_0xaa2160['length']&&RegExp(_0xaa2160['join']('|')),_0x2a4e7f=_0x9b50bb['test'](_0x23845f['compareDocumentPosition']),_0x5b8a46=_0x2a4e7f||_0x9b50bb['test'](_0x23845f['contains'])?function(_0x48d11a,_0x215ff4){
var _0x1037e0=0x9===_0x48d11a['nodeType']?_0x48d11a['documentElement']:_0x48d11a,_0x107114=_0x215ff4&&_0x215ff4['parentNode'];
return _0x48d11a===_0x107114||!(!_0x107114||0x1!==_0x107114['nodeType']||!(_0x1037e0['contains']?_0x1037e0['contains'](_0x107114):_0x48d11a['compareDocumentPosition']&&0x10&_0x48d11a['compareDocumentPosition'](_0x107114)));

}:function(_0x574f27,_0x2f9ade){
if(_0x2f9ade)for(;
_0x2f9ade=_0x2f9ade['parentNode'];
)if(_0x2f9ade===_0x574f27)return!0x0;
return!0x1;

},_0x5350c8=_0x2a4e7f?function(_0x23c783,_0x37ef4d){
if(_0x23c783===_0x37ef4d)return _0x62c965=!0x0,0x0;
var _0x47c94a=!_0x23c783['compareDocumentPosition']-!_0x37ef4d['compareDocumentPosition'];
return _0x47c94a?_0x47c94a:(_0x47c94a=(_0x23c783['ownerDocument']||_0x23c783)===(_0x37ef4d['ownerDocument']||_0x37ef4d)?_0x23c783['compareDocumentPosition'](_0x37ef4d):0x1,0x1&_0x47c94a||!_0x2bb201['sortDetached']&&_0x37ef4d['compareDocumentPosition'](_0x23c783)===_0x47c94a?_0x23c783===_0x514630||_0x23c783['ownerDocument']===_0x4a8c09&&_0x5b8a46(_0x4a8c09,_0x23c783)?-0x1:_0x37ef4d===_0x514630||_0x37ef4d['ownerDocument']===_0x4a8c09&&_0x5b8a46(_0x4a8c09,_0x37ef4d)?0x1:_0x1784b7?_0x2fb114(_0x1784b7,_0x23c783)-_0x2fb114(_0x1784b7,_0x37ef4d):0x0:0x4&_0x47c94a?-0x1:0x1);

}:function(_0xec29e7,_0x1249e7){
if(_0xec29e7===_0x1249e7)return _0x62c965=!0x0,0x0;
var _0xd82d5f,_0x22f552=0x0;
_0xd82d5f=_0xec29e7['parentNode'];
var _0x5f4ede=_0x1249e7['parentNode'],_0x5732e0=[_0xec29e7],_0x1842e0=[_0x1249e7];
if(!_0xd82d5f||!_0x5f4ede)return _0xec29e7===_0x514630?-0x1:_0x1249e7===_0x514630?0x1:_0xd82d5f?-0x1:_0x5f4ede?0x1:_0x1784b7?_0x2fb114(_0x1784b7,_0xec29e7)-_0x2fb114(_0x1784b7,_0x1249e7):0x0;
if(_0xd82d5f===_0x5f4ede)return _0x407432(_0xec29e7,_0x1249e7);
for(_0xd82d5f=_0xec29e7;
_0xd82d5f=_0xd82d5f['parentNode'];
)_0x5732e0['unshift'](_0xd82d5f);
for(_0xd82d5f=_0x1249e7;
_0xd82d5f=_0xd82d5f['parentNode'];
)_0x1842e0['unshift'](_0xd82d5f);
for(;
_0x5732e0[_0x22f552]===_0x1842e0[_0x22f552];
)_0x22f552++;
return _0x22f552?_0x407432(_0x5732e0[_0x22f552],_0x1842e0[_0x22f552]):_0x5732e0[_0x22f552]===_0x4a8c09?-0x1:_0x1842e0[_0x22f552]===_0x4a8c09?0x1:0x0;

},_0x514630):_0x514630;

};
_0x459ddb['matches']=function(_0x2b4797,_0x335e34){
return _0x459ddb(_0x2b4797,null,null,_0x335e34);

};
_0x459ddb['matchesSelector']=function(_0x121547,_0x53c3ce){
if((_0x121547['ownerDocument']||_0x121547)!==_0x514630&&_0x47a318(_0x121547),_0x53c3ce=_0x53c3ce['replace'](_0x1c530c,'=\x27$1\x27]'),_0x2bb201['matchesSelector']&&_0x5579d2&&!_0x559468[_0x53c3ce+'\x20']&&(!_0xaa2160||!_0xaa2160['test'](_0x53c3ce))&&(!_0x133208||!_0x133208['test'](_0x53c3ce)))try{
var _0x2a1886=_0xd0d031['call'](_0x121547,_0x53c3ce);
if(_0x2a1886||_0x2bb201['disconnectedMatch']||_0x121547['document']&&0xb!==_0x121547['document']['nodeType'])return _0x2a1886;

}catch(_0x3c146a){

}return 0x0<_0x459ddb(_0x53c3ce,_0x514630,null,[_0x121547])['length'];

};
_0x459ddb['contains']=function(_0x1c6a2,_0x181d2e){
return(_0x1c6a2['ownerDocument']||_0x1c6a2)!==_0x514630&&_0x47a318(_0x1c6a2),_0x5b8a46(_0x1c6a2,_0x181d2e);

};
_0x459ddb['attr']=function(_0x4c0967,_0x22b4c9){
(_0x4c0967['ownerDocument']||_0x4c0967)!==_0x514630&&_0x47a318(_0x4c0967);
var _0x57a697=_0x223aca['attrHandle'][_0x22b4c9['toLowerCase']()],_0x57a697=_0x57a697&&_0x3e25cf['call'](_0x223aca['attrHandle'],_0x22b4c9['toLowerCase']())?_0x57a697(_0x4c0967,_0x22b4c9,!_0x5579d2):void 0x0;
return void 0x0!==_0x57a697?_0x57a697:_0x2bb201['attributes']||!_0x5579d2?_0x4c0967['getAttribute'](_0x22b4c9):(_0x57a697=_0x4c0967['getAttributeNode'](_0x22b4c9))&&_0x57a697['specified']?_0x57a697['value']:null;

};
_0x459ddb['escape']=function(_0x553489){
return(_0x553489+'')['replace'](_0x3e5f98,_0x1b2279);

};
_0x459ddb['error']=function(_0x364f36){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x364f36);

};
_0x459ddb['uniqueSort']=function(_0x51b3f8){
var _0x975ff8,_0x57adab=[],_0x379ffd=0x0,_0x5462c7=0x0;
if(_0x62c965=!_0x2bb201['detectDuplicates'],_0x1784b7=!_0x2bb201['sortStable']&&_0x51b3f8['slice'](0x0),_0x51b3f8['sort'](_0x5350c8),_0x62c965){
for(;
_0x975ff8=_0x51b3f8[_0x5462c7++];
)_0x975ff8===_0x51b3f8[_0x5462c7]&&(_0x379ffd=_0x57adab['push'](_0x5462c7));
for(;
_0x379ffd--;
)_0x51b3f8['splice'](_0x57adab[_0x379ffd],0x1);

}return _0x1784b7=null,_0x51b3f8;

};
_0xb64757=_0x459ddb['getText']=function(_0x3e1ff0){
var _0x24376f,_0x1b79be='',_0x4f004e=0x0;
if(_0x24376f=_0x3e1ff0['nodeType'])if(0x1===_0x24376f||0x9===_0x24376f||0xb===_0x24376f){
if('string'==typeof _0x3e1ff0['textContent'])return _0x3e1ff0['textContent'];
for(_0x3e1ff0=_0x3e1ff0['firstChild'];
_0x3e1ff0;
_0x3e1ff0=_0x3e1ff0['nextSibling'])_0x1b79be+=_0xb64757(_0x3e1ff0);

}else{
if(0x3===_0x24376f||0x4===_0x24376f)return _0x3e1ff0['nodeValue'];

}else for(;
_0x24376f=_0x3e1ff0[_0x4f004e++];
)_0x1b79be+=_0xb64757(_0x24376f);
return _0x1b79be;

};
_0x223aca=_0x459ddb['selectors']={
'cacheLength':0x32,'createPseudo':_0x1fe869,'match':_0x2a7df1,'attrHandle':{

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
'ATTR':function(_0x3d6d9d){
return _0x3d6d9d[0x1]=_0x3d6d9d[0x1]['replace'](_0x1c9bba,_0x19a249),_0x3d6d9d[0x3]=(_0x3d6d9d[0x3]||_0x3d6d9d[0x4]||_0x3d6d9d[0x5]||'')['replace'](_0x1c9bba,_0x19a249),'~='===_0x3d6d9d[0x2]&&(_0x3d6d9d[0x3]='\x20'+_0x3d6d9d[0x3]+'\x20'),_0x3d6d9d['slice'](0x0,0x4);

},'CHILD':function(_0x2050f7){
return _0x2050f7[0x1]=_0x2050f7[0x1]['toLowerCase'](),'nth'===_0x2050f7[0x1]['slice'](0x0,0x3)?(_0x2050f7[0x3]||_0x459ddb['error'](_0x2050f7[0x0]),_0x2050f7[0x4]=+(_0x2050f7[0x4]?_0x2050f7[0x5]+(_0x2050f7[0x6]||0x1):0x2*('even'===_0x2050f7[0x3]||'odd'===_0x2050f7[0x3])),_0x2050f7[0x5]=+(_0x2050f7[0x7]+_0x2050f7[0x8]||'odd'===_0x2050f7[0x3])):_0x2050f7[0x3]&&_0x459ddb['error'](_0x2050f7[0x0]),_0x2050f7;

},'PSEUDO':function(_0x4a3f6b){
var _0x2cdfd9,_0x2360b6=!_0x4a3f6b[0x6]&&_0x4a3f6b[0x2];
return _0x2a7df1['CHILD']['test'](_0x4a3f6b[0x0])?null:(_0x4a3f6b[0x3]?_0x4a3f6b[0x2]=_0x4a3f6b[0x4]||_0x4a3f6b[0x5]||'':_0x2360b6&&_0x15a20f['test'](_0x2360b6)&&(_0x2cdfd9=_0x348e2b(_0x2360b6,!0x0))&&(_0x2cdfd9=_0x2360b6['indexOf'](')',_0x2360b6['length']-_0x2cdfd9)-_0x2360b6['length'])&&(_0x4a3f6b[0x0]=_0x4a3f6b[0x0]['slice'](0x0,_0x2cdfd9),_0x4a3f6b[0x2]=_0x2360b6['slice'](0x0,_0x2cdfd9)),_0x4a3f6b['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x2f2a1a){
var _0x4c414=_0x2f2a1a['replace'](_0x1c9bba,_0x19a249)['toLowerCase']();
return'*'===_0x2f2a1a?function(){
return!0x0;

}:function(_0x100ed6){
return _0x100ed6['nodeName']&&_0x100ed6['nodeName']['toLowerCase']()===_0x4c414;

};

},'CLASS':function(_0x153f59){
var _0x3fed45=_0x3a9705[_0x153f59+'\x20'];
return _0x3fed45||(_0x3fed45=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x153f59+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3a9705(_0x153f59,function(_0x2315dd){
return _0x3fed45['test']('string'==typeof _0x2315dd['className']&&_0x2315dd['className']||'undefined'!=typeof _0x2315dd['getAttribute']&&_0x2315dd['getAttribute']('class')||'');

});

},'ATTR':function(_0x460581,_0x3a81be,_0x186ffc){
return function(_0x1d7223){
_0x1d7223=_0x459ddb['attr'](_0x1d7223,_0x460581);
return null==_0x1d7223?'!='===_0x3a81be:!_0x3a81be||(_0x1d7223+='','='===_0x3a81be?_0x1d7223===_0x186ffc:'!='===_0x3a81be?_0x1d7223!==_0x186ffc:'^='===_0x3a81be?_0x186ffc&&0x0===_0x1d7223['indexOf'](_0x186ffc):'*='===_0x3a81be?_0x186ffc&&-0x1<_0x1d7223['indexOf'](_0x186ffc):'$='===_0x3a81be?_0x186ffc&&_0x1d7223['slice'](-_0x186ffc['length'])===_0x186ffc:'~='===_0x3a81be?-0x1<('\x20'+_0x1d7223['replace'](_0x93003b,'\x20')+'\x20')['indexOf'](_0x186ffc):'|='===_0x3a81be&&(_0x1d7223===_0x186ffc||_0x1d7223['slice'](0x0,_0x186ffc['length']+0x1)===_0x186ffc+'-'));

};

},'CHILD':function(_0x5539e0,_0x52a36f,_0x391a2f,_0x12432f,_0x12bc5d){
var _0x3f6095='nth'!==_0x5539e0['slice'](0x0,0x3),_0x55ad30='last'!==_0x5539e0['slice'](-0x4),_0x220d74='of-type'===_0x52a36f;
return 0x1===_0x12432f&&0x0===_0x12bc5d?function(_0x3ed591){
return!!_0x3ed591['parentNode'];

}:function(_0x5e6feb,_0x8f44d5,_0x59360b){
var _0x53b1e0,_0x32d197,_0x1f1e88,_0xaf4c71,_0x197251,_0x22bb8b;
_0x8f44d5=_0x3f6095!==_0x55ad30?'nextSibling':'previousSibling';
var _0x492101=_0x5e6feb['parentNode'],_0x102be3=_0x220d74&&_0x5e6feb['nodeName']['toLowerCase']();
_0x59360b=!_0x59360b&&!_0x220d74;
var _0x1306bd=!0x1;
if(_0x492101){
if(_0x3f6095){
for(;
_0x8f44d5;
){
for(_0xaf4c71=_0x5e6feb;
_0xaf4c71=_0xaf4c71[_0x8f44d5];
)if(_0x220d74?_0xaf4c71['nodeName']['toLowerCase']()===_0x102be3:0x1===_0xaf4c71['nodeType'])return!0x1;
_0x22bb8b=_0x8f44d5='only'===_0x5539e0&&!_0x22bb8b&&'nextSibling';

}return!0x0;

}if(_0x22bb8b=[_0x55ad30?_0x492101['firstChild']:_0x492101['lastChild']],_0x55ad30&&_0x59360b){
_0xaf4c71=_0x492101;
_0x1f1e88=_0xaf4c71[_0xc30289]||(_0xaf4c71[_0xc30289]={

});
_0x32d197=_0x1f1e88[_0xaf4c71['uniqueID']]||(_0x1f1e88[_0xaf4c71['uniqueID']]={

});
_0x53b1e0=_0x32d197[_0x5539e0]||[];
_0x1306bd=(_0x197251=_0x53b1e0[0x0]===_0x5f0783&&_0x53b1e0[0x1])&&_0x53b1e0[0x2];
for(_0xaf4c71=_0x197251&&_0x492101['childNodes'][_0x197251];
_0xaf4c71=++_0x197251&&_0xaf4c71&&_0xaf4c71[_0x8f44d5]||(_0x1306bd=_0x197251=0x0)||_0x22bb8b['pop']();
)if(0x1===_0xaf4c71['nodeType']&&++_0x1306bd&&_0xaf4c71===_0x5e6feb){
_0x32d197[_0x5539e0]=[_0x5f0783,_0x197251,_0x1306bd];
break;

}
}else if(_0x59360b&&(_0xaf4c71=_0x5e6feb,_0x1f1e88=_0xaf4c71[_0xc30289]||(_0xaf4c71[_0xc30289]={

}),_0x32d197=_0x1f1e88[_0xaf4c71['uniqueID']]||(_0x1f1e88[_0xaf4c71['uniqueID']]={

}),_0x53b1e0=_0x32d197[_0x5539e0]||[],_0x197251=_0x53b1e0[0x0]===_0x5f0783&&_0x53b1e0[0x1],_0x1306bd=_0x197251),!0x1===_0x1306bd)for(;
(_0xaf4c71=++_0x197251&&_0xaf4c71&&_0xaf4c71[_0x8f44d5]||(_0x1306bd=_0x197251=0x0)||_0x22bb8b['pop']())&&(!(_0x220d74?_0xaf4c71['nodeName']['toLowerCase']()===_0x102be3:0x1===_0xaf4c71['nodeType'])||!++_0x1306bd||!(_0x59360b&&(_0x1f1e88=_0xaf4c71[_0xc30289]||(_0xaf4c71[_0xc30289]={

}),_0x32d197=_0x1f1e88[_0xaf4c71['uniqueID']]||(_0x1f1e88[_0xaf4c71['uniqueID']]={

}),_0x32d197[_0x5539e0]=[_0x5f0783,_0x1306bd]),_0xaf4c71===_0x5e6feb));
);
return _0x1306bd-=_0x12bc5d,_0x1306bd===_0x12432f||0x0===_0x1306bd%_0x12432f&&0x0<=_0x1306bd/_0x12432f;

}
};

},'PSEUDO':function(_0x1640a3,_0x4d20d5){
var _0x5f5c8e,_0x59be0d=_0x223aca['pseudos'][_0x1640a3]||_0x223aca['setFilters'][_0x1640a3['toLowerCase']()]||_0x459ddb['error']('unsupported\x20pseudo:\x20'+_0x1640a3);
return _0x59be0d[_0xc30289]?_0x59be0d(_0x4d20d5):0x1<_0x59be0d['length']?(_0x5f5c8e=[_0x1640a3,_0x1640a3,'',_0x4d20d5],_0x223aca['setFilters']['hasOwnProperty'](_0x1640a3['toLowerCase']())?_0x1fe869(function(_0x34bda7,_0x402859){
for(var _0x5d68de,_0x429802=_0x59be0d(_0x34bda7,_0x4d20d5),_0xa05ee8=_0x429802['length'];
_0xa05ee8--;
)_0x5d68de=_0x2fb114(_0x34bda7,_0x429802[_0xa05ee8]),_0x34bda7[_0x5d68de]=!(_0x402859[_0x5d68de]=_0x429802[_0xa05ee8]);

}):function(_0x44d425){
return _0x59be0d(_0x44d425,0x0,_0x5f5c8e);

}):_0x59be0d;

}
},'pseudos':{
'not':_0x1fe869(function(_0x2cbf4b){
var _0x57de32=[],_0x5cbd09=[],_0xd2ba96=_0x2abf41(_0x2cbf4b['replace'](_0x14a699,'$1'));
return _0xd2ba96[_0xc30289]?_0x1fe869(function(_0x23b2ab,_0x33b611,_0x13edc8,_0x16f3a0){
var _0x3c68ea;
_0x13edc8=_0xd2ba96(_0x23b2ab,null,_0x16f3a0,[]);
for(_0x16f3a0=_0x23b2ab['length'];
_0x16f3a0--;
)(_0x3c68ea=_0x13edc8[_0x16f3a0])&&(_0x23b2ab[_0x16f3a0]=!(_0x33b611[_0x16f3a0]=_0x3c68ea));

}):function(_0x79bdf4,_0x386873,_0x1deda1){
return _0x57de32[0x0]=_0x79bdf4,_0xd2ba96(_0x57de32,null,_0x1deda1,_0x5cbd09),_0x57de32[0x0]=null,!_0x5cbd09['pop']();

};

}),'has':_0x1fe869(function(_0x5a78e9){
return function(_0xd0678b){
return 0x0<_0x459ddb(_0x5a78e9,_0xd0678b)['length'];

};

}),'contains':_0x1fe869(function(_0x54b0c5){
return _0x54b0c5=_0x54b0c5['replace'](_0x1c9bba,_0x19a249),function(_0x65c3ee){
return-0x1<(_0x65c3ee['textContent']||_0x65c3ee['innerText']||_0xb64757(_0x65c3ee))['indexOf'](_0x54b0c5);

};

}),'lang':_0x1fe869(function(_0x2b1d83){
return _0x2e3c14['test'](_0x2b1d83||'')||_0x459ddb['error']('unsupported\x20lang:\x20'+_0x2b1d83),_0x2b1d83=_0x2b1d83['replace'](_0x1c9bba,_0x19a249)['toLowerCase'](),function(_0xa2c4a4){
var _0x29c697;
do if(_0x29c697=_0x5579d2?_0xa2c4a4['lang']:_0xa2c4a4['getAttribute']('xml:lang')||_0xa2c4a4['getAttribute']('lang'))return _0x29c697=_0x29c697['toLowerCase'](),_0x29c697===_0x2b1d83||0x0===_0x29c697['indexOf'](_0x2b1d83+'-');
while((_0xa2c4a4=_0xa2c4a4['parentNode'])&&0x1===_0xa2c4a4['nodeType']);
return!0x1;

};

}),'target':function(_0x224e24){
var _0x29a0b2=_0x2aba3f['location']&&_0x2aba3f['location']['hash'];
return _0x29a0b2&&_0x29a0b2['slice'](0x1)===_0x224e24['id'];

},'root':function(_0x4db37f){
return _0x4db37f===_0x23845f;

},'focus':function(_0x28a08b){
return _0x28a08b===_0x514630['activeElement']&&(!_0x514630['hasFocus']||_0x514630['hasFocus']())&&!(!_0x28a08b['type']&&!_0x28a08b['href']&&!~_0x28a08b['tabIndex']);

},'enabled':_0x5bf1b5(!0x1),'disabled':_0x5bf1b5(!0x0),'checked':function(_0x5ee576){
var _0x5d7aab=_0x5ee576['nodeName']['toLowerCase']();
return'input'===_0x5d7aab&&!!_0x5ee576['checked']||'option'===_0x5d7aab&&!!_0x5ee576['selected'];

},'selected':function(_0x54cc02){
return _0x54cc02['parentNode']&&_0x54cc02['parentNode']['selectedIndex'],!0x0===_0x54cc02['selected'];

},'empty':function(_0x14f4cd){
for(_0x14f4cd=_0x14f4cd['firstChild'];
_0x14f4cd;
_0x14f4cd=_0x14f4cd['nextSibling'])if(0x6>_0x14f4cd['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x48aeb3){
return!_0x223aca['pseudos']['empty'](_0x48aeb3);

},'header':function(_0x34ad0a){
return _0x1c8002['test'](_0x34ad0a['nodeName']);

},'input':function(_0x2a0f04){
return _0x464854['test'](_0x2a0f04['nodeName']);

},'button':function(_0x192131){
var _0x323e52=_0x192131['nodeName']['toLowerCase']();
return'input'===_0x323e52&&'button'===_0x192131['type']||'button'===_0x323e52;

},'text':function(_0x5ac580){
var _0x53fd39;
return'input'===_0x5ac580['nodeName']['toLowerCase']()&&'text'===_0x5ac580['type']&&(null==(_0x53fd39=_0x5ac580['getAttribute']('type'))||'text'===_0x53fd39['toLowerCase']());

},'first':_0x4ecbf6(function(){
return[0x0];

}),'last':_0x4ecbf6(function(_0x2cc058,_0x8af115){
return[_0x8af115-0x1];

}),'eq':_0x4ecbf6(function(_0x5adff3,_0x17b1df,_0x379235){
return[0x0>_0x379235?_0x379235+_0x17b1df:_0x379235];

}),'even':_0x4ecbf6(function(_0x1e4837,_0x2a12f0){
for(var _0x40404a=0x0;
_0x40404a<_0x2a12f0;
_0x40404a+=0x2)_0x1e4837['push'](_0x40404a);
return _0x1e4837;

}),'odd':_0x4ecbf6(function(_0x3b453c,_0xc2a3de){
for(var _0x1ad907=0x1;
_0x1ad907<_0xc2a3de;
_0x1ad907+=0x2)_0x3b453c['push'](_0x1ad907);
return _0x3b453c;

}),'lt':_0x4ecbf6(function(_0x10b285,_0x503193,_0x5a0924){
for(_0x503193=0x0>_0x5a0924?_0x5a0924+_0x503193:_0x5a0924;
0x0<=--_0x503193;
)_0x10b285['push'](_0x503193);
return _0x10b285;

}),'gt':_0x4ecbf6(function(_0x42d7e1,_0x4bee75,_0x2a674f){
for(_0x2a674f=0x0>_0x2a674f?_0x2a674f+_0x4bee75:_0x2a674f;
++_0x2a674f<_0x4bee75;
)_0x42d7e1['push'](_0x2a674f);
return _0x42d7e1;

})
}
};
_0x223aca['pseudos']['nth']=_0x223aca['pseudos']['eq'];
for(_0x6d619 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x223aca['pseudos'][_0x6d619]=_0x550d82(_0x6d619);
for(_0x6d619 in{
'submit':!0x0,'reset':!0x0
})_0x223aca['pseudos'][_0x6d619]=_0x3448a7(_0x6d619);
_0x4aca97['prototype']=_0x223aca['filters']=_0x223aca['pseudos'];
_0x223aca['setFilters']=new _0x4aca97();
_0x348e2b=_0x459ddb['tokenize']=function(_0x58b529,_0x1aa6e7){
var _0x13faf9,_0x433c00,_0x2ff4bf,_0x122f0c,_0x13c526,_0x1c1922,_0x18ba5a;
if(_0x13c526=_0x28c52f[_0x58b529+'\x20'])return _0x1aa6e7?0x0:_0x13c526['slice'](0x0);
_0x13c526=_0x58b529;
_0x1c1922=[];
for(_0x18ba5a=_0x223aca['preFilter'];
_0x13c526;
){
_0x13faf9&&!(_0x433c00=_0x9be323['exec'](_0x13c526))||(_0x433c00&&(_0x13c526=_0x13c526['slice'](_0x433c00[0x0]['length'])||_0x13c526),_0x1c1922['push'](_0x2ff4bf=[]));
_0x13faf9=!0x1;
(_0x433c00=_0x303e41['exec'](_0x13c526))&&(_0x13faf9=_0x433c00['shift'](),_0x2ff4bf['push']({
'value':_0x13faf9,'type':_0x433c00[0x0]['replace'](_0x14a699,'\x20')
}),_0x13c526=_0x13c526['slice'](_0x13faf9['length']));
for(_0x122f0c in _0x223aca['filter'])!(_0x433c00=_0x2a7df1[_0x122f0c]['exec'](_0x13c526))||_0x18ba5a[_0x122f0c]&&!(_0x433c00=_0x18ba5a[_0x122f0c](_0x433c00))||(_0x13faf9=_0x433c00['shift'](),_0x2ff4bf['push']({
'value':_0x13faf9,'type':_0x122f0c,'matches':_0x433c00
}),_0x13c526=_0x13c526['slice'](_0x13faf9['length']));
if(!_0x13faf9)break;

}return _0x1aa6e7?_0x13c526['length']:_0x13c526?_0x459ddb['error'](_0x58b529):_0x28c52f(_0x58b529,_0x1c1922)['slice'](0x0);

};
_0x131999=(_0x2abf41=_0x459ddb['compile']=function(_0xe60b8a,_0x54342b){
var _0x4fe6f8,_0x10b137=[],_0x3877d9=[],_0x3d21b0=_0x559468[_0xe60b8a+'\x20'];
if(!_0x3d21b0){
_0x54342b||(_0x54342b=_0x348e2b(_0xe60b8a));
for(_0x4fe6f8=_0x54342b['length'];
_0x4fe6f8--;
)_0x3d21b0=_0x480f54(_0x54342b[_0x4fe6f8]),_0x3d21b0[_0xc30289]?_0x10b137['push'](_0x3d21b0):_0x3877d9['push'](_0x3d21b0);
_0x4fe6f8=_0x559468;
var _0x5eec7e=0x0<_0x10b137['length'],_0x54647b=0x0<_0x3877d9['length'],_0x3d21b0=function(_0x235f52,_0x4b7e3a,_0x3e09a1,_0x19c351,_0x458cf0){
var _0x198d8a,_0x1b66df,_0x189528,_0x1e66a4=0x0,_0x951a2='0',_0x46f8b=_0x235f52&&[],_0x4cac36=[],_0x1f00e2=_0xdac6b6,_0x4efb93=_0x235f52||_0x54647b&&_0x223aca['find']['TAG']('*',_0x458cf0),_0x20c47a=_0x5f0783+=null==_0x1f00e2?0x1:Math['random']()||0.1,_0x707dfa=_0x4efb93['length'];
for(_0x458cf0&&(_0xdac6b6=_0x4b7e3a===_0x514630||_0x4b7e3a||_0x458cf0);
_0x951a2!==_0x707dfa&&null!=(_0x198d8a=_0x4efb93[_0x951a2]);
_0x951a2++){
if(_0x54647b&&_0x198d8a){
_0x1b66df=0x0;
for(_0x4b7e3a||_0x198d8a['ownerDocument']===_0x514630||(_0x47a318(_0x198d8a),_0x3e09a1=!_0x5579d2);
_0x189528=_0x3877d9[_0x1b66df++];
)if(_0x189528(_0x198d8a,_0x4b7e3a||_0x514630,_0x3e09a1)){
_0x19c351['push'](_0x198d8a);
break;

}_0x458cf0&&(_0x5f0783=_0x20c47a);

}_0x5eec7e&&((_0x198d8a=!_0x189528&&_0x198d8a)&&_0x1e66a4--,_0x235f52&&_0x46f8b['push'](_0x198d8a));

}if(_0x1e66a4+=_0x951a2,_0x5eec7e&&_0x951a2!==_0x1e66a4){
for(_0x1b66df=0x0;
_0x189528=_0x10b137[_0x1b66df++];
)_0x189528(_0x46f8b,_0x4cac36,_0x4b7e3a,_0x3e09a1);
if(_0x235f52){
if(0x0<_0x1e66a4)for(;
_0x951a2--;
)_0x46f8b[_0x951a2]||_0x4cac36[_0x951a2]||(_0x4cac36[_0x951a2]=_0x263fc0['call'](_0x19c351));
_0x4cac36=_0x924c74(_0x4cac36);

}_0xfbf1ce['apply'](_0x19c351,_0x4cac36);
_0x458cf0&&!_0x235f52&&0x0<_0x4cac36['length']&&0x1<_0x1e66a4+_0x10b137['length']&&_0x459ddb['uniqueSort'](_0x19c351);

}return _0x458cf0&&(_0x5f0783=_0x20c47a,_0xdac6b6=_0x1f00e2),_0x46f8b;

},_0x3d21b0=_0x5eec7e?_0x1fe869(_0x3d21b0):_0x3d21b0,_0x3d21b0=_0x4fe6f8(_0xe60b8a,_0x3d21b0);
_0x3d21b0['selector']=_0xe60b8a;

}return _0x3d21b0;

},_0x3c8d43=_0x459ddb['select']=function(_0x1cd707,_0x45da56,_0x4f3eb8,_0x277ac1){
var _0x162f62,_0x24ba92,_0x17218b,_0xdcc7e,_0x57837a,_0x5a68bf='function'==typeof _0x1cd707&&_0x1cd707,_0x39bfe8=!_0x277ac1&&_0x348e2b(_0x1cd707=_0x5a68bf['selector']||_0x1cd707);
if(_0x4f3eb8=_0x4f3eb8||[],0x1===_0x39bfe8['length']){
if(_0x24ba92=_0x39bfe8[0x0]=_0x39bfe8[0x0]['slice'](0x0),0x2<_0x24ba92['length']&&'ID'===(_0x17218b=_0x24ba92[0x0])['type']&&0x9===_0x45da56['nodeType']&&_0x5579d2&&_0x223aca['relative'][_0x24ba92[0x1]['type']]){
if(_0x45da56=(_0x223aca['find']['ID'](_0x17218b['matches'][0x0]['replace'](_0x1c9bba,_0x19a249),_0x45da56)||[])[0x0],!_0x45da56)return _0x4f3eb8;
_0x5a68bf&&(_0x45da56=_0x45da56['parentNode']);
_0x1cd707=_0x1cd707['slice'](_0x24ba92['shift']()['value']['length']);

}for(_0x162f62=_0x2a7df1['needsContext']['test'](_0x1cd707)?0x0:_0x24ba92['length'];
_0x162f62--&&!(_0x17218b=_0x24ba92[_0x162f62],_0x223aca['relative'][_0xdcc7e=_0x17218b['type']]);
)if((_0x57837a=_0x223aca['find'][_0xdcc7e])&&(_0x277ac1=_0x57837a(_0x17218b['matches'][0x0]['replace'](_0x1c9bba,_0x19a249),_0x496dbb['test'](_0x24ba92[0x0]['type'])&&_0x1add8c(_0x45da56['parentNode'])||_0x45da56))){
if(_0x24ba92['splice'](_0x162f62,0x1),_0x1cd707=_0x277ac1['length']&&_0xf1d3bb(_0x24ba92),!_0x1cd707)return _0xfbf1ce['apply'](_0x4f3eb8,_0x277ac1),_0x4f3eb8;
break;

}
}return(_0x5a68bf||_0x2abf41(_0x1cd707,_0x39bfe8))(_0x277ac1,_0x45da56,!_0x5579d2,_0x4f3eb8,!_0x45da56||_0x496dbb['test'](_0x1cd707)&&_0x1add8c(_0x45da56['parentNode'])||_0x45da56),_0x4f3eb8;

},_0x2bb201['sortStable']=_0xc30289['split']('')['sort'](_0x5350c8)['join']('')===_0xc30289,_0x2bb201['detectDuplicates']=!!_0x62c965,_0x47a318(),_0x2bb201['sortDetached']=_0xd535c1(function(_0x382675){
return 0x1&_0x382675['compareDocumentPosition'](_0x514630['createElement']('fieldset'));

}),_0xd535c1(function(_0x494e06){
return _0x494e06['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x494e06['firstChild']['getAttribute']('href');

})||_0x152a4b('type|href|height|width',function(_0xbb2147,_0x3b5eaa,_0x2a9ede){
if(!_0x2a9ede)return _0xbb2147['getAttribute'](_0x3b5eaa,'type'===_0x3b5eaa['toLowerCase']()?0x1:0x2);

}),_0x2bb201['attributes']&&_0xd535c1(function(_0x945e52){
return _0x945e52['innerHTML']='<input/>',_0x945e52['firstChild']['setAttribute']('value',''),''===_0x945e52['firstChild']['getAttribute']('value');

})||_0x152a4b('value',function(_0xcb989,_0x4f952c,_0x5f50bf){
if(!_0x5f50bf&&'input'===_0xcb989['nodeName']['toLowerCase']())return _0xcb989['defaultValue'];

}),_0xd535c1(function(_0x475aa9){
return null==_0x475aa9['getAttribute']('disabled');

})||_0x152a4b('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x2280e0,_0xf2aebd,_0x1a8983){
var _0x1f7690;
if(!_0x1a8983)return!0x0===_0x2280e0[_0xf2aebd]?_0xf2aebd['toLowerCase']():(_0x1f7690=_0x2280e0['getAttributeNode'](_0xf2aebd))&&_0x1f7690['specified']?_0x1f7690['value']:null;

}),_0x459ddb);
_0x32895c['find']=_0x131999;
_0x32895c['expr']=_0x131999['selectors'];
_0x32895c['expr'][':']=_0x32895c['expr']['pseudos'];
_0x32895c['uniqueSort']=_0x32895c['unique']=_0x131999['uniqueSort'];
_0x32895c['text']=_0x131999['getText'];
_0x32895c['isXMLDoc']=_0x131999['isXML'];
_0x32895c['contains']=_0x131999['contains'];
_0x32895c['escapeSelector']=_0x131999['escape'];
var _0x1ccbd0=function(_0x50617c,_0x113e85,_0x14ea5a){
for(var _0x1a91c0=[],_0x553324=void 0x0!==_0x14ea5a;
(_0x50617c=_0x50617c[_0x113e85])&&0x9!==_0x50617c['nodeType'];
)if(0x1===_0x50617c['nodeType']){
if(_0x553324&&_0x32895c(_0x50617c)['is'](_0x14ea5a))break;
_0x1a91c0['push'](_0x50617c);

}return _0x1a91c0;

},_0x333093=function(_0x1b5963,_0x4efebd){
for(var _0x5780fe=[];
_0x1b5963;
_0x1b5963=_0x1b5963['nextSibling'])0x1===_0x1b5963['nodeType']&&_0x1b5963!==_0x4efebd&&_0x5780fe['push'](_0x1b5963);
return _0x5780fe;

},_0x4af60b=_0x32895c['expr']['match']['needsContext'],_0x556a15=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x3d8eb2=/^.[^:#\[\.,]*$/;
_0x32895c['filter']=function(_0x16362d,_0x2a5b35,_0x37d01e){
var _0x305b5f=_0x2a5b35[0x0];
return _0x37d01e&&(_0x16362d=':not('+_0x16362d+')'),0x1===_0x2a5b35['length']&&0x1===_0x305b5f['nodeType']?_0x32895c['find']['matchesSelector'](_0x305b5f,_0x16362d)?[_0x305b5f]:[]:_0x32895c['find']['matches'](_0x16362d,_0x32895c['grep'](_0x2a5b35,function(_0x45563d){
return 0x1===_0x45563d['nodeType'];

}));

};
_0x32895c['fn']['extend']({
'find':function(_0xbfb4e5){
var _0x22486d,_0x62d1c2,_0x323f35=this['length'],_0x222a3d=this;
if('string'!=typeof _0xbfb4e5)return this['pushStack'](_0x32895c(_0xbfb4e5)['filter'](function(){
for(_0x22486d=0x0;
_0x22486d<_0x323f35;
_0x22486d++)if(_0x32895c['contains'](_0x222a3d[_0x22486d],this))return!0x0;

}));
_0x62d1c2=this['pushStack']([]);
for(_0x22486d=0x0;
_0x22486d<_0x323f35;
_0x22486d++)_0x32895c['find'](_0xbfb4e5,_0x222a3d[_0x22486d],_0x62d1c2);
return 0x1<_0x323f35?_0x32895c['uniqueSort'](_0x62d1c2):_0x62d1c2;

},'filter':function(_0x26d347){
return this['pushStack'](_0x11b42d(this,_0x26d347||[],!0x1));

},'not':function(_0x4c5706){
return this['pushStack'](_0x11b42d(this,_0x4c5706||[],!0x0));

},'is':function(_0x52c35d){
return!!_0x11b42d(this,'string'==typeof _0x52c35d&&_0x4af60b['test'](_0x52c35d)?_0x32895c(_0x52c35d):_0x52c35d||[],!0x1)['length'];

}
});
var _0x3be367,_0x4fabd2=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x32895c['fn']['init']=function(_0x376e52,_0x137bd9,_0x487163){
var _0x58c143,_0x17a50a;
if(!_0x376e52)return this;
if(_0x487163=_0x487163||_0x3be367,'string'==typeof _0x376e52){
if(_0x58c143='<'===_0x376e52[0x0]&&'>'===_0x376e52[_0x376e52['length']-0x1]&&0x3<=_0x376e52['length']?[null,_0x376e52,null]:_0x4fabd2['exec'](_0x376e52),!_0x58c143||!_0x58c143[0x1]&&_0x137bd9)return!_0x137bd9||_0x137bd9['jquery']?(_0x137bd9||_0x487163)['find'](_0x376e52):this['constructor'](_0x137bd9)['find'](_0x376e52);
if(_0x58c143[0x1]){
if(_0x137bd9=_0x137bd9 instanceof _0x32895c?_0x137bd9[0x0]:_0x137bd9,_0x32895c['merge'](this,_0x32895c['parseHTML'](_0x58c143[0x1],_0x137bd9&&_0x137bd9['nodeType']?_0x137bd9['ownerDocument']||_0x137bd9:_0x3515da,!0x0)),_0x556a15['test'](_0x58c143[0x1])&&_0x32895c['isPlainObject'](_0x137bd9))for(_0x58c143 in _0x137bd9)_0x32895c['isFunction'](this[_0x58c143])?this[_0x58c143](_0x137bd9[_0x58c143]):this['attr'](_0x58c143,_0x137bd9[_0x58c143]);
return this;

}return _0x17a50a=_0x3515da['getElementById'](_0x58c143[0x2]),_0x17a50a&&(this[0x0]=_0x17a50a,this['length']=0x1),this;

}return _0x376e52['nodeType']?(this[0x0]=_0x376e52,this['length']=0x1,this):_0x32895c['isFunction'](_0x376e52)?void 0x0!==_0x487163['ready']?_0x487163['ready'](_0x376e52):_0x376e52(_0x32895c):_0x32895c['makeArray'](_0x376e52,this);

})['prototype']=_0x32895c['fn'];
_0x3be367=_0x32895c(_0x3515da);
var _0x4281e9=/^(?:parents|prev(?:Until|All))/,_0x2b6112={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x32895c['fn']['extend']({
'has':function(_0x1ff22c){
var _0x3979e3=_0x32895c(_0x1ff22c,this),_0x2426ea=_0x3979e3['length'];
return this['filter'](function(){
for(var _0x1d80b1=0x0;
_0x1d80b1<_0x2426ea;
_0x1d80b1++)if(_0x32895c['contains'](this,_0x3979e3[_0x1d80b1]))return!0x0;

});

},'closest':function(_0x5448cf,_0x43917a){
var _0x450b36,_0x4ea6a0=0x0,_0x52fad3=this['length'],_0x123be7=[],_0x48b023='string'!=typeof _0x5448cf&&_0x32895c(_0x5448cf);
if(!_0x4af60b['test'](_0x5448cf))for(;
_0x4ea6a0<_0x52fad3;
_0x4ea6a0++)for(_0x450b36=this[_0x4ea6a0];
_0x450b36&&_0x450b36!==_0x43917a;
_0x450b36=_0x450b36['parentNode'])if(0xb>_0x450b36['nodeType']&&(_0x48b023?-0x1<_0x48b023['index'](_0x450b36):0x1===_0x450b36['nodeType']&&_0x32895c['find']['matchesSelector'](_0x450b36,_0x5448cf))){
_0x123be7['push'](_0x450b36);
break;

}return this['pushStack'](0x1<_0x123be7['length']?_0x32895c['uniqueSort'](_0x123be7):_0x123be7);

},'index':function(_0x1b4cfe){
return _0x1b4cfe?'string'==typeof _0x1b4cfe?_0x371173['call'](_0x32895c(_0x1b4cfe),this[0x0]):_0x371173['call'](this,_0x1b4cfe['jquery']?_0x1b4cfe[0x0]:_0x1b4cfe):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x486632,_0x2a58b6){
return this['pushStack'](_0x32895c['uniqueSort'](_0x32895c['merge'](this['get'](),_0x32895c(_0x486632,_0x2a58b6))));

},'addBack':function(_0x3283f4){
return this['add'](null==_0x3283f4?this['prevObject']:this['prevObject']['filter'](_0x3283f4));

}
});
_0x32895c['each']({
'parent':function(_0x3e8a4a){
return(_0x3e8a4a=_0x3e8a4a['parentNode'])&&0xb!==_0x3e8a4a['nodeType']?_0x3e8a4a:null;

},'parents':function(_0x1170e3){
return _0x1ccbd0(_0x1170e3,'parentNode');

},'parentsUntil':function(_0x19c94a,_0x9c3f3a,_0x106fea){
return _0x1ccbd0(_0x19c94a,'parentNode',_0x106fea);

},'next':function(_0x1ec1b3){
return _0x16eed1(_0x1ec1b3,'nextSibling');

},'prev':function(_0x35004f){
return _0x16eed1(_0x35004f,'previousSibling');

},'nextAll':function(_0x2dac9f){
return _0x1ccbd0(_0x2dac9f,'nextSibling');

},'prevAll':function(_0x526603){
return _0x1ccbd0(_0x526603,'previousSibling');

},'nextUntil':function(_0x510465,_0x79ba6a,_0x1d51ea){
return _0x1ccbd0(_0x510465,'nextSibling',_0x1d51ea);

},'prevUntil':function(_0x543f3a,_0x4909ab,_0x4731ae){
return _0x1ccbd0(_0x543f3a,'previousSibling',_0x4731ae);

},'siblings':function(_0x3537d4){
return _0x333093((_0x3537d4['parentNode']||{

})['firstChild'],_0x3537d4);

},'children':function(_0x3e5dbc){
return _0x333093(_0x3e5dbc['firstChild']);

},'contents':function(_0x1fac4a){
return _0x2ecdb4(_0x1fac4a,'iframe')?_0x1fac4a['contentDocument']:(_0x2ecdb4(_0x1fac4a,'template')&&(_0x1fac4a=_0x1fac4a['content']||_0x1fac4a),_0x32895c['merge']([],_0x1fac4a['childNodes']));

}
},function(_0x2409d5,_0x5a9731){
_0x32895c['fn'][_0x2409d5]=function(_0x2cdd0e,_0x48baef){
var _0x4b1ba0=_0x32895c['map'](this,_0x5a9731,_0x2cdd0e);
return'Until'!==_0x2409d5['slice'](-0x5)&&(_0x48baef=_0x2cdd0e),_0x48baef&&'string'==typeof _0x48baef&&(_0x4b1ba0=_0x32895c['filter'](_0x48baef,_0x4b1ba0)),0x1<this['length']&&(_0x2b6112[_0x2409d5]||_0x32895c['uniqueSort'](_0x4b1ba0),_0x4281e9['test'](_0x2409d5)&&_0x4b1ba0['reverse']()),this['pushStack'](_0x4b1ba0);

};

});
var _0x423c12=/[^\x20\t\r\n\f]+/g;
_0x32895c['Callbacks']=function(_0x264894){
var _0x56e459;
if('string'==typeof _0x264894){
var _0x387555={

};
_0x56e459=(_0x32895c['each'](_0x264894['match'](_0x423c12)||[],function(_0x2d4b23,_0x256421){
_0x387555[_0x256421]=!0x0;

}),_0x387555);

}else _0x56e459=_0x32895c['extend']({

},_0x264894);
_0x264894=_0x56e459;
var _0x425cab,_0x5a9560,_0x56245f,_0x8b34d9,_0x591706=[],_0x570b0c=[],_0x5519e7=-0x1,_0x3e2db3=function(){
_0x8b34d9=_0x8b34d9||_0x264894['once'];
for(_0x56245f=_0x425cab=!0x0;
_0x570b0c['length'];
_0x5519e7=-0x1)for(_0x5a9560=_0x570b0c['shift']();
++_0x5519e7<_0x591706['length'];
)!0x1===_0x591706[_0x5519e7]['apply'](_0x5a9560[0x0],_0x5a9560[0x1])&&_0x264894['stopOnFalse']&&(_0x5519e7=_0x591706['length'],_0x5a9560=!0x1);
_0x264894['memory']||(_0x5a9560=!0x1);
_0x425cab=!0x1;
_0x8b34d9&&(_0x591706=_0x5a9560?[]:'');

},_0x46ff70={
'add':function(){
return _0x591706&&(_0x5a9560&&!_0x425cab&&(_0x5519e7=_0x591706['length']-0x1,_0x570b0c['push'](_0x5a9560)),function _0x534e2d(_0x1b05d5){
_0x32895c['each'](_0x1b05d5,function(_0x275b40,_0x1f2037){
_0x32895c['isFunction'](_0x1f2037)?_0x264894['unique']&&_0x46ff70['has'](_0x1f2037)||_0x591706['push'](_0x1f2037):_0x1f2037&&_0x1f2037['length']&&'string'!==_0x32895c['type'](_0x1f2037)&&_0x534e2d(_0x1f2037);

});

}(arguments),_0x5a9560&&!_0x425cab&&_0x3e2db3()),this;

},'remove':function(){
return _0x32895c['each'](arguments,function(_0x13ef49,_0x49dffd){
for(var _0x5cc2f8;
-0x1<(_0x5cc2f8=_0x32895c['inArray'](_0x49dffd,_0x591706,_0x5cc2f8));
)_0x591706['splice'](_0x5cc2f8,0x1),_0x5cc2f8<=_0x5519e7&&_0x5519e7--;

}),this;

},'has':function(_0x33185b){
return _0x33185b?-0x1<_0x32895c['inArray'](_0x33185b,_0x591706):0x0<_0x591706['length'];

},'empty':function(){
return _0x591706&&(_0x591706=[]),this;

},'disable':function(){
return _0x8b34d9=_0x570b0c=[],_0x591706=_0x5a9560='',this;

},'disabled':function(){
return!_0x591706;

},'lock':function(){
return _0x8b34d9=_0x570b0c=[],_0x5a9560||_0x425cab||(_0x591706=_0x5a9560=''),this;

},'locked':function(){
return!!_0x8b34d9;

},'fireWith':function(_0x2e9c09,_0x11fffe){
return _0x8b34d9||(_0x11fffe=_0x11fffe||[],_0x11fffe=[_0x2e9c09,_0x11fffe['slice']?_0x11fffe['slice']():_0x11fffe],_0x570b0c['push'](_0x11fffe),_0x425cab||_0x3e2db3()),this;

},'fire':function(){
return _0x46ff70['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x56245f;

}
};
return _0x46ff70;

};
_0x32895c['extend']({
'Deferred':function(_0x8ebaf2){
var _0x44b3ef=[['notify','progress',_0x32895c['Callbacks']('memory'),_0x32895c['Callbacks']('memory'),0x2],['resolve','done',_0x32895c['Callbacks']('once\x20memory'),_0x32895c['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x32895c['Callbacks']('once\x20memory'),_0x32895c['Callbacks']('once\x20memory'),0x1,'rejected']],_0x54b635='pending',_0x2f6fa5={
'state':function(){
return _0x54b635;

},'always':function(){
return _0xfae5ee['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x27b5a2){
return _0x2f6fa5['then'](null,_0x27b5a2);

},'pipe':function(){
var _0x3aaf7d=arguments;
return _0x32895c['Deferred'](function(_0x54dc14){
_0x32895c['each'](_0x44b3ef,function(_0x3a99ba,_0x30d07c){
var _0x265346=_0x32895c['isFunction'](_0x3aaf7d[_0x30d07c[0x4]])&&_0x3aaf7d[_0x30d07c[0x4]];
_0xfae5ee[_0x30d07c[0x1]](function(){
var _0x3ff5a5=_0x265346&&_0x265346['apply'](this,arguments);
_0x3ff5a5&&_0x32895c['isFunction'](_0x3ff5a5['promise'])?_0x3ff5a5['promise']()['progress'](_0x54dc14['notify'])['done'](_0x54dc14['resolve'])['fail'](_0x54dc14['reject']):_0x54dc14[_0x30d07c[0x0]+'With'](this,_0x265346?[_0x3ff5a5]:arguments);

});

});
_0x3aaf7d=null;

})['promise']();

},'then':function(_0x2821a1,_0x3e3a30,_0x253627){
function _0x8c8cf7(_0x1f28eb,_0x413aba,_0x49ecf3,_0x4c6995){
return function(){
var _0x51fbeb=this,_0x2dcee9=arguments,_0x445723=function(){
var _0xbb8658,_0x327345;
if(!(_0x1f28eb<_0x457262)){
if(_0xbb8658=_0x49ecf3['apply'](_0x51fbeb,_0x2dcee9),_0xbb8658===_0x413aba['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x327345=_0xbb8658&&('object'==typeof _0xbb8658||'function'==typeof _0xbb8658)&&_0xbb8658['then'];
_0x32895c['isFunction'](_0x327345)?_0x4c6995?_0x327345['call'](_0xbb8658,_0x8c8cf7(_0x457262,_0x413aba,_0x328f55,_0x4c6995),_0x8c8cf7(_0x457262,_0x413aba,_0x512746,_0x4c6995)):(_0x457262++,_0x327345['call'](_0xbb8658,_0x8c8cf7(_0x457262,_0x413aba,_0x328f55,_0x4c6995),_0x8c8cf7(_0x457262,_0x413aba,_0x512746,_0x4c6995),_0x8c8cf7(_0x457262,_0x413aba,_0x328f55,_0x413aba['notifyWith']))):(_0x49ecf3!==_0x328f55&&(_0x51fbeb=void 0x0,_0x2dcee9=[_0xbb8658]),(_0x4c6995||_0x413aba['resolveWith'])(_0x51fbeb,_0x2dcee9));

}
},_0xbcb132=_0x4c6995?_0x445723:function(){
try{
_0x445723();

}catch(_0x5daab7){
_0x32895c['Deferred']['exceptionHook']&&_0x32895c['Deferred']['exceptionHook'](_0x5daab7,_0xbcb132['stackTrace']),_0x1f28eb+0x1>=_0x457262&&(_0x49ecf3!==_0x512746&&(_0x51fbeb=void 0x0,_0x2dcee9=[_0x5daab7]),_0x413aba['rejectWith'](_0x51fbeb,_0x2dcee9));

}
};
_0x1f28eb?_0xbcb132():(_0x32895c['Deferred']['getStackHook']&&(_0xbcb132['stackTrace']=_0x32895c['Deferred']['getStackHook']()),_0x5e5e0e['setTimeout'](_0xbcb132));

};

}var _0x457262=0x0;
return _0x32895c['Deferred'](function(_0x428196){
_0x44b3ef[0x0][0x3]['add'](_0x8c8cf7(0x0,_0x428196,_0x32895c['isFunction'](_0x253627)?_0x253627:_0x328f55,_0x428196['notifyWith']));
_0x44b3ef[0x1][0x3]['add'](_0x8c8cf7(0x0,_0x428196,_0x32895c['isFunction'](_0x2821a1)?_0x2821a1:_0x328f55));
_0x44b3ef[0x2][0x3]['add'](_0x8c8cf7(0x0,_0x428196,_0x32895c['isFunction'](_0x3e3a30)?_0x3e3a30:_0x512746));

})['promise']();

},'promise':function(_0x325124){
return null!=_0x325124?_0x32895c['extend'](_0x325124,_0x2f6fa5):_0x2f6fa5;

}
},_0xfae5ee={

};
return _0x32895c['each'](_0x44b3ef,function(_0x5b8580,_0x56b545){
var _0xea01ea=_0x56b545[0x2],_0x180c6e=_0x56b545[0x5];
_0x2f6fa5[_0x56b545[0x1]]=_0xea01ea['add'];
_0x180c6e&&_0xea01ea['add'](function(){
_0x54b635=_0x180c6e;

},_0x44b3ef[0x3-_0x5b8580][0x2]['disable'],_0x44b3ef[0x0][0x2]['lock']);
_0xea01ea['add'](_0x56b545[0x3]['fire']);
_0xfae5ee[_0x56b545[0x0]]=function(){
return _0xfae5ee[_0x56b545[0x0]+'With'](this===_0xfae5ee?void 0x0:this,arguments),this;

};
_0xfae5ee[_0x56b545[0x0]+'With']=_0xea01ea['fireWith'];

}),_0x2f6fa5['promise'](_0xfae5ee),_0x8ebaf2&&_0x8ebaf2['call'](_0xfae5ee,_0xfae5ee),_0xfae5ee;

},'when':function(_0x18648d){
var _0x45c648=arguments['length'],_0x18ff82=_0x45c648,_0x2f152e=Array(_0x18ff82),_0x11e2c4=_0x1a28a5['call'](arguments),_0x519279=_0x32895c['Deferred'](),_0x3833fd=function(_0x498617){
return function(_0x15285a){
_0x2f152e[_0x498617]=this;
_0x11e2c4[_0x498617]=0x1<arguments['length']?_0x1a28a5['call'](arguments):_0x15285a;
--_0x45c648||_0x519279['resolveWith'](_0x2f152e,_0x11e2c4);

};

};
if(0x1>=_0x45c648&&(_0x406d60(_0x18648d,_0x519279['done'](_0x3833fd(_0x18ff82))['resolve'],_0x519279['reject'],!_0x45c648),'pending'===_0x519279['state']()||_0x32895c['isFunction'](_0x11e2c4[_0x18ff82]&&_0x11e2c4[_0x18ff82]['then'])))return _0x519279['then']();
for(;
_0x18ff82--;
)_0x406d60(_0x11e2c4[_0x18ff82],_0x3833fd(_0x18ff82),_0x519279['reject']);
return _0x519279['promise']();

}
});
var _0x341986=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x32895c['Deferred']['exceptionHook']=function(_0x539ae4,_0x195ad3){
_0x5e5e0e['console']&&_0x5e5e0e['console']['warn']&&_0x539ae4&&_0x341986['test'](_0x539ae4['name'])&&_0x5e5e0e['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x539ae4['message'],_0x539ae4['stack'],_0x195ad3);

};
_0x32895c['readyException']=function(_0x573d72){
_0x5e5e0e['setTimeout'](function(){
throw _0x573d72;

});

};
var _0x1e8bdd=_0x32895c['Deferred']();
_0x32895c['fn']['ready']=function(_0x13f166){
return _0x1e8bdd['then'](_0x13f166)['catch'](function(_0x114d38){
_0x32895c['readyException'](_0x114d38);

}),this;

};
_0x32895c['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x4c617f){
(!0x0===_0x4c617f?--_0x32895c['readyWait']:_0x32895c['isReady'])||(_0x32895c['isReady']=!0x0,!0x0!==_0x4c617f&&0x0<--_0x32895c['readyWait']||_0x1e8bdd['resolveWith'](_0x3515da,[_0x32895c]));

}
});
_0x32895c['ready']['then']=_0x1e8bdd['then'];
'complete'===_0x3515da['readyState']||'loading'!==_0x3515da['readyState']&&!_0x3515da['documentElement']['doScroll']?_0x5e5e0e['setTimeout'](_0x32895c['ready']):(_0x3515da['addEventListener']('DOMContentLoaded',_0x5d5d6f),_0x5e5e0e['addEventListener']('load',_0x5d5d6f));
var _0x570a27=function(_0x27f62f,_0x8f710a,_0x41b31d,_0x250a13,_0xc0dc3d,_0x388da7,_0x5c5c49){
var _0x201e84=0x0,_0xe9624a=_0x27f62f['length'],_0x395918=null==_0x41b31d;
if('object'===_0x32895c['type'](_0x41b31d))for(_0x201e84 in(_0xc0dc3d=!0x0,_0x41b31d))_0x570a27(_0x27f62f,_0x8f710a,_0x201e84,_0x41b31d[_0x201e84],!0x0,_0x388da7,_0x5c5c49);
else if(void 0x0!==_0x250a13&&(_0xc0dc3d=!0x0,_0x32895c['isFunction'](_0x250a13)||(_0x5c5c49=!0x0),_0x395918&&(_0x5c5c49?(_0x8f710a['call'](_0x27f62f,_0x250a13),_0x8f710a=null):(_0x395918=_0x8f710a,_0x8f710a=function(_0x10cc87,_0x1688af,_0x1a348b){
return _0x395918['call'](_0x32895c(_0x10cc87),_0x1a348b);

})),_0x8f710a))for(;
_0x201e84<_0xe9624a;
_0x201e84++)_0x8f710a(_0x27f62f[_0x201e84],_0x41b31d,_0x5c5c49?_0x250a13:_0x250a13['call'](_0x27f62f[_0x201e84],_0x201e84,_0x8f710a(_0x27f62f[_0x201e84],_0x41b31d)));
return _0xc0dc3d?_0x27f62f:_0x395918?_0x8f710a['call'](_0x27f62f):_0xe9624a?_0x8f710a(_0x27f62f[0x0],_0x41b31d):_0x388da7;

},_0x906a94=function(_0x251628){
return 0x1===_0x251628['nodeType']||0x9===_0x251628['nodeType']||!+_0x251628['nodeType'];

};
_0x29b430['uid']=0x1;
_0x29b430['prototype']={
'cache':function(_0x44bae6){
var _0x15c63b=_0x44bae6[this['expando']];
return _0x15c63b||(_0x15c63b={

},_0x906a94(_0x44bae6)&&(_0x44bae6['nodeType']?_0x44bae6[this['expando']]=_0x15c63b:Object['defineProperty'](_0x44bae6,this['expando'],{
'value':_0x15c63b,'configurable':!0x0
}))),_0x15c63b;

},'set':function(_0x357418,_0x4fbb41,_0x33080e){
var _0x5adeb7;
_0x357418=this['cache'](_0x357418);
if('string'==typeof _0x4fbb41)_0x357418[_0x32895c['camelCase'](_0x4fbb41)]=_0x33080e;
else for(_0x5adeb7 in _0x4fbb41)_0x357418[_0x32895c['camelCase'](_0x5adeb7)]=_0x4fbb41[_0x5adeb7];
return _0x357418;

},'get':function(_0x2c6bed,_0x1bee61){
return void 0x0===_0x1bee61?this['cache'](_0x2c6bed):_0x2c6bed[this['expando']]&&_0x2c6bed[this['expando']][_0x32895c['camelCase'](_0x1bee61)];

},'access':function(_0x155934,_0xf1492f,_0x491718){
return void 0x0===_0xf1492f||_0xf1492f&&'string'==typeof _0xf1492f&&void 0x0===_0x491718?this['get'](_0x155934,_0xf1492f):(this['set'](_0x155934,_0xf1492f,_0x491718),void 0x0!==_0x491718?_0x491718:_0xf1492f);

},'remove':function(_0x357322,_0xca889a){
var _0x22f1c0,_0x287cc0=_0x357322[this['expando']];
if(void 0x0!==_0x287cc0){
if(void 0x0!==_0xca889a){
Array['isArray'](_0xca889a)?_0xca889a=_0xca889a['map'](_0x32895c['camelCase']):(_0xca889a=_0x32895c['camelCase'](_0xca889a),_0xca889a=_0xca889a in _0x287cc0?[_0xca889a]:_0xca889a['match'](_0x423c12)||[]);
for(_0x22f1c0=_0xca889a['length'];
_0x22f1c0--;
)delete _0x287cc0[_0xca889a[_0x22f1c0]];

}(void 0x0===_0xca889a||_0x32895c['isEmptyObject'](_0x287cc0))&&(_0x357322['nodeType']?_0x357322[this['expando']]=void 0x0:delete _0x357322[this['expando']]);

}
},'hasData':function(_0x465d06){
_0x465d06=_0x465d06[this['expando']];
return void 0x0!==_0x465d06&&!_0x32895c['isEmptyObject'](_0x465d06);

}
};
var _0x162029=new _0x29b430(),_0x50676e=new _0x29b430(),_0x313910=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x342d92=/[A-Z]/g;
_0x32895c['extend']({
'hasData':function(_0x1f0591){
return _0x50676e['hasData'](_0x1f0591)||_0x162029['hasData'](_0x1f0591);

},'data':function(_0x167c14,_0x486238,_0x3ad24e){
return _0x50676e['access'](_0x167c14,_0x486238,_0x3ad24e);

},'removeData':function(_0x29de9b,_0xe9d6d2){
_0x50676e['remove'](_0x29de9b,_0xe9d6d2);

},'_data':function(_0x287f53,_0x2226cd,_0x2ccbef){
return _0x162029['access'](_0x287f53,_0x2226cd,_0x2ccbef);

},'_removeData':function(_0x1c793f,_0x3a2f6c){
_0x162029['remove'](_0x1c793f,_0x3a2f6c);

}
});
_0x32895c['fn']['extend']({
'data':function(_0x2d636b,_0x4350a5){
var _0x52d110,_0xcb9a63,_0x2dfe1b,_0x5cb536=this[0x0],_0x307ac3=_0x5cb536&&_0x5cb536['attributes'];
if(void 0x0===_0x2d636b){
if(this['length']&&(_0x2dfe1b=_0x50676e['get'](_0x5cb536),0x1===_0x5cb536['nodeType']&&!_0x162029['get'](_0x5cb536,'hasDataAttrs'))){
for(_0x52d110=_0x307ac3['length'];
_0x52d110--;
)_0x307ac3[_0x52d110]&&(_0xcb9a63=_0x307ac3[_0x52d110]['name'],0x0===_0xcb9a63['indexOf']('data-')&&(_0xcb9a63=_0x32895c['camelCase'](_0xcb9a63['slice'](0x5)),_0x3d97c9(_0x5cb536,_0xcb9a63,_0x2dfe1b[_0xcb9a63])));
_0x162029['set'](_0x5cb536,'hasDataAttrs',!0x0);

}return _0x2dfe1b;

}return'object'==typeof _0x2d636b?this['each'](function(){
_0x50676e['set'](this,_0x2d636b);

}):_0x570a27(this,function(_0x272219){
var _0x10ad8c;
if(_0x5cb536&&void 0x0===_0x272219){
if((_0x10ad8c=_0x50676e['get'](_0x5cb536,_0x2d636b),void 0x0!==_0x10ad8c)||(_0x10ad8c=_0x3d97c9(_0x5cb536,_0x2d636b),void 0x0!==_0x10ad8c))return _0x10ad8c;

}else this['each'](function(){
_0x50676e['set'](this,_0x2d636b,_0x272219);

});

},null,_0x4350a5,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x590638){
return this['each'](function(){
_0x50676e['remove'](this,_0x590638);

});

}
});
_0x32895c['extend']({
'queue':function(_0x4bbc97,_0xe552c9,_0x318cec){
var _0x4217f1;
if(_0x4bbc97)return _0xe552c9=(_0xe552c9||'fx')+'queue',_0x4217f1=_0x162029['get'](_0x4bbc97,_0xe552c9),_0x318cec&&(!_0x4217f1||Array['isArray'](_0x318cec)?_0x4217f1=_0x162029['access'](_0x4bbc97,_0xe552c9,_0x32895c['makeArray'](_0x318cec)):_0x4217f1['push'](_0x318cec)),_0x4217f1||[];

},'dequeue':function(_0x18d466,_0x516d3b){
_0x516d3b=_0x516d3b||'fx';
var _0x553e37=_0x32895c['queue'](_0x18d466,_0x516d3b),_0x690d7f=_0x553e37['length'],_0x3b6072=_0x553e37['shift'](),_0x440f88=_0x32895c['_queueHooks'](_0x18d466,_0x516d3b),_0x587539=function(){
_0x32895c['dequeue'](_0x18d466,_0x516d3b);

};
'inprogress'===_0x3b6072&&(_0x3b6072=_0x553e37['shift'](),_0x690d7f--);
_0x3b6072&&('fx'===_0x516d3b&&_0x553e37['unshift']('inprogress'),delete _0x440f88['stop'],_0x3b6072['call'](_0x18d466,_0x587539,_0x440f88));
!_0x690d7f&&_0x440f88&&_0x440f88['empty']['fire']();

},'_queueHooks':function(_0x49e5fc,_0x5c5793){
var _0x1ec1a2=_0x5c5793+'queueHooks';
return _0x162029['get'](_0x49e5fc,_0x1ec1a2)||_0x162029['access'](_0x49e5fc,_0x1ec1a2,{
'empty':_0x32895c['Callbacks']('once\x20memory')['add'](function(){
_0x162029['remove'](_0x49e5fc,[_0x5c5793+'queue',_0x1ec1a2]);

})
});

}
});
_0x32895c['fn']['extend']({
'queue':function(_0x1f3b90,_0x51d5fc){
var _0x18965d=0x2;
return'string'!=typeof _0x1f3b90&&(_0x51d5fc=_0x1f3b90,_0x1f3b90='fx',_0x18965d--),arguments['length']<_0x18965d?_0x32895c['queue'](this[0x0],_0x1f3b90):void 0x0===_0x51d5fc?this:this['each'](function(){
var _0x66003c=_0x32895c['queue'](this,_0x1f3b90,_0x51d5fc);
_0x32895c['_queueHooks'](this,_0x1f3b90);
'fx'===_0x1f3b90&&'inprogress'!==_0x66003c[0x0]&&_0x32895c['dequeue'](this,_0x1f3b90);

});

},'dequeue':function(_0x5b99bf){
return this['each'](function(){
_0x32895c['dequeue'](this,_0x5b99bf);

});

},'clearQueue':function(_0x569dcc){
return this['queue'](_0x569dcc||'fx',[]);

},'promise':function(_0x199460,_0x4d17b6){
var _0x126499,_0x30a49d=0x1,_0x7a219a=_0x32895c['Deferred'](),_0x2e2876=this,_0x309513=this['length'],_0x52b362=function(){
--_0x30a49d||_0x7a219a['resolveWith'](_0x2e2876,[_0x2e2876]);

};
'string'!=typeof _0x199460&&(_0x4d17b6=_0x199460,_0x199460=void 0x0);
for(_0x199460=_0x199460||'fx';
_0x309513--;
)(_0x126499=_0x162029['get'](_0x2e2876[_0x309513],_0x199460+'queueHooks'))&&_0x126499['empty']&&(_0x30a49d++,_0x126499['empty']['add'](_0x52b362));
return _0x52b362(),_0x7a219a['promise'](_0x4d17b6);

}
});
var _0x3d2b93=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x518ad3=RegExp('^(?:([+-])=|)('+_0x3d2b93+')([a-z%]*)$','i'),_0x3edd58=['Top','Right','Bottom','Left'],_0xa7b900=function(_0x3e2ae1,_0x2661af){
return _0x3e2ae1=_0x2661af||_0x3e2ae1,'none'===_0x3e2ae1['style']['display']||''===_0x3e2ae1['style']['display']&&_0x32895c['contains'](_0x3e2ae1['ownerDocument'],_0x3e2ae1)&&'none'===_0x32895c['css'](_0x3e2ae1,'display');

},_0x2c1dc2=function(_0x2a3034,_0x2bfb27,_0x50619f,_0x364a92){
var _0x1bba1f,_0x46aa98={

};
for(_0x1bba1f in _0x2bfb27)_0x46aa98[_0x1bba1f]=_0x2a3034['style'][_0x1bba1f],_0x2a3034['style'][_0x1bba1f]=_0x2bfb27[_0x1bba1f];
_0x50619f=_0x50619f['apply'](_0x2a3034,_0x364a92||[]);
for(_0x1bba1f in _0x2bfb27)_0x2a3034['style'][_0x1bba1f]=_0x46aa98[_0x1bba1f];
return _0x50619f;

},_0x1d89d9={

};
_0x32895c['fn']['extend']({
'show':function(){
return _0x5a3878(this,!0x0);

},'hide':function(){
return _0x5a3878(this);

},'toggle':function(_0x2edb54){
return'boolean'==typeof _0x2edb54?_0x2edb54?this['show']():this['hide']():this['each'](function(){
_0xa7b900(this)?_0x32895c(this)['show']():_0x32895c(this)['hide']();

});

}
});
var _0x343e01=/^(?:checkbox|radio)$/i,_0x5e9231=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x374ace=/^$|\/(?:java|ecma)script/i,_0x3d85a0={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x3d85a0['optgroup']=_0x3d85a0['option'];
_0x3d85a0['tbody']=_0x3d85a0['tfoot']=_0x3d85a0['colgroup']=_0x3d85a0['caption']=_0x3d85a0['thead'];
_0x3d85a0['th']=_0x3d85a0['td'];
var _0x1b0e15=/<|&#?\w+;
/,_0x31a09d=_0x3515da['createDocumentFragment']()['appendChild'](_0x3515da['createElement']('div')),_0x388f14=_0x3515da['createElement']('input');
_0x388f14['setAttribute']('type','radio');
_0x388f14['setAttribute']('checked','checked');
_0x388f14['setAttribute']('name','t');
_0x31a09d['appendChild'](_0x388f14);
_0x24dd19['checkClone']=_0x31a09d['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x31a09d['innerHTML']='<textarea>x</textarea>';
_0x24dd19['noCloneChecked']=!!_0x31a09d['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x319260=_0x3515da['documentElement'],_0x1daf9d=/^key/,_0x5a9df0=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x376a0b=/^([^.]*)(?:\.(.+)|)/;
_0x32895c['event']={
'global':{

},'add':function(_0x5841bf,_0x1b14cd,_0x53ad81,_0x1e60dd,_0x25c217){
var _0x30d103,_0x541fee,_0x40eddb,_0x3d321c,_0x1c1d93,_0x33b1bc,_0x1403d5,_0x504af0,_0x4974ad,_0x5a2011;
if(_0x1c1d93=_0x162029['get'](_0x5841bf)){
_0x53ad81['handler']&&(_0x30d103=_0x53ad81,_0x53ad81=_0x30d103['handler'],_0x25c217=_0x30d103['selector']);
_0x25c217&&_0x32895c['find']['matchesSelector'](_0x319260,_0x25c217);
_0x53ad81['guid']||(_0x53ad81['guid']=_0x32895c['guid']++);
(_0x3d321c=_0x1c1d93['events'])||(_0x3d321c=_0x1c1d93['events']={

});
(_0x541fee=_0x1c1d93['handle'])||(_0x541fee=_0x1c1d93['handle']=function(_0x532d09){
return'undefined'!=typeof _0x32895c&&_0x32895c['event']['triggered']!==_0x532d09['type']?_0x32895c['event']['dispatch']['apply'](_0x5841bf,arguments):void 0x0;

});
_0x1b14cd=(_0x1b14cd||'')['match'](_0x423c12)||[''];
for(_0x1c1d93=_0x1b14cd['length'];
_0x1c1d93--;
)_0x40eddb=_0x376a0b['exec'](_0x1b14cd[_0x1c1d93])||[],_0x4974ad=_0x5a2011=_0x40eddb[0x1],_0x40eddb=(_0x40eddb[0x2]||'')['split']('.')['sort'](),_0x4974ad&&(_0x1403d5=_0x32895c['event']['special'][_0x4974ad]||{

},_0x4974ad=(_0x25c217?_0x1403d5['delegateType']:_0x1403d5['bindType'])||_0x4974ad,_0x1403d5=_0x32895c['event']['special'][_0x4974ad]||{

},_0x33b1bc=_0x32895c['extend']({
'type':_0x4974ad,'origType':_0x5a2011,'data':_0x1e60dd,'handler':_0x53ad81,'guid':_0x53ad81['guid'],'selector':_0x25c217,'needsContext':_0x25c217&&_0x32895c['expr']['match']['needsContext']['test'](_0x25c217),'namespace':_0x40eddb['join']('.')
},_0x30d103),(_0x504af0=_0x3d321c[_0x4974ad])||(_0x504af0=_0x3d321c[_0x4974ad]=[],_0x504af0['delegateCount']=0x0,_0x1403d5['setup']&&!0x1!==_0x1403d5['setup']['call'](_0x5841bf,_0x1e60dd,_0x40eddb,_0x541fee)||_0x5841bf['addEventListener']&&_0x5841bf['addEventListener'](_0x4974ad,_0x541fee)),_0x1403d5['add']&&(_0x1403d5['add']['call'](_0x5841bf,_0x33b1bc),_0x33b1bc['handler']['guid']||(_0x33b1bc['handler']['guid']=_0x53ad81['guid'])),_0x25c217?_0x504af0['splice'](_0x504af0['delegateCount']++,0x0,_0x33b1bc):_0x504af0['push'](_0x33b1bc),_0x32895c['event']['global'][_0x4974ad]=!0x0);

}
},'remove':function(_0x2845fb,_0x5a9669,_0x1194a2,_0x1b11f5,_0x3c9446){
var _0x3f08e3,_0x5d5508,_0x5bff14,_0x27176f,_0x4ca2f7,_0x38c4b3,_0xd2e228,_0xbdbf29,_0x2bc1b4,_0x1986c0,_0x12369b,_0x1b5930=_0x162029['hasData'](_0x2845fb)&&_0x162029['get'](_0x2845fb);
if(_0x1b5930&&(_0x27176f=_0x1b5930['events'])){
_0x5a9669=(_0x5a9669||'')['match'](_0x423c12)||[''];
for(_0x4ca2f7=_0x5a9669['length'];
_0x4ca2f7--;
)if(_0x5bff14=_0x376a0b['exec'](_0x5a9669[_0x4ca2f7])||[],_0x2bc1b4=_0x12369b=_0x5bff14[0x1],_0x1986c0=(_0x5bff14[0x2]||'')['split']('.')['sort'](),_0x2bc1b4){
_0xd2e228=_0x32895c['event']['special'][_0x2bc1b4]||{

};
_0x2bc1b4=(_0x1b11f5?_0xd2e228['delegateType']:_0xd2e228['bindType'])||_0x2bc1b4;
_0xbdbf29=_0x27176f[_0x2bc1b4]||[];
_0x5bff14=_0x5bff14[0x2]&&RegExp('(^|\x5c.)'+_0x1986c0['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x5d5508=_0x3f08e3=_0xbdbf29['length'];
_0x3f08e3--;
)_0x38c4b3=_0xbdbf29[_0x3f08e3],!_0x3c9446&&_0x12369b!==_0x38c4b3['origType']||_0x1194a2&&_0x1194a2['guid']!==_0x38c4b3['guid']||_0x5bff14&&!_0x5bff14['test'](_0x38c4b3['namespace'])||_0x1b11f5&&_0x1b11f5!==_0x38c4b3['selector']&&('**'!==_0x1b11f5||!_0x38c4b3['selector'])||(_0xbdbf29['splice'](_0x3f08e3,0x1),_0x38c4b3['selector']&&_0xbdbf29['delegateCount']--,_0xd2e228['remove']&&_0xd2e228['remove']['call'](_0x2845fb,_0x38c4b3));
_0x5d5508&&!_0xbdbf29['length']&&(_0xd2e228['teardown']&&!0x1!==_0xd2e228['teardown']['call'](_0x2845fb,_0x1986c0,_0x1b5930['handle'])||_0x32895c['removeEvent'](_0x2845fb,_0x2bc1b4,_0x1b5930['handle']),delete _0x27176f[_0x2bc1b4]);

}else for(_0x2bc1b4 in _0x27176f)_0x32895c['event']['remove'](_0x2845fb,_0x2bc1b4+_0x5a9669[_0x4ca2f7],_0x1194a2,_0x1b11f5,!0x0);
_0x32895c['isEmptyObject'](_0x27176f)&&_0x162029['remove'](_0x2845fb,'handle\x20events');

}
},'dispatch':function(_0x487fa9){
var _0x4ed221=_0x32895c['event']['fix'](_0x487fa9),_0x5b9f6b,_0x11f3c5,_0x560ebe,_0x1beac5,_0x71969a,_0xba9873,_0x11aedc=Array(arguments['length']);
_0x11f3c5=(_0x162029['get'](this,'events')||{

})[_0x4ed221['type']]||[];
var _0x391c2d=_0x32895c['event']['special'][_0x4ed221['type']]||{

};
_0x11aedc[0x0]=_0x4ed221;
for(_0x5b9f6b=0x1;
_0x5b9f6b<arguments['length'];
_0x5b9f6b++)_0x11aedc[_0x5b9f6b]=arguments[_0x5b9f6b];
if(_0x4ed221['delegateTarget']=this,!_0x391c2d['preDispatch']||!0x1!==_0x391c2d['preDispatch']['call'](this,_0x4ed221)){
_0xba9873=_0x32895c['event']['handlers']['call'](this,_0x4ed221,_0x11f3c5);
for(_0x5b9f6b=0x0;
(_0x1beac5=_0xba9873[_0x5b9f6b++])&&!_0x4ed221['isPropagationStopped']();
){
_0x4ed221['currentTarget']=_0x1beac5['elem'];
for(_0x11f3c5=0x0;
(_0x71969a=_0x1beac5['handlers'][_0x11f3c5++])&&!_0x4ed221['isImmediatePropagationStopped']();
)_0x4ed221['rnamespace']&&!_0x4ed221['rnamespace']['test'](_0x71969a['namespace'])||(_0x4ed221['handleObj']=_0x71969a,_0x4ed221['data']=_0x71969a['data'],_0x560ebe=((_0x32895c['event']['special'][_0x71969a['origType']]||{

})['handle']||_0x71969a['handler'])['apply'](_0x1beac5['elem'],_0x11aedc),void 0x0!==_0x560ebe&&!0x1===(_0x4ed221['result']=_0x560ebe)&&(_0x4ed221['preventDefault'](),_0x4ed221['stopPropagation']()));

}return _0x391c2d['postDispatch']&&_0x391c2d['postDispatch']['call'](this,_0x4ed221),_0x4ed221['result'];

}
},'handlers':function(_0x4f8a5f,_0xe0850c){
var _0x271870,_0x40f219,_0x353704,_0x2c7fdf,_0x50da7b,_0x211f9e=[],_0xd226b6=_0xe0850c['delegateCount'],_0x437544=_0x4f8a5f['target'];
if(_0xd226b6&&_0x437544['nodeType']&&!('click'===_0x4f8a5f['type']&&0x1<=_0x4f8a5f['button']))for(;
_0x437544!==this;
_0x437544=_0x437544['parentNode']||this)if(0x1===_0x437544['nodeType']&&('click'!==_0x4f8a5f['type']||!0x0!==_0x437544['disabled'])){
_0x2c7fdf=[];
_0x50da7b={

};
for(_0x271870=0x0;
_0x271870<_0xd226b6;
_0x271870++)_0x40f219=_0xe0850c[_0x271870],_0x353704=_0x40f219['selector']+'\x20',void 0x0===_0x50da7b[_0x353704]&&(_0x50da7b[_0x353704]=_0x40f219['needsContext']?-0x1<_0x32895c(_0x353704,this)['index'](_0x437544):_0x32895c['find'](_0x353704,this,null,[_0x437544])['length']),_0x50da7b[_0x353704]&&_0x2c7fdf['push'](_0x40f219);
_0x2c7fdf['length']&&_0x211f9e['push']({
'elem':_0x437544,'handlers':_0x2c7fdf
});

}return _0x437544=this,_0xd226b6<_0xe0850c['length']&&_0x211f9e['push']({
'elem':_0x437544,'handlers':_0xe0850c['slice'](_0xd226b6)
}),_0x211f9e;

},'addProp':function(_0xbbce36,_0x25ae75){
Object['defineProperty'](_0x32895c['Event']['prototype'],_0xbbce36,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x32895c['isFunction'](_0x25ae75)?function(){
if(this['originalEvent'])return _0x25ae75(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0xbbce36];

},'set':function(_0x3102b9){
Object['defineProperty'](this,_0xbbce36,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x3102b9
});

}
});

},'fix':function(_0x4b4c96){
return _0x4b4c96[_0x32895c['expando']]?_0x4b4c96:new _0x32895c['Event'](_0x4b4c96);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2e4bb5()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2e4bb5()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x2ecdb4(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x3b2026){
return _0x2ecdb4(_0x3b2026['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x32fd73){
void 0x0!==_0x32fd73['result']&&_0x32fd73['originalEvent']&&(_0x32fd73['originalEvent']['returnValue']=_0x32fd73['result']);

}
}
}
};
_0x32895c['removeEvent']=function(_0x452bd6,_0x1d9475,_0x57b7b2){
_0x452bd6['removeEventListener']&&_0x452bd6['removeEventListener'](_0x1d9475,_0x57b7b2);

};
_0x32895c['Event']=function(_0x8f33e,_0x53ecba){
return this instanceof _0x32895c['Event']?(_0x8f33e&&_0x8f33e['type']?(this['originalEvent']=_0x8f33e,this['type']=_0x8f33e['type'],this['isDefaultPrevented']=_0x8f33e['defaultPrevented']||void 0x0===_0x8f33e['defaultPrevented']&&!0x1===_0x8f33e['returnValue']?_0x76b539:_0x4eaa26,this['target']=_0x8f33e['target']&&0x3===_0x8f33e['target']['nodeType']?_0x8f33e['target']['parentNode']:_0x8f33e['target'],this['currentTarget']=_0x8f33e['currentTarget'],this['relatedTarget']=_0x8f33e['relatedTarget']):this['type']=_0x8f33e,_0x53ecba&&_0x32895c['extend'](this,_0x53ecba),this['timeStamp']=_0x8f33e&&_0x8f33e['timeStamp']||_0x32895c['now'](),void(this[_0x32895c['expando']]=!0x0)):new _0x32895c['Event'](_0x8f33e,_0x53ecba);

};
_0x32895c['Event']['prototype']={
'constructor':_0x32895c['Event'],'isDefaultPrevented':_0x4eaa26,'isPropagationStopped':_0x4eaa26,'isImmediatePropagationStopped':_0x4eaa26,'isSimulated':!0x1,'preventDefault':function(){
var _0xee4e53=this['originalEvent'];
this['isDefaultPrevented']=_0x76b539;
_0xee4e53&&!this['isSimulated']&&_0xee4e53['preventDefault']();

},'stopPropagation':function(){
var _0x4fe3b1=this['originalEvent'];
this['isPropagationStopped']=_0x76b539;
_0x4fe3b1&&!this['isSimulated']&&_0x4fe3b1['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x5a2fb3=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x76b539;
_0x5a2fb3&&!this['isSimulated']&&_0x5a2fb3['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x32895c['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charMode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0xd3f350){
var _0x244759=_0xd3f350['button'];
return null==_0xd3f350['which']&&_0x1daf9d['test'](_0xd3f350['type'])?null!=_0xd3f350['charMode']?_0xd3f350['charMode']:_0xd3f350['keyCode']:!_0xd3f350['which']&&void 0x0!==_0x244759&&_0x5a9df0['test'](_0xd3f350['type'])?0x1&_0x244759?0x1:0x2&_0x244759?0x3:0x4&_0x244759?0x2:0x0:_0xd3f350['which'];

}
},_0x32895c['event']['addProp']);
_0x32895c['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3d156a,_0x15f4f9){
_0x32895c['event']['special'][_0x3d156a]={
'delegateType':_0x15f4f9,'bindType':_0x15f4f9,'handle':function(_0x3104b3){
var _0x743df5,_0x16a89=_0x3104b3['relatedTarget'],_0x30ad4b=_0x3104b3['handleObj'];
return _0x16a89&&(_0x16a89===this||_0x32895c['contains'](this,_0x16a89))||(_0x3104b3['type']=_0x30ad4b['origType'],_0x743df5=_0x30ad4b['handler']['apply'](this,arguments),_0x3104b3['type']=_0x15f4f9),_0x743df5;

}
};

});
_0x32895c['fn']['extend']({
'on':function(_0x326707,_0x283aae,_0x51942e,_0x39a5bb){
return _0x31db1b(this,_0x326707,_0x283aae,_0x51942e,_0x39a5bb);

},'one':function(_0x1c6362,_0x5011b0,_0x184945,_0x23090c){
return _0x31db1b(this,_0x1c6362,_0x5011b0,_0x184945,_0x23090c,0x1);

},'off':function(_0xdd9d60,_0x1ffe96,_0x1f1819){
var _0x4f1794,_0x522bab;
if(_0xdd9d60&&_0xdd9d60['preventDefault']&&_0xdd9d60['handleObj'])return _0x4f1794=_0xdd9d60['handleObj'],_0x32895c(_0xdd9d60['delegateTarget'])['off'](_0x4f1794['namespace']?_0x4f1794['origType']+'.'+_0x4f1794['namespace']:_0x4f1794['origType'],_0x4f1794['selector'],_0x4f1794['handler']),this;
if('object'==typeof _0xdd9d60){
for(_0x522bab in _0xdd9d60)this['off'](_0x522bab,_0x1ffe96,_0xdd9d60[_0x522bab]);
return this;

}return!0x1!==_0x1ffe96&&'function'!=typeof _0x1ffe96||(_0x1f1819=_0x1ffe96,_0x1ffe96=void 0x0),!0x1===_0x1f1819&&(_0x1f1819=_0x4eaa26),this['each'](function(){
_0x32895c['event']['remove'](this,_0xdd9d60,_0x1f1819,_0x1ffe96);

});

}
});
var _0xb116ae=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0xc1c77f=/<script|<style|<link/i,_0x4ba595=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x1b2c94=/^true\/(.*)/,_0x39781b=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x32895c['extend']({
'htmlPrefilter':function(_0x30c090){
return _0x30c090['replace'](_0xb116ae,'<$1></$2>');

},'clone':function(_0x20d3ab,_0x2f3375,_0xedcfa2){
var _0x21d606,_0x292463,_0x4465fc,_0x5bd171,_0x553d8a=_0x20d3ab['cloneNode'](!0x0),_0x1bf0bc=_0x32895c['contains'](_0x20d3ab['ownerDocument'],_0x20d3ab);
if(!_0x24dd19['noCloneChecked']&&!(0x1!==_0x20d3ab['nodeType']&&0xb!==_0x20d3ab['nodeType']||_0x32895c['isXMLDoc'](_0x20d3ab))){
_0x5bd171=_0x30fec2(_0x553d8a);
_0x4465fc=_0x30fec2(_0x20d3ab);
_0x21d606=0x0;
for(_0x292463=_0x4465fc['length'];
_0x21d606<_0x292463;
_0x21d606++){
var _0x854931=_0x4465fc[_0x21d606],_0x1032fc=_0x5bd171[_0x21d606],_0x136b10=_0x1032fc['nodeName']['toLowerCase']();
'input'===_0x136b10&&_0x343e01['test'](_0x854931['type'])?_0x1032fc['checked']=_0x854931['checked']:'input'!==_0x136b10&&'textarea'!==_0x136b10||(_0x1032fc['defaultValue']=_0x854931['defaultValue']);

}
}if(_0x2f3375)if(_0xedcfa2){
_0x4465fc=_0x4465fc||_0x30fec2(_0x20d3ab);
_0x5bd171=_0x5bd171||_0x30fec2(_0x553d8a);
_0x21d606=0x0;
for(_0x292463=_0x4465fc['length'];
_0x21d606<_0x292463;
_0x21d606++)_0xe44d18(_0x4465fc[_0x21d606],_0x5bd171[_0x21d606]);

}else _0xe44d18(_0x20d3ab,_0x553d8a);
return _0x5bd171=_0x30fec2(_0x553d8a,'script'),0x0<_0x5bd171['length']&&_0x3a526c(_0x5bd171,!_0x1bf0bc&&_0x30fec2(_0x20d3ab,'script')),_0x553d8a;

},'cleanData':function(_0x82034c){
for(var _0x3c139b,_0x1cc64b,_0x5085f6,_0x1206e3=_0x32895c['event']['special'],_0xa4c72a=0x0;
void 0x0!==(_0x1cc64b=_0x82034c[_0xa4c72a]);
_0xa4c72a++)if(_0x906a94(_0x1cc64b)){
if(_0x3c139b=_0x1cc64b[_0x162029['expando']]){
if(_0x3c139b['events'])for(_0x5085f6 in _0x3c139b['events'])_0x1206e3[_0x5085f6]?_0x32895c['event']['remove'](_0x1cc64b,_0x5085f6):_0x32895c['removeEvent'](_0x1cc64b,_0x5085f6,_0x3c139b['handle']);
_0x1cc64b[_0x162029['expando']]=void 0x0;

}_0x1cc64b[_0x50676e['expando']]&&(_0x1cc64b[_0x50676e['expando']]=void 0x0);

}
}
});
_0x32895c['fn']['extend']({
'detach':function(_0x51794b){
return _0x5804e8(this,_0x51794b,!0x0);

},'remove':function(_0x348678){
return _0x5804e8(this,_0x348678);

},'text':function(_0x175862){
return _0x570a27(this,function(_0x716df0){
return void 0x0===_0x716df0?_0x32895c['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x716df0);

});

},null,_0x175862,arguments['length']);

},'append':function(){
return _0x417ee9(this,arguments,function(_0x45ff1d){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5c8540(this,_0x45ff1d)['appendChild'](_0x45ff1d);

});

},'prepend':function(){
return _0x417ee9(this,arguments,function(_0x571aaa){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x476eed=_0x5c8540(this,_0x571aaa);
_0x476eed['insertBefore'](_0x571aaa,_0x476eed['firstChild']);

}
});

},'before':function(){
return _0x417ee9(this,arguments,function(_0x597d57){
this['parentNode']&&this['parentNode']['insertBefore'](_0x597d57,this);

});

},'after':function(){
return _0x417ee9(this,arguments,function(_0x98364c){
this['parentNode']&&this['parentNode']['insertBefore'](_0x98364c,this['nextSibling']);

});

},'empty':function(){
for(var _0x6b55ba,_0x628e74=0x0;
null!=(_0x6b55ba=this[_0x628e74]);
_0x628e74++)0x1===_0x6b55ba['nodeType']&&(_0x32895c['cleanData'](_0x30fec2(_0x6b55ba,!0x1)),_0x6b55ba['textContent']='');
return this;

},'clone':function(_0x49ae8b,_0x45fbc8){
return _0x49ae8b=null!=_0x49ae8b&&_0x49ae8b,_0x45fbc8=null==_0x45fbc8?_0x49ae8b:_0x45fbc8,this['map'](function(){
return _0x32895c['clone'](this,_0x49ae8b,_0x45fbc8);

});

},'html':function(_0x354056){
return _0x570a27(this,function(_0x58b8bb){
var _0x1d3ac7=this[0x0]||{

},_0xfe8254=0x0,_0x2ef314=this['length'];
if(void 0x0===_0x58b8bb&&0x1===_0x1d3ac7['nodeType'])return _0x1d3ac7['innerHTML'];
if('string'==typeof _0x58b8bb&&!_0xc1c77f['test'](_0x58b8bb)&&!_0x3d85a0[(_0x5e9231['exec'](_0x58b8bb)||['',''])[0x1]['toLowerCase']()]){
_0x58b8bb=_0x32895c['htmlPrefilter'](_0x58b8bb);
try{
for(;
_0xfe8254<_0x2ef314;
_0xfe8254++)_0x1d3ac7=this[_0xfe8254]||{

},0x1===_0x1d3ac7['nodeType']&&(_0x32895c['cleanData'](_0x30fec2(_0x1d3ac7,!0x1)),_0x1d3ac7['innerHTML']=_0x58b8bb);
_0x1d3ac7=0x0;

}catch(_0x1afe6f){

}
}_0x1d3ac7&&this['empty']()['append'](_0x58b8bb);

},null,_0x354056,arguments['length']);

},'replaceWith':function(){
var _0x52364d=[];
return _0x417ee9(this,arguments,function(_0xf218ec){
var _0x4aed3d=this['parentNode'];
0x0>_0x32895c['inArray'](this,_0x52364d)&&(_0x32895c['cleanData'](_0x30fec2(this)),_0x4aed3d&&_0x4aed3d['replaceChild'](_0xf218ec,this));

},_0x52364d);

}
});
_0x32895c['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0xfc2327,_0x10f570){
_0x32895c['fn'][_0xfc2327]=function(_0x4b0698){
for(var _0x4889a8=[],_0x2706c6=_0x32895c(_0x4b0698),_0xed87db=_0x2706c6['length']-0x1,_0x3c1317=0x0;
_0x3c1317<=_0xed87db;
_0x3c1317++)_0x4b0698=_0x3c1317===_0xed87db?this:this['clone'](!0x0),_0x32895c(_0x2706c6[_0x3c1317])[_0x10f570](_0x4b0698),_0x1fd94f['apply'](_0x4889a8,_0x4b0698['get']());
return this['pushStack'](_0x4889a8);

};

});
var _0x1b19d1=/^margin/,_0x274af5=RegExp('^('+_0x3d2b93+')(?!px)[a-z%]+$','i'),_0x2fe595=function(_0x52bbc3){
var _0x37da9a=_0x52bbc3['ownerDocument']['defaultView'];
return _0x37da9a&&_0x37da9a['opener']||(_0x37da9a=_0x5e5e0e),_0x37da9a['getComputedStyle'](_0x52bbc3);

},_0x3f3a93=function(){
if(_0x32a8fc){
_0x32a8fc['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x32a8fc['innerHTML']='';
_0x319260['appendChild'](_0x53700d);
var _0x28052b=_0x5e5e0e['getComputedStyle'](_0x32a8fc);
_0x329bcc='1%'!==_0x28052b['top'];
_0x3145fd='2px'===_0x28052b['marginLeft'];
_0x47fe25='4px'===_0x28052b['width'];
_0x32a8fc['style']['marginRight']='50%';
_0xa97241='4px'===_0x28052b['marginRight'];
_0x319260['removeChild'](_0x53700d);
_0x32a8fc=null;

}
},_0x329bcc,_0x47fe25,_0xa97241,_0x3145fd,_0x53700d=_0x3515da['createElement']('div'),_0x32a8fc=_0x3515da['createElement']('div');
_0x32a8fc['style']&&(_0x32a8fc['style']['backgroundClip']='content-box',_0x32a8fc['cloneNode'](!0x0)['style']['backgroundClip']='',_0x24dd19['clearCloneStyle']='content-box'===_0x32a8fc['style']['backgroundClip'],_0x53700d['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x53700d['appendChild'](_0x32a8fc),_0x32895c['extend'](_0x24dd19,{
'pixelPosition':function(){
return _0x3f3a93(),_0x329bcc;

},'boxSizingReliable':function(){
return _0x3f3a93(),_0x47fe25;

},'pixelMarginRight':function(){
return _0x3f3a93(),_0xa97241;

},'reliableMarginLeft':function(){
return _0x3f3a93(),_0x3145fd;

}
}));
!0x0;
var _0x53184c=/^(none|table(?!-c[ea]).+)/,_0x6b1a4c=/^--/,_0x2f30f4={
'position':'absolute','visibility':'hidden','display':'block'
},_0x5dd3be={
'letterSpacing':'0','fontWeight':'400'
},_0x370871=['Webkit','Moz','ms'],_0x2370ad=_0x3515da['createElement']('div')['style'];
_0x32895c['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x29e948,_0x2807b3){
if(_0x2807b3){
var _0xf3dd94=_0x36e84a(_0x29e948,'opacity');
return''===_0xf3dd94?'1':_0xf3dd94;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x591dcc,_0x528e23,_0x38c048,_0x31205f){
if(_0x591dcc&&0x3!==_0x591dcc['nodeType']&&0x8!==_0x591dcc['nodeType']&&_0x591dcc['style']){
var _0x476a2f,_0x4482c6,_0x419cb3,_0xd463c2=_0x32895c['camelCase'](_0x528e23),_0x55ff0d=_0x6b1a4c['test'](_0x528e23),_0x1637b7=_0x591dcc['style'];
return _0x55ff0d||(_0x528e23=_0x556320(_0xd463c2)),_0x419cb3=_0x32895c['cssHooks'][_0x528e23]||_0x32895c['cssHooks'][_0xd463c2],void 0x0===_0x38c048?_0x419cb3&&'get'in _0x419cb3&&void 0x0!==(_0x476a2f=_0x419cb3['get'](_0x591dcc,!0x1,_0x31205f))?_0x476a2f:_0x1637b7[_0x528e23]:(_0x4482c6=typeof _0x38c048,'string'===_0x4482c6&&(_0x476a2f=_0x518ad3['exec'](_0x38c048))&&_0x476a2f[0x1]&&(_0x38c048=_0x2e4541(_0x591dcc,_0x528e23,_0x476a2f),_0x4482c6='number'),null!=_0x38c048&&_0x38c048===_0x38c048&&('number'===_0x4482c6&&(_0x38c048+=_0x476a2f&&_0x476a2f[0x3]||(_0x32895c['cssNumber'][_0xd463c2]?'':'px')),_0x24dd19['clearCloneStyle']||''!==_0x38c048||0x0!==_0x528e23['indexOf']('background')||(_0x1637b7[_0x528e23]='inherit'),_0x419cb3&&'set'in _0x419cb3&&void 0x0===(_0x38c048=_0x419cb3['set'](_0x591dcc,_0x38c048,_0x31205f))||(_0x55ff0d?_0x1637b7['setProperty'](_0x528e23,_0x38c048):_0x1637b7[_0x528e23]=_0x38c048)),void 0x0);

}
},'css':function(_0xee0395,_0x46686d,_0x190a5f,_0x8f8c6c){
var _0x40ee25,_0x4c8134,_0x42eba7,_0x2be8b4=_0x32895c['camelCase'](_0x46686d);
return _0x6b1a4c['test'](_0x46686d)||(_0x46686d=_0x556320(_0x2be8b4)),_0x42eba7=_0x32895c['cssHooks'][_0x46686d]||_0x32895c['cssHooks'][_0x2be8b4],_0x42eba7&&'get'in _0x42eba7&&(_0x40ee25=_0x42eba7['get'](_0xee0395,!0x0,_0x190a5f)),void 0x0===_0x40ee25&&(_0x40ee25=_0x36e84a(_0xee0395,_0x46686d,_0x8f8c6c)),'normal'===_0x40ee25&&_0x46686d in _0x5dd3be&&(_0x40ee25=_0x5dd3be[_0x46686d]),''===_0x190a5f||_0x190a5f?(_0x4c8134=parseFloat(_0x40ee25),!0x0===_0x190a5f||isFinite(_0x4c8134)?_0x4c8134||0x0:_0x40ee25):_0x40ee25;

}
});
_0x32895c['each'](['height','width'],function(_0x449cbb,_0x173f6c){
_0x32895c['cssHooks'][_0x173f6c]={
'get':function(_0x10b3bb,_0x1db4c9,_0x219e2c){
if(_0x1db4c9)return!_0x53184c['test'](_0x32895c['css'](_0x10b3bb,'display'))||_0x10b3bb['getClientRects']()['length']&&_0x10b3bb['getBoundingClientRect']()['width']?_0x467c59(_0x10b3bb,_0x173f6c,_0x219e2c):_0x2c1dc2(_0x10b3bb,_0x2f30f4,function(){
return _0x467c59(_0x10b3bb,_0x173f6c,_0x219e2c);

});

},'set':function(_0x28e97a,_0x2ac37c,_0x4024b2){
var _0x1e85b3,_0x52b9c6=_0x4024b2&&_0x2fe595(_0x28e97a);
_0x4024b2=_0x4024b2&&_0x47ea27(_0x28e97a,_0x173f6c,_0x4024b2,'border-box'===_0x32895c['css'](_0x28e97a,'boxSizing',!0x1,_0x52b9c6),_0x52b9c6);
return _0x4024b2&&(_0x1e85b3=_0x518ad3['exec'](_0x2ac37c))&&'px'!==(_0x1e85b3[0x3]||'px')&&(_0x28e97a['style'][_0x173f6c]=_0x2ac37c,_0x2ac37c=_0x32895c['css'](_0x28e97a,_0x173f6c)),_0x2c7a74(_0x28e97a,_0x2ac37c,_0x4024b2);

}
};

});
_0x32895c['cssHooks']['marginLeft']=_0x1473ad(_0x24dd19['reliableMarginLeft'],function(_0x190bb1,_0x268086){
if(_0x268086)return(parseFloat(_0x36e84a(_0x190bb1,'marginLeft'))||_0x190bb1['getBoundingClientRect']()['left']-_0x2c1dc2(_0x190bb1,{
'marginLeft':0x0
},function(){
return _0x190bb1['getBoundingClientRect']()['left'];

}))+'px';

});
_0x32895c['each']({
'margin':'','padding':'','border':'Width'
},function(_0x51c6db,_0x37f6b1){
_0x32895c['cssHooks'][_0x51c6db+_0x37f6b1]={
'expand':function(_0x10e225){
var _0x485a7c=0x0,_0x2401fe={

};
for(_0x10e225='string'==typeof _0x10e225?_0x10e225['split']('\x20'):[_0x10e225];
0x4>_0x485a7c;
_0x485a7c++)_0x2401fe[_0x51c6db+_0x3edd58[_0x485a7c]+_0x37f6b1]=_0x10e225[_0x485a7c]||_0x10e225[_0x485a7c-0x2]||_0x10e225[0x0];
return _0x2401fe;

}
};
_0x1b19d1['test'](_0x51c6db)||(_0x32895c['cssHooks'][_0x51c6db+_0x37f6b1]['set']=_0x2c7a74);

});
_0x32895c['fn']['extend']({
'css':function(_0x5d0d49,_0x564ef4){
return _0x570a27(this,function(_0x36675f,_0x536dba,_0x1296fc){
var _0x3c54a8,_0x2c3bad={

},_0x2beae1=0x0;
if(Array['isArray'](_0x536dba)){
_0x1296fc=_0x2fe595(_0x36675f);
for(_0x3c54a8=_0x536dba['length'];
_0x2beae1<_0x3c54a8;
_0x2beae1++)_0x2c3bad[_0x536dba[_0x2beae1]]=_0x32895c['css'](_0x36675f,_0x536dba[_0x2beae1],!0x1,_0x1296fc);
return _0x2c3bad;

}return void 0x0!==_0x1296fc?_0x32895c['style'](_0x36675f,_0x536dba,_0x1296fc):_0x32895c['css'](_0x36675f,_0x536dba);

},_0x5d0d49,_0x564ef4,0x1<arguments['length']);

}
});
_0x32895c['Tween']=_0x6e16f3;
_0x6e16f3['prototype']={
'constructor':_0x6e16f3,'init':function(_0x35238a,_0x7cdbcb,_0x4ba030,_0x1ae872,_0x175fee,_0x5427a9){
this['elem']=_0x35238a;
this['prop']=_0x4ba030;
this['easing']=_0x175fee||_0x32895c['easing']['_default'];
this['options']=_0x7cdbcb;
this['start']=this['now']=this['cur']();
this['end']=_0x1ae872;
this['unit']=_0x5427a9||(_0x32895c['cssNumber'][_0x4ba030]?'':'px');

},'cur':function(){
var _0x5ecec9=_0x6e16f3['propHooks'][this['prop']];
return _0x5ecec9&&_0x5ecec9['get']?_0x5ecec9['get'](this):_0x6e16f3['propHooks']['_default']['get'](this);

},'run':function(_0xe93b92){
var _0x4cbff9,_0x4e2f63=_0x6e16f3['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x4cbff9=_0x32895c['easing'][this['easing']](_0xe93b92,this['options']['duration']*_0xe93b92,0x0,0x1,this['options']['duration']):this['pos']=_0x4cbff9=_0xe93b92,this['now']=(this['end']-this['start'])*_0x4cbff9+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x4e2f63&&_0x4e2f63['set']?_0x4e2f63['set'](this):_0x6e16f3['propHooks']['_default']['set'](this),this;

}
};
_0x6e16f3['prototype']['init']['prototype']=_0x6e16f3['prototype'];
_0x6e16f3['propHooks']={
'_default':{
'get':function(_0x26e9fb){
var _0xa1bd4c;
return 0x1!==_0x26e9fb['elem']['nodeType']||null!=_0x26e9fb['elem'][_0x26e9fb['prop']]&&null==_0x26e9fb['elem']['style'][_0x26e9fb['prop']]?_0x26e9fb['elem'][_0x26e9fb['prop']]:(_0xa1bd4c=_0x32895c['css'](_0x26e9fb['elem'],_0x26e9fb['prop'],''),_0xa1bd4c&&'auto'!==_0xa1bd4c?_0xa1bd4c:0x0);

},'set':function(_0x2db8a3){
_0x32895c['fx']['step'][_0x2db8a3['prop']]?_0x32895c['fx']['step'][_0x2db8a3['prop']](_0x2db8a3):0x1!==_0x2db8a3['elem']['nodeType']||null==_0x2db8a3['elem']['style'][_0x32895c['cssProps'][_0x2db8a3['prop']]]&&!_0x32895c['cssHooks'][_0x2db8a3['prop']]?_0x2db8a3['elem'][_0x2db8a3['prop']]=_0x2db8a3['now']:_0x32895c['style'](_0x2db8a3['elem'],_0x2db8a3['prop'],_0x2db8a3['now']+_0x2db8a3['unit']);

}
}
};
_0x6e16f3['propHooks']['scrollTop']=_0x6e16f3['propHooks']['scrollLeft']={
'set':function(_0x31b666){
_0x31b666['elem']['nodeType']&&_0x31b666['elem']['parentNode']&&(_0x31b666['elem'][_0x31b666['prop']]=_0x31b666['now']);

}
};
_0x32895c['easing']={
'linear':function(_0x34a7e4){
return _0x34a7e4;

},'swing':function(_0x484f84){
return 0.5-Math['cos'](_0x484f84*Math['PI'])/0x2;

},'_default':'swing'
};
_0x32895c['fx']=_0x6e16f3['prototype']['init'];
_0x32895c['fx']['step']={

};
var _0x133b90,_0x343a34,_0x45a7fb=/^(?:toggle|show|hide)$/,_0x132a2e=/queueHooks$/;
_0x32895c['Animation']=_0x32895c['extend'](_0x1ecddd,{
'tweeners':{
'*':[function(_0x115842,_0x56fd7d){
var _0x1a034c=this['createTween'](_0x115842,_0x56fd7d);
return _0x2e4541(_0x1a034c['elem'],_0x115842,_0x518ad3['exec'](_0x56fd7d),_0x1a034c),_0x1a034c;

}]
},'tweener':function(_0x5e59dd,_0xf434bb){
_0x32895c['isFunction'](_0x5e59dd)?(_0xf434bb=_0x5e59dd,_0x5e59dd=['*']):_0x5e59dd=_0x5e59dd['match'](_0x423c12);
for(var _0x19761c,_0x43a947=0x0,_0x2b8129=_0x5e59dd['length'];
_0x43a947<_0x2b8129;
_0x43a947++)_0x19761c=_0x5e59dd[_0x43a947],_0x1ecddd['tweeners'][_0x19761c]=_0x1ecddd['tweeners'][_0x19761c]||[],_0x1ecddd['tweeners'][_0x19761c]['unshift'](_0xf434bb);

},'prefilters':[function(_0x53f801,_0x521865,_0x3a8f7a){
var _0x11822a,_0x127cbb,_0x1ca671,_0x5f089a,_0x2d376b,_0x5160de,_0x2701b2,_0x8b5970,_0x368824='width'in _0x521865||'height'in _0x521865,_0x521e09=this,_0x5b6ed0={

},_0x1e4334=_0x53f801['style'],_0x2ad5d5=_0x53f801['nodeType']&&_0xa7b900(_0x53f801),_0x1e2adf=_0x162029['get'](_0x53f801,'fxshow');
_0x3a8f7a['queue']||(_0x5f089a=_0x32895c['_queueHooks'](_0x53f801,'fx'),null==_0x5f089a['unqueued']&&(_0x5f089a['unqueued']=0x0,_0x2d376b=_0x5f089a['empty']['fire'],_0x5f089a['empty']['fire']=function(){
_0x5f089a['unqueued']||_0x2d376b();

}),_0x5f089a['unqueued']++,_0x521e09['always'](function(){
_0x521e09['always'](function(){
_0x5f089a['unqueued']--;
_0x32895c['queue'](_0x53f801,'fx')['length']||_0x5f089a['empty']['fire']();

});

}));
for(_0x11822a in _0x521865)if(_0x127cbb=_0x521865[_0x11822a],_0x45a7fb['test'](_0x127cbb)){
if(delete _0x521865[_0x11822a],_0x1ca671=_0x1ca671||'toggle'===_0x127cbb,_0x127cbb===(_0x2ad5d5?'hide':'show')){
if('show'!==_0x127cbb||!_0x1e2adf||void 0x0===_0x1e2adf[_0x11822a])continue;
_0x2ad5d5=!0x0;

}_0x5b6ed0[_0x11822a]=_0x1e2adf&&_0x1e2adf[_0x11822a]||_0x32895c['style'](_0x53f801,_0x11822a);

}if(_0x5160de=!_0x32895c['isEmptyObject'](_0x521865),_0x5160de||!_0x32895c['isEmptyObject'](_0x5b6ed0))for(_0x11822a in(_0x368824&&0x1===_0x53f801['nodeType']&&(_0x3a8f7a['overflow']=[_0x1e4334['overflow'],_0x1e4334['overflowX'],_0x1e4334['overflowY']],_0x2701b2=_0x1e2adf&&_0x1e2adf['display'],null==_0x2701b2&&(_0x2701b2=_0x162029['get'](_0x53f801,'display')),_0x8b5970=_0x32895c['css'](_0x53f801,'display'),'none'===_0x8b5970&&(_0x2701b2?_0x8b5970=_0x2701b2:(_0x5a3878([_0x53f801],!0x0),_0x2701b2=_0x53f801['style']['display']||_0x2701b2,_0x8b5970=_0x32895c['css'](_0x53f801,'display'),_0x5a3878([_0x53f801]))),('inline'===_0x8b5970||'inline-block'===_0x8b5970&&null!=_0x2701b2)&&'none'===_0x32895c['css'](_0x53f801,'float')&&(_0x5160de||(_0x521e09['done'](function(){
_0x1e4334['display']=_0x2701b2;

}),null==_0x2701b2&&(_0x8b5970=_0x1e4334['display'],_0x2701b2='none'===_0x8b5970?'':_0x8b5970)),_0x1e4334['display']='inline-block')),_0x3a8f7a['overflow']&&(_0x1e4334['overflow']='hidden',_0x521e09['always'](function(){
_0x1e4334['overflow']=_0x3a8f7a['overflow'][0x0];
_0x1e4334['overflowX']=_0x3a8f7a['overflow'][0x1];
_0x1e4334['overflowY']=_0x3a8f7a['overflow'][0x2];

})),_0x5160de=!0x1,_0x5b6ed0))_0x5160de||(_0x1e2adf?'hidden'in _0x1e2adf&&(_0x2ad5d5=_0x1e2adf['hidden']):_0x1e2adf=_0x162029['access'](_0x53f801,'fxshow',{
'display':_0x2701b2
}),_0x1ca671&&(_0x1e2adf['hidden']=!_0x2ad5d5),_0x2ad5d5&&_0x5a3878([_0x53f801],!0x0),_0x521e09['done'](function(){
_0x2ad5d5||_0x5a3878([_0x53f801]);
_0x162029['remove'](_0x53f801,'fxshow');
for(_0x11822a in _0x5b6ed0)_0x32895c['style'](_0x53f801,_0x11822a,_0x5b6ed0[_0x11822a]);

})),_0x5160de=_0x52911d(_0x2ad5d5?_0x1e2adf[_0x11822a]:0x0,_0x11822a,_0x521e09),_0x11822a in _0x1e2adf||(_0x1e2adf[_0x11822a]=_0x5160de['start'],_0x2ad5d5&&(_0x5160de['end']=_0x5160de['start'],_0x5160de['start']=0x0));

}],'prefilter':function(_0x36c553,_0x345ab9){
_0x345ab9?_0x1ecddd['prefilters']['unshift'](_0x36c553):_0x1ecddd['prefilters']['push'](_0x36c553);

}
});
_0x32895c['speed']=function(_0x3f4f8c,_0x31a006,_0x26d431){
var _0x4f4748=_0x3f4f8c&&'object'==typeof _0x3f4f8c?_0x32895c['extend']({

},_0x3f4f8c):{
'complete':_0x26d431||!_0x26d431&&_0x31a006||_0x32895c['isFunction'](_0x3f4f8c)&&_0x3f4f8c,'duration':_0x3f4f8c,'easing':_0x26d431&&_0x31a006||_0x31a006&&!_0x32895c['isFunction'](_0x31a006)&&_0x31a006
};
return _0x32895c['fx']['off']?_0x4f4748['duration']=0x0:'number'!=typeof _0x4f4748['duration']&&(_0x4f4748['duration']in _0x32895c['fx']['speeds']?_0x4f4748['duration']=_0x32895c['fx']['speeds'][_0x4f4748['duration']]:_0x4f4748['duration']=_0x32895c['fx']['speeds']['_default']),null!=_0x4f4748['queue']&&!0x0!==_0x4f4748['queue']||(_0x4f4748['queue']='fx'),_0x4f4748['old']=_0x4f4748['complete'],_0x4f4748['complete']=function(){
_0x32895c['isFunction'](_0x4f4748['old'])&&_0x4f4748['old']['call'](this);
_0x4f4748['queue']&&_0x32895c['dequeue'](this,_0x4f4748['queue']);

},_0x4f4748;

};
_0x32895c['fn']['extend']({
'fadeTo':function(_0x3e6b45,_0x828932,_0x555d31,_0x1691a4){
return this['filter'](_0xa7b900)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x828932
},_0x3e6b45,_0x555d31,_0x1691a4);

},'animate':function(_0x37d0dc,_0xfe7b1f,_0x3afc52,_0x44b17b){
var _0x480ab1=_0x32895c['isEmptyObject'](_0x37d0dc),_0x5adeda=_0x32895c['speed'](_0xfe7b1f,_0x3afc52,_0x44b17b);
_0xfe7b1f=function(){
var _0x529b1c=_0x1ecddd(this,_0x32895c['extend']({

},_0x37d0dc),_0x5adeda);
(_0x480ab1||_0x162029['get'](this,'finish'))&&_0x529b1c['stop'](!0x0);

};
return _0xfe7b1f['finish']=_0xfe7b1f,_0x480ab1||!0x1===_0x5adeda['queue']?this['each'](_0xfe7b1f):this['queue'](_0x5adeda['queue'],_0xfe7b1f);

},'stop':function(_0x3648dd,_0x44570c,_0x56e8d0){
var _0x445d56=function(_0x4ddfde){
var _0x2357e1=_0x4ddfde['stop'];
delete _0x4ddfde['stop'];
_0x2357e1(_0x56e8d0);

};
return'string'!=typeof _0x3648dd&&(_0x56e8d0=_0x44570c,_0x44570c=_0x3648dd,_0x3648dd=void 0x0),_0x44570c&&!0x1!==_0x3648dd&&this['queue'](_0x3648dd||'fx',[]),this['each'](function(){
var _0x4a4dc9=!0x0,_0xed840d=null!=_0x3648dd&&_0x3648dd+'queueHooks',_0x57edb6=_0x32895c['timers'],_0x2b688c=_0x162029['get'](this);
if(_0xed840d)_0x2b688c[_0xed840d]&&_0x2b688c[_0xed840d]['stop']&&_0x445d56(_0x2b688c[_0xed840d]);
else for(_0xed840d in _0x2b688c)_0x2b688c[_0xed840d]&&_0x2b688c[_0xed840d]['stop']&&_0x132a2e['test'](_0xed840d)&&_0x445d56(_0x2b688c[_0xed840d]);
for(_0xed840d=_0x57edb6['length'];
_0xed840d--;
)_0x57edb6[_0xed840d]['elem']!==this||null!=_0x3648dd&&_0x57edb6[_0xed840d]['queue']!==_0x3648dd||(_0x57edb6[_0xed840d]['anim']['stop'](_0x56e8d0),_0x4a4dc9=!0x1,_0x57edb6['splice'](_0xed840d,0x1));
!_0x4a4dc9&&_0x56e8d0||_0x32895c['dequeue'](this,_0x3648dd);

});

},'finish':function(_0x33316d){
return!0x1!==_0x33316d&&(_0x33316d=_0x33316d||'fx'),this['each'](function(){
var _0x3b02c6,_0x57451b=_0x162029['get'](this),_0x56e4ab=_0x57451b[_0x33316d+'queue'];
_0x3b02c6=_0x57451b[_0x33316d+'queueHooks'];
var _0x13c295=_0x32895c['timers'],_0x465995=_0x56e4ab?_0x56e4ab['length']:0x0;
_0x57451b['finish']=!0x0;
_0x32895c['queue'](this,_0x33316d,[]);
_0x3b02c6&&_0x3b02c6['stop']&&_0x3b02c6['stop']['call'](this,!0x0);
for(_0x3b02c6=_0x13c295['length'];
_0x3b02c6--;
)_0x13c295[_0x3b02c6]['elem']===this&&_0x13c295[_0x3b02c6]['queue']===_0x33316d&&(_0x13c295[_0x3b02c6]['anim']['stop'](!0x0),_0x13c295['splice'](_0x3b02c6,0x1));
for(_0x3b02c6=0x0;
_0x3b02c6<_0x465995;
_0x3b02c6++)_0x56e4ab[_0x3b02c6]&&_0x56e4ab[_0x3b02c6]['finish']&&_0x56e4ab[_0x3b02c6]['finish']['call'](this);
delete _0x57451b['finish'];

});

}
});
_0x32895c['each'](['toggle','show','hide'],function(_0x4df0a2,_0x421bac){
var _0x29684a=_0x32895c['fn'][_0x421bac];
_0x32895c['fn'][_0x421bac]=function(_0x57cee9,_0x349ac8,_0x52fc7b){
return null==_0x57cee9||'boolean'==typeof _0x57cee9?_0x29684a['apply'](this,arguments):this['animate'](_0x586dcd(_0x421bac,!0x0),_0x57cee9,_0x349ac8,_0x52fc7b);

};

});
_0x32895c['each']({
'slideDown':_0x586dcd('show'),'slideUp':_0x586dcd('hide'),'slideToggle':_0x586dcd('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x40a785,_0x40b41f){
_0x32895c['fn'][_0x40a785]=function(_0x5edd65,_0x278d9c,_0x2a3eb1){
return this['animate'](_0x40b41f,_0x5edd65,_0x278d9c,_0x2a3eb1);

};

});
_0x32895c['timers']=[];
_0x32895c['fx']['tick']=function(){
var _0x12af86,_0x3f7d87=0x0,_0x257f0b=_0x32895c['timers'];
for(_0x133b90=_0x32895c['now']();
_0x3f7d87<_0x257f0b['length'];
_0x3f7d87++)_0x12af86=_0x257f0b[_0x3f7d87],_0x12af86()||_0x257f0b[_0x3f7d87]!==_0x12af86||_0x257f0b['splice'](_0x3f7d87--,0x1);
_0x257f0b['length']||_0x32895c['fx']['stop']();
_0x133b90=void 0x0;

};
_0x32895c['fx']['timer']=function(_0x5244f9){
_0x32895c['timers']['push'](_0x5244f9);
_0x32895c['fx']['start']();

};
_0x32895c['fx']['interval']=0xd;
_0x32895c['fx']['start']=function(){
_0x343a34||(_0x343a34=!0x0,_0x154282());

};
_0x32895c['fx']['stop']=function(){
_0x343a34=null;

};
_0x32895c['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x32895c['fn']['delay']=function(_0x3e634d,_0x4e53ee){
return _0x3e634d=_0x32895c['fx']?_0x32895c['fx']['speeds'][_0x3e634d]||_0x3e634d:_0x3e634d,_0x4e53ee=_0x4e53ee||'fx',this['queue'](_0x4e53ee,function(_0x5a8e29,_0x3b5d65){
var _0x300c53=_0x5e5e0e['setTimeout'](_0x5a8e29,_0x3e634d);
_0x3b5d65['stop']=function(){
_0x5e5e0e['clearTimeout'](_0x300c53);

};

});

};
var _0x5cf39f=_0x3515da['createElement']('input'),_0x1f8b27=_0x3515da['createElement']('select')['appendChild'](_0x3515da['createElement']('option'));
_0x5cf39f['type']='checkbox';
_0x24dd19['checkOn']=''!==_0x5cf39f['value'];
_0x24dd19['optSelected']=_0x1f8b27['selected'];
_0x5cf39f=_0x3515da['createElement']('input');
_0x5cf39f['value']='t';
_0x5cf39f['type']='radio';
_0x24dd19['radioValue']='t'===_0x5cf39f['value'];
var _0x4fd4c9,_0x20d0d1=_0x32895c['expr']['attrHandle'];
_0x32895c['fn']['extend']({
'attr':function(_0x578404,_0x18afd4){
return _0x570a27(this,_0x32895c['attr'],_0x578404,_0x18afd4,0x1<arguments['length']);

},'removeAttr':function(_0x25ae64){
return this['each'](function(){
_0x32895c['removeAttr'](this,_0x25ae64);

});

}
});
_0x32895c['extend']({
'attr':function(_0x1e866e,_0x542561,_0x4bc32c){
var _0x2045df,_0x3c9889,_0x36fc6e=_0x1e866e['nodeType'];
if(0x3!==_0x36fc6e&&0x8!==_0x36fc6e&&0x2!==_0x36fc6e)return'undefined'==typeof _0x1e866e['getAttribute']?_0x32895c['prop'](_0x1e866e,_0x542561,_0x4bc32c):(0x1===_0x36fc6e&&_0x32895c['isXMLDoc'](_0x1e866e)||(_0x3c9889=_0x32895c['attrHooks'][_0x542561['toLowerCase']()]||(_0x32895c['expr']['match']['bool']['test'](_0x542561)?_0x4fd4c9:void 0x0)),void 0x0!==_0x4bc32c?null===_0x4bc32c?void _0x32895c['removeAttr'](_0x1e866e,_0x542561):_0x3c9889&&'set'in _0x3c9889&&void 0x0!==(_0x2045df=_0x3c9889['set'](_0x1e866e,_0x4bc32c,_0x542561))?_0x2045df:(_0x1e866e['setAttribute'](_0x542561,_0x4bc32c+''),_0x4bc32c):_0x3c9889&&'get'in _0x3c9889&&null!==(_0x2045df=_0x3c9889['get'](_0x1e866e,_0x542561))?_0x2045df:(_0x2045df=_0x32895c['find']['attr'](_0x1e866e,_0x542561),null==_0x2045df?void 0x0:_0x2045df));

},'attrHooks':{
'type':{
'set':function(_0x21c0e4,_0x211fd5){
if(!_0x24dd19['radioValue']&&'radio'===_0x211fd5&&_0x2ecdb4(_0x21c0e4,'input')){
var _0x4acd31=_0x21c0e4['value'];
return _0x21c0e4['setAttribute']('type',_0x211fd5),_0x4acd31&&(_0x21c0e4['value']=_0x4acd31),_0x211fd5;

}
}
}
},'removeAttr':function(_0x30b31b,_0x27aa03){
var _0x2ab296,_0xdfc280=0x0,_0x3ddb30=_0x27aa03&&_0x27aa03['match'](_0x423c12);
if(_0x3ddb30&&0x1===_0x30b31b['nodeType'])for(;
_0x2ab296=_0x3ddb30[_0xdfc280++];
)_0x30b31b['removeAttribute'](_0x2ab296);

}
});
_0x4fd4c9={
'set':function(_0x336832,_0x4569e0,_0x204a40){
return!0x1===_0x4569e0?_0x32895c['removeAttr'](_0x336832,_0x204a40):_0x336832['setAttribute'](_0x204a40,_0x204a40),_0x204a40;

}
};
_0x32895c['each'](_0x32895c['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x2bff4a,_0x270bed){
var _0x5d3ba9=_0x20d0d1[_0x270bed]||_0x32895c['find']['attr'];
_0x20d0d1[_0x270bed]=function(_0x592e06,_0xc07f35,_0x202d9c){
var _0x148c4e,_0x71480f,_0x4b3883=_0xc07f35['toLowerCase']();
return _0x202d9c||(_0x71480f=_0x20d0d1[_0x4b3883],_0x20d0d1[_0x4b3883]=_0x148c4e,_0x148c4e=null!=_0x5d3ba9(_0x592e06,_0xc07f35,_0x202d9c)?_0x4b3883:null,_0x20d0d1[_0x4b3883]=_0x71480f),_0x148c4e;

};

});
var _0x135e3a=/^(?:input|select|textarea|button)$/i,_0x8368de=/^(?:a|area)$/i;
_0x32895c['fn']['extend']({
'prop':function(_0x5424f0,_0x5aedfc){
return _0x570a27(this,_0x32895c['prop'],_0x5424f0,_0x5aedfc,0x1<arguments['length']);

},'removeProp':function(_0xb7df1b){
return this['each'](function(){
delete this[_0x32895c['propFix'][_0xb7df1b]||_0xb7df1b];

});

}
});
_0x32895c['extend']({
'prop':function(_0x4aa8b5,_0x5c255a,_0x1ae166){
var _0x3e51ef,_0x50bd8b,_0x29406a=_0x4aa8b5['nodeType'];
if(0x3!==_0x29406a&&0x8!==_0x29406a&&0x2!==_0x29406a)return 0x1===_0x29406a&&_0x32895c['isXMLDoc'](_0x4aa8b5)||(_0x5c255a=_0x32895c['propFix'][_0x5c255a]||_0x5c255a,_0x50bd8b=_0x32895c['propHooks'][_0x5c255a]),void 0x0!==_0x1ae166?_0x50bd8b&&'set'in _0x50bd8b&&void 0x0!==(_0x3e51ef=_0x50bd8b['set'](_0x4aa8b5,_0x1ae166,_0x5c255a))?_0x3e51ef:_0x4aa8b5[_0x5c255a]=_0x1ae166:_0x50bd8b&&'get'in _0x50bd8b&&null!==(_0x3e51ef=_0x50bd8b['get'](_0x4aa8b5,_0x5c255a))?_0x3e51ef:_0x4aa8b5[_0x5c255a];

},'propHooks':{
'tabIndex':{
'get':function(_0x45470b){
var _0xa15b19=_0x32895c['find']['attr'](_0x45470b,'tabindex');
return _0xa15b19?parseInt(_0xa15b19,0xa):_0x135e3a['test'](_0x45470b['nodeName'])||_0x8368de['test'](_0x45470b['nodeName'])&&_0x45470b['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x24dd19['optSelected']||(_0x32895c['propHooks']['selected']={
'get':function(_0x1c6407){
_0x1c6407=_0x1c6407['parentNode'];
return _0x1c6407&&_0x1c6407['parentNode']&&_0x1c6407['parentNode']['selectedIndex'],null;

},'set':function(_0xae3807){
_0xae3807=_0xae3807['parentNode'];
_0xae3807&&(_0xae3807['selectedIndex'],_0xae3807['parentNode']&&_0xae3807['parentNode']['selectedIndex']);

}
});
_0x32895c['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x32895c['propFix'][this['toLowerCase']()]=this;

});
_0x32895c['fn']['extend']({
'addClass':function(_0x25fa83){
var _0x207a4a,_0x56f795,_0x2475da,_0x488d0c,_0x4c4fa4,_0x8b591,_0x17f98a=0x0;
if(_0x32895c['isFunction'](_0x25fa83))return this['each'](function(_0x2a8e2e){
_0x32895c(this)['addClass'](_0x25fa83['call'](this,_0x2a8e2e,_0x5f06bc(this)));

});
if('string'==typeof _0x25fa83&&_0x25fa83)for(_0x207a4a=_0x25fa83['match'](_0x423c12)||[];
_0x56f795=this[_0x17f98a++];
)if(_0x488d0c=_0x5f06bc(_0x56f795),_0x2475da=0x1===_0x56f795['nodeType']&&'\x20'+_0x6e2a6(_0x488d0c)+'\x20'){
for(_0x8b591=0x0;
_0x4c4fa4=_0x207a4a[_0x8b591++];
)0x0>_0x2475da['indexOf']('\x20'+_0x4c4fa4+'\x20')&&(_0x2475da+=_0x4c4fa4+'\x20');
_0x2475da=_0x6e2a6(_0x2475da);
_0x488d0c!==_0x2475da&&_0x56f795['setAttribute']('class',_0x2475da);

}return this;

},'removeClass':function(_0x2ad65d){
var _0x1e188a,_0x23f6cd,_0x53e666,_0x4b4911,_0x5614ff,_0x38674b,_0x584404=0x0;
if(_0x32895c['isFunction'](_0x2ad65d))return this['each'](function(_0x33cd49){
_0x32895c(this)['removeClass'](_0x2ad65d['call'](this,_0x33cd49,_0x5f06bc(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2ad65d&&_0x2ad65d)for(_0x1e188a=_0x2ad65d['match'](_0x423c12)||[];
_0x23f6cd=this[_0x584404++];
)if(_0x4b4911=_0x5f06bc(_0x23f6cd),_0x53e666=0x1===_0x23f6cd['nodeType']&&'\x20'+_0x6e2a6(_0x4b4911)+'\x20'){
for(_0x38674b=0x0;
_0x5614ff=_0x1e188a[_0x38674b++];
)for(;
-0x1<_0x53e666['indexOf']('\x20'+_0x5614ff+'\x20');
)_0x53e666=_0x53e666['replace']('\x20'+_0x5614ff+'\x20','\x20');
_0x53e666=_0x6e2a6(_0x53e666);
_0x4b4911!==_0x53e666&&_0x23f6cd['setAttribute']('class',_0x53e666);

}return this;

},'toggleClass':function(_0x2c4a95,_0x15e975){
var _0x3d210f=typeof _0x2c4a95;
return'boolean'==typeof _0x15e975&&'string'===_0x3d210f?_0x15e975?this['addClass'](_0x2c4a95):this['removeClass'](_0x2c4a95):_0x32895c['isFunction'](_0x2c4a95)?this['each'](function(_0x350cc5){
_0x32895c(this)['toggleClass'](_0x2c4a95['call'](this,_0x350cc5,_0x5f06bc(this),_0x15e975),_0x15e975);

}):this['each'](function(){
var _0x3f5e63,_0x6f6113,_0x29b35d,_0xe90048;
if('string'===_0x3d210f){
_0x6f6113=0x0;
_0x29b35d=_0x32895c(this);
for(_0xe90048=_0x2c4a95['match'](_0x423c12)||[];
_0x3f5e63=_0xe90048[_0x6f6113++];
)_0x29b35d['hasClass'](_0x3f5e63)?_0x29b35d['removeClass'](_0x3f5e63):_0x29b35d['addClass'](_0x3f5e63);

}else void 0x0!==_0x2c4a95&&'boolean'!==_0x3d210f||(_0x3f5e63=_0x5f06bc(this),_0x3f5e63&&_0x162029['set'](this,'__className__',_0x3f5e63),this['setAttribute']&&this['setAttribute']('class',_0x3f5e63||!0x1===_0x2c4a95?'':_0x162029['get'](this,'__className__')||''));

});

},'hasClass':function(_0x10ca40){
var _0x5c5f6e,_0x5864e9=0x0;
for(_0x10ca40='\x20'+_0x10ca40+'\x20';
_0x5c5f6e=this[_0x5864e9++];
)if(0x1===_0x5c5f6e['nodeType']&&-0x1<('\x20'+_0x6e2a6(_0x5f06bc(_0x5c5f6e))+'\x20')['indexOf'](_0x10ca40))return!0x0;
return!0x1;

}
});
var _0x3d27c8=/\r/g;
_0x32895c['fn']['extend']({
'val':function(_0x17f78a){
var _0x23d5d3,_0x5dcd90,_0x52f2ef,_0x567ee1=this[0x0];
if(arguments['length'])return _0x52f2ef=_0x32895c['isFunction'](_0x17f78a),this['each'](function(_0x3d17a3){
var _0x318144;
0x1===this['nodeType']&&(_0x318144=_0x52f2ef?_0x17f78a['call'](this,_0x3d17a3,_0x32895c(this)['val']()):_0x17f78a,null==_0x318144?_0x318144='':'number'==typeof _0x318144?_0x318144+='':Array['isArray'](_0x318144)&&(_0x318144=_0x32895c['map'](_0x318144,function(_0xe3c42d){
return null==_0xe3c42d?'':_0xe3c42d+'';

})),_0x23d5d3=_0x32895c['valHooks'][this['type']]||_0x32895c['valHooks'][this['nodeName']['toLowerCase']()],_0x23d5d3&&'set'in _0x23d5d3&&void 0x0!==_0x23d5d3['set'](this,_0x318144,'value')||(this['value']=_0x318144));

});
if(_0x567ee1)return _0x23d5d3=_0x32895c['valHooks'][_0x567ee1['type']]||_0x32895c['valHooks'][_0x567ee1['nodeName']['toLowerCase']()],_0x23d5d3&&'get'in _0x23d5d3&&void 0x0!==(_0x5dcd90=_0x23d5d3['get'](_0x567ee1,'value'))?_0x5dcd90:(_0x5dcd90=_0x567ee1['value'],'string'==typeof _0x5dcd90?_0x5dcd90['replace'](_0x3d27c8,''):null==_0x5dcd90?'':_0x5dcd90);

}
});
_0x32895c['extend']({
'valHooks':{
'option':{
'get':function(_0x89260b){
var _0x654f7f=_0x32895c['find']['attr'](_0x89260b,'value');
return null!=_0x654f7f?_0x654f7f:_0x6e2a6(_0x32895c['text'](_0x89260b));

}
},'select':{
'get':function(_0xdf7d5e){
var _0x2e6dbf,_0xb21298,_0x4b4942=_0xdf7d5e['options'],_0x3390b7=_0xdf7d5e['selectedIndex'],_0x2f4c22='select-one'===_0xdf7d5e['type'],_0x3a97e8=_0x2f4c22?null:[],_0x337ac3=_0x2f4c22?_0x3390b7+0x1:_0x4b4942['length'];
for(_0xb21298=0x0>_0x3390b7?_0x337ac3:_0x2f4c22?_0x3390b7:0x0;
_0xb21298<_0x337ac3;
_0xb21298++)if(_0x2e6dbf=_0x4b4942[_0xb21298],(_0x2e6dbf['selected']||_0xb21298===_0x3390b7)&&!_0x2e6dbf['disabled']&&(!_0x2e6dbf['parentNode']['disabled']||!_0x2ecdb4(_0x2e6dbf['parentNode'],'optgroup'))){
if(_0xdf7d5e=_0x32895c(_0x2e6dbf)['val'](),_0x2f4c22)return _0xdf7d5e;
_0x3a97e8['push'](_0xdf7d5e);

}return _0x3a97e8;

},'set':function(_0x43909c,_0x282671){
for(var _0x11e1f4,_0x29222a,_0x3531cb=_0x43909c['options'],_0x4e086b=_0x32895c['makeArray'](_0x282671),_0x4af85a=_0x3531cb['length'];
_0x4af85a--;
)_0x29222a=_0x3531cb[_0x4af85a],(_0x29222a['selected']=-0x1<_0x32895c['inArray'](_0x32895c['valHooks']['option']['get'](_0x29222a),_0x4e086b))&&(_0x11e1f4=!0x0);
return _0x11e1f4||(_0x43909c['selectedIndex']=-0x1),_0x4e086b;

}
}
}
});
_0x32895c['each'](['radio','checkbox'],function(){
_0x32895c['valHooks'][this]={
'set':function(_0x31b806,_0x4dcd95){
if(Array['isArray'](_0x4dcd95))return _0x31b806['checked']=-0x1<_0x32895c['inArray'](_0x32895c(_0x31b806)['val'](),_0x4dcd95);

}
};
_0x24dd19['checkOn']||(_0x32895c['valHooks'][this]['get']=function(_0x24f823){
return null===_0x24f823['getAttribute']('value')?'on':_0x24f823['value'];

});

});
var _0x3da7fd=/^(?:focusinfocus|focusoutblur)$/;
_0x32895c['extend'](_0x32895c['event'],{
'trigger':function(_0x18bc2b,_0x5266c2,_0x3fd708,_0x43ef72){
var _0x204240,_0x5f25b2,_0x5064c0,_0x338bd1,_0x5e20a2,_0x244fab,_0x4b97c7,_0x39b82e=[_0x3fd708||_0x3515da],_0x54a058=_0x2336ad['call'](_0x18bc2b,'type')?_0x18bc2b['type']:_0x18bc2b;
_0x204240=_0x2336ad['call'](_0x18bc2b,'namespace')?_0x18bc2b['namespace']['split']('.'):[];
if(_0x5f25b2=_0x5064c0=_0x3fd708=_0x3fd708||_0x3515da,0x3!==_0x3fd708['nodeType']&&0x8!==_0x3fd708['nodeType']&&!_0x3da7fd['test'](_0x54a058+_0x32895c['event']['triggered'])&&(-0x1<_0x54a058['indexOf']('.')&&(_0x204240=_0x54a058['split']('.'),_0x54a058=_0x204240['shift'](),_0x204240['sort']()),_0x5e20a2=0x0>_0x54a058['indexOf'](':')&&'on'+_0x54a058,_0x18bc2b=_0x18bc2b[_0x32895c['expando']]?_0x18bc2b:new _0x32895c['Event'](_0x54a058,'object'==typeof _0x18bc2b&&_0x18bc2b),_0x18bc2b['isTrigger']=_0x43ef72?0x2:0x3,_0x18bc2b['namespace']=_0x204240['join']('.'),_0x18bc2b['rnamespace']=_0x18bc2b['namespace']?RegExp('(^|\x5c.)'+_0x204240['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x18bc2b['result']=void 0x0,_0x18bc2b['target']||(_0x18bc2b['target']=_0x3fd708),_0x5266c2=null==_0x5266c2?[_0x18bc2b]:_0x32895c['makeArray'](_0x5266c2,[_0x18bc2b]),_0x4b97c7=_0x32895c['event']['special'][_0x54a058]||{

},_0x43ef72||!_0x4b97c7['trigger']||!0x1!==_0x4b97c7['trigger']['apply'](_0x3fd708,_0x5266c2))){
if(!_0x43ef72&&!_0x4b97c7['noBubble']&&!_0x32895c['isWindow'](_0x3fd708)){
_0x338bd1=_0x4b97c7['delegateType']||_0x54a058;
for(_0x3da7fd['test'](_0x338bd1+_0x54a058)||(_0x5f25b2=_0x5f25b2['parentNode']);
_0x5f25b2;
_0x5f25b2=_0x5f25b2['parentNode'])_0x39b82e['push'](_0x5f25b2),_0x5064c0=_0x5f25b2;
_0x5064c0===(_0x3fd708['ownerDocument']||_0x3515da)&&_0x39b82e['push'](_0x5064c0['defaultView']||_0x5064c0['parentWindow']||_0x5e5e0e);

}for(_0x204240=0x0;
(_0x5f25b2=_0x39b82e[_0x204240++])&&!_0x18bc2b['isPropagationStopped']();
)_0x18bc2b['type']=0x1<_0x204240?_0x338bd1:_0x4b97c7['bindType']||_0x54a058,(_0x244fab=(_0x162029['get'](_0x5f25b2,'events')||{

})[_0x18bc2b['type']]&&_0x162029['get'](_0x5f25b2,'handle'))&&_0x244fab['apply'](_0x5f25b2,_0x5266c2),(_0x244fab=_0x5e20a2&&_0x5f25b2[_0x5e20a2])&&_0x244fab['apply']&&_0x906a94(_0x5f25b2)&&(_0x18bc2b['result']=_0x244fab['apply'](_0x5f25b2,_0x5266c2),!0x1===_0x18bc2b['result']&&_0x18bc2b['preventDefault']());
return _0x18bc2b['type']=_0x54a058,_0x43ef72||_0x18bc2b['isDefaultPrevented']()||_0x4b97c7['_default']&&!0x1!==_0x4b97c7['_default']['apply'](_0x39b82e['pop'](),_0x5266c2)||!_0x906a94(_0x3fd708)||_0x5e20a2&&_0x32895c['isFunction'](_0x3fd708[_0x54a058])&&!_0x32895c['isWindow'](_0x3fd708)&&(_0x5064c0=_0x3fd708[_0x5e20a2],_0x5064c0&&(_0x3fd708[_0x5e20a2]=null),_0x32895c['event']['triggered']=_0x54a058,_0x3fd708[_0x54a058](),_0x32895c['event']['triggered']=void 0x0,_0x5064c0&&(_0x3fd708[_0x5e20a2]=_0x5064c0)),_0x18bc2b['result'];

}
},'simulate':function(_0x430341,_0x3a4e0e,_0x4467b2){
_0x430341=_0x32895c['extend'](new _0x32895c['Event'](),_0x4467b2,{
'type':_0x430341,'isSimulated':!0x0
});
_0x32895c['event']['trigger'](_0x430341,null,_0x3a4e0e);

}
});
_0x32895c['fn']['extend']({
'trigger':function(_0x1c3a84,_0x32ebc1){
return this['each'](function(){
_0x32895c['event']['trigger'](_0x1c3a84,_0x32ebc1,this);

});

},'triggerHandler':function(_0x3ad665,_0x150d59){
var _0x1eccb8=this[0x0];
if(_0x1eccb8)return _0x32895c['event']['trigger'](_0x3ad665,_0x150d59,_0x1eccb8,!0x0);

}
});
_0x32895c['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x41bb8d,_0x530c2d){
_0x32895c['fn'][_0x530c2d]=function(_0x281307,_0x194890){
return 0x0<arguments['length']?this['on'](_0x530c2d,null,_0x281307,_0x194890):this['trigger'](_0x530c2d);

};

});
_0x32895c['fn']['extend']({
'hover':function(_0x29fac3,_0x35a7a5){
return this['mouseenter'](_0x29fac3)['mouseleave'](_0x35a7a5||_0x29fac3);

}
});
_0x24dd19['focusin']='onfocusin'in _0x5e5e0e;
_0x24dd19['focusin']||_0x32895c['each']({
'focus':'focusin','blur':'focusout'
},function(_0xe708f4,_0x5b2707){
var _0x381352=function(_0x208947){
_0x32895c['event']['simulate'](_0x5b2707,_0x208947['target'],_0x32895c['event']['fix'](_0x208947));

};
_0x32895c['event']['special'][_0x5b2707]={
'setup':function(){
var _0x302831=this['ownerDocument']||this,_0x377564=_0x162029['access'](_0x302831,_0x5b2707);
_0x377564||_0x302831['addEventListener'](_0xe708f4,_0x381352,!0x0);
_0x162029['access'](_0x302831,_0x5b2707,(_0x377564||0x0)+0x1);

},'teardown':function(){
var _0x351994=this['ownerDocument']||this,_0x210609=_0x162029['access'](_0x351994,_0x5b2707)-0x1;
_0x210609?_0x162029['access'](_0x351994,_0x5b2707,_0x210609):(_0x351994['removeEventListener'](_0xe708f4,_0x381352,!0x0),_0x162029['remove'](_0x351994,_0x5b2707));

}
};

});
var _0xbc807c=_0x5e5e0e['location'],_0x585f67=_0x32895c['now'](),_0x4ac852=/\?/;
_0x32895c['parseXML']=function(_0x3f6e30){
var _0xddd551;
if(!_0x3f6e30||'string'!=typeof _0x3f6e30)return null;
try{
_0xddd551=new _0x5e5e0e['DOMParser']()['parseFromString'](_0x3f6e30,'text/xml');

}catch(_0xf39fb6){
_0xddd551=void 0x0;

}return _0xddd551&&!_0xddd551['getElementsByTagName']('parsererror')['length']||_0x32895c['error']('Invalid\x20XML:\x20'+_0x3f6e30),_0xddd551;

};
var _0x2a6dfd=/\[\]$/,_0x1880d5=/\r?\n/g,_0x276b48=/^(?:submit|button|image|reset|file)$/i,_0x2da4e7=/^(?:input|select|textarea|keygen)/i;
_0x32895c['param']=function(_0x2dd5b3,_0x141bc){
var _0x3bbace,_0x11f2da=[],_0xaff166=function(_0xd824a4,_0xc98150){
var _0x3fd284=_0x32895c['isFunction'](_0xc98150)?_0xc98150():_0xc98150;
_0x11f2da[_0x11f2da['length']]=encodeURIComponent(_0xd824a4)+'='+encodeURIComponent(null==_0x3fd284?'':_0x3fd284);

};
if(Array['isArray'](_0x2dd5b3)||_0x2dd5b3['jquery']&&!_0x32895c['isPlainObject'](_0x2dd5b3))_0x32895c['each'](_0x2dd5b3,function(){
_0xaff166(this['name'],this['value']);

});
else for(_0x3bbace in _0x2dd5b3)_0x15df86(_0x3bbace,_0x2dd5b3[_0x3bbace],_0x141bc,_0xaff166);
return _0x11f2da['join']('&');

};
_0x32895c['fn']['extend']({
'serialize':function(){
return _0x32895c['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x313b6f=_0x32895c['prop'](this,'elements');
return _0x313b6f?_0x32895c['makeArray'](_0x313b6f):this;

})['filter'](function(){
var _0x337b46=this['type'];
return this['name']&&!_0x32895c(this)['is'](':disabled')&&_0x2da4e7['test'](this['nodeName'])&&!_0x276b48['test'](_0x337b46)&&(this['checked']||!_0x343e01['test'](_0x337b46));

})['map'](function(_0x8a350e,_0x4d13ec){
var _0x536c0e=_0x32895c(this)['val']();
return null==_0x536c0e?null:Array['isArray'](_0x536c0e)?_0x32895c['map'](_0x536c0e,function(_0x446853){
return{
'name':_0x4d13ec['name'],'value':_0x446853['replace'](_0x1880d5,'\x0d\x0a')
};

}):{
'name':_0x4d13ec['name'],'value':_0x536c0e['replace'](_0x1880d5,'\x0d\x0a')
};

})['get']();

}
});
var _0x13c3c4=/%20/g,_0x2acf4c=/#.*$/,_0x98c601=/([?&])_=[^&]*/,_0x365406=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x3fae3d=/^(?:GET|HEAD)$/,_0x25b2d7=/^\/\//,_0x4c7035={

},_0x4ab560={

},_0x3f4041='*/'['concat']('*'),_0x2f51a0=_0x3515da['createElement']('a');
_0x2f51a0['href']=_0xbc807c['href'];
_0x32895c['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0xbc807c['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0xbc807c['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x3f4041,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x32895c['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x300bd7,_0x2ddf41){
return _0x2ddf41?_0x5c8ca0(_0x5c8ca0(_0x300bd7,_0x32895c['ajaxSettings']),_0x2ddf41):_0x5c8ca0(_0x32895c['ajaxSettings'],_0x300bd7);

},'ajaxPrefilter':_0x1923b8(_0x4c7035),'ajaxTransport':_0x1923b8(_0x4ab560),'ajax':function(_0x1b3911,_0x2e48dd){
function _0x2a474e(_0x9f61d4,_0x1ee238,_0x1654c6,_0x19c974){
var _0x4cd797,_0xb108f,_0x24f070,_0xd84ef,_0x3ba317=_0x1ee238;
if(!_0x354f57){
_0x354f57=!0x0;
_0x112201&&_0x5e5e0e['clearTimeout'](_0x112201);
_0x3de6a6=void 0x0;
_0x36635a=_0x19c974||'';
_0x47b652['readyState']=0x0<_0x9f61d4?0x4:0x0;
_0x19c974=0xc8<=_0x9f61d4&&0x12c>_0x9f61d4||0x130===_0x9f61d4;
if(_0x1654c6){
_0x24f070=_0x7815e1;
for(var _0x40f156=_0x47b652,_0x589148,_0x2fa2bc,_0x4150f5,_0x486724,_0x4b3c13=_0x24f070['contents'],_0x692365=_0x24f070['dataTypes'];
'*'===_0x692365[0x0];
)_0x692365['shift'](),void 0x0===_0x589148&&(_0x589148=_0x24f070['mimeType']||_0x40f156['getResponseHeader']('Content-Type'));
if(_0x589148)for(_0x2fa2bc in _0x4b3c13)if(_0x4b3c13[_0x2fa2bc]&&_0x4b3c13[_0x2fa2bc]['test'](_0x589148)){
_0x692365['unshift'](_0x2fa2bc);
break;

}if(_0x692365[0x0]in _0x1654c6)_0x4150f5=_0x692365[0x0];
else{
for(_0x2fa2bc in _0x1654c6){
if(!_0x692365[0x0]||_0x24f070['converters'][_0x2fa2bc+'\x20'+_0x692365[0x0]]){
_0x4150f5=_0x2fa2bc;
break;

}_0x486724||(_0x486724=_0x2fa2bc);

}_0x4150f5=_0x4150f5||_0x486724;

}_0x24f070=_0x1654c6=_0x4150f5?(_0x4150f5!==_0x692365[0x0]&&_0x692365['unshift'](_0x4150f5),_0x1654c6[_0x4150f5]):void 0x0;

}var _0x56167c;
_0x4a8853:{
_0x1654c6=_0x7815e1;
_0x589148=_0x24f070;
_0x2fa2bc=_0x47b652;
_0x4150f5=_0x19c974;
var _0x2b7462,_0x2e1894,_0x505185;
_0x24f070={

};
_0x40f156=_0x1654c6['dataTypes']['slice']();
if(_0x40f156[0x1])for(_0x2b7462 in _0x1654c6['converters'])_0x24f070[_0x2b7462['toLowerCase']()]=_0x1654c6['converters'][_0x2b7462];
for(_0x486724=_0x40f156['shift']();
_0x486724;
)if(_0x1654c6['responseFields'][_0x486724]&&(_0x2fa2bc[_0x1654c6['responseFields'][_0x486724]]=_0x589148),!_0x505185&&_0x4150f5&&_0x1654c6['dataFilter']&&(_0x589148=_0x1654c6['dataFilter'](_0x589148,_0x1654c6['dataType'])),_0x505185=_0x486724,_0x486724=_0x40f156['shift']())if('*'===_0x486724)_0x486724=_0x505185;
else if('*'!==_0x505185&&_0x505185!==_0x486724){
if(_0x2b7462=_0x24f070[_0x505185+'\x20'+_0x486724]||_0x24f070['*\x20'+_0x486724],!_0x2b7462)for(_0x56167c in _0x24f070)if(_0x2e1894=_0x56167c['split']('\x20'),_0x2e1894[0x1]===_0x486724&&(_0x2b7462=_0x24f070[_0x505185+'\x20'+_0x2e1894[0x0]]||_0x24f070['*\x20'+_0x2e1894[0x0]])){
!0x0===_0x2b7462?_0x2b7462=_0x24f070[_0x56167c]:!0x0!==_0x24f070[_0x56167c]&&(_0x486724=_0x2e1894[0x0],_0x40f156['unshift'](_0x2e1894[0x1]));
break;

}if(!0x0!==_0x2b7462)if(_0x2b7462&&_0x1654c6['throws'])_0x589148=_0x2b7462(_0x589148);
else try{
_0x589148=_0x2b7462(_0x589148);

}catch(_0x4f3575){
_0x56167c={
'state':'parsererror','error':_0x2b7462?_0x4f3575:'No\x20conversion\x20from\x20'+_0x505185+'\x20to\x20'+_0x486724
};
break _0x4a8853;

}
}_0x56167c={
'state':'success','data':_0x589148
};

}_0x24f070=_0x56167c;
_0x19c974?(_0x7815e1['ifModified']&&(_0xd84ef=_0x47b652['getResponseHeader']('Last-Modified'),_0xd84ef&&(_0x32895c['lastModified'][_0x480508]=_0xd84ef),_0xd84ef=_0x47b652['getResponseHeader']('etag'),_0xd84ef&&(_0x32895c['etag'][_0x480508]=_0xd84ef)),0xcc===_0x9f61d4||'HEAD'===_0x7815e1['type']?_0x3ba317='nocontent':0x130===_0x9f61d4?_0x3ba317='notmodified':(_0x3ba317=_0x24f070['state'],_0x4cd797=_0x24f070['data'],_0xb108f=_0x24f070['error'],_0x19c974=!_0xb108f)):(_0xb108f=_0x3ba317,!_0x9f61d4&&_0x3ba317||(_0x3ba317='error',0x0>_0x9f61d4&&(_0x9f61d4=0x0)));
_0x47b652['status']=_0x9f61d4;
_0x47b652['statusText']=(_0x1ee238||_0x3ba317)+'';
_0x19c974?_0x24f06b['resolveWith'](_0x948314,[_0x4cd797,_0x3ba317,_0x47b652]):_0x24f06b['rejectWith'](_0x948314,[_0x47b652,_0x3ba317,_0xb108f]);
_0x47b652['statusCode'](_0x1b9534);
_0x1b9534=void 0x0;
_0x2df2c6&&_0x14fde3['trigger'](_0x19c974?'ajaxSuccess':'ajaxError',[_0x47b652,_0x7815e1,_0x19c974?_0x4cd797:_0xb108f]);
_0x5dd049['fireWith'](_0x948314,[_0x47b652,_0x3ba317]);
_0x2df2c6&&(_0x14fde3['trigger']('ajaxComplete',[_0x47b652,_0x7815e1]),--_0x32895c['active']||_0x32895c['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x1b3911&&(_0x2e48dd=_0x1b3911,_0x1b3911=void 0x0);
_0x2e48dd=_0x2e48dd||{

};
var _0x3de6a6,_0x480508,_0x36635a,_0x190ccd,_0x112201,_0x3235a7,_0x354f57,_0x2df2c6,_0x23bfc8,_0x25544c,_0x7815e1=_0x32895c['ajaxSetup']({

},_0x2e48dd),_0x948314=_0x7815e1['context']||_0x7815e1,_0x14fde3=_0x7815e1['context']&&(_0x948314['nodeType']||_0x948314['jquery'])?_0x32895c(_0x948314):_0x32895c['event'],_0x24f06b=_0x32895c['Deferred'](),_0x5dd049=_0x32895c['Callbacks']('once\x20memory'),_0x1b9534=_0x7815e1['statusCode']||{

},_0x5148a1={

},_0x3a16de={

},_0x4a81a3='canceled',_0x47b652={
'readyState':0x0,'getResponseHeader':function(_0x2cb4c6){
var _0x557375;
if(_0x354f57){
if(!_0x190ccd)for(_0x190ccd={

};
_0x557375=_0x365406['exec'](_0x36635a);
)_0x190ccd[_0x557375[0x1]['toLowerCase']()]=_0x557375[0x2];
_0x557375=_0x190ccd[_0x2cb4c6['toLowerCase']()];

}return null==_0x557375?null:_0x557375;

},'getAllResponseHeaders':function(){
return _0x354f57?_0x36635a:null;

},'setRequestHeader':function(_0x23d4b3,_0x1139f8){
return null==_0x354f57&&(_0x23d4b3=_0x3a16de[_0x23d4b3['toLowerCase']()]=_0x3a16de[_0x23d4b3['toLowerCase']()]||_0x23d4b3,_0x5148a1[_0x23d4b3]=_0x1139f8),this;

},'overrideMimeType':function(_0x2b55f2){
return null==_0x354f57&&(_0x7815e1['mimeType']=_0x2b55f2),this;

},'statusCode':function(_0x131803){
var _0x336d1c;
if(_0x131803)if(_0x354f57)_0x47b652['always'](_0x131803[_0x47b652['status']]);
else for(_0x336d1c in _0x131803)_0x1b9534[_0x336d1c]=[_0x1b9534[_0x336d1c],_0x131803[_0x336d1c]];
return this;

},'abort':function(_0x36cb05){
_0x36cb05=_0x36cb05||_0x4a81a3;
return _0x3de6a6&&_0x3de6a6['abort'](_0x36cb05),_0x2a474e(0x0,_0x36cb05),this;

}
};
if(_0x24f06b['promise'](_0x47b652),_0x7815e1['url']=((_0x1b3911||_0x7815e1['url']||_0xbc807c['href'])+'')['replace'](_0x25b2d7,_0xbc807c['protocol']+'//'),_0x7815e1['type']=_0x2e48dd['method']||_0x2e48dd['type']||_0x7815e1['method']||_0x7815e1['type'],_0x7815e1['dataTypes']=(_0x7815e1['dataType']||'*')['toLowerCase']()['match'](_0x423c12)||[''],null==_0x7815e1['crossDomain']){
_0x3235a7=_0x3515da['createElement']('a');
try{
_0x3235a7['href']=_0x7815e1['url'],_0x3235a7['href']=_0x3235a7['href'],_0x7815e1['crossDomain']=_0x2f51a0['protocol']+'//'+_0x2f51a0['host']!=_0x3235a7['protocol']+'//'+_0x3235a7['host'];

}catch(_0x36ffbe){
_0x7815e1['crossDomain']=!0x0;

}
}if(_0x7815e1['data']&&_0x7815e1['processData']&&'string'!=typeof _0x7815e1['data']&&(_0x7815e1['data']=_0x32895c['param'](_0x7815e1['data'],_0x7815e1['traditional'])),_0x1206f9(_0x4c7035,_0x7815e1,_0x2e48dd,_0x47b652),_0x354f57)return _0x47b652;
(_0x2df2c6=_0x32895c['event']&&_0x7815e1['global'])&&0x0===_0x32895c['active']++&&_0x32895c['event']['trigger']('ajaxStart');
_0x7815e1['type']=_0x7815e1['type']['toUpperCase']();
_0x7815e1['hasContent']=!_0x3fae3d['test'](_0x7815e1['type']);
_0x480508=_0x7815e1['url']['replace'](_0x2acf4c,'');
_0x7815e1['hasContent']?_0x7815e1['data']&&_0x7815e1['processData']&&0x0===(_0x7815e1['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x7815e1['data']=_0x7815e1['data']['replace'](_0x13c3c4,'+')):(_0x25544c=_0x7815e1['url']['slice'](_0x480508['length']),_0x7815e1['data']&&(_0x480508+=(_0x4ac852['test'](_0x480508)?'&':'?')+_0x7815e1['data'],delete _0x7815e1['data']),!0x1===_0x7815e1['cache']&&(_0x480508=_0x480508['replace'](_0x98c601,'$1'),_0x25544c=(_0x4ac852['test'](_0x480508)?'&':'?')+'_='+_0x585f67++ +_0x25544c),_0x7815e1['url']=_0x480508+_0x25544c);
_0x7815e1['ifModified']&&(_0x32895c['lastModified'][_0x480508]&&_0x47b652['setRequestHeader']('If-Modified-Since',_0x32895c['lastModified'][_0x480508]),_0x32895c['etag'][_0x480508]&&_0x47b652['setRequestHeader']('If-None-Match',_0x32895c['etag'][_0x480508]));
(_0x7815e1['data']&&_0x7815e1['hasContent']&&!0x1!==_0x7815e1['contentType']||_0x2e48dd['contentType'])&&_0x47b652['setRequestHeader']('Content-Type',_0x7815e1['contentType']);
_0x47b652['setRequestHeader']('Accept',_0x7815e1['dataTypes'][0x0]&&_0x7815e1['accepts'][_0x7815e1['dataTypes'][0x0]]?_0x7815e1['accepts'][_0x7815e1['dataTypes'][0x0]]+('*'!==_0x7815e1['dataTypes'][0x0]?',\x20'+_0x3f4041+';
\x20q=0.01':''):_0x7815e1['accepts']['*']);
for(_0x23bfc8 in _0x7815e1['headers'])_0x47b652['setRequestHeader'](_0x23bfc8,_0x7815e1['headers'][_0x23bfc8]);
if(_0x7815e1['beforeSend']&&(!0x1===_0x7815e1['beforeSend']['call'](_0x948314,_0x47b652,_0x7815e1)||_0x354f57))return _0x47b652['abort']();
if(_0x4a81a3='abort',_0x5dd049['add'](_0x7815e1['complete']),_0x47b652['done'](_0x7815e1['success']),_0x47b652['fail'](_0x7815e1['error']),_0x3de6a6=_0x1206f9(_0x4ab560,_0x7815e1,_0x2e48dd,_0x47b652)){
if(_0x47b652['readyState']=0x1,_0x2df2c6&&_0x14fde3['trigger']('ajaxSend',[_0x47b652,_0x7815e1]),_0x354f57)return _0x47b652;
_0x7815e1['async']&&0x0<_0x7815e1['timeout']&&(_0x112201=_0x5e5e0e['setTimeout'](function(){
_0x47b652['abort']('timeout');

},_0x7815e1['timeout']));
try{
_0x354f57=!0x1,_0x3de6a6['send'](_0x5148a1,_0x2a474e);

}catch(_0x47d093){
if(_0x354f57)throw _0x47d093;
_0x2a474e(-0x1,_0x47d093);

}
}else _0x2a474e(-0x1,'No\x20Transport');
return _0x47b652;

},'getJSON':function(_0x7d772,_0x5a1f48,_0xfa8d65){
return _0x32895c['get'](_0x7d772,_0x5a1f48,_0xfa8d65,'json');

},'getScript':function(_0xaf8df6,_0x39eee1){
return _0x32895c['get'](_0xaf8df6,void 0x0,_0x39eee1,'script');

}
});
_0x32895c['each'](['get','post'],function(_0x4358ed,_0x353be7){
_0x32895c[_0x353be7]=function(_0x27f57e,_0x94281d,_0x11c171,_0x1825b2){
return _0x32895c['isFunction'](_0x94281d)&&(_0x1825b2=_0x1825b2||_0x11c171,_0x11c171=_0x94281d,_0x94281d=void 0x0),_0x32895c['ajax'](_0x32895c['extend']({
'url':_0x27f57e,'type':_0x353be7,'dataType':_0x1825b2,'data':_0x94281d,'success':_0x11c171
},_0x32895c['isPlainObject'](_0x27f57e)&&_0x27f57e));

};

});
_0x32895c['_evalUrl']=function(_0x51df20){
return _0x32895c['ajax']({
'url':_0x51df20,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x32895c['fn']['extend']({
'wrapAll':function(_0x3c2e7f){
var _0x4d3b92;
return this[0x0]&&(_0x32895c['isFunction'](_0x3c2e7f)&&(_0x3c2e7f=_0x3c2e7f['call'](this[0x0])),_0x4d3b92=_0x32895c(_0x3c2e7f,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x4d3b92['insertBefore'](this[0x0]),_0x4d3b92['map'](function(){
for(var _0x475677=this;
_0x475677['firstElementChild'];
)_0x475677=_0x475677['firstElementChild'];
return _0x475677;

})['append'](this)),this;

},'wrapInner':function(_0x460f86){
return _0x32895c['isFunction'](_0x460f86)?this['each'](function(_0x499312){
_0x32895c(this)['wrapInner'](_0x460f86['call'](this,_0x499312));

}):this['each'](function(){
var _0x147f81=_0x32895c(this),_0x17baad=_0x147f81['contents']();
_0x17baad['length']?_0x17baad['wrapAll'](_0x460f86):_0x147f81['append'](_0x460f86);

});

},'wrap':function(_0x42cca5){
var _0x218018=_0x32895c['isFunction'](_0x42cca5);
return this['each'](function(_0x37ef39){
_0x32895c(this)['wrapAll'](_0x218018?_0x42cca5['call'](this,_0x37ef39):_0x42cca5);

});

},'unwrap':function(_0x2703c1){
return this['parent'](_0x2703c1)['not']('body')['each'](function(){
_0x32895c(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x32895c['expr']['pseudos']['hidden']=function(_0x55b7ff){
return!_0x32895c['expr']['pseudos']['visible'](_0x55b7ff);

};
_0x32895c['expr']['pseudos']['visible']=function(_0x74a51c){
return!(!_0x74a51c['offsetWidth']&&!_0x74a51c['offsetHeight']&&!_0x74a51c['getClientRects']()['length']);

};
_0x32895c['ajaxSettings']['xhr']=function(){
try{
return new _0x5e5e0e['XMLHttpRequest']();

}catch(_0x574750){

}
};
var _0x15d400={
'0':0xc8,1223:0xcc
},_0x1e8744=_0x32895c['ajaxSettings']['xhr']();
_0x24dd19['cors']=!!_0x1e8744&&'withCredentials'in _0x1e8744;
_0x24dd19['ajax']=_0x1e8744=!!_0x1e8744;
_0x32895c['ajaxTransport'](function(_0x4e0b7b){
var _0xd854be,_0x261cf1;
if(_0x24dd19['cors']||_0x1e8744&&!_0x4e0b7b['crossDomain'])return{
'send':function(_0x29f654,_0x2e7a3d){
var _0x1c14b7,_0x4092f4=_0x4e0b7b['xhr']();
if(_0x4092f4['open'](_0x4e0b7b['type'],_0x4e0b7b['url'],_0x4e0b7b['async'],_0x4e0b7b['username'],_0x4e0b7b['password']),_0x4e0b7b['xhrFields'])for(_0x1c14b7 in _0x4e0b7b['xhrFields'])_0x4092f4[_0x1c14b7]=_0x4e0b7b['xhrFields'][_0x1c14b7];
_0x4e0b7b['mimeType']&&_0x4092f4['overrideMimeType']&&_0x4092f4['overrideMimeType'](_0x4e0b7b['mimeType']);
_0x4e0b7b['crossDomain']||_0x29f654['X-Requested-With']||(_0x29f654['X-Requested-With']='XMLHttpRequest');
for(_0x1c14b7 in _0x29f654)_0x4092f4['setRequestHeader'](_0x1c14b7,_0x29f654[_0x1c14b7]);
_0xd854be=function(_0x48f861){
return function(){
_0xd854be&&(_0xd854be=_0x261cf1=_0x4092f4['onload']=_0x4092f4['onerror']=_0x4092f4['onabort']=_0x4092f4['onreadystatechange']=null,'abort'===_0x48f861?_0x4092f4['abort']():'error'===_0x48f861?'number'!=typeof _0x4092f4['status']?_0x2e7a3d(0x0,'error'):_0x2e7a3d(_0x4092f4['status'],_0x4092f4['statusText']):_0x2e7a3d(_0x15d400[_0x4092f4['status']]||_0x4092f4['status'],_0x4092f4['statusText'],'text'!==(_0x4092f4['responseType']||'text')||'string'!=typeof _0x4092f4['responseText']?{
'binary':_0x4092f4['response']
}:{
'text':_0x4092f4['responseText']
},_0x4092f4['getAllResponseHeaders']()));

};

};
_0x4092f4['onload']=_0xd854be();
_0x261cf1=_0x4092f4['onerror']=_0xd854be('error');
void 0x0!==_0x4092f4['onabort']?_0x4092f4['onabort']=_0x261cf1:_0x4092f4['onreadystatechange']=function(){
0x4===_0x4092f4['readyState']&&_0x5e5e0e['setTimeout'](function(){
_0xd854be&&_0x261cf1();

});

};
_0xd854be=_0xd854be('abort');
try{
_0x4092f4['send'](_0x4e0b7b['hasContent']&&_0x4e0b7b['data']||null);

}catch(_0x27d81a){
if(_0xd854be)throw _0x27d81a;

}
},'abort':function(){
_0xd854be&&_0xd854be();

}
};

});
_0x32895c['ajaxPrefilter'](function(_0x7eb6be){
_0x7eb6be['crossDomain']&&(_0x7eb6be['contents']['script']=!0x1);

});
_0x32895c['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x504a5b){
return _0x32895c['globalEval'](_0x504a5b),_0x504a5b;

}
}
});
_0x32895c['ajaxPrefilter']('script',function(_0x13e398){
void 0x0===_0x13e398['cache']&&(_0x13e398['cache']=!0x1);
_0x13e398['crossDomain']&&(_0x13e398['type']='GET');

});
_0x32895c['ajaxTransport']('script',function(_0x5748c0){
if(_0x5748c0['crossDomain']){
var _0x5b782a,_0xc8fe74;
return{
'send':function(_0x304df3,_0x358b75){
_0x5b782a=_0x32895c('<script>')['prop']({
'charset':_0x5748c0['scriptCharset'],'src':_0x5748c0['url']
})['on']('load\x20error',_0xc8fe74=function(_0x488934){
_0x5b782a['remove']();
_0xc8fe74=null;
_0x488934&&_0x358b75('error'===_0x488934['type']?0x194:0xc8,_0x488934['type']);

});
_0x3515da['head']['appendChild'](_0x5b782a[0x0]);

},'abort':function(){
_0xc8fe74&&_0xc8fe74();

}
};

}
});
var _0x365aad=[],_0xcd3f86=/(=)\?(?=&|$)|\?\?/;
_0x32895c['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x5e3700=_0x365aad['pop']()||_0x32895c['expando']+'_'+_0x585f67++;
return this[_0x5e3700]=!0x0,_0x5e3700;

}
});
_0x32895c['ajaxPrefilter']('json\x20jsonp',function(_0x46226f,_0x488b3f,_0x1a362f){
var _0x358481,_0x104ae1,_0x48a9e3,_0x4e8078=!0x1!==_0x46226f['jsonp']&&(_0xcd3f86['test'](_0x46226f['url'])?'url':'string'==typeof _0x46226f['data']&&0x0===(_0x46226f['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0xcd3f86['test'](_0x46226f['data'])&&'data');
if(_0x4e8078||'jsonp'===_0x46226f['dataTypes'][0x0])return _0x358481=_0x46226f['jsonpCallback']=_0x32895c['isFunction'](_0x46226f['jsonpCallback'])?_0x46226f['jsonpCallback']():_0x46226f['jsonpCallback'],_0x4e8078?_0x46226f[_0x4e8078]=_0x46226f[_0x4e8078]['replace'](_0xcd3f86,'$1'+_0x358481):!0x1!==_0x46226f['jsonp']&&(_0x46226f['url']+=(_0x4ac852['test'](_0x46226f['url'])?'&':'?')+_0x46226f['jsonp']+'='+_0x358481),_0x46226f['converters']['script\x20json']=function(){
return _0x48a9e3||_0x32895c['error'](_0x358481+'\x20was\x20not\x20called'),_0x48a9e3[0x0];

},_0x46226f['dataTypes'][0x0]='json',_0x104ae1=_0x5e5e0e[_0x358481],_0x5e5e0e[_0x358481]=function(){
_0x48a9e3=arguments;

},_0x1a362f['always'](function(){
void 0x0===_0x104ae1?_0x32895c(_0x5e5e0e)['removeProp'](_0x358481):_0x5e5e0e[_0x358481]=_0x104ae1;
_0x46226f[_0x358481]&&(_0x46226f['jsonpCallback']=_0x488b3f['jsonpCallback'],_0x365aad['push'](_0x358481));
_0x48a9e3&&_0x32895c['isFunction'](_0x104ae1)&&_0x104ae1(_0x48a9e3[0x0]);
_0x48a9e3=_0x104ae1=void 0x0;

}),'script';

});
var _0x2c347b=_0x24dd19,_0x1d0c3d,_0x34e416=_0x3515da['implementation']['createHTMLDocument']('')['body'];
_0x1d0c3d=(_0x34e416['innerHTML']='<form></form><form></form>',0x2===_0x34e416['childNodes']['length']);
_0x2c347b['createHTMLDocument']=_0x1d0c3d;
_0x32895c['parseHTML']=function(_0x4f1733,_0x2b789c,_0x17d89d){
if('string'!=typeof _0x4f1733)return[];
'boolean'==typeof _0x2b789c&&(_0x17d89d=_0x2b789c,_0x2b789c=!0x1);
var _0x37e44c,_0x1e60db,_0x493e7c;
return _0x2b789c||(_0x24dd19['createHTMLDocument']?(_0x2b789c=_0x3515da['implementation']['createHTMLDocument'](''),_0x37e44c=_0x2b789c['createElement']('base'),_0x37e44c['href']=_0x3515da['location']['href'],_0x2b789c['head']['appendChild'](_0x37e44c)):_0x2b789c=_0x3515da),_0x1e60db=_0x556a15['exec'](_0x4f1733),_0x493e7c=!_0x17d89d&&[],_0x1e60db?[_0x2b789c['createElement'](_0x1e60db[0x1])]:(_0x1e60db=_0x38d2eb([_0x4f1733],_0x2b789c,_0x493e7c),_0x493e7c&&_0x493e7c['length']&&_0x32895c(_0x493e7c)['remove'](),_0x32895c['merge']([],_0x1e60db['childNodes']));

};
_0x32895c['fn']['load']=function(_0x1bd6da,_0x33aa7e,_0x56867f){
var _0x7e5eb5,_0x507108,_0x1fac12,_0x2a190e=this,_0x513140=_0x1bd6da['indexOf']('\x20');
return-0x1<_0x513140&&(_0x7e5eb5=_0x6e2a6(_0x1bd6da['slice'](_0x513140)),_0x1bd6da=_0x1bd6da['slice'](0x0,_0x513140)),_0x32895c['isFunction'](_0x33aa7e)?(_0x56867f=_0x33aa7e,_0x33aa7e=void 0x0):_0x33aa7e&&'object'==typeof _0x33aa7e&&(_0x507108='POST'),0x0<_0x2a190e['length']&&_0x32895c['ajax']({
'url':_0x1bd6da,'type':_0x507108||'GET','dataType':'html','data':_0x33aa7e
})['done'](function(_0x1f26bf){
_0x1fac12=arguments;
_0x2a190e['html'](_0x7e5eb5?_0x32895c('<div>')['append'](_0x32895c['parseHTML'](_0x1f26bf))['find'](_0x7e5eb5):_0x1f26bf);

})['always'](_0x56867f&&function(_0x534d39,_0x3fc9b2){
_0x2a190e['each'](function(){
_0x56867f['apply'](this,_0x1fac12||[_0x534d39['responseText'],_0x3fc9b2,_0x534d39]);

});

}),this;

};
_0x32895c['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x4311c4,_0x38ff36){
_0x32895c['fn'][_0x38ff36]=function(_0x5f2e6a){
return this['on'](_0x38ff36,_0x5f2e6a);

};

});
_0x32895c['expr']['pseudos']['animated']=function(_0xe840b9){
return _0x32895c['grep'](_0x32895c['timers'],function(_0x1a301b){
return _0xe840b9===_0x1a301b['elem'];

})['length'];

};
_0x32895c['offset']={
'setOffset':function(_0x4cdf7a,_0x3f36f1,_0x32e337){
var _0xa1355b,_0x234399,_0x5ad79e,_0x33c257,_0x7a8dea,_0x413e49,_0x4459fc=_0x32895c['css'](_0x4cdf7a,'position'),_0x3eef1d=_0x32895c(_0x4cdf7a),_0x5695bf={

};
'static'===_0x4459fc&&(_0x4cdf7a['style']['position']='relative');
_0x7a8dea=_0x3eef1d['offset']();
_0x5ad79e=_0x32895c['css'](_0x4cdf7a,'top');
_0x413e49=_0x32895c['css'](_0x4cdf7a,'left');
('absolute'===_0x4459fc||'fixed'===_0x4459fc)&&-0x1<(_0x5ad79e+_0x413e49)['indexOf']('auto')?(_0xa1355b=_0x3eef1d['position'](),_0x33c257=_0xa1355b['top'],_0x234399=_0xa1355b['left']):(_0x33c257=parseFloat(_0x5ad79e)||0x0,_0x234399=parseFloat(_0x413e49)||0x0);
_0x32895c['isFunction'](_0x3f36f1)&&(_0x3f36f1=_0x3f36f1['call'](_0x4cdf7a,_0x32e337,_0x32895c['extend']({

},_0x7a8dea)));
null!=_0x3f36f1['top']&&(_0x5695bf['top']=_0x3f36f1['top']-_0x7a8dea['top']+_0x33c257);
null!=_0x3f36f1['left']&&(_0x5695bf['left']=_0x3f36f1['left']-_0x7a8dea['left']+_0x234399);
'using'in _0x3f36f1?_0x3f36f1['using']['call'](_0x4cdf7a,_0x5695bf):_0x3eef1d['css'](_0x5695bf);

}
};
_0x32895c['fn']['extend']({
'offset':function(_0x55f5ff){
if(arguments['length'])return void 0x0===_0x55f5ff?this:this['each'](function(_0x1bb895){
_0x32895c['offset']['setOffset'](this,_0x55f5ff,_0x1bb895);

});
var _0x4474f4,_0x592c89,_0x167aab,_0x57d227,_0x14b2c3=this[0x0];
if(_0x14b2c3)return _0x14b2c3['getClientRects']()['length']?(_0x167aab=_0x14b2c3['getBoundingClientRect'](),_0x4474f4=_0x14b2c3['ownerDocument'],_0x592c89=_0x4474f4['documentElement'],_0x57d227=_0x4474f4['defaultView'],{
'top':_0x167aab['top']+_0x57d227['pageYOffset']-_0x592c89['clientTop'],'left':_0x167aab['left']+_0x57d227['pageXOffset']-_0x592c89['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x134b0a,_0x34b728,_0x49cc77=this[0x0],_0x4b7e91={
'top':0x0,'left':0x0
};
return'fixed'===_0x32895c['css'](_0x49cc77,'position')?_0x34b728=_0x49cc77['getBoundingClientRect']():(_0x134b0a=this['offsetParent'](),_0x34b728=this['offset'](),_0x2ecdb4(_0x134b0a[0x0],'html')||(_0x4b7e91=_0x134b0a['offset']()),_0x4b7e91={
'top':_0x4b7e91['top']+_0x32895c['css'](_0x134b0a[0x0],'borderTopWidth',!0x0),'left':_0x4b7e91['left']+_0x32895c['css'](_0x134b0a[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x34b728['top']-_0x4b7e91['top']-_0x32895c['css'](_0x49cc77,'marginTop',!0x0),'left':_0x34b728['left']-_0x4b7e91['left']-_0x32895c['css'](_0x49cc77,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x149c4d=this['offsetParent'];
_0x149c4d&&'static'===_0x32895c['css'](_0x149c4d,'position');
)_0x149c4d=_0x149c4d['offsetParent'];
return _0x149c4d||_0x319260;

});

}
});
_0x32895c['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x361a1d,_0x42e671){
var _0x217ff3='pageYOffset'===_0x42e671;
_0x32895c['fn'][_0x361a1d]=function(_0x44262f){
return _0x570a27(this,function(_0x425d22,_0xd0a80f,_0x283d7a){
var _0x18f5d1;
return _0x32895c['isWindow'](_0x425d22)?_0x18f5d1=_0x425d22:0x9===_0x425d22['nodeType']&&(_0x18f5d1=_0x425d22['defaultView']),void 0x0===_0x283d7a?_0x18f5d1?_0x18f5d1[_0x42e671]:_0x425d22[_0xd0a80f]:void(_0x18f5d1?_0x18f5d1['scrollTo'](_0x217ff3?_0x18f5d1['pageXOffset']:_0x283d7a,_0x217ff3?_0x283d7a:_0x18f5d1['pageYOffset']):_0x425d22[_0xd0a80f]=_0x283d7a);

},_0x361a1d,_0x44262f,arguments['length']);

};

});
_0x32895c['each'](['top','left'],function(_0x3c3a55,_0x3efdf5){
_0x32895c['cssHooks'][_0x3efdf5]=_0x1473ad(_0x24dd19['pixelPosition'],function(_0x1215b7,_0x1b120d){
if(_0x1b120d)return _0x1b120d=_0x36e84a(_0x1215b7,_0x3efdf5),_0x274af5['test'](_0x1b120d)?_0x32895c(_0x1215b7)['position']()[_0x3efdf5]+'px':_0x1b120d;

});

});
_0x32895c['each']({
'Height':'height','Width':'width'
},function(_0xe735a9,_0x2fa3b7){
_0x32895c['each']({
'padding':'inner'+_0xe735a9,'content':_0x2fa3b7,'':'outer'+_0xe735a9
},function(_0x5e8fec,_0x32cbda){
_0x32895c['fn'][_0x32cbda]=function(_0x4080bb,_0x1da972){
var _0xa35d70=arguments['length']&&(_0x5e8fec||'boolean'!=typeof _0x4080bb),_0x3424cc=_0x5e8fec||(!0x0===_0x4080bb||!0x0===_0x1da972?'margin':'border');
return _0x570a27(this,function(_0xdae207,_0x21ca26,_0x42a0bd){
var _0x2c6fd2;
return _0x32895c['isWindow'](_0xdae207)?0x0===_0x32cbda['indexOf']('outer')?_0xdae207['inner'+_0xe735a9]:_0xdae207['document']['documentElement']['client'+_0xe735a9]:0x9===_0xdae207['nodeType']?(_0x2c6fd2=_0xdae207['documentElement'],Math['max'](_0xdae207['body']['scroll'+_0xe735a9],_0x2c6fd2['scroll'+_0xe735a9],_0xdae207['body']['offset'+_0xe735a9],_0x2c6fd2['offset'+_0xe735a9],_0x2c6fd2['client'+_0xe735a9])):void 0x0===_0x42a0bd?_0x32895c['css'](_0xdae207,_0x21ca26,_0x3424cc):_0x32895c['style'](_0xdae207,_0x21ca26,_0x42a0bd,_0x3424cc);

},_0x2fa3b7,_0xa35d70?_0x4080bb:void 0x0,_0xa35d70);

};

});

});
_0x32895c['fn']['extend']({
'bind':function(_0x24f27c,_0x6253fc,_0x25a138){
return this['on'](_0x24f27c,null,_0x6253fc,_0x25a138);

},'unbind':function(_0x38584f,_0xcf38b7){
return this['off'](_0x38584f,null,_0xcf38b7);

},'delegate':function(_0x3b0af6,_0x298424,_0x1a11d8,_0x3465c3){
return this['on'](_0x298424,_0x3b0af6,_0x1a11d8,_0x3465c3);

},'undelegate':function(_0x18b81f,_0x1a82e7,_0xe797e8){
return 0x1===arguments['length']?this['off'](_0x18b81f,'**'):this['off'](_0x1a82e7,_0x18b81f||'**',_0xe797e8);

}
});
_0x32895c['holdReady']=function(_0x179ff4){
_0x179ff4?_0x32895c['readyWait']++:_0x32895c['ready'](!0x0);

};
_0x32895c['isArray']=Array['isArray'];
_0x32895c['parseJSON']=JSON['parse'];
_0x32895c['nodeName']=_0x2ecdb4;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x32895c;

});
var _0x32a3b1=_0x5e5e0e['jQuery'],_0x52d2cf=_0x5e5e0e['$'];
return _0x32895c['noConflict']=function(_0x2bc2d5){
return _0x5e5e0e['$']===_0x32895c&&(_0x5e5e0e['$']=_0x52d2cf),_0x2bc2d5&&_0x5e5e0e['jQuery']===_0x32895c&&(_0x5e5e0e['jQuery']=_0x32a3b1),_0x32895c;

},_0x3faaf3||(_0x5e5e0e['jQuery']=_0x5e5e0e['$']=_0x32895c),_0x32895c;

});
function getInternetExplorerVersion(){
var _0x5e002b=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x5e002b=parseFloat(RegExp['$1']));
return _0x5e002b;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5cd8b3){
for(var _0x1e704a=window['location']['search']['substring'](0x1)['split']('&'),_0x43eaea=0x0;
_0x43eaea<_0x1e704a['length'];
_0x43eaea++){
var _0x25e947=_0x1e704a[_0x43eaea]['split']('=');
if(decodeURIComponent(_0x25e947[0x0])==_0x5cd8b3)return decodeURIComponent(_0x25e947[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x590673,_0x4250ed){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x4250ed||null;
this['settings']={

};
for(var _0x41a6ce in this['defaults'])this['settings'][_0x41a6ce]=this['defaults'][_0x41a6ce];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x590673))for(var _0x555521 in _0x590673)this['settings'][_0x555521]=_0x590673[_0x555521];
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
var _0x1df22e=this,_0xac676f=this['settings'],_0x507898={

},_0x5a382c;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x507898=jukebox['Manager']['features']);
if(!0x0===_0x507898['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x3e9fb8=function(_0x6008c7){
_0x1df22e['__addToManager'](_0x6008c7);

};
this['context']['addEventListener']('canplaythrough',_0x3e9fb8,!0x0);
window['setTimeout'](function(){
_0x1df22e['context']['removeEventListener']('canplaythrough',_0x3e9fb8,!0x0);
_0x3e9fb8('timeout');

},_0xac676f['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x5a382c in this['HTML5API'])this[_0x5a382c]=this['HTML5API'][_0x5a382c];
0x1<_0x507898['channels']?!0x0===_0xac676f['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0xac676f['spritemap'][_0xac676f['autoplay']]&&this['play'](_0xac676f['autoplay']):0x1===_0x507898['channels']&&void 0x0!==_0xac676f['spritemap'][_0xac676f['autoplay']]&&(this['backgroundMusic']=_0xac676f['spritemap'][_0xac676f['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0xac676f['autoplay']));
0x1==_0x507898['channels']&&!0x0!==_0xac676f['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x1df22e['isPlaying']&&(_0x1df22e['pause'](),_0x1df22e['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x1df22e['__wasAutoPaused']&&(_0x1df22e['resume'](),delete _0x1df22e['_wasAutoPaused']);

}));

}else if(!0x0===_0x507898['flashaudio']){
for(_0x5a382c in this['FLASHAPI'])this[_0x5a382c]=this['FLASHAPI'][_0x5a382c];
_0x507898=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0xac676f['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x507898);
!0x0===_0xac676f['autoplay']?this['play'](0x0):_0xac676f['spritemap'][_0xac676f['autoplay']]&&this['play'](_0xac676f['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x5ad6e4){
var _0x5d5389,_0x711e51=this['settings']['flashMediaElement'],_0x59ec81,_0x18edcb={
'flashvars':_0x5ad6e4['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x5d5389=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5d5389);
var _0x43f0af=document['createElement']('object');
_0x43f0af['id']='jukebox-flashstream-'+this['id'];
_0x43f0af['setAttribute']('type','application/x-shockwave-flash');
_0x43f0af['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x43f0af['setAttribute']('width','0');
_0x43f0af['setAttribute']('height','0');
_0x18edcb['movie']=_0x711e51+'?x='+(Date['now']?Date['now']():+new Date());
_0x18edcb['flashvars']=_0x5ad6e4['join']('&amp;
');
for(_0x59ec81 in _0x18edcb)_0x5ad6e4=document['createElement']('param'),_0x5ad6e4['setAttribute']('name',_0x59ec81),_0x5ad6e4['setAttribute']('value',_0x18edcb[_0x59ec81]),_0x43f0af['appendChild'](_0x5ad6e4);
_0x5d5389['outerHTML']=_0x43f0af['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x5d5389=document['createElement']('embed');
_0x5d5389['id']='jukebox-flashstream-'+this['id'];
_0x5d5389['setAttribute']('type','application/x-shockwave-flash');
_0x5d5389['setAttribute']('width','100');
_0x5d5389['setAttribute']('height','100');
_0x18edcb['play']=!0x1;
_0x18edcb['loop']=!0x1;
_0x18edcb['src']=_0x711e51+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x59ec81 in _0x18edcb)_0x5d5389['setAttribute'](_0x59ec81,_0x18edcb[_0x59ec81]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5d5389);
this['context']=_0x5d5389;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x4df446=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x4df446,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x4df446-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x28fd06,_0x32261d){
if(null!==this['isPlaying']&&!0x0!==_0x32261d)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x28fd06,this['id']);
else{
var _0x2cdfb4=this['settings']['spritemap'],_0x11b401;
if(void 0x0!==_0x2cdfb4[_0x28fd06])_0x11b401=_0x2cdfb4[_0x28fd06]['start'];
else if('number'===typeof _0x28fd06){
_0x11b401=_0x28fd06;
for(var _0x4fd5aa in _0x2cdfb4)if(_0x11b401>=_0x2cdfb4[_0x4fd5aa]['start']&&_0x11b401<=_0x2cdfb4[_0x4fd5aa]['end']){
_0x28fd06=_0x4fd5aa;
break;

}
}void 0x0!==_0x11b401&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x2cdfb4[_0x28fd06])&&(this['isPlaying']=this['settings']['spritemap'][_0x28fd06],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x11b401));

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

},'resume':function(_0x2ccc9f){
_0x2ccc9f='number'===typeof _0x2ccc9f?_0x2ccc9f:this['__lastPosition'];
if(null!==_0x2ccc9f)return this['play'](_0x2ccc9f),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x2cff3e){
this['context']['volume']=_0x2cff3e;
return 0.0001>Math['abs'](this['context']['volume']-_0x2cff3e)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x1ce44d){
try{
return this['context']['currentTime']=_0x1ce44d,!0x0;

}catch(_0x372e31){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x4052a1){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x4052a1),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0xa37f85){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0xa37f85):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x569830){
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
for(var _0x3a056d in this['defaults'])this['settings'][_0x3a056d]=this['defaults'][_0x3a056d];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x569830))for(var _0x4d447a in _0x569830)this['settings'][_0x4d447a]=_0x569830[_0x4d447a];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x29c014=window['Audio']&&new Audio();
if(_0x29c014&&_0x29c014['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x66757f=[{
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
}],_0x24cb43,_0x2c724a,_0x260d08=0x0,_0x299d4a=_0x66757f['length'];
_0x260d08<_0x299d4a;
_0x260d08++)if(_0x2c724a=_0x66757f[_0x260d08]['e'],_0x66757f[_0x260d08]['m']['length']&&'object'===typeof _0x66757f[_0x260d08]['m'])for(var _0x1928b5=0x0,_0x442b80=_0x66757f[_0x260d08]['m']['length'];
_0x1928b5<_0x442b80;
_0x1928b5++)if(_0x24cb43=_0x66757f[_0x260d08]['m'][_0x1928b5],''!==_0x29c014['canPlayType'](_0x24cb43)){
this['codecs'][_0x2c724a]=_0x24cb43;
break;

}else this['codecs'][_0x2c724a]||(this['codecs'][_0x2c724a]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x29c014['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x29c014['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x54b801){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x1233a9){
return this['__players']&&void 0x0!==this['__players'][_0x1233a9]?this['__players'][_0x1233a9]:null;

},'__getClone':function(_0x455150,_0x5be292){
for(var _0x2be675 in this['__clones']){
var _0x24468b=this['__clones'][_0x2be675];
if(null===_0x24468b['isPlaying']&&_0x24468b['origin']===_0x455150)return _0x24468b;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5be292)){
_0x2be675={

};
for(var _0x9e841c in _0x5be292)_0x2be675[_0x9e841c]=_0x5be292[_0x9e841c];
_0x2be675['autoplay']=!0x1;
_0x9e841c=new jukebox['Player'](_0x2be675,_0x455150);
_0x9e841c['isClone']=!0x0;
_0x9e841c['wasReady']=!0x1;
return this['__clones'][_0x9e841c['id']]=_0x9e841c;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x44021a=this['__queue'][0x0],_0x3ed2af=this['__getPlayerById'](_0x44021a['origin']);
if(null!==_0x3ed2af){
var _0x5e8e7a=this['__getClone'](_0x44021a['origin'],_0x3ed2af['settings']);
null!==_0x5e8e7a&&(!0x0===this['features']['volume']&&(_0x3ed2af=this['__players'][_0x44021a['origin']])&&_0x5e8e7a['setVolume'](_0x3ed2af['getVolume']()),this['add'](_0x5e8e7a),_0x5e8e7a['play'](_0x44021a['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x5e8e7a in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x44021a=this['__queue'][0x0],_0x3ed2af=this['__getPlayerById'](_0x44021a['origin']),null!==_0x3ed2af&&_0x3ed2af['play'](_0x44021a['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x44021a=this['__players'][_0x5e8e7a],_0x3ed2af=_0x44021a['getCurrentTime']()||0x0,_0x44021a['isPlaying']&&!0x1===_0x44021a['wasReady']?_0x44021a['wasReady']=_0x44021a['setCurrentTime'](_0x44021a['isPlaying']['start']):_0x44021a['isPlaying']&&!0x0===_0x44021a['wasReady']?_0x3ed2af>_0x44021a['isPlaying']['end']&&(!0x0===_0x44021a['isPlaying']['loop']?_0x44021a['play'](_0x44021a['isPlaying']['start'],!0x0):_0x44021a['stop']()):_0x44021a['isClone']&&null===_0x44021a['isPlaying']?this['remove'](_0x44021a):void 0x0!==_0x44021a['backgroundMusic']&&null===_0x44021a['isPlaying']&&_0x3ed2af>_0x44021a['backgroundMusic']['end']&&_0x44021a['backgroundHackForiOS']();

},'getPlayableResource':function(_0x17f576){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x17f576)&&(_0x17f576=[_0x17f576]);
for(var _0x3a4bc5=0x0,_0x3d1cf5=_0x17f576['length'];
_0x3a4bc5<_0x3d1cf5;
_0x3a4bc5++){
var _0x33d1f1=_0x17f576[_0x3a4bc5],_0x350cfc=_0x33d1f1['match'](/\.([^\.]*)$/)[0x1];
if(_0x350cfc&&this['codecs'][_0x350cfc])return _0x33d1f1;

}return null;

},'add':function(_0x40b944){
return _0x40b944 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x40b944['id']]?(this['__playersLength']++,this['__players'][_0x40b944['id']]=_0x40b944,!0x0):!0x1;

},'remove':function(_0x4903ed){
return _0x4903ed instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x4903ed['id']]?(this['__playersLength']--,delete this['__players'][_0x4903ed['id']],!0x0):!0x1;

},'addToQueue':function(_0x58e82d,_0xc64816){
return('string'===typeof _0x58e82d||'number'===typeof _0x58e82d)&&void 0x0!==this['__players'][_0xc64816]?(this['__queue']['push']({
'pointer':_0x58e82d,'origin':_0xc64816
}),!0x0):!0x1;

}
};
(function(){
var _0x44b0bc=function(){
var _0x2a5c84=!![];
return function(_0x3c6f96,_0x156cf2){
var _0x2ded42=_0x2a5c84?function(){
if(_0x156cf2){
var _0x4e8a5f=_0x156cf2['apply'](_0x3c6f96,arguments);
_0x156cf2=null;
return _0x4e8a5f;

}
}:function(){

};
_0x2a5c84=![];
return _0x2ded42;

};

}();
var _0x400343=_0x44b0bc(this,function(){
var _0x580f7a=function(){

};
var _0x2a75f8;
try{
var _0x33e599=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x2a75f8=_0x33e599();

}catch(_0x144cec){
_0x2a75f8=window;

}if(!_0x2a75f8['console']){
_0x2a75f8['console']=function(_0x5ba1b3){
var _0x12f1b6={

};
_0x12f1b6['log']=_0x5ba1b3;
_0x12f1b6['warn']=_0x5ba1b3;
_0x12f1b6['debug']=_0x5ba1b3;
_0x12f1b6['info']=_0x5ba1b3;
_0x12f1b6['error']=_0x5ba1b3;
_0x12f1b6['exception']=_0x5ba1b3;
_0x12f1b6['table']=_0x5ba1b3;
_0x12f1b6['trace']=_0x5ba1b3;
return _0x12f1b6;

}(_0x580f7a);

}else{
_0x2a75f8['console']['log']=_0x580f7a;
_0x2a75f8['console']['warn']=_0x580f7a;
_0x2a75f8['console']['debug']=_0x580f7a;
_0x2a75f8['console']['info']=_0x580f7a;
_0x2a75f8['console']['error']=_0x580f7a;
_0x2a75f8['console']['exception']=_0x580f7a;
_0x2a75f8['console']['table']=_0x580f7a;
_0x2a75f8['console']['trace']=_0x580f7a;

}
});
_0x400343();
var _0x4b4258=function(){
this['init']();

};
_0x4b4258['prototype']={
'init':function(){
var _0x3c51d8=this||_0x5cbdd1;
_0x3c51d8['_counter']=0x3e8;
_0x3c51d8['_codecs']={

};
_0x3c51d8['_howls']=[];
_0x3c51d8['_muted']=!0x1;
_0x3c51d8['_volume']=0x1;
_0x3c51d8['_canPlayEvent']='canplaythrough';
_0x3c51d8['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x3c51d8['masterGain']=null;
_0x3c51d8['noAudio']=!0x1;
_0x3c51d8['usingWebAudio']=!0x0;
_0x3c51d8['autoSuspend']=!0x0;
_0x3c51d8['ctx']=null;
_0x3c51d8['mobileAutoEnable']=!0x0;
_0x3c51d8['_setup']();
return _0x3c51d8;

},'volume':function(_0x361ffc){
var _0x34776f=this||_0x5cbdd1;
_0x361ffc=parseFloat(_0x361ffc);
_0x34776f['ctx']||_0x564431();
if('undefined'!==typeof _0x361ffc&&0x0<=_0x361ffc&&0x1>=_0x361ffc){
_0x34776f['_volume']=_0x361ffc;
if(_0x34776f['_muted'])return _0x34776f;
_0x34776f['usingWebAudio']&&_0x34776f['masterGain']['gain']['setValueAtTime'](_0x361ffc,_0x5cbdd1['ctx']['currentTime']);
for(var _0x6334e1=0x0;
_0x6334e1<_0x34776f['_howls']['length'];
_0x6334e1++)if(!_0x34776f['_howls'][_0x6334e1]['_webAudio'])for(var _0x97414e=_0x34776f['_howls'][_0x6334e1]['_getSoundIds'](),_0x502857=0x0;
_0x502857<_0x97414e['length'];
_0x502857++){
var _0x58e639=_0x34776f['_howls'][_0x6334e1]['_soundById'](_0x97414e[_0x502857]);
_0x58e639&&_0x58e639['_node']&&(_0x58e639['_node']['volume']=_0x58e639['_volume']*_0x361ffc);

}return _0x34776f;

}return _0x34776f['_volume'];

},'mute':function(_0x1cd5af){
var _0x417322=this||_0x5cbdd1;
_0x417322['ctx']||_0x564431();
_0x417322['_muted']=_0x1cd5af;
_0x417322['usingWebAudio']&&_0x417322['masterGain']['gain']['setValueAtTime'](_0x1cd5af?0x0:_0x417322['_volume'],_0x5cbdd1['ctx']['currentTime']);
for(var _0x45fcc3=0x0;
_0x45fcc3<_0x417322['_howls']['length'];
_0x45fcc3++)if(!_0x417322['_howls'][_0x45fcc3]['_webAudio'])for(var _0x532be5=_0x417322['_howls'][_0x45fcc3]['_getSoundIds'](),_0x2c310d=0x0;
_0x2c310d<_0x532be5['length'];
_0x2c310d++){
var _0x19b3cd=_0x417322['_howls'][_0x45fcc3]['_soundById'](_0x532be5[_0x2c310d]);
_0x19b3cd&&_0x19b3cd['_node']&&(_0x19b3cd['_node']['muted']=_0x1cd5af?!0x0:_0x19b3cd['_muted']);

}return _0x417322;

},'unload':function(){
for(var _0x3452a1=this||_0x5cbdd1,_0x302622=_0x3452a1['_howls']['length']-0x1;
0x0<=_0x302622;
_0x302622--)_0x3452a1['_howls'][_0x302622]['unload']();
_0x3452a1['usingWebAudio']&&_0x3452a1['ctx']&&'undefined'!==typeof _0x3452a1['ctx']['close']&&(_0x3452a1['ctx']['close'](),_0x3452a1['ctx']=null,_0x564431());
return _0x3452a1;

},'codecs':function(_0xccc653){
return(this||_0x5cbdd1)['_codecs'][_0xccc653['replace'](/^x-/,'')];

},'_setup':function(){
var _0x668888=this||_0x5cbdd1;
_0x668888['state']=_0x668888['ctx']?_0x668888['ctx']['state']||'running':'running';
_0x668888['_autoSuspend']();
if(!_0x668888['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x472a52=new Audio();
'undefined'===typeof _0x472a52['oncanplaythrough']&&(_0x668888['_canPlayEvent']='canplay');

}catch(_0x1f826d){
_0x668888['noAudio']=!0x0;

}else _0x668888['noAudio']=!0x0;
try{
_0x472a52=new Audio(),_0x472a52['muted']&&(_0x668888['noAudio']=!0x0);

}catch(_0x79d23d){

}_0x668888['noAudio']||_0x668888['_setupCodecs']();
return _0x668888;

},'_setupCodecs':function(){
var _0x90a6a=this||_0x5cbdd1,_0x4bb304=null;
try{
_0x4bb304='undefined'!==typeof Audio?new Audio():null;

}catch(_0x309bb5){
return _0x90a6a;

}if(!_0x4bb304||'function'!==typeof _0x4bb304['canPlayType'])return _0x90a6a;
var _0x2d8f4a=_0x4bb304['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x1e9d17=_0x90a6a['_navigator']&&_0x90a6a['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x1e9d17=_0x1e9d17&&0x21>parseInt(_0x1e9d17[0x0]['split']('/')[0x1],0xa);
_0x90a6a['_codecs']={
'mp3':!(_0x1e9d17||!_0x2d8f4a&&!_0x4bb304['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2d8f4a,'opus':!!_0x4bb304['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4bb304['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4bb304['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4bb304['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4bb304['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4bb304['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4bb304['canPlayType']('audio/x-m4a;
')||_0x4bb304['canPlayType']('audio/m4a;
')||_0x4bb304['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4bb304['canPlayType']('audio/x-mp4;
')||_0x4bb304['canPlayType']('audio/mp4;
')||_0x4bb304['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4bb304['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4bb304['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4bb304['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4bb304['canPlayType']('audio/x-flac;
')||_0x4bb304['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x90a6a;

},'_enableMobileAudio':function(){
var _0x21414f=this||_0x5cbdd1,_0x2a3fe0=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi|Chrome/i['test'](_0x21414f['_navigator']&&_0x21414f['_navigator']['userAgent']);
if(!_0x21414f['_mobileEnabled']&&_0x21414f['ctx']&&_0x2a3fe0){
_0x21414f['_mobileEnabled']=!0x1;
_0x21414f['mobileAutoEnable']=!0x1;
!_0x21414f['_mobileUnloaded']&&0xac44!==_0x21414f['ctx']['sampleRate']&&(_0x21414f['_mobileUnloaded']=!0x0,_0x21414f['unload']());
_0x21414f['_scratchBuffer']=_0x21414f['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x5136d4=function(){
_0x5cbdd1['_autoResume']();
var _0x5ad4a4=_0x21414f['ctx']['createBufferSource']();
_0x5ad4a4['buffer']=_0x21414f['_scratchBuffer'];
_0x5ad4a4['connect'](_0x21414f['ctx']['destination']);
'undefined'===typeof _0x5ad4a4['start']?_0x5ad4a4['noteOn'](0x0):_0x5ad4a4['start'](0x0);
'function'===typeof _0x21414f['ctx']['resume']&&_0x21414f['ctx']['resume']();
_0x5ad4a4['onended']=function(){
_0x5ad4a4['disconnect'](0x0);
_0x21414f['_mobileEnabled']=!0x0;
document['removeEventListener']('touchstart',_0x5136d4,!0x0);
document['removeEventListener']('touchend',_0x5136d4,!0x0);
document['removeEventListener']('click',_0x5136d4,!0x0);
for(var _0x3bf483=0x0;
_0x3bf483<_0x21414f['_howls']['length'];
_0x3bf483++)_0x21414f['_howls'][_0x3bf483]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x5136d4,!0x0);
document['addEventListener']('touchend',_0x5136d4,!0x0);
document['addEventListener']('click',_0x5136d4,!0x0);
return _0x21414f;

}
},'_autoSuspend':function(){
var _0x580edf=this;
if(_0x580edf['autoSuspend']&&_0x580edf['ctx']&&'undefined'!==typeof _0x580edf['ctx']['suspend']&&_0x5cbdd1['usingWebAudio']){
for(var _0x5bd266=0x0;
_0x5bd266<_0x580edf['_howls']['length'];
_0x5bd266++)if(_0x580edf['_howls'][_0x5bd266]['_webAudio'])for(var _0x164041=0x0;
_0x164041<_0x580edf['_howls'][_0x5bd266]['_sounds']['length'];
_0x164041++)if(!_0x580edf['_howls'][_0x5bd266]['_sounds'][_0x164041]['_paused'])return _0x580edf;
_0x580edf['_suspendTimer']&&clearTimeout(_0x580edf['_suspendTimer']);
_0x580edf['_suspendTimer']=setTimeout(function(){
_0x580edf['autoSuspend']&&(_0x580edf['_suspendTimer']=null,_0x580edf['state']='suspending',_0x580edf['ctx']['suspend']()['then'](function(){
_0x580edf['state']='suspended';
_0x580edf['_resumeAfterSuspend']&&(delete _0x580edf['_resumeAfterSuspend'],_0x580edf['_autoResume']());

}));

},0x7530);
return _0x580edf;

}
},'_autoResume':function(){
var _0x108245=this;
if(_0x108245['ctx']&&'undefined'!==typeof _0x108245['ctx']['resume']&&_0x5cbdd1['usingWebAudio'])return'running'===_0x108245['state']&&_0x108245['_suspendTimer']?(clearTimeout(_0x108245['_suspendTimer']),_0x108245['_suspendTimer']=null):'suspended'===_0x108245['state']?(_0x108245['ctx']['resume']()['then'](function(){
_0x108245['state']='running';
for(var _0x1d2369=0x0;
_0x1d2369<_0x108245['_howls']['length'];
_0x1d2369++)_0x108245['_howls'][_0x1d2369]['_emit']('resume');

}),_0x108245['_suspendTimer']&&(clearTimeout(_0x108245['_suspendTimer']),_0x108245['_suspendTimer']=null)):'suspending'===_0x108245['state']&&(_0x108245['_resumeAfterSuspend']=!0x0),_0x108245;

}
};
var _0x5cbdd1=new _0x4b4258(),_0x28ebaf=function(_0x40b5ef){
!_0x40b5ef['src']||0x0===_0x40b5ef['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x40b5ef);

};
_0x28ebaf['prototype']={
'init':function(_0x15b535){
var _0x4b28d8=this;
_0x5cbdd1['ctx']||_0x564431();
_0x4b28d8['_autoplay']=_0x15b535['autoplay']||!0x1;
_0x4b28d8['_format']='string'!==typeof _0x15b535['format']?_0x15b535['format']:[_0x15b535['format']];
_0x4b28d8['_html5']=_0x15b535['html5']||!0x1;
_0x4b28d8['_muted']=_0x15b535['mute']||!0x1;
_0x4b28d8['_loop']=_0x15b535['loop']||!0x1;
_0x4b28d8['_pool']=_0x15b535['pool']||0x5;
_0x4b28d8['_preload']='boolean'===typeof _0x15b535['preload']?_0x15b535['preload']:!0x0;
_0x4b28d8['_rate']=_0x15b535['rate']||0x1;
_0x4b28d8['_sprite']=_0x15b535['sprite']||{

};
_0x4b28d8['_src']='string'!==typeof _0x15b535['src']?_0x15b535['src']:[_0x15b535['src']];
_0x4b28d8['_volume']=void 0x0!==_0x15b535['volume']?_0x15b535['volume']:0x1;
_0x4b28d8['_xhrWithCredentials']=_0x15b535['xhrWithCredentials']||!0x1;
_0x4b28d8['_duration']=0x0;
_0x4b28d8['_state']='unloaded';
_0x4b28d8['_sounds']=[];
_0x4b28d8['_endTimers']={

};
_0x4b28d8['_queue']=[];
_0x4b28d8['_playLock']=!0x1;
_0x4b28d8['_onend']=_0x15b535['onend']?[{
'fn':_0x15b535['onend']
}]:[];
_0x4b28d8['_onfade']=_0x15b535['onfade']?[{
'fn':_0x15b535['onfade']
}]:[];
_0x4b28d8['_onload']=_0x15b535['onload']?[{
'fn':_0x15b535['onload']
}]:[];
_0x4b28d8['_onloaderror']=_0x15b535['onloaderror']?[{
'fn':_0x15b535['onloaderror']
}]:[];
_0x4b28d8['_onplayerror']=_0x15b535['onplayerror']?[{
'fn':_0x15b535['onplayerror']
}]:[];
_0x4b28d8['_onpause']=_0x15b535['onpause']?[{
'fn':_0x15b535['onpause']
}]:[];
_0x4b28d8['_onplay']=_0x15b535['onplay']?[{
'fn':_0x15b535['onplay']
}]:[];
_0x4b28d8['_onstop']=_0x15b535['onstop']?[{
'fn':_0x15b535['onstop']
}]:[];
_0x4b28d8['_onmute']=_0x15b535['onmute']?[{
'fn':_0x15b535['onmute']
}]:[];
_0x4b28d8['_onvolume']=_0x15b535['onvolume']?[{
'fn':_0x15b535['onvolume']
}]:[];
_0x4b28d8['_onrate']=_0x15b535['onrate']?[{
'fn':_0x15b535['onrate']
}]:[];
_0x4b28d8['_onseek']=_0x15b535['onseek']?[{
'fn':_0x15b535['onseek']
}]:[];
_0x4b28d8['_onunlock']=_0x15b535['onunlock']?[{
'fn':_0x15b535['onunlock']
}]:[];
_0x4b28d8['_onresume']=[];
_0x4b28d8['_webAudio']=_0x5cbdd1['usingWebAudio']&&!_0x4b28d8['_html5'];
'undefined'!==typeof _0x5cbdd1['ctx']&&_0x5cbdd1['ctx']&&_0x5cbdd1['mobileAutoEnable']&&_0x5cbdd1['_enableMobileAudio']();
_0x5cbdd1['_howls']['push'](_0x4b28d8);
_0x4b28d8['_autoplay']&&_0x4b28d8['_queue']['push']({
'event':'play','action':function(){
_0x4b28d8['play']();

}
});
_0x4b28d8['_preload']&&_0x4b28d8['load']();
return _0x4b28d8;

},'load':function(){
var _0x2c0e26=null;
if(_0x5cbdd1['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x5227b5=0x0;
_0x5227b5<this['_src']['length'];
_0x5227b5++){
var _0x9103fc,_0x3ec977;
if(this['_format']&&this['_format'][_0x5227b5])_0x9103fc=this['_format'][_0x5227b5];
else{
_0x3ec977=this['_src'][_0x5227b5];
if('string'!==typeof _0x3ec977){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x9103fc=/^data:audio\/([^;
,]+);
/i['exec'](_0x3ec977))||(_0x9103fc=/\.([^.]+)$/['exec'](_0x3ec977['split']('?',0x1)[0x0]));
_0x9103fc&&(_0x9103fc=_0x9103fc[0x1]['toLowerCase']());

}_0x9103fc||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x9103fc&&_0x5cbdd1['codecs'](_0x9103fc)){
_0x2c0e26=this['_src'][_0x5227b5];
break;

}
}if(_0x2c0e26){
this['_src']=_0x2c0e26;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x2c0e26['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x5beba1(this);
if(this['_webAudio']){
var _0x55e48f=this,_0x2cf55f=_0x55e48f['_src'];
if(_0x2ce40b[_0x2cf55f])_0x55e48f['_duration']=_0x2ce40b[_0x2cf55f]['duration'],_0x11117a(_0x55e48f);
else if(/^data:[^;
]+;
base64,/['test'](_0x2cf55f)){
_0x2c0e26=atob(_0x2cf55f['split'](',')[0x1]);
_0x5227b5=new Uint8Array(_0x2c0e26['length']);
for(_0x9103fc=0x0;
_0x9103fc<_0x2c0e26['length'];
++_0x9103fc)_0x5227b5[_0x9103fc]=_0x2c0e26['charModeAt'](_0x9103fc);
_0x1e250d(_0x5227b5['buffer'],_0x55e48f);

}else{
var _0x55192a=new XMLHttpRequest();
_0x55192a['open']('GET',_0x2cf55f,!0x0);
_0x55192a['withCredentials']=_0x55e48f['_xhrWithCredentials'];
_0x55192a['responseType']='arraybuffer';
_0x55192a['onload']=function(){
var _0x704a74=(_0x55192a['status']+'')[0x0];
'0'!==_0x704a74&&'2'!==_0x704a74&&'3'!==_0x704a74?_0x55e48f['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x55192a['status']+'.'):_0x1e250d(_0x55192a['response'],_0x55e48f);

};
_0x55192a['onerror']=function(){
_0x55e48f['_webAudio']&&(_0x55e48f['_html5']=!0x0,_0x55e48f['_webAudio']=!0x1,_0x55e48f['_sounds']=[],delete _0x2ce40b[_0x2cf55f],_0x55e48f['load']());

};
try{
_0x55192a['send']();

}catch(_0x493c19){
_0x55192a['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x3c8344,_0x2f1a99){
var _0x1b872c=this,_0x3cfb5c=null;
if('number'===typeof _0x3c8344)_0x3cfb5c=_0x3c8344,_0x3c8344=null;
else{
if('string'===typeof _0x3c8344&&'loaded'===_0x1b872c['_state']&&!_0x1b872c['_sprite'][_0x3c8344])return null;
if('undefined'===typeof _0x3c8344){
_0x3c8344='__default';
for(var _0x1cbc67=0x0,_0x33de97=0x0;
_0x33de97<_0x1b872c['_sounds']['length'];
_0x33de97++)_0x1b872c['_sounds'][_0x33de97]['_paused']&&!_0x1b872c['_sounds'][_0x33de97]['_ended']&&(_0x1cbc67++,_0x3cfb5c=_0x1b872c['_sounds'][_0x33de97]['_id']);
0x1===_0x1cbc67?_0x3c8344=null:_0x3cfb5c=null;

}
}var _0x8c9f0b=_0x3cfb5c?_0x1b872c['_soundById'](_0x3cfb5c):_0x1b872c['_inactiveSound']();
if(!_0x8c9f0b)return null;
_0x3cfb5c&&!_0x3c8344&&(_0x3c8344=_0x8c9f0b['_sprite']||'__default');
if('loaded'!==_0x1b872c['_state']){
_0x8c9f0b['_sprite']=_0x3c8344;
_0x8c9f0b['_ended']=!0x1;
var _0xa82cbf=_0x8c9f0b['_id'];
_0x1b872c['_queue']['push']({
'event':'play','action':function(){
_0x1b872c['play'](_0xa82cbf);

}
});
return _0xa82cbf;

}if(_0x3cfb5c&&!_0x8c9f0b['_paused'])return _0x2f1a99||_0x1b872c['_loadQueue']('play'),_0x8c9f0b['_id'];
_0x1b872c['_webAudio']&&_0x5cbdd1['_autoResume']();
var _0x4678ac=Math['max'](0x0,0x0<_0x8c9f0b['_seek']?_0x8c9f0b['_seek']:_0x1b872c['_sprite'][_0x3c8344][0x0]/0x3e8),_0x384fa3=Math['max'](0x0,(_0x1b872c['_sprite'][_0x3c8344][0x0]+_0x1b872c['_sprite'][_0x3c8344][0x1])/0x3e8-_0x4678ac),_0x2adc76=0x3e8*_0x384fa3/Math['abs'](_0x8c9f0b['_rate']);
_0x8c9f0b['_paused']=!0x1;
_0x8c9f0b['_ended']=!0x1;
_0x8c9f0b['_sprite']=_0x3c8344;
_0x8c9f0b['_seek']=_0x4678ac;
_0x8c9f0b['_start']=_0x1b872c['_sprite'][_0x3c8344][0x0]/0x3e8;
_0x8c9f0b['_stop']=(_0x1b872c['_sprite'][_0x3c8344][0x0]+_0x1b872c['_sprite'][_0x3c8344][0x1])/0x3e8;
_0x8c9f0b['_loop']=!(!_0x8c9f0b['_loop']&&!_0x1b872c['_sprite'][_0x3c8344][0x2]);
if(_0x8c9f0b['_seek']>=_0x8c9f0b['_stop'])_0x1b872c['_ended'](_0x8c9f0b);
else{
var _0x5c6e74=_0x8c9f0b['_node'];
if(_0x1b872c['_webAudio'])_0x3cfb5c=function(){
_0x1b872c['_refreshBuffer'](_0x8c9f0b);
_0x5c6e74['gain']['setValueAtTime'](_0x8c9f0b['_muted']||_0x1b872c['_muted']?0x0:_0x8c9f0b['_volume'],_0x5cbdd1['ctx']['currentTime']);
_0x8c9f0b['_playStart']=_0x5cbdd1['ctx']['currentTime'];
'undefined'===typeof _0x5c6e74['bufferSource']['start']?_0x8c9f0b['_loop']?_0x5c6e74['bufferSource']['noteGrainOn'](0x0,_0x4678ac,0x15180):_0x5c6e74['bufferSource']['noteGrainOn'](0x0,_0x4678ac,_0x384fa3):_0x8c9f0b['_loop']?_0x5c6e74['bufferSource']['start'](0x0,_0x4678ac,0x15180):_0x5c6e74['bufferSource']['start'](0x0,_0x4678ac,_0x384fa3);
Infinity!==_0x2adc76&&(_0x1b872c['_endTimers'][_0x8c9f0b['_id']]=setTimeout(_0x1b872c['_ended']['bind'](_0x1b872c,_0x8c9f0b),_0x2adc76));
_0x2f1a99||setTimeout(function(){
_0x1b872c['_emit']('play',_0x8c9f0b['_id']);

},0x0);

},'running'===_0x5cbdd1['state']?_0x3cfb5c():(_0x1b872c['once']('resume',_0x3cfb5c),_0x1b872c['_clearTimer'](_0x8c9f0b['_id']));
else{
var _0x2b719c=function(){
_0x5c6e74['currentTime']=_0x4678ac;
_0x5c6e74['muted']=_0x8c9f0b['_muted']||_0x1b872c['_muted']||_0x5cbdd1['_muted']||_0x5c6e74['muted'];
_0x5c6e74['volume']=_0x8c9f0b['_volume']*_0x5cbdd1['volume']();
_0x5c6e74['playbackRate']=_0x8c9f0b['_rate'];
try{
var _0x4332de=_0x5c6e74['play']();
_0x4332de&&'undefined'!==typeof Promise&&(_0x4332de instanceof Promise||'function'===typeof _0x4332de['then'])?(_0x1b872c['_playLock']=!0x0,_0x4332de['then'](function(){
_0x1b872c['_playLock']=!0x1;
_0x2f1a99||_0x1b872c['_emit']('play',_0x8c9f0b['_id']);

})['catch'](function(){
_0x1b872c['_playLock']=!0x1;
_0x1b872c['_emit']('playerror',_0x8c9f0b['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');

})):_0x2f1a99||_0x1b872c['_emit']('play',_0x8c9f0b['_id']);
_0x5c6e74['playbackRate']=_0x8c9f0b['_rate'];
_0x5c6e74['paused']?_0x1b872c['_emit']('playerror',_0x8c9f0b['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x3c8344||_0x8c9f0b['_loop']?_0x1b872c['_endTimers'][_0x8c9f0b['_id']]=setTimeout(_0x1b872c['_ended']['bind'](_0x1b872c,_0x8c9f0b),_0x2adc76):(_0x1b872c['_endTimers'][_0x8c9f0b['_id']]=function(){
_0x1b872c['_ended'](_0x8c9f0b);
_0x5c6e74['removeEventListener']('ended',_0x1b872c['_endTimers'][_0x8c9f0b['_id']],!0x1);

},_0x5c6e74['addEventListener']('ended',_0x1b872c['_endTimers'][_0x8c9f0b['_id']],!0x1));

}catch(_0xcbb88a){
_0x1b872c['_emit']('playerror',_0x8c9f0b['_id'],_0xcbb88a);

}
},_0x3cfb5c=window&&window['ejecta']||!_0x5c6e74['readyState']&&_0x5cbdd1['_navigator']['isCocoonJS'];
if(0x3<=_0x5c6e74['readyState']||_0x3cfb5c)_0x2b719c();
else{
var _0xbd7d81=function(){
_0x2b719c();
_0x5c6e74['removeEventListener'](_0x5cbdd1['_canPlayEvent'],_0xbd7d81,!0x1);

};
_0x5c6e74['addEventListener'](_0x5cbdd1['_canPlayEvent'],_0xbd7d81,!0x1);
_0x1b872c['_clearTimer'](_0x8c9f0b['_id']);

}
}return _0x8c9f0b['_id'];

}
},'pause':function(_0x4388dc,_0x42adae){
var _0x2e9150=this;
if('loaded'!==_0x2e9150['_state']||_0x2e9150['_playLock'])return _0x2e9150['_queue']['push']({
'event':'pause','action':function(){
_0x2e9150['pause'](_0x4388dc);

}
}),_0x2e9150;
for(var _0x2e2e7e=_0x2e9150['_getSoundIds'](_0x4388dc),_0x922826=0x0;
_0x922826<_0x2e2e7e['length'];
_0x922826++){
_0x2e9150['_clearTimer'](_0x2e2e7e[_0x922826]);
var _0x57c07b=_0x2e9150['_soundById'](_0x2e2e7e[_0x922826]);
if(_0x57c07b&&!_0x57c07b['_paused']&&(_0x57c07b['_seek']=_0x2e9150['seek'](_0x2e2e7e[_0x922826]),_0x57c07b['_rateSeek']=0x0,_0x57c07b['_paused']=!0x0,_0x2e9150['_stopFade'](_0x2e2e7e[_0x922826]),_0x57c07b['_node']))if(_0x2e9150['_webAudio']){
if(!_0x57c07b['_node']['bufferSource'])continue;
'undefined'===typeof _0x57c07b['_node']['bufferSource']['stop']?_0x57c07b['_node']['bufferSource']['noteOff'](0x0):_0x57c07b['_node']['bufferSource']['stop'](0x0);
_0x2e9150['_cleanBuffer'](_0x57c07b['_node']);

}else(!isNaN(_0x57c07b['_node']['duration'])||Infinity===_0x57c07b['_node']['duration'])&&_0x57c07b['_node']['pause']();
_0x42adae||_0x2e9150['_emit']('pause',_0x57c07b?_0x57c07b['_id']:null);

}return _0x2e9150;

},'stop':function(_0x49daf0,_0x2f6d53){
var _0x38fc4a=this;
if('loaded'!==_0x38fc4a['_state']||_0x38fc4a['_playLock'])return _0x38fc4a['_queue']['push']({
'event':'stop','action':function(){
_0x38fc4a['stop'](_0x49daf0);

}
}),_0x38fc4a;
for(var _0x38ac39=_0x38fc4a['_getSoundIds'](_0x49daf0),_0x24ee9f=0x0;
_0x24ee9f<_0x38ac39['length'];
_0x24ee9f++){
_0x38fc4a['_clearTimer'](_0x38ac39[_0x24ee9f]);
var _0x86faf8=_0x38fc4a['_soundById'](_0x38ac39[_0x24ee9f]);
if(_0x86faf8){
_0x86faf8['_seek']=_0x86faf8['_start']||0x0;
_0x86faf8['_rateSeek']=0x0;
_0x86faf8['_paused']=!0x0;
_0x86faf8['_ended']=!0x0;
_0x38fc4a['_stopFade'](_0x38ac39[_0x24ee9f]);
if(_0x86faf8['_node'])if(_0x38fc4a['_webAudio'])_0x86faf8['_node']['bufferSource']&&('undefined'===typeof _0x86faf8['_node']['bufferSource']['stop']?_0x86faf8['_node']['bufferSource']['noteOff'](0x0):_0x86faf8['_node']['bufferSource']['stop'](0x0),_0x38fc4a['_cleanBuffer'](_0x86faf8['_node']));
else if(!isNaN(_0x86faf8['_node']['duration'])||Infinity===_0x86faf8['_node']['duration'])_0x86faf8['_node']['currentTime']=_0x86faf8['_start']||0x0,_0x86faf8['_node']['pause']();
_0x2f6d53||_0x38fc4a['_emit']('stop',_0x86faf8['_id']);

}
}return _0x38fc4a;

},'mute':function(_0x475279,_0x382449){
var _0x5dc54d=this;
if('loaded'!==_0x5dc54d['_state']||_0x5dc54d['_playLock'])return _0x5dc54d['_queue']['push']({
'event':'mute','action':function(){
_0x5dc54d['mute'](_0x475279,_0x382449);

}
}),_0x5dc54d;
if('undefined'===typeof _0x382449)if('boolean'===typeof _0x475279)_0x5dc54d['_muted']=_0x475279;
else return _0x5dc54d['_muted'];
for(var _0xf01781=_0x5dc54d['_getSoundIds'](_0x382449),_0x49289d=0x0;
_0x49289d<_0xf01781['length'];
_0x49289d++){
var _0x57e6b7=_0x5dc54d['_soundById'](_0xf01781[_0x49289d]);
_0x57e6b7&&(_0x57e6b7['_muted']=_0x475279,_0x57e6b7['_interval']&&_0x5dc54d['_stopFade'](_0x57e6b7['_id']),_0x5dc54d['_webAudio']&&_0x57e6b7['_node']?_0x57e6b7['_node']['gain']['setValueAtTime'](_0x475279?0x0:_0x57e6b7['_volume'],_0x5cbdd1['ctx']['currentTime']):_0x57e6b7['_node']&&(_0x57e6b7['_node']['muted']=_0x5cbdd1['_muted']?!0x0:_0x475279),_0x5dc54d['_emit']('mute',_0x57e6b7['_id']));

}return _0x5dc54d;

},'volume':function(){
var _0x53f46e=this,_0x515236=arguments,_0x17dc0f,_0x6cade4;
if(0x0===_0x515236['length'])return _0x53f46e['_volume'];
0x1===_0x515236['length']||0x2===_0x515236['length']&&'undefined'===typeof _0x515236[0x1]?0x0<=_0x53f46e['_getSoundIds']()['indexOf'](_0x515236[0x0])?_0x6cade4=parseInt(_0x515236[0x0],0xa):_0x17dc0f=parseFloat(_0x515236[0x0]):0x2<=_0x515236['length']&&(_0x17dc0f=parseFloat(_0x515236[0x0]),_0x6cade4=parseInt(_0x515236[0x1],0xa));
var _0x4ba2a0;
if('undefined'!==typeof _0x17dc0f&&0x0<=_0x17dc0f&&0x1>=_0x17dc0f){
if('loaded'!==_0x53f46e['_state']||_0x53f46e['_playLock'])return _0x53f46e['_queue']['push']({
'event':'volume','action':function(){
_0x53f46e['volume']['apply'](_0x53f46e,_0x515236);

}
}),_0x53f46e;
'undefined'===typeof _0x6cade4&&(_0x53f46e['_volume']=_0x17dc0f);
_0x6cade4=_0x53f46e['_getSoundIds'](_0x6cade4);
for(var _0x67b3f2=0x0;
_0x67b3f2<_0x6cade4['length'];
_0x67b3f2++)if(_0x4ba2a0=_0x53f46e['_soundById'](_0x6cade4[_0x67b3f2]))_0x4ba2a0['_volume']=_0x17dc0f,_0x515236[0x2]||_0x53f46e['_stopFade'](_0x6cade4[_0x67b3f2]),_0x53f46e['_webAudio']&&_0x4ba2a0['_node']&&!_0x4ba2a0['_muted']?_0x4ba2a0['_node']['gain']['setValueAtTime'](_0x17dc0f,_0x5cbdd1['ctx']['currentTime']):_0x4ba2a0['_node']&&!_0x4ba2a0['_muted']&&(_0x4ba2a0['_node']['volume']=_0x17dc0f*_0x5cbdd1['volume']()),_0x53f46e['_emit']('volume',_0x4ba2a0['_id']);

}else return(_0x4ba2a0=_0x6cade4?_0x53f46e['_soundById'](_0x6cade4):_0x53f46e['_sounds'][0x0])?_0x4ba2a0['_volume']:0x0;
return _0x53f46e;

},'fade':function(_0xd2370b,_0x5caea2,_0x58e9a7,_0x5cff6b){
var _0x22e1f9=this;
if('loaded'!==_0x22e1f9['_state']||_0x22e1f9['_playLock'])return _0x22e1f9['_queue']['push']({
'event':'fade','action':function(){
_0x22e1f9['fade'](_0xd2370b,_0x5caea2,_0x58e9a7,_0x5cff6b);

}
}),_0x22e1f9;
_0x22e1f9['volume'](_0xd2370b,_0x5cff6b);
for(var _0x2d1d14=_0x22e1f9['_getSoundIds'](_0x5cff6b),_0x219d23=0x0;
_0x219d23<_0x2d1d14['length'];
_0x219d23++){
var _0x6d62f0=_0x22e1f9['_soundById'](_0x2d1d14[_0x219d23]);
if(_0x6d62f0){
_0x5cff6b||_0x22e1f9['_stopFade'](_0x2d1d14[_0x219d23]);
if(_0x22e1f9['_webAudio']&&!_0x6d62f0['_muted']){
var _0x5b86ef=_0x5cbdd1['ctx']['currentTime'],_0x425972=_0x5b86ef+_0x58e9a7/0x3e8;
_0x6d62f0['_volume']=_0xd2370b;
_0x6d62f0['_node']['gain']['setValueAtTime'](_0xd2370b,_0x5b86ef);
_0x6d62f0['_node']['gain']['linearRampToValueAtTime'](_0x5caea2,_0x425972);

}_0x22e1f9['_startFadeInterval'](_0x6d62f0,_0xd2370b,_0x5caea2,_0x58e9a7,_0x2d1d14[_0x219d23],'undefined'===typeof _0x5cff6b);

}
}return _0x22e1f9;

},'_startFadeInterval':function(_0x5ccfac,_0x2da3c2,_0x2489b8,_0x33c471,_0x45effd,_0x1b5472){
var _0x41faf5=this,_0xc61351=_0x2da3c2,_0x22bcc1=_0x2489b8-_0x2da3c2;
_0x45effd=Math['abs'](_0x22bcc1/0.01);
_0x45effd=Math['max'](0x4,0x0<_0x45effd?_0x33c471/_0x45effd:_0x33c471);
var _0x4103a9=Date['now']();
_0x5ccfac['_fadeTo']=_0x2489b8;
_0x5ccfac['_interval']=setInterval(function(){
var _0x5d48a9=(Date['now']()-_0x4103a9)/_0x33c471;
_0x4103a9=Date['now']();
_0xc61351+=_0x22bcc1*_0x5d48a9;
_0xc61351=Math['max'](0x0,_0xc61351);
_0xc61351=Math['min'](0x1,_0xc61351);
_0xc61351=Math['round'](0x64*_0xc61351)/0x64;
_0x41faf5['_webAudio']?_0x5ccfac['_volume']=_0xc61351:_0x41faf5['volume'](_0xc61351,_0x5ccfac['_id'],!0x0);
_0x1b5472&&(_0x41faf5['_volume']=_0xc61351);
if(_0x2489b8<_0x2da3c2&&_0xc61351<=_0x2489b8||_0x2489b8>_0x2da3c2&&_0xc61351>=_0x2489b8)clearInterval(_0x5ccfac['_interval']),_0x5ccfac['_interval']=null,_0x5ccfac['_fadeTo']=null,_0x41faf5['volume'](_0x2489b8,_0x5ccfac['_id']),_0x41faf5['_emit']('fade',_0x5ccfac['_id']);

},_0x45effd);

},'_stopFade':function(_0x9a38a6){
var _0x2b6211=this['_soundById'](_0x9a38a6);
_0x2b6211&&_0x2b6211['_interval']&&(this['_webAudio']&&_0x2b6211['_node']['gain']['cancelScheduledValues'](_0x5cbdd1['ctx']['currentTime']),clearInterval(_0x2b6211['_interval']),_0x2b6211['_interval']=null,this['volume'](_0x2b6211['_fadeTo'],_0x9a38a6),_0x2b6211['_fadeTo']=null,this['_emit']('fade',_0x9a38a6));
return this;

},'loop':function(){
var _0x3245f9=arguments,_0x4d02cb,_0x3a5638;
if(0x0===_0x3245f9['length'])return this['_loop'];
if(0x1===_0x3245f9['length'])if('boolean'===typeof _0x3245f9[0x0])this['_loop']=_0x4d02cb=_0x3245f9[0x0];
else return(_0x3245f9=this['_soundById'](parseInt(_0x3245f9[0x0],0xa)))?_0x3245f9['_loop']:!0x1;
else 0x2===_0x3245f9['length']&&(_0x4d02cb=_0x3245f9[0x0],_0x3a5638=parseInt(_0x3245f9[0x1],0xa));
_0x3a5638=this['_getSoundIds'](_0x3a5638);
for(var _0x22fe5c=0x0;
_0x22fe5c<_0x3a5638['length'];
_0x22fe5c++)if(_0x3245f9=this['_soundById'](_0x3a5638[_0x22fe5c]))if(_0x3245f9['_loop']=_0x4d02cb,this['_webAudio']&&_0x3245f9['_node']&&_0x3245f9['_node']['bufferSource']&&(_0x3245f9['_node']['bufferSource']['loop']=_0x4d02cb))_0x3245f9['_node']['bufferSource']['loopStart']=_0x3245f9['_start']||0x0,_0x3245f9['_node']['bufferSource']['loopEnd']=_0x3245f9['_stop'];
return this;

},'rate':function(){
var _0x3f384b=this,_0x34e29e=arguments,_0x4a6e68,_0x299456;
0x0===_0x34e29e['length']?_0x299456=_0x3f384b['_sounds'][0x0]['_id']:0x1===_0x34e29e['length']?0x0<=_0x3f384b['_getSoundIds']()['indexOf'](_0x34e29e[0x0])?_0x299456=parseInt(_0x34e29e[0x0],0xa):_0x4a6e68=parseFloat(_0x34e29e[0x0]):0x2===_0x34e29e['length']&&(_0x4a6e68=parseFloat(_0x34e29e[0x0]),_0x299456=parseInt(_0x34e29e[0x1],0xa));
var _0x2c7258;
if('number'===typeof _0x4a6e68){
if('loaded'!==_0x3f384b['_state']||_0x3f384b['_playLock'])return _0x3f384b['_queue']['push']({
'event':'rate','action':function(){
_0x3f384b['rate']['apply'](_0x3f384b,_0x34e29e);

}
}),_0x3f384b;
'undefined'===typeof _0x299456&&(_0x3f384b['_rate']=_0x4a6e68);
_0x299456=_0x3f384b['_getSoundIds'](_0x299456);
for(var _0x242dc4=0x0;
_0x242dc4<_0x299456['length'];
_0x242dc4++)if(_0x2c7258=_0x3f384b['_soundById'](_0x299456[_0x242dc4])){
_0x2c7258['_rateSeek']=_0x3f384b['seek'](_0x299456[_0x242dc4]);
_0x2c7258['_playStart']=_0x3f384b['_webAudio']?_0x5cbdd1['ctx']['currentTime']:_0x2c7258['_playStart'];
_0x2c7258['_rate']=_0x4a6e68;
_0x3f384b['_webAudio']&&_0x2c7258['_node']&&_0x2c7258['_node']['bufferSource']?_0x2c7258['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x4a6e68,_0x5cbdd1['ctx']['currentTime']):_0x2c7258['_node']&&(_0x2c7258['_node']['playbackRate']=_0x4a6e68);
var _0x436a16=_0x3f384b['seek'](_0x299456[_0x242dc4]),_0x436a16=0x3e8*((_0x3f384b['_sprite'][_0x2c7258['_sprite']][0x0]+_0x3f384b['_sprite'][_0x2c7258['_sprite']][0x1])/0x3e8-_0x436a16)/Math['abs'](_0x2c7258['_rate']);
if(_0x3f384b['_endTimers'][_0x299456[_0x242dc4]]||!_0x2c7258['_paused'])_0x3f384b['_clearTimer'](_0x299456[_0x242dc4]),_0x3f384b['_endTimers'][_0x299456[_0x242dc4]]=setTimeout(_0x3f384b['_ended']['bind'](_0x3f384b,_0x2c7258),_0x436a16);
_0x3f384b['_emit']('rate',_0x2c7258['_id']);

}
}else return(_0x2c7258=_0x3f384b['_soundById'](_0x299456))?_0x2c7258['_rate']:_0x3f384b['_rate'];
return _0x3f384b;

},'seek':function(){
var _0xb7a2cc=this,_0x1d4b31=arguments,_0xdc0b02,_0x44dcb8;
0x0===_0x1d4b31['length']?_0x44dcb8=_0xb7a2cc['_sounds'][0x0]['_id']:0x1===_0x1d4b31['length']?0x0<=_0xb7a2cc['_getSoundIds']()['indexOf'](_0x1d4b31[0x0])?_0x44dcb8=parseInt(_0x1d4b31[0x0],0xa):_0xb7a2cc['_sounds']['length']&&(_0x44dcb8=_0xb7a2cc['_sounds'][0x0]['_id'],_0xdc0b02=parseFloat(_0x1d4b31[0x0])):0x2===_0x1d4b31['length']&&(_0xdc0b02=parseFloat(_0x1d4b31[0x0]),_0x44dcb8=parseInt(_0x1d4b31[0x1],0xa));
if('undefined'===typeof _0x44dcb8)return _0xb7a2cc;
if('loaded'!==_0xb7a2cc['_state']||_0xb7a2cc['_playLock'])return _0xb7a2cc['_queue']['push']({
'event':'seek','action':function(){
_0xb7a2cc['seek']['apply'](_0xb7a2cc,_0x1d4b31);

}
}),_0xb7a2cc;
var _0x2213d3=_0xb7a2cc['_soundById'](_0x44dcb8);
if(_0x2213d3)if('number'===typeof _0xdc0b02&&0x0<=_0xdc0b02){
var _0x3a4332=_0xb7a2cc['playing'](_0x44dcb8);
_0x3a4332&&_0xb7a2cc['pause'](_0x44dcb8,!0x0);
_0x2213d3['_seek']=_0xdc0b02;
_0x2213d3['_ended']=!0x1;
_0xb7a2cc['_clearTimer'](_0x44dcb8);
!_0xb7a2cc['_webAudio']&&_0x2213d3['_node']&&(_0x2213d3['_node']['currentTime']=_0xdc0b02);
var _0x36433b=function(){
_0xb7a2cc['_emit']('seek',_0x44dcb8);
_0x3a4332&&_0xb7a2cc['play'](_0x44dcb8,!0x0);

};
if(_0x3a4332&&!_0xb7a2cc['_webAudio']){
var _0x27effc=function(){
_0xb7a2cc['_playLock']?setTimeout(_0x27effc,0x0):_0x36433b();

};
setTimeout(_0x27effc,0x0);

}else _0x36433b();

}else return _0xb7a2cc['_webAudio']?(_0xdc0b02=_0xb7a2cc['playing'](_0x44dcb8)?_0x5cbdd1['ctx']['currentTime']-_0x2213d3['_playStart']:0x0,_0x2213d3['_seek']+((_0x2213d3['_rateSeek']?_0x2213d3['_rateSeek']-_0x2213d3['_seek']:0x0)+_0xdc0b02*Math['abs'](_0x2213d3['_rate']))):_0x2213d3['_node']['currentTime'];
return _0xb7a2cc;

},'playing':function(_0x3009de){
if('number'===typeof _0x3009de)return(_0x3009de=this['_soundById'](_0x3009de))?!_0x3009de['_paused']:!0x1;
for(_0x3009de=0x0;
_0x3009de<this['_sounds']['length'];
_0x3009de++)if(!this['_sounds'][_0x3009de]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x5505c5){
var _0x546f28=this['_duration'];
(_0x5505c5=this['_soundById'](_0x5505c5))&&(_0x546f28=this['_sprite'][_0x5505c5['_sprite']][0x1]/0x3e8);
return _0x546f28;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x1d6722=this['_sounds'],_0x2e02aa=0x0;
_0x2e02aa<_0x1d6722['length'];
_0x2e02aa++)_0x1d6722[_0x2e02aa]['_paused']||this['stop'](_0x1d6722[_0x2e02aa]['_id']),this['_webAudio']||(/MSIE |Trident\//['test'](_0x5cbdd1['_navigator']&&_0x5cbdd1['_navigator']['userAgent'])||(_0x1d6722[_0x2e02aa]['_node']['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'),_0x1d6722[_0x2e02aa]['_node']['removeEventListener']('error',_0x1d6722[_0x2e02aa]['_errorFn'],!0x1),_0x1d6722[_0x2e02aa]['_node']['removeEventListener'](_0x5cbdd1['_canPlayEvent'],_0x1d6722[_0x2e02aa]['_loadFn'],!0x1)),delete _0x1d6722[_0x2e02aa]['_node'],this['_clearTimer'](_0x1d6722[_0x2e02aa]['_id']);
_0x2e02aa=_0x5cbdd1['_howls']['indexOf'](this);
0x0<=_0x2e02aa&&_0x5cbdd1['_howls']['splice'](_0x2e02aa,0x1);
_0x1d6722=!0x0;
for(_0x2e02aa=0x0;
_0x2e02aa<_0x5cbdd1['_howls']['length'];
_0x2e02aa++)if(_0x5cbdd1['_howls'][_0x2e02aa]['_src']===this['_src']){
_0x1d6722=!0x1;
break;

}_0x2ce40b&&_0x1d6722&&delete _0x2ce40b[this['_src']];
_0x5cbdd1['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x35d968,_0x228d17,_0x3e410f,_0x42c793){
_0x35d968=this['_on'+_0x35d968];
'function'===typeof _0x228d17&&_0x35d968['push'](_0x42c793?{
'id':_0x3e410f,'fn':_0x228d17,'once':_0x42c793
}:{
'id':_0x3e410f,'fn':_0x228d17
});
return this;

},'off':function(_0x5dc3c2,_0x12c23f,_0x2793bb){
var _0x348680=this['_on'+_0x5dc3c2],_0x496886=0x0;
'number'===typeof _0x12c23f&&(_0x2793bb=_0x12c23f,_0x12c23f=null);
if(_0x12c23f||_0x2793bb)for(_0x496886=0x0;
_0x496886<_0x348680['length'];
_0x496886++){
if(_0x5dc3c2=_0x2793bb===_0x348680[_0x496886]['id'],_0x12c23f===_0x348680[_0x496886]['fn']&&_0x5dc3c2||!_0x12c23f&&_0x5dc3c2){
_0x348680['splice'](_0x496886,0x1);
break;

}
}else if(_0x5dc3c2)this['_on'+_0x5dc3c2]=[];
else{
_0x12c23f=Object['keys'](this);
for(_0x496886=0x0;
_0x496886<_0x12c23f['length'];
_0x496886++)0x0===_0x12c23f[_0x496886]['indexOf']('_on')&&Array['isArray'](this[_0x12c23f[_0x496886]])&&(this[_0x12c23f[_0x496886]]=[]);

}return this;

},'once':function(_0x421b53,_0xcb86d7,_0x21fb9f){
this['on'](_0x421b53,_0xcb86d7,_0x21fb9f,0x1);
return this;

},'_emit':function(_0x432c86,_0xbd096d,_0x3bd78a){
for(var _0x21d3ef=this['_on'+_0x432c86],_0x2a6d17=_0x21d3ef['length']-0x1;
0x0<=_0x2a6d17;
_0x2a6d17--)if(!_0x21d3ef[_0x2a6d17]['id']||_0x21d3ef[_0x2a6d17]['id']===_0xbd096d||'load'===_0x432c86)setTimeout(function(_0x21c149){
_0x21c149['call'](this,_0xbd096d,_0x3bd78a);

}['bind'](this,_0x21d3ef[_0x2a6d17]['fn']),0x0),_0x21d3ef[_0x2a6d17]['once']&&this['off'](_0x432c86,_0x21d3ef[_0x2a6d17]['fn'],_0x21d3ef[_0x2a6d17]['id']);
this['_loadQueue'](_0x432c86);
return this;

},'_loadQueue':function(_0x2bceb3){
if(0x0<this['_queue']['length']){
var _0x53e524=this['_queue'][0x0];
_0x53e524['event']===_0x2bceb3&&(this['_queue']['shift'](),this['_loadQueue']());
_0x2bceb3||_0x53e524['action']();

}return this;

},'_ended':function(_0x1cf999){
var _0x220dd7=_0x1cf999['_sprite'];
if(!this['_webAudio']&&_0x1cf999['_node']&&!_0x1cf999['_node']['paused']&&!_0x1cf999['_node']['ended']&&_0x1cf999['_node']['currentTime']<_0x1cf999['_stop'])return setTimeout(this['_ended']['bind'](this,_0x1cf999),0x64),this;
_0x220dd7=!(!_0x1cf999['_loop']&&!this['_sprite'][_0x220dd7][0x2]);
this['_emit']('end',_0x1cf999['_id']);
!this['_webAudio']&&_0x220dd7&&this['stop'](_0x1cf999['_id'],!0x0)['play'](_0x1cf999['_id']);
if(this['_webAudio']&&_0x220dd7){
this['_emit']('play',_0x1cf999['_id']);
_0x1cf999['_seek']=_0x1cf999['_start']||0x0;
_0x1cf999['_rateSeek']=0x0;
_0x1cf999['_playStart']=_0x5cbdd1['ctx']['currentTime'];
var _0x55129a=0x3e8*(_0x1cf999['_stop']-_0x1cf999['_start'])/Math['abs'](_0x1cf999['_rate']);
this['_endTimers'][_0x1cf999['_id']]=setTimeout(this['_ended']['bind'](this,_0x1cf999),_0x55129a);

}this['_webAudio']&&!_0x220dd7&&(_0x1cf999['_paused']=!0x0,_0x1cf999['_ended']=!0x0,_0x1cf999['_seek']=_0x1cf999['_start']||0x0,_0x1cf999['_rateSeek']=0x0,this['_clearTimer'](_0x1cf999['_id']),this['_cleanBuffer'](_0x1cf999['_node']),_0x5cbdd1['_autoSuspend']());
!this['_webAudio']&&!_0x220dd7&&this['stop'](_0x1cf999['_id'],!0x0);
return this;

},'_clearTimer':function(_0x5f4da7){
if(this['_endTimers'][_0x5f4da7]){
if('function'!==typeof this['_endTimers'][_0x5f4da7])clearTimeout(this['_endTimers'][_0x5f4da7]);
else{
var _0x34acf8=this['_soundById'](_0x5f4da7);
_0x34acf8&&_0x34acf8['_node']&&_0x34acf8['_node']['removeEventListener']('ended',this['_endTimers'][_0x5f4da7],!0x1);

}delete this['_endTimers'][_0x5f4da7];

}return this;

},'_soundById':function(_0x5e56ac){
for(var _0x3437cb=0x0;
_0x3437cb<this['_sounds']['length'];
_0x3437cb++)if(_0x5e56ac===this['_sounds'][_0x3437cb]['_id'])return this['_sounds'][_0x3437cb];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x550a06=0x0;
_0x550a06<this['_sounds']['length'];
_0x550a06++)if(this['_sounds'][_0x550a06]['_ended'])return this['_sounds'][_0x550a06]['reset']();
return new _0x5beba1(this);

},'_drain':function(){
var _0x33b4fe=this['_pool'],_0x35397d=0x0,_0x4ffb6d=0x0;
if(!(this['_sounds']['length']<_0x33b4fe)){
for(_0x4ffb6d=0x0;
_0x4ffb6d<this['_sounds']['length'];
_0x4ffb6d++)this['_sounds'][_0x4ffb6d]['_ended']&&_0x35397d++;
for(_0x4ffb6d=this['_sounds']['length']-0x1;
0x0<=_0x4ffb6d&&!(_0x35397d<=_0x33b4fe);
_0x4ffb6d--)this['_sounds'][_0x4ffb6d]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4ffb6d]['_node']&&this['_sounds'][_0x4ffb6d]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4ffb6d,0x1),_0x35397d--);

}
},'_getSoundIds':function(_0x6ded22){
if('undefined'===typeof _0x6ded22){
_0x6ded22=[];
for(var _0xb111dd=0x0;
_0xb111dd<this['_sounds']['length'];
_0xb111dd++)_0x6ded22['push'](this['_sounds'][_0xb111dd]['_id']);
return _0x6ded22;

}return[_0x6ded22];

},'_refreshBuffer':function(_0x29b393){
_0x29b393['_node']['bufferSource']=_0x5cbdd1['ctx']['createBufferSource']();
_0x29b393['_node']['bufferSource']['buffer']=_0x2ce40b[this['_src']];
_0x29b393['_panner']?_0x29b393['_node']['bufferSource']['connect'](_0x29b393['_panner']):_0x29b393['_node']['bufferSource']['connect'](_0x29b393['_node']);
if(_0x29b393['_node']['bufferSource']['loop']=_0x29b393['_loop'])_0x29b393['_node']['bufferSource']['loopStart']=_0x29b393['_start']||0x0,_0x29b393['_node']['bufferSource']['loopEnd']=_0x29b393['_stop']||0x0;
_0x29b393['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x29b393['_rate'],_0x5cbdd1['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x584d14){
if(_0x5cbdd1['_scratchBuffer']&&_0x584d14['bufferSource']){
_0x584d14['bufferSource']['onended']=null;
_0x584d14['bufferSource']['disconnect'](0x0);
try{
_0x584d14['bufferSource']['buffer']=_0x5cbdd1['_scratchBuffer'];

}catch(_0x459746){

}
}_0x584d14['bufferSource']=null;
return this;

}
};
var _0x5beba1=function(_0x59dea9){
this['_parent']=_0x59dea9;
this['init']();

};
_0x5beba1['prototype']={
'init':function(){
var _0xfe0642=this['_parent'];
this['_muted']=_0xfe0642['_muted'];
this['_loop']=_0xfe0642['_loop'];
this['_volume']=_0xfe0642['_volume'];
this['_rate']=_0xfe0642['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x5cbdd1['_counter'];
_0xfe0642['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x4671a0=this['_parent'],_0x41e406=_0x5cbdd1['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x4671a0['_webAudio']?(this['_node']='undefined'===typeof _0x5cbdd1['ctx']['createGain']?_0x5cbdd1['ctx']['createGainNode']():_0x5cbdd1['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x41e406,_0x5cbdd1['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x5cbdd1['masterGain'])):(this['_node']=new Audio(),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x5cbdd1['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x4671a0['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x41e406*_0x5cbdd1['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x535e83=this['_parent'];
this['_muted']=_0x535e83['_muted'];
this['_loop']=_0x535e83['_loop'];
this['_volume']=_0x535e83['_volume'];
this['_rate']=_0x535e83['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x5cbdd1['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x4a59e3=this['_parent'];
_0x4a59e3['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x4a59e3['_sprite'])['length']&&(_0x4a59e3['_sprite']={
'__default':[0x0,0x3e8*_0x4a59e3['_duration']]
});
'loaded'!==_0x4a59e3['_state']&&(_0x4a59e3['_state']='loaded',_0x4a59e3['_emit']('load'),_0x4a59e3['_loadQueue']());
this['_node']['removeEventListener'](_0x5cbdd1['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x2ce40b={

},_0x1e250d=function(_0x6c1ab2,_0x1a0e08){
var _0x5cd4d9=function(){
_0x1a0e08['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x5256cc=function(_0x56a130){
_0x56a130&&0x0<_0x1a0e08['_sounds']['length']?(_0x2ce40b[_0x1a0e08['_src']]=_0x56a130,_0x11117a(_0x1a0e08,_0x56a130)):_0x5cd4d9();

};
'undefined'!==typeof Promise&&0x1===_0x5cbdd1['ctx']['decodeAudioData']['length']?_0x5cbdd1['ctx']['decodeAudioData'](_0x6c1ab2)['then'](_0x5256cc)['catch'](_0x5cd4d9):_0x5cbdd1['ctx']['decodeAudioData'](_0x6c1ab2,_0x5256cc,_0x5cd4d9);

},_0x11117a=function(_0x582c8c,_0x36c4d0){
_0x36c4d0&&!_0x582c8c['_duration']&&(_0x582c8c['_duration']=_0x36c4d0['duration']);
0x0===Object['keys'](_0x582c8c['_sprite'])['length']&&(_0x582c8c['_sprite']={
'__default':[0x0,0x3e8*_0x582c8c['_duration']]
});
'loaded'!==_0x582c8c['_state']&&(_0x582c8c['_state']='loaded',_0x582c8c['_emit']('load'),_0x582c8c['_loadQueue']());

},_0x564431=function(){
try{
'undefined'!==typeof AudioContext?_0x5cbdd1['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x5cbdd1['ctx']=new webkitAudioContext():_0x5cbdd1['usingWebAudio']=!0x1;

}catch(_0x29615f){
_0x5cbdd1['usingWebAudio']=!0x1;

}_0x5cbdd1['ctx']||(_0x5cbdd1['usingWebAudio']=!0x1);
var _0x2748e8=/iP(hone|od|ad)/['test'](_0x5cbdd1['_navigator']&&_0x5cbdd1['_navigator']['platform']),_0x317def=_0x5cbdd1['_navigator']&&_0x5cbdd1['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x317def=_0x317def?parseInt(_0x317def[0x1],0xa):null;
if(_0x2748e8&&_0x317def&&0x9>_0x317def&&(_0x2748e8=/safari/['test'](_0x5cbdd1['_navigator']&&_0x5cbdd1['_navigator']['userAgent']['toLowerCase']()),_0x5cbdd1['_navigator']&&_0x5cbdd1['_navigator']['standalone']&&!_0x2748e8||_0x5cbdd1['_navigator']&&!_0x5cbdd1['_navigator']['standalone']&&!_0x2748e8))_0x5cbdd1['usingWebAudio']=!0x1;
_0x5cbdd1['usingWebAudio']&&(_0x5cbdd1['masterGain']='undefined'===typeof _0x5cbdd1['ctx']['createGain']?_0x5cbdd1['ctx']['createGainNode']():_0x5cbdd1['ctx']['createGain'](),_0x5cbdd1['masterGain']['gain']['setValueAtTime'](_0x5cbdd1['_muted']?0x0:0x1,_0x5cbdd1['ctx']['currentTime']),_0x5cbdd1['masterGain']['connect'](_0x5cbdd1['ctx']['destination']));
_0x5cbdd1['_setup']();

};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x5cbdd1,'Howl':_0x28ebaf
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x5cbdd1,exports['Howl']=_0x28ebaf);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x4b4258,window['Howler']=_0x5cbdd1,window['Howl']=_0x28ebaf,window['Sound']=_0x5beba1):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x4b4258,global['Howler']=_0x5cbdd1,global['Howl']=_0x28ebaf,global['Sound']=_0x5beba1);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x3126a0){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x5b182c=this['_howls']['length']-0x1;
0x0<=_0x5b182c;
_0x5b182c--)this['_howls'][_0x5b182c]['stereo'](_0x3126a0);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0xefa68,_0x13f16c,_0x22c501){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x13f16c='number'!==typeof _0x13f16c?this['_pos'][0x1]:_0x13f16c;
_0x22c501='number'!==typeof _0x22c501?this['_pos'][0x2]:_0x22c501;
if('number'===typeof _0xefa68)this['_pos']=[_0xefa68,_0x13f16c,_0x22c501],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x2f6948,_0x6890ce,_0x186763,_0xaa961e,_0x589cff,_0x2f145b){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x1ee22d=this['_orientation'];
_0x6890ce='number'!==typeof _0x6890ce?_0x1ee22d[0x1]:_0x6890ce;
_0x186763='number'!==typeof _0x186763?_0x1ee22d[0x2]:_0x186763;
_0xaa961e='number'!==typeof _0xaa961e?_0x1ee22d[0x3]:_0xaa961e;
_0x589cff='number'!==typeof _0x589cff?_0x1ee22d[0x4]:_0x589cff;
_0x2f145b='number'!==typeof _0x2f145b?_0x1ee22d[0x5]:_0x2f145b;
if('number'===typeof _0x2f6948)this['_orientation']=[_0x2f6948,_0x6890ce,_0x186763,_0xaa961e,_0x589cff,_0x2f145b],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x2f6948,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x6890ce,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x186763,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x2f6948,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x6890ce,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x186763,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x2f6948,_0x6890ce,_0x186763,_0xaa961e,_0x589cff,_0x2f145b);
else return _0x1ee22d;
return this;

};
var _0x5d50bc=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x550b79){
this['_orientation']=_0x550b79['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x550b79['stereo']||null;
this['_pos']=_0x550b79['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x550b79['coneInnerAngle']?_0x550b79['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x550b79['coneOuterAngle']?_0x550b79['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x550b79['coneOuterGain']?_0x550b79['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x550b79['distanceModel']?_0x550b79['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x550b79['maxDistance']?_0x550b79['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x550b79['panningModel']?_0x550b79['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x550b79['refDistance']?_0x550b79['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x550b79['rolloffFactor']?_0x550b79['rolloffFactor']:0x1
};
this['_onstereo']=_0x550b79['onstereo']?[{
'fn':_0x550b79['onstereo']
}]:[];
this['_onpos']=_0x550b79['onpos']?[{
'fn':_0x550b79['onpos']
}]:[];
this['_onorientation']=_0x550b79['onorientation']?[{
'fn':_0x550b79['onorientation']
}]:[];
return _0x5d50bc['call'](this,_0x550b79);

};
Howl['prototype']['stereo']=function(_0x543581,_0x570241){
var _0x3482b5=this;
if(!_0x3482b5['_webAudio'])return _0x3482b5;
if('loaded'!==_0x3482b5['_state'])return _0x3482b5['_queue']['push']({
'event':'stereo','action':function(){
_0x3482b5['stereo'](_0x543581,_0x570241);

}
}),_0x3482b5;
var _0x401c50='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x570241)if('number'===typeof _0x543581)_0x3482b5['_stereo']=_0x543581,_0x3482b5['_pos']=[_0x543581,0x0,0x0];
else return _0x3482b5['_stereo'];
for(var _0x34db49=_0x3482b5['_getSoundIds'](_0x570241),_0x5e9b41=0x0;
_0x5e9b41<_0x34db49['length'];
_0x5e9b41++){
var _0x53b405=_0x3482b5['_soundById'](_0x34db49[_0x5e9b41]);
if(_0x53b405)if('number'===typeof _0x543581)_0x53b405['_stereo']=_0x543581,_0x53b405['_pos']=[_0x543581,0x0,0x0],_0x53b405['_node']&&(_0x53b405['_pannerAttr']['panningModel']='equalpower',(!_0x53b405['_panner']||!_0x53b405['_panner']['pan'])&&_0x173916(_0x53b405,_0x401c50),'spatial'===_0x401c50?'undefined'!==typeof _0x53b405['_panner']['positionX']?(_0x53b405['_panner']['positionX']['setValueAtTime'](_0x543581,Howler['ctx']['currentTime']),_0x53b405['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x53b405['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x53b405['_panner']['setPosition'](_0x543581,0x0,0x0):_0x53b405['_panner']['pan']['setValueAtTime'](_0x543581,Howler['ctx']['currentTime'])),_0x3482b5['_emit']('stereo',_0x53b405['_id']);
else return _0x53b405['_stereo'];

}return _0x3482b5;

};
Howl['prototype']['pos']=function(_0x260a78,_0x5e8248,_0x2016e5,_0x24a447){
var _0x1364fd=this;
if(!_0x1364fd['_webAudio'])return _0x1364fd;
if('loaded'!==_0x1364fd['_state'])return _0x1364fd['_queue']['push']({
'event':'pos','action':function(){
_0x1364fd['pos'](_0x260a78,_0x5e8248,_0x2016e5,_0x24a447);

}
}),_0x1364fd;
_0x5e8248='number'!==typeof _0x5e8248?0x0:_0x5e8248;
_0x2016e5='number'!==typeof _0x2016e5?-0.5:_0x2016e5;
if('undefined'===typeof _0x24a447)if('number'===typeof _0x260a78)_0x1364fd['_pos']=[_0x260a78,_0x5e8248,_0x2016e5];
else return _0x1364fd['_pos'];
for(var _0x4ddfff=_0x1364fd['_getSoundIds'](_0x24a447),_0x56fe91=0x0;
_0x56fe91<_0x4ddfff['length'];
_0x56fe91++){
var _0x4ada9d=_0x1364fd['_soundById'](_0x4ddfff[_0x56fe91]);
if(_0x4ada9d)if('number'===typeof _0x260a78)_0x4ada9d['_pos']=[_0x260a78,_0x5e8248,_0x2016e5],_0x4ada9d['_node']&&((!_0x4ada9d['_panner']||_0x4ada9d['_panner']['pan'])&&_0x173916(_0x4ada9d,'spatial'),'undefined'!==typeof _0x4ada9d['_panner']['positionX']?(_0x4ada9d['_panner']['positionX']['setValueAtTime'](_0x260a78,Howler['ctx']['currentTime']),_0x4ada9d['_panner']['positionY']['setValueAtTime'](_0x5e8248,Howler['ctx']['currentTime']),_0x4ada9d['_panner']['positionZ']['setValueAtTime'](_0x2016e5,Howler['ctx']['currentTime'])):_0x4ada9d['_panner']['setOrientation'](_0x260a78,_0x5e8248,_0x2016e5)),_0x1364fd['_emit']('pos',_0x4ada9d['_id']);
else return _0x4ada9d['_pos'];

}return _0x1364fd;

};
Howl['prototype']['orientation']=function(_0x2aa8f5,_0x34b7c1,_0x2fd8ec,_0x10c5ae){
var _0x16fbf4=this;
if(!_0x16fbf4['_webAudio'])return _0x16fbf4;
if('loaded'!==_0x16fbf4['_state'])return _0x16fbf4['_queue']['push']({
'event':'orientation','action':function(){
_0x16fbf4['orientation'](_0x2aa8f5,_0x34b7c1,_0x2fd8ec,_0x10c5ae);

}
}),_0x16fbf4;
_0x34b7c1='number'!==typeof _0x34b7c1?_0x16fbf4['_orientation'][0x1]:_0x34b7c1;
_0x2fd8ec='number'!==typeof _0x2fd8ec?_0x16fbf4['_orientation'][0x2]:_0x2fd8ec;
if('undefined'===typeof _0x10c5ae)if('number'===typeof _0x2aa8f5)_0x16fbf4['_orientation']=[_0x2aa8f5,_0x34b7c1,_0x2fd8ec];
else return _0x16fbf4['_orientation'];
for(var _0x588c66=_0x16fbf4['_getSoundIds'](_0x10c5ae),_0x192e17=0x0;
_0x192e17<_0x588c66['length'];
_0x192e17++){
var _0x10f62b=_0x16fbf4['_soundById'](_0x588c66[_0x192e17]);
if(_0x10f62b)if('number'===typeof _0x2aa8f5)_0x10f62b['_orientation']=[_0x2aa8f5,_0x34b7c1,_0x2fd8ec],_0x10f62b['_node']&&(_0x10f62b['_panner']||(_0x10f62b['_pos']||(_0x10f62b['_pos']=_0x16fbf4['_pos']||[0x0,0x0,-0.5]),_0x173916(_0x10f62b,'spatial')),'undefined'!==typeof _0x10f62b['_panner']['orientationX']?(_0x10f62b['_panner']['orientationX']['setValueAtTime'](_0x2aa8f5,Howler['ctx']['currentTime']),_0x10f62b['_panner']['orientationY']['setValueAtTime'](_0x34b7c1,Howler['ctx']['currentTime']),_0x10f62b['_panner']['orientationZ']['setValueAtTime'](_0x2fd8ec,Howler['ctx']['currentTime'])):_0x10f62b['_panner']['setOrientation'](_0x2aa8f5,_0x34b7c1,_0x2fd8ec)),_0x16fbf4['_emit']('orientation',_0x10f62b['_id']);
else return _0x10f62b['_orientation'];

}return _0x16fbf4;

};
Howl['prototype']['pannerAttr']=function(){
var _0x640a22=arguments,_0x4b7da4,_0x1f7d53;
if(!this['_webAudio'])return this;
if(0x0===_0x640a22['length'])return this['_pannerAttr'];
if(0x1===_0x640a22['length'])if('object'===typeof _0x640a22[0x0])_0x4b7da4=_0x640a22[0x0],'undefined'===typeof _0x1f7d53&&(_0x4b7da4['pannerAttr']||(_0x4b7da4['pannerAttr']={
'coneInnerAngle':_0x4b7da4['coneInnerAngle'],'coneOuterAngle':_0x4b7da4['coneOuterAngle'],'coneOuterGain':_0x4b7da4['coneOuterGain'],'distanceModel':_0x4b7da4['distanceModel'],'maxDistance':_0x4b7da4['maxDistance'],'refDistance':_0x4b7da4['refDistance'],'rolloffFactor':_0x4b7da4['rolloffFactor'],'panningModel':_0x4b7da4['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4b7da4['pannerAttr']['coneInnerAngle']?_0x4b7da4['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4b7da4['pannerAttr']['coneOuterAngle']?_0x4b7da4['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4b7da4['pannerAttr']['coneOuterGain']?_0x4b7da4['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4b7da4['pannerAttr']['distanceModel']?_0x4b7da4['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x4b7da4['pannerAttr']['maxDistance']?_0x4b7da4['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x4b7da4['pannerAttr']['refDistance']?_0x4b7da4['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x4b7da4['pannerAttr']['rolloffFactor']?_0x4b7da4['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x4b7da4['pannerAttr']['panningModel']?_0x4b7da4['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x640a22=this['_soundById'](parseInt(_0x640a22[0x0],0xa)))?_0x640a22['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x640a22['length']&&(_0x4b7da4=_0x640a22[0x0],_0x1f7d53=parseInt(_0x640a22[0x1],0xa));
_0x1f7d53=this['_getSoundIds'](_0x1f7d53);
for(var _0x257647=0x0;
_0x257647<_0x1f7d53['length'];
_0x257647++)if(_0x640a22=this['_soundById'](_0x1f7d53[_0x257647])){
var _0x263da9=_0x640a22['_pannerAttr'],_0x263da9={
'coneInnerAngle':'undefined'!==typeof _0x4b7da4['coneInnerAngle']?_0x4b7da4['coneInnerAngle']:_0x263da9['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4b7da4['coneOuterAngle']?_0x4b7da4['coneOuterAngle']:_0x263da9['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4b7da4['coneOuterGain']?_0x4b7da4['coneOuterGain']:_0x263da9['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4b7da4['distanceModel']?_0x4b7da4['distanceModel']:_0x263da9['distanceModel'],'maxDistance':'undefined'!==typeof _0x4b7da4['maxDistance']?_0x4b7da4['maxDistance']:_0x263da9['maxDistance'],'refDistance':'undefined'!==typeof _0x4b7da4['refDistance']?_0x4b7da4['refDistance']:_0x263da9['refDistance'],'rolloffFactor':'undefined'!==typeof _0x4b7da4['rolloffFactor']?_0x4b7da4['rolloffFactor']:_0x263da9['rolloffFactor'],'panningModel':'undefined'!==typeof _0x4b7da4['panningModel']?_0x4b7da4['panningModel']:_0x263da9['panningModel']
},_0x510b41=_0x640a22['_panner'];
_0x510b41?(_0x510b41['coneInnerAngle']=_0x263da9['coneInnerAngle'],_0x510b41['coneOuterAngle']=_0x263da9['coneOuterAngle'],_0x510b41['coneOuterGain']=_0x263da9['coneOuterGain'],_0x510b41['distanceModel']=_0x263da9['distanceModel'],_0x510b41['maxDistance']=_0x263da9['maxDistance'],_0x510b41['refDistance']=_0x263da9['refDistance'],_0x510b41['rolloffFactor']=_0x263da9['rolloffFactor'],_0x510b41['panningModel']=_0x263da9['panningModel']):(_0x640a22['_pos']||(_0x640a22['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x173916(_0x640a22,'spatial'));

}return this;

};
var _0x4ea9ce=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x4fdeda=this['_parent'];
this['_orientation']=_0x4fdeda['_orientation'];
this['_stereo']=_0x4fdeda['_stereo'];
this['_pos']=_0x4fdeda['_pos'];
this['_pannerAttr']=_0x4fdeda['_pannerAttr'];
_0x4ea9ce['call'](this);
this['_stereo']?_0x4fdeda['stereo'](this['_stereo']):this['_pos']&&_0x4fdeda['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x280a1f=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x1b6c06=this['_parent'];
this['_orientation']=_0x1b6c06['_orientation'];
this['_stereo']=_0x1b6c06['_stereo'];
this['_pos']=_0x1b6c06['_pos'];
this['_pannerAttr']=_0x1b6c06['_pannerAttr'];
this['_stereo']?_0x1b6c06['stereo'](this['_stereo']):this['_pos']?_0x1b6c06['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x1b6c06['_refreshBuffer'](this));
return _0x280a1f['call'](this);

};
var _0x173916=function(_0x41ca3c,_0x3f9c25){
'spatial'===(_0x3f9c25||'spatial')?(_0x41ca3c['_panner']=Howler['ctx']['createPanner'](),_0x41ca3c['_panner']['coneInnerAngle']=_0x41ca3c['_pannerAttr']['coneInnerAngle'],_0x41ca3c['_panner']['coneOuterAngle']=_0x41ca3c['_pannerAttr']['coneOuterAngle'],_0x41ca3c['_panner']['coneOuterGain']=_0x41ca3c['_pannerAttr']['coneOuterGain'],_0x41ca3c['_panner']['distanceModel']=_0x41ca3c['_pannerAttr']['distanceModel'],_0x41ca3c['_panner']['maxDistance']=_0x41ca3c['_pannerAttr']['maxDistance'],_0x41ca3c['_panner']['refDistance']=_0x41ca3c['_pannerAttr']['refDistance'],_0x41ca3c['_panner']['rolloffFactor']=_0x41ca3c['_pannerAttr']['rolloffFactor'],_0x41ca3c['_panner']['panningModel']=_0x41ca3c['_pannerAttr']['panningModel'],'undefined'!==typeof _0x41ca3c['_panner']['positionX']?(_0x41ca3c['_panner']['positionX']['setValueAtTime'](_0x41ca3c['_pos'][0x0],Howler['ctx']['currentTime']),_0x41ca3c['_panner']['positionY']['setValueAtTime'](_0x41ca3c['_pos'][0x1],Howler['ctx']['currentTime']),_0x41ca3c['_panner']['positionZ']['setValueAtTime'](_0x41ca3c['_pos'][0x2],Howler['ctx']['currentTime'])):_0x41ca3c['_panner']['setPosition'](_0x41ca3c['_pos'][0x0],_0x41ca3c['_pos'][0x1],_0x41ca3c['_pos'][0x2]),'undefined'!==typeof _0x41ca3c['_panner']['orientationX']?(_0x41ca3c['_panner']['orientationX']['setValueAtTime'](_0x41ca3c['_orientation'][0x0],Howler['ctx']['currentTime']),_0x41ca3c['_panner']['orientationY']['setValueAtTime'](_0x41ca3c['_orientation'][0x1],Howler['ctx']['currentTime']),_0x41ca3c['_panner']['orientationZ']['setValueAtTime'](_0x41ca3c['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x41ca3c['_panner']['setOrientation'](_0x41ca3c['_orientation'][0x0],_0x41ca3c['_orientation'][0x1],_0x41ca3c['_orientation'][0x2])):(_0x41ca3c['_panner']=Howler['ctx']['createStereoPanner'](),_0x41ca3c['_panner']['pan']['setValueAtTime'](_0x41ca3c['_stereo'],Howler['ctx']['currentTime']));
_0x41ca3c['_panner']['connect'](_0x41ca3c['_node']);
_0x41ca3c['_paused']||_0x41ca3c['_parent']['pause'](_0x41ca3c['_id'],!0x0)['play'](_0x41ca3c['_id'],!0x0);

};

}());
!function(_0x3f26b6,_0xc29f19){
'object'==typeof exports&&'undefined'!=typeof module?_0xc29f19():'function'==typeof define&&define['amd']?define(_0xc29f19):_0xc29f19();

}(0x0,function(){
function _0x445a05(_0x5b4eec){
var _0x1b57ec=this['constructor'];
return this['then'](function(_0x422e37){
return _0x1b57ec['resolve'](_0x5b4eec())['then'](function(){
return _0x422e37;

});

},function(_0x4c990e){
return _0x1b57ec['resolve'](_0x5b4eec())['then'](function(){
return _0x1b57ec['reject'](_0x4c990e);

});

});

}function _0x1f1880(){

}function _0x195dda(_0x3338b9){
if(!(this instanceof _0x195dda))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x3338b9)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x5c2c5e(_0x3338b9,this);

}function _0x1d584a(_0x576d16,_0xb34398){
for(;
0x3===_0x576d16['_state'];
)_0x576d16=_0x576d16['_value'];
0x0!==_0x576d16['_state']?(_0x576d16['_handled']=!0x0,_0x195dda['_immediateFn'](function(){
var _0x187daa=0x1===_0x576d16['_state']?_0xb34398['onFulfilled']:_0xb34398['onRejected'];
if(null!==_0x187daa){
var _0x15e7f0;
try{
_0x15e7f0=_0x187daa(_0x576d16['_value']);

}catch(_0x2473a6){
return void _0x1b718c(_0xb34398['promise'],_0x2473a6);

}_0x9abb34(_0xb34398['promise'],_0x15e7f0);

}else(0x1===_0x576d16['_state']?_0x9abb34:_0x1b718c)(_0xb34398['promise'],_0x576d16['_value']);

})):_0x576d16['_deferreds']['push'](_0xb34398);

}function _0x9abb34(_0x4db590,_0x2d2b41){
try{
if(_0x2d2b41===_0x4db590)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x2d2b41&&('object'==typeof _0x2d2b41||'function'==typeof _0x2d2b41)){
var _0x98779b=_0x2d2b41['then'];
if(_0x2d2b41 instanceof _0x195dda)return _0x4db590['_state']=0x3,_0x4db590['_value']=_0x2d2b41,void _0x16eaa5(_0x4db590);
if('function'==typeof _0x98779b)return void _0x5c2c5e(function(){
_0x98779b['apply'](_0x2d2b41,arguments);

},_0x4db590);

}_0x4db590['_state']=0x1;
_0x4db590['_value']=_0x2d2b41;
_0x16eaa5(_0x4db590);

}catch(_0x3f73b5){
_0x1b718c(_0x4db590,_0x3f73b5);

}
}function _0x1b718c(_0xba65fd,_0x5c044c){
_0xba65fd['_state']=0x2;
_0xba65fd['_value']=_0x5c044c;
_0x16eaa5(_0xba65fd);

}function _0x16eaa5(_0x8ebab1){
0x2===_0x8ebab1['_state']&&0x0===_0x8ebab1['_deferreds']['length']&&_0x195dda['_immediateFn'](function(){
_0x8ebab1['_handled']||_0x195dda['_unhandledRejectionFn'](_0x8ebab1['_value']);

});
for(var _0x72a144=0x0,_0x433a09=_0x8ebab1['_deferreds']['length'];
_0x433a09>_0x72a144;
_0x72a144++)_0x1d584a(_0x8ebab1,_0x8ebab1['_deferreds'][_0x72a144]);
_0x8ebab1['_deferreds']=null;

}function _0x5c2c5e(_0x46628f,_0x169912){
var _0x19304a=!0x1;
try{
_0x46628f(function(_0x1c39fb){
_0x19304a||(_0x19304a=!0x0,_0x9abb34(_0x169912,_0x1c39fb));

},function(_0x1686b8){
_0x19304a||(_0x19304a=!0x0,_0x1b718c(_0x169912,_0x1686b8));

});

}catch(_0x4d506){
_0x19304a||(_0x19304a=!0x0,_0x1b718c(_0x169912,_0x4d506));

}
}var _0x2d2d00=setTimeout;
_0x195dda['prototype']['catch']=function(_0x3b757d){
return this['then'](null,_0x3b757d);

};
_0x195dda['prototype']['then']=function(_0x27dff1,_0x2804f4){
var _0x126ae5=new this['constructor'](_0x1f1880);
return _0x1d584a(this,new function(_0x388e05,_0xa5e934,_0x4a5da8){
this['onFulfilled']='function'==typeof _0x388e05?_0x388e05:null;
this['onRejected']='function'==typeof _0xa5e934?_0xa5e934:null;
this['promise']=_0x4a5da8;

}(_0x27dff1,_0x2804f4,_0x126ae5)),_0x126ae5;

};
_0x195dda['prototype']['finally']=_0x445a05;
_0x195dda['all']=function(_0x222525){
return new _0x195dda(function(_0x20e6aa,_0x541278){
function _0x731a3a(_0x4f6694,_0x2a6ed9){
try{
if(_0x2a6ed9&&('object'==typeof _0x2a6ed9||'function'==typeof _0x2a6ed9)){
var _0x40fcd3=_0x2a6ed9['then'];
if('function'==typeof _0x40fcd3)return void _0x40fcd3['call'](_0x2a6ed9,function(_0x5848d9){
_0x731a3a(_0x4f6694,_0x5848d9);

},_0x541278);

}_0x23ed05[_0x4f6694]=_0x2a6ed9;
0x0==--_0x47111c&&_0x20e6aa(_0x23ed05);

}catch(_0x559e61){
_0x541278(_0x559e61);

}
}if(!_0x222525||'undefined'==typeof _0x222525['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x23ed05=Array['prototype']['slice']['call'](_0x222525);
if(0x0===_0x23ed05['length'])return _0x20e6aa([]);
for(var _0x47111c=_0x23ed05['length'],_0x20ec32=0x0;
_0x23ed05['length']>_0x20ec32;
_0x20ec32++)_0x731a3a(_0x20ec32,_0x23ed05[_0x20ec32]);

});

};
_0x195dda['resolve']=function(_0x33cda8){
return _0x33cda8&&'object'==typeof _0x33cda8&&_0x33cda8['constructor']===_0x195dda?_0x33cda8:new _0x195dda(function(_0x61fec1){
_0x61fec1(_0x33cda8);

});

};
_0x195dda['reject']=function(_0x3569ac){
return new _0x195dda(function(_0x2e950d,_0x25a4df){
_0x25a4df(_0x3569ac);

});

};
_0x195dda['race']=function(_0x3de067){
return new _0x195dda(function(_0x347870,_0x204858){
for(var _0x291a0e=0x0,_0x1a43bc=_0x3de067['length'];
_0x1a43bc>_0x291a0e;
_0x291a0e++)_0x3de067[_0x291a0e]['then'](_0x347870,_0x204858);

});

};
_0x195dda['_immediateFn']='function'==typeof setImmediate&&function(_0x454693){
setImmediate(_0x454693);

}||function(_0x133f70){
_0x2d2d00(_0x133f70,0x0);

};
_0x195dda['_unhandledRejectionFn']=function(_0x29e924){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x29e924);

};
var _0x2a9610=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x2a9610?_0x2a9610['Promise']['prototype']['finally']||(_0x2a9610['Promise']['prototype']['finally']=_0x445a05):_0x2a9610['Promise']=_0x195dda;

});
(function(){
function _0x47d745(_0x24eed3,_0x187fac){
document['addEventListener']?_0x24eed3['addEventListener']('scroll',_0x187fac,!0x1):_0x24eed3['attachEvent']('scroll',_0x187fac);

}function _0x28a9ee(_0x293bfa){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x293bfa));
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

}function _0x2c1124(_0x17f907,_0x40fac5){
_0x17f907['a']['style']['cssText']='max-width:none;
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
font:'+_0x40fac5+';
';

}function _0x548db2(_0x1aff56){
var _0x5b09fe=_0x1aff56['a']['offsetWidth'],_0x1aa9e7=_0x5b09fe+0x64;
_0x1aff56['f']['style']['width']=_0x1aa9e7+'px';
_0x1aff56['c']['scrollLeft']=_0x1aa9e7;
_0x1aff56['b']['scrollLeft']=_0x1aff56['b']['scrollWidth']+0x64;
return _0x1aff56['g']!==_0x5b09fe?(_0x1aff56['g']=_0x5b09fe,!0x0):!0x1;

}function _0x100473(_0x186986,_0x547823){
function _0x38fbef(){
var _0x5ed2e6=_0x452a58;
_0x548db2(_0x5ed2e6)&&_0x5ed2e6['a']['parentNode']&&_0x547823(_0x5ed2e6['g']);

}var _0x452a58=_0x186986;
_0x47d745(_0x186986['b'],_0x38fbef);
_0x47d745(_0x186986['c'],_0x38fbef);
_0x548db2(_0x186986);

}function _0x4255d4(_0x3569ee,_0x46d805){
var _0x3258af=_0x46d805||{

};
this['family']=_0x3569ee;
this['style']=_0x3258af['style']||'normal';
this['weight']=_0x3258af['weight']||'normal';
this['stretch']=_0x3258af['stretch']||'normal';

}function _0x42a4da(){
null===_0x360543&&(_0x360543=!!document['fonts']);
return _0x360543;

}function _0x52339d(){
if(null===_0x38e6ed){
var _0x5619c1=document['createElement']('div');
try{
_0x5619c1['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x3a6e1c){

}_0x38e6ed=''!==_0x5619c1['style']['font'];

}return _0x38e6ed;

}function _0x41a5ce(_0x474508,_0x554e8b){
return[_0x474508['style'],_0x474508['weight'],_0x52339d()?_0x474508['stretch']:'','100px',_0x554e8b]['join']('\x20');

}var _0x49848a=null,_0x576a48=null,_0x38e6ed=null,_0x360543=null;
_0x4255d4['prototype']['load']=function(_0x520cd1,_0x5a1098){
var _0x432b9a=this,_0x3d129a=_0x520cd1||'BESbswy',_0xce311a=0x0,_0x13edd7=_0x5a1098||0xbb8,_0x2da63f=new Date()['getTime']();
return new Promise(function(_0x48c1f0,_0x1527e5){
var _0x4525cf;
if(_0x4525cf=_0x42a4da())null===_0x576a48&&(_0x42a4da()&&/Apple/['test'](window['navigator']['vendor'])?(_0x4525cf=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x576a48=!!_0x4525cf&&0x25b>parseInt(_0x4525cf[0x1],0xa)):_0x576a48=!0x1),_0x4525cf=!_0x576a48;
if(_0x4525cf){
_0x4525cf=new Promise(function(_0x5b94fb,_0x5187e8){
function _0x3472cb(){
new Date()['getTime']()-_0x2da63f>=_0x13edd7?_0x5187e8(Error(''+_0x13edd7+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x41a5ce(_0x432b9a,'\x22'+_0x432b9a['family']+'\x22'),_0x3d129a)['then'](function(_0x287378){
0x1<=_0x287378['length']?_0x5b94fb():setTimeout(_0x3472cb,0x19);

},_0x5187e8);

}_0x3472cb();

});
var _0xf88018=new Promise(function(_0x1787b2,_0x5a32ca){
_0xce311a=setTimeout(function(){
_0x5a32ca(Error(''+_0x13edd7+'ms\x20timeout\x20exceeded'));

},_0x13edd7);

});
Promise['race']([_0xf88018,_0x4525cf])['then'](function(){
clearTimeout(_0xce311a);
_0x48c1f0(_0x432b9a);

},_0x1527e5);

}else{
var _0x2954a2=function(){
function _0x5b5bd0(){
var _0xea8410;
if(_0xea8410=-0x1!=_0x1bd06e&&-0x1!=_0x4c297b||-0x1!=_0x1bd06e&&-0x1!=_0x112a81||-0x1!=_0x4c297b&&-0x1!=_0x112a81)(_0xea8410=_0x1bd06e!=_0x4c297b&&_0x1bd06e!=_0x112a81&&_0x4c297b!=_0x112a81)||(null===_0x49848a&&(_0xea8410=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x49848a=!!_0xea8410&&(0x218>parseInt(_0xea8410[0x1],0xa)||0x218===parseInt(_0xea8410[0x1],0xa)&&0xb>=parseInt(_0xea8410[0x2],0xa))),_0xea8410=_0x49848a&&(_0x1bd06e==_0x4d4d58&&_0x4c297b==_0x4d4d58&&_0x112a81==_0x4d4d58||_0x1bd06e==_0x5650a9&&_0x4c297b==_0x5650a9&&_0x112a81==_0x5650a9||_0x1bd06e==_0x1385cf&&_0x4c297b==_0x1385cf&&_0x112a81==_0x1385cf)),_0xea8410=!_0xea8410;
_0xea8410&&(_0xe2b613['parentNode']&&_0xe2b613['parentNode']['removeChild'](_0xe2b613),clearTimeout(_0xce311a),_0x48c1f0(_0x432b9a));

}function _0xccf194(){
if(new Date()['getTime']()-_0x2da63f>=_0x13edd7)_0xe2b613['parentNode']&&_0xe2b613['parentNode']['removeChild'](_0xe2b613),_0x1527e5(Error(''+_0x13edd7+'ms\x20timeout\x20exceeded'));
else{
var _0x3c0a29=document['hidden'];
if(!0x0===_0x3c0a29||void 0x0===_0x3c0a29)_0x1bd06e=_0x477e0b['a']['offsetWidth'],_0x4c297b=_0x372fe9['a']['offsetWidth'],_0x112a81=_0x3f79a5['a']['offsetWidth'],_0x5b5bd0();
_0xce311a=setTimeout(_0xccf194,0x32);

}
}var _0x477e0b=new _0x28a9ee(_0x3d129a),_0x372fe9=new _0x28a9ee(_0x3d129a),_0x3f79a5=new _0x28a9ee(_0x3d129a),_0x1bd06e=-0x1,_0x4c297b=-0x1,_0x112a81=-0x1,_0x4d4d58=-0x1,_0x5650a9=-0x1,_0x1385cf=-0x1,_0xe2b613=document['createElement']('div');
_0xe2b613['dir']='ltr';
_0x2c1124(_0x477e0b,_0x41a5ce(_0x432b9a,'sans-serif'));
_0x2c1124(_0x372fe9,_0x41a5ce(_0x432b9a,'serif'));
_0x2c1124(_0x3f79a5,_0x41a5ce(_0x432b9a,'monospace'));
_0xe2b613['appendChild'](_0x477e0b['a']);
_0xe2b613['appendChild'](_0x372fe9['a']);
_0xe2b613['appendChild'](_0x3f79a5['a']);
document['body']['appendChild'](_0xe2b613);
_0x4d4d58=_0x477e0b['a']['offsetWidth'];
_0x5650a9=_0x372fe9['a']['offsetWidth'];
_0x1385cf=_0x3f79a5['a']['offsetWidth'];
_0xccf194();
_0x100473(_0x477e0b,function(_0x4d614c){
_0x1bd06e=_0x4d614c;
_0x5b5bd0();

});
_0x2c1124(_0x477e0b,_0x41a5ce(_0x432b9a,'\x22'+_0x432b9a['family']+'\x22,sans-serif'));
_0x100473(_0x372fe9,function(_0x402f42){
_0x4c297b=_0x402f42;
_0x5b5bd0();

});
_0x2c1124(_0x372fe9,_0x41a5ce(_0x432b9a,'\x22'+_0x432b9a['family']+'\x22,serif'));
_0x100473(_0x3f79a5,function(_0x1fe495){
_0x112a81=_0x1fe495;
_0x5b5bd0();

});
_0x2c1124(_0x3f79a5,_0x41a5ce(_0x432b9a,'\x22'+_0x432b9a['family']+'\x22,monospace'));

};
document['body']?_0x2954a2():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3e668e(){
document['removeEventListener']('DOMContentLoaded',_0x3e668e);
_0x2954a2();

}):document['attachEvent']('onreadystatechange',function _0x380052(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x380052),_0x2954a2();

});

}
});

};
'object'===typeof module?module['exports']=_0x4255d4:(window['FontFaceObserver']=_0x4255d4,window['FontFaceObserver']['prototype']['load']=_0x4255d4['prototype']['load']);

}());
(function(_0x5a5f62){
Number['prototype']['map']=function(_0x1c344a,_0x4b3a3c,_0x2f3769,_0x11c4e8){
return _0x2f3769+(_0x11c4e8-_0x2f3769)*((this-_0x1c344a)/(_0x4b3a3c-_0x1c344a));

};
Number['prototype']['limit']=function(_0x5099bf,_0xb36763){
return Math['min'](_0xb36763,Math['max'](_0x5099bf,this));

};
Number['prototype']['round']=function(_0x42e9a5){
_0x42e9a5=Math['pow'](0xa,_0x42e9a5||0x0);
return Math['round'](this*_0x42e9a5)/_0x42e9a5;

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
Array['prototype']['erase']=function(_0x42b8bd){
for(var _0x4fa57c=this['length'];
_0x4fa57c--;
)this[_0x4fa57c]===_0x42b8bd&&this['splice'](_0x4fa57c,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x15422d){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x5eb276=Array['prototype']['slice']['call'](arguments,0x1),_0x447022=this,_0x4e708b=function(){

},_0x375fbb=function(){
return _0x447022['apply'](this instanceof _0x4e708b&&_0x15422d?this:_0x15422d,_0x5eb276['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x4e708b['prototype']=this['prototype'];
_0x375fbb['prototype']=new _0x4e708b();
return _0x375fbb;

};
_0x5a5f62['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x5a5f62,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x5a5f62['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x358b14){
return'#'==_0x358b14['charAt'](0x0)?document['getElementById'](_0x358b14['substr'](0x1)):document['getElementsByTagName'](_0x358b14);

},'$new':function(_0x4a1cd7){
return document['createElement'](_0x4a1cd7);

},'copy':function(_0x5c31ef){
if(!_0x5c31ef||'object'!=typeof _0x5c31ef||_0x5c31ef instanceof HTMLElement||_0x5c31ef instanceof ig['Class'])return _0x5c31ef;
if(_0x5c31ef instanceof Array)for(var _0x159b62=[],_0x540c70=0x0,_0x50251e=_0x5c31ef['length'];
_0x540c70<_0x50251e;
_0x540c70++)_0x159b62[_0x540c70]=ig['copy'](_0x5c31ef[_0x540c70]);
else for(_0x540c70 in(_0x159b62={

},_0x5c31ef))_0x159b62[_0x540c70]=ig['copy'](_0x5c31ef[_0x540c70]);
return _0x159b62;

},'merge':function(_0x20d28a,_0xa4af3c){
for(var _0x29ff95 in _0xa4af3c){
var _0x44f3fd=_0xa4af3c[_0x29ff95];
if('object'!=typeof _0x44f3fd||_0x44f3fd instanceof HTMLElement||_0x44f3fd instanceof ig['Class']||null===_0x44f3fd)_0x20d28a[_0x29ff95]=_0x44f3fd;
else{
if(!_0x20d28a[_0x29ff95]||'object'!=typeof _0x20d28a[_0x29ff95])_0x20d28a[_0x29ff95]=_0x44f3fd instanceof Array?[]:{

};
ig['merge'](_0x20d28a[_0x29ff95],_0x44f3fd);

}
}return _0x20d28a;

},'ksort':function(_0x237dab){
if(!_0x237dab||'object'!=typeof _0x237dab)return[];
var _0x131484=[],_0x1c4709=[],_0x1c4ee5;
for(_0x1c4ee5 in _0x237dab)_0x131484['push'](_0x1c4ee5);
_0x131484['sort']();
for(_0x1c4ee5=0x0;
_0x1c4ee5<_0x131484['length'];
_0x1c4ee5++)_0x1c4709['push'](_0x237dab[_0x131484[_0x1c4ee5]]);
return _0x1c4709;

},'setVendorAttribute':function(_0x5b6813,_0x3611c9,_0x3bf074){
var _0x3dd19b=_0x3611c9['charAt'](0x0)['toUpperCase']()+_0x3611c9['substr'](0x1);
_0x5b6813[_0x3611c9]='undefined'!==typeof _0x5b6813['imageSmoothingEnabled']?_0x5b6813['ms'+_0x3dd19b]=_0x5b6813['moz'+_0x3dd19b]=_0x5b6813['o'+_0x3dd19b]=_0x3bf074:_0x5b6813['ms'+_0x3dd19b]=_0x5b6813['moz'+_0x3dd19b]=_0x5b6813['webkit'+_0x3dd19b]=_0x5b6813['o'+_0x3dd19b]=_0x3bf074;

},'getVendorAttribute':function(_0x8f17a5,_0xfdf109){
var _0x48f70c=_0xfdf109['charAt'](0x0)['toUpperCase']()+_0xfdf109['substr'](0x1);
return'undefined'!==typeof _0x8f17a5['imageSmoothingEnabled']?_0x8f17a5[_0xfdf109]||_0x8f17a5['ms'+_0x48f70c]||_0x8f17a5['moz'+_0x48f70c]||_0x8f17a5['o'+_0x48f70c]:_0x8f17a5[_0xfdf109]||_0x8f17a5['ms'+_0x48f70c]||_0x8f17a5['moz'+_0x48f70c]||_0x8f17a5['webkit'+_0x48f70c]||_0x8f17a5['o'+_0x48f70c];

},'normalizeVendorAttribute':function(_0x2b3d3e,_0x1511ed){
var _0x2dead1=ig['getVendorAttribute'](_0x2b3d3e,_0x1511ed);
!_0x2b3d3e[_0x1511ed]&&_0x2dead1&&(_0x2b3d3e[_0x1511ed]=_0x2dead1);

},'getImagePixels':function(_0x222327,_0x57a381,_0x1ffc98,_0x96eeb,_0x1bedce){
var _0x5712f2=ig['$new']('canvas');
_0x5712f2['width']=_0x222327['width'];
_0x5712f2['height']=_0x222327['height'];
var _0x1aecc7=_0x5712f2['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5712f2,_0x1aecc7);
var _0x57ddef=ig['getVendorAttribute'](_0x1aecc7,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x1aecc7,'getImageDataHD');
var _0x1e084d=_0x222327['width']/_0x57ddef,_0x285db5=_0x222327['height']/_0x57ddef;
_0x5712f2['width']=Math['ceil'](_0x1e084d);
_0x5712f2['height']=Math['ceil'](_0x285db5);
_0x1aecc7['drawImage'](_0x222327,0x0,0x0,_0x1e084d,_0x285db5);
return 0x1===_0x57ddef?_0x1aecc7['getImageData'](_0x57a381,_0x1ffc98,_0x96eeb,_0x1bedce):_0x1aecc7['getImageDataHD'](_0x57a381,_0x1ffc98,_0x96eeb,_0x1bedce);

},'module':function(_0x3fb2f2){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x3fb2f2]&&ig['modules'][_0x3fb2f2]['body'])throw'Module\x20\x27'+_0x3fb2f2+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x3fb2f2,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x3fb2f2]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x2ffb67){
ig['_current']['body']=_0x2ffb67;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x22918d){
ig['resources']['push'](_0x22918d);

},'setNocache':function(_0x1e4a63){
ig['nocache']=_0x1e4a63?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x49fcc0,_0x3bbf8a){
ig['modules'][_0x49fcc0]={
'name':_0x49fcc0,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x25f651=ig['prefix']+ig['lib']+_0x49fcc0['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x5956e2=ig['$new']('script');
_0x5956e2['type']='text/javascript';
_0x5956e2['src']=_0x25f651;
_0x5956e2['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x5956e2['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x49fcc0+'\x20at\x20'+_0x25f651+'\x20required\x20from\x20'+_0x3bbf8a;

};
ig['$']('head')[0x0]['appendChild'](_0x5956e2);

},'_execModules':function(){
for(var _0x1f0533=!0x1,_0x1ce7a4=0x0;
_0x1ce7a4<ig['_loadQueue']['length'];
_0x1ce7a4++){
for(var _0x156f86=ig['_loadQueue'][_0x1ce7a4],_0x4492d1=!0x0,_0x19edec=0x0;
_0x19edec<_0x156f86['requires']['length'];
_0x19edec++){
var _0x3544e3=_0x156f86['requires'][_0x19edec];
ig['modules'][_0x3544e3]?ig['modules'][_0x3544e3]['loaded']||(_0x4492d1=!0x1):(_0x4492d1=!0x1,ig['_loadScript'](_0x3544e3,_0x156f86['name']));

}_0x4492d1&&_0x156f86['body']&&(ig['_loadQueue']['splice'](_0x1ce7a4,0x1),_0x156f86['loaded']=!0x0,_0x156f86['body'](),_0x1f0533=!0x0,_0x1ce7a4--);

}if(_0x1f0533)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x1f0533=[];
for(_0x1ce7a4=0x0;
_0x1ce7a4<ig['_loadQueue']['length'];
_0x1ce7a4++){
_0x4492d1=[];
_0x3544e3=ig['_loadQueue'][_0x1ce7a4]['requires'];
for(_0x19edec=0x0;
_0x19edec<_0x3544e3['length'];
_0x19edec++)_0x156f86=ig['modules'][_0x3544e3[_0x19edec]],(!_0x156f86||!_0x156f86['loaded'])&&_0x4492d1['push'](_0x3544e3[_0x19edec]);
_0x1f0533['push'](ig['_loadQueue'][_0x1ce7a4]['name']+'\x20(requires:\x20'+_0x4492d1['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x1f0533['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x5a5f62['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x5a5f62['innerWidth'],'height':_0x5a5f62['innerHeight']
};
ig['ua']['screen']={
'width':_0x5a5f62['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x5a5f62['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x5a5f62||_0x5a5f62['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x5a5f62['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x5a5f62,'requestAnimationFrame');
if(_0x5a5f62['requestAnimationFrame']){
var _0x2b3dcb=0x1,_0x226b41={

};
_0x5a5f62['ig']['setAnimation']=function(_0x568357,_0x46f53f){
var _0x501a9b=_0x2b3dcb++;
_0x226b41[_0x501a9b]=!0x0;
var _0x3e068a=function(){
_0x226b41[_0x501a9b]&&(_0x5a5f62['requestAnimationFrame'](_0x3e068a,_0x46f53f),_0x568357());

};
_0x5a5f62['requestAnimationFrame'](_0x3e068a,_0x46f53f);
return _0x501a9b;

};
_0x5a5f62['ig']['clearAnimation']=function(_0x5b9fbe){
delete _0x226b41[_0x5b9fbe];

};

}else _0x5a5f62['ig']['setAnimation']=function(_0x373d62){
return _0x5a5f62['setInterval'](_0x373d62,0x3e8/0x3c);

},_0x5a5f62['ig']['clearAnimation']=function(_0x509adc){
_0x5a5f62['clearInterval'](_0x509adc);

};
var _0x588025=!0x1,_0x59a5e0=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x366e7c=0x0;
_0x5a5f62['ig']['Class']=function(){

};
var _0x13fe42=function(_0x1d34a8){
var _0xdda184=this['prototype'],_0x2776b2={

},_0x1c8e37;
for(_0x1c8e37 in _0x1d34a8)'function'==typeof _0x1d34a8[_0x1c8e37]&&'function'==typeof _0xdda184[_0x1c8e37]&&_0x59a5e0['test'](_0x1d34a8[_0x1c8e37])?(_0x2776b2[_0x1c8e37]=_0xdda184[_0x1c8e37],_0xdda184[_0x1c8e37]=function(_0x3ade80,_0xb2891d){
return function(){
var _0x4d4f55=this['parent'];
this['parent']=_0x2776b2[_0x3ade80];
var _0x3194ff=_0xb2891d['apply'](this,arguments);
this['parent']=_0x4d4f55;
return _0x3194ff;

};

}(_0x1c8e37,_0x1d34a8[_0x1c8e37])):_0xdda184[_0x1c8e37]=_0x1d34a8[_0x1c8e37];

};
_0x5a5f62['ig']['Class']['extend']=function(_0x4bb758){
function _0x3c2b03(){
if(!_0x588025){
if(this['staticInstantiate']){
var _0x106683=this['staticInstantiate']['apply'](this,arguments);
if(_0x106683)return _0x106683;

}for(var _0x3340d1 in this)'object'==typeof this[_0x3340d1]&&(this[_0x3340d1]=ig['copy'](this[_0x3340d1]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x1ca8d2=this['prototype'];
_0x588025=!0x0;
var _0x44d3be=new this();
_0x588025=!0x1;
for(var _0x6b431a in _0x4bb758)_0x44d3be[_0x6b431a]='function'==typeof _0x4bb758[_0x6b431a]&&'function'==typeof _0x1ca8d2[_0x6b431a]&&_0x59a5e0['test'](_0x4bb758[_0x6b431a])?function(_0x5f4f2d,_0x9347fe){
return function(){
var _0x5255fb=this['parent'];
this['parent']=_0x1ca8d2[_0x5f4f2d];
var _0x3e9698=_0x9347fe['apply'](this,arguments);
this['parent']=_0x5255fb;
return _0x3e9698;

};

}(_0x6b431a,_0x4bb758[_0x6b431a]):_0x4bb758[_0x6b431a];
_0x3c2b03['prototype']=_0x44d3be;
_0x3c2b03['prototype']['constructor']=_0x3c2b03;
_0x3c2b03['extend']=_0x5a5f62['ig']['Class']['extend'];
_0x3c2b03['inject']=_0x13fe42;
_0x3c2b03['classId']=_0x44d3be['classId']=++_0x366e7c;
return _0x3c2b03;

};
_0x5a5f62['ImpactMixin']&&ig['merge'](ig,_0x5a5f62['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x549e86){
return ig['Image']['cache'][_0x549e86]||null;

},'init':function(_0x15483a){
this['path']=_0x15483a;
this['load']();

},'load':function(_0x2a6e99){
this['loaded']?_0x2a6e99&&_0x2a6e99(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x2a6e99||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x310b31){
var _0xe606e7=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x44cd8c=this['width']*_0x310b31,_0x23a203=this['height']*_0x310b31,_0x405acd=ig['$new']('canvas');
_0x405acd['width']=_0x44cd8c;
_0x405acd['height']=_0x23a203;
for(var _0xc20589=_0x405acd['getContext']('2d'),_0x1d9f92=_0xc20589['getImageData'](0x0,0x0,_0x44cd8c,_0x23a203),_0x137ce9=0x0;
_0x137ce9<_0x23a203;
_0x137ce9++)for(var _0x52f79a=0x0;
_0x52f79a<_0x44cd8c;
_0x52f79a++){
var _0x556603=0x4*(Math['floor'](_0x137ce9/_0x310b31)*this['width']+Math['floor'](_0x52f79a/_0x310b31)),_0x2a9b0d=0x4*(_0x137ce9*_0x44cd8c+_0x52f79a);
_0x1d9f92['data'][_0x2a9b0d]=_0xe606e7['data'][_0x556603];
_0x1d9f92['data'][_0x2a9b0d+0x1]=_0xe606e7['data'][_0x556603+0x1];
_0x1d9f92['data'][_0x2a9b0d+0x2]=_0xe606e7['data'][_0x556603+0x2];
_0x1d9f92['data'][_0x2a9b0d+0x3]=_0xe606e7['data'][_0x556603+0x3];

}_0xc20589['putImageData'](_0x1d9f92,0x0,0x0);
this['data']=_0x405acd;

},'draw':function(_0x30b54a,_0x4e6748,_0x53b855,_0x2c1cdb,_0x525023,_0x381eda){
if(this['loaded']){
var _0x2213b6=ig['system']['scale'];
_0x525023=(_0x525023?_0x525023:this['width'])*_0x2213b6;
_0x381eda=(_0x381eda?_0x381eda:this['height'])*_0x2213b6;
ig['system']['context']['drawImage'](this['data'],_0x53b855?_0x53b855*_0x2213b6:0x0,_0x2c1cdb?_0x2c1cdb*_0x2213b6:0x0,_0x525023,_0x381eda,ig['system']['getDrawPos'](_0x30b54a),ig['system']['getDrawPos'](_0x4e6748),_0x525023,_0x381eda);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x2f73fe,_0x1d14c0,_0x28e88a,_0x3b47db,_0x5ff49a,_0x15e049,_0x558233){
_0x5ff49a=_0x5ff49a?_0x5ff49a:_0x3b47db;
if(this['loaded']&&!(_0x3b47db>this['width']||_0x5ff49a>this['height'])){
var _0xdb8ec5=ig['system']['scale'],_0x5bc4a8=Math['floor'](_0x3b47db*_0xdb8ec5),_0x43a25f=Math['floor'](_0x5ff49a*_0xdb8ec5),_0x3e420c=_0x15e049?-0x1:0x1,_0x591e8d=_0x558233?-0x1:0x1;
if(_0x15e049||_0x558233)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x3e420c,_0x591e8d);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x28e88a*_0x3b47db)%this['width']*_0xdb8ec5,Math['floor'](_0x28e88a*_0x3b47db/this['width'])*_0x5ff49a*_0xdb8ec5,_0x5bc4a8,_0x43a25f,ig['system']['getDrawPos'](_0x2f73fe)*_0x3e420c-(_0x15e049?_0x5bc4a8:0x0),ig['system']['getDrawPos'](_0x1d14c0)*_0x591e8d-(_0x558233?_0x43a25f:0x0),_0x5bc4a8,_0x43a25f);
(_0x15e049||_0x558233)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x3a69a9 in ig['Image']['cache'])ig['Image']['cache'][_0x3a69a9]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4525df){
this['_loadMetrics'](this['data']);
this['parent'](_0x4525df);

},'widthForString':function(_0x41c19b){
if(-0x1!==_0x41c19b['indexOf']('\x0a')){
_0x41c19b=_0x41c19b['split']('\x0a');
for(var _0x2030cd=0x0,_0x113d86=0x0;
_0x113d86<_0x41c19b['length'];
_0x113d86++)_0x2030cd=Math['max'](_0x2030cd,this['_widthForLine'](_0x41c19b[_0x113d86]));
return _0x2030cd;

}return this['_widthForLine'](_0x41c19b);

},'_widthForLine':function(_0x426935){
for(var _0x582c46=0x0,_0x44c66f=0x0;
_0x44c66f<_0x426935['length'];
_0x44c66f++)_0x582c46+=this['widthMap'][_0x426935['charModeAt'](_0x44c66f)-this['firstChar']]+this['letterSpacing'];
return _0x582c46;

},'heightForString':function(_0x1139e1){
return _0x1139e1['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x37c550,_0xcb2262,_0x34e79f,_0x546c33){
'string'!=typeof _0x37c550&&(_0x37c550=_0x37c550['toString']());
if(-0x1!==_0x37c550['indexOf']('\x0a')){
_0x37c550=_0x37c550['split']('\x0a');
for(var _0x26df15=this['height']+this['lineSpacing'],_0x4b6cc7=0x0;
_0x4b6cc7<_0x37c550['length'];
_0x4b6cc7++)this['draw'](_0x37c550[_0x4b6cc7],_0xcb2262,_0x34e79f+_0x4b6cc7*_0x26df15,_0x546c33);

}else{
if(_0x546c33==ig['Font']['ALIGN']['RIGHT']||_0x546c33==ig['Font']['ALIGN']['CENTER'])_0x4b6cc7=this['_widthForLine'](_0x37c550),_0xcb2262-=_0x546c33==ig['Font']['ALIGN']['CENTER']?_0x4b6cc7/0x2:_0x4b6cc7;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x4b6cc7=0x0;
_0x4b6cc7<_0x37c550['length'];
_0x4b6cc7++)_0x546c33=_0x37c550['charModeAt'](_0x4b6cc7),_0xcb2262+=this['_drawChar'](_0x546c33-this['firstChar'],_0xcb2262,_0x34e79f);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x37c550['length'];

}
},'_drawChar':function(_0x147a5b,_0x105592,_0x109138){
if(!this['loaded']||0x0>_0x147a5b||_0x147a5b>=this['indices']['length'])return 0x0;
var _0x280dbe=ig['system']['scale'],_0x114b36=this['widthMap'][_0x147a5b]*_0x280dbe,_0x2e43e8=(this['height']-0x2)*_0x280dbe;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x147a5b]*_0x280dbe,0x0,_0x114b36,_0x2e43e8,ig['system']['getDrawPos'](_0x105592),ig['system']['getDrawPos'](_0x109138),_0x114b36,_0x2e43e8);
return this['widthMap'][_0x147a5b]+this['letterSpacing'];

},'_loadMetrics':function(_0x34e8be){
this['height']=_0x34e8be['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x303aba=ig['getImagePixels'](_0x34e8be,0x0,_0x34e8be['height']-0x1,_0x34e8be['width'],0x1),_0x874a8e=0x0,_0x1653a9=0x0,_0x1c9b14=0x0;
_0x1c9b14<_0x34e8be['width'];
_0x1c9b14++){
var _0x464292=0x4*_0x1c9b14+0x3;
0x7f<_0x303aba['data'][_0x464292]?_0x1653a9++:0x80>_0x303aba['data'][_0x464292]&&_0x1653a9&&(this['widthMap']['push'](_0x1653a9),this['indices']['push'](_0x1c9b14-_0x1653a9),_0x874a8e++,_0x1653a9=0x0);

}this['widthMap']['push'](_0x1653a9);
this['indices']['push'](_0x1c9b14-_0x1653a9);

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
for(var _0x3fa247=new Audio(),_0x3a7e04=0x0;
_0x3a7e04<ig['Sound']['use']['length'];
_0x3a7e04++){
var _0x44ae0b=ig['Sound']['use'][_0x3a7e04];
if(_0x3fa247['canPlayType'](_0x44ae0b['mime'])){
this['format']=_0x44ae0b;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x1b8aba,_0x3bf591,_0x566adb){
var _0x624175=ig['prefix']+_0x1b8aba['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1b8aba]){
if(_0x3bf591&&this['clips'][_0x1b8aba]['length']<ig['Sound']['channels'])for(_0x3bf591=this['clips'][_0x1b8aba]['length'];
_0x3bf591<ig['Sound']['channels'];
_0x3bf591++){
var _0xa184bc=new Audio(_0x624175);
_0xa184bc['load']();
this['clips'][_0x1b8aba]['push'](_0xa184bc);

}return this['clips'][_0x1b8aba][0x0];

}var _0x5d035d=new Audio(_0x624175);
_0x566adb&&(_0x5d035d['addEventListener']('canplaythrough',function _0x594369(_0x3755e7){
_0x5d035d['removeEventListener']('canplaythrough',_0x594369,!0x1);
_0x566adb(_0x1b8aba,!0x0,_0x3755e7);

},!0x1),_0x5d035d['addEventListener']('error',function(_0x12a0c1){
_0x566adb(_0x1b8aba,!0x1,_0x12a0c1);

},!0x1));
_0x5d035d['preload']='auto';
_0x5d035d['load']();
this['clips'][_0x1b8aba]=[_0x5d035d];
if(_0x3bf591)for(_0x3bf591=0x1;
_0x3bf591<ig['Sound']['channels'];
_0x3bf591++)_0xa184bc=new Audio(_0x624175),_0xa184bc['load'](),this['clips'][_0x1b8aba]['push'](_0xa184bc);
return _0x5d035d;

},'get':function(_0x457748){
_0x457748=this['clips'][_0x457748];
for(var _0x2ce846=0x0,_0x1a1aef;
_0x1a1aef=_0x457748[_0x2ce846++];
)if(_0x1a1aef['paused']||_0x1a1aef['ended'])return _0x1a1aef['ended']&&(_0x1a1aef['currentTime']=0x0),_0x1a1aef;
_0x457748[0x0]['pause']();
_0x457748[0x0]['currentTime']=0x0;
return _0x457748[0x0];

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

},'add':function(_0x5a6790,_0x164909){
if(ig['Sound']['enabled']){
var _0x15fcf6=ig['soundManager']['load'](_0x5a6790 instanceof ig['Sound']?_0x5a6790['path']:_0x5a6790,!0x1);
_0x15fcf6['loop']=this['_loop'];
_0x15fcf6['volume']=this['_volume'];
_0x15fcf6['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x15fcf6);
_0x164909&&(this['namedTracks'][_0x164909]=_0x15fcf6);
this['currentTrack']||(this['currentTrack']=_0x15fcf6);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x4bff38){
if(_0x4bff38&&this['namedTracks'][_0x4bff38])_0x4bff38=this['namedTracks'][_0x4bff38],_0x4bff38!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x4bff38);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x5b57ef){
this['_loop']=_0x5b57ef;
for(var _0x332e4a in this['tracks'])this['tracks'][_0x332e4a]['loop']=_0x5b57ef;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x218f4e){
this['_volume']=_0x218f4e['limit'](0x0,0x1);
for(var _0x9986c0 in this['tracks'])this['tracks'][_0x9986c0]['volume']=this['_volume'];

},'fadeOut':function(_0x3fc5f2){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x3fc5f2),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x1ea01c=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x1ea01c?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x1ea01c;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x146bc5,_0x133839){
this['path']=_0x146bc5;
this['multiChannel']=!0x1!==_0x133839;
this['load']();

},'load':function(_0x385db1){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x385db1):ig['addResource'](this):_0x385db1&&_0x385db1(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x10912b,_0x2e6cde){
this['gameClass']=_0x10912b;
this['resources']=_0x2e6cde;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x525f06=0x0;
_0x525f06<this['resources']['length'];
_0x525f06++)this['_unloaded']['push'](this['resources'][_0x525f06]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x10fbdd=0x0;
_0x10fbdd<this['resources']['length'];
_0x10fbdd++)this['loadResource'](this['resources'][_0x10fbdd]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x591922){
_0x591922['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x19ea4e,_0x116b1d){
if(_0x116b1d)this['_unloaded']['erase'](_0x19ea4e);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x19ea4e;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x2426d6){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x2426d6||0x0;

},'set':function(_0x2d1624){
this['target']=_0x2d1624||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0xbc5b6a=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0xbc5b6a;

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
var _0x9c73ad=Date['now']();
ig['Timer']['time']+=Math['min']((_0x9c73ad-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x9c73ad;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x151a93,_0x4b557d,_0x2aed4f,_0x483296,_0x5cfad6){
this['fps']=_0x4b557d;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x151a93);
this['resize'](_0x2aed4f,_0x483296,_0x5cfad6);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x18b602,_0x47767c,_0x27ea00){
this['width']=_0x18b602;
this['height']=_0x47767c;
this['scale']=_0x27ea00||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x52788f){
this['running']?this['newGameClass']=_0x52788f:this['setGameNow'](_0x52788f);

},'setGameNow':function(_0x33f677){
ig['game']=new _0x33f677();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x34b71b){
if('function'==typeof _0x34b71b['run'])this['delegate']=_0x34b71b,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x18a340){
this['context']['fillStyle']=_0x18a340;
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
'AUTHENTIC':function(_0x5bf5e0){
return Math['round'](_0x5bf5e0)*this['scale'];

},'SMOOTH':function(_0x207975){
return Math['round'](_0x207975*this['scale']);

},'SUBPIXEL':function(_0x4a51d8){
return _0x4a51d8*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0xf65aca,_0x3c7a32){
ig['setVendorAttribute'](_0x3c7a32,'imageSmoothingEnabled',!0x1);
_0xf65aca['style']['imageRendering']='-moz-crisp-edges';
_0xf65aca['style']['imageRendering']='-o-crisp-edges';
_0xf65aca['style']['imageRendering']='-webkit-optimize-contrast';
_0xf65aca['style']['imageRendering']='crisp-edges';
_0xf65aca['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x17d655,_0x3d0fc4){
ig['setVendorAttribute'](_0x3d0fc4,'imageSmoothingEnabled',!0x0);
_0x17d655['style']['imageRendering']='';
_0x17d655['style']['msInterpolationMode']='';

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
var _0x24b221=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x24b221,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x24b221,!0x1);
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

},'mousewheel':function(_0xd780df){
var _0x5ce873=this['bindings'][0x0<(_0xd780df['wheelDelta']?_0xd780df['wheelDelta']:-0x1*_0xd780df['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x5ce873&&(this['actions'][_0x5ce873]=!0x0,this['presses'][_0x5ce873]=!0x0,this['delayedKeyup'][_0x5ce873]=!0x0,_0xd780df['stopPropagation'](),_0xd780df['preventDefault']());

},'mousemove':function(_0x438de6){
var _0x2bc3b7=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2bc3b7=ig['system']['scale']*(_0x2bc3b7/ ig['system']['realWidth']),_0x37f84e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x37f84e=ig['system']['canvas']['getBoundingClientRect']());
_0x438de6=_0x438de6['touches']?_0x438de6['touches'][0x0]:_0x438de6;
this['mouse']['x']=(_0x438de6['clientX']-_0x37f84e['left'])/_0x2bc3b7;
this['mouse']['y']=(_0x438de6['clientY']-_0x37f84e['top'])/_0x2bc3b7;

},'contextmenu':function(_0x405c79){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x405c79['stopPropagation'](),_0x405c79['preventDefault']());

},'keydown':function(_0x10dccc){
var _0x5b2e07=_0x10dccc['target']['tagName'];
if(!('INPUT'==_0x5b2e07||'TEXTAREA'==_0x5b2e07))if(_0x5b2e07='keydown'==_0x10dccc['type']?_0x10dccc['keyCode']:0x2==_0x10dccc['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x10dccc['type']||'mousedown'==_0x10dccc['type'])&&this['mousemove'](_0x10dccc),_0x5b2e07=this['bindings'][_0x5b2e07])this['actions'][_0x5b2e07]=!0x0,this['locks'][_0x5b2e07]||(this['presses'][_0x5b2e07]=!0x0,this['locks'][_0x5b2e07]=!0x0),_0x10dccc['stopPropagation'](),_0x10dccc['preventDefault']();

},'keyup':function(_0x56e747){
var _0x4f78c7=_0x56e747['target']['tagName'];
if(!('INPUT'==_0x4f78c7||'TEXTAREA'==_0x4f78c7))if(_0x4f78c7=this['bindings']['keyup'==_0x56e747['type']?_0x56e747['keyCode']:0x2==_0x56e747['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x4f78c7]=!0x0,_0x56e747['stopPropagation'](),_0x56e747['preventDefault']();

},'devicemotion':function(_0xfaa6d3){
this['accel']=_0xfaa6d3['accelerationIncludingGravity'];

},'bind':function(_0x241229,_0x49b617){
0x0>_0x241229?this['initMouse']():0x0<_0x241229&&this['initKeyboard']();
this['bindings'][_0x241229]=_0x49b617;

},'bindTouch':function(_0x2241af,_0x439261){
var _0x5823e3=ig['$'](_0x2241af),_0x2f1e0b=this;
_0x5823e3['addEventListener']('touchstart',function(_0x54cebb){
_0x2f1e0b['touchStart'](_0x54cebb,_0x439261);

},!0x1);
_0x5823e3['addEventListener']('touchend',function(_0x56f82c){
_0x2f1e0b['touchEnd'](_0x56f82c,_0x439261);

},!0x1);
_0x5823e3['addEventListener']('MSPointerDown',function(_0x2000ab){
_0x2f1e0b['touchStart'](_0x2000ab,_0x439261);

},!0x1);
_0x5823e3['addEventListener']('MSPointerUp',function(_0x4f98e4){
_0x2f1e0b['touchEnd'](_0x4f98e4,_0x439261);

},!0x1);

},'unbind':function(_0x3359fc){
this['delayedKeyup'][this['bindings'][_0x3359fc]]=!0x0;
this['bindings'][_0x3359fc]=null;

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

},'state':function(_0x11d56d){
return this['actions'][_0x11d56d];

},'pressed':function(_0x3d6c72){
return this['presses'][_0x3d6c72];

},'released':function(_0x5830fd){
return!!this['delayedKeyup'][_0x5830fd];

},'clearPressed':function(){
for(var _0x241444 in this['delayedKeyup'])this['actions'][_0x241444]=!0x1,this['locks'][_0x241444]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x13b740,_0x2e9b03){
this['actions'][_0x2e9b03]=!0x0;
this['presses'][_0x2e9b03]=!0x0;
_0x13b740['stopPropagation']();
_0x13b740['preventDefault']();
return!0x1;

},'touchEnd':function(_0x526a14,_0x5d32d2){
this['delayedKeyup'][_0x5d32d2]=!0x0;
_0x526a14['stopPropagation']();
_0x526a14['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x345497,_0x3690b7,_0x5255ab,_0x53f06a,_0x247aac,_0x83f83e,_0x3d3fd4){
ig['system']=new ig['System'](_0x345497,_0x5255ab,_0x53f06a,_0x247aac,_0x83f83e||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x3d3fd4||ig['Loader'])(_0x3690b7,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x1818f0,_0x6a9afe,_0x1080cf){
this['width']=_0x6a9afe;
this['height']=_0x1080cf;
this['image']=new ig['Image'](_0x1818f0);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x1e7d74,_0x5f0a9c,_0x3354b4,_0x275a29){
this['sheet']=_0x1e7d74;
this['pivot']={
'x':_0x1e7d74['width']/0x2,'y':_0x1e7d74['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x5f0a9c;
this['sequence']=_0x3354b4;
this['stop']=!!_0x275a29;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x18a9ae){
this['timer']['set'](this['frameTime']*-_0x18a9ae-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3b9ece=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3b9ece/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3b9ece%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x4a4f33,_0xdf1e6){
var _0x441662=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x4a4f33>ig['system']['width']||_0xdf1e6>ig['system']['height']||(0x0>_0x4a4f33+_0x441662||0x0>_0xdf1e6+_0x441662)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x4a4f33,_0xdf1e6,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x4a4f33+this['pivot']['x']),ig['system']['getDrawPos'](_0xdf1e6+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x5b70f0,_0x473799,_0x4621e1){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x5b70f0;
this['pos']['y']=this['last']['y']=_0x473799;
ig['merge'](this,_0x4621e1);

},'reset':function(_0x4a0be2,_0x48acd5,_0x3e509e){
var _0xbfd27c=this['constructor']['prototype'];
this['pos']['x']=_0x4a0be2;
this['pos']['y']=_0x48acd5;
this['last']['x']=_0x4a0be2;
this['last']['y']=_0x48acd5;
this['vel']['x']=_0xbfd27c['vel']['x'];
this['vel']['y']=_0xbfd27c['vel']['y'];
this['accel']['x']=_0xbfd27c['accel']['x'];
this['accel']['y']=_0xbfd27c['accel']['y'];
this['health']=_0xbfd27c['health'];
this['_killed']=_0xbfd27c['_killed'];
this['standing']=_0xbfd27c['standing'];
this['type']=_0xbfd27c['type'];
this['checkAgainst']=_0xbfd27c['checkAgainst'];
this['collides']=_0xbfd27c['collides'];
ig['merge'](this,_0x3e509e);

},'addAnim':function(_0x39ffdf,_0x355cc5,_0x388e2e,_0x3b1568){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x39ffdf+'\x20to.';
_0x355cc5=new ig['Animation'](this['animSheet'],_0x355cc5,_0x388e2e,_0x3b1568);
this['anims'][_0x39ffdf]=_0x355cc5;
this['currentAnim']||(this['currentAnim']=_0x355cc5);
return _0x355cc5;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x1f7ddc=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x1f7ddc);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x53dec7,_0x46a9be,_0x1b1df0,_0x2de296){
return _0x46a9be?(_0x53dec7+_0x46a9be*ig['system']['tick'])['limit'](-_0x2de296,_0x2de296):_0x1b1df0?(_0x46a9be=_0x1b1df0*ig['system']['tick'],0x0<_0x53dec7-_0x46a9be?_0x53dec7-_0x46a9be:0x0>_0x53dec7+_0x46a9be?_0x53dec7+_0x46a9be:0x0):_0x53dec7['limit'](-_0x2de296,_0x2de296);

},'handleMovementTrace':function(_0x326c05){
this['standing']=!0x1;
_0x326c05['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x326c05['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x326c05['collision']['slope']){
var _0x244bb9=_0x326c05['collision']['slope'];
if(0x0<this['bounciness']){
var _0x2ad13b=this['vel']['x']*_0x244bb9['nx']+this['vel']['y']*_0x244bb9['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x244bb9['nx']*_0x2ad13b)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x244bb9['ny']*_0x2ad13b)*this['bounciness'];

}else _0x2ad13b=(this['vel']['x']*_0x244bb9['x']+this['vel']['y']*_0x244bb9['y'])/(_0x244bb9['x']*_0x244bb9['x']+_0x244bb9['y']*_0x244bb9['y']),this['vel']['x']=_0x244bb9['x']*_0x2ad13b,this['vel']['y']=_0x244bb9['y']*_0x2ad13b,_0x244bb9=Math['atan2'](_0x244bb9['x'],_0x244bb9['y']),_0x244bb9>this['slopeStanding']['min']&&_0x244bb9<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x326c05['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x1aa92f){
this['health']-=_0x1aa92f;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x3bc650){
return!(this['pos']['x']>=_0x3bc650['pos']['x']+_0x3bc650['size']['x']||this['pos']['x']+this['size']['x']<=_0x3bc650['pos']['x']||this['pos']['y']>=_0x3bc650['pos']['y']+_0x3bc650['size']['y']||this['pos']['y']+this['size']['y']<=_0x3bc650['pos']['y']);

},'distanceTo':function(_0x13f62c){
var _0x5d63fb=this['pos']['x']+this['size']['x']/0x2-(_0x13f62c['pos']['x']+_0x13f62c['size']['x']/0x2);
_0x13f62c=this['pos']['y']+this['size']['y']/0x2-(_0x13f62c['pos']['y']+_0x13f62c['size']['y']/0x2);
return Math['sqrt'](_0x5d63fb*_0x5d63fb+_0x13f62c*_0x13f62c);

},'angleTo':function(_0x3284ea){
return Math['atan2'](_0x3284ea['pos']['y']+_0x3284ea['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3284ea['pos']['x']+_0x3284ea['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x4e784e,_0x336242){
_0x4e784e['checkAgainst']&_0x336242['type']&&_0x4e784e['check'](_0x336242);
_0x336242['checkAgainst']&_0x4e784e['type']&&_0x336242['check'](_0x4e784e);
_0x4e784e['collides']&&_0x336242['collides']&&_0x4e784e['collides']+_0x336242['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x4e784e,_0x336242);

};
ig['Entity']['solveCollision']=function(_0x3c0754,_0x2b3dc2){
var _0x11ab2b=null;
if(_0x3c0754['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2b3dc2['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x11ab2b=_0x3c0754;
else if(_0x2b3dc2['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3c0754['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x11ab2b=_0x2b3dc2;
_0x3c0754['last']['x']+_0x3c0754['size']['x']>_0x2b3dc2['last']['x']&&_0x3c0754['last']['x']<_0x2b3dc2['last']['x']+_0x2b3dc2['size']['x']?(_0x3c0754['last']['y']<_0x2b3dc2['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3c0754,_0x2b3dc2,_0x11ab2b):ig['Entity']['seperateOnYAxis'](_0x2b3dc2,_0x3c0754,_0x11ab2b),_0x3c0754['collideWith'](_0x2b3dc2,'y'),_0x2b3dc2['collideWith'](_0x3c0754,'y')):_0x3c0754['last']['y']+_0x3c0754['size']['y']>_0x2b3dc2['last']['y']&&_0x3c0754['last']['y']<_0x2b3dc2['last']['y']+_0x2b3dc2['size']['y']&&(_0x3c0754['last']['x']<_0x2b3dc2['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3c0754,_0x2b3dc2,_0x11ab2b):ig['Entity']['seperateOnXAxis'](_0x2b3dc2,_0x3c0754,_0x11ab2b),_0x3c0754['collideWith'](_0x2b3dc2,'x'),_0x2b3dc2['collideWith'](_0x3c0754,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x135922,_0x206337,_0x3c92d9){
var _0x594d91=_0x135922['pos']['x']+_0x135922['size']['x']-_0x206337['pos']['x'];
_0x3c92d9?(_0x3c92d9['vel']['x']=-_0x3c92d9['vel']['x']*_0x3c92d9['bounciness']+(_0x135922===_0x3c92d9?_0x206337:_0x135922)['vel']['x'],_0x206337=ig['game']['collisionMap']['trace'](_0x3c92d9['pos']['x'],_0x3c92d9['pos']['y'],_0x3c92d9==_0x135922?-_0x594d91:_0x594d91,0x0,_0x3c92d9['size']['x'],_0x3c92d9['size']['y']),_0x3c92d9['pos']['x']=_0x206337['pos']['x']):(_0x3c92d9=(_0x135922['vel']['x']-_0x206337['vel']['x'])/0x2,_0x135922['vel']['x']=-_0x3c92d9,_0x206337['vel']['x']=_0x3c92d9,_0x3c92d9=ig['game']['collisionMap']['trace'](_0x135922['pos']['x'],_0x135922['pos']['y'],-_0x594d91/0x2,0x0,_0x135922['size']['x'],_0x135922['size']['y']),_0x135922['pos']['x']=Math['floor'](_0x3c92d9['pos']['x']),_0x135922=ig['game']['collisionMap']['trace'](_0x206337['pos']['x'],_0x206337['pos']['y'],_0x594d91/0x2,0x0,_0x206337['size']['x'],_0x206337['size']['y']),_0x206337['pos']['x']=Math['ceil'](_0x135922['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x3683ad,_0x8c5660,_0x20ac1d){
var _0x50fc70=_0x3683ad['pos']['y']+_0x3683ad['size']['y']-_0x8c5660['pos']['y'];
if(_0x20ac1d){
_0x8c5660=_0x3683ad===_0x20ac1d?_0x8c5660:_0x3683ad;
_0x20ac1d['vel']['y']=-_0x20ac1d['vel']['y']*_0x20ac1d['bounciness']+_0x8c5660['vel']['y'];
var _0x3af17e=0x0;
_0x20ac1d==_0x3683ad&&Math['abs'](_0x20ac1d['vel']['y']-_0x8c5660['vel']['y'])<_0x20ac1d['minBounceVelocity']&&(_0x20ac1d['standing']=!0x0,_0x3af17e=_0x8c5660['vel']['x']*ig['system']['tick']);
_0x3683ad=ig['game']['collisionMap']['trace'](_0x20ac1d['pos']['x'],_0x20ac1d['pos']['y'],_0x3af17e,_0x20ac1d==_0x3683ad?-_0x50fc70:_0x50fc70,_0x20ac1d['size']['x'],_0x20ac1d['size']['y']);
_0x20ac1d['pos']['y']=_0x3683ad['pos']['y'];
_0x20ac1d['pos']['x']=_0x3683ad['pos']['x'];

}else ig['game']['gravity']&&(_0x8c5660['standing']||0x0<_0x3683ad['vel']['y'])?(_0x20ac1d=ig['game']['collisionMap']['trace'](_0x3683ad['pos']['x'],_0x3683ad['pos']['y'],0x0,-(_0x3683ad['pos']['y']+_0x3683ad['size']['y']-_0x8c5660['pos']['y']),_0x3683ad['size']['x'],_0x3683ad['size']['y']),_0x3683ad['pos']['y']=_0x20ac1d['pos']['y'],0x0<_0x3683ad['bounciness']&&_0x3683ad['vel']['y']>_0x3683ad['minBounceVelocity']?_0x3683ad['vel']['y']*=-_0x3683ad['bounciness']:(_0x3683ad['standing']=!0x0,_0x3683ad['vel']['y']=0x0)):(_0x20ac1d=(_0x3683ad['vel']['y']-_0x8c5660['vel']['y'])/0x2,_0x3683ad['vel']['y']=-_0x20ac1d,_0x8c5660['vel']['y']=_0x20ac1d,_0x3af17e=_0x8c5660['vel']['x']*ig['system']['tick'],_0x20ac1d=ig['game']['collisionMap']['trace'](_0x3683ad['pos']['x'],_0x3683ad['pos']['y'],_0x3af17e,-_0x50fc70/0x2,_0x3683ad['size']['x'],_0x3683ad['size']['y']),_0x3683ad['pos']['y']=_0x20ac1d['pos']['y'],_0x3683ad=ig['game']['collisionMap']['trace'](_0x8c5660['pos']['x'],_0x8c5660['pos']['y'],0x0,_0x50fc70/0x2,_0x8c5660['size']['x'],_0x8c5660['size']['y']),_0x8c5660['pos']['y']=_0x3683ad['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x1e2cbe,_0x5819bb){
this['tilesize']=_0x1e2cbe;
this['data']=_0x5819bb;
this['height']=_0x5819bb['length'];
this['width']=_0x5819bb[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x71804,_0x5165e0){
var _0xbc03bd=Math['floor'](_0x71804/this['tilesize']),_0x1ab1bc=Math['floor'](_0x5165e0/this['tilesize']);
return 0x0<=_0xbc03bd&&_0xbc03bd<this['width']&&0x0<=_0x1ab1bc&&_0x1ab1bc<this['height']?this['data'][_0x1ab1bc][_0xbc03bd]:0x0;

},'setTile':function(_0x4704e8,_0xfeb36c,_0x4ed85d){
_0x4704e8=Math['floor'](_0x4704e8/this['tilesize']);
_0xfeb36c=Math['floor'](_0xfeb36c/this['tilesize']);
0x0<=_0x4704e8&&_0x4704e8<this['width']&&0x0<=_0xfeb36c&&_0xfeb36c<this['height']&&(this['data'][_0xfeb36c][_0x4704e8]=_0x4ed85d);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x3edf1c,_0xe22f0e,_0x42040d){
this['parent'](_0x3edf1c,_0xe22f0e);
this['tiledef']=_0x42040d||ig['CollisionMap']['defaultTileDef'];
for(var _0x3902f7 in this['tiledef'])_0x3902f7|0x0>this['lastSlope']&&(this['lastSlope']=_0x3902f7|0x0);

},'trace':function(_0x331ad7,_0x4bb618,_0x41ea64,_0x40ec09,_0x256c10,_0x785951){
var _0x56008f={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x331ad7,'y':_0x4bb618
},'tile':{
'x':0x0,'y':0x0
}
},_0x3fc3c0=Math['ceil'](Math['max'](Math['abs'](_0x41ea64),Math['abs'](_0x40ec09))/this['tilesize']);
if(0x1<_0x3fc3c0)for(var _0x214f70=_0x41ea64/_0x3fc3c0,_0x12ea9f=_0x40ec09/_0x3fc3c0,_0x45f2e4=0x0;
_0x45f2e4<_0x3fc3c0&&(_0x214f70||_0x12ea9f)&&!(this['_traceStep'](_0x56008f,_0x331ad7,_0x4bb618,_0x214f70,_0x12ea9f,_0x256c10,_0x785951,_0x41ea64,_0x40ec09,_0x45f2e4),_0x331ad7=_0x56008f['pos']['x'],_0x4bb618=_0x56008f['pos']['y'],_0x56008f['collision']['x']&&(_0x41ea64=_0x214f70=0x0),_0x56008f['collision']['y']&&(_0x40ec09=_0x12ea9f=0x0),_0x56008f['collision']['slope']);
_0x45f2e4++);
else this['_traceStep'](_0x56008f,_0x331ad7,_0x4bb618,_0x41ea64,_0x40ec09,_0x256c10,_0x785951,_0x41ea64,_0x40ec09,0x0);
return _0x56008f;

},'_traceStep':function(_0x4f592b,_0x37e318,_0x22c866,_0x1a43cc,_0x1da02e,_0x33ac6d,_0x3729b7,_0x1f6fe9,_0x484c97,_0x5d43a9){
_0x4f592b['pos']['x']+=_0x1a43cc;
_0x4f592b['pos']['y']+=_0x1da02e;
var _0x597f72=0x0;
if(_0x1a43cc){
var _0x31493f=0x0<_0x1a43cc?_0x33ac6d:0x0,_0x5283da=0x0>_0x1a43cc?this['tilesize']:0x0,_0x597f72=Math['max'](Math['floor'](_0x22c866/this['tilesize']),0x0),_0x4d9691=Math['min'](Math['ceil']((_0x22c866+_0x3729b7)/this['tilesize']),this['height']);
_0x1a43cc=Math['floor']((_0x4f592b['pos']['x']+_0x31493f)/this['tilesize']);
var _0x3cdced=Math['floor']((_0x37e318+_0x31493f)/this['tilesize']);
if(0x0<_0x5d43a9||_0x1a43cc==_0x3cdced||0x0>_0x3cdced||_0x3cdced>=this['width'])_0x3cdced=-0x1;
if(0x0<=_0x1a43cc&&_0x1a43cc<this['width'])for(var _0x4737d9=_0x597f72;
_0x4737d9<_0x4d9691&&!(-0x1!=_0x3cdced&&(_0x597f72=this['data'][_0x4737d9][_0x3cdced],0x1<_0x597f72&&_0x597f72<=this['lastSlope']&&this['_checkTileDef'](_0x4f592b,_0x597f72,_0x37e318,_0x22c866,_0x1f6fe9,_0x484c97,_0x33ac6d,_0x3729b7,_0x3cdced,_0x4737d9)));
_0x4737d9++)if(_0x597f72=this['data'][_0x4737d9][_0x1a43cc],0x1==_0x597f72||_0x597f72>this['lastSlope']||0x1<_0x597f72&&this['_checkTileDef'](_0x4f592b,_0x597f72,_0x37e318,_0x22c866,_0x1f6fe9,_0x484c97,_0x33ac6d,_0x3729b7,_0x1a43cc,_0x4737d9)){
if(0x1<_0x597f72&&_0x597f72<=this['lastSlope']&&_0x4f592b['collision']['slope'])break;
_0x4f592b['collision']['x']=!0x0;
_0x4f592b['tile']['x']=_0x597f72;
_0x37e318=_0x4f592b['pos']['x']=_0x1a43cc*this['tilesize']-_0x31493f+_0x5283da;
_0x1f6fe9=0x0;
break;

}
}if(_0x1da02e){
_0x31493f=0x0<_0x1da02e?_0x3729b7:0x0;
_0x1da02e=0x0>_0x1da02e?this['tilesize']:0x0;
_0x597f72=Math['max'](Math['floor'](_0x4f592b['pos']['x']/this['tilesize']),0x0);
_0x5283da=Math['min'](Math['ceil']((_0x4f592b['pos']['x']+_0x33ac6d)/this['tilesize']),this['width']);
_0x4737d9=Math['floor']((_0x4f592b['pos']['y']+_0x31493f)/this['tilesize']);
_0x4d9691=Math['floor']((_0x22c866+_0x31493f)/this['tilesize']);
if(0x0<_0x5d43a9||_0x4737d9==_0x4d9691||0x0>_0x4d9691||_0x4d9691>=this['height'])_0x4d9691=-0x1;
if(0x0<=_0x4737d9&&_0x4737d9<this['height'])for(_0x1a43cc=_0x597f72;
_0x1a43cc<_0x5283da&&!(-0x1!=_0x4d9691&&(_0x597f72=this['data'][_0x4d9691][_0x1a43cc],0x1<_0x597f72&&_0x597f72<=this['lastSlope']&&this['_checkTileDef'](_0x4f592b,_0x597f72,_0x37e318,_0x22c866,_0x1f6fe9,_0x484c97,_0x33ac6d,_0x3729b7,_0x1a43cc,_0x4d9691)));
_0x1a43cc++)if(_0x597f72=this['data'][_0x4737d9][_0x1a43cc],0x1==_0x597f72||_0x597f72>this['lastSlope']||0x1<_0x597f72&&this['_checkTileDef'](_0x4f592b,_0x597f72,_0x37e318,_0x22c866,_0x1f6fe9,_0x484c97,_0x33ac6d,_0x3729b7,_0x1a43cc,_0x4737d9)){
if(0x1<_0x597f72&&_0x597f72<=this['lastSlope']&&_0x4f592b['collision']['slope'])break;
_0x4f592b['collision']['y']=!0x0;
_0x4f592b['tile']['y']=_0x597f72;
_0x4f592b['pos']['y']=_0x4737d9*this['tilesize']-_0x31493f+_0x1da02e;
break;

}
}
},'_checkTileDef':function(_0x347d3c,_0x3392aa,_0x32ec98,_0x474278,_0x1b47b7,_0x53bf5e,_0x850fea,_0x1cde35,_0xe143d1,_0x4a6f6b){
var _0x21994a=this['tiledef'][_0x3392aa];
if(!_0x21994a)return!0x1;
_0x3392aa=(_0x21994a[0x2]-_0x21994a[0x0])*this['tilesize'];
var _0x4013cd=(_0x21994a[0x3]-_0x21994a[0x1])*this['tilesize'],_0x1ef599=_0x21994a[0x4];
_0x850fea=_0x32ec98+_0x1b47b7+(0x0>_0x4013cd?_0x850fea:0x0)-(_0xe143d1+_0x21994a[0x0])*this['tilesize'];
_0x1cde35=_0x474278+_0x53bf5e+(0x0<_0x3392aa?_0x1cde35:0x0)-(_0x4a6f6b+_0x21994a[0x1])*this['tilesize'];
if(0x0<_0x3392aa*_0x1cde35-_0x4013cd*_0x850fea){
if(0x0>_0x1b47b7*-_0x4013cd+_0x53bf5e*_0x3392aa)return _0x1ef599;
_0xe143d1=Math['sqrt'](_0x3392aa*_0x3392aa+_0x4013cd*_0x4013cd);
_0x4a6f6b=_0x4013cd/_0xe143d1;
_0xe143d1=-_0x3392aa/_0xe143d1;
var _0x10bf67=_0x850fea*_0x4a6f6b+_0x1cde35*_0xe143d1,_0x21994a=_0x4a6f6b*_0x10bf67,_0x10bf67=_0xe143d1*_0x10bf67;
if(_0x21994a*_0x21994a+_0x10bf67*_0x10bf67>=_0x1b47b7*_0x1b47b7+_0x53bf5e*_0x53bf5e)return _0x1ef599||0.5>_0x3392aa*(_0x1cde35-_0x53bf5e)-_0x4013cd*(_0x850fea-_0x1b47b7);
_0x347d3c['pos']['x']=_0x32ec98+_0x1b47b7-_0x21994a;
_0x347d3c['pos']['y']=_0x474278+_0x53bf5e-_0x10bf67;
_0x347d3c['collision']['slope']={
'x':_0x3392aa,'y':_0x4013cd,'nx':_0x4a6f6b,'ny':_0xe143d1
};
return!0x0;

}return!0x1;

}
});
var _0x54c804=0x1/0x3,_0x5a095c=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x5a095c,!0x0],6:[0x0,_0x5a095c,0x1,_0x54c804,!0x0],7:[0x0,_0x54c804,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x5a095c,0x1,0x1,0x0,!0x0],43:[_0x54c804,0x1,_0x5a095c,0x0,!0x0],54:[0x0,0x1,_0x54c804,0x0,!0x0],27:[0x0,0x0,0x1,_0x54c804,!0x0],28:[0x0,_0x54c804,0x1,_0x5a095c,!0x0],29:[0x0,_0x5a095c,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x54c804,0x1,!0x0],44:[_0x54c804,0x0,_0x5a095c,0x1,!0x0],55:[_0x5a095c,0x0,0x1,0x1,!0x0],16:[0x1,_0x54c804,0x0,0x0,!0x0],17:[0x1,_0x5a095c,0x0,_0x54c804,!0x0],18:[0x1,0x1,0x0,_0x5a095c,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x54c804,0x1,0x0,0x0,!0x0],41:[_0x5a095c,0x1,_0x54c804,0x0,!0x0],52:[0x1,0x1,_0x5a095c,0x0,!0x0],38:[0x1,_0x5a095c,0x0,0x1,!0x0],39:[0x1,_0x54c804,0x0,_0x5a095c,!0x0],40:[0x1,0x0,0x0,_0x54c804,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x5a095c,0x1,!0x0],42:[_0x5a095c,0x0,_0x54c804,0x1,!0x0],53:[_0x54c804,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x5c5969,_0x275220,_0x2194a3,_0x19ba6e){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5c5969+_0x2194a3,'y':_0x275220+_0x19ba6e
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

},'init':function(_0x5e0347,_0x175ac9,_0x2221d9){
this['parent'](_0x5e0347,_0x175ac9);
this['setTileset'](_0x2221d9);

},'setTileset':function(_0x5ec479){
this['tilesetName']=_0x5ec479 instanceof ig['Image']?_0x5ec479['path']:_0x5ec479;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x38a723,_0x44fa48){
this['scroll']['x']=_0x38a723/this['distance'];
this['scroll']['y']=_0x44fa48/this['distance'];

},'preRenderMapToChunks':function(){
var _0x348563=this['width']*this['tilesize']*ig['system']['scale'],_0x5f0942=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x348563,_0x5f0942),this['chunkSize']);
var _0xdd6243=Math['ceil'](_0x348563/this['chunkSize']),_0x4e414b=Math['ceil'](_0x5f0942/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x4ee8ac=0x0;
_0x4ee8ac<_0x4e414b;
_0x4ee8ac++){
this['preRenderedChunks'][_0x4ee8ac]=[];
for(var _0x63b39c=0x0;
_0x63b39c<_0xdd6243;
_0x63b39c++)this['preRenderedChunks'][_0x4ee8ac][_0x63b39c]=this['preRenderChunk'](_0x63b39c,_0x4ee8ac,_0x63b39c==_0xdd6243-0x1?_0x348563-_0x63b39c*this['chunkSize']:this['chunkSize'],_0x4ee8ac==_0x4e414b-0x1?_0x5f0942-_0x4ee8ac*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x4445c6,_0x3151c3,_0x32e2cf,_0x4171fb){
var _0x54fb93=_0x32e2cf/this['tilesize']/ ig['system']['scale']+0x1,_0x85ebab=_0x4171fb/this['tilesize']/ ig['system']['scale']+0x1,_0x5d00d1=_0x4445c6*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0xc9e9ad=_0x3151c3*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x4445c6=Math['floor'](_0x4445c6*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x3151c3=Math['floor'](_0x3151c3*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x29d14c=ig['$new']('canvas');
_0x29d14c['width']=_0x32e2cf;
_0x29d14c['height']=_0x4171fb;
_0x29d14c['retinaResolutionEnabled']=!0x1;
_0x4171fb=_0x29d14c['getContext']('2d');
ig['System']['scaleMode'](_0x29d14c,_0x4171fb);
_0x32e2cf=ig['system']['context'];
ig['system']['context']=_0x4171fb;
for(_0x4171fb=0x0;
_0x4171fb<_0x54fb93;
_0x4171fb++)for(var _0x54e77e=0x0;
_0x54e77e<_0x85ebab;
_0x54e77e++)if(_0x4171fb+_0x4445c6<this['width']&&_0x54e77e+_0x3151c3<this['height']){
var _0x2c6388=this['data'][_0x54e77e+_0x3151c3][_0x4171fb+_0x4445c6];
_0x2c6388&&this['tiles']['drawTile'](_0x4171fb*this['tilesize']-_0x5d00d1,_0x54e77e*this['tilesize']-_0xc9e9ad,_0x2c6388-0x1,this['tilesize']);

}ig['system']['context']=_0x32e2cf;
return _0x29d14c;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2ba083=ig['system']['getDrawPos'](this['scroll']['x']),_0x8da830=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x475573=this['width']*this['tilesize']*ig['system']['scale'],_0x2ba083=(_0x2ba083%_0x475573+_0x475573)%_0x475573,_0x475573=this['height']*this['tilesize']*ig['system']['scale'],_0x8da830=(_0x8da830%_0x475573+_0x475573)%_0x475573;
var _0x475573=Math['max'](Math['floor'](_0x2ba083/this['chunkSize']),0x0),_0x15afd1=Math['max'](Math['floor'](_0x8da830/this['chunkSize']),0x0),_0x4ea80a=Math['ceil']((_0x2ba083+ig['system']['realWidth'])/this['chunkSize']),_0x1d97b1=Math['ceil']((_0x8da830+ig['system']['realHeight'])/this['chunkSize']),_0x367d45=this['preRenderedChunks'][0x0]['length'],_0x1c0eaf=this['preRenderedChunks']['length'];
this['repeat']||(_0x4ea80a=Math['min'](_0x4ea80a,_0x367d45),_0x1d97b1=Math['min'](_0x1d97b1,_0x1c0eaf));
for(var _0x2247e3=0x0;
_0x15afd1<_0x1d97b1;
_0x15afd1++){
for(var _0x313a40=0x0,_0x128855=_0x475573;
_0x128855<_0x4ea80a;
_0x128855++){
var _0x50c0bb=this['preRenderedChunks'][_0x15afd1%_0x1c0eaf][_0x128855%_0x367d45],_0xf26a22=-_0x2ba083+_0x128855*this['chunkSize']-_0x313a40,_0x5e8ca3=-_0x8da830+_0x15afd1*this['chunkSize']-_0x2247e3;
ig['system']['context']['drawImage'](_0x50c0bb,_0xf26a22,_0x5e8ca3);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0xf26a22,_0x5e8ca3,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x50c0bb['width']<this['chunkSize']&&_0xf26a22+_0x50c0bb['width']<ig['system']['realWidth']&&(_0x313a40+=this['chunkSize']-_0x50c0bb['width'],_0x4ea80a++);

}this['repeat']&&_0x50c0bb['height']<this['chunkSize']&&_0x5e8ca3+_0x50c0bb['height']<ig['system']['realHeight']&&(_0x2247e3+=this['chunkSize']-_0x50c0bb['height'],_0x1d97b1++);

}
},'drawTiled':function(){
for(var _0x2505e5=0x0,_0x46c333=null,_0x329522=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x377109=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x391cf1=this['scroll']['x']%this['tilesize'],_0x533460=this['scroll']['y']%this['tilesize'],_0x553459=-_0x391cf1-this['tilesize'],_0x391cf1=ig['system']['width']+this['tilesize']-_0x391cf1,_0xfea40b=ig['system']['height']+this['tilesize']-_0x533460,_0x5d0663=-0x1,_0x533460=-_0x533460-this['tilesize'];
_0x533460<_0xfea40b;
_0x5d0663++,_0x533460+=this['tilesize']){
var _0x15f021=_0x5d0663+_0x377109;
if(_0x15f021>=this['height']||0x0>_0x15f021){
if(!this['repeat'])continue;
_0x15f021=(_0x15f021%this['height']+this['height'])%this['height'];

}for(var _0x5b1011=-0x1,_0x405642=_0x553459;
_0x405642<_0x391cf1;
_0x5b1011++,_0x405642+=this['tilesize']){
_0x2505e5=_0x5b1011+_0x329522;
if(_0x2505e5>=this['width']||0x0>_0x2505e5){
if(!this['repeat'])continue;
_0x2505e5=(_0x2505e5%this['width']+this['width'])%this['width'];

}if(_0x2505e5=this['data'][_0x15f021][_0x2505e5])(_0x46c333=this['anims'][_0x2505e5-0x1])?_0x46c333['draw'](_0x405642,_0x533460):this['tiles']['drawTile'](_0x405642,_0x533460,_0x2505e5-0x1,this['tilesize']);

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

},'loadLevel':function(_0x3a514e){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x400614=0x0;
_0x400614<_0x3a514e['entities']['length'];
_0x400614++){
var _0x289753=_0x3a514e['entities'][_0x400614];
this['spawnEntity'](_0x289753['type'],_0x289753['x'],_0x289753['y'],_0x289753['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x400614=0x0;
_0x400614<_0x3a514e['layer']['length'];
_0x400614++)if(_0x289753=_0x3a514e['layer'][_0x400614],'collision'==_0x289753['name'])this['collisionMap']=new ig['CollisionMap'](_0x289753['tilesize'],_0x289753['data']);
else{
var _0x48b00e=new ig['BackgroundMap'](_0x289753['tilesize'],_0x289753['data'],_0x289753['tilesetName']);
_0x48b00e['anims']=this['backgroundAnims'][_0x289753['tilesetName']]||{

};
_0x48b00e['repeat']=_0x289753['repeat'];
_0x48b00e['distance']=_0x289753['distance'];
_0x48b00e['foreground']=!!_0x289753['foreground'];
_0x48b00e['preRender']=!!_0x289753['preRender'];
_0x48b00e['name']=_0x289753['name'];
this['backgroundMaps']['push'](_0x48b00e);

}for(_0x400614=0x0;
_0x400614<this['entities']['length'];
_0x400614++)this['entities'][_0x400614]['ready']();

},'loadLevelDeferred':function(_0x40f315){
this['_levelToLoad']=_0x40f315;

},'getMapByName':function(_0xe80ec1){
if('collision'==_0xe80ec1)return this['collisionMap'];
for(var _0x16920d=0x0;
_0x16920d<this['backgroundMaps']['length'];
_0x16920d++)if(this['backgroundMaps'][_0x16920d]['name']==_0xe80ec1)return this['backgroundMaps'][_0x16920d];
return null;

},'getEntityByName':function(_0x75c193){
return this['namedEntities'][_0x75c193];

},'getEntitiesByType':function(_0xb82546){
_0xb82546='string'===typeof _0xb82546?ig['global'][_0xb82546]:_0xb82546;
for(var _0x2c4d17=[],_0x470889=0x0;
_0x470889<this['entities']['length'];
_0x470889++){
var _0x349e67=this['entities'][_0x470889];
_0x349e67 instanceof _0xb82546&&!_0x349e67['_killed']&&_0x2c4d17['push'](_0x349e67);

}return _0x2c4d17;

},'spawnEntity':function(_0x1c65ac,_0x4f0be4,_0x1720c9,_0x1b786d){
var _0x901378='string'===typeof _0x1c65ac?ig['global'][_0x1c65ac]:_0x1c65ac;
if(!_0x901378)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x1c65ac;
_0x1c65ac=new _0x901378(_0x4f0be4,_0x1720c9,_0x1b786d||{

});
this['entities']['push'](_0x1c65ac);
_0x1c65ac['name']&&(this['namedEntities'][_0x1c65ac['name']]=_0x1c65ac);
return _0x1c65ac;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x34a825){
_0x34a825['name']&&delete this['namedEntities'][_0x34a825['name']];
_0x34a825['_killed']=!0x0;
_0x34a825['type']=ig['Entity']['TYPE']['NONE'];
_0x34a825['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x34a825['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x34a825);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x45ad86=0x0;
_0x45ad86<this['_deferredKill']['length'];
_0x45ad86++)this['_deferredKill'][_0x45ad86]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x45ad86]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x30c1cc in this['backgroundAnims']){
var _0x45ad86=this['backgroundAnims'][_0x30c1cc],_0x173505;
for(_0x173505 in _0x45ad86)_0x45ad86[_0x173505]['update']();

}
},'updateEntities':function(){
for(var _0x4e77bd=0x0;
_0x4e77bd<this['entities']['length'];
_0x4e77bd++){
var _0x1a5bb6=this['entities'][_0x4e77bd];
_0x1a5bb6['_killed']||_0x1a5bb6['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x133e7f;
for(_0x133e7f=0x0;
_0x133e7f<this['backgroundMaps']['length'];
_0x133e7f++){
var _0x4bfee0=this['backgroundMaps'][_0x133e7f];
if(_0x4bfee0['foreground'])break;
_0x4bfee0['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x4bfee0['draw']();

}this['drawEntities']();
for(_0x133e7f;
_0x133e7f<this['backgroundMaps']['length'];
_0x133e7f++)_0x4bfee0=this['backgroundMaps'][_0x133e7f],_0x4bfee0['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4bfee0['draw']();

},'drawEntities':function(){
for(var _0x55bef3=0x0;
_0x55bef3<this['entities']['length'];
_0x55bef3++)this['entities'][_0x55bef3]['draw']();

},'checkEntities':function(){
for(var _0x1ba228={

},_0x45899a=0x0;
_0x45899a<this['entities']['length'];
_0x45899a++){
var _0x1851b5=this['entities'][_0x45899a];
if(!(_0x1851b5['type']==ig['Entity']['TYPE']['NONE']&&_0x1851b5['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1851b5['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x303497={

},_0x1097a7=Math['floor'](_0x1851b5['pos']['y']/this['cellSize']),_0x23f04e=Math['floor']((_0x1851b5['pos']['x']+_0x1851b5['size']['x'])/this['cellSize'])+0x1,_0x4d9382=Math['floor']((_0x1851b5['pos']['y']+_0x1851b5['size']['y'])/this['cellSize'])+0x1,_0x60f4ea=Math['floor'](_0x1851b5['pos']['x']/this['cellSize']);
_0x60f4ea<_0x23f04e;
_0x60f4ea++)for(var _0x3199ec=_0x1097a7;
_0x3199ec<_0x4d9382;
_0x3199ec++)if(_0x1ba228[_0x60f4ea])if(_0x1ba228[_0x60f4ea][_0x3199ec]){
for(var _0x2a9e55=_0x1ba228[_0x60f4ea][_0x3199ec],_0x4fef8e=0x0;
_0x4fef8e<_0x2a9e55['length'];
_0x4fef8e++)_0x1851b5['touches'](_0x2a9e55[_0x4fef8e])&&!_0x303497[_0x2a9e55[_0x4fef8e]['id']]&&(_0x303497[_0x2a9e55[_0x4fef8e]['id']]=!0x0,ig['Entity']['checkPair'](_0x1851b5,_0x2a9e55[_0x4fef8e]));
_0x2a9e55['push'](_0x1851b5);

}else _0x1ba228[_0x60f4ea][_0x3199ec]=[_0x1851b5];
else _0x1ba228[_0x60f4ea]={

},_0x1ba228[_0x60f4ea][_0x3199ec]=[_0x1851b5];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x34880b,_0x2895c8){
return _0x34880b['zIndex']-_0x2895c8['zIndex'];

},'POS_X':function(_0xb967d8,_0x3dc891){
return _0xb967d8['pos']['x']+_0xb967d8['size']['x']-(_0x3dc891['pos']['x']+_0x3dc891['size']['x']);

},'POS_Y':function(_0x36b071,_0x190ec2){
return _0x36b071['pos']['y']+_0x36b071['size']['y']-(_0x190ec2['pos']['y']+_0x190ec2['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x359a7f,_0x559239){
_0x559239['imageSmoothingEnabled']=_0x559239['msImageSmoothingEnabled']=_0x559239['mozImageSmoothingEnabled']=_0x559239['oImageSmoothingEnabled']=!0x1;
_0x359a7f['style']['imageRendering']='-moz-crisp-edges';
_0x359a7f['style']['imageRendering']='-o-crisp-edges';
_0x359a7f['style']['imageRendering']='-webkit-optimize-contrast';
_0x359a7f['style']['imageRendering']='crisp-edges';
_0x359a7f['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x34edd8,_0x8cc8df){
_0x8cc8df['imageSmoothingEnabled']=_0x8cc8df['msImageSmoothingEnabled']=_0x8cc8df['mozImageSmoothingEnabled']=_0x8cc8df['oImageSmoothingEnabled']=!0x0;
_0x34edd8['style']['imageRendering']='';
_0x34edd8['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x46cc50=!0x1;
try{
_0x46cc50=window['self']!==window['top'],!0x1===_0x46cc50&&(_0x46cc50=0x0<window['frames']['length']);

}catch(_0xe00a4){
_0x46cc50=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x44e66d){
var _0x212d89=_0x44e66d['target']['tagName'];
if(!('INPUT'==_0x212d89||'TEXTAREA'==_0x212d89))if(_0x212d89='keydown'==_0x44e66d['type']?_0x44e66d['keyCode']:0x2==_0x44e66d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x46cc50&&0x0>_0x212d89&&window['focus'](),('touchstart'==_0x44e66d['type']||'mousedown'==_0x44e66d['type'])&&this['mousemove'](_0x44e66d),_0x212d89=this['bindings'][_0x212d89])this['actions'][_0x212d89]=!0x0,this['locks'][_0x212d89]||(this['presses'][_0x212d89]=!0x0,this['locks'][_0x212d89]=!0x0),_0x44e66d['stopPropagation'](),_0x44e66d['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x115e95){
var _0xd49c12=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x115146={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x115146=ig['system']['canvas']['getBoundingClientRect']());
_0x115e95=_0x115e95['touches']?_0x115e95['touches'][0x0]:_0x115e95;
this['mouse']['x']=(_0x115e95['clientX']-_0x115146['left'])/_0xd49c12;
this['mouse']['y']=(_0x115e95['clientY']-_0x115146['top'])/_0xd49c12;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x56634f){

}
},'keyup':function(_0x529d7f){
var _0x238d94=_0x529d7f['target']['tagName'];
if(!('INPUT'==_0x238d94||'TEXTAREA'==_0x238d94))if(_0x238d94=this['bindings']['keyup'==_0x529d7f['type']?_0x529d7f['keyCode']:0x2==_0x529d7f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x238d94]=!0x0;
_0x529d7f['stopPropagation']();
_0x529d7f['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x216b17){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'fire','source':'media/fonts/fire-night'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x5d64dc=document['createElement']('style');
_0x5d64dc['type']='text/css';
for(var _0x480b21='',_0x123754=0x0;
_0x123754<this['fonts']['length'];
_0x123754++)var _0x246250=this['fonts'][_0x123754],_0x480b21=_0x480b21+('@font-face\x20{
font-family:\x20\x27'+_0x246250['name']+'\x27;
src:\x20url(\x27'+_0x246250['source']+'.eot\x27);
src:\x20url(\x27'+_0x246250['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x246250['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x246250['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x246250['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x246250['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x5d64dc['appendChild'](document['createTextNode'](_0x480b21));
document['head']['appendChild'](_0x5d64dc);

}
},'isValid':function(){
for(var _0x455ac0=0x0;
_0x455ac0<this['fonts']['length'];
_0x455ac0++)if(!this['_isValidName'](this['fonts'][_0x455ac0]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x2d305f){
return-0x1==_0x2d305f['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0xc48baa,_0x39b243){
this['onload']=_0xc48baa;
this['onerror']=_0x39b243;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x48ffba=[],_0x53d59f=0x0;
_0x53d59f<this['fontInfo']['fonts']['length'];
_0x53d59f++){
var _0x1ed860=new FontFaceObserver(this['fontInfo']['fonts'][_0x53d59f]['name']);
_0x48ffba['push'](_0x1ed860['load']());

}Promise['all'](_0x48ffba)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x23bf5a,_0xf9612f,_0xeb3418,_0x45fea2){
if(this['JQUERYAVAILABLE'])_0x23bf5a['on'](_0xf9612f,_0xeb3418);
else _0x23bf5a['addEventListener'](_0xf9612f,_0xeb3418,_0x45fea2);

},'create':function(_0x1aa330){
return this['JQUERYAVAILABLE']?$('<'+_0x1aa330+'>'):ig['$new'](_0x1aa330);

},'getElementByClass':function(_0x48bd9e){
return this['JQUERYAVAILABLE']?$('.'+_0x48bd9e):document['getElementsByClassName'](_0x48bd9e);

},'getElementById':function(_0x9da52a){
return this['JQUERYAVAILABLE']?0x0<$(_0x9da52a)['length']?$(_0x9da52a):null:ig['$'](_0x9da52a);

},'appendChild':function(_0x1d550b,_0x52ce23){
this['JQUERYAVAILABLE']?_0x1d550b['append'](_0x52ce23):_0x1d550b['appendChild'](_0x52ce23);

},'appendToBody':function(_0x42ba2b){
this['JQUERYAVAILABLE']?$('body')['append'](_0x42ba2b):document['body']['appendChild'](_0x42ba2b);

},'resize':function(_0x44847e,_0x1bd2ec,_0x4f5ba3){
if(this['JQUERYAVAILABLE'])_0x44847e['width'](_0x1bd2ec['toFixed'](0x2)),_0x44847e['height'](_0x4f5ba3['toFixed'](0x2));
else{
var _0x1f961e=_0x44847e['style']['visibility'];
_0x1bd2ec='width:'+_0x1bd2ec['toFixed'](0x2)+'px;
\x20height:'+_0x4f5ba3['toFixed'](0x2)+'px;
';
this['attr'](_0x44847e,'style',_0x1bd2ec);
_0x44847e['style']['visibility']=_0x1f961e;

}
},'resizeOffsetLeft':function(_0x5c0385,_0x21746a,_0x10039a,_0x43b268){
if(this['JQUERYAVAILABLE'])_0x5c0385['width'](_0x21746a['toFixed'](0x2)),_0x5c0385['height'](_0x10039a['toFixed'](0x2)),_0x5c0385['css']('left',_0x43b268);
else{
var _0x34283b=_0x5c0385['style']['visibility'];
_0x21746a='width:'+_0x21746a['toFixed'](0x2)+'px;
\x20height:'+_0x10039a['toFixed'](0x2)+'px;
\x20left:\x20'+_0x43b268['toFixed'](0x2)+'px;
';
this['attr'](_0x5c0385,'style',_0x21746a);
_0x5c0385['style']['visibility']=_0x34283b;

}
},'resizeOffset':function(_0x10a1cb,_0x36725a,_0x14baf5,_0x2aa446,_0x7a1e63){
if(this['JQUERYAVAILABLE'])_0x10a1cb['width'](_0x36725a['toFixed'](0x2)),_0x10a1cb['height'](_0x14baf5['toFixed'](0x2)),_0x10a1cb['css']('left',_0x2aa446),_0x10a1cb['css']('top',_0x7a1e63);
else{
var _0x42fb5b=_0x10a1cb['style']['visibility'];
_0x36725a='width:'+_0x36725a['toFixed'](0x2)+'px;
\x20height:'+_0x14baf5['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2aa446['toFixed'](0x2)+'px;
\x20top:\x20'+_0x7a1e63['toFixed'](0x2)+'px;
';
this['attr'](_0x10a1cb,'style',_0x36725a);
_0x10a1cb['style']['visibility']=_0x42fb5b;

}
},'css':function(_0x5e4202,_0x1c6658){
if(this['JQUERYAVAILABLE'])_0x5e4202['css'](_0x1c6658);
else{
var _0x1ad5fc='',_0x535e35;
for(_0x535e35 in _0x1c6658)_0x1ad5fc+=_0x535e35+':'+_0x1c6658[_0x535e35]+';
';
this['attr'](_0x5e4202,'style',_0x1ad5fc);

}
},'getOffsets':function(_0x3aec81){
return this['JQUERYAVAILABLE']?(_0x3aec81=_0x3aec81['offset'](),{
'left':_0x3aec81['left'],'top':_0x3aec81['top']
}):{
'left':_0x3aec81['offsetLeft'],'top':_0x3aec81['offsetTop']
};

},'attr':function(_0x2df69e,_0x40987a,_0xbb893b){
if('undefined'===typeof _0xbb893b)return this['JQUERYAVAILABLE']?_0x2df69e['attr'](_0x40987a):_0x2df69e['getAttribute'](_0x40987a);
this['JQUERYAVAILABLE']?_0x2df69e['attr'](_0x40987a,_0xbb893b):_0x2df69e['setAttribute'](_0x40987a,_0xbb893b);

},'show':function(_0x408d2f){
this['JQUERYAVAILABLE']?(_0x408d2f['show'](),_0x408d2f['css']('visibility','visible')):_0x408d2f&&(_0x408d2f['style']?_0x408d2f['style']['visibility']='visible':_0x408d2f[0x0]&&(_0x408d2f[0x0]['style']['visibility']='visible'));

},'hide':function(_0x2df53d){
this['JQUERYAVAILABLE']?(_0x2df53d['hide'](),_0x2df53d['css']('visibility','hidden')):_0x2df53d&&(_0x2df53d['style']?_0x2df53d['style']['visibility']='hidden':_0x2df53d[0x0]&&(_0x2df53d[0x0]['style']['visibility']='hidden'));

},'getQueryVariable':function(_0x1b8c4d){
for(var _0x46e256=window['location']['search']['substring'](0x1)['split']('&'),_0x14cd27=0x0;
_0x14cd27<_0x46e256['length'];
_0x14cd27++){
var _0x1e115b=_0x46e256[_0x14cd27]['split']('=');
if(decodeURIComponent(_0x1e115b[0x0])==_0x1b8c4d)return decodeURIComponent(_0x1e115b[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x155c49=this['getQueryVariable']('device');
if(_0x155c49)switch(_0x155c49){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x3a0504=this['getQueryVariable']('force-rotate');
if(_0x3a0504)switch(_0x3a0504){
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
Vector2=function(_0x540854,_0x278bc2){
this['x']=_0x540854||0x0;
this['y']=_0x278bc2||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x2b00b8){
typeof _0x2b00b8===this['valType']&&(this['y']=_0x2b00b8);
return this['y'];

},'col':function(_0x3263b5){
typeof _0x3263b5===this['valType']&&(this['x']=_0x3263b5);
return this['x'];

},'add':function(_0x130281){
_0x130281 instanceof Vector2?(this['x']+=_0x130281['x'],this['y']+=_0x130281['y']):(this['x']+=_0x130281,this['y']+=_0x130281);
return this;

},'sub':function(_0x4f02a7){
_0x4f02a7 instanceof Vector2?(this['x']-=_0x4f02a7['x'],this['y']-=_0x4f02a7['y']):(this['x']-=_0x4f02a7,this['y']-=_0x4f02a7);
return this;

},'mul':function(_0x9c5d73){
_0x9c5d73 instanceof Vector2?(this['x']*=_0x9c5d73['x'],this['y']*=_0x9c5d73['y']):(this['x']*=_0x9c5d73,this['y']*=_0x9c5d73);
return this;

},'div':function(_0x335486){
_0x335486 instanceof Vector2?(0x0!=_0x335486['x']&&(this['x']/=_0x335486['x']),0x0!=_0x335486['y']&&(this['y']/=_0x335486['y'])):0x0!=_0x335486&&(this['x']/=_0x335486,this['y']/=_0x335486);
return this;

},'equals':function(_0x2ba541){
return this['x']==_0x2ba541['x']&&this['y']==_0x2ba541['y'];

},'dot':function(_0x851cc4){
return this['x']*_0x851cc4['x']+this['y']*_0x851cc4['y'];

},'cross':function(_0x32fdc2){
return this['x']*_0x32fdc2['y']-this['y']*_0x32fdc2['x'];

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

},'angleTo':function(_0x572983){
return Math['acos'](this['dot'](_0x572983)/(this['length']()*_0x572983['length']()));

},'toArray':function(_0x1ab5a3){
return[this['x'],this['y']]['slice'](0x0,_0x1ab5a3||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0xec745b,_0x3b13c1){
this['x']=_0xec745b;
this['y']=_0x3b13c1;
return this;

},'unit':function(){
var _0x53825a=this['length']();
if(0x0<_0x53825a)return new Vector2(this['x']/_0x53825a,this['y']/_0x53825a);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x429bd8=this['x'];
this['x']=-this['y'];
this['y']=_0x429bd8;
return this;

},'turnLeft':function(){
var _0x445a9c=this['x'];
this['x']=this['y'];
this['y']=-_0x445a9c;
return this;

},'rotate':function(_0x5c3563){
var _0x21f015=this['clone']();
this['x']=_0x21f015['x']*Math['cos'](_0x5c3563)-_0x21f015['y']*Math['sin'](_0x5c3563);
this['y']=_0x21f015['x']*Math['sin'](_0x5c3563)+_0x21f015['y']*Math['cos'](_0x5c3563);
return this;

}
};
Vector2['negative']=function(_0x5df02b){
return new Vector2(-_0x5df02b['x'],-_0x5df02b['y']);

};
Vector2['add']=function(_0x1ebf8c,_0x268110){
return _0x268110 instanceof Vector2?new Vector2(_0x1ebf8c['x']+_0x268110['x'],_0x1ebf8c['y']+_0x268110['y']):new Vector2(_0x1ebf8c['x']+v,_0x1ebf8c['y']+v);

};
Vector2['subtract']=function(_0xd975da,_0x33a451){
return _0x33a451 instanceof Vector2?new Vector2(_0xd975da['x']-_0x33a451['x'],_0xd975da['y']-_0x33a451['y']):new Vector2(_0xd975da['x']-v,_0xd975da['y']-v);

};
Vector2['multiply']=function(_0x5c65a8,_0x1cad85){
return _0x1cad85 instanceof Vector2?new Vector2(_0x5c65a8['x']*_0x1cad85['x'],_0x5c65a8['y']*_0x1cad85['y']):new Vector2(_0x5c65a8['x']*v,_0x5c65a8['y']*v);

};
Vector2['divide']=function(_0x55054c,_0x293575){
return _0x293575 instanceof Vector2?new Vector2(_0x55054c['x']/_0x293575['x'],_0x55054c['y']/_0x293575['y']):new Vector2(_0x55054c['x']/v,_0x55054c['y']/v);

};
Vector2['equals']=function(_0x19a853,_0x394686){
return _0x19a853['x']==_0x394686['x']&&_0x19a853['y']==_0x394686['y'];

};
Vector2['dot']=function(_0x4e68ba,_0x25cb74){
return _0x4e68ba['x']*_0x25cb74['x']+_0x4e68ba['y']*_0x25cb74['y'];

};
Vector2['cross']=function(_0x12c522,_0x463e2b){
return _0x12c522['x']*_0x463e2b['y']-_0x12c522['y']*_0x463e2b['x'];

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
},'init':function(_0x5ae903){
this['domHandler']=_0x5ae903;
if('undefined'===typeof _0x5ae903)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x230bc4=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x230bc4['x'],this['mobile']['actualSize']['y']/_0x230bc4['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x5d9f5d=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x5d9f5d=_0x5d9f5d['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x230bc4['x']*_0x5d9f5d;
this['mobile']['actualSize']['y']=_0x230bc4['y']*_0x5d9f5d;
this['scaleRatioMultiplier']['x']=_0x5d9f5d;
this['scaleRatioMultiplier']['y']=_0x5d9f5d;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x230bc4=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x230bc4['x'],this['desktop']['actualSize']['y']/_0x230bc4['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x5d9f5d=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x5d9f5d=_0x5d9f5d['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x230bc4['x']*_0x5d9f5d,this['desktop']['actualSize']['y']=_0x230bc4['y']*_0x5d9f5d,this['scaleRatioMultiplier']['x']=_0x5d9f5d,this['scaleRatioMultiplier']['y']=_0x5d9f5d);

},'resizeLayers':function(){
for(var _0x5ab020=0x0;
_0x5ab020<this['coreDivsToResize']['length'];
_0x5ab020++){
var _0x593fee=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5ab020]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x4cebfb=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x59d9d9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x4cebfb&&(_0x4cebfb=0x0);
0x0>_0x59d9d9&&(_0x59d9d9=0x0);
ig['domHandler']['resizeOffset'](_0x593fee,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x4cebfb,_0x59d9d9);
var _0xaa84d=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x593fee,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0xaa84d=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x4cebfb=Math['min'](_0xaa84d['x'],_0xaa84d['y']),_0xaa84d=this['mobile']['actualResolution']['y']*_0x4cebfb,_0x30b1ff=this['mobile']['actualResolution']['x']*_0x4cebfb,_0x4cebfb=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0xaa84d/0x2),_0x59d9d9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x30b1ff/0x2);
0x0>_0x4cebfb&&(_0x4cebfb=0x0);
0x0>_0x59d9d9&&(_0x59d9d9=0x0);
ig['domHandler']['resizeOffset'](_0x593fee,Math['floor'](_0xaa84d),Math['floor'](_0x30b1ff),_0x4cebfb,_0x59d9d9);

}
}else ig['domHandler']['resize'](_0x593fee,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x593fee,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x4cebfb=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x59d9d9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x4cebfb&&(_0x4cebfb=0x0),0x0>_0x59d9d9&&(_0x59d9d9=0x0),ig['domHandler']['resizeOffset'](_0x593fee,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x4cebfb,_0x59d9d9));

}for(var _0x5028ea in this['adsToResize'])_0x5ab020=ig['domHandler']['getElementById']('#'+_0x5028ea),_0x593fee=ig['domHandler']['getElementById']('#'+_0x5028ea+'-Box'),_0xaa84d=(window['innerWidth']-this['adsToResize'][_0x5028ea]['box-width'])/0x2+'px',_0x4cebfb=(window['innerHeight']-this['adsToResize'][_0x5028ea]['box-height'])/0x2+'px',_0x5ab020&&ig['domHandler']['css'](_0x5ab020,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x593fee&&ig['domHandler']['css'](_0x593fee,{
'left':_0xaa84d,'top':_0x4cebfb
});
_0x5ab020=ig['domHandler']['getElementById']('#canvas');
_0x593fee=ig['domHandler']['getOffsets'](_0x5ab020);
_0x5ab020=_0x593fee['left'];
_0x593fee=_0x593fee['top'];
_0xaa84d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x5028ea in this['dynamicClickableEntityDivs']){
_0x4cebfb=ig['domHandler']['getElementById']('#'+_0x5028ea);
if(ig['ua']['mobile']){
var _0x30b1ff=this['dynamicClickableEntityDivs'][_0x5028ea]['entity_pos_x'],_0x1d9582=this['dynamicClickableEntityDivs'][_0x5028ea]['entity_pos_y'],_0x1835d9=this['dynamicClickableEntityDivs'][_0x5028ea]['width'],_0x59d9d9=this['dynamicClickableEntityDivs'][_0x5028ea]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x30b1ff=Math['floor'](_0x5ab020+_0x30b1ff*this['scaleRatioMultiplier']['x'])+'px',_0x1d9582=Math['floor'](_0x593fee+_0x1d9582*this['scaleRatioMultiplier']['y'])+'px',_0x1835d9=Math['floor'](_0x1835d9*this['scaleRatioMultiplier']['x'])+'px',_0x59d9d9=Math['floor'](_0x59d9d9*this['scaleRatioMultiplier']['y'])+'px'):(_0x30b1ff=Math['floor'](_0x30b1ff*this['sizeRatio']['x'])+'px',_0x1d9582=Math['floor'](_0x1d9582*this['sizeRatio']['y'])+'px',_0x1835d9=Math['floor'](_0x1835d9*this['sizeRatio']['x'])+'px',_0x59d9d9=Math['floor'](_0x59d9d9*this['sizeRatio']['y'])+'px');

}else _0x30b1ff=this['dynamicClickableEntityDivs'][_0x5028ea]['entity_pos_x'],_0x1d9582=this['dynamicClickableEntityDivs'][_0x5028ea]['entity_pos_y'],_0x1835d9=this['dynamicClickableEntityDivs'][_0x5028ea]['width'],_0x59d9d9=this['dynamicClickableEntityDivs'][_0x5028ea]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x30b1ff=Math['floor'](_0x30b1ff*this['sizeRatio']['x'])+'px',_0x1d9582=Math['floor'](_0x1d9582*this['sizeRatio']['y'])+'px',_0x1835d9=Math['floor'](_0x1835d9*this['sizeRatio']['x'])+'px',_0x59d9d9=Math['floor'](_0x59d9d9*this['sizeRatio']['y'])+'px'):(_0x30b1ff=Math['floor'](_0x5ab020+_0x30b1ff*this['scaleRatioMultiplier']['x'])+'px',_0x1d9582=Math['floor'](_0x593fee+_0x1d9582*this['scaleRatioMultiplier']['y'])+'px',_0x1835d9=Math['floor'](_0x1835d9*this['scaleRatioMultiplier']['x'])+'px',_0x59d9d9=Math['floor'](_0x59d9d9*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x4cebfb,{
'float':'left','position':'absolute','left':_0x30b1ff,'top':_0x1d9582,'width':_0x1835d9,'height':_0x59d9d9,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x5028ea]['font-size']&&ig['domHandler']['css'](_0x4cebfb,{
'font-size':this['dynamicClickableEntityDivs'][_0x5028ea]['font-size']*_0xaa84d+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x3ff999=!0x1,_0x3ff999=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x59e2fa=this['domHandler']['getElementById']('#orientate'),_0x31cbac=this['domHandler']['getElementById']('#game');
_0x3ff999?(this['domHandler']['show'](_0x59e2fa),this['domHandler']['hide'](_0x31cbac),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x31cbac),this['domHandler']['hide'](_0x59e2fa),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x4bcfcb in this['adsToResize']){
var _0x2fcbb4=ig['domHandler']['getElementById']('#'+_0x4bcfcb),_0x15344b=ig['domHandler']['getElementById']('#'+_0x4bcfcb+'-Box'),_0x4f2ee8=(window['innerWidth']-this['adsToResize'][_0x4bcfcb]['box-width'])/0x2+'px',_0x3a218b=(window['innerHeight']-this['adsToResize'][_0x4bcfcb]['box-height'])/0x2+'px';
_0x2fcbb4&&ig['domHandler']['css'](_0x2fcbb4,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x15344b&&ig['domHandler']['css'](_0x15344b,{
'left':_0x4f2ee8,'top':_0x3a218b
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x5d1e85){
_0x5d1e85['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x2e841f){
_0x2e841f['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x2fd09e){
_0x2fd09e['preventDefault']();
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
document['ontouchmove']=function(_0x3a8f41){
window['scrollTo'](0x0,0x1);
_0x3a8f41['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x55c257=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x46d281='ontouchstart'in document['documentElement'];
if(_0x55c257&&_0x46d281){
var _0x20aa05=_0x55c257=!0x1,_0x1c6ed9=0x0,_0x2424be=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x55c257=!0x0);

}catch(_0x270c9e){

}try{
if(_0x55c257)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x4adea9){

}_0x55c257=document['head']||document['body'];
_0x46d281=document['createElement']('style');
_0x46d281['type']='text/css';
_0x46d281['styleSheet']?_0x46d281['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x46d281['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x55c257['appendChild'](_0x46d281);
try{
addEventListener('test',null,{
get 'passive'(){
_0x20aa05=!0x0;

}
});

}catch(_0x1ef935){

}document['addEventListener']('touchstart',function(_0x4c1a51){
0x1===_0x4c1a51['touches']['length']&&(_0x1c6ed9=_0x4c1a51['touches'][0x0]['clientY'],_0x2424be=0x0===window['pageYOffset']);

},!!_0x20aa05&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x39506e){
var _0xc1f108;
if(_0xc1f108=_0x2424be){
_0x2424be=!0x1;
_0xc1f108=_0x39506e['touches'][0x0]['clientY'];
var _0xea2c69=_0xc1f108-_0x1c6ed9;
_0xc1f108=(_0x1c6ed9=_0xc1f108,0x0<_0xea2c69);

}if(_0xc1f108)return _0x39506e['preventDefault']();

},!!_0x20aa05&&{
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
},'run':function(_0x11d7d7,_0x176a8f){
if(this['apiAvailable'][_0x11d7d7])this['apiAvailable'][_0x11d7d7](_0x176a8f);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4e7efa){
this['debug']&&console['log']('play\x20sound\x20',_0x4e7efa);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0xd647ca){
this['debug']&&console['log']('mute');
'undefined'===typeof _0xd647ca?this['stayMuteFlag']=!0x0:_0xd647ca&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x561cf2){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x561cf2?this['stayMuteFlag']=!0x1:_0x561cf2&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x325647,_0x3ed370){
this['parent'](_0x325647,_0x3ed370);
for(var _0x3b6cb6 in _0x325647)this['soundList'][_0x3b6cb6]=_0x3b6cb6,ig['music']['add'](_0x325647[_0x3b6cb6]['path']+'.*',_0x3b6cb6);
_0x3ed370&&_0x3ed370['loop']&&(ig['music']['loop']=_0x3ed370['loop']);

},'play':function(_0x45646f){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x45646f?ig['music']['play'](_0x45646f):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x440b04){
console['log']('impactmusic:',_0x440b04);
ig['music']['volume']=0x0>_0x440b04?0x0:isNaN(_0x440b04)?0x1:0x1<_0x440b04?0x1:_0x440b04;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x233d34){
this['parent'](_0x233d34);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x48d00f){
this['parent'](_0x48d00f);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x77dec6,_0x1b160b){
this['parent'](_0x77dec6,_0x1b160b);
for(var _0x392ea2 in _0x77dec6){
var _0x5d3f83=new ig['Sound'](_0x77dec6[_0x392ea2]['path']+'.*');
this['soundList'][_0x392ea2]=_0x5d3f83;

}
},'play':function(_0x85ef68){
this['stayMuteFlag']||('object'===typeof _0x85ef68?(console['log'](_0x85ef68+'\x20exists'),_0x85ef68['play']()):'string'===typeof _0x85ef68&&this['soundList'][_0x85ef68]['play']());

},'stop':function(_0x541765){
this['parent'](_0x541765);
_0x541765['stop']();

},'volume':function(_0x29c756){
ig['soundManager']['volume']=0x0>_0x29c756?0x0:isNaN(_0x29c756)?0x1:0x1<_0x29c756?0x1:_0x29c756;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x253f17){
this['parent'](_0x253f17);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x36ad30){
this['parent'](_0x36ad30);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x3c42c9,_0xcaf1e9){
this['parent'](_0x3c42c9,_0xcaf1e9);
for(var _0x4061bb in _0x3c42c9){
var _0x1206b3=_0x3c42c9[_0x4061bb]['path'],_0x1206b3=new Howl({
'src':[_0x1206b3+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1206b3+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x4061bb]=_0x1206b3;

}
},'play':function(_0x4cc42b){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x4cc42b?_0x4cc42b['play']():'string'===typeof _0x4cc42b&&this['soundList'][_0x4cc42b]['play']());

},'stop':function(_0x3d16e1){
this['parent'](_0x3d16e1);
'object'===typeof _0x3d16e1?_0x3d16e1['stop']():'string'===typeof _0x3d16e1&&this['soundList'][_0x3d16e1]['stop']();

},'volume':function(_0x53819d){
for(var _0x2319c0 in this['soundList']){
if(0x0>_0x53819d){
this['soundList'][_0x2319c0]['volume'](0x0);
break;

}isNaN(_0x53819d)?this['soundList'][_0x2319c0]['volume'](0x1):0x1<_0x53819d?this['soundList'][_0x2319c0]['volume'](0x1):this['soundList'][_0x2319c0]['volume'](_0x53819d);

}
},'getVolume':function(){
for(var _0x1e2d4e in this['soundList'])return this['soundList'][_0x1e2d4e]['volume']();

},'mute':function(_0x1005eb){
this['parent'](_0x1005eb);
Howler['mute'](!0x0);

},'unmute':function(_0x58a7cb){
this['parent'](_0x58a7cb);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x433f6a,_0x436781){
this['parent'](_0x433f6a,_0x436781);
for(var _0xf30a39 in _0x433f6a){
var _0x56ee56=_0x433f6a[_0xf30a39]['path'],_0x56ee56=new Howl({
'src':[_0x56ee56+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x56ee56+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0xf30a39]=_0x56ee56;

}
},'play':function(_0x5979d6){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x5979d6)this['bgmPlaying']=!0x0,_0x5979d6['play']();
else if('string'===typeof _0x5979d6)this['bgmPlaying']=!0x0,this['soundList'][_0x5979d6]['play']();
else for(var _0x4d7bb4 in this['soundList']){
this['soundList'][_0x4d7bb4]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x586d6f){
this['parent'](_0x586d6f);
if(this['bgmPlaying']){
for(var _0x3560e9 in this['soundList'])this['soundList'][_0x3560e9]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x3fda2f){
console['log']('howler',_0x3fda2f);
for(var _0x500dff in this['soundList']){
if(0x0>_0x3fda2f){
this['soundList'][_0x500dff]['volume'](0x0);
break;

}isNaN(_0x3fda2f)?this['soundList'][_0x500dff]['volume'](0x1):0x1<_0x3fda2f?this['soundList'][_0x500dff]['volume'](0x1):this['soundList'][_0x500dff]['volume'](_0x3fda2f);

}
},'getVolume':function(){
for(var _0xfa7ce7 in this['soundList'])return this['soundList'][_0xfa7ce7]['volume']();

},'mute':function(_0x45fb90){
this['parent'](_0x45fb90);
Howler['mute'](!0x0);

},'unmute':function(_0x457d14){
this['parent'](_0x457d14);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x3eec6c,_0x3c327c){
this['parent'](_0x3eec6c,_0x3c327c);
for(var _0x4fcc56 in _0x3eec6c){
this['soundList'][_0x4fcc56]=_0x4fcc56;
var _0x5049d1=_0x3eec6c[_0x4fcc56]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x5049d1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5049d1+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x3eec6c[_0x4fcc56]['startMp3'],'end':_0x3eec6c[_0x4fcc56]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1dcf7e){
console['log']('jukebox:',_0x1dcf7e);
0x0>=_0x1dcf7e?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1dcf7e)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1dcf7e?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1dcf7e);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0xc7f723){
this['parent'](_0xc7f723);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x27440a){
this['parent'](_0x27440a);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x433b42){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x595623){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x4dff94){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x433b42));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x433b42,this['initWebAudio'](_0x433b42));

},'initWebAudio':function(_0x58b659){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x44b671='start',_0x5234a2='stop',_0x406676=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x406676['start']&&(_0x44b671='noteOn');
this['webaudio']['compatibility']['start']=_0x44b671;
'function'!==typeof _0x406676['stop']&&(_0x5234a2='noteOff');
this['webaudio']['compatibility']['stop']=_0x5234a2;
for(var _0x149d56 in _0x58b659){
this['soundList'][_0x149d56]=_0x149d56;
var _0x5234a2=_0x58b659[_0x149d56]['path'],_0x44b671=_0x5234a2+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x102748=_0x5234a2+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x102748=_0x44b671):(_0x5234a2=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5234a2['indexOf']('safari')&&-0x1>=_0x5234a2['indexOf']('chrome')&&(_0x102748=_0x44b671),_0x5234a2['indexOf']('win64')&&(_0x102748=_0x44b671));
var _0x58c39a=new XMLHttpRequest();
_0x58c39a['open']('GET',_0x102748,!0x0);
_0x58c39a['responseType']='arraybuffer';
_0x58c39a['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x58c39a['response'],function(_0x2ae5bf){
this['webaudio']['buffer']=_0x2ae5bf;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x102748+'\x22.');

});

}['bind'](this);
_0x58c39a['send']();
if(0x4==_0x58c39a['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x912446){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x58b659));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x8b378b=function(){
var _0x461d1b=webaudio['context'],_0x5b3ebb=_0x461d1b['createBuffer'](0x1,0x1,0x5622),_0x9b9875=_0x461d1b['createBufferSource']();
_0x9b9875['buffer']=_0x5b3ebb;
_0x9b9875['connect'](_0x461d1b['destination']);
'undefined'===typeof _0x9b9875['start']?_0x9b9875['noteOn'](0x0):_0x9b9875['start'](0x0);
setTimeout(function(){
(_0x9b9875['playbackState']===_0x9b9875['PLAYING_STATE']||_0x9b9875['playbackState']===_0x9b9875['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x8b378b,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x8b378b,!0x1);

}
},'initHTML5Audio':function(_0x100934){
if(this['useHTML5Audio']&&this['audio']){
var _0x39ec2c=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x39ec2c['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x39ec2c['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x39ec2c['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x39ec2c['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x39ec2c['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x39ec2c['canPlayType']('audio/x-m4a;
')||_0x39ec2c['canPlayType']('audio/m4a;
')||_0x39ec2c['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x39ec2c['canPlayType']('audio/x-mp4;
')||_0x39ec2c['canPlayType']('audio/mp4;
')||_0x39ec2c['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x39ec2c['canPlayType']('audio/webm;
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
for(var _0x573eb6 in _0x100934){
this['soundList'][_0x573eb6]=_0x573eb6;
var _0x5be78d=_0x100934[_0x573eb6]['path'],_0x39ec2c=_0x5be78d+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5be78d=_0x5be78d+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2e1fa4=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x2e1fa4=_0x39ec2c:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x2e1fa4=_0x5be78d);
if(_0x2e1fa4){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2e1fa4=_0x5be78d):(_0x100934=navigator['userAgent']['toLowerCase'](),-0x1!=_0x100934['indexOf']('safari')&&-0x1>=_0x100934['indexOf']('chrome')&&(_0x2e1fa4=_0x5be78d));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x2e1fa4;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x2e1fa4;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x4f9120=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x4f9120,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x4f9120,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x349423,_0x379f6f){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x379f6f&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1c5fcb='start',_0x567a6d='stop',_0xaa64c=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xaa64c['start']&&(_0x1c5fcb='noteOn');
this['webaudio']['compatibility']['start']=_0x1c5fcb;
'function'!==typeof _0xaa64c['stop']&&(_0x567a6d='noteOff');
this['webaudio']['compatibility']['stop']=_0x567a6d;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x32df66){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x349423||isNaN(_0x349423))_0x349423=0x0,this['pausedTime']&&(_0x349423=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x349423,this['webaudio']['buffer']['duration']-_0x349423),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x349423));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x349423);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x4637d8=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x349423)&&(_0x349423=0x0,this['pausedTime']&&(_0x349423=this['pausedTime'])),_0x1c5fcb=this['_duration']-_0x349423,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x51f43c=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x51f43c;

}this['play']();

}['bind'](this),0x3e8*_0x1c5fcb+this['playDelay']),0x4===_0x4637d8['readyState']||!_0x4637d8['readyState']&&navigator['isCocoonJS'])_0x4637d8['readyState']=0x4,_0x4637d8['currentTime']=_0x349423,_0x4637d8['muted']=this['muteFlag']||_0x4637d8['muted'],_0x4637d8['volume']=this['_volume'],setTimeout(function(){
_0x4637d8['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x4a82b2=function(){
typeof('function'==this['play'])&&(this['play'](),_0x4637d8['removeEventListener']('canplaythrough',_0x4a82b2,!0x1));

}['bind'](this);
_0x4637d8['addEventListener']('canplaythrough',_0x4a82b2,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x46ee4f=this['audio'];
0x4==_0x46ee4f['readyState']&&(this['pausedTime']=_0x46ee4f['currentTime'],_0x46ee4f['currentTime']=0x0,_0x46ee4f['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x10ced0){
if(isNaN(_0x10ced0)||null==_0x10ced0)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x10ced0,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x4bfa5c){
this['parent'](_0x4bfa5c);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x4d5d7e){
this['parent'](_0x4d5d7e);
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
},'collect':{
'path':'media/audio/game/collect'
},'time':{
'path':'media/audio/game/time'
},'click':{
'path':'media/audio/game/click'
},'jump':{
'path':'media/audio/game/jumpmed'
},'ohoh':{
'path':'media/audio/game/ohoh'
},'die':{
'path':'media/audio/game/die'
}
},'bgm':{
'background':{
'path':'media/audio/game/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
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

},'muteSFX':function(_0x325985){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x325985);

},'muteBGM':function(_0x17d511){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x17d511);

},'unmuteSFX':function(_0x1c8bd8){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1c8bd8);

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
ig['soundHandler']['bgmPlayer']['webaudio']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['state']&&'running'!==ig['soundHandler']['bgmPlayer']['webaudio']['context']['state']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']();

},'unmuteBGM':function(_0x553537){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x553537);

},'muteAll':function(_0x31d899){
this['muteSFX'](_0x31d899);
this['muteBGM'](_0x31d899);

},'unmuteAll':function(_0x45e87c){
this['unlockWebAudio']();
this['unmuteSFX'](_0x45e87c);
this['unmuteBGM'](_0x45e87c);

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
var _0x12a29a=this['getHiddenProp']();
_0x12a29a&&(_0x12a29a=_0x12a29a['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0x12a29a,this['visChange']));
window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1);
window['addEventListener']('pageshow',function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x503022=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x2af246=0x0;
_0x2af246<_0x503022['length'];
_0x2af246++)if(_0x503022[_0x2af246]+'Hidden'in document)return _0x503022[_0x2af246]+'Hidden';
return null;

},'isHidden':function(){
var _0x362b6d=this['getHiddenProp']();
return!_0x362b6d?!0x1:document[_0x362b6d];

},'visChange':function(){
ig['soundHandler']['isHidden']()?ig['soundHandler']&&ig['soundHandler']['forceMuteAll']():ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x5b6fbb;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x240a8b=this['bgmPlayer']['jukeboxPlayer'];
if(_0x240a8b){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x5b6fbb=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x35591d=0.1;
ig['ua']['mobile']&&(_0x35591d=0.115,ig['ua']['android']&&(_0x35591d=0.45,_0x5b6fbb&&(_0x35591d=0.3)));
_0x240a8b['settings']['spritemap']['music']&&(_0x5b6fbb=_0x240a8b['settings']['spritemap']['music']['end']-_0x35591d,_0x240a8b['getCurrentTime']()>=_0x5b6fbb&&(_0x5b6fbb=_0x240a8b['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x240a8b['play'](_0x5b6fbb,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x35591d)):_0x240a8b['setCurrentTime'](_0x5b6fbb)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x5b6fbb=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x35591d=0.1,ig['ua']['mobile']&&(_0x35591d=0.115,ig['ua']['android']&&(_0x35591d=0.45,_0x5b6fbb&&(_0x35591d=0.3))),_0x240a8b=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x240a8b=0.05),ig['music']['currentTrack']&&(_0x5b6fbb=ig['music']['currentTrack']['duration']-_0x35591d,ig['music']['currentTrack']['currentTime']>=_0x5b6fbb&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x240a8b,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x35591d)):ig['music']['currentTrack']['currentTime']=_0x240a8b)));

}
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

},'isSet':function(_0x25d1d0){
return null!==this['get'](_0x25d1d0);

},'initUnset':function(_0x4a5344,_0x146db3){
null===this['get'](_0x4a5344)&&this['set'](_0x4a5344,_0x146db3);

},'get':function(_0x59d600){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x59d600));

}catch(_0x241611){
return window['localStorage']['getItem'](_0x59d600);

}
},'getInt':function(_0x2dc8cc){
return~~this['get'](_0x2dc8cc);

},'getFloat':function(_0x3fb5c0){
return parseFloat(this['get'](_0x3fb5c0));

},'getBool':function(_0x35d6e8){
return!!this['get'](_0x35d6e8);

},'key':function(_0x3bd647){
return this['isCapable']()?window['localStorage']['key'](_0x3bd647):null;

},'set':function(_0x25de84,_0x59b8d0){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x25de84,JSON['stringify'](_0x59b8d0));

}catch(_0x577228){
console['log'](_0x577228);

}
},'setHighest':function(_0x5360ab,_0x190aac){
_0x190aac>this['getFloat'](_0x5360ab)&&this['set'](_0x5360ab,_0x190aac);

},'remove':function(_0x51a48c){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x51a48c);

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
for(var _0x320368 in this['bindings']){
this[_0x320368]=_0x320368;
for(var _0x44b574=0x0;
_0x44b574<this['bindings'][_0x320368]['length'];
_0x44b574++)ig['input']['bind'](this['bindings'][_0x320368][_0x44b574],_0x320368);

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
for(var _0x3c6333 in this['bindings']){
this[_0x3c6333]=_0x3c6333;
for(var _0x526971=0x0;
_0x526971<this['bindings'][_0x3c6333]['length'];
_0x526971++)ig['input']['bind'](this['bindings'][_0x3c6333][_0x526971],_0x3c6333);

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
var _0x2e340d=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x2e340d&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x2e340d;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x140514){
return'object'==typeof _0x140514?_0x140514['pressed']:0x1==_0x140514;

},'buttonDown':function(_0x34636a){
if(_0x34636a=this['bindings'][_0x34636a])this['states'][_0x34636a]=!0x0,this['downLocks'][_0x34636a]||(this['presses'][_0x34636a]=!0x0,this['downLocks'][_0x34636a]=!0x0);

},'buttonUp':function(_0x48b16a){
if((_0x48b16a=this['bindings'][_0x48b16a])&&this['downLocks'][_0x48b16a]&&!this['upLocks'][_0x48b16a])this['states'][_0x48b16a]=!0x1,this['releases'][_0x48b16a]=!0x0,this['upLocks'][_0x48b16a]=!0x0;

},'clearPressed':function(){
for(var _0x1909e2 in this['releases'])this['states'][_0x1909e2]=!0x1,this['downLocks'][_0x1909e2]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x520c29,_0x69a831){
this['bindings'][_0x520c29]=_0x69a831;

},'unbind':function(_0x1f0ded){
this['releases'][this['bindings'][_0x1f0ded]]=!0x0;
this['bindings'][_0x1f0ded]=null;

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

},'state':function(_0x44710b){
return this['states'][_0x44710b];

},'pressed':function(_0x2b39ac){
return this['presses'][_0x2b39ac];

},'released':function(_0x1ea5b2){
return this['releases'][_0x1ea5b2];

},'clamp':function(_0x17eb73,_0x1589c6,_0x5ef3fe){
return _0x17eb73<_0x1589c6?_0x1589c6:_0x17eb73>_0x5ef3fe?_0x5ef3fe:_0x17eb73;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0xd3898c in this['bindings']){
for(var _0x2891e1=!0x1,_0xb49e5e=0x0;
_0xb49e5e<this['list']['length'];
_0xb49e5e++){
var _0x4970d5=this['list'][_0xb49e5e];
if(_0x4970d5&&_0x4970d5['buttons']&&this['buttonPressed'](_0x4970d5['buttons'][_0xd3898c])){
_0x2891e1=!0x0;
break;

}
}_0x2891e1?this['buttonDown'](_0xd3898c):this['buttonUp'](_0xd3898c);

}for(_0xb49e5e=0x0;
_0xb49e5e<this['list']['length'];
_0xb49e5e++)if((_0x4970d5=this['list'][_0xb49e5e])&&_0x4970d5['axes']){
_0xd3898c=_0x4970d5['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x2891e1=_0x4970d5['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4516fb=_0x4970d5['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x4970d5=_0x4970d5['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0xd3898c)?0x0:_0xd3898c;
this['leftStick']['y']+=isNaN(_0x2891e1)?0x0:_0x2891e1;
this['rightStick']['x']+=isNaN(_0x4516fb)?0x0:_0x4516fb;
this['rightStick']['y']+=isNaN(_0x4970d5)?0x0:_0x4970d5;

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
for(var _0x5736b1 in this['bindings'])for(var _0x1c1a79=0x0;
_0x1c1a79<this['bindings'][_0x5736b1]['length'];
_0x1c1a79++)ig['gamepadInput']['bind'](this['bindings'][_0x5736b1][_0x1c1a79],_0x5736b1);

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
for(var _0x734a06=[],_0x595264=0x0;
_0x595264<ig['multitouchInput']['touches']['length'];
_0x595264++){
var _0x214cb4=ig['multitouchInput']['touches'][_0x595264];
_0x734a06['push']({
'x':_0x214cb4['x'],'y':_0x214cb4['y']
});

}return _0x734a06;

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

},'touchmove':function(_0x380daf){
if(ig['ua']['touchDevice']){
var _0x329b59=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1a098d=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x329b59=ig['system']['scale']*(_0x329b59/ ig['system']['realWidth']),_0x1a098d=ig['system']['scale']*(_0x1a098d/ ig['system']['realHeight']);
if(_0x380daf['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x380daf['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3d9330={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3d9330=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x234f25=0x0;
_0x234f25<_0x380daf['touches']['length'];
_0x234f25++){
var _0x182a27=_0x380daf['touches'][_0x234f25];
_0x182a27&&this['touches']['push']({
'x':(_0x182a27['clientX']-_0x3d9330['left'])/_0x329b59,'y':(_0x182a27['clientY']-_0x3d9330['top'])/_0x1a098d
});

}
}else this['windowMove'](_0x380daf);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xeac9e3){

}
},'touchdown':function(_0x46fd5b){
var _0x3c0aeb=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1de842=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3c0aeb=ig['system']['scale']*(_0x3c0aeb/ ig['system']['realWidth']),_0x1de842=ig['system']['scale']*(_0x1de842/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x46fd5b);
else if(ig['ua']['touchDevice']&&_0x46fd5b['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x46fd5b['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x99c7ba={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x99c7ba=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x56173c=0x0;
_0x56173c<_0x46fd5b['touches']['length'];
_0x56173c++){
var _0x379f50=_0x46fd5b['touches'][_0x56173c];
_0x379f50&&this['touches']['push']({
'x':(_0x379f50['clientX']-_0x99c7ba['left'])/_0x3c0aeb,'y':(_0x379f50['clientY']-_0x99c7ba['top'])/_0x1de842
});

}
}
},'touchup':function(_0x50ed11){
var _0x1643a2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x1643a2=ig['system']['scale']*(_0x1643a2/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x50ed11);
else{
this['lastEventUp']=_0x50ed11;
var _0x2be06a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2be06a=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x50ed11=(_0x50ed11['changedTouches'][0x0]['clientX']-_0x2be06a['left'])/_0x1643a2;
for(_0x1643a2=0x0;
_0x1643a2<this['touches']['length'];
_0x1643a2++)this['touches'][_0x1643a2]['x']>=_0x50ed11-0x28&&this['touches'][_0x1643a2]['x']<=_0x50ed11+0x28&&this['touches']['splice'](_0x1643a2,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4c3ebe){

}
},'windowKeyDown':function(_0x1965f7){
var _0x33a0ac=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1af7c5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x33a0ac=ig['system']['scale']*(_0x33a0ac/ ig['system']['realWidth']),_0x1af7c5=ig['system']['scale']*(_0x1af7c5/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x3e6d6c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3e6d6c=ig['system']['canvas']['getBoundingClientRect']());
_0x1965f7=_0x1965f7['changedTouches']?_0x1965f7['changedTouches']:[_0x1965f7];
for(var _0x26de93=0x0;
_0x26de93<_0x1965f7['length'];
++_0x26de93){
for(var _0xe81ef3=_0x1965f7[_0x26de93],_0x599773='undefined'!=typeof _0xe81ef3['identifier']?_0xe81ef3['identifier']:'undefined'!=typeof _0xe81ef3['pointerId']?_0xe81ef3['pointerId']:0x1,_0x51e97f=(_0xe81ef3['clientX']-_0x3e6d6c['left'])/_0x33a0ac,_0xe81ef3=(_0xe81ef3['clientY']-_0x3e6d6c['top'])/_0x1af7c5,_0x1e2fcb=0x0;
_0x1e2fcb<this['touches']['length'];
++_0x1e2fcb)this['touches'][_0x1e2fcb]['identifier']==_0x599773&&this['touches']['splice'](_0x1e2fcb,0x1);
this['touches']['push']({
'x':_0x51e97f,'y':_0xe81ef3,'identifier':_0x599773
});

}for(_0x33a0ac=0x0;
_0x33a0ac<this['touches']['length'];
_0x33a0ac++);

}
},'windowKeyUp':function(_0x5ce102){
_0x5ce102='undefined'!=typeof _0x5ce102['identifier']?_0x5ce102['identifier']:'undefined'!=typeof _0x5ce102['pointerId']?_0x5ce102['pointerId']:0x1;
for(var _0x1f74d7=0x0;
_0x1f74d7<this['touches']['length'];
++_0x1f74d7)this['touches'][_0x1f74d7]['identifier']==_0x5ce102&&this['touches']['splice'](_0x1f74d7,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x539d24){

}
},'windowMove':function(_0x518a9f){
var _0x11d34f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x21244e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x11d34f=ig['system']['scale']*(_0x11d34f/ ig['system']['realWidth']),_0x21244e=ig['system']['scale']*(_0x21244e/ ig['system']['realHeight']),_0x3f42c2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3f42c2=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x39f65f='undefined'!=typeof _0x518a9f['identifier']?_0x518a9f['identifier']:'undefined'!=typeof _0x518a9f['pointerId']?_0x518a9f['pointerId']:0x1,_0x192eeb=0x0;
_0x192eeb<this['touches']['length'];
++_0x192eeb)if(this['touches'][_0x192eeb]['identifier']==_0x39f65f){
var _0x5c415a=(_0x518a9f['clientY']-_0x3f42c2['top'])/_0x21244e;
this['touches'][_0x192eeb]['x']=(_0x518a9f['clientX']-_0x3f42c2['left'])/_0x11d34f;
this['touches'][_0x192eeb]['y']=_0x5c415a;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x306b8e){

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

},'initUnset':function(_0x1a9735,_0x2d018b){
null===this['get'](_0x1a9735)&&this['set'](_0x1a9735,_0x2d018b);

},'set':function(_0x441638,_0x54b31c){
this['tempData'][_0x441638]=JSON['stringify'](_0x54b31c);

},'setHighest':function(_0x4a4df7,_0x2745e6){
_0x2745e6>this['getFloat'](_0x4a4df7)&&this['set'](_0x4a4df7,_0x2745e6);

},'get':function(_0x10fbe8){
return'undefined'==typeof this['tempData'][_0x10fbe8]?null:JSON['parse'](this['tempData'][_0x10fbe8]);

},'getInt':function(_0x424aa2){
return~~this['get'](_0x424aa2);

},'getFloat':function(_0x162f2a){
return parseFloat(this['get'](_0x162f2a));

},'getBool':function(_0x4cb745){
return!!this['get'](_0x4cb745);

},'isSet':function(_0x177dd4){
return null!==this['get'](_0x177dd4);

},'remove':function(_0x3e4858){
delete this['tempData'][_0x3e4858];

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

}catch(_0x1dbe0a){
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

},'press':function(_0x9126e8){
return ig['input']['pressed'](_0x9126e8)||this['gamepad']&&this['gamepad']['press'](_0x9126e8)?!0x0:!0x1;

},'held':function(_0x4a6b20){
return ig['input']['state'](_0x4a6b20)||this['gamepad']&&this['gamepad']['state'](_0x4a6b20)?!0x0:!0x1;

},'release':function(_0x3801f4){
return ig['input']['released'](_0x3801f4)||this['gamepad']&&this['gamepad']['released'](_0x3801f4)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x468a3d,_0x362b97,_0x4d732b,_0x1bafcf,_0x255efb){
return _0x468a3d['x']>_0x362b97+_0x1bafcf||_0x468a3d['x']<_0x362b97||_0x468a3d['y']>_0x4d732b+_0x255efb||_0x468a3d['y']<_0x4d732b?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x18686){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x40e03d){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x40e03d);

},'storageGet':function(_0x5cc7ac){
return!this['localStorageSupport']?null:this['storage']['get'](_0x5cc7ac);

},'storageSet':function(_0x59a2b8,_0x602c10){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x59a2b8,_0x602c10);

},'assert':function(_0x333d4b,_0x18d020,_0x5404f4){
if(_0x18d020!==_0x5404f4)throw'actualValue:'+_0x18d020+'\x20not\x20equal\x20to\x20testValue:'+_0x5404f4+'\x20at\x20'+_0x333d4b;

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
'sound':0.5,'music':0.5,'highscore':0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x5dff57=this['storage']['get'](this['storageName']);
if(null===_0x5dff57||'undefined'===typeof _0x5dff57)_0x5dff57=this['initData']();
for(var _0x288bb8 in _0x5dff57)this['sessionData'][_0x288bb8]=_0x5dff57[_0x288bb8];
this['storage']['set'](this['storageName'],_0x5dff57);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x2b9465=this['storage']['get'](this['storageName']),_0x29467a;
for(_0x29467a in _0x2b9465)_0x2b9465[_0x29467a]=this['sessionData'][_0x29467a];
this['storage']['set'](this['storageName'],_0x2b9465);

};
ig['Game']['prototype']['load']=function(_0x4091c5){
return this['storage']['get'](this['storageName'])[_0x4091c5];

};
ig['Game']['prototype']['save']=function(_0x466a2f,_0x2f0880){
var _0x44ce71=this['storage']['get'](this['storageName']);
_0x44ce71[_0x466a2f]=_0x2f0880;
this['storage']['set'](this['storageName'],_0x44ce71);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation','plugins.font.font-loader')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'desktopCoverDIVID':'play-desktop','parentLoad':!0x1,'splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'splashLoaderFrame':new ig['Image']('media/graphics/splash/loading/loadingframe.png'),'splashLoaderFullBar':new ig['Image']('media/graphics/splash/loading/loadingbar.png'),'splashLoaderBarL':new ig['Image']('media/graphics/splash/loading/loadingbar1.png'),'splashLoaderBar':new ig['Image']('media/graphics/splash/loading/loadingbar2.png'),'splashLoaderBarR':new ig['Image']('media/graphics/splash/loading/loadingbar3.png'),'innerOffset':{
'x':0x6,'y':0x5
},'init':function(_0x4f2e48,_0xb09d21){
this['parent'](_0x4f2e48,_0xb09d21);
ig['apiHandler']['run']('MJSPreroll');
this['ctx']=ig['system']['context'];
ig['fontLoader']=new ig['FontLoader'](this['onFontLoad']['bind'](this),this['onFontError']['bind'](this));
ig['fontLoader']['load']();

},'_loadCallback':function(_0xa8133,_0x48c6f6){
_0x48c6f6?this['_unloaded']['erase'](_0xa8133):this['reload']();
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

},'reload':function(){
this['_reloadTimeoutId']||(this['_reloadTimeoutId']=window['setTimeout'](function(){
0x0<this['reloadAttempt']&&(this['reloadAttempt']--,console['log']('Remaining\x20reload\x20attempt:\x20'+this['reloadAttempt']),this['reset'](),this['init'](this['gameClass'],this['resources']));

}['bind'](this),this['reloadTimeout']));

},'onFontLoad':function(){
this['parentLoad']();

},'onFontError':function(_0xa6ce27){
console['log']('Font\x20is\x20not\x20loaded:\x20'+_0xa6ce27);
0x0>=this['reloadAttempt']?this['parentLoad']():this['reload']();

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x3141b0){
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
\x20font-family:\x20Arial;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['desktopCoverDIVID']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['desktopCoverDIVID']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x3eae94){
console['log'](_0x3eae94);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['desktopCoverDIV']['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x3141b0&&_0x3141b0();

}['bind'](this));
this['desktopCoverDIV']['addEventListener']('click',function(){
try{
'undefined'!==typeof ig['soundHandler']?('undefined'!==typeof ig['soundHandler']['bgmPlayer']?'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']&&'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']():(ig['soundHandler']=null,ig['soundHandler']='undefined'!==typeof ig['soundList']?new ig['SoundHandler'](ig['soundList']):new ig['SoundHandler']()),'undefined'!==typeof ig['soundHandler']['sfxPlayer']?'function'===typeof ig['soundHandler']['sfxPlayer']['play']&&ig['soundHandler']['sfxPlayer']['play']('staticSound'):'undefined'!==typeof ig['soundHandler']['staticSound']?'function'===typeof ig['soundHandler']['staticSound']['play']&&ig['soundHandler']['staticSound']['play']():'function'===typeof ig['soundHandler']['playSound']&&ig['soundHandler']['playSound']('staticSound')):'undefined'!==typeof Howl?(ig['global']['staticSound']=new Howl({
'src':['media/audio/play/static.ogg','media/audio/play/static.mp3']
}),ig['global']['staticSound']['play']()):'undefined'!==typeof createjs&&'undefined'!==typeof createjs['Sound']&&'function'===typeof createjs['Sound']['play']&&createjs['Sound']['play']('opening');

}catch(_0x2c393b){
console['log'](_0x2c393b);

}this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x3141b0&&_0x3141b0();
ig['system']['setGame'](MyGame);

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'];
this['animWidth']=this['customAnim']['width'];
this['customAnim']=new ig['Animation'](this['customAnim'],0.02,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9]);

},'animate':function(){
ig['Timer']['step']();
this['customAnim']['update']();

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
this['ctx']['fillStyle']='#000';
this['ctx']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x3b4b4f=ig['system']['scale'],_0x4fdd09=this['ctx'];
ig['ua']['mobile']?this['splashMobile']['draw'](0x0,0x0):this['splashDesktop']['draw'](0x0,0x0);
this['splashLoaderFrame']['draw'](0.5*ig['system']['width']-this['splashLoaderFrame']['width']/0x2,0.67*ig['system']['height']);
0x0<this['_drawStatus']&&this['ctx']['drawImage'](this['splashLoaderFullBar']['data'],0x0,0x0,this['splashLoaderFullBar']['width']*this['_drawStatus'],this['splashLoaderFullBar']['height'],0.5*ig['system']['width']-this['splashLoaderFullBar']['width']/0x2,0.681*ig['system']['height'],this['splashLoaderFullBar']['width']*this['_drawStatus'],this['splashLoaderFullBar']['height']);
this['ctx']['fillStyle']='#ffffff';
this['ctx']['font']='24px\x20fire-night';
var _0x34277c=_STRINGS['Splash']['Loading'],_0x2c8a30;
_0x2c8a30=ig['system']['width']/0x2-this['ctx']['measureText'](_0x34277c)['width']/0x2;
_0x3b4b4f=0.675*ig['system']['height']*_0x3b4b4f+0x12;
_0x4fdd09['strokeStyle']='black';
_0x4fdd09['lineWidth']=0x1;
this['ctx']['fillStyle']='#ffbf00';
this['ctx']['fillText'](_0x34277c,_0x2c8a30,_0x3b4b4f+0x3c);
this['ctx']['strokeText'](_0x34277c,_0x2c8a30,_0x3b4b4f+0x3c);
this['ctx']['fillStyle']='#ffffff';
_0x34277c=_STRINGS['Splash']['LogoLine1'];
_0x2c8a30=ig['system']['width']/0x2-this['ctx']['measureText'](_0x34277c)['width']/0x2;
_0x3b4b4f=0.6*ig['system']['height'];
this['ctx']['fillText'](_0x34277c,_0x2c8a30,_0x3b4b4f);
_0x34277c=_STRINGS['Splash']['LogoLine2'];
_0x2c8a30=ig['system']['width']/0x2-this['ctx']['measureText'](_0x34277c)['width']/0x2;
_0x3b4b4f=0.6*ig['system']['height']+0xf;
this['ctx']['fillText'](_0x34277c,_0x2c8a30,_0x3b4b4f);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1b5670){
for(var _0x2c5eee=0x0;
_0x2c5eee<this['length'];
++_0x2c5eee)if(this[_0x2c5eee]===_0x1b5670)return _0x2c5eee;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x13ad10=[],_0x2aba1b=0x0;
_0x2aba1b<this['tweens']['length'];
_0x2aba1b++)this['tweens'][_0x2aba1b]['update'](),this['tweens'][_0x2aba1b]['complete']||_0x13ad10['push'](this['tweens'][_0x2aba1b]);
this['tweens']=_0x13ad10;

}
};
ig['Entity']['prototype']['tween']=function(_0x320860,_0x53ca28,_0x93908d){
_0x320860=new ig['Tween'](this,_0x320860,_0x53ca28,_0x93908d);
this['tweens']['push'](_0x320860);
return _0x320860;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x9ec82f=0x0;
_0x9ec82f<this['tweens']['length'];
_0x9ec82f++)this['tweens'][_0x9ec82f]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x1d3515=0x0;
_0x1d3515<this['tweens']['length'];
_0x1d3515++)this['tweens'][_0x1d3515]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x59278f){
for(var _0x331d0a=0x0;
_0x331d0a<this['tweens']['length'];
_0x331d0a++)this['tweens'][_0x331d0a]['stop'](_0x59278f);

};
ig['Tween']=function(_0x4e315f,_0x52ecbc,_0x1283f9,_0x2a712b){
var _0x5b24bc={

},_0xe3fea5={

},_0x251e8d={

},_0x47ab4f=0x0,_0xf3b53b=!0x1,_0x1e880d=!0x1,_0xa32b3e=!0x1;
this['duration']=_0x1283f9;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x2a712b);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x535132){
_0xa32b3e=_0x535132;

};
this['initEnd']=function(_0x5163fb,_0x581900,_0x3b1bf3){
if('object'!==typeof _0x581900[_0x5163fb])_0x3b1bf3[_0x5163fb]=_0x581900[_0x5163fb];
else for(subprop in _0x581900[_0x5163fb])_0x3b1bf3[_0x5163fb]||(_0x3b1bf3[_0x5163fb]={

}),this['initEnd'](subprop,_0x581900[_0x5163fb],_0x3b1bf3[_0x5163fb]);

};
this['initStart']=function(_0x458918,_0x2bfc04,_0x2fe523,_0xe46bfa){
if('object'!==typeof _0x2fe523[_0x458918])'undefined'!==typeof _0x2bfc04[_0x458918]&&(_0xe46bfa[_0x458918]=_0x2fe523[_0x458918]);
else for(subprop in _0x2fe523[_0x458918])_0xe46bfa[_0x458918]||(_0xe46bfa[_0x458918]={

}),'undefined'!==typeof _0x2bfc04[_0x458918]&&this['initStart'](subprop,_0x2bfc04[_0x458918],_0x2fe523[_0x458918],_0xe46bfa[_0x458918]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x47ab4f=0x0;
-0x1==_0x4e315f['tweens']['indexOf'](this)&&_0x4e315f['tweens']['push'](this);
_0x1e880d=!0x0;
_0xf3b53b=new ig['Timer']();
for(var _0x215312 in _0x52ecbc)this['initEnd'](_0x215312,_0x52ecbc,_0xe3fea5);
for(_0x215312 in _0xe3fea5)this['initStart'](_0x215312,_0xe3fea5,_0x4e315f,_0x5b24bc),this['initDelta'](_0x215312,_0x251e8d,_0x4e315f,_0xe3fea5);

};
this['initDelta']=function(_0x56a6c4,_0x430229,_0x3ec88f,_0x493f65){
if('object'!==typeof _0x493f65[_0x56a6c4])_0x430229[_0x56a6c4]=_0x493f65[_0x56a6c4]-_0x3ec88f[_0x56a6c4];
else for(subprop in _0x493f65[_0x56a6c4])_0x430229[_0x56a6c4]||(_0x430229[_0x56a6c4]={

}),this['initDelta'](subprop,_0x430229[_0x56a6c4],_0x3ec88f[_0x56a6c4],_0x493f65[_0x56a6c4]);

};
this['propUpdate']=function(_0x252c5d,_0xc5e524,_0x48be60,_0x13a208,_0x2c76a8){
if('object'!==typeof _0x48be60[_0x252c5d])_0xc5e524[_0x252c5d]='undefined'!=typeof _0x48be60[_0x252c5d]?_0x48be60[_0x252c5d]+_0x13a208[_0x252c5d]*_0x2c76a8:_0xc5e524[_0x252c5d];
else for(subprop in _0x48be60[_0x252c5d])this['propUpdate'](subprop,_0xc5e524[_0x252c5d],_0x48be60[_0x252c5d],_0x13a208[_0x252c5d],_0x2c76a8);

};
this['propSet']=function(_0x4b0641,_0x338262,_0x151699){
if('object'!==typeof _0x338262[_0x4b0641])_0x151699[_0x4b0641]=_0x338262[_0x4b0641];
else for(subprop in _0x338262[_0x4b0641])_0x151699[_0x4b0641]||(_0x151699[_0x4b0641]={

}),this['propSet'](subprop,_0x338262[_0x4b0641],_0x151699[_0x4b0641]);

};
this['update']=function(){
if(!_0x1e880d)return!0x1;
if(this['delay']){
if(_0xf3b53b['delta']()<this['delay'])return;
this['delay']=0x0;
_0xf3b53b['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x479c9f=(_0xf3b53b['delta']()+_0x47ab4f)/this['duration'],_0x479c9f=0x1<_0x479c9f?0x1:_0x479c9f,_0x4f93d2=this['easing'](_0x479c9f);
for(property in _0x251e8d)this['propUpdate'](property,_0x4e315f,_0x5b24bc,_0x251e8d,_0x4f93d2);
if(0x1<=_0x479c9f){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0xa32b3e&&_0xa32b3e['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x5b24bc)this['propSet'](property,_0x5b24bc,_0x4e315f);
_0x47ab4f=0x0;
_0xf3b53b['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x479c9f={

};
_0x4f93d2={

};
ig['merge'](_0x479c9f,_0xe3fea5);
ig['merge'](_0x4f93d2,_0x5b24bc);
ig['merge'](_0x5b24bc,_0x479c9f);
ig['merge'](_0xe3fea5,_0x4f93d2);
for(property in _0xe3fea5)this['initDelta'](property,_0x251e8d,_0x4e315f,_0xe3fea5);
_0x47ab4f=0x0;
_0xf3b53b['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0xf3b53b&&_0xf3b53b['delta']&&(_0x47ab4f+=_0xf3b53b['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0xf3b53b&&_0xf3b53b['reset']&&_0xf3b53b['reset']();

};
this['stop']=function(_0x5013b3){
_0x5013b3&&(this['loop']=this['complete']=this['paused']=!0x1,_0x47ab4f+=_0x1283f9,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x6d583){
return _0x6d583;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x2ab204){
return _0x2ab204*_0x2ab204;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x21d3ee){
return-_0x21d3ee*(_0x21d3ee-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x904ec){
return 0x1>(_0x904ec*=0x2)?0.5*_0x904ec*_0x904ec:-0.5*(--_0x904ec*(_0x904ec-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x337763){
return _0x337763*_0x337763*_0x337763;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x148e2f){
return--_0x148e2f*_0x148e2f*_0x148e2f+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x5d9576){
return 0x1>(_0x5d9576*=0x2)?0.5*_0x5d9576*_0x5d9576*_0x5d9576:0.5*((_0x5d9576-=0x2)*_0x5d9576*_0x5d9576+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2a10ed){
return _0x2a10ed*_0x2a10ed*_0x2a10ed*_0x2a10ed;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x13ebd7){
return-(--_0x13ebd7*_0x13ebd7*_0x13ebd7*_0x13ebd7-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x20e7c1){
return 0x1>(_0x20e7c1*=0x2)?0.5*_0x20e7c1*_0x20e7c1*_0x20e7c1*_0x20e7c1:-0.5*((_0x20e7c1-=0x2)*_0x20e7c1*_0x20e7c1*_0x20e7c1-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x34ccd6){
return _0x34ccd6*_0x34ccd6*_0x34ccd6*_0x34ccd6*_0x34ccd6;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x57229c){
return(_0x57229c-=0x1)*_0x57229c*_0x57229c*_0x57229c*_0x57229c+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x38c316){
return 0x1>(_0x38c316*=0x2)?0.5*_0x38c316*_0x38c316*_0x38c316*_0x38c316*_0x38c316:0.5*((_0x38c316-=0x2)*_0x38c316*_0x38c316*_0x38c316*_0x38c316+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x8932c5){
return-Math['cos'](_0x8932c5*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x31b37d){
return Math['sin'](_0x31b37d*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x30dbef){
return-0.5*(Math['cos'](Math['PI']*_0x30dbef)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x26a03f){
return 0x0==_0x26a03f?0x0:Math['pow'](0x2,0xa*(_0x26a03f-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0xeb70ea){
return 0x1==_0xeb70ea?0x1:-Math['pow'](0x2,-0xa*_0xeb70ea)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0xdeb3c8){
return 0x0==_0xdeb3c8?0x0:0x1==_0xdeb3c8?0x1:0x1>(_0xdeb3c8*=0x2)?0.5*Math['pow'](0x2,0xa*(_0xdeb3c8-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0xdeb3c8-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x525d19){
return-(Math['sqrt'](0x1-_0x525d19*_0x525d19)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1a8184){
return Math['sqrt'](0x1- --_0x1a8184*_0x1a8184);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x1b9c11){
return 0x1>(_0x1b9c11/=0.5)?-0.5*(Math['sqrt'](0x1-_0x1b9c11*_0x1b9c11)-0x1):0.5*(Math['sqrt'](0x1-(_0x1b9c11-=0x2)*_0x1b9c11)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x55f5a8){
var _0x25f6c5,_0x9fbf4e=0.1,_0x4d8f18=0.4;
if(0x0==_0x55f5a8)return 0x0;
if(0x1==_0x55f5a8)return 0x1;
_0x4d8f18||(_0x4d8f18=0.3);
!_0x9fbf4e||0x1>_0x9fbf4e?(_0x9fbf4e=0x1,_0x25f6c5=_0x4d8f18/0x4):_0x25f6c5=_0x4d8f18/(0x2*Math['PI'])*Math['asin'](0x1/_0x9fbf4e);
return-(_0x9fbf4e*Math['pow'](0x2,0xa*(_0x55f5a8-=0x1))*Math['sin'](0x2*(_0x55f5a8-_0x25f6c5)*Math['PI']/_0x4d8f18));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x36f939){
var _0x105aae,_0x572469=0.1,_0x16c99e=0.4;
if(0x0==_0x36f939)return 0x0;
if(0x1==_0x36f939)return 0x1;
_0x16c99e||(_0x16c99e=0.3);
!_0x572469||0x1>_0x572469?(_0x572469=0x1,_0x105aae=_0x16c99e/0x4):_0x105aae=_0x16c99e/(0x2*Math['PI'])*Math['asin'](0x1/_0x572469);
return _0x572469*Math['pow'](0x2,-0xa*_0x36f939)*Math['sin'](0x2*(_0x36f939-_0x105aae)*Math['PI']/_0x16c99e)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x135de3){
var _0x1d9a15,_0xf2f417=0.1,_0x19e3fb=0.4;
if(0x0==_0x135de3)return 0x0;
if(0x1==_0x135de3)return 0x1;
_0x19e3fb||(_0x19e3fb=0.3);
!_0xf2f417||0x1>_0xf2f417?(_0xf2f417=0x1,_0x1d9a15=_0x19e3fb/0x4):_0x1d9a15=_0x19e3fb/(0x2*Math['PI'])*Math['asin'](0x1/_0xf2f417);
return 0x1>(_0x135de3*=0x2)?-0.5*_0xf2f417*Math['pow'](0x2,0xa*(_0x135de3-=0x1))*Math['sin'](0x2*(_0x135de3-_0x1d9a15)*Math['PI']/_0x19e3fb):0.5*_0xf2f417*Math['pow'](0x2,-0xa*(_0x135de3-=0x1))*Math['sin'](0x2*(_0x135de3-_0x1d9a15)*Math['PI']/_0x19e3fb)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x5e280b){
return _0x5e280b*_0x5e280b*(2.70158*_0x5e280b-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x20ea21){
return(_0x20ea21-=0x1)*_0x20ea21*(2.70158*_0x20ea21+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x26f78f){
return 0x1>(_0x26f78f*=0x2)?0.5*_0x26f78f*_0x26f78f*(3.5949095*_0x26f78f-2.5949095):0.5*((_0x26f78f-=0x2)*_0x26f78f*(3.5949095*_0x26f78f+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2675e0){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2675e0);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x190437){
return(_0x190437/=0x1)<0x1/2.75?7.5625*_0x190437*_0x190437:_0x190437<0x2/2.75?7.5625*(_0x190437-=1.5/2.75)*_0x190437+0.75:_0x190437<2.5/2.75?7.5625*(_0x190437-=2.25/2.75)*_0x190437+0.9375:7.5625*(_0x190437-=2.625/2.75)*_0x190437+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0xf90e){
return 0.5>_0xf90e?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0xf90e):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0xf90e-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x58ee9f,_0x1d1ba8){
var _0x2421b2=_0x58ee9f['length']-0x1,_0x794433=_0x2421b2*_0x1d1ba8,_0x12d934=Math['floor'](_0x794433),_0x25292e=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x1d1ba8?_0x25292e(_0x58ee9f[0x0],_0x58ee9f[0x1],_0x794433):0x1<_0x1d1ba8?_0x25292e(_0x58ee9f[_0x2421b2],_0x58ee9f[_0x2421b2-0x1],_0x2421b2-_0x794433):_0x25292e(_0x58ee9f[_0x12d934],_0x58ee9f[_0x12d934+0x1>_0x2421b2?_0x2421b2:_0x12d934+0x1],_0x794433-_0x12d934);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x16d20a){
this['standing']=!0x1;
_0x16d20a['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x16d20a['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x16d20a['collision']['slope']){
var _0x86d4fe=_0x16d20a['collision']['slope'];
if(0x0<this['bounciness']){
var _0x49f504=this['vel']['x']*_0x86d4fe['nx']+this['vel']['y']*_0x86d4fe['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x86d4fe['nx']*_0x49f504)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x86d4fe['ny']*_0x49f504)*this['bounciness'];

}else _0x49f504=(this['vel']['x']*_0x86d4fe['x']+this['vel']['y']*_0x86d4fe['y'])/(_0x86d4fe['x']*_0x86d4fe['x']+_0x86d4fe['y']*_0x86d4fe['y']),this['vel']['x']=_0x86d4fe['x']*_0x49f504,this['vel']['y']=_0x86d4fe['y']*_0x49f504,_0x86d4fe=Math['atan2'](_0x86d4fe['x'],_0x86d4fe['y']),_0x86d4fe>this['slopeStanding']['min']&&_0x86d4fe<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x16d20a['pos']['x'];
this['pos']['y']=_0x16d20a['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3bf35d){
for(var _0x1cde8d=0x0;
_0x1cde8d<this['length'];
++_0x1cde8d)if(this[_0x1cde8d]===_0x3bf35d)return _0x1cde8d;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5ca3d7){
this['_tweens']['push'](_0x5ca3d7);

},'remove':function(_0x183bf7){
_0x183bf7=this['_tweens']['indexOf'](_0x183bf7);
-0x1!==_0x183bf7&&this['_tweens']['splice'](_0x183bf7,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x2b8930=0x0,_0x2976b2=null;
_0x2b8930<this['_tweens']['length'];
)_0x2976b2=this['_tweens'][_0x2b8930],_0x2976b2['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x2976b2),_0x2976b2['pause']()),_0x2b8930++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x425e68=0x0;
_0x425e68<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x425e68]['resume'](),_0x425e68++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x2ca229,_0x5bb63a){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x44ba89=0x0;
for(_0x2ca229=void 0x0!==_0x2ca229?_0x2ca229:ig['game']['tweens']['now']();
_0x44ba89<this['_tweens']['length'];
)this['_tweens'][_0x44ba89]['update'](_0x2ca229)||_0x5bb63a?_0x44ba89++:this['_tweens']['splice'](_0x44ba89,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x270425){
this['_object']=_0x270425;

},'to':function(_0x5347ac,_0x4034c9){
this['_valuesEnd']=_0x5347ac;
void 0x0!==_0x4034c9&&(this['_duration']=_0x4034c9);
return this;

},'start':function(_0x56232e){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x56232e?_0x56232e:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x915a74 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x915a74]instanceof Array){
if(0x0===this['_valuesEnd'][_0x915a74]['length'])continue;
this['_valuesEnd'][_0x915a74]=[this['_object'][_0x915a74]]['concat'](this['_valuesEnd'][_0x915a74]);

}void 0x0!==this['_object'][_0x915a74]&&(this['_valuesStart'][_0x915a74]=this['_object'][_0x915a74],!0x1===this['_valuesStart'][_0x915a74]instanceof Array&&(this['_valuesStart'][_0x915a74]*=0x1),this['_valuesStartRepeat'][_0x915a74]=this['_valuesStart'][_0x915a74]||0x0);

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
var _0x112f59=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x112f59;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x378c2a=0x0,_0x381c28=this['_chainedTweens']['length'];
_0x378c2a<_0x381c28;
_0x378c2a++)this['_chainedTweens'][_0x378c2a]['stop']();

},'delay':function(_0x22a9c3){
this['_delayTime']=_0x22a9c3;
return this;

},'repeat':function(_0x383690){
this['_repeat']=_0x383690;
return this;

},'repeatDelay':function(_0x29571d){
this['_repeatDelayTime']=_0x29571d;
return this;

},'yoyo':function(_0x2347d2){
this['_yoyo']=_0x2347d2;
return this;

},'easing':function(_0x340fda){
this['_easingFunction']=_0x340fda;
return this;

},'interpolation':function(_0x5e60cf){
this['_interpolationFunction']=_0x5e60cf;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x15dfc7){
this['_onStartCallback']=_0x15dfc7;
return this;

},'onUpdate':function(_0x27320b){
this['_onUpdateCallback']=_0x27320b;
return this;

},'onComplete':function(_0x2c0ce2){
this['_onCompleteCallback']=_0x2c0ce2;
return this;

},'onStop':function(_0x3c8b94){
this['_onStopCallback']=_0x3c8b94;
return this;

},'onPause':function(_0x1c0f4b){
this['_onPauseCallback']=_0x1c0f4b;
return this;

},'onResume':function(_0x121524){
this['_onResumeCallback']=_0x121524;
return this;

},'update':function(_0x408e57){
var _0x248bc2,_0x15f456,_0xfff96e;
if(_0x408e57<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x15f456=(_0x408e57-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x15f456=0x1<_0x15f456?0x1:_0x15f456;
_0xfff96e=this['_easingFunction'](_0x15f456);
for(_0x248bc2 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x248bc2]){
var _0x4734ca=this['_valuesStart'][_0x248bc2]||0x0,_0x46a95c=this['_valuesEnd'][_0x248bc2];
_0x46a95c instanceof Array?this['_object'][_0x248bc2]=this['_interpolationFunction'](_0x46a95c,_0xfff96e):('string'===typeof _0x46a95c&&(_0x46a95c='+'===_0x46a95c['charAt'](0x0)||'-'===_0x46a95c['charAt'](0x0)?_0x4734ca+parseFloat(_0x46a95c):parseFloat(_0x46a95c)),'number'===typeof _0x46a95c&&(this['_object'][_0x248bc2]=_0x4734ca+(_0x46a95c-_0x4734ca)*_0xfff96e));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0xfff96e);
if(0x1===_0x15f456)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x248bc2 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x248bc2]&&(this['_valuesStartRepeat'][_0x248bc2]=_valuesStartRepeat[_0x248bc2]+parseFloat(_valuesEnd[_0x248bc2])),this['_yoyo']&&(_0x15f456=this['_valuesStartRepeat'][_0x248bc2],this['_valuesStartRepeat'][_0x248bc2]=this['_valuesEnd'][_0x248bc2],this['_valuesEnd'][_0x248bc2]=_0x15f456),this['_valuesStart'][_0x248bc2]=this['_valuesStartRepeat'][_0x248bc2];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x408e57+this['_repeatDelayTime']:_0x408e57+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x408e57=0x0;
for(_0x248bc2=this['_chainedTweens']['length'];
_0x408e57<_0x248bc2;
_0x408e57++)this['_chainedTweens'][_0x408e57]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0xca6d61=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0xcd0e50,_0x58a651){
var _0x5d04df=_0xcd0e50['length']-0x1,_0x2dc9d8=_0x5d04df*_0x58a651,_0x1fe3a2=Math['floor'](_0x2dc9d8),_0x59b3af=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x58a651?_0x59b3af(_0xcd0e50[0x0],_0xcd0e50[0x1],_0x2dc9d8):0x1<_0x58a651?_0x59b3af(_0xcd0e50[_0x5d04df],_0xcd0e50[_0x5d04df-0x1],_0x5d04df-_0x2dc9d8):_0x59b3af(_0xcd0e50[_0x1fe3a2],_0xcd0e50[_0x1fe3a2+0x1>_0x5d04df?_0x5d04df:_0x1fe3a2+0x1],_0x2dc9d8-_0x1fe3a2);

},'Bezier':function(_0x261bc8,_0x5bdcf3){
for(var _0x4f1691=0x0,_0x7324ce=_0x261bc8['length']-0x1,_0x3b18bf=Math['pow'],_0x1287c4=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3ed34f=0x0;
_0x3ed34f<=_0x7324ce;
_0x3ed34f++)_0x4f1691+=_0x3b18bf(0x1-_0x5bdcf3,_0x7324ce-_0x3ed34f)*_0x3b18bf(_0x5bdcf3,_0x3ed34f)*_0x261bc8[_0x3ed34f]*_0x1287c4(_0x7324ce,_0x3ed34f);
return _0x4f1691;

},'CatmullRom':function(_0x5bbeb8,_0x34b75e){
var _0x25f37c=_0x5bbeb8['length']-0x1,_0x343cdd=_0x25f37c*_0x34b75e,_0xd7daff=Math['floor'](_0x343cdd),_0x40297d=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x5bbeb8[0x0]===_0x5bbeb8[_0x25f37c]?(0x0>_0x34b75e&&(_0xd7daff=Math['floor'](_0x343cdd=_0x25f37c*(0x1+_0x34b75e))),_0x40297d(_0x5bbeb8[(_0xd7daff-0x1+_0x25f37c)%_0x25f37c],_0x5bbeb8[_0xd7daff],_0x5bbeb8[(_0xd7daff+0x1)%_0x25f37c],_0x5bbeb8[(_0xd7daff+0x2)%_0x25f37c],_0x343cdd-_0xd7daff)):0x0>_0x34b75e?_0x5bbeb8[0x0]-(_0x40297d(_0x5bbeb8[0x0],_0x5bbeb8[0x0],_0x5bbeb8[0x1],_0x5bbeb8[0x1],-_0x343cdd)-_0x5bbeb8[0x0]):0x1<_0x34b75e?_0x5bbeb8[_0x25f37c]-(_0x40297d(_0x5bbeb8[_0x25f37c],_0x5bbeb8[_0x25f37c],_0x5bbeb8[_0x25f37c-0x1],_0x5bbeb8[_0x25f37c-0x1],_0x343cdd-_0x25f37c)-_0x5bbeb8[_0x25f37c]):_0x40297d(_0x5bbeb8[_0xd7daff?_0xd7daff-0x1:0x0],_0x5bbeb8[_0xd7daff],_0x5bbeb8[_0x25f37c<_0xd7daff+0x1?_0x25f37c:_0xd7daff+0x1],_0x5bbeb8[_0x25f37c<_0xd7daff+0x2?_0x25f37c:_0xd7daff+0x2],_0x343cdd-_0xd7daff);

},'Utils':{
'Linear':function(_0x5df0f8,_0x552d02,_0x54425b){
return(_0x552d02-_0x5df0f8)*_0x54425b+_0x5df0f8;

},'Bernstein':function(_0x254e59,_0x18be8a){
var _0x362312=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x362312(_0x254e59)/_0x362312(_0x18be8a)/_0x362312(_0x254e59-_0x18be8a);

},'Factorial':function(_0x54b02f){
var _0x33498c=0x1;
if(_0xca6d61[_0x54b02f])return _0xca6d61[_0x54b02f];
for(var _0x436cc3=_0x54b02f;
0x1<_0x436cc3;
_0x436cc3--)_0x33498c*=_0x436cc3;
return _0xca6d61[_0x54b02f]=_0x33498c;

},'CatmullRom':function(_0x251bb9,_0x50e815,_0x452214,_0x311b79,_0x16a0e3){
_0x251bb9=0.5*(_0x452214-_0x251bb9);
_0x311b79=0.5*(_0x311b79-_0x50e815);
var _0x48ae90=_0x16a0e3*_0x16a0e3;
return(0x2*_0x50e815-0x2*_0x452214+_0x251bb9+_0x311b79)*_0x16a0e3*_0x48ae90+(-0x3*_0x50e815+0x3*_0x452214-0x2*_0x251bb9-_0x311b79)*_0x48ae90+_0x251bb9*_0x16a0e3+_0x50e815;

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

}var _0x2445b4=getQueryVariable('webview');
if(_0x2445b4)switch(_0x2445b4){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x2445b4=getQueryVariable('debug'))switch(_0x2445b4){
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
'init':function(_0x4b25fe,_0x4537f3){
this['game']=_0x4b25fe;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x4537f3);

},'loadLevel':function(_0x4764ec){
for(var _0x2b6537 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x493ae7=ig['domHandler']['getElementById']('#'+_0x2b6537);
ig['domHandler']['hide'](_0x493ae7);

}this['currentLevel']=_0x4764ec;
this['game']['loadLevel'](this['levels'][_0x4764ec]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x3a9475){
this['currentLevel']=_0x3a9475;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x3a9475]);
return!0x0;

},'append':function(_0x2fe194){
newLevels=[];
return'object'===typeof _0x2fe194?(_0x2fe194['constructor']===[]['constructor']?newLevels=_0x2fe194:newLevels[0x0]=_0x2fe194,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x4fa6f5){
var _0x217f51=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x4fa6f5&&(_0x217f51=i);
return 0x0<=_0x217f51?this['loadLevel'](_0x217f51):!0x1;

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

},'isSet':function(_0x2ce8ac){
return null!==this['get'](_0x2ce8ac);

},'initUnset':function(_0x3cdcec,_0x569b1d){
null===this['get'](_0x3cdcec)&&this['set'](_0x3cdcec,_0x569b1d);

},'get':function(_0x5b313f){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5b313f));

}catch(_0x558fbc){
return window['localStorage']['getItem'](_0x5b313f);

}
},'getInt':function(_0x1f3abd){
return~~this['get'](_0x1f3abd);

},'getFloat':function(_0x3e407b){
return parseFloat(this['get'](_0x3e407b));

},'getBool':function(_0x23bf74){
return!!this['get'](_0x23bf74);

},'key':function(_0x4e120a){
return this['isCapable']()?window['localStorage']['key'](_0x4e120a):null;

},'set':function(_0x3a57c,_0xe6de84){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3a57c,JSON['stringify'](_0xe6de84));

}catch(_0x2e3b74){
console['log'](_0x2e3b74);

}
},'setHighest':function(_0xd40c94,_0x51f95a){
_0x51f95a>this['getFloat'](_0xd40c94)&&this['set'](_0xd40c94,_0x51f95a);

},'remove':function(_0x36d660){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x36d660);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'div_layer_name':'fsc','_isEnabled':'notChecked','isEnabled':function(){
'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1);
return this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
ig['sizeHandler']['orientationDelayHandler']();
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x38603c){

}
},'requestFullscreen':function(){
var _0x4bbea0=document['documentElement'];
_0x4bbea0['requestFullscreen']?_0x4bbea0['requestFullscreen']():_0x4bbea0['webkitRequestFullscreen']?_0x4bbea0['webkitRequestFullscreen']():_0x4bbea0['mozRequestFullScreen']?_0x4bbea0['mozRequestFullScreen']():_0x4bbea0['msRequestFullscreen']?_0x4bbea0['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x2a93af){
var _0x478ff6=ig['Fullscreen']['divs'],_0x5e4b2c;
for(_0x5e4b2c in _0x478ff6)_0x478ff6=ig['domHandler']['getElementById']('#'+_0x5e4b2c),ig['domHandler']['hide'](_0x478ff6);
return this['parent'](_0x2a93af);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5c08ad=ig['Fullscreen']['divs'],_0x14803d;
for(_0x14803d in _0x5c08ad){
var _0x224f56=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x30f481=ig['domHandler']['getElementById']('#'+_0x14803d),_0x4fb358=_0x5c08ad[_0x14803d]['entity_pos_x'],_0x516749=_0x5c08ad[_0x14803d]['entity_pos_y'],_0x924103=_0x5c08ad[_0x14803d]['width'],_0x396cce=_0x5c08ad[_0x14803d]['height'],_0x2aff3d=ig['domHandler']['getElementById']('#canvas'),_0x5e2fe3=ig['domHandler']['getOffsets'](_0x2aff3d);
ig['ua']['mobile']?(_0x2aff3d=_0x5e2fe3['left'],_0x5e2fe3=_0x5e2fe3['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4fb358=Math['floor'](_0x2aff3d+_0x4fb358*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x516749=Math['floor'](_0x5e2fe3+_0x516749*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x924103=Math['floor'](_0x924103*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x396cce=Math['floor'](_0x396cce*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4fb358=Math['floor'](_0x4fb358*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x516749=Math['floor'](_0x516749*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x924103=Math['floor'](_0x924103*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x396cce=Math['floor'](_0x396cce*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x2aff3d=_0x5e2fe3['left'],_0x5e2fe3=_0x5e2fe3['top'],_0x4fb358=Math['floor'](_0x2aff3d+_0x4fb358*_0x224f56)+'px',_0x516749=Math['floor'](_0x5e2fe3+_0x516749*_0x224f56)+'px',_0x924103=Math['floor'](_0x924103*_0x224f56)+'px',_0x396cce=Math['floor'](_0x396cce*_0x224f56)+'px');
ig['domHandler']['css'](_0x30f481,{
'float':'left','position':'absolute','left':_0x4fb358,'top':_0x516749,'width':_0x924103,'height':_0x396cce,'z-index':0x3
});
_0x5c08ad[_0x14803d]['font-size']&&ig['domHandler']['css'](_0x30f481,{
'font-size':_0x5c08ad[_0x14803d]['font-size']*_0x224f56+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x5bd29c,_0xf02832,_0x37f162){
this['parent'](_0x5bd29c,_0xf02832,_0x37f162);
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
var _0x54e4fe=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x54e4fe?(ig['domHandler']['show'](_0x54e4fe),ig['domHandler']['attr'](_0x54e4fe,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x3a2da9,_0x20fbd0){
_0x3a2da9=this['pos']['x'];
_0x20fbd0=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x3a2da9&&this['prevPos']['y']===_0x20fbd0)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x3a2da9,this['prevPos']['y']=_0x20fbd0);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));
ig['game']['isGameStart']?(this['pos']['x']=this['pos']['y']=-0x3e8,this['hide']()):(this['pos']['x']=this['pos']['y']=0x10,this['show']());

},'hide':function(){
var _0x9e7ab7=ig['Fullscreen']['divs'],_0x39dad7;
for(_0x39dad7 in _0x9e7ab7)_0x9e7ab7=ig['domHandler']['getElementById']('#'+_0x39dad7),ig['domHandler']['hide'](_0x9e7ab7);

},'show':function(){
var _0x4c293b=ig['Fullscreen']['divs'],_0x3e3898;
for(_0x3e3898 in _0x4c293b)_0x4c293b=ig['domHandler']['getElementById']('#'+_0x3e3898),ig['domHandler']['show'](_0x4c293b);

},'createClickableOutboundLayer':function(){
var _0x4b4d8e=this['identifier'],_0x537639=this['invisImagePath'],_0x186ef7=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x186ef7,'id',_0x4b4d8e);
ig['domHandler']['attr'](_0x186ef7,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x1a4ff9=ig['domHandler']['create']('a'),_0x3fb24d=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3fb24d,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x3fb24d,'src',_0x537639);
_0x537639=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x615afb=ig['domHandler']['getElementById']('#canvas'),_0x615afb=ig['domHandler']['getOffsets'](_0x615afb),_0x164765=_0x615afb['left'],_0x3375c8=_0x615afb['top'];
console['log'](_0x615afb['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x615afb=Math['floor'](_0x164765+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3375c8=Math['floor'](_0x3375c8+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x164765=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x537639=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x615afb=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3375c8=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x164765=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x537639=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x615afb=ig['domHandler']['getElementById']('#canvas'),_0x615afb=ig['domHandler']['getOffsets'](_0x615afb),_0x164765=_0x615afb['left'],_0x3375c8=_0x615afb['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x615afb=Math['floor'](_0x164765+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3375c8=Math['floor'](_0x3375c8+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x164765=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x537639=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x615afb=Math['floor'](_0x164765+this['pos']['x']*_0x537639)+'px',_0x3375c8=Math['floor'](_0x3375c8+this['pos']['y']*_0x537639)+'px',_0x164765=Math['floor'](this['size']['x']*_0x537639)+'px',_0x537639=Math['floor'](this['size']['y']*_0x537639)+'px');
ig['domHandler']['css'](_0x186ef7,{
'float':'left','position':'absolute','left':_0x615afb,'top':_0x3375c8,'width':_0x164765,'height':_0x537639,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x186ef7,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x1a4ff9,_0x3fb24d);
ig['domHandler']['appendChild'](_0x186ef7,_0x1a4ff9);
ig['domHandler']['appendToBody'](_0x186ef7);
ig['Fullscreen']['divs'][_0x4b4d8e]={

};
ig['Fullscreen']['divs'][_0x4b4d8e]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x4b4d8e]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x4b4d8e]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x4b4d8e]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x224140,_0x329141,_0x371607,_0x4019d0){
this['r']=_0x224140||0x0;
this['g']=_0x329141||0x0;
this['b']=_0x371607||0x0;
this['a']=_0x4019d0||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x42782e=this['r']['toString'](0x10),_0x2c54c8=this['g']['toString'](0x10),_0x5f30bf=this['b']['toString'](0x10);
0x2>_0x42782e['length'];
)_0x42782e='0'+_0x42782e;
for(;
0x2>_0x2c54c8['length'];
)_0x2c54c8='0'+_0x2c54c8;
for(;
0x2>_0x5f30bf['length'];
)_0x5f30bf='0'+_0x5f30bf;
return'#'+_0x42782e+_0x2c54c8+_0x5f30bf;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x349d5b,_0x5db782,_0x327a24){
this['parent'](_0x349d5b,_0x5db782,_0x327a24);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x349d5b=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x5db782=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x349d5b['chain'](_0x5db782);
_0x349d5b['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x1b239e){
for(k in dynamicClickableEntityDivs)if(k==_0x1b239e)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x534e25,_0x29d35f,_0x3f4272){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x534e25)?(ig['game']['showOverlay']([_0x534e25]),$('#'+_0x534e25)['find']('[href]')['attr']('href',_0x29d35f)):this['createClickableOutboundLayer'](_0x534e25,_0x29d35f,'media/graphics/misc/invisible.png',_0x3f4272));

},'createClickableOutboundLayer':function(_0x19b7b9,_0x12f1fd,_0x1b1b09,_0x3aa5f){
var _0x93d136=ig['$new']('div');
_0x93d136['id']=_0x19b7b9;
document['body']['appendChild'](_0x93d136);
_0x93d136=$('#'+_0x93d136['id']);
_0x93d136['css']('float','left');
_0x93d136['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x132a3c=window['innerHeight']/mobileHeight,_0x529b6c=window['innerWidth']/mobileWidth;
_0x93d136['css']('left',this['pos']['x']*_0x529b6c);
_0x93d136['css']('top',this['pos']['y']*_0x132a3c);
_0x93d136['css']('width',this['size']['x']*_0x529b6c);
_0x93d136['css']('height',this['size']['y']*_0x132a3c);

}else _0x132a3c=w/0x2-destW/0x2,_0x529b6c=h/0x2-destH/0x2,console['log'](_0x132a3c,_0x529b6c),_0x93d136['css']('left',_0x132a3c+this['pos']['x']*multiplier),_0x93d136['css']('top',_0x529b6c+this['pos']['y']*multiplier),_0x93d136['css']('width',this['size']['x']*multiplier),_0x93d136['css']('height',this['size']['y']*multiplier);
_0x3aa5f?_0x93d136['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x12f1fd+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b1b09+'\x27></a>'):_0x93d136['html']('<a\x20href=\x27'+_0x12f1fd+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1b1b09+'\x27></a>');
dynamicClickableEntityDivs[_0x19b7b9]={

};
dynamicClickableEntityDivs[_0x19b7b9]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x19b7b9]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x19b7b9]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x19b7b9]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x2c7b68,_0x29c3b1,_0x4e0f40){
this['parent'](_0x2c7b68,_0x29c3b1,_0x4e0f40);
!ig['global']['wm']&&!isNaN(_0x4e0f40['zIndex'])&&(this['zIndex']=_0x4e0f40['zIndex']);
_0x2c7b68=Math['floor'](0x100*Math['random']());
_0x29c3b1=Math['floor'](0x100*Math['random']());
_0x4e0f40=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x2c7b68+','+_0x4e0f40+','+_0x29c3b1+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x13cd33){
this['pos']=new Vector2(_0x13cd33['pos']['x'],_0x13cd33['pos']['y']);
this['size']=new Vector2(_0x13cd33['size']['x'],_0x13cd33['size']['y']);
var _0x62e02c='more-games',_0x359f47='www.google.com',_0x464ee7=!0x1;
_0x13cd33['div_layer_name']&&(_0x62e02c=_0x13cd33['div_layer_name']);
_0x13cd33['link']&&(_0x359f47=_0x13cd33['link']);
_0x13cd33['newWindow']&&(_0x464ee7=_0x13cd33['newWindow']);
this['createClickableLayer'](_0x62e02c,_0x359f47,_0x464ee7);

},'createClickableLayer':function(_0x4e91b9,_0x119d60,_0x4063a0){
this['identifier']=_0x4e91b9;
var _0x2152c6=ig['domHandler']['getElementById']('#'+_0x4e91b9);
_0x2152c6?(ig['domHandler']['show'](_0x2152c6),ig['domHandler']['attr'](_0x2152c6,'href',_0x119d60)):this['createClickableOutboundLayer'](_0x4e91b9,_0x119d60,this['invisImagePath'],_0x4063a0);

},'update':function(_0x16076b,_0x16e4e1){
this['pos']['x']===_0x16076b&&this['pos']['y']===_0x16e4e1||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x4904e7,_0x547524,_0x35881b,_0x2a20a9){
var _0x6a8461=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x6a8461,'id',_0x4904e7);
var _0x46ba8f=ig['domHandler']['create']('a');
_0x2a20a9?(ig['domHandler']['attr'](_0x46ba8f,'href',_0x547524),ig['domHandler']['attr'](_0x46ba8f,'target','_blank')):ig['domHandler']['attr'](_0x46ba8f,'href',_0x547524);
_0x547524=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x547524,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x547524,'src',_0x35881b);
_0x35881b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x2a20a9=ig['domHandler']['getElementById']('#canvas');
_0x2a20a9=ig['domHandler']['getOffsets'](_0x2a20a9);
var _0x358abe=_0x2a20a9['left'],_0x4eb67d=_0x2a20a9['top'];
console['log'](_0x2a20a9['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2a20a9=Math['floor'](_0x358abe+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4eb67d=Math['floor'](_0x4eb67d+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x358abe=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x35881b=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2a20a9=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4eb67d=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x358abe=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x35881b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x2a20a9=ig['domHandler']['getElementById']('#canvas'),_0x2a20a9=ig['domHandler']['getOffsets'](_0x2a20a9),_0x358abe=_0x2a20a9['left'],_0x4eb67d=_0x2a20a9['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x2a20a9=Math['floor'](_0x358abe+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4eb67d=Math['floor'](_0x4eb67d+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x358abe=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x35881b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x2a20a9=Math['floor'](_0x358abe+this['pos']['x']*_0x35881b)+'px',_0x4eb67d=Math['floor'](_0x4eb67d+this['pos']['y']*_0x35881b)+'px',_0x358abe=Math['floor'](this['size']['x']*_0x35881b)+'px',_0x35881b=Math['floor'](this['size']['y']*_0x35881b)+'px');
ig['domHandler']['css'](_0x6a8461,{
'float':'left','position':'absolute','left':_0x2a20a9,'top':_0x4eb67d,'width':_0x358abe,'height':_0x35881b,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x6a8461,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x46ba8f,_0x547524);
ig['domHandler']['appendChild'](_0x6a8461,_0x46ba8f);
ig['domHandler']['appendToBody'](_0x6a8461);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4904e7]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4904e7]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4904e7]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4904e7]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x4904e7]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x3f8f6c,_0x11f4c9,_0x395712){
this['parent'](_0x3f8f6c,_0x11f4c9,_0x395712);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x395712&&_0x395712['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x395712['div_layer_name']?_0x395712['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x15e888=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x15e888);

},'hide':function(){
var _0x2dc7d4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x2dc7d4);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x2e3390,_0x51d35d,_0x599f95){
this['parent'](_0x2e3390,_0x51d35d,_0x599f95);
if(_0x599f95)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x2e3390=_0x599f95['div_layer_name'],console['log']('settings.centralize:',_0x599f95['centralize']),_0x599f95['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x2e3390='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x2e3390,'centralize':centralize
});

}catch(_0x49b536){
console['log'](_0x49b536);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0x59,0x59),'size':{
'x':0x59,'y':0x59
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x15f810,_0x5545e2,_0x35c60d){
this['parent'](_0x15f810,_0x5545e2,_0x35c60d);
ig['global']['wm']||(this['div_layer_name']=_0x35c60d['div_layer_name']?_0x35c60d['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
ig['game']['isGameStart']&&(this['pos']['x']=-0x3e8,this['hide']());

},'show':function(){
var _0x1b1bd0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1b1bd0);

},'hide':function(){
var _0x335e93=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x335e93);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x4e9c7a,_0x247e17,_0x107466){
this['parent'](_0x4e9c7a,_0x247e17,_0x107466);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x3affd6){
console['log'](_0x3affd6);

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
var _0x4e4552=ig['system']['context'];
_0x4e4552['save']();
var _0x13d7c0=ig['system']['width']/0x2,_0x319b1e=ig['system']['height']/0x2;
_0x4e4552['translate'](_0x13d7c0,_0x319b1e);
_0x4e4552['rotate'](this['move']*Math['PI']/0xb4);
_0x4e4552['beginPath']();
_0x4e4552['moveTo'](0x0,0x0);
for(var _0x41d333=0x0,_0x230663=0x1;
0x30>=_0x230663;
_0x230663+=0x1)_0x4e4552['lineTo'](0x0+0x320*Math['cos'](0x2*_0x230663*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x230663*Math['PI']/0x30)),_0x41d333++,0x2==_0x41d333&&(_0x41d333=0x0,_0x4e4552['lineTo'](0x0,0x0));
_0x4e4552['translate'](-_0x13d7c0,-_0x319b1e);
_0x13d7c0=_0x4e4552['createRadialGradient'](_0x13d7c0,_0x319b1e,0x64,_0x13d7c0,_0x319b1e,0xfa);
_0x13d7c0['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x13d7c0['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x4e4552['fillStyle']=_0x13d7c0;
_0x4e4552['fill']();
_0x4e4552['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x2b1893,_0x5de8ee,_0x1e253a){
this['parent'](_0x2b1893,_0x5de8ee,_0x1e253a);

},'ready':function(){
ig['wm']||(_SETTINGS['DeveloperBranding']['Splash']['Enabled']?this['initTimer']=new ig['Timer'](0.1):(ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']()));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1087c8){

}
},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x3bdfb7){
console['log'](_0x3bdfb7);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawKittyOpening':function(){
var _0x35f1ba=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x35f1ba['addColorStop'](0x0,'#ffed94');
_0x35f1ba['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x35f1ba;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'center':{
'x':0x0,'y':0x0
},'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x52953d){
this['objectArray']['push'](_0x52953d);

},'getCenter':function(){
this['center']['x']=Math['floor'](this['pos']['x']+0.5*this['size']['x']);
this['center']['y']=Math['floor'](this['pos']['y']+0.5*this['size']['y']);
return this['center'];

},'clickObject':function(_0x57cfaf){
this['isFirstPressed']&&'function'==typeof _0x57cfaf['clicked']&&(_0x57cfaf['clicked'](),this['addToClickedObjectList'](_0x57cfaf));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x57cfaf['clicking']&&_0x57cfaf['clicking']();
this['isReleased']&&'function'==typeof _0x57cfaf['released']&&(_0x57cfaf['released'](),this['removeFromClickedObjectList'](_0x57cfaf));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x2a02e3=null,_0x5156d9=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x5156d9&&(_0x5156d9=this['objectArray'][a]['zIndex'],_0x2a02e3=this['objectArray'][a]);
if(null!=_0x2a02e3)null!=this['hoveringItem']?this['hoveringItem']!=_0x2a02e3&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x2a02e3['over']&&_0x2a02e3['over']()):'function'==typeof _0x2a02e3['over']&&_0x2a02e3['over'](),this['hoveringItem']=_0x2a02e3,this['clickObject'](_0x2a02e3),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x2a02e3=0x0;
_0x2a02e3<this['clickedObjectList']['length'];
_0x2a02e3++)_0x5156d9=this['clickedObjectList'][_0x2a02e3],'function'==typeof _0x5156d9['releasedOutside']&&_0x5156d9['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x56f910){
this['clickedObjectList']['push'](_0x56f910);

},'removeFromClickedObjectList':function(_0x349099){
for(var _0x36ffc1=[],_0x40e42b=0x0;
_0x40e42b<this['clickedObjectList']['length'];
_0x40e42b++){
var _0x572b8a=this['clickedObjectList'][_0x40e42b];
_0x572b8a!=_0x349099&&_0x36ffc1['push'](_0x572b8a);

}this['clickedObjectList']=_0x36ffc1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x196299,_0x1aabe9,_0x3bd39c){
this['parent'](_0x196299,_0x1aabe9,_0x3bd39c);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x168159,_0xdf40ae,_0x2fe18d){
this['parent'](_0x168159,_0xdf40ae,_0x2fe18d);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x19b5f2){
for(k in dynamicClickableEntityDivs)if(k==_0x19b5f2)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5f0e4c,_0x4ee14f,_0x52a299){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5f0e4c)?(ig['game']['showOverlay']([_0x5f0e4c]),$('#'+_0x5f0e4c)['find']('[href]')['attr']('href',_0x4ee14f)):this['createClickableOutboundLayer'](_0x5f0e4c,_0x4ee14f,'media/graphics/misc/invisible.png',_0x52a299));

},'createClickableOutboundLayer':function(_0x3e64ff,_0x5e5891,_0x1f0649,_0x431337){
var _0x4d736e=ig['$new']('div');
_0x4d736e['id']=_0x3e64ff;
document['body']['appendChild'](_0x4d736e);
$('#'+_0x4d736e['id'])['css']('float','left');
$('#'+_0x4d736e['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x4d736e['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x4d736e['id'])['css']('position','absolute');
var _0x58a945=w/0x2-destW/0x2,_0x532a6f=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x4d736e['id'])['css']('left',this['pos']['x']),$('#'+_0x4d736e['id'])['css']('top',this['pos']['y'])):($('#'+_0x4d736e['id'])['css']('left',_0x58a945+this['pos']['x']*multiplier),$('#'+_0x4d736e['id'])['css']('top',_0x532a6f+this['pos']['y']*multiplier));
_0x431337?$('#'+_0x4d736e['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5e5891+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1f0649+'\x27></a>'):$('#'+_0x4d736e['id'])['html']('<a\x20href=\x27'+_0x5e5891+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1f0649+'\x27></a>');
dynamicClickableEntityDivs[_0x3e64ff]={

};
dynamicClickableEntityDivs[_0x3e64ff]['width']=$('#'+_0x4d736e['id'])['width']();
dynamicClickableEntityDivs[_0x3e64ff]['height']=$('#'+_0x4d736e['id'])['height']();
dynamicClickableEntityDivs[_0x3e64ff]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x3e64ff]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x5f2a3b=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x5f2a3b['length'];
i++)_0x5f2a3b[i]!=this&&(_0x5f2a3b[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3057a3=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3057a3['length'];
i++)_0x3057a3[i]!=this&&(_0x3057a3[i]['isSelected']=!0x1);

},'update':function(){
this['parent']();
this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.btn')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityBtn=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':[],'logoImg':null,'zIndex':0x14,'size':{
'x':0x6a,'y':0x6f
},'isClicking':!0x1,'isEnabled':!0x0,'init':function(_0x1c6b3b,_0x43b591,_0x42b736){
this['logoImg']=this['logo'][0x0];
this['parent'](_0x1c6b3b,_0x43b591,_0x42b736);

},'draw':function(){
this['isClicking']&&!this['checkMousePos']()&&(this['logoImg']=this['logo'][0x0],this['isClicking']=!0x1);
this['logoImg']['draw'](this['pos']['x'],this['pos']['y']);

},'checkMousePos':function(){
var _0x18a11b=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
_0x18a11b['refreshPos']();
return _0x18a11b['pos']['x']>=this['pos']['x']&&_0x18a11b['pos']['x']<=this['pos']['x']+this['size']['x']&&_0x18a11b['pos']['y']>=this['pos']['y']&&_0x18a11b['pos']['y']<=this['pos']['y']+this['size']['y'];

},'clicked':function(){
this['isClicking']||(this['logoImg']=this['logo'][0x1],this['isClicking']=!0x0);

},'clicking':function(){
!this['isClicking']&&this['isEnabled']&&(this['logoImg']=this['logo'][0x1],this['isClicking']=!0x0);

},'released':function(){
this['logoImg']=this['logo'][0x0];
this['isClicking']=!0x1;
this['isEnabled']&&this['interact']();

},'interact':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background.bg')['requires']('impact.entity','impact.game')['defines'](function(){
EntityBackGround=ig['Entity']['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'b','zIndex':-0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/backgrounds/desktop/background.png',0x21c,0x3c0),'init':function(_0x397f25,_0x1b7aa5,_0x33e459){
this['parent'](_0x397f25,_0x1b7aa5,_0x33e459);
this['initbackground'](ig['game']['mainmenu']['rStage']);
ig['game']['background']=this;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'activeBackground':function(){
console['log']('Prepare\x20move\x20BG');

},'moveUp':function(){
0x190>this['pos']['y']&&this['tween']({
'pos':{
'x':this['pos']['x']+0x0,'y':this['pos']['y']+0x64
}
},0.2,{
'onComplete':function(){

}['bind'](this)
})['start']();

},'initbackground':function(_0x41bd9d){
this['addAnim']('background1',0x1,[_0x41bd9d]);
this['addAnim']('background2',0x1,[_0x41bd9d]);
this['addAnim']('background3',0x1,[_0x41bd9d]);
this['addAnim']('background4',0x1,[_0x41bd9d]);
this['addAnim']('background5',0x1,[_0x41bd9d]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.characters')['requires']('impact.entity','impact.game')['defines'](function(){
EntityKawaii=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'size':{
'x':0x4b,'y':0x4b
},'offset':{
'x':12.5,'y':12.5
},'zIndex':0x3e8,'flip':!0x1,'isjump':!0x1,'force':0x1f4,'forceup':0x1f4,'forcedown':0x12c,'isforcetram':!0x1,'forceuptram':0xfa,'forcedowntram':0x96,'lifeTime':0x5dc,'maxLifeTime':0x5dc,'maxchar':0x14,'setTimer':!0x1,'turnDir':['left','right'],'jumpLeft':!0x1,'jumpRight':!0x1,'isfirstjump':!0x1,'isPressJump':!0x1,'isDeath':!0x1,'isGround':!0x0,'isReachedTop':!0x1,'isActivate':!0x1,'isItemActive':!0x1,'itemTag':null,'isTriggerTrampoline':!0x1,'isCheckTram':!0x1,'cmdPlayerJump':!0x1,'cmdPlayerFall':!0x1,'cmdPlayerFallDown':!0x1,'cmdPlayerSpikeFall':!0x1,'localID':0x1,'oldID':0x1,'step':0x1,'soundKey':'collect','fallVel':{
'x':0xc8,'y':0x14d
},'spikeFallVel':{
'x':0xc8,'y':0x1f4
},'maxVel':{
'x':0x3e8,'y':0x3e8
},'ohoh':'ohoh','die':'die','ifRunOHOH':!0x1,'animSheet':new ig['AnimationSheet']('media/graphics/game/ingame/kawaii-all.png',0x64,0x64),'onAbnormalPlat':!0x1,'abnormalPlat':null,'init':function(_0x1c77d7,_0x1fea0c,_0x34fa50){
this['parent'](_0x1c77d7+this['offset']['x'],_0x1fea0c+this['offset']['y'],_0x34fa50);
this['initcharacter']();
this['updatecharacter']();
this['localID']=ig['game']['charid'];
ig['game']['characters']=this;

},'update':function(){
this['parent']();
this['lifeTime']>=this['maxLifeTime']?this['lifeTime']=this['maxLifeTime']:0x0>=this['lifeTime']&&(this['lifeTime']=0x0,ig['game']['gamecon']['canControl']=!0x1);
this['isPressJump']&&this['pos']['y']<0.62*(ig['system']['height']+this['offset']['y']+0x14)&&(this['isjump']&&!this['isfirstjump']&&!this['isReachedTop'])&&(this['vel']['y']=this['forcedown'],this['vel']['y']=this['isforcetram']?this['forcedowntram']:this['forcedown'],this['cmdPlayerJump']=!0x1,this['isReachedTop']=!0x0,ig['game']['isGameStart']=!0x0,ig['game']['mainmenu']['startPlatform']['kill']());
this['isPressJump']&&(this['onAbnormalPlat']&&(this['onAbnormalPlat']=!0x1,this['abnormalPlat']=null),this['pos']['y']<0.58*(ig['system']['height']+this['offset']['y']+0x14)&&this['isjump']&&this['isfirstjump']&&(this['vel']['y']=this['isforcetram']?this['forcedowntram']:this['forcedown'],this['isReachedTop']=!0x0));
this['cmdPlayerJump']&&(this['vel']['y']=-this['forceup']);
this['cmdPlayerFall']&&(this['vel']['y']=0x1f4);
this['cmdPlayerFallDown']&&('left'==this['turnDir']?(0x0>=-this['fallVel']['x']&&(this['fallVel']['x']-=0x3),this['vel']['x']=-this['fallVel']['x']):(0x0<=this['fallVel']['x']&&(this['fallVel']['x']-=0x3),this['vel']['x']=this['fallVel']['x']),this['vel']['y']=this['fallVel']['y']);
this['cmdPlayerSpikeFall']&&('left'==this['turnDir']?(0x0>=-this['spikeFallVel']['x']&&(this['spikeFallVel']['x']-=0x1),this['spikeFallVel']['y']-=0x10,this['vel']['x']=-this['spikeFallVel']['x']):(0x0<=this['spikeFallVel']['x']&&(this['spikeFallVel']['x']-=0x1),this['spikeFallVel']['y']-=0x10,this['vel']['x']=this['spikeFallVel']['x']),this['vel']['y']=-this['spikeFallVel']['y']);
this['pos']['y']>ig['system']['height']&&ig['game']['director']['loadLevel'](0x4);
this['isDeath']&&(this['currentAnim']['angle']='left'==this['turnDir']?this['currentAnim']['angle']-0.1:this['currentAnim']['angle']+0.1);

},'checkTrampolineFinish':function(){
this['isCheckTram']=!0x0;
this['isforcetram']=!0x1;

},'moveFirst':function(){
this['isjump']=this['cmdPlayerJump']=!0x0;

},'moveLeft':function(){
this['vel']['y']=this['isforcetram']?-this['forceuptram']:-this['forceup'];
this['turnDir']='left';
this['isjump']=!0x0;
this['isGround']=this['isActivate']=!0x1;
this['flip']=!0x0;
this['setTimer']=!0x1;
this['currentAnim']['flip']['x']=this['flip'];

},'moveRight':function(){
this['vel']['y']=this['isforcetram']?-this['forceuptram']:-this['forceup'];
this['turnDir']='right';
this['isjump']=!0x0;
this['setTimer']=this['flip']=this['isGround']=this['isActivate']=!0x1;
this['currentAnim']['flip']['x']=this['flip'];

},'moveDown':function(){
this['runSoundOHOH']();
this['cmdPlayerFall']=!0x0;

},'fallDown':function(){
this['runSoundOHOH']();
this['cmdPlayerFallDown']=!0x0;

},'spikeFall':function(){
this['runSoundOHOH']();
ig['soundHandler']['sfxPlayer']['play'](this['die']);
this['cmdPlayerSpikeFall']=!0x0;

},'runSoundOHOH':function(){
this['isRunOHOH']||(ig['soundHandler']['bgmPlayer']['stop'](),ig['soundHandler']['sfxPlayer']['play'](this['ohoh']),this['isRunOHOH']=!0x0);

},'draw':function(){
this['parent']();

},'check':function(_0x5c1246){
this['isDeath']||0x0>=this['lifeTime']||('normal'==_0x5c1246['nameTag']&&!this['isActivate']?this['isjump']&&this['isReachedTop']&&0x2b7==_0x5c1246['pos']['y']&&this['pos']['y']+this['size']['y']>=_0x5c1246['pos']['y']&&(_0x5c1246['Activate'](),this['isReachedTop']=this['isjump']=!0x1,this['isActivate']=this['isGround']=!0x0,this['isfirstjump']||(this['isfirstjump']=!0x0),this['vel']['y']=0x0,this['isPressJump']=!0x1,ig['game']['score']=0x0<ig['game']['mainmenu']['scoreTimer']['delta']()?ig['game']['score']+0x1:ig['game']['score']+0x2):'falling'==_0x5c1246['nameTag']&&!this['isActivate']?this['isjump']&&this['isReachedTop']&&0x2b7==_0x5c1246['pos']['y']&&this['pos']['y']+this['size']['y']>=_0x5c1246['pos']['y']&&(this['isReachedTop']=this['isjump']=!0x1,this['isDeath']=this['isGround']=!0x0,this['vel']['y']=0x0,this['isPressJump']=!0x1,_0x5c1246['Activate'](),this['isActivate']=!0x0,this['moveDown'](),ig['game']['setplatform']['killItem'](_0x5c1246)):'spike'==_0x5c1246['nameTag']&&!this['isActivate']?this['isjump']&&this['isReachedTop']&&0x2a7==_0x5c1246['pos']['y']&&this['pos']['y']+this['size']['y']>=_0x5c1246['pos']['y']&&(this['isReachedTop']=this['isjump']=!0x1,this['isDeath']=this['isGround']=!0x0,this['vel']['y']=0x0,this['isPressJump']=!0x1,_0x5c1246['Activate'](),this['isActivate']=!0x0,this['spikeFall']()):'invisible'==_0x5c1246['nameTag']&&!this['isActivate']?this['isjump']&&this['isReachedTop']&&0x2b7==_0x5c1246['pos']['y']&&this['pos']['y']+this['size']['y']>=_0x5c1246['pos']['y']&&(this['isReachedTop']=this['isjump']=!0x1,this['isGround']=!0x0,this['vel']['y']=0x0,this['isPressJump']=!0x1,_0x5c1246['Activate'](),this['isActivate']=!0x0,_0x5c1246['isInvisible']?(this['isDeath']=!0x0,this['moveDown']()):ig['game']['score']+=0x1):'invisible'==_0x5c1246['nameTag']&&_0x5c1246['isInvisible']?(this['isDeath']=!0x0,this['moveDown']()):'abnormal'==_0x5c1246['nameTag']&&!this['isActivate']?this['isjump']&&this['isReachedTop']&&0x2b7==_0x5c1246['pos']['y']&&this['pos']['y']+this['size']['y']>=_0x5c1246['pos']['y']&&(this['isReachedTop']=this['isjump']=!0x1,this['isGround']=!0x0,this['vel']['y']=0x0,this['isPressJump']=!0x1,this['onAbnormalPlat']=this['isActivate']=!0x0,this['abnormalPlat']=_0x5c1246,_0x5c1246['Activate'](this)):'blank'==_0x5c1246['nameTag']&&!this['isActivate']?this['isjump']&&this['isReachedTop']&&0x2b7==_0x5c1246['pos']['y']&&this['pos']['y']+this['size']['y']>=_0x5c1246['pos']['y']&&(this['isReachedTop']=this['isjump']=!0x1,this['isGround']=!0x0,this['vel']['y']=0x0,this['isPressJump']=!0x1,_0x5c1246['Activate'](),this['isActivate']=!0x0,this['fallDown'](),this['isDeath']=!0x0):'itemtime'==_0x5c1246['nameTag']&&this['isGround']&&!this['isItemActive']?(this['lifeTime']=0x0<ig['game']['mainmenu']['timeTimer']['delta']()?this['lifeTime']+0x64:this['lifeTime']+0xc8,_0x5c1246['Activate'](),this['itemTag']=_STRINGS['Game']['Items']['ExtraTime'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['setplatform']['killItem'](_0x5c1246)):'trampoline'==_0x5c1246['nameTag']&&this['isGround']&&!this['isItemActive']?!this['isjump']&&!this['isPressJump']&&(this['isforcetram']=this['isPressJump']=!0x0,'left'==this['turnDir']?this['moveLeft']():this['moveRight'](),ig['game']['setplatform']['initContinuePlatformByTrampoline'](),ig['game']['setplatform']['moveAllTrampoline'](),ig['game']['setplatform']['moveAllItemTrampoline'](),ig['game']['background']['moveUp'](),this['isTriggerTrampoline']=!0x0,this['itemTag']=_STRINGS['Game']['Items']['Trampoline'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),_0x5c1246['Activate'](),ig['game']['setplatform']['killItem'](_0x5c1246)):'itemmulscore'==_0x5c1246['nameTag']&&this['isGround']&&!this['isItemActive']?(_0x5c1246['Activate'](),ig['game']['mainmenu']['scoreTimer']['set'](0x5),this['itemTag']=_STRINGS['Game']['Items']['ScoreMultiple'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['setplatform']['killItem'](_0x5c1246)):'itemmultime'==_0x5c1246['nameTag']&&this['isGround']&&!this['isItemActive']?(_0x5c1246['Activate'](),ig['game']['mainmenu']['timeTimer']['set'](0x5),this['itemTag']=_STRINGS['Game']['Items']['TimeMultiple'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['setplatform']['killItem'](_0x5c1246)):'itemsafezone'==_0x5c1246['nameTag']&&this['isGround']&&!this['isItemActive']&&(_0x5c1246['Activate'](),this['itemTag']=_STRINGS['Game']['Items']['SafeZone'],this['isItemActive']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['setplatform']['killItem'](_0x5c1246),ig['game']['setplatform']['convertPlatfromToSafeZone'](),ig['game']['setplatform']['clearItem']()));

},'initcharacter':function(){
this['addAnim']('kawaii',0x1,[0x0]);
this['addAnim']('kawaiibear',0x1,[0x1]);
this['addAnim']('kawaiibuff',0x1,[0x2]);
this['addAnim']('kawaiicat',0x1,[0x3]);
this['addAnim']('kawaiiwbear',0x1,[0x4]);
this['addAnim']('kawaiiwalp',0x1,[0x5]);
this['addAnim']('kawaiiuni',0x1,[0x6]);
this['addAnim']('kawaiitig',0x1,[0x7]);
this['addAnim']('kawaiishark',0x1,[0x8]);
this['addAnim']('kawaiircat',0x1,[0x9]);
this['addAnim']('kawaiipanda',0x1,[0xa]);
this['addAnim']('kawaiimons',0x1,[0xb]);
this['addAnim']('kawaiilion',0x1,[0xc]);
this['addAnim']('kawaiigodzi',0x1,[0xd]);
this['addAnim']('kawaiigoat',0x1,[0xe]);
this['addAnim']('kawaiighost',0x1,[0xf]);
this['addAnim']('kawaiiegg',0x1,[0x10]);
this['addAnim']('kawaiidolp',0x1,[0x11]);
this['addAnim']('kawaiidino',0x1,[0x12]);
this['addAnim']('kawaiicow',0x1,[0x13]);

},'updatecharacter':function(){
this['localID']=ig['game']['charid'];
switch(this['localID']){
case 0x1:this['currentAnim']=this['anims']['kawaii'];
break;
case 0x2:this['currentAnim']=this['anims']['kawaiibear'];
break;
case 0x3:this['currentAnim']=this['anims']['kawaiibuff'];
break;
case 0x4:this['currentAnim']=this['anims']['kawaiicat'];
break;
case 0x5:this['currentAnim']=this['anims']['kawaiiwbear'];
break;
case 0x6:this['currentAnim']=this['anims']['kawaiiwalp'];
break;
case 0x7:this['currentAnim']=this['anims']['kawaiiuni'];
break;
case 0x8:this['currentAnim']=this['anims']['kawaiitig'];
break;
case 0x9:this['currentAnim']=this['anims']['kawaiishark'];
break;
case 0xa:this['currentAnim']=this['anims']['kawaiircat'];
break;
case 0xb:this['currentAnim']=this['anims']['kawaiipanda'];
break;
case 0xc:this['currentAnim']=this['anims']['kawaiimons'];
break;
case 0xd:this['currentAnim']=this['anims']['kawaiilion'];
break;
case 0xe:this['currentAnim']=this['anims']['kawaiigodzi'];
break;
case 0xf:this['currentAnim']=this['anims']['kawaiigoat'];
break;
case 0x10:this['currentAnim']=this['anims']['kawaiighost'];
break;
case 0x11:this['currentAnim']=this['anims']['kawaiiegg'];
break;
case 0x12:this['currentAnim']=this['anims']['kawaiidolp'];
break;
case 0x13:this['currentAnim']=this['anims']['kawaiidino'];
break;
case 0x14:this['currentAnim']=this['anims']['kawaiicow'];

}this['localID']>=this['maxchar']&&(this['localID']=this['maxchar']);
0x1>=this['localID']&&(this['localID']=0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.platform')['requires']('impact.entity','impact.game')['defines'](function(){
EntityPlatform=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'size':{
'x':0x98,'y':0x25
},'nameTag':'','zIndex':0x0,'images':{
'normal1':new ig['Image']('media/graphics/game/ingame/platform/nplatform1.png'),'normal2':new ig['Image']('media/graphics/game/ingame/platform/nplatform2.png'),'normal3':new ig['Image']('media/graphics/game/ingame/platform/nplatform3.png'),'normal4':new ig['Image']('media/graphics/game/ingame/platform/nplatform4.png'),'normal5':new ig['Image']('media/graphics/game/ingame/platform/nplatform5.png'),'invplatform':new ig['Image']('media/graphics/game/ingame/platform/invplatform.png'),'falling1':new ig['Image']('media/graphics/game/ingame/platform/fplatform1.png'),'falling2':new ig['Image']('media/graphics/game/ingame/platform/fplatform2.png'),'falling3':new ig['Image']('media/graphics/game/ingame/platform/fplatform3.png'),'falling4':new ig['Image']('media/graphics/game/ingame/platform/fplatform4.png'),'falling5':new ig['Image']('media/graphics/game/ingame/platform/fplatform5.png'),'spike1':new ig['Image']('media/graphics/game/ingame/platform/splatform1.png'),'spike2':new ig['Image']('media/graphics/game/ingame/platform/splatform2.png'),'spike3':new ig['Image']('media/graphics/game/ingame/platform/splatform3.png'),'spike4':new ig['Image']('media/graphics/game/ingame/platform/splatform4.png'),'spike5':new ig['Image']('media/graphics/game/ingame/platform/splatform5.png'),'abnormal1':new ig['Image']('media/graphics/game/ingame/platform/abnplatform1.png'),'abnormal2':new ig['Image']('media/graphics/game/ingame/platform/abnplatform2.png'),'abnormal3':new ig['Image']('media/graphics/game/ingame/platform/abnplatform3.png'),'abnormal4':new ig['Image']('media/graphics/game/ingame/platform/abnplatform4.png'),'abnormal5':new ig['Image']('media/graphics/game/ingame/platform/abnplatform5.png'),'trampoline1':new ig['Image']('media/graphics/game/ingame/platform/trampolineplatform1.png')
},'image':null,'moveFinished':!0x0,'init':function(_0x4d50fe,_0xfc04cc,_0x27bc3f){
ig['game']['platform']=this;
this['parent'](_0x4d50fe,_0xfc04cc,_0x27bc3f);
this['initplatform']();

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['normal5']);

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'safePlatfrom':function(){

},'firstMoveLeft':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']-0x55
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();

}['bind'](this)
})['start']());

},'firstMoveRight':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']+0x55
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();

}['bind'](this)
})['start']());

},'moveLeft':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']-0x55,'y':this['pos']['y']+0x82
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();

}['bind'](this)
})['start']());

},'moveRight':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']+0x55,'y':this['pos']['y']+0x82
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();

}['bind'](this)
})['start']());

},'moveTrampoline':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':'left'==ig['game']['characters']['turnDir']?{
'x':this['pos']['x']+0x55,'y':this['pos']['y']+0x38e
}:{
'x':this['pos']['x']-0x55,'y':this['pos']['y']+0x38e
}
},0.6,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkMoveFinish']();
ig['game']['characters']['checkTrampolineFinish']();

}['bind'](this)
})['start']());

},'firstMove':function(){
this['moveFinished']&&this['tween']({
'pos':{
'x':this['pos']['x']+0x0,'y':this['pos']['y']+0x64
}
},0.5,{

})['start']();

},'changeToNormal':function(){
'blank'!=this['nameTag']&&('spike'==this['nameTag']&&(this['pos']['y']+=0x10,console['log']('spike\x20pos',this['pos']['y'])),0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['normal5']),this['nameTag']='normal');

},'changeToTrampoline':function(){
'blank'!=this['nameTag']&&('spike'==this['nameTag']&&(this['pos']['y']+=0x10),this['image']=this['images']['trampoline1'],this['pos']['y']-=0x1d,this['nameTag']='trampolineplatform');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.normal-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityNormalPlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'normal','zIndex':0x0,'image':null,'init':function(_0x4bd215,_0x22d0a1,_0x57f27c){
this['parent'](_0x4bd215,_0x22d0a1,_0x57f27c);
this['initplatform']();

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['normal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['normal5']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.falling-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityFallingPlatform=EntityPlatform['extend']({
'size':{
'x':0x99,'y':0x25
},'nameTag':'falling','zIndex':0x0,'maxVel':{
'x':0x3e8,'y':0x3e8
},'image':null,'init':function(_0x4088f9,_0x28515e,_0x44602f){
this['parent'](_0x4088f9,_0x28515e,_0x44602f);
this['initplatform']();

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['falling1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['falling2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['falling3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['falling4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['falling5']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.spike-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntitySpikePlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x35
},'nameTag':'spike','zIndex':0x0,'maxVel':{
'x':0x3e8,'y':0x3e8
},'image':null,'init':function(_0x1a5889,_0x1ad411,_0x41d84a){
this['parent'](_0x1a5889,_0x1ad411-0x10,_0x41d84a);
this['initplatform']();

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['spike1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['spike2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['spike3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['spike4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['spike5']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.invisible-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityInvisiblePlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'invisible','zIndex':0x0,'isInvisible':!0x1,'isTween':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'image':null,'myAlpha':0x1,'init':function(_0x1cefbd,_0x20de60,_0x1389b1){
this['parent'](_0x1cefbd,_0x20de60,_0x1389b1);
this['image']=this['images']['invplatform'];

},'update':function(){
this['parent']();
if('invisible'==this['nameTag']){
if((this['isInvisible']=0x0==Math['floor'](ig['game']['mainmenu']['invTimer']['delta']())%0x2?!0x0:!0x1)&&0x0!=this['myAlpha'])this['myAlpha']-=0.1;
!this['isInvisible']&&0x1!=this['myAlpha']&&(this['myAlpha']+=0.1);
this['myAlpha']=this['myAlpha']['limit'](0x0,0x1);

}else this['myAlpha']=0x1,this['isInvisible']=!0x1;

},'draw':function(){
var _0x39893b=ig['system']['context'],_0x3a0bf8=_0x39893b['globalAlpha'];
_0x39893b['globalAlpha']=this['myAlpha'];
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y']);
_0x39893b['globalAlpha']=_0x3a0bf8;

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.abnormal-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityABNormalPlatform=EntityPlatform['extend']({
'size':{
'x':0x99,'y':0x25
},'nameTag':'abnormal','zIndex':0x0,'setTimer':!0x1,'isBoucneActivated':!0x1,'isActivated':!0x1,'offsetX':0x0,'offsetY':0x0,'shakeAmplitude':0x0,'maxVel':{
'x':0x3e8,'y':0x3e8
},'image':null,'init':function(_0x3586a6,_0x1ac44e,_0x2c189a){
this['parent'](_0x3586a6,_0x1ac44e,_0x2c189a);
this['initplatform']();

},'update':function(){
this['parent']();
'abnormal'==this['nameTag']&&(this['offsetX']=0x4*Math['random']()-0x2,this['offsetY']=0x4*Math['random']()-0x2,this['isBoucneActivated']&&ig['game']['characters']['isGround']&&(this['pos']['x']+=this['offsetX'],this['pos']['y']+=this['offsetY'],this['isActivated']&&0x0<ig['game']['mainmenu']['timer']['delta']()&&(this['vel']['y']=0x1f4,ig['game']['characters']['onAbnormalPlat']&&ig['game']['characters']['abnormalPlat']==this&&(ig['game']['characters']['isDeath']=!0x0,ig['game']['characters']['moveDown']()))));

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){
this['isBoucneActivated']||(ig['game']['mainmenu']['timer']['set'](0.4),this['isActivated']=this['isBoucneActivated']=!0x0);

},'UnActivate':function(){
this['isBoucneActivated']=!0x1;
console['log'](ig['game']['mainmenu']['timer']['delta']()+'\x20'+this['isBoucneActivated']);

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['image']=this['images']['abnormal1']:0x1==ig['game']['mainmenu']['rStage']?this['image']=this['images']['abnormal2']:0x2==ig['game']['mainmenu']['rStage']?this['image']=this['images']['abnormal3']:0x3==ig['game']['mainmenu']['rStage']?this['image']=this['images']['abnormal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['image']=this['images']['abnormal5']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.blank-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityBlankPlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'blank','myAlpha':0x0,'zIndex':0x0,'maxVel':{
'x':0x3e8,'y':0x3e8
},'init':function(_0x384e82,_0x3f87f7,_0x531308){
this['parent'](_0x384e82,_0x3f87f7,_0x531308);

},'update':function(){
this['parent']();

},'draw':function(){
var _0x1173b8=ig['system']['context'],_0x519be8=_0x1173b8['globalAlpha'];
_0x1173b8['globalAlpha']=this['myAlpha'];
this['parent']();
_0x1173b8['globalAlpha']=_0x519be8;

},'Activate':function(){
this['vel']['y']=0x3e8;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.trampoline-platform')['requires']('impact.entity','impact.game','game.entities.ingame.platform')['defines'](function(){
EntityTrampolinePlatform=EntityPlatform['extend']({
'size':{
'x':0x98,'y':0x42
},'nameTag':'trampolineplatform','zIndex':0x0,'image':null,'init':function(_0x18ece9,_0x2832f0,_0x720136){
this['parent'](_0x18ece9,_0x2832f0,_0x720136);
this['initplatform']();

},'update':function(){
this['parent']();

},'draw':function(){
this['image']['draw'](this['pos']['x'],this['pos']['y']);
this['parent']();

},'Activate':function(){

},'initplatform':function(){
this['image']=this['images']['trampoline1'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.items')['requires']('impact.entity','impact.game')['defines'](function(){
EntityItems=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'size':{
'x':0x47,'y':0x47
},'nameTag':'','zIndex':0x0,'moveFinished':!0x0,'init':function(_0x17005a,_0x410bb1,_0x44d8ac){
this['parent'](_0x17005a,_0x410bb1,_0x44d8ac);

},'update':function(){
this['parent']();
this['pos']['y']>=ig['system']['height']+0x64&&this['kill']();

},'draw':function(){
this['parent']();

},'firstMoveLeft':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']-0x55
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'firstMoveRight':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']+0x55
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'moveLeft':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']-0x55,'y':this['pos']['y']+0x82
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'moveRight':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':{
'x':this['pos']['x']+0x55,'y':this['pos']['y']+0x82
}
},0.2,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'moveTrampoline':function(){
this['moveFinished']&&(this['moveFinished']=!0x1,this['tween']({
'pos':'left'==ig['game']['characters']['turnDir']?{
'x':this['pos']['x']+0x55,'y':this['pos']['y']+0x38e
}:{
'x':this['pos']['x']-0x55,'y':this['pos']['y']+0x38e
}
},0.6,{
'onComplete':function(){
this['moveFinished']=!0x0;
ig['game']['setplatform']['checkItemMoveFinish']();

}['bind'](this)
})['start']());

},'firstMove':function(){
this['moveFinished']&&this['tween']({
'pos':{
'x':this['pos']['x']+0x0,'y':this['pos']['y']+0x64
}
},0.5,{

})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-star')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemStar=EntityItems['extend']({
'size':{
'x':0x41,'y':0x40
},'nameTag':'itemstar','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-star.png',0x41,0x40),'init':function(_0x1198de,_0x52130d,_0x5505c2){
this['parent'](_0x1198de,_0x52130d,_0x5505c2);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-time')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemTime=EntityItems['extend']({
'size':{
'x':0x41,'y':0x40
},'nameTag':'itemtime','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-time.png',0x41,0x40),'init':function(_0x3faf34,_0x2d6920,_0x280331){
this['parent'](_0x3faf34,_0x2d6920,_0x280331);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-trampoline')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemTrampoline=EntityItems['extend']({
'size':{
'x':0x41,'y':0x40
},'nameTag':'trampoline','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-trampoline.png',0x41,0x40),'init':function(_0x988cbf,_0x786f60,_0x3a6b23){
this['parent'](_0x988cbf,_0x786f60,_0x3a6b23);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){
ig['game']['characters']['isTriggerTrampoline']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-mul-score')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemMultiScore=EntityItems['extend']({
'size':{
'x':0x40,'y':0x41
},'nameTag':'itemmulscore','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-mul-score.png',0x44,0x49),'init':function(_0x3e8f69,_0x1c4469,_0x408ac8){
this['parent'](_0x3e8f69,_0x1c4469,_0x408ac8);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-mul-time')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemMulTime=EntityItems['extend']({
'size':{
'x':0x40,'y':0x41
},'nameTag':'itemmultime','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-mul-time.png',0x44,0x49),'init':function(_0x47d32f,_0x2b42c1,_0x28f449){
this['parent'](_0x47d32f,_0x2b42c1,_0x28f449);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-safezone')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemSafeZone=EntityItems['extend']({
'size':{
'x':0x40,'y':0x40
},'nameTag':'itemsafezone','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-safe-zone.png',0x40,0x40),'init':function(_0x162e53,_0x1e4a22,_0x3164f6){
this['parent'](_0x162e53,_0x1e4a22,_0x3164f6);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.item-bonuszone')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityItemBonusZone=EntityItems['extend']({
'size':{
'x':0x40,'y':0x40
},'nameTag':'itembonuszone','zIndex':0x0,'setTimer':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/item-bonus-zone.png',0x40,0x40),'init':function(_0x3d5122,_0x324d37,_0x336fc0){
this['parent'](_0x3d5122,_0x324d37,_0x336fc0);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.item.warning')['requires']('impact.entity','impact.game','game.entities.ingame.item.items')['defines'](function(){
EntityWarning=EntityItems['extend']({
'size':{
'x':0x40,'y':0x40
},'nameTag':'warning','zIndex':0x0,'isInvisible':!0x1,'isTween':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'images':{
'normal1':new ig['Image']('media/graphics/game/ui/in-game/warning.png')
},'image':null,'myAlpha':0x1,'init':function(_0x5573fd,_0x47712b,_0x524759){
this['parent'](_0x5573fd,_0x47712b,_0x524759);
this['image']=this['images']['normal1'];

},'update':function(){
this['parent']();
if((this['isInvisible']=0x0==Math['floor'](ig['game']['mainmenu']['invTimer']['delta']())%0x2?!0x0:!0x1)&&0x0!=this['myAlpha'])this['myAlpha']-=0.1;
!this['isInvisible']&&0x1!=this['myAlpha']&&(this['myAlpha']+=0.1);
this['myAlpha']=this['myAlpha']['limit'](0x0,0x1);

},'draw':function(){
var _0x28cf36=ig['system']['context'],_0x5e0ee0=_0x28cf36['globalAlpha'];
_0x28cf36['globalAlpha']=this['myAlpha'];
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y']);
_0x28cf36['globalAlpha']=_0x5e0ee0;

},'Activate':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.setplatform')['requires']('impact.entity','impact.game','game.entities.ingame.normal-platform','game.entities.ingame.falling-platform','game.entities.ingame.spike-platform','game.entities.ingame.invisible-platform','game.entities.ingame.abnormal-platform','game.entities.ingame.blank-platform','game.entities.ingame.trampoline-platform','game.entities.ingame.item.item-star','game.entities.ingame.item.item-time','game.entities.ingame.item.item-trampoline','game.entities.ingame.item.item-mul-score','game.entities.ingame.item.item-mul-time','game.entities.ingame.item.item-safezone','game.entities.ingame.item.item-bonuszone','game.entities.ingame.item.warning')['defines'](function(){
EntitySetPlatform=ig['Entity']['extend']({
'zIndex':0xa,'tileDimension':{
'x':0x9,'y':0x6
},'tileSize':{
'x':0xaa,'y':0x82
},'tiles':[],'pPosX':[],'pPosY':[],'switch':!0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'isSpawn':!0x1,'platform':[],'items':[],'init':function(_0x29baa4,_0x23e33f,_0x5ba3b5){
this['parent'](_0x29baa4,_0x23e33f,_0x5ba3b5);
this['initArrayPlatform'](0x39,-0x2d);
ig['game']['setplatform']=this;

},'update':function(){
this['parent']();

},'moveAllFirst':function(){
for(var _0xaeafbc in this['platform'])this['platform']['hasOwnProperty'](_0xaeafbc)&&this['platform'][_0xaeafbc]['firstMove']();

},'moveAllItemFirst':function(){
for(var _0x282666 in this['items'])this['items']['hasOwnProperty'](_0x282666)&&this['items'][_0x282666]['firstMove']();

},'FirstMoveAllLeft':function(){
for(var _0xd53ff3 in this['platform'])this['platform']['hasOwnProperty'](_0xd53ff3)&&this['platform'][_0xd53ff3]['firstMoveLeft']();

},'FirstMoveAllItemLeft':function(){
for(var _0x4a3b9a in this['items'])this['items']['hasOwnProperty'](_0x4a3b9a)&&this['items'][_0x4a3b9a]['firstMoveLeft']();

},'FirstMoveAllRight':function(){
for(var _0x354867 in this['platform'])this['platform']['hasOwnProperty'](_0x354867)&&this['platform'][_0x354867]['firstMoveRight']();

},'FirstMoveAllItemRight':function(){
for(var _0x598c52 in this['items'])this['items']['hasOwnProperty'](_0x598c52)&&this['items'][_0x598c52]['firstMoveRight']();

},'moveAllLeft':function(){
for(var _0x454bb9 in this['platform'])this['platform']['hasOwnProperty'](_0x454bb9)&&this['platform'][_0x454bb9]['moveLeft']();

},'moveAllItemLeft':function(){
for(var _0x5be8ea in this['items'])this['items']['hasOwnProperty'](_0x5be8ea)&&this['items'][_0x5be8ea]['moveLeft']();

},'moveAllRight':function(){
for(var _0x34ef59 in this['platform'])this['platform']['hasOwnProperty'](_0x34ef59)&&this['platform'][_0x34ef59]['moveRight']();

},'moveAllItemRight':function(){
for(var _0x51fdcb in this['items'])this['items']['hasOwnProperty'](_0x51fdcb)&&this['items'][_0x51fdcb]['moveRight']();

},'moveAllTrampoline':function(){
for(var _0x2eb327 in this['platform'])this['platform']['hasOwnProperty'](_0x2eb327)&&this['platform'][_0x2eb327]['moveTrampoline']();

},'moveAllItemTrampoline':function(){
for(var _0x6c84c9 in this['items'])this['items']['hasOwnProperty'](_0x6c84c9)&&this['items'][_0x6c84c9]['moveTrampoline']();

},'checkMoveFinish':function(){
var _0x44ef14=!0x0,_0x422601;
for(_0x422601 in this['platform'])if(this['platform']['hasOwnProperty'](_0x422601)){
var _0xd29a9=this['platform'][_0x422601];
_0xd29a9['moveFinished']||(_0x44ef14=!0x1);

}if(_0x44ef14){
ig['game']['characters']['isTriggerTrampoline']||this['initContinuePlatform']();
_0x44ef14=[];
for(_0x422601 in this['platform'])this['platform']['hasOwnProperty'](_0x422601)&&(_0xd29a9=this['platform'][_0x422601],_0xd29a9['pos']['y']>=ig['system']['height']&&_0x44ef14['push'](_0xd29a9));
for(_0x422601 in _0x44ef14)_0x44ef14['hasOwnProperty'](_0x422601)&&(_0xd29a9=_0x44ef14[_0x422601],this['platform']['erase'](_0xd29a9),_0xd29a9['kill']());

}
},'checkItemMoveFinish':function(){
var _0x545f79=!0x0,_0x1aaceb;
for(_0x1aaceb in this['items'])if(this['items']['hasOwnProperty'](_0x1aaceb)){
var _0x407849=this['items'][_0x1aaceb];
_0x407849['moveFinished']||(_0x545f79=!0x1);

}if(_0x545f79){
_0x545f79=[];
for(_0x1aaceb in this['items'])this['items']['hasOwnProperty'](_0x1aaceb)&&(_0x407849=this['items'][_0x1aaceb],_0x407849['pos']['y']>=ig['system']['height']&&_0x545f79['push'](_0x407849));
for(_0x1aaceb in _0x545f79)_0x545f79['hasOwnProperty'](_0x1aaceb)&&(_0x407849=_0x545f79[_0x1aaceb],this['items']['erase'](_0x407849),_0x407849['kill']());

}
},'killItem':function(_0x28936b){
this['items']['erase'](_0x28936b);
_0x28936b['kill']();

},'initArrayPlatform':function(_0x4c2371,_0x23df54){
for(var _0x1b8b9d=this['tileSize']['x'],_0x26c494=this['tileSize']['y'],_0x46cac9=0x0;
_0x46cac9<this['tileDimension']['y'];
_0x46cac9++)for(var _0x2115f6=-0x3;
_0x2115f6<this['tileDimension']['x'];
_0x2115f6++)_0x1b8b9d=0x0!=_0x46cac9%0x2?_0x2115f6*this['tileSize']['x']-_0x4c2371:_0x2115f6*this['tileSize']['x']-_0x4c2371+0x55,_0x26c494=_0x46cac9*this['tileSize']['y']-_0x23df54,this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x1b8b9d,_0x26c494)),this['pPosX']['push'](_0x1b8b9d),this['pPosY']['push'](_0x26c494);

},'initContinuePlatform':function(){
var _0x25b35b,_0xb070b6;
_0xb070b6=Math['random']();
for(var _0x4ab6e6=-0x5;
_0x4ab6e6<this['tileDimension']['x'];
_0x4ab6e6++){
_0x25b35b=_0x4ab6e6*this['tileSize']['x']+0x1c;
if(0.5>_0xb070b6)if(0x0==_0x4ab6e6%0x2){
var _0x44e27c=Math['random']();
0.95>_0x44e27c?(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x25b35b,-0x55)),_0x44e27c=Math['random'](),0.02>_0x44e27c?this['items']['push'](ig['game']['spawnEntity'](EntityItemMulTime,_0x25b35b+0x2d,-0x8c)):0.04>_0x44e27c?this['items']['push'](ig['game']['spawnEntity'](EntityItemMultiScore,_0x25b35b+0x2d,-0x8c)):0.14>_0x44e27c?this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x25b35b+0x2d,-0x8c)):0.15>_0x44e27c&&this['items']['push'](ig['game']['spawnEntity'](EntityItemSafeZone,_0x25b35b+0x2d,-0x8c))):(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x25b35b,-0x55)),_0x44e27c=Math['random'](),0.01>_0x44e27c&&this['items']['push'](ig['game']['spawnEntity'](EntityItemTrampoline,_0x25b35b+0x2d,-0x8c)));

}else _0x44e27c=Math['random'](),0.2>_0x44e27c?(this['platform']['push'](ig['game']['spawnEntity'](EntityFallingPlatform,_0x25b35b,-0x55)),this['items']['push'](ig['game']['spawnEntity'](EntityWarning,_0x25b35b+0x2d,-0xa0))):0.4>_0x44e27c?this['platform']['push'](ig['game']['spawnEntity'](EntitySpikePlatform,_0x25b35b,-0x55)):0.6>_0x44e27c?(_0x44e27c=Math['random'](),0.95>_0x44e27c?this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x25b35b,-0x55)):(this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x25b35b,-0x55)),this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x25b35b+0x2d,-0x8c)))):0.95>_0x44e27c?this['platform']['push'](ig['game']['spawnEntity'](EntityABNormalPlatform,_0x25b35b,-0x55)):this['platform']['push'](ig['game']['spawnEntity'](EntityBlankPlatform,_0x25b35b,-0x55));
else 0x0==_0x4ab6e6%0x2?(_0x44e27c=Math['random'](),0.2>_0x44e27c?(this['platform']['push'](ig['game']['spawnEntity'](EntityFallingPlatform,_0x25b35b,-0x55)),this['items']['push'](ig['game']['spawnEntity'](EntityWarning,_0x25b35b+0x2d,-0xa0))):0.4>_0x44e27c?this['platform']['push'](ig['game']['spawnEntity'](EntitySpikePlatform,_0x25b35b,-0x55)):0.6>_0x44e27c?(_0x44e27c=Math['random'](),0.95>_0x44e27c?this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x25b35b,-0x55)):(this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x25b35b,-0x55)),this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x25b35b+0x2d,-0x8c)))):0.95>_0x44e27c?this['platform']['push'](ig['game']['spawnEntity'](EntityABNormalPlatform,_0x25b35b,-0x55)):this['platform']['push'](ig['game']['spawnEntity'](EntityBlankPlatform,_0x25b35b,-0x55))):(_0x44e27c=Math['random'](),0.95>_0x44e27c?(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x25b35b,-0x55)),_0x44e27c=Math['random'](),0.02>_0x44e27c?this['items']['push'](ig['game']['spawnEntity'](EntityItemMulTime,_0x25b35b+0x2d,-0x8c)):0.04>_0x44e27c?this['items']['push'](ig['game']['spawnEntity'](EntityItemMultiScore,_0x25b35b+0x2d,-0x8c)):0.14>_0x44e27c?this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x25b35b+0x2d,-0x8c)):0.15>_0x44e27c&&this['items']['push'](ig['game']['spawnEntity'](EntityItemSafeZone,_0x25b35b+0x2d,-0x8c))):(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x25b35b,-0x55)),_0x44e27c=Math['random'](),0.01>_0x44e27c&&this['items']['push'](ig['game']['spawnEntity'](EntityItemTrampoline,_0x25b35b+0x2d,-0x8c))));
this['isSpawn']=!0x0;

}ig['game']['sortEntitiesDeferred']();

},'initContinuePlatformByTrampoline':function(){
var _0x3d9e33,_0x2fa29d,_0x3e3ca0,_0x24c458;
_0x24c458=Math['random']();
ig['game']['characters']['force']=0x1f4;
for(var _0x33da4a=0x1;
0x7>_0x33da4a;
_0x33da4a++){
for(var _0x46b799=-0x5;
_0x46b799<this['tileDimension']['x'];
_0x46b799++)_0x3d9e33=0x0!=_0x33da4a%0x2?_0x46b799*this['tileSize']['x']+0x1c:_0x46b799*this['tileSize']['x']+0x71,_0x2fa29d=0x82*_0x33da4a,0x6==_0x33da4a?this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)):(0.5>_0x24c458?0x0==_0x46b799%0x2?(_0x3e3ca0=Math['random'](),0.95>_0x3e3ca0?(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)),_0x3e3ca0=Math['random'](),0.02>_0x3e3ca0?this['items']['push'](ig['game']['spawnEntity'](EntityItemMulTime,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)):0.04>_0x3e3ca0?this['items']['push'](ig['game']['spawnEntity'](EntityItemMultiScore,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)):0.14>_0x3e3ca0?this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)):0.15>_0x3e3ca0&&this['items']['push'](ig['game']['spawnEntity'](EntityItemSafeZone,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a))):(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)),_0x3e3ca0=Math['random'](),0.01>_0x3e3ca0&&this['items']['push'](ig['game']['spawnEntity'](EntityItemTrampoline,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)))):(_0x3e3ca0=Math['random'](),0.2>_0x3e3ca0?(this['platform']['push'](ig['game']['spawnEntity'](EntityFallingPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)),this['items']['push'](ig['game']['spawnEntity'](EntityWarning,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x276))):0.4>_0x3e3ca0?this['platform']['push'](ig['game']['spawnEntity'](EntitySpikePlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)):0.6>_0x3e3ca0?(_0x3e3ca0=Math['random'](),0.95>_0x3e3ca0?this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)):(this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)),this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)))):0.95>_0x3e3ca0?this['platform']['push'](ig['game']['spawnEntity'](EntityABNormalPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)):this['platform']['push'](ig['game']['spawnEntity'](EntityBlankPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a))):0x0==_0x46b799%0x2?(_0x3e3ca0=Math['random'](),0.2>_0x3e3ca0?(this['platform']['push'](ig['game']['spawnEntity'](EntityFallingPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)),this['items']['push'](ig['game']['spawnEntity'](EntityWarning,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x276))):0.4>_0x3e3ca0?this['platform']['push'](ig['game']['spawnEntity'](EntitySpikePlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)):0.6>_0x3e3ca0?(_0x3e3ca0=Math['random'](),0.95>_0x3e3ca0?this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)):(this['platform']['push'](ig['game']['spawnEntity'](EntityInvisiblePlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)),this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)))):0.95>_0x3e3ca0?this['platform']['push'](ig['game']['spawnEntity'](EntityABNormalPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)):this['platform']['push'](ig['game']['spawnEntity'](EntityBlankPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a))):(_0x3e3ca0=Math['random'](),0.95>_0x3e3ca0?(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)),_0x3e3ca0=Math['random'](),0.02>_0x3e3ca0?this['items']['push'](ig['game']['spawnEntity'](EntityItemMulTime,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)):0.04>_0x3e3ca0?this['items']['push'](ig['game']['spawnEntity'](EntityItemMultiScore,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)):0.14>_0x3e3ca0?this['items']['push'](ig['game']['spawnEntity'](EntityItemTime,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)):0.15>_0x3e3ca0&&this['items']['push'](ig['game']['spawnEntity'](EntityItemSafeZone,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a))):(this['platform']['push'](ig['game']['spawnEntity'](EntityNormalPlatform,_0x3d9e33,_0x2fa29d-0x159-0x28a)),_0x3e3ca0=Math['random'](),0.01>_0x3e3ca0&&this['items']['push'](ig['game']['spawnEntity'](EntityItemTrampoline,_0x3d9e33+0x2d,_0x2fa29d-0x190-0x28a)))),this['isSpawn']=!0x0);
ig['game']['sortEntitiesDeferred']();

}
},'convertPlatfromToSafeZone':function(){
for(var _0x1822f9 in this['platform'])this['platform']['hasOwnProperty'](_0x1822f9)&&this['platform'][_0x1822f9]['changeToNormal']();

},'convertPlatfromTBonusZone':function(){
for(var _0x2c5ea0 in this['platform'])this['platform']['hasOwnProperty'](_0x2c5ea0)&&this['platform'][_0x2c5ea0]['changeToTrampoline']();

},'clearItem':function(){
for(var _0x1bf856 in this['items'])if(this['items']['hasOwnProperty'](_0x1bf856)){
var _0x256633=this['items'][_0x1bf856];
'warning'==_0x256633['nameTag']&&_0x256633['kill']();

}
},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.time-counter')['requires']('impact.timer')['defines'](function(){
ig['Timer']['inject']({
'seconds':0x0,'minutes':0x0,'hours':0x0,'days':0x0,'storedDelta':0x0,'init':function(_0x39504c){
this['parent'](_0x39504c);

},'set':function(_0x36fbee){
this['parent'](_0x36fbee);
this['countSet']();

},'reset':function(){
this['parent']();
this['countSet']();

},'countSet':function(){
var _0x25b1d4=Math['abs'](Math['floor'](this['delta']()));
this['storedDelta']=_0x25b1d4;
this['days']=Math['floor'](_0x25b1d4/0x15180);
this['hours']=Math['floor'](_0x25b1d4/0xe10%0x18);
this['minutes']=Math['floor'](_0x25b1d4/0x3c%0x3c);
this['seconds']=_0x25b1d4%0x3c;

},'countConvert':function(_0x174da0,_0x46af1e){
_0x46af1e?this['storedDelta']>_0x174da0?(this['storedDelta']=_0x174da0,this['seconds']--,0x0>this['seconds']&&(this['seconds']=0x3b,this['minutes']--,0x0>this['minutes']&&(this['minutes']=0x3b,this['hours']--,0x0>this['hours']&&(this['hours']=0x18,this['days']--)))):this['storedDelta']<_0x174da0&&this['countSet']():this['storedDelta']<_0x174da0?(this['storedDelta']=_0x174da0,this['seconds']++,0x3c<this['seconds']&&(this['seconds']=0x0,this['minutes']++,0x3c<this['minutes']&&(this['minutes']=0x0,this['hours']++,0x18<this['hours']&&(this['hours']=0x0,this['days']++)))):this['storedDelta']>_0x174da0&&this['countSet']();
return{
'd':this['days'],'h':this['hours'],'m':this['minutes'],'s':this['seconds']
};

},'countup':function(){
return 0x0>this['delta']()?{
'd':0x0,'h':0x0,'m':0x0,'s':0x0
}:this['countConvert'](Math['floor'](this['delta']()));

},'countdown':function(){
return 0x0<this['delta']()?{
'd':0x0,'h':0x0,'m':0x0,'s':0x0
}:this['countConvert'](Math['abs'](Math['floor'](this['delta']())),!0x0);

},'countToString':function(_0x480e59){
return{
'd':('0'+_0x480e59['d'])['slice'](-0x2),'h':('0'+_0x480e59['h'])['slice'](-0x2),'m':('0'+_0x480e59['m'])['slice'](-0x2),'s':('0'+_0x480e59['s'])['slice'](-0x2)
};

},'progress':function(){
return 0x0<this['delta']()?0x1:(this['target']+this['delta']())/this['target'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.settings-control')['requires']('impact.entity','plugins.time-counter')['defines'](function(){
EntitySettingsControl=ig['Entity']['extend']({
'name':'settingsControl','zIndex':0x321,'pointer':null,'canControl':!0x1,'sliderKnobImage':new ig['Image']('media/graphics/game/sound-knob.png'),'musicSliderRect':{
'x':0x1b5,'y':0xc7,'w':0x9a,'h':0x21
},'soundSliderRect':{
'x':0x1b5,'y':0x119,'w':0x9a,'h':0x21
},'lockToSoundRect':!0x1,'lockToMusicRect':!0x1,'init':function(_0x4fd925,_0x3a35cd,_0x15e4ef){
if(!ig['global']['wm']){
var _0x4890c2=ig['game']['io']['storage']['get']('whack-a-mole-soundVolume');
null==_0x4890c2&&(_0x4890c2=0x1,ig['game']['io']['storage']['set']('whack-a-mole-soundVolume',_0x4890c2));
ig['soundHandler']['sfxPlayer']['volume'](_0x4890c2);
_0x4890c2=ig['game']['io']['storage']['get']('whack-a-mole-musicVolume');
null==_0x4890c2&&(_0x4890c2=0.65,ig['game']['io']['storage']['set']('whack-a-mole-musicVolume',_0x4890c2));
ig['soundHandler']['bgmPlayer']['volume'](_0x4890c2);
ig['ua']['mobile']&&(this['musicSliderRect']['x']=0xe5,this['musicSliderRect']['y']=0x19b,this['soundSliderRect']['x']=0xe5,this['soundSliderRect']['y']=0x1eb);
this['parent'](_0x4fd925,_0x3a35cd,_0x15e4ef);

}
},'ready':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'_draw':function(_0x317952){
this['pos']=_0x317952;
_0x317952=this['sliderKnobImage']['width'];
var _0x5bc6f2=ig['soundHandler']['sfxPlayer']['getVolume'](),_0x4e353d=(this['soundSliderRect']['w']-_0x317952)*_0x5bc6f2;
isNaN(_0x5bc6f2);
this['sliderKnobImage']['draw'](this['soundSliderRect']['x']+_0x4e353d+this['pos']['x'],this['soundSliderRect']['y']+this['pos']['y']);
_0x5bc6f2=ig['soundHandler']['bgmPlayer']['getVolume']();
_0x4e353d=(this['musicSliderRect']['w']-_0x317952)*_0x5bc6f2;
isNaN(_0x5bc6f2);
this['sliderKnobImage']['draw'](this['musicSliderRect']['x']+_0x4e353d+this['pos']['x'],this['musicSliderRect']['y']+this['pos']['y']);

},'update':function(){
this['_checkClick']();

},'_checkClick':function(){
if(this['canControl']){
this['pointer']['refreshPos']();
if(!this['lockToSoundRect']&&!this['lockToMusicRect']&&this['pointer']['isFirstPressed']&&!this['pointer']['isReleased']){
var _0x2b5857={

};
_0x2b5857['x']=this['pointer']['pos']['x'];
_0x2b5857['y']=this['pointer']['pos']['y'];
this['_rectangleClickCheck'](_0x2b5857,this['soundSliderRect'])?this['lockToSoundRect']=!0x0:this['_rectangleClickCheck'](_0x2b5857,this['musicSliderRect'])&&(this['lockToMusicRect']=!0x0);

}else this['pointer']['isReleased']&&(this['lockToMusicRect']=this['lockToSoundRect']=!0x1);
if(this['lockToSoundRect']){
var _0x2b5857=this['sliderKnobImage']['width']/0x2,_0x41fc1d=this['pointer']['pos']['x']+this['pointer']['size']['x']/0x2-this['soundSliderRect']['x'];
_0x41fc1d<_0x2b5857&&(_0x41fc1d=_0x2b5857);
_0x41fc1d>this['soundSliderRect']['w']-_0x2b5857&&(_0x41fc1d=this['soundSliderRect']['w']-_0x2b5857);
_0x41fc1d=(_0x41fc1d-_0x2b5857)/(this['soundSliderRect']['w']-_0x2b5857-_0x2b5857);
ig['soundHandler']['sfxPlayer']['volume'](_0x41fc1d);
ig['game']['io']['storage']['set']('whack-a-mole-soundVolume',_0x41fc1d);

}else this['lockToMusicRect']&&(_0x2b5857=this['sliderKnobImage']['width']/0x2,_0x41fc1d=this['pointer']['pos']['x']+this['pointer']['size']['x']/0x2-this['musicSliderRect']['x'],_0x41fc1d<_0x2b5857&&(_0x41fc1d=_0x2b5857),_0x41fc1d>this['musicSliderRect']['w']-_0x2b5857&&(_0x41fc1d=this['musicSliderRect']['w']-_0x2b5857),_0x41fc1d=(_0x41fc1d-_0x2b5857)/(this['musicSliderRect']['w']-_0x2b5857-_0x2b5857),ig['soundHandler']['bgmPlayer']['volume'](_0x41fc1d),ig['game']['io']['storage']['set']('whack-a-mole-musicVolume',_0x41fc1d));

}
},'_rectangleClickCheck':function(_0x27da6b,_0x4ca36e){
return _0x27da6b['x']>_0x4ca36e['x']&&_0x27da6b['x']<_0x4ca36e['x']+_0x4ca36e['w']&&_0x27da6b['y']>_0x4ca36e['y']&&_0x27da6b['y']<_0x4ca36e['y']+_0x4ca36e['h'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-characters')['requires']('impact.entity')['defines'](function(){
EntityButtonCharacters=ig['Entity']['extend']({
'size':{
'x':0x59,'y':0x59
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_characters.png'),'init':function(_0x578ca2,_0x27b584,_0x23d2e1){
this['parent'](_0x578ca2,_0x27b584,_0x23d2e1);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['director']['loadLevel'](0x3);

},'released':function(){

},'draw':function(){
this['parent']();
var _0x5ce0c6=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x5ce0c6['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('impact.entity')['defines'](function(){
EntityButtonSetting=ig['Entity']['extend']({
'size':{
'x':0x59,'y':0x59
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'stmnu':null,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_setting.png'),'init':function(_0x5da31b,_0x4ef46d,_0x2dbaf2){
this['parent'](_0x5da31b,_0x4ef46d,_0x2dbaf2);
ig['game']['btnsetting']=this;

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['gamecon']['isPause']=!0x0;
ig['game']['director']['loadLevel'](0x2);
ig['game']['mainmenu']['removeBtn']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x2e2bdd=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x2e2bdd['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('impact.entity')['defines'](function(){
EntityButtonPause=ig['Entity']['extend']({
'size':{
'x':0x5a,'y':0x5a
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'stmnu':null,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_pause.png'),'init':function(_0x18a5f7,_0x51353b,_0x177d35){
this['parent'](_0x18a5f7,_0x51353b,_0x177d35);
ig['game']['btnpause']=this;

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['gamecon']['isPause']=!0x0;
this['stmnu']=ig['game']['spawnEntity'](EntitySettingMenu,0x0,0x0);
this['kill']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x346731=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x346731['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-backfrompause')['requires']('impact.entity')['defines'](function(){
EntityButtonBackFromPause=ig['Entity']['extend']({
'size':{
'x':0x5a,'y':0x5a
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_back.png'),'init':function(_0x2e2c3d,_0x595631,_0x4b6cbf){
this['parent'](_0x2e2c3d,_0x595631,_0x4b6cbf);
ig['game']['btnback']=this;

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
ig['game']['settingmenu']['commandFromBtnBack']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x2a5dd7=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x2a5dd7['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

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
},'init':function(_0x4a47f7,_0xc89ec0,_0x32f3ca){
this['parent'](_0x4a47f7,_0xc89ec0,_0x32f3ca);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x2e30d0=ig['system']['context'];
_0x2e30d0['save']();
_0x2e30d0['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x2e30d0['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x2e30d0['restore']();

},'setScale':function(_0x2bf02e,_0x157008){
var _0x46967e=this['size']['x'],_0x2a0b70=this['size']['y'];
this['scale']['x']=_0x2bf02e||this['scale']['x'];
this['scale']['y']=_0x157008||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x46967e-this['size']['x'])/0x2;
this['pos']['y']+=(_0x2a0b70-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.lifetime')['requires']('impact.entity','plugins.scale','game.entities.ingame.characters')['defines'](function(){
EntityLifeTime=ig['Entity']['extend']({
'size':{
'x':0x5b,'y':0x5a
},'zIndex':0x3e8,'lifetimebar':new ig['Image']('media/graphics/game/ui/in-game/ligetime-bar.png'),'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/in-game/lifetime-icon.png',0x5b,0x5a),'isRotated':!0x1,'isPulsed':!0x1,'scaleX':0x1,'scaleY':0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'init':function(_0x419258,_0x281e70,_0x48aa94){
this['parent'](_0x419258,_0x281e70,_0x48aa94);
ig['game']['lifetime']=this;
this['addAnim']('icon',0x1,[0x0]);
this['currentAnim']=this['anims']['icon'];

},'update':function(){
this['parent']();
this['setScale'](this['scaleX'],this['scaleY']);
this['pos']['x']=0x10+0.00067*(ig['system']['width']-0x20-0x5a*this['scaleX'])*ig['game']['characters']['lifeTime'];
this['pos']['y']=ig['system']['height']-0x64*this['scaleY'];
0xc8>=ig['game']['characters']['lifeTime']&&(this['isRotated']||(this['currentAnim']['angle']-=0.1,-0.5>this['currentAnim']['angle']&&(this['isRotated']=!0x0)),this['isRotated']&&(this['currentAnim']['angle']+=0.1,0.5<this['currentAnim']['angle']&&(this['isRotated']=!0x1)),this['isPulsed']||(this['scaleX']-=0.005,this['scaleY']-=0.005,0.9>this['scaleX']&&(this['isPulsed']=!0x0)),this['isPulsed']&&(this['scaleX']+=0.005,this['scaleY']+=0.005,1.1<this['scaleX']&&(this['isPulsed']=!0x1)));

},'draw':function(){
ig['global']['wm']||(ig['system']['context']['drawImage'](this['lifetimebar']['data'],0x0,0x0,this['lifetimebar']['width'],this['lifetimebar']['height'],(ig['system']['width']-this['lifetimebar']['width'])/0x2,ig['system']['height']-0x50,this['lifetimebar']['width'],this['lifetimebar']['height']),this['parent']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-jumpleft')['requires']('impact.entity')['defines'](function(){
EntityButtonJumpLeft=ig['Entity']['extend']({
'size':{
'x':0x10e,'y':0x294
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','init':function(_0xce6dcb,_0x42a347,_0x28a4ae){
this['parent'](_0xce6dcb,_0x42a347,_0x28a4ae);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['game']['gamecon']['clickLeftJump']=!0x0;

},'released':function(){
ig['game']['gamecon']['clickLeftJump']=!0x1;

},'draw':function(){
this['parent']();
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-jumpright')['requires']('impact.entity')['defines'](function(){
EntityButtonJumpRight=ig['Entity']['extend']({
'size':{
'x':0x10e,'y':0x294
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','init':function(_0x545319,_0x408886,_0x5bb2c9){
this['parent'](_0x545319,_0x408886,_0x5bb2c9);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['game']['gamecon']['clickRightJump']=!0x0;

},'released':function(){
ig['game']['gamecon']['clickRightJump']=!0x1;

},'draw':function(){
this['parent']();
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.game-control')['requires']('impact.entity','impact.game','game.entities.ingame.characters','game.entities.ingame.setplatform','game.entities.ingame.lifetime','game.entities.background.bg','game.entities.buttons.button-jumpleft','game.entities.buttons.button-jumpright')['defines'](function(){
EntityGameControl=ig['Entity']['extend']({
'isPause':!0x1,'lifeTimeIcon':null,'zIndex':0x1,'scores':{
'normal2':new ig['Image']('media/graphics/game/ui/in-game/highestscore.png')
},'score1':null,'score2':null,'popup':new ig['Image']('media/graphics/game/ui/in-game/popup.png'),'popupPosY':-0xc8,'popupTimer':new ig['Timer'](),'switchPopup':!0x1,'switchReturn':!0x1,'soundKey':'jump','isRunBGM':!0x1,'isSpawnLifeIndicator':!0x1,'clickLeftJump':!0x1,'clickRightJump':!0x1,'canControl':!0x0,'showGameOver':!0x1,'isOver':!0x1,'init':function(_0x1a56ad,_0x15efb2,_0x3c7ee3){
this['parent'](_0x1a56ad,_0x15efb2,_0x3c7ee3);
this['score2']=this['scores']['normal2'];
ig['game']['gamecon']=this;
ig['game']['spawnEntity'](EntityButtonJumpLeft,0x0,0x96);
ig['game']['spawnEntity'](EntityButtonJumpRight,ig['system']['width']/0x2,0x96);

},'runFirstBGM':function(){
this['isRunBGM']||(ig['soundHandler']['bgmPlayer']['pausedTime']=0x0,ig['soundHandler']['bgmPlayer']['play'](),this['isRunBGM']=!0x0);

},'spawnLifeIndicator':function(){
this['isSpawnLifeIndicator']||(this['lifeTimeIcon']=ig['game']['spawnEntity'](EntityLifeTime,0x0,0x0),this['isSpawnLifeIndicator']=!0x0);

},'clickSide':function(){
if(this['clickRightJump'])return this['clickRightJump']=!0x1,0x1;
if(this['clickLeftJump'])return this['clickLeftJump']=!0x1,-0x1;

},'update':function(){
this['parent']();
ig['input']['pressed']('jumpleft')?this['clickLeftJump']=!0x0:ig['input']['released']('jumpleft')&&(this['clickLeftJump']=!0x1);
ig['input']['pressed']('jumpright')?this['clickRightJump']=!0x0:ig['input']['released']('jumpright')&&(this['clickRightJump']=!0x1);
ig['game']['characters']['isfirstjump']&&!this['isPause']&&(this['runFirstBGM'](),ig['game']['characters']['lifeTime']-=0x1,this['spawnLifeIndicator']());
0x0>=ig['game']['characters']['lifeTime']&&(ig['game']['characters']['runSoundOHOH'](),this['isOver']||(ig['game']['characters']['itemTag']=_STRINGS['Game']['GameOver'],this['isOver']=this['showGameOver']=!0x0));
if(ig['game']['characters']['isDeath'])this['vel']['y']=0x1f4;
else if(!ig['game']['characters']['isDeath']&&!this['isPause']&&this['canControl']&&!ig['game']['characters']['isPressJump'])if(ig['game']['characters']['isfirstjump']){
if(!ig['game']['characters']['isjump'])switch(this['clickSide']()){
case 0x1:ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
ig['game']['characters']['isPressJump']=!0x0;
ig['game']['characters']['moveRight']();
ig['game']['setplatform']['moveAllLeft']();
ig['game']['setplatform']['moveAllItemLeft']();
break;
case-0x1:ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['characters']['isPressJump']=!0x0,ig['game']['characters']['moveLeft'](),ig['game']['setplatform']['moveAllRight'](),ig['game']['setplatform']['moveAllItemRight']();

}
}else switch(this['clickSide']()){
case 0x1:ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
ig['game']['characters']['isPressJump']=!0x0;
ig['game']['characters']['moveRight']();
ig['game']['setplatform']['FirstMoveAllLeft']();
ig['game']['setplatform']['FirstMoveAllItemLeft']();
break;
case-0x1:ig['soundHandler']['sfxPlayer']['play'](this['soundKey']),ig['game']['characters']['isPressJump']=!0x0,ig['game']['characters']['moveLeft'](),ig['game']['setplatform']['FirstMoveAllRight'](),ig['game']['setplatform']['FirstMoveAllItemRight']();

}
},'draw':function(){
this['parent']();
var _0x13e8bf=ig['system']['context'];
ig['game']['characters']['isfirstjump']&&(_0x13e8bf['strokeStyle']='black',_0x13e8bf['lineWidth']=0x3,_0x13e8bf['font']='60px\x20fire-night',_0x13e8bf['fillStyle']='white',_0x13e8bf['textBaseline']='middle',_0x13e8bf['textAlign']='center',_0x13e8bf['fillText'](ig['game']['score'],0x2d,0x32),_0x13e8bf['strokeText'](ig['game']['score'],0x2d,0x32),_0x13e8bf['lineWidth']=0x2,_0x13e8bf['font']='35px\x20fire-night',this['score2']['draw'](0x14,0x55),_0x13e8bf['fillText'](ig['game']['highestScore'],0x5a,0x69),_0x13e8bf['strokeText'](ig['game']['highestScore'],0x5a,0x69));
ig['game']['characters']['isItemActive']&&(this['switchPopup']=!0x0,this['switchReturn']=!0x1,this['popupPosY']=-0xc8);
!this['canControl']&&this['showGameOver']&&(this['switchPopup']=!0x0,this['switchReturn']=!0x1,this['popupPosY']=-0xc8,this['showGameOver']=!0x1);
this['switchPopup']&&0x96>this['popupPosY']&&!this['switchReturn']?(this['popupPosY']+=0x1e,ig['game']['characters']['isItemActive']=!0x1):0x96<=this['popupPosY']&&this['switchPopup']?(this['switchPopup']=!0x1,this['popupTimer']['set'](0x1)):0x0>this['popupTimer']['delta']()&&-0xc8<this['popupPosY']?this['switchReturn']=!0x0:0x0<this['popupTimer']['delta']()&&this['switchReturn']&&(this['popupPosY']-=0x1e,this['popupTimer']['pause']());
-0xc8>this['popupPosY']&&this['switchReturn']&&(this['switchReturn']=!0x1,0x0>=ig['game']['characters']['lifeTime']&&ig['game']['director']['loadLevel'](0x4));
0x0<this['popup']['width']&&0x0<this['popup']['height']&&this['popupPosY']>0x0-this['popup']['height']&&(_0x13e8bf['drawImage'](this['popup']['data'],0x0,0x0,this['popup']['width'],this['popup']['height'],(ig['system']['width']-this['popup']['width'])/0x2,this['popupPosY'],this['popup']['width'],this['popup']['height']),_0x13e8bf['font']='50px\x20fire-night',_0x13e8bf['fillStyle']='white',_0x13e8bf['textBaseline']='middle',_0x13e8bf['textAlign']='center',_0x13e8bf['fillText'](ig['game']['characters']['itemTag'],0.5*ig['system']['width'],this['popupPosY']+0x55),_0x13e8bf['strokeText'](ig['game']['characters']['itemTag'],0.5*ig['system']['width'],this['popupPosY']+0x55));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ingame.hand-tutorial')['requires']('impact.entity')['defines'](function(){
EntityHandTutorial=ig['Entity']['extend']({
'size':{
'x':0x5b,'y':0x5a
},'zIndex':0xa,'hand':new ig['Image']('media/graphics/game/ui/in-game/hand.png'),'handPosY':0x1e0,'handPosX':0x78,'handTimer':new ig['Timer'](),'isSwitch':!0x1,'isStartTimer':!0x1,'isSwitchSide':!0x1,'init':function(_0x4c58f9,_0x407063,_0x49740e){
this['parent'](_0x4c58f9,_0x407063,_0x49740e);
ig['game']['hand']=this;
this['startTimer']();

},'update':function(){
this['parent']();
this['handPosY']<0.6*ig['system']['height']&&!this['isSwitch']?this['handPosY']+=0x2:this['handPosY']>=0.6*ig['system']['height']&&!this['isSwitch']?this['isSwitch']=!0x0:this['handPosY']>0.55*ig['system']['height']&&this['isSwitch']?this['handPosY']-=0x2:this['handPosY']<=0.55*ig['system']['height']&&this['isSwitch']&&(this['isSwitch']=!0x1);
0x0<this['handTimer']['delta']()&&this['resetTimer']();

},'startTimer':function(){
this['isStartTimer']||(this['isStartTimer']=!0x0,this['handTimer']['set'](0x2));

},'resetTimer':function(){
this['handTimer']['set'](0x2);
this['switchSide']();

},'switchSide':function(){
this['isSwitchSide']?(this['isSwitchSide']=!0x1,this['handPosX']=0x78):(this['isSwitchSide']=!0x0,this['handPosX']=0x168);

},'draw':function(){
this['parent']();
ig['global']['wm']||ig['game']['isGameStart']||this['hand']['draw'](this['handPosX'],this['handPosY']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.main-menu')['requires']('impact.entity','game.entities.ingame.characters','game.entities.buttons.button-characters','game.entities.buttons.button-setting','game.entities.buttons.button-pause','game.entities.buttons.button-backfrompause','game.entities.ingame.setplatform','game.entities.common.game-control','game.entities.background.bg','game.entities.ingame.hand-tutorial')['defines'](function(){
EntityMainMenu=ig['Entity']['extend']({
'title':new ig['Image']('media/graphics/logo/logo.png'),'zIndex':0x64,'titlePosY':-0xc8,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'pauseTimer':new ig['Timer'](),'scoreTimer':new ig['Timer'](),'timeTimer':new ig['Timer'](),'rStage':0x0,'setPauseTime':!0x1,'startPlatform':null,'init':function(_0x2a4fe2,_0xe03cdd,_0x3472b2){
this['parent'](_0x2a4fe2,_0xe03cdd,_0x3472b2);
ig['game']['mainmenu']=this;
ig['global']['wm']||(this['fullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x10,0x10,{
'enterImage':new ig['Image']('media/graphics/game/ui/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/game/ui/exit-fullscreen.png')
}),this['charButton']=ig['game']['spawnEntity'](EntityButtonCharacters,ig['system']['width']-0x10-0x59,ig['system']['height']-0x10-0x59),this['settingButton']=ig['game']['spawnEntity'](EntityButtonSetting,0x10,ig['system']['height']-0x10-0x59),this['moregame']=ig['game']['spawnEntity'](EntityButtonMoreGames,ig['system']['width']-0x10-0x59,0x10),ig['game']['spawnEntity'](EntitySetPlatform,ig['system']['width']/0x2,ig['system']['height']/0x2),ig['game']['spawnEntity'](EntityKawaii,ig['system']['width']/0x2-0x32,0.775*ig['system']['height']),this['startPlatform']=ig['game']['spawnEntity'](EntityNormalPlatform,ig['system']['width']/0x2-0x4c,0.86*ig['system']['height']),ig['game']['spawnEntity'](EntityGameControl,0x0,0x0),ig['game']['spawnEntity'](EntityHandTutorial,0x0,0x0));

},'update':function(){
this['parent']();
ig['game']['isGameStart']&&(this['charButton']['pos']['x']=-0x3e8,this['settingButton']['pos']['x']=-0x3e8,this['titlePosY']-=0x14,0x0==ig['game']['getEntitiesByType'](EntityButtonPause)['length']&&!ig['game']['gamecon']['isPause']&&(this['pauseButton']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']-0x10-0x59,0x10)));

},'removeBtn':function(){
this['charButton']['kill']();
this['settingButton']['kill']();
this['moregame']['kill']();
this['fullscreen']['kill']();

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
!ig['game']['isGameStart']&&0x64>this['titlePosY']&&(this['titlePosY']+=0x14);
var _0x5b8b10=ig['system']['context'];
0x0<this['title']['width']&&0x0<this['title']['height']&&this['titlePosY']>0x0-this['title']['height']&&_0x5b8b10['drawImage'](this['title']['data'],0x0,0x0,this['title']['width'],this['title']['height'],(ig['system']['width']-this['title']['width'])/0x2,this['titlePosY'],this['title']['width'],this['title']['height']);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.timecount')['requires']('impact.entity','game.entities.ingame.characters','game.entities.buttons.button-backfrompause')['defines'](function(){
EntityTimeCount=ig['Entity']['extend']({
'zIndex':0x64,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'stCount':!0x1,'ndCount':!0x1,'rdCount':!0x1,'soundKey':'time','init':function(_0x386d53,_0x2e708c,_0x32f3a8){
this['parent'](_0x386d53,_0x2e708c,_0x32f3a8);
ig['game']['timecount']=this;

},'update':function(){
this['parent']();
-0x3<=ig['game']['mainmenu']['pauseTimer']['delta']()&&!this['stCount']?(this['stCount']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey'])):-0x2<=ig['game']['mainmenu']['pauseTimer']['delta']()&&!this['ndCount']?(this['ndCount']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey'])):-0x1<=ig['game']['mainmenu']['pauseTimer']['delta']()&&!this['rdCount']&&(this['rdCount']=!0x0,ig['soundHandler']['sfxPlayer']['play'](this['soundKey']));
0x0<=ig['game']['mainmenu']['pauseTimer']['delta']()&&(ig['game']['mainmenu']['setTimer']=!0x1,ig['game']['gamecon']['isPause']=!0x1,this['kill']());
0x0<ig['game']['getEntitiesByType'](EntityButtonPause)['length']&&ig['game']['mainmenu']['pauseButton']['kill']();

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x28c701=ig['system']['context'];
_0x28c701['font']='100px\x20fire-night';
_0x28c701['fillStyle']='white';
_0x28c701['strokeStyle']='black';
_0x28c701['lineWidth']=0x2;
_0x28c701['textBaseline']='middle';
_0x28c701['textAlign']='center';
var _0x40a2ec=Math['floor'](Math['abs'](ig['game']['mainmenu']['pauseTimer']['delta']()));
_0x28c701['fillText'](_0x40a2ec+0x1,0.5*ig['system']['width'],0.5*ig['system']['height']);
_0x28c701['strokeText'](_0x40a2ec+0x1,0.5*ig['system']['width'],0.5*ig['system']['height']);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-backtomain')['requires']('impact.entity')['defines'](function(){
EntityButtonBacktoMain=ig['Entity']['extend']({
'size':{
'x':0x5a,'y':0x5a
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_home.png'),'init':function(_0x3b1a9d,_0x300056,_0x23d048){
this['parent'](_0x3b1a9d,_0x300056,_0x23d048);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['director']['jumpTo'](LevelMainMenu);
ig['game']['resetGameStage']();
ig['game']['characters']['updatecharacter']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x31a8ab=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x31a8ab['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background.tempbg')['requires']('impact.entity','impact.game')['defines'](function(){
EntityTempBackGround=ig['Entity']['extend']({
'size':{
'x':0x98,'y':0x25
},'nameTag':'b','zIndex':-0x1,'maxVel':{
'x':0x3e8,'y':0x3e8
},'animSheet':new ig['AnimationSheet']('media/graphics/backgrounds/desktop/background.png',0x21c,0x3c0),'init':function(_0xd10130,_0x1055e6,_0x1fd347){
this['parent'](_0xd10130,_0x1055e6,_0x1fd347);
this['initbackground'](ig['game']['mainmenu']['rStage']);
ig['game']['tempbackground']=this;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'initbackground':function(_0x3bdbe0){
this['addAnim']('background1',0x1,[_0x3bdbe0]);
this['addAnim']('background2',0x1,[_0x3bdbe0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-sound-test')['requires']('impact.entity')['defines'](function(){
EntityButtonS=ig['Entity']['extend']({
'size':{
'x':0xb5,'y':0x23
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','isOn':!0x0,'button':null,'on':new ig['Image']('media/graphics/game/ui/settings/sound-on.png'),'off':new ig['Image']('media/graphics/game/ui/settings/sound-off.png'),'init':function(_0x5036ef,_0x10109,_0x5b7686){
this['parent'](_0x5036ef,_0x10109,_0x5b7686);
this['getStatus']();

},'getStatus':function(){
this['button']=(this['isOn']=ig['game']['load']('soundAudio'))?this['on']:this['off'];

},'setStatus':function(){
this['button']=this['isOn']?this['on']:this['off'];

},'callback':function(){
this['isOn']?ig['soundHandler']['unmuteSFX']():ig['soundHandler']['muteSFX']();
ig['game']['save']('soundAudio',this['isOn']);

},'update':function(){
this['parent']();

},'clicked':function(){
this['isOn']=!this['isOn'];
this['setStatus']();
this['callback']();
console['log']('isOn\x20status\x20:\x20'+this['isOn']);

},'released':function(){

},'draw':function(){
this['parent']();
var _0x2b84e6=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:this['clicking']=!0x1);
_0x2b84e6['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.plain')['requires']('impact.entity')['defines'](function(){
EntityPlain=ig['Entity']['extend']({
'sc':0x1,'sheetX':0x1,'sheetY':0x1,'gravityFactor':0x0,'clearColor':null,'tweening':!0x1,'soloLayer':!0x1,'targetPointIndex':0x0,'layerIndex':0x0,'which':0x0,'size':{
'x':0x32,'y':0x32
},'halfSize':{
'x':0x32,'y':0x32
},'oriPos':{
'x':0x0,'y':0x0
},'center':{
'x':0x0,'y':0x0
},'ctxRef':null,'angle':0x0,'zIndex':0x1,'editable':!0x1,'zIndex':0x5,'halfWidth':0x10e,'halfHeight':0x1e0,'init':function(_0x3bc419,_0x2f28c9,_0x1b2e7f){
var _0x2c0acf=this['preStat'](_0x3bc419,_0x2f28c9,_0x1b2e7f);
_0x2c0acf&&(_0x3bc419=_0x2c0acf['x'],_0x2f28c9=_0x2c0acf['y']);
this['parent'](_0x3bc419,_0x2f28c9,_0x1b2e7f);
this['postStat'](_0x3bc419,_0x2f28c9,_0x1b2e7f);

},'starPattern':function(_0x3fe0ef,_0x55d787,_0x280cf6,_0x56ca57,_0x548317){
this['drawShape'](_0x3fe0ef,_0x55d787,_0x280cf6,_0x56ca57,_0x548317,this['starShape']);

},'drawShape':function(_0x3bb261,_0x14c09b,_0x353d39,_0x56b6fc,_0x1adf65,_0x3e7109){
_0x3bb261['save']();
this['translate'](_0x14c09b,_0x353d39);
_0x3bb261['rotate'](_0x1adf65);
_0x14c09b=0.5*-_0x56b6fc;
_0x353d39=0.5*-_0x56b6fc;
_0x3bb261['beginPath']();
for(_0x1adf65=0x0;
_0x1adf65<_0x3e7109['length'];
_0x1adf65++)0x0==_0x1adf65?_0x3bb261['moveTo'](Math['floor'](_0x14c09b+_0x3e7109[_0x1adf65][0x0]*_0x56b6fc),Math['floor'](_0x353d39+_0x3e7109[_0x1adf65][0x1]*_0x56b6fc)):_0x3bb261['lineTo'](Math['floor'](_0x14c09b+_0x3e7109[_0x1adf65][0x0]*_0x56b6fc),Math['floor'](_0x353d39+_0x3e7109[_0x1adf65][0x1]*_0x56b6fc));
_0x3bb261['fill']();
_0x3bb261['closePath']();
_0x3bb261['restore']();

},'preStat':function(_0x171c79,_0x24275b,_0x48cdcf){
ig['merge'](this,_0x48cdcf);
this['im']&&(this['size']['x']=this['im']['width']/this['sheetX'],this['size']['y']=this['im']['height']/this['sheetY']);
!0x0==_0x48cdcf['centerize']&&(_0x171c79-=0.5*this['size']['x'],_0x24275b-=0.5*this['size']['y']);
_0x48cdcf['rot']&&(this['angle']=_0x48cdcf['rot']/0xb4*Math['PI']);
!0x0==this['editable']&&(this['im']&&(void 0x0==_0x48cdcf['size']&&(_0x48cdcf['size']={

}),_0x48cdcf['size']['x']=this['im']['width']/this['sheetX'],_0x48cdcf['size']['y']=this['im']['height']/this['sheetY'],this['size']['x']=this['im']['width']/this['sheetX'],this['size']['y']=this['im']['height']/this['sheetY'],this['pos']['x']=_0x171c79,this['pos']['y']=_0x24275b),ig['global']['wm']?this['convertToPointFormat'](this,_0x48cdcf):this['convertToBox2DFormat'](this,_0x48cdcf));
return{
'x':_0x171c79,'y':_0x24275b
};

},'postStat':function(_0x47d4b8,_0x1f8f00){
!0x0==this['editable']&&(this['getBorder'](),this['oriPos']['x']=_0x47d4b8,this['oriPos']['y']=_0x1f8f00);
this['ctx']=ig['system']['context'];

},'ReportFixture':function(_0x310e35){
this['mouseBody']=_0x310e35['body'];

},'getBodyAt':function(_0x3641fc,_0x78cdde){
new b2Vec2(_0x3641fc,_0x78cdde);
var _0x49adfa=new b2AABB();
_0x49adfa['lowerBound']['Set'](_0x3641fc-0.001,_0x78cdde-0.001);
_0x49adfa['upperBound']['Set'](_0x3641fc+0.001,_0x78cdde+0.001);
return ig['world']['QueryAABB'](this,_0x49adfa);

},'convertToBox2DFormat':function(_0x294bd2,_0x43b75b){
if(!0x1!=this['editable']){
this['vertices']=[];
this['convertToPointFormat'](this,_0x43b75b);
this['getBorder']();
this['center']={
'x':Math['floor'](this['pos']['x']+0.5*this['size']['x']),'y':Math['floor'](this['pos']['y']+0.5*this['size']['y'])
};
for(var _0x239847=0x0;
_0x239847<this['points']['length'];
_0x239847++){
var _0x1fc7c7=this['points'][_0x239847];
this['vertices'][_0x239847]=[];
for(var _0x30aed5=0x0;
_0x30aed5<_0x1fc7c7['length'];
_0x30aed5++){
var _0x2a35c5=_0x1fc7c7[_0x30aed5];
this['vertices'][_0x239847]['push']({
'x':(_0x2a35c5['x']-this['center']['x'])*Box2D['SCALE']*this['sc'],'y':(_0x2a35c5['y']-this['center']['y'])*Box2D['SCALE']*this['sc']
});

}
}
}
},'convertToPointFormat':function(_0x33399d,_0x2310fd){
if(!0x1!=this['editable']&&(this['getBorder'](),_0x2310fd['wmPoints'])){
for(var _0x135a31=_0x2310fd['wmPoints']+'';
-0x1<_0x135a31['indexOf']('\x27');
)_0x135a31=_0x135a31['replace']('\x27','\x22');
_0x33399d['points']=JSON['parse'](_0x135a31);

}
},'convertToWmFormat':function(_0x1c6c43,_0x591d28){
if(_0x591d28){
for(_0x1c6c43['_wmSettings']['wmPoints']=JSON['stringify'](_0x591d28);
-0x1<_0x1c6c43['_wmSettings']['wmPoints']['indexOf']('\x22');
)_0x1c6c43['_wmSettings']['wmPoints']=_0x1c6c43['_wmSettings']['wmPoints']['replace']('\x22','\x27');
ig['game']['entities']['loadEntitySettings']();

}
},'checkTutorial':function(_0x54e4c3){
!ig['global']['wm']&&!0x1==ig['game']['sessionData']['tutorial'][_0x54e4c3]&&(ig['game']['sessionData']['tutorial'][_0x54e4c3]=!0x0,ig['game']['saveAll'](),this['showTut']=_0x54e4c3,ig['game']['showTut']=!0x0);

},'getBorder':function(_0x41041e,_0x150024,_0x570b24){
if(this['im'])_0x41041e&&_0x150024&&(this['pos']['x']=_0x41041e,this['pos']['y']=_0x150024,this['oriPos']['x']=_0x41041e,this['oriPos']['y']=_0x150024),this['size']['x']=this['im']['width']/this['sheetX'],this['size']['y']=this['im']['height']/this['sheetY'],this['_wmSettings']&&(this['_wmSettings']['size']={
'x':this['size']['x'],'y':this['size']['y']
}),_0x570b24&&(_0x570b24['size']={
'x':this['size']['x'],'y':this['size']['y']
});
else if(0x0==this['points']['length'])this['size']['x']=0x32,this['size']['y']=0x32;
else{
_0x41041e=0x3c0;
_0x150024=0x0;
for(var _0x7c823a=0x21c,_0x2459c7=0x0,_0x982355=0x0;
_0x982355<this['points']['length'];
_0x982355++){
var _0x43304a=this['points'][_0x982355];
if(_0x43304a)for(var _0x3d6920=0x0;
_0x3d6920<_0x43304a['length'];
_0x3d6920++){
var _0x4a07db=this['points'][_0x982355][_0x3d6920];
_0x4a07db['x']<_0x41041e&&(_0x41041e=Math['floor'](_0x4a07db['x']));
_0x4a07db['x']>_0x150024&&(_0x150024=Math['floor'](_0x4a07db['x']));
_0x4a07db['y']<_0x7c823a&&(_0x7c823a=Math['floor'](_0x4a07db['y']));
_0x4a07db['y']>_0x2459c7&&(_0x2459c7=Math['floor'](_0x4a07db['y']));

}
}this['pos']['x']=_0x41041e;
this['size']['x']=_0x150024-_0x41041e;
this['pos']['y']=_0x7c823a;
this['size']['y']=_0x2459c7-_0x7c823a;
this['_wmSettings']&&(this['_wmSettings']['size']={
'x':this['size']['x'],'y':this['size']['y']
});
_0x570b24&&(_0x570b24['size']={
'x':this['size']['x'],'y':this['size']['y']
});

}
},'rotatePoint':function(_0x3b4469,_0x2dcd6c,_0x4c82fd,_0x15e936,_0x203ed7){
var _0x800f49=_0x203ed7*Math['PI']/0xb4;
Math['sqrt'](_0x4c82fd*_0x4c82fd+_0x15e936*_0x15e936);
_0x203ed7=Math['cos'](_0x800f49);
_0x800f49=Math['sin'](_0x800f49);
return{
'x':_0x4c82fd*_0x203ed7-_0x15e936*_0x800f49+_0x3b4469,'y':_0x4c82fd*_0x800f49+_0x15e936*_0x203ed7+_0x2dcd6c
};

},'wmClick':function(){
if(!0x1!=this['editable']){
this['holder']={
'x':ig['game']['entities']['selector']['pos']['x']+0x0,'y':ig['game']['entities']['selector']['pos']['y']+0x0,'points':[]
};
this['holder']['points']=this['deepCopy'](this['points']);
var _0x127a7b=this['targetPointIndex']+0x0;
ig['game']['editor']['target']=this;
var _0x5d2241=ig['game']['editor']['getPoint']();
_0x5d2241&&(this['layerIndex']=_0x5d2241['layer'],this['targetPointIndex']=_0x5d2241['index']);
'rect'!=ig['game']['editor']['editMode']&&(void 0x0==this['targetPointIndex']?(this['targetPointIndex']=this['points'][this['layerIndex']]['length']-0x1,ig['game']['editor']['setModeIndex'](0x0)):'vertices'!=ig['game']['editor']['editMode']||_0x127a7b!=this['targetPointIndex']?ig['game']['editor']['setMode']('vertices'):ig['game']['editor']['setModeIndex'](0x0));

}
},'moveTo':function(_0x43725b,_0x140d28){
this['ctx']['moveTo']((_0x43725b-ig['game']['screen']['x'])*ig['system']['scale'],(_0x140d28-ig['game']['screen']['y'])*ig['system']['scale']);

},'lineTo':function(_0x3c475f,_0x353363){
this['ctx']['lineTo']((_0x3c475f-ig['game']['screen']['x'])*ig['system']['scale'],(_0x353363-ig['game']['screen']['y'])*ig['system']['scale']);

},'arc':function(_0x9538c4,_0x559edd,_0xe188da,_0x326a6f,_0x730957){
this['ctx']['arc']((_0x9538c4-ig['game']['screen']['x'])*ig['system']['scale'],(_0x559edd-ig['game']['screen']['y'])*ig['system']['scale'],_0xe188da*ig['system']['scale'],_0x326a6f,_0x730957);

},'bezierCurveTo':function(_0x1a703d,_0x8688c7,_0x59470f,_0x48cd1b,_0x104ac0,_0x426a29,_0x1d47ee){
void 0x0==_0x1d47ee&&(_0x1d47ee=this['ctx']);
var _0x4e0bfa=ig['game']['screen']['x'],_0x4d9f91=ig['game']['screen']['y'],_0x3cd77d=ig['system']['scale'];
_0x1d47ee['bezierCurveTo']((_0x1a703d-_0x4e0bfa)*_0x3cd77d,(_0x8688c7-_0x4d9f91)*_0x3cd77d,(_0x59470f-_0x4e0bfa)*_0x3cd77d,(_0x48cd1b-_0x4d9f91)*_0x3cd77d,(_0x104ac0-_0x4e0bfa)*_0x3cd77d,(_0x426a29-_0x4d9f91)*_0x3cd77d);

},'quadraticCurveTo':function(_0x4d6a60,_0x33ae50,_0x24836f,_0x950e15,_0x434b6b){
void 0x0==_0x434b6b&&(_0x434b6b=this['ctx']);
var _0x3ed94e=ig['game']['screen']['x'],_0x16fcf2=ig['game']['screen']['y'],_0xa9aa70=ig['system']['scale'];
_0x434b6b['quadraticCurveTo']((_0x4d6a60-_0x3ed94e)*_0xa9aa70,(_0x33ae50-_0x16fcf2)*_0xa9aa70,(_0x24836f-_0x3ed94e)*_0xa9aa70,(_0x950e15-_0x16fcf2)*_0xa9aa70);

},'circle':function(_0x4ae48b,_0x4d2774,_0x45b8f5){
this['arc'](_0x4ae48b,_0x4d2774,_0x45b8f5,0x0,0x2*Math['PI']);

},'strokeRect':function(_0xdabd68,_0x44a061,_0x48fb90,_0x383611){
this['ctx']['strokeRect']((_0xdabd68-ig['game']['screen']['x'])*ig['system']['scale'],(_0x44a061-ig['game']['screen']['y'])*ig['system']['scale'],_0x48fb90*ig['system']['scale'],_0x383611*ig['system']['scale']);

},'fillRect':function(_0x2f38d2,_0x38d53e,_0x2cfddc,_0x269c66){
this['ctx']['fillRect']((_0x2f38d2-ig['game']['screen']['x'])*ig['system']['scale'],(_0x38d53e-ig['game']['screen']['y'])*ig['system']['scale'],_0x2cfddc*ig['system']['scale'],_0x269c66*ig['system']['scale']);

},'drawImage':function(_0x46d9c0,_0x39d0b7,_0x2cb654,_0x3f0544,_0x61f11,_0x3daf4c,_0x32770b,_0x2450d8,_0x3791aa){
this['ctx']['drawImage'](_0x46d9c0['data'],_0x39d0b7*ig['system']['scale'],_0x2cb654*ig['system']['scale'],_0x3f0544*ig['system']['scale'],_0x61f11*ig['system']['scale'],_0x3daf4c*ig['system']['scale'],_0x32770b*ig['system']['scale'],_0x2450d8*ig['system']['scale'],_0x3791aa*ig['system']['scale']);

},'translate':function(_0x134eca,_0xaecdaa){
this['ctx']['translate']((_0x134eca-ig['game']['screen']['x'])*ig['system']['scale'],(_0xaecdaa-ig['game']['screen']['y'])*ig['system']['scale']);

},'wmMovePoint':function(){
!0x1!=this['editable']&&ig['game']['editor']['target']==this&&'vertices'==ig['game']['editor']['editMode']&&(this['points'][this['layerIndex']]&&this['points'][this['layerIndex']][this['targetPointIndex']]&&(this['points'][this['layerIndex']][this['targetPointIndex']]['x']=this['pos']['x'],this['points'][this['layerIndex']][this['targetPointIndex']]['y']=this['pos']['y']),this['convertToWmFormat'](this,this['points']));

},'wmDrag':function(){
if(!0x1!=this['editable']){
var _0x390d9=ig['input']['mouse']['x']+ig['game']['screen']['x']-this['holder']['x'],_0xfd9713=ig['input']['mouse']['y']+ig['game']['screen']['y']-this['holder']['y'];
'vertices'==ig['game']['editor']['editMode']&&this['wmMovePoint']();
'rect'==ig['game']['editor']['editMode']&&this['wmMoveRect'](_0x390d9,_0xfd9713);
this['convertToWmFormat'](this,this['points']);

}
},'drawSelectorPoints':function(_0x3cec75){
var _0x15e2eb=this['points'][_0x3cec75];
if(_0x15e2eb)for(var _0x4ae4fa=0x0;
_0x4ae4fa<_0x15e2eb['length'];
_0x4ae4fa++){
var _0x1c3884=this['points'][_0x3cec75][_0x4ae4fa];
ig['game']['editor']['target']==this?_0x4ae4fa==this['targetPointIndex']&&_0x3cec75==this['layerIndex']?(this['ctx']['fillStyle']='lime',this['ctx']['strokeStyle']='lime'):_0x3cec75==this['layerIndex']?(this['ctx']['fillStyle']='cyan',this['ctx']['strokeStyle']='cyan'):(this['ctx']['fillStyle']='yellow',this['ctx']['strokeStyle']='yellow'):(this['ctx']['fillStyle']='white',this['ctx']['strokeStyle']='white');
this['fillRect'](_0x1c3884['x']-0x2,_0x1c3884['y']-0x2,0x4,0x4);
this['strokeRect'](_0x1c3884['x']-0x5,_0x1c3884['y']-0x5,0xa,0xa);

}
},'drawEditorLines':function(_0x58ca26){
var _0x57c47e=this['points'][_0x58ca26];
if(_0x57c47e&&0x1<_0x57c47e['length']){
for(var _0x151a25=0x0;
_0x151a25<_0x57c47e['length'];
_0x151a25++){
var _0x2b6c69=_0x57c47e[_0x151a25];
0x0==_0x151a25?this['moveTo'](_0x2b6c69['x'],_0x2b6c69['y']):this['lineTo'](_0x2b6c69['x'],_0x2b6c69['y']);

}_0x58ca26==this['layerIndex']?(this['ctx']['fillStyle']='cyan',this['ctx']['strokeStyle']='cyan'):(this['ctx']['fillStyle']='yellow',this['ctx']['strokeStyle']='yellow');
this['ctx']['closePath']();
this['ctx']['stroke']();

}
},'drawEditorPoints':function(){
if(!0x1!=this['editable']){
this['ctx']['save']();
if(ig['game']['editor']&&ig['game']['editor']['target']==this)if(!0x0==this['soloLayer']){
var _0x2fddd=this['layerIndex'];
this['drawSelectorPoints'](_0x2fddd);

}else for(_0x2fddd=0x0;
_0x2fddd<this['points']['length'];
_0x2fddd++)this['drawSelectorPoints'](_0x2fddd);
this['ctx']['beginPath']();
if(!0x0==this['soloLayer'])_0x2fddd=this['layerIndex'],this['drawEditorLines'](_0x2fddd);
else for(_0x2fddd=0x0;
_0x2fddd<this['points']['length'];
_0x2fddd++)this['drawEditorLines'](_0x2fddd);
this['ctx']['fillStyle']='white';
this['ctx']['strokeStyle']='white';
this['strokeRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
this['center']['x']=this['pos']['x']+0.5*this['size']['x'];
this['center']['y']=this['pos']['y']+0.5*this['size']['y'];
this['ctx']['fillStyle']='hotpink';
this['ctx']['strokeStyle']='hotpink';
this['fillRect'](this['center']['x']-0x2,this['center']['y']-0x2,0x4,0x4);
this['strokeRect'](this['center']['x']-0xa,this['center']['y']-0xa,0x14,0x14);
this['textDraw']({
'tx':this['layerIndex'],'px':0x14*ig['system']['scale'],'x':(this['center']['x']-ig['game']['screen']['x'])*ig['system']['scale'],'y':(this['center']['y']-ig['game']['screen']['y'])*ig['system']['scale'],'col':'white'
});
this['ctx']['restore']();

}
},'wmMoveRect':function(_0x1c6bc3,_0x5774d7){
if(ig['game']['entities']['selectedEntity']==this&&ig['game']['editor']['target']==this&&'rect'==ig['game']['editor']['editMode']&&this['holder']['x']&&this['holder']['y'])for(var _0x3a2602=0x0;
_0x3a2602<this['points']['length'];
_0x3a2602++){
var _0x5ce6da=this['points'][_0x3a2602];
if(_0x5ce6da)for(var _0x26a092=0x0;
_0x26a092<_0x5ce6da['length'];
_0x26a092++){
var _0x26d006=_0x5ce6da[_0x26a092];
_0x26d006['x']=this['holder']['points'][_0x3a2602][_0x26a092]['x']+_0x1c6bc3;
_0x26d006['y']=this['holder']['points'][_0x3a2602][_0x26a092]['y']+_0x5774d7;

}
}this['oriPos']['x']=this['pos']['x'];
this['oriPos']['y']=this['pos']['y'];

},'aabbCheck':function(_0xabd9b4,_0x46ec27){
void 0x0==_0x46ec27['w']&&(_0x46ec27['w']=0x2);
void 0x0==_0x46ec27['h']&&(_0x46ec27['h']=0x2);
return _0xabd9b4['x']+_0xabd9b4['w']>_0x46ec27['x']&&_0xabd9b4['x']<_0x46ec27['x']+_0x46ec27['w']&&_0xabd9b4['y']+_0xabd9b4['h']>_0x46ec27['y']&&_0xabd9b4['y']<_0x46ec27['y']+_0x46ec27['h']?!0x0:!0x1;

},'pointCheck':function(_0x2f1059,_0x17bc39){
return _0x2f1059['x']>=_0x17bc39['pos']['x']&&_0x2f1059['x']<=_0x17bc39['pos']['x']+_0x17bc39['size']['x']&&_0x2f1059['y']>=_0x17bc39['pos']['y']&&_0x2f1059['y']<=_0x17bc39['pos']['y']+_0x17bc39['size']['y']?!0x0:!0x1;

},'drawTutorial':function(_0x37d8f9,_0x493b84,_0x1a2f8e,_0x2813d9,_0x3184e4){
if(!ig['global']['wm']&&!0x1!=ig['game']['showTut']){
var _0x55e504=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
_0x2813d9=0x17;
if(!ig['global']['wm']&&null!=this['showTut']){
this['textSet'](_0x2813d9);
var _0x50e72b=0.95*this['ctx']['measureText']('WW')['width'];
_0x37d8f9=_STRINGS['Tutorial'][_0x37d8f9];
_0x37d8f9=_0x37d8f9['desktop']?ig['ua']['mobile']?_0x37d8f9['mobile']['split']('\x0a'):_0x37d8f9['desktop']['split']('\x0a'):_0x37d8f9['split']('\x0a');
for(var _0x9e12cf=0x0;
_0x9e12cf<_0x37d8f9['length'];
_0x9e12cf++)this['textDraw']({
'tx':_0x37d8f9[_0x9e12cf],'x':_0x493b84,'y':_0x1a2f8e+_0x9e12cf*_0x50e72b,'align':_0x3184e4,'col':'#fff22f','stroke':!0x0,'alp':_0x55e504['tutAlp'],'strokeAlp':_0x55e504['tutAlp'],'strokeColour':'#7c2620','strokeLine':0x6,'px':_0x2813d9
});

}
}
},'checkDirection':function(_0x3110ec,_0x32cb04){
var _0x298f23={
'x':0x0,'y':0x0
},_0x1591ac=this['vec'](_0x298f23,_0x32cb04),_0x298f23=this['vec'](_0x298f23,{
'x':_0x3110ec['x'],'y':_0x3110ec['y']
});
return this['dot'](this['normalize'](_0x1591ac),this['normalize'](_0x298f23));

},'placeEvenly':function(_0x93e350,_0x44ba19,_0x18ff0d,_0x454bb8,_0xbb0d7b){
var _0x4c9803=_0x44ba19+_0x44ba19*_0x18ff0d;
return _0x93e350-0.5*(_0x4c9803*_0x454bb8-_0x44ba19*_0x18ff0d)+_0xbb0d7b*_0x4c9803;

},'createRotateJoint':function(_0x39c804,_0x5f2092,_0x4dc942){
var _0x266409=new b2RevoluteJointDef();
_0x266409['bodyA']=this['body'];
_0x266409['bodyB']=_0x39c804['body'];
_0x266409['collideConnected']=!0x1;
_0x5f2092&&(_0x266409['localAnchorA']=new b2Vec2(_0x5f2092['x'],_0x5f2092['y']));
_0x4dc942&&(_0x266409['localAnchorB']=new b2Vec2(_0x4dc942['x'],_0x4dc942['y']));
_0x266409['referenceAngle']=0x0;
return ig['world']['CreateJoint'](_0x266409);

},'createRotateJoint2':function(_0x386eef,_0x3e8b5c,_0x1ffc40,_0x2e36b1){
_0x3e8b5c=new b2RevoluteJointDef();
_0x3e8b5c['collideConnected']=!0x1;
_0x3e8b5c['bodyA']=_0x386eef['body'];
_0x3e8b5c['bodyB']=this['body'];
_0x3e8b5c['localAnchorA']=new b2Vec2(0x0,0x0);
_0x3e8b5c['localAnchorB']=new b2Vec2(0x0,0x0);
_0x1ffc40&&(_0x3e8b5c['localAnchorA']=new b2Vec2(_0x1ffc40['x'],_0x1ffc40['y']));
_0x2e36b1&&(_0x3e8b5c['localAnchorB']=new b2Vec2(_0x2e36b1['x'],_0x2e36b1['y']));
return ig['world']['CreateJoint'](_0x3e8b5c);

},'createMotorRotateJoint':function(_0x573185,_0x1b7bee,_0x1e613c,_0x24c096){
var _0x5a5609=new b2RevoluteJointDef();
_0x5a5609['collideConnected']=!0x1;
_0x5a5609['bodyA']=_0x573185['body'];
_0x5a5609['bodyB']=this['body'];
_0x5a5609['localAnchorA']=new b2Vec2(0x0,0x0);
_0x5a5609['localAnchorB']=new b2Vec2(0x0,0x0);
_0x1e613c&&(_0x5a5609['localAnchorA']=new b2Vec2(_0x1e613c['x'],_0x1e613c['y']));
_0x24c096&&(_0x5a5609['localAnchorB']=new b2Vec2(_0x24c096['x'],_0x24c096['y']));
_0x5a5609['motorSpeed']=_0x1b7bee;
_0x5a5609['maxMotorTorque']=0x9184e72a000;
_0x5a5609['enableMotor']=!0x0;
return ig['world']['CreateJoint'](_0x5a5609);

},'getCenter':function(){
null==this['center']&&(this['center']={

});
this['center']['x']=this['pos']['x']+0.5*this['size']['x'];
this['center']['y']=this['pos']['y']+0.5*this['size']['y'];
return this['center'];

},'checkLastFrame':function(_0x45bb5f,_0x3f9a6d){
void 0x0==_0x3f9a6d&&(_0x3f9a6d=0x1);
return this['currentAnim']===this['anims'][_0x45bb5f]&&this['currentAnim']['frame']==this['anims'][_0x45bb5f]['sequence']['length']-_0x3f9a6d?!0x0:!0x1;

},'checkFlip':function(){
this['flip']!=this['currentAnim']['flip']['x']&&(this['currentAnim']['flip']['x']=this['flip']);

},'move':function(){
if(this['targetX'])if(this['targetPos']['x']!=Math['round'](this['pos']['x'])||this['targetPos']['y']!=Math['round'](this['pos']['y'])){
var _0x151350=this['targetPos']['x']-this['pos']['x'],_0xc9c98a=this['targetPos']['y']-this['pos']['y'];
Math['abs'](_0x151350)>this['maxSpeed']&&(_0x151350=_0x151350/Math['abs'](_0x151350)*this['maxSpeed']);
Math['abs'](_0xc9c98a)>this['maxSpeed']&&(_0xc9c98a=_0xc9c98a/Math['abs'](_0xc9c98a)*this['maxSpeed']);
this['pos']['x']+=_0x151350;
this['pos']['y']+=_0xc9c98a;

}else this['toggleTarget']();

},'setHitArea':function(){
this['hitArea']={

};
this['hitArea']['w']=(this['hitAreaPercent']['maxX']-this['hitAreaPercent']['minX'])*this['size']['x'];
this['hitArea']['h']=(this['hitAreaPercent']['maxY']-this['hitAreaPercent']['minY'])*this['size']['y'];
this['hitArea']['minY']=this['hitAreaPercent']['minY']*this['size']['y'];
this['hitArea']['maxY']=this['hitAreaPercent']['maxY']*this['size']['y'];
!0x0==this['flip']?(this['hitArea']['minX']=this['hitAreaPercent']['minX']*this['size']['x'],this['hitArea']['maxX']=this['hitAreaPercent']['maxX']*this['size']['x']):(this['hitArea']['minX']=(0x1-this['hitAreaPercent']['maxX'])*this['size']['x'],this['hitArea']['maxX']=(0x1-this['hitAreaPercent']['minX'])*this['size']['x']);

},'drawLine':function(_0x269cda,_0x2c6c29,_0x13711b){
void 0x0==_0x13711b&&(_0x13711b='pink');
this['ctx']['save']();
this['ctx']['strokeStyle']=_0x13711b;
this['ctx']['lineWidth']=0x3;
this['ctx']['beginPath']();
this['ctx']['moveTo'](_0x269cda['x'],_0x269cda['y']);
this['ctx']['lineTo'](_0x2c6c29['x'],_0x2c6c29['y']);
this['ctx']['stroke']();
this['ctx']['restore']();

},'update':function(){
ig['global']['wm']||(this['parent'](),this['getCenter']());

},'normalize':function(_0x53d18f){
var _0x174a00=this['mag'](_0x53d18f);
return{
'x':_0x53d18f['x']/_0x174a00,'y':_0x53d18f['y']/_0x174a00
};

},'getLineWidth':function(_0x417830,_0x206964){
var _0x93d4c1=this['vec'](_0x417830,_0x206964);
return this['mag'](_0x93d4c1);

},'getLine':function(){
this['getCenter']();
this['startPoint']={
'x':this['center']['x']+0.5*Math['cos'](this['currentAnim']['angle']+0.5*Math['PI'])*this['size']['y'],'y':this['center']['y']+0.5*Math['sin'](this['currentAnim']['angle']+0.5*Math['PI'])*this['size']['y']
};
this['endPoint']={
'x':this['center']['x']+0.5*Math['cos'](this['currentAnim']['angle']+1.5*Math['PI'])*this['size']['y'],'y':this['center']['y']+0.5*Math['sin'](this['currentAnim']['angle']+1.5*Math['PI'])*this['size']['y']
};
this['lineWidth']=this['getLineWidth'](this['startPoint'],this['endPoint']);
this['lineVector']=this['vec'](this['startPoint'],this['endPoint']);

},'closestPointOnLine':function(_0x7273e,_0x4a9979,_0x2c7ce0){
_0x2c7ce0={
'x':_0x2c7ce0['x']-_0x7273e['x'],'y':_0x2c7ce0['y']-_0x7273e['y']
};
_0x4a9979={
'x':_0x4a9979['x']-_0x7273e['x'],'y':_0x4a9979['y']-_0x7273e['y']
};
return{
'x':_0x7273e['x']+this['dot'](_0x2c7ce0,_0x4a9979)/this['dot'](_0x4a9979,_0x4a9979)*_0x4a9979['x'],'y':_0x7273e['y']+this['dot'](_0x2c7ce0,_0x4a9979)/this['dot'](_0x4a9979,_0x4a9979)*_0x4a9979['y']
};

},'offsetRotatePoint':function(_0x12bd8b,_0x5de89a,_0x2ef05e,_0x33f880){
var _0x23857e=_0x5de89a['x']-_0x12bd8b['x'],_0x5d01a4=_0x5de89a['y']-_0x12bd8b['y'];
_0x5de89a=this['dist'](_0x12bd8b,_0x5de89a);
_0x2ef05e/=_0x5de89a;
_0x33f880=this['rotateVector']({
'x':_0x23857e*_0x2ef05e,'y':_0x5d01a4*_0x2ef05e
},_0x33f880);
return{
'x':_0x12bd8b['x']+_0x33f880['x'],'y':_0x12bd8b['y']+_0x33f880['y']
};

},'getLinePercent':function(_0x29bac9,_0x49bf5c,_0x4e8a97){
return{
'x':_0x29bac9['x']+(_0x49bf5c['x']-_0x29bac9['x'])*_0x4e8a97,'y':_0x29bac9['y']+(_0x49bf5c['y']-_0x29bac9['y'])*_0x4e8a97
};

},'project':function(_0x26d962,_0x464455,_0x13b320){
var _0x49e90d=_0x13b320['x']-_0x464455['x'],_0x33bcde=_0x13b320['y']-_0x464455['y'],_0x14fc3b=(_0x26d962['x']-_0x464455['x'])*_0x49e90d+(_0x26d962['y']-_0x464455['y'])*_0x33bcde,_0x54968f=_0x14fc3b/(_0x49e90d*_0x49e90d+_0x33bcde*_0x33bcde),_0x14fc3b=(_0x13b320['x']-_0x464455['x'])*(_0x26d962['y']-_0x464455['y'])-(_0x13b320['y']-_0x464455['y'])*(_0x26d962['x']-_0x464455['x']);
return{
'point':{
'x':_0x464455['x']+_0x49e90d*_0x54968f,'y':_0x464455['y']+_0x33bcde*_0x54968f
},'left':0x1>_0x14fc3b,'dot':_0x14fc3b,'t':_0x54968f
};

},'rotateVector':function(_0x1a5850,_0x35b5c8){
var _0x1647ea=Math['cos'](_0x35b5c8),_0x40eb60=Math['sin'](_0x35b5c8);
return{
'x':_0x1a5850['x']*_0x1647ea-_0x1a5850['y']*_0x40eb60,'y':_0x1a5850['x']*_0x40eb60+_0x1a5850['y']*_0x1647ea
};

},'dist':function(_0x372770,_0x115776){
var _0x59578f=_0x372770['x']-_0x115776['x'],_0x2c4b22=_0x372770['y']-_0x115776['y'];
return Math['sqrt'](_0x59578f*_0x59578f+_0x2c4b22*_0x2c4b22);

},'getTargetPercent':function(_0xe25f67,_0x227d2d){
return _0x227d2d/_0xe25f67;

},'mag':function(_0x111610){
return Math['sqrt'](_0x111610['x']*_0x111610['x']+_0x111610['y']*_0x111610['y']);

},'vec':function(_0x1a56fc,_0x241ea1){
return{
'x':_0x241ea1['x']-_0x1a56fc['x'],'y':_0x241ea1['y']-_0x1a56fc['y']
};

},'dot':function(_0x31a74f,_0x3eb4d5){
return _0x31a74f['x']*_0x3eb4d5['x']+_0x31a74f['y']*_0x3eb4d5['y'];

},'deepCopy':function(_0x14ad3f){
return JSON['parse'](JSON['stringify'](_0x14ad3f));

},'soundCheck':function(_0x3e93be){
if(0xb!=ig['soundHandler']['ie']&&ig['soundHandler']['sfxPlayer']['soundList'][_0x3e93be])try{
return ig['soundHandler']['sfxPlayer']['soundList'][_0x3e93be]['_sounds'][0x0]['_ended'];

}catch(_0xe20015){
console['log'](_0xe20015);

}
},'sounder':function(_0x58eb63){
if(0xb!=ig['soundHandler']['ie'])try{
ig['soundHandler']['sfxPlayer']['play'](_0x58eb63);

}catch(_0x31ab7c){

}
},'stopSound':function(_0x173676){
if(0xb!=ig['soundHandler']['ie'])try{
ig['soundHandler']['sfxPlayer']['stop'](_0x173676);

}catch(_0x512803){
console['log'](_0x512803);

}
},'setSheet':function(){
this['animSheet']=new ig['AnimationSheet'](this['im']['path'],this['im']['width']/this['sheetX'],this['im']['height']/this['sheetY']);

},'setIdle':function(){
this['animSheet']=new ig['AnimationSheet'](this['im']['path'],this['im']['width']/this['sheetX'],this['im']['height']/this['sheetY']);
this['addAnim']('idle',0.03,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'abCheck':function(_0x590d45){
var _0x4d4243=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
return _0x4d4243['pos']['x']>_0x590d45['pos']['x']&&_0x4d4243['pos']['y']>_0x590d45['pos']['y']&&_0x4d4243['pos']['x']<_0x590d45['pos']['x']+_0x590d45['size']['x']&&_0x4d4243['pos']['y']<_0x590d45['pos']['y']+_0x590d45['size']['y']?!0x0:!0x1;

},'setSize':function(){
this['size']['x']=this['im']['width']/this['sheetX'];
this['size']['y']=this['im']['height']/this['sheetY'];
this['halfSize']['x']=0.5*this['size']['x'];
this['halfSize']['y']=0.5*this['size']['y'];

},'setAnim':function(){
var _0x13fddb=0x0,_0x2203ce;
for(_0x2203ce in this['sheets']){
var _0x305fa2=this['sheets'][_0x2203ce];
_0x305fa2['startFrame']=_0x13fddb;
null==_0x305fa2['time']&&(_0x305fa2['time']=0.05);
null==_0x305fa2['stop']&&(_0x305fa2['stop']=!0x1);
null==_0x305fa2['totalF']&&(_0x305fa2['totalF']=0x1);
for(var _0x4eca92=[],_0x5b9105=0x0;
_0x5b9105<_0x305fa2['totalF'];
_0x5b9105++)_0x4eca92['push'](_0x13fddb+_0x5b9105);
_0x13fddb+=_0x305fa2['totalF'];
this['addAnim'](_0x2203ce,_0x305fa2['time'],_0x4eca92,_0x305fa2['stop']);
!0x0==this['flip']&&(this['anims'][_0x2203ce]['flip']['x']=!0x0);
this['rot']&&(this['anims'][_0x2203ce]['angle']=this['rot']);

}
},'setSheet':function(){
this['size']['x']=this['im']['width']/this['sheetX'];
this['size']['y']=this['im']['height']/this['sheetY'];
this['animSheet']=new ig['AnimationSheet'](this['im']['path'],this['size']['x'],this['size']['y']);

},'getDistance':function(_0x2f170b,_0x27dfd6){
var _0x281418=_0x2f170b['x']-_0x27dfd6['x'],_0x343338=_0x2f170b['y']-_0x27dfd6['y'];
return Math['sqrt'](_0x281418*_0x281418+_0x343338*_0x343338);

},'getPos':function(){
console['log'](this['pointer']['pos']['x'],this['pointer']['pos']['y']);

},'setPulleyJoint':function(_0x5996ee,_0x57232e,_0x43ff40,_0x3e2f9b){
_0x43ff40=new Box2D['Common']['Math']['b2Vec2'](_0x43ff40['x'],_0x43ff40['y']);
_0x3e2f9b=new Box2D['Common']['Math']['b2Vec2'](_0x3e2f9b['x'],_0x3e2f9b['y']);
var _0x578433=new Box2D['Dynamics']['Joints']['b2PulleyJointDef']();
_0x578433['Initialize'](_0x5996ee,_0x57232e,_0x43ff40,_0x3e2f9b,_0x5996ee['GetWorldCenter'](),_0x57232e['GetWorldCenter'](),0x1);
this['world']['CreateJoint'](_0x578433);

},'posXY':function(_0x26b95e){
_0x26b95e['pos']['x']=this['pointer']['pos']['x'];
_0x26b95e['pos']['y']=this['pointer']['pos']['y'];
console['log'](this['pos']['x'],this['pos']['y']);

},'resetFrame':function(_0x4e820e){
this[_0x4e820e]['ended']=!0x1;
this[_0x4e820e]['frame']=0x0;

},'runAnim':function(_0x42f90d){
void 0x0==this[_0x42f90d]&&(this[_0x42f90d]={

});
this[_0x42f90d]['ended']=this[_0x42f90d]['ended']||!0x1;
this[_0x42f90d]['loop']=this[_0x42f90d]['loop']||!0x1;
this[_0x42f90d]['frame']=this[_0x42f90d]['frame']||0x0;
this[_0x42f90d]['frameTimer']=this[_0x42f90d]['frameTimer']||new ig['Timer']();
this[_0x42f90d]['frameTime']=this[_0x42f90d]['frameTime']||0.03;
!0x0!=this[_0x42f90d]['ended']&&(!0x1==this[_0x42f90d]['loop']&&this[_0x42f90d]['frame']==this[_0x42f90d]['frames']['length']-0x1?(this[_0x42f90d]['ended']=!0x0,this['done']&&this['done'](_0x42f90d)):0x1<this[_0x42f90d]['frames']['length']&&this[_0x42f90d]['frameTimer']['delta']()>this[_0x42f90d]['frameTime']&&(this[_0x42f90d]['frameTimer']['reset'](),this[_0x42f90d]['frame']=(this[_0x42f90d]['frame']+0x1)%this[_0x42f90d]['frames']['length']));

},'bodyFollowTween':function(){
if(!0x0==this['onTrack']){
var _0x172e31=this['body']['GetPosition']();
_0x172e31['x']=this['knotPos']['x']*Box2D['SCALE'];
_0x172e31['y']=this['knotPos']['y']*Box2D['SCALE'];
this['body']['SetTransform'](_0x172e31,this['body']['GetAngle']());
_0x172e31=this['body']['GetPosition']();
this['pos']={
'x':_0x172e31['x']/Box2D['SCALE']-this['size']['x']/0x2,'y':_0x172e31['y']/Box2D['SCALE']-this['size']['y']/0x2
};
this['angle']=this['body']['GetAngle']()['round'](0x2);

}
},'tweener':function(_0x51d6c6,_0x5e5109,_0x39acb3,_0x7026c1,_0x3931e9,_0x26e0f8){
var _0x22354a={

};
_0x22354a[_0x51d6c6]=_0x5e5109;
null==_0x3931e9&&(_0x3931e9=0x0);
null==_0x7026c1&&(_0x7026c1='none');
this['tween']('this'==_0x51d6c6?_0x5e5109:_0x22354a,_0x39acb3,{
'delay':_0x3931e9,'targ':_0x51d6c6,'seq':_0x7026c1,'onComplete':function(){
null!=_0x7026c1&&this['tweenF'](_0x7026c1,_0x51d6c6,_0x26e0f8);

}['bind'](this),'easing':ig['Tween']['Easing']['Quadratic']['EaseOut']
})['start']();

},'tweener2':function(_0x572542,_0x433ab4,_0x3b6942,_0xa9ca03,_0x484e3f){
var _0x13ea32={

};
_0x13ea32[_0x572542]=_0x433ab4;
null==_0x484e3f&&(_0x484e3f=0x0);
null==_0xa9ca03&&(_0xa9ca03='none');
this['tween']('this'==_0x572542?_0x433ab4:_0x13ea32,_0x3b6942,{
'delay':_0x484e3f,'targ':_0x572542,'seq':_0xa9ca03,'onComplete':function(){
null!=_0xa9ca03&&this['tweenF'](_0xa9ca03,_0x572542);

}['bind'](this),'easing':ig['Tween']['Easing']['Linear']['EaseNone']
})['start']();

},'tweener3':function(_0x370c01,_0x3f7382,_0x5e8e66,_0x1820bd,_0x478a0d,_0x5a6de8){
var _0x4a1ce8={

};
_0x4a1ce8[_0x370c01]=_0x3f7382;
null==_0x478a0d&&(_0x478a0d=0x0);
null==_0x1820bd&&(_0x1820bd='none');
this['tween']('this'==_0x370c01?_0x3f7382:_0x4a1ce8,_0x5e8e66,{
'delay':_0x478a0d,'targ':_0x370c01,'seq':_0x1820bd,'onComplete':function(){
null!=_0x1820bd&&this['tweenF'](_0x1820bd,_0x370c01);

}['bind'](this),'easing':_0x5a6de8
})['start']();

},'sizer':function(_0x45732d,_0x21c65e,_0x23e4fd,_0x52c157,_0x22e2f1,_0x4e8280,_0x144c97,_0x27de02){
this['size']['x']=_0x45732d['width']/_0x21c65e*this['base']['oriSc']+(_0x144c97||0x0);
this['size']['y']=_0x45732d['height']/_0x23e4fd*this['base']['oriSc']+(_0x27de02||0x0);
!0x0==_0x4e8280?(this['pos']['x']=_0x52c157-this['size']['x']/0x2,this['pos']['y']=_0x22e2f1-this['size']['y']/0x2):(this['pos']['x']=_0x52c157,this['pos']['y']=_0x22e2f1);

},'ctxDrawer':function(_0xba37e9){
var _0x1a7d11=_0xba37e9['ctx']||ig['system']['context'],_0x450141=_0xba37e9['offX']||0x0,_0x266fe8=_0xba37e9['offY']||0x0,_0x18b2cb=_0xba37e9['cent']||!0x1,_0x56a3ff=null==_0xba37e9['scX']?0x1:_0xba37e9['scX'],_0x3a0c5b=null==_0xba37e9['flipX']?0x1:_0xba37e9['flipX'],_0x473b9c=null==_0xba37e9['flipY']?0x1:_0xba37e9['flipY'],_0x5adc38=null==_0xba37e9['scY']?0x1:_0xba37e9['scY'],_0x437e29=null==_0xba37e9['alp']&&0x0!=_0xba37e9['alp']?0x1:_0xba37e9['alp'],_0x31949d=null==_0xba37e9['rot']?0x0:_0xba37e9['rot'],_0x405d03=_0xba37e9['sx'],_0x2c3691=_0xba37e9['sy'],_0x5759e5=_0xba37e9['sw'],_0x1d2bb4=_0xba37e9['sh'],_0x5214bf=_0x5759e5*_0x56a3ff,_0x3e93b6=_0x1d2bb4*_0x5adc38;
if(!(0x0>=_0x437e29))if(0x0<_0x31949d||0x0>_0x56a3ff||0x0>_0x5adc38){
var _0x15e61f=_0xba37e9['x'],_0x35c168=_0xba37e9['y'],_0x450141=_0x18b2cb?-_0x5759e5/0x2+_0x450141:_0x450141||0x0,_0x266fe8=_0x18b2cb?-_0x1d2bb4/0x2+_0x266fe8:_0x266fe8||0x0;
0x0<_0x5759e5&&0x0<_0x1d2bb4&&(_0x1a7d11['save'](),_0x1a7d11['translate'](_0x15e61f,_0x35c168),_0x1a7d11['scale'](_0x56a3ff*_0x3a0c5b,_0x5adc38*_0x473b9c),_0x1a7d11['rotate'](0x2*Math['PI']/0x168*_0x31949d),_0x1a7d11['globalAlpha']=_0x437e29,_0x1a7d11['drawImage'](_0xba37e9['pic'],_0x405d03,_0x2c3691,_0x5759e5,_0x1d2bb4,_0x450141,_0x266fe8,_0x5759e5,_0x1d2bb4),_0x1a7d11['restore']());

}else _0x15e61f=_0x18b2cb?_0xba37e9['x']-_0x5214bf/0x2+_0x450141:_0xba37e9['x']+_0x450141,_0x35c168=_0x18b2cb?_0xba37e9['y']-_0x3e93b6/0x2+_0x266fe8:_0xba37e9['y']+_0x266fe8,0x0<_0x5759e5&&0x0<_0x1d2bb4&&(_0x1a7d11['globalAlpha']=_0x437e29,_0x1a7d11['drawImage'](_0xba37e9['pic'],_0x405d03,_0x2c3691,_0x5759e5,_0x1d2bb4,_0x15e61f,_0x35c168,_0x5214bf,_0x3e93b6),_0x1a7d11['globalAlpha']=0x1);

},'scaleVertices':function(_0x5c5efb){
for(var _0x2a37c3=0x0;
_0x2a37c3<_0x5c5efb['length'];
_0x2a37c3++)for(var _0x11eb1a=0x0;
_0x11eb1a<_0x5c5efb[_0x2a37c3]['length'];
_0x11eb1a++)_0x5c5efb[_0x2a37c3][_0x11eb1a]['x']*=this['sc'],_0x5c5efb[_0x2a37c3][_0x11eb1a]['y']*=this['sc'];

},'frameDrawer':function(_0x4974ca){
var _0x38d1d=_0x4974ca['ctx']||ig['system']['context'],_0x575747=_0x4974ca['offX']||0x0,_0x55b813=_0x4974ca['offY']||0x0,_0x1aa466=_0x4974ca['cent']||!0x1,_0x4f3d24=null==_0x4974ca['scX']?0x1:_0x4974ca['scX'],_0x209d7e=null==_0x4974ca['scY']?0x1:_0x4974ca['scY'],_0x4ecaf8=null==_0x4974ca['alp']&&0x0!=_0x4974ca['alp']?0x1:_0x4974ca['alp'],_0x460bc7=null==_0x4974ca['rot']?0x0:_0x4974ca['rot'],_0x3a965e=_0x4974ca['frame']['x'],_0x5d8197=_0x4974ca['frame']['y'],_0x442585=_0x4974ca['frame']['w'],_0x23bc70=_0x4974ca['frame']['h'],_0x304914=_0x442585*_0x4f3d24,_0x1771dd=_0x23bc70*_0x209d7e;
if(!(0x0>=_0x4ecaf8))if(0x0<_0x460bc7||0x0>_0x4f3d24||0x0>_0x209d7e){
var _0x50b167=_0x4974ca['x'],_0x59a717=_0x4974ca['y'],_0x575747=_0x1aa466?-_0x442585/0x2+_0x575747:_0x575747||0x0,_0x55b813=_0x1aa466?-_0x23bc70/0x2+_0x55b813:_0x55b813||0x0;
0x0<_0x442585&&0x0<_0x23bc70&&(_0x38d1d['save'](),_0x38d1d['translate'](_0x50b167,_0x59a717),_0x38d1d['scale'](_0x4f3d24,_0x209d7e),_0x38d1d['rotate'](0x2*Math['PI']/0x168*_0x460bc7),_0x38d1d['globalAlpha']=_0x4ecaf8,_0x38d1d['drawImage'](_0x4974ca['pic'],_0x3a965e,_0x5d8197,_0x442585,_0x23bc70,_0x575747,_0x55b813,_0x442585,_0x23bc70),_0x38d1d['restore']());

}else _0x50b167=_0x1aa466?_0x4974ca['x']-_0x304914/0x2+_0x575747:_0x4974ca['x']+_0x575747,_0x59a717=_0x1aa466?_0x4974ca['y']-_0x1771dd/0x2+_0x55b813:_0x4974ca['y']+_0x55b813,0x0<_0x442585&&0x0<_0x23bc70&&(_0x38d1d['globalAlpha']=_0x4ecaf8,_0x38d1d['drawImage'](_0x4974ca['pic'],_0x3a965e,_0x5d8197,_0x442585,_0x23bc70,_0x50b167,_0x59a717,_0x304914,_0x1771dd),_0x38d1d['globalAlpha']=0x1);

},'quickDraw':function(_0x210c27){
!0x0==this[_0x210c27]['animate']&&!0x1==this['main']['gamePaused']&&this['runAnim'](_0x210c27);
this['drawer']({
'pic':this[_0x210c27]['im'],'x':this[_0x210c27]['x'],'y':this[_0x210c27]['y'],'frameX':this[_0x210c27]['frameX'],'frameY':this[_0x210c27]['frameY'],'frame':!0x1==this['checkFrame'](_0x210c27)?0x0:this[_0x210c27]['frames'][this[_0x210c27]['frame']],'cent':this[_0x210c27]['cent'],'rot':void 0x0==this[_0x210c27]['rot']?this['rot']:this[_0x210c27]['rot'],'offX':this[_0x210c27]['off']['x'],'offY':this[_0x210c27]['off']['y'],'scX':this['scX']*this[_0x210c27]['scX'],'scY':this['scY']*this[_0x210c27]['scY']
});

},'drawer':function(_0x5aa0a1){
var _0xf8ad8=null==_0x5aa0a1['alp']&&0x0!=_0x5aa0a1['alp']?0x1:_0x5aa0a1['alp'],_0x495b7b=null==_0x5aa0a1['scX']?0x1:_0x5aa0a1['scX'],_0xaefae8=null==_0x5aa0a1['scY']?0x1:_0x5aa0a1['scY'],_0x30faae=null==_0x5aa0a1['flipX']?0x1:_0x5aa0a1['flipX'],_0x28c468=null==_0x5aa0a1['flipY']?0x1:_0x5aa0a1['flipY'];
if(!(0x0==_0xf8ad8||0x0==_0x495b7b||0x0==_0xaefae8)){
var _0x2d28fe=_0x5aa0a1['ctx']||ig['system']['context'],_0x451323=_0x5aa0a1['offX']||0x0,_0x4981e9=_0x5aa0a1['offY']||0x0,_0xa6d8cb=_0x5aa0a1['cent']||!0x1,_0x5a05e5=null==_0x5aa0a1['rot']?0x0:_0x5aa0a1['rot'],_0x89b9b4=_0x5aa0a1['frameX']||0x1,_0x5f3c42=_0x5aa0a1['frameY']||0x1,_0x4cab97=_0x5aa0a1['frame']||0x0,_0x1fb1ca=_0x5aa0a1['pic']['width']/_0x89b9b4*(_0x4cab97%_0x89b9b4),_0x4cab97=_0x5aa0a1['pic']['height']/_0x5f3c42*Math['floor'](_0x4cab97/_0x89b9b4),_0x22b5ae=_0x5aa0a1['pic']['width']/_0x89b9b4,_0x5ac2bc=_0x5aa0a1['pic']['height']/_0x5f3c42,_0x89b9b4=_0x5aa0a1['pic']['width']/_0x89b9b4*_0x495b7b,_0x5f3c42=_0x5aa0a1['pic']['height']/_0x5f3c42*_0xaefae8,_0x451323=_0x451323*_0x22b5ae,_0x4981e9=_0x4981e9*_0x5ac2bc;
0x0>=_0xf8ad8||(_0x89b9b4=_0xa6d8cb?_0x5aa0a1['x']-_0x89b9b4/0x2+_0x451323:_0x5aa0a1['x']+_0x451323,_0xa6d8cb=_0xa6d8cb?_0x5aa0a1['y']-_0x5f3c42/0x2+_0x4981e9:_0x5aa0a1['y']+_0x4981e9,0x0!=_0x451323&&(_0x451323=-_0x451323),0x0!=_0x4981e9&&(_0x4981e9=-_0x4981e9),0x0<_0x22b5ae&&0x0<_0x5ac2bc&&(_0x2d28fe['save'](),_0x2d28fe['translate']((_0x89b9b4-ig['game']['screen']['x'])*ig['system']['scale'],(_0xa6d8cb-ig['game']['screen']['y'])*ig['system']['scale']),_0x2d28fe['scale'](_0x495b7b,_0xaefae8),_0x2d28fe['rotate'](_0x5aa0a1['rad']?_0x5aa0a1['rad']:0x2*Math['PI']/0x168*_0x5a05e5),_0x2d28fe['scale'](_0x30faae,_0x28c468),_0x2d28fe['globalAlpha']=_0xf8ad8,_0x2d28fe['drawImage'](_0x5aa0a1['pic']['data'],Math['floor'](_0x1fb1ca)*ig['system']['scale'],Math['floor'](_0x4cab97)*ig['system']['scale'],Math['floor'](_0x22b5ae)*ig['system']['scale'],Math['floor'](_0x5ac2bc)*ig['system']['scale'],Math['floor'](_0x451323)*ig['system']['scale'],Math['floor'](_0x4981e9)*ig['system']['scale'],Math['floor'](_0x22b5ae)*ig['system']['scale'],Math['floor'](_0x5ac2bc)*ig['system']['scale']),_0x2d28fe['restore']()));

}
},'textSet':function(_0x379c4e,_0x1f2c47,_0x1df30b,_0xc85655){
void 0x0!=_0x379c4e&&(this['ctxRef']=_0xc85655=_0xc85655||ig['system']['context'],_0xc85655['font']=_0x379c4e+'px\x20'+(_0x1df30b||'fire'),_0x1f2c47&&(_0xc85655['fillStyle']=_0x1f2c47));

},'textW':function(_0x8db373,_0x23a296){
this['textSet'](_0x23a296);
var _0x5c25b8=_0x5c25b8||ig['system']['context'];
return Math['floor'](_0x5c25b8['measureText'](_0x8db373)['width']);

},'textMax':function(_0x50aa10){
this['textSet'](_0x50aa10['px'],'white');
return this['textW'](_0x50aa10['tx'])>_0x50aa10['maxWidth']?_0x50aa10['maxWidth']/this['textW'](_0x50aa10['tx']):0x1;

},'textDraw':function(_0x5ad2a2){
var _0x3c44da=_0x5ad2a2['rot']?_0x5ad2a2['rot']:0x0,_0x233e36=_0x5ad2a2['tx']?_0x5ad2a2['tx']:0x0,_0x1823e7=_0x5ad2a2['x']?_0x5ad2a2['x']:0x0,_0x499565=_0x5ad2a2['y']?_0x5ad2a2['y']:0x0,_0x585d47=void 0x0==_0x5ad2a2['scX']?0x1:_0x5ad2a2['scX'],_0x566c54=void 0x0==_0x5ad2a2['scY']?0x1:_0x5ad2a2['scY'],_0xa9e255=void 0x0==_0x5ad2a2['scX']?0x1:_0x5ad2a2['scX'],_0x460fe5=void 0x0==_0x5ad2a2['scY']?0x1:_0x5ad2a2['scY'],_0x58fb8d=_0x5ad2a2['stroke']?_0x5ad2a2['stroke']:!0x1,_0x4e782d=void 0x0==_0x5ad2a2['strokeAlp']?0x1:_0x5ad2a2['strokeAlp'],_0x28dda5=_0x5ad2a2['strokeColour']?_0x5ad2a2['strokeColour']:'black',_0x2ad7ca=void 0x0==_0x5ad2a2['alp']?0x1:_0x5ad2a2['alp'],_0x43246e=_0x5ad2a2['col']?_0x5ad2a2['col']:this['ctx']['fillStyle'],_0x5c2656=_0x5ad2a2['font']||'fire',_0x4e746b=_0x5ad2a2['px']||0xa,_0x246746=_0x5ad2a2['strokeLine']||0x3,_0x12087a=_0x5ad2a2['followScreen']||!0x0,_0x28d7a8=_0x5ad2a2['align']||'center';
if(0x0!=_0x2ad7ca){
var _0x194150=_0x5ad2a2['ctx']||ig['system']['context'];
this['ctxRef']=_0x5ad2a2['ctx']||ig['system']['context'];
_0x194150['font']=_0x4e746b+'px\x20'+_0x5c2656;
void 0x0!=_0x5ad2a2['maxWidth']&&this['textW'](_0x233e36)*_0x585d47>_0x5ad2a2['maxWidth']&&(_0xa9e255=_0x5ad2a2['maxWidth']/this['textW'](_0x233e36),_0x460fe5=_0x566c54/_0x585d47*_0xa9e255);
'left'==_0x28d7a8?_0x1823e7+=0.5*this['textW'](_0x233e36)*_0xa9e255:'right'==_0x28d7a8&&(_0x1823e7-=0.5*this['textW'](_0x233e36)*_0xa9e255);
_0x194150['save']();
_0x5ad2a2=_0x194150['measureText']('M')['width']*_0x460fe5;
!0x0==_0x12087a?_0x194150['translate']((_0x1823e7-ig['game']['screen']['x'])*ig['system']['scale'],(_0x499565-ig['game']['screen']['y'])*ig['system']['scale']):_0x194150['translate'](_0x1823e7,_0x499565);
_0x194150['scale'](_0xa9e255,_0x460fe5);
_0x194150['rotate'](_0x3c44da?0x2*Math['PI']/0x168*_0x3c44da:0x0);
_0x3c44da=0.4*_0x5ad2a2;
_0x194150['textBaseline']='alphabetic';
!0x0==_0x58fb8d&&(_0x194150['fillStyle']=_0x28dda5,_0x194150['globalAlpha']=_0x4e782d,_0x194150['lineWidth']=_0x246746,_0x194150['lineCap']='round',_0x194150['lineJoin']='round',_0x194150['strokeStyle']=_0x28dda5,_0x194150['strokeText'](_0x233e36,-this['textW'](_0x233e36)/0x2,_0x3c44da+0.05*_0x4e746b),_0x194150['fillText'](_0x233e36,-this['textW'](_0x233e36)/0x2,_0x3c44da+0.05*_0x4e746b),_0x194150['strokeText'](_0x233e36,-this['textW'](_0x233e36)/0x2,_0x3c44da),_0x194150['fillText'](_0x233e36,-this['textW'](_0x233e36)/0x2,_0x3c44da));
_0x194150['fillStyle']=_0x43246e;
_0x194150['globalAlpha']=_0x2ad7ca;
_0x194150['fillText'](_0x233e36,-this['textW'](_0x233e36)/0x2,_0x3c44da);
_0x194150['restore']();

}
},'checkStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),'localStorage'in window&&null!==window['localStorage'];

}catch(_0xc0eb78){
return!0x1;

}
},'shuffleArray':function(_0x2673a9){
for(var _0x4df3b1=_0x2673a9['length'],_0x495dba,_0x25814a;
0x0<_0x4df3b1;
)_0x25814a=Math['floor'](Math['random']()*_0x4df3b1),_0x4df3b1--,_0x495dba=_0x2673a9[_0x4df3b1],_0x2673a9[_0x4df3b1]=_0x2673a9[_0x25814a],_0x2673a9[_0x25814a]=_0x495dba;
return _0x2673a9;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-plain')['requires']('game.entities.plain')['defines'](function(){
EntityPlainBut=EntityPlain['extend']({
'gravityFactor':0x0,'type':ig['Entity']['TYPE']['B'],'zIndex':0x7f8,'sc':0x1,'oriSc':0x1,'mouseSc':0.95,'runTask':!0x1,'tweening':!0x1,'disabled':!0x1,'pointer':null,'ignorePause':!0x0,'oriPos':{
'x':0x0,'y':0x0
},'alp':0x1,'finalSc':0x1,'center':{
'x':0x0,'y':0x0
},'offs':{
'x':0x0,'y':0x0
},'idleSc':0.95,'overSc':0x1,'downSc':0.9,'radius':0x14,'gap':0.1,'totalBut':0x3,'init':function(_0x1da9ff,_0x2f55df,_0xb2b736){
ig['global']['wm']||(this['parent'](_0x1da9ff,_0x2f55df,_0xb2b736),this['butIm']&&(this['size']['x']=this['butIm']['width']/this['sheetX']*this['oriSc']*this['sc']*this['mouseSc'],this['size']['y']=this['butIm']['height']/this['sheetY']*this['oriSc']*this['sc']*this['mouseSc']),this['oriPos']['x']=_0x1da9ff,this['oriPos']['y']=_0x2f55df,this['mouseSc']=this['idleSc'],this['oriStat']&&this['oriStat'](),this['finalSc']=this['oriSc']*this['sc']*this['mouseSc'],this['ready'](),this['idleUpdate'](),this['getStatus']());

},'distributeHorizontally':function(){
this['oriPos']['x']=this['placeEvenly'](0.5*ig['system']['width'],this['size']['x'],this['gap'],this['totalBut'],this['index']);
this['pos']['x']=this['oriPos']['x'];

},'setSound':function(){
if(this['sound']){
this['sound']=this['sound']['toLowerCase']();
for(var _0x153c63=_STRINGS['soundReplacementKeys'],_0x2f9f83=0x0;
_0x2f9f83<_0x153c63['length'];
_0x2f9f83++)for(;
-0x1<this['sound']['indexOf'](_0x153c63[_0x2f9f83][0x0]);
)this['sound']=this['sound']['replace'](_0x153c63[_0x2f9f83][0x0],_0x153c63[_0x2f9f83][0x1]);
for(;
-0x1<this['sound']['indexOf']('\x20');
){
var _0x153c63=this['sound']['substr'](0x0,this['sound']['indexOf']('\x20')),_0x2f9f83=this['sound']['charAt'](this['sound']['indexOf']('\x20')+0x1)['toUpperCase'](),_0x2c6868=this['sound']['substr'](this['sound']['indexOf']('\x20')+0x2,this['sound']['length']-this['sound']['indexOf']('\x20')+0x2);
this['sound']=_0x153c63+_0x2f9f83+_0x2c6868;

}
}
},'clicked':function(){
this['control']=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
this['control']['state']==this['state']&&!0x0!=this['disabled']&&(this['sounder']('click'),this['sc']=this['downSc'],this['buttonTask']());

},'releasedOutside':function(){
!0x0!=this['disabled']&&!0x0!=this['tweening']&&(this['sc']=this['overSc']);

},'released':function(){
!0x0!=this['disabled']&&!0x0!=this['tweening']&&(this['sc']=this['overSc']);

},'idle':function(){

},'hide':function(){
this['pos']['x']=-0xc8;
this['pos']['y']=-0xc8;

},'show':function(){
this['pos']['x']=this['oriPos']['x'];
this['pos']['y']=this['oriPos']['y'];

},'tweenF':function(_0x5f33f1){
switch(_0x5f33f1){
case'delayTask':this['tweener']('this',{

},0.05,'delayTask2');
break;
case'delayTask2':this['buttonTask']();

}
},'getStatus':function(){

},'update':function(){
ig['global']['wm']||(this['parent'](),this['center']['x']=this['pos']['x']+0.5*this['size']['x'],this['center']['y']=this['pos']['y']+0.5*this['size']['y'],this['idleUpdate']());

},'ready':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'idleUpdate':function(){
!0x0!=this['tweening']&&(this['mouseSc']=this['overSc'],this['finalSc']=this['oriSc']*this['sc']*this['mouseSc'],this['center']['x']=this['pos']['x']+this['size']['x']/0x2,this['center']['y']=this['pos']['y']+this['size']['y']/0x2);

},'buttonTask':function(){

},'draw':function(){
this['parent']();
ig['global']['wm']||this['idleDraw']();

},'idleDraw':function(){
this['drawer']({
'pic':this['butIm'],'x':this['pos']['x']+this['size']['x']/0x2+this['offs']['x'],'y':this['pos']['y']+this['size']['y']/0x2+this['offs']['y'],'scX':this['finalSc'],'scY':this['finalSc'],'frameX':this['sheetX'],'frameY':this['sheetY'],'frame':this['frame'],'cent':!0x0,'alp':this['alp']
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-sfx')['requires']('game.entities.buttons.button-plain')['defines'](function(){
EntitySFXButton=EntityPlainBut['extend']({
'sc':0x1,'mouseSc':0x1,'zIndex':0x4b0,'oriSc':0x1,'ralp':0x1,'isOn':!0x0,'butIm':null,'onIm':new ig['Image']('media/graphics/game/ui/settings/sound-on.png'),'offIm':new ig['Image']('media/graphics/game/ui/settings/sound-off.png'),'init':function(_0x493dd4,_0x1e6db7,_0x2989ed){
ig['global']['wm']||(this['getStatus'](),this['parent'](_0x493dd4,_0x1e6db7,_0x2989ed),ig['game']['sortEntitiesDeferred']());

},'oriStat':function(){
this['show']();

},'tweenF':function(_0x106d61){
switch(_0x106d61){
case'fadeOut':this['tweener']('this',{
'ralp':0x0
},0.3,'none',0x2);

}
},'ready':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'draw':function(){
this['parent']();

},'getStatus':function(){
this['butIm']=(this['isOn']=ig['game']['load']('soundAudio'))?this['onIm']:this['offIm'];

},'setStatus':function(){
this['butIm']=this['isOn']?this['onIm']:this['offIm'];

},'callback':function(){
this['isOn']?ig['soundHandler']['unmuteSFX']():ig['soundHandler']['muteSFX']();
ig['game']['save']('soundAudio',this['isOn']);

},'clicked':function(){
this['isOn']=!this['isOn'];
this['setStatus']();
this['callback']();

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-bgm')['requires']('game.entities.buttons.button-plain')['defines'](function(){
EntityBGMButton=EntityPlainBut['extend']({
'sc':0x1,'mouseSc':0x1,'zIndex':0x4b0,'oriSc':0x1,'ralp':0x1,'isOn':!0x0,'butIm':null,'onIm':new ig['Image']('media/graphics/game/ui/settings/sound-on.png'),'offIm':new ig['Image']('media/graphics/game/ui/settings/sound-off.png'),'init':function(_0x2be758,_0x151de0,_0x2b4681){
ig['global']['wm']||(this['getStatus'](),this['parent'](_0x2be758,_0x151de0,_0x2b4681),ig['game']['sortEntitiesDeferred']());

},'oriStat':function(){
this['show']();

},'tweenF':function(_0x55e50c){
switch(_0x55e50c){
case'fadeOut':this['tweener']('this',{
'ralp':0x0
},0.3,'none',0x2);

}
},'ready':function(){
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'draw':function(){
this['parent']();

},'getStatus':function(){
this['butIm']=(this['isOn']=ig['game']['load']('musicAudio'))?this['onIm']:this['offIm'];

},'setStatus':function(){
this['butIm']=this['isOn']?this['onIm']:this['offIm'];

},'callback':function(){
this['isOn']?ig['soundHandler']['unmuteBGM']():ig['soundHandler']['muteBGM']();
ig['game']['save']('musicAudio',this['isOn']);

},'clicked':function(){
this['isOn']=!this['isOn'];
this['setStatus']();
this['callback']();

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.setting-menu')['requires']('impact.entity','game.entities.common.timecount','game.entities.ingame.characters','game.entities.buttons.button-characters','game.entities.buttons.button-setting','game.entities.buttons.button-backtomain','game.entities.buttons.button-pause','game.entities.buttons.button-backfrompause','game.entities.ingame.setplatform','game.entities.common.game-control','game.entities.background.bg','game.entities.background.tempbg','game.entities.buttons.button-sound-test','game.entities.buttons.button-sfx','game.entities.buttons.button-bgm')['defines'](function(){
EntitySettingMenu=ig['Entity']['extend']({
'zIndex':0x457,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'btnbtmnu':null,'isCount':!0x1,'bgs':new ig['Image']('media/graphics/backgrounds/desktop/background1.png'),'bg':null,'panel':new ig['Image']('media/graphics/game/ui/settings/panel.png'),'sfx':new ig['Image']('media/graphics/game/ui/settings/sfx.png'),'bgm':new ig['Image']('media/graphics/game/ui/settings/bgm.png'),'isRemove':!0x1,'init':function(_0x218e58,_0xc61893,_0x506c72){
this['parent'](_0x218e58,_0xc61893,_0x506c72);
ig['game']['settingmenu']=this;
this['isCount']=!0x1;
this['bg']=this['bgs'];
this['bgmbutton']=ig['game']['spawnEntity'](EntityBGMButton,ig['system']['width']/0x2-0x3c,0x14a,{
'control':this['control'],'menu':this
});
this['sfxbutton']=ig['game']['spawnEntity'](EntitySFXButton,ig['system']['width']/0x2-0x3c,0x190,{
'control':this['control'],'menu':this
});
ig['game']['isGameStart']?(this['backfrompause']=ig['game']['spawnEntity'](EntityButtonBackFromPause,ig['system']['width']/0x2-65.5-0x50,0.6*ig['system']['height']-65.5),this['btnbtmnu']=ig['game']['spawnEntity'](EntityButtonBacktoMain,ig['system']['width']/0x2-65.5+0x78,0.6*ig['system']['height']-65.5)):this['btnbtmnu']=ig['game']['spawnEntity'](EntityButtonBacktoMain,ig['system']['width']/0x2-0x2d,0.6*ig['system']['height']-0x2d);
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
ig['game']['mainmenu']['setTimer']&&(null!=this['btnbtmnu']&&(this['btnbtmnu']['kill'](),ig['game']['btnback']['kill']()),this['isCount']||(ig['game']['spawnEntity'](EntityTimeCount,0x0,0x0),this['isCount']=!0x0),null!=ig['game']['settingmenu']['btnbtmnu']&&ig['game']['settingmenu']['btnbtmnu']['kill'](),null!=ig['game']['btnsetting']['stmnu']&&ig['game']['btnsetting']['stmnu']['kill'](),0x0!=ig['game']['getEntitiesByType'](EntityButtonPause)['length']&&(ig['game']['btnpause']['stmnu']['kill'](),ig['game']['btnback']['kill']()));

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['isRemove']?(this['bg']['draw'](-0x3e8,0x0),this['panel']['draw'](-0x3e8,0x0),this['sfx']['draw'](-0x3e8,0x0),this['bgm']['draw'](-0x3e8,0x0)):(this['bg']['draw'](0x0,0x0),this['panel']['draw'](ig['system']['width']/0x2-this['panel']['width']/0x2,0.4*ig['system']['height']-this['panel']['height']/0x2),this['sfx']['draw'](0xa0,0x14a),this['bgm']['draw'](0xa0,0x190)));

},'commandFromBtnBack':function(){
ig['game']['mainmenu']['pauseTimer']['set'](0x3);
ig['game']['btnback']['clicking']=!0x0;
ig['game']['mainmenu']['setTimer']=!0x0;
this['bgmbutton']['kill']();
this['sfxbutton']['kill']();
this['backfrompause']['kill']();
this['btnbtmnu']['kill']();
this['isRemove']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-leftarrow')['requires']('impact.entity')['defines'](function(){
EntityButtonLeftArrow=ig['Entity']['extend']({
'size':{
'x':0x24,'y':0x33
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/game/ui/settings/leftarrow.png'),'init':function(_0x3ed9ed,_0x4082a0,_0xcafa89){
this['parent'](_0x3ed9ed,_0x4082a0,_0xcafa89);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['charmainmenu']['leftID']-=0x1;
ig['game']['charmainmenu']['midID']-=0x1;
ig['game']['charmainmenu']['rightID']-=0x1;
0x0>=ig['game']['charmainmenu']['leftID']&&(ig['game']['charmainmenu']['leftID']=0x5);
0x0>=ig['game']['charmainmenu']['midID']&&(ig['game']['charmainmenu']['midID']=0x5);
0x0>=ig['game']['charmainmenu']['rightID']&&(ig['game']['charmainmenu']['rightID']=0x5);
ig['game']['charmainmenu']['updateCharacters']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x14e913=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x14e913['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-rightarrow')['requires']('impact.entity')['defines'](function(){
EntityButtonrightArrow=ig['Entity']['extend']({
'size':{
'x':0x24,'y':0x33
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/game/ui/settings/rightarrow.png'),'init':function(_0x333ebe,_0x3a1d15,_0x3a7e81){
this['parent'](_0x333ebe,_0x3a1d15,_0x3a7e81);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['charmainmenu']['leftID']+=0x1;
ig['game']['charmainmenu']['midID']+=0x1;
ig['game']['charmainmenu']['rightID']+=0x1;
0x6<=ig['game']['charmainmenu']['leftID']&&(ig['game']['charmainmenu']['leftID']=0x1);
0x6<=ig['game']['charmainmenu']['midID']&&(ig['game']['charmainmenu']['midID']=0x1);
0x6<=ig['game']['charmainmenu']['rightID']&&(ig['game']['charmainmenu']['rightID']=0x1);
ig['game']['charmainmenu']['updateCharacters']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x2468ee=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x2468ee['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-unlock')['requires']('impact.entity')['defines'](function(){
EntityButtonUnlock=ig['Entity']['extend']({
'size':{
'x':0xc4,'y':0x59
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x65,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/game/ui/settings/unluckbutton.png'),'init':function(_0x1779ee,_0x44e670,_0x1d7807){
this['parent'](_0x1779ee,_0x44e670,_0x1d7807);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

},'released':function(){

},'draw':function(){
this['parent']();
var _0x8cc8b5=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x8cc8b5['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);
_0x8cc8b5['strokeStyle']='black';
_0x8cc8b5['lineWidth']=0x2;
_0x8cc8b5['font']='35px\x20fire-night';
_0x8cc8b5['fillStyle']='white';
_0x8cc8b5['textBaseline']='middle';
_0x8cc8b5['textAlign']='center';
_0x8cc8b5['fillText'](ig['game']['charmainmenu']['scoreRequest'],0.56*ig['system']['width'],0.73*ig['system']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-select')['requires']('impact.entity')['defines'](function(){
EntityButtonSelect=ig['Entity']['extend']({
'size':{
'x':0xc4,'y':0x59
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x65,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/game/ui/settings/button.png'),'init':function(_0x53cfb0,_0x5d7e9c,_0x45c353){
this['parent'](_0x53cfb0,_0x5d7e9c,_0x45c353);

},'update':function(){
this['parent']();

},'clicked':function(){
this['clicking']=!0x0;
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
ig['game']['director']['jumpTo'](LevelMainMenu);
ig['game']['resetGameStage']();
ig['game']['charid']=ig['game']['charmainmenu']['midID'];
ig['game']['characters']['updatecharacter']();

},'released':function(){

},'draw':function(){
this['parent']();
var _0x57680b=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x57680b['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);
_0x57680b['strokeStyle']='black';
_0x57680b['lineWidth']=0x2;
_0x57680b['font']='35px\x20fire-night';
_0x57680b['fillStyle']='white';
_0x57680b['textBaseline']='middle';
_0x57680b['textAlign']='center';
_0x57680b['fillText'](_STRINGS['Game']['Select'],0.5*ig['system']['width'],0.73*ig['system']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-character-to-menu')['requires']('impact.entity')['defines'](function(){
EntityButtonCharacterToMenu=ig['Entity']['extend']({
'size':{
'x':0x5a,'y':0x5a
},'type':ig['Entity']['TYPE']['A'],'zIndex':0x4b0,'bodySize':0x1,'soundKey':'click','button':new ig['Image']('media/graphics/sprites/button_back.png'),'init':function(_0x2e5f14,_0x971d94,_0x5e4950){
this['parent'](_0x2e5f14,_0x971d94,_0x5e4950);

},'update':function(){
this['parent']();

},'clicked':function(){
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);
this['clicking']=!0x0;
ig['game']['director']['jumpTo'](LevelMainMenu);
ig['game']['resetGameStage']();
ig['game']['characters']['localID']=ig['game']['characters']['oldID'];

},'released':function(){

},'draw':function(){
this['parent']();
var _0x50dd65=ig['system']['context'];
this['clicking']&&!this['releasing']?0.9<this['bodySize']?this['bodySize']-=0.04:this['releasing']=!0x0:this['releasing']&&(0x1>this['bodySize']?this['bodySize']+=0.04:(ig['game']['star']=0x0,ig['game']['bonus']=0x0,this['clicking']=!0x1));
_0x50dd65['drawImage'](this['button']['data'],0x0,0x0,this['size']['x'],this['size']['y'],this['pos']['x']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['x']+this['size']['x'],this['pos']['y']-(0x1-(0x1-this['bodySize'])/0x2)*this['size']['y']+this['size']['y'],this['button']['width']*this['bodySize'],this['button']['height']*this['bodySize']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.character-menu')['requires']('impact.entity','game.entities.ingame.characters','game.entities.buttons.button-characters','game.entities.buttons.button-setting','game.entities.buttons.button-pause','game.entities.buttons.button-backfrompause','game.entities.buttons.button-leftarrow','game.entities.buttons.button-rightarrow','game.entities.buttons.button-unlock','game.entities.buttons.button-select','game.entities.ingame.setplatform','game.entities.common.game-control','game.entities.background.bg','game.entities.background.tempbg','game.entities.buttons.button-character-to-menu')['defines'](function(){
EntityCharacterMenu=ig['Entity']['extend']({
'zIndex':0x64,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'charL':null,'charM':null,'charR':null,'charName':null,'select':null,'bg':new ig['Image']('media/graphics/backgrounds/desktop/background1.png'),'locks':{
'lock':new ig['Image']('media/graphics/game/ui/settings/lock.png')
},'lock':null,'frames':{
'frame':new ig['Image']('media/graphics/game/ui/settings/namebar.png')
},'frame':null,'platforms':{
'normal1':new ig['Image']('media/graphics/game/ingame/platform/nplatform1.png'),'normal2':new ig['Image']('media/graphics/game/ingame/platform/nplatform2.png'),'normal3':new ig['Image']('media/graphics/game/ingame/platform/nplatform3.png'),'normal4':new ig['Image']('media/graphics/game/ingame/platform/nplatform4.png'),'normal5':new ig['Image']('media/graphics/game/ingame/platform/nplatform5.png')
},'platformLeft':null,'platformMid':null,'platformRight':null,'characters':{
'kawaii':new ig['Image']('media/graphics/game/ingame/kawaii.png'),'kawaiibear':new ig['Image']('media/graphics/game/ingame/kawaii-bear.png'),'kawaiibuff':new ig['Image']('media/graphics/game/ingame/kawaii-buff.png'),'kawaiicat':new ig['Image']('media/graphics/game/ingame/kawaii-cat.png'),'kawaiicow':new ig['Image']('media/graphics/game/ingame/kawaii-cow.png')
},'characterLeft':null,'characterMid':null,'characterRight':null,'leftID':null,'midID':null,'rightID':null,'isLocked':!0x1,'scoreRequest':null,'init':function(_0x49221f,_0x3828f7,_0x1549ee){
this['parent'](_0x49221f,_0x3828f7,_0x1549ee);
ig['game']['charmainmenu']=this;
this['initplatform']();
this['frame']=this['frames']['frame'];
this['lock']=this['locks']['lock'];
this['midID']=ig['game']['charid'];
this['updateCharacters']();

},'initplatform':function(){
0x0==ig['game']['mainmenu']['rStage']?this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal1']:0x1==ig['game']['mainmenu']['rStage']?this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal2']:0x2==ig['game']['mainmenu']['rStage']?this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal3']:0x3==ig['game']['mainmenu']['rStage']?this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal4']:0x4==ig['game']['mainmenu']['rStage']&&(this['platformRight']=this['platformMid']=this['platformLeft']=this['platforms']['normal5']);

},'update':function(){
this['parent']();
0x0==ig['game']['getEntitiesByType'](EntityButtonCharacterToMenu)['length']&&ig['game']['spawnEntity'](EntityButtonCharacterToMenu,0x10,ig['system']['height']-0x10-0x5a);
0x0==ig['game']['getEntitiesByType'](EntityButtonLeftArrow)['length']&&ig['game']['spawnEntity'](EntityButtonLeftArrow,0.2*ig['system']['width']-0x12,0.6*ig['system']['height']-25.5);
0x0==ig['game']['getEntitiesByType'](EntityButtonrightArrow)['length']&&ig['game']['spawnEntity'](EntityButtonrightArrow,0.8*ig['system']['width']-0x12,0.6*ig['system']['height']-25.5);
!0x0==this['isLocked']?0x0==ig['game']['getEntitiesByType'](EntityButtonUnlock)['length']&&(this['unlock']=ig['game']['spawnEntity'](EntityButtonUnlock,0.5*ig['system']['width']-0x62,0.73*ig['system']['height']-44.5),ig['game']['sortEntitiesDeferred'](),null!=this['select']&&this['select']['kill']()):0x0==ig['game']['getEntitiesByType'](EntityButtonSelect)['length']&&(this['select']=ig['game']['spawnEntity'](EntityButtonSelect,0.5*ig['system']['width']-0x62,0.73*ig['system']['height']-44.5),ig['game']['sortEntitiesDeferred'](),null!=this['unlock']&&this['unlock']['kill']());

},'updateCharacters':function(){
0x1==this['midID']?(this['characterLeft']=this['characters']['kawaiicow'],this['characterMid']=this['characters']['kawaii'],this['characterRight']=this['characters']['kawaiibear'],this['charName']=_STRINGS['Game']['Characters']['Bulldog'],this['isLocked']=!0x1,this['scoreRequest']=0x0):0x2==this['midID']?(this['characterLeft']=this['characters']['kawaii'],this['characterMid']=this['characters']['kawaiibear'],this['characterRight']=this['characters']['kawaiibuff'],this['charName']=_STRINGS['Game']['Characters']['Shiba'],this['isLocked']=!0x0,this['scoreRequest']=0x19):0x3==this['midID']?(this['characterLeft']=this['characters']['kawaiibear'],this['characterMid']=this['characters']['kawaiibuff'],this['characterRight']=this['characters']['kawaiicat'],this['charName']=_STRINGS['Game']['Characters']['Pug'],this['isLocked']=!0x0,this['scoreRequest']=0x32):0x4==this['midID']?(this['characterLeft']=this['characters']['kawaiibuff'],this['characterMid']=this['characters']['kawaiicat'],this['characterRight']=this['characters']['kawaiicow'],this['charName']=_STRINGS['Game']['Characters']['Corgi'],this['isLocked']=!0x0,this['scoreRequest']=0x4b):0x5==this['midID']&&(this['characterLeft']=this['characters']['kawaiicat'],this['characterMid']=this['characters']['kawaiicow'],this['characterRight']=this['characters']['kawaii'],this['charName']=_STRINGS['Game']['Characters']['Husky'],this['isLocked']=!0x0,this['scoreRequest']=0x64);
ig['game']['highestScore']>=this['scoreRequest']&&(this['isLocked']=!0x1);

},'draw':function(){
this['parent']();
this['bg']['draw'](0x0,0x0);
var _0x154587=ig['system']['context'];
_0x154587['drawImage'](this['platformLeft']['data'],0.175*ig['system']['width']-0.8*this['platformLeft']['width']/0x2,0.49*ig['system']['height']-0.8*this['platformLeft']['height']/0x2,0.8*this['platformLeft']['width'],0.8*this['platformLeft']['height']);
_0x154587['drawImage'](this['characterLeft']['data'],0.175*ig['system']['width']-0x1*this['characterLeft']['width']/0x2,0.45*ig['system']['height']-0x1*this['characterLeft']['height']/0x2,0x1*this['characterLeft']['width'],0x1*this['characterLeft']['height']);
_0x154587['drawImage'](this['platformMid']['data'],0.5*ig['system']['width']-1.25*this['platformMid']['width']/0x2,0.51*ig['system']['height']-1.25*this['platformMid']['height']/0x2,1.25*this['platformMid']['width'],1.25*this['platformMid']['height']);
_0x154587['drawImage'](this['characterMid']['data'],0.5*ig['system']['width']-1.75*this['characterMid']['width']/0x2,0.4365*ig['system']['height']-1.75*this['characterMid']['height']/0x2,1.75*this['characterMid']['width'],1.75*this['characterMid']['height']);
_0x154587['drawImage'](this['platformRight']['data'],0.825*ig['system']['width']-0.8*this['platformLeft']['width']/0x2,0.49*ig['system']['height']-0.8*this['platformLeft']['height']/0x2,0.8*this['platformRight']['width'],0.8*this['platformRight']['height']);
_0x154587['drawImage'](this['characterRight']['data'],0.825*ig['system']['width']-0x1*this['characterRight']['width']/0x2,0.45*ig['system']['height']-0x1*this['characterRight']['height']/0x2,0x1*this['characterRight']['width'],0x1*this['characterRight']['height']);
_0x154587['drawImage'](this['frame']['data'],0.5*ig['system']['width']-0x1*this['frame']['width']/0x2,0.6*ig['system']['height']-0x1*this['frame']['height']/0x2,0x1*this['frame']['width'],0x1*this['frame']['height']);
_0x154587['font']='35px\x20fire-night';
_0x154587['fillStyle']='white';
_0x154587['textBaseline']='middle';
_0x154587['textAlign']='center';
_0x154587['fillText'](this['charName'],0.5*ig['system']['width'],0.6*ig['system']['height']);
this['isLocked']?(_0x154587['fillText'](this['scoreRequest'],0.56*ig['system']['width'],0.73*ig['system']['height']),_0x154587['drawImage'](this['lock']['data'],0.625*ig['system']['width']-this['lock']['width']/0x2,0.375*ig['system']['height']-this['lock']['height']/0x2,this['lock']['width'],this['lock']['height'])):_0x154587['fillText'](_STRINGS['Game']['Select'],0.5*ig['system']['width'],0.73*ig['system']['height']);
ig['global']['wm']||(_0x154587['strokeStyle']='black',_0x154587['lineWidth']=0x4,_0x154587['font']='100px\x20fire-night',_0x154587['textBaseline']='middle',_0x154587['fillStyle']='#ffbf00',_0x154587['textAlign']='center',_0x154587['fillText']('Characters',ig['system']['width']/0x2,ig['system']['height']/0x5),_0x154587['strokeText']('Characters',ig['system']['width']/0x2,ig['system']['height']/0x5));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.common.gameover')['requires']('impact.entity','game.entities.ingame.characters','game.entities.buttons.button-backfrompause','game.entities.background.bg')['defines'](function(){
EntityGameOver=ig['Entity']['extend']({
'zIndex':0x64,'timer':new ig['Timer'](),'invTimer':new ig['Timer'](),'bg':new ig['Image']('media/graphics/backgrounds/desktop/background1.png'),'scores':{
'normal':new ig['Image']('media/graphics/game/ui/in-game/highestscore.png'),'panel':new ig['Image']('media/graphics/game/ui/settings/game-over-panel.png')
},'score':null,'panel':null,'highScore':0x0,'playerScore':0x0,'highScoreGet':!0x1,'init':function(_0x356f88,_0x268242,_0x192f2c){
this['parent'](_0x356f88,_0x268242,_0x192f2c);
ig['game']['gameover']=this;
this['score']=this['scores']['normal'];
this['panel']=this['scores']['panel'];
ig['game']['score']>=ig['game']['highestScore']&&(ig['game']['highestScore']=ig['game']['score'],ig['game']['sessionData']['highscore']=ig['game']['highestScore'],ig['game']['saveAll']());

},'update':function(){
this['parent']();
0x0==ig['game']['getEntitiesByType'](EntityButtonBacktoMain)['length']&&ig['game']['spawnEntity'](EntityButtonBacktoMain,ig['system']['width']/0x2-0x2d,0.75*ig['system']['height']-0x2d);

},'draw':function(){
this['parent']();
this['bg']['draw'](0x0,0x0);
ig['global']['wm']||(this['panel']['draw'](ig['system']['width']/0x2-this['panel']['width']/0x2,ig['system']['height']/0x2-this['panel']['height']/0x2),ig['system']['context']['strokeStyle']='black',ig['system']['context']['lineWidth']=0x4,ig['system']['context']['font']='100px\x20fire-night',ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillStyle']='#FFBF00',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText']('Game\x20Over',ig['system']['width']/0x2,ig['system']['height']/0x4),ig['system']['context']['strokeText']('Game\x20Over',ig['system']['width']/0x2,ig['system']['height']/0x4),ig['system']['context']['lineWidth']=0x2,ig['system']['context']['font']='50px\x20fire-night',ig['system']['context']['fillStyle']='white',ig['system']['context']['fillText'](ig['game']['score'],ig['system']['width']/0x2,ig['system']['height']/0x2-0x2d),ig['system']['context']['strokeText'](ig['game']['score'],ig['system']['width']/0x2,ig['system']['height']/0x2-0x2d),this['score']['draw'](ig['system']['width']/0x2-0x3c,ig['system']['height']/0x2+0x19),ig['system']['context']['fillText'](ig['game']['highestScore'],ig['system']['width']/0x2+0x1e,ig['system']['height']/0x2+0x2d),ig['system']['context']['strokeText'](ig['game']['highestScore'],ig['system']['width']/0x2+0x1e,ig['system']['height']/0x2+0x2d));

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
ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/button_setting.png',0x59,0x59),'zIndex':0x2711,'size':{
'x':0x59,'y':0x59
},'mutetest':!0x1,'name':'soundtest','init':function(_0x194820,_0x1123b8,_0x56e5e1){
this['parent'](_0x194820,_0x1123b8,_0x56e5e1);

},'draw':function(){
this['parent']();
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],0x59,0x59);

},'clicked':function(){
console['log']('pressed');
this['mutetest']?(console['log']('unmute'),ig['soundHandler']['unmuteAll'](!0x0),this['mutetest']=!0x1):(console['log']('mute'),ig['soundHandler']['muteAll'](!0x0),this['mutetest']=!0x0);

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.main-menu')['requires']('impact.image','game.entities.common.main-menu','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound')['defines'](function(){
LevelMainMenu={
'entities':[{
'type':'EntityMainMenu','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.png','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelMainMenuResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.png')];

});
ig['baked']=!0x0;
ig['module']('game.levels.mobile-menu')['requires']('impact.image','game.entities.common.main-menu','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound')['defines'](function(){
LevelMobileMenu={
'entities':[{
'type':'EntityMainMenu','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.png','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelMobileMenuResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.png')];

});
ig['baked']=!0x0;
ig['module']('game.levels.setting-menu')['requires']('impact.image','game.entities.common.main-menu','game.entities.pointer')['defines'](function(){
LevelSetting={
'entities':[{
'type':'EntitySettingMenu','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.levels.character-menu')['requires']('impact.image','game.entities.common.main-menu','game.entities.pointer')['defines'](function(){
LevelCharacter={
'entities':[{
'type':'EntityCharacterMenu','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.levels.gameover')['requires']('impact.image','game.entities.common.main-menu','game.entities.pointer')['defines'](function(){
LevelGameOver={
'entities':[{
'type':'EntityGameOver','x':0x20c,'y':0x108
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.entities.game.btn','game.entities.background.bg','game.entities.ingame.characters','game.entities.ingame.platform','game.entities.ingame.normal-platform','game.entities.ingame.setplatform','game.entities.settings-control','game.entities.common.main-menu','game.entities.common.setting-menu','game.entities.common.character-menu','game.entities.common.gameover','game.entities.common.setting-menu','game.levels.opening','game.levels.main-menu','game.levels.mobile-menu','game.levels.setting-menu','game.levels.character-menu','game.levels.gameover')['defines'](function(){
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
'name':'Puppy-Jump','version':'1.0','sessionData':{

},'io':null,'paused':![],'charid':0x1,'tweens':null,'isGameStart':![],'score':0x0,'highestScore':0x0,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
this['highestScore']=ig['game']['sessionData']['highscore'];
ig['soundHandler']['bgmPlayer']['volume'](ig['game']['load']('bgm'));
ig['soundHandler']['sfxPlayer']['volume'](ig['game']['load']('sfx'));
var _0x40313c=this['load']('musicAudio');
if(_0x40313c){
ig['soundHandler']['unmuteBGM']();

}else{
ig['soundHandler']['muteBGM']();

}var _0x5395b3=this['load']('soundAudio');
if(_0x5395b3){
ig['soundHandler']['unmuteSFX']();

}else{
ig['soundHandler']['muteSFX']();

}ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'jumpleft');
ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'jumpright');
ig['input']['bind'](ig['KEY']['SPACE'],'space');
ig['input']['bind'](ig['KEY']['MOUSE1'],'click');

},'initData':function(){
return this['sessionData']={
'sfx':0.3,'bgm':0.3,'highscore':0x0,'musicAudio':!![],'soundAudio':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x4693ae=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x4693ae,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x4693ae);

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

}catch(_0x30be4b){
console['log'](_0x30be4b);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(!this['isGameStart']){
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelMainMenu,LevelSetting,LevelCharacter,LevelGameOver]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelMainMenu,LevelSetting,LevelCharacter,LevelGameOver]);

}
}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x145d89){
console['log'](_0x145d89);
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

},'resetGameStage':function(){
this['score']=0x0;
this['isGameStart']=![];

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...');
this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'splashClick':function(){
var _0x29b0f2=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x29b0f2);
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

},'showOverlay':function(_0xc298e){
for(i=0x0;
i<_0xc298e['length'];
i++){
if($('#'+_0xc298e[i]))$('#'+_0xc298e[i])['show']();
if(document['getElementById'](_0xc298e[i]))document['getElementById'](_0xc298e[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x1c8293){
for(i=0x0;
i<_0x1c8293['length'];
i++){
if($('#'+_0x1c8293[i]))$('#'+_0x1c8293[i])['hide']();
if(document['getElementById'](_0x1c8293[i]))document['getElementById'](_0x1c8293[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
if(this['paused']){
this['updateWhilePaused']();
this['checkWhilePaused']();

}else{
this['parent']();
this['tweens']['update'](this['tweens']['now']());

}
},'updateWhilePaused':function(){
for(var _0x88a52a=0x0;
_0x88a52a<this['entities']['length'];
_0x88a52a++){
if(this['entities'][_0x88a52a]['ignorePause']){
this['entities'][_0x88a52a]['update']();

}
}
},'checkWhilePaused':function(){
var _0x313f97={

};
for(var _0x52d8a1=0x0;
_0x52d8a1<this['entities']['length'];
_0x52d8a1++){
var _0x381bda=this['entities'][_0x52d8a1];
if(_0x381bda['ignorePause']){
if(_0x381bda['type']==ig['Entity']['TYPE']['NONE']&&_0x381bda['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x381bda['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x25938d={

},_0x5f3de5=Math['floor'](_0x381bda['pos']['x']/this['cellSize']),_0x5e069b=Math['floor'](_0x381bda['pos']['y']/this['cellSize']),_0x2c46ff=Math['floor']((_0x381bda['pos']['x']+_0x381bda['size']['x'])/this['cellSize'])+0x1,_0x4f0c97=Math['floor']((_0x381bda['pos']['y']+_0x381bda['size']['y'])/this['cellSize'])+0x1;
for(var _0x1f63a2=_0x5f3de5;
_0x1f63a2<_0x2c46ff;
_0x1f63a2++){
for(var _0x38962c=_0x5e069b;
_0x38962c<_0x4f0c97;
_0x38962c++){
if(!_0x313f97[_0x1f63a2]){
_0x313f97[_0x1f63a2]={

};
_0x313f97[_0x1f63a2][_0x38962c]=[_0x381bda];

}else if(!_0x313f97[_0x1f63a2][_0x38962c]){
_0x313f97[_0x1f63a2][_0x38962c]=[_0x381bda];

}else{
var _0x3875e1=_0x313f97[_0x1f63a2][_0x38962c];
for(var _0x6e19f5=0x0;
_0x6e19f5<_0x3875e1['length'];
_0x6e19f5++){
if(_0x381bda['touches'](_0x3875e1[_0x6e19f5])&&!_0x25938d[_0x3875e1[_0x6e19f5]['id']]){
_0x25938d[_0x3875e1[_0x6e19f5]['id']]=!![];
ig['Entity']['checkPair'](_0x381bda,_0x3875e1[_0x6e19f5]);

}
}_0x3875e1['push'](_0x381bda);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['__$']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x3e34ab,_0x1a2bfe,_0x470baf){
var _0x1c7c81=_0x3e34ab['canvas'];
_0x3e34ab['clearRect'](0x0,0x0,_0x1a2bfe,_0x470baf);
_0x1c7c81['style']['display']='none';
_0x1c7c81['offsetHeight'];
_0x1c7c81['style']['display']='inherit';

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
},'debugCL':function(_0x283d1a){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x283d1a);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x283d1a);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x283d1a);

}this['debugLine']++;

}console['log'](_0x283d1a);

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
var _0x111ecb=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x111ecb,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x111ecb,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

