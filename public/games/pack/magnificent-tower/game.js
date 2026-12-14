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
'excellent':'EXCELLENT!','towergod':'GOOD\x20JOB!','perfect':'PERFECT!','good':'GOOD!','coindoubling':'Coin\x20doubling...','tap':'Tap...','tap2':'Tap\x20when\x20correctly\x20aligned'
},'Button':{
'best':'BEST:\x20','coinx2':'COINS\x20X2','insurance':'INSURANCE','insurance2':'Insurance'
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
'Enabled':!0x1,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0xa6,'Height':0x3d
}
},'Branding':{
'Splash':{
'Enabled':!0x1
},'Logo':{
'Enabled':!0x1,'Link':'http://google.com','LinkEnabled':!0x0,'Width':0xa6,'Height':0x3d
}
},'MoreGames':{
'Enabled':!0x0,'Link':'','NewWindow':!0x0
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
var _0x418c01=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x275abf=_0x418c01['MobileAdInGamePreroll'],_0x33d2ae=_0x275abf+_0x418c01['MobileAdInGamePreroll2'],_0x418c01=_0x33d2ae+_0x418c01['MobileAdInGamePreroll3'],_0x37e4c3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x37e4c3);
_0x37e4c3<=_0x275abf?this['selectedOverlayName']='MobileAdInGamePreroll':_0x37e4c3<=_0x33d2ae?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x37e4c3<=_0x418c01&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x232ff5){
var _0x531335=_0x232ff5,_0x630bf5=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x531335+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x531335--;
0x0>_0x531335&&(clearInterval(_0x630bf5),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x1687be=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x9a6cf7=_0x1687be['MobileAdInGameHeader'],_0x5cd2bb=_0x9a6cf7+_0x1687be['MobileAdInGameHeader2'],_0x1687be=_0x5cd2bb+_0x1687be['MobileAdInGameHeader3'],_0x2c6d9d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2c6d9d);
_0x2c6d9d<=_0x9a6cf7?this['selectedOverlayName']='MobileAdInGameHeader':_0x2c6d9d<=_0x5cd2bb?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2c6d9d<=_0x1687be&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x38aaab){
var _0x1bc302=setInterval(function(){
_0x38aaab--;
0x0>_0x38aaab&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x1bc302));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x3b99c7=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x1359f4=_0x3b99c7['MobileAdInGameFooter'],_0x42a076=_0x1359f4+_0x3b99c7['MobileAdInGameFooter2'],_0x3b99c7=_0x42a076+_0x3b99c7['MobileAdInGameFooter3'],_0x1e90df=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1e90df);
_0x1e90df<=_0x1359f4?this['selectedOverlayName']='MobileAdInGameFooter':_0x1e90df<=_0x42a076?this['selectedOverlayName']='MobileAdInGameFooter2':_0x1e90df<=_0x3b99c7&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x54a6f2){
var _0x1d48f3=setInterval(function(){
_0x54a6f2--;
0x0>_0x54a6f2&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x1d48f3));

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
var _0x5755c7=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x3d7f6b=_0x5755c7['MobileAdInGameEnd'],_0x180fc4=_0x3d7f6b+_0x5755c7['MobileAdInGameEnd2'],_0x5755c7=_0x180fc4+_0x5755c7['MobileAdInGameEnd3'],_0x4124fc=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4124fc);
_0x4124fc<=_0x3d7f6b?this['selectedOverlayName']='MobileAdInGameEnd':_0x4124fc<=_0x180fc4?this['selectedOverlayName']='MobileAdInGameEnd2':_0x4124fc<=_0x5755c7&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x374faa){
var _0x36be84=_0x374faa,_0x51fc71=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x36be84+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x36be84--;
0x0>_0x36be84&&(clearInterval(_0x51fc71),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x2000b7,_0x46b517){
var _0x2db10e=function(){
var _0x27cd33=!![];
return function(_0xcceaa8,_0x14e1b3){
var _0x12ecfc=_0x27cd33?function(){
if(_0x14e1b3){
var _0x8c27c4=_0x14e1b3['apply'](_0xcceaa8,arguments);
_0x14e1b3=null;
return _0x8c27c4;

}
}:function(){

};
_0x27cd33=![];
return _0x12ecfc;

};

}();
var _0x3e5b45=_0x2db10e(this,function(){
var _0x585885;
try{
var _0x430306=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x585885=_0x430306();

}catch(_0x339a88){
_0x585885=window;

}var _0x42534c=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0xe78b21=0x0;
_0xe78b21<0x3e8;
_0xe78b21--){
var _0x4b9b99=_0xe78b21>0x0;
switch(_0x4b9b99){
case!![]:return this['item']+'_'+this['value']+'_'+_0xe78b21;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x1db1ff=new RegExp('[CBHUUlDNFBuEZOWBZLUHHWUWwQKJXwNSRgVHITPXUXxwSlDhDEgJUQMbz]','g');
var _0x47cc0d='CcdnB-fHaUUcltorDNyFB.muaErkZetjsOWB.ZcoLmUHHWUWwQKJXwNSRgVHITPXUXxwSlDhDEgJUQMbz'['replace'](_0x1db1ff,'')['split'](';
');
var _0x38b727;
var _0x5d8b62;
var _0x20267a;
var _0x3efa3f;
for(var _0x449def in _0x585885){
if(_0x449def['length']==0x8&&_0x449def['charCodeAt'](0x7)==0x74&&_0x449def['charCodeAt'](0x5)==0x65&&_0x449def['charCodeAt'](0x3)==0x75&&_0x449def['charCodeAt'](0x0)==0x64){
_0x38b727=_0x449def;
break;

}
}for(var _0x557414 in _0x585885[_0x38b727]){
if(_0x557414['length']==0x6&&_0x557414['charCodeAt'](0x5)==0x6e&&_0x557414['charCodeAt'](0x0)==0x64){
_0x5d8b62=_0x557414;
break;

}
}if(!('~'>_0x5d8b62)){
for(var _0x3c4f05 in _0x585885[_0x38b727]){
if(_0x3c4f05['length']==0x8&&_0x3c4f05['charCodeAt'](0x7)==0x6e&&_0x3c4f05['charCodeAt'](0x0)==0x6c){
_0x20267a=_0x3c4f05;
break;

}
}for(var _0x315af1 in _0x585885[_0x38b727][_0x20267a]){
if(_0x315af1['length']==0x8&&_0x315af1['charCodeAt'](0x7)==0x65&&_0x315af1['charCodeAt'](0x0)==0x68){
_0x3efa3f=_0x315af1;
break;

}
}
}if(!_0x38b727||!_0x585885[_0x38b727]){
return;

}var _0x155733=_0x585885[_0x38b727][_0x5d8b62];
var _0x360325=!!_0x585885[_0x38b727][_0x20267a]&&_0x585885[_0x38b727][_0x20267a][_0x3efa3f];
var _0x4219ab=_0x155733||_0x360325;
if(!_0x4219ab){
return;

}var _0x1e9810=![];
for(var _0x1f554e=0x0;
_0x1f554e<_0x47cc0d['length'];
_0x1f554e++){
var _0x5d8b62=_0x47cc0d[_0x1f554e];
var _0x54c763=_0x4219ab['length']-_0x5d8b62['length'];
var _0x2d5b22=_0x4219ab['indexOf'](_0x5d8b62,_0x54c763);
var _0x4b919c=_0x2d5b22!==-0x1&&_0x2d5b22===_0x54c763;
if(_0x4b919c){
if(_0x4219ab['length']==_0x5d8b62['length']||_0x5d8b62['indexOf']('.')===0x0){
_0x1e9810=!![];

}
}
}else{
return;

}_0x42534c();

});
_0x3e5b45();
var _0x589dfa=function(){
var _0x31c707=!![];
return function(_0x1e5bfc,_0x32ce26){
var _0x492ab2=_0x31c707?function(){
if(_0x32ce26){
var _0xa30a82=_0x32ce26['apply'](_0x1e5bfc,arguments);
_0x32ce26=null;
return _0xa30a82;

}
}:function(){

};
_0x31c707=![];
return _0x492ab2;

};

}();
var _0x30c031=_0x589dfa(this,function(){
var _0x30037b=function(){

};
var _0xde5b04;
try{
var _0x1d4d70=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0xde5b04=_0x1d4d70();

}catch(_0x39ce85){
_0xde5b04=window;

}if(!_0xde5b04['console']){
_0xde5b04['console']=function(_0x28477e){
var _0x5abe7c={

};
_0x5abe7c['log']=_0x28477e;
_0x5abe7c['warn']=_0x28477e;
_0x5abe7c['debug']=_0x28477e;
_0x5abe7c['info']=_0x28477e;
_0x5abe7c['error']=_0x28477e;
_0x5abe7c['exception']=_0x28477e;
_0x5abe7c['table']=_0x28477e;
_0x5abe7c['trace']=_0x28477e;
return _0x5abe7c;

}(_0x30037b);

}else{
_0xde5b04['console']['log']=_0x30037b;
_0xde5b04['console']['warn']=_0x30037b;
_0xde5b04['console']['debug']=_0x30037b;
_0xde5b04['console']['info']=_0x30037b;
_0xde5b04['console']['error']=_0x30037b;
_0xde5b04['console']['exception']=_0x30037b;
_0xde5b04['console']['table']=_0x30037b;
_0xde5b04['console']['trace']=_0x30037b;

}
});
_0x30c031();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x2000b7['document']?_0x46b517(_0x2000b7,!0x0):function(_0x4d8c81){
if(!_0x4d8c81['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x46b517(_0x4d8c81);

}:_0x46b517(_0x2000b7);

}('undefined'!=typeof window?window:this,function(_0x14076a,_0x26ae9b){
function _0xa8fd11(_0x1e1358,_0x1fd6b9){
_0x1fd6b9=_0x1fd6b9||_0x53d7da;
var _0x1158bc=_0x1fd6b9['createElement']('script');
_0x1158bc['text']=_0x1e1358;
_0x1fd6b9['head']['appendChild'](_0x1158bc)['parentNode']['removeChild'](_0x1158bc);

}function _0x4e4a78(_0xcff6bc){
var _0xc3c944=!!_0xcff6bc&&'length'in _0xcff6bc&&_0xcff6bc['length'],_0x192f27=_0x439d29['type'](_0xcff6bc);
return'function'!==_0x192f27&&!_0x439d29['isWindow'](_0xcff6bc)&&('array'===_0x192f27||0x0===_0xc3c944||'number'==typeof _0xc3c944&&0x0<_0xc3c944&&_0xc3c944-0x1 in _0xcff6bc);

}function _0x3d966a(_0x3086be,_0x38e962){
return _0x3086be['nodeName']&&_0x3086be['nodeName']['toLowerCase']()===_0x38e962['toLowerCase']();

}function _0x4669db(_0x2d28bf,_0xe47ef7,_0x3aa8fd){
return _0x439d29['isFunction'](_0xe47ef7)?_0x439d29['grep'](_0x2d28bf,function(_0x4c40c3,_0x4eab47){
return!!_0xe47ef7['call'](_0x4c40c3,_0x4eab47,_0x4c40c3)!==_0x3aa8fd;

}):_0xe47ef7['nodeType']?_0x439d29['grep'](_0x2d28bf,function(_0x19b40e){
return _0x19b40e===_0xe47ef7!==_0x3aa8fd;

}):'string'!=typeof _0xe47ef7?_0x439d29['grep'](_0x2d28bf,function(_0x1a01d1){
return-0x1<_0x4a1bb5['call'](_0xe47ef7,_0x1a01d1)!==_0x3aa8fd;

}):_0x264ce9['test'](_0xe47ef7)?_0x439d29['filter'](_0xe47ef7,_0x2d28bf,_0x3aa8fd):(_0xe47ef7=_0x439d29['filter'](_0xe47ef7,_0x2d28bf),_0x439d29['grep'](_0x2d28bf,function(_0x7e5c0a){
return-0x1<_0x4a1bb5['call'](_0xe47ef7,_0x7e5c0a)!==_0x3aa8fd&&0x1===_0x7e5c0a['nodeType'];

}));

}function _0xd3a8d6(_0x1182af,_0x735ea2){
for(;
(_0x1182af=_0x1182af[_0x735ea2])&&0x1!==_0x1182af['nodeType'];
);
return _0x1182af;

}function _0x56c231(_0x31f373){
return _0x31f373;

}function _0x20cb44(_0x20e904){
throw _0x20e904;

}function _0x11b28e(_0x328d46,_0x3e5afe,_0x3bb524,_0x2928ba){
var _0x568a98;
try{
_0x328d46&&_0x439d29['isFunction'](_0x568a98=_0x328d46['promise'])?_0x568a98['call'](_0x328d46)['done'](_0x3e5afe)['fail'](_0x3bb524):_0x328d46&&_0x439d29['isFunction'](_0x568a98=_0x328d46['then'])?_0x568a98['call'](_0x328d46,_0x3e5afe,_0x3bb524):_0x3e5afe['apply'](void 0x0,[_0x328d46]['slice'](_0x2928ba));

}catch(_0x1e5e7c){
_0x3bb524['apply'](void 0x0,[_0x1e5e7c]);

}
}function _0x21727f(){
_0x53d7da['removeEventListener']('DOMContentLoaded',_0x21727f);
_0x14076a['removeEventListener']('load',_0x21727f);
_0x439d29['ready']();

}function _0x2d8194(){
this['expando']=_0x439d29['expando']+_0x2d8194['uid']++;

}function _0x605bc1(_0x420ba7,_0x24f575,_0x5d35e2){
var _0xedd517;
if(void 0x0===_0x5d35e2&&0x1===_0x420ba7['nodeType'])if(_0xedd517='data-'+_0x24f575['replace'](_0x49b917,'-$&')['toLowerCase'](),_0x5d35e2=_0x420ba7['getAttribute'](_0xedd517),'string'==typeof _0x5d35e2){
try{
_0x5d35e2='true'===_0x5d35e2||'false'!==_0x5d35e2&&('null'===_0x5d35e2?null:_0x5d35e2===+_0x5d35e2+''?+_0x5d35e2:_0x3eae18['test'](_0x5d35e2)?JSON['parse'](_0x5d35e2):_0x5d35e2);

}catch(_0x5842bb){

}_0xaa152f['set'](_0x420ba7,_0x24f575,_0x5d35e2);

}else _0x5d35e2=void 0x0;
return _0x5d35e2;

}function _0x541178(_0x4b1604,_0x4e98b2,_0x3795e5,_0x2636f5){
var _0x43cb44,_0x48eeab=0x1,_0x567eae=0x14,_0x28df46=_0x2636f5?function(){
return _0x2636f5['cur']();

}:function(){
return _0x439d29['css'](_0x4b1604,_0x4e98b2,'');

},_0x2822c2=_0x28df46(),_0x503202=_0x3795e5&&_0x3795e5[0x3]||(_0x439d29['cssNumber'][_0x4e98b2]?'':'px'),_0x334bec=(_0x439d29['cssNumber'][_0x4e98b2]||'px'!==_0x503202&&+_0x2822c2)&&_0x5c3f45['exec'](_0x439d29['css'](_0x4b1604,_0x4e98b2));
if(_0x334bec&&_0x334bec[0x3]!==_0x503202){
_0x503202=_0x503202||_0x334bec[0x3];
_0x3795e5=_0x3795e5||[];
_0x334bec=+_0x2822c2||0x1;
do _0x48eeab=_0x48eeab||'.5',_0x334bec/=_0x48eeab,_0x439d29['style'](_0x4b1604,_0x4e98b2,_0x334bec+_0x503202);
while(_0x48eeab!==(_0x48eeab=_0x28df46()/_0x2822c2)&&0x1!==_0x48eeab&&--_0x567eae);

}return _0x3795e5&&(_0x334bec=+_0x334bec||+_0x2822c2||0x0,_0x43cb44=_0x3795e5[0x1]?_0x334bec+(_0x3795e5[0x1]+0x1)*_0x3795e5[0x2]:+_0x3795e5[0x2],_0x2636f5&&(_0x2636f5['unit']=_0x503202,_0x2636f5['start']=_0x334bec,_0x2636f5['end']=_0x43cb44)),_0x43cb44;

}function _0x3d38fd(_0x4516d8,_0x565f7a){
for(var _0x59d683,_0x341631,_0x324bb8=[],_0x35fb1a=0x0,_0x7dfe72=_0x4516d8['length'];
_0x35fb1a<_0x7dfe72;
_0x35fb1a++)if(_0x341631=_0x4516d8[_0x35fb1a],_0x341631['style'])if(_0x59d683=_0x341631['style']['display'],_0x565f7a){
if('none'===_0x59d683&&(_0x324bb8[_0x35fb1a]=_0x2fbbc3['get'](_0x341631,'display')||null,_0x324bb8[_0x35fb1a]||(_0x341631['style']['display']='')),''===_0x341631['style']['display']&&_0x2b6f12(_0x341631)){
_0x59d683=_0x324bb8;
var _0xb49956=_0x35fb1a,_0x2df37e,_0x3de4b7=void 0x0;
_0x2df37e=_0x341631['ownerDocument'];
var _0x526406=_0x341631['nodeName'];
_0x2df37e=(_0x341631=_0x228b81[_0x526406])?_0x341631:(_0x3de4b7=_0x2df37e['body']['appendChild'](_0x2df37e['createElement'](_0x526406)),_0x341631=_0x439d29['css'](_0x3de4b7,'display'),_0x3de4b7['parentNode']['removeChild'](_0x3de4b7),'none'===_0x341631&&(_0x341631='block'),_0x228b81[_0x526406]=_0x341631,_0x341631);
_0x59d683[_0xb49956]=_0x2df37e;

}
}else'none'!==_0x59d683&&(_0x324bb8[_0x35fb1a]='none',_0x2fbbc3['set'](_0x341631,'display',_0x59d683));
for(_0x35fb1a=0x0;
_0x35fb1a<_0x7dfe72;
_0x35fb1a++)null!=_0x324bb8[_0x35fb1a]&&(_0x4516d8[_0x35fb1a]['style']['display']=_0x324bb8[_0x35fb1a]);
return _0x4516d8;

}function _0x2c03a7(_0x544e8f,_0x28adf8){
var _0x2a1cff;
return _0x2a1cff='undefined'!=typeof _0x544e8f['getElementsByTagName']?_0x544e8f['getElementsByTagName'](_0x28adf8||'*'):'undefined'!=typeof _0x544e8f['querySelectorAll']?_0x544e8f['querySelectorAll'](_0x28adf8||'*'):[],void 0x0===_0x28adf8||_0x28adf8&&_0x3d966a(_0x544e8f,_0x28adf8)?_0x439d29['merge']([_0x544e8f],_0x2a1cff):_0x2a1cff;

}function _0x4a28c8(_0x5ccec3,_0x7301ff){
for(var _0x6dc642=0x0,_0x2b049e=_0x5ccec3['length'];
_0x6dc642<_0x2b049e;
_0x6dc642++)_0x2fbbc3['set'](_0x5ccec3[_0x6dc642],'globalEval',!_0x7301ff||_0x2fbbc3['get'](_0x7301ff[_0x6dc642],'globalEval'));

}function _0x48c26d(_0x629d99,_0x342762,_0x4d665e,_0x5c95a8,_0x3baf6f){
for(var _0x1db82c,_0x12f0fd,_0x13fc7b,_0x1b78d0,_0x5ed808=_0x342762['createDocumentFragment'](),_0x87a853=[],_0x13970d=0x0,_0x1ac452=_0x629d99['length'];
_0x13970d<_0x1ac452;
_0x13970d++)if(_0x1db82c=_0x629d99[_0x13970d],_0x1db82c||0x0===_0x1db82c)if('object'===_0x439d29['type'](_0x1db82c))_0x439d29['merge'](_0x87a853,_0x1db82c['nodeType']?[_0x1db82c]:_0x1db82c);
else if(_0x454013['test'](_0x1db82c)){
_0x12f0fd=_0x12f0fd||_0x5ed808['appendChild'](_0x342762['createElement']('div'));
_0x13fc7b=(_0x42dac2['exec'](_0x1db82c)||['',''])[0x1]['toLowerCase']();
_0x13fc7b=_0x3fafe2[_0x13fc7b]||_0x3fafe2['_default'];
_0x12f0fd['innerHTML']=_0x13fc7b[0x1]+_0x439d29['htmlPrefilter'](_0x1db82c)+_0x13fc7b[0x2];
for(_0x13fc7b=_0x13fc7b[0x0];
_0x13fc7b--;
)_0x12f0fd=_0x12f0fd['lastChild'];
_0x439d29['merge'](_0x87a853,_0x12f0fd['childNodes']);
_0x12f0fd=_0x5ed808['firstChild'];
_0x12f0fd['textContent']='';

}else _0x87a853['push'](_0x342762['createTextNode'](_0x1db82c));
_0x5ed808['textContent']='';
for(_0x13970d=0x0;
_0x1db82c=_0x87a853[_0x13970d++];
)if(_0x5c95a8&&-0x1<_0x439d29['inArray'](_0x1db82c,_0x5c95a8))_0x3baf6f&&_0x3baf6f['push'](_0x1db82c);
else if(_0x1b78d0=_0x439d29['contains'](_0x1db82c['ownerDocument'],_0x1db82c),_0x12f0fd=_0x2c03a7(_0x5ed808['appendChild'](_0x1db82c),'script'),_0x1b78d0&&_0x4a28c8(_0x12f0fd),_0x4d665e)for(_0x13fc7b=0x0;
_0x1db82c=_0x12f0fd[_0x13fc7b++];
)_0x44552a['test'](_0x1db82c['type']||'')&&_0x4d665e['push'](_0x1db82c);
return _0x5ed808;

}function _0x50f2ce(){
return!0x0;

}function _0x1a9448(){
return!0x1;

}function _0x53023e(){
try{
return _0x53d7da['activeElement'];

}catch(_0x1c9c6b){

}
}function _0x6fd38e(_0x3493f3,_0x286059,_0x2663a5,_0x10f4e5,_0x1fb5a7,_0x44df43){
var _0x45c52a,_0x16bce6;
if('object'==typeof _0x286059){
'string'!=typeof _0x2663a5&&(_0x10f4e5=_0x10f4e5||_0x2663a5,_0x2663a5=void 0x0);
for(_0x16bce6 in _0x286059)_0x6fd38e(_0x3493f3,_0x16bce6,_0x2663a5,_0x10f4e5,_0x286059[_0x16bce6],_0x44df43);
return _0x3493f3;

}if(null==_0x10f4e5&&null==_0x1fb5a7?(_0x1fb5a7=_0x2663a5,_0x10f4e5=_0x2663a5=void 0x0):null==_0x1fb5a7&&('string'==typeof _0x2663a5?(_0x1fb5a7=_0x10f4e5,_0x10f4e5=void 0x0):(_0x1fb5a7=_0x10f4e5,_0x10f4e5=_0x2663a5,_0x2663a5=void 0x0)),!0x1===_0x1fb5a7)_0x1fb5a7=_0x1a9448;
else if(!_0x1fb5a7)return _0x3493f3;
return 0x1===_0x44df43&&(_0x45c52a=_0x1fb5a7,_0x1fb5a7=function(_0x45199f){
return _0x439d29()['off'](_0x45199f),_0x45c52a['apply'](this,arguments);

},_0x1fb5a7['guid']=_0x45c52a['guid']||(_0x45c52a['guid']=_0x439d29['guid']++)),_0x3493f3['each'](function(){
_0x439d29['event']['add'](this,_0x286059,_0x1fb5a7,_0x10f4e5,_0x2663a5);

});

}function _0x43d425(_0x152ff6,_0x1aa500){
return _0x3d966a(_0x152ff6,'table')&&_0x3d966a(0xb!==_0x1aa500['nodeType']?_0x1aa500:_0x1aa500['firstChild'],'tr')?_0x439d29('>tbody',_0x152ff6)[0x0]||_0x152ff6:_0x152ff6;

}function _0x14c420(_0x58c203){
return _0x58c203['type']=(null!==_0x58c203['getAttribute']('type'))+'/'+_0x58c203['type'],_0x58c203;

}function _0x4092c5(_0x5e3d43){
var _0x114c0d=_0x49a1bc['exec'](_0x5e3d43['type']);
return _0x114c0d?_0x5e3d43['type']=_0x114c0d[0x1]:_0x5e3d43['removeAttribute']('type'),_0x5e3d43;

}function _0x3ab36d(_0x187b4b,_0x487d64){
var _0x258938,_0x41c32a,_0xe19bfc,_0x9b4132,_0x3ae184,_0x18d348;
if(0x1===_0x487d64['nodeType']){
if(_0x2fbbc3['hasData'](_0x187b4b)&&(_0x258938=_0x2fbbc3['access'](_0x187b4b),_0x41c32a=_0x2fbbc3['set'](_0x487d64,_0x258938),_0x18d348=_0x258938['events']))for(_0xe19bfc in(delete _0x41c32a['handle'],_0x41c32a['events']={

},_0x18d348)){
_0x258938=0x0;
for(_0x41c32a=_0x18d348[_0xe19bfc]['length'];
_0x258938<_0x41c32a;
_0x258938++)_0x439d29['event']['add'](_0x487d64,_0xe19bfc,_0x18d348[_0xe19bfc][_0x258938]);

}_0xaa152f['hasData'](_0x187b4b)&&(_0x9b4132=_0xaa152f['access'](_0x187b4b),_0x3ae184=_0x439d29['extend']({

},_0x9b4132),_0xaa152f['set'](_0x487d64,_0x3ae184));

}
}function _0x836898(_0x4ee48a,_0x2ac3ab,_0x447d70,_0x4590e4){
_0x2ac3ab=_0x47465e['apply']([],_0x2ac3ab);
var _0x3c691a,_0x4c9944,_0x319c55,_0xced74e,_0x2b0934=0x0,_0x42186f=_0x4ee48a['length'],_0x261ce8=_0x42186f-0x1,_0x4213b4=_0x2ac3ab[0x0],_0x4c98cf=_0x439d29['isFunction'](_0x4213b4);
if(_0x4c98cf||0x1<_0x42186f&&'string'==typeof _0x4213b4&&!_0x301145['checkClone']&&_0x7cb4a3['test'](_0x4213b4))return _0x4ee48a['each'](function(_0x4aaa5f){
var _0x234a20=_0x4ee48a['eq'](_0x4aaa5f);
_0x4c98cf&&(_0x2ac3ab[0x0]=_0x4213b4['call'](this,_0x4aaa5f,_0x234a20['html']()));
_0x836898(_0x234a20,_0x2ac3ab,_0x447d70,_0x4590e4);

});
if(_0x42186f&&(_0x3c691a=_0x48c26d(_0x2ac3ab,_0x4ee48a[0x0]['ownerDocument'],!0x1,_0x4ee48a,_0x4590e4),_0x4c9944=_0x3c691a['firstChild'],0x1===_0x3c691a['childNodes']['length']&&(_0x3c691a=_0x4c9944),_0x4c9944||_0x4590e4)){
_0x4c9944=_0x439d29['map'](_0x2c03a7(_0x3c691a,'script'),_0x14c420);
for(_0x319c55=_0x4c9944['length'];
_0x2b0934<_0x42186f;
_0x2b0934++)_0xced74e=_0x3c691a,_0x2b0934!==_0x261ce8&&(_0xced74e=_0x439d29['clone'](_0xced74e,!0x0,!0x0),_0x319c55&&_0x439d29['merge'](_0x4c9944,_0x2c03a7(_0xced74e,'script'))),_0x447d70['call'](_0x4ee48a[_0x2b0934],_0xced74e,_0x2b0934);
if(_0x319c55){
_0x3c691a=_0x4c9944[_0x4c9944['length']-0x1]['ownerDocument'];
_0x439d29['map'](_0x4c9944,_0x4092c5);
for(_0x2b0934=0x0;
_0x2b0934<_0x319c55;
_0x2b0934++)_0xced74e=_0x4c9944[_0x2b0934],_0x44552a['test'](_0xced74e['type']||'')&&!_0x2fbbc3['access'](_0xced74e,'globalEval')&&_0x439d29['contains'](_0x3c691a,_0xced74e)&&(_0xced74e['src']?_0x439d29['_evalUrl']&&_0x439d29['_evalUrl'](_0xced74e['src']):_0xa8fd11(_0xced74e['textContent']['replace'](_0x466446,''),_0x3c691a));

}
}return _0x4ee48a;

}function _0x6f4172(_0x1a92b5,_0x1f900b,_0x4b718b){
for(var _0x545045=_0x1f900b?_0x439d29['filter'](_0x1f900b,_0x1a92b5):_0x1a92b5,_0x3af18e=0x0;
null!=(_0x1f900b=_0x545045[_0x3af18e]);
_0x3af18e++)_0x4b718b||0x1!==_0x1f900b['nodeType']||_0x439d29['cleanData'](_0x2c03a7(_0x1f900b)),_0x1f900b['parentNode']&&(_0x4b718b&&_0x439d29['contains'](_0x1f900b['ownerDocument'],_0x1f900b)&&_0x4a28c8(_0x2c03a7(_0x1f900b,'script')),_0x1f900b['parentNode']['removeChild'](_0x1f900b));
return _0x1a92b5;

}function _0xe7e718(_0x4ea63f,_0x668c59,_0x442a64){
var _0x4393fc,_0x5bacc6,_0x205fde,_0xcc92a5,_0xa40617=_0x4ea63f['style'];
return _0x442a64=_0x442a64||_0x2349c1(_0x4ea63f),_0x442a64&&(_0xcc92a5=_0x442a64['getPropertyValue'](_0x668c59)||_0x442a64[_0x668c59],''!==_0xcc92a5||_0x439d29['contains'](_0x4ea63f['ownerDocument'],_0x4ea63f)||(_0xcc92a5=_0x439d29['style'](_0x4ea63f,_0x668c59)),!_0x301145['pixelMarginRight']()&&_0x6c051['test'](_0xcc92a5)&&_0x22d6df['test'](_0x668c59)&&(_0x4393fc=_0xa40617['width'],_0x5bacc6=_0xa40617['minWidth'],_0x205fde=_0xa40617['maxWidth'],_0xa40617['minWidth']=_0xa40617['maxWidth']=_0xa40617['width']=_0xcc92a5,_0xcc92a5=_0x442a64['width'],_0xa40617['width']=_0x4393fc,_0xa40617['minWidth']=_0x5bacc6,_0xa40617['maxWidth']=_0x205fde)),void 0x0!==_0xcc92a5?_0xcc92a5+'':_0xcc92a5;

}function _0x34f13e(_0x322cc4,_0x33b6c3){
return{
'get':function(){
return _0x322cc4()?void delete this['get']:(this['get']=_0x33b6c3)['apply'](this,arguments);

}
};

}function _0x4cd73b(_0x40084e){
var _0x39027a=_0x439d29['cssProps'][_0x40084e];
if(!_0x39027a){
var _0x39027a=_0x439d29['cssProps'],_0xbfdc90;
_0x4aab25:if(_0xbfdc90=_0x40084e,!(_0xbfdc90 in _0x49f88a)){
for(var _0x2cc31b=_0xbfdc90[0x0]['toUpperCase']()+_0xbfdc90['slice'](0x1),_0xc73e2a=_0x31d31c['length'];
_0xc73e2a--;
)if(_0xbfdc90=_0x31d31c[_0xc73e2a]+_0x2cc31b,_0xbfdc90 in _0x49f88a)break _0x4aab25;
_0xbfdc90=void 0x0;

}_0x39027a=_0x39027a[_0x40084e]=_0xbfdc90||_0x40084e;

}return _0x39027a;

}function _0x54f9a6(_0x2d233b,_0x79aa44,_0x641c18){
return(_0x2d233b=_0x5c3f45['exec'](_0x79aa44))?Math['max'](0x0,_0x2d233b[0x2]-(_0x641c18||0x0))+(_0x2d233b[0x3]||'px'):_0x79aa44;

}function _0x2f3bc7(_0x181b6e,_0x581244,_0x6d4daa,_0x5972b9,_0x573e62){
var _0x1d3206=0x0;
for(_0x581244=_0x6d4daa===(_0x5972b9?'border':'content')?0x4:'width'===_0x581244?0x1:0x0;
0x4>_0x581244;
_0x581244+=0x2)'margin'===_0x6d4daa&&(_0x1d3206+=_0x439d29['css'](_0x181b6e,_0x6d4daa+_0x4e8dcc[_0x581244],!0x0,_0x573e62)),_0x5972b9?('content'===_0x6d4daa&&(_0x1d3206-=_0x439d29['css'](_0x181b6e,'padding'+_0x4e8dcc[_0x581244],!0x0,_0x573e62)),'margin'!==_0x6d4daa&&(_0x1d3206-=_0x439d29['css'](_0x181b6e,'border'+_0x4e8dcc[_0x581244]+'Width',!0x0,_0x573e62))):(_0x1d3206+=_0x439d29['css'](_0x181b6e,'padding'+_0x4e8dcc[_0x581244],!0x0,_0x573e62),'padding'!==_0x6d4daa&&(_0x1d3206+=_0x439d29['css'](_0x181b6e,'border'+_0x4e8dcc[_0x581244]+'Width',!0x0,_0x573e62)));
return _0x1d3206;

}function _0x4de6c8(_0x2f413f,_0x3def0b,_0x266faa){
var _0x482efe,_0x15aa6c=_0x2349c1(_0x2f413f),_0x29b1b4=_0xe7e718(_0x2f413f,_0x3def0b,_0x15aa6c),_0x1553c4='border-box'===_0x439d29['css'](_0x2f413f,'boxSizing',!0x1,_0x15aa6c);
return _0x6c051['test'](_0x29b1b4)?_0x29b1b4:(_0x482efe=_0x1553c4&&(_0x301145['boxSizingReliable']()||_0x29b1b4===_0x2f413f['style'][_0x3def0b]),'auto'===_0x29b1b4&&(_0x29b1b4=_0x2f413f['offset'+_0x3def0b[0x0]['toUpperCase']()+_0x3def0b['slice'](0x1)]),_0x29b1b4=parseFloat(_0x29b1b4)||0x0,_0x29b1b4+_0x2f3bc7(_0x2f413f,_0x3def0b,_0x266faa||(_0x1553c4?'border':'content'),_0x482efe,_0x15aa6c)+'px');

}function _0x2da38f(_0x39c96b,_0x4c2aff,_0xcebb47,_0x512d7a,_0x545c0b){
return new _0x2da38f['prototype']['init'](_0x39c96b,_0x4c2aff,_0xcebb47,_0x512d7a,_0x545c0b);

}function _0x56060b(){
_0x2d8c10&&(!0x1===_0x53d7da['hidden']&&_0x14076a['requestAnimationFrame']?_0x14076a['requestAnimationFrame'](_0x56060b):_0x14076a['setTimeout'](_0x56060b,_0x439d29['fx']['interval']),_0x439d29['fx']['tick']());

}function _0x27fdc7(){
return _0x14076a['setTimeout'](function(){
_0x438237=void 0x0;

}),_0x438237=_0x439d29['now']();

}function _0x33b076(_0x4b7065,_0x3a1511){
var _0x486427,_0x119c60=0x0,_0x2b5ac0={
'height':_0x4b7065
};
for(_0x3a1511=_0x3a1511?0x1:0x0;
0x4>_0x119c60;
_0x119c60+=0x2-_0x3a1511)_0x486427=_0x4e8dcc[_0x119c60],_0x2b5ac0['margin'+_0x486427]=_0x2b5ac0['padding'+_0x486427]=_0x4b7065;
return _0x3a1511&&(_0x2b5ac0['opacity']=_0x2b5ac0['width']=_0x4b7065),_0x2b5ac0;

}function _0x1e5e05(_0x448d19,_0x5b639b,_0x4888c2){
for(var _0x5a8a59,_0x11fd19=(_0x5d9147['tweeners'][_0x5b639b]||[])['concat'](_0x5d9147['tweeners']['*']),_0x20f396=0x0,_0xb391b2=_0x11fd19['length'];
_0x20f396<_0xb391b2;
_0x20f396++)if(_0x5a8a59=_0x11fd19[_0x20f396]['call'](_0x4888c2,_0x5b639b,_0x448d19))return _0x5a8a59;

}function _0x5d9147(_0x309cf6,_0x3dc12e,_0x4c5b59){
var _0x2e3569,_0x2ae1da,_0x4fbc03=0x0,_0x40803f=_0x5d9147['prefilters']['length'],_0xe9eebe=_0x439d29['Deferred']()['always'](function(){
delete _0x1c7486['elem'];

}),_0x1c7486=function(){
if(_0x2ae1da)return!0x1;
for(var _0x2f25ee=_0x438237||_0x27fdc7(),_0x2f25ee=Math['max'](0x0,_0x252c14['startTime']+_0x252c14['duration']-_0x2f25ee),_0x4e6c21=0x1-(_0x2f25ee/_0x252c14['duration']||0x0),_0x532dd9=0x0,_0x251885=_0x252c14['tweens']['length'];
_0x532dd9<_0x251885;
_0x532dd9++)_0x252c14['tweens'][_0x532dd9]['run'](_0x4e6c21);
return _0xe9eebe['notifyWith'](_0x309cf6,[_0x252c14,_0x4e6c21,_0x2f25ee]),0x1>_0x4e6c21&&_0x251885?_0x2f25ee:(_0x251885||_0xe9eebe['notifyWith'](_0x309cf6,[_0x252c14,0x1,0x0]),_0xe9eebe['resolveWith'](_0x309cf6,[_0x252c14]),!0x1);

},_0x252c14=_0xe9eebe['promise']({
'elem':_0x309cf6,'props':_0x439d29['extend']({

},_0x3dc12e),'opts':_0x439d29['extend'](!0x0,{
'specialEasing':{

},'easing':_0x439d29['easing']['_default']
},_0x4c5b59),'originalProperties':_0x3dc12e,'originalOptions':_0x4c5b59,'startTime':_0x438237||_0x27fdc7(),'duration':_0x4c5b59['duration'],'tweens':[],'createTween':function(_0x5eb365,_0x2b03eb){
var _0x3b834d=_0x439d29['Tween'](_0x309cf6,_0x252c14['opts'],_0x5eb365,_0x2b03eb,_0x252c14['opts']['specialEasing'][_0x5eb365]||_0x252c14['opts']['easing']);
return _0x252c14['tweens']['push'](_0x3b834d),_0x3b834d;

},'stop':function(_0xbc984c){
var _0x477a39=0x0,_0x405443=_0xbc984c?_0x252c14['tweens']['length']:0x0;
if(_0x2ae1da)return this;
for(_0x2ae1da=!0x0;
_0x477a39<_0x405443;
_0x477a39++)_0x252c14['tweens'][_0x477a39]['run'](0x1);
return _0xbc984c?(_0xe9eebe['notifyWith'](_0x309cf6,[_0x252c14,0x1,0x0]),_0xe9eebe['resolveWith'](_0x309cf6,[_0x252c14,_0xbc984c])):_0xe9eebe['rejectWith'](_0x309cf6,[_0x252c14,_0xbc984c]),this;

}
});
_0x3dc12e=_0x252c14['props'];
_0x4c5b59=_0x252c14['opts']['specialEasing'];
var _0x37a5ef,_0x38d63b,_0x1ce1ce,_0x3069f7;
for(_0x2e3569 in _0x3dc12e)if(_0x37a5ef=_0x439d29['camelCase'](_0x2e3569),_0x38d63b=_0x4c5b59[_0x37a5ef],_0x1ce1ce=_0x3dc12e[_0x2e3569],Array['isArray'](_0x1ce1ce)&&(_0x38d63b=_0x1ce1ce[0x1],_0x1ce1ce=_0x3dc12e[_0x2e3569]=_0x1ce1ce[0x0]),_0x2e3569!==_0x37a5ef&&(_0x3dc12e[_0x37a5ef]=_0x1ce1ce,delete _0x3dc12e[_0x2e3569]),_0x3069f7=_0x439d29['cssHooks'][_0x37a5ef],_0x3069f7&&'expand'in _0x3069f7)for(_0x2e3569 in(_0x1ce1ce=_0x3069f7['expand'](_0x1ce1ce),delete _0x3dc12e[_0x37a5ef],_0x1ce1ce))_0x2e3569 in _0x3dc12e||(_0x3dc12e[_0x2e3569]=_0x1ce1ce[_0x2e3569],_0x4c5b59[_0x2e3569]=_0x38d63b);
else _0x4c5b59[_0x37a5ef]=_0x38d63b;
for(;
_0x4fbc03<_0x40803f;
_0x4fbc03++)if(_0x2e3569=_0x5d9147['prefilters'][_0x4fbc03]['call'](_0x252c14,_0x309cf6,_0x3dc12e,_0x252c14['opts']))return _0x439d29['isFunction'](_0x2e3569['stop'])&&(_0x439d29['_queueHooks'](_0x252c14['elem'],_0x252c14['opts']['queue'])['stop']=_0x439d29['proxy'](_0x2e3569['stop'],_0x2e3569)),_0x2e3569;
return _0x439d29['map'](_0x3dc12e,_0x1e5e05,_0x252c14),_0x439d29['isFunction'](_0x252c14['opts']['start'])&&_0x252c14['opts']['start']['call'](_0x309cf6,_0x252c14),_0x252c14['progress'](_0x252c14['opts']['progress'])['done'](_0x252c14['opts']['done'],_0x252c14['opts']['complete'])['fail'](_0x252c14['opts']['fail'])['always'](_0x252c14['opts']['always']),_0x439d29['fx']['timer'](_0x439d29['extend'](_0x1c7486,{
'elem':_0x309cf6,'anim':_0x252c14,'queue':_0x252c14['opts']['queue']
})),_0x252c14;

}function _0x4f954e(_0x4eb32b){
return(_0x4eb32b['match'](_0x4a8bfa)||[])['join']('\x20');

}function _0x55402a(_0x36f94f){
return _0x36f94f['getAttribute']&&_0x36f94f['getAttribute']('class')||'';

}function _0x6ba4be(_0xc764f3,_0x2609f1,_0x3abb05,_0x4571a5){
var _0x39b22a;
if(Array['isArray'](_0x2609f1))_0x439d29['each'](_0x2609f1,function(_0xc9b6fe,_0x1d7260){
_0x3abb05||_0x13e9b9['test'](_0xc764f3)?_0x4571a5(_0xc764f3,_0x1d7260):_0x6ba4be(_0xc764f3+'['+('object'==typeof _0x1d7260&&null!=_0x1d7260?_0xc9b6fe:'')+']',_0x1d7260,_0x3abb05,_0x4571a5);

});
else if(_0x3abb05||'object'!==_0x439d29['type'](_0x2609f1))_0x4571a5(_0xc764f3,_0x2609f1);
else for(_0x39b22a in _0x2609f1)_0x6ba4be(_0xc764f3+'['+_0x39b22a+']',_0x2609f1[_0x39b22a],_0x3abb05,_0x4571a5);

}function _0x2c88de(_0x3ab5fe){
return function(_0x3ccd5d,_0x37ad30){
'string'!=typeof _0x3ccd5d&&(_0x37ad30=_0x3ccd5d,_0x3ccd5d='*');
var _0x355343,_0x1766da=0x0,_0x297513=_0x3ccd5d['toLowerCase']()['match'](_0x4a8bfa)||[];
if(_0x439d29['isFunction'](_0x37ad30))for(;
_0x355343=_0x297513[_0x1766da++];
)'+'===_0x355343[0x0]?(_0x355343=_0x355343['slice'](0x1)||'*',(_0x3ab5fe[_0x355343]=_0x3ab5fe[_0x355343]||[])['unshift'](_0x37ad30)):(_0x3ab5fe[_0x355343]=_0x3ab5fe[_0x355343]||[])['push'](_0x37ad30);

};

}function _0x132a06(_0x1b1b63,_0x58349a,_0x36806b,_0x3371d6){
function _0x5ad5b5(_0x2aa655){
var _0x53c21f;
return _0x26614a[_0x2aa655]=!0x0,_0x439d29['each'](_0x1b1b63[_0x2aa655]||[],function(_0x17a4b1,_0x3088b0){
var _0x1f99dd=_0x3088b0(_0x58349a,_0x36806b,_0x3371d6);
return'string'!=typeof _0x1f99dd||_0x54076a||_0x26614a[_0x1f99dd]?_0x54076a?!(_0x53c21f=_0x1f99dd):void 0x0:(_0x58349a['dataTypes']['unshift'](_0x1f99dd),_0x5ad5b5(_0x1f99dd),!0x1);

}),_0x53c21f;

}var _0x26614a={

},_0x54076a=_0x1b1b63===_0x6f4f2e;
return _0x5ad5b5(_0x58349a['dataTypes'][0x0])||!_0x26614a['*']&&_0x5ad5b5('*');

}function _0x2d6beb(_0x2630b3,_0x31856a){
var _0x29c5ba,_0x5c7f83,_0x36dfb4=_0x439d29['ajaxSettings']['flatOptions']||{

};
for(_0x29c5ba in _0x31856a)void 0x0!==_0x31856a[_0x29c5ba]&&((_0x36dfb4[_0x29c5ba]?_0x2630b3:_0x5c7f83||(_0x5c7f83={

}))[_0x29c5ba]=_0x31856a[_0x29c5ba]);
return _0x5c7f83&&_0x439d29['extend'](!0x0,_0x2630b3,_0x5c7f83),_0x2630b3;

}var _0x4d9bf5=[],_0x53d7da=_0x14076a['document'],_0x3995de=Object['getPrototypeOf'],_0x423bf3=_0x4d9bf5['slice'],_0x47465e=_0x4d9bf5['concat'],_0x42ba4a=_0x4d9bf5['push'],_0x4a1bb5=_0x4d9bf5['indexOf'],_0x2c0c38={

},_0x5098a0=_0x2c0c38['toString'],_0x1fba71=_0x2c0c38['hasOwnProperty'],_0x1e124a=_0x1fba71['toString'],_0x4d4240=_0x1e124a['call'](Object),_0x301145={

},_0x439d29=function(_0x40a5ef,_0x632b96){
return new _0x439d29['fn']['init'](_0x40a5ef,_0x632b96);

},_0x433de6=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1a9c93=/^-ms-/,_0x2c5407=/-([a-z])/g,_0x133d3f=function(_0x317c71,_0x26a037){
return _0x26a037['toUpperCase']();

};
_0x439d29['fn']=_0x439d29['prototype']={
'jquery':'3.2.1','constructor':_0x439d29,'length':0x0,'toArray':function(){
return _0x423bf3['call'](this);

},'get':function(_0x1635d3){
return null==_0x1635d3?_0x423bf3['call'](this):0x0>_0x1635d3?this[_0x1635d3+this['length']]:this[_0x1635d3];

},'pushStack':function(_0x5a11d8){
_0x5a11d8=_0x439d29['merge'](this['constructor'](),_0x5a11d8);
return _0x5a11d8['prevObject']=this,_0x5a11d8;

},'each':function(_0x1c6cc3){
return _0x439d29['each'](this,_0x1c6cc3);

},'map':function(_0x81e827){
return this['pushStack'](_0x439d29['map'](this,function(_0x5a9135,_0x499641){
return _0x81e827['call'](_0x5a9135,_0x499641,_0x5a9135);

}));

},'slice':function(){
return this['pushStack'](_0x423bf3['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x4190d9){
var _0xa75097=this['length'];
_0x4190d9=+_0x4190d9+(0x0>_0x4190d9?_0xa75097:0x0);
return this['pushStack'](0x0<=_0x4190d9&&_0x4190d9<_0xa75097?[this[_0x4190d9]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x42ba4a,'sort':_0x4d9bf5['sort'],'splice':_0x4d9bf5['splice']
};
_0x439d29['extend']=_0x439d29['fn']['extend']=function(){
var _0x3a00a6,_0x54088a,_0x30a3b1,_0x3117b4,_0x4e906b,_0x5ad28a,_0x3ac9e6=arguments[0x0]||{

},_0x550ca6=0x1,_0x1ccfc9=arguments['length'],_0x1311d7=!0x1;
'boolean'==typeof _0x3ac9e6&&(_0x1311d7=_0x3ac9e6,_0x3ac9e6=arguments[_0x550ca6]||{

},_0x550ca6++);
'object'==typeof _0x3ac9e6||_0x439d29['isFunction'](_0x3ac9e6)||(_0x3ac9e6={

});
for(_0x550ca6===_0x1ccfc9&&(_0x3ac9e6=this,_0x550ca6--);
_0x550ca6<_0x1ccfc9;
_0x550ca6++)if(null!=(_0x3a00a6=arguments[_0x550ca6]))for(_0x54088a in _0x3a00a6)_0x30a3b1=_0x3ac9e6[_0x54088a],_0x3117b4=_0x3a00a6[_0x54088a],_0x3ac9e6!==_0x3117b4&&(_0x1311d7&&_0x3117b4&&(_0x439d29['isPlainObject'](_0x3117b4)||(_0x4e906b=Array['isArray'](_0x3117b4)))?(_0x4e906b?(_0x4e906b=!0x1,_0x5ad28a=_0x30a3b1&&Array['isArray'](_0x30a3b1)?_0x30a3b1:[]):_0x5ad28a=_0x30a3b1&&_0x439d29['isPlainObject'](_0x30a3b1)?_0x30a3b1:{

},_0x3ac9e6[_0x54088a]=_0x439d29['extend'](_0x1311d7,_0x5ad28a,_0x3117b4)):void 0x0!==_0x3117b4&&(_0x3ac9e6[_0x54088a]=_0x3117b4));
return _0x3ac9e6;

};
_0x439d29['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x206c95){
throw Error(_0x206c95);

},'noop':function(){

},'isFunction':function(_0x3780cd){
return'function'===_0x439d29['type'](_0x3780cd);

},'isWindow':function(_0x2d8b61){
return null!=_0x2d8b61&&_0x2d8b61===_0x2d8b61['window'];

},'isNumeric':function(_0x4cb57a){
var _0x536219=_0x439d29['type'](_0x4cb57a);
return('number'===_0x536219||'string'===_0x536219)&&!isNaN(_0x4cb57a-parseFloat(_0x4cb57a));

},'isPlainObject':function(_0x10d0ae){
var _0x1adfeb,_0x27c162;
return!(!_0x10d0ae||'[object\x20Object]'!==_0x5098a0['call'](_0x10d0ae))&&(!(_0x1adfeb=_0x3995de(_0x10d0ae))||(_0x27c162=_0x1fba71['call'](_0x1adfeb,'constructor')&&_0x1adfeb['constructor'],'function'==typeof _0x27c162&&_0x1e124a['call'](_0x27c162)===_0x4d4240));

},'isEmptyObject':function(_0x61a9d1){
for(var _0x2f1c49 in _0x61a9d1)return!0x1;
return!0x0;

},'type':function(_0xce0877){
return null==_0xce0877?_0xce0877+'':'object'==typeof _0xce0877||'function'==typeof _0xce0877?_0x2c0c38[_0x5098a0['call'](_0xce0877)]||'object':typeof _0xce0877;

},'globalEval':function(_0xa3a22e){
_0xa8fd11(_0xa3a22e);

},'camelCase':function(_0xdf38cc){
return _0xdf38cc['replace'](_0x1a9c93,'ms-')['replace'](_0x2c5407,_0x133d3f);

},'each':function(_0x1c860d,_0x15ad2e){
var _0x2ef165,_0x4329ff=0x0;
if(_0x4e4a78(_0x1c860d))for(_0x2ef165=_0x1c860d['length'];
_0x4329ff<_0x2ef165&&!0x1!==_0x15ad2e['call'](_0x1c860d[_0x4329ff],_0x4329ff,_0x1c860d[_0x4329ff]);
_0x4329ff++);
else for(_0x4329ff in _0x1c860d)if(!0x1===_0x15ad2e['call'](_0x1c860d[_0x4329ff],_0x4329ff,_0x1c860d[_0x4329ff]))break;
return _0x1c860d;

},'trim':function(_0x4cedb5){
return null==_0x4cedb5?'':(_0x4cedb5+'')['replace'](_0x433de6,'');

},'makeArray':function(_0x2721b0,_0x41ad2f){
var _0x5a6f03=_0x41ad2f||[];
return null!=_0x2721b0&&(_0x4e4a78(Object(_0x2721b0))?_0x439d29['merge'](_0x5a6f03,'string'==typeof _0x2721b0?[_0x2721b0]:_0x2721b0):_0x42ba4a['call'](_0x5a6f03,_0x2721b0)),_0x5a6f03;

},'inArray':function(_0x26c60b,_0x41dadc,_0x3261cb){
return null==_0x41dadc?-0x1:_0x4a1bb5['call'](_0x41dadc,_0x26c60b,_0x3261cb);

},'merge':function(_0x41c5f4,_0x33593f){
for(var _0x248cac=+_0x33593f['length'],_0x59c73e=0x0,_0x139123=_0x41c5f4['length'];
_0x59c73e<_0x248cac;
_0x59c73e++)_0x41c5f4[_0x139123++]=_0x33593f[_0x59c73e];
return _0x41c5f4['length']=_0x139123,_0x41c5f4;

},'grep':function(_0xb0c32a,_0x136fa5,_0x47dc67){
for(var _0x24a4cd=[],_0x48bb95=0x0,_0x42d8d4=_0xb0c32a['length'],_0x45a14e=!_0x47dc67;
_0x48bb95<_0x42d8d4;
_0x48bb95++)_0x47dc67=!_0x136fa5(_0xb0c32a[_0x48bb95],_0x48bb95),_0x47dc67!==_0x45a14e&&_0x24a4cd['push'](_0xb0c32a[_0x48bb95]);
return _0x24a4cd;

},'map':function(_0x2f7f51,_0x33d9e6,_0x154ca2){
var _0x229011,_0x135e3a,_0x27909e=0x0,_0x1acc89=[];
if(_0x4e4a78(_0x2f7f51))for(_0x229011=_0x2f7f51['length'];
_0x27909e<_0x229011;
_0x27909e++)_0x135e3a=_0x33d9e6(_0x2f7f51[_0x27909e],_0x27909e,_0x154ca2),null!=_0x135e3a&&_0x1acc89['push'](_0x135e3a);
else for(_0x27909e in _0x2f7f51)_0x135e3a=_0x33d9e6(_0x2f7f51[_0x27909e],_0x27909e,_0x154ca2),null!=_0x135e3a&&_0x1acc89['push'](_0x135e3a);
return _0x47465e['apply']([],_0x1acc89);

},'guid':0x1,'proxy':function(_0x15e072,_0xfd2659){
var _0xb0de9d,_0x3918f1,_0x4cefe4;
if('string'==typeof _0xfd2659&&(_0xb0de9d=_0x15e072[_0xfd2659],_0xfd2659=_0x15e072,_0x15e072=_0xb0de9d),_0x439d29['isFunction'](_0x15e072))return _0x3918f1=_0x423bf3['call'](arguments,0x2),_0x4cefe4=function(){
return _0x15e072['apply'](_0xfd2659||this,_0x3918f1['concat'](_0x423bf3['call'](arguments)));

},_0x4cefe4['guid']=_0x15e072['guid']=_0x15e072['guid']||_0x439d29['guid']++,_0x4cefe4;

},'now':Date['now'],'support':_0x301145
});
'function'==typeof Symbol&&(_0x439d29['fn'][Symbol['iterator']]=_0x4d9bf5[Symbol['iterator']]);
_0x439d29['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x1c3fdb,_0x355a89){
_0x2c0c38['[object\x20'+_0x355a89+']']=_0x355a89['toLowerCase']();

});
var _0x3ddd4c,_0x25dd06=_0x14076a,_0x4644e4=function(_0x2ac123,_0x17227e,_0x3bf6a9,_0xbdc92f){
var _0x1607df,_0x5da05a,_0x453ddf,_0x2b86bb,_0x2b9c88,_0x4232da=_0x17227e&&_0x17227e['ownerDocument'],_0x566651=_0x17227e?_0x17227e['nodeType']:0x9;
if(_0x3bf6a9=_0x3bf6a9||[],'string'!=typeof _0x2ac123||!_0x2ac123||0x1!==_0x566651&&0x9!==_0x566651&&0xb!==_0x566651)return _0x3bf6a9;
if(!_0xbdc92f&&((_0x17227e?_0x17227e['ownerDocument']||_0x17227e:_0x44766b)!==_0x20029e&&_0x2ff97c(_0x17227e),_0x17227e=_0x17227e||_0x20029e,_0x3fe6d9)){
if(0xb!==_0x566651&&(_0x2b86bb=_0x2f03e3['exec'](_0x2ac123)))if(_0x1607df=_0x2b86bb[0x1])if(0x9===_0x566651){
if(!(_0x5da05a=_0x17227e['getElementById'](_0x1607df)))return _0x3bf6a9;
if(_0x5da05a['id']===_0x1607df)return _0x3bf6a9['push'](_0x5da05a),_0x3bf6a9;

}else{
if(_0x4232da&&(_0x5da05a=_0x4232da['getElementById'](_0x1607df))&&_0xbdb549(_0x17227e,_0x5da05a)&&_0x5da05a['id']===_0x1607df)return _0x3bf6a9['push'](_0x5da05a),_0x3bf6a9;

}else{
if(_0x2b86bb[0x2])return _0x532dd0['apply'](_0x3bf6a9,_0x17227e['getElementsByTagName'](_0x2ac123)),_0x3bf6a9;
if((_0x1607df=_0x2b86bb[0x3])&&_0x3f4ed5['getElementsByClassName']&&_0x17227e['getElementsByClassName'])return _0x532dd0['apply'](_0x3bf6a9,_0x17227e['getElementsByClassName'](_0x1607df)),_0x3bf6a9;

}if(_0x3f4ed5['qsa']&&!_0x549ed4[_0x2ac123+'\x20']&&(!_0x7dccbf||!_0x7dccbf['test'](_0x2ac123))){
if(0x1!==_0x566651)_0x4232da=_0x17227e,_0x2b9c88=_0x2ac123;
else if('object'!==_0x17227e['nodeName']['toLowerCase']()){
(_0x453ddf=_0x17227e['getAttribute']('id'))?_0x453ddf=_0x453ddf['replace'](_0x6a2b56,_0x22f91c):_0x17227e['setAttribute']('id',_0x453ddf=_0x3b1bf2);
_0x5da05a=_0x1d4749(_0x2ac123);
for(_0x1607df=_0x5da05a['length'];
_0x1607df--;
)_0x5da05a[_0x1607df]='#'+_0x453ddf+'\x20'+_0x458737(_0x5da05a[_0x1607df]);
_0x2b9c88=_0x5da05a['join'](',');
_0x4232da=_0x13604e['test'](_0x2ac123)&&_0x1245a6(_0x17227e['parentNode'])||_0x17227e;

}if(_0x2b9c88)try{
return _0x532dd0['apply'](_0x3bf6a9,_0x4232da['querySelectorAll'](_0x2b9c88)),_0x3bf6a9;

}catch(_0x29cf3d){

}finally{
_0x453ddf===_0x3b1bf2&&_0x17227e['removeAttribute']('id');

}
}
}return _0x1fbb76(_0x2ac123['replace'](_0x4dc688,'$1'),_0x17227e,_0x3bf6a9,_0xbdc92f);

},_0xc35ff7=function(){
function _0x226693(_0xd44ef6,_0xc5ca9e){
return _0xe69b71['push'](_0xd44ef6+'\x20')>_0x9a51a3['cacheLength']&&delete _0x226693[_0xe69b71['shift']()],_0x226693[_0xd44ef6+'\x20']=_0xc5ca9e;

}var _0xe69b71=[];
return _0x226693;

},_0xc1a445=function(_0x21d0dd){
return _0x21d0dd[_0x3b1bf2]=!0x0,_0x21d0dd;

},_0x3dd1b4=function(_0x59ac56){
var _0x43f13d=_0x20029e['createElement']('fieldset');
try{
return!!_0x59ac56(_0x43f13d);

}catch(_0x18345c){
return!0x1;

}finally{
_0x43f13d['parentNode']&&_0x43f13d['parentNode']['removeChild'](_0x43f13d);

}
},_0x147c2f=function(_0x3b0e7f,_0x2c1360){
for(var _0x562dfe=_0x3b0e7f['split']('|'),_0x2eb5f9=_0x562dfe['length'];
_0x2eb5f9--;
)_0x9a51a3['attrHandle'][_0x562dfe[_0x2eb5f9]]=_0x2c1360;

},_0x48b237=function(_0x58f63c,_0x25cb5c){
var _0x34f32f=_0x25cb5c&&_0x58f63c,_0x15ade6=_0x34f32f&&0x1===_0x58f63c['nodeType']&&0x1===_0x25cb5c['nodeType']&&_0x58f63c['sourceIndex']-_0x25cb5c['sourceIndex'];
if(_0x15ade6)return _0x15ade6;
if(_0x34f32f)for(;
_0x34f32f=_0x34f32f['nextSibling'];
)if(_0x34f32f===_0x25cb5c)return-0x1;
return _0x58f63c?0x1:-0x1;

},_0xf898b4=function(_0x4e6c6a){
return function(_0x4eb4aa){
return'input'===_0x4eb4aa['nodeName']['toLowerCase']()&&_0x4eb4aa['type']===_0x4e6c6a;

};

},_0x465475=function(_0x3d738e){
return function(_0x49e792){
var _0x3d0cc1=_0x49e792['nodeName']['toLowerCase']();
return('input'===_0x3d0cc1||'button'===_0x3d0cc1)&&_0x49e792['type']===_0x3d738e;

};

},_0x59572b=function(_0x2cf5fb){
return function(_0xa5606f){
return'form'in _0xa5606f?_0xa5606f['parentNode']&&!0x1===_0xa5606f['disabled']?'label'in _0xa5606f?'label'in _0xa5606f['parentNode']?_0xa5606f['parentNode']['disabled']===_0x2cf5fb:_0xa5606f['disabled']===_0x2cf5fb:_0xa5606f['isDisabled']===_0x2cf5fb||_0xa5606f['isDisabled']!==!_0x2cf5fb&&_0xf3de12(_0xa5606f)===_0x2cf5fb:_0xa5606f['disabled']===_0x2cf5fb:'label'in _0xa5606f&&_0xa5606f['disabled']===_0x2cf5fb;

};

},_0x1080ec=function(_0x48bf66){
return _0xc1a445(function(_0x5445c7){
return _0x5445c7=+_0x5445c7,_0xc1a445(function(_0x25f448,_0x5d5949){
for(var _0x68cc02,_0x32313b=_0x48bf66([],_0x25f448['length'],_0x5445c7),_0x15d514=_0x32313b['length'];
_0x15d514--;
)_0x25f448[_0x68cc02=_0x32313b[_0x15d514]]&&(_0x25f448[_0x68cc02]=!(_0x5d5949[_0x68cc02]=_0x25f448[_0x68cc02]));

});

});

},_0x1245a6=function(_0x310aac){
return _0x310aac&&'undefined'!=typeof _0x310aac['getElementsByTagName']&&_0x310aac;

},_0x1aff01=function(){

},_0x458737=function(_0xbf2bec){
for(var _0x23540d=0x0,_0x4fd088=_0xbf2bec['length'],_0x918311='';
_0x23540d<_0x4fd088;
_0x23540d++)_0x918311+=_0xbf2bec[_0x23540d]['value'];
return _0x918311;

},_0x339697=function(_0x153cd7,_0x23776d,_0x10da91){
var _0x141d9c=_0x23776d['dir'],_0x2f7422=_0x23776d['next'],_0xdb0a0=_0x2f7422||_0x141d9c,_0x3c3507=_0x10da91&&'parentNode'===_0xdb0a0,_0x4e76d6=_0x27f6c6++;
return _0x23776d['first']?function(_0x46f485,_0x53a709,_0x1b66e5){
for(;
_0x46f485=_0x46f485[_0x141d9c];
)if(0x1===_0x46f485['nodeType']||_0x3c3507)return _0x153cd7(_0x46f485,_0x53a709,_0x1b66e5);
return!0x1;

}:function(_0x13829b,_0x13c83f,_0x4d7139){
var _0x1ada42,_0x1ea9ca,_0x2f11a0,_0xd88a6a=[_0x144875,_0x4e76d6];
if(_0x4d7139)for(;
_0x13829b=_0x13829b[_0x141d9c];
){
if((0x1===_0x13829b['nodeType']||_0x3c3507)&&_0x153cd7(_0x13829b,_0x13c83f,_0x4d7139))return!0x0;

}else for(;
_0x13829b=_0x13829b[_0x141d9c];
)if(0x1===_0x13829b['nodeType']||_0x3c3507)if(_0x2f11a0=_0x13829b[_0x3b1bf2]||(_0x13829b[_0x3b1bf2]={

}),_0x1ea9ca=_0x2f11a0[_0x13829b['uniqueID']]||(_0x2f11a0[_0x13829b['uniqueID']]={

}),_0x2f7422&&_0x2f7422===_0x13829b['nodeName']['toLowerCase']())_0x13829b=_0x13829b[_0x141d9c]||_0x13829b;
else{
if((_0x1ada42=_0x1ea9ca[_0xdb0a0])&&_0x1ada42[0x0]===_0x144875&&_0x1ada42[0x1]===_0x4e76d6)return _0xd88a6a[0x2]=_0x1ada42[0x2];
if(_0x1ea9ca[_0xdb0a0]=_0xd88a6a,_0xd88a6a[0x2]=_0x153cd7(_0x13829b,_0x13c83f,_0x4d7139))return!0x0;

}return!0x1;

};

},_0x48f906=function(_0x2516dc){
return 0x1<_0x2516dc['length']?function(_0x44bfdb,_0x4587f9,_0x10835e){
for(var _0x345ef9=_0x2516dc['length'];
_0x345ef9--;
)if(!_0x2516dc[_0x345ef9](_0x44bfdb,_0x4587f9,_0x10835e))return!0x1;
return!0x0;

}:_0x2516dc[0x0];

},_0x446dc0=function(_0x9686c3,_0x2594ad,_0x9ad9cd,_0x1eb621,_0x344483){
for(var _0x16a0cc,_0x3b89f5=[],_0x3f8971=0x0,_0x45d8d9=_0x9686c3['length'],_0x12a800=null!=_0x2594ad;
_0x3f8971<_0x45d8d9;
_0x3f8971++)(_0x16a0cc=_0x9686c3[_0x3f8971])&&(_0x9ad9cd&&!_0x9ad9cd(_0x16a0cc,_0x1eb621,_0x344483)||(_0x3b89f5['push'](_0x16a0cc),_0x12a800&&_0x2594ad['push'](_0x3f8971)));
return _0x3b89f5;

},_0x51a4dd=function(_0xab92bd,_0x27a0a4,_0x434767,_0x5a2acc,_0x1386ac,_0x56d9f8){
return _0x5a2acc&&!_0x5a2acc[_0x3b1bf2]&&(_0x5a2acc=_0x51a4dd(_0x5a2acc)),_0x1386ac&&!_0x1386ac[_0x3b1bf2]&&(_0x1386ac=_0x51a4dd(_0x1386ac,_0x56d9f8)),_0xc1a445(function(_0x538222,_0x500a05,_0xafbb8,_0x50d1b6){
var _0x5c20f9,_0x934aeb,_0x398335=[],_0x424ce7=[],_0xedb82=_0x500a05['length'],_0x13b310;
if(!(_0x13b310=_0x538222)){
_0x13b310=_0x27a0a4||'*';
for(var _0x23c8f5=_0xafbb8['nodeType']?[_0xafbb8]:_0xafbb8,_0x51ceae=[],_0x2a250c=0x0,_0x1f40e6=_0x23c8f5['length'];
_0x2a250c<_0x1f40e6;
_0x2a250c++)_0x4644e4(_0x13b310,_0x23c8f5[_0x2a250c],_0x51ceae);
_0x13b310=_0x51ceae;

}_0x13b310=!_0xab92bd||!_0x538222&&_0x27a0a4?_0x13b310:_0x446dc0(_0x13b310,_0x398335,_0xab92bd,_0xafbb8,_0x50d1b6);
_0x23c8f5=_0x434767?_0x1386ac||(_0x538222?_0xab92bd:_0xedb82||_0x5a2acc)?[]:_0x500a05:_0x13b310;
if(_0x434767&&_0x434767(_0x13b310,_0x23c8f5,_0xafbb8,_0x50d1b6),_0x5a2acc){
_0x5c20f9=_0x446dc0(_0x23c8f5,_0x424ce7);
_0x5a2acc(_0x5c20f9,[],_0xafbb8,_0x50d1b6);
for(_0xafbb8=_0x5c20f9['length'];
_0xafbb8--;
)(_0x934aeb=_0x5c20f9[_0xafbb8])&&(_0x23c8f5[_0x424ce7[_0xafbb8]]=!(_0x13b310[_0x424ce7[_0xafbb8]]=_0x934aeb));

}if(_0x538222){
if(_0x1386ac||_0xab92bd){
if(_0x1386ac){
_0x5c20f9=[];
for(_0xafbb8=_0x23c8f5['length'];
_0xafbb8--;
)(_0x934aeb=_0x23c8f5[_0xafbb8])&&_0x5c20f9['push'](_0x13b310[_0xafbb8]=_0x934aeb);
_0x1386ac(null,_0x23c8f5=[],_0x5c20f9,_0x50d1b6);

}for(_0xafbb8=_0x23c8f5['length'];
_0xafbb8--;
)(_0x934aeb=_0x23c8f5[_0xafbb8])&&-0x1<(_0x5c20f9=_0x1386ac?_0x5b6542(_0x538222,_0x934aeb):_0x398335[_0xafbb8])&&(_0x538222[_0x5c20f9]=!(_0x500a05[_0x5c20f9]=_0x934aeb));

}
}else _0x23c8f5=_0x446dc0(_0x23c8f5===_0x500a05?_0x23c8f5['splice'](_0xedb82,_0x23c8f5['length']):_0x23c8f5),_0x1386ac?_0x1386ac(null,_0x500a05,_0x23c8f5,_0x50d1b6):_0x532dd0['apply'](_0x500a05,_0x23c8f5);

});

},_0x250a10=function(_0x25c603){
var _0x21e734,_0x38be7a,_0x47ff4b,_0x306d2e=_0x25c603['length'],_0x4bfeb9=_0x9a51a3['relative'][_0x25c603[0x0]['type']];
_0x38be7a=_0x4bfeb9||_0x9a51a3['relative']['\x20'];
for(var _0x2d6b45=_0x4bfeb9?0x1:0x0,_0x39c9ab=_0x339697(function(_0x326a1a){
return _0x326a1a===_0x21e734;

},_0x38be7a,!0x0),_0x4a303d=_0x339697(function(_0x585191){
return-0x1<_0x5b6542(_0x21e734,_0x585191);

},_0x38be7a,!0x0),_0x3e583c=[function(_0x2747b7,_0x1bd033,_0x1ec1ce){
_0x2747b7=!_0x4bfeb9&&(_0x1ec1ce||_0x1bd033!==_0x307961)||((_0x21e734=_0x1bd033)['nodeType']?_0x39c9ab(_0x2747b7,_0x1bd033,_0x1ec1ce):_0x4a303d(_0x2747b7,_0x1bd033,_0x1ec1ce));
return _0x21e734=null,_0x2747b7;

}];
_0x2d6b45<_0x306d2e;
_0x2d6b45++)if(_0x38be7a=_0x9a51a3['relative'][_0x25c603[_0x2d6b45]['type']])_0x3e583c=[_0x339697(_0x48f906(_0x3e583c),_0x38be7a)];
else{
if(_0x38be7a=_0x9a51a3['filter'][_0x25c603[_0x2d6b45]['type']]['apply'](null,_0x25c603[_0x2d6b45]['matches']),_0x38be7a[_0x3b1bf2]){
for(_0x47ff4b=++_0x2d6b45;
_0x47ff4b<_0x306d2e&&!_0x9a51a3['relative'][_0x25c603[_0x47ff4b]['type']];
_0x47ff4b++);
return _0x51a4dd(0x1<_0x2d6b45&&_0x48f906(_0x3e583c),0x1<_0x2d6b45&&_0x458737(_0x25c603['slice'](0x0,_0x2d6b45-0x1)['concat']({
'value':'\x20'===_0x25c603[_0x2d6b45-0x2]['type']?'*':''
}))['replace'](_0x4dc688,'$1'),_0x38be7a,_0x2d6b45<_0x47ff4b&&_0x250a10(_0x25c603['slice'](_0x2d6b45,_0x47ff4b)),_0x47ff4b<_0x306d2e&&_0x250a10(_0x25c603=_0x25c603['slice'](_0x47ff4b)),_0x47ff4b<_0x306d2e&&_0x458737(_0x25c603));

}_0x3e583c['push'](_0x38be7a);

}return _0x48f906(_0x3e583c);

},_0x43b091,_0x3f4ed5,_0x9a51a3,_0x1674ca,_0x28c628,_0x1d4749,_0x2a0e30,_0x1fbb76,_0x307961,_0xed6f19,_0x36ed8e,_0x2ff97c,_0x20029e,_0x581a57,_0x3fe6d9,_0x7dccbf,_0x4e2604,_0x7b3000,_0xbdb549,_0x3b1bf2='sizzle'+0x1*new Date(),_0x44766b=_0x25dd06['document'],_0x144875=0x0,_0x27f6c6=0x0,_0x58f65a=_0xc35ff7(),_0x52551e=_0xc35ff7(),_0x549ed4=_0xc35ff7(),_0x48ed20=function(_0x3dff38,_0x67a90d){
return _0x3dff38===_0x67a90d&&(_0x36ed8e=!0x0),0x0;

},_0xc6e4f4={

}['hasOwnProperty'],_0x3c7812=[],_0x4a982f=_0x3c7812['pop'],_0x4b5b70=_0x3c7812['push'],_0x532dd0=_0x3c7812['push'],_0x38a543=_0x3c7812['slice'],_0x5b6542=function(_0x14a2c6,_0x3d65bd){
for(var _0x55271f=0x0,_0xf8d5da=_0x14a2c6['length'];
_0x55271f<_0xf8d5da;
_0x55271f++)if(_0x14a2c6[_0x55271f]===_0x3d65bd)return _0x55271f;
return-0x1;

},_0x5f3fd2=/[\x20\t\r\n\f]+/g,_0x4dc688=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x2a8aca=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x124c97=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x2f26f4=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x186a11=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x55fce3=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x196bf3={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x2fdd81=/^(?:input|select|textarea|button)$/i,_0x2582dc=/^h\d$/i,_0x257e11=/^[^{
]+\{
\s*\[native \w/,_0x2f03e3=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x13604e=/[+~]/,_0xbcefc8=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x5b7437=function(_0x3c650d,_0x2357a9,_0x187170){
_0x3c650d='0x'+_0x2357a9-0x10000;
return _0x3c650d!==_0x3c650d||_0x187170?_0x2357a9:0x0>_0x3c650d?String['fromCharCode'](_0x3c650d+0x10000):String['fromCharCode'](_0x3c650d>>0xa|0xd800,0x3ff&_0x3c650d|0xdc00);

},_0x6a2b56=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x22f91c=function(_0x50d4aa,_0x3d610a){
return _0x3d610a?' '===_0x50d4aa?'�':_0x50d4aa['slice'](0x0,-0x1)+'\x5c'+_0x50d4aa['charCodeAt'](_0x50d4aa['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x50d4aa;

},_0x44d7c6=function(){
_0x2ff97c();

},_0xf3de12=_0x339697(function(_0x40d3d4){
return!0x0===_0x40d3d4['disabled']&&('form'in _0x40d3d4||'label'in _0x40d3d4);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x532dd0['apply'](_0x3c7812=_0x38a543['call'](_0x44766b['childNodes']),_0x44766b['childNodes']),_0x3c7812[_0x44766b['childNodes']['length']]['nodeType'];

}catch(_0x16f0c1){
_0x532dd0={
'apply':_0x3c7812['length']?function(_0x16c225,_0x94cd15){
_0x4b5b70['apply'](_0x16c225,_0x38a543['call'](_0x94cd15));

}:function(_0x3c2ccb,_0x33b8d5){
for(var _0x3f65a3=_0x3c2ccb['length'],_0x5a38b6=0x0;
_0x3c2ccb[_0x3f65a3++]=_0x33b8d5[_0x5a38b6++];
);
_0x3c2ccb['length']=_0x3f65a3-0x1;

}
};

}_0x3f4ed5=_0x4644e4['support']={

};
_0x28c628=_0x4644e4['isXML']=function(_0x207652){
_0x207652=_0x207652&&(_0x207652['ownerDocument']||_0x207652)['documentElement'];
return!!_0x207652&&'HTML'!==_0x207652['nodeName'];

};
_0x2ff97c=_0x4644e4['setDocument']=function(_0x391b48){
var _0x511647,_0x2e8aa7;
_0x391b48=_0x391b48?_0x391b48['ownerDocument']||_0x391b48:_0x44766b;
return _0x391b48!==_0x20029e&&0x9===_0x391b48['nodeType']&&_0x391b48['documentElement']?(_0x20029e=_0x391b48,_0x581a57=_0x20029e['documentElement'],_0x3fe6d9=!_0x28c628(_0x20029e),_0x44766b!==_0x20029e&&(_0x2e8aa7=_0x20029e['defaultView'])&&_0x2e8aa7['top']!==_0x2e8aa7&&(_0x2e8aa7['addEventListener']?_0x2e8aa7['addEventListener']('unload',_0x44d7c6,!0x1):_0x2e8aa7['attachEvent']&&_0x2e8aa7['attachEvent']('onunload',_0x44d7c6)),_0x3f4ed5['attributes']=_0x3dd1b4(function(_0x281cfc){
return _0x281cfc['className']='i',!_0x281cfc['getAttribute']('className');

}),_0x3f4ed5['getElementsByTagName']=_0x3dd1b4(function(_0x172bee){
return _0x172bee['appendChild'](_0x20029e['createComment']('')),!_0x172bee['getElementsByTagName']('*')['length'];

}),_0x3f4ed5['getElementsByClassName']=_0x257e11['test'](_0x20029e['getElementsByClassName']),_0x3f4ed5['getById']=_0x3dd1b4(function(_0x266009){
return _0x581a57['appendChild'](_0x266009)['id']=_0x3b1bf2,!_0x20029e['getElementsByName']||!_0x20029e['getElementsByName'](_0x3b1bf2)['length'];

}),_0x3f4ed5['getById']?(_0x9a51a3['filter']['ID']=function(_0x5b0b08){
var _0x58c643=_0x5b0b08['replace'](_0xbcefc8,_0x5b7437);
return function(_0x3a291a){
return _0x3a291a['getAttribute']('id')===_0x58c643;

};

},_0x9a51a3['find']['ID']=function(_0x2f58be,_0xa867df){
if('undefined'!=typeof _0xa867df['getElementById']&&_0x3fe6d9){
var _0x555799=_0xa867df['getElementById'](_0x2f58be);
return _0x555799?[_0x555799]:[];

}
}):(_0x9a51a3['filter']['ID']=function(_0x47674f){
var _0x490a15=_0x47674f['replace'](_0xbcefc8,_0x5b7437);
return function(_0x3bf2bd){
return(_0x3bf2bd='undefined'!=typeof _0x3bf2bd['getAttributeNode']&&_0x3bf2bd['getAttributeNode']('id'))&&_0x3bf2bd['value']===_0x490a15;

};

},_0x9a51a3['find']['ID']=function(_0x3fb6bd,_0x1ab3eb){
if('undefined'!=typeof _0x1ab3eb['getElementById']&&_0x3fe6d9){
var _0x24fe02,_0x443d97,_0x15e558,_0x5b0351=_0x1ab3eb['getElementById'](_0x3fb6bd);
if(_0x5b0351){
if(_0x24fe02=_0x5b0351['getAttributeNode']('id'),_0x24fe02&&_0x24fe02['value']===_0x3fb6bd)return[_0x5b0351];
_0x15e558=_0x1ab3eb['getElementsByName'](_0x3fb6bd);
for(_0x443d97=0x0;
_0x5b0351=_0x15e558[_0x443d97++];
)if(_0x24fe02=_0x5b0351['getAttributeNode']('id'),_0x24fe02&&_0x24fe02['value']===_0x3fb6bd)return[_0x5b0351];

}return[];

}
}),_0x9a51a3['find']['TAG']=_0x3f4ed5['getElementsByTagName']?function(_0xbed480,_0x3f9970){
return'undefined'!=typeof _0x3f9970['getElementsByTagName']?_0x3f9970['getElementsByTagName'](_0xbed480):_0x3f4ed5['qsa']?_0x3f9970['querySelectorAll'](_0xbed480):void 0x0;

}:function(_0x221e80,_0x2adb37){
var _0x3142ae,_0x23213f=[],_0x2336f8=0x0,_0x465b21=_0x2adb37['getElementsByTagName'](_0x221e80);
if('*'===_0x221e80){
for(;
_0x3142ae=_0x465b21[_0x2336f8++];
)0x1===_0x3142ae['nodeType']&&_0x23213f['push'](_0x3142ae);
return _0x23213f;

}return _0x465b21;

},_0x9a51a3['find']['CLASS']=_0x3f4ed5['getElementsByClassName']&&function(_0x3bb571,_0x576a50){
if('undefined'!=typeof _0x576a50['getElementsByClassName']&&_0x3fe6d9)return _0x576a50['getElementsByClassName'](_0x3bb571);

},_0x4e2604=[],_0x7dccbf=[],(_0x3f4ed5['qsa']=_0x257e11['test'](_0x20029e['querySelectorAll']))&&(_0x3dd1b4(function(_0x45a1f7){
_0x581a57['appendChild'](_0x45a1f7)['innerHTML']='<a\x20id=\x27'+_0x3b1bf2+'\x27></a><select\x20id=\x27'+_0x3b1bf2+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x45a1f7['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x7dccbf['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x45a1f7['querySelectorAll']('[selected]')['length']||_0x7dccbf['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x45a1f7['querySelectorAll']('[id~='+_0x3b1bf2+'-]')['length']||_0x7dccbf['push']('~=');
_0x45a1f7['querySelectorAll'](':checked')['length']||_0x7dccbf['push'](':checked');
_0x45a1f7['querySelectorAll']('a#'+_0x3b1bf2+'+*')['length']||_0x7dccbf['push']('.#.+[+~]');

}),_0x3dd1b4(function(_0x41470d){
_0x41470d['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0xc9eb66=_0x20029e['createElement']('input');
_0xc9eb66['setAttribute']('type','hidden');
_0x41470d['appendChild'](_0xc9eb66)['setAttribute']('name','D');
_0x41470d['querySelectorAll']('[name=d]')['length']&&_0x7dccbf['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x41470d['querySelectorAll'](':enabled')['length']&&_0x7dccbf['push'](':enabled',':disabled');
_0x581a57['appendChild'](_0x41470d)['disabled']=!0x0;
0x2!==_0x41470d['querySelectorAll'](':disabled')['length']&&_0x7dccbf['push'](':enabled',':disabled');
_0x41470d['querySelectorAll']('*,:x');
_0x7dccbf['push'](',.*:');

})),(_0x3f4ed5['matchesSelector']=_0x257e11['test'](_0x7b3000=_0x581a57['matches']||_0x581a57['webkitMatchesSelector']||_0x581a57['mozMatchesSelector']||_0x581a57['oMatchesSelector']||_0x581a57['msMatchesSelector']))&&_0x3dd1b4(function(_0x4be966){
_0x3f4ed5['disconnectedMatch']=_0x7b3000['call'](_0x4be966,'*');
_0x7b3000['call'](_0x4be966,'[s!=\x27\x27]:x');
_0x4e2604['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x7dccbf=_0x7dccbf['length']&&RegExp(_0x7dccbf['join']('|')),_0x4e2604=_0x4e2604['length']&&RegExp(_0x4e2604['join']('|')),_0x511647=_0x257e11['test'](_0x581a57['compareDocumentPosition']),_0xbdb549=_0x511647||_0x257e11['test'](_0x581a57['contains'])?function(_0x79d2e9,_0x9f67f9){
var _0x62ac7=0x9===_0x79d2e9['nodeType']?_0x79d2e9['documentElement']:_0x79d2e9,_0x77915f=_0x9f67f9&&_0x9f67f9['parentNode'];
return _0x79d2e9===_0x77915f||!(!_0x77915f||0x1!==_0x77915f['nodeType']||!(_0x62ac7['contains']?_0x62ac7['contains'](_0x77915f):_0x79d2e9['compareDocumentPosition']&&0x10&_0x79d2e9['compareDocumentPosition'](_0x77915f)));

}:function(_0x5cec40,_0x44b047){
if(_0x44b047)for(;
_0x44b047=_0x44b047['parentNode'];
)if(_0x44b047===_0x5cec40)return!0x0;
return!0x1;

},_0x48ed20=_0x511647?function(_0x36c2a6,_0x1e6616){
if(_0x36c2a6===_0x1e6616)return _0x36ed8e=!0x0,0x0;
var _0x21caba=!_0x36c2a6['compareDocumentPosition']-!_0x1e6616['compareDocumentPosition'];
return _0x21caba?_0x21caba:(_0x21caba=(_0x36c2a6['ownerDocument']||_0x36c2a6)===(_0x1e6616['ownerDocument']||_0x1e6616)?_0x36c2a6['compareDocumentPosition'](_0x1e6616):0x1,0x1&_0x21caba||!_0x3f4ed5['sortDetached']&&_0x1e6616['compareDocumentPosition'](_0x36c2a6)===_0x21caba?_0x36c2a6===_0x20029e||_0x36c2a6['ownerDocument']===_0x44766b&&_0xbdb549(_0x44766b,_0x36c2a6)?-0x1:_0x1e6616===_0x20029e||_0x1e6616['ownerDocument']===_0x44766b&&_0xbdb549(_0x44766b,_0x1e6616)?0x1:_0xed6f19?_0x5b6542(_0xed6f19,_0x36c2a6)-_0x5b6542(_0xed6f19,_0x1e6616):0x0:0x4&_0x21caba?-0x1:0x1);

}:function(_0x4defeb,_0x574165){
if(_0x4defeb===_0x574165)return _0x36ed8e=!0x0,0x0;
var _0x1d00fa,_0xef4609=0x0;
_0x1d00fa=_0x4defeb['parentNode'];
var _0x54898e=_0x574165['parentNode'],_0x3904b8=[_0x4defeb],_0x1cc880=[_0x574165];
if(!_0x1d00fa||!_0x54898e)return _0x4defeb===_0x20029e?-0x1:_0x574165===_0x20029e?0x1:_0x1d00fa?-0x1:_0x54898e?0x1:_0xed6f19?_0x5b6542(_0xed6f19,_0x4defeb)-_0x5b6542(_0xed6f19,_0x574165):0x0;
if(_0x1d00fa===_0x54898e)return _0x48b237(_0x4defeb,_0x574165);
for(_0x1d00fa=_0x4defeb;
_0x1d00fa=_0x1d00fa['parentNode'];
)_0x3904b8['unshift'](_0x1d00fa);
for(_0x1d00fa=_0x574165;
_0x1d00fa=_0x1d00fa['parentNode'];
)_0x1cc880['unshift'](_0x1d00fa);
for(;
_0x3904b8[_0xef4609]===_0x1cc880[_0xef4609];
)_0xef4609++;
return _0xef4609?_0x48b237(_0x3904b8[_0xef4609],_0x1cc880[_0xef4609]):_0x3904b8[_0xef4609]===_0x44766b?-0x1:_0x1cc880[_0xef4609]===_0x44766b?0x1:0x0;

},_0x20029e):_0x20029e;

};
_0x4644e4['matches']=function(_0x4e7615,_0x3c44b7){
return _0x4644e4(_0x4e7615,null,null,_0x3c44b7);

};
_0x4644e4['matchesSelector']=function(_0x35fc6f,_0x2fef02){
if((_0x35fc6f['ownerDocument']||_0x35fc6f)!==_0x20029e&&_0x2ff97c(_0x35fc6f),_0x2fef02=_0x2fef02['replace'](_0x2f26f4,'=\x27$1\x27]'),_0x3f4ed5['matchesSelector']&&_0x3fe6d9&&!_0x549ed4[_0x2fef02+'\x20']&&(!_0x4e2604||!_0x4e2604['test'](_0x2fef02))&&(!_0x7dccbf||!_0x7dccbf['test'](_0x2fef02)))try{
var _0x34d426=_0x7b3000['call'](_0x35fc6f,_0x2fef02);
if(_0x34d426||_0x3f4ed5['disconnectedMatch']||_0x35fc6f['document']&&0xb!==_0x35fc6f['document']['nodeType'])return _0x34d426;

}catch(_0x42a47a){

}return 0x0<_0x4644e4(_0x2fef02,_0x20029e,null,[_0x35fc6f])['length'];

};
_0x4644e4['contains']=function(_0x50e5b2,_0x58fa72){
return(_0x50e5b2['ownerDocument']||_0x50e5b2)!==_0x20029e&&_0x2ff97c(_0x50e5b2),_0xbdb549(_0x50e5b2,_0x58fa72);

};
_0x4644e4['attr']=function(_0x3a5902,_0x46ccac){
(_0x3a5902['ownerDocument']||_0x3a5902)!==_0x20029e&&_0x2ff97c(_0x3a5902);
var _0x42d94d=_0x9a51a3['attrHandle'][_0x46ccac['toLowerCase']()],_0x42d94d=_0x42d94d&&_0xc6e4f4['call'](_0x9a51a3['attrHandle'],_0x46ccac['toLowerCase']())?_0x42d94d(_0x3a5902,_0x46ccac,!_0x3fe6d9):void 0x0;
return void 0x0!==_0x42d94d?_0x42d94d:_0x3f4ed5['attributes']||!_0x3fe6d9?_0x3a5902['getAttribute'](_0x46ccac):(_0x42d94d=_0x3a5902['getAttributeNode'](_0x46ccac))&&_0x42d94d['specified']?_0x42d94d['value']:null;

};
_0x4644e4['escape']=function(_0x304a19){
return(_0x304a19+'')['replace'](_0x6a2b56,_0x22f91c);

};
_0x4644e4['error']=function(_0x1e33ab){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x1e33ab);

};
_0x4644e4['uniqueSort']=function(_0x28aef7){
var _0x4af60b,_0x3d792c=[],_0x9f4294=0x0,_0x3652bf=0x0;
if(_0x36ed8e=!_0x3f4ed5['detectDuplicates'],_0xed6f19=!_0x3f4ed5['sortStable']&&_0x28aef7['slice'](0x0),_0x28aef7['sort'](_0x48ed20),_0x36ed8e){
for(;
_0x4af60b=_0x28aef7[_0x3652bf++];
)_0x4af60b===_0x28aef7[_0x3652bf]&&(_0x9f4294=_0x3d792c['push'](_0x3652bf));
for(;
_0x9f4294--;
)_0x28aef7['splice'](_0x3d792c[_0x9f4294],0x1);

}return _0xed6f19=null,_0x28aef7;

};
_0x1674ca=_0x4644e4['getText']=function(_0x438edc){
var _0x3331c3,_0x542dd1='',_0x2e6f8e=0x0;
if(_0x3331c3=_0x438edc['nodeType'])if(0x1===_0x3331c3||0x9===_0x3331c3||0xb===_0x3331c3){
if('string'==typeof _0x438edc['textContent'])return _0x438edc['textContent'];
for(_0x438edc=_0x438edc['firstChild'];
_0x438edc;
_0x438edc=_0x438edc['nextSibling'])_0x542dd1+=_0x1674ca(_0x438edc);

}else{
if(0x3===_0x3331c3||0x4===_0x3331c3)return _0x438edc['nodeValue'];

}else for(;
_0x3331c3=_0x438edc[_0x2e6f8e++];
)_0x542dd1+=_0x1674ca(_0x3331c3);
return _0x542dd1;

};
_0x9a51a3=_0x4644e4['selectors']={
'cacheLength':0x32,'createPseudo':_0xc1a445,'match':_0x196bf3,'attrHandle':{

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
'ATTR':function(_0x32e9a7){
return _0x32e9a7[0x1]=_0x32e9a7[0x1]['replace'](_0xbcefc8,_0x5b7437),_0x32e9a7[0x3]=(_0x32e9a7[0x3]||_0x32e9a7[0x4]||_0x32e9a7[0x5]||'')['replace'](_0xbcefc8,_0x5b7437),'~='===_0x32e9a7[0x2]&&(_0x32e9a7[0x3]='\x20'+_0x32e9a7[0x3]+'\x20'),_0x32e9a7['slice'](0x0,0x4);

},'CHILD':function(_0x26c8b4){
return _0x26c8b4[0x1]=_0x26c8b4[0x1]['toLowerCase'](),'nth'===_0x26c8b4[0x1]['slice'](0x0,0x3)?(_0x26c8b4[0x3]||_0x4644e4['error'](_0x26c8b4[0x0]),_0x26c8b4[0x4]=+(_0x26c8b4[0x4]?_0x26c8b4[0x5]+(_0x26c8b4[0x6]||0x1):0x2*('even'===_0x26c8b4[0x3]||'odd'===_0x26c8b4[0x3])),_0x26c8b4[0x5]=+(_0x26c8b4[0x7]+_0x26c8b4[0x8]||'odd'===_0x26c8b4[0x3])):_0x26c8b4[0x3]&&_0x4644e4['error'](_0x26c8b4[0x0]),_0x26c8b4;

},'PSEUDO':function(_0x203458){
var _0x216bf5,_0x4b5687=!_0x203458[0x6]&&_0x203458[0x2];
return _0x196bf3['CHILD']['test'](_0x203458[0x0])?null:(_0x203458[0x3]?_0x203458[0x2]=_0x203458[0x4]||_0x203458[0x5]||'':_0x4b5687&&_0x186a11['test'](_0x4b5687)&&(_0x216bf5=_0x1d4749(_0x4b5687,!0x0))&&(_0x216bf5=_0x4b5687['indexOf'](')',_0x4b5687['length']-_0x216bf5)-_0x4b5687['length'])&&(_0x203458[0x0]=_0x203458[0x0]['slice'](0x0,_0x216bf5),_0x203458[0x2]=_0x4b5687['slice'](0x0,_0x216bf5)),_0x203458['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x4b1d76){
var _0x55ea10=_0x4b1d76['replace'](_0xbcefc8,_0x5b7437)['toLowerCase']();
return'*'===_0x4b1d76?function(){
return!0x0;

}:function(_0xc833e2){
return _0xc833e2['nodeName']&&_0xc833e2['nodeName']['toLowerCase']()===_0x55ea10;

};

},'CLASS':function(_0x1fae0e){
var _0x2fc4cc=_0x58f65a[_0x1fae0e+'\x20'];
return _0x2fc4cc||(_0x2fc4cc=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x1fae0e+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x58f65a(_0x1fae0e,function(_0x590e1a){
return _0x2fc4cc['test']('string'==typeof _0x590e1a['className']&&_0x590e1a['className']||'undefined'!=typeof _0x590e1a['getAttribute']&&_0x590e1a['getAttribute']('class')||'');

});

},'ATTR':function(_0x227d59,_0x4457fe,_0x17d34e){
return function(_0x3d3a61){
_0x3d3a61=_0x4644e4['attr'](_0x3d3a61,_0x227d59);
return null==_0x3d3a61?'!='===_0x4457fe:!_0x4457fe||(_0x3d3a61+='','='===_0x4457fe?_0x3d3a61===_0x17d34e:'!='===_0x4457fe?_0x3d3a61!==_0x17d34e:'^='===_0x4457fe?_0x17d34e&&0x0===_0x3d3a61['indexOf'](_0x17d34e):'*='===_0x4457fe?_0x17d34e&&-0x1<_0x3d3a61['indexOf'](_0x17d34e):'$='===_0x4457fe?_0x17d34e&&_0x3d3a61['slice'](-_0x17d34e['length'])===_0x17d34e:'~='===_0x4457fe?-0x1<('\x20'+_0x3d3a61['replace'](_0x5f3fd2,'\x20')+'\x20')['indexOf'](_0x17d34e):'|='===_0x4457fe&&(_0x3d3a61===_0x17d34e||_0x3d3a61['slice'](0x0,_0x17d34e['length']+0x1)===_0x17d34e+'-'));

};

},'CHILD':function(_0x57d7fc,_0x10433f,_0x3d289c,_0x5ceeb3,_0x52a0d5){
var _0x194a10='nth'!==_0x57d7fc['slice'](0x0,0x3),_0x18311b='last'!==_0x57d7fc['slice'](-0x4),_0x208818='of-type'===_0x10433f;
return 0x1===_0x5ceeb3&&0x0===_0x52a0d5?function(_0x1683ec){
return!!_0x1683ec['parentNode'];

}:function(_0x1b576e,_0x13deb5,_0x166634){
var _0x3ab05e,_0x15b954,_0xf08177,_0x5bd86f,_0x355e4d,_0x26c0b9;
_0x13deb5=_0x194a10!==_0x18311b?'nextSibling':'previousSibling';
var _0x3ea4a5=_0x1b576e['parentNode'],_0x41fa74=_0x208818&&_0x1b576e['nodeName']['toLowerCase']();
_0x166634=!_0x166634&&!_0x208818;
var _0x3539e7=!0x1;
if(_0x3ea4a5){
if(_0x194a10){
for(;
_0x13deb5;
){
for(_0x5bd86f=_0x1b576e;
_0x5bd86f=_0x5bd86f[_0x13deb5];
)if(_0x208818?_0x5bd86f['nodeName']['toLowerCase']()===_0x41fa74:0x1===_0x5bd86f['nodeType'])return!0x1;
_0x26c0b9=_0x13deb5='only'===_0x57d7fc&&!_0x26c0b9&&'nextSibling';

}return!0x0;

}if(_0x26c0b9=[_0x18311b?_0x3ea4a5['firstChild']:_0x3ea4a5['lastChild']],_0x18311b&&_0x166634){
_0x5bd86f=_0x3ea4a5;
_0xf08177=_0x5bd86f[_0x3b1bf2]||(_0x5bd86f[_0x3b1bf2]={

});
_0x15b954=_0xf08177[_0x5bd86f['uniqueID']]||(_0xf08177[_0x5bd86f['uniqueID']]={

});
_0x3ab05e=_0x15b954[_0x57d7fc]||[];
_0x3539e7=(_0x355e4d=_0x3ab05e[0x0]===_0x144875&&_0x3ab05e[0x1])&&_0x3ab05e[0x2];
for(_0x5bd86f=_0x355e4d&&_0x3ea4a5['childNodes'][_0x355e4d];
_0x5bd86f=++_0x355e4d&&_0x5bd86f&&_0x5bd86f[_0x13deb5]||(_0x3539e7=_0x355e4d=0x0)||_0x26c0b9['pop']();
)if(0x1===_0x5bd86f['nodeType']&&++_0x3539e7&&_0x5bd86f===_0x1b576e){
_0x15b954[_0x57d7fc]=[_0x144875,_0x355e4d,_0x3539e7];
break;

}
}else if(_0x166634&&(_0x5bd86f=_0x1b576e,_0xf08177=_0x5bd86f[_0x3b1bf2]||(_0x5bd86f[_0x3b1bf2]={

}),_0x15b954=_0xf08177[_0x5bd86f['uniqueID']]||(_0xf08177[_0x5bd86f['uniqueID']]={

}),_0x3ab05e=_0x15b954[_0x57d7fc]||[],_0x355e4d=_0x3ab05e[0x0]===_0x144875&&_0x3ab05e[0x1],_0x3539e7=_0x355e4d),!0x1===_0x3539e7)for(;
(_0x5bd86f=++_0x355e4d&&_0x5bd86f&&_0x5bd86f[_0x13deb5]||(_0x3539e7=_0x355e4d=0x0)||_0x26c0b9['pop']())&&(!(_0x208818?_0x5bd86f['nodeName']['toLowerCase']()===_0x41fa74:0x1===_0x5bd86f['nodeType'])||!++_0x3539e7||!(_0x166634&&(_0xf08177=_0x5bd86f[_0x3b1bf2]||(_0x5bd86f[_0x3b1bf2]={

}),_0x15b954=_0xf08177[_0x5bd86f['uniqueID']]||(_0xf08177[_0x5bd86f['uniqueID']]={

}),_0x15b954[_0x57d7fc]=[_0x144875,_0x3539e7]),_0x5bd86f===_0x1b576e));
);
return _0x3539e7-=_0x52a0d5,_0x3539e7===_0x5ceeb3||0x0===_0x3539e7%_0x5ceeb3&&0x0<=_0x3539e7/_0x5ceeb3;

}
};

},'PSEUDO':function(_0x4d008e,_0x4798db){
var _0x1ab120,_0x281013=_0x9a51a3['pseudos'][_0x4d008e]||_0x9a51a3['setFilters'][_0x4d008e['toLowerCase']()]||_0x4644e4['error']('unsupported\x20pseudo:\x20'+_0x4d008e);
return _0x281013[_0x3b1bf2]?_0x281013(_0x4798db):0x1<_0x281013['length']?(_0x1ab120=[_0x4d008e,_0x4d008e,'',_0x4798db],_0x9a51a3['setFilters']['hasOwnProperty'](_0x4d008e['toLowerCase']())?_0xc1a445(function(_0x1a200f,_0x362460){
for(var _0x1d6309,_0x25266d=_0x281013(_0x1a200f,_0x4798db),_0x5288a5=_0x25266d['length'];
_0x5288a5--;
)_0x1d6309=_0x5b6542(_0x1a200f,_0x25266d[_0x5288a5]),_0x1a200f[_0x1d6309]=!(_0x362460[_0x1d6309]=_0x25266d[_0x5288a5]);

}):function(_0xdbbc69){
return _0x281013(_0xdbbc69,0x0,_0x1ab120);

}):_0x281013;

}
},'pseudos':{
'not':_0xc1a445(function(_0x19b80a){
var _0x31e9ad=[],_0xe9adf0=[],_0x45b3b4=_0x2a0e30(_0x19b80a['replace'](_0x4dc688,'$1'));
return _0x45b3b4[_0x3b1bf2]?_0xc1a445(function(_0x14839e,_0x4b0904,_0x377366,_0x5b39fd){
var _0x168ba2;
_0x377366=_0x45b3b4(_0x14839e,null,_0x5b39fd,[]);
for(_0x5b39fd=_0x14839e['length'];
_0x5b39fd--;
)(_0x168ba2=_0x377366[_0x5b39fd])&&(_0x14839e[_0x5b39fd]=!(_0x4b0904[_0x5b39fd]=_0x168ba2));

}):function(_0x248ffd,_0x4198bb,_0x5122a0){
return _0x31e9ad[0x0]=_0x248ffd,_0x45b3b4(_0x31e9ad,null,_0x5122a0,_0xe9adf0),_0x31e9ad[0x0]=null,!_0xe9adf0['pop']();

};

}),'has':_0xc1a445(function(_0x26874a){
return function(_0x989caf){
return 0x0<_0x4644e4(_0x26874a,_0x989caf)['length'];

};

}),'contains':_0xc1a445(function(_0x3f648a){
return _0x3f648a=_0x3f648a['replace'](_0xbcefc8,_0x5b7437),function(_0x1f8c29){
return-0x1<(_0x1f8c29['textContent']||_0x1f8c29['innerText']||_0x1674ca(_0x1f8c29))['indexOf'](_0x3f648a);

};

}),'lang':_0xc1a445(function(_0x41e46b){
return _0x55fce3['test'](_0x41e46b||'')||_0x4644e4['error']('unsupported\x20lang:\x20'+_0x41e46b),_0x41e46b=_0x41e46b['replace'](_0xbcefc8,_0x5b7437)['toLowerCase'](),function(_0x27dd55){
var _0x2ce3fd;
do if(_0x2ce3fd=_0x3fe6d9?_0x27dd55['lang']:_0x27dd55['getAttribute']('xml:lang')||_0x27dd55['getAttribute']('lang'))return _0x2ce3fd=_0x2ce3fd['toLowerCase'](),_0x2ce3fd===_0x41e46b||0x0===_0x2ce3fd['indexOf'](_0x41e46b+'-');
while((_0x27dd55=_0x27dd55['parentNode'])&&0x1===_0x27dd55['nodeType']);
return!0x1;

};

}),'target':function(_0x1a3da6){
var _0x5d9234=_0x25dd06['location']&&_0x25dd06['location']['hash'];
return _0x5d9234&&_0x5d9234['slice'](0x1)===_0x1a3da6['id'];

},'root':function(_0x2e8eb4){
return _0x2e8eb4===_0x581a57;

},'focus':function(_0xf7641){
return _0xf7641===_0x20029e['activeElement']&&(!_0x20029e['hasFocus']||_0x20029e['hasFocus']())&&!(!_0xf7641['type']&&!_0xf7641['href']&&!~_0xf7641['tabIndex']);

},'enabled':_0x59572b(!0x1),'disabled':_0x59572b(!0x0),'checked':function(_0x12dff4){
var _0x295d7c=_0x12dff4['nodeName']['toLowerCase']();
return'input'===_0x295d7c&&!!_0x12dff4['checked']||'option'===_0x295d7c&&!!_0x12dff4['selected'];

},'selected':function(_0x250bb4){
return _0x250bb4['parentNode']&&_0x250bb4['parentNode']['selectedIndex'],!0x0===_0x250bb4['selected'];

},'empty':function(_0x3c63c6){
for(_0x3c63c6=_0x3c63c6['firstChild'];
_0x3c63c6;
_0x3c63c6=_0x3c63c6['nextSibling'])if(0x6>_0x3c63c6['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x1c7414){
return!_0x9a51a3['pseudos']['empty'](_0x1c7414);

},'header':function(_0x5c8051){
return _0x2582dc['test'](_0x5c8051['nodeName']);

},'input':function(_0x53118){
return _0x2fdd81['test'](_0x53118['nodeName']);

},'button':function(_0xa3e97c){
var _0x25f0fd=_0xa3e97c['nodeName']['toLowerCase']();
return'input'===_0x25f0fd&&'button'===_0xa3e97c['type']||'button'===_0x25f0fd;

},'text':function(_0x23d1ed){
var _0x32aae3;
return'input'===_0x23d1ed['nodeName']['toLowerCase']()&&'text'===_0x23d1ed['type']&&(null==(_0x32aae3=_0x23d1ed['getAttribute']('type'))||'text'===_0x32aae3['toLowerCase']());

},'first':_0x1080ec(function(){
return[0x0];

}),'last':_0x1080ec(function(_0x3339e3,_0x5acf15){
return[_0x5acf15-0x1];

}),'eq':_0x1080ec(function(_0x1b5539,_0x9eec1c,_0x2ce69e){
return[0x0>_0x2ce69e?_0x2ce69e+_0x9eec1c:_0x2ce69e];

}),'even':_0x1080ec(function(_0x4ea146,_0x26d443){
for(var _0x4ae1b9=0x0;
_0x4ae1b9<_0x26d443;
_0x4ae1b9+=0x2)_0x4ea146['push'](_0x4ae1b9);
return _0x4ea146;

}),'odd':_0x1080ec(function(_0x7d7645,_0x2c9a7){
for(var _0x1a1ba7=0x1;
_0x1a1ba7<_0x2c9a7;
_0x1a1ba7+=0x2)_0x7d7645['push'](_0x1a1ba7);
return _0x7d7645;

}),'lt':_0x1080ec(function(_0x30104e,_0x52dbc6,_0x46c60c){
for(_0x52dbc6=0x0>_0x46c60c?_0x46c60c+_0x52dbc6:_0x46c60c;
0x0<=--_0x52dbc6;
)_0x30104e['push'](_0x52dbc6);
return _0x30104e;

}),'gt':_0x1080ec(function(_0x39dd6f,_0x123a8c,_0x5c5eab){
for(_0x5c5eab=0x0>_0x5c5eab?_0x5c5eab+_0x123a8c:_0x5c5eab;
++_0x5c5eab<_0x123a8c;
)_0x39dd6f['push'](_0x5c5eab);
return _0x39dd6f;

})
}
};
_0x9a51a3['pseudos']['nth']=_0x9a51a3['pseudos']['eq'];
for(_0x43b091 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x9a51a3['pseudos'][_0x43b091]=_0xf898b4(_0x43b091);
for(_0x43b091 in{
'submit':!0x0,'reset':!0x0
})_0x9a51a3['pseudos'][_0x43b091]=_0x465475(_0x43b091);
_0x1aff01['prototype']=_0x9a51a3['filters']=_0x9a51a3['pseudos'];
_0x9a51a3['setFilters']=new _0x1aff01();
_0x1d4749=_0x4644e4['tokenize']=function(_0x4fab34,_0x25c611){
var _0x15dfcb,_0x5b5f09,_0x18e896,_0x168805,_0x2bd42c,_0x1bfa9f,_0x2f69bd;
if(_0x2bd42c=_0x52551e[_0x4fab34+'\x20'])return _0x25c611?0x0:_0x2bd42c['slice'](0x0);
_0x2bd42c=_0x4fab34;
_0x1bfa9f=[];
for(_0x2f69bd=_0x9a51a3['preFilter'];
_0x2bd42c;
){
_0x15dfcb&&!(_0x5b5f09=_0x2a8aca['exec'](_0x2bd42c))||(_0x5b5f09&&(_0x2bd42c=_0x2bd42c['slice'](_0x5b5f09[0x0]['length'])||_0x2bd42c),_0x1bfa9f['push'](_0x18e896=[]));
_0x15dfcb=!0x1;
(_0x5b5f09=_0x124c97['exec'](_0x2bd42c))&&(_0x15dfcb=_0x5b5f09['shift'](),_0x18e896['push']({
'value':_0x15dfcb,'type':_0x5b5f09[0x0]['replace'](_0x4dc688,'\x20')
}),_0x2bd42c=_0x2bd42c['slice'](_0x15dfcb['length']));
for(_0x168805 in _0x9a51a3['filter'])!(_0x5b5f09=_0x196bf3[_0x168805]['exec'](_0x2bd42c))||_0x2f69bd[_0x168805]&&!(_0x5b5f09=_0x2f69bd[_0x168805](_0x5b5f09))||(_0x15dfcb=_0x5b5f09['shift'](),_0x18e896['push']({
'value':_0x15dfcb,'type':_0x168805,'matches':_0x5b5f09
}),_0x2bd42c=_0x2bd42c['slice'](_0x15dfcb['length']));
if(!_0x15dfcb)break;

}return _0x25c611?_0x2bd42c['length']:_0x2bd42c?_0x4644e4['error'](_0x4fab34):_0x52551e(_0x4fab34,_0x1bfa9f)['slice'](0x0);

};
_0x3ddd4c=(_0x2a0e30=_0x4644e4['compile']=function(_0x13093a,_0x333e7c){
var _0x46ae92,_0x28449c=[],_0x46938d=[],_0x1e4fae=_0x549ed4[_0x13093a+'\x20'];
if(!_0x1e4fae){
_0x333e7c||(_0x333e7c=_0x1d4749(_0x13093a));
for(_0x46ae92=_0x333e7c['length'];
_0x46ae92--;
)_0x1e4fae=_0x250a10(_0x333e7c[_0x46ae92]),_0x1e4fae[_0x3b1bf2]?_0x28449c['push'](_0x1e4fae):_0x46938d['push'](_0x1e4fae);
_0x46ae92=_0x549ed4;
var _0x574e68=0x0<_0x28449c['length'],_0x5c6b86=0x0<_0x46938d['length'],_0x1e4fae=function(_0x30ae92,_0x1c2a64,_0x1ed37c,_0x3cd1e9,_0x5268ea){
var _0x51af33,_0x42c36c,_0x537b93,_0x1eb8f2=0x0,_0x3a2fc7='0',_0x163249=_0x30ae92&&[],_0x1829d9=[],_0x5e7046=_0x307961,_0x39de03=_0x30ae92||_0x5c6b86&&_0x9a51a3['find']['TAG']('*',_0x5268ea),_0x24a60d=_0x144875+=null==_0x5e7046?0x1:Math['random']()||0.1,_0xda26f2=_0x39de03['length'];
for(_0x5268ea&&(_0x307961=_0x1c2a64===_0x20029e||_0x1c2a64||_0x5268ea);
_0x3a2fc7!==_0xda26f2&&null!=(_0x51af33=_0x39de03[_0x3a2fc7]);
_0x3a2fc7++){
if(_0x5c6b86&&_0x51af33){
_0x42c36c=0x0;
for(_0x1c2a64||_0x51af33['ownerDocument']===_0x20029e||(_0x2ff97c(_0x51af33),_0x1ed37c=!_0x3fe6d9);
_0x537b93=_0x46938d[_0x42c36c++];
)if(_0x537b93(_0x51af33,_0x1c2a64||_0x20029e,_0x1ed37c)){
_0x3cd1e9['push'](_0x51af33);
break;

}_0x5268ea&&(_0x144875=_0x24a60d);

}_0x574e68&&((_0x51af33=!_0x537b93&&_0x51af33)&&_0x1eb8f2--,_0x30ae92&&_0x163249['push'](_0x51af33));

}if(_0x1eb8f2+=_0x3a2fc7,_0x574e68&&_0x3a2fc7!==_0x1eb8f2){
for(_0x42c36c=0x0;
_0x537b93=_0x28449c[_0x42c36c++];
)_0x537b93(_0x163249,_0x1829d9,_0x1c2a64,_0x1ed37c);
if(_0x30ae92){
if(0x0<_0x1eb8f2)for(;
_0x3a2fc7--;
)_0x163249[_0x3a2fc7]||_0x1829d9[_0x3a2fc7]||(_0x1829d9[_0x3a2fc7]=_0x4a982f['call'](_0x3cd1e9));
_0x1829d9=_0x446dc0(_0x1829d9);

}_0x532dd0['apply'](_0x3cd1e9,_0x1829d9);
_0x5268ea&&!_0x30ae92&&0x0<_0x1829d9['length']&&0x1<_0x1eb8f2+_0x28449c['length']&&_0x4644e4['uniqueSort'](_0x3cd1e9);

}return _0x5268ea&&(_0x144875=_0x24a60d,_0x307961=_0x5e7046),_0x163249;

},_0x1e4fae=_0x574e68?_0xc1a445(_0x1e4fae):_0x1e4fae,_0x1e4fae=_0x46ae92(_0x13093a,_0x1e4fae);
_0x1e4fae['selector']=_0x13093a;

}return _0x1e4fae;

},_0x1fbb76=_0x4644e4['select']=function(_0x3654e0,_0x29ec05,_0x1b1722,_0x16d259){
var _0x4313b3,_0x2a00b1,_0x395e50,_0x716dac,_0x546fde,_0x36f9ff='function'==typeof _0x3654e0&&_0x3654e0,_0x5174d6=!_0x16d259&&_0x1d4749(_0x3654e0=_0x36f9ff['selector']||_0x3654e0);
if(_0x1b1722=_0x1b1722||[],0x1===_0x5174d6['length']){
if(_0x2a00b1=_0x5174d6[0x0]=_0x5174d6[0x0]['slice'](0x0),0x2<_0x2a00b1['length']&&'ID'===(_0x395e50=_0x2a00b1[0x0])['type']&&0x9===_0x29ec05['nodeType']&&_0x3fe6d9&&_0x9a51a3['relative'][_0x2a00b1[0x1]['type']]){
if(_0x29ec05=(_0x9a51a3['find']['ID'](_0x395e50['matches'][0x0]['replace'](_0xbcefc8,_0x5b7437),_0x29ec05)||[])[0x0],!_0x29ec05)return _0x1b1722;
_0x36f9ff&&(_0x29ec05=_0x29ec05['parentNode']);
_0x3654e0=_0x3654e0['slice'](_0x2a00b1['shift']()['value']['length']);

}for(_0x4313b3=_0x196bf3['needsContext']['test'](_0x3654e0)?0x0:_0x2a00b1['length'];
_0x4313b3--&&!(_0x395e50=_0x2a00b1[_0x4313b3],_0x9a51a3['relative'][_0x716dac=_0x395e50['type']]);
)if((_0x546fde=_0x9a51a3['find'][_0x716dac])&&(_0x16d259=_0x546fde(_0x395e50['matches'][0x0]['replace'](_0xbcefc8,_0x5b7437),_0x13604e['test'](_0x2a00b1[0x0]['type'])&&_0x1245a6(_0x29ec05['parentNode'])||_0x29ec05))){
if(_0x2a00b1['splice'](_0x4313b3,0x1),_0x3654e0=_0x16d259['length']&&_0x458737(_0x2a00b1),!_0x3654e0)return _0x532dd0['apply'](_0x1b1722,_0x16d259),_0x1b1722;
break;

}
}return(_0x36f9ff||_0x2a0e30(_0x3654e0,_0x5174d6))(_0x16d259,_0x29ec05,!_0x3fe6d9,_0x1b1722,!_0x29ec05||_0x13604e['test'](_0x3654e0)&&_0x1245a6(_0x29ec05['parentNode'])||_0x29ec05),_0x1b1722;

},_0x3f4ed5['sortStable']=_0x3b1bf2['split']('')['sort'](_0x48ed20)['join']('')===_0x3b1bf2,_0x3f4ed5['detectDuplicates']=!!_0x36ed8e,_0x2ff97c(),_0x3f4ed5['sortDetached']=_0x3dd1b4(function(_0x213139){
return 0x1&_0x213139['compareDocumentPosition'](_0x20029e['createElement']('fieldset'));

}),_0x3dd1b4(function(_0x2f4f30){
return _0x2f4f30['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x2f4f30['firstChild']['getAttribute']('href');

})||_0x147c2f('type|href|height|width',function(_0x3a62a0,_0x5ce597,_0x16a7b1){
if(!_0x16a7b1)return _0x3a62a0['getAttribute'](_0x5ce597,'type'===_0x5ce597['toLowerCase']()?0x1:0x2);

}),_0x3f4ed5['attributes']&&_0x3dd1b4(function(_0x4b9bf7){
return _0x4b9bf7['innerHTML']='<input/>',_0x4b9bf7['firstChild']['setAttribute']('value',''),''===_0x4b9bf7['firstChild']['getAttribute']('value');

})||_0x147c2f('value',function(_0x1e6d85,_0x40b78f,_0x1d46ed){
if(!_0x1d46ed&&'input'===_0x1e6d85['nodeName']['toLowerCase']())return _0x1e6d85['defaultValue'];

}),_0x3dd1b4(function(_0x145a07){
return null==_0x145a07['getAttribute']('disabled');

})||_0x147c2f('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x3126b2,_0x40ff85,_0x313335){
var _0x890785;
if(!_0x313335)return!0x0===_0x3126b2[_0x40ff85]?_0x40ff85['toLowerCase']():(_0x890785=_0x3126b2['getAttributeNode'](_0x40ff85))&&_0x890785['specified']?_0x890785['value']:null;

}),_0x4644e4);
_0x439d29['find']=_0x3ddd4c;
_0x439d29['expr']=_0x3ddd4c['selectors'];
_0x439d29['expr'][':']=_0x439d29['expr']['pseudos'];
_0x439d29['uniqueSort']=_0x439d29['unique']=_0x3ddd4c['uniqueSort'];
_0x439d29['text']=_0x3ddd4c['getText'];
_0x439d29['isXMLDoc']=_0x3ddd4c['isXML'];
_0x439d29['contains']=_0x3ddd4c['contains'];
_0x439d29['escapeSelector']=_0x3ddd4c['escape'];
var _0x23aeef=function(_0x3b3c8f,_0x3c1d45,_0x5dea78){
for(var _0x363d88=[],_0x10d690=void 0x0!==_0x5dea78;
(_0x3b3c8f=_0x3b3c8f[_0x3c1d45])&&0x9!==_0x3b3c8f['nodeType'];
)if(0x1===_0x3b3c8f['nodeType']){
if(_0x10d690&&_0x439d29(_0x3b3c8f)['is'](_0x5dea78))break;
_0x363d88['push'](_0x3b3c8f);

}return _0x363d88;

},_0x2efef=function(_0x1cb388,_0x107163){
for(var _0x16d274=[];
_0x1cb388;
_0x1cb388=_0x1cb388['nextSibling'])0x1===_0x1cb388['nodeType']&&_0x1cb388!==_0x107163&&_0x16d274['push'](_0x1cb388);
return _0x16d274;

},_0x53a5ee=_0x439d29['expr']['match']['needsContext'],_0x247c6a=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x264ce9=/^.[^:#\[\.,]*$/;
_0x439d29['filter']=function(_0x1050d4,_0x4fd189,_0x31dcc4){
var _0x5195e6=_0x4fd189[0x0];
return _0x31dcc4&&(_0x1050d4=':not('+_0x1050d4+')'),0x1===_0x4fd189['length']&&0x1===_0x5195e6['nodeType']?_0x439d29['find']['matchesSelector'](_0x5195e6,_0x1050d4)?[_0x5195e6]:[]:_0x439d29['find']['matches'](_0x1050d4,_0x439d29['grep'](_0x4fd189,function(_0x5ef890){
return 0x1===_0x5ef890['nodeType'];

}));

};
_0x439d29['fn']['extend']({
'find':function(_0x420df0){
var _0x335d9a,_0x108a55,_0x420308=this['length'],_0x416459=this;
if('string'!=typeof _0x420df0)return this['pushStack'](_0x439d29(_0x420df0)['filter'](function(){
for(_0x335d9a=0x0;
_0x335d9a<_0x420308;
_0x335d9a++)if(_0x439d29['contains'](_0x416459[_0x335d9a],this))return!0x0;

}));
_0x108a55=this['pushStack']([]);
for(_0x335d9a=0x0;
_0x335d9a<_0x420308;
_0x335d9a++)_0x439d29['find'](_0x420df0,_0x416459[_0x335d9a],_0x108a55);
return 0x1<_0x420308?_0x439d29['uniqueSort'](_0x108a55):_0x108a55;

},'filter':function(_0x27e00d){
return this['pushStack'](_0x4669db(this,_0x27e00d||[],!0x1));

},'not':function(_0xfe77d7){
return this['pushStack'](_0x4669db(this,_0xfe77d7||[],!0x0));

},'is':function(_0x3af7c5){
return!!_0x4669db(this,'string'==typeof _0x3af7c5&&_0x53a5ee['test'](_0x3af7c5)?_0x439d29(_0x3af7c5):_0x3af7c5||[],!0x1)['length'];

}
});
var _0xa53a28,_0x38780a=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x439d29['fn']['init']=function(_0x31bcf2,_0x3960b4,_0x41ccc2){
var _0x4aa61e,_0x36be45;
if(!_0x31bcf2)return this;
if(_0x41ccc2=_0x41ccc2||_0xa53a28,'string'==typeof _0x31bcf2){
if(_0x4aa61e='<'===_0x31bcf2[0x0]&&'>'===_0x31bcf2[_0x31bcf2['length']-0x1]&&0x3<=_0x31bcf2['length']?[null,_0x31bcf2,null]:_0x38780a['exec'](_0x31bcf2),!_0x4aa61e||!_0x4aa61e[0x1]&&_0x3960b4)return!_0x3960b4||_0x3960b4['jquery']?(_0x3960b4||_0x41ccc2)['find'](_0x31bcf2):this['constructor'](_0x3960b4)['find'](_0x31bcf2);
if(_0x4aa61e[0x1]){
if(_0x3960b4=_0x3960b4 instanceof _0x439d29?_0x3960b4[0x0]:_0x3960b4,_0x439d29['merge'](this,_0x439d29['parseHTML'](_0x4aa61e[0x1],_0x3960b4&&_0x3960b4['nodeType']?_0x3960b4['ownerDocument']||_0x3960b4:_0x53d7da,!0x0)),_0x247c6a['test'](_0x4aa61e[0x1])&&_0x439d29['isPlainObject'](_0x3960b4))for(_0x4aa61e in _0x3960b4)_0x439d29['isFunction'](this[_0x4aa61e])?this[_0x4aa61e](_0x3960b4[_0x4aa61e]):this['attr'](_0x4aa61e,_0x3960b4[_0x4aa61e]);
return this;

}return _0x36be45=_0x53d7da['getElementById'](_0x4aa61e[0x2]),_0x36be45&&(this[0x0]=_0x36be45,this['length']=0x1),this;

}return _0x31bcf2['nodeType']?(this[0x0]=_0x31bcf2,this['length']=0x1,this):_0x439d29['isFunction'](_0x31bcf2)?void 0x0!==_0x41ccc2['ready']?_0x41ccc2['ready'](_0x31bcf2):_0x31bcf2(_0x439d29):_0x439d29['makeArray'](_0x31bcf2,this);

})['prototype']=_0x439d29['fn'];
_0xa53a28=_0x439d29(_0x53d7da);
var _0x3f8716=/^(?:parents|prev(?:Until|All))/,_0x2574ff={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x439d29['fn']['extend']({
'has':function(_0x65a789){
var _0x20c72d=_0x439d29(_0x65a789,this),_0x1fa674=_0x20c72d['length'];
return this['filter'](function(){
for(var _0x94ecb3=0x0;
_0x94ecb3<_0x1fa674;
_0x94ecb3++)if(_0x439d29['contains'](this,_0x20c72d[_0x94ecb3]))return!0x0;

});

},'closest':function(_0x2372e9,_0x145609){
var _0x5e6dee,_0x528215=0x0,_0x15cb69=this['length'],_0x441a41=[],_0x366959='string'!=typeof _0x2372e9&&_0x439d29(_0x2372e9);
if(!_0x53a5ee['test'](_0x2372e9))for(;
_0x528215<_0x15cb69;
_0x528215++)for(_0x5e6dee=this[_0x528215];
_0x5e6dee&&_0x5e6dee!==_0x145609;
_0x5e6dee=_0x5e6dee['parentNode'])if(0xb>_0x5e6dee['nodeType']&&(_0x366959?-0x1<_0x366959['index'](_0x5e6dee):0x1===_0x5e6dee['nodeType']&&_0x439d29['find']['matchesSelector'](_0x5e6dee,_0x2372e9))){
_0x441a41['push'](_0x5e6dee);
break;

}return this['pushStack'](0x1<_0x441a41['length']?_0x439d29['uniqueSort'](_0x441a41):_0x441a41);

},'index':function(_0x58a0c5){
return _0x58a0c5?'string'==typeof _0x58a0c5?_0x4a1bb5['call'](_0x439d29(_0x58a0c5),this[0x0]):_0x4a1bb5['call'](this,_0x58a0c5['jquery']?_0x58a0c5[0x0]:_0x58a0c5):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x1fed82,_0x511b4c){
return this['pushStack'](_0x439d29['uniqueSort'](_0x439d29['merge'](this['get'](),_0x439d29(_0x1fed82,_0x511b4c))));

},'addBack':function(_0x58e125){
return this['add'](null==_0x58e125?this['prevObject']:this['prevObject']['filter'](_0x58e125));

}
});
_0x439d29['each']({
'parent':function(_0x20bd0f){
return(_0x20bd0f=_0x20bd0f['parentNode'])&&0xb!==_0x20bd0f['nodeType']?_0x20bd0f:null;

},'parents':function(_0x371a4e){
return _0x23aeef(_0x371a4e,'parentNode');

},'parentsUntil':function(_0x30941b,_0x303783,_0x5e909f){
return _0x23aeef(_0x30941b,'parentNode',_0x5e909f);

},'next':function(_0x4af525){
return _0xd3a8d6(_0x4af525,'nextSibling');

},'prev':function(_0x194ad9){
return _0xd3a8d6(_0x194ad9,'previousSibling');

},'nextAll':function(_0x48a4aa){
return _0x23aeef(_0x48a4aa,'nextSibling');

},'prevAll':function(_0x2d9946){
return _0x23aeef(_0x2d9946,'previousSibling');

},'nextUntil':function(_0x3d5508,_0x233c78,_0x2a395e){
return _0x23aeef(_0x3d5508,'nextSibling',_0x2a395e);

},'prevUntil':function(_0x477300,_0x5d7adc,_0x437aa7){
return _0x23aeef(_0x477300,'previousSibling',_0x437aa7);

},'siblings':function(_0x134cd8){
return _0x2efef((_0x134cd8['parentNode']||{

})['firstChild'],_0x134cd8);

},'children':function(_0x333eb9){
return _0x2efef(_0x333eb9['firstChild']);

},'contents':function(_0x5dc53c){
return _0x3d966a(_0x5dc53c,'iframe')?_0x5dc53c['contentDocument']:(_0x3d966a(_0x5dc53c,'template')&&(_0x5dc53c=_0x5dc53c['content']||_0x5dc53c),_0x439d29['merge']([],_0x5dc53c['childNodes']));

}
},function(_0x46af80,_0x3ebfc9){
_0x439d29['fn'][_0x46af80]=function(_0x4cce41,_0x581ba7){
var _0x5b97a7=_0x439d29['map'](this,_0x3ebfc9,_0x4cce41);
return'Until'!==_0x46af80['slice'](-0x5)&&(_0x581ba7=_0x4cce41),_0x581ba7&&'string'==typeof _0x581ba7&&(_0x5b97a7=_0x439d29['filter'](_0x581ba7,_0x5b97a7)),0x1<this['length']&&(_0x2574ff[_0x46af80]||_0x439d29['uniqueSort'](_0x5b97a7),_0x3f8716['test'](_0x46af80)&&_0x5b97a7['reverse']()),this['pushStack'](_0x5b97a7);

};

});
var _0x4a8bfa=/[^\x20\t\r\n\f]+/g;
_0x439d29['Callbacks']=function(_0x536f95){
var _0x5e1422;
if('string'==typeof _0x536f95){
var _0x35339c={

};
_0x5e1422=(_0x439d29['each'](_0x536f95['match'](_0x4a8bfa)||[],function(_0xe6be2d,_0x3a63f9){
_0x35339c[_0x3a63f9]=!0x0;

}),_0x35339c);

}else _0x5e1422=_0x439d29['extend']({

},_0x536f95);
_0x536f95=_0x5e1422;
var _0x17d6ae,_0x518587,_0x2ae8e1,_0xfe11b2,_0x21e137=[],_0x455dd=[],_0x13d68e=-0x1,_0x203d04=function(){
_0xfe11b2=_0xfe11b2||_0x536f95['once'];
for(_0x2ae8e1=_0x17d6ae=!0x0;
_0x455dd['length'];
_0x13d68e=-0x1)for(_0x518587=_0x455dd['shift']();
++_0x13d68e<_0x21e137['length'];
)!0x1===_0x21e137[_0x13d68e]['apply'](_0x518587[0x0],_0x518587[0x1])&&_0x536f95['stopOnFalse']&&(_0x13d68e=_0x21e137['length'],_0x518587=!0x1);
_0x536f95['memory']||(_0x518587=!0x1);
_0x17d6ae=!0x1;
_0xfe11b2&&(_0x21e137=_0x518587?[]:'');

},_0x510935={
'add':function(){
return _0x21e137&&(_0x518587&&!_0x17d6ae&&(_0x13d68e=_0x21e137['length']-0x1,_0x455dd['push'](_0x518587)),function _0x25d8e7(_0x1f2410){
_0x439d29['each'](_0x1f2410,function(_0x7e321e,_0x37b43a){
_0x439d29['isFunction'](_0x37b43a)?_0x536f95['unique']&&_0x510935['has'](_0x37b43a)||_0x21e137['push'](_0x37b43a):_0x37b43a&&_0x37b43a['length']&&'string'!==_0x439d29['type'](_0x37b43a)&&_0x25d8e7(_0x37b43a);

});

}(arguments),_0x518587&&!_0x17d6ae&&_0x203d04()),this;

},'remove':function(){
return _0x439d29['each'](arguments,function(_0x597663,_0x849bad){
for(var _0x1b3faf;
-0x1<(_0x1b3faf=_0x439d29['inArray'](_0x849bad,_0x21e137,_0x1b3faf));
)_0x21e137['splice'](_0x1b3faf,0x1),_0x1b3faf<=_0x13d68e&&_0x13d68e--;

}),this;

},'has':function(_0x314ff4){
return _0x314ff4?-0x1<_0x439d29['inArray'](_0x314ff4,_0x21e137):0x0<_0x21e137['length'];

},'empty':function(){
return _0x21e137&&(_0x21e137=[]),this;

},'disable':function(){
return _0xfe11b2=_0x455dd=[],_0x21e137=_0x518587='',this;

},'disabled':function(){
return!_0x21e137;

},'lock':function(){
return _0xfe11b2=_0x455dd=[],_0x518587||_0x17d6ae||(_0x21e137=_0x518587=''),this;

},'locked':function(){
return!!_0xfe11b2;

},'fireWith':function(_0x366c70,_0x4e052a){
return _0xfe11b2||(_0x4e052a=_0x4e052a||[],_0x4e052a=[_0x366c70,_0x4e052a['slice']?_0x4e052a['slice']():_0x4e052a],_0x455dd['push'](_0x4e052a),_0x17d6ae||_0x203d04()),this;

},'fire':function(){
return _0x510935['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x2ae8e1;

}
};
return _0x510935;

};
_0x439d29['extend']({
'Deferred':function(_0x5d28eb){
var _0x35ec67=[['notify','progress',_0x439d29['Callbacks']('memory'),_0x439d29['Callbacks']('memory'),0x2],['resolve','done',_0x439d29['Callbacks']('once\x20memory'),_0x439d29['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x439d29['Callbacks']('once\x20memory'),_0x439d29['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2d484d='pending',_0x213960={
'state':function(){
return _0x2d484d;

},'always':function(){
return _0x4989fb['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x41b987){
return _0x213960['then'](null,_0x41b987);

},'pipe':function(){
var _0x13278f=arguments;
return _0x439d29['Deferred'](function(_0x3aa82e){
_0x439d29['each'](_0x35ec67,function(_0x24e181,_0x1d05ce){
var _0xf7b0f1=_0x439d29['isFunction'](_0x13278f[_0x1d05ce[0x4]])&&_0x13278f[_0x1d05ce[0x4]];
_0x4989fb[_0x1d05ce[0x1]](function(){
var _0x160691=_0xf7b0f1&&_0xf7b0f1['apply'](this,arguments);
_0x160691&&_0x439d29['isFunction'](_0x160691['promise'])?_0x160691['promise']()['progress'](_0x3aa82e['notify'])['done'](_0x3aa82e['resolve'])['fail'](_0x3aa82e['reject']):_0x3aa82e[_0x1d05ce[0x0]+'With'](this,_0xf7b0f1?[_0x160691]:arguments);

});

});
_0x13278f=null;

})['promise']();

},'then':function(_0x97501e,_0xc030fe,_0xa55f4d){
function _0x19a9d9(_0x265101,_0x593938,_0x773c07,_0x4ddb62){
return function(){
var _0x97c7dc=this,_0x1d16b5=arguments,_0x28979c=function(){
var _0x114724,_0x2ac706;
if(!(_0x265101<_0x33da97)){
if(_0x114724=_0x773c07['apply'](_0x97c7dc,_0x1d16b5),_0x114724===_0x593938['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2ac706=_0x114724&&('object'==typeof _0x114724||'function'==typeof _0x114724)&&_0x114724['then'];
_0x439d29['isFunction'](_0x2ac706)?_0x4ddb62?_0x2ac706['call'](_0x114724,_0x19a9d9(_0x33da97,_0x593938,_0x56c231,_0x4ddb62),_0x19a9d9(_0x33da97,_0x593938,_0x20cb44,_0x4ddb62)):(_0x33da97++,_0x2ac706['call'](_0x114724,_0x19a9d9(_0x33da97,_0x593938,_0x56c231,_0x4ddb62),_0x19a9d9(_0x33da97,_0x593938,_0x20cb44,_0x4ddb62),_0x19a9d9(_0x33da97,_0x593938,_0x56c231,_0x593938['notifyWith']))):(_0x773c07!==_0x56c231&&(_0x97c7dc=void 0x0,_0x1d16b5=[_0x114724]),(_0x4ddb62||_0x593938['resolveWith'])(_0x97c7dc,_0x1d16b5));

}
},_0x135231=_0x4ddb62?_0x28979c:function(){
try{
_0x28979c();

}catch(_0x30a82f){
_0x439d29['Deferred']['exceptionHook']&&_0x439d29['Deferred']['exceptionHook'](_0x30a82f,_0x135231['stackTrace']),_0x265101+0x1>=_0x33da97&&(_0x773c07!==_0x20cb44&&(_0x97c7dc=void 0x0,_0x1d16b5=[_0x30a82f]),_0x593938['rejectWith'](_0x97c7dc,_0x1d16b5));

}
};
_0x265101?_0x135231():(_0x439d29['Deferred']['getStackHook']&&(_0x135231['stackTrace']=_0x439d29['Deferred']['getStackHook']()),_0x14076a['setTimeout'](_0x135231));

};

}var _0x33da97=0x0;
return _0x439d29['Deferred'](function(_0x445a67){
_0x35ec67[0x0][0x3]['add'](_0x19a9d9(0x0,_0x445a67,_0x439d29['isFunction'](_0xa55f4d)?_0xa55f4d:_0x56c231,_0x445a67['notifyWith']));
_0x35ec67[0x1][0x3]['add'](_0x19a9d9(0x0,_0x445a67,_0x439d29['isFunction'](_0x97501e)?_0x97501e:_0x56c231));
_0x35ec67[0x2][0x3]['add'](_0x19a9d9(0x0,_0x445a67,_0x439d29['isFunction'](_0xc030fe)?_0xc030fe:_0x20cb44));

})['promise']();

},'promise':function(_0xdb77e0){
return null!=_0xdb77e0?_0x439d29['extend'](_0xdb77e0,_0x213960):_0x213960;

}
},_0x4989fb={

};
return _0x439d29['each'](_0x35ec67,function(_0xa436f2,_0xd98c29){
var _0x6609ba=_0xd98c29[0x2],_0x48ffda=_0xd98c29[0x5];
_0x213960[_0xd98c29[0x1]]=_0x6609ba['add'];
_0x48ffda&&_0x6609ba['add'](function(){
_0x2d484d=_0x48ffda;

},_0x35ec67[0x3-_0xa436f2][0x2]['disable'],_0x35ec67[0x0][0x2]['lock']);
_0x6609ba['add'](_0xd98c29[0x3]['fire']);
_0x4989fb[_0xd98c29[0x0]]=function(){
return _0x4989fb[_0xd98c29[0x0]+'With'](this===_0x4989fb?void 0x0:this,arguments),this;

};
_0x4989fb[_0xd98c29[0x0]+'With']=_0x6609ba['fireWith'];

}),_0x213960['promise'](_0x4989fb),_0x5d28eb&&_0x5d28eb['call'](_0x4989fb,_0x4989fb),_0x4989fb;

},'when':function(_0x349344){
var _0x296645=arguments['length'],_0x10cc83=_0x296645,_0x377c0d=Array(_0x10cc83),_0x25d7c2=_0x423bf3['call'](arguments),_0x53c3c0=_0x439d29['Deferred'](),_0xb32d85=function(_0x4e752c){
return function(_0x588e12){
_0x377c0d[_0x4e752c]=this;
_0x25d7c2[_0x4e752c]=0x1<arguments['length']?_0x423bf3['call'](arguments):_0x588e12;
--_0x296645||_0x53c3c0['resolveWith'](_0x377c0d,_0x25d7c2);

};

};
if(0x1>=_0x296645&&(_0x11b28e(_0x349344,_0x53c3c0['done'](_0xb32d85(_0x10cc83))['resolve'],_0x53c3c0['reject'],!_0x296645),'pending'===_0x53c3c0['state']()||_0x439d29['isFunction'](_0x25d7c2[_0x10cc83]&&_0x25d7c2[_0x10cc83]['then'])))return _0x53c3c0['then']();
for(;
_0x10cc83--;
)_0x11b28e(_0x25d7c2[_0x10cc83],_0xb32d85(_0x10cc83),_0x53c3c0['reject']);
return _0x53c3c0['promise']();

}
});
var _0x11fc50=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x439d29['Deferred']['exceptionHook']=function(_0x356635,_0x42cc88){
_0x14076a['console']&&_0x14076a['console']['warn']&&_0x356635&&_0x11fc50['test'](_0x356635['name'])&&_0x14076a['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x356635['message'],_0x356635['stack'],_0x42cc88);

};
_0x439d29['readyException']=function(_0x7858f2){
_0x14076a['setTimeout'](function(){
throw _0x7858f2;

});

};
var _0x48e1d5=_0x439d29['Deferred']();
_0x439d29['fn']['ready']=function(_0x5e5296){
return _0x48e1d5['then'](_0x5e5296)['catch'](function(_0x3cc426){
_0x439d29['readyException'](_0x3cc426);

}),this;

};
_0x439d29['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x2c8f6f){
(!0x0===_0x2c8f6f?--_0x439d29['readyWait']:_0x439d29['isReady'])||(_0x439d29['isReady']=!0x0,!0x0!==_0x2c8f6f&&0x0<--_0x439d29['readyWait']||_0x48e1d5['resolveWith'](_0x53d7da,[_0x439d29]));

}
});
_0x439d29['ready']['then']=_0x48e1d5['then'];
'complete'===_0x53d7da['readyState']||'loading'!==_0x53d7da['readyState']&&!_0x53d7da['documentElement']['doScroll']?_0x14076a['setTimeout'](_0x439d29['ready']):(_0x53d7da['addEventListener']('DOMContentLoaded',_0x21727f),_0x14076a['addEventListener']('load',_0x21727f));
var _0x5c1a72=function(_0x1943df,_0x8cb075,_0x35e5e8,_0x16301d,_0x24c868,_0x566047,_0x4b1c5d){
var _0x5266a0=0x0,_0x472e49=_0x1943df['length'],_0x171489=null==_0x35e5e8;
if('object'===_0x439d29['type'](_0x35e5e8))for(_0x5266a0 in(_0x24c868=!0x0,_0x35e5e8))_0x5c1a72(_0x1943df,_0x8cb075,_0x5266a0,_0x35e5e8[_0x5266a0],!0x0,_0x566047,_0x4b1c5d);
else if(void 0x0!==_0x16301d&&(_0x24c868=!0x0,_0x439d29['isFunction'](_0x16301d)||(_0x4b1c5d=!0x0),_0x171489&&(_0x4b1c5d?(_0x8cb075['call'](_0x1943df,_0x16301d),_0x8cb075=null):(_0x171489=_0x8cb075,_0x8cb075=function(_0x2df227,_0x2d6cb2,_0x557f5b){
return _0x171489['call'](_0x439d29(_0x2df227),_0x557f5b);

})),_0x8cb075))for(;
_0x5266a0<_0x472e49;
_0x5266a0++)_0x8cb075(_0x1943df[_0x5266a0],_0x35e5e8,_0x4b1c5d?_0x16301d:_0x16301d['call'](_0x1943df[_0x5266a0],_0x5266a0,_0x8cb075(_0x1943df[_0x5266a0],_0x35e5e8)));
return _0x24c868?_0x1943df:_0x171489?_0x8cb075['call'](_0x1943df):_0x472e49?_0x8cb075(_0x1943df[0x0],_0x35e5e8):_0x566047;

},_0x34e1ca=function(_0x2356aa){
return 0x1===_0x2356aa['nodeType']||0x9===_0x2356aa['nodeType']||!+_0x2356aa['nodeType'];

};
_0x2d8194['uid']=0x1;
_0x2d8194['prototype']={
'cache':function(_0xdfff00){
var _0x785c54=_0xdfff00[this['expando']];
return _0x785c54||(_0x785c54={

},_0x34e1ca(_0xdfff00)&&(_0xdfff00['nodeType']?_0xdfff00[this['expando']]=_0x785c54:Object['defineProperty'](_0xdfff00,this['expando'],{
'value':_0x785c54,'configurable':!0x0
}))),_0x785c54;

},'set':function(_0x2ded05,_0x58e413,_0x3434e7){
var _0x2c7672;
_0x2ded05=this['cache'](_0x2ded05);
if('string'==typeof _0x58e413)_0x2ded05[_0x439d29['camelCase'](_0x58e413)]=_0x3434e7;
else for(_0x2c7672 in _0x58e413)_0x2ded05[_0x439d29['camelCase'](_0x2c7672)]=_0x58e413[_0x2c7672];
return _0x2ded05;

},'get':function(_0x1afe86,_0x48682d){
return void 0x0===_0x48682d?this['cache'](_0x1afe86):_0x1afe86[this['expando']]&&_0x1afe86[this['expando']][_0x439d29['camelCase'](_0x48682d)];

},'access':function(_0x153b5d,_0xbbce30,_0xdafb02){
return void 0x0===_0xbbce30||_0xbbce30&&'string'==typeof _0xbbce30&&void 0x0===_0xdafb02?this['get'](_0x153b5d,_0xbbce30):(this['set'](_0x153b5d,_0xbbce30,_0xdafb02),void 0x0!==_0xdafb02?_0xdafb02:_0xbbce30);

},'remove':function(_0x522445,_0x5713c9){
var _0x5a4b6a,_0x533bfa=_0x522445[this['expando']];
if(void 0x0!==_0x533bfa){
if(void 0x0!==_0x5713c9){
Array['isArray'](_0x5713c9)?_0x5713c9=_0x5713c9['map'](_0x439d29['camelCase']):(_0x5713c9=_0x439d29['camelCase'](_0x5713c9),_0x5713c9=_0x5713c9 in _0x533bfa?[_0x5713c9]:_0x5713c9['match'](_0x4a8bfa)||[]);
for(_0x5a4b6a=_0x5713c9['length'];
_0x5a4b6a--;
)delete _0x533bfa[_0x5713c9[_0x5a4b6a]];

}(void 0x0===_0x5713c9||_0x439d29['isEmptyObject'](_0x533bfa))&&(_0x522445['nodeType']?_0x522445[this['expando']]=void 0x0:delete _0x522445[this['expando']]);

}
},'hasData':function(_0x4ff3b5){
_0x4ff3b5=_0x4ff3b5[this['expando']];
return void 0x0!==_0x4ff3b5&&!_0x439d29['isEmptyObject'](_0x4ff3b5);

}
};
var _0x2fbbc3=new _0x2d8194(),_0xaa152f=new _0x2d8194(),_0x3eae18=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x49b917=/[A-Z]/g;
_0x439d29['extend']({
'hasData':function(_0x23926e){
return _0xaa152f['hasData'](_0x23926e)||_0x2fbbc3['hasData'](_0x23926e);

},'data':function(_0x49904,_0x484e1,_0x20f5c3){
return _0xaa152f['access'](_0x49904,_0x484e1,_0x20f5c3);

},'removeData':function(_0x2a9d64,_0x3e736d){
_0xaa152f['remove'](_0x2a9d64,_0x3e736d);

},'_data':function(_0x16b48e,_0x3b2375,_0x26ec1a){
return _0x2fbbc3['access'](_0x16b48e,_0x3b2375,_0x26ec1a);

},'_removeData':function(_0x3b0444,_0x31e8f0){
_0x2fbbc3['remove'](_0x3b0444,_0x31e8f0);

}
});
_0x439d29['fn']['extend']({
'data':function(_0x611ff2,_0x49b9cf){
var _0x1884f4,_0x2f7c57,_0x1210b4,_0x5aafdb=this[0x0],_0x2dc439=_0x5aafdb&&_0x5aafdb['attributes'];
if(void 0x0===_0x611ff2){
if(this['length']&&(_0x1210b4=_0xaa152f['get'](_0x5aafdb),0x1===_0x5aafdb['nodeType']&&!_0x2fbbc3['get'](_0x5aafdb,'hasDataAttrs'))){
for(_0x1884f4=_0x2dc439['length'];
_0x1884f4--;
)_0x2dc439[_0x1884f4]&&(_0x2f7c57=_0x2dc439[_0x1884f4]['name'],0x0===_0x2f7c57['indexOf']('data-')&&(_0x2f7c57=_0x439d29['camelCase'](_0x2f7c57['slice'](0x5)),_0x605bc1(_0x5aafdb,_0x2f7c57,_0x1210b4[_0x2f7c57])));
_0x2fbbc3['set'](_0x5aafdb,'hasDataAttrs',!0x0);

}return _0x1210b4;

}return'object'==typeof _0x611ff2?this['each'](function(){
_0xaa152f['set'](this,_0x611ff2);

}):_0x5c1a72(this,function(_0x2a1c04){
var _0x1bffd6;
if(_0x5aafdb&&void 0x0===_0x2a1c04){
if((_0x1bffd6=_0xaa152f['get'](_0x5aafdb,_0x611ff2),void 0x0!==_0x1bffd6)||(_0x1bffd6=_0x605bc1(_0x5aafdb,_0x611ff2),void 0x0!==_0x1bffd6))return _0x1bffd6;

}else this['each'](function(){
_0xaa152f['set'](this,_0x611ff2,_0x2a1c04);

});

},null,_0x49b9cf,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x42cfb9){
return this['each'](function(){
_0xaa152f['remove'](this,_0x42cfb9);

});

}
});
_0x439d29['extend']({
'queue':function(_0x471329,_0x35cae4,_0x47e2da){
var _0x524ba8;
if(_0x471329)return _0x35cae4=(_0x35cae4||'fx')+'queue',_0x524ba8=_0x2fbbc3['get'](_0x471329,_0x35cae4),_0x47e2da&&(!_0x524ba8||Array['isArray'](_0x47e2da)?_0x524ba8=_0x2fbbc3['access'](_0x471329,_0x35cae4,_0x439d29['makeArray'](_0x47e2da)):_0x524ba8['push'](_0x47e2da)),_0x524ba8||[];

},'dequeue':function(_0x359478,_0x1e4c7a){
_0x1e4c7a=_0x1e4c7a||'fx';
var _0x19af8e=_0x439d29['queue'](_0x359478,_0x1e4c7a),_0x1b7420=_0x19af8e['length'],_0x23c571=_0x19af8e['shift'](),_0x10b154=_0x439d29['_queueHooks'](_0x359478,_0x1e4c7a),_0x4416ca=function(){
_0x439d29['dequeue'](_0x359478,_0x1e4c7a);

};
'inprogress'===_0x23c571&&(_0x23c571=_0x19af8e['shift'](),_0x1b7420--);
_0x23c571&&('fx'===_0x1e4c7a&&_0x19af8e['unshift']('inprogress'),delete _0x10b154['stop'],_0x23c571['call'](_0x359478,_0x4416ca,_0x10b154));
!_0x1b7420&&_0x10b154&&_0x10b154['empty']['fire']();

},'_queueHooks':function(_0xb56117,_0x52c355){
var _0x5f028f=_0x52c355+'queueHooks';
return _0x2fbbc3['get'](_0xb56117,_0x5f028f)||_0x2fbbc3['access'](_0xb56117,_0x5f028f,{
'empty':_0x439d29['Callbacks']('once\x20memory')['add'](function(){
_0x2fbbc3['remove'](_0xb56117,[_0x52c355+'queue',_0x5f028f]);

})
});

}
});
_0x439d29['fn']['extend']({
'queue':function(_0x503446,_0x4ef594){
var _0x3290e1=0x2;
return'string'!=typeof _0x503446&&(_0x4ef594=_0x503446,_0x503446='fx',_0x3290e1--),arguments['length']<_0x3290e1?_0x439d29['queue'](this[0x0],_0x503446):void 0x0===_0x4ef594?this:this['each'](function(){
var _0x1848dd=_0x439d29['queue'](this,_0x503446,_0x4ef594);
_0x439d29['_queueHooks'](this,_0x503446);
'fx'===_0x503446&&'inprogress'!==_0x1848dd[0x0]&&_0x439d29['dequeue'](this,_0x503446);

});

},'dequeue':function(_0x4e6451){
return this['each'](function(){
_0x439d29['dequeue'](this,_0x4e6451);

});

},'clearQueue':function(_0x440716){
return this['queue'](_0x440716||'fx',[]);

},'promise':function(_0x2c0d8b,_0x5d2512){
var _0x203698,_0x14449b=0x1,_0x3d358c=_0x439d29['Deferred'](),_0x186942=this,_0x2035b4=this['length'],_0x115c9d=function(){
--_0x14449b||_0x3d358c['resolveWith'](_0x186942,[_0x186942]);

};
'string'!=typeof _0x2c0d8b&&(_0x5d2512=_0x2c0d8b,_0x2c0d8b=void 0x0);
for(_0x2c0d8b=_0x2c0d8b||'fx';
_0x2035b4--;
)(_0x203698=_0x2fbbc3['get'](_0x186942[_0x2035b4],_0x2c0d8b+'queueHooks'))&&_0x203698['empty']&&(_0x14449b++,_0x203698['empty']['add'](_0x115c9d));
return _0x115c9d(),_0x3d358c['promise'](_0x5d2512);

}
});
var _0x400c8e=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x5c3f45=RegExp('^(?:([+-])=|)('+_0x400c8e+')([a-z%]*)$','i'),_0x4e8dcc=['Top','Right','Bottom','Left'],_0x2b6f12=function(_0x3a04c8,_0x50e98f){
return _0x3a04c8=_0x50e98f||_0x3a04c8,'none'===_0x3a04c8['style']['display']||''===_0x3a04c8['style']['display']&&_0x439d29['contains'](_0x3a04c8['ownerDocument'],_0x3a04c8)&&'none'===_0x439d29['css'](_0x3a04c8,'display');

},_0x281d2f=function(_0xebc55d,_0x5382a5,_0x43197f,_0x4bb303){
var _0x3a355b,_0x4481a8={

};
for(_0x3a355b in _0x5382a5)_0x4481a8[_0x3a355b]=_0xebc55d['style'][_0x3a355b],_0xebc55d['style'][_0x3a355b]=_0x5382a5[_0x3a355b];
_0x43197f=_0x43197f['apply'](_0xebc55d,_0x4bb303||[]);
for(_0x3a355b in _0x5382a5)_0xebc55d['style'][_0x3a355b]=_0x4481a8[_0x3a355b];
return _0x43197f;

},_0x228b81={

};
_0x439d29['fn']['extend']({
'show':function(){
return _0x3d38fd(this,!0x0);

},'hide':function(){
return _0x3d38fd(this);

},'toggle':function(_0x169ddf){
return'boolean'==typeof _0x169ddf?_0x169ddf?this['show']():this['hide']():this['each'](function(){
_0x2b6f12(this)?_0x439d29(this)['show']():_0x439d29(this)['hide']();

});

}
});
var _0x5d61a5=/^(?:checkbox|radio)$/i,_0x42dac2=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x44552a=/^$|\/(?:java|ecma)script/i,_0x3fafe2={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x3fafe2['optgroup']=_0x3fafe2['option'];
_0x3fafe2['tbody']=_0x3fafe2['tfoot']=_0x3fafe2['colgroup']=_0x3fafe2['caption']=_0x3fafe2['thead'];
_0x3fafe2['th']=_0x3fafe2['td'];
var _0x454013=/<|&#?\w+;
/,_0x42298e=_0x53d7da['createDocumentFragment']()['appendChild'](_0x53d7da['createElement']('div')),_0x45d8f1=_0x53d7da['createElement']('input');
_0x45d8f1['setAttribute']('type','radio');
_0x45d8f1['setAttribute']('checked','checked');
_0x45d8f1['setAttribute']('name','t');
_0x42298e['appendChild'](_0x45d8f1);
_0x301145['checkClone']=_0x42298e['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x42298e['innerHTML']='<textarea>x</textarea>';
_0x301145['noCloneChecked']=!!_0x42298e['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x3656a3=_0x53d7da['documentElement'],_0x4657e4=/^key/,_0x3478d2=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x7db2d7=/^([^.]*)(?:\.(.+)|)/;
_0x439d29['event']={
'global':{

},'add':function(_0x55d230,_0x35f49d,_0x3e7ffc,_0x31811a,_0x306b0c){
var _0x1fcdf9,_0x2d873c,_0x315dac,_0x44b7bb,_0x1c3a59,_0x15dd8b,_0xcbf740,_0x51a450,_0x13d055,_0x1ba7eb;
if(_0x1c3a59=_0x2fbbc3['get'](_0x55d230)){
_0x3e7ffc['handler']&&(_0x1fcdf9=_0x3e7ffc,_0x3e7ffc=_0x1fcdf9['handler'],_0x306b0c=_0x1fcdf9['selector']);
_0x306b0c&&_0x439d29['find']['matchesSelector'](_0x3656a3,_0x306b0c);
_0x3e7ffc['guid']||(_0x3e7ffc['guid']=_0x439d29['guid']++);
(_0x44b7bb=_0x1c3a59['events'])||(_0x44b7bb=_0x1c3a59['events']={

});
(_0x2d873c=_0x1c3a59['handle'])||(_0x2d873c=_0x1c3a59['handle']=function(_0x19e0fc){
return'undefined'!=typeof _0x439d29&&_0x439d29['event']['triggered']!==_0x19e0fc['type']?_0x439d29['event']['dispatch']['apply'](_0x55d230,arguments):void 0x0;

});
_0x35f49d=(_0x35f49d||'')['match'](_0x4a8bfa)||[''];
for(_0x1c3a59=_0x35f49d['length'];
_0x1c3a59--;
)_0x315dac=_0x7db2d7['exec'](_0x35f49d[_0x1c3a59])||[],_0x13d055=_0x1ba7eb=_0x315dac[0x1],_0x315dac=(_0x315dac[0x2]||'')['split']('.')['sort'](),_0x13d055&&(_0xcbf740=_0x439d29['event']['special'][_0x13d055]||{

},_0x13d055=(_0x306b0c?_0xcbf740['delegateType']:_0xcbf740['bindType'])||_0x13d055,_0xcbf740=_0x439d29['event']['special'][_0x13d055]||{

},_0x15dd8b=_0x439d29['extend']({
'type':_0x13d055,'origType':_0x1ba7eb,'data':_0x31811a,'handler':_0x3e7ffc,'guid':_0x3e7ffc['guid'],'selector':_0x306b0c,'needsContext':_0x306b0c&&_0x439d29['expr']['match']['needsContext']['test'](_0x306b0c),'namespace':_0x315dac['join']('.')
},_0x1fcdf9),(_0x51a450=_0x44b7bb[_0x13d055])||(_0x51a450=_0x44b7bb[_0x13d055]=[],_0x51a450['delegateCount']=0x0,_0xcbf740['setup']&&!0x1!==_0xcbf740['setup']['call'](_0x55d230,_0x31811a,_0x315dac,_0x2d873c)||_0x55d230['addEventListener']&&_0x55d230['addEventListener'](_0x13d055,_0x2d873c)),_0xcbf740['add']&&(_0xcbf740['add']['call'](_0x55d230,_0x15dd8b),_0x15dd8b['handler']['guid']||(_0x15dd8b['handler']['guid']=_0x3e7ffc['guid'])),_0x306b0c?_0x51a450['splice'](_0x51a450['delegateCount']++,0x0,_0x15dd8b):_0x51a450['push'](_0x15dd8b),_0x439d29['event']['global'][_0x13d055]=!0x0);

}
},'remove':function(_0x568347,_0x3f85cf,_0xd1af00,_0xb64c71,_0x27ddff){
var _0x30023c,_0x42c1e0,_0x53a6d8,_0x5ed238,_0x20a95c,_0x4b01be,_0x1b8c11,_0x594ae9,_0x5c24bd,_0x440178,_0x102415,_0x4729e4=_0x2fbbc3['hasData'](_0x568347)&&_0x2fbbc3['get'](_0x568347);
if(_0x4729e4&&(_0x5ed238=_0x4729e4['events'])){
_0x3f85cf=(_0x3f85cf||'')['match'](_0x4a8bfa)||[''];
for(_0x20a95c=_0x3f85cf['length'];
_0x20a95c--;
)if(_0x53a6d8=_0x7db2d7['exec'](_0x3f85cf[_0x20a95c])||[],_0x5c24bd=_0x102415=_0x53a6d8[0x1],_0x440178=(_0x53a6d8[0x2]||'')['split']('.')['sort'](),_0x5c24bd){
_0x1b8c11=_0x439d29['event']['special'][_0x5c24bd]||{

};
_0x5c24bd=(_0xb64c71?_0x1b8c11['delegateType']:_0x1b8c11['bindType'])||_0x5c24bd;
_0x594ae9=_0x5ed238[_0x5c24bd]||[];
_0x53a6d8=_0x53a6d8[0x2]&&RegExp('(^|\x5c.)'+_0x440178['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x42c1e0=_0x30023c=_0x594ae9['length'];
_0x30023c--;
)_0x4b01be=_0x594ae9[_0x30023c],!_0x27ddff&&_0x102415!==_0x4b01be['origType']||_0xd1af00&&_0xd1af00['guid']!==_0x4b01be['guid']||_0x53a6d8&&!_0x53a6d8['test'](_0x4b01be['namespace'])||_0xb64c71&&_0xb64c71!==_0x4b01be['selector']&&('**'!==_0xb64c71||!_0x4b01be['selector'])||(_0x594ae9['splice'](_0x30023c,0x1),_0x4b01be['selector']&&_0x594ae9['delegateCount']--,_0x1b8c11['remove']&&_0x1b8c11['remove']['call'](_0x568347,_0x4b01be));
_0x42c1e0&&!_0x594ae9['length']&&(_0x1b8c11['teardown']&&!0x1!==_0x1b8c11['teardown']['call'](_0x568347,_0x440178,_0x4729e4['handle'])||_0x439d29['removeEvent'](_0x568347,_0x5c24bd,_0x4729e4['handle']),delete _0x5ed238[_0x5c24bd]);

}else for(_0x5c24bd in _0x5ed238)_0x439d29['event']['remove'](_0x568347,_0x5c24bd+_0x3f85cf[_0x20a95c],_0xd1af00,_0xb64c71,!0x0);
_0x439d29['isEmptyObject'](_0x5ed238)&&_0x2fbbc3['remove'](_0x568347,'handle\x20events');

}
},'dispatch':function(_0x4bfc2c){
var _0x5ad618=_0x439d29['event']['fix'](_0x4bfc2c),_0x4c11ec,_0x1c21e2,_0x5a21c2,_0xe64dce,_0x432459,_0x2e6f5f,_0x497dd2=Array(arguments['length']);
_0x1c21e2=(_0x2fbbc3['get'](this,'events')||{

})[_0x5ad618['type']]||[];
var _0x568b93=_0x439d29['event']['special'][_0x5ad618['type']]||{

};
_0x497dd2[0x0]=_0x5ad618;
for(_0x4c11ec=0x1;
_0x4c11ec<arguments['length'];
_0x4c11ec++)_0x497dd2[_0x4c11ec]=arguments[_0x4c11ec];
if(_0x5ad618['delegateTarget']=this,!_0x568b93['preDispatch']||!0x1!==_0x568b93['preDispatch']['call'](this,_0x5ad618)){
_0x2e6f5f=_0x439d29['event']['handlers']['call'](this,_0x5ad618,_0x1c21e2);
for(_0x4c11ec=0x0;
(_0xe64dce=_0x2e6f5f[_0x4c11ec++])&&!_0x5ad618['isPropagationStopped']();
){
_0x5ad618['currentTarget']=_0xe64dce['elem'];
for(_0x1c21e2=0x0;
(_0x432459=_0xe64dce['handlers'][_0x1c21e2++])&&!_0x5ad618['isImmediatePropagationStopped']();
)_0x5ad618['rnamespace']&&!_0x5ad618['rnamespace']['test'](_0x432459['namespace'])||(_0x5ad618['handleObj']=_0x432459,_0x5ad618['data']=_0x432459['data'],_0x5a21c2=((_0x439d29['event']['special'][_0x432459['origType']]||{

})['handle']||_0x432459['handler'])['apply'](_0xe64dce['elem'],_0x497dd2),void 0x0!==_0x5a21c2&&!0x1===(_0x5ad618['result']=_0x5a21c2)&&(_0x5ad618['preventDefault'](),_0x5ad618['stopPropagation']()));

}return _0x568b93['postDispatch']&&_0x568b93['postDispatch']['call'](this,_0x5ad618),_0x5ad618['result'];

}
},'handlers':function(_0x5b4b05,_0x49871f){
var _0x2f9323,_0x20b8a3,_0x12eebe,_0x390381,_0x520d18,_0x4d0dab=[],_0x2d87a3=_0x49871f['delegateCount'],_0x1c4d6b=_0x5b4b05['target'];
if(_0x2d87a3&&_0x1c4d6b['nodeType']&&!('click'===_0x5b4b05['type']&&0x1<=_0x5b4b05['button']))for(;
_0x1c4d6b!==this;
_0x1c4d6b=_0x1c4d6b['parentNode']||this)if(0x1===_0x1c4d6b['nodeType']&&('click'!==_0x5b4b05['type']||!0x0!==_0x1c4d6b['disabled'])){
_0x390381=[];
_0x520d18={

};
for(_0x2f9323=0x0;
_0x2f9323<_0x2d87a3;
_0x2f9323++)_0x20b8a3=_0x49871f[_0x2f9323],_0x12eebe=_0x20b8a3['selector']+'\x20',void 0x0===_0x520d18[_0x12eebe]&&(_0x520d18[_0x12eebe]=_0x20b8a3['needsContext']?-0x1<_0x439d29(_0x12eebe,this)['index'](_0x1c4d6b):_0x439d29['find'](_0x12eebe,this,null,[_0x1c4d6b])['length']),_0x520d18[_0x12eebe]&&_0x390381['push'](_0x20b8a3);
_0x390381['length']&&_0x4d0dab['push']({
'elem':_0x1c4d6b,'handlers':_0x390381
});

}return _0x1c4d6b=this,_0x2d87a3<_0x49871f['length']&&_0x4d0dab['push']({
'elem':_0x1c4d6b,'handlers':_0x49871f['slice'](_0x2d87a3)
}),_0x4d0dab;

},'addProp':function(_0x472128,_0x25fa02){
Object['defineProperty'](_0x439d29['Event']['prototype'],_0x472128,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x439d29['isFunction'](_0x25fa02)?function(){
if(this['originalEvent'])return _0x25fa02(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x472128];

},'set':function(_0x79bbd5){
Object['defineProperty'](this,_0x472128,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x79bbd5
});

}
});

},'fix':function(_0x105e6d){
return _0x105e6d[_0x439d29['expando']]?_0x105e6d:new _0x439d29['Event'](_0x105e6d);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x53023e()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x53023e()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x3d966a(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x59395b){
return _0x3d966a(_0x59395b['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x3cdd07){
void 0x0!==_0x3cdd07['result']&&_0x3cdd07['originalEvent']&&(_0x3cdd07['originalEvent']['returnValue']=_0x3cdd07['result']);

}
}
}
};
_0x439d29['removeEvent']=function(_0x1da843,_0x2c4e13,_0x44e435){
_0x1da843['removeEventListener']&&_0x1da843['removeEventListener'](_0x2c4e13,_0x44e435);

};
_0x439d29['Event']=function(_0x520b66,_0x2daa5c){
return this instanceof _0x439d29['Event']?(_0x520b66&&_0x520b66['type']?(this['originalEvent']=_0x520b66,this['type']=_0x520b66['type'],this['isDefaultPrevented']=_0x520b66['defaultPrevented']||void 0x0===_0x520b66['defaultPrevented']&&!0x1===_0x520b66['returnValue']?_0x50f2ce:_0x1a9448,this['target']=_0x520b66['target']&&0x3===_0x520b66['target']['nodeType']?_0x520b66['target']['parentNode']:_0x520b66['target'],this['currentTarget']=_0x520b66['currentTarget'],this['relatedTarget']=_0x520b66['relatedTarget']):this['type']=_0x520b66,_0x2daa5c&&_0x439d29['extend'](this,_0x2daa5c),this['timeStamp']=_0x520b66&&_0x520b66['timeStamp']||_0x439d29['now'](),void(this[_0x439d29['expando']]=!0x0)):new _0x439d29['Event'](_0x520b66,_0x2daa5c);

};
_0x439d29['Event']['prototype']={
'constructor':_0x439d29['Event'],'isDefaultPrevented':_0x1a9448,'isPropagationStopped':_0x1a9448,'isImmediatePropagationStopped':_0x1a9448,'isSimulated':!0x1,'preventDefault':function(){
var _0x2f0666=this['originalEvent'];
this['isDefaultPrevented']=_0x50f2ce;
_0x2f0666&&!this['isSimulated']&&_0x2f0666['preventDefault']();

},'stopPropagation':function(){
var _0x535892=this['originalEvent'];
this['isPropagationStopped']=_0x50f2ce;
_0x535892&&!this['isSimulated']&&_0x535892['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x579472=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x50f2ce;
_0x579472&&!this['isSimulated']&&_0x579472['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x439d29['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x46c4cd){
var _0x4ef3ff=_0x46c4cd['button'];
return null==_0x46c4cd['which']&&_0x4657e4['test'](_0x46c4cd['type'])?null!=_0x46c4cd['charCode']?_0x46c4cd['charCode']:_0x46c4cd['keyCode']:!_0x46c4cd['which']&&void 0x0!==_0x4ef3ff&&_0x3478d2['test'](_0x46c4cd['type'])?0x1&_0x4ef3ff?0x1:0x2&_0x4ef3ff?0x3:0x4&_0x4ef3ff?0x2:0x0:_0x46c4cd['which'];

}
},_0x439d29['event']['addProp']);
_0x439d29['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1f9d29,_0x1ac79f){
_0x439d29['event']['special'][_0x1f9d29]={
'delegateType':_0x1ac79f,'bindType':_0x1ac79f,'handle':function(_0x29ea6f){
var _0x4658a4,_0xde1cd7=_0x29ea6f['relatedTarget'],_0x2999fa=_0x29ea6f['handleObj'];
return _0xde1cd7&&(_0xde1cd7===this||_0x439d29['contains'](this,_0xde1cd7))||(_0x29ea6f['type']=_0x2999fa['origType'],_0x4658a4=_0x2999fa['handler']['apply'](this,arguments),_0x29ea6f['type']=_0x1ac79f),_0x4658a4;

}
};

});
_0x439d29['fn']['extend']({
'on':function(_0x47a0f7,_0x1047be,_0x3c78be,_0x41d19a){
return _0x6fd38e(this,_0x47a0f7,_0x1047be,_0x3c78be,_0x41d19a);

},'one':function(_0x16cea5,_0x595cb6,_0x194370,_0x56c58c){
return _0x6fd38e(this,_0x16cea5,_0x595cb6,_0x194370,_0x56c58c,0x1);

},'off':function(_0xdc538e,_0x230423,_0x3645bb){
var _0x1264dc,_0x52f518;
if(_0xdc538e&&_0xdc538e['preventDefault']&&_0xdc538e['handleObj'])return _0x1264dc=_0xdc538e['handleObj'],_0x439d29(_0xdc538e['delegateTarget'])['off'](_0x1264dc['namespace']?_0x1264dc['origType']+'.'+_0x1264dc['namespace']:_0x1264dc['origType'],_0x1264dc['selector'],_0x1264dc['handler']),this;
if('object'==typeof _0xdc538e){
for(_0x52f518 in _0xdc538e)this['off'](_0x52f518,_0x230423,_0xdc538e[_0x52f518]);
return this;

}return!0x1!==_0x230423&&'function'!=typeof _0x230423||(_0x3645bb=_0x230423,_0x230423=void 0x0),!0x1===_0x3645bb&&(_0x3645bb=_0x1a9448),this['each'](function(){
_0x439d29['event']['remove'](this,_0xdc538e,_0x3645bb,_0x230423);

});

}
});
var _0x881b31=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x274ad3=/<script|<style|<link/i,_0x7cb4a3=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x49a1bc=/^true\/(.*)/,_0x466446=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x439d29['extend']({
'htmlPrefilter':function(_0x25b81d){
return _0x25b81d['replace'](_0x881b31,'<$1></$2>');

},'clone':function(_0x2757c6,_0x38dc52,_0x4b34cf){
var _0x105292,_0x46b3b1,_0x91bfc,_0xf05787,_0x203765=_0x2757c6['cloneNode'](!0x0),_0x230cf4=_0x439d29['contains'](_0x2757c6['ownerDocument'],_0x2757c6);
if(!_0x301145['noCloneChecked']&&!(0x1!==_0x2757c6['nodeType']&&0xb!==_0x2757c6['nodeType']||_0x439d29['isXMLDoc'](_0x2757c6))){
_0xf05787=_0x2c03a7(_0x203765);
_0x91bfc=_0x2c03a7(_0x2757c6);
_0x105292=0x0;
for(_0x46b3b1=_0x91bfc['length'];
_0x105292<_0x46b3b1;
_0x105292++){
var _0x4f2828=_0x91bfc[_0x105292],_0x580002=_0xf05787[_0x105292],_0x2cb22d=_0x580002['nodeName']['toLowerCase']();
'input'===_0x2cb22d&&_0x5d61a5['test'](_0x4f2828['type'])?_0x580002['checked']=_0x4f2828['checked']:'input'!==_0x2cb22d&&'textarea'!==_0x2cb22d||(_0x580002['defaultValue']=_0x4f2828['defaultValue']);

}
}if(_0x38dc52)if(_0x4b34cf){
_0x91bfc=_0x91bfc||_0x2c03a7(_0x2757c6);
_0xf05787=_0xf05787||_0x2c03a7(_0x203765);
_0x105292=0x0;
for(_0x46b3b1=_0x91bfc['length'];
_0x105292<_0x46b3b1;
_0x105292++)_0x3ab36d(_0x91bfc[_0x105292],_0xf05787[_0x105292]);

}else _0x3ab36d(_0x2757c6,_0x203765);
return _0xf05787=_0x2c03a7(_0x203765,'script'),0x0<_0xf05787['length']&&_0x4a28c8(_0xf05787,!_0x230cf4&&_0x2c03a7(_0x2757c6,'script')),_0x203765;

},'cleanData':function(_0x2c89bf){
for(var _0x469db7,_0x1936a0,_0x504031,_0x413a55=_0x439d29['event']['special'],_0x507284=0x0;
void 0x0!==(_0x1936a0=_0x2c89bf[_0x507284]);
_0x507284++)if(_0x34e1ca(_0x1936a0)){
if(_0x469db7=_0x1936a0[_0x2fbbc3['expando']]){
if(_0x469db7['events'])for(_0x504031 in _0x469db7['events'])_0x413a55[_0x504031]?_0x439d29['event']['remove'](_0x1936a0,_0x504031):_0x439d29['removeEvent'](_0x1936a0,_0x504031,_0x469db7['handle']);
_0x1936a0[_0x2fbbc3['expando']]=void 0x0;

}_0x1936a0[_0xaa152f['expando']]&&(_0x1936a0[_0xaa152f['expando']]=void 0x0);

}
}
});
_0x439d29['fn']['extend']({
'detach':function(_0x4d145c){
return _0x6f4172(this,_0x4d145c,!0x0);

},'remove':function(_0x336121){
return _0x6f4172(this,_0x336121);

},'text':function(_0x527c39){
return _0x5c1a72(this,function(_0x1e4422){
return void 0x0===_0x1e4422?_0x439d29['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x1e4422);

});

},null,_0x527c39,arguments['length']);

},'append':function(){
return _0x836898(this,arguments,function(_0x36d38e){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x43d425(this,_0x36d38e)['appendChild'](_0x36d38e);

});

},'prepend':function(){
return _0x836898(this,arguments,function(_0x9f3275){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x475b7f=_0x43d425(this,_0x9f3275);
_0x475b7f['insertBefore'](_0x9f3275,_0x475b7f['firstChild']);

}
});

},'before':function(){
return _0x836898(this,arguments,function(_0x7cb99b){
this['parentNode']&&this['parentNode']['insertBefore'](_0x7cb99b,this);

});

},'after':function(){
return _0x836898(this,arguments,function(_0x52366c){
this['parentNode']&&this['parentNode']['insertBefore'](_0x52366c,this['nextSibling']);

});

},'empty':function(){
for(var _0x56d351,_0x3ebca7=0x0;
null!=(_0x56d351=this[_0x3ebca7]);
_0x3ebca7++)0x1===_0x56d351['nodeType']&&(_0x439d29['cleanData'](_0x2c03a7(_0x56d351,!0x1)),_0x56d351['textContent']='');
return this;

},'clone':function(_0x400f44,_0x259f58){
return _0x400f44=null!=_0x400f44&&_0x400f44,_0x259f58=null==_0x259f58?_0x400f44:_0x259f58,this['map'](function(){
return _0x439d29['clone'](this,_0x400f44,_0x259f58);

});

},'html':function(_0x34a9ef){
return _0x5c1a72(this,function(_0x434eec){
var _0x4341f1=this[0x0]||{

},_0x15e3fe=0x0,_0x1c80f3=this['length'];
if(void 0x0===_0x434eec&&0x1===_0x4341f1['nodeType'])return _0x4341f1['innerHTML'];
if('string'==typeof _0x434eec&&!_0x274ad3['test'](_0x434eec)&&!_0x3fafe2[(_0x42dac2['exec'](_0x434eec)||['',''])[0x1]['toLowerCase']()]){
_0x434eec=_0x439d29['htmlPrefilter'](_0x434eec);
try{
for(;
_0x15e3fe<_0x1c80f3;
_0x15e3fe++)_0x4341f1=this[_0x15e3fe]||{

},0x1===_0x4341f1['nodeType']&&(_0x439d29['cleanData'](_0x2c03a7(_0x4341f1,!0x1)),_0x4341f1['innerHTML']=_0x434eec);
_0x4341f1=0x0;

}catch(_0x1aa05b){

}
}_0x4341f1&&this['empty']()['append'](_0x434eec);

},null,_0x34a9ef,arguments['length']);

},'replaceWith':function(){
var _0x2a8086=[];
return _0x836898(this,arguments,function(_0x40c133){
var _0x463f43=this['parentNode'];
0x0>_0x439d29['inArray'](this,_0x2a8086)&&(_0x439d29['cleanData'](_0x2c03a7(this)),_0x463f43&&_0x463f43['replaceChild'](_0x40c133,this));

},_0x2a8086);

}
});
_0x439d29['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x365f07,_0x47cbd9){
_0x439d29['fn'][_0x365f07]=function(_0x44576b){
for(var _0x442855=[],_0x27babe=_0x439d29(_0x44576b),_0x4411ef=_0x27babe['length']-0x1,_0x1231e1=0x0;
_0x1231e1<=_0x4411ef;
_0x1231e1++)_0x44576b=_0x1231e1===_0x4411ef?this:this['clone'](!0x0),_0x439d29(_0x27babe[_0x1231e1])[_0x47cbd9](_0x44576b),_0x42ba4a['apply'](_0x442855,_0x44576b['get']());
return this['pushStack'](_0x442855);

};

});
var _0x22d6df=/^margin/,_0x6c051=RegExp('^('+_0x400c8e+')(?!px)[a-z%]+$','i'),_0x2349c1=function(_0x5b8e6b){
var _0x25a5f4=_0x5b8e6b['ownerDocument']['defaultView'];
return _0x25a5f4&&_0x25a5f4['opener']||(_0x25a5f4=_0x14076a),_0x25a5f4['getComputedStyle'](_0x5b8e6b);

},_0x34b972=function(){
if(_0x4c99fe){
_0x4c99fe['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x4c99fe['innerHTML']='';
_0x3656a3['appendChild'](_0x48a827);
var _0x199f98=_0x14076a['getComputedStyle'](_0x4c99fe);
_0x17e028='1%'!==_0x199f98['top'];
_0x3d30e0='2px'===_0x199f98['marginLeft'];
_0x33c02a='4px'===_0x199f98['width'];
_0x4c99fe['style']['marginRight']='50%';
_0x5875f3='4px'===_0x199f98['marginRight'];
_0x3656a3['removeChild'](_0x48a827);
_0x4c99fe=null;

}
},_0x17e028,_0x33c02a,_0x5875f3,_0x3d30e0,_0x48a827=_0x53d7da['createElement']('div'),_0x4c99fe=_0x53d7da['createElement']('div');
_0x4c99fe['style']&&(_0x4c99fe['style']['backgroundClip']='content-box',_0x4c99fe['cloneNode'](!0x0)['style']['backgroundClip']='',_0x301145['clearCloneStyle']='content-box'===_0x4c99fe['style']['backgroundClip'],_0x48a827['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x48a827['appendChild'](_0x4c99fe),_0x439d29['extend'](_0x301145,{
'pixelPosition':function(){
return _0x34b972(),_0x17e028;

},'boxSizingReliable':function(){
return _0x34b972(),_0x33c02a;

},'pixelMarginRight':function(){
return _0x34b972(),_0x5875f3;

},'reliableMarginLeft':function(){
return _0x34b972(),_0x3d30e0;

}
}));
!0x0;
var _0x2362ec=/^(none|table(?!-c[ea]).+)/,_0x1d00e0=/^--/,_0x232a59={
'position':'absolute','visibility':'hidden','display':'block'
},_0x5130c6={
'letterSpacing':'0','fontWeight':'400'
},_0x31d31c=['Webkit','Moz','ms'],_0x49f88a=_0x53d7da['createElement']('div')['style'];
_0x439d29['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x1650af,_0x295afb){
if(_0x295afb){
var _0x14d188=_0xe7e718(_0x1650af,'opacity');
return''===_0x14d188?'1':_0x14d188;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x44243e,_0x40dcaa,_0x265846,_0x3eaae2){
if(_0x44243e&&0x3!==_0x44243e['nodeType']&&0x8!==_0x44243e['nodeType']&&_0x44243e['style']){
var _0x32b2f1,_0x4b2815,_0x16d0e6,_0xf5eeec=_0x439d29['camelCase'](_0x40dcaa),_0x2c999e=_0x1d00e0['test'](_0x40dcaa),_0x130ac9=_0x44243e['style'];
return _0x2c999e||(_0x40dcaa=_0x4cd73b(_0xf5eeec)),_0x16d0e6=_0x439d29['cssHooks'][_0x40dcaa]||_0x439d29['cssHooks'][_0xf5eeec],void 0x0===_0x265846?_0x16d0e6&&'get'in _0x16d0e6&&void 0x0!==(_0x32b2f1=_0x16d0e6['get'](_0x44243e,!0x1,_0x3eaae2))?_0x32b2f1:_0x130ac9[_0x40dcaa]:(_0x4b2815=typeof _0x265846,'string'===_0x4b2815&&(_0x32b2f1=_0x5c3f45['exec'](_0x265846))&&_0x32b2f1[0x1]&&(_0x265846=_0x541178(_0x44243e,_0x40dcaa,_0x32b2f1),_0x4b2815='number'),null!=_0x265846&&_0x265846===_0x265846&&('number'===_0x4b2815&&(_0x265846+=_0x32b2f1&&_0x32b2f1[0x3]||(_0x439d29['cssNumber'][_0xf5eeec]?'':'px')),_0x301145['clearCloneStyle']||''!==_0x265846||0x0!==_0x40dcaa['indexOf']('background')||(_0x130ac9[_0x40dcaa]='inherit'),_0x16d0e6&&'set'in _0x16d0e6&&void 0x0===(_0x265846=_0x16d0e6['set'](_0x44243e,_0x265846,_0x3eaae2))||(_0x2c999e?_0x130ac9['setProperty'](_0x40dcaa,_0x265846):_0x130ac9[_0x40dcaa]=_0x265846)),void 0x0);

}
},'css':function(_0x56ebdb,_0x2e4fba,_0x5e6b93,_0x6962f4){
var _0x483f17,_0x59068f,_0xa923bd,_0x29e0bf=_0x439d29['camelCase'](_0x2e4fba);
return _0x1d00e0['test'](_0x2e4fba)||(_0x2e4fba=_0x4cd73b(_0x29e0bf)),_0xa923bd=_0x439d29['cssHooks'][_0x2e4fba]||_0x439d29['cssHooks'][_0x29e0bf],_0xa923bd&&'get'in _0xa923bd&&(_0x483f17=_0xa923bd['get'](_0x56ebdb,!0x0,_0x5e6b93)),void 0x0===_0x483f17&&(_0x483f17=_0xe7e718(_0x56ebdb,_0x2e4fba,_0x6962f4)),'normal'===_0x483f17&&_0x2e4fba in _0x5130c6&&(_0x483f17=_0x5130c6[_0x2e4fba]),''===_0x5e6b93||_0x5e6b93?(_0x59068f=parseFloat(_0x483f17),!0x0===_0x5e6b93||isFinite(_0x59068f)?_0x59068f||0x0:_0x483f17):_0x483f17;

}
});
_0x439d29['each'](['height','width'],function(_0x596bad,_0x40deae){
_0x439d29['cssHooks'][_0x40deae]={
'get':function(_0x2b8f8e,_0x2cee38,_0x510c80){
if(_0x2cee38)return!_0x2362ec['test'](_0x439d29['css'](_0x2b8f8e,'display'))||_0x2b8f8e['getClientRects']()['length']&&_0x2b8f8e['getBoundingClientRect']()['width']?_0x4de6c8(_0x2b8f8e,_0x40deae,_0x510c80):_0x281d2f(_0x2b8f8e,_0x232a59,function(){
return _0x4de6c8(_0x2b8f8e,_0x40deae,_0x510c80);

});

},'set':function(_0x5a8c31,_0x30acf4,_0x14cf36){
var _0x3b9671,_0xc18c57=_0x14cf36&&_0x2349c1(_0x5a8c31);
_0x14cf36=_0x14cf36&&_0x2f3bc7(_0x5a8c31,_0x40deae,_0x14cf36,'border-box'===_0x439d29['css'](_0x5a8c31,'boxSizing',!0x1,_0xc18c57),_0xc18c57);
return _0x14cf36&&(_0x3b9671=_0x5c3f45['exec'](_0x30acf4))&&'px'!==(_0x3b9671[0x3]||'px')&&(_0x5a8c31['style'][_0x40deae]=_0x30acf4,_0x30acf4=_0x439d29['css'](_0x5a8c31,_0x40deae)),_0x54f9a6(_0x5a8c31,_0x30acf4,_0x14cf36);

}
};

});
_0x439d29['cssHooks']['marginLeft']=_0x34f13e(_0x301145['reliableMarginLeft'],function(_0x4a6020,_0x51884c){
if(_0x51884c)return(parseFloat(_0xe7e718(_0x4a6020,'marginLeft'))||_0x4a6020['getBoundingClientRect']()['left']-_0x281d2f(_0x4a6020,{
'marginLeft':0x0
},function(){
return _0x4a6020['getBoundingClientRect']()['left'];

}))+'px';

});
_0x439d29['each']({
'margin':'','padding':'','border':'Width'
},function(_0x59ef82,_0x1e18ca){
_0x439d29['cssHooks'][_0x59ef82+_0x1e18ca]={
'expand':function(_0x1983c2){
var _0x5900fc=0x0,_0x5a5e79={

};
for(_0x1983c2='string'==typeof _0x1983c2?_0x1983c2['split']('\x20'):[_0x1983c2];
0x4>_0x5900fc;
_0x5900fc++)_0x5a5e79[_0x59ef82+_0x4e8dcc[_0x5900fc]+_0x1e18ca]=_0x1983c2[_0x5900fc]||_0x1983c2[_0x5900fc-0x2]||_0x1983c2[0x0];
return _0x5a5e79;

}
};
_0x22d6df['test'](_0x59ef82)||(_0x439d29['cssHooks'][_0x59ef82+_0x1e18ca]['set']=_0x54f9a6);

});
_0x439d29['fn']['extend']({
'css':function(_0x3ba106,_0x32e9c9){
return _0x5c1a72(this,function(_0x20911d,_0x1af344,_0x6b6765){
var _0x524a16,_0x53bffb={

},_0x80d376=0x0;
if(Array['isArray'](_0x1af344)){
_0x6b6765=_0x2349c1(_0x20911d);
for(_0x524a16=_0x1af344['length'];
_0x80d376<_0x524a16;
_0x80d376++)_0x53bffb[_0x1af344[_0x80d376]]=_0x439d29['css'](_0x20911d,_0x1af344[_0x80d376],!0x1,_0x6b6765);
return _0x53bffb;

}return void 0x0!==_0x6b6765?_0x439d29['style'](_0x20911d,_0x1af344,_0x6b6765):_0x439d29['css'](_0x20911d,_0x1af344);

},_0x3ba106,_0x32e9c9,0x1<arguments['length']);

}
});
_0x439d29['Tween']=_0x2da38f;
_0x2da38f['prototype']={
'constructor':_0x2da38f,'init':function(_0x589a41,_0x330ab8,_0x50562c,_0x4616ac,_0x33b9ab,_0x23990d){
this['elem']=_0x589a41;
this['prop']=_0x50562c;
this['easing']=_0x33b9ab||_0x439d29['easing']['_default'];
this['options']=_0x330ab8;
this['start']=this['now']=this['cur']();
this['end']=_0x4616ac;
this['unit']=_0x23990d||(_0x439d29['cssNumber'][_0x50562c]?'':'px');

},'cur':function(){
var _0x192760=_0x2da38f['propHooks'][this['prop']];
return _0x192760&&_0x192760['get']?_0x192760['get'](this):_0x2da38f['propHooks']['_default']['get'](this);

},'run':function(_0x13dce2){
var _0x4cb32b,_0x58453a=_0x2da38f['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x4cb32b=_0x439d29['easing'][this['easing']](_0x13dce2,this['options']['duration']*_0x13dce2,0x0,0x1,this['options']['duration']):this['pos']=_0x4cb32b=_0x13dce2,this['now']=(this['end']-this['start'])*_0x4cb32b+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x58453a&&_0x58453a['set']?_0x58453a['set'](this):_0x2da38f['propHooks']['_default']['set'](this),this;

}
};
_0x2da38f['prototype']['init']['prototype']=_0x2da38f['prototype'];
_0x2da38f['propHooks']={
'_default':{
'get':function(_0x20942a){
var _0x631549;
return 0x1!==_0x20942a['elem']['nodeType']||null!=_0x20942a['elem'][_0x20942a['prop']]&&null==_0x20942a['elem']['style'][_0x20942a['prop']]?_0x20942a['elem'][_0x20942a['prop']]:(_0x631549=_0x439d29['css'](_0x20942a['elem'],_0x20942a['prop'],''),_0x631549&&'auto'!==_0x631549?_0x631549:0x0);

},'set':function(_0x438d6f){
_0x439d29['fx']['step'][_0x438d6f['prop']]?_0x439d29['fx']['step'][_0x438d6f['prop']](_0x438d6f):0x1!==_0x438d6f['elem']['nodeType']||null==_0x438d6f['elem']['style'][_0x439d29['cssProps'][_0x438d6f['prop']]]&&!_0x439d29['cssHooks'][_0x438d6f['prop']]?_0x438d6f['elem'][_0x438d6f['prop']]=_0x438d6f['now']:_0x439d29['style'](_0x438d6f['elem'],_0x438d6f['prop'],_0x438d6f['now']+_0x438d6f['unit']);

}
}
};
_0x2da38f['propHooks']['scrollTop']=_0x2da38f['propHooks']['scrollLeft']={
'set':function(_0x1035e8){
_0x1035e8['elem']['nodeType']&&_0x1035e8['elem']['parentNode']&&(_0x1035e8['elem'][_0x1035e8['prop']]=_0x1035e8['now']);

}
};
_0x439d29['easing']={
'linear':function(_0x2331fe){
return _0x2331fe;

},'swing':function(_0x306504){
return 0.5-Math['cos'](_0x306504*Math['PI'])/0x2;

},'_default':'swing'
};
_0x439d29['fx']=_0x2da38f['prototype']['init'];
_0x439d29['fx']['step']={

};
var _0x438237,_0x2d8c10,_0x28fc47=/^(?:toggle|show|hide)$/,_0x56257b=/queueHooks$/;
_0x439d29['Animation']=_0x439d29['extend'](_0x5d9147,{
'tweeners':{
'*':[function(_0x168d2a,_0x4666e9){
var _0xd7931b=this['createTween'](_0x168d2a,_0x4666e9);
return _0x541178(_0xd7931b['elem'],_0x168d2a,_0x5c3f45['exec'](_0x4666e9),_0xd7931b),_0xd7931b;

}]
},'tweener':function(_0x5a60ad,_0x331bbc){
_0x439d29['isFunction'](_0x5a60ad)?(_0x331bbc=_0x5a60ad,_0x5a60ad=['*']):_0x5a60ad=_0x5a60ad['match'](_0x4a8bfa);
for(var _0x29bccd,_0x45f2dd=0x0,_0x387d9f=_0x5a60ad['length'];
_0x45f2dd<_0x387d9f;
_0x45f2dd++)_0x29bccd=_0x5a60ad[_0x45f2dd],_0x5d9147['tweeners'][_0x29bccd]=_0x5d9147['tweeners'][_0x29bccd]||[],_0x5d9147['tweeners'][_0x29bccd]['unshift'](_0x331bbc);

},'prefilters':[function(_0x4c9748,_0x265b5d,_0x59564c){
var _0x2340d4,_0x1fc7e7,_0x17189a,_0x483e2f,_0x214198,_0x2bb40b,_0x56c48c,_0x294c3f,_0xa29ef5='width'in _0x265b5d||'height'in _0x265b5d,_0x5ac7c5=this,_0x594a4f={

},_0x110f4e=_0x4c9748['style'],_0xebaa31=_0x4c9748['nodeType']&&_0x2b6f12(_0x4c9748),_0x2c9578=_0x2fbbc3['get'](_0x4c9748,'fxshow');
_0x59564c['queue']||(_0x483e2f=_0x439d29['_queueHooks'](_0x4c9748,'fx'),null==_0x483e2f['unqueued']&&(_0x483e2f['unqueued']=0x0,_0x214198=_0x483e2f['empty']['fire'],_0x483e2f['empty']['fire']=function(){
_0x483e2f['unqueued']||_0x214198();

}),_0x483e2f['unqueued']++,_0x5ac7c5['always'](function(){
_0x5ac7c5['always'](function(){
_0x483e2f['unqueued']--;
_0x439d29['queue'](_0x4c9748,'fx')['length']||_0x483e2f['empty']['fire']();

});

}));
for(_0x2340d4 in _0x265b5d)if(_0x1fc7e7=_0x265b5d[_0x2340d4],_0x28fc47['test'](_0x1fc7e7)){
if(delete _0x265b5d[_0x2340d4],_0x17189a=_0x17189a||'toggle'===_0x1fc7e7,_0x1fc7e7===(_0xebaa31?'hide':'show')){
if('show'!==_0x1fc7e7||!_0x2c9578||void 0x0===_0x2c9578[_0x2340d4])continue;
_0xebaa31=!0x0;

}_0x594a4f[_0x2340d4]=_0x2c9578&&_0x2c9578[_0x2340d4]||_0x439d29['style'](_0x4c9748,_0x2340d4);

}if(_0x2bb40b=!_0x439d29['isEmptyObject'](_0x265b5d),_0x2bb40b||!_0x439d29['isEmptyObject'](_0x594a4f))for(_0x2340d4 in(_0xa29ef5&&0x1===_0x4c9748['nodeType']&&(_0x59564c['overflow']=[_0x110f4e['overflow'],_0x110f4e['overflowX'],_0x110f4e['overflowY']],_0x56c48c=_0x2c9578&&_0x2c9578['display'],null==_0x56c48c&&(_0x56c48c=_0x2fbbc3['get'](_0x4c9748,'display')),_0x294c3f=_0x439d29['css'](_0x4c9748,'display'),'none'===_0x294c3f&&(_0x56c48c?_0x294c3f=_0x56c48c:(_0x3d38fd([_0x4c9748],!0x0),_0x56c48c=_0x4c9748['style']['display']||_0x56c48c,_0x294c3f=_0x439d29['css'](_0x4c9748,'display'),_0x3d38fd([_0x4c9748]))),('inline'===_0x294c3f||'inline-block'===_0x294c3f&&null!=_0x56c48c)&&'none'===_0x439d29['css'](_0x4c9748,'float')&&(_0x2bb40b||(_0x5ac7c5['done'](function(){
_0x110f4e['display']=_0x56c48c;

}),null==_0x56c48c&&(_0x294c3f=_0x110f4e['display'],_0x56c48c='none'===_0x294c3f?'':_0x294c3f)),_0x110f4e['display']='inline-block')),_0x59564c['overflow']&&(_0x110f4e['overflow']='hidden',_0x5ac7c5['always'](function(){
_0x110f4e['overflow']=_0x59564c['overflow'][0x0];
_0x110f4e['overflowX']=_0x59564c['overflow'][0x1];
_0x110f4e['overflowY']=_0x59564c['overflow'][0x2];

})),_0x2bb40b=!0x1,_0x594a4f))_0x2bb40b||(_0x2c9578?'hidden'in _0x2c9578&&(_0xebaa31=_0x2c9578['hidden']):_0x2c9578=_0x2fbbc3['access'](_0x4c9748,'fxshow',{
'display':_0x56c48c
}),_0x17189a&&(_0x2c9578['hidden']=!_0xebaa31),_0xebaa31&&_0x3d38fd([_0x4c9748],!0x0),_0x5ac7c5['done'](function(){
_0xebaa31||_0x3d38fd([_0x4c9748]);
_0x2fbbc3['remove'](_0x4c9748,'fxshow');
for(_0x2340d4 in _0x594a4f)_0x439d29['style'](_0x4c9748,_0x2340d4,_0x594a4f[_0x2340d4]);

})),_0x2bb40b=_0x1e5e05(_0xebaa31?_0x2c9578[_0x2340d4]:0x0,_0x2340d4,_0x5ac7c5),_0x2340d4 in _0x2c9578||(_0x2c9578[_0x2340d4]=_0x2bb40b['start'],_0xebaa31&&(_0x2bb40b['end']=_0x2bb40b['start'],_0x2bb40b['start']=0x0));

}],'prefilter':function(_0x56afa9,_0x355267){
_0x355267?_0x5d9147['prefilters']['unshift'](_0x56afa9):_0x5d9147['prefilters']['push'](_0x56afa9);

}
});
_0x439d29['speed']=function(_0xf80216,_0xd0b7c1,_0x4ad5c9){
var _0x12ebf6=_0xf80216&&'object'==typeof _0xf80216?_0x439d29['extend']({

},_0xf80216):{
'complete':_0x4ad5c9||!_0x4ad5c9&&_0xd0b7c1||_0x439d29['isFunction'](_0xf80216)&&_0xf80216,'duration':_0xf80216,'easing':_0x4ad5c9&&_0xd0b7c1||_0xd0b7c1&&!_0x439d29['isFunction'](_0xd0b7c1)&&_0xd0b7c1
};
return _0x439d29['fx']['off']?_0x12ebf6['duration']=0x0:'number'!=typeof _0x12ebf6['duration']&&(_0x12ebf6['duration']in _0x439d29['fx']['speeds']?_0x12ebf6['duration']=_0x439d29['fx']['speeds'][_0x12ebf6['duration']]:_0x12ebf6['duration']=_0x439d29['fx']['speeds']['_default']),null!=_0x12ebf6['queue']&&!0x0!==_0x12ebf6['queue']||(_0x12ebf6['queue']='fx'),_0x12ebf6['old']=_0x12ebf6['complete'],_0x12ebf6['complete']=function(){
_0x439d29['isFunction'](_0x12ebf6['old'])&&_0x12ebf6['old']['call'](this);
_0x12ebf6['queue']&&_0x439d29['dequeue'](this,_0x12ebf6['queue']);

},_0x12ebf6;

};
_0x439d29['fn']['extend']({
'fadeTo':function(_0x2cc9d5,_0x3af0e8,_0x16dfc9,_0x252ece){
return this['filter'](_0x2b6f12)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x3af0e8
},_0x2cc9d5,_0x16dfc9,_0x252ece);

},'animate':function(_0x3040de,_0x18d129,_0x2e1974,_0x3e7678){
var _0x242479=_0x439d29['isEmptyObject'](_0x3040de),_0x31bdc5=_0x439d29['speed'](_0x18d129,_0x2e1974,_0x3e7678);
_0x18d129=function(){
var _0x2e8a90=_0x5d9147(this,_0x439d29['extend']({

},_0x3040de),_0x31bdc5);
(_0x242479||_0x2fbbc3['get'](this,'finish'))&&_0x2e8a90['stop'](!0x0);

};
return _0x18d129['finish']=_0x18d129,_0x242479||!0x1===_0x31bdc5['queue']?this['each'](_0x18d129):this['queue'](_0x31bdc5['queue'],_0x18d129);

},'stop':function(_0x50c7f7,_0x205ed0,_0x1e514a){
var _0x28fa90=function(_0x52c6b2){
var _0x14f8cb=_0x52c6b2['stop'];
delete _0x52c6b2['stop'];
_0x14f8cb(_0x1e514a);

};
return'string'!=typeof _0x50c7f7&&(_0x1e514a=_0x205ed0,_0x205ed0=_0x50c7f7,_0x50c7f7=void 0x0),_0x205ed0&&!0x1!==_0x50c7f7&&this['queue'](_0x50c7f7||'fx',[]),this['each'](function(){
var _0x5203d5=!0x0,_0xc7da20=null!=_0x50c7f7&&_0x50c7f7+'queueHooks',_0x5505b9=_0x439d29['timers'],_0x330f55=_0x2fbbc3['get'](this);
if(_0xc7da20)_0x330f55[_0xc7da20]&&_0x330f55[_0xc7da20]['stop']&&_0x28fa90(_0x330f55[_0xc7da20]);
else for(_0xc7da20 in _0x330f55)_0x330f55[_0xc7da20]&&_0x330f55[_0xc7da20]['stop']&&_0x56257b['test'](_0xc7da20)&&_0x28fa90(_0x330f55[_0xc7da20]);
for(_0xc7da20=_0x5505b9['length'];
_0xc7da20--;
)_0x5505b9[_0xc7da20]['elem']!==this||null!=_0x50c7f7&&_0x5505b9[_0xc7da20]['queue']!==_0x50c7f7||(_0x5505b9[_0xc7da20]['anim']['stop'](_0x1e514a),_0x5203d5=!0x1,_0x5505b9['splice'](_0xc7da20,0x1));
!_0x5203d5&&_0x1e514a||_0x439d29['dequeue'](this,_0x50c7f7);

});

},'finish':function(_0x392a99){
return!0x1!==_0x392a99&&(_0x392a99=_0x392a99||'fx'),this['each'](function(){
var _0x4fefb5,_0x40b2f8=_0x2fbbc3['get'](this),_0xbc98d7=_0x40b2f8[_0x392a99+'queue'];
_0x4fefb5=_0x40b2f8[_0x392a99+'queueHooks'];
var _0x4af4c7=_0x439d29['timers'],_0x185247=_0xbc98d7?_0xbc98d7['length']:0x0;
_0x40b2f8['finish']=!0x0;
_0x439d29['queue'](this,_0x392a99,[]);
_0x4fefb5&&_0x4fefb5['stop']&&_0x4fefb5['stop']['call'](this,!0x0);
for(_0x4fefb5=_0x4af4c7['length'];
_0x4fefb5--;
)_0x4af4c7[_0x4fefb5]['elem']===this&&_0x4af4c7[_0x4fefb5]['queue']===_0x392a99&&(_0x4af4c7[_0x4fefb5]['anim']['stop'](!0x0),_0x4af4c7['splice'](_0x4fefb5,0x1));
for(_0x4fefb5=0x0;
_0x4fefb5<_0x185247;
_0x4fefb5++)_0xbc98d7[_0x4fefb5]&&_0xbc98d7[_0x4fefb5]['finish']&&_0xbc98d7[_0x4fefb5]['finish']['call'](this);
delete _0x40b2f8['finish'];

});

}
});
_0x439d29['each'](['toggle','show','hide'],function(_0x5a079c,_0x9fd47b){
var _0x373490=_0x439d29['fn'][_0x9fd47b];
_0x439d29['fn'][_0x9fd47b]=function(_0x4e4d8f,_0x477019,_0x113632){
return null==_0x4e4d8f||'boolean'==typeof _0x4e4d8f?_0x373490['apply'](this,arguments):this['animate'](_0x33b076(_0x9fd47b,!0x0),_0x4e4d8f,_0x477019,_0x113632);

};

});
_0x439d29['each']({
'slideDown':_0x33b076('show'),'slideUp':_0x33b076('hide'),'slideToggle':_0x33b076('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x545c6a,_0x49f236){
_0x439d29['fn'][_0x545c6a]=function(_0x1a8284,_0x27f124,_0x28094){
return this['animate'](_0x49f236,_0x1a8284,_0x27f124,_0x28094);

};

});
_0x439d29['timers']=[];
_0x439d29['fx']['tick']=function(){
var _0x4801c3,_0x13088c=0x0,_0xe8e021=_0x439d29['timers'];
for(_0x438237=_0x439d29['now']();
_0x13088c<_0xe8e021['length'];
_0x13088c++)_0x4801c3=_0xe8e021[_0x13088c],_0x4801c3()||_0xe8e021[_0x13088c]!==_0x4801c3||_0xe8e021['splice'](_0x13088c--,0x1);
_0xe8e021['length']||_0x439d29['fx']['stop']();
_0x438237=void 0x0;

};
_0x439d29['fx']['timer']=function(_0x12ba9b){
_0x439d29['timers']['push'](_0x12ba9b);
_0x439d29['fx']['start']();

};
_0x439d29['fx']['interval']=0xd;
_0x439d29['fx']['start']=function(){
_0x2d8c10||(_0x2d8c10=!0x0,_0x56060b());

};
_0x439d29['fx']['stop']=function(){
_0x2d8c10=null;

};
_0x439d29['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x439d29['fn']['delay']=function(_0x18676f,_0xc1a3f9){
return _0x18676f=_0x439d29['fx']?_0x439d29['fx']['speeds'][_0x18676f]||_0x18676f:_0x18676f,_0xc1a3f9=_0xc1a3f9||'fx',this['queue'](_0xc1a3f9,function(_0x561c60,_0x2c0a7c){
var _0x1c51f2=_0x14076a['setTimeout'](_0x561c60,_0x18676f);
_0x2c0a7c['stop']=function(){
_0x14076a['clearTimeout'](_0x1c51f2);

};

});

};
var _0x4ac4fa=_0x53d7da['createElement']('input'),_0x38c43d=_0x53d7da['createElement']('select')['appendChild'](_0x53d7da['createElement']('option'));
_0x4ac4fa['type']='checkbox';
_0x301145['checkOn']=''!==_0x4ac4fa['value'];
_0x301145['optSelected']=_0x38c43d['selected'];
_0x4ac4fa=_0x53d7da['createElement']('input');
_0x4ac4fa['value']='t';
_0x4ac4fa['type']='radio';
_0x301145['radioValue']='t'===_0x4ac4fa['value'];
var _0x30125c,_0x52cff9=_0x439d29['expr']['attrHandle'];
_0x439d29['fn']['extend']({
'attr':function(_0x3c2741,_0x550586){
return _0x5c1a72(this,_0x439d29['attr'],_0x3c2741,_0x550586,0x1<arguments['length']);

},'removeAttr':function(_0x990477){
return this['each'](function(){
_0x439d29['removeAttr'](this,_0x990477);

});

}
});
_0x439d29['extend']({
'attr':function(_0x27336f,_0x44a775,_0x2e5aac){
var _0x343329,_0x41ca09,_0x3fa6f3=_0x27336f['nodeType'];
if(0x3!==_0x3fa6f3&&0x8!==_0x3fa6f3&&0x2!==_0x3fa6f3)return'undefined'==typeof _0x27336f['getAttribute']?_0x439d29['prop'](_0x27336f,_0x44a775,_0x2e5aac):(0x1===_0x3fa6f3&&_0x439d29['isXMLDoc'](_0x27336f)||(_0x41ca09=_0x439d29['attrHooks'][_0x44a775['toLowerCase']()]||(_0x439d29['expr']['match']['bool']['test'](_0x44a775)?_0x30125c:void 0x0)),void 0x0!==_0x2e5aac?null===_0x2e5aac?void _0x439d29['removeAttr'](_0x27336f,_0x44a775):_0x41ca09&&'set'in _0x41ca09&&void 0x0!==(_0x343329=_0x41ca09['set'](_0x27336f,_0x2e5aac,_0x44a775))?_0x343329:(_0x27336f['setAttribute'](_0x44a775,_0x2e5aac+''),_0x2e5aac):_0x41ca09&&'get'in _0x41ca09&&null!==(_0x343329=_0x41ca09['get'](_0x27336f,_0x44a775))?_0x343329:(_0x343329=_0x439d29['find']['attr'](_0x27336f,_0x44a775),null==_0x343329?void 0x0:_0x343329));

},'attrHooks':{
'type':{
'set':function(_0x1cd79f,_0x28e4c6){
if(!_0x301145['radioValue']&&'radio'===_0x28e4c6&&_0x3d966a(_0x1cd79f,'input')){
var _0x4c67fb=_0x1cd79f['value'];
return _0x1cd79f['setAttribute']('type',_0x28e4c6),_0x4c67fb&&(_0x1cd79f['value']=_0x4c67fb),_0x28e4c6;

}
}
}
},'removeAttr':function(_0x5a2c11,_0x2e37f2){
var _0x11c56a,_0x3fb1cb=0x0,_0x33d958=_0x2e37f2&&_0x2e37f2['match'](_0x4a8bfa);
if(_0x33d958&&0x1===_0x5a2c11['nodeType'])for(;
_0x11c56a=_0x33d958[_0x3fb1cb++];
)_0x5a2c11['removeAttribute'](_0x11c56a);

}
});
_0x30125c={
'set':function(_0x3be16c,_0x31cf62,_0x33a5d7){
return!0x1===_0x31cf62?_0x439d29['removeAttr'](_0x3be16c,_0x33a5d7):_0x3be16c['setAttribute'](_0x33a5d7,_0x33a5d7),_0x33a5d7;

}
};
_0x439d29['each'](_0x439d29['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x444ffc,_0x1cf3a3){
var _0xe4e6e9=_0x52cff9[_0x1cf3a3]||_0x439d29['find']['attr'];
_0x52cff9[_0x1cf3a3]=function(_0xc48e2c,_0x178566,_0x3a2a12){
var _0x2803d2,_0x1218eb,_0x3f0505=_0x178566['toLowerCase']();
return _0x3a2a12||(_0x1218eb=_0x52cff9[_0x3f0505],_0x52cff9[_0x3f0505]=_0x2803d2,_0x2803d2=null!=_0xe4e6e9(_0xc48e2c,_0x178566,_0x3a2a12)?_0x3f0505:null,_0x52cff9[_0x3f0505]=_0x1218eb),_0x2803d2;

};

});
var _0x582d54=/^(?:input|select|textarea|button)$/i,_0x4b69d3=/^(?:a|area)$/i;
_0x439d29['fn']['extend']({
'prop':function(_0x14c6c2,_0x9b8061){
return _0x5c1a72(this,_0x439d29['prop'],_0x14c6c2,_0x9b8061,0x1<arguments['length']);

},'removeProp':function(_0x52ca31){
return this['each'](function(){
delete this[_0x439d29['propFix'][_0x52ca31]||_0x52ca31];

});

}
});
_0x439d29['extend']({
'prop':function(_0x297765,_0x410621,_0x1f9fad){
var _0x4bba0a,_0x3d9874,_0x28a5a5=_0x297765['nodeType'];
if(0x3!==_0x28a5a5&&0x8!==_0x28a5a5&&0x2!==_0x28a5a5)return 0x1===_0x28a5a5&&_0x439d29['isXMLDoc'](_0x297765)||(_0x410621=_0x439d29['propFix'][_0x410621]||_0x410621,_0x3d9874=_0x439d29['propHooks'][_0x410621]),void 0x0!==_0x1f9fad?_0x3d9874&&'set'in _0x3d9874&&void 0x0!==(_0x4bba0a=_0x3d9874['set'](_0x297765,_0x1f9fad,_0x410621))?_0x4bba0a:_0x297765[_0x410621]=_0x1f9fad:_0x3d9874&&'get'in _0x3d9874&&null!==(_0x4bba0a=_0x3d9874['get'](_0x297765,_0x410621))?_0x4bba0a:_0x297765[_0x410621];

},'propHooks':{
'tabIndex':{
'get':function(_0x369a1a){
var _0x2d4363=_0x439d29['find']['attr'](_0x369a1a,'tabindex');
return _0x2d4363?parseInt(_0x2d4363,0xa):_0x582d54['test'](_0x369a1a['nodeName'])||_0x4b69d3['test'](_0x369a1a['nodeName'])&&_0x369a1a['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x301145['optSelected']||(_0x439d29['propHooks']['selected']={
'get':function(_0x5e99f0){
_0x5e99f0=_0x5e99f0['parentNode'];
return _0x5e99f0&&_0x5e99f0['parentNode']&&_0x5e99f0['parentNode']['selectedIndex'],null;

},'set':function(_0x4324bc){
_0x4324bc=_0x4324bc['parentNode'];
_0x4324bc&&(_0x4324bc['selectedIndex'],_0x4324bc['parentNode']&&_0x4324bc['parentNode']['selectedIndex']);

}
});
_0x439d29['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x439d29['propFix'][this['toLowerCase']()]=this;

});
_0x439d29['fn']['extend']({
'addClass':function(_0x5ee661){
var _0x17814a,_0x1d9a3a,_0x19740b,_0x5536ab,_0x38c4ca,_0x4dcf53,_0x323cf1=0x0;
if(_0x439d29['isFunction'](_0x5ee661))return this['each'](function(_0x2d0c41){
_0x439d29(this)['addClass'](_0x5ee661['call'](this,_0x2d0c41,_0x55402a(this)));

});
if('string'==typeof _0x5ee661&&_0x5ee661)for(_0x17814a=_0x5ee661['match'](_0x4a8bfa)||[];
_0x1d9a3a=this[_0x323cf1++];
)if(_0x5536ab=_0x55402a(_0x1d9a3a),_0x19740b=0x1===_0x1d9a3a['nodeType']&&'\x20'+_0x4f954e(_0x5536ab)+'\x20'){
for(_0x4dcf53=0x0;
_0x38c4ca=_0x17814a[_0x4dcf53++];
)0x0>_0x19740b['indexOf']('\x20'+_0x38c4ca+'\x20')&&(_0x19740b+=_0x38c4ca+'\x20');
_0x19740b=_0x4f954e(_0x19740b);
_0x5536ab!==_0x19740b&&_0x1d9a3a['setAttribute']('class',_0x19740b);

}return this;

},'removeClass':function(_0x3bcd6a){
var _0x26500f,_0x2e5f67,_0x474ba1,_0xbe32c8,_0x111f12,_0x1389f3,_0x5a5e24=0x0;
if(_0x439d29['isFunction'](_0x3bcd6a))return this['each'](function(_0x43f952){
_0x439d29(this)['removeClass'](_0x3bcd6a['call'](this,_0x43f952,_0x55402a(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3bcd6a&&_0x3bcd6a)for(_0x26500f=_0x3bcd6a['match'](_0x4a8bfa)||[];
_0x2e5f67=this[_0x5a5e24++];
)if(_0xbe32c8=_0x55402a(_0x2e5f67),_0x474ba1=0x1===_0x2e5f67['nodeType']&&'\x20'+_0x4f954e(_0xbe32c8)+'\x20'){
for(_0x1389f3=0x0;
_0x111f12=_0x26500f[_0x1389f3++];
)for(;
-0x1<_0x474ba1['indexOf']('\x20'+_0x111f12+'\x20');
)_0x474ba1=_0x474ba1['replace']('\x20'+_0x111f12+'\x20','\x20');
_0x474ba1=_0x4f954e(_0x474ba1);
_0xbe32c8!==_0x474ba1&&_0x2e5f67['setAttribute']('class',_0x474ba1);

}return this;

},'toggleClass':function(_0x50ac4b,_0x5c88f6){
var _0x1965cd=typeof _0x50ac4b;
return'boolean'==typeof _0x5c88f6&&'string'===_0x1965cd?_0x5c88f6?this['addClass'](_0x50ac4b):this['removeClass'](_0x50ac4b):_0x439d29['isFunction'](_0x50ac4b)?this['each'](function(_0x329402){
_0x439d29(this)['toggleClass'](_0x50ac4b['call'](this,_0x329402,_0x55402a(this),_0x5c88f6),_0x5c88f6);

}):this['each'](function(){
var _0x50df54,_0x3a5ad8,_0x272cf2,_0x362e4b;
if('string'===_0x1965cd){
_0x3a5ad8=0x0;
_0x272cf2=_0x439d29(this);
for(_0x362e4b=_0x50ac4b['match'](_0x4a8bfa)||[];
_0x50df54=_0x362e4b[_0x3a5ad8++];
)_0x272cf2['hasClass'](_0x50df54)?_0x272cf2['removeClass'](_0x50df54):_0x272cf2['addClass'](_0x50df54);

}else void 0x0!==_0x50ac4b&&'boolean'!==_0x1965cd||(_0x50df54=_0x55402a(this),_0x50df54&&_0x2fbbc3['set'](this,'__className__',_0x50df54),this['setAttribute']&&this['setAttribute']('class',_0x50df54||!0x1===_0x50ac4b?'':_0x2fbbc3['get'](this,'__className__')||''));

});

},'hasClass':function(_0x16755f){
var _0x426bd3,_0x27bd3c=0x0;
for(_0x16755f='\x20'+_0x16755f+'\x20';
_0x426bd3=this[_0x27bd3c++];
)if(0x1===_0x426bd3['nodeType']&&-0x1<('\x20'+_0x4f954e(_0x55402a(_0x426bd3))+'\x20')['indexOf'](_0x16755f))return!0x0;
return!0x1;

}
});
var _0x2a1f2c=/\r/g;
_0x439d29['fn']['extend']({
'val':function(_0x3bbb7d){
var _0x2e1132,_0x4a88fb,_0x27b177,_0x3f4459=this[0x0];
if(arguments['length'])return _0x27b177=_0x439d29['isFunction'](_0x3bbb7d),this['each'](function(_0x318fca){
var _0x554572;
0x1===this['nodeType']&&(_0x554572=_0x27b177?_0x3bbb7d['call'](this,_0x318fca,_0x439d29(this)['val']()):_0x3bbb7d,null==_0x554572?_0x554572='':'number'==typeof _0x554572?_0x554572+='':Array['isArray'](_0x554572)&&(_0x554572=_0x439d29['map'](_0x554572,function(_0x8cce14){
return null==_0x8cce14?'':_0x8cce14+'';

})),_0x2e1132=_0x439d29['valHooks'][this['type']]||_0x439d29['valHooks'][this['nodeName']['toLowerCase']()],_0x2e1132&&'set'in _0x2e1132&&void 0x0!==_0x2e1132['set'](this,_0x554572,'value')||(this['value']=_0x554572));

});
if(_0x3f4459)return _0x2e1132=_0x439d29['valHooks'][_0x3f4459['type']]||_0x439d29['valHooks'][_0x3f4459['nodeName']['toLowerCase']()],_0x2e1132&&'get'in _0x2e1132&&void 0x0!==(_0x4a88fb=_0x2e1132['get'](_0x3f4459,'value'))?_0x4a88fb:(_0x4a88fb=_0x3f4459['value'],'string'==typeof _0x4a88fb?_0x4a88fb['replace'](_0x2a1f2c,''):null==_0x4a88fb?'':_0x4a88fb);

}
});
_0x439d29['extend']({
'valHooks':{
'option':{
'get':function(_0xa78148){
var _0xa03272=_0x439d29['find']['attr'](_0xa78148,'value');
return null!=_0xa03272?_0xa03272:_0x4f954e(_0x439d29['text'](_0xa78148));

}
},'select':{
'get':function(_0x5626e1){
var _0x15c62f,_0xc20764,_0x50f439=_0x5626e1['options'],_0x42cf21=_0x5626e1['selectedIndex'],_0x1dc70b='select-one'===_0x5626e1['type'],_0x27c121=_0x1dc70b?null:[],_0x3656cf=_0x1dc70b?_0x42cf21+0x1:_0x50f439['length'];
for(_0xc20764=0x0>_0x42cf21?_0x3656cf:_0x1dc70b?_0x42cf21:0x0;
_0xc20764<_0x3656cf;
_0xc20764++)if(_0x15c62f=_0x50f439[_0xc20764],(_0x15c62f['selected']||_0xc20764===_0x42cf21)&&!_0x15c62f['disabled']&&(!_0x15c62f['parentNode']['disabled']||!_0x3d966a(_0x15c62f['parentNode'],'optgroup'))){
if(_0x5626e1=_0x439d29(_0x15c62f)['val'](),_0x1dc70b)return _0x5626e1;
_0x27c121['push'](_0x5626e1);

}return _0x27c121;

},'set':function(_0x2493c1,_0x27fddd){
for(var _0x206863,_0x3a2c53,_0x2e3d33=_0x2493c1['options'],_0x167070=_0x439d29['makeArray'](_0x27fddd),_0x564871=_0x2e3d33['length'];
_0x564871--;
)_0x3a2c53=_0x2e3d33[_0x564871],(_0x3a2c53['selected']=-0x1<_0x439d29['inArray'](_0x439d29['valHooks']['option']['get'](_0x3a2c53),_0x167070))&&(_0x206863=!0x0);
return _0x206863||(_0x2493c1['selectedIndex']=-0x1),_0x167070;

}
}
}
});
_0x439d29['each'](['radio','checkbox'],function(){
_0x439d29['valHooks'][this]={
'set':function(_0x3f3c84,_0x4a344c){
if(Array['isArray'](_0x4a344c))return _0x3f3c84['checked']=-0x1<_0x439d29['inArray'](_0x439d29(_0x3f3c84)['val'](),_0x4a344c);

}
};
_0x301145['checkOn']||(_0x439d29['valHooks'][this]['get']=function(_0x566fc6){
return null===_0x566fc6['getAttribute']('value')?'on':_0x566fc6['value'];

});

});
var _0x16ffb6=/^(?:focusinfocus|focusoutblur)$/;
_0x439d29['extend'](_0x439d29['event'],{
'trigger':function(_0x1d3c72,_0x5af665,_0x11ff84,_0x3710b1){
var _0xf8c8b4,_0x1be9f7,_0x846a78,_0x3b4902,_0x2de5e0,_0x350795,_0x199c5a,_0x28ddbd=[_0x11ff84||_0x53d7da],_0x503ed8=_0x1fba71['call'](_0x1d3c72,'type')?_0x1d3c72['type']:_0x1d3c72;
_0xf8c8b4=_0x1fba71['call'](_0x1d3c72,'namespace')?_0x1d3c72['namespace']['split']('.'):[];
if(_0x1be9f7=_0x846a78=_0x11ff84=_0x11ff84||_0x53d7da,0x3!==_0x11ff84['nodeType']&&0x8!==_0x11ff84['nodeType']&&!_0x16ffb6['test'](_0x503ed8+_0x439d29['event']['triggered'])&&(-0x1<_0x503ed8['indexOf']('.')&&(_0xf8c8b4=_0x503ed8['split']('.'),_0x503ed8=_0xf8c8b4['shift'](),_0xf8c8b4['sort']()),_0x2de5e0=0x0>_0x503ed8['indexOf'](':')&&'on'+_0x503ed8,_0x1d3c72=_0x1d3c72[_0x439d29['expando']]?_0x1d3c72:new _0x439d29['Event'](_0x503ed8,'object'==typeof _0x1d3c72&&_0x1d3c72),_0x1d3c72['isTrigger']=_0x3710b1?0x2:0x3,_0x1d3c72['namespace']=_0xf8c8b4['join']('.'),_0x1d3c72['rnamespace']=_0x1d3c72['namespace']?RegExp('(^|\x5c.)'+_0xf8c8b4['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x1d3c72['result']=void 0x0,_0x1d3c72['target']||(_0x1d3c72['target']=_0x11ff84),_0x5af665=null==_0x5af665?[_0x1d3c72]:_0x439d29['makeArray'](_0x5af665,[_0x1d3c72]),_0x199c5a=_0x439d29['event']['special'][_0x503ed8]||{

},_0x3710b1||!_0x199c5a['trigger']||!0x1!==_0x199c5a['trigger']['apply'](_0x11ff84,_0x5af665))){
if(!_0x3710b1&&!_0x199c5a['noBubble']&&!_0x439d29['isWindow'](_0x11ff84)){
_0x3b4902=_0x199c5a['delegateType']||_0x503ed8;
for(_0x16ffb6['test'](_0x3b4902+_0x503ed8)||(_0x1be9f7=_0x1be9f7['parentNode']);
_0x1be9f7;
_0x1be9f7=_0x1be9f7['parentNode'])_0x28ddbd['push'](_0x1be9f7),_0x846a78=_0x1be9f7;
_0x846a78===(_0x11ff84['ownerDocument']||_0x53d7da)&&_0x28ddbd['push'](_0x846a78['defaultView']||_0x846a78['parentWindow']||_0x14076a);

}for(_0xf8c8b4=0x0;
(_0x1be9f7=_0x28ddbd[_0xf8c8b4++])&&!_0x1d3c72['isPropagationStopped']();
)_0x1d3c72['type']=0x1<_0xf8c8b4?_0x3b4902:_0x199c5a['bindType']||_0x503ed8,(_0x350795=(_0x2fbbc3['get'](_0x1be9f7,'events')||{

})[_0x1d3c72['type']]&&_0x2fbbc3['get'](_0x1be9f7,'handle'))&&_0x350795['apply'](_0x1be9f7,_0x5af665),(_0x350795=_0x2de5e0&&_0x1be9f7[_0x2de5e0])&&_0x350795['apply']&&_0x34e1ca(_0x1be9f7)&&(_0x1d3c72['result']=_0x350795['apply'](_0x1be9f7,_0x5af665),!0x1===_0x1d3c72['result']&&_0x1d3c72['preventDefault']());
return _0x1d3c72['type']=_0x503ed8,_0x3710b1||_0x1d3c72['isDefaultPrevented']()||_0x199c5a['_default']&&!0x1!==_0x199c5a['_default']['apply'](_0x28ddbd['pop'](),_0x5af665)||!_0x34e1ca(_0x11ff84)||_0x2de5e0&&_0x439d29['isFunction'](_0x11ff84[_0x503ed8])&&!_0x439d29['isWindow'](_0x11ff84)&&(_0x846a78=_0x11ff84[_0x2de5e0],_0x846a78&&(_0x11ff84[_0x2de5e0]=null),_0x439d29['event']['triggered']=_0x503ed8,_0x11ff84[_0x503ed8](),_0x439d29['event']['triggered']=void 0x0,_0x846a78&&(_0x11ff84[_0x2de5e0]=_0x846a78)),_0x1d3c72['result'];

}
},'simulate':function(_0x273629,_0x45ad20,_0x4b0592){
_0x273629=_0x439d29['extend'](new _0x439d29['Event'](),_0x4b0592,{
'type':_0x273629,'isSimulated':!0x0
});
_0x439d29['event']['trigger'](_0x273629,null,_0x45ad20);

}
});
_0x439d29['fn']['extend']({
'trigger':function(_0x5d2621,_0x47b728){
return this['each'](function(){
_0x439d29['event']['trigger'](_0x5d2621,_0x47b728,this);

});

},'triggerHandler':function(_0x1e5fa6,_0x3ba72c){
var _0x5c533a=this[0x0];
if(_0x5c533a)return _0x439d29['event']['trigger'](_0x1e5fa6,_0x3ba72c,_0x5c533a,!0x0);

}
});
_0x439d29['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x212f6e,_0x3888a1){
_0x439d29['fn'][_0x3888a1]=function(_0x3e85e8,_0x1e96d1){
return 0x0<arguments['length']?this['on'](_0x3888a1,null,_0x3e85e8,_0x1e96d1):this['trigger'](_0x3888a1);

};

});
_0x439d29['fn']['extend']({
'hover':function(_0x188185,_0x1279d6){
return this['mouseenter'](_0x188185)['mouseleave'](_0x1279d6||_0x188185);

}
});
_0x301145['focusin']='onfocusin'in _0x14076a;
_0x301145['focusin']||_0x439d29['each']({
'focus':'focusin','blur':'focusout'
},function(_0x4d4913,_0x232e47){
var _0x74a2ed=function(_0x4e223e){
_0x439d29['event']['simulate'](_0x232e47,_0x4e223e['target'],_0x439d29['event']['fix'](_0x4e223e));

};
_0x439d29['event']['special'][_0x232e47]={
'setup':function(){
var _0x1b7117=this['ownerDocument']||this,_0x25034a=_0x2fbbc3['access'](_0x1b7117,_0x232e47);
_0x25034a||_0x1b7117['addEventListener'](_0x4d4913,_0x74a2ed,!0x0);
_0x2fbbc3['access'](_0x1b7117,_0x232e47,(_0x25034a||0x0)+0x1);

},'teardown':function(){
var _0x5cad71=this['ownerDocument']||this,_0x1116c0=_0x2fbbc3['access'](_0x5cad71,_0x232e47)-0x1;
_0x1116c0?_0x2fbbc3['access'](_0x5cad71,_0x232e47,_0x1116c0):(_0x5cad71['removeEventListener'](_0x4d4913,_0x74a2ed,!0x0),_0x2fbbc3['remove'](_0x5cad71,_0x232e47));

}
};

});
var _0x547c50=_0x14076a['location'],_0x596ecb=_0x439d29['now'](),_0x1fd75a=/\?/;
_0x439d29['parseXML']=function(_0x133eb8){
var _0x82b148;
if(!_0x133eb8||'string'!=typeof _0x133eb8)return null;
try{
_0x82b148=new _0x14076a['DOMParser']()['parseFromString'](_0x133eb8,'text/xml');

}catch(_0x18ad38){
_0x82b148=void 0x0;

}return _0x82b148&&!_0x82b148['getElementsByTagName']('parsererror')['length']||_0x439d29['error']('Invalid\x20XML:\x20'+_0x133eb8),_0x82b148;

};
var _0x13e9b9=/\[\]$/,_0x3b4fc0=/\r?\n/g,_0x47efeb=/^(?:submit|button|image|reset|file)$/i,_0x87b649=/^(?:input|select|textarea|keygen)/i;
_0x439d29['param']=function(_0x46592f,_0x3d56d4){
var _0x489ca0,_0x29323c=[],_0x18bfda=function(_0x1a2bb4,_0x1efca0){
var _0xf21072=_0x439d29['isFunction'](_0x1efca0)?_0x1efca0():_0x1efca0;
_0x29323c[_0x29323c['length']]=encodeURIComponent(_0x1a2bb4)+'='+encodeURIComponent(null==_0xf21072?'':_0xf21072);

};
if(Array['isArray'](_0x46592f)||_0x46592f['jquery']&&!_0x439d29['isPlainObject'](_0x46592f))_0x439d29['each'](_0x46592f,function(){
_0x18bfda(this['name'],this['value']);

});
else for(_0x489ca0 in _0x46592f)_0x6ba4be(_0x489ca0,_0x46592f[_0x489ca0],_0x3d56d4,_0x18bfda);
return _0x29323c['join']('&');

};
_0x439d29['fn']['extend']({
'serialize':function(){
return _0x439d29['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x538541=_0x439d29['prop'](this,'elements');
return _0x538541?_0x439d29['makeArray'](_0x538541):this;

})['filter'](function(){
var _0x1b1d46=this['type'];
return this['name']&&!_0x439d29(this)['is'](':disabled')&&_0x87b649['test'](this['nodeName'])&&!_0x47efeb['test'](_0x1b1d46)&&(this['checked']||!_0x5d61a5['test'](_0x1b1d46));

})['map'](function(_0x83316e,_0xdcc944){
var _0x1bb833=_0x439d29(this)['val']();
return null==_0x1bb833?null:Array['isArray'](_0x1bb833)?_0x439d29['map'](_0x1bb833,function(_0x6cfd96){
return{
'name':_0xdcc944['name'],'value':_0x6cfd96['replace'](_0x3b4fc0,'\x0d\x0a')
};

}):{
'name':_0xdcc944['name'],'value':_0x1bb833['replace'](_0x3b4fc0,'\x0d\x0a')
};

})['get']();

}
});
var _0x4a107c=/%20/g,_0xca77cf=/#.*$/,_0x3b85d8=/([?&])_=[^&]*/,_0x58dcd2=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x5ad058=/^(?:GET|HEAD)$/,_0x3fbcab=/^\/\//,_0x3153bb={

},_0x6f4f2e={

},_0x5a05d3='*/'['concat']('*'),_0x43b9f9=_0x53d7da['createElement']('a');
_0x43b9f9['href']=_0x547c50['href'];
_0x439d29['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x547c50['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x547c50['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5a05d3,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x439d29['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x13db25,_0x3c2d58){
return _0x3c2d58?_0x2d6beb(_0x2d6beb(_0x13db25,_0x439d29['ajaxSettings']),_0x3c2d58):_0x2d6beb(_0x439d29['ajaxSettings'],_0x13db25);

},'ajaxPrefilter':_0x2c88de(_0x3153bb),'ajaxTransport':_0x2c88de(_0x6f4f2e),'ajax':function(_0x1edade,_0x14b2b3){
function _0x26ad43(_0x34d356,_0x1cf26c,_0x2178fe,_0x36094c){
var _0x173311,_0x121ed0,_0x14e9b1,_0x58df6d,_0x59d5ee=_0x1cf26c;
if(!_0x20c9e1){
_0x20c9e1=!0x0;
_0x2e5816&&_0x14076a['clearTimeout'](_0x2e5816);
_0x131d0d=void 0x0;
_0x598d89=_0x36094c||'';
_0x53239c['readyState']=0x0<_0x34d356?0x4:0x0;
_0x36094c=0xc8<=_0x34d356&&0x12c>_0x34d356||0x130===_0x34d356;
if(_0x2178fe){
_0x14e9b1=_0x1240f1;
for(var _0x565917=_0x53239c,_0x1de85f,_0x1a98bf,_0x4f6ad3,_0x760c6a,_0x9ac415=_0x14e9b1['contents'],_0x2aeac4=_0x14e9b1['dataTypes'];
'*'===_0x2aeac4[0x0];
)_0x2aeac4['shift'](),void 0x0===_0x1de85f&&(_0x1de85f=_0x14e9b1['mimeType']||_0x565917['getResponseHeader']('Content-Type'));
if(_0x1de85f)for(_0x1a98bf in _0x9ac415)if(_0x9ac415[_0x1a98bf]&&_0x9ac415[_0x1a98bf]['test'](_0x1de85f)){
_0x2aeac4['unshift'](_0x1a98bf);
break;

}if(_0x2aeac4[0x0]in _0x2178fe)_0x4f6ad3=_0x2aeac4[0x0];
else{
for(_0x1a98bf in _0x2178fe){
if(!_0x2aeac4[0x0]||_0x14e9b1['converters'][_0x1a98bf+'\x20'+_0x2aeac4[0x0]]){
_0x4f6ad3=_0x1a98bf;
break;

}_0x760c6a||(_0x760c6a=_0x1a98bf);

}_0x4f6ad3=_0x4f6ad3||_0x760c6a;

}_0x14e9b1=_0x2178fe=_0x4f6ad3?(_0x4f6ad3!==_0x2aeac4[0x0]&&_0x2aeac4['unshift'](_0x4f6ad3),_0x2178fe[_0x4f6ad3]):void 0x0;

}var _0x1dab48;
_0x5db83f:{
_0x2178fe=_0x1240f1;
_0x1de85f=_0x14e9b1;
_0x1a98bf=_0x53239c;
_0x4f6ad3=_0x36094c;
var _0xaf81c9,_0x1d3d8f,_0x5cdf0b;
_0x14e9b1={

};
_0x565917=_0x2178fe['dataTypes']['slice']();
if(_0x565917[0x1])for(_0xaf81c9 in _0x2178fe['converters'])_0x14e9b1[_0xaf81c9['toLowerCase']()]=_0x2178fe['converters'][_0xaf81c9];
for(_0x760c6a=_0x565917['shift']();
_0x760c6a;
)if(_0x2178fe['responseFields'][_0x760c6a]&&(_0x1a98bf[_0x2178fe['responseFields'][_0x760c6a]]=_0x1de85f),!_0x5cdf0b&&_0x4f6ad3&&_0x2178fe['dataFilter']&&(_0x1de85f=_0x2178fe['dataFilter'](_0x1de85f,_0x2178fe['dataType'])),_0x5cdf0b=_0x760c6a,_0x760c6a=_0x565917['shift']())if('*'===_0x760c6a)_0x760c6a=_0x5cdf0b;
else if('*'!==_0x5cdf0b&&_0x5cdf0b!==_0x760c6a){
if(_0xaf81c9=_0x14e9b1[_0x5cdf0b+'\x20'+_0x760c6a]||_0x14e9b1['*\x20'+_0x760c6a],!_0xaf81c9)for(_0x1dab48 in _0x14e9b1)if(_0x1d3d8f=_0x1dab48['split']('\x20'),_0x1d3d8f[0x1]===_0x760c6a&&(_0xaf81c9=_0x14e9b1[_0x5cdf0b+'\x20'+_0x1d3d8f[0x0]]||_0x14e9b1['*\x20'+_0x1d3d8f[0x0]])){
!0x0===_0xaf81c9?_0xaf81c9=_0x14e9b1[_0x1dab48]:!0x0!==_0x14e9b1[_0x1dab48]&&(_0x760c6a=_0x1d3d8f[0x0],_0x565917['unshift'](_0x1d3d8f[0x1]));
break;

}if(!0x0!==_0xaf81c9)if(_0xaf81c9&&_0x2178fe['throws'])_0x1de85f=_0xaf81c9(_0x1de85f);
else try{
_0x1de85f=_0xaf81c9(_0x1de85f);

}catch(_0xaf9254){
_0x1dab48={
'state':'parsererror','error':_0xaf81c9?_0xaf9254:'No\x20conversion\x20from\x20'+_0x5cdf0b+'\x20to\x20'+_0x760c6a
};
break _0x5db83f;

}
}_0x1dab48={
'state':'success','data':_0x1de85f
};

}_0x14e9b1=_0x1dab48;
_0x36094c?(_0x1240f1['ifModified']&&(_0x58df6d=_0x53239c['getResponseHeader']('Last-Modified'),_0x58df6d&&(_0x439d29['lastModified'][_0x82e19]=_0x58df6d),_0x58df6d=_0x53239c['getResponseHeader']('etag'),_0x58df6d&&(_0x439d29['etag'][_0x82e19]=_0x58df6d)),0xcc===_0x34d356||'HEAD'===_0x1240f1['type']?_0x59d5ee='nocontent':0x130===_0x34d356?_0x59d5ee='notmodified':(_0x59d5ee=_0x14e9b1['state'],_0x173311=_0x14e9b1['data'],_0x121ed0=_0x14e9b1['error'],_0x36094c=!_0x121ed0)):(_0x121ed0=_0x59d5ee,!_0x34d356&&_0x59d5ee||(_0x59d5ee='error',0x0>_0x34d356&&(_0x34d356=0x0)));
_0x53239c['status']=_0x34d356;
_0x53239c['statusText']=(_0x1cf26c||_0x59d5ee)+'';
_0x36094c?_0x411213['resolveWith'](_0x2c74c6,[_0x173311,_0x59d5ee,_0x53239c]):_0x411213['rejectWith'](_0x2c74c6,[_0x53239c,_0x59d5ee,_0x121ed0]);
_0x53239c['statusCode'](_0x2f4b65);
_0x2f4b65=void 0x0;
_0x1188cf&&_0x371e94['trigger'](_0x36094c?'ajaxSuccess':'ajaxError',[_0x53239c,_0x1240f1,_0x36094c?_0x173311:_0x121ed0]);
_0x1f682a['fireWith'](_0x2c74c6,[_0x53239c,_0x59d5ee]);
_0x1188cf&&(_0x371e94['trigger']('ajaxComplete',[_0x53239c,_0x1240f1]),--_0x439d29['active']||_0x439d29['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x1edade&&(_0x14b2b3=_0x1edade,_0x1edade=void 0x0);
_0x14b2b3=_0x14b2b3||{

};
var _0x131d0d,_0x82e19,_0x598d89,_0x5746ff,_0x2e5816,_0x2a717b,_0x20c9e1,_0x1188cf,_0x5b53ea,_0x1d300d,_0x1240f1=_0x439d29['ajaxSetup']({

},_0x14b2b3),_0x2c74c6=_0x1240f1['context']||_0x1240f1,_0x371e94=_0x1240f1['context']&&(_0x2c74c6['nodeType']||_0x2c74c6['jquery'])?_0x439d29(_0x2c74c6):_0x439d29['event'],_0x411213=_0x439d29['Deferred'](),_0x1f682a=_0x439d29['Callbacks']('once\x20memory'),_0x2f4b65=_0x1240f1['statusCode']||{

},_0x362723={

},_0x501a9e={

},_0x22606b='canceled',_0x53239c={
'readyState':0x0,'getResponseHeader':function(_0x378292){
var _0xd05567;
if(_0x20c9e1){
if(!_0x5746ff)for(_0x5746ff={

};
_0xd05567=_0x58dcd2['exec'](_0x598d89);
)_0x5746ff[_0xd05567[0x1]['toLowerCase']()]=_0xd05567[0x2];
_0xd05567=_0x5746ff[_0x378292['toLowerCase']()];

}return null==_0xd05567?null:_0xd05567;

},'getAllResponseHeaders':function(){
return _0x20c9e1?_0x598d89:null;

},'setRequestHeader':function(_0x4992fe,_0x2086d3){
return null==_0x20c9e1&&(_0x4992fe=_0x501a9e[_0x4992fe['toLowerCase']()]=_0x501a9e[_0x4992fe['toLowerCase']()]||_0x4992fe,_0x362723[_0x4992fe]=_0x2086d3),this;

},'overrideMimeType':function(_0x2f9a80){
return null==_0x20c9e1&&(_0x1240f1['mimeType']=_0x2f9a80),this;

},'statusCode':function(_0x171e94){
var _0xa84d13;
if(_0x171e94)if(_0x20c9e1)_0x53239c['always'](_0x171e94[_0x53239c['status']]);
else for(_0xa84d13 in _0x171e94)_0x2f4b65[_0xa84d13]=[_0x2f4b65[_0xa84d13],_0x171e94[_0xa84d13]];
return this;

},'abort':function(_0x15c370){
_0x15c370=_0x15c370||_0x22606b;
return _0x131d0d&&_0x131d0d['abort'](_0x15c370),_0x26ad43(0x0,_0x15c370),this;

}
};
if(_0x411213['promise'](_0x53239c),_0x1240f1['url']=((_0x1edade||_0x1240f1['url']||_0x547c50['href'])+'')['replace'](_0x3fbcab,_0x547c50['protocol']+'//'),_0x1240f1['type']=_0x14b2b3['method']||_0x14b2b3['type']||_0x1240f1['method']||_0x1240f1['type'],_0x1240f1['dataTypes']=(_0x1240f1['dataType']||'*')['toLowerCase']()['match'](_0x4a8bfa)||[''],null==_0x1240f1['crossDomain']){
_0x2a717b=_0x53d7da['createElement']('a');
try{
_0x2a717b['href']=_0x1240f1['url'],_0x2a717b['href']=_0x2a717b['href'],_0x1240f1['crossDomain']=_0x43b9f9['protocol']+'//'+_0x43b9f9['host']!=_0x2a717b['protocol']+'//'+_0x2a717b['host'];

}catch(_0x251181){
_0x1240f1['crossDomain']=!0x0;

}
}if(_0x1240f1['data']&&_0x1240f1['processData']&&'string'!=typeof _0x1240f1['data']&&(_0x1240f1['data']=_0x439d29['param'](_0x1240f1['data'],_0x1240f1['traditional'])),_0x132a06(_0x3153bb,_0x1240f1,_0x14b2b3,_0x53239c),_0x20c9e1)return _0x53239c;
(_0x1188cf=_0x439d29['event']&&_0x1240f1['global'])&&0x0===_0x439d29['active']++&&_0x439d29['event']['trigger']('ajaxStart');
_0x1240f1['type']=_0x1240f1['type']['toUpperCase']();
_0x1240f1['hasContent']=!_0x5ad058['test'](_0x1240f1['type']);
_0x82e19=_0x1240f1['url']['replace'](_0xca77cf,'');
_0x1240f1['hasContent']?_0x1240f1['data']&&_0x1240f1['processData']&&0x0===(_0x1240f1['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x1240f1['data']=_0x1240f1['data']['replace'](_0x4a107c,'+')):(_0x1d300d=_0x1240f1['url']['slice'](_0x82e19['length']),_0x1240f1['data']&&(_0x82e19+=(_0x1fd75a['test'](_0x82e19)?'&':'?')+_0x1240f1['data'],delete _0x1240f1['data']),!0x1===_0x1240f1['cache']&&(_0x82e19=_0x82e19['replace'](_0x3b85d8,'$1'),_0x1d300d=(_0x1fd75a['test'](_0x82e19)?'&':'?')+'_='+_0x596ecb++ +_0x1d300d),_0x1240f1['url']=_0x82e19+_0x1d300d);
_0x1240f1['ifModified']&&(_0x439d29['lastModified'][_0x82e19]&&_0x53239c['setRequestHeader']('If-Modified-Since',_0x439d29['lastModified'][_0x82e19]),_0x439d29['etag'][_0x82e19]&&_0x53239c['setRequestHeader']('If-None-Match',_0x439d29['etag'][_0x82e19]));
(_0x1240f1['data']&&_0x1240f1['hasContent']&&!0x1!==_0x1240f1['contentType']||_0x14b2b3['contentType'])&&_0x53239c['setRequestHeader']('Content-Type',_0x1240f1['contentType']);
_0x53239c['setRequestHeader']('Accept',_0x1240f1['dataTypes'][0x0]&&_0x1240f1['accepts'][_0x1240f1['dataTypes'][0x0]]?_0x1240f1['accepts'][_0x1240f1['dataTypes'][0x0]]+('*'!==_0x1240f1['dataTypes'][0x0]?',\x20'+_0x5a05d3+';
\x20q=0.01':''):_0x1240f1['accepts']['*']);
for(_0x5b53ea in _0x1240f1['headers'])_0x53239c['setRequestHeader'](_0x5b53ea,_0x1240f1['headers'][_0x5b53ea]);
if(_0x1240f1['beforeSend']&&(!0x1===_0x1240f1['beforeSend']['call'](_0x2c74c6,_0x53239c,_0x1240f1)||_0x20c9e1))return _0x53239c['abort']();
if(_0x22606b='abort',_0x1f682a['add'](_0x1240f1['complete']),_0x53239c['done'](_0x1240f1['success']),_0x53239c['fail'](_0x1240f1['error']),_0x131d0d=_0x132a06(_0x6f4f2e,_0x1240f1,_0x14b2b3,_0x53239c)){
if(_0x53239c['readyState']=0x1,_0x1188cf&&_0x371e94['trigger']('ajaxSend',[_0x53239c,_0x1240f1]),_0x20c9e1)return _0x53239c;
_0x1240f1['async']&&0x0<_0x1240f1['timeout']&&(_0x2e5816=_0x14076a['setTimeout'](function(){
_0x53239c['abort']('timeout');

},_0x1240f1['timeout']));
try{
_0x20c9e1=!0x1,_0x131d0d['send'](_0x362723,_0x26ad43);

}catch(_0x47b748){
if(_0x20c9e1)throw _0x47b748;
_0x26ad43(-0x1,_0x47b748);

}
}else _0x26ad43(-0x1,'No\x20Transport');
return _0x53239c;

},'getJSON':function(_0x6ff0d7,_0x59656b,_0x5f4e44){
return _0x439d29['get'](_0x6ff0d7,_0x59656b,_0x5f4e44,'json');

},'getScript':function(_0x1b17c0,_0x5dbb1d){
return _0x439d29['get'](_0x1b17c0,void 0x0,_0x5dbb1d,'script');

}
});
_0x439d29['each'](['get','post'],function(_0x5b1526,_0x50015f){
_0x439d29[_0x50015f]=function(_0x2e35a0,_0x3e0b4b,_0x51e1f1,_0x1af97b){
return _0x439d29['isFunction'](_0x3e0b4b)&&(_0x1af97b=_0x1af97b||_0x51e1f1,_0x51e1f1=_0x3e0b4b,_0x3e0b4b=void 0x0),_0x439d29['ajax'](_0x439d29['extend']({
'url':_0x2e35a0,'type':_0x50015f,'dataType':_0x1af97b,'data':_0x3e0b4b,'success':_0x51e1f1
},_0x439d29['isPlainObject'](_0x2e35a0)&&_0x2e35a0));

};

});
_0x439d29['_evalUrl']=function(_0x5e5bfb){
return _0x439d29['ajax']({
'url':_0x5e5bfb,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x439d29['fn']['extend']({
'wrapAll':function(_0x47f207){
var _0xb746fb;
return this[0x0]&&(_0x439d29['isFunction'](_0x47f207)&&(_0x47f207=_0x47f207['call'](this[0x0])),_0xb746fb=_0x439d29(_0x47f207,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0xb746fb['insertBefore'](this[0x0]),_0xb746fb['map'](function(){
for(var _0x9868ab=this;
_0x9868ab['firstElementChild'];
)_0x9868ab=_0x9868ab['firstElementChild'];
return _0x9868ab;

})['append'](this)),this;

},'wrapInner':function(_0x39bd33){
return _0x439d29['isFunction'](_0x39bd33)?this['each'](function(_0x900d3e){
_0x439d29(this)['wrapInner'](_0x39bd33['call'](this,_0x900d3e));

}):this['each'](function(){
var _0x4eee65=_0x439d29(this),_0x5151c3=_0x4eee65['contents']();
_0x5151c3['length']?_0x5151c3['wrapAll'](_0x39bd33):_0x4eee65['append'](_0x39bd33);

});

},'wrap':function(_0x2ecc85){
var _0x691326=_0x439d29['isFunction'](_0x2ecc85);
return this['each'](function(_0x2f7d0d){
_0x439d29(this)['wrapAll'](_0x691326?_0x2ecc85['call'](this,_0x2f7d0d):_0x2ecc85);

});

},'unwrap':function(_0x3d8e82){
return this['parent'](_0x3d8e82)['not']('body')['each'](function(){
_0x439d29(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x439d29['expr']['pseudos']['hidden']=function(_0x3642f5){
return!_0x439d29['expr']['pseudos']['visible'](_0x3642f5);

};
_0x439d29['expr']['pseudos']['visible']=function(_0x510db3){
return!(!_0x510db3['offsetWidth']&&!_0x510db3['offsetHeight']&&!_0x510db3['getClientRects']()['length']);

};
_0x439d29['ajaxSettings']['xhr']=function(){
try{
return new _0x14076a['XMLHttpRequest']();

}catch(_0x421651){

}
};
var _0x22806c={
'0':0xc8,1223:0xcc
},_0x5ae358=_0x439d29['ajaxSettings']['xhr']();
_0x301145['cors']=!!_0x5ae358&&'withCredentials'in _0x5ae358;
_0x301145['ajax']=_0x5ae358=!!_0x5ae358;
_0x439d29['ajaxTransport'](function(_0x3ce14b){
var _0x48ca15,_0x3a92d3;
if(_0x301145['cors']||_0x5ae358&&!_0x3ce14b['crossDomain'])return{
'send':function(_0xc5ce3e,_0x1ca505){
var _0x90fd65,_0x5820a9=_0x3ce14b['xhr']();
if(_0x5820a9['open'](_0x3ce14b['type'],_0x3ce14b['url'],_0x3ce14b['async'],_0x3ce14b['username'],_0x3ce14b['password']),_0x3ce14b['xhrFields'])for(_0x90fd65 in _0x3ce14b['xhrFields'])_0x5820a9[_0x90fd65]=_0x3ce14b['xhrFields'][_0x90fd65];
_0x3ce14b['mimeType']&&_0x5820a9['overrideMimeType']&&_0x5820a9['overrideMimeType'](_0x3ce14b['mimeType']);
_0x3ce14b['crossDomain']||_0xc5ce3e['X-Requested-With']||(_0xc5ce3e['X-Requested-With']='XMLHttpRequest');
for(_0x90fd65 in _0xc5ce3e)_0x5820a9['setRequestHeader'](_0x90fd65,_0xc5ce3e[_0x90fd65]);
_0x48ca15=function(_0x25bbbe){
return function(){
_0x48ca15&&(_0x48ca15=_0x3a92d3=_0x5820a9['onload']=_0x5820a9['onerror']=_0x5820a9['onabort']=_0x5820a9['onreadystatechange']=null,'abort'===_0x25bbbe?_0x5820a9['abort']():'error'===_0x25bbbe?'number'!=typeof _0x5820a9['status']?_0x1ca505(0x0,'error'):_0x1ca505(_0x5820a9['status'],_0x5820a9['statusText']):_0x1ca505(_0x22806c[_0x5820a9['status']]||_0x5820a9['status'],_0x5820a9['statusText'],'text'!==(_0x5820a9['responseType']||'text')||'string'!=typeof _0x5820a9['responseText']?{
'binary':_0x5820a9['response']
}:{
'text':_0x5820a9['responseText']
},_0x5820a9['getAllResponseHeaders']()));

};

};
_0x5820a9['onload']=_0x48ca15();
_0x3a92d3=_0x5820a9['onerror']=_0x48ca15('error');
void 0x0!==_0x5820a9['onabort']?_0x5820a9['onabort']=_0x3a92d3:_0x5820a9['onreadystatechange']=function(){
0x4===_0x5820a9['readyState']&&_0x14076a['setTimeout'](function(){
_0x48ca15&&_0x3a92d3();

});

};
_0x48ca15=_0x48ca15('abort');
try{
_0x5820a9['send'](_0x3ce14b['hasContent']&&_0x3ce14b['data']||null);

}catch(_0x561e31){
if(_0x48ca15)throw _0x561e31;

}
},'abort':function(){
_0x48ca15&&_0x48ca15();

}
};

});
_0x439d29['ajaxPrefilter'](function(_0xb17c8b){
_0xb17c8b['crossDomain']&&(_0xb17c8b['contents']['script']=!0x1);

});
_0x439d29['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x24d395){
return _0x439d29['globalEval'](_0x24d395),_0x24d395;

}
}
});
_0x439d29['ajaxPrefilter']('script',function(_0x2f6346){
void 0x0===_0x2f6346['cache']&&(_0x2f6346['cache']=!0x1);
_0x2f6346['crossDomain']&&(_0x2f6346['type']='GET');

});
_0x439d29['ajaxTransport']('script',function(_0x5ee18a){
if(_0x5ee18a['crossDomain']){
var _0x3ead0a,_0x251b3e;
return{
'send':function(_0x34ccf5,_0x59dc19){
_0x3ead0a=_0x439d29('<script>')['prop']({
'charset':_0x5ee18a['scriptCharset'],'src':_0x5ee18a['url']
})['on']('load\x20error',_0x251b3e=function(_0x32355e){
_0x3ead0a['remove']();
_0x251b3e=null;
_0x32355e&&_0x59dc19('error'===_0x32355e['type']?0x194:0xc8,_0x32355e['type']);

});
_0x53d7da['head']['appendChild'](_0x3ead0a[0x0]);

},'abort':function(){
_0x251b3e&&_0x251b3e();

}
};

}
});
var _0x698971=[],_0x1c13c1=/(=)\?(?=&|$)|\?\?/;
_0x439d29['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x1e4f0e=_0x698971['pop']()||_0x439d29['expando']+'_'+_0x596ecb++;
return this[_0x1e4f0e]=!0x0,_0x1e4f0e;

}
});
_0x439d29['ajaxPrefilter']('json\x20jsonp',function(_0x127633,_0x4366a3,_0x565e80){
var _0x423936,_0xd93c25,_0x3f049c,_0x371a66=!0x1!==_0x127633['jsonp']&&(_0x1c13c1['test'](_0x127633['url'])?'url':'string'==typeof _0x127633['data']&&0x0===(_0x127633['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x1c13c1['test'](_0x127633['data'])&&'data');
if(_0x371a66||'jsonp'===_0x127633['dataTypes'][0x0])return _0x423936=_0x127633['jsonpCallback']=_0x439d29['isFunction'](_0x127633['jsonpCallback'])?_0x127633['jsonpCallback']():_0x127633['jsonpCallback'],_0x371a66?_0x127633[_0x371a66]=_0x127633[_0x371a66]['replace'](_0x1c13c1,'$1'+_0x423936):!0x1!==_0x127633['jsonp']&&(_0x127633['url']+=(_0x1fd75a['test'](_0x127633['url'])?'&':'?')+_0x127633['jsonp']+'='+_0x423936),_0x127633['converters']['script\x20json']=function(){
return _0x3f049c||_0x439d29['error'](_0x423936+'\x20was\x20not\x20called'),_0x3f049c[0x0];

},_0x127633['dataTypes'][0x0]='json',_0xd93c25=_0x14076a[_0x423936],_0x14076a[_0x423936]=function(){
_0x3f049c=arguments;

},_0x565e80['always'](function(){
void 0x0===_0xd93c25?_0x439d29(_0x14076a)['removeProp'](_0x423936):_0x14076a[_0x423936]=_0xd93c25;
_0x127633[_0x423936]&&(_0x127633['jsonpCallback']=_0x4366a3['jsonpCallback'],_0x698971['push'](_0x423936));
_0x3f049c&&_0x439d29['isFunction'](_0xd93c25)&&_0xd93c25(_0x3f049c[0x0]);
_0x3f049c=_0xd93c25=void 0x0;

}),'script';

});
var _0x2c7a8c=_0x301145,_0xa21a26,_0x578d80=_0x53d7da['implementation']['createHTMLDocument']('')['body'];
_0xa21a26=(_0x578d80['innerHTML']='<form></form><form></form>',0x2===_0x578d80['childNodes']['length']);
_0x2c7a8c['createHTMLDocument']=_0xa21a26;
_0x439d29['parseHTML']=function(_0x33d018,_0x181e0a,_0x48db86){
if('string'!=typeof _0x33d018)return[];
'boolean'==typeof _0x181e0a&&(_0x48db86=_0x181e0a,_0x181e0a=!0x1);
var _0x5e13e7,_0x57a22f,_0x43cee3;
return _0x181e0a||(_0x301145['createHTMLDocument']?(_0x181e0a=_0x53d7da['implementation']['createHTMLDocument'](''),_0x5e13e7=_0x181e0a['createElement']('base'),_0x5e13e7['href']=_0x53d7da['location']['href'],_0x181e0a['head']['appendChild'](_0x5e13e7)):_0x181e0a=_0x53d7da),_0x57a22f=_0x247c6a['exec'](_0x33d018),_0x43cee3=!_0x48db86&&[],_0x57a22f?[_0x181e0a['createElement'](_0x57a22f[0x1])]:(_0x57a22f=_0x48c26d([_0x33d018],_0x181e0a,_0x43cee3),_0x43cee3&&_0x43cee3['length']&&_0x439d29(_0x43cee3)['remove'](),_0x439d29['merge']([],_0x57a22f['childNodes']));

};
_0x439d29['fn']['load']=function(_0x5453b2,_0x2afeb9,_0x2b1ed9){
var _0x1c7239,_0x548c32,_0x3f7907,_0x2d1778=this,_0x45edb3=_0x5453b2['indexOf']('\x20');
return-0x1<_0x45edb3&&(_0x1c7239=_0x4f954e(_0x5453b2['slice'](_0x45edb3)),_0x5453b2=_0x5453b2['slice'](0x0,_0x45edb3)),_0x439d29['isFunction'](_0x2afeb9)?(_0x2b1ed9=_0x2afeb9,_0x2afeb9=void 0x0):_0x2afeb9&&'object'==typeof _0x2afeb9&&(_0x548c32='POST'),0x0<_0x2d1778['length']&&_0x439d29['ajax']({
'url':_0x5453b2,'type':_0x548c32||'GET','dataType':'html','data':_0x2afeb9
})['done'](function(_0x12502a){
_0x3f7907=arguments;
_0x2d1778['html'](_0x1c7239?_0x439d29('<div>')['append'](_0x439d29['parseHTML'](_0x12502a))['find'](_0x1c7239):_0x12502a);

})['always'](_0x2b1ed9&&function(_0x46fbc5,_0x362871){
_0x2d1778['each'](function(){
_0x2b1ed9['apply'](this,_0x3f7907||[_0x46fbc5['responseText'],_0x362871,_0x46fbc5]);

});

}),this;

};
_0x439d29['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x3673a2,_0x8717d7){
_0x439d29['fn'][_0x8717d7]=function(_0x3da786){
return this['on'](_0x8717d7,_0x3da786);

};

});
_0x439d29['expr']['pseudos']['animated']=function(_0x5ea86f){
return _0x439d29['grep'](_0x439d29['timers'],function(_0x6bd199){
return _0x5ea86f===_0x6bd199['elem'];

})['length'];

};
_0x439d29['offset']={
'setOffset':function(_0xf9c12f,_0x362013,_0x53ab46){
var _0x5b5c09,_0xd056df,_0xcfeb5,_0x2b57ae,_0x362abd,_0xe30967,_0x1b5133=_0x439d29['css'](_0xf9c12f,'position'),_0x33477a=_0x439d29(_0xf9c12f),_0x2339fe={

};
'static'===_0x1b5133&&(_0xf9c12f['style']['position']='relative');
_0x362abd=_0x33477a['offset']();
_0xcfeb5=_0x439d29['css'](_0xf9c12f,'top');
_0xe30967=_0x439d29['css'](_0xf9c12f,'left');
('absolute'===_0x1b5133||'fixed'===_0x1b5133)&&-0x1<(_0xcfeb5+_0xe30967)['indexOf']('auto')?(_0x5b5c09=_0x33477a['position'](),_0x2b57ae=_0x5b5c09['top'],_0xd056df=_0x5b5c09['left']):(_0x2b57ae=parseFloat(_0xcfeb5)||0x0,_0xd056df=parseFloat(_0xe30967)||0x0);
_0x439d29['isFunction'](_0x362013)&&(_0x362013=_0x362013['call'](_0xf9c12f,_0x53ab46,_0x439d29['extend']({

},_0x362abd)));
null!=_0x362013['top']&&(_0x2339fe['top']=_0x362013['top']-_0x362abd['top']+_0x2b57ae);
null!=_0x362013['left']&&(_0x2339fe['left']=_0x362013['left']-_0x362abd['left']+_0xd056df);
'using'in _0x362013?_0x362013['using']['call'](_0xf9c12f,_0x2339fe):_0x33477a['css'](_0x2339fe);

}
};
_0x439d29['fn']['extend']({
'offset':function(_0x2a5959){
if(arguments['length'])return void 0x0===_0x2a5959?this:this['each'](function(_0x2fea7d){
_0x439d29['offset']['setOffset'](this,_0x2a5959,_0x2fea7d);

});
var _0x5d0688,_0x4e098b,_0x1394b5,_0x2a1a17,_0x2f1096=this[0x0];
if(_0x2f1096)return _0x2f1096['getClientRects']()['length']?(_0x1394b5=_0x2f1096['getBoundingClientRect'](),_0x5d0688=_0x2f1096['ownerDocument'],_0x4e098b=_0x5d0688['documentElement'],_0x2a1a17=_0x5d0688['defaultView'],{
'top':_0x1394b5['top']+_0x2a1a17['pageYOffset']-_0x4e098b['clientTop'],'left':_0x1394b5['left']+_0x2a1a17['pageXOffset']-_0x4e098b['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x1c3abd,_0x3e1ca0,_0x135eeb=this[0x0],_0x42271b={
'top':0x0,'left':0x0
};
return'fixed'===_0x439d29['css'](_0x135eeb,'position')?_0x3e1ca0=_0x135eeb['getBoundingClientRect']():(_0x1c3abd=this['offsetParent'](),_0x3e1ca0=this['offset'](),_0x3d966a(_0x1c3abd[0x0],'html')||(_0x42271b=_0x1c3abd['offset']()),_0x42271b={
'top':_0x42271b['top']+_0x439d29['css'](_0x1c3abd[0x0],'borderTopWidth',!0x0),'left':_0x42271b['left']+_0x439d29['css'](_0x1c3abd[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x3e1ca0['top']-_0x42271b['top']-_0x439d29['css'](_0x135eeb,'marginTop',!0x0),'left':_0x3e1ca0['left']-_0x42271b['left']-_0x439d29['css'](_0x135eeb,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x11e693=this['offsetParent'];
_0x11e693&&'static'===_0x439d29['css'](_0x11e693,'position');
)_0x11e693=_0x11e693['offsetParent'];
return _0x11e693||_0x3656a3;

});

}
});
_0x439d29['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x1751c3,_0x4fc450){
var _0x1f38bf='pageYOffset'===_0x4fc450;
_0x439d29['fn'][_0x1751c3]=function(_0x3c4944){
return _0x5c1a72(this,function(_0x1f2df7,_0x332090,_0x445aa1){
var _0x42d0ca;
return _0x439d29['isWindow'](_0x1f2df7)?_0x42d0ca=_0x1f2df7:0x9===_0x1f2df7['nodeType']&&(_0x42d0ca=_0x1f2df7['defaultView']),void 0x0===_0x445aa1?_0x42d0ca?_0x42d0ca[_0x4fc450]:_0x1f2df7[_0x332090]:void(_0x42d0ca?_0x42d0ca['scrollTo'](_0x1f38bf?_0x42d0ca['pageXOffset']:_0x445aa1,_0x1f38bf?_0x445aa1:_0x42d0ca['pageYOffset']):_0x1f2df7[_0x332090]=_0x445aa1);

},_0x1751c3,_0x3c4944,arguments['length']);

};

});
_0x439d29['each'](['top','left'],function(_0x417634,_0x1dfdd5){
_0x439d29['cssHooks'][_0x1dfdd5]=_0x34f13e(_0x301145['pixelPosition'],function(_0x386e64,_0x495b7a){
if(_0x495b7a)return _0x495b7a=_0xe7e718(_0x386e64,_0x1dfdd5),_0x6c051['test'](_0x495b7a)?_0x439d29(_0x386e64)['position']()[_0x1dfdd5]+'px':_0x495b7a;

});

});
_0x439d29['each']({
'Height':'height','Width':'width'
},function(_0x5920f8,_0x176d8c){
_0x439d29['each']({
'padding':'inner'+_0x5920f8,'content':_0x176d8c,'':'outer'+_0x5920f8
},function(_0x557509,_0x4589ac){
_0x439d29['fn'][_0x4589ac]=function(_0x41dd53,_0x4c41d8){
var _0x19b98c=arguments['length']&&(_0x557509||'boolean'!=typeof _0x41dd53),_0x5b19bd=_0x557509||(!0x0===_0x41dd53||!0x0===_0x4c41d8?'margin':'border');
return _0x5c1a72(this,function(_0x3c299d,_0x576dcb,_0x1bb0ba){
var _0x161e47;
return _0x439d29['isWindow'](_0x3c299d)?0x0===_0x4589ac['indexOf']('outer')?_0x3c299d['inner'+_0x5920f8]:_0x3c299d['document']['documentElement']['client'+_0x5920f8]:0x9===_0x3c299d['nodeType']?(_0x161e47=_0x3c299d['documentElement'],Math['max'](_0x3c299d['body']['scroll'+_0x5920f8],_0x161e47['scroll'+_0x5920f8],_0x3c299d['body']['offset'+_0x5920f8],_0x161e47['offset'+_0x5920f8],_0x161e47['client'+_0x5920f8])):void 0x0===_0x1bb0ba?_0x439d29['css'](_0x3c299d,_0x576dcb,_0x5b19bd):_0x439d29['style'](_0x3c299d,_0x576dcb,_0x1bb0ba,_0x5b19bd);

},_0x176d8c,_0x19b98c?_0x41dd53:void 0x0,_0x19b98c);

};

});

});
_0x439d29['fn']['extend']({
'bind':function(_0x10b63f,_0x213ce1,_0x60c565){
return this['on'](_0x10b63f,null,_0x213ce1,_0x60c565);

},'unbind':function(_0x51ef96,_0x5ea94c){
return this['off'](_0x51ef96,null,_0x5ea94c);

},'delegate':function(_0x3032ed,_0x1473dc,_0x4c46f1,_0x48cce3){
return this['on'](_0x1473dc,_0x3032ed,_0x4c46f1,_0x48cce3);

},'undelegate':function(_0x1287f7,_0x4065e6,_0x4ad1f4){
return 0x1===arguments['length']?this['off'](_0x1287f7,'**'):this['off'](_0x4065e6,_0x1287f7||'**',_0x4ad1f4);

}
});
_0x439d29['holdReady']=function(_0x54dee9){
_0x54dee9?_0x439d29['readyWait']++:_0x439d29['ready'](!0x0);

};
_0x439d29['isArray']=Array['isArray'];
_0x439d29['parseJSON']=JSON['parse'];
_0x439d29['nodeName']=_0x3d966a;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x439d29;

});
var _0x2fdd8e=_0x14076a['jQuery'],_0x35f54b=_0x14076a['$'];
return _0x439d29['noConflict']=function(_0x28641c){
return _0x14076a['$']===_0x439d29&&(_0x14076a['$']=_0x35f54b),_0x28641c&&_0x14076a['jQuery']===_0x439d29&&(_0x14076a['jQuery']=_0x2fdd8e),_0x439d29;

},_0x26ae9b||(_0x14076a['jQuery']=_0x14076a['$']=_0x439d29),_0x439d29;

});
var portraitMode=!0x0,mobilePortraitWidth=0x1e0,mobilePortraitHeight=0x280,mobileLandscapeWidth=0x280,mobileLandscapeHeight=0x1e0,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=0x1e0,desktopHeight=0x280,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

},coreDivsToResize=['game','play'],advancedDivsToResize={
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
},drawCallback=null;
function adjustLayers(){
for(var _0x287c74=0x0;
_0x287c74<this['coreDivsToResize']['length'];
_0x287c74++){
var _0x595fdf=ig['domHandler']['getElementById']('#'+this['coreDivsToResize'][_0x287c74]);
ig['domHandler']['resizeOffset'](_0x595fdf,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);

}drawCallback&&drawCallback();
_0x287c74=ig['domHandler']['getElementById']('#canvas');
_0x595fdf=ig['domHandler']['getOffsets'](_0x287c74);
_0x287c74=_0x595fdf['left'];
_0x595fdf=_0x595fdf['top'];
this['scaleRatioMultiplier']={
'x':window['innerWidth']/ ig['responsive']['width'],'y':window['innerHeight']/ ig['responsive']['height']
};
for(var _0x3baeae in this['dynamicClickableEntityDivs']){
var _0x425c16=ig['domHandler']['getElementById']('#'+_0x3baeae);
ig['domHandler']['css'](_0x425c16,{
'float':'left','position':'absolute','left':Math['floor'](_0x287c74+(this['dynamicClickableEntityDivs'][_0x3baeae]['entity_pos_x']+ig['system']['canvasTranslateX'])*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x595fdf+(this['dynamicClickableEntityDivs'][_0x3baeae]['entity_pos_y']+ig['system']['canvasTranslateY'])*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x3baeae]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x3baeae]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
});

}$('#ajaxbar')['width'](window['innerWidth']);
$('#ajaxbar')['height'](window['innerHeight']);

}function sizeHandler(){
if($('#game')){
w=window['innerWidth'];
h=window['innerHeight'];
var _0x3ba6ad=window['innerWidth']/window['innerHeight'],_0x3c70bb=0x0,_0x5c3970=0x0;
_0x3ba6ad<ig['responsive']['originalWidth']/ ig['responsive']['originalHeight']?(_0x3c70bb=ig['responsive']['originalWidth'],_0x5c3970=_0x3c70bb/_0x3ba6ad,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x5c3970/ ig['responsive']['originalHeight']):(_0x5c3970=ig['responsive']['originalHeight'],_0x3c70bb=_0x5c3970*_0x3ba6ad,ig['responsive']['scaleX']=_0x3c70bb/ ig['responsive']['originalWidth'],ig['responsive']['scaleY']=0x1);
ig['responsive']['width']=_0x3c70bb;
ig['responsive']['height']=_0x5c3970;
ig['responsive']['halfWidth']=_0x3c70bb/0x2;
ig['responsive']['halfHeight']=_0x5c3970/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);
ig['system']['resize'](_0x3c70bb,_0x5c3970);
destW=_0x3c70bb;
destH=_0x5c3970;
mobileWidth=desktopWidth=_0x3c70bb;
mobileHeight=desktopHeight=_0x5c3970;
widthRatio=0x1/ ig['responsive']['scaleX'];
heightRatio=0x1/ ig['responsive']['scaleY'];
adjustLayers();
window['scrollTo'](0x0,0x1);

}
}function orientationHandler(){
console['log']('changing\x20orientation\x20...');
if(ig['game'])for(var _0x2d40c5=0x0;
_0x2d40c5<ig['game']['entities']['length'];
_0x2d40c5++)'function'===typeof ig['game']['entities'][_0x2d40c5]['updateOnOrientationChange']&&ig['game']['entities'][_0x2d40c5]['updateOnOrientationChange']();
ig['ua']['mobile']&&($('#orientate')['hide'](),$('#game')['show']());
sizeHandler();

}function fixSamsungHandler(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0xc4fee8){
_0xc4fee8['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1d6ec7){
_0x1d6ec7['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x2cd91f){
_0x2cd91f['preventDefault']();
return!0x1;

},!0x1));

}orientationTimeout=orientationInterval=null;
function orientationDelayHandler(){
ig['ua']['iOS']?(null==orientationInterval&&(orientationInterval=window['setInterval'](orientationHandler,0x64)),null==orientationTimeout&&(orientationTimeout=window['setTimeout'](function(){
clearAllIntervals();

},0x7d0))):orientationHandler();

}function clearAllIntervals(){
window['clearInterval'](orientationInterval);
orientationInterval=null;
window['clearTimeout'](orientationTimeout);
orientationTimeout=null;

}window['addEventListener']('orientationchange',orientationDelayHandler);
window['addEventListener']('resize',orientationDelayHandler);
document['ontouchmove']=function(_0x1cba32){
window['scrollTo'](0x0,0x1);
_0x1cba32['preventDefault']();

};
function getInternetExplorerVersion(){
var _0x22a89c=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x22a89c=parseFloat(RegExp['$1']));
return _0x22a89c;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x22a9dc){
for(var _0x3b091b=window['location']['search']['substring'](0x1)['split']('&'),_0x43e599=0x0;
_0x43e599<_0x3b091b['length'];
_0x43e599++){
var _0x4d3e1b=_0x3b091b[_0x43e599]['split']('=');
if(decodeURIComponent(_0x4d3e1b[0x0])==_0x22a9dc)return decodeURIComponent(_0x4d3e1b[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x46b6da,_0x17f4bc){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x17f4bc||null;
this['settings']={

};
for(var _0x3d6215 in this['defaults'])this['settings'][_0x3d6215]=this['defaults'][_0x3d6215];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x46b6da))for(var _0x18f982 in _0x46b6da)this['settings'][_0x18f982]=_0x46b6da[_0x18f982];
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
var _0x204a71=this,_0x248750=this['settings'],_0x4d49a4={

},_0x5a6034;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x4d49a4=jukebox['Manager']['features']);
if(!0x0===_0x4d49a4['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x4dbfb4=function(_0x23f3d7){
_0x204a71['__addToManager'](_0x23f3d7);

};
this['context']['addEventListener']('canplaythrough',_0x4dbfb4,!0x0);
window['setTimeout'](function(){
_0x204a71['context']['removeEventListener']('canplaythrough',_0x4dbfb4,!0x0);
_0x4dbfb4('timeout');

},_0x248750['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x5a6034 in this['HTML5API'])this[_0x5a6034]=this['HTML5API'][_0x5a6034];
0x1<_0x4d49a4['channels']?!0x0===_0x248750['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x248750['spritemap'][_0x248750['autoplay']]&&this['play'](_0x248750['autoplay']):0x1===_0x4d49a4['channels']&&void 0x0!==_0x248750['spritemap'][_0x248750['autoplay']]&&(this['backgroundMusic']=_0x248750['spritemap'][_0x248750['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x248750['autoplay']));
0x1==_0x4d49a4['channels']&&!0x0!==_0x248750['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x204a71['isPlaying']&&(_0x204a71['pause'](),_0x204a71['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x204a71['__wasAutoPaused']&&(_0x204a71['resume'](),delete _0x204a71['_wasAutoPaused']);

}));

}else if(!0x0===_0x4d49a4['flashaudio']){
for(_0x5a6034 in this['FLASHAPI'])this[_0x5a6034]=this['FLASHAPI'][_0x5a6034];
_0x4d49a4=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x248750['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x4d49a4);
!0x0===_0x248750['autoplay']?this['play'](0x0):_0x248750['spritemap'][_0x248750['autoplay']]&&this['play'](_0x248750['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x555979){
var _0x497802,_0x49daca=this['settings']['flashMediaElement'],_0x247f4a,_0x4ca575={
'flashvars':_0x555979['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x497802=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x497802);
var _0x354f30=document['createElement']('object');
_0x354f30['id']='jukebox-flashstream-'+this['id'];
_0x354f30['setAttribute']('type','application/x-shockwave-flash');
_0x354f30['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x354f30['setAttribute']('width','0');
_0x354f30['setAttribute']('height','0');
_0x4ca575['movie']=_0x49daca+'?x='+(Date['now']?Date['now']():+new Date());
_0x4ca575['flashvars']=_0x555979['join']('&amp;
');
for(_0x247f4a in _0x4ca575)_0x555979=document['createElement']('param'),_0x555979['setAttribute']('name',_0x247f4a),_0x555979['setAttribute']('value',_0x4ca575[_0x247f4a]),_0x354f30['appendChild'](_0x555979);
_0x497802['outerHTML']=_0x354f30['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x497802=document['createElement']('embed');
_0x497802['id']='jukebox-flashstream-'+this['id'];
_0x497802['setAttribute']('type','application/x-shockwave-flash');
_0x497802['setAttribute']('width','100');
_0x497802['setAttribute']('height','100');
_0x4ca575['play']=!0x1;
_0x4ca575['loop']=!0x1;
_0x4ca575['src']=_0x49daca+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x247f4a in _0x4ca575)_0x497802['setAttribute'](_0x247f4a,_0x4ca575[_0x247f4a]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x497802);
this['context']=_0x497802;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x586696=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x586696,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x586696-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3dac51,_0x84f06b){
if(null!==this['isPlaying']&&!0x0!==_0x84f06b)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3dac51,this['id']);
else{
var _0x596975=this['settings']['spritemap'],_0x5b0e33;
if(void 0x0!==_0x596975[_0x3dac51])_0x5b0e33=_0x596975[_0x3dac51]['start'];
else if('number'===typeof _0x3dac51){
_0x5b0e33=_0x3dac51;
for(var _0x193dda in _0x596975)if(_0x5b0e33>=_0x596975[_0x193dda]['start']&&_0x5b0e33<=_0x596975[_0x193dda]['end']){
_0x3dac51=_0x193dda;
break;

}
}void 0x0!==_0x5b0e33&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x596975[_0x3dac51])&&(this['isPlaying']=this['settings']['spritemap'][_0x3dac51],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x5b0e33));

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

},'resume':function(_0x265c60){
_0x265c60='number'===typeof _0x265c60?_0x265c60:this['__lastPosition'];
if(null!==_0x265c60)return this['play'](_0x265c60),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x7b863e){
this['context']['volume']=_0x7b863e;
return 0.0001>Math['abs'](this['context']['volume']-_0x7b863e)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x8344e5){
try{
return this['context']['currentTime']=_0x8344e5,!0x0;

}catch(_0x13f07f){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x27f474){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x27f474),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x40611b){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x40611b):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x6f0454){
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
for(var _0x5ac64b in this['defaults'])this['settings'][_0x5ac64b]=this['defaults'][_0x5ac64b];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x6f0454))for(var _0x2f750d in _0x6f0454)this['settings'][_0x2f750d]=_0x6f0454[_0x2f750d];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x5e956e=window['Audio']&&new Audio();
if(_0x5e956e&&_0x5e956e['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x32ba00=[{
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
}],_0x4e555e,_0x2df9a2,_0x290aeb=0x0,_0x419091=_0x32ba00['length'];
_0x290aeb<_0x419091;
_0x290aeb++)if(_0x2df9a2=_0x32ba00[_0x290aeb]['e'],_0x32ba00[_0x290aeb]['m']['length']&&'object'===typeof _0x32ba00[_0x290aeb]['m'])for(var _0x434c56=0x0,_0x22a838=_0x32ba00[_0x290aeb]['m']['length'];
_0x434c56<_0x22a838;
_0x434c56++)if(_0x4e555e=_0x32ba00[_0x290aeb]['m'][_0x434c56],''!==_0x5e956e['canPlayType'](_0x4e555e)){
this['codecs'][_0x2df9a2]=_0x4e555e;
break;

}else this['codecs'][_0x2df9a2]||(this['codecs'][_0x2df9a2]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x5e956e['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x5e956e['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0xe17555){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x29c9df){
return this['__players']&&void 0x0!==this['__players'][_0x29c9df]?this['__players'][_0x29c9df]:null;

},'__getClone':function(_0x3330f6,_0x203e55){
for(var _0x1e8ad4 in this['__clones']){
var _0x1663b3=this['__clones'][_0x1e8ad4];
if(null===_0x1663b3['isPlaying']&&_0x1663b3['origin']===_0x3330f6)return _0x1663b3;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x203e55)){
_0x1e8ad4={

};
for(var _0x4bae67 in _0x203e55)_0x1e8ad4[_0x4bae67]=_0x203e55[_0x4bae67];
_0x1e8ad4['autoplay']=!0x1;
_0x4bae67=new jukebox['Player'](_0x1e8ad4,_0x3330f6);
_0x4bae67['isClone']=!0x0;
_0x4bae67['wasReady']=!0x1;
return this['__clones'][_0x4bae67['id']]=_0x4bae67;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x337a16=this['__queue'][0x0],_0x29f8fa=this['__getPlayerById'](_0x337a16['origin']);
if(null!==_0x29f8fa){
var _0x383663=this['__getClone'](_0x337a16['origin'],_0x29f8fa['settings']);
null!==_0x383663&&(!0x0===this['features']['volume']&&(_0x29f8fa=this['__players'][_0x337a16['origin']])&&_0x383663['setVolume'](_0x29f8fa['getVolume']()),this['add'](_0x383663),_0x383663['play'](_0x337a16['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x383663 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x337a16=this['__queue'][0x0],_0x29f8fa=this['__getPlayerById'](_0x337a16['origin']),null!==_0x29f8fa&&_0x29f8fa['play'](_0x337a16['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x337a16=this['__players'][_0x383663],_0x29f8fa=_0x337a16['getCurrentTime']()||0x0,_0x337a16['isPlaying']&&!0x1===_0x337a16['wasReady']?_0x337a16['wasReady']=_0x337a16['setCurrentTime'](_0x337a16['isPlaying']['start']):_0x337a16['isPlaying']&&!0x0===_0x337a16['wasReady']?_0x29f8fa>_0x337a16['isPlaying']['end']&&(!0x0===_0x337a16['isPlaying']['loop']?_0x337a16['play'](_0x337a16['isPlaying']['start'],!0x0):_0x337a16['stop']()):_0x337a16['isClone']&&null===_0x337a16['isPlaying']?this['remove'](_0x337a16):void 0x0!==_0x337a16['backgroundMusic']&&null===_0x337a16['isPlaying']&&_0x29f8fa>_0x337a16['backgroundMusic']['end']&&_0x337a16['backgroundHackForiOS']();

},'getPlayableResource':function(_0xf5e9dd){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0xf5e9dd)&&(_0xf5e9dd=[_0xf5e9dd]);
for(var _0x3fb3dd=0x0,_0x1c1aae=_0xf5e9dd['length'];
_0x3fb3dd<_0x1c1aae;
_0x3fb3dd++){
var _0x4d4880=_0xf5e9dd[_0x3fb3dd],_0x261a8b=_0x4d4880['match'](/\.([^\.]*)$/)[0x1];
if(_0x261a8b&&this['codecs'][_0x261a8b])return _0x4d4880;

}return null;

},'add':function(_0x155e0d){
return _0x155e0d instanceof jukebox['Player']&&void 0x0===this['__players'][_0x155e0d['id']]?(this['__playersLength']++,this['__players'][_0x155e0d['id']]=_0x155e0d,!0x0):!0x1;

},'remove':function(_0x45d378){
return _0x45d378 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x45d378['id']]?(this['__playersLength']--,delete this['__players'][_0x45d378['id']],!0x0):!0x1;

},'addToQueue':function(_0x239602,_0x44c4ea){
return('string'===typeof _0x239602||'number'===typeof _0x239602)&&void 0x0!==this['__players'][_0x44c4ea]?(this['__queue']['push']({
'pointer':_0x239602,'origin':_0x44c4ea
}),!0x0):!0x1;

}
};
(function(){
var _0x1a024f=function(){
this['init']();

};
_0x1a024f['prototype']={
'init':function(){
var _0x4672ee=this||_0x483f3e;
_0x4672ee['_codecs']={

};
_0x4672ee['_howls']=[];
_0x4672ee['_muted']=!0x1;
_0x4672ee['_volume']=0x1;
_0x4672ee['_canPlayEvent']='canplaythrough';
_0x4672ee['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x4672ee['masterGain']=null;
_0x4672ee['noAudio']=!0x1;
_0x4672ee['usingWebAudio']=!0x0;
_0x4672ee['autoSuspend']=!0x0;
_0x4672ee['ctx']=null;
_0x4672ee['mobileAutoEnable']=!0x0;
_0x4672ee['_setup']();
return _0x4672ee;

},'volume':function(_0x5f0391){
var _0x2fcee7=this||_0x483f3e;
_0x5f0391=parseFloat(_0x5f0391);
_0x2fcee7['ctx']||_0xfd14d2();
if('undefined'!==typeof _0x5f0391&&0x0<=_0x5f0391&&0x1>=_0x5f0391){
_0x2fcee7['_volume']=_0x5f0391;
if(_0x2fcee7['_muted'])return _0x2fcee7;
_0x2fcee7['usingWebAudio']&&(_0x2fcee7['masterGain']['gain']['value']=_0x5f0391);
for(var _0x2523a6=0x0;
_0x2523a6<_0x2fcee7['_howls']['length'];
_0x2523a6++)if(!_0x2fcee7['_howls'][_0x2523a6]['_webAudio'])for(var _0x5573cb=_0x2fcee7['_howls'][_0x2523a6]['_getSoundIds'](),_0x250b76=0x0;
_0x250b76<_0x5573cb['length'];
_0x250b76++){
var _0x7087aa=_0x2fcee7['_howls'][_0x2523a6]['_soundById'](_0x5573cb[_0x250b76]);
_0x7087aa&&_0x7087aa['_node']&&(_0x7087aa['_node']['volume']=_0x7087aa['_volume']*_0x5f0391);

}return _0x2fcee7;

}return _0x2fcee7['_volume'];

},'mute':function(_0x4235f2){
var _0x2c8322=this||_0x483f3e;
_0x2c8322['ctx']||_0xfd14d2();
_0x2c8322['_muted']=_0x4235f2;
_0x2c8322['usingWebAudio']&&(_0x2c8322['masterGain']['gain']['value']=_0x4235f2?0x0:_0x2c8322['_volume']);
for(var _0x3aca4e=0x0;
_0x3aca4e<_0x2c8322['_howls']['length'];
_0x3aca4e++)if(!_0x2c8322['_howls'][_0x3aca4e]['_webAudio'])for(var _0x1fdc62=_0x2c8322['_howls'][_0x3aca4e]['_getSoundIds'](),_0x173d50=0x0;
_0x173d50<_0x1fdc62['length'];
_0x173d50++){
var _0x4a612c=_0x2c8322['_howls'][_0x3aca4e]['_soundById'](_0x1fdc62[_0x173d50]);
_0x4a612c&&_0x4a612c['_node']&&(_0x4a612c['_node']['muted']=_0x4235f2?!0x0:_0x4a612c['_muted']);

}return _0x2c8322;

},'unload':function(){
for(var _0x18c338=this||_0x483f3e,_0x5a3ccc=_0x18c338['_howls']['length']-0x1;
0x0<=_0x5a3ccc;
_0x5a3ccc--)_0x18c338['_howls'][_0x5a3ccc]['unload']();
_0x18c338['usingWebAudio']&&_0x18c338['ctx']&&'undefined'!==typeof _0x18c338['ctx']['close']&&(_0x18c338['ctx']['close'](),_0x18c338['ctx']=null,_0xfd14d2());
return _0x18c338;

},'codecs':function(_0xc7a736){
return(this||_0x483f3e)['_codecs'][_0xc7a736['replace'](/^x-/,'')];

},'_setup':function(){
var _0x1f80be=this||_0x483f3e;
_0x1f80be['state']=_0x1f80be['ctx']?_0x1f80be['ctx']['state']||'running':'running';
_0x1f80be['_autoSuspend']();
if(!_0x1f80be['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x43c033=new Audio();
'undefined'===typeof _0x43c033['oncanplaythrough']&&(_0x1f80be['_canPlayEvent']='canplay');

}catch(_0x56b62f){
_0x1f80be['noAudio']=!0x0;

}else _0x1f80be['noAudio']=!0x0;
try{
_0x43c033=new Audio(),_0x43c033['muted']&&(_0x1f80be['noAudio']=!0x0);

}catch(_0x232d54){

}_0x1f80be['noAudio']||_0x1f80be['_setupCodecs']();
return _0x1f80be;

},'_setupCodecs':function(){
var _0x557784=this||_0x483f3e,_0x3ce8ce=null;
try{
_0x3ce8ce='undefined'!==typeof Audio?new Audio():null;

}catch(_0x2813ab){
return _0x557784;

}if(!_0x3ce8ce||'function'!==typeof _0x3ce8ce['canPlayType'])return _0x557784;
var _0x3e8bdc=_0x3ce8ce['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x292194=_0x557784['_navigator']&&_0x557784['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x292194=_0x292194&&0x21>parseInt(_0x292194[0x0]['split']('/')[0x1],0xa);
_0x557784['_codecs']={
'mp3':!(_0x292194||!_0x3e8bdc&&!_0x3ce8ce['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x3e8bdc,'opus':!!_0x3ce8ce['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3ce8ce['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x3ce8ce['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3ce8ce['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3ce8ce['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x3ce8ce['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x3ce8ce['canPlayType']('audio/x-m4a;
')||_0x3ce8ce['canPlayType']('audio/m4a;
')||_0x3ce8ce['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3ce8ce['canPlayType']('audio/x-mp4;
')||_0x3ce8ce['canPlayType']('audio/mp4;
')||_0x3ce8ce['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3ce8ce['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x3ce8ce['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x3ce8ce['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x3ce8ce['canPlayType']('audio/x-flac;
')||_0x3ce8ce['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x557784;

},'_enableMobileAudio':function(){
var _0x46aab3=this||_0x483f3e,_0x1d9477=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i['test'](_0x46aab3['_navigator']&&_0x46aab3['_navigator']['userAgent']),_0xfccba8=!!('ontouchend'in window||_0x46aab3['_navigator']&&0x0<_0x46aab3['_navigator']['maxTouchPoints']||_0x46aab3['_navigator']&&0x0<_0x46aab3['_navigator']['msMaxTouchPoints']);
if(!_0x46aab3['_mobileEnabled']&&_0x46aab3['ctx']&&(_0x1d9477||_0xfccba8)){
_0x46aab3['_mobileEnabled']=!0x1;
!_0x46aab3['_mobileUnloaded']&&0xac44!==_0x46aab3['ctx']['sampleRate']&&(_0x46aab3['_mobileUnloaded']=!0x0,_0x46aab3['unload']());
_0x46aab3['_scratchBuffer']=_0x46aab3['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x57375d=function(){
var _0x2f9ac7=_0x46aab3['ctx']['createBufferSource']();
_0x2f9ac7['buffer']=_0x46aab3['_scratchBuffer'];
_0x2f9ac7['connect'](_0x46aab3['ctx']['destination']);
'undefined'===typeof _0x2f9ac7['start']?_0x2f9ac7['noteOn'](0x0):_0x2f9ac7['start'](0x0);
_0x2f9ac7['onended']=function(){
_0x2f9ac7['disconnect'](0x0);
_0x46aab3['_mobileEnabled']=!0x0;
_0x46aab3['mobileAutoEnable']=!0x1;
document['removeEventListener']('touchend',_0x57375d,!0x0);

};

};
document['addEventListener']('touchend',_0x57375d,!0x0);
return _0x46aab3;

}
},'_autoSuspend':function(){
var _0x212810=this;
if(_0x212810['autoSuspend']&&_0x212810['ctx']&&'undefined'!==typeof _0x212810['ctx']['suspend']&&_0x483f3e['usingWebAudio']){
for(var _0x494804=0x0;
_0x494804<_0x212810['_howls']['length'];
_0x494804++)if(_0x212810['_howls'][_0x494804]['_webAudio'])for(var _0x13fcc1=0x0;
_0x13fcc1<_0x212810['_howls'][_0x494804]['_sounds']['length'];
_0x13fcc1++)if(!_0x212810['_howls'][_0x494804]['_sounds'][_0x13fcc1]['_paused'])return _0x212810;
_0x212810['_suspendTimer']&&clearTimeout(_0x212810['_suspendTimer']);
_0x212810['_suspendTimer']=setTimeout(function(){
_0x212810['autoSuspend']&&(_0x212810['_suspendTimer']=null,_0x212810['state']='suspending',_0x212810['ctx']['suspend']()['then'](function(){
_0x212810['state']='suspended';
_0x212810['_resumeAfterSuspend']&&(delete _0x212810['_resumeAfterSuspend'],_0x212810['_autoResume']());

}));

},0x7530);
return _0x212810;

}
},'_autoResume':function(){
var _0x32f783=this;
if(_0x32f783['ctx']&&'undefined'!==typeof _0x32f783['ctx']['resume']&&_0x483f3e['usingWebAudio'])return'running'===_0x32f783['state']&&_0x32f783['_suspendTimer']?(clearTimeout(_0x32f783['_suspendTimer']),_0x32f783['_suspendTimer']=null):'suspended'===_0x32f783['state']?(_0x32f783['state']='resuming',_0x32f783['ctx']['resume']()['then'](function(){
_0x32f783['state']='running';
for(var _0x2c0a98=0x0;
_0x2c0a98<_0x32f783['_howls']['length'];
_0x2c0a98++)_0x32f783['_howls'][_0x2c0a98]['_emit']('resume');

}),_0x32f783['_suspendTimer']&&(clearTimeout(_0x32f783['_suspendTimer']),_0x32f783['_suspendTimer']=null)):'suspending'===_0x32f783['state']&&(_0x32f783['_resumeAfterSuspend']=!0x0),_0x32f783;

}
};
var _0x483f3e=new _0x1a024f(),_0x253d4c=function(_0x13b4c2){
!_0x13b4c2['src']||0x0===_0x13b4c2['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x13b4c2);

};
_0x253d4c['prototype']={
'init':function(_0xae0b09){
var _0x367836=this;
_0x483f3e['ctx']||_0xfd14d2();
_0x367836['_autoplay']=_0xae0b09['autoplay']||!0x1;
_0x367836['_format']='string'!==typeof _0xae0b09['format']?_0xae0b09['format']:[_0xae0b09['format']];
_0x367836['_html5']=_0xae0b09['html5']||!0x1;
_0x367836['_muted']=_0xae0b09['mute']||!0x1;
_0x367836['_loop']=_0xae0b09['loop']||!0x1;
_0x367836['_pool']=_0xae0b09['pool']||0x5;
_0x367836['_preload']='boolean'===typeof _0xae0b09['preload']?_0xae0b09['preload']:!0x0;
_0x367836['_rate']=_0xae0b09['rate']||0x1;
_0x367836['_sprite']=_0xae0b09['sprite']||{

};
_0x367836['_src']='string'!==typeof _0xae0b09['src']?_0xae0b09['src']:[_0xae0b09['src']];
_0x367836['_volume']=void 0x0!==_0xae0b09['volume']?_0xae0b09['volume']:0x1;
_0x367836['_duration']=0x0;
_0x367836['_state']='unloaded';
_0x367836['_sounds']=[];
_0x367836['_endTimers']={

};
_0x367836['_queue']=[];
_0x367836['_onend']=_0xae0b09['onend']?[{
'fn':_0xae0b09['onend']
}]:[];
_0x367836['_onfade']=_0xae0b09['onfade']?[{
'fn':_0xae0b09['onfade']
}]:[];
_0x367836['_onload']=_0xae0b09['onload']?[{
'fn':_0xae0b09['onload']
}]:[];
_0x367836['_onloaderror']=_0xae0b09['onloaderror']?[{
'fn':_0xae0b09['onloaderror']
}]:[];
_0x367836['_onpause']=_0xae0b09['onpause']?[{
'fn':_0xae0b09['onpause']
}]:[];
_0x367836['_onplay']=_0xae0b09['onplay']?[{
'fn':_0xae0b09['onplay']
}]:[];
_0x367836['_onstop']=_0xae0b09['onstop']?[{
'fn':_0xae0b09['onstop']
}]:[];
_0x367836['_onmute']=_0xae0b09['onmute']?[{
'fn':_0xae0b09['onmute']
}]:[];
_0x367836['_onvolume']=_0xae0b09['onvolume']?[{
'fn':_0xae0b09['onvolume']
}]:[];
_0x367836['_onrate']=_0xae0b09['onrate']?[{
'fn':_0xae0b09['onrate']
}]:[];
_0x367836['_onseek']=_0xae0b09['onseek']?[{
'fn':_0xae0b09['onseek']
}]:[];
_0x367836['_onresume']=[];
_0x367836['_webAudio']=_0x483f3e['usingWebAudio']&&!_0x367836['_html5'];
'undefined'!==typeof _0x483f3e['ctx']&&_0x483f3e['ctx']&&_0x483f3e['mobileAutoEnable']&&_0x483f3e['_enableMobileAudio']();
_0x483f3e['_howls']['push'](_0x367836);
_0x367836['_autoplay']&&_0x367836['_queue']['push']({
'event':'play','action':function(){
_0x367836['play']();

}
});
_0x367836['_preload']&&_0x367836['load']();
return _0x367836;

},'load':function(){
var _0x1ec0f6=null;
if(_0x483f3e['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x3ecb60=0x0;
_0x3ecb60<this['_src']['length'];
_0x3ecb60++){
var _0x4e11c7,_0x3619d2;
if(this['_format']&&this['_format'][_0x3ecb60])_0x4e11c7=this['_format'][_0x3ecb60];
else{
_0x3619d2=this['_src'][_0x3ecb60];
if('string'!==typeof _0x3619d2){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x4e11c7=/^data:audio\/([^;
,]+);
/i['exec'](_0x3619d2))||(_0x4e11c7=/\.([^.]+)$/['exec'](_0x3619d2['split']('?',0x1)[0x0]));
_0x4e11c7&&(_0x4e11c7=_0x4e11c7[0x1]['toLowerCase']());

}if(_0x483f3e['codecs'](_0x4e11c7)){
_0x1ec0f6=this['_src'][_0x3ecb60];
break;

}
}if(_0x1ec0f6){
this['_src']=_0x1ec0f6;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x1ec0f6['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x44e84c(this);
if(this['_webAudio']){
var _0x33e531=this,_0x2f496b=_0x33e531['_src'];
if(_0x425ab8[_0x2f496b])_0x33e531['_duration']=_0x425ab8[_0x2f496b]['duration'],_0x5e7d4d(_0x33e531);
else if(/^data:[^;
]+;
base64,/['test'](_0x2f496b)){
_0x1ec0f6=atob(_0x2f496b['split'](',')[0x1]);
_0x3ecb60=new Uint8Array(_0x1ec0f6['length']);
for(_0x4e11c7=0x0;
_0x4e11c7<_0x1ec0f6['length'];
++_0x4e11c7)_0x3ecb60[_0x4e11c7]=_0x1ec0f6['charCodeAt'](_0x4e11c7);
_0x283d8f(_0x3ecb60['buffer'],_0x33e531);

}else{
var _0x80cc6=new XMLHttpRequest();
_0x80cc6['open']('GET',_0x2f496b,!0x0);
_0x80cc6['responseType']='arraybuffer';
_0x80cc6['onload']=function(){
var _0x2b6721=(_0x80cc6['status']+'')[0x0];
'0'!==_0x2b6721&&'2'!==_0x2b6721&&'3'!==_0x2b6721?_0x33e531['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x80cc6['status']+'.'):_0x283d8f(_0x80cc6['response'],_0x33e531);

};
_0x80cc6['onerror']=function(){
_0x33e531['_webAudio']&&(_0x33e531['_html5']=!0x0,_0x33e531['_webAudio']=!0x1,_0x33e531['_sounds']=[],delete _0x425ab8[_0x2f496b],_0x33e531['load']());

};
try{
_0x80cc6['send']();

}catch(_0x9e986b){
_0x80cc6['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x560953,_0x1251c1){
var _0x48801e=this,_0x5a7f01=null;
if('number'===typeof _0x560953)_0x5a7f01=_0x560953,_0x560953=null;
else{
if('string'===typeof _0x560953&&'loaded'===_0x48801e['_state']&&!_0x48801e['_sprite'][_0x560953])return null;
if('undefined'===typeof _0x560953){
_0x560953='__default';
for(var _0x339fdf=0x0,_0x38cc63=0x0;
_0x38cc63<_0x48801e['_sounds']['length'];
_0x38cc63++)_0x48801e['_sounds'][_0x38cc63]['_paused']&&!_0x48801e['_sounds'][_0x38cc63]['_ended']&&(_0x339fdf++,_0x5a7f01=_0x48801e['_sounds'][_0x38cc63]['_id']);
0x1===_0x339fdf?_0x560953=null:_0x5a7f01=null;

}
}var _0x4e099b=_0x5a7f01?_0x48801e['_soundById'](_0x5a7f01):_0x48801e['_inactiveSound']();
if(!_0x4e099b)return null;
_0x5a7f01&&!_0x560953&&(_0x560953=_0x4e099b['_sprite']||'__default');
if('loaded'!==_0x48801e['_state']&&!_0x48801e['_sprite'][_0x560953])return _0x48801e['_queue']['push']({
'event':'play','action':function(){
_0x48801e['play'](_0x48801e['_soundById'](_0x4e099b['_id'])?_0x4e099b['_id']:void 0x0);

}
}),_0x4e099b['_id'];
if(_0x5a7f01&&!_0x4e099b['_paused'])return _0x1251c1||setTimeout(function(){
_0x48801e['_emit']('play',_0x4e099b['_id']);

},0x0),_0x4e099b['_id'];
_0x48801e['_webAudio']&&_0x483f3e['_autoResume']();
var _0x540c7f=Math['max'](0x0,0x0<_0x4e099b['_seek']?_0x4e099b['_seek']:_0x48801e['_sprite'][_0x560953][0x0]/0x3e8),_0xc5aa41=Math['max'](0x0,(_0x48801e['_sprite'][_0x560953][0x0]+_0x48801e['_sprite'][_0x560953][0x1])/0x3e8-_0x540c7f),_0x3053ea=0x3e8*_0xc5aa41/Math['abs'](_0x4e099b['_rate']);
_0x4e099b['_paused']=!0x1;
_0x4e099b['_ended']=!0x1;
_0x4e099b['_sprite']=_0x560953;
_0x4e099b['_seek']=_0x540c7f;
_0x4e099b['_start']=_0x48801e['_sprite'][_0x560953][0x0]/0x3e8;
_0x4e099b['_stop']=(_0x48801e['_sprite'][_0x560953][0x0]+_0x48801e['_sprite'][_0x560953][0x1])/0x3e8;
_0x4e099b['_loop']=!(!_0x4e099b['_loop']&&!_0x48801e['_sprite'][_0x560953][0x2]);
var _0xb15d9f=_0x4e099b['_node'];
if(_0x48801e['_webAudio'])_0x5a7f01=function(){
_0x48801e['_refreshBuffer'](_0x4e099b);
_0xb15d9f['gain']['setValueAtTime'](_0x4e099b['_muted']||_0x48801e['_muted']?0x0:_0x4e099b['_volume'],_0x483f3e['ctx']['currentTime']);
_0x4e099b['_playStart']=_0x483f3e['ctx']['currentTime'];
'undefined'===typeof _0xb15d9f['bufferSource']['start']?_0x4e099b['_loop']?_0xb15d9f['bufferSource']['noteGrainOn'](0x0,_0x540c7f,0x15180):_0xb15d9f['bufferSource']['noteGrainOn'](0x0,_0x540c7f,_0xc5aa41):_0x4e099b['_loop']?_0xb15d9f['bufferSource']['start'](0x0,_0x540c7f,0x15180):_0xb15d9f['bufferSource']['start'](0x0,_0x540c7f,_0xc5aa41);
Infinity!==_0x3053ea&&(_0x48801e['_endTimers'][_0x4e099b['_id']]=setTimeout(_0x48801e['_ended']['bind'](_0x48801e,_0x4e099b),_0x3053ea));
_0x1251c1||setTimeout(function(){
_0x48801e['_emit']('play',_0x4e099b['_id']);

},0x0);

},_0x339fdf='running'===_0x483f3e['state'],'loaded'===_0x48801e['_state']&&_0x339fdf?_0x5a7f01():(_0x48801e['once'](_0x339fdf?'load':'resume',_0x5a7f01,_0x339fdf?_0x4e099b['_id']:null),_0x48801e['_clearTimer'](_0x4e099b['_id']));
else{
var _0x14e8bd=function(){
_0xb15d9f['currentTime']=_0x540c7f;
_0xb15d9f['muted']=_0x4e099b['_muted']||_0x48801e['_muted']||_0x483f3e['_muted']||_0xb15d9f['muted'];
_0xb15d9f['volume']=_0x4e099b['_volume']*_0x483f3e['volume']();
_0xb15d9f['playbackRate']=_0x4e099b['_rate'];
setTimeout(function(){
_0xb15d9f['play']();
Infinity!==_0x3053ea&&(_0x48801e['_endTimers'][_0x4e099b['_id']]=setTimeout(_0x48801e['_ended']['bind'](_0x48801e,_0x4e099b),_0x3053ea));
_0x1251c1||_0x48801e['_emit']('play',_0x4e099b['_id']);

},0x0);

},_0x5a7f01='loaded'===_0x48801e['_state']&&(window&&window['ejecta']||!_0xb15d9f['readyState']&&_0x483f3e['_navigator']['isCocoonJS']);
if(0x4===_0xb15d9f['readyState']||_0x5a7f01)_0x14e8bd();
else{
var _0x19c9a0=function(){
_0x14e8bd();
_0xb15d9f['removeEventListener'](_0x483f3e['_canPlayEvent'],_0x19c9a0,!0x1);

};
_0xb15d9f['addEventListener'](_0x483f3e['_canPlayEvent'],_0x19c9a0,!0x1);
_0x48801e['_clearTimer'](_0x4e099b['_id']);

}
}return _0x4e099b['_id'];

},'pause':function(_0x1f82b0,_0x251197){
var _0x5f38f1=this;
if('loaded'!==_0x5f38f1['_state'])return _0x5f38f1['_queue']['push']({
'event':'pause','action':function(){
_0x5f38f1['pause'](_0x1f82b0);

}
}),_0x5f38f1;
for(var _0x375d64=_0x5f38f1['_getSoundIds'](_0x1f82b0),_0xea1ea9=0x0;
_0xea1ea9<_0x375d64['length'];
_0xea1ea9++){
_0x5f38f1['_clearTimer'](_0x375d64[_0xea1ea9]);
var _0x2f75a2=_0x5f38f1['_soundById'](_0x375d64[_0xea1ea9]);
if(_0x2f75a2&&!_0x2f75a2['_paused']&&(_0x2f75a2['_seek']=_0x5f38f1['seek'](_0x375d64[_0xea1ea9]),_0x2f75a2['_rateSeek']=0x0,_0x2f75a2['_paused']=!0x0,_0x5f38f1['_stopFade'](_0x375d64[_0xea1ea9]),_0x2f75a2['_node']))if(_0x5f38f1['_webAudio']){
if(!_0x2f75a2['_node']['bufferSource'])break;
'undefined'===typeof _0x2f75a2['_node']['bufferSource']['stop']?_0x2f75a2['_node']['bufferSource']['noteOff'](0x0):_0x2f75a2['_node']['bufferSource']['stop'](0x0);
_0x5f38f1['_cleanBuffer'](_0x2f75a2['_node']);

}else(!isNaN(_0x2f75a2['_node']['duration'])||Infinity===_0x2f75a2['_node']['duration'])&&_0x2f75a2['_node']['pause']();
_0x251197||_0x5f38f1['_emit']('pause',_0x2f75a2?_0x2f75a2['_id']:null);

}return _0x5f38f1;

},'stop':function(_0x4444df,_0x4c974f){
var _0x3855b4=this;
if('loaded'!==_0x3855b4['_state'])return _0x3855b4['_queue']['push']({
'event':'stop','action':function(){
_0x3855b4['stop'](_0x4444df);

}
}),_0x3855b4;
for(var _0x39548e=_0x3855b4['_getSoundIds'](_0x4444df),_0x1431e1=0x0;
_0x1431e1<_0x39548e['length'];
_0x1431e1++){
_0x3855b4['_clearTimer'](_0x39548e[_0x1431e1]);
var _0x438209=_0x3855b4['_soundById'](_0x39548e[_0x1431e1]);
if(_0x438209&&(_0x438209['_seek']=_0x438209['_start']||0x0,_0x438209['_rateSeek']=0x0,_0x438209['_paused']=!0x0,_0x438209['_ended']=!0x0,_0x3855b4['_stopFade'](_0x39548e[_0x1431e1]),_0x438209['_node']))if(_0x3855b4['_webAudio']){
if(!_0x438209['_node']['bufferSource']){
_0x4c974f||_0x3855b4['_emit']('stop',_0x438209['_id']);
break;

}'undefined'===typeof _0x438209['_node']['bufferSource']['stop']?_0x438209['_node']['bufferSource']['noteOff'](0x0):_0x438209['_node']['bufferSource']['stop'](0x0);
_0x3855b4['_cleanBuffer'](_0x438209['_node']);

}else if(!isNaN(_0x438209['_node']['duration'])||Infinity===_0x438209['_node']['duration'])_0x438209['_node']['currentTime']=_0x438209['_start']||0x0,_0x438209['_node']['pause']();
_0x438209&&!_0x4c974f&&_0x3855b4['_emit']('stop',_0x438209['_id']);

}return _0x3855b4;

},'mute':function(_0x1f4af2,_0x3a2d66){
var _0x2ab93d=this;
if('loaded'!==_0x2ab93d['_state'])return _0x2ab93d['_queue']['push']({
'event':'mute','action':function(){
_0x2ab93d['mute'](_0x1f4af2,_0x3a2d66);

}
}),_0x2ab93d;
if('undefined'===typeof _0x3a2d66)if('boolean'===typeof _0x1f4af2)_0x2ab93d['_muted']=_0x1f4af2;
else return _0x2ab93d['_muted'];
for(var _0x48a184=_0x2ab93d['_getSoundIds'](_0x3a2d66),_0x3c89e9=0x0;
_0x3c89e9<_0x48a184['length'];
_0x3c89e9++){
var _0x5416a7=_0x2ab93d['_soundById'](_0x48a184[_0x3c89e9]);
_0x5416a7&&(_0x5416a7['_muted']=_0x1f4af2,_0x2ab93d['_webAudio']&&_0x5416a7['_node']?_0x5416a7['_node']['gain']['setValueAtTime'](_0x1f4af2?0x0:_0x5416a7['_volume'],_0x483f3e['ctx']['currentTime']):_0x5416a7['_node']&&(_0x5416a7['_node']['muted']=_0x483f3e['_muted']?!0x0:_0x1f4af2),_0x2ab93d['_emit']('mute',_0x5416a7['_id']));

}return _0x2ab93d;

},'volume':function(){
var _0x338b93=this,_0x10dead=arguments,_0x570343,_0xac5d6e;
if(0x0===_0x10dead['length'])return _0x338b93['_volume'];
0x1===_0x10dead['length']||0x2===_0x10dead['length']&&'undefined'===typeof _0x10dead[0x1]?0x0<=_0x338b93['_getSoundIds']()['indexOf'](_0x10dead[0x0])?_0xac5d6e=parseInt(_0x10dead[0x0],0xa):_0x570343=parseFloat(_0x10dead[0x0]):0x2<=_0x10dead['length']&&(_0x570343=parseFloat(_0x10dead[0x0]),_0xac5d6e=parseInt(_0x10dead[0x1],0xa));
var _0x4084f3;
if('undefined'!==typeof _0x570343&&0x0<=_0x570343&&0x1>=_0x570343){
if('loaded'!==_0x338b93['_state'])return _0x338b93['_queue']['push']({
'event':'volume','action':function(){
_0x338b93['volume']['apply'](_0x338b93,_0x10dead);

}
}),_0x338b93;
'undefined'===typeof _0xac5d6e&&(_0x338b93['_volume']=_0x570343);
_0xac5d6e=_0x338b93['_getSoundIds'](_0xac5d6e);
for(var _0x4b0efd=0x0;
_0x4b0efd<_0xac5d6e['length'];
_0x4b0efd++)if(_0x4084f3=_0x338b93['_soundById'](_0xac5d6e[_0x4b0efd]))_0x4084f3['_volume']=_0x570343,_0x10dead[0x2]||_0x338b93['_stopFade'](_0xac5d6e[_0x4b0efd]),_0x338b93['_webAudio']&&_0x4084f3['_node']&&!_0x4084f3['_muted']?_0x4084f3['_node']['gain']['setValueAtTime'](_0x570343,_0x483f3e['ctx']['currentTime']):_0x4084f3['_node']&&!_0x4084f3['_muted']&&(_0x4084f3['_node']['volume']=_0x570343*_0x483f3e['volume']()),_0x338b93['_emit']('volume',_0x4084f3['_id']);

}else return(_0x4084f3=_0xac5d6e?_0x338b93['_soundById'](_0xac5d6e):_0x338b93['_sounds'][0x0])?_0x4084f3['_volume']:0x0;
return _0x338b93;

},'fade':function(_0x334005,_0x25b96c,_0x19c5b7,_0x4626b7){
var _0x1b3814=this,_0x2a51a0=Math['abs'](_0x334005-_0x25b96c),_0x1aa2a8=_0x334005>_0x25b96c?'out':'in',_0x5cf4c7=_0x2a51a0/0.01,_0x2a51a0=0x0<_0x5cf4c7?_0x19c5b7/_0x5cf4c7:_0x19c5b7;
0x4>_0x2a51a0&&(_0x5cf4c7=Math['ceil'](_0x5cf4c7/(0x4/_0x2a51a0)),_0x2a51a0=0x4);
if('loaded'!==_0x1b3814['_state'])return _0x1b3814['_queue']['push']({
'event':'fade','action':function(){
_0x1b3814['fade'](_0x334005,_0x25b96c,_0x19c5b7,_0x4626b7);

}
}),_0x1b3814;
_0x1b3814['volume'](_0x334005,_0x4626b7);
for(var _0xd6ad92=_0x1b3814['_getSoundIds'](_0x4626b7),_0x50340c=0x0;
_0x50340c<_0xd6ad92['length'];
_0x50340c++){
var _0x55b923=_0x1b3814['_soundById'](_0xd6ad92[_0x50340c]);
if(_0x55b923){
_0x4626b7||_0x1b3814['_stopFade'](_0xd6ad92[_0x50340c]);
if(_0x1b3814['_webAudio']&&!_0x55b923['_muted']){
var _0x59ff7f=_0x483f3e['ctx']['currentTime'],_0x12e642=_0x59ff7f+_0x19c5b7/0x3e8;
_0x55b923['_volume']=_0x334005;
_0x55b923['_node']['gain']['setValueAtTime'](_0x334005,_0x59ff7f);
_0x55b923['_node']['gain']['linearRampToValueAtTime'](_0x25b96c,_0x12e642);

}var _0x49b2eb=_0x334005;
_0x55b923['_interval']=setInterval(function(_0x519720,_0x27f3c6){
0x0<_0x5cf4c7&&(_0x49b2eb+='in'===_0x1aa2a8?0.01:-0.01);
_0x49b2eb=Math['max'](0x0,_0x49b2eb);
_0x49b2eb=Math['min'](0x1,_0x49b2eb);
_0x49b2eb=Math['round'](0x64*_0x49b2eb)/0x64;
_0x1b3814['_webAudio']?('undefined'===typeof _0x4626b7&&(_0x1b3814['_volume']=_0x49b2eb),_0x27f3c6['_volume']=_0x49b2eb):_0x1b3814['volume'](_0x49b2eb,_0x519720,!0x0);
_0x49b2eb===_0x25b96c&&(clearInterval(_0x27f3c6['_interval']),_0x27f3c6['_interval']=null,_0x1b3814['volume'](_0x49b2eb,_0x519720),_0x1b3814['_emit']('fade',_0x519720));

}['bind'](_0x1b3814,_0xd6ad92[_0x50340c],_0x55b923),_0x2a51a0);

}
}return _0x1b3814;

},'_stopFade':function(_0x35d9e9){
var _0x54868e=this['_soundById'](_0x35d9e9);
_0x54868e&&_0x54868e['_interval']&&(this['_webAudio']&&_0x54868e['_node']['gain']['cancelScheduledValues'](_0x483f3e['ctx']['currentTime']),clearInterval(_0x54868e['_interval']),_0x54868e['_interval']=null,this['_emit']('fade',_0x35d9e9));
return this;

},'loop':function(){
var _0x597369=arguments,_0x56f627,_0x54f5e1;
if(0x0===_0x597369['length'])return this['_loop'];
if(0x1===_0x597369['length'])if('boolean'===typeof _0x597369[0x0])this['_loop']=_0x56f627=_0x597369[0x0];
else return(_0x597369=this['_soundById'](parseInt(_0x597369[0x0],0xa)))?_0x597369['_loop']:!0x1;
else 0x2===_0x597369['length']&&(_0x56f627=_0x597369[0x0],_0x54f5e1=parseInt(_0x597369[0x1],0xa));
_0x54f5e1=this['_getSoundIds'](_0x54f5e1);
for(var _0x42c39c=0x0;
_0x42c39c<_0x54f5e1['length'];
_0x42c39c++)if(_0x597369=this['_soundById'](_0x54f5e1[_0x42c39c]))if(_0x597369['_loop']=_0x56f627,this['_webAudio']&&_0x597369['_node']&&_0x597369['_node']['bufferSource']&&(_0x597369['_node']['bufferSource']['loop']=_0x56f627))_0x597369['_node']['bufferSource']['loopStart']=_0x597369['_start']||0x0,_0x597369['_node']['bufferSource']['loopEnd']=_0x597369['_stop'];
return this;

},'rate':function(){
var _0x30c29d=this,_0x314522=arguments,_0x314ee5,_0x2bedd3;
0x0===_0x314522['length']?_0x2bedd3=_0x30c29d['_sounds'][0x0]['_id']:0x1===_0x314522['length']?0x0<=_0x30c29d['_getSoundIds']()['indexOf'](_0x314522[0x0])?_0x2bedd3=parseInt(_0x314522[0x0],0xa):_0x314ee5=parseFloat(_0x314522[0x0]):0x2===_0x314522['length']&&(_0x314ee5=parseFloat(_0x314522[0x0]),_0x2bedd3=parseInt(_0x314522[0x1],0xa));
var _0x45975b;
if('number'===typeof _0x314ee5){
if('loaded'!==_0x30c29d['_state'])return _0x30c29d['_queue']['push']({
'event':'rate','action':function(){
_0x30c29d['rate']['apply'](_0x30c29d,_0x314522);

}
}),_0x30c29d;
'undefined'===typeof _0x2bedd3&&(_0x30c29d['_rate']=_0x314ee5);
_0x2bedd3=_0x30c29d['_getSoundIds'](_0x2bedd3);
for(var _0x55a3eb=0x0;
_0x55a3eb<_0x2bedd3['length'];
_0x55a3eb++)if(_0x45975b=_0x30c29d['_soundById'](_0x2bedd3[_0x55a3eb])){
_0x45975b['_rateSeek']=_0x30c29d['seek'](_0x2bedd3[_0x55a3eb]);
_0x45975b['_playStart']=_0x30c29d['_webAudio']?_0x483f3e['ctx']['currentTime']:_0x45975b['_playStart'];
_0x45975b['_rate']=_0x314ee5;
_0x30c29d['_webAudio']&&_0x45975b['_node']&&_0x45975b['_node']['bufferSource']?_0x45975b['_node']['bufferSource']['playbackRate']['value']=_0x314ee5:_0x45975b['_node']&&(_0x45975b['_node']['playbackRate']=_0x314ee5);
var _0x42ef89=_0x30c29d['seek'](_0x2bedd3[_0x55a3eb]),_0x42ef89=0x3e8*((_0x30c29d['_sprite'][_0x45975b['_sprite']][0x0]+_0x30c29d['_sprite'][_0x45975b['_sprite']][0x1])/0x3e8-_0x42ef89)/Math['abs'](_0x45975b['_rate']);
if(_0x30c29d['_endTimers'][_0x2bedd3[_0x55a3eb]]||!_0x45975b['_paused'])_0x30c29d['_clearTimer'](_0x2bedd3[_0x55a3eb]),_0x30c29d['_endTimers'][_0x2bedd3[_0x55a3eb]]=setTimeout(_0x30c29d['_ended']['bind'](_0x30c29d,_0x45975b),_0x42ef89);
_0x30c29d['_emit']('rate',_0x45975b['_id']);

}
}else return(_0x45975b=_0x30c29d['_soundById'](_0x2bedd3))?_0x45975b['_rate']:_0x30c29d['_rate'];
return _0x30c29d;

},'seek':function(){
var _0xcce40=this,_0x166110=arguments,_0x175d94,_0x27051e;
0x0===_0x166110['length']?_0x27051e=_0xcce40['_sounds'][0x0]['_id']:0x1===_0x166110['length']?0x0<=_0xcce40['_getSoundIds']()['indexOf'](_0x166110[0x0])?_0x27051e=parseInt(_0x166110[0x0],0xa):(_0x27051e=_0xcce40['_sounds'][0x0]['_id'],_0x175d94=parseFloat(_0x166110[0x0])):0x2===_0x166110['length']&&(_0x175d94=parseFloat(_0x166110[0x0]),_0x27051e=parseInt(_0x166110[0x1],0xa));
if('undefined'===typeof _0x27051e)return _0xcce40;
if('loaded'!==_0xcce40['_state'])return _0xcce40['_queue']['push']({
'event':'seek','action':function(){
_0xcce40['seek']['apply'](_0xcce40,_0x166110);

}
}),_0xcce40;
var _0x988258=_0xcce40['_soundById'](_0x27051e);
if(_0x988258)if('number'===typeof _0x175d94&&0x0<=_0x175d94){
var _0x4734a4=_0xcce40['playing'](_0x27051e);
_0x4734a4&&_0xcce40['pause'](_0x27051e,!0x0);
_0x988258['_seek']=_0x175d94;
_0x988258['_ended']=!0x1;
_0xcce40['_clearTimer'](_0x27051e);
_0x4734a4&&_0xcce40['play'](_0x27051e,!0x0);
!_0xcce40['_webAudio']&&_0x988258['_node']&&(_0x988258['_node']['currentTime']=_0x175d94);
_0xcce40['_emit']('seek',_0x27051e);

}else return _0xcce40['_webAudio']?(_0x175d94=_0xcce40['playing'](_0x27051e)?_0x483f3e['ctx']['currentTime']-_0x988258['_playStart']:0x0,_0x988258['_seek']+((_0x988258['_rateSeek']?_0x988258['_rateSeek']-_0x988258['_seek']:0x0)+_0x175d94*Math['abs'](_0x988258['_rate']))):_0x988258['_node']['currentTime'];
return _0xcce40;

},'playing':function(_0x208ca0){
if('number'===typeof _0x208ca0)return(_0x208ca0=this['_soundById'](_0x208ca0))?!_0x208ca0['_paused']:!0x1;
for(_0x208ca0=0x0;
_0x208ca0<this['_sounds']['length'];
_0x208ca0++)if(!this['_sounds'][_0x208ca0]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x315d80){
var _0x3679a8=this['_duration'];
(_0x315d80=this['_soundById'](_0x315d80))&&(_0x3679a8=this['_sprite'][_0x315d80['_sprite']][0x1]/0x3e8);
return _0x3679a8;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x2e5258=this['_sounds'],_0xcfbc03=0x0;
_0xcfbc03<_0x2e5258['length'];
_0xcfbc03++){
_0x2e5258[_0xcfbc03]['_paused']||(this['stop'](_0x2e5258[_0xcfbc03]['_id']),this['_emit']('end',_0x2e5258[_0xcfbc03]['_id']));
this['_webAudio']||(_0x2e5258[_0xcfbc03]['_node']['src']='data:audio/wav;
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=',_0x2e5258[_0xcfbc03]['_node']['removeEventListener']('error',_0x2e5258[_0xcfbc03]['_errorFn'],!0x1),_0x2e5258[_0xcfbc03]['_node']['removeEventListener'](_0x483f3e['_canPlayEvent'],_0x2e5258[_0xcfbc03]['_loadFn'],!0x1));
delete _0x2e5258[_0xcfbc03]['_node'];
this['_clearTimer'](_0x2e5258[_0xcfbc03]['_id']);
var _0x73aa91=_0x483f3e['_howls']['indexOf'](this);
0x0<=_0x73aa91&&_0x483f3e['_howls']['splice'](_0x73aa91,0x1);

}_0x2e5258=!0x0;
for(_0xcfbc03=0x0;
_0xcfbc03<_0x483f3e['_howls']['length'];
_0xcfbc03++)if(_0x483f3e['_howls'][_0xcfbc03]['_src']===this['_src']){
_0x2e5258=!0x1;
break;

}_0x425ab8&&_0x2e5258&&delete _0x425ab8[this['_src']];
_0x483f3e['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x37b52e,_0x562473,_0x4c47a4,_0x389b45){
_0x37b52e=this['_on'+_0x37b52e];
'function'===typeof _0x562473&&_0x37b52e['push'](_0x389b45?{
'id':_0x4c47a4,'fn':_0x562473,'once':_0x389b45
}:{
'id':_0x4c47a4,'fn':_0x562473
});
return this;

},'off':function(_0x567618,_0x1b91de,_0x17d8de){
var _0x3aa5fb=this['_on'+_0x567618],_0x297c41=0x0;
if(_0x1b91de)for(_0x297c41=0x0;
_0x297c41<_0x3aa5fb['length'];
_0x297c41++){
if(_0x1b91de===_0x3aa5fb[_0x297c41]['fn']&&_0x17d8de===_0x3aa5fb[_0x297c41]['id']){
_0x3aa5fb['splice'](_0x297c41,0x1);
break;

}
}else if(_0x567618)this['_on'+_0x567618]=[];
else{
_0x567618=Object['keys'](this);
for(_0x297c41=0x0;
_0x297c41<_0x567618['length'];
_0x297c41++)0x0===_0x567618[_0x297c41]['indexOf']('_on')&&Array['isArray'](this[_0x567618[_0x297c41]])&&(this[_0x567618[_0x297c41]]=[]);

}return this;

},'once':function(_0xdafbe9,_0x2c2eba,_0x39e5ec){
this['on'](_0xdafbe9,_0x2c2eba,_0x39e5ec,0x1);
return this;

},'_emit':function(_0x21d3cd,_0x5863c6,_0x1d9353){
for(var _0x39fb61=this['_on'+_0x21d3cd],_0xd15092=_0x39fb61['length']-0x1;
0x0<=_0xd15092;
_0xd15092--)if(!_0x39fb61[_0xd15092]['id']||_0x39fb61[_0xd15092]['id']===_0x5863c6||'load'===_0x21d3cd)setTimeout(function(_0x1f90f5){
_0x1f90f5['call'](this,_0x5863c6,_0x1d9353);

}['bind'](this,_0x39fb61[_0xd15092]['fn']),0x0),_0x39fb61[_0xd15092]['once']&&this['off'](_0x21d3cd,_0x39fb61[_0xd15092]['fn'],_0x39fb61[_0xd15092]['id']);
return this;

},'_loadQueue':function(){
var _0xa11e34=this;
if(0x0<_0xa11e34['_queue']['length']){
var _0x1c9093=_0xa11e34['_queue'][0x0];
_0xa11e34['once'](_0x1c9093['event'],function(){
_0xa11e34['_queue']['shift']();
_0xa11e34['_loadQueue']();

});
_0x1c9093['action']();

}return _0xa11e34;

},'_ended':function(_0x52b062){
var _0x5c6d1f=_0x52b062['_sprite'],_0x5c6d1f=!(!_0x52b062['_loop']&&!this['_sprite'][_0x5c6d1f][0x2]);
this['_emit']('end',_0x52b062['_id']);
!this['_webAudio']&&_0x5c6d1f&&this['stop'](_0x52b062['_id'],!0x0)['play'](_0x52b062['_id']);
if(this['_webAudio']&&_0x5c6d1f){
this['_emit']('play',_0x52b062['_id']);
_0x52b062['_seek']=_0x52b062['_start']||0x0;
_0x52b062['_rateSeek']=0x0;
_0x52b062['_playStart']=_0x483f3e['ctx']['currentTime'];
var _0x366ba3=0x3e8*(_0x52b062['_stop']-_0x52b062['_start'])/Math['abs'](_0x52b062['_rate']);
this['_endTimers'][_0x52b062['_id']]=setTimeout(this['_ended']['bind'](this,_0x52b062),_0x366ba3);

}this['_webAudio']&&!_0x5c6d1f&&(_0x52b062['_paused']=!0x0,_0x52b062['_ended']=!0x0,_0x52b062['_seek']=_0x52b062['_start']||0x0,_0x52b062['_rateSeek']=0x0,this['_clearTimer'](_0x52b062['_id']),this['_cleanBuffer'](_0x52b062['_node']),_0x483f3e['_autoSuspend']());
!this['_webAudio']&&!_0x5c6d1f&&this['stop'](_0x52b062['_id']);
return this;

},'_clearTimer':function(_0x41073e){
this['_endTimers'][_0x41073e]&&(clearTimeout(this['_endTimers'][_0x41073e]),delete this['_endTimers'][_0x41073e]);
return this;

},'_soundById':function(_0x2bb3ae){
for(var _0x2540e8=0x0;
_0x2540e8<this['_sounds']['length'];
_0x2540e8++)if(_0x2bb3ae===this['_sounds'][_0x2540e8]['_id'])return this['_sounds'][_0x2540e8];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x5df9c7=0x0;
_0x5df9c7<this['_sounds']['length'];
_0x5df9c7++)if(this['_sounds'][_0x5df9c7]['_ended'])return this['_sounds'][_0x5df9c7]['reset']();
return new _0x44e84c(this);

},'_drain':function(){
var _0xf75428=this['_pool'],_0x14297e=0x0,_0x5925c2=0x0;
if(!(this['_sounds']['length']<_0xf75428)){
for(_0x5925c2=0x0;
_0x5925c2<this['_sounds']['length'];
_0x5925c2++)this['_sounds'][_0x5925c2]['_ended']&&_0x14297e++;
for(_0x5925c2=this['_sounds']['length']-0x1;
0x0<=_0x5925c2&&!(_0x14297e<=_0xf75428);
_0x5925c2--)this['_sounds'][_0x5925c2]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x5925c2]['_node']&&this['_sounds'][_0x5925c2]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x5925c2,0x1),_0x14297e--);

}
},'_getSoundIds':function(_0x1a8c77){
if('undefined'===typeof _0x1a8c77){
_0x1a8c77=[];
for(var _0x40da27=0x0;
_0x40da27<this['_sounds']['length'];
_0x40da27++)_0x1a8c77['push'](this['_sounds'][_0x40da27]['_id']);
return _0x1a8c77;

}return[_0x1a8c77];

},'_refreshBuffer':function(_0x3ac084){
_0x3ac084['_node']['bufferSource']=_0x483f3e['ctx']['createBufferSource']();
_0x3ac084['_node']['bufferSource']['buffer']=_0x425ab8[this['_src']];
_0x3ac084['_panner']?_0x3ac084['_node']['bufferSource']['connect'](_0x3ac084['_panner']):_0x3ac084['_node']['bufferSource']['connect'](_0x3ac084['_node']);
if(_0x3ac084['_node']['bufferSource']['loop']=_0x3ac084['_loop'])_0x3ac084['_node']['bufferSource']['loopStart']=_0x3ac084['_start']||0x0,_0x3ac084['_node']['bufferSource']['loopEnd']=_0x3ac084['_stop'];
_0x3ac084['_node']['bufferSource']['playbackRate']['value']=_0x3ac084['_rate'];
return this;

},'_cleanBuffer':function(_0x4187c9){
if(this['_scratchBuffer']){
_0x4187c9['bufferSource']['onended']=null;
_0x4187c9['bufferSource']['disconnect'](0x0);
try{
_0x4187c9['bufferSource']['buffer']=this['_scratchBuffer'];

}catch(_0x1545b7){

}
}_0x4187c9['bufferSource']=null;
return this;

}
};
var _0x44e84c=function(_0x4caf31){
this['_parent']=_0x4caf31;
this['init']();

};
_0x44e84c['prototype']={
'init':function(){
var _0x2a6445=this['_parent'];
this['_muted']=_0x2a6445['_muted'];
this['_loop']=_0x2a6445['_loop'];
this['_volume']=_0x2a6445['_volume'];
this['_muted']=_0x2a6445['_muted'];
this['_rate']=_0x2a6445['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=Math['round'](Date['now']()*Math['random']());
_0x2a6445['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x5e1c49=this['_parent'],_0x523c83=_0x483f3e['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x5e1c49['_webAudio']?(this['_node']='undefined'===typeof _0x483f3e['ctx']['createGain']?_0x483f3e['ctx']['createGainNode']():_0x483f3e['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x523c83,_0x483f3e['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x483f3e['masterGain'])):(this['_node']=new Audio(),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x483f3e['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x5e1c49['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x523c83*_0x483f3e['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x4fc49b=this['_parent'];
this['_muted']=_0x4fc49b['_muted'];
this['_loop']=_0x4fc49b['_loop'];
this['_volume']=_0x4fc49b['_volume'];
this['_muted']=_0x4fc49b['_muted'];
this['_rate']=_0x4fc49b['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=Math['round'](Date['now']()*Math['random']());
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorListener'],!0x1);

},'_loadListener':function(){
var _0x3f466e=this['_parent'];
_0x3f466e['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x3f466e['_sprite'])['length']&&(_0x3f466e['_sprite']={
'__default':[0x0,0x3e8*_0x3f466e['_duration']]
});
'loaded'!==_0x3f466e['_state']&&(_0x3f466e['_state']='loaded',_0x3f466e['_emit']('load'),_0x3f466e['_loadQueue']());
this['_node']['removeEventListener'](_0x483f3e['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x425ab8={

},_0x283d8f=function(_0x2626de,_0x327948){
_0x483f3e['ctx']['decodeAudioData'](_0x2626de,function(_0x31135d){
_0x31135d&&0x0<_0x327948['_sounds']['length']&&(_0x425ab8[_0x327948['_src']]=_0x31135d,_0x5e7d4d(_0x327948,_0x31135d));

},function(){
_0x327948['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

});

},_0x5e7d4d=function(_0x273170,_0x408bb7){
_0x408bb7&&!_0x273170['_duration']&&(_0x273170['_duration']=_0x408bb7['duration']);
0x0===Object['keys'](_0x273170['_sprite'])['length']&&(_0x273170['_sprite']={
'__default':[0x0,0x3e8*_0x273170['_duration']]
});
'loaded'!==_0x273170['_state']&&(_0x273170['_state']='loaded',_0x273170['_emit']('load'),_0x273170['_loadQueue']());

},_0xfd14d2=function(){
try{
'undefined'!==typeof AudioContext?_0x483f3e['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x483f3e['ctx']=new webkitAudioContext():_0x483f3e['usingWebAudio']=!0x1;

}catch(_0x1335af){
_0x483f3e['usingWebAudio']=!0x1;

}var _0x18ad49=/iP(hone|od|ad)/['test'](_0x483f3e['_navigator']&&_0x483f3e['_navigator']['platform']),_0xf2fc6b=_0x483f3e['_navigator']&&_0x483f3e['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0xf2fc6b=_0xf2fc6b?parseInt(_0xf2fc6b[0x1],0xa):null;
if(_0x18ad49&&_0xf2fc6b&&0x9>_0xf2fc6b&&(_0x18ad49=/safari/['test'](_0x483f3e['_navigator']&&_0x483f3e['_navigator']['userAgent']['toLowerCase']()),_0x483f3e['_navigator']&&_0x483f3e['_navigator']['standalone']&&!_0x18ad49||_0x483f3e['_navigator']&&!_0x483f3e['_navigator']['standalone']&&!_0x18ad49))_0x483f3e['usingWebAudio']=!0x1;
_0x483f3e['usingWebAudio']&&(_0x483f3e['masterGain']='undefined'===typeof _0x483f3e['ctx']['createGain']?_0x483f3e['ctx']['createGainNode']():_0x483f3e['ctx']['createGain'](),_0x483f3e['masterGain']['gain']['value']=0x1,_0x483f3e['masterGain']['connect'](_0x483f3e['ctx']['destination']));
_0x483f3e['_setup']();

};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x483f3e,'Howl':_0x253d4c
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x483f3e,exports['Howl']=_0x253d4c);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x1a024f,window['Howler']=_0x483f3e,window['Howl']=_0x253d4c,window['Sound']=_0x44e84c):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x1a024f,global['Howler']=_0x483f3e,global['Howl']=_0x253d4c,global['Sound']=_0x44e84c);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x3ff203){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x28b7ca=this['_howls']['length']-0x1;
0x0<=_0x28b7ca;
_0x28b7ca--)this['_howls'][_0x28b7ca]['stereo'](_0x3ff203);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x53d52b,_0x397db7,_0x5f5a4d){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x397db7='number'!==typeof _0x397db7?this['_pos'][0x1]:_0x397db7;
_0x5f5a4d='number'!==typeof _0x5f5a4d?this['_pos'][0x2]:_0x5f5a4d;
if('number'===typeof _0x53d52b)this['_pos']=[_0x53d52b,_0x397db7,_0x5f5a4d],this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x5ea8a2,_0x113123,_0x2c026a,_0x14ab37,_0x2770b0,_0x4171ea){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0xd67542=this['_orientation'];
_0x113123='number'!==typeof _0x113123?_0xd67542[0x1]:_0x113123;
_0x2c026a='number'!==typeof _0x2c026a?_0xd67542[0x2]:_0x2c026a;
_0x14ab37='number'!==typeof _0x14ab37?_0xd67542[0x3]:_0x14ab37;
_0x2770b0='number'!==typeof _0x2770b0?_0xd67542[0x4]:_0x2770b0;
_0x4171ea='number'!==typeof _0x4171ea?_0xd67542[0x5]:_0x4171ea;
if('number'===typeof _0x5ea8a2)this['_orientation']=[_0x5ea8a2,_0x113123,_0x2c026a,_0x14ab37,_0x2770b0,_0x4171ea],this['ctx']['listener']['setOrientation'](_0x5ea8a2,_0x113123,_0x2c026a,_0x14ab37,_0x2770b0,_0x4171ea);
else return _0xd67542;
return this;

};
var _0x4d34c3=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x461db6){
this['_orientation']=_0x461db6['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x461db6['stereo']||null;
this['_pos']=_0x461db6['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x461db6['coneInnerAngle']?_0x461db6['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x461db6['coneOuterAngle']?_0x461db6['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x461db6['coneOuterGain']?_0x461db6['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x461db6['distanceModel']?_0x461db6['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x461db6['maxDistance']?_0x461db6['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x461db6['panningModel']?_0x461db6['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x461db6['refDistance']?_0x461db6['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x461db6['rolloffFactor']?_0x461db6['rolloffFactor']:0x1
};
this['_onstereo']=_0x461db6['onstereo']?[{
'fn':_0x461db6['onstereo']
}]:[];
this['_onpos']=_0x461db6['onpos']?[{
'fn':_0x461db6['onpos']
}]:[];
this['_onorientation']=_0x461db6['onorientation']?[{
'fn':_0x461db6['onorientation']
}]:[];
return _0x4d34c3['call'](this,_0x461db6);

};
Howl['prototype']['stereo']=function(_0x95a949,_0x3b39de){
var _0x378ae2=this;
if(!_0x378ae2['_webAudio'])return _0x378ae2;
if('loaded'!==_0x378ae2['_state'])return _0x378ae2['_queue']['push']({
'event':'stereo','action':function(){
_0x378ae2['stereo'](_0x95a949,_0x3b39de);

}
}),_0x378ae2;
var _0x56b9b8='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x3b39de)if('number'===typeof _0x95a949)_0x378ae2['_stereo']=_0x95a949,_0x378ae2['_pos']=[_0x95a949,0x0,0x0];
else return _0x378ae2['_stereo'];
for(var _0x20cc76=_0x378ae2['_getSoundIds'](_0x3b39de),_0x24d4bb=0x0;
_0x24d4bb<_0x20cc76['length'];
_0x24d4bb++){
var _0x59a00b=_0x378ae2['_soundById'](_0x20cc76[_0x24d4bb]);
if(_0x59a00b)if('number'===typeof _0x95a949)_0x59a00b['_stereo']=_0x95a949,_0x59a00b['_pos']=[_0x95a949,0x0,0x0],_0x59a00b['_node']&&(_0x59a00b['_pannerAttr']['panningModel']='equalpower',(!_0x59a00b['_panner']||!_0x59a00b['_panner']['pan'])&&_0xb618a7(_0x59a00b,_0x56b9b8),'spatial'===_0x56b9b8?_0x59a00b['_panner']['setPosition'](_0x95a949,0x0,0x0):_0x59a00b['_panner']['pan']['value']=_0x95a949),_0x378ae2['_emit']('stereo',_0x59a00b['_id']);
else return _0x59a00b['_stereo'];

}return _0x378ae2;

};
Howl['prototype']['pos']=function(_0x3ecde8,_0x1d3ada,_0x318d76,_0x1f41e3){
var _0x4874c4=this;
if(!_0x4874c4['_webAudio'])return _0x4874c4;
if('loaded'!==_0x4874c4['_state'])return _0x4874c4['_queue']['push']({
'event':'pos','action':function(){
_0x4874c4['pos'](_0x3ecde8,_0x1d3ada,_0x318d76,_0x1f41e3);

}
}),_0x4874c4;
_0x1d3ada='number'!==typeof _0x1d3ada?0x0:_0x1d3ada;
_0x318d76='number'!==typeof _0x318d76?-0.5:_0x318d76;
if('undefined'===typeof _0x1f41e3)if('number'===typeof _0x3ecde8)_0x4874c4['_pos']=[_0x3ecde8,_0x1d3ada,_0x318d76];
else return _0x4874c4['_pos'];
for(var _0x2d51fe=_0x4874c4['_getSoundIds'](_0x1f41e3),_0x275576=0x0;
_0x275576<_0x2d51fe['length'];
_0x275576++){
var _0x593ab3=_0x4874c4['_soundById'](_0x2d51fe[_0x275576]);
if(_0x593ab3)if('number'===typeof _0x3ecde8)_0x593ab3['_pos']=[_0x3ecde8,_0x1d3ada,_0x318d76],_0x593ab3['_node']&&((!_0x593ab3['_panner']||_0x593ab3['_panner']['pan'])&&_0xb618a7(_0x593ab3,'spatial'),_0x593ab3['_panner']['setPosition'](_0x3ecde8,_0x1d3ada,_0x318d76)),_0x4874c4['_emit']('pos',_0x593ab3['_id']);
else return _0x593ab3['_pos'];

}return _0x4874c4;

};
Howl['prototype']['orientation']=function(_0x3523c9,_0x4ac71a,_0x9cf82d,_0x2ef494){
var _0x381d68=this;
if(!_0x381d68['_webAudio'])return _0x381d68;
if('loaded'!==_0x381d68['_state'])return _0x381d68['_queue']['push']({
'event':'orientation','action':function(){
_0x381d68['orientation'](_0x3523c9,_0x4ac71a,_0x9cf82d,_0x2ef494);

}
}),_0x381d68;
_0x4ac71a='number'!==typeof _0x4ac71a?_0x381d68['_orientation'][0x1]:_0x4ac71a;
_0x9cf82d='number'!==typeof _0x9cf82d?_0x381d68['_orientation'][0x2]:_0x9cf82d;
if('undefined'===typeof _0x2ef494)if('number'===typeof _0x3523c9)_0x381d68['_orientation']=[_0x3523c9,_0x4ac71a,_0x9cf82d];
else return _0x381d68['_orientation'];
for(var _0x4f006e=_0x381d68['_getSoundIds'](_0x2ef494),_0x34d971=0x0;
_0x34d971<_0x4f006e['length'];
_0x34d971++){
var _0x14a611=_0x381d68['_soundById'](_0x4f006e[_0x34d971]);
if(_0x14a611)if('number'===typeof _0x3523c9)_0x14a611['_orientation']=[_0x3523c9,_0x4ac71a,_0x9cf82d],_0x14a611['_node']&&(_0x14a611['_panner']||(_0x14a611['_pos']||(_0x14a611['_pos']=_0x381d68['_pos']||[0x0,0x0,-0.5]),_0xb618a7(_0x14a611,'spatial')),_0x14a611['_panner']['setOrientation'](_0x3523c9,_0x4ac71a,_0x9cf82d)),_0x381d68['_emit']('orientation',_0x14a611['_id']);
else return _0x14a611['_orientation'];

}return _0x381d68;

};
Howl['prototype']['pannerAttr']=function(){
var _0x3c411a=arguments,_0x13e2c7,_0x23af3f;
if(!this['_webAudio'])return this;
if(0x0===_0x3c411a['length'])return this['_pannerAttr'];
if(0x1===_0x3c411a['length'])if('object'===typeof _0x3c411a[0x0])_0x13e2c7=_0x3c411a[0x0],'undefined'===typeof _0x23af3f&&(this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x13e2c7['coneInnerAngle']?_0x13e2c7['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x13e2c7['coneOuterAngle']?_0x13e2c7['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x13e2c7['coneOuterGain']?_0x13e2c7['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x13e2c7['distanceModel']?_0x13e2c7['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x13e2c7['maxDistance']?_0x13e2c7['maxDistance']:this['_maxDistance'],'panningModel':'undefined'!==typeof _0x13e2c7['panningModel']?_0x13e2c7['panningModel']:this['_panningModel'],'refDistance':'undefined'!==typeof _0x13e2c7['refDistance']?_0x13e2c7['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x13e2c7['rolloffFactor']?_0x13e2c7['rolloffFactor']:this['_rolloffFactor']
});
else return(_0x3c411a=this['_soundById'](parseInt(_0x3c411a[0x0],0xa)))?_0x3c411a['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x3c411a['length']&&(_0x13e2c7=_0x3c411a[0x0],_0x23af3f=parseInt(_0x3c411a[0x1],0xa));
_0x23af3f=this['_getSoundIds'](_0x23af3f);
for(var _0x5388c9=0x0;
_0x5388c9<_0x23af3f['length'];
_0x5388c9++)if(_0x3c411a=this['_soundById'](_0x23af3f[_0x5388c9])){
var _0x56d59c=_0x3c411a['_pannerAttr'],_0x56d59c={
'coneInnerAngle':'undefined'!==typeof _0x13e2c7['coneInnerAngle']?_0x13e2c7['coneInnerAngle']:_0x56d59c['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x13e2c7['coneOuterAngle']?_0x13e2c7['coneOuterAngle']:_0x56d59c['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x13e2c7['coneOuterGain']?_0x13e2c7['coneOuterGain']:_0x56d59c['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x13e2c7['distanceModel']?_0x13e2c7['distanceModel']:_0x56d59c['distanceModel'],'maxDistance':'undefined'!==typeof _0x13e2c7['maxDistance']?_0x13e2c7['maxDistance']:_0x56d59c['maxDistance'],'panningModel':'undefined'!==typeof _0x13e2c7['panningModel']?_0x13e2c7['panningModel']:_0x56d59c['panningModel'],'refDistance':'undefined'!==typeof _0x13e2c7['refDistance']?_0x13e2c7['refDistance']:_0x56d59c['refDistance'],'rolloffFactor':'undefined'!==typeof _0x13e2c7['rolloffFactor']?_0x13e2c7['rolloffFactor']:_0x56d59c['rolloffFactor']
},_0x16c1dc=_0x3c411a['_panner'];
_0x16c1dc?(_0x16c1dc['coneInnerAngle']=_0x56d59c['coneInnerAngle'],_0x16c1dc['coneOuterAngle']=_0x56d59c['coneOuterAngle'],_0x16c1dc['coneOuterGain']=_0x56d59c['coneOuterGain'],_0x16c1dc['distanceModel']=_0x56d59c['distanceModel'],_0x16c1dc['maxDistance']=_0x56d59c['maxDistance'],_0x16c1dc['panningModel']=_0x56d59c['panningModel'],_0x16c1dc['refDistance']=_0x56d59c['refDistance'],_0x16c1dc['rolloffFactor']=_0x56d59c['rolloffFactor']):(_0x3c411a['_pos']||(_0x3c411a['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0xb618a7(_0x3c411a,'spatial'));

}return this;

};
var _0x428bbe=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x183d63=this['_parent'];
this['_orientation']=_0x183d63['_orientation'];
this['_stereo']=_0x183d63['_stereo'];
this['_pos']=_0x183d63['_pos'];
this['_pannerAttr']=_0x183d63['_pannerAttr'];
_0x428bbe['call'](this);
this['_stereo']?_0x183d63['stereo'](this['_stereo']):this['_pos']&&_0x183d63['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0xd8c6c9=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x14438b=this['_parent'];
this['_orientation']=_0x14438b['_orientation'];
this['_pos']=_0x14438b['_pos'];
this['_pannerAttr']=_0x14438b['_pannerAttr'];
return _0xd8c6c9['call'](this);

};
var _0xb618a7=function(_0xd581ad,_0xb5baf1){
'spatial'===(_0xb5baf1||'spatial')?(_0xd581ad['_panner']=Howler['ctx']['createPanner'](),_0xd581ad['_panner']['coneInnerAngle']=_0xd581ad['_pannerAttr']['coneInnerAngle'],_0xd581ad['_panner']['coneOuterAngle']=_0xd581ad['_pannerAttr']['coneOuterAngle'],_0xd581ad['_panner']['coneOuterGain']=_0xd581ad['_pannerAttr']['coneOuterGain'],_0xd581ad['_panner']['distanceModel']=_0xd581ad['_pannerAttr']['distanceModel'],_0xd581ad['_panner']['maxDistance']=_0xd581ad['_pannerAttr']['maxDistance'],_0xd581ad['_panner']['panningModel']=_0xd581ad['_pannerAttr']['panningModel'],_0xd581ad['_panner']['refDistance']=_0xd581ad['_pannerAttr']['refDistance'],_0xd581ad['_panner']['rolloffFactor']=_0xd581ad['_pannerAttr']['rolloffFactor'],_0xd581ad['_panner']['setPosition'](_0xd581ad['_pos'][0x0],_0xd581ad['_pos'][0x1],_0xd581ad['_pos'][0x2]),_0xd581ad['_panner']['setOrientation'](_0xd581ad['_orientation'][0x0],_0xd581ad['_orientation'][0x1],_0xd581ad['_orientation'][0x2])):(_0xd581ad['_panner']=Howler['ctx']['createStereoPanner'](),_0xd581ad['_panner']['pan']['value']=_0xd581ad['_stereo']);
_0xd581ad['_panner']['connect'](_0xd581ad['_node']);
_0xd581ad['_paused']||_0xd581ad['_parent']['pause'](_0xd581ad['_id'],!0x0)['play'](_0xd581ad['_id']);

};

}());
!function(_0x11670e,_0x5c2910){
'object'==typeof exports&&'undefined'!=typeof module?_0x5c2910():'function'==typeof define&&define['amd']?define(_0x5c2910):_0x5c2910();

}(0x0,function(){
function _0x5f50cf(_0x1bed4a){
var _0x1b0bc3=this['constructor'];
return this['then'](function(_0x8033f){
return _0x1b0bc3['resolve'](_0x1bed4a())['then'](function(){
return _0x8033f;

});

},function(_0x52f17d){
return _0x1b0bc3['resolve'](_0x1bed4a())['then'](function(){
return _0x1b0bc3['reject'](_0x52f17d);

});

});

}function _0x4b1c85(){

}function _0x536740(_0x13804f){
if(!(this instanceof _0x536740))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x13804f)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x51704c(_0x13804f,this);

}function _0x216aa3(_0x4bf925,_0x4987f1){
for(;
0x3===_0x4bf925['_state'];
)_0x4bf925=_0x4bf925['_value'];
0x0!==_0x4bf925['_state']?(_0x4bf925['_handled']=!0x0,_0x536740['_immediateFn'](function(){
var _0x3b5148=0x1===_0x4bf925['_state']?_0x4987f1['onFulfilled']:_0x4987f1['onRejected'];
if(null!==_0x3b5148){
var _0x200549;
try{
_0x200549=_0x3b5148(_0x4bf925['_value']);

}catch(_0x59b4b0){
return void _0x2abcd2(_0x4987f1['promise'],_0x59b4b0);

}_0x3db9d8(_0x4987f1['promise'],_0x200549);

}else(0x1===_0x4bf925['_state']?_0x3db9d8:_0x2abcd2)(_0x4987f1['promise'],_0x4bf925['_value']);

})):_0x4bf925['_deferreds']['push'](_0x4987f1);

}function _0x3db9d8(_0x469dcd,_0x5735ad){
try{
if(_0x5735ad===_0x469dcd)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x5735ad&&('object'==typeof _0x5735ad||'function'==typeof _0x5735ad)){
var _0x56f7f1=_0x5735ad['then'];
if(_0x5735ad instanceof _0x536740)return _0x469dcd['_state']=0x3,_0x469dcd['_value']=_0x5735ad,void _0x561b26(_0x469dcd);
if('function'==typeof _0x56f7f1)return void _0x51704c(function(){
_0x56f7f1['apply'](_0x5735ad,arguments);

},_0x469dcd);

}_0x469dcd['_state']=0x1;
_0x469dcd['_value']=_0x5735ad;
_0x561b26(_0x469dcd);

}catch(_0x386d5d){
_0x2abcd2(_0x469dcd,_0x386d5d);

}
}function _0x2abcd2(_0x142159,_0xb234e2){
_0x142159['_state']=0x2;
_0x142159['_value']=_0xb234e2;
_0x561b26(_0x142159);

}function _0x561b26(_0x198c5b){
0x2===_0x198c5b['_state']&&0x0===_0x198c5b['_deferreds']['length']&&_0x536740['_immediateFn'](function(){
_0x198c5b['_handled']||_0x536740['_unhandledRejectionFn'](_0x198c5b['_value']);

});
for(var _0x21a4ee=0x0,_0x4ca23e=_0x198c5b['_deferreds']['length'];
_0x4ca23e>_0x21a4ee;
_0x21a4ee++)_0x216aa3(_0x198c5b,_0x198c5b['_deferreds'][_0x21a4ee]);
_0x198c5b['_deferreds']=null;

}function _0x51704c(_0x5622e8,_0x273874){
var _0x598246=!0x1;
try{
_0x5622e8(function(_0x38b514){
_0x598246||(_0x598246=!0x0,_0x3db9d8(_0x273874,_0x38b514));

},function(_0x3f0f9c){
_0x598246||(_0x598246=!0x0,_0x2abcd2(_0x273874,_0x3f0f9c));

});

}catch(_0x5a7906){
_0x598246||(_0x598246=!0x0,_0x2abcd2(_0x273874,_0x5a7906));

}
}var _0x4f3850=setTimeout;
_0x536740['prototype']['catch']=function(_0x8e1d18){
return this['then'](null,_0x8e1d18);

};
_0x536740['prototype']['then']=function(_0x6734be,_0x5a0e0f){
var _0x9a8c8c=new this['constructor'](_0x4b1c85);
return _0x216aa3(this,new function(_0x13a200,_0x2b0191,_0x3d2408){
this['onFulfilled']='function'==typeof _0x13a200?_0x13a200:null;
this['onRejected']='function'==typeof _0x2b0191?_0x2b0191:null;
this['promise']=_0x3d2408;

}(_0x6734be,_0x5a0e0f,_0x9a8c8c)),_0x9a8c8c;

};
_0x536740['prototype']['finally']=_0x5f50cf;
_0x536740['all']=function(_0x5a73a8){
return new _0x536740(function(_0x3ce931,_0xd35a58){
function _0x177660(_0x32ffad,_0xcc4b4b){
try{
if(_0xcc4b4b&&('object'==typeof _0xcc4b4b||'function'==typeof _0xcc4b4b)){
var _0x350ec4=_0xcc4b4b['then'];
if('function'==typeof _0x350ec4)return void _0x350ec4['call'](_0xcc4b4b,function(_0x3cb3c){
_0x177660(_0x32ffad,_0x3cb3c);

},_0xd35a58);

}_0x4e63b3[_0x32ffad]=_0xcc4b4b;
0x0==--_0xb93a4e&&_0x3ce931(_0x4e63b3);

}catch(_0x18f5ed){
_0xd35a58(_0x18f5ed);

}
}if(!_0x5a73a8||'undefined'==typeof _0x5a73a8['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x4e63b3=Array['prototype']['slice']['call'](_0x5a73a8);
if(0x0===_0x4e63b3['length'])return _0x3ce931([]);
for(var _0xb93a4e=_0x4e63b3['length'],_0x3b65b7=0x0;
_0x4e63b3['length']>_0x3b65b7;
_0x3b65b7++)_0x177660(_0x3b65b7,_0x4e63b3[_0x3b65b7]);

});

};
_0x536740['resolve']=function(_0x225bb2){
return _0x225bb2&&'object'==typeof _0x225bb2&&_0x225bb2['constructor']===_0x536740?_0x225bb2:new _0x536740(function(_0x35ec72){
_0x35ec72(_0x225bb2);

});

};
_0x536740['reject']=function(_0x3f0835){
return new _0x536740(function(_0x206e34,_0x292b01){
_0x292b01(_0x3f0835);

});

};
_0x536740['race']=function(_0x2a5071){
return new _0x536740(function(_0xb6518a,_0x3b9516){
for(var _0x544824=0x0,_0x1c400d=_0x2a5071['length'];
_0x1c400d>_0x544824;
_0x544824++)_0x2a5071[_0x544824]['then'](_0xb6518a,_0x3b9516);

});

};
_0x536740['_immediateFn']='function'==typeof setImmediate&&function(_0x37b610){
setImmediate(_0x37b610);

}||function(_0x441c56){
_0x4f3850(_0x441c56,0x0);

};
_0x536740['_unhandledRejectionFn']=function(_0x2b96cd){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x2b96cd);

};
var _0x4b38da=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x4b38da?_0x4b38da['Promise']['prototype']['finally']||(_0x4b38da['Promise']['prototype']['finally']=_0x5f50cf):_0x4b38da['Promise']=_0x536740;

});
(function(){
function _0x35840f(_0x59e336,_0x480aac){
document['addEventListener']?_0x59e336['addEventListener']('scroll',_0x480aac,!0x1):_0x59e336['attachEvent']('scroll',_0x480aac);

}function _0x4679b2(_0x25781e){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x25781e));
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

}function _0x51e3ad(_0x524696,_0x1dec1e){
_0x524696['a']['style']['cssText']='max-width:none;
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
font:'+_0x1dec1e+';
';

}function _0x4b69b9(_0x444368){
var _0x187dc5=_0x444368['a']['offsetWidth'],_0x44c84e=_0x187dc5+0x64;
_0x444368['f']['style']['width']=_0x44c84e+'px';
_0x444368['c']['scrollLeft']=_0x44c84e;
_0x444368['b']['scrollLeft']=_0x444368['b']['scrollWidth']+0x64;
return _0x444368['g']!==_0x187dc5?(_0x444368['g']=_0x187dc5,!0x0):!0x1;

}function _0x14716e(_0x562602,_0x187fa2){
function _0x2bc758(){
var _0x22d63a=_0x28eda6;
_0x4b69b9(_0x22d63a)&&_0x22d63a['a']['parentNode']&&_0x187fa2(_0x22d63a['g']);

}var _0x28eda6=_0x562602;
_0x35840f(_0x562602['b'],_0x2bc758);
_0x35840f(_0x562602['c'],_0x2bc758);
_0x4b69b9(_0x562602);

}function _0x510298(_0x358734,_0x27cfed){
var _0x575ba5=_0x27cfed||{

};
this['family']=_0x358734;
this['style']=_0x575ba5['style']||'normal';
this['weight']=_0x575ba5['weight']||'normal';
this['stretch']=_0x575ba5['stretch']||'normal';

}function _0x2e0c0f(){
null===_0x13be0d&&(_0x13be0d=!!document['fonts']);
return _0x13be0d;

}function _0x1ddb1f(){
if(null===_0x8b164f){
var _0x4f2922=document['createElement']('div');
try{
_0x4f2922['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x270366){

}_0x8b164f=''!==_0x4f2922['style']['font'];

}return _0x8b164f;

}function _0x48392e(_0x40b982,_0x3a5778){
return[_0x40b982['style'],_0x40b982['weight'],_0x1ddb1f()?_0x40b982['stretch']:'','100px',_0x3a5778]['join']('\x20');

}var _0x41bd7f=null,_0x1e3d28=null,_0x8b164f=null,_0x13be0d=null;
_0x510298['prototype']['load']=function(_0x42a8df,_0x274856){
var _0x2b2df9=this,_0x36f542=_0x42a8df||'BESbswy',_0x2ea339=0x0,_0x4ce102=_0x274856||0xbb8,_0x1edcfb=new Date()['getTime']();
return new Promise(function(_0x3892e2,_0x20109a){
var _0x56228f;
if(_0x56228f=_0x2e0c0f())null===_0x1e3d28&&(_0x2e0c0f()&&/Apple/['test'](window['navigator']['vendor'])?(_0x56228f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1e3d28=!!_0x56228f&&0x25b>parseInt(_0x56228f[0x1],0xa)):_0x1e3d28=!0x1),_0x56228f=!_0x1e3d28;
if(_0x56228f){
_0x56228f=new Promise(function(_0x5b4925,_0x3c9005){
function _0x2c22ec(){
new Date()['getTime']()-_0x1edcfb>=_0x4ce102?_0x3c9005(Error(''+_0x4ce102+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x48392e(_0x2b2df9,'\x22'+_0x2b2df9['family']+'\x22'),_0x36f542)['then'](function(_0x3137f3){
0x1<=_0x3137f3['length']?_0x5b4925():setTimeout(_0x2c22ec,0x19);

},_0x3c9005);

}_0x2c22ec();

});
var _0x18c5be=new Promise(function(_0x52d006,_0xc54edd){
_0x2ea339=setTimeout(function(){
_0xc54edd(Error(''+_0x4ce102+'ms\x20timeout\x20exceeded'));

},_0x4ce102);

});
Promise['race']([_0x18c5be,_0x56228f])['then'](function(){
clearTimeout(_0x2ea339);
_0x3892e2(_0x2b2df9);

},_0x20109a);

}else{
var _0x1ccc7a=function(){
function _0x361860(){
var _0x5a8290;
if(_0x5a8290=-0x1!=_0x41ff46&&-0x1!=_0x2d259d||-0x1!=_0x41ff46&&-0x1!=_0x4cbfa6||-0x1!=_0x2d259d&&-0x1!=_0x4cbfa6)(_0x5a8290=_0x41ff46!=_0x2d259d&&_0x41ff46!=_0x4cbfa6&&_0x2d259d!=_0x4cbfa6)||(null===_0x41bd7f&&(_0x5a8290=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x41bd7f=!!_0x5a8290&&(0x218>parseInt(_0x5a8290[0x1],0xa)||0x218===parseInt(_0x5a8290[0x1],0xa)&&0xb>=parseInt(_0x5a8290[0x2],0xa))),_0x5a8290=_0x41bd7f&&(_0x41ff46==_0x424156&&_0x2d259d==_0x424156&&_0x4cbfa6==_0x424156||_0x41ff46==_0x122f6b&&_0x2d259d==_0x122f6b&&_0x4cbfa6==_0x122f6b||_0x41ff46==_0x44a3c1&&_0x2d259d==_0x44a3c1&&_0x4cbfa6==_0x44a3c1)),_0x5a8290=!_0x5a8290;
_0x5a8290&&(_0xfd7121['parentNode']&&_0xfd7121['parentNode']['removeChild'](_0xfd7121),clearTimeout(_0x2ea339),_0x3892e2(_0x2b2df9));

}function _0xea8ce0(){
if(new Date()['getTime']()-_0x1edcfb>=_0x4ce102)_0xfd7121['parentNode']&&_0xfd7121['parentNode']['removeChild'](_0xfd7121),_0x20109a(Error(''+_0x4ce102+'ms\x20timeout\x20exceeded'));
else{
var _0x521645=document['hidden'];
if(!0x0===_0x521645||void 0x0===_0x521645)_0x41ff46=_0x21ef7f['a']['offsetWidth'],_0x2d259d=_0x29f0ee['a']['offsetWidth'],_0x4cbfa6=_0x3bc2cb['a']['offsetWidth'],_0x361860();
_0x2ea339=setTimeout(_0xea8ce0,0x32);

}
}var _0x21ef7f=new _0x4679b2(_0x36f542),_0x29f0ee=new _0x4679b2(_0x36f542),_0x3bc2cb=new _0x4679b2(_0x36f542),_0x41ff46=-0x1,_0x2d259d=-0x1,_0x4cbfa6=-0x1,_0x424156=-0x1,_0x122f6b=-0x1,_0x44a3c1=-0x1,_0xfd7121=document['createElement']('div');
_0xfd7121['dir']='ltr';
_0x51e3ad(_0x21ef7f,_0x48392e(_0x2b2df9,'sans-serif'));
_0x51e3ad(_0x29f0ee,_0x48392e(_0x2b2df9,'serif'));
_0x51e3ad(_0x3bc2cb,_0x48392e(_0x2b2df9,'monospace'));
_0xfd7121['appendChild'](_0x21ef7f['a']);
_0xfd7121['appendChild'](_0x29f0ee['a']);
_0xfd7121['appendChild'](_0x3bc2cb['a']);
document['body']['appendChild'](_0xfd7121);
_0x424156=_0x21ef7f['a']['offsetWidth'];
_0x122f6b=_0x29f0ee['a']['offsetWidth'];
_0x44a3c1=_0x3bc2cb['a']['offsetWidth'];
_0xea8ce0();
_0x14716e(_0x21ef7f,function(_0x176dcf){
_0x41ff46=_0x176dcf;
_0x361860();

});
_0x51e3ad(_0x21ef7f,_0x48392e(_0x2b2df9,'\x22'+_0x2b2df9['family']+'\x22,sans-serif'));
_0x14716e(_0x29f0ee,function(_0x295ebb){
_0x2d259d=_0x295ebb;
_0x361860();

});
_0x51e3ad(_0x29f0ee,_0x48392e(_0x2b2df9,'\x22'+_0x2b2df9['family']+'\x22,serif'));
_0x14716e(_0x3bc2cb,function(_0x5c28e0){
_0x4cbfa6=_0x5c28e0;
_0x361860();

});
_0x51e3ad(_0x3bc2cb,_0x48392e(_0x2b2df9,'\x22'+_0x2b2df9['family']+'\x22,monospace'));

};
document['body']?_0x1ccc7a():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x46bcf(){
document['removeEventListener']('DOMContentLoaded',_0x46bcf);
_0x1ccc7a();

}):document['attachEvent']('onreadystatechange',function _0x3b4c7c(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x3b4c7c),_0x1ccc7a();

});

}
});

};
'object'===typeof module?module['exports']=_0x510298:(window['FontFaceObserver']=_0x510298,window['FontFaceObserver']['prototype']['load']=_0x510298['prototype']['load']);

}());
(function(_0x4a547d){
Number['prototype']['map']=function(_0x194f2b,_0x1c61d8,_0x34809d,_0x457d3f){
return _0x34809d+(_0x457d3f-_0x34809d)*((this-_0x194f2b)/(_0x1c61d8-_0x194f2b));

};
Number['prototype']['limit']=function(_0x54049c,_0x314a02){
return Math['min'](_0x314a02,Math['max'](_0x54049c,this));

};
Number['prototype']['round']=function(_0x4e84f1){
_0x4e84f1=Math['pow'](0xa,_0x4e84f1||0x0);
return Math['round'](this*_0x4e84f1)/_0x4e84f1;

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
Array['prototype']['erase']=function(_0x2eea00){
for(var _0x235e7e=this['length'];
_0x235e7e--;
)this[_0x235e7e]===_0x2eea00&&this['splice'](_0x235e7e,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x392286){
var _0x3d469a=this;
return function(){
var _0x331552=Array['prototype']['slice']['call'](arguments);
return _0x3d469a['apply'](_0x392286||null,_0x331552);

};

};
_0x4a547d['ig']={
'game':null,'debug':null,'version':'1.20','global':_0x4a547d,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4a547d['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x2470ab){
return'#'==_0x2470ab['charAt'](0x0)?document['getElementById'](_0x2470ab['substr'](0x1)):document['getElementsByTagName'](_0x2470ab);

},'$new':function(_0x5ae56b){
return document['createElement'](_0x5ae56b);

},'copy':function(_0x106684){
if(!_0x106684||'object'!=typeof _0x106684||_0x106684 instanceof HTMLElement||_0x106684 instanceof ig['Class'])return _0x106684;
if(_0x106684 instanceof Array)for(var _0x3d156e=[],_0x137b91=0x0,_0x4b8692=_0x106684['length'];
_0x137b91<_0x4b8692;
_0x137b91++)_0x3d156e[_0x137b91]=ig['copy'](_0x106684[_0x137b91]);
else for(_0x137b91 in(_0x3d156e={

},_0x106684))_0x3d156e[_0x137b91]=ig['copy'](_0x106684[_0x137b91]);
return _0x3d156e;

},'merge':function(_0x52aa2d,_0x499f98){
for(var _0x340285 in _0x499f98){
var _0x2c0de4=_0x499f98[_0x340285];
if('object'!=typeof _0x2c0de4||_0x2c0de4 instanceof HTMLElement||_0x2c0de4 instanceof ig['Class'])_0x52aa2d[_0x340285]=_0x2c0de4;
else{
if(!_0x52aa2d[_0x340285]||'object'!=typeof _0x52aa2d[_0x340285])_0x52aa2d[_0x340285]=_0x2c0de4 instanceof Array?[]:{

};
ig['merge'](_0x52aa2d[_0x340285],_0x2c0de4);

}
}return _0x52aa2d;

},'ksort':function(_0x21cbdc){
if(!_0x21cbdc||'object'!=typeof _0x21cbdc)return[];
var _0x500066=[],_0x39ca85=[],_0x1977a6;
for(_0x1977a6 in _0x21cbdc)_0x500066['push'](_0x1977a6);
_0x500066['sort']();
for(_0x1977a6=0x0;
_0x1977a6<_0x500066['length'];
_0x1977a6++)_0x39ca85['push'](_0x21cbdc[_0x500066[_0x1977a6]]);
return _0x39ca85;

},'setVendorAttribute':function(_0x20fdc3,_0x5c2ac9,_0x3ccd0e){
var _0x2c84e5=_0x5c2ac9['charAt'](0x0)['toUpperCase']()+_0x5c2ac9['substr'](0x1);
_0x20fdc3[_0x5c2ac9]=_0x20fdc3['ms'+_0x2c84e5]=_0x20fdc3['moz'+_0x2c84e5]=_0x20fdc3['webkit'+_0x2c84e5]=_0x20fdc3['o'+_0x2c84e5]=_0x3ccd0e;

},'getVendorAttribute':function(_0x6a5735,_0x468792){
var _0x367946=_0x468792['charAt'](0x0)['toUpperCase']()+_0x468792['substr'](0x1);
return _0x6a5735[_0x468792]||_0x6a5735['ms'+_0x367946]||_0x6a5735['moz'+_0x367946]||_0x6a5735['webkit'+_0x367946]||_0x6a5735['o'+_0x367946];

},'normalizeVendorAttribute':function(_0x48560b,_0x29c706){
var _0x19e048=ig['getVendorAttribute'](_0x48560b,_0x29c706);
!_0x48560b[_0x29c706]&&_0x19e048&&(_0x48560b[_0x29c706]=_0x19e048);

},'getImagePixels':function(_0x1a3d04,_0x4005c2,_0x287387,_0x374874,_0xf64103){
var _0x5ce0c5=ig['$new']('canvas');
_0x5ce0c5['width']=_0x1a3d04['width'];
_0x5ce0c5['height']=_0x1a3d04['height'];
var _0x2c4083=_0x5ce0c5['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5ce0c5,_0x2c4083);
var _0x3a3838=ig['getVendorAttribute'](_0x2c4083,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x2c4083,'getImageDataHD');
var _0x387dc8=_0x1a3d04['width']/_0x3a3838,_0x5b1504=_0x1a3d04['height']/_0x3a3838;
_0x5ce0c5['width']=Math['ceil'](_0x387dc8);
_0x5ce0c5['height']=Math['ceil'](_0x5b1504);
_0x2c4083['drawImage'](_0x1a3d04,0x0,0x0,_0x387dc8,_0x5b1504);
return 0x1===_0x3a3838?_0x2c4083['getImageData'](_0x4005c2,_0x287387,_0x374874,_0xf64103):_0x2c4083['getImageDataHD'](_0x4005c2,_0x287387,_0x374874,_0xf64103);

},'module':function(_0x1cccef){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x1cccef]&&ig['modules'][_0x1cccef]['body'])throw'Module\x20\x27'+_0x1cccef+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x1cccef,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x1cccef]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x4a7d78){
ig['_current']['body']=_0x4a7d78;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x1614c0){
ig['resources']['push'](_0x1614c0);

},'setNocache':function(_0x3d0b33){
ig['nocache']=_0x3d0b33?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x9d7a1e,_0x340c1a){
ig['modules'][_0x9d7a1e]={
'name':_0x9d7a1e,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x16a704=ig['prefix']+ig['lib']+_0x9d7a1e['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x1d0f37=ig['$new']('script');
_0x1d0f37['type']='text/javascript';
_0x1d0f37['src']=_0x16a704;
_0x1d0f37['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x1d0f37['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x9d7a1e+'\x20at\x20'+_0x16a704+'\x20required\x20from\x20'+_0x340c1a;

};
ig['$']('head')[0x0]['appendChild'](_0x1d0f37);

},'_execModules':function(){
for(var _0x2ddafd=!0x1,_0x21527d=0x0;
_0x21527d<ig['_loadQueue']['length'];
_0x21527d++){
for(var _0x204409=ig['_loadQueue'][_0x21527d],_0x2a9d2e=!0x0,_0x1af4ff=0x0;
_0x1af4ff<_0x204409['requires']['length'];
_0x1af4ff++){
var _0x1f00be=_0x204409['requires'][_0x1af4ff];
ig['modules'][_0x1f00be]?ig['modules'][_0x1f00be]['loaded']||(_0x2a9d2e=!0x1):(_0x2a9d2e=!0x1,ig['_loadScript'](_0x1f00be,_0x204409['name']));

}_0x2a9d2e&&_0x204409['body']&&(ig['_loadQueue']['splice'](_0x21527d,0x1),_0x204409['loaded']=!0x0,_0x204409['body'](),_0x2ddafd=!0x0,_0x21527d--);

}if(_0x2ddafd)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x2ddafd=[];
for(_0x21527d=0x0;
_0x21527d<ig['_loadQueue']['length'];
_0x21527d++){
_0x2a9d2e=[];
_0x1f00be=ig['_loadQueue'][_0x21527d]['requires'];
for(_0x1af4ff=0x0;
_0x1af4ff<_0x1f00be['length'];
_0x1af4ff++)_0x204409=ig['modules'][_0x1f00be[_0x1af4ff]],(!_0x204409||!_0x204409['loaded'])&&_0x2a9d2e['push'](_0x1f00be[_0x1af4ff]);
_0x2ddafd['push'](ig['_loadQueue'][_0x21527d]['name']+'\x20(requires:\x20'+_0x2a9d2e['join'](',\x20')+')');

}throw'Unresolved\x20(circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules:\x0a'+_0x2ddafd['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x4a547d['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x4a547d['innerWidth'],'height':_0x4a547d['innerHeight']
};
ig['ua']['screen']={
'width':_0x4a547d['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4a547d['screen']['availHeight']*ig['ua']['pixelRatio']
};
ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']);
ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'];
ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']);
ig['ua']['android']=/android/i['test'](navigator['userAgent']);
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']);
ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']);
ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'];
ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']);
ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'];
ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]);
ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']);
ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']);
ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']);
ig['ua']['touchDevice']='ontouchstart'in _0x4a547d||_0x4a547d['navigator']['msMaxTouchPoints'];
if(/iP(hone|od|ad)/['test'](navigator['platform'])||'MacIntel'===navigator['platform']){
var _0x4438ac=navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/);
_0x4438ac&&(ig['ua']['iOSversion']=[parseInt(_0x4438ac[0x1],0xa),parseInt(_0x4438ac[0x2],0xa),parseInt(_0x4438ac[0x3]||0x0,0xa)],0xd==ig['ua']['iOSversion'][0x0]&&(ig['ua']['iOS']=!0x0));

}'MacIntel'===navigator['platform']&&0x1<navigator['maxTouchPoints']&&(ig['ua']['iOS']=!0x0);
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent'])||0x1<navigator['maxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4a547d['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
for(var _0x2da1f2=['ms','moz','webkit','o'],_0x48e6d2=0x0;
_0x48e6d2<_0x2da1f2['length']&&!_0x4a547d['requestAnimationFrame'];
_0x48e6d2++)_0x4a547d['requestAnimationFrame']=_0x4a547d[_0x2da1f2[_0x48e6d2]+'RequestAnimationFrame'];
if(_0x4a547d['requestAnimationFrame']){
var _0x1acdb3=0x1,_0x5382bc={

};
_0x4a547d['ig']['setAnimation']=function(_0x396d79,_0x30af17){
var _0x587f9d=_0x1acdb3++;
_0x5382bc[_0x587f9d]=!0x0;
var _0x2176b1=function(){
_0x5382bc[_0x587f9d]&&(_0x4a547d['requestAnimationFrame'](_0x2176b1,_0x30af17),_0x396d79());

};
_0x4a547d['requestAnimationFrame'](_0x2176b1,_0x30af17);
return _0x587f9d;

};
_0x4a547d['ig']['clearAnimation']=function(_0x1fa1a9){
delete _0x5382bc[_0x1fa1a9];

};

}else _0x4a547d['ig']['setAnimation']=function(_0x5f0658){
return _0x4a547d['setInterval'](_0x5f0658,0x3e8/0x3c);

},_0x4a547d['ig']['clearAnimation']=function(_0x1acd8d){
_0x4a547d['clearInterval'](_0x1acd8d);

};
var _0x5c0be9=!0x1,_0x58eff9=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/;
_0x4a547d['ig']['Class']=function(){

};
var _0x384eee=function(_0x5c4d7c){
var _0x5c54e5=this['prototype'],_0x46e80f={

},_0x5e26d6;
for(_0x5e26d6 in _0x5c4d7c)'function'==typeof _0x5c4d7c[_0x5e26d6]&&'function'==typeof _0x5c54e5[_0x5e26d6]&&_0x58eff9['test'](_0x5c4d7c[_0x5e26d6])?(_0x46e80f[_0x5e26d6]=_0x5c54e5[_0x5e26d6],_0x5c54e5[_0x5e26d6]=function(_0x155069,_0x2bf578){
return function(){
var _0x5d113b=this['parent'];
this['parent']=_0x46e80f[_0x155069];
var _0x142559=_0x2bf578['apply'](this,arguments);
this['parent']=_0x5d113b;
return _0x142559;

};

}(_0x5e26d6,_0x5c4d7c[_0x5e26d6])):_0x5c54e5[_0x5e26d6]=_0x5c4d7c[_0x5e26d6];

};
_0x4a547d['ig']['Class']['extend']=function(_0x7f0d9b){
function _0x404383(){
if(!_0x5c0be9){
if(this['staticInstantiate']){
var _0x31e0de=this['staticInstantiate']['apply'](this,arguments);
if(_0x31e0de)return _0x31e0de;

}for(var _0x401d92 in this)'object'==typeof this[_0x401d92]&&(this[_0x401d92]=ig['copy'](this[_0x401d92]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x11a4dd=this['prototype'];
_0x5c0be9=!0x0;
var _0x263153=new this();
_0x5c0be9=!0x1;
for(var _0x2e2f79 in _0x7f0d9b)_0x263153[_0x2e2f79]='function'==typeof _0x7f0d9b[_0x2e2f79]&&'function'==typeof _0x11a4dd[_0x2e2f79]&&_0x58eff9['test'](_0x7f0d9b[_0x2e2f79])?function(_0x5d8b85,_0x5971e2){
return function(){
var _0x356a38=this['parent'];
this['parent']=_0x11a4dd[_0x5d8b85];
var _0x30a6a2=_0x5971e2['apply'](this,arguments);
this['parent']=_0x356a38;
return _0x30a6a2;

};

}(_0x2e2f79,_0x7f0d9b[_0x2e2f79]):_0x7f0d9b[_0x2e2f79];
_0x404383['prototype']=_0x263153;
_0x404383['constructor']=_0x404383;
_0x404383['extend']=_0x4a547d['ig']['Class']['extend'];
_0x404383['inject']=_0x384eee;
return _0x404383;

};

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x40524d){
return ig['Image']['cache'][_0x40524d]||null;

},'init':function(_0x194b51){
this['path']=_0x194b51;
this['load']();

},'load':function(_0x333db9){
this['loaded']?_0x333db9&&_0x333db9(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x333db9||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x201d59){
var _0x11a58f=this['width']*_0x201d59,_0x126788=this['height']*_0x201d59,_0xa45d55=ig['$new']('canvas');
_0xa45d55['width']=this['width'];
_0xa45d55['height']=this['height'];
_0xa45d55=_0xa45d55['getContext']('2d');
_0xa45d55['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
var _0xa45d55=_0xa45d55['getImageData'](0x0,0x0,this['width'],this['height']),_0x1b282f=ig['$new']('canvas');
_0x1b282f['width']=_0x11a58f;
_0x1b282f['height']=_0x126788;
for(var _0x2061c9=_0x1b282f['getContext']('2d'),_0x44f43c=_0x2061c9['getImageData'](0x0,0x0,_0x11a58f,_0x126788),_0x49bd6d=0x0;
_0x49bd6d<_0x126788;
_0x49bd6d++)for(var _0x579e8c=0x0;
_0x579e8c<_0x11a58f;
_0x579e8c++){
var _0x2daaa0=0x4*(Math['floor'](_0x49bd6d/_0x201d59)*this['width']+Math['floor'](_0x579e8c/_0x201d59)),_0x2f21dd=0x4*(_0x49bd6d*_0x11a58f+_0x579e8c);
_0x44f43c['data'][_0x2f21dd]=_0xa45d55['data'][_0x2daaa0];
_0x44f43c['data'][_0x2f21dd+0x1]=_0xa45d55['data'][_0x2daaa0+0x1];
_0x44f43c['data'][_0x2f21dd+0x2]=_0xa45d55['data'][_0x2daaa0+0x2];
_0x44f43c['data'][_0x2f21dd+0x3]=_0xa45d55['data'][_0x2daaa0+0x3];

}_0x2061c9['putImageData'](_0x44f43c,0x0,0x0);
this['data']=_0x1b282f;

},'draw':function(_0x4ee5b2,_0x15c407,_0x334d6a,_0x38e2ed,_0xa83b22,_0x514228){
if(this['loaded']){
var _0x13e59b=ig['system']['scale'];
_0xa83b22=(_0xa83b22?_0xa83b22:this['width'])*_0x13e59b;
_0x514228=(_0x514228?_0x514228:this['height'])*_0x13e59b;
ig['system']['context']['drawImage'](this['data'],_0x334d6a?_0x334d6a*_0x13e59b:0x0,_0x38e2ed?_0x38e2ed*_0x13e59b:0x0,_0xa83b22,_0x514228,ig['system']['getDrawPos'](_0x4ee5b2),ig['system']['getDrawPos'](_0x15c407),_0xa83b22,_0x514228);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1925cf,_0x43b40c,_0x55c56f,_0x2fa144,_0x3e3ea9,_0x2340c3,_0x2a6b18){
_0x3e3ea9=_0x3e3ea9?_0x3e3ea9:_0x2fa144;
if(this['loaded']&&!(_0x2fa144>this['width']||_0x3e3ea9>this['height'])){
var _0x5927ea=ig['system']['scale'],_0x1c4016=Math['floor'](_0x2fa144*_0x5927ea),_0x43e9b2=Math['floor'](_0x3e3ea9*_0x5927ea),_0x5ede01=_0x2340c3?-0x1:0x1,_0x5cb800=_0x2a6b18?-0x1:0x1;
if(_0x2340c3||_0x2a6b18)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x5ede01,_0x5cb800);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x55c56f*_0x2fa144)%this['width']*_0x5927ea,Math['floor'](_0x55c56f*_0x2fa144/this['width'])*_0x3e3ea9*_0x5927ea,_0x1c4016,_0x43e9b2,ig['system']['getDrawPos'](_0x1925cf)*_0x5ede01-(_0x2340c3?_0x1c4016:0x0),ig['system']['getDrawPos'](_0x43b40c)*_0x5cb800-(_0x2a6b18?_0x43e9b2:0x0),_0x1c4016,_0x43e9b2);
(_0x2340c3||_0x2a6b18)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x4bc79a in ig['Image']['cache'])ig['Image']['cache'][_0x4bc79a]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x5acf6f){
this['_loadMetrics'](this['data']);
this['parent'](_0x5acf6f);

},'widthForString':function(_0x1cd77e){
if(-0x1!==_0x1cd77e['indexOf']('\x0a')){
_0x1cd77e=_0x1cd77e['split']('\x0a');
for(var _0x505646=0x0,_0x512cf7=0x0;
_0x512cf7<_0x1cd77e['length'];
_0x512cf7++)_0x505646=Math['max'](_0x505646,this['_widthForLine'](_0x1cd77e[_0x512cf7]));
return _0x505646;

}return this['_widthForLine'](_0x1cd77e);

},'_widthForLine':function(_0x6272ac){
for(var _0x427272=0x0,_0x5f45cd=0x0;
_0x5f45cd<_0x6272ac['length'];
_0x5f45cd++)_0x427272+=this['widthMap'][_0x6272ac['charCodeAt'](_0x5f45cd)-this['firstChar']]+this['letterSpacing'];
return _0x427272;

},'heightForString':function(_0x66707f){
return _0x66707f['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x56ff26,_0x5eb25c,_0x3ead9d,_0x20547f){
'string'!=typeof _0x56ff26&&(_0x56ff26=_0x56ff26['toString']());
if(-0x1!==_0x56ff26['indexOf']('\x0a')){
_0x56ff26=_0x56ff26['split']('\x0a');
for(var _0x353268=this['height']+this['lineSpacing'],_0x7cd90d=0x0;
_0x7cd90d<_0x56ff26['length'];
_0x7cd90d++)this['draw'](_0x56ff26[_0x7cd90d],_0x5eb25c,_0x3ead9d+_0x7cd90d*_0x353268,_0x20547f);

}else{
if(_0x20547f==ig['Font']['ALIGN']['RIGHT']||_0x20547f==ig['Font']['ALIGN']['CENTER'])_0x7cd90d=this['_widthForLine'](_0x56ff26),_0x5eb25c-=_0x20547f==ig['Font']['ALIGN']['CENTER']?_0x7cd90d/0x2:_0x7cd90d;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x7cd90d=0x0;
_0x7cd90d<_0x56ff26['length'];
_0x7cd90d++)_0x20547f=_0x56ff26['charCodeAt'](_0x7cd90d),_0x5eb25c+=this['_drawChar'](_0x20547f-this['firstChar'],_0x5eb25c,_0x3ead9d);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x56ff26['length'];

}
},'_drawChar':function(_0x338b9d,_0x407de9,_0x22ebde){
if(!this['loaded']||0x0>_0x338b9d||_0x338b9d>=this['indices']['length'])return 0x0;
var _0x40ddf2=ig['system']['scale'],_0x3f5828=this['widthMap'][_0x338b9d]*_0x40ddf2,_0xe232ac=(this['height']-0x2)*_0x40ddf2;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x338b9d]*_0x40ddf2,0x0,_0x3f5828,_0xe232ac,ig['system']['getDrawPos'](_0x407de9),ig['system']['getDrawPos'](_0x22ebde),_0x3f5828,_0xe232ac);
return this['widthMap'][_0x338b9d]+this['letterSpacing'];

},'_loadMetrics':function(_0x7b00fb){
this['height']=_0x7b00fb['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x3de858=ig['getImagePixels'](_0x7b00fb,0x0,_0x7b00fb['height']-0x1,_0x7b00fb['width'],0x1),_0x1f594a=0x0,_0x2fda7d=0x0,_0x4efc79=0x0;
_0x4efc79<_0x7b00fb['width'];
_0x4efc79++){
var _0x1524d3=0x4*_0x4efc79+0x3;
0x0!=_0x3de858['data'][_0x1524d3]?_0x2fda7d++:0x0==_0x3de858['data'][_0x1524d3]&&_0x2fda7d&&(this['widthMap']['push'](_0x2fda7d),this['indices']['push'](_0x4efc79-_0x2fda7d),_0x1f594a++,_0x2fda7d=0x0);

}this['widthMap']['push'](_0x2fda7d);
this['indices']['push'](_0x4efc79-_0x2fda7d);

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
for(var _0x4857ac=new Audio(),_0x41a39b=0x0;
_0x41a39b<ig['Sound']['use']['length'];
_0x41a39b++){
var _0x52f8aa=ig['Sound']['use'][_0x41a39b];
if(_0x4857ac['canPlayType'](_0x52f8aa['mime'])){
this['format']=_0x52f8aa;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

},'load':function(_0x2f5b9e,_0x172a5b,_0x43f1c7){
var _0x319218=ig['prefix']+_0x2f5b9e['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x2f5b9e]){
if(_0x172a5b&&this['clips'][_0x2f5b9e]['length']<ig['Sound']['channels'])for(_0x172a5b=this['clips'][_0x2f5b9e]['length'];
_0x172a5b<ig['Sound']['channels'];
_0x172a5b++){
var _0xdc3087=new Audio(_0x319218);
_0xdc3087['load']();
this['clips'][_0x2f5b9e]['push'](_0xdc3087);

}return this['clips'][_0x2f5b9e][0x0];

}var _0x3bdff3=new Audio(_0x319218);
_0x43f1c7&&(_0x3bdff3['addEventListener']('canplaythrough',function _0x52a4cb(_0x356e2b){
_0x3bdff3['removeEventListener']('canplaythrough',_0x52a4cb,!0x1);
_0x43f1c7(_0x2f5b9e,!0x0,_0x356e2b);

},!0x1),_0x3bdff3['addEventListener']('error',function(_0x1a44ae){
_0x43f1c7(_0x2f5b9e,!0x0,_0x1a44ae);

},!0x1));
_0x3bdff3['preload']='auto';
_0x3bdff3['load']();
this['clips'][_0x2f5b9e]=[_0x3bdff3];
if(_0x172a5b)for(_0x172a5b=0x1;
_0x172a5b<ig['Sound']['channels'];
_0x172a5b++)_0xdc3087=new Audio(_0x319218),_0xdc3087['load'](),this['clips'][_0x2f5b9e]['push'](_0xdc3087);
return _0x3bdff3;

},'get':function(_0x14a297){
_0x14a297=this['clips'][_0x14a297];
for(var _0x4a6f6f=0x0,_0x578682;
_0x578682=_0x14a297[_0x4a6f6f++];
)if(_0x578682['paused']||_0x578682['ended'])return _0x578682['ended']&&(_0x578682['currentTime']=0x0),_0x578682;
_0x14a297[0x0]['pause']();
_0x14a297[0x0]['currentTime']=0x0;
return _0x14a297[0x0];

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

},'add':function(_0x3bba93,_0x24929a){
if(ig['Sound']['enabled']){
var _0xf74e1c=ig['soundManager']['load'](_0x3bba93 instanceof ig['Sound']?_0x3bba93['path']:_0x3bba93,!0x1);
_0xf74e1c['loop']=this['_loop'];
_0xf74e1c['volume']=this['_volume'];
_0xf74e1c['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0xf74e1c);
_0x24929a&&(this['namedTracks'][_0x24929a]=_0xf74e1c);
this['currentTrack']||(this['currentTrack']=_0xf74e1c);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
if(this['currentTrack']){
this['currentTrack']['pause']();
try{
this['currentTrack']['currentTime']=0x0;

}catch(_0x2e5d58){
console['log'](_0x2e5d58);

}
}
},'play':function(_0x2a70f2){
if(_0x2a70f2&&this['namedTracks'][_0x2a70f2])_0x2a70f2=this['namedTracks'][_0x2a70f2],_0x2a70f2!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x2a70f2);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x26b2d0){
this['_loop']=_0x26b2d0;
for(var _0xfbe722 in this['tracks'])this['tracks'][_0xfbe722]['loop']=_0x26b2d0;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x47bfab){
this['_volume']=_0x47bfab['limit'](0x0,0x1);
for(var _0x2bb34d in this['tracks'])this['tracks'][_0x2bb34d]['volume']=this['_volume'];

},'fadeOut':function(_0x20fc12){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x20fc12),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x10402a=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x10402a?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x10402a;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x43d683,_0xb55ea7){
this['path']=_0x43d683;
this['multiChannel']=!0x1!==_0xb55ea7;
this['load']();

},'load':function(_0x169ab4){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x169ab4):ig['addResource'](this):_0x169ab4&&_0x169ab4(this['path'],!0x0);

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
ig['Sound']['use']=[ig['Sound']['FORMAT']['MP3'],ig['Sound']['FORMAT']['OGG']];
ig['Sound']['channels']=0x4;
ig['Sound']['enabled']=!0x0;

});
ig['baked']=!0x0;
ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x347d05,_0x2f9883){
this['gameClass']=_0x347d05;
this['resources']=_0x2f9883;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x2cfc5a=0x0;
_0x2cfc5a<this['resources']['length'];
_0x2cfc5a++)this['_unloaded']['push'](this['resources'][_0x2cfc5a]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x4262ed=0x0;
_0x4262ed<this['resources']['length'];
_0x4262ed++)this['loadResource'](this['resources'][_0x4262ed]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x57704f){
_0x57704f['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x56a656,_0x2ad8b8){
_0x56a656||(console['log'](_0x56a656),console['log'](_0x2ad8b8));
if(_0x2ad8b8)this['_unloaded']['erase'](_0x56a656);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x56a656;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x40ab25){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x40ab25||0x0;

},'set':function(_0xf3fe9){
this['target']=_0xf3fe9||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x4ef511=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x4ef511;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
});
ig['Timer']['_last']=0x0;
ig['Timer']['time']=0x0;
ig['Timer']['timeScale']=0x1;
ig['Timer']['maxStep']=0.05;
ig['Timer']['step']=function(){
var _0x1c0e03=Date['now']();
ig['Timer']['time']+=Math['min']((_0x1c0e03-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x1c0e03;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0xaa3e8d,_0x44792d,_0x13d203,_0x3065c6,_0x30b84a){
this['fps']=_0x44792d;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0xaa3e8d);
this['resize'](_0x13d203,_0x3065c6,_0x30b84a);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];

},'resize':function(_0x54fa5a,_0x3ab91a,_0x5de54b){
this['width']=_0x54fa5a;
this['height']=_0x3ab91a;
this['scale']=_0x5de54b||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x39996a){
this['running']?this['newGameClass']=_0x39996a:this['setGameNow'](_0x39996a);

},'setGameNow':function(_0x4fe3c6){
ig['game']=new _0x4fe3c6();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5b26a7){
if('function'==typeof _0x5b26a7['run'])this['delegate']=_0x5b26a7,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x166b17){
this['context']['resetTransform']();
this['context']['fillStyle']=_0x166b17;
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
'AUTHENTIC':function(_0x1e298f){
return Math['round'](_0x1e298f)*this['scale'];

},'SMOOTH':function(_0x1411f0){
return Math['round'](_0x1411f0*this['scale']);

},'SUBPIXEL':function(_0x2d07dc){
return _0x2d07dc*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x425544,_0x598158){
ig['setVendorAttribute'](_0x598158,'imageSmoothingEnabled',!0x1);
_0x425544['style']['imageRendering']='-moz-crisp-edges';
_0x425544['style']['imageRendering']='-o-crisp-edges';
_0x425544['style']['imageRendering']='-webkit-optimize-contrast';
_0x425544['style']['imageRendering']='crisp-edges';
_0x425544['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x564f90,_0x466559){
ig['setVendorAttribute'](_0x466559,'imageSmoothingEnabled',!0x0);
_0x564f90['style']['imageRendering']='';
_0x564f90['style']['msInterpolationMode']='';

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
var _0x28dbb9=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x28dbb9,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x28dbb9,!0x1);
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

},'mousewheel':function(_0x545df2){
var _0x48081a=this['bindings'][0x0<(_0x545df2['wheelDelta']?_0x545df2['wheelDelta']:-0x1*_0x545df2['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x48081a&&(this['actions'][_0x48081a]=!0x0,this['presses'][_0x48081a]=!0x0,this['delayedKeyup'][_0x48081a]=!0x0,_0x545df2['stopPropagation'](),_0x545df2['preventDefault']());

},'mousemove':function(_0x50ebc7){
for(var _0x92a75d=ig['system']['canvas'],_0x53852c=0x0,_0x1e994a=0x0;
null!=_0x92a75d;
)_0x53852c+=_0x92a75d['offsetLeft'],_0x1e994a+=_0x92a75d['offsetTop'],_0x92a75d=_0x92a75d['offsetParent'];
var _0x92a75d=_0x50ebc7['pageX'],_0x3c2a42=_0x50ebc7['pageY'];
_0x50ebc7['touches']&&(_0x92a75d=_0x50ebc7['touches'][0x0]['clientX'],_0x3c2a42=_0x50ebc7['touches'][0x0]['clientY']);
this['mouse']['x']=(_0x92a75d-_0x53852c)/ ig['system']['scale'];
this['mouse']['y']=(_0x3c2a42-_0x1e994a)/ ig['system']['scale'];

},'contextmenu':function(_0x536e54){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x536e54['stopPropagation'](),_0x536e54['preventDefault']());

},'keydown':function(_0x269c7c){
if('text'!=_0x269c7c['target']['type']){
var _0x22d155='keydown'==_0x269c7c['type']?_0x269c7c['keyCode']:0x2==_0x269c7c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'];
('touchstart'==_0x269c7c['type']||'mousedown'==_0x269c7c['type'])&&this['mousemove'](_0x269c7c);
if(_0x22d155=this['bindings'][_0x22d155])this['actions'][_0x22d155]=!0x0,this['locks'][_0x22d155]||(this['presses'][_0x22d155]=!0x0,this['locks'][_0x22d155]=!0x0),_0x269c7c['stopPropagation'](),_0x269c7c['preventDefault']();

}
},'keyup':function(_0x12fbd9){
if('text'!=_0x12fbd9['target']['type']){
var _0x438f85=this['bindings']['keyup'==_0x12fbd9['type']?_0x12fbd9['keyCode']:0x2==_0x12fbd9['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']];
_0x438f85&&(this['delayedKeyup'][_0x438f85]=!0x0,_0x12fbd9['stopPropagation'](),_0x12fbd9['preventDefault']());

}
},'devicemotion':function(_0x591779){
this['accel']=_0x591779['accelerationIncludingGravity'];

},'bind':function(_0x2cd9a0,_0x2e0e6d){
0x0>_0x2cd9a0?this['initMouse']():0x0<_0x2cd9a0&&this['initKeyboard']();
this['bindings'][_0x2cd9a0]=_0x2e0e6d;

},'bindTouch':function(_0x34e7a0,_0x150a6e){
var _0x56c851=ig['$'](_0x34e7a0),_0x2dbf89=this;
_0x56c851['addEventListener']('touchstart',function(_0x250af4){
_0x2dbf89['touchStart'](_0x250af4,_0x150a6e);

},!0x1);
_0x56c851['addEventListener']('touchend',function(_0xf3956e){
_0x2dbf89['touchEnd'](_0xf3956e,_0x150a6e);

},!0x1);

},'unbind':function(_0x6fe582){
this['delayedKeyup'][this['bindings'][_0x6fe582]]=!0x0;
this['bindings'][_0x6fe582]=null;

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

},'state':function(_0x57639d){
return this['actions'][_0x57639d];

},'pressed':function(_0x7cd809){
return this['presses'][_0x7cd809];

},'released':function(_0x1b3e86){
return this['delayedKeyup'][_0x1b3e86];

},'clearPressed':function(){
for(var _0x10126a in this['delayedKeyup'])this['actions'][_0x10126a]=!0x1,this['locks'][_0x10126a]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x173933,_0x425efd){
this['actions'][_0x425efd]=!0x0;
this['presses'][_0x425efd]=!0x0;
_0x173933['stopPropagation']();
_0x173933['preventDefault']();
return!0x1;

},'touchEnd':function(_0x1fbd84,_0x1275b8){
this['delayedKeyup'][_0x1275b8]=!0x0;
_0x1fbd84['stopPropagation']();
_0x1fbd84['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.webaudio-music-player')['defines'](function(){
WebaudioMusicPlayer=ig['Class']['extend']({
'bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'_volume':0x1,'soundList':{

},'init':function(_0x18c9aa){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),this['isSupported']=!0x0;

}catch(_0x2f47ab){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x280c4a){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x18c9aa));
if(!this['isSupported'])return null;
this['webaudio']&&this['initWebAudio'](_0x18c9aa);

},'initWebAudio':function(_0x288b04){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x164a2a='start',_0x32db9a='stop',_0x3dd4b2=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3dd4b2['start']&&(_0x164a2a='noteOn');
this['webaudio']['compatibility']['start']=_0x164a2a;
'function'!==typeof _0x3dd4b2['stop']&&(_0x32db9a='noteOff');
this['webaudio']['compatibility']['stop']=_0x32db9a;
for(var _0x27bf68 in _0x288b04){
this['soundList'][_0x27bf68]=_0x27bf68;
_0x164a2a=_0x288b04[_0x27bf68]['path'];
_0x288b04=_0x164a2a+'.'+ig['Sound']['FORMAT']['MP3']['ext'];
var _0x1d35fb=_0x164a2a+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x1d35fb=_0x288b04):(_0x164a2a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x164a2a['indexOf']('safari')&&-0x1>=_0x164a2a['indexOf']('chrome')&&(_0x1d35fb=_0x288b04));
var _0x948c52=new XMLHttpRequest();
_0x948c52['open']('GET',_0x1d35fb,!0x0);
_0x948c52['responseType']='arraybuffer';
_0x948c52['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x948c52['response'],function(_0x1a776d){
this['webaudio']['buffer']=_0x1a776d;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play']():this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x1d35fb+'\x22.');

});

}['bind'](this);
_0x948c52['send']();
break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x5b153c=function(){
var _0xe3136=webaudio['context'],_0x19cd44=_0xe3136['createBuffer'](0x1,0x1,0x5622),_0x209471=_0xe3136['createBufferSource']();
_0x209471['buffer']=_0x19cd44;
_0x209471['connect'](_0xe3136['destination']);
'undefined'===typeof _0x209471['start']?_0x209471['noteOn'](0x0):_0x209471['start'](0x0);
setTimeout(function(){
(_0x209471['playbackState']===_0x209471['PLAYING_STATE']||_0x209471['playbackState']===_0x209471['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x5b153c,!0x1);

},0x0);

};
window['addEventListener']('touchend',_0x5b153c,!0x1);

}
},'initHTML5Audio':function(_0x4ba50c){
if(this['useHTML5Audio']&&this['audio']){
var _0x32a4f6=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x32a4f6['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x32a4f6['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x32a4f6['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x32a4f6['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x32a4f6['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x32a4f6['canPlayType']('audio/x-m4a;
')||_0x32a4f6['canPlayType']('audio/m4a;
')||_0x32a4f6['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x32a4f6['canPlayType']('audio/x-mp4;
')||_0x32a4f6['canPlayType']('audio/mp4;
')||_0x32a4f6['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x32a4f6['canPlayType']('audio/webm;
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
for(var _0x1e66f7 in _0x4ba50c){
this['soundList'][_0x1e66f7]=_0x1e66f7;
var _0x200fe7=_0x4ba50c[_0x1e66f7]['path'],_0x32a4f6=_0x200fe7+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x200fe7=_0x200fe7+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x355797=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x355797=_0x32a4f6:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x355797=_0x200fe7);
if(_0x355797){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x355797=_0x200fe7):(_0x4ba50c=navigator['userAgent']['toLowerCase'](),-0x1!=_0x4ba50c['indexOf']('safari')&&-0x1>=_0x4ba50c['indexOf']('chrome')&&(_0x355797=_0x200fe7));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x355797;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x355797;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x1cb75d=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play']():this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x1cb75d,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x1cb75d,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x189346){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio'])if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
isNaN(_0x189346)&&(_0x189346=0x0,this['pausedTime']&&(_0x189346=this['pausedTime']));
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x189346,this['webaudio']['buffer']['duration']-_0x189346),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x189346));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x189346);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;
else if(this['audio']){
var _0x484a7e=this['audio'];
if(!this['muteFlag']){
this['bgmPlaying']=!0x0;
isNaN(_0x189346)&&(_0x189346=0x0,this['pausedTime']&&(_0x189346=this['pausedTime']));
var _0x2bdb0d=this['_duration']-_0x189346;
this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);
this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x5dbf41=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x5dbf41;

}this['play']();

}['bind'](this),0x3e8*_0x2bdb0d+this['playDelay']);
0x4===_0x484a7e['readyState']||!_0x484a7e['readyState']&&navigator['isCocoonJS']?(_0x484a7e['readyState']=0x4,_0x484a7e['currentTime']=_0x189346,_0x484a7e['muted']=this['muteFlag']||_0x484a7e['muted'],_0x484a7e['volume']=this['_volume'],setTimeout(function(){
_0x484a7e['play']();

},0x0)):(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null,function(){
var _0x3e900e=function(){
this['play']();
_0x484a7e['removeEventListener']('canplaythrough',_0x3e900e,!0x1);

}['bind'](this);
_0x484a7e['addEventListener']('canplaythrough',_0x3e900e,!0x1);

}());

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x54b33c=this['audio'];
_0x54b33c['currentTime']&&(this['pausedTime']=_0x54b33c['currentTime'],_0x54b33c['currentTime']=0x0,_0x54b33c['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x178224){
this['isSupported']&&(this['_volume']=_0x178224,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(){
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(){
!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

});
ig['baked']=!0x0;
ig['module']('impact.sound-handler')['requires']('plugins.webaudio-music-player')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'formats':{
'ogg':'.ogg','mp3':'.mp3'
},'jukebox':null,'pausePosition':null,'globalMute':!0x1,'forceMuted':!0x1,'muted':!0x1,'bgmStarted':!0x1,'bgmPlaying':!0x1,'soundPlaying':!0x1,'currentSoundPlaying':null,'soundBuffer':[],'voSoundLoaded':[],'sfxSoundLoaded':[],'SOUNDID':{

},'voSoundsToLoad':[],'sfxSoundsToLoad':[{
'name':'staticSound','path':'media/audio/play/static'
},{
'name':'openingSound','path':'media/audio/opening/opening'
},{
'name':'kittyopeningSound','path':'media/audio/opening/kittyopening'
},{
'name':'stackingSound','path':'media/music/wood_hit_brick_1'
},{
'name':'sparkle3','path':'media/audio/magic-high'
},{
'name':'sparkle2','path':'media/audio/magic-mid'
},{
'name':'sparkle1','path':'media/audio/magic-low'
},{
'name':'click','path':'media/audio/button-click'
}],'debug':!0x1,'init':function(){
this['initSfx']();
ig['ua']['mobile']&&this['setupJukebox']();
this['setupWindowHandler']();

},'fnSetupMusic':function(){
ig['game']['webaudioPlugin']=new WebaudioMusicPlayer({
'bgm':{
'path':'media/audio/city1'
}
});
this['bgmPlaying']=!0x1;
this['playBackgroundMusic']();

},'visChangeSoundCheck':function(){
this['soundMute']?this['fnMute']():this['fnUnmute']();
this['bgmMute']?this['fnMute']('bgm'):this['fnUnmute']('bgm');

},'fnMuteAll':function(){
this['fnMute']();
this['fnMute']('bgm');

},'fnUnmuteAll':function(){
this['fnUnmute']();
this['fnUnmute']('bgm');

},'fnMute':function(_0x2f77aa){
switch(_0x2f77aa||'sound'){
case'sound':this['soundMute']||(this['soundMute']=!0x0);
ig['soundHandler']['_muteSounds']();
break;
case'bgm':this['bgmMute']||(this['bgmMute']=!0x0),ig['soundHandler']['_muteBackgroundMusic']();

}
},'fnUnmute':function(_0x50de60){
switch(_0x50de60||'sound'){
case'sound':this['soundMute']&&(this['soundMute']=!0x1);
ig['soundHandler']['_unMuteSounds']();
break;
case'bgm':this['bgmMute']&&(this['bgmMute']=!0x1),ig['soundHandler']['_unMuteBackgroundMusic']();

}
},'allVoSoundLoaded':function(){
if(this['voSoundLoaded']['length']>=this['voSoundsToLoad']['length']){
this['debug']&&console['log']('Vo\x20ready');
for(index=0x0;
index<this['voSoundLoaded']['length'];
index++)this['voSoundLoaded'][index]['on']('end',function(_0xa0a002){
_0xa0a002['isPlaying']=!0x1;
this['soundBuffer']['pop']();

}['bind'](this,this['voSoundLoaded'][index])),this['voSoundLoaded'][index]['on']('play',function(_0x4d2e5a){
_0x4d2e5a['isPlaying']=!0x0;

}['bind'](this,this['voSoundLoaded'][index]));
return!0x0;

}return!0x1;

},'allSfxSoundLoaded':function(){
return this['sfxSoundLoaded']['length']>=this['sfxSoundsToLoad']['length']?!0x0:!0x1;

},'stopBackgroundMusic':function(){
ig['game']&&ig['game']['webaudioPlugin']&&ig['game']['webaudioPlugin']['stop']();
this['bgmPlaying']=!0x1;

},'playBackgroundMusic':function(){
this['bgmPlaying']||(this['bgmStarted']=!0x0,ig['game']&&ig['game']['webaudioPlugin']&&ig['game']['webaudioPlugin']['play'](),this['_unMuteBackgroundMusic'](),this['bgmPlaying']=!0x0);

},'playSound':function(_0x2afd29){
if((_0x2afd29=this[_0x2afd29])&&(!this['forceMuted']||!this['muted'])&&!_0x2afd29['isPlaying'])this['soundBuffer']['push'](_0x2afd29),_0x2afd29['play']();

},'stopAllAndPlaySound':function(_0x161683){
this['stopAllSounds']();
this['playSound'](_0x161683);

},'stopAllSounds':function(){
for(index=0x0;
index<this['soundBuffer']['length'];
index++)this['soundBuffer'][index]['isPlaying']=!0x1,this['soundBuffer']['splice'](0x0,0x1)[0x0]['stop']();

},'addSound':function(_0x2c9ecf,_0x4dc6e7,_0xd793f9,_0x5c9d66){
_0x5c9d66=_0x5c9d66||!0x1;
var _0x4ab792=_0x4dc6e7+this['formats']['ogg'];
_0x4dc6e7+=this['formats']['mp3'];
this['SOUNDID'][_0x2c9ecf]=_0x2c9ecf;
this[_0x2c9ecf]=_0xd793f9?new Howl({
'src':[_0x4ab792,_0x4dc6e7],'onload':_0xd793f9,'loop':_0x5c9d66
}):new Howl({
'src':[_0x4ab792,_0x4dc6e7],'loop':_0x5c9d66
});

},'_muteSounds':function(){
for(i=0x0;
i<ig['resources']['length'];
i++)ig['resources'][i]['multiChannel']&&ig['resources'][i]['stop']();
Howler['mute'](!0x0);
this['debug']&&console['log']('Sounds\x20muted');

},'_unMuteSounds':function(){
Howler['mute'](!0x1);
ig['Sound']['enabled']=!0x0;
this['debug']&&console['log']('Sounds\x20can\x20play');

},'_muteBackgroundMusic':function(){
ig['game']&&ig['game']['webaudioPlugin']&&ig['game']['webaudioPlugin']['mute']();
this['debug']&&console['log']('BGM\x20muted');

},'_unMuteBackgroundMusic':function(){
this['bgmStarted']&&(ig['game']&&ig['game']['webaudioPlugin']&&ig['game']['webaudioPlugin']['unmute'](),this['debug']&&console['log']('BGM\x20can\x20play'));

},'focusBlurMute':function(){
this['forceMuted']||this['mute']();

},'focusBlurUnmute':function(){
this['forceMuted']||this['unmute']();

},'supports_local_storage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),'localStorage'in window&&null!==window['localStorage'];

}catch(_0x212bda){
return!0x1;

}
},'setForceMuted':function(_0x31ad85){
this['forceMuted']=_0x31ad85;

},'mute':function(){
this['muted']||(this['_muteSounds'](),this['_muteBackgroundMusic'](),this['muted']=!0x0,this['bgmPlaying']=!0x1);

},'unmute':function(){
this['muted']&&(this['_unMuteSounds'](),this['_unMuteBackgroundMusic'](),this['muted']=!0x1,this['bgmPlaying']=!0x0);

},'setupWindowHandler':function(){
'true'===getQueryVariable('webview')?($(window)['focus'](function(){
ig['ua']['mobile']&&ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['focusBlurUnmute']();
ig['soundHandler']&&ig['soundHandler']['visChangeSoundCheck']();

}),$(window)['blur'](function(){
ig['soundHandler']&&ig['soundHandler']['focusBlurMute']();

})):(window['onfocus']=function(){
ig['ua']['mobile']&&ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['focusBlurUnmute']();
ig['soundHandler']&&ig['soundHandler']['visChangeSoundCheck']();

},window['onblur']=function(){
ig['soundHandler']&&ig['soundHandler']['focusBlurMute']();

});

},'initSfx':function(){
for(index=0x0;
index<this['sfxSoundsToLoad']['length'];
index++){
var _0x5915c2=function(_0x314364){
this['sfxSoundLoaded']['push'](this[_0x314364]);

}['bind'](this,this['sfxSoundsToLoad'][index]['name']);
this['addSound'](this['sfxSoundsToLoad'][index]['name'],this['sfxSoundsToLoad'][index]['path'],_0x5915c2,this['sfxSoundsToLoad'][index]['loop']||!0x1);

}
},'initVoSfx':function(){
for(index=0x0;
index<this['voSoundsToLoad']['length'];
index++){
var _0x404fe5=function(_0x46c7af){
this['voSoundLoaded']['push'](this[_0x46c7af]);

}['bind'](this,this['voSoundsToLoad'][index]['name']);
this['addSound'](this['voSoundsToLoad'][index]['name'],this['voSoundsToLoad'][index]['path'],_0x404fe5,this['sfxSoundsToLoad'][index]['loop']||!0x1);

}
},'setupDesktopMusic':function(){

},'setupJukebox':function(){
ig['ua']['mobile']&&(this['jukebox']=new ig['Jukebox'](),this['pausePosition']=this['jukebox']['player']['settings']['spritemap']['music']['start']);

},'forceLoopBGM':function(){
this['bgmStarted']&&this['bgmPlaying']&&!this['muted']&&!this['forceMuted']&&this['jukebox']&&this['jukebox']['player']&&(0x0<=this['jukebox']['player']['getCurrentTime']()?this['jukebox']['player']['settings']['spritemap']['music']&&this['jukebox']['player']['settings']['spritemap']['music']['loop']?this['jukebox']['player']['getCurrentTime']()>this['jukebox']['player']['settings']['spritemap']['music']['end']&&this['jukebox']['player']['resume'](this['jukebox']['player']['settings']['spritemap']['music']['start']):this['jukebox']['player']['isPlaying']&&this['jukebox']['player']['isPlaying']['loop']?this['jukebox']['player']['getCurrentTime']()>this['jukebox']['player']['isPlaying']['end']&&this['jukebox']['player']['resume'](this['jukebox']['player']['isPlaying']['start']):this['jukebox']['player']['backgroundMusic']&&this['jukebox']['player']['backgroundMusic']['loop']&&this['jukebox']['player']['getCurrentTime']()>this['jukebox']['player']['backgroundMusic']['end']&&this['jukebox']['player']['resume'](this['jukebox']['player']['backgroundMusic']['start']):this['pausePosition']?this['jukebox']['player']['setCurrentTime'](this['pausePosition']):this['jukebox']['player']['setCurrentTime'](this['jukebox']['player']['settings']['spritemap']['music']['start']));

},'setSfxVolume':function(_0x3266e2){
this['sfxVolume']=_0x3266e2;
Howler['volume'](this['sfxVolume']);

},'setMusicVolume':function(_0x5ce687){
this['musicVolume']=_0x5ce687;
ig['game']['webaudioPlugin']['volume'](this['musicVolume']);

}
});

});
function getHiddenProp(){
var _0x4e93b1=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x37f917=0x0;
_0x37f917<_0x4e93b1['length'];
_0x37f917++)if(_0x4e93b1[_0x37f917]+'Hidden'in document)return _0x4e93b1[_0x37f917]+'Hidden';
return null;

}function isHidden(){
var _0x55df4c=getHiddenProp();
return!_0x55df4c?!0x1:document[_0x55df4c];

}var visProp=getHiddenProp();
if(visProp){
var evtname=visProp['replace'](/[H|h]idden/,'')+'visibilitychange';
document['addEventListener'](evtname,visChange);

}window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['focusBlurMute']();

},!0x1);
window['addEventListener']('pageshow',function(){
ig['ua']['mobile']&&ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['focusBlurUnmute']();
ig['soundHandler']&&ig['soundHandler']['visChangeSoundCheck']();

},!0x1);
function visChange(){
isHidden()?ig['soundHandler']&&ig['soundHandler']['focusBlurMute']():(ig['ua']['mobile']&&ig['game']&&ig['game']['resumeGame'](),ig['soundHandler']&&ig['soundHandler']['focusBlurUnmute'](),ig['soundHandler']&&ig['soundHandler']['visChangeSoundCheck']());

}ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound','impact.sound-handler')['defines'](function(){
ig['main']=function(_0x14c13a,_0x2848ab,_0x3643eb,_0x586b8d,_0x2a0ed9,_0x4cbb38,_0x152d67){
ig['system']=new ig['System'](_0x14c13a,_0x3643eb,_0x586b8d,_0x2a0ed9,_0x4cbb38||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['soundHandler']=new ig['SoundHandler']();
new(_0x152d67||ig['Loader'])(_0x2848ab,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x38aded,_0x2dae1b,_0x1398fc){
this['width']=_0x2dae1b;
this['height']=_0x1398fc;
this['image']=new ig['Image'](_0x38aded);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x59fab8,_0x57b26,_0x58fa23,_0x5797a9){
this['sheet']=_0x59fab8;
this['pivot']={
'x':_0x59fab8['width']/0x2,'y':_0x59fab8['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x57b26;
this['sequence']=_0x58fa23;
this['stop']=!!_0x5797a9;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['reset']();
this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x124aca){
this['timer']['set'](this['frameTime']*-_0x124aca);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x493e02=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x493e02/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x493e02%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x280d9b,_0x5059f9){
var _0x2471b5=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x280d9b>ig['system']['width']||_0x5059f9>ig['system']['height']||(0x0>_0x280d9b+_0x2471b5||0x0>_0x5059f9+_0x2471b5)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x280d9b,_0x5059f9,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x280d9b+this['pivot']['x']),ig['system']['getDrawPos'](_0x5059f9+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'posMP':{
'x':0x0,'y':0x0
},'posML':{
'x':0x0,'y':0x0
},'enableReposition':!0x1,'pos':{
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
},'inView':!0x0,'ignoreInView':!0x1,'init':function(_0xe3c517,_0x1565de,_0x3646c2){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=_0xe3c517;
this['pos']['y']=_0x1565de;
ig['merge'](this,_0x3646c2);

},'addAnim':function(_0x3496e6,_0x567547,_0x51f08f,_0x40c352){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x3496e6+'\x20to.';
_0x567547=new ig['Animation'](this['animSheet'],_0x567547,_0x51f08f,_0x40c352);
this['anims'][_0x3496e6]=_0x567547;
this['currentAnim']||(this['currentAnim']=_0x567547);
return _0x567547;

},'update':function(){
this['ignoreInView']||(this['inView']=-0xfa<=this['pos']['x']&&0x2a8>=this['pos']['x']&&this['pos']['y']>=-(ig['system']['height']-0x1f4)&&0x348>=this['pos']['y']?!0x0:!0x1);
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x5ee6fd=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x5ee6fd);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x35987f,_0x1ace66,_0x588199,_0x19b8a2){
return _0x1ace66?(_0x35987f+_0x1ace66*ig['system']['tick'])['limit'](-_0x19b8a2,_0x19b8a2):_0x588199?(_0x1ace66=_0x588199*ig['system']['tick'],0x0<_0x35987f-_0x1ace66?_0x35987f-_0x1ace66:0x0>_0x35987f+_0x1ace66?_0x35987f+_0x1ace66:0x0):_0x35987f['limit'](-_0x19b8a2,_0x19b8a2);

},'handleMovementTrace':function(_0x1371e){
this['standing']=!0x1;
_0x1371e['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x1371e['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1371e['collision']['slope']){
var _0x25cfa0=_0x1371e['collision']['slope'];
if(0x0<this['bounciness']){
var _0x5334cb=this['vel']['x']*_0x25cfa0['nx']+this['vel']['y']*_0x25cfa0['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x25cfa0['nx']*_0x5334cb)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x25cfa0['ny']*_0x5334cb)*this['bounciness'];

}else _0x5334cb=(this['vel']['x']*_0x25cfa0['x']+this['vel']['y']*_0x25cfa0['y'])/(_0x25cfa0['x']*_0x25cfa0['x']+_0x25cfa0['y']*_0x25cfa0['y']),this['vel']['x']=_0x25cfa0['x']*_0x5334cb,this['vel']['y']=_0x25cfa0['y']*_0x5334cb,_0x25cfa0=Math['atan2'](_0x25cfa0['x'],_0x25cfa0['y']),_0x25cfa0>this['slopeStanding']['min']&&_0x25cfa0<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x1371e['pos'];

},'reposition':function(){
ig['ua']['mobile']&&this['enableReposition']&&(portraitMode?(this['pos']['x']=this['posMP']['x'],this['pos']['y']=this['posMP']['y']):(this['pos']['x']=this['posML']['x'],this['pos']['y']=this['posML']['y']));

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x3a9c87){
this['health']-=_0x3a9c87;
0x0>=this['health']&&this['kill']();

},'touches':function(_0xcb8dda){
return!(this['pos']['x']>=_0xcb8dda['pos']['x']+_0xcb8dda['size']['x']||this['pos']['x']+this['size']['x']<=_0xcb8dda['pos']['x']||this['pos']['y']>=_0xcb8dda['pos']['y']+_0xcb8dda['size']['y']||this['pos']['y']+this['size']['y']<=_0xcb8dda['pos']['y']);

},'distanceTo':function(_0x47603b){
var _0x465314=this['pos']['x']+this['size']['x']/0x2-(_0x47603b['pos']['x']+_0x47603b['size']['x']/0x2);
_0x47603b=this['pos']['y']+this['size']['y']/0x2-(_0x47603b['pos']['y']+_0x47603b['size']['y']/0x2);
return Math['sqrt'](_0x465314*_0x465314+_0x47603b*_0x47603b);

},'angleTo':function(_0xa2778e){
return Math['atan2'](_0xa2778e['pos']['y']+_0xa2778e['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0xa2778e['pos']['x']+_0xa2778e['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

}
});
ig['Entity']['_lastId']=0x0;
ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
};
ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
};
ig['Entity']['checkPair']=function(_0x36aed6,_0x5be4a5){
_0x36aed6['checkAgainst']&_0x5be4a5['type']&&_0x36aed6['check'](_0x5be4a5);
_0x5be4a5['checkAgainst']&_0x36aed6['type']&&_0x5be4a5['check'](_0x36aed6);
_0x36aed6['collides']&&_0x5be4a5['collides']&&_0x36aed6['collides']+_0x5be4a5['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x36aed6,_0x5be4a5);

};
ig['Entity']['solveCollision']=function(_0x5ee53b,_0x4427d6){
var _0x38b2a9=null;
if(_0x5ee53b['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4427d6['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x38b2a9=_0x5ee53b;
else if(_0x4427d6['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5ee53b['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x38b2a9=_0x4427d6;
_0x5ee53b['last']['x']+_0x5ee53b['size']['x']>_0x4427d6['last']['x']&&_0x5ee53b['last']['x']<_0x4427d6['last']['x']+_0x4427d6['size']['x']?(_0x5ee53b['last']['y']<_0x4427d6['last']['y']?ig['Entity']['seperateOnYAxis'](_0x5ee53b,_0x4427d6,_0x38b2a9):ig['Entity']['seperateOnYAxis'](_0x4427d6,_0x5ee53b,_0x38b2a9),_0x5ee53b['collideWith'](_0x4427d6,'y'),_0x4427d6['collideWith'](_0x5ee53b,'y')):_0x5ee53b['last']['y']+_0x5ee53b['size']['y']>_0x4427d6['last']['y']&&_0x5ee53b['last']['y']<_0x4427d6['last']['y']+_0x4427d6['size']['y']&&(_0x5ee53b['last']['x']<_0x4427d6['last']['x']?ig['Entity']['seperateOnXAxis'](_0x5ee53b,_0x4427d6,_0x38b2a9):ig['Entity']['seperateOnXAxis'](_0x4427d6,_0x5ee53b,_0x38b2a9),_0x5ee53b['collideWith'](_0x4427d6,'x'),_0x4427d6['collideWith'](_0x5ee53b,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x4bac30,_0x5a565b,_0x5f083e){
var _0x31c81b=_0x4bac30['pos']['x']+_0x4bac30['size']['x']-_0x5a565b['pos']['x'];
_0x5f083e?(_0x5f083e['vel']['x']=-_0x5f083e['vel']['x']*_0x5f083e['bounciness']+(_0x4bac30===_0x5f083e?_0x5a565b:_0x4bac30)['vel']['x'],_0x5a565b=ig['game']['collisionMap']['trace'](_0x5f083e['pos']['x'],_0x5f083e['pos']['y'],_0x5f083e==_0x4bac30?-_0x31c81b:_0x31c81b,0x0,_0x5f083e['size']['x'],_0x5f083e['size']['y']),_0x5f083e['pos']['x']=_0x5a565b['pos']['x']):(_0x5f083e=(_0x4bac30['vel']['x']-_0x5a565b['vel']['x'])/0x2,_0x4bac30['vel']['x']=-_0x5f083e,_0x5a565b['vel']['x']=_0x5f083e,_0x5f083e=ig['game']['collisionMap']['trace'](_0x4bac30['pos']['x'],_0x4bac30['pos']['y'],-_0x31c81b/0x2,0x0,_0x4bac30['size']['x'],_0x4bac30['size']['y']),_0x4bac30['pos']['x']=Math['floor'](_0x5f083e['pos']['x']),_0x4bac30=ig['game']['collisionMap']['trace'](_0x5a565b['pos']['x'],_0x5a565b['pos']['y'],_0x31c81b/0x2,0x0,_0x5a565b['size']['x'],_0x5a565b['size']['y']),_0x5a565b['pos']['x']=Math['ceil'](_0x4bac30['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x2ce5e4,_0x33cb8c,_0x5b36f2){
var _0x481f64=_0x2ce5e4['pos']['y']+_0x2ce5e4['size']['y']-_0x33cb8c['pos']['y'];
if(_0x5b36f2){
_0x33cb8c=_0x2ce5e4===_0x5b36f2?_0x33cb8c:_0x2ce5e4;
_0x5b36f2['vel']['y']=-_0x5b36f2['vel']['y']*_0x5b36f2['bounciness']+_0x33cb8c['vel']['y'];
var _0x438ae3=0x0;
_0x5b36f2==_0x2ce5e4&&Math['abs'](_0x5b36f2['vel']['y']-_0x33cb8c['vel']['y'])<_0x5b36f2['minBounceVelocity']&&(_0x5b36f2['standing']=!0x0,_0x438ae3=_0x33cb8c['vel']['x']*ig['system']['tick']);
_0x2ce5e4=ig['game']['collisionMap']['trace'](_0x5b36f2['pos']['x'],_0x5b36f2['pos']['y'],_0x438ae3,_0x5b36f2==_0x2ce5e4?-_0x481f64:_0x481f64,_0x5b36f2['size']['x'],_0x5b36f2['size']['y']);
_0x5b36f2['pos']['y']=_0x2ce5e4['pos']['y'];
_0x5b36f2['pos']['x']=_0x2ce5e4['pos']['x'];

}else ig['game']['gravity']&&(_0x33cb8c['standing']||0x0<_0x2ce5e4['vel']['y'])?(_0x5b36f2=ig['game']['collisionMap']['trace'](_0x2ce5e4['pos']['x'],_0x2ce5e4['pos']['y'],0x0,-(_0x2ce5e4['pos']['y']+_0x2ce5e4['size']['y']-_0x33cb8c['pos']['y']),_0x2ce5e4['size']['x'],_0x2ce5e4['size']['y']),_0x2ce5e4['pos']['y']=_0x5b36f2['pos']['y'],0x0<_0x2ce5e4['bounciness']&&_0x2ce5e4['vel']['y']>_0x2ce5e4['minBounceVelocity']?_0x2ce5e4['vel']['y']*=-_0x2ce5e4['bounciness']:(_0x2ce5e4['standing']=!0x0,_0x2ce5e4['vel']['y']=0x0)):(_0x5b36f2=(_0x2ce5e4['vel']['y']-_0x33cb8c['vel']['y'])/0x2,_0x2ce5e4['vel']['y']=-_0x5b36f2,_0x33cb8c['vel']['y']=_0x5b36f2,_0x438ae3=_0x33cb8c['vel']['x']*ig['system']['tick'],_0x5b36f2=ig['game']['collisionMap']['trace'](_0x2ce5e4['pos']['x'],_0x2ce5e4['pos']['y'],_0x438ae3,-_0x481f64/0x2,_0x2ce5e4['size']['x'],_0x2ce5e4['size']['y']),_0x2ce5e4['pos']['y']=_0x5b36f2['pos']['y'],_0x2ce5e4=ig['game']['collisionMap']['trace'](_0x33cb8c['pos']['x'],_0x33cb8c['pos']['y'],0x0,_0x481f64/0x2,_0x33cb8c['size']['x'],_0x33cb8c['size']['y']),_0x33cb8c['pos']['y']=_0x2ce5e4['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x246c71,_0x20c11d){
this['tilesize']=_0x246c71;
this['data']=_0x20c11d;
this['height']=_0x20c11d['length'];
this['width']=_0x20c11d[0x0]['length'];

},'getTile':function(_0x39b113,_0x490e6e){
var _0x38d284=Math['floor'](_0x39b113/this['tilesize']),_0x35f872=Math['floor'](_0x490e6e/this['tilesize']);
return 0x0<=_0x38d284&&_0x38d284<this['width']&&0x0<=_0x35f872&&_0x35f872<this['height']?this['data'][_0x35f872][_0x38d284]:0x0;

},'setTile':function(_0x33f8a1,_0x3eadcc,_0x41f199){
_0x33f8a1=Math['floor'](_0x33f8a1/this['tilesize']);
_0x3eadcc=Math['floor'](_0x3eadcc/this['tilesize']);
0x0<=_0x33f8a1&&_0x33f8a1<this['width']&&0x0<=_0x3eadcc&&_0x3eadcc<this['height']&&(this['data'][_0x3eadcc][_0x33f8a1]=_0x41f199);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x4d6348,_0x127a38,_0x6b26cb){
this['parent'](_0x4d6348,_0x127a38);
this['tiledef']=_0x6b26cb||ig['CollisionMap']['defaultTileDef'];
for(var _0x1b0bc7 in this['tiledef'])_0x1b0bc7|0x0>this['lastSlope']&&(this['lastSlope']=_0x1b0bc7|0x0);

},'trace':function(_0x18af6c,_0xb77e99,_0x4db325,_0x2c3e3a,_0x7ce09d,_0x54bc13){
var _0x1d1319={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x18af6c,'y':_0xb77e99
},'tile':{
'x':0x0,'y':0x0
}
},_0x1420c9=Math['ceil'](Math['max'](Math['abs'](_0x4db325),Math['abs'](_0x2c3e3a))/this['tilesize']);
if(0x1<_0x1420c9)for(var _0x3e48e6=_0x4db325/_0x1420c9,_0x8b8ef6=_0x2c3e3a/_0x1420c9,_0x2f4250=0x0;
_0x2f4250<_0x1420c9&&(_0x3e48e6||_0x8b8ef6)&&!(this['_traceStep'](_0x1d1319,_0x18af6c,_0xb77e99,_0x3e48e6,_0x8b8ef6,_0x7ce09d,_0x54bc13,_0x4db325,_0x2c3e3a,_0x2f4250),_0x18af6c=_0x1d1319['pos']['x'],_0xb77e99=_0x1d1319['pos']['y'],_0x1d1319['collision']['x']&&(_0x4db325=_0x3e48e6=0x0),_0x1d1319['collision']['y']&&(_0x2c3e3a=_0x8b8ef6=0x0),_0x1d1319['collision']['slope']);
_0x2f4250++);
else this['_traceStep'](_0x1d1319,_0x18af6c,_0xb77e99,_0x4db325,_0x2c3e3a,_0x7ce09d,_0x54bc13,_0x4db325,_0x2c3e3a,0x0);
return _0x1d1319;

},'_traceStep':function(_0x489093,_0x1a2765,_0x49e7ff,_0x50fbf5,_0x39b8ab,_0x3c7fca,_0x572d77,_0x150f33,_0x4312ca,_0x572c85){
_0x489093['pos']['x']+=_0x50fbf5;
_0x489093['pos']['y']+=_0x39b8ab;
var _0x25a199=0x0;
if(_0x50fbf5){
var _0x5998b8=0x0<_0x50fbf5?_0x3c7fca:0x0,_0x51b449=0x0>_0x50fbf5?this['tilesize']:0x0,_0x25a199=Math['max'](Math['floor'](_0x49e7ff/this['tilesize']),0x0),_0x23919b=Math['min'](Math['ceil']((_0x49e7ff+_0x572d77)/this['tilesize']),this['height']);
_0x50fbf5=Math['floor']((_0x489093['pos']['x']+_0x5998b8)/this['tilesize']);
var _0x213150=Math['floor']((_0x1a2765+_0x5998b8)/this['tilesize']);
if(0x0<_0x572c85||_0x50fbf5==_0x213150||0x0>_0x213150||_0x213150>=this['width'])_0x213150=-0x1;
if(0x0<=_0x50fbf5&&_0x50fbf5<this['width'])for(var _0x2d3aae=_0x25a199;
_0x2d3aae<_0x23919b&&!(-0x1!=_0x213150&&(_0x25a199=this['data'][_0x2d3aae][_0x213150],0x1<_0x25a199&&_0x25a199<=this['lastSlope']&&this['_checkTileDef'](_0x489093,_0x25a199,_0x1a2765,_0x49e7ff,_0x150f33,_0x4312ca,_0x3c7fca,_0x572d77,_0x213150,_0x2d3aae)));
_0x2d3aae++)if(_0x25a199=this['data'][_0x2d3aae][_0x50fbf5],0x1==_0x25a199||_0x25a199>this['lastSlope']||0x1<_0x25a199&&this['_checkTileDef'](_0x489093,_0x25a199,_0x1a2765,_0x49e7ff,_0x150f33,_0x4312ca,_0x3c7fca,_0x572d77,_0x50fbf5,_0x2d3aae)){
if(0x1<_0x25a199&&_0x25a199<=this['lastSlope']&&_0x489093['collision']['slope'])break;
_0x489093['collision']['x']=!0x0;
_0x489093['tile']['x']=_0x25a199;
_0x1a2765=_0x489093['pos']['x']=_0x50fbf5*this['tilesize']-_0x5998b8+_0x51b449;
_0x150f33=0x0;
break;

}
}if(_0x39b8ab){
_0x5998b8=0x0<_0x39b8ab?_0x572d77:0x0;
_0x39b8ab=0x0>_0x39b8ab?this['tilesize']:0x0;
_0x25a199=Math['max'](Math['floor'](_0x489093['pos']['x']/this['tilesize']),0x0);
_0x51b449=Math['min'](Math['ceil']((_0x489093['pos']['x']+_0x3c7fca)/this['tilesize']),this['width']);
_0x2d3aae=Math['floor']((_0x489093['pos']['y']+_0x5998b8)/this['tilesize']);
_0x23919b=Math['floor']((_0x49e7ff+_0x5998b8)/this['tilesize']);
if(0x0<_0x572c85||_0x2d3aae==_0x23919b||0x0>_0x23919b||_0x23919b>=this['height'])_0x23919b=-0x1;
if(0x0<=_0x2d3aae&&_0x2d3aae<this['height'])for(_0x50fbf5=_0x25a199;
_0x50fbf5<_0x51b449&&!(-0x1!=_0x23919b&&(_0x25a199=this['data'][_0x23919b][_0x50fbf5],0x1<_0x25a199&&_0x25a199<=this['lastSlope']&&this['_checkTileDef'](_0x489093,_0x25a199,_0x1a2765,_0x49e7ff,_0x150f33,_0x4312ca,_0x3c7fca,_0x572d77,_0x50fbf5,_0x23919b)));
_0x50fbf5++)if(_0x25a199=this['data'][_0x2d3aae][_0x50fbf5],0x1==_0x25a199||_0x25a199>this['lastSlope']||0x1<_0x25a199&&this['_checkTileDef'](_0x489093,_0x25a199,_0x1a2765,_0x49e7ff,_0x150f33,_0x4312ca,_0x3c7fca,_0x572d77,_0x50fbf5,_0x2d3aae)){
if(0x1<_0x25a199&&_0x25a199<=this['lastSlope']&&_0x489093['collision']['slope'])break;
_0x489093['collision']['y']=!0x0;
_0x489093['tile']['y']=_0x25a199;
_0x489093['pos']['y']=_0x2d3aae*this['tilesize']-_0x5998b8+_0x39b8ab;
break;

}
}
},'_checkTileDef':function(_0x2bb033,_0x3dc455,_0x34da4e,_0x1b40ae,_0x17f66a,_0x379530,_0x1ef990,_0x5c2e75,_0x2cbefc,_0x2d4395){
var _0x53c224=this['tiledef'][_0x3dc455];
if(!_0x53c224)return!0x1;
_0x3dc455=(_0x53c224[0x2]-_0x53c224[0x0])*this['tilesize'];
var _0x7af1c9=(_0x53c224[0x3]-_0x53c224[0x1])*this['tilesize'],_0x50eb55=_0x53c224[0x4];
_0x1ef990=_0x34da4e+_0x17f66a+(0x0>_0x7af1c9?_0x1ef990:0x0)-(_0x2cbefc+_0x53c224[0x0])*this['tilesize'];
_0x5c2e75=_0x1b40ae+_0x379530+(0x0<_0x3dc455?_0x5c2e75:0x0)-(_0x2d4395+_0x53c224[0x1])*this['tilesize'];
if(0x0<_0x3dc455*_0x5c2e75-_0x7af1c9*_0x1ef990){
if(0x0>_0x17f66a*-_0x7af1c9+_0x379530*_0x3dc455)return _0x50eb55;
_0x2cbefc=Math['sqrt'](_0x3dc455*_0x3dc455+_0x7af1c9*_0x7af1c9);
_0x2d4395=_0x7af1c9/_0x2cbefc;
_0x2cbefc=-_0x3dc455/_0x2cbefc;
var _0x33b477=_0x1ef990*_0x2d4395+_0x5c2e75*_0x2cbefc,_0x53c224=_0x2d4395*_0x33b477,_0x33b477=_0x2cbefc*_0x33b477;
if(_0x53c224*_0x53c224+_0x33b477*_0x33b477>=_0x17f66a*_0x17f66a+_0x379530*_0x379530)return _0x50eb55||0.5>_0x3dc455*(_0x5c2e75-_0x379530)-_0x7af1c9*(_0x1ef990-_0x17f66a);
_0x2bb033['pos']['x']=_0x34da4e+_0x17f66a-_0x53c224;
_0x2bb033['pos']['y']=_0x1b40ae+_0x379530-_0x33b477;
_0x2bb033['collision']['slope']={
'x':_0x3dc455,'y':_0x7af1c9,'nx':_0x2d4395,'ny':_0x2cbefc
};
return!0x0;

}return!0x1;

}
});
var _0x21637c=0x1/0x3,_0x1741ea=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x1741ea,!0x0],6:[0x0,_0x1741ea,0x1,_0x21637c,!0x0],7:[0x0,_0x21637c,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x1741ea,0x1,0x1,0x0,!0x0],43:[_0x21637c,0x1,_0x1741ea,0x0,!0x0],54:[0x0,0x1,_0x21637c,0x0,!0x0],27:[0x0,0x0,0x1,_0x21637c,!0x0],28:[0x0,_0x21637c,0x1,_0x1741ea,!0x0],29:[0x0,_0x1741ea,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x21637c,0x1,!0x0],44:[_0x21637c,0x0,_0x1741ea,0x1,!0x0],55:[_0x1741ea,0x0,0x1,0x1,!0x0],16:[0x1,_0x21637c,0x0,0x0,!0x0],17:[0x1,_0x1741ea,0x0,_0x21637c,!0x0],18:[0x1,0x1,0x0,_0x1741ea,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x21637c,0x1,0x0,0x0,!0x0],41:[_0x1741ea,0x1,_0x21637c,0x0,!0x0],52:[0x1,0x1,_0x1741ea,0x0,!0x0],38:[0x1,_0x1741ea,0x0,0x1,!0x0],39:[0x1,_0x21637c,0x0,_0x1741ea,!0x0],40:[0x1,0x0,0x0,_0x21637c,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x1741ea,0x1,!0x0],42:[_0x1741ea,0x0,_0x21637c,0x1,!0x0],53:[_0x21637c,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x284f75,_0x3bda18,_0x1f2c9c,_0x3d52ed){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x284f75+_0x1f2c9c,'y':_0x3bda18+_0x3d52ed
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

},'init':function(_0x7b65ad,_0x3523d0,_0x562647){
this['parent'](_0x7b65ad,_0x3523d0);
this['setTileset'](_0x562647);

},'setTileset':function(_0x2493fc){
this['tilesetName']=_0x2493fc instanceof ig['Image']?_0x2493fc['path']:_0x2493fc;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x12b6be,_0x3a7b21){
this['scroll']['x']=_0x12b6be/this['distance'];
this['scroll']['y']=_0x3a7b21/this['distance'];

},'preRenderMapToChunks':function(){
var _0x4e569a=this['width']*this['tilesize']*ig['system']['scale'],_0x58993d=this['height']*this['tilesize']*ig['system']['scale'],_0x3472f0=Math['ceil'](_0x4e569a/this['chunkSize']),_0x300c02=Math['ceil'](_0x58993d/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x4b28c9=0x0;
_0x4b28c9<_0x300c02;
_0x4b28c9++){
this['preRenderedChunks'][_0x4b28c9]=[];
for(var _0x47475e=0x0;
_0x47475e<_0x3472f0;
_0x47475e++)this['preRenderedChunks'][_0x4b28c9][_0x47475e]=this['preRenderChunk'](_0x47475e,_0x4b28c9,_0x47475e==_0x3472f0-0x1?_0x4e569a-_0x47475e*this['chunkSize']:this['chunkSize'],_0x4b28c9==_0x300c02-0x1?_0x58993d-_0x4b28c9*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1c041d,_0x46544c,_0x364468,_0x3be256){
var _0x4a5726=_0x364468/this['tilesize']/ ig['system']['scale']+0x1,_0x7ccd7=_0x3be256/this['tilesize']/ ig['system']['scale']+0x1,_0x1b335f=_0x1c041d*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x578365=_0x46544c*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1c041d=Math['floor'](_0x1c041d*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x46544c=Math['floor'](_0x46544c*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x2de7c3=ig['$new']('canvas');
_0x2de7c3['width']=_0x364468;
_0x2de7c3['height']=_0x3be256;
_0x364468=ig['system']['context'];
ig['system']['context']=_0x2de7c3['getContext']('2d');
for(_0x3be256=0x0;
_0x3be256<_0x4a5726;
_0x3be256++)for(var _0x5b7ea0=0x0;
_0x5b7ea0<_0x7ccd7;
_0x5b7ea0++)if(_0x3be256+_0x1c041d<this['width']&&_0x5b7ea0+_0x46544c<this['height']){
var _0x307e35=this['data'][_0x5b7ea0+_0x46544c][_0x3be256+_0x1c041d];
_0x307e35&&this['tiles']['drawTile'](_0x3be256*this['tilesize']-_0x1b335f,_0x5b7ea0*this['tilesize']-_0x578365,_0x307e35-0x1,this['tilesize']);

}ig['system']['context']=_0x364468;
return _0x2de7c3;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x49464f=ig['system']['getDrawPos'](this['scroll']['x']),_0x1b8223=ig['system']['getDrawPos'](this['scroll']['y']);
this['repeat']&&(_0x49464f%=this['width']*this['tilesize']*ig['system']['scale'],_0x1b8223%=this['height']*this['tilesize']*ig['system']['scale']);
var _0x413a6c=Math['max'](Math['floor'](_0x49464f/this['chunkSize']),0x0),_0x4faa5d=Math['max'](Math['floor'](_0x1b8223/this['chunkSize']),0x0),_0x41d523=Math['ceil']((_0x49464f+ig['system']['realWidth'])/this['chunkSize']),_0x2415b8=Math['ceil']((_0x1b8223+ig['system']['realHeight'])/this['chunkSize']),_0x5bb517=this['preRenderedChunks'][0x0]['length'],_0x3e035d=this['preRenderedChunks']['length'];
this['repeat']||(_0x41d523=Math['min'](_0x41d523,_0x5bb517),_0x2415b8=Math['min'](_0x2415b8,_0x3e035d));
for(var _0x556a92=0x0;
_0x4faa5d<_0x2415b8;
_0x4faa5d++){
for(var _0x5d93dd=0x0,_0x3b6640=_0x413a6c;
_0x3b6640<_0x41d523;
_0x3b6640++){
var _0x3b23d8=this['preRenderedChunks'][_0x4faa5d%_0x3e035d][_0x3b6640%_0x5bb517],_0x1dd2e0=-_0x49464f+_0x3b6640*this['chunkSize']-_0x5d93dd,_0x1248d0=-_0x1b8223+_0x4faa5d*this['chunkSize']-_0x556a92;
ig['system']['context']['drawImage'](_0x3b23d8,_0x1dd2e0,_0x1248d0);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x1dd2e0,_0x1248d0,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x3b23d8['width']<this['chunkSize']&&_0x1dd2e0+_0x3b23d8['width']<ig['system']['realWidth']&&(_0x5d93dd=this['chunkSize']-_0x3b23d8['width'],_0x41d523++);

}this['repeat']&&_0x3b23d8['height']<this['chunkSize']&&_0x1248d0+_0x3b23d8['height']<ig['system']['realHeight']&&(_0x556a92=this['chunkSize']-_0x3b23d8['height'],_0x2415b8++);

}
},'drawTiled':function(){
for(var _0x191d37=0x0,_0x57d4bb=null,_0x275e56=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2fe278=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x5c2db9=this['scroll']['x']%this['tilesize'],_0x944411=this['scroll']['y']%this['tilesize'],_0x1a3f39=-_0x5c2db9-this['tilesize'],_0x5c2db9=ig['system']['width']+this['tilesize']-_0x5c2db9,_0x320da2=ig['system']['height']+this['tilesize']-_0x944411,_0x1b3f4a=-0x1,_0x944411=-_0x944411-this['tilesize'];
_0x944411<_0x320da2;
_0x1b3f4a++,_0x944411+=this['tilesize']){
var _0x292d81=_0x1b3f4a+_0x2fe278;
if(_0x292d81>=this['height']||0x0>_0x292d81){
if(!this['repeat'])continue;
_0x292d81=0x0<_0x292d81?_0x292d81%this['height']:(_0x292d81+0x1)%this['height']+this['height']-0x1;

}for(var _0x4ebd78=-0x1,_0x46f862=_0x1a3f39;
_0x46f862<_0x5c2db9;
_0x4ebd78++,_0x46f862+=this['tilesize']){
_0x191d37=_0x4ebd78+_0x275e56;
if(_0x191d37>=this['width']||0x0>_0x191d37){
if(!this['repeat'])continue;
_0x191d37=0x0<_0x191d37?_0x191d37%this['width']:(_0x191d37+0x1)%this['width']+this['width']-0x1;

}if(_0x191d37=this['data'][_0x292d81][_0x191d37])(_0x57d4bb=this['anims'][_0x191d37-0x1])?_0x57d4bb['draw'](_0x46f862,_0x944411):this['tiles']['drawTile'](_0x46f862,_0x944411,_0x191d37-0x1,this['tilesize']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('impact.game')['requires']('impact.impact','impact.entity','impact.collision-map','impact.background-map')['defines'](function(){
ig['Game']=ig['Class']['extend']({
'clearColor':'#60efdb','gravity':0x0,'screen':{
'x':0x0,'y':0x0
},'_rscreen':{
'x':0x0,'y':0x0
},'entities':[],'namedEntities':{

},'collisionMap':ig['CollisionMap']['staticNoCollision'],'backgroundMaps':[],'backgroundAnims':{

},'autoSort':!0x1,'sortBy':null,'cellSize':0x40,'_deferredKill':[],'_levelToLoad':null,'_doSortEntities':!0x1,'entitiesInView':[],'staticInstantiate':function(){
this['sortBy']=this['sortBy']||ig['Game']['SORT']['Z_INDEX'];
ig['game']=this;
return null;

},'loadLevelWithoutEntities':function(_0x1a4e44){
this['screen']={
'x':0x0,'y':0x0
};
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(var _0x2f18d9=0x0;
_0x2f18d9<_0x1a4e44['layer']['length'];
_0x2f18d9++){
var _0x42acf3=_0x1a4e44['layer'][_0x2f18d9];
if('collision'==_0x42acf3['name'])this['collisionMap']=new ig['CollisionMap'](_0x42acf3['tilesize'],_0x42acf3['data']);
else{
var _0x5f52b7=new ig['BackgroundMap'](_0x42acf3['tilesize'],_0x42acf3['data'],_0x42acf3['tilesetName']);
_0x5f52b7['anims']=this['backgroundAnims'][_0x42acf3['tilesetName']]||{

};
_0x5f52b7['repeat']=_0x42acf3['repeat'];
_0x5f52b7['distance']=_0x42acf3['distance'];
_0x5f52b7['foreground']=!!_0x42acf3['foreground'];
_0x5f52b7['preRender']=!!_0x42acf3['preRender'];
_0x5f52b7['name']=_0x42acf3['name'];
this['backgroundMaps']['push'](_0x5f52b7);

}
}
},'loadLevel':function(_0x15d06f){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x51b0a5=0x0;
_0x51b0a5<_0x15d06f['entities']['length'];
_0x51b0a5++){
var _0x5a1794=_0x15d06f['entities'][_0x51b0a5];
this['spawnEntity'](_0x5a1794['type'],_0x5a1794['x'],_0x5a1794['y'],_0x5a1794['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x51b0a5=0x0;
_0x51b0a5<_0x15d06f['layer']['length'];
_0x51b0a5++)if(_0x5a1794=_0x15d06f['layer'][_0x51b0a5],'collision'==_0x5a1794['name'])this['collisionMap']=new ig['CollisionMap'](_0x5a1794['tilesize'],_0x5a1794['data']);
else{
var _0x308bbe=new ig['BackgroundMap'](_0x5a1794['tilesize'],_0x5a1794['data'],_0x5a1794['tilesetName']);
_0x308bbe['anims']=this['backgroundAnims'][_0x5a1794['tilesetName']]||{

};
_0x308bbe['repeat']=_0x5a1794['repeat'];
_0x308bbe['distance']=_0x5a1794['distance'];
_0x308bbe['foreground']=!!_0x5a1794['foreground'];
_0x308bbe['preRender']=!!_0x5a1794['preRender'];
_0x308bbe['name']=_0x5a1794['name'];
this['backgroundMaps']['push'](_0x308bbe);

}for(_0x51b0a5=0x0;
_0x51b0a5<this['entities']['length'];
_0x51b0a5++)this['entities'][_0x51b0a5]['ready']();

},'loadLevelDeferred':function(_0x2d66b0){
this['_levelToLoad']=_0x2d66b0;

},'getMapByName':function(_0x423c0a){
if('collision'==_0x423c0a)return this['collisionMap'];
for(var _0x65ff72=0x0;
_0x65ff72<this['backgroundMaps']['length'];
_0x65ff72++)if(this['backgroundMaps'][_0x65ff72]['name']==_0x423c0a)return this['backgroundMaps'][_0x65ff72];
return null;

},'getEntityByName':function(_0x26c9e6){
return this['namedEntities'][_0x26c9e6];

},'getEntitiesByType':function(_0x32370b){
_0x32370b='string'===typeof _0x32370b?ig['global'][_0x32370b]:_0x32370b;
for(var _0x4934f2=[],_0x58369d=0x0;
_0x58369d<this['entities']['length'];
_0x58369d++){
var _0x19a2ec=this['entities'][_0x58369d];
_0x19a2ec instanceof _0x32370b&&!_0x19a2ec['_killed']&&_0x4934f2['push'](_0x19a2ec);

}return _0x4934f2;

},'spawnEntity':function(_0x4908c5,_0x5a4733,_0x3991c6,_0x287e5a){
var _0x51e64e='string'===typeof _0x4908c5?ig['global'][_0x4908c5]:_0x4908c5;
if(!_0x51e64e)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x4908c5;
_0x4908c5=new _0x51e64e(_0x5a4733,_0x3991c6,_0x287e5a||{

});
this['entities']['push'](_0x4908c5);
_0x4908c5['name']&&(this['namedEntities'][_0x4908c5['name']]=_0x4908c5);
return _0x4908c5;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x2ac187){
_0x2ac187['name']&&delete this['namedEntities'][_0x2ac187['name']];
_0x2ac187['_killed']=!0x0;
_0x2ac187['type']=ig['Entity']['TYPE']['NONE'];
_0x2ac187['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x2ac187['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x2ac187);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
this['updateEntities']();
this['checkEntities']();
for(var _0x518d75=0x0;
_0x518d75<this['_deferredKill']['length'];
_0x518d75++)this['entities']['erase'](this['_deferredKill'][_0x518d75]);
this['_deferredKill']=[];
for(var _0x19fecc in this['backgroundAnims']){
var _0x518d75=this['backgroundAnims'][_0x19fecc],_0x5f25bc;
for(_0x5f25bc in _0x518d75)_0x518d75[_0x5f25bc]['update']();

}
},'updateEntities':function(){
for(;
0x0<this['entitiesInView']['length'];
)this['entitiesInView']['pop']();
for(var _0x32fe81=0x0;
_0x32fe81<this['entities']['length'];
_0x32fe81++){
var _0x9c81fe=this['entities'][_0x32fe81];
_0x9c81fe['inView']&&this['entitiesInView']['push'](_0x9c81fe);
_0x9c81fe['_killed']||_0x9c81fe['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
ig['system']['canvasTranslateX']=(ig['responsive']['width']-ig['responsive']['originalWidth'])/0x2;
ig['system']['canvasTranslateY']=ig['responsive']['height']-ig['responsive']['originalHeight'];
ig['system']['context']['translate'](ig['system']['canvasTranslateX'],ig['system']['canvasTranslateY']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x66a1f9;
for(_0x66a1f9=0x0;
_0x66a1f9<this['backgroundMaps']['length'];
_0x66a1f9++){
var _0x234895=this['backgroundMaps'][_0x66a1f9];
if(_0x234895['foreground'])break;
_0x234895['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x234895['draw']();

}this['drawEntities']();
for(_0x66a1f9;
_0x66a1f9<this['backgroundMaps']['length'];
_0x66a1f9++)_0x234895=this['backgroundMaps'][_0x66a1f9],_0x234895['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x234895['draw']();

},'drawEntities':function(){
for(var _0x3aa08b=0x0;
_0x3aa08b<this['entitiesInView']['length'];
_0x3aa08b++)this['entitiesInView'][_0x3aa08b]['draw']();

},'checkEntities':function(){
for(var _0x2d3b89={

},_0x40c742=0x0;
_0x40c742<this['entities']['length'];
_0x40c742++){
var _0x3a75e5=this['entities'][_0x40c742];
if(!(_0x3a75e5['type']==ig['Entity']['TYPE']['NONE']&&_0x3a75e5['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3a75e5['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x4b1b50={

},_0x21a1bd=Math['floor'](_0x3a75e5['pos']['y']/this['cellSize']),_0x493b39=Math['floor']((_0x3a75e5['pos']['x']+_0x3a75e5['size']['x'])/this['cellSize'])+0x1,_0x2f02df=Math['floor']((_0x3a75e5['pos']['y']+_0x3a75e5['size']['y'])/this['cellSize'])+0x1,_0x4d5a3f=Math['floor'](_0x3a75e5['pos']['x']/this['cellSize']);
_0x4d5a3f<_0x493b39;
_0x4d5a3f++)for(var _0x2ea222=_0x21a1bd;
_0x2ea222<_0x2f02df;
_0x2ea222++)if(_0x2d3b89[_0x4d5a3f])if(_0x2d3b89[_0x4d5a3f][_0x2ea222]){
for(var _0x52f2b4=_0x2d3b89[_0x4d5a3f][_0x2ea222],_0x75f50d=0x0;
_0x75f50d<_0x52f2b4['length'];
_0x75f50d++)_0x3a75e5['touches'](_0x52f2b4[_0x75f50d])&&!_0x4b1b50[_0x52f2b4[_0x75f50d]['id']]&&(_0x4b1b50[_0x52f2b4[_0x75f50d]['id']]=!0x0,ig['Entity']['checkPair'](_0x3a75e5,_0x52f2b4[_0x75f50d]));
_0x52f2b4['push'](_0x3a75e5);

}else _0x2d3b89[_0x4d5a3f][_0x2ea222]=[_0x3a75e5];
else _0x2d3b89[_0x4d5a3f]={

},_0x2d3b89[_0x4d5a3f][_0x2ea222]=[_0x3a75e5];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x827d0e,_0x223506){
return _0x827d0e['zIndex']-_0x223506['zIndex'];

},'POS_X':function(_0xf29f34,_0x698ce5){
return _0xf29f34['pos']['x']+_0xf29f34['size']['x']-(_0x698ce5['pos']['x']+_0x698ce5['size']['x']);

},'POS_Y':function(_0x4bd27f,_0x11c71f){
return _0x4bd27f['pos']['y']+_0x4bd27f['size']['y']-(_0x11c71f['pos']['y']+_0x11c71f['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'desktopCoverDIVID':'play-desktop','splash':new ig['Image']('media/graphics/menu/menu-bg.png'),'title':new ig['Image']('media/graphics/menu/gametitle.png'),'init':function(_0x365b13,_0x4cfbc6){
this['parent'](_0x365b13,_0x4cfbc6);
ig['ua']['mobile']&&_SETTINGS['Ad']['Mobile']['Preroll']['Enabled']&&MobileAdInGamePreroll['Initialize']();
$('#top')['show']();
sizeHandler();

},'end':function(){
this['parent']();
this['tapToStartDiv']();
this['_drawStatus']=0x1;
this['draw']();
drawCallback=this['draw']['bind'](this);

},'setupCustomAnimation':function(){
this['customAnim']=new ig['Animation'](this['customAnim'],0.05,[0x0,0x1,0x2,0x3,0x4,0x5]);
this['customAnim']['currentFrame']=0x0;
ig['loadingScreen']=this;
ig['loadingScreen']['animationTimer']=window['setInterval']('ig.loadingScreen.animate()',0x64);

},'animate':function(){
this['customAnim']['currentFrame']<this['customAnim']['sequence']['length']?this['customAnim']['currentFrame']++:this['customAnim']['currentFrame']=0x0;
this['customAnim']['gotoFrame'](this['customAnim']['currentFrame']);

},'draw':function(){
ig['system']['clear']('#60efdb');
ig['system']['canvasTranslateX']=(ig['responsive']['width']-ig['responsive']['originalWidth'])/0x2;
ig['system']['canvasTranslateY']=ig['responsive']['height']-ig['responsive']['originalHeight'];
ig['system']['context']['translate'](ig['system']['canvasTranslateX'],ig['system']['canvasTranslateY']);
ig['system']['context']['save']();
ig['system']['context']['fillText']('test',-0x32,-0x32);
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
this['splash']['draw'](-0x1fe,0x0);
this['title']['draw'](0x24,0x14-0.5*(ig['responsive']['height']-ig['responsive']['originalHeight']));
var _0x5a6554=Math['ceil'](0x64*this['_drawStatus'])+'%';
if(0x1==this['_drawStatus']||0x1==this['status'])_0x5a6554='TAP\x20TO\x20START';
ig['system']['context']['font']='bold\x2050px\x20kanit';
ig['system']['context']['lineWidth']=0x5;
ig['system']['context']['textAlign']='center';
ig['system']['context']['strokeStyle']='#004C72';
ig['system']['context']['strokeText'](_0x5a6554,0xf0,0x244);
ig['system']['context']['restore']();
ig['system']['context']['save']();
ig['system']['context']['fillStyle']='#FFFFFF';
ig['system']['context']['font']='bold\x2050px\x20kanit';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_0x5a6554,0xf0,0x244);
ig['system']['context']['restore']();

},'tapToStartDiv':function(_0x2ee4ed){
this['desktopCoverDIV']=document['getElementById'](this['desktopCoverDIVID']);
if(!this['desktopCoverDIV']){
this['desktopCoverDIV']=document['createElement']('div');
this['desktopCoverDIV']['id']=this['desktopCoverDIVID'];
this['desktopCoverDIV']['setAttribute']('class','play');
this['desktopCoverDIV']['setAttribute']('style','position:\x20absolute;
\x20display:\x20block;
\x20z-index:\x20999999;
\x20background-color:\x20rgba(23,\x2032,\x2053,\x200);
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
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['desktopCoverDIVID']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['desktopCoverDIVID']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x372700){
console['log'](_0x372700);

}this['desktopCoverDIV']['addEventListener']('click',function(){
try{
'undefined'!==typeof ig['soundHandler']?('undefined'!==typeof ig['soundHandler']['bgmPlayer']?'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']&&'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']():(ig['soundHandler']=null,ig['soundHandler']='undefined'!==typeof ig['soundList']?new ig['SoundHandler'](ig['soundList']):new ig['SoundHandler']()),'undefined'!==typeof ig['soundHandler']['sfxPlayer']?'function'===typeof ig['soundHandler']['sfxPlayer']['play']&&ig['soundHandler']['sfxPlayer']['play']('staticSound'):'undefined'!==typeof ig['soundHandler']['staticSound']?'function'===typeof ig['soundHandler']['staticSound']['play']&&ig['soundHandler']['staticSound']['play']():'function'===typeof ig['soundHandler']['playSound']&&ig['soundHandler']['playSound']('staticSound')):'undefined'!==typeof Howl?(ig['global']['staticSound']=new Howl({
'src':['media/audio/play/static.ogg','media/audio/play/static.mp3']
}),ig['global']['staticSound']['play']()):'undefined'!==typeof createjs&&'undefined'!==typeof createjs['Sound']&&'function'===typeof createjs['Sound']['play']&&createjs['Sound']['play']('opening');

}catch(_0x50f6f8){
console['log'](_0x50f6f8);

}this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x2ee4ed&&_0x2ee4ed();
ig['system']['setGame'](MyGame);
drawCallback=null;

});

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0xe978f2){
for(var _0x53b3a5=0x0;
_0x53b3a5<this['length'];
++_0x53b3a5)if(this[_0x53b3a5]===_0xe978f2)return _0x53b3a5;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x577402=[],_0x285da6=0x0;
_0x285da6<this['tweens']['length'];
_0x285da6++)this['tweens'][_0x285da6]['update'](),this['tweens'][_0x285da6]['complete']||_0x577402['push'](this['tweens'][_0x285da6]);
this['tweens']=_0x577402;

}
};
ig['Entity']['prototype']['tween']=function(_0x26c622,_0x22eb5a,_0xc2f844){
_0x26c622=new ig['Tween'](this,_0x26c622,_0x22eb5a,_0xc2f844);
this['tweens']['push'](_0x26c622);
return _0x26c622;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x11da26=0x0;
_0x11da26<this['tweens']['length'];
_0x11da26++)this['tweens'][_0x11da26]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x36b044=0x0;
_0x36b044<this['tweens']['length'];
_0x36b044++)this['tweens'][_0x36b044]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x4180ad){
for(var _0x4604e3=0x0;
_0x4604e3<this['tweens']['length'];
_0x4604e3++)this['tweens'][_0x4604e3]['stop'](_0x4180ad);

};
ig['Tween']=function(_0x2618ca,_0x537bd1,_0x195a7c,_0x4b3049){
var _0x589b83={

},_0x167a61={

},_0x2b2b40={

},_0x17316c=0x0,_0x2c0db0=!0x1,_0x3396ba=!0x1,_0x1bb885=!0x1;
this['duration']=_0x195a7c;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x4b3049);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x140ea1){
_0x1bb885=_0x140ea1;

};
this['initEnd']=function(_0x76156f,_0x482985,_0x1125ea){
if('object'!==typeof _0x482985[_0x76156f])_0x1125ea[_0x76156f]=_0x482985[_0x76156f];
else for(subprop in _0x482985[_0x76156f])_0x1125ea[_0x76156f]||(_0x1125ea[_0x76156f]={

}),this['initEnd'](subprop,_0x482985[_0x76156f],_0x1125ea[_0x76156f]);

};
this['initStart']=function(_0x5130ad,_0x22326a,_0x527c7c,_0x547305){
if('object'!==typeof _0x527c7c[_0x5130ad])'undefined'!==typeof _0x22326a[_0x5130ad]&&(_0x547305[_0x5130ad]=_0x527c7c[_0x5130ad]);
else for(subprop in _0x527c7c[_0x5130ad])_0x547305[_0x5130ad]||(_0x547305[_0x5130ad]={

}),'undefined'!==typeof _0x22326a[_0x5130ad]&&this['initStart'](subprop,_0x22326a[_0x5130ad],_0x527c7c[_0x5130ad],_0x547305[_0x5130ad]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x17316c=0x0;
-0x1==_0x2618ca['tweens']['indexOf'](this)&&_0x2618ca['tweens']['push'](this);
_0x3396ba=!0x0;
_0x2c0db0=new ig['Timer']();
for(var _0x2ef43a in _0x537bd1)this['initEnd'](_0x2ef43a,_0x537bd1,_0x167a61);
for(_0x2ef43a in _0x167a61)this['initStart'](_0x2ef43a,_0x167a61,_0x2618ca,_0x589b83),this['initDelta'](_0x2ef43a,_0x2b2b40,_0x2618ca,_0x167a61);

};
this['initDelta']=function(_0x3aa038,_0x526312,_0x1d22b1,_0x491077){
if('object'!==typeof _0x491077[_0x3aa038])_0x526312[_0x3aa038]=_0x491077[_0x3aa038]-_0x1d22b1[_0x3aa038];
else for(subprop in _0x491077[_0x3aa038])_0x526312[_0x3aa038]||(_0x526312[_0x3aa038]={

}),this['initDelta'](subprop,_0x526312[_0x3aa038],_0x1d22b1[_0x3aa038],_0x491077[_0x3aa038]);

};
this['propUpdate']=function(_0x316d85,_0x2721b1,_0x40f6de,_0x381199,_0x55f241){
if('object'!==typeof _0x40f6de[_0x316d85])_0x2721b1[_0x316d85]='undefined'!=typeof _0x40f6de[_0x316d85]?_0x40f6de[_0x316d85]+_0x381199[_0x316d85]*_0x55f241:_0x2721b1[_0x316d85];
else for(subprop in _0x40f6de[_0x316d85])this['propUpdate'](subprop,_0x2721b1[_0x316d85],_0x40f6de[_0x316d85],_0x381199[_0x316d85],_0x55f241);

};
this['propSet']=function(_0x4a7ebf,_0x46df2e,_0x2a6d9d){
if('object'!==typeof _0x46df2e[_0x4a7ebf])_0x2a6d9d[_0x4a7ebf]=_0x46df2e[_0x4a7ebf];
else for(subprop in _0x46df2e[_0x4a7ebf])_0x2a6d9d[_0x4a7ebf]||(_0x2a6d9d[_0x4a7ebf]={

}),this['propSet'](subprop,_0x46df2e[_0x4a7ebf],_0x2a6d9d[_0x4a7ebf]);

};
this['update']=function(){
if(!_0x3396ba)return!0x1;
if(this['delay']){
if(_0x2c0db0['delta']()<this['delay'])return;
this['delay']=0x0;
_0x2c0db0['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x1ceda0=(_0x2c0db0['delta']()+_0x17316c)/this['duration'],_0x1ceda0=0x1<_0x1ceda0?0x1:_0x1ceda0,_0x3cd753=this['easing'](_0x1ceda0);
for(property in _0x2b2b40)this['propUpdate'](property,_0x2618ca,_0x589b83,_0x2b2b40,_0x3cd753);
if(0x1<=_0x1ceda0){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x1bb885&&_0x1bb885['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x589b83)this['propSet'](property,_0x589b83,_0x2618ca);
_0x17316c=0x0;
_0x2c0db0['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x1ceda0={

};
_0x3cd753={

};
ig['merge'](_0x1ceda0,_0x167a61);
ig['merge'](_0x3cd753,_0x589b83);
ig['merge'](_0x589b83,_0x1ceda0);
ig['merge'](_0x167a61,_0x3cd753);
for(property in _0x167a61)this['initDelta'](property,_0x2b2b40,_0x2618ca,_0x167a61);
_0x17316c=0x0;
_0x2c0db0['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x17316c+=_0x2c0db0['delta']();

};
this['resume']=function(){
this['paused']=!0x1;
_0x2c0db0['reset']();

};
this['stop']=function(_0x24d7e3){
_0x24d7e3&&(this['loop']=this['complete']=this['paused']=!0x1,_0x17316c+=_0x195a7c,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x5688c5){
return _0x5688c5;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x2577f6){
return _0x2577f6*_0x2577f6;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x27ca02){
return-_0x27ca02*(_0x27ca02-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x2f56cf){
return 0x1>(_0x2f56cf*=0x2)?0.5*_0x2f56cf*_0x2f56cf:-0.5*(--_0x2f56cf*(_0x2f56cf-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x440608){
return _0x440608*_0x440608*_0x440608;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x2e6b7f){
return--_0x2e6b7f*_0x2e6b7f*_0x2e6b7f+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x4a2964){
return 0x1>(_0x4a2964*=0x2)?0.5*_0x4a2964*_0x4a2964*_0x4a2964:0.5*((_0x4a2964-=0x2)*_0x4a2964*_0x4a2964+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0xef2552){
return _0xef2552*_0xef2552*_0xef2552*_0xef2552;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x59e401){
return-(--_0x59e401*_0x59e401*_0x59e401*_0x59e401-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x12ec12){
return 0x1>(_0x12ec12*=0x2)?0.5*_0x12ec12*_0x12ec12*_0x12ec12*_0x12ec12:-0.5*((_0x12ec12-=0x2)*_0x12ec12*_0x12ec12*_0x12ec12-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x3c6b92){
return _0x3c6b92*_0x3c6b92*_0x3c6b92*_0x3c6b92*_0x3c6b92;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x33a571){
return(_0x33a571-=0x1)*_0x33a571*_0x33a571*_0x33a571*_0x33a571+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x3a6412){
return 0x1>(_0x3a6412*=0x2)?0.5*_0x3a6412*_0x3a6412*_0x3a6412*_0x3a6412*_0x3a6412:0.5*((_0x3a6412-=0x2)*_0x3a6412*_0x3a6412*_0x3a6412*_0x3a6412+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x200ae4){
return-Math['cos'](_0x200ae4*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0xb7f950){
return Math['sin'](_0xb7f950*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x415f04){
return-0.5*(Math['cos'](Math['PI']*_0x415f04)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0xcb1de6){
return 0x0==_0xcb1de6?0x0:Math['pow'](0x2,0xa*(_0xcb1de6-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x4ec00a){
return 0x1==_0x4ec00a?0x1:-Math['pow'](0x2,-0xa*_0x4ec00a)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x2e3640){
return 0x0==_0x2e3640?0x0:0x1==_0x2e3640?0x1:0x1>(_0x2e3640*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2e3640-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2e3640-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x31950e){
return-(Math['sqrt'](0x1-_0x31950e*_0x31950e)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x19df99){
return Math['sqrt'](0x1- --_0x19df99*_0x19df99);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x10e725){
return 0x1>(_0x10e725/=0.5)?-0.5*(Math['sqrt'](0x1-_0x10e725*_0x10e725)-0x1):0.5*(Math['sqrt'](0x1-(_0x10e725-=0x2)*_0x10e725)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x2989fc){
var _0x52da3a,_0x2ea18d=0.1,_0x20f1ce=0.4;
if(0x0==_0x2989fc)return 0x0;
if(0x1==_0x2989fc)return 0x1;
_0x20f1ce||(_0x20f1ce=0.3);
!_0x2ea18d||0x1>_0x2ea18d?(_0x2ea18d=0x1,_0x52da3a=_0x20f1ce/0x4):_0x52da3a=_0x20f1ce/(0x2*Math['PI'])*Math['asin'](0x1/_0x2ea18d);
return-(_0x2ea18d*Math['pow'](0x2,0xa*(_0x2989fc-=0x1))*Math['sin'](0x2*(_0x2989fc-_0x52da3a)*Math['PI']/_0x20f1ce));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x98a547){
var _0xc43f22,_0x1614ee=0.1,_0x581a1d=0.4;
if(0x0==_0x98a547)return 0x0;
if(0x1==_0x98a547)return 0x1;
_0x581a1d||(_0x581a1d=0.3);
!_0x1614ee||0x1>_0x1614ee?(_0x1614ee=0x1,_0xc43f22=_0x581a1d/0x4):_0xc43f22=_0x581a1d/(0x2*Math['PI'])*Math['asin'](0x1/_0x1614ee);
return _0x1614ee*Math['pow'](0x2,-0xa*_0x98a547)*Math['sin'](0x2*(_0x98a547-_0xc43f22)*Math['PI']/_0x581a1d)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x46b135){
var _0x3a1821,_0xb934d6=0.1,_0x4bf77c=0.4;
if(0x0==_0x46b135)return 0x0;
if(0x1==_0x46b135)return 0x1;
_0x4bf77c||(_0x4bf77c=0.3);
!_0xb934d6||0x1>_0xb934d6?(_0xb934d6=0x1,_0x3a1821=_0x4bf77c/0x4):_0x3a1821=_0x4bf77c/(0x2*Math['PI'])*Math['asin'](0x1/_0xb934d6);
return 0x1>(_0x46b135*=0x2)?-0.5*_0xb934d6*Math['pow'](0x2,0xa*(_0x46b135-=0x1))*Math['sin'](0x2*(_0x46b135-_0x3a1821)*Math['PI']/_0x4bf77c):0.5*_0xb934d6*Math['pow'](0x2,-0xa*(_0x46b135-=0x1))*Math['sin'](0x2*(_0x46b135-_0x3a1821)*Math['PI']/_0x4bf77c)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x275479){
return _0x275479*_0x275479*(2.70158*_0x275479-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x28fa14){
return(_0x28fa14-=0x1)*_0x28fa14*(2.70158*_0x28fa14+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x16c3a5){
return 0x1>(_0x16c3a5*=0x2)?0.5*_0x16c3a5*_0x16c3a5*(3.5949095*_0x16c3a5-2.5949095):0.5*((_0x16c3a5-=0x2)*_0x16c3a5*(3.5949095*_0x16c3a5+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x953b7){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x953b7);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x26ae1f){
return(_0x26ae1f/=0x1)<0x1/2.75?7.5625*_0x26ae1f*_0x26ae1f:_0x26ae1f<0x2/2.75?7.5625*(_0x26ae1f-=1.5/2.75)*_0x26ae1f+0.75:_0x26ae1f<2.5/2.75?7.5625*(_0x26ae1f-=2.25/2.75)*_0x26ae1f+0.9375:7.5625*(_0x26ae1f-=2.625/2.75)*_0x26ae1f+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x3c3811){
return 0.5>_0x3c3811?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x3c3811):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x3c3811-0x1)+0.5;

};

});
ig['baked']=!0x0;
ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x190f8c=getQueryVariable('webview');
if(_0x190f8c)switch(_0x190f8c){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x190f8c=getQueryVariable('debug'))switch(_0x190f8c){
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
'resources':['media/audio/city1.mp3','media/audio/city1.ogg'],'autoplay':!0x1,'spritemap':{
'music':{
'start':0x0,'end':31.93,'loop':!0x0
}
}
});

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x2cc1e7,_0x42fece){
this['game']=_0x2cc1e7;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x42fece);

},'loadLevel':function(_0x4651e1){
for(key in dynamicClickableEntityDivs)ig['game']['hideOverlay']([key]);
this['currentLevel']=_0x4651e1;
this['game']['loadLevel'](this['levels'][_0x4651e1]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x1877bb){
this['currentLevel']=_0x1877bb;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x1877bb]);
return!0x0;

},'append':function(_0x2f97e5){
newLevels=[];
return'object'===typeof _0x2f97e5?(_0x2f97e5['constructor']===[]['constructor']?newLevels=_0x2f97e5:newLevels[0x0]=_0x2f97e5,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x3f1d92){
var _0xa44188=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x3f1d92&&(_0xa44188=i);
return 0x0<=_0xa44188?this['loadLevel'](_0xa44188):!0x1;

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

},'isSet':function(_0x5ea8d0){
return null!==this['get'](_0x5ea8d0);

},'initUnset':function(_0x9ca9fd,_0x4e087f){
null===this['get'](_0x9ca9fd)&&this['set'](_0x9ca9fd,_0x4e087f);

},'get':function(_0x502973){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x502973));

}catch(_0x2d69ef){
return window['localStorage']['getItem'](_0x502973);

}
},'getInt':function(_0x3775d2){
return~~this['get'](_0x3775d2);

},'getFloat':function(_0x415671){
return parseFloat(this['get'](_0x415671));

},'getBool':function(_0x58f51e){
return!!this['get'](_0x58f51e);

},'key':function(_0x29d13e){
return this['isCapable']()?window['localStorage']['key'](_0x29d13e):null;

},'set':function(_0x52cb2f,_0x58ccc5){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x52cb2f,JSON['stringify'](_0x58ccc5));

}catch(_0x52f23f){
console['log'](_0x52f23f);

}
},'setHighest':function(_0x5d0f40,_0x32fde3){
_0x32fde3>this['getFloat'](_0x5d0f40)&&this['set'](_0x5d0f40,_0x32fde3);

},'remove':function(_0x88f9f1){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x88f9f1);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x2cdc15,_0x4cedc6){
this['x']=_0x2cdc15||0x0;
this['y']=_0x4cedc6||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0xf2fd1c){
typeof _0xf2fd1c===this['valType']&&(this['y']=_0xf2fd1c);
return this['y'];

},'col':function(_0x355c28){
typeof _0x355c28===this['valType']&&(this['x']=_0x355c28);
return this['x'];

},'add':function(_0x47bdd8){
_0x47bdd8 instanceof Vector2?(this['x']+=_0x47bdd8['x'],this['y']+=_0x47bdd8['y']):(this['x']+=_0x47bdd8,this['y']+=_0x47bdd8);
return this;

},'sub':function(_0x2426d9){
_0x2426d9 instanceof Vector2?(this['x']-=_0x2426d9['x'],this['y']-=_0x2426d9['y']):(this['x']-=_0x2426d9,this['y']-=_0x2426d9);
return this;

},'mul':function(_0x5ceb8c){
_0x5ceb8c instanceof Vector2?(this['x']*=_0x5ceb8c['x'],this['y']*=_0x5ceb8c['y']):(this['x']*=_0x5ceb8c,this['y']*=_0x5ceb8c);
return this;

},'div':function(_0x558984){
_0x558984 instanceof Vector2?(0x0!=_0x558984['x']&&(this['x']/=_0x558984['x']),0x0!=_0x558984['y']&&(this['y']/=_0x558984['y'])):0x0!=_0x558984&&(this['x']/=_0x558984,this['y']/=_0x558984);
return this;

},'equals':function(_0x3ed989){
return this['x']==_0x3ed989['x']&&this['y']==_0x3ed989['y'];

},'dot':function(_0x3478c8){
return this['x']*_0x3478c8['x']+this['y']*_0x3478c8['y'];

},'cross':function(_0x4c2471){
return this['x']*_0x4c2471['y']-this['y']*_0x4c2471['x'];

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

},'angleTo':function(_0x4da3c8){
return Math['acos'](this['dot'](_0x4da3c8)/(this['length']()*_0x4da3c8['length']()));

},'toArray':function(_0x2b2a4c){
return[this['x'],this['y']]['slice'](0x0,_0x2b2a4c||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x2f4233,_0x16cc46){
this['x']=_0x2f4233;
this['y']=_0x16cc46;
return this;

},'unit':function(){
var _0x47d420=this['length']();
if(0x0<_0x47d420)return new Vector2(this['x']/_0x47d420,this['y']/_0x47d420);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x28a073=this['x'];
this['x']=-this['y'];
this['y']=_0x28a073;
return this;

},'turnLeft':function(){
var _0x330de3=this['x'];
this['x']=this['y'];
this['y']=-_0x330de3;
return this;

},'rotate':function(_0x727a78){
var _0x4016db=this['clone']();
this['x']=_0x4016db['x']*Math['cos'](_0x727a78)-_0x4016db['y']*Math['sin'](_0x727a78);
this['y']=_0x4016db['x']*Math['sin'](_0x727a78)+_0x4016db['y']*Math['cos'](_0x727a78);
return this;

}
};
Vector2['negative']=function(_0x2185fe){
return new Vector2(-_0x2185fe['x'],-_0x2185fe['y']);

};
Vector2['add']=function(_0x59a1f4,_0x3f30de){
return _0x3f30de instanceof Vector2?new Vector2(_0x59a1f4['x']+_0x3f30de['x'],_0x59a1f4['y']+_0x3f30de['y']):new Vector2(_0x59a1f4['x']+v,_0x59a1f4['y']+v);

};
Vector2['subtract']=function(_0x1232f7,_0x37b3db){
return _0x37b3db instanceof Vector2?new Vector2(_0x1232f7['x']-_0x37b3db['x'],_0x1232f7['y']-_0x37b3db['y']):new Vector2(_0x1232f7['x']-v,_0x1232f7['y']-v);

};
Vector2['multiply']=function(_0x5aa169,_0x564135){
return _0x564135 instanceof Vector2?new Vector2(_0x5aa169['x']*_0x564135['x'],_0x5aa169['y']*_0x564135['y']):new Vector2(_0x5aa169['x']*v,_0x5aa169['y']*v);

};
Vector2['divide']=function(_0x160fd0,_0x3f2b43){
return _0x3f2b43 instanceof Vector2?new Vector2(_0x160fd0['x']/_0x3f2b43['x'],_0x160fd0['y']/_0x3f2b43['y']):new Vector2(_0x160fd0['x']/v,_0x160fd0['y']/v);

};
Vector2['equals']=function(_0x33724b,_0x2e0453){
return _0x33724b['x']==_0x2e0453['x']&&_0x33724b['y']==_0x2e0453['y'];

};
Vector2['dot']=function(_0x199f0b,_0x26d72c){
return _0x199f0b['x']*_0x26d72c['x']+_0x199f0b['y']*_0x26d72c['y'];

};
Vector2['cross']=function(_0x48df5e,_0x26587f){
return _0x48df5e['x']*_0x26587f['y']-_0x48df5e['y']*_0x26587f['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x0,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x280,0x1e0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x1e0,0x280)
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
},'init':function(_0xf64481){
this['domHandler']=_0xf64481;
if('undefined'===typeof _0xf64481)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x58e60a=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x58e60a['x'],this['mobile']['actualSize']['y']/_0x58e60a['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x263ac6=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x263ac6=_0x263ac6['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x58e60a['x']*_0x263ac6;
this['mobile']['actualSize']['y']=_0x58e60a['y']*_0x263ac6;
this['scaleRatioMultiplier']['x']=_0x263ac6;
this['scaleRatioMultiplier']['y']=_0x263ac6;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x58e60a=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x58e60a['x'],this['desktop']['actualSize']['y']/_0x58e60a['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x263ac6=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x263ac6=_0x263ac6['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x58e60a['x']*_0x263ac6,this['desktop']['actualSize']['y']=_0x58e60a['y']*_0x263ac6,this['scaleRatioMultiplier']['x']=_0x263ac6,this['scaleRatioMultiplier']['y']=_0x263ac6);

},'resizeLayers':function(){
for(var _0x3e2e71=0x0;
_0x3e2e71<this['coreDivsToResize']['length'];
_0x3e2e71++){
var _0x140109=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x3e2e71]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x248969=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x2a8d19=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x248969&&(_0x248969=0x0);
0x0>_0x2a8d19&&(_0x2a8d19=0x0);
ig['domHandler']['resizeOffset'](_0x140109,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x248969,_0x2a8d19);
var _0x1feb66=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x140109,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x1feb66=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x248969=Math['min'](_0x1feb66['x'],_0x1feb66['y']),_0x1feb66=this['mobile']['actualResolution']['y']*_0x248969,_0x10b4fa=this['mobile']['actualResolution']['x']*_0x248969,_0x248969=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x1feb66/0x2),_0x2a8d19=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x10b4fa/0x2);
0x0>_0x248969&&(_0x248969=0x0);
0x0>_0x2a8d19&&(_0x2a8d19=0x0);
ig['domHandler']['resizeOffset'](_0x140109,Math['floor'](_0x1feb66),Math['floor'](_0x10b4fa),_0x248969,_0x2a8d19);

}
}else ig['domHandler']['resize'](_0x140109,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x140109,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x248969=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x2a8d19=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x248969&&(_0x248969=0x0),0x0>_0x2a8d19&&(_0x2a8d19=0x0),ig['domHandler']['resizeOffset'](_0x140109,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x248969,_0x2a8d19));

}for(var _0x95baef in this['adsToResize'])_0x3e2e71=ig['domHandler']['getElementById']('#'+_0x95baef),_0x140109=ig['domHandler']['getElementById']('#'+_0x95baef+'-Box'),_0x1feb66=(window['innerWidth']-this['adsToResize'][_0x95baef]['box-width'])/0x2+'px',_0x248969=(window['innerHeight']-this['adsToResize'][_0x95baef]['box-height'])/0x2+'px',_0x3e2e71&&ig['domHandler']['css'](_0x3e2e71,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x140109&&ig['domHandler']['css'](_0x140109,{
'left':_0x1feb66,'top':_0x248969
});
_0x3e2e71=ig['domHandler']['getElementById']('#canvas');
_0x140109=ig['domHandler']['getOffsets'](_0x3e2e71);
_0x3e2e71=_0x140109['left'];
_0x140109=_0x140109['top'];
_0x1feb66=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x95baef in this['dynamicClickableEntityDivs']){
_0x248969=ig['domHandler']['getElementById']('#'+_0x95baef);
if(ig['ua']['mobile']){
var _0x10b4fa=this['dynamicClickableEntityDivs'][_0x95baef]['entity_pos_x'],_0x22e1a2=this['dynamicClickableEntityDivs'][_0x95baef]['entity_pos_y'],_0x1cf9d7=this['dynamicClickableEntityDivs'][_0x95baef]['width'],_0x2a8d19=this['dynamicClickableEntityDivs'][_0x95baef]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x10b4fa=Math['floor'](_0x3e2e71+_0x10b4fa*this['scaleRatioMultiplier']['x'])+'px',_0x22e1a2=Math['floor'](_0x140109+_0x22e1a2*this['scaleRatioMultiplier']['y'])+'px',_0x1cf9d7=Math['floor'](_0x1cf9d7*this['scaleRatioMultiplier']['x'])+'px',_0x2a8d19=Math['floor'](_0x2a8d19*this['scaleRatioMultiplier']['y'])+'px'):(_0x10b4fa=Math['floor'](_0x10b4fa*this['sizeRatio']['x'])+'px',_0x22e1a2=Math['floor'](_0x22e1a2*this['sizeRatio']['y'])+'px',_0x1cf9d7=Math['floor'](_0x1cf9d7*this['sizeRatio']['x'])+'px',_0x2a8d19=Math['floor'](_0x2a8d19*this['sizeRatio']['y'])+'px');

}else _0x10b4fa=this['dynamicClickableEntityDivs'][_0x95baef]['entity_pos_x'],_0x22e1a2=this['dynamicClickableEntityDivs'][_0x95baef]['entity_pos_y'],_0x1cf9d7=this['dynamicClickableEntityDivs'][_0x95baef]['width'],_0x2a8d19=this['dynamicClickableEntityDivs'][_0x95baef]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x10b4fa=Math['floor'](_0x10b4fa*this['sizeRatio']['x'])+'px',_0x22e1a2=Math['floor'](_0x22e1a2*this['sizeRatio']['y'])+'px',_0x1cf9d7=Math['floor'](_0x1cf9d7*this['sizeRatio']['x'])+'px',_0x2a8d19=Math['floor'](_0x2a8d19*this['sizeRatio']['y'])+'px'):(_0x10b4fa=Math['floor'](_0x3e2e71+_0x10b4fa*this['scaleRatioMultiplier']['x'])+'px',_0x22e1a2=Math['floor'](_0x140109+_0x22e1a2*this['scaleRatioMultiplier']['y'])+'px',_0x1cf9d7=Math['floor'](_0x1cf9d7*this['scaleRatioMultiplier']['x'])+'px',_0x2a8d19=Math['floor'](_0x2a8d19*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x248969,{
'float':'left','position':'absolute','left':_0x10b4fa,'top':_0x22e1a2,'width':_0x1cf9d7,'height':_0x2a8d19,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x95baef]['font-size']&&ig['domHandler']['css'](_0x248969,{
'font-size':this['dynamicClickableEntityDivs'][_0x95baef]['font-size']*_0x1feb66+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x51132e in this['adsToResize']){
var _0x4dd16b=ig['domHandler']['getElementById']('#'+_0x51132e),_0x431dec=ig['domHandler']['getElementById']('#'+_0x51132e+'-Box'),_0x183abe=(window['innerWidth']-this['adsToResize'][_0x51132e]['box-width'])/0x2+'px',_0x31feb8=(window['innerHeight']-this['adsToResize'][_0x51132e]['box-height'])/0x2+'px';
_0x4dd16b&&ig['domHandler']['css'](_0x4dd16b,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x431dec&&ig['domHandler']['css'](_0x431dec,{
'left':_0x183abe,'top':_0x31feb8
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x15d0d5){
_0x15d0d5['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x8171cb){
_0x8171cb['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x24532c){
_0x24532c['preventDefault']();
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
document['ontouchmove']=function(_0x35784c){
window['scrollTo'](0x0,0x1);
_0x35784c['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x1e1da6=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x13a970='ontouchstart'in document['documentElement'];
if(_0x1e1da6&&_0x13a970){
var _0x36974a=_0x1e1da6=!0x1,_0xad8a14=0x0,_0x3b8934=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x1e1da6=!0x0);

}catch(_0x4e73b6){

}try{
if(_0x1e1da6)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xb02090){

}_0x1e1da6=document['head']||document['body'];
_0x13a970=document['createElement']('style');
_0x13a970['type']='text/css';
_0x13a970['styleSheet']?_0x13a970['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x13a970['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x1e1da6['appendChild'](_0x13a970);
try{
addEventListener('test',null,{
get 'passive'(){
_0x36974a=!0x0;

}
});

}catch(_0x2253c7){

}document['addEventListener']('touchstart',function(_0x42280e){
0x1===_0x42280e['touches']['length']&&(_0xad8a14=_0x42280e['touches'][0x0]['clientY'],_0x3b8934=0x0===window['pageYOffset']);

},!!_0x36974a&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x554596){
var _0x3e3ff2;
if(_0x3e3ff2=_0x3b8934){
_0x3b8934=!0x1;
_0x3e3ff2=_0x554596['touches'][0x0]['clientY'];
var _0x22d6e6=_0x3e3ff2-_0xad8a14;
_0x3e3ff2=(_0xad8a14=_0x3e3ff2,0x0<_0x22d6e6);

}if(_0x3e3ff2)return _0x554596['preventDefault']();

},!!_0x36974a&&{
'passive':!0x1
});

}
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

}catch(_0x2a0a6f){

}
},'requestFullscreen':function(){
var _0x43d59c=document['documentElement'];
_0x43d59c['requestFullscreen']?_0x43d59c['requestFullscreen']():_0x43d59c['webkitRequestFullscreen']?_0x43d59c['webkitRequestFullscreen']():_0x43d59c['mozRequestFullScreen']?_0x43d59c['mozRequestFullScreen']():_0x43d59c['msRequestFullscreen']?_0x43d59c['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x3c4e53){
var _0x51e86b=ig['Fullscreen']['divs'],_0x3912b2;
for(_0x3912b2 in _0x51e86b)_0x51e86b=ig['domHandler']['getElementById']('#'+_0x3912b2),ig['domHandler']['hide'](_0x51e86b);
return this['parent'](_0x3c4e53);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x2b3cbd=ig['Fullscreen']['divs'],_0x742dd8;
for(_0x742dd8 in _0x2b3cbd){
var _0x58b172=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x36eda2=ig['domHandler']['getElementById']('#'+_0x742dd8),_0x543cb4=_0x2b3cbd[_0x742dd8]['entity_pos_x'],_0xcef018=_0x2b3cbd[_0x742dd8]['entity_pos_y'],_0x397b70=_0x2b3cbd[_0x742dd8]['width'],_0x5af4e0=_0x2b3cbd[_0x742dd8]['height'],_0x3f6aaa=ig['domHandler']['getElementById']('#canvas'),_0x4cfa0d=ig['domHandler']['getOffsets'](_0x3f6aaa);
ig['ua']['mobile']?(_0x3f6aaa=_0x4cfa0d['left'],_0x4cfa0d=_0x4cfa0d['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x543cb4=Math['floor'](_0x3f6aaa+_0x543cb4*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xcef018=Math['floor'](_0x4cfa0d+_0xcef018*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x397b70=Math['floor'](_0x397b70*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5af4e0=Math['floor'](_0x5af4e0*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x543cb4=Math['floor'](_0x543cb4*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xcef018=Math['floor'](_0xcef018*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x397b70=Math['floor'](_0x397b70*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5af4e0=Math['floor'](_0x5af4e0*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x3f6aaa=_0x4cfa0d['left'],_0x4cfa0d=_0x4cfa0d['top'],_0x543cb4=Math['floor'](_0x3f6aaa+_0x543cb4*_0x58b172)+'px',_0xcef018=Math['floor'](_0x4cfa0d+_0xcef018*_0x58b172)+'px',_0x397b70=Math['floor'](_0x397b70*_0x58b172)+'px',_0x5af4e0=Math['floor'](_0x5af4e0*_0x58b172)+'px');
ig['domHandler']['css'](_0x36eda2,{
'float':'left','position':'absolute','left':_0x543cb4,'top':_0xcef018,'width':_0x397b70,'height':_0x5af4e0,'z-index':0x3
});
_0x2b3cbd[_0x742dd8]['font-size']&&ig['domHandler']['css'](_0x36eda2,{
'font-size':_0x2b3cbd[_0x742dd8]['font-size']*_0x58b172+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x359da7,_0x39cdb5,_0x50ec03){
this['parent'](_0x359da7,_0x39cdb5,_0x50ec03);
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
var _0x1131b5=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x1131b5?(ig['domHandler']['show'](_0x1131b5),ig['domHandler']['attr'](_0x1131b5,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x3ea87b,_0xf0cc2b){
_0x3ea87b=this['pos']['x'];
_0xf0cc2b=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x3ea87b&&this['prevPos']['y']===_0xf0cc2b)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x3ea87b,this['prevPos']['y']=_0xf0cc2b);

},'draw':function(){
if(this['isReady']){
var _0x5e9910=-ig['system']['canvasTranslateX']+0xa,_0xf7937=-ig['system']['canvasTranslateY']+0xa;
ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](_0x5e9910,_0xf7937):this['enterImage']['draw'](_0x5e9910,_0xf7937);
ig['system']['context']['rect'](_0x5e9910,_0xf7937,this['size']['x'],this['size']['y']);

}
},'createClickableOutboundLayer':function(){
var _0x276e84=this['identifier'],_0x3d2a06=this['invisImagePath'],_0x151240=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x151240,'id',_0x276e84);
ig['domHandler']['attr'](_0x151240,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x4e790d=ig['domHandler']['create']('a'),_0x3998a4=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3998a4,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x3998a4,'src',_0x3d2a06);
_0x3d2a06=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0xb0b640=ig['domHandler']['getElementById']('#canvas'),_0xb0b640=ig['domHandler']['getOffsets'](_0xb0b640),_0x12940f=_0xb0b640['left'],_0x48e564=_0xb0b640['top'];
console['log'](_0xb0b640['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xb0b640=Math['floor'](_0x12940f+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x48e564=Math['floor'](_0x48e564+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x12940f=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3d2a06=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xb0b640=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x48e564=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x12940f=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3d2a06=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0xb0b640=ig['domHandler']['getElementById']('#canvas'),_0xb0b640=ig['domHandler']['getOffsets'](_0xb0b640),_0x12940f=_0xb0b640['left'],_0x48e564=_0xb0b640['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xb0b640=Math['floor'](_0x12940f+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x48e564=Math['floor'](_0x48e564+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x12940f=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3d2a06=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xb0b640=Math['floor'](_0x12940f+this['pos']['x']*_0x3d2a06)+'px',_0x48e564=Math['floor'](_0x48e564+this['pos']['y']*_0x3d2a06)+'px',_0x12940f=Math['floor'](this['size']['x']*_0x3d2a06)+'px',_0x3d2a06=Math['floor'](this['size']['y']*_0x3d2a06)+'px');
ig['domHandler']['css'](_0x151240,{
'float':'left','position':'absolute','left':_0xb0b640,'top':_0x48e564,'width':_0x12940f,'height':_0x3d2a06,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x151240,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x4e790d,_0x3998a4);
ig['domHandler']['appendChild'](_0x151240,_0x4e790d);
ig['domHandler']['appendToBody'](_0x151240);
ig['Fullscreen']['divs'][_0x276e84]={

};
ig['Fullscreen']['divs'][_0x276e84]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x276e84]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x276e84]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x276e84]['entity_pos_y']=this['pos']['y'];

}
});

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
},'splash_320x480':new ig['AnimationSheet']('branding/splash_320x480.png',0x140,0xc8),'splash_480x640':new ig['AnimationSheet']('branding/splash_480x640.png',0x1e0,0xf0),'init':function(_0x6aae5e,_0x2fb4e4,_0x105b82){
this['parent'](_0x6aae5e,_0x2fb4e4,_0x105b82);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8,this['anims']['idle']=new ig['Animation'](this['splash_320x480'],0x0,[0x0],!0x0)):(this['size']['x']=0x1e0,this['size']['y']=0xf0,this['anims']['idle']=new ig['Animation'](this['splash_480x640'],0x0,[0x0],!0x0));
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x6aae5e=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x2fb4e4=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x6aae5e['chain'](_0x2fb4e4);
_0x6aae5e['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],!0x0);

},'doesClickableLayerExist':function(_0x48c1e1){
for(k in dynamicClickableEntityDivs)if(k==_0x48c1e1)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2896ca,_0x1d0cd9,_0x1f6383){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2896ca)?(ig['game']['showOverlay']([_0x2896ca]),$('#'+_0x2896ca)['find']('[href]')['attr']('href',_0x1d0cd9)):this['createClickableOutboundLayer'](_0x2896ca,_0x1d0cd9,'media/graphics/misc/invisible.png',_0x1f6383));

},'createClickableOutboundLayer':function(_0x33b2a8,_0x36c213,_0xcd2ab2,_0x43027f){
var _0x3d6eca=ig['$new']('div');
_0x3d6eca['id']=_0x33b2a8;
document['body']['appendChild'](_0x3d6eca);
$('#'+_0x3d6eca['id'])['css']('float','left');
$('#'+_0x3d6eca['id'])['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x2bf030=window['innerHeight']/mobileHeight,_0x28d02a=window['innerWidth']/mobileWidth;
$('#'+_0x3d6eca['id'])['css']('left',this['pos']['x']*_0x28d02a);
$('#'+_0x3d6eca['id'])['css']('top',this['pos']['y']*_0x2bf030);
$('#'+_0x3d6eca['id'])['css']('width',this['size']['x']*_0x28d02a);
$('#'+_0x3d6eca['id'])['css']('height',this['size']['y']*_0x2bf030);

}else _0x2bf030=w/0x2-destW/0x2,_0x28d02a=h/0x2-destH/0x2,console['log'](_0x2bf030,_0x28d02a),$('#'+_0x3d6eca['id'])['css']('left',_0x2bf030+this['pos']['x']*multiplier),$('#'+_0x3d6eca['id'])['css']('top',_0x28d02a+this['pos']['y']*multiplier),$('#'+_0x3d6eca['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x3d6eca['id'])['css']('height',this['size']['y']*multiplier);
_0x43027f?$('#'+_0x3d6eca['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x36c213+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xcd2ab2+'\x27></a>'):$('#'+_0x3d6eca['id'])['html']('<a\x20href=\x27'+_0x36c213+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xcd2ab2+'\x27></a>');
dynamicClickableEntityDivs[_0x33b2a8]={

};
dynamicClickableEntityDivs[_0x33b2a8]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x33b2a8]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x33b2a8]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x33b2a8]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['font']='12px\x20Arial';
0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1;
this['parent']();

}
});

});
this['END_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x1f010a,_0x1e625b,_0x5a9e6a){
this['parent'](_0x1f010a,_0x1e625b,_0x5a9e6a);
if(_0x5a9e6a)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x1f010a=_0x5a9e6a['div_layer_name'],console['log']('settings.centralize:',_0x5a9e6a['centralize']),_0x5a9e6a['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x1f010a='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x1f010a,'centralize':centralize
});

}catch(_0x41e0b4){
console['log'](_0x41e0b4);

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
},'zIndex':0x2711,'init':function(_0x1d7d0e,_0x739aab,_0x273492){
this['parent'](_0x1d7d0e,_0x739aab,_0x273492);
'undefined'==typeof wm&&(_SETTINGS['Branding']['Logo']['Enabled']?(this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],_0x273492&&_0x273492['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...'))):this['kill']());
this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];
_0x273492?(console['log']('branding\x20settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x1d7d0e=_0x273492['div_layer_name']):_0x1d7d0e='branding-logo';
_SETTINGS['Branding']['Logo']['LinkEnabled']&&(console['log']('logo\x20link\x20enabled'),this['checkClickableLayer'](_0x1d7d0e,_SETTINGS['Branding']['Logo']['Link'],!0x0));
console['log']('branding\x20logo\x20spawed\x20...');

},'doesClickableLayerExist':function(_0x498e3a){
for(k in dynamicClickableEntityDivs)if(k==_0x498e3a)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3616f3,_0x55dfe8,_0x4a266f){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3616f3)?(ig['game']['showOverlay']([_0x3616f3]),$('#'+_0x3616f3)['find']('[href]')['attr']('href',_0x55dfe8)):this['createClickableOutboundLayer'](_0x3616f3,_0x55dfe8,'media/graphics/misc/invisible.png',_0x4a266f));

},'createClickableOutboundLayer':function(_0x128bda,_0x8901ce,_0x5ea1b4,_0x2339b3){
var _0x18bb97=ig['$new']('div');
_0x18bb97['id']=_0x128bda;
document['body']['appendChild'](_0x18bb97);
$('#'+_0x18bb97['id'])['css']('float','left');
$('#'+_0x18bb97['id'])['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x26948e=window['innerHeight']/mobileHeight,_0xd236ae=window['innerWidth']/mobileWidth;
$('#'+_0x18bb97['id'])['css']('left',this['pos']['x']*_0xd236ae);
$('#'+_0x18bb97['id'])['css']('top',this['pos']['y']*_0x26948e);
$('#'+_0x18bb97['id'])['css']('width',this['size']['x']*_0xd236ae);
$('#'+_0x18bb97['id'])['css']('height',this['size']['y']*_0x26948e);

}else _0x26948e=w/0x2-destW/0x2,_0xd236ae=h/0x2-destH/0x2,console['log'](_0x26948e,_0xd236ae),$('#'+_0x18bb97['id'])['css']('left',_0x26948e+this['pos']['x']*multiplier),$('#'+_0x18bb97['id'])['css']('top',_0xd236ae+this['pos']['y']*multiplier),$('#'+_0x18bb97['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x18bb97['id'])['css']('height',this['size']['y']*multiplier);
_0x2339b3?$('#'+_0x18bb97['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x8901ce+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5ea1b4+'\x27></a>'):$('#'+_0x18bb97['id'])['html']('<a\x20href=\x27'+_0x8901ce+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5ea1b4+'\x27></a>');
dynamicClickableEntityDivs[_0x128bda]={

};
dynamicClickableEntityDivs[_0x128bda]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x128bda]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x128bda]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x128bda]['entity_pos_y']=this['pos']['y'];

}
});

});
this['END_BRANDING_LOGO'];
ig['baked']=!0x0;
ig['module']('game.entities.button-more-games')['requires']('impact.entity')['defines'](function(){
EntityButtonMoreGames=ig['Entity']['extend']({
'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/btn_more_games.png',0x40,0x42),'size':{
'x':0x40,'y':0x42
},'zIndex':0x2ee,'init':function(_0x4b7271,_0x3080e2,_0x24f70d){
this['parent'](_0x4b7271,_0x3080e2,_0x24f70d);
'undefined'==typeof wm&&(_SETTINGS['MoreGames']['Enabled']?(_0x24f70d?(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x4b7271=_0x24f70d['div_layer_name']):_0x4b7271='more-games',console['log']('div_layer_name:',_0x4b7271),this['checkClickableLayer'](_0x4b7271,_SETTINGS['MoreGames']['Link'],!0x0)):this['kill']());
this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'doesClickableLayerExist':function(_0x117899){
for(k in dynamicClickableEntityDivs)if(k==_0x117899)return console['log']('clickable\x20layer\x20already\x20exists\x20...'),!0x0;
console['log']('doesnt\x20exist\x20yet\x20...');
return!0x1;

},'checkClickableLayer':function(_0x45cfb5,_0x265b62,_0x460124){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x45cfb5)?(ig['game']['showOverlay']([_0x45cfb5]),$('#'+_0x45cfb5)['find']('[href]')['attr']('href',_0x265b62)):this['createClickableOutboundLayer'](_0x45cfb5,_0x265b62,'media/graphics/misc/invisible.png',_0x460124));

},'createClickableOutboundLayer':function(_0x85b903,_0x46b514,_0x1d6650,_0x12a941){
var _0x188c69=ig['$new']('div');
_0x188c69['id']=_0x85b903;
document['body']['appendChild'](_0x188c69);
$('#'+_0x188c69['id'])['css']('float','left');
$('#'+_0x188c69['id'])['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x42f09d=window['innerHeight']/mobileHeight,_0x260b43=window['innerWidth']/mobileWidth;
$('#'+_0x188c69['id'])['css']('left',this['pos']['x']*_0x260b43);
$('#'+_0x188c69['id'])['css']('top',this['pos']['y']*_0x42f09d);
$('#'+_0x188c69['id'])['css']('width',this['size']['x']*_0x260b43);
$('#'+_0x188c69['id'])['css']('height',this['size']['y']*_0x42f09d);

}else _0x42f09d=document['getElementById']('game')['offsetLeft'],_0x260b43=document['getElementById']('game')['offsetTop'],$('#'+_0x188c69['id'])['css']('left',_0x42f09d+this['pos']['x']*multiplier),$('#'+_0x188c69['id'])['css']('top',_0x260b43+this['pos']['y']*multiplier),$('#'+_0x188c69['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x188c69['id'])['css']('height',this['size']['y']*multiplier);
_0x12a941?$('#'+_0x188c69['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x46b514+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1d6650+'\x27></a>'):$('#'+_0x188c69['id'])['html']('<a\x20href=\x27'+_0x46b514+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1d6650+'\x27></a>');
dynamicClickableEntityDivs[_0x85b903]={

};
dynamicClickableEntityDivs[_0x85b903]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x85b903]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x85b903]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x85b903]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x4bd4bc,_0x57ad1d,_0x396d84){
this['parent'](_0x4bd4bc,_0x57ad1d,_0x396d84);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x19242f){
console['log'](_0x19242f);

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
var _0x524fce=ig['system']['context'];
_0x524fce['save']();
var _0x1c1350=ig['system']['width']/0x2,_0x39e7fe=ig['system']['height']/0x2;
_0x524fce['translate'](_0x1c1350,_0x39e7fe);
_0x524fce['rotate'](this['move']*Math['PI']/0xb4);
_0x524fce['beginPath']();
_0x524fce['moveTo'](0x0,0x0);
for(var _0x24ae44=0x0,_0x572659=0x1;
0x30>=_0x572659;
_0x572659+=0x1)_0x524fce['lineTo'](0x0+0x320*Math['cos'](0x2*_0x572659*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x572659*Math['PI']/0x30)),_0x24ae44++,0x2==_0x24ae44&&(_0x24ae44=0x0,_0x524fce['lineTo'](0x0,0x0));
_0x524fce['translate'](-_0x1c1350,-_0x39e7fe);
_0x1c1350=_0x524fce['createRadialGradient'](_0x1c1350,_0x39e7fe,0x64,_0x1c1350,_0x39e7fe,0xfa);
_0x1c1350['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x1c1350['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x524fce['fillStyle']=_0x1c1350;
_0x524fce['fill']();
_0x524fce['restore']();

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
},'kittyAnim':0x0,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'init':function(_0x291dc2,_0x16fbd2,_0x7479ff){
this['parent'](_0x291dc2,_0x16fbd2,_0x7479ff);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['kittyopeningSound']);

}catch(_0x1d14cd){
console['log'](_0x1d14cd);

}
}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'update':function(){
this['parent']();
this['updateKittyOpening']();

},'draw':function(){
ig['system']['context']['save']();
ig['system']['context']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['clear']('#000000');
ig['system']['context']['restore']();
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['kittyTimer']=new ig['Timer'](0.15));
this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawKittyOpening':function(){
var _0xc5c6cb=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0xc5c6cb['addColorStop'](0x0,'#ffed94');
_0xc5c6cb['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0xc5c6cb;
ig['system']['context']['fillRect'](0x0-ig['system']['canvasTranslateX'],0x0-ig['system']['canvasTranslateY'],ig['system']['width'],ig['system']['height']);
this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8-ig['system']['canvasTranslateX'],ig['system']['height']/0x2-this['kittyImage']['height']/0x4-ig['system']['canvasTranslateY'],this['kittyAnim'],0xda,0x145);
this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2-ig['system']['canvasTranslateX'],ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa-ig['system']['canvasTranslateY'],this['kittyAnim'],0x17c,0x25);
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'isClicking':!0x1,'isHovering':!0x1,'firstClick':!0x1,'isReleased':!0x1,'hoveringItem':null,'objectArray':[],'ignorePause':!0x0,'zIndex':0x1388,'check':function(_0x1192cf){
this['objectArray']['push'](_0x1192cf);

},'clickObject':function(_0x1fdede){
this['isClicking']&&!this['firstClick']&&'function'==typeof _0x1fdede['clicked']&&(_0x1fdede['clicked'](),this['firstClick']=!0x0);
this['firstClick']&&!this['isReleased']&&'function'==typeof _0x1fdede['clicking']&&_0x1fdede['clicking']();
this['firstClick']&&this['isReleased']&&'function'==typeof _0x1fdede['released']&&(_0x1fdede['released'](),this['firstClick']=!0x1);

},'update':function(){
if(ig['ua']['mobile']){
var _0x1c1f26=multiplier;
this['pos']['x']=ig['input']['mouse']['x']/multiplier-this['size']['x']/0x2+ig['game']['screen']['x'];
this['pos']['y']=ig['input']['mouse']['y']/_0x1c1f26-this['size']['y']/0x2;

}else this['pos']['x']=ig['input']['mouse']['x']/multiplier-this['size']['x']/0x2+ig['game']['screen']['x'],this['pos']['y']=ig['input']['mouse']['y']/multiplier-this['size']['y']/0x2;
var _0x1c1f26=null,_0x12b6ca=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x12b6ca&&(_0x12b6ca=this['objectArray'][a]['zIndex'],_0x1c1f26=this['objectArray'][a]);
null!=_0x1c1f26?('close'==_0x1c1f26['name']&&console['log'](_0x1c1f26),null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['idle']&&this['hoveringItem']!=_0x1c1f26&&this['hoveringItem']['idle'](),this['hoveringItem']=_0x1c1f26,this['clickObject'](_0x1c1f26),this['objectArray']=[]):null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['idle']&&(this['hoveringItem']['idle'](),this['hoveringItem']=null);
this['firstClick']=!0x1;
this['isClicking']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x374e96,_0x3378f6,_0x2ed3d2){
this['parent'](_0x374e96,_0x3378f6,_0x2ed3d2);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.timerinject')['requires']('impact.timer')['defines'](function(){
ig['Timer']['inject']({
'countdown':function(){
if(0x0<this['delta']())return{
'd':0x0,'h':0x0,'m':0x0,'s':0x0
};
var _0x11c51e,_0x19dea0,_0x5b1ac1,_0x14b413=Math['floor'](Math['abs'](this['delta']())),_0x14b413=_0x14b413+0x1;
_0x5b1ac1=Math['floor'](_0x14b413/0x3c);
_0x14b413%=0x3c;
_0x19dea0=Math['floor'](_0x5b1ac1/0x3c);
_0x5b1ac1%=0x3c;
_0x11c51e=Math['floor'](_0x19dea0/0x18);
_0x19dea0%=0x18;
return 0x0>_0x11c51e&&0x0>_0x19dea0&&0x0>_0x5b1ac1&&0x0>_0x14b413?null:{
'd':_0x11c51e,'h':_0x19dea0,'m':_0x5b1ac1,'s':_0x14b413
};

},'countdownOstring':function(){
if(0x0<this['delta']())return null;
var _0x17f4c0=this['countdown']();
_0x17f4c0['d']=('0'+_0x17f4c0['d'])['slice'](-0x2);
_0x17f4c0['h']=('0'+_0x17f4c0['h'])['slice'](-0x2);
_0x17f4c0['m']=('0'+_0x17f4c0['m'])['slice'](-0x2);
_0x17f4c0['s']=('0'+_0x17f4c0['s'])['slice'](-0x2);
return _0x17f4c0;

},'progress':function(){
return 0x0<this['delta']()?null:(this['target']+this['delta']())/this['target'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0xff762d,_0x512d68,_0x159af8){
this['parent'](_0xff762d,_0x512d68,_0x159af8);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x36e741){
for(k in dynamicClickableEntityDivs)if(k==_0x36e741)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3106a7,_0x35742b,_0x158291){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3106a7)?(ig['game']['showOverlay']([_0x3106a7]),$('#'+_0x3106a7)['find']('[href]')['attr']('href',_0x35742b)):this['createClickableOutboundLayer'](_0x3106a7,_0x35742b,'media/graphics/misc/invisible.png',_0x158291));

},'createClickableOutboundLayer':function(_0x7581ba,_0x28a36c,_0x22f982,_0x143018){
var _0x31cc0a=ig['$new']('div');
_0x31cc0a['id']=_0x7581ba;
document['body']['appendChild'](_0x31cc0a);
$('#'+_0x31cc0a['id'])['css']('float','left');
$('#'+_0x31cc0a['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x31cc0a['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x31cc0a['id'])['css']('position','absolute');
var _0x57a73e=w/0x2-destW/0x2,_0x31a379=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x31cc0a['id'])['css']('left',this['pos']['x']),$('#'+_0x31cc0a['id'])['css']('top',this['pos']['y'])):($('#'+_0x31cc0a['id'])['css']('left',_0x57a73e+this['pos']['x']*multiplier),$('#'+_0x31cc0a['id'])['css']('top',_0x31a379+this['pos']['y']*multiplier));
_0x143018?$('#'+_0x31cc0a['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x28a36c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x22f982+'\x27></a>'):$('#'+_0x31cc0a['id'])['html']('<a\x20href=\x27'+_0x28a36c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x22f982+'\x27></a>');
dynamicClickableEntityDivs[_0x7581ba]={

};
dynamicClickableEntityDivs[_0x7581ba]['width']=$('#'+_0x31cc0a['id'])['width']();
dynamicClickableEntityDivs[_0x7581ba]['height']=$('#'+_0x31cc0a['id'])['height']();
dynamicClickableEntityDivs[_0x7581ba]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x7581ba]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x232f80=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x232f80['length'];
i++)_0x232f80[i]!=this&&(_0x232f80[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x2ea9a4=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2ea9a4['length'];
i++)_0x2ea9a4[i]!=this&&(_0x2ea9a4[i]['isSelected']=!0x1);

},'update':function(){
this['parent']();
this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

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

},'addEvent':function(_0x209e00,_0x4a6e0a,_0xc3fec6,_0x44e8fd){
if(this['JQUERYAVAILABLE'])_0x209e00['on'](_0x4a6e0a,_0xc3fec6);
else _0x209e00['addEventListener'](_0x4a6e0a,_0xc3fec6,_0x44e8fd);

},'create':function(_0x5d9d3e){
return this['JQUERYAVAILABLE']?$('<'+_0x5d9d3e+'>'):ig['$new'](_0x5d9d3e);

},'getElementByClass':function(_0x3fe447){
return this['JQUERYAVAILABLE']?$('.'+_0x3fe447):document['getElementsByClassName'](_0x3fe447);

},'getElementById':function(_0x2530ca){
return this['JQUERYAVAILABLE']?0x0<$(_0x2530ca)['length']?$(_0x2530ca):null:ig['$'](_0x2530ca);

},'appendChild':function(_0x3be352,_0x4d0a84){
this['JQUERYAVAILABLE']?_0x3be352['append'](_0x4d0a84):_0x3be352['appendChild'](_0x4d0a84);

},'appendToBody':function(_0x496683){
this['JQUERYAVAILABLE']?$('body')['append'](_0x496683):document['body']['appendChild'](_0x496683);

},'resize':function(_0x2fe25f,_0x2b488d,_0x5de535){
if(this['JQUERYAVAILABLE'])_0x2fe25f['width'](_0x2b488d['toFixed'](0x2)),_0x2fe25f['height'](_0x5de535['toFixed'](0x2));
else{
var _0x1fbabc=_0x2fe25f['style']['visibility'];
_0x2b488d='width:'+_0x2b488d['toFixed'](0x2)+'px;
\x20height:'+_0x5de535['toFixed'](0x2)+'px;
';
this['attr'](_0x2fe25f,'style',_0x2b488d);
_0x2fe25f['style']['visibility']=_0x1fbabc;

}
},'resizeOffsetLeft':function(_0x40a1ad,_0x1956fa,_0x1caf6e,_0x275393){
if(this['JQUERYAVAILABLE'])_0x40a1ad['width'](_0x1956fa['toFixed'](0x2)),_0x40a1ad['height'](_0x1caf6e['toFixed'](0x2)),_0x40a1ad['css']('left',_0x275393);
else{
var _0x49d715=_0x40a1ad['style']['visibility'];
_0x1956fa='width:'+_0x1956fa['toFixed'](0x2)+'px;
\x20height:'+_0x1caf6e['toFixed'](0x2)+'px;
\x20left:\x20'+_0x275393['toFixed'](0x2)+'px;
';
this['attr'](_0x40a1ad,'style',_0x1956fa);
_0x40a1ad['style']['visibility']=_0x49d715;

}
},'resizeOffset':function(_0x195c61,_0xee3c53,_0x2f70b9,_0x3b009f,_0x12c147){
if(this['JQUERYAVAILABLE'])_0x195c61['width'](_0xee3c53['toFixed'](0x2)),_0x195c61['height'](_0x2f70b9['toFixed'](0x2)),_0x195c61['css']('left',_0x3b009f),_0x195c61['css']('top',_0x12c147);
else{
var _0x466a75=_0x195c61['style']['visibility'];
_0xee3c53='width:'+_0xee3c53['toFixed'](0x2)+'px;
\x20height:'+_0x2f70b9['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3b009f['toFixed'](0x2)+'px;
\x20top:\x20'+_0x12c147['toFixed'](0x2)+'px;
';
this['attr'](_0x195c61,'style',_0xee3c53);
_0x195c61['style']['visibility']=_0x466a75;

}
},'css':function(_0x22e1f1,_0x224c39){
if(this['JQUERYAVAILABLE'])_0x22e1f1['css'](_0x224c39);
else{
var _0x4fe79c='',_0x1a1a31;
for(_0x1a1a31 in _0x224c39)_0x4fe79c+=_0x1a1a31+':'+_0x224c39[_0x1a1a31]+';
';
this['attr'](_0x22e1f1,'style',_0x4fe79c);

}
},'getOffsets':function(_0x1991dd){
return this['JQUERYAVAILABLE']?(_0x1991dd=_0x1991dd['offset'](),{
'left':_0x1991dd['left'],'top':_0x1991dd['top']
}):{
'left':_0x1991dd['offsetLeft'],'top':_0x1991dd['offsetTop']
};

},'attr':function(_0x3bc3f2,_0x37c17a,_0x161bdc){
if('undefined'===typeof _0x161bdc)return this['JQUERYAVAILABLE']?_0x3bc3f2['attr'](_0x37c17a):_0x3bc3f2['getAttribute'](_0x37c17a);
this['JQUERYAVAILABLE']?_0x3bc3f2['attr'](_0x37c17a,_0x161bdc):_0x3bc3f2['setAttribute'](_0x37c17a,_0x161bdc);

},'show':function(_0x4f8f7d){
this['JQUERYAVAILABLE']?(_0x4f8f7d['show'](),_0x4f8f7d['css']('visibility','visible')):_0x4f8f7d&&(_0x4f8f7d['style']?_0x4f8f7d['style']['visibility']='visible':_0x4f8f7d[0x0]&&(_0x4f8f7d[0x0]['style']['visibility']='visible'));

},'hide':function(_0x1dcf1f){
this['JQUERYAVAILABLE']?(_0x1dcf1f['hide'](),_0x1dcf1f['css']('visibility','hidden')):_0x1dcf1f&&(_0x1dcf1f['style']?_0x1dcf1f['style']['visibility']='hidden':_0x1dcf1f[0x0]&&(_0x1dcf1f[0x0]['style']['visibility']='hidden'));

},'getQueryVariable':function(_0x5498e9){
for(var _0x365620=window['location']['search']['substring'](0x1)['split']('&'),_0x3513c8=0x0;
_0x3513c8<_0x365620['length'];
_0x3513c8++){
var _0x16b200=_0x365620[_0x3513c8]['split']('=');
if(decodeURIComponent(_0x16b200[0x0])==_0x5498e9)return decodeURIComponent(_0x16b200[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x4d5666=this['getQueryVariable']('device');
if(_0x4d5666)switch(_0x4d5666){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5495cb=this['getQueryVariable']('force-rotate');
if(_0x5495cb)switch(_0x5495cb){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait');
window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal');
window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x2484f6,_0x21d5f2){
this['JQUERYAVAILABLE']?_0x2484f6['css']('zIndex',_0x21d5f2):_0x2484f6&&(_0x2484f6['style']?_0x2484f6['style']['zIndex']=_0x21d5f2:_0x2484f6[0x0]&&(_0x2484f6[0x0]['style']['zIndex']=_0x21d5f2));

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x1e0,'originalHeight':0x280,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x46770e,_0x5dd3d4,_0x4521cd){
switch(_0x4521cd){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x46770e,_0x5dd3d4);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x46770e,_0x5dd3d4);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x46770e,_0x5dd3d4);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x46770e,_0x5dd3d4);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x46770e,_0x5dd3d4);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x46770e,_0x5dd3d4);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x46770e,_0x5dd3d4);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x46770e,_0x5dd3d4);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x46770e,_0x5dd3d4);
default:return this['toAnchorDefault'](_0x46770e,_0x5dd3d4);

}
},'toAnchorDefault':function(_0x1f2544,_0x2f4666){
return{
'x':_0x1f2544+(this['width']-this['originalWidth'])/0x2,'y':_0x2f4666+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x547a60,_0x19854b){
return{
'x':_0x547a60+this['halfWidth'],'y':_0x19854b+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0xb53f64,_0x843915){
return{
'x':_0xb53f64,'y':_0x843915+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x12b245,_0x3040a2){
return{
'x':_0x12b245+this['halfWidth'],'y':_0x3040a2
};

},'toAnchorRightMiddle':function(_0xf3b209,_0x5bc9c6){
return{
'x':_0xf3b209+this['width'],'y':_0x5bc9c6+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x380803,_0x592dd7){
return{
'x':_0x380803+this['halfWidth'],'y':_0x592dd7+this['height']
};

},'toAnchorTopLeft':function(_0x4c19f7,_0x203af9){
return{
'x':_0x4c19f7,'y':_0x203af9
};

},'toAnchorBottomLeft':function(_0x3b69b1,_0x24a243){
return{
'x':_0x3b69b1,'y':_0x24a243+this['height']
};

},'toAnchorTopRight':function(_0x84f238,_0x15b325){
return{
'x':_0x84f238+this['width'],'y':_0x15b325
};

},'toAnchorBottomRight':function(_0x51aaf8,_0x25e219){
return{
'x':_0x51aaf8+this['width'],'y':_0x25e219+this['height']
};

},'drawScaledImage':function(_0x1eb94f,_0x4e1cac,_0x27b9e4,_0x6b3c5a,_0x5b0f3b,_0x156b69,_0x3802b3){
_0x156b69||(_0x156b69=0x0);
_0x3802b3||(_0x3802b3=0x0);
var _0x1d1650=ig['system']['context'];
_0x1d1650['save']();
_0x1d1650['translate'](_0x4e1cac,_0x27b9e4);
(0x1!=_0x6b3c5a||0x1!=_0x5b0f3b)&&_0x1d1650['scale'](_0x6b3c5a,_0x5b0f3b);
_0x1eb94f['draw'](-_0x1eb94f['width']*_0x156b69,-_0x1eb94f['height']*_0x3802b3);
_0x1d1650['restore']();

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.responsive.responsive-utils')['defines'](function(){
ig['Entity']['inject']({
'init':function(_0xb3e5b4,_0x1eee54,_0x3d17ed){
this['parent'](_0xb3e5b4,_0x1eee54,_0x3d17ed);
this['anchorType']='none';
this['anchoredPositionX']=_0xb3e5b4;
this['anchoredPositionY']=_0x1eee54;

},'setAnchoredPosition':function(_0x5de97e,_0x1d98b9,_0x447240){
_0x447240||(_0x447240='default');
this['anchorType']=_0x447240;
this['anchoredPositionX']=_0x5de97e;
this['anchoredPositionY']=_0x1d98b9;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x51b0e9=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x51b0e9['x'];
this['pos']['y']=_0x51b0e9['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-kitty')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningKitty','x':0x1a8,'y':0x58
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.base')['requires']('impact.entity')['defines'](function(){
EntityBase=ig['Entity']['extend']({
'name':'base','size':{
'x':0xf1,'y':0x3a
},'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'panel27':new ig['Image']('media/graphics/floors/panel2-241.png'),'zIndex':0x1,'init':function(_0x5d460d,_0x1bf2b0,_0x481d4a){
this['parent'](_0x5d460d,_0x1bf2b0,_0x481d4a);
this['vel']['x']=0x0;
this['vel']['y']=0x0;

},'ready':function(){
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
ig['game']['panelPosX1']=this['pos']['x'];
ig['game']['panelPosX2']=this['pos']['x']+this['size']['x'];

},'update':function(){
this['parent']();
this['pos']['y']=this['gameBackground']['pos']['y']+0x140+0x3c;

},'draw':function(){
this['parent']();

},'check':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.building')['requires']('impact.entity')['defines'](function(){
EntityBuilding=ig['Entity']['extend']({
'name':'house','size':{
'x':0x30,'y':0x30
},'zIndex':0x2,'building':new ig['Image']('media/graphics/base-building.png'),'ground':new ig['Image']('media/graphics/ground.png'),'tree1':new ig['Image']('media/graphics/tree1.png'),'tree2':new ig['Image']('media/graphics/tree2.png'),'init':function(_0x578494,_0x2b2a51,_0x135c11){
this['parent'](_0x578494,_0x2b2a51,_0x135c11);

},'update':function(){
this['parent']();

},'ready':function(){
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');

},'draw':function(){
var _0x5936c3=ig['system']['context'];
_0x5936c3['drawImage'](this['building']['data'],this['gameBackground']['pos']['x']+0xf0-this['building']['width']/0x2,this['gameBackground']['pos']['y']+0x2ad-this['ground']['height']-this['building']['height'],this['building']['width'],this['building']['height']);
_0x5936c3['drawImage'](this['tree1']['data'],this['gameBackground']['pos']['x']-0x32,this['gameBackground']['pos']['y']+0x32a-this['ground']['height']-this['tree1']['height'],this['tree1']['width'],this['tree1']['height']);
_0x5936c3['drawImage'](this['tree2']['data'],this['gameBackground']['pos']['x']+0x19a,this['gameBackground']['pos']['y']+0x2e4-this['ground']['height']-this['tree2']['height'],this['tree2']['width'],this['tree2']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.best-text')['requires']('impact.entity')['defines'](function(){
EntityBestText=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':0x6,'init':function(_0x2b7c89,_0xd11417,_0x2ceeeb){
this['parent'](_0x2b7c89,_0xd11417,_0x2ceeeb);
ig['game']['sortEntitiesDeferred']();
this['supports_local_storage']()&&ig['game']['storage']['isSet']('MJS-magnificent-tower-score')&&(this['bestScoreStored']=ig['game']['storage']['get']('MJS-magnificent-tower-score'));

},'supports_local_storage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),'localStorage'in window&&null!==window['localStorage'];

}catch(_0x565267){
return!0x1;

}
},'draw':function(){
this['parent']();
this['posX']=0xf0;
this['posY']=-ig['system']['canvasTranslateY']+0xa;
var _0x215ed1=ig['system']['context'];
_0x215ed1['font']='50px\x20GILC____';
_0x215ed1['fillStyle']='#F9990C';
_0x215ed1['textAlign']='right';
_0x215ed1['textBaseline']='top';
_0x215ed1['fillText'](_STRINGS['Button']['best']+this['bestScoreStored'],this['posX']+ig['system']['canvasTranslateX']+0xee,this['posY']+0x4b);
_0x215ed1['fillStyle']='#FFFFFF';
_0x215ed1['strokeStyle']='#004C72';
_0x215ed1['strokeText'](this['bestScoreStored'],this['posX']+ig['system']['canvasTranslateX']+0xee,this['posY']+0x4b);
_0x215ed1['fillText'](this['bestScoreStored'],this['posX']+ig['system']['canvasTranslateX']+0xee,this['posY']+0x4b);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.leaderboard')['requires']('impact.entity','game.entities.best-text')['defines'](function(){
EntityLeaderboard=ig['Entity']['extend']({
'size':{
'x':0x37,'y':0x37
},'zIndex':0x6,'facebook':new ig['Image']('media/graphics/GUI/button-leaderboard.png'),'base':new ig['Image']('media/graphics/GUI/button-base-small.png'),'name':'leaderboard','init':function(_0x1bb2c0,_0x5c765c,_0x34cc75){
this['parent'](_0x1bb2c0,_0x5c765c,_0x34cc75);
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['pos']['x']=0x190+ig['system']['canvasTranslateX'];
this['pos']['y']=0x96-ig['system']['canvasTranslateY'];
ig['game']['gameOver']||(this['gameBackground']['leaderboard']=void 0x0,this['kill']());
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&!this['bestText']&&(this['bestText']=ig['game']['spawnEntity'](EntityBestText,this['pos']['x']-0xc8,this['pos']['y']+0x1e));

},'draw':function(){
this['parent']();
var _0x219b43=ig['system']['context'];
_0x219b43['drawImage'](this['base']['data'],this['pos']['x']-0xc,this['pos']['y']-0xa,this['base']['width'],this['base']['height']);
_0x219b43['drawImage'](this['facebook']['data'],this['pos']['x'],this['pos']['y']+0x3,this['facebook']['width'],this['facebook']['height']);

},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x3639ad=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x35bb94=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x3639ad=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x35bb94=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x3639ad>this['pos']['x']+this['size']['x']||_0x3639ad<this['pos']['x']||_0x35bb94>this['pos']['y']+this['size']['y']||_0x35bb94<this['pos']['y']?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.button-undo')['requires']('impact.entity')['defines'](function(){
EntityButtonUndo=ig['Entity']['extend']({
'name':'buttonundo','zIndex':0x7530,'buttonUndo':new ig['Image']('media/graphics/GUI/button-undo.png'),'buttonBase':new ig['Image']('media/graphics/GUI/button-base-medium.png'),'coin':new ig['Image']('media/graphics/GUI/coin-small.png'),'timer':new ig['Timer'](),'init':function(_0x229a87,_0x4a95bc,_0x18f2cd){
this['parent'](_0x229a87,_0x4a95bc,_0x18f2cd);
this['slidingPanel']=ig['game']['getEntityByName']('slidingpanel');
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
this['gameController']=ig['game']['getEntityByName']('gameController');
this['size']['x']=this['buttonUndo']['width'];
this['size']['y']=this['buttonUndo']['height'];

},'update':function(){
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&!ig['game']['undoDelay']&&0x0!=ig['game']['entityArray']['length']&&(!ig['game']['gameOver']&&0x1f4<=ig['game']['coinScore']&&1.5<this['timer']['delta']())&&(this['timer']['reset'](),ig['game']['clickDelay']=!0x0,0x0!=ig['game']['entityArray']['length']&&('panel'==ig['game']['entityArray'][ig['game']['entityArray']['length']-0x1]['name']?this['slidingPanel']['pos']['y']+=0x38:'pillar'==ig['game']['entityArray'][ig['game']['entityArray']['length']-0x1]['name']&&(this['slidingPanel']['pos']['y']+=0x36)),this['slidingPanel']['resetSlidingPanel'](),this['gameBackground']['isTweening']||('panel'==ig['game']['entityArray'][ig['game']['entityArray']['length']-0x1]['name']?this['gameBackground']['tweenDown'](-0x38,0x1):'pillar'==ig['game']['entityArray'][ig['game']['entityArray']['length']-0x1]['name']?this['gameBackground']['tweenDown'](-0x36,0x1):this['gameBackground']['tweenDown'](-0x38,0x1),this['gameBackground']['isTweening']=!0x0),ig['game']['entityArray'][ig['game']['entityArray']['length']-0x1]['kill'](),ig['game']['entityArray']['pop'](),ig['game']['number']-=0x1,this['slidingPanel']['slideSpeed']-=this['gameController']['slideSpeedFactor'],ig['game']['panelPosArray']['pop'](),ig['game']['panelPosX1']=ig['game']['panelPosArray'][ig['game']['panelPosArray']['length']-0x1][0x0],ig['game']['panelPosX2']=ig['game']['panelPosArray'][ig['game']['panelPosArray']['length']-0x1][0x1],ig['game']['slidingLength']['pop'](),this['slidingPanel']['slider']=ig['game']['slidingLength'][ig['game']['slidingLength']['length']-0x1],this['gameController']['panelOrPillar']+=0x1,ig['game']['coinScore']-=0x1f4);
ig['game']['gameOver']&&this['kill']();
0x1<this['timer']['delta']()&&(ig['game']['clickDelay']=!0x1);

},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x4bfe77=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x38332b=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x4bfe77=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x38332b=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x4bfe77>this['pos']['x']+this['size']['x']||_0x4bfe77<this['pos']['x']||_0x38332b>this['pos']['y']+this['size']['y']||_0x38332b<this['pos']['y']?!0x1:!0x0;

},'draw':function(){
var _0x150851=ig['system']['context'];
_0x150851['drawImage'](this['buttonBase']['data'],this['pos']['x']-0xa,this['pos']['y']-0xa,this['buttonBase']['width'],this['buttonBase']['height']);
_0x150851['drawImage'](this['buttonUndo']['data'],this['pos']['x'],this['pos']['y'],this['buttonUndo']['width'],this['buttonUndo']['height']);
_0x150851['drawImage'](this['coin']['data'],this['pos']['x']+0x28,this['pos']['y']+0x41,this['coin']['width'],this['coin']['height']);
_0x150851['font']='30px\x20GILC____';
_0x150851['fillStyle']='#FFFFFF';
_0x150851['textAlign']='right';
_0x150851['textBaseline']='top';
_0x150851['fillText']('500',this['pos']['x']+0x23,this['pos']['y']+0x3c);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.regeneration')['requires']('impact.entity','game.entities.button-undo')['defines'](function(){
EntityRegeneration=ig['Entity']['extend']({
'size':{
'x':0x3c,'y':0x3c
},'name':'regeneration','zIndex':0xa,'regeneration':new ig['Image']('media/graphics/GUI/button-thingie.png'),'base':new ig['Image']('media/graphics/GUI/button-base-small.png'),'init':function(_0x5a5dd6,_0x528046,_0xb0cc8e){
this['parent'](_0x5a5dd6,_0x528046,_0xb0cc8e);
this['slidingPanel']=ig['game']['getEntityByName']('slidingpanel');
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
this['gameController']=ig['game']['getEntityByName']('gameController');
ig['game']['sortEntitiesDeferred']();

},'update':function(){
ig['game']['gameOver']||this['kill']();
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&(this['regenerationPress']=!0x0,this['gameBackground']['isTweening']=!0x1,ig['game']['gameOver']=!0x1,ig['game']['slidingLength']['pop'](),this['slidingPanel']['slider']=0x1f>ig['game']['slidingLength'][ig['game']['slidingLength']['length']-0x1]?0x1f:ig['game']['slidingLength'][ig['game']['slidingLength']['length']-0x1],this['slidingPanel']['pos']['y']+=0x37,ig['game']['regeneration']=!0x0,this['gameController']['panelOrPillar']+=0x1,this['buttonUndoSpawn']=ig['game']['spawnEntity'](EntityButtonUndo,this['pos']['x']+0xf-0x1e0+0x50,this['pos']['y']+0x280-0x6c-0xf-0xf0),ig['game']['entityArray'][ig['game']['entityArray']['length']-0x1]['kill'](),ig['game']['entityArray']['pop'](),this['gameBackground']['isTweening']||(this['gameBackground']['tweenDown'](ig['game']['gameOverPosY'],0x2),this['gameBackground']['isTweening']=!0x0,ig['game']['mainGame']['gameOverStart']['reset'](),ig['game']['mainGame']['gameOverStart']['unpause']()));

},'draw':function(){
this['parent']();
var _0x518c3b=ig['system']['context'];
_0x518c3b['drawImage'](this['base']['data'],this['pos']['x']-0xa,this['pos']['y']-0x9,this['base']['width'],this['base']['height']);
_0x518c3b['drawImage'](this['regeneration']['data'],this['pos']['x'],this['pos']['y'],this['regeneration']['width'],this['regeneration']['height']);

},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x167d29=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x17aa30=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x167d29=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x17aa30=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x167d29>this['pos']['x']+this['size']['x']||_0x167d29<this['pos']['x']||_0x17aa30>this['pos']['y']+this['size']['y']||_0x17aa30<this['pos']['y']?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.button-home')['requires']('impact.entity')['defines'](function(){
EntityButtonHome=ig['Entity']['extend']({
'size':{
'x':0x50,'y':0x50
},'name':'home\x20button','zIndex':0x6,'redo':new ig['Image']('media/graphics/GUI/button-home.png'),'base':new ig['Image']('media/graphics/GUI/button-base-small.png'),'init':function(_0x11ec65,_0x39b54d,_0x4c97ea){
this['parent'](_0x11ec65,_0x39b54d,_0x4c97ea);
this['gameController']=ig['game']['getEntityByName']('gameController');
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
ig['game']['sortEntitiesDeferred']();
this['sinkPosY']=0x0;

},'update':function(){
ig['input']['released']('click')&&this['overlapWithMouseCursor']()&&(ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['click']),ig['game']['entityArray']=[],ig['game']['slidingLength']=[0xf1],panelPosArray=[{
'x1':0x0,'x2':0xf1
}],ig['game']['insuranceNumber']=0x3,ig['game']['insurance']=!0x1,ig['game']['gameOverPosY']=0x0,ig['game']['coinScore']=0x0,this['timer']=new ig['Timer'](0.01));
ig['input']['released']('click')&&(this['sinkPosY']=0x0);
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&(this['sinkPosY']=0x5);
this['timer']&&0x0<this['timer']['delta']()&&(this['timer']=!0x1,ig['game']['gameOver']=!0x1,ig['game']['number']=0x0,ig['game']['director']['loadLevel'](0x1));

},'updatePos':function(_0x1844c7,_0x33d881){
this['pos']['x']=_0x1844c7;
this['pos']['y']=_0x33d881+this['sinkPosY'];

},'draw':function(){
this['parent']();
ig['system']['context']['drawImage'](this['redo']['data'],this['pos']['x']-0xa,this['pos']['y']-0x9,this['redo']['width'],this['redo']['height']);

},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x1ee83b=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x337f12=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x1ee83b=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x337f12=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x1ee83b>this['pos']['x']+this['size']['x']||_0x1ee83b<this['pos']['x']||_0x337f12>this['pos']['y']+this['size']['y']||_0x337f12<this['pos']['y']?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background')['requires']('impact.entity','game.entities.base','game.entities.building','game.entities.leaderboard','game.entities.regeneration','game.entities.button-home')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'gamePos':{
'x':0x0,'y':0x0
},'name':'gameBackground','zIndex':0x0,'bg1':new ig['Image']('media/graphics/bg-day.png'),'bg2':new ig['Image']('media/graphics/bg-day-to-night-transition.png'),'bg3':new ig['Image']('media/graphics/bg-night.png'),'ground':new ig['Image']('media/graphics/ground.png'),'tree1':new ig['Image']('media/graphics/tree1.png'),'tree2':new ig['Image']('media/graphics/tree2.png'),'mountains':new ig['Image']('media/graphics/mountains.png'),'cloud1':new ig['Image']('media/graphics/cloud1.png'),'cloud2':new ig['Image']('media/graphics/cloud2.png'),'cloud3':new ig['Image']('media/graphics/cloud3.png'),'panel27':new ig['Image']('media/graphics/floors/panel2-241.png'),'building':new ig['Image']('media/graphics/base-building.png'),'velocityY':0x3e8,'temp':!0x0,'bgDrawBuffer':[],'cloudDrawBuffer':[],'firstSet':!0x1,'bgDy':0x0,'isTweening':!0x1,'ignoreInView':!0x0,'cloudBaseLine':0x3c0,'init':function(_0x25821e,_0x318852,_0x430e90){
this['parent'](_0x25821e,_0x318852,_0x430e90);
this['bgDrawBuffer']['push'](this['bg1']);
this['bgDrawBuffer']['push'](this['bg1']);
this['bgDrawBuffer']['push'](this['bg1']);
this['bgDrawBuffer']['push'](this['bg2']);
this['bgDrawBuffer']['push'](this['bg3']);
this['bgDrawBuffer']['push'](this['bg3']);
this['bgDrawBuffer']['push'](this['bg3']);
this['bgDrawBuffer']['push'](this['bg3']);
this['bgDrawBuffer']['push'](this['bg3']);

},'ready':function(){
this['panel']=ig['game']['getEntityByName']('panel');
this['gameoverpopout']=ig['game']['getEntityByName']('gameoverpopout');
ig['game']['spawnEntity'](EntityBase,this['pos']['x']+0xf0-this['panel27']['width']/0x2,this['pos']['y']+0x280-this['ground']['height']-this['building']['height']);
ig['game']['spawnEntity'](EntityBuilding,this['pos']['x'],this['pos']['y']);

},'tweenDown':function(_0x996958,_0x3b6ae2){
this['tween']({
'pos':{
'y':this['pos']['y']+_0x996958
}
},_0x3b6ae2,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
if(0x640<=this['gamePos']['y']&&0x780>this['gamePos']['y'])this['bgDrawBuffer']['push'](this['bg3']);
else if(0x780<=this['gamePos']['y'])this['bgDrawBuffer']['push'](this['bg3']);
else if(0x640>this['gamePos']['y']&&ig['game']['gameOver']){
0x0>this['pos']['y']&&(this['pos']['y']=this['gamePos']['y']);
for(var _0x3c9ed7=0x0;
_0x3c9ed7<this['bgDrawBuffer']['length'];
_0x3c9ed7++)this['bgDrawBuffer'][_0x3c9ed7]=0x3>_0x3c9ed7?this['bg1']:0x3==_0x3c9ed7?this['bg2']:this['bg3'];
this['firstSet']||(this['pos']['y']=this['gamePos']['y'],this['firstSet']=!0x0);

}0.1>this['gamePos']['y']&&(this['gamePos']['y']=0x0,this['pos']['y']=0x0);
0x32>this['gamePos']['y']&&ig['game']['gameOver']&&(this['gamePos']['y']=0x0,this['pos']['y']=0x0);
0x0>=this['pos']['y']&&0x0>=this['gamePos']['y']&&ig['game']['gameOver']&&(this['buttonpause']=ig['game']['getEntitiesByType'](EntityButtonPause)[0x0],this['buttonpause']['isDisable']=!0x0,this['gameover']||(this['gameover']=ig['game']['spawnEntity'](EntityGameOverPopOut,0x0,0x0)));
this['isTweening']=!0x1;

}['bind'](this)
})['start']();

},'update':function(){
this['parent']();
0x0>this['pos']['y']&&ig['game']['gameOver']&&(this['gamePos']['y']=0x0,this['pos']['y']=0x0);
this['isTweening']?(this['bgDy']=this['pos']['y']-this['last']['y'],this['gamePos']['y']+=this['bgDy']):(this['bgDy']=0x0,this['gamePos']['y']+=this['bgDy'],this['pos']['y']=this['gamePos']['y']);
ig['game']['gameOver']&&0x0!=this['gamePos']['y']&&this['temp']&&(ig['game']['gameOverPosY']=this['gamePos']['y'],this['temp']=!0x1);

},'draw':function(){
this['parent']();
var _0x4a018e=ig['system']['context'];
if(ig['ua']['mobile'])var _0x3d2b5b=-0x140,_0x115dec=0x500,_0x5729af=_0x3d2b5b-0x280;
else _0x3d2b5b=-0x140,_0x115dec=0x3c0,_0x5729af=_0x3d2b5b-0x280;
for(var _0x283b14=0x0;
_0x283b14<this['bgDrawBuffer']['length'];
_0x283b14++){
var _0x1a20b0=(ig['system']['width']-this['bgDrawBuffer'][_0x283b14]['width'])/0x2,_0x27129d=ig['system']['width']/this['bgDrawBuffer'][_0x283b14]['width'],_0x27129d=_0x27129d['toFixed'](0x5),_0x506bb6=this['pos']['y']+(_0x283b14-0x1)*_0x3d2b5b;
if(_0x506bb6<_0x115dec&&_0x506bb6>_0x5729af)_0x4a018e['drawImage'](this['bgDrawBuffer'][_0x283b14]['data'],-_0x1a20b0,_0x506bb6-0x1,this['bgDrawBuffer'][_0x283b14]['width']*_0x27129d,this['bgDrawBuffer'][_0x283b14]['height']);
else if(_0x506bb6<_0x5729af)break;

}this['drawCloud'](0x0,-0x258);
this['drawCloud'](0x0,-0xc8);
this['drawCloud'](0x0,-0x4b0);
this['drawCloud'](0x0,-0x708);
this['drawCloud'](0x0,-0x960);
this['drawCloud'](0x0,-0xbb8);
0x280>this['gamePos']['y']&&(_0x4a018e['drawImage'](this['mountains']['data'],this['pos']['x']-0x2ee+0xf0,this['pos']['y']+0x280-this['mountains']['height'],this['mountains']['width'],this['mountains']['height']),_0x4a018e['drawImage'](this['ground']['data'],this['pos']['x']-0x2ee+0xf0,this['pos']['y']+0x280-this['ground']['height'],this['ground']['width'],this['ground']['height']));

},'drawCloud':function(_0x7915d1,_0x3f20a2){
var _0x188177=ig['system']['context'];
_0x188177['drawImage'](this['cloud1']['data'],this['pos']['x']+_0x7915d1,this['pos']['y']+0x50+_0x3f20a2,this['cloud1']['width'],this['cloud1']['height']);
_0x188177['drawImage'](this['cloud2']['data'],this['pos']['x']+0x1e0-this['cloud2']['width']+0x78+_0x7915d1,this['pos']['y']+0x50+_0x3f20a2,this['cloud2']['width'],this['cloud2']['height']);
_0x188177['drawImage'](this['cloud3']['data'],this['pos']['x']+0x1e0-this['cloud3']['width']-0x78+_0x7915d1,this['pos']['y']+0xf0+_0x3f20a2,this['cloud3']['width'],this['cloud3']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.button-redo')['requires']('impact.entity')['defines'](function(){
EntityButtonRedo=ig['Entity']['extend']({
'size':{
'x':0x3c,'y':0x3c
},'name':'redo\x20button','zIndex':0x6,'redo':new ig['Image']('media/graphics/GUI/button-redo.png'),'base':new ig['Image']('media/graphics/GUI/button-base-small.png'),'init':function(_0x50dfa6,_0x107373,_0x299c44){
this['parent'](_0x50dfa6,_0x107373,_0x299c44);
this['gameController']=ig['game']['getEntityByName']('gameController');
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
ig['game']['sortEntitiesDeferred']();
this['sinkPosY']=0x0;

},'update':function(){
ig['input']['released']('click')&&this['overlapWithMouseCursor']()&&(ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['click']),ig['game']['gameOver']=!0x1,ig['game']['entityArray']=[],ig['game']['slidingLength']=[0xf1],panelPosArray=[{
'x1':0x0,'x2':0xf1
}],ig['game']['number']=0x0,ig['game']['insuranceNumber']=0x3,ig['game']['insurance']=!0x1,ig['game']['gameOverPosY']=0x0,ig['game']['coinScore']=0x0,ig['game']['director']['reloadLevel']());
ig['input']['released']('click')&&(this['sinkPosY']=0x0);
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&(this['sinkPosY']=0x5);
ig['game']['gameOver']||(this['gameBackground']['redo']=void 0x0,this['kill']());

},'updatePos':function(_0x54d659,_0x11c9a5){
this['pos']['x']=_0x54d659;
this['pos']['y']=_0x11c9a5+this['sinkPosY'];

},'draw':function(){
this['parent']();
ig['system']['context']['drawImage'](this['redo']['data'],this['pos']['x']-0xa,this['pos']['y']-0x9,this['redo']['width'],this['redo']['height']);

},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x2fd1fd=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x376053=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x2fd1fd=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x376053=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x2fd1fd>this['pos']['x']+this['size']['x']||_0x2fd1fd<this['pos']['x']||_0x376053>this['pos']['y']+this['size']['y']||_0x376053<this['pos']['y']?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.coin-counter')['requires']('impact.entity')['defines'](function(){
EntityCoinCounter=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'name':'coincounter','zIndex':0x6,'coin':new ig['Image']('media/graphics/GUI/coin-large.png'),'base':new ig['Image']('media/graphics/GUI/coin-counter-base.png'),'init':function(_0x128bbb,_0x511812,_0x2b10a1){
this['parent'](_0x128bbb,_0x511812,_0x2b10a1);

},'draw':function(){
var _0x3b8d37=ig['system']['context'];
_0x3b8d37['drawImage'](this['base']['data'],this['pos']['x']+0x1e0-this['base']['width'],this['pos']['y'],this['base']['width'],this['base']['height']);
_0x3b8d37['drawImage'](this['coin']['data'],this['pos']['x']+0x1e0-this['coin']['width'],this['pos']['y']+0x4,this['coin']['width'],this['coin']['height']);
_0x3b8d37['save']();
_0x3b8d37['font']='34px\x20kanit';
_0x3b8d37['fillStyle']='#000000';
_0x3b8d37['textAlign']='right';
_0x3b8d37['textBaseline']='top';
_0x3b8d37['lineWidth']=0x5;
_0x3b8d37['strokeStyle']='#000000';
_0x3b8d37['strokeText'](ig['game']['coinScore'],this['pos']['x']+0x1e0-this['coin']['width']-0x3,this['pos']['y']+0xa);
_0x3b8d37['restore']();
_0x3b8d37['save']();
_0x3b8d37['font']='34px\x20kanit';
_0x3b8d37['fillStyle']='#FFFFFF';
_0x3b8d37['textAlign']='right';
_0x3b8d37['textBaseline']='top';
_0x3b8d37['fillText'](ig['game']['coinScore'],this['pos']['x']+0x1e0-this['coin']['width']-0x3,this['pos']['y']+0xa);
_0x3b8d37['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.button-pause')['requires']('impact.entity')['defines'](function(){
EntityButtonPause=ig['Entity']['extend']({
'size':{
'x':0x35,'y':0x33
},'ignorePause':!0x0,'zIndex':0x7,'name':'pause','pauseGame':!0x1,'pauseButton':new ig['Image']('media/graphics/GUI/button-pause.png'),'isDisable':!0x1,'init':function(_0x17d16b,_0x1eb5cb,_0x37a370){
this['parent'](_0x17d16b,_0x1eb5cb,_0x37a370);
ig['game']['sortEntitiesDeferred']();
this['sinkPosY']=0x0;

},'update':function(){
this['pos']['x']=-ig['system']['canvasTranslateX'];
this['pos']['y']=-ig['system']['canvasTranslateY']+this['sinkPosY'];
if(ig['input']['released']('click')&&this['overlapWithMouseCursor']()){
if(this['isDisable'])return;
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['click']);
console['log']('click');
ig['game']['paused']?(ig['game']['resumeGame'](),this['pauseGame']=!0x1):(ig['game']['pauseGame'](),this['pauseGame']=!0x0);

}ig['input']['released']('click')&&(this['sinkPosY']=0x0);
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&(this['sinkPosY']=0x3);

},'updatePos':function(){

},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x51324d=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x530b20=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x51324d=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x530b20=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x51324d>this['pos']['x']+this['size']['x']||_0x51324d<this['pos']['x']||_0x530b20>this['pos']['y']+this['size']['y']||_0x530b20<this['pos']['y']?!0x1:!0x0;

},'draw':function(){
var _0x55ede5=ig['system']['context'];
!0x0==this['pauseGame']&&(_0x55ede5['save'](),_0x55ede5['fillStyle']='rgba(0,0,0,0.5)',_0x55ede5['fillRect'](-ig['system']['canvasTranslateX'],-ig['system']['canvasTranslateY'],ig['system']['width'],ig['system']['height']),_0x55ede5['restore']());
_0x55ede5['drawImage'](this['pauseButton']['data'],this['pos']['x']+0x3,this['pos']['y']+0x3,this['pauseButton']['width'],this['pauseButton']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.high-score-cloud')['requires']('impact.entity')['defines'](function(){
EntityHighScoreCloud=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':-0x3,'cloud':new ig['Image']('media/graphics/cloud-highscore.png'),'init':function(_0x15dfb7,_0x200124,_0x1f46dc){
this['parent'](_0x15dfb7,_0x200124,_0x1f46dc);
this['vel']['y']=0x64;

},'update':function(){
this['parent']();
0x280<this['pos']['y']-this['cloud']['height']&&this['kill']();

},'draw':function(){
ig['system']['context']['drawImage'](this['cloud']['data'],this['pos']['x']+0xf0-this['cloud']['width']/0x2,this['pos']['y']-this['cloud']['height'],this['cloud']['width'],this['cloud']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':0x5,'name':'text','init':function(_0x477a60,_0x57cc13,_0x1eaad6){
this['parent'](_0x477a60,_0x57cc13,_0x1eaad6);
this['scribble']=_0x1eaad6['scribble'];
this['timer']=new ig['Timer']();
ig['game']['babelicious']=!0x0;

},'update':function(){
0x3<this['timer']['delta']()&&(ig['game']['babelicious']=!0x1,this['kill']());

},'draw':function(){
var _0x5dbc79=ig['system']['context'];
_0x5dbc79['font']='60px\x20GILC____';
_0x5dbc79['fillStyle']='#FFFFFF';
_0x5dbc79['textAlign']='right';
_0x5dbc79['textBaseline']='bottom';
_0x5dbc79['strokeStyle']='#004C72';
_0x5dbc79['lineWidth']=0x4;
_0x5dbc79['strokeText'](this['scribble'],this['pos']['x']+0xf0+_0x5dbc79['measureText'](this['scribble'])['width']/0x2,this['pos']['y']+0xc8);
_0x5dbc79['fillText'](this['scribble'],this['pos']['x']+0xf0+_0x5dbc79['measureText'](this['scribble'])['width']/0x2,this['pos']['y']+0xc8);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popup-insurance')['requires']('impact.entity')['defines'](function(){
EntityPopupInsurance=ig['Entity']['extend']({
'name':'popupInsurance','size':{
'x':0x30,'y':0x30
},'zIndex':0x5,'popup':new ig['Image']('media/graphics/GUI/misc-popup-header.png'),'init':function(_0xd4f781,_0x5c6395,_0x9734a7){
this['parent'](_0xd4f781,_0x5c6395,_0x9734a7);

},'update':function(){
this['parent']();
0x0==ig['game']['insuranceNumber']&&(ig['game']['insurance']=!0x1,ig['game']['insuranceNumber']=0x3,this['kill']());
ig['game']['gameOver']&&this['kill']();

},'draw':function(){
var _0x510af6=ig['system']['context'];
_0x510af6['drawImage'](this['popup']['data'],this['pos']['x'],this['pos']['y'],this['popup']['width'],this['popup']['height']);
_0x510af6['font']='30px\x20GILC____';
_0x510af6['fillStyle']='#FFFFFF';
_0x510af6['textAlign']='right';
_0x510af6['textBaseline']='top';
_0x510af6['fillText'](_STRINGS['Button']['insurance2']+'\x20x'+ig['game']['insuranceNumber'],this['pos']['x']+0xf0-0x1e,this['pos']['y']+0x5);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.button-insurance')['requires']('impact.entity','game.entities.popup-insurance')['defines'](function(){
EntityButtonInsurance=ig['Entity']['extend']({
'name':'buttonInsurance','size':{
'x':0x4d,'y':0x4e
},'zIndex':0x3,'buttonInsurance':new ig['Image']('media/graphics/GUI/button-insurance.png'),'buttonBase':new ig['Image']('media/graphics/GUI/button-base-large.png'),'coin':new ig['Image']('media/graphics/GUI/coin-small.png'),'init':function(_0x17dce9,_0xef4986,_0x36f0a4){
this['parent'](_0x17dce9,_0xef4986,_0x36f0a4);
this['gameController']=ig['game']['getEntityByName']('gameController');

},'update':function(){
0x1f4>ig['game']['coinScore']&&(this['gameController']['insuranceSpawn']=!0x1,this['kill']());
ig['game']['gameOver']&&this['kill']();
ig['game']['babelicious']&&(this['gameController']['insuranceSpawn']=!0x1,this['kill']());
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&!ig['game']['insurance']&&(ig['game']['insurance']=!0x0,ig['game']['coinScore']-=0x1f4,this['popupInsurance']=ig['game']['spawnEntity'](EntityPopupInsurance,this['pos']['x']-0xf0+0x15c-152.5-0x8c,this['pos']['y']-0x69+0x280-0x30));

},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x30a6f1=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x57dbad=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x30a6f1=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x57dbad=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x30a6f1>this['pos']['x']+this['size']['x']||_0x30a6f1<this['pos']['x']||_0x57dbad>this['pos']['y']+this['size']['y']||_0x57dbad<this['pos']['y']?!0x1:!0x0;

},'draw':function(){
var _0x13191a=ig['system']['context'];
_0x13191a['drawImage'](this['buttonBase']['data'],this['pos']['x']-0x8,this['pos']['y']-0xa,this['buttonBase']['width'],this['buttonBase']['height']);
_0x13191a['drawImage'](this['buttonInsurance']['data'],this['pos']['x'],this['pos']['y'],this['buttonInsurance']['width'],this['buttonInsurance']['height']);
_0x13191a['drawImage'](this['coin']['data'],this['pos']['x']+0x34,this['pos']['y']+0x55,this['coin']['width'],this['coin']['height']);
_0x13191a['font']='30px\x20GILC____';
_0x13191a['fillStyle']='#FFFFFF';
_0x13191a['textAlign']='right';
_0x13191a['textBaseline']='top';
_0x13191a['fillText']('500',this['pos']['x']+0x30,this['pos']['y']+0x50);
_0x13191a['font']='30px\x20GILC____';
_0x13191a['fillStyle']='#FFFFFF';
_0x13191a['textAlign']='right';
_0x13191a['textBaseline']='top';
_0x13191a['fillText'](_STRINGS['Button']['insurance'],this['pos']['x']+0x57,this['pos']['y']-0x28);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popup')['requires']('impact.entity')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':0x5,'scribble':'','popup':new ig['Image']('media/graphics/GUI/misc-popup-header.png'),'timer':new ig['Timer'](),'name':'popup','init':function(_0x13e809,_0x13384e,_0x213796){
this['scribble']=_STRINGS['Game']['coindoubling'];
this['parent'](_0x13e809,_0x13384e,_0x213796);
this['timer']['reset']();

},'update':function(){
this['parent']();
0xa<this['timer']['delta']()&&(ig['game']['doubleScore']=!0x1,this['kill']());
ig['game']['gameOver']&&this['kill']();

},'draw':function(){
var _0x139791=ig['system']['context'];
_0x139791['drawImage'](this['popup']['data'],this['pos']['x'],this['pos']['y'],this['popup']['width'],this['popup']['height']);
_0x139791['font']='30px\x20GILC____';
_0x139791['fillStyle']='#FFFFFF';
_0x139791['textAlign']='right';
_0x139791['textBaseline']='top';
_0x139791['fillText'](_STRINGS['Game']['coindoubling'],this['pos']['x']+0xf0-0xf,this['pos']['y']+0x5);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.button-coin-doubler')['requires']('impact.entity','game.entities.popup')['defines'](function(){
EntityButtonCoinDoubler=ig['Entity']['extend']({
'name':'buttonCoinDoubler','size':{
'x':0x4e,'y':0x4e
},'zIndex':0x3,'buttonCoinDoubler':new ig['Image']('media/graphics/GUI/button-coin-doubler.png'),'buttonBase':new ig['Image']('media/graphics/GUI/button-base-large.png'),'coin':new ig['Image']('media/graphics/GUI/coin-small.png'),'init':function(_0x4ad96e,_0x46873b,_0x353d5c){
this['parent'](_0x4ad96e,_0x46873b,_0x353d5c);
this['gameController']=ig['game']['getEntityByName']('gameController');

},'update':function(){
0x3e8>ig['game']['coinScore']&&(this['gameController']['doublerSpawn']=!0x1,this['kill']());
ig['game']['gameOver']&&this['kill']();
ig['game']['babelicious']&&(this['gameController']['doublerSpawn']=!0x1,this['kill']());
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&!ig['game']['doubleScore']&&(ig['game']['doubleScore']=!0x0,ig['game']['coinScore']-=0x3e8,this['popup']=ig['game']['spawnEntity'](EntityPopup,this['pos']['x']-0xf0+0x15c-152.5,this['pos']['y']-0x69+0x280-0x30));

},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x105995=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x551e94=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x105995=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x551e94=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x105995>this['pos']['x']+this['size']['x']||_0x105995<this['pos']['x']||_0x551e94>this['pos']['y']+this['size']['y']||_0x551e94<this['pos']['y']?!0x1:!0x0;

},'draw':function(){
var _0x1c62b4=ig['system']['context'];
_0x1c62b4['drawImage'](this['buttonBase']['data'],this['pos']['x']-0x8,this['pos']['y']-0xa,this['buttonBase']['width'],this['buttonBase']['height']);
_0x1c62b4['drawImage'](this['buttonCoinDoubler']['data'],this['pos']['x'],this['pos']['y'],this['buttonCoinDoubler']['width'],this['buttonCoinDoubler']['height']);
_0x1c62b4['drawImage'](this['coin']['data'],this['pos']['x']+0x34,this['pos']['y']+0x55,this['coin']['width'],this['coin']['height']);
_0x1c62b4['font']='30px\x20GILC____';
_0x1c62b4['fillStyle']='#FFFFFF';
_0x1c62b4['textAlign']='right';
_0x1c62b4['textBaseline']='top';
_0x1c62b4['fillText']('1000',this['pos']['x']+0x30,this['pos']['y']+0x50);
_0x1c62b4['font']='30px\x20GILC____';
_0x1c62b4['fillStyle']='#FFFFFF';
_0x1c62b4['textAlign']='right';
_0x1c62b4['textBaseline']='top';
_0x1c62b4['fillText'](_STRINGS['Button']['coinx2'],this['pos']['x']+0x50,this['pos']['y']-0x28);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.number')['requires']('impact.entity')['defines'](function(){
EntityNumber=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':0x5,'ignoreInView':!0x0,'timerBg':new ig['Image']('media/graphics/GUI/timerbg.png'),'init':function(_0xbc75bd,_0x4518ff,_0x309c53){
this['parent'](_0xbc75bd,_0x4518ff,_0x309c53);
this['gameController']=ig['game']['getEntityByName']('gameController');

},'update':function(){
this['parent']();
this['pos']['x']=0xf0;
this['pos']['y']=-ig['system']['canvasTranslateY']+0xa;

},'draw':function(){
var _0x3fdea8=ig['system']['context'];
_0x3fdea8['save']();
_0x3fdea8['font']='50px\x20kanit';
_0x3fdea8['fillStyle']='#000000';
_0x3fdea8['textAlign']='center';
_0x3fdea8['textBaseline']='top';
_0x3fdea8['lineWidth']=0x5;
_0x3fdea8['strokeStyle']='#004C72';
_0x3fdea8['strokeText'](ig['game']['number'],this['pos']['x'],this['pos']['y']);
_0x3fdea8['restore']();
_0x3fdea8['save']();
_0x3fdea8['font']='50px\x20kanit';
_0x3fdea8['fillStyle']='#FFFFFF';
_0x3fdea8['textAlign']='center';
_0x3fdea8['textBaseline']='top';
_0x3fdea8['fillText'](ig['game']['number'],this['pos']['x'],this['pos']['y']);
_0x3fdea8['restore']();
this['timerBg']['draw'](this['pos']['x']+ig['system']['canvasTranslateX']+0x96,this['pos']['y']);
_0x3fdea8['save']();
_0x3fdea8['font']='24px\x20kanit';
_0x3fdea8['fillStyle']='#000000';
_0x3fdea8['textAlign']='center';
_0x3fdea8['textBaseline']='alphabetic';
_0x3fdea8['lineWidth']=0x4;
_0x3fdea8['strokeStyle']='#004C72';
0x1==this['gameController']['gameOverStart']['countdown']()['m']?_0x3fdea8['strokeText']('59',this['pos']['x']+ig['system']['canvasTranslateX']+0xbe,this['pos']['y']+0x2d):_0x3fdea8['strokeText'](this['gameController']['gameOverStart']['countdown']()['s'],this['pos']['x']+ig['system']['canvasTranslateX']+0xbe,this['pos']['y']+0x2d);
_0x3fdea8['restore']();
_0x3fdea8['save']();
_0x3fdea8['font']='24px\x20kanit';
_0x3fdea8['fillStyle']='#FFFFFF';
_0x3fdea8['textAlign']='center';
_0x3fdea8['textBaseline']='alphabetic';
0x1==this['gameController']['gameOverStart']['countdown']()['m']?_0x3fdea8['fillText']('59',this['pos']['x']+ig['system']['canvasTranslateX']+0xbe,this['pos']['y']+0x2d):_0x3fdea8['fillText'](this['gameController']['gameOverStart']['countdown']()['s'],this['pos']['x']+ig['system']['canvasTranslateX']+0xbe,this['pos']['y']+0x2d);
_0x3fdea8['restore']();
_0x3fdea8['save']();
_0x3fdea8['font']='14px\x20kanit';
_0x3fdea8['textAlign']='center';
_0x3fdea8['textBaseline']='alphabetic';
_0x3fdea8['lineWidth']=0x4;
_0x3fdea8['strokeStyle']='#784d0d';
_0x3fdea8['strokeText']('Time',this['pos']['x']+ig['system']['canvasTranslateX']+0xbe,this['pos']['y']+0x14);
_0x3fdea8['restore']();
_0x3fdea8['save']();
_0x3fdea8['font']='14px\x20kanit';
_0x3fdea8['fillStyle']='#f9990c';
_0x3fdea8['textAlign']='center';
_0x3fdea8['textBaseline']='alphabetic';
_0x3fdea8['fillText']('Time',this['pos']['x']+ig['system']['canvasTranslateX']+0xbe,this['pos']['y']+0x14);
_0x3fdea8['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.button-sound')['requires']('impact.entity')['defines'](function(){
EntityButtonSound=ig['Entity']['extend']({
'name':'buttonSound','size':{
'x':0x28,'y':0x28
},'soundOn':new ig['Image']('media/graphics/GUI/sound-on.png'),'soundOff':new ig['Image']('media/graphics/GUI/sound-off.png'),'ignoreInView':!0x0,'init':function(_0xe2863a,_0x23a7bb,_0x18ffaa){
this['parent'](_0xe2863a,_0x23a7bb,_0x18ffaa);
this['sinkPosY']=0x0;

},'update':function(){
this['pos']['x']=-ig['system']['canvasTranslateX']+0x8;
this['pos']['y']=-ig['system']['canvasTranslateY']+0x3d+this['sinkPosY'];
this['parent']();
ig['input']['released']('click')&&this['overlapWithMouseCursor']()&&(!0x0==ig['game']['on']?(this['supports_local_storage']()&&ig['game']['storage']['set']('sound',!0x1),ig['game']['on']=!0x1,ig['soundHandler']['setForceMuted'](!0x0),ig['soundHandler']['mute']()):!0x1==ig['game']['on']&&(this['supports_local_storage']()&&ig['game']['storage']['set']('sound',!0x0),ig['game']['on']=!0x0,ig['soundHandler']['setForceMuted'](!0x1),ig['soundHandler']['unmute']()),ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['click']));
ig['input']['released']('click')&&(this['sinkPosY']=0x0);
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&(this['sinkPosY']=0x3);

},'supports_local_storage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),'localStorage'in window&&null!==window['localStorage'];

}catch(_0x3b7697){
return!0x1;

}
},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x2bd366=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x20adb0=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x2bd366=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x20adb0=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x2bd366>this['pos']['x']+this['size']['x']||_0x2bd366<this['pos']['x']||_0x20adb0>this['pos']['y']+this['size']['y']||_0x20adb0<this['pos']['y']?!0x1:!0x0;

},'draw':function(){
var _0x51832e=ig['system']['context'];
!0x0==ig['game']['on']?_0x51832e['drawImage'](this['soundOn']['data'],this['pos']['x'],this['pos']['y'],this['soundOn']['width'],this['soundOn']['height']):!0x1==ig['game']['on']&&_0x51832e['drawImage'](this['soundOff']['data'],this['pos']['x'],this['pos']['y'],this['soundOff']['width'],this['soundOff']['height']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.tutorial')['requires']('impact.entity')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'name':'tutorial','size':{
'x':0x30,'y':0x30
},'zIndex':0x5,'popup':new ig['Image']('media/graphics/GUI/misc-popup-header.png'),'secondSentence':!0x1,'init':function(_0x159e75,_0x15923a,_0x115355){
this['parent'](_0x159e75,_0x15923a,_0x115355);
this['waitTimer']=new ig['Timer']();
this['waitTimer']['reset']();

},'update':function(){
this['parent']();
this['waitTimer']&&0.1<this['waitTimer']['delta']()&&(ig['game']['gameOver']&&this['kill'](),this['secondSentence']&&ig['input']['pressed']('click')&&this['kill'](),ig['input']['pressed']('click')&&(this['secondSentence']=!0x0));

},'draw':function(){
var _0x35b9cf=ig['system']['context'];
_0x35b9cf['drawImage'](this['popup']['data'],this['pos']['x'],this['pos']['y'],this['popup']['width'],this['popup']['height']);
_0x35b9cf['font']='20px\x20kanit';
_0x35b9cf['fillStyle']='#FFFFFF';
_0x35b9cf['textAlign']='right';
_0x35b9cf['textBaseline']='top';
this['secondSentence']?_0x35b9cf['fillText'](_STRINGS['Game']['tap2'],this['pos']['x']+0xf0+0x26,this['pos']['y']+0xc):_0x35b9cf['fillText'](_STRINGS['Game']['tap'],this['pos']['x']+0xf0-0x46,this['pos']['y']+0xc);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-over-pop-out')['requires']('impact.entity')['defines'](function(){
EntityGameOverPopOut=ig['Entity']['extend']({
'size':{
'x':0x1be,'y':0x1ea
},'zIndex':0x5,'bg':new ig['Image']('media/graphics/popup-gameover.png'),'isTweening':!0x1,'name':'gameoverpopout','init':function(_0x15b66d,_0x4d62bd,_0x4ae3b2){
this['parent'](_0x15b66d,_0x4d62bd,_0x4ae3b2);
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
ig['game']['sortEntitiesDeferred']();
this['extraPosY']=ig['system']['height']+ig['system']['canvasTranslateY'];
this['isTweening']=!0x1;
this['bgPos']={
'x':ig['system']['width']/0x2-ig['system']['canvasTranslateX']-this['size']['x']/0x2,'y':ig['system']['height']/0x2-ig['system']['canvasTranslateY']-this['size']['y']/0x2-this['extraPosY']
};
this['redo']||(this['redo']=ig['game']['spawnEntity'](EntityButtonRedo,this['bgPos']['x'],this['bgPos']['y']));
this['home']||(this['home']=ig['game']['spawnEntity'](EntityButtonHome,this['bgPos']['x'],this['bgPos']['y']));
this['supports_local_storage']()&&ig['game']['storage']['isSet']('MJS-magnificent-tower-score')&&(this['bestScoreStored']=ig['game']['storage']['get']('MJS-magnificent-tower-score'));
this['show']();

},'supports_local_storage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),'localStorage'in window&&null!==window['localStorage'];

}catch(_0x1e8a7a){
return!0x1;

}
},'update':function(){
this['bgPos']={
'x':ig['system']['width']/0x2-ig['system']['canvasTranslateX']-this['size']['x']/0x2,'y':ig['system']['height']/0x2-ig['system']['canvasTranslateY']-this['size']['y']/0x2-this['extraPosY']
};
this['redo']['updatePos'](this['bgPos']['x']+this['size']['x']/1.7,this['bgPos']['y']+this['size']['y']/1.3);
this['home']['updatePos'](this['bgPos']['x']+this['size']['x']/3.5,this['bgPos']['y']+this['size']['y']/1.3);
this['isTweening']&&(0x0<this['extraPosY']?this['extraPosY']-=0x32:(this['extraPosY']=0x0,this['isTweening']=!0x1),0x0>=this['extraPosY']&&(this['extraPosY']=0x0));

},'draw':function(){
this['parent']();
var _0x135eba=ig['system']['context'];
_0x135eba['drawImage'](this['bg']['data'],this['bgPos']['x'],this['bgPos']['y']);
_0x135eba=ig['system']['context'];
_0x135eba['font']='50px\x20kanit';
_0x135eba['fillStyle']='#F9990C';
_0x135eba['textAlign']='center';
_0x135eba['textBaseline']='top';
_0x135eba['fillText']('SCORE',this['bgPos']['x']+this['size']['x']/0x2,this['bgPos']['y']+0x28);
_0x135eba['fillText']('BEST',this['bgPos']['x']+this['size']['x']/0x2,this['bgPos']['y']+0xc8);
_0x135eba['fillStyle']='#FFFFFF';
_0x135eba['strokeStyle']='#004C72';
_0x135eba['lineWidth']=0x5;
_0x135eba['strokeText'](ig['game']['number'],this['bgPos']['x']+this['size']['x']/0x2,this['bgPos']['y']+0x6e);
_0x135eba['fillText'](ig['game']['number'],this['bgPos']['x']+this['size']['x']/0x2,this['bgPos']['y']+0x6e);
_0x135eba['strokeText'](this['bestScoreStored'],this['bgPos']['x']+this['size']['x']/0x2,this['bgPos']['y']+0x10e);
_0x135eba['fillText'](this['bestScoreStored'],this['bgPos']['x']+this['size']['x']/0x2,this['bgPos']['y']+0x10e);

},'show':function(){
this['isTweening']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game-controller')['requires']('impact.entity','game.entities.button-redo','game.entities.button-home','game.entities.button-undo','game.entities.coin-counter','game.entities.button-pause','game.entities.high-score-cloud','game.entities.text','game.entities.button-insurance','game.entities.button-coin-doubler','game.entities.number','game.entities.button-sound','game.entities.tutorial','game.entities.game-over-pop-out')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'name':'gameController','gameBackground':null,'maxVel':{
'x':0x64,'y':0x3e8
},'waitTimer':null,'canClick':!0x1,'panelOrPillar':0x2,'temp':!0x0,'insuranceSpawn':!0x1,'doublerSpawn':!0x1,'slideSpeedFactor':0x5,'cheat':!0x1,'clicks':0x0,'c':0x384,'t':null,'clickTimer':new ig['Timer'](),'gameOverStart':new ig['Timer'](),'init':function(_0x33025e,_0x96bd8e,_0x4b0854){
this['parent'](_0x33025e,_0x96bd8e,_0x4b0854);
this['waitTimer']=new ig['Timer']();
this['waitTimer']['reset']();
this['planeTimer']=new ig['Timer']();
this['planeTimer']['reset']();
this['gameOverStart']=new ig['Timer'](0x3b);
this['gameOverStart']['reset']();
ig['game']['gameOverTime']=!0x1;
ig['game']['mainGame']=this;
ig['game']['fitCount']=0x0;

},'ready':function(){
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
this['panel']=ig['game']['getEntityByName']('panel');
this['slidingPanel']=ig['game']['getEntityByName']('slidingpanel');
this['buttonUndoSpawn']=ig['game']['spawnEntity'](EntityButtonUndo,this['pos']['x']+0xf-0xc8,0x5dc);
this['buttonUndo']=ig['game']['getEntityByName']('buttonundo');
this['buttonSound']=ig['game']['getEntityByName']('buttonSound');
this['buttonPause']=ig['game']['spawnEntity'](EntityButtonPause,this['pos']['x'],this['pos']['y']);
this['buttonSound']=ig['game']['spawnEntity'](EntityButtonSound,this['pos']['x']+0x8,this['pos']['y']+0x33+0xa);
this['number']=ig['game']['spawnEntity'](EntityNumber,this['pos']['x']+0xf0,this['pos']['y']+0xa);
this['canClick']=!0x0;
this['supports_local_storage']()&&ig['game']['storage']['isSet']('MJS-magnificent-tower-score')&&(ig['game']['highestScore']=ig['game']['storage']['get']('MJS-magnificent-tower-score'));

},'supports_local_storage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),'localStorage'in window&&null!==window['localStorage'];

}catch(_0x16ddb0){
return!0x1;

}
},'update':function(){
this['parent']();
ig['game']['getEntitiesByType']('EntityPillar');
if(this['waitTimer']&&0.1<this['waitTimer']['delta']()){
if('undefined'!==ig['game']['highestScore']&&ig['game']['number']>ig['game']['highestScore'])for(;
this['temp'];
)this['highScoreCloud']=ig['game']['spawnEntity'](EntityHighScoreCloud,this['pos']['x'],this['pos']['y']),this['text']=ig['game']['spawnEntity'](EntityText,this['pos']['x'],this['pos']['y']+0x64,{
'scribble':_STRINGS['Game']['excellent']
}),this['temp']=!0x1;
0x0<this['gameOverStart']['delta']()&&(ig['game']['gameOver']=!0x0,ig['game']['gameOverTime']=!0x0,this['gameOverStart']['pause']());
if(ig['game']['gameOver']){
if(this['gameOverStart']['pause'](),!this['gameBackground']['isTweening']&&0x0==this['gameBackground']['gamePos']['y']||!this['gameBackground']['isTweening']&&0x0==!this['gameBackground']['gamePos']['y'])this['gameBackground']['tweenDown'](-0x1*this['gameBackground']['gamePos']['y'],0x2),this['gameBackground']['isTweening']=!0x0;

}else{
if(this['cheat'])this['clickTimer']&&0x3<this['clickTimer']['delta']()&&this['clickTimer']['reset'](),0x72<=this['slidingPanel']['pos']['x']&&0x78>=this['slidingPanel']['pos']['x']&&this['activateOnClick']();
else if(this['checkClicks']()&&!this['buttonUndo']['overlapWithMouseCursor']()&&!this['buttonSound']['overlapWithMouseCursor']()&&(ig['game']['paused']||!this['buttonPause']['overlapWithMouseCursor']()))this['buttonCoinDoubler']=ig['game']['getEntityByName']('buttonCoinDoubler'),this['buttonInsurance']=ig['game']['getEntityByName']('buttonInsurance'),this['buttonCoinDoubler']?this['buttonInsurance']?!this['buttonCoinDoubler']['overlapWithMouseCursor']()&&!this['buttonInsurance']['overlapWithMouseCursor']()&&(this['activateOnClick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0):this['buttonCoinDoubler']['overlapWithMouseCursor']()||(this['activateOnClick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0):this['buttonInsurance']?this['buttonInsurance']['overlapWithMouseCursor']()||(this['activateOnClick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0):(this['regeneration']=ig['game']['getEntityByName']('regeneration'))?this['regeneration']['regenerationPress']||(this['activateOnClick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0):(this['activateOnClick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0);
0x3==this['clicks']&&(this['buttonUndo']['pos']['x']=this['pos']['x']+0xf);

}
}this['timer']&&0x1<this['timer']['delta']()&&(ig['game']['undoDelay']=!0x1);

},'clickOverride':function(){
if(this['checkClicks']()&&!this['buttonUndo']['overlapWithMouseCursor']()&&!this['buttonSound']['overlapWithMouseCursor']()&&(ig['game']['paused']||!this['buttonPause']['overlapWithMouseCursor']()))this['buttonCoinDoubler']=ig['game']['getEntityByName']('buttonCoinDoubler'),this['buttonInsurance']=ig['game']['getEntityByName']('buttonInsurance'),this['buttonCoinDoubler']?this['buttonInsurance']?!this['buttonCoinDoubler']['overlapWithMouseCursor']()&&!this['buttonInsurance']['overlapWithMouseCursor']()&&(this['activateOnClick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0):this['buttonCoinDoubler']['overlapWithMouseCursor']()||(this['activateOnCLick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0):this['buttonInsurance']?this['buttonInsurance']['overlapWithMouseCursor']()||(this['activateOnClick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0):(this['regeneration']=ig['game']['getEntityByName']('regeneration'))?this['regeneration']['regenerationPress']||(this['activateOnClick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0):(this['activateOnClick'](),this['timer']=new ig['Timer'](),this['timer']['reset'](),ig['game']['undoDelay']=!0x0);

},'activateOnClick':function(){
ig['game']['clickDelay']||(0x1f4>this['slidingPanel']['slideSpeed']&&(this['slidingPanel']['slideSpeed']+=this['slideSpeedFactor']),0x1==this['panelOrPillar']%0x2?0.7>Math['random']()?this['slidingPanel']['putPanel']():this['slidingPanel']['putPillar']():this['slidingPanel']['putPanel'](),this['panelOrPillar']+=0x1,this['slidingPanel']['resetSlidingPanel'](),this['gameBackground']['isTweening']||('panel'==ig['game']['entityArray'][ig['game']['entityArray']['length']-0x1]['name']?this['gameBackground']['tweenDown'](0x42,0.5):this['gameBackground']['tweenDown'](0x3b,0.5),this['gameBackground']['isTweening']=!0x0),ig['game']['insurance']&&(ig['game']['insuranceNumber']-=0x1),this['clicks']+=0x1);

},'checkWinCondition':function(){

},'check':function(){

},'checkClicks':function(){
if(ig['input']['pressed']('click')&&this['canClick'])return!0x0;

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pillar')['requires']('impact.entity')['defines'](function(){
EntityPillar=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':0x1,'gameBackground':null,'isTweening':!0x1,'tween1':null,'posToTween':0xa,'name':'pillar','column':0x0,'toTheLeft':!0x1,'numOfPillarInBetween':0x0,'spaceWidth':0x5,'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'gameController':null,'currentPosition':{
'x':0x0,'y':0x0
},'panel1col':new ig['Image']('media/graphics/floors/panel1-21.png'),'panel2col':new ig['Image']('media/graphics/floors/panel1-21.png'),'panel3col':new ig['Image']('media/graphics/floors/panel1-21.png'),'panel4col':new ig['Image']('media/graphics/floors/panel1-21.png'),'statue1':new ig['Image']('media/graphics/misc\x20elements\x20on\x20floors/statue.png'),'statue2':new ig['Image']('media/graphics/misc\x20elements\x20on\x20floors/statue2.png'),'bush1':new ig['Image']('media/graphics/misc\x20elements\x20on\x20floors/bush1.png'),'bush2':new ig['Image']('media/graphics/misc\x20elements\x20on\x20floors/bush2.png'),'tree1':new ig['Image']('media/graphics/misc\x20elements\x20on\x20floors/tree1.png'),'tree2':new ig['Image']('media/graphics/misc\x20elements\x20on\x20floors/tree2.png'),'init':function(_0x1c9955,_0x566097,_0x2eac11){
this['parent'](_0x1c9955,_0x566097,_0x2eac11);
this['stackingSound']=!0x1;
ig['game']['sortEntitiesDeferred']();
ig['game']['entityArray']['push'](this);
_0x2eac11['velocityY']&&(this['velocityY']=_0x2eac11['velocityY'],this['vel']['y']=this['velocityY']);
this['gameController']=ig['game']['getEntityByName']('gameController');
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
this['panel']=ig['game']['getEntityByName']('panel');
ig['game']['insurance']?(this['column']=Math['floor'](0x4*Math['random']()+0x1),this['pillarLength']=ig['game']['slidingLength'][ig['game']['slidingLength']['length']-0x1],ig['game']['number']+=0x1):this['pillarLength']=this['pillarToUse'](this['pillarLengthFn']());
!ig['game']['gameOver']&&!ig['game']['insurance']?(this['toTheLeft']?(_0x1c9955=ig['game']['panelPosX1']-ig['game']['sliderPosX1'],_0x566097=ig['game']['sliderPosX1']):(_0x1c9955=ig['game']['sliderPosX2']-ig['game']['panelPosX2'],_0x566097=ig['game']['panelPosX2']),this['chopRect']=ig['game']['spawnEntity'](EntityChopRect,_0x566097,this['pos']['y'],{
'spawnLength':_0x1c9955,'toTheLeft':this['toTheLeft'],'panel':!0x1
})):ig['game']['gameOver']&&(_0x566097=ig['game']['sliderPosX1'],this['chopRect']=ig['game']['spawnEntity'](EntityChopRect,_0x566097,this['pos']['y'],{
'spawnLength':0x15,'toTheLeft':this['toTheLeft'],'panel':!0x1
}));
this['size']['x']=this['pillarLength'];
this['size']['y']=0x38;
switch(this['column']){
case 0x1:this['numOfPillarInBetween']=Math['floor']((this['size']['x']-0x2*this['panel1col']['width']-this['spaceWidth'])/(this['spaceWidth']+this['panel1col']['width']));
this['spaceWidth']=(this['size']['x']-0x2*this['panel1col']['width']-this['numOfPillarInBetween']*this['panel1col']['width'])/(this['numOfPillarInBetween']+0x1);
ig['game']['brazierPos1']=this['pos']['x']+this['panel1col']['width']+this['spaceWidth']/0x2;
ig['game']['brazierPos2']=this['pos']['x']+this['size']['x']-this['panel1col']['width']-this['spaceWidth']/0x2;
break;
case 0x2:this['numOfPillarInBetween']=Math['floor']((this['size']['x']-0x2*this['panel2col']['width']-this['spaceWidth'])/(this['spaceWidth']+this['panel2col']['width']));
this['spaceWidth']=(this['size']['x']-0x2*this['panel2col']['width']-this['numOfPillarInBetween']*this['panel2col']['width'])/(this['numOfPillarInBetween']+0x1);
ig['game']['brazierPos1']=this['pos']['x']+this['panel2col']['width']+this['spaceWidth']/0x2;
ig['game']['brazierPos2']=this['pos']['x']+this['size']['x']-this['panel2col']['width']-this['spaceWidth']/0x2;
break;
case 0x3:this['numOfPillarInBetween']=Math['floor']((this['size']['x']-0x2*this['panel3col']['width']-this['spaceWidth'])/(this['spaceWidth']+this['panel3col']['width']));
this['spaceWidth']=(this['size']['x']-0x2*this['panel3col']['width']-this['numOfPillarInBetween']*this['panel3col']['width'])/(this['numOfPillarInBetween']+0x1);
ig['game']['brazierPos1']=this['pos']['x']+this['panel3col']['width']+this['spaceWidth']/0x2;
ig['game']['brazierPos2']=this['pos']['x']+this['size']['x']-this['panel3col']['width']-this['spaceWidth']/0x2;
break;
case 0x4:this['numOfPillarInBetween']=Math['floor']((this['size']['x']-0x2*this['panel4col']['width']-this['spaceWidth'])/(this['spaceWidth']+this['panel4col']['width'])),this['spaceWidth']=(this['size']['x']-0x2*this['panel4col']['width']-this['numOfPillarInBetween']*this['panel4col']['width'])/(this['numOfPillarInBetween']+0x1),ig['game']['brazierPos1']=this['pos']['x']+this['panel4col']['width']+this['spaceWidth']/0x2,ig['game']['brazierPos2']=this['pos']['x']+this['size']['x']-this['panel4col']['width']-this['spaceWidth']/0x2;

}0x1==ig['game']['insuranceNumber']&&(ig['game']['panelPosX1']=this['pos']['x'],ig['game']['panelPosX2']=ig['game']['sliderPosX2']);
!ig['game']['insurance']&&!ig['game']['gameOver']&&(this['toTheLeft']?(this['pos']['x']=ig['game']['sliderPosX2']-this['size']['x'],ig['game']['panelPosX1']=this['pos']['x'],ig['game']['panelPosX2']=ig['game']['sliderPosX2']):(ig['game']['panelPosX1']=this['pos']['x'],ig['game']['panelPosX2']=this['pos']['x']+this['size']['x']),ig['game']['panelPosArray']['push']([ig['game']['panelPosX1'],ig['game']['panelPosX2']]));
this['statueDice']=0x2*Math['random']()+0x1;
this['greenDice1']=this['getRandomInt'](0x0,this['size']['x']-0x1f);
this['greenDice2']=this['getRandomInt'](0x0,this['size']['x']-0x1f);
0x14==ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x2-x1)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x2-x1)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['towergod']
}));

},'getRandomInt':function(_0x359f0a,_0x5e4c98){
return Math['floor'](Math['random']()*(_0x5e4c98-_0x359f0a+0x1))+_0x359f0a;

},'pillarLengthFn':function(){
x1=ig['game']['sliderPosX1'];
x2=ig['game']['sliderPosX2'];
x3=ig['game']['panelPosX1'];
x4=ig['game']['panelPosX2'];
if(0x1>Math['pow'](x1-x3,0x2)&&0x1>Math['pow'](x2-x4,0x2))return 0xb<=x2-x1?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x2-x1)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x2-x1)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['perfect']
})):this['resetFitCount'](),x2-x1;
if(0x0<x1-x3&&0x0<x1-x4&&0x0<x2-x3&&0x0<x2-x4||0x0>x1-x3&&0x0>x1-x4&&0x0>x2-x3&&0x0>x2-x4)return 0x0;
if(0x0>x1-x4&&0x0<x1-x3)return 0xb<=x4-x1&&(0x5>=Math['abs'](x2-x4)?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x4-x1)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x4-x1)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['perfect']
})):0xa>=Math['abs'](x2-x4)?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x4-x1)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x4-x1)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['good']
})):this['resetFitCount']()),x4-x1;
if(0x0<x2-x3&&0x0>x1-x3)return 0xb<=x2-x3&&(0x5>=Math['abs'](x3-x1)?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x2-x3)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x2-x3)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['perfect']
})):0xa>=Math['abs'](x3-x1)?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x2-x3)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x2-x3)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['good']
})):this['resetFitCount']()),this['toTheLeft']=!0x0,x2-x3;

},'pillarToUse':function(_0x51e8d1){
this['column']=Math['floor'](0x4*Math['random']()+0x1);
0xb>_0x51e8d1?(ig['game']['gameOver']=!0x0,this['supports_local_storage']()&&(ig['game']['storage']['isSet']('MJS-magnificent-tower-score')?ig['game']['number']>ig['game']['storage']['get']('MJS-magnificent-tower-score')&&ig['game']['storage']['set']('MJS-magnificent-tower-score',ig['game']['number']):ig['game']['storage']['set']('MJS-magnificent-tower-score',ig['game']['number'])),this['kill']()):0xb<=_0x51e8d1&&0x1f>_0x51e8d1?(ig['game']['coinScore']+=0x14,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x14)):0x1f<=_0x51e8d1&&0x47>_0x51e8d1?(ig['game']['coinScore']+=0x28,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x28)):0x47<=_0x51e8d1&&0x6f>_0x51e8d1?(ig['game']['coinScore']+=0x3c,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x3c)):0x6f<=_0x51e8d1&&0x97>_0x51e8d1?(ig['game']['coinScore']+=0x50,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x50)):0x97<=_0x51e8d1&&0xbf>_0x51e8d1?(ig['game']['coinScore']+=0x64,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x64)):0xbf<=_0x51e8d1&&0xe7>_0x51e8d1?(ig['game']['coinScore']+=0x78,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x78)):0xe7<=_0x51e8d1&&(ig['game']['coinScore']+=0x8c,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x8c));
return _0x51e8d1;

},'playSparkle':function(){
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['stackingSound']);
switch(ig['game']['fitCount']){
case 0x0:ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['sparkle1']);
break;
case 0x1:ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['sparkle2']);
break;
case 0x2:ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['sparkle3']);
break;
default:ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['sparkle3']);

}ig['game']['fitCount']++;

},'resetFitCount':function(){
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['stackingSound']);
ig['game']['fitCount']=0x0;

},'supports_local_storage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),'localStorage'in window&&null!==window['localStorage'];

}catch(_0x1100d9){
return!0x1;

}
},'update':function(){
this['parent']();
this['gameBackground']&&(this['pos']['y']+=this['gameBackground']['bgDy']);
this['vel']['y']=0x0;

},'draw':function(){
var _0x508b44=ig['system']['context'];
if(0x27>=this['pillarLength'])switch(this['column']){
case 0x1:_0x508b44['drawImage'](this['panel1col']['data'],this['pos']['x'],this['pos']['y']-0x2,this['panel1col']['width'],this['panel1col']['height']+0x2);
break;
case 0x2:_0x508b44['drawImage'](this['panel1col']['data'],this['pos']['x'],this['pos']['y']-0x2,this['panel1col']['width'],this['panel1col']['height']+0x2);
break;
case 0x3:_0x508b44['drawImage'](this['panel3col']['data'],this['pos']['x'],this['pos']['y']-0x2,this['panel3col']['width'],this['panel3col']['height']+0x2);
break;
case 0x4:_0x508b44['drawImage'](this['panel4col']['data'],this['pos']['x'],this['pos']['y']-0x2,this['panel4col']['width'],this['panel4col']['height']+0x2);

}else switch(this['column']){
case 0x1:_0x508b44['drawImage'](this['panel1col']['data'],this['pos']['x'],this['pos']['y']-0x2,this['panel1col']['width'],this['panel1col']['height']+0x2);
for(var _0x2bc689=0x0;
_0x2bc689<this['numOfPillarInBetween'];
_0x2bc689++)_0x508b44['drawImage'](this['panel1col']['data'],this['pos']['x']+(_0x2bc689+0x1)*(this['spaceWidth']+this['panel1col']['width']),this['pos']['y']-0x2,this['panel1col']['width'],this['panel1col']['height']+0x2);
_0x508b44['drawImage'](this['panel1col']['data'],this['pos']['x']+this['size']['x']-this['panel1col']['width'],this['pos']['y']-0x2,this['panel1col']['width'],this['panel1col']['height']+0x2);
break;
case 0x2:_0x508b44['drawImage'](this['panel2col']['data'],this['pos']['x'],this['pos']['y']-0x2,this['panel2col']['width'],this['panel2col']['height']+0x2);
for(_0x2bc689=0x0;
_0x2bc689<this['numOfPillarInBetween'];
_0x2bc689++)_0x508b44['drawImage'](this['panel2col']['data'],this['pos']['x']+(_0x2bc689+0x1)*(this['spaceWidth']+this['panel2col']['width']),this['pos']['y']-0x2,this['panel2col']['width'],this['panel2col']['height']+0x2);
_0x508b44['drawImage'](this['panel2col']['data'],this['pos']['x']+this['size']['x']-this['panel2col']['width'],this['pos']['y']-0x2,this['panel2col']['width'],this['panel2col']['height']+0x2);
break;
case 0x3:_0x508b44['drawImage'](this['panel3col']['data'],this['pos']['x'],this['pos']['y']-0x2,this['panel3col']['width'],this['panel3col']['height']+0x2);
for(_0x2bc689=0x0;
_0x2bc689<this['numOfPillarInBetween'];
_0x2bc689++)_0x508b44['drawImage'](this['panel3col']['data'],this['pos']['x']+(_0x2bc689+0x1)*(this['spaceWidth']+this['panel3col']['width']),this['pos']['y']-0x2,this['panel3col']['width'],this['panel3col']['height']+0x2);
_0x508b44['drawImage'](this['panel3col']['data'],this['pos']['x']+this['size']['x']-this['panel3col']['width'],this['pos']['y']-0x2,this['panel3col']['width'],this['panel3col']['height']+0x2);
break;
case 0x4:_0x508b44['drawImage'](this['panel4col']['data'],this['pos']['x'],this['pos']['y']-0x2,this['panel4col']['width'],this['panel4col']['height']+0x2);
for(_0x2bc689=0x0;
_0x2bc689<this['numOfPillarInBetween'];
_0x2bc689++)_0x508b44['drawImage'](this['panel4col']['data'],this['pos']['x']+(_0x2bc689+0x1)*(this['spaceWidth']+this['panel4col']['width']),this['pos']['y']-0x2,this['panel4col']['width'],this['panel4col']['height']+0x2);
_0x508b44['drawImage'](this['panel4col']['data'],this['pos']['x']+this['size']['x']-this['panel4col']['width'],this['pos']['y']-0x2,this['panel4col']['width'],this['panel4col']['height']+0x2);

}
},'check':function(){
this['vel']['y']=0x0;
this['stackingSound']||ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['stackingSound']);
this['stackingSound']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.chop-rect')['requires']('impact.entity')['defines'](function(){
EntityChopRect=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':0x3,'maxVel':{
'x':0x12c,'y':0x12c
},'name':'choprect','init':function(_0x3900f9,_0x2eef06,_0x3dacbb){
this['parent'](_0x3900f9,_0x2eef06,_0x3dacbb);
this['spawnLength']=_0x3dacbb['spawnLength'];
this['toTheLeft']=_0x3dacbb['toTheLeft'];
this['panel']=_0x3dacbb['panel'];
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
0x1>=this['spawnLength']&&(this['spawnLength']=0x15);
this['animSheet']=new ig['AnimationSheet']('media/graphics/floors/panel6-241.png',this['spawnLength'],0x39);
this['addAnim']('idle',0.1,[0x0]);
this['currentAnim']['angle']=this['toTheLeft']?-0.01111*Math['PI']:0.01111*Math['PI'];
this['currentAnim']['alpha']=0.85;

},'update':function(){
this['parent']();
this['pos']['y']+=this['gameBackground']['bgDy'];
this['vel']['y']=0x12c;
0x2bc<this['pos']['y']&&this['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.sparkle')['requires']('impact.entity')['defines'](function(){
EntitySparkle=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':0x6,'animSheet':new ig['AnimationSheet']('media/graphics/sparkles-anim/sparkles_1_5x2.png',0xca,0xaa),'init':function(_0x46db31,_0x237a13,_0x241248){
this['parent'](_0x46db31,_0x237a13,_0x241248);
this['timer']=new ig['Timer']();
this['timer']['reset']();
this['addAnim']('idle',0.05,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9]);
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');

},'update':function(){
this['parent']();
this['pos']['y']+=this['gameBackground']['bgDy'];
0.45<this['timer']['delta']()&&this['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.perfect-text')['requires']('impact.entity')['defines'](function(){
EntityPerfectText=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':0x7,'init':function(_0x9a9ad3,_0x544326,_0x370316){
this['parent'](_0x9a9ad3,_0x544326,_0x370316);
this['scribble']=_0x370316['scribble'];
this['timer']=new ig['Timer']();
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');

},'update':function(){
this['parent']();
this['pos']['y']+=this['gameBackground']['bgDy'];
0.5<this['timer']['delta']()&&this['kill']();

},'draw':function(){
var _0x122b5b=ig['system']['context'];
_0x122b5b['font']='40px\x20GILC____';
_0x122b5b['fillStyle']='#FFFFFF';
_0x122b5b['textAlign']='center';
_0x122b5b['textBaseline']='top';
_0x122b5b['strokeStyle']='#004C72';
_0x122b5b['lineWidth']=0x4;
_0x122b5b['strokeText'](this['scribble'],this['pos']['x'],this['pos']['y']);
_0x122b5b['fillText'](this['scribble'],this['pos']['x'],this['pos']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.panel')['requires']('impact.entity','game.entities.pillar','game.entities.chop-rect','game.entities.sparkle','game.entities.perfect-text')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'zIndex':0x1,'name':'panel','toTheLeft':!0x1,'brazier1Appear':!0x1,'brazier2Appear':!0x1,'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['B'],'panel1':new ig['Image']('media/graphics/floors/panel1-241.png'),'panel2':new ig['Image']('media/graphics/floors/panel2-241.png'),'panel3':new ig['Image']('media/graphics/floors/panel3-241.png'),'panel4':new ig['Image']('media/graphics/floors/panel4-241.png'),'panel5':new ig['Image']('media/graphics/floors/panel5-241.png'),'panels':[[],[new ig['Image']('media/graphics/floors/panel1-241.png'),new ig['Image']('media/graphics/floors/panel1-201.png'),new ig['Image']('media/graphics/floors/panel1-161.png'),new ig['Image']('media/graphics/floors/panel1-121.png'),new ig['Image']('media/graphics/floors/panel1-81.png')],[new ig['Image']('media/graphics/floors/panel2-241.png'),new ig['Image']('media/graphics/floors/panel2-201.png'),new ig['Image']('media/graphics/floors/panel2-161.png'),new ig['Image']('media/graphics/floors/panel2-121.png'),new ig['Image']('media/graphics/floors/panel2-81.png')],[new ig['Image']('media/graphics/floors/panel3-241.png'),new ig['Image']('media/graphics/floors/panel3-201.png'),new ig['Image']('media/graphics/floors/panel3-161.png'),new ig['Image']('media/graphics/floors/panel3-121.png'),new ig['Image']('media/graphics/floors/panel3-81.png')],[new ig['Image']('media/graphics/floors/panel4-241.png'),new ig['Image']('media/graphics/floors/panel4-201.png'),new ig['Image']('media/graphics/floors/panel4-161.png'),new ig['Image']('media/graphics/floors/panel4-121.png'),new ig['Image']('media/graphics/floors/panel4-81.png')],[new ig['Image']('media/graphics/floors/panel5-241.png'),new ig['Image']('media/graphics/floors/panel5-201.png'),new ig['Image']('media/graphics/floors/panel5-161.png'),new ig['Image']('media/graphics/floors/panel5-121.png'),new ig['Image']('media/graphics/floors/panel5-81.png')]],'fire':new ig['Image']('media/graphics/checkpoint-fire.png'),'brazier':new ig['Image']('media/graphics/misc\x20elements\x20on\x20floors/brazier.png'),'brazierImage1':new ig['Image']('media/graphics/checkpoint.png'),'brazierImage2':new ig['Image']('media/graphics/checkpoint-brazier.png'),'init':function(_0x3ee3be,_0x40f74d,_0x37dc03){
this['parent'](_0x3ee3be,_0x40f74d,_0x37dc03);
this['stackingSound']=!0x1;
ig['game']['entityArray']['push'](this);
_0x37dc03['velocityY']&&(this['velocityY']=_0x37dc03['velocityY'],this['vel']['y']=this['velocityY']);
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
ig['game']['sortEntitiesDeferred']();
ig['game']['insurance']?(this['pillarLength']=ig['game']['slidingLength'][ig['game']['slidingLength']['length']-0x1],ig['game']['number']+=0x1):this['pillarLength']=this['panelToUse'](this['pillarLengthFn']());
!ig['game']['gameOver']&&!ig['game']['insurance']?(this['toTheLeft']?(_0x3ee3be=ig['game']['panelPosX1']-ig['game']['sliderPosX1'],_0x40f74d=ig['game']['sliderPosX1']):(_0x3ee3be=ig['game']['sliderPosX2']-ig['game']['panelPosX2'],_0x40f74d=ig['game']['panelPosX2']),this['chopRect']=ig['game']['spawnEntity'](EntityChopRect,_0x40f74d,this['pos']['y'],{
'spawnLength':_0x3ee3be,'toTheLeft':this['toTheLeft'],'panel':!0x0
})):ig['game']['gameOver']&&(_0x40f74d=ig['game']['sliderPosX1'],this['chopRect']=ig['game']['spawnEntity'](EntityChopRect,_0x40f74d,this['pos']['y'],{
'spawnLength':0x15,'toTheLeft':this['toTheLeft'],'panel':!0x1
}));
this['size']['x']=this['pillarLength'];
this['size']['y']=0x3a;
!ig['game']['insurance']&&!ig['game']['gameOver']&&(this['toTheLeft']?(this['pos']['x']=ig['game']['sliderPosX2']-this['size']['x'],ig['game']['panelPosX1']=this['pos']['x'],ig['game']['panelPosX2']=ig['game']['sliderPosX2']):(ig['game']['panelPosX1']=this['pos']['x'],ig['game']['panelPosX2']=this['pos']['x']+this['size']['x']),ig['game']['panelPosArray']['push']([ig['game']['panelPosX1'],ig['game']['panelPosX2']]));
this['panelChoice']=this['getRandomInt'](0x1,0x4);
if(0xb==ig['game']['number']||0x15==ig['game']['number']||0x1f==ig['game']['number']||0x29==ig['game']['number']||0x33==ig['game']['number']||0x3d==ig['game']['number']||0x47==ig['game']['number']||0x51==ig['game']['number'])this['checkPoint']=!0x0;
ig['game']['brazierPos1']>=this['pos']['x']&&ig['game']['brazierPos1']<=this['pos']['x']+this['size']['x']&&-0x64!=ig['game']['brazierPos1']&&(this['brazier1Appear']=!0x0,this['brazier1']=ig['game']['brazierPos1']);
ig['game']['brazierPos2']>=this['pos']['x']&&ig['game']['brazierPos2']<=this['pos']['x']+this['size']['x']&&-0x64!=ig['game']['brazierPos2']&&(this['brazier2Appear']=!0x0,this['brazier2']=ig['game']['brazierPos2']);
0x14==ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x2-x1)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x2-x1)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['towergod']
}));

},'getRandomInt':function(_0x53643a,_0x3df9c6){
return Math['floor'](Math['random']()*(_0x3df9c6-_0x53643a+0x1))+_0x53643a;

},'pillarLengthFn':function(){
x1=ig['game']['sliderPosX1'];
x2=ig['game']['sliderPosX2'];
x3=ig['game']['panelPosX1'];
x4=ig['game']['panelPosX2'];
if(0x1>Math['pow'](x1-x3,0x2)&&0x1>Math['pow'](x2-x4,0x2))return 0xb<=x2-x1?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x2-x1)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x2-x1)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['perfect']
})):this['resetFitCount'](),x2-x1;
if(0x0<x1-x3&&0x0<x1-x4&&0x0<x2-x3&&0x0<x2-x4||0x0>x1-x3&&0x0>x1-x4&&0x0>x2-x3&&0x0>x2-x4)return 0x0;
if(0x0>x1-x4&&0x0<x1-x3)return 0xb<=x4-x1&&(0x5>=Math['abs'](x2-x4)?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x4-x1)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x4-x1)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['perfect']
})):0xa>=Math['abs'](x2-x4)?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x4-x1)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x4-x1)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['good']
})):this['resetFitCount']()),x4-x1;
if(0x0<x2-x3&&0x0>x1-x3)return 0xb<=x2-x3&&(0x5>=Math['abs'](x3-x1)?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x2-x3)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x2-x3)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['perfect']
})):0xa>=Math['abs'](x3-x1)?0x13!=ig['game']['number']&&(this['sparkle']=ig['game']['spawnEntity'](EntitySparkle,this['pos']['x']+(x2-x3)/0x2-0x65,this['pos']['y']),this['playSparkle'](),this['perfectText']=ig['game']['spawnEntity'](EntityPerfectText,this['pos']['x']+(x2-x3)/0x2,this['pos']['y']+0x3a,{
'scribble':_STRINGS['Game']['good']
})):this['resetFitCount']()),this['toTheLeft']=!0x0,x2-x3;

},'panelToUse':function(_0x443d23){
0xb>_0x443d23?(ig['game']['gameOver']=!0x0,this['supports_local_storage']()&&(ig['game']['storage']['isSet']('MJS-magnificent-tower-score')?ig['game']['number']>ig['game']['storage']['get']('MJS-magnificent-tower-score')&&ig['game']['storage']['set']('MJS-magnificent-tower-score',ig['game']['number']):ig['game']['storage']['set']('MJS-magnificent-tower-score',ig['game']['number'])),this['kill']()):0xb<=_0x443d23&&0x1f>_0x443d23?(ig['game']['coinScore']+=0x14,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x14)):0x1f<=_0x443d23&&0x47>_0x443d23?(ig['game']['coinScore']+=0x28,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x28)):0x47<=_0x443d23&&0x6f>_0x443d23?(ig['game']['coinScore']+=0x3c,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x3c)):0x6f<=_0x443d23&&0x97>_0x443d23?(ig['game']['coinScore']+=0x50,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x50)):0x97<=_0x443d23&&0xbf>_0x443d23?(ig['game']['coinScore']+=0x64,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x64)):0xbf<=_0x443d23&&0xe7>_0x443d23?(ig['game']['coinScore']+=0x78,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x78)):0xe7<=_0x443d23&&(ig['game']['coinScore']+=0x8c,ig['game']['number']+=0x1,ig['game']['doubleScore']&&(ig['game']['coinScore']+=0x8c));
return _0x443d23;

},'playSparkle':function(){
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['stackingSound']);
switch(ig['game']['fitCount']){
case 0x0:ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['sparkle1']);
break;
case 0x1:ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['sparkle2']);
break;
case 0x2:ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['sparkle3']);
break;
default:ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['sparkle3']);

}ig['game']['fitCount']++;

},'resetFitCount':function(){
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['stackingSound']);
ig['game']['fitCount']=0x0;

},'supports_local_storage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),'localStorage'in window&&null!==window['localStorage'];

}catch(_0x5f394b){
return!0x1;

}
},'update':function(){
this['parent']();
this['gameBackground']&&(this['pos']['y']+=this['gameBackground']['bgDy']);
this['vel']['y']=0x0;

},'check':function(){
this['vel']['y']=0x0;
this['stackingSound']=!0x0;

},'draw':function(){
this['parent']();
var _0x2e39a3=ig['system']['context'],_0x20352c=0x4;
0xc8<this['pillarLength']?_0x20352c=0x0:0xa0<this['pillarLength']?_0x20352c=0x1:0x50<this['pillarLength']&&(_0x20352c=0x2);
_0x2e39a3['drawImage'](this['panels'][this['panelChoice']][_0x20352c]['data'],this['pos']['x'],this['pos']['y']-0xa,this['pillarLength'],0x44);
!0x0==this['checkPoint']&&(_0x2e39a3['drawImage'](this['fire']['data'],this['pos']['x']+this['size']['x']/0x2-this['fire']['width']/0x2,this['pos']['y']+this['size']['y']/0x2-this['fire']['height']/0x2,this['fire']['width'],this['fire']['height']),_0x2e39a3['drawImage'](this['brazierImage1']['data'],this['pos']['x']-this['brazierImage1']['width'],this['pos']['y']+this['size']['y']/0x2-this['brazierImage1']['height']/0x2,this['brazierImage1']['width'],this['brazierImage1']['height']),_0x2e39a3['drawImage'](this['brazierImage2']['data'],this['pos']['x']+this['size']['x'],this['pos']['y']+this['size']['y']/0x2-this['brazierImage2']['height']/0x2,this['brazierImage2']['width'],this['brazierImage2']['height']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.sliding-panel')['requires']('impact.entity','game.entities.panel','game.entities.pillar')['defines'](function(){
EntitySlidingPanel=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'slideSpeed':0xc8,'slider':0xf1,'name':'slidingpanel','zIndex':0x3,'sliding':new ig['Image']('media/graphics/floors/panel6-241.png'),'sliding241':new ig['Image']('media/graphics/floors/panel6-241.png'),'sliding201':new ig['Image']('media/graphics/floors/panel6-201.png'),'sliding161':new ig['Image']('media/graphics/floors/panel6-161.png'),'sliding121':new ig['Image']('media/graphics/floors/panel6-121.png'),'sliding81':new ig['Image']('media/graphics/floors/panel6-81.png'),'sliding41':new ig['Image']('media/graphics/floors/panel6-41.png'),'sliding21':new ig['Image']('media/graphics/floors/panel6-21.png'),'building':new ig['Image']('media/graphics/base-building.png'),'slidingDistance':0x0,'init':function(_0x248cf1,_0x2a21c2,_0x169c21){
this['parent'](_0x248cf1,_0x2a21c2,_0x169c21);

},'ready':function(){
this['gameBackground']=ig['game']['getEntityByName']('gameBackground');
this['gameController']=ig['game']['getEntityByName']('gameController');
this['panel']=ig['game']['getEntityByName']('panel');
this['pillar']=ig['game']['getEntityByName']('pillar');
this['pos']['y']+=0x280-this['gameBackground']['ground']['height']-this['building']['height']-this['sliding']['height']+0x2d;

},'update':function(){
this['parent']();
ig['game']['gameOver']?(this['slider']=0x0,this['size']['x']=0x0):this['size']['x']=this['panel']?this['slider']:0xf1;
this['size']['y']=0x3a;
0x1e0<=this['pos']['x']+this['size']['x']?this['slidingSpeed']=-0x1*this['slideSpeed']:0x0>=this['pos']['x']&&(this['slidingSpeed']=this['slideSpeed']);
this['slidingDistance']=this['slidingSpeed']*ig['system']['tick'];
this['pos']['x']+=this['slidingDistance'];
ig['game']['sliderPosX1']=this['pos']['x'];
ig['game']['sliderPosX2']=this['pos']['x']+this['size']['x'];
this['pos']['y']+=this['gameBackground']['bgDy'];

},'resetSlidingPanel':function(){
this['random']=Math['random']();
this['pos']['x']=0.5<this['random']?-0x1*this['size']['y']:0x1e0+this['size']['y'];

},'putPanel':function(){
this['panel']=ig['game']['spawnEntity'](EntityPanel,this['pos']['x'],this['pos']['y'],{
'velocityY':0x64
});
this['slider']=this['panel']['pillarLength'];
ig['game']['slidingLength']['push'](this['slider']);
this['pos']['y']-=0x41;

},'putPillar':function(){
this['pillar']=ig['game']['spawnEntity'](EntityPillar,this['pos']['x'],this['pos']['y'],{
'velocityY':0x64
});
this['slider']=this['pillar']['pillarLength'];
ig['game']['slidingLength']['push'](this['slider']);
this['pos']['y']-=0x3a;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0xe9da95=ig['system']['context'],_0x2cca83=this['sliding21'];
0xc8<this['slider']?_0x2cca83=this['sliding241']:0xa0<this['slider']?_0x2cca83=this['sliding201']:0x78<this['slider']?_0x2cca83=this['sliding161']:0x50<this['slider']?_0x2cca83=this['sliding121']:0x28<this['slider']?_0x2cca83=this['sliding81']:0x14<this['slider']&&(_0x2cca83=this['sliding41']);
_0xe9da95['drawImage'](_0x2cca83['data'],this['pos']['x'],this['pos']['y'],this['slider'],this['sliding']['height']);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.background','game.entities.game-controller','game.entities.sliding-panel','game.entities.pointer')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityBackground','x':0x0,'y':0x0
},{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntitySlidingPanel','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.levels.test-desktop')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.opening-kitty','game.entities.button-more-games')['defines'](function(){
LevelTestDesktop={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0x128,'y':0x18c,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityOpeningKitty','x':0xb4,'y':0x50
},{
'type':'EntityButtonMoreGames','x':0x1b0,'y':0x11c,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
}],'layer':[{
'name':'background','width':0x30,'height':0x40,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/menu/menu-bg.png','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0xa,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b,0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24,0x25,0x26,0x27,0x28,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x29,0x2a,0x2b,0x2c,0x2d,0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36,0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f,0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48,0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x51,0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a,0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63,0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c,0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75,0x76,0x77,0x78,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x79,0x7a,0x7b,0x7c,0x7d,0x7e,0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87,0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90,0x91,0x92,0x93,0x94,0x95,0x96,0x97,0x98,0x99,0x9a,0x9b,0x9c,0x9d,0x9e,0x9f,0xa0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0xa1,0xa2,0xa3,0xa4,0xa5,0xa6,0xa7,0xa8,0xa9,0xaa,0xab,0xac,0xad,0xae,0xaf,0xb0,0xb1,0xb2,0xb3,0xb4,0xb5,0xb6,0xb7,0xb8,0xb9,0xba,0xbb,0xbc,0xbd,0xbe,0xbf,0xc0,0xc1,0xc2,0xc3,0xc4,0xc5,0xc6,0xc7,0xc8,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0xc9,0xca,0xcb,0xcc,0xcd,0xce,0xcf,0xd0,0xd1,0xd2,0xd3,0xd4,0xd5,0xd6,0xd7,0xd8,0xd9,0xda,0xdb,0xdc,0xdd,0xde,0xdf,0xe0,0xe1,0xe2,0xe3,0xe4,0xe5,0xe6,0xe7,0xe8,0xe9,0xea,0xeb,0xec,0xed,0xee,0xef,0xf0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0xf1,0xf2,0xf3,0xf4,0xf5,0xf6,0xf7,0xf8,0xf9,0xfa,0xfb,0xfc,0xfd,0xfe,0xff,0x100,0x101,0x102,0x103,0x104,0x105,0x106,0x107,0x108,0x109,0x10a,0x10b,0x10c,0x10d,0x10e,0x10f,0x110,0x111,0x112,0x113,0x114,0x115,0x116,0x117,0x118,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x119,0x11a,0x11b,0x11c,0x11d,0x11e,0x11f,0x120,0x121,0x122,0x123,0x124,0x125,0x126,0x127,0x128,0x129,0x12a,0x12b,0x12c,0x12d,0x12e,0x12f,0x130,0x131,0x132,0x133,0x134,0x135,0x136,0x137,0x138,0x139,0x13a,0x13b,0x13c,0x13d,0x13e,0x13f,0x140,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x141,0x142,0x143,0x144,0x145,0x146,0x147,0x148,0x149,0x14a,0x14b,0x14c,0x14d,0x14e,0x14f,0x150,0x151,0x152,0x153,0x154,0x155,0x156,0x157,0x158,0x159,0x15a,0x15b,0x15c,0x15d,0x15e,0x15f,0x160,0x161,0x162,0x163,0x164,0x165,0x166,0x167,0x168,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x169,0x16a,0x16b,0x16c,0x16d,0x16e,0x16f,0x170,0x171,0x172,0x173,0x174,0x175,0x176,0x177,0x178,0x179,0x17a,0x17b,0x17c,0x17d,0x17e,0x17f,0x180,0x181,0x182,0x183,0x184,0x185,0x186,0x187,0x188,0x189,0x18a,0x18b,0x18c,0x18d,0x18e,0x18f,0x190,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x191,0x192,0x193,0x194,0x195,0x196,0x197,0x198,0x199,0x19a,0x19b,0x19c,0x19d,0x19e,0x19f,0x1a0,0x1a1,0x1a2,0x1a3,0x1a4,0x1a5,0x1a6,0x1a7,0x1a8,0x1a9,0x1aa,0x1ab,0x1ac,0x1ad,0x1ae,0x1af,0x1b0,0x1b1,0x1b2,0x1b3,0x1b4,0x1b5,0x1b6,0x1b7,0x1b8,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x1b9,0x1ba,0x1bb,0x1bc,0x1bd,0x1be,0x1bf,0x1c0,0x1c1,0x1c2,0x1c3,0x1c4,0x1c5,0x1c6,0x1c7,0x1c8,0x1c9,0x1ca,0x1cb,0x1cc,0x1cd,0x1ce,0x1cf,0x1d0,0x1d1,0x1d2,0x1d3,0x1d4,0x1d5,0x1d6,0x1d7,0x1d8,0x1d9,0x1da,0x1db,0x1dc,0x1dd,0x1de,0x1df,0x1e0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x1e1,0x1e2,0x1e3,0x1e4,0x1e5,0x1e6,0x1e7,0x1e8,0x1e9,0x1ea,0x1eb,0x1ec,0x1ed,0x1ee,0x1ef,0x1f0,0x1f1,0x1f2,0x1f3,0x1f4,0x1f5,0x1f6,0x1f7,0x1f8,0x1f9,0x1fa,0x1fb,0x1fc,0x1fd,0x1fe,0x1ff,0x200,0x201,0x202,0x203,0x204,0x205,0x206,0x207,0x208,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x209,0x20a,0x20b,0x20c,0x20d,0x20e,0x20f,0x210,0x211,0x212,0x213,0x214,0x215,0x216,0x217,0x218,0x219,0x21a,0x21b,0x21c,0x21d,0x21e,0x21f,0x220,0x221,0x222,0x223,0x224,0x225,0x226,0x227,0x228,0x229,0x22a,0x22b,0x22c,0x22d,0x22e,0x22f,0x230,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x231,0x232,0x233,0x234,0x235,0x236,0x237,0x238,0x239,0x23a,0x23b,0x23c,0x23d,0x23e,0x23f,0x240,0x241,0x242,0x243,0x244,0x245,0x246,0x247,0x248,0x249,0x24a,0x24b,0x24c,0x24d,0x24e,0x24f,0x250,0x251,0x252,0x253,0x254,0x255,0x256,0x257,0x258,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x259,0x25a,0x25b,0x25c,0x25d,0x25e,0x25f,0x260,0x261,0x262,0x263,0x264,0x265,0x266,0x267,0x268,0x269,0x26a,0x26b,0x26c,0x26d,0x26e,0x26f,0x270,0x271,0x272,0x273,0x274,0x275,0x276,0x277,0x278,0x279,0x27a,0x27b,0x27c,0x27d,0x27e,0x27f,0x280,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x281,0x282,0x283,0x284,0x285,0x286,0x287,0x288,0x289,0x28a,0x28b,0x28c,0x28d,0x28e,0x28f,0x290,0x291,0x292,0x293,0x294,0x295,0x296,0x297,0x298,0x299,0x29a,0x29b,0x29c,0x29d,0x29e,0x29f,0x2a0,0x2a1,0x2a2,0x2a3,0x2a4,0x2a5,0x2a6,0x2a7,0x2a8,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x2a9,0x2aa,0x2ab,0x2ac,0x2ad,0x2ae,0x2af,0x2b0,0x2b1,0x2b2,0x2b3,0x2b4,0x2b5,0x2b6,0x2b7,0x2b8,0x2b9,0x2ba,0x2bb,0x2bc,0x2bd,0x2be,0x2bf,0x2c0,0x2c1,0x2c2,0x2c3,0x2c4,0x2c5,0x2c6,0x2c7,0x2c8,0x2c9,0x2ca,0x2cb,0x2cc,0x2cd,0x2ce,0x2cf,0x2d0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x2d1,0x2d2,0x2d3,0x2d4,0x2d5,0x2d6,0x2d7,0x2d8,0x2d9,0x2da,0x2db,0x2dc,0x2dd,0x2de,0x2df,0x2e0,0x2e1,0x2e2,0x2e3,0x2e4,0x2e5,0x2e6,0x2e7,0x2e8,0x2e9,0x2ea,0x2eb,0x2ec,0x2ed,0x2ee,0x2ef,0x2f0,0x2f1,0x2f2,0x2f3,0x2f4,0x2f5,0x2f6,0x2f7,0x2f8,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x2f9,0x2fa,0x2fb,0x2fc,0x2fd,0x2fe,0x2ff,0x300,0x301,0x302,0x303,0x304,0x305,0x306,0x307,0x308,0x309,0x30a,0x30b,0x30c,0x30d,0x30e,0x30f,0x310,0x311,0x312,0x313,0x314,0x315,0x316,0x317,0x318,0x319,0x31a,0x31b,0x31c,0x31d,0x31e,0x31f,0x320,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x321,0x322,0x323,0x324,0x325,0x326,0x327,0x328,0x329,0x32a,0x32b,0x32c,0x32d,0x32e,0x32f,0x330,0x331,0x332,0x333,0x334,0x335,0x336,0x337,0x338,0x339,0x33a,0x33b,0x33c,0x33d,0x33e,0x33f,0x340,0x341,0x342,0x343,0x344,0x345,0x346,0x347,0x348,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x349,0x34a,0x34b,0x34c,0x34d,0x34e,0x34f,0x350,0x351,0x352,0x353,0x354,0x355,0x356,0x357,0x358,0x359,0x35a,0x35b,0x35c,0x35d,0x35e,0x35f,0x360,0x361,0x362,0x363,0x364,0x365,0x366,0x367,0x368,0x369,0x36a,0x36b,0x36c,0x36d,0x36e,0x36f,0x370,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x371,0x372,0x373,0x374,0x375,0x376,0x377,0x378,0x379,0x37a,0x37b,0x37c,0x37d,0x37e,0x37f,0x380,0x381,0x382,0x383,0x384,0x385,0x386,0x387,0x388,0x389,0x38a,0x38b,0x38c,0x38d,0x38e,0x38f,0x390,0x391,0x392,0x393,0x394,0x395,0x396,0x397,0x398,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x399,0x39a,0x39b,0x39c,0x39d,0x39e,0x39f,0x3a0,0x3a1,0x3a2,0x3a3,0x3a4,0x3a5,0x3a6,0x3a7,0x3a8,0x3a9,0x3aa,0x3ab,0x3ac,0x3ad,0x3ae,0x3af,0x3b0,0x3b1,0x3b2,0x3b3,0x3b4,0x3b5,0x3b6,0x3b7,0x3b8,0x3b9,0x3ba,0x3bb,0x3bc,0x3bd,0x3be,0x3bf,0x3c0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x3c1,0x3c2,0x3c3,0x3c4,0x3c5,0x3c6,0x3c7,0x3c8,0x3c9,0x3ca,0x3cb,0x3cc,0x3cd,0x3ce,0x3cf,0x3d0,0x3d1,0x3d2,0x3d3,0x3d4,0x3d5,0x3d6,0x3d7,0x3d8,0x3d9,0x3da,0x3db,0x3dc,0x3dd,0x3de,0x3df,0x3e0,0x3e1,0x3e2,0x3e3,0x3e4,0x3e5,0x3e6,0x3e7,0x3e8,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x3e9,0x3ea,0x3eb,0x3ec,0x3ed,0x3ee,0x3ef,0x3f0,0x3f1,0x3f2,0x3f3,0x3f4,0x3f5,0x3f6,0x3f7,0x3f8,0x3f9,0x3fa,0x3fb,0x3fc,0x3fd,0x3fe,0x3ff,0x400,0x401,0x402,0x403,0x404,0x405,0x406,0x407,0x408,0x409,0x40a,0x40b,0x40c,0x40d,0x40e,0x40f,0x410,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x411,0x412,0x413,0x414,0x415,0x416,0x417,0x418,0x419,0x41a,0x41b,0x41c,0x41d,0x41e,0x41f,0x420,0x421,0x422,0x423,0x424,0x425,0x426,0x427,0x428,0x429,0x42a,0x42b,0x42c,0x42d,0x42e,0x42f,0x430,0x431,0x432,0x433,0x434,0x435,0x436,0x437,0x438,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x439,0x43a,0x43b,0x43c,0x43d,0x43e,0x43f,0x440,0x441,0x442,0x443,0x444,0x445,0x446,0x447,0x448,0x449,0x44a,0x44b,0x44c,0x44d,0x44e,0x44f,0x450,0x451,0x452,0x453,0x454,0x455,0x456,0x457,0x458,0x459,0x45a,0x45b,0x45c,0x45d,0x45e,0x45f,0x460,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x461,0x462,0x463,0x464,0x465,0x466,0x467,0x468,0x469,0x46a,0x46b,0x46c,0x46d,0x46e,0x46f,0x470,0x471,0x472,0x473,0x474,0x475,0x476,0x477,0x478,0x479,0x47a,0x47b,0x47c,0x47d,0x47e,0x47f,0x480,0x481,0x482,0x483,0x484,0x485,0x486,0x487,0x488,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x489,0x48a,0x48b,0x48c,0x48d,0x48e,0x48f,0x490,0x491,0x492,0x493,0x494,0x495,0x496,0x497,0x498,0x499,0x49a,0x49b,0x49c,0x49d,0x49e,0x49f,0x4a0,0x4a1,0x4a2,0x4a3,0x4a4,0x4a5,0x4a6,0x4a7,0x4a8,0x4a9,0x4aa,0x4ab,0x4ac,0x4ad,0x4ae,0x4af,0x4b0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0],[0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0,0x0]]
}]
};
LevelTestDesktopResources=[new ig['Image']('media/graphics/menu/menu-bg.png')];

});
ig['baked']=!0x0;
ig['module']('game.levels.test-mobile')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.button-more-games')['defines'](function(){
LevelTestMobile={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0xd8,'y':0x224,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0xcc,'y':0x174,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
}],'layer':[{
'name':'background','width':0x1e,'height':0x28,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x10,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b,0x1c,0x1d,0x1e],[0x1f,0x20,0x21,0x22,0x23,0x24,0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d,0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36,0x37,0x38,0x39,0x3a,0x3b,0x3c],[0x3d,0x3e,0x3f,0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48,0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51,0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63,0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c,0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75,0x76,0x77,0x78],[0x79,0x7a,0x7b,0x7c,0x7d,0x7e,0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87,0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90,0x91,0x92,0x93,0x94,0x95,0x96],[0x97,0x98,0x99,0x9a,0x9b,0x9c,0x9d,0x9e,0x9f,0xa0,0xa1,0xa2,0xa3,0xa4,0xa5,0xa6,0xa7,0xa8,0xa9,0xaa,0xab,0xac,0xad,0xae,0xaf,0xb0,0xb1,0xb2,0xb3,0xb4],[0xb5,0xb6,0xb7,0xb8,0xb9,0xba,0xbb,0xbc,0xbd,0xbe,0xbf,0xc0,0xc1,0xc2,0xc3,0xc4,0xc5,0xc6,0xc7,0xc8,0xc9,0xca,0xcb,0xcc,0xcd,0xce,0xcf,0xd0,0xd1,0xd2],[0xd3,0xd4,0xd5,0xd6,0xd7,0xd8,0xd9,0xda,0xdb,0xdc,0xdd,0xde,0xdf,0xe0,0xe1,0xe2,0xe3,0xe4,0xe5,0xe6,0xe7,0xe8,0xe9,0xea,0xeb,0xec,0xed,0xee,0xef,0xf0],[0xf1,0xf2,0xf3,0xf4,0xf5,0xf6,0xf7,0xf8,0xf9,0xfa,0xfb,0xfc,0xfd,0xfe,0xff,0x100,0x101,0x102,0x103,0x104,0x105,0x106,0x107,0x108,0x109,0x10a,0x10b,0x10c,0x10d,0x10e],[0x10f,0x110,0x111,0x112,0x113,0x114,0x115,0x116,0x117,0x118,0x119,0x11a,0x11b,0x11c,0x11d,0x11e,0x11f,0x120,0x121,0x122,0x123,0x124,0x125,0x126,0x127,0x128,0x129,0x12a,0x12b,0x12c],[0x12d,0x12e,0x12f,0x130,0x131,0x132,0x133,0x134,0x135,0x136,0x137,0x138,0x139,0x13a,0x13b,0x13c,0x13d,0x13e,0x13f,0x140,0x141,0x142,0x143,0x144,0x145,0x146,0x147,0x148,0x149,0x14a],[0x14b,0x14c,0x14d,0x14e,0x14f,0x150,0x151,0x152,0x153,0x154,0x155,0x156,0x157,0x158,0x159,0x15a,0x15b,0x15c,0x15d,0x15e,0x15f,0x160,0x161,0x162,0x163,0x164,0x165,0x166,0x167,0x168],[0x169,0x16a,0x16b,0x16c,0x16d,0x16e,0x16f,0x170,0x171,0x172,0x173,0x174,0x175,0x176,0x177,0x178,0x179,0x17a,0x17b,0x17c,0x17d,0x17e,0x17f,0x180,0x181,0x182,0x183,0x184,0x185,0x186],[0x187,0x188,0x189,0x18a,0x18b,0x18c,0x18d,0x18e,0x18f,0x190,0x191,0x192,0x193,0x194,0x195,0x196,0x197,0x198,0x199,0x19a,0x19b,0x19c,0x19d,0x19e,0x19f,0x1a0,0x1a1,0x1a2,0x1a3,0x1a4],[0x1a5,0x1a6,0x1a7,0x1a8,0x1a9,0x1aa,0x1ab,0x1ac,0x1ad,0x1ae,0x1af,0x1b0,0x1b1,0x1b2,0x1b3,0x1b4,0x1b5,0x1b6,0x1b7,0x1b8,0x1b9,0x1ba,0x1bb,0x1bc,0x1bd,0x1be,0x1bf,0x1c0,0x1c1,0x1c2],[0x1c3,0x1c4,0x1c5,0x1c6,0x1c7,0x1c8,0x1c9,0x1ca,0x1cb,0x1cc,0x1cd,0x1ce,0x1cf,0x1d0,0x1d1,0x1d2,0x1d3,0x1d4,0x1d5,0x1d6,0x1d7,0x1d8,0x1d9,0x1da,0x1db,0x1dc,0x1dd,0x1de,0x1df,0x1e0],[0x1e1,0x1e2,0x1e3,0x1e4,0x1e5,0x1e6,0x1e7,0x1e8,0x1e9,0x1ea,0x1eb,0x1ec,0x1ed,0x1ee,0x1ef,0x1f0,0x1f1,0x1f2,0x1f3,0x1f4,0x1f5,0x1f6,0x1f7,0x1f8,0x1f9,0x1fa,0x1fb,0x1fc,0x1fd,0x1fe],[0x1ff,0x200,0x201,0x202,0x203,0x204,0x205,0x206,0x207,0x208,0x209,0x20a,0x20b,0x20c,0x20d,0x20e,0x20f,0x210,0x211,0x212,0x213,0x214,0x215,0x216,0x217,0x218,0x219,0x21a,0x21b,0x21c],[0x21d,0x21e,0x21f,0x220,0x221,0x222,0x223,0x224,0x225,0x226,0x227,0x228,0x229,0x22a,0x22b,0x22c,0x22d,0x22e,0x22f,0x230,0x231,0x232,0x233,0x234,0x235,0x236,0x237,0x238,0x239,0x23a],[0x23b,0x23c,0x23d,0x23e,0x23f,0x240,0x241,0x242,0x243,0x244,0x245,0x246,0x247,0x248,0x249,0x24a,0x24b,0x24c,0x24d,0x24e,0x24f,0x250,0x251,0x252,0x253,0x254,0x255,0x256,0x257,0x258],[0x259,0x25a,0x25b,0x25c,0x25d,0x25e,0x25f,0x260,0x261,0x262,0x263,0x264,0x265,0x266,0x267,0x268,0x269,0x26a,0x26b,0x26c,0x26d,0x26e,0x26f,0x270,0x271,0x272,0x273,0x274,0x275,0x276],[0x277,0x278,0x279,0x27a,0x27b,0x27c,0x27d,0x27e,0x27f,0x280,0x281,0x282,0x283,0x284,0x285,0x286,0x287,0x288,0x289,0x28a,0x28b,0x28c,0x28d,0x28e,0x28f,0x290,0x291,0x292,0x293,0x294],[0x295,0x296,0x297,0x298,0x299,0x29a,0x29b,0x29c,0x29d,0x29e,0x29f,0x2a0,0x2a1,0x2a2,0x2a3,0x2a4,0x2a5,0x2a6,0x2a7,0x2a8,0x2a9,0x2aa,0x2ab,0x2ac,0x2ad,0x2ae,0x2af,0x2b0,0x2b1,0x2b2],[0x2b3,0x2b4,0x2b5,0x2b6,0x2b7,0x2b8,0x2b9,0x2ba,0x2bb,0x2bc,0x2bd,0x2be,0x2bf,0x2c0,0x2c1,0x2c2,0x2c3,0x2c4,0x2c5,0x2c6,0x2c7,0x2c8,0x2c9,0x2ca,0x2cb,0x2cc,0x2cd,0x2ce,0x2cf,0x2d0],[0x2d1,0x2d2,0x2d3,0x2d4,0x2d5,0x2d6,0x2d7,0x2d8,0x2d9,0x2da,0x2db,0x2dc,0x2dd,0x2de,0x2df,0x2e0,0x2e1,0x2e2,0x2e3,0x2e4,0x2e5,0x2e6,0x2e7,0x2e8,0x2e9,0x2ea,0x2eb,0x2ec,0x2ed,0x2ee],[0x2ef,0x2f0,0x2f1,0x2f2,0x2f3,0x2f4,0x2f5,0x2f6,0x2f7,0x2f8,0x2f9,0x2fa,0x2fb,0x2fc,0x2fd,0x2fe,0x2ff,0x300,0x301,0x302,0x303,0x304,0x305,0x306,0x307,0x308,0x309,0x30a,0x30b,0x30c],[0x30d,0x30e,0x30f,0x310,0x311,0x312,0x313,0x314,0x315,0x316,0x317,0x318,0x319,0x31a,0x31b,0x31c,0x31d,0x31e,0x31f,0x320,0x321,0x322,0x323,0x324,0x325,0x326,0x327,0x328,0x329,0x32a],[0x32b,0x32c,0x32d,0x32e,0x32f,0x330,0x331,0x332,0x333,0x334,0x335,0x336,0x337,0x338,0x339,0x33a,0x33b,0x33c,0x33d,0x33e,0x33f,0x340,0x341,0x342,0x343,0x344,0x345,0x346,0x347,0x348],[0x349,0x34a,0x34b,0x34c,0x34d,0x34e,0x34f,0x350,0x351,0x352,0x353,0x354,0x355,0x356,0x357,0x358,0x359,0x35a,0x35b,0x35c,0x35d,0x35e,0x35f,0x360,0x361,0x362,0x363,0x364,0x365,0x366],[0x367,0x368,0x369,0x36a,0x36b,0x36c,0x36d,0x36e,0x36f,0x370,0x371,0x372,0x373,0x374,0x375,0x376,0x377,0x378,0x379,0x37a,0x37b,0x37c,0x37d,0x37e,0x37f,0x380,0x381,0x382,0x383,0x384],[0x385,0x386,0x387,0x388,0x389,0x38a,0x38b,0x38c,0x38d,0x38e,0x38f,0x390,0x391,0x392,0x393,0x394,0x395,0x396,0x397,0x398,0x399,0x39a,0x39b,0x39c,0x39d,0x39e,0x39f,0x3a0,0x3a1,0x3a2],[0x3a3,0x3a4,0x3a5,0x3a6,0x3a7,0x3a8,0x3a9,0x3aa,0x3ab,0x3ac,0x3ad,0x3ae,0x3af,0x3b0,0x3b1,0x3b2,0x3b3,0x3b4,0x3b5,0x3b6,0x3b7,0x3b8,0x3b9,0x3ba,0x3bb,0x3bc,0x3bd,0x3be,0x3bf,0x3c0],[0x3c1,0x3c2,0x3c3,0x3c4,0x3c5,0x3c6,0x3c7,0x3c8,0x3c9,0x3ca,0x3cb,0x3cc,0x3cd,0x3ce,0x3cf,0x3d0,0x3d1,0x3d2,0x3d3,0x3d4,0x3d5,0x3d6,0x3d7,0x3d8,0x3d9,0x3da,0x3db,0x3dc,0x3dd,0x3de],[0x3df,0x3e0,0x3e1,0x3e2,0x3e3,0x3e4,0x3e5,0x3e6,0x3e7,0x3e8,0x3e9,0x3ea,0x3eb,0x3ec,0x3ed,0x3ee,0x3ef,0x3f0,0x3f1,0x3f2,0x3f3,0x3f4,0x3f5,0x3f6,0x3f7,0x3f8,0x3f9,0x3fa,0x3fb,0x3fc],[0x3fd,0x3fe,0x3ff,0x400,0x401,0x402,0x403,0x404,0x405,0x406,0x407,0x408,0x409,0x40a,0x40b,0x40c,0x40d,0x40e,0x40f,0x410,0x411,0x412,0x413,0x414,0x415,0x416,0x417,0x418,0x419,0x41a],[0x41b,0x41c,0x41d,0x41e,0x41f,0x420,0x421,0x422,0x423,0x424,0x425,0x426,0x427,0x428,0x429,0x42a,0x42b,0x42c,0x42d,0x42e,0x42f,0x430,0x431,0x432,0x433,0x434,0x435,0x436,0x437,0x438],[0x439,0x43a,0x43b,0x43c,0x43d,0x43e,0x43f,0x440,0x441,0x442,0x443,0x444,0x445,0x446,0x447,0x448,0x449,0x44a,0x44b,0x44c,0x44d,0x44e,0x44f,0x450,0x451,0x452,0x453,0x454,0x455,0x456],[0x457,0x458,0x459,0x45a,0x45b,0x45c,0x45d,0x45e,0x45f,0x460,0x461,0x462,0x463,0x464,0x465,0x466,0x467,0x468,0x469,0x46a,0x46b,0x46c,0x46d,0x46e,0x46f,0x470,0x471,0x472,0x473,0x474],[0x475,0x476,0x477,0x478,0x479,0x47a,0x47b,0x47c,0x47d,0x47e,0x47f,0x480,0x481,0x482,0x483,0x484,0x485,0x486,0x487,0x488,0x489,0x48a,0x48b,0x48c,0x48d,0x48e,0x48f,0x490,0x491,0x492],[0x493,0x494,0x495,0x496,0x497,0x498,0x499,0x49a,0x49b,0x49c,0x49d,0x49e,0x49f,0x4a0,0x4a1,0x4a2,0x4a3,0x4a4,0x4a5,0x4a6,0x4a7,0x4a8,0x4a9,0x4aa,0x4ab,0x4ac,0x4ad,0x4ae,0x4af,0x4b0]]
}]
};
LevelTestMobileResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('game.entities.menu-play')['requires']('impact.entity')['defines'](function(){
EntityMenuPlay=ig['Entity']['extend']({
'size':{
'x':0x86,'y':0x46
},'animSheet':new ig['AnimationSheet']('media/graphics/menu/menu-play.png',0x86,0x46),'name':'menuplay','init':function(_0x2cd707,_0x20741e,_0x5aa0c2){
this['parent'](_0x2cd707,_0x20741e,_0x5aa0c2);
this['addAnim']('idle',0x1,[0x0]);
this['originPosY']=this['pos']['y'];
this['sinkPosY']=this['pos']['y']+0x5;

},'update':function(){
ig['input']['released']('click')&&this['overlapWithMouseCursor']()&&(ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['click']),ig['game']['director']['jumpTo'](LevelGame));
ig['input']['released']('click')&&(this['pos']['y']=this['originPosY']);
ig['input']['pressed']('click')&&this['overlapWithMouseCursor']()&&(this['pos']['y']=this['sinkPosY']);

},'overlapWithMouseCursor':function(){
if(ig['ua']['mobile'])var _0x2344df=ig['input']['mouse']['x']/widthRatio+ig['game']['screen']['x'],_0x28f9e4=ig['input']['mouse']['y']/heightRatio+ig['game']['screen']['y'];
_0x2344df=ig['input']['mouse']['x']*(ig['system']['width']/window['innerWidth'])-ig['system']['canvasTranslateX'];
_0x28f9e4=ig['input']['mouse']['y']*(ig['system']['height']/window['innerHeight'])-ig['system']['canvasTranslateY'];
return _0x2344df>this['pos']['x']+this['size']['x']||_0x2344df<this['pos']['x']||_0x28f9e4>this['pos']['y']+this['size']['y']||_0x28f9e4<this['pos']['y']?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':{
'x':0x0,'y':0x0
},'size':{
'x':0x0,'y':0x0
},'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3b6773){
this['pos']={
'x':_0x3b6773['pos']['x'],'y':_0x3b6773['pos']['y']
};
this['size']={
'x':_0x3b6773['size']['x'],'y':_0x3b6773['size']['y']
};
var _0x1b8fd5='more-games',_0xe88925='www.google.com',_0x26ac35=!0x1;
_0x3b6773['div_layer_name']&&(_0x1b8fd5=_0x3b6773['div_layer_name']);
_0x3b6773['link']&&(_0xe88925=_0x3b6773['link']);
_0x3b6773['newWindow']&&(_0x26ac35=_0x3b6773['newWindow']);
this['createClickableLayer'](_0x1b8fd5,_0xe88925,_0x26ac35);
sizeHandler();

},'createClickableLayer':function(_0x4ea34f,_0xb687bb,_0x306352){
this['identifier']=_0x4ea34f;
var _0xf7fce2=ig['domHandler']['getElementById']('#'+_0x4ea34f);
_0xf7fce2?(ig['domHandler']['show'](_0xf7fce2),ig['domHandler']['attr'](_0xf7fce2,'href',_0xb687bb)):this['createClickableOutboundLayer'](_0x4ea34f,_0xb687bb,this['invisImagePath'],_0x306352);

},'update':function(_0x51978a,_0x319c13,_0x430b5c,_0x356b08){
this['pos']['x']==_0x51978a&&this['pos']['y']==_0x319c13||(this['pos']['x']=_0x51978a,this['pos']['y']=_0x319c13,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=_0x430b5c,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=_0x356b08,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0xf67a9d,_0x258546,_0x28725d,_0x552567){
var _0x54fe35=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x54fe35,'id',_0xf67a9d);
var _0x10f57e=ig['domHandler']['create']('a');
_0x552567?(ig['domHandler']['attr'](_0x10f57e,'href',_0x258546),ig['domHandler']['attr'](_0x10f57e,'target','_blank')):ig['domHandler']['attr'](_0x10f57e,'href',_0x258546);
_0x552567=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x552567,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x552567,'src',_0x28725d);
_0x28725d={
'x':window['innerWidth']/ ig['responsive']['width'],'x':window['innerHeight']/ ig['responsive']['height']
};
_0x258546=Math['min'](_0x28725d['x'],_0x28725d['y']);
var _0x5f5107=ig['domHandler']['getElementById']('#canvas'),_0x9bb10c=ig['domHandler']['getOffsets'](_0x5f5107),_0x5f5107=_0x9bb10c['left'],_0x9bb10c=_0x9bb10c['top'],_0x5f5107=Math['floor'](_0x5f5107+this['pos']['x']*_0x258546)+'px',_0x9bb10c=Math['floor'](_0x9bb10c+this['pos']['y']*_0x258546)+'px',_0xebdf03=Math['floor'](this['size']['x']*_0x258546)+'px',_0x2b6ea9=Math['floor'](this['size']['y']*_0x258546)+'px';
ig['domHandler']['css'](_0x54fe35,{
'float':'left','position':'absolute','left':_0x5f5107,'top':_0x9bb10c,'width':_0xebdf03,'height':_0x2b6ea9,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x54fe35,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x10f57e,_0x552567);
ig['domHandler']['appendChild'](_0x54fe35,_0x10f57e);
ig['domHandler']['appendToBody'](_0x54fe35);
dynamicClickableEntityDivs[_0xf67a9d]={

};
dynamicClickableEntityDivs[_0xf67a9d]['width']=this['size']['x'];
dynamicClickableEntityDivs[_0xf67a9d]['height']=this['size']['y'];
dynamicClickableEntityDivs[_0xf67a9d]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0xf67a9d]['entity_pos_y']=this['pos']['y'];
_0xf67a9d=dynamicClickableEntityDivs;
for(var _0xf0029d in _0xf67a9d)_0x258546=Math['min'](_0x28725d['x'],_0x28725d['y']),_0x54fe35=ig['domHandler']['getElementById']('#'+_0xf0029d),_0x2b6ea9=_0xf67a9d[_0xf0029d]['entity_pos_x'],_0xebdf03=_0xf67a9d[_0xf0029d]['entity_pos_y'],_0x552567=_0xf67a9d[_0xf0029d]['width'],_0x10f57e=_0xf67a9d[_0xf0029d]['height'],_0x5f5107=ig['domHandler']['getElementById']('#canvas'),_0x9bb10c=ig['domHandler']['getOffsets'](_0x5f5107),_0x5f5107=_0x9bb10c['left'],_0x9bb10c=_0x9bb10c['top'],_0x5f5107=Math['floor'](_0x5f5107+_0x2b6ea9*_0x258546)+'px',_0x9bb10c=Math['floor'](_0x9bb10c+_0xebdf03*_0x258546)+'px',_0xebdf03=Math['floor'](_0x552567*_0x258546)+'px',_0x2b6ea9=Math['floor'](_0x10f57e*_0x258546)+'px',ig['domHandler']['css'](_0x54fe35,{
'float':'left','position':'absolute','left':_0x5f5107,'top':_0x9bb10c,'width':_0xebdf03,'height':_0x2b6ea9,'z-index':0x3
}),_0xf67a9d[_0xf0029d]['font-size']&&ig['domHandler']['css'](_0x54fe35,{
'font-size':_0xf67a9d[_0xf0029d]['font-size']*_0x258546+'px'
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.more-games')['requires']('impact.entity','plugins.clickable-div-layer')['defines'](function(){
EntityMoreGames=ig['Entity']['extend']({
'size':{
'x':0x5a,'y':0x20
},'animSheet':new ig['AnimationSheet']('media/graphics/menu/menu-more-games.png',0x5a,0x20),'init':function(_0x276f39,_0x3be150,_0x510cec){
this['parent'](_0x276f39,_0x3be150,_0x510cec);
_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']();
sizeHandler();
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.menu-background')['requires']('impact.entity')['defines'](function(){
EntityMenuBackground=ig['Entity']['extend']({
'ignorePause':!0x0,'zIndex':0x0,'bg':new ig['Image']('media/graphics/menu/menu-bg.png'),'title':new ig['Image']('media/graphics/menu/gametitle.png'),'init':function(_0x7e4a33,_0x92c806,_0x13aba6){
this['parent'](_0x7e4a33,_0x92c806,_0x13aba6);
ig['game']['sortEntitiesDeferred']();

},'ready':function(){
this['moregame']=ig['game']['getEntitiesByType'](EntityMoreGames)[0x0];
ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});

},'update':function(){
this['parent']();
if(this['timer']&&0x0<this['timer']['delta']()&&this['moregame']){
this['timer']=!0x1;
ig['domHandler']['getElementById']('#more-games');
var _0x1e82ce=document['querySelectorAll']('#more-games');
0x0<_0x1e82ce['length']&&(document['body']['removeChild'](_0x1e82ce[0x0]),this['moregame']['kill'](),this['timer2']=new ig['Timer'](0.002));

}this['timer2']&&0x0<this['timer2']['delta']()&&(this['timer2']=!0x1,this['moregame']=ig['game']['spawnEntity'](EntityMoreGames,0xcc,0x24c));

},'updateOnOrientationChange':function(){
this['timer']=new ig['Timer'](0.002);

},'draw':function(){
this['bg']['draw'](-0x1fe,0x0);
this['title']['draw'](0x24,0x14-ig['system']['canvasTranslateY']/0x2);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.menu')['requires']('impact.image','game.entities.menu-play','game.entities.more-games','game.entities.menu-background')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuBackground','x':0x0,'y':0x0
},{
'type':'EntityMenuPlay','x':0xbc,'y':0x1fe
},{
'type':'EntityMoreGames','x':0xcb,'y':0x24c
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.splash-loader','plugins.tween','plugins.url-parameters','plugins.jukebox','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.handlers.size-handler','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.branding-logo','game.entities.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.timerinject','game.entities.select','plugins.handlers.dom-handler','plugins.responsive.responsive-plugin','game.levels.opening','game.levels.game','game.levels.test-desktop','game.levels.test-mobile','game.levels.menu')['defines'](function(){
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
'paused':![],'sliderPosX1':0x0,'sliderPosX2':0xf1,'panelPosX1':119.5,'panelPosX2':360.5,'gameOver':![],'coinScore':0x0,'doubleScore':![],'insurance':![],'insuranceNumber':0x3,'number':0x0,'pillarLength':0x0,'babelicious':![],'clickDelay':![],'on':!![],'undoDelay':![],'gameOverTime':![],'mainGame':null,'brazierPos1':-0x64,'brazierPos2':-0x64,'regeneration':![],'entityArray':[],'slidingLength':[0xf1],'panelPosArray':[[119.5,360.5]],'init':function(){
this['initSfx']();
this['setupControls']();
this['setupLocalStorage']();
this['removeLoadingWheel']();
this['injectMobileLink']();
this['setupURLParameters']();
this['finalize']();
if(this['supports_local_storage']()){
if(ig['game']['storage']['isSet']('SkyHigh-sound')){
ig['game']['on']=ig['game']['storage']['get']('SkyHigh-sound');
if(ig['game']['on']==!![]){
ig['soundHandler']['setForceMuted'](![]);
ig['soundHandler']['unmute']();

}else if(ig['game']['on']==![]){
ig['soundHandler']['setForceMuted'](!![]);
ig['soundHandler']['mute']();

}
}
}
},'supports_local_storage':function(){
try{
localStorage['setItem']('test','test');
localStorage['removeItem']('test');
return'localStorage'in window&&window['localStorage']!==null;

}catch(_0x8b8b48){
return![];

}
},'initSfx':function(){

},'finalize':function(){
ig['game']['startGame']();
sizeHandler();
ig['soundHandler']['fnSetupMusic']();

},'injectMobileLink':function(){
$('#play')['attr']('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x14ecb2){
console['log'](_0x14ecb2);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'setupLocalStorage':function(){
this['storage']=new ig['Storage']();

},'startGame':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x10f5ca){
console['log'](_0x10f5ca);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}this['spawnEntity'](EntityPointerSelector,0x32,0x32);
ig['soundHandler']['playBackgroundMusic']();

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
},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...');
this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'setupControls':function(){
ig['input']['unbindAll']();
ig['input']['initMouse']();
ig['input']['bind'](ig['KEY']['MOUSE1'],'click');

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
this['paused']=!![];
ig['Timer']['timeScale']=ig['Timer']['timeScale']==0x0?0x1:0x0;
this['paused']=ig['Timer']['timeScale']==0x0;
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['Timer']['timeScale']=0x1;
this['paused']=![];
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x48fd80){
for(i=0x0;
i<_0x48fd80['length'];
i++){
$('#'+_0x48fd80[i])['show']();
document['getElementById'](_0x48fd80[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x5e5b58){
for(i=0x0;
i<_0x5e5b58['length'];
i++){
$('#'+_0x5e5b58[i])['hide']();
document['getElementById'](_0x5e5b58[i])['style']['visibility']='hidden';

}
},'update':function(){
if(this['paused']){
for(var _0x7576=0x0;
_0x7576<this['entities']['length'];
_0x7576++){
if(this['entities'][_0x7576]['ignorePause']){
this['entities'][_0x7576]['update']();

}
}
}else{
this['parent']();
if(ig['soundHandler']){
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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['__$']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+(![]+'')[_['_$_']]+_['$_$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['_$$']+_['___']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+(![]+'')[_['_$_']]+_['$_$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['_$$']+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'drawDebug':function(){
if(!ig['global']['wm']){
this['debugEnable']();
if(this['viewDebug']){
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['globalAlpha']=0.35;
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
},'debugCL':function(_0x1eed1c){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x1eed1c);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x1eed1c);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x1eed1c);

}this['debugLine']++;

}console['log'](_0x1eed1c);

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
ig['domHandler']=new ig['DomHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x7eb00=getQueryVariable('device');
if(_0x7eb00){
switch(_0x7eb00){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!![];
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=![];
break;
default:console['log']('serving\x20universal\x20version\x20...');
break;

}
}else{
console['log']('serving\x20universal\x20version\x20...');

}var _0x2ac5e8=getQueryVariable('force-rotate');
if(_0x2ac5e8){
switch(_0x2ac5e8){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait');
window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal');
window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait');
window['orientation']=0x0;

}
}console['log'](mobileWidth);
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,0x3c,mobileWidth,mobileHeight,0x1,ig['SplashLoader']);

}else{
ig['main']('#canvas',MyGame,0x3c,desktopWidth,desktopHeight,0x1,ig['SplashLoader']);

}if(ig['ua']['mobile']){
orientationHandler();

}sizeHandler();
fixSamsungHandler();

});

