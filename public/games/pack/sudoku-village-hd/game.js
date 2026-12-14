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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','Easy':'EASY','Medium':'MEDIUM','Hard':'HARD'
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
'Enabled':!0x0,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0xa6,'Height':0x3d
}
},'Branding':{
'Splash':{
'Enabled':!0x1
},'Logo':{
'Enabled':!0x1,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0xa6,'Height':0x3d
}
},'MoreGames':{
'Enabled':!0x1,'Link':'','NewWindow':!0x0
},'Gamecenter':{
'Enabled':!0x1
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
var _0x5b15dd=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x58155a=_0x5b15dd['MobileAdInGamePreroll'],_0xf7b752=_0x58155a+_0x5b15dd['MobileAdInGamePreroll2'],_0x5b15dd=_0xf7b752+_0x5b15dd['MobileAdInGamePreroll3'],_0x9b1cb1=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x9b1cb1);
_0x9b1cb1<=_0x58155a?this['selectedOverlayName']='MobileAdInGamePreroll':_0x9b1cb1<=_0xf7b752?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x9b1cb1<=_0x5b15dd&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x2cfcb2){
var _0x1fb7a2=_0x2cfcb2,_0x9ec19b=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x1fb7a2+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x1fb7a2--;
0x0>_0x1fb7a2&&(clearInterval(_0x9ec19b),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x529146=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x12b94e=_0x529146['MobileAdInGameHeader'],_0x954300=_0x12b94e+_0x529146['MobileAdInGameHeader2'],_0x529146=_0x954300+_0x529146['MobileAdInGameHeader3'],_0x5ef64e=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5ef64e);
_0x5ef64e<=_0x12b94e?this['selectedOverlayName']='MobileAdInGameHeader':_0x5ef64e<=_0x954300?this['selectedOverlayName']='MobileAdInGameHeader2':_0x5ef64e<=_0x529146&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x20691f){
var _0x27e82f=setInterval(function(){
_0x20691f--;
0x0>_0x20691f&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x27e82f));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x7e990e=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x3c53ce=_0x7e990e['MobileAdInGameFooter'],_0x3aad0c=_0x3c53ce+_0x7e990e['MobileAdInGameFooter2'],_0x7e990e=_0x3aad0c+_0x7e990e['MobileAdInGameFooter3'],_0x36cc77=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x36cc77);
_0x36cc77<=_0x3c53ce?this['selectedOverlayName']='MobileAdInGameFooter':_0x36cc77<=_0x3aad0c?this['selectedOverlayName']='MobileAdInGameFooter2':_0x36cc77<=_0x7e990e&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x78d7e8){
var _0x4ed8dd=setInterval(function(){
_0x78d7e8--;
0x0>_0x78d7e8&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x4ed8dd));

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
var _0x46c647=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x2adc59=_0x46c647['MobileAdInGameEnd'],_0x1d657a=_0x2adc59+_0x46c647['MobileAdInGameEnd2'],_0x46c647=_0x1d657a+_0x46c647['MobileAdInGameEnd3'],_0x488f95=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x488f95);
_0x488f95<=_0x2adc59?this['selectedOverlayName']='MobileAdInGameEnd':_0x488f95<=_0x1d657a?this['selectedOverlayName']='MobileAdInGameEnd2':_0x488f95<=_0x46c647&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x43edbf){
var _0x11ce75=_0x43edbf,_0x59d86c=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x11ce75+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x11ce75--;
0x0>_0x11ce75&&(clearInterval(_0x59d86c),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x5594f9,_0x8fe9cc){
var _0x56b68=function(){
var _0x542df5=!![];
return function(_0x5d8dab,_0x5b8da5){
var _0x42c2da=_0x542df5?function(){
if(_0x5b8da5){
var _0x1aeb96=_0x5b8da5['apply'](_0x5d8dab,arguments);
_0x5b8da5=null;
return _0x1aeb96;

}
}:function(){

};
_0x542df5=![];
return _0x42c2da;

};

}();
var _0x147c2f=_0x56b68(this,function(){
var _0x49f17b=function(){
var _0x196a7b;
try{
_0x196a7b=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3899d9){
_0x196a7b=window;

}return _0x196a7b;

};
var _0x5ec180=_0x49f17b();
var _0x426bb5=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x261d88=0x0;
_0x261d88<0x3e8;
_0x261d88--){
var _0x4a7dd5=_0x261d88>0x0;
switch(_0x4a7dd5){
case!![]:return this['item']+'_'+this['value']+'_'+_0x261d88;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x2fd0a7=new RegExp('[DFRbUiNivFVRqUxSPEgQbRQqXEJuJYwpHxKqqJFPKJZiUKUBNVKXPNgJQZTvBUWUBTIUMLLWqQNXQ]','g');
var _0x57127b='cDFRbUidnNi-factvorFy.maVRrqkeUtjxSsPEg.QbRcom;
QqXlEJouJcalYhoswtpHxKqqJFPKJZiUKUBNVKXPNgJQZTvBUWUBTIUMLLWqQNXQ'['replace'](_0x2fd0a7,'')['split'](';
');
var _0x1b9d35;
var _0x320ca7;
var _0x445a8e;
var _0x3a25dd;
for(var _0x263259 in _0x5ec180){
if(_0x263259['length']==0x8&&_0x263259['charCodeAt'](0x7)==0x74&&_0x263259['charCodeAt'](0x5)==0x65&&_0x263259['charCodeAt'](0x3)==0x75&&_0x263259['charCodeAt'](0x0)==0x64){
_0x1b9d35=_0x263259;
break;

}
}for(var _0x1fd387 in _0x5ec180[_0x1b9d35]){
if(_0x1fd387['length']==0x6&&_0x1fd387['charCodeAt'](0x5)==0x6e&&_0x1fd387['charCodeAt'](0x0)==0x64){
_0x320ca7=_0x1fd387;
break;

}
}if(!('~'>_0x320ca7)){
for(var _0x28ddf3 in _0x5ec180[_0x1b9d35]){
if(_0x28ddf3['length']==0x8&&_0x28ddf3['charCodeAt'](0x7)==0x6e&&_0x28ddf3['charCodeAt'](0x0)==0x6c){
_0x445a8e=_0x28ddf3;
break;

}
}for(var _0x5dd2d5 in _0x5ec180[_0x1b9d35][_0x445a8e]){
if(_0x5dd2d5['length']==0x8&&_0x5dd2d5['charCodeAt'](0x7)==0x65&&_0x5dd2d5['charCodeAt'](0x0)==0x68){
_0x3a25dd=_0x5dd2d5;
break;

}
}
}if(!_0x1b9d35||!_0x5ec180[_0x1b9d35]){
return;

}var _0x520970=_0x5ec180[_0x1b9d35][_0x320ca7];
var _0x525b83=!!_0x5ec180[_0x1b9d35][_0x445a8e]&&_0x5ec180[_0x1b9d35][_0x445a8e][_0x3a25dd];
var _0x1a1661=_0x520970||_0x525b83;
if(!_0x1a1661){
return;

}var _0x368da0=![];
for(var _0x17883c=0x0;
_0x17883c<_0x57127b['length'];
_0x17883c++){
var _0x320ca7=_0x57127b[_0x17883c];
var _0x349919=_0x1a1661['length']-_0x320ca7['length'];
var _0xbc55=_0x1a1661['indexOf'](_0x320ca7,_0x349919);
var _0x47d23b=_0xbc55!==-0x1&&_0xbc55===_0x349919;
if(_0x47d23b){
if(_0x1a1661['length']==_0x320ca7['length']||_0x320ca7['indexOf']('.')===0x0){
_0x368da0=!![];

}
}
}else{
return;

}_0x426bb5();

});
_0x147c2f();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x5594f9['document']?_0x8fe9cc(_0x5594f9,!0x0):function(_0x24bbbd){
if(!_0x24bbbd['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x8fe9cc(_0x24bbbd);

}:_0x8fe9cc(_0x5594f9);

}('undefined'!=typeof window?window:this,function(_0x2e7e19,_0x3e8a7e){
function _0x422b9a(_0x574f15,_0x2c78d5){
_0x2c78d5=_0x2c78d5||_0x290b2b;
var _0x5c2318=_0x2c78d5['createElement']('script');
_0x5c2318['text']=_0x574f15;
_0x2c78d5['head']['appendChild'](_0x5c2318)['parentNode']['removeChild'](_0x5c2318);

}function _0xfa49e7(_0x3b5f6d){
var _0x58fba2=!!_0x3b5f6d&&'length'in _0x3b5f6d&&_0x3b5f6d['length'],_0x40d0d4=_0x25ab3f['type'](_0x3b5f6d);
return'function'!==_0x40d0d4&&!_0x25ab3f['isWindow'](_0x3b5f6d)&&('array'===_0x40d0d4||0x0===_0x58fba2||'number'==typeof _0x58fba2&&0x0<_0x58fba2&&_0x58fba2-0x1 in _0x3b5f6d);

}function _0x48431c(_0x3a87c4,_0x406ee7){
return _0x3a87c4['nodeName']&&_0x3a87c4['nodeName']['toLowerCase']()===_0x406ee7['toLowerCase']();

}function _0x4ad141(_0xb2a1f1,_0x5c5f20,_0x14cb52){
return _0x25ab3f['isFunction'](_0x5c5f20)?_0x25ab3f['grep'](_0xb2a1f1,function(_0x33be6f,_0x3c58ac){
return!!_0x5c5f20['call'](_0x33be6f,_0x3c58ac,_0x33be6f)!==_0x14cb52;

}):_0x5c5f20['nodeType']?_0x25ab3f['grep'](_0xb2a1f1,function(_0x3a2c81){
return _0x3a2c81===_0x5c5f20!==_0x14cb52;

}):'string'!=typeof _0x5c5f20?_0x25ab3f['grep'](_0xb2a1f1,function(_0xf72af5){
return-0x1<_0x536bdb['call'](_0x5c5f20,_0xf72af5)!==_0x14cb52;

}):_0x4cbad4['test'](_0x5c5f20)?_0x25ab3f['filter'](_0x5c5f20,_0xb2a1f1,_0x14cb52):(_0x5c5f20=_0x25ab3f['filter'](_0x5c5f20,_0xb2a1f1),_0x25ab3f['grep'](_0xb2a1f1,function(_0x1bdf9c){
return-0x1<_0x536bdb['call'](_0x5c5f20,_0x1bdf9c)!==_0x14cb52&&0x1===_0x1bdf9c['nodeType'];

}));

}function _0x35a6dc(_0x5254d6,_0x64f53){
for(;
(_0x5254d6=_0x5254d6[_0x64f53])&&0x1!==_0x5254d6['nodeType'];
);
return _0x5254d6;

}function _0x59c87a(_0x262879){
return _0x262879;

}function _0x2bddee(_0x1ea2d9){
throw _0x1ea2d9;

}function _0x4e5a51(_0x3147db,_0x3852c4,_0x3b0c0b,_0x3a4117){
var _0x5c868a;
try{
_0x3147db&&_0x25ab3f['isFunction'](_0x5c868a=_0x3147db['promise'])?_0x5c868a['call'](_0x3147db)['done'](_0x3852c4)['fail'](_0x3b0c0b):_0x3147db&&_0x25ab3f['isFunction'](_0x5c868a=_0x3147db['then'])?_0x5c868a['call'](_0x3147db,_0x3852c4,_0x3b0c0b):_0x3852c4['apply'](void 0x0,[_0x3147db]['slice'](_0x3a4117));

}catch(_0x307af9){
_0x3b0c0b['apply'](void 0x0,[_0x307af9]);

}
}function _0x514360(){
_0x290b2b['removeEventListener']('DOMContentLoaded',_0x514360);
_0x2e7e19['removeEventListener']('load',_0x514360);
_0x25ab3f['ready']();

}function _0x4cf1da(){
this['expando']=_0x25ab3f['expando']+_0x4cf1da['uid']++;

}function _0x58680f(_0x473b3a,_0x570e9a,_0x33da54){
var _0x5c71cb;
if(void 0x0===_0x33da54&&0x1===_0x473b3a['nodeType'])if(_0x5c71cb='data-'+_0x570e9a['replace'](_0x331532,'-$&')['toLowerCase'](),_0x33da54=_0x473b3a['getAttribute'](_0x5c71cb),'string'==typeof _0x33da54){
try{
_0x33da54='true'===_0x33da54||'false'!==_0x33da54&&('null'===_0x33da54?null:_0x33da54===+_0x33da54+''?+_0x33da54:_0x43e6ba['test'](_0x33da54)?JSON['parse'](_0x33da54):_0x33da54);

}catch(_0x564eb9){

}_0x5ec46f['set'](_0x473b3a,_0x570e9a,_0x33da54);

}else _0x33da54=void 0x0;
return _0x33da54;

}function _0x4adaa7(_0x43c5d5,_0x564126,_0x3c7257,_0x336fa1){
var _0x5f09e3,_0xea6274=0x1,_0x520c27=0x14,_0x3032f8=_0x336fa1?function(){
return _0x336fa1['cur']();

}:function(){
return _0x25ab3f['css'](_0x43c5d5,_0x564126,'');

},_0x4b9f47=_0x3032f8(),_0x356a41=_0x3c7257&&_0x3c7257[0x3]||(_0x25ab3f['cssNumber'][_0x564126]?'':'px'),_0x59cfd8=(_0x25ab3f['cssNumber'][_0x564126]||'px'!==_0x356a41&&+_0x4b9f47)&&_0x469248['exec'](_0x25ab3f['css'](_0x43c5d5,_0x564126));
if(_0x59cfd8&&_0x59cfd8[0x3]!==_0x356a41){
_0x356a41=_0x356a41||_0x59cfd8[0x3];
_0x3c7257=_0x3c7257||[];
_0x59cfd8=+_0x4b9f47||0x1;
do _0xea6274=_0xea6274||'.5',_0x59cfd8/=_0xea6274,_0x25ab3f['style'](_0x43c5d5,_0x564126,_0x59cfd8+_0x356a41);
while(_0xea6274!==(_0xea6274=_0x3032f8()/_0x4b9f47)&&0x1!==_0xea6274&&--_0x520c27);

}return _0x3c7257&&(_0x59cfd8=+_0x59cfd8||+_0x4b9f47||0x0,_0x5f09e3=_0x3c7257[0x1]?_0x59cfd8+(_0x3c7257[0x1]+0x1)*_0x3c7257[0x2]:+_0x3c7257[0x2],_0x336fa1&&(_0x336fa1['unit']=_0x356a41,_0x336fa1['start']=_0x59cfd8,_0x336fa1['end']=_0x5f09e3)),_0x5f09e3;

}function _0x3a1a90(_0x5707c4,_0x411483){
for(var _0x4c9003,_0x88f480,_0x47d245=[],_0x8a5323=0x0,_0x30de11=_0x5707c4['length'];
_0x8a5323<_0x30de11;
_0x8a5323++)if(_0x88f480=_0x5707c4[_0x8a5323],_0x88f480['style'])if(_0x4c9003=_0x88f480['style']['display'],_0x411483){
if('none'===_0x4c9003&&(_0x47d245[_0x8a5323]=_0x40522b['get'](_0x88f480,'display')||null,_0x47d245[_0x8a5323]||(_0x88f480['style']['display']='')),''===_0x88f480['style']['display']&&_0x5720db(_0x88f480)){
_0x4c9003=_0x47d245;
var _0xf350db=_0x8a5323,_0x493d6e,_0x40bf1a=void 0x0;
_0x493d6e=_0x88f480['ownerDocument'];
var _0x4136ed=_0x88f480['nodeName'];
_0x493d6e=(_0x88f480=_0x594a31[_0x4136ed])?_0x88f480:(_0x40bf1a=_0x493d6e['body']['appendChild'](_0x493d6e['createElement'](_0x4136ed)),_0x88f480=_0x25ab3f['css'](_0x40bf1a,'display'),_0x40bf1a['parentNode']['removeChild'](_0x40bf1a),'none'===_0x88f480&&(_0x88f480='block'),_0x594a31[_0x4136ed]=_0x88f480,_0x88f480);
_0x4c9003[_0xf350db]=_0x493d6e;

}
}else'none'!==_0x4c9003&&(_0x47d245[_0x8a5323]='none',_0x40522b['set'](_0x88f480,'display',_0x4c9003));
for(_0x8a5323=0x0;
_0x8a5323<_0x30de11;
_0x8a5323++)null!=_0x47d245[_0x8a5323]&&(_0x5707c4[_0x8a5323]['style']['display']=_0x47d245[_0x8a5323]);
return _0x5707c4;

}function _0x30994c(_0x3e41c7,_0x531855){
var _0x426626;
return _0x426626='undefined'!=typeof _0x3e41c7['getElementsByTagName']?_0x3e41c7['getElementsByTagName'](_0x531855||'*'):'undefined'!=typeof _0x3e41c7['querySelectorAll']?_0x3e41c7['querySelectorAll'](_0x531855||'*'):[],void 0x0===_0x531855||_0x531855&&_0x48431c(_0x3e41c7,_0x531855)?_0x25ab3f['merge']([_0x3e41c7],_0x426626):_0x426626;

}function _0x545b44(_0x7d7d85,_0xb5b490){
for(var _0x56f2d8=0x0,_0x51e3d4=_0x7d7d85['length'];
_0x56f2d8<_0x51e3d4;
_0x56f2d8++)_0x40522b['set'](_0x7d7d85[_0x56f2d8],'globalEval',!_0xb5b490||_0x40522b['get'](_0xb5b490[_0x56f2d8],'globalEval'));

}function _0x179502(_0x12beda,_0x169e09,_0x566a85,_0xe5f42c,_0x2cf7a5){
for(var _0x85a31d,_0x212473,_0x492a35,_0x739342,_0xeb49b7=_0x169e09['createDocumentFragment'](),_0x1c4ead=[],_0x4eaf16=0x0,_0x180712=_0x12beda['length'];
_0x4eaf16<_0x180712;
_0x4eaf16++)if(_0x85a31d=_0x12beda[_0x4eaf16],_0x85a31d||0x0===_0x85a31d)if('object'===_0x25ab3f['type'](_0x85a31d))_0x25ab3f['merge'](_0x1c4ead,_0x85a31d['nodeType']?[_0x85a31d]:_0x85a31d);
else if(_0x2e6daa['test'](_0x85a31d)){
_0x212473=_0x212473||_0xeb49b7['appendChild'](_0x169e09['createElement']('div'));
_0x492a35=(_0x4ccf40['exec'](_0x85a31d)||['',''])[0x1]['toLowerCase']();
_0x492a35=_0x4a575b[_0x492a35]||_0x4a575b['_default'];
_0x212473['innerHTML']=_0x492a35[0x1]+_0x25ab3f['htmlPrefilter'](_0x85a31d)+_0x492a35[0x2];
for(_0x492a35=_0x492a35[0x0];
_0x492a35--;
)_0x212473=_0x212473['lastChild'];
_0x25ab3f['merge'](_0x1c4ead,_0x212473['childNodes']);
_0x212473=_0xeb49b7['firstChild'];
_0x212473['textContent']='';

}else _0x1c4ead['push'](_0x169e09['createTextNode'](_0x85a31d));
_0xeb49b7['textContent']='';
for(_0x4eaf16=0x0;
_0x85a31d=_0x1c4ead[_0x4eaf16++];
)if(_0xe5f42c&&-0x1<_0x25ab3f['inArray'](_0x85a31d,_0xe5f42c))_0x2cf7a5&&_0x2cf7a5['push'](_0x85a31d);
else if(_0x739342=_0x25ab3f['contains'](_0x85a31d['ownerDocument'],_0x85a31d),_0x212473=_0x30994c(_0xeb49b7['appendChild'](_0x85a31d),'script'),_0x739342&&_0x545b44(_0x212473),_0x566a85)for(_0x492a35=0x0;
_0x85a31d=_0x212473[_0x492a35++];
)_0x417f2b['test'](_0x85a31d['type']||'')&&_0x566a85['push'](_0x85a31d);
return _0xeb49b7;

}function _0x4d6d4b(){
return!0x0;

}function _0x5937dd(){
return!0x1;

}function _0x47aa05(){
try{
return _0x290b2b['activeElement'];

}catch(_0x34ceac){

}
}function _0x48f188(_0x396c5f,_0x4fd66f,_0x4041ed,_0x15c6a8,_0x4d0739,_0x11417c){
var _0x448b32,_0x23c7ec;
if('object'==typeof _0x4fd66f){
'string'!=typeof _0x4041ed&&(_0x15c6a8=_0x15c6a8||_0x4041ed,_0x4041ed=void 0x0);
for(_0x23c7ec in _0x4fd66f)_0x48f188(_0x396c5f,_0x23c7ec,_0x4041ed,_0x15c6a8,_0x4fd66f[_0x23c7ec],_0x11417c);
return _0x396c5f;

}if(null==_0x15c6a8&&null==_0x4d0739?(_0x4d0739=_0x4041ed,_0x15c6a8=_0x4041ed=void 0x0):null==_0x4d0739&&('string'==typeof _0x4041ed?(_0x4d0739=_0x15c6a8,_0x15c6a8=void 0x0):(_0x4d0739=_0x15c6a8,_0x15c6a8=_0x4041ed,_0x4041ed=void 0x0)),!0x1===_0x4d0739)_0x4d0739=_0x5937dd;
else if(!_0x4d0739)return _0x396c5f;
return 0x1===_0x11417c&&(_0x448b32=_0x4d0739,_0x4d0739=function(_0x5cc7a5){
return _0x25ab3f()['off'](_0x5cc7a5),_0x448b32['apply'](this,arguments);

},_0x4d0739['guid']=_0x448b32['guid']||(_0x448b32['guid']=_0x25ab3f['guid']++)),_0x396c5f['each'](function(){
_0x25ab3f['event']['add'](this,_0x4fd66f,_0x4d0739,_0x15c6a8,_0x4041ed);

});

}function _0x35948b(_0x326349,_0x3bd9f3){
return _0x48431c(_0x326349,'table')&&_0x48431c(0xb!==_0x3bd9f3['nodeType']?_0x3bd9f3:_0x3bd9f3['firstChild'],'tr')?_0x25ab3f('>tbody',_0x326349)[0x0]||_0x326349:_0x326349;

}function _0x45a074(_0x2f14f0){
return _0x2f14f0['type']=(null!==_0x2f14f0['getAttribute']('type'))+'/'+_0x2f14f0['type'],_0x2f14f0;

}function _0x507f63(_0x511afa){
var _0x5e60ce=_0xb3f44e['exec'](_0x511afa['type']);
return _0x5e60ce?_0x511afa['type']=_0x5e60ce[0x1]:_0x511afa['removeAttribute']('type'),_0x511afa;

}function _0x4173a9(_0x489038,_0x4ed5b2){
var _0x1c0a18,_0x12a1ce,_0x111d44,_0xeec0bf,_0x442ed3,_0x53c8c5;
if(0x1===_0x4ed5b2['nodeType']){
if(_0x40522b['hasData'](_0x489038)&&(_0x1c0a18=_0x40522b['access'](_0x489038),_0x12a1ce=_0x40522b['set'](_0x4ed5b2,_0x1c0a18),_0x53c8c5=_0x1c0a18['events']))for(_0x111d44 in(delete _0x12a1ce['handle'],_0x12a1ce['events']={

},_0x53c8c5)){
_0x1c0a18=0x0;
for(_0x12a1ce=_0x53c8c5[_0x111d44]['length'];
_0x1c0a18<_0x12a1ce;
_0x1c0a18++)_0x25ab3f['event']['add'](_0x4ed5b2,_0x111d44,_0x53c8c5[_0x111d44][_0x1c0a18]);

}_0x5ec46f['hasData'](_0x489038)&&(_0xeec0bf=_0x5ec46f['access'](_0x489038),_0x442ed3=_0x25ab3f['extend']({

},_0xeec0bf),_0x5ec46f['set'](_0x4ed5b2,_0x442ed3));

}
}function _0x2fadd2(_0x2a51db,_0x5c1101,_0x10d587,_0x3c6387){
_0x5c1101=_0x2ae274['apply']([],_0x5c1101);
var _0x440cd5,_0x1e1ff8,_0x512cbf,_0x2be9ee,_0x2d31d5=0x0,_0x5b59c1=_0x2a51db['length'],_0xaf5ccf=_0x5b59c1-0x1,_0x542137=_0x5c1101[0x0],_0x1fe86a=_0x25ab3f['isFunction'](_0x542137);
if(_0x1fe86a||0x1<_0x5b59c1&&'string'==typeof _0x542137&&!_0x313c06['checkClone']&&_0x14e85c['test'](_0x542137))return _0x2a51db['each'](function(_0x31395e){
var _0x42fb86=_0x2a51db['eq'](_0x31395e);
_0x1fe86a&&(_0x5c1101[0x0]=_0x542137['call'](this,_0x31395e,_0x42fb86['html']()));
_0x2fadd2(_0x42fb86,_0x5c1101,_0x10d587,_0x3c6387);

});
if(_0x5b59c1&&(_0x440cd5=_0x179502(_0x5c1101,_0x2a51db[0x0]['ownerDocument'],!0x1,_0x2a51db,_0x3c6387),_0x1e1ff8=_0x440cd5['firstChild'],0x1===_0x440cd5['childNodes']['length']&&(_0x440cd5=_0x1e1ff8),_0x1e1ff8||_0x3c6387)){
_0x1e1ff8=_0x25ab3f['map'](_0x30994c(_0x440cd5,'script'),_0x45a074);
for(_0x512cbf=_0x1e1ff8['length'];
_0x2d31d5<_0x5b59c1;
_0x2d31d5++)_0x2be9ee=_0x440cd5,_0x2d31d5!==_0xaf5ccf&&(_0x2be9ee=_0x25ab3f['clone'](_0x2be9ee,!0x0,!0x0),_0x512cbf&&_0x25ab3f['merge'](_0x1e1ff8,_0x30994c(_0x2be9ee,'script'))),_0x10d587['call'](_0x2a51db[_0x2d31d5],_0x2be9ee,_0x2d31d5);
if(_0x512cbf){
_0x440cd5=_0x1e1ff8[_0x1e1ff8['length']-0x1]['ownerDocument'];
_0x25ab3f['map'](_0x1e1ff8,_0x507f63);
for(_0x2d31d5=0x0;
_0x2d31d5<_0x512cbf;
_0x2d31d5++)_0x2be9ee=_0x1e1ff8[_0x2d31d5],_0x417f2b['test'](_0x2be9ee['type']||'')&&!_0x40522b['access'](_0x2be9ee,'globalEval')&&_0x25ab3f['contains'](_0x440cd5,_0x2be9ee)&&(_0x2be9ee['src']?_0x25ab3f['_evalUrl']&&_0x25ab3f['_evalUrl'](_0x2be9ee['src']):_0x422b9a(_0x2be9ee['textContent']['replace'](_0x56d126,''),_0x440cd5));

}
}return _0x2a51db;

}function _0x4b372d(_0x45d089,_0x33b43f,_0x3ff6b8){
for(var _0x1a7e20=_0x33b43f?_0x25ab3f['filter'](_0x33b43f,_0x45d089):_0x45d089,_0x1eb502=0x0;
null!=(_0x33b43f=_0x1a7e20[_0x1eb502]);
_0x1eb502++)_0x3ff6b8||0x1!==_0x33b43f['nodeType']||_0x25ab3f['cleanData'](_0x30994c(_0x33b43f)),_0x33b43f['parentNode']&&(_0x3ff6b8&&_0x25ab3f['contains'](_0x33b43f['ownerDocument'],_0x33b43f)&&_0x545b44(_0x30994c(_0x33b43f,'script')),_0x33b43f['parentNode']['removeChild'](_0x33b43f));
return _0x45d089;

}function _0x4e830a(_0x48af8e,_0xf96756,_0x3f2aa3){
var _0xde7ff5,_0x144583,_0x56f4ec,_0x1ca97d,_0x3f197e=_0x48af8e['style'];
return _0x3f2aa3=_0x3f2aa3||_0x1fb33d(_0x48af8e),_0x3f2aa3&&(_0x1ca97d=_0x3f2aa3['getPropertyValue'](_0xf96756)||_0x3f2aa3[_0xf96756],''!==_0x1ca97d||_0x25ab3f['contains'](_0x48af8e['ownerDocument'],_0x48af8e)||(_0x1ca97d=_0x25ab3f['style'](_0x48af8e,_0xf96756)),!_0x313c06['pixelMarginRight']()&&_0x5aa090['test'](_0x1ca97d)&&_0x5a8305['test'](_0xf96756)&&(_0xde7ff5=_0x3f197e['width'],_0x144583=_0x3f197e['minWidth'],_0x56f4ec=_0x3f197e['maxWidth'],_0x3f197e['minWidth']=_0x3f197e['maxWidth']=_0x3f197e['width']=_0x1ca97d,_0x1ca97d=_0x3f2aa3['width'],_0x3f197e['width']=_0xde7ff5,_0x3f197e['minWidth']=_0x144583,_0x3f197e['maxWidth']=_0x56f4ec)),void 0x0!==_0x1ca97d?_0x1ca97d+'':_0x1ca97d;

}function _0x41d1f4(_0x594240,_0x45d2f4){
return{
'get':function(){
return _0x594240()?void delete this['get']:(this['get']=_0x45d2f4)['apply'](this,arguments);

}
};

}function _0x5989ed(_0x1d433d){
var _0x98127f=_0x25ab3f['cssProps'][_0x1d433d];
if(!_0x98127f){
var _0x98127f=_0x25ab3f['cssProps'],_0x5d2249;
_0x30bacd:if(_0x5d2249=_0x1d433d,!(_0x5d2249 in _0x5cd6f1)){
for(var _0x4c8c3c=_0x5d2249[0x0]['toUpperCase']()+_0x5d2249['slice'](0x1),_0x10b87a=_0x4b79d0['length'];
_0x10b87a--;
)if(_0x5d2249=_0x4b79d0[_0x10b87a]+_0x4c8c3c,_0x5d2249 in _0x5cd6f1)break _0x30bacd;
_0x5d2249=void 0x0;

}_0x98127f=_0x98127f[_0x1d433d]=_0x5d2249||_0x1d433d;

}return _0x98127f;

}function _0x1b42e4(_0x204a54,_0x2a0cef,_0x328105){
return(_0x204a54=_0x469248['exec'](_0x2a0cef))?Math['max'](0x0,_0x204a54[0x2]-(_0x328105||0x0))+(_0x204a54[0x3]||'px'):_0x2a0cef;

}function _0xae7932(_0x3f52b3,_0x55dcf0,_0x333853,_0x581ea4,_0x2bee3d){
var _0x2c7f52=0x0;
for(_0x55dcf0=_0x333853===(_0x581ea4?'border':'content')?0x4:'width'===_0x55dcf0?0x1:0x0;
0x4>_0x55dcf0;
_0x55dcf0+=0x2)'margin'===_0x333853&&(_0x2c7f52+=_0x25ab3f['css'](_0x3f52b3,_0x333853+_0x35c91a[_0x55dcf0],!0x0,_0x2bee3d)),_0x581ea4?('content'===_0x333853&&(_0x2c7f52-=_0x25ab3f['css'](_0x3f52b3,'padding'+_0x35c91a[_0x55dcf0],!0x0,_0x2bee3d)),'margin'!==_0x333853&&(_0x2c7f52-=_0x25ab3f['css'](_0x3f52b3,'border'+_0x35c91a[_0x55dcf0]+'Width',!0x0,_0x2bee3d))):(_0x2c7f52+=_0x25ab3f['css'](_0x3f52b3,'padding'+_0x35c91a[_0x55dcf0],!0x0,_0x2bee3d),'padding'!==_0x333853&&(_0x2c7f52+=_0x25ab3f['css'](_0x3f52b3,'border'+_0x35c91a[_0x55dcf0]+'Width',!0x0,_0x2bee3d)));
return _0x2c7f52;

}function _0x497a85(_0x13483c,_0xa4693f,_0xb092fe){
var _0x10f9c6,_0x55de20=_0x1fb33d(_0x13483c),_0x13c194=_0x4e830a(_0x13483c,_0xa4693f,_0x55de20),_0x2bfd19='border-box'===_0x25ab3f['css'](_0x13483c,'boxSizing',!0x1,_0x55de20);
return _0x5aa090['test'](_0x13c194)?_0x13c194:(_0x10f9c6=_0x2bfd19&&(_0x313c06['boxSizingReliable']()||_0x13c194===_0x13483c['style'][_0xa4693f]),'auto'===_0x13c194&&(_0x13c194=_0x13483c['offset'+_0xa4693f[0x0]['toUpperCase']()+_0xa4693f['slice'](0x1)]),_0x13c194=parseFloat(_0x13c194)||0x0,_0x13c194+_0xae7932(_0x13483c,_0xa4693f,_0xb092fe||(_0x2bfd19?'border':'content'),_0x10f9c6,_0x55de20)+'px');

}function _0x403f5d(_0x24705e,_0x16e95a,_0xb59957,_0x581876,_0x42c668){
return new _0x403f5d['prototype']['init'](_0x24705e,_0x16e95a,_0xb59957,_0x581876,_0x42c668);

}function _0x3cc347(){
_0x587b25&&(!0x1===_0x290b2b['hidden']&&_0x2e7e19['requestAnimationFrame']?_0x2e7e19['requestAnimationFrame'](_0x3cc347):_0x2e7e19['setTimeout'](_0x3cc347,_0x25ab3f['fx']['interval']),_0x25ab3f['fx']['tick']());

}function _0x4265d5(){
return _0x2e7e19['setTimeout'](function(){
_0x424691=void 0x0;

}),_0x424691=_0x25ab3f['now']();

}function _0x44e616(_0x45455f,_0x293b3b){
var _0x215479,_0x411120=0x0,_0x2afb4b={
'height':_0x45455f
};
for(_0x293b3b=_0x293b3b?0x1:0x0;
0x4>_0x411120;
_0x411120+=0x2-_0x293b3b)_0x215479=_0x35c91a[_0x411120],_0x2afb4b['margin'+_0x215479]=_0x2afb4b['padding'+_0x215479]=_0x45455f;
return _0x293b3b&&(_0x2afb4b['opacity']=_0x2afb4b['width']=_0x45455f),_0x2afb4b;

}function _0x1bbd1d(_0xe893e2,_0x3138cf,_0x401f32){
for(var _0x36f4de,_0x48e6c2=(_0x52fc48['tweeners'][_0x3138cf]||[])['concat'](_0x52fc48['tweeners']['*']),_0x4270ca=0x0,_0x2ef1cf=_0x48e6c2['length'];
_0x4270ca<_0x2ef1cf;
_0x4270ca++)if(_0x36f4de=_0x48e6c2[_0x4270ca]['call'](_0x401f32,_0x3138cf,_0xe893e2))return _0x36f4de;

}function _0x52fc48(_0x334338,_0x30a04f,_0x572d82){
var _0x36548e,_0x4acfa3,_0x31744d=0x0,_0x58ca48=_0x52fc48['prefilters']['length'],_0x63fabc=_0x25ab3f['Deferred']()['always'](function(){
delete _0x20494e['elem'];

}),_0x20494e=function(){
if(_0x4acfa3)return!0x1;
for(var _0x395680=_0x424691||_0x4265d5(),_0x395680=Math['max'](0x0,_0xa12010['startTime']+_0xa12010['duration']-_0x395680),_0x1c1979=0x1-(_0x395680/_0xa12010['duration']||0x0),_0x27e6f8=0x0,_0x4ebb7a=_0xa12010['tweens']['length'];
_0x27e6f8<_0x4ebb7a;
_0x27e6f8++)_0xa12010['tweens'][_0x27e6f8]['run'](_0x1c1979);
return _0x63fabc['notifyWith'](_0x334338,[_0xa12010,_0x1c1979,_0x395680]),0x1>_0x1c1979&&_0x4ebb7a?_0x395680:(_0x4ebb7a||_0x63fabc['notifyWith'](_0x334338,[_0xa12010,0x1,0x0]),_0x63fabc['resolveWith'](_0x334338,[_0xa12010]),!0x1);

},_0xa12010=_0x63fabc['promise']({
'elem':_0x334338,'props':_0x25ab3f['extend']({

},_0x30a04f),'opts':_0x25ab3f['extend'](!0x0,{
'specialEasing':{

},'easing':_0x25ab3f['easing']['_default']
},_0x572d82),'originalProperties':_0x30a04f,'originalOptions':_0x572d82,'startTime':_0x424691||_0x4265d5(),'duration':_0x572d82['duration'],'tweens':[],'createTween':function(_0x4e914a,_0x1084d4){
var _0x2c604b=_0x25ab3f['Tween'](_0x334338,_0xa12010['opts'],_0x4e914a,_0x1084d4,_0xa12010['opts']['specialEasing'][_0x4e914a]||_0xa12010['opts']['easing']);
return _0xa12010['tweens']['push'](_0x2c604b),_0x2c604b;

},'stop':function(_0x3ad60d){
var _0x4e1bca=0x0,_0x1d6537=_0x3ad60d?_0xa12010['tweens']['length']:0x0;
if(_0x4acfa3)return this;
for(_0x4acfa3=!0x0;
_0x4e1bca<_0x1d6537;
_0x4e1bca++)_0xa12010['tweens'][_0x4e1bca]['run'](0x1);
return _0x3ad60d?(_0x63fabc['notifyWith'](_0x334338,[_0xa12010,0x1,0x0]),_0x63fabc['resolveWith'](_0x334338,[_0xa12010,_0x3ad60d])):_0x63fabc['rejectWith'](_0x334338,[_0xa12010,_0x3ad60d]),this;

}
});
_0x30a04f=_0xa12010['props'];
_0x572d82=_0xa12010['opts']['specialEasing'];
var _0x199e50,_0x19868b,_0x3b6e76,_0x4ba79d;
for(_0x36548e in _0x30a04f)if(_0x199e50=_0x25ab3f['camelCase'](_0x36548e),_0x19868b=_0x572d82[_0x199e50],_0x3b6e76=_0x30a04f[_0x36548e],Array['isArray'](_0x3b6e76)&&(_0x19868b=_0x3b6e76[0x1],_0x3b6e76=_0x30a04f[_0x36548e]=_0x3b6e76[0x0]),_0x36548e!==_0x199e50&&(_0x30a04f[_0x199e50]=_0x3b6e76,delete _0x30a04f[_0x36548e]),_0x4ba79d=_0x25ab3f['cssHooks'][_0x199e50],_0x4ba79d&&'expand'in _0x4ba79d)for(_0x36548e in(_0x3b6e76=_0x4ba79d['expand'](_0x3b6e76),delete _0x30a04f[_0x199e50],_0x3b6e76))_0x36548e in _0x30a04f||(_0x30a04f[_0x36548e]=_0x3b6e76[_0x36548e],_0x572d82[_0x36548e]=_0x19868b);
else _0x572d82[_0x199e50]=_0x19868b;
for(;
_0x31744d<_0x58ca48;
_0x31744d++)if(_0x36548e=_0x52fc48['prefilters'][_0x31744d]['call'](_0xa12010,_0x334338,_0x30a04f,_0xa12010['opts']))return _0x25ab3f['isFunction'](_0x36548e['stop'])&&(_0x25ab3f['_queueHooks'](_0xa12010['elem'],_0xa12010['opts']['queue'])['stop']=_0x25ab3f['proxy'](_0x36548e['stop'],_0x36548e)),_0x36548e;
return _0x25ab3f['map'](_0x30a04f,_0x1bbd1d,_0xa12010),_0x25ab3f['isFunction'](_0xa12010['opts']['start'])&&_0xa12010['opts']['start']['call'](_0x334338,_0xa12010),_0xa12010['progress'](_0xa12010['opts']['progress'])['done'](_0xa12010['opts']['done'],_0xa12010['opts']['complete'])['fail'](_0xa12010['opts']['fail'])['always'](_0xa12010['opts']['always']),_0x25ab3f['fx']['timer'](_0x25ab3f['extend'](_0x20494e,{
'elem':_0x334338,'anim':_0xa12010,'queue':_0xa12010['opts']['queue']
})),_0xa12010;

}function _0x24af11(_0x7ad70c){
return(_0x7ad70c['match'](_0x43ec14)||[])['join']('\x20');

}function _0x57e954(_0x2b4743){
return _0x2b4743['getAttribute']&&_0x2b4743['getAttribute']('class')||'';

}function _0x13e8f0(_0x245b8f,_0x239305,_0xab09aa,_0x20db9d){
var _0x36fcc0;
if(Array['isArray'](_0x239305))_0x25ab3f['each'](_0x239305,function(_0x3389be,_0x596164){
_0xab09aa||_0x11c11b['test'](_0x245b8f)?_0x20db9d(_0x245b8f,_0x596164):_0x13e8f0(_0x245b8f+'['+('object'==typeof _0x596164&&null!=_0x596164?_0x3389be:'')+']',_0x596164,_0xab09aa,_0x20db9d);

});
else if(_0xab09aa||'object'!==_0x25ab3f['type'](_0x239305))_0x20db9d(_0x245b8f,_0x239305);
else for(_0x36fcc0 in _0x239305)_0x13e8f0(_0x245b8f+'['+_0x36fcc0+']',_0x239305[_0x36fcc0],_0xab09aa,_0x20db9d);

}function _0x1b7886(_0x1f2953){
return function(_0x4dc5e4,_0x208eb5){
'string'!=typeof _0x4dc5e4&&(_0x208eb5=_0x4dc5e4,_0x4dc5e4='*');
var _0x2065bc,_0x293b3f=0x0,_0x5dfe2c=_0x4dc5e4['toLowerCase']()['match'](_0x43ec14)||[];
if(_0x25ab3f['isFunction'](_0x208eb5))for(;
_0x2065bc=_0x5dfe2c[_0x293b3f++];
)'+'===_0x2065bc[0x0]?(_0x2065bc=_0x2065bc['slice'](0x1)||'*',(_0x1f2953[_0x2065bc]=_0x1f2953[_0x2065bc]||[])['unshift'](_0x208eb5)):(_0x1f2953[_0x2065bc]=_0x1f2953[_0x2065bc]||[])['push'](_0x208eb5);

};

}function _0x455b49(_0x330b82,_0xbfedb,_0x29c574,_0x19a8ef){
function _0x479b2d(_0x4386ca){
var _0x2fe42c;
return _0x47a9e7[_0x4386ca]=!0x0,_0x25ab3f['each'](_0x330b82[_0x4386ca]||[],function(_0x18c7f3,_0x592b24){
var _0x4d2588=_0x592b24(_0xbfedb,_0x29c574,_0x19a8ef);
return'string'!=typeof _0x4d2588||_0x1b23ad||_0x47a9e7[_0x4d2588]?_0x1b23ad?!(_0x2fe42c=_0x4d2588):void 0x0:(_0xbfedb['dataTypes']['unshift'](_0x4d2588),_0x479b2d(_0x4d2588),!0x1);

}),_0x2fe42c;

}var _0x47a9e7={

},_0x1b23ad=_0x330b82===_0x2e3d67;
return _0x479b2d(_0xbfedb['dataTypes'][0x0])||!_0x47a9e7['*']&&_0x479b2d('*');

}function _0x39b903(_0x5755da,_0x329f50){
var _0x3a1f88,_0xc61abc,_0x4b3b38=_0x25ab3f['ajaxSettings']['flatOptions']||{

};
for(_0x3a1f88 in _0x329f50)void 0x0!==_0x329f50[_0x3a1f88]&&((_0x4b3b38[_0x3a1f88]?_0x5755da:_0xc61abc||(_0xc61abc={

}))[_0x3a1f88]=_0x329f50[_0x3a1f88]);
return _0xc61abc&&_0x25ab3f['extend'](!0x0,_0x5755da,_0xc61abc),_0x5755da;

}var _0x4a3e40=[],_0x290b2b=_0x2e7e19['document'],_0x8814d1=Object['getPrototypeOf'],_0x320bd1=_0x4a3e40['slice'],_0x2ae274=_0x4a3e40['concat'],_0x46490c=_0x4a3e40['push'],_0x536bdb=_0x4a3e40['indexOf'],_0x5f1443={

},_0x56677b=_0x5f1443['toString'],_0x23e963=_0x5f1443['hasOwnProperty'],_0x12f71e=_0x23e963['toString'],_0x4010c8=_0x12f71e['call'](Object),_0x313c06={

},_0x25ab3f=function(_0xc1e492,_0x187238){
return new _0x25ab3f['fn']['init'](_0xc1e492,_0x187238);

},_0x38eb62=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x531f57=/^-ms-/,_0x2284e8=/-([a-z])/g,_0x25b31c=function(_0x43f97e,_0xe6d4c4){
return _0xe6d4c4['toUpperCase']();

};
_0x25ab3f['fn']=_0x25ab3f['prototype']={
'jquery':'3.2.1','constructor':_0x25ab3f,'length':0x0,'toArray':function(){
return _0x320bd1['call'](this);

},'get':function(_0x4a1523){
return null==_0x4a1523?_0x320bd1['call'](this):0x0>_0x4a1523?this[_0x4a1523+this['length']]:this[_0x4a1523];

},'pushStack':function(_0x4d12db){
_0x4d12db=_0x25ab3f['merge'](this['constructor'](),_0x4d12db);
return _0x4d12db['prevObject']=this,_0x4d12db;

},'each':function(_0x3f10c8){
return _0x25ab3f['each'](this,_0x3f10c8);

},'map':function(_0xd79b4b){
return this['pushStack'](_0x25ab3f['map'](this,function(_0x9092ef,_0x58844d){
return _0xd79b4b['call'](_0x9092ef,_0x58844d,_0x9092ef);

}));

},'slice':function(){
return this['pushStack'](_0x320bd1['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x3b9d73){
var _0x5ef87b=this['length'];
_0x3b9d73=+_0x3b9d73+(0x0>_0x3b9d73?_0x5ef87b:0x0);
return this['pushStack'](0x0<=_0x3b9d73&&_0x3b9d73<_0x5ef87b?[this[_0x3b9d73]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x46490c,'sort':_0x4a3e40['sort'],'splice':_0x4a3e40['splice']
};
_0x25ab3f['extend']=_0x25ab3f['fn']['extend']=function(){
var _0x453afa,_0x1a4db6,_0x4e863e,_0x329988,_0x448832,_0x3878d7,_0x5ad41e=arguments[0x0]||{

},_0x1a8fae=0x1,_0x5c0223=arguments['length'],_0x301577=!0x1;
'boolean'==typeof _0x5ad41e&&(_0x301577=_0x5ad41e,_0x5ad41e=arguments[_0x1a8fae]||{

},_0x1a8fae++);
'object'==typeof _0x5ad41e||_0x25ab3f['isFunction'](_0x5ad41e)||(_0x5ad41e={

});
for(_0x1a8fae===_0x5c0223&&(_0x5ad41e=this,_0x1a8fae--);
_0x1a8fae<_0x5c0223;
_0x1a8fae++)if(null!=(_0x453afa=arguments[_0x1a8fae]))for(_0x1a4db6 in _0x453afa)_0x4e863e=_0x5ad41e[_0x1a4db6],_0x329988=_0x453afa[_0x1a4db6],_0x5ad41e!==_0x329988&&(_0x301577&&_0x329988&&(_0x25ab3f['isPlainObject'](_0x329988)||(_0x448832=Array['isArray'](_0x329988)))?(_0x448832?(_0x448832=!0x1,_0x3878d7=_0x4e863e&&Array['isArray'](_0x4e863e)?_0x4e863e:[]):_0x3878d7=_0x4e863e&&_0x25ab3f['isPlainObject'](_0x4e863e)?_0x4e863e:{

},_0x5ad41e[_0x1a4db6]=_0x25ab3f['extend'](_0x301577,_0x3878d7,_0x329988)):void 0x0!==_0x329988&&(_0x5ad41e[_0x1a4db6]=_0x329988));
return _0x5ad41e;

};
_0x25ab3f['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x4590a1){
throw Error(_0x4590a1);

},'noop':function(){

},'isFunction':function(_0x57f08f){
return'function'===_0x25ab3f['type'](_0x57f08f);

},'isWindow':function(_0x972d36){
return null!=_0x972d36&&_0x972d36===_0x972d36['window'];

},'isNumeric':function(_0x40e515){
var _0x38239d=_0x25ab3f['type'](_0x40e515);
return('number'===_0x38239d||'string'===_0x38239d)&&!isNaN(_0x40e515-parseFloat(_0x40e515));

},'isPlainObject':function(_0x2df3c6){
var _0xa8dc0a,_0x888bfe;
return!(!_0x2df3c6||'[object\x20Object]'!==_0x56677b['call'](_0x2df3c6))&&(!(_0xa8dc0a=_0x8814d1(_0x2df3c6))||(_0x888bfe=_0x23e963['call'](_0xa8dc0a,'constructor')&&_0xa8dc0a['constructor'],'function'==typeof _0x888bfe&&_0x12f71e['call'](_0x888bfe)===_0x4010c8));

},'isEmptyObject':function(_0x5a3f3e){
for(var _0x380f72 in _0x5a3f3e)return!0x1;
return!0x0;

},'type':function(_0x497819){
return null==_0x497819?_0x497819+'':'object'==typeof _0x497819||'function'==typeof _0x497819?_0x5f1443[_0x56677b['call'](_0x497819)]||'object':typeof _0x497819;

},'globalEval':function(_0x431933){
_0x422b9a(_0x431933);

},'camelCase':function(_0x4e9471){
return _0x4e9471['replace'](_0x531f57,'ms-')['replace'](_0x2284e8,_0x25b31c);

},'each':function(_0x13e5c3,_0x39e7d5){
var _0x2ebf83,_0x2907c9=0x0;
if(_0xfa49e7(_0x13e5c3))for(_0x2ebf83=_0x13e5c3['length'];
_0x2907c9<_0x2ebf83&&!0x1!==_0x39e7d5['call'](_0x13e5c3[_0x2907c9],_0x2907c9,_0x13e5c3[_0x2907c9]);
_0x2907c9++);
else for(_0x2907c9 in _0x13e5c3)if(!0x1===_0x39e7d5['call'](_0x13e5c3[_0x2907c9],_0x2907c9,_0x13e5c3[_0x2907c9]))break;
return _0x13e5c3;

},'trim':function(_0x17ee9d){
return null==_0x17ee9d?'':(_0x17ee9d+'')['replace'](_0x38eb62,'');

},'makeArray':function(_0xa3a86f,_0x14ff70){
var _0x5a489f=_0x14ff70||[];
return null!=_0xa3a86f&&(_0xfa49e7(Object(_0xa3a86f))?_0x25ab3f['merge'](_0x5a489f,'string'==typeof _0xa3a86f?[_0xa3a86f]:_0xa3a86f):_0x46490c['call'](_0x5a489f,_0xa3a86f)),_0x5a489f;

},'inArray':function(_0x284c6f,_0x548143,_0x795aa9){
return null==_0x548143?-0x1:_0x536bdb['call'](_0x548143,_0x284c6f,_0x795aa9);

},'merge':function(_0x570f14,_0x1441e0){
for(var _0x2a7cbe=+_0x1441e0['length'],_0xdab92b=0x0,_0x49ca03=_0x570f14['length'];
_0xdab92b<_0x2a7cbe;
_0xdab92b++)_0x570f14[_0x49ca03++]=_0x1441e0[_0xdab92b];
return _0x570f14['length']=_0x49ca03,_0x570f14;

},'grep':function(_0xb351a6,_0x85e4bd,_0x168215){
for(var _0x1442c4=[],_0x4abcab=0x0,_0x514967=_0xb351a6['length'],_0x30a415=!_0x168215;
_0x4abcab<_0x514967;
_0x4abcab++)_0x168215=!_0x85e4bd(_0xb351a6[_0x4abcab],_0x4abcab),_0x168215!==_0x30a415&&_0x1442c4['push'](_0xb351a6[_0x4abcab]);
return _0x1442c4;

},'map':function(_0x586baf,_0x5b860d,_0x424b9b){
var _0x595214,_0x2e12d8,_0x190e16=0x0,_0x466407=[];
if(_0xfa49e7(_0x586baf))for(_0x595214=_0x586baf['length'];
_0x190e16<_0x595214;
_0x190e16++)_0x2e12d8=_0x5b860d(_0x586baf[_0x190e16],_0x190e16,_0x424b9b),null!=_0x2e12d8&&_0x466407['push'](_0x2e12d8);
else for(_0x190e16 in _0x586baf)_0x2e12d8=_0x5b860d(_0x586baf[_0x190e16],_0x190e16,_0x424b9b),null!=_0x2e12d8&&_0x466407['push'](_0x2e12d8);
return _0x2ae274['apply']([],_0x466407);

},'guid':0x1,'proxy':function(_0x514e4f,_0x39d831){
var _0x45a745,_0x500f3f,_0x2574ee;
if('string'==typeof _0x39d831&&(_0x45a745=_0x514e4f[_0x39d831],_0x39d831=_0x514e4f,_0x514e4f=_0x45a745),_0x25ab3f['isFunction'](_0x514e4f))return _0x500f3f=_0x320bd1['call'](arguments,0x2),_0x2574ee=function(){
return _0x514e4f['apply'](_0x39d831||this,_0x500f3f['concat'](_0x320bd1['call'](arguments)));

},_0x2574ee['guid']=_0x514e4f['guid']=_0x514e4f['guid']||_0x25ab3f['guid']++,_0x2574ee;

},'now':Date['now'],'support':_0x313c06
});
'function'==typeof Symbol&&(_0x25ab3f['fn'][Symbol['iterator']]=_0x4a3e40[Symbol['iterator']]);
_0x25ab3f['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0xc39196,_0x246f16){
_0x5f1443['[object\x20'+_0x246f16+']']=_0x246f16['toLowerCase']();

});
var _0x2e4c64,_0x3d9756=_0x2e7e19,_0x5a0b0c=function(_0x213cca,_0x3c8564,_0x339988,_0x3d044c){
var _0x10b69f,_0x56b164,_0x38bdd0,_0x41dcd7,_0x525a89,_0x6e393b=_0x3c8564&&_0x3c8564['ownerDocument'],_0x4b3857=_0x3c8564?_0x3c8564['nodeType']:0x9;
if(_0x339988=_0x339988||[],'string'!=typeof _0x213cca||!_0x213cca||0x1!==_0x4b3857&&0x9!==_0x4b3857&&0xb!==_0x4b3857)return _0x339988;
if(!_0x3d044c&&((_0x3c8564?_0x3c8564['ownerDocument']||_0x3c8564:_0x24d3c4)!==_0x1655cb&&_0x2f03e9(_0x3c8564),_0x3c8564=_0x3c8564||_0x1655cb,_0x1a444e)){
if(0xb!==_0x4b3857&&(_0x41dcd7=_0x3358a5['exec'](_0x213cca)))if(_0x10b69f=_0x41dcd7[0x1])if(0x9===_0x4b3857){
if(!(_0x56b164=_0x3c8564['getElementById'](_0x10b69f)))return _0x339988;
if(_0x56b164['id']===_0x10b69f)return _0x339988['push'](_0x56b164),_0x339988;

}else{
if(_0x6e393b&&(_0x56b164=_0x6e393b['getElementById'](_0x10b69f))&&_0x4f5e3d(_0x3c8564,_0x56b164)&&_0x56b164['id']===_0x10b69f)return _0x339988['push'](_0x56b164),_0x339988;

}else{
if(_0x41dcd7[0x2])return _0x565588['apply'](_0x339988,_0x3c8564['getElementsByTagName'](_0x213cca)),_0x339988;
if((_0x10b69f=_0x41dcd7[0x3])&&_0x41cfa6['getElementsByClassName']&&_0x3c8564['getElementsByClassName'])return _0x565588['apply'](_0x339988,_0x3c8564['getElementsByClassName'](_0x10b69f)),_0x339988;

}if(_0x41cfa6['qsa']&&!_0x235161[_0x213cca+'\x20']&&(!_0x2151a8||!_0x2151a8['test'](_0x213cca))){
if(0x1!==_0x4b3857)_0x6e393b=_0x3c8564,_0x525a89=_0x213cca;
else if('object'!==_0x3c8564['nodeName']['toLowerCase']()){
(_0x38bdd0=_0x3c8564['getAttribute']('id'))?_0x38bdd0=_0x38bdd0['replace'](_0x430058,_0x384dd7):_0x3c8564['setAttribute']('id',_0x38bdd0=_0x5f23d5);
_0x56b164=_0x8102c6(_0x213cca);
for(_0x10b69f=_0x56b164['length'];
_0x10b69f--;
)_0x56b164[_0x10b69f]='#'+_0x38bdd0+'\x20'+_0xc5d2e8(_0x56b164[_0x10b69f]);
_0x525a89=_0x56b164['join'](',');
_0x6e393b=_0x53796c['test'](_0x213cca)&&_0x5b9d48(_0x3c8564['parentNode'])||_0x3c8564;

}if(_0x525a89)try{
return _0x565588['apply'](_0x339988,_0x6e393b['querySelectorAll'](_0x525a89)),_0x339988;

}catch(_0x3eedfa){

}finally{
_0x38bdd0===_0x5f23d5&&_0x3c8564['removeAttribute']('id');

}
}
}return _0x2bef6c(_0x213cca['replace'](_0x29f4b1,'$1'),_0x3c8564,_0x339988,_0x3d044c);

},_0x4e95b2=function(){
function _0x5b3a70(_0x21b6b2,_0x58f7a6){
return _0x2a2f51['push'](_0x21b6b2+'\x20')>_0x1f4f20['cacheLength']&&delete _0x5b3a70[_0x2a2f51['shift']()],_0x5b3a70[_0x21b6b2+'\x20']=_0x58f7a6;

}var _0x2a2f51=[];
return _0x5b3a70;

},_0x1160c4=function(_0x49a93a){
return _0x49a93a[_0x5f23d5]=!0x0,_0x49a93a;

},_0x4dcdc9=function(_0x437b93){
var _0xcf198b=_0x1655cb['createElement']('fieldset');
try{
return!!_0x437b93(_0xcf198b);

}catch(_0x2d4e5b){
return!0x1;

}finally{
_0xcf198b['parentNode']&&_0xcf198b['parentNode']['removeChild'](_0xcf198b);

}
},_0x479444=function(_0xc16ed9,_0xc3d29f){
for(var _0x32a8f5=_0xc16ed9['split']('|'),_0x8fef7a=_0x32a8f5['length'];
_0x8fef7a--;
)_0x1f4f20['attrHandle'][_0x32a8f5[_0x8fef7a]]=_0xc3d29f;

},_0x53d2ec=function(_0x4008ff,_0x35a231){
var _0x487c3c=_0x35a231&&_0x4008ff,_0x8eaa2f=_0x487c3c&&0x1===_0x4008ff['nodeType']&&0x1===_0x35a231['nodeType']&&_0x4008ff['sourceIndex']-_0x35a231['sourceIndex'];
if(_0x8eaa2f)return _0x8eaa2f;
if(_0x487c3c)for(;
_0x487c3c=_0x487c3c['nextSibling'];
)if(_0x487c3c===_0x35a231)return-0x1;
return _0x4008ff?0x1:-0x1;

},_0xf67cef=function(_0x3051a6){
return function(_0x119e0a){
return'input'===_0x119e0a['nodeName']['toLowerCase']()&&_0x119e0a['type']===_0x3051a6;

};

},_0x15fe04=function(_0x35d1ca){
return function(_0x4ab3da){
var _0x357399=_0x4ab3da['nodeName']['toLowerCase']();
return('input'===_0x357399||'button'===_0x357399)&&_0x4ab3da['type']===_0x35d1ca;

};

},_0x4d17fd=function(_0x36e396){
return function(_0x16f7bd){
return'form'in _0x16f7bd?_0x16f7bd['parentNode']&&!0x1===_0x16f7bd['disabled']?'label'in _0x16f7bd?'label'in _0x16f7bd['parentNode']?_0x16f7bd['parentNode']['disabled']===_0x36e396:_0x16f7bd['disabled']===_0x36e396:_0x16f7bd['isDisabled']===_0x36e396||_0x16f7bd['isDisabled']!==!_0x36e396&&_0x5eec9f(_0x16f7bd)===_0x36e396:_0x16f7bd['disabled']===_0x36e396:'label'in _0x16f7bd&&_0x16f7bd['disabled']===_0x36e396;

};

},_0xbb118f=function(_0x54e234){
return _0x1160c4(function(_0x1c7011){
return _0x1c7011=+_0x1c7011,_0x1160c4(function(_0xd92bf,_0x18ce20){
for(var _0x211300,_0x7db8f3=_0x54e234([],_0xd92bf['length'],_0x1c7011),_0x4f828a=_0x7db8f3['length'];
_0x4f828a--;
)_0xd92bf[_0x211300=_0x7db8f3[_0x4f828a]]&&(_0xd92bf[_0x211300]=!(_0x18ce20[_0x211300]=_0xd92bf[_0x211300]));

});

});

},_0x5b9d48=function(_0x48f42c){
return _0x48f42c&&'undefined'!=typeof _0x48f42c['getElementsByTagName']&&_0x48f42c;

},_0x5dc8d4=function(){

},_0xc5d2e8=function(_0x58b4da){
for(var _0x59841a=0x0,_0x3861b9=_0x58b4da['length'],_0x312b36='';
_0x59841a<_0x3861b9;
_0x59841a++)_0x312b36+=_0x58b4da[_0x59841a]['value'];
return _0x312b36;

},_0x492b0a=function(_0x4e96e5,_0x4327d4,_0xccfbab){
var _0x1bb29a=_0x4327d4['dir'],_0x2c2336=_0x4327d4['next'],_0x4f6dd9=_0x2c2336||_0x1bb29a,_0x382c3c=_0xccfbab&&'parentNode'===_0x4f6dd9,_0x47b728=_0x29c1c4++;
return _0x4327d4['first']?function(_0x53097e,_0x232678,_0x49d72f){
for(;
_0x53097e=_0x53097e[_0x1bb29a];
)if(0x1===_0x53097e['nodeType']||_0x382c3c)return _0x4e96e5(_0x53097e,_0x232678,_0x49d72f);
return!0x1;

}:function(_0x70bb60,_0x16ebe6,_0x4e1ae4){
var _0x22bf34,_0x511e7d,_0x117511,_0xb9975e=[_0x1380e6,_0x47b728];
if(_0x4e1ae4)for(;
_0x70bb60=_0x70bb60[_0x1bb29a];
){
if((0x1===_0x70bb60['nodeType']||_0x382c3c)&&_0x4e96e5(_0x70bb60,_0x16ebe6,_0x4e1ae4))return!0x0;

}else for(;
_0x70bb60=_0x70bb60[_0x1bb29a];
)if(0x1===_0x70bb60['nodeType']||_0x382c3c)if(_0x117511=_0x70bb60[_0x5f23d5]||(_0x70bb60[_0x5f23d5]={

}),_0x511e7d=_0x117511[_0x70bb60['uniqueID']]||(_0x117511[_0x70bb60['uniqueID']]={

}),_0x2c2336&&_0x2c2336===_0x70bb60['nodeName']['toLowerCase']())_0x70bb60=_0x70bb60[_0x1bb29a]||_0x70bb60;
else{
if((_0x22bf34=_0x511e7d[_0x4f6dd9])&&_0x22bf34[0x0]===_0x1380e6&&_0x22bf34[0x1]===_0x47b728)return _0xb9975e[0x2]=_0x22bf34[0x2];
if(_0x511e7d[_0x4f6dd9]=_0xb9975e,_0xb9975e[0x2]=_0x4e96e5(_0x70bb60,_0x16ebe6,_0x4e1ae4))return!0x0;

}return!0x1;

};

},_0x4d458d=function(_0x127bea){
return 0x1<_0x127bea['length']?function(_0xf4df6a,_0x15fedd,_0x3f702e){
for(var _0x9de8a6=_0x127bea['length'];
_0x9de8a6--;
)if(!_0x127bea[_0x9de8a6](_0xf4df6a,_0x15fedd,_0x3f702e))return!0x1;
return!0x0;

}:_0x127bea[0x0];

},_0x22107b=function(_0x172ae6,_0x2ad887,_0x1b88af,_0x26b46d,_0x535a77){
for(var _0x300b3a,_0x292c3f=[],_0x128a7d=0x0,_0x3288fd=_0x172ae6['length'],_0x321cc5=null!=_0x2ad887;
_0x128a7d<_0x3288fd;
_0x128a7d++)(_0x300b3a=_0x172ae6[_0x128a7d])&&(_0x1b88af&&!_0x1b88af(_0x300b3a,_0x26b46d,_0x535a77)||(_0x292c3f['push'](_0x300b3a),_0x321cc5&&_0x2ad887['push'](_0x128a7d)));
return _0x292c3f;

},_0x18fe05=function(_0x520cfa,_0x2af566,_0x12b61f,_0x360b26,_0x3bd47f,_0x24a37d){
return _0x360b26&&!_0x360b26[_0x5f23d5]&&(_0x360b26=_0x18fe05(_0x360b26)),_0x3bd47f&&!_0x3bd47f[_0x5f23d5]&&(_0x3bd47f=_0x18fe05(_0x3bd47f,_0x24a37d)),_0x1160c4(function(_0x448ea7,_0x39e125,_0x5a8209,_0x1b13b8){
var _0x522fae,_0x1b1018,_0x127017=[],_0x16c96e=[],_0x54e255=_0x39e125['length'],_0x1eb5e8;
if(!(_0x1eb5e8=_0x448ea7)){
_0x1eb5e8=_0x2af566||'*';
for(var _0x59e82d=_0x5a8209['nodeType']?[_0x5a8209]:_0x5a8209,_0x5ef575=[],_0x520bb4=0x0,_0x70a6c0=_0x59e82d['length'];
_0x520bb4<_0x70a6c0;
_0x520bb4++)_0x5a0b0c(_0x1eb5e8,_0x59e82d[_0x520bb4],_0x5ef575);
_0x1eb5e8=_0x5ef575;

}_0x1eb5e8=!_0x520cfa||!_0x448ea7&&_0x2af566?_0x1eb5e8:_0x22107b(_0x1eb5e8,_0x127017,_0x520cfa,_0x5a8209,_0x1b13b8);
_0x59e82d=_0x12b61f?_0x3bd47f||(_0x448ea7?_0x520cfa:_0x54e255||_0x360b26)?[]:_0x39e125:_0x1eb5e8;
if(_0x12b61f&&_0x12b61f(_0x1eb5e8,_0x59e82d,_0x5a8209,_0x1b13b8),_0x360b26){
_0x522fae=_0x22107b(_0x59e82d,_0x16c96e);
_0x360b26(_0x522fae,[],_0x5a8209,_0x1b13b8);
for(_0x5a8209=_0x522fae['length'];
_0x5a8209--;
)(_0x1b1018=_0x522fae[_0x5a8209])&&(_0x59e82d[_0x16c96e[_0x5a8209]]=!(_0x1eb5e8[_0x16c96e[_0x5a8209]]=_0x1b1018));

}if(_0x448ea7){
if(_0x3bd47f||_0x520cfa){
if(_0x3bd47f){
_0x522fae=[];
for(_0x5a8209=_0x59e82d['length'];
_0x5a8209--;
)(_0x1b1018=_0x59e82d[_0x5a8209])&&_0x522fae['push'](_0x1eb5e8[_0x5a8209]=_0x1b1018);
_0x3bd47f(null,_0x59e82d=[],_0x522fae,_0x1b13b8);

}for(_0x5a8209=_0x59e82d['length'];
_0x5a8209--;
)(_0x1b1018=_0x59e82d[_0x5a8209])&&-0x1<(_0x522fae=_0x3bd47f?_0x3f6772(_0x448ea7,_0x1b1018):_0x127017[_0x5a8209])&&(_0x448ea7[_0x522fae]=!(_0x39e125[_0x522fae]=_0x1b1018));

}
}else _0x59e82d=_0x22107b(_0x59e82d===_0x39e125?_0x59e82d['splice'](_0x54e255,_0x59e82d['length']):_0x59e82d),_0x3bd47f?_0x3bd47f(null,_0x39e125,_0x59e82d,_0x1b13b8):_0x565588['apply'](_0x39e125,_0x59e82d);

});

},_0x1a4247=function(_0x42d1f8){
var _0x54cffd,_0x438329,_0x5e9112,_0x2216cd=_0x42d1f8['length'],_0x55a045=_0x1f4f20['relative'][_0x42d1f8[0x0]['type']];
_0x438329=_0x55a045||_0x1f4f20['relative']['\x20'];
for(var _0x268f20=_0x55a045?0x1:0x0,_0x5ab88b=_0x492b0a(function(_0x3b1d43){
return _0x3b1d43===_0x54cffd;

},_0x438329,!0x0),_0x279943=_0x492b0a(function(_0x3a798e){
return-0x1<_0x3f6772(_0x54cffd,_0x3a798e);

},_0x438329,!0x0),_0x3adedb=[function(_0x1790fc,_0x3f4ab1,_0x416d48){
_0x1790fc=!_0x55a045&&(_0x416d48||_0x3f4ab1!==_0x56a371)||((_0x54cffd=_0x3f4ab1)['nodeType']?_0x5ab88b(_0x1790fc,_0x3f4ab1,_0x416d48):_0x279943(_0x1790fc,_0x3f4ab1,_0x416d48));
return _0x54cffd=null,_0x1790fc;

}];
_0x268f20<_0x2216cd;
_0x268f20++)if(_0x438329=_0x1f4f20['relative'][_0x42d1f8[_0x268f20]['type']])_0x3adedb=[_0x492b0a(_0x4d458d(_0x3adedb),_0x438329)];
else{
if(_0x438329=_0x1f4f20['filter'][_0x42d1f8[_0x268f20]['type']]['apply'](null,_0x42d1f8[_0x268f20]['matches']),_0x438329[_0x5f23d5]){
for(_0x5e9112=++_0x268f20;
_0x5e9112<_0x2216cd&&!_0x1f4f20['relative'][_0x42d1f8[_0x5e9112]['type']];
_0x5e9112++);
return _0x18fe05(0x1<_0x268f20&&_0x4d458d(_0x3adedb),0x1<_0x268f20&&_0xc5d2e8(_0x42d1f8['slice'](0x0,_0x268f20-0x1)['concat']({
'value':'\x20'===_0x42d1f8[_0x268f20-0x2]['type']?'*':''
}))['replace'](_0x29f4b1,'$1'),_0x438329,_0x268f20<_0x5e9112&&_0x1a4247(_0x42d1f8['slice'](_0x268f20,_0x5e9112)),_0x5e9112<_0x2216cd&&_0x1a4247(_0x42d1f8=_0x42d1f8['slice'](_0x5e9112)),_0x5e9112<_0x2216cd&&_0xc5d2e8(_0x42d1f8));

}_0x3adedb['push'](_0x438329);

}return _0x4d458d(_0x3adedb);

},_0x344c6e,_0x41cfa6,_0x1f4f20,_0x575557,_0x547c30,_0x8102c6,_0x5098f7,_0x2bef6c,_0x56a371,_0x57ca30,_0x4dd984,_0x2f03e9,_0x1655cb,_0x15342c,_0x1a444e,_0x2151a8,_0x43b28b,_0x4055a9,_0x4f5e3d,_0x5f23d5='sizzle'+0x1*new Date(),_0x24d3c4=_0x3d9756['document'],_0x1380e6=0x0,_0x29c1c4=0x0,_0x54ddb6=_0x4e95b2(),_0x2d5e01=_0x4e95b2(),_0x235161=_0x4e95b2(),_0x47d5a8=function(_0x2fb011,_0x107ab0){
return _0x2fb011===_0x107ab0&&(_0x4dd984=!0x0),0x0;

},_0x49cfb3={

}['hasOwnProperty'],_0x40766c=[],_0x3dda83=_0x40766c['pop'],_0x28d775=_0x40766c['push'],_0x565588=_0x40766c['push'],_0x9ba6eb=_0x40766c['slice'],_0x3f6772=function(_0x40d97d,_0x40b34c){
for(var _0x391d8d=0x0,_0xdaba00=_0x40d97d['length'];
_0x391d8d<_0xdaba00;
_0x391d8d++)if(_0x40d97d[_0x391d8d]===_0x40b34c)return _0x391d8d;
return-0x1;

},_0x508882=/[\x20\t\r\n\f]+/g,_0x29f4b1=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x3f0b8a=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x44ad9d=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x535eb7=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x5b1813=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0xae20bf=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x424d36={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x4906d7=/^(?:input|select|textarea|button)$/i,_0x4ace0=/^h\d$/i,_0xbafc7b=/^[^{
]+\{
\s*\[native \w/,_0x3358a5=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x53796c=/[+~]/,_0xf1dfdc=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x468a12=function(_0x42041d,_0x305f52,_0x52ecb0){
_0x42041d='0x'+_0x305f52-0x10000;
return _0x42041d!==_0x42041d||_0x52ecb0?_0x305f52:0x0>_0x42041d?String['fromCharCode'](_0x42041d+0x10000):String['fromCharCode'](_0x42041d>>0xa|0xd800,0x3ff&_0x42041d|0xdc00);

},_0x430058=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x384dd7=function(_0x3c6a85,_0xd58e0){
return _0xd58e0?' '===_0x3c6a85?'�':_0x3c6a85['slice'](0x0,-0x1)+'\x5c'+_0x3c6a85['charCodeAt'](_0x3c6a85['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x3c6a85;

},_0x42dd8e=function(){
_0x2f03e9();

},_0x5eec9f=_0x492b0a(function(_0xeb1c56){
return!0x0===_0xeb1c56['disabled']&&('form'in _0xeb1c56||'label'in _0xeb1c56);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x565588['apply'](_0x40766c=_0x9ba6eb['call'](_0x24d3c4['childNodes']),_0x24d3c4['childNodes']),_0x40766c[_0x24d3c4['childNodes']['length']]['nodeType'];

}catch(_0x1bf211){
_0x565588={
'apply':_0x40766c['length']?function(_0x5ebd34,_0x4c8473){
_0x28d775['apply'](_0x5ebd34,_0x9ba6eb['call'](_0x4c8473));

}:function(_0x2de499,_0x58fcc7){
for(var _0x1072af=_0x2de499['length'],_0x555535=0x0;
_0x2de499[_0x1072af++]=_0x58fcc7[_0x555535++];
);
_0x2de499['length']=_0x1072af-0x1;

}
};

}_0x41cfa6=_0x5a0b0c['support']={

};
_0x547c30=_0x5a0b0c['isXML']=function(_0x4b278e){
_0x4b278e=_0x4b278e&&(_0x4b278e['ownerDocument']||_0x4b278e)['documentElement'];
return!!_0x4b278e&&'HTML'!==_0x4b278e['nodeName'];

};
_0x2f03e9=_0x5a0b0c['setDocument']=function(_0x45dfb0){
var _0x280684,_0x2d5f56;
_0x45dfb0=_0x45dfb0?_0x45dfb0['ownerDocument']||_0x45dfb0:_0x24d3c4;
return _0x45dfb0!==_0x1655cb&&0x9===_0x45dfb0['nodeType']&&_0x45dfb0['documentElement']?(_0x1655cb=_0x45dfb0,_0x15342c=_0x1655cb['documentElement'],_0x1a444e=!_0x547c30(_0x1655cb),_0x24d3c4!==_0x1655cb&&(_0x2d5f56=_0x1655cb['defaultView'])&&_0x2d5f56['top']!==_0x2d5f56&&(_0x2d5f56['addEventListener']?_0x2d5f56['addEventListener']('unload',_0x42dd8e,!0x1):_0x2d5f56['attachEvent']&&_0x2d5f56['attachEvent']('onunload',_0x42dd8e)),_0x41cfa6['attributes']=_0x4dcdc9(function(_0x9bcfb5){
return _0x9bcfb5['className']='i',!_0x9bcfb5['getAttribute']('className');

}),_0x41cfa6['getElementsByTagName']=_0x4dcdc9(function(_0x2903e0){
return _0x2903e0['appendChild'](_0x1655cb['createComment']('')),!_0x2903e0['getElementsByTagName']('*')['length'];

}),_0x41cfa6['getElementsByClassName']=_0xbafc7b['test'](_0x1655cb['getElementsByClassName']),_0x41cfa6['getById']=_0x4dcdc9(function(_0x227aa2){
return _0x15342c['appendChild'](_0x227aa2)['id']=_0x5f23d5,!_0x1655cb['getElementsByName']||!_0x1655cb['getElementsByName'](_0x5f23d5)['length'];

}),_0x41cfa6['getById']?(_0x1f4f20['filter']['ID']=function(_0x473edd){
var _0xdb54e1=_0x473edd['replace'](_0xf1dfdc,_0x468a12);
return function(_0x4a3bba){
return _0x4a3bba['getAttribute']('id')===_0xdb54e1;

};

},_0x1f4f20['find']['ID']=function(_0x4b38a7,_0x3cd192){
if('undefined'!=typeof _0x3cd192['getElementById']&&_0x1a444e){
var _0x5f214e=_0x3cd192['getElementById'](_0x4b38a7);
return _0x5f214e?[_0x5f214e]:[];

}
}):(_0x1f4f20['filter']['ID']=function(_0x8621a2){
var _0x1856f3=_0x8621a2['replace'](_0xf1dfdc,_0x468a12);
return function(_0x462194){
return(_0x462194='undefined'!=typeof _0x462194['getAttributeNode']&&_0x462194['getAttributeNode']('id'))&&_0x462194['value']===_0x1856f3;

};

},_0x1f4f20['find']['ID']=function(_0x1da0a0,_0x1cfd8f){
if('undefined'!=typeof _0x1cfd8f['getElementById']&&_0x1a444e){
var _0x4bbc8f,_0x5b64c2,_0x2d90f4,_0x23ec22=_0x1cfd8f['getElementById'](_0x1da0a0);
if(_0x23ec22){
if(_0x4bbc8f=_0x23ec22['getAttributeNode']('id'),_0x4bbc8f&&_0x4bbc8f['value']===_0x1da0a0)return[_0x23ec22];
_0x2d90f4=_0x1cfd8f['getElementsByName'](_0x1da0a0);
for(_0x5b64c2=0x0;
_0x23ec22=_0x2d90f4[_0x5b64c2++];
)if(_0x4bbc8f=_0x23ec22['getAttributeNode']('id'),_0x4bbc8f&&_0x4bbc8f['value']===_0x1da0a0)return[_0x23ec22];

}return[];

}
}),_0x1f4f20['find']['TAG']=_0x41cfa6['getElementsByTagName']?function(_0x33abce,_0x2ea36d){
return'undefined'!=typeof _0x2ea36d['getElementsByTagName']?_0x2ea36d['getElementsByTagName'](_0x33abce):_0x41cfa6['qsa']?_0x2ea36d['querySelectorAll'](_0x33abce):void 0x0;

}:function(_0x50272f,_0x1c3bda){
var _0x4ce585,_0x1a32cc=[],_0x364834=0x0,_0x4b2e2d=_0x1c3bda['getElementsByTagName'](_0x50272f);
if('*'===_0x50272f){
for(;
_0x4ce585=_0x4b2e2d[_0x364834++];
)0x1===_0x4ce585['nodeType']&&_0x1a32cc['push'](_0x4ce585);
return _0x1a32cc;

}return _0x4b2e2d;

},_0x1f4f20['find']['CLASS']=_0x41cfa6['getElementsByClassName']&&function(_0x3a7bfa,_0xeb6af4){
if('undefined'!=typeof _0xeb6af4['getElementsByClassName']&&_0x1a444e)return _0xeb6af4['getElementsByClassName'](_0x3a7bfa);

},_0x43b28b=[],_0x2151a8=[],(_0x41cfa6['qsa']=_0xbafc7b['test'](_0x1655cb['querySelectorAll']))&&(_0x4dcdc9(function(_0xd7398){
_0x15342c['appendChild'](_0xd7398)['innerHTML']='<a\x20id=\x27'+_0x5f23d5+'\x27></a><select\x20id=\x27'+_0x5f23d5+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0xd7398['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2151a8['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0xd7398['querySelectorAll']('[selected]')['length']||_0x2151a8['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0xd7398['querySelectorAll']('[id~='+_0x5f23d5+'-]')['length']||_0x2151a8['push']('~=');
_0xd7398['querySelectorAll'](':checked')['length']||_0x2151a8['push'](':checked');
_0xd7398['querySelectorAll']('a#'+_0x5f23d5+'+*')['length']||_0x2151a8['push']('.#.+[+~]');

}),_0x4dcdc9(function(_0x13979e){
_0x13979e['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x2731d3=_0x1655cb['createElement']('input');
_0x2731d3['setAttribute']('type','hidden');
_0x13979e['appendChild'](_0x2731d3)['setAttribute']('name','D');
_0x13979e['querySelectorAll']('[name=d]')['length']&&_0x2151a8['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x13979e['querySelectorAll'](':enabled')['length']&&_0x2151a8['push'](':enabled',':disabled');
_0x15342c['appendChild'](_0x13979e)['disabled']=!0x0;
0x2!==_0x13979e['querySelectorAll'](':disabled')['length']&&_0x2151a8['push'](':enabled',':disabled');
_0x13979e['querySelectorAll']('*,:x');
_0x2151a8['push'](',.*:');

})),(_0x41cfa6['matchesSelector']=_0xbafc7b['test'](_0x4055a9=_0x15342c['matches']||_0x15342c['webkitMatchesSelector']||_0x15342c['mozMatchesSelector']||_0x15342c['oMatchesSelector']||_0x15342c['msMatchesSelector']))&&_0x4dcdc9(function(_0x2563df){
_0x41cfa6['disconnectedMatch']=_0x4055a9['call'](_0x2563df,'*');
_0x4055a9['call'](_0x2563df,'[s!=\x27\x27]:x');
_0x43b28b['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2151a8=_0x2151a8['length']&&RegExp(_0x2151a8['join']('|')),_0x43b28b=_0x43b28b['length']&&RegExp(_0x43b28b['join']('|')),_0x280684=_0xbafc7b['test'](_0x15342c['compareDocumentPosition']),_0x4f5e3d=_0x280684||_0xbafc7b['test'](_0x15342c['contains'])?function(_0x5a11cd,_0x47b822){
var _0x267e42=0x9===_0x5a11cd['nodeType']?_0x5a11cd['documentElement']:_0x5a11cd,_0x2d0bef=_0x47b822&&_0x47b822['parentNode'];
return _0x5a11cd===_0x2d0bef||!(!_0x2d0bef||0x1!==_0x2d0bef['nodeType']||!(_0x267e42['contains']?_0x267e42['contains'](_0x2d0bef):_0x5a11cd['compareDocumentPosition']&&0x10&_0x5a11cd['compareDocumentPosition'](_0x2d0bef)));

}:function(_0x346688,_0x9d7e88){
if(_0x9d7e88)for(;
_0x9d7e88=_0x9d7e88['parentNode'];
)if(_0x9d7e88===_0x346688)return!0x0;
return!0x1;

},_0x47d5a8=_0x280684?function(_0x2d527a,_0x3fdadd){
if(_0x2d527a===_0x3fdadd)return _0x4dd984=!0x0,0x0;
var _0x185d43=!_0x2d527a['compareDocumentPosition']-!_0x3fdadd['compareDocumentPosition'];
return _0x185d43?_0x185d43:(_0x185d43=(_0x2d527a['ownerDocument']||_0x2d527a)===(_0x3fdadd['ownerDocument']||_0x3fdadd)?_0x2d527a['compareDocumentPosition'](_0x3fdadd):0x1,0x1&_0x185d43||!_0x41cfa6['sortDetached']&&_0x3fdadd['compareDocumentPosition'](_0x2d527a)===_0x185d43?_0x2d527a===_0x1655cb||_0x2d527a['ownerDocument']===_0x24d3c4&&_0x4f5e3d(_0x24d3c4,_0x2d527a)?-0x1:_0x3fdadd===_0x1655cb||_0x3fdadd['ownerDocument']===_0x24d3c4&&_0x4f5e3d(_0x24d3c4,_0x3fdadd)?0x1:_0x57ca30?_0x3f6772(_0x57ca30,_0x2d527a)-_0x3f6772(_0x57ca30,_0x3fdadd):0x0:0x4&_0x185d43?-0x1:0x1);

}:function(_0x1b3596,_0x18ec5a){
if(_0x1b3596===_0x18ec5a)return _0x4dd984=!0x0,0x0;
var _0x5da4db,_0x446fa4=0x0;
_0x5da4db=_0x1b3596['parentNode'];
var _0x120685=_0x18ec5a['parentNode'],_0x2f7e13=[_0x1b3596],_0x201468=[_0x18ec5a];
if(!_0x5da4db||!_0x120685)return _0x1b3596===_0x1655cb?-0x1:_0x18ec5a===_0x1655cb?0x1:_0x5da4db?-0x1:_0x120685?0x1:_0x57ca30?_0x3f6772(_0x57ca30,_0x1b3596)-_0x3f6772(_0x57ca30,_0x18ec5a):0x0;
if(_0x5da4db===_0x120685)return _0x53d2ec(_0x1b3596,_0x18ec5a);
for(_0x5da4db=_0x1b3596;
_0x5da4db=_0x5da4db['parentNode'];
)_0x2f7e13['unshift'](_0x5da4db);
for(_0x5da4db=_0x18ec5a;
_0x5da4db=_0x5da4db['parentNode'];
)_0x201468['unshift'](_0x5da4db);
for(;
_0x2f7e13[_0x446fa4]===_0x201468[_0x446fa4];
)_0x446fa4++;
return _0x446fa4?_0x53d2ec(_0x2f7e13[_0x446fa4],_0x201468[_0x446fa4]):_0x2f7e13[_0x446fa4]===_0x24d3c4?-0x1:_0x201468[_0x446fa4]===_0x24d3c4?0x1:0x0;

},_0x1655cb):_0x1655cb;

};
_0x5a0b0c['matches']=function(_0x1f4596,_0x3987c8){
return _0x5a0b0c(_0x1f4596,null,null,_0x3987c8);

};
_0x5a0b0c['matchesSelector']=function(_0x3f515d,_0x4ab617){
if((_0x3f515d['ownerDocument']||_0x3f515d)!==_0x1655cb&&_0x2f03e9(_0x3f515d),_0x4ab617=_0x4ab617['replace'](_0x535eb7,'=\x27$1\x27]'),_0x41cfa6['matchesSelector']&&_0x1a444e&&!_0x235161[_0x4ab617+'\x20']&&(!_0x43b28b||!_0x43b28b['test'](_0x4ab617))&&(!_0x2151a8||!_0x2151a8['test'](_0x4ab617)))try{
var _0x560e6=_0x4055a9['call'](_0x3f515d,_0x4ab617);
if(_0x560e6||_0x41cfa6['disconnectedMatch']||_0x3f515d['document']&&0xb!==_0x3f515d['document']['nodeType'])return _0x560e6;

}catch(_0x2b389){

}return 0x0<_0x5a0b0c(_0x4ab617,_0x1655cb,null,[_0x3f515d])['length'];

};
_0x5a0b0c['contains']=function(_0x26f9cf,_0x3a418e){
return(_0x26f9cf['ownerDocument']||_0x26f9cf)!==_0x1655cb&&_0x2f03e9(_0x26f9cf),_0x4f5e3d(_0x26f9cf,_0x3a418e);

};
_0x5a0b0c['attr']=function(_0x4f35c8,_0x5a3afc){
(_0x4f35c8['ownerDocument']||_0x4f35c8)!==_0x1655cb&&_0x2f03e9(_0x4f35c8);
var _0x1bbb81=_0x1f4f20['attrHandle'][_0x5a3afc['toLowerCase']()],_0x1bbb81=_0x1bbb81&&_0x49cfb3['call'](_0x1f4f20['attrHandle'],_0x5a3afc['toLowerCase']())?_0x1bbb81(_0x4f35c8,_0x5a3afc,!_0x1a444e):void 0x0;
return void 0x0!==_0x1bbb81?_0x1bbb81:_0x41cfa6['attributes']||!_0x1a444e?_0x4f35c8['getAttribute'](_0x5a3afc):(_0x1bbb81=_0x4f35c8['getAttributeNode'](_0x5a3afc))&&_0x1bbb81['specified']?_0x1bbb81['value']:null;

};
_0x5a0b0c['escape']=function(_0x499a15){
return(_0x499a15+'')['replace'](_0x430058,_0x384dd7);

};
_0x5a0b0c['error']=function(_0x3ef3c4){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x3ef3c4);

};
_0x5a0b0c['uniqueSort']=function(_0x3ae569){
var _0x589d77,_0x590aa2=[],_0x5cb74c=0x0,_0x4ac4c=0x0;
if(_0x4dd984=!_0x41cfa6['detectDuplicates'],_0x57ca30=!_0x41cfa6['sortStable']&&_0x3ae569['slice'](0x0),_0x3ae569['sort'](_0x47d5a8),_0x4dd984){
for(;
_0x589d77=_0x3ae569[_0x4ac4c++];
)_0x589d77===_0x3ae569[_0x4ac4c]&&(_0x5cb74c=_0x590aa2['push'](_0x4ac4c));
for(;
_0x5cb74c--;
)_0x3ae569['splice'](_0x590aa2[_0x5cb74c],0x1);

}return _0x57ca30=null,_0x3ae569;

};
_0x575557=_0x5a0b0c['getText']=function(_0xec4b45){
var _0x3dfb70,_0x2f9891='',_0x328357=0x0;
if(_0x3dfb70=_0xec4b45['nodeType'])if(0x1===_0x3dfb70||0x9===_0x3dfb70||0xb===_0x3dfb70){
if('string'==typeof _0xec4b45['textContent'])return _0xec4b45['textContent'];
for(_0xec4b45=_0xec4b45['firstChild'];
_0xec4b45;
_0xec4b45=_0xec4b45['nextSibling'])_0x2f9891+=_0x575557(_0xec4b45);

}else{
if(0x3===_0x3dfb70||0x4===_0x3dfb70)return _0xec4b45['nodeValue'];

}else for(;
_0x3dfb70=_0xec4b45[_0x328357++];
)_0x2f9891+=_0x575557(_0x3dfb70);
return _0x2f9891;

};
_0x1f4f20=_0x5a0b0c['selectors']={
'cacheLength':0x32,'createPseudo':_0x1160c4,'match':_0x424d36,'attrHandle':{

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
'ATTR':function(_0x19b078){
return _0x19b078[0x1]=_0x19b078[0x1]['replace'](_0xf1dfdc,_0x468a12),_0x19b078[0x3]=(_0x19b078[0x3]||_0x19b078[0x4]||_0x19b078[0x5]||'')['replace'](_0xf1dfdc,_0x468a12),'~='===_0x19b078[0x2]&&(_0x19b078[0x3]='\x20'+_0x19b078[0x3]+'\x20'),_0x19b078['slice'](0x0,0x4);

},'CHILD':function(_0x217592){
return _0x217592[0x1]=_0x217592[0x1]['toLowerCase'](),'nth'===_0x217592[0x1]['slice'](0x0,0x3)?(_0x217592[0x3]||_0x5a0b0c['error'](_0x217592[0x0]),_0x217592[0x4]=+(_0x217592[0x4]?_0x217592[0x5]+(_0x217592[0x6]||0x1):0x2*('even'===_0x217592[0x3]||'odd'===_0x217592[0x3])),_0x217592[0x5]=+(_0x217592[0x7]+_0x217592[0x8]||'odd'===_0x217592[0x3])):_0x217592[0x3]&&_0x5a0b0c['error'](_0x217592[0x0]),_0x217592;

},'PSEUDO':function(_0x39b16a){
var _0x1323b8,_0x3c8295=!_0x39b16a[0x6]&&_0x39b16a[0x2];
return _0x424d36['CHILD']['test'](_0x39b16a[0x0])?null:(_0x39b16a[0x3]?_0x39b16a[0x2]=_0x39b16a[0x4]||_0x39b16a[0x5]||'':_0x3c8295&&_0x5b1813['test'](_0x3c8295)&&(_0x1323b8=_0x8102c6(_0x3c8295,!0x0))&&(_0x1323b8=_0x3c8295['indexOf'](')',_0x3c8295['length']-_0x1323b8)-_0x3c8295['length'])&&(_0x39b16a[0x0]=_0x39b16a[0x0]['slice'](0x0,_0x1323b8),_0x39b16a[0x2]=_0x3c8295['slice'](0x0,_0x1323b8)),_0x39b16a['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xb61fa3){
var _0x566021=_0xb61fa3['replace'](_0xf1dfdc,_0x468a12)['toLowerCase']();
return'*'===_0xb61fa3?function(){
return!0x0;

}:function(_0x6722b4){
return _0x6722b4['nodeName']&&_0x6722b4['nodeName']['toLowerCase']()===_0x566021;

};

},'CLASS':function(_0x4b6cfa){
var _0x332e1f=_0x54ddb6[_0x4b6cfa+'\x20'];
return _0x332e1f||(_0x332e1f=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x4b6cfa+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x54ddb6(_0x4b6cfa,function(_0x42ec42){
return _0x332e1f['test']('string'==typeof _0x42ec42['className']&&_0x42ec42['className']||'undefined'!=typeof _0x42ec42['getAttribute']&&_0x42ec42['getAttribute']('class')||'');

});

},'ATTR':function(_0x2e23ec,_0x48a966,_0x3b474a){
return function(_0xc521ca){
_0xc521ca=_0x5a0b0c['attr'](_0xc521ca,_0x2e23ec);
return null==_0xc521ca?'!='===_0x48a966:!_0x48a966||(_0xc521ca+='','='===_0x48a966?_0xc521ca===_0x3b474a:'!='===_0x48a966?_0xc521ca!==_0x3b474a:'^='===_0x48a966?_0x3b474a&&0x0===_0xc521ca['indexOf'](_0x3b474a):'*='===_0x48a966?_0x3b474a&&-0x1<_0xc521ca['indexOf'](_0x3b474a):'$='===_0x48a966?_0x3b474a&&_0xc521ca['slice'](-_0x3b474a['length'])===_0x3b474a:'~='===_0x48a966?-0x1<('\x20'+_0xc521ca['replace'](_0x508882,'\x20')+'\x20')['indexOf'](_0x3b474a):'|='===_0x48a966&&(_0xc521ca===_0x3b474a||_0xc521ca['slice'](0x0,_0x3b474a['length']+0x1)===_0x3b474a+'-'));

};

},'CHILD':function(_0x408cff,_0x299e91,_0x12665c,_0x37f413,_0x5afa11){
var _0x5328eb='nth'!==_0x408cff['slice'](0x0,0x3),_0x502eb6='last'!==_0x408cff['slice'](-0x4),_0x34e3bf='of-type'===_0x299e91;
return 0x1===_0x37f413&&0x0===_0x5afa11?function(_0x13690c){
return!!_0x13690c['parentNode'];

}:function(_0x1b0910,_0x3a9a4c,_0x3590d2){
var _0x18a870,_0x4ddfcd,_0x2ebdf0,_0x1e6601,_0x12f16c,_0x46ac2b;
_0x3a9a4c=_0x5328eb!==_0x502eb6?'nextSibling':'previousSibling';
var _0x2e06c3=_0x1b0910['parentNode'],_0x1b8bf2=_0x34e3bf&&_0x1b0910['nodeName']['toLowerCase']();
_0x3590d2=!_0x3590d2&&!_0x34e3bf;
var _0x2a2aeb=!0x1;
if(_0x2e06c3){
if(_0x5328eb){
for(;
_0x3a9a4c;
){
for(_0x1e6601=_0x1b0910;
_0x1e6601=_0x1e6601[_0x3a9a4c];
)if(_0x34e3bf?_0x1e6601['nodeName']['toLowerCase']()===_0x1b8bf2:0x1===_0x1e6601['nodeType'])return!0x1;
_0x46ac2b=_0x3a9a4c='only'===_0x408cff&&!_0x46ac2b&&'nextSibling';

}return!0x0;

}if(_0x46ac2b=[_0x502eb6?_0x2e06c3['firstChild']:_0x2e06c3['lastChild']],_0x502eb6&&_0x3590d2){
_0x1e6601=_0x2e06c3;
_0x2ebdf0=_0x1e6601[_0x5f23d5]||(_0x1e6601[_0x5f23d5]={

});
_0x4ddfcd=_0x2ebdf0[_0x1e6601['uniqueID']]||(_0x2ebdf0[_0x1e6601['uniqueID']]={

});
_0x18a870=_0x4ddfcd[_0x408cff]||[];
_0x2a2aeb=(_0x12f16c=_0x18a870[0x0]===_0x1380e6&&_0x18a870[0x1])&&_0x18a870[0x2];
for(_0x1e6601=_0x12f16c&&_0x2e06c3['childNodes'][_0x12f16c];
_0x1e6601=++_0x12f16c&&_0x1e6601&&_0x1e6601[_0x3a9a4c]||(_0x2a2aeb=_0x12f16c=0x0)||_0x46ac2b['pop']();
)if(0x1===_0x1e6601['nodeType']&&++_0x2a2aeb&&_0x1e6601===_0x1b0910){
_0x4ddfcd[_0x408cff]=[_0x1380e6,_0x12f16c,_0x2a2aeb];
break;

}
}else if(_0x3590d2&&(_0x1e6601=_0x1b0910,_0x2ebdf0=_0x1e6601[_0x5f23d5]||(_0x1e6601[_0x5f23d5]={

}),_0x4ddfcd=_0x2ebdf0[_0x1e6601['uniqueID']]||(_0x2ebdf0[_0x1e6601['uniqueID']]={

}),_0x18a870=_0x4ddfcd[_0x408cff]||[],_0x12f16c=_0x18a870[0x0]===_0x1380e6&&_0x18a870[0x1],_0x2a2aeb=_0x12f16c),!0x1===_0x2a2aeb)for(;
(_0x1e6601=++_0x12f16c&&_0x1e6601&&_0x1e6601[_0x3a9a4c]||(_0x2a2aeb=_0x12f16c=0x0)||_0x46ac2b['pop']())&&(!(_0x34e3bf?_0x1e6601['nodeName']['toLowerCase']()===_0x1b8bf2:0x1===_0x1e6601['nodeType'])||!++_0x2a2aeb||!(_0x3590d2&&(_0x2ebdf0=_0x1e6601[_0x5f23d5]||(_0x1e6601[_0x5f23d5]={

}),_0x4ddfcd=_0x2ebdf0[_0x1e6601['uniqueID']]||(_0x2ebdf0[_0x1e6601['uniqueID']]={

}),_0x4ddfcd[_0x408cff]=[_0x1380e6,_0x2a2aeb]),_0x1e6601===_0x1b0910));
);
return _0x2a2aeb-=_0x5afa11,_0x2a2aeb===_0x37f413||0x0===_0x2a2aeb%_0x37f413&&0x0<=_0x2a2aeb/_0x37f413;

}
};

},'PSEUDO':function(_0x426fb1,_0x264150){
var _0x29a44c,_0x599c27=_0x1f4f20['pseudos'][_0x426fb1]||_0x1f4f20['setFilters'][_0x426fb1['toLowerCase']()]||_0x5a0b0c['error']('unsupported\x20pseudo:\x20'+_0x426fb1);
return _0x599c27[_0x5f23d5]?_0x599c27(_0x264150):0x1<_0x599c27['length']?(_0x29a44c=[_0x426fb1,_0x426fb1,'',_0x264150],_0x1f4f20['setFilters']['hasOwnProperty'](_0x426fb1['toLowerCase']())?_0x1160c4(function(_0x415f24,_0x486a48){
for(var _0xa09e4,_0x41528e=_0x599c27(_0x415f24,_0x264150),_0x3e80da=_0x41528e['length'];
_0x3e80da--;
)_0xa09e4=_0x3f6772(_0x415f24,_0x41528e[_0x3e80da]),_0x415f24[_0xa09e4]=!(_0x486a48[_0xa09e4]=_0x41528e[_0x3e80da]);

}):function(_0x17b472){
return _0x599c27(_0x17b472,0x0,_0x29a44c);

}):_0x599c27;

}
},'pseudos':{
'not':_0x1160c4(function(_0x5af349){
var _0x47b34c=[],_0x5b0f43=[],_0x5e8831=_0x5098f7(_0x5af349['replace'](_0x29f4b1,'$1'));
return _0x5e8831[_0x5f23d5]?_0x1160c4(function(_0x23e548,_0x3d69ee,_0x1ee9eb,_0x23e145){
var _0x3c8f6d;
_0x1ee9eb=_0x5e8831(_0x23e548,null,_0x23e145,[]);
for(_0x23e145=_0x23e548['length'];
_0x23e145--;
)(_0x3c8f6d=_0x1ee9eb[_0x23e145])&&(_0x23e548[_0x23e145]=!(_0x3d69ee[_0x23e145]=_0x3c8f6d));

}):function(_0x5ddf97,_0xc694ed,_0x485480){
return _0x47b34c[0x0]=_0x5ddf97,_0x5e8831(_0x47b34c,null,_0x485480,_0x5b0f43),_0x47b34c[0x0]=null,!_0x5b0f43['pop']();

};

}),'has':_0x1160c4(function(_0x26cad0){
return function(_0x368252){
return 0x0<_0x5a0b0c(_0x26cad0,_0x368252)['length'];

};

}),'contains':_0x1160c4(function(_0x225d62){
return _0x225d62=_0x225d62['replace'](_0xf1dfdc,_0x468a12),function(_0x54c8c1){
return-0x1<(_0x54c8c1['textContent']||_0x54c8c1['innerText']||_0x575557(_0x54c8c1))['indexOf'](_0x225d62);

};

}),'lang':_0x1160c4(function(_0x150ce0){
return _0xae20bf['test'](_0x150ce0||'')||_0x5a0b0c['error']('unsupported\x20lang:\x20'+_0x150ce0),_0x150ce0=_0x150ce0['replace'](_0xf1dfdc,_0x468a12)['toLowerCase'](),function(_0x554050){
var _0x22dd6e;
do if(_0x22dd6e=_0x1a444e?_0x554050['lang']:_0x554050['getAttribute']('xml:lang')||_0x554050['getAttribute']('lang'))return _0x22dd6e=_0x22dd6e['toLowerCase'](),_0x22dd6e===_0x150ce0||0x0===_0x22dd6e['indexOf'](_0x150ce0+'-');
while((_0x554050=_0x554050['parentNode'])&&0x1===_0x554050['nodeType']);
return!0x1;

};

}),'target':function(_0x2b33eb){
var _0x382d4e=_0x3d9756['location']&&_0x3d9756['location']['hash'];
return _0x382d4e&&_0x382d4e['slice'](0x1)===_0x2b33eb['id'];

},'root':function(_0x4e72a5){
return _0x4e72a5===_0x15342c;

},'focus':function(_0x3d196f){
return _0x3d196f===_0x1655cb['activeElement']&&(!_0x1655cb['hasFocus']||_0x1655cb['hasFocus']())&&!(!_0x3d196f['type']&&!_0x3d196f['href']&&!~_0x3d196f['tabIndex']);

},'enabled':_0x4d17fd(!0x1),'disabled':_0x4d17fd(!0x0),'checked':function(_0x1cf082){
var _0x1b9a57=_0x1cf082['nodeName']['toLowerCase']();
return'input'===_0x1b9a57&&!!_0x1cf082['checked']||'option'===_0x1b9a57&&!!_0x1cf082['selected'];

},'selected':function(_0x55b68f){
return _0x55b68f['parentNode']&&_0x55b68f['parentNode']['selectedIndex'],!0x0===_0x55b68f['selected'];

},'empty':function(_0x54a118){
for(_0x54a118=_0x54a118['firstChild'];
_0x54a118;
_0x54a118=_0x54a118['nextSibling'])if(0x6>_0x54a118['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x5213fc){
return!_0x1f4f20['pseudos']['empty'](_0x5213fc);

},'header':function(_0x383997){
return _0x4ace0['test'](_0x383997['nodeName']);

},'input':function(_0x5519c1){
return _0x4906d7['test'](_0x5519c1['nodeName']);

},'button':function(_0x4a7e93){
var _0x5a1c30=_0x4a7e93['nodeName']['toLowerCase']();
return'input'===_0x5a1c30&&'button'===_0x4a7e93['type']||'button'===_0x5a1c30;

},'text':function(_0x35edb3){
var _0x3f940c;
return'input'===_0x35edb3['nodeName']['toLowerCase']()&&'text'===_0x35edb3['type']&&(null==(_0x3f940c=_0x35edb3['getAttribute']('type'))||'text'===_0x3f940c['toLowerCase']());

},'first':_0xbb118f(function(){
return[0x0];

}),'last':_0xbb118f(function(_0x326e02,_0x306d3b){
return[_0x306d3b-0x1];

}),'eq':_0xbb118f(function(_0x1b6322,_0xab317,_0xf86a1e){
return[0x0>_0xf86a1e?_0xf86a1e+_0xab317:_0xf86a1e];

}),'even':_0xbb118f(function(_0x3e3f42,_0x1ada0c){
for(var _0x242275=0x0;
_0x242275<_0x1ada0c;
_0x242275+=0x2)_0x3e3f42['push'](_0x242275);
return _0x3e3f42;

}),'odd':_0xbb118f(function(_0x297e77,_0x2c2ad7){
for(var _0x5b7b5b=0x1;
_0x5b7b5b<_0x2c2ad7;
_0x5b7b5b+=0x2)_0x297e77['push'](_0x5b7b5b);
return _0x297e77;

}),'lt':_0xbb118f(function(_0x1782e9,_0x291ffd,_0x2375d5){
for(_0x291ffd=0x0>_0x2375d5?_0x2375d5+_0x291ffd:_0x2375d5;
0x0<=--_0x291ffd;
)_0x1782e9['push'](_0x291ffd);
return _0x1782e9;

}),'gt':_0xbb118f(function(_0x2c0e61,_0x44f27a,_0x37d990){
for(_0x37d990=0x0>_0x37d990?_0x37d990+_0x44f27a:_0x37d990;
++_0x37d990<_0x44f27a;
)_0x2c0e61['push'](_0x37d990);
return _0x2c0e61;

})
}
};
_0x1f4f20['pseudos']['nth']=_0x1f4f20['pseudos']['eq'];
for(_0x344c6e in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x1f4f20['pseudos'][_0x344c6e]=_0xf67cef(_0x344c6e);
for(_0x344c6e in{
'submit':!0x0,'reset':!0x0
})_0x1f4f20['pseudos'][_0x344c6e]=_0x15fe04(_0x344c6e);
_0x5dc8d4['prototype']=_0x1f4f20['filters']=_0x1f4f20['pseudos'];
_0x1f4f20['setFilters']=new _0x5dc8d4();
_0x8102c6=_0x5a0b0c['tokenize']=function(_0x1d9e40,_0x50635a){
var _0x21328d,_0x2bf707,_0x14e3cd,_0x4e4485,_0x151c50,_0x29a44d,_0x4c6571;
if(_0x151c50=_0x2d5e01[_0x1d9e40+'\x20'])return _0x50635a?0x0:_0x151c50['slice'](0x0);
_0x151c50=_0x1d9e40;
_0x29a44d=[];
for(_0x4c6571=_0x1f4f20['preFilter'];
_0x151c50;
){
_0x21328d&&!(_0x2bf707=_0x3f0b8a['exec'](_0x151c50))||(_0x2bf707&&(_0x151c50=_0x151c50['slice'](_0x2bf707[0x0]['length'])||_0x151c50),_0x29a44d['push'](_0x14e3cd=[]));
_0x21328d=!0x1;
(_0x2bf707=_0x44ad9d['exec'](_0x151c50))&&(_0x21328d=_0x2bf707['shift'](),_0x14e3cd['push']({
'value':_0x21328d,'type':_0x2bf707[0x0]['replace'](_0x29f4b1,'\x20')
}),_0x151c50=_0x151c50['slice'](_0x21328d['length']));
for(_0x4e4485 in _0x1f4f20['filter'])!(_0x2bf707=_0x424d36[_0x4e4485]['exec'](_0x151c50))||_0x4c6571[_0x4e4485]&&!(_0x2bf707=_0x4c6571[_0x4e4485](_0x2bf707))||(_0x21328d=_0x2bf707['shift'](),_0x14e3cd['push']({
'value':_0x21328d,'type':_0x4e4485,'matches':_0x2bf707
}),_0x151c50=_0x151c50['slice'](_0x21328d['length']));
if(!_0x21328d)break;

}return _0x50635a?_0x151c50['length']:_0x151c50?_0x5a0b0c['error'](_0x1d9e40):_0x2d5e01(_0x1d9e40,_0x29a44d)['slice'](0x0);

};
_0x2e4c64=(_0x5098f7=_0x5a0b0c['compile']=function(_0x5817ed,_0x3b4620){
var _0xcb07f6,_0x250ae7=[],_0x1444c6=[],_0xf3f7bd=_0x235161[_0x5817ed+'\x20'];
if(!_0xf3f7bd){
_0x3b4620||(_0x3b4620=_0x8102c6(_0x5817ed));
for(_0xcb07f6=_0x3b4620['length'];
_0xcb07f6--;
)_0xf3f7bd=_0x1a4247(_0x3b4620[_0xcb07f6]),_0xf3f7bd[_0x5f23d5]?_0x250ae7['push'](_0xf3f7bd):_0x1444c6['push'](_0xf3f7bd);
_0xcb07f6=_0x235161;
var _0x4296e9=0x0<_0x250ae7['length'],_0x5b9298=0x0<_0x1444c6['length'],_0xf3f7bd=function(_0x2e7dae,_0x2f5aef,_0x2294d6,_0x1131d4,_0x8d0f65){
var _0x33abba,_0x5d962b,_0x3de523,_0x47cfec=0x0,_0x213ae0='0',_0xb5a420=_0x2e7dae&&[],_0x3a41b4=[],_0x5c4fa6=_0x56a371,_0x21f034=_0x2e7dae||_0x5b9298&&_0x1f4f20['find']['TAG']('*',_0x8d0f65),_0x6c8284=_0x1380e6+=null==_0x5c4fa6?0x1:Math['random']()||0.1,_0x10307f=_0x21f034['length'];
for(_0x8d0f65&&(_0x56a371=_0x2f5aef===_0x1655cb||_0x2f5aef||_0x8d0f65);
_0x213ae0!==_0x10307f&&null!=(_0x33abba=_0x21f034[_0x213ae0]);
_0x213ae0++){
if(_0x5b9298&&_0x33abba){
_0x5d962b=0x0;
for(_0x2f5aef||_0x33abba['ownerDocument']===_0x1655cb||(_0x2f03e9(_0x33abba),_0x2294d6=!_0x1a444e);
_0x3de523=_0x1444c6[_0x5d962b++];
)if(_0x3de523(_0x33abba,_0x2f5aef||_0x1655cb,_0x2294d6)){
_0x1131d4['push'](_0x33abba);
break;

}_0x8d0f65&&(_0x1380e6=_0x6c8284);

}_0x4296e9&&((_0x33abba=!_0x3de523&&_0x33abba)&&_0x47cfec--,_0x2e7dae&&_0xb5a420['push'](_0x33abba));

}if(_0x47cfec+=_0x213ae0,_0x4296e9&&_0x213ae0!==_0x47cfec){
for(_0x5d962b=0x0;
_0x3de523=_0x250ae7[_0x5d962b++];
)_0x3de523(_0xb5a420,_0x3a41b4,_0x2f5aef,_0x2294d6);
if(_0x2e7dae){
if(0x0<_0x47cfec)for(;
_0x213ae0--;
)_0xb5a420[_0x213ae0]||_0x3a41b4[_0x213ae0]||(_0x3a41b4[_0x213ae0]=_0x3dda83['call'](_0x1131d4));
_0x3a41b4=_0x22107b(_0x3a41b4);

}_0x565588['apply'](_0x1131d4,_0x3a41b4);
_0x8d0f65&&!_0x2e7dae&&0x0<_0x3a41b4['length']&&0x1<_0x47cfec+_0x250ae7['length']&&_0x5a0b0c['uniqueSort'](_0x1131d4);

}return _0x8d0f65&&(_0x1380e6=_0x6c8284,_0x56a371=_0x5c4fa6),_0xb5a420;

},_0xf3f7bd=_0x4296e9?_0x1160c4(_0xf3f7bd):_0xf3f7bd,_0xf3f7bd=_0xcb07f6(_0x5817ed,_0xf3f7bd);
_0xf3f7bd['selector']=_0x5817ed;

}return _0xf3f7bd;

},_0x2bef6c=_0x5a0b0c['select']=function(_0x5c9a1f,_0x171993,_0x4c4b30,_0x5f0e30){
var _0x52e1d0,_0x2bef48,_0x2f6e94,_0x3b502e,_0x12a96f,_0x4a0b55='function'==typeof _0x5c9a1f&&_0x5c9a1f,_0x4d261a=!_0x5f0e30&&_0x8102c6(_0x5c9a1f=_0x4a0b55['selector']||_0x5c9a1f);
if(_0x4c4b30=_0x4c4b30||[],0x1===_0x4d261a['length']){
if(_0x2bef48=_0x4d261a[0x0]=_0x4d261a[0x0]['slice'](0x0),0x2<_0x2bef48['length']&&'ID'===(_0x2f6e94=_0x2bef48[0x0])['type']&&0x9===_0x171993['nodeType']&&_0x1a444e&&_0x1f4f20['relative'][_0x2bef48[0x1]['type']]){
if(_0x171993=(_0x1f4f20['find']['ID'](_0x2f6e94['matches'][0x0]['replace'](_0xf1dfdc,_0x468a12),_0x171993)||[])[0x0],!_0x171993)return _0x4c4b30;
_0x4a0b55&&(_0x171993=_0x171993['parentNode']);
_0x5c9a1f=_0x5c9a1f['slice'](_0x2bef48['shift']()['value']['length']);

}for(_0x52e1d0=_0x424d36['needsContext']['test'](_0x5c9a1f)?0x0:_0x2bef48['length'];
_0x52e1d0--&&!(_0x2f6e94=_0x2bef48[_0x52e1d0],_0x1f4f20['relative'][_0x3b502e=_0x2f6e94['type']]);
)if((_0x12a96f=_0x1f4f20['find'][_0x3b502e])&&(_0x5f0e30=_0x12a96f(_0x2f6e94['matches'][0x0]['replace'](_0xf1dfdc,_0x468a12),_0x53796c['test'](_0x2bef48[0x0]['type'])&&_0x5b9d48(_0x171993['parentNode'])||_0x171993))){
if(_0x2bef48['splice'](_0x52e1d0,0x1),_0x5c9a1f=_0x5f0e30['length']&&_0xc5d2e8(_0x2bef48),!_0x5c9a1f)return _0x565588['apply'](_0x4c4b30,_0x5f0e30),_0x4c4b30;
break;

}
}return(_0x4a0b55||_0x5098f7(_0x5c9a1f,_0x4d261a))(_0x5f0e30,_0x171993,!_0x1a444e,_0x4c4b30,!_0x171993||_0x53796c['test'](_0x5c9a1f)&&_0x5b9d48(_0x171993['parentNode'])||_0x171993),_0x4c4b30;

},_0x41cfa6['sortStable']=_0x5f23d5['split']('')['sort'](_0x47d5a8)['join']('')===_0x5f23d5,_0x41cfa6['detectDuplicates']=!!_0x4dd984,_0x2f03e9(),_0x41cfa6['sortDetached']=_0x4dcdc9(function(_0x1d99b3){
return 0x1&_0x1d99b3['compareDocumentPosition'](_0x1655cb['createElement']('fieldset'));

}),_0x4dcdc9(function(_0x2c7469){
return _0x2c7469['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x2c7469['firstChild']['getAttribute']('href');

})||_0x479444('type|href|height|width',function(_0x11ffd5,_0x5c3a4b,_0x1b6b31){
if(!_0x1b6b31)return _0x11ffd5['getAttribute'](_0x5c3a4b,'type'===_0x5c3a4b['toLowerCase']()?0x1:0x2);

}),_0x41cfa6['attributes']&&_0x4dcdc9(function(_0x5d0287){
return _0x5d0287['innerHTML']='<input/>',_0x5d0287['firstChild']['setAttribute']('value',''),''===_0x5d0287['firstChild']['getAttribute']('value');

})||_0x479444('value',function(_0x2b18b8,_0x4aa98f,_0x18bb69){
if(!_0x18bb69&&'input'===_0x2b18b8['nodeName']['toLowerCase']())return _0x2b18b8['defaultValue'];

}),_0x4dcdc9(function(_0x2a2d4e){
return null==_0x2a2d4e['getAttribute']('disabled');

})||_0x479444('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4d325d,_0x52cb9e,_0x9b66e2){
var _0x26b0fa;
if(!_0x9b66e2)return!0x0===_0x4d325d[_0x52cb9e]?_0x52cb9e['toLowerCase']():(_0x26b0fa=_0x4d325d['getAttributeNode'](_0x52cb9e))&&_0x26b0fa['specified']?_0x26b0fa['value']:null;

}),_0x5a0b0c);
_0x25ab3f['find']=_0x2e4c64;
_0x25ab3f['expr']=_0x2e4c64['selectors'];
_0x25ab3f['expr'][':']=_0x25ab3f['expr']['pseudos'];
_0x25ab3f['uniqueSort']=_0x25ab3f['unique']=_0x2e4c64['uniqueSort'];
_0x25ab3f['text']=_0x2e4c64['getText'];
_0x25ab3f['isXMLDoc']=_0x2e4c64['isXML'];
_0x25ab3f['contains']=_0x2e4c64['contains'];
_0x25ab3f['escapeSelector']=_0x2e4c64['escape'];
var _0xe84004=function(_0x24e3fe,_0x34b406,_0xa7c1c5){
for(var _0x3d409b=[],_0x553017=void 0x0!==_0xa7c1c5;
(_0x24e3fe=_0x24e3fe[_0x34b406])&&0x9!==_0x24e3fe['nodeType'];
)if(0x1===_0x24e3fe['nodeType']){
if(_0x553017&&_0x25ab3f(_0x24e3fe)['is'](_0xa7c1c5))break;
_0x3d409b['push'](_0x24e3fe);

}return _0x3d409b;

},_0x8cc44f=function(_0x3021e0,_0x1bce6c){
for(var _0x269491=[];
_0x3021e0;
_0x3021e0=_0x3021e0['nextSibling'])0x1===_0x3021e0['nodeType']&&_0x3021e0!==_0x1bce6c&&_0x269491['push'](_0x3021e0);
return _0x269491;

},_0x11cac9=_0x25ab3f['expr']['match']['needsContext'],_0x7a56f8=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x4cbad4=/^.[^:#\[\.,]*$/;
_0x25ab3f['filter']=function(_0x211e5a,_0x5f2147,_0x768b7c){
var _0x4c1973=_0x5f2147[0x0];
return _0x768b7c&&(_0x211e5a=':not('+_0x211e5a+')'),0x1===_0x5f2147['length']&&0x1===_0x4c1973['nodeType']?_0x25ab3f['find']['matchesSelector'](_0x4c1973,_0x211e5a)?[_0x4c1973]:[]:_0x25ab3f['find']['matches'](_0x211e5a,_0x25ab3f['grep'](_0x5f2147,function(_0x22424d){
return 0x1===_0x22424d['nodeType'];

}));

};
_0x25ab3f['fn']['extend']({
'find':function(_0xbca7cf){
var _0x1f9f8f,_0x244c4c,_0x2f0f59=this['length'],_0x4e494e=this;
if('string'!=typeof _0xbca7cf)return this['pushStack'](_0x25ab3f(_0xbca7cf)['filter'](function(){
for(_0x1f9f8f=0x0;
_0x1f9f8f<_0x2f0f59;
_0x1f9f8f++)if(_0x25ab3f['contains'](_0x4e494e[_0x1f9f8f],this))return!0x0;

}));
_0x244c4c=this['pushStack']([]);
for(_0x1f9f8f=0x0;
_0x1f9f8f<_0x2f0f59;
_0x1f9f8f++)_0x25ab3f['find'](_0xbca7cf,_0x4e494e[_0x1f9f8f],_0x244c4c);
return 0x1<_0x2f0f59?_0x25ab3f['uniqueSort'](_0x244c4c):_0x244c4c;

},'filter':function(_0xdc9eb8){
return this['pushStack'](_0x4ad141(this,_0xdc9eb8||[],!0x1));

},'not':function(_0x9b6ba2){
return this['pushStack'](_0x4ad141(this,_0x9b6ba2||[],!0x0));

},'is':function(_0x21624e){
return!!_0x4ad141(this,'string'==typeof _0x21624e&&_0x11cac9['test'](_0x21624e)?_0x25ab3f(_0x21624e):_0x21624e||[],!0x1)['length'];

}
});
var _0x507bdb,_0xefe234=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x25ab3f['fn']['init']=function(_0x56e4a1,_0x1251dd,_0x2d8d3a){
var _0x4f0c34,_0x376dca;
if(!_0x56e4a1)return this;
if(_0x2d8d3a=_0x2d8d3a||_0x507bdb,'string'==typeof _0x56e4a1){
if(_0x4f0c34='<'===_0x56e4a1[0x0]&&'>'===_0x56e4a1[_0x56e4a1['length']-0x1]&&0x3<=_0x56e4a1['length']?[null,_0x56e4a1,null]:_0xefe234['exec'](_0x56e4a1),!_0x4f0c34||!_0x4f0c34[0x1]&&_0x1251dd)return!_0x1251dd||_0x1251dd['jquery']?(_0x1251dd||_0x2d8d3a)['find'](_0x56e4a1):this['constructor'](_0x1251dd)['find'](_0x56e4a1);
if(_0x4f0c34[0x1]){
if(_0x1251dd=_0x1251dd instanceof _0x25ab3f?_0x1251dd[0x0]:_0x1251dd,_0x25ab3f['merge'](this,_0x25ab3f['parseHTML'](_0x4f0c34[0x1],_0x1251dd&&_0x1251dd['nodeType']?_0x1251dd['ownerDocument']||_0x1251dd:_0x290b2b,!0x0)),_0x7a56f8['test'](_0x4f0c34[0x1])&&_0x25ab3f['isPlainObject'](_0x1251dd))for(_0x4f0c34 in _0x1251dd)_0x25ab3f['isFunction'](this[_0x4f0c34])?this[_0x4f0c34](_0x1251dd[_0x4f0c34]):this['attr'](_0x4f0c34,_0x1251dd[_0x4f0c34]);
return this;

}return _0x376dca=_0x290b2b['getElementById'](_0x4f0c34[0x2]),_0x376dca&&(this[0x0]=_0x376dca,this['length']=0x1),this;

}return _0x56e4a1['nodeType']?(this[0x0]=_0x56e4a1,this['length']=0x1,this):_0x25ab3f['isFunction'](_0x56e4a1)?void 0x0!==_0x2d8d3a['ready']?_0x2d8d3a['ready'](_0x56e4a1):_0x56e4a1(_0x25ab3f):_0x25ab3f['makeArray'](_0x56e4a1,this);

})['prototype']=_0x25ab3f['fn'];
_0x507bdb=_0x25ab3f(_0x290b2b);
var _0x214804=/^(?:parents|prev(?:Until|All))/,_0x4012df={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x25ab3f['fn']['extend']({
'has':function(_0x55b57e){
var _0x15a04a=_0x25ab3f(_0x55b57e,this),_0x121fd2=_0x15a04a['length'];
return this['filter'](function(){
for(var _0x4d56c2=0x0;
_0x4d56c2<_0x121fd2;
_0x4d56c2++)if(_0x25ab3f['contains'](this,_0x15a04a[_0x4d56c2]))return!0x0;

});

},'closest':function(_0x5baa50,_0x1c307b){
var _0x38c4d1,_0x415ddc=0x0,_0x59c7fe=this['length'],_0x391978=[],_0x5d5f3c='string'!=typeof _0x5baa50&&_0x25ab3f(_0x5baa50);
if(!_0x11cac9['test'](_0x5baa50))for(;
_0x415ddc<_0x59c7fe;
_0x415ddc++)for(_0x38c4d1=this[_0x415ddc];
_0x38c4d1&&_0x38c4d1!==_0x1c307b;
_0x38c4d1=_0x38c4d1['parentNode'])if(0xb>_0x38c4d1['nodeType']&&(_0x5d5f3c?-0x1<_0x5d5f3c['index'](_0x38c4d1):0x1===_0x38c4d1['nodeType']&&_0x25ab3f['find']['matchesSelector'](_0x38c4d1,_0x5baa50))){
_0x391978['push'](_0x38c4d1);
break;

}return this['pushStack'](0x1<_0x391978['length']?_0x25ab3f['uniqueSort'](_0x391978):_0x391978);

},'index':function(_0x15d308){
return _0x15d308?'string'==typeof _0x15d308?_0x536bdb['call'](_0x25ab3f(_0x15d308),this[0x0]):_0x536bdb['call'](this,_0x15d308['jquery']?_0x15d308[0x0]:_0x15d308):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x1c207f,_0x1e9a78){
return this['pushStack'](_0x25ab3f['uniqueSort'](_0x25ab3f['merge'](this['get'](),_0x25ab3f(_0x1c207f,_0x1e9a78))));

},'addBack':function(_0x31f5a7){
return this['add'](null==_0x31f5a7?this['prevObject']:this['prevObject']['filter'](_0x31f5a7));

}
});
_0x25ab3f['each']({
'parent':function(_0x17fa59){
return(_0x17fa59=_0x17fa59['parentNode'])&&0xb!==_0x17fa59['nodeType']?_0x17fa59:null;

},'parents':function(_0x15f65b){
return _0xe84004(_0x15f65b,'parentNode');

},'parentsUntil':function(_0x3ea5b6,_0x51555c,_0x185c78){
return _0xe84004(_0x3ea5b6,'parentNode',_0x185c78);

},'next':function(_0x24b822){
return _0x35a6dc(_0x24b822,'nextSibling');

},'prev':function(_0x41f242){
return _0x35a6dc(_0x41f242,'previousSibling');

},'nextAll':function(_0x2609fd){
return _0xe84004(_0x2609fd,'nextSibling');

},'prevAll':function(_0x5622cd){
return _0xe84004(_0x5622cd,'previousSibling');

},'nextUntil':function(_0x414cbd,_0x3d333b,_0xe8bec7){
return _0xe84004(_0x414cbd,'nextSibling',_0xe8bec7);

},'prevUntil':function(_0x1f9206,_0x3a30cd,_0x410d5e){
return _0xe84004(_0x1f9206,'previousSibling',_0x410d5e);

},'siblings':function(_0x3f04a7){
return _0x8cc44f((_0x3f04a7['parentNode']||{

})['firstChild'],_0x3f04a7);

},'children':function(_0x2cc0a9){
return _0x8cc44f(_0x2cc0a9['firstChild']);

},'contents':function(_0x52425d){
return _0x48431c(_0x52425d,'iframe')?_0x52425d['contentDocument']:(_0x48431c(_0x52425d,'template')&&(_0x52425d=_0x52425d['content']||_0x52425d),_0x25ab3f['merge']([],_0x52425d['childNodes']));

}
},function(_0x402f20,_0x6fa28f){
_0x25ab3f['fn'][_0x402f20]=function(_0x3c1da9,_0x2114ee){
var _0x53b979=_0x25ab3f['map'](this,_0x6fa28f,_0x3c1da9);
return'Until'!==_0x402f20['slice'](-0x5)&&(_0x2114ee=_0x3c1da9),_0x2114ee&&'string'==typeof _0x2114ee&&(_0x53b979=_0x25ab3f['filter'](_0x2114ee,_0x53b979)),0x1<this['length']&&(_0x4012df[_0x402f20]||_0x25ab3f['uniqueSort'](_0x53b979),_0x214804['test'](_0x402f20)&&_0x53b979['reverse']()),this['pushStack'](_0x53b979);

};

});
var _0x43ec14=/[^\x20\t\r\n\f]+/g;
_0x25ab3f['Callbacks']=function(_0xeff58f){
var _0x153081;
if('string'==typeof _0xeff58f){
var _0x1de172={

};
_0x153081=(_0x25ab3f['each'](_0xeff58f['match'](_0x43ec14)||[],function(_0x21af94,_0x3f746f){
_0x1de172[_0x3f746f]=!0x0;

}),_0x1de172);

}else _0x153081=_0x25ab3f['extend']({

},_0xeff58f);
_0xeff58f=_0x153081;
var _0x28c5ba,_0x27154c,_0x3bf697,_0x4c6cdb,_0xf5fe4e=[],_0x3002d1=[],_0x336569=-0x1,_0x2f5586=function(){
_0x4c6cdb=_0x4c6cdb||_0xeff58f['once'];
for(_0x3bf697=_0x28c5ba=!0x0;
_0x3002d1['length'];
_0x336569=-0x1)for(_0x27154c=_0x3002d1['shift']();
++_0x336569<_0xf5fe4e['length'];
)!0x1===_0xf5fe4e[_0x336569]['apply'](_0x27154c[0x0],_0x27154c[0x1])&&_0xeff58f['stopOnFalse']&&(_0x336569=_0xf5fe4e['length'],_0x27154c=!0x1);
_0xeff58f['memory']||(_0x27154c=!0x1);
_0x28c5ba=!0x1;
_0x4c6cdb&&(_0xf5fe4e=_0x27154c?[]:'');

},_0x495154={
'add':function(){
return _0xf5fe4e&&(_0x27154c&&!_0x28c5ba&&(_0x336569=_0xf5fe4e['length']-0x1,_0x3002d1['push'](_0x27154c)),function _0x32bd88(_0xb2641c){
_0x25ab3f['each'](_0xb2641c,function(_0x2ebabd,_0x3d85d1){
_0x25ab3f['isFunction'](_0x3d85d1)?_0xeff58f['unique']&&_0x495154['has'](_0x3d85d1)||_0xf5fe4e['push'](_0x3d85d1):_0x3d85d1&&_0x3d85d1['length']&&'string'!==_0x25ab3f['type'](_0x3d85d1)&&_0x32bd88(_0x3d85d1);

});

}(arguments),_0x27154c&&!_0x28c5ba&&_0x2f5586()),this;

},'remove':function(){
return _0x25ab3f['each'](arguments,function(_0x7454b3,_0x1ce805){
for(var _0x40e665;
-0x1<(_0x40e665=_0x25ab3f['inArray'](_0x1ce805,_0xf5fe4e,_0x40e665));
)_0xf5fe4e['splice'](_0x40e665,0x1),_0x40e665<=_0x336569&&_0x336569--;

}),this;

},'has':function(_0x5fa96b){
return _0x5fa96b?-0x1<_0x25ab3f['inArray'](_0x5fa96b,_0xf5fe4e):0x0<_0xf5fe4e['length'];

},'empty':function(){
return _0xf5fe4e&&(_0xf5fe4e=[]),this;

},'disable':function(){
return _0x4c6cdb=_0x3002d1=[],_0xf5fe4e=_0x27154c='',this;

},'disabled':function(){
return!_0xf5fe4e;

},'lock':function(){
return _0x4c6cdb=_0x3002d1=[],_0x27154c||_0x28c5ba||(_0xf5fe4e=_0x27154c=''),this;

},'locked':function(){
return!!_0x4c6cdb;

},'fireWith':function(_0x58dfec,_0xd55ce7){
return _0x4c6cdb||(_0xd55ce7=_0xd55ce7||[],_0xd55ce7=[_0x58dfec,_0xd55ce7['slice']?_0xd55ce7['slice']():_0xd55ce7],_0x3002d1['push'](_0xd55ce7),_0x28c5ba||_0x2f5586()),this;

},'fire':function(){
return _0x495154['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x3bf697;

}
};
return _0x495154;

};
_0x25ab3f['extend']({
'Deferred':function(_0x9ffa41){
var _0x5cc788=[['notify','progress',_0x25ab3f['Callbacks']('memory'),_0x25ab3f['Callbacks']('memory'),0x2],['resolve','done',_0x25ab3f['Callbacks']('once\x20memory'),_0x25ab3f['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x25ab3f['Callbacks']('once\x20memory'),_0x25ab3f['Callbacks']('once\x20memory'),0x1,'rejected']],_0x4f9fff='pending',_0x50a490={
'state':function(){
return _0x4f9fff;

},'always':function(){
return _0x407f09['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x52e221){
return _0x50a490['then'](null,_0x52e221);

},'pipe':function(){
var _0x234658=arguments;
return _0x25ab3f['Deferred'](function(_0x44470e){
_0x25ab3f['each'](_0x5cc788,function(_0xa85f27,_0x5bdeac){
var _0x392564=_0x25ab3f['isFunction'](_0x234658[_0x5bdeac[0x4]])&&_0x234658[_0x5bdeac[0x4]];
_0x407f09[_0x5bdeac[0x1]](function(){
var _0xa61029=_0x392564&&_0x392564['apply'](this,arguments);
_0xa61029&&_0x25ab3f['isFunction'](_0xa61029['promise'])?_0xa61029['promise']()['progress'](_0x44470e['notify'])['done'](_0x44470e['resolve'])['fail'](_0x44470e['reject']):_0x44470e[_0x5bdeac[0x0]+'With'](this,_0x392564?[_0xa61029]:arguments);

});

});
_0x234658=null;

})['promise']();

},'then':function(_0x45e212,_0x7c8fb8,_0x3c27e7){
function _0x39acab(_0x1252e4,_0xdbd15d,_0x42bae7,_0x4ec437){
return function(){
var _0x49d64a=this,_0x5e0bed=arguments,_0x51a896=function(){
var _0x23eb0c,_0x221a19;
if(!(_0x1252e4<_0x8f6848)){
if(_0x23eb0c=_0x42bae7['apply'](_0x49d64a,_0x5e0bed),_0x23eb0c===_0xdbd15d['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x221a19=_0x23eb0c&&('object'==typeof _0x23eb0c||'function'==typeof _0x23eb0c)&&_0x23eb0c['then'];
_0x25ab3f['isFunction'](_0x221a19)?_0x4ec437?_0x221a19['call'](_0x23eb0c,_0x39acab(_0x8f6848,_0xdbd15d,_0x59c87a,_0x4ec437),_0x39acab(_0x8f6848,_0xdbd15d,_0x2bddee,_0x4ec437)):(_0x8f6848++,_0x221a19['call'](_0x23eb0c,_0x39acab(_0x8f6848,_0xdbd15d,_0x59c87a,_0x4ec437),_0x39acab(_0x8f6848,_0xdbd15d,_0x2bddee,_0x4ec437),_0x39acab(_0x8f6848,_0xdbd15d,_0x59c87a,_0xdbd15d['notifyWith']))):(_0x42bae7!==_0x59c87a&&(_0x49d64a=void 0x0,_0x5e0bed=[_0x23eb0c]),(_0x4ec437||_0xdbd15d['resolveWith'])(_0x49d64a,_0x5e0bed));

}
},_0x5d6618=_0x4ec437?_0x51a896:function(){
try{
_0x51a896();

}catch(_0x236af4){
_0x25ab3f['Deferred']['exceptionHook']&&_0x25ab3f['Deferred']['exceptionHook'](_0x236af4,_0x5d6618['stackTrace']),_0x1252e4+0x1>=_0x8f6848&&(_0x42bae7!==_0x2bddee&&(_0x49d64a=void 0x0,_0x5e0bed=[_0x236af4]),_0xdbd15d['rejectWith'](_0x49d64a,_0x5e0bed));

}
};
_0x1252e4?_0x5d6618():(_0x25ab3f['Deferred']['getStackHook']&&(_0x5d6618['stackTrace']=_0x25ab3f['Deferred']['getStackHook']()),_0x2e7e19['setTimeout'](_0x5d6618));

};

}var _0x8f6848=0x0;
return _0x25ab3f['Deferred'](function(_0x56fa33){
_0x5cc788[0x0][0x3]['add'](_0x39acab(0x0,_0x56fa33,_0x25ab3f['isFunction'](_0x3c27e7)?_0x3c27e7:_0x59c87a,_0x56fa33['notifyWith']));
_0x5cc788[0x1][0x3]['add'](_0x39acab(0x0,_0x56fa33,_0x25ab3f['isFunction'](_0x45e212)?_0x45e212:_0x59c87a));
_0x5cc788[0x2][0x3]['add'](_0x39acab(0x0,_0x56fa33,_0x25ab3f['isFunction'](_0x7c8fb8)?_0x7c8fb8:_0x2bddee));

})['promise']();

},'promise':function(_0x31469d){
return null!=_0x31469d?_0x25ab3f['extend'](_0x31469d,_0x50a490):_0x50a490;

}
},_0x407f09={

};
return _0x25ab3f['each'](_0x5cc788,function(_0x15beea,_0x7a1c9d){
var _0x4ac7d3=_0x7a1c9d[0x2],_0x4368b9=_0x7a1c9d[0x5];
_0x50a490[_0x7a1c9d[0x1]]=_0x4ac7d3['add'];
_0x4368b9&&_0x4ac7d3['add'](function(){
_0x4f9fff=_0x4368b9;

},_0x5cc788[0x3-_0x15beea][0x2]['disable'],_0x5cc788[0x0][0x2]['lock']);
_0x4ac7d3['add'](_0x7a1c9d[0x3]['fire']);
_0x407f09[_0x7a1c9d[0x0]]=function(){
return _0x407f09[_0x7a1c9d[0x0]+'With'](this===_0x407f09?void 0x0:this,arguments),this;

};
_0x407f09[_0x7a1c9d[0x0]+'With']=_0x4ac7d3['fireWith'];

}),_0x50a490['promise'](_0x407f09),_0x9ffa41&&_0x9ffa41['call'](_0x407f09,_0x407f09),_0x407f09;

},'when':function(_0x4e1734){
var _0x11a03b=arguments['length'],_0x50d607=_0x11a03b,_0x2241c7=Array(_0x50d607),_0x18a59c=_0x320bd1['call'](arguments),_0x41e7be=_0x25ab3f['Deferred'](),_0x43e496=function(_0x5e4f2a){
return function(_0x1701bd){
_0x2241c7[_0x5e4f2a]=this;
_0x18a59c[_0x5e4f2a]=0x1<arguments['length']?_0x320bd1['call'](arguments):_0x1701bd;
--_0x11a03b||_0x41e7be['resolveWith'](_0x2241c7,_0x18a59c);

};

};
if(0x1>=_0x11a03b&&(_0x4e5a51(_0x4e1734,_0x41e7be['done'](_0x43e496(_0x50d607))['resolve'],_0x41e7be['reject'],!_0x11a03b),'pending'===_0x41e7be['state']()||_0x25ab3f['isFunction'](_0x18a59c[_0x50d607]&&_0x18a59c[_0x50d607]['then'])))return _0x41e7be['then']();
for(;
_0x50d607--;
)_0x4e5a51(_0x18a59c[_0x50d607],_0x43e496(_0x50d607),_0x41e7be['reject']);
return _0x41e7be['promise']();

}
});
var _0x3568f4=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x25ab3f['Deferred']['exceptionHook']=function(_0x1fc68e,_0x451c8c){
_0x2e7e19['console']&&_0x2e7e19['console']['warn']&&_0x1fc68e&&_0x3568f4['test'](_0x1fc68e['name'])&&_0x2e7e19['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x1fc68e['message'],_0x1fc68e['stack'],_0x451c8c);

};
_0x25ab3f['readyException']=function(_0x53d75f){
_0x2e7e19['setTimeout'](function(){
throw _0x53d75f;

});

};
var _0x280f41=_0x25ab3f['Deferred']();
_0x25ab3f['fn']['ready']=function(_0x337fb7){
return _0x280f41['then'](_0x337fb7)['catch'](function(_0x523a25){
_0x25ab3f['readyException'](_0x523a25);

}),this;

};
_0x25ab3f['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x416da1){
(!0x0===_0x416da1?--_0x25ab3f['readyWait']:_0x25ab3f['isReady'])||(_0x25ab3f['isReady']=!0x0,!0x0!==_0x416da1&&0x0<--_0x25ab3f['readyWait']||_0x280f41['resolveWith'](_0x290b2b,[_0x25ab3f]));

}
});
_0x25ab3f['ready']['then']=_0x280f41['then'];
'complete'===_0x290b2b['readyState']||'loading'!==_0x290b2b['readyState']&&!_0x290b2b['documentElement']['doScroll']?_0x2e7e19['setTimeout'](_0x25ab3f['ready']):(_0x290b2b['addEventListener']('DOMContentLoaded',_0x514360),_0x2e7e19['addEventListener']('load',_0x514360));
var _0x5692cd=function(_0xbb546f,_0xafa1e,_0x4beee2,_0x162f83,_0x4507b2,_0x1ec78d,_0x4964ff){
var _0x6e27ba=0x0,_0x53ecda=_0xbb546f['length'],_0x2d2639=null==_0x4beee2;
if('object'===_0x25ab3f['type'](_0x4beee2))for(_0x6e27ba in(_0x4507b2=!0x0,_0x4beee2))_0x5692cd(_0xbb546f,_0xafa1e,_0x6e27ba,_0x4beee2[_0x6e27ba],!0x0,_0x1ec78d,_0x4964ff);
else if(void 0x0!==_0x162f83&&(_0x4507b2=!0x0,_0x25ab3f['isFunction'](_0x162f83)||(_0x4964ff=!0x0),_0x2d2639&&(_0x4964ff?(_0xafa1e['call'](_0xbb546f,_0x162f83),_0xafa1e=null):(_0x2d2639=_0xafa1e,_0xafa1e=function(_0x5183ad,_0x21971c,_0x5be3e1){
return _0x2d2639['call'](_0x25ab3f(_0x5183ad),_0x5be3e1);

})),_0xafa1e))for(;
_0x6e27ba<_0x53ecda;
_0x6e27ba++)_0xafa1e(_0xbb546f[_0x6e27ba],_0x4beee2,_0x4964ff?_0x162f83:_0x162f83['call'](_0xbb546f[_0x6e27ba],_0x6e27ba,_0xafa1e(_0xbb546f[_0x6e27ba],_0x4beee2)));
return _0x4507b2?_0xbb546f:_0x2d2639?_0xafa1e['call'](_0xbb546f):_0x53ecda?_0xafa1e(_0xbb546f[0x0],_0x4beee2):_0x1ec78d;

},_0x1f779b=function(_0x147b6e){
return 0x1===_0x147b6e['nodeType']||0x9===_0x147b6e['nodeType']||!+_0x147b6e['nodeType'];

};
_0x4cf1da['uid']=0x1;
_0x4cf1da['prototype']={
'cache':function(_0x4256f3){
var _0x7c8423=_0x4256f3[this['expando']];
return _0x7c8423||(_0x7c8423={

},_0x1f779b(_0x4256f3)&&(_0x4256f3['nodeType']?_0x4256f3[this['expando']]=_0x7c8423:Object['defineProperty'](_0x4256f3,this['expando'],{
'value':_0x7c8423,'configurable':!0x0
}))),_0x7c8423;

},'set':function(_0x29efd4,_0x1e9daa,_0x203821){
var _0x4e03a5;
_0x29efd4=this['cache'](_0x29efd4);
if('string'==typeof _0x1e9daa)_0x29efd4[_0x25ab3f['camelCase'](_0x1e9daa)]=_0x203821;
else for(_0x4e03a5 in _0x1e9daa)_0x29efd4[_0x25ab3f['camelCase'](_0x4e03a5)]=_0x1e9daa[_0x4e03a5];
return _0x29efd4;

},'get':function(_0x57b803,_0xe384f7){
return void 0x0===_0xe384f7?this['cache'](_0x57b803):_0x57b803[this['expando']]&&_0x57b803[this['expando']][_0x25ab3f['camelCase'](_0xe384f7)];

},'access':function(_0xf8693,_0x293d99,_0x9fdc22){
return void 0x0===_0x293d99||_0x293d99&&'string'==typeof _0x293d99&&void 0x0===_0x9fdc22?this['get'](_0xf8693,_0x293d99):(this['set'](_0xf8693,_0x293d99,_0x9fdc22),void 0x0!==_0x9fdc22?_0x9fdc22:_0x293d99);

},'remove':function(_0x29698a,_0xcc7e3){
var _0x13d55d,_0x259d67=_0x29698a[this['expando']];
if(void 0x0!==_0x259d67){
if(void 0x0!==_0xcc7e3){
Array['isArray'](_0xcc7e3)?_0xcc7e3=_0xcc7e3['map'](_0x25ab3f['camelCase']):(_0xcc7e3=_0x25ab3f['camelCase'](_0xcc7e3),_0xcc7e3=_0xcc7e3 in _0x259d67?[_0xcc7e3]:_0xcc7e3['match'](_0x43ec14)||[]);
for(_0x13d55d=_0xcc7e3['length'];
_0x13d55d--;
)delete _0x259d67[_0xcc7e3[_0x13d55d]];

}(void 0x0===_0xcc7e3||_0x25ab3f['isEmptyObject'](_0x259d67))&&(_0x29698a['nodeType']?_0x29698a[this['expando']]=void 0x0:delete _0x29698a[this['expando']]);

}
},'hasData':function(_0x1ba4c8){
_0x1ba4c8=_0x1ba4c8[this['expando']];
return void 0x0!==_0x1ba4c8&&!_0x25ab3f['isEmptyObject'](_0x1ba4c8);

}
};
var _0x40522b=new _0x4cf1da(),_0x5ec46f=new _0x4cf1da(),_0x43e6ba=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x331532=/[A-Z]/g;
_0x25ab3f['extend']({
'hasData':function(_0x36fba2){
return _0x5ec46f['hasData'](_0x36fba2)||_0x40522b['hasData'](_0x36fba2);

},'data':function(_0x2f220c,_0x40ba1b,_0x1a876e){
return _0x5ec46f['access'](_0x2f220c,_0x40ba1b,_0x1a876e);

},'removeData':function(_0x3d48ce,_0x1f29ce){
_0x5ec46f['remove'](_0x3d48ce,_0x1f29ce);

},'_data':function(_0x596cb3,_0x101298,_0x25a72b){
return _0x40522b['access'](_0x596cb3,_0x101298,_0x25a72b);

},'_removeData':function(_0x18f4c4,_0x207256){
_0x40522b['remove'](_0x18f4c4,_0x207256);

}
});
_0x25ab3f['fn']['extend']({
'data':function(_0x20abe5,_0x49121a){
var _0x4817f1,_0x34f546,_0x725b24,_0x11212c=this[0x0],_0x5a9c72=_0x11212c&&_0x11212c['attributes'];
if(void 0x0===_0x20abe5){
if(this['length']&&(_0x725b24=_0x5ec46f['get'](_0x11212c),0x1===_0x11212c['nodeType']&&!_0x40522b['get'](_0x11212c,'hasDataAttrs'))){
for(_0x4817f1=_0x5a9c72['length'];
_0x4817f1--;
)_0x5a9c72[_0x4817f1]&&(_0x34f546=_0x5a9c72[_0x4817f1]['name'],0x0===_0x34f546['indexOf']('data-')&&(_0x34f546=_0x25ab3f['camelCase'](_0x34f546['slice'](0x5)),_0x58680f(_0x11212c,_0x34f546,_0x725b24[_0x34f546])));
_0x40522b['set'](_0x11212c,'hasDataAttrs',!0x0);

}return _0x725b24;

}return'object'==typeof _0x20abe5?this['each'](function(){
_0x5ec46f['set'](this,_0x20abe5);

}):_0x5692cd(this,function(_0x44c246){
var _0x3d4884;
if(_0x11212c&&void 0x0===_0x44c246){
if((_0x3d4884=_0x5ec46f['get'](_0x11212c,_0x20abe5),void 0x0!==_0x3d4884)||(_0x3d4884=_0x58680f(_0x11212c,_0x20abe5),void 0x0!==_0x3d4884))return _0x3d4884;

}else this['each'](function(){
_0x5ec46f['set'](this,_0x20abe5,_0x44c246);

});

},null,_0x49121a,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x11a24d){
return this['each'](function(){
_0x5ec46f['remove'](this,_0x11a24d);

});

}
});
_0x25ab3f['extend']({
'queue':function(_0x287576,_0x4c3ca6,_0x25f9ea){
var _0x4417ae;
if(_0x287576)return _0x4c3ca6=(_0x4c3ca6||'fx')+'queue',_0x4417ae=_0x40522b['get'](_0x287576,_0x4c3ca6),_0x25f9ea&&(!_0x4417ae||Array['isArray'](_0x25f9ea)?_0x4417ae=_0x40522b['access'](_0x287576,_0x4c3ca6,_0x25ab3f['makeArray'](_0x25f9ea)):_0x4417ae['push'](_0x25f9ea)),_0x4417ae||[];

},'dequeue':function(_0x25e05d,_0x33d97b){
_0x33d97b=_0x33d97b||'fx';
var _0x1f0bcf=_0x25ab3f['queue'](_0x25e05d,_0x33d97b),_0x5c0dc4=_0x1f0bcf['length'],_0x261cd4=_0x1f0bcf['shift'](),_0x167b12=_0x25ab3f['_queueHooks'](_0x25e05d,_0x33d97b),_0x357a2d=function(){
_0x25ab3f['dequeue'](_0x25e05d,_0x33d97b);

};
'inprogress'===_0x261cd4&&(_0x261cd4=_0x1f0bcf['shift'](),_0x5c0dc4--);
_0x261cd4&&('fx'===_0x33d97b&&_0x1f0bcf['unshift']('inprogress'),delete _0x167b12['stop'],_0x261cd4['call'](_0x25e05d,_0x357a2d,_0x167b12));
!_0x5c0dc4&&_0x167b12&&_0x167b12['empty']['fire']();

},'_queueHooks':function(_0x868c94,_0x1a7c88){
var _0x278062=_0x1a7c88+'queueHooks';
return _0x40522b['get'](_0x868c94,_0x278062)||_0x40522b['access'](_0x868c94,_0x278062,{
'empty':_0x25ab3f['Callbacks']('once\x20memory')['add'](function(){
_0x40522b['remove'](_0x868c94,[_0x1a7c88+'queue',_0x278062]);

})
});

}
});
_0x25ab3f['fn']['extend']({
'queue':function(_0x3fa86d,_0x2277ac){
var _0xff7f90=0x2;
return'string'!=typeof _0x3fa86d&&(_0x2277ac=_0x3fa86d,_0x3fa86d='fx',_0xff7f90--),arguments['length']<_0xff7f90?_0x25ab3f['queue'](this[0x0],_0x3fa86d):void 0x0===_0x2277ac?this:this['each'](function(){
var _0x37d4f3=_0x25ab3f['queue'](this,_0x3fa86d,_0x2277ac);
_0x25ab3f['_queueHooks'](this,_0x3fa86d);
'fx'===_0x3fa86d&&'inprogress'!==_0x37d4f3[0x0]&&_0x25ab3f['dequeue'](this,_0x3fa86d);

});

},'dequeue':function(_0x70b901){
return this['each'](function(){
_0x25ab3f['dequeue'](this,_0x70b901);

});

},'clearQueue':function(_0x248e0e){
return this['queue'](_0x248e0e||'fx',[]);

},'promise':function(_0x3dd793,_0x14dff1){
var _0x4388f3,_0x20f771=0x1,_0x2dbc8b=_0x25ab3f['Deferred'](),_0x4c72a2=this,_0x4a7fca=this['length'],_0x3d0861=function(){
--_0x20f771||_0x2dbc8b['resolveWith'](_0x4c72a2,[_0x4c72a2]);

};
'string'!=typeof _0x3dd793&&(_0x14dff1=_0x3dd793,_0x3dd793=void 0x0);
for(_0x3dd793=_0x3dd793||'fx';
_0x4a7fca--;
)(_0x4388f3=_0x40522b['get'](_0x4c72a2[_0x4a7fca],_0x3dd793+'queueHooks'))&&_0x4388f3['empty']&&(_0x20f771++,_0x4388f3['empty']['add'](_0x3d0861));
return _0x3d0861(),_0x2dbc8b['promise'](_0x14dff1);

}
});
var _0x1e4ca3=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x469248=RegExp('^(?:([+-])=|)('+_0x1e4ca3+')([a-z%]*)$','i'),_0x35c91a=['Top','Right','Bottom','Left'],_0x5720db=function(_0x475d6f,_0x4c49e8){
return _0x475d6f=_0x4c49e8||_0x475d6f,'none'===_0x475d6f['style']['display']||''===_0x475d6f['style']['display']&&_0x25ab3f['contains'](_0x475d6f['ownerDocument'],_0x475d6f)&&'none'===_0x25ab3f['css'](_0x475d6f,'display');

},_0x61522d=function(_0x37d0e6,_0x151896,_0x4a6c0a,_0x346d20){
var _0x3196a3,_0x2834bb={

};
for(_0x3196a3 in _0x151896)_0x2834bb[_0x3196a3]=_0x37d0e6['style'][_0x3196a3],_0x37d0e6['style'][_0x3196a3]=_0x151896[_0x3196a3];
_0x4a6c0a=_0x4a6c0a['apply'](_0x37d0e6,_0x346d20||[]);
for(_0x3196a3 in _0x151896)_0x37d0e6['style'][_0x3196a3]=_0x2834bb[_0x3196a3];
return _0x4a6c0a;

},_0x594a31={

};
_0x25ab3f['fn']['extend']({
'show':function(){
return _0x3a1a90(this,!0x0);

},'hide':function(){
return _0x3a1a90(this);

},'toggle':function(_0x35c8f5){
return'boolean'==typeof _0x35c8f5?_0x35c8f5?this['show']():this['hide']():this['each'](function(){
_0x5720db(this)?_0x25ab3f(this)['show']():_0x25ab3f(this)['hide']();

});

}
});
var _0x16130e=/^(?:checkbox|radio)$/i,_0x4ccf40=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x417f2b=/^$|\/(?:java|ecma)script/i,_0x4a575b={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x4a575b['optgroup']=_0x4a575b['option'];
_0x4a575b['tbody']=_0x4a575b['tfoot']=_0x4a575b['colgroup']=_0x4a575b['caption']=_0x4a575b['thead'];
_0x4a575b['th']=_0x4a575b['td'];
var _0x2e6daa=/<|&#?\w+;
/,_0x27ae3f=_0x290b2b['createDocumentFragment']()['appendChild'](_0x290b2b['createElement']('div')),_0x20fc71=_0x290b2b['createElement']('input');
_0x20fc71['setAttribute']('type','radio');
_0x20fc71['setAttribute']('checked','checked');
_0x20fc71['setAttribute']('name','t');
_0x27ae3f['appendChild'](_0x20fc71);
_0x313c06['checkClone']=_0x27ae3f['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x27ae3f['innerHTML']='<textarea>x</textarea>';
_0x313c06['noCloneChecked']=!!_0x27ae3f['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x1e0437=_0x290b2b['documentElement'],_0x4257d2=/^key/,_0x4308f2=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x240e68=/^([^.]*)(?:\.(.+)|)/;
_0x25ab3f['event']={
'global':{

},'add':function(_0x59a237,_0x5417ee,_0x255dc3,_0x2a3c2e,_0x2cbd99){
var _0x486a20,_0x1def19,_0xd621d2,_0x5372fa,_0x47bc7d,_0x316c73,_0x4d309e,_0xded900,_0x53599c,_0x19b02e;
if(_0x47bc7d=_0x40522b['get'](_0x59a237)){
_0x255dc3['handler']&&(_0x486a20=_0x255dc3,_0x255dc3=_0x486a20['handler'],_0x2cbd99=_0x486a20['selector']);
_0x2cbd99&&_0x25ab3f['find']['matchesSelector'](_0x1e0437,_0x2cbd99);
_0x255dc3['guid']||(_0x255dc3['guid']=_0x25ab3f['guid']++);
(_0x5372fa=_0x47bc7d['events'])||(_0x5372fa=_0x47bc7d['events']={

});
(_0x1def19=_0x47bc7d['handle'])||(_0x1def19=_0x47bc7d['handle']=function(_0x65f93){
return'undefined'!=typeof _0x25ab3f&&_0x25ab3f['event']['triggered']!==_0x65f93['type']?_0x25ab3f['event']['dispatch']['apply'](_0x59a237,arguments):void 0x0;

});
_0x5417ee=(_0x5417ee||'')['match'](_0x43ec14)||[''];
for(_0x47bc7d=_0x5417ee['length'];
_0x47bc7d--;
)_0xd621d2=_0x240e68['exec'](_0x5417ee[_0x47bc7d])||[],_0x53599c=_0x19b02e=_0xd621d2[0x1],_0xd621d2=(_0xd621d2[0x2]||'')['split']('.')['sort'](),_0x53599c&&(_0x4d309e=_0x25ab3f['event']['special'][_0x53599c]||{

},_0x53599c=(_0x2cbd99?_0x4d309e['delegateType']:_0x4d309e['bindType'])||_0x53599c,_0x4d309e=_0x25ab3f['event']['special'][_0x53599c]||{

},_0x316c73=_0x25ab3f['extend']({
'type':_0x53599c,'origType':_0x19b02e,'data':_0x2a3c2e,'handler':_0x255dc3,'guid':_0x255dc3['guid'],'selector':_0x2cbd99,'needsContext':_0x2cbd99&&_0x25ab3f['expr']['match']['needsContext']['test'](_0x2cbd99),'namespace':_0xd621d2['join']('.')
},_0x486a20),(_0xded900=_0x5372fa[_0x53599c])||(_0xded900=_0x5372fa[_0x53599c]=[],_0xded900['delegateCount']=0x0,_0x4d309e['setup']&&!0x1!==_0x4d309e['setup']['call'](_0x59a237,_0x2a3c2e,_0xd621d2,_0x1def19)||_0x59a237['addEventListener']&&_0x59a237['addEventListener'](_0x53599c,_0x1def19)),_0x4d309e['add']&&(_0x4d309e['add']['call'](_0x59a237,_0x316c73),_0x316c73['handler']['guid']||(_0x316c73['handler']['guid']=_0x255dc3['guid'])),_0x2cbd99?_0xded900['splice'](_0xded900['delegateCount']++,0x0,_0x316c73):_0xded900['push'](_0x316c73),_0x25ab3f['event']['global'][_0x53599c]=!0x0);

}
},'remove':function(_0x15d638,_0x5a76ab,_0x359c02,_0x5190e4,_0x41b8d0){
var _0x4e663e,_0x48c35f,_0x40b3fe,_0x43e4b3,_0xdc9c33,_0x3080be,_0x2e3004,_0x157253,_0x51d1a0,_0x51bdb2,_0x351061,_0x1102c7=_0x40522b['hasData'](_0x15d638)&&_0x40522b['get'](_0x15d638);
if(_0x1102c7&&(_0x43e4b3=_0x1102c7['events'])){
_0x5a76ab=(_0x5a76ab||'')['match'](_0x43ec14)||[''];
for(_0xdc9c33=_0x5a76ab['length'];
_0xdc9c33--;
)if(_0x40b3fe=_0x240e68['exec'](_0x5a76ab[_0xdc9c33])||[],_0x51d1a0=_0x351061=_0x40b3fe[0x1],_0x51bdb2=(_0x40b3fe[0x2]||'')['split']('.')['sort'](),_0x51d1a0){
_0x2e3004=_0x25ab3f['event']['special'][_0x51d1a0]||{

};
_0x51d1a0=(_0x5190e4?_0x2e3004['delegateType']:_0x2e3004['bindType'])||_0x51d1a0;
_0x157253=_0x43e4b3[_0x51d1a0]||[];
_0x40b3fe=_0x40b3fe[0x2]&&RegExp('(^|\x5c.)'+_0x51bdb2['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x48c35f=_0x4e663e=_0x157253['length'];
_0x4e663e--;
)_0x3080be=_0x157253[_0x4e663e],!_0x41b8d0&&_0x351061!==_0x3080be['origType']||_0x359c02&&_0x359c02['guid']!==_0x3080be['guid']||_0x40b3fe&&!_0x40b3fe['test'](_0x3080be['namespace'])||_0x5190e4&&_0x5190e4!==_0x3080be['selector']&&('**'!==_0x5190e4||!_0x3080be['selector'])||(_0x157253['splice'](_0x4e663e,0x1),_0x3080be['selector']&&_0x157253['delegateCount']--,_0x2e3004['remove']&&_0x2e3004['remove']['call'](_0x15d638,_0x3080be));
_0x48c35f&&!_0x157253['length']&&(_0x2e3004['teardown']&&!0x1!==_0x2e3004['teardown']['call'](_0x15d638,_0x51bdb2,_0x1102c7['handle'])||_0x25ab3f['removeEvent'](_0x15d638,_0x51d1a0,_0x1102c7['handle']),delete _0x43e4b3[_0x51d1a0]);

}else for(_0x51d1a0 in _0x43e4b3)_0x25ab3f['event']['remove'](_0x15d638,_0x51d1a0+_0x5a76ab[_0xdc9c33],_0x359c02,_0x5190e4,!0x0);
_0x25ab3f['isEmptyObject'](_0x43e4b3)&&_0x40522b['remove'](_0x15d638,'handle\x20events');

}
},'dispatch':function(_0x25902f){
var _0x187ac2=_0x25ab3f['event']['fix'](_0x25902f),_0x1c2297,_0x412db7,_0x28738b,_0x505adb,_0x405098,_0x5a701e,_0x3948f5=Array(arguments['length']);
_0x412db7=(_0x40522b['get'](this,'events')||{

})[_0x187ac2['type']]||[];
var _0x527151=_0x25ab3f['event']['special'][_0x187ac2['type']]||{

};
_0x3948f5[0x0]=_0x187ac2;
for(_0x1c2297=0x1;
_0x1c2297<arguments['length'];
_0x1c2297++)_0x3948f5[_0x1c2297]=arguments[_0x1c2297];
if(_0x187ac2['delegateTarget']=this,!_0x527151['preDispatch']||!0x1!==_0x527151['preDispatch']['call'](this,_0x187ac2)){
_0x5a701e=_0x25ab3f['event']['handlers']['call'](this,_0x187ac2,_0x412db7);
for(_0x1c2297=0x0;
(_0x505adb=_0x5a701e[_0x1c2297++])&&!_0x187ac2['isPropagationStopped']();
){
_0x187ac2['currentTarget']=_0x505adb['elem'];
for(_0x412db7=0x0;
(_0x405098=_0x505adb['handlers'][_0x412db7++])&&!_0x187ac2['isImmediatePropagationStopped']();
)_0x187ac2['rnamespace']&&!_0x187ac2['rnamespace']['test'](_0x405098['namespace'])||(_0x187ac2['handleObj']=_0x405098,_0x187ac2['data']=_0x405098['data'],_0x28738b=((_0x25ab3f['event']['special'][_0x405098['origType']]||{

})['handle']||_0x405098['handler'])['apply'](_0x505adb['elem'],_0x3948f5),void 0x0!==_0x28738b&&!0x1===(_0x187ac2['result']=_0x28738b)&&(_0x187ac2['preventDefault'](),_0x187ac2['stopPropagation']()));

}return _0x527151['postDispatch']&&_0x527151['postDispatch']['call'](this,_0x187ac2),_0x187ac2['result'];

}
},'handlers':function(_0x2a702c,_0xe2b0c3){
var _0x47d988,_0x1f9cd3,_0x54695d,_0x16cd77,_0x57daa8,_0x3771c3=[],_0x124ed0=_0xe2b0c3['delegateCount'],_0x3e2061=_0x2a702c['target'];
if(_0x124ed0&&_0x3e2061['nodeType']&&!('click'===_0x2a702c['type']&&0x1<=_0x2a702c['button']))for(;
_0x3e2061!==this;
_0x3e2061=_0x3e2061['parentNode']||this)if(0x1===_0x3e2061['nodeType']&&('click'!==_0x2a702c['type']||!0x0!==_0x3e2061['disabled'])){
_0x16cd77=[];
_0x57daa8={

};
for(_0x47d988=0x0;
_0x47d988<_0x124ed0;
_0x47d988++)_0x1f9cd3=_0xe2b0c3[_0x47d988],_0x54695d=_0x1f9cd3['selector']+'\x20',void 0x0===_0x57daa8[_0x54695d]&&(_0x57daa8[_0x54695d]=_0x1f9cd3['needsContext']?-0x1<_0x25ab3f(_0x54695d,this)['index'](_0x3e2061):_0x25ab3f['find'](_0x54695d,this,null,[_0x3e2061])['length']),_0x57daa8[_0x54695d]&&_0x16cd77['push'](_0x1f9cd3);
_0x16cd77['length']&&_0x3771c3['push']({
'elem':_0x3e2061,'handlers':_0x16cd77
});

}return _0x3e2061=this,_0x124ed0<_0xe2b0c3['length']&&_0x3771c3['push']({
'elem':_0x3e2061,'handlers':_0xe2b0c3['slice'](_0x124ed0)
}),_0x3771c3;

},'addProp':function(_0x3895c4,_0x5d6b0c){
Object['defineProperty'](_0x25ab3f['Event']['prototype'],_0x3895c4,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x25ab3f['isFunction'](_0x5d6b0c)?function(){
if(this['originalEvent'])return _0x5d6b0c(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x3895c4];

},'set':function(_0x5745c4){
Object['defineProperty'](this,_0x3895c4,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x5745c4
});

}
});

},'fix':function(_0x286b19){
return _0x286b19[_0x25ab3f['expando']]?_0x286b19:new _0x25ab3f['Event'](_0x286b19);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x47aa05()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x47aa05()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x48431c(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x52371c){
return _0x48431c(_0x52371c['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x1dec0f){
void 0x0!==_0x1dec0f['result']&&_0x1dec0f['originalEvent']&&(_0x1dec0f['originalEvent']['returnValue']=_0x1dec0f['result']);

}
}
}
};
_0x25ab3f['removeEvent']=function(_0xaf2a9b,_0x4cb201,_0x646a4b){
_0xaf2a9b['removeEventListener']&&_0xaf2a9b['removeEventListener'](_0x4cb201,_0x646a4b);

};
_0x25ab3f['Event']=function(_0x3a58ef,_0x3b84b3){
return this instanceof _0x25ab3f['Event']?(_0x3a58ef&&_0x3a58ef['type']?(this['originalEvent']=_0x3a58ef,this['type']=_0x3a58ef['type'],this['isDefaultPrevented']=_0x3a58ef['defaultPrevented']||void 0x0===_0x3a58ef['defaultPrevented']&&!0x1===_0x3a58ef['returnValue']?_0x4d6d4b:_0x5937dd,this['target']=_0x3a58ef['target']&&0x3===_0x3a58ef['target']['nodeType']?_0x3a58ef['target']['parentNode']:_0x3a58ef['target'],this['currentTarget']=_0x3a58ef['currentTarget'],this['relatedTarget']=_0x3a58ef['relatedTarget']):this['type']=_0x3a58ef,_0x3b84b3&&_0x25ab3f['extend'](this,_0x3b84b3),this['timeStamp']=_0x3a58ef&&_0x3a58ef['timeStamp']||_0x25ab3f['now'](),void(this[_0x25ab3f['expando']]=!0x0)):new _0x25ab3f['Event'](_0x3a58ef,_0x3b84b3);

};
_0x25ab3f['Event']['prototype']={
'constructor':_0x25ab3f['Event'],'isDefaultPrevented':_0x5937dd,'isPropagationStopped':_0x5937dd,'isImmediatePropagationStopped':_0x5937dd,'isSimulated':!0x1,'preventDefault':function(){
var _0x2edc64=this['originalEvent'];
this['isDefaultPrevented']=_0x4d6d4b;
_0x2edc64&&!this['isSimulated']&&_0x2edc64['preventDefault']();

},'stopPropagation':function(){
var _0x1a2c9b=this['originalEvent'];
this['isPropagationStopped']=_0x4d6d4b;
_0x1a2c9b&&!this['isSimulated']&&_0x1a2c9b['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x372e59=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x4d6d4b;
_0x372e59&&!this['isSimulated']&&_0x372e59['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x25ab3f['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x4dbc7a){
var _0x34f29f=_0x4dbc7a['button'];
return null==_0x4dbc7a['which']&&_0x4257d2['test'](_0x4dbc7a['type'])?null!=_0x4dbc7a['charCode']?_0x4dbc7a['charCode']:_0x4dbc7a['keyCode']:!_0x4dbc7a['which']&&void 0x0!==_0x34f29f&&_0x4308f2['test'](_0x4dbc7a['type'])?0x1&_0x34f29f?0x1:0x2&_0x34f29f?0x3:0x4&_0x34f29f?0x2:0x0:_0x4dbc7a['which'];

}
},_0x25ab3f['event']['addProp']);
_0x25ab3f['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x32852a,_0x13c43e){
_0x25ab3f['event']['special'][_0x32852a]={
'delegateType':_0x13c43e,'bindType':_0x13c43e,'handle':function(_0x1a83f2){
var _0x3c3fc5,_0x7d2afd=_0x1a83f2['relatedTarget'],_0x4a4b6c=_0x1a83f2['handleObj'];
return _0x7d2afd&&(_0x7d2afd===this||_0x25ab3f['contains'](this,_0x7d2afd))||(_0x1a83f2['type']=_0x4a4b6c['origType'],_0x3c3fc5=_0x4a4b6c['handler']['apply'](this,arguments),_0x1a83f2['type']=_0x13c43e),_0x3c3fc5;

}
};

});
_0x25ab3f['fn']['extend']({
'on':function(_0x7fe464,_0x39044b,_0x3a8a88,_0x265f15){
return _0x48f188(this,_0x7fe464,_0x39044b,_0x3a8a88,_0x265f15);

},'one':function(_0x5a9b11,_0x12370e,_0xed10c4,_0x37d337){
return _0x48f188(this,_0x5a9b11,_0x12370e,_0xed10c4,_0x37d337,0x1);

},'off':function(_0x473287,_0x54489e,_0x397db3){
var _0x48817d,_0x5b60db;
if(_0x473287&&_0x473287['preventDefault']&&_0x473287['handleObj'])return _0x48817d=_0x473287['handleObj'],_0x25ab3f(_0x473287['delegateTarget'])['off'](_0x48817d['namespace']?_0x48817d['origType']+'.'+_0x48817d['namespace']:_0x48817d['origType'],_0x48817d['selector'],_0x48817d['handler']),this;
if('object'==typeof _0x473287){
for(_0x5b60db in _0x473287)this['off'](_0x5b60db,_0x54489e,_0x473287[_0x5b60db]);
return this;

}return!0x1!==_0x54489e&&'function'!=typeof _0x54489e||(_0x397db3=_0x54489e,_0x54489e=void 0x0),!0x1===_0x397db3&&(_0x397db3=_0x5937dd),this['each'](function(){
_0x25ab3f['event']['remove'](this,_0x473287,_0x397db3,_0x54489e);

});

}
});
var _0x2b213d=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x326a94=/<script|<style|<link/i,_0x14e85c=/checked\s*(?:[^=]|=\s*.checked.)/i,_0xb3f44e=/^true\/(.*)/,_0x56d126=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x25ab3f['extend']({
'htmlPrefilter':function(_0x1ec85e){
return _0x1ec85e['replace'](_0x2b213d,'<$1></$2>');

},'clone':function(_0x33f8fa,_0x592c87,_0x40b1af){
var _0x51a739,_0x31e16a,_0x5bdaba,_0x5255f5,_0x299653=_0x33f8fa['cloneNode'](!0x0),_0x5dbc29=_0x25ab3f['contains'](_0x33f8fa['ownerDocument'],_0x33f8fa);
if(!_0x313c06['noCloneChecked']&&!(0x1!==_0x33f8fa['nodeType']&&0xb!==_0x33f8fa['nodeType']||_0x25ab3f['isXMLDoc'](_0x33f8fa))){
_0x5255f5=_0x30994c(_0x299653);
_0x5bdaba=_0x30994c(_0x33f8fa);
_0x51a739=0x0;
for(_0x31e16a=_0x5bdaba['length'];
_0x51a739<_0x31e16a;
_0x51a739++){
var _0x2f1fb7=_0x5bdaba[_0x51a739],_0x4f69fb=_0x5255f5[_0x51a739],_0x284337=_0x4f69fb['nodeName']['toLowerCase']();
'input'===_0x284337&&_0x16130e['test'](_0x2f1fb7['type'])?_0x4f69fb['checked']=_0x2f1fb7['checked']:'input'!==_0x284337&&'textarea'!==_0x284337||(_0x4f69fb['defaultValue']=_0x2f1fb7['defaultValue']);

}
}if(_0x592c87)if(_0x40b1af){
_0x5bdaba=_0x5bdaba||_0x30994c(_0x33f8fa);
_0x5255f5=_0x5255f5||_0x30994c(_0x299653);
_0x51a739=0x0;
for(_0x31e16a=_0x5bdaba['length'];
_0x51a739<_0x31e16a;
_0x51a739++)_0x4173a9(_0x5bdaba[_0x51a739],_0x5255f5[_0x51a739]);

}else _0x4173a9(_0x33f8fa,_0x299653);
return _0x5255f5=_0x30994c(_0x299653,'script'),0x0<_0x5255f5['length']&&_0x545b44(_0x5255f5,!_0x5dbc29&&_0x30994c(_0x33f8fa,'script')),_0x299653;

},'cleanData':function(_0x3bdb71){
for(var _0xdf0ba5,_0x48736c,_0x28f458,_0x4c353d=_0x25ab3f['event']['special'],_0x3d0d1a=0x0;
void 0x0!==(_0x48736c=_0x3bdb71[_0x3d0d1a]);
_0x3d0d1a++)if(_0x1f779b(_0x48736c)){
if(_0xdf0ba5=_0x48736c[_0x40522b['expando']]){
if(_0xdf0ba5['events'])for(_0x28f458 in _0xdf0ba5['events'])_0x4c353d[_0x28f458]?_0x25ab3f['event']['remove'](_0x48736c,_0x28f458):_0x25ab3f['removeEvent'](_0x48736c,_0x28f458,_0xdf0ba5['handle']);
_0x48736c[_0x40522b['expando']]=void 0x0;

}_0x48736c[_0x5ec46f['expando']]&&(_0x48736c[_0x5ec46f['expando']]=void 0x0);

}
}
});
_0x25ab3f['fn']['extend']({
'detach':function(_0x4bbc2b){
return _0x4b372d(this,_0x4bbc2b,!0x0);

},'remove':function(_0x3d6a75){
return _0x4b372d(this,_0x3d6a75);

},'text':function(_0x2386f8){
return _0x5692cd(this,function(_0x9077be){
return void 0x0===_0x9077be?_0x25ab3f['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x9077be);

});

},null,_0x2386f8,arguments['length']);

},'append':function(){
return _0x2fadd2(this,arguments,function(_0x262ad7){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x35948b(this,_0x262ad7)['appendChild'](_0x262ad7);

});

},'prepend':function(){
return _0x2fadd2(this,arguments,function(_0x5d48bc){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x14ab48=_0x35948b(this,_0x5d48bc);
_0x14ab48['insertBefore'](_0x5d48bc,_0x14ab48['firstChild']);

}
});

},'before':function(){
return _0x2fadd2(this,arguments,function(_0x3597ab){
this['parentNode']&&this['parentNode']['insertBefore'](_0x3597ab,this);

});

},'after':function(){
return _0x2fadd2(this,arguments,function(_0x1bb934){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1bb934,this['nextSibling']);

});

},'empty':function(){
for(var _0x3781a6,_0x401b82=0x0;
null!=(_0x3781a6=this[_0x401b82]);
_0x401b82++)0x1===_0x3781a6['nodeType']&&(_0x25ab3f['cleanData'](_0x30994c(_0x3781a6,!0x1)),_0x3781a6['textContent']='');
return this;

},'clone':function(_0x3b1deb,_0x3312fa){
return _0x3b1deb=null!=_0x3b1deb&&_0x3b1deb,_0x3312fa=null==_0x3312fa?_0x3b1deb:_0x3312fa,this['map'](function(){
return _0x25ab3f['clone'](this,_0x3b1deb,_0x3312fa);

});

},'html':function(_0x22197b){
return _0x5692cd(this,function(_0x10f0dd){
var _0xf8c91f=this[0x0]||{

},_0x47fb45=0x0,_0x5d8f77=this['length'];
if(void 0x0===_0x10f0dd&&0x1===_0xf8c91f['nodeType'])return _0xf8c91f['innerHTML'];
if('string'==typeof _0x10f0dd&&!_0x326a94['test'](_0x10f0dd)&&!_0x4a575b[(_0x4ccf40['exec'](_0x10f0dd)||['',''])[0x1]['toLowerCase']()]){
_0x10f0dd=_0x25ab3f['htmlPrefilter'](_0x10f0dd);
try{
for(;
_0x47fb45<_0x5d8f77;
_0x47fb45++)_0xf8c91f=this[_0x47fb45]||{

},0x1===_0xf8c91f['nodeType']&&(_0x25ab3f['cleanData'](_0x30994c(_0xf8c91f,!0x1)),_0xf8c91f['innerHTML']=_0x10f0dd);
_0xf8c91f=0x0;

}catch(_0xc6c867){

}
}_0xf8c91f&&this['empty']()['append'](_0x10f0dd);

},null,_0x22197b,arguments['length']);

},'replaceWith':function(){
var _0x294e43=[];
return _0x2fadd2(this,arguments,function(_0x57083f){
var _0x48bea7=this['parentNode'];
0x0>_0x25ab3f['inArray'](this,_0x294e43)&&(_0x25ab3f['cleanData'](_0x30994c(this)),_0x48bea7&&_0x48bea7['replaceChild'](_0x57083f,this));

},_0x294e43);

}
});
_0x25ab3f['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x3e3b9e,_0x463775){
_0x25ab3f['fn'][_0x3e3b9e]=function(_0x256af3){
for(var _0x491ad5=[],_0x57f9e1=_0x25ab3f(_0x256af3),_0x2f5a81=_0x57f9e1['length']-0x1,_0x1224c4=0x0;
_0x1224c4<=_0x2f5a81;
_0x1224c4++)_0x256af3=_0x1224c4===_0x2f5a81?this:this['clone'](!0x0),_0x25ab3f(_0x57f9e1[_0x1224c4])[_0x463775](_0x256af3),_0x46490c['apply'](_0x491ad5,_0x256af3['get']());
return this['pushStack'](_0x491ad5);

};

});
var _0x5a8305=/^margin/,_0x5aa090=RegExp('^('+_0x1e4ca3+')(?!px)[a-z%]+$','i'),_0x1fb33d=function(_0xaadb1f){
var _0x479620=_0xaadb1f['ownerDocument']['defaultView'];
return _0x479620&&_0x479620['opener']||(_0x479620=_0x2e7e19),_0x479620['getComputedStyle'](_0xaadb1f);

},_0x543922=function(){
if(_0x16f026){
_0x16f026['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x16f026['innerHTML']='';
_0x1e0437['appendChild'](_0x11db36);
var _0x516b39=_0x2e7e19['getComputedStyle'](_0x16f026);
_0x446167='1%'!==_0x516b39['top'];
_0x2c2c25='2px'===_0x516b39['marginLeft'];
_0x42a4ca='4px'===_0x516b39['width'];
_0x16f026['style']['marginRight']='50%';
_0x4354ce='4px'===_0x516b39['marginRight'];
_0x1e0437['removeChild'](_0x11db36);
_0x16f026=null;

}
},_0x446167,_0x42a4ca,_0x4354ce,_0x2c2c25,_0x11db36=_0x290b2b['createElement']('div'),_0x16f026=_0x290b2b['createElement']('div');
_0x16f026['style']&&(_0x16f026['style']['backgroundClip']='content-box',_0x16f026['cloneNode'](!0x0)['style']['backgroundClip']='',_0x313c06['clearCloneStyle']='content-box'===_0x16f026['style']['backgroundClip'],_0x11db36['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x11db36['appendChild'](_0x16f026),_0x25ab3f['extend'](_0x313c06,{
'pixelPosition':function(){
return _0x543922(),_0x446167;

},'boxSizingReliable':function(){
return _0x543922(),_0x42a4ca;

},'pixelMarginRight':function(){
return _0x543922(),_0x4354ce;

},'reliableMarginLeft':function(){
return _0x543922(),_0x2c2c25;

}
}));
!0x0;
var _0x1cb1ef=/^(none|table(?!-c[ea]).+)/,_0x4d6be1=/^--/,_0x3a974a={
'position':'absolute','visibility':'hidden','display':'block'
},_0x5ca650={
'letterSpacing':'0','fontWeight':'400'
},_0x4b79d0=['Webkit','Moz','ms'],_0x5cd6f1=_0x290b2b['createElement']('div')['style'];
_0x25ab3f['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x1a5924,_0x4df71f){
if(_0x4df71f){
var _0x508946=_0x4e830a(_0x1a5924,'opacity');
return''===_0x508946?'1':_0x508946;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x13af3b,_0x283764,_0x2f682b,_0x5dbd61){
if(_0x13af3b&&0x3!==_0x13af3b['nodeType']&&0x8!==_0x13af3b['nodeType']&&_0x13af3b['style']){
var _0x1e52c1,_0x171e80,_0x35da8c,_0x250870=_0x25ab3f['camelCase'](_0x283764),_0x17e02e=_0x4d6be1['test'](_0x283764),_0x558a4a=_0x13af3b['style'];
return _0x17e02e||(_0x283764=_0x5989ed(_0x250870)),_0x35da8c=_0x25ab3f['cssHooks'][_0x283764]||_0x25ab3f['cssHooks'][_0x250870],void 0x0===_0x2f682b?_0x35da8c&&'get'in _0x35da8c&&void 0x0!==(_0x1e52c1=_0x35da8c['get'](_0x13af3b,!0x1,_0x5dbd61))?_0x1e52c1:_0x558a4a[_0x283764]:(_0x171e80=typeof _0x2f682b,'string'===_0x171e80&&(_0x1e52c1=_0x469248['exec'](_0x2f682b))&&_0x1e52c1[0x1]&&(_0x2f682b=_0x4adaa7(_0x13af3b,_0x283764,_0x1e52c1),_0x171e80='number'),null!=_0x2f682b&&_0x2f682b===_0x2f682b&&('number'===_0x171e80&&(_0x2f682b+=_0x1e52c1&&_0x1e52c1[0x3]||(_0x25ab3f['cssNumber'][_0x250870]?'':'px')),_0x313c06['clearCloneStyle']||''!==_0x2f682b||0x0!==_0x283764['indexOf']('background')||(_0x558a4a[_0x283764]='inherit'),_0x35da8c&&'set'in _0x35da8c&&void 0x0===(_0x2f682b=_0x35da8c['set'](_0x13af3b,_0x2f682b,_0x5dbd61))||(_0x17e02e?_0x558a4a['setProperty'](_0x283764,_0x2f682b):_0x558a4a[_0x283764]=_0x2f682b)),void 0x0);

}
},'css':function(_0x17b6e6,_0x46a7bc,_0x85dbb9,_0x4f31e8){
var _0x373f26,_0x206c02,_0x12f5df,_0xbccf72=_0x25ab3f['camelCase'](_0x46a7bc);
return _0x4d6be1['test'](_0x46a7bc)||(_0x46a7bc=_0x5989ed(_0xbccf72)),_0x12f5df=_0x25ab3f['cssHooks'][_0x46a7bc]||_0x25ab3f['cssHooks'][_0xbccf72],_0x12f5df&&'get'in _0x12f5df&&(_0x373f26=_0x12f5df['get'](_0x17b6e6,!0x0,_0x85dbb9)),void 0x0===_0x373f26&&(_0x373f26=_0x4e830a(_0x17b6e6,_0x46a7bc,_0x4f31e8)),'normal'===_0x373f26&&_0x46a7bc in _0x5ca650&&(_0x373f26=_0x5ca650[_0x46a7bc]),''===_0x85dbb9||_0x85dbb9?(_0x206c02=parseFloat(_0x373f26),!0x0===_0x85dbb9||isFinite(_0x206c02)?_0x206c02||0x0:_0x373f26):_0x373f26;

}
});
_0x25ab3f['each'](['height','width'],function(_0x42f887,_0x213bba){
_0x25ab3f['cssHooks'][_0x213bba]={
'get':function(_0x27dd4b,_0x577a13,_0x43b464){
if(_0x577a13)return!_0x1cb1ef['test'](_0x25ab3f['css'](_0x27dd4b,'display'))||_0x27dd4b['getClientRects']()['length']&&_0x27dd4b['getBoundingClientRect']()['width']?_0x497a85(_0x27dd4b,_0x213bba,_0x43b464):_0x61522d(_0x27dd4b,_0x3a974a,function(){
return _0x497a85(_0x27dd4b,_0x213bba,_0x43b464);

});

},'set':function(_0x18e8c1,_0x1c2ef8,_0x50ff48){
var _0x54c014,_0x6c052=_0x50ff48&&_0x1fb33d(_0x18e8c1);
_0x50ff48=_0x50ff48&&_0xae7932(_0x18e8c1,_0x213bba,_0x50ff48,'border-box'===_0x25ab3f['css'](_0x18e8c1,'boxSizing',!0x1,_0x6c052),_0x6c052);
return _0x50ff48&&(_0x54c014=_0x469248['exec'](_0x1c2ef8))&&'px'!==(_0x54c014[0x3]||'px')&&(_0x18e8c1['style'][_0x213bba]=_0x1c2ef8,_0x1c2ef8=_0x25ab3f['css'](_0x18e8c1,_0x213bba)),_0x1b42e4(_0x18e8c1,_0x1c2ef8,_0x50ff48);

}
};

});
_0x25ab3f['cssHooks']['marginLeft']=_0x41d1f4(_0x313c06['reliableMarginLeft'],function(_0x69bf99,_0x2d9019){
if(_0x2d9019)return(parseFloat(_0x4e830a(_0x69bf99,'marginLeft'))||_0x69bf99['getBoundingClientRect']()['left']-_0x61522d(_0x69bf99,{
'marginLeft':0x0
},function(){
return _0x69bf99['getBoundingClientRect']()['left'];

}))+'px';

});
_0x25ab3f['each']({
'margin':'','padding':'','border':'Width'
},function(_0x3cde64,_0x3dd9da){
_0x25ab3f['cssHooks'][_0x3cde64+_0x3dd9da]={
'expand':function(_0x191ca7){
var _0x1e5ecf=0x0,_0x5db889={

};
for(_0x191ca7='string'==typeof _0x191ca7?_0x191ca7['split']('\x20'):[_0x191ca7];
0x4>_0x1e5ecf;
_0x1e5ecf++)_0x5db889[_0x3cde64+_0x35c91a[_0x1e5ecf]+_0x3dd9da]=_0x191ca7[_0x1e5ecf]||_0x191ca7[_0x1e5ecf-0x2]||_0x191ca7[0x0];
return _0x5db889;

}
};
_0x5a8305['test'](_0x3cde64)||(_0x25ab3f['cssHooks'][_0x3cde64+_0x3dd9da]['set']=_0x1b42e4);

});
_0x25ab3f['fn']['extend']({
'css':function(_0x293325,_0x5e395a){
return _0x5692cd(this,function(_0x56692e,_0x27feab,_0x51424a){
var _0x53f5ef,_0x2a3ddd={

},_0x2d7e88=0x0;
if(Array['isArray'](_0x27feab)){
_0x51424a=_0x1fb33d(_0x56692e);
for(_0x53f5ef=_0x27feab['length'];
_0x2d7e88<_0x53f5ef;
_0x2d7e88++)_0x2a3ddd[_0x27feab[_0x2d7e88]]=_0x25ab3f['css'](_0x56692e,_0x27feab[_0x2d7e88],!0x1,_0x51424a);
return _0x2a3ddd;

}return void 0x0!==_0x51424a?_0x25ab3f['style'](_0x56692e,_0x27feab,_0x51424a):_0x25ab3f['css'](_0x56692e,_0x27feab);

},_0x293325,_0x5e395a,0x1<arguments['length']);

}
});
_0x25ab3f['Tween']=_0x403f5d;
_0x403f5d['prototype']={
'constructor':_0x403f5d,'init':function(_0x3d193b,_0x4a4bd5,_0x4da14e,_0x1429b4,_0x4c1a54,_0x16b9c0){
this['elem']=_0x3d193b;
this['prop']=_0x4da14e;
this['easing']=_0x4c1a54||_0x25ab3f['easing']['_default'];
this['options']=_0x4a4bd5;
this['start']=this['now']=this['cur']();
this['end']=_0x1429b4;
this['unit']=_0x16b9c0||(_0x25ab3f['cssNumber'][_0x4da14e]?'':'px');

},'cur':function(){
var _0x3b9d34=_0x403f5d['propHooks'][this['prop']];
return _0x3b9d34&&_0x3b9d34['get']?_0x3b9d34['get'](this):_0x403f5d['propHooks']['_default']['get'](this);

},'run':function(_0x358309){
var _0x26ad96,_0x11fb56=_0x403f5d['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x26ad96=_0x25ab3f['easing'][this['easing']](_0x358309,this['options']['duration']*_0x358309,0x0,0x1,this['options']['duration']):this['pos']=_0x26ad96=_0x358309,this['now']=(this['end']-this['start'])*_0x26ad96+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x11fb56&&_0x11fb56['set']?_0x11fb56['set'](this):_0x403f5d['propHooks']['_default']['set'](this),this;

}
};
_0x403f5d['prototype']['init']['prototype']=_0x403f5d['prototype'];
_0x403f5d['propHooks']={
'_default':{
'get':function(_0x4d40c9){
var _0x4495d4;
return 0x1!==_0x4d40c9['elem']['nodeType']||null!=_0x4d40c9['elem'][_0x4d40c9['prop']]&&null==_0x4d40c9['elem']['style'][_0x4d40c9['prop']]?_0x4d40c9['elem'][_0x4d40c9['prop']]:(_0x4495d4=_0x25ab3f['css'](_0x4d40c9['elem'],_0x4d40c9['prop'],''),_0x4495d4&&'auto'!==_0x4495d4?_0x4495d4:0x0);

},'set':function(_0x59618e){
_0x25ab3f['fx']['step'][_0x59618e['prop']]?_0x25ab3f['fx']['step'][_0x59618e['prop']](_0x59618e):0x1!==_0x59618e['elem']['nodeType']||null==_0x59618e['elem']['style'][_0x25ab3f['cssProps'][_0x59618e['prop']]]&&!_0x25ab3f['cssHooks'][_0x59618e['prop']]?_0x59618e['elem'][_0x59618e['prop']]=_0x59618e['now']:_0x25ab3f['style'](_0x59618e['elem'],_0x59618e['prop'],_0x59618e['now']+_0x59618e['unit']);

}
}
};
_0x403f5d['propHooks']['scrollTop']=_0x403f5d['propHooks']['scrollLeft']={
'set':function(_0x470dcc){
_0x470dcc['elem']['nodeType']&&_0x470dcc['elem']['parentNode']&&(_0x470dcc['elem'][_0x470dcc['prop']]=_0x470dcc['now']);

}
};
_0x25ab3f['easing']={
'linear':function(_0x2614ad){
return _0x2614ad;

},'swing':function(_0x1f2d2d){
return 0.5-Math['cos'](_0x1f2d2d*Math['PI'])/0x2;

},'_default':'swing'
};
_0x25ab3f['fx']=_0x403f5d['prototype']['init'];
_0x25ab3f['fx']['step']={

};
var _0x424691,_0x587b25,_0x1a6ad0=/^(?:toggle|show|hide)$/,_0x2c11be=/queueHooks$/;
_0x25ab3f['Animation']=_0x25ab3f['extend'](_0x52fc48,{
'tweeners':{
'*':[function(_0x49f667,_0x4a5466){
var _0x2353c2=this['createTween'](_0x49f667,_0x4a5466);
return _0x4adaa7(_0x2353c2['elem'],_0x49f667,_0x469248['exec'](_0x4a5466),_0x2353c2),_0x2353c2;

}]
},'tweener':function(_0x4f8db7,_0x5c864f){
_0x25ab3f['isFunction'](_0x4f8db7)?(_0x5c864f=_0x4f8db7,_0x4f8db7=['*']):_0x4f8db7=_0x4f8db7['match'](_0x43ec14);
for(var _0x2ddc4f,_0x951d1a=0x0,_0x455093=_0x4f8db7['length'];
_0x951d1a<_0x455093;
_0x951d1a++)_0x2ddc4f=_0x4f8db7[_0x951d1a],_0x52fc48['tweeners'][_0x2ddc4f]=_0x52fc48['tweeners'][_0x2ddc4f]||[],_0x52fc48['tweeners'][_0x2ddc4f]['unshift'](_0x5c864f);

},'prefilters':[function(_0xd2666f,_0x3eecf1,_0x248f01){
var _0x208438,_0x266a68,_0x254517,_0x571c93,_0x4cbeeb,_0x453cb8,_0x535eab,_0x254175,_0xdffccf='width'in _0x3eecf1||'height'in _0x3eecf1,_0x28dfc2=this,_0x42820a={

},_0x240c70=_0xd2666f['style'],_0x2c0154=_0xd2666f['nodeType']&&_0x5720db(_0xd2666f),_0x436e47=_0x40522b['get'](_0xd2666f,'fxshow');
_0x248f01['queue']||(_0x571c93=_0x25ab3f['_queueHooks'](_0xd2666f,'fx'),null==_0x571c93['unqueued']&&(_0x571c93['unqueued']=0x0,_0x4cbeeb=_0x571c93['empty']['fire'],_0x571c93['empty']['fire']=function(){
_0x571c93['unqueued']||_0x4cbeeb();

}),_0x571c93['unqueued']++,_0x28dfc2['always'](function(){
_0x28dfc2['always'](function(){
_0x571c93['unqueued']--;
_0x25ab3f['queue'](_0xd2666f,'fx')['length']||_0x571c93['empty']['fire']();

});

}));
for(_0x208438 in _0x3eecf1)if(_0x266a68=_0x3eecf1[_0x208438],_0x1a6ad0['test'](_0x266a68)){
if(delete _0x3eecf1[_0x208438],_0x254517=_0x254517||'toggle'===_0x266a68,_0x266a68===(_0x2c0154?'hide':'show')){
if('show'!==_0x266a68||!_0x436e47||void 0x0===_0x436e47[_0x208438])continue;
_0x2c0154=!0x0;

}_0x42820a[_0x208438]=_0x436e47&&_0x436e47[_0x208438]||_0x25ab3f['style'](_0xd2666f,_0x208438);

}if(_0x453cb8=!_0x25ab3f['isEmptyObject'](_0x3eecf1),_0x453cb8||!_0x25ab3f['isEmptyObject'](_0x42820a))for(_0x208438 in(_0xdffccf&&0x1===_0xd2666f['nodeType']&&(_0x248f01['overflow']=[_0x240c70['overflow'],_0x240c70['overflowX'],_0x240c70['overflowY']],_0x535eab=_0x436e47&&_0x436e47['display'],null==_0x535eab&&(_0x535eab=_0x40522b['get'](_0xd2666f,'display')),_0x254175=_0x25ab3f['css'](_0xd2666f,'display'),'none'===_0x254175&&(_0x535eab?_0x254175=_0x535eab:(_0x3a1a90([_0xd2666f],!0x0),_0x535eab=_0xd2666f['style']['display']||_0x535eab,_0x254175=_0x25ab3f['css'](_0xd2666f,'display'),_0x3a1a90([_0xd2666f]))),('inline'===_0x254175||'inline-block'===_0x254175&&null!=_0x535eab)&&'none'===_0x25ab3f['css'](_0xd2666f,'float')&&(_0x453cb8||(_0x28dfc2['done'](function(){
_0x240c70['display']=_0x535eab;

}),null==_0x535eab&&(_0x254175=_0x240c70['display'],_0x535eab='none'===_0x254175?'':_0x254175)),_0x240c70['display']='inline-block')),_0x248f01['overflow']&&(_0x240c70['overflow']='hidden',_0x28dfc2['always'](function(){
_0x240c70['overflow']=_0x248f01['overflow'][0x0];
_0x240c70['overflowX']=_0x248f01['overflow'][0x1];
_0x240c70['overflowY']=_0x248f01['overflow'][0x2];

})),_0x453cb8=!0x1,_0x42820a))_0x453cb8||(_0x436e47?'hidden'in _0x436e47&&(_0x2c0154=_0x436e47['hidden']):_0x436e47=_0x40522b['access'](_0xd2666f,'fxshow',{
'display':_0x535eab
}),_0x254517&&(_0x436e47['hidden']=!_0x2c0154),_0x2c0154&&_0x3a1a90([_0xd2666f],!0x0),_0x28dfc2['done'](function(){
_0x2c0154||_0x3a1a90([_0xd2666f]);
_0x40522b['remove'](_0xd2666f,'fxshow');
for(_0x208438 in _0x42820a)_0x25ab3f['style'](_0xd2666f,_0x208438,_0x42820a[_0x208438]);

})),_0x453cb8=_0x1bbd1d(_0x2c0154?_0x436e47[_0x208438]:0x0,_0x208438,_0x28dfc2),_0x208438 in _0x436e47||(_0x436e47[_0x208438]=_0x453cb8['start'],_0x2c0154&&(_0x453cb8['end']=_0x453cb8['start'],_0x453cb8['start']=0x0));

}],'prefilter':function(_0x1dfd6f,_0x5ce1af){
_0x5ce1af?_0x52fc48['prefilters']['unshift'](_0x1dfd6f):_0x52fc48['prefilters']['push'](_0x1dfd6f);

}
});
_0x25ab3f['speed']=function(_0x29a19d,_0x4222d1,_0x4e36e8){
var _0x2e891e=_0x29a19d&&'object'==typeof _0x29a19d?_0x25ab3f['extend']({

},_0x29a19d):{
'complete':_0x4e36e8||!_0x4e36e8&&_0x4222d1||_0x25ab3f['isFunction'](_0x29a19d)&&_0x29a19d,'duration':_0x29a19d,'easing':_0x4e36e8&&_0x4222d1||_0x4222d1&&!_0x25ab3f['isFunction'](_0x4222d1)&&_0x4222d1
};
return _0x25ab3f['fx']['off']?_0x2e891e['duration']=0x0:'number'!=typeof _0x2e891e['duration']&&(_0x2e891e['duration']in _0x25ab3f['fx']['speeds']?_0x2e891e['duration']=_0x25ab3f['fx']['speeds'][_0x2e891e['duration']]:_0x2e891e['duration']=_0x25ab3f['fx']['speeds']['_default']),null!=_0x2e891e['queue']&&!0x0!==_0x2e891e['queue']||(_0x2e891e['queue']='fx'),_0x2e891e['old']=_0x2e891e['complete'],_0x2e891e['complete']=function(){
_0x25ab3f['isFunction'](_0x2e891e['old'])&&_0x2e891e['old']['call'](this);
_0x2e891e['queue']&&_0x25ab3f['dequeue'](this,_0x2e891e['queue']);

},_0x2e891e;

};
_0x25ab3f['fn']['extend']({
'fadeTo':function(_0x7b93a6,_0x1fa28a,_0x1dc8fc,_0x13d437){
return this['filter'](_0x5720db)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x1fa28a
},_0x7b93a6,_0x1dc8fc,_0x13d437);

},'animate':function(_0x4514b1,_0x5760b8,_0x4fe438,_0x422d52){
var _0x58d1be=_0x25ab3f['isEmptyObject'](_0x4514b1),_0x2fe74c=_0x25ab3f['speed'](_0x5760b8,_0x4fe438,_0x422d52);
_0x5760b8=function(){
var _0x16ff5c=_0x52fc48(this,_0x25ab3f['extend']({

},_0x4514b1),_0x2fe74c);
(_0x58d1be||_0x40522b['get'](this,'finish'))&&_0x16ff5c['stop'](!0x0);

};
return _0x5760b8['finish']=_0x5760b8,_0x58d1be||!0x1===_0x2fe74c['queue']?this['each'](_0x5760b8):this['queue'](_0x2fe74c['queue'],_0x5760b8);

},'stop':function(_0x3371a4,_0x26929b,_0x541c1a){
var _0x57d9d0=function(_0x2ca1ca){
var _0x194413=_0x2ca1ca['stop'];
delete _0x2ca1ca['stop'];
_0x194413(_0x541c1a);

};
return'string'!=typeof _0x3371a4&&(_0x541c1a=_0x26929b,_0x26929b=_0x3371a4,_0x3371a4=void 0x0),_0x26929b&&!0x1!==_0x3371a4&&this['queue'](_0x3371a4||'fx',[]),this['each'](function(){
var _0x1ccdb6=!0x0,_0x545d3a=null!=_0x3371a4&&_0x3371a4+'queueHooks',_0x3881b0=_0x25ab3f['timers'],_0x325b47=_0x40522b['get'](this);
if(_0x545d3a)_0x325b47[_0x545d3a]&&_0x325b47[_0x545d3a]['stop']&&_0x57d9d0(_0x325b47[_0x545d3a]);
else for(_0x545d3a in _0x325b47)_0x325b47[_0x545d3a]&&_0x325b47[_0x545d3a]['stop']&&_0x2c11be['test'](_0x545d3a)&&_0x57d9d0(_0x325b47[_0x545d3a]);
for(_0x545d3a=_0x3881b0['length'];
_0x545d3a--;
)_0x3881b0[_0x545d3a]['elem']!==this||null!=_0x3371a4&&_0x3881b0[_0x545d3a]['queue']!==_0x3371a4||(_0x3881b0[_0x545d3a]['anim']['stop'](_0x541c1a),_0x1ccdb6=!0x1,_0x3881b0['splice'](_0x545d3a,0x1));
!_0x1ccdb6&&_0x541c1a||_0x25ab3f['dequeue'](this,_0x3371a4);

});

},'finish':function(_0x120fb0){
return!0x1!==_0x120fb0&&(_0x120fb0=_0x120fb0||'fx'),this['each'](function(){
var _0x25338f,_0x4f8c6f=_0x40522b['get'](this),_0x41494f=_0x4f8c6f[_0x120fb0+'queue'];
_0x25338f=_0x4f8c6f[_0x120fb0+'queueHooks'];
var _0x30c415=_0x25ab3f['timers'],_0x1be8b8=_0x41494f?_0x41494f['length']:0x0;
_0x4f8c6f['finish']=!0x0;
_0x25ab3f['queue'](this,_0x120fb0,[]);
_0x25338f&&_0x25338f['stop']&&_0x25338f['stop']['call'](this,!0x0);
for(_0x25338f=_0x30c415['length'];
_0x25338f--;
)_0x30c415[_0x25338f]['elem']===this&&_0x30c415[_0x25338f]['queue']===_0x120fb0&&(_0x30c415[_0x25338f]['anim']['stop'](!0x0),_0x30c415['splice'](_0x25338f,0x1));
for(_0x25338f=0x0;
_0x25338f<_0x1be8b8;
_0x25338f++)_0x41494f[_0x25338f]&&_0x41494f[_0x25338f]['finish']&&_0x41494f[_0x25338f]['finish']['call'](this);
delete _0x4f8c6f['finish'];

});

}
});
_0x25ab3f['each'](['toggle','show','hide'],function(_0x4c2046,_0x354e64){
var _0x45b8b7=_0x25ab3f['fn'][_0x354e64];
_0x25ab3f['fn'][_0x354e64]=function(_0x24787c,_0x33d26f,_0x450743){
return null==_0x24787c||'boolean'==typeof _0x24787c?_0x45b8b7['apply'](this,arguments):this['animate'](_0x44e616(_0x354e64,!0x0),_0x24787c,_0x33d26f,_0x450743);

};

});
_0x25ab3f['each']({
'slideDown':_0x44e616('show'),'slideUp':_0x44e616('hide'),'slideToggle':_0x44e616('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x22bb6b,_0x387a91){
_0x25ab3f['fn'][_0x22bb6b]=function(_0x135509,_0x529480,_0x3e10da){
return this['animate'](_0x387a91,_0x135509,_0x529480,_0x3e10da);

};

});
_0x25ab3f['timers']=[];
_0x25ab3f['fx']['tick']=function(){
var _0x237e0e,_0x24fe48=0x0,_0x62b585=_0x25ab3f['timers'];
for(_0x424691=_0x25ab3f['now']();
_0x24fe48<_0x62b585['length'];
_0x24fe48++)_0x237e0e=_0x62b585[_0x24fe48],_0x237e0e()||_0x62b585[_0x24fe48]!==_0x237e0e||_0x62b585['splice'](_0x24fe48--,0x1);
_0x62b585['length']||_0x25ab3f['fx']['stop']();
_0x424691=void 0x0;

};
_0x25ab3f['fx']['timer']=function(_0x2869d7){
_0x25ab3f['timers']['push'](_0x2869d7);
_0x25ab3f['fx']['start']();

};
_0x25ab3f['fx']['interval']=0xd;
_0x25ab3f['fx']['start']=function(){
_0x587b25||(_0x587b25=!0x0,_0x3cc347());

};
_0x25ab3f['fx']['stop']=function(){
_0x587b25=null;

};
_0x25ab3f['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x25ab3f['fn']['delay']=function(_0x45aab7,_0x560345){
return _0x45aab7=_0x25ab3f['fx']?_0x25ab3f['fx']['speeds'][_0x45aab7]||_0x45aab7:_0x45aab7,_0x560345=_0x560345||'fx',this['queue'](_0x560345,function(_0x1af29a,_0xf2532a){
var _0x4144eb=_0x2e7e19['setTimeout'](_0x1af29a,_0x45aab7);
_0xf2532a['stop']=function(){
_0x2e7e19['clearTimeout'](_0x4144eb);

};

});

};
var _0x491fbe=_0x290b2b['createElement']('input'),_0x52d7d6=_0x290b2b['createElement']('select')['appendChild'](_0x290b2b['createElement']('option'));
_0x491fbe['type']='checkbox';
_0x313c06['checkOn']=''!==_0x491fbe['value'];
_0x313c06['optSelected']=_0x52d7d6['selected'];
_0x491fbe=_0x290b2b['createElement']('input');
_0x491fbe['value']='t';
_0x491fbe['type']='radio';
_0x313c06['radioValue']='t'===_0x491fbe['value'];
var _0x24d37f,_0x3cc0d1=_0x25ab3f['expr']['attrHandle'];
_0x25ab3f['fn']['extend']({
'attr':function(_0x3c88a1,_0xffe4af){
return _0x5692cd(this,_0x25ab3f['attr'],_0x3c88a1,_0xffe4af,0x1<arguments['length']);

},'removeAttr':function(_0x1ff359){
return this['each'](function(){
_0x25ab3f['removeAttr'](this,_0x1ff359);

});

}
});
_0x25ab3f['extend']({
'attr':function(_0x48bca1,_0x4c8294,_0x338fe5){
var _0x2c3a08,_0x1cb75f,_0x392c57=_0x48bca1['nodeType'];
if(0x3!==_0x392c57&&0x8!==_0x392c57&&0x2!==_0x392c57)return'undefined'==typeof _0x48bca1['getAttribute']?_0x25ab3f['prop'](_0x48bca1,_0x4c8294,_0x338fe5):(0x1===_0x392c57&&_0x25ab3f['isXMLDoc'](_0x48bca1)||(_0x1cb75f=_0x25ab3f['attrHooks'][_0x4c8294['toLowerCase']()]||(_0x25ab3f['expr']['match']['bool']['test'](_0x4c8294)?_0x24d37f:void 0x0)),void 0x0!==_0x338fe5?null===_0x338fe5?void _0x25ab3f['removeAttr'](_0x48bca1,_0x4c8294):_0x1cb75f&&'set'in _0x1cb75f&&void 0x0!==(_0x2c3a08=_0x1cb75f['set'](_0x48bca1,_0x338fe5,_0x4c8294))?_0x2c3a08:(_0x48bca1['setAttribute'](_0x4c8294,_0x338fe5+''),_0x338fe5):_0x1cb75f&&'get'in _0x1cb75f&&null!==(_0x2c3a08=_0x1cb75f['get'](_0x48bca1,_0x4c8294))?_0x2c3a08:(_0x2c3a08=_0x25ab3f['find']['attr'](_0x48bca1,_0x4c8294),null==_0x2c3a08?void 0x0:_0x2c3a08));

},'attrHooks':{
'type':{
'set':function(_0x49c3a6,_0x454f20){
if(!_0x313c06['radioValue']&&'radio'===_0x454f20&&_0x48431c(_0x49c3a6,'input')){
var _0x38edd9=_0x49c3a6['value'];
return _0x49c3a6['setAttribute']('type',_0x454f20),_0x38edd9&&(_0x49c3a6['value']=_0x38edd9),_0x454f20;

}
}
}
},'removeAttr':function(_0x546121,_0x5d2627){
var _0x23efbd,_0x10e71d=0x0,_0x3a06ef=_0x5d2627&&_0x5d2627['match'](_0x43ec14);
if(_0x3a06ef&&0x1===_0x546121['nodeType'])for(;
_0x23efbd=_0x3a06ef[_0x10e71d++];
)_0x546121['removeAttribute'](_0x23efbd);

}
});
_0x24d37f={
'set':function(_0xf5f680,_0x5c3383,_0x3fc8f7){
return!0x1===_0x5c3383?_0x25ab3f['removeAttr'](_0xf5f680,_0x3fc8f7):_0xf5f680['setAttribute'](_0x3fc8f7,_0x3fc8f7),_0x3fc8f7;

}
};
_0x25ab3f['each'](_0x25ab3f['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x5cd19f,_0x1db31c){
var _0x508ab0=_0x3cc0d1[_0x1db31c]||_0x25ab3f['find']['attr'];
_0x3cc0d1[_0x1db31c]=function(_0x1ed918,_0x22d7cf,_0x5d3011){
var _0x3a57e0,_0x3b4c1e,_0x185c23=_0x22d7cf['toLowerCase']();
return _0x5d3011||(_0x3b4c1e=_0x3cc0d1[_0x185c23],_0x3cc0d1[_0x185c23]=_0x3a57e0,_0x3a57e0=null!=_0x508ab0(_0x1ed918,_0x22d7cf,_0x5d3011)?_0x185c23:null,_0x3cc0d1[_0x185c23]=_0x3b4c1e),_0x3a57e0;

};

});
var _0x35807a=/^(?:input|select|textarea|button)$/i,_0x34a3cb=/^(?:a|area)$/i;
_0x25ab3f['fn']['extend']({
'prop':function(_0x51ecc2,_0x57e5d9){
return _0x5692cd(this,_0x25ab3f['prop'],_0x51ecc2,_0x57e5d9,0x1<arguments['length']);

},'removeProp':function(_0x2ae71f){
return this['each'](function(){
delete this[_0x25ab3f['propFix'][_0x2ae71f]||_0x2ae71f];

});

}
});
_0x25ab3f['extend']({
'prop':function(_0xe096f4,_0x27e758,_0x36217d){
var _0x4451f3,_0xfa8b1e,_0x1a8bb5=_0xe096f4['nodeType'];
if(0x3!==_0x1a8bb5&&0x8!==_0x1a8bb5&&0x2!==_0x1a8bb5)return 0x1===_0x1a8bb5&&_0x25ab3f['isXMLDoc'](_0xe096f4)||(_0x27e758=_0x25ab3f['propFix'][_0x27e758]||_0x27e758,_0xfa8b1e=_0x25ab3f['propHooks'][_0x27e758]),void 0x0!==_0x36217d?_0xfa8b1e&&'set'in _0xfa8b1e&&void 0x0!==(_0x4451f3=_0xfa8b1e['set'](_0xe096f4,_0x36217d,_0x27e758))?_0x4451f3:_0xe096f4[_0x27e758]=_0x36217d:_0xfa8b1e&&'get'in _0xfa8b1e&&null!==(_0x4451f3=_0xfa8b1e['get'](_0xe096f4,_0x27e758))?_0x4451f3:_0xe096f4[_0x27e758];

},'propHooks':{
'tabIndex':{
'get':function(_0x390304){
var _0xfa73c2=_0x25ab3f['find']['attr'](_0x390304,'tabindex');
return _0xfa73c2?parseInt(_0xfa73c2,0xa):_0x35807a['test'](_0x390304['nodeName'])||_0x34a3cb['test'](_0x390304['nodeName'])&&_0x390304['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x313c06['optSelected']||(_0x25ab3f['propHooks']['selected']={
'get':function(_0x33e79a){
_0x33e79a=_0x33e79a['parentNode'];
return _0x33e79a&&_0x33e79a['parentNode']&&_0x33e79a['parentNode']['selectedIndex'],null;

},'set':function(_0x1b6b7f){
_0x1b6b7f=_0x1b6b7f['parentNode'];
_0x1b6b7f&&(_0x1b6b7f['selectedIndex'],_0x1b6b7f['parentNode']&&_0x1b6b7f['parentNode']['selectedIndex']);

}
});
_0x25ab3f['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x25ab3f['propFix'][this['toLowerCase']()]=this;

});
_0x25ab3f['fn']['extend']({
'addClass':function(_0x82f4ae){
var _0x36416f,_0x141f0c,_0x1aa59a,_0x5b2d35,_0x5856d0,_0xc368f2,_0x22e675=0x0;
if(_0x25ab3f['isFunction'](_0x82f4ae))return this['each'](function(_0x596e54){
_0x25ab3f(this)['addClass'](_0x82f4ae['call'](this,_0x596e54,_0x57e954(this)));

});
if('string'==typeof _0x82f4ae&&_0x82f4ae)for(_0x36416f=_0x82f4ae['match'](_0x43ec14)||[];
_0x141f0c=this[_0x22e675++];
)if(_0x5b2d35=_0x57e954(_0x141f0c),_0x1aa59a=0x1===_0x141f0c['nodeType']&&'\x20'+_0x24af11(_0x5b2d35)+'\x20'){
for(_0xc368f2=0x0;
_0x5856d0=_0x36416f[_0xc368f2++];
)0x0>_0x1aa59a['indexOf']('\x20'+_0x5856d0+'\x20')&&(_0x1aa59a+=_0x5856d0+'\x20');
_0x1aa59a=_0x24af11(_0x1aa59a);
_0x5b2d35!==_0x1aa59a&&_0x141f0c['setAttribute']('class',_0x1aa59a);

}return this;

},'removeClass':function(_0x3cfd31){
var _0x2d7a84,_0x482abe,_0x10a738,_0x1dbc18,_0xe2dcbf,_0x584b9c,_0x1cffb3=0x0;
if(_0x25ab3f['isFunction'](_0x3cfd31))return this['each'](function(_0x557bd4){
_0x25ab3f(this)['removeClass'](_0x3cfd31['call'](this,_0x557bd4,_0x57e954(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3cfd31&&_0x3cfd31)for(_0x2d7a84=_0x3cfd31['match'](_0x43ec14)||[];
_0x482abe=this[_0x1cffb3++];
)if(_0x1dbc18=_0x57e954(_0x482abe),_0x10a738=0x1===_0x482abe['nodeType']&&'\x20'+_0x24af11(_0x1dbc18)+'\x20'){
for(_0x584b9c=0x0;
_0xe2dcbf=_0x2d7a84[_0x584b9c++];
)for(;
-0x1<_0x10a738['indexOf']('\x20'+_0xe2dcbf+'\x20');
)_0x10a738=_0x10a738['replace']('\x20'+_0xe2dcbf+'\x20','\x20');
_0x10a738=_0x24af11(_0x10a738);
_0x1dbc18!==_0x10a738&&_0x482abe['setAttribute']('class',_0x10a738);

}return this;

},'toggleClass':function(_0x1ef2de,_0x8fc19e){
var _0x3543fc=typeof _0x1ef2de;
return'boolean'==typeof _0x8fc19e&&'string'===_0x3543fc?_0x8fc19e?this['addClass'](_0x1ef2de):this['removeClass'](_0x1ef2de):_0x25ab3f['isFunction'](_0x1ef2de)?this['each'](function(_0x1d583e){
_0x25ab3f(this)['toggleClass'](_0x1ef2de['call'](this,_0x1d583e,_0x57e954(this),_0x8fc19e),_0x8fc19e);

}):this['each'](function(){
var _0x239f43,_0x3c8b3a,_0x1f1789,_0x33428b;
if('string'===_0x3543fc){
_0x3c8b3a=0x0;
_0x1f1789=_0x25ab3f(this);
for(_0x33428b=_0x1ef2de['match'](_0x43ec14)||[];
_0x239f43=_0x33428b[_0x3c8b3a++];
)_0x1f1789['hasClass'](_0x239f43)?_0x1f1789['removeClass'](_0x239f43):_0x1f1789['addClass'](_0x239f43);

}else void 0x0!==_0x1ef2de&&'boolean'!==_0x3543fc||(_0x239f43=_0x57e954(this),_0x239f43&&_0x40522b['set'](this,'__className__',_0x239f43),this['setAttribute']&&this['setAttribute']('class',_0x239f43||!0x1===_0x1ef2de?'':_0x40522b['get'](this,'__className__')||''));

});

},'hasClass':function(_0xfd302d){
var _0x273d5e,_0x12bd55=0x0;
for(_0xfd302d='\x20'+_0xfd302d+'\x20';
_0x273d5e=this[_0x12bd55++];
)if(0x1===_0x273d5e['nodeType']&&-0x1<('\x20'+_0x24af11(_0x57e954(_0x273d5e))+'\x20')['indexOf'](_0xfd302d))return!0x0;
return!0x1;

}
});
var _0xa1d16=/\r/g;
_0x25ab3f['fn']['extend']({
'val':function(_0x4afd89){
var _0x23dbc2,_0x183436,_0x79ce9a,_0x30d50d=this[0x0];
if(arguments['length'])return _0x79ce9a=_0x25ab3f['isFunction'](_0x4afd89),this['each'](function(_0x35faec){
var _0x12e3ce;
0x1===this['nodeType']&&(_0x12e3ce=_0x79ce9a?_0x4afd89['call'](this,_0x35faec,_0x25ab3f(this)['val']()):_0x4afd89,null==_0x12e3ce?_0x12e3ce='':'number'==typeof _0x12e3ce?_0x12e3ce+='':Array['isArray'](_0x12e3ce)&&(_0x12e3ce=_0x25ab3f['map'](_0x12e3ce,function(_0x1a6778){
return null==_0x1a6778?'':_0x1a6778+'';

})),_0x23dbc2=_0x25ab3f['valHooks'][this['type']]||_0x25ab3f['valHooks'][this['nodeName']['toLowerCase']()],_0x23dbc2&&'set'in _0x23dbc2&&void 0x0!==_0x23dbc2['set'](this,_0x12e3ce,'value')||(this['value']=_0x12e3ce));

});
if(_0x30d50d)return _0x23dbc2=_0x25ab3f['valHooks'][_0x30d50d['type']]||_0x25ab3f['valHooks'][_0x30d50d['nodeName']['toLowerCase']()],_0x23dbc2&&'get'in _0x23dbc2&&void 0x0!==(_0x183436=_0x23dbc2['get'](_0x30d50d,'value'))?_0x183436:(_0x183436=_0x30d50d['value'],'string'==typeof _0x183436?_0x183436['replace'](_0xa1d16,''):null==_0x183436?'':_0x183436);

}
});
_0x25ab3f['extend']({
'valHooks':{
'option':{
'get':function(_0x25a8ee){
var _0x34439e=_0x25ab3f['find']['attr'](_0x25a8ee,'value');
return null!=_0x34439e?_0x34439e:_0x24af11(_0x25ab3f['text'](_0x25a8ee));

}
},'select':{
'get':function(_0x2a2604){
var _0x5c6be1,_0x48d455,_0x2a22fd=_0x2a2604['options'],_0x25c4a7=_0x2a2604['selectedIndex'],_0x2160b7='select-one'===_0x2a2604['type'],_0x29e300=_0x2160b7?null:[],_0x7522dd=_0x2160b7?_0x25c4a7+0x1:_0x2a22fd['length'];
for(_0x48d455=0x0>_0x25c4a7?_0x7522dd:_0x2160b7?_0x25c4a7:0x0;
_0x48d455<_0x7522dd;
_0x48d455++)if(_0x5c6be1=_0x2a22fd[_0x48d455],(_0x5c6be1['selected']||_0x48d455===_0x25c4a7)&&!_0x5c6be1['disabled']&&(!_0x5c6be1['parentNode']['disabled']||!_0x48431c(_0x5c6be1['parentNode'],'optgroup'))){
if(_0x2a2604=_0x25ab3f(_0x5c6be1)['val'](),_0x2160b7)return _0x2a2604;
_0x29e300['push'](_0x2a2604);

}return _0x29e300;

},'set':function(_0x3c9c09,_0x54f658){
for(var _0x295ac5,_0x4940f7,_0x5f372b=_0x3c9c09['options'],_0x5a7d30=_0x25ab3f['makeArray'](_0x54f658),_0x3b2105=_0x5f372b['length'];
_0x3b2105--;
)_0x4940f7=_0x5f372b[_0x3b2105],(_0x4940f7['selected']=-0x1<_0x25ab3f['inArray'](_0x25ab3f['valHooks']['option']['get'](_0x4940f7),_0x5a7d30))&&(_0x295ac5=!0x0);
return _0x295ac5||(_0x3c9c09['selectedIndex']=-0x1),_0x5a7d30;

}
}
}
});
_0x25ab3f['each'](['radio','checkbox'],function(){
_0x25ab3f['valHooks'][this]={
'set':function(_0x2c2ba7,_0x2afe23){
if(Array['isArray'](_0x2afe23))return _0x2c2ba7['checked']=-0x1<_0x25ab3f['inArray'](_0x25ab3f(_0x2c2ba7)['val'](),_0x2afe23);

}
};
_0x313c06['checkOn']||(_0x25ab3f['valHooks'][this]['get']=function(_0x510ac4){
return null===_0x510ac4['getAttribute']('value')?'on':_0x510ac4['value'];

});

});
var _0x14b05f=/^(?:focusinfocus|focusoutblur)$/;
_0x25ab3f['extend'](_0x25ab3f['event'],{
'trigger':function(_0x4a34f9,_0x2db0d7,_0x30346d,_0x4f31b8){
var _0xce042c,_0x135cb7,_0x2add7a,_0x597733,_0x289a0f,_0x125be0,_0x186524,_0x21d134=[_0x30346d||_0x290b2b],_0x5cc21b=_0x23e963['call'](_0x4a34f9,'type')?_0x4a34f9['type']:_0x4a34f9;
_0xce042c=_0x23e963['call'](_0x4a34f9,'namespace')?_0x4a34f9['namespace']['split']('.'):[];
if(_0x135cb7=_0x2add7a=_0x30346d=_0x30346d||_0x290b2b,0x3!==_0x30346d['nodeType']&&0x8!==_0x30346d['nodeType']&&!_0x14b05f['test'](_0x5cc21b+_0x25ab3f['event']['triggered'])&&(-0x1<_0x5cc21b['indexOf']('.')&&(_0xce042c=_0x5cc21b['split']('.'),_0x5cc21b=_0xce042c['shift'](),_0xce042c['sort']()),_0x289a0f=0x0>_0x5cc21b['indexOf'](':')&&'on'+_0x5cc21b,_0x4a34f9=_0x4a34f9[_0x25ab3f['expando']]?_0x4a34f9:new _0x25ab3f['Event'](_0x5cc21b,'object'==typeof _0x4a34f9&&_0x4a34f9),_0x4a34f9['isTrigger']=_0x4f31b8?0x2:0x3,_0x4a34f9['namespace']=_0xce042c['join']('.'),_0x4a34f9['rnamespace']=_0x4a34f9['namespace']?RegExp('(^|\x5c.)'+_0xce042c['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x4a34f9['result']=void 0x0,_0x4a34f9['target']||(_0x4a34f9['target']=_0x30346d),_0x2db0d7=null==_0x2db0d7?[_0x4a34f9]:_0x25ab3f['makeArray'](_0x2db0d7,[_0x4a34f9]),_0x186524=_0x25ab3f['event']['special'][_0x5cc21b]||{

},_0x4f31b8||!_0x186524['trigger']||!0x1!==_0x186524['trigger']['apply'](_0x30346d,_0x2db0d7))){
if(!_0x4f31b8&&!_0x186524['noBubble']&&!_0x25ab3f['isWindow'](_0x30346d)){
_0x597733=_0x186524['delegateType']||_0x5cc21b;
for(_0x14b05f['test'](_0x597733+_0x5cc21b)||(_0x135cb7=_0x135cb7['parentNode']);
_0x135cb7;
_0x135cb7=_0x135cb7['parentNode'])_0x21d134['push'](_0x135cb7),_0x2add7a=_0x135cb7;
_0x2add7a===(_0x30346d['ownerDocument']||_0x290b2b)&&_0x21d134['push'](_0x2add7a['defaultView']||_0x2add7a['parentWindow']||_0x2e7e19);

}for(_0xce042c=0x0;
(_0x135cb7=_0x21d134[_0xce042c++])&&!_0x4a34f9['isPropagationStopped']();
)_0x4a34f9['type']=0x1<_0xce042c?_0x597733:_0x186524['bindType']||_0x5cc21b,(_0x125be0=(_0x40522b['get'](_0x135cb7,'events')||{

})[_0x4a34f9['type']]&&_0x40522b['get'](_0x135cb7,'handle'))&&_0x125be0['apply'](_0x135cb7,_0x2db0d7),(_0x125be0=_0x289a0f&&_0x135cb7[_0x289a0f])&&_0x125be0['apply']&&_0x1f779b(_0x135cb7)&&(_0x4a34f9['result']=_0x125be0['apply'](_0x135cb7,_0x2db0d7),!0x1===_0x4a34f9['result']&&_0x4a34f9['preventDefault']());
return _0x4a34f9['type']=_0x5cc21b,_0x4f31b8||_0x4a34f9['isDefaultPrevented']()||_0x186524['_default']&&!0x1!==_0x186524['_default']['apply'](_0x21d134['pop'](),_0x2db0d7)||!_0x1f779b(_0x30346d)||_0x289a0f&&_0x25ab3f['isFunction'](_0x30346d[_0x5cc21b])&&!_0x25ab3f['isWindow'](_0x30346d)&&(_0x2add7a=_0x30346d[_0x289a0f],_0x2add7a&&(_0x30346d[_0x289a0f]=null),_0x25ab3f['event']['triggered']=_0x5cc21b,_0x30346d[_0x5cc21b](),_0x25ab3f['event']['triggered']=void 0x0,_0x2add7a&&(_0x30346d[_0x289a0f]=_0x2add7a)),_0x4a34f9['result'];

}
},'simulate':function(_0x4ddb76,_0x215582,_0x252317){
_0x4ddb76=_0x25ab3f['extend'](new _0x25ab3f['Event'](),_0x252317,{
'type':_0x4ddb76,'isSimulated':!0x0
});
_0x25ab3f['event']['trigger'](_0x4ddb76,null,_0x215582);

}
});
_0x25ab3f['fn']['extend']({
'trigger':function(_0x47e2f5,_0x12a329){
return this['each'](function(){
_0x25ab3f['event']['trigger'](_0x47e2f5,_0x12a329,this);

});

},'triggerHandler':function(_0x454628,_0x2ecbfb){
var _0x149449=this[0x0];
if(_0x149449)return _0x25ab3f['event']['trigger'](_0x454628,_0x2ecbfb,_0x149449,!0x0);

}
});
_0x25ab3f['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x53ec5b,_0x13fa24){
_0x25ab3f['fn'][_0x13fa24]=function(_0x26da97,_0x5b36d5){
return 0x0<arguments['length']?this['on'](_0x13fa24,null,_0x26da97,_0x5b36d5):this['trigger'](_0x13fa24);

};

});
_0x25ab3f['fn']['extend']({
'hover':function(_0x464fd9,_0x29fa73){
return this['mouseenter'](_0x464fd9)['mouseleave'](_0x29fa73||_0x464fd9);

}
});
_0x313c06['focusin']='onfocusin'in _0x2e7e19;
_0x313c06['focusin']||_0x25ab3f['each']({
'focus':'focusin','blur':'focusout'
},function(_0x26bb1e,_0x4f86be){
var _0x154dd5=function(_0x50dc44){
_0x25ab3f['event']['simulate'](_0x4f86be,_0x50dc44['target'],_0x25ab3f['event']['fix'](_0x50dc44));

};
_0x25ab3f['event']['special'][_0x4f86be]={
'setup':function(){
var _0x816e33=this['ownerDocument']||this,_0x1cffad=_0x40522b['access'](_0x816e33,_0x4f86be);
_0x1cffad||_0x816e33['addEventListener'](_0x26bb1e,_0x154dd5,!0x0);
_0x40522b['access'](_0x816e33,_0x4f86be,(_0x1cffad||0x0)+0x1);

},'teardown':function(){
var _0x3406bc=this['ownerDocument']||this,_0xc52817=_0x40522b['access'](_0x3406bc,_0x4f86be)-0x1;
_0xc52817?_0x40522b['access'](_0x3406bc,_0x4f86be,_0xc52817):(_0x3406bc['removeEventListener'](_0x26bb1e,_0x154dd5,!0x0),_0x40522b['remove'](_0x3406bc,_0x4f86be));

}
};

});
var _0x342b2d=_0x2e7e19['location'],_0xa4f94e=_0x25ab3f['now'](),_0x4225b9=/\?/;
_0x25ab3f['parseXML']=function(_0x2e56b7){
var _0x574044;
if(!_0x2e56b7||'string'!=typeof _0x2e56b7)return null;
try{
_0x574044=new _0x2e7e19['DOMParser']()['parseFromString'](_0x2e56b7,'text/xml');

}catch(_0x1860e8){
_0x574044=void 0x0;

}return _0x574044&&!_0x574044['getElementsByTagName']('parsererror')['length']||_0x25ab3f['error']('Invalid\x20XML:\x20'+_0x2e56b7),_0x574044;

};
var _0x11c11b=/\[\]$/,_0x119737=/\r?\n/g,_0x247baf=/^(?:submit|button|image|reset|file)$/i,_0x52b787=/^(?:input|select|textarea|keygen)/i;
_0x25ab3f['param']=function(_0x5657f0,_0x1e5b58){
var _0x21a6e9,_0x8b945=[],_0x583068=function(_0x45e94c,_0x261371){
var _0x4fc1d8=_0x25ab3f['isFunction'](_0x261371)?_0x261371():_0x261371;
_0x8b945[_0x8b945['length']]=encodeURIComponent(_0x45e94c)+'='+encodeURIComponent(null==_0x4fc1d8?'':_0x4fc1d8);

};
if(Array['isArray'](_0x5657f0)||_0x5657f0['jquery']&&!_0x25ab3f['isPlainObject'](_0x5657f0))_0x25ab3f['each'](_0x5657f0,function(){
_0x583068(this['name'],this['value']);

});
else for(_0x21a6e9 in _0x5657f0)_0x13e8f0(_0x21a6e9,_0x5657f0[_0x21a6e9],_0x1e5b58,_0x583068);
return _0x8b945['join']('&');

};
_0x25ab3f['fn']['extend']({
'serialize':function(){
return _0x25ab3f['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x4d266f=_0x25ab3f['prop'](this,'elements');
return _0x4d266f?_0x25ab3f['makeArray'](_0x4d266f):this;

})['filter'](function(){
var _0x325983=this['type'];
return this['name']&&!_0x25ab3f(this)['is'](':disabled')&&_0x52b787['test'](this['nodeName'])&&!_0x247baf['test'](_0x325983)&&(this['checked']||!_0x16130e['test'](_0x325983));

})['map'](function(_0x22ffb4,_0x51b184){
var _0x49c2ec=_0x25ab3f(this)['val']();
return null==_0x49c2ec?null:Array['isArray'](_0x49c2ec)?_0x25ab3f['map'](_0x49c2ec,function(_0xfe24b0){
return{
'name':_0x51b184['name'],'value':_0xfe24b0['replace'](_0x119737,'\x0d\x0a')
};

}):{
'name':_0x51b184['name'],'value':_0x49c2ec['replace'](_0x119737,'\x0d\x0a')
};

})['get']();

}
});
var _0x4e365c=/%20/g,_0x565a33=/#.*$/,_0x24f483=/([?&])_=[^&]*/,_0x33bf7f=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x347ec5=/^(?:GET|HEAD)$/,_0x47dd2a=/^\/\//,_0xaf1326={

},_0x2e3d67={

},_0x3599d0='*/'['concat']('*'),_0x497896=_0x290b2b['createElement']('a');
_0x497896['href']=_0x342b2d['href'];
_0x25ab3f['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x342b2d['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x342b2d['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x3599d0,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x25ab3f['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x47b9ae,_0x18d6e4){
return _0x18d6e4?_0x39b903(_0x39b903(_0x47b9ae,_0x25ab3f['ajaxSettings']),_0x18d6e4):_0x39b903(_0x25ab3f['ajaxSettings'],_0x47b9ae);

},'ajaxPrefilter':_0x1b7886(_0xaf1326),'ajaxTransport':_0x1b7886(_0x2e3d67),'ajax':function(_0x33fca7,_0x3aa0ca){
function _0x1a888c(_0x27549b,_0x4673bf,_0x483a57,_0x4b5d76){
var _0x3efeee,_0x5b9254,_0x3aa260,_0x2460e5,_0x16d6dd=_0x4673bf;
if(!_0x3548bc){
_0x3548bc=!0x0;
_0x431f20&&_0x2e7e19['clearTimeout'](_0x431f20);
_0x4ea60e=void 0x0;
_0x5c63c6=_0x4b5d76||'';
_0x1bb9be['readyState']=0x0<_0x27549b?0x4:0x0;
_0x4b5d76=0xc8<=_0x27549b&&0x12c>_0x27549b||0x130===_0x27549b;
if(_0x483a57){
_0x3aa260=_0x200f08;
for(var _0x1bd2de=_0x1bb9be,_0x3f2ada,_0x14ca64,_0x33d24c,_0xf6c543,_0x17c59f=_0x3aa260['contents'],_0x523462=_0x3aa260['dataTypes'];
'*'===_0x523462[0x0];
)_0x523462['shift'](),void 0x0===_0x3f2ada&&(_0x3f2ada=_0x3aa260['mimeType']||_0x1bd2de['getResponseHeader']('Content-Type'));
if(_0x3f2ada)for(_0x14ca64 in _0x17c59f)if(_0x17c59f[_0x14ca64]&&_0x17c59f[_0x14ca64]['test'](_0x3f2ada)){
_0x523462['unshift'](_0x14ca64);
break;

}if(_0x523462[0x0]in _0x483a57)_0x33d24c=_0x523462[0x0];
else{
for(_0x14ca64 in _0x483a57){
if(!_0x523462[0x0]||_0x3aa260['converters'][_0x14ca64+'\x20'+_0x523462[0x0]]){
_0x33d24c=_0x14ca64;
break;

}_0xf6c543||(_0xf6c543=_0x14ca64);

}_0x33d24c=_0x33d24c||_0xf6c543;

}_0x3aa260=_0x483a57=_0x33d24c?(_0x33d24c!==_0x523462[0x0]&&_0x523462['unshift'](_0x33d24c),_0x483a57[_0x33d24c]):void 0x0;

}var _0x1fdfec;
_0x323f50:{
_0x483a57=_0x200f08;
_0x3f2ada=_0x3aa260;
_0x14ca64=_0x1bb9be;
_0x33d24c=_0x4b5d76;
var _0x49c147,_0x34a1ab,_0x36dd91;
_0x3aa260={

};
_0x1bd2de=_0x483a57['dataTypes']['slice']();
if(_0x1bd2de[0x1])for(_0x49c147 in _0x483a57['converters'])_0x3aa260[_0x49c147['toLowerCase']()]=_0x483a57['converters'][_0x49c147];
for(_0xf6c543=_0x1bd2de['shift']();
_0xf6c543;
)if(_0x483a57['responseFields'][_0xf6c543]&&(_0x14ca64[_0x483a57['responseFields'][_0xf6c543]]=_0x3f2ada),!_0x36dd91&&_0x33d24c&&_0x483a57['dataFilter']&&(_0x3f2ada=_0x483a57['dataFilter'](_0x3f2ada,_0x483a57['dataType'])),_0x36dd91=_0xf6c543,_0xf6c543=_0x1bd2de['shift']())if('*'===_0xf6c543)_0xf6c543=_0x36dd91;
else if('*'!==_0x36dd91&&_0x36dd91!==_0xf6c543){
if(_0x49c147=_0x3aa260[_0x36dd91+'\x20'+_0xf6c543]||_0x3aa260['*\x20'+_0xf6c543],!_0x49c147)for(_0x1fdfec in _0x3aa260)if(_0x34a1ab=_0x1fdfec['split']('\x20'),_0x34a1ab[0x1]===_0xf6c543&&(_0x49c147=_0x3aa260[_0x36dd91+'\x20'+_0x34a1ab[0x0]]||_0x3aa260['*\x20'+_0x34a1ab[0x0]])){
!0x0===_0x49c147?_0x49c147=_0x3aa260[_0x1fdfec]:!0x0!==_0x3aa260[_0x1fdfec]&&(_0xf6c543=_0x34a1ab[0x0],_0x1bd2de['unshift'](_0x34a1ab[0x1]));
break;

}if(!0x0!==_0x49c147)if(_0x49c147&&_0x483a57['throws'])_0x3f2ada=_0x49c147(_0x3f2ada);
else try{
_0x3f2ada=_0x49c147(_0x3f2ada);

}catch(_0x5eae09){
_0x1fdfec={
'state':'parsererror','error':_0x49c147?_0x5eae09:'No\x20conversion\x20from\x20'+_0x36dd91+'\x20to\x20'+_0xf6c543
};
break _0x323f50;

}
}_0x1fdfec={
'state':'success','data':_0x3f2ada
};

}_0x3aa260=_0x1fdfec;
_0x4b5d76?(_0x200f08['ifModified']&&(_0x2460e5=_0x1bb9be['getResponseHeader']('Last-Modified'),_0x2460e5&&(_0x25ab3f['lastModified'][_0x110f20]=_0x2460e5),_0x2460e5=_0x1bb9be['getResponseHeader']('etag'),_0x2460e5&&(_0x25ab3f['etag'][_0x110f20]=_0x2460e5)),0xcc===_0x27549b||'HEAD'===_0x200f08['type']?_0x16d6dd='nocontent':0x130===_0x27549b?_0x16d6dd='notmodified':(_0x16d6dd=_0x3aa260['state'],_0x3efeee=_0x3aa260['data'],_0x5b9254=_0x3aa260['error'],_0x4b5d76=!_0x5b9254)):(_0x5b9254=_0x16d6dd,!_0x27549b&&_0x16d6dd||(_0x16d6dd='error',0x0>_0x27549b&&(_0x27549b=0x0)));
_0x1bb9be['status']=_0x27549b;
_0x1bb9be['statusText']=(_0x4673bf||_0x16d6dd)+'';
_0x4b5d76?_0x386f90['resolveWith'](_0x35082e,[_0x3efeee,_0x16d6dd,_0x1bb9be]):_0x386f90['rejectWith'](_0x35082e,[_0x1bb9be,_0x16d6dd,_0x5b9254]);
_0x1bb9be['statusCode'](_0x2cda24);
_0x2cda24=void 0x0;
_0x5abdce&&_0x2dddc7['trigger'](_0x4b5d76?'ajaxSuccess':'ajaxError',[_0x1bb9be,_0x200f08,_0x4b5d76?_0x3efeee:_0x5b9254]);
_0x16ae55['fireWith'](_0x35082e,[_0x1bb9be,_0x16d6dd]);
_0x5abdce&&(_0x2dddc7['trigger']('ajaxComplete',[_0x1bb9be,_0x200f08]),--_0x25ab3f['active']||_0x25ab3f['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x33fca7&&(_0x3aa0ca=_0x33fca7,_0x33fca7=void 0x0);
_0x3aa0ca=_0x3aa0ca||{

};
var _0x4ea60e,_0x110f20,_0x5c63c6,_0x21d341,_0x431f20,_0x378700,_0x3548bc,_0x5abdce,_0x383699,_0x30f190,_0x200f08=_0x25ab3f['ajaxSetup']({

},_0x3aa0ca),_0x35082e=_0x200f08['context']||_0x200f08,_0x2dddc7=_0x200f08['context']&&(_0x35082e['nodeType']||_0x35082e['jquery'])?_0x25ab3f(_0x35082e):_0x25ab3f['event'],_0x386f90=_0x25ab3f['Deferred'](),_0x16ae55=_0x25ab3f['Callbacks']('once\x20memory'),_0x2cda24=_0x200f08['statusCode']||{

},_0x1e4a85={

},_0x57e222={

},_0x15d39f='canceled',_0x1bb9be={
'readyState':0x0,'getResponseHeader':function(_0x3116a9){
var _0x1bdf91;
if(_0x3548bc){
if(!_0x21d341)for(_0x21d341={

};
_0x1bdf91=_0x33bf7f['exec'](_0x5c63c6);
)_0x21d341[_0x1bdf91[0x1]['toLowerCase']()]=_0x1bdf91[0x2];
_0x1bdf91=_0x21d341[_0x3116a9['toLowerCase']()];

}return null==_0x1bdf91?null:_0x1bdf91;

},'getAllResponseHeaders':function(){
return _0x3548bc?_0x5c63c6:null;

},'setRequestHeader':function(_0x2e34b0,_0x355078){
return null==_0x3548bc&&(_0x2e34b0=_0x57e222[_0x2e34b0['toLowerCase']()]=_0x57e222[_0x2e34b0['toLowerCase']()]||_0x2e34b0,_0x1e4a85[_0x2e34b0]=_0x355078),this;

},'overrideMimeType':function(_0x5c40db){
return null==_0x3548bc&&(_0x200f08['mimeType']=_0x5c40db),this;

},'statusCode':function(_0x5425e5){
var _0xde0f95;
if(_0x5425e5)if(_0x3548bc)_0x1bb9be['always'](_0x5425e5[_0x1bb9be['status']]);
else for(_0xde0f95 in _0x5425e5)_0x2cda24[_0xde0f95]=[_0x2cda24[_0xde0f95],_0x5425e5[_0xde0f95]];
return this;

},'abort':function(_0x5e463d){
_0x5e463d=_0x5e463d||_0x15d39f;
return _0x4ea60e&&_0x4ea60e['abort'](_0x5e463d),_0x1a888c(0x0,_0x5e463d),this;

}
};
if(_0x386f90['promise'](_0x1bb9be),_0x200f08['url']=((_0x33fca7||_0x200f08['url']||_0x342b2d['href'])+'')['replace'](_0x47dd2a,_0x342b2d['protocol']+'//'),_0x200f08['type']=_0x3aa0ca['method']||_0x3aa0ca['type']||_0x200f08['method']||_0x200f08['type'],_0x200f08['dataTypes']=(_0x200f08['dataType']||'*')['toLowerCase']()['match'](_0x43ec14)||[''],null==_0x200f08['crossDomain']){
_0x378700=_0x290b2b['createElement']('a');
try{
_0x378700['href']=_0x200f08['url'],_0x378700['href']=_0x378700['href'],_0x200f08['crossDomain']=_0x497896['protocol']+'//'+_0x497896['host']!=_0x378700['protocol']+'//'+_0x378700['host'];

}catch(_0x22ecc3){
_0x200f08['crossDomain']=!0x0;

}
}if(_0x200f08['data']&&_0x200f08['processData']&&'string'!=typeof _0x200f08['data']&&(_0x200f08['data']=_0x25ab3f['param'](_0x200f08['data'],_0x200f08['traditional'])),_0x455b49(_0xaf1326,_0x200f08,_0x3aa0ca,_0x1bb9be),_0x3548bc)return _0x1bb9be;
(_0x5abdce=_0x25ab3f['event']&&_0x200f08['global'])&&0x0===_0x25ab3f['active']++&&_0x25ab3f['event']['trigger']('ajaxStart');
_0x200f08['type']=_0x200f08['type']['toUpperCase']();
_0x200f08['hasContent']=!_0x347ec5['test'](_0x200f08['type']);
_0x110f20=_0x200f08['url']['replace'](_0x565a33,'');
_0x200f08['hasContent']?_0x200f08['data']&&_0x200f08['processData']&&0x0===(_0x200f08['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x200f08['data']=_0x200f08['data']['replace'](_0x4e365c,'+')):(_0x30f190=_0x200f08['url']['slice'](_0x110f20['length']),_0x200f08['data']&&(_0x110f20+=(_0x4225b9['test'](_0x110f20)?'&':'?')+_0x200f08['data'],delete _0x200f08['data']),!0x1===_0x200f08['cache']&&(_0x110f20=_0x110f20['replace'](_0x24f483,'$1'),_0x30f190=(_0x4225b9['test'](_0x110f20)?'&':'?')+'_='+_0xa4f94e++ +_0x30f190),_0x200f08['url']=_0x110f20+_0x30f190);
_0x200f08['ifModified']&&(_0x25ab3f['lastModified'][_0x110f20]&&_0x1bb9be['setRequestHeader']('If-Modified-Since',_0x25ab3f['lastModified'][_0x110f20]),_0x25ab3f['etag'][_0x110f20]&&_0x1bb9be['setRequestHeader']('If-None-Match',_0x25ab3f['etag'][_0x110f20]));
(_0x200f08['data']&&_0x200f08['hasContent']&&!0x1!==_0x200f08['contentType']||_0x3aa0ca['contentType'])&&_0x1bb9be['setRequestHeader']('Content-Type',_0x200f08['contentType']);
_0x1bb9be['setRequestHeader']('Accept',_0x200f08['dataTypes'][0x0]&&_0x200f08['accepts'][_0x200f08['dataTypes'][0x0]]?_0x200f08['accepts'][_0x200f08['dataTypes'][0x0]]+('*'!==_0x200f08['dataTypes'][0x0]?',\x20'+_0x3599d0+';
\x20q=0.01':''):_0x200f08['accepts']['*']);
for(_0x383699 in _0x200f08['headers'])_0x1bb9be['setRequestHeader'](_0x383699,_0x200f08['headers'][_0x383699]);
if(_0x200f08['beforeSend']&&(!0x1===_0x200f08['beforeSend']['call'](_0x35082e,_0x1bb9be,_0x200f08)||_0x3548bc))return _0x1bb9be['abort']();
if(_0x15d39f='abort',_0x16ae55['add'](_0x200f08['complete']),_0x1bb9be['done'](_0x200f08['success']),_0x1bb9be['fail'](_0x200f08['error']),_0x4ea60e=_0x455b49(_0x2e3d67,_0x200f08,_0x3aa0ca,_0x1bb9be)){
if(_0x1bb9be['readyState']=0x1,_0x5abdce&&_0x2dddc7['trigger']('ajaxSend',[_0x1bb9be,_0x200f08]),_0x3548bc)return _0x1bb9be;
_0x200f08['async']&&0x0<_0x200f08['timeout']&&(_0x431f20=_0x2e7e19['setTimeout'](function(){
_0x1bb9be['abort']('timeout');

},_0x200f08['timeout']));
try{
_0x3548bc=!0x1,_0x4ea60e['send'](_0x1e4a85,_0x1a888c);

}catch(_0x3f52c9){
if(_0x3548bc)throw _0x3f52c9;
_0x1a888c(-0x1,_0x3f52c9);

}
}else _0x1a888c(-0x1,'No\x20Transport');
return _0x1bb9be;

},'getJSON':function(_0x2d4286,_0x8b0a23,_0x322315){
return _0x25ab3f['get'](_0x2d4286,_0x8b0a23,_0x322315,'json');

},'getScript':function(_0x4b32b2,_0xaf4d1a){
return _0x25ab3f['get'](_0x4b32b2,void 0x0,_0xaf4d1a,'script');

}
});
_0x25ab3f['each'](['get','post'],function(_0x292ce4,_0x157ecf){
_0x25ab3f[_0x157ecf]=function(_0x245e52,_0x3dca98,_0x340702,_0x1779e9){
return _0x25ab3f['isFunction'](_0x3dca98)&&(_0x1779e9=_0x1779e9||_0x340702,_0x340702=_0x3dca98,_0x3dca98=void 0x0),_0x25ab3f['ajax'](_0x25ab3f['extend']({
'url':_0x245e52,'type':_0x157ecf,'dataType':_0x1779e9,'data':_0x3dca98,'success':_0x340702
},_0x25ab3f['isPlainObject'](_0x245e52)&&_0x245e52));

};

});
_0x25ab3f['_evalUrl']=function(_0x2e3a6a){
return _0x25ab3f['ajax']({
'url':_0x2e3a6a,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x25ab3f['fn']['extend']({
'wrapAll':function(_0x20cf0d){
var _0x1b6577;
return this[0x0]&&(_0x25ab3f['isFunction'](_0x20cf0d)&&(_0x20cf0d=_0x20cf0d['call'](this[0x0])),_0x1b6577=_0x25ab3f(_0x20cf0d,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1b6577['insertBefore'](this[0x0]),_0x1b6577['map'](function(){
for(var _0x6cc13f=this;
_0x6cc13f['firstElementChild'];
)_0x6cc13f=_0x6cc13f['firstElementChild'];
return _0x6cc13f;

})['append'](this)),this;

},'wrapInner':function(_0x33c461){
return _0x25ab3f['isFunction'](_0x33c461)?this['each'](function(_0x43ab73){
_0x25ab3f(this)['wrapInner'](_0x33c461['call'](this,_0x43ab73));

}):this['each'](function(){
var _0x39f452=_0x25ab3f(this),_0x3c2ddb=_0x39f452['contents']();
_0x3c2ddb['length']?_0x3c2ddb['wrapAll'](_0x33c461):_0x39f452['append'](_0x33c461);

});

},'wrap':function(_0x25b8a6){
var _0x2694a7=_0x25ab3f['isFunction'](_0x25b8a6);
return this['each'](function(_0x2e9bdf){
_0x25ab3f(this)['wrapAll'](_0x2694a7?_0x25b8a6['call'](this,_0x2e9bdf):_0x25b8a6);

});

},'unwrap':function(_0xdebe9b){
return this['parent'](_0xdebe9b)['not']('body')['each'](function(){
_0x25ab3f(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x25ab3f['expr']['pseudos']['hidden']=function(_0x381ac8){
return!_0x25ab3f['expr']['pseudos']['visible'](_0x381ac8);

};
_0x25ab3f['expr']['pseudos']['visible']=function(_0xe9baf2){
return!(!_0xe9baf2['offsetWidth']&&!_0xe9baf2['offsetHeight']&&!_0xe9baf2['getClientRects']()['length']);

};
_0x25ab3f['ajaxSettings']['xhr']=function(){
try{
return new _0x2e7e19['XMLHttpRequest']();

}catch(_0x5a58ba){

}
};
var _0x4fee25={
'0':0xc8,1223:0xcc
},_0x2cb7b0=_0x25ab3f['ajaxSettings']['xhr']();
_0x313c06['cors']=!!_0x2cb7b0&&'withCredentials'in _0x2cb7b0;
_0x313c06['ajax']=_0x2cb7b0=!!_0x2cb7b0;
_0x25ab3f['ajaxTransport'](function(_0x205bf7){
var _0x3cb9b3,_0x52c4ee;
if(_0x313c06['cors']||_0x2cb7b0&&!_0x205bf7['crossDomain'])return{
'send':function(_0x143db4,_0x324036){
var _0x258016,_0x200b8b=_0x205bf7['xhr']();
if(_0x200b8b['open'](_0x205bf7['type'],_0x205bf7['url'],_0x205bf7['async'],_0x205bf7['username'],_0x205bf7['password']),_0x205bf7['xhrFields'])for(_0x258016 in _0x205bf7['xhrFields'])_0x200b8b[_0x258016]=_0x205bf7['xhrFields'][_0x258016];
_0x205bf7['mimeType']&&_0x200b8b['overrideMimeType']&&_0x200b8b['overrideMimeType'](_0x205bf7['mimeType']);
_0x205bf7['crossDomain']||_0x143db4['X-Requested-With']||(_0x143db4['X-Requested-With']='XMLHttpRequest');
for(_0x258016 in _0x143db4)_0x200b8b['setRequestHeader'](_0x258016,_0x143db4[_0x258016]);
_0x3cb9b3=function(_0x552da7){
return function(){
_0x3cb9b3&&(_0x3cb9b3=_0x52c4ee=_0x200b8b['onload']=_0x200b8b['onerror']=_0x200b8b['onabort']=_0x200b8b['onreadystatechange']=null,'abort'===_0x552da7?_0x200b8b['abort']():'error'===_0x552da7?'number'!=typeof _0x200b8b['status']?_0x324036(0x0,'error'):_0x324036(_0x200b8b['status'],_0x200b8b['statusText']):_0x324036(_0x4fee25[_0x200b8b['status']]||_0x200b8b['status'],_0x200b8b['statusText'],'text'!==(_0x200b8b['responseType']||'text')||'string'!=typeof _0x200b8b['responseText']?{
'binary':_0x200b8b['response']
}:{
'text':_0x200b8b['responseText']
},_0x200b8b['getAllResponseHeaders']()));

};

};
_0x200b8b['onload']=_0x3cb9b3();
_0x52c4ee=_0x200b8b['onerror']=_0x3cb9b3('error');
void 0x0!==_0x200b8b['onabort']?_0x200b8b['onabort']=_0x52c4ee:_0x200b8b['onreadystatechange']=function(){
0x4===_0x200b8b['readyState']&&_0x2e7e19['setTimeout'](function(){
_0x3cb9b3&&_0x52c4ee();

});

};
_0x3cb9b3=_0x3cb9b3('abort');
try{
_0x200b8b['send'](_0x205bf7['hasContent']&&_0x205bf7['data']||null);

}catch(_0x4fced1){
if(_0x3cb9b3)throw _0x4fced1;

}
},'abort':function(){
_0x3cb9b3&&_0x3cb9b3();

}
};

});
_0x25ab3f['ajaxPrefilter'](function(_0x2b35ce){
_0x2b35ce['crossDomain']&&(_0x2b35ce['contents']['script']=!0x1);

});
_0x25ab3f['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x825ad4){
return _0x25ab3f['globalEval'](_0x825ad4),_0x825ad4;

}
}
});
_0x25ab3f['ajaxPrefilter']('script',function(_0x5c7a59){
void 0x0===_0x5c7a59['cache']&&(_0x5c7a59['cache']=!0x1);
_0x5c7a59['crossDomain']&&(_0x5c7a59['type']='GET');

});
_0x25ab3f['ajaxTransport']('script',function(_0x3cee50){
if(_0x3cee50['crossDomain']){
var _0x473410,_0x309ae0;
return{
'send':function(_0x21c69d,_0x2d6128){
_0x473410=_0x25ab3f('<script>')['prop']({
'charset':_0x3cee50['scriptCharset'],'src':_0x3cee50['url']
})['on']('load\x20error',_0x309ae0=function(_0x2cd22e){
_0x473410['remove']();
_0x309ae0=null;
_0x2cd22e&&_0x2d6128('error'===_0x2cd22e['type']?0x194:0xc8,_0x2cd22e['type']);

});
_0x290b2b['head']['appendChild'](_0x473410[0x0]);

},'abort':function(){
_0x309ae0&&_0x309ae0();

}
};

}
});
var _0x2d2520=[],_0x75e0ba=/(=)\?(?=&|$)|\?\?/;
_0x25ab3f['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x51829f=_0x2d2520['pop']()||_0x25ab3f['expando']+'_'+_0xa4f94e++;
return this[_0x51829f]=!0x0,_0x51829f;

}
});
_0x25ab3f['ajaxPrefilter']('json\x20jsonp',function(_0x49ab26,_0x418474,_0x12cd85){
var _0x81884b,_0x844dfc,_0x29350e,_0x46d42c=!0x1!==_0x49ab26['jsonp']&&(_0x75e0ba['test'](_0x49ab26['url'])?'url':'string'==typeof _0x49ab26['data']&&0x0===(_0x49ab26['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x75e0ba['test'](_0x49ab26['data'])&&'data');
if(_0x46d42c||'jsonp'===_0x49ab26['dataTypes'][0x0])return _0x81884b=_0x49ab26['jsonpCallback']=_0x25ab3f['isFunction'](_0x49ab26['jsonpCallback'])?_0x49ab26['jsonpCallback']():_0x49ab26['jsonpCallback'],_0x46d42c?_0x49ab26[_0x46d42c]=_0x49ab26[_0x46d42c]['replace'](_0x75e0ba,'$1'+_0x81884b):!0x1!==_0x49ab26['jsonp']&&(_0x49ab26['url']+=(_0x4225b9['test'](_0x49ab26['url'])?'&':'?')+_0x49ab26['jsonp']+'='+_0x81884b),_0x49ab26['converters']['script\x20json']=function(){
return _0x29350e||_0x25ab3f['error'](_0x81884b+'\x20was\x20not\x20called'),_0x29350e[0x0];

},_0x49ab26['dataTypes'][0x0]='json',_0x844dfc=_0x2e7e19[_0x81884b],_0x2e7e19[_0x81884b]=function(){
_0x29350e=arguments;

},_0x12cd85['always'](function(){
void 0x0===_0x844dfc?_0x25ab3f(_0x2e7e19)['removeProp'](_0x81884b):_0x2e7e19[_0x81884b]=_0x844dfc;
_0x49ab26[_0x81884b]&&(_0x49ab26['jsonpCallback']=_0x418474['jsonpCallback'],_0x2d2520['push'](_0x81884b));
_0x29350e&&_0x25ab3f['isFunction'](_0x844dfc)&&_0x844dfc(_0x29350e[0x0]);
_0x29350e=_0x844dfc=void 0x0;

}),'script';

});
var _0x3f4ca6=_0x313c06,_0x2ed57e,_0x2bcedc=_0x290b2b['implementation']['createHTMLDocument']('')['body'];
_0x2ed57e=(_0x2bcedc['innerHTML']='<form></form><form></form>',0x2===_0x2bcedc['childNodes']['length']);
_0x3f4ca6['createHTMLDocument']=_0x2ed57e;
_0x25ab3f['parseHTML']=function(_0x2a2f26,_0x29de50,_0x3e7869){
if('string'!=typeof _0x2a2f26)return[];
'boolean'==typeof _0x29de50&&(_0x3e7869=_0x29de50,_0x29de50=!0x1);
var _0x28376f,_0x20a349,_0x34111c;
return _0x29de50||(_0x313c06['createHTMLDocument']?(_0x29de50=_0x290b2b['implementation']['createHTMLDocument'](''),_0x28376f=_0x29de50['createElement']('base'),_0x28376f['href']=_0x290b2b['location']['href'],_0x29de50['head']['appendChild'](_0x28376f)):_0x29de50=_0x290b2b),_0x20a349=_0x7a56f8['exec'](_0x2a2f26),_0x34111c=!_0x3e7869&&[],_0x20a349?[_0x29de50['createElement'](_0x20a349[0x1])]:(_0x20a349=_0x179502([_0x2a2f26],_0x29de50,_0x34111c),_0x34111c&&_0x34111c['length']&&_0x25ab3f(_0x34111c)['remove'](),_0x25ab3f['merge']([],_0x20a349['childNodes']));

};
_0x25ab3f['fn']['load']=function(_0x316cc2,_0x32c5d9,_0x1be461){
var _0x416a87,_0x42a1bc,_0x49c8a3,_0x1b218e=this,_0x3bc40a=_0x316cc2['indexOf']('\x20');
return-0x1<_0x3bc40a&&(_0x416a87=_0x24af11(_0x316cc2['slice'](_0x3bc40a)),_0x316cc2=_0x316cc2['slice'](0x0,_0x3bc40a)),_0x25ab3f['isFunction'](_0x32c5d9)?(_0x1be461=_0x32c5d9,_0x32c5d9=void 0x0):_0x32c5d9&&'object'==typeof _0x32c5d9&&(_0x42a1bc='POST'),0x0<_0x1b218e['length']&&_0x25ab3f['ajax']({
'url':_0x316cc2,'type':_0x42a1bc||'GET','dataType':'html','data':_0x32c5d9
})['done'](function(_0x2e30fc){
_0x49c8a3=arguments;
_0x1b218e['html'](_0x416a87?_0x25ab3f('<div>')['append'](_0x25ab3f['parseHTML'](_0x2e30fc))['find'](_0x416a87):_0x2e30fc);

})['always'](_0x1be461&&function(_0x388a46,_0x4a01b0){
_0x1b218e['each'](function(){
_0x1be461['apply'](this,_0x49c8a3||[_0x388a46['responseText'],_0x4a01b0,_0x388a46]);

});

}),this;

};
_0x25ab3f['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0xb6ed5f,_0x37d125){
_0x25ab3f['fn'][_0x37d125]=function(_0x223fd2){
return this['on'](_0x37d125,_0x223fd2);

};

});
_0x25ab3f['expr']['pseudos']['animated']=function(_0x113141){
return _0x25ab3f['grep'](_0x25ab3f['timers'],function(_0x125465){
return _0x113141===_0x125465['elem'];

})['length'];

};
_0x25ab3f['offset']={
'setOffset':function(_0x97647e,_0x525795,_0x27aaf0){
var _0x327e89,_0x784683,_0x374dee,_0x2e116f,_0x2691ca,_0x2afaec,_0x16c21f=_0x25ab3f['css'](_0x97647e,'position'),_0x22b574=_0x25ab3f(_0x97647e),_0x18b624={

};
'static'===_0x16c21f&&(_0x97647e['style']['position']='relative');
_0x2691ca=_0x22b574['offset']();
_0x374dee=_0x25ab3f['css'](_0x97647e,'top');
_0x2afaec=_0x25ab3f['css'](_0x97647e,'left');
('absolute'===_0x16c21f||'fixed'===_0x16c21f)&&-0x1<(_0x374dee+_0x2afaec)['indexOf']('auto')?(_0x327e89=_0x22b574['position'](),_0x2e116f=_0x327e89['top'],_0x784683=_0x327e89['left']):(_0x2e116f=parseFloat(_0x374dee)||0x0,_0x784683=parseFloat(_0x2afaec)||0x0);
_0x25ab3f['isFunction'](_0x525795)&&(_0x525795=_0x525795['call'](_0x97647e,_0x27aaf0,_0x25ab3f['extend']({

},_0x2691ca)));
null!=_0x525795['top']&&(_0x18b624['top']=_0x525795['top']-_0x2691ca['top']+_0x2e116f);
null!=_0x525795['left']&&(_0x18b624['left']=_0x525795['left']-_0x2691ca['left']+_0x784683);
'using'in _0x525795?_0x525795['using']['call'](_0x97647e,_0x18b624):_0x22b574['css'](_0x18b624);

}
};
_0x25ab3f['fn']['extend']({
'offset':function(_0x5d572c){
if(arguments['length'])return void 0x0===_0x5d572c?this:this['each'](function(_0x83dc2c){
_0x25ab3f['offset']['setOffset'](this,_0x5d572c,_0x83dc2c);

});
var _0x37cf67,_0x5f3faf,_0x8d006d,_0x502def,_0x272b89=this[0x0];
if(_0x272b89)return _0x272b89['getClientRects']()['length']?(_0x8d006d=_0x272b89['getBoundingClientRect'](),_0x37cf67=_0x272b89['ownerDocument'],_0x5f3faf=_0x37cf67['documentElement'],_0x502def=_0x37cf67['defaultView'],{
'top':_0x8d006d['top']+_0x502def['pageYOffset']-_0x5f3faf['clientTop'],'left':_0x8d006d['left']+_0x502def['pageXOffset']-_0x5f3faf['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x489cfd,_0x104ab7,_0x27facb=this[0x0],_0x3c8c57={
'top':0x0,'left':0x0
};
return'fixed'===_0x25ab3f['css'](_0x27facb,'position')?_0x104ab7=_0x27facb['getBoundingClientRect']():(_0x489cfd=this['offsetParent'](),_0x104ab7=this['offset'](),_0x48431c(_0x489cfd[0x0],'html')||(_0x3c8c57=_0x489cfd['offset']()),_0x3c8c57={
'top':_0x3c8c57['top']+_0x25ab3f['css'](_0x489cfd[0x0],'borderTopWidth',!0x0),'left':_0x3c8c57['left']+_0x25ab3f['css'](_0x489cfd[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x104ab7['top']-_0x3c8c57['top']-_0x25ab3f['css'](_0x27facb,'marginTop',!0x0),'left':_0x104ab7['left']-_0x3c8c57['left']-_0x25ab3f['css'](_0x27facb,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x418f64=this['offsetParent'];
_0x418f64&&'static'===_0x25ab3f['css'](_0x418f64,'position');
)_0x418f64=_0x418f64['offsetParent'];
return _0x418f64||_0x1e0437;

});

}
});
_0x25ab3f['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x5872d5,_0x3bce72){
var _0x372656='pageYOffset'===_0x3bce72;
_0x25ab3f['fn'][_0x5872d5]=function(_0x4d4c53){
return _0x5692cd(this,function(_0x38ba2e,_0x3ca00b,_0x1ad524){
var _0xf5bc45;
return _0x25ab3f['isWindow'](_0x38ba2e)?_0xf5bc45=_0x38ba2e:0x9===_0x38ba2e['nodeType']&&(_0xf5bc45=_0x38ba2e['defaultView']),void 0x0===_0x1ad524?_0xf5bc45?_0xf5bc45[_0x3bce72]:_0x38ba2e[_0x3ca00b]:void(_0xf5bc45?_0xf5bc45['scrollTo'](_0x372656?_0xf5bc45['pageXOffset']:_0x1ad524,_0x372656?_0x1ad524:_0xf5bc45['pageYOffset']):_0x38ba2e[_0x3ca00b]=_0x1ad524);

},_0x5872d5,_0x4d4c53,arguments['length']);

};

});
_0x25ab3f['each'](['top','left'],function(_0x357ce1,_0x471a6d){
_0x25ab3f['cssHooks'][_0x471a6d]=_0x41d1f4(_0x313c06['pixelPosition'],function(_0x3c8f5d,_0x593549){
if(_0x593549)return _0x593549=_0x4e830a(_0x3c8f5d,_0x471a6d),_0x5aa090['test'](_0x593549)?_0x25ab3f(_0x3c8f5d)['position']()[_0x471a6d]+'px':_0x593549;

});

});
_0x25ab3f['each']({
'Height':'height','Width':'width'
},function(_0x44a371,_0x5a1a96){
_0x25ab3f['each']({
'padding':'inner'+_0x44a371,'content':_0x5a1a96,'':'outer'+_0x44a371
},function(_0x54b3de,_0x2020a5){
_0x25ab3f['fn'][_0x2020a5]=function(_0x8991e,_0x3d8396){
var _0x2a5f35=arguments['length']&&(_0x54b3de||'boolean'!=typeof _0x8991e),_0x3426a1=_0x54b3de||(!0x0===_0x8991e||!0x0===_0x3d8396?'margin':'border');
return _0x5692cd(this,function(_0xabe33c,_0x4c866b,_0x2c596a){
var _0x59d152;
return _0x25ab3f['isWindow'](_0xabe33c)?0x0===_0x2020a5['indexOf']('outer')?_0xabe33c['inner'+_0x44a371]:_0xabe33c['document']['documentElement']['client'+_0x44a371]:0x9===_0xabe33c['nodeType']?(_0x59d152=_0xabe33c['documentElement'],Math['max'](_0xabe33c['body']['scroll'+_0x44a371],_0x59d152['scroll'+_0x44a371],_0xabe33c['body']['offset'+_0x44a371],_0x59d152['offset'+_0x44a371],_0x59d152['client'+_0x44a371])):void 0x0===_0x2c596a?_0x25ab3f['css'](_0xabe33c,_0x4c866b,_0x3426a1):_0x25ab3f['style'](_0xabe33c,_0x4c866b,_0x2c596a,_0x3426a1);

},_0x5a1a96,_0x2a5f35?_0x8991e:void 0x0,_0x2a5f35);

};

});

});
_0x25ab3f['fn']['extend']({
'bind':function(_0x90f446,_0x599258,_0x35696f){
return this['on'](_0x90f446,null,_0x599258,_0x35696f);

},'unbind':function(_0x5f24d9,_0x248958){
return this['off'](_0x5f24d9,null,_0x248958);

},'delegate':function(_0x179983,_0xaaa806,_0x5db8a9,_0x524a3d){
return this['on'](_0xaaa806,_0x179983,_0x5db8a9,_0x524a3d);

},'undelegate':function(_0x19072a,_0x3793d8,_0xafb3c0){
return 0x1===arguments['length']?this['off'](_0x19072a,'**'):this['off'](_0x3793d8,_0x19072a||'**',_0xafb3c0);

}
});
_0x25ab3f['holdReady']=function(_0x5b6684){
_0x5b6684?_0x25ab3f['readyWait']++:_0x25ab3f['ready'](!0x0);

};
_0x25ab3f['isArray']=Array['isArray'];
_0x25ab3f['parseJSON']=JSON['parse'];
_0x25ab3f['nodeName']=_0x48431c;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x25ab3f;

});
var _0x5aee32=_0x2e7e19['jQuery'],_0x314efd=_0x2e7e19['$'];
return _0x25ab3f['noConflict']=function(_0x96af4){
return _0x2e7e19['$']===_0x25ab3f&&(_0x2e7e19['$']=_0x314efd),_0x96af4&&_0x2e7e19['jQuery']===_0x25ab3f&&(_0x2e7e19['jQuery']=_0x5aee32),_0x25ab3f;

},_0x3e8a7e||(_0x2e7e19['jQuery']=_0x2e7e19['$']=_0x25ab3f),_0x25ab3f;

});
function getInternetExplorerVersion(){
var _0x1810ec=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x1810ec=parseFloat(RegExp['$1']));
return _0x1810ec;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x514b7f){
for(var _0x5bc01f=window['location']['search']['substring'](0x1)['split']('&'),_0x329c08=0x0;
_0x329c08<_0x5bc01f['length'];
_0x329c08++){
var _0x247d6d=_0x5bc01f[_0x329c08]['split']('=');
if(decodeURIComponent(_0x247d6d[0x0])==_0x514b7f)return decodeURIComponent(_0x247d6d[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x55ac9b,_0x12fc86){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x12fc86||null;
this['settings']={

};
for(var _0x287a9f in this['defaults'])this['settings'][_0x287a9f]=this['defaults'][_0x287a9f];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x55ac9b))for(var _0x4ffdd0 in _0x55ac9b)this['settings'][_0x4ffdd0]=_0x55ac9b[_0x4ffdd0];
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
var _0x91cdf8=this,_0x49e9c7=this['settings'],_0x462bbb={

},_0x163d3c;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x462bbb=jukebox['Manager']['features']);
if(!0x0===_0x462bbb['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x38d263=function(_0x3cfd36){
_0x91cdf8['__addToManager'](_0x3cfd36);

};
this['context']['addEventListener']('canplaythrough',_0x38d263,!0x0);
window['setTimeout'](function(){
_0x91cdf8['context']['removeEventListener']('canplaythrough',_0x38d263,!0x0);
_0x38d263('timeout');

},_0x49e9c7['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x163d3c in this['HTML5API'])this[_0x163d3c]=this['HTML5API'][_0x163d3c];
0x1<_0x462bbb['channels']?!0x0===_0x49e9c7['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x49e9c7['spritemap'][_0x49e9c7['autoplay']]&&this['play'](_0x49e9c7['autoplay']):0x1===_0x462bbb['channels']&&void 0x0!==_0x49e9c7['spritemap'][_0x49e9c7['autoplay']]&&(this['backgroundMusic']=_0x49e9c7['spritemap'][_0x49e9c7['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x49e9c7['autoplay']));
0x1==_0x462bbb['channels']&&!0x0!==_0x49e9c7['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x91cdf8['isPlaying']&&(_0x91cdf8['pause'](),_0x91cdf8['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x91cdf8['__wasAutoPaused']&&(_0x91cdf8['resume'](),delete _0x91cdf8['_wasAutoPaused']);

}));

}else if(!0x0===_0x462bbb['flashaudio']){
for(_0x163d3c in this['FLASHAPI'])this[_0x163d3c]=this['FLASHAPI'][_0x163d3c];
_0x462bbb=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x49e9c7['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x462bbb);
!0x0===_0x49e9c7['autoplay']?this['play'](0x0):_0x49e9c7['spritemap'][_0x49e9c7['autoplay']]&&this['play'](_0x49e9c7['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x179b61){
var _0x52a6b6,_0x17bcb3=this['settings']['flashMediaElement'],_0x500811,_0x12b24f={
'flashvars':_0x179b61['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x52a6b6=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x52a6b6);
var _0x7e9ec6=document['createElement']('object');
_0x7e9ec6['id']='jukebox-flashstream-'+this['id'];
_0x7e9ec6['setAttribute']('type','application/x-shockwave-flash');
_0x7e9ec6['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x7e9ec6['setAttribute']('width','0');
_0x7e9ec6['setAttribute']('height','0');
_0x12b24f['movie']=_0x17bcb3+'?x='+(Date['now']?Date['now']():+new Date());
_0x12b24f['flashvars']=_0x179b61['join']('&amp;
');
for(_0x500811 in _0x12b24f)_0x179b61=document['createElement']('param'),_0x179b61['setAttribute']('name',_0x500811),_0x179b61['setAttribute']('value',_0x12b24f[_0x500811]),_0x7e9ec6['appendChild'](_0x179b61);
_0x52a6b6['outerHTML']=_0x7e9ec6['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x52a6b6=document['createElement']('embed');
_0x52a6b6['id']='jukebox-flashstream-'+this['id'];
_0x52a6b6['setAttribute']('type','application/x-shockwave-flash');
_0x52a6b6['setAttribute']('width','100');
_0x52a6b6['setAttribute']('height','100');
_0x12b24f['play']=!0x1;
_0x12b24f['loop']=!0x1;
_0x12b24f['src']=_0x17bcb3+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x500811 in _0x12b24f)_0x52a6b6['setAttribute'](_0x500811,_0x12b24f[_0x500811]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x52a6b6);
this['context']=_0x52a6b6;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0xb8813f=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0xb8813f,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0xb8813f-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x5b735d,_0x47cd8c){
if(null!==this['isPlaying']&&!0x0!==_0x47cd8c)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x5b735d,this['id']);
else{
var _0x2d3fa6=this['settings']['spritemap'],_0x441cec;
if(void 0x0!==_0x2d3fa6[_0x5b735d])_0x441cec=_0x2d3fa6[_0x5b735d]['start'];
else if('number'===typeof _0x5b735d){
_0x441cec=_0x5b735d;
for(var _0x15e1c6 in _0x2d3fa6)if(_0x441cec>=_0x2d3fa6[_0x15e1c6]['start']&&_0x441cec<=_0x2d3fa6[_0x15e1c6]['end']){
_0x5b735d=_0x15e1c6;
break;

}
}void 0x0!==_0x441cec&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x2d3fa6[_0x5b735d])&&(this['isPlaying']=this['settings']['spritemap'][_0x5b735d],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x441cec));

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

},'resume':function(_0xbbe14c){
_0xbbe14c='number'===typeof _0xbbe14c?_0xbbe14c:this['__lastPosition'];
if(null!==_0xbbe14c)return this['play'](_0xbbe14c),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x3eb1ca){
this['context']['volume']=_0x3eb1ca;
return 0.0001>Math['abs'](this['context']['volume']-_0x3eb1ca)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x55cd0a){
try{
return this['context']['currentTime']=_0x55cd0a,!0x0;

}catch(_0x2e96b0){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x4b3c29){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x4b3c29),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x359491){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x359491):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x36a0c3){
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
for(var _0x2fa993 in this['defaults'])this['settings'][_0x2fa993]=this['defaults'][_0x2fa993];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x36a0c3))for(var _0x20e312 in _0x36a0c3)this['settings'][_0x20e312]=_0x36a0c3[_0x20e312];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x4ad26f=window['Audio']&&new Audio();
if(_0x4ad26f&&_0x4ad26f['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x8e63e=[{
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
}],_0x11155c,_0x53b569,_0xee9fc8=0x0,_0x195233=_0x8e63e['length'];
_0xee9fc8<_0x195233;
_0xee9fc8++)if(_0x53b569=_0x8e63e[_0xee9fc8]['e'],_0x8e63e[_0xee9fc8]['m']['length']&&'object'===typeof _0x8e63e[_0xee9fc8]['m'])for(var _0x578bf1=0x0,_0x374a0d=_0x8e63e[_0xee9fc8]['m']['length'];
_0x578bf1<_0x374a0d;
_0x578bf1++)if(_0x11155c=_0x8e63e[_0xee9fc8]['m'][_0x578bf1],''!==_0x4ad26f['canPlayType'](_0x11155c)){
this['codecs'][_0x53b569]=_0x11155c;
break;

}else this['codecs'][_0x53b569]||(this['codecs'][_0x53b569]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x4ad26f['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x4ad26f['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x57ad83){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x433b21){
return this['__players']&&void 0x0!==this['__players'][_0x433b21]?this['__players'][_0x433b21]:null;

},'__getClone':function(_0x112f07,_0x104717){
for(var _0x2b9c1b in this['__clones']){
var _0x15877b=this['__clones'][_0x2b9c1b];
if(null===_0x15877b['isPlaying']&&_0x15877b['origin']===_0x112f07)return _0x15877b;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x104717)){
_0x2b9c1b={

};
for(var _0x127318 in _0x104717)_0x2b9c1b[_0x127318]=_0x104717[_0x127318];
_0x2b9c1b['autoplay']=!0x1;
_0x127318=new jukebox['Player'](_0x2b9c1b,_0x112f07);
_0x127318['isClone']=!0x0;
_0x127318['wasReady']=!0x1;
return this['__clones'][_0x127318['id']]=_0x127318;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xdc406c=this['__queue'][0x0],_0x24ceb7=this['__getPlayerById'](_0xdc406c['origin']);
if(null!==_0x24ceb7){
var _0x538741=this['__getClone'](_0xdc406c['origin'],_0x24ceb7['settings']);
null!==_0x538741&&(!0x0===this['features']['volume']&&(_0x24ceb7=this['__players'][_0xdc406c['origin']])&&_0x538741['setVolume'](_0x24ceb7['getVolume']()),this['add'](_0x538741),_0x538741['play'](_0xdc406c['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x538741 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xdc406c=this['__queue'][0x0],_0x24ceb7=this['__getPlayerById'](_0xdc406c['origin']),null!==_0x24ceb7&&_0x24ceb7['play'](_0xdc406c['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xdc406c=this['__players'][_0x538741],_0x24ceb7=_0xdc406c['getCurrentTime']()||0x0,_0xdc406c['isPlaying']&&!0x1===_0xdc406c['wasReady']?_0xdc406c['wasReady']=_0xdc406c['setCurrentTime'](_0xdc406c['isPlaying']['start']):_0xdc406c['isPlaying']&&!0x0===_0xdc406c['wasReady']?_0x24ceb7>_0xdc406c['isPlaying']['end']&&(!0x0===_0xdc406c['isPlaying']['loop']?_0xdc406c['play'](_0xdc406c['isPlaying']['start'],!0x0):_0xdc406c['stop']()):_0xdc406c['isClone']&&null===_0xdc406c['isPlaying']?this['remove'](_0xdc406c):void 0x0!==_0xdc406c['backgroundMusic']&&null===_0xdc406c['isPlaying']&&_0x24ceb7>_0xdc406c['backgroundMusic']['end']&&_0xdc406c['backgroundHackForiOS']();

},'getPlayableResource':function(_0x5176f7){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x5176f7)&&(_0x5176f7=[_0x5176f7]);
for(var _0x43a872=0x0,_0xe2fdbd=_0x5176f7['length'];
_0x43a872<_0xe2fdbd;
_0x43a872++){
var _0x54cae3=_0x5176f7[_0x43a872],_0x2ddfed=_0x54cae3['match'](/\.([^\.]*)$/)[0x1];
if(_0x2ddfed&&this['codecs'][_0x2ddfed])return _0x54cae3;

}return null;

},'add':function(_0x4a4bde){
return _0x4a4bde instanceof jukebox['Player']&&void 0x0===this['__players'][_0x4a4bde['id']]?(this['__playersLength']++,this['__players'][_0x4a4bde['id']]=_0x4a4bde,!0x0):!0x1;

},'remove':function(_0x22600e){
return _0x22600e instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x22600e['id']]?(this['__playersLength']--,delete this['__players'][_0x22600e['id']],!0x0):!0x1;

},'addToQueue':function(_0x4e8716,_0x47512d){
return('string'===typeof _0x4e8716||'number'===typeof _0x4e8716)&&void 0x0!==this['__players'][_0x47512d]?(this['__queue']['push']({
'pointer':_0x4e8716,'origin':_0x47512d
}),!0x0):!0x1;

}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x2a7593){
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
for(var _0x3a5c57 in this['defaults'])this['settings'][_0x3a5c57]=this['defaults'][_0x3a5c57];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2a7593))for(var _0x192a82 in _0x2a7593)this['settings'][_0x192a82]=_0x2a7593[_0x192a82];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x235f79=window['Audio']&&new Audio();
if(_0x235f79&&_0x235f79['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x3e64a4=[{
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
}],_0x40452e,_0x27205e,_0x2db787=0x0,_0x4f705e=_0x3e64a4['length'];
_0x2db787<_0x4f705e;
_0x2db787++)if(_0x27205e=_0x3e64a4[_0x2db787]['e'],_0x3e64a4[_0x2db787]['m']['length']&&'object'===typeof _0x3e64a4[_0x2db787]['m'])for(var _0x1b37ff=0x0,_0x306eb4=_0x3e64a4[_0x2db787]['m']['length'];
_0x1b37ff<_0x306eb4;
_0x1b37ff++)if(_0x40452e=_0x3e64a4[_0x2db787]['m'][_0x1b37ff],''!==_0x235f79['canPlayType'](_0x40452e)){
this['codecs'][_0x27205e]=_0x40452e;
break;

}else this['codecs'][_0x27205e]||(this['codecs'][_0x27205e]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x235f79['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x235f79['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x29433f){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x257757){
return this['__players']&&void 0x0!==this['__players'][_0x257757]?this['__players'][_0x257757]:null;

},'__getClone':function(_0x1a6e6a,_0x36a516){
for(var _0x46c7eb in this['__clones']){
var _0x1d5c68=this['__clones'][_0x46c7eb];
if(null===_0x1d5c68['isPlaying']&&_0x1d5c68['origin']===_0x1a6e6a)return _0x1d5c68;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x36a516)){
_0x46c7eb={

};
for(var _0x223326 in _0x36a516)_0x46c7eb[_0x223326]=_0x36a516[_0x223326];
_0x46c7eb['autoplay']=!0x1;
_0x223326=new jukebox['Player'](_0x46c7eb,_0x1a6e6a);
_0x223326['isClone']=!0x0;
_0x223326['wasReady']=!0x1;
return this['__clones'][_0x223326['id']]=_0x223326;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0xa4dfc3=this['__queue'][0x0],_0x953bf4=this['__getPlayerById'](_0xa4dfc3['origin']);
if(null!==_0x953bf4){
var _0x3899c4=this['__getClone'](_0xa4dfc3['origin'],_0x953bf4['settings']);
null!==_0x3899c4&&(!0x0===this['features']['volume']&&(_0x953bf4=this['__players'][_0xa4dfc3['origin']])&&_0x3899c4['setVolume'](_0x953bf4['getVolume']()),this['add'](_0x3899c4),_0x3899c4['play'](_0xa4dfc3['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x3899c4 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0xa4dfc3=this['__queue'][0x0],_0x953bf4=this['__getPlayerById'](_0xa4dfc3['origin']),null!==_0x953bf4&&_0x953bf4['play'](_0xa4dfc3['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0xa4dfc3=this['__players'][_0x3899c4],_0x953bf4=_0xa4dfc3['getCurrentTime']()||0x0,_0xa4dfc3['isPlaying']&&!0x1===_0xa4dfc3['wasReady']?_0xa4dfc3['wasReady']=_0xa4dfc3['setCurrentTime'](_0xa4dfc3['isPlaying']['start']):_0xa4dfc3['isPlaying']&&!0x0===_0xa4dfc3['wasReady']?_0x953bf4>_0xa4dfc3['isPlaying']['end']&&(!0x0===_0xa4dfc3['isPlaying']['loop']?_0xa4dfc3['play'](_0xa4dfc3['isPlaying']['start'],!0x0):_0xa4dfc3['stop']()):_0xa4dfc3['isClone']&&null===_0xa4dfc3['isPlaying']?this['remove'](_0xa4dfc3):void 0x0!==_0xa4dfc3['backgroundMusic']&&null===_0xa4dfc3['isPlaying']&&_0x953bf4>_0xa4dfc3['backgroundMusic']['end']&&_0xa4dfc3['backgroundHackForiOS']();

},'getPlayableResource':function(_0x58650f){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x58650f)&&(_0x58650f=[_0x58650f]);
for(var _0x2fa415=0x0,_0xf49e47=_0x58650f['length'];
_0x2fa415<_0xf49e47;
_0x2fa415++){
var _0x8d9740=_0x58650f[_0x2fa415],_0x5632da=_0x8d9740['match'](/\.([^\.]*)$/)[0x1];
if(_0x5632da&&this['codecs'][_0x5632da])return _0x8d9740;

}return null;

},'add':function(_0x4da12d){
return _0x4da12d instanceof jukebox['Player']&&void 0x0===this['__players'][_0x4da12d['id']]?(this['__playersLength']++,this['__players'][_0x4da12d['id']]=_0x4da12d,!0x0):!0x1;

},'remove':function(_0x737f28){
return _0x737f28 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x737f28['id']]?(this['__playersLength']--,delete this['__players'][_0x737f28['id']],!0x0):!0x1;

},'addToQueue':function(_0x2619ee,_0x21d002){
return('string'===typeof _0x2619ee||'number'===typeof _0x2619ee)&&void 0x0!==this['__players'][_0x21d002]?(this['__queue']['push']({
'pointer':_0x2619ee,'origin':_0x21d002
}),!0x0):!0x1;

}
};
(function(){
var _0x2a8e85=function(){
var _0x6a925c=!![];
return function(_0xe7a649,_0x52995d){
var _0xaca08a=_0x6a925c?function(){
if(_0x52995d){
var _0x4b65b8=_0x52995d['apply'](_0xe7a649,arguments);
_0x52995d=null;
return _0x4b65b8;

}
}:function(){

};
_0x6a925c=![];
return _0xaca08a;

};

}();
var _0x34e220=_0x2a8e85(this,function(){
var _0xfd5199=function(){

};
var _0x3ab4f3;
try{
var _0x64c7f3=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3ab4f3=_0x64c7f3();

}catch(_0x646d20){
_0x3ab4f3=window;

}if(!_0x3ab4f3['console']){
_0x3ab4f3['console']=function(_0x673792){
var _0x1b2bc5={

};
_0x1b2bc5['log']=_0x673792;
_0x1b2bc5['warn']=_0x673792;
_0x1b2bc5['debug']=_0x673792;
_0x1b2bc5['info']=_0x673792;
_0x1b2bc5['error']=_0x673792;
_0x1b2bc5['exception']=_0x673792;
_0x1b2bc5['table']=_0x673792;
_0x1b2bc5['trace']=_0x673792;
return _0x1b2bc5;

}(_0xfd5199);

}else{
_0x3ab4f3['console']['log']=_0xfd5199;
_0x3ab4f3['console']['warn']=_0xfd5199;
_0x3ab4f3['console']['debug']=_0xfd5199;
_0x3ab4f3['console']['info']=_0xfd5199;
_0x3ab4f3['console']['error']=_0xfd5199;
_0x3ab4f3['console']['exception']=_0xfd5199;
_0x3ab4f3['console']['table']=_0xfd5199;
_0x3ab4f3['console']['trace']=_0xfd5199;

}
});
_0x34e220();
var _0x195685=function(){
this['init']();

};
_0x195685['prototype']={
'init':function(){
var _0x8c235e=this||_0x67a01e;
_0x8c235e['_counter']=0x3e8;
_0x8c235e['_html5AudioPool']=[];
_0x8c235e['html5PoolSize']=0xa;
_0x8c235e['_codecs']={

};
_0x8c235e['_howls']=[];
_0x8c235e['_muted']=!0x1;
_0x8c235e['_volume']=0x1;
_0x8c235e['_canPlayEvent']='canplaythrough';
_0x8c235e['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x8c235e['masterGain']=null;
_0x8c235e['noAudio']=!0x1;
_0x8c235e['usingWebAudio']=!0x0;
_0x8c235e['autoSuspend']=!0x1;
_0x8c235e['ctx']=null;
_0x8c235e['autoUnlock']=!0x0;
_0x8c235e['_setup']();
return _0x8c235e;

},'volume':function(_0x4684cc){
var _0x2146f6=this||_0x67a01e;
_0x4684cc=parseFloat(_0x4684cc);
_0x2146f6['ctx']||_0x356caf();
if('undefined'!==typeof _0x4684cc&&0x0<=_0x4684cc&&0x1>=_0x4684cc){
_0x2146f6['_volume']=_0x4684cc;
if(_0x2146f6['_muted'])return _0x2146f6;
_0x2146f6['usingWebAudio']&&_0x2146f6['masterGain']['gain']['setValueAtTime'](_0x4684cc,_0x67a01e['ctx']['currentTime']);
for(var _0x5266be=0x0;
_0x5266be<_0x2146f6['_howls']['length'];
_0x5266be++)if(!_0x2146f6['_howls'][_0x5266be]['_webAudio'])for(var _0x384a1e=_0x2146f6['_howls'][_0x5266be]['_getSoundIds'](),_0x190f4c=0x0;
_0x190f4c<_0x384a1e['length'];
_0x190f4c++){
var _0x932484=_0x2146f6['_howls'][_0x5266be]['_soundById'](_0x384a1e[_0x190f4c]);
_0x932484&&_0x932484['_node']&&(_0x932484['_node']['volume']=_0x932484['_volume']*_0x4684cc);

}return _0x2146f6;

}return _0x2146f6['_volume'];

},'mute':function(_0xf5dd05){
var _0x32d6db=this||_0x67a01e;
_0x32d6db['ctx']||_0x356caf();
_0x32d6db['_muted']=_0xf5dd05;
_0x32d6db['usingWebAudio']&&_0x32d6db['masterGain']['gain']['setValueAtTime'](_0xf5dd05?0x0:_0x32d6db['_volume'],_0x67a01e['ctx']['currentTime']);
for(var _0x338ab3=0x0;
_0x338ab3<_0x32d6db['_howls']['length'];
_0x338ab3++)if(!_0x32d6db['_howls'][_0x338ab3]['_webAudio'])for(var _0x184562=_0x32d6db['_howls'][_0x338ab3]['_getSoundIds'](),_0x4b29da=0x0;
_0x4b29da<_0x184562['length'];
_0x4b29da++){
var _0x194fee=_0x32d6db['_howls'][_0x338ab3]['_soundById'](_0x184562[_0x4b29da]);
_0x194fee&&_0x194fee['_node']&&(_0x194fee['_node']['muted']=_0xf5dd05?!0x0:_0x194fee['_muted']);

}return _0x32d6db;

},'stop':function(){
for(var _0x5c3244=this||_0x67a01e,_0x1dad45=0x0;
_0x1dad45<_0x5c3244['_howls']['length'];
_0x1dad45++)_0x5c3244['_howls'][_0x1dad45]['stop']();
return _0x5c3244;

},'unload':function(){
for(var _0x434dc7=this||_0x67a01e,_0x3a4e26=_0x434dc7['_howls']['length']-0x1;
0x0<=_0x3a4e26;
_0x3a4e26--)_0x434dc7['_howls'][_0x3a4e26]['unload']();
_0x434dc7['usingWebAudio']&&_0x434dc7['ctx']&&'undefined'!==typeof _0x434dc7['ctx']['close']&&(_0x434dc7['ctx']['close'](),_0x434dc7['ctx']=null,_0x356caf());
return _0x434dc7;

},'codecs':function(_0x2bf4c3){
return(this||_0x67a01e)['_codecs'][_0x2bf4c3['replace'](/^x-/,'')];

},'_setup':function(){
var _0x15de59=this||_0x67a01e;
_0x15de59['state']=_0x15de59['ctx']?_0x15de59['ctx']['state']||'suspended':'suspended';
_0x15de59['_autoSuspend']();
if(!_0x15de59['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x2021f0=new Audio();
'undefined'===typeof _0x2021f0['oncanplaythrough']&&(_0x15de59['_canPlayEvent']='canplay');

}catch(_0x4116d3){
_0x15de59['noAudio']=!0x0;

}else _0x15de59['noAudio']=!0x0;
try{
_0x2021f0=new Audio(),_0x2021f0['muted']&&(_0x15de59['noAudio']=!0x0);

}catch(_0x193b5a){

}_0x15de59['noAudio']||_0x15de59['_setupCodecs']();
return _0x15de59;

},'_setupCodecs':function(){
var _0x3dd0f6=this||_0x67a01e,_0x48a023=null;
try{
_0x48a023='undefined'!==typeof Audio?new Audio():null;

}catch(_0x3ad661){
return _0x3dd0f6;

}if(!_0x48a023||'function'!==typeof _0x48a023['canPlayType'])return _0x3dd0f6;
var _0x358ae1=_0x48a023['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0xa4accc=_0x3dd0f6['_navigator']&&_0x3dd0f6['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0xa4accc=_0xa4accc&&0x21>parseInt(_0xa4accc[0x0]['split']('/')[0x1],0xa);
_0x3dd0f6['_codecs']={
'mp3':!(_0xa4accc||!_0x358ae1&&!_0x48a023['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x358ae1,'opus':!!_0x48a023['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x48a023['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x48a023['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x48a023['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x48a023['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x48a023['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x48a023['canPlayType']('audio/x-m4a;
')||_0x48a023['canPlayType']('audio/m4a;
')||_0x48a023['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x48a023['canPlayType']('audio/x-m4b;
')||_0x48a023['canPlayType']('audio/m4b;
')||_0x48a023['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x48a023['canPlayType']('audio/x-mp4;
')||_0x48a023['canPlayType']('audio/mp4;
')||_0x48a023['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x48a023['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x48a023['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x48a023['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x48a023['canPlayType']('audio/x-flac;
')||_0x48a023['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x3dd0f6;

},'_unlockAudio':function(){
var _0x1fe184=this||_0x67a01e;
if(!_0x1fe184['_audioUnlocked']&&_0x1fe184['ctx']){
_0x1fe184['_audioUnlocked']=!0x1;
_0x1fe184['autoUnlock']=!0x1;
!_0x1fe184['_mobileUnloaded']&&0xac44!==_0x1fe184['ctx']['sampleRate']&&(_0x1fe184['_mobileUnloaded']=!0x0,_0x1fe184['unload']());
_0x1fe184['_scratchBuffer']=_0x1fe184['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x3691f1=function(){
for(;
_0x1fe184['_html5AudioPool']['length']<_0x1fe184['html5PoolSize'];
)try{
var _0x45eaf8=new Audio();
_0x45eaf8['_unlocked']=!0x0;
_0x1fe184['_releaseHtml5Audio'](_0x45eaf8);

}catch(_0x97f10b){
_0x1fe184['noAudio']=!0x0;
break;

}for(_0x45eaf8=0x0;
_0x45eaf8<_0x1fe184['_howls']['length'];
_0x45eaf8++)if(!_0x1fe184['_howls'][_0x45eaf8]['_webAudio'])for(var _0x1e516d=_0x1fe184['_howls'][_0x45eaf8]['_getSoundIds'](),_0x24271c=0x0;
_0x24271c<_0x1e516d['length'];
_0x24271c++){
var _0x4d3106=_0x1fe184['_howls'][_0x45eaf8]['_soundById'](_0x1e516d[_0x24271c]);
_0x4d3106&&_0x4d3106['_node']&&!_0x4d3106['_node']['_unlocked']&&(_0x4d3106['_node']['_unlocked']=!0x0,_0x4d3106['_node']['load']());

}_0x1fe184['_autoResume']();
var _0x3ba266=_0x1fe184['ctx']['createBufferSource']();
_0x3ba266['buffer']=_0x1fe184['_scratchBuffer'];
_0x3ba266['connect'](_0x1fe184['ctx']['destination']);
'undefined'===typeof _0x3ba266['start']?_0x3ba266['noteOn'](0x0):_0x3ba266['start'](0x0);
'function'===typeof _0x1fe184['ctx']['resume']&&_0x1fe184['ctx']['resume']();
_0x3ba266['onended']=function(){
_0x3ba266['disconnect'](0x0);
_0x1fe184['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x3691f1,!0x0);
document['removeEventListener']('touchend',_0x3691f1,!0x0);
document['removeEventListener']('click',_0x3691f1,!0x0);
for(var _0x350241=0x0;
_0x350241<_0x1fe184['_howls']['length'];
_0x350241++)_0x1fe184['_howls'][_0x350241]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x3691f1,!0x0);
document['addEventListener']('touchend',_0x3691f1,!0x0);
document['addEventListener']('click',_0x3691f1,!0x0);
return _0x1fe184;

}
},'_obtainHtml5Audio':function(){
var _0x31e6c1=this||_0x67a01e;
if(_0x31e6c1['_html5AudioPool']['length'])return _0x31e6c1['_html5AudioPool']['pop']();
(_0x31e6c1=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x31e6c1 instanceof Promise||'function'===typeof _0x31e6c1['then'])&&_0x31e6c1['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x2495a8){
var _0x3e7dea=this||_0x67a01e;
_0x2495a8['_unlocked']&&_0x3e7dea['_html5AudioPool']['push'](_0x2495a8);
return _0x3e7dea;

},'_autoSuspend':function(){
var _0x20aa39=this;
if(_0x20aa39['autoSuspend']&&_0x20aa39['ctx']&&'undefined'!==typeof _0x20aa39['ctx']['suspend']&&_0x67a01e['usingWebAudio']){
for(var _0x4d7301=0x0;
_0x4d7301<_0x20aa39['_howls']['length'];
_0x4d7301++)if(_0x20aa39['_howls'][_0x4d7301]['_webAudio'])for(var _0x346695=0x0;
_0x346695<_0x20aa39['_howls'][_0x4d7301]['_sounds']['length'];
_0x346695++)if(!_0x20aa39['_howls'][_0x4d7301]['_sounds'][_0x346695]['_paused'])return _0x20aa39;
_0x20aa39['_suspendTimer']&&clearTimeout(_0x20aa39['_suspendTimer']);
_0x20aa39['_suspendTimer']=setTimeout(function(){
if(_0x20aa39['autoSuspend']){
_0x20aa39['_suspendTimer']=null;
_0x20aa39['state']='suspending';
var _0x42b739=function(){
_0x20aa39['state']='suspended';
_0x20aa39['_resumeAfterSuspend']&&(delete _0x20aa39['_resumeAfterSuspend'],_0x20aa39['_autoResume']());

};
_0x20aa39['ctx']['suspend']()['then'](_0x42b739,_0x42b739);

}
},0x7530);
return _0x20aa39;

}
},'_autoResume':function(){
var _0x252b5e=this;
if(_0x252b5e['ctx']&&'undefined'!==typeof _0x252b5e['ctx']['resume']&&_0x67a01e['usingWebAudio'])return'running'===_0x252b5e['state']&&'interrupted'!==_0x252b5e['ctx']['state']&&_0x252b5e['_suspendTimer']?(clearTimeout(_0x252b5e['_suspendTimer']),_0x252b5e['_suspendTimer']=null):'suspended'===_0x252b5e['state']||'running'===_0x252b5e['state']&&'interrupted'===_0x252b5e['ctx']['state']?(_0x252b5e['ctx']['resume']()['then'](function(){
_0x252b5e['state']='running';
for(var _0x482a97=0x0;
_0x482a97<_0x252b5e['_howls']['length'];
_0x482a97++)_0x252b5e['_howls'][_0x482a97]['_emit']('resume');

}),_0x252b5e['_suspendTimer']&&(clearTimeout(_0x252b5e['_suspendTimer']),_0x252b5e['_suspendTimer']=null)):'suspending'===_0x252b5e['state']&&(_0x252b5e['_resumeAfterSuspend']=!0x0),_0x252b5e;

}
};
var _0x67a01e=new _0x195685(),_0x5b3298=function(_0x6099af){
!_0x6099af['src']||0x0===_0x6099af['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x6099af);

};
_0x5b3298['prototype']={
'init':function(_0x43448){
var _0xaa6050=this;
_0x67a01e['ctx']||_0x356caf();
_0xaa6050['_autoplay']=_0x43448['autoplay']||!0x1;
_0xaa6050['_format']='string'!==typeof _0x43448['format']?_0x43448['format']:[_0x43448['format']];
_0xaa6050['_html5']=_0x43448['html5']||!0x1;
_0xaa6050['_muted']=_0x43448['mute']||!0x1;
_0xaa6050['_loop']=_0x43448['loop']||!0x1;
_0xaa6050['_pool']=_0x43448['pool']||0x5;
_0xaa6050['_preload']='boolean'===typeof _0x43448['preload']||'metadata'===_0x43448['preload']?_0x43448['preload']:!0x0;
_0xaa6050['_rate']=_0x43448['rate']||0x1;
_0xaa6050['_sprite']=_0x43448['sprite']||{

};
_0xaa6050['_src']='string'!==typeof _0x43448['src']?_0x43448['src']:[_0x43448['src']];
_0xaa6050['_volume']=void 0x0!==_0x43448['volume']?_0x43448['volume']:0x1;
_0xaa6050['_xhr']={
'method':_0x43448['xhr']&&_0x43448['xhr']['method']?_0x43448['xhr']['method']:'GET','headers':_0x43448['xhr']&&_0x43448['xhr']['headers']?_0x43448['xhr']['headers']:null,'withCredentials':_0x43448['xhr']&&_0x43448['xhr']['withCredentials']?_0x43448['xhr']['withCredentials']:!0x1
};
_0xaa6050['_duration']=0x0;
_0xaa6050['_state']='unloaded';
_0xaa6050['_sounds']=[];
_0xaa6050['_endTimers']={

};
_0xaa6050['_queue']=[];
_0xaa6050['_playLock']=!0x1;
_0xaa6050['_onend']=_0x43448['onend']?[{
'fn':_0x43448['onend']
}]:[];
_0xaa6050['_onfade']=_0x43448['onfade']?[{
'fn':_0x43448['onfade']
}]:[];
_0xaa6050['_onload']=_0x43448['onload']?[{
'fn':_0x43448['onload']
}]:[];
_0xaa6050['_onloaderror']=_0x43448['onloaderror']?[{
'fn':_0x43448['onloaderror']
}]:[];
_0xaa6050['_onplayerror']=_0x43448['onplayerror']?[{
'fn':_0x43448['onplayerror']
}]:[];
_0xaa6050['_onpause']=_0x43448['onpause']?[{
'fn':_0x43448['onpause']
}]:[];
_0xaa6050['_onplay']=_0x43448['onplay']?[{
'fn':_0x43448['onplay']
}]:[];
_0xaa6050['_onstop']=_0x43448['onstop']?[{
'fn':_0x43448['onstop']
}]:[];
_0xaa6050['_onmute']=_0x43448['onmute']?[{
'fn':_0x43448['onmute']
}]:[];
_0xaa6050['_onvolume']=_0x43448['onvolume']?[{
'fn':_0x43448['onvolume']
}]:[];
_0xaa6050['_onrate']=_0x43448['onrate']?[{
'fn':_0x43448['onrate']
}]:[];
_0xaa6050['_onseek']=_0x43448['onseek']?[{
'fn':_0x43448['onseek']
}]:[];
_0xaa6050['_onunlock']=_0x43448['onunlock']?[{
'fn':_0x43448['onunlock']
}]:[];
_0xaa6050['_onresume']=[];
_0xaa6050['_webAudio']=_0x67a01e['usingWebAudio']&&!_0xaa6050['_html5'];
'undefined'!==typeof _0x67a01e['ctx']&&_0x67a01e['ctx']&&_0x67a01e['autoUnlock']&&_0x67a01e['_unlockAudio']();
_0x67a01e['_howls']['push'](_0xaa6050);
_0xaa6050['_autoplay']&&_0xaa6050['_queue']['push']({
'event':'play','action':function(){
_0xaa6050['play']();

}
});
_0xaa6050['_preload']&&'none'!==_0xaa6050['_preload']&&_0xaa6050['load']();
return _0xaa6050;

},'load':function(){
var _0x93a7fe=null;
if(_0x67a01e['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x12738=0x0;
_0x12738<this['_src']['length'];
_0x12738++){
var _0x5d20a9,_0x18ff47;
if(this['_format']&&this['_format'][_0x12738])_0x5d20a9=this['_format'][_0x12738];
else{
_0x18ff47=this['_src'][_0x12738];
if('string'!==typeof _0x18ff47){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x5d20a9=/^data:audio\/([^;
,]+);
/i['exec'](_0x18ff47))||(_0x5d20a9=/\.([^.]+)$/['exec'](_0x18ff47['split']('?',0x1)[0x0]));
_0x5d20a9&&(_0x5d20a9=_0x5d20a9[0x1]['toLowerCase']());

}_0x5d20a9||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x5d20a9&&_0x67a01e['codecs'](_0x5d20a9)){
_0x93a7fe=this['_src'][_0x12738];
break;

}
}if(_0x93a7fe){
this['_src']=_0x93a7fe;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x93a7fe['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x59002e(this);
if(this['_webAudio']){
var _0x282351=this,_0x575e87=_0x282351['_src'];
if(_0x454466[_0x575e87])_0x282351['_duration']=_0x454466[_0x575e87]['duration'],_0x2759ba(_0x282351);
else if(/^data:[^;
]+;
base64,/['test'](_0x575e87)){
_0x93a7fe=atob(_0x575e87['split'](',')[0x1]);
_0x12738=new Uint8Array(_0x93a7fe['length']);
for(_0x5d20a9=0x0;
_0x5d20a9<_0x93a7fe['length'];
++_0x5d20a9)_0x12738[_0x5d20a9]=_0x93a7fe['charCodeAt'](_0x5d20a9);
_0x19998f(_0x12738['buffer'],_0x282351);

}else{
var _0x541d78=new XMLHttpRequest();
_0x541d78['open'](_0x282351['_xhr']['method'],_0x575e87,!0x0);
_0x541d78['withCredentials']=_0x282351['_xhr']['withCredentials'];
_0x541d78['responseType']='arraybuffer';
_0x282351['_xhr']['headers']&&Object['keys'](_0x282351['_xhr']['headers'])['forEach'](function(_0x349851){
_0x541d78['setRequestHeader'](_0x349851,_0x282351['_xhr']['headers'][_0x349851]);

});
_0x541d78['onload']=function(){
var _0x33d90b=(_0x541d78['status']+'')[0x0];
'0'!==_0x33d90b&&'2'!==_0x33d90b&&'3'!==_0x33d90b?_0x282351['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x541d78['status']+'.'):_0x19998f(_0x541d78['response'],_0x282351);

};
_0x541d78['onerror']=function(){
_0x282351['_webAudio']&&(_0x282351['_html5']=!0x0,_0x282351['_webAudio']=!0x1,_0x282351['_sounds']=[],delete _0x454466[_0x575e87],_0x282351['load']());

};
try{
_0x541d78['send']();

}catch(_0x4bafe5){
_0x541d78['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x34f99f,_0x29a521){
var _0x36e5cd=this,_0x3bbbe2=null;
if('number'===typeof _0x34f99f)_0x3bbbe2=_0x34f99f,_0x34f99f=null;
else{
if('string'===typeof _0x34f99f&&'loaded'===_0x36e5cd['_state']&&!_0x36e5cd['_sprite'][_0x34f99f])return null;
if('undefined'===typeof _0x34f99f&&(_0x34f99f='__default',!_0x36e5cd['_playLock'])){
for(var _0x3668c1=0x0,_0x4688f5=0x0;
_0x4688f5<_0x36e5cd['_sounds']['length'];
_0x4688f5++)_0x36e5cd['_sounds'][_0x4688f5]['_paused']&&!_0x36e5cd['_sounds'][_0x4688f5]['_ended']&&(_0x3668c1++,_0x3bbbe2=_0x36e5cd['_sounds'][_0x4688f5]['_id']);
0x1===_0x3668c1?_0x34f99f=null:_0x3bbbe2=null;

}
}var _0x32e98f=_0x3bbbe2?_0x36e5cd['_soundById'](_0x3bbbe2):_0x36e5cd['_inactiveSound']();
if(!_0x32e98f)return null;
_0x3bbbe2&&!_0x34f99f&&(_0x34f99f=_0x32e98f['_sprite']||'__default');
if('loaded'!==_0x36e5cd['_state']){
_0x32e98f['_sprite']=_0x34f99f;
_0x32e98f['_ended']=!0x1;
var _0x335b9b=_0x32e98f['_id'];
_0x36e5cd['_queue']['push']({
'event':'play','action':function(){
_0x36e5cd['play'](_0x335b9b);

}
});
return _0x335b9b;

}if(_0x3bbbe2&&!_0x32e98f['_paused'])return _0x29a521||_0x36e5cd['_loadQueue']('play'),_0x32e98f['_id'];
_0x36e5cd['_webAudio']&&_0x67a01e['_autoResume']();
var _0x1c94a5=Math['max'](0x0,0x0<_0x32e98f['_seek']?_0x32e98f['_seek']:_0x36e5cd['_sprite'][_0x34f99f][0x0]/0x3e8),_0x1eafb9=Math['max'](0x0,(_0x36e5cd['_sprite'][_0x34f99f][0x0]+_0x36e5cd['_sprite'][_0x34f99f][0x1])/0x3e8-_0x1c94a5),_0x475348=0x3e8*_0x1eafb9/Math['abs'](_0x32e98f['_rate']),_0x5ec6a3=_0x36e5cd['_sprite'][_0x34f99f][0x0]/0x3e8,_0x3c3293=(_0x36e5cd['_sprite'][_0x34f99f][0x0]+_0x36e5cd['_sprite'][_0x34f99f][0x1])/0x3e8;
_0x32e98f['_sprite']=_0x34f99f;
_0x32e98f['_ended']=!0x1;
var _0x449169=function(){
_0x32e98f['_paused']=!0x1;
_0x32e98f['_seek']=_0x1c94a5;
_0x32e98f['_start']=_0x5ec6a3;
_0x32e98f['_stop']=_0x3c3293;
_0x32e98f['_loop']=!(!_0x32e98f['_loop']&&!_0x36e5cd['_sprite'][_0x34f99f][0x2]);

};
if(_0x1c94a5>=_0x3c3293)_0x36e5cd['_ended'](_0x32e98f);
else{
var _0x4240fd=_0x32e98f['_node'];
if(_0x36e5cd['_webAudio'])_0x3bbbe2=function(){
_0x36e5cd['_playLock']=!0x1;
_0x449169();
_0x36e5cd['_refreshBuffer'](_0x32e98f);
_0x4240fd['gain']['setValueAtTime'](_0x32e98f['_muted']||_0x36e5cd['_muted']?0x0:_0x32e98f['_volume'],_0x67a01e['ctx']['currentTime']);
_0x32e98f['_playStart']=_0x67a01e['ctx']['currentTime'];
'undefined'===typeof _0x4240fd['bufferSource']['start']?_0x32e98f['_loop']?_0x4240fd['bufferSource']['noteGrainOn'](0x0,_0x1c94a5,0x15180):_0x4240fd['bufferSource']['noteGrainOn'](0x0,_0x1c94a5,_0x1eafb9):_0x32e98f['_loop']?_0x4240fd['bufferSource']['start'](0x0,_0x1c94a5,0x15180):_0x4240fd['bufferSource']['start'](0x0,_0x1c94a5,_0x1eafb9);
Infinity!==_0x475348&&(_0x36e5cd['_endTimers'][_0x32e98f['_id']]=setTimeout(_0x36e5cd['_ended']['bind'](_0x36e5cd,_0x32e98f),_0x475348));
_0x29a521||setTimeout(function(){
_0x36e5cd['_emit']('play',_0x32e98f['_id']);
_0x36e5cd['_loadQueue']();

},0x0);

},'running'===_0x67a01e['state']&&'interrupted'!==_0x67a01e['ctx']['state']?_0x3bbbe2():(_0x36e5cd['_playLock']=!0x0,_0x36e5cd['once']('resume',_0x3bbbe2),_0x36e5cd['_clearTimer'](_0x32e98f['_id']));
else{
var _0x4dc78c=function(){
_0x4240fd['currentTime']=_0x1c94a5;
_0x4240fd['muted']=_0x32e98f['_muted']||_0x36e5cd['_muted']||_0x67a01e['_muted']||_0x4240fd['muted'];
_0x4240fd['volume']=_0x32e98f['_volume']*_0x67a01e['volume']();
_0x4240fd['playbackRate']=_0x32e98f['_rate'];
try{
var _0x2032dc=_0x4240fd['play']();
_0x2032dc&&'undefined'!==typeof Promise&&(_0x2032dc instanceof Promise||'function'===typeof _0x2032dc['then'])?(_0x36e5cd['_playLock']=!0x0,_0x449169(),_0x2032dc['then'](function(){
_0x36e5cd['_playLock']=!0x1;
_0x4240fd['_unlocked']=!0x0;
_0x29a521||(_0x36e5cd['_emit']('play',_0x32e98f['_id']),_0x36e5cd['_loadQueue']());

})['catch'](function(){
_0x36e5cd['_playLock']=!0x1;
_0x36e5cd['_emit']('playerror',_0x32e98f['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x32e98f['_ended']=!0x0;
_0x32e98f['_paused']=!0x0;

})):_0x29a521||(_0x36e5cd['_playLock']=!0x1,_0x449169(),_0x36e5cd['_emit']('play',_0x32e98f['_id']),_0x36e5cd['_loadQueue']());
_0x4240fd['playbackRate']=_0x32e98f['_rate'];
_0x4240fd['paused']?_0x36e5cd['_emit']('playerror',_0x32e98f['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x34f99f||_0x32e98f['_loop']?_0x36e5cd['_endTimers'][_0x32e98f['_id']]=setTimeout(_0x36e5cd['_ended']['bind'](_0x36e5cd,_0x32e98f),_0x475348):(_0x36e5cd['_endTimers'][_0x32e98f['_id']]=function(){
_0x36e5cd['_ended'](_0x32e98f);
_0x4240fd['removeEventListener']('ended',_0x36e5cd['_endTimers'][_0x32e98f['_id']],!0x1);

},_0x4240fd['addEventListener']('ended',_0x36e5cd['_endTimers'][_0x32e98f['_id']],!0x1));

}catch(_0xeb5a96){
_0x36e5cd['_emit']('playerror',_0x32e98f['_id'],_0xeb5a96);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x4240fd['src']&&(_0x4240fd['src']=_0x36e5cd['_src'],_0x4240fd['load']());
_0x3bbbe2=window&&window['ejecta']||!_0x4240fd['readyState']&&_0x67a01e['_navigator']['isCocoonJS'];
if(0x3<=_0x4240fd['readyState']||_0x3bbbe2)_0x4dc78c();
else{
_0x36e5cd['_playLock']=!0x0;
var _0x1efb3f=function(){
_0x4dc78c();
_0x4240fd['removeEventListener'](_0x67a01e['_canPlayEvent'],_0x1efb3f,!0x1);

};
_0x4240fd['addEventListener'](_0x67a01e['_canPlayEvent'],_0x1efb3f,!0x1);
_0x36e5cd['_clearTimer'](_0x32e98f['_id']);

}
}return _0x32e98f['_id'];

}
},'pause':function(_0x1be312,_0x133590){
var _0x436e34=this;
if('loaded'!==_0x436e34['_state']||_0x436e34['_playLock'])return _0x436e34['_queue']['push']({
'event':'pause','action':function(){
_0x436e34['pause'](_0x1be312);

}
}),_0x436e34;
for(var _0xb846f6=_0x436e34['_getSoundIds'](_0x1be312),_0x254b36=0x0;
_0x254b36<_0xb846f6['length'];
_0x254b36++){
_0x436e34['_clearTimer'](_0xb846f6[_0x254b36]);
var _0xc9492f=_0x436e34['_soundById'](_0xb846f6[_0x254b36]);
if(_0xc9492f&&!_0xc9492f['_paused']&&(_0xc9492f['_seek']=_0x436e34['seek'](_0xb846f6[_0x254b36]),_0xc9492f['_rateSeek']=0x0,_0xc9492f['_paused']=!0x0,_0x436e34['_stopFade'](_0xb846f6[_0x254b36]),_0xc9492f['_node']))if(_0x436e34['_webAudio']){
if(!_0xc9492f['_node']['bufferSource'])continue;
'undefined'===typeof _0xc9492f['_node']['bufferSource']['stop']?_0xc9492f['_node']['bufferSource']['noteOff'](0x0):_0xc9492f['_node']['bufferSource']['stop'](0x0);
_0x436e34['_cleanBuffer'](_0xc9492f['_node']);

}else(!isNaN(_0xc9492f['_node']['duration'])||Infinity===_0xc9492f['_node']['duration'])&&_0xc9492f['_node']['pause']();
_0x133590||_0x436e34['_emit']('pause',_0xc9492f?_0xc9492f['_id']:null);

}return _0x436e34;

},'stop':function(_0x51b4a8,_0x1acbc4){
var _0x2adcf8=this;
if('loaded'!==_0x2adcf8['_state']||_0x2adcf8['_playLock'])return _0x2adcf8['_queue']['push']({
'event':'stop','action':function(){
_0x2adcf8['stop'](_0x51b4a8);

}
}),_0x2adcf8;
for(var _0x445757=_0x2adcf8['_getSoundIds'](_0x51b4a8),_0x16704a=0x0;
_0x16704a<_0x445757['length'];
_0x16704a++){
_0x2adcf8['_clearTimer'](_0x445757[_0x16704a]);
var _0x21da08=_0x2adcf8['_soundById'](_0x445757[_0x16704a]);
if(_0x21da08){
_0x21da08['_seek']=_0x21da08['_start']||0x0;
_0x21da08['_rateSeek']=0x0;
_0x21da08['_paused']=!0x0;
_0x21da08['_ended']=!0x0;
_0x2adcf8['_stopFade'](_0x445757[_0x16704a]);
if(_0x21da08['_node'])if(_0x2adcf8['_webAudio'])_0x21da08['_node']['bufferSource']&&('undefined'===typeof _0x21da08['_node']['bufferSource']['stop']?_0x21da08['_node']['bufferSource']['noteOff'](0x0):_0x21da08['_node']['bufferSource']['stop'](0x0),_0x2adcf8['_cleanBuffer'](_0x21da08['_node']));
else if(!isNaN(_0x21da08['_node']['duration'])||Infinity===_0x21da08['_node']['duration'])_0x21da08['_node']['currentTime']=_0x21da08['_start']||0x0,_0x21da08['_node']['pause'](),Infinity===_0x21da08['_node']['duration']&&_0x2adcf8['_clearSound'](_0x21da08['_node']);
_0x1acbc4||_0x2adcf8['_emit']('stop',_0x21da08['_id']);

}
}return _0x2adcf8;

},'mute':function(_0x185934,_0x162fa5){
var _0x4690ff=this;
if('loaded'!==_0x4690ff['_state']||_0x4690ff['_playLock'])return _0x4690ff['_queue']['push']({
'event':'mute','action':function(){
_0x4690ff['mute'](_0x185934,_0x162fa5);

}
}),_0x4690ff;
if('undefined'===typeof _0x162fa5)if('boolean'===typeof _0x185934)_0x4690ff['_muted']=_0x185934;
else return _0x4690ff['_muted'];
for(var _0xb9447f=_0x4690ff['_getSoundIds'](_0x162fa5),_0x16e50d=0x0;
_0x16e50d<_0xb9447f['length'];
_0x16e50d++){
var _0x490d81=_0x4690ff['_soundById'](_0xb9447f[_0x16e50d]);
_0x490d81&&(_0x490d81['_muted']=_0x185934,_0x490d81['_interval']&&_0x4690ff['_stopFade'](_0x490d81['_id']),_0x4690ff['_webAudio']&&_0x490d81['_node']?_0x490d81['_node']['gain']['setValueAtTime'](_0x185934?0x0:_0x490d81['_volume'],_0x67a01e['ctx']['currentTime']):_0x490d81['_node']&&(_0x490d81['_node']['muted']=_0x67a01e['_muted']?!0x0:_0x185934),_0x4690ff['_emit']('mute',_0x490d81['_id']));

}return _0x4690ff;

},'volume':function(){
var _0x57e91e=this,_0xbf51aa=arguments,_0x343549,_0x4aca85;
if(0x0===_0xbf51aa['length'])return _0x57e91e['_volume'];
0x1===_0xbf51aa['length']||0x2===_0xbf51aa['length']&&'undefined'===typeof _0xbf51aa[0x1]?0x0<=_0x57e91e['_getSoundIds']()['indexOf'](_0xbf51aa[0x0])?_0x4aca85=parseInt(_0xbf51aa[0x0],0xa):_0x343549=parseFloat(_0xbf51aa[0x0]):0x2<=_0xbf51aa['length']&&(_0x343549=parseFloat(_0xbf51aa[0x0]),_0x4aca85=parseInt(_0xbf51aa[0x1],0xa));
var _0x4fc7ae;
if('undefined'!==typeof _0x343549&&0x0<=_0x343549&&0x1>=_0x343549){
if('loaded'!==_0x57e91e['_state']||_0x57e91e['_playLock'])return _0x57e91e['_queue']['push']({
'event':'volume','action':function(){
_0x57e91e['volume']['apply'](_0x57e91e,_0xbf51aa);

}
}),_0x57e91e;
'undefined'===typeof _0x4aca85&&(_0x57e91e['_volume']=_0x343549);
_0x4aca85=_0x57e91e['_getSoundIds'](_0x4aca85);
for(var _0x230c98=0x0;
_0x230c98<_0x4aca85['length'];
_0x230c98++)if(_0x4fc7ae=_0x57e91e['_soundById'](_0x4aca85[_0x230c98]))_0x4fc7ae['_volume']=_0x343549,_0xbf51aa[0x2]||_0x57e91e['_stopFade'](_0x4aca85[_0x230c98]),_0x57e91e['_webAudio']&&_0x4fc7ae['_node']&&!_0x4fc7ae['_muted']?_0x4fc7ae['_node']['gain']['setValueAtTime'](_0x343549,_0x67a01e['ctx']['currentTime']):_0x4fc7ae['_node']&&!_0x4fc7ae['_muted']&&(_0x4fc7ae['_node']['volume']=_0x343549*_0x67a01e['volume']()),_0x57e91e['_emit']('volume',_0x4fc7ae['_id']);

}else return(_0x4fc7ae=_0x4aca85?_0x57e91e['_soundById'](_0x4aca85):_0x57e91e['_sounds'][0x0])?_0x4fc7ae['_volume']:0x0;
return _0x57e91e;

},'fade':function(_0x5b402d,_0x5575db,_0x5d188d,_0x42c4b5){
var _0x50bdf2=this;
if('loaded'!==_0x50bdf2['_state']||_0x50bdf2['_playLock'])return _0x50bdf2['_queue']['push']({
'event':'fade','action':function(){
_0x50bdf2['fade'](_0x5b402d,_0x5575db,_0x5d188d,_0x42c4b5);

}
}),_0x50bdf2;
_0x5b402d=Math['min'](Math['max'](0x0,parseFloat(_0x5b402d)),0x1);
_0x5575db=Math['min'](Math['max'](0x0,parseFloat(_0x5575db)),0x1);
_0x5d188d=parseFloat(_0x5d188d);
_0x50bdf2['volume'](_0x5b402d,_0x42c4b5);
for(var _0x5554ad=_0x50bdf2['_getSoundIds'](_0x42c4b5),_0x4f517d=0x0;
_0x4f517d<_0x5554ad['length'];
_0x4f517d++){
var _0x35eebd=_0x50bdf2['_soundById'](_0x5554ad[_0x4f517d]);
if(_0x35eebd){
_0x42c4b5||_0x50bdf2['_stopFade'](_0x5554ad[_0x4f517d]);
if(_0x50bdf2['_webAudio']&&!_0x35eebd['_muted']){
var _0x1c013b=_0x67a01e['ctx']['currentTime'],_0x348acf=_0x1c013b+_0x5d188d/0x3e8;
_0x35eebd['_volume']=_0x5b402d;
_0x35eebd['_node']['gain']['setValueAtTime'](_0x5b402d,_0x1c013b);
_0x35eebd['_node']['gain']['linearRampToValueAtTime'](_0x5575db,_0x348acf);

}_0x50bdf2['_startFadeInterval'](_0x35eebd,_0x5b402d,_0x5575db,_0x5d188d,_0x5554ad[_0x4f517d],'undefined'===typeof _0x42c4b5);

}
}return _0x50bdf2;

},'_startFadeInterval':function(_0x1b5e51,_0x315cf4,_0xa3d67b,_0x120fc3,_0x27b628,_0x4622c9){
var _0x196db6=this,_0x383f6c=_0x315cf4,_0x494782=_0xa3d67b-_0x315cf4;
_0x27b628=Math['abs'](_0x494782/0.01);
_0x27b628=Math['max'](0x4,0x0<_0x27b628?_0x120fc3/_0x27b628:_0x120fc3);
var _0x319b00=Date['now']();
_0x1b5e51['_fadeTo']=_0xa3d67b;
_0x1b5e51['_interval']=setInterval(function(){
var _0x494fcd=(Date['now']()-_0x319b00)/_0x120fc3;
_0x319b00=Date['now']();
_0x383f6c+=_0x494782*_0x494fcd;
_0x383f6c=0x0>_0x494782?Math['max'](_0xa3d67b,_0x383f6c):Math['min'](_0xa3d67b,_0x383f6c);
_0x383f6c=Math['round'](0x64*_0x383f6c)/0x64;
_0x196db6['_webAudio']?_0x1b5e51['_volume']=_0x383f6c:_0x196db6['volume'](_0x383f6c,_0x1b5e51['_id'],!0x0);
_0x4622c9&&(_0x196db6['_volume']=_0x383f6c);
if(_0xa3d67b<_0x315cf4&&_0x383f6c<=_0xa3d67b||_0xa3d67b>_0x315cf4&&_0x383f6c>=_0xa3d67b)clearInterval(_0x1b5e51['_interval']),_0x1b5e51['_interval']=null,_0x1b5e51['_fadeTo']=null,_0x196db6['volume'](_0xa3d67b,_0x1b5e51['_id']),_0x196db6['_emit']('fade',_0x1b5e51['_id']);

},_0x27b628);

},'_stopFade':function(_0x39f00b){
var _0x43348b=this['_soundById'](_0x39f00b);
_0x43348b&&_0x43348b['_interval']&&(this['_webAudio']&&_0x43348b['_node']['gain']['cancelScheduledValues'](_0x67a01e['ctx']['currentTime']),clearInterval(_0x43348b['_interval']),_0x43348b['_interval']=null,this['volume'](_0x43348b['_fadeTo'],_0x39f00b),_0x43348b['_fadeTo']=null,this['_emit']('fade',_0x39f00b));
return this;

},'loop':function(){
var _0x148d83=arguments,_0x2a5eb4,_0x312dfc;
if(0x0===_0x148d83['length'])return this['_loop'];
if(0x1===_0x148d83['length'])if('boolean'===typeof _0x148d83[0x0])this['_loop']=_0x2a5eb4=_0x148d83[0x0];
else return(_0x148d83=this['_soundById'](parseInt(_0x148d83[0x0],0xa)))?_0x148d83['_loop']:!0x1;
else 0x2===_0x148d83['length']&&(_0x2a5eb4=_0x148d83[0x0],_0x312dfc=parseInt(_0x148d83[0x1],0xa));
_0x312dfc=this['_getSoundIds'](_0x312dfc);
for(var _0x335f70=0x0;
_0x335f70<_0x312dfc['length'];
_0x335f70++)if(_0x148d83=this['_soundById'](_0x312dfc[_0x335f70]))if(_0x148d83['_loop']=_0x2a5eb4,this['_webAudio']&&_0x148d83['_node']&&_0x148d83['_node']['bufferSource']&&(_0x148d83['_node']['bufferSource']['loop']=_0x2a5eb4))_0x148d83['_node']['bufferSource']['loopStart']=_0x148d83['_start']||0x0,_0x148d83['_node']['bufferSource']['loopEnd']=_0x148d83['_stop'];
return this;

},'rate':function(){
var _0x4361ae=this,_0x2cbe60=arguments,_0x57b76a,_0x2b4746;
0x0===_0x2cbe60['length']?_0x2b4746=_0x4361ae['_sounds'][0x0]['_id']:0x1===_0x2cbe60['length']?0x0<=_0x4361ae['_getSoundIds']()['indexOf'](_0x2cbe60[0x0])?_0x2b4746=parseInt(_0x2cbe60[0x0],0xa):_0x57b76a=parseFloat(_0x2cbe60[0x0]):0x2===_0x2cbe60['length']&&(_0x57b76a=parseFloat(_0x2cbe60[0x0]),_0x2b4746=parseInt(_0x2cbe60[0x1],0xa));
var _0x416c06;
if('number'===typeof _0x57b76a){
if('loaded'!==_0x4361ae['_state']||_0x4361ae['_playLock'])return _0x4361ae['_queue']['push']({
'event':'rate','action':function(){
_0x4361ae['rate']['apply'](_0x4361ae,_0x2cbe60);

}
}),_0x4361ae;
'undefined'===typeof _0x2b4746&&(_0x4361ae['_rate']=_0x57b76a);
_0x2b4746=_0x4361ae['_getSoundIds'](_0x2b4746);
for(var _0x1c5da0=0x0;
_0x1c5da0<_0x2b4746['length'];
_0x1c5da0++)if(_0x416c06=_0x4361ae['_soundById'](_0x2b4746[_0x1c5da0])){
_0x4361ae['playing'](_0x2b4746[_0x1c5da0])&&(_0x416c06['_rateSeek']=_0x4361ae['seek'](_0x2b4746[_0x1c5da0]),_0x416c06['_playStart']=_0x4361ae['_webAudio']?_0x67a01e['ctx']['currentTime']:_0x416c06['_playStart']);
_0x416c06['_rate']=_0x57b76a;
_0x4361ae['_webAudio']&&_0x416c06['_node']&&_0x416c06['_node']['bufferSource']?_0x416c06['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x57b76a,_0x67a01e['ctx']['currentTime']):_0x416c06['_node']&&(_0x416c06['_node']['playbackRate']=_0x57b76a);
var _0x3d4726=_0x4361ae['seek'](_0x2b4746[_0x1c5da0]),_0x3d4726=0x3e8*((_0x4361ae['_sprite'][_0x416c06['_sprite']][0x0]+_0x4361ae['_sprite'][_0x416c06['_sprite']][0x1])/0x3e8-_0x3d4726)/Math['abs'](_0x416c06['_rate']);
if(_0x4361ae['_endTimers'][_0x2b4746[_0x1c5da0]]||!_0x416c06['_paused'])_0x4361ae['_clearTimer'](_0x2b4746[_0x1c5da0]),_0x4361ae['_endTimers'][_0x2b4746[_0x1c5da0]]=setTimeout(_0x4361ae['_ended']['bind'](_0x4361ae,_0x416c06),_0x3d4726);
_0x4361ae['_emit']('rate',_0x416c06['_id']);

}
}else return(_0x416c06=_0x4361ae['_soundById'](_0x2b4746))?_0x416c06['_rate']:_0x4361ae['_rate'];
return _0x4361ae;

},'seek':function(){
var _0x396549=this,_0x4f7c99=arguments,_0x57004b,_0x3d5a37;
0x0===_0x4f7c99['length']?_0x3d5a37=_0x396549['_sounds'][0x0]['_id']:0x1===_0x4f7c99['length']?0x0<=_0x396549['_getSoundIds']()['indexOf'](_0x4f7c99[0x0])?_0x3d5a37=parseInt(_0x4f7c99[0x0],0xa):_0x396549['_sounds']['length']&&(_0x3d5a37=_0x396549['_sounds'][0x0]['_id'],_0x57004b=parseFloat(_0x4f7c99[0x0])):0x2===_0x4f7c99['length']&&(_0x57004b=parseFloat(_0x4f7c99[0x0]),_0x3d5a37=parseInt(_0x4f7c99[0x1],0xa));
if('undefined'===typeof _0x3d5a37)return _0x396549;
if('loaded'!==_0x396549['_state']||_0x396549['_playLock'])return _0x396549['_queue']['push']({
'event':'seek','action':function(){
_0x396549['seek']['apply'](_0x396549,_0x4f7c99);

}
}),_0x396549;
var _0xd3b3e4=_0x396549['_soundById'](_0x3d5a37);
if(_0xd3b3e4)if('number'===typeof _0x57004b&&0x0<=_0x57004b){
var _0x4f5271=_0x396549['playing'](_0x3d5a37);
_0x4f5271&&_0x396549['pause'](_0x3d5a37,!0x0);
_0xd3b3e4['_seek']=_0x57004b;
_0xd3b3e4['_ended']=!0x1;
_0x396549['_clearTimer'](_0x3d5a37);
!_0x396549['_webAudio']&&_0xd3b3e4['_node']&&!isNaN(_0xd3b3e4['_node']['duration'])&&(_0xd3b3e4['_node']['currentTime']=_0x57004b);
var _0x11148e=function(){
_0x396549['_emit']('seek',_0x3d5a37);
_0x4f5271&&_0x396549['play'](_0x3d5a37,!0x0);

};
if(_0x4f5271&&!_0x396549['_webAudio']){
var _0x49bc68=function(){
_0x396549['_playLock']?setTimeout(_0x49bc68,0x0):_0x11148e();

};
setTimeout(_0x49bc68,0x0);

}else _0x11148e();

}else return _0x396549['_webAudio']?(_0x57004b=_0x396549['playing'](_0x3d5a37)?_0x67a01e['ctx']['currentTime']-_0xd3b3e4['_playStart']:0x0,_0xd3b3e4['_seek']+((_0xd3b3e4['_rateSeek']?_0xd3b3e4['_rateSeek']-_0xd3b3e4['_seek']:0x0)+_0x57004b*Math['abs'](_0xd3b3e4['_rate']))):_0xd3b3e4['_node']['currentTime'];
return _0x396549;

},'playing':function(_0x58162f){
if('number'===typeof _0x58162f)return(_0x58162f=this['_soundById'](_0x58162f))?!_0x58162f['_paused']:!0x1;
for(_0x58162f=0x0;
_0x58162f<this['_sounds']['length'];
_0x58162f++)if(!this['_sounds'][_0x58162f]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x27feb5){
var _0x28669f=this['_duration'];
(_0x27feb5=this['_soundById'](_0x27feb5))&&(_0x28669f=this['_sprite'][_0x27feb5['_sprite']][0x1]/0x3e8);
return _0x28669f;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0xebbd89=this['_sounds'],_0x5c7364=0x0;
_0x5c7364<_0xebbd89['length'];
_0x5c7364++)_0xebbd89[_0x5c7364]['_paused']||this['stop'](_0xebbd89[_0x5c7364]['_id']),this['_webAudio']||(this['_clearSound'](_0xebbd89[_0x5c7364]['_node']),_0xebbd89[_0x5c7364]['_node']['removeEventListener']('error',_0xebbd89[_0x5c7364]['_errorFn'],!0x1),_0xebbd89[_0x5c7364]['_node']['removeEventListener'](_0x67a01e['_canPlayEvent'],_0xebbd89[_0x5c7364]['_loadFn'],!0x1),_0x67a01e['_releaseHtml5Audio'](_0xebbd89[_0x5c7364]['_node'])),delete _0xebbd89[_0x5c7364]['_node'],this['_clearTimer'](_0xebbd89[_0x5c7364]['_id']);
_0x5c7364=_0x67a01e['_howls']['indexOf'](this);
0x0<=_0x5c7364&&_0x67a01e['_howls']['splice'](_0x5c7364,0x1);
_0xebbd89=!0x0;
for(_0x5c7364=0x0;
_0x5c7364<_0x67a01e['_howls']['length'];
_0x5c7364++)if(_0x67a01e['_howls'][_0x5c7364]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x67a01e['_howls'][_0x5c7364]['_src'])){
_0xebbd89=!0x1;
break;

}_0x454466&&_0xebbd89&&delete _0x454466[this['_src']];
_0x67a01e['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x486c54,_0x25cdae,_0xabd7c8,_0x3315e0){
_0x486c54=this['_on'+_0x486c54];
'function'===typeof _0x25cdae&&_0x486c54['push'](_0x3315e0?{
'id':_0xabd7c8,'fn':_0x25cdae,'once':_0x3315e0
}:{
'id':_0xabd7c8,'fn':_0x25cdae
});
return this;

},'off':function(_0x9865a,_0xa009bc,_0x3a2b9c){
var _0x52ce4f=this['_on'+_0x9865a],_0x1ed1ca=0x0;
'number'===typeof _0xa009bc&&(_0x3a2b9c=_0xa009bc,_0xa009bc=null);
if(_0xa009bc||_0x3a2b9c)for(_0x1ed1ca=0x0;
_0x1ed1ca<_0x52ce4f['length'];
_0x1ed1ca++){
if(_0x9865a=_0x3a2b9c===_0x52ce4f[_0x1ed1ca]['id'],_0xa009bc===_0x52ce4f[_0x1ed1ca]['fn']&&_0x9865a||!_0xa009bc&&_0x9865a){
_0x52ce4f['splice'](_0x1ed1ca,0x1);
break;

}
}else if(_0x9865a)this['_on'+_0x9865a]=[];
else{
_0xa009bc=Object['keys'](this);
for(_0x1ed1ca=0x0;
_0x1ed1ca<_0xa009bc['length'];
_0x1ed1ca++)0x0===_0xa009bc[_0x1ed1ca]['indexOf']('_on')&&Array['isArray'](this[_0xa009bc[_0x1ed1ca]])&&(this[_0xa009bc[_0x1ed1ca]]=[]);

}return this;

},'once':function(_0x1cec7d,_0x8fbce4,_0x5aa0bd){
this['on'](_0x1cec7d,_0x8fbce4,_0x5aa0bd,0x1);
return this;

},'_emit':function(_0x30a8f9,_0x4a420d,_0xc2e05d){
for(var _0x3166a0=this['_on'+_0x30a8f9],_0x1c28f6=_0x3166a0['length']-0x1;
0x0<=_0x1c28f6;
_0x1c28f6--)if(!_0x3166a0[_0x1c28f6]['id']||_0x3166a0[_0x1c28f6]['id']===_0x4a420d||'load'===_0x30a8f9)setTimeout(function(_0x1a2cb4){
_0x1a2cb4['call'](this,_0x4a420d,_0xc2e05d);

}['bind'](this,_0x3166a0[_0x1c28f6]['fn']),0x0),_0x3166a0[_0x1c28f6]['once']&&this['off'](_0x30a8f9,_0x3166a0[_0x1c28f6]['fn'],_0x3166a0[_0x1c28f6]['id']);
this['_loadQueue'](_0x30a8f9);
return this;

},'_loadQueue':function(_0x33e75e){
if(0x0<this['_queue']['length']){
var _0x12b5d9=this['_queue'][0x0];
_0x12b5d9['event']===_0x33e75e&&(this['_queue']['shift'](),this['_loadQueue']());
_0x33e75e||_0x12b5d9['action']();

}return this;

},'_ended':function(_0x1ff3a8){
var _0x515c64=_0x1ff3a8['_sprite'];
if(!this['_webAudio']&&_0x1ff3a8['_node']&&!_0x1ff3a8['_node']['paused']&&!_0x1ff3a8['_node']['ended']&&_0x1ff3a8['_node']['currentTime']<_0x1ff3a8['_stop'])return setTimeout(this['_ended']['bind'](this,_0x1ff3a8),0x64),this;
_0x515c64=!(!_0x1ff3a8['_loop']&&!this['_sprite'][_0x515c64][0x2]);
this['_emit']('end',_0x1ff3a8['_id']);
!this['_webAudio']&&_0x515c64&&this['stop'](_0x1ff3a8['_id'],!0x0)['play'](_0x1ff3a8['_id']);
if(this['_webAudio']&&_0x515c64){
this['_emit']('play',_0x1ff3a8['_id']);
_0x1ff3a8['_seek']=_0x1ff3a8['_start']||0x0;
_0x1ff3a8['_rateSeek']=0x0;
_0x1ff3a8['_playStart']=_0x67a01e['ctx']['currentTime'];
var _0x45faa9=0x3e8*(_0x1ff3a8['_stop']-_0x1ff3a8['_start'])/Math['abs'](_0x1ff3a8['_rate']);
this['_endTimers'][_0x1ff3a8['_id']]=setTimeout(this['_ended']['bind'](this,_0x1ff3a8),_0x45faa9);

}this['_webAudio']&&!_0x515c64&&(_0x1ff3a8['_paused']=!0x0,_0x1ff3a8['_ended']=!0x0,_0x1ff3a8['_seek']=_0x1ff3a8['_start']||0x0,_0x1ff3a8['_rateSeek']=0x0,this['_clearTimer'](_0x1ff3a8['_id']),this['_cleanBuffer'](_0x1ff3a8['_node']),_0x67a01e['_autoSuspend']());
!this['_webAudio']&&!_0x515c64&&this['stop'](_0x1ff3a8['_id'],!0x0);
return this;

},'_clearTimer':function(_0x131b62){
if(this['_endTimers'][_0x131b62]){
if('function'!==typeof this['_endTimers'][_0x131b62])clearTimeout(this['_endTimers'][_0x131b62]);
else{
var _0x31eb5d=this['_soundById'](_0x131b62);
_0x31eb5d&&_0x31eb5d['_node']&&_0x31eb5d['_node']['removeEventListener']('ended',this['_endTimers'][_0x131b62],!0x1);

}delete this['_endTimers'][_0x131b62];

}return this;

},'_soundById':function(_0x17a7ef){
for(var _0xfdbe36=0x0;
_0xfdbe36<this['_sounds']['length'];
_0xfdbe36++)if(_0x17a7ef===this['_sounds'][_0xfdbe36]['_id'])return this['_sounds'][_0xfdbe36];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x3b6efc=0x0;
_0x3b6efc<this['_sounds']['length'];
_0x3b6efc++)if(this['_sounds'][_0x3b6efc]['_ended'])return this['_sounds'][_0x3b6efc]['reset']();
return new _0x59002e(this);

},'_drain':function(){
var _0x3a9c7e=this['_pool'],_0x3b7d62=0x0,_0x6bfe18=0x0;
if(!(this['_sounds']['length']<_0x3a9c7e)){
for(_0x6bfe18=0x0;
_0x6bfe18<this['_sounds']['length'];
_0x6bfe18++)this['_sounds'][_0x6bfe18]['_ended']&&_0x3b7d62++;
for(_0x6bfe18=this['_sounds']['length']-0x1;
0x0<=_0x6bfe18&&!(_0x3b7d62<=_0x3a9c7e);
_0x6bfe18--)this['_sounds'][_0x6bfe18]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x6bfe18]['_node']&&this['_sounds'][_0x6bfe18]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x6bfe18,0x1),_0x3b7d62--);

}
},'_getSoundIds':function(_0x1328f7){
if('undefined'===typeof _0x1328f7){
_0x1328f7=[];
for(var _0x49a48a=0x0;
_0x49a48a<this['_sounds']['length'];
_0x49a48a++)_0x1328f7['push'](this['_sounds'][_0x49a48a]['_id']);
return _0x1328f7;

}return[_0x1328f7];

},'_refreshBuffer':function(_0x34a71a){
_0x34a71a['_node']['bufferSource']=_0x67a01e['ctx']['createBufferSource']();
_0x34a71a['_node']['bufferSource']['buffer']=_0x454466[this['_src']];
_0x34a71a['_panner']?_0x34a71a['_node']['bufferSource']['connect'](_0x34a71a['_panner']):_0x34a71a['_node']['bufferSource']['connect'](_0x34a71a['_node']);
if(_0x34a71a['_node']['bufferSource']['loop']=_0x34a71a['_loop'])_0x34a71a['_node']['bufferSource']['loopStart']=_0x34a71a['_start']||0x0,_0x34a71a['_node']['bufferSource']['loopEnd']=_0x34a71a['_stop']||0x0;
_0x34a71a['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x34a71a['_rate'],_0x67a01e['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x1b52c3){
var _0x34c0ef=_0x67a01e['_navigator']&&0x0<=_0x67a01e['_navigator']['vendor']['indexOf']('Apple');
if(_0x67a01e['_scratchBuffer']&&_0x1b52c3['bufferSource']&&(_0x1b52c3['bufferSource']['onended']=null,_0x1b52c3['bufferSource']['disconnect'](0x0),_0x34c0ef))try{
_0x1b52c3['bufferSource']['buffer']=_0x67a01e['_scratchBuffer'];

}catch(_0x272d91){

}_0x1b52c3['bufferSource']=null;
return this;

},'_clearSound':function(_0x409123){
/MSIE |Trident\//['test'](_0x67a01e['_navigator']&&_0x67a01e['_navigator']['userAgent'])||(_0x409123['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x59002e=function(_0x5aea55){
this['_parent']=_0x5aea55;
this['init']();

};
_0x59002e['prototype']={
'init':function(){
var _0x454c20=this['_parent'];
this['_muted']=_0x454c20['_muted'];
this['_loop']=_0x454c20['_loop'];
this['_volume']=_0x454c20['_volume'];
this['_rate']=_0x454c20['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x67a01e['_counter'];
_0x454c20['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x3ef3b6=this['_parent'],_0x25b119=_0x67a01e['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x3ef3b6['_webAudio']?(this['_node']='undefined'===typeof _0x67a01e['ctx']['createGain']?_0x67a01e['ctx']['createGainNode']():_0x67a01e['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x25b119,_0x67a01e['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x67a01e['masterGain'])):_0x67a01e['noAudio']||(this['_node']=_0x67a01e['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x67a01e['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x3ef3b6['_src'],this['_node']['preload']=!0x0===_0x3ef3b6['_preload']?'auto':_0x3ef3b6['_preload'],this['_node']['volume']=_0x25b119*_0x67a01e['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x1284fc=this['_parent'];
this['_muted']=_0x1284fc['_muted'];
this['_loop']=_0x1284fc['_loop'];
this['_volume']=_0x1284fc['_volume'];
this['_rate']=_0x1284fc['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x67a01e['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x46f677=this['_parent'];
_0x46f677['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x46f677['_sprite'])['length']&&(_0x46f677['_sprite']={
'__default':[0x0,0x3e8*_0x46f677['_duration']]
});
'loaded'!==_0x46f677['_state']&&(_0x46f677['_state']='loaded',_0x46f677['_emit']('load'),_0x46f677['_loadQueue']());
this['_node']['removeEventListener'](_0x67a01e['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x454466={

},_0x19998f=function(_0x17d2d8,_0x4fd384){
var _0x37634d=function(){
_0x4fd384['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x6fad3c=function(_0x274786){
_0x274786&&0x0<_0x4fd384['_sounds']['length']?(_0x454466[_0x4fd384['_src']]=_0x274786,_0x2759ba(_0x4fd384,_0x274786)):_0x37634d();

};
'undefined'!==typeof Promise&&0x1===_0x67a01e['ctx']['decodeAudioData']['length']?_0x67a01e['ctx']['decodeAudioData'](_0x17d2d8)['then'](_0x6fad3c)['catch'](_0x37634d):_0x67a01e['ctx']['decodeAudioData'](_0x17d2d8,_0x6fad3c,_0x37634d);

},_0x2759ba=function(_0x190871,_0x1b427f){
_0x1b427f&&!_0x190871['_duration']&&(_0x190871['_duration']=_0x1b427f['duration']);
0x0===Object['keys'](_0x190871['_sprite'])['length']&&(_0x190871['_sprite']={
'__default':[0x0,0x3e8*_0x190871['_duration']]
});
'loaded'!==_0x190871['_state']&&(_0x190871['_state']='loaded',_0x190871['_emit']('load'),_0x190871['_loadQueue']());

},_0x356caf=function(){
if(_0x67a01e['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x67a01e['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x67a01e['ctx']=new webkitAudioContext():_0x67a01e['usingWebAudio']=!0x1;

}catch(_0x5cb79d){
_0x67a01e['usingWebAudio']=!0x1;

}_0x67a01e['ctx']||(_0x67a01e['usingWebAudio']=!0x1);
var _0x49c628=/iP(hone|od|ad)/['test'](_0x67a01e['_navigator']&&_0x67a01e['_navigator']['platform']),_0x4bf479=_0x67a01e['_navigator']&&_0x67a01e['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x4bf479=_0x4bf479?parseInt(_0x4bf479[0x1],0xa):null;
_0x49c628&&_0x4bf479&&0x9>_0x4bf479&&(_0x49c628=/safari/['test'](_0x67a01e['_navigator']&&_0x67a01e['_navigator']['userAgent']['toLowerCase']()),_0x67a01e['_navigator']&&!_0x49c628&&(_0x67a01e['usingWebAudio']=!0x1));
_0x67a01e['usingWebAudio']&&(_0x67a01e['masterGain']='undefined'===typeof _0x67a01e['ctx']['createGain']?_0x67a01e['ctx']['createGainNode']():_0x67a01e['ctx']['createGain'](),_0x67a01e['masterGain']['gain']['setValueAtTime'](_0x67a01e['_muted']?0x0:_0x67a01e['_volume'],_0x67a01e['ctx']['currentTime']),_0x67a01e['masterGain']['connect'](_0x67a01e['ctx']['destination']));
_0x67a01e['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x67a01e,'Howl':_0x5b3298
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x67a01e,exports['Howl']=_0x5b3298);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x195685,global['Howler']=_0x67a01e,global['Howl']=_0x5b3298,global['Sound']=_0x59002e):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x195685,window['Howler']=_0x67a01e,window['Howl']=_0x5b3298,window['Sound']=_0x59002e);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x313416){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x40de7c=this['_howls']['length']-0x1;
0x0<=_0x40de7c;
_0x40de7c--)this['_howls'][_0x40de7c]['stereo'](_0x313416);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x2c9bdb,_0x4c7684,_0x677018){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x4c7684='number'!==typeof _0x4c7684?this['_pos'][0x1]:_0x4c7684;
_0x677018='number'!==typeof _0x677018?this['_pos'][0x2]:_0x677018;
if('number'===typeof _0x2c9bdb)this['_pos']=[_0x2c9bdb,_0x4c7684,_0x677018],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x26b9e1,_0x3f2858,_0xca0586,_0x501790,_0x417f3a,_0x2578a3){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x1d472f=this['_orientation'];
_0x3f2858='number'!==typeof _0x3f2858?_0x1d472f[0x1]:_0x3f2858;
_0xca0586='number'!==typeof _0xca0586?_0x1d472f[0x2]:_0xca0586;
_0x501790='number'!==typeof _0x501790?_0x1d472f[0x3]:_0x501790;
_0x417f3a='number'!==typeof _0x417f3a?_0x1d472f[0x4]:_0x417f3a;
_0x2578a3='number'!==typeof _0x2578a3?_0x1d472f[0x5]:_0x2578a3;
if('number'===typeof _0x26b9e1)this['_orientation']=[_0x26b9e1,_0x3f2858,_0xca0586,_0x501790,_0x417f3a,_0x2578a3],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x26b9e1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x3f2858,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0xca0586,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x501790,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x417f3a,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2578a3,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x26b9e1,_0x3f2858,_0xca0586,_0x501790,_0x417f3a,_0x2578a3);
else return _0x1d472f;
return this;

};
var _0x17cfdb=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x5827ce){
this['_orientation']=_0x5827ce['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x5827ce['stereo']||null;
this['_pos']=_0x5827ce['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5827ce['coneInnerAngle']?_0x5827ce['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x5827ce['coneOuterAngle']?_0x5827ce['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x5827ce['coneOuterGain']?_0x5827ce['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x5827ce['distanceModel']?_0x5827ce['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x5827ce['maxDistance']?_0x5827ce['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x5827ce['panningModel']?_0x5827ce['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x5827ce['refDistance']?_0x5827ce['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x5827ce['rolloffFactor']?_0x5827ce['rolloffFactor']:0x1
};
this['_onstereo']=_0x5827ce['onstereo']?[{
'fn':_0x5827ce['onstereo']
}]:[];
this['_onpos']=_0x5827ce['onpos']?[{
'fn':_0x5827ce['onpos']
}]:[];
this['_onorientation']=_0x5827ce['onorientation']?[{
'fn':_0x5827ce['onorientation']
}]:[];
return _0x17cfdb['call'](this,_0x5827ce);

};
Howl['prototype']['stereo']=function(_0xc6008d,_0x58ab66){
var _0x533d80=this;
if(!_0x533d80['_webAudio'])return _0x533d80;
if('loaded'!==_0x533d80['_state'])return _0x533d80['_queue']['push']({
'event':'stereo','action':function(){
_0x533d80['stereo'](_0xc6008d,_0x58ab66);

}
}),_0x533d80;
var _0x516aa4='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x58ab66)if('number'===typeof _0xc6008d)_0x533d80['_stereo']=_0xc6008d,_0x533d80['_pos']=[_0xc6008d,0x0,0x0];
else return _0x533d80['_stereo'];
for(var _0x393fd8=_0x533d80['_getSoundIds'](_0x58ab66),_0x50936a=0x0;
_0x50936a<_0x393fd8['length'];
_0x50936a++){
var _0x780af8=_0x533d80['_soundById'](_0x393fd8[_0x50936a]);
if(_0x780af8)if('number'===typeof _0xc6008d)_0x780af8['_stereo']=_0xc6008d,_0x780af8['_pos']=[_0xc6008d,0x0,0x0],_0x780af8['_node']&&(_0x780af8['_pannerAttr']['panningModel']='equalpower',(!_0x780af8['_panner']||!_0x780af8['_panner']['pan'])&&_0x4b2959(_0x780af8,_0x516aa4),'spatial'===_0x516aa4?'undefined'!==typeof _0x780af8['_panner']['positionX']?(_0x780af8['_panner']['positionX']['setValueAtTime'](_0xc6008d,Howler['ctx']['currentTime']),_0x780af8['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x780af8['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x780af8['_panner']['setPosition'](_0xc6008d,0x0,0x0):_0x780af8['_panner']['pan']['setValueAtTime'](_0xc6008d,Howler['ctx']['currentTime'])),_0x533d80['_emit']('stereo',_0x780af8['_id']);
else return _0x780af8['_stereo'];

}return _0x533d80;

};
Howl['prototype']['pos']=function(_0x226c9b,_0x1ac747,_0x416738,_0x1cdfc5){
var _0x1f7171=this;
if(!_0x1f7171['_webAudio'])return _0x1f7171;
if('loaded'!==_0x1f7171['_state'])return _0x1f7171['_queue']['push']({
'event':'pos','action':function(){
_0x1f7171['pos'](_0x226c9b,_0x1ac747,_0x416738,_0x1cdfc5);

}
}),_0x1f7171;
_0x1ac747='number'!==typeof _0x1ac747?0x0:_0x1ac747;
_0x416738='number'!==typeof _0x416738?-0.5:_0x416738;
if('undefined'===typeof _0x1cdfc5)if('number'===typeof _0x226c9b)_0x1f7171['_pos']=[_0x226c9b,_0x1ac747,_0x416738];
else return _0x1f7171['_pos'];
for(var _0x1c6869=_0x1f7171['_getSoundIds'](_0x1cdfc5),_0x5f562c=0x0;
_0x5f562c<_0x1c6869['length'];
_0x5f562c++){
var _0x314a66=_0x1f7171['_soundById'](_0x1c6869[_0x5f562c]);
if(_0x314a66)if('number'===typeof _0x226c9b)_0x314a66['_pos']=[_0x226c9b,_0x1ac747,_0x416738],_0x314a66['_node']&&((!_0x314a66['_panner']||_0x314a66['_panner']['pan'])&&_0x4b2959(_0x314a66,'spatial'),'undefined'!==typeof _0x314a66['_panner']['positionX']?(_0x314a66['_panner']['positionX']['setValueAtTime'](_0x226c9b,Howler['ctx']['currentTime']),_0x314a66['_panner']['positionY']['setValueAtTime'](_0x1ac747,Howler['ctx']['currentTime']),_0x314a66['_panner']['positionZ']['setValueAtTime'](_0x416738,Howler['ctx']['currentTime'])):_0x314a66['_panner']['setPosition'](_0x226c9b,_0x1ac747,_0x416738)),_0x1f7171['_emit']('pos',_0x314a66['_id']);
else return _0x314a66['_pos'];

}return _0x1f7171;

};
Howl['prototype']['orientation']=function(_0x242fc4,_0x231a44,_0xca99d3,_0x50413c){
var _0x4fb263=this;
if(!_0x4fb263['_webAudio'])return _0x4fb263;
if('loaded'!==_0x4fb263['_state'])return _0x4fb263['_queue']['push']({
'event':'orientation','action':function(){
_0x4fb263['orientation'](_0x242fc4,_0x231a44,_0xca99d3,_0x50413c);

}
}),_0x4fb263;
_0x231a44='number'!==typeof _0x231a44?_0x4fb263['_orientation'][0x1]:_0x231a44;
_0xca99d3='number'!==typeof _0xca99d3?_0x4fb263['_orientation'][0x2]:_0xca99d3;
if('undefined'===typeof _0x50413c)if('number'===typeof _0x242fc4)_0x4fb263['_orientation']=[_0x242fc4,_0x231a44,_0xca99d3];
else return _0x4fb263['_orientation'];
for(var _0x3668cb=_0x4fb263['_getSoundIds'](_0x50413c),_0x559a96=0x0;
_0x559a96<_0x3668cb['length'];
_0x559a96++){
var _0x554a39=_0x4fb263['_soundById'](_0x3668cb[_0x559a96]);
if(_0x554a39)if('number'===typeof _0x242fc4)_0x554a39['_orientation']=[_0x242fc4,_0x231a44,_0xca99d3],_0x554a39['_node']&&(_0x554a39['_panner']||(_0x554a39['_pos']||(_0x554a39['_pos']=_0x4fb263['_pos']||[0x0,0x0,-0.5]),_0x4b2959(_0x554a39,'spatial')),'undefined'!==typeof _0x554a39['_panner']['orientationX']?(_0x554a39['_panner']['orientationX']['setValueAtTime'](_0x242fc4,Howler['ctx']['currentTime']),_0x554a39['_panner']['orientationY']['setValueAtTime'](_0x231a44,Howler['ctx']['currentTime']),_0x554a39['_panner']['orientationZ']['setValueAtTime'](_0xca99d3,Howler['ctx']['currentTime'])):_0x554a39['_panner']['setOrientation'](_0x242fc4,_0x231a44,_0xca99d3)),_0x4fb263['_emit']('orientation',_0x554a39['_id']);
else return _0x554a39['_orientation'];

}return _0x4fb263;

};
Howl['prototype']['pannerAttr']=function(){
var _0x3225a9=arguments,_0x15014a,_0x733d56;
if(!this['_webAudio'])return this;
if(0x0===_0x3225a9['length'])return this['_pannerAttr'];
if(0x1===_0x3225a9['length'])if('object'===typeof _0x3225a9[0x0])_0x15014a=_0x3225a9[0x0],'undefined'===typeof _0x733d56&&(_0x15014a['pannerAttr']||(_0x15014a['pannerAttr']={
'coneInnerAngle':_0x15014a['coneInnerAngle'],'coneOuterAngle':_0x15014a['coneOuterAngle'],'coneOuterGain':_0x15014a['coneOuterGain'],'distanceModel':_0x15014a['distanceModel'],'maxDistance':_0x15014a['maxDistance'],'refDistance':_0x15014a['refDistance'],'rolloffFactor':_0x15014a['rolloffFactor'],'panningModel':_0x15014a['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x15014a['pannerAttr']['coneInnerAngle']?_0x15014a['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x15014a['pannerAttr']['coneOuterAngle']?_0x15014a['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x15014a['pannerAttr']['coneOuterGain']?_0x15014a['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x15014a['pannerAttr']['distanceModel']?_0x15014a['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x15014a['pannerAttr']['maxDistance']?_0x15014a['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x15014a['pannerAttr']['refDistance']?_0x15014a['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x15014a['pannerAttr']['rolloffFactor']?_0x15014a['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x15014a['pannerAttr']['panningModel']?_0x15014a['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x3225a9=this['_soundById'](parseInt(_0x3225a9[0x0],0xa)))?_0x3225a9['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x3225a9['length']&&(_0x15014a=_0x3225a9[0x0],_0x733d56=parseInt(_0x3225a9[0x1],0xa));
_0x733d56=this['_getSoundIds'](_0x733d56);
for(var _0x277d3e=0x0;
_0x277d3e<_0x733d56['length'];
_0x277d3e++)if(_0x3225a9=this['_soundById'](_0x733d56[_0x277d3e])){
var _0x1ff24e=_0x3225a9['_pannerAttr'],_0x1ff24e={
'coneInnerAngle':'undefined'!==typeof _0x15014a['coneInnerAngle']?_0x15014a['coneInnerAngle']:_0x1ff24e['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x15014a['coneOuterAngle']?_0x15014a['coneOuterAngle']:_0x1ff24e['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x15014a['coneOuterGain']?_0x15014a['coneOuterGain']:_0x1ff24e['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x15014a['distanceModel']?_0x15014a['distanceModel']:_0x1ff24e['distanceModel'],'maxDistance':'undefined'!==typeof _0x15014a['maxDistance']?_0x15014a['maxDistance']:_0x1ff24e['maxDistance'],'refDistance':'undefined'!==typeof _0x15014a['refDistance']?_0x15014a['refDistance']:_0x1ff24e['refDistance'],'rolloffFactor':'undefined'!==typeof _0x15014a['rolloffFactor']?_0x15014a['rolloffFactor']:_0x1ff24e['rolloffFactor'],'panningModel':'undefined'!==typeof _0x15014a['panningModel']?_0x15014a['panningModel']:_0x1ff24e['panningModel']
},_0x4d9cca=_0x3225a9['_panner'];
_0x4d9cca?(_0x4d9cca['coneInnerAngle']=_0x1ff24e['coneInnerAngle'],_0x4d9cca['coneOuterAngle']=_0x1ff24e['coneOuterAngle'],_0x4d9cca['coneOuterGain']=_0x1ff24e['coneOuterGain'],_0x4d9cca['distanceModel']=_0x1ff24e['distanceModel'],_0x4d9cca['maxDistance']=_0x1ff24e['maxDistance'],_0x4d9cca['refDistance']=_0x1ff24e['refDistance'],_0x4d9cca['rolloffFactor']=_0x1ff24e['rolloffFactor'],_0x4d9cca['panningModel']=_0x1ff24e['panningModel']):(_0x3225a9['_pos']||(_0x3225a9['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x4b2959(_0x3225a9,'spatial'));

}return this;

};
var _0xc14c0e=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x499ebf=this['_parent'];
this['_orientation']=_0x499ebf['_orientation'];
this['_stereo']=_0x499ebf['_stereo'];
this['_pos']=_0x499ebf['_pos'];
this['_pannerAttr']=_0x499ebf['_pannerAttr'];
_0xc14c0e['call'](this);
this['_stereo']?_0x499ebf['stereo'](this['_stereo']):this['_pos']&&_0x499ebf['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x5ee2a5=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x5c4b4e=this['_parent'];
this['_orientation']=_0x5c4b4e['_orientation'];
this['_stereo']=_0x5c4b4e['_stereo'];
this['_pos']=_0x5c4b4e['_pos'];
this['_pannerAttr']=_0x5c4b4e['_pannerAttr'];
this['_stereo']?_0x5c4b4e['stereo'](this['_stereo']):this['_pos']?_0x5c4b4e['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x5c4b4e['_refreshBuffer'](this));
return _0x5ee2a5['call'](this);

};
var _0x4b2959=function(_0xe045c6,_0xfd4786){
'spatial'===(_0xfd4786||'spatial')?(_0xe045c6['_panner']=Howler['ctx']['createPanner'](),_0xe045c6['_panner']['coneInnerAngle']=_0xe045c6['_pannerAttr']['coneInnerAngle'],_0xe045c6['_panner']['coneOuterAngle']=_0xe045c6['_pannerAttr']['coneOuterAngle'],_0xe045c6['_panner']['coneOuterGain']=_0xe045c6['_pannerAttr']['coneOuterGain'],_0xe045c6['_panner']['distanceModel']=_0xe045c6['_pannerAttr']['distanceModel'],_0xe045c6['_panner']['maxDistance']=_0xe045c6['_pannerAttr']['maxDistance'],_0xe045c6['_panner']['refDistance']=_0xe045c6['_pannerAttr']['refDistance'],_0xe045c6['_panner']['rolloffFactor']=_0xe045c6['_pannerAttr']['rolloffFactor'],_0xe045c6['_panner']['panningModel']=_0xe045c6['_pannerAttr']['panningModel'],'undefined'!==typeof _0xe045c6['_panner']['positionX']?(_0xe045c6['_panner']['positionX']['setValueAtTime'](_0xe045c6['_pos'][0x0],Howler['ctx']['currentTime']),_0xe045c6['_panner']['positionY']['setValueAtTime'](_0xe045c6['_pos'][0x1],Howler['ctx']['currentTime']),_0xe045c6['_panner']['positionZ']['setValueAtTime'](_0xe045c6['_pos'][0x2],Howler['ctx']['currentTime'])):_0xe045c6['_panner']['setPosition'](_0xe045c6['_pos'][0x0],_0xe045c6['_pos'][0x1],_0xe045c6['_pos'][0x2]),'undefined'!==typeof _0xe045c6['_panner']['orientationX']?(_0xe045c6['_panner']['orientationX']['setValueAtTime'](_0xe045c6['_orientation'][0x0],Howler['ctx']['currentTime']),_0xe045c6['_panner']['orientationY']['setValueAtTime'](_0xe045c6['_orientation'][0x1],Howler['ctx']['currentTime']),_0xe045c6['_panner']['orientationZ']['setValueAtTime'](_0xe045c6['_orientation'][0x2],Howler['ctx']['currentTime'])):_0xe045c6['_panner']['setOrientation'](_0xe045c6['_orientation'][0x0],_0xe045c6['_orientation'][0x1],_0xe045c6['_orientation'][0x2])):(_0xe045c6['_panner']=Howler['ctx']['createStereoPanner'](),_0xe045c6['_panner']['pan']['setValueAtTime'](_0xe045c6['_stereo'],Howler['ctx']['currentTime']));
_0xe045c6['_panner']['connect'](_0xe045c6['_node']);
_0xe045c6['_paused']||_0xe045c6['_parent']['pause'](_0xe045c6['_id'],!0x0)['play'](_0xe045c6['_id'],!0x0);

};

}());
(function(_0x7f8ac7){
Number['prototype']['map']=function(_0x5cde0c,_0x2dade6,_0x2b6af6,_0x1443e4){
return _0x2b6af6+(_0x1443e4-_0x2b6af6)*((this-_0x5cde0c)/(_0x2dade6-_0x5cde0c));

};
Number['prototype']['limit']=function(_0x58b034,_0x40f530){
return Math['min'](_0x40f530,Math['max'](_0x58b034,this));

};
Number['prototype']['round']=function(_0x41d7ab){
_0x41d7ab=Math['pow'](0xa,_0x41d7ab||0x0);
return Math['round'](this*_0x41d7ab)/_0x41d7ab;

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
Array['prototype']['erase']=function(_0x1597f5){
for(var _0x332939=this['length'];
_0x332939--;
)this[_0x332939]===_0x1597f5&&this['splice'](_0x332939,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x40e7b5){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x15b2f2=Array['prototype']['slice']['call'](arguments,0x1),_0x331422=this,_0x1d779a=function(){

},_0xfe7fd9=function(){
return _0x331422['apply'](this instanceof _0x1d779a&&_0x40e7b5?this:_0x40e7b5,_0x15b2f2['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x1d779a['prototype']=this['prototype'];
_0xfe7fd9['prototype']=new _0x1d779a();
return _0xfe7fd9;

};
_0x7f8ac7['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x7f8ac7,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x7f8ac7['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x41179f){
return'#'==_0x41179f['charAt'](0x0)?document['getElementById'](_0x41179f['substr'](0x1)):document['getElementsByTagName'](_0x41179f);

},'$new':function(_0x531cfe){
return document['createElement'](_0x531cfe);

},'copy':function(_0x4a7d36){
if(!_0x4a7d36||'object'!=typeof _0x4a7d36||_0x4a7d36 instanceof HTMLElement||_0x4a7d36 instanceof ig['Class'])return _0x4a7d36;
if(_0x4a7d36 instanceof Array)for(var _0x5e9a38=[],_0x413f59=0x0,_0x5bf4b7=_0x4a7d36['length'];
_0x413f59<_0x5bf4b7;
_0x413f59++)_0x5e9a38[_0x413f59]=ig['copy'](_0x4a7d36[_0x413f59]);
else for(_0x413f59 in(_0x5e9a38={

},_0x4a7d36))_0x5e9a38[_0x413f59]=ig['copy'](_0x4a7d36[_0x413f59]);
return _0x5e9a38;

},'merge':function(_0x43b4f2,_0xb9f632){
for(var _0x108791 in _0xb9f632){
var _0x4e32ac=_0xb9f632[_0x108791];
if('object'!=typeof _0x4e32ac||_0x4e32ac instanceof HTMLElement||_0x4e32ac instanceof ig['Class']||null===_0x4e32ac)_0x43b4f2[_0x108791]=_0x4e32ac;
else{
if(!_0x43b4f2[_0x108791]||'object'!=typeof _0x43b4f2[_0x108791])_0x43b4f2[_0x108791]=_0x4e32ac instanceof Array?[]:{

};
ig['merge'](_0x43b4f2[_0x108791],_0x4e32ac);

}
}return _0x43b4f2;

},'ksort':function(_0xe935b5){
if(!_0xe935b5||'object'!=typeof _0xe935b5)return[];
var _0x376df4=[],_0x54c97c=[],_0x1bb028;
for(_0x1bb028 in _0xe935b5)_0x376df4['push'](_0x1bb028);
_0x376df4['sort']();
for(_0x1bb028=0x0;
_0x1bb028<_0x376df4['length'];
_0x1bb028++)_0x54c97c['push'](_0xe935b5[_0x376df4[_0x1bb028]]);
return _0x54c97c;

},'setVendorAttribute':function(_0x3e2cca,_0x57e87d,_0x24cefe){
var _0x2f491c=_0x57e87d['charAt'](0x0)['toUpperCase']()+_0x57e87d['substr'](0x1);
_0x3e2cca[_0x57e87d]=_0x3e2cca['ms'+_0x2f491c]=_0x3e2cca['moz'+_0x2f491c]=_0x3e2cca['o'+_0x2f491c]=_0x24cefe;

},'getVendorAttribute':function(_0x2e16d7,_0x5a345c){
var _0xf36923=_0x5a345c['charAt'](0x0)['toUpperCase']()+_0x5a345c['substr'](0x1);
return _0x2e16d7[_0x5a345c]||_0x2e16d7['ms'+_0xf36923]||_0x2e16d7['moz'+_0xf36923]||_0x2e16d7['o'+_0xf36923];

},'normalizeVendorAttribute':function(_0x23b697,_0x59c525){
var _0x5a2546=ig['getVendorAttribute'](_0x23b697,_0x59c525);
!_0x23b697[_0x59c525]&&_0x5a2546&&(_0x23b697[_0x59c525]=_0x5a2546);

},'getImagePixels':function(_0x397f4b,_0x3c7e61,_0x5beb01,_0x1a70c5,_0x77410a){
var _0x40b132=ig['$new']('canvas');
_0x40b132['width']=_0x397f4b['width'];
_0x40b132['height']=_0x397f4b['height'];
var _0x328eee=_0x40b132['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x40b132,_0x328eee);
var _0x571f79=ig['getVendorAttribute'](_0x328eee,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x328eee,'getImageDataHD');
var _0x3c50a0=_0x397f4b['width']/_0x571f79,_0xd0c45c=_0x397f4b['height']/_0x571f79;
_0x40b132['width']=Math['ceil'](_0x3c50a0);
_0x40b132['height']=Math['ceil'](_0xd0c45c);
_0x328eee['drawImage'](_0x397f4b,0x0,0x0,_0x3c50a0,_0xd0c45c);
return 0x1===_0x571f79?_0x328eee['getImageData'](_0x3c7e61,_0x5beb01,_0x1a70c5,_0x77410a):_0x328eee['getImageDataHD'](_0x3c7e61,_0x5beb01,_0x1a70c5,_0x77410a);

},'module':function(_0x4ae981){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x4ae981]&&ig['modules'][_0x4ae981]['body'])throw'Module\x20\x27'+_0x4ae981+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x4ae981,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x4ae981]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x312472){
ig['_current']['body']=_0x312472;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x1d193b){
ig['resources']['push'](_0x1d193b);

},'setNocache':function(_0x3cc5eb){
ig['nocache']=_0x3cc5eb?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x4c795e,_0x1790d7){
ig['modules'][_0x4c795e]={
'name':_0x4c795e,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x5a17e9=ig['prefix']+ig['lib']+_0x4c795e['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x24b415=ig['$new']('script');
_0x24b415['type']='text/javascript';
_0x24b415['src']=_0x5a17e9;
_0x24b415['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x24b415['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x4c795e+'\x20at\x20'+_0x5a17e9+'\x20required\x20from\x20'+_0x1790d7;

};
ig['$']('head')[0x0]['appendChild'](_0x24b415);

},'_execModules':function(){
for(var _0x459ca5=!0x1,_0x2ece94=0x0;
_0x2ece94<ig['_loadQueue']['length'];
_0x2ece94++){
for(var _0x2d993f=ig['_loadQueue'][_0x2ece94],_0x5e5957=!0x0,_0x5d44a2=0x0;
_0x5d44a2<_0x2d993f['requires']['length'];
_0x5d44a2++){
var _0x25b7a3=_0x2d993f['requires'][_0x5d44a2];
ig['modules'][_0x25b7a3]?ig['modules'][_0x25b7a3]['loaded']||(_0x5e5957=!0x1):(_0x5e5957=!0x1,ig['_loadScript'](_0x25b7a3,_0x2d993f['name']));

}_0x5e5957&&_0x2d993f['body']&&(ig['_loadQueue']['splice'](_0x2ece94,0x1),_0x2d993f['loaded']=!0x0,_0x2d993f['body'](),_0x459ca5=!0x0,_0x2ece94--);

}if(_0x459ca5)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x459ca5=[];
for(_0x2ece94=0x0;
_0x2ece94<ig['_loadQueue']['length'];
_0x2ece94++){
_0x5e5957=[];
_0x25b7a3=ig['_loadQueue'][_0x2ece94]['requires'];
for(_0x5d44a2=0x0;
_0x5d44a2<_0x25b7a3['length'];
_0x5d44a2++)_0x2d993f=ig['modules'][_0x25b7a3[_0x5d44a2]],(!_0x2d993f||!_0x2d993f['loaded'])&&_0x5e5957['push'](_0x25b7a3[_0x5d44a2]);
_0x459ca5['push'](ig['_loadQueue'][_0x2ece94]['name']+'\x20(requires:\x20'+_0x5e5957['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x459ca5['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x7f8ac7['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x7f8ac7['innerWidth'],'height':_0x7f8ac7['innerHeight']
};
ig['ua']['screen']={
'width':_0x7f8ac7['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x7f8ac7['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x7f8ac7||_0x7f8ac7['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x7f8ac7['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x7f8ac7,'requestAnimationFrame');
if(_0x7f8ac7['requestAnimationFrame']){
var _0x360b36=0x1,_0x497423={

};
_0x7f8ac7['ig']['setAnimation']=function(_0x54bb35,_0x1e99a6){
var _0x4c4737=_0x360b36++;
_0x497423[_0x4c4737]=!0x0;
var _0xd7a28d=function(){
_0x497423[_0x4c4737]&&(_0x7f8ac7['requestAnimationFrame'](_0xd7a28d,_0x1e99a6),_0x54bb35());

};
_0x7f8ac7['requestAnimationFrame'](_0xd7a28d,_0x1e99a6);
return _0x4c4737;

};
_0x7f8ac7['ig']['clearAnimation']=function(_0x4cffb5){
delete _0x497423[_0x4cffb5];

};

}else _0x7f8ac7['ig']['setAnimation']=function(_0x23fbe3){
return _0x7f8ac7['setInterval'](_0x23fbe3,0x3e8/0x3c);

},_0x7f8ac7['ig']['clearAnimation']=function(_0x4d3f57){
_0x7f8ac7['clearInterval'](_0x4d3f57);

};
var _0x32bfb6=!0x1,_0x39f610=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x41f54e=0x0;
_0x7f8ac7['ig']['Class']=function(){

};
var _0x1ce7bc=function(_0x569512){
var _0x408e03=this['prototype'],_0x842611={

},_0x2696c5;
for(_0x2696c5 in _0x569512)'function'==typeof _0x569512[_0x2696c5]&&'function'==typeof _0x408e03[_0x2696c5]&&_0x39f610['test'](_0x569512[_0x2696c5])?(_0x842611[_0x2696c5]=_0x408e03[_0x2696c5],_0x408e03[_0x2696c5]=function(_0x11ab6d,_0x521148){
return function(){
var _0x5efa91=this['parent'];
this['parent']=_0x842611[_0x11ab6d];
var _0x5a52dc=_0x521148['apply'](this,arguments);
this['parent']=_0x5efa91;
return _0x5a52dc;

};

}(_0x2696c5,_0x569512[_0x2696c5])):_0x408e03[_0x2696c5]=_0x569512[_0x2696c5];

};
_0x7f8ac7['ig']['Class']['extend']=function(_0x12e6ae){
function _0x1135c2(){
if(!_0x32bfb6){
if(this['staticInstantiate']){
var _0x597ea1=this['staticInstantiate']['apply'](this,arguments);
if(_0x597ea1)return _0x597ea1;

}for(var _0x53b0f3 in this)'object'==typeof this[_0x53b0f3]&&(this[_0x53b0f3]=ig['copy'](this[_0x53b0f3]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x219802=this['prototype'];
_0x32bfb6=!0x0;
var _0xb45306=new this();
_0x32bfb6=!0x1;
for(var _0x4be729 in _0x12e6ae)_0xb45306[_0x4be729]='function'==typeof _0x12e6ae[_0x4be729]&&'function'==typeof _0x219802[_0x4be729]&&_0x39f610['test'](_0x12e6ae[_0x4be729])?function(_0x126ecf,_0x3361d0){
return function(){
var _0x54bbfe=this['parent'];
this['parent']=_0x219802[_0x126ecf];
var _0x5df787=_0x3361d0['apply'](this,arguments);
this['parent']=_0x54bbfe;
return _0x5df787;

};

}(_0x4be729,_0x12e6ae[_0x4be729]):_0x12e6ae[_0x4be729];
_0x1135c2['prototype']=_0xb45306;
_0x1135c2['prototype']['constructor']=_0x1135c2;
_0x1135c2['extend']=_0x7f8ac7['ig']['Class']['extend'];
_0x1135c2['inject']=_0x1ce7bc;
_0x1135c2['classId']=_0xb45306['classId']=++_0x41f54e;
return _0x1135c2;

};
_0x7f8ac7['ImpactMixin']&&ig['merge'](ig,_0x7f8ac7['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x1aa1d1){
return ig['Image']['cache'][_0x1aa1d1]||null;

},'init':function(_0x130e76){
this['path']=_0x130e76;
this['load']();

},'load':function(_0x1fe76f){
this['loaded']?_0x1fe76f&&_0x1fe76f(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x1fe76f||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x3ede49){
var _0x3a6213=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x47939d=this['width']*_0x3ede49,_0x1079c0=this['height']*_0x3ede49,_0x505859=ig['$new']('canvas');
_0x505859['width']=_0x47939d;
_0x505859['height']=_0x1079c0;
for(var _0x461e2c=_0x505859['getContext']('2d'),_0x2df7d0=_0x461e2c['getImageData'](0x0,0x0,_0x47939d,_0x1079c0),_0x1d0c29=0x0;
_0x1d0c29<_0x1079c0;
_0x1d0c29++)for(var _0x5e41bd=0x0;
_0x5e41bd<_0x47939d;
_0x5e41bd++){
var _0x7e6ff9=0x4*(Math['floor'](_0x1d0c29/_0x3ede49)*this['width']+Math['floor'](_0x5e41bd/_0x3ede49)),_0x1bad62=0x4*(_0x1d0c29*_0x47939d+_0x5e41bd);
_0x2df7d0['data'][_0x1bad62]=_0x3a6213['data'][_0x7e6ff9];
_0x2df7d0['data'][_0x1bad62+0x1]=_0x3a6213['data'][_0x7e6ff9+0x1];
_0x2df7d0['data'][_0x1bad62+0x2]=_0x3a6213['data'][_0x7e6ff9+0x2];
_0x2df7d0['data'][_0x1bad62+0x3]=_0x3a6213['data'][_0x7e6ff9+0x3];

}_0x461e2c['putImageData'](_0x2df7d0,0x0,0x0);
this['data']=_0x505859;

},'draw':function(_0x3b1aaf,_0x1567ba,_0x5e98ad,_0x51f088,_0x5217b0,_0x98287c){
if(this['loaded']){
var _0x386812=ig['system']['scale'];
_0x5217b0=(_0x5217b0?_0x5217b0:this['width'])*_0x386812;
_0x98287c=(_0x98287c?_0x98287c:this['height'])*_0x386812;
ig['system']['context']['drawImage'](this['data'],_0x5e98ad?_0x5e98ad*_0x386812:0x0,_0x51f088?_0x51f088*_0x386812:0x0,_0x5217b0,_0x98287c,ig['system']['getDrawPos'](_0x3b1aaf),ig['system']['getDrawPos'](_0x1567ba),_0x5217b0,_0x98287c);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x5ee703,_0x23a84f,_0x3aca3,_0x4c6b23,_0x515bee,_0x478817,_0xdc30e9){
_0x515bee=_0x515bee?_0x515bee:_0x4c6b23;
if(this['loaded']&&!(_0x4c6b23>this['width']||_0x515bee>this['height'])){
var _0x5d6044=ig['system']['scale'],_0x1e7a5e=Math['floor'](_0x4c6b23*_0x5d6044),_0x45c860=Math['floor'](_0x515bee*_0x5d6044),_0x50eed0=_0x478817?-0x1:0x1,_0x432d8f=_0xdc30e9?-0x1:0x1;
if(_0x478817||_0xdc30e9)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x50eed0,_0x432d8f);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x3aca3*_0x4c6b23)%this['width']*_0x5d6044,Math['floor'](_0x3aca3*_0x4c6b23/this['width'])*_0x515bee*_0x5d6044,_0x1e7a5e,_0x45c860,ig['system']['getDrawPos'](_0x5ee703)*_0x50eed0-(_0x478817?_0x1e7a5e:0x0),ig['system']['getDrawPos'](_0x23a84f)*_0x432d8f-(_0xdc30e9?_0x45c860:0x0),_0x1e7a5e,_0x45c860);
(_0x478817||_0xdc30e9)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x60995d in ig['Image']['cache'])ig['Image']['cache'][_0x60995d]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x39c32b){
this['_loadMetrics'](this['data']);
this['parent'](_0x39c32b);

},'widthForString':function(_0x4f2a09){
if(-0x1!==_0x4f2a09['indexOf']('\x0a')){
_0x4f2a09=_0x4f2a09['split']('\x0a');
for(var _0x32814f=0x0,_0x11d739=0x0;
_0x11d739<_0x4f2a09['length'];
_0x11d739++)_0x32814f=Math['max'](_0x32814f,this['_widthForLine'](_0x4f2a09[_0x11d739]));
return _0x32814f;

}return this['_widthForLine'](_0x4f2a09);

},'_widthForLine':function(_0x2a4eb7){
for(var _0x279d4e=0x0,_0x456d5e=0x0;
_0x456d5e<_0x2a4eb7['length'];
_0x456d5e++)_0x279d4e+=this['widthMap'][_0x2a4eb7['charCodeAt'](_0x456d5e)-this['firstChar']]+this['letterSpacing'];
return _0x279d4e;

},'heightForString':function(_0x3ea934){
return _0x3ea934['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x186472,_0x2ee427,_0x919c3d,_0x2b5684){
'string'!=typeof _0x186472&&(_0x186472=_0x186472['toString']());
if(-0x1!==_0x186472['indexOf']('\x0a')){
_0x186472=_0x186472['split']('\x0a');
for(var _0x542347=this['height']+this['lineSpacing'],_0x5896d7=0x0;
_0x5896d7<_0x186472['length'];
_0x5896d7++)this['draw'](_0x186472[_0x5896d7],_0x2ee427,_0x919c3d+_0x5896d7*_0x542347,_0x2b5684);

}else{
if(_0x2b5684==ig['Font']['ALIGN']['RIGHT']||_0x2b5684==ig['Font']['ALIGN']['CENTER'])_0x5896d7=this['_widthForLine'](_0x186472),_0x2ee427-=_0x2b5684==ig['Font']['ALIGN']['CENTER']?_0x5896d7/0x2:_0x5896d7;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x5896d7=0x0;
_0x5896d7<_0x186472['length'];
_0x5896d7++)_0x2b5684=_0x186472['charCodeAt'](_0x5896d7),_0x2ee427+=this['_drawChar'](_0x2b5684-this['firstChar'],_0x2ee427,_0x919c3d);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x186472['length'];

}
},'_drawChar':function(_0xbb67c2,_0x1628ba,_0x2fa3d8){
if(!this['loaded']||0x0>_0xbb67c2||_0xbb67c2>=this['indices']['length'])return 0x0;
var _0x34b289=ig['system']['scale'],_0x1c5d6d=this['widthMap'][_0xbb67c2]*_0x34b289,_0x578e29=(this['height']-0x2)*_0x34b289;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0xbb67c2]*_0x34b289,0x0,_0x1c5d6d,_0x578e29,ig['system']['getDrawPos'](_0x1628ba),ig['system']['getDrawPos'](_0x2fa3d8),_0x1c5d6d,_0x578e29);
return this['widthMap'][_0xbb67c2]+this['letterSpacing'];

},'_loadMetrics':function(_0x4f65ca){
this['height']=_0x4f65ca['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0xabadee=ig['getImagePixels'](_0x4f65ca,0x0,_0x4f65ca['height']-0x1,_0x4f65ca['width'],0x1),_0x38c2e7=0x0,_0x256f34=0x0,_0x53e62e=0x0;
_0x53e62e<_0x4f65ca['width'];
_0x53e62e++){
var _0x29409e=0x4*_0x53e62e+0x3;
0x7f<_0xabadee['data'][_0x29409e]?_0x256f34++:0x80>_0xabadee['data'][_0x29409e]&&_0x256f34&&(this['widthMap']['push'](_0x256f34),this['indices']['push'](_0x53e62e-_0x256f34),_0x38c2e7++,_0x256f34=0x0);

}this['widthMap']['push'](_0x256f34);
this['indices']['push'](_0x53e62e-_0x256f34);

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
for(var _0xc0e689=new Audio(),_0x177431=0x0;
_0x177431<ig['Sound']['use']['length'];
_0x177431++){
var _0x5e04ee=ig['Sound']['use'][_0x177431];
if(_0xc0e689['canPlayType'](_0x5e04ee['mime'])){
this['format']=_0x5e04ee;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x46676a,_0x3911d6,_0x2605ca){
var _0x2cf9f8=ig['prefix']+_0x46676a['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x46676a]){
if(_0x3911d6&&this['clips'][_0x46676a]['length']<ig['Sound']['channels'])for(_0x3911d6=this['clips'][_0x46676a]['length'];
_0x3911d6<ig['Sound']['channels'];
_0x3911d6++){
var _0x56b593=new Audio(_0x2cf9f8);
_0x56b593['load']();
this['clips'][_0x46676a]['push'](_0x56b593);

}return this['clips'][_0x46676a][0x0];

}var _0x541710=new Audio(_0x2cf9f8);
_0x2605ca&&(_0x541710['addEventListener']('canplaythrough',function _0x47d1ed(_0x1f00be){
_0x541710['removeEventListener']('canplaythrough',_0x47d1ed,!0x1);
_0x2605ca(_0x46676a,!0x0,_0x1f00be);

},!0x1),_0x541710['addEventListener']('error',function(_0x5bbc1a){
_0x2605ca(_0x46676a,!0x1,_0x5bbc1a);

},!0x1));
_0x541710['preload']='auto';
_0x541710['load']();
this['clips'][_0x46676a]=[_0x541710];
if(_0x3911d6)for(_0x3911d6=0x1;
_0x3911d6<ig['Sound']['channels'];
_0x3911d6++)_0x56b593=new Audio(_0x2cf9f8),_0x56b593['load'](),this['clips'][_0x46676a]['push'](_0x56b593);
return _0x541710;

},'get':function(_0x2052aa){
_0x2052aa=this['clips'][_0x2052aa];
for(var _0x2dd8c1=0x0,_0xd3039d;
_0xd3039d=_0x2052aa[_0x2dd8c1++];
)if(_0xd3039d['paused']||_0xd3039d['ended'])return _0xd3039d['ended']&&(_0xd3039d['currentTime']=0x0),_0xd3039d;
_0x2052aa[0x0]['pause']();
_0x2052aa[0x0]['currentTime']=0x0;
return _0x2052aa[0x0];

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

},'add':function(_0x490d12,_0x3c486d){
if(ig['Sound']['enabled']){
var _0x74334a=ig['soundManager']['load'](_0x490d12 instanceof ig['Sound']?_0x490d12['path']:_0x490d12,!0x1);
_0x74334a['loop']=this['_loop'];
_0x74334a['volume']=this['_volume'];
_0x74334a['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x74334a);
_0x3c486d&&(this['namedTracks'][_0x3c486d]=_0x74334a);
this['currentTrack']||(this['currentTrack']=_0x74334a);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x94c0d5){
if(_0x94c0d5&&this['namedTracks'][_0x94c0d5])_0x94c0d5=this['namedTracks'][_0x94c0d5],_0x94c0d5!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x94c0d5);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x166218){
this['_loop']=_0x166218;
for(var _0x3cce9c in this['tracks'])this['tracks'][_0x3cce9c]['loop']=_0x166218;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0xff6e39){
this['_volume']=_0xff6e39['limit'](0x0,0x1);
for(var _0x10a900 in this['tracks'])this['tracks'][_0x10a900]['volume']=this['_volume'];

},'fadeOut':function(_0x334c9a){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x334c9a),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x54ed78=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x54ed78?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x54ed78;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x1e403d,_0x4e89e3){
this['path']=_0x1e403d;
this['multiChannel']=!0x1!==_0x4e89e3;
this['load']();

},'load':function(_0x1e6804){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1e6804):ig['addResource'](this):_0x1e6804&&_0x1e6804(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x216472,_0x5a2ada){
this['gameClass']=_0x216472;
this['resources']=_0x5a2ada;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0xe399cc=0x0;
_0xe399cc<this['resources']['length'];
_0xe399cc++)this['_unloaded']['push'](this['resources'][_0xe399cc]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x79c8a6=0x0;
_0x79c8a6<this['resources']['length'];
_0x79c8a6++)this['loadResource'](this['resources'][_0x79c8a6]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x12b7fa){
_0x12b7fa['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x4abf65,_0x250ba1){
if(_0x250ba1)this['_unloaded']['erase'](_0x4abf65);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x4abf65;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x31237e){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x31237e||0x0;

},'set':function(_0x4fdde0){
this['target']=_0x4fdde0||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x39f0ae=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x39f0ae;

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
var _0x2b7c6c=Date['now']();
ig['Timer']['time']+=Math['min']((_0x2b7c6c-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x2b7c6c;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x7e3ab7,_0x4882d4,_0x2c34a7,_0x7804c6,_0x3848e6){
this['fps']=_0x4882d4;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x7e3ab7);
this['resize'](_0x2c34a7,_0x7804c6,_0x3848e6);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x16a536,_0x26584d,_0x22cc2b){
this['width']=_0x16a536;
this['height']=_0x26584d;
this['scale']=_0x22cc2b||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x321cd1){
this['running']?this['newGameClass']=_0x321cd1:this['setGameNow'](_0x321cd1);

},'setGameNow':function(_0xa4e437){
ig['game']=new _0xa4e437();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5da02f){
if('function'==typeof _0x5da02f['run'])this['delegate']=_0x5da02f,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x3838f0){
this['context']['fillStyle']=_0x3838f0;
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
'AUTHENTIC':function(_0x26ec82){
return Math['round'](_0x26ec82)*this['scale'];

},'SMOOTH':function(_0x559dc0){
return Math['round'](_0x559dc0*this['scale']);

},'SUBPIXEL':function(_0x2c281d){
return _0x2c281d*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x84169a,_0x2bbf58){
ig['setVendorAttribute'](_0x2bbf58,'imageSmoothingEnabled',!0x1);
_0x84169a['style']['imageRendering']='-moz-crisp-edges';
_0x84169a['style']['imageRendering']='-o-crisp-edges';
_0x84169a['style']['imageRendering']='-webkit-optimize-contrast';
_0x84169a['style']['imageRendering']='crisp-edges';
_0x84169a['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x4a0d56,_0x2e78fa){
ig['setVendorAttribute'](_0x2e78fa,'imageSmoothingEnabled',!0x0);
_0x4a0d56['style']['imageRendering']='';
_0x4a0d56['style']['msInterpolationMode']='';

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
var _0x1b1061=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x1b1061,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x1b1061,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x1b1061,!0x1);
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

},'mousewheel':function(_0x4c4e7a){
var _0x3277c2=this['bindings'][0x0<(_0x4c4e7a['wheelDelta']?_0x4c4e7a['wheelDelta']:-0x1*_0x4c4e7a['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x3277c2&&(this['actions'][_0x3277c2]=!0x0,this['presses'][_0x3277c2]=!0x0,this['delayedKeyup'][_0x3277c2]=!0x0,_0x4c4e7a['stopPropagation'](),_0x4c4e7a['preventDefault']());

},'mousemove':function(_0x1c4507){
var _0x18bf0d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x18bf0d=ig['system']['scale']*(_0x18bf0d/ ig['system']['realWidth']),_0x313c57={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x313c57=ig['system']['canvas']['getBoundingClientRect']());
_0x1c4507=_0x1c4507['touches']?_0x1c4507['touches'][0x0]:_0x1c4507;
this['mouse']['x']=(_0x1c4507['clientX']-_0x313c57['left'])/_0x18bf0d;
this['mouse']['y']=(_0x1c4507['clientY']-_0x313c57['top'])/_0x18bf0d;

},'contextmenu':function(_0x45450d){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x45450d['stopPropagation'](),_0x45450d['preventDefault']());

},'keydown':function(_0x531ee0){
var _0x471a09=_0x531ee0['target']['tagName'];
if(!('INPUT'==_0x471a09||'TEXTAREA'==_0x471a09))if(_0x471a09='keydown'==_0x531ee0['type']?_0x531ee0['keyCode']:0x2==_0x531ee0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x531ee0['type']||'mousedown'==_0x531ee0['type'])&&this['mousemove'](_0x531ee0),_0x471a09=this['bindings'][_0x471a09])this['actions'][_0x471a09]=!0x0,this['locks'][_0x471a09]||(this['presses'][_0x471a09]=!0x0,this['locks'][_0x471a09]=!0x0),_0x531ee0['stopPropagation'](),_0x531ee0['preventDefault']();

},'keyup':function(_0x4c9076){
var _0xe5da7c=_0x4c9076['target']['tagName'];
if(!('INPUT'==_0xe5da7c||'TEXTAREA'==_0xe5da7c))if(_0xe5da7c=this['bindings']['keyup'==_0x4c9076['type']?_0x4c9076['keyCode']:0x2==_0x4c9076['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0xe5da7c]=!0x0,_0x4c9076['stopPropagation'](),_0x4c9076['preventDefault']();

},'devicemotion':function(_0x3759ef){
this['accel']=_0x3759ef['accelerationIncludingGravity'];

},'bind':function(_0x5c6aa0,_0x3e2003){
0x0>_0x5c6aa0?this['initMouse']():0x0<_0x5c6aa0&&this['initKeyboard']();
this['bindings'][_0x5c6aa0]=_0x3e2003;

},'bindTouch':function(_0xd2874,_0x585554){
var _0x32e677=ig['$'](_0xd2874),_0x38f078=this;
_0x32e677['addEventListener']('touchstart',function(_0x2b6f10){
_0x38f078['touchStart'](_0x2b6f10,_0x585554);

},!0x1);
_0x32e677['addEventListener']('touchend',function(_0x365f75){
_0x38f078['touchEnd'](_0x365f75,_0x585554);

},!0x1);
_0x32e677['addEventListener']('MSPointerDown',function(_0x48ef99){
_0x38f078['touchStart'](_0x48ef99,_0x585554);

},!0x1);
_0x32e677['addEventListener']('MSPointerUp',function(_0x4405ab){
_0x38f078['touchEnd'](_0x4405ab,_0x585554);

},!0x1);

},'unbind':function(_0x1eb63c){
this['delayedKeyup'][this['bindings'][_0x1eb63c]]=!0x0;
this['bindings'][_0x1eb63c]=null;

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

},'state':function(_0x51499f){
return this['actions'][_0x51499f];

},'pressed':function(_0x2dcfbd){
return this['presses'][_0x2dcfbd];

},'released':function(_0x25844a){
return!!this['delayedKeyup'][_0x25844a];

},'clearPressed':function(){
for(var _0x933eb5 in this['delayedKeyup'])this['actions'][_0x933eb5]=!0x1,this['locks'][_0x933eb5]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x50029e,_0x415884){
this['actions'][_0x415884]=!0x0;
this['presses'][_0x415884]=!0x0;
_0x50029e['stopPropagation']();
_0x50029e['preventDefault']();
return!0x1;

},'touchEnd':function(_0x2a2923,_0x4fee43){
this['delayedKeyup'][_0x4fee43]=!0x0;
_0x2a2923['stopPropagation']();
_0x2a2923['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x2fc40e,_0x3053f5,_0x264678,_0x13b779,_0x1a8a60,_0x53b101,_0x2a6f26){
ig['system']=new ig['System'](_0x2fc40e,_0x264678,_0x13b779,_0x1a8a60,_0x53b101||0x1);
ig['input']=new ig['Input']();
ig['ready']=!0x0;
new(_0x2a6f26||ig['Loader'])(_0x3053f5,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0xa3f85f,_0x34a10d,_0x138094){
this['width']=_0x34a10d;
this['height']=_0x138094;
this['image']=new ig['Image'](_0xa3f85f);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x3c2d67,_0x16f854,_0x48b815,_0x409a27){
this['sheet']=_0x3c2d67;
this['pivot']={
'x':_0x3c2d67['width']/0x2,'y':_0x3c2d67['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x16f854;
this['sequence']=_0x48b815;
this['stop']=!!_0x409a27;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x479527){
this['timer']['set'](this['frameTime']*-_0x479527-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x48471f=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x48471f/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x48471f%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x56e990,_0x427902){
var _0x2c787b=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x56e990>ig['system']['width']||_0x427902>ig['system']['height']||(0x0>_0x56e990+_0x2c787b||0x0>_0x427902+_0x2c787b)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x56e990,_0x427902,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x56e990+this['pivot']['x']),ig['system']['getDrawPos'](_0x427902+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x211313,_0xa48aa2,_0x1bd208){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x211313;
this['pos']['y']=this['last']['y']=_0xa48aa2;
ig['merge'](this,_0x1bd208);

},'reset':function(_0x3e2d76,_0x134bfa,_0x482a60){
var _0xe78ed0=this['constructor']['prototype'];
this['pos']['x']=_0x3e2d76;
this['pos']['y']=_0x134bfa;
this['last']['x']=_0x3e2d76;
this['last']['y']=_0x134bfa;
this['vel']['x']=_0xe78ed0['vel']['x'];
this['vel']['y']=_0xe78ed0['vel']['y'];
this['accel']['x']=_0xe78ed0['accel']['x'];
this['accel']['y']=_0xe78ed0['accel']['y'];
this['health']=_0xe78ed0['health'];
this['_killed']=_0xe78ed0['_killed'];
this['standing']=_0xe78ed0['standing'];
this['type']=_0xe78ed0['type'];
this['checkAgainst']=_0xe78ed0['checkAgainst'];
this['collides']=_0xe78ed0['collides'];
ig['merge'](this,_0x482a60);

},'addAnim':function(_0x36cd19,_0x589404,_0x5bb7da,_0x5bdca9){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x36cd19+'\x20to.';
_0x589404=new ig['Animation'](this['animSheet'],_0x589404,_0x5bb7da,_0x5bdca9);
this['anims'][_0x36cd19]=_0x589404;
this['currentAnim']||(this['currentAnim']=_0x589404);
return _0x589404;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x5b76f2=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x5b76f2);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x3a074f,_0x2bd5a2,_0x1bd9ff,_0x35c9c1){
return _0x2bd5a2?(_0x3a074f+_0x2bd5a2*ig['system']['tick'])['limit'](-_0x35c9c1,_0x35c9c1):_0x1bd9ff?(_0x2bd5a2=_0x1bd9ff*ig['system']['tick'],0x0<_0x3a074f-_0x2bd5a2?_0x3a074f-_0x2bd5a2:0x0>_0x3a074f+_0x2bd5a2?_0x3a074f+_0x2bd5a2:0x0):_0x3a074f['limit'](-_0x35c9c1,_0x35c9c1);

},'handleMovementTrace':function(_0x36e0a4){
this['standing']=!0x1;
_0x36e0a4['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x36e0a4['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x36e0a4['collision']['slope']){
var _0x525078=_0x36e0a4['collision']['slope'];
if(0x0<this['bounciness']){
var _0x84f4b6=this['vel']['x']*_0x525078['nx']+this['vel']['y']*_0x525078['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x525078['nx']*_0x84f4b6)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x525078['ny']*_0x84f4b6)*this['bounciness'];

}else _0x84f4b6=(this['vel']['x']*_0x525078['x']+this['vel']['y']*_0x525078['y'])/(_0x525078['x']*_0x525078['x']+_0x525078['y']*_0x525078['y']),this['vel']['x']=_0x525078['x']*_0x84f4b6,this['vel']['y']=_0x525078['y']*_0x84f4b6,_0x525078=Math['atan2'](_0x525078['x'],_0x525078['y']),_0x525078>this['slopeStanding']['min']&&_0x525078<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x36e0a4['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xf5a14d){
this['health']-=_0xf5a14d;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x2e3c1b){
return!(this['pos']['x']>=_0x2e3c1b['pos']['x']+_0x2e3c1b['size']['x']||this['pos']['x']+this['size']['x']<=_0x2e3c1b['pos']['x']||this['pos']['y']>=_0x2e3c1b['pos']['y']+_0x2e3c1b['size']['y']||this['pos']['y']+this['size']['y']<=_0x2e3c1b['pos']['y']);

},'distanceTo':function(_0x53c130){
var _0x5ccf9f=this['pos']['x']+this['size']['x']/0x2-(_0x53c130['pos']['x']+_0x53c130['size']['x']/0x2);
_0x53c130=this['pos']['y']+this['size']['y']/0x2-(_0x53c130['pos']['y']+_0x53c130['size']['y']/0x2);
return Math['sqrt'](_0x5ccf9f*_0x5ccf9f+_0x53c130*_0x53c130);

},'angleTo':function(_0x2f5de7){
return Math['atan2'](_0x2f5de7['pos']['y']+_0x2f5de7['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x2f5de7['pos']['x']+_0x2f5de7['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x4bfd63,_0x4a7e81){
_0x4bfd63['checkAgainst']&_0x4a7e81['type']&&_0x4bfd63['check'](_0x4a7e81);
_0x4a7e81['checkAgainst']&_0x4bfd63['type']&&_0x4a7e81['check'](_0x4bfd63);
_0x4bfd63['collides']&&_0x4a7e81['collides']&&_0x4bfd63['collides']+_0x4a7e81['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x4bfd63,_0x4a7e81);

};
ig['Entity']['solveCollision']=function(_0x3bc37e,_0x436932){
var _0x32f0cb=null;
if(_0x3bc37e['collides']==ig['Entity']['COLLIDES']['LITE']||_0x436932['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x32f0cb=_0x3bc37e;
else if(_0x436932['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3bc37e['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x32f0cb=_0x436932;
_0x3bc37e['last']['x']+_0x3bc37e['size']['x']>_0x436932['last']['x']&&_0x3bc37e['last']['x']<_0x436932['last']['x']+_0x436932['size']['x']?(_0x3bc37e['last']['y']<_0x436932['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3bc37e,_0x436932,_0x32f0cb):ig['Entity']['seperateOnYAxis'](_0x436932,_0x3bc37e,_0x32f0cb),_0x3bc37e['collideWith'](_0x436932,'y'),_0x436932['collideWith'](_0x3bc37e,'y')):_0x3bc37e['last']['y']+_0x3bc37e['size']['y']>_0x436932['last']['y']&&_0x3bc37e['last']['y']<_0x436932['last']['y']+_0x436932['size']['y']&&(_0x3bc37e['last']['x']<_0x436932['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3bc37e,_0x436932,_0x32f0cb):ig['Entity']['seperateOnXAxis'](_0x436932,_0x3bc37e,_0x32f0cb),_0x3bc37e['collideWith'](_0x436932,'x'),_0x436932['collideWith'](_0x3bc37e,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x2035f5,_0x5dce3a,_0x22149d){
var _0x33b507=_0x2035f5['pos']['x']+_0x2035f5['size']['x']-_0x5dce3a['pos']['x'];
_0x22149d?(_0x22149d['vel']['x']=-_0x22149d['vel']['x']*_0x22149d['bounciness']+(_0x2035f5===_0x22149d?_0x5dce3a:_0x2035f5)['vel']['x'],_0x5dce3a=ig['game']['collisionMap']['trace'](_0x22149d['pos']['x'],_0x22149d['pos']['y'],_0x22149d==_0x2035f5?-_0x33b507:_0x33b507,0x0,_0x22149d['size']['x'],_0x22149d['size']['y']),_0x22149d['pos']['x']=_0x5dce3a['pos']['x']):(_0x22149d=(_0x2035f5['vel']['x']-_0x5dce3a['vel']['x'])/0x2,_0x2035f5['vel']['x']=-_0x22149d,_0x5dce3a['vel']['x']=_0x22149d,_0x22149d=ig['game']['collisionMap']['trace'](_0x2035f5['pos']['x'],_0x2035f5['pos']['y'],-_0x33b507/0x2,0x0,_0x2035f5['size']['x'],_0x2035f5['size']['y']),_0x2035f5['pos']['x']=Math['floor'](_0x22149d['pos']['x']),_0x2035f5=ig['game']['collisionMap']['trace'](_0x5dce3a['pos']['x'],_0x5dce3a['pos']['y'],_0x33b507/0x2,0x0,_0x5dce3a['size']['x'],_0x5dce3a['size']['y']),_0x5dce3a['pos']['x']=Math['ceil'](_0x2035f5['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x582bb6,_0x34df91,_0x4826ba){
var _0x23f0f3=_0x582bb6['pos']['y']+_0x582bb6['size']['y']-_0x34df91['pos']['y'];
if(_0x4826ba){
_0x34df91=_0x582bb6===_0x4826ba?_0x34df91:_0x582bb6;
_0x4826ba['vel']['y']=-_0x4826ba['vel']['y']*_0x4826ba['bounciness']+_0x34df91['vel']['y'];
var _0x140918=0x0;
_0x4826ba==_0x582bb6&&Math['abs'](_0x4826ba['vel']['y']-_0x34df91['vel']['y'])<_0x4826ba['minBounceVelocity']&&(_0x4826ba['standing']=!0x0,_0x140918=_0x34df91['vel']['x']*ig['system']['tick']);
_0x582bb6=ig['game']['collisionMap']['trace'](_0x4826ba['pos']['x'],_0x4826ba['pos']['y'],_0x140918,_0x4826ba==_0x582bb6?-_0x23f0f3:_0x23f0f3,_0x4826ba['size']['x'],_0x4826ba['size']['y']);
_0x4826ba['pos']['y']=_0x582bb6['pos']['y'];
_0x4826ba['pos']['x']=_0x582bb6['pos']['x'];

}else ig['game']['gravity']&&(_0x34df91['standing']||0x0<_0x582bb6['vel']['y'])?(_0x4826ba=ig['game']['collisionMap']['trace'](_0x582bb6['pos']['x'],_0x582bb6['pos']['y'],0x0,-(_0x582bb6['pos']['y']+_0x582bb6['size']['y']-_0x34df91['pos']['y']),_0x582bb6['size']['x'],_0x582bb6['size']['y']),_0x582bb6['pos']['y']=_0x4826ba['pos']['y'],0x0<_0x582bb6['bounciness']&&_0x582bb6['vel']['y']>_0x582bb6['minBounceVelocity']?_0x582bb6['vel']['y']*=-_0x582bb6['bounciness']:(_0x582bb6['standing']=!0x0,_0x582bb6['vel']['y']=0x0)):(_0x4826ba=(_0x582bb6['vel']['y']-_0x34df91['vel']['y'])/0x2,_0x582bb6['vel']['y']=-_0x4826ba,_0x34df91['vel']['y']=_0x4826ba,_0x140918=_0x34df91['vel']['x']*ig['system']['tick'],_0x4826ba=ig['game']['collisionMap']['trace'](_0x582bb6['pos']['x'],_0x582bb6['pos']['y'],_0x140918,-_0x23f0f3/0x2,_0x582bb6['size']['x'],_0x582bb6['size']['y']),_0x582bb6['pos']['y']=_0x4826ba['pos']['y'],_0x582bb6=ig['game']['collisionMap']['trace'](_0x34df91['pos']['x'],_0x34df91['pos']['y'],0x0,_0x23f0f3/0x2,_0x34df91['size']['x'],_0x34df91['size']['y']),_0x34df91['pos']['y']=_0x582bb6['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x2fd284,_0x3cb4e9){
this['tilesize']=_0x2fd284;
this['data']=_0x3cb4e9;
this['height']=_0x3cb4e9['length'];
this['width']=_0x3cb4e9[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x5811c9,_0x2c0eac){
var _0x4e348c=Math['floor'](_0x5811c9/this['tilesize']),_0xef1aa3=Math['floor'](_0x2c0eac/this['tilesize']);
return 0x0<=_0x4e348c&&_0x4e348c<this['width']&&0x0<=_0xef1aa3&&_0xef1aa3<this['height']?this['data'][_0xef1aa3][_0x4e348c]:0x0;

},'setTile':function(_0x45b1c1,_0x103eb6,_0xd0f3fa){
_0x45b1c1=Math['floor'](_0x45b1c1/this['tilesize']);
_0x103eb6=Math['floor'](_0x103eb6/this['tilesize']);
0x0<=_0x45b1c1&&_0x45b1c1<this['width']&&0x0<=_0x103eb6&&_0x103eb6<this['height']&&(this['data'][_0x103eb6][_0x45b1c1]=_0xd0f3fa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x4dad0c,_0x49ea2f,_0x4b0ebf){
this['parent'](_0x4dad0c,_0x49ea2f);
this['tiledef']=_0x4b0ebf||ig['CollisionMap']['defaultTileDef'];
for(var _0x14216c in this['tiledef'])_0x14216c|0x0>this['lastSlope']&&(this['lastSlope']=_0x14216c|0x0);

},'trace':function(_0x56959e,_0x29ede7,_0x330d2e,_0x25b503,_0x1e2160,_0x204675){
var _0x3f0382={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x56959e,'y':_0x29ede7
},'tile':{
'x':0x0,'y':0x0
}
},_0x54a197=Math['ceil'](Math['max'](Math['abs'](_0x330d2e),Math['abs'](_0x25b503))/this['tilesize']);
if(0x1<_0x54a197)for(var _0x47a505=_0x330d2e/_0x54a197,_0x2658ba=_0x25b503/_0x54a197,_0x347759=0x0;
_0x347759<_0x54a197&&(_0x47a505||_0x2658ba)&&!(this['_traceStep'](_0x3f0382,_0x56959e,_0x29ede7,_0x47a505,_0x2658ba,_0x1e2160,_0x204675,_0x330d2e,_0x25b503,_0x347759),_0x56959e=_0x3f0382['pos']['x'],_0x29ede7=_0x3f0382['pos']['y'],_0x3f0382['collision']['x']&&(_0x330d2e=_0x47a505=0x0),_0x3f0382['collision']['y']&&(_0x25b503=_0x2658ba=0x0),_0x3f0382['collision']['slope']);
_0x347759++);
else this['_traceStep'](_0x3f0382,_0x56959e,_0x29ede7,_0x330d2e,_0x25b503,_0x1e2160,_0x204675,_0x330d2e,_0x25b503,0x0);
return _0x3f0382;

},'_traceStep':function(_0x50e51d,_0x2f7577,_0x517c1f,_0x2d7df4,_0x1e1069,_0xcf866e,_0x429554,_0x51c538,_0x39f304,_0x500fc9){
_0x50e51d['pos']['x']+=_0x2d7df4;
_0x50e51d['pos']['y']+=_0x1e1069;
var _0x4986a3=0x0;
if(_0x2d7df4){
var _0x1e04a4=0x0<_0x2d7df4?_0xcf866e:0x0,_0x22ba67=0x0>_0x2d7df4?this['tilesize']:0x0,_0x4986a3=Math['max'](Math['floor'](_0x517c1f/this['tilesize']),0x0),_0x1e92d0=Math['min'](Math['ceil']((_0x517c1f+_0x429554)/this['tilesize']),this['height']);
_0x2d7df4=Math['floor']((_0x50e51d['pos']['x']+_0x1e04a4)/this['tilesize']);
var _0x10b757=Math['floor']((_0x2f7577+_0x1e04a4)/this['tilesize']);
if(0x0<_0x500fc9||_0x2d7df4==_0x10b757||0x0>_0x10b757||_0x10b757>=this['width'])_0x10b757=-0x1;
if(0x0<=_0x2d7df4&&_0x2d7df4<this['width'])for(var _0x17fcde=_0x4986a3;
_0x17fcde<_0x1e92d0&&!(-0x1!=_0x10b757&&(_0x4986a3=this['data'][_0x17fcde][_0x10b757],0x1<_0x4986a3&&_0x4986a3<=this['lastSlope']&&this['_checkTileDef'](_0x50e51d,_0x4986a3,_0x2f7577,_0x517c1f,_0x51c538,_0x39f304,_0xcf866e,_0x429554,_0x10b757,_0x17fcde)));
_0x17fcde++)if(_0x4986a3=this['data'][_0x17fcde][_0x2d7df4],0x1==_0x4986a3||_0x4986a3>this['lastSlope']||0x1<_0x4986a3&&this['_checkTileDef'](_0x50e51d,_0x4986a3,_0x2f7577,_0x517c1f,_0x51c538,_0x39f304,_0xcf866e,_0x429554,_0x2d7df4,_0x17fcde)){
if(0x1<_0x4986a3&&_0x4986a3<=this['lastSlope']&&_0x50e51d['collision']['slope'])break;
_0x50e51d['collision']['x']=!0x0;
_0x50e51d['tile']['x']=_0x4986a3;
_0x2f7577=_0x50e51d['pos']['x']=_0x2d7df4*this['tilesize']-_0x1e04a4+_0x22ba67;
_0x51c538=0x0;
break;

}
}if(_0x1e1069){
_0x1e04a4=0x0<_0x1e1069?_0x429554:0x0;
_0x1e1069=0x0>_0x1e1069?this['tilesize']:0x0;
_0x4986a3=Math['max'](Math['floor'](_0x50e51d['pos']['x']/this['tilesize']),0x0);
_0x22ba67=Math['min'](Math['ceil']((_0x50e51d['pos']['x']+_0xcf866e)/this['tilesize']),this['width']);
_0x17fcde=Math['floor']((_0x50e51d['pos']['y']+_0x1e04a4)/this['tilesize']);
_0x1e92d0=Math['floor']((_0x517c1f+_0x1e04a4)/this['tilesize']);
if(0x0<_0x500fc9||_0x17fcde==_0x1e92d0||0x0>_0x1e92d0||_0x1e92d0>=this['height'])_0x1e92d0=-0x1;
if(0x0<=_0x17fcde&&_0x17fcde<this['height'])for(_0x2d7df4=_0x4986a3;
_0x2d7df4<_0x22ba67&&!(-0x1!=_0x1e92d0&&(_0x4986a3=this['data'][_0x1e92d0][_0x2d7df4],0x1<_0x4986a3&&_0x4986a3<=this['lastSlope']&&this['_checkTileDef'](_0x50e51d,_0x4986a3,_0x2f7577,_0x517c1f,_0x51c538,_0x39f304,_0xcf866e,_0x429554,_0x2d7df4,_0x1e92d0)));
_0x2d7df4++)if(_0x4986a3=this['data'][_0x17fcde][_0x2d7df4],0x1==_0x4986a3||_0x4986a3>this['lastSlope']||0x1<_0x4986a3&&this['_checkTileDef'](_0x50e51d,_0x4986a3,_0x2f7577,_0x517c1f,_0x51c538,_0x39f304,_0xcf866e,_0x429554,_0x2d7df4,_0x17fcde)){
if(0x1<_0x4986a3&&_0x4986a3<=this['lastSlope']&&_0x50e51d['collision']['slope'])break;
_0x50e51d['collision']['y']=!0x0;
_0x50e51d['tile']['y']=_0x4986a3;
_0x50e51d['pos']['y']=_0x17fcde*this['tilesize']-_0x1e04a4+_0x1e1069;
break;

}
}
},'_checkTileDef':function(_0xe0a427,_0x11a259,_0x4af040,_0x1efd18,_0xc3b848,_0x156f13,_0x2f7b07,_0x4e30fc,_0x5d52e7,_0x3fb2b8){
var _0x443b2a=this['tiledef'][_0x11a259];
if(!_0x443b2a)return!0x1;
_0x11a259=(_0x443b2a[0x2]-_0x443b2a[0x0])*this['tilesize'];
var _0x370fc9=(_0x443b2a[0x3]-_0x443b2a[0x1])*this['tilesize'],_0xfa8321=_0x443b2a[0x4];
_0x2f7b07=_0x4af040+_0xc3b848+(0x0>_0x370fc9?_0x2f7b07:0x0)-(_0x5d52e7+_0x443b2a[0x0])*this['tilesize'];
_0x4e30fc=_0x1efd18+_0x156f13+(0x0<_0x11a259?_0x4e30fc:0x0)-(_0x3fb2b8+_0x443b2a[0x1])*this['tilesize'];
if(0x0<_0x11a259*_0x4e30fc-_0x370fc9*_0x2f7b07){
if(0x0>_0xc3b848*-_0x370fc9+_0x156f13*_0x11a259)return _0xfa8321;
_0x5d52e7=Math['sqrt'](_0x11a259*_0x11a259+_0x370fc9*_0x370fc9);
_0x3fb2b8=_0x370fc9/_0x5d52e7;
_0x5d52e7=-_0x11a259/_0x5d52e7;
var _0x13a1b0=_0x2f7b07*_0x3fb2b8+_0x4e30fc*_0x5d52e7,_0x443b2a=_0x3fb2b8*_0x13a1b0,_0x13a1b0=_0x5d52e7*_0x13a1b0;
if(_0x443b2a*_0x443b2a+_0x13a1b0*_0x13a1b0>=_0xc3b848*_0xc3b848+_0x156f13*_0x156f13)return _0xfa8321||0.5>_0x11a259*(_0x4e30fc-_0x156f13)-_0x370fc9*(_0x2f7b07-_0xc3b848);
_0xe0a427['pos']['x']=_0x4af040+_0xc3b848-_0x443b2a;
_0xe0a427['pos']['y']=_0x1efd18+_0x156f13-_0x13a1b0;
_0xe0a427['collision']['slope']={
'x':_0x11a259,'y':_0x370fc9,'nx':_0x3fb2b8,'ny':_0x5d52e7
};
return!0x0;

}return!0x1;

}
});
var _0x209002=0x1/0x3,_0x26bd00=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x26bd00,!0x0],6:[0x0,_0x26bd00,0x1,_0x209002,!0x0],7:[0x0,_0x209002,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x26bd00,0x1,0x1,0x0,!0x0],43:[_0x209002,0x1,_0x26bd00,0x0,!0x0],54:[0x0,0x1,_0x209002,0x0,!0x0],27:[0x0,0x0,0x1,_0x209002,!0x0],28:[0x0,_0x209002,0x1,_0x26bd00,!0x0],29:[0x0,_0x26bd00,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x209002,0x1,!0x0],44:[_0x209002,0x0,_0x26bd00,0x1,!0x0],55:[_0x26bd00,0x0,0x1,0x1,!0x0],16:[0x1,_0x209002,0x0,0x0,!0x0],17:[0x1,_0x26bd00,0x0,_0x209002,!0x0],18:[0x1,0x1,0x0,_0x26bd00,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x209002,0x1,0x0,0x0,!0x0],41:[_0x26bd00,0x1,_0x209002,0x0,!0x0],52:[0x1,0x1,_0x26bd00,0x0,!0x0],38:[0x1,_0x26bd00,0x0,0x1,!0x0],39:[0x1,_0x209002,0x0,_0x26bd00,!0x0],40:[0x1,0x0,0x0,_0x209002,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x26bd00,0x1,!0x0],42:[_0x26bd00,0x0,_0x209002,0x1,!0x0],53:[_0x209002,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x129699,_0x504b08,_0x31ff20,_0x3b2550){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x129699+_0x31ff20,'y':_0x504b08+_0x3b2550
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

},'init':function(_0x5d1488,_0x35453d,_0x106bdd){
this['parent'](_0x5d1488,_0x35453d);
this['setTileset'](_0x106bdd);

},'setTileset':function(_0x546b66){
this['tilesetName']=_0x546b66 instanceof ig['Image']?_0x546b66['path']:_0x546b66;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x34f52f,_0x4cc377){
this['scroll']['x']=_0x34f52f/this['distance'];
this['scroll']['y']=_0x4cc377/this['distance'];

},'preRenderMapToChunks':function(){
var _0x157a38=this['width']*this['tilesize']*ig['system']['scale'],_0x84308a=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x157a38,_0x84308a),this['chunkSize']);
var _0x3f20fd=Math['ceil'](_0x157a38/this['chunkSize']),_0x1991fd=Math['ceil'](_0x84308a/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x1d22a7=0x0;
_0x1d22a7<_0x1991fd;
_0x1d22a7++){
this['preRenderedChunks'][_0x1d22a7]=[];
for(var _0x2be20b=0x0;
_0x2be20b<_0x3f20fd;
_0x2be20b++)this['preRenderedChunks'][_0x1d22a7][_0x2be20b]=this['preRenderChunk'](_0x2be20b,_0x1d22a7,_0x2be20b==_0x3f20fd-0x1?_0x157a38-_0x2be20b*this['chunkSize']:this['chunkSize'],_0x1d22a7==_0x1991fd-0x1?_0x84308a-_0x1d22a7*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x49db70,_0x141f53,_0x3d396e,_0x223eb3){
var _0x2a31b6=_0x3d396e/this['tilesize']/ ig['system']['scale']+0x1,_0x2c4cc2=_0x223eb3/this['tilesize']/ ig['system']['scale']+0x1,_0x1516fe=_0x49db70*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x288c03=_0x141f53*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x49db70=Math['floor'](_0x49db70*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x141f53=Math['floor'](_0x141f53*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x382a73=ig['$new']('canvas');
_0x382a73['width']=_0x3d396e;
_0x382a73['height']=_0x223eb3;
_0x382a73['retinaResolutionEnabled']=!0x1;
_0x223eb3=_0x382a73['getContext']('2d');
ig['System']['scaleMode'](_0x382a73,_0x223eb3);
_0x3d396e=ig['system']['context'];
ig['system']['context']=_0x223eb3;
for(_0x223eb3=0x0;
_0x223eb3<_0x2a31b6;
_0x223eb3++)for(var _0x1cfc13=0x0;
_0x1cfc13<_0x2c4cc2;
_0x1cfc13++)if(_0x223eb3+_0x49db70<this['width']&&_0x1cfc13+_0x141f53<this['height']){
var _0x3532f8=this['data'][_0x1cfc13+_0x141f53][_0x223eb3+_0x49db70];
_0x3532f8&&this['tiles']['drawTile'](_0x223eb3*this['tilesize']-_0x1516fe,_0x1cfc13*this['tilesize']-_0x288c03,_0x3532f8-0x1,this['tilesize']);

}ig['system']['context']=_0x3d396e;
return _0x382a73;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x28c167=ig['system']['getDrawPos'](this['scroll']['x']),_0x5a2d28=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x112a9b=this['width']*this['tilesize']*ig['system']['scale'],_0x28c167=(_0x28c167%_0x112a9b+_0x112a9b)%_0x112a9b,_0x112a9b=this['height']*this['tilesize']*ig['system']['scale'],_0x5a2d28=(_0x5a2d28%_0x112a9b+_0x112a9b)%_0x112a9b;
var _0x112a9b=Math['max'](Math['floor'](_0x28c167/this['chunkSize']),0x0),_0x13d988=Math['max'](Math['floor'](_0x5a2d28/this['chunkSize']),0x0),_0x1e5d4c=Math['ceil']((_0x28c167+ig['system']['realWidth'])/this['chunkSize']),_0x2e7a12=Math['ceil']((_0x5a2d28+ig['system']['realHeight'])/this['chunkSize']),_0x434037=this['preRenderedChunks'][0x0]['length'],_0x1f0792=this['preRenderedChunks']['length'];
this['repeat']||(_0x1e5d4c=Math['min'](_0x1e5d4c,_0x434037),_0x2e7a12=Math['min'](_0x2e7a12,_0x1f0792));
for(var _0x3e5e92=0x0;
_0x13d988<_0x2e7a12;
_0x13d988++){
for(var _0x2e2adb=0x0,_0x4d2eed=_0x112a9b;
_0x4d2eed<_0x1e5d4c;
_0x4d2eed++){
var _0x2c43d8=this['preRenderedChunks'][_0x13d988%_0x1f0792][_0x4d2eed%_0x434037],_0x270ff1=-_0x28c167+_0x4d2eed*this['chunkSize']-_0x2e2adb,_0x3f2b44=-_0x5a2d28+_0x13d988*this['chunkSize']-_0x3e5e92;
ig['system']['context']['drawImage'](_0x2c43d8,_0x270ff1,_0x3f2b44);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x270ff1,_0x3f2b44,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x2c43d8['width']<this['chunkSize']&&_0x270ff1+_0x2c43d8['width']<ig['system']['realWidth']&&(_0x2e2adb+=this['chunkSize']-_0x2c43d8['width'],_0x1e5d4c++);

}this['repeat']&&_0x2c43d8['height']<this['chunkSize']&&_0x3f2b44+_0x2c43d8['height']<ig['system']['realHeight']&&(_0x3e5e92+=this['chunkSize']-_0x2c43d8['height'],_0x2e7a12++);

}
},'drawTiled':function(){
for(var _0x144bae=0x0,_0x110006=null,_0x540e83=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x420340=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x183926=this['scroll']['x']%this['tilesize'],_0x387fec=this['scroll']['y']%this['tilesize'],_0x34d4f4=-_0x183926-this['tilesize'],_0x183926=ig['system']['width']+this['tilesize']-_0x183926,_0x369833=ig['system']['height']+this['tilesize']-_0x387fec,_0x20c23f=-0x1,_0x387fec=-_0x387fec-this['tilesize'];
_0x387fec<_0x369833;
_0x20c23f++,_0x387fec+=this['tilesize']){
var _0x2b8d99=_0x20c23f+_0x420340;
if(_0x2b8d99>=this['height']||0x0>_0x2b8d99){
if(!this['repeat'])continue;
_0x2b8d99=(_0x2b8d99%this['height']+this['height'])%this['height'];

}for(var _0x478e1a=-0x1,_0x152b1c=_0x34d4f4;
_0x152b1c<_0x183926;
_0x478e1a++,_0x152b1c+=this['tilesize']){
_0x144bae=_0x478e1a+_0x540e83;
if(_0x144bae>=this['width']||0x0>_0x144bae){
if(!this['repeat'])continue;
_0x144bae=(_0x144bae%this['width']+this['width'])%this['width'];

}if(_0x144bae=this['data'][_0x2b8d99][_0x144bae])(_0x110006=this['anims'][_0x144bae-0x1])?_0x110006['draw'](_0x152b1c,_0x387fec):this['tiles']['drawTile'](_0x152b1c,_0x387fec,_0x144bae-0x1,this['tilesize']);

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

},'loadLevel':function(_0x9f916){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x2f53fc=0x0;
_0x2f53fc<_0x9f916['entities']['length'];
_0x2f53fc++){
var _0x56dc89=_0x9f916['entities'][_0x2f53fc];
this['spawnEntity'](_0x56dc89['type'],_0x56dc89['x'],_0x56dc89['y'],_0x56dc89['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x2f53fc=0x0;
_0x2f53fc<_0x9f916['layer']['length'];
_0x2f53fc++)if(_0x56dc89=_0x9f916['layer'][_0x2f53fc],'collision'==_0x56dc89['name'])this['collisionMap']=new ig['CollisionMap'](_0x56dc89['tilesize'],_0x56dc89['data']);
else{
var _0x3a3b0e=new ig['BackgroundMap'](_0x56dc89['tilesize'],_0x56dc89['data'],_0x56dc89['tilesetName']);
_0x3a3b0e['anims']=this['backgroundAnims'][_0x56dc89['tilesetName']]||{

};
_0x3a3b0e['repeat']=_0x56dc89['repeat'];
_0x3a3b0e['distance']=_0x56dc89['distance'];
_0x3a3b0e['foreground']=!!_0x56dc89['foreground'];
_0x3a3b0e['preRender']=!!_0x56dc89['preRender'];
_0x3a3b0e['name']=_0x56dc89['name'];
this['backgroundMaps']['push'](_0x3a3b0e);

}for(_0x2f53fc=0x0;
_0x2f53fc<this['entities']['length'];
_0x2f53fc++)this['entities'][_0x2f53fc]['ready']();

},'loadLevelDeferred':function(_0x3fcf17){
this['_levelToLoad']=_0x3fcf17;

},'getMapByName':function(_0x1d8993){
if('collision'==_0x1d8993)return this['collisionMap'];
for(var _0x195720=0x0;
_0x195720<this['backgroundMaps']['length'];
_0x195720++)if(this['backgroundMaps'][_0x195720]['name']==_0x1d8993)return this['backgroundMaps'][_0x195720];
return null;

},'getEntityByName':function(_0xa14bbe){
return this['namedEntities'][_0xa14bbe];

},'getEntitiesByType':function(_0x10d8d9){
_0x10d8d9='string'===typeof _0x10d8d9?ig['global'][_0x10d8d9]:_0x10d8d9;
for(var _0x45c88f=[],_0x4476b8=0x0;
_0x4476b8<this['entities']['length'];
_0x4476b8++){
var _0x1b6d14=this['entities'][_0x4476b8];
_0x1b6d14 instanceof _0x10d8d9&&!_0x1b6d14['_killed']&&_0x45c88f['push'](_0x1b6d14);

}return _0x45c88f;

},'spawnEntity':function(_0x12881b,_0x24a028,_0xf33461,_0x202dcd){
var _0x4cacb2='string'===typeof _0x12881b?ig['global'][_0x12881b]:_0x12881b;
if(!_0x4cacb2)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x12881b;
_0x12881b=new _0x4cacb2(_0x24a028,_0xf33461,_0x202dcd||{

});
this['entities']['push'](_0x12881b);
_0x12881b['name']&&(this['namedEntities'][_0x12881b['name']]=_0x12881b);
return _0x12881b;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x430cfc){
_0x430cfc['name']&&delete this['namedEntities'][_0x430cfc['name']];
_0x430cfc['_killed']=!0x0;
_0x430cfc['type']=ig['Entity']['TYPE']['NONE'];
_0x430cfc['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x430cfc['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x430cfc);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x1ef723=0x0;
_0x1ef723<this['_deferredKill']['length'];
_0x1ef723++)this['_deferredKill'][_0x1ef723]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x1ef723]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x417470 in this['backgroundAnims']){
var _0x1ef723=this['backgroundAnims'][_0x417470],_0x36dcdf;
for(_0x36dcdf in _0x1ef723)_0x1ef723[_0x36dcdf]['update']();

}
},'updateEntities':function(){
for(var _0x35d00a=0x0;
_0x35d00a<this['entities']['length'];
_0x35d00a++){
var _0x4ce07c=this['entities'][_0x35d00a];
_0x4ce07c['_killed']||_0x4ce07c['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x5b31d1;
for(_0x5b31d1=0x0;
_0x5b31d1<this['backgroundMaps']['length'];
_0x5b31d1++){
var _0x46959d=this['backgroundMaps'][_0x5b31d1];
if(_0x46959d['foreground'])break;
_0x46959d['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x46959d['draw']();

}this['drawEntities']();
for(_0x5b31d1;
_0x5b31d1<this['backgroundMaps']['length'];
_0x5b31d1++)_0x46959d=this['backgroundMaps'][_0x5b31d1],_0x46959d['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x46959d['draw']();

},'drawEntities':function(){
for(var _0x2b2add=0x0;
_0x2b2add<this['entities']['length'];
_0x2b2add++)this['entities'][_0x2b2add]['draw']();

},'checkEntities':function(){
for(var _0x4421f4={

},_0x355293=0x0;
_0x355293<this['entities']['length'];
_0x355293++){
var _0x1e02d3=this['entities'][_0x355293];
if(!(_0x1e02d3['type']==ig['Entity']['TYPE']['NONE']&&_0x1e02d3['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1e02d3['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x21fb2b={

},_0x5cef1a=Math['floor'](_0x1e02d3['pos']['y']/this['cellSize']),_0x439014=Math['floor']((_0x1e02d3['pos']['x']+_0x1e02d3['size']['x'])/this['cellSize'])+0x1,_0x5b298f=Math['floor']((_0x1e02d3['pos']['y']+_0x1e02d3['size']['y'])/this['cellSize'])+0x1,_0x3848a7=Math['floor'](_0x1e02d3['pos']['x']/this['cellSize']);
_0x3848a7<_0x439014;
_0x3848a7++)for(var _0x59257e=_0x5cef1a;
_0x59257e<_0x5b298f;
_0x59257e++)if(_0x4421f4[_0x3848a7])if(_0x4421f4[_0x3848a7][_0x59257e]){
for(var _0x187498=_0x4421f4[_0x3848a7][_0x59257e],_0x256cd4=0x0;
_0x256cd4<_0x187498['length'];
_0x256cd4++)_0x1e02d3['touches'](_0x187498[_0x256cd4])&&!_0x21fb2b[_0x187498[_0x256cd4]['id']]&&(_0x21fb2b[_0x187498[_0x256cd4]['id']]=!0x0,ig['Entity']['checkPair'](_0x1e02d3,_0x187498[_0x256cd4]));
_0x187498['push'](_0x1e02d3);

}else _0x4421f4[_0x3848a7][_0x59257e]=[_0x1e02d3];
else _0x4421f4[_0x3848a7]={

},_0x4421f4[_0x3848a7][_0x59257e]=[_0x1e02d3];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x1af4c9,_0x4d3359){
return _0x1af4c9['zIndex']-_0x4d3359['zIndex'];

},'POS_X':function(_0x3fe121,_0x513a92){
return _0x3fe121['pos']['x']+_0x3fe121['size']['x']-(_0x513a92['pos']['x']+_0x513a92['size']['x']);

},'POS_Y':function(_0x3bfd9c,_0x3173d9){
return _0x3bfd9c['pos']['y']+_0x3bfd9c['size']['y']-(_0x3173d9['pos']['y']+_0x3173d9['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x18e4f3=Date['now'](),_0x4cd22c=(_0x18e4f3-ig['Timer']['_last'])/0x3e8;
0x0>_0x4cd22c&&(_0x4cd22c=0x0);
ig['Timer']['time']+=Math['min'](_0x4cd22c,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x18e4f3;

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
'CRISP':function(_0x15cff7,_0xeff1f3){
_0xeff1f3['imageSmoothingEnabled']=_0xeff1f3['msImageSmoothingEnabled']=_0xeff1f3['mozImageSmoothingEnabled']=_0xeff1f3['oImageSmoothingEnabled']=!0x1;
_0x15cff7['style']['imageRendering']='-moz-crisp-edges';
_0x15cff7['style']['imageRendering']='-o-crisp-edges';
_0x15cff7['style']['imageRendering']='-webkit-optimize-contrast';
_0x15cff7['style']['imageRendering']='crisp-edges';
_0x15cff7['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xc0fe54,_0x286ac3){
_0x286ac3['imageSmoothingEnabled']=_0x286ac3['msImageSmoothingEnabled']=_0x286ac3['mozImageSmoothingEnabled']=_0x286ac3['oImageSmoothingEnabled']=!0x0;
_0xc0fe54['style']['imageRendering']='';
_0xc0fe54['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x14bad2=!0x1;
try{
_0x14bad2=window['self']!==window['top'],!0x1===_0x14bad2&&(_0x14bad2=0x0<window['frames']['length']);

}catch(_0x493824){
_0x14bad2=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x2916a7){
var _0x1662b7=_0x2916a7['target']['tagName'];
if(!('INPUT'==_0x1662b7||'TEXTAREA'==_0x1662b7))if(_0x1662b7='keydown'==_0x2916a7['type']?_0x2916a7['keyCode']:0x2==_0x2916a7['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x14bad2&&0x0>_0x1662b7&&window['focus'](),('touchstart'==_0x2916a7['type']||'mousedown'==_0x2916a7['type'])&&this['mousemove'](_0x2916a7),_0x1662b7=this['bindings'][_0x1662b7])this['actions'][_0x1662b7]=!0x0,this['locks'][_0x1662b7]||(this['presses'][_0x1662b7]=!0x0,this['locks'][_0x1662b7]=!0x0),_0x2916a7['stopPropagation'](),_0x2916a7['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x310888){
var _0x5be943=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x345467={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x345467=ig['system']['canvas']['getBoundingClientRect']());
_0x310888=_0x310888['touches']?_0x310888['touches'][0x0]:_0x310888;
this['mouse']['x']=(_0x310888['clientX']-_0x345467['left'])/_0x5be943;
this['mouse']['y']=(_0x310888['clientY']-_0x345467['top'])/_0x5be943;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4df267){

}
},'keyup':function(_0x14e60b){
var _0x1f2705=_0x14e60b['target']['tagName'];
if(!('INPUT'==_0x1f2705||'TEXTAREA'==_0x1f2705))if(_0x1f2705=this['bindings']['keyup'==_0x14e60b['type']?_0x14e60b['keyCode']:0x2==_0x14e60b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x1f2705]=!0x0;
_0x14e60b['stopPropagation']();
_0x14e60b['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4db626){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','background':new ig['Image']('media/graphics/backgrounds/game_background.jpg'),'GUI':{
'selectorBoard':{
'image':new ig['Image']('media/graphics/sprites/3x3_board.png'),'pos':{
'x':0.5,'y':0.5
},'scale':{
'x':0x1,'y':0x1
},'angle':0x0,'alpha':0x1,'anchor':{
'x':0.5,'y':0.5
}
},'gameTitle':{
'image':new ig['Image']('media/graphics/sprites/title_big.png'),'pos':{
'x':0.5,'y':56.5/0x1e0
},'scale':{
'x':0.5,'y':0.5
},'angle':0x0,'alpha':0x1,'anchor':{
'x':0.5,'y':0.5
}
}
},'init':function(_0x1f99d5,_0x2ab06d){
this['parent'](_0x1f99d5,_0x2ab06d);
ig['ua']['mobile']&&_SETTINGS['Ad']['Mobile']['Preroll']['Enabled']&&MobileAdInGamePreroll['Initialize']();

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}['bind'](this)):ig['system']['setGame'](MyGame);
this['draw']();

},'tapToStartDiv':function(_0x3a16c1){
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

}catch(_0x130922){
console['log'](_0x130922);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x3a16c1&&_0x3a16c1();

});

}
},'setupCustomAnimation':function(){
this['customAnim']=new ig['Animation'](this['customAnim'],0.05,[0x0,0x1,0x2,0x3,0x4,0x5]);
this['customAnim']['currentFrame']=0x0;
ig['loadingScreen']=this;
ig['loadingScreen']['animationTimer']=window['setInterval']('ig.loadingScreen.animate()',0x64);

},'animate':function(){
this['customAnim']['currentFrame']<this['customAnim']['sequence']['length']?this['customAnim']['currentFrame']++:this['customAnim']['currentFrame']=0x0;
this['customAnim']['gotoFrame'](this['customAnim']['currentFrame']);

},'drawObject':function(_0x55723d){
_0x55723d&&_0x55723d['image']&&_0x55723d['image']['loaded']&&(ig['system']['context']['save'](),ig['system']['context']['translate'](_0x55723d['pos']['x']*ig['system']['width'],_0x55723d['pos']['y']*ig['system']['height']),_0x55723d['angle']&&ig['system']['context']['rotate'](_0x55723d['angle']),ig['system']['context']['globalAlpha']=_0x55723d['alpha'],ig['system']['context']['drawImage'](_0x55723d['image']['data'],0x0,0x0,_0x55723d['image']['width'],_0x55723d['image']['height'],-_0x55723d['anchor']['x']*_0x55723d['image']['width']*_0x55723d['scale']['x'],-_0x55723d['anchor']['y']*_0x55723d['image']['height']*_0x55723d['scale']['y'],_0x55723d['image']['width']*_0x55723d['scale']['x'],_0x55723d['image']['height']*_0x55723d['scale']['y']),ig['system']['context']['restore']());

},'draw':function(){
ig['system']['context']['font']='12px\x20bonzai';
ig['system']['context']['fillText']('bonzai',-0x64,-0x64);
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
this['_drawStatus']['limit'](0x0,0x1);
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
this['background']['draw'](0x0,0x0);
this['drawObject'](this['GUI']['selectorBoard']);
this['drawObject'](this['GUI']['gameTitle']);
ig['system']['context']['textAlign']='center';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['fillStyle']='#4e1800';
ig['system']['context']['font']=0.25*this['GUI']['selectorBoard']['image']['height']+'px\x20bonzai';
for(var _0x42ad2d=0x0;
_0x42ad2d<Math['floor'](0xa*this['status']);
_0x42ad2d++)0x1<=_0x42ad2d+0x1&&0x9>=_0x42ad2d+0x1&&ig['system']['context']['fillText'](_0x42ad2d+0x1,this['GUI']['selectorBoard']['pos']['x']*ig['system']['width']-this['GUI']['selectorBoard']['anchor']['x']*this['GUI']['selectorBoard']['image']['width']+_0x42ad2d%0x3*this['GUI']['selectorBoard']['image']['width']/0x4+this['GUI']['selectorBoard']['image']['width']/0x4,this['GUI']['selectorBoard']['pos']['y']*ig['system']['height']-this['GUI']['selectorBoard']['anchor']['y']*this['GUI']['selectorBoard']['image']['height']+Math['floor'](_0x42ad2d/0x3)*this['GUI']['selectorBoard']['image']['height']/0x4+this['GUI']['selectorBoard']['image']['height']/0x4);
ig['system']['context']['font']='64px\x20bonzai';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['fillText'](Math['round'](0x64*this['status'])['limit'](0x0,0x64)+'%',0.5*ig['system']['width'],0.9*ig['system']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x5a7007){
for(var _0x17ddeb=0x0;
_0x17ddeb<this['length'];
++_0x17ddeb)if(this[_0x17ddeb]===_0x5a7007)return _0x17ddeb;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x51f54c=[],_0x24c482=0x0;
_0x24c482<this['tweens']['length'];
_0x24c482++)this['tweens'][_0x24c482]['update'](),this['tweens'][_0x24c482]['complete']||_0x51f54c['push'](this['tweens'][_0x24c482]);
this['tweens']=_0x51f54c;

}
};
ig['Entity']['prototype']['tween']=function(_0x36f3ef,_0x25ca5d,_0x415f4b){
_0x36f3ef=new ig['Tween'](this,_0x36f3ef,_0x25ca5d,_0x415f4b);
this['tweens']['push'](_0x36f3ef);
return _0x36f3ef;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x273c18=0x0;
_0x273c18<this['tweens']['length'];
_0x273c18++)this['tweens'][_0x273c18]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x5ae643=0x0;
_0x5ae643<this['tweens']['length'];
_0x5ae643++)this['tweens'][_0x5ae643]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0xa9b67b){
for(var _0x28c30d=0x0;
_0x28c30d<this['tweens']['length'];
_0x28c30d++)this['tweens'][_0x28c30d]['stop'](_0xa9b67b);

};
ig['Tween']=function(_0x1cc8a7,_0x55e970,_0x244df9,_0x4db011){
var _0x31e14e={

},_0x543752={

},_0x55b8aa={

},_0x4cab6d=0x0,_0x2312ea=!0x1,_0xe4fce0=!0x1,_0x53322d=!0x1;
this['duration']=_0x244df9;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x4db011);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x4a3a6e){
_0x53322d=_0x4a3a6e;

};
this['initEnd']=function(_0x4f5c39,_0x284129,_0x45b84e){
if('object'!==typeof _0x284129[_0x4f5c39])_0x45b84e[_0x4f5c39]=_0x284129[_0x4f5c39];
else for(subprop in _0x284129[_0x4f5c39])_0x45b84e[_0x4f5c39]||(_0x45b84e[_0x4f5c39]={

}),this['initEnd'](subprop,_0x284129[_0x4f5c39],_0x45b84e[_0x4f5c39]);

};
this['initStart']=function(_0x22e17e,_0x5897f9,_0x479e00,_0xfa07){
if('object'!==typeof _0x479e00[_0x22e17e])'undefined'!==typeof _0x5897f9[_0x22e17e]&&(_0xfa07[_0x22e17e]=_0x479e00[_0x22e17e]);
else for(subprop in _0x479e00[_0x22e17e])_0xfa07[_0x22e17e]||(_0xfa07[_0x22e17e]={

}),'undefined'!==typeof _0x5897f9[_0x22e17e]&&this['initStart'](subprop,_0x5897f9[_0x22e17e],_0x479e00[_0x22e17e],_0xfa07[_0x22e17e]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x4cab6d=0x0;
-0x1==_0x1cc8a7['tweens']['indexOf'](this)&&_0x1cc8a7['tweens']['push'](this);
_0xe4fce0=!0x0;
_0x2312ea=new ig['Timer']();
for(var _0x4c4f57 in _0x55e970)this['initEnd'](_0x4c4f57,_0x55e970,_0x543752);
for(_0x4c4f57 in _0x543752)this['initStart'](_0x4c4f57,_0x543752,_0x1cc8a7,_0x31e14e),this['initDelta'](_0x4c4f57,_0x55b8aa,_0x1cc8a7,_0x543752);

};
this['initDelta']=function(_0x334f15,_0xf619c7,_0x45bd50,_0x3b9ca7){
if('object'!==typeof _0x3b9ca7[_0x334f15])_0xf619c7[_0x334f15]=_0x3b9ca7[_0x334f15]-_0x45bd50[_0x334f15];
else for(subprop in _0x3b9ca7[_0x334f15])_0xf619c7[_0x334f15]||(_0xf619c7[_0x334f15]={

}),this['initDelta'](subprop,_0xf619c7[_0x334f15],_0x45bd50[_0x334f15],_0x3b9ca7[_0x334f15]);

};
this['propUpdate']=function(_0x5eecd2,_0x482836,_0x15ab3f,_0xbe4962,_0x1932ac){
if('object'!==typeof _0x15ab3f[_0x5eecd2])_0x482836[_0x5eecd2]='undefined'!=typeof _0x15ab3f[_0x5eecd2]?_0x15ab3f[_0x5eecd2]+_0xbe4962[_0x5eecd2]*_0x1932ac:_0x482836[_0x5eecd2];
else for(subprop in _0x15ab3f[_0x5eecd2])this['propUpdate'](subprop,_0x482836[_0x5eecd2],_0x15ab3f[_0x5eecd2],_0xbe4962[_0x5eecd2],_0x1932ac);

};
this['propSet']=function(_0x1108a5,_0x329669,_0x3c0dec){
if('object'!==typeof _0x329669[_0x1108a5])_0x3c0dec[_0x1108a5]=_0x329669[_0x1108a5];
else for(subprop in _0x329669[_0x1108a5])_0x3c0dec[_0x1108a5]||(_0x3c0dec[_0x1108a5]={

}),this['propSet'](subprop,_0x329669[_0x1108a5],_0x3c0dec[_0x1108a5]);

};
this['update']=function(){
if(!_0xe4fce0)return!0x1;
if(this['delay']){
if(_0x2312ea['delta']()<this['delay'])return;
this['delay']=0x0;
_0x2312ea['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x243347=(_0x2312ea['delta']()+_0x4cab6d)/this['duration'],_0x243347=0x1<_0x243347?0x1:_0x243347,_0x3b949d=this['easing'](_0x243347);
for(property in _0x55b8aa)this['propUpdate'](property,_0x1cc8a7,_0x31e14e,_0x55b8aa,_0x3b949d);
if(0x1<=_0x243347){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x53322d&&_0x53322d['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x31e14e)this['propSet'](property,_0x31e14e,_0x1cc8a7);
_0x4cab6d=0x0;
_0x2312ea['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x243347={

};
_0x3b949d={

};
ig['merge'](_0x243347,_0x543752);
ig['merge'](_0x3b949d,_0x31e14e);
ig['merge'](_0x31e14e,_0x243347);
ig['merge'](_0x543752,_0x3b949d);
for(property in _0x543752)this['initDelta'](property,_0x55b8aa,_0x1cc8a7,_0x543752);
_0x4cab6d=0x0;
_0x2312ea['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x4cab6d+=_0x2312ea['delta']();

};
this['resume']=function(){
this['paused']=!0x1;
_0x2312ea['reset']();

};
this['stop']=function(_0x1c41f6){
_0x1c41f6&&(this['loop']=this['complete']=this['paused']=!0x1,_0x4cab6d+=_0x244df9,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x574f4f){
return _0x574f4f;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x16760e){
return _0x16760e*_0x16760e;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x4dac11){
return-_0x4dac11*(_0x4dac11-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x3b44ce){
return 0x1>(_0x3b44ce*=0x2)?0.5*_0x3b44ce*_0x3b44ce:-0.5*(--_0x3b44ce*(_0x3b44ce-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x540ee6){
return _0x540ee6*_0x540ee6*_0x540ee6;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x52e0da){
return--_0x52e0da*_0x52e0da*_0x52e0da+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x4a4e05){
return 0x1>(_0x4a4e05*=0x2)?0.5*_0x4a4e05*_0x4a4e05*_0x4a4e05:0.5*((_0x4a4e05-=0x2)*_0x4a4e05*_0x4a4e05+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1b2cc9){
return _0x1b2cc9*_0x1b2cc9*_0x1b2cc9*_0x1b2cc9;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x2e6fe3){
return-(--_0x2e6fe3*_0x2e6fe3*_0x2e6fe3*_0x2e6fe3-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x5c6c2b){
return 0x1>(_0x5c6c2b*=0x2)?0.5*_0x5c6c2b*_0x5c6c2b*_0x5c6c2b*_0x5c6c2b:-0.5*((_0x5c6c2b-=0x2)*_0x5c6c2b*_0x5c6c2b*_0x5c6c2b-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x1d945f){
return _0x1d945f*_0x1d945f*_0x1d945f*_0x1d945f*_0x1d945f;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x3d6191){
return(_0x3d6191-=0x1)*_0x3d6191*_0x3d6191*_0x3d6191*_0x3d6191+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x54967c){
return 0x1>(_0x54967c*=0x2)?0.5*_0x54967c*_0x54967c*_0x54967c*_0x54967c*_0x54967c:0.5*((_0x54967c-=0x2)*_0x54967c*_0x54967c*_0x54967c*_0x54967c+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x46dce6){
return-Math['cos'](_0x46dce6*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x1a3438){
return Math['sin'](_0x1a3438*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x5e4710){
return-0.5*(Math['cos'](Math['PI']*_0x5e4710)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x4447c8){
return 0x0==_0x4447c8?0x0:Math['pow'](0x2,0xa*(_0x4447c8-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x11dae6){
return 0x1==_0x11dae6?0x1:-Math['pow'](0x2,-0xa*_0x11dae6)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x3ce4dd){
return 0x0==_0x3ce4dd?0x0:0x1==_0x3ce4dd?0x1:0x1>(_0x3ce4dd*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x3ce4dd-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x3ce4dd-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x148061){
return-(Math['sqrt'](0x1-_0x148061*_0x148061)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1fa553){
return Math['sqrt'](0x1- --_0x1fa553*_0x1fa553);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x16e9c6){
return 0x1>(_0x16e9c6/=0.5)?-0.5*(Math['sqrt'](0x1-_0x16e9c6*_0x16e9c6)-0x1):0.5*(Math['sqrt'](0x1-(_0x16e9c6-=0x2)*_0x16e9c6)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x4c692a){
var _0xcb4ee7,_0x94b02c=0.1,_0x7fc23b=0.4;
if(0x0==_0x4c692a)return 0x0;
if(0x1==_0x4c692a)return 0x1;
_0x7fc23b||(_0x7fc23b=0.3);
!_0x94b02c||0x1>_0x94b02c?(_0x94b02c=0x1,_0xcb4ee7=_0x7fc23b/0x4):_0xcb4ee7=_0x7fc23b/(0x2*Math['PI'])*Math['asin'](0x1/_0x94b02c);
return-(_0x94b02c*Math['pow'](0x2,0xa*(_0x4c692a-=0x1))*Math['sin'](0x2*(_0x4c692a-_0xcb4ee7)*Math['PI']/_0x7fc23b));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x4bd990){
var _0x4481cb,_0x1f24e0=0.1,_0x419f9d=0.4;
if(0x0==_0x4bd990)return 0x0;
if(0x1==_0x4bd990)return 0x1;
_0x419f9d||(_0x419f9d=0.3);
!_0x1f24e0||0x1>_0x1f24e0?(_0x1f24e0=0x1,_0x4481cb=_0x419f9d/0x4):_0x4481cb=_0x419f9d/(0x2*Math['PI'])*Math['asin'](0x1/_0x1f24e0);
return _0x1f24e0*Math['pow'](0x2,-0xa*_0x4bd990)*Math['sin'](0x2*(_0x4bd990-_0x4481cb)*Math['PI']/_0x419f9d)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x483c35){
var _0x27cfc3,_0x5a4584=0.1,_0x431816=0.4;
if(0x0==_0x483c35)return 0x0;
if(0x1==_0x483c35)return 0x1;
_0x431816||(_0x431816=0.3);
!_0x5a4584||0x1>_0x5a4584?(_0x5a4584=0x1,_0x27cfc3=_0x431816/0x4):_0x27cfc3=_0x431816/(0x2*Math['PI'])*Math['asin'](0x1/_0x5a4584);
return 0x1>(_0x483c35*=0x2)?-0.5*_0x5a4584*Math['pow'](0x2,0xa*(_0x483c35-=0x1))*Math['sin'](0x2*(_0x483c35-_0x27cfc3)*Math['PI']/_0x431816):0.5*_0x5a4584*Math['pow'](0x2,-0xa*(_0x483c35-=0x1))*Math['sin'](0x2*(_0x483c35-_0x27cfc3)*Math['PI']/_0x431816)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x344261){
return _0x344261*_0x344261*(2.70158*_0x344261-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x37c7a5){
return(_0x37c7a5-=0x1)*_0x37c7a5*(2.70158*_0x37c7a5+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x189733){
return 0x1>(_0x189733*=0x2)?0.5*_0x189733*_0x189733*(3.5949095*_0x189733-2.5949095):0.5*((_0x189733-=0x2)*_0x189733*(3.5949095*_0x189733+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x12bf84){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x12bf84);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x2fc7d6){
return(_0x2fc7d6/=0x1)<0x1/2.75?7.5625*_0x2fc7d6*_0x2fc7d6:_0x2fc7d6<0x2/2.75?7.5625*(_0x2fc7d6-=1.5/2.75)*_0x2fc7d6+0.75:_0x2fc7d6<2.5/2.75?7.5625*(_0x2fc7d6-=2.25/2.75)*_0x2fc7d6+0.9375:7.5625*(_0x2fc7d6-=2.625/2.75)*_0x2fc7d6+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x7e79a1){
return 0.5>_0x7e79a1?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x7e79a1):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x7e79a1-0x1)+0.5;

};

});
ig['baked']=!0x0;
ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x1ef156=getQueryVariable('webview');
if(_0x1ef156)switch(_0x1ef156){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x1ef156=getQueryVariable('debug'))switch(_0x1ef156){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.jukebox')['defines'](function(){
ig['Jukebox']=ig['Class']['extend']({
'init':function(){
this['player']=new jukebox['Player']({
'resources':['media/audio/background.mp3','media/audio/background.ogg'],'autoplay':!0x1,'spritemap':{
'music':{
'start':0x0,'end':0x16,'loop':!0x0
}
},'timeout':0x3e8
});

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x2f3190,_0x4cd145){
this['game']=_0x2f3190;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x4cd145);

},'loadLevel':function(_0x4558e6){
for(var _0x5dd2ae in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x104336=ig['domHandler']['getElementById']('#'+_0x5dd2ae);
ig['domHandler']['hide'](_0x104336);

}this['currentLevel']=_0x4558e6;
this['game']['loadLevel'](this['levels'][_0x4558e6]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x67319c){
this['currentLevel']=_0x67319c;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x67319c]);
return!0x0;

},'append':function(_0x108d4b){
newLevels=[];
return'object'===typeof _0x108d4b?(_0x108d4b['constructor']===[]['constructor']?newLevels=_0x108d4b:newLevels[0x0]=_0x108d4b,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x4f1019){
var _0xa7b255=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x4f1019&&(_0xa7b255=i);
return 0x0<=_0xa7b255?this['loadLevel'](_0xa7b255):!0x1;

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

},'isSet':function(_0x469811){
return null!==this['get'](_0x469811);

},'initUnset':function(_0x34866f,_0x4d87e6){
null===this['get'](_0x34866f)&&this['set'](_0x34866f,_0x4d87e6);

},'get':function(_0x1d562c){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1d562c));

}catch(_0x34f8d5){
return window['localStorage']['getItem'](_0x1d562c);

}
},'getInt':function(_0xbe4471){
return~~this['get'](_0xbe4471);

},'getFloat':function(_0x38380d){
return parseFloat(this['get'](_0x38380d));

},'getBool':function(_0x1839bf){
return!!this['get'](_0x1839bf);

},'key':function(_0x4d319f){
return this['isCapable']()?window['localStorage']['key'](_0x4d319f):null;

},'set':function(_0x58b136,_0x218309){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x58b136,JSON['stringify'](_0x218309));

}catch(_0xbe93a3){
console['log'](_0xbe93a3);

}
},'setHighest':function(_0x1fa695,_0x516990){
_0x516990>this['getFloat'](_0x1fa695)&&this['set'](_0x1fa695,_0x516990);

},'remove':function(_0x27ff80){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x27ff80);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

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

},'addEvent':function(_0x6a7ea0,_0x14b97b,_0x250b12,_0x495bb2){
if(this['JQUERYAVAILABLE'])_0x6a7ea0['on'](_0x14b97b,_0x250b12);
else _0x6a7ea0['addEventListener'](_0x14b97b,_0x250b12,_0x495bb2);

},'create':function(_0x293e6e){
return this['JQUERYAVAILABLE']?$('<'+_0x293e6e+'>'):ig['$new'](_0x293e6e);

},'getElementByClass':function(_0x7ee49d){
return this['JQUERYAVAILABLE']?$('.'+_0x7ee49d):document['getElementsByClassName'](_0x7ee49d);

},'getElementById':function(_0x19afca){
return this['JQUERYAVAILABLE']?0x0<$(_0x19afca)['length']?$(_0x19afca):null:ig['$'](_0x19afca);

},'appendChild':function(_0x2d2046,_0x3bfa29){
this['JQUERYAVAILABLE']?_0x2d2046['append'](_0x3bfa29):_0x2d2046['appendChild'](_0x3bfa29);

},'appendToBody':function(_0x327f5f){
this['JQUERYAVAILABLE']?$('body')['append'](_0x327f5f):document['body']['appendChild'](_0x327f5f);

},'resize':function(_0x24e2bf,_0x307f27,_0xd0411e){
if(this['JQUERYAVAILABLE'])_0x24e2bf['width'](_0x307f27['toFixed'](0x2)),_0x24e2bf['height'](_0xd0411e['toFixed'](0x2));
else{
var _0x5907e2=_0x24e2bf['style']['visibility'];
_0x307f27='width:'+_0x307f27['toFixed'](0x2)+'px;
\x20height:'+_0xd0411e['toFixed'](0x2)+'px;
';
this['attr'](_0x24e2bf,'style',_0x307f27);
_0x24e2bf['style']['visibility']=_0x5907e2;

}
},'resizeOffsetLeft':function(_0x54725a,_0x68899e,_0x299aca,_0xf84d40){
if(this['JQUERYAVAILABLE'])_0x54725a['width'](_0x68899e['toFixed'](0x2)),_0x54725a['height'](_0x299aca['toFixed'](0x2)),_0x54725a['css']('left',_0xf84d40);
else{
var _0x5f31d7=_0x54725a['style']['visibility'];
_0x68899e='width:'+_0x68899e['toFixed'](0x2)+'px;
\x20height:'+_0x299aca['toFixed'](0x2)+'px;
\x20left:\x20'+_0xf84d40['toFixed'](0x2)+'px;
';
this['attr'](_0x54725a,'style',_0x68899e);
_0x54725a['style']['visibility']=_0x5f31d7;

}
},'resizeOffset':function(_0x55d5cb,_0xa6277a,_0x168a04,_0x3afefe,_0x267da8){
if(this['JQUERYAVAILABLE'])_0x55d5cb['width'](_0xa6277a['toFixed'](0x2)),_0x55d5cb['height'](_0x168a04['toFixed'](0x2)),_0x55d5cb['css']('left',_0x3afefe),_0x55d5cb['css']('top',_0x267da8);
else{
var _0x4a5c6d=_0x55d5cb['style']['visibility'];
_0xa6277a='width:'+_0xa6277a['toFixed'](0x2)+'px;
\x20height:'+_0x168a04['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3afefe['toFixed'](0x2)+'px;
\x20top:\x20'+_0x267da8['toFixed'](0x2)+'px;
';
this['attr'](_0x55d5cb,'style',_0xa6277a);
_0x55d5cb['style']['visibility']=_0x4a5c6d;

}
},'css':function(_0x5e6cdd,_0x188708){
if(this['JQUERYAVAILABLE'])_0x5e6cdd['css'](_0x188708);
else{
var _0x5a6a99='',_0x2eb419;
for(_0x2eb419 in _0x188708)_0x5a6a99+=_0x2eb419+':'+_0x188708[_0x2eb419]+';
';
this['attr'](_0x5e6cdd,'style',_0x5a6a99);

}
},'getOffsets':function(_0x545f45){
return this['JQUERYAVAILABLE']?(_0x545f45=_0x545f45['offset'](),{
'left':_0x545f45['left'],'top':_0x545f45['top']
}):{
'left':_0x545f45['offsetLeft'],'top':_0x545f45['offsetTop']
};

},'attr':function(_0x1d9431,_0x568a8d,_0xa44460){
if('undefined'===typeof _0xa44460)return this['JQUERYAVAILABLE']?_0x1d9431['attr'](_0x568a8d):_0x1d9431['getAttribute'](_0x568a8d);
this['JQUERYAVAILABLE']?_0x1d9431['attr'](_0x568a8d,_0xa44460):_0x1d9431['setAttribute'](_0x568a8d,_0xa44460);

},'show':function(_0x33e3fc){
_0x33e3fc&&'undefined'!==typeof _0x33e3fc&&(this['JQUERYAVAILABLE']?(_0x33e3fc['show'](),_0x33e3fc['css']('visibility','visible')):_0x33e3fc&&(_0x33e3fc['style']?_0x33e3fc['style']['visibility']='visible':_0x33e3fc[0x0]&&(_0x33e3fc[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4f829e){
_0x4f829e&&'undefined'!==typeof _0x4f829e&&(this['JQUERYAVAILABLE']?(_0x4f829e['hide'](),_0x4f829e['css']('visibility','hidden')):_0x4f829e&&(_0x4f829e['style']?_0x4f829e['style']['visibility']='hidden':_0x4f829e[0x0]&&(_0x4f829e[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x115bcd){
for(var _0x3f84de=window['location']['search']['substring'](0x1)['split']('&'),_0x40a154=0x0;
_0x40a154<_0x3f84de['length'];
_0x40a154++){
var _0x31b49f=_0x3f84de[_0x40a154]['match'](/([^=]+?)=(.+)/);
if(_0x31b49f&&decodeURIComponent(_0x31b49f[0x1])==_0x115bcd)return decodeURIComponent(_0x31b49f[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x4fd0e6=this['getQueryVariable']('device');
if(_0x4fd0e6)switch(_0x4fd0e6){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x349fbc=this['getQueryVariable']('force-rotate');
if(_0x349fbc)switch(_0x349fbc){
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
Vector2=function(_0x509f55,_0x140328){
this['x']=_0x509f55||0x0;
this['y']=_0x140328||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x42c423){
typeof _0x42c423===this['valType']&&(this['y']=_0x42c423);
return this['y'];

},'col':function(_0x1f5277){
typeof _0x1f5277===this['valType']&&(this['x']=_0x1f5277);
return this['x'];

},'add':function(_0x2305d8){
_0x2305d8 instanceof Vector2?(this['x']+=_0x2305d8['x'],this['y']+=_0x2305d8['y']):(this['x']+=_0x2305d8,this['y']+=_0x2305d8);
return this;

},'sub':function(_0x4095ed){
_0x4095ed instanceof Vector2?(this['x']-=_0x4095ed['x'],this['y']-=_0x4095ed['y']):(this['x']-=_0x4095ed,this['y']-=_0x4095ed);
return this;

},'mul':function(_0x2d555b){
_0x2d555b instanceof Vector2?(this['x']*=_0x2d555b['x'],this['y']*=_0x2d555b['y']):(this['x']*=_0x2d555b,this['y']*=_0x2d555b);
return this;

},'div':function(_0xfa993e){
_0xfa993e instanceof Vector2?(0x0!=_0xfa993e['x']&&(this['x']/=_0xfa993e['x']),0x0!=_0xfa993e['y']&&(this['y']/=_0xfa993e['y'])):0x0!=_0xfa993e&&(this['x']/=_0xfa993e,this['y']/=_0xfa993e);
return this;

},'equals':function(_0x227742){
return this['x']==_0x227742['x']&&this['y']==_0x227742['y'];

},'dot':function(_0x48c616){
return this['x']*_0x48c616['x']+this['y']*_0x48c616['y'];

},'cross':function(_0x2b0d62){
return this['x']*_0x2b0d62['y']-this['y']*_0x2b0d62['x'];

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

},'angleTo':function(_0x4252c2){
return Math['acos'](this['dot'](_0x4252c2)/(this['length']()*_0x4252c2['length']()));

},'toArray':function(_0x706c24){
return[this['x'],this['y']]['slice'](0x0,_0x706c24||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x55be90,_0x10d8b9){
this['x']=_0x55be90;
this['y']=_0x10d8b9;
return this;

},'unit':function(){
var _0x212964=this['length']();
if(0x0<_0x212964)return new Vector2(this['x']/_0x212964,this['y']/_0x212964);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x1caace=this['x'];
this['x']=-this['y'];
this['y']=_0x1caace;
return this;

},'turnLeft':function(){
var _0x7714d6=this['x'];
this['x']=this['y'];
this['y']=-_0x7714d6;
return this;

},'rotate':function(_0x520f7b){
var _0x4601b2=this['clone']();
this['x']=_0x4601b2['x']*Math['cos'](_0x520f7b)-_0x4601b2['y']*Math['sin'](_0x520f7b);
this['y']=_0x4601b2['x']*Math['sin'](_0x520f7b)+_0x4601b2['y']*Math['cos'](_0x520f7b);
return this;

}
};
Vector2['negative']=function(_0x424c63){
return new Vector2(-_0x424c63['x'],-_0x424c63['y']);

};
Vector2['add']=function(_0x1310bd,_0x37b3b5){
return _0x37b3b5 instanceof Vector2?new Vector2(_0x1310bd['x']+_0x37b3b5['x'],_0x1310bd['y']+_0x37b3b5['y']):new Vector2(_0x1310bd['x']+v,_0x1310bd['y']+v);

};
Vector2['subtract']=function(_0x42163f,_0x45feec){
return _0x45feec instanceof Vector2?new Vector2(_0x42163f['x']-_0x45feec['x'],_0x42163f['y']-_0x45feec['y']):new Vector2(_0x42163f['x']-v,_0x42163f['y']-v);

};
Vector2['multiply']=function(_0x2a6678,_0x314012){
return _0x314012 instanceof Vector2?new Vector2(_0x2a6678['x']*_0x314012['x'],_0x2a6678['y']*_0x314012['y']):new Vector2(_0x2a6678['x']*v,_0x2a6678['y']*v);

};
Vector2['divide']=function(_0x22acfd,_0x10735f){
return _0x10735f instanceof Vector2?new Vector2(_0x22acfd['x']/_0x10735f['x'],_0x22acfd['y']/_0x10735f['y']):new Vector2(_0x22acfd['x']/v,_0x22acfd['y']/v);

};
Vector2['equals']=function(_0x11ae06,_0x27b3b6){
return _0x11ae06['x']==_0x27b3b6['x']&&_0x11ae06['y']==_0x27b3b6['y'];

};
Vector2['dot']=function(_0x52b563,_0x3f7a38){
return _0x52b563['x']*_0x3f7a38['x']+_0x52b563['y']*_0x3f7a38['y'];

};
Vector2['cross']=function(_0x2331e6,_0x3f0ff5){
return _0x2331e6['x']*_0x3f0ff5['y']-_0x2331e6['y']*_0x3f0ff5['x'];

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
},'init':function(_0x3e92be){
this['domHandler']=_0x3e92be;
if('undefined'===typeof _0x3e92be)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x2e2428=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x2e2428['x'],this['mobile']['actualSize']['y']/_0x2e2428['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0xc855db=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0xc855db=_0xc855db['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x2e2428['x']*_0xc855db;
this['mobile']['actualSize']['y']=_0x2e2428['y']*_0xc855db;
this['scaleRatioMultiplier']['x']=_0xc855db;
this['scaleRatioMultiplier']['y']=_0xc855db;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x2e2428=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x2e2428['x'],this['desktop']['actualSize']['y']/_0x2e2428['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0xc855db=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0xc855db=_0xc855db['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x2e2428['x']*_0xc855db,this['desktop']['actualSize']['y']=_0x2e2428['y']*_0xc855db,this['scaleRatioMultiplier']['x']=_0xc855db,this['scaleRatioMultiplier']['y']=_0xc855db);

},'resizeLayers':function(){
for(var _0xab3939=0x0;
_0xab3939<this['coreDivsToResize']['length'];
_0xab3939++){
var _0x54e2f4=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0xab3939]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0xeba838=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x47bf78=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0xeba838&&(_0xeba838=0x0);
0x0>_0x47bf78&&(_0x47bf78=0x0);
ig['domHandler']['resizeOffset'](_0x54e2f4,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0xeba838,_0x47bf78);
var _0x575f3c=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x54e2f4,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x575f3c=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0xeba838=Math['min'](_0x575f3c['x'],_0x575f3c['y']),_0x575f3c=this['mobile']['actualResolution']['y']*_0xeba838,_0xd716fa=this['mobile']['actualResolution']['x']*_0xeba838,_0xeba838=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x575f3c/0x2),_0x47bf78=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0xd716fa/0x2);
0x0>_0xeba838&&(_0xeba838=0x0);
0x0>_0x47bf78&&(_0x47bf78=0x0);
ig['domHandler']['resizeOffset'](_0x54e2f4,Math['floor'](_0x575f3c),Math['floor'](_0xd716fa),_0xeba838,_0x47bf78);

}
}else ig['domHandler']['resize'](_0x54e2f4,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x54e2f4,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0xeba838=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x47bf78=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0xeba838&&(_0xeba838=0x0),0x0>_0x47bf78&&(_0x47bf78=0x0),ig['domHandler']['resizeOffset'](_0x54e2f4,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0xeba838,_0x47bf78));

}for(var _0x502d1b in this['adsToResize'])_0xab3939=ig['domHandler']['getElementById']('#'+_0x502d1b),_0x54e2f4=ig['domHandler']['getElementById']('#'+_0x502d1b+'-Box'),_0x575f3c=(window['innerWidth']-this['adsToResize'][_0x502d1b]['box-width'])/0x2+'px',_0xeba838=(window['innerHeight']-this['adsToResize'][_0x502d1b]['box-height'])/0x2+'px',_0xab3939&&ig['domHandler']['css'](_0xab3939,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x54e2f4&&ig['domHandler']['css'](_0x54e2f4,{
'left':_0x575f3c,'top':_0xeba838
});
_0xab3939=ig['domHandler']['getElementById']('#canvas');
_0x54e2f4=ig['domHandler']['getOffsets'](_0xab3939);
_0xab3939=_0x54e2f4['left'];
_0x54e2f4=_0x54e2f4['top'];
_0x575f3c=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x502d1b in this['dynamicClickableEntityDivs']){
_0xeba838=ig['domHandler']['getElementById']('#'+_0x502d1b);
if(ig['ua']['mobile']){
var _0xd716fa=this['dynamicClickableEntityDivs'][_0x502d1b]['entity_pos_x'],_0xbc6429=this['dynamicClickableEntityDivs'][_0x502d1b]['entity_pos_y'],_0xd0667b=this['dynamicClickableEntityDivs'][_0x502d1b]['width'],_0x47bf78=this['dynamicClickableEntityDivs'][_0x502d1b]['height'];
this['disableStretchToFitOnMobileFlag']?(_0xd716fa=Math['floor'](_0xab3939+_0xd716fa*this['scaleRatioMultiplier']['x'])+'px',_0xbc6429=Math['floor'](_0x54e2f4+_0xbc6429*this['scaleRatioMultiplier']['y'])+'px',_0xd0667b=Math['floor'](_0xd0667b*this['scaleRatioMultiplier']['x'])+'px',_0x47bf78=Math['floor'](_0x47bf78*this['scaleRatioMultiplier']['y'])+'px'):(_0xd716fa=Math['floor'](_0xd716fa*this['sizeRatio']['x'])+'px',_0xbc6429=Math['floor'](_0xbc6429*this['sizeRatio']['y'])+'px',_0xd0667b=Math['floor'](_0xd0667b*this['sizeRatio']['x'])+'px',_0x47bf78=Math['floor'](_0x47bf78*this['sizeRatio']['y'])+'px');

}else _0xd716fa=this['dynamicClickableEntityDivs'][_0x502d1b]['entity_pos_x'],_0xbc6429=this['dynamicClickableEntityDivs'][_0x502d1b]['entity_pos_y'],_0xd0667b=this['dynamicClickableEntityDivs'][_0x502d1b]['width'],_0x47bf78=this['dynamicClickableEntityDivs'][_0x502d1b]['height'],this['enableStretchToFitOnDesktopFlag']?(_0xd716fa=Math['floor'](_0xd716fa*this['sizeRatio']['x'])+'px',_0xbc6429=Math['floor'](_0xbc6429*this['sizeRatio']['y'])+'px',_0xd0667b=Math['floor'](_0xd0667b*this['sizeRatio']['x'])+'px',_0x47bf78=Math['floor'](_0x47bf78*this['sizeRatio']['y'])+'px'):(_0xd716fa=Math['floor'](_0xab3939+_0xd716fa*this['scaleRatioMultiplier']['x'])+'px',_0xbc6429=Math['floor'](_0x54e2f4+_0xbc6429*this['scaleRatioMultiplier']['y'])+'px',_0xd0667b=Math['floor'](_0xd0667b*this['scaleRatioMultiplier']['x'])+'px',_0x47bf78=Math['floor'](_0x47bf78*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0xeba838,{
'float':'left','position':'absolute','left':_0xd716fa,'top':_0xbc6429,'width':_0xd0667b,'height':_0x47bf78,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x502d1b]['font-size']&&ig['domHandler']['css'](_0xeba838,{
'font-size':this['dynamicClickableEntityDivs'][_0x502d1b]['font-size']*_0x575f3c+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x160804=!0x1,_0x160804=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x2440ed=this['domHandler']['getElementById']('#orientate'),_0x38428e=this['domHandler']['getElementById']('#game');
_0x160804?(this['domHandler']['show'](_0x2440ed),this['domHandler']['hide'](_0x38428e),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x38428e),this['domHandler']['hide'](_0x2440ed),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x20ec1a in this['adsToResize']){
var _0x31f5d7=ig['domHandler']['getElementById']('#'+_0x20ec1a),_0x5905aa=ig['domHandler']['getElementById']('#'+_0x20ec1a+'-Box'),_0x59f918=(window['innerWidth']-this['adsToResize'][_0x20ec1a]['box-width'])/0x2+'px',_0x3aad7c=(window['innerHeight']-this['adsToResize'][_0x20ec1a]['box-height'])/0x2+'px';
_0x31f5d7&&ig['domHandler']['css'](_0x31f5d7,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x5905aa&&ig['domHandler']['css'](_0x5905aa,{
'left':_0x59f918,'top':_0x3aad7c
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x4c2240){
_0x4c2240['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1bf88f){
_0x1bf88f['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x4f2944){
_0x4f2944['preventDefault']();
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
document['ontouchmove']=function(_0x2a3807){
window['scrollTo'](0x0,0x1);
_0x2a3807['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x2a2d9f=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x1ed539='ontouchstart'in document['documentElement'];
if(_0x2a2d9f&&_0x1ed539){
var _0x3b1f79=_0x2a2d9f=!0x1,_0x5ced92=0x0,_0x3b0872=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x2a2d9f=!0x0);

}catch(_0x3679da){

}try{
if(_0x2a2d9f)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x52ce26){

}_0x2a2d9f=document['head']||document['body'];
_0x1ed539=document['createElement']('style');
_0x1ed539['type']='text/css';
_0x1ed539['styleSheet']?_0x1ed539['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x1ed539['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x2a2d9f['appendChild'](_0x1ed539);
try{
addEventListener('test',null,{
get 'passive'(){
_0x3b1f79=!0x0;

}
});

}catch(_0x2556e8){

}document['addEventListener']('touchstart',function(_0x369460){
0x1===_0x369460['touches']['length']&&(_0x5ced92=_0x369460['touches'][0x0]['clientY'],_0x3b0872=0x0===window['pageYOffset']);

},!!_0x3b1f79&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x5c6b81){
var _0x2218ae;
if(_0x2218ae=_0x3b0872){
_0x3b0872=!0x1;
_0x2218ae=_0x5c6b81['touches'][0x0]['clientY'];
var _0x23cbb4=_0x2218ae-_0x5ced92;
_0x2218ae=(_0x5ced92=_0x2218ae,0x0<_0x23cbb4);

}if(_0x2218ae)return _0x5c6b81['preventDefault']();

},!!_0x3b1f79&&{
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
},'run':function(_0x1975f7,_0x3e0089){
if(this['apiAvailable'][_0x1975f7])this['apiAvailable'][_0x1975f7](_0x3e0089);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x3a1778){
this['debug']&&console['log']('play\x20sound\x20',_0x3a1778);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x183676){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x183676?this['stayMuteFlag']=!0x0:_0x183676&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x311ae9){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x311ae9?this['stayMuteFlag']=!0x1:_0x311ae9&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x25479c,_0x45de60){
this['parent'](_0x25479c,_0x45de60);
for(var _0x5b8a35 in _0x25479c)this['soundList'][_0x5b8a35]=_0x5b8a35,ig['music']['add'](_0x25479c[_0x5b8a35]['path']+'.*',_0x5b8a35);
_0x45de60&&_0x45de60['loop']&&(ig['music']['loop']=_0x45de60['loop']);

},'play':function(_0x1f2dd3){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x1f2dd3?ig['music']['play'](_0x1f2dd3):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x3c038c){
console['log']('impactmusic:',_0x3c038c);
ig['music']['volume']=0x0>_0x3c038c?0x0:isNaN(_0x3c038c)?0x1:0x1<_0x3c038c?0x1:_0x3c038c;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x49d99b){
this['parent'](_0x49d99b);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x331f6f){
this['parent'](_0x331f6f);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x4004b6,_0x5cb4f8){
this['parent'](_0x4004b6,_0x5cb4f8);
for(var _0x4b36bd in _0x4004b6){
var _0x195c70=new ig['Sound'](_0x4004b6[_0x4b36bd]['path']+'.*');
this['soundList'][_0x4b36bd]=_0x195c70;

}
},'play':function(_0x5e91d5){
this['stayMuteFlag']||('object'===typeof _0x5e91d5?(console['log'](_0x5e91d5+'\x20exists'),_0x5e91d5['play']()):'string'===typeof _0x5e91d5&&this['soundList'][_0x5e91d5]['play']());

},'stop':function(_0x536433){
this['parent'](_0x536433);
_0x536433['stop']();

},'volume':function(_0xb5654f){
ig['soundManager']['volume']=0x0>_0xb5654f?0x0:isNaN(_0xb5654f)?0x1:0x1<_0xb5654f?0x1:_0xb5654f;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x3a2c6e){
this['parent'](_0x3a2c6e);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x3aaf82){
this['parent'](_0x3aaf82);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0xb5d27c,_0x258ff3){
this['parent'](_0xb5d27c,_0x258ff3);
for(var _0x178268 in _0xb5d27c){
var _0x5af66e=_0xb5d27c[_0x178268]['path'],_0x5af66e=new Howl({
'src':[_0x5af66e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5af66e+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x178268]=_0x5af66e;

}
},'play':function(_0x56bf9b){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x56bf9b?_0x56bf9b['play']():'string'===typeof _0x56bf9b&&this['soundList'][_0x56bf9b]['play']());

},'stop':function(_0x5744d0){
this['parent'](_0x5744d0);
'object'===typeof _0x5744d0?_0x5744d0['stop']():'string'===typeof _0x5744d0&&this['soundList'][_0x5744d0]['stop']();

},'volume':function(_0x27cd58){
for(var _0x326f9b in this['soundList']){
if(0x0>_0x27cd58){
this['soundList'][_0x326f9b]['volume'](0x0);
break;

}isNaN(_0x27cd58)?this['soundList'][_0x326f9b]['volume'](0x1):0x1<_0x27cd58?this['soundList'][_0x326f9b]['volume'](0x1):this['soundList'][_0x326f9b]['volume'](_0x27cd58);

}
},'getVolume':function(){
for(var _0x3a0f6e in this['soundList'])return this['soundList'][_0x3a0f6e]['volume']();

},'mute':function(_0x57bf05){
this['parent'](_0x57bf05);
Howler['mute'](!0x0);

},'unmute':function(_0x42b36f){
this['parent'](_0x42b36f);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1f4dbd,_0x22e1fb){
this['parent'](_0x1f4dbd,_0x22e1fb);
for(var _0x5b58e4 in _0x1f4dbd){
var _0xb8df3d=_0x1f4dbd[_0x5b58e4]['path'],_0xb8df3d=new Howl({
'src':[_0xb8df3d+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xb8df3d+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x5b58e4]=_0xb8df3d;

}
},'play':function(_0x1482c8){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x1482c8)this['bgmPlaying']=!0x0,_0x1482c8['play']();
else if('string'===typeof _0x1482c8)this['bgmPlaying']=!0x0,this['soundList'][_0x1482c8]['play']();
else for(var _0x27b253 in this['soundList']){
this['soundList'][_0x27b253]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x11977f){
this['parent'](_0x11977f);
if(this['bgmPlaying']){
for(var _0x10324e in this['soundList'])this['soundList'][_0x10324e]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x590e26){
console['log']('howler',_0x590e26);
for(var _0xf38ad2 in this['soundList']){
if(0x0>_0x590e26){
this['soundList'][_0xf38ad2]['volume'](0x0);
break;

}isNaN(_0x590e26)?this['soundList'][_0xf38ad2]['volume'](0x1):0x1<_0x590e26?this['soundList'][_0xf38ad2]['volume'](0x1):this['soundList'][_0xf38ad2]['volume'](_0x590e26);

}
},'getVolume':function(){
for(var _0xee210 in this['soundList'])return this['soundList'][_0xee210]['volume']();

},'mute':function(_0x49850b){
this['parent'](_0x49850b);
Howler['mute'](!0x0);

},'unmute':function(_0x303fc1){
this['parent'](_0x303fc1);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x551857,_0x1f940e){
this['parent'](_0x551857,_0x1f940e);
for(var _0x3901db in _0x551857){
this['soundList'][_0x3901db]=_0x3901db;
var _0x2151c2=_0x551857[_0x3901db]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x2151c2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2151c2+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x551857[_0x3901db]['startMp3'],'end':_0x551857[_0x3901db]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x15512d){
console['log']('jukebox:',_0x15512d);
0x0>=_0x15512d?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x15512d)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x15512d?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x15512d);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x13fd43){
this['parent'](_0x13fd43);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x73f220){
this['parent'](_0x73f220);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x3b9670){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x48c613){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x1e429a){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x3b9670));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x3b9670,this['initWebAudio'](_0x3b9670));

},'initWebAudio':function(_0x301374){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x2512da='start',_0x45359a='stop',_0x4cf073=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4cf073['start']&&(_0x2512da='noteOn');
this['webaudio']['compatibility']['start']=_0x2512da;
'function'!==typeof _0x4cf073['stop']&&(_0x45359a='noteOff');
this['webaudio']['compatibility']['stop']=_0x45359a;
for(var _0x37ef4e in _0x301374){
this['soundList'][_0x37ef4e]=_0x37ef4e;
var _0x45359a=_0x301374[_0x37ef4e]['path'],_0x2512da=_0x45359a+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x34eabe=_0x45359a+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x34eabe=_0x2512da):(_0x45359a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x45359a['indexOf']('safari')&&-0x1>=_0x45359a['indexOf']('chrome')&&(_0x34eabe=_0x2512da),_0x45359a['indexOf']('win64')&&(_0x34eabe=_0x2512da));
var _0x5f000c=new XMLHttpRequest();
_0x5f000c['open']('GET',_0x34eabe,!0x0);
_0x5f000c['responseType']='arraybuffer';
_0x5f000c['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x5f000c['response'],function(_0x4a47e9){
this['webaudio']['buffer']=_0x4a47e9;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x34eabe+'\x22.');

});

}['bind'](this);
_0x5f000c['send']();
if(0x4==_0x5f000c['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x3c3f04){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x301374));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x1681e1=function(){
var _0x48f7d4=webaudio['context'],_0x4e86c0=_0x48f7d4['createBuffer'](0x1,0x1,0x5622),_0x1ea359=_0x48f7d4['createBufferSource']();
_0x1ea359['buffer']=_0x4e86c0;
_0x1ea359['connect'](_0x48f7d4['destination']);
'undefined'===typeof _0x1ea359['start']?_0x1ea359['noteOn'](0x0):_0x1ea359['start'](0x0);
setTimeout(function(){
(_0x1ea359['playbackState']===_0x1ea359['PLAYING_STATE']||_0x1ea359['playbackState']===_0x1ea359['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x1681e1,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x1681e1,!0x1);

}
},'initHTML5Audio':function(_0x3d2923){
if(this['useHTML5Audio']&&this['audio']){
var _0x4c4728=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x4c4728['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x4c4728['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4c4728['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4c4728['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4c4728['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x4c4728['canPlayType']('audio/x-m4a;
')||_0x4c4728['canPlayType']('audio/m4a;
')||_0x4c4728['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4c4728['canPlayType']('audio/x-mp4;
')||_0x4c4728['canPlayType']('audio/mp4;
')||_0x4c4728['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4c4728['canPlayType']('audio/webm;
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
for(var _0x5ac1ac in _0x3d2923){
this['soundList'][_0x5ac1ac]=_0x5ac1ac;
var _0xc4cfec=_0x3d2923[_0x5ac1ac]['path'],_0x4c4728=_0xc4cfec+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xc4cfec=_0xc4cfec+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2e9306=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x2e9306=_0x4c4728:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x2e9306=_0xc4cfec);
if(_0x2e9306){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2e9306=_0xc4cfec):(_0x3d2923=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3d2923['indexOf']('safari')&&-0x1>=_0x3d2923['indexOf']('chrome')&&(_0x2e9306=_0xc4cfec));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x2e9306;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x2e9306;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x12cd03=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x12cd03,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x12cd03,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x29cc44,_0x51c613){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x51c613&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x5ee331='start',_0x5ac947='stop',_0x2e11c7=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2e11c7['start']&&(_0x5ee331='noteOn');
this['webaudio']['compatibility']['start']=_0x5ee331;
'function'!==typeof _0x2e11c7['stop']&&(_0x5ac947='noteOff');
this['webaudio']['compatibility']['stop']=_0x5ac947;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x27b78f){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x29cc44||isNaN(_0x29cc44))_0x29cc44=0x0,this['pausedTime']&&(_0x29cc44=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x29cc44,this['webaudio']['buffer']['duration']-_0x29cc44),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x29cc44));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x29cc44);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x39784c=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x29cc44)&&(_0x29cc44=0x0,this['pausedTime']&&(_0x29cc44=this['pausedTime'])),_0x5ee331=this['_duration']-_0x29cc44,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x1a537e=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x1a537e;

}this['play']();

}['bind'](this),0x3e8*_0x5ee331+this['playDelay']),0x4===_0x39784c['readyState']||!_0x39784c['readyState']&&navigator['isCocoonJS'])_0x39784c['readyState']=0x4,_0x39784c['currentTime']=_0x29cc44,_0x39784c['muted']=this['muteFlag']||_0x39784c['muted'],_0x39784c['volume']=this['_volume'],setTimeout(function(){
_0x39784c['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x1c0b7b=function(){
typeof('function'==this['play'])&&(this['play'](),_0x39784c['removeEventListener']('canplaythrough',_0x1c0b7b,!0x1));

}['bind'](this);
_0x39784c['addEventListener']('canplaythrough',_0x1c0b7b,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x2fcb2e=this['audio'];
0x4==_0x2fcb2e['readyState']&&(this['pausedTime']=_0x2fcb2e['currentTime'],_0x2fcb2e['currentTime']=0x0,_0x2fcb2e['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0xd37d42){
if(isNaN(_0xd37d42)||null==_0xd37d42)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0xd37d42,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x19368f){
this['parent'](_0x19368f);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x4b00e9){
this['parent'](_0x4b00e9);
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
},'buttonSound':{
'path':'media/audio/button'
},'selectSound':{
'path':'media/audio/select'
},'correctSound':{
'path':'media/audio/correct'
},'incorrectSound':{
'path':'media/audio/incorrect'
},'solvedSound':{
'path':'media/audio/solved'
}
},'bgm':{
'background':{
'path':'media/audio/background','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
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

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
ig['soundHandler']['bgmPlayer']['webaudio']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['state']&&'running'!==ig['soundHandler']['bgmPlayer']['webaudio']['context']['state']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x277852){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x277852);

},'muteBGM':function(_0x4d6c1e){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x4d6c1e);

},'unmuteSFX':function(_0x272729){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x272729);

},'unmuteBGM':function(_0x1caa3a){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x1caa3a);

},'muteAll':function(_0x1e1fba){
this['muteSFX'](_0x1e1fba);
this['muteBGM'](_0x1e1fba);

},'unmuteAll':function(_0x4ecf4b){
this['unlockWebAudio']();
this['unmuteSFX'](_0x4ecf4b);
this['unmuteBGM'](_0x4ecf4b);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'initWindowHandler':function(){
'true'===ig['domHandler']['getQueryVariable']('webview')?($(window)['focus'](function(){
ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

}),$(window)['blur'](function(){
ig['game']&&ig['game']['pauseGame']();
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

})):(window['onfocus']=function(){
ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},window['onblur']=function(){
ig['game']&&ig['game']['pauseGame']();
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

});

},'initPowerButtonFix':function(){
var _0x8eb0ee=this['getHiddenProp']();
_0x8eb0ee&&(_0x8eb0ee=_0x8eb0ee['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0x8eb0ee,this['visChange']));
window['addEventListener']('pagehide',function(){
ig['game']&&ig['game']['pauseGame']();
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1);
window['addEventListener']('pageshow',function(){
ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x25b0b6=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x4b9709=0x0;
_0x4b9709<_0x25b0b6['length'];
_0x4b9709++)if(_0x25b0b6[_0x4b9709]+'Hidden'in document)return _0x25b0b6[_0x4b9709]+'Hidden';
return null;

},'isHidden':function(){
var _0x5797ba=this['getHiddenProp']();
return!_0x5797ba?!0x1:document[_0x5797ba];

},'visChange':function(){
ig['soundHandler']['isHidden']()?(ig['ua']['mobile']&&ig['game']&&ig['game']['pauseGame'](),ig['soundHandler']&&ig['soundHandler']['forceMuteAll']()):(ig['ua']['mobile']&&ig['game']&&ig['game']['resumeGame'](),ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']());

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x5b1a88;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x5c8717=this['bgmPlayer']['jukeboxPlayer'];
if(_0x5c8717){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x5b1a88=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x2aa6b0=0.1;
ig['ua']['mobile']&&(_0x2aa6b0=0.115,ig['ua']['android']&&(_0x2aa6b0=0.45,_0x5b1a88&&(_0x2aa6b0=0.3)));
_0x5c8717['settings']['spritemap']['music']&&(_0x5b1a88=_0x5c8717['settings']['spritemap']['music']['end']-_0x2aa6b0,_0x5c8717['getCurrentTime']()>=_0x5b1a88&&(_0x5b1a88=_0x5c8717['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x5c8717['play'](_0x5b1a88,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x2aa6b0)):_0x5c8717['setCurrentTime'](_0x5b1a88)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x5b1a88=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x2aa6b0=0.1,ig['ua']['mobile']&&(_0x2aa6b0=0.115,ig['ua']['android']&&(_0x2aa6b0=0.45,_0x5b1a88&&(_0x2aa6b0=0.3))),_0x5c8717=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x5c8717=0.05),ig['music']['currentTrack']&&(_0x5b1a88=ig['music']['currentTrack']['duration']-_0x2aa6b0,ig['music']['currentTrack']['currentTime']>=_0x5b1a88&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x5c8717,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x2aa6b0)):ig['music']['currentTrack']['currentTime']=_0x5c8717)));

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
var _0x59437f=null;
this['browserPrefixes']['forEach'](function(_0x3ce16b){
if(this['getHiddenPropertyName'](_0x3ce16b)in document)return _0x59437f=_0x3ce16b;

}['bind'](this));
return _0x59437f;

},'getHiddenPropertyName':function(_0xcd9901){
return _0xcd9901?_0xcd9901+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x12f2f1){
return(_0x12f2f1?_0x12f2f1:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x56bb6b){
return _0x56bb6b?_0x56bb6b+'VisibilityState':'visibilityState';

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

},'focus':function(_0x18d696){
window['focus']&&_0x18d696&&window['focus']();

},'handleDelayedEvent':function(_0xb43506){
if(!this['hasView']()||'pause'===_0xb43506['type']||'pageHide'===_0xb43506['type']||'blur'===_0xb43506['type']||'focusout'===_0xb43506['type']){
if('blur'===_0xb43506['type']||'focusout'===_0xb43506['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0xb43506);

}if('focus'===_0xb43506['type']||'focusin'===_0xb43506['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0xb43506);

},'startDelayedEventHandler':function(_0x1f1671){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0xd90ac3){
this['handleDelayedEvent'](_0xd90ac3);

}['bind'](this,_0x1f1671),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x1f1671):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x4d558b){
this['handleDelayedEvent'](_0x4d558b);

}['bind'](this,_0x1f1671),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x1f1671):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x193461){
this['handleDelayedEvent'](_0x193461);

}['bind'](this,_0x1f1671),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x1f1671);

},'onChange':function(_0x1bc7c2){
this['startDelayedEventHandler'](_0x1bc7c2);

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

},'isSet':function(_0x2b7d82){
return null!==this['get'](_0x2b7d82);

},'initUnset':function(_0x3ed194,_0x259eed){
null===this['get'](_0x3ed194)&&this['set'](_0x3ed194,_0x259eed);

},'get':function(_0x19f000){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x19f000));

}catch(_0x5426d2){
return window['localStorage']['getItem'](_0x19f000);

}
},'getInt':function(_0x3bebe6){
return~~this['get'](_0x3bebe6);

},'getFloat':function(_0x5680bf){
return parseFloat(this['get'](_0x5680bf));

},'getBool':function(_0x3a8abb){
return!!this['get'](_0x3a8abb);

},'key':function(_0xeccdb9){
return this['isCapable']()?window['localStorage']['key'](_0xeccdb9):null;

},'set':function(_0x2d7c1b,_0x558669){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2d7c1b,JSON['stringify'](_0x558669));

}catch(_0x25538a){
console['log'](_0x25538a);

}
},'setHighest':function(_0x3eff28,_0x39f56b){
_0x39f56b>this['getFloat'](_0x3eff28)&&this['set'](_0x3eff28,_0x39f56b);

},'remove':function(_0x235bd3){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x235bd3);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.mouse')['requires']('plugins.data.vector')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x12a89d in this['bindings']){
this[_0x12a89d]=_0x12a89d;
for(var _0x2ad5b3=0x0;
_0x2ad5b3<this['bindings'][_0x12a89d]['length'];
_0x2ad5b3++)ig['input']['bind'](this['bindings'][_0x12a89d][_0x2ad5b3],_0x12a89d);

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
for(var _0x2583db in this['bindings']){
this[_0x2583db]=_0x2583db;
for(var _0x33cee3=0x0;
_0x33cee3<this['bindings'][_0x2583db]['length'];
_0x33cee3++)ig['input']['bind'](this['bindings'][_0x2583db][_0x33cee3],_0x2583db);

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
var _0x25999f=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x25999f&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x25999f;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x4ae40f){
return'object'==typeof _0x4ae40f?_0x4ae40f['pressed']:0x1==_0x4ae40f;

},'buttonDown':function(_0x5ea24f){
if(_0x5ea24f=this['bindings'][_0x5ea24f])this['states'][_0x5ea24f]=!0x0,this['downLocks'][_0x5ea24f]||(this['presses'][_0x5ea24f]=!0x0,this['downLocks'][_0x5ea24f]=!0x0);

},'buttonUp':function(_0x3c8d46){
if((_0x3c8d46=this['bindings'][_0x3c8d46])&&this['downLocks'][_0x3c8d46]&&!this['upLocks'][_0x3c8d46])this['states'][_0x3c8d46]=!0x1,this['releases'][_0x3c8d46]=!0x0,this['upLocks'][_0x3c8d46]=!0x0;

},'clearPressed':function(){
for(var _0x174822 in this['releases'])this['states'][_0x174822]=!0x1,this['downLocks'][_0x174822]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x41bd33,_0x2b4e7e){
this['bindings'][_0x41bd33]=_0x2b4e7e;

},'unbind':function(_0x201dce){
this['releases'][this['bindings'][_0x201dce]]=!0x0;
this['bindings'][_0x201dce]=null;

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

},'state':function(_0x28ea68){
return this['states'][_0x28ea68];

},'pressed':function(_0x317904){
return this['presses'][_0x317904];

},'released':function(_0x3d7000){
return this['releases'][_0x3d7000];

},'clamp':function(_0x447eac,_0x197d20,_0x2b3619){
return _0x447eac<_0x197d20?_0x197d20:_0x447eac>_0x2b3619?_0x2b3619:_0x447eac;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x46d2b4 in this['bindings']){
for(var _0x6128bc=!0x1,_0x33a497=0x0;
_0x33a497<this['list']['length'];
_0x33a497++){
var _0x2643df=this['list'][_0x33a497];
if(_0x2643df&&_0x2643df['buttons']&&this['buttonPressed'](_0x2643df['buttons'][_0x46d2b4])){
_0x6128bc=!0x0;
break;

}
}_0x6128bc?this['buttonDown'](_0x46d2b4):this['buttonUp'](_0x46d2b4);

}for(_0x33a497=0x0;
_0x33a497<this['list']['length'];
_0x33a497++)if((_0x2643df=this['list'][_0x33a497])&&_0x2643df['axes']){
_0x46d2b4=_0x2643df['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x6128bc=_0x2643df['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x57a68d=_0x2643df['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x2643df=_0x2643df['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x46d2b4)?0x0:_0x46d2b4;
this['leftStick']['y']+=isNaN(_0x6128bc)?0x0:_0x6128bc;
this['rightStick']['x']+=isNaN(_0x57a68d)?0x0:_0x57a68d;
this['rightStick']['y']+=isNaN(_0x2643df)?0x0:_0x2643df;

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
for(var _0x353039 in this['bindings'])for(var _0x26a872=0x0;
_0x26a872<this['bindings'][_0x353039]['length'];
_0x26a872++)ig['gamepadInput']['bind'](this['bindings'][_0x353039][_0x26a872],_0x353039);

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
for(var _0x49657e=[],_0x20ea21=0x0;
_0x20ea21<ig['multitouchInput']['touches']['length'];
_0x20ea21++){
var _0x21de16=ig['multitouchInput']['touches'][_0x20ea21];
_0x49657e['push']({
'x':_0x21de16['x'],'y':_0x21de16['y']
});

}return _0x49657e;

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

},'touchmove':function(_0x149fca){
if(ig['ua']['touchDevice']){
var _0x178485=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4d2d5c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x178485=ig['system']['scale']*(_0x178485/ ig['system']['realWidth']),_0x4d2d5c=ig['system']['scale']*(_0x4d2d5c/ ig['system']['realHeight']);
if(_0x149fca['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x149fca['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x564308={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x564308=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3d1502=0x0;
_0x3d1502<_0x149fca['touches']['length'];
_0x3d1502++){
var _0x1a4b8c=_0x149fca['touches'][_0x3d1502];
_0x1a4b8c&&this['touches']['push']({
'x':(_0x1a4b8c['clientX']-_0x564308['left'])/_0x178485,'y':(_0x1a4b8c['clientY']-_0x564308['top'])/_0x4d2d5c
});

}
}else this['windowMove'](_0x149fca);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5cd0c7){

}
},'touchdown':function(_0x2dd975){
var _0x31c88d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5dfdfa=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x31c88d=ig['system']['scale']*(_0x31c88d/ ig['system']['realWidth']),_0x5dfdfa=ig['system']['scale']*(_0x5dfdfa/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x2dd975);
else if(ig['ua']['touchDevice']&&_0x2dd975['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2dd975['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x40381f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x40381f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4578a8=0x0;
_0x4578a8<_0x2dd975['touches']['length'];
_0x4578a8++){
var _0x4595a9=_0x2dd975['touches'][_0x4578a8];
_0x4595a9&&this['touches']['push']({
'x':(_0x4595a9['clientX']-_0x40381f['left'])/_0x31c88d,'y':(_0x4595a9['clientY']-_0x40381f['top'])/_0x5dfdfa
});

}
}
},'touchup':function(_0x239dfb){
var _0xcefd47=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0xcefd47=ig['system']['scale']*(_0xcefd47/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x239dfb);
else{
this['lastEventUp']=_0x239dfb;
var _0x332db3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x332db3=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x239dfb=(_0x239dfb['changedTouches'][0x0]['clientX']-_0x332db3['left'])/_0xcefd47;
for(_0xcefd47=0x0;
_0xcefd47<this['touches']['length'];
_0xcefd47++)this['touches'][_0xcefd47]['x']>=_0x239dfb-0x28&&this['touches'][_0xcefd47]['x']<=_0x239dfb+0x28&&this['touches']['splice'](_0xcefd47,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4927bf){

}
},'windowKeyDown':function(_0x470cb2){
var _0x2119d3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x235ad8=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2119d3=ig['system']['scale']*(_0x2119d3/ ig['system']['realWidth']),_0x235ad8=ig['system']['scale']*(_0x235ad8/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x17d39f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x17d39f=ig['system']['canvas']['getBoundingClientRect']());
_0x470cb2=_0x470cb2['changedTouches']?_0x470cb2['changedTouches']:[_0x470cb2];
for(var _0x376e62=0x0;
_0x376e62<_0x470cb2['length'];
++_0x376e62){
for(var _0x1b359a=_0x470cb2[_0x376e62],_0x44f1b4='undefined'!=typeof _0x1b359a['identifier']?_0x1b359a['identifier']:'undefined'!=typeof _0x1b359a['pointerId']?_0x1b359a['pointerId']:0x1,_0x37bfb2=(_0x1b359a['clientX']-_0x17d39f['left'])/_0x2119d3,_0x1b359a=(_0x1b359a['clientY']-_0x17d39f['top'])/_0x235ad8,_0x1d0983=0x0;
_0x1d0983<this['touches']['length'];
++_0x1d0983)this['touches'][_0x1d0983]['identifier']==_0x44f1b4&&this['touches']['splice'](_0x1d0983,0x1);
this['touches']['push']({
'x':_0x37bfb2,'y':_0x1b359a,'identifier':_0x44f1b4
});

}for(_0x2119d3=0x0;
_0x2119d3<this['touches']['length'];
_0x2119d3++);

}
},'windowKeyUp':function(_0xbdf2e2){
_0xbdf2e2='undefined'!=typeof _0xbdf2e2['identifier']?_0xbdf2e2['identifier']:'undefined'!=typeof _0xbdf2e2['pointerId']?_0xbdf2e2['pointerId']:0x1;
for(var _0x340969=0x0;
_0x340969<this['touches']['length'];
++_0x340969)this['touches'][_0x340969]['identifier']==_0xbdf2e2&&this['touches']['splice'](_0x340969,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x17d914){

}
},'windowMove':function(_0x4e1a5d){
var _0xff15ee=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x377002=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0xff15ee=ig['system']['scale']*(_0xff15ee/ ig['system']['realWidth']),_0x377002=ig['system']['scale']*(_0x377002/ ig['system']['realHeight']),_0xe93def={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xe93def=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0xb7e2='undefined'!=typeof _0x4e1a5d['identifier']?_0x4e1a5d['identifier']:'undefined'!=typeof _0x4e1a5d['pointerId']?_0x4e1a5d['pointerId']:0x1,_0xd582a2=0x0;
_0xd582a2<this['touches']['length'];
++_0xd582a2)if(this['touches'][_0xd582a2]['identifier']==_0xb7e2){
var _0x275129=(_0x4e1a5d['clientY']-_0xe93def['top'])/_0x377002;
this['touches'][_0xd582a2]['x']=(_0x4e1a5d['clientX']-_0xe93def['left'])/_0xff15ee;
this['touches'][_0xd582a2]['y']=_0x275129;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x398e0d){

}
},'clear':function(){
for(var _0x4fddd9=0x0;
_0x4fddd9<this['released']['length'];
++_0x4fddd9)this['released'][_0x4fddd9]&&(this['released']['splice'](_0x4fddd9,0x1),_0x4fddd9--);

},'pollMultitouch':function(_0x4fde52){
!this['multitouchCapable']&&0x1<_0x4fde52&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x161e3f,_0x3d72bb){
for(var _0x2c9eec=0x0;
_0x2c9eec<_0x3d72bb['length'];
_0x2c9eec++)for(var _0x24a2bf=0x0;
_0x24a2bf<_0x161e3f['length'];
_0x24a2bf++)_0x161e3f[_0x24a2bf]['identifier']===_0x3d72bb[_0x2c9eec]['identifier']&&(_0x161e3f['splice'](_0x24a2bf,0x1),_0x24a2bf--);

},'updateSizeProperties':function(){
var _0x1a5e3e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4d50c5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x1a5e3e/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0x4d50c5/ ig['system']['realHeight']);

},'upgrade':function(_0x2a54fa,_0x2cb60d,_0x2f29d3){
var _0x125729={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x125729=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x318125=(_0x2f29d3['clientX']-_0x125729['left'])/this['scaleX'],_0x125729=(_0x2f29d3['clientY']-_0x125729['top'])/this['scaleY'],_0x3a4a27=0x0;
_0x3a4a27<_0x2a54fa['length'];
_0x3a4a27++)if(void 0x0!==typeof _0x2a54fa[_0x3a4a27]['identifier']&&void 0x0!==typeof _0x2f29d3['identifier']&&_0x2f29d3['identifier']===_0x2a54fa[_0x3a4a27]['identifier']){
_0x2a54fa['splice'](_0x3a4a27,0x1);
_0x2cb60d['push']({
'identifier':_0x2f29d3['identifier'],'x':_0x318125,'y':_0x125729
});
break;

}
},'updateArray':function(_0x46bd8c,_0x4dd33d){
var _0xc69f7f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xc69f7f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x45c58a=(_0x4dd33d['clientX']-_0xc69f7f['left'])/this['scaleX'],_0xc69f7f=(_0x4dd33d['clientY']-_0xc69f7f['top'])/this['scaleY'],_0x4c5c8b=0x0;
_0x4c5c8b<_0x46bd8c['length'];
_0x4c5c8b++)if(void 0x0!==typeof _0x46bd8c[_0x4c5c8b]['identifier']&&void 0x0!==typeof _0x4dd33d['identifier']&&_0x4dd33d['identifier']===_0x46bd8c[_0x4c5c8b]['identifier']){
_0x46bd8c[_0x4c5c8b]['x']=_0x45c58a;
_0x46bd8c[_0x4c5c8b]['y']=_0xc69f7f;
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

},'initUnset':function(_0x3f0561,_0x441235){
null===this['get'](_0x3f0561)&&this['set'](_0x3f0561,_0x441235);

},'set':function(_0x4176aa,_0x421916){
this['tempData'][_0x4176aa]=JSON['stringify'](_0x421916);

},'setHighest':function(_0x1f90b3,_0x1075b0){
_0x1075b0>this['getFloat'](_0x1f90b3)&&this['set'](_0x1f90b3,_0x1075b0);

},'get':function(_0x59a86a){
return'undefined'==typeof this['tempData'][_0x59a86a]?null:JSON['parse'](this['tempData'][_0x59a86a]);

},'getInt':function(_0x51aea8){
return~~this['get'](_0x51aea8);

},'getFloat':function(_0x4a7969){
return parseFloat(this['get'](_0x4a7969));

},'getBool':function(_0x4433b3){
return!!this['get'](_0x4433b3);

},'isSet':function(_0x343470){
return null!==this['get'](_0x343470);

},'remove':function(_0x234ae5){
delete this['tempData'][_0x234ae5];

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

}catch(_0x40ad72){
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

},'press':function(_0x540107){
return ig['input']['pressed'](_0x540107)||this['gamepad']&&this['gamepad']['press'](_0x540107)?!0x0:!0x1;

},'held':function(_0x30e4d1){
return ig['input']['state'](_0x30e4d1)||this['gamepad']&&this['gamepad']['state'](_0x30e4d1)?!0x0:!0x1;

},'release':function(_0xae2d27){
return ig['input']['released'](_0xae2d27)||this['gamepad']&&this['gamepad']['released'](_0xae2d27)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x512869,_0x319906,_0x1ef5cf,_0x43945f,_0x7be638){
return _0x512869['x']>_0x319906+_0x43945f||_0x512869['x']<_0x319906||_0x512869['y']>_0x1ef5cf+_0x7be638||_0x512869['y']<_0x1ef5cf?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x1f0bbb){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x172d92){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x172d92):null;

},'storageGet':function(_0x3ce682){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x3ce682):null;

},'storageSet':function(_0x183a6e,_0xd3985){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x183a6e,_0xd3985):null;

},'assert':function(_0x1d740b,_0x522bea,_0xecd06){
if(_0x522bea!==_0xecd06)throw'actualValue:'+_0x522bea+'\x20not\x20equal\x20to\x20testValue:'+_0xecd06+'\x20at\x20'+_0x1d740b;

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
var _0x2f2b86=this['storage']['get'](this['storageName']);
if(null===_0x2f2b86||'undefined'===typeof _0x2f2b86)_0x2f2b86=this['initData']();
for(var _0x28a912 in _0x2f2b86)this['sessionData'][_0x28a912]=_0x2f2b86[_0x28a912];
this['storage']['set'](this['storageName'],_0x2f2b86);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x2fafa8=this['storage']['get'](this['storageName']),_0x3804a8;
for(_0x3804a8 in _0x2fafa8)_0x2fafa8[_0x3804a8]=this['sessionData'][_0x3804a8];
this['storage']['set'](this['storageName'],_0x2fafa8);

};
ig['Game']['prototype']['load']=function(_0x27258a){
return this['storage']['get'](this['storageName'])[_0x27258a];

};
ig['Game']['prototype']['save']=function(_0x173b0b,_0x2eb4c4){
var _0x3ce40d=this['storage']['get'](this['storageName']);
_0x3ce40d[_0x173b0b]=_0x2eb4c4;
this['storage']['set'](this['storageName'],_0x3ce40d);

};

});
this['START_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0);

}
});
EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x358e00,_0x15b270,_0x2e1580){
this['parent'](_0x358e00,_0x15b270,_0x2e1580);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x358e00=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x15b270=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x358e00['chain'](_0x15b270);
_0x358e00['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0xa5d9f5){
for(k in dynamicClickableEntityDivs)if(k==_0xa5d9f5)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x57fadc,_0x18c3af,_0x4bc128){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x57fadc)?(ig['game']['showOverlay']([_0x57fadc]),$('#'+_0x57fadc)['find']('[href]')['attr']('href',_0x18c3af)):this['createClickableOutboundLayer'](_0x57fadc,_0x18c3af,'media/graphics/misc/invisible.png',_0x4bc128));

},'createClickableOutboundLayer':function(_0x4d77cb,_0x1b2581,_0x2e559c,_0x23aa33){
var _0x5525d6=ig['$new']('div');
_0x5525d6['id']=_0x4d77cb;
document['body']['appendChild'](_0x5525d6);
$('#'+_0x5525d6['id'])['css']('float','left');
$('#'+_0x5525d6['id'])['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x73d3bf=window['innerHeight']/mobileHeight,_0x4d9522=window['innerWidth']/mobileWidth;
$('#'+_0x5525d6['id'])['css']('left',this['pos']['x']*_0x4d9522);
$('#'+_0x5525d6['id'])['css']('top',this['pos']['y']*_0x73d3bf);
$('#'+_0x5525d6['id'])['css']('width',this['size']['x']*_0x4d9522);
$('#'+_0x5525d6['id'])['css']('height',this['size']['y']*_0x73d3bf);

}else _0x73d3bf=w/0x2-destW/0x2,_0x4d9522=h/0x2-destH/0x2,console['log'](_0x73d3bf,_0x4d9522),$('#'+_0x5525d6['id'])['css']('left',_0x73d3bf+this['pos']['x']*multiplier),$('#'+_0x5525d6['id'])['css']('top',_0x4d9522+this['pos']['y']*multiplier),$('#'+_0x5525d6['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x5525d6['id'])['css']('height',this['size']['y']*multiplier);
_0x23aa33?$('#'+_0x5525d6['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1b2581+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2e559c+'\x27></a>'):$('#'+_0x5525d6['id'])['html']('<a\x20href=\x27'+_0x1b2581+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2e559c+'\x27></a>');
dynamicClickableEntityDivs[_0x4d77cb]={

};
dynamicClickableEntityDivs[_0x4d77cb]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x4d77cb]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x4d77cb]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x4d77cb]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['font']='12px\x20Arial';
0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1;
this['parent']();
this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
this['END_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x3e3bec,_0x167fca,_0x3672a0){
this['parent'](_0x3e3bec,_0x167fca,_0x3672a0);
if(_0x3672a0)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x3e3bec=_0x3672a0['div_layer_name'],console['log']('settings.centralize:',_0x3672a0['centralize']),_0x3672a0['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x3e3bec='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x3e3bec,'centralize':centralize
});

}catch(_0x566b36){
console['log'](_0x566b36);

}this['kill']();

}
}
});

});
this['START_BRANDING_LOGO'];
ig['baked']=!0x0;
ig['module']('game.entities.branding-logo')['requires']('impact.entity')['defines'](function(){
EntityBrandingLogo=ig['Entity']['extend']({
'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'size':{
'x':0x20,'y':0x20
},'zIndex':0x2711,'init':function(_0x376387,_0x4bfa57,_0x2ef1e4){
this['parent'](_0x376387,_0x4bfa57,_0x2ef1e4);
'undefined'==typeof wm&&(_SETTINGS['Branding']['Logo']['Enabled']?(this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],_0x2ef1e4&&_0x2ef1e4['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...'))):this['kill']());
this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];
_0x2ef1e4?(console['log']('branding\x20settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x376387=_0x2ef1e4['div_layer_name']):_0x376387='branding-logo';
_SETTINGS['Branding']['Logo']['LinkEnabled']&&(console['log']('logo\x20link\x20enabled'),this['checkClickableLayer'](_0x376387,_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']));
console['log']('branding\x20logo\x20spawed\x20...');

},'doesClickableLayerExist':function(_0x3da0d9){
for(k in dynamicClickableEntityDivs)if(k==_0x3da0d9)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2bc6d6,_0x50f710,_0x5dd587){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2bc6d6)?(ig['game']['showOverlay']([_0x2bc6d6]),$('#'+_0x2bc6d6)['find']('[href]')['attr']('href',_0x50f710)):this['createClickableOutboundLayer'](_0x2bc6d6,_0x50f710,'media/graphics/misc/invisible.png',_0x5dd587));

},'createClickableOutboundLayer':function(_0x342bd2,_0x400abd,_0xefb583,_0x1730a8){
var _0x1e52c9=ig['$new']('div');
_0x1e52c9['id']=_0x342bd2;
document['body']['appendChild'](_0x1e52c9);
$('#'+_0x1e52c9['id'])['css']('float','left');
$('#'+_0x1e52c9['id'])['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x122510=window['innerHeight']/mobileHeight,_0x585209=window['innerWidth']/mobileWidth;
$('#'+_0x1e52c9['id'])['css']('left',this['pos']['x']*_0x585209);
$('#'+_0x1e52c9['id'])['css']('top',this['pos']['y']*_0x122510);
$('#'+_0x1e52c9['id'])['css']('width',this['size']['x']*_0x585209);
$('#'+_0x1e52c9['id'])['css']('height',this['size']['y']*_0x122510);

}else _0x122510=w/0x2-destW/0x2,_0x585209=h/0x2-destH/0x2,console['log'](_0x122510,_0x585209),$('#'+_0x1e52c9['id'])['css']('left',_0x122510+this['pos']['x']*multiplier),$('#'+_0x1e52c9['id'])['css']('top',_0x585209+this['pos']['y']*multiplier),$('#'+_0x1e52c9['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x1e52c9['id'])['css']('height',this['size']['y']*multiplier);
_0x1730a8?$('#'+_0x1e52c9['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x400abd+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xefb583+'\x27></a>'):$('#'+_0x1e52c9['id'])['html']('<a\x20href=\x27'+_0x400abd+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xefb583+'\x27></a>');
dynamicClickableEntityDivs[_0x342bd2]={

};
dynamicClickableEntityDivs[_0x342bd2]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x342bd2]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x342bd2]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x342bd2]['entity_pos_y']=this['pos']['y'];

}
});

});
this['END_BRANDING_LOGO'];
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2b2a36){
this['pos']=new Vector2(_0x2b2a36['pos']['x'],_0x2b2a36['pos']['y']);
this['size']=new Vector2(_0x2b2a36['size']['x'],_0x2b2a36['size']['y']);
var _0x5c4c1c='more-games',_0x6910d5='www.google.com',_0x333cd2=!0x1;
_0x2b2a36['div_layer_name']&&(_0x5c4c1c=_0x2b2a36['div_layer_name']);
_0x2b2a36['link']&&(_0x6910d5=_0x2b2a36['link']);
_0x2b2a36['newWindow']&&(_0x333cd2=_0x2b2a36['newWindow']);
this['createClickableLayer'](_0x5c4c1c,_0x6910d5,_0x333cd2);

},'createClickableLayer':function(_0x4b8aa5,_0x1b9af6,_0x3837c2){
this['identifier']=_0x4b8aa5;
var _0x443613=ig['domHandler']['getElementById']('#'+_0x4b8aa5);
_0x443613?(ig['domHandler']['show'](_0x443613),ig['domHandler']['attr'](_0x443613,'href',_0x1b9af6)):this['createClickableOutboundLayer'](_0x4b8aa5,_0x1b9af6,this['invisImagePath'],_0x3837c2);

},'update':function(_0x498d9f,_0x3d91ce){
this['pos']['x']===_0x498d9f&&this['pos']['y']===_0x3d91ce||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x315724,_0x256dcd,_0x1474f7,_0x5b5690){
var _0x159ec0=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x159ec0,'id',_0x315724);
var _0x3a3636=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x159ec0,'mousedown',function(_0x50d3e2){
_0x50d3e2['preventDefault']();

});
_0x5b5690?(ig['domHandler']['attr'](_0x3a3636,'href',_0x256dcd),ig['domHandler']['attr'](_0x3a3636,'target','_blank')):ig['domHandler']['attr'](_0x3a3636,'href',_0x256dcd);
_0x256dcd=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x256dcd,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x256dcd,'src',_0x1474f7);
_0x1474f7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x5b5690=ig['domHandler']['getElementById']('#canvas');
_0x5b5690=ig['domHandler']['getOffsets'](_0x5b5690);
var _0x3c7b92=_0x5b5690['left'],_0x564ea0=_0x5b5690['top'];
console['log'](_0x5b5690['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5b5690=Math['floor'](_0x3c7b92+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x564ea0=Math['floor'](_0x564ea0+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3c7b92=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1474f7=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5b5690=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x564ea0=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3c7b92=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1474f7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5b5690=ig['domHandler']['getElementById']('#canvas'),_0x5b5690=ig['domHandler']['getOffsets'](_0x5b5690),_0x3c7b92=_0x5b5690['left'],_0x564ea0=_0x5b5690['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5b5690=Math['floor'](_0x3c7b92+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x564ea0=Math['floor'](_0x564ea0+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3c7b92=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1474f7=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5b5690=Math['floor'](_0x3c7b92+this['pos']['x']*_0x1474f7)+'px',_0x564ea0=Math['floor'](_0x564ea0+this['pos']['y']*_0x1474f7)+'px',_0x3c7b92=Math['floor'](this['size']['x']*_0x1474f7)+'px',_0x1474f7=Math['floor'](this['size']['y']*_0x1474f7)+'px');
ig['domHandler']['css'](_0x159ec0,{
'float':'left','position':'absolute','left':_0x5b5690,'top':_0x564ea0,'width':_0x3c7b92,'height':_0x1474f7,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x159ec0,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x3a3636,_0x256dcd);
ig['domHandler']['appendChild'](_0x159ec0,_0x3a3636);
ig['domHandler']['appendToBody'](_0x159ec0);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x315724]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x315724]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x315724]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x315724]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x315724]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.button-more-games')['requires']('impact.entity','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0x5e,0x4a),'size':{
'x':0x5e,'y':0x4a
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x2b489c,_0x4b7d0e,_0x1791da){
this['parent'](_0x2b489c,_0x4b7d0e,_0x1791da);
ig['global']['wm']||(this['div_layer_name']=_0x1791da['div_layer_name']?_0x1791da['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x4d14f6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4d14f6&&ig['domHandler']['show'](_0x4d14f6);

},'hide':function(){
var _0x12c795=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x12c795&&ig['domHandler']['hide'](_0x12c795);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'init':function(_0x3fca42,_0x2313e7,_0x541a1a){
this['parent'](_0x3fca42,_0x2313e7,_0x541a1a);

},'ready':function(){
ig['wm']||(_SETTINGS['DeveloperBranding']['Splash']['Enabled']?this['initTimer']=new ig['Timer'](0.1):(ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']()));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x49295a){

}
},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play']('kittyopeningSound');

}catch(_0x182cb8){
console['log'](_0x182cb8);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x3f4c72=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x3f4c72['addColorStop'](0x0,'#ffed94');
_0x3f4c72['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x3f4c72;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&0x7>=this['kittyAnim']&&(this['kittyImage']['drawTile'](0.5*(ig['system']['width']-this['kittyImage']['width']/0x4),0.5*(ig['system']['height']-this['kittyImage']['height']/0x2),this['kittyAnim'],this['kittyImage']['width']/0x4,this['kittyImage']['height']/0x2),this['kittyTitleImage']['drawTile'](0.5*(ig['system']['width']-this['kittyTitleImage']['width']),0.5*(ig['system']['height']+this['kittyImage']['height']/0x2+0x5),this['kittyAnim'],this['kittyTitleImage']['width'],this['kittyTitleImage']['height']/0x8));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'isClicking':!0x1,'isHovering':!0x1,'firstClick':!0x1,'isReleased':!0x1,'hoveringItem':null,'objectArray':[],'ignorePause':!0x0,'zIndex':0x1388,'init':function(_0x117537,_0x39103e,_0x58242f){
if(!ig['global']['wm'])for(;
ig['game']['getEntitiesByType'](EntityPointer)['length'];
)ig['game']['getEntitiesByType'](EntityPointer)[0x0]['kill']();
this['parent'](_0x117537,_0x39103e,_0x58242f);
ig['game']['pointer']=this;
this['size']={
'x':0x9,'y':0x9
};

},'inPolygon':function(_0x474ab1){
var _0x2deafd=this['pos']['x']+0.5*this['size']['x'],_0x5274ae=this['pos']['y']+0.5*this['size']['y'],_0x4fc36f=!0x1;
if(_0x474ab1['polygon'])for(var _0x4a84c7=0x0,_0x50141c=_0x474ab1['polygon']['length']-0x1;
_0x4a84c7<_0x474ab1['polygon']['length'];
_0x50141c=_0x4a84c7++){
var _0x104d1e=_0x474ab1['polygon'][_0x4a84c7]['x'],_0x58c6db=_0x474ab1['polygon'][_0x4a84c7]['y'],_0x1cd1eb=_0x474ab1['polygon'][_0x50141c]['x'],_0x50141c=_0x474ab1['polygon'][_0x50141c]['y'];
_0x58c6db>_0x5274ae!=_0x50141c>_0x5274ae&&_0x2deafd<(_0x1cd1eb-_0x104d1e)*(_0x5274ae-_0x58c6db)/(_0x50141c-_0x58c6db)+_0x104d1e&&(_0x4fc36f=!_0x4fc36f);

}return _0x4fc36f;

},'inEllipse':function(_0x114d55){
var _0xbadd76=this['pos']['x']+0.5*this['size']['x'],_0xef3fad=this['pos']['y']+0.5*this['size']['y'],_0x3495d2=!0x1;
if(_0x114d55['ellipse']){
var _0x2bf1c0=_0x114d55['ellipse']['h'],_0x419ddd=_0x114d55['ellipse']['k'],_0x22e4b0=_0x114d55['ellipse']['rx'];
_0x114d55=_0x114d55['ellipse']['ry'];
0x1>=(_0xbadd76-_0x2bf1c0)*(_0xbadd76-_0x2bf1c0)/(_0x22e4b0*_0x22e4b0)+(_0xef3fad-_0x419ddd)*(_0xef3fad-_0x419ddd)/(_0x114d55*_0x114d55)&&(_0x3495d2=!0x0);

}return _0x3495d2;

},'check':function(_0x2343db){
if(!_0x2343db['locked']){
var _0x5de99a=!0x0;
_0x2343db['polygon']&&'object'===typeof _0x2343db['polygon']&&(_0x5de99a=this['inPolygon'](_0x2343db));
_0x2343db['ellipse']&&'object'===typeof _0x2343db['ellipse']&&(_0x5de99a=this['inEllipse'](_0x2343db));
_0x5de99a&&this['objectArray']['push'](_0x2343db);

}
},'clickObject':function(_0x1dc606){
this['isClicking']&&!this['firstClick']&&'function'==typeof _0x1dc606['clicked']&&(_0x1dc606['clicked'](),this['firstClick']=!0x0);
this['firstClick']&&!this['isReleased']&&'function'==typeof _0x1dc606['clicking']&&_0x1dc606['clicking']();
this['firstClick']&&this['isReleased']&&'function'==typeof _0x1dc606['released']&&(_0x1dc606['released'](),this['firstClick']=!0x1);

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x562bcf=null,_0x37d0b9=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x37d0b9&&(_0x37d0b9=this['objectArray'][a]['zIndex'],_0x562bcf=this['objectArray'][a]);
null!=_0x562bcf?('close'==_0x562bcf['name']&&console['log'](_0x562bcf),null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['idle']&&this['hoveringItem']!=_0x562bcf&&this['hoveringItem']['idle'](),this['hoveringItem']=_0x562bcf,this['clickObject'](_0x562bcf),this['objectArray']=[]):null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['idle']&&(this['hoveringItem']['idle'](),this['hoveringItem']=null);
this['isClicking']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x2c,'y':0x2c
},'init':function(_0x540224,_0x4c2156,_0x4f7f27){
this['parent'](_0x540224,_0x4c2156,_0x4f7f27);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x4a44c2,_0x1ca9ae,_0x229f82){
this['parent'](_0x4a44c2,_0x1ca9ae,_0x229f82);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x3a95b5){
for(k in dynamicClickableEntityDivs)if(k==_0x3a95b5)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5c137c,_0x2f5f90,_0x66d80b){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5c137c)?(ig['game']['showOverlay']([_0x5c137c]),$('#'+_0x5c137c)['find']('[href]')['attr']('href',_0x2f5f90)):this['createClickableOutboundLayer'](_0x5c137c,_0x2f5f90,'media/graphics/misc/invisible.png',_0x66d80b));

},'createClickableOutboundLayer':function(_0x49025f,_0x1ca9f6,_0x12bc6a,_0x4ab351){
var _0x341f6b=ig['$new']('div');
_0x341f6b['id']=_0x49025f;
document['body']['appendChild'](_0x341f6b);
$('#'+_0x341f6b['id'])['css']('float','left');
$('#'+_0x341f6b['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x341f6b['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x341f6b['id'])['css']('position','absolute');
var _0x4a5b9f=w/0x2-destW/0x2,_0x15871c=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x341f6b['id'])['css']('left',this['pos']['x']),$('#'+_0x341f6b['id'])['css']('top',this['pos']['y'])):($('#'+_0x341f6b['id'])['css']('left',_0x4a5b9f+this['pos']['x']*multiplier),$('#'+_0x341f6b['id'])['css']('top',_0x15871c+this['pos']['y']*multiplier));
_0x4ab351?$('#'+_0x341f6b['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1ca9f6+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x12bc6a+'\x27></a>'):$('#'+_0x341f6b['id'])['html']('<a\x20href=\x27'+_0x1ca9f6+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x12bc6a+'\x27></a>');
dynamicClickableEntityDivs[_0x49025f]={

};
dynamicClickableEntityDivs[_0x49025f]['width']=$('#'+_0x341f6b['id'])['width']();
dynamicClickableEntityDivs[_0x49025f]['height']=$('#'+_0x341f6b['id'])['height']();
dynamicClickableEntityDivs[_0x49025f]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x49025f]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x226aac=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x226aac['length'];
i++)_0x226aac[i]!=this&&(_0x226aac[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x566f30=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x566f30['length'];
i++)_0x566f30[i]!=this&&(_0x566f30[i]['isSelected']=!0x1);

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
ig['module']('game.entities.leaf-generator')['requires']('impact.entity')['defines'](function(){
EntityLeafGenerator=ig['Entity']['extend']({
'zIndex':0x0,'init':function(_0x2f7cc7,_0x14eda5,_0x394ea3){
this['parent'](_0x2f7cc7,_0x14eda5,_0x394ea3);
ig['ua']['mobile']?this['generateParticles'](0x8):this['generateParticles'](0x20);

},'generateParticles':function(_0x2f79d8){
this['particles']=[];
this['particles']['length']=0x3;
for(var _0x2dd9e3=0x0;
_0x2dd9e3<this['particles']['length'];
_0x2dd9e3++){
this['particles'][_0x2dd9e3]=[];
this['particles'][_0x2dd9e3]['length']=Math['round'](_0x2f79d8*(_0x2dd9e3+0x1)/0x6);
for(var _0x14b372=0x0;
_0x14b372<this['particles'][_0x2dd9e3]['length'];
_0x14b372++)this['particles'][_0x2dd9e3][_0x14b372]={
'pos':{
'x':-0.25*Math['random']()*ig['system']['width'],'y':-1.5*Math['random']()*ig['system']['height']
},'rgba':{
'r':Math['round'](0xf*Math['random']()+0x95),'g':Math['round'](0x1e*Math['random']()+0x7c),'b':Math['round'](0x3c*Math['random']()+0x1c),'a':0.05+0.1*Math['random']()
},'radius':0x3*Math['random']()+1.5,'speed':0x3*Math['random']()+1.5,'angle':0x0
};

}
},'drawParticles':function(_0x58895a){
if(0x0<=_0x58895a&&_0x58895a<=this['particles']['length']&&this['particles'][_0x58895a]['length']){
ig['system']['context']['globalCompositeOperation']=_0x58895a%0x2?'lighter':'darken';
for(var _0x264499=0x0;
_0x264499<this['particles'][_0x58895a]['length'];
_0x264499++){
var _0x1fba53=this['particles'][_0x58895a][_0x264499];
_0x1fba53['angle']+=0.005*Math['random']();
_0x1fba53['pos']['y']+=Math['cos'](_0x1fba53['angle']+_0x1fba53['speed'])+0x1+_0x1fba53['radius']/0x2;
_0x1fba53['pos']['x']+=0x2*Math['sin'](_0x1fba53['angle']);
if(0x0>=_0x1fba53['rgba']['a']||0x0>=_0x1fba53['radius']||_0x1fba53['pos']['y']>ig['system']['height']+_0x1fba53['radius'])_0x1fba53['rgba']['r']=Math['round'](0xf*Math['random']()+0xf0),_0x1fba53['rgba']['g']=Math['round'](0x1e*Math['random']()+0x78),_0x1fba53['rgba']['b']=Math['round'](0x3c*Math['random']()+0x0),_0x1fba53['rgba']['a']=0.05+0.1*Math['random'](),_0x1fba53['radius']=0x3*Math['random']()+1.5,_0x1fba53['pos']['x']=0.5*Math['random']()*ig['system']['width'],_0x1fba53['pos']['y']=-_0x1fba53['radius'];
ig['system']['context']['beginPath']();
ig['system']['context']['fillStyle']='rgba('+_0x1fba53['rgba']['r']+',\x20'+_0x1fba53['rgba']['g']+',\x20'+_0x1fba53['rgba']['b']+',\x20'+_0x1fba53['rgba']['a']+')';
ig['system']['context']['moveTo'](_0x1fba53['pos']['x'],_0x1fba53['pos']['y']);
ig['system']['context']['arc'](_0x1fba53['pos']['x'],_0x1fba53['pos']['y'],_0x1fba53['radius'],0x0,0x2*Math['PI'],!0x0);
ig['system']['context']['fill']();

}ig['system']['context']['globalCompositeOperation']='source-over';

}
},'draw':function(){
ig['global']['wm']||(this['drawParticles'](0x0),this['drawParticles'](0x1),this['drawParticles'](0x2));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.audio-slider')['requires']('impact.entity')['defines'](function(){
EntityAudioSlider=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'gravityFactor':0x0,'ignorePause':!0x0,'zIndex':0x12c,'locked':!0x1,'backgroundImage':new ig['Image']('media/graphics/sprites/audio-slider-line.png',0xd2,0x9),'knobImage':new ig['Image']('media/graphics/sprites/audio-slider-knob.png',0x1c,0x16),'volume':0x1,'init':function(_0x276e0d,_0x16797c,_0x4d73da){
this['parent'](_0x276e0d,_0x16797c,_0x4d73da);
this['_POS']={
'x':this['pos']['x'],'y':this['pos']['y']
};
this['size']={
'x':this['backgroundImage']['width'],'y':0x1*this['knobImage']['height']
};
this['pos']={
'x':this['pos']['x']-0.5*this['size']['x'],'y':this['pos']['y']-0.75*this['size']['y']
};
_0x276e0d=ig['game']['playerStats'][this['name']]['limit'](0x0,0x1);
0x0<=_0x276e0d&&0x1>=_0x276e0d&&(this['volume']=_0x276e0d);
this['polygon']=[{
'x':this['pos']['x']-0.5*this['knobImage']['width'],'y':this['pos']['y']
},{
'x':this['pos']['x']+this['size']['x']+0.5*this['knobImage']['width'],'y':this['pos']['y']
},{
'x':this['pos']['x']+this['size']['x']+0.5*this['knobImage']['width'],'y':this['pos']['y']+this['size']['y']
},{
'x':this['pos']['x']-0.5*this['knobImage']['width'],'y':this['pos']['y']+this['size']['y']
}];

},'idle':function(){

},'clicked':function(){
this['clicking']=!0x0;

},'released':function(){
this['clicking']=!0x1;
ig['game']['pointer']['firstClick']=!0x1;
if(ig['ua']['mobile']&&ig['ua']['iOS'])if('sfxVolume'==this['name']){
var _0x4897e9=ig['game']['getEntitiesByType'](EntitySoundButton)[0x0];
null!=_0x4897e9&&(this['volume']=ig['game']['playerStats']['sfxMuted']?0x1:0x0,ig['soundHandler']['sfxPlayer']['volume'](this['volume']),ig['game']['playerStats'][this['name']]=this['volume'],_0x4897e9['switchOnOffButton']());

}else _0x4897e9=ig['game']['getEntitiesByType'](EntityMusicButton)[0x0],null!=_0x4897e9&&(this['volume']=ig['game']['playerStats']['bgmMuted']?0x1:0x0,ig['game']['playerStats'][this['name']]=this['volume'],_0x4897e9['switchOnOffButton']());
ig['game']['savePlayerStats']();

},'update':function(){
this['parent']();
ig['game']['pointer']['check'](this);
if(this['clicking']){
this['volume']=((ig['game']['pointer']['pos']['x']-this['pos']['x'])/this['size']['x'])['limit'](0x0,0x1);
if(this['volume']!==ig['game']['playerStats'][this['name']])switch(ig['game']['playerStats'][this['name']]=this['volume'],this['name']){
case'sfxVolume':ig['soundHandler']['sfxPlayer']['volume'](this['volume']);
break;
case'bgmVolume':ig['ua']['mobile']?ig['ua']['iOS']||ig['soundHandler']['jukebox']['player']['setVolume'](this['volume']):ig['soundHandler']['bgmPlayer']['volume'](this['volume']);

}ig['input']['released']('click')&&this['released']();

}
},'draw':function(){
this['parent']();
this['backgroundImage']['draw'](this['pos']['x'],this['pos']['y']+0.5*(this['size']['y']-this['backgroundImage']['height']));
this['knobImage']['draw'](this['pos']['x']+this['volume']*this['size']['x']-0.5*this['knobImage']['width'],this['pos']['y']+0.5*(this['size']['y']-1.1*this['knobImage']['height']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.dialog-box')['requires']('impact.entity','game.entities.audio-slider')['defines'](function(){
EntityDialogBox=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'zIndex':0xc8,'gravityFactor':0x0,'scale':{
'x':0x1,'y':0x1
},'anchor':{
'x':0.5,'y':0.5
},'locked':!0x1,'boxImage':null,'bgOverlay':{
'_COLOR':{
'r':0x0,'g':0x0,'b':0x0,'a':0.8
},'color':{
'r':0x7f,'g':0x37,'b':0x33,'a':0.1
},'duration':0.125
},'init':function(_0x57499a,_0x5322d,_0x20c73f){
this['parent'](_0x57499a,_0x5322d,_0x20c73f);
this['boxImage']&&(this['_POS']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['_SIZE']={
'x':this['boxImage']['width'],'y':this['boxImage']['height']
});
this['scale']={
'x':0.1,'y':0.1
};
this['startTween']();
_SETTINGS['MoreGames']['Enabled']&&ig['game']['getEntitiesByType'](EntityButtonMoreGames)['length']&&ig['game']['hideOverlay'](['more-games']);

},'startTween':function(){
this['tween']({
'scale':{
'x':0x1,'y':0x1
},'bgOverlay':{
'color':{
'r':this['bgOverlay']['_COLOR']['r'],'g':this['bgOverlay']['_COLOR']['g'],'b':this['bgOverlay']['_COLOR']['b'],'a':this['bgOverlay']['_COLOR']['a']
}
}
},this['bgOverlay']['duration'],{
'onComplete':function(){
this['spawnButtons']();

}['bind'](this)
})['start']();

},'endTween':function(){
this['killButtons']();
this['tween']({
'scale':{
'x':0.15,'y':0.15
},'bgOverlay':{
'color':{
'r':0x0,'g':0x0,'b':0x0,'a':0.1
}
}
},0.5*this['bgOverlay']['duration'],{
'onComplete':function(){
this['control']instanceof EntityGameControl&&this['control']['resumeGame']();
this['control']['unlockButtons']();
this['kill']();
_SETTINGS['MoreGames']['Enabled']&&ig['game']['getEntitiesByType'](EntityButtonMoreGames)['length']&&ig['game']['showOverlay'](['more-games']);

}['bind'](this)
})['start']();

},'kill':function(){
this['button']['dialogBox']=null;
this['parent']();

},'spawnButtons':function(){
this['buttons']=[];

},'killButtons':function(){
for(var _0x5931b8=0x0;
_0x5931b8<this['buttons']['length'];
_0x5931b8++)this['buttons'][_0x5931b8]['kill']();

},'lockButtons':function(){
for(var _0x2ebc61=0x0;
_0x2ebc61<this['buttons']['length'];
_0x2ebc61++)this['buttons'][_0x2ebc61]['locked']=!0x0;

},'unlockButtons':function(){
for(var _0x5ac5e9=0x0;
_0x5ac5e9<this['buttons']['length'];
_0x5ac5e9++)this['buttons'][_0x5ac5e9]['locked']=!0x1;

},'drawOverlay':function(){
this['bgOverlay']&&(this['bgOverlay']['color']['r']=Math['floor'](this['bgOverlay']['color']['r'])['limit'](0x0,0xff),this['bgOverlay']['color']['g']=Math['floor'](this['bgOverlay']['color']['g'])['limit'](0x0,0xff),this['bgOverlay']['color']['b']=Math['floor'](this['bgOverlay']['color']['b'])['limit'](0x0,0xff),this['bgOverlay']['color']['a']=this['bgOverlay']['color']['a']['limit'](0.1,0x1),ig['system']['context']['fillStyle']='rgba('+this['bgOverlay']['color']['r']+','+this['bgOverlay']['color']['g']+','+this['bgOverlay']['color']['b']+','+this['bgOverlay']['color']['a']+')',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']));

},'draw':function(){
this['bgOverlay']&&this['drawOverlay']();
this['boxImage']&&(this['size']['x']=this['scale']['x']*this['_SIZE']['x'],this['size']['y']=this['scale']['y']*this['_SIZE']['y'],this['pos']['x']=this['_POS']['x']-this['anchor']['x']*this['size']['x'],this['pos']['y']=this['_POS']['y']-this['anchor']['y']*this['size']['y'],ig['system']['context']['drawImage'](this['boxImage']['data'],0x0,0x0,this['boxImage']['width'],this['boxImage']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));

}
});
EntityExitDialogBox=EntityDialogBox['extend']({
'zIndex':0xc8,'boxImage':new ig['Image']('media/graphics/sprites/exit_game_box.png'),'spawnButtons':function(){
this['parent']();
this['buttons']['push'](ig['game']['spawnEntity'](EntityYesButton,0.3921875*ig['system']['width'],0x130/0x1e0*ig['system']['height'],{
'control':this['control'],'dialogBox':this
}));
this['buttons']['push'](ig['game']['spawnEntity'](EntityNoButton,0.60625*ig['system']['width'],0x130/0x1e0*ig['system']['height'],{
'control':this['control'],'dialogBox':this
}));

}
});
EntityDifficultyDialogBox=EntityDialogBox['extend']({
'zIndex':0x12c,'boxImage':new ig['Image']('media/graphics/sprites/difficulty_level.png'),'spawnButtons':function(){
this['parent']();
this['buttons']['push'](ig['game']['spawnEntity'](EntityDifficultyEasyButton,0.5*ig['system']['width'],0xe0/0x1e0*ig['system']['height'],{
'control':this['control'],'dialogBox':this
}));
this['buttons']['push'](ig['game']['spawnEntity'](EntityDifficultyMediumButton,0.5*ig['system']['width'],0x10f/0x1e0*ig['system']['height'],{
'control':this['control'],'dialogBox':this
}));
this['buttons']['push'](ig['game']['spawnEntity'](EntityDifficultyHardButton,0.5*ig['system']['width'],0x140/0x1e0*ig['system']['height'],{
'control':this['control'],'dialogBox':this
}));

}
});
EntityHelpDialogBox=EntityDialogBox['extend']({
'zIndex':0x12c,'boxImage':new ig['Image']('media/graphics/sprites/help_instructions.png'),'spawnButtons':function(){
this['parent']();
this['buttons']['push'](ig['game']['spawnEntity'](EntityOkButton,0.5*ig['system']['width'],0x185/0x1e0*ig['system']['height'],{
'control':this['control'],'dialogBox':this
}));

}
});
EntitySettingsDialogBox=EntityDialogBox['extend']({
'zIndex':0x12c,'boxImage':new ig['Image']('media/graphics/sprites/options_box.png'),'spawnButtons':function(){
this['parent']();
this['buttons']['push'](ig['game']['spawnEntity'](EntitySoundButton,0.4984375*ig['system']['width'],0x8c/0x1e0*ig['system']['height'],{
'name':'sfxToggle','control':this['control'],'dialogBox':this
}));
this['buttons']['push'](ig['game']['spawnEntity'](EntityMusicButton,0.4984375*ig['system']['width'],0xbe/0x1e0*ig['system']['height'],{
'name':'bgmToggle','control':this['control'],'dialogBox':this
}));
this['buttons']['push'](ig['game']['spawnEntity'](EntityOkButton,0.5015625*ig['system']['width'],0x185/0x1e0*ig['system']['height'],{
'control':this['control'],'dialogBox':this
}));

},'draw':function(){
this['parent']();
var _0x22b3be=Math['floor'](0.075*this['size']['y']);
ig['system']['context']['font']=_0x22b3be+'px\x20bonzai';
for(var _0x486d74=0x0;
_0x486d74<ig['game']['playerStats']['highScore']['length'];
_0x486d74++){
var _0xfa5da4=ig['game']['playerStats']['highScore'][_0x486d74],_0x238173=_STRINGS['Game'][this['control']['difficulty'][_0x486d74]['title']];
ig['system']['context']['fillStyle']='#333333';
ig['system']['context']['textAlign']='left';
ig['system']['context']['fillText'](_0x238173+':\x20',this['pos']['x']+0.25*this['size']['x'],this['pos']['y']+0.6*this['size']['y']+1.2*_0x486d74*_0x22b3be);
ig['system']['context']['textAlign']='right';
ig['system']['context']['fillText'](_0xfa5da4,this['pos']['x']+0.75*this['size']['x'],this['pos']['y']+0.6*this['size']['y']+1.2*_0x486d74*_0x22b3be);

}
}
});
EntityGameOverDialogBox=EntityDialogBox['extend']({
'zIndex':0x190,'hiddenBoxImage':new ig['Image']('media/graphics/sprites/game_over_box.png'),'boxImage':null,'init':function(_0x1ed037,_0x194a03,_0x49c2c3){
this['tween']({

},0x1,{
'onComplete':function(){
if(this['boxImage']=this['hiddenBoxImage'])this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x1ed037,this['pos']['y']=this['last']['y']=_0x194a03,ig['merge'](this,_0x49c2c3),this['_POS']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['_SIZE']={
'x':this['boxImage']['width'],'y':this['boxImage']['height']
};
this['scale']={
'x':0.1,'y':0.1
};
this['startTween']();
try{
ig['soundHandler']['sfxPlayer']['play']('solvedSound');

}catch(_0x2297a6){
console['log'](_0x2297a6);

}
}['bind'](this)
})['start']();

},'spawnButtons':function(){
this['parent']();
this['buttons']['push'](ig['game']['spawnEntity'](EntityNewGameButton,0.3921875*ig['system']['width'],0x130/0x1e0*ig['system']['height'],{
'control':this['control'],'dialogBox':this
}));
this['buttons']['push'](ig['game']['spawnEntity'](EntityMainMenuButton,0.60625*ig['system']['width'],0x130/0x1e0*ig['system']['height'],{
'control':this['control'],'dialogBox':this
}));

},'draw':function(){
this['parent']();
if(this['control']){
var _0x2e7e45=Math['floor'](0.123*this['size']['y']);
ig['system']['context']['font']=_0x2e7e45+'px\x20bonzai';
ig['system']['context']['fillStyle']='#333333';
ig['system']['context']['textAlign']='left';
ig['system']['context']['fillText'](_STRINGS['Game']['Time']+':\x20',this['pos']['x']+0.275*this['size']['x'],this['pos']['y']+0.38*this['size']['y']+0x0*_0x2e7e45);
ig['system']['context']['fillText'](_STRINGS['Game']['Score']+':\x20',this['pos']['x']+0.275*this['size']['x'],this['pos']['y']+0.38*this['size']['y']+1.2*_0x2e7e45);
ig['system']['context']['textAlign']='right';
ig['system']['context']['fillText'](this['control']['getGameTime'](),this['pos']['x']+0.725*this['size']['x'],this['pos']['y']+0.38*this['size']['y']+0x0*_0x2e7e45);
ig['system']['context']['fillText'](ig['game']['score'],this['pos']['x']+0.725*this['size']['x'],this['pos']['y']+0.38*this['size']['y']+1.2*_0x2e7e45);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.button')['requires']('impact.entity','game.entities.dialog-box')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'zIndex':0x64,'gravityFactor':0x0,'scale':{
'x':0x1,'y':0x1
},'anchor':{
'x':0.5,'y':0.5
},'locked':!0x1,'buttonImage':null,'init':function(_0x4cc006,_0x1f76bc,_0xf4cf12){
this['parent'](_0x4cc006,_0x1f76bc,_0xf4cf12);
this['buttonImage']&&(this['_POS']={
'x':this['pos']['x'],'y':this['pos']['y']
},this['_SIZE']={
'x':this['buttonImage']['width'],'y':this['buttonImage']['height']
});
this['scale']={
'x':1.1,'y':1.1
};

},'idle':function(){
ig['game']['pointer']['hoveringItem']===this&&(ig['game']['pointer']['hoveringItem']=!0x1);
this['clicking']=ig['game']['pointer']['firstClick']=!0x1;

},'clicked':function(){
this['locked']||(this['clicking']=!0x0);

},'released':function(){
if(!this['locked']){
this['clicking']=!0x1;
try{
ig['soundHandler']['sfxPlayer']['play']('buttonSound');

}catch(_0xc3f4dd){
console['log'](_0xc3f4dd);

}
}
},'draw':function(){
this['buttonImage']&&(this['clicking']?(this['scale']['x']=(this['scale']['x']+0.01)['limit'](0x1,1.1),this['scale']['y']=(this['scale']['y']+0.01)['limit'](0x1,1.1)):(this['scale']['x']=(this['scale']['x']-0.01)['limit'](0x1,1.1),this['scale']['y']=(this['scale']['y']-0.01)['limit'](0x1,1.1)),this['size']['x']=this['scale']['x']*this['_SIZE']['x'],this['size']['y']=this['scale']['y']*this['_SIZE']['y'],this['pos']['x']=this['_POS']['x']-this['anchor']['x']*this['size']['x'],this['pos']['y']=this['_POS']['y']-this['anchor']['y']*this['size']['y'],ig['system']['context']['drawImage'](this['buttonImage']['data'],0x0,0x0,this['buttonImage']['width'],this['buttonImage']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));

}
});
EntityExitButton=EntityButton['extend']({
'zIndex':0x64,'buttonImage':new ig['Image']('media/graphics/sprites/button_exit.png'),'update':function(){
this['ellipse']={
'h':ig['game']['screen']['x']+this['pos']['x']+0.5*this['size']['x']+0x2,'k':ig['game']['screen']['y']+this['pos']['y']+0.5*this['size']['y']+0x2,'rx':0.5*this['size']['x'],'ry':0.5*this['size']['y']
};

},'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']||(this['dialogBox']=ig['game']['spawnEntity'](EntityExitDialogBox,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'control':this['control'],'button':this
}),ig['game']['sortEntitiesDeferred']()),this['control']['pauseGame'](),this['control']['lockButtons'](),this['idle']()));

}
});
EntitySettingsButton=EntityButton['extend']({
'zIndex':0x64,'buttonImage':new ig['Image']('media/graphics/sprites/button_settings.png'),'update':function(){
this['ellipse']={
'h':ig['game']['screen']['x']+this['pos']['x']+0.5*this['size']['x']+0x2,'k':ig['game']['screen']['y']+this['pos']['y']+0.5*this['size']['y']+0x2,'rx':0.5*this['size']['x'],'ry':0.5*this['size']['y']
};

},'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']||(this['dialogBox']=ig['game']['spawnEntity'](EntitySettingsDialogBox,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'control':this['control'],'button':this
}),ig['game']['sortEntitiesDeferred']()),this['control']['pauseGame'](),this['control']['lockButtons'](),this['idle']()));

}
});
EntityHelpButton=EntityButton['extend']({
'zIndex':0x64,'buttonImage':new ig['Image']('media/graphics/sprites/button_help.png'),'update':function(){
this['ellipse']={
'h':ig['game']['screen']['x']+this['pos']['x']+0.5*this['size']['x']+0x2,'k':ig['game']['screen']['y']+this['pos']['y']+0.5*this['size']['y']+0x2,'rx':0.5*this['size']['x'],'ry':0.5*this['size']['y']
};

},'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']||(this['dialogBox']=ig['game']['spawnEntity'](EntityHelpDialogBox,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'control':this['control'],'button':this
}),ig['game']['sortEntitiesDeferred']()),this['control']['pauseGame'](),this['control']['lockButtons'](),this['idle']()));

}
});
EntityYesButton=EntityButton['extend']({
'zIndex':0x12c,'buttonImage':new ig['Image']('media/graphics/sprites/button_yes.png'),'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']['lockButtons'](),ig['game']['director']['jumpTo'](LevelMainMenu)));

}
});
EntityNoButton=EntityButton['extend']({
'zIndex':0x12c,'buttonImage':new ig['Image']('media/graphics/sprites/button_no.png'),'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']['lockButtons'](),this['dialogBox']['endTween']()));

}
});
EntityOkButton=EntityButton['extend']({
'zIndex':0x12c,'buttonImage':new ig['Image']('media/graphics/sprites/button_ok.png'),'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']['lockButtons'](),this['dialogBox']['endTween']()));

}
});
EntityMainMenuStartButton=EntityButton['extend']({
'zIndex':0x12c,'buttonImage':new ig['Image']('media/graphics/sprites/button_play.png'),'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']||(this['dialogBox']=ig['game']['spawnEntity'](EntityDifficultyDialogBox,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'control':this['control'],'button':this
}),ig['game']['sortEntitiesDeferred']()),this['control']['lockButtons'](),this['idle']()));

}
});
EntityMainMenuSettingsButton=EntityButton['extend']({
'zIndex':0x12c,'buttonImage':new ig['Image']('media/graphics/sprites/settings_big.png'),'update':function(){
this['ellipse']={
'h':ig['game']['screen']['x']+this['pos']['x']+0.5*this['size']['x']+0x2,'k':ig['game']['screen']['y']+this['pos']['y']+0.5*this['size']['y']+0x2,'rx':0.5*this['size']['x'],'ry':0.5*this['size']['y']
};

},'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']||(this['dialogBox']=ig['game']['spawnEntity'](EntitySettingsDialogBox,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'control':this['control'],'button':this
}),ig['game']['sortEntitiesDeferred']()),this['control']['lockButtons'](),this['idle']()));

}
});
EntityDifficultyEasyButton=EntityButton['extend']({
'zIndex':0x190,'buttonImage':new ig['Image']('media/graphics/sprites/button_easy.png'),'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(ig['game']['difficulty']=0x0,ig['game']['director']['jumpTo'](LevelGame)));

}
});
EntityDifficultyMediumButton=EntityButton['extend']({
'zIndex':0x190,'buttonImage':new ig['Image']('media/graphics/sprites/button_medium.png'),'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(ig['game']['difficulty']=0x1,ig['game']['director']['jumpTo'](LevelGame)));

}
});
EntityDifficultyHardButton=EntityButton['extend']({
'zIndex':0x190,'buttonImage':new ig['Image']('media/graphics/sprites/button_hard.png'),'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(ig['game']['difficulty']=0x2,ig['game']['director']['jumpTo'](LevelGame)));

}
});
EntitySoundButton=EntityButton['extend']({
'zIndex':0x190,'buttonImages':{
'on':new ig['Image']('media/graphics/sprites/sound_on.png'),'off':new ig['Image']('media/graphics/sprites/sound_off.png')
},'init':function(_0x336628,_0x468cd0,_0x289491){
this['setupButton']();
this['parent'](_0x336628,_0x468cd0,_0x289491);

},'setupButton':function(){
this['buttonImage']=ig['game']['playerStats']['sfxMuted']?this['buttonImages']['off']:this['buttonImages']['on'];

},'released':function(){
this['clicking']&&(this['parent'](),this['switchOnOffButton']());

},'switchOnOffButton':function(){
this['locked']||(ig['game']['playerStats']['sfxMuted']=!ig['game']['playerStats']['sfxMuted'],ig['game']['playerStats']['sfxMuted']?ig['soundHandler']['sfxPlayer']['mute']():ig['soundHandler']['sfxPlayer']['unmute'](),ig['game']['savePlayerStats'](),this['setupButton']());

}
});
EntityMusicButton=EntityButton['extend']({
'zIndex':0x190,'buttonImages':{
'on':new ig['Image']('media/graphics/sprites/music_on.png'),'off':new ig['Image']('media/graphics/sprites/music_off.png')
},'init':function(_0x59d6cb,_0x56ceae,_0x24c241){
this['setupButton']();
this['parent'](_0x59d6cb,_0x56ceae,_0x24c241);

},'setupButton':function(){
this['buttonImage']=ig['game']['playerStats']['bgmMuted']?this['buttonImages']['off']:this['buttonImages']['on'];

},'released':function(){
this['clicking']&&(this['parent'](),this['switchOnOffButton']());

},'switchOnOffButton':function(){
this['locked']||(ig['game']['playerStats']['bgmMuted']=!ig['game']['playerStats']['bgmMuted'],ig['game']['playerStats']['bgmMuted']?ig['soundHandler']['bgmPlayer']['mute']():ig['soundHandler']['bgmPlayer']['unmute'](),ig['game']['savePlayerStats'](),this['setupButton']());

}
});
EntityNewGameButton=EntityButton['extend']({
'zIndex':0x190,'buttonImage':new ig['Image']('media/graphics/sprites/button_new_game.png'),'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']['lockButtons'](),ig['game']['director']['jumpTo'](LevelGame)));

}
});
EntityMainMenuButton=EntityButton['extend']({
'zIndex':0x190,'buttonImage':new ig['Image']('media/graphics/sprites/button_main_menu.png'),'released':function(){
this['clicking']&&(this['parent'](),this['locked']||(this['dialogBox']['lockButtons'](),ig['game']['director']['jumpTo'](LevelMainMenu)));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.main-menu-control')['requires']('impact.entity','game.entities.button')['defines'](function(){
EntityMainMenuControl=ig['Entity']['extend']({
'bgImg':new ig['Image']('media/graphics/backgrounds/game_background.jpg'),'difficulty':[{
'title':'Easy'
},{
'title':'Medium'
},{
'title':'Hard'
}],'GUI':{
'gameTitle':{
'image':new ig['Image']('media/graphics/sprites/title_big.png'),'_POS':{
'x':0.5,'y':0xc8/0x1e0
},'pos':{
'x':0.5,'y':0xc8/0x1e0
},'scale':{
'x':0.1,'y':0.1
},'angle':0x0,'alpha':0x1,'anchor':{
'x':0.5,'y':0.5
}
}
},'init':function(_0x167ed9,_0x2d394c,_0x3c21db){
this['parent'](_0x167ed9,_0x2d394c,_0x3c21db);
ig['global']['wm']||(this['tweenGUI'](),this['spawnButtons']());

},'spawnButtons':function(){
this['buttons']=[];
this['buttons']['push'](ig['game']['spawnEntity'](EntityMainMenuStartButton,0.5*ig['system']['width'],0x181/0x1e0*ig['system']['height'],{
'control':this
}));
this['buttons']['push'](ig['game']['spawnEntity'](EntityMainMenuSettingsButton,0.95625*ig['system']['width'],0x28/0x1e0*ig['system']['height'],{
'control':this
}));
this['unlockButtons']();
ig['game']['sortEntitiesDeferred']();

},'killButtons':function(){
for(var _0x191535=0x0;
_0x191535<this['buttons']['length'];
_0x191535++)this['buttons'][_0x191535]['kill']();

},'lockButtons':function(){
for(var _0xbcf9ae=0x0;
_0xbcf9ae<this['buttons']['length'];
_0xbcf9ae++)this['buttons'][_0xbcf9ae]['locked']=!0x0;

},'unlockButtons':function(){
for(var _0x1bd355=0x0;
_0x1bd355<this['buttons']['length'];
_0x1bd355++)this['buttons'][_0x1bd355]['locked']=!0x1;

},'tweenGUI':function(){
if(ig['ua']['mobile'])this['tween']({
'GUI':{
'gameTitle':{
'scale':{
'x':0x1,'y':0x1
}
}
}
},0.25)['start']();
else{
var _0x151ab0=this['tween']({
'GUI':{
'gameTitle':{
'anchor':{
'x':0.5,'y':0.55
},'scale':{
'x':1.05,'y':0x1
}
}
}
},0.5),_0x49f4c1=this['tween']({
'GUI':{
'gameTitle':{
'anchor':{
'x':0.5,'y':0.5
},'scale':{
'x':0x1,'y':0x1
}
}
}
},0x2);
_0x151ab0['chain'](_0x49f4c1);
_0x49f4c1['chain'](_0x151ab0);
_0x151ab0['start']();
_0x151ab0=this['tween']({
'GUI':{
'gameTitle':{
'angle':1.5['toRad']()
}
}
},0x1);
_0x49f4c1=this['tween']({
'GUI':{
'gameTitle':{
'angle':(-1.5)['toRad']()
}
}
},0x1);
_0x151ab0['chain'](_0x49f4c1);
_0x49f4c1['chain'](_0x151ab0);
_0x151ab0['start']();

}
},'drawGUI':function(){
for(object in this['GUI'])this['drawObject'](this['GUI'][object]);

},'drawObject':function(_0x413dc6){
_0x413dc6&&_0x413dc6['image']&&(ig['system']['context']['save'](),ig['system']['context']['translate'](_0x413dc6['pos']['x']*ig['system']['width'],_0x413dc6['pos']['y']*ig['system']['height']),ig['system']['context']['rotate'](_0x413dc6['angle']),ig['system']['context']['globalAlpha']=_0x413dc6['alpha'],ig['system']['context']['drawImage'](_0x413dc6['image']['data'],0x0,0x0,_0x413dc6['image']['width'],_0x413dc6['image']['height'],-_0x413dc6['anchor']['x']*_0x413dc6['image']['width']*_0x413dc6['scale']['x'],-_0x413dc6['anchor']['y']*_0x413dc6['image']['height']*_0x413dc6['scale']['y'],_0x413dc6['image']['width']*_0x413dc6['scale']['x'],_0x413dc6['image']['height']*_0x413dc6['scale']['y']),ig['system']['context']['restore']());

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x31cf1d=ig['system']['context'];
_0x31cf1d['save']();
_0x31cf1d['translate'](ig['system']['width']/0x2,ig['system']['height']/0x2);
this['bgImg']['draw'](-(this['bgImg']['width']/0x2),-(this['bgImg']['height']/0x2));
_0x31cf1d['restore']();
this['drawGUI']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.main-menu')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.leaf-generator','game.entities.main-menu-control','game.entities.button-more-games','game.entities.pointer')['defines'](function(){
LevelMainMenu={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0x14,'y':0x1ac,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityLeafGenerator','x':-0x14,'y':-0x10
},{
'type':'EntityMainMenuControl','x':-0x14,'y':0x8
},{
'type':'EntityButtonMoreGames','x':0x20c,'y':0x180,'settings':{
'div_layer_name':'more-games'
}
},{
'type':'EntityPointer','x':-0x4,'y':-0x4
}],'layer':[]
};
LevelMainMenuResources=[];

});
ig['baked']=!0x0;
ig['module']('game.entities.tile')['requires']('impact.entity')['defines'](function(){
EntityTile=ig['Entity']['extend']({
'zIndex':0x64,'editable':!0x1,'hidden':!0x1,'valid':!0x0,'type':ig['Entity']['TYPE']['B'],'angle':0x0,'init':function(_0x92c001,_0x35452d,_0x166141){
this['parent'](_0x92c001,_0x35452d,_0x166141);
ig['global']['wm']||(this['answer']=this['val'],this['_POS']={
'x':this['pos']['x']-this['control']['GUI']['board']['pos']['x']*ig['system']['width'],'y':this['pos']['y']-this['control']['GUI']['board']['pos']['y']*ig['system']['height']
});

},'startCorrectTween':function(){
this['correctTween']?this['correctTween']['stop'](!0x0):this['correctTween']=this['tween']({
'angle':this['angle']+0x168['toRad']()
},0.1,{
'onComplete':function(){
this['angle']=0x0;

}['bind'](this)
});
this['correctTween']['start']();

},'idle':function(){

},'clicked':function(){
if(this['control']['gameStarted']&&!this['control']['gameEnded']&&!this['control']['gamePaused']&&!this['control']['puzzleSolved']){
if(!this['editable'])return this['control']['touchedTile']?this['control']['touchedTile']['val']===this['val']?this['control']['touchedTile']=!0x1:this['control']['touchedTile']=this:this['control']['touchedTile']=this;
if(this['control']['selectedTile']&&this['control']['selectedTile']===this)this['control']['selectedTile']=!0x1,!this['hidden']&&this['control']['touchedTile']['val']===this['val']&&(this['control']['touchedTile']=!0x1);
else{
this['control']['selectedTile']=this;
try{
ig['soundHandler']['sfxPlayer']['play']('selectSound');

}catch(_0x221255){
console['log'](_0x221255);

}!this['hidden']&&this['val']&&(this['control']['touchedTile']=this);

}
}
},'released':function(){
ig['game']['pointer']['firstClick']===this&&(ig['game']['pointer']['firstClick']=null);

},'update':function(){
this['parent']();
!ig['global']['wm']&&this['control']['tweeningGUI']&&(this['pos']['x']=this['control']['GUI']['board']['pos']['x']*ig['system']['width']+this['_POS']['x'],this['pos']['y']=this['control']['GUI']['board']['pos']['y']*ig['system']['height']+this['_POS']['y']);

},'draw':function(){
this['parent']();
var _0x427403=ig['system']['context'];
ig['system']['context']['save']();
ig['global']['wm']||(_0x427403['fillStyle']='black',ig['system']['context']['fillStyle']=this['editable']?this['valid']?'#0000FF':'#FF0000':'#4e1800',this['val']&&!this['hidden']&&(_0x427403=0.98*this['size']['y'],ig['system']['context']['font']=_0x427403+'px\x20bonzai',ig['system']['context']['textAlign']='center',ig['system']['context']['textBaseline']='alphabetic',ig['system']['context']['translate'](this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']+0x2),ig['system']['context']['rotate'](this['angle']),ig['system']['context']['fillText'](this['val'],0x0,0.8*_0x427403-0.5*_0x427403)));
ig['system']['context']['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.tile-selector')['requires']('impact.entity')['defines'](function(){
EntityTileSelector=ig['Entity']['extend']({
'zIndex':0x1,'remaining':0x0,'val':null,'type':ig['Entity']['TYPE']['B'],'init':function(_0x1220ba,_0x6d6533,_0x164f95){
this['parent'](_0x1220ba,_0x6d6533,_0x164f95);
ig['global']['wm']||(this['_POS']={
'x':this['pos']['x']-this['control']['GUI']['selectorBoard']['pos']['x']*ig['system']['width'],'y':this['pos']['y']-this['control']['GUI']['selectorBoard']['pos']['y']*ig['system']['height']
});

},'idle':function(){

},'animateTile':function(){
if(this['control']['selectedTile']){
this['control']['selectedTile']['startCorrectTween']();
var _0x160af5=!0x0,_0x230981=!0x0,_0x387e99=!0x0;
if(_0x160af5){
for(var _0x5add1d=0x0;
0x9>_0x5add1d&&_0x160af5;
_0x5add1d++)if(this['control']['tileArray'][this['control']['selectedTile']['row']][_0x5add1d]['hidden']||''===this['control']['tileArray'][this['control']['selectedTile']['row']][_0x5add1d]['val'])_0x160af5=!0x1;
if(_0x160af5)for(_0x5add1d=0x0;
0x9>_0x5add1d&&_0x160af5;
_0x5add1d++)this['control']['tileArray'][this['control']['selectedTile']['row']][_0x5add1d]['startCorrectTween']();

}if(_0x230981){
for(_0x160af5=0x0;
0x9>_0x160af5&&_0x230981;
_0x160af5++)if(this['control']['tileArray'][_0x160af5][this['control']['selectedTile']['column']]['hidden']||''===this['control']['tileArray'][_0x160af5][this['control']['selectedTile']['column']]['val'])_0x230981=!0x1;
if(_0x230981)for(_0x160af5=0x0;
0x9>_0x160af5&&_0x230981;
_0x160af5++)this['control']['tileArray'][_0x160af5][this['control']['selectedTile']['column']]['startCorrectTween']();

}if(_0x387e99){
for(var _0x230981=0x3*Math['floor'](this['control']['selectedTile']['row']/0x3),_0x5cdeb0=0x3*Math['floor'](this['control']['selectedTile']['column']/0x3),_0x160af5=_0x230981;
_0x160af5<_0x230981+0x3&&_0x387e99;
_0x160af5++)for(_0x5add1d=_0x5cdeb0;
_0x5add1d<_0x5cdeb0+0x3&&_0x387e99;
_0x5add1d++)if(this['control']['tileArray'][_0x160af5][_0x5add1d]['hidden']||''===this['control']['tileArray'][_0x160af5][_0x5add1d]['val'])_0x387e99=!0x1;
if(_0x387e99)for(_0x160af5=_0x230981;
_0x160af5<_0x230981+0x3&&_0x387e99;
_0x160af5++)for(_0x5add1d=_0x5cdeb0;
_0x5add1d<_0x5cdeb0+0x3&&_0x387e99;
_0x5add1d++)this['control']['tileArray'][_0x160af5][_0x5add1d]['startCorrectTween']();

}
}
},'clicked':function(){
if(!this['control']['puzzleSolved']&&this['control']['selectedTile']&&this['control']['gameStarted']&&!this['control']['gameEnded']&&!this['control']['gamePaused'])if(!this['control']['selectedTile']['hidden']&&this['control']['selectedTile']['val']&&(0x0<this['remaining']?this['control']['selectorArray'][this['control']['selectedTile']['val']-0x1]['remaining']++:this['val']===this['control']['selectedTile']['val']&&this['control']['selectorArray'][this['control']['selectedTile']['val']-0x1]['remaining']++),this['control']['selectedTile']['hidden']||this['control']['selectedTile']['val']!==this['val']){
if(0x0<this['remaining']&&(!this['control']['selectedTile']['hidden']&&''!==this['control']['selectedTile']['val']&&(ig['game']['score']=Math['floor'](ig['game']['score']-0xa)['limit'](0x0,0xf423f),this['control']['setScoreMultiplier'](0x1)),this['control']['validateNumber'](this['val'],this['control']['selectedTile']['row'],this['control']['selectedTile']['column'],this['control']['selectedTile']['hidden']?'':this['control']['selectedTile']['val']),this['control']['selectedTile']['val']=this['val'],this['control']['selectedTile']['hidden']=!0x1,this['control']['selectedTile']['hidden']||(this['control']['matrix']['row'][this['control']['selectedTile']['row']][this['control']['selectedTile']['column']]=this['val']),this['remaining']--,this['control']['config']['validate_on_insert']))if(this['control']['validateMatrix']()){
try{
ig['soundHandler']['sfxPlayer']['play']('correctSound');

}catch(_0x1805e7){
console['log'](_0x1805e7);

}ig['game']['score']=Math['floor'](ig['game']['score']+this['control']['scoreMultiplier']*this['val'])['limit'](0x0,0xf423f);
this['control']['setScoreMultiplier'](this['control']['scoreMultiplier']+0x1);
this['animateTile'](this['control']['selectedTile']['row'],this['control']['selectedTile']['column']);
this['control']['selectedTile']=!0x1;
this['control']['touchedTile']={
'val':this['val']
};
this['control']['checkBoard']();

}else{
try{
ig['soundHandler']['sfxPlayer']['play']('incorrectSound');

}catch(_0x441c0a){
console['log'](_0x441c0a);

}ig['game']['score']=Math['floor'](ig['game']['score']-0xa)['limit'](0x0,0xf423f);
this['control']['setScoreMultiplier'](0x1);
this['control']['selectedTile']=!0x1;
this['control']['touchedTile']={
'val':this['val']
};

}
}else this['control']['selectedTile']['hidden']||(this['control']['validateNumber']('',this['control']['selectedTile']['row'],this['control']['selectedTile']['column'],this['control']['selectedTile']['hidden']?'':this['control']['selectedTile']['val']),this['control']['selectedTile']['val']='',this['control']['selectedTile']['hidden']=!0x1,this['control']['selectedTile']['hidden']||(this['control']['matrix']['row'][this['control']['selectedTile']['row']][this['control']['selectedTile']['column']]=''),this['control']['selectedTile']=!0x1,this['control']['config']['validate_on_insert']&&this['control']['validateMatrix'](),ig['game']['score']=Math['floor'](ig['game']['score']-0xa)['limit'](0x0,0xf423f),this['control']['setScoreMultiplier'](0x1));

},'released':function(){
ig['game']['pointer']['firstClick']===this&&(ig['game']['pointer']['firstClick']=null);

},'update':function(){
this['parent']();
!ig['global']['wm']&&this['control']['tweeningGUI']&&(this['pos']['x']=this['control']['GUI']['selectorBoard']['pos']['x']*ig['system']['width']+this['_POS']['x'],this['pos']['y']=this['control']['GUI']['selectorBoard']['pos']['y']*ig['system']['height']+this['_POS']['y']);

},'draw':function(){
this['parent']();
ig['global']['wm']||(ig['system']['context']['fillStyle']='#4e1800',this['val']&&(ig['system']['context']['font']=0.97*this['size']['y']+'px\x20bonzai',ig['system']['context']['textAlign']='center',ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillText'](this['val'],this['pos']['x']+0.4*this['size']['x'],this['pos']['y']+0.5*this['size']['y']),0x0<=this['remaining']&&(ig['system']['context']['font']=0.47*this['size']['y']+'px\x20bonzai',ig['system']['context']['textAlign']='center',ig['system']['context']['textBaseline']='middle',ig['system']['context']['fillText'](this['remaining'],this['pos']['x']+0.75*this['size']['x'],this['pos']['y']+0.25*this['size']['y']))));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-control')['requires']('impact.entity','game.entities.tile','game.entities.tile-selector','game.entities.button')['defines'](function(){
EntityGameControl=ig['Entity']['extend']({
'bgImg':new ig['Image']('media/graphics/backgrounds/game_background.jpg'),'zIndex':0x0,'difficulty':[{
'title':'Easy','range':{
'min':0x1b,'max':0x24
}
},{
'title':'Medium','range':{
'min':0x25,'max':0x2e
}
},{
'title':'Hard','range':{
'min':0x2f,'max':0x38
}
}],'tileSize':{
'x':0x3b,'y':0x3b
},'GUI':{
'board':{
'foregroundImage':new ig['Image']('media/graphics/sprites/board-foreground.png'),'image':new ig['Image']('media/graphics/sprites/9x9x_board.png'),'offset':{
'x':0x17,'y':0x16
},'_POS':{
'x':0.640625,'y':0.53125
},'pos':{
'x':0.678125,'y':-2.125
},'scale':{
'x':0x1,'y':0x1
},'angle':0x0,'alpha':0x1,'anchor':{
'x':0.5,'y':0.5
},'tileOffset':{
'x':0x0,'y':0x0
},'gridOffset':{
'x':0x0,'y':0x0
}
},'selectorBoard':{
'image':new ig['Image']('media/graphics/sprites/3x3_board.png'),'offset':{
'x':0x17,'y':0x16
},'_POS':{
'x':0.296875,'y':233.5/0x1e0
},'pos':{
'x':-0.4890625,'y':233.5/0x1e0
},'scale':{
'x':0x1,'y':0x1
},'angle':0x0,'alpha':0x1,'anchor':{
'x':0.5,'y':0.5
},'tileOffset':{
'x':0x0,'y':0x0
}
},'gameTitle':{
'image':new ig['Image']('media/graphics/sprites/title_big.png'),'_POS':{
'x':0.25,'y':0x64/0x1e0
},'pos':{
'x':-0.18671875,'y':-56.5/0x1e0
},'scale':{
'x':0.5,'y':0.5
},'angle':0x0,'alpha':0x1,'anchor':{
'x':0.5,'y':0.5
}
}
},'scoreMultiplier':0x1,'tileArray':[],'matrix':{

},'validation':{

},'config':{
'validate_on_insert':!0x0,'show_solver_timer':!0x1,'show_recursion_counter':!0x1,'solver_shuffle_numbers':!0x0
},'gameTimer':null,'puzzleSolved':!0x1,'init':function(_0xdac0ea,_0x15e99f,_0x300611){
this['parent'](_0xdac0ea,_0x15e99f,_0x300611);
ig['global']['wm']||(ig['game']['score']=0x0,this['setScoreMultiplier'](0x1),this['resetValidation'](),this['buildBoard'](),this['solveBoard'](),this['generateQuestion'](),this['tweenGUI']());

},'setScoreMultiplier':function(_0x217344){
this['scoreMultiplier']=Math['max'](0x1,_0x217344);
this['deductMultiplierTween']&&this['deductMultiplierTween']['stop'](!0x1);
this['deductMultiplierTween']=this['tween']({

},0xa,{
'onComplete':function(){
this['setScoreMultiplier']((this['scoreMultiplier']-0.1)['toFixed'](0x1));

}['bind'](this)
});
this['deductMultiplierTween']['start']();

},'tweenGUI':function(){
this['tweeningGUI']=!0x0;
this['tween']({
'GUI':{
'board':{
'pos':{
'x':this['GUI']['board']['_POS']['x'],'y':this['GUI']['board']['_POS']['y']
}
},'selectorBoard':{
'pos':{
'x':this['GUI']['selectorBoard']['_POS']['x'],'y':this['GUI']['selectorBoard']['_POS']['y']
}
},'gameTitle':{
'pos':{
'x':this['GUI']['gameTitle']['_POS']['x'],'y':this['GUI']['gameTitle']['_POS']['y']
}
}
}
},0.25,{
'onComplete':function(){
this['tween']({
'GUI':{
'board':{
'pos':{
'x':this['GUI']['board']['_POS']['x'],'y':this['GUI']['board']['_POS']['y']
}
},'selectorBoard':{
'pos':{
'x':this['GUI']['selectorBoard']['_POS']['x'],'y':this['GUI']['selectorBoard']['_POS']['y']
}
},'gameTitle':{
'pos':{
'x':this['GUI']['gameTitle']['_POS']['x'],'y':this['GUI']['gameTitle']['_POS']['y']
}
}
}
},0.25,{
'onComplete':function(){
this['tweeningGUI']=!0x1;
this['startGame']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();
if(!ig['ua']['mobile']){
var _0x5beb20=this['tween']({
'GUI':{
'gameTitle':{
'anchor':{
'x':0.5,'y':0.55
},'scale':{
'x':0.55,'y':0.5
}
}
}
},0x1,{
'delay':0x3
}),_0x53f835=this['tween']({
'GUI':{
'gameTitle':{
'anchor':{
'x':0.5,'y':0.5
},'scale':{
'x':0.5,'y':0.5
}
}
}
},0x2);
_0x5beb20['chain'](_0x53f835);
_0x53f835['chain'](_0x5beb20);
_0x5beb20['start']();
_0x5beb20=this['tween']({
'GUI':{
'gameTitle':{
'angle':1.5['toRad']()
}
}
},0x1);
_0x53f835=this['tween']({
'GUI':{
'gameTitle':{
'angle':(-1.5)['toRad']()
}
}
},0x1);
_0x5beb20['chain'](_0x53f835);
_0x53f835['chain'](_0x5beb20);
_0x5beb20['start']();

}
},'spawnButtons':function(){
this['buttons']=[];
this['buttons']['push'](ig['game']['spawnEntity'](EntityExitButton,0.234375*ig['system']['width'],0x190/0x1e0*ig['system']['height'],{
'control':this
}));
this['buttons']['push'](ig['game']['spawnEntity'](EntitySettingsButton,0.296875*ig['system']['width'],0x190/0x1e0*ig['system']['height'],{
'control':this
}));
this['buttons']['push'](ig['game']['spawnEntity'](EntityHelpButton,0.359375*ig['system']['width'],0x190/0x1e0*ig['system']['height'],{
'control':this
}));
this['unlockButtons']();
ig['game']['sortEntitiesDeferred']();

},'killButtons':function(){
for(var _0x196194=0x0;
_0x196194<this['buttons']['length'];
_0x196194++)this['buttons'][_0x196194]['kill']();

},'lockButtons':function(){
for(var _0x59be24=0x0;
_0x59be24<this['buttons']['length'];
_0x59be24++)this['buttons'][_0x59be24]['locked']=!0x0;

},'unlockButtons':function(){
for(var _0x5e6f8f=0x0;
_0x5e6f8f<this['buttons']['length'];
_0x5e6f8f++)this['buttons'][_0x5e6f8f]['locked']=!0x1;

},'startGame':function(){
this['spawnButtons']();
this['gameStarted']||(this['gameStarted']=!0x0,this['gameTimer']=new ig['Timer']());
ig['game']['playerStats']['playedTutorial']||(ig['game']['getEntitiesByType'](EntityHelpButton)[0x0]['clicking']=!0x0,ig['game']['getEntitiesByType'](EntityHelpButton)[0x0]['released'](),ig['game']['playerStats']['playedTutorial']=!0x0,ig['game']['savePlayerStats']());

},'pauseGame':function(){
this['gameStarted']&&!this['gameEnded']&&!this['gamePaused']&&(this['gamePaused']=!0x0,this['gameTimer']&&this['gameTimer']['pause'](),this['deductMultiplierTween']&&this['deductMultiplierTween']['pause']());

},'resumeGame':function(){
this['gameStarted']&&!this['gameEnded']&&this['gamePaused']&&(this['gamePaused']=!0x1,this['gameTimer']&&this['gameTimer']['unpause'](),this['deductMultiplierTween']&&this['deductMultiplierTween']['resume']());

},'endGame':function(){
if(!this['gameEnded']){
this['gameEnded']=!0x0;
this['gameTimer']&&this['gameTimer']['pause']();
this['touchedTile']=this['selectedTile']=!0x1;
ig['game']['score']>ig['game']['playerStats']['highScore'][ig['game']['difficulty']]&&(ig['game']['playerStats']['highScore'][ig['game']['difficulty']]=ig['game']['score'],ig['game']['savePlayerStats']());
if(_SETTINGS['API']['Enabled']&&_SETTINGS['API']['Log']['Events']['EndGame'])try{
this['API_LOG_EVENTS_END_GAME'],console['log'](ig['game']['score']);

}catch(_0x12ed95){
console['log'](_0x12ed95);

}this['lockButtons']();
this['dialogBox']=ig['game']['spawnEntity'](EntityGameOverDialogBox,0.5*ig['system']['width'],0.5*ig['system']['height'],{
'control':this
});

}
},'update':function(){
this['parent']();
this['selectedTile']&&(ig['input']['pressed']('number_1')?this['selectorArray'][0x0]['clicked']():ig['input']['pressed']('number_2')?this['selectorArray'][0x1]['clicked']():ig['input']['pressed']('number_3')?this['selectorArray'][0x2]['clicked']():ig['input']['pressed']('number_4')?this['selectorArray'][0x3]['clicked']():ig['input']['pressed']('number_5')?this['selectorArray'][0x4]['clicked']():ig['input']['pressed']('number_6')?this['selectorArray'][0x5]['clicked']():ig['input']['pressed']('number_7')?this['selectorArray'][0x6]['clicked']():ig['input']['pressed']('number_8')?this['selectorArray'][0x7]['clicked']():ig['input']['pressed']('number_9')?this['selectorArray'][0x8]['clicked']():ig['input']['pressed']('clear_number')&&!this['selectedTile']['hidden']&&0x1<=this['selectedTile']['val']&&0x9>=this['selectedTile']['val']&&this['selectorArray'][this['selectedTile']['val']-0x1]['clicked']());

},'generateQuestion':function(){
this['selectorArray']=[];
for(var _0x2b1191=0x0;
0x9>_0x2b1191;
_0x2b1191++)this['selectorArray'][_0x2b1191]=ig['game']['spawnEntity'](EntityTileSelector,this['GUI']['selectorBoard']['pos']['x']*ig['system']['width']-this['GUI']['selectorBoard']['anchor']['x']*this['GUI']['selectorBoard']['image']['width']+this['GUI']['selectorBoard']['offset']['x']+(this['tileSize']['x']+this['GUI']['selectorBoard']['tileOffset']['x'])*(_0x2b1191%0x3),this['GUI']['selectorBoard']['pos']['y']*ig['system']['height']-this['GUI']['selectorBoard']['anchor']['y']*this['GUI']['selectorBoard']['image']['height']+this['GUI']['selectorBoard']['offset']['y']+(this['tileSize']['y']+this['GUI']['selectorBoard']['tileOffset']['y'])*Math['floor'](_0x2b1191/0x3),{
'control':this,'zIndex':0x64+_0x2b1191,'size':{
'x':this['tileSize']['x'],'y':this['tileSize']['y']
},'val':_0x2b1191+0x1,'remaining':0x0
});
ig['game']['sortEntitiesDeferred']();
this['questionAmount']=Math['floor'](this['difficulty'][ig['game']['difficulty']%this['difficulty']['length']]['range']['min']+Math['random']()*(this['difficulty'][ig['game']['difficulty']%this['difficulty']['length']]['range']['max']-this['difficulty'][ig['game']['difficulty']%this['difficulty']['length']]['range']['min']+0x1));
for(_0x2b1191=0x0;
_0x2b1191<this['questionAmount'];
_0x2b1191++){
var _0x1440f,_0x3213d8;
do _0x1440f=Math['floor'](0x9*Math['random']()),_0x3213d8=Math['floor'](0x9*Math['random']());
while(this['tileArray'][_0x1440f][_0x3213d8]['editable']);
this['selectorArray'][this['tileArray'][_0x1440f][_0x3213d8]['val']-0x1]['remaining']++;
this['tileArray'][_0x1440f][_0x3213d8]['editable']=!0x0;
this['tileArray'][_0x1440f][_0x3213d8]['hidden']=!0x0;
this['matrix']['row'][_0x1440f][_0x3213d8]='';
this['validateNumber']('',_0x1440f,_0x3213d8,this['tileArray'][_0x1440f][_0x3213d8]['val']);

}this['validateMatrix']();
this['puzzleSolved']=!0x1;

},'resetValidation':function(){
this['matrix']={
'row':{

},'column':{

},'sect':{

}
};
this['validation']={
'row':{

},'column':{

},'sect':{

}
};
for(var _0x2547b4=0x0;
0x9>_0x2547b4;
_0x2547b4++)this['matrix']['row'][_0x2547b4]='\x20\x20\x20\x20\x20\x20\x20\x20'['split']('\x20'),this['matrix']['column'][_0x2547b4]='\x20\x20\x20\x20\x20\x20\x20\x20'['split']('\x20'),this['validation']['row'][_0x2547b4]=[],this['validation']['column'][_0x2547b4]=[];
for(_0x2547b4=0x0;
0x3>_0x2547b4;
_0x2547b4++){
this['matrix']['sect'][_0x2547b4]=[];
this['validation']['sect'][_0x2547b4]={

};
for(var _0x3e14b6=0x0;
0x3>_0x3e14b6;
_0x3e14b6++)this['matrix']['sect'][_0x2547b4][_0x3e14b6]='\x20\x20\x20\x20\x20\x20\x20\x20'['split']('\x20'),this['validation']['sect'][_0x2547b4][_0x3e14b6]=[];

}
},'buildBoard':function(){
this['tileArray']=[];
for(var _0x40f472=0x0,_0x512e41=0x1;
0x9>_0x40f472;
_0x40f472++){
this['tileArray'][_0x40f472]=[];
for(var _0x1b2a2a=0x0;
0x9>_0x1b2a2a;
_0x1b2a2a++,_0x512e41++)this['tileArray'][_0x40f472][_0x1b2a2a]=ig['game']['spawnEntity'](EntityTile,this['GUI']['board']['pos']['x']*ig['system']['width']-this['GUI']['board']['anchor']['x']*this['GUI']['board']['image']['width']+this['GUI']['board']['offset']['x']+(this['tileSize']['x']+this['GUI']['board']['tileOffset']['x'])*_0x1b2a2a+Math['floor'](_0x1b2a2a/0x3)*this['GUI']['board']['gridOffset']['x'],this['GUI']['board']['pos']['y']*ig['system']['height']-this['GUI']['board']['anchor']['y']*this['GUI']['board']['image']['height']+this['GUI']['board']['offset']['y']+(this['tileSize']['y']+this['GUI']['board']['tileOffset']['y'])*_0x40f472+Math['floor'](_0x40f472/0x3)*this['GUI']['board']['gridOffset']['y'],{
'control':this,'size':{
'x':this['tileSize']['x'],'y':this['tileSize']['y']
},'row':_0x40f472,'column':_0x1b2a2a,'zIndex':_0x512e41,'val':''
});

}ig['game']['sortEntitiesDeferred']();

},'checkBoard':function(){
if(!this['puzzleSolved']){
var _0x5b914c=!0x0;
for(tileSelector in this['selectorArray'])this['selectorArray'][tileSelector]['remaining']&&(_0x5b914c=!0x1);
(this['puzzleSolved']=_0x5b914c)&&this['endGame']();

}
},'solveBoard':function(){
var _0x328d48,_0x448e9b;
if(!this['validateMatrix']())return!0x1;
this['backtrackCounter']=this['recursionCounter']=0x0;
_0x328d48=Date['now']();
this['solveGame'](0x0,0x0);
_0x448e9b=Date['now']();
this['config']['show_solver_timer']&&console['log']('Solver\x20elapsed\x20time:\x20'+(_0x448e9b-_0x328d48)+'ms');
this['config']['show_recursion_counter']&&(console['log']('Solver\x20recursions:\x20'+this['recursionCounter']),console['log']('Solver\x20backtracks:\x20'+this['backtrackCounter']));
this['validateMatrix']();

},'validateNumber':function(_0x144859,_0xb6f445,_0xcbeac4,_0x17a721){
var _0x3fee15=!0x0,_0x58a738=Math['floor'](_0xb6f445/0x3),_0x5a5e74=Math['floor'](_0xcbeac4/0x3);
_0x17a721=_0x17a721||'';
-0x1<this['validation']['row'][_0xb6f445]['indexOf'](_0x17a721)&&this['validation']['row'][_0xb6f445]['splice'](this['validation']['row'][_0xb6f445]['indexOf'](_0x17a721),0x1);
-0x1<this['validation']['column'][_0xcbeac4]['indexOf'](_0x17a721)&&this['validation']['column'][_0xcbeac4]['splice'](this['validation']['column'][_0xcbeac4]['indexOf'](_0x17a721),0x1);
-0x1<this['validation']['sect'][_0x58a738][_0x5a5e74]['indexOf'](_0x17a721)&&this['validation']['sect'][_0x58a738][_0x5a5e74]['splice'](this['validation']['sect'][_0x58a738][_0x5a5e74]['indexOf'](_0x17a721),0x1);
''!==_0x144859&&(0x1<=_0x144859&&0x9>=_0x144859&&(_0x3fee15=-0x1<this['validation']['row'][_0xb6f445]['indexOf'](_0x144859)||-0x1<this['validation']['column'][_0xcbeac4]['indexOf'](_0x144859)||-0x1<this['validation']['sect'][_0x58a738][_0x5a5e74]['indexOf'](_0x144859)?!0x1:!0x0),this['validation']['row'][_0xb6f445]['push'](_0x144859),this['validation']['column'][_0xcbeac4]['push'](_0x144859),this['validation']['sect'][_0x58a738][_0x5a5e74]['push'](_0x144859));
this['tileArray'][_0xb6f445][_0xcbeac4]['editable']&&(this['tileArray'][_0xb6f445][_0xcbeac4]['valid']=_0x3fee15);
return _0x3fee15;

},'validateMatrix':function(){
var _0x88e4ff;
_0x88e4ff=!0x0;
for(var _0x3c13f0=0x0;
0x9>_0x3c13f0&&_0x88e4ff;
_0x3c13f0++)for(var _0x547acd=0x0;
0x9>_0x547acd&&_0x88e4ff;
_0x547acd++)_0x88e4ff=this['matrix']['row'][_0x3c13f0][_0x547acd],_0x88e4ff=this['validateNumber'](_0x88e4ff,_0x3c13f0,_0x547acd,_0x88e4ff);
return _0x88e4ff;

},'solveGame':function(_0x5d246d,_0x348b60){
var _0x2c900b,_0x4c2ba3,_0x44b868,_0x2db3e8,_0x54af83,_0x495dc2,_0x2d3fa8,_0x3fbc8f;
this['recursionCounter']++;
if(_0x2db3e8=this['findClosestEmptySquare'](_0x5d246d,_0x348b60)){
_0x4c2ba3=_0x2db3e8['row'];
_0x44b868=_0x2db3e8['column'];
_0x54af83=this['findLegalValuesForSquare'](_0x4c2ba3,_0x44b868);
_0x495dc2=Math['floor'](_0x4c2ba3/0x3);
_0x2d3fa8=Math['floor'](_0x44b868/0x3);
_0x3fbc8f=0x3*(_0x4c2ba3%0x3)+_0x44b868%0x3;
for(var _0x404b41=0x0;
_0x404b41<_0x54af83['length'];
_0x404b41++){
_0x2c900b=_0x54af83[_0x404b41];
_0x2db3e8['val']=_0x2c900b;
this['matrix']['row'][_0x4c2ba3][_0x44b868]=_0x2c900b;
this['matrix']['column'][_0x44b868][_0x4c2ba3]=_0x2c900b;
this['matrix']['sect'][_0x495dc2][_0x2d3fa8][_0x3fbc8f]=_0x2c900b;
if(this['solveGame'](_0x4c2ba3,_0x44b868))return!0x0;
this['backtrackCounter']++;
this['tileArray'][_0x4c2ba3][_0x44b868]['val']='';
this['matrix']['row'][_0x4c2ba3][_0x44b868]='';
this['matrix']['column'][_0x44b868][_0x4c2ba3]='';
this['matrix']['sect'][_0x495dc2][_0x2d3fa8][_0x3fbc8f]='';

}return!0x1;

}return!0x0;

},'findClosestEmptySquare':function(_0x437099,_0x4854da){
for(var _0x983ec5,_0x5dee01,_0x164826=_0x4854da+0x9*_0x437099;
0x51>_0x164826;
_0x164826++)if(_0x983ec5=Math['floor'](_0x164826/0x9),_0x5dee01=_0x164826%0x9,''===this['matrix']['row'][_0x983ec5][_0x5dee01])return this['tileArray'][_0x983ec5][_0x5dee01];

},'findLegalValuesForSquare':function(_0x1728b3,_0x568af7){
var _0x2977ab,_0x2ed013,_0xa607df,_0x1881f1=Math['floor'](_0x1728b3/0x3),_0x430227=Math['floor'](_0x568af7/0x3);
_0x2977ab=[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9];
for(_0xa607df=0x0;
0x9>_0xa607df;
_0xa607df++)_0x2ed013=Number(this['matrix']['column'][_0x568af7][_0xa607df]),0x0<_0x2ed013&&-0x1<_0x2977ab['indexOf'](_0x2ed013)&&_0x2977ab['splice'](_0x2977ab['indexOf'](_0x2ed013),0x1);
for(_0xa607df=0x0;
0x9>_0xa607df;
_0xa607df++)_0x2ed013=Number(this['matrix']['row'][_0x1728b3][_0xa607df]),0x0<_0x2ed013&&-0x1<_0x2977ab['indexOf'](_0x2ed013)&&_0x2977ab['splice'](_0x2977ab['indexOf'](_0x2ed013),0x1);
_0x1881f1=Math['floor'](_0x1728b3/0x3);
_0x430227=Math['floor'](_0x568af7/0x3);
for(_0xa607df=0x0;
0x9>_0xa607df;
_0xa607df++)_0x2ed013=Number(this['matrix']['sect'][_0x1881f1][_0x430227][_0xa607df]),0x0<_0x2ed013&&-0x1<_0x2977ab['indexOf'](_0x2ed013)&&_0x2977ab['splice'](_0x2977ab['indexOf'](_0x2ed013),0x1);
if(this['config']['solver_shuffle_numbers'])for(_0xa607df=_0x2977ab['length']-0x1;
0x0<_0xa607df;
_0xa607df--)_0x2ed013=this['getRandomInt'](0x0,_0xa607df),temp=_0x2977ab[_0xa607df],_0x2977ab[_0xa607df]=_0x2977ab[_0x2ed013],_0x2977ab[_0x2ed013]=temp;
return _0x2977ab;

},'getRandomInt':function(_0x346e3e,_0x5da1f5){
return Math['floor'](Math['random']()*(_0x5da1f5+0x1))+_0x346e3e;

},'drawForeground':function(){
if(this['selectedTile']){
ig['system']['context']['fillStyle']='rgba(203,\x2079,\x20166,\x200.12)';
for(var _0x36589c=0x0;
0x9>_0x36589c;
_0x36589c++){
var _0x41bc49=this['tileArray'][this['selectedTile']['row']][_0x36589c];
if(_0x41bc49!==this['selectedTile']){
var _0x84ec76=_0x41bc49['pos']['x']+0x2,_0x5cd5da=_0x41bc49['pos']['y']+0x3;
ig['system']['context']['fillRect'](_0x84ec76,_0x5cd5da,_0x41bc49['size']['x'],_0x41bc49['size']['y']);

}
}for(var _0x580647=0x0;
0x9>_0x580647;
_0x580647++)_0x41bc49=this['tileArray'][_0x580647][this['selectedTile']['column']],_0x41bc49!==this['selectedTile']&&(_0x84ec76=_0x41bc49['pos']['x']+0x2,_0x5cd5da=_0x41bc49['pos']['y']+0x3,ig['system']['context']['fillRect'](_0x84ec76,_0x5cd5da,_0x41bc49['size']['x'],_0x41bc49['size']['y']));
for(var _0x3a12fa=0x3*Math['floor'](this['selectedTile']['row']/0x3),_0x8afb6c=0x3*Math['floor'](this['selectedTile']['column']/0x3),_0x580647=_0x3a12fa;
_0x580647<_0x3a12fa+0x3;
_0x580647++)for(_0x36589c=_0x8afb6c;
_0x36589c<_0x8afb6c+0x3;
_0x36589c++)_0x41bc49=this['tileArray'][_0x580647][_0x36589c],_0x41bc49!==this['selectedTile']&&(_0x84ec76=_0x41bc49['pos']['x']+0x2,_0x5cd5da=_0x41bc49['pos']['y']+0x3,ig['system']['context']['fillRect'](_0x84ec76,_0x5cd5da,_0x41bc49['size']['x'],_0x41bc49['size']['y']));
ig['system']['context']['fillStyle']='rgba(166,\x20203,\x2079,\x200.5)';
ig['system']['context']['fillRect'](this['selectedTile']['pos']['x']+0x2,this['selectedTile']['pos']['y']+0x3,this['selectedTile']['size']['x'],this['selectedTile']['size']['y']);

}if(this['touchedTile']&&!this['touchedTile']['hidden']&&this['touchedTile']['val']){
ig['system']['context']['fillStyle']='rgba(79,\x20166,\x20203,\x200.5)';
for(_0x36589c=0x0;
0x9>_0x36589c;
_0x36589c++)for(_0x580647=0x0;
0x9>_0x580647;
_0x580647++)_0x41bc49=this['tileArray'][_0x36589c][_0x580647],!_0x41bc49['hidden']&&_0x41bc49!==this['selectedTile']&&this['touchedTile']['val']===_0x41bc49['val']&&(_0x84ec76=_0x41bc49['pos']['x']+0x2,_0x5cd5da=_0x41bc49['pos']['y']+0x3,ig['system']['context']['fillRect'](_0x84ec76,_0x5cd5da,_0x41bc49['size']['x'],_0x41bc49['size']['y']));

}this['GUI']['board']['foregroundImage']&&this['GUI']['board']['foregroundImage']['draw'](this['GUI']['board']['pos']['x']*ig['system']['width']-0.5*this['GUI']['board']['foregroundImage']['width'],this['GUI']['board']['pos']['y']*ig['system']['height']-0.5*this['GUI']['board']['foregroundImage']['height']);

},'drawGUI':function(){
for(object in this['GUI'])this['drawObject'](this['GUI'][object]);
this['drawForeground']();
this['drawGameStats']();

},'getGameTime':function(){
var _0x29c509=Math['floor'](Math['max'](0x0,this['gameTimer']['delta']())),_0x24627d=Math['floor'](_0x29c509/0xe10),_0x41201d=Math['floor'](_0x29c509/0x3c)%0x3c,_0x48ec1d=_0x29c509%0x3c;
0xa>_0x24627d&&(_0x24627d='0'+_0x24627d);
0xa>_0x41201d&&(_0x41201d='0'+_0x41201d);
0xa>_0x48ec1d&&(_0x48ec1d='0'+_0x48ec1d);
return 0x0<Math['floor'](_0x29c509/0xe10)?_0x24627d+':'+_0x41201d+':'+_0x48ec1d:_0x41201d+':'+_0x48ec1d;

},'drawGameStats':function(){
this['gameStarted']&&(ig['system']['context']['textAlign']='left',ig['system']['context']['textBaseline']='bottom',ig['system']['context']['lineWidth']=0x4,ig['system']['context']['strokeStyle']='#000000',ig['system']['context']['font']='35px\x20bonzai',ig['system']['context']['fillStyle']='#f8d100',ig['system']['context']['strokeText'](_STRINGS['Game']['Time']+':\x20',0.2265625*ig['system']['width'],0.71875*ig['system']['height']),ig['system']['context']['fillText'](_STRINGS['Game']['Time']+':\x20',0.2265625*ig['system']['width'],0.71875*ig['system']['height']),ig['system']['context']['strokeText'](_STRINGS['Game']['Score']+':\x20',0.2265625*ig['system']['width'],369.5/0x1e0*ig['system']['height']),ig['system']['context']['fillText'](_STRINGS['Game']['Score']+':\x20',0.2265625*ig['system']['width'],369.5/0x1e0*ig['system']['height']),ig['system']['context']['font']='35px\x20bonzai',ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['strokeText'](this['getGameTime'](),0.3046875*ig['system']['width'],0.71875*ig['system']['height']),ig['system']['context']['fillText'](this['getGameTime'](),0.3046875*ig['system']['width'],0.71875*ig['system']['height']),ig['system']['context']['strokeText'](ig['game']['score'],0.3046875*ig['system']['width'],369.5/0x1e0*ig['system']['height']),ig['system']['context']['fillText'](ig['game']['score'],0.3046875*ig['system']['width'],369.5/0x1e0*ig['system']['height']));

},'drawObject':function(_0x154aff){
_0x154aff&&_0x154aff['image']&&(ig['system']['context']['save'](),ig['system']['context']['translate'](_0x154aff['pos']['x']*ig['system']['width'],_0x154aff['pos']['y']*ig['system']['height']),ig['system']['context']['rotate'](_0x154aff['angle']),ig['system']['context']['globalAlpha']=_0x154aff['alpha'],ig['system']['context']['drawImage'](_0x154aff['image']['data'],0x0,0x0,_0x154aff['image']['width'],_0x154aff['image']['height'],-_0x154aff['anchor']['x']*_0x154aff['image']['width']*_0x154aff['scale']['x'],-_0x154aff['anchor']['y']*_0x154aff['image']['height']*_0x154aff['scale']['y'],_0x154aff['image']['width']*_0x154aff['scale']['x'],_0x154aff['image']['height']*_0x154aff['scale']['y']),ig['system']['context']['restore']());

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x300519=ig['system']['context'];
_0x300519['save']();
_0x300519['translate'](ig['system']['width']/0x2,ig['system']['height']/0x2);
this['bgImg']['draw'](-(this['bgImg']['width']/0x2),-(this['bgImg']['height']/0x2));
_0x300519['restore']();
this['drawGUI']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.leaf-generator','game.entities.game-control','game.entities.pointer')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityLeafGenerator','x':-0x10,'y':0x0
},{
'type':'EntityGameControl','x':-0x10,'y':0x10
},{
'type':'EntityPointer','x':-0x14,'y':-0x14
}],'layer':[]
};
LevelGameResources=[];

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.splash-loader','plugins.tween','plugins.url-parameters','plugins.jukebox','plugins.director','plugins.impact-storage','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.branding-logo','game.entities.button-more-games','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.main-menu','game.levels.game')['defines'](function(){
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
'difficulty':0x0,'score':0x0,'io':null,'bgmVolume':0.3,'sfxVolume':0.5,'init':function(){
this['io']=new IoManager();
this['setupControls']();
this['setupLocalStorage']();
this['removeLoadingWheel']();
this['injectMobileLink']();
this['setupURLParameters']();
this['finalize']();

},'initSfx':function(){

},'finalize':function(){
ig['game']['startGame']();
ig['sizeHandler']['reorient']();

},'injectMobileLink':function(){
$('#play')['attr']('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x5edc41){
console['log'](_0x5edc41);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'setupLocalStorage':function(){
try{
this['storage']=new ig['Storage']();

}catch(_0x54359a){

}if(this['storage']){
var _0x5b7d7a='playerStats-sudokuvillage';
if(!this['playerStats'])this['resetPlayerStats']();
var _0x75942e=this['playerStats'];
if(this['storage']['isSet'](_0x5b7d7a)){
var _0x13ada2=!![];
for(var _0x4641f0 in this['storage']['get'](_0x5b7d7a)){
if(_0x13ada2&&!(_0x4641f0 in this['playerStats'])){
_0x13ada2=![];
console['log']('error\x20loading');
return this['savePlayerStats']();

}
}if(_0x13ada2=!![]){
for(var _0x2d7bf2 in this['storage']['get'](_0x5b7d7a)){
this['playerStats'][_0x2d7bf2]=this['storage']['get'](_0x5b7d7a)[_0x2d7bf2];

}
}
}else{
console['log']('no\x20localstorage\x20before,\x20creating...');
this['savePlayerStats']();

}
}else{
console['log']('no\x20localstorage');
this['resetPlayerStats']();

}
},'savePlayerStats':function(){
console['log']('playerStats\x20saved');
var _0x17a933='playerStats-sudokuvillage';
var _0x520123=this['playerStats'];
try{
this['storage']['set'](_0x17a933,_0x520123);

}catch(_0x57127f){
if(_0x57127f['name']['toUpperCase']()=='QUOTA_EXCEEDED_ERR'){
console['log']('localstorage\x20is\x20not\x20available');

}
}
},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...');
this['playerStats']={
'playedTutorial':![],'sfxMuted':![],'bgmMuted':![],'sfxVolume':0x1,'bgmVolume':0x1,'highScore':[0x0,0x0,0x0]
};

},'startGame':function(){
this['director']=new ig['Director'](this,[LevelOpening,LevelMainMenu,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x5479c1){
console['log'](_0x5479c1);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['bgmPlayer']['volume'](this['bgmVolume']);
if(ig['game']['playerStats']['bgmMuted'])ig['soundHandler']['bgmPlayer']['mute']();
else ig['soundHandler']['bgmPlayer']['unmute']();
ig['soundHandler']['sfxPlayer']['volume'](this['sfxVolume']);
if(ig['game']['playerStats']['sfxMuted'])ig['soundHandler']['sfxPlayer']['mute']();
else ig['soundHandler']['sfxPlayer']['unmute']();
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
ig['soundHandler']['stopBackgroundMusic']();
if(ig['ua']['mobile']){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd['Initialize']();

}
},'setupControls':function(){
ig['input']['unbindAll']();
ig['input']['initMouse']();
ig['input']['bind'](ig['KEY']['MOUSE1'],'click');
ig['input']['bind'](ig['KEY']['NUMPAD_0'],'clear_number');
ig['input']['bind'](ig['KEY']['_0'],'clear_number');
ig['input']['bind'](ig['KEY']['SPACE'],'clear_number');
ig['input']['bind'](ig['KEY']['NUMPAD_1'],'number_1');
ig['input']['bind'](ig['KEY']['NUMPAD_2'],'number_2');
ig['input']['bind'](ig['KEY']['NUMPAD_3'],'number_3');
ig['input']['bind'](ig['KEY']['NUMPAD_4'],'number_4');
ig['input']['bind'](ig['KEY']['NUMPAD_5'],'number_5');
ig['input']['bind'](ig['KEY']['NUMPAD_6'],'number_6');
ig['input']['bind'](ig['KEY']['NUMPAD_7'],'number_7');
ig['input']['bind'](ig['KEY']['NUMPAD_8'],'number_8');
ig['input']['bind'](ig['KEY']['NUMPAD_9'],'number_9');
ig['input']['bind'](ig['KEY']['_1'],'number_1');
ig['input']['bind'](ig['KEY']['_2'],'number_2');
ig['input']['bind'](ig['KEY']['_3'],'number_3');
ig['input']['bind'](ig['KEY']['_4'],'number_4');
ig['input']['bind'](ig['KEY']['_5'],'number_5');
ig['input']['bind'](ig['KEY']['_6'],'number_6');
ig['input']['bind'](ig['KEY']['_7'],'number_7');
ig['input']['bind'](ig['KEY']['_8'],'number_8');
ig['input']['bind'](ig['KEY']['_9'],'number_9');

},'setupURLParameters':function(){
this['setupURLParameters']=new ig['UrlParameters']();

},'pressPlay':function(){
this['hideOverlay'](['play']);
this['startGame']();
if(ig['ua']['mobile']){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter['Initialize']();

}if(ig['ua']['mobile']){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader['Initialize']();

}
},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']);
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']);
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x4ea913){
for(i=0x0;
i<_0x4ea913['length'];
i++){
if($('#'+_0x4ea913[i]))$('#'+_0x4ea913[i])['show']();
if(document['getElementById'](_0x4ea913[i]))document['getElementById'](_0x4ea913[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x1f1824){
for(i=0x0;
i<_0x1f1824['length'];
i++){
if($('#'+_0x1f1824[i]))$('#'+_0x1f1824[i])['hide']();
if(document['getElementById'](_0x1f1824[i]))document['getElementById'](_0x1f1824[i])['style']['visibility']='hidden';

}
},'update':function(){
if(this['paused']){
for(var _0xce8011=0x0;
_0xce8011<this['entities']['length'];
_0xce8011++){
if(this['entities'][_0xce8011]['ignorePause']){
this['entities'][_0xce8011]['update']();

}
}
}else{
this['parent']();
if(ig['ua']['mobile']&&ig['soundHandler']){
ig['soundHandler']['forceLoopBGM']();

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

},'clearCanvas':function(_0x563dd8,_0x2481b2,_0x18f9ca){
var _0x421aec=_0x563dd8['canvas'];
_0x563dd8['clearRect'](0x0,0x0,_0x2481b2,_0x18f9ca);
_0x421aec['style']['display']='none';
_0x421aec['offsetHeight'];
_0x421aec['style']['display']='inherit';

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
},'debugCL':function(_0x1aa6d6){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x1aa6d6);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x1aa6d6);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x1aa6d6);

}this['debugLine']++;

}console['log'](_0x1aa6d6);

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
var _0x18d32c=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x18d32c,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x18d32c,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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
