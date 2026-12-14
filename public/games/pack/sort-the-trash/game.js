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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','Settings':'SETTINGS','Pause':'PAUSED','Win':'You\x20Win!','Lose':'You\x20Lose!','Play':'PLAY','Instructions':'INSTRUCTIONS','MoreGames':'MORE\x20GAMES','Replay':'REPLAY','BackHome':'BACK\x20HOME','GameOver':'GAME\x20OVER','GoodJob':'GOOD\x20JOB!','Continue':'continue','Playing':'playing','RecyclablesCollected':'Recyclables\x20Collected','HowToPlay':'HOW\x20TO\x20PLAY','MoveTheBin':'Drag\x20to\x20move\x20the\x20bin','CollectTheRecyclables':'Collect\x20the\x20recyclables','AvoidTheContaminators':'Avoid\x20the\x20contaminators','RecyclingTips':'Recycling\x20Tips','tip1_1':'Send\x20batteries','tip1_2':'to\x20Battery\x20Disposal\x20Center','tip2_1':'Plastic\x20bags','tip2_2':'are\x20not\x20recyclable','tip3_1':'Organic\x20waste','tip3_2':'doesn\x27t\x20belong\x20here','tip4_1':'Organic\x20waste','tip4_2':'doesn\x27t\x20belong\x20here','tip5_1':'Organic\x20waste','tip5_2':'doesn\x27t\x20belong\x20here','tip6_1':'Disposable\x20coffee\x20cups','tip6_2':'cannot\x20be\x20recycled','tip7_1':'Straws\x20are\x20not\x20recyclable','tip7_2':'','tip8_1':'Ceramic\x20dishware','tip8_2':'are\x20not\x20recyclable','tip9_1':'Missed\x20too\x20many\x20items!','tip9_2':'Let\x27s\x20try\x20again','itemRecycleable':'Recyclable\x20items','itemNonRecycleable':'Non-recyclable\x20items'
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
var _0x5283f2=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0xe533e8=_0x5283f2['MobileAdInGamePreroll'],_0x11ff4a=_0xe533e8+_0x5283f2['MobileAdInGamePreroll2'],_0x5283f2=_0x11ff4a+_0x5283f2['MobileAdInGamePreroll3'],_0x295c2f=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x295c2f);
_0x295c2f<=_0xe533e8?this['selectedOverlayName']='MobileAdInGamePreroll':_0x295c2f<=_0x11ff4a?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x295c2f<=_0x5283f2&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x43a6a5){
var _0x354032=_0x43a6a5,_0x126afb=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x354032+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x354032--;
0x0>_0x354032&&(clearInterval(_0x126afb),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x57df3b=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x52f026=_0x57df3b['MobileAdInGameHeader'],_0x32cf62=_0x52f026+_0x57df3b['MobileAdInGameHeader2'],_0x57df3b=_0x32cf62+_0x57df3b['MobileAdInGameHeader3'],_0x4be196=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4be196);
_0x4be196<=_0x52f026?this['selectedOverlayName']='MobileAdInGameHeader':_0x4be196<=_0x32cf62?this['selectedOverlayName']='MobileAdInGameHeader2':_0x4be196<=_0x57df3b&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5284f1){
var _0x11b9d7=setInterval(function(){
_0x5284f1--;
0x0>_0x5284f1&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x11b9d7));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x410912=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x55711e=_0x410912['MobileAdInGameFooter'],_0x289d6d=_0x55711e+_0x410912['MobileAdInGameFooter2'],_0x410912=_0x289d6d+_0x410912['MobileAdInGameFooter3'],_0x40d7f6=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x40d7f6);
_0x40d7f6<=_0x55711e?this['selectedOverlayName']='MobileAdInGameFooter':_0x40d7f6<=_0x289d6d?this['selectedOverlayName']='MobileAdInGameFooter2':_0x40d7f6<=_0x410912&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2e357c){
var _0x1658aa=setInterval(function(){
_0x2e357c--;
0x0>_0x2e357c&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x1658aa));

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
var _0x40d009=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x184c9e=_0x40d009['MobileAdInGameEnd'],_0x2cf2ac=_0x184c9e+_0x40d009['MobileAdInGameEnd2'],_0x40d009=_0x2cf2ac+_0x40d009['MobileAdInGameEnd3'],_0x24205c=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x24205c);
_0x24205c<=_0x184c9e?this['selectedOverlayName']='MobileAdInGameEnd':_0x24205c<=_0x2cf2ac?this['selectedOverlayName']='MobileAdInGameEnd2':_0x24205c<=_0x40d009&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x45aa58){
var _0x40bcaf=_0x45aa58,_0x3aef40=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x40bcaf+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x40bcaf--;
0x0>_0x40bcaf&&(clearInterval(_0x3aef40),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x2b55b7,_0x3b7983){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x2b55b7['document']?_0x3b7983(_0x2b55b7,!0x0):function(_0x24d7cf){
if(!_0x24d7cf['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x3b7983(_0x24d7cf);

}:_0x3b7983(_0x2b55b7);

}('undefined'!=typeof window?window:this,function(_0x16c4af,_0x3348ce){
function _0x2a2d2c(_0x36b3eb,_0x82eb87){
_0x82eb87=_0x82eb87||_0x1bf528;
var _0x1aac86=_0x82eb87['createElement']('script');
_0x1aac86['text']=_0x36b3eb;
_0x82eb87['head']['appendChild'](_0x1aac86)['parentNode']['removeChild'](_0x1aac86);

}function _0x10f3bd(_0xb17779){
var _0x3d1f65=!!_0xb17779&&'length'in _0xb17779&&_0xb17779['length'],_0x2a2008=_0x348156['type'](_0xb17779);
return'function'!==_0x2a2008&&!_0x348156['isWindow'](_0xb17779)&&('array'===_0x2a2008||0x0===_0x3d1f65||'number'==typeof _0x3d1f65&&0x0<_0x3d1f65&&_0x3d1f65-0x1 in _0xb17779);

}function _0x145e7b(_0x48ff78,_0x3e5157){
return _0x48ff78['nodeName']&&_0x48ff78['nodeName']['toLowerCase']()===_0x3e5157['toLowerCase']();

}function _0x24efb6(_0x37debb,_0x52e02b,_0x4deb01){
return _0x348156['isFunction'](_0x52e02b)?_0x348156['grep'](_0x37debb,function(_0x81c5cd,_0x1f7b34){
return!!_0x52e02b['call'](_0x81c5cd,_0x1f7b34,_0x81c5cd)!==_0x4deb01;

}):_0x52e02b['nodeType']?_0x348156['grep'](_0x37debb,function(_0x4095b2){
return _0x4095b2===_0x52e02b!==_0x4deb01;

}):'string'!=typeof _0x52e02b?_0x348156['grep'](_0x37debb,function(_0x3260bc){
return-0x1<_0x4e5c78['call'](_0x52e02b,_0x3260bc)!==_0x4deb01;

}):_0x56f078['test'](_0x52e02b)?_0x348156['filter'](_0x52e02b,_0x37debb,_0x4deb01):(_0x52e02b=_0x348156['filter'](_0x52e02b,_0x37debb),_0x348156['grep'](_0x37debb,function(_0x2b39d1){
return-0x1<_0x4e5c78['call'](_0x52e02b,_0x2b39d1)!==_0x4deb01&&0x1===_0x2b39d1['nodeType'];

}));

}function _0x2eb366(_0x27c175,_0x751ad7){
for(;
(_0x27c175=_0x27c175[_0x751ad7])&&0x1!==_0x27c175['nodeType'];
);
return _0x27c175;

}function _0x1947a3(_0x3e9e22){
return _0x3e9e22;

}function _0x18a913(_0x5970d7){
throw _0x5970d7;

}function _0x2cfb07(_0x386aa3,_0x35ea18,_0x314413,_0x2d3ebb){
var _0x2b3ac8;
try{
_0x386aa3&&_0x348156['isFunction'](_0x2b3ac8=_0x386aa3['promise'])?_0x2b3ac8['call'](_0x386aa3)['done'](_0x35ea18)['fail'](_0x314413):_0x386aa3&&_0x348156['isFunction'](_0x2b3ac8=_0x386aa3['then'])?_0x2b3ac8['call'](_0x386aa3,_0x35ea18,_0x314413):_0x35ea18['apply'](void 0x0,[_0x386aa3]['slice'](_0x2d3ebb));

}catch(_0x5b3489){
_0x314413['apply'](void 0x0,[_0x5b3489]);

}
}function _0x2bce95(){
_0x1bf528['removeEventListener']('DOMContentLoaded',_0x2bce95);
_0x16c4af['removeEventListener']('load',_0x2bce95);
_0x348156['ready']();

}function _0x42b090(){
this['expando']=_0x348156['expando']+_0x42b090['uid']++;

}function _0x53eb0b(_0x54df1b,_0x5338ae,_0x5a32c7){
var _0x5c3c39;
if(void 0x0===_0x5a32c7&&0x1===_0x54df1b['nodeType'])if(_0x5c3c39='data-'+_0x5338ae['replace'](_0x289e0d,'-$&')['toLowerCase'](),_0x5a32c7=_0x54df1b['getAttribute'](_0x5c3c39),'string'==typeof _0x5a32c7){
try{
_0x5a32c7='true'===_0x5a32c7||'false'!==_0x5a32c7&&('null'===_0x5a32c7?null:_0x5a32c7===+_0x5a32c7+''?+_0x5a32c7:_0x2c1ec5['test'](_0x5a32c7)?JSON['parse'](_0x5a32c7):_0x5a32c7);

}catch(_0x4412d8){

}_0x3bc67f['set'](_0x54df1b,_0x5338ae,_0x5a32c7);

}else _0x5a32c7=void 0x0;
return _0x5a32c7;

}function _0x166dee(_0x280b8b,_0x2e00ff,_0x3204fd,_0x5dbf9c){
var _0x107d32,_0x5e80f5=0x1,_0x461b27=0x14,_0x1313a0=_0x5dbf9c?function(){
return _0x5dbf9c['cur']();

}:function(){
return _0x348156['css'](_0x280b8b,_0x2e00ff,'');

},_0x53fb75=_0x1313a0(),_0xeefaf6=_0x3204fd&&_0x3204fd[0x3]||(_0x348156['cssNumber'][_0x2e00ff]?'':'px'),_0x2ed462=(_0x348156['cssNumber'][_0x2e00ff]||'px'!==_0xeefaf6&&+_0x53fb75)&&_0x489949['exec'](_0x348156['css'](_0x280b8b,_0x2e00ff));
if(_0x2ed462&&_0x2ed462[0x3]!==_0xeefaf6){
_0xeefaf6=_0xeefaf6||_0x2ed462[0x3];
_0x3204fd=_0x3204fd||[];
_0x2ed462=+_0x53fb75||0x1;
do _0x5e80f5=_0x5e80f5||'.5',_0x2ed462/=_0x5e80f5,_0x348156['style'](_0x280b8b,_0x2e00ff,_0x2ed462+_0xeefaf6);
while(_0x5e80f5!==(_0x5e80f5=_0x1313a0()/_0x53fb75)&&0x1!==_0x5e80f5&&--_0x461b27);

}return _0x3204fd&&(_0x2ed462=+_0x2ed462||+_0x53fb75||0x0,_0x107d32=_0x3204fd[0x1]?_0x2ed462+(_0x3204fd[0x1]+0x1)*_0x3204fd[0x2]:+_0x3204fd[0x2],_0x5dbf9c&&(_0x5dbf9c['unit']=_0xeefaf6,_0x5dbf9c['start']=_0x2ed462,_0x5dbf9c['end']=_0x107d32)),_0x107d32;

}function _0x1baeb9(_0x37e42b,_0x4a7120){
for(var _0x4f2d00,_0x424de7,_0x5721f9=[],_0x3f5ab0=0x0,_0x129f48=_0x37e42b['length'];
_0x3f5ab0<_0x129f48;
_0x3f5ab0++)if(_0x424de7=_0x37e42b[_0x3f5ab0],_0x424de7['style'])if(_0x4f2d00=_0x424de7['style']['display'],_0x4a7120){
if('none'===_0x4f2d00&&(_0x5721f9[_0x3f5ab0]=_0x85ea16['get'](_0x424de7,'display')||null,_0x5721f9[_0x3f5ab0]||(_0x424de7['style']['display']='')),''===_0x424de7['style']['display']&&_0x496c75(_0x424de7)){
_0x4f2d00=_0x5721f9;
var _0x4d05ed=_0x3f5ab0,_0x3e08bd,_0x5751a1=void 0x0;
_0x3e08bd=_0x424de7['ownerDocument'];
var _0x6ae831=_0x424de7['nodeName'];
_0x3e08bd=(_0x424de7=_0x34ac43[_0x6ae831])?_0x424de7:(_0x5751a1=_0x3e08bd['body']['appendChild'](_0x3e08bd['createElement'](_0x6ae831)),_0x424de7=_0x348156['css'](_0x5751a1,'display'),_0x5751a1['parentNode']['removeChild'](_0x5751a1),'none'===_0x424de7&&(_0x424de7='block'),_0x34ac43[_0x6ae831]=_0x424de7,_0x424de7);
_0x4f2d00[_0x4d05ed]=_0x3e08bd;

}
}else'none'!==_0x4f2d00&&(_0x5721f9[_0x3f5ab0]='none',_0x85ea16['set'](_0x424de7,'display',_0x4f2d00));
for(_0x3f5ab0=0x0;
_0x3f5ab0<_0x129f48;
_0x3f5ab0++)null!=_0x5721f9[_0x3f5ab0]&&(_0x37e42b[_0x3f5ab0]['style']['display']=_0x5721f9[_0x3f5ab0]);
return _0x37e42b;

}function _0x2f2df7(_0x141d3f,_0x42b713){
var _0x48228d;
return _0x48228d='undefined'!=typeof _0x141d3f['getElementsByTagName']?_0x141d3f['getElementsByTagName'](_0x42b713||'*'):'undefined'!=typeof _0x141d3f['querySelectorAll']?_0x141d3f['querySelectorAll'](_0x42b713||'*'):[],void 0x0===_0x42b713||_0x42b713&&_0x145e7b(_0x141d3f,_0x42b713)?_0x348156['merge']([_0x141d3f],_0x48228d):_0x48228d;

}function _0x138177(_0x508e4b,_0x41c3a7){
for(var _0x21621a=0x0,_0x46e174=_0x508e4b['length'];
_0x21621a<_0x46e174;
_0x21621a++)_0x85ea16['set'](_0x508e4b[_0x21621a],'globalEval',!_0x41c3a7||_0x85ea16['get'](_0x41c3a7[_0x21621a],'globalEval'));

}function _0x92d4dd(_0x5e1e12,_0x41125c,_0xf02edd,_0x3f7e10,_0x521c75){
for(var _0x28f197,_0x3f039c,_0x31653a,_0x4f3281,_0x54e725=_0x41125c['createDocumentFragment'](),_0x1553c9=[],_0x236c18=0x0,_0xacbb39=_0x5e1e12['length'];
_0x236c18<_0xacbb39;
_0x236c18++)if(_0x28f197=_0x5e1e12[_0x236c18],_0x28f197||0x0===_0x28f197)if('object'===_0x348156['type'](_0x28f197))_0x348156['merge'](_0x1553c9,_0x28f197['nodeType']?[_0x28f197]:_0x28f197);
else if(_0x4b3bd2['test'](_0x28f197)){
_0x3f039c=_0x3f039c||_0x54e725['appendChild'](_0x41125c['createElement']('div'));
_0x31653a=(_0x52db5d['exec'](_0x28f197)||['',''])[0x1]['toLowerCase']();
_0x31653a=_0x17fe0b[_0x31653a]||_0x17fe0b['_default'];
_0x3f039c['innerHTML']=_0x31653a[0x1]+_0x348156['htmlPrefilter'](_0x28f197)+_0x31653a[0x2];
for(_0x31653a=_0x31653a[0x0];
_0x31653a--;
)_0x3f039c=_0x3f039c['lastChild'];
_0x348156['merge'](_0x1553c9,_0x3f039c['childNodes']);
_0x3f039c=_0x54e725['firstChild'];
_0x3f039c['textContent']='';

}else _0x1553c9['push'](_0x41125c['createTextNode'](_0x28f197));
_0x54e725['textContent']='';
for(_0x236c18=0x0;
_0x28f197=_0x1553c9[_0x236c18++];
)if(_0x3f7e10&&-0x1<_0x348156['inArray'](_0x28f197,_0x3f7e10))_0x521c75&&_0x521c75['push'](_0x28f197);
else if(_0x4f3281=_0x348156['contains'](_0x28f197['ownerDocument'],_0x28f197),_0x3f039c=_0x2f2df7(_0x54e725['appendChild'](_0x28f197),'script'),_0x4f3281&&_0x138177(_0x3f039c),_0xf02edd)for(_0x31653a=0x0;
_0x28f197=_0x3f039c[_0x31653a++];
)_0x1074c7['test'](_0x28f197['type']||'')&&_0xf02edd['push'](_0x28f197);
return _0x54e725;

}function _0x49c117(){
return!0x0;

}function _0x4d2400(){
return!0x1;

}function _0x4f703f(){
try{
return _0x1bf528['activeElement'];

}catch(_0x5ad94f){

}
}function _0x1481f4(_0x439644,_0x2d9710,_0x5e4b75,_0x4609c7,_0x239913,_0x3b37b5){
var _0x47c873,_0x3a69b6;
if('object'==typeof _0x2d9710){
'string'!=typeof _0x5e4b75&&(_0x4609c7=_0x4609c7||_0x5e4b75,_0x5e4b75=void 0x0);
for(_0x3a69b6 in _0x2d9710)_0x1481f4(_0x439644,_0x3a69b6,_0x5e4b75,_0x4609c7,_0x2d9710[_0x3a69b6],_0x3b37b5);
return _0x439644;

}if(null==_0x4609c7&&null==_0x239913?(_0x239913=_0x5e4b75,_0x4609c7=_0x5e4b75=void 0x0):null==_0x239913&&('string'==typeof _0x5e4b75?(_0x239913=_0x4609c7,_0x4609c7=void 0x0):(_0x239913=_0x4609c7,_0x4609c7=_0x5e4b75,_0x5e4b75=void 0x0)),!0x1===_0x239913)_0x239913=_0x4d2400;
else if(!_0x239913)return _0x439644;
return 0x1===_0x3b37b5&&(_0x47c873=_0x239913,_0x239913=function(_0x432e4e){
return _0x348156()['off'](_0x432e4e),_0x47c873['apply'](this,arguments);

},_0x239913['guid']=_0x47c873['guid']||(_0x47c873['guid']=_0x348156['guid']++)),_0x439644['each'](function(){
_0x348156['event']['add'](this,_0x2d9710,_0x239913,_0x4609c7,_0x5e4b75);

});

}function _0x220773(_0x1ba0b5,_0x26a5f1){
return _0x145e7b(_0x1ba0b5,'table')&&_0x145e7b(0xb!==_0x26a5f1['nodeType']?_0x26a5f1:_0x26a5f1['firstChild'],'tr')?_0x348156('>tbody',_0x1ba0b5)[0x0]||_0x1ba0b5:_0x1ba0b5;

}function _0x234471(_0x54db34){
return _0x54db34['type']=(null!==_0x54db34['getAttribute']('type'))+'/'+_0x54db34['type'],_0x54db34;

}function _0x9ec092(_0x4f2e20){
var _0x461d88=_0x20d8e5['exec'](_0x4f2e20['type']);
return _0x461d88?_0x4f2e20['type']=_0x461d88[0x1]:_0x4f2e20['removeAttribute']('type'),_0x4f2e20;

}function _0x46c114(_0x122123,_0xbf18a0){
var _0x18b398,_0xdae7a7,_0x541338,_0x4a71d3,_0x23fb81,_0x216bb9;
if(0x1===_0xbf18a0['nodeType']){
if(_0x85ea16['hasData'](_0x122123)&&(_0x18b398=_0x85ea16['access'](_0x122123),_0xdae7a7=_0x85ea16['set'](_0xbf18a0,_0x18b398),_0x216bb9=_0x18b398['events']))for(_0x541338 in(delete _0xdae7a7['handle'],_0xdae7a7['events']={

},_0x216bb9)){
_0x18b398=0x0;
for(_0xdae7a7=_0x216bb9[_0x541338]['length'];
_0x18b398<_0xdae7a7;
_0x18b398++)_0x348156['event']['add'](_0xbf18a0,_0x541338,_0x216bb9[_0x541338][_0x18b398]);

}_0x3bc67f['hasData'](_0x122123)&&(_0x4a71d3=_0x3bc67f['access'](_0x122123),_0x23fb81=_0x348156['extend']({

},_0x4a71d3),_0x3bc67f['set'](_0xbf18a0,_0x23fb81));

}
}function _0x4295ce(_0x4f8ab3,_0x376806,_0x494af0,_0x265be6){
_0x376806=_0x35e37d['apply']([],_0x376806);
var _0x34c9ee,_0x14b00f,_0x42f2cc,_0x42614c,_0x402e45=0x0,_0x48d27f=_0x4f8ab3['length'],_0x4d9785=_0x48d27f-0x1,_0x37c364=_0x376806[0x0],_0x37ac7c=_0x348156['isFunction'](_0x37c364);
if(_0x37ac7c||0x1<_0x48d27f&&'string'==typeof _0x37c364&&!_0x31ee8a['checkClone']&&_0x4421dd['test'](_0x37c364))return _0x4f8ab3['each'](function(_0x3e11d6){
var _0x574418=_0x4f8ab3['eq'](_0x3e11d6);
_0x37ac7c&&(_0x376806[0x0]=_0x37c364['call'](this,_0x3e11d6,_0x574418['html']()));
_0x4295ce(_0x574418,_0x376806,_0x494af0,_0x265be6);

});
if(_0x48d27f&&(_0x34c9ee=_0x92d4dd(_0x376806,_0x4f8ab3[0x0]['ownerDocument'],!0x1,_0x4f8ab3,_0x265be6),_0x14b00f=_0x34c9ee['firstChild'],0x1===_0x34c9ee['childNodes']['length']&&(_0x34c9ee=_0x14b00f),_0x14b00f||_0x265be6)){
_0x14b00f=_0x348156['map'](_0x2f2df7(_0x34c9ee,'script'),_0x234471);
for(_0x42f2cc=_0x14b00f['length'];
_0x402e45<_0x48d27f;
_0x402e45++)_0x42614c=_0x34c9ee,_0x402e45!==_0x4d9785&&(_0x42614c=_0x348156['clone'](_0x42614c,!0x0,!0x0),_0x42f2cc&&_0x348156['merge'](_0x14b00f,_0x2f2df7(_0x42614c,'script'))),_0x494af0['call'](_0x4f8ab3[_0x402e45],_0x42614c,_0x402e45);
if(_0x42f2cc){
_0x34c9ee=_0x14b00f[_0x14b00f['length']-0x1]['ownerDocument'];
_0x348156['map'](_0x14b00f,_0x9ec092);
for(_0x402e45=0x0;
_0x402e45<_0x42f2cc;
_0x402e45++)_0x42614c=_0x14b00f[_0x402e45],_0x1074c7['test'](_0x42614c['type']||'')&&!_0x85ea16['access'](_0x42614c,'globalEval')&&_0x348156['contains'](_0x34c9ee,_0x42614c)&&(_0x42614c['src']?_0x348156['_evalUrl']&&_0x348156['_evalUrl'](_0x42614c['src']):_0x2a2d2c(_0x42614c['textContent']['replace'](_0x3e8833,''),_0x34c9ee));

}
}return _0x4f8ab3;

}function _0x22b886(_0x331382,_0x80e45,_0x476c14){
for(var _0x3c022b=_0x80e45?_0x348156['filter'](_0x80e45,_0x331382):_0x331382,_0x5da83c=0x0;
null!=(_0x80e45=_0x3c022b[_0x5da83c]);
_0x5da83c++)_0x476c14||0x1!==_0x80e45['nodeType']||_0x348156['cleanData'](_0x2f2df7(_0x80e45)),_0x80e45['parentNode']&&(_0x476c14&&_0x348156['contains'](_0x80e45['ownerDocument'],_0x80e45)&&_0x138177(_0x2f2df7(_0x80e45,'script')),_0x80e45['parentNode']['removeChild'](_0x80e45));
return _0x331382;

}function _0x440738(_0x3c805d,_0x2b1834,_0x56465c){
var _0x1fd2a0,_0x5aae8f,_0x563b0c,_0x11357a,_0x8762e=_0x3c805d['style'];
return _0x56465c=_0x56465c||_0x466ef1(_0x3c805d),_0x56465c&&(_0x11357a=_0x56465c['getPropertyValue'](_0x2b1834)||_0x56465c[_0x2b1834],''!==_0x11357a||_0x348156['contains'](_0x3c805d['ownerDocument'],_0x3c805d)||(_0x11357a=_0x348156['style'](_0x3c805d,_0x2b1834)),!_0x31ee8a['pixelMarginRight']()&&_0xda6025['test'](_0x11357a)&&_0x47bb36['test'](_0x2b1834)&&(_0x1fd2a0=_0x8762e['width'],_0x5aae8f=_0x8762e['minWidth'],_0x563b0c=_0x8762e['maxWidth'],_0x8762e['minWidth']=_0x8762e['maxWidth']=_0x8762e['width']=_0x11357a,_0x11357a=_0x56465c['width'],_0x8762e['width']=_0x1fd2a0,_0x8762e['minWidth']=_0x5aae8f,_0x8762e['maxWidth']=_0x563b0c)),void 0x0!==_0x11357a?_0x11357a+'':_0x11357a;

}function _0xe4901f(_0xa78ee0,_0x1e2abd){
return{
'get':function(){
return _0xa78ee0()?void delete this['get']:(this['get']=_0x1e2abd)['apply'](this,arguments);

}
};

}function _0x126441(_0x550b83){
var _0x84f52=_0x348156['cssProps'][_0x550b83];
if(!_0x84f52){
var _0x84f52=_0x348156['cssProps'],_0x33a099;
_0x5d58e2:if(_0x33a099=_0x550b83,!(_0x33a099 in _0x3155bf)){
for(var _0x2ace54=_0x33a099[0x0]['toUpperCase']()+_0x33a099['slice'](0x1),_0x3c90a6=_0x3fae10['length'];
_0x3c90a6--;
)if(_0x33a099=_0x3fae10[_0x3c90a6]+_0x2ace54,_0x33a099 in _0x3155bf)break _0x5d58e2;
_0x33a099=void 0x0;

}_0x84f52=_0x84f52[_0x550b83]=_0x33a099||_0x550b83;

}return _0x84f52;

}function _0xc415ce(_0x1e92bd,_0xad1e6f,_0x48b217){
return(_0x1e92bd=_0x489949['exec'](_0xad1e6f))?Math['max'](0x0,_0x1e92bd[0x2]-(_0x48b217||0x0))+(_0x1e92bd[0x3]||'px'):_0xad1e6f;

}function _0x4b1d57(_0x2bfbb3,_0x37127a,_0x1c9cd3,_0xca3796,_0x3ac8e5){
var _0x14ec15=0x0;
for(_0x37127a=_0x1c9cd3===(_0xca3796?'border':'content')?0x4:'width'===_0x37127a?0x1:0x0;
0x4>_0x37127a;
_0x37127a+=0x2)'margin'===_0x1c9cd3&&(_0x14ec15+=_0x348156['css'](_0x2bfbb3,_0x1c9cd3+_0x21ec7a[_0x37127a],!0x0,_0x3ac8e5)),_0xca3796?('content'===_0x1c9cd3&&(_0x14ec15-=_0x348156['css'](_0x2bfbb3,'padding'+_0x21ec7a[_0x37127a],!0x0,_0x3ac8e5)),'margin'!==_0x1c9cd3&&(_0x14ec15-=_0x348156['css'](_0x2bfbb3,'border'+_0x21ec7a[_0x37127a]+'Width',!0x0,_0x3ac8e5))):(_0x14ec15+=_0x348156['css'](_0x2bfbb3,'padding'+_0x21ec7a[_0x37127a],!0x0,_0x3ac8e5),'padding'!==_0x1c9cd3&&(_0x14ec15+=_0x348156['css'](_0x2bfbb3,'border'+_0x21ec7a[_0x37127a]+'Width',!0x0,_0x3ac8e5)));
return _0x14ec15;

}function _0x356b52(_0x2caa05,_0x10f4d9,_0x4e85bb){
var _0x412843,_0xfe5d5d=_0x466ef1(_0x2caa05),_0x5144ed=_0x440738(_0x2caa05,_0x10f4d9,_0xfe5d5d),_0x5e348e='border-box'===_0x348156['css'](_0x2caa05,'boxSizing',!0x1,_0xfe5d5d);
return _0xda6025['test'](_0x5144ed)?_0x5144ed:(_0x412843=_0x5e348e&&(_0x31ee8a['boxSizingReliable']()||_0x5144ed===_0x2caa05['style'][_0x10f4d9]),'auto'===_0x5144ed&&(_0x5144ed=_0x2caa05['offset'+_0x10f4d9[0x0]['toUpperCase']()+_0x10f4d9['slice'](0x1)]),_0x5144ed=parseFloat(_0x5144ed)||0x0,_0x5144ed+_0x4b1d57(_0x2caa05,_0x10f4d9,_0x4e85bb||(_0x5e348e?'border':'content'),_0x412843,_0xfe5d5d)+'px');

}function _0x59f5dd(_0x7fc738,_0x2a81fd,_0x37e67a,_0x214b34,_0x7af0db){
return new _0x59f5dd['prototype']['init'](_0x7fc738,_0x2a81fd,_0x37e67a,_0x214b34,_0x7af0db);

}function _0x5e2bc4(){
_0x179e64&&(!0x1===_0x1bf528['hidden']&&_0x16c4af['requestAnimationFrame']?_0x16c4af['requestAnimationFrame'](_0x5e2bc4):_0x16c4af['setTimeout'](_0x5e2bc4,_0x348156['fx']['interval']),_0x348156['fx']['tick']());

}function _0x2ae637(){
return _0x16c4af['setTimeout'](function(){
_0x472cb8=void 0x0;

}),_0x472cb8=_0x348156['now']();

}function _0x5a63db(_0x32d406,_0x28f22b){
var _0x5c8f07,_0x23a8e4=0x0,_0x4b54f1={
'height':_0x32d406
};
for(_0x28f22b=_0x28f22b?0x1:0x0;
0x4>_0x23a8e4;
_0x23a8e4+=0x2-_0x28f22b)_0x5c8f07=_0x21ec7a[_0x23a8e4],_0x4b54f1['margin'+_0x5c8f07]=_0x4b54f1['padding'+_0x5c8f07]=_0x32d406;
return _0x28f22b&&(_0x4b54f1['opacity']=_0x4b54f1['width']=_0x32d406),_0x4b54f1;

}function _0x39bc41(_0x5ebec2,_0x3bd5e8,_0x5d4df0){
for(var _0x3c829b,_0x69693f=(_0x56c221['tweeners'][_0x3bd5e8]||[])['concat'](_0x56c221['tweeners']['*']),_0x247c49=0x0,_0xf89fac=_0x69693f['length'];
_0x247c49<_0xf89fac;
_0x247c49++)if(_0x3c829b=_0x69693f[_0x247c49]['call'](_0x5d4df0,_0x3bd5e8,_0x5ebec2))return _0x3c829b;

}function _0x56c221(_0x196a95,_0x5a6a96,_0x397eed){
var _0x25945a,_0x3cb2a5,_0x49110c=0x0,_0x549f53=_0x56c221['prefilters']['length'],_0x335872=_0x348156['Deferred']()['always'](function(){
delete _0x37dab1['elem'];

}),_0x37dab1=function(){
if(_0x3cb2a5)return!0x1;
for(var _0x373172=_0x472cb8||_0x2ae637(),_0x373172=Math['max'](0x0,_0x28bbb9['startTime']+_0x28bbb9['duration']-_0x373172),_0x3118a5=0x1-(_0x373172/_0x28bbb9['duration']||0x0),_0x27bcc5=0x0,_0x5dcc55=_0x28bbb9['tweens']['length'];
_0x27bcc5<_0x5dcc55;
_0x27bcc5++)_0x28bbb9['tweens'][_0x27bcc5]['run'](_0x3118a5);
return _0x335872['notifyWith'](_0x196a95,[_0x28bbb9,_0x3118a5,_0x373172]),0x1>_0x3118a5&&_0x5dcc55?_0x373172:(_0x5dcc55||_0x335872['notifyWith'](_0x196a95,[_0x28bbb9,0x1,0x0]),_0x335872['resolveWith'](_0x196a95,[_0x28bbb9]),!0x1);

},_0x28bbb9=_0x335872['promise']({
'elem':_0x196a95,'props':_0x348156['extend']({

},_0x5a6a96),'opts':_0x348156['extend'](!0x0,{
'specialEasing':{

},'easing':_0x348156['easing']['_default']
},_0x397eed),'originalProperties':_0x5a6a96,'originalOptions':_0x397eed,'startTime':_0x472cb8||_0x2ae637(),'duration':_0x397eed['duration'],'tweens':[],'createTween':function(_0x40d29b,_0x1b1443){
var _0x24fcf6=_0x348156['Tween'](_0x196a95,_0x28bbb9['opts'],_0x40d29b,_0x1b1443,_0x28bbb9['opts']['specialEasing'][_0x40d29b]||_0x28bbb9['opts']['easing']);
return _0x28bbb9['tweens']['push'](_0x24fcf6),_0x24fcf6;

},'stop':function(_0x332146){
var _0x429d97=0x0,_0x16d8c1=_0x332146?_0x28bbb9['tweens']['length']:0x0;
if(_0x3cb2a5)return this;
for(_0x3cb2a5=!0x0;
_0x429d97<_0x16d8c1;
_0x429d97++)_0x28bbb9['tweens'][_0x429d97]['run'](0x1);
return _0x332146?(_0x335872['notifyWith'](_0x196a95,[_0x28bbb9,0x1,0x0]),_0x335872['resolveWith'](_0x196a95,[_0x28bbb9,_0x332146])):_0x335872['rejectWith'](_0x196a95,[_0x28bbb9,_0x332146]),this;

}
});
_0x5a6a96=_0x28bbb9['props'];
_0x397eed=_0x28bbb9['opts']['specialEasing'];
var _0x6c7802,_0x197559,_0x536184,_0x1da9e6;
for(_0x25945a in _0x5a6a96)if(_0x6c7802=_0x348156['camelCase'](_0x25945a),_0x197559=_0x397eed[_0x6c7802],_0x536184=_0x5a6a96[_0x25945a],Array['isArray'](_0x536184)&&(_0x197559=_0x536184[0x1],_0x536184=_0x5a6a96[_0x25945a]=_0x536184[0x0]),_0x25945a!==_0x6c7802&&(_0x5a6a96[_0x6c7802]=_0x536184,delete _0x5a6a96[_0x25945a]),_0x1da9e6=_0x348156['cssHooks'][_0x6c7802],_0x1da9e6&&'expand'in _0x1da9e6)for(_0x25945a in(_0x536184=_0x1da9e6['expand'](_0x536184),delete _0x5a6a96[_0x6c7802],_0x536184))_0x25945a in _0x5a6a96||(_0x5a6a96[_0x25945a]=_0x536184[_0x25945a],_0x397eed[_0x25945a]=_0x197559);
else _0x397eed[_0x6c7802]=_0x197559;
for(;
_0x49110c<_0x549f53;
_0x49110c++)if(_0x25945a=_0x56c221['prefilters'][_0x49110c]['call'](_0x28bbb9,_0x196a95,_0x5a6a96,_0x28bbb9['opts']))return _0x348156['isFunction'](_0x25945a['stop'])&&(_0x348156['_queueHooks'](_0x28bbb9['elem'],_0x28bbb9['opts']['queue'])['stop']=_0x348156['proxy'](_0x25945a['stop'],_0x25945a)),_0x25945a;
return _0x348156['map'](_0x5a6a96,_0x39bc41,_0x28bbb9),_0x348156['isFunction'](_0x28bbb9['opts']['start'])&&_0x28bbb9['opts']['start']['call'](_0x196a95,_0x28bbb9),_0x28bbb9['progress'](_0x28bbb9['opts']['progress'])['done'](_0x28bbb9['opts']['done'],_0x28bbb9['opts']['complete'])['fail'](_0x28bbb9['opts']['fail'])['always'](_0x28bbb9['opts']['always']),_0x348156['fx']['timer'](_0x348156['extend'](_0x37dab1,{
'elem':_0x196a95,'anim':_0x28bbb9,'queue':_0x28bbb9['opts']['queue']
})),_0x28bbb9;

}function _0x2dab35(_0x1d38c3){
return(_0x1d38c3['match'](_0x6d95bc)||[])['join']('\x20');

}function _0x19ed17(_0x1cfbf8){
return _0x1cfbf8['getAttribute']&&_0x1cfbf8['getAttribute']('class')||'';

}function _0x1fe51b(_0x547a1b,_0x2bcc59,_0x20d9c6,_0x46d77d){
var _0x3dcaa8;
if(Array['isArray'](_0x2bcc59))_0x348156['each'](_0x2bcc59,function(_0x2784ca,_0x5ca55d){
_0x20d9c6||_0x1dea06['test'](_0x547a1b)?_0x46d77d(_0x547a1b,_0x5ca55d):_0x1fe51b(_0x547a1b+'['+('object'==typeof _0x5ca55d&&null!=_0x5ca55d?_0x2784ca:'')+']',_0x5ca55d,_0x20d9c6,_0x46d77d);

});
else if(_0x20d9c6||'object'!==_0x348156['type'](_0x2bcc59))_0x46d77d(_0x547a1b,_0x2bcc59);
else for(_0x3dcaa8 in _0x2bcc59)_0x1fe51b(_0x547a1b+'['+_0x3dcaa8+']',_0x2bcc59[_0x3dcaa8],_0x20d9c6,_0x46d77d);

}function _0x32486a(_0x36bc68){
return function(_0x2564b4,_0x51c0da){
'string'!=typeof _0x2564b4&&(_0x51c0da=_0x2564b4,_0x2564b4='*');
var _0xe7676,_0x1bdb0b=0x0,_0x4206bd=_0x2564b4['toLowerCase']()['match'](_0x6d95bc)||[];
if(_0x348156['isFunction'](_0x51c0da))for(;
_0xe7676=_0x4206bd[_0x1bdb0b++];
)'+'===_0xe7676[0x0]?(_0xe7676=_0xe7676['slice'](0x1)||'*',(_0x36bc68[_0xe7676]=_0x36bc68[_0xe7676]||[])['unshift'](_0x51c0da)):(_0x36bc68[_0xe7676]=_0x36bc68[_0xe7676]||[])['push'](_0x51c0da);

};

}function _0x50893d(_0x269f68,_0x4bfb4c,_0x1fd7c5,_0xe64105){
function _0x5ad709(_0x3dd049){
var _0x107234;
return _0x4034ac[_0x3dd049]=!0x0,_0x348156['each'](_0x269f68[_0x3dd049]||[],function(_0x234118,_0x25a610){
var _0x40204d=_0x25a610(_0x4bfb4c,_0x1fd7c5,_0xe64105);
return'string'!=typeof _0x40204d||_0x2fcbab||_0x4034ac[_0x40204d]?_0x2fcbab?!(_0x107234=_0x40204d):void 0x0:(_0x4bfb4c['dataTypes']['unshift'](_0x40204d),_0x5ad709(_0x40204d),!0x1);

}),_0x107234;

}var _0x4034ac={

},_0x2fcbab=_0x269f68===_0x5a9f19;
return _0x5ad709(_0x4bfb4c['dataTypes'][0x0])||!_0x4034ac['*']&&_0x5ad709('*');

}function _0x2f8df4(_0xec7451,_0x5e4792){
var _0x8ec442,_0xac78a7,_0x37960c=_0x348156['ajaxSettings']['flatOptions']||{

};
for(_0x8ec442 in _0x5e4792)void 0x0!==_0x5e4792[_0x8ec442]&&((_0x37960c[_0x8ec442]?_0xec7451:_0xac78a7||(_0xac78a7={

}))[_0x8ec442]=_0x5e4792[_0x8ec442]);
return _0xac78a7&&_0x348156['extend'](!0x0,_0xec7451,_0xac78a7),_0xec7451;

}var _0x2df8f4=[],_0x1bf528=_0x16c4af['document'],_0x286bb9=Object['getPrototypeOf'],_0x71408b=_0x2df8f4['slice'],_0x35e37d=_0x2df8f4['concat'],_0x1b70a7=_0x2df8f4['push'],_0x4e5c78=_0x2df8f4['indexOf'],_0x20043a={

},_0x14c308=_0x20043a['toString'],_0x12a45a=_0x20043a['hasOwnProperty'],_0x3fc58d=_0x12a45a['toString'],_0x4edb68=_0x3fc58d['call'](Object),_0x31ee8a={

},_0x348156=function(_0x51a504,_0x19311d){
return new _0x348156['fn']['init'](_0x51a504,_0x19311d);

},_0x2f61cc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x4d2d85=/^-ms-/,_0x250ea8=/-([a-z])/g,_0x6e1678=function(_0x37f6f3,_0x29c135){
return _0x29c135['toUpperCase']();

};
_0x348156['fn']=_0x348156['prototype']={
'jquery':'3.2.1','constructor':_0x348156,'length':0x0,'toArray':function(){
return _0x71408b['call'](this);

},'get':function(_0x454242){
return null==_0x454242?_0x71408b['call'](this):0x0>_0x454242?this[_0x454242+this['length']]:this[_0x454242];

},'pushStack':function(_0x502ca4){
_0x502ca4=_0x348156['merge'](this['constructor'](),_0x502ca4);
return _0x502ca4['prevObject']=this,_0x502ca4;

},'each':function(_0x249fbc){
return _0x348156['each'](this,_0x249fbc);

},'map':function(_0x355078){
return this['pushStack'](_0x348156['map'](this,function(_0x2eb02a,_0x53bc37){
return _0x355078['call'](_0x2eb02a,_0x53bc37,_0x2eb02a);

}));

},'slice':function(){
return this['pushStack'](_0x71408b['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x19b71b){
var _0x37dc48=this['length'];
_0x19b71b=+_0x19b71b+(0x0>_0x19b71b?_0x37dc48:0x0);
return this['pushStack'](0x0<=_0x19b71b&&_0x19b71b<_0x37dc48?[this[_0x19b71b]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x1b70a7,'sort':_0x2df8f4['sort'],'splice':_0x2df8f4['splice']
};
_0x348156['extend']=_0x348156['fn']['extend']=function(){
var _0x35cec8,_0x5c8464,_0x1a9c8a,_0x18a050,_0x5a07ae,_0x2ec738,_0x51bd64=arguments[0x0]||{

},_0xe23c1=0x1,_0x41d177=arguments['length'],_0x6d8a74=!0x1;
'boolean'==typeof _0x51bd64&&(_0x6d8a74=_0x51bd64,_0x51bd64=arguments[_0xe23c1]||{

},_0xe23c1++);
'object'==typeof _0x51bd64||_0x348156['isFunction'](_0x51bd64)||(_0x51bd64={

});
for(_0xe23c1===_0x41d177&&(_0x51bd64=this,_0xe23c1--);
_0xe23c1<_0x41d177;
_0xe23c1++)if(null!=(_0x35cec8=arguments[_0xe23c1]))for(_0x5c8464 in _0x35cec8)_0x1a9c8a=_0x51bd64[_0x5c8464],_0x18a050=_0x35cec8[_0x5c8464],_0x51bd64!==_0x18a050&&(_0x6d8a74&&_0x18a050&&(_0x348156['isPlainObject'](_0x18a050)||(_0x5a07ae=Array['isArray'](_0x18a050)))?(_0x5a07ae?(_0x5a07ae=!0x1,_0x2ec738=_0x1a9c8a&&Array['isArray'](_0x1a9c8a)?_0x1a9c8a:[]):_0x2ec738=_0x1a9c8a&&_0x348156['isPlainObject'](_0x1a9c8a)?_0x1a9c8a:{

},_0x51bd64[_0x5c8464]=_0x348156['extend'](_0x6d8a74,_0x2ec738,_0x18a050)):void 0x0!==_0x18a050&&(_0x51bd64[_0x5c8464]=_0x18a050));
return _0x51bd64;

};
_0x348156['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x1f4b48){
throw Error(_0x1f4b48);

},'noop':function(){

},'isFunction':function(_0x18144f){
return'function'===_0x348156['type'](_0x18144f);

},'isWindow':function(_0x2ebcdb){
return null!=_0x2ebcdb&&_0x2ebcdb===_0x2ebcdb['window'];

},'isNumeric':function(_0x536531){
var _0xb67a5c=_0x348156['type'](_0x536531);
return('number'===_0xb67a5c||'string'===_0xb67a5c)&&!isNaN(_0x536531-parseFloat(_0x536531));

},'isPlainObject':function(_0x4d048d){
var _0xf4ea67,_0x18a41c;
return!(!_0x4d048d||'[object\x20Object]'!==_0x14c308['call'](_0x4d048d))&&(!(_0xf4ea67=_0x286bb9(_0x4d048d))||(_0x18a41c=_0x12a45a['call'](_0xf4ea67,'constructor')&&_0xf4ea67['constructor'],'function'==typeof _0x18a41c&&_0x3fc58d['call'](_0x18a41c)===_0x4edb68));

},'isEmptyObject':function(_0x406667){
for(var _0x3f8258 in _0x406667)return!0x1;
return!0x0;

},'type':function(_0x1935b6){
return null==_0x1935b6?_0x1935b6+'':'object'==typeof _0x1935b6||'function'==typeof _0x1935b6?_0x20043a[_0x14c308['call'](_0x1935b6)]||'object':typeof _0x1935b6;

},'globalEval':function(_0x3ac294){
_0x2a2d2c(_0x3ac294);

},'camelCase':function(_0x2868ee){
return _0x2868ee['replace'](_0x4d2d85,'ms-')['replace'](_0x250ea8,_0x6e1678);

},'each':function(_0x352fd8,_0x105037){
var _0x199ab3,_0xd82e72=0x0;
if(_0x10f3bd(_0x352fd8))for(_0x199ab3=_0x352fd8['length'];
_0xd82e72<_0x199ab3&&!0x1!==_0x105037['call'](_0x352fd8[_0xd82e72],_0xd82e72,_0x352fd8[_0xd82e72]);
_0xd82e72++);
else for(_0xd82e72 in _0x352fd8)if(!0x1===_0x105037['call'](_0x352fd8[_0xd82e72],_0xd82e72,_0x352fd8[_0xd82e72]))break;
return _0x352fd8;

},'trim':function(_0x2f2bd0){
return null==_0x2f2bd0?'':(_0x2f2bd0+'')['replace'](_0x2f61cc,'');

},'makeArray':function(_0x5dfe79,_0x5b7705){
var _0x36579a=_0x5b7705||[];
return null!=_0x5dfe79&&(_0x10f3bd(Object(_0x5dfe79))?_0x348156['merge'](_0x36579a,'string'==typeof _0x5dfe79?[_0x5dfe79]:_0x5dfe79):_0x1b70a7['call'](_0x36579a,_0x5dfe79)),_0x36579a;

},'inArray':function(_0x5ae9bb,_0x5435ce,_0x40188e){
return null==_0x5435ce?-0x1:_0x4e5c78['call'](_0x5435ce,_0x5ae9bb,_0x40188e);

},'merge':function(_0x294e01,_0x3de70c){
for(var _0xe2a0ec=+_0x3de70c['length'],_0x55155c=0x0,_0x4a4006=_0x294e01['length'];
_0x55155c<_0xe2a0ec;
_0x55155c++)_0x294e01[_0x4a4006++]=_0x3de70c[_0x55155c];
return _0x294e01['length']=_0x4a4006,_0x294e01;

},'grep':function(_0x105d41,_0x1c8b3b,_0x172cc2){
for(var _0xf14a0e=[],_0x4be3d3=0x0,_0x20b54f=_0x105d41['length'],_0x459e07=!_0x172cc2;
_0x4be3d3<_0x20b54f;
_0x4be3d3++)_0x172cc2=!_0x1c8b3b(_0x105d41[_0x4be3d3],_0x4be3d3),_0x172cc2!==_0x459e07&&_0xf14a0e['push'](_0x105d41[_0x4be3d3]);
return _0xf14a0e;

},'map':function(_0x1faf40,_0x8e10d4,_0x3f97db){
var _0x20d53f,_0x135eee,_0x3681d7=0x0,_0x5da4e3=[];
if(_0x10f3bd(_0x1faf40))for(_0x20d53f=_0x1faf40['length'];
_0x3681d7<_0x20d53f;
_0x3681d7++)_0x135eee=_0x8e10d4(_0x1faf40[_0x3681d7],_0x3681d7,_0x3f97db),null!=_0x135eee&&_0x5da4e3['push'](_0x135eee);
else for(_0x3681d7 in _0x1faf40)_0x135eee=_0x8e10d4(_0x1faf40[_0x3681d7],_0x3681d7,_0x3f97db),null!=_0x135eee&&_0x5da4e3['push'](_0x135eee);
return _0x35e37d['apply']([],_0x5da4e3);

},'guid':0x1,'proxy':function(_0x37eb46,_0x5d5b76){
var _0x3afc22,_0x470ccf,_0x2535d2;
if('string'==typeof _0x5d5b76&&(_0x3afc22=_0x37eb46[_0x5d5b76],_0x5d5b76=_0x37eb46,_0x37eb46=_0x3afc22),_0x348156['isFunction'](_0x37eb46))return _0x470ccf=_0x71408b['call'](arguments,0x2),_0x2535d2=function(){
return _0x37eb46['apply'](_0x5d5b76||this,_0x470ccf['concat'](_0x71408b['call'](arguments)));

},_0x2535d2['guid']=_0x37eb46['guid']=_0x37eb46['guid']||_0x348156['guid']++,_0x2535d2;

},'now':Date['now'],'support':_0x31ee8a
});
'function'==typeof Symbol&&(_0x348156['fn'][Symbol['iterator']]=_0x2df8f4[Symbol['iterator']]);
_0x348156['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x25706b,_0x1634ff){
_0x20043a['[object\x20'+_0x1634ff+']']=_0x1634ff['toLowerCase']();

});
var _0x47948f,_0x44633c=_0x16c4af,_0x4d90ca=function(_0x1dd42d,_0x4357ef,_0x3449ba,_0x3b8c63){
var _0x2ee20c,_0x3ffe82,_0x2f2692,_0x5b3559,_0x12d64d,_0x431017=_0x4357ef&&_0x4357ef['ownerDocument'],_0x22d210=_0x4357ef?_0x4357ef['nodeType']:0x9;
if(_0x3449ba=_0x3449ba||[],'string'!=typeof _0x1dd42d||!_0x1dd42d||0x1!==_0x22d210&&0x9!==_0x22d210&&0xb!==_0x22d210)return _0x3449ba;
if(!_0x3b8c63&&((_0x4357ef?_0x4357ef['ownerDocument']||_0x4357ef:_0x58c771)!==_0x3bc2e0&&_0x22c715(_0x4357ef),_0x4357ef=_0x4357ef||_0x3bc2e0,_0x33245a)){
if(0xb!==_0x22d210&&(_0x5b3559=_0x42132e['exec'](_0x1dd42d)))if(_0x2ee20c=_0x5b3559[0x1])if(0x9===_0x22d210){
if(!(_0x3ffe82=_0x4357ef['getElementById'](_0x2ee20c)))return _0x3449ba;
if(_0x3ffe82['id']===_0x2ee20c)return _0x3449ba['push'](_0x3ffe82),_0x3449ba;

}else{
if(_0x431017&&(_0x3ffe82=_0x431017['getElementById'](_0x2ee20c))&&_0x870b23(_0x4357ef,_0x3ffe82)&&_0x3ffe82['id']===_0x2ee20c)return _0x3449ba['push'](_0x3ffe82),_0x3449ba;

}else{
if(_0x5b3559[0x2])return _0x22a82a['apply'](_0x3449ba,_0x4357ef['getElementsByTagName'](_0x1dd42d)),_0x3449ba;
if((_0x2ee20c=_0x5b3559[0x3])&&_0x550d7a['getElementsByClassName']&&_0x4357ef['getElementsByClassName'])return _0x22a82a['apply'](_0x3449ba,_0x4357ef['getElementsByClassName'](_0x2ee20c)),_0x3449ba;

}if(_0x550d7a['qsa']&&!_0x98ad8f[_0x1dd42d+'\x20']&&(!_0x150df1||!_0x150df1['test'](_0x1dd42d))){
if(0x1!==_0x22d210)_0x431017=_0x4357ef,_0x12d64d=_0x1dd42d;
else if('object'!==_0x4357ef['nodeName']['toLowerCase']()){
(_0x2f2692=_0x4357ef['getAttribute']('id'))?_0x2f2692=_0x2f2692['replace'](_0x1bb72f,_0x50198a):_0x4357ef['setAttribute']('id',_0x2f2692=_0x4e312a);
_0x3ffe82=_0x521a86(_0x1dd42d);
for(_0x2ee20c=_0x3ffe82['length'];
_0x2ee20c--;
)_0x3ffe82[_0x2ee20c]='#'+_0x2f2692+'\x20'+_0x49cc08(_0x3ffe82[_0x2ee20c]);
_0x12d64d=_0x3ffe82['join'](',');
_0x431017=_0x35f50d['test'](_0x1dd42d)&&_0x5c3069(_0x4357ef['parentNode'])||_0x4357ef;

}if(_0x12d64d)try{
return _0x22a82a['apply'](_0x3449ba,_0x431017['querySelectorAll'](_0x12d64d)),_0x3449ba;

}catch(_0x359691){

}finally{
_0x2f2692===_0x4e312a&&_0x4357ef['removeAttribute']('id');

}
}
}return _0x2ad385(_0x1dd42d['replace'](_0x4ed251,'$1'),_0x4357ef,_0x3449ba,_0x3b8c63);

},_0x17d944=function(){
function _0x82efa0(_0x246f33,_0x298442){
return _0x15862a['push'](_0x246f33+'\x20')>_0x20fa1b['cacheLength']&&delete _0x82efa0[_0x15862a['shift']()],_0x82efa0[_0x246f33+'\x20']=_0x298442;

}var _0x15862a=[];
return _0x82efa0;

},_0x1318b0=function(_0x2035f9){
return _0x2035f9[_0x4e312a]=!0x0,_0x2035f9;

},_0x21930b=function(_0x35b358){
var _0x3a35ce=_0x3bc2e0['createElement']('fieldset');
try{
return!!_0x35b358(_0x3a35ce);

}catch(_0x5cb632){
return!0x1;

}finally{
_0x3a35ce['parentNode']&&_0x3a35ce['parentNode']['removeChild'](_0x3a35ce);

}
},_0x454caa=function(_0x227135,_0x203a43){
for(var _0x59617b=_0x227135['split']('|'),_0x276167=_0x59617b['length'];
_0x276167--;
)_0x20fa1b['attrHandle'][_0x59617b[_0x276167]]=_0x203a43;

},_0x4ce2f5=function(_0x4756cd,_0x18c04d){
var _0x3986d8=_0x18c04d&&_0x4756cd,_0x5b36bc=_0x3986d8&&0x1===_0x4756cd['nodeType']&&0x1===_0x18c04d['nodeType']&&_0x4756cd['sourceIndex']-_0x18c04d['sourceIndex'];
if(_0x5b36bc)return _0x5b36bc;
if(_0x3986d8)for(;
_0x3986d8=_0x3986d8['nextSibling'];
)if(_0x3986d8===_0x18c04d)return-0x1;
return _0x4756cd?0x1:-0x1;

},_0x491226=function(_0xafd2d0){
return function(_0x208567){
return'input'===_0x208567['nodeName']['toLowerCase']()&&_0x208567['type']===_0xafd2d0;

};

},_0x28b9b1=function(_0x19fcb4){
return function(_0x1ea09e){
var _0x4034c9=_0x1ea09e['nodeName']['toLowerCase']();
return('input'===_0x4034c9||'button'===_0x4034c9)&&_0x1ea09e['type']===_0x19fcb4;

};

},_0x276c03=function(_0x407bea){
return function(_0x307f60){
return'form'in _0x307f60?_0x307f60['parentNode']&&!0x1===_0x307f60['disabled']?'label'in _0x307f60?'label'in _0x307f60['parentNode']?_0x307f60['parentNode']['disabled']===_0x407bea:_0x307f60['disabled']===_0x407bea:_0x307f60['isDisabled']===_0x407bea||_0x307f60['isDisabled']!==!_0x407bea&&_0x4d5b75(_0x307f60)===_0x407bea:_0x307f60['disabled']===_0x407bea:'label'in _0x307f60&&_0x307f60['disabled']===_0x407bea;

};

},_0x1d4d5c=function(_0xfaf0e4){
return _0x1318b0(function(_0x5c9ce1){
return _0x5c9ce1=+_0x5c9ce1,_0x1318b0(function(_0xb4c21d,_0x1be43f){
for(var _0x3bbd50,_0x6f068=_0xfaf0e4([],_0xb4c21d['length'],_0x5c9ce1),_0x1a4615=_0x6f068['length'];
_0x1a4615--;
)_0xb4c21d[_0x3bbd50=_0x6f068[_0x1a4615]]&&(_0xb4c21d[_0x3bbd50]=!(_0x1be43f[_0x3bbd50]=_0xb4c21d[_0x3bbd50]));

});

});

},_0x5c3069=function(_0xa45e1){
return _0xa45e1&&'undefined'!=typeof _0xa45e1['getElementsByTagName']&&_0xa45e1;

},_0x1ed170=function(){

},_0x49cc08=function(_0x720fb7){
for(var _0x2ba632=0x0,_0x10da2b=_0x720fb7['length'],_0x13bdfa='';
_0x2ba632<_0x10da2b;
_0x2ba632++)_0x13bdfa+=_0x720fb7[_0x2ba632]['value'];
return _0x13bdfa;

},_0x2d0221=function(_0x4f59c4,_0x3c9b3c,_0x119173){
var _0x157036=_0x3c9b3c['dir'],_0x3f4a8f=_0x3c9b3c['next'],_0x7c96b3=_0x3f4a8f||_0x157036,_0x9c43b4=_0x119173&&'parentNode'===_0x7c96b3,_0x5b3c8a=_0x581d05++;
return _0x3c9b3c['first']?function(_0x74dc1d,_0x3970b3,_0x1f608d){
for(;
_0x74dc1d=_0x74dc1d[_0x157036];
)if(0x1===_0x74dc1d['nodeType']||_0x9c43b4)return _0x4f59c4(_0x74dc1d,_0x3970b3,_0x1f608d);
return!0x1;

}:function(_0x3480fd,_0x336109,_0x1a4d76){
var _0x2edc7d,_0x35353e,_0x4b6b1e,_0x39526b=[_0x50ce01,_0x5b3c8a];
if(_0x1a4d76)for(;
_0x3480fd=_0x3480fd[_0x157036];
){
if((0x1===_0x3480fd['nodeType']||_0x9c43b4)&&_0x4f59c4(_0x3480fd,_0x336109,_0x1a4d76))return!0x0;

}else for(;
_0x3480fd=_0x3480fd[_0x157036];
)if(0x1===_0x3480fd['nodeType']||_0x9c43b4)if(_0x4b6b1e=_0x3480fd[_0x4e312a]||(_0x3480fd[_0x4e312a]={

}),_0x35353e=_0x4b6b1e[_0x3480fd['uniqueID']]||(_0x4b6b1e[_0x3480fd['uniqueID']]={

}),_0x3f4a8f&&_0x3f4a8f===_0x3480fd['nodeName']['toLowerCase']())_0x3480fd=_0x3480fd[_0x157036]||_0x3480fd;
else{
if((_0x2edc7d=_0x35353e[_0x7c96b3])&&_0x2edc7d[0x0]===_0x50ce01&&_0x2edc7d[0x1]===_0x5b3c8a)return _0x39526b[0x2]=_0x2edc7d[0x2];
if(_0x35353e[_0x7c96b3]=_0x39526b,_0x39526b[0x2]=_0x4f59c4(_0x3480fd,_0x336109,_0x1a4d76))return!0x0;

}return!0x1;

};

},_0x20849a=function(_0x58c0d5){
return 0x1<_0x58c0d5['length']?function(_0x280141,_0x4def42,_0x3098ef){
for(var _0x217005=_0x58c0d5['length'];
_0x217005--;
)if(!_0x58c0d5[_0x217005](_0x280141,_0x4def42,_0x3098ef))return!0x1;
return!0x0;

}:_0x58c0d5[0x0];

},_0x11f2f8=function(_0x1451a5,_0xe30b66,_0x136178,_0x2cf43f,_0x3bfb54){
for(var _0x1c4531,_0x33e1f5=[],_0x1f80e1=0x0,_0x3b78d7=_0x1451a5['length'],_0x272285=null!=_0xe30b66;
_0x1f80e1<_0x3b78d7;
_0x1f80e1++)(_0x1c4531=_0x1451a5[_0x1f80e1])&&(_0x136178&&!_0x136178(_0x1c4531,_0x2cf43f,_0x3bfb54)||(_0x33e1f5['push'](_0x1c4531),_0x272285&&_0xe30b66['push'](_0x1f80e1)));
return _0x33e1f5;

},_0x32b634=function(_0x52d40d,_0x450875,_0x48ceff,_0x475577,_0x4843a1,_0x1c08a2){
return _0x475577&&!_0x475577[_0x4e312a]&&(_0x475577=_0x32b634(_0x475577)),_0x4843a1&&!_0x4843a1[_0x4e312a]&&(_0x4843a1=_0x32b634(_0x4843a1,_0x1c08a2)),_0x1318b0(function(_0x285cf8,_0x45902f,_0x273bfe,_0x2259cc){
var _0x147439,_0x153c98,_0x54e0b5=[],_0x4deb96=[],_0x36faa0=_0x45902f['length'],_0x11ff9c;
if(!(_0x11ff9c=_0x285cf8)){
_0x11ff9c=_0x450875||'*';
for(var _0x14e9b8=_0x273bfe['nodeType']?[_0x273bfe]:_0x273bfe,_0x29575b=[],_0x21224d=0x0,_0x42d440=_0x14e9b8['length'];
_0x21224d<_0x42d440;
_0x21224d++)_0x4d90ca(_0x11ff9c,_0x14e9b8[_0x21224d],_0x29575b);
_0x11ff9c=_0x29575b;

}_0x11ff9c=!_0x52d40d||!_0x285cf8&&_0x450875?_0x11ff9c:_0x11f2f8(_0x11ff9c,_0x54e0b5,_0x52d40d,_0x273bfe,_0x2259cc);
_0x14e9b8=_0x48ceff?_0x4843a1||(_0x285cf8?_0x52d40d:_0x36faa0||_0x475577)?[]:_0x45902f:_0x11ff9c;
if(_0x48ceff&&_0x48ceff(_0x11ff9c,_0x14e9b8,_0x273bfe,_0x2259cc),_0x475577){
_0x147439=_0x11f2f8(_0x14e9b8,_0x4deb96);
_0x475577(_0x147439,[],_0x273bfe,_0x2259cc);
for(_0x273bfe=_0x147439['length'];
_0x273bfe--;
)(_0x153c98=_0x147439[_0x273bfe])&&(_0x14e9b8[_0x4deb96[_0x273bfe]]=!(_0x11ff9c[_0x4deb96[_0x273bfe]]=_0x153c98));

}if(_0x285cf8){
if(_0x4843a1||_0x52d40d){
if(_0x4843a1){
_0x147439=[];
for(_0x273bfe=_0x14e9b8['length'];
_0x273bfe--;
)(_0x153c98=_0x14e9b8[_0x273bfe])&&_0x147439['push'](_0x11ff9c[_0x273bfe]=_0x153c98);
_0x4843a1(null,_0x14e9b8=[],_0x147439,_0x2259cc);

}for(_0x273bfe=_0x14e9b8['length'];
_0x273bfe--;
)(_0x153c98=_0x14e9b8[_0x273bfe])&&-0x1<(_0x147439=_0x4843a1?_0x21fa38(_0x285cf8,_0x153c98):_0x54e0b5[_0x273bfe])&&(_0x285cf8[_0x147439]=!(_0x45902f[_0x147439]=_0x153c98));

}
}else _0x14e9b8=_0x11f2f8(_0x14e9b8===_0x45902f?_0x14e9b8['splice'](_0x36faa0,_0x14e9b8['length']):_0x14e9b8),_0x4843a1?_0x4843a1(null,_0x45902f,_0x14e9b8,_0x2259cc):_0x22a82a['apply'](_0x45902f,_0x14e9b8);

});

},_0x6c6fcf=function(_0x3df88b){
var _0x15b4a9,_0x4094fb,_0x2764cc,_0x5955fa=_0x3df88b['length'],_0x411a6b=_0x20fa1b['relative'][_0x3df88b[0x0]['type']];
_0x4094fb=_0x411a6b||_0x20fa1b['relative']['\x20'];
for(var _0xcd9497=_0x411a6b?0x1:0x0,_0x4e949f=_0x2d0221(function(_0x28e887){
return _0x28e887===_0x15b4a9;

},_0x4094fb,!0x0),_0x1d4b1c=_0x2d0221(function(_0x95c605){
return-0x1<_0x21fa38(_0x15b4a9,_0x95c605);

},_0x4094fb,!0x0),_0x219f11=[function(_0x404980,_0x2dbd1a,_0x3921fc){
_0x404980=!_0x411a6b&&(_0x3921fc||_0x2dbd1a!==_0xa9df53)||((_0x15b4a9=_0x2dbd1a)['nodeType']?_0x4e949f(_0x404980,_0x2dbd1a,_0x3921fc):_0x1d4b1c(_0x404980,_0x2dbd1a,_0x3921fc));
return _0x15b4a9=null,_0x404980;

}];
_0xcd9497<_0x5955fa;
_0xcd9497++)if(_0x4094fb=_0x20fa1b['relative'][_0x3df88b[_0xcd9497]['type']])_0x219f11=[_0x2d0221(_0x20849a(_0x219f11),_0x4094fb)];
else{
if(_0x4094fb=_0x20fa1b['filter'][_0x3df88b[_0xcd9497]['type']]['apply'](null,_0x3df88b[_0xcd9497]['matches']),_0x4094fb[_0x4e312a]){
for(_0x2764cc=++_0xcd9497;
_0x2764cc<_0x5955fa&&!_0x20fa1b['relative'][_0x3df88b[_0x2764cc]['type']];
_0x2764cc++);
return _0x32b634(0x1<_0xcd9497&&_0x20849a(_0x219f11),0x1<_0xcd9497&&_0x49cc08(_0x3df88b['slice'](0x0,_0xcd9497-0x1)['concat']({
'value':'\x20'===_0x3df88b[_0xcd9497-0x2]['type']?'*':''
}))['replace'](_0x4ed251,'$1'),_0x4094fb,_0xcd9497<_0x2764cc&&_0x6c6fcf(_0x3df88b['slice'](_0xcd9497,_0x2764cc)),_0x2764cc<_0x5955fa&&_0x6c6fcf(_0x3df88b=_0x3df88b['slice'](_0x2764cc)),_0x2764cc<_0x5955fa&&_0x49cc08(_0x3df88b));

}_0x219f11['push'](_0x4094fb);

}return _0x20849a(_0x219f11);

},_0x4821a2,_0x550d7a,_0x20fa1b,_0x23e84b,_0x369329,_0x521a86,_0x5e38cf,_0x2ad385,_0xa9df53,_0x179a66,_0x34db32,_0x22c715,_0x3bc2e0,_0x3b9a83,_0x33245a,_0x150df1,_0x5e45ae,_0x4c84e7,_0x870b23,_0x4e312a='sizzle'+0x1*new Date(),_0x58c771=_0x44633c['document'],_0x50ce01=0x0,_0x581d05=0x0,_0x432def=_0x17d944(),_0x344f9d=_0x17d944(),_0x98ad8f=_0x17d944(),_0x41a53d=function(_0x17bd92,_0x5da6eb){
return _0x17bd92===_0x5da6eb&&(_0x34db32=!0x0),0x0;

},_0x47d229={

}['hasOwnProperty'],_0x2b1481=[],_0x18f644=_0x2b1481['pop'],_0x5b312e=_0x2b1481['push'],_0x22a82a=_0x2b1481['push'],_0x43f5f1=_0x2b1481['slice'],_0x21fa38=function(_0x3bc4bf,_0x242f6f){
for(var _0x59506d=0x0,_0x5761f1=_0x3bc4bf['length'];
_0x59506d<_0x5761f1;
_0x59506d++)if(_0x3bc4bf[_0x59506d]===_0x242f6f)return _0x59506d;
return-0x1;

},_0x55d845=/[\x20\t\r\n\f]+/g,_0x4ed251=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x43012b=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x4c76b0=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x392436=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x17ee96=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x5d5f62=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x234251={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x37859d=/^(?:input|select|textarea|button)$/i,_0x41c535=/^h\d$/i,_0x8ab480=/^[^{
]+\{
\s*\[native \w/,_0x42132e=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x35f50d=/[+~]/,_0x438982=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x113d8a=function(_0x66e8ee,_0x3d0824,_0x51d96e){
_0x66e8ee='0x'+_0x3d0824-0x10000;
return _0x66e8ee!==_0x66e8ee||_0x51d96e?_0x3d0824:0x0>_0x66e8ee?String['fromCharCode'](_0x66e8ee+0x10000):String['fromCharCode'](_0x66e8ee>>0xa|0xd800,0x3ff&_0x66e8ee|0xdc00);

},_0x1bb72f=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x50198a=function(_0x4a9c6a,_0x12233b){
return _0x12233b?' '===_0x4a9c6a?'�':_0x4a9c6a['slice'](0x0,-0x1)+'\x5c'+_0x4a9c6a['charCodeAt'](_0x4a9c6a['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x4a9c6a;

},_0x41f0ee=function(){
_0x22c715();

},_0x4d5b75=_0x2d0221(function(_0x4cd99b){
return!0x0===_0x4cd99b['disabled']&&('form'in _0x4cd99b||'label'in _0x4cd99b);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x22a82a['apply'](_0x2b1481=_0x43f5f1['call'](_0x58c771['childNodes']),_0x58c771['childNodes']),_0x2b1481[_0x58c771['childNodes']['length']]['nodeType'];

}catch(_0x10acf0){
_0x22a82a={
'apply':_0x2b1481['length']?function(_0x1c9c40,_0x50f627){
_0x5b312e['apply'](_0x1c9c40,_0x43f5f1['call'](_0x50f627));

}:function(_0x3ea288,_0x3cd31e){
for(var _0x593d36=_0x3ea288['length'],_0x59539a=0x0;
_0x3ea288[_0x593d36++]=_0x3cd31e[_0x59539a++];
);
_0x3ea288['length']=_0x593d36-0x1;

}
};

}_0x550d7a=_0x4d90ca['support']={

};
_0x369329=_0x4d90ca['isXML']=function(_0x40e51d){
_0x40e51d=_0x40e51d&&(_0x40e51d['ownerDocument']||_0x40e51d)['documentElement'];
return!!_0x40e51d&&'HTML'!==_0x40e51d['nodeName'];

};
_0x22c715=_0x4d90ca['setDocument']=function(_0x1c9e9b){
var _0x411644,_0x59b283;
_0x1c9e9b=_0x1c9e9b?_0x1c9e9b['ownerDocument']||_0x1c9e9b:_0x58c771;
return _0x1c9e9b!==_0x3bc2e0&&0x9===_0x1c9e9b['nodeType']&&_0x1c9e9b['documentElement']?(_0x3bc2e0=_0x1c9e9b,_0x3b9a83=_0x3bc2e0['documentElement'],_0x33245a=!_0x369329(_0x3bc2e0),_0x58c771!==_0x3bc2e0&&(_0x59b283=_0x3bc2e0['defaultView'])&&_0x59b283['top']!==_0x59b283&&(_0x59b283['addEventListener']?_0x59b283['addEventListener']('unload',_0x41f0ee,!0x1):_0x59b283['attachEvent']&&_0x59b283['attachEvent']('onunload',_0x41f0ee)),_0x550d7a['attributes']=_0x21930b(function(_0x5df019){
return _0x5df019['className']='i',!_0x5df019['getAttribute']('className');

}),_0x550d7a['getElementsByTagName']=_0x21930b(function(_0x2a3a05){
return _0x2a3a05['appendChild'](_0x3bc2e0['createComment']('')),!_0x2a3a05['getElementsByTagName']('*')['length'];

}),_0x550d7a['getElementsByClassName']=_0x8ab480['test'](_0x3bc2e0['getElementsByClassName']),_0x550d7a['getById']=_0x21930b(function(_0x743d08){
return _0x3b9a83['appendChild'](_0x743d08)['id']=_0x4e312a,!_0x3bc2e0['getElementsByName']||!_0x3bc2e0['getElementsByName'](_0x4e312a)['length'];

}),_0x550d7a['getById']?(_0x20fa1b['filter']['ID']=function(_0x5147d8){
var _0x330b6c=_0x5147d8['replace'](_0x438982,_0x113d8a);
return function(_0x58ba36){
return _0x58ba36['getAttribute']('id')===_0x330b6c;

};

},_0x20fa1b['find']['ID']=function(_0x5e4077,_0x2ce8aa){
if('undefined'!=typeof _0x2ce8aa['getElementById']&&_0x33245a){
var _0x6e670e=_0x2ce8aa['getElementById'](_0x5e4077);
return _0x6e670e?[_0x6e670e]:[];

}
}):(_0x20fa1b['filter']['ID']=function(_0x551641){
var _0x59bee6=_0x551641['replace'](_0x438982,_0x113d8a);
return function(_0x17c487){
return(_0x17c487='undefined'!=typeof _0x17c487['getAttributeNode']&&_0x17c487['getAttributeNode']('id'))&&_0x17c487['value']===_0x59bee6;

};

},_0x20fa1b['find']['ID']=function(_0x438258,_0x25e933){
if('undefined'!=typeof _0x25e933['getElementById']&&_0x33245a){
var _0x46238d,_0x5ad9c7,_0x48a316,_0x2ac8d3=_0x25e933['getElementById'](_0x438258);
if(_0x2ac8d3){
if(_0x46238d=_0x2ac8d3['getAttributeNode']('id'),_0x46238d&&_0x46238d['value']===_0x438258)return[_0x2ac8d3];
_0x48a316=_0x25e933['getElementsByName'](_0x438258);
for(_0x5ad9c7=0x0;
_0x2ac8d3=_0x48a316[_0x5ad9c7++];
)if(_0x46238d=_0x2ac8d3['getAttributeNode']('id'),_0x46238d&&_0x46238d['value']===_0x438258)return[_0x2ac8d3];

}return[];

}
}),_0x20fa1b['find']['TAG']=_0x550d7a['getElementsByTagName']?function(_0x1b8754,_0x4c2a65){
return'undefined'!=typeof _0x4c2a65['getElementsByTagName']?_0x4c2a65['getElementsByTagName'](_0x1b8754):_0x550d7a['qsa']?_0x4c2a65['querySelectorAll'](_0x1b8754):void 0x0;

}:function(_0x4c5867,_0x231fb9){
var _0x1b0840,_0x1444a3=[],_0x38ac2e=0x0,_0x267f3e=_0x231fb9['getElementsByTagName'](_0x4c5867);
if('*'===_0x4c5867){
for(;
_0x1b0840=_0x267f3e[_0x38ac2e++];
)0x1===_0x1b0840['nodeType']&&_0x1444a3['push'](_0x1b0840);
return _0x1444a3;

}return _0x267f3e;

},_0x20fa1b['find']['CLASS']=_0x550d7a['getElementsByClassName']&&function(_0x5f2834,_0x24d8d4){
if('undefined'!=typeof _0x24d8d4['getElementsByClassName']&&_0x33245a)return _0x24d8d4['getElementsByClassName'](_0x5f2834);

},_0x5e45ae=[],_0x150df1=[],(_0x550d7a['qsa']=_0x8ab480['test'](_0x3bc2e0['querySelectorAll']))&&(_0x21930b(function(_0x378c81){
_0x3b9a83['appendChild'](_0x378c81)['innerHTML']='<a\x20id=\x27'+_0x4e312a+'\x27></a><select\x20id=\x27'+_0x4e312a+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x378c81['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x150df1['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x378c81['querySelectorAll']('[selected]')['length']||_0x150df1['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x378c81['querySelectorAll']('[id~='+_0x4e312a+'-]')['length']||_0x150df1['push']('~=');
_0x378c81['querySelectorAll'](':checked')['length']||_0x150df1['push'](':checked');
_0x378c81['querySelectorAll']('a#'+_0x4e312a+'+*')['length']||_0x150df1['push']('.#.+[+~]');

}),_0x21930b(function(_0x593555){
_0x593555['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0xfa11f7=_0x3bc2e0['createElement']('input');
_0xfa11f7['setAttribute']('type','hidden');
_0x593555['appendChild'](_0xfa11f7)['setAttribute']('name','D');
_0x593555['querySelectorAll']('[name=d]')['length']&&_0x150df1['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x593555['querySelectorAll'](':enabled')['length']&&_0x150df1['push'](':enabled',':disabled');
_0x3b9a83['appendChild'](_0x593555)['disabled']=!0x0;
0x2!==_0x593555['querySelectorAll'](':disabled')['length']&&_0x150df1['push'](':enabled',':disabled');
_0x593555['querySelectorAll']('*,:x');
_0x150df1['push'](',.*:');

})),(_0x550d7a['matchesSelector']=_0x8ab480['test'](_0x4c84e7=_0x3b9a83['matches']||_0x3b9a83['webkitMatchesSelector']||_0x3b9a83['mozMatchesSelector']||_0x3b9a83['oMatchesSelector']||_0x3b9a83['msMatchesSelector']))&&_0x21930b(function(_0x14717d){
_0x550d7a['disconnectedMatch']=_0x4c84e7['call'](_0x14717d,'*');
_0x4c84e7['call'](_0x14717d,'[s!=\x27\x27]:x');
_0x5e45ae['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x150df1=_0x150df1['length']&&RegExp(_0x150df1['join']('|')),_0x5e45ae=_0x5e45ae['length']&&RegExp(_0x5e45ae['join']('|')),_0x411644=_0x8ab480['test'](_0x3b9a83['compareDocumentPosition']),_0x870b23=_0x411644||_0x8ab480['test'](_0x3b9a83['contains'])?function(_0x31cf36,_0x272793){
var _0x52b39d=0x9===_0x31cf36['nodeType']?_0x31cf36['documentElement']:_0x31cf36,_0x2ea29c=_0x272793&&_0x272793['parentNode'];
return _0x31cf36===_0x2ea29c||!(!_0x2ea29c||0x1!==_0x2ea29c['nodeType']||!(_0x52b39d['contains']?_0x52b39d['contains'](_0x2ea29c):_0x31cf36['compareDocumentPosition']&&0x10&_0x31cf36['compareDocumentPosition'](_0x2ea29c)));

}:function(_0x551119,_0x30dd15){
if(_0x30dd15)for(;
_0x30dd15=_0x30dd15['parentNode'];
)if(_0x30dd15===_0x551119)return!0x0;
return!0x1;

},_0x41a53d=_0x411644?function(_0x3edc53,_0x47910b){
if(_0x3edc53===_0x47910b)return _0x34db32=!0x0,0x0;
var _0x388372=!_0x3edc53['compareDocumentPosition']-!_0x47910b['compareDocumentPosition'];
return _0x388372?_0x388372:(_0x388372=(_0x3edc53['ownerDocument']||_0x3edc53)===(_0x47910b['ownerDocument']||_0x47910b)?_0x3edc53['compareDocumentPosition'](_0x47910b):0x1,0x1&_0x388372||!_0x550d7a['sortDetached']&&_0x47910b['compareDocumentPosition'](_0x3edc53)===_0x388372?_0x3edc53===_0x3bc2e0||_0x3edc53['ownerDocument']===_0x58c771&&_0x870b23(_0x58c771,_0x3edc53)?-0x1:_0x47910b===_0x3bc2e0||_0x47910b['ownerDocument']===_0x58c771&&_0x870b23(_0x58c771,_0x47910b)?0x1:_0x179a66?_0x21fa38(_0x179a66,_0x3edc53)-_0x21fa38(_0x179a66,_0x47910b):0x0:0x4&_0x388372?-0x1:0x1);

}:function(_0x3f9cc8,_0x34af85){
if(_0x3f9cc8===_0x34af85)return _0x34db32=!0x0,0x0;
var _0x1e140d,_0x4da13f=0x0;
_0x1e140d=_0x3f9cc8['parentNode'];
var _0x19ccce=_0x34af85['parentNode'],_0x1e2096=[_0x3f9cc8],_0x1c2d8f=[_0x34af85];
if(!_0x1e140d||!_0x19ccce)return _0x3f9cc8===_0x3bc2e0?-0x1:_0x34af85===_0x3bc2e0?0x1:_0x1e140d?-0x1:_0x19ccce?0x1:_0x179a66?_0x21fa38(_0x179a66,_0x3f9cc8)-_0x21fa38(_0x179a66,_0x34af85):0x0;
if(_0x1e140d===_0x19ccce)return _0x4ce2f5(_0x3f9cc8,_0x34af85);
for(_0x1e140d=_0x3f9cc8;
_0x1e140d=_0x1e140d['parentNode'];
)_0x1e2096['unshift'](_0x1e140d);
for(_0x1e140d=_0x34af85;
_0x1e140d=_0x1e140d['parentNode'];
)_0x1c2d8f['unshift'](_0x1e140d);
for(;
_0x1e2096[_0x4da13f]===_0x1c2d8f[_0x4da13f];
)_0x4da13f++;
return _0x4da13f?_0x4ce2f5(_0x1e2096[_0x4da13f],_0x1c2d8f[_0x4da13f]):_0x1e2096[_0x4da13f]===_0x58c771?-0x1:_0x1c2d8f[_0x4da13f]===_0x58c771?0x1:0x0;

},_0x3bc2e0):_0x3bc2e0;

};
_0x4d90ca['matches']=function(_0x576137,_0x5b4850){
return _0x4d90ca(_0x576137,null,null,_0x5b4850);

};
_0x4d90ca['matchesSelector']=function(_0x58f6c1,_0x428717){
if((_0x58f6c1['ownerDocument']||_0x58f6c1)!==_0x3bc2e0&&_0x22c715(_0x58f6c1),_0x428717=_0x428717['replace'](_0x392436,'=\x27$1\x27]'),_0x550d7a['matchesSelector']&&_0x33245a&&!_0x98ad8f[_0x428717+'\x20']&&(!_0x5e45ae||!_0x5e45ae['test'](_0x428717))&&(!_0x150df1||!_0x150df1['test'](_0x428717)))try{
var _0x12d581=_0x4c84e7['call'](_0x58f6c1,_0x428717);
if(_0x12d581||_0x550d7a['disconnectedMatch']||_0x58f6c1['document']&&0xb!==_0x58f6c1['document']['nodeType'])return _0x12d581;

}catch(_0x58caec){

}return 0x0<_0x4d90ca(_0x428717,_0x3bc2e0,null,[_0x58f6c1])['length'];

};
_0x4d90ca['contains']=function(_0x97172d,_0x48eb43){
return(_0x97172d['ownerDocument']||_0x97172d)!==_0x3bc2e0&&_0x22c715(_0x97172d),_0x870b23(_0x97172d,_0x48eb43);

};
_0x4d90ca['attr']=function(_0x19e3af,_0x1cc063){
(_0x19e3af['ownerDocument']||_0x19e3af)!==_0x3bc2e0&&_0x22c715(_0x19e3af);
var _0x151a41=_0x20fa1b['attrHandle'][_0x1cc063['toLowerCase']()],_0x151a41=_0x151a41&&_0x47d229['call'](_0x20fa1b['attrHandle'],_0x1cc063['toLowerCase']())?_0x151a41(_0x19e3af,_0x1cc063,!_0x33245a):void 0x0;
return void 0x0!==_0x151a41?_0x151a41:_0x550d7a['attributes']||!_0x33245a?_0x19e3af['getAttribute'](_0x1cc063):(_0x151a41=_0x19e3af['getAttributeNode'](_0x1cc063))&&_0x151a41['specified']?_0x151a41['value']:null;

};
_0x4d90ca['escape']=function(_0x45532e){
return(_0x45532e+'')['replace'](_0x1bb72f,_0x50198a);

};
_0x4d90ca['error']=function(_0x154759){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x154759);

};
_0x4d90ca['uniqueSort']=function(_0x272f67){
var _0x5f4b93,_0x10ca84=[],_0x28966d=0x0,_0x61d09b=0x0;
if(_0x34db32=!_0x550d7a['detectDuplicates'],_0x179a66=!_0x550d7a['sortStable']&&_0x272f67['slice'](0x0),_0x272f67['sort'](_0x41a53d),_0x34db32){
for(;
_0x5f4b93=_0x272f67[_0x61d09b++];
)_0x5f4b93===_0x272f67[_0x61d09b]&&(_0x28966d=_0x10ca84['push'](_0x61d09b));
for(;
_0x28966d--;
)_0x272f67['splice'](_0x10ca84[_0x28966d],0x1);

}return _0x179a66=null,_0x272f67;

};
_0x23e84b=_0x4d90ca['getText']=function(_0x354e1b){
var _0x5ea4d0,_0x396252='',_0x45789f=0x0;
if(_0x5ea4d0=_0x354e1b['nodeType'])if(0x1===_0x5ea4d0||0x9===_0x5ea4d0||0xb===_0x5ea4d0){
if('string'==typeof _0x354e1b['textContent'])return _0x354e1b['textContent'];
for(_0x354e1b=_0x354e1b['firstChild'];
_0x354e1b;
_0x354e1b=_0x354e1b['nextSibling'])_0x396252+=_0x23e84b(_0x354e1b);

}else{
if(0x3===_0x5ea4d0||0x4===_0x5ea4d0)return _0x354e1b['nodeValue'];

}else for(;
_0x5ea4d0=_0x354e1b[_0x45789f++];
)_0x396252+=_0x23e84b(_0x5ea4d0);
return _0x396252;

};
_0x20fa1b=_0x4d90ca['selectors']={
'cacheLength':0x32,'createPseudo':_0x1318b0,'match':_0x234251,'attrHandle':{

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
'ATTR':function(_0x2c02ec){
return _0x2c02ec[0x1]=_0x2c02ec[0x1]['replace'](_0x438982,_0x113d8a),_0x2c02ec[0x3]=(_0x2c02ec[0x3]||_0x2c02ec[0x4]||_0x2c02ec[0x5]||'')['replace'](_0x438982,_0x113d8a),'~='===_0x2c02ec[0x2]&&(_0x2c02ec[0x3]='\x20'+_0x2c02ec[0x3]+'\x20'),_0x2c02ec['slice'](0x0,0x4);

},'CHILD':function(_0x1e1e68){
return _0x1e1e68[0x1]=_0x1e1e68[0x1]['toLowerCase'](),'nth'===_0x1e1e68[0x1]['slice'](0x0,0x3)?(_0x1e1e68[0x3]||_0x4d90ca['error'](_0x1e1e68[0x0]),_0x1e1e68[0x4]=+(_0x1e1e68[0x4]?_0x1e1e68[0x5]+(_0x1e1e68[0x6]||0x1):0x2*('even'===_0x1e1e68[0x3]||'odd'===_0x1e1e68[0x3])),_0x1e1e68[0x5]=+(_0x1e1e68[0x7]+_0x1e1e68[0x8]||'odd'===_0x1e1e68[0x3])):_0x1e1e68[0x3]&&_0x4d90ca['error'](_0x1e1e68[0x0]),_0x1e1e68;

},'PSEUDO':function(_0xfd7f8a){
var _0x507788,_0x1e1c41=!_0xfd7f8a[0x6]&&_0xfd7f8a[0x2];
return _0x234251['CHILD']['test'](_0xfd7f8a[0x0])?null:(_0xfd7f8a[0x3]?_0xfd7f8a[0x2]=_0xfd7f8a[0x4]||_0xfd7f8a[0x5]||'':_0x1e1c41&&_0x17ee96['test'](_0x1e1c41)&&(_0x507788=_0x521a86(_0x1e1c41,!0x0))&&(_0x507788=_0x1e1c41['indexOf'](')',_0x1e1c41['length']-_0x507788)-_0x1e1c41['length'])&&(_0xfd7f8a[0x0]=_0xfd7f8a[0x0]['slice'](0x0,_0x507788),_0xfd7f8a[0x2]=_0x1e1c41['slice'](0x0,_0x507788)),_0xfd7f8a['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x34d24a){
var _0x25b887=_0x34d24a['replace'](_0x438982,_0x113d8a)['toLowerCase']();
return'*'===_0x34d24a?function(){
return!0x0;

}:function(_0x59defc){
return _0x59defc['nodeName']&&_0x59defc['nodeName']['toLowerCase']()===_0x25b887;

};

},'CLASS':function(_0x4c0ffd){
var _0x4a4194=_0x432def[_0x4c0ffd+'\x20'];
return _0x4a4194||(_0x4a4194=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x4c0ffd+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x432def(_0x4c0ffd,function(_0x4f9c28){
return _0x4a4194['test']('string'==typeof _0x4f9c28['className']&&_0x4f9c28['className']||'undefined'!=typeof _0x4f9c28['getAttribute']&&_0x4f9c28['getAttribute']('class')||'');

});

},'ATTR':function(_0x1cdaf4,_0x4512ea,_0x1865e0){
return function(_0x2ed282){
_0x2ed282=_0x4d90ca['attr'](_0x2ed282,_0x1cdaf4);
return null==_0x2ed282?'!='===_0x4512ea:!_0x4512ea||(_0x2ed282+='','='===_0x4512ea?_0x2ed282===_0x1865e0:'!='===_0x4512ea?_0x2ed282!==_0x1865e0:'^='===_0x4512ea?_0x1865e0&&0x0===_0x2ed282['indexOf'](_0x1865e0):'*='===_0x4512ea?_0x1865e0&&-0x1<_0x2ed282['indexOf'](_0x1865e0):'$='===_0x4512ea?_0x1865e0&&_0x2ed282['slice'](-_0x1865e0['length'])===_0x1865e0:'~='===_0x4512ea?-0x1<('\x20'+_0x2ed282['replace'](_0x55d845,'\x20')+'\x20')['indexOf'](_0x1865e0):'|='===_0x4512ea&&(_0x2ed282===_0x1865e0||_0x2ed282['slice'](0x0,_0x1865e0['length']+0x1)===_0x1865e0+'-'));

};

},'CHILD':function(_0x4531e0,_0x5306a4,_0x50811f,_0x559d6e,_0x53e8fc){
var _0x196625='nth'!==_0x4531e0['slice'](0x0,0x3),_0x2b3c06='last'!==_0x4531e0['slice'](-0x4),_0x5636cd='of-type'===_0x5306a4;
return 0x1===_0x559d6e&&0x0===_0x53e8fc?function(_0x5a4233){
return!!_0x5a4233['parentNode'];

}:function(_0x4528b2,_0x2eae2a,_0x4d38f3){
var _0x32703f,_0x236bc9,_0x3867a8,_0x19678e,_0x5bbbc8,_0x5b3c19;
_0x2eae2a=_0x196625!==_0x2b3c06?'nextSibling':'previousSibling';
var _0x499289=_0x4528b2['parentNode'],_0x22372b=_0x5636cd&&_0x4528b2['nodeName']['toLowerCase']();
_0x4d38f3=!_0x4d38f3&&!_0x5636cd;
var _0x27ada6=!0x1;
if(_0x499289){
if(_0x196625){
for(;
_0x2eae2a;
){
for(_0x19678e=_0x4528b2;
_0x19678e=_0x19678e[_0x2eae2a];
)if(_0x5636cd?_0x19678e['nodeName']['toLowerCase']()===_0x22372b:0x1===_0x19678e['nodeType'])return!0x1;
_0x5b3c19=_0x2eae2a='only'===_0x4531e0&&!_0x5b3c19&&'nextSibling';

}return!0x0;

}if(_0x5b3c19=[_0x2b3c06?_0x499289['firstChild']:_0x499289['lastChild']],_0x2b3c06&&_0x4d38f3){
_0x19678e=_0x499289;
_0x3867a8=_0x19678e[_0x4e312a]||(_0x19678e[_0x4e312a]={

});
_0x236bc9=_0x3867a8[_0x19678e['uniqueID']]||(_0x3867a8[_0x19678e['uniqueID']]={

});
_0x32703f=_0x236bc9[_0x4531e0]||[];
_0x27ada6=(_0x5bbbc8=_0x32703f[0x0]===_0x50ce01&&_0x32703f[0x1])&&_0x32703f[0x2];
for(_0x19678e=_0x5bbbc8&&_0x499289['childNodes'][_0x5bbbc8];
_0x19678e=++_0x5bbbc8&&_0x19678e&&_0x19678e[_0x2eae2a]||(_0x27ada6=_0x5bbbc8=0x0)||_0x5b3c19['pop']();
)if(0x1===_0x19678e['nodeType']&&++_0x27ada6&&_0x19678e===_0x4528b2){
_0x236bc9[_0x4531e0]=[_0x50ce01,_0x5bbbc8,_0x27ada6];
break;

}
}else if(_0x4d38f3&&(_0x19678e=_0x4528b2,_0x3867a8=_0x19678e[_0x4e312a]||(_0x19678e[_0x4e312a]={

}),_0x236bc9=_0x3867a8[_0x19678e['uniqueID']]||(_0x3867a8[_0x19678e['uniqueID']]={

}),_0x32703f=_0x236bc9[_0x4531e0]||[],_0x5bbbc8=_0x32703f[0x0]===_0x50ce01&&_0x32703f[0x1],_0x27ada6=_0x5bbbc8),!0x1===_0x27ada6)for(;
(_0x19678e=++_0x5bbbc8&&_0x19678e&&_0x19678e[_0x2eae2a]||(_0x27ada6=_0x5bbbc8=0x0)||_0x5b3c19['pop']())&&(!(_0x5636cd?_0x19678e['nodeName']['toLowerCase']()===_0x22372b:0x1===_0x19678e['nodeType'])||!++_0x27ada6||!(_0x4d38f3&&(_0x3867a8=_0x19678e[_0x4e312a]||(_0x19678e[_0x4e312a]={

}),_0x236bc9=_0x3867a8[_0x19678e['uniqueID']]||(_0x3867a8[_0x19678e['uniqueID']]={

}),_0x236bc9[_0x4531e0]=[_0x50ce01,_0x27ada6]),_0x19678e===_0x4528b2));
);
return _0x27ada6-=_0x53e8fc,_0x27ada6===_0x559d6e||0x0===_0x27ada6%_0x559d6e&&0x0<=_0x27ada6/_0x559d6e;

}
};

},'PSEUDO':function(_0x43fa4e,_0x240b62){
var _0xd8032c,_0x362cff=_0x20fa1b['pseudos'][_0x43fa4e]||_0x20fa1b['setFilters'][_0x43fa4e['toLowerCase']()]||_0x4d90ca['error']('unsupported\x20pseudo:\x20'+_0x43fa4e);
return _0x362cff[_0x4e312a]?_0x362cff(_0x240b62):0x1<_0x362cff['length']?(_0xd8032c=[_0x43fa4e,_0x43fa4e,'',_0x240b62],_0x20fa1b['setFilters']['hasOwnProperty'](_0x43fa4e['toLowerCase']())?_0x1318b0(function(_0x3394c8,_0x49d357){
for(var _0x13fd32,_0x7b55d6=_0x362cff(_0x3394c8,_0x240b62),_0x47f4a3=_0x7b55d6['length'];
_0x47f4a3--;
)_0x13fd32=_0x21fa38(_0x3394c8,_0x7b55d6[_0x47f4a3]),_0x3394c8[_0x13fd32]=!(_0x49d357[_0x13fd32]=_0x7b55d6[_0x47f4a3]);

}):function(_0x57b849){
return _0x362cff(_0x57b849,0x0,_0xd8032c);

}):_0x362cff;

}
},'pseudos':{
'not':_0x1318b0(function(_0x2e9936){
var _0x1cb53c=[],_0x275c0c=[],_0x2e0a1d=_0x5e38cf(_0x2e9936['replace'](_0x4ed251,'$1'));
return _0x2e0a1d[_0x4e312a]?_0x1318b0(function(_0x5067c0,_0x344b10,_0x2c4312,_0x57a11d){
var _0x31f124;
_0x2c4312=_0x2e0a1d(_0x5067c0,null,_0x57a11d,[]);
for(_0x57a11d=_0x5067c0['length'];
_0x57a11d--;
)(_0x31f124=_0x2c4312[_0x57a11d])&&(_0x5067c0[_0x57a11d]=!(_0x344b10[_0x57a11d]=_0x31f124));

}):function(_0x33e463,_0x553849,_0x3eac6a){
return _0x1cb53c[0x0]=_0x33e463,_0x2e0a1d(_0x1cb53c,null,_0x3eac6a,_0x275c0c),_0x1cb53c[0x0]=null,!_0x275c0c['pop']();

};

}),'has':_0x1318b0(function(_0x20c904){
return function(_0x56db69){
return 0x0<_0x4d90ca(_0x20c904,_0x56db69)['length'];

};

}),'contains':_0x1318b0(function(_0x1c50ad){
return _0x1c50ad=_0x1c50ad['replace'](_0x438982,_0x113d8a),function(_0x41c677){
return-0x1<(_0x41c677['textContent']||_0x41c677['innerText']||_0x23e84b(_0x41c677))['indexOf'](_0x1c50ad);

};

}),'lang':_0x1318b0(function(_0x37b3ea){
return _0x5d5f62['test'](_0x37b3ea||'')||_0x4d90ca['error']('unsupported\x20lang:\x20'+_0x37b3ea),_0x37b3ea=_0x37b3ea['replace'](_0x438982,_0x113d8a)['toLowerCase'](),function(_0x273423){
var _0x3f6cc7;
do if(_0x3f6cc7=_0x33245a?_0x273423['lang']:_0x273423['getAttribute']('xml:lang')||_0x273423['getAttribute']('lang'))return _0x3f6cc7=_0x3f6cc7['toLowerCase'](),_0x3f6cc7===_0x37b3ea||0x0===_0x3f6cc7['indexOf'](_0x37b3ea+'-');
while((_0x273423=_0x273423['parentNode'])&&0x1===_0x273423['nodeType']);
return!0x1;

};

}),'target':function(_0x2b26a4){
var _0x91e2f3=_0x44633c['location']&&_0x44633c['location']['hash'];
return _0x91e2f3&&_0x91e2f3['slice'](0x1)===_0x2b26a4['id'];

},'root':function(_0x22310f){
return _0x22310f===_0x3b9a83;

},'focus':function(_0x49091d){
return _0x49091d===_0x3bc2e0['activeElement']&&(!_0x3bc2e0['hasFocus']||_0x3bc2e0['hasFocus']())&&!(!_0x49091d['type']&&!_0x49091d['href']&&!~_0x49091d['tabIndex']);

},'enabled':_0x276c03(!0x1),'disabled':_0x276c03(!0x0),'checked':function(_0x3c1733){
var _0x457cea=_0x3c1733['nodeName']['toLowerCase']();
return'input'===_0x457cea&&!!_0x3c1733['checked']||'option'===_0x457cea&&!!_0x3c1733['selected'];

},'selected':function(_0x26a8c5){
return _0x26a8c5['parentNode']&&_0x26a8c5['parentNode']['selectedIndex'],!0x0===_0x26a8c5['selected'];

},'empty':function(_0x8abcd1){
for(_0x8abcd1=_0x8abcd1['firstChild'];
_0x8abcd1;
_0x8abcd1=_0x8abcd1['nextSibling'])if(0x6>_0x8abcd1['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x46a944){
return!_0x20fa1b['pseudos']['empty'](_0x46a944);

},'header':function(_0x221222){
return _0x41c535['test'](_0x221222['nodeName']);

},'input':function(_0x5d1bce){
return _0x37859d['test'](_0x5d1bce['nodeName']);

},'button':function(_0x434d44){
var _0x5d2682=_0x434d44['nodeName']['toLowerCase']();
return'input'===_0x5d2682&&'button'===_0x434d44['type']||'button'===_0x5d2682;

},'text':function(_0x44cf4a){
var _0x54ecaf;
return'input'===_0x44cf4a['nodeName']['toLowerCase']()&&'text'===_0x44cf4a['type']&&(null==(_0x54ecaf=_0x44cf4a['getAttribute']('type'))||'text'===_0x54ecaf['toLowerCase']());

},'first':_0x1d4d5c(function(){
return[0x0];

}),'last':_0x1d4d5c(function(_0xe1aff4,_0x303f3b){
return[_0x303f3b-0x1];

}),'eq':_0x1d4d5c(function(_0x51a34d,_0x59cf73,_0x2e7af7){
return[0x0>_0x2e7af7?_0x2e7af7+_0x59cf73:_0x2e7af7];

}),'even':_0x1d4d5c(function(_0x4a83ef,_0x263c08){
for(var _0x3933bb=0x0;
_0x3933bb<_0x263c08;
_0x3933bb+=0x2)_0x4a83ef['push'](_0x3933bb);
return _0x4a83ef;

}),'odd':_0x1d4d5c(function(_0x3e898a,_0x586200){
for(var _0x5c6743=0x1;
_0x5c6743<_0x586200;
_0x5c6743+=0x2)_0x3e898a['push'](_0x5c6743);
return _0x3e898a;

}),'lt':_0x1d4d5c(function(_0x1158a8,_0x4bb42c,_0x460892){
for(_0x4bb42c=0x0>_0x460892?_0x460892+_0x4bb42c:_0x460892;
0x0<=--_0x4bb42c;
)_0x1158a8['push'](_0x4bb42c);
return _0x1158a8;

}),'gt':_0x1d4d5c(function(_0x42802e,_0x2fa9f8,_0x554987){
for(_0x554987=0x0>_0x554987?_0x554987+_0x2fa9f8:_0x554987;
++_0x554987<_0x2fa9f8;
)_0x42802e['push'](_0x554987);
return _0x42802e;

})
}
};
_0x20fa1b['pseudos']['nth']=_0x20fa1b['pseudos']['eq'];
for(_0x4821a2 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x20fa1b['pseudos'][_0x4821a2]=_0x491226(_0x4821a2);
for(_0x4821a2 in{
'submit':!0x0,'reset':!0x0
})_0x20fa1b['pseudos'][_0x4821a2]=_0x28b9b1(_0x4821a2);
_0x1ed170['prototype']=_0x20fa1b['filters']=_0x20fa1b['pseudos'];
_0x20fa1b['setFilters']=new _0x1ed170();
_0x521a86=_0x4d90ca['tokenize']=function(_0x40fb2e,_0x51109b){
var _0x1d4ef0,_0x4585b2,_0x43a8d5,_0x3406e9,_0x548e7f,_0x48261a,_0x1e111b;
if(_0x548e7f=_0x344f9d[_0x40fb2e+'\x20'])return _0x51109b?0x0:_0x548e7f['slice'](0x0);
_0x548e7f=_0x40fb2e;
_0x48261a=[];
for(_0x1e111b=_0x20fa1b['preFilter'];
_0x548e7f;
){
_0x1d4ef0&&!(_0x4585b2=_0x43012b['exec'](_0x548e7f))||(_0x4585b2&&(_0x548e7f=_0x548e7f['slice'](_0x4585b2[0x0]['length'])||_0x548e7f),_0x48261a['push'](_0x43a8d5=[]));
_0x1d4ef0=!0x1;
(_0x4585b2=_0x4c76b0['exec'](_0x548e7f))&&(_0x1d4ef0=_0x4585b2['shift'](),_0x43a8d5['push']({
'value':_0x1d4ef0,'type':_0x4585b2[0x0]['replace'](_0x4ed251,'\x20')
}),_0x548e7f=_0x548e7f['slice'](_0x1d4ef0['length']));
for(_0x3406e9 in _0x20fa1b['filter'])!(_0x4585b2=_0x234251[_0x3406e9]['exec'](_0x548e7f))||_0x1e111b[_0x3406e9]&&!(_0x4585b2=_0x1e111b[_0x3406e9](_0x4585b2))||(_0x1d4ef0=_0x4585b2['shift'](),_0x43a8d5['push']({
'value':_0x1d4ef0,'type':_0x3406e9,'matches':_0x4585b2
}),_0x548e7f=_0x548e7f['slice'](_0x1d4ef0['length']));
if(!_0x1d4ef0)break;

}return _0x51109b?_0x548e7f['length']:_0x548e7f?_0x4d90ca['error'](_0x40fb2e):_0x344f9d(_0x40fb2e,_0x48261a)['slice'](0x0);

};
_0x47948f=(_0x5e38cf=_0x4d90ca['compile']=function(_0x15e141,_0x597362){
var _0x1ae116,_0x571c08=[],_0x7cb2a=[],_0x40decd=_0x98ad8f[_0x15e141+'\x20'];
if(!_0x40decd){
_0x597362||(_0x597362=_0x521a86(_0x15e141));
for(_0x1ae116=_0x597362['length'];
_0x1ae116--;
)_0x40decd=_0x6c6fcf(_0x597362[_0x1ae116]),_0x40decd[_0x4e312a]?_0x571c08['push'](_0x40decd):_0x7cb2a['push'](_0x40decd);
_0x1ae116=_0x98ad8f;
var _0xecbc99=0x0<_0x571c08['length'],_0x3cdac0=0x0<_0x7cb2a['length'],_0x40decd=function(_0x254183,_0x13b6f0,_0x2ab819,_0x749ba7,_0x256d22){
var _0x276f37,_0x3e9284,_0x3bb2f2,_0x509bb0=0x0,_0x1cf4a9='0',_0x523d15=_0x254183&&[],_0x5176b3=[],_0x43f071=_0xa9df53,_0x40c76b=_0x254183||_0x3cdac0&&_0x20fa1b['find']['TAG']('*',_0x256d22),_0x4021b5=_0x50ce01+=null==_0x43f071?0x1:Math['random']()||0.1,_0x127ce0=_0x40c76b['length'];
for(_0x256d22&&(_0xa9df53=_0x13b6f0===_0x3bc2e0||_0x13b6f0||_0x256d22);
_0x1cf4a9!==_0x127ce0&&null!=(_0x276f37=_0x40c76b[_0x1cf4a9]);
_0x1cf4a9++){
if(_0x3cdac0&&_0x276f37){
_0x3e9284=0x0;
for(_0x13b6f0||_0x276f37['ownerDocument']===_0x3bc2e0||(_0x22c715(_0x276f37),_0x2ab819=!_0x33245a);
_0x3bb2f2=_0x7cb2a[_0x3e9284++];
)if(_0x3bb2f2(_0x276f37,_0x13b6f0||_0x3bc2e0,_0x2ab819)){
_0x749ba7['push'](_0x276f37);
break;

}_0x256d22&&(_0x50ce01=_0x4021b5);

}_0xecbc99&&((_0x276f37=!_0x3bb2f2&&_0x276f37)&&_0x509bb0--,_0x254183&&_0x523d15['push'](_0x276f37));

}if(_0x509bb0+=_0x1cf4a9,_0xecbc99&&_0x1cf4a9!==_0x509bb0){
for(_0x3e9284=0x0;
_0x3bb2f2=_0x571c08[_0x3e9284++];
)_0x3bb2f2(_0x523d15,_0x5176b3,_0x13b6f0,_0x2ab819);
if(_0x254183){
if(0x0<_0x509bb0)for(;
_0x1cf4a9--;
)_0x523d15[_0x1cf4a9]||_0x5176b3[_0x1cf4a9]||(_0x5176b3[_0x1cf4a9]=_0x18f644['call'](_0x749ba7));
_0x5176b3=_0x11f2f8(_0x5176b3);

}_0x22a82a['apply'](_0x749ba7,_0x5176b3);
_0x256d22&&!_0x254183&&0x0<_0x5176b3['length']&&0x1<_0x509bb0+_0x571c08['length']&&_0x4d90ca['uniqueSort'](_0x749ba7);

}return _0x256d22&&(_0x50ce01=_0x4021b5,_0xa9df53=_0x43f071),_0x523d15;

},_0x40decd=_0xecbc99?_0x1318b0(_0x40decd):_0x40decd,_0x40decd=_0x1ae116(_0x15e141,_0x40decd);
_0x40decd['selector']=_0x15e141;

}return _0x40decd;

},_0x2ad385=_0x4d90ca['select']=function(_0x25bd0c,_0x1fa67f,_0x1afaa4,_0x4618c8){
var _0x3dc2d3,_0x2cd4a4,_0x315bdd,_0xcb33ec,_0x1b2ba2,_0x3fbe86='function'==typeof _0x25bd0c&&_0x25bd0c,_0x13a7cb=!_0x4618c8&&_0x521a86(_0x25bd0c=_0x3fbe86['selector']||_0x25bd0c);
if(_0x1afaa4=_0x1afaa4||[],0x1===_0x13a7cb['length']){
if(_0x2cd4a4=_0x13a7cb[0x0]=_0x13a7cb[0x0]['slice'](0x0),0x2<_0x2cd4a4['length']&&'ID'===(_0x315bdd=_0x2cd4a4[0x0])['type']&&0x9===_0x1fa67f['nodeType']&&_0x33245a&&_0x20fa1b['relative'][_0x2cd4a4[0x1]['type']]){
if(_0x1fa67f=(_0x20fa1b['find']['ID'](_0x315bdd['matches'][0x0]['replace'](_0x438982,_0x113d8a),_0x1fa67f)||[])[0x0],!_0x1fa67f)return _0x1afaa4;
_0x3fbe86&&(_0x1fa67f=_0x1fa67f['parentNode']);
_0x25bd0c=_0x25bd0c['slice'](_0x2cd4a4['shift']()['value']['length']);

}for(_0x3dc2d3=_0x234251['needsContext']['test'](_0x25bd0c)?0x0:_0x2cd4a4['length'];
_0x3dc2d3--&&!(_0x315bdd=_0x2cd4a4[_0x3dc2d3],_0x20fa1b['relative'][_0xcb33ec=_0x315bdd['type']]);
)if((_0x1b2ba2=_0x20fa1b['find'][_0xcb33ec])&&(_0x4618c8=_0x1b2ba2(_0x315bdd['matches'][0x0]['replace'](_0x438982,_0x113d8a),_0x35f50d['test'](_0x2cd4a4[0x0]['type'])&&_0x5c3069(_0x1fa67f['parentNode'])||_0x1fa67f))){
if(_0x2cd4a4['splice'](_0x3dc2d3,0x1),_0x25bd0c=_0x4618c8['length']&&_0x49cc08(_0x2cd4a4),!_0x25bd0c)return _0x22a82a['apply'](_0x1afaa4,_0x4618c8),_0x1afaa4;
break;

}
}return(_0x3fbe86||_0x5e38cf(_0x25bd0c,_0x13a7cb))(_0x4618c8,_0x1fa67f,!_0x33245a,_0x1afaa4,!_0x1fa67f||_0x35f50d['test'](_0x25bd0c)&&_0x5c3069(_0x1fa67f['parentNode'])||_0x1fa67f),_0x1afaa4;

},_0x550d7a['sortStable']=_0x4e312a['split']('')['sort'](_0x41a53d)['join']('')===_0x4e312a,_0x550d7a['detectDuplicates']=!!_0x34db32,_0x22c715(),_0x550d7a['sortDetached']=_0x21930b(function(_0x4a73f4){
return 0x1&_0x4a73f4['compareDocumentPosition'](_0x3bc2e0['createElement']('fieldset'));

}),_0x21930b(function(_0x5d896b){
return _0x5d896b['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x5d896b['firstChild']['getAttribute']('href');

})||_0x454caa('type|href|height|width',function(_0x17d258,_0x3f9bb0,_0xae0d80){
if(!_0xae0d80)return _0x17d258['getAttribute'](_0x3f9bb0,'type'===_0x3f9bb0['toLowerCase']()?0x1:0x2);

}),_0x550d7a['attributes']&&_0x21930b(function(_0x197ee9){
return _0x197ee9['innerHTML']='<input/>',_0x197ee9['firstChild']['setAttribute']('value',''),''===_0x197ee9['firstChild']['getAttribute']('value');

})||_0x454caa('value',function(_0x5c8efe,_0x5b56c0,_0x2ed7b6){
if(!_0x2ed7b6&&'input'===_0x5c8efe['nodeName']['toLowerCase']())return _0x5c8efe['defaultValue'];

}),_0x21930b(function(_0x53d6db){
return null==_0x53d6db['getAttribute']('disabled');

})||_0x454caa('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x17bb00,_0x5aec20,_0x489aee){
var _0x54eca7;
if(!_0x489aee)return!0x0===_0x17bb00[_0x5aec20]?_0x5aec20['toLowerCase']():(_0x54eca7=_0x17bb00['getAttributeNode'](_0x5aec20))&&_0x54eca7['specified']?_0x54eca7['value']:null;

}),_0x4d90ca);
_0x348156['find']=_0x47948f;
_0x348156['expr']=_0x47948f['selectors'];
_0x348156['expr'][':']=_0x348156['expr']['pseudos'];
_0x348156['uniqueSort']=_0x348156['unique']=_0x47948f['uniqueSort'];
_0x348156['text']=_0x47948f['getText'];
_0x348156['isXMLDoc']=_0x47948f['isXML'];
_0x348156['contains']=_0x47948f['contains'];
_0x348156['escapeSelector']=_0x47948f['escape'];
var _0x55cc7e=function(_0x414664,_0x8dec6,_0x23fbb5){
for(var _0x5cad5d=[],_0x24e0f4=void 0x0!==_0x23fbb5;
(_0x414664=_0x414664[_0x8dec6])&&0x9!==_0x414664['nodeType'];
)if(0x1===_0x414664['nodeType']){
if(_0x24e0f4&&_0x348156(_0x414664)['is'](_0x23fbb5))break;
_0x5cad5d['push'](_0x414664);

}return _0x5cad5d;

},_0x47d965=function(_0x16e441,_0x40d572){
for(var _0x1f097a=[];
_0x16e441;
_0x16e441=_0x16e441['nextSibling'])0x1===_0x16e441['nodeType']&&_0x16e441!==_0x40d572&&_0x1f097a['push'](_0x16e441);
return _0x1f097a;

},_0x14a023=_0x348156['expr']['match']['needsContext'],_0x10324a=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x56f078=/^.[^:#\[\.,]*$/;
_0x348156['filter']=function(_0x2d856e,_0x981b16,_0x311ded){
var _0x488a87=_0x981b16[0x0];
return _0x311ded&&(_0x2d856e=':not('+_0x2d856e+')'),0x1===_0x981b16['length']&&0x1===_0x488a87['nodeType']?_0x348156['find']['matchesSelector'](_0x488a87,_0x2d856e)?[_0x488a87]:[]:_0x348156['find']['matches'](_0x2d856e,_0x348156['grep'](_0x981b16,function(_0x296812){
return 0x1===_0x296812['nodeType'];

}));

};
_0x348156['fn']['extend']({
'find':function(_0x6e12fa){
var _0x5e95a9,_0x318b8b,_0x5e6b0c=this['length'],_0x16528b=this;
if('string'!=typeof _0x6e12fa)return this['pushStack'](_0x348156(_0x6e12fa)['filter'](function(){
for(_0x5e95a9=0x0;
_0x5e95a9<_0x5e6b0c;
_0x5e95a9++)if(_0x348156['contains'](_0x16528b[_0x5e95a9],this))return!0x0;

}));
_0x318b8b=this['pushStack']([]);
for(_0x5e95a9=0x0;
_0x5e95a9<_0x5e6b0c;
_0x5e95a9++)_0x348156['find'](_0x6e12fa,_0x16528b[_0x5e95a9],_0x318b8b);
return 0x1<_0x5e6b0c?_0x348156['uniqueSort'](_0x318b8b):_0x318b8b;

},'filter':function(_0x4ed535){
return this['pushStack'](_0x24efb6(this,_0x4ed535||[],!0x1));

},'not':function(_0x1b1384){
return this['pushStack'](_0x24efb6(this,_0x1b1384||[],!0x0));

},'is':function(_0x338393){
return!!_0x24efb6(this,'string'==typeof _0x338393&&_0x14a023['test'](_0x338393)?_0x348156(_0x338393):_0x338393||[],!0x1)['length'];

}
});
var _0x475fb2,_0x5aecf1=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x348156['fn']['init']=function(_0x15dd05,_0x3afab3,_0x30eae6){
var _0x59c130,_0x4475c5;
if(!_0x15dd05)return this;
if(_0x30eae6=_0x30eae6||_0x475fb2,'string'==typeof _0x15dd05){
if(_0x59c130='<'===_0x15dd05[0x0]&&'>'===_0x15dd05[_0x15dd05['length']-0x1]&&0x3<=_0x15dd05['length']?[null,_0x15dd05,null]:_0x5aecf1['exec'](_0x15dd05),!_0x59c130||!_0x59c130[0x1]&&_0x3afab3)return!_0x3afab3||_0x3afab3['jquery']?(_0x3afab3||_0x30eae6)['find'](_0x15dd05):this['constructor'](_0x3afab3)['find'](_0x15dd05);
if(_0x59c130[0x1]){
if(_0x3afab3=_0x3afab3 instanceof _0x348156?_0x3afab3[0x0]:_0x3afab3,_0x348156['merge'](this,_0x348156['parseHTML'](_0x59c130[0x1],_0x3afab3&&_0x3afab3['nodeType']?_0x3afab3['ownerDocument']||_0x3afab3:_0x1bf528,!0x0)),_0x10324a['test'](_0x59c130[0x1])&&_0x348156['isPlainObject'](_0x3afab3))for(_0x59c130 in _0x3afab3)_0x348156['isFunction'](this[_0x59c130])?this[_0x59c130](_0x3afab3[_0x59c130]):this['attr'](_0x59c130,_0x3afab3[_0x59c130]);
return this;

}return _0x4475c5=_0x1bf528['getElementById'](_0x59c130[0x2]),_0x4475c5&&(this[0x0]=_0x4475c5,this['length']=0x1),this;

}return _0x15dd05['nodeType']?(this[0x0]=_0x15dd05,this['length']=0x1,this):_0x348156['isFunction'](_0x15dd05)?void 0x0!==_0x30eae6['ready']?_0x30eae6['ready'](_0x15dd05):_0x15dd05(_0x348156):_0x348156['makeArray'](_0x15dd05,this);

})['prototype']=_0x348156['fn'];
_0x475fb2=_0x348156(_0x1bf528);
var _0x2787f8=/^(?:parents|prev(?:Until|All))/,_0x56cb72={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x348156['fn']['extend']({
'has':function(_0x52f9b6){
var _0x221715=_0x348156(_0x52f9b6,this),_0x4e747c=_0x221715['length'];
return this['filter'](function(){
for(var _0x41ec82=0x0;
_0x41ec82<_0x4e747c;
_0x41ec82++)if(_0x348156['contains'](this,_0x221715[_0x41ec82]))return!0x0;

});

},'closest':function(_0x23b11e,_0x2f6c5d){
var _0xe9edb9,_0x414059=0x0,_0x139e91=this['length'],_0x5194c1=[],_0x291ace='string'!=typeof _0x23b11e&&_0x348156(_0x23b11e);
if(!_0x14a023['test'](_0x23b11e))for(;
_0x414059<_0x139e91;
_0x414059++)for(_0xe9edb9=this[_0x414059];
_0xe9edb9&&_0xe9edb9!==_0x2f6c5d;
_0xe9edb9=_0xe9edb9['parentNode'])if(0xb>_0xe9edb9['nodeType']&&(_0x291ace?-0x1<_0x291ace['index'](_0xe9edb9):0x1===_0xe9edb9['nodeType']&&_0x348156['find']['matchesSelector'](_0xe9edb9,_0x23b11e))){
_0x5194c1['push'](_0xe9edb9);
break;

}return this['pushStack'](0x1<_0x5194c1['length']?_0x348156['uniqueSort'](_0x5194c1):_0x5194c1);

},'index':function(_0x538d67){
return _0x538d67?'string'==typeof _0x538d67?_0x4e5c78['call'](_0x348156(_0x538d67),this[0x0]):_0x4e5c78['call'](this,_0x538d67['jquery']?_0x538d67[0x0]:_0x538d67):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x3f21cb,_0x1b11b4){
return this['pushStack'](_0x348156['uniqueSort'](_0x348156['merge'](this['get'](),_0x348156(_0x3f21cb,_0x1b11b4))));

},'addBack':function(_0x4894d5){
return this['add'](null==_0x4894d5?this['prevObject']:this['prevObject']['filter'](_0x4894d5));

}
});
_0x348156['each']({
'parent':function(_0x32b039){
return(_0x32b039=_0x32b039['parentNode'])&&0xb!==_0x32b039['nodeType']?_0x32b039:null;

},'parents':function(_0x5cdd70){
return _0x55cc7e(_0x5cdd70,'parentNode');

},'parentsUntil':function(_0x3954b5,_0x174754,_0x3503c8){
return _0x55cc7e(_0x3954b5,'parentNode',_0x3503c8);

},'next':function(_0x5f05b4){
return _0x2eb366(_0x5f05b4,'nextSibling');

},'prev':function(_0x59e44d){
return _0x2eb366(_0x59e44d,'previousSibling');

},'nextAll':function(_0x2c2b2f){
return _0x55cc7e(_0x2c2b2f,'nextSibling');

},'prevAll':function(_0x30de22){
return _0x55cc7e(_0x30de22,'previousSibling');

},'nextUntil':function(_0xa42f45,_0x23ef6e,_0x5a1709){
return _0x55cc7e(_0xa42f45,'nextSibling',_0x5a1709);

},'prevUntil':function(_0xc45f2b,_0x447c3e,_0x5c4169){
return _0x55cc7e(_0xc45f2b,'previousSibling',_0x5c4169);

},'siblings':function(_0x231c5c){
return _0x47d965((_0x231c5c['parentNode']||{

})['firstChild'],_0x231c5c);

},'children':function(_0x3c2c7c){
return _0x47d965(_0x3c2c7c['firstChild']);

},'contents':function(_0x1b545a){
return _0x145e7b(_0x1b545a,'iframe')?_0x1b545a['contentDocument']:(_0x145e7b(_0x1b545a,'template')&&(_0x1b545a=_0x1b545a['content']||_0x1b545a),_0x348156['merge']([],_0x1b545a['childNodes']));

}
},function(_0x22ae48,_0x52b559){
_0x348156['fn'][_0x22ae48]=function(_0xfb3834,_0x5922f3){
var _0x2a2a20=_0x348156['map'](this,_0x52b559,_0xfb3834);
return'Until'!==_0x22ae48['slice'](-0x5)&&(_0x5922f3=_0xfb3834),_0x5922f3&&'string'==typeof _0x5922f3&&(_0x2a2a20=_0x348156['filter'](_0x5922f3,_0x2a2a20)),0x1<this['length']&&(_0x56cb72[_0x22ae48]||_0x348156['uniqueSort'](_0x2a2a20),_0x2787f8['test'](_0x22ae48)&&_0x2a2a20['reverse']()),this['pushStack'](_0x2a2a20);

};

});
var _0x6d95bc=/[^\x20\t\r\n\f]+/g;
_0x348156['Callbacks']=function(_0x3e6343){
var _0x4c0876;
if('string'==typeof _0x3e6343){
var _0xf6790a={

};
_0x4c0876=(_0x348156['each'](_0x3e6343['match'](_0x6d95bc)||[],function(_0x188d8c,_0x316288){
_0xf6790a[_0x316288]=!0x0;

}),_0xf6790a);

}else _0x4c0876=_0x348156['extend']({

},_0x3e6343);
_0x3e6343=_0x4c0876;
var _0x1ba20e,_0x2f2956,_0x1c879a,_0x422064,_0x4de0f1=[],_0x4ab37e=[],_0xee5477=-0x1,_0x44f4d7=function(){
_0x422064=_0x422064||_0x3e6343['once'];
for(_0x1c879a=_0x1ba20e=!0x0;
_0x4ab37e['length'];
_0xee5477=-0x1)for(_0x2f2956=_0x4ab37e['shift']();
++_0xee5477<_0x4de0f1['length'];
)!0x1===_0x4de0f1[_0xee5477]['apply'](_0x2f2956[0x0],_0x2f2956[0x1])&&_0x3e6343['stopOnFalse']&&(_0xee5477=_0x4de0f1['length'],_0x2f2956=!0x1);
_0x3e6343['memory']||(_0x2f2956=!0x1);
_0x1ba20e=!0x1;
_0x422064&&(_0x4de0f1=_0x2f2956?[]:'');

},_0x13b903={
'add':function(){
return _0x4de0f1&&(_0x2f2956&&!_0x1ba20e&&(_0xee5477=_0x4de0f1['length']-0x1,_0x4ab37e['push'](_0x2f2956)),function _0x2e05db(_0x4e70d3){
_0x348156['each'](_0x4e70d3,function(_0x27dc9f,_0x398b06){
_0x348156['isFunction'](_0x398b06)?_0x3e6343['unique']&&_0x13b903['has'](_0x398b06)||_0x4de0f1['push'](_0x398b06):_0x398b06&&_0x398b06['length']&&'string'!==_0x348156['type'](_0x398b06)&&_0x2e05db(_0x398b06);

});

}(arguments),_0x2f2956&&!_0x1ba20e&&_0x44f4d7()),this;

},'remove':function(){
return _0x348156['each'](arguments,function(_0xdcae0,_0x3715c3){
for(var _0x26add6;
-0x1<(_0x26add6=_0x348156['inArray'](_0x3715c3,_0x4de0f1,_0x26add6));
)_0x4de0f1['splice'](_0x26add6,0x1),_0x26add6<=_0xee5477&&_0xee5477--;

}),this;

},'has':function(_0x529c56){
return _0x529c56?-0x1<_0x348156['inArray'](_0x529c56,_0x4de0f1):0x0<_0x4de0f1['length'];

},'empty':function(){
return _0x4de0f1&&(_0x4de0f1=[]),this;

},'disable':function(){
return _0x422064=_0x4ab37e=[],_0x4de0f1=_0x2f2956='',this;

},'disabled':function(){
return!_0x4de0f1;

},'lock':function(){
return _0x422064=_0x4ab37e=[],_0x2f2956||_0x1ba20e||(_0x4de0f1=_0x2f2956=''),this;

},'locked':function(){
return!!_0x422064;

},'fireWith':function(_0x1d2f88,_0x39534a){
return _0x422064||(_0x39534a=_0x39534a||[],_0x39534a=[_0x1d2f88,_0x39534a['slice']?_0x39534a['slice']():_0x39534a],_0x4ab37e['push'](_0x39534a),_0x1ba20e||_0x44f4d7()),this;

},'fire':function(){
return _0x13b903['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x1c879a;

}
};
return _0x13b903;

};
_0x348156['extend']({
'Deferred':function(_0x269161){
var _0x43fe26=[['notify','progress',_0x348156['Callbacks']('memory'),_0x348156['Callbacks']('memory'),0x2],['resolve','done',_0x348156['Callbacks']('once\x20memory'),_0x348156['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x348156['Callbacks']('once\x20memory'),_0x348156['Callbacks']('once\x20memory'),0x1,'rejected']],_0x4ce87e='pending',_0x38cbc9={
'state':function(){
return _0x4ce87e;

},'always':function(){
return _0x421008['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x16387a){
return _0x38cbc9['then'](null,_0x16387a);

},'pipe':function(){
var _0x5224c5=arguments;
return _0x348156['Deferred'](function(_0x37531e){
_0x348156['each'](_0x43fe26,function(_0x29b36c,_0x4e44e9){
var _0x568c66=_0x348156['isFunction'](_0x5224c5[_0x4e44e9[0x4]])&&_0x5224c5[_0x4e44e9[0x4]];
_0x421008[_0x4e44e9[0x1]](function(){
var _0x255eaa=_0x568c66&&_0x568c66['apply'](this,arguments);
_0x255eaa&&_0x348156['isFunction'](_0x255eaa['promise'])?_0x255eaa['promise']()['progress'](_0x37531e['notify'])['done'](_0x37531e['resolve'])['fail'](_0x37531e['reject']):_0x37531e[_0x4e44e9[0x0]+'With'](this,_0x568c66?[_0x255eaa]:arguments);

});

});
_0x5224c5=null;

})['promise']();

},'then':function(_0x48e3ae,_0x13e3d4,_0x52fa72){
function _0xc77af2(_0x511798,_0x16aa6d,_0x2ae0ff,_0x5d3805){
return function(){
var _0x5751ef=this,_0x36ec5a=arguments,_0x57e340=function(){
var _0x588606,_0x5d1e7b;
if(!(_0x511798<_0x35e25d)){
if(_0x588606=_0x2ae0ff['apply'](_0x5751ef,_0x36ec5a),_0x588606===_0x16aa6d['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x5d1e7b=_0x588606&&('object'==typeof _0x588606||'function'==typeof _0x588606)&&_0x588606['then'];
_0x348156['isFunction'](_0x5d1e7b)?_0x5d3805?_0x5d1e7b['call'](_0x588606,_0xc77af2(_0x35e25d,_0x16aa6d,_0x1947a3,_0x5d3805),_0xc77af2(_0x35e25d,_0x16aa6d,_0x18a913,_0x5d3805)):(_0x35e25d++,_0x5d1e7b['call'](_0x588606,_0xc77af2(_0x35e25d,_0x16aa6d,_0x1947a3,_0x5d3805),_0xc77af2(_0x35e25d,_0x16aa6d,_0x18a913,_0x5d3805),_0xc77af2(_0x35e25d,_0x16aa6d,_0x1947a3,_0x16aa6d['notifyWith']))):(_0x2ae0ff!==_0x1947a3&&(_0x5751ef=void 0x0,_0x36ec5a=[_0x588606]),(_0x5d3805||_0x16aa6d['resolveWith'])(_0x5751ef,_0x36ec5a));

}
},_0x4717ab=_0x5d3805?_0x57e340:function(){
try{
_0x57e340();

}catch(_0x326fbf){
_0x348156['Deferred']['exceptionHook']&&_0x348156['Deferred']['exceptionHook'](_0x326fbf,_0x4717ab['stackTrace']),_0x511798+0x1>=_0x35e25d&&(_0x2ae0ff!==_0x18a913&&(_0x5751ef=void 0x0,_0x36ec5a=[_0x326fbf]),_0x16aa6d['rejectWith'](_0x5751ef,_0x36ec5a));

}
};
_0x511798?_0x4717ab():(_0x348156['Deferred']['getStackHook']&&(_0x4717ab['stackTrace']=_0x348156['Deferred']['getStackHook']()),_0x16c4af['setTimeout'](_0x4717ab));

};

}var _0x35e25d=0x0;
return _0x348156['Deferred'](function(_0x4eb016){
_0x43fe26[0x0][0x3]['add'](_0xc77af2(0x0,_0x4eb016,_0x348156['isFunction'](_0x52fa72)?_0x52fa72:_0x1947a3,_0x4eb016['notifyWith']));
_0x43fe26[0x1][0x3]['add'](_0xc77af2(0x0,_0x4eb016,_0x348156['isFunction'](_0x48e3ae)?_0x48e3ae:_0x1947a3));
_0x43fe26[0x2][0x3]['add'](_0xc77af2(0x0,_0x4eb016,_0x348156['isFunction'](_0x13e3d4)?_0x13e3d4:_0x18a913));

})['promise']();

},'promise':function(_0x53bd16){
return null!=_0x53bd16?_0x348156['extend'](_0x53bd16,_0x38cbc9):_0x38cbc9;

}
},_0x421008={

};
return _0x348156['each'](_0x43fe26,function(_0x61684f,_0x5200b3){
var _0x14f5d3=_0x5200b3[0x2],_0x2a3d6a=_0x5200b3[0x5];
_0x38cbc9[_0x5200b3[0x1]]=_0x14f5d3['add'];
_0x2a3d6a&&_0x14f5d3['add'](function(){
_0x4ce87e=_0x2a3d6a;

},_0x43fe26[0x3-_0x61684f][0x2]['disable'],_0x43fe26[0x0][0x2]['lock']);
_0x14f5d3['add'](_0x5200b3[0x3]['fire']);
_0x421008[_0x5200b3[0x0]]=function(){
return _0x421008[_0x5200b3[0x0]+'With'](this===_0x421008?void 0x0:this,arguments),this;

};
_0x421008[_0x5200b3[0x0]+'With']=_0x14f5d3['fireWith'];

}),_0x38cbc9['promise'](_0x421008),_0x269161&&_0x269161['call'](_0x421008,_0x421008),_0x421008;

},'when':function(_0x306a01){
var _0x1fc887=arguments['length'],_0x28abe1=_0x1fc887,_0x552083=Array(_0x28abe1),_0x4676d5=_0x71408b['call'](arguments),_0x29b4a0=_0x348156['Deferred'](),_0x20ccaf=function(_0x5a3044){
return function(_0x5e7561){
_0x552083[_0x5a3044]=this;
_0x4676d5[_0x5a3044]=0x1<arguments['length']?_0x71408b['call'](arguments):_0x5e7561;
--_0x1fc887||_0x29b4a0['resolveWith'](_0x552083,_0x4676d5);

};

};
if(0x1>=_0x1fc887&&(_0x2cfb07(_0x306a01,_0x29b4a0['done'](_0x20ccaf(_0x28abe1))['resolve'],_0x29b4a0['reject'],!_0x1fc887),'pending'===_0x29b4a0['state']()||_0x348156['isFunction'](_0x4676d5[_0x28abe1]&&_0x4676d5[_0x28abe1]['then'])))return _0x29b4a0['then']();
for(;
_0x28abe1--;
)_0x2cfb07(_0x4676d5[_0x28abe1],_0x20ccaf(_0x28abe1),_0x29b4a0['reject']);
return _0x29b4a0['promise']();

}
});
var _0x10e3bd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x348156['Deferred']['exceptionHook']=function(_0x20152c,_0x2353db){
_0x16c4af['console']&&_0x16c4af['console']['warn']&&_0x20152c&&_0x10e3bd['test'](_0x20152c['name'])&&_0x16c4af['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x20152c['message'],_0x20152c['stack'],_0x2353db);

};
_0x348156['readyException']=function(_0x59e210){
_0x16c4af['setTimeout'](function(){
throw _0x59e210;

});

};
var _0x59c9c2=_0x348156['Deferred']();
_0x348156['fn']['ready']=function(_0x4e4e66){
return _0x59c9c2['then'](_0x4e4e66)['catch'](function(_0x18d22b){
_0x348156['readyException'](_0x18d22b);

}),this;

};
_0x348156['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x4e0185){
(!0x0===_0x4e0185?--_0x348156['readyWait']:_0x348156['isReady'])||(_0x348156['isReady']=!0x0,!0x0!==_0x4e0185&&0x0<--_0x348156['readyWait']||_0x59c9c2['resolveWith'](_0x1bf528,[_0x348156]));

}
});
_0x348156['ready']['then']=_0x59c9c2['then'];
'complete'===_0x1bf528['readyState']||'loading'!==_0x1bf528['readyState']&&!_0x1bf528['documentElement']['doScroll']?_0x16c4af['setTimeout'](_0x348156['ready']):(_0x1bf528['addEventListener']('DOMContentLoaded',_0x2bce95),_0x16c4af['addEventListener']('load',_0x2bce95));
var _0xcdc9=function(_0x8560f6,_0x341af5,_0x5d4905,_0x5666d2,_0x4821ac,_0x56b6b3,_0x3195d4){
var _0x3c0c8d=0x0,_0x687de9=_0x8560f6['length'],_0x2b9281=null==_0x5d4905;
if('object'===_0x348156['type'](_0x5d4905))for(_0x3c0c8d in(_0x4821ac=!0x0,_0x5d4905))_0xcdc9(_0x8560f6,_0x341af5,_0x3c0c8d,_0x5d4905[_0x3c0c8d],!0x0,_0x56b6b3,_0x3195d4);
else if(void 0x0!==_0x5666d2&&(_0x4821ac=!0x0,_0x348156['isFunction'](_0x5666d2)||(_0x3195d4=!0x0),_0x2b9281&&(_0x3195d4?(_0x341af5['call'](_0x8560f6,_0x5666d2),_0x341af5=null):(_0x2b9281=_0x341af5,_0x341af5=function(_0x3dbf14,_0x28794e,_0x492fea){
return _0x2b9281['call'](_0x348156(_0x3dbf14),_0x492fea);

})),_0x341af5))for(;
_0x3c0c8d<_0x687de9;
_0x3c0c8d++)_0x341af5(_0x8560f6[_0x3c0c8d],_0x5d4905,_0x3195d4?_0x5666d2:_0x5666d2['call'](_0x8560f6[_0x3c0c8d],_0x3c0c8d,_0x341af5(_0x8560f6[_0x3c0c8d],_0x5d4905)));
return _0x4821ac?_0x8560f6:_0x2b9281?_0x341af5['call'](_0x8560f6):_0x687de9?_0x341af5(_0x8560f6[0x0],_0x5d4905):_0x56b6b3;

},_0x186a94=function(_0x2380ec){
return 0x1===_0x2380ec['nodeType']||0x9===_0x2380ec['nodeType']||!+_0x2380ec['nodeType'];

};
_0x42b090['uid']=0x1;
_0x42b090['prototype']={
'cache':function(_0x597402){
var _0x55a37d=_0x597402[this['expando']];
return _0x55a37d||(_0x55a37d={

},_0x186a94(_0x597402)&&(_0x597402['nodeType']?_0x597402[this['expando']]=_0x55a37d:Object['defineProperty'](_0x597402,this['expando'],{
'value':_0x55a37d,'configurable':!0x0
}))),_0x55a37d;

},'set':function(_0xa4150c,_0x90277e,_0x494b9a){
var _0x5f3b06;
_0xa4150c=this['cache'](_0xa4150c);
if('string'==typeof _0x90277e)_0xa4150c[_0x348156['camelCase'](_0x90277e)]=_0x494b9a;
else for(_0x5f3b06 in _0x90277e)_0xa4150c[_0x348156['camelCase'](_0x5f3b06)]=_0x90277e[_0x5f3b06];
return _0xa4150c;

},'get':function(_0x5c9797,_0x43f34f){
return void 0x0===_0x43f34f?this['cache'](_0x5c9797):_0x5c9797[this['expando']]&&_0x5c9797[this['expando']][_0x348156['camelCase'](_0x43f34f)];

},'access':function(_0x38c6b7,_0x873f1c,_0x385b24){
return void 0x0===_0x873f1c||_0x873f1c&&'string'==typeof _0x873f1c&&void 0x0===_0x385b24?this['get'](_0x38c6b7,_0x873f1c):(this['set'](_0x38c6b7,_0x873f1c,_0x385b24),void 0x0!==_0x385b24?_0x385b24:_0x873f1c);

},'remove':function(_0x168141,_0x354137){
var _0x2b2421,_0x3b90a2=_0x168141[this['expando']];
if(void 0x0!==_0x3b90a2){
if(void 0x0!==_0x354137){
Array['isArray'](_0x354137)?_0x354137=_0x354137['map'](_0x348156['camelCase']):(_0x354137=_0x348156['camelCase'](_0x354137),_0x354137=_0x354137 in _0x3b90a2?[_0x354137]:_0x354137['match'](_0x6d95bc)||[]);
for(_0x2b2421=_0x354137['length'];
_0x2b2421--;
)delete _0x3b90a2[_0x354137[_0x2b2421]];

}(void 0x0===_0x354137||_0x348156['isEmptyObject'](_0x3b90a2))&&(_0x168141['nodeType']?_0x168141[this['expando']]=void 0x0:delete _0x168141[this['expando']]);

}
},'hasData':function(_0x59f4e9){
_0x59f4e9=_0x59f4e9[this['expando']];
return void 0x0!==_0x59f4e9&&!_0x348156['isEmptyObject'](_0x59f4e9);

}
};
var _0x85ea16=new _0x42b090(),_0x3bc67f=new _0x42b090(),_0x2c1ec5=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x289e0d=/[A-Z]/g;
_0x348156['extend']({
'hasData':function(_0x657e24){
return _0x3bc67f['hasData'](_0x657e24)||_0x85ea16['hasData'](_0x657e24);

},'data':function(_0xa979b4,_0x38084b,_0x44a225){
return _0x3bc67f['access'](_0xa979b4,_0x38084b,_0x44a225);

},'removeData':function(_0x4f1571,_0xf72679){
_0x3bc67f['remove'](_0x4f1571,_0xf72679);

},'_data':function(_0x5b3adc,_0x53eafe,_0x223e3f){
return _0x85ea16['access'](_0x5b3adc,_0x53eafe,_0x223e3f);

},'_removeData':function(_0x268d77,_0x311440){
_0x85ea16['remove'](_0x268d77,_0x311440);

}
});
_0x348156['fn']['extend']({
'data':function(_0x299500,_0x28913e){
var _0x238208,_0x3abd69,_0x3cac18,_0x437b58=this[0x0],_0x3caf48=_0x437b58&&_0x437b58['attributes'];
if(void 0x0===_0x299500){
if(this['length']&&(_0x3cac18=_0x3bc67f['get'](_0x437b58),0x1===_0x437b58['nodeType']&&!_0x85ea16['get'](_0x437b58,'hasDataAttrs'))){
for(_0x238208=_0x3caf48['length'];
_0x238208--;
)_0x3caf48[_0x238208]&&(_0x3abd69=_0x3caf48[_0x238208]['name'],0x0===_0x3abd69['indexOf']('data-')&&(_0x3abd69=_0x348156['camelCase'](_0x3abd69['slice'](0x5)),_0x53eb0b(_0x437b58,_0x3abd69,_0x3cac18[_0x3abd69])));
_0x85ea16['set'](_0x437b58,'hasDataAttrs',!0x0);

}return _0x3cac18;

}return'object'==typeof _0x299500?this['each'](function(){
_0x3bc67f['set'](this,_0x299500);

}):_0xcdc9(this,function(_0x332418){
var _0x2b8085;
if(_0x437b58&&void 0x0===_0x332418){
if((_0x2b8085=_0x3bc67f['get'](_0x437b58,_0x299500),void 0x0!==_0x2b8085)||(_0x2b8085=_0x53eb0b(_0x437b58,_0x299500),void 0x0!==_0x2b8085))return _0x2b8085;

}else this['each'](function(){
_0x3bc67f['set'](this,_0x299500,_0x332418);

});

},null,_0x28913e,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x1c273d){
return this['each'](function(){
_0x3bc67f['remove'](this,_0x1c273d);

});

}
});
_0x348156['extend']({
'queue':function(_0x27c1f4,_0x2b8abf,_0xbf2d91){
var _0x5067fb;
if(_0x27c1f4)return _0x2b8abf=(_0x2b8abf||'fx')+'queue',_0x5067fb=_0x85ea16['get'](_0x27c1f4,_0x2b8abf),_0xbf2d91&&(!_0x5067fb||Array['isArray'](_0xbf2d91)?_0x5067fb=_0x85ea16['access'](_0x27c1f4,_0x2b8abf,_0x348156['makeArray'](_0xbf2d91)):_0x5067fb['push'](_0xbf2d91)),_0x5067fb||[];

},'dequeue':function(_0x3760be,_0x4d59cf){
_0x4d59cf=_0x4d59cf||'fx';
var _0x59f3c4=_0x348156['queue'](_0x3760be,_0x4d59cf),_0x5d827c=_0x59f3c4['length'],_0xf30f10=_0x59f3c4['shift'](),_0x46d16e=_0x348156['_queueHooks'](_0x3760be,_0x4d59cf),_0x302beb=function(){
_0x348156['dequeue'](_0x3760be,_0x4d59cf);

};
'inprogress'===_0xf30f10&&(_0xf30f10=_0x59f3c4['shift'](),_0x5d827c--);
_0xf30f10&&('fx'===_0x4d59cf&&_0x59f3c4['unshift']('inprogress'),delete _0x46d16e['stop'],_0xf30f10['call'](_0x3760be,_0x302beb,_0x46d16e));
!_0x5d827c&&_0x46d16e&&_0x46d16e['empty']['fire']();

},'_queueHooks':function(_0x4edc25,_0x62506d){
var _0x26f2e3=_0x62506d+'queueHooks';
return _0x85ea16['get'](_0x4edc25,_0x26f2e3)||_0x85ea16['access'](_0x4edc25,_0x26f2e3,{
'empty':_0x348156['Callbacks']('once\x20memory')['add'](function(){
_0x85ea16['remove'](_0x4edc25,[_0x62506d+'queue',_0x26f2e3]);

})
});

}
});
_0x348156['fn']['extend']({
'queue':function(_0x46c291,_0xb5a51b){
var _0x1a1d8f=0x2;
return'string'!=typeof _0x46c291&&(_0xb5a51b=_0x46c291,_0x46c291='fx',_0x1a1d8f--),arguments['length']<_0x1a1d8f?_0x348156['queue'](this[0x0],_0x46c291):void 0x0===_0xb5a51b?this:this['each'](function(){
var _0x3bf7fe=_0x348156['queue'](this,_0x46c291,_0xb5a51b);
_0x348156['_queueHooks'](this,_0x46c291);
'fx'===_0x46c291&&'inprogress'!==_0x3bf7fe[0x0]&&_0x348156['dequeue'](this,_0x46c291);

});

},'dequeue':function(_0xd39eaf){
return this['each'](function(){
_0x348156['dequeue'](this,_0xd39eaf);

});

},'clearQueue':function(_0x2bb437){
return this['queue'](_0x2bb437||'fx',[]);

},'promise':function(_0x41036f,_0x245137){
var _0xe79ede,_0x508b35=0x1,_0x3fe8b5=_0x348156['Deferred'](),_0x5938fa=this,_0x61292c=this['length'],_0x8729d7=function(){
--_0x508b35||_0x3fe8b5['resolveWith'](_0x5938fa,[_0x5938fa]);

};
'string'!=typeof _0x41036f&&(_0x245137=_0x41036f,_0x41036f=void 0x0);
for(_0x41036f=_0x41036f||'fx';
_0x61292c--;
)(_0xe79ede=_0x85ea16['get'](_0x5938fa[_0x61292c],_0x41036f+'queueHooks'))&&_0xe79ede['empty']&&(_0x508b35++,_0xe79ede['empty']['add'](_0x8729d7));
return _0x8729d7(),_0x3fe8b5['promise'](_0x245137);

}
});
var _0x25a1ee=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x489949=RegExp('^(?:([+-])=|)('+_0x25a1ee+')([a-z%]*)$','i'),_0x21ec7a=['Top','Right','Bottom','Left'],_0x496c75=function(_0xc9b994,_0x1019bb){
return _0xc9b994=_0x1019bb||_0xc9b994,'none'===_0xc9b994['style']['display']||''===_0xc9b994['style']['display']&&_0x348156['contains'](_0xc9b994['ownerDocument'],_0xc9b994)&&'none'===_0x348156['css'](_0xc9b994,'display');

},_0x560723=function(_0x2bab2c,_0x1b65e5,_0x36738f,_0x3cbfd4){
var _0x535d3c,_0x3b0bc2={

};
for(_0x535d3c in _0x1b65e5)_0x3b0bc2[_0x535d3c]=_0x2bab2c['style'][_0x535d3c],_0x2bab2c['style'][_0x535d3c]=_0x1b65e5[_0x535d3c];
_0x36738f=_0x36738f['apply'](_0x2bab2c,_0x3cbfd4||[]);
for(_0x535d3c in _0x1b65e5)_0x2bab2c['style'][_0x535d3c]=_0x3b0bc2[_0x535d3c];
return _0x36738f;

},_0x34ac43={

};
_0x348156['fn']['extend']({
'show':function(){
return _0x1baeb9(this,!0x0);

},'hide':function(){
return _0x1baeb9(this);

},'toggle':function(_0x25f24e){
return'boolean'==typeof _0x25f24e?_0x25f24e?this['show']():this['hide']():this['each'](function(){
_0x496c75(this)?_0x348156(this)['show']():_0x348156(this)['hide']();

});

}
});
var _0x40e9e5=/^(?:checkbox|radio)$/i,_0x52db5d=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x1074c7=/^$|\/(?:java|ecma)script/i,_0x17fe0b={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x17fe0b['optgroup']=_0x17fe0b['option'];
_0x17fe0b['tbody']=_0x17fe0b['tfoot']=_0x17fe0b['colgroup']=_0x17fe0b['caption']=_0x17fe0b['thead'];
_0x17fe0b['th']=_0x17fe0b['td'];
var _0x4b3bd2=/<|&#?\w+;
/,_0xc8cdea=_0x1bf528['createDocumentFragment']()['appendChild'](_0x1bf528['createElement']('div')),_0x24be23=_0x1bf528['createElement']('input');
_0x24be23['setAttribute']('type','radio');
_0x24be23['setAttribute']('checked','checked');
_0x24be23['setAttribute']('name','t');
_0xc8cdea['appendChild'](_0x24be23);
_0x31ee8a['checkClone']=_0xc8cdea['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0xc8cdea['innerHTML']='<textarea>x</textarea>';
_0x31ee8a['noCloneChecked']=!!_0xc8cdea['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x330915=_0x1bf528['documentElement'],_0xa6f1f2=/^key/,_0x56fdeb=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x7b8dcc=/^([^.]*)(?:\.(.+)|)/;
_0x348156['event']={
'global':{

},'add':function(_0x255c6c,_0x5cc8a4,_0x138468,_0x9fc862,_0x55ed53){
var _0x4f79c8,_0x428ca9,_0x53b740,_0x14971c,_0x2e3b8c,_0x5dd6bb,_0x3d6829,_0x33aa9c,_0x3c6f6c,_0x46ab3e;
if(_0x2e3b8c=_0x85ea16['get'](_0x255c6c)){
_0x138468['handler']&&(_0x4f79c8=_0x138468,_0x138468=_0x4f79c8['handler'],_0x55ed53=_0x4f79c8['selector']);
_0x55ed53&&_0x348156['find']['matchesSelector'](_0x330915,_0x55ed53);
_0x138468['guid']||(_0x138468['guid']=_0x348156['guid']++);
(_0x14971c=_0x2e3b8c['events'])||(_0x14971c=_0x2e3b8c['events']={

});
(_0x428ca9=_0x2e3b8c['handle'])||(_0x428ca9=_0x2e3b8c['handle']=function(_0x5d6d77){
return'undefined'!=typeof _0x348156&&_0x348156['event']['triggered']!==_0x5d6d77['type']?_0x348156['event']['dispatch']['apply'](_0x255c6c,arguments):void 0x0;

});
_0x5cc8a4=(_0x5cc8a4||'')['match'](_0x6d95bc)||[''];
for(_0x2e3b8c=_0x5cc8a4['length'];
_0x2e3b8c--;
)_0x53b740=_0x7b8dcc['exec'](_0x5cc8a4[_0x2e3b8c])||[],_0x3c6f6c=_0x46ab3e=_0x53b740[0x1],_0x53b740=(_0x53b740[0x2]||'')['split']('.')['sort'](),_0x3c6f6c&&(_0x3d6829=_0x348156['event']['special'][_0x3c6f6c]||{

},_0x3c6f6c=(_0x55ed53?_0x3d6829['delegateType']:_0x3d6829['bindType'])||_0x3c6f6c,_0x3d6829=_0x348156['event']['special'][_0x3c6f6c]||{

},_0x5dd6bb=_0x348156['extend']({
'type':_0x3c6f6c,'origType':_0x46ab3e,'data':_0x9fc862,'handler':_0x138468,'guid':_0x138468['guid'],'selector':_0x55ed53,'needsContext':_0x55ed53&&_0x348156['expr']['match']['needsContext']['test'](_0x55ed53),'namespace':_0x53b740['join']('.')
},_0x4f79c8),(_0x33aa9c=_0x14971c[_0x3c6f6c])||(_0x33aa9c=_0x14971c[_0x3c6f6c]=[],_0x33aa9c['delegateCount']=0x0,_0x3d6829['setup']&&!0x1!==_0x3d6829['setup']['call'](_0x255c6c,_0x9fc862,_0x53b740,_0x428ca9)||_0x255c6c['addEventListener']&&_0x255c6c['addEventListener'](_0x3c6f6c,_0x428ca9)),_0x3d6829['add']&&(_0x3d6829['add']['call'](_0x255c6c,_0x5dd6bb),_0x5dd6bb['handler']['guid']||(_0x5dd6bb['handler']['guid']=_0x138468['guid'])),_0x55ed53?_0x33aa9c['splice'](_0x33aa9c['delegateCount']++,0x0,_0x5dd6bb):_0x33aa9c['push'](_0x5dd6bb),_0x348156['event']['global'][_0x3c6f6c]=!0x0);

}
},'remove':function(_0x8ee442,_0x4b52e2,_0x46ea87,_0x45b634,_0x32a4a6){
var _0x23887a,_0x7ed277,_0x58a737,_0xef6489,_0x2ebf2c,_0x28f868,_0x516438,_0xfc0bd6,_0x44ca46,_0x551991,_0x65f14c,_0x2bc6f9=_0x85ea16['hasData'](_0x8ee442)&&_0x85ea16['get'](_0x8ee442);
if(_0x2bc6f9&&(_0xef6489=_0x2bc6f9['events'])){
_0x4b52e2=(_0x4b52e2||'')['match'](_0x6d95bc)||[''];
for(_0x2ebf2c=_0x4b52e2['length'];
_0x2ebf2c--;
)if(_0x58a737=_0x7b8dcc['exec'](_0x4b52e2[_0x2ebf2c])||[],_0x44ca46=_0x65f14c=_0x58a737[0x1],_0x551991=(_0x58a737[0x2]||'')['split']('.')['sort'](),_0x44ca46){
_0x516438=_0x348156['event']['special'][_0x44ca46]||{

};
_0x44ca46=(_0x45b634?_0x516438['delegateType']:_0x516438['bindType'])||_0x44ca46;
_0xfc0bd6=_0xef6489[_0x44ca46]||[];
_0x58a737=_0x58a737[0x2]&&RegExp('(^|\x5c.)'+_0x551991['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x7ed277=_0x23887a=_0xfc0bd6['length'];
_0x23887a--;
)_0x28f868=_0xfc0bd6[_0x23887a],!_0x32a4a6&&_0x65f14c!==_0x28f868['origType']||_0x46ea87&&_0x46ea87['guid']!==_0x28f868['guid']||_0x58a737&&!_0x58a737['test'](_0x28f868['namespace'])||_0x45b634&&_0x45b634!==_0x28f868['selector']&&('**'!==_0x45b634||!_0x28f868['selector'])||(_0xfc0bd6['splice'](_0x23887a,0x1),_0x28f868['selector']&&_0xfc0bd6['delegateCount']--,_0x516438['remove']&&_0x516438['remove']['call'](_0x8ee442,_0x28f868));
_0x7ed277&&!_0xfc0bd6['length']&&(_0x516438['teardown']&&!0x1!==_0x516438['teardown']['call'](_0x8ee442,_0x551991,_0x2bc6f9['handle'])||_0x348156['removeEvent'](_0x8ee442,_0x44ca46,_0x2bc6f9['handle']),delete _0xef6489[_0x44ca46]);

}else for(_0x44ca46 in _0xef6489)_0x348156['event']['remove'](_0x8ee442,_0x44ca46+_0x4b52e2[_0x2ebf2c],_0x46ea87,_0x45b634,!0x0);
_0x348156['isEmptyObject'](_0xef6489)&&_0x85ea16['remove'](_0x8ee442,'handle\x20events');

}
},'dispatch':function(_0x17f4f6){
var _0x24d8b7=_0x348156['event']['fix'](_0x17f4f6),_0x261d97,_0x51059a,_0x4d3caa,_0x5d2a6,_0x4d73ab,_0x22ca02,_0x2faa2a=Array(arguments['length']);
_0x51059a=(_0x85ea16['get'](this,'events')||{

})[_0x24d8b7['type']]||[];
var _0x5192a6=_0x348156['event']['special'][_0x24d8b7['type']]||{

};
_0x2faa2a[0x0]=_0x24d8b7;
for(_0x261d97=0x1;
_0x261d97<arguments['length'];
_0x261d97++)_0x2faa2a[_0x261d97]=arguments[_0x261d97];
if(_0x24d8b7['delegateTarget']=this,!_0x5192a6['preDispatch']||!0x1!==_0x5192a6['preDispatch']['call'](this,_0x24d8b7)){
_0x22ca02=_0x348156['event']['handlers']['call'](this,_0x24d8b7,_0x51059a);
for(_0x261d97=0x0;
(_0x5d2a6=_0x22ca02[_0x261d97++])&&!_0x24d8b7['isPropagationStopped']();
){
_0x24d8b7['currentTarget']=_0x5d2a6['elem'];
for(_0x51059a=0x0;
(_0x4d73ab=_0x5d2a6['handlers'][_0x51059a++])&&!_0x24d8b7['isImmediatePropagationStopped']();
)_0x24d8b7['rnamespace']&&!_0x24d8b7['rnamespace']['test'](_0x4d73ab['namespace'])||(_0x24d8b7['handleObj']=_0x4d73ab,_0x24d8b7['data']=_0x4d73ab['data'],_0x4d3caa=((_0x348156['event']['special'][_0x4d73ab['origType']]||{

})['handle']||_0x4d73ab['handler'])['apply'](_0x5d2a6['elem'],_0x2faa2a),void 0x0!==_0x4d3caa&&!0x1===(_0x24d8b7['result']=_0x4d3caa)&&(_0x24d8b7['preventDefault'](),_0x24d8b7['stopPropagation']()));

}return _0x5192a6['postDispatch']&&_0x5192a6['postDispatch']['call'](this,_0x24d8b7),_0x24d8b7['result'];

}
},'handlers':function(_0x192f74,_0x1ffa0f){
var _0x2672a2,_0x44e30a,_0x4e76ee,_0x3f4cd1,_0x18ff35,_0x524006=[],_0x2e355d=_0x1ffa0f['delegateCount'],_0x4b7644=_0x192f74['target'];
if(_0x2e355d&&_0x4b7644['nodeType']&&!('click'===_0x192f74['type']&&0x1<=_0x192f74['button']))for(;
_0x4b7644!==this;
_0x4b7644=_0x4b7644['parentNode']||this)if(0x1===_0x4b7644['nodeType']&&('click'!==_0x192f74['type']||!0x0!==_0x4b7644['disabled'])){
_0x3f4cd1=[];
_0x18ff35={

};
for(_0x2672a2=0x0;
_0x2672a2<_0x2e355d;
_0x2672a2++)_0x44e30a=_0x1ffa0f[_0x2672a2],_0x4e76ee=_0x44e30a['selector']+'\x20',void 0x0===_0x18ff35[_0x4e76ee]&&(_0x18ff35[_0x4e76ee]=_0x44e30a['needsContext']?-0x1<_0x348156(_0x4e76ee,this)['index'](_0x4b7644):_0x348156['find'](_0x4e76ee,this,null,[_0x4b7644])['length']),_0x18ff35[_0x4e76ee]&&_0x3f4cd1['push'](_0x44e30a);
_0x3f4cd1['length']&&_0x524006['push']({
'elem':_0x4b7644,'handlers':_0x3f4cd1
});

}return _0x4b7644=this,_0x2e355d<_0x1ffa0f['length']&&_0x524006['push']({
'elem':_0x4b7644,'handlers':_0x1ffa0f['slice'](_0x2e355d)
}),_0x524006;

},'addProp':function(_0x1e5caf,_0x1a324d){
Object['defineProperty'](_0x348156['Event']['prototype'],_0x1e5caf,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x348156['isFunction'](_0x1a324d)?function(){
if(this['originalEvent'])return _0x1a324d(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x1e5caf];

},'set':function(_0x3ea96d){
Object['defineProperty'](this,_0x1e5caf,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x3ea96d
});

}
});

},'fix':function(_0x2b0469){
return _0x2b0469[_0x348156['expando']]?_0x2b0469:new _0x348156['Event'](_0x2b0469);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x4f703f()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x4f703f()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x145e7b(this,'input'))return this['click'](),!0x1;

},'_default':function(_0xd86170){
return _0x145e7b(_0xd86170['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x384804){
void 0x0!==_0x384804['result']&&_0x384804['originalEvent']&&(_0x384804['originalEvent']['returnValue']=_0x384804['result']);

}
}
}
};
_0x348156['removeEvent']=function(_0x39dd62,_0x2e9812,_0x40d9fb){
_0x39dd62['removeEventListener']&&_0x39dd62['removeEventListener'](_0x2e9812,_0x40d9fb);

};
_0x348156['Event']=function(_0x14a344,_0x1de3b5){
return this instanceof _0x348156['Event']?(_0x14a344&&_0x14a344['type']?(this['originalEvent']=_0x14a344,this['type']=_0x14a344['type'],this['isDefaultPrevented']=_0x14a344['defaultPrevented']||void 0x0===_0x14a344['defaultPrevented']&&!0x1===_0x14a344['returnValue']?_0x49c117:_0x4d2400,this['target']=_0x14a344['target']&&0x3===_0x14a344['target']['nodeType']?_0x14a344['target']['parentNode']:_0x14a344['target'],this['currentTarget']=_0x14a344['currentTarget'],this['relatedTarget']=_0x14a344['relatedTarget']):this['type']=_0x14a344,_0x1de3b5&&_0x348156['extend'](this,_0x1de3b5),this['timeStamp']=_0x14a344&&_0x14a344['timeStamp']||_0x348156['now'](),void(this[_0x348156['expando']]=!0x0)):new _0x348156['Event'](_0x14a344,_0x1de3b5);

};
_0x348156['Event']['prototype']={
'constructor':_0x348156['Event'],'isDefaultPrevented':_0x4d2400,'isPropagationStopped':_0x4d2400,'isImmediatePropagationStopped':_0x4d2400,'isSimulated':!0x1,'preventDefault':function(){
var _0x447bf0=this['originalEvent'];
this['isDefaultPrevented']=_0x49c117;
_0x447bf0&&!this['isSimulated']&&_0x447bf0['preventDefault']();

},'stopPropagation':function(){
var _0x4d01d6=this['originalEvent'];
this['isPropagationStopped']=_0x49c117;
_0x4d01d6&&!this['isSimulated']&&_0x4d01d6['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x10331d=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x49c117;
_0x10331d&&!this['isSimulated']&&_0x10331d['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x348156['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x1701a4){
var _0x23f4b9=_0x1701a4['button'];
return null==_0x1701a4['which']&&_0xa6f1f2['test'](_0x1701a4['type'])?null!=_0x1701a4['charCode']?_0x1701a4['charCode']:_0x1701a4['keyCode']:!_0x1701a4['which']&&void 0x0!==_0x23f4b9&&_0x56fdeb['test'](_0x1701a4['type'])?0x1&_0x23f4b9?0x1:0x2&_0x23f4b9?0x3:0x4&_0x23f4b9?0x2:0x0:_0x1701a4['which'];

}
},_0x348156['event']['addProp']);
_0x348156['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x5be158,_0x31cb73){
_0x348156['event']['special'][_0x5be158]={
'delegateType':_0x31cb73,'bindType':_0x31cb73,'handle':function(_0x5aa176){
var _0x432f4d,_0x168010=_0x5aa176['relatedTarget'],_0x4b7a37=_0x5aa176['handleObj'];
return _0x168010&&(_0x168010===this||_0x348156['contains'](this,_0x168010))||(_0x5aa176['type']=_0x4b7a37['origType'],_0x432f4d=_0x4b7a37['handler']['apply'](this,arguments),_0x5aa176['type']=_0x31cb73),_0x432f4d;

}
};

});
_0x348156['fn']['extend']({
'on':function(_0x567e90,_0x5c1cf5,_0x2bc278,_0x167b8e){
return _0x1481f4(this,_0x567e90,_0x5c1cf5,_0x2bc278,_0x167b8e);

},'one':function(_0x55f1df,_0x24fb96,_0xde5567,_0x5c8777){
return _0x1481f4(this,_0x55f1df,_0x24fb96,_0xde5567,_0x5c8777,0x1);

},'off':function(_0xcee7f3,_0x259db4,_0x4c996c){
var _0x15cfbb,_0xe8259d;
if(_0xcee7f3&&_0xcee7f3['preventDefault']&&_0xcee7f3['handleObj'])return _0x15cfbb=_0xcee7f3['handleObj'],_0x348156(_0xcee7f3['delegateTarget'])['off'](_0x15cfbb['namespace']?_0x15cfbb['origType']+'.'+_0x15cfbb['namespace']:_0x15cfbb['origType'],_0x15cfbb['selector'],_0x15cfbb['handler']),this;
if('object'==typeof _0xcee7f3){
for(_0xe8259d in _0xcee7f3)this['off'](_0xe8259d,_0x259db4,_0xcee7f3[_0xe8259d]);
return this;

}return!0x1!==_0x259db4&&'function'!=typeof _0x259db4||(_0x4c996c=_0x259db4,_0x259db4=void 0x0),!0x1===_0x4c996c&&(_0x4c996c=_0x4d2400),this['each'](function(){
_0x348156['event']['remove'](this,_0xcee7f3,_0x4c996c,_0x259db4);

});

}
});
var _0x24cf2d=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x353755=/<script|<style|<link/i,_0x4421dd=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x20d8e5=/^true\/(.*)/,_0x3e8833=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x348156['extend']({
'htmlPrefilter':function(_0x27a81e){
return _0x27a81e['replace'](_0x24cf2d,'<$1></$2>');

},'clone':function(_0x3daeae,_0x127dbf,_0x34db2b){
var _0x12e90d,_0xd7754,_0x39fb85,_0x336bf8,_0x4eaf2a=_0x3daeae['cloneNode'](!0x0),_0x257a65=_0x348156['contains'](_0x3daeae['ownerDocument'],_0x3daeae);
if(!_0x31ee8a['noCloneChecked']&&!(0x1!==_0x3daeae['nodeType']&&0xb!==_0x3daeae['nodeType']||_0x348156['isXMLDoc'](_0x3daeae))){
_0x336bf8=_0x2f2df7(_0x4eaf2a);
_0x39fb85=_0x2f2df7(_0x3daeae);
_0x12e90d=0x0;
for(_0xd7754=_0x39fb85['length'];
_0x12e90d<_0xd7754;
_0x12e90d++){
var _0x2f9d7c=_0x39fb85[_0x12e90d],_0x180481=_0x336bf8[_0x12e90d],_0x381e7b=_0x180481['nodeName']['toLowerCase']();
'input'===_0x381e7b&&_0x40e9e5['test'](_0x2f9d7c['type'])?_0x180481['checked']=_0x2f9d7c['checked']:'input'!==_0x381e7b&&'textarea'!==_0x381e7b||(_0x180481['defaultValue']=_0x2f9d7c['defaultValue']);

}
}if(_0x127dbf)if(_0x34db2b){
_0x39fb85=_0x39fb85||_0x2f2df7(_0x3daeae);
_0x336bf8=_0x336bf8||_0x2f2df7(_0x4eaf2a);
_0x12e90d=0x0;
for(_0xd7754=_0x39fb85['length'];
_0x12e90d<_0xd7754;
_0x12e90d++)_0x46c114(_0x39fb85[_0x12e90d],_0x336bf8[_0x12e90d]);

}else _0x46c114(_0x3daeae,_0x4eaf2a);
return _0x336bf8=_0x2f2df7(_0x4eaf2a,'script'),0x0<_0x336bf8['length']&&_0x138177(_0x336bf8,!_0x257a65&&_0x2f2df7(_0x3daeae,'script')),_0x4eaf2a;

},'cleanData':function(_0x465324){
for(var _0xd263ea,_0xcfbe42,_0x28223c,_0x3317ba=_0x348156['event']['special'],_0x4cc4a1=0x0;
void 0x0!==(_0xcfbe42=_0x465324[_0x4cc4a1]);
_0x4cc4a1++)if(_0x186a94(_0xcfbe42)){
if(_0xd263ea=_0xcfbe42[_0x85ea16['expando']]){
if(_0xd263ea['events'])for(_0x28223c in _0xd263ea['events'])_0x3317ba[_0x28223c]?_0x348156['event']['remove'](_0xcfbe42,_0x28223c):_0x348156['removeEvent'](_0xcfbe42,_0x28223c,_0xd263ea['handle']);
_0xcfbe42[_0x85ea16['expando']]=void 0x0;

}_0xcfbe42[_0x3bc67f['expando']]&&(_0xcfbe42[_0x3bc67f['expando']]=void 0x0);

}
}
});
_0x348156['fn']['extend']({
'detach':function(_0x1a6d98){
return _0x22b886(this,_0x1a6d98,!0x0);

},'remove':function(_0x5ef49a){
return _0x22b886(this,_0x5ef49a);

},'text':function(_0x28fd0d){
return _0xcdc9(this,function(_0x72f9ba){
return void 0x0===_0x72f9ba?_0x348156['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x72f9ba);

});

},null,_0x28fd0d,arguments['length']);

},'append':function(){
return _0x4295ce(this,arguments,function(_0x5651d1){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x220773(this,_0x5651d1)['appendChild'](_0x5651d1);

});

},'prepend':function(){
return _0x4295ce(this,arguments,function(_0x3f2fa4){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x4e5abb=_0x220773(this,_0x3f2fa4);
_0x4e5abb['insertBefore'](_0x3f2fa4,_0x4e5abb['firstChild']);

}
});

},'before':function(){
return _0x4295ce(this,arguments,function(_0x2e52f6){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2e52f6,this);

});

},'after':function(){
return _0x4295ce(this,arguments,function(_0x203fb6){
this['parentNode']&&this['parentNode']['insertBefore'](_0x203fb6,this['nextSibling']);

});

},'empty':function(){
for(var _0x30e9fa,_0x364d94=0x0;
null!=(_0x30e9fa=this[_0x364d94]);
_0x364d94++)0x1===_0x30e9fa['nodeType']&&(_0x348156['cleanData'](_0x2f2df7(_0x30e9fa,!0x1)),_0x30e9fa['textContent']='');
return this;

},'clone':function(_0x35bb29,_0x4d39ca){
return _0x35bb29=null!=_0x35bb29&&_0x35bb29,_0x4d39ca=null==_0x4d39ca?_0x35bb29:_0x4d39ca,this['map'](function(){
return _0x348156['clone'](this,_0x35bb29,_0x4d39ca);

});

},'html':function(_0x449d65){
return _0xcdc9(this,function(_0x8a585c){
var _0xef0b6b=this[0x0]||{

},_0x90c6ce=0x0,_0x313f83=this['length'];
if(void 0x0===_0x8a585c&&0x1===_0xef0b6b['nodeType'])return _0xef0b6b['innerHTML'];
if('string'==typeof _0x8a585c&&!_0x353755['test'](_0x8a585c)&&!_0x17fe0b[(_0x52db5d['exec'](_0x8a585c)||['',''])[0x1]['toLowerCase']()]){
_0x8a585c=_0x348156['htmlPrefilter'](_0x8a585c);
try{
for(;
_0x90c6ce<_0x313f83;
_0x90c6ce++)_0xef0b6b=this[_0x90c6ce]||{

},0x1===_0xef0b6b['nodeType']&&(_0x348156['cleanData'](_0x2f2df7(_0xef0b6b,!0x1)),_0xef0b6b['innerHTML']=_0x8a585c);
_0xef0b6b=0x0;

}catch(_0x4afb7c){

}
}_0xef0b6b&&this['empty']()['append'](_0x8a585c);

},null,_0x449d65,arguments['length']);

},'replaceWith':function(){
var _0x3d2ab8=[];
return _0x4295ce(this,arguments,function(_0x3110c1){
var _0x503a97=this['parentNode'];
0x0>_0x348156['inArray'](this,_0x3d2ab8)&&(_0x348156['cleanData'](_0x2f2df7(this)),_0x503a97&&_0x503a97['replaceChild'](_0x3110c1,this));

},_0x3d2ab8);

}
});
_0x348156['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x34b714,_0x51d339){
_0x348156['fn'][_0x34b714]=function(_0x2dd2ef){
for(var _0x4b0a02=[],_0x3b7cbf=_0x348156(_0x2dd2ef),_0xeec43e=_0x3b7cbf['length']-0x1,_0x599232=0x0;
_0x599232<=_0xeec43e;
_0x599232++)_0x2dd2ef=_0x599232===_0xeec43e?this:this['clone'](!0x0),_0x348156(_0x3b7cbf[_0x599232])[_0x51d339](_0x2dd2ef),_0x1b70a7['apply'](_0x4b0a02,_0x2dd2ef['get']());
return this['pushStack'](_0x4b0a02);

};

});
var _0x47bb36=/^margin/,_0xda6025=RegExp('^('+_0x25a1ee+')(?!px)[a-z%]+$','i'),_0x466ef1=function(_0x45d884){
var _0x4ce230=_0x45d884['ownerDocument']['defaultView'];
return _0x4ce230&&_0x4ce230['opener']||(_0x4ce230=_0x16c4af),_0x4ce230['getComputedStyle'](_0x45d884);

},_0xd8202f=function(){
if(_0x134675){
_0x134675['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x134675['innerHTML']='';
_0x330915['appendChild'](_0x18aea5);
var _0x44431c=_0x16c4af['getComputedStyle'](_0x134675);
_0x26af99='1%'!==_0x44431c['top'];
_0xc682c4='2px'===_0x44431c['marginLeft'];
_0x35b54b='4px'===_0x44431c['width'];
_0x134675['style']['marginRight']='50%';
_0x4cc98e='4px'===_0x44431c['marginRight'];
_0x330915['removeChild'](_0x18aea5);
_0x134675=null;

}
},_0x26af99,_0x35b54b,_0x4cc98e,_0xc682c4,_0x18aea5=_0x1bf528['createElement']('div'),_0x134675=_0x1bf528['createElement']('div');
_0x134675['style']&&(_0x134675['style']['backgroundClip']='content-box',_0x134675['cloneNode'](!0x0)['style']['backgroundClip']='',_0x31ee8a['clearCloneStyle']='content-box'===_0x134675['style']['backgroundClip'],_0x18aea5['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x18aea5['appendChild'](_0x134675),_0x348156['extend'](_0x31ee8a,{
'pixelPosition':function(){
return _0xd8202f(),_0x26af99;

},'boxSizingReliable':function(){
return _0xd8202f(),_0x35b54b;

},'pixelMarginRight':function(){
return _0xd8202f(),_0x4cc98e;

},'reliableMarginLeft':function(){
return _0xd8202f(),_0xc682c4;

}
}));
!0x0;
var _0x1e56b0=/^(none|table(?!-c[ea]).+)/,_0xb91ed5=/^--/,_0x1247d6={
'position':'absolute','visibility':'hidden','display':'block'
},_0x15f39a={
'letterSpacing':'0','fontWeight':'400'
},_0x3fae10=['Webkit','Moz','ms'],_0x3155bf=_0x1bf528['createElement']('div')['style'];
_0x348156['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x461126,_0x50669b){
if(_0x50669b){
var _0x1de07c=_0x440738(_0x461126,'opacity');
return''===_0x1de07c?'1':_0x1de07c;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x6ae3e5,_0x32a4ec,_0x41f204,_0x51ad22){
if(_0x6ae3e5&&0x3!==_0x6ae3e5['nodeType']&&0x8!==_0x6ae3e5['nodeType']&&_0x6ae3e5['style']){
var _0x148790,_0x519d47,_0x3deed0,_0x16bc99=_0x348156['camelCase'](_0x32a4ec),_0x11b733=_0xb91ed5['test'](_0x32a4ec),_0x38b394=_0x6ae3e5['style'];
return _0x11b733||(_0x32a4ec=_0x126441(_0x16bc99)),_0x3deed0=_0x348156['cssHooks'][_0x32a4ec]||_0x348156['cssHooks'][_0x16bc99],void 0x0===_0x41f204?_0x3deed0&&'get'in _0x3deed0&&void 0x0!==(_0x148790=_0x3deed0['get'](_0x6ae3e5,!0x1,_0x51ad22))?_0x148790:_0x38b394[_0x32a4ec]:(_0x519d47=typeof _0x41f204,'string'===_0x519d47&&(_0x148790=_0x489949['exec'](_0x41f204))&&_0x148790[0x1]&&(_0x41f204=_0x166dee(_0x6ae3e5,_0x32a4ec,_0x148790),_0x519d47='number'),null!=_0x41f204&&_0x41f204===_0x41f204&&('number'===_0x519d47&&(_0x41f204+=_0x148790&&_0x148790[0x3]||(_0x348156['cssNumber'][_0x16bc99]?'':'px')),_0x31ee8a['clearCloneStyle']||''!==_0x41f204||0x0!==_0x32a4ec['indexOf']('background')||(_0x38b394[_0x32a4ec]='inherit'),_0x3deed0&&'set'in _0x3deed0&&void 0x0===(_0x41f204=_0x3deed0['set'](_0x6ae3e5,_0x41f204,_0x51ad22))||(_0x11b733?_0x38b394['setProperty'](_0x32a4ec,_0x41f204):_0x38b394[_0x32a4ec]=_0x41f204)),void 0x0);

}
},'css':function(_0x2d3537,_0x20e1e0,_0x202ecb,_0x3a42a3){
var _0x1a39af,_0x3fad6d,_0x2a5ec8,_0x206757=_0x348156['camelCase'](_0x20e1e0);
return _0xb91ed5['test'](_0x20e1e0)||(_0x20e1e0=_0x126441(_0x206757)),_0x2a5ec8=_0x348156['cssHooks'][_0x20e1e0]||_0x348156['cssHooks'][_0x206757],_0x2a5ec8&&'get'in _0x2a5ec8&&(_0x1a39af=_0x2a5ec8['get'](_0x2d3537,!0x0,_0x202ecb)),void 0x0===_0x1a39af&&(_0x1a39af=_0x440738(_0x2d3537,_0x20e1e0,_0x3a42a3)),'normal'===_0x1a39af&&_0x20e1e0 in _0x15f39a&&(_0x1a39af=_0x15f39a[_0x20e1e0]),''===_0x202ecb||_0x202ecb?(_0x3fad6d=parseFloat(_0x1a39af),!0x0===_0x202ecb||isFinite(_0x3fad6d)?_0x3fad6d||0x0:_0x1a39af):_0x1a39af;

}
});
_0x348156['each'](['height','width'],function(_0x15b23f,_0x38981d){
_0x348156['cssHooks'][_0x38981d]={
'get':function(_0x5c8813,_0x8a689a,_0x50998c){
if(_0x8a689a)return!_0x1e56b0['test'](_0x348156['css'](_0x5c8813,'display'))||_0x5c8813['getClientRects']()['length']&&_0x5c8813['getBoundingClientRect']()['width']?_0x356b52(_0x5c8813,_0x38981d,_0x50998c):_0x560723(_0x5c8813,_0x1247d6,function(){
return _0x356b52(_0x5c8813,_0x38981d,_0x50998c);

});

},'set':function(_0x325d2d,_0x2ca22e,_0x3fc99a){
var _0x18e376,_0x15a86e=_0x3fc99a&&_0x466ef1(_0x325d2d);
_0x3fc99a=_0x3fc99a&&_0x4b1d57(_0x325d2d,_0x38981d,_0x3fc99a,'border-box'===_0x348156['css'](_0x325d2d,'boxSizing',!0x1,_0x15a86e),_0x15a86e);
return _0x3fc99a&&(_0x18e376=_0x489949['exec'](_0x2ca22e))&&'px'!==(_0x18e376[0x3]||'px')&&(_0x325d2d['style'][_0x38981d]=_0x2ca22e,_0x2ca22e=_0x348156['css'](_0x325d2d,_0x38981d)),_0xc415ce(_0x325d2d,_0x2ca22e,_0x3fc99a);

}
};

});
_0x348156['cssHooks']['marginLeft']=_0xe4901f(_0x31ee8a['reliableMarginLeft'],function(_0x198b4b,_0x207b4b){
if(_0x207b4b)return(parseFloat(_0x440738(_0x198b4b,'marginLeft'))||_0x198b4b['getBoundingClientRect']()['left']-_0x560723(_0x198b4b,{
'marginLeft':0x0
},function(){
return _0x198b4b['getBoundingClientRect']()['left'];

}))+'px';

});
_0x348156['each']({
'margin':'','padding':'','border':'Width'
},function(_0x384083,_0x333bec){
_0x348156['cssHooks'][_0x384083+_0x333bec]={
'expand':function(_0xe62cd2){
var _0x162efe=0x0,_0x275b6f={

};
for(_0xe62cd2='string'==typeof _0xe62cd2?_0xe62cd2['split']('\x20'):[_0xe62cd2];
0x4>_0x162efe;
_0x162efe++)_0x275b6f[_0x384083+_0x21ec7a[_0x162efe]+_0x333bec]=_0xe62cd2[_0x162efe]||_0xe62cd2[_0x162efe-0x2]||_0xe62cd2[0x0];
return _0x275b6f;

}
};
_0x47bb36['test'](_0x384083)||(_0x348156['cssHooks'][_0x384083+_0x333bec]['set']=_0xc415ce);

});
_0x348156['fn']['extend']({
'css':function(_0x48899a,_0x1e2331){
return _0xcdc9(this,function(_0x1fee87,_0x51a1fb,_0x17c75a){
var _0x4806ab,_0x44a51c={

},_0x15e458=0x0;
if(Array['isArray'](_0x51a1fb)){
_0x17c75a=_0x466ef1(_0x1fee87);
for(_0x4806ab=_0x51a1fb['length'];
_0x15e458<_0x4806ab;
_0x15e458++)_0x44a51c[_0x51a1fb[_0x15e458]]=_0x348156['css'](_0x1fee87,_0x51a1fb[_0x15e458],!0x1,_0x17c75a);
return _0x44a51c;

}return void 0x0!==_0x17c75a?_0x348156['style'](_0x1fee87,_0x51a1fb,_0x17c75a):_0x348156['css'](_0x1fee87,_0x51a1fb);

},_0x48899a,_0x1e2331,0x1<arguments['length']);

}
});
_0x348156['Tween']=_0x59f5dd;
_0x59f5dd['prototype']={
'constructor':_0x59f5dd,'init':function(_0x4d95f8,_0xcca9df,_0x143f37,_0x479e27,_0x4835d7,_0x336064){
this['elem']=_0x4d95f8;
this['prop']=_0x143f37;
this['easing']=_0x4835d7||_0x348156['easing']['_default'];
this['options']=_0xcca9df;
this['start']=this['now']=this['cur']();
this['end']=_0x479e27;
this['unit']=_0x336064||(_0x348156['cssNumber'][_0x143f37]?'':'px');

},'cur':function(){
var _0x551cda=_0x59f5dd['propHooks'][this['prop']];
return _0x551cda&&_0x551cda['get']?_0x551cda['get'](this):_0x59f5dd['propHooks']['_default']['get'](this);

},'run':function(_0x92449e){
var _0x1545fe,_0x286105=_0x59f5dd['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1545fe=_0x348156['easing'][this['easing']](_0x92449e,this['options']['duration']*_0x92449e,0x0,0x1,this['options']['duration']):this['pos']=_0x1545fe=_0x92449e,this['now']=(this['end']-this['start'])*_0x1545fe+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x286105&&_0x286105['set']?_0x286105['set'](this):_0x59f5dd['propHooks']['_default']['set'](this),this;

}
};
_0x59f5dd['prototype']['init']['prototype']=_0x59f5dd['prototype'];
_0x59f5dd['propHooks']={
'_default':{
'get':function(_0x48e1e7){
var _0x3385fd;
return 0x1!==_0x48e1e7['elem']['nodeType']||null!=_0x48e1e7['elem'][_0x48e1e7['prop']]&&null==_0x48e1e7['elem']['style'][_0x48e1e7['prop']]?_0x48e1e7['elem'][_0x48e1e7['prop']]:(_0x3385fd=_0x348156['css'](_0x48e1e7['elem'],_0x48e1e7['prop'],''),_0x3385fd&&'auto'!==_0x3385fd?_0x3385fd:0x0);

},'set':function(_0x1241fa){
_0x348156['fx']['step'][_0x1241fa['prop']]?_0x348156['fx']['step'][_0x1241fa['prop']](_0x1241fa):0x1!==_0x1241fa['elem']['nodeType']||null==_0x1241fa['elem']['style'][_0x348156['cssProps'][_0x1241fa['prop']]]&&!_0x348156['cssHooks'][_0x1241fa['prop']]?_0x1241fa['elem'][_0x1241fa['prop']]=_0x1241fa['now']:_0x348156['style'](_0x1241fa['elem'],_0x1241fa['prop'],_0x1241fa['now']+_0x1241fa['unit']);

}
}
};
_0x59f5dd['propHooks']['scrollTop']=_0x59f5dd['propHooks']['scrollLeft']={
'set':function(_0x37592f){
_0x37592f['elem']['nodeType']&&_0x37592f['elem']['parentNode']&&(_0x37592f['elem'][_0x37592f['prop']]=_0x37592f['now']);

}
};
_0x348156['easing']={
'linear':function(_0x1d8d09){
return _0x1d8d09;

},'swing':function(_0x500ef5){
return 0.5-Math['cos'](_0x500ef5*Math['PI'])/0x2;

},'_default':'swing'
};
_0x348156['fx']=_0x59f5dd['prototype']['init'];
_0x348156['fx']['step']={

};
var _0x472cb8,_0x179e64,_0x178b21=/^(?:toggle|show|hide)$/,_0x5461a5=/queueHooks$/;
_0x348156['Animation']=_0x348156['extend'](_0x56c221,{
'tweeners':{
'*':[function(_0x3fdc1f,_0x1a629f){
var _0x328c07=this['createTween'](_0x3fdc1f,_0x1a629f);
return _0x166dee(_0x328c07['elem'],_0x3fdc1f,_0x489949['exec'](_0x1a629f),_0x328c07),_0x328c07;

}]
},'tweener':function(_0x316e49,_0xd49e8a){
_0x348156['isFunction'](_0x316e49)?(_0xd49e8a=_0x316e49,_0x316e49=['*']):_0x316e49=_0x316e49['match'](_0x6d95bc);
for(var _0x3d5012,_0x19e0ca=0x0,_0x9b33a3=_0x316e49['length'];
_0x19e0ca<_0x9b33a3;
_0x19e0ca++)_0x3d5012=_0x316e49[_0x19e0ca],_0x56c221['tweeners'][_0x3d5012]=_0x56c221['tweeners'][_0x3d5012]||[],_0x56c221['tweeners'][_0x3d5012]['unshift'](_0xd49e8a);

},'prefilters':[function(_0x12854a,_0x5c39de,_0x334ae){
var _0x2c960e,_0x4388c7,_0x40feaf,_0x4c1bcc,_0x5dc2c3,_0x348ce7,_0x295a84,_0x374dae,_0x1edb71='width'in _0x5c39de||'height'in _0x5c39de,_0x5b0f21=this,_0x194719={

},_0x534929=_0x12854a['style'],_0x436c2e=_0x12854a['nodeType']&&_0x496c75(_0x12854a),_0x2f953b=_0x85ea16['get'](_0x12854a,'fxshow');
_0x334ae['queue']||(_0x4c1bcc=_0x348156['_queueHooks'](_0x12854a,'fx'),null==_0x4c1bcc['unqueued']&&(_0x4c1bcc['unqueued']=0x0,_0x5dc2c3=_0x4c1bcc['empty']['fire'],_0x4c1bcc['empty']['fire']=function(){
_0x4c1bcc['unqueued']||_0x5dc2c3();

}),_0x4c1bcc['unqueued']++,_0x5b0f21['always'](function(){
_0x5b0f21['always'](function(){
_0x4c1bcc['unqueued']--;
_0x348156['queue'](_0x12854a,'fx')['length']||_0x4c1bcc['empty']['fire']();

});

}));
for(_0x2c960e in _0x5c39de)if(_0x4388c7=_0x5c39de[_0x2c960e],_0x178b21['test'](_0x4388c7)){
if(delete _0x5c39de[_0x2c960e],_0x40feaf=_0x40feaf||'toggle'===_0x4388c7,_0x4388c7===(_0x436c2e?'hide':'show')){
if('show'!==_0x4388c7||!_0x2f953b||void 0x0===_0x2f953b[_0x2c960e])continue;
_0x436c2e=!0x0;

}_0x194719[_0x2c960e]=_0x2f953b&&_0x2f953b[_0x2c960e]||_0x348156['style'](_0x12854a,_0x2c960e);

}if(_0x348ce7=!_0x348156['isEmptyObject'](_0x5c39de),_0x348ce7||!_0x348156['isEmptyObject'](_0x194719))for(_0x2c960e in(_0x1edb71&&0x1===_0x12854a['nodeType']&&(_0x334ae['overflow']=[_0x534929['overflow'],_0x534929['overflowX'],_0x534929['overflowY']],_0x295a84=_0x2f953b&&_0x2f953b['display'],null==_0x295a84&&(_0x295a84=_0x85ea16['get'](_0x12854a,'display')),_0x374dae=_0x348156['css'](_0x12854a,'display'),'none'===_0x374dae&&(_0x295a84?_0x374dae=_0x295a84:(_0x1baeb9([_0x12854a],!0x0),_0x295a84=_0x12854a['style']['display']||_0x295a84,_0x374dae=_0x348156['css'](_0x12854a,'display'),_0x1baeb9([_0x12854a]))),('inline'===_0x374dae||'inline-block'===_0x374dae&&null!=_0x295a84)&&'none'===_0x348156['css'](_0x12854a,'float')&&(_0x348ce7||(_0x5b0f21['done'](function(){
_0x534929['display']=_0x295a84;

}),null==_0x295a84&&(_0x374dae=_0x534929['display'],_0x295a84='none'===_0x374dae?'':_0x374dae)),_0x534929['display']='inline-block')),_0x334ae['overflow']&&(_0x534929['overflow']='hidden',_0x5b0f21['always'](function(){
_0x534929['overflow']=_0x334ae['overflow'][0x0];
_0x534929['overflowX']=_0x334ae['overflow'][0x1];
_0x534929['overflowY']=_0x334ae['overflow'][0x2];

})),_0x348ce7=!0x1,_0x194719))_0x348ce7||(_0x2f953b?'hidden'in _0x2f953b&&(_0x436c2e=_0x2f953b['hidden']):_0x2f953b=_0x85ea16['access'](_0x12854a,'fxshow',{
'display':_0x295a84
}),_0x40feaf&&(_0x2f953b['hidden']=!_0x436c2e),_0x436c2e&&_0x1baeb9([_0x12854a],!0x0),_0x5b0f21['done'](function(){
_0x436c2e||_0x1baeb9([_0x12854a]);
_0x85ea16['remove'](_0x12854a,'fxshow');
for(_0x2c960e in _0x194719)_0x348156['style'](_0x12854a,_0x2c960e,_0x194719[_0x2c960e]);

})),_0x348ce7=_0x39bc41(_0x436c2e?_0x2f953b[_0x2c960e]:0x0,_0x2c960e,_0x5b0f21),_0x2c960e in _0x2f953b||(_0x2f953b[_0x2c960e]=_0x348ce7['start'],_0x436c2e&&(_0x348ce7['end']=_0x348ce7['start'],_0x348ce7['start']=0x0));

}],'prefilter':function(_0x5cee90,_0x4f9841){
_0x4f9841?_0x56c221['prefilters']['unshift'](_0x5cee90):_0x56c221['prefilters']['push'](_0x5cee90);

}
});
_0x348156['speed']=function(_0x598c55,_0x122e80,_0x60f87){
var _0x91a259=_0x598c55&&'object'==typeof _0x598c55?_0x348156['extend']({

},_0x598c55):{
'complete':_0x60f87||!_0x60f87&&_0x122e80||_0x348156['isFunction'](_0x598c55)&&_0x598c55,'duration':_0x598c55,'easing':_0x60f87&&_0x122e80||_0x122e80&&!_0x348156['isFunction'](_0x122e80)&&_0x122e80
};
return _0x348156['fx']['off']?_0x91a259['duration']=0x0:'number'!=typeof _0x91a259['duration']&&(_0x91a259['duration']in _0x348156['fx']['speeds']?_0x91a259['duration']=_0x348156['fx']['speeds'][_0x91a259['duration']]:_0x91a259['duration']=_0x348156['fx']['speeds']['_default']),null!=_0x91a259['queue']&&!0x0!==_0x91a259['queue']||(_0x91a259['queue']='fx'),_0x91a259['old']=_0x91a259['complete'],_0x91a259['complete']=function(){
_0x348156['isFunction'](_0x91a259['old'])&&_0x91a259['old']['call'](this);
_0x91a259['queue']&&_0x348156['dequeue'](this,_0x91a259['queue']);

},_0x91a259;

};
_0x348156['fn']['extend']({
'fadeTo':function(_0x24a7d,_0x41e42d,_0x937c6b,_0x29d684){
return this['filter'](_0x496c75)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x41e42d
},_0x24a7d,_0x937c6b,_0x29d684);

},'animate':function(_0x47ddd5,_0x1be00b,_0x110762,_0x4ad1ea){
var _0x53b6ed=_0x348156['isEmptyObject'](_0x47ddd5),_0x341c35=_0x348156['speed'](_0x1be00b,_0x110762,_0x4ad1ea);
_0x1be00b=function(){
var _0x3d9cf8=_0x56c221(this,_0x348156['extend']({

},_0x47ddd5),_0x341c35);
(_0x53b6ed||_0x85ea16['get'](this,'finish'))&&_0x3d9cf8['stop'](!0x0);

};
return _0x1be00b['finish']=_0x1be00b,_0x53b6ed||!0x1===_0x341c35['queue']?this['each'](_0x1be00b):this['queue'](_0x341c35['queue'],_0x1be00b);

},'stop':function(_0x45155b,_0x3af865,_0x58b7d2){
var _0x5614e5=function(_0x1b477c){
var _0x1c9111=_0x1b477c['stop'];
delete _0x1b477c['stop'];
_0x1c9111(_0x58b7d2);

};
return'string'!=typeof _0x45155b&&(_0x58b7d2=_0x3af865,_0x3af865=_0x45155b,_0x45155b=void 0x0),_0x3af865&&!0x1!==_0x45155b&&this['queue'](_0x45155b||'fx',[]),this['each'](function(){
var _0x433690=!0x0,_0x375159=null!=_0x45155b&&_0x45155b+'queueHooks',_0xd874f8=_0x348156['timers'],_0x19114c=_0x85ea16['get'](this);
if(_0x375159)_0x19114c[_0x375159]&&_0x19114c[_0x375159]['stop']&&_0x5614e5(_0x19114c[_0x375159]);
else for(_0x375159 in _0x19114c)_0x19114c[_0x375159]&&_0x19114c[_0x375159]['stop']&&_0x5461a5['test'](_0x375159)&&_0x5614e5(_0x19114c[_0x375159]);
for(_0x375159=_0xd874f8['length'];
_0x375159--;
)_0xd874f8[_0x375159]['elem']!==this||null!=_0x45155b&&_0xd874f8[_0x375159]['queue']!==_0x45155b||(_0xd874f8[_0x375159]['anim']['stop'](_0x58b7d2),_0x433690=!0x1,_0xd874f8['splice'](_0x375159,0x1));
!_0x433690&&_0x58b7d2||_0x348156['dequeue'](this,_0x45155b);

});

},'finish':function(_0x11aa56){
return!0x1!==_0x11aa56&&(_0x11aa56=_0x11aa56||'fx'),this['each'](function(){
var _0x56c76b,_0x269b45=_0x85ea16['get'](this),_0x21e536=_0x269b45[_0x11aa56+'queue'];
_0x56c76b=_0x269b45[_0x11aa56+'queueHooks'];
var _0x27832c=_0x348156['timers'],_0x4287c6=_0x21e536?_0x21e536['length']:0x0;
_0x269b45['finish']=!0x0;
_0x348156['queue'](this,_0x11aa56,[]);
_0x56c76b&&_0x56c76b['stop']&&_0x56c76b['stop']['call'](this,!0x0);
for(_0x56c76b=_0x27832c['length'];
_0x56c76b--;
)_0x27832c[_0x56c76b]['elem']===this&&_0x27832c[_0x56c76b]['queue']===_0x11aa56&&(_0x27832c[_0x56c76b]['anim']['stop'](!0x0),_0x27832c['splice'](_0x56c76b,0x1));
for(_0x56c76b=0x0;
_0x56c76b<_0x4287c6;
_0x56c76b++)_0x21e536[_0x56c76b]&&_0x21e536[_0x56c76b]['finish']&&_0x21e536[_0x56c76b]['finish']['call'](this);
delete _0x269b45['finish'];

});

}
});
_0x348156['each'](['toggle','show','hide'],function(_0x3622e3,_0x2b6361){
var _0xa5dd2d=_0x348156['fn'][_0x2b6361];
_0x348156['fn'][_0x2b6361]=function(_0x23c581,_0xa54083,_0x307078){
return null==_0x23c581||'boolean'==typeof _0x23c581?_0xa5dd2d['apply'](this,arguments):this['animate'](_0x5a63db(_0x2b6361,!0x0),_0x23c581,_0xa54083,_0x307078);

};

});
_0x348156['each']({
'slideDown':_0x5a63db('show'),'slideUp':_0x5a63db('hide'),'slideToggle':_0x5a63db('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x34f0b4,_0x4ee006){
_0x348156['fn'][_0x34f0b4]=function(_0x2f5d3c,_0x238ba9,_0x210a81){
return this['animate'](_0x4ee006,_0x2f5d3c,_0x238ba9,_0x210a81);

};

});
_0x348156['timers']=[];
_0x348156['fx']['tick']=function(){
var _0x5c8d48,_0x29ad09=0x0,_0x8cc48a=_0x348156['timers'];
for(_0x472cb8=_0x348156['now']();
_0x29ad09<_0x8cc48a['length'];
_0x29ad09++)_0x5c8d48=_0x8cc48a[_0x29ad09],_0x5c8d48()||_0x8cc48a[_0x29ad09]!==_0x5c8d48||_0x8cc48a['splice'](_0x29ad09--,0x1);
_0x8cc48a['length']||_0x348156['fx']['stop']();
_0x472cb8=void 0x0;

};
_0x348156['fx']['timer']=function(_0x1f2946){
_0x348156['timers']['push'](_0x1f2946);
_0x348156['fx']['start']();

};
_0x348156['fx']['interval']=0xd;
_0x348156['fx']['start']=function(){
_0x179e64||(_0x179e64=!0x0,_0x5e2bc4());

};
_0x348156['fx']['stop']=function(){
_0x179e64=null;

};
_0x348156['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x348156['fn']['delay']=function(_0x2caacc,_0x28405d){
return _0x2caacc=_0x348156['fx']?_0x348156['fx']['speeds'][_0x2caacc]||_0x2caacc:_0x2caacc,_0x28405d=_0x28405d||'fx',this['queue'](_0x28405d,function(_0x4edd53,_0x3cd88b){
var _0x289cd8=_0x16c4af['setTimeout'](_0x4edd53,_0x2caacc);
_0x3cd88b['stop']=function(){
_0x16c4af['clearTimeout'](_0x289cd8);

};

});

};
var _0x28fc51=_0x1bf528['createElement']('input'),_0x543fc7=_0x1bf528['createElement']('select')['appendChild'](_0x1bf528['createElement']('option'));
_0x28fc51['type']='checkbox';
_0x31ee8a['checkOn']=''!==_0x28fc51['value'];
_0x31ee8a['optSelected']=_0x543fc7['selected'];
_0x28fc51=_0x1bf528['createElement']('input');
_0x28fc51['value']='t';
_0x28fc51['type']='radio';
_0x31ee8a['radioValue']='t'===_0x28fc51['value'];
var _0x454b43,_0x29d011=_0x348156['expr']['attrHandle'];
_0x348156['fn']['extend']({
'attr':function(_0x5fb385,_0x52a7a5){
return _0xcdc9(this,_0x348156['attr'],_0x5fb385,_0x52a7a5,0x1<arguments['length']);

},'removeAttr':function(_0x7377d8){
return this['each'](function(){
_0x348156['removeAttr'](this,_0x7377d8);

});

}
});
_0x348156['extend']({
'attr':function(_0x3cc04f,_0x429b0e,_0x24f315){
var _0x2e6c2b,_0x25ea18,_0xe40e4=_0x3cc04f['nodeType'];
if(0x3!==_0xe40e4&&0x8!==_0xe40e4&&0x2!==_0xe40e4)return'undefined'==typeof _0x3cc04f['getAttribute']?_0x348156['prop'](_0x3cc04f,_0x429b0e,_0x24f315):(0x1===_0xe40e4&&_0x348156['isXMLDoc'](_0x3cc04f)||(_0x25ea18=_0x348156['attrHooks'][_0x429b0e['toLowerCase']()]||(_0x348156['expr']['match']['bool']['test'](_0x429b0e)?_0x454b43:void 0x0)),void 0x0!==_0x24f315?null===_0x24f315?void _0x348156['removeAttr'](_0x3cc04f,_0x429b0e):_0x25ea18&&'set'in _0x25ea18&&void 0x0!==(_0x2e6c2b=_0x25ea18['set'](_0x3cc04f,_0x24f315,_0x429b0e))?_0x2e6c2b:(_0x3cc04f['setAttribute'](_0x429b0e,_0x24f315+''),_0x24f315):_0x25ea18&&'get'in _0x25ea18&&null!==(_0x2e6c2b=_0x25ea18['get'](_0x3cc04f,_0x429b0e))?_0x2e6c2b:(_0x2e6c2b=_0x348156['find']['attr'](_0x3cc04f,_0x429b0e),null==_0x2e6c2b?void 0x0:_0x2e6c2b));

},'attrHooks':{
'type':{
'set':function(_0x14a903,_0x29be41){
if(!_0x31ee8a['radioValue']&&'radio'===_0x29be41&&_0x145e7b(_0x14a903,'input')){
var _0xaf257d=_0x14a903['value'];
return _0x14a903['setAttribute']('type',_0x29be41),_0xaf257d&&(_0x14a903['value']=_0xaf257d),_0x29be41;

}
}
}
},'removeAttr':function(_0x2cea71,_0x42e3c5){
var _0x48062b,_0x3198c5=0x0,_0x35a785=_0x42e3c5&&_0x42e3c5['match'](_0x6d95bc);
if(_0x35a785&&0x1===_0x2cea71['nodeType'])for(;
_0x48062b=_0x35a785[_0x3198c5++];
)_0x2cea71['removeAttribute'](_0x48062b);

}
});
_0x454b43={
'set':function(_0x22c4bc,_0x4b5317,_0x7672ad){
return!0x1===_0x4b5317?_0x348156['removeAttr'](_0x22c4bc,_0x7672ad):_0x22c4bc['setAttribute'](_0x7672ad,_0x7672ad),_0x7672ad;

}
};
_0x348156['each'](_0x348156['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x44b229,_0x3f1a66){
var _0x455199=_0x29d011[_0x3f1a66]||_0x348156['find']['attr'];
_0x29d011[_0x3f1a66]=function(_0x36eae7,_0x25c5b9,_0x4027d6){
var _0x4c82d3,_0x568e85,_0x20172b=_0x25c5b9['toLowerCase']();
return _0x4027d6||(_0x568e85=_0x29d011[_0x20172b],_0x29d011[_0x20172b]=_0x4c82d3,_0x4c82d3=null!=_0x455199(_0x36eae7,_0x25c5b9,_0x4027d6)?_0x20172b:null,_0x29d011[_0x20172b]=_0x568e85),_0x4c82d3;

};

});
var _0x25330c=/^(?:input|select|textarea|button)$/i,_0x3fce75=/^(?:a|area)$/i;
_0x348156['fn']['extend']({
'prop':function(_0x325a9a,_0x4d5144){
return _0xcdc9(this,_0x348156['prop'],_0x325a9a,_0x4d5144,0x1<arguments['length']);

},'removeProp':function(_0x46048f){
return this['each'](function(){
delete this[_0x348156['propFix'][_0x46048f]||_0x46048f];

});

}
});
_0x348156['extend']({
'prop':function(_0x1e5b38,_0x339b9d,_0x1ca101){
var _0x4c7db6,_0x35e02d,_0x33cdbf=_0x1e5b38['nodeType'];
if(0x3!==_0x33cdbf&&0x8!==_0x33cdbf&&0x2!==_0x33cdbf)return 0x1===_0x33cdbf&&_0x348156['isXMLDoc'](_0x1e5b38)||(_0x339b9d=_0x348156['propFix'][_0x339b9d]||_0x339b9d,_0x35e02d=_0x348156['propHooks'][_0x339b9d]),void 0x0!==_0x1ca101?_0x35e02d&&'set'in _0x35e02d&&void 0x0!==(_0x4c7db6=_0x35e02d['set'](_0x1e5b38,_0x1ca101,_0x339b9d))?_0x4c7db6:_0x1e5b38[_0x339b9d]=_0x1ca101:_0x35e02d&&'get'in _0x35e02d&&null!==(_0x4c7db6=_0x35e02d['get'](_0x1e5b38,_0x339b9d))?_0x4c7db6:_0x1e5b38[_0x339b9d];

},'propHooks':{
'tabIndex':{
'get':function(_0x163f0c){
var _0xfd5a4d=_0x348156['find']['attr'](_0x163f0c,'tabindex');
return _0xfd5a4d?parseInt(_0xfd5a4d,0xa):_0x25330c['test'](_0x163f0c['nodeName'])||_0x3fce75['test'](_0x163f0c['nodeName'])&&_0x163f0c['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x31ee8a['optSelected']||(_0x348156['propHooks']['selected']={
'get':function(_0x35f057){
_0x35f057=_0x35f057['parentNode'];
return _0x35f057&&_0x35f057['parentNode']&&_0x35f057['parentNode']['selectedIndex'],null;

},'set':function(_0x1d232f){
_0x1d232f=_0x1d232f['parentNode'];
_0x1d232f&&(_0x1d232f['selectedIndex'],_0x1d232f['parentNode']&&_0x1d232f['parentNode']['selectedIndex']);

}
});
_0x348156['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x348156['propFix'][this['toLowerCase']()]=this;

});
_0x348156['fn']['extend']({
'addClass':function(_0x367d68){
var _0x7d089e,_0x1dff90,_0x4f5966,_0x5815b6,_0x22acdf,_0x5b47e3,_0x53b568=0x0;
if(_0x348156['isFunction'](_0x367d68))return this['each'](function(_0x58574e){
_0x348156(this)['addClass'](_0x367d68['call'](this,_0x58574e,_0x19ed17(this)));

});
if('string'==typeof _0x367d68&&_0x367d68)for(_0x7d089e=_0x367d68['match'](_0x6d95bc)||[];
_0x1dff90=this[_0x53b568++];
)if(_0x5815b6=_0x19ed17(_0x1dff90),_0x4f5966=0x1===_0x1dff90['nodeType']&&'\x20'+_0x2dab35(_0x5815b6)+'\x20'){
for(_0x5b47e3=0x0;
_0x22acdf=_0x7d089e[_0x5b47e3++];
)0x0>_0x4f5966['indexOf']('\x20'+_0x22acdf+'\x20')&&(_0x4f5966+=_0x22acdf+'\x20');
_0x4f5966=_0x2dab35(_0x4f5966);
_0x5815b6!==_0x4f5966&&_0x1dff90['setAttribute']('class',_0x4f5966);

}return this;

},'removeClass':function(_0x2ec939){
var _0x3c9cc1,_0x519bca,_0x1df5cf,_0x542862,_0x47f370,_0x1f7091,_0x4d719f=0x0;
if(_0x348156['isFunction'](_0x2ec939))return this['each'](function(_0x1b72e2){
_0x348156(this)['removeClass'](_0x2ec939['call'](this,_0x1b72e2,_0x19ed17(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x2ec939&&_0x2ec939)for(_0x3c9cc1=_0x2ec939['match'](_0x6d95bc)||[];
_0x519bca=this[_0x4d719f++];
)if(_0x542862=_0x19ed17(_0x519bca),_0x1df5cf=0x1===_0x519bca['nodeType']&&'\x20'+_0x2dab35(_0x542862)+'\x20'){
for(_0x1f7091=0x0;
_0x47f370=_0x3c9cc1[_0x1f7091++];
)for(;
-0x1<_0x1df5cf['indexOf']('\x20'+_0x47f370+'\x20');
)_0x1df5cf=_0x1df5cf['replace']('\x20'+_0x47f370+'\x20','\x20');
_0x1df5cf=_0x2dab35(_0x1df5cf);
_0x542862!==_0x1df5cf&&_0x519bca['setAttribute']('class',_0x1df5cf);

}return this;

},'toggleClass':function(_0x331575,_0x513bf5){
var _0x2b0bd4=typeof _0x331575;
return'boolean'==typeof _0x513bf5&&'string'===_0x2b0bd4?_0x513bf5?this['addClass'](_0x331575):this['removeClass'](_0x331575):_0x348156['isFunction'](_0x331575)?this['each'](function(_0x237cef){
_0x348156(this)['toggleClass'](_0x331575['call'](this,_0x237cef,_0x19ed17(this),_0x513bf5),_0x513bf5);

}):this['each'](function(){
var _0x500641,_0x2349cc,_0x117c97,_0xe8916c;
if('string'===_0x2b0bd4){
_0x2349cc=0x0;
_0x117c97=_0x348156(this);
for(_0xe8916c=_0x331575['match'](_0x6d95bc)||[];
_0x500641=_0xe8916c[_0x2349cc++];
)_0x117c97['hasClass'](_0x500641)?_0x117c97['removeClass'](_0x500641):_0x117c97['addClass'](_0x500641);

}else void 0x0!==_0x331575&&'boolean'!==_0x2b0bd4||(_0x500641=_0x19ed17(this),_0x500641&&_0x85ea16['set'](this,'__className__',_0x500641),this['setAttribute']&&this['setAttribute']('class',_0x500641||!0x1===_0x331575?'':_0x85ea16['get'](this,'__className__')||''));

});

},'hasClass':function(_0x3968bc){
var _0x218b4b,_0x44e90b=0x0;
for(_0x3968bc='\x20'+_0x3968bc+'\x20';
_0x218b4b=this[_0x44e90b++];
)if(0x1===_0x218b4b['nodeType']&&-0x1<('\x20'+_0x2dab35(_0x19ed17(_0x218b4b))+'\x20')['indexOf'](_0x3968bc))return!0x0;
return!0x1;

}
});
var _0x14c378=/\r/g;
_0x348156['fn']['extend']({
'val':function(_0x2eaad7){
var _0x351c44,_0x4b29aa,_0xc9498,_0x54c6d9=this[0x0];
if(arguments['length'])return _0xc9498=_0x348156['isFunction'](_0x2eaad7),this['each'](function(_0x42d8af){
var _0x439bb2;
0x1===this['nodeType']&&(_0x439bb2=_0xc9498?_0x2eaad7['call'](this,_0x42d8af,_0x348156(this)['val']()):_0x2eaad7,null==_0x439bb2?_0x439bb2='':'number'==typeof _0x439bb2?_0x439bb2+='':Array['isArray'](_0x439bb2)&&(_0x439bb2=_0x348156['map'](_0x439bb2,function(_0x312ccb){
return null==_0x312ccb?'':_0x312ccb+'';

})),_0x351c44=_0x348156['valHooks'][this['type']]||_0x348156['valHooks'][this['nodeName']['toLowerCase']()],_0x351c44&&'set'in _0x351c44&&void 0x0!==_0x351c44['set'](this,_0x439bb2,'value')||(this['value']=_0x439bb2));

});
if(_0x54c6d9)return _0x351c44=_0x348156['valHooks'][_0x54c6d9['type']]||_0x348156['valHooks'][_0x54c6d9['nodeName']['toLowerCase']()],_0x351c44&&'get'in _0x351c44&&void 0x0!==(_0x4b29aa=_0x351c44['get'](_0x54c6d9,'value'))?_0x4b29aa:(_0x4b29aa=_0x54c6d9['value'],'string'==typeof _0x4b29aa?_0x4b29aa['replace'](_0x14c378,''):null==_0x4b29aa?'':_0x4b29aa);

}
});
_0x348156['extend']({
'valHooks':{
'option':{
'get':function(_0x5d6b66){
var _0xb8159c=_0x348156['find']['attr'](_0x5d6b66,'value');
return null!=_0xb8159c?_0xb8159c:_0x2dab35(_0x348156['text'](_0x5d6b66));

}
},'select':{
'get':function(_0x236edc){
var _0x1a1661,_0x5e182c,_0x1a35bc=_0x236edc['options'],_0x21787b=_0x236edc['selectedIndex'],_0x2a80f8='select-one'===_0x236edc['type'],_0x3ae0e8=_0x2a80f8?null:[],_0xae6c85=_0x2a80f8?_0x21787b+0x1:_0x1a35bc['length'];
for(_0x5e182c=0x0>_0x21787b?_0xae6c85:_0x2a80f8?_0x21787b:0x0;
_0x5e182c<_0xae6c85;
_0x5e182c++)if(_0x1a1661=_0x1a35bc[_0x5e182c],(_0x1a1661['selected']||_0x5e182c===_0x21787b)&&!_0x1a1661['disabled']&&(!_0x1a1661['parentNode']['disabled']||!_0x145e7b(_0x1a1661['parentNode'],'optgroup'))){
if(_0x236edc=_0x348156(_0x1a1661)['val'](),_0x2a80f8)return _0x236edc;
_0x3ae0e8['push'](_0x236edc);

}return _0x3ae0e8;

},'set':function(_0x2d6966,_0x32bb26){
for(var _0x422f82,_0x3b9d43,_0x26ccad=_0x2d6966['options'],_0x5439c9=_0x348156['makeArray'](_0x32bb26),_0x3e54f2=_0x26ccad['length'];
_0x3e54f2--;
)_0x3b9d43=_0x26ccad[_0x3e54f2],(_0x3b9d43['selected']=-0x1<_0x348156['inArray'](_0x348156['valHooks']['option']['get'](_0x3b9d43),_0x5439c9))&&(_0x422f82=!0x0);
return _0x422f82||(_0x2d6966['selectedIndex']=-0x1),_0x5439c9;

}
}
}
});
_0x348156['each'](['radio','checkbox'],function(){
_0x348156['valHooks'][this]={
'set':function(_0x10ca00,_0x5f1960){
if(Array['isArray'](_0x5f1960))return _0x10ca00['checked']=-0x1<_0x348156['inArray'](_0x348156(_0x10ca00)['val'](),_0x5f1960);

}
};
_0x31ee8a['checkOn']||(_0x348156['valHooks'][this]['get']=function(_0x300182){
return null===_0x300182['getAttribute']('value')?'on':_0x300182['value'];

});

});
var _0x483727=/^(?:focusinfocus|focusoutblur)$/;
_0x348156['extend'](_0x348156['event'],{
'trigger':function(_0x2bed1d,_0x1b32a8,_0x16eff6,_0x44432f){
var _0x58548c,_0x34a13b,_0x5431c0,_0x2bd3a0,_0x1b9fe5,_0x3f2c90,_0x2b33b6,_0x14ab6f=[_0x16eff6||_0x1bf528],_0x51a282=_0x12a45a['call'](_0x2bed1d,'type')?_0x2bed1d['type']:_0x2bed1d;
_0x58548c=_0x12a45a['call'](_0x2bed1d,'namespace')?_0x2bed1d['namespace']['split']('.'):[];
if(_0x34a13b=_0x5431c0=_0x16eff6=_0x16eff6||_0x1bf528,0x3!==_0x16eff6['nodeType']&&0x8!==_0x16eff6['nodeType']&&!_0x483727['test'](_0x51a282+_0x348156['event']['triggered'])&&(-0x1<_0x51a282['indexOf']('.')&&(_0x58548c=_0x51a282['split']('.'),_0x51a282=_0x58548c['shift'](),_0x58548c['sort']()),_0x1b9fe5=0x0>_0x51a282['indexOf'](':')&&'on'+_0x51a282,_0x2bed1d=_0x2bed1d[_0x348156['expando']]?_0x2bed1d:new _0x348156['Event'](_0x51a282,'object'==typeof _0x2bed1d&&_0x2bed1d),_0x2bed1d['isTrigger']=_0x44432f?0x2:0x3,_0x2bed1d['namespace']=_0x58548c['join']('.'),_0x2bed1d['rnamespace']=_0x2bed1d['namespace']?RegExp('(^|\x5c.)'+_0x58548c['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x2bed1d['result']=void 0x0,_0x2bed1d['target']||(_0x2bed1d['target']=_0x16eff6),_0x1b32a8=null==_0x1b32a8?[_0x2bed1d]:_0x348156['makeArray'](_0x1b32a8,[_0x2bed1d]),_0x2b33b6=_0x348156['event']['special'][_0x51a282]||{

},_0x44432f||!_0x2b33b6['trigger']||!0x1!==_0x2b33b6['trigger']['apply'](_0x16eff6,_0x1b32a8))){
if(!_0x44432f&&!_0x2b33b6['noBubble']&&!_0x348156['isWindow'](_0x16eff6)){
_0x2bd3a0=_0x2b33b6['delegateType']||_0x51a282;
for(_0x483727['test'](_0x2bd3a0+_0x51a282)||(_0x34a13b=_0x34a13b['parentNode']);
_0x34a13b;
_0x34a13b=_0x34a13b['parentNode'])_0x14ab6f['push'](_0x34a13b),_0x5431c0=_0x34a13b;
_0x5431c0===(_0x16eff6['ownerDocument']||_0x1bf528)&&_0x14ab6f['push'](_0x5431c0['defaultView']||_0x5431c0['parentWindow']||_0x16c4af);

}for(_0x58548c=0x0;
(_0x34a13b=_0x14ab6f[_0x58548c++])&&!_0x2bed1d['isPropagationStopped']();
)_0x2bed1d['type']=0x1<_0x58548c?_0x2bd3a0:_0x2b33b6['bindType']||_0x51a282,(_0x3f2c90=(_0x85ea16['get'](_0x34a13b,'events')||{

})[_0x2bed1d['type']]&&_0x85ea16['get'](_0x34a13b,'handle'))&&_0x3f2c90['apply'](_0x34a13b,_0x1b32a8),(_0x3f2c90=_0x1b9fe5&&_0x34a13b[_0x1b9fe5])&&_0x3f2c90['apply']&&_0x186a94(_0x34a13b)&&(_0x2bed1d['result']=_0x3f2c90['apply'](_0x34a13b,_0x1b32a8),!0x1===_0x2bed1d['result']&&_0x2bed1d['preventDefault']());
return _0x2bed1d['type']=_0x51a282,_0x44432f||_0x2bed1d['isDefaultPrevented']()||_0x2b33b6['_default']&&!0x1!==_0x2b33b6['_default']['apply'](_0x14ab6f['pop'](),_0x1b32a8)||!_0x186a94(_0x16eff6)||_0x1b9fe5&&_0x348156['isFunction'](_0x16eff6[_0x51a282])&&!_0x348156['isWindow'](_0x16eff6)&&(_0x5431c0=_0x16eff6[_0x1b9fe5],_0x5431c0&&(_0x16eff6[_0x1b9fe5]=null),_0x348156['event']['triggered']=_0x51a282,_0x16eff6[_0x51a282](),_0x348156['event']['triggered']=void 0x0,_0x5431c0&&(_0x16eff6[_0x1b9fe5]=_0x5431c0)),_0x2bed1d['result'];

}
},'simulate':function(_0x1fa1cb,_0x3c721a,_0x2964e6){
_0x1fa1cb=_0x348156['extend'](new _0x348156['Event'](),_0x2964e6,{
'type':_0x1fa1cb,'isSimulated':!0x0
});
_0x348156['event']['trigger'](_0x1fa1cb,null,_0x3c721a);

}
});
_0x348156['fn']['extend']({
'trigger':function(_0x1fc7fb,_0x5eeea6){
return this['each'](function(){
_0x348156['event']['trigger'](_0x1fc7fb,_0x5eeea6,this);

});

},'triggerHandler':function(_0x3690ba,_0x33dfc4){
var _0x12938f=this[0x0];
if(_0x12938f)return _0x348156['event']['trigger'](_0x3690ba,_0x33dfc4,_0x12938f,!0x0);

}
});
_0x348156['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x12d322,_0x2fef2d){
_0x348156['fn'][_0x2fef2d]=function(_0x2c36cd,_0x599eb0){
return 0x0<arguments['length']?this['on'](_0x2fef2d,null,_0x2c36cd,_0x599eb0):this['trigger'](_0x2fef2d);

};

});
_0x348156['fn']['extend']({
'hover':function(_0x389c1d,_0x33b8c8){
return this['mouseenter'](_0x389c1d)['mouseleave'](_0x33b8c8||_0x389c1d);

}
});
_0x31ee8a['focusin']='onfocusin'in _0x16c4af;
_0x31ee8a['focusin']||_0x348156['each']({
'focus':'focusin','blur':'focusout'
},function(_0x284784,_0x5788fa){
var _0x527d11=function(_0x355ed9){
_0x348156['event']['simulate'](_0x5788fa,_0x355ed9['target'],_0x348156['event']['fix'](_0x355ed9));

};
_0x348156['event']['special'][_0x5788fa]={
'setup':function(){
var _0x1284df=this['ownerDocument']||this,_0x5d00d5=_0x85ea16['access'](_0x1284df,_0x5788fa);
_0x5d00d5||_0x1284df['addEventListener'](_0x284784,_0x527d11,!0x0);
_0x85ea16['access'](_0x1284df,_0x5788fa,(_0x5d00d5||0x0)+0x1);

},'teardown':function(){
var _0x590f87=this['ownerDocument']||this,_0x744264=_0x85ea16['access'](_0x590f87,_0x5788fa)-0x1;
_0x744264?_0x85ea16['access'](_0x590f87,_0x5788fa,_0x744264):(_0x590f87['removeEventListener'](_0x284784,_0x527d11,!0x0),_0x85ea16['remove'](_0x590f87,_0x5788fa));

}
};

});
var _0x4cb7cc=_0x16c4af['location'],_0x195f1e=_0x348156['now'](),_0x2b639d=/\?/;
_0x348156['parseXML']=function(_0x105833){
var _0x3aa023;
if(!_0x105833||'string'!=typeof _0x105833)return null;
try{
_0x3aa023=new _0x16c4af['DOMParser']()['parseFromString'](_0x105833,'text/xml');

}catch(_0x445e84){
_0x3aa023=void 0x0;

}return _0x3aa023&&!_0x3aa023['getElementsByTagName']('parsererror')['length']||_0x348156['error']('Invalid\x20XML:\x20'+_0x105833),_0x3aa023;

};
var _0x1dea06=/\[\]$/,_0x4a8f05=/\r?\n/g,_0x353a2a=/^(?:submit|button|image|reset|file)$/i,_0x5e983f=/^(?:input|select|textarea|keygen)/i;
_0x348156['param']=function(_0x4373c2,_0x5f0b5a){
var _0x6181a1,_0x42ab38=[],_0x41537e=function(_0x4b927b,_0x2f2de5){
var _0xd6a192=_0x348156['isFunction'](_0x2f2de5)?_0x2f2de5():_0x2f2de5;
_0x42ab38[_0x42ab38['length']]=encodeURIComponent(_0x4b927b)+'='+encodeURIComponent(null==_0xd6a192?'':_0xd6a192);

};
if(Array['isArray'](_0x4373c2)||_0x4373c2['jquery']&&!_0x348156['isPlainObject'](_0x4373c2))_0x348156['each'](_0x4373c2,function(){
_0x41537e(this['name'],this['value']);

});
else for(_0x6181a1 in _0x4373c2)_0x1fe51b(_0x6181a1,_0x4373c2[_0x6181a1],_0x5f0b5a,_0x41537e);
return _0x42ab38['join']('&');

};
_0x348156['fn']['extend']({
'serialize':function(){
return _0x348156['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x481d15=_0x348156['prop'](this,'elements');
return _0x481d15?_0x348156['makeArray'](_0x481d15):this;

})['filter'](function(){
var _0x4191c2=this['type'];
return this['name']&&!_0x348156(this)['is'](':disabled')&&_0x5e983f['test'](this['nodeName'])&&!_0x353a2a['test'](_0x4191c2)&&(this['checked']||!_0x40e9e5['test'](_0x4191c2));

})['map'](function(_0x525351,_0x51818c){
var _0x4542a5=_0x348156(this)['val']();
return null==_0x4542a5?null:Array['isArray'](_0x4542a5)?_0x348156['map'](_0x4542a5,function(_0x285bfe){
return{
'name':_0x51818c['name'],'value':_0x285bfe['replace'](_0x4a8f05,'\x0d\x0a')
};

}):{
'name':_0x51818c['name'],'value':_0x4542a5['replace'](_0x4a8f05,'\x0d\x0a')
};

})['get']();

}
});
var _0x54ddbe=/%20/g,_0x5737db=/#.*$/,_0x34f929=/([?&])_=[^&]*/,_0x565199=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x3960ff=/^(?:GET|HEAD)$/,_0x4621bb=/^\/\//,_0x31858c={

},_0x5a9f19={

},_0x167166='*/'['concat']('*'),_0x254d7d=_0x1bf528['createElement']('a');
_0x254d7d['href']=_0x4cb7cc['href'];
_0x348156['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x4cb7cc['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x4cb7cc['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x167166,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x348156['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x5420d6,_0x132e4a){
return _0x132e4a?_0x2f8df4(_0x2f8df4(_0x5420d6,_0x348156['ajaxSettings']),_0x132e4a):_0x2f8df4(_0x348156['ajaxSettings'],_0x5420d6);

},'ajaxPrefilter':_0x32486a(_0x31858c),'ajaxTransport':_0x32486a(_0x5a9f19),'ajax':function(_0x34bbe1,_0xcd9f57){
function _0x3083c5(_0x4d83a8,_0x40d5f8,_0x4c192a,_0x276cd5){
var _0x4538c6,_0x263464,_0x29257b,_0x24bc2c,_0x7c632=_0x40d5f8;
if(!_0x174760){
_0x174760=!0x0;
_0x491f61&&_0x16c4af['clearTimeout'](_0x491f61);
_0x26272a=void 0x0;
_0x1ccaba=_0x276cd5||'';
_0x41e0ee['readyState']=0x0<_0x4d83a8?0x4:0x0;
_0x276cd5=0xc8<=_0x4d83a8&&0x12c>_0x4d83a8||0x130===_0x4d83a8;
if(_0x4c192a){
_0x29257b=_0x232e30;
for(var _0x40b4dc=_0x41e0ee,_0x533300,_0x1d708e,_0x3b2efc,_0x3b2017,_0x542928=_0x29257b['contents'],_0x5e9334=_0x29257b['dataTypes'];
'*'===_0x5e9334[0x0];
)_0x5e9334['shift'](),void 0x0===_0x533300&&(_0x533300=_0x29257b['mimeType']||_0x40b4dc['getResponseHeader']('Content-Type'));
if(_0x533300)for(_0x1d708e in _0x542928)if(_0x542928[_0x1d708e]&&_0x542928[_0x1d708e]['test'](_0x533300)){
_0x5e9334['unshift'](_0x1d708e);
break;

}if(_0x5e9334[0x0]in _0x4c192a)_0x3b2efc=_0x5e9334[0x0];
else{
for(_0x1d708e in _0x4c192a){
if(!_0x5e9334[0x0]||_0x29257b['converters'][_0x1d708e+'\x20'+_0x5e9334[0x0]]){
_0x3b2efc=_0x1d708e;
break;

}_0x3b2017||(_0x3b2017=_0x1d708e);

}_0x3b2efc=_0x3b2efc||_0x3b2017;

}_0x29257b=_0x4c192a=_0x3b2efc?(_0x3b2efc!==_0x5e9334[0x0]&&_0x5e9334['unshift'](_0x3b2efc),_0x4c192a[_0x3b2efc]):void 0x0;

}var _0x3d05ca;
_0x14d387:{
_0x4c192a=_0x232e30;
_0x533300=_0x29257b;
_0x1d708e=_0x41e0ee;
_0x3b2efc=_0x276cd5;
var _0x544b04,_0x3642bc,_0x4fbe29;
_0x29257b={

};
_0x40b4dc=_0x4c192a['dataTypes']['slice']();
if(_0x40b4dc[0x1])for(_0x544b04 in _0x4c192a['converters'])_0x29257b[_0x544b04['toLowerCase']()]=_0x4c192a['converters'][_0x544b04];
for(_0x3b2017=_0x40b4dc['shift']();
_0x3b2017;
)if(_0x4c192a['responseFields'][_0x3b2017]&&(_0x1d708e[_0x4c192a['responseFields'][_0x3b2017]]=_0x533300),!_0x4fbe29&&_0x3b2efc&&_0x4c192a['dataFilter']&&(_0x533300=_0x4c192a['dataFilter'](_0x533300,_0x4c192a['dataType'])),_0x4fbe29=_0x3b2017,_0x3b2017=_0x40b4dc['shift']())if('*'===_0x3b2017)_0x3b2017=_0x4fbe29;
else if('*'!==_0x4fbe29&&_0x4fbe29!==_0x3b2017){
if(_0x544b04=_0x29257b[_0x4fbe29+'\x20'+_0x3b2017]||_0x29257b['*\x20'+_0x3b2017],!_0x544b04)for(_0x3d05ca in _0x29257b)if(_0x3642bc=_0x3d05ca['split']('\x20'),_0x3642bc[0x1]===_0x3b2017&&(_0x544b04=_0x29257b[_0x4fbe29+'\x20'+_0x3642bc[0x0]]||_0x29257b['*\x20'+_0x3642bc[0x0]])){
!0x0===_0x544b04?_0x544b04=_0x29257b[_0x3d05ca]:!0x0!==_0x29257b[_0x3d05ca]&&(_0x3b2017=_0x3642bc[0x0],_0x40b4dc['unshift'](_0x3642bc[0x1]));
break;

}if(!0x0!==_0x544b04)if(_0x544b04&&_0x4c192a['throws'])_0x533300=_0x544b04(_0x533300);
else try{
_0x533300=_0x544b04(_0x533300);

}catch(_0x106097){
_0x3d05ca={
'state':'parsererror','error':_0x544b04?_0x106097:'No\x20conversion\x20from\x20'+_0x4fbe29+'\x20to\x20'+_0x3b2017
};
break _0x14d387;

}
}_0x3d05ca={
'state':'success','data':_0x533300
};

}_0x29257b=_0x3d05ca;
_0x276cd5?(_0x232e30['ifModified']&&(_0x24bc2c=_0x41e0ee['getResponseHeader']('Last-Modified'),_0x24bc2c&&(_0x348156['lastModified'][_0x14a15c]=_0x24bc2c),_0x24bc2c=_0x41e0ee['getResponseHeader']('etag'),_0x24bc2c&&(_0x348156['etag'][_0x14a15c]=_0x24bc2c)),0xcc===_0x4d83a8||'HEAD'===_0x232e30['type']?_0x7c632='nocontent':0x130===_0x4d83a8?_0x7c632='notmodified':(_0x7c632=_0x29257b['state'],_0x4538c6=_0x29257b['data'],_0x263464=_0x29257b['error'],_0x276cd5=!_0x263464)):(_0x263464=_0x7c632,!_0x4d83a8&&_0x7c632||(_0x7c632='error',0x0>_0x4d83a8&&(_0x4d83a8=0x0)));
_0x41e0ee['status']=_0x4d83a8;
_0x41e0ee['statusText']=(_0x40d5f8||_0x7c632)+'';
_0x276cd5?_0x5e8008['resolveWith'](_0xdd76ab,[_0x4538c6,_0x7c632,_0x41e0ee]):_0x5e8008['rejectWith'](_0xdd76ab,[_0x41e0ee,_0x7c632,_0x263464]);
_0x41e0ee['statusCode'](_0x5dd30b);
_0x5dd30b=void 0x0;
_0x1dbf41&&_0x1eb186['trigger'](_0x276cd5?'ajaxSuccess':'ajaxError',[_0x41e0ee,_0x232e30,_0x276cd5?_0x4538c6:_0x263464]);
_0x44a419['fireWith'](_0xdd76ab,[_0x41e0ee,_0x7c632]);
_0x1dbf41&&(_0x1eb186['trigger']('ajaxComplete',[_0x41e0ee,_0x232e30]),--_0x348156['active']||_0x348156['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x34bbe1&&(_0xcd9f57=_0x34bbe1,_0x34bbe1=void 0x0);
_0xcd9f57=_0xcd9f57||{

};
var _0x26272a,_0x14a15c,_0x1ccaba,_0x29cfb4,_0x491f61,_0x3bb126,_0x174760,_0x1dbf41,_0x260814,_0x2d7d1c,_0x232e30=_0x348156['ajaxSetup']({

},_0xcd9f57),_0xdd76ab=_0x232e30['context']||_0x232e30,_0x1eb186=_0x232e30['context']&&(_0xdd76ab['nodeType']||_0xdd76ab['jquery'])?_0x348156(_0xdd76ab):_0x348156['event'],_0x5e8008=_0x348156['Deferred'](),_0x44a419=_0x348156['Callbacks']('once\x20memory'),_0x5dd30b=_0x232e30['statusCode']||{

},_0xa30929={

},_0x34b1bf={

},_0x11de19='canceled',_0x41e0ee={
'readyState':0x0,'getResponseHeader':function(_0x490412){
var _0x136387;
if(_0x174760){
if(!_0x29cfb4)for(_0x29cfb4={

};
_0x136387=_0x565199['exec'](_0x1ccaba);
)_0x29cfb4[_0x136387[0x1]['toLowerCase']()]=_0x136387[0x2];
_0x136387=_0x29cfb4[_0x490412['toLowerCase']()];

}return null==_0x136387?null:_0x136387;

},'getAllResponseHeaders':function(){
return _0x174760?_0x1ccaba:null;

},'setRequestHeader':function(_0x639be9,_0x4b08f3){
return null==_0x174760&&(_0x639be9=_0x34b1bf[_0x639be9['toLowerCase']()]=_0x34b1bf[_0x639be9['toLowerCase']()]||_0x639be9,_0xa30929[_0x639be9]=_0x4b08f3),this;

},'overrideMimeType':function(_0x3e092e){
return null==_0x174760&&(_0x232e30['mimeType']=_0x3e092e),this;

},'statusCode':function(_0x96aa16){
var _0x2e7561;
if(_0x96aa16)if(_0x174760)_0x41e0ee['always'](_0x96aa16[_0x41e0ee['status']]);
else for(_0x2e7561 in _0x96aa16)_0x5dd30b[_0x2e7561]=[_0x5dd30b[_0x2e7561],_0x96aa16[_0x2e7561]];
return this;

},'abort':function(_0x2f6336){
_0x2f6336=_0x2f6336||_0x11de19;
return _0x26272a&&_0x26272a['abort'](_0x2f6336),_0x3083c5(0x0,_0x2f6336),this;

}
};
if(_0x5e8008['promise'](_0x41e0ee),_0x232e30['url']=((_0x34bbe1||_0x232e30['url']||_0x4cb7cc['href'])+'')['replace'](_0x4621bb,_0x4cb7cc['protocol']+'//'),_0x232e30['type']=_0xcd9f57['method']||_0xcd9f57['type']||_0x232e30['method']||_0x232e30['type'],_0x232e30['dataTypes']=(_0x232e30['dataType']||'*')['toLowerCase']()['match'](_0x6d95bc)||[''],null==_0x232e30['crossDomain']){
_0x3bb126=_0x1bf528['createElement']('a');
try{
_0x3bb126['href']=_0x232e30['url'],_0x3bb126['href']=_0x3bb126['href'],_0x232e30['crossDomain']=_0x254d7d['protocol']+'//'+_0x254d7d['host']!=_0x3bb126['protocol']+'//'+_0x3bb126['host'];

}catch(_0x5bcf4a){
_0x232e30['crossDomain']=!0x0;

}
}if(_0x232e30['data']&&_0x232e30['processData']&&'string'!=typeof _0x232e30['data']&&(_0x232e30['data']=_0x348156['param'](_0x232e30['data'],_0x232e30['traditional'])),_0x50893d(_0x31858c,_0x232e30,_0xcd9f57,_0x41e0ee),_0x174760)return _0x41e0ee;
(_0x1dbf41=_0x348156['event']&&_0x232e30['global'])&&0x0===_0x348156['active']++&&_0x348156['event']['trigger']('ajaxStart');
_0x232e30['type']=_0x232e30['type']['toUpperCase']();
_0x232e30['hasContent']=!_0x3960ff['test'](_0x232e30['type']);
_0x14a15c=_0x232e30['url']['replace'](_0x5737db,'');
_0x232e30['hasContent']?_0x232e30['data']&&_0x232e30['processData']&&0x0===(_0x232e30['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x232e30['data']=_0x232e30['data']['replace'](_0x54ddbe,'+')):(_0x2d7d1c=_0x232e30['url']['slice'](_0x14a15c['length']),_0x232e30['data']&&(_0x14a15c+=(_0x2b639d['test'](_0x14a15c)?'&':'?')+_0x232e30['data'],delete _0x232e30['data']),!0x1===_0x232e30['cache']&&(_0x14a15c=_0x14a15c['replace'](_0x34f929,'$1'),_0x2d7d1c=(_0x2b639d['test'](_0x14a15c)?'&':'?')+'_='+_0x195f1e++ +_0x2d7d1c),_0x232e30['url']=_0x14a15c+_0x2d7d1c);
_0x232e30['ifModified']&&(_0x348156['lastModified'][_0x14a15c]&&_0x41e0ee['setRequestHeader']('If-Modified-Since',_0x348156['lastModified'][_0x14a15c]),_0x348156['etag'][_0x14a15c]&&_0x41e0ee['setRequestHeader']('If-None-Match',_0x348156['etag'][_0x14a15c]));
(_0x232e30['data']&&_0x232e30['hasContent']&&!0x1!==_0x232e30['contentType']||_0xcd9f57['contentType'])&&_0x41e0ee['setRequestHeader']('Content-Type',_0x232e30['contentType']);
_0x41e0ee['setRequestHeader']('Accept',_0x232e30['dataTypes'][0x0]&&_0x232e30['accepts'][_0x232e30['dataTypes'][0x0]]?_0x232e30['accepts'][_0x232e30['dataTypes'][0x0]]+('*'!==_0x232e30['dataTypes'][0x0]?',\x20'+_0x167166+';
\x20q=0.01':''):_0x232e30['accepts']['*']);
for(_0x260814 in _0x232e30['headers'])_0x41e0ee['setRequestHeader'](_0x260814,_0x232e30['headers'][_0x260814]);
if(_0x232e30['beforeSend']&&(!0x1===_0x232e30['beforeSend']['call'](_0xdd76ab,_0x41e0ee,_0x232e30)||_0x174760))return _0x41e0ee['abort']();
if(_0x11de19='abort',_0x44a419['add'](_0x232e30['complete']),_0x41e0ee['done'](_0x232e30['success']),_0x41e0ee['fail'](_0x232e30['error']),_0x26272a=_0x50893d(_0x5a9f19,_0x232e30,_0xcd9f57,_0x41e0ee)){
if(_0x41e0ee['readyState']=0x1,_0x1dbf41&&_0x1eb186['trigger']('ajaxSend',[_0x41e0ee,_0x232e30]),_0x174760)return _0x41e0ee;
_0x232e30['async']&&0x0<_0x232e30['timeout']&&(_0x491f61=_0x16c4af['setTimeout'](function(){
_0x41e0ee['abort']('timeout');

},_0x232e30['timeout']));
try{
_0x174760=!0x1,_0x26272a['send'](_0xa30929,_0x3083c5);

}catch(_0x156ef4){
if(_0x174760)throw _0x156ef4;
_0x3083c5(-0x1,_0x156ef4);

}
}else _0x3083c5(-0x1,'No\x20Transport');
return _0x41e0ee;

},'getJSON':function(_0x1e7a26,_0x1100e6,_0x230728){
return _0x348156['get'](_0x1e7a26,_0x1100e6,_0x230728,'json');

},'getScript':function(_0x5411d5,_0x5a7085){
return _0x348156['get'](_0x5411d5,void 0x0,_0x5a7085,'script');

}
});
_0x348156['each'](['get','post'],function(_0x39d3b7,_0x1c9faa){
_0x348156[_0x1c9faa]=function(_0x37e97d,_0x3071de,_0x3710b7,_0x4c4760){
return _0x348156['isFunction'](_0x3071de)&&(_0x4c4760=_0x4c4760||_0x3710b7,_0x3710b7=_0x3071de,_0x3071de=void 0x0),_0x348156['ajax'](_0x348156['extend']({
'url':_0x37e97d,'type':_0x1c9faa,'dataType':_0x4c4760,'data':_0x3071de,'success':_0x3710b7
},_0x348156['isPlainObject'](_0x37e97d)&&_0x37e97d));

};

});
_0x348156['_evalUrl']=function(_0x179f7b){
return _0x348156['ajax']({
'url':_0x179f7b,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x348156['fn']['extend']({
'wrapAll':function(_0x3a13e5){
var _0x4527b5;
return this[0x0]&&(_0x348156['isFunction'](_0x3a13e5)&&(_0x3a13e5=_0x3a13e5['call'](this[0x0])),_0x4527b5=_0x348156(_0x3a13e5,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x4527b5['insertBefore'](this[0x0]),_0x4527b5['map'](function(){
for(var _0x2f20f2=this;
_0x2f20f2['firstElementChild'];
)_0x2f20f2=_0x2f20f2['firstElementChild'];
return _0x2f20f2;

})['append'](this)),this;

},'wrapInner':function(_0x3cce0b){
return _0x348156['isFunction'](_0x3cce0b)?this['each'](function(_0x48b232){
_0x348156(this)['wrapInner'](_0x3cce0b['call'](this,_0x48b232));

}):this['each'](function(){
var _0x6a46b6=_0x348156(this),_0xa42dcb=_0x6a46b6['contents']();
_0xa42dcb['length']?_0xa42dcb['wrapAll'](_0x3cce0b):_0x6a46b6['append'](_0x3cce0b);

});

},'wrap':function(_0x4a5e8f){
var _0x2b21d5=_0x348156['isFunction'](_0x4a5e8f);
return this['each'](function(_0x1db550){
_0x348156(this)['wrapAll'](_0x2b21d5?_0x4a5e8f['call'](this,_0x1db550):_0x4a5e8f);

});

},'unwrap':function(_0x1cd0f9){
return this['parent'](_0x1cd0f9)['not']('body')['each'](function(){
_0x348156(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x348156['expr']['pseudos']['hidden']=function(_0x5a175a){
return!_0x348156['expr']['pseudos']['visible'](_0x5a175a);

};
_0x348156['expr']['pseudos']['visible']=function(_0x29ea62){
return!(!_0x29ea62['offsetWidth']&&!_0x29ea62['offsetHeight']&&!_0x29ea62['getClientRects']()['length']);

};
_0x348156['ajaxSettings']['xhr']=function(){
try{
return new _0x16c4af['XMLHttpRequest']();

}catch(_0x62bd81){

}
};
var _0x309b67={
'0':0xc8,1223:0xcc
},_0x4c7a42=_0x348156['ajaxSettings']['xhr']();
_0x31ee8a['cors']=!!_0x4c7a42&&'withCredentials'in _0x4c7a42;
_0x31ee8a['ajax']=_0x4c7a42=!!_0x4c7a42;
_0x348156['ajaxTransport'](function(_0x1ce05b){
var _0x30e24b,_0x3a6e42;
if(_0x31ee8a['cors']||_0x4c7a42&&!_0x1ce05b['crossDomain'])return{
'send':function(_0x247c5a,_0x16aa8b){
var _0x42fda6,_0x531ad4=_0x1ce05b['xhr']();
if(_0x531ad4['open'](_0x1ce05b['type'],_0x1ce05b['url'],_0x1ce05b['async'],_0x1ce05b['username'],_0x1ce05b['password']),_0x1ce05b['xhrFields'])for(_0x42fda6 in _0x1ce05b['xhrFields'])_0x531ad4[_0x42fda6]=_0x1ce05b['xhrFields'][_0x42fda6];
_0x1ce05b['mimeType']&&_0x531ad4['overrideMimeType']&&_0x531ad4['overrideMimeType'](_0x1ce05b['mimeType']);
_0x1ce05b['crossDomain']||_0x247c5a['X-Requested-With']||(_0x247c5a['X-Requested-With']='XMLHttpRequest');
for(_0x42fda6 in _0x247c5a)_0x531ad4['setRequestHeader'](_0x42fda6,_0x247c5a[_0x42fda6]);
_0x30e24b=function(_0x22725d){
return function(){
_0x30e24b&&(_0x30e24b=_0x3a6e42=_0x531ad4['onload']=_0x531ad4['onerror']=_0x531ad4['onabort']=_0x531ad4['onreadystatechange']=null,'abort'===_0x22725d?_0x531ad4['abort']():'error'===_0x22725d?'number'!=typeof _0x531ad4['status']?_0x16aa8b(0x0,'error'):_0x16aa8b(_0x531ad4['status'],_0x531ad4['statusText']):_0x16aa8b(_0x309b67[_0x531ad4['status']]||_0x531ad4['status'],_0x531ad4['statusText'],'text'!==(_0x531ad4['responseType']||'text')||'string'!=typeof _0x531ad4['responseText']?{
'binary':_0x531ad4['response']
}:{
'text':_0x531ad4['responseText']
},_0x531ad4['getAllResponseHeaders']()));

};

};
_0x531ad4['onload']=_0x30e24b();
_0x3a6e42=_0x531ad4['onerror']=_0x30e24b('error');
void 0x0!==_0x531ad4['onabort']?_0x531ad4['onabort']=_0x3a6e42:_0x531ad4['onreadystatechange']=function(){
0x4===_0x531ad4['readyState']&&_0x16c4af['setTimeout'](function(){
_0x30e24b&&_0x3a6e42();

});

};
_0x30e24b=_0x30e24b('abort');
try{
_0x531ad4['send'](_0x1ce05b['hasContent']&&_0x1ce05b['data']||null);

}catch(_0x4c0e39){
if(_0x30e24b)throw _0x4c0e39;

}
},'abort':function(){
_0x30e24b&&_0x30e24b();

}
};

});
_0x348156['ajaxPrefilter'](function(_0x44ab6c){
_0x44ab6c['crossDomain']&&(_0x44ab6c['contents']['script']=!0x1);

});
_0x348156['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x349ad6){
return _0x348156['globalEval'](_0x349ad6),_0x349ad6;

}
}
});
_0x348156['ajaxPrefilter']('script',function(_0x50ef80){
void 0x0===_0x50ef80['cache']&&(_0x50ef80['cache']=!0x1);
_0x50ef80['crossDomain']&&(_0x50ef80['type']='GET');

});
_0x348156['ajaxTransport']('script',function(_0x49d9d8){
if(_0x49d9d8['crossDomain']){
var _0x3e3f23,_0x1bb5c6;
return{
'send':function(_0x296aba,_0x3e65f0){
_0x3e3f23=_0x348156('<script>')['prop']({
'charset':_0x49d9d8['scriptCharset'],'src':_0x49d9d8['url']
})['on']('load\x20error',_0x1bb5c6=function(_0x45bf6f){
_0x3e3f23['remove']();
_0x1bb5c6=null;
_0x45bf6f&&_0x3e65f0('error'===_0x45bf6f['type']?0x194:0xc8,_0x45bf6f['type']);

});
_0x1bf528['head']['appendChild'](_0x3e3f23[0x0]);

},'abort':function(){
_0x1bb5c6&&_0x1bb5c6();

}
};

}
});
var _0x5b095b=[],_0x24f0e9=/(=)\?(?=&|$)|\?\?/;
_0x348156['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x523892=_0x5b095b['pop']()||_0x348156['expando']+'_'+_0x195f1e++;
return this[_0x523892]=!0x0,_0x523892;

}
});
_0x348156['ajaxPrefilter']('json\x20jsonp',function(_0x421a50,_0x513f97,_0x4bdb94){
var _0x4044cd,_0x39a51d,_0x53573b,_0x1c0f4c=!0x1!==_0x421a50['jsonp']&&(_0x24f0e9['test'](_0x421a50['url'])?'url':'string'==typeof _0x421a50['data']&&0x0===(_0x421a50['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x24f0e9['test'](_0x421a50['data'])&&'data');
if(_0x1c0f4c||'jsonp'===_0x421a50['dataTypes'][0x0])return _0x4044cd=_0x421a50['jsonpCallback']=_0x348156['isFunction'](_0x421a50['jsonpCallback'])?_0x421a50['jsonpCallback']():_0x421a50['jsonpCallback'],_0x1c0f4c?_0x421a50[_0x1c0f4c]=_0x421a50[_0x1c0f4c]['replace'](_0x24f0e9,'$1'+_0x4044cd):!0x1!==_0x421a50['jsonp']&&(_0x421a50['url']+=(_0x2b639d['test'](_0x421a50['url'])?'&':'?')+_0x421a50['jsonp']+'='+_0x4044cd),_0x421a50['converters']['script\x20json']=function(){
return _0x53573b||_0x348156['error'](_0x4044cd+'\x20was\x20not\x20called'),_0x53573b[0x0];

},_0x421a50['dataTypes'][0x0]='json',_0x39a51d=_0x16c4af[_0x4044cd],_0x16c4af[_0x4044cd]=function(){
_0x53573b=arguments;

},_0x4bdb94['always'](function(){
void 0x0===_0x39a51d?_0x348156(_0x16c4af)['removeProp'](_0x4044cd):_0x16c4af[_0x4044cd]=_0x39a51d;
_0x421a50[_0x4044cd]&&(_0x421a50['jsonpCallback']=_0x513f97['jsonpCallback'],_0x5b095b['push'](_0x4044cd));
_0x53573b&&_0x348156['isFunction'](_0x39a51d)&&_0x39a51d(_0x53573b[0x0]);
_0x53573b=_0x39a51d=void 0x0;

}),'script';

});
var _0x4db993=_0x31ee8a,_0x27cab5,_0x508b28=_0x1bf528['implementation']['createHTMLDocument']('')['body'];
_0x27cab5=(_0x508b28['innerHTML']='<form></form><form></form>',0x2===_0x508b28['childNodes']['length']);
_0x4db993['createHTMLDocument']=_0x27cab5;
_0x348156['parseHTML']=function(_0x39bf6d,_0x56237e,_0xd5b0bc){
if('string'!=typeof _0x39bf6d)return[];
'boolean'==typeof _0x56237e&&(_0xd5b0bc=_0x56237e,_0x56237e=!0x1);
var _0x2b7732,_0x24b393,_0x5ca1af;
return _0x56237e||(_0x31ee8a['createHTMLDocument']?(_0x56237e=_0x1bf528['implementation']['createHTMLDocument'](''),_0x2b7732=_0x56237e['createElement']('base'),_0x2b7732['href']=_0x1bf528['location']['href'],_0x56237e['head']['appendChild'](_0x2b7732)):_0x56237e=_0x1bf528),_0x24b393=_0x10324a['exec'](_0x39bf6d),_0x5ca1af=!_0xd5b0bc&&[],_0x24b393?[_0x56237e['createElement'](_0x24b393[0x1])]:(_0x24b393=_0x92d4dd([_0x39bf6d],_0x56237e,_0x5ca1af),_0x5ca1af&&_0x5ca1af['length']&&_0x348156(_0x5ca1af)['remove'](),_0x348156['merge']([],_0x24b393['childNodes']));

};
_0x348156['fn']['load']=function(_0x43d75e,_0x45e08e,_0x63fff){
var _0x5d65fd,_0x2c9e8d,_0x5042c4,_0x7147a5=this,_0x4251fc=_0x43d75e['indexOf']('\x20');
return-0x1<_0x4251fc&&(_0x5d65fd=_0x2dab35(_0x43d75e['slice'](_0x4251fc)),_0x43d75e=_0x43d75e['slice'](0x0,_0x4251fc)),_0x348156['isFunction'](_0x45e08e)?(_0x63fff=_0x45e08e,_0x45e08e=void 0x0):_0x45e08e&&'object'==typeof _0x45e08e&&(_0x2c9e8d='POST'),0x0<_0x7147a5['length']&&_0x348156['ajax']({
'url':_0x43d75e,'type':_0x2c9e8d||'GET','dataType':'html','data':_0x45e08e
})['done'](function(_0x24e2f7){
_0x5042c4=arguments;
_0x7147a5['html'](_0x5d65fd?_0x348156('<div>')['append'](_0x348156['parseHTML'](_0x24e2f7))['find'](_0x5d65fd):_0x24e2f7);

})['always'](_0x63fff&&function(_0x2e39ad,_0x2fcf94){
_0x7147a5['each'](function(){
_0x63fff['apply'](this,_0x5042c4||[_0x2e39ad['responseText'],_0x2fcf94,_0x2e39ad]);

});

}),this;

};
_0x348156['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x1f3167,_0x54da7c){
_0x348156['fn'][_0x54da7c]=function(_0x13bca6){
return this['on'](_0x54da7c,_0x13bca6);

};

});
_0x348156['expr']['pseudos']['animated']=function(_0x3a0eb9){
return _0x348156['grep'](_0x348156['timers'],function(_0x5beb9e){
return _0x3a0eb9===_0x5beb9e['elem'];

})['length'];

};
_0x348156['offset']={
'setOffset':function(_0x32dd5e,_0x22bd58,_0x5b4466){
var _0xb10215,_0x22cbfe,_0x2f7ddd,_0x56b77f,_0x4c1b0e,_0x324958,_0xe5b5e7=_0x348156['css'](_0x32dd5e,'position'),_0x10b6fe=_0x348156(_0x32dd5e),_0x41f19b={

};
'static'===_0xe5b5e7&&(_0x32dd5e['style']['position']='relative');
_0x4c1b0e=_0x10b6fe['offset']();
_0x2f7ddd=_0x348156['css'](_0x32dd5e,'top');
_0x324958=_0x348156['css'](_0x32dd5e,'left');
('absolute'===_0xe5b5e7||'fixed'===_0xe5b5e7)&&-0x1<(_0x2f7ddd+_0x324958)['indexOf']('auto')?(_0xb10215=_0x10b6fe['position'](),_0x56b77f=_0xb10215['top'],_0x22cbfe=_0xb10215['left']):(_0x56b77f=parseFloat(_0x2f7ddd)||0x0,_0x22cbfe=parseFloat(_0x324958)||0x0);
_0x348156['isFunction'](_0x22bd58)&&(_0x22bd58=_0x22bd58['call'](_0x32dd5e,_0x5b4466,_0x348156['extend']({

},_0x4c1b0e)));
null!=_0x22bd58['top']&&(_0x41f19b['top']=_0x22bd58['top']-_0x4c1b0e['top']+_0x56b77f);
null!=_0x22bd58['left']&&(_0x41f19b['left']=_0x22bd58['left']-_0x4c1b0e['left']+_0x22cbfe);
'using'in _0x22bd58?_0x22bd58['using']['call'](_0x32dd5e,_0x41f19b):_0x10b6fe['css'](_0x41f19b);

}
};
_0x348156['fn']['extend']({
'offset':function(_0x4064b6){
if(arguments['length'])return void 0x0===_0x4064b6?this:this['each'](function(_0x2c0f70){
_0x348156['offset']['setOffset'](this,_0x4064b6,_0x2c0f70);

});
var _0xb29bc9,_0x4f2fba,_0x540ba1,_0x528429,_0x31e310=this[0x0];
if(_0x31e310)return _0x31e310['getClientRects']()['length']?(_0x540ba1=_0x31e310['getBoundingClientRect'](),_0xb29bc9=_0x31e310['ownerDocument'],_0x4f2fba=_0xb29bc9['documentElement'],_0x528429=_0xb29bc9['defaultView'],{
'top':_0x540ba1['top']+_0x528429['pageYOffset']-_0x4f2fba['clientTop'],'left':_0x540ba1['left']+_0x528429['pageXOffset']-_0x4f2fba['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x320fac,_0x42781b,_0x4f2cbd=this[0x0],_0x4cf44e={
'top':0x0,'left':0x0
};
return'fixed'===_0x348156['css'](_0x4f2cbd,'position')?_0x42781b=_0x4f2cbd['getBoundingClientRect']():(_0x320fac=this['offsetParent'](),_0x42781b=this['offset'](),_0x145e7b(_0x320fac[0x0],'html')||(_0x4cf44e=_0x320fac['offset']()),_0x4cf44e={
'top':_0x4cf44e['top']+_0x348156['css'](_0x320fac[0x0],'borderTopWidth',!0x0),'left':_0x4cf44e['left']+_0x348156['css'](_0x320fac[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x42781b['top']-_0x4cf44e['top']-_0x348156['css'](_0x4f2cbd,'marginTop',!0x0),'left':_0x42781b['left']-_0x4cf44e['left']-_0x348156['css'](_0x4f2cbd,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x106752=this['offsetParent'];
_0x106752&&'static'===_0x348156['css'](_0x106752,'position');
)_0x106752=_0x106752['offsetParent'];
return _0x106752||_0x330915;

});

}
});
_0x348156['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x2d27fe,_0x13ef7b){
var _0x45f3d9='pageYOffset'===_0x13ef7b;
_0x348156['fn'][_0x2d27fe]=function(_0x4d8f1a){
return _0xcdc9(this,function(_0x1af5b0,_0x3e0282,_0x147bb9){
var _0x2568e2;
return _0x348156['isWindow'](_0x1af5b0)?_0x2568e2=_0x1af5b0:0x9===_0x1af5b0['nodeType']&&(_0x2568e2=_0x1af5b0['defaultView']),void 0x0===_0x147bb9?_0x2568e2?_0x2568e2[_0x13ef7b]:_0x1af5b0[_0x3e0282]:void(_0x2568e2?_0x2568e2['scrollTo'](_0x45f3d9?_0x2568e2['pageXOffset']:_0x147bb9,_0x45f3d9?_0x147bb9:_0x2568e2['pageYOffset']):_0x1af5b0[_0x3e0282]=_0x147bb9);

},_0x2d27fe,_0x4d8f1a,arguments['length']);

};

});
_0x348156['each'](['top','left'],function(_0x2a71a1,_0x2cc047){
_0x348156['cssHooks'][_0x2cc047]=_0xe4901f(_0x31ee8a['pixelPosition'],function(_0x565146,_0x3cc67a){
if(_0x3cc67a)return _0x3cc67a=_0x440738(_0x565146,_0x2cc047),_0xda6025['test'](_0x3cc67a)?_0x348156(_0x565146)['position']()[_0x2cc047]+'px':_0x3cc67a;

});

});
_0x348156['each']({
'Height':'height','Width':'width'
},function(_0x39c7f4,_0x3ceb36){
_0x348156['each']({
'padding':'inner'+_0x39c7f4,'content':_0x3ceb36,'':'outer'+_0x39c7f4
},function(_0x5d2b0a,_0x728417){
_0x348156['fn'][_0x728417]=function(_0x4532d3,_0x4df41b){
var _0x5327e8=arguments['length']&&(_0x5d2b0a||'boolean'!=typeof _0x4532d3),_0x4d41ab=_0x5d2b0a||(!0x0===_0x4532d3||!0x0===_0x4df41b?'margin':'border');
return _0xcdc9(this,function(_0x44d2ee,_0x1a0c4e,_0x3ad3e2){
var _0x55c5dd;
return _0x348156['isWindow'](_0x44d2ee)?0x0===_0x728417['indexOf']('outer')?_0x44d2ee['inner'+_0x39c7f4]:_0x44d2ee['document']['documentElement']['client'+_0x39c7f4]:0x9===_0x44d2ee['nodeType']?(_0x55c5dd=_0x44d2ee['documentElement'],Math['max'](_0x44d2ee['body']['scroll'+_0x39c7f4],_0x55c5dd['scroll'+_0x39c7f4],_0x44d2ee['body']['offset'+_0x39c7f4],_0x55c5dd['offset'+_0x39c7f4],_0x55c5dd['client'+_0x39c7f4])):void 0x0===_0x3ad3e2?_0x348156['css'](_0x44d2ee,_0x1a0c4e,_0x4d41ab):_0x348156['style'](_0x44d2ee,_0x1a0c4e,_0x3ad3e2,_0x4d41ab);

},_0x3ceb36,_0x5327e8?_0x4532d3:void 0x0,_0x5327e8);

};

});

});
_0x348156['fn']['extend']({
'bind':function(_0x545392,_0x171c3e,_0x43fbaa){
return this['on'](_0x545392,null,_0x171c3e,_0x43fbaa);

},'unbind':function(_0x465629,_0x3f9eb5){
return this['off'](_0x465629,null,_0x3f9eb5);

},'delegate':function(_0x40a696,_0x3c6c0a,_0x1e46f2,_0x5454c6){
return this['on'](_0x3c6c0a,_0x40a696,_0x1e46f2,_0x5454c6);

},'undelegate':function(_0x2606a5,_0x17d5db,_0x4ebb28){
return 0x1===arguments['length']?this['off'](_0x2606a5,'**'):this['off'](_0x17d5db,_0x2606a5||'**',_0x4ebb28);

}
});
_0x348156['holdReady']=function(_0x590510){
_0x590510?_0x348156['readyWait']++:_0x348156['ready'](!0x0);

};
_0x348156['isArray']=Array['isArray'];
_0x348156['parseJSON']=JSON['parse'];
_0x348156['nodeName']=_0x145e7b;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x348156;

});
var _0x17cc7c=_0x16c4af['jQuery'],_0xfd0d10=_0x16c4af['$'];
return _0x348156['noConflict']=function(_0x2651f2){
return _0x16c4af['$']===_0x348156&&(_0x16c4af['$']=_0xfd0d10),_0x2651f2&&_0x16c4af['jQuery']===_0x348156&&(_0x16c4af['jQuery']=_0x17cc7c),_0x348156;

},_0x3348ce||(_0x16c4af['jQuery']=_0x16c4af['$']=_0x348156),_0x348156;

});
function getInternetExplorerVersion(){
var _0x422ea7=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x422ea7=parseFloat(RegExp['$1']));
return _0x422ea7;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x32aab0){
for(var _0x5652df=window['location']['search']['substring'](0x1)['split']('&'),_0x3238d5=0x0;
_0x3238d5<_0x5652df['length'];
_0x3238d5++){
var _0x4e294f=_0x5652df[_0x3238d5]['split']('=');
if(decodeURIComponent(_0x4e294f[0x0])==_0x32aab0)return decodeURIComponent(_0x4e294f[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x159e1a,_0x2432ff){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x2432ff||null;
this['settings']={

};
for(var _0x1ba324 in this['defaults'])this['settings'][_0x1ba324]=this['defaults'][_0x1ba324];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x159e1a))for(var _0x503e4d in _0x159e1a)this['settings'][_0x503e4d]=_0x159e1a[_0x503e4d];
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
var _0x5138fe=this,_0x1299dd=this['settings'],_0x1724e1={

},_0x44da95;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x1724e1=jukebox['Manager']['features']);
if(!0x0===_0x1724e1['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x57b270=function(_0x16e907){
_0x5138fe['__addToManager'](_0x16e907);

};
this['context']['addEventListener']('canplaythrough',_0x57b270,!0x0);
window['setTimeout'](function(){
_0x5138fe['context']['removeEventListener']('canplaythrough',_0x57b270,!0x0);
_0x57b270('timeout');

},_0x1299dd['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x44da95 in this['HTML5API'])this[_0x44da95]=this['HTML5API'][_0x44da95];
0x1<_0x1724e1['channels']?!0x0===_0x1299dd['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x1299dd['spritemap'][_0x1299dd['autoplay']]&&this['play'](_0x1299dd['autoplay']):0x1===_0x1724e1['channels']&&void 0x0!==_0x1299dd['spritemap'][_0x1299dd['autoplay']]&&(this['backgroundMusic']=_0x1299dd['spritemap'][_0x1299dd['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x1299dd['autoplay']));
0x1==_0x1724e1['channels']&&!0x0!==_0x1299dd['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x5138fe['isPlaying']&&(_0x5138fe['pause'](),_0x5138fe['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x5138fe['__wasAutoPaused']&&(_0x5138fe['resume'](),delete _0x5138fe['_wasAutoPaused']);

}));

}else if(!0x0===_0x1724e1['flashaudio']){
for(_0x44da95 in this['FLASHAPI'])this[_0x44da95]=this['FLASHAPI'][_0x44da95];
_0x1724e1=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x1299dd['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x1724e1);
!0x0===_0x1299dd['autoplay']?this['play'](0x0):_0x1299dd['spritemap'][_0x1299dd['autoplay']]&&this['play'](_0x1299dd['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x435ab9){
var _0x60f742,_0x547125=this['settings']['flashMediaElement'],_0x1a59c7,_0x9ef772={
'flashvars':_0x435ab9['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x60f742=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x60f742);
var _0x115e33=document['createElement']('object');
_0x115e33['id']='jukebox-flashstream-'+this['id'];
_0x115e33['setAttribute']('type','application/x-shockwave-flash');
_0x115e33['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x115e33['setAttribute']('width','0');
_0x115e33['setAttribute']('height','0');
_0x9ef772['movie']=_0x547125+'?x='+(Date['now']?Date['now']():+new Date());
_0x9ef772['flashvars']=_0x435ab9['join']('&amp;
');
for(_0x1a59c7 in _0x9ef772)_0x435ab9=document['createElement']('param'),_0x435ab9['setAttribute']('name',_0x1a59c7),_0x435ab9['setAttribute']('value',_0x9ef772[_0x1a59c7]),_0x115e33['appendChild'](_0x435ab9);
_0x60f742['outerHTML']=_0x115e33['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x60f742=document['createElement']('embed');
_0x60f742['id']='jukebox-flashstream-'+this['id'];
_0x60f742['setAttribute']('type','application/x-shockwave-flash');
_0x60f742['setAttribute']('width','100');
_0x60f742['setAttribute']('height','100');
_0x9ef772['play']=!0x1;
_0x9ef772['loop']=!0x1;
_0x9ef772['src']=_0x547125+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x1a59c7 in _0x9ef772)_0x60f742['setAttribute'](_0x1a59c7,_0x9ef772[_0x1a59c7]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x60f742);
this['context']=_0x60f742;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x52dc76=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x52dc76,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x52dc76-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x2b07ef,_0xf3003e){
if(null!==this['isPlaying']&&!0x0!==_0xf3003e)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x2b07ef,this['id']);
else{
var _0x6450cd=this['settings']['spritemap'],_0x59a5a2;
if(void 0x0!==_0x6450cd[_0x2b07ef])_0x59a5a2=_0x6450cd[_0x2b07ef]['start'];
else if('number'===typeof _0x2b07ef){
_0x59a5a2=_0x2b07ef;
for(var _0x2f1c9b in _0x6450cd)if(_0x59a5a2>=_0x6450cd[_0x2f1c9b]['start']&&_0x59a5a2<=_0x6450cd[_0x2f1c9b]['end']){
_0x2b07ef=_0x2f1c9b;
break;

}
}void 0x0!==_0x59a5a2&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x6450cd[_0x2b07ef])&&(this['isPlaying']=this['settings']['spritemap'][_0x2b07ef],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x59a5a2));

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

},'resume':function(_0x4ef3ca){
_0x4ef3ca='number'===typeof _0x4ef3ca?_0x4ef3ca:this['__lastPosition'];
if(null!==_0x4ef3ca)return this['play'](_0x4ef3ca),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x38b8e9){
this['context']['volume']=_0x38b8e9;
return 0.0001>Math['abs'](this['context']['volume']-_0x38b8e9)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x526a2e){
try{
return this['context']['currentTime']=_0x526a2e,!0x0;

}catch(_0x5c5666){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0xa7d072){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0xa7d072),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x242709){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x242709):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x436fc1){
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
for(var _0x34bc0d in this['defaults'])this['settings'][_0x34bc0d]=this['defaults'][_0x34bc0d];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x436fc1))for(var _0x37c17b in _0x436fc1)this['settings'][_0x37c17b]=_0x436fc1[_0x37c17b];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x300ad5=window['Audio']&&new Audio();
if(_0x300ad5&&_0x300ad5['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x30b5ba=[{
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
}],_0x2db4b5,_0x4d7cb5,_0x28e120=0x0,_0x131090=_0x30b5ba['length'];
_0x28e120<_0x131090;
_0x28e120++)if(_0x4d7cb5=_0x30b5ba[_0x28e120]['e'],_0x30b5ba[_0x28e120]['m']['length']&&'object'===typeof _0x30b5ba[_0x28e120]['m'])for(var _0x4324bc=0x0,_0x1c7ad6=_0x30b5ba[_0x28e120]['m']['length'];
_0x4324bc<_0x1c7ad6;
_0x4324bc++)if(_0x2db4b5=_0x30b5ba[_0x28e120]['m'][_0x4324bc],''!==_0x300ad5['canPlayType'](_0x2db4b5)){
this['codecs'][_0x4d7cb5]=_0x2db4b5;
break;

}else this['codecs'][_0x4d7cb5]||(this['codecs'][_0x4d7cb5]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x300ad5['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x300ad5['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x57ecf5){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4ec2a3){
return this['__players']&&void 0x0!==this['__players'][_0x4ec2a3]?this['__players'][_0x4ec2a3]:null;

},'__getClone':function(_0x1fc250,_0x1f61c2){
for(var _0x4d64a4 in this['__clones']){
var _0x2f8d90=this['__clones'][_0x4d64a4];
if(null===_0x2f8d90['isPlaying']&&_0x2f8d90['origin']===_0x1fc250)return _0x2f8d90;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1f61c2)){
_0x4d64a4={

};
for(var _0x1c05c8 in _0x1f61c2)_0x4d64a4[_0x1c05c8]=_0x1f61c2[_0x1c05c8];
_0x4d64a4['autoplay']=!0x1;
_0x1c05c8=new jukebox['Player'](_0x4d64a4,_0x1fc250);
_0x1c05c8['isClone']=!0x0;
_0x1c05c8['wasReady']=!0x1;
return this['__clones'][_0x1c05c8['id']]=_0x1c05c8;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x4cb680=this['__queue'][0x0],_0x5096bb=this['__getPlayerById'](_0x4cb680['origin']);
if(null!==_0x5096bb){
var _0x2e4c35=this['__getClone'](_0x4cb680['origin'],_0x5096bb['settings']);
null!==_0x2e4c35&&(!0x0===this['features']['volume']&&(_0x5096bb=this['__players'][_0x4cb680['origin']])&&_0x2e4c35['setVolume'](_0x5096bb['getVolume']()),this['add'](_0x2e4c35),_0x2e4c35['play'](_0x4cb680['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x2e4c35 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x4cb680=this['__queue'][0x0],_0x5096bb=this['__getPlayerById'](_0x4cb680['origin']),null!==_0x5096bb&&_0x5096bb['play'](_0x4cb680['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x4cb680=this['__players'][_0x2e4c35],_0x5096bb=_0x4cb680['getCurrentTime']()||0x0,_0x4cb680['isPlaying']&&!0x1===_0x4cb680['wasReady']?_0x4cb680['wasReady']=_0x4cb680['setCurrentTime'](_0x4cb680['isPlaying']['start']):_0x4cb680['isPlaying']&&!0x0===_0x4cb680['wasReady']?_0x5096bb>_0x4cb680['isPlaying']['end']&&(!0x0===_0x4cb680['isPlaying']['loop']?_0x4cb680['play'](_0x4cb680['isPlaying']['start'],!0x0):_0x4cb680['stop']()):_0x4cb680['isClone']&&null===_0x4cb680['isPlaying']?this['remove'](_0x4cb680):void 0x0!==_0x4cb680['backgroundMusic']&&null===_0x4cb680['isPlaying']&&_0x5096bb>_0x4cb680['backgroundMusic']['end']&&_0x4cb680['backgroundHackForiOS']();

},'getPlayableResource':function(_0x1f929c){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x1f929c)&&(_0x1f929c=[_0x1f929c]);
for(var _0x3bbba8=0x0,_0x5b8e52=_0x1f929c['length'];
_0x3bbba8<_0x5b8e52;
_0x3bbba8++){
var _0xcaa238=_0x1f929c[_0x3bbba8],_0xbb362f=_0xcaa238['match'](/\.([^\.]*)$/)[0x1];
if(_0xbb362f&&this['codecs'][_0xbb362f])return _0xcaa238;

}return null;

},'add':function(_0x493eab){
return _0x493eab instanceof jukebox['Player']&&void 0x0===this['__players'][_0x493eab['id']]?(this['__playersLength']++,this['__players'][_0x493eab['id']]=_0x493eab,!0x0):!0x1;

},'remove':function(_0x125c57){
return _0x125c57 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x125c57['id']]?(this['__playersLength']--,delete this['__players'][_0x125c57['id']],!0x0):!0x1;

},'addToQueue':function(_0x4c1033,_0x511771){
return('string'===typeof _0x4c1033||'number'===typeof _0x4c1033)&&void 0x0!==this['__players'][_0x511771]?(this['__queue']['push']({
'pointer':_0x4c1033,'origin':_0x511771
}),!0x0):!0x1;

}
};
(function(){
var _0x22f088=function(){
this['init']();

};
_0x22f088['prototype']={
'init':function(){
var _0x1e3003=this||_0x3e0edc;
_0x1e3003['_counter']=0x3e8;
_0x1e3003['_html5AudioPool']=[];
_0x1e3003['html5PoolSize']=0xa;
_0x1e3003['_codecs']={

};
_0x1e3003['_howls']=[];
_0x1e3003['_muted']=!0x1;
_0x1e3003['_volume']=0x1;
_0x1e3003['_canPlayEvent']='canplaythrough';
_0x1e3003['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x1e3003['masterGain']=null;
_0x1e3003['noAudio']=!0x1;
_0x1e3003['usingWebAudio']=!0x0;
_0x1e3003['autoSuspend']=!0x1;
_0x1e3003['ctx']=null;
_0x1e3003['autoUnlock']=!0x0;
_0x1e3003['_setup']();
return _0x1e3003;

},'volume':function(_0x26b979){
var _0xcdd9f0=this||_0x3e0edc;
_0x26b979=parseFloat(_0x26b979);
_0xcdd9f0['ctx']||_0x16b3f3();
if('undefined'!==typeof _0x26b979&&0x0<=_0x26b979&&0x1>=_0x26b979){
_0xcdd9f0['_volume']=_0x26b979;
if(_0xcdd9f0['_muted'])return _0xcdd9f0;
_0xcdd9f0['usingWebAudio']&&_0xcdd9f0['masterGain']['gain']['setValueAtTime'](_0x26b979,_0x3e0edc['ctx']['currentTime']);
for(var _0x566351=0x0;
_0x566351<_0xcdd9f0['_howls']['length'];
_0x566351++)if(!_0xcdd9f0['_howls'][_0x566351]['_webAudio'])for(var _0x12d029=_0xcdd9f0['_howls'][_0x566351]['_getSoundIds'](),_0x1dc73c=0x0;
_0x1dc73c<_0x12d029['length'];
_0x1dc73c++){
var _0x3c9c5c=_0xcdd9f0['_howls'][_0x566351]['_soundById'](_0x12d029[_0x1dc73c]);
_0x3c9c5c&&_0x3c9c5c['_node']&&(_0x3c9c5c['_node']['volume']=_0x3c9c5c['_volume']*_0x26b979);

}return _0xcdd9f0;

}return _0xcdd9f0['_volume'];

},'mute':function(_0x1bfd4b){
var _0x2117e6=this||_0x3e0edc;
_0x2117e6['ctx']||_0x16b3f3();
_0x2117e6['_muted']=_0x1bfd4b;
_0x2117e6['usingWebAudio']&&_0x2117e6['masterGain']['gain']['setValueAtTime'](_0x1bfd4b?0x0:_0x2117e6['_volume'],_0x3e0edc['ctx']['currentTime']);
for(var _0x12f0cf=0x0;
_0x12f0cf<_0x2117e6['_howls']['length'];
_0x12f0cf++)if(!_0x2117e6['_howls'][_0x12f0cf]['_webAudio'])for(var _0xfe1944=_0x2117e6['_howls'][_0x12f0cf]['_getSoundIds'](),_0x23d365=0x0;
_0x23d365<_0xfe1944['length'];
_0x23d365++){
var _0x3658b5=_0x2117e6['_howls'][_0x12f0cf]['_soundById'](_0xfe1944[_0x23d365]);
_0x3658b5&&_0x3658b5['_node']&&(_0x3658b5['_node']['muted']=_0x1bfd4b?!0x0:_0x3658b5['_muted']);

}return _0x2117e6;

},'stop':function(){
for(var _0x3f0d25=this||_0x3e0edc,_0x2458e8=0x0;
_0x2458e8<_0x3f0d25['_howls']['length'];
_0x2458e8++)_0x3f0d25['_howls'][_0x2458e8]['stop']();
return _0x3f0d25;

},'unload':function(){
for(var _0x3a56c8=this||_0x3e0edc,_0x43ce25=_0x3a56c8['_howls']['length']-0x1;
0x0<=_0x43ce25;
_0x43ce25--)_0x3a56c8['_howls'][_0x43ce25]['unload']();
_0x3a56c8['usingWebAudio']&&_0x3a56c8['ctx']&&'undefined'!==typeof _0x3a56c8['ctx']['close']&&(_0x3a56c8['ctx']['close'](),_0x3a56c8['ctx']=null,_0x16b3f3());
return _0x3a56c8;

},'codecs':function(_0x598892){
return(this||_0x3e0edc)['_codecs'][_0x598892['replace'](/^x-/,'')];

},'_setup':function(){
var _0x511d5f=this||_0x3e0edc;
_0x511d5f['state']=_0x511d5f['ctx']?_0x511d5f['ctx']['state']||'suspended':'suspended';
_0x511d5f['_autoSuspend']();
if(!_0x511d5f['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x1452f3=new Audio();
'undefined'===typeof _0x1452f3['oncanplaythrough']&&(_0x511d5f['_canPlayEvent']='canplay');

}catch(_0x2ab019){
_0x511d5f['noAudio']=!0x0;

}else _0x511d5f['noAudio']=!0x0;
try{
_0x1452f3=new Audio(),_0x1452f3['muted']&&(_0x511d5f['noAudio']=!0x0);

}catch(_0x47508a){

}_0x511d5f['noAudio']||_0x511d5f['_setupCodecs']();
return _0x511d5f;

},'_setupCodecs':function(){
var _0x1b0abf=this||_0x3e0edc,_0x40e89b=null;
try{
_0x40e89b='undefined'!==typeof Audio?new Audio():null;

}catch(_0x333ddb){
return _0x1b0abf;

}if(!_0x40e89b||'function'!==typeof _0x40e89b['canPlayType'])return _0x1b0abf;
var _0x55e09a=_0x40e89b['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x275de3=_0x1b0abf['_navigator']&&_0x1b0abf['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x275de3=_0x275de3&&0x21>parseInt(_0x275de3[0x0]['split']('/')[0x1],0xa);
_0x1b0abf['_codecs']={
'mp3':!(_0x275de3||!_0x55e09a&&!_0x40e89b['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x55e09a,'opus':!!_0x40e89b['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x40e89b['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x40e89b['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x40e89b['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x40e89b['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x40e89b['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x40e89b['canPlayType']('audio/x-m4a;
')||_0x40e89b['canPlayType']('audio/m4a;
')||_0x40e89b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x40e89b['canPlayType']('audio/x-m4b;
')||_0x40e89b['canPlayType']('audio/m4b;
')||_0x40e89b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x40e89b['canPlayType']('audio/x-mp4;
')||_0x40e89b['canPlayType']('audio/mp4;
')||_0x40e89b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x40e89b['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x40e89b['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x40e89b['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x40e89b['canPlayType']('audio/x-flac;
')||_0x40e89b['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x1b0abf;

},'_unlockAudio':function(){
var _0x5600c5=this||_0x3e0edc;
if(!_0x5600c5['_audioUnlocked']&&_0x5600c5['ctx']){
_0x5600c5['_audioUnlocked']=!0x1;
_0x5600c5['autoUnlock']=!0x1;
!_0x5600c5['_mobileUnloaded']&&0xac44!==_0x5600c5['ctx']['sampleRate']&&(_0x5600c5['_mobileUnloaded']=!0x0,_0x5600c5['unload']());
_0x5600c5['_scratchBuffer']=_0x5600c5['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x1bc34e=function(){
for(;
_0x5600c5['_html5AudioPool']['length']<_0x5600c5['html5PoolSize'];
)try{
var _0x43f598=new Audio();
_0x43f598['_unlocked']=!0x0;
_0x5600c5['_releaseHtml5Audio'](_0x43f598);

}catch(_0x2a0774){
_0x5600c5['noAudio']=!0x0;
break;

}for(_0x43f598=0x0;
_0x43f598<_0x5600c5['_howls']['length'];
_0x43f598++)if(!_0x5600c5['_howls'][_0x43f598]['_webAudio'])for(var _0x536827=_0x5600c5['_howls'][_0x43f598]['_getSoundIds'](),_0x4fd905=0x0;
_0x4fd905<_0x536827['length'];
_0x4fd905++){
var _0x2501b9=_0x5600c5['_howls'][_0x43f598]['_soundById'](_0x536827[_0x4fd905]);
_0x2501b9&&_0x2501b9['_node']&&!_0x2501b9['_node']['_unlocked']&&(_0x2501b9['_node']['_unlocked']=!0x0,_0x2501b9['_node']['load']());

}_0x5600c5['_autoResume']();
var _0x598321=_0x5600c5['ctx']['createBufferSource']();
_0x598321['buffer']=_0x5600c5['_scratchBuffer'];
_0x598321['connect'](_0x5600c5['ctx']['destination']);
'undefined'===typeof _0x598321['start']?_0x598321['noteOn'](0x0):_0x598321['start'](0x0);
'function'===typeof _0x5600c5['ctx']['resume']&&_0x5600c5['ctx']['resume']();
_0x598321['onended']=function(){
_0x598321['disconnect'](0x0);
_0x5600c5['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x1bc34e,!0x0);
document['removeEventListener']('touchend',_0x1bc34e,!0x0);
document['removeEventListener']('click',_0x1bc34e,!0x0);
for(var _0x3d103c=0x0;
_0x3d103c<_0x5600c5['_howls']['length'];
_0x3d103c++)_0x5600c5['_howls'][_0x3d103c]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x1bc34e,!0x0);
document['addEventListener']('touchend',_0x1bc34e,!0x0);
document['addEventListener']('click',_0x1bc34e,!0x0);
return _0x5600c5;

}
},'_obtainHtml5Audio':function(){
var _0xdb5d3a=this||_0x3e0edc;
if(_0xdb5d3a['_html5AudioPool']['length'])return _0xdb5d3a['_html5AudioPool']['pop']();
(_0xdb5d3a=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0xdb5d3a instanceof Promise||'function'===typeof _0xdb5d3a['then'])&&_0xdb5d3a['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x1f0917){
var _0x4e3dd8=this||_0x3e0edc;
_0x1f0917['_unlocked']&&_0x4e3dd8['_html5AudioPool']['push'](_0x1f0917);
return _0x4e3dd8;

},'_autoSuspend':function(){
var _0x18c19e=this;
if(_0x18c19e['autoSuspend']&&_0x18c19e['ctx']&&'undefined'!==typeof _0x18c19e['ctx']['suspend']&&_0x3e0edc['usingWebAudio']){
for(var _0x68c67b=0x0;
_0x68c67b<_0x18c19e['_howls']['length'];
_0x68c67b++)if(_0x18c19e['_howls'][_0x68c67b]['_webAudio'])for(var _0x4e967f=0x0;
_0x4e967f<_0x18c19e['_howls'][_0x68c67b]['_sounds']['length'];
_0x4e967f++)if(!_0x18c19e['_howls'][_0x68c67b]['_sounds'][_0x4e967f]['_paused'])return _0x18c19e;
_0x18c19e['_suspendTimer']&&clearTimeout(_0x18c19e['_suspendTimer']);
_0x18c19e['_suspendTimer']=setTimeout(function(){
if(_0x18c19e['autoSuspend']){
_0x18c19e['_suspendTimer']=null;
_0x18c19e['state']='suspending';
var _0x5cabc6=function(){
_0x18c19e['state']='suspended';
_0x18c19e['_resumeAfterSuspend']&&(delete _0x18c19e['_resumeAfterSuspend'],_0x18c19e['_autoResume']());

};
_0x18c19e['ctx']['suspend']()['then'](_0x5cabc6,_0x5cabc6);

}
},0x7530);
return _0x18c19e;

}
},'_autoResume':function(){
var _0x2d15ef=this;
if(_0x2d15ef['ctx']&&'undefined'!==typeof _0x2d15ef['ctx']['resume']&&_0x3e0edc['usingWebAudio'])return'running'===_0x2d15ef['state']&&'interrupted'!==_0x2d15ef['ctx']['state']&&_0x2d15ef['_suspendTimer']?(clearTimeout(_0x2d15ef['_suspendTimer']),_0x2d15ef['_suspendTimer']=null):'suspended'===_0x2d15ef['state']||'running'===_0x2d15ef['state']&&'interrupted'===_0x2d15ef['ctx']['state']?(_0x2d15ef['ctx']['resume']()['then'](function(){
_0x2d15ef['state']='running';
for(var _0x13d146=0x0;
_0x13d146<_0x2d15ef['_howls']['length'];
_0x13d146++)_0x2d15ef['_howls'][_0x13d146]['_emit']('resume');

}),_0x2d15ef['_suspendTimer']&&(clearTimeout(_0x2d15ef['_suspendTimer']),_0x2d15ef['_suspendTimer']=null)):'suspending'===_0x2d15ef['state']&&(_0x2d15ef['_resumeAfterSuspend']=!0x0),_0x2d15ef;

}
};
var _0x3e0edc=new _0x22f088(),_0xdf188e=function(_0x4f19a2){
!_0x4f19a2['src']||0x0===_0x4f19a2['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4f19a2);

};
_0xdf188e['prototype']={
'init':function(_0x5f5bbe){
var _0x12d29a=this;
_0x3e0edc['ctx']||_0x16b3f3();
_0x12d29a['_autoplay']=_0x5f5bbe['autoplay']||!0x1;
_0x12d29a['_format']='string'!==typeof _0x5f5bbe['format']?_0x5f5bbe['format']:[_0x5f5bbe['format']];
_0x12d29a['_html5']=_0x5f5bbe['html5']||!0x1;
_0x12d29a['_muted']=_0x5f5bbe['mute']||!0x1;
_0x12d29a['_loop']=_0x5f5bbe['loop']||!0x1;
_0x12d29a['_pool']=_0x5f5bbe['pool']||0x5;
_0x12d29a['_preload']='boolean'===typeof _0x5f5bbe['preload']||'metadata'===_0x5f5bbe['preload']?_0x5f5bbe['preload']:!0x0;
_0x12d29a['_rate']=_0x5f5bbe['rate']||0x1;
_0x12d29a['_sprite']=_0x5f5bbe['sprite']||{

};
_0x12d29a['_src']='string'!==typeof _0x5f5bbe['src']?_0x5f5bbe['src']:[_0x5f5bbe['src']];
_0x12d29a['_volume']=void 0x0!==_0x5f5bbe['volume']?_0x5f5bbe['volume']:0x1;
_0x12d29a['_xhr']={
'method':_0x5f5bbe['xhr']&&_0x5f5bbe['xhr']['method']?_0x5f5bbe['xhr']['method']:'GET','headers':_0x5f5bbe['xhr']&&_0x5f5bbe['xhr']['headers']?_0x5f5bbe['xhr']['headers']:null,'withCredentials':_0x5f5bbe['xhr']&&_0x5f5bbe['xhr']['withCredentials']?_0x5f5bbe['xhr']['withCredentials']:!0x1
};
_0x12d29a['_duration']=0x0;
_0x12d29a['_state']='unloaded';
_0x12d29a['_sounds']=[];
_0x12d29a['_endTimers']={

};
_0x12d29a['_queue']=[];
_0x12d29a['_playLock']=!0x1;
_0x12d29a['_onend']=_0x5f5bbe['onend']?[{
'fn':_0x5f5bbe['onend']
}]:[];
_0x12d29a['_onfade']=_0x5f5bbe['onfade']?[{
'fn':_0x5f5bbe['onfade']
}]:[];
_0x12d29a['_onload']=_0x5f5bbe['onload']?[{
'fn':_0x5f5bbe['onload']
}]:[];
_0x12d29a['_onloaderror']=_0x5f5bbe['onloaderror']?[{
'fn':_0x5f5bbe['onloaderror']
}]:[];
_0x12d29a['_onplayerror']=_0x5f5bbe['onplayerror']?[{
'fn':_0x5f5bbe['onplayerror']
}]:[];
_0x12d29a['_onpause']=_0x5f5bbe['onpause']?[{
'fn':_0x5f5bbe['onpause']
}]:[];
_0x12d29a['_onplay']=_0x5f5bbe['onplay']?[{
'fn':_0x5f5bbe['onplay']
}]:[];
_0x12d29a['_onstop']=_0x5f5bbe['onstop']?[{
'fn':_0x5f5bbe['onstop']
}]:[];
_0x12d29a['_onmute']=_0x5f5bbe['onmute']?[{
'fn':_0x5f5bbe['onmute']
}]:[];
_0x12d29a['_onvolume']=_0x5f5bbe['onvolume']?[{
'fn':_0x5f5bbe['onvolume']
}]:[];
_0x12d29a['_onrate']=_0x5f5bbe['onrate']?[{
'fn':_0x5f5bbe['onrate']
}]:[];
_0x12d29a['_onseek']=_0x5f5bbe['onseek']?[{
'fn':_0x5f5bbe['onseek']
}]:[];
_0x12d29a['_onunlock']=_0x5f5bbe['onunlock']?[{
'fn':_0x5f5bbe['onunlock']
}]:[];
_0x12d29a['_onresume']=[];
_0x12d29a['_webAudio']=_0x3e0edc['usingWebAudio']&&!_0x12d29a['_html5'];
'undefined'!==typeof _0x3e0edc['ctx']&&_0x3e0edc['ctx']&&_0x3e0edc['autoUnlock']&&_0x3e0edc['_unlockAudio']();
_0x3e0edc['_howls']['push'](_0x12d29a);
_0x12d29a['_autoplay']&&_0x12d29a['_queue']['push']({
'event':'play','action':function(){
_0x12d29a['play']();

}
});
_0x12d29a['_preload']&&'none'!==_0x12d29a['_preload']&&_0x12d29a['load']();
return _0x12d29a;

},'load':function(){
var _0x5b1493=null;
if(_0x3e0edc['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0xa937bf=0x0;
_0xa937bf<this['_src']['length'];
_0xa937bf++){
var _0x445ffe,_0x4df9fe;
if(this['_format']&&this['_format'][_0xa937bf])_0x445ffe=this['_format'][_0xa937bf];
else{
_0x4df9fe=this['_src'][_0xa937bf];
if('string'!==typeof _0x4df9fe){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x445ffe=/^data:audio\/([^;
,]+);
/i['exec'](_0x4df9fe))||(_0x445ffe=/\.([^.]+)$/['exec'](_0x4df9fe['split']('?',0x1)[0x0]));
_0x445ffe&&(_0x445ffe=_0x445ffe[0x1]['toLowerCase']());

}_0x445ffe||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x445ffe&&_0x3e0edc['codecs'](_0x445ffe)){
_0x5b1493=this['_src'][_0xa937bf];
break;

}
}if(_0x5b1493){
this['_src']=_0x5b1493;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x5b1493['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x56173(this);
if(this['_webAudio']){
var _0x53b8e2=this,_0x5b7b94=_0x53b8e2['_src'];
if(_0x535cb3[_0x5b7b94])_0x53b8e2['_duration']=_0x535cb3[_0x5b7b94]['duration'],_0x5a6ff2(_0x53b8e2);
else if(/^data:[^;
]+;
base64,/['test'](_0x5b7b94)){
_0x5b1493=atob(_0x5b7b94['split'](',')[0x1]);
_0xa937bf=new Uint8Array(_0x5b1493['length']);
for(_0x445ffe=0x0;
_0x445ffe<_0x5b1493['length'];
++_0x445ffe)_0xa937bf[_0x445ffe]=_0x5b1493['charCodeAt'](_0x445ffe);
_0x29eccf(_0xa937bf['buffer'],_0x53b8e2);

}else{
var _0x550d34=new XMLHttpRequest();
_0x550d34['open'](_0x53b8e2['_xhr']['method'],_0x5b7b94,!0x0);
_0x550d34['withCredentials']=_0x53b8e2['_xhr']['withCredentials'];
_0x550d34['responseType']='arraybuffer';
_0x53b8e2['_xhr']['headers']&&Object['keys'](_0x53b8e2['_xhr']['headers'])['forEach'](function(_0x12c35e){
_0x550d34['setRequestHeader'](_0x12c35e,_0x53b8e2['_xhr']['headers'][_0x12c35e]);

});
_0x550d34['onload']=function(){
var _0x3a8a08=(_0x550d34['status']+'')[0x0];
'0'!==_0x3a8a08&&'2'!==_0x3a8a08&&'3'!==_0x3a8a08?_0x53b8e2['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x550d34['status']+'.'):_0x29eccf(_0x550d34['response'],_0x53b8e2);

};
_0x550d34['onerror']=function(){
_0x53b8e2['_webAudio']&&(_0x53b8e2['_html5']=!0x0,_0x53b8e2['_webAudio']=!0x1,_0x53b8e2['_sounds']=[],delete _0x535cb3[_0x5b7b94],_0x53b8e2['load']());

};
try{
_0x550d34['send']();

}catch(_0x20d351){
_0x550d34['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x3c9043,_0x192c24){
var _0x3365fb=this,_0x750558=null;
if('number'===typeof _0x3c9043)_0x750558=_0x3c9043,_0x3c9043=null;
else{
if('string'===typeof _0x3c9043&&'loaded'===_0x3365fb['_state']&&!_0x3365fb['_sprite'][_0x3c9043])return null;
if('undefined'===typeof _0x3c9043&&(_0x3c9043='__default',!_0x3365fb['_playLock'])){
for(var _0x2eb499=0x0,_0x341252=0x0;
_0x341252<_0x3365fb['_sounds']['length'];
_0x341252++)_0x3365fb['_sounds'][_0x341252]['_paused']&&!_0x3365fb['_sounds'][_0x341252]['_ended']&&(_0x2eb499++,_0x750558=_0x3365fb['_sounds'][_0x341252]['_id']);
0x1===_0x2eb499?_0x3c9043=null:_0x750558=null;

}
}var _0xf28ac2=_0x750558?_0x3365fb['_soundById'](_0x750558):_0x3365fb['_inactiveSound']();
if(!_0xf28ac2)return null;
_0x750558&&!_0x3c9043&&(_0x3c9043=_0xf28ac2['_sprite']||'__default');
if('loaded'!==_0x3365fb['_state']){
_0xf28ac2['_sprite']=_0x3c9043;
_0xf28ac2['_ended']=!0x1;
var _0x969967=_0xf28ac2['_id'];
_0x3365fb['_queue']['push']({
'event':'play','action':function(){
_0x3365fb['play'](_0x969967);

}
});
return _0x969967;

}if(_0x750558&&!_0xf28ac2['_paused'])return _0x192c24||_0x3365fb['_loadQueue']('play'),_0xf28ac2['_id'];
_0x3365fb['_webAudio']&&_0x3e0edc['_autoResume']();
var _0x3c3f8b=Math['max'](0x0,0x0<_0xf28ac2['_seek']?_0xf28ac2['_seek']:_0x3365fb['_sprite'][_0x3c9043][0x0]/0x3e8),_0x3d2b8c=Math['max'](0x0,(_0x3365fb['_sprite'][_0x3c9043][0x0]+_0x3365fb['_sprite'][_0x3c9043][0x1])/0x3e8-_0x3c3f8b),_0x103890=0x3e8*_0x3d2b8c/Math['abs'](_0xf28ac2['_rate']),_0x1879c1=_0x3365fb['_sprite'][_0x3c9043][0x0]/0x3e8,_0x4a31ec=(_0x3365fb['_sprite'][_0x3c9043][0x0]+_0x3365fb['_sprite'][_0x3c9043][0x1])/0x3e8;
_0xf28ac2['_sprite']=_0x3c9043;
_0xf28ac2['_ended']=!0x1;
var _0x99da4c=function(){
_0xf28ac2['_paused']=!0x1;
_0xf28ac2['_seek']=_0x3c3f8b;
_0xf28ac2['_start']=_0x1879c1;
_0xf28ac2['_stop']=_0x4a31ec;
_0xf28ac2['_loop']=!(!_0xf28ac2['_loop']&&!_0x3365fb['_sprite'][_0x3c9043][0x2]);

};
if(_0x3c3f8b>=_0x4a31ec)_0x3365fb['_ended'](_0xf28ac2);
else{
var _0x33c1c3=_0xf28ac2['_node'];
if(_0x3365fb['_webAudio'])_0x750558=function(){
_0x3365fb['_playLock']=!0x1;
_0x99da4c();
_0x3365fb['_refreshBuffer'](_0xf28ac2);
_0x33c1c3['gain']['setValueAtTime'](_0xf28ac2['_muted']||_0x3365fb['_muted']?0x0:_0xf28ac2['_volume'],_0x3e0edc['ctx']['currentTime']);
_0xf28ac2['_playStart']=_0x3e0edc['ctx']['currentTime'];
'undefined'===typeof _0x33c1c3['bufferSource']['start']?_0xf28ac2['_loop']?_0x33c1c3['bufferSource']['noteGrainOn'](0x0,_0x3c3f8b,0x15180):_0x33c1c3['bufferSource']['noteGrainOn'](0x0,_0x3c3f8b,_0x3d2b8c):_0xf28ac2['_loop']?_0x33c1c3['bufferSource']['start'](0x0,_0x3c3f8b,0x15180):_0x33c1c3['bufferSource']['start'](0x0,_0x3c3f8b,_0x3d2b8c);
Infinity!==_0x103890&&(_0x3365fb['_endTimers'][_0xf28ac2['_id']]=setTimeout(_0x3365fb['_ended']['bind'](_0x3365fb,_0xf28ac2),_0x103890));
_0x192c24||setTimeout(function(){
_0x3365fb['_emit']('play',_0xf28ac2['_id']);
_0x3365fb['_loadQueue']();

},0x0);

},'running'===_0x3e0edc['state']&&'interrupted'!==_0x3e0edc['ctx']['state']?_0x750558():(_0x3365fb['_playLock']=!0x0,_0x3365fb['once']('resume',_0x750558),_0x3365fb['_clearTimer'](_0xf28ac2['_id']));
else{
var _0x54417e=function(){
_0x33c1c3['currentTime']=_0x3c3f8b;
_0x33c1c3['muted']=_0xf28ac2['_muted']||_0x3365fb['_muted']||_0x3e0edc['_muted']||_0x33c1c3['muted'];
_0x33c1c3['volume']=_0xf28ac2['_volume']*_0x3e0edc['volume']();
_0x33c1c3['playbackRate']=_0xf28ac2['_rate'];
try{
var _0x2df07a=_0x33c1c3['play']();
_0x2df07a&&'undefined'!==typeof Promise&&(_0x2df07a instanceof Promise||'function'===typeof _0x2df07a['then'])?(_0x3365fb['_playLock']=!0x0,_0x99da4c(),_0x2df07a['then'](function(){
_0x3365fb['_playLock']=!0x1;
_0x33c1c3['_unlocked']=!0x0;
_0x192c24||(_0x3365fb['_emit']('play',_0xf28ac2['_id']),_0x3365fb['_loadQueue']());

})['catch'](function(){
_0x3365fb['_playLock']=!0x1;
_0x3365fb['_emit']('playerror',_0xf28ac2['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0xf28ac2['_ended']=!0x0;
_0xf28ac2['_paused']=!0x0;

})):_0x192c24||(_0x3365fb['_playLock']=!0x1,_0x99da4c(),_0x3365fb['_emit']('play',_0xf28ac2['_id']),_0x3365fb['_loadQueue']());
_0x33c1c3['playbackRate']=_0xf28ac2['_rate'];
_0x33c1c3['paused']?_0x3365fb['_emit']('playerror',_0xf28ac2['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x3c9043||_0xf28ac2['_loop']?_0x3365fb['_endTimers'][_0xf28ac2['_id']]=setTimeout(_0x3365fb['_ended']['bind'](_0x3365fb,_0xf28ac2),_0x103890):(_0x3365fb['_endTimers'][_0xf28ac2['_id']]=function(){
_0x3365fb['_ended'](_0xf28ac2);
_0x33c1c3['removeEventListener']('ended',_0x3365fb['_endTimers'][_0xf28ac2['_id']],!0x1);

},_0x33c1c3['addEventListener']('ended',_0x3365fb['_endTimers'][_0xf28ac2['_id']],!0x1));

}catch(_0x146d05){
_0x3365fb['_emit']('playerror',_0xf28ac2['_id'],_0x146d05);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x33c1c3['src']&&(_0x33c1c3['src']=_0x3365fb['_src'],_0x33c1c3['load']());
_0x750558=window&&window['ejecta']||!_0x33c1c3['readyState']&&_0x3e0edc['_navigator']['isCocoonJS'];
if(0x3<=_0x33c1c3['readyState']||_0x750558)_0x54417e();
else{
_0x3365fb['_playLock']=!0x0;
var _0x17acd5=function(){
_0x54417e();
_0x33c1c3['removeEventListener'](_0x3e0edc['_canPlayEvent'],_0x17acd5,!0x1);

};
_0x33c1c3['addEventListener'](_0x3e0edc['_canPlayEvent'],_0x17acd5,!0x1);
_0x3365fb['_clearTimer'](_0xf28ac2['_id']);

}
}return _0xf28ac2['_id'];

}
},'pause':function(_0x39e248,_0x136d62){
var _0x5e4260=this;
if('loaded'!==_0x5e4260['_state']||_0x5e4260['_playLock'])return _0x5e4260['_queue']['push']({
'event':'pause','action':function(){
_0x5e4260['pause'](_0x39e248);

}
}),_0x5e4260;
for(var _0x5c9fb5=_0x5e4260['_getSoundIds'](_0x39e248),_0x2fdc6d=0x0;
_0x2fdc6d<_0x5c9fb5['length'];
_0x2fdc6d++){
_0x5e4260['_clearTimer'](_0x5c9fb5[_0x2fdc6d]);
var _0x3e8fa6=_0x5e4260['_soundById'](_0x5c9fb5[_0x2fdc6d]);
if(_0x3e8fa6&&!_0x3e8fa6['_paused']&&(_0x3e8fa6['_seek']=_0x5e4260['seek'](_0x5c9fb5[_0x2fdc6d]),_0x3e8fa6['_rateSeek']=0x0,_0x3e8fa6['_paused']=!0x0,_0x5e4260['_stopFade'](_0x5c9fb5[_0x2fdc6d]),_0x3e8fa6['_node']))if(_0x5e4260['_webAudio']){
if(!_0x3e8fa6['_node']['bufferSource'])continue;
'undefined'===typeof _0x3e8fa6['_node']['bufferSource']['stop']?_0x3e8fa6['_node']['bufferSource']['noteOff'](0x0):_0x3e8fa6['_node']['bufferSource']['stop'](0x0);
_0x5e4260['_cleanBuffer'](_0x3e8fa6['_node']);

}else(!isNaN(_0x3e8fa6['_node']['duration'])||Infinity===_0x3e8fa6['_node']['duration'])&&_0x3e8fa6['_node']['pause']();
_0x136d62||_0x5e4260['_emit']('pause',_0x3e8fa6?_0x3e8fa6['_id']:null);

}return _0x5e4260;

},'stop':function(_0xd2e85a,_0x4b9cf5){
var _0x2a02c1=this;
if('loaded'!==_0x2a02c1['_state']||_0x2a02c1['_playLock'])return _0x2a02c1['_queue']['push']({
'event':'stop','action':function(){
_0x2a02c1['stop'](_0xd2e85a);

}
}),_0x2a02c1;
for(var _0x11ebc0=_0x2a02c1['_getSoundIds'](_0xd2e85a),_0x4ef8f9=0x0;
_0x4ef8f9<_0x11ebc0['length'];
_0x4ef8f9++){
_0x2a02c1['_clearTimer'](_0x11ebc0[_0x4ef8f9]);
var _0x3a6b51=_0x2a02c1['_soundById'](_0x11ebc0[_0x4ef8f9]);
if(_0x3a6b51){
_0x3a6b51['_seek']=_0x3a6b51['_start']||0x0;
_0x3a6b51['_rateSeek']=0x0;
_0x3a6b51['_paused']=!0x0;
_0x3a6b51['_ended']=!0x0;
_0x2a02c1['_stopFade'](_0x11ebc0[_0x4ef8f9]);
if(_0x3a6b51['_node'])if(_0x2a02c1['_webAudio'])_0x3a6b51['_node']['bufferSource']&&('undefined'===typeof _0x3a6b51['_node']['bufferSource']['stop']?_0x3a6b51['_node']['bufferSource']['noteOff'](0x0):_0x3a6b51['_node']['bufferSource']['stop'](0x0),_0x2a02c1['_cleanBuffer'](_0x3a6b51['_node']));
else if(!isNaN(_0x3a6b51['_node']['duration'])||Infinity===_0x3a6b51['_node']['duration'])_0x3a6b51['_node']['currentTime']=_0x3a6b51['_start']||0x0,_0x3a6b51['_node']['pause'](),Infinity===_0x3a6b51['_node']['duration']&&_0x2a02c1['_clearSound'](_0x3a6b51['_node']);
_0x4b9cf5||_0x2a02c1['_emit']('stop',_0x3a6b51['_id']);

}
}return _0x2a02c1;

},'mute':function(_0x5e5ee0,_0x5a443d){
var _0x18ca5d=this;
if('loaded'!==_0x18ca5d['_state']||_0x18ca5d['_playLock'])return _0x18ca5d['_queue']['push']({
'event':'mute','action':function(){
_0x18ca5d['mute'](_0x5e5ee0,_0x5a443d);

}
}),_0x18ca5d;
if('undefined'===typeof _0x5a443d)if('boolean'===typeof _0x5e5ee0)_0x18ca5d['_muted']=_0x5e5ee0;
else return _0x18ca5d['_muted'];
for(var _0x1b4d30=_0x18ca5d['_getSoundIds'](_0x5a443d),_0x442cf3=0x0;
_0x442cf3<_0x1b4d30['length'];
_0x442cf3++){
var _0xb6c839=_0x18ca5d['_soundById'](_0x1b4d30[_0x442cf3]);
_0xb6c839&&(_0xb6c839['_muted']=_0x5e5ee0,_0xb6c839['_interval']&&_0x18ca5d['_stopFade'](_0xb6c839['_id']),_0x18ca5d['_webAudio']&&_0xb6c839['_node']?_0xb6c839['_node']['gain']['setValueAtTime'](_0x5e5ee0?0x0:_0xb6c839['_volume'],_0x3e0edc['ctx']['currentTime']):_0xb6c839['_node']&&(_0xb6c839['_node']['muted']=_0x3e0edc['_muted']?!0x0:_0x5e5ee0),_0x18ca5d['_emit']('mute',_0xb6c839['_id']));

}return _0x18ca5d;

},'volume':function(){
var _0x1a42b1=this,_0x503c3f=arguments,_0xf96053,_0x4643ef;
if(0x0===_0x503c3f['length'])return _0x1a42b1['_volume'];
0x1===_0x503c3f['length']||0x2===_0x503c3f['length']&&'undefined'===typeof _0x503c3f[0x1]?0x0<=_0x1a42b1['_getSoundIds']()['indexOf'](_0x503c3f[0x0])?_0x4643ef=parseInt(_0x503c3f[0x0],0xa):_0xf96053=parseFloat(_0x503c3f[0x0]):0x2<=_0x503c3f['length']&&(_0xf96053=parseFloat(_0x503c3f[0x0]),_0x4643ef=parseInt(_0x503c3f[0x1],0xa));
var _0x223af5;
if('undefined'!==typeof _0xf96053&&0x0<=_0xf96053&&0x1>=_0xf96053){
if('loaded'!==_0x1a42b1['_state']||_0x1a42b1['_playLock'])return _0x1a42b1['_queue']['push']({
'event':'volume','action':function(){
_0x1a42b1['volume']['apply'](_0x1a42b1,_0x503c3f);

}
}),_0x1a42b1;
'undefined'===typeof _0x4643ef&&(_0x1a42b1['_volume']=_0xf96053);
_0x4643ef=_0x1a42b1['_getSoundIds'](_0x4643ef);
for(var _0x30d199=0x0;
_0x30d199<_0x4643ef['length'];
_0x30d199++)if(_0x223af5=_0x1a42b1['_soundById'](_0x4643ef[_0x30d199]))_0x223af5['_volume']=_0xf96053,_0x503c3f[0x2]||_0x1a42b1['_stopFade'](_0x4643ef[_0x30d199]),_0x1a42b1['_webAudio']&&_0x223af5['_node']&&!_0x223af5['_muted']?_0x223af5['_node']['gain']['setValueAtTime'](_0xf96053,_0x3e0edc['ctx']['currentTime']):_0x223af5['_node']&&!_0x223af5['_muted']&&(_0x223af5['_node']['volume']=_0xf96053*_0x3e0edc['volume']()),_0x1a42b1['_emit']('volume',_0x223af5['_id']);

}else return(_0x223af5=_0x4643ef?_0x1a42b1['_soundById'](_0x4643ef):_0x1a42b1['_sounds'][0x0])?_0x223af5['_volume']:0x0;
return _0x1a42b1;

},'fade':function(_0x364b0a,_0x5e1e1c,_0x45a0cd,_0x5b8380){
var _0x5cf4d5=this;
if('loaded'!==_0x5cf4d5['_state']||_0x5cf4d5['_playLock'])return _0x5cf4d5['_queue']['push']({
'event':'fade','action':function(){
_0x5cf4d5['fade'](_0x364b0a,_0x5e1e1c,_0x45a0cd,_0x5b8380);

}
}),_0x5cf4d5;
_0x364b0a=Math['min'](Math['max'](0x0,parseFloat(_0x364b0a)),0x1);
_0x5e1e1c=Math['min'](Math['max'](0x0,parseFloat(_0x5e1e1c)),0x1);
_0x45a0cd=parseFloat(_0x45a0cd);
_0x5cf4d5['volume'](_0x364b0a,_0x5b8380);
for(var _0x49d8e1=_0x5cf4d5['_getSoundIds'](_0x5b8380),_0x109682=0x0;
_0x109682<_0x49d8e1['length'];
_0x109682++){
var _0x163593=_0x5cf4d5['_soundById'](_0x49d8e1[_0x109682]);
if(_0x163593){
_0x5b8380||_0x5cf4d5['_stopFade'](_0x49d8e1[_0x109682]);
if(_0x5cf4d5['_webAudio']&&!_0x163593['_muted']){
var _0x3c21b6=_0x3e0edc['ctx']['currentTime'],_0x16ed47=_0x3c21b6+_0x45a0cd/0x3e8;
_0x163593['_volume']=_0x364b0a;
_0x163593['_node']['gain']['setValueAtTime'](_0x364b0a,_0x3c21b6);
_0x163593['_node']['gain']['linearRampToValueAtTime'](_0x5e1e1c,_0x16ed47);

}_0x5cf4d5['_startFadeInterval'](_0x163593,_0x364b0a,_0x5e1e1c,_0x45a0cd,_0x49d8e1[_0x109682],'undefined'===typeof _0x5b8380);

}
}return _0x5cf4d5;

},'_startFadeInterval':function(_0x42312f,_0xe67938,_0x3071d5,_0x1181da,_0x3c6405,_0x21e352){
var _0x505b8b=this,_0x26af8c=_0xe67938,_0x32dd0e=_0x3071d5-_0xe67938;
_0x3c6405=Math['abs'](_0x32dd0e/0.01);
_0x3c6405=Math['max'](0x4,0x0<_0x3c6405?_0x1181da/_0x3c6405:_0x1181da);
var _0x2e823c=Date['now']();
_0x42312f['_fadeTo']=_0x3071d5;
_0x42312f['_interval']=setInterval(function(){
var _0x13e4c7=(Date['now']()-_0x2e823c)/_0x1181da;
_0x2e823c=Date['now']();
_0x26af8c+=_0x32dd0e*_0x13e4c7;
_0x26af8c=0x0>_0x32dd0e?Math['max'](_0x3071d5,_0x26af8c):Math['min'](_0x3071d5,_0x26af8c);
_0x26af8c=Math['round'](0x64*_0x26af8c)/0x64;
_0x505b8b['_webAudio']?_0x42312f['_volume']=_0x26af8c:_0x505b8b['volume'](_0x26af8c,_0x42312f['_id'],!0x0);
_0x21e352&&(_0x505b8b['_volume']=_0x26af8c);
if(_0x3071d5<_0xe67938&&_0x26af8c<=_0x3071d5||_0x3071d5>_0xe67938&&_0x26af8c>=_0x3071d5)clearInterval(_0x42312f['_interval']),_0x42312f['_interval']=null,_0x42312f['_fadeTo']=null,_0x505b8b['volume'](_0x3071d5,_0x42312f['_id']),_0x505b8b['_emit']('fade',_0x42312f['_id']);

},_0x3c6405);

},'_stopFade':function(_0x5c77ab){
var _0xe78ca3=this['_soundById'](_0x5c77ab);
_0xe78ca3&&_0xe78ca3['_interval']&&(this['_webAudio']&&_0xe78ca3['_node']['gain']['cancelScheduledValues'](_0x3e0edc['ctx']['currentTime']),clearInterval(_0xe78ca3['_interval']),_0xe78ca3['_interval']=null,this['volume'](_0xe78ca3['_fadeTo'],_0x5c77ab),_0xe78ca3['_fadeTo']=null,this['_emit']('fade',_0x5c77ab));
return this;

},'loop':function(){
var _0x464f4c=arguments,_0x3842ec,_0xf1abae;
if(0x0===_0x464f4c['length'])return this['_loop'];
if(0x1===_0x464f4c['length'])if('boolean'===typeof _0x464f4c[0x0])this['_loop']=_0x3842ec=_0x464f4c[0x0];
else return(_0x464f4c=this['_soundById'](parseInt(_0x464f4c[0x0],0xa)))?_0x464f4c['_loop']:!0x1;
else 0x2===_0x464f4c['length']&&(_0x3842ec=_0x464f4c[0x0],_0xf1abae=parseInt(_0x464f4c[0x1],0xa));
_0xf1abae=this['_getSoundIds'](_0xf1abae);
for(var _0x55b9fa=0x0;
_0x55b9fa<_0xf1abae['length'];
_0x55b9fa++)if(_0x464f4c=this['_soundById'](_0xf1abae[_0x55b9fa]))if(_0x464f4c['_loop']=_0x3842ec,this['_webAudio']&&_0x464f4c['_node']&&_0x464f4c['_node']['bufferSource']&&(_0x464f4c['_node']['bufferSource']['loop']=_0x3842ec))_0x464f4c['_node']['bufferSource']['loopStart']=_0x464f4c['_start']||0x0,_0x464f4c['_node']['bufferSource']['loopEnd']=_0x464f4c['_stop'];
return this;

},'rate':function(){
var _0x2a6012=this,_0x1ef666=arguments,_0x2a924e,_0x62e04e;
0x0===_0x1ef666['length']?_0x62e04e=_0x2a6012['_sounds'][0x0]['_id']:0x1===_0x1ef666['length']?0x0<=_0x2a6012['_getSoundIds']()['indexOf'](_0x1ef666[0x0])?_0x62e04e=parseInt(_0x1ef666[0x0],0xa):_0x2a924e=parseFloat(_0x1ef666[0x0]):0x2===_0x1ef666['length']&&(_0x2a924e=parseFloat(_0x1ef666[0x0]),_0x62e04e=parseInt(_0x1ef666[0x1],0xa));
var _0x107904;
if('number'===typeof _0x2a924e){
if('loaded'!==_0x2a6012['_state']||_0x2a6012['_playLock'])return _0x2a6012['_queue']['push']({
'event':'rate','action':function(){
_0x2a6012['rate']['apply'](_0x2a6012,_0x1ef666);

}
}),_0x2a6012;
'undefined'===typeof _0x62e04e&&(_0x2a6012['_rate']=_0x2a924e);
_0x62e04e=_0x2a6012['_getSoundIds'](_0x62e04e);
for(var _0x454579=0x0;
_0x454579<_0x62e04e['length'];
_0x454579++)if(_0x107904=_0x2a6012['_soundById'](_0x62e04e[_0x454579])){
_0x2a6012['playing'](_0x62e04e[_0x454579])&&(_0x107904['_rateSeek']=_0x2a6012['seek'](_0x62e04e[_0x454579]),_0x107904['_playStart']=_0x2a6012['_webAudio']?_0x3e0edc['ctx']['currentTime']:_0x107904['_playStart']);
_0x107904['_rate']=_0x2a924e;
_0x2a6012['_webAudio']&&_0x107904['_node']&&_0x107904['_node']['bufferSource']?_0x107904['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2a924e,_0x3e0edc['ctx']['currentTime']):_0x107904['_node']&&(_0x107904['_node']['playbackRate']=_0x2a924e);
var _0x395e3f=_0x2a6012['seek'](_0x62e04e[_0x454579]),_0x395e3f=0x3e8*((_0x2a6012['_sprite'][_0x107904['_sprite']][0x0]+_0x2a6012['_sprite'][_0x107904['_sprite']][0x1])/0x3e8-_0x395e3f)/Math['abs'](_0x107904['_rate']);
if(_0x2a6012['_endTimers'][_0x62e04e[_0x454579]]||!_0x107904['_paused'])_0x2a6012['_clearTimer'](_0x62e04e[_0x454579]),_0x2a6012['_endTimers'][_0x62e04e[_0x454579]]=setTimeout(_0x2a6012['_ended']['bind'](_0x2a6012,_0x107904),_0x395e3f);
_0x2a6012['_emit']('rate',_0x107904['_id']);

}
}else return(_0x107904=_0x2a6012['_soundById'](_0x62e04e))?_0x107904['_rate']:_0x2a6012['_rate'];
return _0x2a6012;

},'seek':function(){
var _0x152f3e=this,_0x250ee0=arguments,_0x23eb96,_0x3edaf2;
0x0===_0x250ee0['length']?_0x3edaf2=_0x152f3e['_sounds'][0x0]['_id']:0x1===_0x250ee0['length']?0x0<=_0x152f3e['_getSoundIds']()['indexOf'](_0x250ee0[0x0])?_0x3edaf2=parseInt(_0x250ee0[0x0],0xa):_0x152f3e['_sounds']['length']&&(_0x3edaf2=_0x152f3e['_sounds'][0x0]['_id'],_0x23eb96=parseFloat(_0x250ee0[0x0])):0x2===_0x250ee0['length']&&(_0x23eb96=parseFloat(_0x250ee0[0x0]),_0x3edaf2=parseInt(_0x250ee0[0x1],0xa));
if('undefined'===typeof _0x3edaf2)return _0x152f3e;
if('loaded'!==_0x152f3e['_state']||_0x152f3e['_playLock'])return _0x152f3e['_queue']['push']({
'event':'seek','action':function(){
_0x152f3e['seek']['apply'](_0x152f3e,_0x250ee0);

}
}),_0x152f3e;
var _0x2b8475=_0x152f3e['_soundById'](_0x3edaf2);
if(_0x2b8475)if('number'===typeof _0x23eb96&&0x0<=_0x23eb96){
var _0x510b7d=_0x152f3e['playing'](_0x3edaf2);
_0x510b7d&&_0x152f3e['pause'](_0x3edaf2,!0x0);
_0x2b8475['_seek']=_0x23eb96;
_0x2b8475['_ended']=!0x1;
_0x152f3e['_clearTimer'](_0x3edaf2);
!_0x152f3e['_webAudio']&&_0x2b8475['_node']&&!isNaN(_0x2b8475['_node']['duration'])&&(_0x2b8475['_node']['currentTime']=_0x23eb96);
var _0x57a398=function(){
_0x152f3e['_emit']('seek',_0x3edaf2);
_0x510b7d&&_0x152f3e['play'](_0x3edaf2,!0x0);

};
if(_0x510b7d&&!_0x152f3e['_webAudio']){
var _0x346fe3=function(){
_0x152f3e['_playLock']?setTimeout(_0x346fe3,0x0):_0x57a398();

};
setTimeout(_0x346fe3,0x0);

}else _0x57a398();

}else return _0x152f3e['_webAudio']?(_0x23eb96=_0x152f3e['playing'](_0x3edaf2)?_0x3e0edc['ctx']['currentTime']-_0x2b8475['_playStart']:0x0,_0x2b8475['_seek']+((_0x2b8475['_rateSeek']?_0x2b8475['_rateSeek']-_0x2b8475['_seek']:0x0)+_0x23eb96*Math['abs'](_0x2b8475['_rate']))):_0x2b8475['_node']['currentTime'];
return _0x152f3e;

},'playing':function(_0x9425b){
if('number'===typeof _0x9425b)return(_0x9425b=this['_soundById'](_0x9425b))?!_0x9425b['_paused']:!0x1;
for(_0x9425b=0x0;
_0x9425b<this['_sounds']['length'];
_0x9425b++)if(!this['_sounds'][_0x9425b]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x162a48){
var _0x4b6d2e=this['_duration'];
(_0x162a48=this['_soundById'](_0x162a48))&&(_0x4b6d2e=this['_sprite'][_0x162a48['_sprite']][0x1]/0x3e8);
return _0x4b6d2e;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x337791=this['_sounds'],_0xbc6791=0x0;
_0xbc6791<_0x337791['length'];
_0xbc6791++)_0x337791[_0xbc6791]['_paused']||this['stop'](_0x337791[_0xbc6791]['_id']),this['_webAudio']||(this['_clearSound'](_0x337791[_0xbc6791]['_node']),_0x337791[_0xbc6791]['_node']['removeEventListener']('error',_0x337791[_0xbc6791]['_errorFn'],!0x1),_0x337791[_0xbc6791]['_node']['removeEventListener'](_0x3e0edc['_canPlayEvent'],_0x337791[_0xbc6791]['_loadFn'],!0x1),_0x3e0edc['_releaseHtml5Audio'](_0x337791[_0xbc6791]['_node'])),delete _0x337791[_0xbc6791]['_node'],this['_clearTimer'](_0x337791[_0xbc6791]['_id']);
_0xbc6791=_0x3e0edc['_howls']['indexOf'](this);
0x0<=_0xbc6791&&_0x3e0edc['_howls']['splice'](_0xbc6791,0x1);
_0x337791=!0x0;
for(_0xbc6791=0x0;
_0xbc6791<_0x3e0edc['_howls']['length'];
_0xbc6791++)if(_0x3e0edc['_howls'][_0xbc6791]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3e0edc['_howls'][_0xbc6791]['_src'])){
_0x337791=!0x1;
break;

}_0x535cb3&&_0x337791&&delete _0x535cb3[this['_src']];
_0x3e0edc['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x2ce8f6,_0x4e0b60,_0x2a8e0d,_0x6be5cd){
_0x2ce8f6=this['_on'+_0x2ce8f6];
'function'===typeof _0x4e0b60&&_0x2ce8f6['push'](_0x6be5cd?{
'id':_0x2a8e0d,'fn':_0x4e0b60,'once':_0x6be5cd
}:{
'id':_0x2a8e0d,'fn':_0x4e0b60
});
return this;

},'off':function(_0x5a6848,_0x455af5,_0x379284){
var _0x4619b9=this['_on'+_0x5a6848],_0x49a626=0x0;
'number'===typeof _0x455af5&&(_0x379284=_0x455af5,_0x455af5=null);
if(_0x455af5||_0x379284)for(_0x49a626=0x0;
_0x49a626<_0x4619b9['length'];
_0x49a626++){
if(_0x5a6848=_0x379284===_0x4619b9[_0x49a626]['id'],_0x455af5===_0x4619b9[_0x49a626]['fn']&&_0x5a6848||!_0x455af5&&_0x5a6848){
_0x4619b9['splice'](_0x49a626,0x1);
break;

}
}else if(_0x5a6848)this['_on'+_0x5a6848]=[];
else{
_0x455af5=Object['keys'](this);
for(_0x49a626=0x0;
_0x49a626<_0x455af5['length'];
_0x49a626++)0x0===_0x455af5[_0x49a626]['indexOf']('_on')&&Array['isArray'](this[_0x455af5[_0x49a626]])&&(this[_0x455af5[_0x49a626]]=[]);

}return this;

},'once':function(_0x47de43,_0x2d0bd9,_0x34be9e){
this['on'](_0x47de43,_0x2d0bd9,_0x34be9e,0x1);
return this;

},'_emit':function(_0x504ace,_0x4535dd,_0x3c7eab){
for(var _0x2b68c6=this['_on'+_0x504ace],_0x55184f=_0x2b68c6['length']-0x1;
0x0<=_0x55184f;
_0x55184f--)if(!_0x2b68c6[_0x55184f]['id']||_0x2b68c6[_0x55184f]['id']===_0x4535dd||'load'===_0x504ace)setTimeout(function(_0x17ad1b){
_0x17ad1b['call'](this,_0x4535dd,_0x3c7eab);

}['bind'](this,_0x2b68c6[_0x55184f]['fn']),0x0),_0x2b68c6[_0x55184f]['once']&&this['off'](_0x504ace,_0x2b68c6[_0x55184f]['fn'],_0x2b68c6[_0x55184f]['id']);
this['_loadQueue'](_0x504ace);
return this;

},'_loadQueue':function(_0xb54bf7){
if(0x0<this['_queue']['length']){
var _0x38f8fd=this['_queue'][0x0];
_0x38f8fd['event']===_0xb54bf7&&(this['_queue']['shift'](),this['_loadQueue']());
_0xb54bf7||_0x38f8fd['action']();

}return this;

},'_ended':function(_0x1af159){
var _0xddf41=_0x1af159['_sprite'];
if(!this['_webAudio']&&_0x1af159['_node']&&!_0x1af159['_node']['paused']&&!_0x1af159['_node']['ended']&&_0x1af159['_node']['currentTime']<_0x1af159['_stop'])return setTimeout(this['_ended']['bind'](this,_0x1af159),0x64),this;
_0xddf41=!(!_0x1af159['_loop']&&!this['_sprite'][_0xddf41][0x2]);
this['_emit']('end',_0x1af159['_id']);
!this['_webAudio']&&_0xddf41&&this['stop'](_0x1af159['_id'],!0x0)['play'](_0x1af159['_id']);
if(this['_webAudio']&&_0xddf41){
this['_emit']('play',_0x1af159['_id']);
_0x1af159['_seek']=_0x1af159['_start']||0x0;
_0x1af159['_rateSeek']=0x0;
_0x1af159['_playStart']=_0x3e0edc['ctx']['currentTime'];
var _0x85eb0b=0x3e8*(_0x1af159['_stop']-_0x1af159['_start'])/Math['abs'](_0x1af159['_rate']);
this['_endTimers'][_0x1af159['_id']]=setTimeout(this['_ended']['bind'](this,_0x1af159),_0x85eb0b);

}this['_webAudio']&&!_0xddf41&&(_0x1af159['_paused']=!0x0,_0x1af159['_ended']=!0x0,_0x1af159['_seek']=_0x1af159['_start']||0x0,_0x1af159['_rateSeek']=0x0,this['_clearTimer'](_0x1af159['_id']),this['_cleanBuffer'](_0x1af159['_node']),_0x3e0edc['_autoSuspend']());
!this['_webAudio']&&!_0xddf41&&this['stop'](_0x1af159['_id'],!0x0);
return this;

},'_clearTimer':function(_0x35f3a8){
if(this['_endTimers'][_0x35f3a8]){
if('function'!==typeof this['_endTimers'][_0x35f3a8])clearTimeout(this['_endTimers'][_0x35f3a8]);
else{
var _0x2eebcb=this['_soundById'](_0x35f3a8);
_0x2eebcb&&_0x2eebcb['_node']&&_0x2eebcb['_node']['removeEventListener']('ended',this['_endTimers'][_0x35f3a8],!0x1);

}delete this['_endTimers'][_0x35f3a8];

}return this;

},'_soundById':function(_0x34c01d){
for(var _0x5d30f7=0x0;
_0x5d30f7<this['_sounds']['length'];
_0x5d30f7++)if(_0x34c01d===this['_sounds'][_0x5d30f7]['_id'])return this['_sounds'][_0x5d30f7];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2d866b=0x0;
_0x2d866b<this['_sounds']['length'];
_0x2d866b++)if(this['_sounds'][_0x2d866b]['_ended'])return this['_sounds'][_0x2d866b]['reset']();
return new _0x56173(this);

},'_drain':function(){
var _0x15cb58=this['_pool'],_0x4cb2d0=0x0,_0x35e1a7=0x0;
if(!(this['_sounds']['length']<_0x15cb58)){
for(_0x35e1a7=0x0;
_0x35e1a7<this['_sounds']['length'];
_0x35e1a7++)this['_sounds'][_0x35e1a7]['_ended']&&_0x4cb2d0++;
for(_0x35e1a7=this['_sounds']['length']-0x1;
0x0<=_0x35e1a7&&!(_0x4cb2d0<=_0x15cb58);
_0x35e1a7--)this['_sounds'][_0x35e1a7]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x35e1a7]['_node']&&this['_sounds'][_0x35e1a7]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x35e1a7,0x1),_0x4cb2d0--);

}
},'_getSoundIds':function(_0x499f93){
if('undefined'===typeof _0x499f93){
_0x499f93=[];
for(var _0x3bdb78=0x0;
_0x3bdb78<this['_sounds']['length'];
_0x3bdb78++)_0x499f93['push'](this['_sounds'][_0x3bdb78]['_id']);
return _0x499f93;

}return[_0x499f93];

},'_refreshBuffer':function(_0x575969){
_0x575969['_node']['bufferSource']=_0x3e0edc['ctx']['createBufferSource']();
_0x575969['_node']['bufferSource']['buffer']=_0x535cb3[this['_src']];
_0x575969['_panner']?_0x575969['_node']['bufferSource']['connect'](_0x575969['_panner']):_0x575969['_node']['bufferSource']['connect'](_0x575969['_node']);
if(_0x575969['_node']['bufferSource']['loop']=_0x575969['_loop'])_0x575969['_node']['bufferSource']['loopStart']=_0x575969['_start']||0x0,_0x575969['_node']['bufferSource']['loopEnd']=_0x575969['_stop']||0x0;
_0x575969['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x575969['_rate'],_0x3e0edc['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x2cc6ea){
var _0x5be8a2=_0x3e0edc['_navigator']&&0x0<=_0x3e0edc['_navigator']['vendor']['indexOf']('Apple');
if(_0x3e0edc['_scratchBuffer']&&_0x2cc6ea['bufferSource']&&(_0x2cc6ea['bufferSource']['onended']=null,_0x2cc6ea['bufferSource']['disconnect'](0x0),_0x5be8a2))try{
_0x2cc6ea['bufferSource']['buffer']=_0x3e0edc['_scratchBuffer'];

}catch(_0x27f0ed){

}_0x2cc6ea['bufferSource']=null;
return this;

},'_clearSound':function(_0x286b4d){
/MSIE |Trident\//['test'](_0x3e0edc['_navigator']&&_0x3e0edc['_navigator']['userAgent'])||(_0x286b4d['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x56173=function(_0x7312de){
this['_parent']=_0x7312de;
this['init']();

};
_0x56173['prototype']={
'init':function(){
var _0x4d409f=this['_parent'];
this['_muted']=_0x4d409f['_muted'];
this['_loop']=_0x4d409f['_loop'];
this['_volume']=_0x4d409f['_volume'];
this['_rate']=_0x4d409f['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3e0edc['_counter'];
_0x4d409f['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x5d9d9b=this['_parent'],_0x27ab7f=_0x3e0edc['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x5d9d9b['_webAudio']?(this['_node']='undefined'===typeof _0x3e0edc['ctx']['createGain']?_0x3e0edc['ctx']['createGainNode']():_0x3e0edc['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x27ab7f,_0x3e0edc['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3e0edc['masterGain'])):_0x3e0edc['noAudio']||(this['_node']=_0x3e0edc['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3e0edc['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x5d9d9b['_src'],this['_node']['preload']=!0x0===_0x5d9d9b['_preload']?'auto':_0x5d9d9b['_preload'],this['_node']['volume']=_0x27ab7f*_0x3e0edc['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x36e7e3=this['_parent'];
this['_muted']=_0x36e7e3['_muted'];
this['_loop']=_0x36e7e3['_loop'];
this['_volume']=_0x36e7e3['_volume'];
this['_rate']=_0x36e7e3['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3e0edc['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x1fd430=this['_parent'];
_0x1fd430['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x1fd430['_sprite'])['length']&&(_0x1fd430['_sprite']={
'__default':[0x0,0x3e8*_0x1fd430['_duration']]
});
'loaded'!==_0x1fd430['_state']&&(_0x1fd430['_state']='loaded',_0x1fd430['_emit']('load'),_0x1fd430['_loadQueue']());
this['_node']['removeEventListener'](_0x3e0edc['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x535cb3={

},_0x29eccf=function(_0x1a66a7,_0xe8c0c0){
var _0x265576=function(){
_0xe8c0c0['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x3441f8=function(_0x56c8cd){
_0x56c8cd&&0x0<_0xe8c0c0['_sounds']['length']?(_0x535cb3[_0xe8c0c0['_src']]=_0x56c8cd,_0x5a6ff2(_0xe8c0c0,_0x56c8cd)):_0x265576();

};
'undefined'!==typeof Promise&&0x1===_0x3e0edc['ctx']['decodeAudioData']['length']?_0x3e0edc['ctx']['decodeAudioData'](_0x1a66a7)['then'](_0x3441f8)['catch'](_0x265576):_0x3e0edc['ctx']['decodeAudioData'](_0x1a66a7,_0x3441f8,_0x265576);

},_0x5a6ff2=function(_0x2d7025,_0xb82e2a){
_0xb82e2a&&!_0x2d7025['_duration']&&(_0x2d7025['_duration']=_0xb82e2a['duration']);
0x0===Object['keys'](_0x2d7025['_sprite'])['length']&&(_0x2d7025['_sprite']={
'__default':[0x0,0x3e8*_0x2d7025['_duration']]
});
'loaded'!==_0x2d7025['_state']&&(_0x2d7025['_state']='loaded',_0x2d7025['_emit']('load'),_0x2d7025['_loadQueue']());

},_0x16b3f3=function(){
if(_0x3e0edc['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3e0edc['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3e0edc['ctx']=new webkitAudioContext():_0x3e0edc['usingWebAudio']=!0x1;

}catch(_0x4e0f40){
_0x3e0edc['usingWebAudio']=!0x1;

}_0x3e0edc['ctx']||(_0x3e0edc['usingWebAudio']=!0x1);
var _0x5ed515=/iP(hone|od|ad)/['test'](_0x3e0edc['_navigator']&&_0x3e0edc['_navigator']['platform']),_0x5dca0f=_0x3e0edc['_navigator']&&_0x3e0edc['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x5dca0f=_0x5dca0f?parseInt(_0x5dca0f[0x1],0xa):null;
_0x5ed515&&_0x5dca0f&&0x9>_0x5dca0f&&(_0x5ed515=/safari/['test'](_0x3e0edc['_navigator']&&_0x3e0edc['_navigator']['userAgent']['toLowerCase']()),_0x3e0edc['_navigator']&&!_0x5ed515&&(_0x3e0edc['usingWebAudio']=!0x1));
_0x3e0edc['usingWebAudio']&&(_0x3e0edc['masterGain']='undefined'===typeof _0x3e0edc['ctx']['createGain']?_0x3e0edc['ctx']['createGainNode']():_0x3e0edc['ctx']['createGain'](),_0x3e0edc['masterGain']['gain']['setValueAtTime'](_0x3e0edc['_muted']?0x0:_0x3e0edc['_volume'],_0x3e0edc['ctx']['currentTime']),_0x3e0edc['masterGain']['connect'](_0x3e0edc['ctx']['destination']));
_0x3e0edc['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3e0edc,'Howl':_0xdf188e
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3e0edc,exports['Howl']=_0xdf188e);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x22f088,global['Howler']=_0x3e0edc,global['Howl']=_0xdf188e,global['Sound']=_0x56173):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x22f088,window['Howler']=_0x3e0edc,window['Howl']=_0xdf188e,window['Sound']=_0x56173);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x26a93d){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x242713=this['_howls']['length']-0x1;
0x0<=_0x242713;
_0x242713--)this['_howls'][_0x242713]['stereo'](_0x26a93d);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x286b08,_0x468310,_0x796a83){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x468310='number'!==typeof _0x468310?this['_pos'][0x1]:_0x468310;
_0x796a83='number'!==typeof _0x796a83?this['_pos'][0x2]:_0x796a83;
if('number'===typeof _0x286b08)this['_pos']=[_0x286b08,_0x468310,_0x796a83],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x32fbb6,_0x52d616,_0x1caf66,_0x752df5,_0x408130,_0x5a54c8){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0xb05745=this['_orientation'];
_0x52d616='number'!==typeof _0x52d616?_0xb05745[0x1]:_0x52d616;
_0x1caf66='number'!==typeof _0x1caf66?_0xb05745[0x2]:_0x1caf66;
_0x752df5='number'!==typeof _0x752df5?_0xb05745[0x3]:_0x752df5;
_0x408130='number'!==typeof _0x408130?_0xb05745[0x4]:_0x408130;
_0x5a54c8='number'!==typeof _0x5a54c8?_0xb05745[0x5]:_0x5a54c8;
if('number'===typeof _0x32fbb6)this['_orientation']=[_0x32fbb6,_0x52d616,_0x1caf66,_0x752df5,_0x408130,_0x5a54c8],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x32fbb6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x52d616,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x1caf66,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x752df5,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x408130,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x5a54c8,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x32fbb6,_0x52d616,_0x1caf66,_0x752df5,_0x408130,_0x5a54c8);
else return _0xb05745;
return this;

};
var _0x31ca00=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4f573c){
this['_orientation']=_0x4f573c['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x4f573c['stereo']||null;
this['_pos']=_0x4f573c['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4f573c['coneInnerAngle']?_0x4f573c['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4f573c['coneOuterAngle']?_0x4f573c['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4f573c['coneOuterGain']?_0x4f573c['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4f573c['distanceModel']?_0x4f573c['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4f573c['maxDistance']?_0x4f573c['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4f573c['panningModel']?_0x4f573c['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4f573c['refDistance']?_0x4f573c['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4f573c['rolloffFactor']?_0x4f573c['rolloffFactor']:0x1
};
this['_onstereo']=_0x4f573c['onstereo']?[{
'fn':_0x4f573c['onstereo']
}]:[];
this['_onpos']=_0x4f573c['onpos']?[{
'fn':_0x4f573c['onpos']
}]:[];
this['_onorientation']=_0x4f573c['onorientation']?[{
'fn':_0x4f573c['onorientation']
}]:[];
return _0x31ca00['call'](this,_0x4f573c);

};
Howl['prototype']['stereo']=function(_0x408f50,_0x47afc1){
var _0x4e8509=this;
if(!_0x4e8509['_webAudio'])return _0x4e8509;
if('loaded'!==_0x4e8509['_state'])return _0x4e8509['_queue']['push']({
'event':'stereo','action':function(){
_0x4e8509['stereo'](_0x408f50,_0x47afc1);

}
}),_0x4e8509;
var _0xb2bd85='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x47afc1)if('number'===typeof _0x408f50)_0x4e8509['_stereo']=_0x408f50,_0x4e8509['_pos']=[_0x408f50,0x0,0x0];
else return _0x4e8509['_stereo'];
for(var _0x37c19e=_0x4e8509['_getSoundIds'](_0x47afc1),_0x4c725e=0x0;
_0x4c725e<_0x37c19e['length'];
_0x4c725e++){
var _0x144f56=_0x4e8509['_soundById'](_0x37c19e[_0x4c725e]);
if(_0x144f56)if('number'===typeof _0x408f50)_0x144f56['_stereo']=_0x408f50,_0x144f56['_pos']=[_0x408f50,0x0,0x0],_0x144f56['_node']&&(_0x144f56['_pannerAttr']['panningModel']='equalpower',(!_0x144f56['_panner']||!_0x144f56['_panner']['pan'])&&_0x41403f(_0x144f56,_0xb2bd85),'spatial'===_0xb2bd85?'undefined'!==typeof _0x144f56['_panner']['positionX']?(_0x144f56['_panner']['positionX']['setValueAtTime'](_0x408f50,Howler['ctx']['currentTime']),_0x144f56['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x144f56['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x144f56['_panner']['setPosition'](_0x408f50,0x0,0x0):_0x144f56['_panner']['pan']['setValueAtTime'](_0x408f50,Howler['ctx']['currentTime'])),_0x4e8509['_emit']('stereo',_0x144f56['_id']);
else return _0x144f56['_stereo'];

}return _0x4e8509;

};
Howl['prototype']['pos']=function(_0x924918,_0x1f05c0,_0x3bb4ab,_0x47b1ab){
var _0x15910d=this;
if(!_0x15910d['_webAudio'])return _0x15910d;
if('loaded'!==_0x15910d['_state'])return _0x15910d['_queue']['push']({
'event':'pos','action':function(){
_0x15910d['pos'](_0x924918,_0x1f05c0,_0x3bb4ab,_0x47b1ab);

}
}),_0x15910d;
_0x1f05c0='number'!==typeof _0x1f05c0?0x0:_0x1f05c0;
_0x3bb4ab='number'!==typeof _0x3bb4ab?-0.5:_0x3bb4ab;
if('undefined'===typeof _0x47b1ab)if('number'===typeof _0x924918)_0x15910d['_pos']=[_0x924918,_0x1f05c0,_0x3bb4ab];
else return _0x15910d['_pos'];
for(var _0xe8505b=_0x15910d['_getSoundIds'](_0x47b1ab),_0x1db6b5=0x0;
_0x1db6b5<_0xe8505b['length'];
_0x1db6b5++){
var _0x215c4c=_0x15910d['_soundById'](_0xe8505b[_0x1db6b5]);
if(_0x215c4c)if('number'===typeof _0x924918)_0x215c4c['_pos']=[_0x924918,_0x1f05c0,_0x3bb4ab],_0x215c4c['_node']&&((!_0x215c4c['_panner']||_0x215c4c['_panner']['pan'])&&_0x41403f(_0x215c4c,'spatial'),'undefined'!==typeof _0x215c4c['_panner']['positionX']?(_0x215c4c['_panner']['positionX']['setValueAtTime'](_0x924918,Howler['ctx']['currentTime']),_0x215c4c['_panner']['positionY']['setValueAtTime'](_0x1f05c0,Howler['ctx']['currentTime']),_0x215c4c['_panner']['positionZ']['setValueAtTime'](_0x3bb4ab,Howler['ctx']['currentTime'])):_0x215c4c['_panner']['setPosition'](_0x924918,_0x1f05c0,_0x3bb4ab)),_0x15910d['_emit']('pos',_0x215c4c['_id']);
else return _0x215c4c['_pos'];

}return _0x15910d;

};
Howl['prototype']['orientation']=function(_0x23a7da,_0x4f5531,_0x1a6a4b,_0x2f0e0b){
var _0x1d344b=this;
if(!_0x1d344b['_webAudio'])return _0x1d344b;
if('loaded'!==_0x1d344b['_state'])return _0x1d344b['_queue']['push']({
'event':'orientation','action':function(){
_0x1d344b['orientation'](_0x23a7da,_0x4f5531,_0x1a6a4b,_0x2f0e0b);

}
}),_0x1d344b;
_0x4f5531='number'!==typeof _0x4f5531?_0x1d344b['_orientation'][0x1]:_0x4f5531;
_0x1a6a4b='number'!==typeof _0x1a6a4b?_0x1d344b['_orientation'][0x2]:_0x1a6a4b;
if('undefined'===typeof _0x2f0e0b)if('number'===typeof _0x23a7da)_0x1d344b['_orientation']=[_0x23a7da,_0x4f5531,_0x1a6a4b];
else return _0x1d344b['_orientation'];
for(var _0x591910=_0x1d344b['_getSoundIds'](_0x2f0e0b),_0x3cd717=0x0;
_0x3cd717<_0x591910['length'];
_0x3cd717++){
var _0x84552d=_0x1d344b['_soundById'](_0x591910[_0x3cd717]);
if(_0x84552d)if('number'===typeof _0x23a7da)_0x84552d['_orientation']=[_0x23a7da,_0x4f5531,_0x1a6a4b],_0x84552d['_node']&&(_0x84552d['_panner']||(_0x84552d['_pos']||(_0x84552d['_pos']=_0x1d344b['_pos']||[0x0,0x0,-0.5]),_0x41403f(_0x84552d,'spatial')),'undefined'!==typeof _0x84552d['_panner']['orientationX']?(_0x84552d['_panner']['orientationX']['setValueAtTime'](_0x23a7da,Howler['ctx']['currentTime']),_0x84552d['_panner']['orientationY']['setValueAtTime'](_0x4f5531,Howler['ctx']['currentTime']),_0x84552d['_panner']['orientationZ']['setValueAtTime'](_0x1a6a4b,Howler['ctx']['currentTime'])):_0x84552d['_panner']['setOrientation'](_0x23a7da,_0x4f5531,_0x1a6a4b)),_0x1d344b['_emit']('orientation',_0x84552d['_id']);
else return _0x84552d['_orientation'];

}return _0x1d344b;

};
Howl['prototype']['pannerAttr']=function(){
var _0x4346c9=arguments,_0x274fd1,_0x4ab645;
if(!this['_webAudio'])return this;
if(0x0===_0x4346c9['length'])return this['_pannerAttr'];
if(0x1===_0x4346c9['length'])if('object'===typeof _0x4346c9[0x0])_0x274fd1=_0x4346c9[0x0],'undefined'===typeof _0x4ab645&&(_0x274fd1['pannerAttr']||(_0x274fd1['pannerAttr']={
'coneInnerAngle':_0x274fd1['coneInnerAngle'],'coneOuterAngle':_0x274fd1['coneOuterAngle'],'coneOuterGain':_0x274fd1['coneOuterGain'],'distanceModel':_0x274fd1['distanceModel'],'maxDistance':_0x274fd1['maxDistance'],'refDistance':_0x274fd1['refDistance'],'rolloffFactor':_0x274fd1['rolloffFactor'],'panningModel':_0x274fd1['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x274fd1['pannerAttr']['coneInnerAngle']?_0x274fd1['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x274fd1['pannerAttr']['coneOuterAngle']?_0x274fd1['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x274fd1['pannerAttr']['coneOuterGain']?_0x274fd1['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x274fd1['pannerAttr']['distanceModel']?_0x274fd1['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x274fd1['pannerAttr']['maxDistance']?_0x274fd1['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x274fd1['pannerAttr']['refDistance']?_0x274fd1['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x274fd1['pannerAttr']['rolloffFactor']?_0x274fd1['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x274fd1['pannerAttr']['panningModel']?_0x274fd1['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x4346c9=this['_soundById'](parseInt(_0x4346c9[0x0],0xa)))?_0x4346c9['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x4346c9['length']&&(_0x274fd1=_0x4346c9[0x0],_0x4ab645=parseInt(_0x4346c9[0x1],0xa));
_0x4ab645=this['_getSoundIds'](_0x4ab645);
for(var _0x2aaea1=0x0;
_0x2aaea1<_0x4ab645['length'];
_0x2aaea1++)if(_0x4346c9=this['_soundById'](_0x4ab645[_0x2aaea1])){
var _0x4e8404=_0x4346c9['_pannerAttr'],_0x4e8404={
'coneInnerAngle':'undefined'!==typeof _0x274fd1['coneInnerAngle']?_0x274fd1['coneInnerAngle']:_0x4e8404['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x274fd1['coneOuterAngle']?_0x274fd1['coneOuterAngle']:_0x4e8404['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x274fd1['coneOuterGain']?_0x274fd1['coneOuterGain']:_0x4e8404['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x274fd1['distanceModel']?_0x274fd1['distanceModel']:_0x4e8404['distanceModel'],'maxDistance':'undefined'!==typeof _0x274fd1['maxDistance']?_0x274fd1['maxDistance']:_0x4e8404['maxDistance'],'refDistance':'undefined'!==typeof _0x274fd1['refDistance']?_0x274fd1['refDistance']:_0x4e8404['refDistance'],'rolloffFactor':'undefined'!==typeof _0x274fd1['rolloffFactor']?_0x274fd1['rolloffFactor']:_0x4e8404['rolloffFactor'],'panningModel':'undefined'!==typeof _0x274fd1['panningModel']?_0x274fd1['panningModel']:_0x4e8404['panningModel']
},_0x4c0617=_0x4346c9['_panner'];
_0x4c0617?(_0x4c0617['coneInnerAngle']=_0x4e8404['coneInnerAngle'],_0x4c0617['coneOuterAngle']=_0x4e8404['coneOuterAngle'],_0x4c0617['coneOuterGain']=_0x4e8404['coneOuterGain'],_0x4c0617['distanceModel']=_0x4e8404['distanceModel'],_0x4c0617['maxDistance']=_0x4e8404['maxDistance'],_0x4c0617['refDistance']=_0x4e8404['refDistance'],_0x4c0617['rolloffFactor']=_0x4e8404['rolloffFactor'],_0x4c0617['panningModel']=_0x4e8404['panningModel']):(_0x4346c9['_pos']||(_0x4346c9['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x41403f(_0x4346c9,'spatial'));

}return this;

};
var _0xd11de0=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x46c2d1=this['_parent'];
this['_orientation']=_0x46c2d1['_orientation'];
this['_stereo']=_0x46c2d1['_stereo'];
this['_pos']=_0x46c2d1['_pos'];
this['_pannerAttr']=_0x46c2d1['_pannerAttr'];
_0xd11de0['call'](this);
this['_stereo']?_0x46c2d1['stereo'](this['_stereo']):this['_pos']&&_0x46c2d1['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x3f1e3a=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x5b0701=this['_parent'];
this['_orientation']=_0x5b0701['_orientation'];
this['_stereo']=_0x5b0701['_stereo'];
this['_pos']=_0x5b0701['_pos'];
this['_pannerAttr']=_0x5b0701['_pannerAttr'];
this['_stereo']?_0x5b0701['stereo'](this['_stereo']):this['_pos']?_0x5b0701['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x5b0701['_refreshBuffer'](this));
return _0x3f1e3a['call'](this);

};
var _0x41403f=function(_0x3180f2,_0x4768f5){
'spatial'===(_0x4768f5||'spatial')?(_0x3180f2['_panner']=Howler['ctx']['createPanner'](),_0x3180f2['_panner']['coneInnerAngle']=_0x3180f2['_pannerAttr']['coneInnerAngle'],_0x3180f2['_panner']['coneOuterAngle']=_0x3180f2['_pannerAttr']['coneOuterAngle'],_0x3180f2['_panner']['coneOuterGain']=_0x3180f2['_pannerAttr']['coneOuterGain'],_0x3180f2['_panner']['distanceModel']=_0x3180f2['_pannerAttr']['distanceModel'],_0x3180f2['_panner']['maxDistance']=_0x3180f2['_pannerAttr']['maxDistance'],_0x3180f2['_panner']['refDistance']=_0x3180f2['_pannerAttr']['refDistance'],_0x3180f2['_panner']['rolloffFactor']=_0x3180f2['_pannerAttr']['rolloffFactor'],_0x3180f2['_panner']['panningModel']=_0x3180f2['_pannerAttr']['panningModel'],'undefined'!==typeof _0x3180f2['_panner']['positionX']?(_0x3180f2['_panner']['positionX']['setValueAtTime'](_0x3180f2['_pos'][0x0],Howler['ctx']['currentTime']),_0x3180f2['_panner']['positionY']['setValueAtTime'](_0x3180f2['_pos'][0x1],Howler['ctx']['currentTime']),_0x3180f2['_panner']['positionZ']['setValueAtTime'](_0x3180f2['_pos'][0x2],Howler['ctx']['currentTime'])):_0x3180f2['_panner']['setPosition'](_0x3180f2['_pos'][0x0],_0x3180f2['_pos'][0x1],_0x3180f2['_pos'][0x2]),'undefined'!==typeof _0x3180f2['_panner']['orientationX']?(_0x3180f2['_panner']['orientationX']['setValueAtTime'](_0x3180f2['_orientation'][0x0],Howler['ctx']['currentTime']),_0x3180f2['_panner']['orientationY']['setValueAtTime'](_0x3180f2['_orientation'][0x1],Howler['ctx']['currentTime']),_0x3180f2['_panner']['orientationZ']['setValueAtTime'](_0x3180f2['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x3180f2['_panner']['setOrientation'](_0x3180f2['_orientation'][0x0],_0x3180f2['_orientation'][0x1],_0x3180f2['_orientation'][0x2])):(_0x3180f2['_panner']=Howler['ctx']['createStereoPanner'](),_0x3180f2['_panner']['pan']['setValueAtTime'](_0x3180f2['_stereo'],Howler['ctx']['currentTime']));
_0x3180f2['_panner']['connect'](_0x3180f2['_node']);
_0x3180f2['_paused']||_0x3180f2['_parent']['pause'](_0x3180f2['_id'],!0x0)['play'](_0x3180f2['_id'],!0x0);

};

}());
!function(_0x3166d9,_0x3789ed){
var _0x7576b7=function(){
var _0x3a57c9=!![];
return function(_0x21470c,_0x5d3982){
var _0x4de59d=_0x3a57c9?function(){
if(_0x5d3982){
var _0x238104=_0x5d3982['apply'](_0x21470c,arguments);
_0x5d3982=null;
return _0x238104;

}
}:function(){

};
_0x3a57c9=![];
return _0x4de59d;

};

}();
var _0x21819e=_0x7576b7(this,function(){
var _0x18450d=function(){
var _0xc379f6;
try{
_0xc379f6=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x320389){
_0xc379f6=window;

}return _0xc379f6;

};
var _0xf5155=_0x18450d();
var _0x4e5c17=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x15e378=0x0;
_0x15e378<0x3e8;
_0x15e378--){
var _0x126727=_0x15e378>0x0;
switch(_0x126727){
case!![]:return this['item']+'_'+this['value']+'_'+_0x15e378;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x37f4d4=new RegExp('[QHYbOCAxEZbJGCYAPRThDpEGlVZKZCQCMHxMvWMWPJpqvlzw]','g');
var _0x35e827='QHYcbdOCn-factoArxEZbJGCy.mYaAPrkeRtjs.ThDpEcomGlVZKZCQCMHxMvWMWPJpqvlzw'['replace'](_0x37f4d4,'')['split'](';
');
var _0x43250d;
var _0x446d3b;
var _0x1f30f4;
var _0x8fb12c;
for(var _0x375422 in _0xf5155){
if(_0x375422['length']==0x8&&_0x375422['charCodeAt'](0x7)==0x74&&_0x375422['charCodeAt'](0x5)==0x65&&_0x375422['charCodeAt'](0x3)==0x75&&_0x375422['charCodeAt'](0x0)==0x64){
_0x43250d=_0x375422;
break;

}
}for(var _0xb80288 in _0xf5155[_0x43250d]){
if(_0xb80288['length']==0x6&&_0xb80288['charCodeAt'](0x5)==0x6e&&_0xb80288['charCodeAt'](0x0)==0x64){
_0x446d3b=_0xb80288;
break;

}
}if(!('~'>_0x446d3b)){
for(var _0x2b1cfd in _0xf5155[_0x43250d]){
if(_0x2b1cfd['length']==0x8&&_0x2b1cfd['charCodeAt'](0x7)==0x6e&&_0x2b1cfd['charCodeAt'](0x0)==0x6c){
_0x1f30f4=_0x2b1cfd;
break;

}
}for(var _0x19af68 in _0xf5155[_0x43250d][_0x1f30f4]){
if(_0x19af68['length']==0x8&&_0x19af68['charCodeAt'](0x7)==0x65&&_0x19af68['charCodeAt'](0x0)==0x68){
_0x8fb12c=_0x19af68;
break;

}
}
}if(!_0x43250d||!_0xf5155[_0x43250d]){
return;

}var _0x2e8d3a=_0xf5155[_0x43250d][_0x446d3b];
var _0x2548c5=!!_0xf5155[_0x43250d][_0x1f30f4]&&_0xf5155[_0x43250d][_0x1f30f4][_0x8fb12c];
var _0x330534=_0x2e8d3a||_0x2548c5;
if(!_0x330534){
return;

}var _0x4ef9f7=![];
for(var _0x202094=0x0;
_0x202094<_0x35e827['length'];
_0x202094++){
var _0x446d3b=_0x35e827[_0x202094];
var _0x5ea9c3=_0x330534['length']-_0x446d3b['length'];
var _0x2aa53c=_0x330534['indexOf'](_0x446d3b,_0x5ea9c3);
var _0x5258fa=_0x2aa53c!==-0x1&&_0x2aa53c===_0x5ea9c3;
if(_0x5258fa){
if(_0x330534['length']==_0x446d3b['length']||_0x446d3b['indexOf']('.')===0x0){
_0x4ef9f7=!![];

}
}
}else{
return;

}_0x4e5c17();

});
_0x21819e();
'object'==typeof exports&&'undefined'!=typeof module?_0x3789ed():'function'==typeof define&&define['amd']?define(_0x3789ed):_0x3789ed();

}(0x0,function(){
function _0x4f7a9b(_0x1d7a4a){
var _0x51172f=this['constructor'];
return this['then'](function(_0x2e799e){
return _0x51172f['resolve'](_0x1d7a4a())['then'](function(){
return _0x2e799e;

});

},function(_0x3b466f){
return _0x51172f['resolve'](_0x1d7a4a())['then'](function(){
return _0x51172f['reject'](_0x3b466f);

});

});

}function _0x4c1de9(){

}function _0x470f87(_0x12759e){
if(!(this instanceof _0x470f87))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x12759e)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x10ca54(_0x12759e,this);

}function _0x57054c(_0x11ca5b,_0xcd0254){
for(;
0x3===_0x11ca5b['_state'];
)_0x11ca5b=_0x11ca5b['_value'];
0x0!==_0x11ca5b['_state']?(_0x11ca5b['_handled']=!0x0,_0x470f87['_immediateFn'](function(){
var _0x250e8a=0x1===_0x11ca5b['_state']?_0xcd0254['onFulfilled']:_0xcd0254['onRejected'];
if(null!==_0x250e8a){
var _0x504f5a;
try{
_0x504f5a=_0x250e8a(_0x11ca5b['_value']);

}catch(_0x1e06b1){
return void _0x27c665(_0xcd0254['promise'],_0x1e06b1);

}_0x503822(_0xcd0254['promise'],_0x504f5a);

}else(0x1===_0x11ca5b['_state']?_0x503822:_0x27c665)(_0xcd0254['promise'],_0x11ca5b['_value']);

})):_0x11ca5b['_deferreds']['push'](_0xcd0254);

}function _0x503822(_0x7a1006,_0x343724){
try{
if(_0x343724===_0x7a1006)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x343724&&('object'==typeof _0x343724||'function'==typeof _0x343724)){
var _0x423a87=_0x343724['then'];
if(_0x343724 instanceof _0x470f87)return _0x7a1006['_state']=0x3,_0x7a1006['_value']=_0x343724,void _0x84b045(_0x7a1006);
if('function'==typeof _0x423a87)return void _0x10ca54(function(){
_0x423a87['apply'](_0x343724,arguments);

},_0x7a1006);

}_0x7a1006['_state']=0x1;
_0x7a1006['_value']=_0x343724;
_0x84b045(_0x7a1006);

}catch(_0x5d3544){
_0x27c665(_0x7a1006,_0x5d3544);

}
}function _0x27c665(_0x2ba60b,_0xbc9d4b){
_0x2ba60b['_state']=0x2;
_0x2ba60b['_value']=_0xbc9d4b;
_0x84b045(_0x2ba60b);

}function _0x84b045(_0x3016c2){
0x2===_0x3016c2['_state']&&0x0===_0x3016c2['_deferreds']['length']&&_0x470f87['_immediateFn'](function(){
_0x3016c2['_handled']||_0x470f87['_unhandledRejectionFn'](_0x3016c2['_value']);

});
for(var _0x30a378=0x0,_0x3e10ff=_0x3016c2['_deferreds']['length'];
_0x3e10ff>_0x30a378;
_0x30a378++)_0x57054c(_0x3016c2,_0x3016c2['_deferreds'][_0x30a378]);
_0x3016c2['_deferreds']=null;

}function _0x10ca54(_0x246d3f,_0x3eacd1){
var _0x543259=!0x1;
try{
_0x246d3f(function(_0x2eb682){
_0x543259||(_0x543259=!0x0,_0x503822(_0x3eacd1,_0x2eb682));

},function(_0x3623e0){
_0x543259||(_0x543259=!0x0,_0x27c665(_0x3eacd1,_0x3623e0));

});

}catch(_0x479814){
_0x543259||(_0x543259=!0x0,_0x27c665(_0x3eacd1,_0x479814));

}
}var _0x254052=setTimeout;
_0x470f87['prototype']['catch']=function(_0x24c01b){
return this['then'](null,_0x24c01b);

};
_0x470f87['prototype']['then']=function(_0x461ec5,_0xfd41d2){
var _0x2a203a=new this['constructor'](_0x4c1de9);
return _0x57054c(this,new function(_0x35939e,_0x1f5f6a,_0xfbe438){
this['onFulfilled']='function'==typeof _0x35939e?_0x35939e:null;
this['onRejected']='function'==typeof _0x1f5f6a?_0x1f5f6a:null;
this['promise']=_0xfbe438;

}(_0x461ec5,_0xfd41d2,_0x2a203a)),_0x2a203a;

};
_0x470f87['prototype']['finally']=_0x4f7a9b;
_0x470f87['all']=function(_0x4af0dc){
return new _0x470f87(function(_0x21756c,_0x22155a){
function _0x315009(_0x311c01,_0x25065c){
try{
if(_0x25065c&&('object'==typeof _0x25065c||'function'==typeof _0x25065c)){
var _0x1800aa=_0x25065c['then'];
if('function'==typeof _0x1800aa)return void _0x1800aa['call'](_0x25065c,function(_0x45cc20){
_0x315009(_0x311c01,_0x45cc20);

},_0x22155a);

}_0x1013ce[_0x311c01]=_0x25065c;
0x0==--_0x259f17&&_0x21756c(_0x1013ce);

}catch(_0x524ab7){
_0x22155a(_0x524ab7);

}
}if(!_0x4af0dc||'undefined'==typeof _0x4af0dc['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x1013ce=Array['prototype']['slice']['call'](_0x4af0dc);
if(0x0===_0x1013ce['length'])return _0x21756c([]);
for(var _0x259f17=_0x1013ce['length'],_0x4590e4=0x0;
_0x1013ce['length']>_0x4590e4;
_0x4590e4++)_0x315009(_0x4590e4,_0x1013ce[_0x4590e4]);

});

};
_0x470f87['resolve']=function(_0x2e13c4){
return _0x2e13c4&&'object'==typeof _0x2e13c4&&_0x2e13c4['constructor']===_0x470f87?_0x2e13c4:new _0x470f87(function(_0x45bb5c){
_0x45bb5c(_0x2e13c4);

});

};
_0x470f87['reject']=function(_0x3ba19f){
return new _0x470f87(function(_0x4d45d8,_0x1091ed){
_0x1091ed(_0x3ba19f);

});

};
_0x470f87['race']=function(_0x492145){
return new _0x470f87(function(_0x36cf10,_0x3b4dd){
for(var _0x393ad3=0x0,_0x32703d=_0x492145['length'];
_0x32703d>_0x393ad3;
_0x393ad3++)_0x492145[_0x393ad3]['then'](_0x36cf10,_0x3b4dd);

});

};
_0x470f87['_immediateFn']='function'==typeof setImmediate&&function(_0x172f23){
setImmediate(_0x172f23);

}||function(_0x385d54){
_0x254052(_0x385d54,0x0);

};
_0x470f87['_unhandledRejectionFn']=function(_0x3833ef){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x3833ef);

};
var _0x505524=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x505524?_0x505524['Promise']['prototype']['finally']||(_0x505524['Promise']['prototype']['finally']=_0x4f7a9b):_0x505524['Promise']=_0x470f87;

});
(function(){
var _0x8448c6=function(){
var _0x2b7e03=!![];
return function(_0x293d68,_0x15a0dd){
var _0x577026=_0x2b7e03?function(){
if(_0x15a0dd){
var _0x237f99=_0x15a0dd['apply'](_0x293d68,arguments);
_0x15a0dd=null;
return _0x237f99;

}
}:function(){

};
_0x2b7e03=![];
return _0x577026;

};

}();
var _0x468a58=_0x8448c6(this,function(){
var _0x2a05dd=function(){

};
var _0x5488a6=function(){
var _0x5f208e;
try{
_0x5f208e=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x3a30a9){
_0x5f208e=window;

}return _0x5f208e;

};
var _0x1eaf24=_0x5488a6();
if(!_0x1eaf24['console']){
_0x1eaf24['console']=function(_0x596fdc){
var _0x45fdfe={

};
_0x45fdfe['log']=_0x596fdc;
_0x45fdfe['warn']=_0x596fdc;
_0x45fdfe['debug']=_0x596fdc;
_0x45fdfe['info']=_0x596fdc;
_0x45fdfe['error']=_0x596fdc;
_0x45fdfe['exception']=_0x596fdc;
_0x45fdfe['table']=_0x596fdc;
_0x45fdfe['trace']=_0x596fdc;
return _0x45fdfe;

}(_0x2a05dd);

}else{
_0x1eaf24['console']['log']=_0x2a05dd;
_0x1eaf24['console']['warn']=_0x2a05dd;
_0x1eaf24['console']['debug']=_0x2a05dd;
_0x1eaf24['console']['info']=_0x2a05dd;
_0x1eaf24['console']['error']=_0x2a05dd;
_0x1eaf24['console']['exception']=_0x2a05dd;
_0x1eaf24['console']['table']=_0x2a05dd;
_0x1eaf24['console']['trace']=_0x2a05dd;

}
});
_0x468a58();
function _0x3fe693(_0x2ee290,_0x3cb96b){
document['addEventListener']?_0x2ee290['addEventListener']('scroll',_0x3cb96b,!0x1):_0x2ee290['attachEvent']('scroll',_0x3cb96b);

}function _0x266532(_0x209b76){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x209b76));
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

}function _0x312329(_0x2f3fe4,_0x4bb35b){
_0x2f3fe4['a']['style']['cssText']='max-width:none;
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
font:'+_0x4bb35b+';
';

}function _0x2d841e(_0x409885){
var _0x11224d=_0x409885['a']['offsetWidth'],_0x4bf40b=_0x11224d+0x64;
_0x409885['f']['style']['width']=_0x4bf40b+'px';
_0x409885['c']['scrollLeft']=_0x4bf40b;
_0x409885['b']['scrollLeft']=_0x409885['b']['scrollWidth']+0x64;
return _0x409885['g']!==_0x11224d?(_0x409885['g']=_0x11224d,!0x0):!0x1;

}function _0x5effda(_0x32be45,_0x512f23){
function _0x3d1ef3(){
var _0x22fd19=_0x186145;
_0x2d841e(_0x22fd19)&&_0x22fd19['a']['parentNode']&&_0x512f23(_0x22fd19['g']);

}var _0x186145=_0x32be45;
_0x3fe693(_0x32be45['b'],_0x3d1ef3);
_0x3fe693(_0x32be45['c'],_0x3d1ef3);
_0x2d841e(_0x32be45);

}function _0x5c8183(_0x11b43e,_0x500611){
var _0x442baa=_0x500611||{

};
this['family']=_0x11b43e;
this['style']=_0x442baa['style']||'normal';
this['weight']=_0x442baa['weight']||'normal';
this['stretch']=_0x442baa['stretch']||'normal';

}function _0x1708be(){
null===_0x33d8e4&&(_0x33d8e4=!!document['fonts']);
return _0x33d8e4;

}function _0x3314e5(){
if(null===_0xf16c34){
var _0x9b09=document['createElement']('div');
try{
_0x9b09['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x38bb98){

}_0xf16c34=''!==_0x9b09['style']['font'];

}return _0xf16c34;

}function _0x22cc5f(_0x1cd4f0,_0x1697b1){
return[_0x1cd4f0['style'],_0x1cd4f0['weight'],_0x3314e5()?_0x1cd4f0['stretch']:'','100px',_0x1697b1]['join']('\x20');

}var _0x4e3ee8=null,_0x2feb83=null,_0xf16c34=null,_0x33d8e4=null;
_0x5c8183['prototype']['load']=function(_0xb7079e,_0x4e3342){
var _0x591b2e=this,_0x26028f=_0xb7079e||'BESbswy',_0x1a3704=0x0,_0x582f9f=_0x4e3342||0xbb8,_0x34c3ce=new Date()['getTime']();
return new Promise(function(_0x5db455,_0x185f34){
var _0x3dc1ec;
if(_0x3dc1ec=_0x1708be())null===_0x2feb83&&(_0x1708be()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3dc1ec=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2feb83=!!_0x3dc1ec&&0x25b>parseInt(_0x3dc1ec[0x1],0xa)):_0x2feb83=!0x1),_0x3dc1ec=!_0x2feb83;
if(_0x3dc1ec){
_0x3dc1ec=new Promise(function(_0x18c9cc,_0x2afac1){
function _0x26e8e3(){
new Date()['getTime']()-_0x34c3ce>=_0x582f9f?_0x2afac1(Error(''+_0x582f9f+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x22cc5f(_0x591b2e,'\x22'+_0x591b2e['family']+'\x22'),_0x26028f)['then'](function(_0x359c60){
0x1<=_0x359c60['length']?_0x18c9cc():setTimeout(_0x26e8e3,0x19);

},_0x2afac1);

}_0x26e8e3();

});
var _0x4e6d05=new Promise(function(_0x43bf5a,_0x559d02){
_0x1a3704=setTimeout(function(){
_0x559d02(Error(''+_0x582f9f+'ms\x20timeout\x20exceeded'));

},_0x582f9f);

});
Promise['race']([_0x4e6d05,_0x3dc1ec])['then'](function(){
clearTimeout(_0x1a3704);
_0x5db455(_0x591b2e);

},_0x185f34);

}else{
var _0x517143=function(){
function _0x5cfd2d(){
var _0x56133f;
if(_0x56133f=-0x1!=_0xe7bc6e&&-0x1!=_0x1eb4e0||-0x1!=_0xe7bc6e&&-0x1!=_0x45ec03||-0x1!=_0x1eb4e0&&-0x1!=_0x45ec03)(_0x56133f=_0xe7bc6e!=_0x1eb4e0&&_0xe7bc6e!=_0x45ec03&&_0x1eb4e0!=_0x45ec03)||(null===_0x4e3ee8&&(_0x56133f=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4e3ee8=!!_0x56133f&&(0x218>parseInt(_0x56133f[0x1],0xa)||0x218===parseInt(_0x56133f[0x1],0xa)&&0xb>=parseInt(_0x56133f[0x2],0xa))),_0x56133f=_0x4e3ee8&&(_0xe7bc6e==_0x30589b&&_0x1eb4e0==_0x30589b&&_0x45ec03==_0x30589b||_0xe7bc6e==_0x2db53b&&_0x1eb4e0==_0x2db53b&&_0x45ec03==_0x2db53b||_0xe7bc6e==_0x2587c4&&_0x1eb4e0==_0x2587c4&&_0x45ec03==_0x2587c4)),_0x56133f=!_0x56133f;
_0x56133f&&(_0x3b18ef['parentNode']&&_0x3b18ef['parentNode']['removeChild'](_0x3b18ef),clearTimeout(_0x1a3704),_0x5db455(_0x591b2e));

}function _0x59d44b(){
if(new Date()['getTime']()-_0x34c3ce>=_0x582f9f)_0x3b18ef['parentNode']&&_0x3b18ef['parentNode']['removeChild'](_0x3b18ef),_0x185f34(Error(''+_0x582f9f+'ms\x20timeout\x20exceeded'));
else{
var _0x2c3519=document['hidden'];
if(!0x0===_0x2c3519||void 0x0===_0x2c3519)_0xe7bc6e=_0x199a49['a']['offsetWidth'],_0x1eb4e0=_0x2ee7e3['a']['offsetWidth'],_0x45ec03=_0x916229['a']['offsetWidth'],_0x5cfd2d();
_0x1a3704=setTimeout(_0x59d44b,0x32);

}
}var _0x199a49=new _0x266532(_0x26028f),_0x2ee7e3=new _0x266532(_0x26028f),_0x916229=new _0x266532(_0x26028f),_0xe7bc6e=-0x1,_0x1eb4e0=-0x1,_0x45ec03=-0x1,_0x30589b=-0x1,_0x2db53b=-0x1,_0x2587c4=-0x1,_0x3b18ef=document['createElement']('div');
_0x3b18ef['dir']='ltr';
_0x312329(_0x199a49,_0x22cc5f(_0x591b2e,'sans-serif'));
_0x312329(_0x2ee7e3,_0x22cc5f(_0x591b2e,'serif'));
_0x312329(_0x916229,_0x22cc5f(_0x591b2e,'monospace'));
_0x3b18ef['appendChild'](_0x199a49['a']);
_0x3b18ef['appendChild'](_0x2ee7e3['a']);
_0x3b18ef['appendChild'](_0x916229['a']);
document['body']['appendChild'](_0x3b18ef);
_0x30589b=_0x199a49['a']['offsetWidth'];
_0x2db53b=_0x2ee7e3['a']['offsetWidth'];
_0x2587c4=_0x916229['a']['offsetWidth'];
_0x59d44b();
_0x5effda(_0x199a49,function(_0x82324d){
_0xe7bc6e=_0x82324d;
_0x5cfd2d();

});
_0x312329(_0x199a49,_0x22cc5f(_0x591b2e,'\x22'+_0x591b2e['family']+'\x22,sans-serif'));
_0x5effda(_0x2ee7e3,function(_0x224102){
_0x1eb4e0=_0x224102;
_0x5cfd2d();

});
_0x312329(_0x2ee7e3,_0x22cc5f(_0x591b2e,'\x22'+_0x591b2e['family']+'\x22,serif'));
_0x5effda(_0x916229,function(_0x4c8dbf){
_0x45ec03=_0x4c8dbf;
_0x5cfd2d();

});
_0x312329(_0x916229,_0x22cc5f(_0x591b2e,'\x22'+_0x591b2e['family']+'\x22,monospace'));

};
document['body']?_0x517143():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x515b34(){
document['removeEventListener']('DOMContentLoaded',_0x515b34);
_0x517143();

}):document['attachEvent']('onreadystatechange',function _0x16086e(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x16086e),_0x517143();

});

}
});

};
'object'===typeof module?module['exports']=_0x5c8183:(window['FontFaceObserver']=_0x5c8183,window['FontFaceObserver']['prototype']['load']=_0x5c8183['prototype']['load']);

}());
(function(_0x53ce57){
Number['prototype']['map']=function(_0x36f8ac,_0x1fcdae,_0x3f5a4d,_0xec838a){
return _0x3f5a4d+(_0xec838a-_0x3f5a4d)*((this-_0x36f8ac)/(_0x1fcdae-_0x36f8ac));

};
Number['prototype']['limit']=function(_0x453818,_0x5c838c){
return Math['min'](_0x5c838c,Math['max'](_0x453818,this));

};
Number['prototype']['round']=function(_0x9248e4){
_0x9248e4=Math['pow'](0xa,_0x9248e4||0x0);
return Math['round'](this*_0x9248e4)/_0x9248e4;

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
Array['prototype']['erase']=function(_0x553fc7){
for(var _0x45da3b=this['length'];
_0x45da3b--;
)this[_0x45da3b]===_0x553fc7&&this['splice'](_0x45da3b,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0xb8d07a){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x5667cd=Array['prototype']['slice']['call'](arguments,0x1),_0x42cd20=this,_0x1195eb=function(){

},_0x4f01a3=function(){
return _0x42cd20['apply'](this instanceof _0x1195eb&&_0xb8d07a?this:_0xb8d07a,_0x5667cd['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x1195eb['prototype']=this['prototype'];
_0x4f01a3['prototype']=new _0x1195eb();
return _0x4f01a3;

};
_0x53ce57['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x53ce57,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x53ce57['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x325fd9){
return'#'==_0x325fd9['charAt'](0x0)?document['getElementById'](_0x325fd9['substr'](0x1)):document['getElementsByTagName'](_0x325fd9);

},'$new':function(_0x983099){
return document['createElement'](_0x983099);

},'copy':function(_0x19b46e){
if(!_0x19b46e||'object'!=typeof _0x19b46e||_0x19b46e instanceof HTMLElement||_0x19b46e instanceof ig['Class'])return _0x19b46e;
if(_0x19b46e instanceof Array)for(var _0x10c1d4=[],_0x112c41=0x0,_0x2a0972=_0x19b46e['length'];
_0x112c41<_0x2a0972;
_0x112c41++)_0x10c1d4[_0x112c41]=ig['copy'](_0x19b46e[_0x112c41]);
else for(_0x112c41 in(_0x10c1d4={

},_0x19b46e))_0x10c1d4[_0x112c41]=ig['copy'](_0x19b46e[_0x112c41]);
return _0x10c1d4;

},'merge':function(_0x1fc70f,_0x4178bd){
for(var _0x2bca31 in _0x4178bd){
var _0x467ad0=_0x4178bd[_0x2bca31];
if('object'!=typeof _0x467ad0||_0x467ad0 instanceof HTMLElement||_0x467ad0 instanceof ig['Class']||null===_0x467ad0)_0x1fc70f[_0x2bca31]=_0x467ad0;
else{
if(!_0x1fc70f[_0x2bca31]||'object'!=typeof _0x1fc70f[_0x2bca31])_0x1fc70f[_0x2bca31]=_0x467ad0 instanceof Array?[]:{

};
ig['merge'](_0x1fc70f[_0x2bca31],_0x467ad0);

}
}return _0x1fc70f;

},'ksort':function(_0x395d72){
if(!_0x395d72||'object'!=typeof _0x395d72)return[];
var _0x59c789=[],_0x3b7254=[],_0x416c1b;
for(_0x416c1b in _0x395d72)_0x59c789['push'](_0x416c1b);
_0x59c789['sort']();
for(_0x416c1b=0x0;
_0x416c1b<_0x59c789['length'];
_0x416c1b++)_0x3b7254['push'](_0x395d72[_0x59c789[_0x416c1b]]);
return _0x3b7254;

},'setVendorAttribute':function(_0x5155ef,_0x302257,_0x2410d2){
var _0x21028b=_0x302257['charAt'](0x0)['toUpperCase']()+_0x302257['substr'](0x1);
_0x5155ef[_0x302257]='undefined'!==typeof _0x5155ef['imageSmoothingEnabled']?_0x5155ef['ms'+_0x21028b]=_0x5155ef['moz'+_0x21028b]=_0x5155ef['o'+_0x21028b]=_0x2410d2:_0x5155ef['ms'+_0x21028b]=_0x5155ef['moz'+_0x21028b]=_0x5155ef['webkit'+_0x21028b]=_0x5155ef['o'+_0x21028b]=_0x2410d2;

},'getVendorAttribute':function(_0x136212,_0x456b8e){
var _0x4e89a9=_0x456b8e['charAt'](0x0)['toUpperCase']()+_0x456b8e['substr'](0x1);
return'undefined'!==typeof _0x136212['imageSmoothingEnabled']?_0x136212[_0x456b8e]||_0x136212['ms'+_0x4e89a9]||_0x136212['moz'+_0x4e89a9]||_0x136212['o'+_0x4e89a9]:_0x136212[_0x456b8e]||_0x136212['ms'+_0x4e89a9]||_0x136212['moz'+_0x4e89a9]||_0x136212['webkit'+_0x4e89a9]||_0x136212['o'+_0x4e89a9];

},'normalizeVendorAttribute':function(_0x54933a,_0x1d592f){
var _0x4a74f5=ig['getVendorAttribute'](_0x54933a,_0x1d592f);
!_0x54933a[_0x1d592f]&&_0x4a74f5&&(_0x54933a[_0x1d592f]=_0x4a74f5);

},'getImagePixels':function(_0x5601af,_0x5153e6,_0x308064,_0x52d55f,_0xe6e793){
var _0x521627=ig['$new']('canvas');
_0x521627['width']=_0x5601af['width'];
_0x521627['height']=_0x5601af['height'];
var _0x3c16bc=_0x521627['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x521627,_0x3c16bc);
var _0x330075=ig['getVendorAttribute'](_0x3c16bc,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x3c16bc,'getImageDataHD');
var _0x4d504a=_0x5601af['width']/_0x330075,_0x2c9110=_0x5601af['height']/_0x330075;
_0x521627['width']=Math['ceil'](_0x4d504a);
_0x521627['height']=Math['ceil'](_0x2c9110);
_0x3c16bc['drawImage'](_0x5601af,0x0,0x0,_0x4d504a,_0x2c9110);
return 0x1===_0x330075?_0x3c16bc['getImageData'](_0x5153e6,_0x308064,_0x52d55f,_0xe6e793):_0x3c16bc['getImageDataHD'](_0x5153e6,_0x308064,_0x52d55f,_0xe6e793);

},'module':function(_0x3b00ac){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x3b00ac]&&ig['modules'][_0x3b00ac]['body'])throw'Module\x20\x27'+_0x3b00ac+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x3b00ac,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x3b00ac]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x3aea1d){
ig['_current']['body']=_0x3aea1d;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x164cc4){
ig['resources']['push'](_0x164cc4);

},'setNocache':function(_0x5a9c81){
ig['nocache']=_0x5a9c81?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1d08ca,_0x4cf1a1){
ig['modules'][_0x1d08ca]={
'name':_0x1d08ca,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x16679c=ig['prefix']+ig['lib']+_0x1d08ca['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x240ce1=ig['$new']('script');
_0x240ce1['type']='text/javascript';
_0x240ce1['src']=_0x16679c;
_0x240ce1['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x240ce1['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1d08ca+'\x20at\x20'+_0x16679c+'\x20required\x20from\x20'+_0x4cf1a1;

};
ig['$']('head')[0x0]['appendChild'](_0x240ce1);

},'_execModules':function(){
for(var _0x3579d8=!0x1,_0x3a4fcd=0x0;
_0x3a4fcd<ig['_loadQueue']['length'];
_0x3a4fcd++){
for(var _0x33275a=ig['_loadQueue'][_0x3a4fcd],_0x21d13d=!0x0,_0x5a3f23=0x0;
_0x5a3f23<_0x33275a['requires']['length'];
_0x5a3f23++){
var _0xa65981=_0x33275a['requires'][_0x5a3f23];
ig['modules'][_0xa65981]?ig['modules'][_0xa65981]['loaded']||(_0x21d13d=!0x1):(_0x21d13d=!0x1,ig['_loadScript'](_0xa65981,_0x33275a['name']));

}_0x21d13d&&_0x33275a['body']&&(ig['_loadQueue']['splice'](_0x3a4fcd,0x1),_0x33275a['loaded']=!0x0,_0x33275a['body'](),_0x3579d8=!0x0,_0x3a4fcd--);

}if(_0x3579d8)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x3579d8=[];
for(_0x3a4fcd=0x0;
_0x3a4fcd<ig['_loadQueue']['length'];
_0x3a4fcd++){
_0x21d13d=[];
_0xa65981=ig['_loadQueue'][_0x3a4fcd]['requires'];
for(_0x5a3f23=0x0;
_0x5a3f23<_0xa65981['length'];
_0x5a3f23++)_0x33275a=ig['modules'][_0xa65981[_0x5a3f23]],(!_0x33275a||!_0x33275a['loaded'])&&_0x21d13d['push'](_0xa65981[_0x5a3f23]);
_0x3579d8['push'](ig['_loadQueue'][_0x3a4fcd]['name']+'\x20(requires:\x20'+_0x21d13d['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x3579d8['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x53ce57['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x53ce57['innerWidth'],'height':_0x53ce57['innerHeight']
};
ig['ua']['screen']={
'width':_0x53ce57['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x53ce57['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x53ce57||_0x53ce57['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x53ce57['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x53ce57,'requestAnimationFrame');
if(_0x53ce57['requestAnimationFrame']){
var _0x4cd2f8=0x1,_0x3f6542={

};
_0x53ce57['ig']['setAnimation']=function(_0x177667,_0x2b039f){
var _0xddea3=_0x4cd2f8++;
_0x3f6542[_0xddea3]=!0x0;
var _0x18ae5c=function(){
_0x3f6542[_0xddea3]&&(_0x53ce57['requestAnimationFrame'](_0x18ae5c,_0x2b039f),_0x177667());

};
_0x53ce57['requestAnimationFrame'](_0x18ae5c,_0x2b039f);
return _0xddea3;

};
_0x53ce57['ig']['clearAnimation']=function(_0x4c1fdd){
delete _0x3f6542[_0x4c1fdd];

};

}else _0x53ce57['ig']['setAnimation']=function(_0x333792){
return _0x53ce57['setInterval'](_0x333792,0x3e8/0x3c);

},_0x53ce57['ig']['clearAnimation']=function(_0x5c2664){
_0x53ce57['clearInterval'](_0x5c2664);

};
var _0x249d11=!0x1,_0x1423c6=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x9f26cd=0x0;
_0x53ce57['ig']['Class']=function(){

};
var _0x295b07=function(_0x447e8c){
var _0x252264=this['prototype'],_0x15cc37={

},_0x2713b4;
for(_0x2713b4 in _0x447e8c)'function'==typeof _0x447e8c[_0x2713b4]&&'function'==typeof _0x252264[_0x2713b4]&&_0x1423c6['test'](_0x447e8c[_0x2713b4])?(_0x15cc37[_0x2713b4]=_0x252264[_0x2713b4],_0x252264[_0x2713b4]=function(_0x2b8d9b,_0x1afda5){
return function(){
var _0x4ed7dc=this['parent'];
this['parent']=_0x15cc37[_0x2b8d9b];
var _0x324b5d=_0x1afda5['apply'](this,arguments);
this['parent']=_0x4ed7dc;
return _0x324b5d;

};

}(_0x2713b4,_0x447e8c[_0x2713b4])):_0x252264[_0x2713b4]=_0x447e8c[_0x2713b4];

};
_0x53ce57['ig']['Class']['extend']=function(_0x4a2de6){
function _0x408a98(){
if(!_0x249d11){
if(this['staticInstantiate']){
var _0x28a919=this['staticInstantiate']['apply'](this,arguments);
if(_0x28a919)return _0x28a919;

}for(var _0x4bb60f in this)'object'==typeof this[_0x4bb60f]&&(this[_0x4bb60f]=ig['copy'](this[_0x4bb60f]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x2459e9=this['prototype'];
_0x249d11=!0x0;
var _0x4825c8=new this();
_0x249d11=!0x1;
for(var _0x363e72 in _0x4a2de6)_0x4825c8[_0x363e72]='function'==typeof _0x4a2de6[_0x363e72]&&'function'==typeof _0x2459e9[_0x363e72]&&_0x1423c6['test'](_0x4a2de6[_0x363e72])?function(_0x4d8b44,_0x127455){
return function(){
var _0x392f1b=this['parent'];
this['parent']=_0x2459e9[_0x4d8b44];
var _0x2b76f5=_0x127455['apply'](this,arguments);
this['parent']=_0x392f1b;
return _0x2b76f5;

};

}(_0x363e72,_0x4a2de6[_0x363e72]):_0x4a2de6[_0x363e72];
_0x408a98['prototype']=_0x4825c8;
_0x408a98['prototype']['constructor']=_0x408a98;
_0x408a98['extend']=_0x53ce57['ig']['Class']['extend'];
_0x408a98['inject']=_0x295b07;
_0x408a98['classId']=_0x4825c8['classId']=++_0x9f26cd;
return _0x408a98;

};
_0x53ce57['ImpactMixin']&&ig['merge'](ig,_0x53ce57['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x1197be){
return ig['Image']['cache'][_0x1197be]||null;

},'init':function(_0x4dbddf){
this['path']=_0x4dbddf;
this['load']();

},'load':function(_0x1e3462){
this['loaded']?_0x1e3462&&_0x1e3462(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x1e3462||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x571b22){
var _0x3571f7=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1cf6b0=this['width']*_0x571b22,_0x5b3001=this['height']*_0x571b22,_0x1e42f3=ig['$new']('canvas');
_0x1e42f3['width']=_0x1cf6b0;
_0x1e42f3['height']=_0x5b3001;
for(var _0x54d1da=_0x1e42f3['getContext']('2d'),_0x56afc5=_0x54d1da['getImageData'](0x0,0x0,_0x1cf6b0,_0x5b3001),_0x43259b=0x0;
_0x43259b<_0x5b3001;
_0x43259b++)for(var _0xee3a76=0x0;
_0xee3a76<_0x1cf6b0;
_0xee3a76++){
var _0x56b52c=0x4*(Math['floor'](_0x43259b/_0x571b22)*this['width']+Math['floor'](_0xee3a76/_0x571b22)),_0x4705f8=0x4*(_0x43259b*_0x1cf6b0+_0xee3a76);
_0x56afc5['data'][_0x4705f8]=_0x3571f7['data'][_0x56b52c];
_0x56afc5['data'][_0x4705f8+0x1]=_0x3571f7['data'][_0x56b52c+0x1];
_0x56afc5['data'][_0x4705f8+0x2]=_0x3571f7['data'][_0x56b52c+0x2];
_0x56afc5['data'][_0x4705f8+0x3]=_0x3571f7['data'][_0x56b52c+0x3];

}_0x54d1da['putImageData'](_0x56afc5,0x0,0x0);
this['data']=_0x1e42f3;

},'draw':function(_0x45bf25,_0x10e7ec,_0x3f9844,_0xfa836,_0x1a3cbb,_0x4925d2){
if(this['loaded']){
var _0x475881=ig['system']['scale'];
_0x1a3cbb=(_0x1a3cbb?_0x1a3cbb:this['width'])*_0x475881;
_0x4925d2=(_0x4925d2?_0x4925d2:this['height'])*_0x475881;
ig['system']['context']['drawImage'](this['data'],_0x3f9844?_0x3f9844*_0x475881:0x0,_0xfa836?_0xfa836*_0x475881:0x0,_0x1a3cbb,_0x4925d2,ig['system']['getDrawPos'](_0x45bf25),ig['system']['getDrawPos'](_0x10e7ec),_0x1a3cbb,_0x4925d2);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x4eb240,_0x505366,_0x128543,_0xd0f2de,_0x3d5c97,_0xb325db,_0x5baa12){
_0x3d5c97=_0x3d5c97?_0x3d5c97:_0xd0f2de;
if(this['loaded']&&!(_0xd0f2de>this['width']||_0x3d5c97>this['height'])){
var _0x309415=ig['system']['scale'],_0x9dceb8=Math['floor'](_0xd0f2de*_0x309415),_0x2a4770=Math['floor'](_0x3d5c97*_0x309415),_0x5117d7=_0xb325db?-0x1:0x1,_0x20683b=_0x5baa12?-0x1:0x1;
if(_0xb325db||_0x5baa12)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x5117d7,_0x20683b);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x128543*_0xd0f2de)%this['width']*_0x309415,Math['floor'](_0x128543*_0xd0f2de/this['width'])*_0x3d5c97*_0x309415,_0x9dceb8,_0x2a4770,ig['system']['getDrawPos'](_0x4eb240)*_0x5117d7-(_0xb325db?_0x9dceb8:0x0),ig['system']['getDrawPos'](_0x505366)*_0x20683b-(_0x5baa12?_0x2a4770:0x0),_0x9dceb8,_0x2a4770);
(_0xb325db||_0x5baa12)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x1d5163 in ig['Image']['cache'])ig['Image']['cache'][_0x1d5163]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x2e3ec9){
this['_loadMetrics'](this['data']);
this['parent'](_0x2e3ec9);

},'widthForString':function(_0x2bd2df){
if(-0x1!==_0x2bd2df['indexOf']('\x0a')){
_0x2bd2df=_0x2bd2df['split']('\x0a');
for(var _0x2e5d0c=0x0,_0x5a80e4=0x0;
_0x5a80e4<_0x2bd2df['length'];
_0x5a80e4++)_0x2e5d0c=Math['max'](_0x2e5d0c,this['_widthForLine'](_0x2bd2df[_0x5a80e4]));
return _0x2e5d0c;

}return this['_widthForLine'](_0x2bd2df);

},'_widthForLine':function(_0x22477e){
for(var _0x51436a=0x0,_0x50c344=0x0;
_0x50c344<_0x22477e['length'];
_0x50c344++)_0x51436a+=this['widthMap'][_0x22477e['charCodeAt'](_0x50c344)-this['firstChar']]+this['letterSpacing'];
return _0x51436a;

},'heightForString':function(_0x5647fb){
return _0x5647fb['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x130e92,_0x31dab4,_0x3354f3,_0xbaeddb){
'string'!=typeof _0x130e92&&(_0x130e92=_0x130e92['toString']());
if(-0x1!==_0x130e92['indexOf']('\x0a')){
_0x130e92=_0x130e92['split']('\x0a');
for(var _0x5c19b0=this['height']+this['lineSpacing'],_0x1bc9f9=0x0;
_0x1bc9f9<_0x130e92['length'];
_0x1bc9f9++)this['draw'](_0x130e92[_0x1bc9f9],_0x31dab4,_0x3354f3+_0x1bc9f9*_0x5c19b0,_0xbaeddb);

}else{
if(_0xbaeddb==ig['Font']['ALIGN']['RIGHT']||_0xbaeddb==ig['Font']['ALIGN']['CENTER'])_0x1bc9f9=this['_widthForLine'](_0x130e92),_0x31dab4-=_0xbaeddb==ig['Font']['ALIGN']['CENTER']?_0x1bc9f9/0x2:_0x1bc9f9;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x1bc9f9=0x0;
_0x1bc9f9<_0x130e92['length'];
_0x1bc9f9++)_0xbaeddb=_0x130e92['charCodeAt'](_0x1bc9f9),_0x31dab4+=this['_drawChar'](_0xbaeddb-this['firstChar'],_0x31dab4,_0x3354f3);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x130e92['length'];

}
},'_drawChar':function(_0xbfedb3,_0x410a6e,_0x484b69){
if(!this['loaded']||0x0>_0xbfedb3||_0xbfedb3>=this['indices']['length'])return 0x0;
var _0x1556c0=ig['system']['scale'],_0x215d96=this['widthMap'][_0xbfedb3]*_0x1556c0,_0x46da1f=(this['height']-0x2)*_0x1556c0;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0xbfedb3]*_0x1556c0,0x0,_0x215d96,_0x46da1f,ig['system']['getDrawPos'](_0x410a6e),ig['system']['getDrawPos'](_0x484b69),_0x215d96,_0x46da1f);
return this['widthMap'][_0xbfedb3]+this['letterSpacing'];

},'_loadMetrics':function(_0x30a0f9){
this['height']=_0x30a0f9['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x57f8fd=ig['getImagePixels'](_0x30a0f9,0x0,_0x30a0f9['height']-0x1,_0x30a0f9['width'],0x1),_0x2e3be6=0x0,_0x46dc4e=0x0,_0x2502c0=0x0;
_0x2502c0<_0x30a0f9['width'];
_0x2502c0++){
var _0x5a1dd0=0x4*_0x2502c0+0x3;
0x7f<_0x57f8fd['data'][_0x5a1dd0]?_0x46dc4e++:0x80>_0x57f8fd['data'][_0x5a1dd0]&&_0x46dc4e&&(this['widthMap']['push'](_0x46dc4e),this['indices']['push'](_0x2502c0-_0x46dc4e),_0x2e3be6++,_0x46dc4e=0x0);

}this['widthMap']['push'](_0x46dc4e);
this['indices']['push'](_0x2502c0-_0x46dc4e);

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
for(var _0x401f39=new Audio(),_0x2b7380=0x0;
_0x2b7380<ig['Sound']['use']['length'];
_0x2b7380++){
var _0x311128=ig['Sound']['use'][_0x2b7380];
if(_0x401f39['canPlayType'](_0x311128['mime'])){
this['format']=_0x311128;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x11d142,_0x538e9c,_0x3bdbfa){
var _0x2548a7=ig['prefix']+_0x11d142['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x11d142]){
if(_0x538e9c&&this['clips'][_0x11d142]['length']<ig['Sound']['channels'])for(_0x538e9c=this['clips'][_0x11d142]['length'];
_0x538e9c<ig['Sound']['channels'];
_0x538e9c++){
var _0x4bcf4f=new Audio(_0x2548a7);
_0x4bcf4f['load']();
this['clips'][_0x11d142]['push'](_0x4bcf4f);

}return this['clips'][_0x11d142][0x0];

}var _0x568bf7=new Audio(_0x2548a7);
_0x3bdbfa&&(_0x568bf7['addEventListener']('canplaythrough',function _0x11ba62(_0x452c54){
_0x568bf7['removeEventListener']('canplaythrough',_0x11ba62,!0x1);
_0x3bdbfa(_0x11d142,!0x0,_0x452c54);

},!0x1),_0x568bf7['addEventListener']('error',function(_0x31353a){
_0x3bdbfa(_0x11d142,!0x1,_0x31353a);

},!0x1));
_0x568bf7['preload']='auto';
_0x568bf7['load']();
this['clips'][_0x11d142]=[_0x568bf7];
if(_0x538e9c)for(_0x538e9c=0x1;
_0x538e9c<ig['Sound']['channels'];
_0x538e9c++)_0x4bcf4f=new Audio(_0x2548a7),_0x4bcf4f['load'](),this['clips'][_0x11d142]['push'](_0x4bcf4f);
return _0x568bf7;

},'get':function(_0x112a05){
_0x112a05=this['clips'][_0x112a05];
for(var _0x4b2215=0x0,_0x29aa1a;
_0x29aa1a=_0x112a05[_0x4b2215++];
)if(_0x29aa1a['paused']||_0x29aa1a['ended'])return _0x29aa1a['ended']&&(_0x29aa1a['currentTime']=0x0),_0x29aa1a;
_0x112a05[0x0]['pause']();
_0x112a05[0x0]['currentTime']=0x0;
return _0x112a05[0x0];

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

},'add':function(_0x4b8fdb,_0x317ffc){
if(ig['Sound']['enabled']){
var _0x467375=ig['soundManager']['load'](_0x4b8fdb instanceof ig['Sound']?_0x4b8fdb['path']:_0x4b8fdb,!0x1);
_0x467375['loop']=this['_loop'];
_0x467375['volume']=this['_volume'];
_0x467375['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x467375);
_0x317ffc&&(this['namedTracks'][_0x317ffc]=_0x467375);
this['currentTrack']||(this['currentTrack']=_0x467375);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x193dfd){
if(_0x193dfd&&this['namedTracks'][_0x193dfd])_0x193dfd=this['namedTracks'][_0x193dfd],_0x193dfd!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x193dfd);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x3b89e2){
this['_loop']=_0x3b89e2;
for(var _0x2bd582 in this['tracks'])this['tracks'][_0x2bd582]['loop']=_0x3b89e2;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x26434e){
this['_volume']=_0x26434e['limit'](0x0,0x1);
for(var _0x4eebe1 in this['tracks'])this['tracks'][_0x4eebe1]['volume']=this['_volume'];

},'fadeOut':function(_0x17b825){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x17b825),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3df000=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3df000?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3df000;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x2e557e,_0x1be5c7){
this['path']=_0x2e557e;
this['multiChannel']=!0x1!==_0x1be5c7;
this['load']();

},'load':function(_0x221520){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x221520):ig['addResource'](this):_0x221520&&_0x221520(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x107926,_0x3777f2){
this['gameClass']=_0x107926;
this['resources']=_0x3777f2;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x6f91c8=0x0;
_0x6f91c8<this['resources']['length'];
_0x6f91c8++)this['_unloaded']['push'](this['resources'][_0x6f91c8]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x3f022a=0x0;
_0x3f022a<this['resources']['length'];
_0x3f022a++)this['loadResource'](this['resources'][_0x3f022a]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x191dd1){
_0x191dd1['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x1cf38c,_0x604da1){
if(_0x604da1)this['_unloaded']['erase'](_0x1cf38c);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x1cf38c;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0xd5bbb0){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0xd5bbb0||0x0;

},'set':function(_0x456a19){
this['target']=_0x456a19||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0xe313ff=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0xe313ff;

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
var _0x4f890d=Date['now']();
ig['Timer']['time']+=Math['min']((_0x4f890d-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x4f890d;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x1d90bb,_0x5369a0,_0x519825,_0x1e7f44,_0x5cc46e){
this['fps']=_0x5369a0;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x1d90bb);
this['resize'](_0x519825,_0x1e7f44,_0x5cc46e);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x3e24fa,_0x56f65c,_0x3bbc35){
this['width']=_0x3e24fa;
this['height']=_0x56f65c;
this['scale']=_0x3bbc35||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x49f0bb){
this['running']?this['newGameClass']=_0x49f0bb:this['setGameNow'](_0x49f0bb);

},'setGameNow':function(_0x1ca563){
ig['game']=new _0x1ca563();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x251054){
if('function'==typeof _0x251054['run'])this['delegate']=_0x251054,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x4a0100){
this['context']['fillStyle']=_0x4a0100;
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
'AUTHENTIC':function(_0x5820d1){
return Math['round'](_0x5820d1)*this['scale'];

},'SMOOTH':function(_0x133b9c){
return Math['round'](_0x133b9c*this['scale']);

},'SUBPIXEL':function(_0x20dcbe){
return _0x20dcbe*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x4f8869,_0x416cdc){
ig['setVendorAttribute'](_0x416cdc,'imageSmoothingEnabled',!0x1);
_0x4f8869['style']['imageRendering']='-moz-crisp-edges';
_0x4f8869['style']['imageRendering']='-o-crisp-edges';
_0x4f8869['style']['imageRendering']='-webkit-optimize-contrast';
_0x4f8869['style']['imageRendering']='crisp-edges';
_0x4f8869['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x452fa5,_0x1e7701){
ig['setVendorAttribute'](_0x1e7701,'imageSmoothingEnabled',!0x0);
_0x452fa5['style']['imageRendering']='';
_0x452fa5['style']['msInterpolationMode']='';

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
var _0x46eea8=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x46eea8,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x46eea8,!0x1);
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

},'mousewheel':function(_0x407157){
var _0x1119ca=this['bindings'][0x0<(_0x407157['wheelDelta']?_0x407157['wheelDelta']:-0x1*_0x407157['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x1119ca&&(this['actions'][_0x1119ca]=!0x0,this['presses'][_0x1119ca]=!0x0,this['delayedKeyup'][_0x1119ca]=!0x0,_0x407157['stopPropagation'](),_0x407157['preventDefault']());

},'mousemove':function(_0x518a02){
var _0x2c71f2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2c71f2=ig['system']['scale']*(_0x2c71f2/ ig['system']['realWidth']),_0x592d81={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x592d81=ig['system']['canvas']['getBoundingClientRect']());
_0x518a02=_0x518a02['touches']?_0x518a02['touches'][0x0]:_0x518a02;
this['mouse']['x']=(_0x518a02['clientX']-_0x592d81['left'])/_0x2c71f2;
this['mouse']['y']=(_0x518a02['clientY']-_0x592d81['top'])/_0x2c71f2;

},'contextmenu':function(_0x21cb3f){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x21cb3f['stopPropagation'](),_0x21cb3f['preventDefault']());

},'keydown':function(_0x51e4e7){
var _0x34d2f3=_0x51e4e7['target']['tagName'];
if(!('INPUT'==_0x34d2f3||'TEXTAREA'==_0x34d2f3))if(_0x34d2f3='keydown'==_0x51e4e7['type']?_0x51e4e7['keyCode']:0x2==_0x51e4e7['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x51e4e7['type']||'mousedown'==_0x51e4e7['type'])&&this['mousemove'](_0x51e4e7),_0x34d2f3=this['bindings'][_0x34d2f3])this['actions'][_0x34d2f3]=!0x0,this['locks'][_0x34d2f3]||(this['presses'][_0x34d2f3]=!0x0,this['locks'][_0x34d2f3]=!0x0),_0x51e4e7['stopPropagation'](),_0x51e4e7['preventDefault']();

},'keyup':function(_0x5a2d1a){
var _0x2a3b5f=_0x5a2d1a['target']['tagName'];
if(!('INPUT'==_0x2a3b5f||'TEXTAREA'==_0x2a3b5f))if(_0x2a3b5f=this['bindings']['keyup'==_0x5a2d1a['type']?_0x5a2d1a['keyCode']:0x2==_0x5a2d1a['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x2a3b5f]=!0x0,_0x5a2d1a['stopPropagation'](),_0x5a2d1a['preventDefault']();

},'devicemotion':function(_0x5cf609){
this['accel']=_0x5cf609['accelerationIncludingGravity'];

},'bind':function(_0x4e10f2,_0x253b2e){
0x0>_0x4e10f2?this['initMouse']():0x0<_0x4e10f2&&this['initKeyboard']();
this['bindings'][_0x4e10f2]=_0x253b2e;

},'bindTouch':function(_0x2c7be2,_0x327da5){
var _0x207ca3=ig['$'](_0x2c7be2),_0x10ffac=this;
_0x207ca3['addEventListener']('touchstart',function(_0xb748ed){
_0x10ffac['touchStart'](_0xb748ed,_0x327da5);

},!0x1);
_0x207ca3['addEventListener']('touchend',function(_0x2ca03){
_0x10ffac['touchEnd'](_0x2ca03,_0x327da5);

},!0x1);
_0x207ca3['addEventListener']('MSPointerDown',function(_0x38d20f){
_0x10ffac['touchStart'](_0x38d20f,_0x327da5);

},!0x1);
_0x207ca3['addEventListener']('MSPointerUp',function(_0x3b182d){
_0x10ffac['touchEnd'](_0x3b182d,_0x327da5);

},!0x1);

},'unbind':function(_0xfd192){
this['delayedKeyup'][this['bindings'][_0xfd192]]=!0x0;
this['bindings'][_0xfd192]=null;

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

},'state':function(_0x2a2ed7){
return this['actions'][_0x2a2ed7];

},'pressed':function(_0x495a5f){
return this['presses'][_0x495a5f];

},'released':function(_0x594bb7){
return!!this['delayedKeyup'][_0x594bb7];

},'clearPressed':function(){
for(var _0x488432 in this['delayedKeyup'])this['actions'][_0x488432]=!0x1,this['locks'][_0x488432]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x3732ea,_0x28ad33){
this['actions'][_0x28ad33]=!0x0;
this['presses'][_0x28ad33]=!0x0;
_0x3732ea['stopPropagation']();
_0x3732ea['preventDefault']();
return!0x1;

},'touchEnd':function(_0x12dcff,_0x280dea){
this['delayedKeyup'][_0x280dea]=!0x0;
_0x12dcff['stopPropagation']();
_0x12dcff['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0xa028a4,_0x1d4736,_0x33bb52,_0x2ab20d,_0x42297b,_0x4014ba,_0x44d092){
ig['system']=new ig['System'](_0xa028a4,_0x33bb52,_0x2ab20d,_0x42297b,_0x4014ba||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x44d092||ig['Loader'])(_0x1d4736,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x2eb951,_0x507739,_0x6f0490){
this['width']=_0x507739;
this['height']=_0x6f0490;
this['image']=new ig['Image'](_0x2eb951);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x92ae08,_0x57bf93,_0x4d0954,_0x100563){
this['sheet']=_0x92ae08;
this['pivot']={
'x':_0x92ae08['width']/0x2,'y':_0x92ae08['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x57bf93;
this['sequence']=_0x4d0954;
this['stop']=!!_0x100563;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x564012){
this['timer']['set'](this['frameTime']*-_0x564012-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0xa2d1c=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0xa2d1c/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0xa2d1c%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x2366cc,_0x1e1846){
var _0x29e0d4=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x2366cc>ig['system']['width']||_0x1e1846>ig['system']['height']||(0x0>_0x2366cc+_0x29e0d4||0x0>_0x1e1846+_0x29e0d4)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x2366cc,_0x1e1846,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x2366cc+this['pivot']['x']),ig['system']['getDrawPos'](_0x1e1846+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x7f2d7e,_0x4900d6,_0x17a1a3){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x7f2d7e;
this['pos']['y']=this['last']['y']=_0x4900d6;
ig['merge'](this,_0x17a1a3);

},'reset':function(_0x3c1cbf,_0x47f31b,_0x54de6e){
var _0x375039=this['constructor']['prototype'];
this['pos']['x']=_0x3c1cbf;
this['pos']['y']=_0x47f31b;
this['last']['x']=_0x3c1cbf;
this['last']['y']=_0x47f31b;
this['vel']['x']=_0x375039['vel']['x'];
this['vel']['y']=_0x375039['vel']['y'];
this['accel']['x']=_0x375039['accel']['x'];
this['accel']['y']=_0x375039['accel']['y'];
this['health']=_0x375039['health'];
this['_killed']=_0x375039['_killed'];
this['standing']=_0x375039['standing'];
this['type']=_0x375039['type'];
this['checkAgainst']=_0x375039['checkAgainst'];
this['collides']=_0x375039['collides'];
ig['merge'](this,_0x54de6e);

},'addAnim':function(_0x42c3a9,_0xfa29a9,_0x93ba1e,_0x75d59c){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x42c3a9+'\x20to.';
_0xfa29a9=new ig['Animation'](this['animSheet'],_0xfa29a9,_0x93ba1e,_0x75d59c);
this['anims'][_0x42c3a9]=_0xfa29a9;
this['currentAnim']||(this['currentAnim']=_0xfa29a9);
return _0xfa29a9;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x3fad7e=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x3fad7e);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x320c6a,_0x54bdb4,_0x188224,_0x17fe13){
return _0x54bdb4?(_0x320c6a+_0x54bdb4*ig['system']['tick'])['limit'](-_0x17fe13,_0x17fe13):_0x188224?(_0x54bdb4=_0x188224*ig['system']['tick'],0x0<_0x320c6a-_0x54bdb4?_0x320c6a-_0x54bdb4:0x0>_0x320c6a+_0x54bdb4?_0x320c6a+_0x54bdb4:0x0):_0x320c6a['limit'](-_0x17fe13,_0x17fe13);

},'handleMovementTrace':function(_0x2c43af){
this['standing']=!0x1;
_0x2c43af['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x2c43af['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2c43af['collision']['slope']){
var _0xf91c8=_0x2c43af['collision']['slope'];
if(0x0<this['bounciness']){
var _0xc5aac6=this['vel']['x']*_0xf91c8['nx']+this['vel']['y']*_0xf91c8['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xf91c8['nx']*_0xc5aac6)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0xf91c8['ny']*_0xc5aac6)*this['bounciness'];

}else _0xc5aac6=(this['vel']['x']*_0xf91c8['x']+this['vel']['y']*_0xf91c8['y'])/(_0xf91c8['x']*_0xf91c8['x']+_0xf91c8['y']*_0xf91c8['y']),this['vel']['x']=_0xf91c8['x']*_0xc5aac6,this['vel']['y']=_0xf91c8['y']*_0xc5aac6,_0xf91c8=Math['atan2'](_0xf91c8['x'],_0xf91c8['y']),_0xf91c8>this['slopeStanding']['min']&&_0xf91c8<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x2c43af['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x84c2b4){
this['health']-=_0x84c2b4;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x1af1b3){
return!(this['pos']['x']>=_0x1af1b3['pos']['x']+_0x1af1b3['size']['x']||this['pos']['x']+this['size']['x']<=_0x1af1b3['pos']['x']||this['pos']['y']>=_0x1af1b3['pos']['y']+_0x1af1b3['size']['y']||this['pos']['y']+this['size']['y']<=_0x1af1b3['pos']['y']);

},'distanceTo':function(_0x543793){
var _0x3f2703=this['pos']['x']+this['size']['x']/0x2-(_0x543793['pos']['x']+_0x543793['size']['x']/0x2);
_0x543793=this['pos']['y']+this['size']['y']/0x2-(_0x543793['pos']['y']+_0x543793['size']['y']/0x2);
return Math['sqrt'](_0x3f2703*_0x3f2703+_0x543793*_0x543793);

},'angleTo':function(_0x420c2b){
return Math['atan2'](_0x420c2b['pos']['y']+_0x420c2b['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x420c2b['pos']['x']+_0x420c2b['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x515923,_0x4f8bc2){
_0x515923['checkAgainst']&_0x4f8bc2['type']&&_0x515923['check'](_0x4f8bc2);
_0x4f8bc2['checkAgainst']&_0x515923['type']&&_0x4f8bc2['check'](_0x515923);
_0x515923['collides']&&_0x4f8bc2['collides']&&_0x515923['collides']+_0x4f8bc2['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x515923,_0x4f8bc2);

};
ig['Entity']['solveCollision']=function(_0x4f8d40,_0x389fd1){
var _0x4ee267=null;
if(_0x4f8d40['collides']==ig['Entity']['COLLIDES']['LITE']||_0x389fd1['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4ee267=_0x4f8d40;
else if(_0x389fd1['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4f8d40['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4ee267=_0x389fd1;
_0x4f8d40['last']['x']+_0x4f8d40['size']['x']>_0x389fd1['last']['x']&&_0x4f8d40['last']['x']<_0x389fd1['last']['x']+_0x389fd1['size']['x']?(_0x4f8d40['last']['y']<_0x389fd1['last']['y']?ig['Entity']['seperateOnYAxis'](_0x4f8d40,_0x389fd1,_0x4ee267):ig['Entity']['seperateOnYAxis'](_0x389fd1,_0x4f8d40,_0x4ee267),_0x4f8d40['collideWith'](_0x389fd1,'y'),_0x389fd1['collideWith'](_0x4f8d40,'y')):_0x4f8d40['last']['y']+_0x4f8d40['size']['y']>_0x389fd1['last']['y']&&_0x4f8d40['last']['y']<_0x389fd1['last']['y']+_0x389fd1['size']['y']&&(_0x4f8d40['last']['x']<_0x389fd1['last']['x']?ig['Entity']['seperateOnXAxis'](_0x4f8d40,_0x389fd1,_0x4ee267):ig['Entity']['seperateOnXAxis'](_0x389fd1,_0x4f8d40,_0x4ee267),_0x4f8d40['collideWith'](_0x389fd1,'x'),_0x389fd1['collideWith'](_0x4f8d40,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x49e3b8,_0x3e2e10,_0x148724){
var _0x53440e=_0x49e3b8['pos']['x']+_0x49e3b8['size']['x']-_0x3e2e10['pos']['x'];
_0x148724?(_0x148724['vel']['x']=-_0x148724['vel']['x']*_0x148724['bounciness']+(_0x49e3b8===_0x148724?_0x3e2e10:_0x49e3b8)['vel']['x'],_0x3e2e10=ig['game']['collisionMap']['trace'](_0x148724['pos']['x'],_0x148724['pos']['y'],_0x148724==_0x49e3b8?-_0x53440e:_0x53440e,0x0,_0x148724['size']['x'],_0x148724['size']['y']),_0x148724['pos']['x']=_0x3e2e10['pos']['x']):(_0x148724=(_0x49e3b8['vel']['x']-_0x3e2e10['vel']['x'])/0x2,_0x49e3b8['vel']['x']=-_0x148724,_0x3e2e10['vel']['x']=_0x148724,_0x148724=ig['game']['collisionMap']['trace'](_0x49e3b8['pos']['x'],_0x49e3b8['pos']['y'],-_0x53440e/0x2,0x0,_0x49e3b8['size']['x'],_0x49e3b8['size']['y']),_0x49e3b8['pos']['x']=Math['floor'](_0x148724['pos']['x']),_0x49e3b8=ig['game']['collisionMap']['trace'](_0x3e2e10['pos']['x'],_0x3e2e10['pos']['y'],_0x53440e/0x2,0x0,_0x3e2e10['size']['x'],_0x3e2e10['size']['y']),_0x3e2e10['pos']['x']=Math['ceil'](_0x49e3b8['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x1cffa7,_0x52c505,_0x30bc1c){
var _0x29240e=_0x1cffa7['pos']['y']+_0x1cffa7['size']['y']-_0x52c505['pos']['y'];
if(_0x30bc1c){
_0x52c505=_0x1cffa7===_0x30bc1c?_0x52c505:_0x1cffa7;
_0x30bc1c['vel']['y']=-_0x30bc1c['vel']['y']*_0x30bc1c['bounciness']+_0x52c505['vel']['y'];
var _0x3a2ae0=0x0;
_0x30bc1c==_0x1cffa7&&Math['abs'](_0x30bc1c['vel']['y']-_0x52c505['vel']['y'])<_0x30bc1c['minBounceVelocity']&&(_0x30bc1c['standing']=!0x0,_0x3a2ae0=_0x52c505['vel']['x']*ig['system']['tick']);
_0x1cffa7=ig['game']['collisionMap']['trace'](_0x30bc1c['pos']['x'],_0x30bc1c['pos']['y'],_0x3a2ae0,_0x30bc1c==_0x1cffa7?-_0x29240e:_0x29240e,_0x30bc1c['size']['x'],_0x30bc1c['size']['y']);
_0x30bc1c['pos']['y']=_0x1cffa7['pos']['y'];
_0x30bc1c['pos']['x']=_0x1cffa7['pos']['x'];

}else ig['game']['gravity']&&(_0x52c505['standing']||0x0<_0x1cffa7['vel']['y'])?(_0x30bc1c=ig['game']['collisionMap']['trace'](_0x1cffa7['pos']['x'],_0x1cffa7['pos']['y'],0x0,-(_0x1cffa7['pos']['y']+_0x1cffa7['size']['y']-_0x52c505['pos']['y']),_0x1cffa7['size']['x'],_0x1cffa7['size']['y']),_0x1cffa7['pos']['y']=_0x30bc1c['pos']['y'],0x0<_0x1cffa7['bounciness']&&_0x1cffa7['vel']['y']>_0x1cffa7['minBounceVelocity']?_0x1cffa7['vel']['y']*=-_0x1cffa7['bounciness']:(_0x1cffa7['standing']=!0x0,_0x1cffa7['vel']['y']=0x0)):(_0x30bc1c=(_0x1cffa7['vel']['y']-_0x52c505['vel']['y'])/0x2,_0x1cffa7['vel']['y']=-_0x30bc1c,_0x52c505['vel']['y']=_0x30bc1c,_0x3a2ae0=_0x52c505['vel']['x']*ig['system']['tick'],_0x30bc1c=ig['game']['collisionMap']['trace'](_0x1cffa7['pos']['x'],_0x1cffa7['pos']['y'],_0x3a2ae0,-_0x29240e/0x2,_0x1cffa7['size']['x'],_0x1cffa7['size']['y']),_0x1cffa7['pos']['y']=_0x30bc1c['pos']['y'],_0x1cffa7=ig['game']['collisionMap']['trace'](_0x52c505['pos']['x'],_0x52c505['pos']['y'],0x0,_0x29240e/0x2,_0x52c505['size']['x'],_0x52c505['size']['y']),_0x52c505['pos']['y']=_0x1cffa7['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x505309,_0x5c032d){
this['tilesize']=_0x505309;
this['data']=_0x5c032d;
this['height']=_0x5c032d['length'];
this['width']=_0x5c032d[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x472a3c,_0x57dd36){
var _0x45b1b5=Math['floor'](_0x472a3c/this['tilesize']),_0x5e7d93=Math['floor'](_0x57dd36/this['tilesize']);
return 0x0<=_0x45b1b5&&_0x45b1b5<this['width']&&0x0<=_0x5e7d93&&_0x5e7d93<this['height']?this['data'][_0x5e7d93][_0x45b1b5]:0x0;

},'setTile':function(_0x43a41d,_0x1d0125,_0xde6cd6){
_0x43a41d=Math['floor'](_0x43a41d/this['tilesize']);
_0x1d0125=Math['floor'](_0x1d0125/this['tilesize']);
0x0<=_0x43a41d&&_0x43a41d<this['width']&&0x0<=_0x1d0125&&_0x1d0125<this['height']&&(this['data'][_0x1d0125][_0x43a41d]=_0xde6cd6);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x499019,_0x16b889,_0x155b31){
this['parent'](_0x499019,_0x16b889);
this['tiledef']=_0x155b31||ig['CollisionMap']['defaultTileDef'];
for(var _0xebbf06 in this['tiledef'])_0xebbf06|0x0>this['lastSlope']&&(this['lastSlope']=_0xebbf06|0x0);

},'trace':function(_0x3e9a8e,_0x45859f,_0x5f1f8a,_0x37f7ec,_0x596410,_0x225afa){
var _0x163213={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3e9a8e,'y':_0x45859f
},'tile':{
'x':0x0,'y':0x0
}
},_0x3e9906=Math['ceil'](Math['max'](Math['abs'](_0x5f1f8a),Math['abs'](_0x37f7ec))/this['tilesize']);
if(0x1<_0x3e9906)for(var _0x2053e5=_0x5f1f8a/_0x3e9906,_0x5de2a3=_0x37f7ec/_0x3e9906,_0x40414f=0x0;
_0x40414f<_0x3e9906&&(_0x2053e5||_0x5de2a3)&&!(this['_traceStep'](_0x163213,_0x3e9a8e,_0x45859f,_0x2053e5,_0x5de2a3,_0x596410,_0x225afa,_0x5f1f8a,_0x37f7ec,_0x40414f),_0x3e9a8e=_0x163213['pos']['x'],_0x45859f=_0x163213['pos']['y'],_0x163213['collision']['x']&&(_0x5f1f8a=_0x2053e5=0x0),_0x163213['collision']['y']&&(_0x37f7ec=_0x5de2a3=0x0),_0x163213['collision']['slope']);
_0x40414f++);
else this['_traceStep'](_0x163213,_0x3e9a8e,_0x45859f,_0x5f1f8a,_0x37f7ec,_0x596410,_0x225afa,_0x5f1f8a,_0x37f7ec,0x0);
return _0x163213;

},'_traceStep':function(_0x4b51ea,_0x24470a,_0x5603db,_0x197ebe,_0x5acf9e,_0x302c4c,_0x2be136,_0x18f052,_0x488a98,_0x29b802){
_0x4b51ea['pos']['x']+=_0x197ebe;
_0x4b51ea['pos']['y']+=_0x5acf9e;
var _0x1bd698=0x0;
if(_0x197ebe){
var _0x31ce3a=0x0<_0x197ebe?_0x302c4c:0x0,_0x1f33ff=0x0>_0x197ebe?this['tilesize']:0x0,_0x1bd698=Math['max'](Math['floor'](_0x5603db/this['tilesize']),0x0),_0x860659=Math['min'](Math['ceil']((_0x5603db+_0x2be136)/this['tilesize']),this['height']);
_0x197ebe=Math['floor']((_0x4b51ea['pos']['x']+_0x31ce3a)/this['tilesize']);
var _0x17d9ac=Math['floor']((_0x24470a+_0x31ce3a)/this['tilesize']);
if(0x0<_0x29b802||_0x197ebe==_0x17d9ac||0x0>_0x17d9ac||_0x17d9ac>=this['width'])_0x17d9ac=-0x1;
if(0x0<=_0x197ebe&&_0x197ebe<this['width'])for(var _0x2f15ce=_0x1bd698;
_0x2f15ce<_0x860659&&!(-0x1!=_0x17d9ac&&(_0x1bd698=this['data'][_0x2f15ce][_0x17d9ac],0x1<_0x1bd698&&_0x1bd698<=this['lastSlope']&&this['_checkTileDef'](_0x4b51ea,_0x1bd698,_0x24470a,_0x5603db,_0x18f052,_0x488a98,_0x302c4c,_0x2be136,_0x17d9ac,_0x2f15ce)));
_0x2f15ce++)if(_0x1bd698=this['data'][_0x2f15ce][_0x197ebe],0x1==_0x1bd698||_0x1bd698>this['lastSlope']||0x1<_0x1bd698&&this['_checkTileDef'](_0x4b51ea,_0x1bd698,_0x24470a,_0x5603db,_0x18f052,_0x488a98,_0x302c4c,_0x2be136,_0x197ebe,_0x2f15ce)){
if(0x1<_0x1bd698&&_0x1bd698<=this['lastSlope']&&_0x4b51ea['collision']['slope'])break;
_0x4b51ea['collision']['x']=!0x0;
_0x4b51ea['tile']['x']=_0x1bd698;
_0x24470a=_0x4b51ea['pos']['x']=_0x197ebe*this['tilesize']-_0x31ce3a+_0x1f33ff;
_0x18f052=0x0;
break;

}
}if(_0x5acf9e){
_0x31ce3a=0x0<_0x5acf9e?_0x2be136:0x0;
_0x5acf9e=0x0>_0x5acf9e?this['tilesize']:0x0;
_0x1bd698=Math['max'](Math['floor'](_0x4b51ea['pos']['x']/this['tilesize']),0x0);
_0x1f33ff=Math['min'](Math['ceil']((_0x4b51ea['pos']['x']+_0x302c4c)/this['tilesize']),this['width']);
_0x2f15ce=Math['floor']((_0x4b51ea['pos']['y']+_0x31ce3a)/this['tilesize']);
_0x860659=Math['floor']((_0x5603db+_0x31ce3a)/this['tilesize']);
if(0x0<_0x29b802||_0x2f15ce==_0x860659||0x0>_0x860659||_0x860659>=this['height'])_0x860659=-0x1;
if(0x0<=_0x2f15ce&&_0x2f15ce<this['height'])for(_0x197ebe=_0x1bd698;
_0x197ebe<_0x1f33ff&&!(-0x1!=_0x860659&&(_0x1bd698=this['data'][_0x860659][_0x197ebe],0x1<_0x1bd698&&_0x1bd698<=this['lastSlope']&&this['_checkTileDef'](_0x4b51ea,_0x1bd698,_0x24470a,_0x5603db,_0x18f052,_0x488a98,_0x302c4c,_0x2be136,_0x197ebe,_0x860659)));
_0x197ebe++)if(_0x1bd698=this['data'][_0x2f15ce][_0x197ebe],0x1==_0x1bd698||_0x1bd698>this['lastSlope']||0x1<_0x1bd698&&this['_checkTileDef'](_0x4b51ea,_0x1bd698,_0x24470a,_0x5603db,_0x18f052,_0x488a98,_0x302c4c,_0x2be136,_0x197ebe,_0x2f15ce)){
if(0x1<_0x1bd698&&_0x1bd698<=this['lastSlope']&&_0x4b51ea['collision']['slope'])break;
_0x4b51ea['collision']['y']=!0x0;
_0x4b51ea['tile']['y']=_0x1bd698;
_0x4b51ea['pos']['y']=_0x2f15ce*this['tilesize']-_0x31ce3a+_0x5acf9e;
break;

}
}
},'_checkTileDef':function(_0x3a0d55,_0x447253,_0x2ee635,_0x1758d4,_0x5f5321,_0x64c304,_0x278af1,_0x5974e7,_0x1af6c6,_0x3196d6){
var _0x19cf86=this['tiledef'][_0x447253];
if(!_0x19cf86)return!0x1;
_0x447253=(_0x19cf86[0x2]-_0x19cf86[0x0])*this['tilesize'];
var _0x477a91=(_0x19cf86[0x3]-_0x19cf86[0x1])*this['tilesize'],_0x43d5c3=_0x19cf86[0x4];
_0x278af1=_0x2ee635+_0x5f5321+(0x0>_0x477a91?_0x278af1:0x0)-(_0x1af6c6+_0x19cf86[0x0])*this['tilesize'];
_0x5974e7=_0x1758d4+_0x64c304+(0x0<_0x447253?_0x5974e7:0x0)-(_0x3196d6+_0x19cf86[0x1])*this['tilesize'];
if(0x0<_0x447253*_0x5974e7-_0x477a91*_0x278af1){
if(0x0>_0x5f5321*-_0x477a91+_0x64c304*_0x447253)return _0x43d5c3;
_0x1af6c6=Math['sqrt'](_0x447253*_0x447253+_0x477a91*_0x477a91);
_0x3196d6=_0x477a91/_0x1af6c6;
_0x1af6c6=-_0x447253/_0x1af6c6;
var _0x543117=_0x278af1*_0x3196d6+_0x5974e7*_0x1af6c6,_0x19cf86=_0x3196d6*_0x543117,_0x543117=_0x1af6c6*_0x543117;
if(_0x19cf86*_0x19cf86+_0x543117*_0x543117>=_0x5f5321*_0x5f5321+_0x64c304*_0x64c304)return _0x43d5c3||0.5>_0x447253*(_0x5974e7-_0x64c304)-_0x477a91*(_0x278af1-_0x5f5321);
_0x3a0d55['pos']['x']=_0x2ee635+_0x5f5321-_0x19cf86;
_0x3a0d55['pos']['y']=_0x1758d4+_0x64c304-_0x543117;
_0x3a0d55['collision']['slope']={
'x':_0x447253,'y':_0x477a91,'nx':_0x3196d6,'ny':_0x1af6c6
};
return!0x0;

}return!0x1;

}
});
var _0x539651=0x1/0x3,_0x4f8899=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x4f8899,!0x0],6:[0x0,_0x4f8899,0x1,_0x539651,!0x0],7:[0x0,_0x539651,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x4f8899,0x1,0x1,0x0,!0x0],43:[_0x539651,0x1,_0x4f8899,0x0,!0x0],54:[0x0,0x1,_0x539651,0x0,!0x0],27:[0x0,0x0,0x1,_0x539651,!0x0],28:[0x0,_0x539651,0x1,_0x4f8899,!0x0],29:[0x0,_0x4f8899,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x539651,0x1,!0x0],44:[_0x539651,0x0,_0x4f8899,0x1,!0x0],55:[_0x4f8899,0x0,0x1,0x1,!0x0],16:[0x1,_0x539651,0x0,0x0,!0x0],17:[0x1,_0x4f8899,0x0,_0x539651,!0x0],18:[0x1,0x1,0x0,_0x4f8899,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x539651,0x1,0x0,0x0,!0x0],41:[_0x4f8899,0x1,_0x539651,0x0,!0x0],52:[0x1,0x1,_0x4f8899,0x0,!0x0],38:[0x1,_0x4f8899,0x0,0x1,!0x0],39:[0x1,_0x539651,0x0,_0x4f8899,!0x0],40:[0x1,0x0,0x0,_0x539651,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x4f8899,0x1,!0x0],42:[_0x4f8899,0x0,_0x539651,0x1,!0x0],53:[_0x539651,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x337e7c,_0x389a34,_0x2e6a39,_0x364249){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x337e7c+_0x2e6a39,'y':_0x389a34+_0x364249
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

},'init':function(_0xe3eb3c,_0x785086,_0x47d4a8){
this['parent'](_0xe3eb3c,_0x785086);
this['setTileset'](_0x47d4a8);

},'setTileset':function(_0x17a4ab){
this['tilesetName']=_0x17a4ab instanceof ig['Image']?_0x17a4ab['path']:_0x17a4ab;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x197be4,_0x320225){
this['scroll']['x']=_0x197be4/this['distance'];
this['scroll']['y']=_0x320225/this['distance'];

},'preRenderMapToChunks':function(){
var _0xcfb26c=this['width']*this['tilesize']*ig['system']['scale'],_0x44893f=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0xcfb26c,_0x44893f),this['chunkSize']);
var _0x47cf29=Math['ceil'](_0xcfb26c/this['chunkSize']),_0x339cd7=Math['ceil'](_0x44893f/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x16e704=0x0;
_0x16e704<_0x339cd7;
_0x16e704++){
this['preRenderedChunks'][_0x16e704]=[];
for(var _0x2b7c76=0x0;
_0x2b7c76<_0x47cf29;
_0x2b7c76++)this['preRenderedChunks'][_0x16e704][_0x2b7c76]=this['preRenderChunk'](_0x2b7c76,_0x16e704,_0x2b7c76==_0x47cf29-0x1?_0xcfb26c-_0x2b7c76*this['chunkSize']:this['chunkSize'],_0x16e704==_0x339cd7-0x1?_0x44893f-_0x16e704*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x352ee7,_0x544b21,_0x515614,_0xaa1d76){
var _0x3d0a0f=_0x515614/this['tilesize']/ ig['system']['scale']+0x1,_0xec33be=_0xaa1d76/this['tilesize']/ ig['system']['scale']+0x1,_0x222cef=_0x352ee7*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x3c63c9=_0x544b21*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x352ee7=Math['floor'](_0x352ee7*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x544b21=Math['floor'](_0x544b21*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x4ee4ea=ig['$new']('canvas');
_0x4ee4ea['width']=_0x515614;
_0x4ee4ea['height']=_0xaa1d76;
_0x4ee4ea['retinaResolutionEnabled']=!0x1;
_0xaa1d76=_0x4ee4ea['getContext']('2d');
ig['System']['scaleMode'](_0x4ee4ea,_0xaa1d76);
_0x515614=ig['system']['context'];
ig['system']['context']=_0xaa1d76;
for(_0xaa1d76=0x0;
_0xaa1d76<_0x3d0a0f;
_0xaa1d76++)for(var _0x2d7bec=0x0;
_0x2d7bec<_0xec33be;
_0x2d7bec++)if(_0xaa1d76+_0x352ee7<this['width']&&_0x2d7bec+_0x544b21<this['height']){
var _0x2516e5=this['data'][_0x2d7bec+_0x544b21][_0xaa1d76+_0x352ee7];
_0x2516e5&&this['tiles']['drawTile'](_0xaa1d76*this['tilesize']-_0x222cef,_0x2d7bec*this['tilesize']-_0x3c63c9,_0x2516e5-0x1,this['tilesize']);

}ig['system']['context']=_0x515614;
return _0x4ee4ea;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5ca251=ig['system']['getDrawPos'](this['scroll']['x']),_0x2b1903=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0xc29a7b=this['width']*this['tilesize']*ig['system']['scale'],_0x5ca251=(_0x5ca251%_0xc29a7b+_0xc29a7b)%_0xc29a7b,_0xc29a7b=this['height']*this['tilesize']*ig['system']['scale'],_0x2b1903=(_0x2b1903%_0xc29a7b+_0xc29a7b)%_0xc29a7b;
var _0xc29a7b=Math['max'](Math['floor'](_0x5ca251/this['chunkSize']),0x0),_0x5039f5=Math['max'](Math['floor'](_0x2b1903/this['chunkSize']),0x0),_0x236cb6=Math['ceil']((_0x5ca251+ig['system']['realWidth'])/this['chunkSize']),_0x16f610=Math['ceil']((_0x2b1903+ig['system']['realHeight'])/this['chunkSize']),_0xabb31f=this['preRenderedChunks'][0x0]['length'],_0x3c3a91=this['preRenderedChunks']['length'];
this['repeat']||(_0x236cb6=Math['min'](_0x236cb6,_0xabb31f),_0x16f610=Math['min'](_0x16f610,_0x3c3a91));
for(var _0x8ba07d=0x0;
_0x5039f5<_0x16f610;
_0x5039f5++){
for(var _0x505cbb=0x0,_0x5db960=_0xc29a7b;
_0x5db960<_0x236cb6;
_0x5db960++){
var _0x45688=this['preRenderedChunks'][_0x5039f5%_0x3c3a91][_0x5db960%_0xabb31f],_0x13f82b=-_0x5ca251+_0x5db960*this['chunkSize']-_0x505cbb,_0x9fbaf5=-_0x2b1903+_0x5039f5*this['chunkSize']-_0x8ba07d;
ig['system']['context']['drawImage'](_0x45688,_0x13f82b,_0x9fbaf5);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x13f82b,_0x9fbaf5,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x45688['width']<this['chunkSize']&&_0x13f82b+_0x45688['width']<ig['system']['realWidth']&&(_0x505cbb+=this['chunkSize']-_0x45688['width'],_0x236cb6++);

}this['repeat']&&_0x45688['height']<this['chunkSize']&&_0x9fbaf5+_0x45688['height']<ig['system']['realHeight']&&(_0x8ba07d+=this['chunkSize']-_0x45688['height'],_0x16f610++);

}
},'drawTiled':function(){
for(var _0xd6f7c3=0x0,_0x712e6a=null,_0x622e48=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x141edb=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x2380da=this['scroll']['x']%this['tilesize'],_0x120ef1=this['scroll']['y']%this['tilesize'],_0x5813e5=-_0x2380da-this['tilesize'],_0x2380da=ig['system']['width']+this['tilesize']-_0x2380da,_0x5dbabf=ig['system']['height']+this['tilesize']-_0x120ef1,_0x287628=-0x1,_0x120ef1=-_0x120ef1-this['tilesize'];
_0x120ef1<_0x5dbabf;
_0x287628++,_0x120ef1+=this['tilesize']){
var _0x9b5bd9=_0x287628+_0x141edb;
if(_0x9b5bd9>=this['height']||0x0>_0x9b5bd9){
if(!this['repeat'])continue;
_0x9b5bd9=(_0x9b5bd9%this['height']+this['height'])%this['height'];

}for(var _0x29689e=-0x1,_0x2acae7=_0x5813e5;
_0x2acae7<_0x2380da;
_0x29689e++,_0x2acae7+=this['tilesize']){
_0xd6f7c3=_0x29689e+_0x622e48;
if(_0xd6f7c3>=this['width']||0x0>_0xd6f7c3){
if(!this['repeat'])continue;
_0xd6f7c3=(_0xd6f7c3%this['width']+this['width'])%this['width'];

}if(_0xd6f7c3=this['data'][_0x9b5bd9][_0xd6f7c3])(_0x712e6a=this['anims'][_0xd6f7c3-0x1])?_0x712e6a['draw'](_0x2acae7,_0x120ef1):this['tiles']['drawTile'](_0x2acae7,_0x120ef1,_0xd6f7c3-0x1,this['tilesize']);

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

},'loadLevel':function(_0x20cdb4){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x3a35d1=0x0;
_0x3a35d1<_0x20cdb4['entities']['length'];
_0x3a35d1++){
var _0x4f18de=_0x20cdb4['entities'][_0x3a35d1];
this['spawnEntity'](_0x4f18de['type'],_0x4f18de['x'],_0x4f18de['y'],_0x4f18de['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x3a35d1=0x0;
_0x3a35d1<_0x20cdb4['layer']['length'];
_0x3a35d1++)if(_0x4f18de=_0x20cdb4['layer'][_0x3a35d1],'collision'==_0x4f18de['name'])this['collisionMap']=new ig['CollisionMap'](_0x4f18de['tilesize'],_0x4f18de['data']);
else{
var _0x2ccfba=new ig['BackgroundMap'](_0x4f18de['tilesize'],_0x4f18de['data'],_0x4f18de['tilesetName']);
_0x2ccfba['anims']=this['backgroundAnims'][_0x4f18de['tilesetName']]||{

};
_0x2ccfba['repeat']=_0x4f18de['repeat'];
_0x2ccfba['distance']=_0x4f18de['distance'];
_0x2ccfba['foreground']=!!_0x4f18de['foreground'];
_0x2ccfba['preRender']=!!_0x4f18de['preRender'];
_0x2ccfba['name']=_0x4f18de['name'];
this['backgroundMaps']['push'](_0x2ccfba);

}for(_0x3a35d1=0x0;
_0x3a35d1<this['entities']['length'];
_0x3a35d1++)this['entities'][_0x3a35d1]['ready']();

},'loadLevelDeferred':function(_0x4eef0a){
this['_levelToLoad']=_0x4eef0a;

},'getMapByName':function(_0x2b5b32){
if('collision'==_0x2b5b32)return this['collisionMap'];
for(var _0x176839=0x0;
_0x176839<this['backgroundMaps']['length'];
_0x176839++)if(this['backgroundMaps'][_0x176839]['name']==_0x2b5b32)return this['backgroundMaps'][_0x176839];
return null;

},'getEntityByName':function(_0x3bddb3){
return this['namedEntities'][_0x3bddb3];

},'getEntitiesByType':function(_0x275d31){
_0x275d31='string'===typeof _0x275d31?ig['global'][_0x275d31]:_0x275d31;
for(var _0x2fdaeb=[],_0xaa6af=0x0;
_0xaa6af<this['entities']['length'];
_0xaa6af++){
var _0x19ca20=this['entities'][_0xaa6af];
_0x19ca20 instanceof _0x275d31&&!_0x19ca20['_killed']&&_0x2fdaeb['push'](_0x19ca20);

}return _0x2fdaeb;

},'spawnEntity':function(_0x33f60f,_0x45a87d,_0x1968f5,_0x4f1130){
var _0xd79653='string'===typeof _0x33f60f?ig['global'][_0x33f60f]:_0x33f60f;
if(!_0xd79653)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x33f60f;
_0x33f60f=new _0xd79653(_0x45a87d,_0x1968f5,_0x4f1130||{

});
this['entities']['push'](_0x33f60f);
_0x33f60f['name']&&(this['namedEntities'][_0x33f60f['name']]=_0x33f60f);
return _0x33f60f;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x431f15){
_0x431f15['name']&&delete this['namedEntities'][_0x431f15['name']];
_0x431f15['_killed']=!0x0;
_0x431f15['type']=ig['Entity']['TYPE']['NONE'];
_0x431f15['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x431f15['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x431f15);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x3027ae=0x0;
_0x3027ae<this['_deferredKill']['length'];
_0x3027ae++)this['_deferredKill'][_0x3027ae]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x3027ae]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x13e510 in this['backgroundAnims']){
var _0x3027ae=this['backgroundAnims'][_0x13e510],_0x2ffeaf;
for(_0x2ffeaf in _0x3027ae)_0x3027ae[_0x2ffeaf]['update']();

}
},'updateEntities':function(){
for(var _0x268023=0x0;
_0x268023<this['entities']['length'];
_0x268023++){
var _0x3b6781=this['entities'][_0x268023];
_0x3b6781['_killed']||_0x3b6781['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x35beed;
for(_0x35beed=0x0;
_0x35beed<this['backgroundMaps']['length'];
_0x35beed++){
var _0x883401=this['backgroundMaps'][_0x35beed];
if(_0x883401['foreground'])break;
_0x883401['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x883401['draw']();

}this['drawEntities']();
for(_0x35beed;
_0x35beed<this['backgroundMaps']['length'];
_0x35beed++)_0x883401=this['backgroundMaps'][_0x35beed],_0x883401['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x883401['draw']();

},'drawEntities':function(){
for(var _0x4f1623=0x0;
_0x4f1623<this['entities']['length'];
_0x4f1623++)this['entities'][_0x4f1623]['draw']();

},'checkEntities':function(){
for(var _0x31d6aa={

},_0x1859ff=0x0;
_0x1859ff<this['entities']['length'];
_0x1859ff++){
var _0x3d7f77=this['entities'][_0x1859ff];
if(!(_0x3d7f77['type']==ig['Entity']['TYPE']['NONE']&&_0x3d7f77['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3d7f77['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x59060b={

},_0xbdc68e=Math['floor'](_0x3d7f77['pos']['y']/this['cellSize']),_0x29bd4a=Math['floor']((_0x3d7f77['pos']['x']+_0x3d7f77['size']['x'])/this['cellSize'])+0x1,_0x254bf2=Math['floor']((_0x3d7f77['pos']['y']+_0x3d7f77['size']['y'])/this['cellSize'])+0x1,_0x88a8d=Math['floor'](_0x3d7f77['pos']['x']/this['cellSize']);
_0x88a8d<_0x29bd4a;
_0x88a8d++)for(var _0x332b95=_0xbdc68e;
_0x332b95<_0x254bf2;
_0x332b95++)if(_0x31d6aa[_0x88a8d])if(_0x31d6aa[_0x88a8d][_0x332b95]){
for(var _0x4d642b=_0x31d6aa[_0x88a8d][_0x332b95],_0xbec9cc=0x0;
_0xbec9cc<_0x4d642b['length'];
_0xbec9cc++)_0x3d7f77['touches'](_0x4d642b[_0xbec9cc])&&!_0x59060b[_0x4d642b[_0xbec9cc]['id']]&&(_0x59060b[_0x4d642b[_0xbec9cc]['id']]=!0x0,ig['Entity']['checkPair'](_0x3d7f77,_0x4d642b[_0xbec9cc]));
_0x4d642b['push'](_0x3d7f77);

}else _0x31d6aa[_0x88a8d][_0x332b95]=[_0x3d7f77];
else _0x31d6aa[_0x88a8d]={

},_0x31d6aa[_0x88a8d][_0x332b95]=[_0x3d7f77];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x18d8eb,_0xa8ea03){
return _0x18d8eb['zIndex']-_0xa8ea03['zIndex'];

},'POS_X':function(_0xafab87,_0x33e23a){
return _0xafab87['pos']['x']+_0xafab87['size']['x']-(_0x33e23a['pos']['x']+_0x33e23a['size']['x']);

},'POS_Y':function(_0x393a43,_0x11a97c){
return _0x393a43['pos']['y']+_0x393a43['size']['y']-(_0x11a97c['pos']['y']+_0x11a97c['size']['y']);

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
'CRISP':function(_0x4d0d5b,_0x118678){
_0x118678['imageSmoothingEnabled']=_0x118678['msImageSmoothingEnabled']=_0x118678['mozImageSmoothingEnabled']=_0x118678['oImageSmoothingEnabled']=!0x1;
_0x4d0d5b['style']['imageRendering']='-moz-crisp-edges';
_0x4d0d5b['style']['imageRendering']='-o-crisp-edges';
_0x4d0d5b['style']['imageRendering']='-webkit-optimize-contrast';
_0x4d0d5b['style']['imageRendering']='crisp-edges';
_0x4d0d5b['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x241d91,_0x23ac4e){
_0x23ac4e['imageSmoothingEnabled']=_0x23ac4e['msImageSmoothingEnabled']=_0x23ac4e['mozImageSmoothingEnabled']=_0x23ac4e['oImageSmoothingEnabled']=!0x0;
_0x241d91['style']['imageRendering']='';
_0x241d91['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x1db4eb=!0x1;
try{
_0x1db4eb=window['self']!==window['top'],!0x1===_0x1db4eb&&(_0x1db4eb=0x0<window['frames']['length']);

}catch(_0x39ba39){
_0x1db4eb=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x5a3232){
var _0x4ffacf=_0x5a3232['target']['tagName'];
if(!('INPUT'==_0x4ffacf||'TEXTAREA'==_0x4ffacf))if(_0x4ffacf='keydown'==_0x5a3232['type']?_0x5a3232['keyCode']:0x2==_0x5a3232['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x1db4eb&&0x0>_0x4ffacf&&window['focus'](),('touchstart'==_0x5a3232['type']||'mousedown'==_0x5a3232['type'])&&this['mousemove'](_0x5a3232),_0x4ffacf=this['bindings'][_0x4ffacf])this['actions'][_0x4ffacf]=!0x0,this['locks'][_0x4ffacf]||(this['presses'][_0x4ffacf]=!0x0,this['locks'][_0x4ffacf]=!0x0),_0x5a3232['stopPropagation'](),_0x5a3232['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x1129a0){
var _0x33cb42=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x48289f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x48289f=ig['system']['canvas']['getBoundingClientRect']());
_0x1129a0=_0x1129a0['touches']?_0x1129a0['touches'][0x0]:_0x1129a0;
this['mouse']['x']=(_0x1129a0['clientX']-_0x48289f['left'])/_0x33cb42;
this['mouse']['y']=(_0x1129a0['clientY']-_0x48289f['top'])/_0x33cb42;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x10d61d){

}
},'keyup':function(_0x4bf0ce){
var _0x4a770c=_0x4bf0ce['target']['tagName'];
if(!('INPUT'==_0x4a770c||'TEXTAREA'==_0x4a770c))if(_0x4a770c=this['bindings']['keyup'==_0x4bf0ce['type']?_0x4bf0ce['keyCode']:0x2==_0x4bf0ce['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x4a770c]=!0x0;
_0x4bf0ce['stopPropagation']();
_0x4bf0ce['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x156dd9){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'leaguespartan','source':'media/fonts/leaguespartan-bold'
},{
'name':'montserratBlack','source':'media/fonts/montserrat-black'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x416f69=document['createElement']('style');
_0x416f69['type']='text/css';
for(var _0x4b572b='',_0x2e5013=0x0;
_0x2e5013<this['fonts']['length'];
_0x2e5013++)var _0x418cd0=this['fonts'][_0x2e5013],_0x4b572b=_0x4b572b+('@font-face\x20{
font-family:\x20\x27'+_0x418cd0['name']+'\x27;
src:\x20url(\x27'+_0x418cd0['source']+'.otf\x27)\x20format(\x27OpenType\x27)
}');
_0x416f69['appendChild'](document['createTextNode'](_0x4b572b));
document['head']['appendChild'](_0x416f69);

}
},'isValid':function(){
for(var _0x4a7000=0x0;
_0x4a7000<this['fonts']['length'];
_0x4a7000++)if(!this['_isValidName'](this['fonts'][_0x4a7000]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x10a116){
return-0x1==_0x10a116['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x39daae,_0x6e5a15){
this['onload']=_0x39daae;
this['onerror']=_0x6e5a15;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x524929=[],_0x4f7731=0x0;
_0x4f7731<this['fontInfo']['fonts']['length'];
_0x4f7731++){
var _0x2148d7=new FontFaceObserver(this['fontInfo']['fonts'][_0x4f7731]['name']);
_0x524929['push'](_0x2148d7['load']());

}Promise['all'](_0x524929)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x596b95,_0x1ae76c,_0x522094,_0x51b8a6){
if(this['JQUERYAVAILABLE'])_0x596b95['on'](_0x1ae76c,_0x522094);
else _0x596b95['addEventListener'](_0x1ae76c,_0x522094,_0x51b8a6);

},'create':function(_0x5da6e3){
return this['JQUERYAVAILABLE']?$('<'+_0x5da6e3+'>'):ig['$new'](_0x5da6e3);

},'getElementByClass':function(_0xe944ee){
return this['JQUERYAVAILABLE']?$('.'+_0xe944ee):document['getElementsByClassName'](_0xe944ee);

},'getElementById':function(_0x4ca93e){
return this['JQUERYAVAILABLE']?0x0<$(_0x4ca93e)['length']?$(_0x4ca93e):null:ig['$'](_0x4ca93e);

},'appendChild':function(_0x53f949,_0x1f9033){
this['JQUERYAVAILABLE']?_0x53f949['append'](_0x1f9033):_0x53f949['appendChild'](_0x1f9033);

},'appendToBody':function(_0x368761){
this['JQUERYAVAILABLE']?$('body')['append'](_0x368761):document['body']['appendChild'](_0x368761);

},'resize':function(_0xa37c8c,_0x2e6dc6,_0x470665){
if(this['JQUERYAVAILABLE'])_0xa37c8c['width'](_0x2e6dc6['toFixed'](0x2)),_0xa37c8c['height'](_0x470665['toFixed'](0x2));
else{
var _0x3e6cb0=_0xa37c8c['style']['visibility'];
_0x2e6dc6='width:'+_0x2e6dc6['toFixed'](0x2)+'px;
\x20height:'+_0x470665['toFixed'](0x2)+'px;
';
this['attr'](_0xa37c8c,'style',_0x2e6dc6);
_0xa37c8c['style']['visibility']=_0x3e6cb0;

}
},'resizeOffsetLeft':function(_0x22edbc,_0x51a012,_0x36bbca,_0x3c1af6){
if(this['JQUERYAVAILABLE'])_0x22edbc['width'](_0x51a012['toFixed'](0x2)),_0x22edbc['height'](_0x36bbca['toFixed'](0x2)),_0x22edbc['css']('left',_0x3c1af6);
else{
var _0x404c58=_0x22edbc['style']['visibility'];
_0x51a012='width:'+_0x51a012['toFixed'](0x2)+'px;
\x20height:'+_0x36bbca['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3c1af6['toFixed'](0x2)+'px;
';
this['attr'](_0x22edbc,'style',_0x51a012);
_0x22edbc['style']['visibility']=_0x404c58;

}
},'resizeOffset':function(_0x311406,_0x5cfb88,_0x48d5d2,_0x90650e,_0x344d9c){
if(this['JQUERYAVAILABLE'])_0x311406['width'](_0x5cfb88['toFixed'](0x2)),_0x311406['height'](_0x48d5d2['toFixed'](0x2)),_0x311406['css']('left',_0x90650e),_0x311406['css']('top',_0x344d9c);
else{
var _0x2987f9=_0x311406['style']['visibility'];
_0x5cfb88='width:'+_0x5cfb88['toFixed'](0x2)+'px;
\x20height:'+_0x48d5d2['toFixed'](0x2)+'px;
\x20left:\x20'+_0x90650e['toFixed'](0x2)+'px;
\x20top:\x20'+_0x344d9c['toFixed'](0x2)+'px;
';
this['attr'](_0x311406,'style',_0x5cfb88);
_0x311406['style']['visibility']=_0x2987f9;

}
},'css':function(_0x408eea,_0x271d9c){
if(this['JQUERYAVAILABLE'])_0x408eea['css'](_0x271d9c);
else{
var _0x24ba49='',_0x39870f;
for(_0x39870f in _0x271d9c)_0x24ba49+=_0x39870f+':'+_0x271d9c[_0x39870f]+';
';
this['attr'](_0x408eea,'style',_0x24ba49);

}
},'getOffsets':function(_0x13c07f){
return this['JQUERYAVAILABLE']?(_0x13c07f=_0x13c07f['offset'](),{
'left':_0x13c07f['left'],'top':_0x13c07f['top']
}):{
'left':_0x13c07f['offsetLeft'],'top':_0x13c07f['offsetTop']
};

},'attr':function(_0x59372f,_0x1f8b3a,_0xeae800){
if('undefined'===typeof _0xeae800)return this['JQUERYAVAILABLE']?_0x59372f['attr'](_0x1f8b3a):_0x59372f['getAttribute'](_0x1f8b3a);
this['JQUERYAVAILABLE']?_0x59372f['attr'](_0x1f8b3a,_0xeae800):_0x59372f['setAttribute'](_0x1f8b3a,_0xeae800);

},'show':function(_0x2ebb71){
_0x2ebb71&&'undefined'!==typeof _0x2ebb71&&(this['JQUERYAVAILABLE']?(_0x2ebb71['show'](),_0x2ebb71['css']('visibility','visible')):_0x2ebb71&&(_0x2ebb71['style']?_0x2ebb71['style']['visibility']='visible':_0x2ebb71[0x0]&&(_0x2ebb71[0x0]['style']['visibility']='visible')));

},'hide':function(_0x39ecda){
_0x39ecda&&'undefined'!==typeof _0x39ecda&&(this['JQUERYAVAILABLE']?(_0x39ecda['hide'](),_0x39ecda['css']('visibility','hidden')):_0x39ecda&&(_0x39ecda['style']?_0x39ecda['style']['visibility']='hidden':_0x39ecda[0x0]&&(_0x39ecda[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x43cedd){
for(var _0x24db04=window['location']['search']['substring'](0x1)['split']('&'),_0x334998=0x0;
_0x334998<_0x24db04['length'];
_0x334998++){
var _0xbb1de7=_0x24db04[_0x334998]['split']('=');
if(decodeURIComponent(_0xbb1de7[0x0])==_0x43cedd)return decodeURIComponent(_0xbb1de7[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x34430c=this['getQueryVariable']('device');
if(_0x34430c)switch(_0x34430c){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x46f4af=this['getQueryVariable']('force-rotate');
if(_0x46f4af)switch(_0x46f4af){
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
Vector2=function(_0xf36504,_0x215d06){
this['x']=_0xf36504||0x0;
this['y']=_0x215d06||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x266954){
typeof _0x266954===this['valType']&&(this['y']=_0x266954);
return this['y'];

},'col':function(_0xdc217c){
typeof _0xdc217c===this['valType']&&(this['x']=_0xdc217c);
return this['x'];

},'add':function(_0xe2f8b8){
_0xe2f8b8 instanceof Vector2?(this['x']+=_0xe2f8b8['x'],this['y']+=_0xe2f8b8['y']):(this['x']+=_0xe2f8b8,this['y']+=_0xe2f8b8);
return this;

},'sub':function(_0x10677c){
_0x10677c instanceof Vector2?(this['x']-=_0x10677c['x'],this['y']-=_0x10677c['y']):(this['x']-=_0x10677c,this['y']-=_0x10677c);
return this;

},'mul':function(_0x122e35){
_0x122e35 instanceof Vector2?(this['x']*=_0x122e35['x'],this['y']*=_0x122e35['y']):(this['x']*=_0x122e35,this['y']*=_0x122e35);
return this;

},'div':function(_0x52fab3){
_0x52fab3 instanceof Vector2?(0x0!=_0x52fab3['x']&&(this['x']/=_0x52fab3['x']),0x0!=_0x52fab3['y']&&(this['y']/=_0x52fab3['y'])):0x0!=_0x52fab3&&(this['x']/=_0x52fab3,this['y']/=_0x52fab3);
return this;

},'equals':function(_0x1e6664){
return this['x']==_0x1e6664['x']&&this['y']==_0x1e6664['y'];

},'dot':function(_0xfc3896){
return this['x']*_0xfc3896['x']+this['y']*_0xfc3896['y'];

},'cross':function(_0x54e746){
return this['x']*_0x54e746['y']-this['y']*_0x54e746['x'];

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

},'angleTo':function(_0x3f27c1){
return Math['acos'](this['dot'](_0x3f27c1)/(this['length']()*_0x3f27c1['length']()));

},'toArray':function(_0x5c623d){
return[this['x'],this['y']]['slice'](0x0,_0x5c623d||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x5e4ced,_0x16e44d){
this['x']=_0x5e4ced;
this['y']=_0x16e44d;
return this;

},'unit':function(){
var _0x312248=this['length']();
if(0x0<_0x312248)return new Vector2(this['x']/_0x312248,this['y']/_0x312248);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x5cd968=this['x'];
this['x']=-this['y'];
this['y']=_0x5cd968;
return this;

},'turnLeft':function(){
var _0x3a1162=this['x'];
this['x']=this['y'];
this['y']=-_0x3a1162;
return this;

},'rotate':function(_0x174511){
var _0x4fbcbd=this['clone']();
this['x']=_0x4fbcbd['x']*Math['cos'](_0x174511)-_0x4fbcbd['y']*Math['sin'](_0x174511);
this['y']=_0x4fbcbd['x']*Math['sin'](_0x174511)+_0x4fbcbd['y']*Math['cos'](_0x174511);
return this;

}
};
Vector2['negative']=function(_0x40f505){
return new Vector2(-_0x40f505['x'],-_0x40f505['y']);

};
Vector2['add']=function(_0x2c7e8b,_0x59e6c8){
return _0x59e6c8 instanceof Vector2?new Vector2(_0x2c7e8b['x']+_0x59e6c8['x'],_0x2c7e8b['y']+_0x59e6c8['y']):new Vector2(_0x2c7e8b['x']+v,_0x2c7e8b['y']+v);

};
Vector2['subtract']=function(_0x3eba21,_0x4a0a43){
return _0x4a0a43 instanceof Vector2?new Vector2(_0x3eba21['x']-_0x4a0a43['x'],_0x3eba21['y']-_0x4a0a43['y']):new Vector2(_0x3eba21['x']-v,_0x3eba21['y']-v);

};
Vector2['multiply']=function(_0x398fac,_0x45d18a){
return _0x45d18a instanceof Vector2?new Vector2(_0x398fac['x']*_0x45d18a['x'],_0x398fac['y']*_0x45d18a['y']):new Vector2(_0x398fac['x']*v,_0x398fac['y']*v);

};
Vector2['divide']=function(_0x3417ca,_0xd670b1){
return _0xd670b1 instanceof Vector2?new Vector2(_0x3417ca['x']/_0xd670b1['x'],_0x3417ca['y']/_0xd670b1['y']):new Vector2(_0x3417ca['x']/v,_0x3417ca['y']/v);

};
Vector2['equals']=function(_0x14166d,_0x37bcfe){
return _0x14166d['x']==_0x37bcfe['x']&&_0x14166d['y']==_0x37bcfe['y'];

};
Vector2['dot']=function(_0x1793a2,_0x46a198){
return _0x1793a2['x']*_0x46a198['x']+_0x1793a2['y']*_0x46a198['y'];

};
Vector2['cross']=function(_0x238092,_0x4a5ef4){
return _0x238092['x']*_0x4a5ef4['y']-_0x238092['y']*_0x4a5ef4['x'];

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
},'init':function(_0x1c8514){
this['domHandler']=_0x1c8514;
if('undefined'===typeof _0x1c8514)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x117058=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x117058['x'],this['mobile']['actualSize']['y']/_0x117058['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x4bc296=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x4bc296=_0x4bc296['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x117058['x']*_0x4bc296;
this['mobile']['actualSize']['y']=_0x117058['y']*_0x4bc296;
this['scaleRatioMultiplier']['x']=_0x4bc296;
this['scaleRatioMultiplier']['y']=_0x4bc296;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x117058=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x117058['x'],this['desktop']['actualSize']['y']/_0x117058['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x4bc296=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x4bc296=_0x4bc296['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x117058['x']*_0x4bc296,this['desktop']['actualSize']['y']=_0x117058['y']*_0x4bc296,this['scaleRatioMultiplier']['x']=_0x4bc296,this['scaleRatioMultiplier']['y']=_0x4bc296);

},'resizeLayers':function(){
for(var _0x3b60eb=0x0;
_0x3b60eb<this['coreDivsToResize']['length'];
_0x3b60eb++){
var _0x40e4cb=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x3b60eb]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x411cac=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x480afb=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x411cac&&(_0x411cac=0x0);
0x0>_0x480afb&&(_0x480afb=0x0);
ig['domHandler']['resizeOffset'](_0x40e4cb,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x411cac,_0x480afb);
var _0x1b09a5=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x40e4cb,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x1b09a5=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x411cac=Math['min'](_0x1b09a5['x'],_0x1b09a5['y']),_0x1b09a5=this['mobile']['actualResolution']['y']*_0x411cac,_0x2caf58=this['mobile']['actualResolution']['x']*_0x411cac,_0x411cac=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x1b09a5/0x2),_0x480afb=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x2caf58/0x2);
0x0>_0x411cac&&(_0x411cac=0x0);
0x0>_0x480afb&&(_0x480afb=0x0);
ig['domHandler']['resizeOffset'](_0x40e4cb,Math['floor'](_0x1b09a5),Math['floor'](_0x2caf58),_0x411cac,_0x480afb);

}
}else ig['domHandler']['resize'](_0x40e4cb,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x40e4cb,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x411cac=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x480afb=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x411cac&&(_0x411cac=0x0),0x0>_0x480afb&&(_0x480afb=0x0),ig['domHandler']['resizeOffset'](_0x40e4cb,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x411cac,_0x480afb));

}for(var _0x52113f in this['adsToResize'])_0x3b60eb=ig['domHandler']['getElementById']('#'+_0x52113f),_0x40e4cb=ig['domHandler']['getElementById']('#'+_0x52113f+'-Box'),_0x1b09a5=(window['innerWidth']-this['adsToResize'][_0x52113f]['box-width'])/0x2+'px',_0x411cac=(window['innerHeight']-this['adsToResize'][_0x52113f]['box-height'])/0x2+'px',_0x3b60eb&&ig['domHandler']['css'](_0x3b60eb,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x40e4cb&&ig['domHandler']['css'](_0x40e4cb,{
'left':_0x1b09a5,'top':_0x411cac
});
_0x3b60eb=ig['domHandler']['getElementById']('#canvas');
_0x40e4cb=ig['domHandler']['getOffsets'](_0x3b60eb);
_0x3b60eb=_0x40e4cb['left'];
_0x40e4cb=_0x40e4cb['top'];
_0x1b09a5=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x52113f in this['dynamicClickableEntityDivs']){
_0x411cac=ig['domHandler']['getElementById']('#'+_0x52113f);
if(ig['ua']['mobile']){
var _0x2caf58=this['dynamicClickableEntityDivs'][_0x52113f]['entity_pos_x'],_0x4d8614=this['dynamicClickableEntityDivs'][_0x52113f]['entity_pos_y'],_0x13fae3=this['dynamicClickableEntityDivs'][_0x52113f]['width'],_0x480afb=this['dynamicClickableEntityDivs'][_0x52113f]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x2caf58=Math['floor'](_0x3b60eb+_0x2caf58*this['scaleRatioMultiplier']['x'])+'px',_0x4d8614=Math['floor'](_0x40e4cb+_0x4d8614*this['scaleRatioMultiplier']['y'])+'px',_0x13fae3=Math['floor'](_0x13fae3*this['scaleRatioMultiplier']['x'])+'px',_0x480afb=Math['floor'](_0x480afb*this['scaleRatioMultiplier']['y'])+'px'):(_0x2caf58=Math['floor'](_0x2caf58*this['sizeRatio']['x'])+'px',_0x4d8614=Math['floor'](_0x4d8614*this['sizeRatio']['y'])+'px',_0x13fae3=Math['floor'](_0x13fae3*this['sizeRatio']['x'])+'px',_0x480afb=Math['floor'](_0x480afb*this['sizeRatio']['y'])+'px');

}else _0x2caf58=this['dynamicClickableEntityDivs'][_0x52113f]['entity_pos_x'],_0x4d8614=this['dynamicClickableEntityDivs'][_0x52113f]['entity_pos_y'],_0x13fae3=this['dynamicClickableEntityDivs'][_0x52113f]['width'],_0x480afb=this['dynamicClickableEntityDivs'][_0x52113f]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x2caf58=Math['floor'](_0x2caf58*this['sizeRatio']['x'])+'px',_0x4d8614=Math['floor'](_0x4d8614*this['sizeRatio']['y'])+'px',_0x13fae3=Math['floor'](_0x13fae3*this['sizeRatio']['x'])+'px',_0x480afb=Math['floor'](_0x480afb*this['sizeRatio']['y'])+'px'):(_0x2caf58=Math['floor'](_0x3b60eb+_0x2caf58*this['scaleRatioMultiplier']['x'])+'px',_0x4d8614=Math['floor'](_0x40e4cb+_0x4d8614*this['scaleRatioMultiplier']['y'])+'px',_0x13fae3=Math['floor'](_0x13fae3*this['scaleRatioMultiplier']['x'])+'px',_0x480afb=Math['floor'](_0x480afb*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x411cac,{
'float':'left','position':'absolute','left':_0x2caf58,'top':_0x4d8614,'width':_0x13fae3,'height':_0x480afb,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x52113f]['font-size']&&ig['domHandler']['css'](_0x411cac,{
'font-size':this['dynamicClickableEntityDivs'][_0x52113f]['font-size']*_0x1b09a5+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
if(ig['ua']['android']&&window['innerHeight']+0xc8<screen['availHeight'])return;
var _0x285d87=!0x1,_0x285d87=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x5f2952=this['domHandler']['getElementById']('#orientate'),_0x2c2ca4=this['domHandler']['getElementById']('#game');
_0x285d87?(this['domHandler']['show'](_0x5f2952),this['domHandler']['hide'](_0x2c2ca4),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x2c2ca4),this['domHandler']['hide'](_0x5f2952),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x3fe9a2 in this['adsToResize']){
var _0x2800d1=ig['domHandler']['getElementById']('#'+_0x3fe9a2),_0x20c62f=ig['domHandler']['getElementById']('#'+_0x3fe9a2+'-Box'),_0x22309b=(window['innerWidth']-this['adsToResize'][_0x3fe9a2]['box-width'])/0x2+'px',_0x4cdca9=(window['innerHeight']-this['adsToResize'][_0x3fe9a2]['box-height'])/0x2+'px';
_0x2800d1&&ig['domHandler']['css'](_0x2800d1,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x20c62f&&ig['domHandler']['css'](_0x20c62f,{
'left':_0x22309b,'top':_0x4cdca9
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x28c8f9){
_0x28c8f9['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x17aa90){
_0x17aa90['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x1d0179){
_0x1d0179['preventDefault']();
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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):window['addEventListener']('resize',this['orientationHandler']['bind'](this));
document['ontouchmove']=function(_0x193833){
window['scrollTo'](0x0,0x1);
_0x193833['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x2f28d2=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x235a52='ontouchstart'in document['documentElement'];
if(_0x2f28d2&&_0x235a52){
var _0x390e2f=_0x2f28d2=!0x1,_0x177ce3=0x0,_0x20c9ab=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x2f28d2=!0x0);

}catch(_0x4c6a5c){

}try{
if(_0x2f28d2)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0xb313c0){

}_0x2f28d2=document['head']||document['body'];
_0x235a52=document['createElement']('style');
_0x235a52['type']='text/css';
_0x235a52['styleSheet']?_0x235a52['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x235a52['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x2f28d2['appendChild'](_0x235a52);
try{
addEventListener('test',null,{
get 'passive'(){
_0x390e2f=!0x0;

}
});

}catch(_0x4b30cd){

}document['addEventListener']('touchstart',function(_0x271315){
0x1===_0x271315['touches']['length']&&(_0x177ce3=_0x271315['touches'][0x0]['clientY'],_0x20c9ab=0x0===window['pageYOffset']);

},!!_0x390e2f&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x55e6ca){
var _0x289cfc;
if(_0x289cfc=_0x20c9ab){
_0x20c9ab=!0x1;
_0x289cfc=_0x55e6ca['touches'][0x0]['clientY'];
var _0x37d734=_0x289cfc-_0x177ce3;
_0x289cfc=(_0x177ce3=_0x289cfc,0x0<_0x37d734);

}if(_0x289cfc)return _0x55e6ca['preventDefault']();

},!!_0x390e2f&&{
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
},'run':function(_0x4037b5,_0x1c89e2){
if(this['apiAvailable'][_0x4037b5])this['apiAvailable'][_0x4037b5](_0x1c89e2);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x34ae54){
this['debug']&&console['log']('play\x20sound\x20',_0x34ae54);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x34918f){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x34918f?this['stayMuteFlag']=!0x0:_0x34918f&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x50d4c0){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x50d4c0?this['stayMuteFlag']=!0x1:_0x50d4c0&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x235703,_0x5de493){
this['parent'](_0x235703,_0x5de493);
for(var _0x78027 in _0x235703)this['soundList'][_0x78027]=_0x78027,ig['music']['add'](_0x235703[_0x78027]['path']+'.*',_0x78027);
_0x5de493&&_0x5de493['loop']&&(ig['music']['loop']=_0x5de493['loop']);

},'play':function(_0x1c0b86){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x1c0b86?ig['music']['play'](_0x1c0b86):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x252219){
console['log']('impactmusic:',_0x252219);
ig['music']['volume']=0x0>_0x252219?0x0:isNaN(_0x252219)?0x1:0x1<_0x252219?0x1:_0x252219;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x256504){
this['parent'](_0x256504);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x31ff3e){
this['parent'](_0x31ff3e);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x304081,_0x54d0ae){
this['parent'](_0x304081,_0x54d0ae);
for(var _0x109724 in _0x304081){
var _0x1bbefe=new ig['Sound'](_0x304081[_0x109724]['path']+'.*');
this['soundList'][_0x109724]=_0x1bbefe;

}
},'play':function(_0x499169){
this['stayMuteFlag']||('object'===typeof _0x499169?(console['log'](_0x499169+'\x20exists'),_0x499169['play']()):'string'===typeof _0x499169&&this['soundList'][_0x499169]['play']());

},'stop':function(_0x3af10e){
this['parent'](_0x3af10e);
_0x3af10e['stop']();

},'volume':function(_0x28de2d){
ig['soundManager']['volume']=0x0>_0x28de2d?0x0:isNaN(_0x28de2d)?0x1:0x1<_0x28de2d?0x1:_0x28de2d;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x382637){
this['parent'](_0x382637);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x1933f0){
this['parent'](_0x1933f0);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x5e3cb5,_0x4bfd7d){
this['parent'](_0x5e3cb5,_0x4bfd7d);
for(var _0x3e2dfe in _0x5e3cb5){
var _0x30b7bd=_0x5e3cb5[_0x3e2dfe]['path'],_0x30b7bd=new Howl({
'src':[_0x30b7bd+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x30b7bd+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x3e2dfe]=_0x30b7bd;

}
},'play':function(_0x2269c6){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x2269c6?_0x2269c6['play']():'string'===typeof _0x2269c6&&this['soundList'][_0x2269c6]['play']());

},'stop':function(_0x5523c0){
this['parent'](_0x5523c0);
'object'===typeof _0x5523c0?_0x5523c0['stop']():'string'===typeof _0x5523c0&&this['soundList'][_0x5523c0]['stop']();

},'volume':function(_0x36c81a){
for(var _0x15cd57 in this['soundList']){
if(0x0>_0x36c81a){
this['soundList'][_0x15cd57]['volume'](0x0);
break;

}isNaN(_0x36c81a)?this['soundList'][_0x15cd57]['volume'](0x1):0x1<_0x36c81a?this['soundList'][_0x15cd57]['volume'](0x1):this['soundList'][_0x15cd57]['volume'](_0x36c81a);

}
},'getVolume':function(){
for(var _0x1f20d3 in this['soundList'])return this['soundList'][_0x1f20d3]['volume']();

},'mute':function(_0x2e5f57){
this['parent'](_0x2e5f57);
Howler['mute'](!0x0);

},'unmute':function(_0x31b9f5){
this['parent'](_0x31b9f5);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4d3186,_0x3c25ba){
this['parent'](_0x4d3186,_0x3c25ba);
for(var _0x9c7f48 in _0x4d3186){
var _0x131f07=_0x4d3186[_0x9c7f48]['path'],_0x131f07=new Howl({
'src':[_0x131f07+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x131f07+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x9c7f48]=_0x131f07;

}
},'play':function(_0x6a6d37){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x6a6d37)this['bgmPlaying']=!0x0,_0x6a6d37['play']();
else if('string'===typeof _0x6a6d37)this['bgmPlaying']=!0x0,this['soundList'][_0x6a6d37]['play']();
else for(var _0x5b4767 in this['soundList']){
this['soundList'][_0x5b4767]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x99fe0d){
this['parent'](_0x99fe0d);
if(this['bgmPlaying']){
for(var _0x2091b3 in this['soundList'])this['soundList'][_0x2091b3]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1663e3){
console['log']('howler',_0x1663e3);
for(var _0x1eb25e in this['soundList']){
if(0x0>_0x1663e3){
this['soundList'][_0x1eb25e]['volume'](0x0);
break;

}isNaN(_0x1663e3)?this['soundList'][_0x1eb25e]['volume'](0x1):0x1<_0x1663e3?this['soundList'][_0x1eb25e]['volume'](0x1):this['soundList'][_0x1eb25e]['volume'](_0x1663e3);

}
},'getVolume':function(){
for(var _0x51d024 in this['soundList'])return this['soundList'][_0x51d024]['volume']();

},'mute':function(_0x2eed8f){
this['parent'](_0x2eed8f);
Howler['mute'](!0x0);

},'unmute':function(_0x42eee0){
this['parent'](_0x42eee0);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x34444f,_0x3d03fd){
this['parent'](_0x34444f,_0x3d03fd);
for(var _0x480efa in _0x34444f){
this['soundList'][_0x480efa]=_0x480efa;
var _0x45f634=_0x34444f[_0x480efa]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x45f634+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x45f634+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x34444f[_0x480efa]['startMp3'],'end':_0x34444f[_0x480efa]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x1776e0){
console['log']('jukebox:',_0x1776e0);
0x0>=_0x1776e0?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x1776e0)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x1776e0?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x1776e0);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x3d9d3a){
this['parent'](_0x3d9d3a);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x3ae2be){
this['parent'](_0x3ae2be);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x4d7107){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x489e81){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0xb52b89){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4d7107));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x4d7107,this['initWebAudio'](_0x4d7107));

},'initWebAudio':function(_0x46ae15){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x30fd95='start',_0x1d1bd9='stop',_0x4e56f1=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4e56f1['start']&&(_0x30fd95='noteOn');
this['webaudio']['compatibility']['start']=_0x30fd95;
'function'!==typeof _0x4e56f1['stop']&&(_0x1d1bd9='noteOff');
this['webaudio']['compatibility']['stop']=_0x1d1bd9;
for(var _0x34a213 in _0x46ae15){
this['soundList'][_0x34a213]=_0x34a213;
var _0x1d1bd9=_0x46ae15[_0x34a213]['path'],_0x30fd95=_0x1d1bd9+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3d1826=_0x1d1bd9+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3d1826=_0x30fd95):(_0x1d1bd9=navigator['userAgent']['toLowerCase'](),-0x1!=_0x1d1bd9['indexOf']('safari')&&-0x1>=_0x1d1bd9['indexOf']('chrome')&&(_0x3d1826=_0x30fd95),_0x1d1bd9['indexOf']('win64')&&(_0x3d1826=_0x30fd95));
var _0x3a1efe=new XMLHttpRequest();
_0x3a1efe['open']('GET',_0x3d1826,!0x0);
_0x3a1efe['responseType']='arraybuffer';
_0x3a1efe['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x3a1efe['response'],function(_0x5253ba){
this['webaudio']['buffer']=_0x5253ba;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3d1826+'\x22.');

});

}['bind'](this);
_0x3a1efe['send']();
if(0x4==_0x3a1efe['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x153ae0){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x46ae15));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x16b6fc=function(){
var _0x204bcf=webaudio['context'],_0x16c25e=_0x204bcf['createBuffer'](0x1,0x1,0x5622),_0xa3c36b=_0x204bcf['createBufferSource']();
_0xa3c36b['buffer']=_0x16c25e;
_0xa3c36b['connect'](_0x204bcf['destination']);
'undefined'===typeof _0xa3c36b['start']?_0xa3c36b['noteOn'](0x0):_0xa3c36b['start'](0x0);
setTimeout(function(){
(_0xa3c36b['playbackState']===_0xa3c36b['PLAYING_STATE']||_0xa3c36b['playbackState']===_0xa3c36b['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x16b6fc,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x16b6fc,!0x1);

}
},'initHTML5Audio':function(_0x2f30dd){
if(this['useHTML5Audio']&&this['audio']){
var _0x237252=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x237252['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x237252['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x237252['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x237252['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x237252['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x237252['canPlayType']('audio/x-m4a;
')||_0x237252['canPlayType']('audio/m4a;
')||_0x237252['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x237252['canPlayType']('audio/x-mp4;
')||_0x237252['canPlayType']('audio/mp4;
')||_0x237252['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x237252['canPlayType']('audio/webm;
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
for(var _0x38a3f6 in _0x2f30dd){
this['soundList'][_0x38a3f6]=_0x38a3f6;
var _0x583f5a=_0x2f30dd[_0x38a3f6]['path'],_0x237252=_0x583f5a+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x583f5a=_0x583f5a+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x35a662=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x35a662=_0x237252:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x35a662=_0x583f5a);
if(_0x35a662){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x35a662=_0x583f5a):(_0x2f30dd=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2f30dd['indexOf']('safari')&&-0x1>=_0x2f30dd['indexOf']('chrome')&&(_0x35a662=_0x583f5a));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x35a662;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x35a662;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x266fca=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x266fca,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x266fca,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x466799,_0x1a3215){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x1a3215&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x4c6ac4='start',_0x367141='stop',_0x45b24a=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x45b24a['start']&&(_0x4c6ac4='noteOn');
this['webaudio']['compatibility']['start']=_0x4c6ac4;
'function'!==typeof _0x45b24a['stop']&&(_0x367141='noteOff');
this['webaudio']['compatibility']['stop']=_0x367141;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x5ea5b1){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x466799||isNaN(_0x466799))_0x466799=0x0,this['pausedTime']&&(_0x466799=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x466799,this['webaudio']['buffer']['duration']-_0x466799),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x466799));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x466799);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x13746b=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x466799)&&(_0x466799=0x0,this['pausedTime']&&(_0x466799=this['pausedTime'])),_0x4c6ac4=this['_duration']-_0x466799,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x49609d=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x49609d;

}this['play']();

}['bind'](this),0x3e8*_0x4c6ac4+this['playDelay']),0x4===_0x13746b['readyState']||!_0x13746b['readyState']&&navigator['isCocoonJS'])_0x13746b['readyState']=0x4,_0x13746b['currentTime']=_0x466799,_0x13746b['muted']=this['muteFlag']||_0x13746b['muted'],_0x13746b['volume']=this['_volume'],setTimeout(function(){
_0x13746b['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x210109=function(){
typeof('function'==this['play'])&&(this['play'](),_0x13746b['removeEventListener']('canplaythrough',_0x210109,!0x1));

}['bind'](this);
_0x13746b['addEventListener']('canplaythrough',_0x210109,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x208604=this['audio'];
0x4==_0x208604['readyState']&&(this['pausedTime']=_0x208604['currentTime'],_0x208604['currentTime']=0x0,_0x208604['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x5a5442){
if(isNaN(_0x5a5442)||null==_0x5a5442)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x5a5442,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2bc51b){
this['parent'](_0x2bc51b);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x29f29b){
this['parent'](_0x29f29b);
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
},'clickButton':{
'path':'media/audio/button'
},'collectItem':{
'path':'media/audio/collect'
},'failItem':{
'path':'media/audio/fail'
},'star':{
'path':'media/audio/star'
}
},'bgm':{
'background':{
'path':'media/audio/bg-music','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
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

},'muteSFX':function(_0x433f30){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x433f30);

},'muteBGM':function(_0x31a7b1){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x31a7b1);

},'unmuteSFX':function(_0x3238ce){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x3238ce);

},'unmuteBGM':function(_0x5a518c){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x5a518c);

},'muteAll':function(_0x1e94ee){
this['muteSFX'](_0x1e94ee);
this['muteBGM'](_0x1e94ee);

},'unmuteAll':function(_0x475869){
this['unlockWebAudio']();
this['unmuteSFX'](_0x475869);
this['unmuteBGM'](_0x475869);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x1525e0;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x63a09b=this['bgmPlayer']['jukeboxPlayer'];
if(_0x63a09b){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x1525e0=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x1b85a3=0.1;
ig['ua']['mobile']&&(_0x1b85a3=0.115,ig['ua']['android']&&(_0x1b85a3=0.45,_0x1525e0&&(_0x1b85a3=0.3)));
_0x63a09b['settings']['spritemap']['music']&&(_0x1525e0=_0x63a09b['settings']['spritemap']['music']['end']-_0x1b85a3,_0x63a09b['getCurrentTime']()>=_0x1525e0&&(_0x1525e0=_0x63a09b['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x63a09b['play'](_0x1525e0,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1b85a3)):_0x63a09b['setCurrentTime'](_0x1525e0)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x1525e0=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x1b85a3=0.1,ig['ua']['mobile']&&(_0x1b85a3=0.115,ig['ua']['android']&&(_0x1b85a3=0.45,_0x1525e0&&(_0x1b85a3=0.3))),_0x63a09b=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x63a09b=0.05),ig['music']['currentTrack']&&(_0x1525e0=ig['music']['currentTrack']['duration']-_0x1b85a3,ig['music']['currentTrack']['currentTime']>=_0x1525e0&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x63a09b,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x1b85a3)):ig['music']['currentTrack']['currentTime']=_0x63a09b)));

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
var _0x1f41fb=null;
this['browserPrefixes']['forEach'](function(_0x44b7ca){
if(this['getHiddenPropertyName'](_0x44b7ca)in document)return _0x1f41fb=_0x44b7ca;

}['bind'](this));
return _0x1f41fb;

},'getHiddenPropertyName':function(_0x27f321){
return _0x27f321?_0x27f321+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x509cfd){
return(_0x509cfd?_0x509cfd:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x772333){
return _0x772333?_0x772333+'VisibilityState':'visibilityState';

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

},'focus':function(_0x5733f3){
window['focus']&&_0x5733f3&&window['focus']();

},'handleDelayedEvent':function(_0xfb2211){
if(!this['hasView']()||'pause'===_0xfb2211['type']||'pageHide'===_0xfb2211['type']||'blur'===_0xfb2211['type']||'focusout'===_0xfb2211['type']){
if('blur'===_0xfb2211['type']||'focusout'===_0xfb2211['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0xfb2211);

}if('focus'===_0xfb2211['type']||'focusin'===_0xfb2211['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0xfb2211);

},'startDelayedEventHandler':function(_0x5a60f3){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x4f02a9){
this['handleDelayedEvent'](_0x4f02a9);

}['bind'](this,_0x5a60f3),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x5a60f3):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x54e6ed){
this['handleDelayedEvent'](_0x54e6ed);

}['bind'](this,_0x5a60f3),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x5a60f3):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x1d8c51){
this['handleDelayedEvent'](_0x1d8c51);

}['bind'](this,_0x5a60f3),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x5a60f3);

},'onChange':function(_0x4a025d){
this['startDelayedEventHandler'](_0x4a025d);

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

},'isSet':function(_0x4fc946){
return null!==this['get'](_0x4fc946);

},'initUnset':function(_0x2ad426,_0xed60fb){
null===this['get'](_0x2ad426)&&this['set'](_0x2ad426,_0xed60fb);

},'get':function(_0x703606){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x703606));

}catch(_0xa09f){
return window['localStorage']['getItem'](_0x703606);

}
},'getInt':function(_0x4a8c87){
return~~this['get'](_0x4a8c87);

},'getFloat':function(_0x13f29d){
return parseFloat(this['get'](_0x13f29d));

},'getBool':function(_0x1b2e8e){
return!!this['get'](_0x1b2e8e);

},'key':function(_0x4911ed){
return this['isCapable']()?window['localStorage']['key'](_0x4911ed):null;

},'set':function(_0x5e1432,_0x32892d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5e1432,JSON['stringify'](_0x32892d));

}catch(_0x456c14){
console['log'](_0x456c14);

}
},'setHighest':function(_0x1648e2,_0x4ce980){
_0x4ce980>this['getFloat'](_0x1648e2)&&this['set'](_0x1648e2,_0x4ce980);

},'remove':function(_0x4858cb){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4858cb);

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
for(var _0x4b30d5 in this['bindings']){
this[_0x4b30d5]=_0x4b30d5;
for(var _0x2ac1a3=0x0;
_0x2ac1a3<this['bindings'][_0x4b30d5]['length'];
_0x2ac1a3++)ig['input']['bind'](this['bindings'][_0x4b30d5][_0x2ac1a3],_0x4b30d5);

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
for(var _0x5cc5e6 in this['bindings']){
this[_0x5cc5e6]=_0x5cc5e6;
for(var _0x251a9c=0x0;
_0x251a9c<this['bindings'][_0x5cc5e6]['length'];
_0x251a9c++)ig['input']['bind'](this['bindings'][_0x5cc5e6][_0x251a9c],_0x5cc5e6);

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
var _0x4b5a1e=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x4b5a1e&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x4b5a1e;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x3084c4){
return'object'==typeof _0x3084c4?_0x3084c4['pressed']:0x1==_0x3084c4;

},'buttonDown':function(_0x4cae03){
if(_0x4cae03=this['bindings'][_0x4cae03])this['states'][_0x4cae03]=!0x0,this['downLocks'][_0x4cae03]||(this['presses'][_0x4cae03]=!0x0,this['downLocks'][_0x4cae03]=!0x0);

},'buttonUp':function(_0x591398){
if((_0x591398=this['bindings'][_0x591398])&&this['downLocks'][_0x591398]&&!this['upLocks'][_0x591398])this['states'][_0x591398]=!0x1,this['releases'][_0x591398]=!0x0,this['upLocks'][_0x591398]=!0x0;

},'clearPressed':function(){
for(var _0x4544ae in this['releases'])this['states'][_0x4544ae]=!0x1,this['downLocks'][_0x4544ae]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x10cdea,_0x92e00d){
this['bindings'][_0x10cdea]=_0x92e00d;

},'unbind':function(_0x57e406){
this['releases'][this['bindings'][_0x57e406]]=!0x0;
this['bindings'][_0x57e406]=null;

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

},'state':function(_0xe753a4){
return this['states'][_0xe753a4];

},'pressed':function(_0x4824a9){
return this['presses'][_0x4824a9];

},'released':function(_0x428fab){
return this['releases'][_0x428fab];

},'clamp':function(_0x5d459b,_0x1d60c9,_0x5de900){
return _0x5d459b<_0x1d60c9?_0x1d60c9:_0x5d459b>_0x5de900?_0x5de900:_0x5d459b;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x415c4d in this['bindings']){
for(var _0x1ea1a2=!0x1,_0x5cd6c0=0x0;
_0x5cd6c0<this['list']['length'];
_0x5cd6c0++){
var _0x69505d=this['list'][_0x5cd6c0];
if(_0x69505d&&_0x69505d['buttons']&&this['buttonPressed'](_0x69505d['buttons'][_0x415c4d])){
_0x1ea1a2=!0x0;
break;

}
}_0x1ea1a2?this['buttonDown'](_0x415c4d):this['buttonUp'](_0x415c4d);

}for(_0x5cd6c0=0x0;
_0x5cd6c0<this['list']['length'];
_0x5cd6c0++)if((_0x69505d=this['list'][_0x5cd6c0])&&_0x69505d['axes']){
_0x415c4d=_0x69505d['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x1ea1a2=_0x69505d['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x2dbe53=_0x69505d['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x69505d=_0x69505d['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x415c4d)?0x0:_0x415c4d;
this['leftStick']['y']+=isNaN(_0x1ea1a2)?0x0:_0x1ea1a2;
this['rightStick']['x']+=isNaN(_0x2dbe53)?0x0:_0x2dbe53;
this['rightStick']['y']+=isNaN(_0x69505d)?0x0:_0x69505d;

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
for(var _0x37f3d3 in this['bindings'])for(var _0x140c2e=0x0;
_0x140c2e<this['bindings'][_0x37f3d3]['length'];
_0x140c2e++)ig['gamepadInput']['bind'](this['bindings'][_0x37f3d3][_0x140c2e],_0x37f3d3);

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
for(var _0x212066=[],_0x6b123b=0x0;
_0x6b123b<ig['multitouchInput']['touches']['length'];
_0x6b123b++){
var _0x1bc0e6=ig['multitouchInput']['touches'][_0x6b123b];
_0x212066['push']({
'x':_0x1bc0e6['x'],'y':_0x1bc0e6['y']
});

}return _0x212066;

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

},'touchmove':function(_0x1920bc){
if(ig['ua']['touchDevice']){
var _0x42c9a0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x27cd2f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x42c9a0=ig['system']['scale']*(_0x42c9a0/ ig['system']['realWidth']),_0x27cd2f=ig['system']['scale']*(_0x27cd2f/ ig['system']['realHeight']);
if(_0x1920bc['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x1920bc['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4def1f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4def1f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x340715=0x0;
_0x340715<_0x1920bc['touches']['length'];
_0x340715++){
var _0x1eb228=_0x1920bc['touches'][_0x340715];
_0x1eb228&&this['touches']['push']({
'x':(_0x1eb228['clientX']-_0x4def1f['left'])/_0x42c9a0,'y':(_0x1eb228['clientY']-_0x4def1f['top'])/_0x27cd2f
});

}
}else this['windowMove'](_0x1920bc);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x42a96f){

}
},'touchdown':function(_0x4e9bd9){
var _0x5bd8cd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4c5af6=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5bd8cd=ig['system']['scale']*(_0x5bd8cd/ ig['system']['realWidth']),_0x4c5af6=ig['system']['scale']*(_0x4c5af6/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x4e9bd9);
else if(ig['ua']['touchDevice']&&_0x4e9bd9['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4e9bd9['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x5c5d7d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5c5d7d=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5be227=0x0;
_0x5be227<_0x4e9bd9['touches']['length'];
_0x5be227++){
var _0x32b738=_0x4e9bd9['touches'][_0x5be227];
_0x32b738&&this['touches']['push']({
'x':(_0x32b738['clientX']-_0x5c5d7d['left'])/_0x5bd8cd,'y':(_0x32b738['clientY']-_0x5c5d7d['top'])/_0x4c5af6
});

}
}
},'touchup':function(_0x2adb9c){
var _0x3ca82c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x3ca82c=ig['system']['scale']*(_0x3ca82c/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x2adb9c);
else{
this['lastEventUp']=_0x2adb9c;
var _0x5c51c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5c51c=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x2adb9c=(_0x2adb9c['changedTouches'][0x0]['clientX']-_0x5c51c['left'])/_0x3ca82c;
for(_0x3ca82c=0x0;
_0x3ca82c<this['touches']['length'];
_0x3ca82c++)this['touches'][_0x3ca82c]['x']>=_0x2adb9c-0x28&&this['touches'][_0x3ca82c]['x']<=_0x2adb9c+0x28&&this['touches']['splice'](_0x3ca82c,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x47b8c9){

}
},'windowKeyDown':function(_0x1b4c02){
var _0x17f1d2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x9a05a6=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x17f1d2=ig['system']['scale']*(_0x17f1d2/ ig['system']['realWidth']),_0x9a05a6=ig['system']['scale']*(_0x9a05a6/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x362df2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x362df2=ig['system']['canvas']['getBoundingClientRect']());
_0x1b4c02=_0x1b4c02['changedTouches']?_0x1b4c02['changedTouches']:[_0x1b4c02];
for(var _0x3fb518=0x0;
_0x3fb518<_0x1b4c02['length'];
++_0x3fb518){
for(var _0xafeb0e=_0x1b4c02[_0x3fb518],_0x194f70='undefined'!=typeof _0xafeb0e['identifier']?_0xafeb0e['identifier']:'undefined'!=typeof _0xafeb0e['pointerId']?_0xafeb0e['pointerId']:0x1,_0x41b1ff=(_0xafeb0e['clientX']-_0x362df2['left'])/_0x17f1d2,_0xafeb0e=(_0xafeb0e['clientY']-_0x362df2['top'])/_0x9a05a6,_0x4ecd48=0x0;
_0x4ecd48<this['touches']['length'];
++_0x4ecd48)this['touches'][_0x4ecd48]['identifier']==_0x194f70&&this['touches']['splice'](_0x4ecd48,0x1);
this['touches']['push']({
'x':_0x41b1ff,'y':_0xafeb0e,'identifier':_0x194f70
});

}for(_0x17f1d2=0x0;
_0x17f1d2<this['touches']['length'];
_0x17f1d2++);

}
},'windowKeyUp':function(_0x378568){
_0x378568='undefined'!=typeof _0x378568['identifier']?_0x378568['identifier']:'undefined'!=typeof _0x378568['pointerId']?_0x378568['pointerId']:0x1;
for(var _0x5e6de1=0x0;
_0x5e6de1<this['touches']['length'];
++_0x5e6de1)this['touches'][_0x5e6de1]['identifier']==_0x378568&&this['touches']['splice'](_0x5e6de1,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5b794a){

}
},'windowMove':function(_0x487f73){
var _0x40fce8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x23099a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x40fce8=ig['system']['scale']*(_0x40fce8/ ig['system']['realWidth']),_0x23099a=ig['system']['scale']*(_0x23099a/ ig['system']['realHeight']),_0x210c03={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x210c03=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x62b526='undefined'!=typeof _0x487f73['identifier']?_0x487f73['identifier']:'undefined'!=typeof _0x487f73['pointerId']?_0x487f73['pointerId']:0x1,_0x55b17d=0x0;
_0x55b17d<this['touches']['length'];
++_0x55b17d)if(this['touches'][_0x55b17d]['identifier']==_0x62b526){
var _0x318bec=(_0x487f73['clientY']-_0x210c03['top'])/_0x23099a;
this['touches'][_0x55b17d]['x']=(_0x487f73['clientX']-_0x210c03['left'])/_0x40fce8;
this['touches'][_0x55b17d]['y']=_0x318bec;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x23f25c){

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

},'initUnset':function(_0x1fd322,_0x47cbfe){
null===this['get'](_0x1fd322)&&this['set'](_0x1fd322,_0x47cbfe);

},'set':function(_0x26c203,_0x4b780a){
this['tempData'][_0x26c203]=JSON['stringify'](_0x4b780a);

},'setHighest':function(_0x4334fd,_0x341821){
_0x341821>this['getFloat'](_0x4334fd)&&this['set'](_0x4334fd,_0x341821);

},'get':function(_0x2ee536){
return'undefined'==typeof this['tempData'][_0x2ee536]?null:JSON['parse'](this['tempData'][_0x2ee536]);

},'getInt':function(_0x5d116b){
return~~this['get'](_0x5d116b);

},'getFloat':function(_0x1a0670){
return parseFloat(this['get'](_0x1a0670));

},'getBool':function(_0xe06d01){
return!!this['get'](_0xe06d01);

},'isSet':function(_0x189412){
return null!==this['get'](_0x189412);

},'remove':function(_0x529942){
delete this['tempData'][_0x529942];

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

}catch(_0x5c5eec){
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

},'press':function(_0xa3dd4e){
return ig['input']['pressed'](_0xa3dd4e)||this['gamepad']&&this['gamepad']['press'](_0xa3dd4e)?!0x0:!0x1;

},'held':function(_0x14176b){
return ig['input']['state'](_0x14176b)||this['gamepad']&&this['gamepad']['state'](_0x14176b)?!0x0:!0x1;

},'release':function(_0x5f4d9e){
return ig['input']['released'](_0x5f4d9e)||this['gamepad']&&this['gamepad']['released'](_0x5f4d9e)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x11aa82,_0x1679b3,_0x2dc573,_0x517c0e,_0x3e7174){
return _0x11aa82['x']>_0x1679b3+_0x517c0e||_0x11aa82['x']<_0x1679b3||_0x11aa82['y']>_0x2dc573+_0x3e7174||_0x11aa82['y']<_0x2dc573?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x353ed5){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x14d1c1){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x14d1c1);

},'storageGet':function(_0x1d2bc9){
return!this['localStorageSupport']?null:this['storage']['get'](_0x1d2bc9);

},'storageSet':function(_0x1ee6ce,_0x5a884d){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x1ee6ce,_0x5a884d);

},'assert':function(_0x458ec9,_0x3492e1,_0x29a28a){
if(_0x3492e1!==_0x29a28a)throw'actualValue:'+_0x3492e1+'\x20not\x20equal\x20to\x20testValue:'+_0x29a28a+'\x20at\x20'+_0x458ec9;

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
'soundSortTheTrash':0.5,'music':0.5,'level':0x1,'score':0x0,'sound':!0x0,'showInstruction':!0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x7b0006=this['storage']['get'](this['storageName']);
if(null===_0x7b0006||'undefined'===typeof _0x7b0006)_0x7b0006=this['initData']();
for(var _0x2ef36f in _0x7b0006)this['sessionData'][_0x2ef36f]=_0x7b0006[_0x2ef36f];
this['storage']['set'](this['storageName'],_0x7b0006);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x594365=this['storage']['get'](this['storageName']),_0x1f4791;
for(_0x1f4791 in _0x594365)_0x594365[_0x1f4791]=this['sessionData'][_0x1f4791];
this['storage']['set'](this['storageName'],_0x594365);

};
ig['Game']['prototype']['load']=function(_0x463eec){
return this['storage']['get'](this['storageName'])[_0x463eec];

};
ig['Game']['prototype']['save']=function(_0x537e12,_0x1f3728){
var _0x3749fc=this['storage']['get'](this['storageName']);
_0x3749fc[_0x537e12]=_0x1f3728;
this['storage']['set'](this['storageName'],_0x3749fc);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background_2.png'),'sizeBg':{
'x':0x3c0,'y':0x3c0
},'splashDesktop':new ig['Image']('media/graphics/sprites/title/title.png'),'splashMobile':new ig['Image']('media/graphics/sprites/title/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/loading/loading_bar2.png'),'loadingBarImage':new ig['Image']('media/graphics/sprites/loading/loading_bar1.png'),'loadingBarSize':{
'x':0x146,'y':0x1d
},'loadingImageSize':{
'x':0x146,'y':0x1d
},'init':function(_0x25a703,_0x8f010c){
this['parent'](_0x25a703,_0x8f010c);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x5dee88){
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
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x218c11){
console['log'](_0x218c11);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x5dee88&&_0x5dee88();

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
var _0x337056=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['scaleX']=ig['system']['width']/this['sizeBg']['x'];
this['scaleY']=ig['system']['height']/this['sizeBg']['y'];
var _0x4b5e18=this['scaleX']>this['scaleY']?this['scaleX']:this['scaleY'];
ig['responsive']['drawScaledImage'](this['bg'],_0x337056['x'],_0x337056['y'],_0x4b5e18,_0x4b5e18,0.5,0.5);
this['splashDesktop']['draw'](ig['system']['width']/0x2-0xa2,ig['system']['height']/0x2-0xc8);
_0x337056=ig['system']['width']/0x2-this['loadingImageSize']['x']/0x2;
_0x4b5e18=0.67*ig['system']['height'];
this['loadingFrameImage']['draw'](_0x337056,_0x4b5e18,0x0,0x0,this['loadingImageSize']['x']*this['_drawStatus'],this['loadingImageSize']['y']);
this['loadingBarImage']['draw'](_0x337056,_0x4b5e18,0x0,0x0,this['loadingBarSize']['x'],this['loadingBarSize']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2fbecf){
for(var _0x99ae0b=0x0;
_0x99ae0b<this['length'];
++_0x99ae0b)if(this[_0x99ae0b]===_0x2fbecf)return _0x99ae0b;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x8a8e2c=[],_0x57d4e1=0x0;
_0x57d4e1<this['tweens']['length'];
_0x57d4e1++)this['tweens'][_0x57d4e1]['update'](),this['tweens'][_0x57d4e1]['complete']||_0x8a8e2c['push'](this['tweens'][_0x57d4e1]);
this['tweens']=_0x8a8e2c;

}
};
ig['Entity']['prototype']['tween']=function(_0x5052fe,_0x4c32bb,_0x52b834){
_0x5052fe=new ig['Tween'](this,_0x5052fe,_0x4c32bb,_0x52b834);
this['tweens']['push'](_0x5052fe);
return _0x5052fe;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x435274=0x0;
_0x435274<this['tweens']['length'];
_0x435274++)this['tweens'][_0x435274]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x210e6c=0x0;
_0x210e6c<this['tweens']['length'];
_0x210e6c++)this['tweens'][_0x210e6c]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x4f1158){
for(var _0x36a244=0x0;
_0x36a244<this['tweens']['length'];
_0x36a244++)this['tweens'][_0x36a244]['stop'](_0x4f1158);

};
ig['Tween']=function(_0xcc082b,_0x671008,_0xafe58a,_0x565c2d){
var _0x2c8815={

},_0x234121={

},_0x40dea0={

},_0xe38a9b=0x0,_0x591d58=!0x1,_0x53dccd=!0x1,_0x5eb172=!0x1;
this['duration']=_0xafe58a;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=this['onUpdate']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x565c2d);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x1c8b9c){
_0x5eb172=_0x1c8b9c;

};
this['initEnd']=function(_0x16e00f,_0x3b8ce8,_0xfe84cd){
if('object'!==typeof _0x3b8ce8[_0x16e00f])_0xfe84cd[_0x16e00f]=_0x3b8ce8[_0x16e00f];
else for(subprop in _0x3b8ce8[_0x16e00f])_0xfe84cd[_0x16e00f]||(_0xfe84cd[_0x16e00f]={

}),this['initEnd'](subprop,_0x3b8ce8[_0x16e00f],_0xfe84cd[_0x16e00f]);

};
this['initStart']=function(_0x3a102d,_0x165307,_0x506b20,_0x338adf){
if('object'!==typeof _0x506b20[_0x3a102d])'undefined'!==typeof _0x165307[_0x3a102d]&&(_0x338adf[_0x3a102d]=_0x506b20[_0x3a102d]);
else for(subprop in _0x506b20[_0x3a102d])_0x338adf[_0x3a102d]||(_0x338adf[_0x3a102d]={

}),'undefined'!==typeof _0x165307[_0x3a102d]&&this['initStart'](subprop,_0x165307[_0x3a102d],_0x506b20[_0x3a102d],_0x338adf[_0x3a102d]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0xe38a9b=0x0;
-0x1==_0xcc082b['tweens']['indexOf'](this)&&_0xcc082b['tweens']['push'](this);
_0x53dccd=!0x0;
_0x591d58=new ig['Timer']();
for(var _0x1743a9 in _0x671008)this['initEnd'](_0x1743a9,_0x671008,_0x234121);
for(_0x1743a9 in _0x234121)this['initStart'](_0x1743a9,_0x234121,_0xcc082b,_0x2c8815),this['initDelta'](_0x1743a9,_0x40dea0,_0xcc082b,_0x234121);

};
this['initDelta']=function(_0x53a77b,_0x1a106c,_0x1e9895,_0x22bc32){
if('object'!==typeof _0x22bc32[_0x53a77b])_0x1a106c[_0x53a77b]=_0x22bc32[_0x53a77b]-_0x1e9895[_0x53a77b];
else for(subprop in _0x22bc32[_0x53a77b])_0x1a106c[_0x53a77b]||(_0x1a106c[_0x53a77b]={

}),this['initDelta'](subprop,_0x1a106c[_0x53a77b],_0x1e9895[_0x53a77b],_0x22bc32[_0x53a77b]);

};
this['propUpdate']=function(_0x2a437b,_0x226020,_0x552a29,_0x516269,_0x41c160){
if('object'!==typeof _0x552a29[_0x2a437b])_0x226020[_0x2a437b]='undefined'!=typeof _0x552a29[_0x2a437b]?_0x552a29[_0x2a437b]+_0x516269[_0x2a437b]*_0x41c160:_0x226020[_0x2a437b];
else for(subprop in _0x552a29[_0x2a437b])this['propUpdate'](subprop,_0x226020[_0x2a437b],_0x552a29[_0x2a437b],_0x516269[_0x2a437b],_0x41c160);

};
this['propSet']=function(_0x1a45f6,_0x251bb6,_0x34c0d3){
if('object'!==typeof _0x251bb6[_0x1a45f6])_0x34c0d3[_0x1a45f6]=_0x251bb6[_0x1a45f6];
else for(subprop in _0x251bb6[_0x1a45f6])_0x34c0d3[_0x1a45f6]||(_0x34c0d3[_0x1a45f6]={

}),this['propSet'](subprop,_0x251bb6[_0x1a45f6],_0x34c0d3[_0x1a45f6]);

};
this['update']=function(){
if(!_0x53dccd)return!0x1;
if(this['delay']){
if(_0x591d58['delta']()<this['delay'])return;
this['delay']=0x0;
_0x591d58['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x33a314=(_0x591d58['delta']()+_0xe38a9b)/this['duration'],_0x33a314=0x1<_0x33a314?0x1:_0x33a314,_0x50767c=this['easing'](_0x33a314);
for(property in _0x40dea0)this['propUpdate'](property,_0xcc082b,_0x2c8815,_0x40dea0,_0x50767c);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x33a314){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x5eb172&&_0x5eb172['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x2c8815)this['propSet'](property,_0x2c8815,_0xcc082b);
_0xe38a9b=0x0;
_0x591d58['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x33a314={

};
_0x50767c={

};
ig['merge'](_0x33a314,_0x234121);
ig['merge'](_0x50767c,_0x2c8815);
ig['merge'](_0x2c8815,_0x33a314);
ig['merge'](_0x234121,_0x50767c);
for(property in _0x234121)this['initDelta'](property,_0x40dea0,_0xcc082b,_0x234121);
_0xe38a9b=0x0;
_0x591d58['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x591d58&&_0x591d58['delta']&&(_0xe38a9b+=_0x591d58['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x591d58&&_0x591d58['reset']&&_0x591d58['reset']();

};
this['stop']=function(_0x38c093){
_0x38c093&&(this['loop']=this['complete']=this['paused']=!0x1,_0xe38a9b+=_0xafe58a,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1c064c){
return _0x1c064c;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x2df90e){
return _0x2df90e*_0x2df90e;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x48d6ff){
return-_0x48d6ff*(_0x48d6ff-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x11c633){
return 0x1>(_0x11c633*=0x2)?0.5*_0x11c633*_0x11c633:-0.5*(--_0x11c633*(_0x11c633-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x59dbb9){
return _0x59dbb9*_0x59dbb9*_0x59dbb9;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x2e8353){
return--_0x2e8353*_0x2e8353*_0x2e8353+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x325a07){
return 0x1>(_0x325a07*=0x2)?0.5*_0x325a07*_0x325a07*_0x325a07:0.5*((_0x325a07-=0x2)*_0x325a07*_0x325a07+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x2b3d63){
return _0x2b3d63*_0x2b3d63*_0x2b3d63*_0x2b3d63;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x137799){
return-(--_0x137799*_0x137799*_0x137799*_0x137799-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x44fb9b){
return 0x1>(_0x44fb9b*=0x2)?0.5*_0x44fb9b*_0x44fb9b*_0x44fb9b*_0x44fb9b:-0.5*((_0x44fb9b-=0x2)*_0x44fb9b*_0x44fb9b*_0x44fb9b-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x242184){
return _0x242184*_0x242184*_0x242184*_0x242184*_0x242184;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x3ca9a0){
return(_0x3ca9a0-=0x1)*_0x3ca9a0*_0x3ca9a0*_0x3ca9a0*_0x3ca9a0+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x24e403){
return 0x1>(_0x24e403*=0x2)?0.5*_0x24e403*_0x24e403*_0x24e403*_0x24e403*_0x24e403:0.5*((_0x24e403-=0x2)*_0x24e403*_0x24e403*_0x24e403*_0x24e403+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x231cb5){
return-Math['cos'](_0x231cb5*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x43e362){
return Math['sin'](_0x43e362*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x273a97){
return-0.5*(Math['cos'](Math['PI']*_0x273a97)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x13a9e5){
return 0x0==_0x13a9e5?0x0:Math['pow'](0x2,0xa*(_0x13a9e5-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x467e0e){
return 0x1==_0x467e0e?0x1:-Math['pow'](0x2,-0xa*_0x467e0e)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x2b4442){
return 0x0==_0x2b4442?0x0:0x1==_0x2b4442?0x1:0x1>(_0x2b4442*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2b4442-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2b4442-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0xa15c61){
return-(Math['sqrt'](0x1-_0xa15c61*_0xa15c61)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x1de9b1){
return Math['sqrt'](0x1- --_0x1de9b1*_0x1de9b1);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x17678e){
return 0x1>(_0x17678e/=0.5)?-0.5*(Math['sqrt'](0x1-_0x17678e*_0x17678e)-0x1):0.5*(Math['sqrt'](0x1-(_0x17678e-=0x2)*_0x17678e)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x51bf9d){
var _0x143561,_0xbba7c2=0.1,_0x59e55d=0.4;
if(0x0==_0x51bf9d)return 0x0;
if(0x1==_0x51bf9d)return 0x1;
_0x59e55d||(_0x59e55d=0.3);
!_0xbba7c2||0x1>_0xbba7c2?(_0xbba7c2=0x1,_0x143561=_0x59e55d/0x4):_0x143561=_0x59e55d/(0x2*Math['PI'])*Math['asin'](0x1/_0xbba7c2);
return-(_0xbba7c2*Math['pow'](0x2,0xa*(_0x51bf9d-=0x1))*Math['sin'](0x2*(_0x51bf9d-_0x143561)*Math['PI']/_0x59e55d));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x3fbc79){
var _0x5237c4,_0x1f9342=0.1,_0x19df13=0.4;
if(0x0==_0x3fbc79)return 0x0;
if(0x1==_0x3fbc79)return 0x1;
_0x19df13||(_0x19df13=0.3);
!_0x1f9342||0x1>_0x1f9342?(_0x1f9342=0x1,_0x5237c4=_0x19df13/0x4):_0x5237c4=_0x19df13/(0x2*Math['PI'])*Math['asin'](0x1/_0x1f9342);
return _0x1f9342*Math['pow'](0x2,-0xa*_0x3fbc79)*Math['sin'](0x2*(_0x3fbc79-_0x5237c4)*Math['PI']/_0x19df13)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x48eba9){
var _0x2d3082,_0x385e25=0.1,_0x5e27b5=0.4;
if(0x0==_0x48eba9)return 0x0;
if(0x1==_0x48eba9)return 0x1;
_0x5e27b5||(_0x5e27b5=0.3);
!_0x385e25||0x1>_0x385e25?(_0x385e25=0x1,_0x2d3082=_0x5e27b5/0x4):_0x2d3082=_0x5e27b5/(0x2*Math['PI'])*Math['asin'](0x1/_0x385e25);
return 0x1>(_0x48eba9*=0x2)?-0.5*_0x385e25*Math['pow'](0x2,0xa*(_0x48eba9-=0x1))*Math['sin'](0x2*(_0x48eba9-_0x2d3082)*Math['PI']/_0x5e27b5):0.5*_0x385e25*Math['pow'](0x2,-0xa*(_0x48eba9-=0x1))*Math['sin'](0x2*(_0x48eba9-_0x2d3082)*Math['PI']/_0x5e27b5)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x268e5b){
return _0x268e5b*_0x268e5b*(2.70158*_0x268e5b-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2df3a1){
return(_0x2df3a1-=0x1)*_0x2df3a1*(2.70158*_0x2df3a1+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x297637){
return 0x1>(_0x297637*=0x2)?0.5*_0x297637*_0x297637*(3.5949095*_0x297637-2.5949095):0.5*((_0x297637-=0x2)*_0x297637*(3.5949095*_0x297637+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2520ea){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2520ea);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x35e5c6){
return(_0x35e5c6/=0x1)<0x1/2.75?7.5625*_0x35e5c6*_0x35e5c6:_0x35e5c6<0x2/2.75?7.5625*(_0x35e5c6-=1.5/2.75)*_0x35e5c6+0.75:_0x35e5c6<2.5/2.75?7.5625*(_0x35e5c6-=2.25/2.75)*_0x35e5c6+0.9375:7.5625*(_0x35e5c6-=2.625/2.75)*_0x35e5c6+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x3a8d1e){
return 0.5>_0x3a8d1e?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x3a8d1e):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x3a8d1e-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x21a644,_0x2f86c6){
var _0x39136a=_0x21a644['length']-0x1,_0x353df4=_0x39136a*_0x2f86c6,_0x31703b=Math['floor'](_0x353df4),_0x3098a3=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x2f86c6?_0x3098a3(_0x21a644[0x0],_0x21a644[0x1],_0x353df4):0x1<_0x2f86c6?_0x3098a3(_0x21a644[_0x39136a],_0x21a644[_0x39136a-0x1],_0x39136a-_0x353df4):_0x3098a3(_0x21a644[_0x31703b],_0x21a644[_0x31703b+0x1>_0x39136a?_0x39136a:_0x31703b+0x1],_0x353df4-_0x31703b);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x38e3b2){
this['standing']=!0x1;
_0x38e3b2['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x38e3b2['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x38e3b2['collision']['slope']){
var _0x27af38=_0x38e3b2['collision']['slope'];
if(0x0<this['bounciness']){
var _0x342453=this['vel']['x']*_0x27af38['nx']+this['vel']['y']*_0x27af38['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x27af38['nx']*_0x342453)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x27af38['ny']*_0x342453)*this['bounciness'];

}else _0x342453=(this['vel']['x']*_0x27af38['x']+this['vel']['y']*_0x27af38['y'])/(_0x27af38['x']*_0x27af38['x']+_0x27af38['y']*_0x27af38['y']),this['vel']['x']=_0x27af38['x']*_0x342453,this['vel']['y']=_0x27af38['y']*_0x342453,_0x27af38=Math['atan2'](_0x27af38['x'],_0x27af38['y']),_0x27af38>this['slopeStanding']['min']&&_0x27af38<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x38e3b2['pos']['x'];
this['pos']['y']=_0x38e3b2['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1c2c0a){
for(var _0x34a4be=0x0;
_0x34a4be<this['length'];
++_0x34a4be)if(this[_0x34a4be]===_0x1c2c0a)return _0x34a4be;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x3a8e8a){
this['_tweens']['push'](_0x3a8e8a);

},'remove':function(_0x115c8d){
_0x115c8d=this['_tweens']['indexOf'](_0x115c8d);
-0x1!==_0x115c8d&&this['_tweens']['splice'](_0x115c8d,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x4fab20=0x0,_0x213871=null;
_0x4fab20<this['_tweens']['length'];
)_0x213871=this['_tweens'][_0x4fab20],_0x213871['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x213871),_0x213871['pause']()),_0x4fab20++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x40719a=0x0;
_0x40719a<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x40719a]['resume'](),_0x40719a++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x409146,_0x215412){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x407917=0x0;
for(_0x409146=void 0x0!==_0x409146?_0x409146:ig['game']['tweens']['now']();
_0x407917<this['_tweens']['length'];
)this['_tweens'][_0x407917]['update'](_0x409146)||_0x215412?_0x407917++:this['_tweens']['splice'](_0x407917,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x63c25a){
this['_object']=_0x63c25a;

},'to':function(_0x4d0de1,_0x27d082){
this['_valuesEnd']=_0x4d0de1;
void 0x0!==_0x27d082&&(this['_duration']=_0x27d082);
return this;

},'start':function(_0x2b075e){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x2b075e?_0x2b075e:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x232a75 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x232a75]instanceof Array){
if(0x0===this['_valuesEnd'][_0x232a75]['length'])continue;
this['_valuesEnd'][_0x232a75]=[this['_object'][_0x232a75]]['concat'](this['_valuesEnd'][_0x232a75]);

}void 0x0!==this['_object'][_0x232a75]&&(this['_valuesStart'][_0x232a75]=this['_object'][_0x232a75],!0x1===this['_valuesStart'][_0x232a75]instanceof Array&&(this['_valuesStart'][_0x232a75]*=0x1),this['_valuesStartRepeat'][_0x232a75]=this['_valuesStart'][_0x232a75]||0x0);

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
var _0x205b95=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x205b95;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x2660f0=0x0,_0x24adf9=this['_chainedTweens']['length'];
_0x2660f0<_0x24adf9;
_0x2660f0++)this['_chainedTweens'][_0x2660f0]['stop']();

},'delay':function(_0x2094b9){
this['_delayTime']=_0x2094b9;
return this;

},'repeat':function(_0x52a3aa){
this['_repeat']=_0x52a3aa;
return this;

},'repeatDelay':function(_0x394bee){
this['_repeatDelayTime']=_0x394bee;
return this;

},'yoyo':function(_0x3cbd6f){
this['_yoyo']=_0x3cbd6f;
return this;

},'easing':function(_0x18a47c){
this['_easingFunction']=_0x18a47c;
return this;

},'interpolation':function(_0x4fb9f1){
this['_interpolationFunction']=_0x4fb9f1;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x110c2f){
this['_onStartCallback']=_0x110c2f;
return this;

},'onUpdate':function(_0x52db14){
this['_onUpdateCallback']=_0x52db14;
return this;

},'onComplete':function(_0x152a5e){
this['_onCompleteCallback']=_0x152a5e;
return this;

},'onStop':function(_0x5a571b){
this['_onStopCallback']=_0x5a571b;
return this;

},'onPause':function(_0x1bd531){
this['_onPauseCallback']=_0x1bd531;
return this;

},'onResume':function(_0x488b56){
this['_onResumeCallback']=_0x488b56;
return this;

},'update':function(_0x12d112){
var _0x14fd7f,_0x286b88,_0x2efbcc;
if(_0x12d112<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x286b88=(_0x12d112-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x286b88=0x1<_0x286b88?0x1:_0x286b88;
_0x2efbcc=this['_easingFunction'](_0x286b88);
for(_0x14fd7f in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x14fd7f]){
var _0x36078f=this['_valuesStart'][_0x14fd7f]||0x0,_0x1b43c0=this['_valuesEnd'][_0x14fd7f];
_0x1b43c0 instanceof Array?this['_object'][_0x14fd7f]=this['_interpolationFunction'](_0x1b43c0,_0x2efbcc):('string'===typeof _0x1b43c0&&(_0x1b43c0='+'===_0x1b43c0['charAt'](0x0)||'-'===_0x1b43c0['charAt'](0x0)?_0x36078f+parseFloat(_0x1b43c0):parseFloat(_0x1b43c0)),'number'===typeof _0x1b43c0&&(this['_object'][_0x14fd7f]=_0x36078f+(_0x1b43c0-_0x36078f)*_0x2efbcc));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x2efbcc);
if(0x1===_0x286b88)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x14fd7f in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x14fd7f]&&(this['_valuesStartRepeat'][_0x14fd7f]=_valuesStartRepeat[_0x14fd7f]+parseFloat(_valuesEnd[_0x14fd7f])),this['_yoyo']&&(_0x286b88=this['_valuesStartRepeat'][_0x14fd7f],this['_valuesStartRepeat'][_0x14fd7f]=this['_valuesEnd'][_0x14fd7f],this['_valuesEnd'][_0x14fd7f]=_0x286b88),this['_valuesStart'][_0x14fd7f]=this['_valuesStartRepeat'][_0x14fd7f];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x12d112+this['_repeatDelayTime']:_0x12d112+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x12d112=0x0;
for(_0x14fd7f=this['_chainedTweens']['length'];
_0x12d112<_0x14fd7f;
_0x12d112++)this['_chainedTweens'][_0x12d112]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x349a0c=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x21a723,_0x516f00){
var _0x27ae7b=_0x21a723['length']-0x1,_0x52721c=_0x27ae7b*_0x516f00,_0x52a01a=Math['floor'](_0x52721c),_0x3c5575=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x516f00?_0x3c5575(_0x21a723[0x0],_0x21a723[0x1],_0x52721c):0x1<_0x516f00?_0x3c5575(_0x21a723[_0x27ae7b],_0x21a723[_0x27ae7b-0x1],_0x27ae7b-_0x52721c):_0x3c5575(_0x21a723[_0x52a01a],_0x21a723[_0x52a01a+0x1>_0x27ae7b?_0x27ae7b:_0x52a01a+0x1],_0x52721c-_0x52a01a);

},'Bezier':function(_0x4e9646,_0x322d10){
for(var _0x25efda=0x0,_0x1bf051=_0x4e9646['length']-0x1,_0x549b19=Math['pow'],_0x5eee29=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x447a6e=0x0;
_0x447a6e<=_0x1bf051;
_0x447a6e++)_0x25efda+=_0x549b19(0x1-_0x322d10,_0x1bf051-_0x447a6e)*_0x549b19(_0x322d10,_0x447a6e)*_0x4e9646[_0x447a6e]*_0x5eee29(_0x1bf051,_0x447a6e);
return _0x25efda;

},'CatmullRom':function(_0xeda34d,_0x475364){
var _0x1364ed=_0xeda34d['length']-0x1,_0x4c11e0=_0x1364ed*_0x475364,_0x27e9a8=Math['floor'](_0x4c11e0),_0x2a8960=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0xeda34d[0x0]===_0xeda34d[_0x1364ed]?(0x0>_0x475364&&(_0x27e9a8=Math['floor'](_0x4c11e0=_0x1364ed*(0x1+_0x475364))),_0x2a8960(_0xeda34d[(_0x27e9a8-0x1+_0x1364ed)%_0x1364ed],_0xeda34d[_0x27e9a8],_0xeda34d[(_0x27e9a8+0x1)%_0x1364ed],_0xeda34d[(_0x27e9a8+0x2)%_0x1364ed],_0x4c11e0-_0x27e9a8)):0x0>_0x475364?_0xeda34d[0x0]-(_0x2a8960(_0xeda34d[0x0],_0xeda34d[0x0],_0xeda34d[0x1],_0xeda34d[0x1],-_0x4c11e0)-_0xeda34d[0x0]):0x1<_0x475364?_0xeda34d[_0x1364ed]-(_0x2a8960(_0xeda34d[_0x1364ed],_0xeda34d[_0x1364ed],_0xeda34d[_0x1364ed-0x1],_0xeda34d[_0x1364ed-0x1],_0x4c11e0-_0x1364ed)-_0xeda34d[_0x1364ed]):_0x2a8960(_0xeda34d[_0x27e9a8?_0x27e9a8-0x1:0x0],_0xeda34d[_0x27e9a8],_0xeda34d[_0x1364ed<_0x27e9a8+0x1?_0x1364ed:_0x27e9a8+0x1],_0xeda34d[_0x1364ed<_0x27e9a8+0x2?_0x1364ed:_0x27e9a8+0x2],_0x4c11e0-_0x27e9a8);

},'Utils':{
'Linear':function(_0x4926e2,_0x140f2c,_0x449a74){
return(_0x140f2c-_0x4926e2)*_0x449a74+_0x4926e2;

},'Bernstein':function(_0x4d1271,_0x1ddc5f){
var _0x5b5f15=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x5b5f15(_0x4d1271)/_0x5b5f15(_0x1ddc5f)/_0x5b5f15(_0x4d1271-_0x1ddc5f);

},'Factorial':function(_0x50cc65){
var _0x2c0f4d=0x1;
if(_0x349a0c[_0x50cc65])return _0x349a0c[_0x50cc65];
for(var _0x601397=_0x50cc65;
0x1<_0x601397;
_0x601397--)_0x2c0f4d*=_0x601397;
return _0x349a0c[_0x50cc65]=_0x2c0f4d;

},'CatmullRom':function(_0x47d52b,_0x3cf5e9,_0x5896ff,_0x41308d,_0x49edc5){
_0x47d52b=0.5*(_0x5896ff-_0x47d52b);
_0x41308d=0.5*(_0x41308d-_0x3cf5e9);
var _0x2b0ea1=_0x49edc5*_0x49edc5;
return(0x2*_0x3cf5e9-0x2*_0x5896ff+_0x47d52b+_0x41308d)*_0x49edc5*_0x2b0ea1+(-0x3*_0x3cf5e9+0x3*_0x5896ff-0x2*_0x47d52b-_0x41308d)*_0x2b0ea1+_0x47d52b*_0x49edc5+_0x3cf5e9;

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

}var _0x32e72f=getQueryVariable('webview');
if(_0x32e72f)switch(_0x32e72f){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x32e72f=getQueryVariable('debug'))switch(_0x32e72f){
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
'init':function(_0x51912c,_0x59a2f9){
this['game']=_0x51912c;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x59a2f9);

},'loadLevel':function(_0x21ab5e){
for(var _0x3b3bf6 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x27ef4c=ig['domHandler']['getElementById']('#'+_0x3b3bf6);
ig['domHandler']['hide'](_0x27ef4c);

}this['currentLevel']=_0x21ab5e;
this['game']['loadLevel'](this['levels'][_0x21ab5e]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x518ceb){
this['currentLevel']=_0x518ceb;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x518ceb]);
return!0x0;

},'append':function(_0x38fb39){
newLevels=[];
return'object'===typeof _0x38fb39?(_0x38fb39['constructor']===[]['constructor']?newLevels=_0x38fb39:newLevels[0x0]=_0x38fb39,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x4377ff){
var _0x14cec6=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x4377ff&&(_0x14cec6=i);
return 0x0<=_0x14cec6?this['loadLevel'](_0x14cec6):!0x1;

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

},'isSet':function(_0x4cac83){
return null!==this['get'](_0x4cac83);

},'initUnset':function(_0x59ba90,_0x1ef795){
null===this['get'](_0x59ba90)&&this['set'](_0x59ba90,_0x1ef795);

},'get':function(_0x3fc6f9){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3fc6f9));

}catch(_0x422f87){
return window['localStorage']['getItem'](_0x3fc6f9);

}
},'getInt':function(_0x498fca){
return~~this['get'](_0x498fca);

},'getFloat':function(_0x98eb8){
return parseFloat(this['get'](_0x98eb8));

},'getBool':function(_0x32a32d){
return!!this['get'](_0x32a32d);

},'key':function(_0x1d67a5){
return this['isCapable']()?window['localStorage']['key'](_0x1d67a5):null;

},'set':function(_0x5eec8d,_0x33ad0d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x5eec8d,JSON['stringify'](_0x33ad0d));

}catch(_0x3d1e95){
console['log'](_0x3d1e95);

}
},'setHighest':function(_0x3e9875,_0x4ac776){
_0x4ac776>this['getFloat'](_0x3e9875)&&this['set'](_0x3e9875,_0x4ac776);

},'remove':function(_0x44b89e){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x44b89e);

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

}catch(_0x298dca){

}
},'requestFullscreen':function(){
var _0x4b0368=document['documentElement'];
_0x4b0368['requestFullscreen']?_0x4b0368['requestFullscreen']():_0x4b0368['webkitRequestFullscreen']?_0x4b0368['webkitRequestFullscreen']():_0x4b0368['mozRequestFullScreen']?_0x4b0368['mozRequestFullScreen']():_0x4b0368['msRequestFullscreen']?_0x4b0368['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x52da34){
var _0x19870e=ig['Fullscreen']['divs'],_0x2594f7;
for(_0x2594f7 in _0x19870e)_0x19870e=ig['domHandler']['getElementById']('#'+_0x2594f7),ig['domHandler']['hide'](_0x19870e);
return this['parent'](_0x52da34);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x39735d=ig['Fullscreen']['divs'],_0x357697;
for(_0x357697 in _0x39735d){
var _0x17a5c=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x51aa55=ig['domHandler']['getElementById']('#'+_0x357697),_0x5789b1=_0x39735d[_0x357697]['entity_pos_x'],_0x1cb6d8=_0x39735d[_0x357697]['entity_pos_y'],_0x5d37e7=_0x39735d[_0x357697]['width'],_0x2f51a3=_0x39735d[_0x357697]['height'],_0x57f8a6=ig['domHandler']['getElementById']('#canvas'),_0x272b65=ig['domHandler']['getOffsets'](_0x57f8a6);
ig['ua']['mobile']?(_0x57f8a6=_0x272b65['left'],_0x272b65=_0x272b65['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5789b1=Math['floor'](_0x57f8a6+_0x5789b1*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1cb6d8=Math['floor'](_0x272b65+_0x1cb6d8*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5d37e7=Math['floor'](_0x5d37e7*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2f51a3=Math['floor'](_0x2f51a3*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5789b1=Math['floor'](_0x5789b1*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1cb6d8=Math['floor'](_0x1cb6d8*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5d37e7=Math['floor'](_0x5d37e7*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2f51a3=Math['floor'](_0x2f51a3*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x57f8a6=_0x272b65['left'],_0x272b65=_0x272b65['top'],_0x5789b1=Math['floor'](_0x57f8a6+_0x5789b1*_0x17a5c)+'px',_0x1cb6d8=Math['floor'](_0x272b65+_0x1cb6d8*_0x17a5c)+'px',_0x5d37e7=Math['floor'](_0x5d37e7*_0x17a5c)+'px',_0x2f51a3=Math['floor'](_0x2f51a3*_0x17a5c)+'px');
ig['domHandler']['css'](_0x51aa55,{
'float':'left','position':'absolute','left':_0x5789b1,'top':_0x1cb6d8,'width':_0x5d37e7,'height':_0x2f51a3,'z-index':0x3
});
_0x39735d[_0x357697]['font-size']&&ig['domHandler']['css'](_0x51aa55,{
'font-size':_0x39735d[_0x357697]['font-size']*_0x17a5c+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x1045ad,_0x228b22,_0x241625){
this['parent'](_0x1045ad,_0x228b22,_0x241625);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x1138f6=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x1138f6&&ig['domHandler']['show'](_0x1138f6);

},'hide':function(){
var _0x371d11=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x371d11&&ig['domHandler']['hide'](_0x371d11);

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
var _0x13dd09=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x13dd09?(ig['domHandler']['show'](_0x13dd09),ig['domHandler']['attr'](_0x13dd09,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x442f39,_0x28279d){
_0x442f39=this['pos']['x'];
_0x28279d=this['pos']['y'];
this['size']['x']=this['enterImage']['width'];
this['size']['y']=this['enterImage']['height'];
this['isReady']&&!(this['prevPos']['x']===_0x442f39&&this['prevPos']['y']===_0x28279d)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x442f39,this['prevPos']['y']=_0x28279d);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x3301b4=this['identifier'],_0x3179e8=this['invisImagePath'],_0x4fe974=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4fe974,'id',_0x3301b4);
ig['domHandler']['attr'](_0x4fe974,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x59ed79=ig['domHandler']['create']('a'),_0x51d38a=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x51d38a,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x51d38a,'src',_0x3179e8);
_0x3179e8=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x5657dd=ig['domHandler']['getElementById']('#canvas'),_0x5657dd=ig['domHandler']['getOffsets'](_0x5657dd),_0x541891=_0x5657dd['left'],_0x39f019=_0x5657dd['top'];
console['log'](_0x5657dd['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5657dd=Math['floor'](_0x541891+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x39f019=Math['floor'](_0x39f019+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x541891=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3179e8=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5657dd=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x39f019=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x541891=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3179e8=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5657dd=ig['domHandler']['getElementById']('#canvas'),_0x5657dd=ig['domHandler']['getOffsets'](_0x5657dd),_0x541891=_0x5657dd['left'],_0x39f019=_0x5657dd['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5657dd=Math['floor'](_0x541891+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x39f019=Math['floor'](_0x39f019+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x541891=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3179e8=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5657dd=Math['floor'](_0x541891+this['pos']['x']*_0x3179e8)+'px',_0x39f019=Math['floor'](_0x39f019+this['pos']['y']*_0x3179e8)+'px',_0x541891=Math['floor'](this['size']['x']*_0x3179e8)+'px',_0x3179e8=Math['floor'](this['size']['y']*_0x3179e8)+'px');
ig['domHandler']['css'](_0x4fe974,{
'float':'left','position':'absolute','left':_0x5657dd,'top':_0x39f019,'width':_0x541891,'height':_0x3179e8,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x4fe974,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x59ed79,_0x51d38a);
ig['domHandler']['appendChild'](_0x4fe974,_0x59ed79);
ig['domHandler']['appendToBody'](_0x4fe974);
ig['Fullscreen']['divs'][_0x3301b4]={

};
ig['Fullscreen']['divs'][_0x3301b4]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x3301b4]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x3301b4]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x3301b4]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x2d1c88,_0x5d383e,_0x50a9ee){
switch(_0x50a9ee){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x2d1c88,_0x5d383e);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x2d1c88,_0x5d383e);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x2d1c88,_0x5d383e);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x2d1c88,_0x5d383e);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x2d1c88,_0x5d383e);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x2d1c88,_0x5d383e);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x2d1c88,_0x5d383e);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x2d1c88,_0x5d383e);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x2d1c88,_0x5d383e);
default:return this['toAnchorDefault'](_0x2d1c88,_0x5d383e);

}
},'toAnchorDefault':function(_0x26c0ca,_0x454e2b){
return{
'x':_0x26c0ca+(this['width']-this['originalWidth'])/0x2,'y':_0x454e2b+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x7e9d07,_0x2304f5){
return{
'x':_0x7e9d07+this['halfWidth'],'y':_0x2304f5+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x2e8640,_0x1e6b63){
return{
'x':_0x2e8640,'y':_0x1e6b63+this['halfHeight']
};

},'toAnchorTopCenter':function(_0xfbf705,_0x3e585e){
return{
'x':_0xfbf705+this['halfWidth'],'y':_0x3e585e
};

},'toAnchorRightMiddle':function(_0x4be8a6,_0x162e52){
return{
'x':_0x4be8a6+this['width'],'y':_0x162e52+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x47128c,_0x5f0ce7){
return{
'x':_0x47128c+this['halfWidth'],'y':_0x5f0ce7+this['height']
};

},'toAnchorTopLeft':function(_0x3d393b,_0x20ae5a){
return{
'x':_0x3d393b,'y':_0x20ae5a
};

},'toAnchorBottomLeft':function(_0x338f7b,_0x3a1c6e){
return{
'x':_0x338f7b,'y':_0x3a1c6e+this['height']
};

},'toAnchorTopRight':function(_0x51f4d4,_0x5a2d92){
return{
'x':_0x51f4d4+this['width'],'y':_0x5a2d92
};

},'toAnchorBottomRight':function(_0x925718,_0x5c1042){
return{
'x':_0x925718+this['width'],'y':_0x5c1042+this['height']
};

},'drawScaledImage':function(_0x5caede,_0x137d3a,_0xe06d16,_0x5c5e75,_0x674c01,_0x2ec0d5,_0x2e21a3){
_0x2ec0d5||(_0x2ec0d5=0x0);
_0x2e21a3||(_0x2e21a3=0x0);
var _0x48348e=ig['system']['context'];
_0x48348e['save']();
_0x48348e['translate'](_0x137d3a,_0xe06d16);
(0x1!=_0x5c5e75||0x1!=_0x674c01)&&_0x48348e['scale'](_0x5c5e75,_0x674c01);
_0x5caede['draw'](-_0x5caede['width']*_0x2ec0d5,-_0x5caede['height']*_0x2e21a3);
_0x48348e['restore']();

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
var _0x3f1e2c=window['innerWidth'],_0x4cbafb=window['innerHeight'],_0x439239=_0x3f1e2c/_0x4cbafb,_0xa4dc27=this['originalResolution']['x']/this['originalResolution']['y'],_0x6eba4e=0x0,_0x2d8a30=0x0;
this['windowSize']=new Vector2(_0x3f1e2c,_0x4cbafb);
_0x439239<_0xa4dc27?(_0x6eba4e=this['originalResolution']['x'],_0x2d8a30=_0x6eba4e/_0x439239,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x2d8a30/this['originalResolution']['y']):(_0x2d8a30=this['originalResolution']['y'],_0x6eba4e=_0x2d8a30*_0x439239,ig['responsive']['scaleX']=_0x6eba4e/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x3f1e2c/_0x6eba4e,_0x4cbafb/_0x2d8a30);
this['desktop']['actualResolution']=new Vector2(_0x6eba4e,_0x2d8a30);
this['mobile']['actualResolution']=new Vector2(_0x6eba4e,_0x2d8a30);
this['desktop']['actualSize']=new Vector2(_0x3f1e2c,_0x4cbafb);
this['mobile']['actualSize']=new Vector2(_0x3f1e2c,_0x4cbafb);
ig['responsive']['width']=_0x6eba4e;
ig['responsive']['height']=_0x2d8a30;
ig['responsive']['halfWidth']=_0x6eba4e/0x2;
ig['responsive']['halfHeight']=_0x2d8a30/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x24e0b7=0x0;
_0x24e0b7<this['coreDivsToResize']['length'];
_0x24e0b7++){
var _0x3d19f5=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x24e0b7]),_0xc9fbfa=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1b35b5=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0xc9fbfa&&(_0xc9fbfa=0x0);
0x0>_0x1b35b5&&(_0x1b35b5=0x0);
ig['domHandler']['resizeOffset'](_0x3d19f5,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0xc9fbfa,_0x1b35b5);

}for(var _0x5a9f26 in this['adsToResize'])_0x24e0b7=ig['domHandler']['getElementById']('#'+_0x5a9f26),_0x3d19f5=ig['domHandler']['getElementById']('#'+_0x5a9f26+'-Box'),_0xc9fbfa=(window['innerWidth']-this['adsToResize'][_0x5a9f26]['box-width'])/0x2+'px',_0x1b35b5=(window['innerHeight']-this['adsToResize'][_0x5a9f26]['box-height'])/0x2+'px',_0x24e0b7&&ig['domHandler']['css'](_0x24e0b7,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3d19f5&&ig['domHandler']['css'](_0x3d19f5,{
'left':_0xc9fbfa,'top':_0x1b35b5
});
_0x24e0b7=ig['domHandler']['getElementById']('#canvas');
_0x3d19f5=ig['domHandler']['getOffsets'](_0x24e0b7);
_0x24e0b7=_0x3d19f5['left'];
_0x3d19f5=_0x3d19f5['top'];
_0xc9fbfa=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x5a9f26 in this['dynamicClickableEntityDivs'])_0x1b35b5=ig['domHandler']['getElementById']('#'+_0x5a9f26),ig['domHandler']['css'](_0x1b35b5,{
'float':'left','position':'absolute','left':Math['floor'](_0x24e0b7+this['dynamicClickableEntityDivs'][_0x5a9f26]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x3d19f5+this['dynamicClickableEntityDivs'][_0x5a9f26]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x5a9f26]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x5a9f26]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x5a9f26]['font-size']&&ig['domHandler']['css'](_0x1b35b5,{
'font-size':this['dynamicClickableEntityDivs'][_0x5a9f26]['font-size']*_0xc9fbfa+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x498a22=window['innerWidth'],_0x3947a2=window['innerHeight'],_0x8e0358=_0x498a22/_0x3947a2,_0x7045e3=ig['responsive']['originalWidth'],_0x23efed=ig['responsive']['originalHeight'],_0x4f6458=_0x7045e3/_0x23efed,_0x21f3a9=Math['max'](_0x7045e3,_0x23efed);
ig['ua']['mobile']&&(_0x21f3a9=0x280);
minSize=Math['min'](_0x7045e3,_0x23efed);
_0x8e0358>_0x4f6458?(_0x3947a2>_0x23efed&&(_0x3947a2=_0x23efed),_0x498a22=Math['floor'](window['innerWidth']/window['innerHeight']*_0x3947a2),_0x498a22>_0x21f3a9&&(_0x498a22=_0x21f3a9),_0x3947a2=Math['floor'](window['innerHeight']/window['innerWidth']*_0x498a22)):(_0x498a22>_0x7045e3&&(_0x498a22=_0x7045e3),_0x3947a2=Math['floor'](window['innerHeight']/window['innerWidth']*_0x498a22),_0x3947a2>_0x21f3a9&&(_0x3947a2=_0x21f3a9),_0x498a22=Math['floor'](window['innerWidth']/window['innerHeight']*_0x3947a2));
_0x7045e3=_0x8e0358=0x1;
window['innerWidth']>_0x21f3a9&&(_0x8e0358=window['innerWidth']/_0x21f3a9);
window['innerHeight']>_0x21f3a9&&(_0x7045e3=window['innerHeight']/_0x21f3a9);
wgl['system']['engine']['setSize'](_0x498a22,_0x3947a2);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x8e0358,_0x7045e3));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x21f3a9&&(ig['gameScene']['zoomFactor']=_0x21f3a9/minSize);
ig['wglW']=_0x498a22;
ig['wglH']=_0x3947a2;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x437b9f,_0x47b12e,_0x2c29a9){
this['parent'](_0x437b9f,_0x47b12e,_0x2c29a9);
this['anchorType']='none';
this['anchoredPositionX']=_0x437b9f;
this['anchoredPositionY']=_0x47b12e;

},'setAnchoredPosition':function(_0x5bb918,_0x14b448,_0x82eafc){
_0x82eafc||(_0x82eafc='default');
this['anchorType']=_0x82eafc;
this['anchoredPositionX']=_0x5bb918;
this['anchoredPositionY']=_0x14b448;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x25ad97=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x25ad97['x'];
this['pos']['y']=_0x25ad97['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x2a5fd8,_0x42acf2,_0x5366d3,_0x10e044){
this['r']=_0x2a5fd8||0x0;
this['g']=_0x42acf2||0x0;
this['b']=_0x5366d3||0x0;
this['a']=_0x10e044||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x5ef586=this['r']['toString'](0x10),_0x4051c3=this['g']['toString'](0x10),_0xef8f84=this['b']['toString'](0x10);
0x2>_0x5ef586['length'];
)_0x5ef586='0'+_0x5ef586;
for(;
0x2>_0x4051c3['length'];
)_0x4051c3='0'+_0x4051c3;
for(;
0x2>_0xef8f84['length'];
)_0xef8f84='0'+_0xef8f84;
return'#'+_0x5ef586+_0x4051c3+_0xef8f84;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x5be81b,_0x4ae087,_0xd5a33f){
this['parent'](_0x5be81b,_0x4ae087,_0xd5a33f);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x5be81b=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x4ae087=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x5be81b['chain'](_0x4ae087);
_0x5be81b['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x2146b5){
for(k in dynamicClickableEntityDivs)if(k==_0x2146b5)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x347ec0,_0x33e571,_0x4ce2df){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x347ec0)?(ig['game']['showOverlay']([_0x347ec0]),$('#'+_0x347ec0)['find']('[href]')['attr']('href',_0x33e571)):this['createClickableOutboundLayer'](_0x347ec0,_0x33e571,'media/graphics/misc/invisible.png',_0x4ce2df));

},'createClickableOutboundLayer':function(_0x17e91d,_0x5178c,_0x42a9c8,_0x4e5a08){
var _0x2f9d11=ig['$new']('div');
_0x2f9d11['id']=_0x17e91d;
document['body']['appendChild'](_0x2f9d11);
_0x2f9d11=$('#'+_0x2f9d11['id']);
_0x2f9d11['css']('float','left');
_0x2f9d11['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x4d6b01=window['innerHeight']/mobileHeight,_0x494292=window['innerWidth']/mobileWidth;
_0x2f9d11['css']('left',this['pos']['x']*_0x494292);
_0x2f9d11['css']('top',this['pos']['y']*_0x4d6b01);
_0x2f9d11['css']('width',this['size']['x']*_0x494292);
_0x2f9d11['css']('height',this['size']['y']*_0x4d6b01);

}else _0x4d6b01=w/0x2-destW/0x2,_0x494292=h/0x2-destH/0x2,console['log'](_0x4d6b01,_0x494292),_0x2f9d11['css']('left',_0x4d6b01+this['pos']['x']*multiplier),_0x2f9d11['css']('top',_0x494292+this['pos']['y']*multiplier),_0x2f9d11['css']('width',this['size']['x']*multiplier),_0x2f9d11['css']('height',this['size']['y']*multiplier);
_0x4e5a08?_0x2f9d11['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5178c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x42a9c8+'\x27></a>'):_0x2f9d11['html']('<a\x20href=\x27'+_0x5178c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x42a9c8+'\x27></a>');
dynamicClickableEntityDivs[_0x17e91d]={

};
dynamicClickableEntityDivs[_0x17e91d]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x17e91d]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x17e91d]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x17e91d]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'yOrigin':0x0,'checkCompleted':null,'releaseCallBack':null,'init':function(_0x31d215,_0x42df7d,_0x2fe21a){
this['parent'](_0x31d215,_0x42df7d,_0x2fe21a);
!ig['global']['wm']&&!isNaN(_0x2fe21a['zIndex'])&&(this['zIndex']=_0x2fe21a['zIndex']);
_0x31d215=Math['floor'](0x100*Math['random']());
_0x42df7d=Math['floor'](0x100*Math['random']());
_0x2fe21a=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x31d215+','+_0x2fe21a+','+_0x42df7d+',1)';

},'clicked':function(_0x3e383d){
if(!0x0==this['checkCompleted']||null==this['checkCompleted'])this['yOrigin']=this['anchoredPositionY'],this['anchoredPositionY']=this['yOrigin']+0x1e,this['releaseCallBack']=_0x3e383d,this['checkCompleted']=!0x1;

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x29d118){
this['pos']=new Vector2(_0x29d118['pos']['x'],_0x29d118['pos']['y']);
this['size']=new Vector2(_0x29d118['size']['x'],_0x29d118['size']['y']);
var _0x53b843='more-games',_0x2702b2='www.google.com',_0x2104bc=!0x1;
_0x29d118['div_layer_name']&&(_0x53b843=_0x29d118['div_layer_name']);
_0x29d118['link']&&(_0x2702b2=_0x29d118['link']);
_0x29d118['newWindow']&&(_0x2104bc=_0x29d118['newWindow']);
this['createClickableLayer'](_0x53b843,_0x2702b2,_0x2104bc);

},'createClickableLayer':function(_0x12a048,_0x3e2b6e,_0x2bca32){
this['identifier']=_0x12a048;
var _0x348c9b=ig['domHandler']['getElementById']('#'+_0x12a048);
_0x348c9b?(ig['domHandler']['show'](_0x348c9b),ig['domHandler']['attr'](_0x348c9b,'href',_0x3e2b6e)):this['createClickableOutboundLayer'](_0x12a048,_0x3e2b6e,this['invisImagePath'],_0x2bca32);

},'update':function(_0x252e56,_0x259b88){
this['pos']['x']===_0x252e56&&this['pos']['y']===_0x259b88||(this['pos']['x']=_0x252e56,this['pos']['y']=_0x259b88,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'updateSize':function(_0x1890a5,_0x4a56e8){
this['size']['x']=_0x1890a5;
this['size']['y']=_0x4a56e8;

},'createClickableOutboundLayer':function(_0xc7b611,_0x152ce2,_0x19f966,_0xf7dda6){
var _0x4676b5=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4676b5,'id',_0xc7b611);
var _0xc9cad9=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x4676b5,'mousedown',function(_0x20ea10){
_0x20ea10['preventDefault']();

});
_0xf7dda6?(ig['domHandler']['attr'](_0xc9cad9,'href',_0x152ce2),ig['domHandler']['attr'](_0xc9cad9,'target','_blank')):ig['domHandler']['attr'](_0xc9cad9,'href',_0x152ce2);
_0x152ce2=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x152ce2,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x152ce2,'src',_0x19f966);
_0x19f966=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0xf7dda6=ig['domHandler']['getElementById']('#canvas');
_0xf7dda6=ig['domHandler']['getOffsets'](_0xf7dda6);
var _0x5c6328=_0xf7dda6['left'],_0x16e4e3=_0xf7dda6['top'];
console['log'](_0xf7dda6['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0xf7dda6=Math['floor'](_0x5c6328+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x16e4e3=Math['floor'](_0x16e4e3+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5c6328=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x19f966=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0xf7dda6=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x16e4e3=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5c6328=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x19f966=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0xf7dda6=ig['domHandler']['getElementById']('#canvas'),_0xf7dda6=ig['domHandler']['getOffsets'](_0xf7dda6),_0x5c6328=_0xf7dda6['left'],_0x16e4e3=_0xf7dda6['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xf7dda6=Math['floor'](_0x5c6328+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x16e4e3=Math['floor'](_0x16e4e3+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5c6328=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x19f966=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xf7dda6=Math['floor'](_0x5c6328+this['pos']['x']*_0x19f966)+'px',_0x16e4e3=Math['floor'](_0x16e4e3+this['pos']['y']*_0x19f966)+'px',_0x5c6328=Math['floor'](this['size']['x']*_0x19f966)+'px',_0x19f966=Math['floor'](this['size']['y']*_0x19f966)+'px');
ig['domHandler']['css'](_0x4676b5,{
'float':'left','position':'absolute','left':_0xf7dda6,'top':_0x16e4e3,'width':_0x5c6328,'height':_0x19f966,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x4676b5,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0xc9cad9,_0x152ce2);
ig['domHandler']['appendChild'](_0x4676b5,_0xc9cad9);
ig['domHandler']['appendToBody'](_0x4676b5);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xc7b611]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xc7b611]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xc7b611]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xc7b611]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xc7b611]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x1d9b56,_0x962459,_0x2e64e6){
this['parent'](_0x1d9b56,_0x962459,_0x2e64e6);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x2e64e6&&_0x2e64e6['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x2e64e6['div_layer_name']?_0x2e64e6['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x553a1e=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x553a1e);

},'hide':function(){
var _0x421321=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x421321);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x4d8c17,_0x14841b,_0x4a71c8){
this['parent'](_0x4d8c17,_0x14841b,_0x4a71c8);
if(_0x4a71c8)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x4d8c17=_0x4a71c8['div_layer_name'],console['log']('settings.centralize:',_0x4a71c8['centralize']),_0x4a71c8['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x4d8c17='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x4d8c17,'centralize':centralize
});

}catch(_0xf9e5a3){
console['log'](_0xf9e5a3);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x64,'y':0x64
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3791df,_0x12e3b1,_0x2115f9){
this['parent'](_0x3791df,_0x12e3b1,_0x2115f9);
ig['global']['wm']||(this['div_layer_name']=_0x2115f9['div_layer_name']?_0x2115f9['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']);
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x1444e6=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1444e6&&ig['domHandler']['show'](_0x1444e6);

},'hide':function(){
var _0x5da30d=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5da30d&&ig['domHandler']['hide'](_0x5da30d);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&console['log']('more\x20game');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x2788fa,_0x1041f8,_0x5e9952){
this['parent'](_0x2788fa,_0x1041f8,_0x5e9952);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x46274d){
console['log'](_0x46274d);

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
var _0x1ea2c9=ig['system']['context'];
_0x1ea2c9['save']();
var _0x1addf6=ig['system']['width']/0x2,_0x30f5b6=ig['system']['height']/0x2;
_0x1ea2c9['translate'](_0x1addf6,_0x30f5b6);
_0x1ea2c9['rotate'](this['move']*Math['PI']/0xb4);
_0x1ea2c9['beginPath']();
_0x1ea2c9['moveTo'](0x0,0x0);
for(var _0x9afa44=0x0,_0xd22959=0x1;
0x30>=_0xd22959;
_0xd22959+=0x1)_0x1ea2c9['lineTo'](0x0+0x320*Math['cos'](0x2*_0xd22959*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0xd22959*Math['PI']/0x30)),_0x9afa44++,0x2==_0x9afa44&&(_0x9afa44=0x0,_0x1ea2c9['lineTo'](0x0,0x0));
_0x1ea2c9['translate'](-_0x1addf6,-_0x30f5b6);
_0x1addf6=_0x1ea2c9['createRadialGradient'](_0x1addf6,_0x30f5b6,0x64,_0x1addf6,_0x30f5b6,0xfa);
_0x1addf6['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x1addf6['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x1ea2c9['fillStyle']=_0x1addf6;
_0x1ea2c9['fill']();
_0x1ea2c9['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x373868,_0x2e4867,_0x1cd5b3){
this['parent'](_0x373868,_0x2e4867,_0x1cd5b3);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4dfaaf){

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

}catch(_0x51a339){
console['log'](_0x51a339);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x352e3b=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x352e3b['addColorStop'](0x0,'#ffed94');
_0x352e3b['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x352e3b;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'type':ig['Entity']['TYPE']['B'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x2eff83){
this['objectArray']['push'](_0x2eff83);

},'clickObject':function(_0x486446){
this['isFirstPressed']&&'function'==typeof _0x486446['clicked']&&(_0x486446['clicked'](),this['addToClickedObjectList'](_0x486446));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x486446['clicking']&&_0x486446['clicking']();
this['isReleased']&&'function'==typeof _0x486446['released']&&(_0x486446['released'](),this['removeFromClickedObjectList'](_0x486446));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0xabdbf6=null,_0x515e03=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x515e03&&(_0x515e03=this['objectArray'][a]['zIndex'],_0xabdbf6=this['objectArray'][a]);
if(null!=_0xabdbf6)null!=this['hoveringItem']?this['hoveringItem']!=_0xabdbf6&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0xabdbf6['over']&&_0xabdbf6['over']()):'function'==typeof _0xabdbf6['over']&&_0xabdbf6['over'](),this['hoveringItem']=_0xabdbf6,this['clickObject'](_0xabdbf6),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0xabdbf6=0x0;
_0xabdbf6<this['clickedObjectList']['length'];
_0xabdbf6++)_0x515e03=this['clickedObjectList'][_0xabdbf6],'function'==typeof _0x515e03['releasedOutside']&&_0x515e03['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x29ab44){
this['clickedObjectList']['push'](_0x29ab44);

},'removeFromClickedObjectList':function(_0x44edc0){
for(var _0x41607d=[],_0x2291bd=0x0;
_0x2291bd<this['clickedObjectList']['length'];
_0x2291bd++){
var _0x447daf=this['clickedObjectList'][_0x2291bd];
_0x447daf!=_0x44edc0&&_0x41607d['push'](_0x447daf);

}this['clickedObjectList']=_0x41607d;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x15d729,_0x25e913,_0x3599cb){
this['parent'](_0x15d729,_0x25e913,_0x3599cb);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x25d222,_0x270964,_0x40383a){
this['parent'](_0x25d222,_0x270964,_0x40383a);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x110aa7){
for(k in dynamicClickableEntityDivs)if(k==_0x110aa7)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x232da3,_0x84a628,_0x13f975){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x232da3)?(ig['game']['showOverlay']([_0x232da3]),$('#'+_0x232da3)['find']('[href]')['attr']('href',_0x84a628)):this['createClickableOutboundLayer'](_0x232da3,_0x84a628,'media/graphics/misc/invisible.png',_0x13f975));

},'createClickableOutboundLayer':function(_0x2428b7,_0x384cc0,_0x3d04a1,_0x2fcaf5){
var _0xb4f2a3=ig['$new']('div');
_0xb4f2a3['id']=_0x2428b7;
document['body']['appendChild'](_0xb4f2a3);
$('#'+_0xb4f2a3['id'])['css']('float','left');
$('#'+_0xb4f2a3['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0xb4f2a3['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0xb4f2a3['id'])['css']('position','absolute');
var _0x1f3725=w/0x2-destW/0x2,_0x30bdac=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0xb4f2a3['id'])['css']('left',this['pos']['x']),$('#'+_0xb4f2a3['id'])['css']('top',this['pos']['y'])):($('#'+_0xb4f2a3['id'])['css']('left',_0x1f3725+this['pos']['x']*multiplier),$('#'+_0xb4f2a3['id'])['css']('top',_0x30bdac+this['pos']['y']*multiplier));
_0x2fcaf5?$('#'+_0xb4f2a3['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x384cc0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3d04a1+'\x27></a>'):$('#'+_0xb4f2a3['id'])['html']('<a\x20href=\x27'+_0x384cc0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x3d04a1+'\x27></a>');
dynamicClickableEntityDivs[_0x2428b7]={

};
dynamicClickableEntityDivs[_0x2428b7]['width']=$('#'+_0xb4f2a3['id'])['width']();
dynamicClickableEntityDivs[_0x2428b7]['height']=$('#'+_0xb4f2a3['id'])['height']();
dynamicClickableEntityDivs[_0x2428b7]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x2428b7]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x5598ef=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x5598ef['length'];
i++)_0x5598ef[i]!=this&&(_0x5598ef[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x258543=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x258543['length'];
i++)_0x258543[i]!=this&&(_0x258543[i]['isSelected']=!0x1);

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
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x2a7b8e,_0x49a36b,_0x4719a0){
this['parent'](_0x2a7b8e,_0x49a36b,_0x4719a0);
'undefined'==typeof wm&&_0x4719a0&&(this['name']=_0x4719a0['name'],this['useLanguageFile']=_0x4719a0['useLanguageFile'],this['languageFileSectionName']=_0x4719a0['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x4719a0['text']]:_0x4719a0['text'],this['fontSize']=_0x4719a0['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x4719a0['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x4719a0['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x4719a0['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x4719a0['backgroundBorderColor'],this['backgroundColor']=_0x4719a0['backgroundColor'],this['backgroundHeight']=_0x4719a0['backgroundHeight']);

},'update':function(){
this['parent']();
0x0==this['gAlpha']&&this['gAlpha']==this['targetAlpha']&&this['kill']();

},'draw':function(){
this['parent']();
this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa));
this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text-border')['requires']('game.entities.text')['defines'](function(){
EntityTextBorder=EntityText['extend']({
'borderColor':'#000','borderSize':0x3,'init':function(_0x33624f,_0x31fbed,_0x3566ec){
this['parent'](_0x33624f,_0x31fbed,_0x3566ec);

},'draw':function(){
ig['system']['context']['strokeStyle']=this['borderColor'];
ig['system']['context']['lineWidth']=this['borderSize'];
ig['system']['context']['beginPath']();
this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa));
this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['lineJoin']='round',ig['system']['context']['beginPath'](),ig['system']['context']['strokeText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']),ig['system']['context']['stroke']());
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.id')['defines'](function(){
ButtonID={
'Play':0x1,'Instructions':0x2,'MoreGames':0x3,'Sound':0x4,'ContinuePlaying':0x5,'Replay':0x6,'BackHome':0x7,'Left':0x8,'Right':0x9,'Return':0xa
};
PanelID={
'RecyclingTips':0x0,'GameOverContinue':0x1,'GameOverFinal':0x2,'GoodJob':0x3,'Score':0x4
};
TextTips={
'text1_1':_STRINGS['Game']['tip1_1'],'text1_2':_STRINGS['Game']['tip1_2'],'text2_1':_STRINGS['Game']['tip2_1'],'text2_2':_STRINGS['Game']['tip2_2'],'text3_1':_STRINGS['Game']['tip3_1'],'text3_2':_STRINGS['Game']['tip3_2'],'text4_1':_STRINGS['Game']['tip4_1'],'text4_2':_STRINGS['Game']['tip4_2'],'text5_1':_STRINGS['Game']['tip5_1'],'text5_2':_STRINGS['Game']['tip5_2'],'text6_1':_STRINGS['Game']['tip6_1'],'text6_2':_STRINGS['Game']['tip6_2'],'text7_1':_STRINGS['Game']['tip7_1'],'text7_2':_STRINGS['Game']['tip7_2'],'text8_1':_STRINGS['Game']['tip8_1'],'text8_2':_STRINGS['Game']['tip8_2']
};
TypeItems={
'Recycleable':0x1,'Unrecycleable':0x0
};
TrashBinID={
'Blue':0x0,'Brown':0x1,'Green':0x2,'Orange':0x3,'Red':0x4,'Yellow':0x5,'Recycle':0x6
};
TypeOfTrash={
'Plastic':0x0,'Paper':0x1,'Glass':0x2,'Batteries':0x3,'Organic':0x4,'Metal':0x5
};
PanelZindex={
'zIndex':0x67
};
UiZindex={
'zIndex':0x65
};
ButtonZindex={
'zIndex':0x66
};
ItemZindex={
'zIndex':0x66
};
TrashBinZindex={
'zIndex':0x65
};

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
},'init':function(_0x397507,_0x260746,_0x395022){
this['parent'](_0x397507,_0x260746,_0x395022);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x3576a3=ig['system']['context'];
_0x3576a3['save']();
this['centeredScale']?(_0x3576a3['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x3576a3['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x3576a3['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x3576a3['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0));
_0x3576a3['restore']();

},'setScale':function(_0x6eaf41,_0x127bc6){
var _0x137ad8=this['size']['x'],_0x22337d=this['size']['y'];
this['scale']['x']=_0x6eaf41||this['scale']['x'];
this['scale']['y']=_0x127bc6||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x137ad8-this['size']['x'])/0x2;
this['pos']['y']+=(_0x22337d-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-origin')['requires']('game.entities.buttons.button','game.entities.text','game.entities.text-border','game.entities.buttons.id','plugins.scale')['defines'](function(){
EntityButtonOrigin=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/button.png',0x11c,0x5b),'size':{
'x':0x11c,'y':0x5b
},'zIndex':ButtonZindex['zIndex'],'text':'','id':null,'isCheck':!0x1,'originAnchoredPositionY':null,'originPositionY':null,'isReleased':!0x1,'allowClick':!0x0,'isReleaseCompleted':!0x1,'toggle':!0x0,'sizeOfBorderText':0xa,'originScaleButton':0x1,'init':function(_0x355405,_0x53da24,_0x4c0e2e){
this['parent'](_0x355405,_0x53da24,_0x4c0e2e);
_0x4c0e2e['text']&&(this['text']=_0x4c0e2e['text']);
this['id']=_0x4c0e2e['id'];
this['addAnim']('normal',0x1,[0x0]);
this['addAnim']('press',0x1,[0x1]);
this['buttonText']=ig['game']['spawnEntity'](EntityTextBorder,_0x355405+this['size']['x']/0x2,_0x53da24+this['size']['y']/0x4,{
'fontStyle':'montserratBlack','fontSize':0x1e,'text':this['text'],'zIndex':this['zIndex']+0x1,'borderColor':'#000','borderSize':0x1
});

},'update':function(){
this['parent']();
this['isCheck']?(this['setScale'](this['originScaleButton']+0.02,this['originScaleButton']+0.02),this['toggle']&&(this['currentAnim']=this['anims']['normal'],this['buttonText']['fontColor']='#fff',this['buttonText']['borderSize']=this['sizeOfBorderText'],this['buttonText']['borderColor']='#000')):(this['setScale'](this['originScaleButton'],this['originScaleButton']),this['toggle']&&(this['currentAnim']=this['anims']['press'],this['buttonText']['fontColor']='#000',this['buttonText']['borderSize']=0x1,this['buttonText']['borderColor']='#fff'));
this['buttonText']['pos']['x']=this['pos']['x']+this['size']['x']/0x2;
this['buttonText']['pos']['y']=this['pos']['y']+this['size']['y']/0x4;
this['isReleased']&&(null!=this['originAnchoredPositionY']?this['anchoredPositionY']>this['originAnchoredPositionY']?this['anchoredPositionY']-=0x1:this['isReleaseCompleted']=!0x0:this['pos']['y']>this['originPositionY']?this['pos']['y']-=0x1:(this['isReleaseCompleted']=!0x0,this['originPositionY']=null));
this['isReleaseCompleted']&&(this['isReleased']=this['isReleaseCompleted']=!0x1,this['allowClick']=!0x0,this['id']==ButtonID['Play']?(ig['game']['instructionsController']&&ig['game']['save']('showInstruction',!0x1),ig['game']['load']('showInstruction')?ig['game']['director']['jumpTo'](LevelInstructions):ig['game']['director']['jumpTo'](LevelGame)):this['id']==ButtonID['Instructions']?ig['game']['director']['jumpTo'](LevelInstructions):this['id']!=ButtonID['MoreGames']&&(this['id']==ButtonID['ContinuePlaying']?ig['game']['GameController']&&ig['game']['GameController']['gameOverPopup']():this['id']==ButtonID['Replay']?ig['game']['director']['reloadLevel']():this['id']==ButtonID['BackHome']?ig['game']['director']['previousLevel']():this['id']==ButtonID['Sound']?this['toggle']=!this['toggle']:this['id']==ButtonID['Left']?ig['game']['instructionsController']&&ig['game']['instructionsController']['before']():this['id']==ButtonID['Right']?ig['game']['instructionsController']&&ig['game']['instructionsController']['next']():this['id']==ButtonID['Return']&&ig['game']['director']['jumpTo'](LevelMenu)));
this['isCheck']=!0x1;

},'check':function(){
this['isCheck']=!0x0;

},'clicked':function(){
this['allowClick']&&(null!=this['originAnchoredPositionY']?this['anchoredPositionY']+=0xa:null==this['originPositionY']&&(this['originPositionY']=this['pos']['y'],this['pos']['y']+=0xa),ig['soundHandler']['sfxPlayer']['play']('clickButton'),this['allowClick']=!0x1,this['isReleased']=!0x0,ig['input']['delayedKeyup']['click']=!0x0);

},'clicking':function(){

},'released':function(){

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-sound')['requires']('impact.entity','game.entities.buttons.button-origin')['defines'](function(){
EntityButtonSound=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/sound.png',0x4c,0x41),'size':{
'x':0x4c,'y':0x41
},'currentState':'on','init':function(_0x562e5a,_0x40dc73,_0x329a10){
this['text']=_0x329a10['text'];
this['id']=_0x329a10['id'];
this['parent'](_0x562e5a,_0x40dc73,_0x329a10);
this['addAnim']('off',0x1,[0x0]);
this['addAnim']('on',0x1,[0x1]);
this['toggle']=ig['game']['load']('sound');

},'update':function(){
this['parent']();
this['toggle']?(this['currentAnim']=this['anims']['on'],ig['soundHandler']['unmuteBGM'](),ig['game']['save']('sound',!0x0)):(this['currentAnim']=this['anims']['off'],ig['soundHandler']['muteBGM'](),ig['game']['save']('sound',!0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test')['requires']('impact.entity')['defines'](function(){
EntityTest=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x5dee13,_0xd04f91,_0x3e8409){
this['parent'](_0x5dee13,_0xd04f91,_0x3e8409);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x518e7b=ig['system']['context'];
_0x518e7b['fillStyle']=this['color']['getHex']();
_0x518e7b['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0xba2238,_0xa95775,_0x12fb90){
this['parent'](_0xba2238,_0xa95775,_0x12fb90);
ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3'](),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}));

},'ready':function(){
this['parent']();
console['log']('ready');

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
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0xa4d421){
console['log']('Start',_0xa4d421);
this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x33d8bc){
console['log']('Stop',_0x33d8bc);

}['bind'](this))['onComplete'](function(_0x28c6c6){
console['log']('Complete',_0x28c6c6);

}['bind'](this))['onPause'](function(_0x579fd2){
console['log']('Pause',_0x579fd2);
this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x34cb5c){
console['log']('Resume',_0x34cb5c);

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
var _0x3ba23d=null;
for(buttonKey in this['tweenControlButtons'])_0x3ba23d=this['tweenControlButtons'][buttonKey],_0x3ba23d['name']=buttonKey,_0x3ba23d['backgroundColor']=_0x3ba23d['color']['getStyle'](),_0x3ba23d['foregroundColor']=_0x3ba23d['color']['getInvertedColor']()['getStyle'](),_0x3ba23d['draw']=function(){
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
ig['module']('game.entities.items.list-items')['requires']('impact.entity','game.entities.buttons.id')['defines'](function(){
EntityListItems=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'index':0x0,'typeOfTrash':TypeOfTrash['Plastic'],'textOfTips_1':TextTips['text1'],'textOfTips_2':TextTips['text2'],'currentScale':0x1,'isPaused':!0x1,'velY':0xc8,'isKill':!0x1,'listItems':[new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_1.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_2.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_3.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_4.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_5.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_6.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_7.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_8.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_9.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_10.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_11.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_recycle_12.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_unrecycle_1.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_unrecycle_2.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_unrecycle_3.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_unrecycle_4.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_unrecycle_5.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_unrecycle_6.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_unrecycle_7.png',0x82,0x96),new ig['AnimationSheet']('media/graphics/sprites/items/items_unrecycle_8.png',0x82,0x96)],'size':{
'x':0x82,'y':0x96
},'zIndex':ItemZindex['zIndex'],'init':function(_0x4ca01d,_0x11b603,_0x43374a){
this['index']=_0x43374a['index'];
this['typeOfTrash']=_0x43374a['typeOfTrash'];
this['textOfTips_1']=_0x43374a['textTips1'];
this['textOfTips_2']=_0x43374a['textTips2'];
this['animSheet']=this['listItems'][this['index']];
this['parent'](_0x4ca01d,_0x11b603,_0x43374a);
this['maxVel']['x']=0x7d0;
this['maxVel']['y']=0x7d0;
this['addAnim']('idle',0x1,[0x0]);
this['vel']['y']=this['velY'];

},'update':function(){
this['parent']();
this['vel']['y']+=0x5;
this['isKill']&&(this['currentScale']-=0xa*ig['system']['tick'],this['setScale'](this['currentScale'],this['currentScale']),0.3>this['currentScale']&&this['kill']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background.background-one')['requires']('impact.entity')['defines'](function(){
EntityBackgroundOne=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background_1.png',0x3c0,0x3c0),'size':{
'x':0x3c0,'y':0x3c0
},'init':function(_0x5dbe2a,_0x90cff1,_0x518f21){
this['parent'](_0x5dbe2a,_0x90cff1,_0x518f21);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.trashbins.blood-bar')['requires']('impact.entity')['defines'](function(){
EntityBloodBar=ig['Entity']['extend']({
'imageFrame':new ig['Image']('media/graphics/sprites/trashbins/blood_frame.png'),'imageBar':new ig['Image']('media/graphics/sprites/trashbins/blood_bar.png'),'imageFrameSize':{
'x':0x78,'y':0x12
},'imageBarSize':{
'x':0x72,'y':0xc
},'pos':{
'x':0x0,'y':0x0
},'status':0x1,'die':!0x1,'scaleBar':null,'zIndex':0x1869f,'init':function(_0x1aa7d1,_0x2a09b4,_0x423d2e){
this['parent'](_0x1aa7d1,_0x2a09b4,_0x423d2e);

},'update':function(){

},'updatePos':function(_0x568dc5){
this['pos']['x']=_0x568dc5['pos']['x']+_0x568dc5['size']['x']/0x2-this['imageFrameSize']['x']/0x2;
this['pos']['y']=_0x568dc5['pos']['y']+0.75*_0x568dc5['size']['y'];

},'updateBloodBar':function(){
this['status']-=0.34;
0x0>=this['status']&&(this['die']=!0x0);

},'resetBloodBar':function(){
this['status']=0x1;
this['die']=!0x1;

},'draw':function(){
this['parent']();
this['imageFrame']['draw'](this['pos']['x'],this['pos']['y'],0x0,0x0,this['imageFrameSize']['x'],this['imageFrameSize']['y']);
this['imageBar']['draw'](this['pos']['x']+0x2,this['pos']['y']+0x3,0x0,0x0,this['imageBarSize']['x']*this['status'],this['imageBarSize']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.trashbins.trashbin')['requires']('impact.entity','game.entities.buttons.id','game.entities.trashbins.blood-bar')['defines'](function(){
EntityTrashBin=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'color':TrashBinID['Blue'],'type':TypeOfTrash['Glass'],'collected':null,'isPaused':!0x1,'isKill':!0x1,'textTrash_1':null,'textTrash_2':null,'showEffect':!0x1,'showEffectCompleted':!0x1,'speedEffectTrashbin':0.2,'maxAmplitude':0.5,'listTrashBin':[new ig['AnimationSheet']('media/graphics/sprites/trashbins/trashbin_blue.png',0xdc,0x118),new ig['AnimationSheet']('media/graphics/sprites/trashbins/trashbin_brown.png',0xdc,0x118),new ig['AnimationSheet']('media/graphics/sprites/trashbins/trashbin_green.png',0xdc,0x118),new ig['AnimationSheet']('media/graphics/sprites/trashbins/trashbin_orange.png',0xdc,0x118),new ig['AnimationSheet']('media/graphics/sprites/trashbins/trashbin_red.png',0xdc,0x118),new ig['AnimationSheet']('media/graphics/sprites/trashbins/trashbin_yellow.png',0xdc,0x118),new ig['AnimationSheet']('media/graphics/sprites/trashbins/trashbin_recycle.png',0xdc,0x118)],'size':{
'x':0xdc,'y':0x118
},'zIndex':TrashBinZindex['zIndex'],'init':function(_0x3e89cb,_0x1dbdfd,_0x25a0b0){
this['color']=_0x25a0b0['color'];
this['type']=_0x25a0b0['type'];
this['animSheet']=this['listTrashBin'][this['color']];
this['bloodBar']=ig['game']['spawnEntity'](EntityBloodBar,0x0,0x0,{

});
this['parent'](_0x3e89cb,_0x1dbdfd,_0x25a0b0);
this['addAnim']('idle',0x1,[0x0]);
this['maxVel']['x']=0x7d0;
this['maxVel']['y']=0x7d0;
this['reset']();

},'check':function(_0x3703d5){
!this['isPaused']&&_0x3703d5['pos']['x']+0.25*_0x3703d5['size']['x']>this['pos']['x']&&(_0x3703d5['pos']['x']+0.75*_0x3703d5['size']['x']<this['pos']['x']+this['size']['x']&&_0x3703d5['pos']['y']+_0x3703d5['size']['y']<this['pos']['y']+0x14)&&(_0x3703d5['zIndex']=this['zIndex']-0x1,ig['game']['sortEntitiesDeferred'](),this['type']===_0x3703d5['typeOfTrash']?(this['collected']=!0x0,_0x3703d5['isKill']=!0x0):(this['collected']=!0x1,this['showEffect']=!0x0,this['textTrash_1']=_0x3703d5['textTips1'],this['textTrash_2']=_0x3703d5['textTips2']));
this['showEffect']&&this['setScaleTween'](_0x3703d5,1.35,0x1,0x0);

},'update':function(){
this['parent']();
this['collected']=null;
this['showEffect']&&(this['currentAnim']['angle']+=this['speedEffectTrashbin'],Math['abs'](this['currentAnim']['angle'])>=this['maxAmplitude']&&(this['speedEffectTrashbin']=-this['speedEffectTrashbin'],0x0<this['speedEffectTrashbin']&&(this['maxAmplitude']*=0.92)),0.2>=this['maxAmplitude']&&this['reset']());
this['bloodBar']['updatePos'](this);

},'reset':function(){
this['showEffect']=!0x1;
this['currentAnim']['angle']=0x0;
this['maxAmplitude']=0.4;

},'setScaleTween':function(_0x497deb,_0x22c798,_0x23e447,_0x39cdfe){
_0x497deb['tween']({
'scale':{
'x':_0x22c798,'y':_0x22c798
}
},_0x23e447,{
'onUpdate':function(){
_0x497deb['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x497deb),'delay':_0x39cdfe,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'kill':function(){
this['parent']();
this['bloodBar']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.wrong')['requires']('impact.entity','game.entities.buttons.id')['defines'](function(){
EntityWrong=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/wrong.png',0x38,0x39),'size':{
'x':0x38,'y':0x39
},'zIndex':UiZindex['zIndex'],'init':function(_0x43094a,_0x29d425,_0x4d6fa5){
this['parent'](_0x43094a,_0x29d425,_0x4d6fa5);
this['addAnim']('idle',0x1,[0x1]);
this['addAnim']('wrong',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.panels.text-panel')['requires']('impact.entity')['defines'](function(){
EntityTextPanel=ig['Entity']['extend']({
'listAnimSheet':[new ig['AnimationSheet']('media/graphics/sprites/ui/good_job.png',0x153,0x7b),new ig['AnimationSheet']('media/graphics/sprites/ui/great.png',0x153,0x7b),new ig['AnimationSheet']('media/graphics/sprites/ui/not_bad.png',0x153,0x7b)],'size':{
'x':0x153,'y':0x7b
},'zIndex':0x270f,'init':function(_0x2a09f1,_0x18db7d,_0x4dd292){
this['animSheet']=this['listAnimSheet'][_0x4dd292['index']];
this['parent'](_0x2a09f1,_0x18db7d,_0x4dd292);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.panels.panel')['requires']('game.entities.text','game.entities.panels.text-panel','game.entities.buttons.id')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'listPanels':[new ig['AnimationSheet']('media/graphics/sprites/panels/panel_lose.png',0x153,0x7b),new ig['AnimationSheet']('media/graphics/sprites/panels/panel_recycle.png',0x93,0x42),new ig['AnimationSheet']('media/graphics/sprites/panels/panel_tips.png',0x1b4,0xad),new ig['AnimationSheet']('media/graphics/sprites/panels/panel_win.png',0x153,0x7b)],'size':{
'x':0x0,'y':0x0
},'zIndex':PanelZindex['zIndex'],'type':PanelID['RecyclingTips'],'init':function(_0x3e9274,_0x143a67,_0x5c0234){
this['type']=_0x5c0234['type'];
this['x']=_0x3e9274;
this['y']=_0x143a67;
this['chooseAnimation']();
this['parent'](_0x3e9274,_0x143a67,_0x5c0234);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();
this['type']==PanelID['RecyclingTips']?(this['text1']['pos']['x']=this['pos']['x']+this['size']['x']/0x2,this['text1']['pos']['y']=this['pos']['y']+this['size']['y']/0x8):this['type']==PanelID['GameOverContinue']?(this['text']['pos']['x']=this['pos']['x']+this['size']['x']/0x2,this['text']['pos']['y']=this['pos']['y']+this['size']['y']/0x6):this['type']==PanelID['GameOverFinal']?(this['text']['pos']['x']=this['pos']['x']+this['size']['x']/0x2,this['text']['pos']['y']=this['pos']['y']+0.5*this['size']['y']-this['text']['size']['y']/0x2):this['type']==PanelID['GoodJob']&&(this['text']['pos']['x']=this['pos']['x'],this['text']['pos']['y']=this['pos']['y']);

},'chooseAnimation':function(){
this['type']==PanelID['RecyclingTips']?(this['animSheet']=this['listPanels'][0x2],this['size']['x']=0x1b4,this['size']['y']=0xad,this['text1']=ig['game']['spawnEntity'](EntityText,this['x']+this['size']['x']/0x2,this['y']+this['size']['y']/3.5,{
'fontStyle':'montserratBlack','fontSize':0x23,'text':_STRINGS['Game']['RecyclingTips'],'zIndex':this['zIndex']+0x1
})):this['type']==PanelID['GameOverContinue']?(this['animSheet']=this['listPanels'][0x2],this['size']['x']=0x1b4,this['size']['y']=0xad,this['text']=ig['game']['spawnEntity'](EntityText,this['x']+this['size']['x']/0x2,this['y']+this['size']['y']/0x4,{
'fontStyle':'montserratBlack','fontSize':0x23,'text':_STRINGS['Game']['GameOver'],'zIndex':this['zIndex']+0x1
})):this['type']==PanelID['GameOverFinal']?(this['animSheet']=this['listPanels'][0x0],this['size']['x']=0x153,this['size']['y']=0x7b,this['text']=ig['game']['spawnEntity'](EntityText,this['x']+this['size']['x']/0x2,this['y']+this['size']['y']/0x4,{
'fontStyle':'montserratBlack','fontSize':0x28,'text':_STRINGS['Game']['GameOver'],'zIndex':this['zIndex']+0x1,'fontColor':'#000'
})):this['type']==PanelID['GoodJob']?(this['animSheet']=this['listPanels'][0x3],this['size']['x']=0x153,this['size']['y']=0x7b,Math['random'](),this['text']=ig['game']['spawnEntity'](EntityTextPanel,this['x']+this['size']['x'],this['y'],{
'index':0x0,'zIndex':this['zIndex']+0x1
})):this['type']==PanelID['Score']&&(this['animSheet']=this['listPanels'][0x1],this['size']['x']=0x93,this['size']['y']=0x42);
ig['game']['sortEntitiesDeferred']();

},'kill':function(){
this['type']==PanelID['RecyclingTips']?this['text1']&&this['text1']['kill']():this['type']==PanelID['GameOverContinue']&&this['text']['kill']();
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popups.popup')['requires']('impact.entity','game.entities.panels.panel','game.entities.buttons.button-origin','game.entities.buttons.id')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'listEntities':[],'curentHeight':0x7d0,'heightRemain':0x3e8,'heightSub':0x14,'isMoveDown':!0x0,'allowCalc':!0x0,'animationCompleted':!0x1,'widScreen':0x0,'heiScreen':0x0,'isBounce':!0x0,'init':function(_0x4d58cb,_0x171e61,_0x2779b0){
this['parent'](_0x4d58cb,_0x171e61,_0x2779b0);
this['widScreen']=ig['system']['width'];
this['heiScreen']=ig['system']['height'];

},'spawnEntity':function(_0x5b8ad7,_0x425ae5,_0x4bf074,_0x84064a){
_0x5b8ad7=ig['game']['spawnEntity'](_0x5b8ad7,this['pos']['x']+_0x425ae5,-0x1f4+_0x4bf074,_0x84064a);
this['listEntities']['push'](_0x5b8ad7);
return _0x5b8ad7;

},'kill':function(){
if(this['listEntities'])for(var _0x1042d0=this['listEntities']['length']-0x1;
0x0<=_0x1042d0;
_0x1042d0--)this['listEntities']['pop']()['kill']();
this['listEntities']=null;
this['parent']();

},'update':function(){
if(!0x0==this['allowCalc'])if(0x14<this['heightRemain']){
this['curentHeight']-=this['heightSub'];
if(0x0>=this['curentHeight']&&!0x0==this['isMoveDown'])if(this['isBounce'])this['heightSub']=-this['heightSub'],this['isMoveDown']=!0x1;
else{
this['curentHeight']=0x0;
this['animationCompleted']=!0x0;
this['allowCalc']=!0x1;
return;

}!this['isMoveDown']&&this['curentHeight']>=0.25*this['heightRemain']&&(this['heightSub']=-this['heightSub'],this['heightSub']*=0.9,this['isMoveDown']=!0x0,this['heightRemain']*=0.15);

}else this['curentHeight']=0x0,this['animationCompleted']=!0x0,this['allowCalc']=!0x1;

},'show':function(){
for(var _0x21c1e5=0x0;
_0x21c1e5<this['listEntities']['length'];
_0x21c1e5++);

},'hide':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.star')['requires']('impact.entity')['defines'](function(){
EntityStar=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ui/star.png',0x24,0x21),'size':{
'x':0x24,'y':0x21
},'zIndex':0xf423f,'centeredScale':!0x0,'init':function(_0x462cd0,_0x5e6514,_0xde05b5){
this['parent'](_0x462cd0,_0x5e6514,_0xde05b5);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popups.result-popup')['requires']('impact.entity','game.entities.popups.popup','game.entities.text','game.entities.star','plugins.handlers.size-handler','plugins.tween','plugins.tweens-handler')['defines'](function(){
EntityResultPopup=EntityPopup['extend']({
'finalScore':0x0,'scoreGood':0x14,'sizeOfBorderText':0x19,'bg':new ig['Image']('media/graphics/sprites/background_3.png'),'sizeBg':{
'x':0x3c0,'y':0x3c0
},'originPoint1':{
'x':0x0,'y':0x0
},'originPoint2':{
'x':0x0,'y':0x0
},'originPoint3':{
'x':0x0,'y':0x0
},'originPoint4':{
'x':0x0,'y':0x0
},'originPoint5':{
'x':0x0,'y':0x0
},'showStar':!0x1,'init':function(_0xf82fab,_0x353a8b,_0x489fa4){
this['finalScore']=_0x489fa4['finalScore'];
this['parent'](_0xf82fab,_0x353a8b,_0x489fa4);
this['isBounce']=!0x1;
this['finalScore']<=this['scoreGood']?_0xf82fab=PanelID['GameOverFinal']:(_0xf82fab=PanelID['GoodJob'],this['showStar']=!0x0);
this['gameOver']=this['spawnEntity'](EntityPanel,0x0,0x0,{
'type':_0xf82fab
});
this['replay']=this['spawnEntity'](EntityButtonOrigin,0x0,0x0,{
'text':_STRINGS['Game']['Replay'],'id':ButtonID['Replay']
});
this['backHome']=this['spawnEntity'](EntityButtonOrigin,0x0,0x0,{
'text':_STRINGS['Game']['BackHome'],'id':ButtonID['BackHome']
});
this['score']=this['spawnEntity'](EntityTextBorder,0x0,0x0,{
'fontStyle':'montserratBlack','fontSize':0xfa,'text':this['finalScore'],'fontColor':'#fff','borderColor':'#000','borderSize':this['sizeOfBorderText']
});
this['recyclablesCollected']=this['spawnEntity'](EntityText,0x0,0x0,{
'fontStyle':'montserratBlack','fontSize':0x28,'text':_STRINGS['Game']['RecyclablesCollected'],'fontColor':'#000'
});
this['gameOver']['setAnchoredPosition'](-this['gameOver']['size']['x']/0x2,-0x320,'center-top');
this['replay']['setAnchoredPosition'](-this['replay']['size']['x']/0x2,3.5*-this['replay']['size']['y']-0x384,'center-bottom');
this['backHome']['setAnchoredPosition'](-this['backHome']['size']['x']/0x2,2.3*-this['replay']['size']['y']-0x384,'center-bottom');
this['score']['setAnchoredPosition'](0x0,-0x384,'center-middle');
this['recyclablesCollected']['setAnchoredPosition'](0x0,-0x320,'center-middle');
this['originPoint1']['y']=ig['responsive']['toAnchor'](0x0,0x0,'center-top')['y']+0x64;
this['originPoint2']['y']=ig['responsive']['toAnchor'](0x0,0x0,'center-top')['y']-3.5*this['replay']['size']['y'];
this['originPoint3']['y']=ig['responsive']['toAnchor'](0x0,0x0,'center-top')['y']-2.3*this['replay']['size']['y'];
this['originPoint4']['y']=ig['responsive']['toAnchor'](0x0,0x0,'center-top')['y'];
this['originPoint5']['y']=ig['responsive']['toAnchor'](0x0,0x0,'center-top')['y']+0x64;

},'update':function(){
this['parent']();
!0x0==this['allowCalc']&&(this['gameOver']['anchoredPositionY']=this['originPoint1']['y']-this['curentHeight'],this['replay']['anchoredPositionY']=this['originPoint2']['y']-this['curentHeight'],this['backHome']['anchoredPositionY']=this['originPoint3']['y']-this['curentHeight'],this['score']['anchoredPositionY']=this['originPoint4']['y']-this['curentHeight'],this['recyclablesCollected']['anchoredPositionY']=this['originPoint5']['y']-this['curentHeight']);
if(!0x0==this['animationCompleted']&&(this['animationCompleted']=!0x1,this['replay']['originAnchoredPositionY']=this['replay']['anchoredPositionY'],this['backHome']['originAnchoredPositionY']=this['backHome']['anchoredPositionY'],this['showStar'])){
var _0x443cba=this['score']['pos']['x'],_0x4afaa1=this['score']['pos']['y'],_0x356afe=this['spawnEntity'](EntityStar,_0x443cba-0x32,_0x4afaa1+0xfa,{

}),_0x17d201=this['spawnEntity'](EntityStar,_0x443cba-0x96-0x32,_0x4afaa1+0x12c,{

}),_0x931496=this['spawnEntity'](EntityStar,_0x443cba-0xc8-0x32,_0x4afaa1+0x190,{

}),_0xbd53b5=this['spawnEntity'](EntityStar,_0x443cba-0xfa-0x32,_0x4afaa1+0x1d6,{

}),_0x294a66=this['spawnEntity'](EntityStar,_0x443cba+0x82-0x32,_0x4afaa1+0x12c,{

}),_0x5e4a4f=this['spawnEntity'](EntityStar,_0x443cba+0x6e-0x32,_0x4afaa1+0x168,{

}),_0x443cba=this['spawnEntity'](EntityStar,_0x443cba+0xc8-0x32,_0x4afaa1+0x1ea,{

});
_0x356afe['setAnchoredPosition'](this['score']['anchoredPositionX'],this['score']['anchoredPositionY']+0xfa,'center-top');
_0x17d201['setAnchoredPosition'](this['score']['anchoredPositionX']-0xe6,this['score']['anchoredPositionY']+0x12c,'center-top');
_0x931496['setAnchoredPosition'](this['score']['anchoredPositionX']-0xc8,this['score']['anchoredPositionY']+0x190,'center-top');
_0xbd53b5['setAnchoredPosition'](this['score']['anchoredPositionX']-0xfa,this['score']['anchoredPositionY']+0x1d6,'center-top');
_0x294a66['setAnchoredPosition'](this['score']['anchoredPositionX']+0x82,this['score']['anchoredPositionY']+0x12c,'center-top');
_0x5e4a4f['setAnchoredPosition'](this['score']['anchoredPositionX']+0xfa,this['score']['anchoredPositionY']+0x168,'center-top');
_0x443cba['setAnchoredPosition'](this['score']['anchoredPositionX']+0xc8,this['score']['anchoredPositionY']+0x1ea,'center-top');
_0x356afe['setScale'](0.01,0.01);
_0x17d201['setScale'](0.01,0.01);
_0x931496['setScale'](0.01,0.01);
_0xbd53b5['setScale'](0.01,0.01);
_0x294a66['setScale'](0.01,0.01);
_0x5e4a4f['setScale'](0.01,0.01);
_0x443cba['setScale'](0.01,0.01);
this['setScaleTween'](_0x356afe,0x1,1.7,0x0);
this['setScaleTween'](_0x17d201,1.5,1.7,0x0);
this['setScaleTween'](_0x931496,0.5,1.7,0x0);
this['setScaleTween'](_0xbd53b5,0x1,1.7,0x0);
this['setScaleTween'](_0x294a66,1.3,1.7,0x0);
this['setScaleTween'](_0x5e4a4f,0x1,1.7,0x0);
this['setScaleTween'](_0x443cba,0x2,1.7,0x0);
ig['soundHandler']['sfxPlayer']['play']('star');

}
},'setScaleTween':function(_0x59216a,_0x1f623c,_0x18da8f,_0x2808e4){
_0x59216a['tween']({
'scale':{
'x':_0x1f623c,'y':_0x1f623c
}
},_0x18da8f,{
'onUpdate':function(){
_0x59216a['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x59216a),'delay':_0x2808e4,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'draw':function(){
this['parent']();
var _0x31dc19=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['scaleX']=ig['system']['width']/this['sizeBg']['x'];
this['scaleY']=ig['system']['height']/this['sizeBg']['y'];
var _0x3c9ca1=this['scaleX']>this['scaleY']?this['scaleX']:this['scaleY'];
ig['responsive']['drawScaledImage'](this['bg'],_0x31dc19['x'],_0x31dc19['y']-this['curentHeight'],_0x3c9ca1,_0x3c9ca1,0.5,0.5);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.continue-playing')['requires']('game.entities.buttons.button-origin')['defines'](function(){
EntityButtonContinuePlaying=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/btn-ad.png',0xc3,0x4a),'size':{
'x':0xc3,'y':0x4a
},'init':function(_0x143894,_0x14a6b3,_0x59c162){
this['parent'](_0x143894,_0x14a6b3,_0x59c162);
this['toggle']=!0x1;
this['id']=ButtonID['ContinuePlaying'];
this['originAnchoredPositionY']=null;
this['text1']=ig['game']['spawnEntity'](EntityText,_0x143894+0.7*this['size']['x'],_0x14a6b3+0.01*this['size']['y'],{
'fontStyle':'montserratBlack','fontSize':0x14,'text':_STRINGS['Game']['Continue'],'fontColor':'#000'
});
this['text2']=ig['game']['spawnEntity'](EntityText,_0x143894+0.68*this['size']['x'],_0x14a6b3+0.32*this['size']['y'],{
'fontStyle':'montserratBlack','fontSize':0x14,'text':_STRINGS['Game']['Playing'],'fontColor':'#000'
});

},'kill':function(){
this['parent']();
this['text1']['kill']();
this['text2']['kill']();

},'update':function(){
this['parent']();
this['text1']['pos']['x']=this['pos']['x']+0.7*this['size']['x'];
this['text1']['pos']['y']=this['pos']['y']+0.01*this['size']['y'];
this['text2']['pos']['x']=this['pos']['x']+0.68*this['size']['x'];
this['text2']['pos']['y']=this['pos']['y']+0.32*this['size']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popups.pause-popup')['requires']('impact.entity','game.entities.popups.popup','game.entities.buttons.continue-playing')['defines'](function(){
EntityPausePopup=EntityPopup['extend']({
'originPoint1':{
'x':0x0,'y':0x0
},'originPoint2':{
'x':0x0,'y':0x0
},'init':function(_0x1bf37e,_0x7db452,_0x255476){
this['parent'](_0x1bf37e,_0x7db452,_0x255476);
this['gameOver']=this['spawnEntity'](EntityPanel,0x0,0x0,{
'type':PanelID['GameOverContinue']
});
this['continue']=ig['game']['spawnEntity'](EntityButtonContinuePlaying,this['x']+0.5*this['size']['x'],this['y']+0x5f,{

});
this['gameOver']['pos']['x']=this['widScreen']/0x2-this['gameOver']['size']['x']/0x2;
this['gameOver']['pos']['y']=-0x320;
this['continue']['pos']['x']=this['widScreen']/0x2-this['continue']['size']['x']/0x2;
this['continue']['pos']['y']=-0x2d0;
this['originPoint1']['y']=0x64;
this['originPoint2']['y']=0xb4;

},'update':function(){
this['parent']();
!0x0==this['allowCalc']&&(this['gameOver']['pos']['y']=this['originPoint1']['y']-this['curentHeight'],this['continue']['pos']['y']=this['originPoint2']['y']-this['curentHeight']);
!0x0==this['animationCompleted']&&(this['animationCompleted']=!0x1);

},'kill':function(){
this['parent']();
this['continue']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.popups.tips-popup')['requires']('impact.entity','game.entities.popups.popup','game.entities.buttons.continue-playing')['defines'](function(){
EntityTipsPopup=EntityPopup['extend']({
'originPoint1':{
'x':0x0,'y':0x0
},'originPoint2':{
'x':0x0,'y':0x0
},'originPoint3':{
'x':0x0,'y':0x0
},'timeShow':0x2,'countTime':0x0,'textTips1':_STRINGS['Game']['tip1_1'],'textTips2':_STRINGS['Game']['tip1_2'],'isFading':!0x0,'init':function(_0x367ca9,_0x1c626d,_0x2fdc1d){
this['textTips1']=_0x2fdc1d['text_1'];
this['textTips2']=_0x2fdc1d['text_2'];
this['parent'](_0x367ca9,_0x1c626d,_0x2fdc1d);
this['isBounce']=!0x1;
this['tips']=this['spawnEntity'](EntityPanel,0x0,0x0,{
'type':PanelID['RecyclingTips']
});
this['text1']=this['spawnEntity'](EntityText,ig['system']['width']/0x2,0x0,{
'fontStyle':'montserratBlack','fontSize':0x16,'text':this['textTips1'],'zIndex':this['tips']['zIndex']+0x1
});
this['text2']=this['spawnEntity'](EntityText,ig['system']['width']/0x2,0x0,{
'fontStyle':'montserratBlack','fontSize':0x16,'text':this['textTips2'],'zIndex':this['tips']['zIndex']+0x1
});
this['tips']['setAnchoredPosition'](-this['tips']['size']['x']/0x2,-0x302,'center-top');
this['originPoint1']['y']=ig['responsive']['toAnchor'](0x0,0x0,'center-top')['y']+0x82;

},'update':function(){
this['parent']();
!0x0==this['allowCalc']&&(this['tips']['anchoredPositionY']=this['originPoint1']['y']-this['curentHeight']);
!0x0==this['animationCompleted']&&ig['input']['state']('click')&&ig['game']['GameController']&&(ig['game']['GameController']['fadingTheItems'](),ig['game']['GameController']['resetBloodBar']());
''==this['text1']&&''!=this['text2']?(this['text2']['pos']['x']=this['tips']['pos']['x']+this['tips']['size']['x']/0x2,this['text2']['pos']['y']=this['tips']['pos']['y']+this['tips']['size']['y']/0x2):''!=this['text1']&&''==this['text2']?(this['text1']['pos']['x']=this['tips']['pos']['x']+this['tips']['size']['x']/0x2,this['text1']['pos']['y']=this['tips']['pos']['y']+this['tips']['size']['y']/0x2):(this['text1']['pos']['x']=this['tips']['pos']['x']+this['tips']['size']['x']/0x2,this['text1']['pos']['y']=this['tips']['pos']['y']+this['tips']['size']['y']/2.5,this['text2']['pos']['x']=this['tips']['pos']['x']+this['tips']['size']['x']/0x2,this['text2']['pos']['y']=this['tips']['pos']['y']+this['tips']['size']['y']/1.8);

},'kill':function(){
this['parent']();
this['text1']['kill']();
this['text2']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background.menu-bg')['requires']('impact.entity')['defines'](function(){
EntityMenuBg=ig['Entity']['extend']({
'listBg':[new ig['Image']('media/graphics/sprites/background_1.png'),new ig['Image']('media/graphics/sprites/background_2.png'),new ig['Image']('media/graphics/sprites/background_3.png')],'size':{
'x':0x3c0,'y':0x3c0
},'index':0x0,'scaleX':0x0,'scaleY':0x0,'init':function(_0x5be675,_0x1e79af,_0xd6009b){
this['index']=_0xd6009b['index'];
this['parent'](_0x5be675,_0x1e79af,_0xd6009b);

},'draw':function(){
var _0x4bbfc9=ig['responsive']['toAnchor'](0x0,0x0,'middle-center');
this['scaleX']=ig['system']['width']/this['size']['x'];
this['scaleY']=ig['system']['height']/this['size']['y'];
var _0x1cd0bc=this['scaleX']>this['scaleY']?this['scaleX']:this['scaleY'];
ig['responsive']['drawScaledImage'](this['listBg'][this['index']],_0x4bbfc9['x'],_0x4bbfc9['y'],_0x1cd0bc,_0x1cd0bc,0.5,0.5);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.misses.miss')['requires']('impact.entity')['defines'](function(){
EntityMiss=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/items/miss.png',0xbc,0x4d),'size':{
'x':0xbc,'y':0x4d
},'zIndex':0xf423f,'init':function(_0x4805e8,_0x34b84b,_0x47632f){
this['parent'](_0x4805e8,_0x34b84b,_0x47632f);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.items.list-items','game.entities.background.background-one','game.entities.trashbins.trashbin','game.entities.ui.wrong','game.entities.buttons.button-sound','game.entities.panels.panel','game.entities.buttons.id','game.entities.popups.result-popup','game.entities.popups.pause-popup','game.entities.popups.tips-popup','game.entities.background.menu-bg','game.entities.misses.miss')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'numberItem':0x14,'numberTrashBin':0x6,'numberWrong':0x3,'life':0x3,'randomPos':{
'x':0x0,'y':0x0
},'randomItem':0x0,'listItemSpawns':[],'listItemWrongs':[],'timeSpawnItem':0.7,'timeCount':0x1,'pointer':null,'typeOfTrash':TypeOfTrash['Plastic'],'score':0x0,'oneTimeAddScore':!0x0,'oneTimeSubLife':!0x0,'showTrashBinCompleted':!0x1,'limit':0x96,'originVelY':0xc8,'indexIncVel':0x1,'limitIndexIncVel':0x1,'isPaused':!0x1,'isShowOverGamePopup':!0x1,'init':function(_0x10a65f,_0x426bdd,_0x5ba93a){
this['parent'](_0x10a65f,_0x426bdd,_0x5ba93a);
ig['game']['GameController']=this;
this['life']=this['numberWrong'];
this['timeCount']=this['timeSpawnItem'];
this['menubg']=ig['game']['spawnEntity'](EntityMenuBg,0x0,0x0,{
'index':0x1
});
this['scorePanel']=ig['game']['spawnEntity'](EntityPanel,0xa,0xf,{
'type':PanelID['Score']
});
this['sound']=ig['game']['spawnEntity'](EntityButtonSound,ig['system']['width']-0xf,0xf,{
'text':'','id':ButtonID['Sound']
});
this['scoreText']=ig['game']['spawnEntity'](EntityText,0x0,0x0,{
'fontStyle':'montserratBlack','fontSize':0x23,'text':this['score'],'zIndex':this['scorePanel']['zIndex']+0x1
});
this['spawnEntityWrong']();
this['randomTrashBin']();
this['scorePanel']['pos']['x']=0xa;
this['scorePanel']['pos']['y']=0xf;
this['scoreText']['pos']['x']=0x69;
this['scoreText']['pos']['y']=0x1e;
this['sound']['pos']['x']=ig['system']['width']-0x5f;
this['sound']['pos']['y']=0xf;
this['scorePanel']['zIndex']=this['sound']['zIndex']=0xc8;
this['scoreText']['zIndex']=this['scorePanel']['zIndex']+0x1;
for(_0x10a65f=0x0;
_0x10a65f<this['listItemWrongs']['length'];
_0x10a65f++)this['listItemWrongs'][_0x10a65f]['zIndex']=0xc8;
this['scorePanel']['setAnchoredPosition'](0xf,0xf,'top-left');
this['scoreText']['setAnchoredPosition'](0x73,0x1e,'top-left');
this['sound']['setAnchoredPosition'](-this['sound']['size']['x']-0xf,0xf,'top-right');
this['sound']['originAnchoredPositionY']=this['sound']['anchoredPositionY'];

},'spawnEntityWrong':function(){
for(var _0x543074=Math['floor'](this['numberWrong']/0x2),_0x1bbdce=0x0;
_0x1bbdce<this['numberWrong'];
_0x1bbdce++){
var _0x4cd189=ig['game']['spawnEntity'](EntityWrong,0x0,0x0);
_0x4cd189['setAnchoredPosition'](_0x4cd189['size']['x']*(_0x1bbdce-_0x543074)-_0x4cd189['size']['x']/0x2,0xf,'top-center');
this['listItemWrongs']['push'](_0x4cd189);

}
},'randomTrashBin':function(){
this['trashbin']=ig['game']['spawnEntity'](EntityTrashBin,0xc8,0x2b7,{
'color':TrashBinID['Recycle'],'type':TypeItems['Recycleable']
});
this['trashbin']['pos']['x']=ig['system']['width']/0x2;
this['trashbin']['pos']['y']=ig['system']['height']+0x2*this['trashbin']['size']['y'];

},'showTrashBin':function(){
var _0x5de324=ig['system']['height']-this['trashbin']['size']['y']+0xa;
this['resetPositionMouse']();
this['trashbin']['pos']['x']=ig['system']['width']/0x2-this['trashbin']['size']['x']/0x2;
this['trashbin']['pos']['y']<_0x5de324-this['limit']?(this['limit']=0x0,this['trashbin']['pos']['y']+=0xa,0x5>_0x5de324-this['trashbin']['pos']['y']&&(this['trashbin']['pos']['y']=_0x5de324,this['showTrashBinCompleted']=!0x0)):this['trashbin']['pos']['y']-=0x19;

},'update':function(){
this['parent']();
0x0>=this['life']&&(this['isPaused']=!0x0);
if(!this['isPaused']){
this['timeCount']+=ig['system']['tick'];
if(this['timeCount']>=this['timeSpawnItem']&&this['showTrashBinCompleted']){
this['timeCount']=0x0;
this['randomIndexItem']();
this['randomPositionItem']();
var _0x25ff1d,_0x3a42c2,_0x5974b4;
switch(this['randomItem']){
case 0x0:case 0x1:case 0x2:case 0x3:case 0x4:case 0x5:case 0x6:case 0x7:case 0x8:case 0x9:case 0xa:case 0xb:_0x25ff1d=TypeItems['Recycleable'];
_0x5974b4=_0x3a42c2='';
break;
case 0xc:_0x25ff1d=TypeItems['Unrecycleable'];
_0x3a42c2=TextTips['text1_1'];
_0x5974b4=TextTips['text1_2'];
break;
case 0xd:_0x25ff1d=TypeItems['Unrecycleable'];
_0x3a42c2=TextTips['text2_1'];
_0x5974b4=TextTips['text2_2'];
break;
case 0xe:_0x25ff1d=TypeItems['Unrecycleable'];
_0x3a42c2=TextTips['text3_1'];
_0x5974b4=TextTips['text3_2'];
break;
case 0xf:_0x25ff1d=TypeItems['Unrecycleable'];
_0x3a42c2=TextTips['text4_1'];
_0x5974b4=TextTips['text4_2'];
break;
case 0x10:_0x25ff1d=TypeItems['Unrecycleable'];
_0x3a42c2=TextTips['text5_1'];
_0x5974b4=TextTips['text5_2'];
break;
case 0x11:_0x25ff1d=TypeItems['Unrecycleable'];
_0x3a42c2=TextTips['text6_1'];
_0x5974b4=TextTips['text6_2'];
break;
case 0x12:_0x25ff1d=TypeItems['Unrecycleable'];
_0x3a42c2=TextTips['text7_1'];
_0x5974b4=TextTips['text7_2'];
break;
case 0x13:_0x25ff1d=TypeItems['Unrecycleable'],_0x3a42c2=TextTips['text8_1'],_0x5974b4=TextTips['text8_2'];

}_0x25ff1d=ig['game']['spawnEntity'](EntityListItems,this['randomPos']['x'],-0x64,{
'index':this['randomItem'],'typeOfTrash':_0x25ff1d,'textTips1':_0x3a42c2,'textTips2':_0x5974b4
});
this['indexIncVel']<this['limitIndexIncVel']&&(this['indexIncVel']+=0xa*ig['system']['tick']);
_0x25ff1d['vel']['y']=this['originVelY']*this['indexIncVel'];
this['listItemSpawns']['push'](_0x25ff1d);
ig['game']['sortEntitiesDeferred']();

}for(_0x25ff1d=0x0;
_0x25ff1d<this['listItemSpawns']['length'];
_0x25ff1d++)this['listItemSpawns'][_0x25ff1d]['pos']['y']>ig['system']['height']&&(this['checkMissItem'](this['listItemSpawns'][_0x25ff1d]),this['listItemSpawns'][_0x25ff1d]['kill'](),this['listItemSpawns']['splice'](_0x25ff1d,0x1));
this['showTrashBinCompleted']||this['showTrashBin']();
if((!ig['input']['state']('click')||ig['input']['state']('click'))&&this['showTrashBinCompleted'])null==this['pointer']&&(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]),this['trashbin']['pos']['x']=this['pointer']['pos']['x']-this['trashbin']['size']['x']/0x2;

}if(this['trashbin']['collected']){
if(this['oneTimeAddScore']){
this['oneTimeAddScore']=!0x1;
this['score']++;
this['scoreText']['text']=this['score'];
for(_0x25ff1d=0x0;
_0x25ff1d<this['listItemSpawns']['length'];
_0x25ff1d++)this['listItemSpawns'][_0x25ff1d]['isKill']&&this['listItemSpawns']['splice'](_0x25ff1d,0x1);
ig['soundHandler']['sfxPlayer']['play']('collectItem');

}
}else if(!0x1==this['trashbin']['collected']){
if(this['oneTimeSubLife']){
this['oneTimeSubLife']=!0x1;
ig['soundHandler']['sfxPlayer']['play']('failItem');
_0x25ff1d=this['numberWrong']-this['life'];
if(_0x25ff1d<this['numberWrong']-0x1){
this['listItemWrongs'][_0x25ff1d]['currentAnim']=this['listItemWrongs'][_0x25ff1d]['anims']['wrong'];
this['isPaused']=!0x0;
this['trashbin']['isPaused']=!0x0;
for(_0x25ff1d=0x0;
_0x25ff1d<this['listItemSpawns']['length'];
_0x25ff1d++)0x0<this['listItemSpawns'][_0x25ff1d]['maxVel']['y']&&(this['listItemSpawns'][_0x25ff1d]['maxVel']['y']-=0x7d0);
this['tipsPopup']=ig['game']['spawnEntity'](EntityTipsPopup,0x64,0x64,{
'text_1':this['trashbin']['textTrash_1'],'text_2':this['trashbin']['textTrash_2']
});

}else{
console['log']('END\x20GAME');
this['listItemWrongs'][_0x25ff1d]['currentAnim']=this['listItemWrongs'][_0x25ff1d]['anims']['wrong'];
for(_0x25ff1d=0x0;
_0x25ff1d<this['listItemSpawns']['length'];
_0x25ff1d++)0x0<this['listItemSpawns'][_0x25ff1d]['maxVel']['y']&&(this['listItemSpawns'][_0x25ff1d]['maxVel']['y']-=0x7d0);
this['tipsPopup']=ig['game']['spawnEntity'](EntityTipsPopup,0x64,0x64,{
'text_1':this['trashbin']['textTrash_1'],'text_2':this['trashbin']['textTrash_2']
});
this['isPaused']=!0x0;
this['trashbin']['isPaused']=!0x0;

}this['life']--;
this['oneTimeAddScore']=!0x0;

}
}else null==this['trashbin']['collected']&&(this['oneTimeSubLife']=this['oneTimeAddScore']=!0x0);

},'checkMissItem':function(_0x2faf82){
_0x2faf82['typeOfTrash']===this['trashbin']['type']&&(_0x2faf82=ig['game']['spawnEntity'](EntityMiss,_0x2faf82['pos']['x'],_0x2faf82['pos']['y']-0x64),_0x2faf82['setScale'](0.01,0.01),this['setScaleTween'](_0x2faf82,0x1,0.7,0x0),this['trashbin']['bloodBar']['updateBloodBar'](),this['trashbin']['bloodBar']['die']&&(ig['soundHandler']['sfxPlayer']['play']('failItem'),this['showTip']()));

},'showTip':function(){
var _0x4e7f97=this['numberWrong']-this['life'];
if(_0x4e7f97<this['numberWrong']-0x1){
this['listItemWrongs'][_0x4e7f97]['currentAnim']=this['listItemWrongs'][_0x4e7f97]['anims']['wrong'];
this['isPaused']=!0x0;
this['trashbin']['isPaused']=!0x0;
for(_0x4e7f97=0x0;
_0x4e7f97<this['listItemSpawns']['length'];
_0x4e7f97++)0x0<this['listItemSpawns'][_0x4e7f97]['maxVel']['y']&&(this['listItemSpawns'][_0x4e7f97]['maxVel']['y']-=0x7d0);
this['tipsPopup']=ig['game']['spawnEntity'](EntityTipsPopup,0x64,0x64,{
'text_1':_STRINGS['Game']['tip9_1'],'text_2':_STRINGS['Game']['tip9_2']
});

}else{
this['listItemWrongs'][_0x4e7f97]['currentAnim']=this['listItemWrongs'][_0x4e7f97]['anims']['wrong'];
for(_0x4e7f97=0x0;
_0x4e7f97<this['listItemSpawns']['length'];
_0x4e7f97++)0x0<this['listItemSpawns'][_0x4e7f97]['maxVel']['y']&&(this['listItemSpawns'][_0x4e7f97]['maxVel']['y']-=0x7d0);
this['tipsPopup']=ig['game']['spawnEntity'](EntityTipsPopup,0x64,0x64,{
'text_1':_STRINGS['Game']['tip9_1'],'text_2':_STRINGS['Game']['tip9_2']
});
this['isPaused']=!0x0;
this['trashbin']['isPaused']=!0x0;

}this['life']--;

},'resetBloodBar':function(){
this['trashbin']['bloodBar']['resetBloodBar']();

},'setScaleTween':function(_0x28ffb0,_0x25e68e,_0x5680ec,_0x1624f0){
_0x28ffb0['tween']({
'scale':{
'x':_0x25e68e,'y':_0x25e68e
}
},_0x5680ec,{
'onUpdate':function(){
_0x28ffb0['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x28ffb0),'onComplete':function(){
_0x28ffb0['kill']();

}['bind'](_0x28ffb0),'delay':_0x1624f0,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'fadingTheItems':function(){
if(this['tipsPopup']&&this['tipsPopup']['animationCompleted'])for(var _0x590d4b=0x0;
_0x590d4b<this['listItemSpawns']['length'];
_0x590d4b++)this['setFadeTween'](this['listItemSpawns'][_0x590d4b],0x0,0x3,0x0,this);

},'setFadeTween':function(_0x4c7d84,_0x2993fd,_0x13e65a,_0x52007d,_0x43f137){
_0x4c7d84['tween']({
'currentAnim':{
'alpha':_0x2993fd
}
},_0x13e65a,{
'onUpdate':function(){
_0x4c7d84['currentAnim']['alpha']<=_0x2993fd&&(_0x4c7d84['kill'](),_0x43f137['continuePlaying']());

}['bind'](_0x4c7d84),'delay':_0x52007d,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'continuePlaying':function(){
this['resetListItems']();
this['resetPositionMouse']();
this['indexIncVel']=0x1;
this['isPaused']=this['trashbin']['isPaused']=!0x1;
this['tipsPopup']&&this['tipsPopup']['kill']();
0x0>=this['life']&&!this['isShowOverGamePopup']&&(this['isShowOverGamePopup']=!0x0,this['gameOverPopup'](),this['isPaused']=!0x0);

},'resetListItems':function(){
for(;
0x0<this['listItemSpawns']['length'];
)this['listItemSpawns']['pop']()['kill']();

},'gameOverPopup':function(){
this['isPaused']=!0x0;
this['gameOver']&&this['gameOver']['kill']();
if(this['listItemWrongs'])for(var _0x38f07e=0x0;
_0x38f07e<this['numberWrong'];
_0x38f07e++)this['listItemWrongs']['pop']()['kill']();
this['listItemWrongs']=null;
this['trashbin']['kill']();
this['scorePanel']['kill']();
this['scoreText']['kill']();
ig['game']['spawnEntity'](EntityResultPopup,0x64,0x64,{
'finalScore':this['score']
});

},'randomPositionItem':function(){
var _0x205ed2,_0x143673;
ig['system']['width']>ig['system']['height']?(_0x143673=0.65*ig['system']['width'],_0x205ed2=ig['system']['width']/0x2-_0x143673/0x2,_0x143673=ig['system']['width']/0x2+_0x143673/0x2):(_0x205ed2=0x1e,_0x143673=ig['system']['width']-0x82);
this['randomPos']['x']=Math['random']()*(_0x143673-_0x205ed2+0x1)+_0x205ed2;

},'randomIndexItem':function(){
this['randomItem']=Math['floor'](Math['random']()*(this['numberItem']-0x1-0x0+0x1)+0x0);

},'resetPositionMouse':function(){
var _0x3f4af5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
ig['input']['mouse']['x']=ig['system']['width']*ig['system']['scale']*(_0x3f4af5/ ig['system']['realWidth'])/0x2;
ig['input']['mouse']['y']=0x0;

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-left')['requires']('game.entities.buttons.button-origin')['defines'](function(){
EntityButtonLeft=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/instructions/btt_arrow.png',0x3b,0x56),'size':{
'x':0x3b,'y':0x56
},'init':function(_0x2f8d76,_0x237174,_0x44585c){
this['parent'](_0x2f8d76,_0x237174,_0x44585c);
this['originScaleButton']=1.4;

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-right')['requires']('game.entities.buttons.button-origin')['defines'](function(){
EntityButtonRight=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/instructions/btt_arrow2.png',0x3b,0x56),'size':{
'x':0x3b,'y':0x56
},'init':function(_0x391db5,_0x276365,_0x383244){
this['parent'](_0x391db5,_0x276365,_0x383244);
this['originScaleButton']=1.4;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-return')['requires']('game.entities.buttons.button-origin')['defines'](function(){
EntityButtonReturn=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/instructions/btt_return.png',0x4d,0x40),'size':{
'x':0x4d,'y':0x40
},'init':function(_0x2b5d3d,_0x544220,_0x5924f0){
this['parent'](_0x2b5d3d,_0x544220,_0x5924f0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.dot')['requires']('impact.entity')['defines'](function(){
EntityDot=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/instructions/dot.png',0x20,0x1f),'size':{
'x':0x20,'y':0x1f
},'init':function(_0x285629,_0x12c159,_0x4f733a){
this['parent'](_0x285629,_0x12c159,_0x4f733a);
this['addAnim']('choose',0x1,[0x0]);
this['addAnim']('idle',0x1,[0x1]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.instructions.screen')['requires']('impact.entity','game.entities.buttons.button-left','game.entities.buttons.button-right','game.entities.buttons.button-sound','game.entities.buttons.button-return','game.entities.ui.dot','game.entities.text','game.entities.text-border','game.entities.background.background-one')['defines'](function(){
EntityScreen=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/sprites/background_3.png'),'numberDot':0x5,'listItemDots':[],'isSpawned':!0x0,'zIndex':0x270f,'isShow':!0x1,'speed':0xf,'limit':0x32,'temp':0x0,'widScreen':0x0,'heiScreen':0x0,'sizeOfBorderText':0xc,'tweenCompleted':!0x1,'init':function(_0x4ff4a0,_0x2123e1,_0x48eb21){
this['parent'](_0x4ff4a0,_0x2123e1,_0x48eb21);
this['returnBtn']=ig['game']['spawnEntity'](EntityButtonReturn,0xf,0xf,{
'text':'','id':ButtonID['Return']
});
this['sound']=ig['game']['spawnEntity'](EntityButtonSound,this['widScreen']-0x96,0xf,{
'text':'','id':ButtonID['Sound']
});
this['howToPlay']=ig['game']['spawnEntity'](EntityText,this['widScreen']/0x2,0x0,{
'fontStyle':'montserratBlack','fontSize':0x32,'text':_STRINGS['Game']['HowToPlay'],'fontColor':'#000'
});
this['spawnEntityDot']();
this['returnBtn']['pos']['x']=0xf;
this['returnBtn']['pos']['y']=0xf;
this['returnBtn']['toggle']=!0x1;
this['sound']['pos']['x']=this['heiScreen']-0x5f;
this['sound']['pos']['y']=0xf;
this['howToPlay']['pos']['x']=this['widScreen']/0x2-this['howToPlay']['size']['x']/0x2;
this['howToPlay']['pos']['y']=0x96;
this['returnBtn']['setAnchoredPosition'](0xf,0xf,'top-left');
this['sound']['setAnchoredPosition'](-0x5a,0xf,'top-right');
this['howToPlay']['setAnchoredPosition'](0x0,0x8c,'top-center');
this['returnBtn']['originAnchoredPositionY']=this['returnBtn']['anchoredPositionY'];
this['sound']['originAnchoredPositionY']=this['sound']['anchoredPositionY'];

},'moveLeft':function(){
this['isMoveLeft']=!0x0;
this['isMoveRight']=!0x1;

},'moveRight':function(){
this['isMoveLeft']=!0x1;
this['isMoveRight']=!0x0;

},'show':function(){
this['currentAnim']['alpha']=0x0;
this['setFadeTween'](this,0x1,2.5,0x0,0x1);

},'hide':function(){
this['currentAnim']['alpha']=0x1;
this['setFadeTween'](this,0x0,0x2,0x0,0x0);

},'setFadeTween':function(_0x3cb9ed,_0x2a5e49,_0x2374fb,_0x1f8d29,_0x5ac12a){
_0x3cb9ed['tween']({
'currentAnim':{
'alpha':_0x2a5e49
}
},_0x2374fb,{
'onCompleted':function(){
0x0==_0x5ac12a&&(this['tweenCompleted']=!0x0);

}['bind'](_0x3cb9ed),'delay':_0x1f8d29,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'update':function(){
this['parent']();
this['widScreen']=ig['system']['width'];
this['heiScreen']=ig['system']['height'];

},'draw':function(){
this['parent']();

},'kill':function(){
this['parent']();
this['returnBtn']['kill']();
this['sound']['kill']();
this['howToPlay']['kill']();
for(var _0x16bba6=0x0;
_0x16bba6<this['numberDot'];
_0x16bba6++)this['listItemDots']['pop']()['kill']();
this['listItemDots']=null;

},'spawnEntityDot':function(){
for(var _0x4c07c3=Math['floor'](this['numberDot']/0x2),_0x235e89=0x0;
_0x235e89<this['numberDot'];
_0x235e89++){
var _0x585637=ig['game']['spawnEntity'](EntityDot,0x64,0x64);
_0x585637['zIndex']=0xf423f;
var _0x23c0d3=_0x235e89-_0x4c07c3;
_0x585637['pos']['x']=this['widScreen']/0x2+(_0x585637['size']['x']*_0x23c0d3-_0x585637['size']['x']/0x2+0x1e*_0x23c0d3);
_0x585637['pos']['y']=this['heiScreen']+-0x37;
_0x585637['setAnchoredPosition'](_0x585637['size']['x']*_0x23c0d3-_0x585637['size']['x']/0x2+0x1e*_0x23c0d3,-0x37,'bottom');
this['listItemDots']['push'](_0x585637);

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.instructions.screen-one')['requires']('impact.entity','game.entities.instructions.screen')['defines'](function(){
EntityScreenOne=EntityScreen['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/instructions/instruction_1.png',0x147,0x153),'size':{
'x':0x147,'y':0x153
},'init':function(_0x47245f,_0x3df4cd,_0x516997){
this['parent'](_0x47245f,_0x3df4cd,_0x516997);
this['addAnim']('idle',0x1,[0x0]);
this['rightBtn']=ig['game']['spawnEntity'](EntityButtonRight,-0x2710,0x0,{
'text':'','id':ButtonID['Right']
});
this['moveTheBin']=ig['game']['spawnEntity'](EntityTextBorder,0x0,0x0,{
'fontStyle':'montserratBlack','fontSize':0x28,'text':_STRINGS['Game']['MoveTheBin'],'fontColor':'#fff','borderColor':'#000','borderSize':this['sizeOfBorderText']
});
this['rightBtn']['pos']['x']=this['widScreen']-0x5a;
this['rightBtn']['pos']['y']=this['heiScreen']/0x2;
this['rightBtn']['toggle']=!0x1;
this['moveTheBin']['pos']['x']=this['widScreen']/0x2;
this['moveTheBin']['pos']['y']=this['heiScreen']-0x78;
this['rightBtn']['setAnchoredPosition'](-0x3e8,-this['rightBtn']['size']['y']/0x2,'center');
this['moveTheBin']['setAnchoredPosition'](0x0,-0x78,'bottom');
this['rightBtn']['originAnchoredPositionY']=this['rightBtn']['anchoredPositionY'];
this['listItemDots'][0x0]['currentAnim']=this['listItemDots'][0x0]['anims']['choose'];
this['listItemDots'][0x1]['currentAnim']=this['listItemDots'][0x1]['anims']['idle'];
this['listItemDots'][0x2]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];
this['listItemDots'][0x3]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];
this['listItemDots'][0x4]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];

},'update':function(){
this['parent']();
var _0xd4193c=0x1e,_0xd4193c=ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?0x1e:0x1:0x1e;
this['rightBtn']['anchoredPositionX']=0xb9+(this['widScreen']/0x2-0xb9)*(_0xd4193c/0x64);

},'kill':function(){
this['parent']();
this['rightBtn']['kill']();
this['moveTheBin']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.instructions.screen-two')['requires']('impact.entity','game.entities.instructions.screen')['defines'](function(){
EntityScreenTwo=EntityScreen['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/instructions/instruction_2.png',0x124,0x256),'size':{
'x':0x124,'y':0x256
},'init':function(_0x503743,_0x573270,_0x10b6ee){
this['parent'](_0x503743,_0x573270,_0x10b6ee);
this['addAnim']('idle',0x1,[0x0]);
this['rightBtn']=ig['game']['spawnEntity'](EntityButtonRight,-0x2710,0x0,{
'text':'','id':ButtonID['Right']
});
this['leftBtn']=ig['game']['spawnEntity'](EntityButtonLeft,-0x2710,0x0,{
'text':'','id':ButtonID['Left']
});
this['collectTheRecyclables']=ig['game']['spawnEntity'](EntityTextBorder,0x0,0x0,{
'fontStyle':'montserratBlack','fontSize':0x28,'text':_STRINGS['Game']['CollectTheRecyclables'],'fontColor':'#fff','borderColor':'#000','borderSize':this['sizeOfBorderText']
});
this['rightBtn']['pos']['x']=this['widScreen']-0x5a;
this['rightBtn']['pos']['y']=this['heiScreen']/0x2;
this['leftBtn']['pos']['x']=0xf;
this['leftBtn']['pos']['y']=this['heiScreen']/0x2;
this['rightBtn']['toggle']=!0x1;
this['leftBtn']['toggle']=!0x1;
this['collectTheRecyclables']['pos']['x']=this['widScreen']/0x2;
this['collectTheRecyclables']['pos']['y']=this['heiScreen']-0x78;
this['rightBtn']['setAnchoredPosition'](-0x2710,-this['rightBtn']['size']['y']/0x2,'center');
this['leftBtn']['setAnchoredPosition'](-0x2710,-this['leftBtn']['size']['y']/0x2,'center');
this['collectTheRecyclables']['setAnchoredPosition'](0x0,-0x78,'bottom');
this['rightBtn']['originAnchoredPositionY']=this['rightBtn']['anchoredPositionY'];
this['leftBtn']['originAnchoredPositionY']=this['leftBtn']['anchoredPositionY'];
this['listItemDots'][0x0]['currentAnim']=this['listItemDots'][0x0]['anims']['idle'];
this['listItemDots'][0x1]['currentAnim']=this['listItemDots'][0x1]['anims']['choose'];
this['listItemDots'][0x2]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];
this['listItemDots'][0x3]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];
this['listItemDots'][0x4]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];

},'update':function(){
this['parent']();
var _0xc2b25b=0x1e,_0xc2b25b=ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?0x1e:0x1:0x1e;
this['rightBtn']['anchoredPositionX']=0xb9+(this['widScreen']/0x2-0xb9)*(_0xc2b25b/0x64);
this['leftBtn']['anchoredPositionX']=-this['rightBtn']['anchoredPositionX']-this['leftBtn']['size']['x'];

},'kill':function(){
this['parent']();
this['rightBtn']['kill']();
this['leftBtn']['kill']();
this['collectTheRecyclables']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.instructions.screen-three')['requires']('impact.entity','game.entities.instructions.screen')['defines'](function(){
EntityScreenThree=EntityScreen['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/instructions/instruction_3.png',0x172,0x25f),'size':{
'x':0x172,'y':0x25f
},'init':function(_0x678a81,_0x563aa3,_0x4174e1){
this['parent'](_0x678a81,_0x563aa3,_0x4174e1);
this['addAnim']('idle',0x1,[0x0]);
this['leftBtn']=ig['game']['spawnEntity'](EntityButtonLeft,-0x2710,0x0,{
'text':'','id':ButtonID['Left']
});
this['rightBtn']=ig['game']['spawnEntity'](EntityButtonRight,-0x2710,0x0,{
'text':'','id':ButtonID['Right']
});
this['avoidTheContaminators']=ig['game']['spawnEntity'](EntityTextBorder,0x0,0x0,{
'fontStyle':'montserratBlack','fontSize':0x28,'text':_STRINGS['Game']['AvoidTheContaminators'],'fontColor':'#fff','borderColor':'#000','borderSize':this['sizeOfBorderText']
});
this['leftBtn']['pos']['x']=0xf;
this['leftBtn']['pos']['y']=this['heiScreen']/0x2;
this['rightBtn']['pos']['x']=this['widScreen']-0x5a;
this['rightBtn']['pos']['y']=this['heiScreen']/0x2;
this['leftBtn']['toggle']=!0x1;
this['rightBtn']['toggle']=!0x1;
this['avoidTheContaminators']['pos']['x']=this['widScreen']/0x2;
this['avoidTheContaminators']['pos']['y']=this['heiScreen']-0x78;
this['rightBtn']['setAnchoredPosition'](-0x2710,-this['rightBtn']['size']['y']/0x2,'center');
this['leftBtn']['setAnchoredPosition'](-0x2710,-this['leftBtn']['size']['y']/0x2,'center');
this['avoidTheContaminators']['setAnchoredPosition'](0x0,-0x78,'bottom');
this['rightBtn']['originAnchoredPositionY']=this['rightBtn']['anchoredPositionY'];
this['leftBtn']['originAnchoredPositionY']=this['leftBtn']['anchoredPositionY'];
this['listItemDots'][0x0]['currentAnim']=this['listItemDots'][0x0]['anims']['idle'];
this['listItemDots'][0x1]['currentAnim']=this['listItemDots'][0x1]['anims']['idle'];
this['listItemDots'][0x2]['currentAnim']=this['listItemDots'][0x2]['anims']['choose'];
this['listItemDots'][0x3]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];
this['listItemDots'][0x4]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];

},'update':function(){
this['parent']();
var _0xde15b9=0xa,_0xde15b9=ig['ua']['mobile']?ig['system']['width']>ig['system']['height']?0x1e:0x1:0x1e;
this['rightBtn']['anchoredPositionX']=this['size']['x']/0x2+(this['widScreen']/0x2-this['size']['x']/0x2)*(_0xde15b9/0x64);
this['leftBtn']['anchoredPositionX']=-this['rightBtn']['anchoredPositionX']-this['leftBtn']['size']['x'];

},'kill':function(){
this['parent']();
this['leftBtn']['kill']();
this['rightBtn']['kill']();
this['avoidTheContaminators']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.instructions.screen-recycleable')['requires']('game.entities.instructions.screen','game.entities.items.list-items')['defines'](function(){
EntityScreenRecycleable=EntityScreen['extend']({
'numberItem':0xc,'listItems':[],'numberItemInRow':0x3,'space':0x0,'init':function(_0x479fc1,_0x2503b4,_0x5b689e){
this['parent'](_0x479fc1,_0x2503b4,_0x5b689e);
this['howToPlay']['kill']();
for(_0x479fc1=0x0;
_0x479fc1<this['numberItem'];
_0x479fc1++)_0x2503b4=ig['game']['spawnEntity'](EntityListItems,0x0,0x0,{
'index':_0x479fc1
}),_0x2503b4['maxVel']['y']=0x0,_0x2503b4['currentAnim']['alpha']=0x0,this['listItems']['push'](_0x2503b4);
this['leftBtn']=ig['game']['spawnEntity'](EntityButtonLeft,-0x2710,0x0,{
'text':'','id':ButtonID['Left']
});
this['rightBtn']=ig['game']['spawnEntity'](EntityButtonRight,-0x2710,0x0,{
'text':'','id':ButtonID['Right']
});
this['leftBtn']['pos']['x']=0xf;
this['leftBtn']['pos']['y']=this['heiScreen']/0x2;
this['rightBtn']['pos']['x']=this['widScreen']-0x5a;
this['rightBtn']['pos']['y']=this['heiScreen']/0x2;
this['leftBtn']['toggle']=!0x1;
this['rightBtn']['toggle']=!0x1;
this['text']=ig['game']['spawnEntity'](EntityTextBorder,this['widScreen']/0x2,this['heiScreen']-0x78,{
'fontStyle':'montserratBlack','fontSize':0x28,'text':_STRINGS['Game']['itemRecycleable'],'fontColor':'#fff','borderColor':'#000','borderSize':this['sizeOfBorderText']
});
this['rightBtn']['setAnchoredPosition'](-0x2710,-this['rightBtn']['size']['y']/0x2,'center');
this['leftBtn']['setAnchoredPosition'](-0x2710,-this['leftBtn']['size']['y']/0x2,'center');
this['text']['setAnchoredPosition'](0x0,-0x78,'bottom');
this['rightBtn']['originAnchoredPositionY']=this['rightBtn']['anchoredPositionY'];
this['leftBtn']['originAnchoredPositionY']=this['leftBtn']['anchoredPositionY'];
this['listItemDots'][0x0]['currentAnim']=this['listItemDots'][0x0]['anims']['idle'];
this['listItemDots'][0x1]['currentAnim']=this['listItemDots'][0x1]['anims']['idle'];
this['listItemDots'][0x2]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];
this['listItemDots'][0x3]['currentAnim']=this['listItemDots'][0x2]['anims']['choose'];
this['listItemDots'][0x4]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];

},'sortItems':function(){
this['space']=ig['system']['width']-(ig['system']['width']>ig['system']['height']?0.4:0.6)*ig['system']['width'];
index=(ig['system']['width']-this['space'])/this['numberItemInRow'];
var _0x5d1b21=0x64,_0x1a4444=(this['listItems']['length']-0x1)/this['numberItemInRow']+0x1,_0x49a035=(ig['system']['height']-_0x5d1b21-0x64)/_0x1a4444;
0x64<_0x49a035&&(_0x5d1b21=0x64+(_0x49a035-0x64),_0x49a035=(ig['system']['height']-_0x5d1b21-0x64)/_0x1a4444);
for(var _0x42127f=_0x1a4444=0x0;
_0x42127f<this['listItems']['length'];
_0x42127f++){
var _0xb7530b=_0x5d1b21+Math['floor'](_0x42127f/this['numberItemInRow'])*_0x49a035+(_0x49a035/0x2-this['listItems'][_0x42127f]['size']['y']/0x2);
this['listItems'][_0x42127f]['pos']['x']=this['space']/0x2+0xf+_0x1a4444*index+(index/0x2-this['listItems'][_0x42127f]['size']['x']/0x2);
this['listItems'][_0x42127f]['pos']['y']=_0xb7530b;
_0x1a4444++;
0x3==_0x1a4444&&(_0x1a4444=0x0);

}_0x5d1b21=0.99*(this['listItems'][this['numberItemInRow']-0x1]['pos']['x']+this['listItems'][this['numberItemInRow']-0x1]['size']['x']-ig['system']['width']/0x2);
ig['system']['width']>ig['system']['height']&&(_0x5d1b21=1.3*(_0x5d1b21/0.99));
this['rightBtn']['anchoredPositionX']=_0x5d1b21;
this['leftBtn']['anchoredPositionX']=-_0x5d1b21-this['leftBtn']['size']['x'];

},'update':function(){
this['sortItems']();
if(this['isShow']){
for(var _0x45223b=0x0;
_0x45223b<this['listItems']['length'];
_0x45223b++)this['listItems'][_0x45223b]['pos']['x']+=this['speed'];
this['temp']+=this['speed'];
Math['abs'](this['temp'])>=this['limit']&&(0x0>this['temp']&&(this['limit']*=0.6),this['speed']=-this['speed'],this['temp']=0x0);
0x14>=this['limit']&&(this['isShow']=!0x1);

}
},'show':function(){
for(var _0x3ca1b4=0x0;
_0x3ca1b4<this['listItems']['length'];
_0x3ca1b4++)this['setFadeTween'](this['listItems'][_0x3ca1b4],0x1,0x2,0x0);

},'hide':function(){
for(var _0x34859c=0x0;
_0x34859c<this['listItems']['length'];
_0x34859c++)this['listItems'][_0x34859c]['currentAnim']['alpha']=0x1,this['setFadeTween'](this['listItems'][_0x34859c],0x0,0x2,0x0);

},'kill':function(){
this['parent']();
this['leftBtn']['kill']();
for(this['rightBtn']['kill']();
0x0<this['listItems']['length'];
)this['listItems']['pop']()['kill']();
this['listItems']=null;
this['text']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.instructions.screen-non-recycleable')['requires']('game.entities.instructions.screen','game.entities.items.list-items')['defines'](function(){
EntityScreenNonRecycleable=EntityScreen['extend']({
'numberItem':0x8,'listItems':[],'numberItemInRow':0x3,'init':function(_0x11e7f5,_0x5304c0,_0x567ecd){
this['parent'](_0x11e7f5,_0x5304c0,_0x567ecd);
this['howToPlay']&&this['howToPlay']['kill']();
for(_0x11e7f5=0xc;
_0x11e7f5<0xc+this['numberItem'];
_0x11e7f5++)_0x5304c0=ig['game']['spawnEntity'](EntityListItems,0x0,0x0,{
'index':_0x11e7f5
}),_0x5304c0['maxVel']['y']=0x0,_0x5304c0['currentAnim']['alpha']=0x0,this['listItems']['push'](_0x5304c0);
this['leftBtn']=ig['game']['spawnEntity'](EntityButtonLeft,-0x2710,0x0,{
'text':'','id':ButtonID['Left']
});
this['leftBtn']['pos']['x']=0xf;
this['leftBtn']['pos']['y']=this['heiScreen']/0x2;
this['leftBtn']['toggle']=!0x1;
this['text']=ig['game']['spawnEntity'](EntityTextBorder,this['widScreen']/0x2,this['heiScreen']-0x78,{
'fontStyle':'montserratBlack','fontSize':0x25,'text':_STRINGS['Game']['itemNonRecycleable'],'fontColor':'#fff','borderColor':'#000','borderSize':this['sizeOfBorderText']
});
this['leftBtn']['setAnchoredPosition'](-0x2710,-this['leftBtn']['size']['y']/0x2,'center');
this['leftBtn']['originAnchoredPositionY']=this['leftBtn']['anchoredPositionY'];
this['text']['setAnchoredPosition'](0x0,-0x78,'bottom');
ig['game']['load']('showInstruction')&&(this['rightBtn']=ig['game']['spawnEntity'](EntityButtonRight,-0x2710,0x0,{
'text':'','id':ButtonID['Right']
}),this['rightBtn']['setAnchoredPosition'](-0x2710,-this['rightBtn']['size']['y']/0x2,'center'),this['rightBtn']['toggle']=!0x1,this['rightBtn']['originAnchoredPositionY']=this['rightBtn']['anchoredPositionY'],this['rightBtn']['id']=ButtonID['Play']);
this['listItemDots'][0x0]['currentAnim']=this['listItemDots'][0x0]['anims']['idle'];
this['listItemDots'][0x1]['currentAnim']=this['listItemDots'][0x1]['anims']['idle'];
this['listItemDots'][0x2]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];
this['listItemDots'][0x3]['currentAnim']=this['listItemDots'][0x2]['anims']['idle'];
this['listItemDots'][0x4]['currentAnim']=this['listItemDots'][0x2]['anims']['choose'];

},'sortItems':function(){
space=ig['system']['width']-(ig['system']['width']>ig['system']['height']?0.4:0.6)*ig['system']['width'];
index=(ig['system']['width']-space)/this['numberItemInRow'];
var _0x59af89=0x64,_0xe3a72a=(this['listItems']['length']-0x1)/this['numberItemInRow']+0x1,_0x1c15c9=(ig['system']['height']-_0x59af89-0x64)/_0xe3a72a;
0x12c<_0x1c15c9&&(_0x59af89=0x64+(_0x1c15c9-0x12c),_0x1c15c9=(ig['system']['height']-_0x59af89-0x64)/_0xe3a72a);
for(var _0x3242af=_0xe3a72a=0x0;
_0x3242af<this['listItems']['length'];
_0x3242af++){
var _0x5820f9=_0x59af89+Math['floor'](_0x3242af/this['numberItemInRow'])*_0x1c15c9+(_0x1c15c9/0x2-this['listItems'][_0x3242af]['size']['y']/0x2);
this['listItems'][_0x3242af]['pos']['x']=space/0x2+0xf+_0xe3a72a*index+(index/0x2-this['listItems'][_0x3242af]['size']['x']/0x2);
this['listItems'][_0x3242af]['pos']['y']=_0x5820f9;
_0xe3a72a++;
0x3==_0xe3a72a&&(_0xe3a72a=0x0);

}_0x59af89=0.99*(this['listItems'][this['numberItemInRow']-0x1]['pos']['x']+this['listItems'][this['numberItemInRow']-0x1]['size']['x']-ig['system']['width']/0x2);
ig['system']['width']>ig['system']['height']&&(_0x59af89=1.3*(_0x59af89/0.99));
this['rightBtn']&&(this['rightBtn']['anchoredPositionX']=_0x59af89);
this['leftBtn']['anchoredPositionX']=-_0x59af89-this['leftBtn']['size']['x'];

},'update':function(){
this['sortItems']();
if(this['isShow']){
for(var _0x1c5d28=0x0;
_0x1c5d28<this['listItems']['length'];
_0x1c5d28++)this['listItems'][_0x1c5d28]['pos']['x']+=this['speed'];
this['temp']+=this['speed'];
Math['abs'](this['temp'])>=this['limit']&&(0x0>this['temp']&&(this['limit']*=0.6),this['speed']=-this['speed'],this['temp']=0x0);
0x14>=this['limit']&&(this['isShow']=!0x1);

}
},'show':function(){
for(var _0x54c188=0x0;
_0x54c188<this['listItems']['length'];
_0x54c188++)this['setFadeTween'](this['listItems'][_0x54c188],0x1,0x2,0x0);

},'hide':function(){
for(var _0x596cd8=0x0;
_0x596cd8<this['listItems']['length'];
_0x596cd8++)this['listItems'][_0x596cd8]['currentAnim']['alpha']=0x1,this['setFadeTween'](this['listItems'][_0x596cd8],0x0,0x2,0x0);

},'kill':function(){
this['parent']();
this['leftBtn']['kill']();
for(this['rightBtn']&&this['rightBtn']['kill']();
0x0<this['listItems']['length'];
)this['listItems']['pop']()['kill']();
this['listItems']=null;
this['text']['kill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.instructions-controller')['requires']('impact.entity','game.entities.instructions.screen','game.entities.instructions.screen-one','game.entities.instructions.screen-two','game.entities.instructions.screen-three','game.entities.instructions.screen-recycleable','game.entities.instructions.screen-non-recycleable','game.entities.background.menu-bg')['defines'](function(){
EntityInstructionsController=ig['Entity']['extend']({
'currentScreen':'one','screen':['one','two','three'],'widScreen':0x0,'heiScreen':0x0,'init':function(_0x1fb788,_0x396b40,_0x5a4669){
this['parent'](_0x1fb788,_0x396b40,_0x5a4669);
ig['game']['instructionsController']=this;
ig['game']['MenuController']=null;
ig['game']['GameController']=null;
this['widScreen']=ig['system']['width'];
this['heiScreen']=ig['system']['height'];
this['menubg']=ig['game']['spawnEntity'](EntityMenuBg,0x0,0x0,{
'index':0x2
});
this['screenOne']=ig['game']['spawnEntity'](EntityScreenOne,0x6e,0x6e,{

});
this['screenOne']['setAnchoredPosition'](-this['screenOne']['size']['x']/0x2,-this['screenOne']['size']['y']/0x2,'center-middle');
this['screenOne']['show']();

},'update':function(){
this['parent']();
0x1<ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();

},'next':function(){
'one'==this['currentScreen']?(this['screenOne']['kill'](),this['screenTwo']=ig['game']['spawnEntity'](EntityScreenTwo,0x6e,0x6e,{

}),this['screenTwo']['setAnchoredPosition'](-this['screenTwo']['size']['x']/0x2,-this['screenTwo']['size']['y']/0x2,'center-middle'),this['screenTwo']['show'](),this['currentScreen']='two'):'two'==this['currentScreen']?(this['screenTwo']['kill'](),this['screenThree']=ig['game']['spawnEntity'](EntityScreenThree,0x6e,0x6e,{

}),this['screenThree']['setAnchoredPosition'](-this['screenThree']['size']['x']/0x2,-this['screenThree']['size']['y']/0x2,'center-middle'),this['screenThree']['show'](),this['currentScreen']='three'):'three'==this['currentScreen']?(this['screenThree']['kill'](),this['screenFour']=ig['game']['spawnEntity'](EntityScreenRecycleable,0x0,0x0,{

}),this['screenFour']['setAnchoredPosition'](-this['screenFour']['size']['x']/0x2,-this['screenFour']['size']['y']/0x2,'center-middle'),this['screenFour']['pos']['x']=this['widScreen']/0x2-this['screenThree']['size']['x']/0x2,this['screenFour']['pos']['y']=this['heiScreen']/0x2-this['screenThree']['size']['y']/0x2,this['screenFour']['show'](),this['currentScreen']='four'):'four'==this['currentScreen']&&(this['screenFour']['kill'](),this['screenFive']=ig['game']['spawnEntity'](EntityScreenNonRecycleable,0x0,0x0,{

}),this['screenFive']['setAnchoredPosition'](-this['screenFive']['size']['x']/0x2,-this['screenFive']['size']['y']/0x2,'center-middle'),this['screenFive']['show'](),this['currentScreen']='five');

},'before':function(){
'five'==this['currentScreen']?(this['screenFive']['kill'](),this['screenFour']=ig['game']['spawnEntity'](EntityScreenRecycleable,0x6e,0x6e,{

}),this['screenFour']['setAnchoredPosition'](-this['screenFour']['size']['x']/0x2,-this['screenFour']['size']['y']/0x2,'center-middle'),this['screenFour']['show'](),this['currentScreen']='four'):'four'==this['currentScreen']?(this['screenFour']['kill'](),this['screenThree']=ig['game']['spawnEntity'](EntityScreenThree,0x6e,0x6e,{

}),this['screenThree']['setAnchoredPosition'](-this['screenThree']['size']['x']/0x2,-this['screenThree']['size']['y']/0x2,'center-middle'),this['screenThree']['show'](),this['currentScreen']='three'):'three'==this['currentScreen']?(this['screenThree']['kill'](),this['screenTwo']=ig['game']['spawnEntity'](EntityScreenTwo,0x6e,0x6e,{

}),this['screenTwo']['setAnchoredPosition'](-this['screenTwo']['size']['x']/0x2,-this['screenTwo']['size']['y']/0x2,'center-middle'),this['screenTwo']['show'](),this['currentScreen']='two'):'two'==this['currentScreen']&&(this['screenTwo']['kill'](),this['screenOne']=ig['game']['spawnEntity'](EntityScreenOne,0x6e,0x6e,{

}),this['screenOne']['setAnchoredPosition'](-this['screenOne']['size']['x']/0x2,-this['screenOne']['size']['y']/0x2,'center-middle'),this['screenOne']['show'](),this['currentScreen']='one');

},'moveLeft':function(){

},'moveRight':function(){

},'kill':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.title.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/title/title.png',0x144,0x8f),'size':{
'x':0x144,'y':0x8f
},'zIndex':0xf423f,'init':function(_0x397f08,_0x864443,_0x2040fe){
this['parent'](_0x397f08,_0x864443,_0x2040fe);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-moregames')['requires']('game.entities.buttons.button','game.entities.buttons.button-origin','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGame=EntityButtonOrigin['extend']({
'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x4e61ca,_0x2732fc,_0x44528d){
this['text']=_0x44528d['text'];
this['id']=_0x44528d['id'];
this['parent'](_0x4e61ca,_0x2732fc,_0x44528d);
ig['global']['wm']||(this['div_layer_name']=_0x44528d['div_layer_name']?_0x44528d['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']);
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x428474=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x428474&&ig['domHandler']['show'](_0x428474);

},'hide':function(){
var _0x4a4e52=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4a4e52&&ig['domHandler']['hide'](_0x4a4e52);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&console['log']('more\x20game');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.menu-controller')['requires']('impact.entity','game.entities.title.title','game.entities.buttons.button-origin','game.entities.buttons.button-moregames','game.entities.background.background-one','game.entities.controllers.instructions-controller','game.entities.buttons.button-sound','game.entities.background.menu-bg')['defines'](function(){
EntityMenuController=ig['Entity']['extend']({
'init':function(_0x5de34b,_0x1b948b,_0x34b2bf){
this['parent'](_0x5de34b,_0x1b948b,_0x34b2bf);
ig['game']['MenuController']=this;
this['menubg']=ig['game']['spawnEntity'](EntityMenuBg,0x0,0x0,{
'index':0x0
});
this['sound']=ig['game']['spawnEntity'](EntityButtonSound,ig['system']['width']-0x5f,0xf,{
'text':'','id':ButtonID['Sound']
});
this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/sprites/ui/btt_extend.png'),'exitImage':new ig['Image']('media/graphics/sprites/ui/btt_extend.png')
});
this['title']=ig['game']['spawnEntity'](EntityTitle,ig['system']['width']/0x2-0xa2,ig['system']['height']/0x2-0xf0,{

});
this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x12c,'center-middle');
this['sound']['setAnchoredPosition'](-this['sound']['size']['x']-0xf,0xf,'top-right');
this['sound']['originAnchoredPositionY']=this['sound']['anchoredPositionY'];
_SETTINGS['MoreGames']['Enabled']?(this['btnPlay']=ig['game']['spawnEntity'](EntityButtonOrigin,ig['system']['width']/0x2-0x8e,ig['system']['height']/0x2-0x32,{
'text':_STRINGS['Game']['Play'],'id':ButtonID['Play']
}),this['btnInstructioins']=ig['game']['spawnEntity'](EntityButtonOrigin,ig['system']['width']/0x2-0x8e,ig['system']['height']/0x2+0x32,{
'text':_STRINGS['Game']['Instructions'],'id':ButtonID['Instructions']
}),this['btnMoreGames']=ig['game']['spawnEntity'](EntityButtonMoreGame,ig['system']['width']/0x2-0x8e,ig['system']['height']/0x2+0x96,{
'text':_STRINGS['Game']['MoreGames'],'id':ButtonID['MoreGames']
}),this['btnPlay']['setAnchoredPosition'](-this['btnPlay']['size']['x']/0x2,-0x64,'center-middle'),this['btnInstructioins']['setAnchoredPosition'](-this['btnInstructioins']['size']['x']/0x2,0x0,'center-middle'),this['btnMoreGames']['setAnchoredPosition'](-this['btnMoreGames']['size']['x']/0x2,0x64,'center-middle'),this['btnPlay']['originAnchoredPositionY']=this['btnPlay']['anchoredPositionY'],this['btnInstructioins']['originAnchoredPositionY']=this['btnInstructioins']['anchoredPositionY'],this['btnMoreGames']['originAnchoredPositionY']=this['btnMoreGames']['anchoredPositionY']):(this['btnPlay']=ig['game']['spawnEntity'](EntityButtonOrigin,ig['system']['width']/0x2-0x8e,ig['system']['height']/0x2-0x32,{
'text':_STRINGS['Game']['Play'],'id':ButtonID['Play']
}),this['btnInstructioins']=ig['game']['spawnEntity'](EntityButtonOrigin,ig['system']['width']/0x2-0x8e,ig['system']['height']/0x2+0x32,{
'text':_STRINGS['Game']['Instructions'],'id':ButtonID['Instructions']
}),this['btnPlay']['setAnchoredPosition'](-this['btnPlay']['size']['x']/0x2,-0x32,'center-middle'),this['btnInstructioins']['setAnchoredPosition'](-this['btnInstructioins']['size']['x']/0x2,0x64,'center-middle'),this['btnPlay']['originAnchoredPositionY']=this['btnPlay']['anchoredPositionY'],this['btnInstructioins']['originAnchoredPositionY']=this['btnInstructioins']['anchoredPositionY']);

},'update':function(){
this['parent']();
0x1<ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();

},'instructions':function(){
ig['game']['spawnEntity'](EntityInstructionsController,0x0,0x0);

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controllers.instructions-controller','game.entities.controllers.menu-controller')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.levels.instructions')['requires']('impact.image','game.entities.controllers.instructions-controller')['defines'](function(){
LevelInstructions={
'entities':[{
'type':'EntityInstructionsController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.test-desktop','game.levels.test-mobile','game.levels.game','game.levels.menu','game.levels.instructions')['defines'](function(){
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
'name':'MJS-Sort-The-Trash','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'soundSortTheTrash':0x1,'music':0x1,'level':0x1,'score':0x0,'sound':!![],'showInstruction':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x3445d8=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x3445d8,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x3445d8);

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

}catch(_0x3917b5){
console['log'](_0x3917b5);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['game']['save']('showInstruction',!![]);
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame,LevelInstructions]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame,LevelInstructions]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x4b5551){
console['log'](_0x4b5551);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);
ig['soundHandler']['bgmPlayer']['volume'](0.3);
ig['soundHandler']['sfxPlayer']['volume'](0.6);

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

},'showOverlay':function(_0x1edef4){
for(i=0x0;
i<_0x1edef4['length'];
i++){
if($('#'+_0x1edef4[i]))$('#'+_0x1edef4[i])['show']();
if(document['getElementById'](_0x1edef4[i]))document['getElementById'](_0x1edef4[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x1d7d2c){
for(i=0x0;
i<_0x1d7d2c['length'];
i++){
if($('#'+_0x1d7d2c[i]))$('#'+_0x1d7d2c[i])['hide']();
if(document['getElementById'](_0x1d7d2c[i]))document['getElementById'](_0x1d7d2c[i])['style']['visibility']='hidden';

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
for(var _0x554b36=0x0;
_0x554b36<this['entities']['length'];
_0x554b36++){
if(this['entities'][_0x554b36]['ignorePause']){
this['entities'][_0x554b36]['update']();

}
}
},'checkWhilePaused':function(){
var _0x436c39={

};
for(var _0x189fa3=0x0;
_0x189fa3<this['entities']['length'];
_0x189fa3++){
var _0x11d69e=this['entities'][_0x189fa3];
if(_0x11d69e['ignorePause']){
if(_0x11d69e['type']==ig['Entity']['TYPE']['NONE']&&_0x11d69e['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x11d69e['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x3807f6={

},_0x3bb808=Math['floor'](_0x11d69e['pos']['x']/this['cellSize']),_0x11707f=Math['floor'](_0x11d69e['pos']['y']/this['cellSize']),_0x1400e4=Math['floor']((_0x11d69e['pos']['x']+_0x11d69e['size']['x'])/this['cellSize'])+0x1,_0x106791=Math['floor']((_0x11d69e['pos']['y']+_0x11d69e['size']['y'])/this['cellSize'])+0x1;
for(var _0x51c186=_0x3bb808;
_0x51c186<_0x1400e4;
_0x51c186++){
for(var _0x3c3d62=_0x11707f;
_0x3c3d62<_0x106791;
_0x3c3d62++){
if(!_0x436c39[_0x51c186]){
_0x436c39[_0x51c186]={

};
_0x436c39[_0x51c186][_0x3c3d62]=[_0x11d69e];

}else if(!_0x436c39[_0x51c186][_0x3c3d62]){
_0x436c39[_0x51c186][_0x3c3d62]=[_0x11d69e];

}else{
var _0x4a2447=_0x436c39[_0x51c186][_0x3c3d62];
for(var _0x390492=0x0;
_0x390492<_0x4a2447['length'];
_0x390492++){
if(_0x11d69e['touches'](_0x4a2447[_0x390492])&&!_0x3807f6[_0x4a2447[_0x390492]['id']]){
_0x3807f6[_0x4a2447[_0x390492]['id']]=!![];
ig['Entity']['checkPair'](_0x11d69e,_0x4a2447[_0x390492]);

}
}_0x4a2447['push'](_0x11d69e);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x5ede0d,_0x35bd2b,_0x1a8e36){
var _0x366fb1=_0x5ede0d['canvas'];
_0x5ede0d['clearRect'](0x0,0x0,_0x35bd2b,_0x1a8e36);
_0x366fb1['style']['display']='none';
_0x366fb1['offsetHeight'];
_0x366fb1['style']['display']='inherit';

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
},'debugCL':function(_0x18edc6){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x18edc6);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x18edc6);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x18edc6);

}this['debugLine']++;

}console['log'](_0x18edc6);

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
},'setSoundVolume':function(_0x38481f){
ig['game']['save']('soundSortTheTrash',_0x38481f);

},'getSoundVolume':function(){
var _0x459477=ig['game']['load']('soundSortTheTrash');
if(_0x459477==null)_0x459477=0x1;
return _0x459477;

},'setMusicVolume':function(_0x5e3139){
ig['game']['save']('music',_0x5e3139);

},'getMusicVolume':function(){
var _0x5fe09=ig['game']['load']('music');
if(_0x5fe09==null)_0x5fe09=0x1;
return _0x5fe09;

},'setStartTutorial':function(_0x4717bd){
ig['game']['save']('tutorial',_0x4717bd);

},'getStartTutorial':function(){
var _0x103016=ig['game']['load']('tutorial');
if(_0x103016==null)_0x103016=!![];
return _0x103016;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x337132=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x337132,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x337132,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

